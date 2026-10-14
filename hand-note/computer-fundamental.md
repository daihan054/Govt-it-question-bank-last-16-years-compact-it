# Computer Fundamental — Hand Note

Source: `all-previous-year-answer/written-answers/computer-fundamental.md` and `all-previous-year-answer/mcq-answers/computer-fundamental.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Computer Acronyms & Full Forms (12, 30)](#computer-acronyms--full-forms-12-30)
2. [Input & Output Devices (Keyboard, Monitor, Printer, Scanner, OCR/OMR/MICR) (19, 10)](#input--output-devices-keyboard-monitor-printer-scanner-ocromrmicr-19-10)
3. [Computer History, Generations & Inventors (15, 13)](#computer-history-generations--inventors-15-13)
4. [Programming Languages & Language Translators (14, 3)](#programming-languages--language-translators-14-3)
5. [System Software vs Application Software, OS & Utilities (11, 5)](#system-software-vs-application-software-os--utilities-11-5)
6. [Internet, Web, Browsers, Search Engines & File Formats (13, 2)](#internet-web-browsers-search-engines--file-formats-13-2)
7. [Data Center Infrastructure & Server Hardware (0, 15)](#data-center-infrastructure--server-hardware-0-15)
8. [Blockchain Technology (6, 8)](#blockchain-technology-6-8)
9. [Computer System: Components, Types & Characteristics (5, 8)](#computer-system-components-types--characteristics-5-8)
10. [Data Units, Number Codes & Data vs Information (Bit, Byte, ASCII, Unicode) (8, 5)](#data-units-number-codes--data-vs-information-bit-byte-ascii-unicode-8-5)
11. [BIOS, UEFI, CMOS & the Boot Process (5, 8)](#bios-uefi-cmos--the-boot-process-5-8)
12. [CPU Registers, Memory & Storage (RAM, ROM, Cache, Optical Disc) (8, 3)](#cpu-registers-memory--storage-ram-rom-cache-optical-disc-8-3)
13. [Motherboard, Ports, Buses & Expansion Cards (10, 1)](#motherboard-ports-buses--expansion-cards-10-1)
14. [E-Government, Digital Bangladesh & Bangladesh ICT Facts (3, 8)](#e-government-digital-bangladesh--bangladesh-ict-facts-3-8)
15. [4th Industrial Revolution, AI, IoT, RFID, AR/VR, Quantum & Web 3.0 (3, 8)](#4th-industrial-revolution-ai-iot-rfid-arvr-quantum--web-30-3-8)
16. [Application Software & Productivity Tools (Word, Excel, DTP, Graphics) (1, 7)](#application-software--productivity-tools-word-excel-dtp-graphics-1-7)
17. [Hardware Performance, Troubleshooting & Maintenance (5, 2)](#hardware-performance-troubleshooting--maintenance-5-2)
18. [E-Commerce, E-Business & F-Commerce (0, 7)](#e-commerce-e-business--f-commerce-0-7)
19. [Keyboard Shortcuts, Function Keys & User Interfaces (CLI vs GUI) (6, 1)](#keyboard-shortcuts-function-keys--user-interfaces-cli-vs-gui-6-1)
20. [ICT in Society: Copyright, Multimedia, GIS, Ergonomics & Viral Content (3, 3)](#ict-in-society-copyright-multimedia-gis-ergonomics--viral-content-3-3)
21. [Information Systems: MIS, DSS, TPS & ERP (0, 4)](#information-systems-mis-dss-tps--erp-0-4)
22. [Digital Banking, Electronic Payment Systems & Banking Software (0, 4)](#digital-banking-electronic-payment-systems--banking-software-0-4)

# TOPIC which may come in future exam

1. [Operating System: Functions & Types](#operating-system-functions--types-0-0)
2. [Number Systems & Conversions (Binary, Octal, Decimal, Hexadecimal)](#number-systems--conversions-binary-octal-decimal-hexadecimal-0-0)
3. [Computer Virus, Malware & Antivirus](#computer-virus-malware--antivirus-0-0)
4. [Cache Memory & Memory Hierarchy](#cache-memory--memory-hierarchy-0-0)
5. [RAID (Redundant Array of Independent Disks)](#raid-redundant-array-of-independent-disks-0-0)
6. [File Systems (FAT32, exFAT, NTFS) & File Management](#file-systems-fat32-exfat-ntfs--file-management-0-0)
7. [Computer Network Basics: PAN, LAN, MAN, WAN & Topologies](#computer-network-basics-pan-lan-man-wan--topologies-0-0)
8. [Digital Signature, Certificate & Basic Encryption](#digital-signature-certificate--basic-encryption-0-0)
9. [Big Data](#big-data-0-0)
10. [Cloud Computing Basics](#cloud-computing-basics-0-0)

---

## Computer Acronyms & Full Forms (12, 30)

### What is an acronym / abbreviation?
- An **abbreviation** is a short form of a long term. Example: **CPU** for Central Processing Unit.
- An **acronym** is an abbreviation that is read like a word. Example: **RAM** ("ram"), **NASA**, **LASER**.
- An **initialism** is read letter by letter. Example: **HTTP** (H-T-T-P), **USB**.
- Real-life analogy: we say "Dhaka University" as "DU". Computer people do the same thing, because terms like "Hyper Text Transfer Protocol" are too long to say every time.
- In exams, the question is usually "Write the full form of X, Y, Z" (1 mark each) or "Write short note on X" (full form + 1-2 line meaning).

### How to study acronyms
- Full-form questions are the **most repeated** type in this chapter (30 written + 12 MCQ). Group them by area (network, hardware, files, software, memory, Bangladesh) and revise the groups.
- Always learn **three things** for each term: the full form, the area it belongs to, and one line on what it does. A "short note" question wants all three.
- Full forms marked **(GfG)** are in the GfG list. Others are **(not from GfG)** — added because the question bank asks them.
- Spelling matters. Write "Protocol", not "Protocal"; "Versatile", not "Versatail".

### How to write a full-form answer (step by step)
1. Write the short form in bold or capital letters.
2. Write the full form, every word starting with a capital letter.
3. Add one short line: what it is / what it does / which layer or device.
4. If two forms are popular (e.g. OCR = Optical Character Reader **or** Recognition), write the common one and mention the other in brackets.

Example answer: **SMTP** — Simple Mail Transfer Protocol. It is an application-layer protocol used to **send** e-mail from client to server and between mail servers (port 25).

### Networking & Internet
| Short | Full form | Note |
|---|---|---|
| **HTTP** (GfG) | HyperText Transfer Protocol | Web page transfer, port 80 |
| **HTTPS** (not from GfG) | HyperText Transfer Protocol Secure | HTTP over SSL/TLS, port 443 |
| **SMTP** (GfG) | Simple Mail Transfer Protocol | **Sends** email, port 25 |
| **POP3** (not from GfG) | Post Office Protocol version 3 | **Receives** (downloads) email, port 110 |
| **IMAP** (GfG) | Internet Message Access Protocol | Reads mail kept on server, port 143 |
| **FTP** (GfG) | File Transfer Protocol | Upload/download files, ports 20/21 |
| **SFTP** (GfG) | Secure File Transfer Protocol | FTP over SSH |
| **DNS** (GfG) | Domain Name System | Domain name → IP |
| **DHCP** (not from GfG) | Dynamic Host Configuration Protocol | Gives IP addresses automatically |
| **TCP / UDP** (GfG) | Transmission Control Protocol / User Datagram Protocol | Reliable / fast transport |
| **TCP/IP** | Transmission Control Protocol / Internet Protocol | Internet protocol suite |
| **IP** (GfG) | Internet Protocol | Addressing |
| **ICMP** (not from GfG) | Internet Control Message Protocol | Error messages, ping |
| **ARP** (GfG) | Address Resolution Protocol | IP → MAC |
| **NAT** (not from GfG) | Network Address Translation | Private IP → public IP |
| **MAC** (GfG) | Media Access Control | Hardware (physical) address, 48 bits |
| **RIP / OSPF** (RIP GfG; OSPF not from GfG) | Routing Information Protocol / Open Shortest Path First | Routing protocols |
| **BGP** (GfG) | Border Gateway Protocol | Routing between autonomous systems |
| **CIDR** (GfG) | Classless Inter-Domain Routing | /24 style addressing |
| **CSMA** (not from GfG) | Carrier Sense Multiple Access | Ethernet access method (CSMA/CD) |
| **ARQ** (GfG) | Automatic Repeat Request | Error control |
| **URL** (GfG) | Uniform Resource Locator | Web address |
| **WWW** (GfG) | World Wide Web | |
| **ISP** (GfG) | Internet Service Provider | |
| **LAN / MAN / WAN / PAN / WLAN** (GfG) | Local / Metropolitan / Wide / Personal / Wireless Local Area Network | |
| **VPN** (GfG) | Virtual Private Network | Secure tunnel over public network |
| **ADSL** (GfG) | Asymmetric Digital Subscriber Line | Broadband over phone line |
| **ISDN** (GfG) | Integrated Services Digital Network | |
| **ARPANET** (GfG) | Advanced Research Projects Agency Network | First packet network, 1969 |
| **NIC** (GfG) | Network Interface Card | |
| **UTP** (GfG) | Unshielded Twisted Pair | Cable |
| **OSI** (GfG) | Open Systems Interconnection | 7-layer model |
| **PDU** (GfG) | Protocol Data Unit | |
| **PPP** (not from GfG — GfG table mixes it with P2P) | Point-to-Point Protocol | |
| **P2P** (not from GfG) | Peer-to-Peer | |
| **WAP** (GfG) | Wireless Application Protocol | |
| **RDP** (GfG) | Remote Desktop Protocol | |
| **SOAP** (GfG) | Simple Object Access Protocol | |
| **VoIP** (not from GfG) | Voice over Internet Protocol | Calls over the internet |
| **VSAT** (not from GfG) | Very Small Aperture Terminal | Satellite dish link |
| **WiMAX** (not from GfG) | Worldwide Interoperability for Microwave Access | Wireless broadband (IEEE 802.16) |
| **Wi-Fi** (GfG) | Wireless Fidelity | IEEE 802.11 |
| **LTE** (not from GfG) | Long Term Evolution | 4G standard |
| **GPS** (not from GfG) | Global Positioning System | Satellite location |
| **BTRC** (not from GfG) | Bangladesh Telecommunication Regulatory Commission | |
| **DoS / DDoS** (DoS GfG) | Denial of Service / Distributed Denial of Service | Attack that blocks service |
| **IoT** | Internet of Things | Connected devices |
| **SIM / SMS** (GfG) | Subscriber Identification (Identity) Module / Short Message Service | |

### Hardware & Memory
| Short | Full form |
|---|---|
| **CPU / ALU** (GfG) | Central Processing Unit / Arithmetic and Logic Unit |
| **CU** (not from GfG) | Control Unit |
| **BIOS** (GfG) | Basic Input Output System |
| **CMOS** (GfG) | Complementary Metal Oxide Semiconductor |
| **RAM / ROM** (GfG) | Random Access Memory / Read Only Memory |
| **SRAM / DRAM** (SRAM GfG) | Static / Dynamic Random Access Memory |
| **VRAM** (GfG) | Video Random Access Memory |
| **PROM** (not from GfG) | Programmable Read Only Memory |
| **EPROM** (GfG) | Erasable Programmable Read Only Memory |
| **EEPROM** (not from GfG) | Electrically Erasable Programmable Read Only Memory |
| **HDD / SSD** (HDD GfG) | Hard Disk Drive / Solid State Drive |
| **FDD** (GfG) | Floppy Disk Drive |
| **CD-ROM** (GfG) | Compact Disc – Read Only Memory |
| **USB** (GfG) | Universal Serial Bus |
| **DVD** (GfG) | Digital Versatile Disc (older name: Digital Video Disc) |
| **CRT / LCD / LED** (GfG) | Cathode Ray Tube / Liquid Crystal Display / Light Emitting Diode |
| **VDU** (GfG) | Visual Display Unit (monitor) |
| **VGA / EGA / XGA** (VGA, EGA not from GfG; XGA GfG) | Video Graphics Array / Enhanced Graphics Adapter / Extended Graphics Array |
| **AGP** (GfG) | Accelerated Graphics Port (GfG writes "Advanced Graphics Port") |
| **ATA / ATAPI** (GfG) | Advanced Technology Attachment / ATA Packet Interface |
| **DMA** (GfG) | Direct Memory Access |
| **IC / LSI / VLSI** (GfG) | Integrated Circuit / Large Scale Integration / Very Large Scale Integration |
| **PCB** (GfG) | Printed Circuit Board |
| **ATM** (not from GfG) | Automated Teller Machine (banking). In networking, ATM = Asynchronous Transfer Mode (GfG) |
| **OCR** (GfG) | Optical Character Reader/Recognition |
| **OMR** (GfG) | Optical Mark Reader/Recognition |
| **MICR** (GfG) | Magnetic Ink Character Reader/Recognition |
| **BCR** (GfG) | Bar Code Reader |
| **SCSI** (not from GfG) | Small Computer System Interface (said "scuzzy") |
| **DIP** (not from GfG) | Dual In-line Package (IC chip with two rows of pins) |
| **RAID** (not from GfG) | Redundant Array of Independent (Inexpensive) Disks |
| **NAS** (GfG) | Network Attached Storage |
| **MODEM** (GfG) | Modulator and Demodulator |
| **UPS** (not from GfG) | Uninterruptible Power Supply |
| **DAC / A/D** (GfG) | Digital to Analog Converter / Analog to Digital |

### Files, Software & Data
| Short | Full form |
|---|---|
| **ASCII** (GfG) | American Standard Code for Information Interchange |
| **EBCDIC** (GfG) | Extended Binary Coded Decimal Interchange Code |
| **BCD** (GfG) | Binary Coded Decimal |
| **JPEG** (GfG) | Joint Photographic Experts Group |
| **PNG / GIF / BMP** (GfG) | Portable Network Graphics / Graphics Interchange Format / Bitmap |
| **PDF** (GfG) | Portable Document Format (by Adobe) |
| **MPEG / MP3** (GfG) | Moving Picture Experts Group / MPEG-1 Audio Layer 3 |
| **AVI** (GfG) | Audio Video Interleave |
| **MIME** (GfG) | Multipurpose Internet Mail Extensions |
| **XML / HTML / XHTML** (GfG) | Extensible Markup Language / HyperText Markup Language / Extensible HTML |
| **SGML / GML** (GfG) | Standard Generalized Markup Language / General Markup Language |
| **CSS** (GfG) | Cascading Style Sheets |
| **SQL** (GfG) | Structured Query Language |
| **DDL / DML / DCL** (GfG) | Data Definition / Manipulation / Control Language |
| **DBMS / RDBMS** (GfG) | Database Management System / Relational DBMS |
| **DBA** (GfG) | Database Administrator |
| **NTFS / FAT** (GfG) | New Technology File System / File Allocation Table |
| **API / GUI / CUI** (GfG) | Application Programming Interface / Graphical User Interface / Character User Interface |
| **IDE** (GfG) | Integrated Development Environment |
| **OOP** (GfG) | Object Oriented Programming |
| **COBOL** (GfG) | Common Business Oriented Language |
| **FORTRAN** (GfG) | Formula Translation |
| **BASIC** (GfG) | Beginner's All-purpose Symbolic Instruction Code |
| **ALGOL** (GfG) | Algorithmic Language |
| **JDBC** (GfG) | Java Database Connectivity |
| **CGI** (GfG) | Common Gateway Interface |
| **CMS** (GfG) | Content Management System |
| **ERP** (GfG) | Enterprise Resource Planning |
| **EDI** (GfG) | Electronic Data Interchange |
| **CAD** (GfG) | Computer Aided Design |
| **RTOS / DOS** (GfG) | Real-Time Operating System / Disk Operating System |
| **FIFO / LIFO** (GfG) | First In First Out / Last In First Out |
| **LRU** (not from GfG) | Least Recently Used (cache/page replacement rule) |
| **CRC** (GfG) | Cyclic Redundancy Check |
| **CPM** (not from GfG) | Critical Path Method |
| **CMP** (not from GfG) | Chip Multi-Processor (multi-core on one chip); in management, Change Management Plan (verify which the exam means) |
| **CODASYL** (not from GfG) | Conference on Data Systems Languages |
| **MOOC** (not from GfG) | Massive Open Online Course |
| **ICM / VRF** (not from GfG, from the bank answers) | Cisco Intelligent Contact Management / Virtual Routing and Forwarding |

### Measurement & speed units (GfG)
| Short | Full form | Note |
|---|---|---|
| **bps / Kbps** | bits per second / kilobits per second | small **b** = bit |
| **KB / MB / GB / TB** | Kilo / Mega / Giga / Tera **Bytes** | capital **B** = byte |
| **DPI** | Dots Per Inch | printer/scanner resolution |
| **FPS** | Frames Per Second | video |
| **FLOPS** | Floating Point Operations Per Second | supercomputer speed |
| **CPI** | Cycles (Clock cycles) Per Instruction | CPU performance |
| **RGB / CMYK** | Red Green Blue / Cyan Magenta Yellow Key(black) | screen colours / printer colours |

### Special cases
- **VIRUS:** virus is not a true acronym. The popular back-formed expansion is "Vital Information Resources Under Siege" (not from GfG). Write this in the exam, and add one line: "a program that copies itself and damages files".
- **WiFi:** a trademark term; GfG writes it as "Wireless Fidelity".
- **MIRC** in an MCQ is almost always a misprint of **MICR** (Magnetic Ink Character Reader/Recognition) — used on bank cheques (not from GfG).
- **Windows NT / XP:** NT = New Technology, XP = eXPerience (GfG writes "Experienced").
- **ATM** has two meanings: banking (Automated Teller Machine) and networking (Asynchronous Transfer Mode). Read the question context.
- Unclear terms in questions: ITSQN, ACNS, PoSQL, TEST SYNC — meaning is unclear from the question text; check the source exam (verify). PoSQL is most likely a misprint of **PostgreSQL** (not from GfG). GARP is often Generic Attribute Registration Protocol, or Gratuitous ARP (verify). ACNS is often Cisco Application and Content Networking System (verify).
- The 2026 Bengali written items ("RAIN, FRAME, NAME, HEART") are garbled in the question text; answer them as "write the expanded form" — if the words are not real computer acronyms, say so and expand any that are (verify).

### Most-asked families (memory map)
| Group | Acronyms you must know cold |
|---|---|
| **Network** | **HTTP** HyperText Transfer Protocol · **SMTP** Simple Mail Transfer Protocol · **DHCP** Dynamic Host Configuration Protocol · **DNS** Domain Name System · **FTP**, **TCP/IP**, **ARP**, **ICMP**, **VPN** |
| **Hardware** | **CPU** Central Processing Unit · **RAM** Random Access Memory · **BIOS** Basic Input Output System · **USB** Universal Serial Bus · **ALU**, **CU**, **SMPS**, **UPS**, **SSD**, **HDD** |
| **File formats** | **JPEG** Joint Photographic Experts Group · **PNG** Portable Network Graphics · **ASCII** American Standard Code for Information Interchange · **PDF**, **GIF**, **MPEG** |
| **Software** | **API** Application Programming Interface · **GUI** Graphical User Interface · **SQL** Structured Query Language · **OS**, **IDE**, **DBMS**, **CLI** |
| **Memory family** | **ROM** Read Only Memory · **PROM** Programmable ROM · **EPROM** Erasable PROM (erased by **UV light**) · **EEPROM** Electrically Erasable PROM · **SRAM**, **DRAM**, **Cache** |
| **Bangladesh / telecom** | **BTRC** Bangladesh Telecommunication Regulatory Commission · **BTCL** Bangladesh Telecommunications Company Limited · **BSCCL** Bangladesh Submarine Cable Company Limited · **VSAT** Very Small Aperture Terminal · **LTE** Long Term Evolution · **WiMAX** Worldwide Interoperability for Microwave Access |

**The one that is asked most often is the ROM family in order** — **ROM → PROM → EPROM →
EEPROM** — because each step makes it a little more rewritable: ROM is fixed at manufacture,
PROM can be written **once** by the buyer, EPROM is erasable with **ultraviolet light**, and
EEPROM is erasable **electrically, byte by byte, in place** (which is what flash memory and
the modern BIOS chip are built on).
Study in groups. Most exam full forms fall into these groups.

### Close-pair comparison tables (exam favourite)
| Pair | Difference |
|---|---|
| SMTP vs POP3 vs IMAP | SMTP **sends**; POP3 **downloads and usually deletes** from server; IMAP **keeps mail on server** and syncs |
| HTTP vs HTTPS | HTTPS adds SSL/TLS encryption; port 80 vs 443 |
| TCP vs UDP | TCP: connection-oriented, reliable, slower. UDP: connectionless, fast, no guarantee |
| DNS vs DHCP | DNS: name → IP. DHCP: gives an IP to a new device |
| ARP vs RARP | ARP: IP → MAC. RARP: MAC → IP (not from GfG) |
| OCR vs OMR vs MICR | OCR reads printed **characters**; OMR reads **marks/bubbles**; MICR reads **magnetic-ink** cheque numbers |
| Wi-Fi vs WiMAX | Wi-Fi: IEEE **802.11**, short range LAN. WiMAX: IEEE **802.16**, long range MAN |
| GUI vs CUI | GUI uses windows/icons/mouse; CUI (CLI) uses typed commands |
| bit vs Byte | 1 Byte = 8 bits; small b = bit, capital B = Byte |
| PROM vs EPROM vs EEPROM | write once / erase with UV light / erase electrically |

### Question-style answers
- **API, GUI, RAID, LRU table:** GUI = visual interface with windows/icons; RAID = many disks used as one for speed/safety; API = rules that let programs talk to each other; LRU = replace the block unused for the longest time.
- **SMTP vs POP3:** SMTP sends mail; POP3 downloads mail to the client.
- **URL, FTP, ASCII, BIOS (short explanation):** URL = address of a web resource; FTP = protocol to move files between computers; ASCII = 7-bit code for 128 characters; BIOS = start-up firmware that runs POST and loads the OS.
- **URL, VoIP, Broadband:** VoIP = voice calls sent as IP packets; Broadband = high-speed always-on internet (wide frequency band), e.g. ADSL, fibre, cable.
- **Short note on SMTP, RIP, RDBMS:** RIP = distance-vector routing protocol, hop count, max 15 hops; RDBMS = DBMS that stores data in related tables (rows and columns) with keys, e.g. MySQL, Oracle.
- **IEEE standards of Wi-Fi and WiMAX:** 802.11 and 802.16.

### Memory tricks
- Protocol ending **P** = protocol (HTTP, FTP, SMTP, DHCP). Words that end **Unit / Drive / Disc** = hardware.
- **"-ROM" ladder:** ROM → PROM (Programmable) → EPROM (Erasable) → EEPROM (Electrically Erasable). Each step adds one word at the front.
- **"-ML" = Markup Language:** HTML, XML, SGML, WML.
- **"-AN" = Area Network:** PAN < LAN < MAN < WAN (size increases).
- CODASYL is asked 3 times as an MCQ. Answer: Conference on Data Systems Languages (the group that created COBOL).

### Common exam traps & quick MCQ facts
- COBOL = **Common Business Oriented Language** (not "Computer Business…").
- FORTRAN = **Formula Translation** (first high-level language, 1957).
- DVD = **Digital Versatile Disc** — the old "Digital Video Disc" is also accepted.
- OCR = Optical **Character** Reader/Recognition — not "Optical Code Reader".
- MICR = **Magnetic Ink** Character Reader — banks use it on cheques.
- LCD = **Liquid Crystal Display** (not "Light Crystal").
- GPS = Global **Positioning** System.
- SQL = **Structured** Query Language (not "Standard" or "Simple").
- DIP = **Dual In-line Package**.
- MAC address = 48 bits; IPv4 = 32 bits; IPv6 = 128 bits (not from GfG).
- POP3 port 110, SMTP 25, HTTP 80, HTTPS 443, FTP 21, DNS 53 (not from GfG).
- ASCII is **7-bit** (128 characters); extended ASCII 8-bit (256).
- Wi-Fi = IEEE 802.11; WiMAX = IEEE 802.16; Bluetooth = IEEE 802.15.1 (not from GfG).
- VIRUS = Vital Information Resources Under Siege.
- BTRC = Bangladesh Telecommunication Regulatory Commission (formed 2002, not from GfG).

### How to answer the previous questions
- **"Full form of X" MCQ (LCD, SQL, OCR, DIP, CMP, MIRC):** pick from the tables above. MIRC → treat as MICR. CMP → Chip Multi-Processor (verify option list).
- **CODASYL MCQ (asked 3 times):** Conference on Data Systems Languages.
- **TEST SYNC / ICM / VRF (Pubali 2012):** VRF = Virtual Routing and Forwarding (one router keeps many separate routing tables); ICM = Cisco Intelligent Contact Management; TEST SYNC — unclear, verify.
- **Written "Write full form of 4-5 terms" (HTTP, DVD, SMTP, ASCII, DHCP, ICMP, NAT, MAC, TCP/IP, POP3, VSAT, LCD, BTRC, WiMAX, LTE, IoT, RDBMS, FORTRAN, DNS, TCP, FTP, ARP, UDP, JPEG, RAID, VGA, EGA, MIME, PNG, OSPF, COBOL, MOOC):** write each full form + one line of meaning. All are in the tables.
- **"Full form of VIRUS / WiFi / DoS / BIOS / OSPF / DVD":** see Special cases and tables.
- **"Short note: SMTP, RIP, RDBMS, ITSQN":** full form + 2 lines each; for ITSQN say the term is not standard (verify).
- **"Fill the idea: GUI, RAID, API, LRU":** use the Question-style answers above.
- **"Explain URL, FTP, ASCII, BIOS" / "URL, VoIP, Broadband":** full form + what it does + one example (e.g. URL `https://www.bb.org.bd/index.php`).
- **Mixed short questions (Plaintext, Gateway layer, father of computer, Wi-Fi/WiMAX IEEE, HTML empty tags):** Plaintext = readable data before encryption; Gateway works at **all layers / mostly application layer** (it translates between different protocols); father of computer = Charles Babbage; 802.11 / 802.16; empty tags `<br>`, `<img>`, `<hr>`.
- **GPS MCQ:** (b) Global Positioning System.
- **Unclear Bengali items ("RAIN, FRAME, NAME, HEART" etc.):** expand the ones that are real terms (e.g. FRAME = data-link layer data unit), and state clearly when a word is not a standard acronym (verify the original paper).

*Source (GfG): Computer Related Terms Abbreviations (A to Z) — https://www.geeksforgeeks.org/ssc-banking/computer-related-terms-abbreviations/ (re-read at https://www.geeksforgeeks.org/computer-related-terms-abbreviations/); Technical Terminology of Computer — https://www.geeksforgeeks.org/computer-networks/technical-terminology-of-computer/. The page https://www.geeksforgeeks.org/important-computer-abbreviations-for-bank-exams/ returned 404 and was not read. Entries marked "not from GfG" are added from general knowledge and the question bank.*

**Previous MCQ questions:**
- **CMP এর পূর্ণ অভিব্যক্তি হলো-** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*
- **What is the full name of LCD?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*
- **MIRC Means-** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*
- **An acronym for Conference/Committee on Data Systems Languages is?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*
- **An acronym for Conference/Committee on Data Systems Languages is?** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*
- **An acronym for conference of Data systems languages is –** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*
- **What is the full meaning of SQL?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*
- **OCR Stands for ________** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*
- **What is TEST SYNC?** *[Pubali Bank Limited Officer (IT) 2012 compact it 269 (ET: N/A)]*
- **What is the full form ICM?** *[Pubali Bank Limited Officer (IT) 2012 compact it 269 (ET: N/A)]*
- **Cisco IOS firewall is aware of VRF. What is the full from of VRF?** *[Pubali Bank Limited Officer (IT) 2012 compact it 269 (ET: N/A)]*
- **DIP stands for ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*

**Previous Written questions:**
- **সব প্রশ্নের উত্তর দিতে হবে। ব্র্যাকেটে সংক্ষেপান এবং বিস্তারিত সূচক সংক্ষেপের সংক্ষেপের রূপ বিশ্লেষণ কি?** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **নিজের উল্লেখিত সূত্রের নাম রূপ (RAIN, FRAME, NAME, HEART) বিশ্লেষণ করুন।** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **Write the full meaning: HTTP, DVD, and SMTP?** *[BREB Assistant Programmer (AP) 21.02.2025 compact it 1335 (ET: N/A)]*
- **Provide the full form of the following terms: HTTP, SMTP, ASCII, DHCP, ICMP.** *[BBA Assistant Maintenance Engineer 12.07.2025 compact it 1432 (ET: BUET)]*
- **MOOC stands for __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Write down the full form of VIRUS?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Write full form of NAT, DHCP, MAC and TCP-IP** *[NSDA Assistant Maintenance Engineer 11.05.2024 compact it 384 (ET: N/A)]*
- **Write short note : SMTP, RIP, RDBMS, ITSQN** *[Sheikh Kamal IT Training & Incubation Center Assistant Programmer/Instructor 04.08.2023 compact it 599 (ET: N/A)]*
- **Write down the Meaning: MIME, PNG, JPGE, OSPF** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 507 (ET: N/A)]*
- **Full meaning of : HTTPs** *[EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)]*
- **Here some idea in computer architecture. You fill the idea part of the table which describe the best? GUI, RAID, API, LRU** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 453 (ET: BUET)]*
- **১৬. পূর্ণরূপ লিখুন: HTTP, POP, ATM, PROM** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 670 (ET: N/A)]*
- **Write down the full meaning of SMTP?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*
- **Write short answer on the following: (a) Plaintext (b) HTTP (c) Gateway used in \underline{\phantom{\text{Network}}} layer. (d) VIRUS full form (e) Who is the father of Computer? (f) What is Cyber security? (g) What is Malware? (h) Write the IEEE standards WiFi and WiMax. (i) Write two HTML empty tag.** *[CAAB Assistant Maintenance Engineer (AME) 2022 compact it 724 (ET: N/A)]*
- **Write full form: DHCP, POP3, VSAT and LCD.** *[IDRA Assistant Network Administrator 2022 compact it 728 (ET: N/A)]*
- **পূর্ণরূপ লিখুন: BTRC, MICR, SMTP, Virus, Wimax.** *[BPSC Computer Operator 2021 compact it 780 (ET: N/A)]*
- **Meaning of the GPS system? (a) Global Pointing System (b) Global Positioning System (c) Global Partion System (d) None** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **Write the full form of: VIRUS, BIOS, DoS attack, OSPF, DVD, WiFi.** *[BCC CA Monitoring System Project 2021 compact it 830 (ET: N/A)]*
- **Write down the full meaning: DHCP, ICMP, ACNS, GARP.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 842 (ET: N/A)]*
- **Write the full form: TCP/IP, DHCP, XML, PoSQL, CSMA** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 920 (ET: N/A)]*
- **What does COBOL stand for?** *[BSEC Assistant Director (MIS) 2021 compact it 938 (ET: IBA)]*
- **JPEG and RAID full form কি?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 943-944 (ET: N/A)]*
- **VGA, EGA এর পূর্ণ নাম লিখ।** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*
- **পূর্ণরূপ লিখ: (a) LTE (b) IOT (c) RDBMS (d) FORTRAN** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 947-948 (ET: BUET)]*
- **Write down the full meaning: (i) DNS (ii) TCP (iii) FTP (iv) ARP (v) UDP** *[PGCB Sub-Assistant Engineer (CSE) 2020 compact it 1045-1046 (ET: BUET)]*
- **Answer the following question** *[NWPGCL Assistant Engineer (CSE) 2019 compact it 1154 (ET: RUET)]*
- **Short question:** *[BINA Assistant Programmer 2019 compact it 1154 (ET: IBA)]*
- **Write the full form of following topics:** *[Palli Sanchay Bank Assistant Programmer 2018 compact it 1168 (ET: N/A)]*
- **Explain URL, FTP, ASCII and BIOS** *[Multiple Ministry Assistant Programmer 2017 compact it 1229-1230 (ET: N/A)]*
- **Explain URL, VOIP and Broadband.** *[Bangladesh Bank Assistant Maintenance Engineer 2016 compact it 1264 (ET: N/A)]*

## Input & Output Devices (Keyboard, Monitor, Printer, Scanner, OCR/OMR/MICR) (19, 10)

### What is an I/O device?
- GfG: "An input/output (I/O) device is any hardware that enables a human user or another system to communicate with a computer."
- Simple idea: a computer is a "brain in a box". Input devices are its **eyes and ears**; output devices are its **mouth and hands**.
- All I/O devices are **peripherals** — they sit around the CPU, outside the main processing unit.

### Input vs output
- **Input device:** sends data or signals **to** the computer (keyboard, mouse, scanner). **Output device:** shows results **from** the computer (monitor, printer).
- **Data is entered through an input device** (MCQ). **Keyboard** = input device (also called a **transducer**: it changes key presses into electrical signals). **Monitor** and **printer** = output. **Monitor = VDU** (Visual Display Unit). "Not an input device": monitor.
- **Both input and output (hybrid):** touchscreen, external hard drive, USB flash drive, modem, network card. A **touch screen** is an input/output device: it shows data (output) and takes touches (input).
- **Two optical input devices:** OCR, OMR, barcode reader, scanner.

### How data flows (step by step)
1. The user acts (presses a key, moves a mouse, scans a page).
2. The input device turns the action into an **electrical / digital signal**.
3. The signal goes through a port (USB, PS/2, Bluetooth) to the CPU.
4. The CPU processes it using memory.
5. The result is sent to an output device (monitor, printer, speaker), which turns it back into something a human can see or hear.

![Input and output devices arranged in a ring: keyboard, mouse, scanner and joystick on the input side, microphone shown with them, and printer, speaker and monitor on the output side](images/io-devices-gfg.webp)

*The rule that decides which side a device belongs on is simply **which way the data moves relative to the computer**. **Input devices send data in** — keyboard, mouse, scanner, joystick, microphone, OCR/OMR/MICR readers, barcode scanner, light pen, webcam. **Output devices send data out** — monitor, printer, plotter, speaker, projector. The ones exams like to catch you on are the **both/I-O devices**, which do each in turn: a **touchscreen** (you touch it and it displays), a **modem**, a **network card**, a **USB drive or hard disk**, and a **headset**. Remember also that **OMR reads marks** (filled bubbles on an answer sheet), **OCR reads printed or written characters** and converts them to text, and **MICR reads the magnetic ink numbers on a bank cheque** — that last one is the standard banking-exam question. (Diagram: GeeksforGeeks, "Input and Output Devices".)*
Input devices send data in, output devices show results, and some devices do both.

### Input devices (GfG classification)
GfG groups input devices as: keyboard devices, pointing devices, composite devices, game controllers, visual devices and audio input devices.

| Group | Devices |
|---|---|
| Keyboard | 84 or 101/102 keys; modern 104/108 keys (Windows keys) |
| Pointing | Mouse, joystick, trackball, light pen, touchpad |
| Scanning | Scanner, **OCR, OMR, MICR**, barcode reader |
| Audio / video | Microphone, webcam, digitizer (graphic tablet) |

#### Keyboard key types (GfG)
| Key type | Examples / job |
|---|---|
| Typing (alphanumeric) keys | A–Z, 0–9 |
| Numeric keypad | about 17 keys on the right; numbers or cursor moves |
| Function keys | F1–F12 on the top row |
| Control keys | Arrow keys, Home, End, Insert, Delete, Ctrl, Alt, Esc |
| Special keys | Enter, Shift, Caps Lock, Num Lock, Tab, Print Screen |
- **Modifier keys** (Shift, Ctrl, Alt) change what other keys do.

#### Pointing and other input devices (GfG)
- **Mouse:** most common pointing device. Left button selects/moves; right button opens extra menus.
- **Joystick:** a stick with a ball at the base sliding in a socket; moves in all directions. Used in **CAD** and video games.
- **Trackball:** a half-inserted ball you roll with your fingers; mouse alternative on some laptops.
- **Light pen:** pen-shaped; has a **photocell** and optical system in a tube. It detects screen location and lets you select or draw on the monitor.
- **Scanner:** works like a photocopier; turns a paper image into a **digital** file.
- **Webcam:** small digital video camera, usually USB or built-in.
- **Digitizer / graphic tablet:** converts analog drawings into digital (numeric) values.
- **Microphone:** converts voice into a digital signal.

### Scanning and recognition devices
| Device | Reads | Use |
|---|---|---|
| **OCR** (Optical Character Recognition) | Printed text as **characters** | Turns a scanned page into **editable text** (MCQ: "translate dots into text" = OCR) |
| **OMR** (Optical Mark Recognition) | **Pencil/pen marks** in bubbles | Exam answer sheets, surveys, lottery forms |
| **MICR** (Magnetic Ink Character Recognition) | Magnetic ink characters | Bank **cheques** |
| **Barcode reader** | Bars (light and dark lines) | Shops, inventory, library |
- **OCR vs OMR (written):** OCR reads actual text (complex, can store text; first used 1914); OMR reads marked positions (simple, higher accuracy; needs timing tracks).
- **OMR vs MICR (written):** OMR reads any ink/pencil mark on forms; MICR reads only special magnetic-ink characters on cheques (used in banks; harder to forge; special fonts CMC-7/E-13B).
- **MICR code has** bank/branch code, account number, cheque number, transaction code; **not** a country code (MCQ).
- **How OCR works:** scan → make black-and-white image → find dark areas → detect characters → recognise by pattern/feature matching → output editable text. Weak on handwriting; used in mobile banking cheques, number plates, passport reading.
- **OCR is both hardware and software.** The scanner is the hardware; the **OCR software** does the "dots → text" work. So for "which type of software translates scanned text into editable text" → **OCR software**.
- **Barcode reader emits light (MCQ):** black bars absorb light, white bars reflect; a sensor turns the reflection into a signal that is decoded into alphanumeric values. 1D (ISBN, UPC) and 2D (QR) codes.

#### OCR vs OMR vs MICR — full comparison
| Point | OCR | OMR | MICR |
|---|---|---|---|
| Reads | Printed characters | Marks in fixed positions | Magnetic-ink characters |
| Technology | Optical (light) + recognition software | Optical (light reflection) | Magnetic |
| Ink | Any normal ink | Pencil / dark pen | Special iron-oxide ink |
| Accuracy | Lower (depends on font) | High | Very high |
| Speed | Medium | Fast | Very fast |
| Typical use | Digitising books, forms | MCQ answer sheets | Cheque clearing |
| Forgery safety | Low | Low | High |

### Output devices
| Device | Notes |
|---|---|
| **Monitor** | CRT, LCD, LED, OLED, plasma |
| **Printer** | Impact (dot matrix) and non-impact (inkjet, laser) |
| **Plotter** | Large vector drawings with continuous lines; "produces the **best quality graphics**" for engineering drawings (MCQ: Plotter) |
| **Speaker, headphone** | Sound |
| **Projector** | Large image on a screen |
| **Braille reader** | Raised dots for blind users (GfG) |
| **Video card** | Board that improves display output (GfG lists it under output) |
- **Plotter is an output device** using pens or ink to draw continuous lines (vector graphics), used in engineering, architecture and maps (written).

### Monitors
| Type | How it works |
|---|---|
| **CRT** | **Electron beam** hits phosphor (MCQ); bulky; flicker |
| **LCD** | Liquid crystals between two glass layers + backlight; slim, low power |
| **LED** | LCD with LED backlight (instead of CCFL); brighter, thinner |
| **OLED** | Each pixel makes its own light; true black, no backlight |
| **Plasma** | Gas lit by a **grid of electrodes** (MCQ) |
| **Active matrix (TFT)** | Each pixel has a transistor → **TFT** technology (MCQ) |
- **Laptops / portable computers** commonly use **flat panel displays** (LCD/LED) (MCQ).
- Each pixel has 3 sub-pixels: **Red, Green, Blue**. Mixing their brightness gives all colours.
- **Refresh rate** is measured in **Hz**; an image should be refreshed at least **60 times/second** (MCQ). Higher Hz (120, 144, 240) = smoother.
- **Response time** = time a pixel takes to change colour (1–5 ms on gaming monitors).
- **Aspect ratio** = width : height (16:9 normal, 21:9 ultrawide).

#### CRT vs LCD
| Point | CRT | LCD |
|---|---|---|
| Technology | Electron gun + phosphor | Liquid crystal + backlight |
| Size / weight | Bulky, heavy | Thin, light |
| Power | High | Low |
| Radiation / flicker | More | Less |
| Viewing angle | Wide | Narrower (older LCDs) |
| Cost today | Obsolete | Cheap |

### Pixel, resolution and the related formulas
- **Pixel** (picture element) = smallest dot of an image.
- **Resolution** = number of pixels **width × height** (e.g. 1920 × 1080). More pixels = sharper.
- **PPI** (pixels per inch) = pixel density on a screen. **DPI** (dots per inch) = printer/scanner resolution.

Formulas:
- Total pixels = W × H.
- PPI = √(W² + H²) ÷ diagonal size in inches.
- Video memory for one frame (bytes) = W × H × (bits per pixel) ÷ 8.

Worked example 1 — total pixels: 1920 × 1080 = **2,073,600 pixels** (about 2 megapixels, "Full HD").

Worked example 2 — frame memory: 1024 × 768 screen, 24-bit colour → 1024 × 768 × 24 ÷ 8 = 2,359,296 bytes ≈ **2.25 MB**.

Worked example 3 — PPI: a 15.6-inch 1920 × 1080 laptop → √(1920² + 1080²) = √(3,686,400 + 1,166,400) = √4,852,800 ≈ 2203 → 2203 ÷ 15.6 ≈ **141 PPI**.

Worked example 4 — "pixel number 130": a single number is **not** a resolution. If it means 130 pixels per inch, then a 10 × 8 inch image has 1300 × 1040 pixels. (Explanation of the "130" item is from the bank's answer; formulas are not from GfG.)

- **What to check when buying a monitor (written):** size, resolution, panel type (LED/IPS/OLED), refresh rate, response time, aspect ratio, ports (HDMI/VGA/DisplayPort/USB-C), brightness/contrast, eye comfort (blue-light filter, flicker-free), power use, warranty and price.
- **Graphics card (video card):** an expansion card that renders images and video and sends them to the monitor. It has its own processor (**GPU**) and memory (**VRAM**). Integrated graphics share system RAM; dedicated cards are faster for games and design.

### Printers
- **Impact** (touches paper through a ribbon): **dot matrix** – print head with 9–24 **pins**, **ribbon**, **platen**. Noisy, can print carbon copies (multi-part forms). **Main parts of dot matrix printer (written):** print head (pins), ink ribbon, platen (roller), carriage/tractor feed, paper feed.
  - Character printers (one character at a time): dot matrix, daisy wheel.
  - Line printers (one line at a time): drum, chain.
- **Non-impact (page printers):** **inkjet** (sprays liquid ink through tiny nozzles), **laser** (laser + photosensitive drum + toner + heat fuser; fast, high quality), **LED printer** (LED array instead of laser), **thermal** (heat on special paper — receipts), **solid ink** (Xerox; melts wax-like sticks), **3D printer** (builds objects layer by layer — additive manufacturing).
- **Multifunction (all-in-one):** print + scan + copy + fax in one box.
- **Printer resolution** is measured in **DPI (dots per inch)** (MCQ). Speed: **PPM** (pages per minute) for page printers, **CPS** (characters per second) for dot matrix (not from GfG). **Toner cartridges** are the easiest computer component to recycle (MCQ answer).

#### How a laser printer prints (step by step)
1. The drum is given an electric charge.
2. A laser "draws" the page on the drum, removing charge where ink should go.
3. Toner powder sticks to the drawn areas.
4. The drum rolls the toner onto paper.
5. A hot **fuser** melts the toner into the paper.

| Point | Dot matrix | Inkjet | Laser |
|---|---|---|---|
| Type | Impact | Non-impact | Non-impact |
| Quality | Low | Good colour, photos | High (sharp text) |
| Speed | Slow, noisy | Medium | Fast |
| Consumable | Ribbon | Ink cartridge | Toner |
| Carbon copies | Yes | No | No |
| Running cost | Very low | High per page | Low per page |

#### Impact vs non-impact
| Impact | Non-impact |
|---|---|
| Head hits ribbon onto paper | No physical strike |
| Noisy | Quiet |
| Cheap consumables, multi-part forms | Better quality, many fonts |
| Dot matrix, daisy wheel, drum, chain | Inkjet, laser, thermal, LED |

### Advantages and disadvantages (monitors, GfG)
- Advantages: low power (LED/LCD), high resolution (4K), slim, many ports (HDMI, DisplayPort, USB-C).
- Disadvantages: cost of high-end panels, e-waste, **blue light → eye strain**, needs desk space.

### Common exam traps & quick MCQ facts
- Monitor = **VDU**. It is the primary output device.
- Keyboard is an **input** device (a transducer). Monitor is **not** an input device.
- Touchscreen, modem, USB drive = **both** input and output.
- OCR → characters/editable text; OMR → bubbles; MICR → cheques.
- MICR line has **no country code**.
- Barcode reader **emits light** (laser/LED) and reads reflection.
- CRT uses an **electron beam**; plasma uses a **grid of electrodes**; active matrix = **TFT**.
- Printer resolution = **DPI**; monitor density = **PPI**; refresh rate = **Hz**, minimum about **60 Hz**.
- Best quality large graphics = **plotter**.
- Dot matrix = impact printer with **pins**; can print carbon copies.
- Laser printer uses **toner**; inkjet uses liquid ink.
- Light pen uses a **photocell**.
- Joystick is used in CAD and games.

### How to answer the previous questions
- **"Which is output / not input / keyboard is a…" MCQs:** monitor, printer, speaker, plotter = output; keyboard = input device (transducer).
- **"Data are entered through…":** input device (keyboard).
- **"Monitor is also called…":** VDU.
- **MICR code does not contain…:** country code.
- **"Translate array of dots into text" / "scanner converts paper to editable document" / "software that translates scanned text":** OCR.
- **"Barcode reader emits…":** light (a laser/LED beam).
- **Plasma grid / active matrix / portable monitor / CRT image / refresh rate:** electrodes / TFT / flat panel (LCD) / electron beam / 60 times per second (60 Hz).
- **"Best quality graphics reproduction":** plotter. **"Printer resolution measured in":** DPI.
- **Written "What is OCR? OCR vs OMR" / "OMR vs MICR":** definition + how OCR works (5 steps) + the comparison table above.
- **"Resolution of a screen" / "Pixel and resolution":** define pixel, resolution = W × H, give 1920 × 1080 example and total-pixel calculation.
- **"Pixel number 130 → resolution?":** explain that resolution needs width × height; show the PPI interpretation (worked example 4).
- **"Plotter / Touch screen — what type of device?":** plotter = output; touch screen = both input and output.
- **"What is a graphics card?" / "Main parts of dot matrix printer":** see the graphics card and impact printer bullets.
- **"Factors when buying a monitor":** list the 10 factors above with one line each.

*Source (GfG): Input and Output Devices; What is a Monitor; Difference between CRT and LCD; Types of Printers; Difference between OMR and MICR; Difference between OMR and OCR; What is OCR; What is a Barcode Reader — https://www.geeksforgeeks.org/computer-science-fundamentals/input-and-output-devices/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/what-is-a-monitor/ ; https://www.geeksforgeeks.org/difference-between-crt-and-lcd/ ; https://www.geeksforgeeks.org/computer-organization-architecture/types-of-printers/ ; https://www.geeksforgeeks.org/difference-between-omr-and-micr/ ; https://www.geeksforgeeks.org/techtips/difference-between-omr-and-ocr/ ; https://www.geeksforgeeks.org/what-is-optical-character-recognition-ocr/ ; https://www.geeksforgeeks.org/what-is-a-barcode-reader/. TFT, plasma electrodes, 60 Hz refresh, DPI, MICR code contents, toner recycling, PPM/CPS and the PPI/frame-memory formulas are not from GfG (from the question bank and general knowledge).*

**Previous MCQ questions:**
- **কোনটি আউটপুট ডিভাইস?** *[BPSC Instructor 31.10.2022 compact it 69 (ET: N/A)]*
- **নিচের কোনটি ইনপুট ডিভাইস নয়?** *[BCIC Assistant Programmer 2022 compact it 61 (ET: BUET)]*
- **কি-বোর্ড একটি-** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*
- **Which one is output device?** *[BREB Assistant Enforcement Coordinator 2021 compact it 140 (ET: N/A)]*
- **Data are entered into a computer through;** *[BREB Assistant Enforcement Coordinator 2021 compact it 140 (ET: N/A)]*
- **কম্পিউটার মনিটরকে আরও বলা হয়-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*
- **Which one is not contained in MICR code?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 158 (ET: N/A)]*
- **The job of ________ is to translate the array of dots into text.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 162 (ET: N/A)]*
- **A barcode reader emits ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 162 (ET: N/A)]*
- **In a plasma display, gas is electrified by grid of ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 162 (ET: N/A)]*
- **Active matrix displays use ________ Technology.** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*
- **Portable computer এ কোন ধরনের Monitor সচরাচর ব্যবহৃত হয়?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*
- **Which of the following produces the best quality graphics reproduction?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **What type of device is computer keyboard?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)]*
- **To convert paper into an editable document, a scanner would employ ________ technology.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*
- **The resolution of a printer is measured in ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*
- **CRT monitor produce image by ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*
- **Monitor image is refreshed at least ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*
- **Which type of Software can translate scanned text into text that one can edit?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*

**Previous Written questions:**
- **What is OCR? Write down the difference between OCR and OMR.** *[NPCBL Junior Assistant Manager (ICT) 2022 compact it 642 (ET: BUET)]*
- **What do understand by the resolution of computer screen?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*
- **Pixel number 130 হলে রেজুলেশন কত হবে?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*
- **Plotter কোন ধরনের Device?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **পিক্সেল ও রেজ্যুলেশন কি ব্যাখ্যা করুন।** *[DMLC Assistant Teacher (ICT) 2021 compact it 827 (ET: N/A)]*
- **গ্রাফিক্স কার্ড কি?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*
- **ডট মেট্রিক্স প্রিন্টারের মূল উপাদান কি?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*
- **Touch Screen কি জাতীয় ডিভাইস?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 945 (ET: N/A)]*
- **Suppose you are entering data into computer but facing some problem with your monitor. You need to buy a new monitor. What factor should you consider in case of monitor?** *[Bangladesh Bank Assistant Maintenance Engineer 2016 compact it 1263 (ET: N/A)]*
- **Distinguish between OMR and MICR.** *[Bangladesh Bank Assistant Maintenance Engineer 2016 compact it 1263 (ET: N/A)]*

## Computer History, Generations & Inventors (15, 13)

### Why learn computer history?
- Exams love "who invented X", "first Y" and "which generation used Z" questions. They are 1-mark MCQs and easy marks if you remember a few tables.
- The story has one main idea: **every new switching device made computers smaller, faster, cheaper and more reliable** — gears → vacuum tubes → transistors → ICs → microprocessors → AI chips.
- A **computer generation** means a period in which computers were built with one main technology (GfG: each generation is "marked by technological advancement in hardware components, programming capabilities and performance").

### Before electronic computers
| Device | Year | Person | Fact |
|---|---|---|---|
| **Abacus** | ~4000 BCE (GfG) | China | First calculating device; beads on rods; add/subtract |
| **Napier's Bones** | 1617 | John Napier | Ivory multiplication rods; introduced decimal point idea (GfG) |
| **Pascaline** | 1642–44 | Blaise Pascal | Add and subtract with gears; made for his tax-collector father |
| **Stepped Reckoner** | 1673 | Leibniz | All four operations; used fluted drums |
| **Difference Engine** | 1820s | **Charles Babbage** | Polynomials; never fully built |
| **Analytical Engine** | 1830s | **Charles Babbage** | First general-purpose design (control unit, memory "store", punch-card I/O) → "Father of the Computer" |
| **First algorithm** | 1840s | **Ada Lovelace** | **First programmer** (wrote an algorithm for the Analytical Engine) |
| **Tabulating machine** | 1890 | Herman Hollerith | Punch cards; US Census; his company became **IBM in 1924** |
| **Differential Analyzer** | 1930 | Vannevar Bush | Analog computer (GfG calls it the first electronic computer — analog) |
| **Mark I** | 1944 | Howard Aiken, IBM + Harvard | First programmable digital computer (GfG) |
| **ENIAC** | 1945/46 | Eckert and Mauchly | **First general-purpose electronic (digital) computer**; 18,000 vacuum tubes; ~30 tons |
| **EDVAC** | 1949 | von Neumann design | Stored both data and instructions (stored-program idea) |
| **UNIVAC I** | 1951 | Eckert and Mauchly | First commercially successful computer |
| **IBM System/360** | 1964 | IBM | Compatible mainframe family using ICs |
| **Apple II / IBM PC / Macintosh** | 1977 / 1981 / 1984 | Jobs & Wozniak / IBM / Apple | PC era; Macintosh made **GUI** popular |
| **World Wide Web** | 1989–91 | Tim Berners-Lee | Information for everyone (GfG) |

- **ENIAC** weighed about 30 tons (GfG). Question bank: ENIAC stored **20 numbers** (20 ten-digit accumulators) in memory; **EDSAC** (1949, Cambridge, Maurice Wilkes) used **mercury delay-line** memory; **IBM 650** was the most popular first-generation machine (not from GfG).
- **Charles Babbage** = Father of the Computer. "Father of the **modern** computer": Alan Turing (theory, Turing machine) or John von Neumann (stored-program architecture) — both are seen in answer keys; write Babbage for "father of computer" and **Alan Turing** for "father of modern computer / computer science" (bank answer, not from GfG; verify the option list).
- **Stored-program concept** = program and data kept in the same memory → von Neumann architecture (EDVAC/EDSAC).

| Year | Milestone | Who, and why it matters |
|---|---|---|
| **~4000 BCE** | **Abacus** | the **first counting device** |
| **1642** | **Pascaline** | **Blaise Pascal** — first **mechanical calculator** (addition and subtraction) |
| **1830s** | **Analytical Engine** | **Charles Babbage**, the **"Father of the Computer"** — the first design with input, store, mill and output; **Ada Lovelace** wrote its algorithm and is the **first programmer** |
| **1890** | **Tabulating machine** | **Herman Hollerith** — **punched cards** for the US census; his company became **IBM** |
| **1944** | **Harvard Mark I** | first large-scale **automatic digital** computer |
| **1946** | **ENIAC** | **Eckert and Mauchly** — first general-purpose **electronic** computer, **18,000 vacuum tubes** |
| **1949** | **EDSAC / EDVAC** | first **stored-program** computers — the **von Neumann architecture** |
| **1951** | **UNIVAC I** | first **commercially sold** computer |
| **1971** | **Intel 4004** | the **first microprocessor** — a whole CPU on one chip, which starts the 4th generation |
| **1981** | **IBM PC** | the personal computer becomes a standard |
| **1989** | **World Wide Web** | **Tim Berners-Lee** at **CERN** proposes HTTP, HTML and the URL |

**The names examiners reuse:** **Charles Babbage** — Father of the Computer; **Ada Lovelace**
— first programmer; **John von Neumann** — stored-program concept; **Tim Berners-Lee** — the
WWW (not the Internet, which grew out of **ARPANET**, 1969); **Herman Hollerith** — punched
cards and the origin of IBM.

### Five generations
| Gen | Years | Technology | Language / features | Examples |
|---|---|---|---|---|
| **1st** | 1940–56 | **Vacuum tubes** | Machine language; magnetic drum memory; punch cards & paper tape; batch; huge, hot, unreliable | ENIAC, EDVAC, UNIVAC 1, IBM 650, IBM 701 |
| **2nd** | 1956–63 | **Transistors** (invented at Bell Labs, 1947) | Assembly + FORTRAN (1956/57), ALGOL (1958), COBOL (1959); magnetic core memory | IBM 1401, IBM 7090/7094, PDP-8, CDC 3600, UNIVAC 1107 |
| **3rd** | 1964–71 | **Integrated circuits (IC)** | High-level languages (BASIC, PASCAL, PL/1); OS, multiprogramming, time-sharing; keyboard + monitor; minicomputers | IBM 360/370, PDP-11, Honeywell 6000, UNIVAC 1108 |
| **4th** | 1971–now | **Microprocessor (LSI/VLSI)** | C, C++; PCs, networks, GUI; semiconductor RAM/ROM; virtual memory | IBM PC, Apple II, Macintosh, Altair 8800, CRAY-1 |
| **5th** | 1980–now | **AI, ULSI**, parallel processing | Natural language, voice recognition, robotics, expert systems; Java, .NET | Laptops, tablets, smartphones, AI systems |

#### Characteristics compared (GfG)
| Feature | 1st | 2nd | 3rd | 4th | 5th |
|---|---|---|---|---|---|
| Main part | Vacuum tube | Transistor | IC | VLSI microprocessor | ULSI + AI |
| Memory | Magnetic drum / tape | Magnetic core | Larger core, disk | Semiconductor RAM/ROM | Very large semiconductor |
| Language | Machine | Assembly, early HLL | High-level | C, C++, 4GL | Natural language / AI |
| I/O | Punch card, paper tape | Punch card, tape | Keyboard, monitor | Mouse, GUI | Touch, speech |
| Size | Room-sized | Smaller | Minicomputer | Desktop / PC | Pocket |
| Heat & power | Very high | Less | Much less | Low | Very low |
| Reliability | Poor | Better | Good | Very good | Best |

- **Intel 4004** (1971) put the CPU on one chip → **microprocessor first used in the 4th generation** (MCQ answer).
- **VLSI** chips start in the **4th generation** (written question). LSI also belongs to the 4th; **ULSI** = 5th.
- **Base of 5th generation:** Artificial Intelligence (ULSI technology + parallel processing).
- "In which year were chips (ICs) first used?" — the bank answer is **1964** (start of the third generation; GfG dates gen 3 as "1960s–1970s", so treat as ~mid-1960s) (verify). The IC itself was invented in 1958 by Jack Kilby (not from GfG).

#### Integration scale (helps "which generation" MCQs; not from GfG)
| Scale | Approx. transistors per chip | Generation |
|---|---|---|
| SSI (small) | up to 100 | 3rd |
| MSI (medium) | 100–1,000 | 3rd |
| LSI (large) | 1,000–100,000 | 4th |
| VLSI (very large) | 100,000–1 million+ | 4th |
| ULSI (ultra large) | millions+ | 5th |

![Evolution of computers across five generations: first 1940-1956 vacuum tubes, second 1956-1963 transistors, third 1964-1971 integrated circuits, fourth 1971-present microprocessors, and future generation using artificial intelligence](images/computer-generations-gfg.webp)

***The one thing that defines each generation is its switching component** — memorise that and the dates follow. **1st (1940-56): vacuum tubes** — huge, hot, used machine language; ENIAC and UNIVAC I. **2nd (1956-63): transistors** — smaller and far more reliable, assembly and early COBOL/FORTRAN. **3rd (1964-71): integrated circuits (SSI/MSI)** — many transistors on one chip, keyboards and monitors arrive, high-level languages. **4th (1971-present): the microprocessor (LSI/VLSI)** — the whole CPU on one chip, starting with the **Intel 4004 in 1971**, which is what made the personal computer possible. **5th: ULSI and artificial intelligence** — parallel processing, natural-language interfaces, quantum research. Note the generation numbers are about **hardware technology, not speed**, which is why "4th generation" still covers today's machines. (Diagram: GeeksforGeeks, "Generations of Computer".)*
Each generation makes computers smaller, faster and cheaper. Remember the four keywords: tube, transistor, IC, microprocessor.

### How to write "What is a computer generation? Describe the features" (written, step by step)
1. Define: "A generation is a stage of computer development identified by the main switching technology used."
2. Draw the 5-row table (years, technology, memory, language, examples).
3. Add 2 advantages and 2 limits for each generation (e.g. 1st: first electronic, but huge heat; 2nd: smaller but still punch cards; 3rd: OS + multitasking; 4th: PCs and networks; 5th: AI, natural language).
4. Finish with the trend line: speed ↑, size ↓, cost ↓, reliability ↑.

### Other "who / when" facts (from question bank; not from GfG unless marked)
| Question | Answer |
|---|---|
| World's first programming language (high-level, implemented) | **FORTRAN** (1957, John Backus, IBM); earlier, unimplemented: Plankalkül (Konrad Zuse) |
| First artificial satellite | **Sputnik 1, 4 October 1957** (USSR) |
| WWW inventor | **Tim Berners-Lee** (1989 proposal at CERN / 1990 first browser) (GfG) |
| First search engine | **Archie** (GfG, 1990) |
| First web browser | WorldWideWeb (1990, Tim Berners-Lee); first graphical browser **Mosaic (1993)** (GfG) |
| QWERTY keyboard | **Christopher Latham Sholes** (1870s) |
| Chess computer by IBM | **Deep Blue** (beat Garry Kasparov, 1997) |
| "Copy and Paste" | **Larry Tesler** (Xerox PARC) |
| Mouse inventor | Douglas Engelbart (1960s) |
| Internet start | **1969 ARPANET**; TCP/IP switch **1 Jan 1983** |
| Internet in Bangladesh | 1996 (online, VSAT); dial-up e-mail 1993 |
| Gmail launched | **2004** (1 April) |
| Facebook founder | **Mark Zuckerberg** (2004) |
| Bangla font/keyboard (Bijoy) | **Mustafa Jabbar (1988)**; earlier **Shahid Lipi** (Saif ud Doula, 1985) |
| "The Big Blue" | **IBM** |
| Windows codename "Longhorn" | **Windows Vista** |
| Transistor inventors | Bardeen, Brattain, Shockley (Bell Labs, 1947) |
| First microprocessor | Intel 4004 (1971), 4-bit |
| World's most powerful supercomputer (as of June 2026, per bank answer) | LineShine, China (verify — changes every year; El Capitan, USA topped the TOP500 list in 2024–25) |

### Common exam traps & quick MCQ facts
- **First electronic general-purpose computer = ENIAC**, not UNIVAC (UNIVAC = first commercial).
- **First programmable digital computer = Mark I** (GfG).
- **First programmer = Ada Lovelace**; **Father of computer = Charles Babbage**.
- **First high-level language = FORTRAN**.
- Microprocessor & VLSI → **4th generation**; transistor → 2nd; IC → 3rd; AI/ULSI → 5th.
- 1st generation memory = **magnetic drum**; 2nd = **magnetic core**; 4th = **semiconductor**.
- EDSAC memory = **mercury delay line**.
- ENIAC: 18,000 vacuum tubes, ~30 tons, stores 20 numbers.
- Most popular 1st-gen computer = **IBM 650**.
- Hollerith's company → **IBM** (1924).
- Deep Blue = IBM chess computer; Sputnik = 1957; Gmail = 2004.
- "Which is not true?" items usually mix up generation and technology — check each against the generation table.

### How to answer the previous questions
- **"First high-level programming language" (MCQ, written):** FORTRAN.
- **EDSAC memory type:** mercury delay-line memory.
- **"Year chips first used":** 1964 (IBM 360, start of 3rd generation) — verify option list.
- **"World's first electronic computer":** ENIAC.
- **WWW father / "invented WWW in 1989":** Tim Berners-Lee.
- **First programmer:** Ada Lovelace. **IBM chess computer:** Deep Blue. **First satellite:** 1957 (Sputnik). **QWERTY:** Christopher Latham Sholes.
- **"Microprocessor first used in which generation":** fourth. **"VLSI starts in which generation":** fourth.
- **ENIAC memory:** 20 numbers. **Most popular 1st-gen:** IBM 650.
- **"Who is associated with the invention of computer" / "father of modern computer":** Charles Babbage (father of computer); for "modern" pick Alan Turing (or von Neumann if Turing is absent).
- **"Not true" MCQ:** test every option against the generation table and pioneers table.
- **"Base of 5th generation":** Artificial Intelligence (ULSI).
- **Written "What is computer generation? Describe features":** use the 4-step method + both tables.
- **Copy-paste inventor / Internet start / Bangla font / Gmail / Facebook / Big Blue / Longhorn / supercomputer:** see the who/when table.

*Source (GfG): History of Computers; Generations of Computers – Computer Fundamentals; Computer: Definition, History, Types; search summary for Search Engine History — https://www.geeksforgeeks.org/computer-science-fundamentals/history-of-computers/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/generations-of-computers-computer-fundamentals/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/computer/ ; https://www.geeksforgeeks.org/software-engineering/search-engine/ (history and generations pages re-read for this revision). The "who/when" table, integration-scale table and machine details marked above are not from GfG.*

**Previous MCQ questions:**
- **Which one is the first high level programming language?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)]*
- **EDSAC কম্পিউটার এ ডাটা সংরক্ষণের জন্য কি ধরণের মেমরি ব্যবহার হত?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 120 (ET: N/A)]*
- **In which year were chips used inside the computer for the first time?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*
- **Which was the world's first electronic computer?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*
- **WWW (World Wide Web) এর জনক কে?** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*
- **English scientist ________ invented the World Wide Web in 1989.** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*
- **Who is known as the first computer programmer?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)]*
- **________ was a chess-playing computer developed by IBM?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*
- **When was first artificial satellite established?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*
- **Who invented QWERTY keyboard?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*
- **Microprocessor is used first in which generation computers?** *[DESCO Assistant Engineer (CSE) 2016 compact it 257 (ET: N/A)]*
- **How many numbers could ENIAC store in its internal memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)]*
- **Which of the following is not true?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*
- **Which was the most popular first-generation computer?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*
- **Who among the following is associated with the invention of computer?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 269 (ET: N/A)]*

**Previous Written questions:**
- **What is the base of 5th generation Computer?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **কম্পিউটার প্রজন্ম বলতে কী বোঝায়? কম্পিউটারের বিভিন্ন প্রজন্মের বৈশিষ্ট্য বর্ণনা করুন।** *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 compact it 405 (ET: N/A)]*
- **What is first programming language?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*
- **বিশ্বের সবচেয়ে শক্তিশালী সুপার কম্পিউটারের নাম কী?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*
- **“Copy and Paste” এর উদ্ভাবক কে?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*
- **Internet চালু হয় কত সালে?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **আধুনিক Computer এর জনক কাকে বলা হয়?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **Bangla font এর উদ্ভাবক কে?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **Which year gmail is started? (a) 1998 (b) 1988 (c) 2004 (d) 2021** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **Facebook এর জনক কে?** *[DMLC Assistant Teacher (ICT) 2021 compact it 826 (ET: N/A)]*
- **Which It company nickname is “The Big Blue”?** *[BSEC Assistant Director (MIS) 2021 compact it 938 (ET: IBA)]*
- **Whose codename was Longhorn?** *[BSEC Assistant Director (MIS) 2021 compact it 938 (ET: IBA)]*
- **১৭. কোন প্রজন্মের কম্পিউটারে VLSI (Very Large Scale Integration) চিপ ব্যবহার শুরু হয়?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 942 (ET: N/A)]*

## Programming Languages & Language Translators (14, 3)

### What is a programming language?
- A **programming language** is a set of words, symbols and rules (**syntax**) that we use to give instructions to a computer.
- Analogy: you talk to a Bangladeshi friend in Bangla and to a Chinese friend in Chinese. To talk to a CPU you must finally speak **binary (0/1)**. Programming languages + translators let humans write in an easier language and still reach binary.
- GfG key terms: **syntax** = rules for writing code (like grammar); **data types** (int, float, string, boolean); **variables** = named storage; **operators** (+, −, ==); **control statements** (if, loops); **paradigms** = styles such as procedural (C), object-oriented (Java), functional (Haskell).

### Three types of computer languages
| Type | Meaning | Translator | Example |
|---|---|---|---|
| **Machine language** | 0s and 1s | None (**directly understood**) | `10110000 01100001` |
| **Assembly language** | Mnemonics (ADD, MOV, SUB) | **Assembler** | x86, ARM, 8085 asm |
| **High-level language** | English-like | **Compiler / interpreter** | C, Java, Python |
- **The only language a digital computer understands = machine language** (MCQ, asked many times). It is the only language that needs **no translation**.
- **Object code** = machine-language file that tells the CPU what to do (output of a compiler/assembler, e.g. `.obj`, `.o`).
- MCQ: "three main types of computer languages" = **machine, assembly, high-level**.
- **Low-level** = machine + assembly (close to hardware; machine-dependent). **High-level** = portable, readable.
- **C is sometimes called a "middle-level" language** because it has high-level syntax but can also work with memory addresses and bits (not from GfG).

### Same task in three levels (add 5 + 3)
```text
High-level (C):        int s = 5 + 3;
Assembly (8086):       MOV AL, 05h     ; put 5 in register AL
                       ADD AL, 03h     ; AL = AL + 3  -> 08h
Machine code (8086):   B0 05  04 03    ; the same two instructions in hex bytes
```
- Line 1 is easy for humans. Lines 2–3 are mnemonics, one per CPU instruction. The last line is what the CPU actually reads. (Opcodes B0/04 are 8086 MOV AL,imm / ADD AL,imm; not from GfG.)

### Generations of programming languages (GfG)
| Gen | Name | Example | Advantage | Disadvantage |
|---|---|---|---|---|
| **1GL** | Machine language | Binary 0/1 | Fast, no translator | Hard to learn, hard to find errors, machine-dependent |
| **2GL** | Assembly language | MOV, ADD | Easier than binary, easy to modify | Needs assembler; machine-dependent |
| **3GL** | Procedural high-level | C, Pascal, FORTRAN, COBOL | English-like, fewer lines, portable | Needs compiler/interpreter |
| **4GL** | Non-procedural (say *what*, not *how*) | SQL, FoxPro, Focus | Easy, fast app building, fewer errors | High memory use, poor hardware control, less flexible |
| **5GL** | AI / logic / constraint languages | PROLOG (also LISP, Mercury) | Machine can make decisions, less programmer effort | Complex, needs more resources |

### High-level vs low-level (written)
| Point | Low level (assembly) | High level |
|---|---|---|
| Machine dependent | Yes | No (portable) |
| Uses | Mnemonics | English words |
| Hardware control | Direct | Limited |
| Speed | Faster, compact | Slower, larger |
| Memory use | Small | More |
| Translator | Assembler | Compiler/interpreter |
| Ease | Hard to write, debug | Easy to write, debug |
| Examples | 8086 asm, machine code | C, Python, Java, COBOL |

### Language processors (translators)
GfG: "A language processor (or translator) is software that converts source code from one programming language into another language or machine code while identifying translation errors."

- **Compiler:** reads the **entire program** in one go and translates it to machine code (MCQ: "converts an entire program into machine language" = **compiler**). Errors are listed **after** the whole scan. The object program can then run many times without re-translation. Examples: C, C++, C#.
- **Interpreter:** translates **one statement**, runs it immediately, then moves to the next. Stops at the first error. Produces **no object code**. Examples: Python, Perl, MATLAB, Ruby, JavaScript.
- **Assembler:** converts assembly mnemonics (ADD, MUL, MOV) into binary. It is machine-dependent (8085 and 8086 assemblers differ).
- Related tools (not from GfG): **linker** joins object files and libraries into one executable; **loader** puts the executable into RAM to run; **preprocessor** handles `#include`/`#define` before compiling.

#### How a C program becomes a running program (step by step)
1. Write **source code** `hello.c` (a list of commands/instructions in a high-level language).
2. **Preprocessor** expands `#include <stdio.h>`.
3. **Compiler** checks **syntax** and produces assembly/object code `hello.o`.
4. **Linker** adds library code (printf) → `hello.exe` / `a.out`.
5. **Loader** loads it into RAM; the CPU executes the machine code.

```c
#include <stdio.h>          // preprocessor brings in printf
int main(void) {            // program starts here
    printf("Hello\n");      // call library function
    return 0;               // 0 = success to the OS
}
```
Expected output: `Hello`. If you write `printf("Hello\n")` without `;`, the compiler stops with a **syntax error** — translators "do not translate statements correctly when they have syntax errors" (MCQ).

#### Compiler vs interpreter (GfG table)
| Aspect | Compiler | Interpreter |
|---|---|---|
| Translation | Whole program at once | Line by line |
| Object code | Generated | Not generated |
| Execution speed | Faster | Slower |
| Error report | After full scan (all errors) | Stops at first error |
| Debugging | Harder | Easier |
| Memory | More (object code) | Less |
| Examples | C, C++, C# | Python, Perl, JavaScript, Ruby |

#### Assembler vs compiler
| Assembler | Compiler |
|---|---|
| Input: assembly language | Input: high-level language |
| One mnemonic → one machine instruction | One statement → many machine instructions |
| Simple, fast | Complex (lexical, syntax, semantic analysis, optimisation) |

![A compiler takes high level language and produces machine language](images/compiler-flow-gfg.png)

![An interpreter takes high level language and produces machine language](images/compiler-vs-interpreter-gfg.png)

*There are **three language translators**, and the exam tests the differences between them. A **compiler** reads the **whole program at once** and produces a separate **object/executable file**; it reports **all the errors together**, and once compiled the program runs **fast and without the compiler present** (C, C++). An **interpreter** translates and executes **one statement at a time**, keeps **no executable file**, **stops at the first error** — which makes debugging easier — and is **slower**, because translation happens again every run (Python, older BASIC). An **assembler** is the third one, and it is different in kind: it converts **assembly language** (mnemonics like `MOV`, `ADD`) into **machine code**, one line to roughly one instruction. Java sits between the two models: `javac` **compiles to bytecode**, and the **JVM then interprets or JIT-compiles** it — which is exactly what makes Java platform-independent. In every case the final product is **machine code (0s and 1s), the only thing the CPU can actually run**. (Diagrams: GeeksforGeeks, "Difference between Compiler and Interpreter".)*
Everything must end as machine code before the CPU can run it.

### Other MCQ facts
- **Source code** = the program text a programmer writes = a **list of commands / set of instructions** (MCQ).
- All languages need you to follow rules of **syntax** (MCQ).
- **Standard C compilers:** GCC, Clang, MSVC, Turbo C, Intel C. "CodeBlocks C Compiler" is not a compiler (Code::Blocks is an **IDE** that uses GCC/MinGW) (MCQ answer).
- **Not a programming language (MCQ): Tesla** (a car company / unit of magnetic flux).
- **Language for websites:** **HTML** (markup) + CSS + JavaScript; server side PHP, Python, Java.
- Java and C# are compiled to an intermediate code (**bytecode / MSIL**) and then run by a virtual machine — a **hybrid** of compiling and interpreting (not from GfG).

### Platform-independent software (written)
- Definition: software that runs on any OS/hardware **without change** to its code.
- **Java** compiles to **bytecode** (`.class`) run by the **JVM** on Windows, Linux or macOS → "write once, run anywhere".
- Other examples: Python scripts (need the Python interpreter), web apps in browsers (HTML/JS), LibreOffice, VLC, Firefox (available for many OSs).
- Contrast: a `.exe` built for Windows x86 is **platform-dependent**; it will not run on Linux.
- (Bytecode/JVM part is not from GfG.)

### Which language to learn Android (MCQ)?
- **Java** (also Kotlin, which Google prefers today). iOS is an OS, not a language (iOS apps use Swift/Objective-C).

### First language
- **FORTRAN** (1957, John Backus, IBM) is generally called the first high-level language. COBOL = business; LISP = AI; BASIC = beginners.

### Common exam traps & quick MCQ facts
- Language that needs **no translator** = machine language (1GL).
- Assembler = assembly → machine; compiler = whole high-level program; interpreter = line by line.
- Interpreter creates **no object code**; compiler does.
- Compiled programs run **faster**; interpreted programs are **easier to debug**.
- SQL = **4GL** (non-procedural); PROLOG = **5GL**; C/COBOL/FORTRAN = 3GL.
- Assembly is low-level and **machine-dependent**.
- Code::Blocks = IDE, not compiler; GCC = compiler.
- HTML is a **markup** language, not a programming language in the strict sense.
- Java portability comes from **bytecode + JVM**.
- Object code = machine-language output; source code = human-written program.
- Errors that stop translation = **syntax errors**; wrong output with no error = **logic error**.

### How to answer the previous questions
- **"Language directly understood / needs no translation / only language of a digital computer":** machine language.
- **"Converts an entire program into machine language" / "translates a source file into machine language":** compiler.
- **"Rules of ___":** syntax. **"Object code is the ___ language file":** machine.
- **"Not a standard C compiler":** the IDE option (Code::Blocks). **"Not a programming language":** Tesla.
- **"Translators fail when statements have ___":** syntax errors.
- **"Source code is a(n) ___":** list of commands / set of program instructions.
- **"Language to build website":** HTML.
- **"Three main types of languages":** machine, assembly, high-level.
- **Written "Platform independent software with example":** definition + Java bytecode/JVM steps + 2–3 other examples + contrast with a Windows .exe.
- **Written "High-level vs low-level with examples":** use the 8-row table + the 5+3 example in three levels.
- **"Which language for Android":** (c) Java.

*Source (GfG): Language Processors: Assembler, Compiler and Interpreter; Introduction to Programming Languages; Difference between Assembly Language and High Level Language; Generations of Programming Languages — https://www.geeksforgeeks.org/computer-science-fundamentals/language-processors-assembler-compiler-and-interpreter/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/introduction-to-programming-languages/ ; https://www.geeksforgeeks.org/difference-between-assembly-language-and-high-level-language/ ; https://www.geeksforgeeks.org/blogs/generation-programming-languages/. Java bytecode/JVM, Android language, linker/loader, opcode bytes and the MCQ-specific items are not from GfG.*

**Previous MCQ questions:**
- **Which language is directly understood by the Computer without translating?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 57 (ET: N/A)]*
- **A computer program that converts an entire program into machine language is called a/an:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 58 (ET: N/A)]*
- **Which of the following language does not need any translation?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*
- **A ________ translate file of program source code into machine language.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*
- **All programming languages require users to follow certain rules of ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 162 (ET: N/A)]*
- **Object code is the ________ language file that tells the CPU what to do.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)]*
- **Which of the following is not standard compiler of C programming language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*
- **Which is not a programming language below?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*
- **Language compilers and interpreters does not translate statements correctly when they have____** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)]*
- **The only language understood by a digital computer is called ________** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*
- **Source code is a(an) ________.** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*
- **The only language understood by a digital computer is called-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*
- **Which language is used to build website?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*
- **What are the three main types of computer languages?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*

**Previous Written questions:**
- **What is platform independent software discuss with example?** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 514 (ET: MIST)]*
- **Difference between High level languages and low level language with some example?** *[SPCB Sub-Assistant Programmer 2022 compact it 739 (ET: N/A)]*
- **Which language help you to learn android programming? (a) C (b) C++ (c) Java (d) IOS** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*

## System Software vs Application Software, OS & Utilities (11, 5)

### Software
- **Software** = programs (instructions) that make hardware do work. GfG: "a set of instructions or commands that direct a computer to perform specific tasks". Hardware = physical parts; software = you cannot touch it. **"Consists of instructions that control the computer" = Programs** (MCQ).
- Analogy: hardware is the **body**, software is the **mind**. A body without a mind does nothing; a mind without a body cannot act.
- A **program** is one set of instructions; **software** is a program (or many programs) plus data and documentation.

### Hardware vs software (written)
| Point | Hardware | Software |
|---|---|---|
| Nature | Physical, can touch | Logical, cannot touch |
| Made by | Manufacturing (factory) | Programming (developers) |
| Damage | Wears out, breaks, affected by heat/dust | Does not wear out; gets bugs or viruses |
| Copy | Cannot be copied easily | Can be copied/downloaded easily |
| Failure fix | Replace the part | Patch / update / reinstall |
| Examples | Keyboard, CPU, RAM, monitor | Windows, MS Word, Chrome |
- They depend on each other: hardware is useless without software, and software needs hardware to run. (Table rows except the first are not from GfG.)

### Classification at a glance
| | **System software** | **Application software** |
|---|---|---|
| Purpose | runs and manages the **computer itself** | does a **job for the user** |
| Who it serves | the hardware and the other software | the person at the keyboard |
| When it runs | **starts with the machine** and runs all the time | started by the user, when needed |
| Written in | usually low-level / C | usually high-level languages |
| Can you work without it? | **no** — the machine will not run | yes — it is optional |

**System software** splits into: the **operating system** (Windows, Linux, Android — the
master control program); **language processors** (compiler, interpreter, assembler);
**device drivers** (which teach the OS to speak to one specific piece of hardware);
**utility software** (antivirus, disk defragmenter, backup, compression — housekeeping tools);
and **firmware** (software burned into ROM, such as the **BIOS/UEFI** — the thing that makes
firmware special is that it lives **on the hardware itself**, not on the disk).

**Application software** splits into **general purpose** (one package, many users — MS Word,
Excel, a browser, Photoshop) and **customised / tailor-made** (written for one organisation —
a bank's core banking system, a railway reservation system, an airline booking system).
A third category worth naming is **utility**, which sits awkwardly between the two.

### System software
- GfG: system software "operates directly on computer hardware and provides basic functionality to both users and other software". It is the **interface between hardware and applications**, because hardware understands only 0/1. MCQ: "programs that help the computer manage its tasks and devices" = **system software**.
- **Features (GfG):** close to the hardware; usually written in a low-level language (C, C++, Rust, assembly); hard to design; fast; less interactive.

| Type | Job | Examples |
|---|---|---|
| **Operating System** | First program loaded at start; manages CPU, memory, files, devices; gives the user interface | Windows, Linux, macOS, Android |
| **Language processors** | Translate code | Compiler, interpreter, assembler |
| **Device drivers** | Let the OS talk to a device | Printer, mouse, modem, graphics driver |
| **Utility software** | Analyse, configure, optimise and maintain the system | Antivirus, disk defragmenter, disk cleanup, backup, compression (WinZip), memory tester, registry cleaner |
| **Firmware** | Software stored in hardware chips (ROM/flash) | BIOS/UEFI, router firmware; **firmware drives microprocessor-based systems** (MCQ) |
- **Most widely used OS (MCQ): Windows** (on desktops/laptops; Android leads on phones — not from GfG).
- **Not application software (MCQ): Red Hat Linux** (it is an OS = system software). **Not an OS (MCQ): Oracle** (a database product).
- **Uninstall** a program to remove it from a PC (Control Panel → Programs and Features / Settings → Apps).

### Application software
- GfG: software "designed to fulfil end-user requirements" — word processing, spreadsheets, email, browsing.
- **Features (GfG):** specialised tasks; needs more storage; interactive and user-friendly; easy to design; written in high-level languages.
- **General purpose:** MS Word, Excel, PowerPoint, browsers, media players. **Customized (tailor-made):** railway/airline reservation, invoice management, bank core software.
- **Macros** let users **customize programs** (MCQ) — e.g. automate repeated work in Word/Excel with recorded steps or VBA.
- **Game engine (MCQ):** software framework to build games (rendering, physics, sound, input, scripting). Examples: **Unity, Unreal Engine, Godot, CryEngine**. A **Hex editor** is not a game engine; a **closure** (programming concept) is not a required part of a game engine.

### Software by licence / cost (GfG)
| Type | Cost | Source code | Example |
|---|---|---|---|
| **Freeware** | Free | Closed (no right to modify) | Adobe Reader, old MSN/Yahoo Messenger |
| **Shareware** | Free trial (e.g. 30 days), then pay | Closed | WinZip, CuteFTP, GetRight |
| **Open source** | Free or paid | Open — you can study, modify, share | Linux, Firefox, Apache, OpenOffice, PHP |
| **Proprietary (closed source)** | Paid licence | Closed | MS Windows, MS Office |

### System vs application (exam table, GfG)
| Point | System software | Application software |
|---|---|---|
| Purpose | Manages hardware, gives a platform | Performs specific user tasks |
| Written in | C, C++, Rust, assembly | Java, Python, C#, JavaScript, C++ |
| Runs | From boot to shutdown | When user opens it |
| Depends on | Runs independently | Needs system software |
| User interaction | Little (background) | High (GUI/CLI) |
| Scope | General purpose | Task-specific |
| Size / storage | Usually smaller | Usually larger |
| Examples | OS, drivers, language processors, utilities | Word, Chrome, VLC, Photoshop |

### System software vs utility
| Point | System software | Utility software |
|---|---|---|
| Need | **Essential** — computer cannot run without an OS | Optional |
| Purpose | Run the system | Extra tools to maintain/protect it |
| Runs | All the time | When needed / scheduled |
| Example | OS | Antivirus (Avast), Disk Cleanup, Defragmenter |

### Operating system in one look
- **Definition:** the OS is the system program that acts as an interface between the user and the hardware and manages all resources.
- Functions: **process** (CPU scheduling), **memory**, **file**, **device (I/O)** management, **security** (login, permissions), **user interface** (GUI/CLI), error detection and job accounting. (See the OS topic in the future list.)
- Examples by device: Windows/macOS/Linux (PC), Android/iOS (phone), Windows Server/Linux (server), RTOS (embedded).

![Layered view of a computer: users at the top, then application programs such as a text editor, compiler and database system, then the Operating System, then Hardware at the bottom](images/os-diagram-gfg.webp)

*The layers, top to bottom, and **each one only talks to its neighbours**. **Users** work with **application programs**; the applications never touch the hardware directly but ask the **operating system** through **system calls**; and only the OS, running in **privileged (kernel) mode**, actually drives the **hardware**. That separation is the whole reason an OS exists: a word processor does not need to know what brand of printer or disk you own, and one misbehaving application cannot crash the machine. It also explains the exam definition of an OS as **"an interface between the user and the hardware"** and as a **resource manager** for CPU, memory, files and devices. (Diagram: GeeksforGeeks, "Introduction of Operating System".)*
Users work with apps. Apps work through system software. System software controls the hardware.

### Advantages and disadvantages
- System software: + efficient hardware use, + common platform for all apps; − hard to build, − a crash affects the whole computer.
- Application software: + solves real tasks, + easy to use; − needs an OS, − takes storage, − may be costly (licence).

### Common exam traps & quick MCQ facts
- OS, compiler, driver, antivirus, BIOS = **system** software (utility and firmware are kinds of system software).
- Linux / Red Hat / Ubuntu = OS → **not** application software.
- Oracle, MySQL = DBMS → **not** an OS.
- Software used to drive microprocessor-based systems = **firmware**.
- Programs that customise other programs = **macros**.
- Remove software = **uninstall** (not delete the shortcut).
- Device driver lets the **OS** talk to hardware.
- Shareware = try first, pay later; freeware = free but closed; open source = code visible.
- The first program loaded at start-up (after BIOS) = **operating system**.
- Game engines: Unity, Unreal, Godot — a hex editor is not one.

### How to answer the previous questions
- **"Software that lets users customize programs":** macros.
- **"Instructions that control the computer":** programs (software).
- **"To remove a program":** uninstall it.
- **"Most used OS":** Windows.
- **"Programs that help the computer manage tasks and devices":** system software.
- **Game engine MCQs:** not required = closure; not a game engine = hex editor (or any non-engine tool in the options).
- **"Not application software":** Red Hat Linux. **"Not an OS":** Oracle.
- **"Software that drives microprocessor-based systems":** firmware.
- **Written "System vs application software" (asked 4 times):** two definitions + the 8-row table + 3 examples each (System: Windows, printer driver, compiler; Application: MS Word, Chrome, VLC).
- **Written "What is software? Explain system and application with examples" (41st BCS):** definition + the classification diagram + one line per type.
- **Written "Hardware vs software with examples":** use the hardware vs software table.

*Source (GfG): Software and Its Types; System Software vs Application Software; Difference between System Software and Utility Software; Functions of Operating System; Open Source, Freeware and Shareware Softwares (search summary) — https://www.geeksforgeeks.org/computer-science-fundamentals/software-and-its-types/ ; https://www.geeksforgeeks.org/operating-systems/difference-between-system-software-and-application-software/ ; https://www.geeksforgeeks.org/difference-between-system-software-and-utility-software/ ; https://www.geeksforgeeks.org/operating-systems/functions-of-operating-system/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/open-source-freeware-and-shareware-softwares/. The page https://www.geeksforgeeks.org/difference-between-freeware-and-shareware/ returned 404. The MCQ specifics (Windows most used, Oracle not an OS, macros, game engine, hardware vs software rows) are not from GfG.*

**Previous MCQ questions:**
- **Type of software which is designed for users to customize programs is-** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*
- **Consist of Instructions that control the computers ________.** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*
- **To remove a program from your computer you can it,** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*
- **সর্বাধিক ব্যবহৃত Operating system কোনটি?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*
- **Some program exists for computers use to help it manage it task and devices, which are called-** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*
- **Which one of the following is not required in a game engine?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*
- **All of the following are considered gaming engine except-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*
- **Which is not Application software?** *[DESCO Assistant Engineer (CSE) 2016 compact it 257 (ET: N/A)]*
- **Which is not application software?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*
- **Which one is not operating system software?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*
- **The software used to drive microprocessor based systems is called ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*

**Previous Written questions:**
- **What is the difference between System Software and Application Software?** *[NPCBL Junior Assistant Manager (ICT) 2022 compact it 642 (ET: BUET)], [Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **Software বলতে কী বোঝেন? উদাহরণসহ System Software and Application Software -এর সংক্ষিপ্ত বর্ণনা দিন?** *[41th BCS 2021 compact it 881 (ET: N/A)]*
- **Differentiate between system software and application software.** *[Multiple Ministry Assistant Programmer 2017 compact it 1228-1229 (ET: N/A)]*
- **Define system software and application software with three examples of each.** *[Bangladesh Bank Assistant Maintenance Engineer 2016 compact it 1263 (ET: N/A)]*
- **b) What are the main differences between software and hardware? Discuss with examples.** *[Ministry of Finance Programmer 2013 compact it 1271 (ET: N/A)]*

## Internet, Web, Browsers, Search Engines & File Formats (13, 2)

### Internet vs World Wide Web (start here)
- **Internet** = a global **network of networks** (the roads). It carries every kind of data: e-mail, file transfer, video calls, games, web pages.
- **World Wide Web (WWW)** = a huge collection of linked **web pages and resources** (the shops on the roads), opened with a browser over **HTTP/HTTPS**.
- GfG: "The Internet provides the infrastructure… the Web is a service that uses the Internet." Internet is the **superset**; WWW is a **subset**.

| Point | Internet | WWW |
|---|---|---|
| What | Hardware + network infrastructure | Service of linked documents |
| Started | 1960s (ARPANET, 1969, US Dept. of Defense) | 1989 (Tim Berners-Lee, CERN) |
| Protocols | TCP/IP, FTP, SMTP, POP3, many more | Mainly HTTP/HTTPS |
| Access | Many apps/devices | Mainly a web browser |
| Relation | Superset | Subset |

- Related words: **web page** (one document), **website** (pages under one domain), **home page** (first page), **web server** (computer that stores and sends pages), **URL** (address, e.g. `https://www.bb.org.bd/en/index.php` = protocol + domain + path), **hyperlink** (clickable link).

### Web browser
- GfG: "Application software that allows users to access, search, and view information on the World Wide Web by communicating with web servers."
- **Examples:** Chrome, Firefox, Edge, Safari, Opera, Brave, Vivaldi, Internet Explorer (old). **Not a browser (MCQ): Facebook, Windows (OS), Google/Bing (search engines).** Internet Explorer **is** a browser (not a social network).
- **Text-based browser:** **Lynx** (MCQ). Others: Links, w3m (not from GfG).
- **History (GfG):** first browser **WorldWideWeb (later Nexus), 1990, Tim Berners-Lee** → first popular graphical browser **Mosaic (1993)** → **Netscape (1994)** → **Internet Explorer (1995)** → Firefox, Chrome (2008), Safari, Opera.

#### How a browser works (GfG steps)
1. You type a URL in the address bar.
2. The browser asks a **DNS** server to turn the domain name into an **IP address**.
3. It sends an **HTTP/HTTPS** request to that web server.
4. The server sends back HTML, CSS, images and JavaScript.
5. The browser's rendering engine draws the page.

#### Browser parts (GfG)
| Part | Job |
|---|---|
| User interface | Address bar, back/forward, bookmarks |
| Browser engine | Links the UI and rendering engine |
| Rendering engine | Reads HTML/CSS, runs JavaScript, paints the page (Blink in Chrome, Gecko in Firefox, WebKit in Safari — not from GfG) |
| Networking | Fetches data (HTTP) |
| UI backend | Draws basic widgets |
| Data storage | Cookies, cache, local storage |

- **Cookies (GfG):** small text files a browser saves about your activity and preferences — remember logins, personalise pages, support targeted ads.
- **Cache:** saved copies of pages/images so the site opens faster next time (not from GfG).

### Search engine
- GfG: software that finds relevant information on the WWW for a user's query by "crawling across the web and searching from the available databases".
- **Three components (GfG):** web **crawlers** (spiders/bots), **database** (index), **search interface**.

#### How a search engine works (step by step)
1. **Crawl** — bots follow links and download pages.
2. **Index** — text is broken into **tokens/keywords** and stored in an index (like the index at the back of a book).
3. **Query** — the user types keywords; the engine parses the query.
4. **Rank** — an algorithm orders matching pages by relevance (Google's original idea: **PageRank** — not from GfG).
5. **Display** — results appear on the **SERP** (Search Engine Results Page).

| Stage | What happens | When it happens |
|---|---|---|
| **1. Crawling** | a **crawler / spider / bot** follows links across the web and downloads pages | **continuously, in the background** |
| **2. Indexing** | the words and metadata of each page are stored in a huge **inverted index** (word → list of pages) | background |
| **3. Query parsing** | your typed words are cleaned, split and matched against that index | **the moment you press Enter** |
| **4. Ranking** | a **ranking algorithm** orders the matches by relevance and authority (keywords, links, freshness, location, personalisation) | instantly |
| **5. SERP** | the **Search Engine Results Page** is returned | instantly |

**The point that explains why search feels instant:** steps 1 and 2 happen **long before you
search**. The engine is **never searching the web when you query it — it is searching its own
pre-built index**, which is why results come back in milliseconds. Related terms: **SEO**
(Search Engine Optimization) is the practice of making a page rank higher; **PageRank** was
Google's original idea of counting links as votes; the **deep web** is everything a crawler
cannot reach (login-protected pages, databases); and a **meta search engine** has no index of
its own and simply queries several other engines.

#### History (GfG)
| Year | Search engine |
|---|---|
| 1990 | **Archie** — first search engine (indexed FTP file names) |
| 1992 | Veronica (Gopher) |
| 1993 | W3Catalog, Aliweb; WebCrawler — first full keyword search |
| 1994 | Yahoo! (Jerry Yang, David Filo) — started as a directory |
| 1998 | **Google** (Larry Page, Sergey Brin) |
| 2009 | Bing (Microsoft) |
| Others | **Baidu** (China), Yandex (Russia), DuckDuckGo (privacy) |
- **Baidu** = Chinese **search engine** (MCQ). **Pipilika** = Bangladeshi **Bangla search engine** (2013, SUST + GigaTech; the MCQ calls it "a Bangladeshi Browser" — it is really a search engine) (verify; not from GfG).
- **Not a search engine:** Windows, Facebook, Chrome (browser).
- **"Not a type of web search engine": Portal** (bank answer). The usual types are **crawler-based** (Google), **directories** (human-edited, old Yahoo), **hybrid**, and **meta search engines** (query many engines at once, e.g. Dogpile) (not from GfG). A **portal** (e.g. Yahoo portal, bangladesh.gov.bd) is a gateway website, not a search-engine type.

#### Search engine vs browser
| Point | Search engine | Browser |
|---|---|---|
| Purpose | Find information | Open and display web pages |
| Is it software you install? | No — it is a website | Yes — an application |
| Needs the other? | Needs a browser to be used | Can open any URL without a search engine |
| Stores | Huge index of the web | Your history, cookies, cache |
| Examples | Google, Bing, Yahoo, Baidu | Chrome, Firefox, Edge, Safari |

### Social media vs other web services (MCQ "not a social media network")
- Social networks: Facebook, X (Twitter), Instagram, LinkedIn, TikTok.
- **Not** social media: search engines (Google, Baidu), browsers (Chrome), OS (Windows), cloud storage (Dropbox).

### File formats (GfG list)
| Kind | Extensions (meaning) |
|---|---|
| **Text / document** | .txt (plain text), .rtf (Rich Text Format), .doc/.docx (Word), .csv (comma-separated values), .pdf, .msg (Outlook mail) |
| **Image** | **.jpg/.jpeg** (lossy, photos), **.png** (lossless, sharp edges/text), **.gif** (256 colours, animation), .bmp (uncompressed, Windows), .tif (print/professional), .webp, .svg and .eps (vector) |
| **Audio** | .mp3, .wav (uncompressed recording), .aac, .wma (Windows Media Audio), .au, .ra |
| **Video** | .mp4 (MPEG-4), **.avi** (Audio Video Interleave), .mov (Apple QuickTime), .wmv, .mpg, .3gp (mobile), **MPEG-2** (used for DVD and **HDTV** broadcast, MCQ) |
| **Program** | .c, .cpp, .java, .py, .js, .cs, .sh, .bat, .exe, .com |
| **Archive** | .zip, .rar, .tar, .gz, .7z |
| **Web** | .html/.htm, .css, .xhtml, .asp/.aspx, .rss |

- **Lossy vs lossless:** lossy (JPEG, MP3) throws away some detail to make a small file; lossless (PNG, ZIP, WAV/FLAC) keeps every bit.
- **Image extension MCQ:** .jpg. **Not an image extension:** .avi / .mp3 / .docx. **Not a video format:** JPG/PNG.
- **Written: "Which is an image file extension?"** → the option among jpg/jpeg/png/gif/bmp/tif.

### Short notes (written, "any 5")
| Term | One-line answer |
|---|---|
| Search engine | Software/website that finds web pages by keywords (Google) |
| Web browser | App that requests and shows web pages (Chrome) |
| Operating system | Manages hardware/software; gives an interface |
| Website | A collection of web pages under one domain |
| Computer memory | Stores data/instructions (RAM, ROM, disk) |
| ASCII code | 7-bit character code for 128 characters |
| OCR and OMR | Text recognition / mark recognition |
| Internet | Global network of networks using TCP/IP |

![DNS resolution in eight numbered steps: the client queries the DNS resolver, which asks the Root Server who handles .org, is told the TLD server, asks the TLD server where geeksforgeeks.org is, is told the authoritative name server, asks it for the IP address, and finally returns 185.199.209.253 to the client](images/dns-resolution-gfg.webp)

*What really happens between typing an address and seeing a page. The browser cannot use a name — it needs an **IP address** — so it asks a **DNS resolver** (usually your ISP's). If the resolver has no cached answer it walks the hierarchy: **(2-3)** ask a **Root server**, which says which **TLD server** handles `.org`; **(4-5)** ask that **TLD server**, which names the domain's **authoritative name server**; **(6-7)** ask the authoritative server, which returns the real IP; **(8)** the resolver hands the address back. Only then does the browser open a **TCP connection to that IP on port 80/443**, send an **HTTP(S) request**, receive the HTML, and fetch the CSS, JS and images before rendering the page. Caching is why this is fast in practice — the browser, the OS and the resolver all keep answers until the **TTL** expires. DNS runs on **port 53**, and this name-to-IP lookup is exactly what **DNS spoofing/pharming** attacks. (Diagram: GeeksforGeeks, "Domain Name System (DNS)".)*
The browser asks DNS for the address, the server replies, and the browser shows the page.

### Advantages and disadvantages of search engines (GfG)
- Advantages: easy for non-technical users, fast, search images/videos/maps/documents, used for study and daily life.
- Disadvantages (not from GfG): results can be biased by ads/SEO, privacy tracking, misinformation.

### Common exam traps & quick MCQ facts
- Google, Bing, Yahoo, Baidu, Yandex, DuckDuckGo = **search engines**; Chrome, Firefox, Edge, Safari, Opera, Lynx = **browsers**.
- **First search engine = Archie (1990)**. First browser = WorldWideWeb (1990). First graphical popular browser = **Mosaic (1993)**.
- **Lynx** = text-based browser.
- Internet ⊃ WWW. WWW uses HTTP; Internet uses the whole TCP/IP suite.
- **Portal** is not a search-engine type.
- .avi, .mp4, .mkv, .mov = video; .jpg, .png, .gif, .bmp = image; .mp3, .wav = audio.
- **MPEG-2** = HDTV/DVD video standard.
- GIF supports **animation** and only **256 colours**; PNG is lossless; JPEG is lossy.
- Cookies = small text files stored by the **browser**.
- Pipilika = Bangladeshi Bangla search engine.

### How to answer the previous questions
- **"Not a browser" / "Which one is a browser":** remove search engines, OS and social networks; pick Chrome/Firefox/Edge/IE/Safari/Opera.
- **"Image file extension" / "not an image extension" / "not a video format":** use the file-format table.
- **"Not a search engine":** the option that is a browser, OS or social network.
- **"Text-based browser":** Lynx. **"Baidu is…":** a search engine.
- **"Not a type of web search engine":** Portal.
- **"Video format for HDTV":** MPEG-2.
- **"First search engine":** Archie.
- **"Not a social media network":** the option that is a search engine/browser/OS.
- **Written "Image file extension?":** .jpg / .png / .gif / .bmp — whichever is in the options.
- **"Short notes (any 5)":** use the short-note table; write 2–3 lines each with one example.

*Source (GfG): Web Browser; Search Engine; Search Engine vs Web Browser; File Formats with Types and Extensions; Internet vs WWW (search summary) — https://www.geeksforgeeks.org/computer-networks/web-browser/ ; https://www.geeksforgeeks.org/software-engineering/search-engine/ ; https://www.geeksforgeeks.org/techtips/difference-between-search-engine-and-web-browser/ ; https://www.geeksforgeeks.org/techtips/list-of-file-formats/ ; https://www.geeksforgeeks.org/computer-networks/difference-between-internet-and-www/. The page https://www.geeksforgeeks.org/computer-networks/difference-between-world-wide-web-www-and-internet/ returned 404. Lynx, Pipilika, MPEG-2 for HDTV, "Portal", search-engine types, rendering-engine names and the short-note one-liners are not from GfG.*

**Previous MCQ questions:**
- **নিচের কোনটি Browser নয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*
- **নিচের কোনটি image ফাইলের extension হিসাবে ব্যবহৃত হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 61 (ET: BUET)]*
- **Which of the following file format is not a Video file format?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*
- **Which one of the following is not a web browser?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*
- **কোনটি ইমেজ ফাইল এক্সটেনশন নয়?** *[BCIC Assistant Programmer 2022 compact it 61 (ET: BUET)]*
- **Which one of the following is not a search engine?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 76 (ET: N/A)]*
- **Which one is the text based web browser?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*
- **Which one is a Web Browser?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*
- **Baidu is one kind of -** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*
- **Which one of the following is not a type of Web search engine?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*
- **Which video File format is used for HDTV?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*
- **Which one is the first search engine?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*
- **কোনটি Social media network নয়?** *[BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*

**Previous Written questions:**
- **Image file এর extension নিচের কোনটি?** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*
- **c) Enter annotation (any 5)** *[Ministry of Finance Programmer 2013 compact it 1273 (ET: N/A)]*

## Data Center Infrastructure & Server Hardware (0, 15)

### What is a data center? (start here)
- **Simple idea:** a data center is a big, safe "home" for computers. Instead of keeping a server under a desk, a bank keeps hundreds of servers in one guarded room with backup power and air-conditioning.
- **GfG definition:** "a facility/space of networked computers and associated components" that lets a business **organise, process, store and distribute** large amounts of data. Another GfG line: data centers "allow organizations to operate their websites or digital offerings **24/7**."
- It holds **servers, storage, network equipment (routers, switches, firewalls)**, plus **power, cooling and security** systems.
- **Analogy:** the servers are the "brain", the network is the "nerves", UPS/generator is the "heart", and cooling is the "air-conditioning that stops the body from overheating".

#### Why data centers matter (GfG — five functions)
1. **Infrastructure hosting** — gives the physical servers, storage and network that cloud/virtual services run on.
2. **Scalability** — resources can grow or shrink with demand.
3. **Reliability and high availability** — redundant parts and **failover** keep downtime and data loss low.
4. **Security** — access control, encryption, intrusion detection, physical guards.
5. **Efficiency and sustainability** — virtualization, automation and efficient cooling cut cost and energy.

#### How a data center works (GfG)
1. **Resource provisioning** — thousands of servers and disks are pooled and handed out on demand.
2. **Virtualization** — many **virtual machines (VMs)** run on one physical server.
3. **Service management** — the operator maintains the hardware so users focus on applications.
4. **Data storage** — petabyte-scale storage with copies on several servers (durability).
5. **Networking** — low-latency, high-throughput links.
6. **Security** — layered physical + digital protection.

### Types of data centers
| Type (GfG) | Meaning | Example use |
|---|---|---|
| **Enterprise / corporate** | Built and owned by one company for its own IT (on-site or off-site) | A bank's own DC + DR site |
| **Cloud** | Run by a cloud provider; many customers rent capacity | AWS, Azure, Google Cloud |
| **Colocation (colo)** | One owner rents **space, power, cooling** to many companies who bring their own servers | Small firm rents a rack |
| **Managed** | Provider owns and also **manages** the servers for the customer | Outsourced IT |
| **Telecom** | Run by telecom operators; needs very high-speed connectivity | Mobile operator core |
| **Hyperscale** | Huge DCs owned and run by the company itself | Google, Meta |
| **Edge** | Small DCs placed **close to users** to cut latency | Video streaming, IoT |

### Elements / components of a data center (written favourite)
| Component | Role |
|---|---|
| **Servers, storage, network** | The IT load — compute, keep and move data |
| **Racks/cabinets, cabling** | Hold equipment; structured copper/fiber cabling connects it |
| **Power:** utility feed, **UPS**, **generator**, **PDUs** (power distribution units) | Keep running 24/7; GfG: "data centers have a power backup 24/7" with multiple circuits |
| **Cooling:** CRAC/CRAH units, chillers, **hot aisle / cold aisle** | Remove the heat that continuous operation produces |
| **Physical security:** fences, CCTV, guards, ID card/biometric doors, fire suppression | Stop unauthorized people and disasters |
| **Network/cyber security:** firewall, IDS/IPS, MFA, SIEM | Protect data (CIA triad) |
| **Monitoring: DCIM** | Watch power, cooling, space and assets |
- Modern network design is **spine-leaf** (GfG): big **spine** switches (distribution layer) connect to **leaf** switches (access layer). Every leaf links to every spine, so server-to-server (**east-west**) traffic takes a **predictable, short** path. The old 3-tier design was built for **north-south** traffic only and gave unpredictable delays.

```
        [Spine 1]        [Spine 2]
         /   |   \        /   |   \
   [Leaf A] [Leaf B] [Leaf C]   (every leaf -> every spine)
     |  |     |  |     |  |
   servers  servers  servers
```

### Data center security (GfG)
- **Goal:** protect the **CIA triad** — Confidentiality, Integrity, Availability.
- **Physical measures:** good **location** (away from busy roads, chemical plants, earthquake/flood zones), limited **access points** with ID card/passcode/**biometric**, **CCTV + guards**, **temperature control** (stops heat fires), **disaster preparedness** (backups for flood, fire, earthquake).
- **Virtual measures:** **role-based (layered) access control**, **firewall + IDS/IPS**, **multi-factor authentication**, **SIEM** (Security Information and Event Management — constant monitoring), **vulnerability testing before deployment**.

### Tiers of a data center (written)
- **"Tiering"** = grading a data center by how much **redundancy** it has and therefore how much **downtime** it may suffer. The standard is from the **Uptime Institute** (not from GfG).
- **GfG description:** Tier 1 = simplest, small businesses, **highest downtime**; Tier 2 = small businesses, some distributed resources; Tier 3 = **multiple power and cooling paths**, one fails the other covers, **~2 hours** downtime per year, maintenance without shutdown; Tier 4 = redundancy for everything, big businesses, **~30 minutes** downtime per year.

| Feature | Tier I | Tier II | Tier III | Tier IV |
|---|---|---|---|---|
| Availability | 99.671% | 99.741% | 99.982% | 99.995% |
| Downtime/year | ~28.8 h | ~22 h | ~1.6 h | ~26 min |
| Redundancy | None (N) | Partial (N+1 parts) | N+1, **concurrently maintainable** | 2N / 2N+1, **fault tolerant** |
| Power/cooling paths | 1 | 1 | Multiple (1 active) | Multiple active |
| Typical user | Small office | Small business | Banks, large firms | Stock exchange, very critical banking |
(Percentages and N notation: not from GfG — Uptime Institute.)

#### Worked example — converting availability to downtime
- Formula: **Downtime per year = (1 − availability) × 8,760 hours** (8,760 = 365 × 24).
- **Tier I:** (1 − 0.99671) × 8760 = 0.00329 × 8760 ≈ **28.8 hours**.
- **Tier III:** (1 − 0.99982) × 8760 = 0.00018 × 8760 ≈ **1.58 hours** (~95 minutes).
- **Tier IV:** (1 − 0.99995) × 8760 = 0.00005 × 8760 = 0.438 h ≈ **26.3 minutes**.
- Meaning of **N**: N = the number of units needed to carry the load. **N+1** = one spare. **2N** = a full duplicate set.

### UPS, SMPS and power (written)
- **UPS (GfG):** "maintains the power of connected equipment during power failure or voltage fluctuation" using a **rechargeable battery**; backup is usually **minutes to about one hour** — long enough for the **generator** to start.
- **UPS parts (GfG):** **rectifier, batteries, inverter, bypass switch**.
- **SMPS (GfG):** Switched Mode Power Supply — converts **AC to DC** efficiently with a switching regulator (**80–90% efficiency**), sits **inside** the computer cabinet; **no backup**.

| Parameter (GfG) | UPS | SMPS |
|---|---|---|
| Job | Gives AC when mains fails | Converts AC to DC |
| Backup | Yes (battery) | No |
| Transformer | Low-frequency | High-frequency |
| Placement | Outside cabinet | Inside cabinet |
| Size / cost | Larger, costlier | Smaller, cheaper |
| Key parts | Rectifier, battery, inverter, bypass switch | PWM oscillator, HF rectifier, MOSFET switch |

- **UPS advantages (GfG):** power backup, voltage regulation, immediate transfer, protects from surges. **Disadvantages:** limited backup time, higher cost, bulky.

#### Online UPS vs Offline UPS (written; not from GfG)
| Point | **Online UPS** | **Offline (standby) UPS** |
|---|---|---|
| Normal path | Always via inverter (**double conversion**: AC→DC→AC) | Mains goes straight to the load |
| Transfer time | **Zero** | 4–10 ms (switch to battery) |
| Power quality | Very clean, isolates spikes | Basic |
| Efficiency | Lower (always converting) | Higher |
| Cost | High | Low |
| Use | Data centres, servers, hospitals | Home PCs |
- Middle type: **line-interactive UPS** (adds automatic voltage regulation) (not from GfG).

```
Online:   Mains -> Rectifier -> [Battery] -> Inverter -> Load   (always)
Offline:  Mains --------------------------------------> Load   (normal)
                  Battery -> Inverter --(switch 4-10 ms)--> Load (on failure)
```

### Generator choice for cooling (written; bank answer)
- **Diesel standby generator** is the usual choice: fuel easy to store on site, long runtime, starts in ~10 s, moderate cost, high reliability.
- **Natural gas** generator: cheaper fuel and cleaner, but needs a pipeline (supply can fail in disasters). **Petrol**: not suited to long, heavy loads. Choose kVA rating above cooling + IT load, add **ATS** (automatic transfer switch). (not from GfG)

### DCIM, dynamic capacity and energy efficiency
- **DCIM** = **Data Center Infrastructure Management**: software that monitors **power, cooling, space and assets** and links them with the IT equipment; gives dashboards, alerts and capacity planning. (Note: GfG's "What is DCIM" page is about phone camera folders; the meaning here is from the bank answer.)
- **Dynamic capacity provisioning:** add/remove servers, VMs and storage **automatically as load changes** (like GfG's "resource provisioning" + scalability). **Why essential:** avoids overload at peak time, saves energy and money at low load, improves availability.
- **Energy-efficiency challenges:** cooling eats a large share of power, old inefficient equipment, **low server utilisation**, high rack power density, monitoring gaps, cost of green upgrades. Solutions: virtualization (GfG), hot/cold aisle containment, free cooling, efficient UPS.
- **PUE (Power Usage Effectiveness)** = Total facility power ÷ IT equipment power. Ideal = **1.0**. Example: facility 1,500 kW, IT 1,000 kW → PUE = **1.5** (not from GfG).

### National Data Center (written)
- The government's **central data centre** that hosts applications, websites and data for many ministries — avoids each ministry building its own. **Bangladesh National Data Center** is run by **BCC** (Bangladesh Computer Council); a Tier IV national DC is at **Bangabandhu Hi-Tech City, Kaliakair** (not from GfG; verify).

### Factors for a banking data center (written)
1. **Availability/redundancy** — at least Tier III; N+1 power/cooling.
2. **Security** — physical + cyber (GfG measures above); **central bank (Bangladesh Bank) ICT guidelines** compliance.
3. **Disaster recovery (DR) site** — in a different seismic/flood zone, with data replication (SAN replication — GfG).
4. **Power and cooling capacity** with generator and UPS.
5. **Scalability**, network links from multiple ISPs, **monitoring (DCIM)**, trained staff, cost.

### Server hardware and maintenance
| Topic | Points |
|---|---|
| **Key components (written)** | Multi-core **CPU** (processing), **ECC RAM** (corrects memory errors), **disks (SAS/SATA/SSD) with RAID** (speed + safety), **redundant hot-swap power supplies**, **NICs** (often 10/25 GbE), cooling fans, motherboard with **BMC/iLO/iDRAC** for remote management |
| **Before buying a server** | Workload type, CPU/RAM/storage need, future growth, RAID and redundancy, form factor (**rack / tower / blade**), power and cooling, OS/virtualization support, warranty and support, vendor reputation, price |
| **Maintenance best practices** | Clean dust, monitor temperature/health, apply **security patches**, firmware/BIOS updates, verify **backups**, test failover, read logs, replace failing disks early |
| **Server problem scenario** | Check power/network → read logs and monitoring → isolate fault → replace failed part (hot-swap) → restore from backup / fail over → find root cause → document and prevent |

#### SAS vs SATA (written)
| Point | SAS (Serial Attached SCSI) | SATA (Serial ATA) |
|---|---|---|
| Market | Enterprise/server | Desktop/consumer |
| Speed | 12 Gb/s (24 Gb/s SAS-4) | 6 Gb/s (SATA III) |
| RPM (HDD) | 10k–15k | 5.4k–7.2k |
| Duplex | Full duplex, dual port | Half duplex, single port |
| Reliability | Built for 24/7 | Lower |
| Cost / capacity | Costly, smaller | Cheap, larger |
- **Answer: SAS is better for servers** (speed, dual-port redundancy, 24/7 reliability). (Numbers not from GfG.)

#### SAN vs NAS (GfG)
| Feature | SAN | NAS |
|---|---|---|
| What | Dedicated high-speed network linking servers to storage | File storage box on the LAN |
| Data accessed by | **Disk block** | **File name + byte offset** |
| File system managed by | Servers | NAS head unit |
| Network | **Fibre Channel**, independent of LAN | TCP/IP LAN (CIFS/NFS) |
| Latency / speed | Lower latency, high speed | Higher latency |
| Cost / complexity | Expensive, complex | Cheap, simple |
| Use | Large enterprise, DR replication | Small office, home, file sharing |

### Cloud vs data center (GfG)
| Aspect | Cloud | Data center |
|---|---|---|
| Nature | Virtual service | Physical facility |
| Capital needed to scale | Less | Large |
| Maintenance | Provider | Own staff |
| Internet needed | Yes | Not necessarily |

| Subsystem | What it provides | Key terms |
|---|---|---|
| **Power** | **utility mains** as the normal source, a **diesel generator** for long outages, and a **UPS with batteries** to bridge the gap while the generator starts | **N+1 redundancy**, dual feed, **PDU** (power distribution unit), **ATS** (automatic transfer switch) |
| **Cooling** | keeps equipment at roughly **18-27 °C** and controlled humidity | **CRAC/CRAH** units, **hot aisle / cold aisle** layout, raised floor, in-row cooling |
| **IT equipment** | **racks (42U standard)** holding rack/blade servers, storage arrays and network gear | **1U = 1.75 inches**, top-of-rack switch, structured cabling |
| **Network** | redundant internet links and internal switching fabric | dual ISPs, core/distribution/access layers |
| **Monitoring and management** | **DCIM** (Data Center Infrastructure Management) watches power, temperature, humidity and capacity | **PUE** (Power Usage Effectiveness) |
| **Safety and security** | fire detection and gas suppression, CCTV, biometric access, 24x7 staffing | — |

**Two numbers that get asked.** **PUE = total facility power ÷ IT equipment power** — a
perfect data centre would be **1.0**, a good modern one is about **1.2-1.5**, and anything near
2.0 means half the electricity is going to cooling and losses rather than computing. And the
**Uptime Institute tiers**: **Tier I ~99.671%** uptime (no redundancy), **Tier II ~99.741%**,
**Tier III ~99.982%** (concurrently maintainable — you can service any component without
shutting down), **Tier IV ~99.995%** (fault tolerant). Banks and telecoms normally require
**Tier III or above**, plus a geographically separate **DR (disaster recovery) site**.
Power and cooling protect the racks, and DCIM watches everything.

### Common exam traps & quick MCQ facts
- **UPS** = Uninterruptible Power Supply; **SMPS** = Switched Mode Power Supply (AC→DC, no backup).
- **Online UPS = zero transfer time**, double conversion; offline UPS switches in 4–10 ms.
- **DCIM** = Data Center Infrastructure Management; **PUE** ideal = 1.0.
- **Tier IV ≈ 99.995%** (~26 min/yr) and **fault tolerant**; **Tier III ≈ 99.982%** and **concurrently maintainable**.
- **Tier I** has the highest downtime (~28.8 h/yr).
- **SAN = block level**, Fibre Channel; **NAS = file level**, over LAN.
- **SAS > SATA** for servers; SAS 12 Gb/s, SATA III 6 Gb/s.
- **ECC RAM** = Error-Correcting Code memory (servers).
- **Colocation** = you rent space/power/cooling and bring your own servers.
- **Spine-leaf** is the modern DC network design (east-west traffic).
- **PDU** = Power Distribution Unit; **CRAC** = Computer Room Air Conditioner; **ATS** = Automatic Transfer Switch.
- **DR site** = Disaster Recovery site; **CIA** = Confidentiality, Integrity, Availability.

### How to answer the previous questions
- **Elements / components of a data center:** draw the components table (IT load, racks/cabling, power, cooling, security, DCIM) + the mermaid diagram; 1 line each.
- **Important factors for a banking DC:** list the 5 factors (availability tier, security + Bangladesh Bank compliance, DR site, power/cooling, scalability/monitoring) with one line each.
- **Energy-efficiency challenges:** cooling share, low utilisation, old equipment, density, cost; mention PUE formula and fixes (virtualization, containment).
- **National data center:** central government DC hosting ministries' data; run by BCC; benefit = shared, secure, cheaper.
- **What is DCIM:** expand the term; say it monitors power, cooling, space, assets; gives alerts and capacity planning.
- **Tiering + difference of tiers:** define tiering, then the 4-tier table with availability/downtime/redundancy; add the downtime calculation as the "illustrative figure".
- **Dynamic capacity provisioning:** automatic add/remove of resources as demand changes; essential for peak load, energy saving, cost.
- **Online vs offline UPS:** the comparison table + ASCII path diagram.
- **Generator choice:** diesel standby generator; reasons fuel storage, runtime, quick start, cost; compare gas and petrol briefly.
- **Before buying servers / key components / maintenance / problem scenario:** use the server table rows; write as numbered steps.
- **SAS vs SATA, best for server:** the table, conclude "SAS".

*Source (GfG): Core Components of Data Center Infrastructure and Facilities; What is Data Center in Cloud Computing; What is Data Center Security; Difference Between Cloud and Data Center; Difference Between SMPS and UPS; Difference between SAN and NAS; Difference between IDE and SATA; What is SCSI (SAS mention); Computer Hardware — https://www.geeksforgeeks.org/computer-networks/core-components-of-data-center-infrastructure-and-facilities/ ; https://www.geeksforgeeks.org/cloud-computing/what-is-data-center-in-cloud-computing/ ; https://www.geeksforgeeks.org/what-is-data-center-security/ ; https://www.geeksforgeeks.org/difference-between-cloud-and-data-center/ ; https://www.geeksforgeeks.org/electronics-engineering/difference-between-smps-and-ups/ ; https://www.geeksforgeeks.org/computer-networks/difference-between-storage-area-network-san-and-network-attached-storage-nas/ ; https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-ide-and-sata/ ; https://www.geeksforgeeks.org/computer-networks/what-is-small-computer-system-interface-scsi/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/computer-hardware/. GfG's "What is DCIM" page (https://www.geeksforgeeks.org/techtips/what-is-dcim/) is about phone camera images. Tier percentages, online vs offline UPS, PUE, SAS-vs-SATA numbers, server buying/maintenance lists, National Data Center and generator advice are not from GfG (taken from the question bank / Uptime Institute).*

**Previous Written questions:**
- **To maintain a data center cooling system sometimes where you need a DC generator. Which type of generator do you prefer based on fuel type generator type, cost, energy, and budget?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 305 (ET: BIBM)]*
- **Describe the most important factors of data center for banking organization.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 557 (ET: BIBM)]*
- **What are the challenges in optimizing energy efficiency of data centers? Explain!** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 442 (ET: BIBM)]*
- **What do you mean by national data center?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 677 (ET: N/A)]*
- **What is DCIM in a data center?** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 745 (ET: N/A)]*
- **What do you mean by TIERing data center? Difference between data center TIER standards with illustrative figures.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 750 (ET: N/A)]*
- **What do you mean by dynamic capacity provisioning? Why it is essential for data center?** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 751 (ET: N/A)]*
- **Write down the element of data center.** *[BREB Assistant Hardware & Network Engineer 2019 compact it 1125 (ET: BREB)]*
- **Write down difference between Online UPS and Offline UPS.** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1159-1160 (ET: BUET)]*
- **Explain the component of Data Center.** *[Agrani Bank Ltd. Senior Officer (IT) 2017 compact it 1222-1223 (ET: N/A)]*
- **What should be checked before buying servers?** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 318 (ET: N/A)]*
- **Scenario based descriptive question for server related problem ( How do you handle those problem for your company )** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 529 (ET: MIST)]*
- **What are the key hardware components that make up a typical server, and how do they contribute to its overall performance and functionality?** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 537 (ET: MIST)]*
- **Discuss server maintenance best practices, including routine tasks like cleaning, monitoring, and applying security patches. How do these practices contribute to server longevity and performance?** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 540 (ET: MIST)]*
- **Difference between SAS and SATA. Which one is best server?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 565 (ET: N/A)]*

## Blockchain Technology (6, 8)

### What is blockchain? (start here)
- **Simple idea:** imagine a notebook of money transfers. Instead of one bank keeping the notebook, **every member keeps the same copy**. A new page is added only when most members agree it is correct, and old pages can never be torn out. That shared, glued-together notebook is a blockchain.
- **GfG definition:** "a shared, **immutable digital ledger**." Data is stored in **blocks**; each block holds transactions, a **timestamp** and a cryptographic **hash** that links it to the **previous block**, forming a chain.
- **MCQ:** a "**distributed ledger on a peer-to-peer network**" is called a **Blockchain**. A **bundle of transactions = a block**.
- **Ledger** = a record book of transactions. **Distributed** = copies on many computers. **Peer-to-peer (P2P)** = computers talk directly, no central server.

### Short history (GfG)
| Year | Event |
|---|---|
| 1982 | **David Chaum** proposes a blockchain-like protocol |
| 1991–92 | **Haber and Stornetta** build a cryptographically secured chain of blocks; **Merkle trees** added for efficiency |
| 2008 | **Bitcoin white paper** (Satoshi Nakamoto) — first public decentralized blockchain (Bitcoin network launched 2009 — not from GfG) |
| 2015 | **Ethereum** launches — **smart contracts** and dApps |

### Structure / key components (GfG)
| Component | Meaning |
|---|---|
| **Distributed ledger** | Shared record on many computers; cannot be changed once added |
| **Block** | Container of transactions + timestamp + own **hash** + **previous block's hash** |
| **Hash** | Fixed-length "fingerprint" of data (Bitcoin uses **SHA-256** → 256-bit hash). Change one letter → completely different hash |
| **Node** | A computer that stores the chain and validates transactions; **miners/validators** create blocks |
| **Cryptography** | Hashes + **public/private key pairs** (digital signatures) |
| **Consensus mechanism** | Rule for agreeing which block is valid: **Proof of Work**, **Proof of Stake** |
| **Smart contract** | Self-running code that executes automatically when conditions are met |

```
+--------------------+    +--------------------+    +--------------------+
| Block 1 (Genesis)  |    | Block 2            |    | Block 3            |
| Data: Tx list      |    | Data: Tx list      |    | Data: Tx list      |
| Prev hash: 0000    |<---| Prev hash: A1B2    |<---| Prev hash: C3D4    |
| Hash: A1B2         |    | Hash: C3D4         |    | Hash: E5F6         |
+--------------------+    +--------------------+    +--------------------+
```
- The first block is called the **genesis block** (not from GfG).

### How blockchain works (step by step)
1. A user starts a **transaction** (e.g. A sends 1 BTC to B), signed with A's **private key**.
2. The transaction is **broadcast** to all nodes and waits in a pool.
3. Nodes **verify** it (signature valid? enough balance?). GfG: "each transaction is verified by the majority."
4. Verified transactions are grouped into a **block**; a miner/validator wins the right to add it through **consensus** (PoW puzzle or PoS stake).
5. The block gets its **hash** and stores the **previous block's hash** → it is **linked** to the chain.
6. Every node **updates its copy** of the ledger; the transaction is now permanent.

![Three network shapes compared: a centralized network with one hub, a decentralized network with several hubs, and a distributed network where every node connects to several others with no hub at all](images/blockchain-chain-gfg.png)

*Start with the picture, because it explains *why* blockchain exists. A **centralized** network has **one authority** everyone must trust and **one point of failure**; a **distributed** network has **no centre at all** — every node holds a **full copy of the ledger**, so there is nothing to bribe, nothing to take down, and no single owner. Blockchain is that distributed shape plus a rule for agreeing. The transaction cycle on it runs: **(1)** a transaction is requested; **(2)** it is **broadcast to the P2P nodes**; **(3)** the nodes **verify** it; **(4)** it is bundled into a **new block**; **(5)** the network reaches **consensus** — **PoW** (solve a hard puzzle; costly in electricity) or **PoS** (stake your coins; far cheaper); **(6)** the block is **linked by storing the previous block's hash**; **(7)** every copy updates. That hash link is what makes it **immutable**: change one old transaction and that block's hash changes, which breaks every block after it, and the rest of the network simply rejects your copy. (Diagram: GeeksforGeeks, "Blockchain Technology Introduction".)*

### Consensus: Proof of Work vs Proof of Stake (GfG)
- **Proof of Work (PoW):** miners compete to solve a hard math puzzle using computing power; first solver adds the block and gets a **block reward**. Bitcoin uses PoW with **SHA-256**.
- **Proof of Stake (PoS):** validators **lock (stake) coins**; the chance to validate depends on **how many coins** they stake (with coin-age or random selection). Dishonest validators lose their stake (**slashing**). First idea led to **Peercoin**; **Ethereum** moved to PoS.

| Point | Proof of Work | Proof of Stake |
|---|---|---|
| Who adds block | Miner who solves the puzzle first | Validator chosen by stake |
| Resource used | Computing power + electricity | Locked coins |
| Energy | Very high | Low (no puzzle) |
| Reward | Block reward (new coins) + fees | Transaction fees |
| 51% attack needs | 51% of **computing power** | 51% of **all coins** (very costly) |
| Example | Bitcoin | Ethereum (after Casper/Merge), Peercoin, Nxt |
- PoS weaknesses (GfG): rich validators get richer (centralization risk), **"nothing at stake"** problem during forks, newer technology. Variants: delegated PoS, leased PoS, masternode PoS.

### Types of blockchain (GfG)
| Type | Who can join | Example | Note |
|---|---|---|---|
| **Public** (permissionless) | Anyone with internet | **Bitcoin, Ethereum** | Fully decentralized, transparent, slow, high energy |
| **Private** (permissioned) | Only authorized members of one organization | **Hyperledger, Corda** | Fast, private, but more centralized |
| **Hybrid** | Mix: some parts public, some private | **Ripple / XRP** | Customizable, selective publicity |
| **Consortium** (federated) | Managed by **several organizations** together | **Tendermint, Multichain** | Good for a group of banks |

### Why it is secure (written favourite)
- **Decentralised:** no single owner or server; copies on many computers → no single point of failure.
- **Immutable:** GfG — if someone changes data, its hash changes and no longer matches the "previous hash" stored in the next block, so the change is **rejected**.
- **51% attack** is needed to cheat: control over half the network's power (PoW) or coins (PoS) — practically impossible on a large network.
- **Cryptography:** SHA-256 hashes and public/private keys; every transaction is digitally signed.
- **Transparent + consensus-based:** all nodes see the same data and must agree.
- **MCQ: "In which way can blockchain data be modified?" → it cannot be modified**; corrections are made only by **adding a new transaction/block**.

#### Worked example — why tampering fails
1. Chain: Block 1 (hash A1B2) → Block 2 (prev A1B2, hash C3D4) → Block 3 (prev C3D4).
2. Attacker changes "A pays B 5" to "A pays B 50" in Block 1.
3. Block 1's hash becomes, say, 9F7E — but Block 2 still says prev = A1B2. **Mismatch.**
4. To hide it, the attacker must recompute Block 2, Block 3 … and do it **faster than the rest of the network** and on more than half of all copies. Impossible in practice → tampering detected.

### Five trust attributes (GfG)
1. **Distributed** — real-time updates on all nodes, no central control.
2. **Secure** — permissions + cryptography.
3. **Transparent** — anyone in the network can verify.
4. **Consensus-based** — participants must validate transactions.
5. **Flexible** — smart contracts adapt to business processes.

### Advantages / benefits ("top 5" written)
1. **Decentralization** — no middlemen, lower cost.
2. **Security** — cryptography resists hacking and fraud.
3. **Transparency** — all parties see the same data.
4. **Efficiency** — fast settlement (minutes, not days for cross-border).
5. **Trust** — parties who do not know each other can trade safely.

### Disadvantages (GfG)
- **Scalability** problems, **high energy use** in mining, hard to adopt (complex), **unclear regulation**, **lack of standards**.

### Applications (GfG examples)
| Area | Example |
|---|---|
| Banking/finance | JP Morgan, Goldman Sachs, Citigroup; **Barclays for KYC**; **Visa for B2B payments** |
| Supply chain | **Walmart** tracks food from farm to shop; DHL/Accenture track medicine |
| Healthcare | Pfizer manages medicine inventory |
| Aviation | Russian airlines secure passenger data; Winding Tree with Lufthansa, Air France |
| Government | Dubai's blockchain city plans; land records, voting, digital identity |
| Future | DeFi, digital identity, IoT security, smart contracts |

### Cryptocurrency facts (MCQ)
- **Bitcoin** — first cryptocurrency, created by **Satoshi Nakamoto** (2008 paper).
- **Smallest unit of Bitcoin: satoshi**; **1 BTC = 100,000,000 (10^8) satoshis** (not from GfG).
- **Ether (ETH)** = Ethereum's coin; smallest unit **wei** (not from GfG).
- **Not blockchain-related (MCQ): a centralised social network.** Related: peer-to-peer digital currency, P2P social network, distributed ledger.

### Traditional banking vs digital banking (written, asked with blockchain)
| Point | Traditional banking | Digital banking |
|---|---|---|
| Access | Visit branch, office hours | Anytime, anywhere (app, internet) |
| Channel | Counter, paper forms, cheques | Internet/mobile banking, ATM, cards, MFS |
| Speed | Slow, manual | Fast, real-time (e.g. NPSB, RTGS) |
| Cost | Higher (branches, staff) | Lower per transaction |
| Record keeping | Central ledger of the bank | Central DB; blockchain enables **P2P, no-middleman** ledgers |
| Risk | Physical theft, paperwork errors | Cyber attack, phishing |
(not from GfG)

### Related short notes (written)
- **Digital signature:** made with the sender's **private key**, checked with the sender's **public key**; gives **authenticity, integrity, non-repudiation** (GfG).
- **Cloud computing:** on-demand IT resources (servers, storage, software) over the internet with **pay-as-you-go** pricing; models IaaS, PaaS, SaaS.
- **IoT (often typed "TOT"):** everyday devices with sensors connected to the internet (smart meter, smart home) — see the emerging technology topic.

### Common exam traps & quick MCQ facts
- Bundle of transactions = **block**; chain links via **previous block's hash**.
- Distributed ledger on P2P network = **blockchain**.
- Blockchain data **cannot be modified** (immutable) — only appended.
- Bitcoin hash = **SHA-256**; Bitcoin consensus = **Proof of Work**.
- Smallest Bitcoin unit = **satoshi** (10^-8 BTC).
- First block = **genesis block**.
- **51% attack** = controlling majority of power/stake.
- Public example: **Bitcoin, Ethereum**; private: **Hyperledger, Corda**; consortium: **Tendermint, Multichain**; hybrid: **Ripple**.
- **Smart contracts** became popular with **Ethereum (2015)**.
- **Centralised** anything is NOT blockchain.
- PoS punishment = **slashing**; PoS uses far less energy than PoW.

### How to answer the previous questions
- **What is a block / bundle of transactions called:** "a block — a group of transactions with timestamp, own hash and previous hash."
- **Distributed ledger on P2P network:** "Blockchain."
- **How blockchain data can be modified:** "It cannot be modified; changes only as a new block/transaction (immutability)."
- **Not related to blockchain:** pick the **centralised** option.
- **Smallest unit of Bitcoin:** "satoshi."
- **What is blockchain, how it works:** definition + 6 steps + chain ASCII diagram.
- **Why more secure:** decentralisation, hash linking (worked tampering example), 51% rule, cryptography, consensus.
- **5 benefits + traditional vs digital banking:** list the 5 advantages, then the banking table.
- **Short note on blockchain / cloud / digital signature / IoT:** 4–6 lines each from the sections above.

*Source (GfG): Introduction to Blockchain Technology; Types of Blockchain; Proof of Stake (PoS) in Blockchain; Blockchain – Block Hashing; Digital Signatures and Certificates — https://www.geeksforgeeks.org/ethical-hacking/blockchain-technology-introduction/ ; https://www.geeksforgeeks.org/ethical-hacking/types-of-blockchain/ ; https://www.geeksforgeeks.org/computer-networks/proof-of-stake-pos-in-blockchain/ ; https://www.geeksforgeeks.org/computer-networks/blockchain-block-hashing/ ; https://www.geeksforgeeks.org/computer-networks/digital-signatures-certificates/. The GfG "Difference between PoW and PoS" page returned 404; the PoW vs PoS table is built from the PoS page and search summary. Satoshi/wei facts, genesis block, traditional vs digital banking table and MCQ wording are not from GfG.*

**Previous MCQ questions:**
- **What does a block in a Blockchain?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*
- **What is a distributed ledger on a peer-to-peer network called?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **In which way blockchain data can be modifued?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **Which of the following is not in connection with blockchain technology?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*
- **Smallest unit of bit coin is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*
- **In a block chain, a bundle of transaction is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*

**Previous Written questions:**
- **What is Blockchain technology? How it works?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 324 (ET: BIBM)]*
- **What is blockchain technology? Why it is more secure( Such type)** *[NPCBL Executive Trainee (Software) 26.05.2023 compact it 500 (ET: IBA)]*
- **Write about Blockchain.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 506 (ET: N/A)]*
- **What is Blockchain? How does work it? Mention 5 top benefits of blockchain. Write down the difference between Traditional banking and Digital banking.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 513 (ET: MIST)]*
- **A distributive ledger in a peer-to-peer network is called?** *[BCC Assistant Programmer 11.11.2023 compact it 544 (ET: N/A)]*
- **(a) Write short note on (i) Blockchain technology (ii) Cloud Computing** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 691 (ET: N/A)]*
- **Write short notes on the following: (a) Digital Signature (b) Cloud Computing (c) Block Chain (d) TOT** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 696 (ET: N/A)]*
- **Write short note on the folloing topics** *[BPSC Assistant Programmer (ICT) 2019 compact it 1144-1145 (ET: N/A)]*

## Computer System: Components, Types & Characteristics (5, 8)

### What is a computer? (start here)
- **Simple idea:** a computer is a machine that **takes data in, works on it by following instructions, gives a result and remembers it**. Like a very fast clerk who never gets tired but cannot think on its own.
- **GfG definition:** "an electronic apparatus that **receives data**, **processes** it per instructions, generates meaningful **results**, and **retains** information for later access. It merges **hardware and software**."
- **Four key functions (MCQ):** **Input → Processing → Output → Storage** (IPOS cycle).
- The word "computer" comes from "compute" = to calculate.

![Components of a computer: the Input Unit feeds the CPU, which contains the Control Unit, the ALU and internal memory (registers), connected by data paths and control paths to main memory and secondary storage, with results going to the Output Unit](images/computer-components-gfg.webp)

*The **IPO cycle — Input, Process, Output, with Storage alongside** — drawn properly. The box in the middle is the **CPU**, and it has exactly three parts worth naming: the **ALU**, which does the **arithmetic and logic**; the **Control Unit**, which **fetches, decodes and directs** but computes nothing itself; and the **registers (internal memory)**, the fastest storage in the machine. Follow the two kinds of line: the **solid data path** carries the actual values, while the **dashed control path** carries the CU's instructions — that is the difference between data and control signals. Note also the two memory levels below: **main memory (RAM)** is volatile working space, **secondary storage** is the permanent copy. **CPU = ALU + CU + registers** is the single most asked fact in this topic. (Diagram: GeeksforGeeks, "Functional Components of a Computer".)*

### Computer vs computer system (written)
| Point | Computer | Computer system |
|---|---|---|
| Meaning | The **machine** itself (hardware box: CPU, memory, I/O) | Machine **plus** everything that makes it useful |
| Elements | Hardware only | **Hardware + software + data + people (users) + procedures** (+ connectivity) |
| Can work alone? | No — without software it does nothing | Yes — a complete working unit |
| Example | A laptop just bought with no OS | A bank teller PC with Windows, banking software, data and a trained operator |
(not from GfG)

#### Five elements of a computer system (written "elements")
1. **Hardware** — physical parts you can touch (CPU, keyboard, monitor).
2. **Software** — programs that tell hardware what to do (OS, MS Word).
3. **Data** — raw facts that are processed into information.
4. **People / liveware** — users, operators, programmers.
5. **Procedures** — rules and manuals for using the system.
(not from GfG)

### Components of a computer (GfG)
| Unit | Job | Examples |
|---|---|---|
| **Input unit** | Takes data and commands from the user and turns them into **binary**; "connection point between operator and machine" | Keyboard, mouse, joystick, scanner |
| **CPU** | "**Brain** of the computer" — controls all operations: fetch → decode → execute → store | ALU, CU, registers |
| **Memory unit** | Holds data and instructions while a program runs | **RAM** (temporary, random access), ROM |
| **Output unit** | Turns binary results into human-readable form | Monitor, printer, plotter |
| **Storage** | Keeps data permanently | HDD, SSD, pen drive |
| **Bus** | Wires that connect the parts | Data bus, address bus, control bus |

#### CPU parts (GfG)
- **ALU (Arithmetic Logic Unit):** arithmetic (+ − × ÷) and logical comparisons (>, <, =).
- **CU (Control Unit):** "manages and organizes all computer functions"; controls data flow between CPU, memory and peripherals; decodes instructions and sends control signals. It **does not process data itself**.
- **Registers:** tiny, very fast storage inside the CPU; e.g. **Accumulator (ACC)** holds values used by the ALU. Others: PC (program counter), IR (instruction register), MAR, MDR (not from GfG).
- MCQ: "CPU, ______ are the basic components" → **Main memory and I/O devices** (input/output).

#### Components of a microcomputer system (written)
| Part | Contains |
|---|---|
| **System unit** | Motherboard, **microprocessor** (CPU on one chip), RAM, ROM/BIOS, power supply (SMPS), expansion cards |
| **Storage** | HDD/SSD, optical drive, USB drive |
| **Input devices** | Keyboard, mouse, webcam, scanner |
| **Output devices** | Monitor, printer, speakers |
| **Communication** | NIC/Wi-Fi, modem |
| **Software** | OS (Windows/Linux) + application programs |
- A **microcomputer** is built around a **microprocessor** — that is what "micro" means.

#### Optical input devices (asked with components)
- **Scanner, OCR** (Optical Character Recognition), **OMR** (Optical Mark Reader — MCQ answer sheets), **Barcode reader**, **optical mouse**, webcam/digital camera. Any two is enough. (not from GfG)

### Factors that affect performance (3 components)
| Component | Why it affects speed |
|---|---|
| **Processor (CPU)** | Clock speed (GHz), number of **cores**, cache size → more instructions per second |
| **RAM** | More RAM = more programs open without slow disk swapping; faster RAM (DDR4/DDR5) feeds the CPU faster |
| **Storage** | **SSD** is many times faster than HDD for boot and file loading |
| Also | **Cache memory**, **GPU** (graphics), **bus speed**, motherboard chipset |

### Characteristics of a computer (GfG + exam list)
| Trait | Meaning |
|---|---|
| **Speed** | "Millions of calculations per second" (measured in MIPS, FLOPS) |
| **Accuracy** | Follows the program exactly; errors come from humans (**GIGO** — garbage in, garbage out) |
| **Diligence** | Never tired or bored; same precision on the millionth task |
| **Versatility** | Does many kinds of jobs; multitasking |
| **Storage / memory** | Keeps huge amounts of data and recalls it instantly |
| **Automation** | Once started, runs the program without human help |
| **Reliability** | Works for long hours without failure |
| **No IQ / no feelings** | Cannot think or decide on its own |
- **IQ of a computer = 0** (MCQ and written). A computer has no intelligence of its own; it only follows instructions. (bank answer, not from GfG)

### Classification of computers (GfG — 5 bases)

#### 1. By size
| Type | Points | Examples |
|---|---|---|
| **Supercomputer** | Most powerful; "billions or even trillions of calculations per second"; weather, nuclear research | IBM Blue Gene, Cray XT5 (Fugaku, Frontier — not from GfG) |
| **Mainframe** | Thousands of simultaneous users; transaction processing (banks, airlines) | IBM Z Series, Unisys ClearPath |
| **Minicomputer** | Mid-range; hundreds of users | DEC VAX |
| **Microcomputer** | Personal; small, affordable, user-friendly | Desktop, laptop, tablet, smartphone |
| **Embedded** | Built inside another device; one fixed function | Smart TV, washing machine, car control |
- Order of power: **Super > Mainframe > Mini > Micro**.
- **Types of digital computer by size and capacity (written):** answer with this table — 2 lines each + example.

#### 2. By functionality / data type
| Type | Data | Examples |
|---|---|---|
| **Analog** | **Continuous** quantities (voltage, current, pressure) | Speedometer, thermometer, radar |
| **Digital** | **Discrete** binary (0/1) | PC, smartphone, server |
| **Hybrid** | Both | Hospital ICU monitor (ECG), industrial control |

#### 3. By purpose
- **General-purpose:** flexible, run many programs — PC, laptop, workstation.
- **Special-purpose:** "a specific, limited set of functions" — calculator, ATM, gaming console, traffic controller.

#### 4. By performance
- **Workstation:** powerful single-user computer for CAD, video editing, research.
- **Server:** serves other computers on a network 24/7 — web, file, database, e-mail servers.

#### 5. By data handling
- **Batch processing:** jobs collected and run later with no user interaction — payroll, **bank end-of-day**, billing.
- **Real-time:** processed immediately with strict deadlines — air traffic control, autonomous cars.
- **Online processing:** user input processed at once over a network — e-commerce, online banking, reservations.

#### By model (MCQ)
- Old IBM PC model classes: **XT** (eXtended Technology), **AT** (Advanced Technology), PS/2. MCQ "class of computers based on model" → **AT computers** (not from GfG).

### Analog vs digital computer (GfG table)
| Aspect | Analog | Digital |
|---|---|---|
| Data | Continuous | Discrete (0/1) |
| Speed | Lower | Higher |
| Accuracy | Less | More |
| Memory | Limited | Large |
| Reliability | Lower | Higher |
| Programmable | No — special purpose | Yes — general purpose |
| Power use | High | Low |
| Output | Voltage signals, dials | Screen display |
| Examples | Analog clock, thermometer | Laptop, digital watch, camera |
- **Where is analog better? (MCQ)** — Not in speed, accuracy or memory overall. Analog does **real-time processing of continuous quantities** (e.g. solving differential equations / simulations instantly) — that is its strength (GfG: "real-time processing suitable for scientific simulations and control systems").

### Advantages and limits of computers
- **Advantages:** speed, accuracy, storage, automation, communication (internet), cost saving over time.
- **Limits:** no IQ/common sense, depends on electricity, needs correct input (GIGO), health issues (eye strain), viruses and cyber crime. (not from GfG)

### Common exam traps & quick MCQ facts
- Four functions = **input, processing, output, storage**.
- CPU = **ALU + CU + registers**; CU **controls**, ALU **calculates**.
- Basic components = **CPU, main memory, I/O devices**.
- **IQ of computer = 0**; GIGO = Garbage In, Garbage Out.
- Fastest/most powerful = **supercomputer**; banks' central servers = **mainframe**.
- Microcomputer = built on a **microprocessor**.
- **Hybrid** = analog + digital (ICU monitor).
- Analog = continuous; digital = discrete.
- ATM / calculator = **special-purpose** computers.
- Payroll / bank end-of-day = **batch** processing.
- Computer system elements = **hardware, software, data, people, procedures**.

### How to answer the previous questions
- **IQ of a computer:** "Zero — it has no intelligence; it only follows instructions (GIGO)."
- **Where analog is better:** real-time processing of continuous data / simulation.
- **Class of computers based on model:** "AT computers" (XT, AT, PS/2).
- **CPU, ___ basic components:** "main memory and input/output devices."
- **Four key functions:** input, processing, output, storage — draw IPOS diagram.
- **Computer vs computer system:** use the comparison table + 5 elements.
- **Types of digital computer by size/capacity:** super, mainframe, mini, micro (+ embedded) with features and examples.
- **Characteristics and elements:** characteristics table + 5 elements list.
- **Components with definitions + two optical input devices:** components table (input, CPU, memory, output, storage) + "scanner and OMR/OCR".
- **Components of a microcomputer:** system unit, storage, input, output, communication, software table.
- **3 components that affect performance:** CPU, RAM, storage (SSD) with one reason each.

*Source (GfG): Components of Computer; Computer: Definition, History, Types; Classification of Computers; Difference between Analog and Digital Computer — https://www.geeksforgeeks.org/computer-organization-architecture/computer-and-its-components/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/computer/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/classification-of-computers/ ; https://www.geeksforgeeks.org/difference-between-analog-computer-and-digital-computer/. IQ = 0, "computer vs computer system", five elements, XT/AT model classes, optical input devices list and register names other than ACC are not from GfG.*

**Previous MCQ questions:**
- **একটি কম্পিউটারের আইকিউ কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*
- **On which aspect the analog computers are better than digital?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)]*
- **Which of the following is a class of computers based on model?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*
- **CPU, ________ are the basic components of a computer system.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 261 (ET: N/A)]*
- **What are the four key functions of a computer system?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 269 (ET: N/A)]*

**Previous Written questions:**
- **(ক) “Computer” এবং “Computer System' এই দুটি term এর মধ্যে পার্থক্য কি?** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 703 (ET: N/A)]*
- **Computer এর IQ কত?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **(ক) আকার আকৃতি ও ক্ষমতার ভিত্তিতে Digital Computer-এর প্রকারভেদ আলোচনা করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1066-1067 (ET: N/A)]*
- **What are the characteristics and elements of a computer system?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1277-1278 (ET: N/A)]*
- **Name and define the components of a computer system. Mention two optical input devices.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 663 (ET: N/A)]*
- **What are the components of a Micro computer system?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 670 (ET: N/A)]*
- **(খ) Computer System এর Components গুলির সংক্ষিপ্ত বর্ণনাসহ লিখুন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*
- **(ক) কম্পিউটার সিস্টেমের কর্মক্ষমতার উপর প্রভাব রাখতে সক্ষম এরূপ ৩টি Component এর সংক্ষিপ্ত বর্ণনা দিন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*

## Data Units, Number Codes & Data vs Information (Bit, Byte, ASCII, Unicode) (8, 5)

### Why this topic matters
- Computers store **everything** — numbers, letters, pictures, songs — as **0s and 1s**. This topic explains how big those 0/1 groups are (**bit, byte, KB, MB …**), how letters become numbers (**ASCII, Unicode, BCD**) and the difference between **raw data** and **useful information**.

### Bit, nibble, byte, word
- **Bit** (**Bi**nary dig**it**) = **smallest unit of data**: only **0 or 1** (GfG). Like one light switch: off/on.
- **Nibble** = **4 bits** (half a byte) (GfG).
- **Byte** = **8 bits** — "the fundamental storage unit" (GfG). One byte stores **one character** (e.g. `A`) and has **2⁸ = 256** possible patterns (0–255).
- **Word** = the number of bits the CPU handles in one go. **Word length of a modern PC = 64 bits** (older: 16, 32) (not from GfG).
- General rule: **n bits can make 2ⁿ different patterns.** 1 bit → 2, 4 bits → 16, 7 bits → 128, 8 bits → 256, 16 bits → 65,536.

### Storage units (GfG table)
| Unit | Equal to | Bytes (binary, 1024 rule) | Power of 2 | Decimal (SI, 1000 rule) |
|---|---|---|---|---|
| Kilobyte (KB) | 1,024 bytes | 1,024 | 2¹⁰ | 10³ = 1,000 |
| Megabyte (MB) | 1,024 KB | 1,048,576 | 2²⁰ | 10⁶ |
| Gigabyte (GB) | 1,024 MB | 1,073,741,824 | 2³⁰ | 10⁹ |
| Terabyte (TB) | 1,024 GB | **1,099,511,627,776** | **2⁴⁰** | 10¹² |
| Petabyte (PB) | 1,024 TB | 1,125,899,906,842,624 | 2⁵⁰ | 10¹⁵ |
| Exabyte (EB) | 1,024 PB | ≈1.15 × 10¹⁸ | 2⁶⁰ | 10¹⁸ |
| Zettabyte (ZB) | 1,024 EB | ≈1.18 × 10²¹ | 2⁷⁰ | 10²¹ |
| Yottabyte (YB) | 1,024 ZB | ≈1.21 × 10²⁴ | 2⁸⁰ | 10²⁴ |
- **Order small → large:** bit < nibble < byte < KB < MB < GB < TB < PB < EB < ZB < YB. Memory trick: "**K**ind **M**en **G**ive **T**ea **P**lus **E**xtra **Z**esty **Y**oghurt".
- **Binary vs decimal:** computers/RAM use **1024**; disk makers and the **decimal (SI) system** use **1000**. That is why a "1 TB" disk shows ~931 GB in Windows. GfG: IEC made **kibibyte (KiB) = 1024 B, mebibyte (MiB), gibibyte (GiB)** to remove confusion.
- **Speed units (GfG):** **1 Bps (byte per second) = 8 bps (bits per second)**. Capital **B = byte**, small **b = bit**. A "100 Mbps" link moves ~12.5 MB per second.

#### Worked examples (different exam styles)
1. **1 TB = how many bytes? (written)**
   - Binary: 1 TB = 1024 GB = 1024 × 1024 MB = … = **2⁴⁰ = 1,099,511,627,776 bytes** (≈ 1.1 trillion).
   - Decimal: 1 TB = **10¹² = 1,000,000,000,000 bytes**. Write both; say which system you use.
2. **1 TB = ___ GB in the decimal system (MCQ):** **1000 GB**. (Binary would be 1024 GB.)
3. **Which is equivalent to 1 GB? (MCQ):** **1024 MB** (binary) = 2³⁰ bytes = 1,073,741,824 bytes; or **10⁹ bytes (1e+9 B)** in decimal. Pick whichever appears in options.
4. **1 million characters in ASCII — how many MB? (written)**
   - ASCII stores **1 byte per character** (7-bit code kept in an 8-bit byte).
   - Size = 1,000,000 bytes.
   - Binary MB: 1,000,000 ÷ 1,048,576 = **≈ 0.954 MB** (≈ 0.95 MB).
   - Decimal MB: 1,000,000 ÷ 1,000,000 = **1 MB**.
   - If the same file is stored in **UTF-16** (2 bytes/char) it needs ≈ 1.91 MB; in **UTF-32** ≈ 3.81 MB.
5. **Smallest in a list (MCQ):** compare by the order above — e.g. among GB, TB, PB, EB the smallest is **GB**. Smallest unit of data overall = **bit**.
6. **Convert 3 GB to KB (binary):** 3 × 1024 × 1024 = **3,145,728 KB**.

| Unit | Size | Note |
|---|---|---|
| **Bit** | a single **0 or 1** | the smallest unit of data; the word is short for **bi**nary dig**it** |
| **Nibble** | **4 bits** | exactly **one hexadecimal digit** |
| **Byte** | **8 bits** | the smallest **addressable** unit — one character in ASCII |
| **KB** | 1024 bytes = 2¹⁰ | |
| **MB** | 1024 KB = 2²⁰ | |
| **GB** | 1024 MB = 2³⁰ | |
| **TB** | 1024 GB = 2⁴⁰ | |
| **PB** | 1024 TB = 2⁵⁰ | then EB, ZB, YB |

**Why a 1 TB disk shows as about 931 GB:** manufacturers count in **powers of 10**
(1 TB = 10¹² bytes) while the operating system counts in **powers of 2** (1 TiB = 2⁴⁰ bytes).
Both are "right"; the strictly correct names for the binary ones are **KiB, MiB, GiB**.

**Character codes**, which are examined alongside this: **ASCII** is **7 bits = 128
characters** (extended ASCII uses 8 bits for 256) and covers English only; **Unicode** uses
**16 bits or more** and covers **every script including Bangla**, which is why Bangla text
needs Unicode, not ASCII; **UTF-8** is the variable-length encoding of Unicode that the web
uses, and it is **backward-compatible with ASCII**; **EBCDIC** is IBM's older 8-bit code;
**BCD** stores each decimal digit in 4 bits. Finally, keep **data** (raw, unprocessed facts)
apart from **information** (data that has been processed into something meaningful).
Each step from byte upward is 1024 times bigger in the binary system.

### Character codes: how letters become numbers
- A computer cannot store the letter `A`; it stores a **number** for it. A **character code** is the agreed table that maps characters ↔ numbers.

#### ASCII (GfG)
- **American Standard Code for Information Interchange**, first launched **1963**.
- **7-bit** code → **2⁷ = 128 characters**, numbered **0–127**: English letters, digits, punctuation and control codes. Usually stored in 8 bits (1 byte); the 8-bit **extended ASCII** gives 256 characters (not from GfG).
- GfG examples: **space = 32 (hex 20)**, `!` = 33, `+` = 43, `,` = 44, `-` = 45, **`A` = 65, `B` = 66**. Also `a` = 97, `0` = 48 (not from GfG).
- Used widely in computers and telecom for data transfer → MCQ: "computer code for **interchange of information between terminals**" = **ASCII**.
- Tip: lowercase = uppercase + 32 (`a` 97 = `A` 65 + 32).

#### EBCDIC
- **Extended Binary Coded Decimal Interchange Code** — an **8-bit** (256-character) code made by **IBM** for mainframes. Not compatible with ASCII (not from GfG; GfG search had no page).

#### Unicode (GfG)
- A **universal** standard that gives **every character of every language a unique number** (code point), maintained by the **Unicode Consortium**. Written as **U+** followed by 4–6 hex digits, e.g. `A` = **U+0041**, Bangla `অ` = U+0985 (Bangla value not from GfG).
- Covers **more than 149,000 characters** from **150+ modern and historic scripts**, plus math symbols and **emoji** (GfG).
- **Encodings (ways to store a code point in bytes):**
| Encoding | Bytes per character | Where used (GfG) |
|---|---|---|
| **UTF-8** | **1 to 4** (variable); ASCII chars use 1 byte | Internet, UNIX/Linux; **over 90% of websites** → **most common** (MCQ) |
| **UTF-16** | **2 to 4** (variable) | Microsoft Windows, **Java** |
| **UTF-32** | **4** (fixed) | Simple but wastes space; rarely used |
- **ASCII is a subset of Unicode** — the first 128 Unicode code points are exactly ASCII, and UTF-8 stores them in 1 byte, so old ASCII files are valid UTF-8 (backward compatible).

#### How many bits in Unicode / how many symbols?
- Original Unicode design (and the usual exam answer) = **16 bits** → **2¹⁶ = 65,536** possible characters. MCQ "(a) 8 (b) 16 (c) 20 (d) 24" → **16**.
- Modern Unicode: **17 planes × 65,536 = 1,114,112 code points** (U+0000 to U+10FFFF; that needs 21 bits), of which 149,000+ are assigned (not from GfG).
- Written "how many symbols can Unicode specify?" → say **65,536 with 16 bits**; mention modern limit 1,114,112.

#### ASCII vs Unicode (GfG)
| Point | ASCII | Unicode |
|---|---|---|
| Full form / body | American Standard Code for Information Interchange (1963) | Universal standard, Unicode Consortium |
| Bits | **7-bit** (128 chars) | 16-bit original; up to 21-bit code points |
| Characters | 128 | 149,000+ (1,114,112 possible) |
| Languages | English only | All languages incl. Bangla, emoji |
| Encodings | One | UTF-8, UTF-16, UTF-32 |
| Storage | Less | More |
| Relation | **Subset** of Unicode | Superset |

### Number codes (GfG — binary representations)
| Code | Idea | Example |
|---|---|---|
| **BCD (8421)** | Each decimal digit → its own 4-bit binary | 259 = **0010 0101 1001** |
| **Excess-3** | BCD + 3 (0011) for each digit; **self-complementing**, unweighted | 4 → 0100 + 0011 = **0111** |
| **Gray code** | Next number differs by **only one bit**; Gray = n XOR (n >> 1) | 2 = 0011 (binary 0010) |
| **Unsigned binary** | Only positive; n bits → 0 to 2ⁿ − 1 | 8-bit: 0–255 |
| **2's complement** | Invert bits + 1; most used for negatives | 8-bit range **−128 to +127** |
| **IEEE 754** | Floating point | 32-bit: 1 sign, 8 exponent, 23 mantissa |

### Data vs information (GfG)
- **Data** = "raw and unorganized facts that require processing to become meaningful." Can be numbers, characters, statements, images, sounds.
- **Information** = "structured, organized and processed data, presented within a context that makes it relevant and useful."
- **Processing:** Data → (collect, sort, calculate, summarise) → Information → Knowledge → Decision.

| Aspect | Data | Information |
|---|---|---|
| Meaning | Raw, unorganised facts | Processed, organised, meaningful |
| Example (GfG) | 72°F, 68°F, 75°F; marks 85, 92, 78 | Weather report; class average = 85 |
| Dependence | Independent | Depends on data |
| Measured in | Bits and bytes | Meaningful units (time, quantity) |
| Purpose | No specific purpose by itself | Carries meaning |
| Decision making | Indirect | Directly helps decisions |
| Level | Low-level | Second level (after data) |

- **Types of data (GfG):** **quantitative** (numbers: height, weight) and **qualitative** (non-numeric: opinions).
- **Forms of data:** text, numbers, images, audio, video. "Which is not a form of data?" → choose the option that is **not raw facts** (e.g. a *process/procedure*, *knowledge* or a *device*) — data forms are text/number/image/sound.

### Common exam traps & quick MCQ facts
- Smallest unit of data = **bit**; 1 byte = **8 bits**; nibble = **4 bits**.
- **1 TB = 2⁴⁰ bytes = 1,099,511,627,776 B** (binary) or **10¹² B** (decimal).
- 1 TB = **1000 GB** decimal / **1024 GB** binary.
- 1 GB = **1024 MB** = 2³⁰ B = 1,073,741,824 B (decimal 10⁹ B).
- **B = byte, b = bit**; 1 Bps = 8 bps.
- ASCII = **7-bit, 128 chars**, 1963; `A` = 65, space = 32.
- Extended ASCII / EBCDIC = **8-bit**, 256 chars; EBCDIC = IBM.
- Unicode exam bit answer = **16**; most common encoding = **UTF-8**.
- UTF-8: 1–4 bytes; UTF-16: 2–4; UTF-32: fixed 4.
- **ASCII is a subset of Unicode.**
- Data = raw facts; information = processed data.
- BCD of 259 = 0010 0101 1001; excess-3 = BCD + 3.

### How to answer the previous questions
- **Most common Unicode encoding:** UTF-8 (1–4 bytes, ASCII-compatible, 90%+ of websites).
- **How many bits in Unicode / 8, 16, 20, 24:** 16 bits.
- **Unicode can specify how many symbols:** 2¹⁶ = 65,536 (modern: 1,114,112 code points; 149,000+ used).
- **1 TB = ? GB decimal:** 1000. **1 TB = ? bytes:** show 2⁴⁰ = 1,099,511,627,776 (and 10¹² decimal).
- **Smallest size in a list / smallest unit:** use the order table; bit is smallest overall.
- **Not a form of data:** data forms are text, number, image, audio, video — pick the odd one.
- **Equivalent of 1 GB:** 1024 MB / 2³⁰ bytes.
- **Code for interchange between terminals:** ASCII.
- **Data vs information:** GfG table + temperature example.
- **1 million characters in ASCII → MB:** 1 byte/char → 1,000,000 B ÷ 1,048,576 ≈ 0.95 MB (≈ 1 MB decimal).

*Source (GfG): Understanding file sizes (Bytes, KB, MB, GB, TB…); ASCII vs Unicode; Unicode – UTF-8, UTF-16 and UTF-32; Difference between Information and Data; Binary Representations in Digital Logic — https://www.geeksforgeeks.org/computer-science-fundamentals/understanding-file-sizes-bytes-kb-mb-gb-tb-pb-eb-zb-yb/ ; https://www.geeksforgeeks.org/operating-systems/ascii-vs-unicode/ ; https://www.geeksforgeeks.org/computer-organization-architecture/what-is-unicode/ ; https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-information-and-data/ ; https://www.geeksforgeeks.org/digital-logic/binary-representations-in-digital-logic/. The 16-bit exam answer, 1,114,112 code points, EBCDIC, extended ASCII, `a`/`0` codes, Bangla code point and the 64-bit word length are not from GfG.*

**Previous MCQ questions:**
- **Which of the following is the most commonly used encoding standard of Unicode?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*
- **How many bits are there in Unicode?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*
- **1 Terabyte ________ gigabyte in the decimal system?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*
- **Which of the following is the smallest size in the list?** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*
- **Which of the following is not a form of data?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)]*
- **Which is equivalent is 1GB?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*
- **This is the smallest unit of data in a computer ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*
- **The computer code of the interchange of information between terminals is—** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)]*

**Previous Written questions:**
- **1TB = কত বাইট?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)], [BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Difference between Data and Information.** *[SPCB Sub-Assistant Programmer 2022 compact it 739 (ET: N/A)]*
- **Unicode এর মাধ্যমে সম্ভাব্য কতগুলো চিহ্নকে নির্দিষ্ট করা যায়?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **How many bit is use of Unicode digit? (a) 8 (b) 16 (c) 20 (d) 24** *[BCC Assistant Programmer 12.02.2021 compact it 811 (ET: BUET)]*
- **You have created a file containing 1 million characters. Suppose you want to save the file in ASCII format. How much memory space in MB in needed to store the file?** *[Bangladesh Bank Assistant Maintenance Engineer 2016 compact it 1264 (ET: N/A)]*

## BIOS, UEFI, CMOS & the Boot Process (5, 8)

### Big picture: what happens when you press the power button?
- A computer does not "know" how to load Windows by itself. A tiny built-in program called **firmware (BIOS or UEFI)** wakes up first, **checks the hardware**, then hands the job to a **boot loader**, which loads the **operating system**. This whole start-up is called **booting** (GfG).
- **Analogy:** BIOS is the **security guard who opens the office** in the morning — switches on lights, checks that doors and machines work (POST), then calls the manager (boot loader) who brings in the staff (OS).
- **Cold boot** = starting from power-off; **warm boot** = restart without cutting power (Ctrl+Alt+Del / Restart) (not from GfG).

### What is BIOS?
- **BIOS = Basic Input/Output System.** GfG: BIOS "provides a set of instructions and is responsible for **booting** the computer."
- It is **firmware** — software permanently stored in hardware — on a **ROM / EPROM / EEPROM (flash) chip** on the motherboard. Because it is in ROM it stays even if the hard disk is formatted (GfG).
- **Jobs of BIOS (GfG):**
  1. Run **POST** (Power-On Self-Test) diagnostics.
  2. Supply basic **drivers** for keyboard, monitor, mouse (OS loads drivers for printer, modem etc.).
  3. Read the **CMOS settings** (boot order, date/time, CPU/memory settings).
  4. Find a bootable device and load the **boot loader** (MBR/GPT handling).
  5. Offer the **BIOS setup** screen (F2/Del) for configuration and **password/security**.
- **MCQ:** "BIOS দিয়ে কি বোঝানো হয় / What is BIOS?" → **firmware that boots the computer** (Basic Input Output System).
- **Wrong statement about BIOS (MCQ):** "BIOS **provides storage** / stores user files" or "BIOS is an application software / is stored on hard disk". BIOS is firmware in ROM; it does not store user data.
- **First instructions at boot come from ROM BIOS** (MCQ) — the CPU jumps to a fixed address in the BIOS ROM.
- **Shadowing (GfG):** many systems copy BIOS from slow ROM to **RAM** at start-up because RAM is faster.

### POST (Power-On Self-Test)
- GfG: "a series of diagnostic tests that runs automatically when a user turns on the computer" — checks **RAM, keyboard, disk drives, CPU, video card**.
- Pass → boot continues. Fail → **beep codes** + error message on screen.
- **One short beep** = POST passed (on most AMI/Award BIOS). **No beep and no display** → check the **power supply** first. Repeated long beeps often = RAM problem (not from GfG).

### Boot process step by step (GfG — written favourite)
1. **Power supply initialization** — PSU sends stable power to motherboard, CPU, RAM, disks, fans.
2. **BIOS/UEFI starts** from ROM and runs **POST** — tests and initializes hardware; beeps on error.
3. **Find the boot device** using the **boot order** stored in CMOS (HDD, SSD, USB, DVD, network).
4. **Load the boot loader:**
   - Legacy BIOS → reads the **MBR (Master Boot Record)** = **first sector (512 bytes)** of the boot disk.
   - UEFI → reads the **GPT** and finds the **EFI System Partition (ESP)**.
   - Boot loader examples: **GRUB, LILO** (Linux), **Windows Boot Manager** (bootmgr).
   - GfG: "The job of the boot loader is to **load the actual operating system kernel into memory**."
5. **Kernel loads into RAM** — manages CPU, memory, devices, starts drivers, starts the **init/systemd** process (run level 3 = multi-user text, run level 5 = GUI).
6. **System services/daemons start** — networking, printing, security, display manager.
7. **User login and desktop** appear (Windows desktop, GNOME/KDE).

![The boot sequence from power-up or reset down to operation: System Startup in BIOS or boot monitor, Stage 1 bootloader in the Master Boot Record, Stage 2 bootloader such as LILO or GRUB, then the kernel, then Init in user space](images/boot-process-gfg.webp)

*The chain from pressing the power button to a usable desktop — each stage loads the next, which is why it is called **bootstrapping** ("pulling yourself up by your own bootstraps"). **Power on**: the PSU stabilises and the CPU jumps to a fixed address in **ROM**, where the **BIOS/UEFI** lives — this is **firmware**, which is why it survives with no disk present. **POST** then tests RAM, keyboard and essential hardware (beep codes report failures). The **boot order**, stored in **CMOS** and kept alive by the **CMOS battery**, decides which device to try. The **Stage 1 boot loader** sits in the **MBR** (first 512 bytes of the disk) or, on UEFI systems, in the **EFI System Partition**; it loads a **Stage 2 loader** such as **GRUB**, which loads the **OS kernel into RAM**. The kernel starts **init/systemd**, which brings up services and the login screen. Three distinctions to keep straight: **BIOS is 16-bit with MBR and a 2 TB disk limit; UEFI is modern, uses GPT, boots faster and supports Secure Boot**; and a **cold boot** is from power-off while a **warm boot** is a restart that skips most of POST. (Diagram: GeeksforGeeks, "What happens when we turn on a computer?".)*

#### Functions of BIOS/UEFI during boot (GfG table)
| Function | What it does |
|---|---|
| **POST** | Tests hardware |
| **MBR/GPT handling** | Locates and loads the boot loader |
| **System configuration** | Date/time, **boot order**, CPU and memory settings |
| **Security** | Password protection, **Secure Boot**, **TPM** support |

### CMOS and the CMOS battery
- **CMOS = Complementary Metal-Oxide Semiconductor.** GfG: hardware configuration data is stored in **CMOS RAM**, a small low-power memory chip; a **battery** keeps it alive after shutdown.
- **Stores:** real-time clock (**date and time**), **boot order**, hardware settings, BIOS password — "everything that the BIOS needs" (GfG).
- **CMOS battery (GfG):** usually **Panasonic CR2032, 3 V** coin cell; life about **5 years** (depends on how long the PC stays off).
- **Signs of a dead battery (GfG):** after restart the **date resets to 1 January 1990** (time 12:00), time is wrong after every shutdown; also "CMOS checksum error", lost boot settings (last two not from GfG).
- **Performance of CMOS battery (written):** answer = purpose (keep clock + settings), type (CR2032, 3 V), life (~5 years), symptoms of failure, effect (wrong timestamps break SSL/websites, lost settings), fix (replace battery).
- **Clear a forgotten CMOS/BIOS password (MCQ):** **remove the CMOS battery** for a few minutes (or move the **CLR_CMOS jumper**) → settings and password reset to default (not from GfG).

### BIOS vs CMOS (written)
| Point | BIOS | CMOS |
|---|---|---|
| What | **Program** (firmware) | **Memory chip** (RAM) |
| Stored in | ROM / flash | CMOS RAM on motherboard |
| Job | Boots, tests, configures hardware | **Holds the settings** BIOS uses |
| Power | Not needed to keep content | Needs **CMOS battery** |
| Changed by | Flashing/updating BIOS | Entering BIOS setup and saving |
- Simple line: "**BIOS is the program; CMOS is the notebook where BIOS writes its settings.**"

### BIOS vs UEFI (GfG)
| Point | BIOS | UEFI |
|---|---|---|
| Full form | Basic Input/Output System | **Unified Extensible Firmware Interface** |
| Year | **1981** | **2002** |
| Mode | **16-bit** | **32/64-bit** |
| Interface | Text, keyboard only | **Graphical, mouse** support |
| Partition scheme | **MBR** — max **4** primary partitions, **2 TB** disk | **GPT** — **128** partitions, up to **18 EB** |
| Security | Basic | **Secure Boot** (blocks unsigned OS/boot code) |
| Boot speed | Slower | Faster |
| Best for | Legacy hardware/software | Modern systems |
- GfG: "For modern systems, UEFI is the better option because of its additional features, security and performance."
- **EFI** (Extensible Firmware Interface, Intel) is the **older name/spec** on which UEFI is built; in exams "BIOS vs EFI" = "BIOS vs UEFI" (not from GfG).

### Boot loader vs firmware (written)
| Point | Firmware | Boot loader |
|---|---|---|
| What | Permanent low-level software inside a hardware chip | Small program that **loads the OS kernel** |
| Location | ROM/flash on motherboard (or inside a device) | MBR / EFI partition on the disk |
| Runs | First, at power on | After POST, handed control by firmware |
| Example | BIOS, UEFI, router firmware | GRUB, LILO, Windows Boot Manager |
| Changed by | Flashing (rare) | Installing/repairing an OS |
(partly not from GfG)

### BIOS in a server and hardware maintenance (written)
- A server's BIOS/UEFI sets **boot order** (disk, PXE network boot), **RAID controller** options, **virtualization (VT-x)**, memory (ECC), power profile, and **remote management** (IPMI/iLO/iDRAC).
- **Effect on booting configuration:** wrong boot order → server boots from the wrong disk or not at all; Legacy vs UEFI mismatch → OS will not load; RAID mode change → disks not found; old firmware → new CPUs/disks not detected.
- **Maintenance practice:** record settings, update BIOS/firmware from the vendor, enable Secure Boot and a setup password, test after change. (not from GfG)

### Common exam traps & quick MCQ facts
- BIOS = **Basic Input/Output System** = **firmware** in **ROM**.
- First boot instructions come from **ROM BIOS**.
- **POST** = Power-On Self-Test; errors shown as **beep codes**.
- **MBR** = first sector (**512 bytes**) of the disk; MBR max **2 TB**, 4 primary partitions.
- **GPT** = GUID Partition Table → 128 partitions, 18 EB.
- UEFI = **2002**, 32/64-bit, **Secure Boot**; BIOS = **1981**, 16-bit.
- CMOS battery = **CR2032, 3 V**, ~**5 years**; dead → date resets to **1 Jan 1990**.
- **Clear CMOS password = remove CMOS battery** / jumper.
- **Shadowing** = copying BIOS ROM into RAM for speed.
- Boot loaders: **GRUB, LILO, Windows Boot Manager**.
- BIOS does **not** store user files — "provides storage" is the wrong statement.

### How to answer the previous questions
- **What is BIOS (MCQ/written):** "Basic Input/Output System — firmware in ROM that runs POST, gives basic drivers and loads the boot loader/OS." Add the 5 jobs.
- **Clear CMOS password:** remove the CMOS battery (or use the clear-CMOS jumper).
- **Wrong statement for BIOS:** pick "provides storage / is stored on hard disk / is application software".
- **First instructions on boot-up:** ROM BIOS.
- **Performance of CMOS battery:** purpose, CR2032 3 V, ~5 years, failure symptoms, replacement.
- **Role of BIOS + boot steps:** the 7-step list + mermaid diagram + GfG function table.
- **BIOS in server / booting configuration:** server BIOS settings list + effects + maintenance practice.
- **UEFI vs BIOS / BIOS vs EFI:** GfG table.
- **BIOS vs CMOS:** comparison table + "program vs notebook" line.
- **Boot loader vs firmware:** comparison table.

*Source (GfG): Introduction of BIOS; BIOS vs UEFI; What is the need of CMOS battery; What Happens When We Turn on Computer — https://www.geeksforgeeks.org/introduction-of-basic-input-output-system-bios/ ; https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-basic-input-output-system-bios-and-unified-extensible-firmware-interface-uefi/ ; https://www.geeksforgeeks.org/blogs/what-is-the-need-of-cmos-battery-in-computers/ ; https://www.geeksforgeeks.org/operating-systems/what-happens-when-we-turn-on-computer/. The clearing-CMOS method, beep meanings, cold/warm boot, MBR size, EFI naming, boot loader vs firmware table and server-BIOS points are not from GfG.*

**Previous MCQ questions:**
- **BIOS দিয়ে কি বোঝানো হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*
- **How can you clear CMOS password?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **Which one is wrong statement for BIOS of a computer?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)], [Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*
- **BIOS কী** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*
- **From what location are the 1st computer instructions available on boot up?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 269 (ET: N/A)]*

**Previous Written questions:**
- **Performance of CMOS battery?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1450 (ET: N/A)]*
- **(c) Explain the rule of BIOS (Basic Input Output System) in the boot process of a PC. Describe the steps involved in booting a computer from power on to loading operating system.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1356 (ET: N/A)]*
- **Explain BIOS in Server. How does affect booting configuration in Hardware maintenance.** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 552 (ET: BIBM)]*
- **What is BIOS?** *[EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)]*
- **What is BIOS?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*
- **What is the difference between UEFI and BIOS?** *[CAAB Assistant Maintenance Engineer (AME) 2022 compact it 724 (ET: N/A)]*
- **Write the difference between BIOS and CMOS?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 922 (ET: N/A)]*
- **Difference between BIOS and EFI also BOOT loader and firmware.** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1120 (ET: BUET)]*

## CPU Registers, Memory & Storage (RAM, ROM, Cache, Optical Disc) (8, 3)

### What is memory? (start here)
- GfG: "**Memory** is the electronic storage space where a computer keeps the **instructions and data** it needs to access quickly."
- **Analogy (study desk):** **registers** = what is in your hand right now; **cache** = papers open on the desk; **RAM** = the books on your table; **hard disk/SSD** = the bookshelf in the room; **tape/cloud** = the library across town. The closer, the faster — but the smaller.
- The CPU talks to memory over three buses (GfG): **data bus** (carries data), **address bus** (carries the memory address), **control bus** (read/write signals). A **memory controller** coordinates them.

### Memory hierarchy
| Level | Type | Where | Volatile? | Speed | Size | Cost per bit |
|---|---|---|---|---|---|---|
| 1 | **Registers** | Inside CPU | Yes | Fastest (≈1 cycle) | Bytes | Highest |
| 2 | **Cache** (L1, L2, L3, SRAM) | In/near CPU | Yes | Very fast | KB–MB | High |
| 3 | **Main memory: RAM** (DRAM) | Motherboard | **Yes** | Fast (ns) | GB | Medium |
| 3 | **ROM** | Motherboard | **No** | Fast | KB–MB | Medium |
| 4 | **Secondary: SSD, HDD, optical** | Drives | No | Slower (µs–ms) | GB–TB | Low |
| 5 | **Tertiary: tape, cloud backup** | Off-line | No | Slowest | TB–PB | Lowest |
- **Primary memory** (GfG) = RAM, ROM, cache, registers (PROM, EPROM too) — the CPU can access it **directly**.
- **Secondary memory** = permanent, large, cheap; the CPU **cannot access it directly** — data is first copied into RAM (GfG).
- **Why the hierarchy? (GfG)** RAM access takes microseconds while the CPU works in nanoseconds → cache was added to bridge the gap; secondary storage is too slow, so the OS loads only the running programs into RAM.

![The memory hierarchy as a pyramid: level 0 CPU registers at the top, then level 1 cache memory (SRAM), level 2 main memory (DRAM), level 3 magnetic disk, level 4 optical disk and level 5 magnetic tape, with cost per bit rising towards the top and capacity and access time rising towards the bottom](images/memory-hierarchy-gfg.webp)

*One pyramid, two arrows, and every fact in this topic. Going **up**: **faster and more expensive per bit**. Going **down**: **bigger and cheaper**. **Registers** sit inside the CPU and are measured in bytes; **cache (SRAM)** is small but very fast and comes in **L1, L2, L3** — L1 is smallest and closest to the core; **main memory (DRAM)** is your RAM, **volatile**, so it loses everything at power-off; then **disk (SSD/HDD)**, **optical** and **tape**, all **non-volatile**. Two terms from the picture are examined directly: **SRAM is faster, needs no refresh and is used for cache, while DRAM is denser, cheaper, must be refreshed and is used for main memory**; and the reason the whole pyramid works is **locality of reference** — programs keep reusing the same data and nearby addresses, so a small fast layer can serve most requests. Typical access times: register well under a nanosecond, cache a few ns, RAM ~50-100 ns, SSD tens of microseconds, HDD milliseconds. (Diagram: GeeksforGeeks, "Memory Hierarchy Design and its Characteristics".)*
Higher = faster, smaller and costlier. Lower = slower, bigger and cheaper.

### Volatile vs non-volatile
| Volatile (loses data when power off) | Non-volatile (keeps data) |
|---|---|
| RAM (SRAM, DRAM), cache, registers | **ROM**, PROM, EPROM, EEPROM, **flash**, SSD, HDD, CD/DVD, tape |
- **MCQ "non-volatile memory?"** → **ROM** (or flash/HDD if listed); never RAM/cache.

### RAM (Random Access Memory)
- Holds the **programs and data currently being used**. When you open a browser, the OS copies it from disk **into RAM**, then the CPU runs it (GfG).
- "Random access" = any location can be reached in the same time by its address.
- **Volatile.**

| Point | **SRAM** (Static RAM) | **DRAM** (Dynamic RAM) |
|---|---|---|
| Built from | **Flip-flops** (6 transistors) | **Capacitor + transistor** |
| Refresh needed? | **No** | **Yes**, every few milliseconds |
| Speed | Faster | Slower |
| Cost / density | Costly, less dense | Cheaper, more dense |
| Used for | **Cache** | **Main memory** (PCs, servers) |
- Modern DRAM types: SDRAM, DDR3, DDR4, DDR5 (not from GfG).

#### Why more RAM improves performance (MCQ)
1. Programs and data that do not fit in RAM are swapped to the **disk (virtual memory / page file)**.
2. Every swap is a **page fault** → slow disk access (milliseconds vs nanoseconds).
3. More RAM → more of the working set fits → **fewer page faults / less swapping** → faster.
- So the MCQ answer is "**fewer page faults occur**" (or "less virtual-memory swapping"). It does **not** make the CPU clock faster. (reasoning not from GfG)

### ROM (Read-Only Memory)
- **Non-volatile**; holds the **bootstrap program / BIOS** that starts the computer (GfG). Content normally cannot be changed by the user.

| Type | Full form | How written/erased |
|---|---|---|
| **MROM** | Masked ROM | Hard-wired at the factory; cannot be changed; cheap |
| **PROM** | Programmable ROM | User writes **once** (burns fuses) |
| **EPROM** | Erasable PROM | Erased by **UV light** (~40 min, GfG); reprogrammable |
| **EEPROM** | Electrically EPROM | Erased **electrically**, **byte by byte**; ~10,000 times; 4–10 ms (GfG) |
| **Flash** | — | Electrically erased **in blocks**; used in pen drives, SSD, BIOS chips (not from GfG) |

### RAM vs ROM
| Point | RAM | ROM |
|---|---|---|
| Volatile | Yes | No |
| Read/write | Read and write | Mostly read only |
| Holds | Running programs, data | BIOS/firmware, boot program |
| Speed | Faster | Slower |
| Size in a PC | GB (4–64 GB) | KB–MB |

### Cache memory (GfG)
- "High-speed semiconductor memory that improves CPU performance by storing **frequently used data and instructions**" — a **buffer between CPU and RAM**.
- Levels: **L1** (inside each core, smallest, fastest), **L2**, **L3** (shared, largest, slowest of the three) (levels not from GfG).
- **Advantages:** faster than RAM, less access time. **Disadvantages:** expensive, small.

### CPU registers (written: "What is a register? Common registers?")
- GfG: "**high-speed memory units** essential for efficient program execution, enabling quick access to frequently used values." They live **inside the CPU** and are the fastest memory.
- **Three core functions (GfG):** hold the instruction to execute, hold temporary results, give fastest access.

| Register | Job (GfG) |
|---|---|
| **Program Counter (PC)** | "Contains the memory address of the **next instruction to be fetched**" (MCQ answer) |
| **Instruction Register (IR)** | Holds the instruction **being executed** |
| **Memory Address Register (MAR)** | Address of the memory location being read/written |
| **Memory Data Register (MDR / MBR)** | Data being read from / written to that location |
| **Accumulator (AC)** | Holds data from memory and ALU results |
| **General purpose (R0 … Rn-1)** | Temporary data; used in assembly programs |
| **Stack Pointer (SP)** | Points to the **top of the stack** |
| **Flag / Status register** | Condition flags: **Carry, Zero, Negative, Overflow**, Extend |

#### How registers work in one instruction cycle (fetch–decode–execute)
1. **PC → MAR**: the address of the next instruction goes to MAR.
2. Memory sends the instruction → **MDR → IR**. **PC = PC + 1**.
3. **CU decodes** IR.
4. Operands are loaded into **AC / general registers**; ALU executes.
5. Result stored in AC (or written back via MAR/MDR); **flags** updated.

- **Register sizes (GfG):** 8-bit, 16-bit (old), **32-bit**, **64-bit (modern)**, 128/256-bit (vector/crypto).
- **Word length of a PC (MCQ):** the number of bits the CPU processes at once = register width → **64 bits** today (older PCs: 16/32 bits) (not from GfG).

### Secondary storage (GfG)
| Device | How it stores | Notes |
|---|---|---|
| **Magnetic tape** | Magnetic strip, **sequential access** | Cheap backup/archive |
| **Magnetic disk (HDD)** | Magnetic platters, tracks and sectors | Random access; GB–TB |
| **SSD** | Flash memory, **no moving parts** | Much faster than HDD, silent, costlier (not from GfG) |
| **USB flash / memory card** | Flash | Portable |
| **Optical disc** | Laser-read pits | CD, DVD, Blu-ray |
| **WORM** | Write Once Read Many (laser) | Permanent records |

### Optical storage (GfG)
- GfG: "Optical memory uses a **laser beam** to store and retrieve digital data." Data = tiny **pits** in a **spiral track**. → MCQ "technology used in CD" and "technology for pinpoint precision in optical storage" = **LASER** (Light Amplification by Stimulated Emission of Radiation).

| Disc | Capacity (GfG) | Laser | Notes |
|---|---|---|---|
| **CD** | ~700 MB (CD-ROM 600–700 MB) | Red/infrared (780 nm — not from GfG) | 12 cm, ~20,000 windings, 200–500 RPM |
| **DVD** | 4.7–17 GB (~15× CD) | Red (650 nm — not from GfG) | Digital Video/Versatile Disc |
| **Blu-ray** | 25 GB up to ~128 GB | **Blue-violet 405 nm** | Shorter wavelength → tracks closer → more data |
- Variants: **-ROM** (read only), **-R** (write once), **-RW** (rewritable).
- **Three optical storages (written):** **CD, DVD, Blu-ray** (also HD-DVD, magneto-optical).
- **Advantages:** low cost per bit, portable, durable. **Disadvantages:** limited rewrite, slower than magnetic disks, complex drives (GfG).

### Short notes (written)
- **RAM:** volatile read/write main memory that holds running programs; types SRAM, DRAM.
- **ROM:** non-volatile memory holding BIOS/boot program; types MROM, PROM, EPROM, EEPROM.
- **Data:** raw unprocessed facts (see Data Units topic).
- **Primary key:** a column (or set) that **uniquely identifies each row**; cannot be NULL or duplicate. **Foreign key:** a column in one table that refers to the **primary key of another table**, linking the tables (not from GfG).

### Matching with definition (written — likely pairs)
| Term | Definition |
|---|---|
| RAM | Volatile main memory for running programs |
| ROM | Non-volatile memory holding boot firmware |
| Cache | Small fast SRAM between CPU and RAM |
| Register | Tiny fastest storage inside the CPU |
| Program Counter | Holds address of next instruction |
| CPU | Executes instructions (ALU + CU) |
| Hard disk | Magnetic secondary storage |
| Optical disc | Laser-read storage (CD/DVD) |

### Which is NOT a form of memory? (MCQ)
- Memory forms: register, cache, RAM, ROM, disk. Something like an **instruction opcode** (part of an instruction), a **bus**, or the **ALU** is **not** memory.

### Common exam traps & quick MCQ facts
- **PC** = address of the **next** instruction; **IR** = **current** instruction.
- **MAR** holds an address; **MDR** holds data.
- Fastest memory = **registers**; then cache → RAM → disk.
- **ROM is non-volatile**; RAM is volatile.
- **SRAM → cache** (no refresh); **DRAM → main memory** (refresh).
- **EPROM = UV erase**; **EEPROM = electrical, byte-wise**.
- CD uses **laser**; Blu-ray = **405 nm blue-violet** laser.
- CD ≈ 700 MB; DVD 4.7–17 GB; Blu-ray 25–128 GB.
- Word length of modern PC = **64 bits**.
- More RAM → **fewer page faults** (less swapping).
- CPU cannot directly access **secondary** memory.

### How to answer the previous questions
- **Technology in CD / pinpoint precision in optical storage:** laser (beam reads pits on spiral track).
- **Word length of a PC:** 64 bits (bits processed at once; register width).
- **Register with address of next instruction:** Program Counter.
- **Non-volatile memory:** ROM (or flash/HDD option).
- **Three optical storage names:** CD, DVD, Blu-ray (with capacities).
- **Not a form of memory:** pick the option that is not storage (opcode/ALU/bus).
- **Why more RAM improves performance:** fewer page faults / less swapping to disk.
- **What is a register + common registers:** definition + register table + 5-step instruction cycle.
- **Short notes RAM, ROM, primary key, foreign key, data:** use the short-note lines.
- **Matching with definition:** use the matching table.

*Source (GfG): Primary Memory; Computer Memory; Different Classes of CPU Registers; Optical Storage Systems; What is a Storage Device — https://www.geeksforgeeks.org/computer-science-fundamentals/primary-memory/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/computer-memory/ ; https://www.geeksforgeeks.org/computer-organization-architecture/different-classes-of-cpu-registers/ ; https://www.geeksforgeeks.org/computer-organization-architecture/optical-storage-systems/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/what-is-a-storage-device-definition-types-examples/. The primary/foreign key notes, "fewer page faults" reasoning, cache levels, flash, SSD details, DDR types, CD/DVD laser wavelengths and 64-bit word length are not from GfG.*

**Previous MCQ questions:**
- **Which technology is used in Compact Disk (CD)?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*
- **What is the word length of a personal computer?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 137 (ET: N/A)]*
- **Which technology has made possible to pinpoint precision to the optical storage?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*
- **In a CPU, which of the following is a special register that contains the address of the next instruction to be fetched? [ CPU-তে কোনটি এমন একটি বিশেষ রেজিস্টার যা পরবর্তী যে instructionটি fetch করা হবে তার ঠিকানা (address) সংরক্ষণ করে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 213]]*
- **Which of the following is a non-volatile memory? [ নিচের কোনটি নন-ভোলাটাইল (Non-volatile) মেমোরি? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 350]]*
- **c) তিনটি Optical Storage এর নাম লিখুন** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 450]]*
- **Out of all the following, which one isn’t a form of memory?[ নিচের কোনটি মেমোরির একটি রূপ নয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 501]]*
- **An increase in a computer’s RAM leads to a typical improvement in performance because—[ RAM বাড়ালে সাধারণত পারফরম্যান্স কেন বাড়ে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 501]]*

**Previous Written questions:**
- **(b) What is register? What are the common register found in a basic computer?** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1356 (ET: N/A)]*
- **Write short notes on: (i) RAM (ii) ROM (iii) Primary key (iv) Foreign key (v) Data** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 671 (ET: N/A)]*
- **Question: Matching with Definition** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 437]]*

## Motherboard, Ports, Buses & Expansion Cards (10, 1)

### Motherboard (start here)
- **Simple idea:** GfG compares the motherboard to "**the main road system connecting all the important buildings**" of a city. It is the **main printed circuit board (PCB)** of a computer; every other part plugs into it.
- **Three roles (GfG):** **interconnection** (links CPU, RAM, storage, cards), **power distribution** (supplies electricity to all parts), **expandability** (slots for upgrades).
- Also called **system board, main board, logic board** (Apple) (not from GfG).

#### How a motherboard works (GfG)
1. The **power supply** sends electricity when the PC is switched on.
2. **Data buses** carry information between parts.
3. **Northbridge** links the fast parts: **CPU, RAM, graphics (PCIe/AGP)**.
4. **Southbridge** handles slower I/O: **BIOS, USB, SATA, PCI, audio**.
5. All data moves as binary 1s and 0s.
- In modern PCs the northbridge is built **into the CPU** and the southbridge is called the **PCH (Platform Controller Hub)** (not from GfG).

#### Components (GfG table, extended)
| Component | Function |
|---|---|
| **CPU socket/slot** | Holds the microprocessor with a locking lever (Intel LGA, AMD AM4/AM5 — not from GfG) |
| **RAM (DIMM) slots** | Usually 2–4 slots for memory |
| **Expansion slots** | AGP, PCI, PCIe, AMR, CNR — hold cards |
| **Chipset: northbridge + southbridge** | Traffic controller between parts |
| **BIOS/UEFI chip** | Firmware for booting |
| **CMOS battery** | Keeps clock and BIOS settings |
| **Power connectors** | 20/24-pin ATX main + 4/8-pin CPU |
| **SATA / M.2 connectors** | Storage drives |
| **Back-panel I/O ports** | USB, audio, LAN, video |
| **Heat sink / fan headers** | Cooling |
| **VRM** (voltage regulator module) | Gives the CPU clean, correct voltage (not from GfG) |
- **MCQ "মাদার বোর্ডে কোনটি বিদ্যুৎ নিয়ন্ত্রণ করে?" (what controls power on the motherboard)** → **MPSU (Main Power Supply Unit)** — the bank answer. Technically the PSU (SMPS) supplies power and the VRM regulates it for the CPU.

#### Form factors (GfG)
| Form factor | Size | Notes |
|---|---|---|
| **AT** | old (1980s–2000s) | Two 6-pin power connectors |
| **Standard ATX** | **305 × 244 mm** | 4 RAM slots, multiple PCIe; most common desktop |
| **Micro-ATX** | 244 × 244 mm | Fewer slots; budget PCs |
| **Extended ATX (E-ATX)** | 344 × 330 mm | 8 RAM slots, dual CPU; workstations/servers |
| **Flex ATX** | Smallest ATX variant (Intel 1999) | |
| **LPX** | Riser card, rear I/O | Slim desktops |
| **BTX / Pico BTX** | For hot CPUs; discontinued by Intel | |
| **Mini-ITX** | **17 × 17 cm** | Small PCs |
| **Mini-STX** | 147 × 140 mm (2015) | Very small |
- **Choosing a motherboard (GfG):** CPU socket compatibility (Intel/AMD), RAM slots/capacity, ports, physical size vs case.

### Buses (GfG)
- A **bus** = a set of parallel wires that carries signals between CPU, memory and I/O. The **system bus** is classified into three:

| Bus | Carries | Direction | Note |
|---|---|---|---|
| **Data bus** | The actual data | **Bidirectional** | Width (e.g. 64-bit) = data moved per transfer |
| **Address bus** | Memory/I/O **location** | **Unidirectional** (CPU → memory) | Width decides how much memory can be addressed |
| **Control bus** | Read, write, interrupt, clock signals | Both | Coordinates operations |
- **Worked example:** an address bus of **n lines** can address **2ⁿ** locations.
  - 16 lines → 2¹⁶ = **65,536 = 64 KB** (8085 microprocessor).
  - 20 lines → 2²⁰ = **1 MB** (8086).
  - 32 lines → 2³² = **4 GB** (why 32-bit Windows saw only ~4 GB RAM).
- **Internal bus** (inside the motherboard) vs **external/expansion bus** (PCIe, USB) (not from GfG).

### Expansion slots and cards (GfG)
- **Expansion slot** = a socket on the **motherboard** that holds an **expansion card** so the motherboard gets direct access to it. → MCQ "Expansion cards are inserted into ___" → **expansion slots on the motherboard** (some option sets say "slots of the CPU/motherboard").
- **Expansion cards:** graphics/video card, sound card, network card (NIC), modem card, TV tuner, RAID/SATA controller, USB card.

| Slot | GfG note |
|---|---|
| **ISA** (Industry Standard Architecture) | "**Oldest** type of expansion slot" (8/16-bit) |
| **PCI** (Peripheral Component Interconnect) | "Most prevalent form of internal expansion" in older PCs |
| **AGP** (Accelerated Graphics Port) | Designed **only for graphics cards** — the best old choice for a video card (MCQ) |
| **PCIe** (PCI Express) | "**Most advanced**"; lanes **x1, x2, x4, x8, x16, x32**; more lanes = faster; video cards use **x16** |
| **ePCIe** | External PCIe via a special cable |
- **Lane rule (GfG):** a card fits a slot with **equal or more** lanes, not fewer — an x1 card fits an x16 slot, but an x16 card does not fit an x1 slot. Each lane = 2 signal pairs (4 wires), send + receive.
- **Installing a card (GfG):** shut down, unplug the PSU, hold the card by the metal plate (not gold contacts), align and press firmly, screw it in.
- **Best video card specification (MCQ):** in old option lists (ISA, PCI, AGP) → **AGP**; in modern lists → **PCIe x16**.

### Ports (GfG)
- A **port** is a connector on the computer where an external device is plugged in. **Physical ports** (hardware) vs **logical ports** (software numbers like HTTP 80).

| Port | Use |
|---|---|
| **USB** | Universal: keyboard, mouse, printer, drives; carries **power** too; versions 2.0, 3.x, **USB-C** connector |
| **Ethernet (RJ-45)** | Wired LAN with Cat5/Cat6 cable |
| **HDMI** | **Audio + video** in one cable (monitor, TV, projector) |
| **VGA** | **Analog** video (15-pin) |
| **DVI** | Digital video |
| **DisplayPort** | High-resolution digital video |
| **Audio jacks** | Colour coded: green = speaker, pink = mic, blue = line-in (colours not from GfG) |
| **PS/2** | Old round keyboard (purple) / mouse (green) port |
| **Serial (COM, RS-232)** | 1 bit at a time, **DB-9** |
| **Parallel (LPT)** | 8 bits at a time, **DB-25**, printers |
| **MIDI** | Musical Instrument Digital Interface — connects **electronic music instruments** (keyboard/synthesizer) (MCQ; not from GfG) |
| **Thunderbolt, eSATA, FireWire (IEEE 1394)** | Fast external devices (not from GfG) |

#### Logical (network) ports (GfG)
- **Well-known 0–1023** (HTTP 80, HTTPS 443, FTP 21, SSH 22), **registered 1024–49151** (MySQL 3306, SQL Server 1433), **dynamic/private 49152–65535**.

#### USB generations (MCQ)
| Generation | Speed (not from GfG) |
|---|---|
| USB 1.x (1996) | 1.5 / 12 Mbps |
| USB 2.0 (2000) | 480 Mbps (Hi-Speed) |
| USB 3.x (2008+) | 5 / 10 / 20 Gbps (SuperSpeed) |
| USB4 (2019) | 40 Gbps (and higher in v2) |
- The bank answer to "how many generations of USB specifications" is **three** (1.x, 2.0, 3.x — from the older question date); USB4 now makes four (verify).

### Serial port vs parallel port (GfG — written)
| Feature | Serial port | Parallel port |
|---|---|---|
| Transmission | **1 bit at a time**, single stream | **8 bits at a time** on 8 wires |
| Speed | Lower | Higher (short distance only) |
| Wires | Fewer, simple, cheap | More |
| Connector | **DB-9** (male) | **DB-25** (female) |
| Distance | Long cables OK | Limited to about **2 m** |
| Interference | Less crosstalk/EMI | More EMI, signal skew |
| Uses | Modems, controllers, security cameras | Printers, zip drives, old CD-ROM drives |
| Other names | COM port, RS-232 | LPT port, Centronics |
- **Serial disadvantages (GfG):** slower than USB, missing on new PCs, needs baud-rate setup. **Parallel disadvantages:** short distance, bulky, more EMI. **Parallel advantage:** supports **DMA**.
- Modern twist: most new interfaces (USB, SATA, PCIe) are **serial** because high-speed serial avoids parallel timing skew (not from GfG).

### Storage and device interfaces
- **SCSI = Small Computer System Interface**, pronounced **"scuzzy"** (MCQ). Connects disks, tape drives, scanners; daisy-chains several devices; in the old option sets it is the **fastest interface** (vs IDE, serial, parallel) (bank answer). **SAS** (Serial Attached SCSI) supports up to **65,535** devices.
- **IDE (PATA) vs SATA (GfG):** IDE (1986) parallel, 40/80-wire ribbon, slower, master/slave jumpers; **SATA** (2003) serial, thin cable, **hot-plug**, 1.5/3/6 Gb/s.
- **IRQ (Interrupt Request) lines:** **IRQ 1 = keyboard**, IRQ 0 = system timer, IRQ 6 = floppy, IRQ 14 = primary IDE (not from GfG; MCQ answer = keyboard).
- **Modem** (**mo**dulator–**dem**odulator) converts **digital data to analog signals** (modulation) and back (demodulation) (MCQ; not from GfG).

### AT vs ATX power supply (GfG — both are SMPS)
| Aspect | AT | ATX |
|---|---|---|
| Full form | Advanced Technology | Advanced Technology **Extended** |
| Main connectors | **Two 6-pin (P8 & P9)** | **One 20/24-pin** |
| Pin rows | Single row | Two rows |
| On/off | **Physical manual switch** | **Software-controlled** (soft power, shutdown from OS) |
| Power | < 250 W | > 300 W |
| Special connector | Mini-Molex (floppy) | SATA power |
| Maker / year | IBM, 1984 | Intel, 1995 |
- MCQ answer: **AT supplies use P8 & P9 connectors; ATX uses a single 20/24-pin connector and soft power.**

| Part of the board | What plugs in or passes through it |
|---|---|
| **CPU socket** | the processor (LGA on Intel, PGA/AM4-AM5 on AMD) — socket type decides which CPUs fit |
| **RAM slots (DIMM)** | memory modules, usually in **pairs for dual channel** |
| **Northbridge** | the **fast** side: CPU ↔ **RAM** ↔ **PCIe x16 graphics** *(now built into the CPU on modern designs)* |
| **Southbridge / chipset** | the **slow** side: **USB, SATA, audio, LAN, BIOS chip** |
| **Expansion slots** | **PCIe x16** (graphics), **PCIe x1** (sound, capture, extra NIC); older boards had PCI and AGP |
| **Storage connectors** | **SATA** ports and **M.2** slots for NVMe SSDs |
| **Back-panel ports** | USB, **HDMI/DisplayPort/VGA**, RJ-45 LAN, audio jacks |
| **Power connectors** | the **24-pin ATX** main connector plus a 4/8-pin CPU connector |
| **CMOS battery (CR2032)** | keeps **BIOS settings and the clock** alive when the machine is unplugged |

**The three buses that run across the board** are a standard question: the **data bus**
carries the values and is **bidirectional**; the **address bus** carries *where* in memory and
is **unidirectional**, and its width sets how much memory can be addressed (**32 lines → 4 GB**);
and the **control bus** carries read/write and timing signals. Common form factors are
**ATX**, **Micro-ATX** and **Mini-ITX**, largest to smallest.
Everything plugs into the motherboard, which passes data and power between the parts.

### Common exam traps & quick MCQ facts
- Expansion cards go into **expansion slots** on the **motherboard**.
- **ISA = oldest**, **PCIe = newest/fastest**, **AGP = graphics only**.
- **SCSI** is pronounced **"scuzzy"**.
- **Modem** = digital ↔ analog.
- **MIDI** port = electronic musical instruments.
- **IRQ 1 = keyboard**.
- **AT PSU = P8 & P9**, manual switch; **ATX = 20/24-pin**, soft power.
- Standard ATX = **305 × 244 mm**; Mini-ITX = 17 × 17 cm.
- **Serial = DB-9**, 1 bit; **Parallel = DB-25**, 8 bits, ≤ 2 m.
- **HDMI** carries audio + video; **VGA** is analog.
- Address bus is **unidirectional**; data bus **bidirectional**; n address lines → **2ⁿ** locations.
- Northbridge = fast parts (CPU, RAM, graphics); southbridge = I/O (USB, SATA, BIOS).

### How to answer the previous questions
- **Expansion cards are inserted into:** expansion slots (on the motherboard).
- **How many USB generations:** three (1.x, 2.0, 3.x) per the bank answer; note USB4.
- **SCSI pronounced as:** "scuzzy".
- **Digital → analog device:** modem.
- **Port for electronic instrument:** MIDI.
- **Best specification for a video card:** AGP (old options) / PCIe x16 (modern).
- **IRQ1 assigned to:** keyboard.
- **AT vs ATX power supply:** P8 & P9 two 6-pin vs one 20/24-pin; manual vs soft switch; table.
- **Fastest interface:** SCSI (in the old option set).
- **What controls power on the motherboard:** MPSU (main power supply unit).
- **Serial vs parallel port (written):** GfG comparison table + advantages/disadvantages + uses.

*Source (GfG): Motherboard; Expansion Slot in Computer; Types of Computer Ports; Difference between Serial Port and Parallel Port; What is a Computer Bus; Difference Between System Bus and Address Bus; What is SCSI; Difference between IDE and SATA; Difference between AT and ATX Power Supply — https://www.geeksforgeeks.org/computer-organization-architecture/what-is-a-motherboard/ ; https://www.geeksforgeeks.org/computer-organization-architecture/expansion-slot-in-computer/ ; https://www.geeksforgeeks.org/computer-organization-architecture/types-of-computer-ports/ ; https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-serial-port-and-parallel-ports/ ; https://www.geeksforgeeks.org/computer-organization-architecture/what-is-a-computer-bus/ ; https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-system-bus-and-address-bus/ ; https://www.geeksforgeeks.org/computer-networks/what-is-small-computer-system-interface-scsi/ ; https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-ide-and-sata/ ; https://www.geeksforgeeks.org/difference-between-at-and-atx-power-supply/. MIDI, IRQ numbers, MPSU, VRM, PCH, modem, USB speeds/generation count, audio colours and "fastest interface" are not from GfG (question-bank answers).*

**Previous MCQ questions:**
- **The Expansion cards are inserted into ______ in a computer.** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*
- **How many generations are an available of USB specifications?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*
- **Small computer system interface (SCSI) is pronounced as ________?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*
- **Which device converts the computer's digital data into analog signals?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*
- **You can connect an electronic instrument to your computer via the ________ port.** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*
- **Which is the best choice for specification for a video card?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 269 (ET: N/A)]*
- **IRQ1 is commonly assigned to ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 269 (ET: N/A)]*
- **What is different between AT & ATX power supplies?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*
- **What type of interface has the fastest data transfer?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*
- **মাদার বোর্ডে কোনটি 'বিদ্যুৎ নিয়ন্ত্রণ' করে?** *[Bankers' Selection Committee Secretariat Post: Senior Office (ICT); Date: 17 May, 2024 Exam Taker: ANZA; Post: 156, MCQ [compact it 404]]*

**Previous Written questions:**
- **Write down the difference between Serial Port and Parallel Port.** *[DESCO Sub-Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)]*

## E-Government, Digital Bangladesh & Bangladesh ICT Facts (3, 8)

### E-governance / e-government (start here)
- **Simple idea:** instead of standing in a long queue at a government office, you get the service on a website, an app or at a nearby digital centre. That is **e-government**.
- **GfG definition:** E-Governance is "the application of **Information and Communication Technology (ICT)** for providing government services." It improves **coherence, productivity, transparency and accountability**.
- **E-government vs e-governance (not from GfG):** *e-government* = the government **delivering services online** (the tool); *e-governance* = the wider use of ICT to **govern** — policy making, citizen participation, transparency (the process). Exams often use them as the same thing.
- **Core elements / stakeholders (GfG):** **Government, Citizens, Businesses/Investors.**

### Four types / models of e-governance (GfG)
| Type | Meaning (GfG) | Bangladesh example (not from GfG) |
|---|---|---|
| **G2C** — Government to Citizen | Services directly to people, anytime anywhere; pay fees online; saves time and cost | NID correction, e-Passport, birth/death registration, land mutation (e-Namjari), online exam results |
| **G2B** — Government to Business | Timely business information, transparent dealings, online licences | **e-GP (e-tender)**, e-TIN, online VAT return, trade licence, RJSC company registration |
| **G2G** — Government to Government | Departments share databases and cooperate (local or international) | NID database shared with banks/passport office, **e-Nothi (e-file)** |
| **G2E** — Government to Employee | Leave, salary, holiday balance, HR training | iBAS++ salary, PMIS, online leave |

| Model | Between | Everyday example in Bangladesh |
|---|---|---|
| **G2C** | Government → **Citizen** | NID services, online birth registration, passport application, **MyGov**, e-filing of taxes |
| **G2B** | Government ↔ **Business** | trade licences, **e-GP** (electronic government procurement), VAT/tax online, import-export permits |
| **G2G** | Government ↔ **Government** | file sharing between ministries, **e-Nothi (e-file)**, inter-agency databases |
| **G2E** | Government → **Employee** | payroll, HR, training portals, **iBAS++** |

**Terms and milestones that get asked.** **Digital Bangladesh** was declared in **2009** with
the **Vision 2021** target; the current successor programme is **Smart Bangladesh 2041**,
built on four pillars — **Smart Citizen, Smart Government, Smart Economy and Smart Society**.
The delivery points at village level are the **Union Digital Centres (UDC)**, and the
coordinating agencies are the **a2i programme** and the **ICT Division / BCC (Bangladesh
Computer Council)**. Infrastructure to recognise: **Info-Sarkar** (connecting union
parishads), the **National Data Centre at Kaliakoir (Bangabandhu Hi-Tech City)** and its
**Tier IV** facility, plus the submarine cables **SEA-ME-WE-4 (2006, Cox's Bazar)**,
**SEA-ME-WE-5 (2017, Kuakata)** and **SEA-ME-WE-6**, all operated by **BSCCL**.

### Advantages and disadvantages (GfG)
| Advantages | Disadvantages |
|---|---|
| Faster, more efficient and cheaper service | **Unequal internet access** (digital divide: rural vs urban) |
| More **transparency**, less corruption (fewer middlemen) | Limited trustworthy online information |
| Lower operating cost | Possible government bias influencing opinion |
| More **revenue** collection (online tax/VAT) | Cyber security and privacy risks (not from GfG) |
| Better relationship between public and authority | Needs digital literacy and stable power (not from GfG) |

### Digital Bangladesh → Smart Bangladesh
- **Digital Bangladesh** (announced **2008**, target **2021**) had four pillars: **human resource development, connecting citizens, digital government, ICT in business** (not from GfG; verify).
- **Smart Bangladesh Vision 2041** — four pillars (MCQ): **Smart Citizen → Smart Government → Smart Economy → Smart Society** (web source; not from GfG).

| Pillar | Main idea |
|---|---|
| **Smart Citizen** | Universal high-speed internet + smartphone, digital literacy, skills |
| **Smart Government** | All public services digital and paperless; transparent, accountable (e-governance, blockchain) |
| **Smart Economy** | Cashless, tech-driven businesses, startups, innovation |
| **Smart Society** | Inclusive, sustainable, connected society |

#### How e-government implements the Digital Bangladesh vision (written)
1. **One-stop online services** through the **National Portal (bangladesh.gov.bd)** — 50,000+ office websites.
2. **Union Digital Centres (UDC)** — 8,000+ centres bring services to villages (birth registration, land records, e-commerce, MFS).
3. **Digital identity:** NID database used for SIM registration, banking KYC, passport.
4. **Digital payment:** MFS (**bKash, Nagad, Rocket**), e-challan, online tax/VAT.
5. **Paperless office:** **e-Nothi / D-Nothi** (e-file), e-GP procurement.
6. **Service innovation & capacity building** by a2i; Digital Services Accelerator.
(Bank answer; not from GfG; numbers verify.)

#### Factors needed to implement Digital Bangladesh (written)
- **Infrastructure:** nationwide broadband/fibre (Info-Sarker), 4G/5G, reliable electricity, **data centre** (national Tier IV DC).
- **Affordability:** cheap internet and devices.
- **Human resource:** **digital literacy**, ICT education, skilled government staff.
- **Legal framework:** ICT Act, Digital/Cyber Security Act, data protection, e-signature law (CCA).
- **Security:** CIRT (BGD e-GOV CIRT), secure systems.
- **Content and services:** Bangla content, citizen-centric services.
- **Political will, funding, public–private partnership, change management.**

### Government entities and their e-government initiatives (bank answers; verify)
| Entity | Initiative |
|---|---|
| **a2i** (Aspire to Innovate, ICT Division + Cabinet Division, UNDP support) | Union Digital Centres, National Portal, e-Nothi, 333 helpline, ekShop |
| **Election Commission (NID Wing)** | National ID, online NID services |
| **Dept. of Immigration & Passports** | **e-Passport**, MRP |
| **NBR** | e-TIN, online income tax return, online VAT |
| **CPTU / BPPA** (Central Procurement Technical Unit) | **e-GP portal — www.eprocure.gov.bd** (MCQ: government procurement website) |
| **Bangladesh Bank** | BACH, RTGS, NPSB, online CIB |
| **Land Ministry** | e-Mutation (e-Namjari), online land tax |
| **Bangladesh Railway** | Online ticketing |

#### BPSC (Bangladesh Public Service Commission) initiatives (written)
- **Online application** for BCS and non-cadre posts (teletalk portal **bpsc.teletalk.com.bd**), **online fee payment via mobile**, **online admit card download**, **SMS notification**, **results published online**, **online merit list / recommendation**, OMR-based MCQ evaluation, digital record management (bank answer; verify).

#### Health and education sector initiatives (written)
| Health | Education |
|---|---|
| **Shastho Batayon 16263** health hotline | **Online admission** (school/college/university — e.g. xiclassadmission) |
| **Surokkha** app/website (COVID-19 vaccine registration) | **e-Book** (NCTB textbooks online) |
| **Telemedicine** at Upazila hospitals, Community clinics' e-health | **Muktopaath** (online learning platform) |
| **DHIS2** health information system | **Shikkhok Batayon** (teachers' portal), **Konnect** |
| Online doctor appointment, e-prescription | Online classes on Sangsad TV / "Ghore Boshe Shikhi" (COVID era) |
| Hospital automation | Online results (education board), online stipends via MFS |

### BREB and the Fourth Industrial Revolution (written — 5 initiatives)
- **Bangladesh Rural Electrification Board** examples:
  1. **Prepaid / smart meters** (pay before use, remote reading).
  2. **Online and mobile bill payment** (bKash, Nagad, Rocket, bank apps).
  3. **Online new-connection application** and tracking.
  4. **Mobile app / call centre** for complaints and outage information.
  5. **SCADA and automation** of substations; **GIS mapping** of the network.
  6. Digital billing (e-bill via SMS), **solar/net metering** programmes.
(bank answer; not from GfG)

### Other Bangladesh ICT facts (bank answers; verify)
| Question | Answer |
|---|---|
| **Bangladesh Computer Council (BCC) established** | **1990** — Act No. IX of 1990 (started in 1983 as National Computer Board) |
| **ICT Division / ICT office started** | ICT Division started activity on **4 December 2011**; became a division of the Ministry of Posts, Telecommunications and IT in **2014** |
| **First live video sharing app of Bangladesh** | **Bioscope** (Grameenphone, 2016) |
| **Pipilika (www.pipilika.com)** | First **Bangla search engine** (2013, SUST + GigaTech); MCQ answer wording = "a Bangladeshi browser / search engine" |
| **Government procurement website** | **www.eprocure.gov.bd** (e-GP) |
| National helpline | **333** (government information), **999** (emergency) |
| National Portal | bangladesh.gov.bd |
| First satellite | **Bangabandhu Satellite-1**, launched **12 May 2018** |
| Digital Bangladesh Day | **12 December** |

### Common exam traps & quick MCQ facts
- E-governance = ICT for government services (GfG). Types: **G2C, G2B, G2G, G2E**.
- e-tender / e-procurement = **G2B**; NID, passport = **G2C**; e-file between ministries = **G2G**; salary/leave = **G2E**.
- Smart Bangladesh pillars: **Smart Citizen, Smart Government, Smart Economy, Smart Society** (target **2041**).
- Digital Bangladesh target year **2021**; Smart Bangladesh **2041**.
- **e-GP = eprocure.gov.bd** (CPTU).
- **Pipilika** = Bangla search engine (not a browser in reality).
- **BCC = 1990**; **Bioscope** = first live video sharing app.
- **a2i** runs Union Digital Centres and the National Portal.
- Main disadvantage of e-government = **digital divide** (unequal internet access).

### How to answer the previous questions
- **What is Smart Bangladesh:** vision 2041 with 4 pillars — smart citizen, government, economy, society (+ one line each).
- **What is Pipilika:** Bangla search engine (MCQ option may say "Bangladeshi browser/search engine").
- **Government procurement website:** www.eprocure.gov.bd (e-GP by CPTU).
- **BCC establishment year:** 1990. **ICT office start:** ICT Division, 4 Dec 2011.
- **First live video sharing app:** Bioscope.
- **BREB 5 initiatives:** prepaid/smart meter, mobile bill pay, online connection, app/call centre, SCADA/GIS.
- **What is e-government, how via Digital Bangladesh:** GfG definition + 4 types table + the 6-point implementation list.
- **Factors to implement Digital Bangladesh:** infrastructure, affordability, literacy, legal, security, content, will/funding.
- **Entities with e-government initiatives + BPSC:** entity table + BPSC online application/admit/result list.
- **Health and education initiatives:** the two-column table.

*Source (GfG): E-Governance — https://www.geeksforgeeks.org/computer-networks/e-governance/. Smart Bangladesh pillars from web results (https://dig.watch/resource/smart-bangladesh ; https://digitalmahbub.com/smart-bangladesh/). All other Bangladesh-specific facts (Digital Bangladesh pillars, BCC year, ICT Division date, a2i, e-GP, BREB, BPSC, health/education services, Bioscope, Pipilika, helplines, satellite) are not from GfG; they come from the question bank's answers and should be checked.*

**Previous MCQ questions:**
- **What is Smart Bangladesh?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 29 (ET: BUET)]*
- **What is pipilika form www.pipilika.com?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*
- **Which one is government base procurement website in Bangladesh?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*

**Previous Written questions:**
- **BCC establishment year.** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 238]]*
- **ICT কার্যালয় কবে শুরু?** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 238]]*
- **১৪. বাংলাদেশের প্রথম ভিডিও লাইভ শেয়ারিং অ্যাপস কোনটি?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 942 (ET: N/A)]*
- **বর্তমান যুগ চতুর্থ শিল্প বিপ্লবের যুগ। BREB ও সেই যুগের সাথে তালমিলিয়ে চলছে, মানুষের দ্বারপ্রান্তে বিদ্যুৎ সেবা পৌছে দেওয়ার জন্য। BREB এর এমন ৫টি পরিকল্পনা বা উদ্যোগ লিখুন।** *[BREB Junior Assistant Manager (ICT) 2021 compact it 949 (ET: N/A)]*
- **a) What is E-Government? How can E-Government be implemented through the vision of Digital Bangladesh?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1031 (ET: N/A)]*
- **b) List some factors that are needed to implement Digital Bangladesh.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1031 (ET: N/A)]*
- **c) Mention some government entities that have taken E-Government initiatives. What initiatives are taken by the Bangladesh Public Service Commission?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1031 (ET: N/A)]*
- **d) State the E-Government initiatives taken in health and education sectors of Bangladesh?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1031 (ET: N/A)]*

## 4th Industrial Revolution, AI, IoT, RFID, AR/VR, Quantum & Web 3.0 (3, 8)

### Fourth Industrial Revolution (IR 4.0)
- **Simple idea:** IR 4.0 is the time when machines, data and people are all **connected and smart**. Factories, banks, hospitals and homes use computers that can sense, talk and decide.
- **Technical term:** Industry 4.0 = integration of **cyber-physical systems (CPS)**, IoT, cloud, big data and AI across the whole production and service chain. Machines talk to machines (**M2M communication**). (not from GfG — GfG has no IR 4.0 page; academic sources)
- **Who named it:** the term "Industrie 4.0" came from a **German** government/industry working group in **2011** (Henning Kagermann). Klaus Schwab (World Economic Forum) popularised "Fourth Industrial Revolution" in 2016. (not from GfG)

#### The four industrial revolutions
| Revolution | Around | Key power / idea | Example |
|---|---|---|---|
| 1st (IR 1.0) | 1784 | **Water and steam power**, mechanisation | Steam engine, textile mills |
| 2nd (IR 2.0) | 1870s | **Electricity**, mass production, assembly line | Ford car line |
| 3rd (IR 3.0) | 1970 | **Computers, electronics, IT**, automation | PLC, PCs, internet |
| 4th (IR 4.0) | 2011 → now | **Cyber-physical systems**, IoT, AI, cloud | Smart factory, self-driving car |
(not from GfG)

- **IR 4.0 components (written):** **AI/ML, IoT, big data/analytics, cloud computing, robotics/automation, 3D printing, blockchain, 5G, AR/VR, cyber security.** (Component list is the bank answer + GfG trends page; a definition line is the writer's.) Other names often added: **digital twin**, edge computing, nanotechnology, biotechnology.
- **Four lines on IR 4.0:** it joins the physical, digital and biological worlds; machines talk to each other and to people; work becomes smart and automated; jobs change, skills like coding and data become key.
- **Benefits:** higher productivity, safer work (robots do dangerous jobs), more competition, new products and services.
- **Challenges:** job loss for routine work, skill gap, cyber attacks, privacy, high investment, digital divide.
- **Bangladesh context:** Digital/Smart Bangladesh plans list IR 4.0 skills (AI, IoT, robotics, blockchain) as national priority. (not from GfG)

### AI and automation in banking (written)
- **Artificial Intelligence (AI):** making machines do tasks that need human intelligence — learning, reasoning, understanding language, recognising images. **Automation:** a machine or software does a repeated task without a human (e.g., RPA bots).
- **Impact (positive):**
  1. **Chatbots / virtual assistants** answer customers 24/7.
  2. **Fraud detection** — AI flags unusual card or mobile-banking transactions in real time.
  3. **Credit scoring** — ML predicts loan default risk from data.
  4. Faster **loan processing** and **e-KYC** (face match with NID).
  5. **Personalised** offers, lower operating cost, fewer human errors.
- **Impact (negative / risks):** routine jobs (data entry, teller, call centre) shrink; AI bias; cyber risk; privacy of customer data; dependence on vendors.
- **Strategies for banks (balance tech and jobs):** train/re-skill staff (data, digital, customer advisory); invest in secure data systems; start with small AI pilots; move people from routine work to sales, advisory and risk roles; follow Bangladesh Bank rules; protect customer data; keep a human in the loop for big decisions. (bank answer summary, not from GfG)

### Internet of Things (IoT)
- **Definition (GfG):** IoT = physical objects embedded with **sensors, software and communication technologies** that connect to the internet and **exchange data automatically without direct human involvement**.
- **Analogy:** a smart AC that reads room temperature and turns itself off, then sends a message to your phone.

#### Components of an IoT system
| Component | Job |
|---|---|
| IoT devices | Physical objects that sense or act |
| **Sensors** | Collect data (temperature, light, gas, motion) |
| **Actuators** | Turn a digital signal into a physical action (switch, motor) |
| Embedded processor | Microcontroller that runs the device |
| Connectivity module | Wi-Fi, Bluetooth, cellular, LPWAN |
| **IoT gateway** | Collects data and sends it securely |
| Cloud / edge computing | Stores and analyses data |
| User app / dashboard | Monitor and control |

#### How IoT works (steps)
1. **Data collection** — sensors read the environment.
2. **Data transmission** — data goes to a gateway or cloud.
3. **Processing & triggers** — software analyses data and checks conditions.
4. **Actuation** — an actuator acts (open valve, switch light).
5. **Device communication** — devices exchange data using protocols.

#### 4-layer IoT architecture
| Layer | What it does |
|---|---|
| 1. Perception (sensing) | Sensors, actuators, **RFID / NFC** identify objects |
| 2. Network / transport | Wired or wireless transfer to gateway/cloud |
| 3. Processing / middleware | Filter, analyse, manage devices, authentication |
| 4. Application | Apps for smart home, health, city, farm |

- **Sensors list (GfG):** temperature, image, gyroscope, obstacle, RF, infrared, gas (MQ-02/MQ-05), LDR (light), ultrasonic distance.
- **Protocols:** **MQTT** (lightweight publish/subscribe), **CoAP** (web-like for small devices), HTTP; TCP/UDP; **IPv6** and **6LoWPAN** (IPv6 on low-power wireless).
- **Enabling tech:** RFID/NFC, embedded systems, wireless sensor networks, cloud + big data, edge/fog computing.
- **Uses:** smart home, smart city (traffic, waste), healthcare wearables, Industrial IoT (predictive maintenance), agriculture (soil sensors), logistics (fleet tracking).
- **Advantages:** automation, real-time monitoring, saves energy/resources, data-driven decisions, lower maintenance cost.
- **Disadvantages:** security holes grow with device count, privacy, depends on internet/cloud, vendor interoperability problems, hard to update many devices.

### RFID (written)
- **Full form:** **Radio Frequency Identification**.
- **Definition (GfG):** wireless communication that uses **electromagnetic or electrostatic coupling** in the radio-frequency part of the spectrum to **uniquely identify an object or person**. Tags can be read **from several metres away without line of sight**. It is an **AIDC** (Automatic Identification and Data Capture) technology.

#### Parts of an RFID system
| Part | Other name | Job |
|---|---|---|
| **RFID tag** | **Transponder** | Microchip + antenna; stores the ID |
| **RFID reader** | **Interrogator** / transceiver | Sends radio waves, receives the reply |
| Antenna | Scanning antenna | Converts power into radio waves and back |
| Back-end database / software | — | Looks up what the ID means (not from GfG wording) |

#### Working principle (step by step)
```
 [Reader + antenna] ---- radio wave (energy + query) ----> [Tag: chip + antenna]
        ^                                                        |
        |<------ modulated wave carrying tag ID -----------------+
        |
   converts wave to digital data --> back-end database --> action (charge toll / update stock)
```
1. The reader's antenna sends radio waves.
2. A **passive tag** "harvests" energy from these waves and powers its chip.
3. The tag **modulates** the wave to send its stored ID back.
4. The reader receives the modulated wave and turns it into **digital data**.
5. Software matches the ID in the database and takes action.

#### Types of RFID
| By power | Battery? | Range | Cost |
|---|---|---|---|
| **Passive** | No — powered by reader | Short (few metres) | Cheap, long life |
| **Active** | Yes, own battery | Long (up to hundreds of metres) | Costly, battery dies |
| **Semi-passive** | Small battery for chip | Middle | Middle |

| By frequency | Frequency | Range | Use |
|---|---|---|---|
| LF | 125–134 kHz | ~10 cm | Animal tracking, access control |
| HF | **13.56 MHz** | ~1 m | Passports, smart cards, credit cards |
| UHF | 860–960 MHz | ~12 m | Pallets, inventory |
| Microwave | 2.45 GHz | UHF-like | Special uses |

- **Standards:** ISO 14443 (13.56 MHz, ~10 cm, 100 kbps), ISO 15693 (13.56 MHz, up to 1 m).
- **Supply chain use:** every carton has a UHF tag; readers at warehouse doors record goods in/out automatically → real-time stock, fewer errors.
- **Toll collection use:** an RFID tag on the windshield is read as the car passes the toll gate; the system charges the linked account and opens the barrier — **no stopping**. (use case from bank answer)
- **Advantages:** automation, accuracy, real-time data, more durable than barcode, **no line of sight**, reads hundreds of tags quickly, more storage.
- **Disadvantages:** costlier than barcode, interference from **metal and liquids**, foil can block it, privacy/tracking concerns, can be intercepted, standard mismatch.

| RFID vs Barcode | RFID | Barcode |
|---|---|---|
| Line of sight | Not needed | Needed |
| Read many at once | Yes | One at a time |
| Data | Can be rewritten, more data | Fixed, little data |
| Cost | Higher | Very low |

### Virtual Reality (VR) and Augmented Reality (AR)
- **VR (GfG):** creates a **fully immersive digital environment** that simulates a real or imaginary world; you feel present inside it. Needs a **headset** (Oculus Rift S, PlayStation VR, HTC Vive, Google Cardboard).
- **AR (GfG):** **overlays digital information onto the real world**; your real view is enhanced, not replaced. Works on **smartphones/tablets** (Pokémon GO, Google Maps AR, IKEA app) or smart glasses.
- **Mixed Reality (MR):** digital objects are placed in the real world and can interact with it (HoloLens). (not from GfG)

| Point | VR | AR |
|---|---|---|
| Idea | Fully **virtual** world | **Digital layer on real** world |
| Image type | **Three-dimensional (3D), computer-generated** (MCQ) | Overlay of images/data |
| Real world | User is **cut off** | User still **sees** it |
| Device | VR headset | Phone, tablet, smart glasses |
| Hardware need | Powerful | Relatively simple |
| Example | VR games, flight/medical training | Pokémon GO, IKEA app |
- MCQ: **AR = Augmented Reality**. VR image = 3D.
- **How AR works:** camera + computer vision + tracking place digital objects in your view.
- **How VR works:** a headset shows a separate image to each eye (stereoscopic 3D); sensors track head movement and update the view. (not from GfG)
- **Uses:** education, training (pilots, surgeons), gaming, real-estate tours, shopping, tourism.

### Quantum computing
- **Definition:** a computer that uses rules of **quantum mechanics** to process information. Its unit is the **qubit**.
- **Qubit:** can be **0, 1 or both at once (superposition)**. Written as |ψ⟩ = α|0⟩ + β|1⟩, where α and β are probability amplitudes.
- **Superposition:** **4 qubits can hold all 16 combinations at once**; 4 classical bits hold only one value.
- **Entanglement:** two qubits become linked; measuring one instantly fixes the other, whatever the distance.
- Physical qubits: electron spin, photons, trapped ions, superconducting circuits.
- **Famous algorithms:** **Shor's** (factors big numbers fast → can break RSA), **Grover's** (searches unsorted data in √N steps instead of N).

#### Importance / advantages
| Advantage | Meaning |
|---|---|
| Speed | Much faster for some hard problems |
| Parallelism | Many computations at the same time |
| Cryptography | Can break today's encryption and build stronger (quantum-safe) methods |
| Chemistry / medicine | Simulates molecules → drug design, new materials |
| Optimisation | Logistics, finance portfolio problems |

#### Disadvantages
- **Noise & decoherence** — qubits lose state easily → errors.
- **Scalability** — very hard to control many qubits.
- **Error correction** is harder than classical.
- **Few algorithms** exist.
- **High cost**, needs **extreme cooling** and huge power; skilled staff.

| | Classical | Quantum |
|---|---|---|
| Unit | Bit (0/1) | Qubit (0, 1 or both) |
| Superposition | No | Yes |
| Entanglement | No | Yes |
| Processing | Sequential | Many at once |
| Use | General purpose | Cryptography, optimisation, chemistry |
- **Companies:** IBM (IBM Q System One), Google (Bristlecone, "quantum supremacy" claim), Intel, D-Wave (first commercial, quantum annealing), Rigetti, Alibaba, Xanadu (photonic).
- **Molecular-scale computer:** **DNA / molecular computer** (Leonard Adleman, 1994) (bank answer, not from GfG).

### Web 3.0 (written)
- **Web 3.0** = decentralised web built on **blockchain** (Distributed Ledger Technology), **smart contracts** and AI; users **own** their data through wallets/keys; no middlemen. It is also called the **Semantic Web** (machines understand meaning, using RDF/OWL).
- **Answer to "Web 3.0 is related to which technology?" → Blockchain** (also semantic web + AI).

| Point | Web 1.0 | Web 2.0 | Web 3.0 |
|---|---|---|---|
| Period | 1991–2004 | 2004 → | Emerging |
| Access | **Read-only** | **Read-write** | Read-write-**own** |
| Focus | Company | Community | Individual |
| Pages | Static | Dynamic web apps | Intelligent / semantic |
| Example | Britannica Online | Wikipedia, Facebook, YouTube | Semantic web, dApps |
| Tech | HTML, portals | AJAX, JavaScript, HTML5, XML/RSS | Blockchain, AI, RDF/OWL |
| Data control | Not focused | Platforms (mediators) | User, no mediators |
- The term **Web 2.0** was coined by **Darcy DiNucci (1999)** and popularised by **Tim O'Reilly** (2004).

### Disruptive technology (MCQ)
- **Disruptive technology** = a new technology that **replaces** an old way of doing things and changes a whole market (e.g., smartphones replaced cameras/MP3 players). (not from GfG)
- 3D printing, IoT, AI, blockchain and robotics are disruptive; an **executive dashboard** (just a reporting tool) is not.

| Technology | What it is, in one line | The exam detail |
|---|---|---|
| **AI / ML** | machines that learn from data instead of being explicitly programmed | **ML is a subset of AI**, and **deep learning is a subset of ML** |
| **IoT** | everyday objects given sensors and an internet connection | needs **IPv6** because of the sheer number of devices; **RFID** tags identify objects **without line of sight**, unlike a barcode |
| **Big data** | datasets too large or fast for ordinary tools | the **5 Vs — Volume, Velocity, Variety, Veracity, Value** |
| **Cloud** | computing rented as a service over the internet | **IaaS, PaaS, SaaS**; **pay-as-you-go** |
| **Robotics / 3D printing** | automated physical production | 3D printing = **additive manufacturing** |
| **Blockchain / Web 3.0** | a distributed, immutable ledger; a decentralised web | **Web 1.0 read-only → Web 2.0 read-write and social → Web 3.0 decentralised and semantic** |
| **AR / VR** | **AR adds** digital objects to the real world; **VR replaces** the world entirely | AR = phone camera overlay; VR = headset |

**The four industrial revolutions in order**, which is the question behind the name:
**1st — steam and mechanisation (c. 1760)**; **2nd — electricity and mass production (c. 1870)**;
**3rd — electronics, computers and automation (c. 1969)**; **4th — cyber-physical systems:
AI, IoT, big data, robotics (now)**. The defining idea of the 4th is the **fusion of the
physical, digital and biological worlds**, and a **5G** network is what the IoT and automation
side of it depends on, because of its **low latency** and **massive device density**.
Industry 4.0 is a bundle of smart technologies that work together.

### Common exam traps & quick MCQ facts
- **IR 4.0** term born in **Germany, 2011**; 1st IR = steam (1784), 2nd = electricity (1870s), 3rd = computers (1970).
- **RFID = Radio Frequency Identification**; tag = **transponder**, reader = **interrogator**.
- **Passive RFID has no battery** — powered by the reader's waves.
- RFID needs **no line of sight**; barcode does.
- HF RFID / NFC smart cards work at **13.56 MHz**.
- **AR = Augmented Reality** (adds to real world); **VR** = fully virtual, **3D** image.
- **Qubit** = quantum bit; superposition + entanglement are the two key properties.
- **Shor's algorithm** threatens RSA encryption.
- **D-Wave** = first commercially available quantum computer.
- **DNA computer** (Adleman 1994) = molecular-scale computer.
- **Web 3.0 ↔ blockchain / semantic web**; Web 1.0 read-only; Web 2.0 read-write (social).
- **MQTT** = lightweight publish/subscribe IoT protocol; **6LoWPAN** = IPv6 on low-power networks.
- **Actuator** turns a signal into physical action; **sensor** reads the environment.
- Executive dashboard is **not** a disruptive technology.

### How to answer the previous questions
- **"Which one is not disruptive technology?"** → pick the ordinary reporting tool (**executive dashboard**); 3D printing/IoT/robotics are disruptive.
- **"AR refers to which environment?"** → **Augmented Reality** — real world + digital overlay.
- **"What kind of image is created in VR?"** → **three-dimensional (3D), computer-generated** image.
- **"Web 3.0 is related to which technology?"** → **Blockchain** (decentralised, user-owned data; also semantic web/AI). Add the Web 1.0/2.0/3.0 table for marks.
- **"Impact of AI & automation on Bangladesh banking + strategies"** → write positives (chatbot, fraud detection, credit scoring, e-KYC), negatives (routine job loss, bias, cyber risk), then strategies (re-skilling, redeploy staff, pilots, data security, Bangladesh Bank rules, human-in-the-loop).
- **"What is IR 4.0? Write its components"** → definition (cyber-physical, connected smart systems) + the four-revolutions table + component list (AI, IoT, big data, cloud, robotics, 3D printing, blockchain, 5G, AR/VR, cyber security).
- **"What is the 4th industrial revolution? Write 4 lines"** → use the "Four lines on IR 4.0" bullet.
- **"Working principle of RFID (supply chain, toll)"** → draw the reader-tag ASCII diagram, write the 5 steps, then one line each for supply chain and toll collection.
- **"What is quantum computing? importance and disadvantages"** → qubit + superposition + entanglement, then the advantages table and disadvantages list.
- **"Name of molecular-scale computer?"** → **DNA computer** (molecular computer).
- **"Explain Virtual Reality"** → definition, how it works (headset, 3D, head tracking), uses, and the VR vs AR table.

*Source (GfG): Introduction to IoT; Introduction to Quantum Computing; Difference Between Web 1.0, Web 2.0 and Web 3.0; Immersive technologies – Augmented Reality; Top 25 New Technology Trends; Introduction of Radio Frequency Identification (RFID); Virtual Reality vs Augmented Reality — https://www.geeksforgeeks.org/computer-networks/introduction-to-internet-of-things-iot-set-1/ ; https://www.geeksforgeeks.org/blogs/introduction-quantum-computing/ ; https://www.geeksforgeeks.org/blogs/web-1-0-web-2-0-and-web-3-0-with-their-difference/ ; https://geeksforgeeks.org/immersive-technologies-augmented-reality ; https://www.geeksforgeeks.org/blogs/top-new-technology-trends/ ; https://www.geeksforgeeks.org/computer-networks/introduction-of-radio-frequency-identification-rfid/ ; https://www.geeksforgeeks.org/python/virtual-reality-vs-augmented-reality-whats-the-difference/. GfG has no direct page on the 4th Industrial Revolution (search returned unrelated results); the IR 4.0 history/lines, AI-in-banking points, DNA computer, MR, VR working and disruptive-technology answer are not from GfG.*

**Previous MCQ questions:**
- **Which one is not an example of disruptive technology?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*
- **AR refers to which of the following environment—** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*
- **What kind of image is created in virtual reality?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*

**Previous Written questions:**
- **Web 3.0 কোন প্রযুক্তির সঙ্গে সম্পর্কিত?** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 239]]*
- **Discuss the impact of Artificial Intelligence and Automation on the banking sector of Bangladesh. What strategies should financial institutions adopt to balance technological advancement and employment?** [SO IT 25-07-2026]
- **(ক) IR 4.0 বলতে কি বুঝায়? IR 4.0 এর গুরুত্বপূর্ণ উপাদানগুলো লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 766 (ET: N/A)]*
- **৯. চতুর্থ শিল্প বিপ্লব কি? ইহার সম্পর্কে ৪ লাইন লিখুন।** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 943 (ET: N/A)]*
- **RFID has huge applications in business, especially in supply chain management and toll collection system. Show the basic working principle of RFID in brief.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 987-988 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **কোয়ান্টাম কম্পিউটিং কি? এর গুরুত্ব এবং অসুবিধাগুলো কি কি? সংক্ষেপে আলোচনা করুন।** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **What is the name of molecular scale computer?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*
- **Virtual Reality বলতে কি বুঝায় ব্যাখ্যা করুন।** *[DMLC Assistant Teacher (ICT) 2021 compact it 826 (ET: N/A)]*

## Application Software & Productivity Tools (Word, Excel, DTP, Graphics) (1, 7)

### What is application software?
- **Simple idea:** software that helps **you (the user)** do a job — write a letter, calculate salary, design a poster. The OS runs the machine; application software runs **your task**.
- **GfG definition:** application software is designed to help users perform **specific tasks** such as creating documents, browsing the web, communication and design.
- **Types by purpose (GfG):** word processors, spreadsheets, presentation tools, web browsers, educational, graphics, simulation software.
- **General-purpose vs customised (GfG):**
  - **General purpose** — many users, many tasks: MS Word, Excel, PowerPoint.
  - **Customised (tailor-made)** — built for one organisation's task: railway/airline reservation, invoice management, a bank's core banking software.
- **By licence:** freeware, shareware, open source (e.g., LibreOffice, GIMP), proprietary/closed source (MS Office, Photoshop).

### Common application software
| Type | What it does | Examples |
|---|---|---|
| Word processor | Type, edit, format text documents | MS Word, Google Docs, LibreOffice Writer |
| Spreadsheet | Rows/columns of numbers, formulas, charts | **MS Excel**, Google Sheets, LibreOffice Calc, OpenOffice Calc |
| Presentation | Slide shows | PowerPoint, Google Slides, Impress |
| Database | Store and query records | MS Access, MySQL |
| Accounting | Ledgers, vouchers, payroll | Tally, QuickBooks; for simple calculation a **spreadsheet** (MCQ/written: use a **spreadsheet** for calculations/accounts) |
| DTP | Page layout for print | Adobe PageMaker/InDesign, MS Publisher, QuarkXPress |
| Graphics | Draw/edit pictures | **Adobe Photoshop, Illustrator, CorelDRAW, GIMP**, Inkscape |
| Communication | Chat, mail, meetings | Outlook, Zoom, Teams, Slack |
| Business | ERP, CRM | SAP, Salesforce, Dynamics 365 |

- **Advantages (GfG):** made for specific needs, more productivity through automation, regular security updates. **Disadvantages:** licence cost, cyber risks in cloud apps, needs maintenance.

### Spreadsheet basics
- A **spreadsheet** is an electronic **ledger sheet** of rows and columns used for calculation, analysis and charts.
- A **worksheet** is a **grid of rows and columns**; the box where a row meets a column is a **cell** (written: "the many-boxed table in a spreadsheet is called a **worksheet**"). Bangla term: ঘরবিশিষ্ট ছক = worksheet; each box = cell.
- A **workbook** = one Excel file holding one or more worksheets.
- Excel worksheet has **1,048,576 rows** and **16,384 columns (A to XFD)** → over **17 billion cells**. Cell address = column + row (B3). **Formula bar** shows the cell content; **Name box** shows the address; **sheet tabs** switch sheets.

```
        A        B        C        D
   +--------+--------+--------+--------+
 1 | Name   | Basic  | Bonus  | Total  |   <- row 1
   +--------+--------+--------+--------+
 2 | Rahim  | 20000  | 5000   |=B2+C2  |   <- cell D2
   +--------+--------+--------+--------+
     column A
```

#### Common functions (GfG table)
| Function | Purpose | Example |
|---|---|---|
| `SUM` | Add numbers | `=SUM(A1:A10)` |
| `AVERAGE` | Mean | `=AVERAGE(D2:D7)` |
| `COUNT` | Count numeric cells | `=COUNT(B1:B10)` |
| `MAX` / `MIN` | Largest / smallest | `=MAX(C1:C10)` |
| `TODAY` | Current date | `=TODAY()` |
| `SQRT` | Square root | `=SQRT(E1)` |
| `CONCATENATE` | Join text | `=CONCATENATE(A1," ",B1)` |
- Every formula **starts with `=`**.
- Worked example (GfG): D2..D7 = 2,3,4,5,6,7 → `=AVERAGE(D2:D7)` = 27/6 = **4.5**.

#### IF function
- **Syntax:** `=IF(condition, value_if_true, value_if_false)`.
- Operators allowed in the condition: `<  >  <=  >=  =  <>` (`<>` means not equal).
- Simple (GfG): `=IF(A1>10,"Greater than 10","10 or less")`.
- **Pass/Fail:** `=IF(B2>=35,"Pass","Fail")` — drag the **fill handle** to copy down.
- **Written question (take A1, B1, C1 and put the result in D1).** The exact rule is not given, so state your rule. Here the rule is chosen by the writer, **not from GfG:**
  - Bigger of A1+B1 and C1: `=IF(A1+B1>C1, A1+B1, C1)` in D1.
  - Largest of three: `=IF(AND(A1>=B1,A1>=C1),A1,IF(B1>=C1,B1,C1))`.
  - Pass only if all three ≥ 33: `=IF(AND(A1>=33,B1>=33,C1>=33),"Pass","Fail")`.
  - Worked check: A1=40, B1=25, C1=50 → A1+B1 = 65 > 50 → D1 shows **65**; largest-of-three formula → **50**; pass formula → B1 < 33 → **Fail**.
- `AND`/`OR` inside IF: `=IF(AND(A2>90,B2>90),"A1 Grade","Fail")`; `=IF(OR(A2>90,B2>90),"Pass","Fail")`.
- `NOT`: `=IF(NOT(A1="Red"),"Selected","Rejected")`.
- Nested IF: `=IF(B2>=60,"1st",IF(B2>=30,"2nd",IF(B2>=10,"3rd","Fail")))` → B2 = 45 gives **2nd**.
- Text search: `=IF(ISNUMBER(SEARCH("approved",A2)),"Yes","No")`.

### Macro
- **Macro** = recorded steps to repeat a task; used in Word/Excel for **automation and time saving** (fill-in-the-blank answer). Recorded with *View/Developer → Record Macro*; stored in **VBA** (Visual Basic for Applications); Excel macro-enabled file = **.xlsm**, Word = **.docm**. (not from GfG)
- **Run command to open Word:** press `Win+R`, type `winword`, press Enter (not from GfG). Others: `excel`, `powerpnt`, `msaccess`, `notepad`, `calc`, `mspaint`. (not from GfG)

### Desktop publishing (DTP)
- **Definition (GfG):** DTP software creates electronic documents — letters, reports, books, brochures, articles — using **page layout** tools on a personal computer.
- DTP software lays out **text, graphics, headlines and photos** on pages for print or screen. MCQ: "laying out a document with text, graphics, headlines and photographs" = **Desktop Publishing**.
- **Two types of pages (GfG):**
  - **Virtual pages (WYSIWYG)** — screen shows how the printed page will look; for print.
  - **Electronic pages** — manuals, websites, presentations, eBooks; shared digitally.
- **Functions:** page formatting, page numbering, inserting illustrations, text in columns/rows, header and footer, index and tables.
- **Products:** Adobe PageMaker, Adobe InDesign, MS Publisher, QuarkXPress, Scribus (free).
- **Advantages:** more productivity, lower production cost, better look, more creativity, faster printing, easy import, frame-based layout.
- **Disadvantages:** costly software, needs skill, complex projects may need professionals, limited scalability.

| Word processor vs DTP | Word processor | DTP |
|---|---|---|
| Main job | Writing and editing text | Arranging text + images on pages |
| Layout control | Basic | Precise (frames, columns, master pages) |
| Example | MS Word | InDesign, PageMaker, Publisher |

### Graphics software (written: four names)
- **Definition (GfG):** programs that **create and modify digital images**, from simple drawing to 3D models and animation.
- **Types (GfG):**
  1. **Raster (bitmap)** — image made of **pixels**; best for photos. Photoshop, **GIMP** (free Photoshop alternative), Corel Painter.
  2. **Vector** — image made of **lines/shapes (math)**; best for logos. **Illustrator, CorelDRAW, Inkscape**.
  3. **3D modelling** — Autodesk **Maya, 3ds Max**, Cinema 4D, Blender.
  4. **Animation** — Adobe After Effects, Apple Motion.
  5. Video editing — Adobe **Premiere Pro**, Final Cut Pro.
- **Vector** images do not lose quality when scaled; **raster** do (they become pixelated).

| Raster vs Vector | Raster | Vector |
|---|---|---|
| Made of | Pixels | Paths, curves (maths) |
| Scaling | Loses quality | No quality loss |
| File types | JPG, PNG, GIF, BMP | SVG, AI, EPS, CDR |
| Software | Photoshop, GIMP | Illustrator, CorelDRAW, Inkscape |
| Best for | Photos | Logos, icons |
(file-type row not from GfG)
- **Uses:** logos, web layout, illustrations, photo editing, marketing material.
- **Advantages:** many tools, multi-format export. **Disadvantages:** costly, big memory and hardware need, steep learning curve.

### Bangla email software (written)
- Emails in Bangla are typed with a Bangla keyboard/font such as **Bijoy** or **Avro** (Avro Keyboard) inside any email client/webmail (not from GfG). Avro is free (phonetic typing, by OmicronLab); Bijoy is the older standard. Unicode Bangla fonts (e.g., SolaimanLipi, Nikosh) make the mail readable on any device. (not from GfG)

### LOGO (written)
- **LOGO** is a **programming language** (educational, **turtle graphics**) used to teach children programming; designed in **1967** by Seymour Papert, Wally Feurzeig and others. Commands like `FORWARD 50`, `RIGHT 90` move a "turtle" that draws on the screen. (not from GfG)

### Answers to the DPDC fill-in-the-blank set
| Blank | Answer |
|---|---|
| (i) Run command to open MS Word | `Win+R` → **winword** → Enter |
| (ii) Macro is used in Word/Excel for | **automation / saving time on repeated tasks** |
| (iii) Each box of a spreadsheet is called | **cell** |
| (iv) Main folder of a storage device | **root directory** (e.g., `C:\`) |
| (v) List of a database's data files | **data dictionary** (system catalog) |
(not from GfG)

| Tool | What it is for | Examples | File types |
|---|---|---|---|
| **Word processor** | typing, formatting and printing **documents** | MS Word, Google Docs, LibreOffice Writer | `.docx`, `.odt`, `.pdf` |
| **Spreadsheet** | **rows, columns, formulas and charts** — calculation and analysis | MS Excel, Google Sheets | `.xlsx`, `.csv` |
| **Presentation** | **slides** for an audience | MS PowerPoint, Google Slides | `.pptx` |
| **DTP (Desktop Publishing)** | **page layout** for print — books, newspapers, posters | Adobe InDesign, PageMaker, Scribus | `.indd`, `.pdf` |
| **Graphics** | creating and editing images | **raster**: Photoshop, GIMP · **vector**: Illustrator, CorelDRAW, Inkscape | `.jpg`, `.png` · `.svg`, `.ai` |
| **DBMS** | storing and querying structured data | MS Access, MySQL | `.accdb`, `.sql` |

**The distinction that is actually examined is raster versus vector.** A **raster (bitmap)**
image is a **grid of pixels**, so **enlarging it makes it blurry** — JPEG, PNG, GIF, BMP, and
it is what photographs must be. A **vector** image is stored as **mathematical shapes**, so it
**scales to any size with no loss of quality** — SVG, AI, EPS, and it is what a logo should
be. The other pair worth keeping straight: **a word processor is for flowing text, while DTP
is for precise page layout**, which is why newspapers are made in DTP software.
Pick the right tool: text (Word), numbers (Excel), slides (PowerPoint), page layout (DTP), pictures (graphics).

### Common exam traps & quick MCQ facts
- Accounting / calculation work → **spreadsheet** (Excel); Tally is a dedicated accounting package.
- Grid of cells = **worksheet**; one box = **cell**; one file = **workbook**.
- Excel 2007+ limits: **1,048,576 rows × 16,384 columns (XFD)**.
- Excel formula always begins with **=**.
- `<>` means "not equal" in Excel.
- **DTP** = layout of text + graphics + headlines + photos.
- **WYSIWYG** = What You See Is What You Get.
- Photoshop = **raster**; Illustrator/CorelDRAW = **vector**.
- **GIMP** = free Photoshop alternative; **Inkscape** = free vector editor.
- Macro language in MS Office = **VBA**.
- **LOGO** = educational language with turtle graphics.
- Bangla typing software = **Avro**, **Bijoy**.
- Run command for Word = **winword**, PowerPoint = **powerpnt**.

### How to answer the previous questions
- **"Laying out a document with text, graphics, headlines and photographs"** → **Desktop Publishing (DTP)**.
- **"Which software is used for accounting work on a computer?"** → **spreadsheet software** (MS Excel); dedicated packages like Tally also exist.
- **"Name of the many-celled table in a spreadsheet?"** → **worksheet** (each box is a cell).
- **"What type of program is LOGO?"** → educational **programming language** (turtle graphics).
- **"Write the IF function to take A1, B1, C1 and put the result in D1"** → state the rule, then write e.g. `=IF(A1+B1>C1,A1+B1,C1)` or the largest-of-three nested IF; show a numeric check.
- **"Software to send email in Bangla?"** → **Avro Keyboard / Bijoy** (Unicode Bangla) with any email client.
- **"Names of four graphics design software"** → Photoshop, Illustrator, CorelDRAW, GIMP (also Inkscape, InDesign).
- **DPDC fill-in-the-blank** → use the answer table above.

*Source (GfG): Introduction to Excel Spreadsheet; Excel IF function With Examples; Desktop Publishing Software (DTP); What is Graphics Software; Application Software — https://www.geeksforgeeks.org/excel/introduction-to-excel-spreadsheet/ ; https://www.geeksforgeeks.org/excel/excel-if-function-with-examples/ ; https://www.geeksforgeeks.org/desktop-publishing-software-dtp/ ; https://www.geeksforgeeks.org/computer-graphics/what-is-graphics-software/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/what-is-application-software/. The D1 formulas, Win+R method, macro file types, Bangla email software note, LOGO note, DPDC blank answers and raster/vector file types are not from GfG. The DTP page did not name specific DTP products (PageMaker/InDesign/Publisher are from search-result text).*

**Previous MCQ questions:**
- **The process of laying out a document with text, graphics, headlines and photographs is involved in:** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*

**Previous Written questions:**
- **Computer এ হিসাব কার্যক্রম করার জন্য কোন Software টি ব্যবহৃত হয়?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **Spreed sheet program এ অসংখ্য ঘর বিশিষ্ট ছককে কি বলে?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **LOGO কি ধরনের প্রোগ্রাম?** *[DMLC Assistant Teacher (ICT) 2021 compact it 826 (ET: N/A)]*
- **MS-Excell এর IF Function ব্যবহার করে A1, B1, C1 থেকে ডাটা বের করে D1 এর মধ্যে রাখার ফাংশন লিখ।** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 867 (ET: BUET)]*
- **১৫. বাংলায় ই-মেইল করার সফটওয়্যারের নাম কি?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 942 (ET: N/A)]*
- **Graphics Design এর চারটি Software এর নাম লিখ।** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*
- **Fill in the blank: (i) Run command to MS word open করবেন কিভাবে _____? (ii) MS Word, Excel, Spreadsheet Macro ব্যবহার করা হয় _____ সুবিধার জন্য। (iii) Spreadsheet এর একেকটা ঘরকে _____ বলে? (iv) Storage device এর মূল folder এর নাম _____? (v) Database এর data file গুলোর তালিকাকে _____ বলা হয়?** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 975 (ET: BUET)]*

## Hardware Performance, Troubleshooting & Maintenance (5, 2)

### What is computer performance?
- **Simple idea:** performance = **how fast and how well** a computer finishes its work. A faster PC finishes the same program in less time.
- **GfG definition:** computer performance measures how well the computer accomplishes its intended work. It depends on **response time, throughput and execution time**.
  - **Response time** — time from the start to the end of one task (includes OS overhead, I/O waiting, disk/memory access, CPU time).
  - **Throughput** — total work done in a fixed time (e.g., jobs per hour).
  - **CPU execution time** — only the time the CPU spends computing this program (no I/O waiting).

### Factors that affect processing speed (written)
| Factor | Why |
|---|---|
| **Processor (CPU) speed & cores** | More GHz/cores = more instructions per second |
| **RAM size and speed** | Less swapping to disk |
| **Cache** | Fast access to frequent data |
| **Storage type** | SSD is much faster than HDD |
| **Graphics card / GPU** | Graphics and video work |
| **Software and background programs** | Too many startup apps slow the PC |
| **Heat** | Overheating makes CPU slow itself down |
- More factors from GfG: **word size / registers** (registers are much faster than memory), **bus speed and width**, **pipelining**, **multiple cache levels**, **co-processors** (floating point), **I/O devices**, OS and **software optimisation**, virus/malware load.
- **Explanation lines for written:**
  1. **Clock speed** — a 3.5 GHz CPU gives 3.5 billion clock pulses per second; each instruction needs some pulses.
  2. **Number of cores** — 4 cores can run 4 threads at once.
  3. **RAM** — if RAM is small, the OS uses **virtual memory** on the disk (paging), which is very slow.
  4. **Cache (L1, L2, L3)** — keeps frequently used data close to the CPU, cutting memory wait.
  5. **Bus width** — a 64-bit bus moves more data per cycle than a 32-bit bus.
  6. **Storage** — SSD has no moving parts, so boot and file loading are faster than HDD.
  7. **Heat** — CPU **thermal throttling** lowers its clock to protect itself.

#### Performance formulas (GfG)
```
Performance            = 1 / Execution time
PerfA / PerfB          = ExecTimeB / ExecTimeA
CPU clock cycles       = Instruction count x CPI
Execution time         = CPU clock cycles x Clock cycle time
                       = CPU clock cycles / Clock rate
                       = Instruction count x CPI / Clock rate
```
- **CPI** = clock **C**ycles **P**er **I**nstruction. **Clock cycle time** = 1 / clock rate.

#### Worked examples
1. **(GfG)** Machine A runs a program in 100 s, machine B in 125 s. PerfA/PerfB = 125/100 = **1.25** → A is **1.25 times faster**.
2. A program has 2 × 10⁹ instructions, CPI = 2, clock = 4 GHz. Execution time = 2×10⁹ × 2 / 4×10⁹ = **1 second**.
3. Same program; we upgrade the CPU to 5 GHz but CPI becomes 2.5. Time = 2×10⁹ × 2.5 / 5×10⁹ = **1 second** → no gain. Lesson: GHz alone does not decide speed.
(examples 2–3 are the writer's own numbers)

#### How to improve performance
- **Hardware (GfG):** decrease CPI (better hardware), increase clock rate (pipelining, less delay), fewer instructions (better ISA/compiler). Practical: **add RAM**, **replace HDD with SSD**, better cooling.
- **Software:** delete temporary files (`%temp%`, `temp`, `Prefetch`), run **Disk Cleanup**, **defragment/optimise** HDD, disable startup apps, uninstall unused programs and toolbars, update drivers, scan for viruses.

### Laptop overheating (written)
- **Why it matters (GfG):** overheating lowers performance and shortens the life of the device.
- **Causes:** blocked vents, dust, blocked fan, soft surfaces (bed), heavy apps, old thermal paste, high room temperature. Best temperature range ~10–35 °C.
- **Fixes (step by step):**
  1. Use on a **hard flat surface** or cooling pad; keep vents open.
  2. **Clean vents and fan** with compressed air.
  3. Close heavy programs: **Task Manager (Ctrl+Shift+Esc)** → End task.
  4. **Disable startup apps** (Task Manager → Startup tab).
  5. Clear `%temp%`, `temp`, `Prefetch` files; run **Disk Cleanup**; optimise drives.
  6. Use **msconfig** to stop unneeded background services.
  7. Choose a balanced **power plan**; *Adjust for best performance* (turns off visual effects).
  8. Keep drivers/BIOS updated; replace **thermal paste**.
  9. If still hot → hardware fault (fan/heat sink) → **technician**.

### Troubleshooting (MCQ answers)
- **Rule:** always start with the **simplest, cheapest check** (cable, power, settings) before opening the case.

| Situation | First step |
|---|---|
| Faulty monitor | **Check its connections** (cable/power) |
| No beep at start-up | Check the **power supply** |
| Protect hard-drive data | **Regular backup** |
| "Simplifying PC configuration" | Disabling some drivers/unneeded items |
| Environmental recycling | **Toner cartridges** are easiest to recycle |

#### POST and beep codes
- **POST (Power-On Self-Test)** is run by the **BIOS** right after power-on. It checks **CPU registers, RAM, BIOS code, DMA, timer, interrupt controller, keyboard and storage**. If OK → usually **one short beep** → OS boots.
- **No beep at all** → POST did not even start → think **power first** (power cord, outlet, **PSU**), then motherboard/speaker.
- **Beep patterns (Mac example, GfG):** 1 = no RAM, 2 = incompatible RAM, 3 = no good banks, 4 = bad boot ROM image, 5 = processor not usable.

#### General troubleshooting steps (GfG)
1. Find out **when** the problem started.
2. Check for any **recent hardware change**.
3. Remove new hardware to isolate the problem.
4. Disconnect extra disks/USB devices and restart.
5. Try a **known-good power cable / PSU**.
6. Check that all **fans** run if the PC overheats.
7. Read the **manual** for beep codes, LED codes or error messages.

#### Common problems and fixes (GfG "10 tips")
| Problem | Fix |
|---|---|
| Blank screen | Check display cable both ends; laptop: display output key (e.g., Fn+F7) |
| Display glitches | Update graphics driver |
| Program slow/crashing | Update the software (bug/memory-leak fixes) |
| Slow browser | Remove extra extensions/toolbars |
| PC won't power on | Check plug, power button, PSU |
| Keeps restarting | Check updates, update drivers, check overheating |
| Pop-ups / redirected searches | Antivirus, Malwarebytes, reinstall browser |

### Backup basics
- A **backup** is an extra copy of data kept on **another device or cloud**, so data survives disk failure, virus or theft.
- **Types:** **full** (everything), **incremental** (only changes since last backup of any kind), **differential** (changes since last full backup). (not from GfG)
- **3-2-1 rule:** 3 copies, 2 media types, 1 off-site. (not from GfG)
- **Good practices:** antivirus, surge protector/**UPS**, safe shutdown, regular cleaning, RAID for disk redundancy (RAID is not a backup).

### Preventive maintenance
| Task | How often (typical) |
|---|---|
| Dust cleaning inside case | Every 3–6 months |
| Antivirus update/scan | Daily / weekly |
| Disk cleanup, temp files | Monthly |
| Backup | Daily/weekly |
| OS and driver updates | When released |
(not from GfG)
- **Simplifying the PC configuration** = removing unneeded drivers, services, startup programs and devices so fewer things can conflict.
- **Recycling:** **toner/ink cartridges** are refilled and recycled easily; batteries and CRT monitors contain hazardous material (lead, mercury) and need special e-waste handling. (not from GfG)

| Symptom | Check first | Likely cause | Fix |
|---|---|---|---|
| **Slow PC** | startup programs, free disk space, malware | too many background apps, **full or fragmented disk**, virus | disable startup items, clear temp files, run antivirus, **add RAM or move to an SSD** |
| **Overheating, fan loud** | dust in the fans and heatsink, airflow, thermal paste | blocked cooling | clean the dust, improve ventilation, repaste the CPU |
| **Random restarts / blue screen** | RAM, PSU, temperature, drivers | **faulty RAM**, failing power supply, bad driver | reseat/replace the RAM (test with MemTest), update drivers |
| **No display, beep codes** | RAM and graphics card seating | loose module | reseat RAM and GPU — **the beep pattern identifies which one** |
| **Nothing at all on power** | wall socket, cable, **PSU**, CMOS battery | dead PSU, drained CMOS battery (clock resets) | swap the PSU; replace the **CR2032** CMOS battery |
| **Disk noise, files disappearing** | **SMART** status of the drive | **drive failing** | **back up immediately**, then replace |

**The order of work is the method itself:** reproduce the fault, change **one thing at a
time**, and go from **software (free, reversible) to hardware (costly)**. The two upgrades
that give the biggest real speed gain on an old machine are **more RAM** and **replacing an
HDD with an SSD**. Preventive maintenance is the cheaper half: **regular backups (the 3-2-1
rule — 3 copies, 2 media, 1 off-site)**, OS and driver updates, antivirus, disk cleanup, and
a **UPS** to protect against power cuts and surges.
Fix software first, then hardware. Always back up before big changes.

### Common exam traps & quick MCQ facts
- **Performance = 1 / execution time**; lower time = higher performance.
- Execution time = **IC × CPI / clock rate**.
- GHz alone does not decide speed — CPI and instruction count also matter.
- **SSD** faster than HDD (no moving parts).
- Small RAM → more **paging** to disk → slow PC.
- **POST** is done by **BIOS**; one beep = hardware OK.
- **No beep** → check **power supply** first.
- Faulty monitor → first **check cable/connections**.
- Best way to protect data → **regular backup**.
- Easiest to recycle → **toner cartridge**.
- Task Manager shortcut → **Ctrl+Shift+Esc**.
- `msconfig` = System Configuration tool (startup/services).
- RAID protects from disk failure but is **not** a backup.

### How to answer the previous questions
- **"Best way to protect hard-drive data?"** → **take regular backups** (3-2-1 rule).
- **"First step when troubleshooting a faulty monitor?"** → **check the connections** (power and video cable).
- **"No beep at boot — first thing to check?"** → the **power supply** (cord, outlet, PSU).
- **"Easiest component to environmentally recycle?"** → **toner cartridge**.
- **"Simplifying the PC configuration means…"** → disabling/removing unneeded drivers, devices and startup items.
- **"Factors that affect processing speed"** → list CPU clock & cores, RAM, cache, bus width, storage (SSD/HDD), GPU, background software, heat; give one line each and add the execution-time formula with a worked example.
- **"How to solve laptop overheating?"** → causes first, then the 9-step fix list (surface, cleaning, Task Manager, startup apps, temp files, msconfig, power plan, thermal paste, technician).

*Source (GfG): How to Improve Performance of PC/Laptop; How to Keep Your PC Cool; Performance of Computer in Computer Organization; 10 Tips for Troubleshooting Your PC; What is POST — https://www.geeksforgeeks.org/how-to-improve-performance-of-pc-laptop/ ; https://www.geeksforgeeks.org/techtips/10-ways-to-keep-your-pc-cool/ ; https://www.geeksforgeeks.org/computer-organization-architecture/computer-organization-performance-of-computer/ ; https://www.geeksforgeeks.org/10-tips-for-troubleshooting-your-pc/ ; https://www.geeksforgeeks.org/what-is-postpower-on-self-test/. The troubleshooting MCQ answers, backup types, the 3-2-1 rule, maintenance schedule, recycling note and worked examples 2–3 are not from GfG.*

**Previous MCQ questions:**
- **What is the best way to protect your hard drive data?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **Which would you do first when troubleshooting a faulty monitor?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*
- **Most PCs give a single beep on boot up to indicate that the hardware is ok. If you do not get any beep, then what will be the first thing to check?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)]*
- **Which is the easiest component to environmentally recycle?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*
- **Simplifying the PC configuration means ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*

**Previous Written questions:**
- **(d) Mention and discuss some fectors that affect the processing speed a computer.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1024-1025 (ET: N/A)]*
- **How to solve laptop overheating problem?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1034 (ET: BUET)]*

## E-Commerce, E-Business & F-Commerce (0, 7)

### E-commerce
- **Simple idea:** a shop that lives on the internet. You choose, pay and get delivery without going to a market.
- **GfG definition:** e-commerce is the **digital process of buying and selling goods and services over the Internet** using electronic platforms.
- **E-commerce** = buying and selling goods and services **over the internet** using electronic platforms and digital payment.
- **History:** the first secure online sale was in **1994** — a Sting CD sold through **NetMarket** (GfG).
- **Features (GfG):** **product catalogue**, **shopping cart**, **checkout/payment** processing, **shipping/order tracking**, **customer accounts**, marketing & **analytics**, **mobile optimisation**.

#### How an online purchase works (steps)
1. Customer visits the website/app and searches the **catalogue**.
2. Adds items to the **shopping cart**.
3. Checks out: enters address and chooses payment (card, bKash/Nagad, internet banking, **cash on delivery**).
4. The **payment gateway** (e.g., SSLCommerz) sends the request to the bank and returns approval. (gateway name not from GfG)
5. Seller packs the order; a **courier** delivers it; customer tracks it online.
6. After-sales service: returns, refund, reviews.

#### Uses (GfG)
- Online retail, digital products (e-books, software, courses), marketplaces, online auctions, banking and finance, travel booking, **food delivery**, digital advertising.

### Types (models)
| Type | Between | Example |
|---|---|---|
| **B2B** | Business ↔ Business (~80% of transactions) | Supplier to manufacturer; car maker buying parts |
| **B2C** | Business → Consumer | Daraz, Amazon; ATM 24/7 service (GfG example) |
| **C2C** | Consumer ↔ Consumer | OLX, eBay, Bikroy, Quikr |
| **C2B** | Consumer → Business | Freelancers, paid reviewers |
| **B2G / G2B / G2C** | Business/Government/Citizen | e-tender, licences, online tax |
| **Intra-B** | Inside a firm (intranet) | HR, inventory, cash management |
- **B2B details (GfG):** information sharing, negotiation, component ordering, supply-chain and real-time inventory tracking.
- **B2C details (GfG):** online shopping, promotion, surveys, after-sale service, 24/7 call centre.
- **C2C details (GfG):** used-goods sale, rating systems for trust, payment intermediaries (PayPal) hold money until buyer approves.
- **Intra-B (GfG):** inventory, cash and HR management, recruitment, training; staff use **VPN** to reach the intranet from anywhere.
- **Other names:** **M-commerce** (mobile commerce — buying with a phone app), **S-commerce** (social commerce), **F-commerce** (Facebook commerce). (not from GfG)
- **Four e-commerce sites (written; Bangladesh):** Daraz, Chaldal, Rokomari, Pickaboo (also Bikroy, AjkerDeal, Foodpanda, Shajgoj); international: Amazon, eBay, Alibaba, Flipkart. (site names are bank answers, not from GfG.)

### Advantages / disadvantages
| Advantages | Disadvantages |
|---|---|
| 24/7 access, no distance limit | Security threats, fraud, phishing, data breach |
| Lower cost than shops | Cannot touch/inspect product |
| Many payment options | Needs internet |
| Digital records, paperless | Late/wrong delivery, quality issues |
| Global market reach | Identity theft, payment fraud |
| Automated inventory | — |

### Traditional commerce vs e-commerce (GfG)
| Point | Traditional commerce | E-commerce |
|---|---|---|
| Medium | Person to person, no internet | Electronic / internet |
| Interaction | Direct, face to face | Indirect, through a screen |
| Processing | Manual | Automatic |
| Delivery | Immediate | Takes time |
| Availability | Shop hours only | **24/7/365** |
| Inspection | Can touch product | Cannot inspect before buying |
| Reach | Local area | Worldwide |
| Focus | Supply side | Demand side |

### E-commerce vs e-business (written)
| Point | E-commerce | E-business |
|---|---|---|
| Meaning | Online **commercial transactions** (buy/sell + payment) | **All** business work online (buy/sell + procurement, inventory, HR, accounting, production, customer education) |
| Concept | **Narrow — subset** of e-business | **Broad — superset** of e-commerce |
| Network | **Internet (mandatory)** | Internet + intranet + extranet |
| Technology | Mostly a website | Website + **ERP + CRM** + many systems |
| Best fit | **B2C** | **B2B** |
| Processes | External (outward) | Internal + external |
| Parties | Customers | Customers, employees, suppliers, partners |
- One-line memory: **every e-commerce is e-business, but every e-business is not e-commerce.**

### Self-service strategy (written)
- **Self-service strategy to increase market share:** customers search, order, pay and track by themselves 24/7, so the business needs fewer staff, serves more customers, cuts cost and can lower price. (not from GfG)
- **Examples of self-service tools:** online catalogue with search/filter, product reviews, FAQ and chatbot, order-tracking page, self-service returns, saved accounts and one-click re-order, ATMs and internet banking. (not from GfG)
- **Why it increases market share:** lower cost per order → lower price; serves customers in all districts and abroad; data from clicks used for personalised offers; customers feel in control and return. (not from GfG)

### F-commerce (written)
- **F-commerce** = selling through **Facebook** pages/groups/Messenger/Live; **e-commerce** = own website or marketplace app.
| Point | E-commerce | F-commerce |
|---|---|---|
| Platform | Website/app | Facebook pages, groups, Live |
| Order | Cart + checkout | Comment "inbox", Messenger chat |
| Payment | Online gateways | Often cash on delivery, bKash/Nagad |
| Set-up | Costly (site, domain, gateway) | Very cheap, quick |
| Trust | Formal policies, trade licence | Depends on seller reviews |
| Legal control | Registered business, easier to regulate | Many informal, unregistered sellers |
(not from GfG)
- **Social impact of women-run F-commerce:** more **income and independence** for women, work from home (child care + business), **entrepreneurship** and new jobs (delivery, packaging), lower poverty, better family decision power, revival of local crafts (sari, food, handicrafts); risks: fraud complaints, cyber-harassment, weak legal protection, no formal training/finance. (not from GfG)

### Business planning: traditional vs "sense and respond" (written)
| Point | Traditional planning | Sense and respond |
|---|---|---|
| Assumption | Future demand can be **forecast**; market is stable | Market changes fast; **cannot predict** well |
| Approach | "**Make and sell**" — produce in bulk, push to market | "**Sense and respond**" — watch real-time signals, respond quickly |
| Planning cycle | Long (yearly plan) | Short, continuous |
| Data | Past sales, forecasts | Live online data (clicks, orders, social media) |
| Structure | Rigid hierarchy | Flexible, networked teams |
| Customer | Mass market | Individual customer |
(not from GfG)

### Internet in business, legacy systems, intranet (written)
- **Advantages of internet:** global market, low-cost communication (email, video call), online sales, faster service, online recruitment, information research, e-banking, advertising, cloud tools for teamwork.
- **Internet vs intranet vs extranet (GfG):**
| | Internet | Intranet | Extranet |
|---|---|---|---|
| Who uses | Everyone (public) | Only employees (private) | Employees + **authorised outsiders** (suppliers, partners) |
| Ownership | No single owner | The organisation | The organisation |
| Use | Global info, e-commerce | Internal documents, HR, notices | Orders, inventory sharing with suppliers |
- **Legacy system** = an old but still important system (e.g., a mainframe COBOL banking system) that is costly to replace. (not from GfG)
- **Including a legacy system in an intranet:** the old system is wrapped with an interface (gateway/API/web front end, called **middleware**) so users reach its data from the **company intranet** through a browser; data can also be copied to a modern database/data warehouse. (not from GfG)

### Search engine (asked together with e-commerce)
- **Search engine (GfG):** a program that lets users **search and retrieve information** from the web; it **crawls, indexes and ranks** pages.
- Steps: **crawling** (spiders/bots find pages) → **indexing** (store title, keywords, links in a huge database) → **ranking** (order results by relevance on the SERP).
- **Examples:** Google, Bing, Yahoo, Baidu, Yandex, DuckDuckGo, Ask.

| Step | What happens |
|---|---|
| 1 | The **customer** browses a **website, mobile app or Facebook page** and places an order |
| 2 | Payment is taken through a **payment gateway** (SSLCommerz, bKash, Nagad, card) — or by **cash on delivery**, still the commonest method in Bangladesh |
| 3 | The gateway routes the request to the **bank** for authorisation |
| 4 | The order is picked, packed and handed to **delivery/logistics** |
| 5 | Goods reach the customer; after-sales and returns close the loop |

**The models, by who sells to whom:** **B2C** business to consumer (Daraz, Chaldal) ·
**B2B** business to business (a manufacturer selling to a retailer, Alibaba) ·
**C2C** consumer to consumer (Bikroy, eBay) · **C2B** consumer to business (a freelancer
selling a service) · **G2C / B2G** involving government (e-GP).

**Three terms kept apart:** **e-commerce** is **buying and selling** online;
**e-business** is **wider** — every business process done electronically, including HR,
supply chain and CRM, so **e-commerce is a subset of e-business**; and **f-commerce** is the
Bangladesh-specific case of **selling through a Facebook page or group**, which matters here
because thousands of small sellers trade that way with no website at all.
The customer orders on a platform, pays through a gateway, and receives the goods.

### Common exam traps & quick MCQ facts
- **B2B** is the largest model (~**80%** of e-commerce).
- Daraz / Amazon = **B2C**; OLX / eBay / Bikroy = **C2C**; e-tender = **B2G/G2B**.
- E-commerce is a **subset** of e-business.
- E-commerce needs **internet**; e-business uses internet + intranet + extranet.
- **Intranet** = private (inside); **extranet** = intranet opened to selected outsiders.
- **M-commerce** = mobile commerce; **F-commerce** = Facebook commerce.
- First online sale: **1994**, Sting CD, NetMarket.
- Search engine steps: **crawl → index → rank**.
- A browser (Chrome) is **not** a search engine (Google).
- Shopping cart, catalogue, payment gateway = core e-commerce features.

### How to answer the previous questions
- **"Write names of 4 e-commerce sites"** → Daraz, Chaldal, Rokomari, Pickaboo (or Amazon, eBay, Alibaba, Bikroy).
- **"Difference between e-commerce and F-commerce; social impact of women-run F-commerce"** → E-commerce vs F-commerce table + the social-impact bullet (income, independence, entrepreneurship, risks).
- **"What is e-commerce? Types? What is a search engine with examples?"** → GfG definition + types table (B2B, B2C, C2C, C2B, B2G, G2C, intra-B) + search-engine section.
- **"Differentiate e-commerce and e-business; how does e-commerce use self-service to increase market share?"** → e-commerce vs e-business table + self-service section.
- **"Traditional business planning vs sense and respond"** → the planning comparison table.
- **"Advantages of internet in business; how is a legacy system included in an intranet?"** → internet advantages list + middleware/web front-end explanation.
- **"What is e-commerce? Types?"** (NESCO) → same as the BPSC answer, add examples for each type.

*Source (GfG): E-commerce; Types of E-commerce; Scope of e-Business (B2B | B2C | C2C | Intra B-Commerce); Difference between E-Commerce and E-Business; Difference between Traditional Commerce and E-commerce; Internet, Intranet and Extranet; What are Search Engines — https://www.geeksforgeeks.org/computer-networks/e-commerce/ ; https://www.geeksforgeeks.org/business-studies/types-of-e-commerce/ ; https://www.geeksforgeeks.org/business-studies/scope-of-e-business-b2b-commerce-b2c-commercec2c-commerceintra-b-commerce/ ; https://www.geeksforgeeks.org/software-engineering/difference-between-e-commerce-and-e-business/ ; https://www.geeksforgeeks.org/software-engineering/difference-between-traditional-commerce-and-e-commerce/ ; https://www.geeksforgeeks.org/computer-networks/internet-intranet-and-extranet/ ; https://www.geeksforgeeks.org/what-are-search-engines-and-how-do-they-work/. F-commerce, M-/S-commerce, payment-gateway name, self-service, sense-and-respond, legacy/intranet middleware and Bangladeshi site lists are not from GfG.*

**Previous Written questions:**
- **E-commerce ভিত্তিক ৪টি সাইটের নাম লিখুন?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **E-commerce and F-commerce -এর মধ্যে পার্থক্য লিখুন। নারী গোষ্ঠী দ্বারা পরিচালিত F-Commerce -এর সামাজিক প্রভাব সম্বন্ধে লিখুন।** *[41th BCS 2021 compact it 883 (ET: N/A)]*
- **(ii) E-Commerce কী? E-Commerce-এর প্রকারভেদ উল্লেখ করুন। Search engine কী? এর কয়েকটি উদাহরণ দিন।** *[BPSC Assistant Network Engineer 2020 compact it 956, 958 (ET: N/A)]*
- **(a) Differentiate between e-commerce and e-business. How does e-commerce exploit self-serviced strategy to increase the market share?** *[BPSC Assistant Programmer (CSE) 2019 compact it 1127-1129 (ET: N/A)]*
- **(b) Distinguish between traditional business planning assumption and today’s sense and response strategy.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1127-1129 (ET: N/A)]*
- **(c) Write down the advantages of using internet in business organization. How is legacy system included in intranet of an organization?** *[BPSC Assistant Programmer (CSE) 2019 compact it 1127-1129 (ET: N/A)]*
- **What is E-Commerce? What are the types of E-commerce?** *[NESCO Assistant Manager (MIS & ICT) 2018 compact it 1177 (ET: N/A)]*

## Keyboard Shortcuts, Function Keys & User Interfaces (CLI vs GUI) (6, 1)

### Types of keys on a keyboard (GfG)
| Group | Keys | Job |
|---|---|---|
| **Alphanumeric** | A–Z, 0–9, symbols | Type text and numbers |
| **Function keys** | **F1–F12** | Special tasks (help, rename, refresh …) |
| **Modifier keys** | **Shift, Ctrl, Alt** (+ Windows / Command, Fn) | Change what another key does when pressed together |
| **Toggle keys** | **Caps Lock, Num Lock, Scroll Lock** | Switch a mode ON/OFF |
| Special / control keys | Enter, Backspace, Tab, Esc, Delete, Insert | Editing and system control |
| Navigation keys | Arrow keys, Home, End, Page Up/Down | Move the cursor |
| Numeric keypad | 0–9, + − * / | Fast number entry |
- **Modifier key (GfG):** a key that **increases command choices by changing how other keys behave** when pressed in combination. **Shift** gives upper-case and upper symbols (@, #, &); **Ctrl** makes shortcuts (Ctrl+C); **Alt** gives more shortcuts (Alt+Tab). MCQ answer: **Shift** (also Ctrl, Alt).
- A modifier key alone does nothing; a **toggle key** stays ON until pressed again.

### Function keys
| Key | Windows / general | Word / Excel |
|---|---|---|
| **F1** | **Help** (MCQ answer, in all applications) | Help |
| F2 | Rename file/folder | Excel: edit active cell; Shift+F2 = add comment; Alt+F2 = Save As; Ctrl+F2 = print preview |
| F3 | Search | Word: Shift+F3 = change case (UPPER/lower) |
| F4 | **Alt+F4** closes app (on desktop → shut down box); Ctrl+F4 closes active window | Excel: repeat last action / toggle $ in a reference (not from GfG) |
| F5 | Refresh | PowerPoint: start slide show (not from GfG) |
| F6 | Move to address bar in browser; laptop volume | Ctrl+F6 = switch between Word documents |
| F7 | | Spell/grammar check (the "spell check" key); Shift+F7 = Research/Thesaurus |
| **F8** | Safe mode at boot | Press **3 times = selects a sentence** in Word (MCQ answer); once = extend selection, twice = word (Word feature; not on the GfG page). GfG wording: F8 "selects text" in Word |
| F9 | — | Ctrl+F9 / Alt+F9 = fields (mail merge) |
| F10 | Shift+F10 = **right-click (context) menu** | F10 shows ribbon key-tips |
| F11 | Full screen (Esc to exit) | Shift+F11 = new Excel sheet; **Alt+F11 = VBA editor**; Ctrl+F11 = new macro sheet |
| F12 | Laptop flight mode | **Save As**; Ctrl+F12 = Open; Ctrl+Shift+F12 = Print |

#### F8 selection in MS Word (Extend mode)
```
F8 x1  -> extend-selection mode turns ON
F8 x2  -> selects the current WORD
F8 x3  -> selects the current SENTENCE      <- MCQ answer
F8 x4  -> selects the PARAGRAPH
F8 x5  -> selects the whole DOCUMENT
Esc    -> leaves extend mode
```
(Word feature; not from GfG)

### Common shortcuts
| Shortcut | Action |
|---|---|
| **Ctrl + C / V / X** | Copy / Paste / Cut |
| **Ctrl + Z / Y** | Undo / Redo |
| Ctrl + A | Select all |
| Ctrl + S / Ctrl + P | Save / Print |
| Ctrl + F / Ctrl + H | Find / **Find and Replace** |
| Ctrl + N / Ctrl + O | New / Open |
| **Ctrl + W** | **Close current tab/window/document** (MCQ, asked twice) |
| Ctrl + F4 | Close the active document window |
| Alt + F4 | Close the whole application |
| Ctrl + T | New browser tab |
| Ctrl + Shift + T | Reopen closed tab |
| Ctrl + Shift + N | Incognito window |
| Ctrl + Tab | Next tab |
| Ctrl + Shift + Esc | Task Manager |
| Ctrl + Alt + Del | Security screen (lock, task manager, sign out) |
| Alt + Tab | Switch apps |
| Win + D / Win + L | Show desktop / Lock PC |
| Win + E / Win + R | File Explorer / Run box |
| Shift + Delete | Delete permanently (skip Recycle Bin) |
| **Delete** | **Deletes the character to the right of the cursor** (MCQ; Backspace deletes to the left) |
(Ctrl+A to Shift+Delete rows partly not from GfG)
- **Replace in Excel:** Ctrl + H (Find and Replace) (asked in the short questions; not on the GfG page).

| Delete vs Backspace | Delete (Del) | Backspace |
|---|---|---|
| Removes | Character **right** of cursor (or selected item/file) | Character **left** of cursor |
| On a file | Sends to Recycle Bin | Goes back a folder (in some views) |

### User interfaces: CLI vs GUI
- **User interface (UI)** = the part of a system through which a person talks to the computer.
- **CLI (Command Line Interface) — GfG:** a **text-based tool** for interacting with the operating system using **typed commands**. You **type text commands** in a terminal (Command Prompt, PowerShell, Bash). Examples: `dir`, `cd`, `copy`, `del`, `chkdsk`. Powerful for **servers, scripting and automation**.
- **GUI (Graphical User Interface):** **windows, icons, menus, pointer (mouse)** — called **WIMP**. Easy for beginners. Examples: Windows desktop, macOS, Android home screen.
- Other UIs: **menu-driven** (ATM screen), **touch** UI, **voice** UI (Siri, Alexa). (not from GfG)

| Point | CLI | GUI |
|---|---|---|
| Input | Keyboard commands | Mouse + keyboard |
| Ease | Must learn commands | Intuitive |
| Resources | Low memory/CPU | More memory |
| Speed (expert) | Faster | Slower |
| Precision | High | Lower |
| Errors | Typing mistakes fail | Menus reduce mistakes |
| Multitasking | Hard to see many tasks | Many windows/tabs |
| Automation | Scripts, very good | Limited |
| Example | Bash, cmd | Windows desktop |

#### How CLI works (GfG steps)
1. User types a command in the **shell** (Bash, PowerShell).
2. The shell **parses** it — finds the action, options and arguments.
3. The system finds the program (using the **PATH**) and runs it.
4. The output is printed back in the CLI.
- **Shell** = program that lets you use the OS (Bash, PowerShell, Zsh).
- **Features:** command history (arrow keys), **scripting** (batch/shell scripts), **piping** (`|` sends one command's output to another), variables.
- **Command types:** system (built-in) commands, executable programs, **batch programs** (text file of commands).

#### Common MS-DOS / Windows CLI commands (GfG)
| Command | Purpose | Example |
|---|---|---|
| `DIR` | List folder contents | `DIR` |
| `CD` | Change folder | `CD Documents` |
| `DEL` | Delete file | `DEL file.txt` |
| `COPY` | Copy file | `COPY file.txt D:\Backup\` |
| `MOVE` | Move / rename | `MOVE report.txt D:\Reports` |
| `REN` | Rename | `REN old.txt new.txt` |
| `CLS` | Clear screen | `CLS` |
| `CHKDSK` | Check disk errors | `CHKDSK C:` |
| `FORMAT` | Prepare a disk | `FORMAT A:` |
| `HELP` | Show help | `HELP DIR` |
| `EXIT` | Close prompt | `EXIT` |
- Linux equivalents (not from GfG): `ls` (dir), `cd`, `rm` (del), `cp` (copy), `mv` (move), `clear` (cls), `man` (help).

```
C:\Users\Rahim> cd Documents
C:\Users\Rahim\Documents> dir
 report.docx   budget.xlsx
C:\Users\Rahim\Documents> copy report.docx D:\Backup\
        1 file(s) copied.
```
- **How to open:** Windows: `Win+S`, type `cmd`; Linux: `Ctrl+Alt+T`; macOS: Finder → Applications → Utilities → Terminal.
- **Uses of CLI:** system administration, server management, software build automation, cloud/VM management, network configuration.
- **Advantages:** fast for experts, low resources, scripting, remote access (SSH). **Disadvantages:** hard to learn, typing errors, not visual.

| | **CLI** (Command Line Interface) | **GUI** (Graphical User Interface) |
|---|---|---|
| How you work | **type commands** | **click icons, menus, windows** |
| Learning curve | **steep** — you must know the commands | **easy** — everything is visible |
| Resource use | **very low** (no graphics to draw) | **higher** — needs RAM and a graphics stack |
| Speed for an expert | **faster**, and **scriptable/automatable** | slower for repetitive work |
| Precision and remote use | **exact**, works well over a slow SSH link | heavy over a remote link |
| Examples | MS-DOS, **Linux bash**, Windows **PowerShell**, Cisco IOS | Windows, macOS, GNOME, Android |

**Both interfaces reach the same place** — whichever you use, the request ends up at the
**shell**, which passes it to the **OS kernel** through **system calls**, and only the kernel
touches the hardware. That is why anything you can do by clicking you can also do by typing.
The reason **servers, routers and switches are still administered by CLI** is the row about
scripting and remote use: a command can be saved, repeated and run on a thousand machines,
while a mouse click cannot. The acronym to recognise alongside these is **WIMP — Windows,
Icons, Menus, Pointer** — the model every GUI follows; a **touch interface (NUI)** is the
third generation after CLI and GUI.
Both interfaces send your request to the operating system through a shell.

### Common exam traps & quick MCQ facts
- **F1** = Help in almost every application.
- **F2** = rename; **F5** = refresh; **F7** = spell check (Office); **F12** = Save As (Word).
- **Alt+F4** closes the application; **Ctrl+W / Ctrl+F4** closes the current document/tab.
- **Alt+F11** opens the VBA editor; **Shift+F10** = right-click menu.
- **F8 three times** in Word = **sentence** selected.
- Modifier keys = **Shift, Ctrl, Alt**; toggle keys = **Caps Lock, Num Lock, Scroll Lock**.
- **Delete** removes to the **right**; **Backspace** to the **left**.
- **Ctrl+H** = Find and Replace; **Ctrl+Shift+Esc** = Task Manager.
- CLI uses **less memory**; GUI is **easier** for beginners.
- **WIMP** = Windows, Icons, Menus, Pointer (GUI).
- Shell examples: Bash, PowerShell, Zsh.

### How to answer the previous questions
- **"Which one is a modifier key?"** → **Shift** (or Ctrl/Alt) — it changes another key's action.
- **"Which is used to close a running document?"** → **Ctrl+W** (also Ctrl+F4); Alt+F4 closes the whole program.
- **"Shortcut to close a browser tab?"** → **Ctrl+W**.
- **"What does F1 do in all applications?"** → opens **Help**.
- **"What happens when Del is pressed?"** → deletes the character **to the right** of the cursor (or the selected item).
- **"F8 pressed three times selects?"** → a **sentence** (Word extend mode).
- **"What is CLI?"** → GfG definition + how it works (shell steps) + 3–4 commands + CLI vs GUI table.

*Source (GfG): What Are Function Keys (F1–F12); 500+ Keyboard Shortcuts List; Difference between CLI and GUI; Command Line Interface; What is a Keyboard — https://www.geeksforgeeks.org/computer-organization-architecture/function-keys-on-keyboard/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/computer-shortcut-keys/ ; https://www.geeksforgeeks.org/operating-systems/difference-between-cli-and-gui/ ; https://www.geeksforgeeks.org/operating-systems/what-is-command-line-interface-cli/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/what-is-a-keyboard/ (search summary). The F8×3 Word behaviour/extend-mode ladder, Delete key meaning, Ctrl+H, Excel F4, PowerPoint F5, other UI types and Linux commands are not from GfG.*

**Previous MCQ questions:**
- **Which one is the modifier key of the keyboard?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*
- **Which one is used to close running document?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*
- **Which of the following keyboard shortcuts is commonly used to close a tab in most web browsers?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*
- **Which operation dose F1 key perform for all types of application?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)]*
- **কি-বোর্ডের Del বাটন চাপলে কি হয়?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*
- **In the keyboard of a computer processing F8 Key for three times selects?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 125 (ET: N/A)]*

**Previous Written questions:**
- **What is CLI?** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1358 (ET: BUET)]*

## ICT in Society: Copyright, Multimedia, GIS, Ergonomics & Viral Content (3, 3)

### Copyright (written)
- **Simple idea:** if you write a book, song or program, copyright says **you decide** who may copy, sell or change it.
- **Copyright** = legal right that gives the **creator** of an original work (book, music, film, **software**) the **exclusive right** to copy, share and adapt it for a limited time.
- **GfG:** copyright is a law giving creators control over **original works fixed in a concrete form** — writing, art, music, plays, performances, video and **software code**.
- **Copyright law (Copyright Act)** = the set of legal rules that create these rights, say how long they last, and punish infringement.

#### Rights given to the copyright holder (GfG)
1. **Reproduce** (make copies).
2. **Distribute** copies (sell, give, rent).
3. **Perform or display** the work in public.
4. Make **derivative works** (translation, adaptation, new version).

#### Other key points (GfG)
- **Ownership:** the author owns it first; for work done in a job, the **employer** or the party who **commissioned** the work may own it; it can be transferred by written agreement.
- **Duration:** usually **life of the author + some years** after death; company/anonymous works get a fixed period from creation/publication.
- **Infringement:** copying, sharing, performing or showing a protected work without permission. Remedies: court **injunction** (stop order), **money damages**, **criminal** charges.
- **Software piracy** = illegal copying, distributing, modifying, selling or using licensed software. Results: loss for developers, **malware risk**, no support/updates, compatibility problems.
- **Fair use / fair dealing:** limited use for study, research, criticism, news is allowed. **Copyleft** (e.g., GPL) uses copyright to keep software free to share. (copyleft line from GfG search summary)

#### Four IP rights (GfG)
| IPR | Protects | Example |
|---|---|---|
| **Copyright** | Creative expression (books, music, films, **computer programs**) | Source code of an app |
| **Patent** | **Invention** — stops others making/using/selling it for a limited time | New battery design |
| **Trademark** | Logo, name, slogan, sound that identifies goods | Nike tick, "bKash" logo |
| **Trade secret** | Secret formula/process giving advantage | Coca-Cola recipe |
- Symbols (not from GfG): © copyright, ® registered trademark, ™ trademark.

#### Need / importance of copyright (written)
- **Need (written):** protects creators' income, encourages new work, stops piracy/illegal copying, gives legal defence, supports the creative and software industry.
- GfG adds: protects ideas from misuse/theft, allows legal action against cyber crime, lowers organisational legal risk, **incentive for innovation**, supports social and economic development.
- **Bangladesh:** Copyright Act 2000 (amended 2005); protection generally life of author + 60 years (bank answer, not from GfG; verify). A newer **Copyright Act 2023** replaced it. (not from GfG; verify)

### Multimedia (MCQ)
- **GfG definition:** multimedia is the presentation of **text, pictures, audio and video** with links and tools that let the user navigate, engage, create and communicate using a computer. "Multi" = many, "media" = forms of content.
- **Multimedia = graphics, text, sound, video and animation combined** (MCQ answer).

| Component | Meaning | Formats (not from GfG) |
|---|---|---|
| Text | Words in fonts/sizes | TXT, DOC |
| Graphics | Sketches, charts, photos | JPG, PNG, GIF |
| Audio | Music, voice, effects | MP3, WAV, MIDI |
| Video | Full-motion pictures at **15–30 frames/s** | MP4, AVI |
| Animation | Sequence of still images showing movement | GIF, SWF |

- **Linear (non-interactive):** user cannot control the flow; plays start to end (seminar, movie).
- **Non-linear (interactive):** user navigates freely (games, websites, self-paced training). **Hypermedia** = multimedia + hyperlinks. (hypermedia not from GfG)
- **Applications (GfG):** education ("**edutainment**"), entertainment (film effects, games), business (ads, presentations), science (surgery simulation, live broadcast), fine arts, engineering simulation.

### GIS (MCQ)
- **GIS (GfG):** Geographic Information System — a system designed to **collect, store, manage, analyse and visualise geographic (spatial) data**.
- **Why needed (GfG):** combine data from many sources, keep data current as the world changes, retrieve location-specific information quickly.

| Component | Example |
|---|---|
| Hardware | Computers, servers, **GPS**, scanners |
| Software | **ArcGIS, QGIS**, ERDAS Imagine |
| Data | **Spatial** (maps, coordinates) + **attribute** (descriptions); **raster** (image cells) or **vector** (point, line, polygon) |
| People | Analysts, developers, decision makers |
| Methods | Procedures and models for collection and analysis |

- In mapping, the computer's main task is **data retrieving and drawing** (the bank's answer; storage and visualisation also matter).
- **How GIS works (steps):** capture data (GPS, satellite, survey) → store in a spatial database → analyse (overlay, distance, buffer) → display as a map/report. (steps not from GfG)
- Uses: urban planning, disaster management (flood maps), environment, agriculture (precision farming), navigation & routing.

### Ergonomics (MCQ)
- **Ergonomics = the study of how people work with tools/workspaces** so design fits the body and reduces strain. Computer workstation tips: monitor at eye level, adjustable chair, keyboard at elbow height, breaks. (GfG search result gave workstation ergonomics only in summary.)
- GfG design principles (summary): systems should be **comfortable**, cut physical strain and fatigue, allow a **natural posture**, give enough space, be **adjustable**, and have controlled lighting. **Ergonomic keyboards** (split keyboards like ErgoDox EZ) keep hands in a natural position.
- **Problems from poor ergonomics (not from GfG):** **RSI** (repetitive strain injury), **carpal tunnel syndrome** (wrist), **CVS** (computer vision syndrome / eye strain), back and neck pain.
- **20-20-20 rule (not from GfG):** every 20 minutes look at something 20 feet away for 20 seconds.

| Item | Good practice (not from GfG) |
|---|---|
| Monitor | Top at or just below eye level, ~50–70 cm away |
| Chair | Back support, feet flat |
| Keyboard/mouse | Elbows ~90°, wrists straight |
| Lighting | No glare on screen |
| Breaks | Stand/stretch every hour |

### Viral video (written)
- A **viral video** spreads very fast across social media and messaging without paid push — like a virus passing person to person. It is a tool of **viral marketing** (GfG: share-worthy content that spreads through social networks and word of mouth).
- Three advantages (bank answer): **huge free reach, low-cost marketing/brand awareness, community engagement** (also can spread a message or raise funds).
- **More advantages (GfG viral marketing):** exponential reach, cost-effective vs normal ads, more **credibility** (friends recommend), global audience, lower customer-acquisition cost.
- **Disadvantages (GfG):** unpredictable, **loss of control** of the message, **negative virality** can harm reputation, poor targeting, oversaturation.
- Why videos go viral: emotion (humour, awe, empathy), short hook, relatability, **timeliness/trends**, easy sharing, influencer push, algorithm boost.
- **Examples (GfG):** Vodafone Zoozoo ads, Swiggy "Voice of Hunger", #MyCleanIndia campaign.
- **Risks to society (not from GfG):** fake news and rumours spread just as fast; privacy violation; cyberbullying.

### Post-COVID challenges and ICT (written; bank answer)
| Challenge | How ICT helps |
|---|---|
| Job loss, unemployment | Freelancing, online jobs, e-commerce, F-commerce |
| Learning loss | Online classes, Shikkhok Batayon, Zoom/Google Classroom |
| Health system stress | **Telemedicine**, 333 hotline, Surokkha vaccine app |
| Small-business collapse | Digital marketing, mobile banking, online marketplaces |
| Cash handling risk | Digital payment (bKash, Nagad, cards) |
| Government services | e-government, online applications |
| Digital divide | Union Digital Centres, cheap data packages |
| Mental health | Online counselling |
- **ICT support:** online education, telemedicine, e-commerce, digital payment, remote work, e-government services, data-driven planning. (Bangladesh app names not from GfG)

| Topic | What it means | The detail that gets asked |
|---|---|---|
| **Copyright** | the creator's **automatic legal right** over an original work | protects the **expression, not the idea**; **piracy** is using software without a licence; **open source** is licensed to be shared and modified (GPL, MIT); **freeware** is free to use but **not** open source; **shareware** is free to try then paid |
| **Multimedia** | combining **text, image, audio, video and animation**, usually **interactively** | used in e-learning, advertising, games and simulation; the **five elements** are the examinable list |
| **GIS** | **Geographic Information System** — storing and analysing data tied to **map locations** | used for town planning, disaster management, utility networks and **GPS**-based services; note **GPS locates you, GIS analyses the data** |
| **Ergonomics** | designing equipment and workplaces so people can work **safely and comfortably** | monitor at **eye level and arm's length**, feet flat, wrists straight, a break every 20-30 minutes; prevents **RSI** (repetitive strain injury), **CVS** (computer vision syndrome) and back pain |
| **Viral content** | material that spreads rapidly by sharing | raises the issues of **misinformation, privacy and cyberbullying** |

Two further terms usually examined with these: the **digital divide** — the gap between those
who have access to ICT and those who do not, which in Bangladesh is largely **urban versus
rural**; and **e-waste** — discarded electronics, which contain **lead, mercury and cadmium**
and so must be recycled rather than dumped.
These are small but frequent ICT-awareness topics.

### Common exam traps & quick MCQ facts
- Text + graphics + sound + video + animation = **multimedia**.
- Video in multimedia plays at **15–30 frames per second**.
- Linear multimedia = **non-interactive**; non-linear = **interactive**.
- Study of how people work with tools = **ergonomics**.
- **GIS** = Geographic Information System; software **ArcGIS, QGIS**.
- GIS data models: **raster** and **vector** (point, line, polygon).
- Computer's main task in mapping geographic data = **data retrieving (and drawing)**.
- Four IPRs = **copyright, patent, trademark, trade secret**.
- Software is protected by **copyright** (and sometimes patent).
- © = copyright; ® = registered trademark.
- Software piracy = illegal copying/use of licensed software.
- Viral marketing is **cheap** but **unpredictable**.

### How to answer the previous questions
- **"Main task of the computer in mapping geographic data?"** → **data retrieving** (retrieve stored spatial data and draw the map).
- **"Study of the way people work with tools is called"** → **ergonomics**.
- **"A combination of graphics, text, sound, video and animation is called"** → **multimedia**.
- **"What is a viral video? Three advantages"** → definition + huge free reach, low-cost brand awareness, community engagement/credibility.
- **"Post-COVID social challenges in Bangladesh and how ICT can help"** → use the challenge → ICT table; end with a line on digital divide.
- **"What is copyright law? Explain its need"** → definition, four rights of the holder, duration, infringement remedies, then the need list (income, innovation, anti-piracy, legal defence, industry growth).

*Source (GfG): Intellectual Property Rights; What is Copyright Act in Cyber Security; What is Multimedia; Geographical Information System (GIS) and its Components; Viral Marketing: Advantages, Disadvantages, Examples — https://www.geeksforgeeks.org/intellectual-property-rights/ ; https://www.geeksforgeeks.org/ethical-hacking/what-is-copyright-act-in-cyber-security/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/what-is-multimedia/ ; https://www.geeksforgeeks.org/social-science/geographical-information-system-gis-and-its-components/ ; https://www.geeksforgeeks.org/marketing/viral-marketing-advantages-disadvantages-examples-and-faqs/. For ergonomics only a GfG search-result summary was used (the HCI guidelines page has no physical ergonomics). Bangladesh copyright law details, RSI/20-20-20/workstation table, GIS steps, viral-video social risks and post-COVID points are from the question bank or general knowledge, not GfG.*

**Previous MCQ questions:**
- **Which one of the following process is the main task for the computer in mapping the geographical data?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*
- **The study of the way people work with tools is called.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*
- **Information, a combination of graphics, text, sound, video and animation is called-** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*

**Previous Written questions:**
- **What do you mean by viral video? List three advantages of viral vedio.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 637 (ET: N/A)]*
- **Describe in Bangali or English on the post COVID-19 social challenge that Bangladesh may can front end the way ICT can support to overcome them.** *[BTRC Assistant Director (Technical) 2021 compact it 809 (ET: IBA)]*
- **Copyright আইন কি? এর প্রয়োজনীয়তা ব্যাখ্যা করুন।** *[DMLC Assistant Teacher (ICT) 2021 compact it 826 (ET: N/A)]*

## Information Systems: MIS, DSS, TPS & ERP (0, 4)

### What is an information system?
- **Simple idea:** a bank's computers, staff and rules that take every deposit slip, store it, and give the manager a clear report — that whole setup is an information system.
- A set of **connected parts** (people, hardware, software, data, procedures) that **collect, process, store and share information** to support decisions.
- **GfG:** "a set of interrelated components that work together to collect, process, store and break down information to support decision making."
- **Components:** hardware, software, **data** (managed by a DBMS), procedures, **people (human resources)**, network.
- **Three dimensions (GfG):**
  - **Organisational** — procedures, culture, business processes.
  - **Management** — managers use it to allocate resources, coordinate and plan.
  - **Technology** — hardware, software, data management, networks.
- **Data vs information:** data = raw facts; information = processed data with meaning and context.

#### Information pyramid (who uses which system)
```
                 /\
                /  \   Top management   -> ESS / EIS (strategic)
               /----\
              /      \  Middle managers -> MIS, DSS (tactical)
             /--------\
            /          \ Operational staff -> TPS (day-to-day)
           /------------\
```
(ESS level not from GfG)

### Types
| System | What it does | Users | Examples |
|---|---|---|---|
| **TPS** – Transaction Processing System | Records **daily transactions**, updates records | Operational staff | Billing, payroll, stock control |
| **MIS** – Management Information System | Turns TPS data into **summary reports** | Middle managers | Sales reports, HR reports |
| **DSS** – Decision Support System | Interactive tools and models for **semi-structured/unstructured** decisions | Analysts, managers | Financial planning, **bank loan management** |
| **Expert system** | AI knowledge base + inference; acts like an expert | Specialists | Medical diagnosis |
| **ESS / EIS** – Executive Support System | Dashboards, trends for strategic decisions | Top executives | Five-year plan dashboard (not from GfG) |

#### TPS in detail
- Processes the data of **business transactions** (sale, deposit, withdrawal), **updates records** and makes basic reports.
- Two modes (GfG): **batch processing** (collect transactions, process together — e.g., monthly payroll) and **online transaction processing (OLTP)** (process each one at once — e.g., ATM withdrawal).
- Must be **fast, accurate, reliable** and keep an audit trail.

#### MIS in detail
- **Three pillars (GfG):** **Management** (getting things done through people), **Information** (data with meaning), **System** (connected parts working toward one goal).
- Converts raw TPS data into **summarised reports** for middle managers and supervisors.
- MIS report types: **summary**, **on-demand**, **ad-hoc**, **exception** reports (exception = only items outside normal limits, e.g., loans overdue > 90 days).
- Roles (GfG): supports business operations, supports decision making, supports strategy for competitive advantage.

#### DSS in detail
- **GfG definition:** a **real-time decision-making tool** where data, models and software are used together with people to produce efficient solutions.
- **Components (GfG):**
  1. **Database / knowledge base** — internal and external data.
  2. **Model base** — algorithms (forecasting, optimisation, simulation) that turn data into decision proposals.
  3. **User interface** — charts, dashboards, interactive "what-if" screens.
- **Characteristics:** interactive, combines many data sources, handles **semi-structured** problems, **what-if analysis**, flexible, supports groups.
- **Types (GfG):**
| Type | Focus | Example |
|---|---|---|
| Model-driven | Optimisation, simulation | Financial forecasting |
| Data-driven | Data access and reporting | Sales analysis |
| Document-driven | Text/multimedia retrieval | Legal research |
| Knowledge-driven | Expert rules | Medical diagnosis |
| Communication-driven | Group collaboration | **GDSS** (group DSS) |
- **Advantages:** better and faster decisions, handles complex problems, strategic planning, less uncertainty. **Disadvantages:** high cost, complex, depends on data quality, user resistance, over-dependence, possible model bias.

#### Expert system
- AI-based; parts: **knowledge base** (facts + rules) + **inference engine** (reasons) + user interface. Example: MYCIN (medical). (MYCIN not from GfG)

### MIS vs DSS (exam table)
| Parameter | MIS | DSS |
|---|---|---|
| Main task | Find information needs | Build tools for decision making |
| Focus | **Efficiency** | **Effectiveness** |
| Database | Corporate database | Special database |
| Emphasis | Storage / reporting | **Manipulation / analysis** |
| Use | **Control** | Planning, decision making |
| Problem type | Structured, routine | Semi-structured / unstructured |
| Output | Scheduled fixed reports | Interactive what-if answers |
| Data access | Indirect | Direct for managers |
| Built by | Vendors/IT specialists | Users (with specialists) |
(problem-type and output rows not from the GfG table)

### TPS vs DSS (written)
| Point | TPS | DSS |
|---|---|---|
| Purpose | Process routine transactions | Support decisions |
| Data | Detailed, current | Analysed, historic + models |
| Users | Clerks, operators | Managers/analysts |
| Structure | Structured, repetitive | Semi/unstructured problems |
| Output | Records, receipts | What-if results, forecasts |
| Processing | Batch / OLTP | Interactive, analytical (OLAP) |
| Level | Operational | Tactical / strategic |
| Bank example | ATM withdrawal, deposit posting | Should we approve this loan? Where to open a branch? |
(last three rows not from GfG)

### Role of MIS in banking (written)
- Gives managers **timely reports** on deposits, loans, defaults and branch performance; helps **risk control**, **regulatory reporting** (to central bank), customer analysis and budgeting; links branches through one database. (Banking role is the writer's application, not from GfG.)
- **Point-wise answer (not from GfG):**
  1. **Performance monitoring** — daily branch-wise deposit, loan and profit reports.
  2. **Credit risk control** — exception reports on overdue / classified loans (NPL).
  3. **Regulatory reporting** — CL, liquidity and capital (CRAR) returns to Bangladesh Bank.
  4. **Customer analysis** — profitable segments, cross-selling.
  5. **Fraud/AML monitoring** — unusual transaction reports.
  6. **Budgeting and planning** — compare target vs actual.
  7. **Asset-liability management** — interest-rate and liquidity gap reports.

### ERP (Enterprise Resource Planning)
- **GfG definition:** a software system used to **manage and integrate the important parts of a business** — planning, manufacturing, sales, marketing — in one system.
- **ERP** = one integrated software for **finance, HR, supply chain, manufacturing, CRM and projects**, sharing one **central database**. Examples: **SAP** (S/4HANA, Business One), **Oracle** (ERP Cloud, NetSuite), **Microsoft Dynamics 365**, Epicor, IFS.

#### ERP modules (GfG)
| Module | Does |
|---|---|
| Finance | Transactions, statements, assets |
| Supply chain | Stock, inventory movement, purchasing |
| HR | Employee records, payroll, recruitment |
| CRM | Sales automation, campaigns |
| Project management | Plans, schedules, cost |
| Manufacturing | Production planning, MRP |

- **Types (GfG):** on-premise, **cloud-based**, hybrid, open-source, industry-specific, small-business, enterprise, best-of-breed, two-tier.
- **Benefits:** less duplicate data, real-time information, lower IT cost, automation, better compliance and customer service.

#### ERP implementation life cycle (GfG — 11 phases)
1. Pre-evaluation screening → 2. **Package evaluation** (most important selection step) → 3. Project planning → 4. **Gap analysis** (most crucial; best ERP fits only **80–85%** of needs) → 5. **Re-engineering** (BPR) → 6. Customisation → 7. Implementation-team training → 8. Testing → 9. **Going live** → 10. End-user training → 11. Post-implementation (maintenance).

- **ERP implementation challenges (written):**
  - **High cost** (hardware, software, consultants, training) and long time.
  - **Complex customisation** (best ERP fits only ~80–85% of needs; gap analysis).
  - **Change resistance** from staff; training needs.
  - **Skill shortage**; integration with old (legacy) systems; **data migration**.
  - **Data security** risk from one central store; **vendor lock-in**.
  - **Limited flexibility** — standard processes may not suit fast market changes.
- **ERP vs CRM (GfG):** ERP joins **internal** processes with one central database, needs heavy training and costly customisation; CRM manages **customer** data and interactions, simpler to customise.

| System | Who uses it | What it does | Example |
|---|---|---|---|
| **TPS** Transaction Processing System | **operational staff** | records the **day-to-day transactions** — the raw data everything else is built on | ATM withdrawals, sales entries, payroll runs |
| **MIS** Management Information System | **middle management** | turns TPS data into **routine, summarised reports** for **structured** decisions | monthly branch sales report, stock levels |
| **DSS** Decision Support System | **senior management / analysts** | **models and "what-if" analysis** for **semi-structured** problems | should we open a branch here? interactive, model-driven |
| **EIS/ESS** Executive Support System | **top executives** | highly summarised **dashboards** and external data for **unstructured** strategic decisions | company-wide KPI dashboard |
| **ERP** Enterprise Resource Planning | **the whole organisation** | **one integrated system and one database** across finance, HR, inventory, sales and production | SAP, Oracle ERP |

**Read the table as a pyramid.** The **TPS at the bottom generates the data**; **MIS**
summarises it into reports; **DSS** analyses it with models; **EIS** presents it to the board.
The distinction examiners press on is **MIS versus DSS**: **MIS answers "what happened?"
with fixed periodic reports for structured decisions, while DSS answers "what if?"
interactively for semi-structured ones**. **ERP** is different in kind — its selling point is
that **one shared database removes the duplicate, inconsistent data** that separate
departmental systems create. **CRM** (customer relationship management) and **SCM** (supply
chain management) are the two other names in the same family.
Data flows upward: transactions become reports, then analysis, then decisions.

### Common exam traps & quick MCQ facts
- **TPS** = lowest level, records transactions (payroll, billing).
- **MIS** focus = **efficiency**, use = **control**; **DSS** focus = **effectiveness**, use = **planning**.
- DSS handles **semi-structured / unstructured** decisions; MIS handles structured ones.
- DSS three parts = **database, model base, user interface**.
- **What-if analysis** is the hallmark of a DSS.
- **GDSS** = Group Decision Support System.
- Expert system = **knowledge base + inference engine**.
- Bank loan management system = **DSS** example (GfG).
- ERP = **one central database** for all departments; SAP is the best-known vendor.
- Most crucial ERP phase = **gap analysis**; best ERP covers **80–85%** of needs.
- **Exception report** shows only abnormal items.

### How to answer the previous questions
- **"Compare MIS and DSS; role of MIS in banking"** → MIS vs DSS table + the 7-point banking role list.
- **"What is ERP? Implementation challenges"** → GfG definition, modules table, 11-phase list (short), then the challenges list.
- **"What is DSS? Difference between MIS and DSS"** → DSS definition + components + types, then the MIS vs DSS table.
- **"Compare TPS and DSS"** → the TPS vs DSS table with a bank example row.

*Source (GfG): Types Of Information System; Difference between MIS and DSS; Introduction to ERP; ERP Implementation Life Cycle; Decision Support System; Management Information System (search summary) — https://www.geeksforgeeks.org/types-of-information-system/ ; https://www.geeksforgeeks.org/computer-organization-architecture/difference-between-management-information-system-mis-and-decision-support-system-dss/ ; https://www.geeksforgeeks.org/software-engineering/introduction-to-erp/ ; https://www.geeksforgeeks.org/software-engineering/erp-implementation-life-cycle/ ; https://www.geeksforgeeks.org/decision-support-system/ ; https://www.geeksforgeeks.org/management-information-system-mis/. The TPS-vs-DSS table, ESS level, MYCIN, the pyramid diagram and the banking-role points are the writer's own, not from GfG.*

**Previous Written questions:**
- **Comparison between MIS and DSS. What is the roles of MIS in Banking sector?** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 872 (ET: N/A)]*
- **What is ERP? Write down the Implementation Challenges of ERP?** *[BREB Junior Assistant Manager (ICT) 2021 compact it 948 (ET: N/A)]*
- **What is DSS? Write the difference between MIS and DSS.** *[NWPGCL Assistant Engineer (CSE) 2019 compact it 1152 (ET: RUET)]*
- **Compare between TPS and DSS.** *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 compact it 1165-1166 (ET: N/A)]*

## Digital Banking, Electronic Payment Systems & Banking Software (0, 4)

### Digital / electronic banking
- **E-banking** = banking through electronic channels instead of paper and branch visits.
- **Types:** **internet/online banking, mobile banking, ATM, direct deposit, EFT (electronic funds transfer), electronic bill payment, online investing**; also cards, wallets, POS.

- **Simple idea:** your bank comes into your phone. Instead of standing in a queue with a deposit slip, you tap a button and the computer system moves the money.
- **GfG definition:** "Electronic banking is a banking method that relies on electronic technology to conduct financial transactions, replacing traditional paper-based processes."

#### The 7 types of e-banking (GfG) — one line each
| # | Type | What it means | Example |
|---|---|---|---|
| 1 | **Online (internet) banking** | Manage the account from a website: balance, statements, bill pay, transfer | Log in to the bank's web portal |
| 2 | **Mobile banking** | Same services on a smartphone app; often biometric login | Bank app with fingerprint login |
| 3 | **ATM banking** | 24/7 cash withdrawal, deposit, balance enquiry; newer cardless withdrawal | Withdraw cash at midnight |
| 4 | **Direct deposit** | Salary or government benefit is put straight into the account, no cheque | Monthly salary credit |
| 5 | **EFT (Electronic Funds Transfer)** | Move money between accounts/banks electronically using cards or codes | NPSB, BEFTN, RTGS transfers |
| 6 | **Electronic bill payment** | Pay utility bills online; schedule or repeat payments | Electricity bill every month |
| 7 | **Online investing** | Buy shares, bonds, mutual funds online | Online brokerage account |

#### Features of e-banking (GfG)
| Feature | Meaning |
|---|---|
| Convenience | Anytime, anywhere access; no branch visit |
| Cost-effectiveness | Lower transaction and travel cost |
| Accessibility | No geographic limit |
| Efficiency | Automatic scheduled payments and recurring transfers |
| Security | Encryption, multi-factor authentication (MFA), real-time fraud monitoring |
| Enhanced services | Bill pay, loans, transfers and investment in one platform |
| Fewer errors and fraud | Automation cuts human error; alerts expose suspicious activity |

#### Advantages and disadvantages of e-banking (GfG)
| Advantages | Disadvantages |
|---|---|
| Access to money and account information any time | **No personal relationship** with bank staff |
| **Equity** — reaches underserved people (financial inclusion) | Less flexibility for complex or sensitive matters |
| **Paperless** — online statements, eco-friendly | **Tech disruptions** — maintenance, cyberattacks, internet outage |
| Better rates, lower fees (low overhead) | **Identity theft** — phishing, malware, data breaches |
| Better online experience (good apps/tools) | Needs digital literacy and a device |

(last disadvantage row not from GfG)

### Digital vs traditional banking (written)
| Point | Traditional | Digital |
|---|---|---|
| Access | Branch hours | 24/7 anywhere |
| Cost | Higher | Lower per transaction |
| Speed | Slow | Instant |
| Paper | Much | Little |
| Personal touch | High | Low |
| Risk | Cash/branch | Cyber fraud, phishing |

### How digital banking promotes financial inclusion
- Reaches **rural/underserved people** without branches (mobile banking, agent banking), lets people with small balances open accounts, gives safe savings and payment tools, cuts travel cost, and brings women and small businesses into the formal system.

### Electronic Payment System (EPS) (written)
- **EPS** = moving money from **payer to payee electronically** without cash or cheque.
- **Parties:** customer, merchant, **issuing bank**, **acquiring bank**, **payment gateway**.
- **Flow of an online card payment:** customer pays on the merchant site → gateway collects details → sent to bank → bank checks balance and approves → merchant accepts → bank settles with the gateway and merchant → confirmation shown. (gateway steps: GfG)
```
Customer -> Merchant site -> Payment gateway -> Issuing bank
   ^                                                |
   +----------- approval / receipt <----------------+
```
- **Five types of EPS:** (1) **Credit/debit cards**, (2) **Mobile financial services / wallets** (bKash, Nagad, Rocket), (3) **Internet/net banking and EFT**, (4) **Payment gateways / online payment**, (5) **UPI/QR and POS**; also e-cheque, e-cash, ATM. (Bangladesh examples are not from GfG; UPI is a GfG example from India.)
- **Security of gateways:** SSL/TLS, **PCI DSS**, tokenization, AVS, 3-D Secure.

### Payment gateway in more detail (GfG)
- **Definition:** a **merchant service and interface** that collects the customer's payment information and **authorizes card or direct payments** for online shops. Example: **PayPal** (Bangladesh example: SSLCOMMERZ — not from GfG).
- **How it works in 3 phases:**
  1. **Collect** — at checkout the customer is sent to the gateway, which takes card / UPI / bank details.
  2. **Verify** — the gateway checks with the customer's bank that the account is valid and the balance is enough.
  3. **Settle** — the bank approves or declines; the merchant accepts or rejects the order; on approval the bank settles with the gateway, the gateway settles with the merchant, and the customer gets a confirmation.

| Type (by provider) | Idea |
|---|---|
| Third-party gateway | Private operator, many payment options, easy integration |
| Bank payment gateway | Run by a bank; high trust and security |

| Type (by payment flow) | Idea |
|---|---|
| **Hosted** | Customer is redirected to the provider's page; provider handles everything (most secure for the merchant) |
| **Self-hosted** | Merchant collects card details on its own page, then sends them to the gateway (faster checkout) |
| **API-hosted** | Merchant collects and processes via the gateway's API |
| Local bank integration | Entry-level, basic features |
| Off-website | Alternative methods such as UPI and wallets |

- **Security features:** **SSL/TLS** (encrypts data in transit), **PCI DSS** (card-data security standard), **tokenization** (replace card number with a surrogate token), **AVS** (Address Verification Service, checks the cardholder), **3-D Secure** (extra step with three domains: acquirer, issuer, interoperability — e.g. OTP).
- **Cost:** the seller pays a percentage of each sale called **MDR (Merchant Discount Rate)** or **TDR (Transaction Discount Rate)**; GfG gives a general average around **2.8%**.
- **Benefits:** high success rate, security, customer trust, speed and simplicity.

### Worked examples — which channel to use (not from GfG)
- **Case 1 (online purchase, Tk 2,000):** customer pays by debit card on a shop's site → gateway (hosted page) encrypts with TLS → issuing bank checks balance, sends OTP (3-D Secure) → approved → acquiring bank credits the merchant later (minus MDR). If MDR = 2%, merchant receives 2,000 − 40 = **Tk 1,960**.
- **Case 2 (urgent Tk 50 lakh to a supplier):** use **RTGS** — gross, real-time, high value.
- **Case 3 (salary to 500 staff):** use **BEFTN** — batch, cheap, bulk.
- **Case 4 (Tk 5,000 to a friend in another bank at 11 pm Friday):** use **NPSB** — instant, 24/7.

### Common exam traps & quick MCQ facts
- **EFT** = Electronic Funds Transfer; **EPS** = Electronic Payment System.
- **RTGS** = Real Time **Gross** Settlement — each transaction settled individually, not netted.
- **BEFTN** works in **batches** → not instant; **NPSB** is instant and 24/7.
- **NPSB** = National Payment Switch Bangladesh, run by **Bangladesh Bank**.
- **CBS** = Core Banking System → "Anywhere Banking"; one central database.
- **ATM** = Automated Teller Machine; **POS** = Point of Sale.
- **PCI DSS** = Payment Card Industry Data Security Standard.
- **3-D Secure** adds an extra authentication step (OTP/password) for card-not-present payments.
- **Tokenization** replaces the card number with a token; **encryption** scrambles it.
- **MDR / TDR** = fee the merchant pays per transaction.
- **Issuing bank** = customer's bank (issues the card); **acquiring bank** = merchant's bank.
- Mobile financial services in Bangladesh: **bKash, Nagad, Rocket** (not from GfG).
- Three CRM types: **operational, analytical, collaborative**.
- e-Banking's biggest disadvantage in MCQs: **security risk (phishing, identity theft)**.

### How to answer the previous questions
- **"Transformative power of ICT with ten innovative applications for online banking"** → 2-line intro (24/7, paperless, inclusion) + the 10-point list (mobile app, QR payment, e-KYC, chatbot, biometric login, instant transfer via NPSB, online loan, card controls, AI fraud detection, open APIs) + 2-line conclusion.
- **"List banking software used in Bangladesh + essential features"** → names (Flora, T24, Finacle, FLEXCUBE, BankUltimus) + features list (security, availability, real-time, audit trail, reporting, integration, scalability, UI, backup).
- **"What is digital banking? How does it differ from traditional? How does it promote financial inclusion?"** → GfG definition + 7 types table + the digital vs traditional table + the inclusion bullet (equity advantage).
- **"Define EPS with diagram; name 5 types"** → definition + parties + the flow diagram (ASCII or mermaid) + the five types list; add the security line for extra marks.

### Banking software and features (written)
- **Software in Bangladesh (bank answer, not from GfG):** Flora Bank, Temenos T24, Finacle, Oracle FLEXCUBE, BankUltimus, local core-banking suites.
- **Essential features:** security (encryption, MFA), high availability, real-time processing, audit trail, regulatory reporting, integration (ATM, POS, mobile), scalability, easy UI, backup/disaster recovery.
- **Ten innovative uses of ICT in online banking (bank answer):** mobile app, QR payment, e-KYC, chatbot, biometric login, instant fund transfer, online loan application, card controls, AI fraud detection, open APIs/fintech.

### Cashless payment types (GfG)
- **Mobile banking, digital banking, payment gateways (PayPal, Paytm, RazorPay), UPI, digital wallets, Point of Sale (PoS).**

| Step | Who | What moves |
|---|---|---|
| 1 | **Customer → Merchant** | card or wallet details entered at checkout |
| 2 | **Merchant → Payment gateway** | the encrypted authorisation request |
| 3 | **Gateway → card network → Issuing bank** | "does this customer have the funds, and is this card valid?" |
| 4 | **Issuing bank → Gateway** | **approved** or **declined** (this is the **authorisation**) |
| 5 | **Gateway → Acquiring bank → Merchant** | the merchant is told, and the money is **settled** into their account later (usually T+1 to T+3) |

**The two banks are the part people confuse:** the **issuing bank** is the **customer's**
bank, which issued the card and actually holds the money; the **acquiring bank** is the
**merchant's** bank, which receives it. Note also that **authorisation and settlement are
separate events** — the approval is instant, the money moves later.

**In Bangladesh:** **MFS (Mobile Financial Services)** — **bKash, Nagad, Rocket, Upay** —
dominate retail payments; the interbank infrastructure run by **Bangladesh Bank** is
**BACH** (cheque clearing), **BEFTN** (bulk electronic fund transfer, next-day), **RTGS**
(real-time gross settlement, used for large-value and instant transfers) and **NPSB**
(the National Payment Switch, which is what lets one bank's card work in another bank's ATM).
Card security terms worth knowing: **EMV chip**, **3-D Secure / OTP**, **PCI-DSS** compliance,
and **tokenisation**, which replaces the real card number with a substitute.
The gateway carries the request to the customer's bank and brings back approval.

### RTGS (Real Time Gross Settlement) (Huo Academy)
- **RTGS** = electronic funds transfer system used by banks to transfer money **instantly and individually** from one bank account to another. Used mainly for **high-value transfers**.
- **Key features:** **Real time** (no waiting for batch processing); **Gross settlement** (each transaction settled one-to-one, not grouped); **high-value transfers**; **safe and secure** (operated through central banking systems).
- **How it works:** (1) sender requests transfer through bank branch or online banking → (2) bank sends instruction to the central payment system → (3) amount is transferred instantly to the beneficiary bank → (4) receiver gets funds, usually within minutes.
- **Advantages:** fast transfer; secure; suitable for urgent/high-value transactions; available through internet banking.
- **Disadvantages:** high minimum transfer amount; transaction charges (vary by bank); needs accurate information (account number / IFSC / SWIFT code); limited banking hours in some cases; no easy cancellation once processed; needs internet/banking access; server or network problems may cause delay.
- **Example:** a company must pay 10 lakh BDT urgently to a supplier — RTGS is preferred because the money reaches the supplier's account almost immediately.

### NPSB (National Payment Switch Bangladesh) (Huo Academy)
- **NPSB** = centralized electronic payment network operated by **Bangladesh Bank**; it sits between the sender bank and the receiver bank.
- **How it works:** (1) customer gives a transfer request through mobile banking, internet banking or ATM/POS → (2) sender bank sends the request to the NPSB network → (3) NPSB checks account information, bank information and transaction validity → (4) NPSB forwards the request to the receiver bank → (5) receiver bank credits the beneficiary account instantly → (6) confirmation message goes to both parties.
- **Why used:** to provide fast interbank transactions; to connect all banks under one payment network; to support digital banking in Bangladesh.
- **Advantages:** instant fund transfer; available 24/7; easy ATM and POS transactions; supports online banking; fast and secure.
- **Disadvantages:** network/server issues may interrupt service; transfer limits may exist; requires internet or digital banking access; sometimes transaction charges apply.
- **Example:** a Dutch-Bangla Bank customer transfers money instantly to a BRAC Bank account using mobile banking through NPSB.

### BEFTN (Bangladesh Electronic Funds Transfer Network) (Huo Academy)
- **BEFTN** = electronic fund transfer system operated by **Bangladesh Bank**; it works in **batches**, so it is **not instant**.
- **How it works:** (1) customer or organization submits transfer instruction to the bank → (2) sender bank collects many transactions in a batch → (3) the batch file is sent to the BEFTN system → (4) BEFTN processes and sorts transactions bank-wise → (5) Bangladesh Bank settles the transactions → (6) receiver bank receives the instruction → (7) money is deposited into beneficiary accounts.
- **Why used:** salary payments; utility bill payments; government payments; bulk fund transfer.
- **Advantages:** low transaction cost; safe and reliable; good for bulk payments; reduces paper cheque usage.
- **Disadvantages:** not instant; takes several hours or one business day; depends on banking schedule; delays may occur during holidays.
- **Example:** a company sends salaries to 500 employees' bank accounts through BEFTN.

| Point | RTGS | NPSB | BEFTN |
|---|---|---|---|
| Processing | Real time, one-by-one (gross) | Instant switch between banks | Batch processing |
| Speed | Within minutes | Instant, 24/7 | Several hours to one business day |
| Typical use | High-value, urgent transfers | Everyday interbank, ATM/POS, mobile/internet banking | Salary, bills, government and bulk payments |
| Operated by | Central banking system | Bangladesh Bank | Bangladesh Bank |

### HRMS (Human Resource Management System) in Banking (Huo Academy)
- **HRMS** = software system used by banks to manage employee-related activities digitally and efficiently.
- **How it works:** (1) employee information is stored in the HRMS database → (2) employees log in to the HRMS portal/app to apply for leave, check salary slips, view attendance and update personal information → (3) the HR department monitors and manages recruitment, promotions, payroll, performance evaluation and training → (4) the system automatically generates reports and updates records.
- **Why used in banking:** to automate HR activities; to reduce paperwork; to manage thousands of employees efficiently; to improve employee monitoring and performance management.
- **Main functions:** payroll management, attendance management, leave management, recruitment, performance evaluation, training management.
- **Advantages:** saves time and cost; reduces manual paperwork; fast payroll processing; easy attendance and leave management; improves data accuracy; better performance tracking; secure employee database.
- **Disadvantages:** high installation and maintenance cost; requires technical knowledge; system failure may disrupt operations; data security risks if poorly managed; employee training is needed.
- **Example:** a Pubali Bank PLC employee applies for leave through the bank's HRMS portal; the manager approves it online and the leave record updates automatically.

### Core Banking System (CBS) (Huo Academy)
- **CBS** = centralized banking system that lets customers access banking services from **any branch** of the bank ("Anywhere Banking"). All branches, ATM, internet banking and mobile banking connect to one **central server/database**.
- **How it works:** (1) all branches connect to a central server/database → (2) customer account information is stored centrally → (3) a transaction request (deposit, withdrawal, fund transfer, loan payment) goes to the CBS server → (4) CBS processes and updates the transaction instantly → (5) updated information is available in all branches and digital channels.
- **Why used:** to centralize banking operations; to provide "Anywhere Banking"; to improve transaction speed and accuracy; to support ATM, internet banking and mobile banking.
- **Main functions:**

| Function | Purpose |
|---|---|
| Account Management | Maintain customer accounts |
| Deposit & Withdrawal | Process transactions |
| Fund Transfer | Transfer money between accounts |
| Loan Management | Handle loans and installments |
| ATM Integration | Support ATM services |
| Online Banking | Support internet/mobile banking |

- **Advantages:** banking from any branch; faster transactions; real-time account update; better customer service; supports online and mobile banking; reduces paperwork; centralized data management.
- **Disadvantages:** high setup and maintenance cost; server/network failure can affect all branches; cybersecurity risks; requires skilled IT support; system upgrade can be complex.
- **Example:** a customer opens an account at the Janata Bank PLC Dhaka branch but withdraws money from the Chattogram branch using the same account through CBS.

### Customer Relationship Management (CRM) in Banking (Huo Academy)
- **CRM** = system used by banks to manage customer information, communication, services and relationships effectively.
- **Three types of CRM:**

| Type | Purpose | Key activities | How it helps | Example |
|---|---|---|---|---|
| **Operational CRM** | Manages daily customer operations | Sales automation, customer service, marketing automation | Better communication with customers | Auto SMS alerts and loan offers |
| **Analytical CRM** | Analyzes customer data and behavior | Data analysis, behavior tracking, market trend analysis | Better decisions and personalized offers | Offer suitable credit cards or loans |
| **Collaborative CRM** | Shares customer info across departments | Information sharing, customer communication, department coordination | Faster and better customer service | Share complaint info for quick solution |

- **How CRM works:** (1) collect customer information (name, contact details, account history, transaction behavior, loan and service records) → (2) store data in a centralized CRM system → (3) employees use CRM to provide support, track activities and offer suitable products → (4) analyze customer behavior and preferences → (5) send personalized offers (loan offers, credit card offers, SMS/email notifications, personalized services).
- **Why used in banking:** to improve customer satisfaction; to build long-term relationships; to increase sales of banking products; to provide personalized services.
- **Main functions:**

| Function | Purpose |
|---|---|
| Customer Data Management | Store customer information |
| Customer Support | Handle complaints and queries |
| Marketing | Promote banking products |
| Sales Management | Increase product sales |
| Customer Analysis | Understand customer behavior |

- **Advantages:** better customer service; faster problem resolution; personalized product offers; improves customer retention; centralized customer information; helps marketing and sales.
- **Disadvantages:** high implementation cost; requires employee training; data privacy and security risks; system complexity; wrong data may affect service.
- **Example:** a customer of Eastern Bank PLC frequently uses credit card services; the bank's CRM analyzes the behavior and automatically offers a premium credit card and loan package.

*Source (Huo Academy, huoacademy.com): Digital Banking notes — RTGS, NPSB, BEFTN, HRMS, CBS, CRM (pages 1–6).*

*Source (GfG): Electronic Banking (e-Banking); Payment Gateway; What is Cashless Payment System — https://www.geeksforgeeks.org/finance/electronic-banking-e-banking-types-features-advantages/ ; https://www.geeksforgeeks.org/blogs/payment-gateway/ ; https://www.geeksforgeeks.org/blogs/what-is-cashless-payment-system/ ; https://www.geeksforgeeks.org/computer-networks/e-commerce/. The worked channel examples and SSLCOMMERZ are the writer's own (not from GfG). Bangladesh-specific software/EPS types and the ten ICT innovations come from the question bank, not GfG.*

**Previous Written questions:**
- **Describe the transformative power of ICT with ten innovative applications for the online banking system.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 304 (ET: BIBM)]*
- **Make a list of banking software used in Bangladesh. List the essential features for successful Banking Software and Apps.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 986-987 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **What is digital banking and how does it differ from traditional banking? How can digital banking promote financial inclusion?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 554 (ET: BIBM)]*
- **(a) Define Electronic Payment System (EPS) with necessary diagram. Name 5 types of EPS.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 486 (ET: N/A)]*

## Operating System: Functions & Types (0, 0)

**Why it may come in exams:** Software-types questions already ask "which is an OS?" and "most used OS". The next natural question is "what does an OS do?" and "types of OS".

### What is an OS?
- **Simple idea:** the OS is the **manager of a hotel**. Guests (programs) never go into the kitchen or the power room themselves; they ask the manager, and the manager shares the rooms (memory), the staff (CPU) and the facilities (devices) fairly.
- **Definition (GfG):** an Operating System is **intermediary software between users and computer hardware** that provides an environment in which programs can run efficiently.
- Software that sits **between the user/apps and the hardware** and manages resources. Examples: Windows, Linux, macOS, Android.
- **What the OS does in one line each (GfG overview):**
  - manages **all resources** (CPU, memory, files, devices);
  - gives **services** to user programs (system calls);
  - **monitors** running programs to stop errors and misuse;
  - gives a **user interface** (CLI or GUI) and hides hardware complexity;
  - supports **two modes** — user mode and kernel mode.

#### Kernel and shell (not from GfG)
| Part | Role | Example |
|---|---|---|
| **Kernel** | Core of the OS, always in memory, talks directly to hardware | Linux kernel, Windows NT kernel |
| **Shell** | Interface that takes user commands and passes them to the kernel | bash, PowerShell, Windows Explorer (GUI shell) |
| **System call** | The "door" a program uses to ask the kernel for a service | `open()`, `read()`, `fork()` |

### Functions
| Function | What it does |
|---|---|
| **Process management** | Create, schedule (Round Robin, Priority), stop programs; handle deadlock |
| **Memory management** | Allocate/free RAM, protect programs, **virtual memory** |
| **File management** | Create, read, write, delete files; folders; permissions |
| **Device management** | Drivers, buffering, **spooling** (print queue) |
| **Security/protection** | Login (authentication), access control |
| Others | Performance monitoring, error logging, job accounting |

#### Each function in more detail (GfG)
1. **Process management** — a process is a program in execution. The OS does:
   - **Scheduling:** decides which process gets the CPU next (Round Robin, Priority, FCFS, SJF).
   - **Synchronization:** locks, semaphores, monitors stop **race conditions**.
   - **Deadlock handling:** detect / prevent processes waiting for each other forever.
   - **IPC (Inter-Process Communication):** shared memory or message passing.
2. **Memory management** — controls primary and secondary memory:
   - allocation and de-allocation; **protection** (one process cannot touch another's memory);
   - **virtual memory** (uses disk to run programs larger than RAM);
   - **fragmentation** handling through **compaction**; disk free-space management and backup.
3. **File system management** — attributes (name, type, size, permissions), types (text, binary, executable), operations (create, read, write, delete), access methods (**sequential, direct, indexed**).
4. **Device (I/O) management** — **device drivers** (bridge between hardware and OS), **buffering and caching** (match speed of slow and fast devices), **spooling** ("the OS places print jobs in a spool, allowing the CPU to continue other tasks while the printer works through the queue").
5. **Protection and security** — access control, **authentication** (password, biometrics), resource protection, defence against malware, denial-of-service and data theft.
6. **Additional (GfG):** **performance monitoring** (find bottlenecks), **job accounting** (record who used how much), **error detection** (logs, traces, dumps).

![Functions of an operating system arranged around a centre: process management, memory management, file management, device management, command interpreter system, network management, security management and secondary storage management](images/os-functions-gfg.webp)

*Everything the OS is responsible for, in one place — and this list *is* the standard exam answer to "functions of an operating system". **Process management**: creating, scheduling and ending processes, handling context switches and deadlocks. **Memory management**: allocating and freeing RAM, paging, segmentation, virtual memory. **File management**: directories, permissions, open/read/write/close. **Device management**: drivers, buffering and spooling, treating every device through one interface. **Secondary storage management**: free-space tracking and disk scheduling. **Security and protection**: authentication and access control, keeping one process out of another's memory. **Network management**: the protocol stack and connections. **Command interpreter (the shell)**: the layer that actually takes your commands. Underneath all of this the OS is doing one job — acting as a **resource manager** so that many programs can share one machine. (Diagram: GeeksforGeeks, "Introduction of Operating System".)*
The OS is the manager of the computer. Every request goes through it.

### Types
| Type | Idea | Example |
|---|---|---|
| **Batch** | Jobs grouped, run without user | Payroll, billing |
| **Multiprogramming** | Many programs in memory to keep CPU busy | Banking servers |
| **Time-sharing (multitasking)** | Each task gets a small **time slice** | Windows, Unix |
| **Multiprocessing** | Two or more CPUs | Linux, macOS |
| **Distributed** | Many computers act as one | LOCUS, Amoeba |
| **Network OS** | Server manages users/files | Windows Server |
| **Real-time** | Strict time limits (hard/soft) | Robots, medical imaging |
| **Mobile** | Phones, touch | Android, iOS |

#### Each type with advantages and disadvantages (GfG)
| Type | How it works | Advantages | Disadvantages | Use / examples |
|---|---|---|---|---|
| **Batch** | Similar jobs are grouped and run one after another with **no user interaction** | Less idle time, good for repetitive jobs, higher throughput | CPU idle during I/O, **long response time**, no live feedback | Insurance claims, library records, stock reports |
| **Multiprogramming** | Several programs sit in memory; when one waits for I/O, CPU switches to another | Better CPU use, jobs run concurrently | Complex design, security issues, needs more memory | Banking systems, railway servers, billing machines |
| **Time-sharing / multitasking** | **Round robin** — each task gets a fixed slice called a **quantum** | Fair CPU share, little idle CPU | One failure affects all users, security and data-sharing risk | IBM VM/CMS, TSO, Windows Terminal Services |
| **Multiprocessing** | **More than one CPU** runs processes in parallel | Speed, **fault tolerance** (one CPU fails, others go on) | Costly hardware, complex OS | UNIX, Linux, macOS |
| **Distributed** | Many **independent computers** over a network act as one system | One failure does not stop others, easy to scale, fast | Network dependency, no standard, costly | LOCUS, MICROS, Amoeba |
| **Network OS** | Runs on a **server**, manages users, data, security for a private network | Central management, easy upgrades, remote access | Expensive server, server dependency, frequent updates | Windows Server 2003, UNIX/Linux, Mac OS X |
| **Real-time (RTOS)** | Response time is **very small and fixed** | Max device use, error-free, good memory management | Few tasks at once, complex algorithms | Scientific experiments, medical imaging, robotics |
| **Mobile** | Built for phones and tablets | Easy touch UI, huge app stores, many connectivity options | Battery limits, malware/phishing, **fragmentation** (Android) | Android, iOS, BlackBerry |

- **Hard real-time:** a missed deadline is a failure — **airbags**, parachute systems.
- **Soft real-time:** small delay is acceptable — **multimedia, online gaming**.

### Multiprogramming vs multitasking vs multiprocessing vs multithreading (GfG)
| Term | Core idea | CPUs | Key word |
|---|---|---|---|
| **Multiprogramming** | Many programs in main memory; when one does I/O, CPU runs another | 1 | Keep CPU busy |
| **Multitasking** | Multiprogramming + **Round Robin**; time slice and **context switching** | 1 | Time sharing |
| **Multiprocessing** | **Two or more CPUs** in one computer; true parallel run | 2+ | Parallelism |
| **Multithreading** | One process has **many threads** sharing the same memory | 1 or more | Threads inside a process |

### Worked example — round-robin time sharing (not from GfG)
- Three tasks P1 = 5 ms, P2 = 3 ms, P3 = 1 ms of CPU work; **quantum = 2 ms**.
- Order of CPU use: P1(0-2) → P2(2-4) → P3(4-5, done) → P1(5-7) → P2(7-8, done) → P1(8-9, done).
- Finish times: P3 = **5**, P2 = **8**, P1 = **9** ms. Every task got the CPU quickly — this is why time-sharing feels "simultaneous".

### Worked example — spooling (not from GfG)
- Three users print 10-page files at once. Without spooling, the second user waits for the printer. With spooling, all three files go to a **disk queue** in seconds, the users continue working, and the printer prints them one by one.

### Popular OS families (not from GfG)
| OS | Developer | Note |
|---|---|---|
| Windows | Microsoft | GUI; most used desktop OS |
| Linux | Linus Torvalds (1991) + community | Open source; servers; base of Android |
| macOS / iOS | Apple | Unix-based (Darwin) |
| Android | Google | Linux kernel; most used mobile OS |
| UNIX | Bell Labs (Ken Thompson, Dennis Ritchie) | Written in C; ancestor of many OS |
| MS-DOS | Microsoft | Single-user, single-tasking, CLI |

### Common exam traps & quick MCQ facts
- OS is **system software**, not application software.
- The OS is loaded after BIOS/UEFI by the **bootloader**.
- **Kernel** = core of the OS; **shell** = command interpreter.
- **Spooling** = Simultaneous Peripheral Operations On-Line; classic use = **print queue**.
- **Virtual memory** uses part of the **hard disk** as extra RAM.
- The time slice in round robin is called a **quantum**.
- Multitasking = multiprogramming **+ time sharing (round robin)**.
- Airbag = **hard** real-time; multimedia/gaming = **soft** real-time.
- LOCUS, MICROS and Amoeba = **distributed** OS examples.
- **MS-DOS** = single-user, single-tasking; **UNIX** = multi-user, multitasking.
- Android is based on the **Linux kernel**.
- **Device driver** = software that lets the OS talk to a hardware device.
- **Deadlock** = processes waiting for each other forever.

### How to answer the previous questions
- No previous questions are attached to this topic yet. Likely patterns:
- **"What is an OS? Write its functions"** → GfG definition + the five-function list (process, memory, file, device, security) + additional functions + the mermaid diagram.
- **"Classify OS / types of OS with examples"** → the types table with one example each; add hard vs soft real-time.
- **"Multiprogramming vs multitasking vs multiprocessing"** → the four-row comparison table.
- **MCQ "Which is not an OS?" / "Android is based on?" / "What is spooling?"** → use the traps list.

*Source (GfG): Functions of Operating System; Types of Operating Systems; Difference between Multiprogramming, multitasking, multithreading and multiprocessing — https://www.geeksforgeeks.org/operating-systems/functions-of-operating-system/ ; https://www.geeksforgeeks.org/operating-systems/types-of-operating-systems/ ; https://www.geeksforgeeks.org/operating-systems/difference-between-multitasking-multithreading-and-multiprocessing/. Kernel/shell table, OS families table and the round-robin and spooling examples are the writer's own (not from GfG).*

## Number Systems & Conversions (Binary, Octal, Decimal, Hexadecimal) (0, 0)

**Why it may come in exams:** One written item asks "(11111110)₂ = ?" and others ask data units and character codes. Number-system conversion is the standard next question.

### What is a number system?
- **Simple idea:** a number system is a set of **symbols (digits)** plus a **base** that tells how much each position is worth. We use base 10 because we have 10 fingers; computers use base 2 because a switch has only **two states — ON (1) and OFF (0)**.
- **GfG:** electronic and digital systems use **decimal, binary, octal and hexadecimal**; octal and hex exist to **write long binary numbers in a short form**.
- **Base (radix)** = number of different digits allowed. Largest digit = base − 1.
- **Positional value:** each position is a power of the base. In 352₁₀, 3 is worth 3 × 10², 5 is worth 5 × 10¹, 2 is worth 2 × 10⁰.

#### General notation (GfG)
```
(N)b = d(n-1) d(n-2) ... d1 d0 . d(-1) d(-2) ... d(-m)

value = d(n-1)×b^(n-1) + ... + d1×b^1 + d0×b^0 + d(-1)×b^-1 + ... + d(-m)×b^-m
```
- **b** = base; **d** = a digit; **n** = number of integer digits; **m** = number of fraction digits.
- Leftmost digit = **MSB** (Most Significant Bit/digit); rightmost = **LSB** (Least Significant).

### The four systems
| System | Base | Digits |
|---|---|---|
| Binary | 2 | 0, 1 |
| Octal | 8 | 0–7 |
| Decimal | 10 | 0–9 |
| Hexadecimal | 16 | 0–9, A–F |

- Hex letters: **A = 10, B = 11, C = 12, D = 13, E = 14, F = 15**.
- **Duodecimal (base 12)** also exists but is rarely used (GfG).

### Conversion methods
| From → To | Method |
|---|---|
| **Decimal → Binary** | Divide by 2, write remainders, read **bottom to top**. Fraction: multiply by 2, take integer part. |
| **Binary → Decimal** | Multiply each bit by 2ⁿ (from right, n = 0) and add. |
| **Decimal → Octal / Hex** | Divide by 8 / 16, read remainders bottom to top |
| **Binary → Octal** | Group bits in **3s** from the right |
| **Binary → Hex** | Group bits in **4s** from the right |
| **Octal / Hex → Binary** | Replace each digit by 3 / 4 bits |
| **Octal ↔ Hex** | Go **through binary** (octal → binary → hex) |

#### Step-by-step rules (GfG)
1. **Integer part, decimal → base b:** divide by b again and again; write each remainder; stop when the quotient is 0; read remainders **bottom to top**.
2. **Fraction part, decimal → base b:** multiply the fraction by b; write the integer part; repeat with the new fraction until it is 0 (or enough digits); read **top to bottom**.
3. **Base b → decimal:** multiply each digit by b^position (0, 1, 2 … to the left of the point; −1, −2 … to the right) and add.
4. **Binary → octal/hex:** group from the point outward (3 bits for octal, 4 bits for hex), pad with leading/trailing zeros, replace each group by one digit.

### Worked examples (GfG)
- (10.25)₁₀ = (1010.01)₂ = (12.2)₈ = (A.4)₁₆.
- (1010.01)₂ → 8 + 2 + 0.25 = **10.25**.
- (111101101)₂ → 111 101 101 = **(755)₈**.
- (1111011011)₂ → 0011 1101 1011 = **(3DB)₁₆**.
- **(3A)₁₆** = 0011 1010.
- **(153)₈** = 001 101 011 = (001101011)₂.
- (12.2)₈ = 1×8 + 2×1 + 2×8⁻¹ = 8 + 2 + 0.25 = **10.25**.
- Quick check: **(11111110)₂ = 128+64+32+16+8+4+2 = 254** (worked by the writer, not from GfG).

#### Detailed working of (10.25)₁₀ → binary (GfG)
```
Integer part 10:            Fraction part 0.25:
10 / 2 = 5  rem 0           0.25 x 2 = 0.50 -> 0
 5 / 2 = 2  rem 1           0.50 x 2 = 1.00 -> 1   (fraction now 0, stop)
 2 / 2 = 1  rem 0
 1 / 2 = 0  rem 1           read top to bottom: .01
read bottom to top: 1010
Answer: (1010.01)2
```

### More worked examples of different exam styles (not from GfG)
1. **Decimal → all bases: 156**
   - Binary: 156→78 r0, 78→39 r0, 39→19 r1, 19→9 r1, 9→4 r1, 4→2 r0, 2→1 r0, 1→0 r1 → **10011100₂**. Check: 128 + 16 + 8 + 4 = 156.
   - Octal: 010 011 100 → **234₈** (2×64 + 3×8 + 4 = 156).
   - Hex: 1001 1100 → **9C₁₆** (9×16 + 12 = 156).
2. **Other base → decimal:** (745)₈ = 7×64 + 4×8 + 5 = 448 + 32 + 5 = **485**; (2F)₁₆ = 2×16 + 15 = **47**.
3. **Decimal fraction → binary:** 0.625 × 2 = 1.25 → 1; 0.25 × 2 = 0.5 → 0; 0.5 × 2 = 1.0 → 1 → **0.101₂**.
4. **Octal → hex:** (234)₈ → 010 011 100 → regroup in 4s: 1001 1100 → **(9C)₁₆**.

### Hex ↔ binary table
| Hex | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | A | B | C | D | E | F |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bin | 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 | 1001 | 1010 | 1011 | 1100 | 1101 | 1110 | 1111 |

### Octal ↔ binary table (GfG)
| Octal | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Bin | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |

### Powers of 2 to remember (not from GfG)
| 2⁰ | 2¹ | 2² | 2³ | 2⁴ | 2⁵ | 2⁶ | 2⁷ | 2⁸ | 2¹⁰ | 2¹⁶ |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 2 | 4 | 8 | 16 | 32 | 64 | 128 | 256 | 1024 | 65536 |

### Signed numbers: 1's and 2's complement (GfG)
- **1's complement:** flip every bit (0 → 1, 1 → 0). 1's complement of 0111 = **1000**.
- **2's complement:** 1's complement **+ 1**. 2's complement of 0111 = 1000 + 1 = **1001**; of 1100 = 0011 + 1 = **0100**.
- Computers store negative integers in **2's complement**; the MSB is the **sign bit** (1 = negative).

| Feature | 1's complement | 2's complement |
|---|---|---|
| Method | Invert all bits | Invert all bits + add 1 |
| Zero | **Two zeros** (+0 = 0000, −0 = 1111) | **One zero** |
| Addition | Needs **end-around carry** | Carry is simply discarded |
| Range (n bits) | −(2ⁿ⁻¹ − 1) to +(2ⁿ⁻¹ − 1) | **−2ⁿ⁻¹ to +(2ⁿ⁻¹ − 1)** |
| 8-bit range | −127 to +127 | **−128 to +127** |
| Use | Rarely used | **Standard in modern systems** |

#### Worked subtraction with 2's complement (8-bit, not from GfG)
- **9 − 5:** 9 = 00001001; −5 = 2's comp of 00000101 = 11111010 + 1 = 11111011. Add: 00001001 + 11111011 = **1** 00000100 → discard carry → **00000100 = 4**.
- **5 − 9:** −9 = 11110111. 00000101 + 11110111 = 11111100 (no carry → result is negative). 2's comp of 11111100 = 00000100 → answer **−4**.

### BCD (Binary Coded Decimal) quick note (not from GfG)
- Each decimal digit is written as its own 4-bit group: **59₁₀ = 0101 1001 (BCD)**, while pure binary of 59 = 111011. Codes 1010–1111 are invalid in BCD.

![The four number systems with their bases: decimal base 10 using digits 0-9, binary base 2 using 0-1, octal base 8 using 0-7, and hexadecimal base 16 using 0-9 and A-F](images/number-system-gfg.webp)

***The base is the number of distinct digits, and the largest digit is always base − 1** — which is why there is no digit 8 in octal and no 2 in binary. The conversions follow mechanically. **Decimal → any base: divide repeatedly by the base and read the remainders bottom-up.** **Any base → decimal: multiply each digit by its positional weight** (base⁰, base¹, base²…) and add. The shortcuts worth memorising, because they save time in the exam: **binary → octal, group the bits in 3s from the right**; **binary → hex, group them in 4s**; and back the other way, expand each octal digit to 3 bits and each hex digit to 4 bits. Octal and hexadecimal exist for exactly that reason — they are **compact shorthand for binary**, since 8 = 2³ and 16 = 2⁴. Worth knowing cold: **A=10, B=11, C=12, D=13, E=14, F=15**, and **(1010)₂ = (12)₈ = (10)₁₀ = (A)₁₆**. (Diagram: GeeksforGeeks, "Number System and Base Conversions".)*
Binary is the base language. Octal and hex are short forms of it.

### Common exam traps & quick MCQ facts
- Base of binary = **2**, octal = **8**, hex = **16**; largest digit in octal = **7**, in hex = **F (15)**.
- Digit **8 or 9 cannot appear** in an octal number; "(128)₈" is invalid.
- 1 octal digit = **3 bits**; 1 hex digit = **4 bits (a nibble)**; 2 hex digits = **1 byte**.
- (11111111)₂ = **255** = (FF)₁₆ = (377)₈.
- (11111110)₂ = **254**; (10000000)₂ = **128**.
- n bits can represent **2ⁿ** values: 0 to 2ⁿ − 1 (unsigned).
- 8-bit signed (2's complement) range = **−128 to +127**.
- 1's complement has **two zeros**; 2's complement has **one**.
- Decimal → binary integer: remainders read **bottom to top**; fraction: integer parts read **top to bottom**.
- Some decimal fractions (e.g. 0.1) give a **non-terminating** binary fraction.
- Hex is used for **memory addresses, colour codes (#FF0000), MAC addresses**.
- BCD uses 4 bits per decimal digit; it is **not** the same as pure binary.

### How to answer the previous questions
- No previous questions are attached to this topic yet; the related written item "(11111110)₂ = ?" lives in the data-units topic. Likely patterns:
- **"Convert (X)₁₀ to binary/octal/hex"** → show the division table, read remainders bottom-up; for hex/octal you may convert to binary first and group.
- **"Convert (X)₂ / (X)₈ / (X)₁₆ to decimal"** → write the positional expansion and add (example 2).
- **"Convert a fraction"** → multiply-by-base method (0.625 example).
- **"Find 2's complement / subtract using 2's complement"** → invert + 1, add, discard carry (9 − 5 and 5 − 9 examples).
- **MCQ "range of 8-bit signed number"** → −128 to +127.

*Source (GfG): Base Conversions for Number System; 1's Complement vs 2's Complement Representation; 1's and 2's complement of a Binary Number — https://www.geeksforgeeks.org/digital-logic/number-system-and-base-conversions/ ; https://www.geeksforgeeks.org/digital-logic/difference-between-1s-complement-representation-and-2s-complement-representation-technique/ ; https://www.geeksforgeeks.org/dsa/1s-2s-complement-binary-number/. The 254 check, the 156/485/47/0.625 examples, the subtraction examples, the powers-of-2 table and the BCD note are the writer's own (not from GfG).*

## Computer Virus, Malware & Antivirus (0, 0)

**Why it may come in exams:** "Full form of VIRUS" and "What is malware?" were asked in the chapter. Types of virus and protection are the natural follow-ups.

### Malware — the big family
- **Simple idea:** malware is any **"bad program"** — like a thief who enters your house. A virus is only one kind of thief; others are worms, Trojans, spies and kidnappers (ransomware).
- **GfG definition:** "Malware (short for **malicious software**) is any program designed to harm, exploit or gain unauthorized access to systems, networks or devices."
- **Malware** = any harmful software. Virus is one kind of malware.

### Virus
- A **virus** is malicious software that **copies itself by attaching to other programs/files** and spreads when the file is run.
- **GfG:** "A virus is a small piece of code hidden inside a normal program. It can make copies of itself and infect other programs."
- **VIRUS full form (GfG):** **Vital Information Resources Under Seize**.
- **Needs a host + user action:** a virus does nothing until the infected file is opened/run (unlike a worm).
- **Damage:** deletes/corrupts files, slows the PC, steals keystrokes, uses memory and bandwidth.
- **Spread by:** email attachments, pirated software, free downloads, infected USB/websites.
- **Virus dropper (GfG):** a program, usually a **Trojan horse**, that installs the virus on the computer.

#### Life cycle of a virus (not from GfG)
1. **Dormant** — sits quietly inside a host file.
2. **Propagation** — copies itself into other files/disks.
3. **Triggering** — a date or event activates it.
4. **Execution** — the payload runs (deletes files, shows message, steals data).

### Types of virus
| Type | Note |
|---|---|
| Boot sector | Infects the start-up sector |
| File virus | Attaches to program files |
| Macro virus | Hides in Word/Excel macros |
| Email virus | Runs via attachment |
| Polymorphic | Changes form to avoid detection |
| Stealth, encrypted, multipartite, resident, direct-action, browser hijacker | Other types |

#### Each virus type in more detail (GfG)
| Type | How it works | Key exam point |
|---|---|---|
| **File (parasitic) virus** | Attaches to **.exe / .com** files; runs first, then gives control back to the program | Most common type |
| **Boot sector virus** | Infects the **boot sector / MBR**; loads into memory **before the OS** | Hard to detect; spreads by USB/disks |
| **Macro virus** | Written in **Visual Basic (VBA)**; lives in Word/Excel files; runs when the document opens | Spreads via documents and email |
| **Source code virus** | Changes source code files; becomes active on compile/run | Targets developers |
| **Polymorphic virus** | Uses a **mutation engine**; **signature changes** each copy, function stays the same | Beats signature-based antivirus |
| **Encrypted virus** | Body is scrambled; a small decryptor unlocks it at run time | Hides from scanners |
| **Email virus** | Inside attachments or links | Activates on open/click |
| **Stealth virus** | Hides changes; shows a clean copy of files to the antivirus | "Hides from antivirus" |
| **Tunneling virus** | Attaches to drivers/interrupt handlers to block antivirus | Persistent |
| **Multipartite virus** | Infects **many areas at once** — files, boot sector, memory | Hard to remove |
| **Armored virus** | Protects itself from analysis (obfuscation) | Resists reverse engineering |
| **Browser hijacker** | Changes browser settings; redirects to bad sites | Home page changes by itself |
| **Memory resident virus** | Stays in **RAM** after running | Infects files as they open |
| **Direct action virus** | Acts only when run; infects files in a folder, then exits | Not memory resident |
| **Overwrite virus** | Overwrites file content | Permanent data loss |
| **Directory (cluster) virus** | Changes file path/directory entries | Files cannot be found |
| **Companion virus** | Makes a same-name file with another extension, e.g. **Hello.com beside Hello.exe** | Virus runs instead of the program |
| **FAT virus** | Damages the **File Allocation Table** | Files lost, system may fail |

### Malware types
| Malware | What it does |
|---|---|
| **Virus** | Copies itself into files |
| **Worm** | Spreads by itself over a network |
| **Trojan** | Fake useful program that opens a back door |
| **Ransomware** | Locks files and asks for money (WannaCry) |
| **Spyware** | Secretly watches you |
| **Adware** | Unwanted ads |
| **Botnet** | Network of hijacked machines |
- Famous: Morris worm 1988, ILOVEYOU 2000, Stuxnet 2010, WannaCry 2017.

#### Malware types explained (GfG)
- **Botnet:** many infected devices ("bots/zombies") controlled by one attacker; used for **DDoS** and spam without the owner knowing.
- **Spyware:** secretly records activity — passwords, browsing history, personal data. A **keylogger** is a spyware that records keystrokes (not from GfG).
- **Adware:** shows unwanted ads and tracks behaviour to target ads.
- **Ransomware:** **locks or encrypts files and demands money**; "one of the most dangerous types of malware".
- **Trojan horse:** looks like a useful program; once installed it gives the attacker access/control. It **does not replicate**.
- **Worm:** **self-replicating**, spreads across networks **without user action**, eats bandwidth and resources.
- **Rootkit:** hides deep in the system to keep attacker access (GfG lists it as a malware example).

#### Real-world examples (GfG)
| Type | Example | Impact |
|---|---|---|
| Ransomware | **WannaCry (2017)** | Encrypted hundreds of thousands of systems; hit hospitals |
| Worm | **Stuxnet** | Attacked industrial (nuclear) control systems |
| Trojan | **Emotet** | Became a platform delivering ransomware |
| Spyware | **Pegasus** | Monitored journalists and officials |

### Virus vs worm vs Trojan (exam favourite, not from GfG except the definitions)
| Point | Virus | Worm | Trojan |
|---|---|---|---|
| Needs a host file? | **Yes** | No (standalone) | No (pretends to be a program) |
| Self-replicates? | Yes | **Yes, by itself** | **No** |
| Needs user action? | Yes (run the file) | **No** | Yes (user installs it) |
| Spreads through | Infected files | Networks | Downloads, fake software |
| Main harm | Corrupt files | Network slowdown, resource use | Back door, data theft |

### Virus vs malware (GfG)
| Category | Virus | Malware |
|---|---|---|
| Full form | Vital Information Resources Under Seize | **Malicious Software** |
| Meaning | Executable code attached to files; can modify/delete data | Any program for unauthorized access/harm |
| Types | Resident and non-resident | Viruses, worms, Trojans, ransomware, spyware |
| Protection | Antivirus | Anti-malware |
| Relation | **Virus is a type of malware** | Malware is the umbrella term |

### Signs of infection (GfG)
- Slow performance, programs open slowly, frequent freezing or crash.
- **Browser redirects** and constant **pop-up ads**.
- **Fake warnings** asking for payment ("your PC is infected, pay now").
- Startup/shutdown problems; unexpected restarts.
- Emails sent from your account without you; security tools turned off by themselves.

### Antivirus — how it detects (GfG)
- **Antivirus** = a program that **searches for, detects, prevents and removes** software infections; modern ones also catch worms, adware and other threats.
- **Signature-based detection:** compares files with a **database of known malware signatures** (unique code strings). Fast and accurate for known malware, but **cannot catch new (zero-day) malware** — so the database must be **updated** regularly.
- **Heuristic detection:** studies code structure and behaviour patterns to spot **suspicious** programs; catches **new/unknown** threats but may give **false positives**.
- **Sandbox (dynamic) analysis:** runs the suspicious file in an **isolated virtual machine** and watches what it does (file changes, registry, network).
- Antivirus scans files against a database of known malware and blocks/removes them.
- **Quarantine** = moving a suspicious file into a locked area so it cannot run, before deleting/cleaning it.
- **Examples (GfG):** Avast, Bitdefender, Kaspersky, Norton, Malwarebytes, SentinelOne, Microsoft MSRT; Windows Defender is built into Windows (not from GfG).

#### Malware removal steps (GfG)
1. Install a trusted anti-malware tool (e.g. Malwarebytes).
2. **Update the definitions.**
3. Run a **full system scan**.
4. Review detected threats.
5. **Quarantine** suspicious files.
6. Delete or clean the confirmed ones.
7. Restart if asked.
8. Scan again to confirm.

### Protection
- Install and update **antivirus**; update OS; do not open unknown attachments; strong passwords; **backups**; download from official sites; disable auto-run on USB.
- **GfG prevention checklist:**
  - **Email:** verify the sender, do not click unknown links/attachments, never send personal data on request.
  - **Browsing:** visit trusted sites only, prefer **HTTPS**.
  - **System:** install OS and software **patches** regularly.
  - **Devices:** disable **auto-run**, scan USB drives before use.
  - **Apps:** download only from official sources; avoid suspicious pop-ups.
  - **Network:** protect Wi-Fi with a strong password; use a **firewall** (firewall not from GfG).

![Types of malware with one-line effects: botnets turn your PC into a zombie, spyware steals your data, adware spams you with ads, ransomware blackmails you, trojans sneak malware onto your PC, and worms spread across computers](images/malware-types-gfg.webp)

*The whole malware family with the damage each one does. The distinctions that get asked: a **virus attaches to a host file and needs the user to run it**; a **worm is standalone and spreads by itself across the network**, needing no host and no click — which is why worms spread fastest; a **Trojan does not replicate at all**, it just disguises itself as something useful; **ransomware encrypts your files and demands payment**; **spyware watches silently**, **adware floods you with ads**; a **botnet** turns your machine into a remotely controlled **zombie**; and a **rootkit** hides in the OS kernel to conceal itself and other malware, which makes it the hardest to detect. On the defence side: an **antivirus** catches known malware by **signature** (so it needs constant updates and is **blind to a zero-day**) and unknown malware by **heuristic/behaviour analysis**, while a **sandbox** runs a suspicious file in isolation first. (Diagram: GeeksforGeeks, "Malware and its types".)*
Virus is only one member of the malware family.

### Common exam traps & quick MCQ facts
- **VIRUS** = Vital Information Resources Under Seize; **Malware** = Malicious Software.
- First PC virus commonly named: **Brain (1986)**, written in **Pakistan** (not from GfG).
- **Creeper** (1971) is called the first computer worm/virus experiment (not from GfG).
- A **worm** spreads **without user action**; a **virus** needs a host and user action.
- A **Trojan** does **not** replicate.
- **Macro virus** → Word/Excel documents, written in VBA.
- **Boot sector virus** loads **before the OS**.
- **Polymorphic** virus changes its signature every time.
- **Ransomware** = encrypt + demand payment (WannaCry 2017).
- **Botnet** computers are called **zombies**; used for **DDoS**.
- **Keylogger** = records keystrokes (a spyware).
- Signature-based antivirus **cannot** detect zero-day malware; heuristic can (with false positives).
- Antivirus must be **updated** to know new signatures.
- **Firewall ≠ antivirus**: firewall filters network traffic; antivirus scans files.

### How to answer the previous questions
- No previous questions are attached to this topic yet; the related items ("full form of VIRUS", "what is malware?") live in the acronyms topic. Likely patterns:
- **"Full form of VIRUS"** → Vital Information Resources Under Seize.
- **"What is malware? Types"** → GfG definition + the malware table (virus, worm, Trojan, ransomware, spyware, adware, botnet).
- **"Difference between virus and worm / virus and Trojan"** → the virus vs worm vs Trojan table.
- **"How does antivirus work?"** → signature, heuristic, sandbox + update + quarantine.
- **"How to protect a computer from virus?"** → GfG prevention checklist (email, browsing, patches, USB, official apps, backup).

*Source (GfG): What is a Computer Virus; Types of Viruses; Malware and its Types; Difference between Virus and Malware; What is Anti-Malware; Dynamic Malware Analysis (search summaries) — https://www.geeksforgeeks.org/ethical-hacking/what-is-a-computer-virus/ ; https://www.geeksforgeeks.org/computer-networks/types-of-virus/ ; https://www.geeksforgeeks.org/ethical-hacking/malware-and-its-types/ ; https://www.geeksforgeeks.org/computer-networks/difference-between-virus-and-malware/ ; https://www.geeksforgeeks.org/general-knowledge/what-is-anti-malware/ ; https://www.geeksforgeeks.org/ethical-hacking/dynamic-malware-analysis/. Virus life cycle, virus vs worm vs Trojan table, Brain/Creeper facts, keylogger and firewall notes are the writer's own (not from GfG).*

## Cache Memory & Memory Hierarchy (0, 0)

**Why it may come in exams:** Memory questions (RAM, ROM, registers) already appear. Cache and the hierarchy come next; "LRU" appears in the acronym list.

### Cache memory
- **Simple idea:** you keep the **books you use every day on your desk** and the rest in the library. The desk is small but you reach it instantly — that desk is the cache.
- **GfG definition:** "Cache memory is a small, high-speed storage area in a computer. It stores copies of the data from frequently used main memory locations."
- A **small, very fast memory between the CPU and RAM** that keeps copies of **frequently used data**.
- Works because of **locality**: **temporal** (recently used data is used again) and **spatial** (nearby data is used next).
- **Levels:** L1 (in CPU, fastest, smallest), L2, L3.

#### Characteristics (GfG)
- Extremely fast **buffer between RAM and CPU**; holds frequently requested data and instructions.
- **Costlier than main memory, cheaper than CPU registers.**
- Keeps pace with the high-speed CPU.
- Built from **SRAM** (static RAM, flip-flops) — main memory is **DRAM** (capacitors, needs refresh).

#### Cache levels (GfG + not from GfG)
| Level | Where | Size (typical, not from GfG) | Speed |
|---|---|---|---|
| **L1 (primary)** | On the processor chip, inside each core | 32–64 KB per core | Close to register speed |
| **L2 (secondary)** | Between L1 and RAM, usually on-chip | 256 KB – a few MB | Slower than L1 |
| **L3** | Shared by all cores on the chip | Several MB | Slower than L2, faster than RAM |

### Hierarchy
| Level | Memory | Speed | Size |
|---|---|---|---|
| 1 | Registers | Fastest | Smallest |
| 2 | Cache | Very fast | Small |
| 3 | RAM | Fast | Medium |
| 4 | Disk/SSD | Slow | Large |

#### Memory hierarchy in detail (GfG)
- **Why it exists:** fast memory is costly and small; big memory is cheap and slow. The hierarchy **mixes both** so the CPU sees memory that is almost as fast as cache and almost as big as disk.
- **Internal (primary) memory:** registers, cache, main memory — directly accessed by the CPU.
- **External (secondary) memory:** magnetic disk, optical disk, magnetic tape — accessed through I/O modules.
- **Registers** — inside the CPU, usually 16–64 bits, fastest.
- **Cache** — small fast memory close to the CPU.
- **Main memory (RAM)** — SRAM (fast, used for cache) and DRAM (dense, needs refreshing).
- **Secondary storage** — HDD, SSD; large, cheap, slow.
- **Magnetic tape** — used mainly for **backup**; slowest (sequential access).

```
          /\         Registers   -> fastest, smallest, costliest per bit
         /  \        Cache (L1, L2, L3)
        /----\       Main memory (RAM)
       /      \      SSD / Hard disk
      /--------\     Optical disk / Magnetic tape -> slowest, largest, cheapest
```

| Moving DOWN the pyramid | Changes |
|---|---|
| Capacity | **Increases** |
| Access time | **Increases** (slower) |
| Cost per bit | **Decreases** |
| Frequency of CPU access | Decreases |

- **Advantages (GfG):** better performance, cost efficiency, good resource use, keeps hot data near the CPU.
- **Disadvantages (GfG):** complex design, fast parts are expensive, higher latency for data in slow levels, extra management overhead.

### Hit and miss
- **Hit:** data found in cache. **Miss:** not found; fetch from RAM.
- **Hit ratio = hits ÷ (hits + misses)**; **miss ratio = 1 − hit ratio.**
- Example: 90 hits, 10 misses → hit ratio 0.9.
- On a miss, a new cache entry is made and the block is copied from main memory (GfG).

#### Formulas (not from GfG except hit/miss ratio)
- **Average Memory Access Time (AMAT) = Hit time + Miss rate × Miss penalty.**
- **Simultaneous access:** Tavg = H × Tc + (1 − H) × Tm.
- **Hierarchical access (look cache first):** Tavg = H × Tc + (1 − H) × (Tc + Tm).
  - H = hit ratio, Tc = cache access time, Tm = main-memory access time.

#### Worked examples (not from GfG)
1. **Hit ratio from counts:** 450 hits, 50 misses → H = 450 ÷ 500 = **0.9**; miss ratio = **0.1**.
2. **Average access time:** Tc = 10 ns, Tm = 100 ns, H = 0.9.
   - Simultaneous: 0.9 × 10 + 0.1 × 100 = 9 + 10 = **19 ns**.
   - Hierarchical: 0.9 × 10 + 0.1 × (10 + 100) = 9 + 11 = **20 ns**.
   - AMAT form: 10 + 0.1 × 100 = **20 ns** (same as hierarchical).
3. **Benefit of cache:** without cache every access takes 100 ns; with cache only ~20 ns → about **5 times faster**.
4. **Direct-mapped address split:** main memory 64 KB (16-bit address), cache 2 KB, block 16 bytes.
   - Lines = 2 KB ÷ 16 B = 128 → **index = 7 bits**; **offset = 4 bits** (16 bytes); **tag = 16 − 7 − 4 = 5 bits**.

### Mapping
| Method | Idea |
|---|---|
| **Direct** | Each memory block has **one fixed** cache line: line = block mod lines |
| **Fully associative** | Block can go **anywhere**; search all tags |
| **Set associative** | Block goes to a **set**; any line inside the set |
- Replacement: **LRU** (Least Recently Used) removes the block unused for longest.
- **Advantages:** faster than RAM, lower access time. **Disadvantages:** costly, small, volatile.

#### Mapping in detail (GfG)
- **Direct mapping:** **i = j mod m** (i = cache line, j = memory block, m = number of lines). Address = **Tag | Index (line) | Block offset**. Problem: two blocks wanting the same line keep **overwriting** each other → **conflict misses**. Example: 8 blocks, 4 lines → block 4 goes to line 4 mod 4 = **0** and replaces block 0.
- **Fully associative:** any block in any line. Address = **Tag | Offset** (no index). Tag is compared with **all** lines → best hit ratio but **complex, costly search hardware**.
- **k-way set associative:** lines grouped into sets. **v = m ÷ k** sets; **set = j mod v**. Address = **Tag | Set index | Offset**. Example: 4 lines, 2-way → 2 sets; block 0 → set 0, block 1 → set 1, block 2 → set 0. Middle ground: fewer conflict misses than direct, smaller search than fully associative.

| Point | Direct | Fully associative | Set associative |
|---|---|---|---|
| Where a block can go | One line only | Any line | Any line in one set |
| Search cost | Lowest | Highest | Medium |
| Conflict misses | Most | None | Few |
| Hardware cost | Cheapest | Costliest | Medium |

#### Replacement and write policies (not from GfG)
| Policy | Meaning |
|---|---|
| **LRU** | Remove the block **not used for the longest time** |
| **FIFO** | Remove the oldest loaded block |
| **Random** | Remove any block |
| **Write-through** | Write to cache **and** main memory at once (simple, slower) |
| **Write-back** | Write only to cache; update memory when the block is removed (uses a **dirty bit**) |

| Event | What happens | Cost |
|---|---|---|
| **Cache hit** | the CPU asks for data and **finds it in cache** — served immediately | a few nanoseconds |
| **Cache miss** | **not in cache**, so the block is fetched **from RAM into cache**, then given to the CPU | **10-100x slower** |

**Hit ratio = hits ÷ total accesses**, and real systems reach **90-99%**.
**Average access time = (hit ratio x cache time) + (miss ratio x RAM time)** — that formula is
a standard numerical question.

**Why such a small cache works at all** is **locality of reference**, which comes in two
forms: **temporal** (data just used is likely to be used again — a loop variable) and
**spatial** (data near what was just used is likely to be needed — the next array element).
That is also why a miss fetches a whole **block/line**, not one byte.

**Levels:** **L1** is smallest and fastest and sits inside each core (often split into
separate instruction and data caches); **L2** is larger and slower; **L3** is largest and
usually **shared between all cores**. Cache is built from **SRAM**, main memory from **DRAM**.
Two more terms get asked: **mapping** (direct, fully associative, set associative) decides
where a block may sit, and the **write policy** is either **write-through** (update cache and
RAM together — safe, slower) or **write-back** (update cache now, RAM later — faster, and
data is lost on a crash).
The CPU checks cache first. If the data is missing, it is fetched from RAM and kept in cache.

### Common exam traps & quick MCQ facts
- Cache is placed **between the CPU and main memory**.
- Cache is made of **SRAM**; main memory is **DRAM**.
- Fastest memory = **registers**; fastest *non-register* memory = **cache (L1)**.
- Order by speed: **Registers > L1 > L2 > L3 > RAM > SSD > HDD > Tape**.
- Moving down the hierarchy: size up, speed down, **cost per bit down**.
- Cache works because of **locality of reference** (temporal + spatial).
- Loops reuse data → **temporal** locality; arrays read in sequence → **spatial** locality.
- **Hit ratio = hits / total accesses**; miss ratio = 1 − hit ratio.
- **LRU** = Least Recently Used (replacement policy).
- Direct mapping formula: **line = block mod number of lines**.
- Fully associative has **no index field**.
- Cache is **volatile** — data is lost at power off.
- Magnetic tape = **sequential access**, used for backup.

### How to answer the previous questions
- No previous questions are attached to this topic yet. Likely patterns:
- **"What is cache memory? Why is it faster?"** → GfG definition + locality + SRAM + levels table.
- **"Explain the memory hierarchy with a diagram"** → ASCII pyramid + the "moving down" table + advantages.
- **"Find hit ratio / average access time"** → formulas + worked examples 1-2.
- **"Explain cache mapping techniques"** → the three mapping paragraphs + comparison table; add the address-split example for full marks.
- **MCQ "LRU stands for?" / "Which memory is fastest?"** → traps list.

*Source (GfG): Cache Memory in Computer Organization; Memory Hierarchy Design and its Characteristics; Computer Memory — https://www.geeksforgeeks.org/computer-organization-architecture/cache-memory-in-computer-organization/ ; https://www.geeksforgeeks.org/computer-organization-architecture/memory-hierarchy-design-and-its-characteristics/ ; https://www.geeksforgeeks.org/computer-science-fundamentals/computer-memory/. The numeric examples, AMAT formulas, typical cache sizes and the replacement/write-policy table are the writer's own (not from GfG).*

## RAID (Redundant Array of Independent Disks) (0, 0)

**Why it may come in exams:** "RAID" is asked as an acronym (W15, W46) and in server questions. RAID levels are the normal next question.

### Idea
- **Full form:** **R**edundant **A**rray of **I**ndependent (originally *Inexpensive*) **D**isks.
- **Simple idea:** instead of keeping all your money in one pocket, you split it across several pockets (speed) or keep a copy in a second pocket (safety). RAID does this with hard disks.
- **GfG definition:** "RAID is a technique that combines multiple hard drives or SSDs into a single system to improve performance, data safety or both."
- **RAID** joins **several disks** as one to get **speed, safety or both**.
- Techniques: **striping** (split data across disks), **mirroring** (copy), **parity** (extra data to rebuild lost disk).

#### The three building blocks (GfG)
| Technique | What happens | Gives |
|---|---|---|
| **Striping** | Data is split into blocks; blocks go to different disks in parallel | **Speed** |
| **Mirroring** | The same data is written to two (or more) disks | **Safety** (full copy) |
| **Parity** | An extra value computed with **XOR** lets a lost block be rebuilt | Safety with less wasted space |

#### How RAID is judged (GfG)
- **Reliability** — how many disk faults it can survive without data loss.
- **Availability** — fraction of time the system is usable.
- **Performance** — response time and throughput (MB/s, **IOPS**).
- **Capacity** — usable space left after redundancy.

### Levels
| Level | Method | Fault tolerance | Usable capacity | Min disks |
|---|---|---|---|---|
| **RAID 0** | Striping | **None** | N × B (all) | 2 |
| **RAID 1** | Mirroring | Up to N/2 | 50% | 2 |
| RAID 3/4 | Striping + dedicated parity | 1 disk | (N−1) × B | 3 |
| **RAID 5** | Striping + **distributed parity** | **1 disk** | (N−1) × B | 3 |
| RAID 6 | Double parity | 2 disks | (N−2) × B | 4 |
| **RAID 10** | Mirror + stripe | 1 per pair | 50% | 4 |
- **RAID 0:** fastest but one failure loses everything. **RAID 1:** safe but half the space. **RAID 5:** good balance. **RAID 10:** speed + safety, costly (databases).
- **Controllers:** hardware, software, firmware ("fake RAID").
- Parity uses **XOR**.
- N = number of disks, B = capacity (blocks) of one disk.

#### Each level in more detail (GfG)
- **RAID 0 (striping):** blocks 0, 1, 2, 3 form one stripe across the disks; parallel read/write. Easy, full capacity, best speed. **One disk fails → all data lost**; not for critical data.
- **RAID 1 (mirroring):** "each block of data is written to two (or more) disks". Full redundancy, faster reads, easy recovery. Expensive — **50% space overhead**.
- **RAID 2:** **bit-level** striping with **Hamming code** error correction. Strong correction but complex, costly, **rarely used**.
- **RAID 3:** **byte-level** striping with one **dedicated parity disk**. Good for large sequential transfers; slow for small files.
- **RAID 4:** **block-level** striping with one dedicated parity disk. The parity disk becomes a **bottleneck** (every write touches it).
- **RAID 5:** block-level striping with parity **distributed (rotated)** over all disks — no single parity bottleneck. Survives **1** failure; good balance of cost, speed, safety; slower random writes.
- **RAID 6:** like RAID 5 but **two parity blocks** per stripe → survives **2** simultaneous failures; slower writes.
- **RAID 10 (1+0):** first **mirror**, then **stripe** across mirror pairs; min 4 disks; very fast, quick rebuild; best for **databases**; 50% space loss; data lost if **both disks of one pair** fail.
- **RAID 50 (5+0):** stripe across several RAID 5 groups; min **6** disks.
- **RAID 60 (6+0):** stripe across several RAID 6 groups; min **8** disks; very fault tolerant.

#### Full comparison (GfG)
| Level | Technique | Fault tolerance | Usable capacity | Performance |
|---|---|---|---|---|
| RAID 0 | Block striping | 0 disks | N × B | Excellent read/write |
| RAID 1 | Mirroring | Up to N/2 | (N × B)/2 | Good read, average write |
| RAID 2 | Bit striping + Hamming | 1 disk | (N − parity drives) × B | Fast |
| RAID 3 | Byte striping + dedicated parity | 1 disk | (N − 1) × B | Good sequential |
| RAID 4 | Block striping + dedicated parity | 1 disk | (N − 1) × B | Fast reads, parity bottleneck |
| RAID 5 | Block striping + distributed parity | 1 disk | (N − 1) × B | Good read, moderate write |
| RAID 6 | Block striping + double parity | 2 disks | (N − 2) × B | Good read, slower write |
| RAID 10 | Mirror + stripe | 1 per mirror pair | (N × B)/2 | Excellent |
| RAID 50 | Stripe over RAID 5 groups | 1 per group | (N − groups) × B | High |
| RAID 60 | Stripe over RAID 6 groups | 2 per group | (N − 2 × groups) × B | High read, slower write |

#### RAID 5 layout (GfG style)
```
Disk 0   Disk 1   Disk 2
 D1       D3       D5
 D2       D4       D6
 P1       P2       P3      <- parity blocks rotate across disks
```

### How parity rebuilds a lost disk (XOR)
- **GfG rule:** even number of 1s → parity 0; odd number of 1s → parity 1. Example: XOR(0, 0, 0, 1) = **1**.
- **Worked example (not from GfG):** D1 = 1011, D2 = 0110, D3 = 1100.
  - P = 1011 XOR 0110 = 1101; 1101 XOR 1100 = **0001**.
  - Disk 2 dies. Rebuild: D1 XOR D3 XOR P = 1011 XOR 1100 = 0111; 0111 XOR 0001 = **0110** = D2. Data recovered.

### Worked capacity examples (not from GfG)
1. **4 disks × 2 TB:** RAID 0 = **8 TB**; RAID 1 (two mirrored pairs) = **4 TB**; RAID 5 = (4 − 1) × 2 = **6 TB**; RAID 6 = (4 − 2) × 2 = **4 TB**; RAID 10 = **4 TB**.
2. **6 disks × 1 TB:** RAID 5 = **5 TB**; RAID 6 = **4 TB**; RAID 50 (two groups of 3) = (6 − 2) × 1 = **4 TB**.
3. **Which level?** A bank's core-banking database needing speed + safety → **RAID 10**; a file/backup server wanting cheap safety → **RAID 5 or 6**; video editing scratch disk where speed matters and data is copied elsewhere → **RAID 0**.

### RAID controllers (GfG)
| Type | How | Pros / cons |
|---|---|---|
| **Hardware RAID** | Dedicated controller card with its own processor | Fast, reliable; costly |
| **Software RAID** | OS uses the main CPU and RAM | Cheap; lowers system performance |
| **Firmware (fake) RAID** | Built into BIOS/firmware; needs OS driver later | Middle ground |

### RAID is not backup (not from GfG)
- RAID protects against **disk failure** only. Deleting a file, ransomware or fire destroys data on all disks at once — so **backups** (3-2-1 rule) are still needed.
- **Hot spare:** an idle extra disk that automatically replaces a failed one and starts the rebuild.
- **Hot swap:** replacing a failed disk without shutting the server down.

![RAID striping: strips 1, 2 and 3 are read in parallel from three separate RAID disks through a RAID controller and presented to the I/O subsystem as one large-capacity disk](images/raid-parallel-gfg.png)

*The idea behind every RAID level: **several physical disks are presented to the operating system as one logical drive** by the **RAID controller**, and because strips can be read from all of them **in parallel**, throughput multiplies. From there the levels differ only in what they do with the space:

| Level | Technique | Minimum disks | Usable capacity | Fault tolerance |
|---|---|---|---|---|
| **RAID 0** | **striping only** | 2 | **100%** | **none** — one disk dies and *everything* is lost |
| **RAID 1** | **mirroring** | 2 | **50%** | survives one disk per mirror |
| **RAID 5** | striping + **distributed parity** | **3** | **(n-1)/n** | survives **1** disk failure |
| **RAID 6** | striping + **double parity** | **4** | **(n-2)/n** | survives **2** disk failures |
| **RAID 10** | **mirror then stripe** (nested) | **4** | **50%** | fast *and* redundant; the usual choice for databases |

The two traps: **RAID 0 gives speed with no redundancy at all** despite being called RAID, and **RAID is not a backup** — it protects against a *disk* failing, not against deletion, ransomware or fire. (Diagram: GeeksforGeeks, "RAID (Redundant Arrays of Independent Disks)".)*
More redundancy means less usable space and more safety.

### Common exam traps & quick MCQ facts
- RAID = **Redundant Array of Independent (Inexpensive) Disks**.
- **RAID 0** = striping, **no fault tolerance**, fastest, full capacity.
- **RAID 1** = mirroring, 50% capacity.
- **RAID 2** uses **Hamming code** (bit-level).
- **RAID 3** = byte-level, **RAID 4** = block-level, both with a **dedicated** parity disk.
- **RAID 5** = **distributed** parity, minimum **3** disks, survives **1** failure.
- **RAID 6** = **double** parity, minimum **4** disks, survives **2** failures.
- **RAID 10** = mirroring + striping, minimum **4** disks.
- Parity is calculated with **XOR**.
- RAID 5 usable = **(N − 1)** disks; RAID 6 usable = **(N − 2)** disks.
- "Fake RAID" = **firmware** RAID.
- RAID is **not a backup**.

### How to answer the previous questions
- No previous questions are attached to this topic yet; the acronym items (W15, W46) live in the acronyms topic. Likely patterns:
- **"Full form of RAID"** → Redundant Array of Independent Disks.
- **"Explain RAID levels"** → three techniques + the levels table + one line per level.
- **"Compare RAID 0, 1, 5 / RAID 5 vs RAID 6"** → the comparison table; mention capacity formula and fault tolerance.
- **"Calculate usable capacity"** → formulas + worked capacity examples.
- **"Which RAID for a bank database server?"** → RAID 10 (or RAID 5/6 for cost), and say RAID is not backup.

*Source (GfG): RAID (Redundant Arrays of Independent Disks); Difference Between RAID 0 and RAID 1 (search summary) — https://www.geeksforgeeks.org/dbms/raid-redundant-arrays-of-independent-disks/ ; https://www.geeksforgeeks.org/dbms/difference-between-raid-0-and-raid-1/. The XOR rebuild example, capacity examples, "which level" advice, hot spare/hot swap and "RAID is not backup" notes are the writer's own (not from GfG).*

## File Systems (FAT32, exFAT, NTFS) & File Management (0, 0)

**Why it may come in exams:** "NTFS" full form is asked, and file extensions/formats appear in MCQs. File systems are the next step.

### What is a file system?
- The method an OS uses to **name, store and find files** on a disk.
- **Simple idea:** a disk is a giant empty warehouse. The file system is the **index register and shelf numbering** — without it you know boxes exist but cannot find "salary.xlsx".
- **GfG definition:** a file system gives "a structured way to store, organize and manage data on storage devices such as hard drives, SSDs and USB drives"; it is the **bridge between the OS and physical storage** and supports create, read, update, delete (CRUD).

#### Layers of a file system (GfG)
```
User application          (asks: open "report.docx")
      |
Logical file system       (names, directories, permissions, metadata)
      |
Virtual File System (VFS) (one interface for many file systems)
      |
Physical file system      (which disk blocks hold the data)
      |
Storage partition         (the actual drive area)
```

#### Basic terms
| Term | Meaning |
|---|---|
| **File** | Named collection of related data |
| **File name + extension** | "report" + ".docx" separated by a period; extension tells the type (GfG) |
| **Directory / folder** | A collection of files; itself a special file holding metadata (GfG) |
| **Path** | Location: absolute `C:\Users\Rahim\a.txt` or relative `..\a.txt` |
| **Attributes** | Name, type, size, location, owner, permissions, date/time (read-only, hidden, system, archive in Windows — not from GfG) |
| **Cluster / block** | Smallest unit of disk space given to a file |
| **Partition** | A logical division of a disk, each formatted with its own file system |
| **Formatting** | Writing a new empty file system onto a partition |

### Comparison
| Point | **FAT32** | **exFAT** | **NTFS** |
|---|---|---|---|
| Year | 1996 | 2006 | 1993 (Windows NT) |
| Max file size | **4 GB** | Very large (no practical limit) | Very large |
| Security / permissions | No | Basic | **Yes** (permissions, encryption) |
| Journaling | No | No | **Yes** (recovery) |
| Compatibility | Almost everything | Good | Windows best; macOS read-only |
| Use | Small USB, SD cards, cameras | Large USB/SD (>32 GB) | Windows system drives |
- **NTFS = New Technology File System** (default since Windows XP).
- **Other terms:** file extension (.txt, .jpg), folder/directory, file attributes, path.

#### FAT32 in detail (GfG)
- **FAT = File Allocation Table** — a table that records which clusters belong to which file.
- Introduced with **MS-DOS 7.1 / Windows 95 OSR2 (1996)**, replacing **FAT16**; first designed for floppy disks.
- **Pros:** works on almost every device (Android, cameras, game consoles); official format for **SD and SDHC**; standard for USB flash drives; up to about 268 million files; keeps a backup copy of the FAT.
- **Cons:** **max file size 4 GB**; native partition limit **32 GB** in Windows formatting (up to 2 TB with other tools); **no permissions or security**.

#### exFAT in detail (GfG)
- **Extended FAT**, by Microsoft, **2006**; adopted by the SD Association for cards **above 32 GB (SDXC)**.
- **Pros:** files and partitions measured in **petabytes/exabytes**; good recovery.
- **Cons:** less compatible than FAT32; **no journaling, disk quotas or compression**; weaker security than NTFS; needs a Microsoft licence for makers.

#### NTFS in detail (GfG)
- Built for **Windows NT**; default from **Windows XP** onward and still used in Windows 10/11.
- **Pros:** built-in **compression, permissions (ACL), encryption (EFS)**; **journaling** — it "stores the intention of the file system before it starts its operations", so a sudden power cut causes less corruption; very large files and partitions.
- **Cons:** mainly a Windows thing — **macOS and many Linux distributions read it but do not write by default**; can be slower on small flash drives.

### Other file systems (GfG + not from GfG)
| File system | OS | Note |
|---|---|---|
| **ext2 / ext3 / ext4** | Linux | ext3 and ext4 add journaling (ext4 is the common default) |
| **HFS / HFS+** | Older macOS | Hierarchical File System |
| **APFS** | Modern macOS / iOS | Apple File System, built for SSDs |
| **ReFS** | Windows Server | Resilient File System (not from GfG) |
| **ISO 9660 / UDF** | CD / DVD / Blu-ray | Optical discs (not from GfG) |

### Directory structures (GfG)
| Structure | Idea | Problem / benefit |
|---|---|---|
| **Single-level** | One directory for all files of all users | Name clashes; messy |
| **Two-level** | A separate directory for each user | Users isolated; no sub-grouping |
| **Tree-structured** | Folders inside folders; absolute or relative paths | Used by all modern OS |
- Directories give **efficiency** (fast search), **naming freedom** (same name in different folders) and **grouping**.

### File allocation methods (GfG)
| Method | How | Access | Problem |
|---|---|---|---|
| **Contiguous** | File uses consecutive blocks; store start + length | Sequential **and direct**: block k is at **b + k** | **External fragmentation**, hard to grow file |
| **Linked** | Each block points to the next; blocks can be anywhere | **Sequential only** | Pointer space; one broken pointer loses the rest |
| **Indexed** | An **index block** holds pointers to all blocks of the file | Direct access | Extra index block overhead |
- **FAT** is a variation of linked allocation where all "next" pointers sit in one table (not from GfG).

### Free-space management (GfG)
| Method | Idea |
|---|---|
| **Bit table (bitmap)** | One bit per block: 0 = free, 1 = used |
| **Free block list** | A reserved area lists free block numbers |
| **Linked list** | Free blocks chained by "next free" pointers |
| **Boundary tags** | Tags show block size and status |

### Worked examples (not from GfG)
1. **Copy a 6 GB movie to a FAT32 pen drive** → error "file too large" because the limit is **4 GB**. Fix: reformat as **exFAT** (portable) or **NTFS** (Windows only).
2. **Contiguous allocation:** a file starts at block 14; the 4th block (k = 3) is at **14 + 3 = 17** — found in one step.
3. **Cluster waste:** cluster = 4 KB, file = 10 KB → needs 3 clusters = 12 KB → **2 KB wasted** (slack space, internal fragmentation).
4. **Choosing a format:** 64 GB SD card for a camera → **exFAT**; Windows C: drive → **NTFS**; old car stereo USB → **FAT32**; Linux server → **ext4**.

### File management operations (GfG + not from GfG)
- Create, open, read, write, **append**, rename, copy, move, delete, truncate.
- **Defragmentation** puts scattered pieces of a file together (useful on HDD, **not needed on SSD**) (not from GfG).
- **Recycle Bin** keeps deleted files until emptied; Shift + Delete skips it (not from GfG).

| | **FAT32** | **exFAT** | **NTFS** |
|---|---|---|---|
| Max **file** size | **4 GB** — the famous limit | essentially unlimited (16 EB) | essentially unlimited (16 EB) |
| Max partition size | 2 TB (practical 32 GB in Windows format) | very large | very large |
| Permissions / security | **none** | **none** | **yes** — ACLs, file **encryption (EFS)** |
| Journaling (crash recovery) | no | no | **yes** |
| Compression, quotas | no | no | **yes** |
| Compatibility | **everything** — Windows, Mac, Linux, cameras, TVs | Windows, Mac, modern Linux | **Windows** (read-only on Mac without extra software) |
| Use it for | small USB sticks, memory cards, devices | **large external drives and SD cards shared between Windows and Mac** | **the Windows system drive** |

**The question is almost always the 4 GB limit:** a FAT32 stick cannot hold a single file
larger than **4 GB**, which is why a 6 GB video refuses to copy — and why **exFAT** exists.
Choose by what you need: **compatibility → FAT32**, **big files on a portable drive → exFAT**,
**security, reliability and anything Windows boots from → NTFS**. Related names: **ext4** is
the standard Linux file system, **APFS/HFS+** are Apple's, and **formatting** is what writes a
file system onto a partition in the first place. Note too that **fragmentation** matters on an
**HDD** (defragment it) but **should not be done on an SSD**, where it only wastes write cycles.
Pick FAT32 for maximum compatibility, exFAT for big portable files, NTFS for Windows security.

### Common exam traps & quick MCQ facts
- **NTFS** = New Technology File System; **FAT** = File Allocation Table; **exFAT** = Extended FAT.
- FAT32 max file size = **4 GB**.
- FAT32 came in **1996**; exFAT in **2006**.
- Only **NTFS** of the three has **journaling, permissions and encryption**.
- **exFAT** is the default for **SDXC** cards (> 32 GB).
- Linux default = **ext4**; macOS modern = **APFS**.
- Contiguous allocation supports **direct access** but suffers **external fragmentation**.
- Linked allocation supports **sequential access only**.
- Indexed allocation uses an **index block**.
- Modern OS use a **tree-structured** directory.
- Bit vector: **0 = free, 1 = allocated** (GfG convention).
- Formatting **erases** the file system index, so data looks deleted.

### How to answer the previous questions
- No previous questions are attached to this topic yet; "NTFS full form" lives in the acronyms topic. Likely patterns:
- **"Full form of NTFS / FAT"** → see traps list.
- **"Compare FAT32, exFAT and NTFS"** → the comparison table + one line on each one's best use.
- **"Why cannot I copy a 5 GB file to my pen drive?"** → FAT32's 4 GB limit; reformat to exFAT/NTFS.
- **"Explain file allocation methods"** → the three-method table with access type and problem.
- **"What is a file system? Its functions"** → GfG definition + layers + directory structures + free-space management.

*Source (GfG): Difference Between FAT32, exFAT, and NTFS File System; File Systems in Operating System; File Allocation Methods (search summary) — https://www.geeksforgeeks.org/blogs/difference-between-fat32-exfat-and-ntfs-file-system/ ; https://www.geeksforgeeks.org/operating-systems/file-systems-in-operating-system/ ; https://www.geeksforgeeks.org/operating-systems/file-allocation-methods/. Windows attribute names, ReFS/ISO 9660/UDF, the FAT-as-linked note, worked examples, defragmentation and Recycle Bin notes are the writer's own (not from GfG).*

## Computer Network Basics: PAN, LAN, MAN, WAN & Topologies (0, 0)

**Why it may come in exams:** Network-style items (topologies, layers, IP class) appear in this chapter even though they belong to another subject; basic network types are a common short question.

### What is a computer network?
- **Simple idea:** a network is like a **road system between houses**; computers are the houses, cables/Wi-Fi are the roads, and data packets are the cars.
- A **computer network** = two or more devices (nodes) connected by links (wired or wireless) to **share data and resources** (files, printers, Internet).
- **Node** = any device on the network (PC, printer, phone, router). **Link** = the connection between nodes.
- **Why networks?** Resource sharing (one printer for 20 PCs), communication (email, chat), central data, cost saving, backup (not from GfG).

### Types by size
| Type | Range | Note |
|---|---|---|
| **PAN** | < 10 m | Bluetooth, phone ↔ earbuds |
| **LAN** | up to ~2 km | Home, office, school; fast, cheap |
| **MAN** | 5–50 km | City; can act as ISP |
| **WAN** | > 50 km | Countries; the **Internet** is a WAN |
- LAN uses switches/routers; WAN uses telephone lines, radio, satellite.

#### Each type in more detail (GfG)
- **PAN (Personal Area Network):** connects personal devices — smartphone, tablet, laptop, smartwatch; **under 10 m (33 ft)**, mostly **Bluetooth**.
  - Pros: easy, wireless, energy-efficient. Cons: very short range, low bandwidth, interference.
- **LAN (Local Area Network):** home, office, school, hospital; **up to 2 km**; old speed 4–16 Mbps, modern **100–1000 Mbps**; mostly wired (**Ethernet**, twisted pair, coaxial) or Wi-Fi; uses **private IP addresses**.
  - Example: students playing a multiplayer game in one room without Internet.
  - Pros: high speed, simple setup, share printers/scanners. Cons: small area, hard to scale, slows under heavy load.
- **MAN (Metropolitan Area Network):** **5–50 km**, across a city or nearby cities; can work as an **ISP**. Example: a cable TV network in a city; a bank connecting all its Dhaka branches (examples not from GfG).
  - Pros: wider than LAN, faster than WAN. Cons: costly, complex, congestion, less secure than LAN.
- **WAN (Wide Area Network):** **above 50 km**, countries and continents; uses **telephone lines, radio waves, satellites** (and fibre); **private** (a company) or **public** (the Internet).
  - Pros: huge reach, Internet, remote access. Cons: expensive, slower than LAN/MAN, weaker fault tolerance and security.

#### PAN vs LAN vs MAN vs WAN (GfG facts, table arranged by writer)
| Point | PAN | LAN | MAN | WAN |
|---|---|---|---|---|
| Area | Room (< 10 m) | Building/campus (≤ 2 km) | City (5–50 km) | Country/world (> 50 km) |
| Speed | Low | **Highest** | High | Lower |
| Cost | Very low | Low | High | **Highest** |
| Ownership | One person | One organisation | Organisation / ISP | Many / public |
| Error rate / fault | Low | **Lowest** | Medium | Highest |
| Example | Bluetooth headset | Office network | City cable network | Internet |

#### Other network names (not from GfG)
| Name | Meaning |
|---|---|
| **CAN** | Campus Area Network — several LANs in a university/campus |
| **WLAN** | Wireless LAN (Wi-Fi, IEEE 802.11) |
| **SAN** | Storage Area Network — high-speed network of storage devices |
| **VPN** | Virtual Private Network — secure tunnel over the Internet |
| **Intranet / Extranet** | Private company network / partners allowed in |

### Network types by communication (GfG)
| Type | Idea | Example |
|---|---|---|
| **Point-to-point** | Direct dedicated link between **two** devices | PC to printer; two routers |
| **Multipoint** | More than two devices **share one link** (in space or in turns) | Old shared Ethernet |
| **Broadcast** | One sender, many receivers at once | Radio, TV |

### Topologies
| Topology | Shape | Note |
|---|---|---|
| **Bus** | One backbone cable | Cheap; backbone failure stops all |
| **Star** | All to a central switch | Easy; centre fails = all down |
| **Ring** | Each to 2 neighbours | Token passing |
| **Mesh** | Many links between nodes | Reliable, costly |
| **Tree** | Star + bus hierarchy | Scalable |
| **Hybrid** | Mix | Large networks |

- **Topology (GfG)** = "the arrangement of devices (nodes) and connections (links) in a computer network".
- **Physical topology** = the real layout of cables; **logical topology** = how data actually flows.

#### Each topology in detail (GfG + writer)
- **Point-to-point:** two devices on a dedicated link (two routers).
- **Mesh:** each device links to several (full mesh: every) other device; "if one link fails, another link can be used"; **N(N−1)/2 links**. Pros: no traffic problem, privacy/security, robust. Cons: **most costly**, hard installation, more power and maintenance (GfG mesh page).
- **Star:** every device to a central **switch/hub**; "adding or removing a device does not affect the other connections". Pros: easy to manage, a cable fault affects only one PC. Cons: **central device = single point of failure**; needs more cable than bus (writer). Most common in office LANs.
- **Bus:** all devices on one **backbone** cable (old coaxial Ethernet); data travels along it and the right device takes it. Pros: least cable, simple. Cons: backbone break stops all; collisions; needs **terminators** at both ends (writer).
- **Ring:** each device to exactly **two neighbours**; data goes round in one direction; **token passing** decides who sends (Token Ring). Cons: one broken node/link can break the ring unless it is a dual ring (writer).
- **Tree:** hierarchy of stars on a backbone; scalable, used for departments in large organisations.
- **Hybrid:** two or more topologies combined (stars inside buildings joined by another topology across a university).

#### Links and ports needed (formulas)
| Topology (N devices) | Cables / links | Ports per device |
|---|---|---|
| **Full mesh** | **N(N − 1) / 2** (GfG) | N − 1 |
| **Star** | **N** (GfG) — each device to the hub | 1 (hub needs N) |
| **Ring** | **N** (GfG) | 2 |
| **Bus** | 1 backbone + N drop lines | 1 |

#### Worked examples (not from GfG except the formulas)
1. **Full mesh of 6 computers:** links = 6 × 5 / 2 = **15**; each computer needs **5** ports.
2. **Full mesh of 10 nodes:** 10 × 9 / 2 = **45** links.
3. **Star of 6 computers:** **6** cables and a switch with at least 6 ports.
4. **Ring of 8 nodes:** **8** links; each node 2 ports.
5. **Which topology?** Bank head office with 50 PCs → **star** (easy to manage); army/ATM backbone needing no single failure point → **mesh**; university with many departments → **tree/hybrid**.

![A hybrid network layout: several computers connect in a star to a central switch, a bus segment of two computers joins the same switch, and a ring of four computers attaches to it as well](images/star-topology-gfg.webp)

*A real office network, which is usually a **hybrid** of the textbook topologies. In the middle is the **star**: every device has its **own cable to a central switch**, so **one cable failing takes down only that one machine** — this is what essentially every modern LAN uses, with the obvious weakness that the **switch is a single point of failure**. On the left is a **bus** segment, where all devices share one backbone cable (cheap, but a break kills the whole segment and only one device may transmit at a time). On the right is a **ring**, where each device connects to exactly two neighbours and data travels in one direction. The other two names to recognise: **mesh**, where every node connects to every other — most reliable, and needing **n(n-1)/2 links** — and **tree**, a hierarchy of stars, which is how a multi-floor building is wired. Remember that a **switch forwards a frame only to the port of the destination MAC**, unlike an old **hub**, which copied every frame to every port. (Diagram: GeeksforGeeks, "Types of Network Topology".)*
This is a star topology: every device connects to one central switch.

### Common exam traps & quick MCQ facts
- PAN < **10 m**; LAN ≤ **2 km** (GfG); MAN **5–50 km**; WAN **> 50 km**.
- The **Internet** is the largest **WAN**.
- **Bluetooth** = PAN technology; **Wi-Fi** = WLAN.
- LAN has the **highest speed and lowest error rate**; WAN the highest cost.
- MAN can act as an **ISP**.
- Full mesh links = **N(N − 1)/2**; star and ring need **N** links.
- **Star** = central device is a single point of failure; **most used** topology in LANs.
- **Bus** uses a **backbone** cable with terminators.
- **Ring** uses **token passing**.
- **Mesh** = most reliable and most expensive.
- **Tree** = hierarchical star.
- **Hybrid** = combination of two or more topologies.
- Physical topology ≠ logical topology.

### How to answer the previous questions
- No previous questions are attached to this topic yet. Likely patterns:
- **"Classify networks by area (PAN, LAN, MAN, WAN)"** → definitions with range + the comparison table + one example each.
- **"What is network topology? Explain types with diagram"** → definition + each topology with pros/cons + star mermaid/ASCII drawing.
- **"How many links for a full mesh of N nodes?"** → N(N − 1)/2 with a worked number.
- **"Which topology is best for an office?"** → star, with reasons (easy fault isolation, easy expansion).

*Source (GfG): Types of Network – PAN, LAN, WAN and MAN; Types of Network Topology; What is Mesh Topology; Difference between Star and Mesh / Ring and Mesh Topology (search summaries) — https://www.geeksforgeeks.org/computer-networks/types-of-area-networks-lan-man-and-wan/ ; https://www.geeksforgeeks.org/computer-networks/types-of-network-topology/ ; https://www.geeksforgeeks.org/computer-networks/advantage-and-disadvantage-of-mesh-topology/ ; https://www.geeksforgeeks.org/difference-between-star-and-mesh-topology/ ; https://www.geeksforgeeks.org/computer-networks/difference-between-ring-topology-and-mesh-topology/. The topology page had no advantages/disadvantages list; star/bus/ring remarks, CAN/WLAN/SAN/VPN table, worked examples and the comparison table layout are the writer's (not from GfG).*

## Digital Signature, Certificate & Basic Encryption (0, 0)

**Why it may come in exams:** "Plaintext" and "Digital Signature" appeared in short-note questions in this chapter.

### Encryption basics
- **Simple idea:** encryption is a **locked box**. You put a letter (plaintext) in the box, lock it with a key, and only someone with the right key can open it and read the letter.
- **Plaintext:** readable original message. **Ciphertext:** scrambled message. **Encryption** makes ciphertext; **decryption** reverses it.
- **Symmetric:** **same key** both ways; fast. **Asymmetric:** **public + private key**.

#### Key terms (GfG)
| Term | Meaning |
|---|---|
| **Cryptography** | Science of keeping messages secret and trustworthy |
| **Key** | Secret value used by the algorithm to lock/unlock |
| **Public key** | Shared openly; used to **encrypt** or to **verify** a signature |
| **Private key** | Kept secret by the owner; used to **decrypt** or to **sign** |
| **Message digest (hash)** | Fixed-length "fingerprint" of data; one-way |
| **Authentication** | Proving who someone is |
| **Integrity** | Data is not changed on the way |
| **Non-repudiation** | Sender cannot deny having sent it |
| **Confidentiality** | Only the intended person can read it (not from GfG wording) |

#### Worked example — a simple cipher (not from GfG)
- **Caesar cipher, shift 3:** each letter moves 3 places forward. **HELLO → KHOOR**. Decryption shifts 3 back: KHOOR → HELLO. Here the key is "3" — the same key both ways, so this is a (very weak) **symmetric** cipher.

### Symmetric vs asymmetric encryption (GfG)
| Point | Symmetric | Asymmetric |
|---|---|---|
| Keys | **One shared secret key** | **Two keys: public + private** |
| Speed | **Very fast** | Slow |
| Services | Confidentiality only | Confidentiality, **authenticity, non-repudiation** |
| Data size | Large amounts of data | Small data (keys, signatures) |
| Key sharing | Needs a **secure channel** to share the key | No secret key needs sharing |
| Algorithms | **AES, DES, 3DES, Blowfish, RC4** | **RSA, Diffie-Hellman, ECC, ElGamal, DSA** |
| Also called | Secret-key / private-key cryptography | **Public-key cryptography** |

- **Hybrid (GfG):** real systems like **HTTPS (TLS/SSL)** use asymmetric encryption to **exchange a symmetric key**, then symmetric encryption for the actual data (fast + safe).

#### Worked example — how many keys? (not from GfG)
- **10 users, symmetric:** every pair needs its own key → 10 × 9 / 2 = **45 keys**.
- **10 users, asymmetric:** each user has one pair → 10 × 2 = **20 keys** (10 public + 10 private).

#### Which key is used where? (exam favourite)
| Goal | Sender uses | Receiver uses |
|---|---|---|
| **Secret message** (confidentiality) to Rahim | **Rahim's public key** to encrypt | **Rahim's private key** to decrypt |
| **Digital signature** by Karim | **Karim's private key** to sign | **Karim's public key** to verify |

### Digital signature
- Proves **authenticity, integrity and non-repudiation** of a message.
- **GfG definition:** a "cryptographic technique [that] verifies authenticity, integrity, and non-repudiation of a digital message or document".
- **Three algorithms (GfG):** (1) **key generation** (private + public key pair), (2) **signing** algorithm, (3) **verification** algorithm.
- **Steps:**
  1. Sender makes a **hash (message digest)** of the message.
  2. Sender **encrypts the digest with the private key** → this is the signature.
  3. Message + signature are sent.
  4. Receiver **decrypts the signature with the public key** and makes a new hash.
  5. If both hashes match → genuine and unchanged.
- Only the **hash** is encrypted because it is short and fast.
- The hash is **one-way**: easy to compute, but getting the message back from the hash is "computationally infeasible" (GfG).
- The sender's **digital certificate** is usually sent along with the message and signature (GfG).

#### Signing and verifying flow (GfG)
```
SENDER                                     RECEIVER
message --hash--> digest                   message --hash--> digest A
digest --encrypt(private key)--> signature  signature --decrypt(public key)--> digest B
send: message + signature (+ certificate)   if digest A == digest B -> valid
```

#### Digital vs electronic signature (GfG)
| Aspect | Digital signature | Electronic signature |
|---|---|---|
| Mechanism | Cryptography using **PKI** | Any electronic sign of consent (typed name, scanned signature, "I agree" click) |
| Keys | Public-private key pair | May use no cryptography |
| Services | Authentication, integrity, non-repudiation | Shows intent/approval |
| Security | High, tamper-evident | Depends on implementation |
| Use | Legally sensitive deals | General agreements |

- **Advantages (GfG):** strong authentication, data integrity, trust in online deals, used in secure email, **HTTPS** and document signing.
- **Disadvantages (GfG):** cost of certificates from a CA, renewal and management, complex setup, depends on CA trust, **a stolen private key breaks everything**.

### Digital certificate
- An electronic ID issued by a **Certificate Authority (CA)** that binds a **public key** to a person/site (standard **X.509**). Contains name, serial number, validity, public key, CA signature.
- **GfG:** "an electronic document issued by a trusted third party known as a Certificate Authority (CA)" that "verifies the identity of an individual, organization, or website and binds that identity to a public key".
- **Contents (GfG):** holder's **name**, unique **serial number**, **validity period** (issue and expiry dates), holder's **public key**, **CA's digital signature**.
- **How a CA makes one (GfG, 4 steps):** **key generation → registration → verification → creation**.
- **Advantages:** stops **man-in-the-middle** and impersonation, proves website identity (padlock in browser), secures data in transit.
- **Disadvantages:** fake (phishing) sites can also get certificates, old weak algorithms, misconfiguration, fees, regular renewal.
- **PKI (Public Key Infrastructure)** = the whole system of CAs, certificates, keys and policies (not from GfG wording). In Bangladesh, CAs are licensed by the **CCA — Controller of Certifying Authorities** (not from GfG).

| Point | Digital signature | Digital certificate |
|---|---|---|
| Purpose | Verify a message | Verify an identity |
| Made by | Sender (private key) | CA |
| Standard | DSS | X.509 |
| Services | Integrity, authenticity, non-repudiation | Authentication and trust |

![Digital signature flow: the sender hashes the message into a digest, encrypts the digest with their private key to make the signature, sends message plus signature, and the receiver decrypts the signature with the sender's public key, recomputes the hash and compares the two digests](images/digital-signature-gfg.webp)

***Sender side:** hash the message into a short **digest**, **encrypt that digest with your own private key** — the result *is* the signature — and send **message + signature**. **Receiver side:** **decrypt the signature with the sender's public key** to get the original digest, **hash the received message yourself**, and **compare**. A match proves three things at once: the message was **not altered (integrity)**, it came from the holder of that private key (**authentication**), and the sender **cannot deny sending it (non-repudiation)**. Two points that are nearly always examined. First, note the reversal: **ordinary encryption uses the receiver's public key, but a signature uses the sender's private key** — and that is the whole trick. Second, a digital signature provides **no confidentiality**; the message itself still travels in the clear unless you encrypt it separately. The sender's public key is trusted because a **Certificate Authority** vouches for it in a **digital certificate (X.509)**. (Diagram: GeeksforGeeks, "Digital Signatures and Certificates".)*
The signature is a hash locked with the private key. Anyone with the public key can check it.

### Common exam traps & quick MCQ facts
- Readable text = **plaintext**; scrambled text = **ciphertext**.
- Symmetric = **one key**; asymmetric = **two keys** (public-key cryptography).
- **AES, DES, 3DES** are symmetric; **RSA, ECC, Diffie-Hellman, DSA** are asymmetric.
- **DES** key = 56 bits; **AES** keys = 128/192/256 bits (not from GfG).
- A digital signature is created with the **sender's private key** and checked with the **sender's public key**.
- For a secret message, encrypt with the **receiver's public key**.
- Digital signature gives **authentication, integrity, non-repudiation** — **not** confidentiality by itself.
- Only the **hash** is signed, not the whole message.
- Digital certificate standard = **X.509**; signature standard = **DSS**.
- Certificates are issued by a **CA (Certificate Authority)**.
- **HTTPS** uses certificates + hybrid encryption (TLS/SSL).
- Symmetric keys for n users = **n(n − 1)/2**; asymmetric = **2n**.
- Common hash functions: **SHA-256, MD5 (now weak)** (not from GfG).

### How to answer the previous questions
- No previous questions are attached to this topic yet; the "plaintext" and "digital signature" short notes live in other topics of this chapter. Likely patterns:
- **"Short note: plaintext / ciphertext"** → definitions + Caesar example.
- **"What is a digital signature? How does it work?"** → GfG definition + 5 steps + flow diagram + the three services.
- **"Digital signature vs digital certificate"** → the comparison table + certificate contents.
- **"Symmetric vs asymmetric encryption"** → the GfG table + algorithms + hybrid HTTPS note.
- **"Digital vs electronic signature"** → the GfG table.

*Source (GfG): Digital Signatures and Certificates; Symmetric vs Asymmetric Key Encryption (search summary); Difference between Electronic Signature and Digital Signature — https://www.geeksforgeeks.org/computer-networks/digital-signatures-certificates/ ; https://www.geeksforgeeks.org/digital-signatures-certificates/ ; https://www.geeksforgeeks.org/computer-networks/difference-between-symmetric-and-asymmetric-key-encryption/ ; https://www.geeksforgeeks.org/computer-networks/difference-between-electronic-signature-and-digital-signature/. Caesar example, key-count example, which-key table, DES/AES key sizes, hash names and the Bangladesh CCA note are the writer's own (not from GfG).*

## Big Data (0, 0)

**Why it may come in exams:** Data vs information, databases and blockchain are already in the chapter. "What is big data? 5 V's" is a very common IT-exam short question.

### What is Big Data?
- Data that is **too large, fast and varied** for normal tools. Types: **structured** (tables), **semi-structured** (JSON, XML), **unstructured** (text, images, video).
- **Simple idea:** a shop notebook can record 100 sales a day. Now imagine every bKash transaction, Facebook post and phone GPS ping in Bangladesh every second — no notebook, no single computer, no normal database can hold or read that. That flood is big data.
- **GfG definition:** "Big Data refers to vast and rapidly growing volumes of data that are too large and complex for traditional data processing tools to manage."

### Types of big data (GfG)
| Type | Meaning | Example |
|---|---|---|
| **Structured** | Fixed fields in a record; a **schema** binds it; also called **relational** data | Bank account table, Excel sheet, SQL table |
| **Semi-structured** | Has some tags/organisation but not a fixed table | **Email** (sender, date, subject + free body), JSON, XML |
| **Unstructured** | No predefined structure | Photos, videos, audio, social-media posts, PDF text |
- Most of the world's data today is **unstructured** (commonly quoted ~80%, not from GfG).

### 5 V's
| V | Meaning |
|---|---|
| **Volume** | Huge size (TB → PB) |
| **Velocity** | Speed of creation and processing |
| **Variety** | Many formats |
| **Veracity** | Trustworthiness / quality |
| **Value** | Useful insight |
- Extra: Variability, Visualization.

#### Each V explained (GfG)
- **Volume:** terabytes to petabytes every second; e.g. "YouTube uploads **500+ hours of video every minute**".
- **Velocity:** data streams in **real time** from sensors, social media and transactions and must be processed fast.
- **Variety:** text, audio, images, video, logs, sensor readings.
- **Veracity:** **trustworthiness and accuracy**; duplicated, inconsistent or noisy data gives wrong insights.
- **Value:** not all data is useful; the aim is to turn the relevant part into **business value**.
- **Variability:** meaning of data shifts with time or context (e.g. the word "sick" in slang).
- **Visualization:** charts, graphs and dashboards make results understandable.
- **Memory trick:** the first **3 V's (Volume, Velocity, Variety)** were the original definition (Doug Laney, 2001 — not from GfG); **Veracity and Value** were added later.

### Data size ladder (not from GfG)
| Unit | Size |
|---|---|
| Terabyte (TB) | 1024 GB |
| Petabyte (PB) | 1024 TB |
| Exabyte (EB) | 1024 PB |
| Zettabyte (ZB) | 1024 EB |
| Yottabyte (YB) | 1024 ZB |

### How it works
1. **Integrate** data (apps, sensors, logs). 2. **Store** (data lake, **Hadoop HDFS**, Amazon S3). 3. **Analyse and visualise** (Spark, Python, Tableau/Power BI).
- **Tools:** Hadoop, Spark, Kafka, Hive, NoSQL (MongoDB, Cassandra).
- **Uses:** retail recommendations, fraud detection, healthcare, route optimisation.
- **Benefits:** better decisions, faster innovation, personalised service.

#### The 3 steps with tools (GfG)
| Step | What happens | Tools |
|---|---|---|
| 1. **Data integration** | Collect from apps, sensors, websites, logs | Apache **NiFi, Flume, Sqoop** |
| 2. **Storage and management** | Keep data in a **data lake** or distributed file system | **Hadoop HDFS**, Amazon S3, Google Cloud Storage |
| 3. **Analysis and visualisation** | Find patterns; build dashboards | **Apache Spark**, Tableau, Power BI, Python (Pandas, NumPy) |

#### Core technologies (GfG)
| Technology | Purpose |
|---|---|
| **Hadoop** | Distributed storage (HDFS) + **batch** processing (MapReduce) |
| **Apache Spark** | **In-memory**, fast processing (much faster than MapReduce for repeated work) |
| **Kafka** | **Real-time streaming** of data |
| **Hive & Pig** | Query and analyse big datasets (Hive uses SQL-like HiveQL) |
| **NoSQL** | Scalable storage — **MongoDB** (document), **Cassandra** (column) |
| **Data lake** | Stores **raw data in any format** until needed |

### MapReduce — how Hadoop processes data (GfG)
- **MapReduce** "splits jobs into smaller tasks, executes them in parallel across a cluster, and merges results".
- **Map phase:** input is split; each mapper turns its piece into **(key, value)** pairs — "Hello" → (Hello, 1).
- **Shuffle & sort:** all pairs with the same key are grouped and sorted.
- **Reduce phase:** each reducer adds up the values — (Hadoop, [1, 1, 1]) → (Hadoop, **3**); output goes back to HDFS.
- **Master-slave:** Job Tracker (master) assigns tasks and re-runs failed ones; Task Trackers (slaves) run them.

#### Worked example — word count (writer's own trace of the GfG method)
```
Input split 1: "bank data bank"      Input split 2: "data bank"
Map 1 -> (bank,1) (data,1) (bank,1)  Map 2 -> (data,1) (bank,1)
Shuffle/sort -> bank:[1,1,1]   data:[1,1]
Reduce       -> (bank,3)       (data,2)
```

### Traditional data vs big data (GfG)
| Aspect | Traditional data | Big data |
|---|---|---|
| Volume | GB to TB | **PB to ZB/EB** |
| Data types | **Structured only** | Structured, semi-structured, unstructured |
| Generation speed | Hourly / daily | **Continuously, per second** |
| Infrastructure | Normal system | High-end / cluster |
| Management | **Centralized** | **Distributed** |
| Tools | Standard DB tools (SQL, Excel) | Hadoop, Spark, NoSQL |
| Schema | **Static, strict** | Dynamic, flexible |

### Applications (GfG + Bangladesh examples not from GfG)
| Sector | Use |
|---|---|
| **Retail / e-commerce** | Product recommendations from purchase history (Daraz "you may also like") |
| **Finance / banking** | **Real-time fraud detection**, credit scoring, AML alerts |
| **Healthcare** | Analyse patient records for better diagnosis |
| **Transport** | Route optimisation with GPS and traffic data (ride-sharing apps) |
| **Telecom** | Predict customers who will leave (churn), network planning |
| **Government** | Census, NID, tax analytics, disaster prediction |

### Advantages and challenges
| Advantages (GfG) | Challenges (GfG + writer) |
|---|---|
| Better decision-making by spotting trends | **High infrastructure cost** |
| Faster innovation from market feedback | Long, complex analysis; skill shortage |
| Personalised customer experience | **Security and privacy** risks |
| Operational efficiency | Poor **data quality** (veracity) |
| Risk and threat detection | Storage and integration of many formats |

| Stage | What happens | Typical tools |
|---|---|---|
| **1. Sources** | data arrives from apps, **IoT sensors**, web logs, social media, transactions | — |
| **2. Ingest / integrate** | collect and clean it (**ETL / ELT**) | Kafka, Flume, Sqoop, NiFi |
| **3. Store** | keep it on **distributed storage** cheaply | **HDFS**, Amazon **S3**, NoSQL (**MongoDB**, **Cassandra**, HBase) |
| **4. Process / analyse** | compute across the cluster | **MapReduce**, **Apache Spark**, Hive |
| **5. Visualise** | dashboards and reports a human can act on | Tableau, Power BI, Grafana |

**The 5 Vs define what counts as "big" data:** **Volume** (terabytes to petabytes),
**Velocity** (arriving fast, often in real time), **Variety** (**structured, semi-structured
and unstructured** together — tables, JSON, text, video), **Veracity** (how trustworthy it is)
and **Value** (whether it is worth anything). The reason a traditional RDBMS cannot cope is
variety and volume at once, which is why big data uses **distributed storage plus parallel
processing across cheap commodity machines** — the **Hadoop** idea. Two contrasts that get
asked: **Spark is far faster than MapReduce because it works in memory**, and a **data
warehouse stores cleaned, structured data for known questions while a data lake stores raw
data of every kind for questions not yet asked**.
Big data goes from many sources to storage, analysis and finally decisions.

### Common exam traps & quick MCQ facts
- Big data 5 V's = **Volume, Velocity, Variety, Veracity, Value**.
- Original 3 V's = **Volume, Velocity, Variety**.
- **Veracity** = accuracy/trustworthiness (not "speed").
- **Velocity** = speed of data generation.
- Email is an example of **semi-structured** data; video is **unstructured**; SQL table is **structured**.
- **Hadoop** is open source from **Apache**; storage = **HDFS**, processing = **MapReduce**, resource manager = **YARN** (YARN not from GfG).
- **Spark** processes data **in memory**; **Kafka** = streaming.
- **NoSQL** examples: MongoDB, Cassandra, HBase.
- **Data lake** keeps raw data; **data warehouse** keeps cleaned, structured data (warehouse note not from GfG).
- Traditional data is **centralized**; big data is **distributed**.
- 1 PB = 1024 TB; 1 ZB = 1024 EB.

### How to answer the previous questions
- No previous questions are attached to this topic yet. Likely patterns:
- **"What is big data? Explain the 5 V's"** → GfG definition + each V with an example (YouTube volume).
- **"Types of big data"** → structured / semi-structured / unstructured table.
- **"Traditional data vs big data"** → the GfG comparison table.
- **"Tools / Hadoop / MapReduce"** → core technologies table + MapReduce phases + word-count trace.
- **"Applications of big data in banking"** → fraud detection, credit scoring, customer analytics, AML.

*Source (GfG): What is Big Data?; Types of Big Data (search summary); Difference Between Traditional Data and Big Data; MapReduce Architecture — https://www.geeksforgeeks.org/big-data/what-is-big-data/ ; https://www.geeksforgeeks.org/dbms/types-of-big-data/ ; https://www.geeksforgeeks.org/dbms/difference-between-traditional-data-and-big-data/ ; https://www.geeksforgeeks.org/data-engineering/mapreduce-architecture/. The 80% unstructured figure, Doug Laney note, data-size ladder, word-count trace, Bangladesh examples, YARN and data-warehouse notes are the writer's own (not from GfG).*

## Cloud Computing Basics (0, 0)

**Why it may come in exams:** Cloud services (SaaS, PaaS, IaaS), Google Docs and Dropbox appear in software and ICT questions; a standard basics question is likely.

### Definition
- **Cloud computing** = using servers, storage, databases and software **over the internet**, and paying only for what you use (**pay-as-you-go**).
- **Simple idea:** you do not build a power plant to get electricity; you plug in and pay the monthly bill. Cloud computing does the same for computers — you "plug in" over the Internet and pay for the computing you use.
- **GfG:** organizations "access computing resources over the internet on demand" instead of keeping their own physical servers.

#### What problem does it solve? (GfG)
| Traditional on-premises | Cloud |
|---|---|
| Big **upfront capital cost (CapEx)** for hardware | **Operational cost (OpEx)**, pay-as-you-go |
| Must guess peak usage → buy too much (overprovisioning) | Scale up/down as needed; no waste |
| Buying and setting up servers takes **weeks or months** | Resources ready in **minutes** |

### Architecture (GfG)
| Layer | What it is |
|---|---|
| **Front end** | User side — browser, app, thin or fat client device |
| **Back-end platform** | Provider's servers, storage, databases, virtualization, security |
| **Cloud delivery network** | Internet / intranet / intercloud connecting the two |

### Five features
- **On-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.**

| Feature (GfG) | Meaning | Example |
|---|---|---|
| **On-demand self-service** | Users create and manage resources themselves, no human at the provider | Start a VM from a web console |
| **Broad network access** | Use from phones, laptops, tablets anywhere | Open Google Drive on any device |
| **Resource pooling** | Provider's hardware is shared by many customers (multi-tenancy) and given out dynamically | One data centre serves thousands of firms |
| **Rapid elasticity** | Scale up or down quickly | Extra servers on Eid sale day |
| **Measured service** | Usage is metered; pay per use | Bill per hour of VM, per GB stored |

### Service models
| Model | You get | Example |
|---|---|---|
| **IaaS** | Virtual machines, storage | AWS EC2 |
| **PaaS** | Platform to build apps | Heroku, App Engine |
| **SaaS** | Ready software | **Google Docs**, Gmail, Dropbox |

#### Service models in detail (GfG)
- **IaaS (Infrastructure as a Service):** virtual servers, storage and networking; you control the OS and apps. Example **Amazon EC2**. Benefits: flexibility, lower hardware cost, scalable.
- **PaaS (Platform as a Service):** development and deployment platform; the provider manages servers and OS. Example **AWS Elastic Beanstalk** (also Google App Engine, Heroku). Benefits: simpler development, productivity, auto-scaling.
- **SaaS (Software as a Service):** finished software used in the browser, no installation. Example **Google Docs** (also Gmail, Office 365, Dropbox, Zoom). Benefits: access anywhere, collaboration, automatic updates, cheap licensing.
- **FaaS (Function as a Service) / serverless:** run a small piece of code only when an event happens; "pay as per you run". Example **AWS Lambda**.

#### Who manages what? (not from GfG)
| Layer | On-premises | IaaS | PaaS | SaaS |
|---|---|---|---|---|
| Application | You | You | You | **Provider** |
| Data | You | You | You | You (your content) |
| Runtime / middleware | You | You | **Provider** | Provider |
| Operating system | You | You | Provider | Provider |
| Virtualization, servers, storage, network | You | **Provider** | Provider | Provider |
- **Memory trick:** IaaS = rent the **land and building**; PaaS = rent a **ready kitchen**; SaaS = **order the meal**.

### Deployment models
- **Public**, **private**, **hybrid**, **multi-cloud**.

| Model (GfG) | Who uses it | Example / note |
|---|---|---|
| **Public cloud** | Anyone; run by a third-party provider | AWS, Azure, GCP |
| **Private cloud** | **One organisation only**; maximum security/control | A bank's own cloud in its data centre |
| **Hybrid cloud** | Mix of private + public | Sensitive data private, website on public cloud |
| **Multi-cloud** | Several public providers at once | AWS + Azure together |
| Community cloud | Shared by organisations with common needs (not from GfG) | Government agencies |

### Shared responsibility model (GfG)
- **Provider:** secures the **physical infrastructure and data centres**.
- **Customer:** manages **access control, encryption, application security** and its own data.
- **Security best practices (GfG):** data encryption, access control, **multi-factor authentication**.

### Virtualization — the engine of the cloud (GfG)
- **Virtualization** runs many **virtual machines (VMs)** on one physical server using a **hypervisor** (hypervisor term not from GfG). The cloud is built on it.
- **Pros:** efficient hardware use, high availability, easy backup and **disaster recovery**, energy saving, quick setup, easy cloud migration.
- **Cons:** high initial investment, complexity as VMs grow, extra security layers, data on third-party resources, need for skilled staff.

### Leading providers (GfG)
| Company | Service | Known for |
|---|---|---|
| Amazon | **AWS** | Compute (EC2), storage (S3), databases, AI/ML |
| Microsoft | **Azure** | Hybrid cloud, AI, analytics |
| Google | **GCP** | AI/ML, big data, Kubernetes |
| Alibaba | Alibaba Cloud | IaaS, AI, big data |
| Oracle | Oracle Cloud | Enterprise databases, SaaS |

### Benefits and risks
| Benefits | Risks |
|---|---|
| Low upfront cost, easy scaling, access anywhere | Security/privacy, internet needed, vendor lock-in |
| Automatic updates and backup | Downtime/outage of the provider |
| Collaboration (many people edit one file) | Data stored in another country (legal/compliance issue) |
| Pay only for use; no idle servers | Hidden costs if usage is not watched |
(last three rows not from GfG)

### Worked examples (not from GfG)
1. **Which model?** A student writes a CV in Google Docs → **SaaS**. A developer uploads code and the platform runs it → **PaaS**. A company rents 4 virtual servers and installs its own OS → **IaaS**.
2. **Elasticity:** an e-commerce site normally needs 2 servers but 10 on Black Friday. On-premises it must buy 10 and leave 8 idle most of the year; on the cloud it rents 8 extra **only for those days**.
3. **Cost thinking:** buy a server for Tk 5,00,000 (used for 2 months) vs rent a cloud VM at Tk 10,000/month → Tk 20,000 for the campaign (illustrative numbers).
4. **Bank choice:** core banking data → **private cloud**; public website and marketing → **public cloud** → together a **hybrid** cloud.

| Model | What the provider gives you | What **you** still manage | Example |
|---|---|---|---|
| **IaaS** Infrastructure as a Service | **virtual machines, storage, network** | **OS, runtime, applications, data** | AWS **EC2**, Azure VMs, Google Compute Engine |
| **PaaS** Platform as a Service | **OS + runtime + database**, ready to deploy code onto | **your application and its data** only | Heroku, Google App Engine, Azure App Service |
| **SaaS** Software as a Service | **the finished application** | **nothing but your own data and settings** | **Gmail**, Google Docs, Office 365, Dropbox, Salesforce |

**The pattern is simply how much the provider takes over**: IaaS gives you the raw
machinery and the most control; **SaaS gives you the least control and the least work**;
PaaS sits between. The pizza analogy is the standard mnemonic — IaaS is the kitchen, PaaS is
take-and-bake, SaaS is delivered.

**The deployment models are a different axis** and are asked just as often: **public** (shared
infrastructure, cheapest — AWS, Azure), **private** (dedicated to one organisation, most
control, which is what **banks and government** usually require), **hybrid** (both, with
sensitive data kept private) and **community** (shared by several organisations with common
needs). The **five essential characteristics** of cloud computing from the NIST definition are
**on-demand self-service, broad network access, resource pooling, rapid elasticity and
measured service (pay-as-you-go)**.
Each layer gives less work to the user and more to the provider.

### Common exam traps & quick MCQ facts
- **SaaS** = Software as a Service (Google Docs, Gmail, Dropbox, Office 365).
- **PaaS** = Platform as a Service (Google App Engine, Heroku, Elastic Beanstalk).
- **IaaS** = Infrastructure as a Service (**Amazon EC2**, Azure VMs).
- **FaaS / serverless** = AWS Lambda.
- Five NIST-style characteristics: on-demand self-service, broad network access, **resource pooling**, rapid elasticity, measured service.
- **Rapid elasticity** = scale up/down quickly; **measured service** = pay-per-use.
- **Private cloud** = one organisation; **hybrid** = private + public; **multi-cloud** = several public providers.
- Cloud changes **CapEx into OpEx**.
- Cloud is built on **virtualization**.
- Biggest cloud risk asked in MCQs: **security/privacy** (and need for Internet).
- **Dropbox, Google Drive, OneDrive** = cloud storage (SaaS).
- AWS = **Amazon Web Services**; GCP = **Google Cloud Platform**.

### How to answer the previous questions
- No previous questions are attached to this topic yet; SaaS/Google Docs/Dropbox items live in the software topics. Likely patterns:
- **"What is cloud computing? Characteristics"** → definition + the five-feature table.
- **"Explain IaaS, PaaS, SaaS with examples"** → service-model details + who-manages-what table.
- **"Deployment models"** → public / private / hybrid / multi-cloud table.
- **"Advantages and disadvantages of cloud computing"** → benefits/risks table + virtualization pros/cons.
- **MCQ "Google Docs is an example of?"** → SaaS.

*Source (GfG): Introduction to Cloud Computing; Pros and Cons of Virtualization in Cloud Computing (search summary) — https://www.geeksforgeeks.org/cloud-computing/cloud-computing/ ; https://www.geeksforgeeks.org/cloud-computing/pros-and-cons-of-virtualization-in-cloud-computing/. The who-manages-what table, memory trick, community cloud, hypervisor term, extra risk rows and worked examples are the writer's own (not from GfG).*
