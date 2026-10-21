<!-- TOC START -->
**Table of Contents** — 33 subtopics · 565 questions

- [Subnetting & IP Addressing (124)](#subnetting--ip-addressing-124)
  - [Subnetting & CIDR Calculations (84)](#subnetting--cidr-calculations-84)
  - [IP Address Classes & Public/Private Ranges (28)](#ip-address-classes--publicprivate-ranges-28)
  - [IP Addressing Fundamentals & Special Addresses (12)](#ip-addressing-fundamentals--special-addresses-12)
- [OSI & TCP/IP Reference Model (58)](#osi--tcpip-reference-model-58)
  - [OSI Model (30)](#osi-model-30)
  - [TCP/IP Model (12)](#tcpip-model-12)
  - [OSI vs TCP/IP Comparison (7)](#osi-vs-tcpip-comparison-7)
  - [Off-topic / Misplaced Content (5)](#off-topic--misplaced-content-5)
  - [Networking Protocols & PDU Concepts (4)](#networking-protocols--pdu-concepts-4)
- [Networking Fundamentals & Terminology (32)](#networking-fundamentals--terminology-32)
- [Application Layer Protocols & Troubleshooting (DNS, DHCP, HTTPS) (25)](#application-layer-protocols--troubleshooting-dns-dhcp-https-25)
- [Networking Devices (24)](#networking-devices-24)
  - [Networking Devices (Hub, Switch, Router, Bridge, Gateway) (19)](#networking-devices-hub-switch-router-bridge-gateway-19)
  - [Off-topic / Misplaced (4)](#off-topic--misplaced-4)
  - [Network Topology (1)](#network-topology-1)
- [Transport Layer (TCP & UDP) (22)](#transport-layer-tcp--udp-22)
- [Routing Protocols & Route Configuration (22)](#routing-protocols--route-configuration-22)
  - [Routing Protocols & Route Configuration (21)](#routing-protocols--route-configuration-21)
  - [Off-topic Math Problem (1)](#off-topic-math-problem-1)
- [Physical Layer & Transmission Media (Cables & Wiring) (21)](#physical-layer--transmission-media-cables--wiring-21)
  - [Physical Layer & Transmission Media (15)](#physical-layer--transmission-media-15)
  - [Off-topic / Misplaced (6)](#off-topic--misplaced-6)
- [Wireless Networks & IoT (mmWave) (19)](#wireless-networks--iot-mmwave-19)
- [Multiplexing & Bandwidth (19)](#multiplexing--bandwidth-19)
  - [Multiplexing & Bandwidth Calculations (18)](#multiplexing--bandwidth-calculations-18)
  - [Off-topic Math Problem (1)](#off-topic-math-problem-1)
- [Network Address Translation (NAT) (18)](#network-address-translation-nat-18)
  - [NAT & PAT (14)](#nat--pat-14)
  - [Off-topic (English/GK/math) (4)](#off-topic-englishgkmath-4)
- [Communication System & Transmission Modes (17)](#communication-system--transmission-modes-17)
- [Data Rate & Channel Capacity (Nyquist, Shannon) (16)](#data-rate--channel-capacity-nyquist-shannon-16)
- [Error Detection & Data Communication (CRC, Throughput) (15)](#error-detection--data-communication-crc-throughput-15)
- [Network Topologies (15)](#network-topologies-15)
- [IPv6 Addressing (15)](#ipv6-addressing-15)
- [Flow Control & Data Link Layer (Stop-and-Wait) (15)](#flow-control--data-link-layer-stop-and-wait-15)
- [Physical Layer & Optical Fiber (Attenuation & Power Budget) (13)](#physical-layer--optical-fiber-attenuation--power-budget-13)
- [Network Services (DHCP, NAT) (11)](#network-services-dhcp-nat-11)
- [Digital Modulation & Signal Processing (BPSK, QPSK) (11)](#digital-modulation--signal-processing-bpsk-qpsk-11)
- [Email Architecture & Protocols (SMTP, POP3, IMAP) (10)](#email-architecture--protocols-smtp-pop3-imap-10)
- [Application Layer & Well-Known Port Numbers (6)](#application-layer--well-known-port-numbers-6)
- [Pulse Code Modulation (PCM) & Signal Processing (6)](#pulse-code-modulation-pcm--signal-processing-6)
- [Switching Techniques (Circuit vs Packet Switching) (5)](#switching-techniques-circuit-vs-packet-switching-5)
- [WAN Technologies (SONET/SDH, ATM, WDM) (5)](#wan-technologies-sonetsdh-atm-wdm-5)
- [Network Layer (Packet Fragmentation & Tunneling) (4)](#network-layer-packet-fragmentation--tunneling-4)
- [Satellite Communication (4)](#satellite-communication-4)
- [Analog Modulation & Radio Receivers (3)](#analog-modulation--radio-receivers-3)
- [Spread Spectrum & Multiple Access (CDMA, FHSS, DSSS) (3)](#spread-spectrum--multiple-access-cdma-fhss-dsss-3)
- [Line Coding & Digital Encoding (2)](#line-coding--digital-encoding-2)
- [Address Resolution (ARP & RARP) (2)](#address-resolution-arp--rarp-2)
- [VLANs & Subnetting Comparison (2)](#vlans--subnetting-comparison-2)
- [High Availability & Redundancy Protocols (VRRP, HSRP) (1)](#high-availability--redundancy-protocols-vrrp-hsrp-1)

<!-- TOC END -->

---

## Subnetting & IP Addressing (124)


### Subnetting & CIDR Calculations (84)

1. **An organization is granted the IPv4 network block 14.24.74.0/24 and needs to segment it into two subnets: Subnet A (requires 120 addresses) and Subnet B (requires 60 addresses). Allocating sequentially from the requirement first to maximize remaining address space, state only the Network Address (with its CIDR mask) and the Broadcast Address for both subnets.** [SO IT 25-07-2026]

Answer: This is a VLSM problem. Allocate the larger subnet first, then take the smaller one from the space left over.

   Given block: 14.24.74.0/24 = 256 addresses (14.24.74.0 – 14.24.74.255)

   Step 1 – Subnet A (needs 120 addresses)
   - Host bits: 2^n >= 120 -> 2^7 = 128, so n = 7
   - Prefix = 32 − 7 = /25, block size 128
   - Range 14.24.74.0 – 14.24.74.127
   - Network address: `14.24.74.0/25`
   - Broadcast address: `14.24.74.127`

   Step 2 – Subnet B (needs 60 addresses)
   - Host bits: 2^n >= 60 -> 2^6 = 64, so n = 6
   - Prefix = 32 − 6 = /26, block size 64
   - Starts at the next free address after A: 14.24.74.128
   - Range 14.24.74.128 – 14.24.74.191
   - Network address: `14.24.74.128/26`
   - Broadcast address: `14.24.74.191`

   Final answer
   - Subnet A: network `14.24.74.0/25`, broadcast `14.24.74.127`
   - Subnet B: network `14.24.74.128/26`, broadcast `14.24.74.191`
   - Remaining free: `14.24.74.192/26` (64 addresses) for future growth

2. **An organization has been assigned the IPv4 network address 192.168.1.0/24. As part of the network deployment, the network administrator is required to divide the address space into four equal-sized subnets to support different departments. Determine the Network Address, Subnet Mask (both CIDR and dotted-decimal notation).** *[Officer (IT) 31 Jul 2026 bscs 01 (ET: N/A)]*

Answer: Four equal subnets means borrowing host bits until 2^n reaches 4.

   Given: 192.168.1.0/24, default mask 255.255.255.0

   Step 1 – bits to borrow: 2^n >= 4 -> 2^2 = 4, so n = 2
   Step 2 – new prefix = 24 + 2 = /26
   Step 3 – mask: /26 = 11111111.11111111.11111111.11000000 = `255.255.255.192`
   Step 4 – block size = 256 − 192 = 64, so subnets start 64 apart

Final answer – the mask is `/26` = `255.255.255.192` for all four:

| # | Network address | Broadcast address | Usable host range |
|---|---|---|---|
| 1 | 192.168.1.0/26 | 192.168.1.63 | 192.168.1.1 – 192.168.1.62 |
| 2 | 192.168.1.64/26 | 192.168.1.127 | 192.168.1.65 – 192.168.1.126 |
| 3 | 192.168.1.128/26 | 192.168.1.191 | 192.168.1.129 – 192.168.1.190 |
| 4 | 192.168.1.192/26 | 192.168.1.255 | 192.168.1.193 – 192.168.1.254 |

   - Each subnet holds 64 addresses = 62 usable hosts + 1 network + 1 broadcast.

3. **Subnetting logic requires precise binary calculation. A network engineer is tasked with dividing the internal network 192.168.10.0/24 into exactly 4 equal subnets for four different bank branches. Show the mathematical calculation to determine how many bits must be borrowed to create 4 subnets, and state the new Subnet Mask in both CIDR notation and decimal format.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

Answer: Given 192.168.10.0/24, default mask 255.255.255.0.

   Step 1 – bits to borrow
   - Number of subnets = 2^n, where n = borrowed bits
   - 2^n >= 4 -> 2^2 = 4, so n = 2 bits must be borrowed

   Step 2 – new prefix
   - New prefix = 24 + 2 = /26

   Step 3 – mask in binary and decimal
   ```
   Default /24 : 11111111.11111111.11111111.00000000 = 255.255.255.0
   Borrow 2    : 11111111.11111111.11111111.11000000 = 255.255.255.192
                                           ^^ these 2 bits are borrowed
   ```
   - Last octet 11000000 = 128 + 64 = 192

   Answer
   - Bits borrowed: 2
   - CIDR notation: `/26`
   - Decimal mask: `255.255.255.192`
   - Block size = 256 − 192 = 64, giving 4 subnets of 62 usable hosts each (192.168.10.0, .64, .128, .192)

4. **Network Address, Broadcast Address, Subnet Mask and Usable Host IP Range of: 10.0.0.0/30, 192.168.0.0/23, 172.16.1.0/24.** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

Answer:

(i) 10.0.0.0/30 – mask `255.255.255.252`, block size 4

| Item | Value |
|---|---|
| Network address | 10.0.0.0 |
| Broadcast address | 10.0.0.3 |
| Usable range | 10.0.0.1 – 10.0.0.2 |
| Usable hosts | 2 |

   - A /30 gives exactly 2 usable addresses, which is why it is the standard mask for a router-to-router point-to-point link.

(ii) 192.168.0.0/23 – mask `255.255.254.0`, block size 2 in the third octet

| Item | Value |
|---|---|
| Network address | 192.168.0.0 |
| Broadcast address | 192.168.1.255 |
| Usable range | 192.168.0.1 – 192.168.1.254 |
| Usable hosts | 510 |

(iii) 172.16.1.0/24 – mask `255.255.255.0`

| Item | Value |
|---|---|
| Network address | 172.16.1.0 |
| Broadcast address | 172.16.1.255 |
| Usable range | 172.16.1.1 – 172.16.1.254 |
| Usable hosts | 254 |

5. **A bank has the network block 192.168.10.0/24. The IT manager wants to divide this into 4 equal subnets.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
(a) How many bits do you need to borrow to make 4 subnets?
(b) What is the new Subnet Mask in dotted-decimal format?
(c) Write down the Network Address, the First Usable IP, and the Broadcast Address for the second subnet created. Show your calculation.

   Answer: Given 192.168.10.0/24, four equal subnets required.

   (a) Bits to borrow
   - 2^n >= 4 -> 2^2 = 4, so 2 bits are borrowed
   - New prefix = 24 + 2 = /26

   (b) New subnet mask
   - /26 = 11111111.11111111.11111111.11000000
   - Dotted decimal: `255.255.255.192`

   (c) The second subnet
   - Block size = 256 − 192 = 64, so subnets begin at .0, .64, .128, .192
   - Second subnet therefore starts at 192.168.10.64

| Item | Value | How it is found |
|---|---|---|
| Network address | 192.168.10.64 | Second multiple of the block size |
| First usable IP | 192.168.10.65 | Network address + 1 |
| Last usable IP | 192.168.10.126 | Broadcast − 1 |
| Broadcast address | 192.168.10.127 | Next network (128) − 1 |

   - Each subnet gives 64 − 2 = 62 usable host addresses.

6. **What is subnetting? For the network 192.168.1.0/22, how many usable host addresses does it have?** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*

Answer:

   What is subnetting
   - Subnetting is the process of dividing one large IP network into several smaller logical networks called subnets, by borrowing bits from the host portion and adding them to the network portion.
   - Benefits: less broadcast traffic, better security through separation, easier management, and efficient use of address space.

   Usable hosts in 192.168.1.0/22
   - Prefix /22 means 22 network bits, so host bits = 32 − 22 = 10
   - Total addresses = 2^10 = 1024
   - Usable hosts = 1024 − 2 = `1022` (subtracting the network and broadcast addresses)
   - Mask = `255.255.252.0`

   - Note: with a /22 mask the true network address of this block is 192.168.0.0/22, covering 192.168.0.0 – 192.168.3.255. The address 192.168.1.0 is an ordinary host address inside it.

7. **Given IP address 10.0.0.100 and Subnet mask 255.255.240.0 which is network address?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1449 (ET: N/A)]*

Answer: Mask 255.255.240.0 = /20.

   Step 1 – AND the IP with the mask, octet by octet
   ```
   IP    10 . 0 . 0        . 100   -> 00001010.00000000.00000000.01100100
   Mask 255 .255. 240      .   0   -> 11111111.11111111.11110000.00000000
   AND                             -> 00001010.00000000.00000000.00000000
   ```

   Step 2 – result
   - Network address: `10.0.0.0/20`
   - Block size in the third octet = 256 − 240 = 16, so subnets run 10.0.0.0, 10.0.16.0, 10.0.32.0 …
   - Since the third octet of the IP is 0, it falls in the first block.
   - Broadcast address: 10.0.15.255, usable range 10.0.0.1 – 10.0.15.254 (4094 hosts).

8. **Given IP address 10.10.0.0/16, you have divide the network into eight equal subnets. Find the subnet mask in dotted decimal and CIDR notation. Also find the first and last usable IP addresses of third subnet.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1362 (ET: BUET)], [DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1440 (ET: BUET)]*

Answer: Given 10.10.0.0/16, eight equal subnets required.

   Step 1 – bits to borrow
   - 2^n >= 8 -> 2^3 = 8, so n = 3 bits

   Step 2 – new prefix and mask
   - New prefix = 16 + 3 = `/19`
   - /19 = 11111111.11111111.11100000.00000000 = `255.255.224.0`

   Step 3 – block size
   - Third octet: 256 − 224 = 32, so subnets step by 32 in the third octet

| Subnet | Network | Broadcast |
|---|---|---|
| 1 | 10.10.0.0/19 | 10.10.31.255 |
| 2 | 10.10.32.0/19 | 10.10.63.255 |
| 3 | 10.10.64.0/19 | 10.10.95.255 |
| 4 | 10.10.96.0/19 | 10.10.127.255 |

   Step 4 – third subnet
   - Network 10.10.64.0
   - First usable IP: `10.10.64.1`
   - Last usable IP: `10.10.95.254`
   - Usable hosts per subnet = 2^13 − 2 = 8190

9. **Subnet mask & Total host calculation.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*

Answer:

   Subnet mask
   - A 32-bit number that separates the network portion from the host portion of an IP address. Network bits are 1, host bits are 0.
   - Example: /26 = 255.255.255.192 = 11111111.11111111.11111111.11000000.

   Total host calculation
   - Total addresses = 2^h, where h = 32 − prefix length
   - Usable hosts = 2^h − 2 (one address is the network ID, one is the broadcast address)
   - Number of subnets created = 2^n, where n = number of borrowed bits
   - Block size = 256 − (value of the interesting octet in the mask)

Quick reference table

| CIDR | Mask | Block | Total | Usable |
|---|---|---|---|---|
| /24 | 255.255.255.0 | 256 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 4 | 2 |

   - Exception: /31 links (RFC 3021) use both addresses, and /32 is a single host route.

10. **Given the network 245.248.128.0/20, divide the address space among three departments as follows:**
   **(a) Manager: half of the address space.**
   **(b) HR: one-quarter of the address space.**
   **(c) Admin: the remaining one-quarter.** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1437 (ET: BUET)]*

   **For each department, determine:**
   **(i) The network block (in CIDR notation).**
   **(ii) The IP address valid range.**
   **(iii) The number of valid hosts.** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1438 (ET: BUET)]*

   Answer: Given 245.248.128.0/20 = 4096 addresses, range 245.248.128.0 – 245.248.143.255.

   Step 1 – size each share
   - Manager = half of 4096 = 2048 -> host bits 11 -> prefix /21
   - HR = one quarter = 1024 -> host bits 10 -> prefix /22
   - Admin = remaining quarter = 1024 -> prefix /22

Step 2 – allocate sequentially

| Dept | (i) Block (CIDR) | (ii) Valid IP range | (iii) Valid hosts |
|---|---|---|---|
| Manager | 245.248.128.0/21 | 245.248.128.1 – 245.248.135.254 | 2046 |
| HR | 245.248.136.0/22 | 245.248.136.1 – 245.248.139.254 | 1022 |
| Admin | 245.248.140.0/22 | 245.248.140.1 – 245.248.143.254 | 1022 |

   Broadcast addresses
   - Manager: 245.248.135.255, HR: 245.248.139.255, Admin: 245.248.143.255
   - Masks: /21 = 255.255.248.0, /22 = 255.255.252.0
   - Check: 2048 + 1024 + 1024 = 4096, so the whole block is used with nothing left over.

11. **Find out the network address and Broadcast address of the address: 192.168.0.0/28** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1360 (ET: BUET)]*

Answer: /28 means host bits = 32 − 28 = 4, block size = 2^4 = 16, mask = 255.255.255.240.

   - Network address: `192.168.0.0`
   - Broadcast address: `192.168.0.15` (all 4 host bits set to 1)
   - Usable range: 192.168.0.1 – 192.168.0.14
   - Usable hosts: 16 − 2 = 14

   ```
   192.168.0.0000 0000  -> network   192.168.0.0
   192.168.0.0000 1111  -> broadcast 192.168.0.15
   ```

12. **(a) An organization wants to divide its LAN IP address 192.168.0.0/24 into 4 subnets according to buildings. The buildings IP address creiteria are given below.**

| Building block | Hosts need |
|---|---|
| A | 110 |
| B | 50 |
| C | 20 |
| D | 8 |

**Calculate the network and broadcast address of this network for each building block.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1443 (ET: N/A)]*

   Answer: This is VLSM. Sort the requirements largest first, then allocate sequentially.

   Given 192.168.0.0/24 = 256 addresses.

Step 1 – block size for each building

| Block | Hosts needed | Needs (hosts + 2) | Power of 2 | Prefix |
|---|---|---|---|---|
| A | 110 | 112 | 128 | /25 |
| B | 50 | 52 | 64 | /26 |
| C | 20 | 22 | 32 | /27 |
| D | 8 | 10 | 16 | /28 |

Step 2 – allocate in order, largest first

| Block | Network address | Broadcast address | Usable range | Usable hosts |
|---|---|---|---|---|
| A | 192.168.0.0/25 | 192.168.0.127 | .1 – .126 | 126 |
| B | 192.168.0.128/26 | 192.168.0.191 | .129 – .190 | 62 |
| C | 192.168.0.192/27 | 192.168.0.223 | .193 – .222 | 30 |
| D | 192.168.0.224/28 | 192.168.0.239 | .225 – .238 | 14 |

   - Total used = 128 + 64 + 32 + 16 = 240 addresses.
   - Left free: 192.168.0.240/28 (16 addresses) for future expansion.
   - Note: always add 2 to the host requirement before rounding up, because the network and broadcast addresses cannot be given to a host.

13. **(a) A network has been assigned the IP address 200.1.2.0/24. It has 3 subnets. Determine the following for each subnet:** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*
 * **(i) Total number of IP addresses**
 * **(ii) Range of usable IP addresses**
 * **(iii) Network address**
 * **(iv) Direct broadcast address**
 * **(v) Limited broadcast address.**

   Answer: Given 200.1.2.0/24 (Class C), 3 subnets required.

   Step 1 – bits to borrow
   - 2^n >= 3 -> 2^2 = 4, so borrow 2 bits (4 subnets are created, 3 are used)
   - New prefix = /26, mask 255.255.255.192, block size 64

Step 2 – details for each subnet

| Subnet | (iii) Network address | (ii) Usable range | (iv) Directed broadcast | (i) Total addresses |
|---|---|---|---|---|
| 1 | 200.1.2.0/26 | 200.1.2.1 – 200.1.2.62 | 200.1.2.63 | 64 |
| 2 | 200.1.2.64/26 | 200.1.2.65 – 200.1.2.126 | 200.1.2.127 | 64 |
| 3 | 200.1.2.128/26 | 200.1.2.129 – 200.1.2.190 | 200.1.2.191 | 64 |

   - (i) Total IP addresses per subnet = 2^6 = 64; usable = 62.
   - (v) Limited broadcast address = `255.255.255.255` for every subnet. It is the same for all networks, it is never routed, and it reaches only the local segment.
   - Difference to remember: a directed broadcast (200.1.2.63) targets one specific subnet and can in principle be routed; a limited broadcast (255.255.255.255) never leaves the local link.

14. **The IP address of a device in a network is 172.16.128.123/22. Answer the following questions:** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1343 (ET: N/A)]*
   * **i) What is the network address?**
   * **ii) What is the subnet mask for the given network?**
   * **iii) What is the broadcast address?**
   * **iv) What is the maximum number of devices this network can connect?**
   * **v) What is the IP address of the first host device in the network?**

   Answer: Given 172.16.128.123/22, host bits = 10, block size in the third octet = 256 − 252 = 4.

   - Third octet 128 is a multiple of 4, so the block begins at 172.16.128.0.

| # | Item | Value |
|---|---|---|
| i | Network address | `172.16.128.0` |
| ii | Subnet mask | `255.255.252.0` (/22) |
| iii | Broadcast address | `172.16.131.255` |
| iv | Maximum devices | 2^10 − 2 = `1022` |
| v | First host address | `172.16.128.1` |

   - Address range covered: 172.16.128.0 – 172.16.131.255, last usable host 172.16.131.254.

15. **Find the network address, subnet mask, broadcast address, and usable host IP range for the following IP address: 192.9.205.31/16.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1339 (ET: N/A)]*

Answer: Given 192.9.205.31/16. The prefix /16 is applied as written, ignoring the Class C default.

   - Mask: /16 = `255.255.0.0`
   - AND operation: 192.9.205.31 AND 255.255.0.0 -> `192.9.0.0`

| Item | Value |
|---|---|
| Network address | 192.9.0.0 |
| Subnet mask | 255.255.0.0 |
| Broadcast address | 192.9.255.255 |
| Usable host range | 192.9.0.1 – 192.9.255.254 |
| Usable hosts | 2^16 − 2 = 65,534 |

   - Note: 192.9.205.31 is by class a Class C address whose default mask is /24. Using /16 here is supernetting — combining 256 Class C networks into one larger block, which classless (CIDR) addressing permits.

16. **What is the CIDR Prefixes exactly represents the range of IP addresses 10.12.2.0 to 10.12.3.255?** *[BCIC Assistant Programmer 14.02.2025 compact it 1328 (ET: BUET)]*

Answer: The range 10.12.2.0 – 10.12.3.255 must be expressed as a single CIDR block.

   Step 1 – count the addresses
   - From 10.12.2.0 to 10.12.3.255 = 2 full /24 blocks = 2 × 256 = 512 addresses

   Step 2 – find the prefix
   - 512 = 2^9, so host bits = 9
   - Prefix = 32 − 9 = `/23`

   Step 3 – verify the boundary
   ```
   10.12.2.0 -> 00001010.00001100.00000010.00000000
   10.12.3.255-> 00001010.00001100.00000011.11111111
                                    ^^^^^^^ first 23 bits identical
   ```
   - Third octet 2 is even, so it is a valid /23 boundary.

   Answer: `10.12.2.0/23`, mask 255.255.254.0, broadcast 10.12.3.255, 510 usable hosts.

17. **Given IP address 192.168.0.0/28, determine Network address, Broadcast address, First usable IP, Last usable IP.** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*

Answer: /28 -> host bits = 4, block size = 16, mask = 255.255.255.240.

| Item | Value |
|---|---|
| Network address | 192.168.0.0 |
| Broadcast address | 192.168.0.15 |
| First usable IP | 192.168.0.1 |
| Last usable IP | 192.168.0.14 |

   - Usable hosts = 2^4 − 2 = 14.

18. **Given an IP address 192.168.111.169/28. Then Determine the (i) Network address (ii) Broadcast address (iii) First usable Host (iv) Last usable Host.** *[BBA Assistant Maintenance Engineer 12.07.2025 compact it 1431 (ET: BUET)]*

Answer: /28 -> host bits 4, block size 16, mask 255.255.255.240.

   Step – find the block that contains .169
   - Blocks in the last octet: 0, 16, 32 … 144, 160, 176 …
   - 169 falls between 160 and 175, so the block starts at 160.

| # | Item | Value |
|---|---|---|
| i | Network address | `192.168.111.160` |
| ii | Broadcast address | `192.168.111.175` |
| iii | First usable host | `192.168.111.161` |
| iv | Last usable host | `192.168.111.174` |

   - Usable hosts = 14.
   - Shortcut: network address = floor(169 ÷ 16) × 16 = 10 × 16 = 160.

19. **What is the maximum number of valid hosts in a network?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: The maximum number of valid (usable) hosts in a network is

   ```
   Usable hosts = 2^h − 2
   ```
   where h = number of host bits = 32 − prefix length.

   - Two addresses are subtracted: the all-zeros address is the network ID, and the all-ones address is the broadcast address. Neither can be assigned to a device.

   Examples
   - /24 -> 2^8 − 2 = 254
   - /26 -> 2^6 − 2 = 62
   - /30 -> 2^2 − 2 = 2
   - Class A (/8) -> 2^24 − 2 = 16,777,214, which is the largest possible in classful IPv4.

   - Exception: RFC 3021 allows a /31 to use both addresses on a point-to-point link, giving 2 hosts.

20. **Given IP address 10.2.3.20/22 find the Total valid Host address in this IP?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: Given 10.2.3.20/22.

   Step 1 – host bits
   - h = 32 − 22 = 10

   Step 2 – total and valid hosts
   - Total addresses = 2^10 = 1024
   - Valid (usable) hosts = 1024 − 2 = `1022`

   Supporting details
   - Mask = 255.255.252.0, block size in the third octet = 256 − 252 = 4
   - Third octet 3 falls in the block starting at 0, so the network is 10.2.0.0/22
   - Range 10.2.0.0 – 10.2.3.255, usable 10.2.0.1 – 10.2.3.254, broadcast 10.2.3.255

21. **Given IP address 192.168.1.50, Subnet Mask: 255.255.255.240. Find the valid IP range. Also find Network address and Broadcast address.** *[NWPGCL Assistant Manager (ICT) 12.01.2024 compact it 292 (ET: BUET)], [BTCL Assistant Manager (Technical) 2023 compact it 594 (ET: BUET)], [BPDB Assistant Engineer (CSE) 10.05.2024 compact it 389 (ET: BUET)], [BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 456 (ET: BUET)]*

Answer: Mask 255.255.255.240 = /28, host bits 4, block size = 256 − 240 = 16.

   Step 1 – find the block containing .50
   - Blocks in the last octet: 0, 16, 32, 48, 64 …
   - 50 falls between 48 and 63, so the block starts at 48.

| Item | Value |
|---|---|
| Network address | `192.168.1.48` |
| Valid host range | `192.168.1.49 – 192.168.1.62` |
| Broadcast address | `192.168.1.63` |
| Usable hosts | 14 |

   ```
   Network   192.168.1.0011 0000 = 192.168.1.48
   Broadcast 192.168.1.0011 1111 = 192.168.1.63
   ```

22. **Given IP Address: 192.168.5.154/27, Calculate a) Network Address b) First valid host c) Last valid host d) Broadcast address e) Subnet mask** *[NSDA Assistant Maintenance Engineer 11.05.2024 compact it 383 (ET: N/A)]*

Answer: /27 -> host bits 5, block size = 32, mask = 255.255.255.224.

   Find the block containing .154
   - Blocks: 0, 32, 64, 96, 128, 160 …
   - 154 falls between 128 and 159, so the block starts at 128.

| # | Item | Value |
|---|---|---|
| a | Network address | `192.168.5.128` |
| b | First valid host | `192.168.5.129` |
| c | Last valid host | `192.168.5.158` |
| d | Broadcast address | `192.168.5.159` |
| e | Subnet mask | `255.255.255.224` |

   - Usable hosts = 2^5 − 2 = 30.

23. **Given IP address 192.168. 2.0/ 24; Determine to network address and broadcast address.** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 405 (ET: N/A)]*

Answer: /24 -> host bits 8, mask 255.255.255.0.

   - Network address: `192.168.2.0`
   - Broadcast address: `192.168.2.255`
   - Usable host range: 192.168.2.1 – 192.168.2.254
   - Usable hosts: 254

   ```
   Network   192.168.2.00000000 = 192.168.2.0
   Broadcast 192.168.2.11111111 = 192.168.2.255
   ```

24. **Given a (slash) /26 based network address. Find Subnet mask, broadcast address, number of host, Number of valid host and number of subnet.** *[BKSP Assistant Programmer 13.07.2024 compact it 1459 (ET: N/A)]*

Answer: A /26 network — assuming it is carved out of a Class C /24 block.

| Item | Value | Working |
|---|---|---|
| Subnet mask | `255.255.255.192` | 11111111.11111111.11111111.11000000 |
| Block size | 64 | 256 − 192 |
| Number of hosts (total addresses) | 64 | 2^(32−26) = 2^6 |
| Number of valid hosts | 62 | 64 − 2 |
| Number of subnets | 4 | 2^2, borrowing 2 bits from /24 |
| Broadcast address | last address of each block | e.g. for 192.168.1.0/26 it is 192.168.1.63 |

The four subnets of 192.168.1.0/24

| Subnet | Network | Broadcast | Usable range |
|---|---|---|---|
| 1 | 192.168.1.0 | 192.168.1.63 | .1 – .62 |
| 2 | 192.168.1.64 | 192.168.1.127 | .65 – .126 |
| 3 | 192.168.1.128 | 192.168.1.191 | .129 – .190 |
| 4 | 192.168.1.192 | 192.168.1.255 | .193 – .254 |

   - Note: the number of subnets depends on the parent block. From a /16 parent, a /26 would give 2^10 = 1024 subnets.

25. **(a) Given 4 Network interface in a table and find which of the following network is on which network.** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 433 (ET: BUET)]*

Answer: The interface table was not printed with the question, so the method for deciding which interface belongs to which network is given.

   Method – AND the IP address with its subnet mask
   - The result of the bitwise AND is the network address of that interface.
   - Two interfaces are on the same network only when their network addresses AND their masks are both identical.

   Worked example
   ```
   Interface 1 : 192.168.1.10 /26   -> block size 64, 10 lies in 0–63  -> network 192.168.1.0/26
   Interface 2 : 192.168.1.70 /26   -> 70 lies in 64–127               -> network 192.168.1.64/26
   Interface 3 : 192.168.1.100/26   -> 100 lies in 64–127              -> network 192.168.1.64/26
   Interface 4 : 192.168.2.10 /26   -> different third octet           -> network 192.168.2.0/26
   ```
   - Result: interfaces 2 and 3 are on the same network and can talk directly. Interfaces 1 and 4 each sit on their own network and need a router.

   Quick shortcut without binary
   - Block size = 256 − (mask value of the interesting octet).
   - Network address = the largest multiple of the block size that is not greater than the octet value.

26. **6.10 An organization is granted the IPv4 network block 14.24.74.0/24 and needs to segment it into two subnets: Subnet A (requires 120 addresses) and Subnet B (requires 60 addresses). Allocating sequentially from the requirement first to maximize remaining address space, state only the Network Address (with its CIDR mask) and the Broadcast Address for both subnets.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

Answer: Same VLSM problem — largest subnet first.

   Given 14.24.74.0/24 = 256 addresses.

   Step 1 – Subnet A (120 addresses)
   - 2^7 = 128 >= 120, so 7 host bits -> `/25`, block size 128
   - Network `14.24.74.0/25`, broadcast `14.24.74.127`
   - Usable range 14.24.74.1 – 14.24.74.126 (126 hosts)

   Step 2 – Subnet B (60 addresses)
   - 2^6 = 64 >= 60, so 6 host bits -> `/26`, block size 64
   - Begins at the next free address, 14.24.74.128
   - Network `14.24.74.128/26`, broadcast `14.24.74.191`
   - Usable range 14.24.74.129 – 14.24.74.190 (62 hosts)

| Subnet | Requirement | Network address | Broadcast address |
|---|---|---|---|
| A | 120 | 14.24.74.0/25 | 14.24.74.127 |
| B | 60 | 14.24.74.128/26 | 14.24.74.191 |

   - Remaining free space: 14.24.74.192/26 (64 addresses).

27. **An IP address subnet mask is 255.255.255.224 which is the subnet address in this block?** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 507 (ET: N/A)]*

Answer: Mask 255.255.255.224 = /27.

   Step 1 – block size
   - 256 − 224 = 32, so subnet addresses step by 32 in the last octet.

   Step 2 – the subnet (block) addresses are the multiples of 32
   ```
   x.x.x.0    broadcast .31
   x.x.x.32   broadcast .63
   x.x.x.64   broadcast .95
   x.x.x.96   broadcast .127
   x.x.x.128  broadcast .159
   x.x.x.160  broadcast .191
   x.x.x.192  broadcast .223
   x.x.x.224  broadcast .255
   ```

   - So a given host address belongs to the block whose start is the largest multiple of 32 not greater than its last octet.
   - Rule: network address = floor(last octet ÷ 32) × 32. For 192.168.1.100, floor(100 ÷ 32) = 3, so the subnet address is 192.168.1.96/27.
   - Each /27 gives 32 addresses, 30 usable, and 8 subnets fit in one /24.

28. **What do you mean by Subnet and Subnet Mask? The network address of 172.16.0.0/19 provides how many subnets and hosts? What is the function of OSPF?** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 536 (ET: MIST)]*

Answer:

   Subnet and subnet mask
   - A subnet is a smaller network created by dividing a larger IP block, by borrowing bits from the host portion.
   - A subnet mask is the 32-bit number that shows which bits are network and which are host: network bits are 1, host bits are 0. Example: /26 = 255.255.255.192.

   Subnets and hosts in 172.16.0.0/19
   - 172.16.0.0 is a Class B address, so the default prefix is /16.
   - Borrowed bits = 19 − 16 = 3
   - Number of subnets = 2^3 = `8`
   - Host bits = 32 − 19 = 13
   - Hosts per subnet = 2^13 − 2 = `8190`
   - Mask = 255.255.224.0, block size in the third octet = 32
   - The eight subnets are 172.16.0.0, 172.16.32.0, 172.16.64.0, 172.16.96.0, 172.16.128.0, 172.16.160.0, 172.16.192.0, 172.16.224.0.

   Function of OSPF
   - OSPF (Open Shortest Path First) is a link-state, classless interior gateway protocol that finds the best path inside one autonomous system.
   - Each router builds a complete map of the area (the link-state database) and runs Dijkstra's shortest path first algorithm on it.
   - Metric is cost, based on bandwidth. It supports VLSM and CIDR, converges quickly, and sends only incremental updates rather than the whole table.
   - It uses areas (with Area 0 as the backbone) to keep large networks scalable, and authentication to secure routing updates.

29. **In HR department have 12 IP enable devices are available in our office and have a big IP block 172.16.5.0/24. To consider your HR department find a suitable IP block than also answer the following question.**
   **i. Subnet mask; ii. Number of usable IP address; iii. First and last IP Address of that block iv. Broadcast IP address** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 596 (ET: N/A)]*

   Answer: Given the block 172.16.5.0/24 and a requirement of 12 IP-enabled devices in HR.

   Step 1 – choose the right block size
   - Needed = 12 hosts + 2 (network and broadcast) = 14 addresses
   - Next power of 2: 2^4 = 16, so host bits = 4
   - Prefix = 32 − 4 = `/28`
   - Suitable block: `172.16.5.0/28`

Step 2 – the answers

| # | Item | Value |
|---|---|---|
| i | Subnet mask | `255.255.255.240` (/28) |
| ii | Usable IP addresses | 2^4 − 2 = `14` |
| iii | First and last usable IP | `172.16.5.1` and `172.16.5.14` |
| iv | Broadcast IP address | `172.16.5.15` |

   - 14 usable addresses cover the 12 devices with 2 spare for growth.
   - A /29 would give only 6 usable addresses, which is too few — that is why /28 is the smallest workable choice.
   - The rest of the /24 (172.16.5.16 onwards) stays free for the other departments.

30. **(b) Find out the default mask, network address and broadcast address of the classful IPv4 address: 172.16.99.45** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 480 (ET: N/A)]*

Answer: The address 172.16.99.45 must be read in the classful way.

   Step 1 – identify the class
   - First octet 172 lies in 128–191, so it is `Class B`.

   Step 2 – default mask
   - Class B default mask = `255.255.0.0` (/16)

   Step 3 – network address
   ```
   IP    172.16.99.45   -> 10101100.00010000.01100011.00101101
   Mask  255.255.0.0    -> 11111111.11111111.00000000.00000000
   AND   172.16.0.0
   ```
   - Network address: `172.16.0.0`

   Step 4 – broadcast address
   - Set all 16 host bits to 1: `172.16.255.255`

| Item | Value |
|---|---|
| Class | B |
| Default mask | 255.255.0.0 |
| Network address | 172.16.0.0 |
| Broadcast address | 172.16.255.255 |
| Usable range | 172.16.0.1 – 172.16.255.254 |
| Usable hosts | 65,534 |

31. **Identify the class, network IP address, direct broadcast address and limited broadcast address of the following IP address: (i) 1.2.3.4 (ii) 130.1.2.3 (iii) 220.15.1.10 (iv) 200.1.10.100** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 637 (ET: N/A)]*

Answer: Each address is read with its classful default mask.

| Address | Class | Network IP address | Directed broadcast | Limited broadcast |
|---|---|---|---|---|
| (i) 1.2.3.4 | A (1–126) | 1.0.0.0 | 1.255.255.255 | 255.255.255.255 |
| (ii) 130.1.2.3 | B (128–191) | 130.1.0.0 | 130.1.255.255 | 255.255.255.255 |
| (iii) 220.15.1.10 | C (192–223) | 220.15.1.0 | 220.15.1.255 | 255.255.255.255 |
| (iv) 200.1.10.100 | C (192–223) | 200.1.10.0 | 200.1.10.255 | 255.255.255.255 |

   Method
   - Class from the first octet; default masks /8, /16, /24 for A, B, C.
   - Network address – set all host bits to 0.
   - Directed broadcast – set all host bits to 1. It targets one named network and can in principle be routed to it (most routers block it today, because it was used in Smurf attacks).
   - Limited broadcast – always 255.255.255.255, the same for every network, and never forwarded by a router. It reaches only the local segment, and is what DHCP Discover uses.

32. **What is the subnet mask in 10.2.1.3/22 network?** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 637 (ET: N/A)]*

Answer: /22 means the first 22 bits are network bits.

   ```
   /22 -> 11111111.11111111.11111100.00000000
   ```
   - Third octet 11111100 = 128 + 64 + 32 + 16 + 8 + 4 = 252
   - Subnet mask: `255.255.252.0`

   Supporting details
   - Host bits = 32 − 22 = 10, so 1024 addresses and 1022 usable hosts.
   - Block size in the third octet = 256 − 252 = 4.
   - Third octet of the IP is 1, which falls in the block starting at 0, so the network is 10.2.0.0/22 and the broadcast is 10.2.3.255.

33. **Given IP Address: 192.168.5.154/26, Calculate network address and subnet mask.** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 657 (ET: N/A)]*

Answer: /26 -> host bits 6, block size = 64, mask = 255.255.255.192.

   Step – find the block containing .154
   - Blocks in the last octet: 0, 64, 128, 192
   - 154 falls between 128 and 191, so the block starts at 128.

| Item | Value |
|---|---|
| Network address | `192.168.5.128` |
| Subnet mask | `255.255.255.192` (/26) |
| Broadcast address | 192.168.5.191 |
| Usable range | 192.168.5.129 – 192.168.5.190 |
| Usable hosts | 62 |

   ```
   Mask /26  : 11111111.11111111.11111111.11000000 = 255.255.255.192
   IP  .154  : 10011010
   AND       : 10000000 = 128
   ```

34. **Which subnet mask would be appropriate for address range to submit for up to LANs, with each LAN contains 5 to 26 hosts?** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 659 (ET: N/A)]*

Answer: Each LAN must hold up to 26 hosts.

   Step 1 – addresses required
   - 26 hosts + 2 (network and broadcast) = 28 addresses

   Step 2 – round up to a power of 2
   - 2^4 = 16, too small
   - 2^5 = 32 >= 28, so host bits = 5

   Step 3 – prefix and mask
   - Prefix = 32 − 5 = `/27`
   - Mask = 11111111.11111111.11111111.11100000 = `255.255.255.224`

   Check
   - Usable hosts = 2^5 − 2 = 30, which covers the 5-to-26 range with 4 spare.
   - Block size = 32, so eight such LANs fit in one /24, for example 192.168.1.0/27, .32/27, .64/27 … .224/27.
   - A /28 would give only 14 usable hosts, which is not enough for 26.

35. **Given IP Address: 192.168.19.24/29, find out the following IP Class & type, Number of Host, Network address, Broadcast address, Wildcard, and Subnet mask.** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 659 (ET: N/A)]*

Answer: Given 192.168.19.24/29.

| Item | Value | Working |
|---|---|---|
| IP class and type | Class C, private | First octet 192 is in 192–223; 192.168.x.x is RFC 1918 private |
| Number of hosts | 6 usable (8 total) | 2^3 = 8, minus 2 |
| Network address | `192.168.19.24` | Block size 8; 24 is a multiple of 8 |
| Broadcast address | `192.168.19.31` | 24 + 8 − 1 |
| Wildcard mask | `0.0.0.7` | 255.255.255.255 − 255.255.255.248 |
| Subnet mask | `255.255.255.248` | /29 = 11111111.11111111.11111111.11111000 |

   - Usable range: 192.168.19.25 – 192.168.19.30.
   - The wildcard mask is the inverse of the subnet mask and is what Cisco ACLs and OSPF network statements use; a 0 bit means "must match", a 1 bit means "ignore".

36. **Find network address, subnet mask, broadcast address and IP host range of 192.168.100.128/26** *[GTCL Assistant Engineer (CSE) 2022 compact it 685 (ET: BUET)]*

Answer: /26 -> host bits 6, block size 64, mask 255.255.255.192.

   - The last octet 128 is a multiple of 64, so it is itself a valid network address.

| Item | Value |
|---|---|
| Network address | `192.168.100.128` |
| Subnet mask | `255.255.255.192` |
| Broadcast address | `192.168.100.191` |
| IP host range | `192.168.100.129 – 192.168.100.190` |
| Usable hosts | 62 |

   - This is the third of the four /26 subnets of 192.168.100.0/24 (.0, .64, .128, .192).

37. **What is subnet mask? Given IP address 192.168.0.0/29 find 10^{\text{th}} and 22^{\text{th}} subnet first host address and last host address.** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 701 (ET: BUET)]*

Answer:

   What is a subnet mask
   - A 32-bit value that marks which bits of an IP address are the network part (1s) and which are the host part (0s). Combined with the IP address by a bitwise AND, it yields the network address, and it tells a host whether a destination is local or must go through the gateway.

   Given 192.168.0.0/29
   - Host bits = 3, block size = 2^3 = `8`, mask = `255.255.255.248`
   - Usable hosts per subnet = 8 − 2 = 6
   - Subnets step through the last octet in 8s: 0, 8, 16, 24 …

   Finding the nth subnet
   - Network address of subnet n = (n − 1) × 8

   10th subnet
   - (10 − 1) × 8 = 72 -> network `192.168.0.72/29`
   - First host: `192.168.0.73`
   - Last host: `192.168.0.78`
   - Broadcast: 192.168.0.79

   22nd subnet
   - (22 − 1) × 8 = 168 -> network `192.168.0.168/29`
   - First host: `192.168.0.169`
   - Last host: `192.168.0.174`
   - Broadcast: 192.168.0.175

| Subnet | Network | First host | Last host | Broadcast |
|---|---|---|---|---|
| 10th | 192.168.0.72 | 192.168.0.73 | 192.168.0.78 | 192.168.0.79 |
| 22nd | 192.168.0.168 | 192.168.0.169 | 192.168.0.174 | 192.168.0.175 |

   - A /24 divided into /29 gives 32 subnets, so both the 10th and the 22nd exist.

38. **Given IP: 168.20.96.63, Subnet mask: 255.255.192.0 Find network address, broadcast address and number of host.** *[Petrobangla Assistant Manager (IT) 16.09.2022 compact it 712 (ET: BUET)]*

Answer: Mask 255.255.192.0 = /18 (11111111.11111111.11000000.00000000).

   Step 1 – block size
   - Third octet: 256 − 192 = 64, so networks step 168.20.0.0, 168.20.64.0, 168.20.128.0, 168.20.192.0

   Step 2 – find the block containing 168.20.96.63
   - Third octet 96 lies between 64 and 127, so the block starts at 64.

| Item | Value |
|---|---|
| Network address | `168.20.64.0` |
| Broadcast address | `168.20.127.255` |
| Usable range | 168.20.64.1 – 168.20.127.254 |
| Number of hosts | 2^14 = 16,384 total, `16,382` usable |

   - Host bits = 32 − 18 = 14.
   - Note that 168.20.96.63 is an ordinary host address here, not a broadcast address — the .63 only looks like one because of the /24 habit.

39. **An IP address is: 172.162.100.25/27, Find out the following: (a) Network Address (b) IP class (c) Subnet mask (d) Broadcast address (e) Hosts per subnet** *[IDRA Assistant Network Administrator 2022 compact it 727 (ET: N/A)]*

Answer: Given 172.162.100.25/27 -> host bits 5, block size 32, mask 255.255.255.224.

   - Blocks in the last octet: 0, 32, 64, 96, 128 …
   - 25 lies between 0 and 31, so the block starts at 0.

| # | Item | Value |
|---|---|---|
| a | Network address | `172.162.100.0` |
| b | IP class | `Class B` (first octet 172 is in 128–191) |
| c | Subnet mask | `255.255.255.224` |
| d | Broadcast address | `172.162.100.31` |
| e | Hosts per subnet | 2^5 − 2 = `30` |

   - Usable range: 172.162.100.1 – 172.162.100.30.
   - Note: 172.162.x.x is a public Class B address. The private Class B block is only 172.16 – 172.31.

40. **A network IP address is 172.16.236.92/27. Find out the: (a) Subnet mask (b) Network Address (c) Broadcast Address** *[NWPGCL Junior Assistant Manager (IT) 2022 compact it 731 (ET: N/A)]*

Answer: /27 -> host bits 5, block size = 32, mask = 255.255.255.224.

   Find the block containing .92
   - Blocks: 0, 32, 64, 96, 128 …
   - 92 lies between 64 and 95, so the block starts at 64.

| # | Item | Value |
|---|---|---|
| a | Subnet mask | `255.255.255.224` |
| b | Network address | `172.16.236.64` |
| c | Broadcast address | `172.16.236.95` |

   - Usable range: 172.16.236.65 – 172.16.236.94 (30 hosts).
   - Shortcut: floor(92 ÷ 32) = 2, and 2 × 32 = 64.

41. **Given IP address 172.3.16.156/23 and find out the following answer: (i) Network address (ii) Subnet mask (iii) Number of host** *[BOF Assistant Programmer 2022 compact it 733 (ET: MIST)]*

Answer: /23 -> host bits 9, mask 255.255.254.0, block size in the third octet = 256 − 254 = 2.

   Find the block containing 172.3.16.156
   - Third octet 16 is even, so it is itself the start of a /23 block covering third octets 16 and 17.

| # | Item | Value |
|---|---|---|
| i | Network address | `172.3.16.0` |
| ii | Subnet mask | `255.255.254.0` |
| iii | Number of hosts | 2^9 = 512 total, `510` usable |

   - Address range 172.3.16.0 – 172.3.17.255, usable 172.3.16.1 – 172.3.17.254, broadcast 172.3.17.255.
   - Rule for /23: the block always starts on an even third octet.

42. **Answer the following: (i) 192.168.10.0/23, How many usable address? (ii) 192.168.10.0/23, Find subnet mask. (iii) 192.168.10.0/23, Find Broadcast Address. (iv) 192.168.10.0/23, What is last usable host?** *[BTCL Assistant Manager (Technical) 2021 compact it 764 (ET: BUET)]*

Answer: For 192.168.10.0/23 — host bits = 9, block size in the third octet = 2, and 10 is even, so this is a valid network address.

| # | Question | Answer |
|---|---|---|
| i | Usable addresses | 2^9 − 2 = `510` |
| ii | Subnet mask | `255.255.254.0` |
| iii | Broadcast address | `192.168.11.255` |
| iv | Last usable host | `192.168.11.254` |

   - Full range: 192.168.10.0 – 192.168.11.255, usable 192.168.10.1 – 192.168.11.254.
   - A /23 is simply two /24 blocks merged, which is why the range spans both 192.168.10.x and 192.168.11.x.

43. **(ii) CIDR কী? 192.168.100.9/26 IP address থেকে (a) Total subnets (b) Block size (c) Valid Hosts (d) Total hosts বের করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 788 (ET: N/A)]*

Answer:

   What is CIDR
   - CIDR (Classless Inter-Domain Routing) removes the fixed A/B/C classes and lets any prefix length from /0 to /32 be used, written as address/prefix (192.168.100.9/26).
   - It was introduced in RFC 1519 (1993) to stop the address wastage of classful addressing and to shrink routing tables through route aggregation (supernetting).
   - It also makes VLSM possible, so different subnets of one network can have different sizes.

   Calculations for 192.168.100.9/26
   - Class C address, default prefix /24, so borrowed bits = 26 − 24 = 2
   - Host bits = 32 − 26 = 6

| # | Item | Value | Working |
|---|---|---|---|
| a | Total subnets | `4` | 2^2 |
| b | Block size | `64` | 256 − 192 |
| c | Valid hosts | `62` | 2^6 − 2 |
| d | Total hosts | `64` | 2^6 |

   - Mask = 255.255.255.192. The address .9 falls in the first block, so the network is 192.168.100.0/26, broadcast 192.168.100.63, usable 192.168.100.1 – 192.168.100.62.

44. **(a) What is the usable number of host IP addresses available on a network that has a /26 mask? Write down the subset mask of this network. Write down the first and the last IP address that can be assigned to host PCs if the network address is 192.168.30.128/26. What address should be used for broadcast purpose in this Network?** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 801-802 (ET: N/A)]*

Answer: For a /26 mask — host bits = 32 − 26 = 6.

   Usable hosts and mask
   - Total addresses = 2^6 = 64
   - Usable hosts = 64 − 2 = `62`
   - Subnet mask = `255.255.255.192` (11111111.11111111.11111111.11000000)

   For the network 192.168.30.128/26
   - Block size = 64, and 128 is a multiple of 64, so this is a valid network address covering .128 – .191.

| Item | Value |
|---|---|
| Network address | 192.168.30.128 |
| First host IP | `192.168.30.129` |
| Last host IP | `192.168.30.190` |
| Broadcast address | `192.168.30.191` |

   - The address used for broadcast in this network is `192.168.30.191` (all 6 host bits set to 1).

45. **Answer the following: (i) 192.168.10.2/28, Find subnet mask. (ii) 192.168.10.2/28, Find Network Address. (iii) 192.168.10.2/28, Find IP Address of the first host? (iv) 192.168.10.2/28, Find IP Address of the last host? (v) 192.168.10.2/28, Find Broadcast Address.** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*

Answer: /28 -> host bits 4, block size 16, mask 255.255.255.240.

   - .2 lies between 0 and 15, so the block starts at 0.

| # | Item | Value |
|---|---|---|
| i | Subnet mask | `255.255.255.240` |
| ii | Network address | `192.168.10.0` |
| iii | First host | `192.168.10.1` |
| iv | Last host | `192.168.10.14` |
| v | Broadcast address | `192.168.10.15` |

   - Usable hosts = 14.

46. **A network address is given 172.18.10.0/23, divide this network address into 4 subnets and find every subnet address, start address, subnet mask, broadcast address etc.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 843-844 (ET: N/A)]*

Answer: Given 172.18.10.0/23, four equal subnets.

   Step 1 – bits to borrow
   - 2^n >= 4 -> n = 2 bits
   - New prefix = 23 + 2 = `/25`, mask `255.255.255.128`, block size 128

   Step 2 – the four subnets
   - The /23 covers 172.18.10.0 – 172.18.11.255, so the 128-address blocks are:

| Subnet | Network (subnet address) | Start (first usable) | Last usable | Broadcast | Mask |
|---|---|---|---|---|---|
| 1 | 172.18.10.0/25 | 172.18.10.1 | 172.18.10.126 | 172.18.10.127 | 255.255.255.128 |
| 2 | 172.18.10.128/25 | 172.18.10.129 | 172.18.10.254 | 172.18.10.255 | 255.255.255.128 |
| 3 | 172.18.11.0/25 | 172.18.11.1 | 172.18.11.126 | 172.18.11.127 | 255.255.255.128 |
| 4 | 172.18.11.128/25 | 172.18.11.129 | 172.18.11.254 | 172.18.11.255 | 255.255.255.128 |

   - Usable hosts per subnet = 2^7 − 2 = 126.
   - Check: 4 × 128 = 512 = the full size of a /23.

47. **A network address is given 172.168.0.0/28, divide this network address into 4 subnets and find every subnet address, start address, subnet mask, broadcast address etc.** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 856 (ET: N/A)]*

Answer: Given 172.168.0.0/28 = 16 addresses only, four equal subnets.

   Step 1 – bits to borrow
   - 2^n >= 4 -> n = 2
   - New prefix = 28 + 2 = `/30`, mask `255.255.255.252`, block size 4

Step 2 – the four subnets

| Subnet | Network | Start (first usable) | Last usable | Broadcast | Mask |
|---|---|---|---|---|---|
| 1 | 172.168.0.0/30 | 172.168.0.1 | 172.168.0.2 | 172.168.0.3 | 255.255.255.252 |
| 2 | 172.168.0.4/30 | 172.168.0.5 | 172.168.0.6 | 172.168.0.7 | 255.255.255.252 |
| 3 | 172.168.0.8/30 | 172.168.0.9 | 172.168.0.10 | 172.168.0.11 | 255.255.255.252 |
| 4 | 172.168.0.12/30 | 172.168.0.13 | 172.168.0.14 | 172.168.0.15 | 255.255.255.252 |

   - Usable hosts per subnet = 2^2 − 2 = 2, which is exactly right for a router-to-router WAN link but useless for a LAN.
   - Check: 4 × 4 = 16 = the full size of a /28.

48. **In a “Class A” network total 20 subnets are needed with maximum 260 hosts per subnets. Can 255.255.255.0 subnet mask be used in this?** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 862 (ET: BUET)]*

Answer: No — `255.255.255.0 cannot be used`.

   Step 1 – what the proposed mask gives
   - 255.255.255.0 = /24, host bits = 8
   - Usable hosts per subnet = 2^8 − 2 = `254`
   - Requirement is 260 hosts per subnet, and 254 < 260, so it fails.

   Step 2 – the mask that does work
   - Hosts needed = 260 + 2 = 262
   - 2^8 = 256, too small; 2^9 = 512 >= 262, so host bits = 9
   - Prefix = 32 − 9 = `/23`, mask = `255.255.254.0`, giving 510 usable hosts

   Step 3 – check the subnet requirement
   - Class A default is /8, so borrowed bits = 23 − 8 = 15
   - Subnets available = 2^15 = 32,768, far more than the 20 required

   Answer
   - 255.255.255.0 is rejected because it supports only 254 hosts.
   - Use `255.255.254.0` (/23): 510 usable hosts per subnet and 32,768 subnets, satisfying both conditions.
   - Rule to remember: always size the mask by the host requirement first, then verify that the subnet count is still enough.

49. **Find Network address, Valid Host, Subnet mask and Broadcast address from 172.16.128.120/25.** *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 compact it 867 (ET: BUET)]*

Answer: /25 -> host bits 7, block size = 128, mask = 255.255.255.128.

   - Blocks in the last octet: 0 and 128. The value 120 lies in 0–127, so the block starts at 0.

| Item | Value |
|---|---|
| Network address | `172.16.128.0` |
| Subnet mask | `255.255.255.128` |
| Valid host range | `172.16.128.1 – 172.16.128.126` |
| Broadcast address | `172.16.128.127` |
| Valid hosts | 2^7 − 2 = 126 |

   - Careful: the third octet 128 is part of the address, not the subnet boundary. Only the last octet is split by a /25.

50. **What is the range of class C IPv4 address? Suppose, Class C network has four subnets. How many usable PC needed each subnet?** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 875-876 (ET: BUET)]*

Answer:

   Range of Class C IPv4 addresses
   - First octet 192 – 223, so the full range is `192.0.0.0 – 223.255.255.255`.
   - Default mask 255.255.255.0 (/24); leading bits 110.
   - Each Class C network has 2^8 − 2 = 254 usable hosts.

   Class C network divided into four subnets
   - Bits to borrow: 2^n >= 4 -> n = 2
   - New prefix = 24 + 2 = /26, mask 255.255.255.192, block size 64
   - Usable PCs per subnet = 2^6 − 2 = `62`

| Subnet | Network | Broadcast | Usable range | Usable PCs |
|---|---|---|---|---|
| 1 | 192.168.1.0/26 | 192.168.1.63 | .1 – .62 | 62 |
| 2 | 192.168.1.64/26 | 192.168.1.127 | .65 – .126 | 62 |
| 3 | 192.168.1.128/26 | 192.168.1.191 | .129 – .190 | 62 |
| 4 | 192.168.1.192/26 | 192.168.1.255 | .193 – .254 | 62 |

   - Total usable = 4 × 62 = 248, against 254 in the unsubnetted /24. The 6 lost addresses are the extra network and broadcast addresses that subnetting creates.

51. **(a) What is the subnet mask of 10.2.1.3/26 and What is the usable number of IP address on network that has a 26 mask?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 886 (ET: N/A)]*

Answer: Given 10.2.1.3/26.

   Subnet mask
   - /26 = 11111111.11111111.11111111.11000000
   - Last octet = 128 + 64 = 192
   - Mask: `255.255.255.192`

   Usable IP addresses on a /26 network
   - Host bits = 32 − 26 = 6
   - Total addresses = 2^6 = 64
   - Usable = 64 − 2 = `62`

   Supporting detail
   - Block size = 64, and .3 lies in 0–63, so the network is 10.2.1.0/26, broadcast 10.2.1.63, usable range 10.2.1.1 – 10.2.1.62.

52. **172.168.128.0/20 এর Broadcast Address বের কর এবং কতগুলো Computer (Host) Connect করা যাবে?** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 913 (ET: BUET)]*

Answer: Given 172.168.128.0/20.

   Step 1 – mask and block size
   - /20 -> 11111111.11111111.11110000.00000000 = 255.255.240.0
   - Block size in the third octet = 256 − 240 = 16
   - 128 is a multiple of 16, so the block runs from third octet 128 to 143.

   Step 2 – broadcast address
   - Set all 12 host bits to 1
   - Broadcast address: `172.168.143.255`
   - Full range: 172.168.128.0 – 172.168.143.255

   Step 3 – number of hosts
   - Host bits = 32 − 20 = 12
   - Total = 2^12 = 4096
   - Connectable computers = 4096 − 2 = `4094`
   - Usable range: 172.168.128.1 – 172.168.143.254

53. **Suppose a network with IP address 192.16.0.0 is divided into 2 subnets, find number of hosts per subnet. Also for the first subnet, find- (i) First Subnet address (ii) First host address (iii) Last host address (iv) Broadcast address** *[BAUST Assistant Programmer 2021 compact it 919 (ET: N/A)]*

Answer: 192.16.0.0 has first octet 192, so it is a Class C address with default mask /24 (256 addresses).

   Step 1 – divide into 2 subnets
   - 2^n >= 2 -> n = 1 bit borrowed
   - New prefix = 24 + 1 = /25, mask 255.255.255.128, block size 128
   - Hosts per subnet = 2^7 − 2 = `126`

Step 2 – the first subnet

| # | Item | Value |
|---|---|---|
| i | First subnet address | `192.16.0.0/25` |
| ii | First host address | `192.16.0.1` |
| iii | Last host address | `192.16.0.126` |
| iv | Broadcast address | `192.16.0.127` |

   - The second subnet is 192.16.0.128/25, hosts 192.16.0.129 – 192.16.0.254, broadcast 192.16.0.255.

54. **Find the Subnet mask from the following IP: 192.168.3.0/22** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 922 (ET: N/A)]*

Answer: /22 means 22 network bits.

   ```
   /22 -> 11111111.11111111.11111100.00000000
   ```
   - Third octet 11111100 = 252
   - Subnet mask: `255.255.252.0`

   Supporting details
   - Host bits = 10, total addresses 1024, usable hosts 1022.
   - Block size in the third octet = 256 − 252 = 4, so blocks begin at third octet 0, 4, 8, 12 …
   - The given third octet 3 falls in the block starting at 0, so the actual network is 192.168.0.0/22, covering 192.168.0.0 – 192.168.3.255 with broadcast 192.168.3.255.

55. **VLSM Subnetting. Given an IP address, 192.168.0.0/20 For creating 4 subnets department of A, B, C, D with 2000, 1000, 6000 and 8000 hosts, find out every department first and last IP address. Also write the subnet mask of q.x.y.z/notation.** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 927 (ET: CTI)]*

Answer: First check whether the given block is large enough.

Step 1 – size each department (hosts + 2, rounded up to a power of 2)

| Dept | Hosts | Needs | Block | Prefix |
|---|---|---|---|---|
| D | 8000 | 8002 | 8192 | /19 |
| C | 6000 | 6002 | 8192 | /19 |
| A | 2000 | 2002 | 2048 | /21 |
| B | 1000 | 1002 | 1024 | /22 |

   - Total required = 8192 + 8192 + 2048 + 1024 = 19,456 addresses.
   - A /20 holds only 2^12 = 4096 addresses, so `192.168.0.0/20 is too small`. The smallest block that fits is a /17 (32,768 addresses).
   - The allocation below therefore uses `192.168.0.0/17`. The method is identical; only the parent prefix changes.

Step 2 – VLSM allocation, largest first

| Dept | Hosts | Block (CIDR) | Mask | First IP | Last IP | Broadcast | Usable |
|---|---|---|---|---|---|---|---|
| D | 8000 | 192.168.0.0/19 | 255.255.224.0 | 192.168.0.1 | 192.168.31.254 | 192.168.31.255 | 8190 |
| C | 6000 | 192.168.32.0/19 | 255.255.224.0 | 192.168.32.1 | 192.168.63.254 | 192.168.63.255 | 8190 |
| A | 2000 | 192.168.64.0/21 | 255.255.248.0 | 192.168.64.1 | 192.168.71.254 | 192.168.71.255 | 2046 |
| B | 1000 | 192.168.72.0/22 | 255.255.252.0 | 192.168.72.1 | 192.168.75.254 | 192.168.75.255 | 1022 |

   - Free space left: 192.168.76.0 onwards, inside the /17.
   - The two rules of VLSM used here: always allocate the biggest requirement first, and always start each new block on a boundary that is a multiple of its own size. <!-- verify -->

56. **You are given a IP address 172.16.20.0/25 have four subnets. For each department find the following information. (CSE, EEE, IPE, PME)** *[NRCC Assistant Programmer 2021 compact it 931 (ET: N/A)]*

Answer: Given 172.16.20.0/25 = 128 addresses, four subnets for CSE, EEE, IPE and PME.

   Step 1 – bits to borrow
   - 2^n >= 4 -> n = 2
   - New prefix = 25 + 2 = `/27`, mask `255.255.255.224`, block size 32

Step 2 – allocation

| Department | Network address | First usable | Last usable | Broadcast | Mask | Usable hosts |
|---|---|---|---|---|---|---|
| CSE | 172.16.20.0/27 | 172.16.20.1 | 172.16.20.30 | 172.16.20.31 | 255.255.255.224 | 30 |
| EEE | 172.16.20.32/27 | 172.16.20.33 | 172.16.20.62 | 172.16.20.63 | 255.255.255.224 | 30 |
| IPE | 172.16.20.64/27 | 172.16.20.65 | 172.16.20.94 | 172.16.20.95 | 255.255.255.224 | 30 |
| PME | 172.16.20.96/27 | 172.16.20.97 | 172.16.20.126 | 172.16.20.127 | 255.255.255.224 | 30 |

   - Check: 4 × 32 = 128, which exactly fills the /25.

57. **Using the IP address 192.168.10.0/23 find out- (i) Subnet/First address (ii) Last Address (iii) Subnet mask** *[SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)]*

Answer: /23 -> host bits 9, mask 255.255.254.0, block size in the third octet = 2. The value 10 is even, so this is a valid network address.

| # | Item | Value |
|---|---|---|
| i | Subnet / first address | `192.168.10.0` (first usable host 192.168.10.1) |
| ii | Last address | `192.168.11.255` (last usable host 192.168.11.254) |
| iii | Subnet mask | `255.255.254.0` |

   - Total addresses = 2^9 = 512, usable hosts = 510.
   - The block spans two /24 ranges, 192.168.10.x and 192.168.11.x, with the broadcast at 192.168.11.255.

58. **Consider the IP address 10.20.30.0/25 now answer the below question: (i) What is the subnet mask of the above IP address? (ii) How many host per subnet have? (iii) What is the Broadcast address of this 10.20.30.0/3 IP address?** *[Janata Bank Assistant System Administrator 2021 compact it 938 (ET: N/A)]*

Answer: Given 10.20.30.0/25 -> host bits 7, block size 128, mask 255.255.255.128.

| # | Item | Value |
|---|---|---|
| i | Subnet mask | `255.255.255.128` |
| ii | Hosts per subnet | 2^7 − 2 = `126` |
| iii | Broadcast address | `10.20.30.127` |

   - Network address 10.20.30.0, usable range 10.20.30.1 – 10.20.30.126.
   - The second /25 of the same /24 would be 10.20.30.128, with broadcast 10.20.30.255.

59. **২. 192.168.10.0/28 এর জন্য সাবনেট মাস্ক হবে কোনটি?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*

Answer: The subnet mask for /28 is `255.255.255.240`.

   ```
   /28 -> 11111111.11111111.11111111.11110000
   Last octet: 128 + 64 + 32 + 16 = 240
   ```
   - Host bits = 32 − 28 = 4, so 16 addresses per block and 14 usable hosts.
   - Block size = 256 − 240 = 16, so 192.168.10.0/28 covers 192.168.10.0 – 192.168.10.15, with broadcast 192.168.10.15.
   - Sixteen /28 subnets fit inside one /24.

60. **A IP Address is: 172.16.128.120/25 now answers the following questions: (i) What is the network address of this IP? (ii) What is the subnet mask? (iii) What is the broadcast address? (iv) How many connection is possible in this network?** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 975 (ET: BUET)]*

Answer: Given 172.16.128.120/25 -> host bits 7, block size 128, mask 255.255.255.128.

   - In the last octet the blocks are 0 and 128. The value 120 lies in 0–127, so the block starts at 0.

| # | Item | Value |
|---|---|---|
| i | Network address | `172.16.128.0` |
| ii | Subnet mask | `255.255.255.128` |
| iii | Broadcast address | `172.16.128.127` |
| iv | Possible connections | 2^7 − 2 = `126` |

   - Usable range: 172.16.128.1 – 172.16.128.126.
   - Watch out: the third octet 128 is not the subnet boundary here — a /25 only splits the last octet.

61. **(a) A IP address is 172.20.0.0/27. How many subnets and hosts per subnet?** *[National University Assistant Programmer 2020 compact it 977 (ET: DU)]*

Answer: Given 172.20.0.0/27. First octet 172 means this is a Class B address, so the default prefix is /16.

   Step 1 – borrowed bits
   - Borrowed = 27 − 16 = 11
   - Number of subnets = 2^11 = `2048`

   Step 2 – hosts per subnet
   - Host bits = 32 − 27 = 5
   - Total addresses = 2^5 = 32
   - Usable hosts = 32 − 2 = `30`

   Check
   - 2048 × 32 = 65,536, which is exactly the size of a Class B network.
   - Mask = 255.255.255.224, block size 32, so subnets run 172.20.0.0, 172.20.0.32, 172.20.0.64 … 172.20.255.224.

62. **Given IP address 172.16.128.120/25 what is the subnet mask, network address, broadcast address and total usable host in this network?** *[NACTAR Assistant Instructor (ICT) 2020 compact it 991 (ET: N/A)]*

Answer: /25 -> host bits 7, block size 128, mask 255.255.255.128. The value 120 lies in 0–127, so the block starts at 0.

| Item | Value |
|---|---|
| Subnet mask | `255.255.255.128` |
| Network address | `172.16.128.0` |
| Broadcast address | `172.16.128.127` |
| Total usable hosts | 2^7 − 2 = `126` |

   - Usable range: 172.16.128.1 – 172.16.128.126.

63. **Given IP address is 172.168.10.0/24, administrator wants to create 32 subnets, then find out sub netmask, number of address of each subnet, first and last address of subnet 1, first and last address of subnet 32.** *[Combined 4 Banks Assistant Programmer 2020 compact it 1012 (ET: DU)]*

Answer: Given 172.168.10.0/24, 32 subnets required.

   Step 1 – bits to borrow
   - 2^n >= 32 -> 2^5 = 32, so n = 5 bits
   - New prefix = 24 + 5 = `/29`

   Step 2 – subnet mask
   - /29 = 11111111.11111111.11111111.11111000 = `255.255.255.248`

   Step 3 – addresses per subnet
   - Host bits = 3, so `8` addresses per subnet (6 usable)
   - Block size = 256 − 248 = 8, so subnets step by 8

Step 4 – first and last subnets

| Subnet | Network | First address | Last address | Usable range |
|---|---|---|---|---|
| 1 | 172.168.10.0/29 | `172.168.10.0` | `172.168.10.7` | .1 – .6 |
| 32 | 172.168.10.248/29 | `172.168.10.248` | `172.168.10.255` | .249 – .254 |

   - Formula: network address of subnet n = (n − 1) × 8. For n = 32, (32 − 1) × 8 = 248.
   - Check: 32 × 8 = 256, exactly one /24.

64. **Given IP Address 180.79.35.5/24, Find the (i) Network address (ii) Broadcast address (iii) Subnet mask (iv) Total valid host (v) IP address class** *[PGCB Sub-Assistant Engineer (CSE) 2020 compact it 1043 (ET: BUET)]*

Answer: Given 180.79.35.5/24.

| # | Item | Value |
|---|---|---|
| i | Network address | `180.79.35.0` |
| ii | Broadcast address | `180.79.35.255` |
| iii | Subnet mask | `255.255.255.0` |
| iv | Total valid hosts | 2^8 − 2 = `254` |
| v | IP address class | `Class B` (first octet 180 is in 128–191) |

   - Usable range: 180.79.35.1 – 180.79.35.254.
   - Note: although the address is Class B by its first octet, the /24 prefix here is a subnetted mask — 8 bits have been borrowed from the Class B default of /16, creating 256 subnets of 254 hosts each.

65. **(b) Find subnet of 172.16.2.1/22 which will be applicable for your office room having 50 and 23 PCs. Also find the first and last usable ip addresses along with board cast address.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1141 (ET: N/A)]*

Answer: The block 172.16.2.1/22 belongs to the network 172.16.0.0/22, which covers 172.16.0.0 – 172.16.3.255 (1024 addresses).

Step 1 – size each requirement (hosts + 2, rounded to a power of 2)

| Room | PCs | Needs | Block | Prefix | Mask |
|---|---|---|---|---|---|
| First | 50 | 52 | 64 | /26 | 255.255.255.192 |
| Second | 23 | 25 | 32 | /27 | 255.255.255.224 |

Step 2 – allocate largest first (VLSM)

| Room | Network | First usable | Last usable | Broadcast | Usable hosts |
|---|---|---|---|---|---|
| 50 PCs | `172.16.0.0/26` | `172.16.0.1` | `172.16.0.62` | `172.16.0.63` | 62 |
| 23 PCs | `172.16.0.64/27` | `172.16.0.65` | `172.16.0.94` | `172.16.0.95` | 30 |

   - Free space left: 172.16.0.96 onwards, plenty for future rooms.
   - Reason for the sizes: a /27 gives only 30 usable hosts, too few for 50; a /28 gives 14, too few for 23.

66. **Find the subnet and host number of 255.255.240.0** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160 (ET: BUET)]*

Answer: Mask 255.255.240.0 = /20, since 240 = 11110000.

   ```
   255.255.240.0 -> 11111111.11111111.11110000.00000000
                                       ^^^^ 4 borrowed bits
   ```

   Assuming a Class B network (default /16)
   - Subnet bits borrowed = 20 − 16 = 4
   - Number of subnets = 2^4 = `16`
   - Host bits = 32 − 20 = 12
   - Hosts per subnet = 2^12 − 2 = `4094`

   Check
   - 16 × 4096 = 65,536, exactly the size of a Class B network.
   - Block size in the third octet = 256 − 240 = 16, so subnets run x.y.0.0, x.y.16.0, x.y.32.0 … x.y.240.0.
   - If the parent were a Class A /8 instead, the same mask would give 2^12 = 4096 subnets of 4094 hosts each — the host count never changes, only the subnet count depends on the parent.

67. **Find subnet mask and number of host on each subnet mask at a class B IP address is 172.16.2.1/23.** *[Palli Sanchay Bank Assistant Programmer 2018 compact it 1168 (ET: N/A)]*

Answer: Given 172.16.2.1/23, a Class B address (default /16).

   Subnet mask
   - /23 = 11111111.11111111.11111110.00000000
   - Third octet 11111110 = 254
   - Mask: `255.255.254.0`

   Hosts per subnet
   - Host bits = 32 − 23 = 9
   - Total addresses = 2^9 = 512
   - Usable hosts = 512 − 2 = `510`

   Number of subnets
   - Borrowed bits = 23 − 16 = 7
   - Subnets = 2^7 = 128

   Supporting detail
   - Block size in the third octet = 256 − 254 = 2, and 2 is even, so the network is 172.16.2.0/23.
   - Range 172.16.2.0 – 172.16.3.255, usable 172.16.2.1 – 172.16.3.254, broadcast 172.16.3.255.

68. **Find Network Address, Broadcast Address, Net mask, valid host of the IP address is: 192.16.13.0/30** *[NESCO Assistant Manager (MIS & ICT) 2018 compact it 1176-1177 (ET: N/A)]*

Answer: /30 -> host bits 2, block size 4, mask 255.255.255.252.

| Item | Value |
|---|---|
| Network address | `192.16.13.0` |
| Broadcast address | `192.16.13.3` |
| Net mask | `255.255.255.252` |
| Valid hosts | `192.16.13.1` and `192.16.13.2` (2 hosts) |

   ```
   Network   192.16.13.000000 00 = 192.16.13.0
   Host 1                        = 192.16.13.1
   Host 2                        = 192.16.13.2
   Broadcast 192.16.13.000000 11 = 192.16.13.3
   ```
   - A /30 wastes 50 percent of its addresses, but it is still the standard choice for a router-to-router serial link, where exactly two addresses are needed. RFC 3021 /31 links avoid even that waste.

69. **Given an IP address is 240.133.10.20/8 Find out network address, number of host and subnet mask.** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1192 (ET: N/A)]*

Answer: Given 240.133.10.20/8.

   Step 1 – identify the class
   - First octet 240 lies in 240–255, so this is a `Class E` address, reserved for research and experimental use. It cannot be assigned to a normal host on the internet.

   Step 2 – apply the /8 mask as given
   - Mask: `255.0.0.0`
   - Network address: 240.133.10.20 AND 255.0.0.0 = `240.0.0.0`
   - Host bits = 32 − 8 = 24
   - Total addresses = 2^24 = 16,777,216
   - Number of hosts (usable) = 2^24 − 2 = `16,777,214`
   - Broadcast address: 240.255.255.255

| Item | Value |
|---|---|
| Class | E (reserved) |
| Network address | 240.0.0.0 |
| Subnet mask | 255.0.0.0 |
| Number of hosts | 16,777,214 |

   - The arithmetic is the same as for a Class A /8; only the reserved status of the address block differs.

70. **Calculate subnet mask and network address from the given IP address 192.168.5.44/26.** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1212 (ET: N/A)]*

Answer: /26 -> host bits 6, block size = 64, mask = 255.255.255.192.

   - Blocks in the last octet: 0, 64, 128, 192. The value 44 lies in 0–63, so the block starts at 0.

| Item | Value |
|---|---|
| Subnet mask | `255.255.255.192` |
| Network address | `192.168.5.0` |
| Broadcast address | 192.168.5.63 |
| Usable range | 192.168.5.1 – 192.168.5.62 |
| Usable hosts | 62 |

   ```
   IP   192.168.5.44  -> last octet 00101100
   Mask /26           -> last octet 11000000
   AND                -> last octet 00000000 = 0
   ```

71. **How many subnets and hosts per subnet can you get from the network 172.20.0.0/27?** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1226 (ET: N/A)]*

Answer: Given 172.20.0.0/27, a Class B address whose default prefix is /16.

   Number of subnets
   - Borrowed bits = 27 − 16 = 11
   - Subnets = 2^11 = `2048`

   Hosts per subnet
   - Host bits = 32 − 27 = 5
   - Total addresses = 2^5 = 32
   - Usable hosts = 32 − 2 = `30`

   Check
   - 2048 × 32 = 65,536 = the full size of a Class B network.
   - Mask = 255.255.255.224, block size 32: 172.20.0.0, 172.20.0.32, 172.20.0.64 … through 172.20.255.224.

72. **A block address is granted to a small organization. If one of the addresses is 205.16.37.39/28, what is the first and last address of the block?** *[Multiple Ministry Assistant Programmer 2017 compact it 1230 (ET: N/A)]*

Answer: /28 -> host bits 4, block size = 16, mask = 255.255.255.240.

   Step – find the block containing .39
   - Blocks in the last octet: 0, 16, 32, 48 …
   - 39 lies between 32 and 47, so the block starts at 32.
   - Shortcut: floor(39 ÷ 16) = 2, and 2 × 16 = 32.

| Item | Value |
|---|---|
| First address of the block (network) | `205.16.37.32` |
| Last address of the block (broadcast) | `205.16.37.47` |
| Usable range | 205.16.37.33 – 205.16.37.46 |
| Usable hosts | 14 |

   - So the organisation's block is 205.16.37.32/28, containing 16 addresses.

73. **Given an IP address 10.2.3.20/22, Find out the number of host and subnet mask.** *[BTCL Assistant Manager (Technical) 2017 compact it 1254 (ET: N/A)]*

**Briefly explain what is meant by NAT. how can NAT help in IP address depletion?** *[BRiCM Assistant Maintenance Engineer; Date: 24 Feburary, 2025 Exam Taker: BRiCM; Exam Type: Written [bitbox it book 42]]*

**Find Network Address, Broadcast Address, Net mask, valid host of the IP: 192.16.13.0/30.** *[BRiCM Assistant Maintenance Engineer; Date: 24 Feburary, 2025 Exam Taker: BRiCM; Exam Type: Written [bitbox it book 42]]*

Answer: Given 10.2.3.20/22.

   Subnet mask
   - /22 = 11111111.11111111.11111100.00000000
   - Third octet = 252
   - Mask: `255.255.252.0`

   Number of hosts
   - Host bits = 32 − 22 = 10
   - Total addresses = 2^10 = 1024
   - Usable hosts = 1024 − 2 = `1022`

   Supporting detail
   - Block size in the third octet = 256 − 252 = 4, so blocks start at third octet 0, 4, 8, 12 …
   - The given third octet 3 falls in the block starting at 0, so the network is 10.2.0.0/22, covering 10.2.0.0 – 10.2.3.255 with broadcast 10.2.3.255 and usable range 10.2.0.1 – 10.2.3.254.

74. **(a) A network has been assigned to the IP address 200.1.2.0/24 It has 3 subnets. Determine the following for each subnet:** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 71]]*
(i) Total number of IP addresses (ii) Range of usable IP addresses (iii) Network address (iv) Direct broadcast address (v) Limited broadcast address.

Answer:
   To create at least 3 subnets from a `/24` network, we borrow $k = 2$ bits ($2^2 = 4 \ge 3$ subnets).
   - New Subnet Mask: `/26` (`255.255.255.192`).
   - Block size per subnet = $2^{(32-26)} = 2^6 = 64$ addresses.

   Subnet 1:
   - (i) Total IP addresses: 64
   - (ii) Usable IP range: 200.1.2.1 to 200.1.2.62
   - (iii) Network address: 200.1.2.0
   - (iv) Direct broadcast address: 200.1.2.63
   - (v) Limited broadcast address: 255.255.255.255

   Subnet 2:
   - (i) Total IP addresses: 64
   - (ii) Usable IP range: 200.1.2.65 to 200.1.2.126
   - (iii) Network address: 200.1.2.64
   - (iv) Direct broadcast address: 200.1.2.127
   - (v) Limited broadcast address: 255.255.255.255

   Subnet 3:
   - (i) Total IP addresses: 64
   - (ii) Usable IP range: 200.1.2.129 to 200.1.2.190
   - (iii) Network address: 200.1.2.128
   - (iv) Direct broadcast address: 200.1.2.191
   - (v) Limited broadcast address: 255.255.255.255

75. **Given IP address 10.10.0.0/16, you have divided the network into eight equal subnets. Find the subnet mask in dotted decimal and CIDR notation. Also find the first and last usable IP address of the third subnet.** *[Dhaka Power Distribution Company (DPDC) Post: Junior Assistant Manager Exam Taker: BUET Date: 27.06.2025 [bitbox it book 83]]*

Answer:
   - Number of subnets required = $8 = 2^3 \implies$ Borrow 3 bits from the host portion.
   - New Prefix Length = $16 + 3 = 19$.
   - CIDR Notation: /19
   - Subnet Mask in Dotted Decimal: 255.255.224.0 (since $11100000_2 = 224$).
   - Block size in 3rd octet = $256 - 224 = 32$.

   Subnet Boundaries:
   - 1st Subnet: 10.10.0.0/19 (Range: 10.10.0.1 - 10.10.31.254, Broadcast: 10.10.31.255)
   - 2nd Subnet: 10.10.32.0/19 (Range: 10.10.32.1 - 10.10.63.254, Broadcast: 10.10.63.255)
   - 3rd Subnet: 10.10.64.0/19 (Range: 10.10.64.1 - 10.10.95.254, Broadcast: 10.10.95.255)

   Results for the 3rd Subnet:
   - First Usable IP Address: 10.10.64.1
   - Last Usable IP Address: 10.10.95.254

76. **Calculate the Network address, Broadcast address, Minimum host address, and Maximum host address of the following IP: 192.168.111.165/28** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 239]]*

Answer:
   Given: IP = `192.168.111.165/28`
   - Subnet Mask = `/28` = `255.255.255.240`
   - Block size in 4th octet = $256 - 240 = 16$
   - Since $160 \le 165 \le 175$ ($10 	imes 16 = 160$):

   Calculations:
   - Network Address: 192.168.111.160
   - Minimum Host Address: 192.168.111.161
   - Maximum Host Address: 192.168.111.174
   - Broadcast Address: 192.168.111.175

77. **A device in a network has an IP Address 172.16.128.120/25. Based on this information answer the following: [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 335]]*
(i) What is the network address for this network? (ii) What is the maximum number of devices can be connected with this network?

Answer:
   Given: IP = `172.16.128.120/25`
   - Subnet Mask = `/25` = `255.255.255.128`
   - Block size in 4th octet = $256 - 128 = 128$
   - The 4th octet value $120$ falls in the range $0$ to $127$.

   Answers:
   - (i) Network Address: 172.16.128.0
   - (ii) Maximum number of usable host devices = $2^{(32 - 25)} - 2 = 2^7 - 2 = 128 - 2 =$ 126 devices.

78. **Given a Sub net mask 255.255.255.240 and IP address 192.168.1.50. Then find the network address, usable host range and broadcast address.** *[North-West Power Generation Company Limited Assistant Manager (ICT); Date: 24 Feburary, 2024 Exam taker: BUET; GK:60, Written:40 [bitbox it book 372]]*

Answer:
   Given: IP = `192.168.1.50`, Subnet Mask = `255.255.255.240` (/28)
   - Block size in 4th octet = $256 - 240 = 16$
   - Subnet intervals: 0, 16, 32, 48, 64...
   - The value 50 falls in the subnet starting at 48 ($3 	imes 16 = 48$).

   Calculations:
   - Network Address: 192.168.1.48
   - Usable Host Range: 192.168.1.49 to 192.168.1.62
   - Broadcast Address: 192.168.1.63

79. **Given the IP address 192.2.1.0/24** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5*8=40 [bitbox it book 386-387]]*
(i) Design subnets for each of the 5 floors in a building. Determine the IP address and IP address range for each subnet. Provide a brief explanation for your subnetting choices. (ii) What is the usable host of the IP address 20.20.20.20/20?

Answer:
   (i) Subnet Design for 5 Floors:
   - To create 5 subnets, borrow $k = 3$ bits ($2^3 = 8 \ge 5$).
   - New Subnet Mask: `/27` (`255.255.255.224`). Block size per subnet = 32 addresses (30 usable hosts per floor).

| Floor | Subnet Network ID | Usable Host IP Range | Broadcast IP |
|---|---|---|---|
| Floor 1 | 192.2.1.0/27 | 192.2.1.1 – 192.2.1.30 | 192.2.1.31 |
| Floor 2 | 192.2.1.32/27 | 192.2.1.33 – 192.2.1.62 | 192.2.1.63 |
| Floor 3 | 192.2.1.64/27 | 192.2.1.65 – 192.2.1.94 | 192.2.1.95 |
| Floor 4 | 192.2.1.96/27 | 192.2.1.97 – 192.2.1.126 | 192.2.1.127 |
| Floor 5 | 192.2.1.128/27 | 192.2.1.129 – 192.2.1.158 | 192.2.1.159 |

   - Explanation: Borrowing 3 bits yields 8 equal subnets of 30 usable hosts each, fulfilling the 5-floor requirement with 3 spare subnets for future expansion.

   (ii) Usable host capacity for `20.20.20.20/20`:
   - Number of host bits = $32 - 20 = 12	ext{ bits}$.
   - Total Usable Hosts = $2^{12} - 2 = 4096 - 2 =$ 4,094 usable hosts.

80. **Given an IP address: 212.15.180.0/24 and wants to divide into 16 subnet.** *[Financial Reporting Council Bangladesh Assistant Programmer; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 401]]*
a) What will be the subnet mask and how many hosts belongs to every subnet. b) What is the first and last address of first and last subnet address?

Answer:
   a) Subnet Mask & Hosts Calculation:
   - Number of subnets = $16 = 2^4 \implies$ Borrow 4 bits.
   - New Prefix Length = $24 + 4 = 28$.
   - Subnet Mask = 255.255.255.240 (CIDR: /28).
   - Total IP addresses per subnet = $2^{(32-28)} = 16$.
   - Usable hosts per subnet = $16 - 2 =$ 14 usable hosts.

   b) First and Last Subnet Addresses:
   - First Subnet (Subnet 0):
     - Network Address (First address): 212.15.180.0
     - Broadcast Address (Last address): 212.15.180.15
     - (Usable Host Range: 212.15.180.1 – 212.15.180.14)
   - Last Subnet (Subnet 15):
     - Network Address (First address): 212.15.180.240
     - Broadcast Address (Last address): 212.15.180.255
     - (Usable Host Range: 212.15.180.241 – 212.15.180.254)

81. **A /22 network is to be divided into five subnets for five departments with host requirements of 250, 250, 125, 120, and 60. Determine the network address, subnet mask, and usable host range for each subnet.** *[ICB Securities Trading Company Limited Assistant Programmer 27.06.2026 debug it (ET: N/A)]*

    Answer:
    - This is a VLSM (Variable Length Subnet Mask) problem — the departments need different host counts, so a plain equal-size /22 split will not fit them well.
    - List departments biggest host need first, then give each one just enough host bits to cover its need plus 2 (network + broadcast address).
    - Base block used: 192.168.0.0/22 (192.168.0.0 – 192.168.3.255, 1024 addresses total).

    | Dept | Hosts needed | Host bits | Mask | Network Address | Usable Host Range | Broadcast |
    |---|---|---|---|---|---|---|
    | A | 250 | 8 ($2^8-2=254$) | /24 (255.255.255.0) | 192.168.0.0 | 192.168.0.1 – 192.168.0.254 | 192.168.0.255 |
    | B | 250 | 8 | /24 (255.255.255.0) | 192.168.1.0 | 192.168.1.1 – 192.168.1.254 | 192.168.1.255 |
    | C | 125 | 7 ($2^7-2=126$) | /25 (255.255.255.128) | 192.168.2.0 | 192.168.2.1 – 192.168.2.126 | 192.168.2.127 |
    | D | 120 | 7 | /25 (255.255.255.128) | 192.168.2.128 | 192.168.2.129 – 192.168.2.254 | 192.168.2.255 |
    | E | 60 | 6 ($2^6-2=62$) | /26 (255.255.255.192) | 192.168.3.0 | 192.168.3.1 – 192.168.3.62 | 192.168.3.63 |

    - Addresses used = 256 + 256 + 128 + 128 + 64 = 832, leaving 192 addresses (192.168.3.64/26 and 192.168.3.128/25) spare for future growth.

82. **Given the base network address 192.168.10.0/24, perform Variable Length Subnet Masking (VLSM) to accommodate the following host requirements. Determine the network address and subnet mask for each subnet.** *[BPDB Assistant Engineer (CSE) 09.10.2026 (ET: N/A)]*

    | Subnet | Required Hosts |
    |---|---|
    | A | 25 |
    | B | 22 |
    | C | 8 |
    | D | 2 |
    | E | 2 |

    Answer: In VLSM each subnet gets only the block size it needs, allocated from the largest requirement down to the smallest, so no address space is wasted.

    Step 1 - block size for each requirement (usable hosts = 2^h - 2)
    ```
       A : 25 hosts -> needs 27 addresses -> 32 (2^5) -> /27 -> 255.255.255.224
       B : 22 hosts -> needs 24 addresses -> 32 (2^5) -> /27 -> 255.255.255.224
       C :  8 hosts -> needs 10 addresses -> 16 (2^4) -> /28 -> 255.255.255.240
       D :  2 hosts -> needs  4 addresses ->  4 (2^2) -> /30 -> 255.255.255.252
       E :  2 hosts -> needs  4 addresses ->  4 (2^2) -> /30 -> 255.255.255.252
    ```

    Step 2 - allocate the blocks in descending order, starting at 192.168.10.0

    | Subnet | Hosts needed | Network address | Subnet mask | Usable host range | Broadcast |
    |---|---|---|---|---|---|
    | A | 25 | 192.168.10.0/27 | 255.255.255.224 | 192.168.10.1 - .30 | 192.168.10.31 |
    | B | 22 | 192.168.10.32/27 | 255.255.255.224 | 192.168.10.33 - .62 | 192.168.10.63 |
    | C | 8 | 192.168.10.64/28 | 255.255.255.240 | 192.168.10.65 - .78 | 192.168.10.79 |
    | D | 2 | 192.168.10.80/30 | 255.255.255.252 | 192.168.10.81 - .82 | 192.168.10.83 |
    | E | 2 | 192.168.10.84/30 | 255.255.255.252 | 192.168.10.85 - .86 | 192.168.10.87 |

    - Addresses 192.168.10.88 to 192.168.10.255 stay free for future growth.
    - The /30 blocks for D and E are the standard choice for point-to-point links, where exactly two usable addresses are needed.


83. **Given the network 192.168.0.0/24, divide it into 4 equal subnets. For each subnet, find the Network Address, Subnet Mask, Usable IP Range, and Broadcast Address.** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: To create 4 equal subnets from a /24 network, borrow 2 bits because 2^2 = 4. The new prefix is /24 + 2 = /26 (Subnet Mask: 255.255.255.192). The block size per subnet is 256 / 4 = 64 addresses.

    | Subnet # | Network Address | Subnet Mask | Usable Host IP Range | Broadcast Address |
    |---|---|---|---|---|
    | Subnet 1 | 192.168.0.0/26 | 255.255.255.192 | 192.168.0.1 – 192.168.0.62 | 192.168.0.63 |
    | Subnet 2 | 192.168.0.64/26 | 255.255.255.192 | 192.168.0.65 – 192.168.0.126 | 192.168.0.127 |
    | Subnet 3 | 192.168.0.128/26 | 255.255.255.192 | 192.168.0.129 – 192.168.0.190 | 192.168.0.191 |
    | Subnet 4 | 192.168.0.192/26 | 255.255.255.192 | 192.168.0.193 – 192.168.0.254 | 192.168.0.255 |

    - Each subnet provides 2^(32-26) - 2 = 64 - 2 = 62 usable host IP addresses.

84. **Design a VLSM subnet scheme for network 10.100.0.0/22 to accommodate subnets for 250 hosts, 120 hosts, and 50 hosts. State the CIDR notation, subnet mask, network address, broadcast address, and usable IP range for each subnet.** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: Sort host requirements in descending order: Subnet A (250 hosts), Subnet B (120 hosts), Subnet C (50 hosts).

    - Step 1: Subnet A (250 hosts)
      - Host bits needed: 2^h - 2 >= 250 => h = 8 bits (2^8 - 2 = 254 usable hosts).
      - CIDR Prefix: 32 - 8 = /24. Subnet Mask: 255.255.255.0.
      - Network Address: 10.100.0.0/24
      - Usable IP Range: 10.100.0.1 – 10.100.0.254
      - Broadcast Address: 10.100.0.255

    - Step 2: Subnet B (120 hosts)
      - Next available address: 10.100.1.0
      - Host bits needed: 2^h - 2 >= 120 => h = 7 bits (2^7 - 2 = 126 usable hosts).
      - CIDR Prefix: 32 - 7 = /25. Subnet Mask: 255.255.255.128.
      - Network Address: 10.100.1.0/25
      - Usable IP Range: 10.100.1.1 – 10.100.1.126
      - Broadcast Address: 10.100.1.127

    - Step 3: Subnet C (50 hosts)
      - Next available address: 10.100.1.128
      - Host bits needed: 2^h - 2 >= 50 => h = 6 bits (2^6 - 2 = 62 usable hosts).
      - CIDR Prefix: 32 - 6 = /26. Subnet Mask: 255.255.255.192.
      - Network Address: 10.100.1.128/26
      - Usable IP Range: 10.100.1.129 – 10.100.1.190
      - Broadcast Address: 10.100.1.191

    - Summary Table:
      | Subnet | Hosts Needed | CIDR | Subnet Mask | Network Address | Usable IP Range | Broadcast Address |
      |---|---|---|---|---|---|---|
      | A | 250 | /24 | 255.255.255.0 | 10.100.0.0 | 10.100.0.1 – 10.100.0.254 | 10.100.0.255 |
      | B | 120 | /25 | 255.255.255.128 | 10.100.1.0 | 10.100.1.1 – 10.100.1.126 | 10.100.1.127 |
      | C | 50 | /26 | 255.255.255.192 | 10.100.1.128 | 10.100.1.129 – 10.100.1.190 | 10.100.1.191 |

### IP Address Classes & Public/Private Ranges (28)

1. **(a) IP address এবং MAC/MU এর পার্থক্য লেখ।**
   (b) Classfull এবং Classless IP address এর মধ্যে পার্থক্য লেখ।
   (c) 11000001 00001001 00001010 00010101 এই IP এর Class লিখ। *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

   Answer:

(a) IP address vs MAC address

| Point | IP address | MAC address |
|---|---|---|
| Layer | Network layer (Layer 3) | Data link layer (Layer 2) |
| Size | 32 bits (IPv4) / 128 bits (IPv6) | 48 bits |
| Format | Dotted decimal, e.g. 192.168.1.5 | Hexadecimal, e.g. 00:1A:2B:3C:4D:5E |
| Assigned by | Network administrator or DHCP | Manufacturer, burned into the NIC |
| Changes | Changes when the device moves to a new network | Fixed for the life of the card (logically) |
| Scope | Works end to end across the whole internet | Works only inside one local network segment |
| Purpose | Logical addressing and routing | Physical delivery inside a LAN |

(b) Classful vs Classless addressing

| Point | Classful | Classless (CIDR) |
|---|---|---|
| Basis | Fixed classes A, B, C, D, E | Variable-length prefix |
| Mask | Fixed default mask per class | Any prefix from /0 to /32 |
| Flexibility | Rigid, huge wastage | Blocks sized to actual need |
| Subnetting | FLSM only | VLSM supported |
| Route summary | Not possible | Route aggregation possible |
| Standard | RFC 791 (1981) | RFC 1519 (1993) |

   - The switch happened because a company needing 500 hosts had to take a whole Class B of 65,534 addresses, wasting over 64,000.

   (c) Class of 11000001 00001001 00001010 00010101
   - Convert to decimal: 11000001 = 193, 00001001 = 9, 00001010 = 10, 00010101 = 21
   - The address is `193.9.10.21`
   - First octet 193 lies in 192–223, and the leading bits are `110`
   - Class: `Class C`

2. **Check the valid IP address from the following table.** *[BREB Assistant Programmer (AP) 21.02.2025 compact it 1335 (ET: N/A)]*

Answer: The table was not printed with the question, so the rules for checking validity are given.

   An IPv4 address is valid when
   - It has exactly four octets separated by dots.
   - Every octet is a decimal number from 0 to 255. Anything above 255 is invalid.
   - No octet is left blank and there are no letters.

   Addresses that are numerically valid but cannot be assigned to a host
   - Network address – all host bits 0 (e.g. 192.168.1.0/24)
   - Broadcast address – all host bits 1 (e.g. 192.168.1.255/24)
   - 127.0.0.0/8 – loopback
   - 0.0.0.0 – "this network" / default route
   - 169.254.0.0/16 – APIPA, self-assigned when DHCP fails
   - 224.0.0.0 – 239.255.255.255 – Class D multicast
   - 240.0.0.0 – 255.255.255.255 – Class E, reserved

Examples

| Address | Valid? | Reason |
|---|---|---|
| 192.168.1.10 | Yes | All octets 0–255, host address |
| 256.10.10.1 | No | 256 exceeds 255 |
| 172.16.5.256 | No | Last octet out of range |
| 10.0.0.0/8 | Valid address, not assignable | Network address |
| 127.0.0.1 | Valid, but loopback only | Reserved range |
| 192.168.1 | No | Only three octets |

3. **Write down the private IP address rang for class B?** *[BCC Assistant Programmer 18.10.2025 compact it 1442 (ET: BCC)]*

Answer: The Class B private range is `172.16.0.0 – 172.31.255.255`.

   - CIDR notation: `172.16.0.0/12`
   - Mask: 255.240.0.0
   - Total addresses: 1,048,576 (16 consecutive Class B networks, 172.16 through 172.31)
   - Defined by RFC 1918, used for medium-sized organisations.

   - Common mistake: 172.32.x.x and 172.15.x.x are public, not private. Only the second octet 16–31 is private.

4. **Write range of private IP address Class A, B and C.** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*

Answer: The private ranges are defined by RFC 1918. They are not routed on the public internet and must be translated by NAT.

| Class | Private range | CIDR | Mask | Addresses |
|---|---|---|---|---|
| A | 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 | 255.0.0.0 | 16,777,216 |
| B | 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 | 255.240.0.0 | 1,048,576 |
| C | 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 | 255.255.0.0 | 65,536 |

   - Class A is used by large enterprises and cloud networks, Class B by medium organisations, Class C by home and small office routers.

5. **What are the private IP Ranges for the following IP classes? Class A, Class B and Class C** *[BBA Assistant Maintenance Engineer 12.07.2025 compact it 1431 (ET: BUET)]*

Answer: RFC 1918 private ranges.

| Class | Private IP range | CIDR |
|---|---|---|
| Class A | 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 |
| Class B | 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 |
| Class C | 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 |

   - These addresses can be reused freely inside any organisation because routers on the internet drop them. A NAT device converts them to a public address for outside communication.

6. **Which is Class C Default Subnet Mask?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: The Class C default subnet mask is `255.255.255.0`, that is `/24`.

   - Class C uses the first three octets for the network ID and the last octet for the host ID.
   - Binary: 11111111.11111111.11111111.00000000
   - Hosts per Class C network = 2^8 − 2 = 254.

Default masks of all three usable classes

| Class | First octet range | Default mask | CIDR |
|---|---|---|---|
| A | 1 – 126 | 255.0.0.0 | /8 |
| B | 128 – 191 | 255.255.0.0 | /16 |
| C | 192 – 223 | 255.255.255.0 | /24 |

7. **What is the primary motivation for classful IP address to classless IP addressing?** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 316 (ET: N/A)]*

Answer: The primary motivation was the rapid `exhaustion of IPv4 address space caused by the wastage built into classful addressing`.

   The problem with classful addressing
   - Only three block sizes existed: /8 (16.7 million hosts), /16 (65,534) and /24 (254).
   - An organisation needing 500 hosts could not use a Class C, so it received a full Class B and wasted more than 64,000 addresses.
   - An organisation needing 300 hosts had the same problem.
   - Millions of addresses were allocated but never used.

   Secondary motivation – routing table explosion
   - Every allocated network needed its own routing table entry. Backbone routers were running out of memory and lookup time.

   How classless (CIDR) addressing solved it
   - Any prefix length from /0 to /32 is allowed, so a block can be sized to actual need — 500 hosts get a /23 (510 hosts) instead of a /16.
   - VLSM lets different subnets of the same network use different mask lengths.
   - Route aggregation (supernetting) merges many small blocks into one advertisement, shrinking global routing tables.
   - Standardised in RFC 1519 (1993), together with NAT and later IPv6 as the long-term fix.

8. **Write down the Public and Private IPv4 address for Class A, Class B and Class C.** *[NSDA Assistant Maintenance Engineer 11.05.2024 compact it 384 (ET: N/A)]*

Answer:

| Class | Public (assignable) range | Private range (RFC 1918) | Default mask |
|---|---|---|---|
| A | 1.0.0.0 – 126.255.255.255 (excluding 10.x) | 10.0.0.0 – 10.255.255.255 | 255.0.0.0 |
| B | 128.0.0.0 – 191.255.255.255 (excluding 172.16–172.31) | 172.16.0.0 – 172.31.255.255 | 255.255.0.0 |
| C | 192.0.0.0 – 223.255.255.255 (excluding 192.168.x) | 192.168.0.0 – 192.168.255.255 | 255.255.255.0 |

   Key points
   - Public addresses are globally unique, allocated by IANA through the regional registries, and routable on the internet.
   - Private addresses are free to reuse, are dropped by internet routers, and need NAT to reach the outside.
   - 127.0.0.0/8 is reserved for loopback and is not part of the usable Class A range.
   - 169.254.0.0/16 (APIPA) is link-local, assigned automatically when a DHCP server cannot be reached.

9. **(b) What is a subnet? What benefits will you get using subnets for this office?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 324 (ET: BIBM)]*

Answer:

   What is a subnet
   - A subnet is a smaller logical network created by dividing a larger IP network. Bits are borrowed from the host portion and added to the network portion, so one address block serves several separate segments.
   - Example: 192.168.1.0/24 split into four /26 subnets, one per department.

   Benefits for an office network
   - Smaller broadcast domains – ARP and other broadcasts stay inside one department instead of flooding every PC, which reduces congestion.
   - Better performance – less unnecessary traffic on each segment.
   - Security and isolation – Accounts can be separated from Sales, and an ACL on the router controls what passes between them. A problem in one subnet does not spread.
   - Easier troubleshooting – an IP address immediately tells you which department and floor a machine belongs to.
   - Efficient address use – VLSM gives each department only as many addresses as it needs.
   - Simpler policy and management – QoS, firewall rules and DHCP scopes can be applied per subnet.
   - Scalability – a new department is added as a new subnet without renumbering the whole office.

10. **Write Class A private IP range.** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*

Answer: The Class A private range is `10.0.0.0 – 10.255.255.255`.

   - CIDR: `10.0.0.0/8`, mask 255.0.0.0
   - Total addresses: 2^24 = 16,777,216 (16,777,214 usable)
   - It is a single large block, defined by RFC 1918.
   - Because it is so large, it is the range used by big enterprises, data centres, cloud VPCs and mobile carriers.

11. **(খ) Classful এবং Classless IP address এর পার্থক্য কী? নিচের IP গুলোর Class নির্ণয় করুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
i) 00000001 00001011 00001011 11101111
ii) 211.10.15.4

   Answer:

(a) Classful vs Classless IP addressing

| Point | Classful | Classless (CIDR) |
|---|---|---|
| Division | Fixed classes A, B, C, D, E | No classes, any prefix length |
| Mask | Default mask fixed by the first octet | Mask written explicitly, /0 to /32 |
| Efficiency | Very wasteful; a 500-host firm takes a Class B | Block sized to exact need |
| Subnetting | FLSM — all subnets equal | VLSM — subnets of different sizes |
| Aggregation | Not possible | Supernetting shrinks routing tables |
| Routing protocol | RIPv1, IGRP (mask not carried) | RIPv2, OSPF, EIGRP, BGP (mask carried) |
| Standard | RFC 791 (1981) | RFC 1519 (1993) |

   (b) Class of the given addresses

   (i) 00000001 00001011 00001011 11101111
   - Decimal: 00000001 = 1, 00001011 = 11, 00001011 = 11, 11101111 = 239
   - Address = `1.11.11.239`
   - First octet 1 lies in 1–126, leading bit is `0`
   - Class: `Class A`, default mask 255.0.0.0

   (ii) 211.10.15.4
   - First octet 211 lies in 192–223, leading bits `110`
   - Class: `Class C`, default mask 255.255.255.0

   Rule of thumb for the first octet
   ```
   0xxxxxxx  1 – 126    Class A
   10xxxxxx  128 – 191  Class B
   110xxxxx  192 – 223  Class C
   1110xxxx  224 – 239  Class D (multicast)
   1111xxxx  240 – 255  Class E (reserved)
   ```

12. **Write down the basic differences of the following:**
   **(i) Public vs Private IP address** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 534 (ET: MIST)]*

   Answer: Public vs Private IP address

| Point | Public IP | Private IP |
|---|---|---|
| Uniqueness | Globally unique on the internet | Unique only inside one organisation |
| Assigned by | IANA / regional registry, through the ISP | The local network administrator or DHCP |
| Routable | Yes, routed across the internet | No, internet routers drop it |
| Reuse | Cannot be reused anywhere else | The same range is reused by millions of networks |
| Cost | Paid, limited supply | Free, unlimited |
| Range | Everything except the reserved blocks | 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 |
| Security | Directly reachable, so more exposed | Hidden behind NAT, less exposed |
| Example | 8.8.8.8, 103.108.140.5 | 192.168.1.1, 10.0.0.5 |

   - How they work together: a home router holds one public IP on its WAN side and hands out private IPs on the LAN side. NAT translates between them, which is a major reason IPv4 has lasted so long.

13. **Convert the decimal IP address 192.168.101.5 into binary IP address. Fill-up the following in tabular form:** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 539 (ET: MIST)]*

| Address Class | First Octet Decimal Range | Example of IP Address (IPA) | Network ID of IPA | Host ID of IPA |
|---|---|---|---|---|
| Class A |  |  |  |  |
| Class B |  |  |  |  |
| Class C |  |  |  |  |

   Answer:

   Binary form of 192.168.101.5
   ```
   192 -> 11000000
   168 -> 10101000
   101 -> 01100101
     5 -> 00000101
   ```
   - Answer: `11000000.10101000.01100101.00000101`
   - Method: divide each octet by 2 repeatedly, or subtract place values 128, 64, 32, 16, 8, 4, 2, 1.

Completed table

| Address Class | First Octet Decimal Range | Example of IP Address (IPA) | Network ID of IPA | Host ID of IPA |
|---|---|---|---|---|
| Class A | 1 – 126 | 10.25.30.40 | 10.0.0.0 | 0.25.30.40 |
| Class B | 128 – 191 | 172.16.50.60 | 172.16.0.0 | 0.0.50.60 |
| Class C | 192 – 223 | 192.168.101.5 | 192.168.101.0 | 0.0.0.5 |

   - Class A uses 1 octet for the network and 3 for hosts, Class B uses 2 and 2, Class C uses 3 and 1.
   - 127 is skipped because 127.0.0.0/8 is reserved for loopback.

14. **What is IP address? Explain the necessity of IP address in network?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 564 (ET: N/A)]*

Answer:

   What is an IP address
   - An IP address is a unique logical address given to every device on a TCP/IP network, used to identify the device and to find its location in the network.
   - IPv4 is 32 bits, written as four decimal octets (192.168.1.10). IPv6 is 128 bits, written in hexadecimal.
   - It has two parts: the network ID, which says which network the device is on, and the host ID, which says which device it is inside that network. The subnet mask decides where the split falls.
   - It can be static (fixed manually) or dynamic (assigned by DHCP).

   Why an IP address is necessary
   - Identification – it names the device, in the same way a postal address names a house.
   - Routing – routers read the network portion to decide where to forward a packet. Without it there is no way to reach a device outside the LAN.
   - End-to-end delivery – MAC addresses only work inside one LAN segment; the IP address carries the packet across many networks.
   - Hierarchy and scalability – the network/host split lets routers keep summarised routes instead of an entry per device.
   - Access control – firewalls and ACLs permit or block traffic based on IP addresses.
   - Services – DNS maps a name to an IP, NAT translates private to public, and QoS policies are applied per address.

15. **What is subnet mask? Why it is used?** *[Mongla Port Authority Assistant Programmer 2023 compact it 573 (ET: N/A)]*

Answer:

   What is a subnet mask
   - A 32-bit number used together with an IP address to separate the network portion from the host portion.
   - Continuous 1s mark the network bits, continuous 0s mark the host bits. Example: 255.255.255.0 = /24 = 11111111.11111111.11111111.00000000.
   - The device performs a bitwise AND of the IP address and the mask to get the network address.

   Why it is used
   - To find the network address – AND the IP with the mask. This is how a host knows which network it belongs to.
   - To decide local or remote delivery – the sender ANDs both its own IP and the destination IP with the mask. If the results match, it sends the frame directly; if not, it sends the packet to the default gateway.
   - To enable subnetting – borrowing host bits into the mask splits one network into many, cutting broadcast traffic and improving security.
   - To calculate capacity – the mask fixes the number of usable hosts, 2^h − 2.
   - To support VLSM and CIDR – different masks on different segments avoid address wastage.
   - To let routers work – routing table lookups use the longest matching prefix, which is a mask comparison.

   Example
   ```
   IP      192.168.1.10   -> 11000000.10101000.00000001.00001010
   Mask    255.255.255.0  -> 11111111.11111111.11111111.00000000
   AND     192.168.1.0    -> the network address
   ```

16. **What is private IP range class A, B and C with maximum host of each class?** *[BREB Assistant Programmer 18.02.2023 compact it 470 (ET: N/A)]*

Answer:

| Class | Private range | CIDR | Default mask | Maximum hosts per network |
|---|---|---|---|---|
| A | 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 | 255.0.0.0 | 2^24 − 2 = 16,777,214 |
| B | 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 | 255.255.0.0 | 2^16 − 2 = 65,534 per /16 |
| C | 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 | 255.255.255.0 | 2^8 − 2 = 254 per /24 |

   - The Class B private space is 16 consecutive /16 networks (172.16 to 172.31), and the Class C private space is 256 consecutive /24 networks (192.168.0 to 192.168.255).
   - Defined in RFC 1918; these addresses are never routed on the internet and require NAT.

17. **In IPv4 show the network address and host address range of class A, B and C.** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 656 (ET: N/A)]*

Answer:

| Class | First octet | Network address range | Default mask | Host address range within a network | Networks | Hosts per network |
|---|---|---|---|---|---|---|
| A | 1 – 126 | 1.0.0.0 – 126.0.0.0 | 255.0.0.0 (/8) | x.0.0.1 – x.255.255.254 | 2^7 − 2 = 126 | 2^24 − 2 = 16,777,214 |
| B | 128 – 191 | 128.0.0.0 – 191.255.0.0 | 255.255.0.0 (/16) | x.y.0.1 – x.y.255.254 | 2^14 = 16,384 | 2^16 − 2 = 65,534 |
| C | 192 – 223 | 192.0.0.0 – 223.255.255.0 | 255.255.255.0 (/24) | x.y.z.1 – x.y.z.254 | 2^21 = 2,097,152 | 2^8 − 2 = 254 |

   Notes
   - 127.0.0.0/8 is missing from Class A because it is reserved for loopback.
   - Class A network count is 2^7 − 2 because network 0 and network 127 are not usable.
   - Class D (224–239) is multicast and Class E (240–255) is reserved, so neither has a host range.
   - In every class the all-zeros host part is the network address and the all-ones host part is the broadcast address, which is why 2 is subtracted.

18. **Mention the maximum number of networks and hosts used in Class A, B and C networks.** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 659 (ET: N/A)]*

Answer:

| Class | Network bits | Maximum networks | Host bits | Maximum hosts per network |
|---|---|---|---|---|
| A | 8 (7 usable) | 2^7 − 2 = `126` | 24 | 2^24 − 2 = `16,777,214` |
| B | 16 (14 usable) | 2^14 = `16,384` | 16 | 2^16 − 2 = `65,534` |
| C | 24 (21 usable) | 2^21 = `2,097,152` | 8 | 2^8 − 2 = `254` |

   Why the bits differ from the class size
   - Class A fixes the leading bit as 0, so only 7 of the 8 network bits vary; networks 0 and 127 are excluded, hence −2.
   - Class B fixes the leading bits as 10, leaving 14 variable bits.
   - Class C fixes the leading bits as 110, leaving 21 variable bits.
   - In every class, 2 host addresses are lost to the network address and the broadcast address.

19. **What is the range of IPv4 address class A, B and C?** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*

Answer:

| Class | First octet range | Full address range | Default mask |
|---|---|---|---|
| A | 1 – 126 | 1.0.0.0 – 126.255.255.255 | 255.0.0.0 (/8) |
| B | 128 – 191 | 128.0.0.0 – 191.255.255.255 | 255.255.0.0 (/16) |
| C | 192 – 223 | 192.0.0.0 – 223.255.255.255 | 255.255.255.0 (/24) |

   Also defined
   - Class D: 224 – 239, used for multicast, no default mask.
   - Class E: 240 – 255, reserved for research and experiments.
   - 127.0.0.0 – 127.255.255.255 is excluded from Class A and reserved for loopback.
   - 0.0.0.0 means "this network" or the default route and is not assignable.

20. **What is default subnet mask?** *[BARC Data Entry Officer 10.09.2022 compact it 702 (ET: N/A)]*

Answer: A default subnet mask is the standard mask that belongs to an IP address class before any subnetting is done. It marks exactly the class boundary between the network part and the host part.

| Class | Default mask | CIDR | Binary |
|---|---|---|---|
| A | 255.0.0.0 | /8 | 11111111.00000000.00000000.00000000 |
| B | 255.255.0.0 | /16 | 11111111.11111111.00000000.00000000 |
| C | 255.255.255.0 | /24 | 11111111.11111111.11111111.00000000 |

   - Class A uses 1 octet for the network, Class B uses 2, Class C uses 3.
   - Classes D and E have no default mask, because they are not divided into network and host parts.
   - A custom (subnetted) mask is always longer than the default, since subnetting borrows host bits — for example a Class C subnetted to /26 uses 255.255.255.192.

21. **What is Public and Private IP?** *[IDRA Assistant Network Administrator 2022 compact it 728 (ET: N/A)]*

Answer:

   Public IP
   - A globally unique address allocated by IANA through the regional registries and handed to a customer by an ISP.
   - It is routable on the internet, so any device holding one can be reached directly from outside.
   - Limited in supply and normally paid for. Examples: 8.8.8.8 (Google DNS), 1.1.1.1 (Cloudflare).
   - Used by web servers, mail servers and the WAN side of a router.

   Private IP
   - An address from a reserved range, unique only inside one organisation, defined by RFC 1918.
   - Internet routers drop these addresses, so a private host cannot be reached directly from outside.
   - Free, unlimited and reusable by every organisation.
   - Ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.
   - Used by PCs, printers, IP cameras and phones inside a LAN.

   How they work together
   ```
     LAN (private)                Router / NAT              Internet (public)
   192.168.1.10  ----------->  103.108.140.5  ----------->  8.8.8.8
   192.168.1.11  ----------->  (single public IP)
   ```
   - NAT rewrites the private source address to the router's public address on the way out, and reverses it on the way back. This lets hundreds of private hosts share one public address, which slowed IPv4 exhaustion, and it also hides internal hosts, giving a basic layer of security.

22. **৯. ক্লাস C এর ডিফল্ট সাবনেট মাস্ক কত?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*

Answer: The Class C default subnet mask is `255.255.255.0`, that is `/24`.

   - Binary: 11111111.11111111.11111111.00000000
   - The first three octets are the network ID, the last octet is the host ID.
   - Usable hosts per Class C network = 2^8 − 2 = 254.
   - For comparison: Class A default 255.0.0.0 (/8), Class B default 255.255.0.0 (/16).

23. **What is private IP? List the class B private IP.** *[Bangladesh Television Assistant Programmer 2019 compact it 1066 (ET: N/A)]*

Answer:

   What is a private IP
   - A private IP address comes from a range reserved by RFC 1918 for use inside an organisation. It is unique only within that network, is never routed on the public internet, and needs NAT to reach the outside.
   - It exists because IPv4 addresses are scarce: hundreds of internal hosts can share one public address.
   - The three blocks are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16.

   Class B private IP range
   - `172.16.0.0 – 172.31.255.255`
   - CIDR: 172.16.0.0/12, mask 255.240.0.0
   - This is 16 consecutive Class B networks: 172.16.x.x, 172.17.x.x, … up to 172.31.x.x
   - Total addresses: 1,048,576
   - Each individual /16 inside it holds 65,534 usable hosts.
   - Common mistake: 172.15.x.x and 172.32.x.x are public. Only second octets 16 through 31 are private.

24. **Identify the IP address: (i) 192.168.1.1 (ii) 1.1.191.168** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1119 (ET: BUET)]*

Answer:

   (i) 192.168.1.1
   - First octet 192 lies in 192–223, so it is `Class C`.
   - It falls in 192.168.0.0/16, so it is a `private` address (RFC 1918).
   - It is not routable on the internet and is the address most commonly used as a home router's default gateway.
   - Default mask 255.255.255.0.

   (ii) 1.1.191.168
   - First octet 1 lies in 1–126, so it is `Class A`.
   - It is outside 10.0.0.0/8, so it is a `public` address, routable on the internet.
   - Default mask 255.0.0.0, network 1.0.0.0.
   - The digits are the same as in (i) but reversed; the class and type are decided only by the first octet, so the two addresses are completely different in nature.

25. **Write 3 private IP address range.** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160 (ET: BUET)]*

Answer: The three private ranges defined by RFC 1918 are:

| # | Range | CIDR | Mask | Class |
|---|---|---|---|---|
| 1 | 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 | 255.0.0.0 | A |
| 2 | 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 | 255.240.0.0 | B |
| 3 | 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 | 255.255.0.0 | C |

   - These addresses are dropped by internet routers, so they are reachable only inside an organisation and require NAT for outside access.
   - 169.254.0.0/16 (APIPA) is also non-routable but is link-local, not an RFC 1918 private range.

26. **Explain why subnet mask is used?** *[Multiple Ministry Assistant Programmer 2017 compact it 1232-1233 (ET: N/A)]*

Answer: A subnet mask is used because an IP address alone does not say where the network part ends and the host part begins. The mask supplies that split, and everything below depends on it.

   Reasons

   - To identify the network address. The device ANDs the IP address with the mask; the result is the network the host belongs to.
   ```
   IP    192.168.1.10  -> 11000000.10101000.00000001.00001010
   Mask  255.255.255.0 -> 11111111.11111111.11111111.00000000
   AND   192.168.1.0   -> network address
   ```

   - To decide local versus remote delivery. The sender masks both its own address and the destination address. If the two network addresses match, the frame is sent directly on the LAN; if not, it is handed to the default gateway. Without a mask a host could not make this decision at all.

   - To make subnetting possible. Borrowing host bits into the mask splits one large network into several smaller ones, which shrinks broadcast domains, improves performance and separates departments for security.

   - To calculate capacity. The mask fixes the number of addresses in the block, 2^h, and the number of usable hosts, 2^h − 2.

   - To support VLSM and CIDR. Different masks on different segments let each subnet be sized to its actual need instead of wasting thousands of addresses.

   - To let routers forward correctly. A routing table stores network/mask pairs, and forwarding uses the longest prefix match, which is entirely a mask operation.

27. **Write down the Private IP address ranges of Class A, Class B, and Class C.** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 240]]*

Answer: Defined under RFC 1918, private IPv4 address ranges are reserved for internal local area networks and are not routed on the public internet:

| Class | Private IP Address Range | CIDR Prefix | Total Addresses |
|---|---|---|---|
| Class A | 10.0.0.0 to 10.255.255.255 | 10.0.0.0/8 | 16,777,216 |
| Class B | 172.16.0.0 to 172.31.255.255 | 172.16.0.0/12 | 1,048,576 |
| Class C | 192.168.0.0 to 192.168.255.255 | 192.168.0.0/16 | 65,536 |

28. **Mention the public and private address ranges of IPv4 for class A, class B and class C.** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 378]]*

Answer:

| Class | Total Range | Private IP Range (RFC 1918) | Public IP Range |
|---|---|---|---|
| Class A | 1.0.0.0 – 126.255.255.255 (127.0.0.0/8 loopback) | 10.0.0.0 – 10.255.255.255 (10.0.0.0/8) | 1.0.0.0 – 9.255.255.255 and 11.0.0.0 – 126.255.255.255 |
| Class B | 128.0.0.0 – 191.255.255.255 | 172.16.0.0 – 172.31.255.255 (172.16.0.0/12) | 128.0.0.0 – 172.15.255.255 and 172.32.0.0 – 191.255.255.255 |
| Class C | 192.0.0.0 – 223.255.255.255 | 192.168.0.0 – 192.168.255.255 (192.168.0.0/16) | 192.0.0.0 – 192.167.255.255 and 192.169.0.0 – 223.255.255.255 |

### IP Addressing Fundamentals & Special Addresses (12)

1. **Mapping between MAC to IP address?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: Mapping an IP address to a MAC address is done by `ARP` (Address Resolution Protocol); mapping a MAC address to an IP address is done by `RARP` (Reverse ARP), now replaced in practice by BOOTP and DHCP.

   How ARP works
   - The sender needs the MAC address for a known IP on its own LAN.
   - It broadcasts an ARP Request: "Who has 192.168.1.10? Tell 192.168.1.5."
   - Only the owner replies with an ARP Reply (unicast) carrying its MAC address.
   - The pair is stored in the ARP cache for a few minutes, so the broadcast is not repeated for every packet.
   - Command to view the table: `arp -a`.

   ```
   PC-A                                    PC-B
    |-- ARP Request (broadcast FF:FF:FF:FF:FF:FF) -->|
    |     "Who has 192.168.1.10?"                    |
    |<-- ARP Reply (unicast) ------------------------|
    |     "192.168.1.10 is at 00:1A:2B:3C:4D:5E"     |
   ```

   - Related protocols: Proxy ARP (a router answers on behalf of another host), Gratuitous ARP (announces its own mapping), and NDP, which replaces ARP in IPv6.

2. **How many bits are in a MAC address?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: A MAC address is `48 bits` long, that is 6 bytes.

   - It is written as 12 hexadecimal digits, for example `00:1A:2B:3C:4D:5E`.
   - The first 24 bits are the OUI (Organizationally Unique Identifier), which identifies the manufacturer.
   - The last 24 bits are the serial number assigned by that manufacturer to the individual card.
   - It is also called the physical address, hardware address or burned-in address (BIA).
   - The broadcast MAC address is FF:FF:FF:FF:FF:FF.
   - The newer EUI-64 format used in IPv6 is 64 bits.

3. **Local loopback address কি? কোন কমান্ড ব্যবহার করে কানেক্টিভিটি টেস্ট করা হয়?** *[BTCL - JAM ( Technical) 05.04.2024 compact it 383 (ET: BUET)]*

Answer:

   Local loopback address
   - The loopback address is `127.0.0.1` (the whole block 127.0.0.0/8 is reserved). Its hostname is `localhost`.
   - Packets sent to it never leave the machine — they are looped back inside the TCP/IP stack by the software.
   - Uses: testing whether the TCP/IP stack and NIC driver are working, testing a locally running server (for example `http://127.0.0.1:8080`), and development work before deployment.
   - In IPv6 the loopback address is `::1`.

   Connectivity test command
   - `ping` is the command used, for example `ping 127.0.0.1` or `ping 8.8.8.8`.
   - ping uses ICMP Echo Request and Echo Reply messages, and reports round-trip time and packet loss.

Other useful commands

| Command | Purpose |
|---|---|
| `ping` | Basic reachability and round-trip time |
| `tracert` (Windows) / `traceroute` (Linux) | Shows every router along the path |
| `ipconfig` / `ifconfig` | Shows the local IP configuration |
| `nslookup` / `dig` | DNS name resolution test |
| `netstat` | Active connections and listening ports |

4. **Write Command for check LAN connecte?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*

Answer: The command normally used to check LAN connectivity is `ping`.

   - `ping <IP address>` — for example `ping 192.168.1.1` to test the gateway.
   - It sends ICMP Echo Requests and waits for Echo Replies, showing reply time and packet loss.

   Standard troubleshooting order
   - `ping 127.0.0.1` — is the TCP/IP stack working?
   - `ping <own IP>` — is the NIC configured?
   - `ping <gateway>` — is the LAN path working?
   - `ping 8.8.8.8` — is the internet reachable?
   - `ping google.com` — is DNS working?

Other commands

| Command | Purpose |
|---|---|
| `ipconfig /all` (Windows) or `ifconfig` / `ip addr` (Linux) | View IP, mask, gateway, MAC |
| `arp -a` | List devices seen on the LAN |
| `tracert` / `traceroute` | Trace the path hop by hop |
| `netstat -an` | Show connections and listening ports |
| `nslookup` | Test DNS resolution |

5. **How many bits need to identify an IP address in IPv4?** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*

Answer: An IPv4 address needs `32 bits` (4 bytes).

   - It is written in dotted-decimal form as four octets of 8 bits each, for example 192.168.1.1.
   - Each octet holds a value from 0 to 255.
   - Total address space = 2^32 = 4,294,967,296 addresses, which is why IPv4 ran out.
   - IPv6 uses 128 bits, giving 2^128 addresses.
   - A MAC address, by contrast, is 48 bits.

6. **Select the correct answer: (i) Which cannot IP address 172.16.28.0/16- (a) .0 (b) .1 (c) .255 (d) All (ii) Which at the follow Dynamically Assign Protocol? (a) DHCP (b) ARP (c) ICMP (d) TCP (iii) Which one is Private IP address? (a) 10.10.10.10 (b) 172.172.172.172 (c) 192.192.192.192 (d) All (iv) SSH Protocol port number is _____. (v) Which is the name of Symmetric key encryption algorithm? (a) AES (b) 3DES (c) Re4 (d) None** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 824 (ET: BUET)]*

Answer:

   (i) Which cannot be an IP address in 172.16.28.0/16 — answer `(d) All`
   - With a /16 mask the network is 172.16.0.0 and the broadcast is 172.16.255.255. Inside that range, 172.16.28.0, 172.16.28.1 and 172.16.28.255 are all ordinary host addresses, so none of them is barred.
   - Note: many exam keys mark (a) .0 here, on the assumption of a /24 mask. With the /16 stated in the question, all three are usable.

   (ii) Dynamic assignment protocol — answer `(a) DHCP`
   - DHCP (Dynamic Host Configuration Protocol) leases an IP address, mask, gateway and DNS server to a client automatically. It uses UDP ports 67 (server) and 68 (client), and the DORA exchange: Discover, Offer, Request, Acknowledge.
   - ARP maps IP to MAC, ICMP carries error and ping messages, TCP is a transport protocol — none of them assigns addresses.

   (iii) Private IP address — answer `(a) 10.10.10.10`
   - 10.0.0.0/8 is the RFC 1918 Class A private block.
   - 172.172.172.172 is public, because only 172.16 – 172.31 is private.
   - 192.192.192.192 is public, because only 192.168.x.x is private.

   (iv) SSH port number — `22` (TCP)
   - Other common ports: FTP 20/21, Telnet 23, SMTP 25, DNS 53, HTTP 80, HTTPS 443.

   (v) Symmetric key algorithm — answer `(a) AES` and `(b) 3DES`
   - AES, 3DES, DES, Blowfish and RC4 are all symmetric. The option written as "Re4" is RC4, which is also symmetric but is now deprecated as insecure.
   - Asymmetric algorithms are RSA, ECC, Diffie-Hellman and DSA.

7. **Define IP 127.0.0.1, what is localhost?** *[BMA Signal Assistant Engineer (Computer) 2021 compact it 932 (ET: BUET)]*

Answer:

   IP 127.0.0.1
   - It is the loopback address, part of the reserved block 127.0.0.0/8.
   - A packet sent to it is turned back inside the machine's own TCP/IP stack and never reaches the network card or the cable.
   - It is used to test whether TCP/IP is installed and working, and to reach a server running on the same machine, for example `http://127.0.0.1:3000`.
   - In IPv6 the loopback address is `::1`.
   - The whole 127.x.x.x range is reserved — that is 16.7 million addresses lost from Class A for this one purpose.

   localhost
   - `localhost` is the hostname that maps to the loopback address. The mapping lives in the hosts file (`/etc/hosts` on Linux, `C:\Windows\System32\drivers\etc\hosts` on Windows) as:
   ```
   127.0.0.1   localhost
   ::1         localhost
   ```
   - Developers use it constantly: a web server, database or API running locally is reached as localhost, so the application can be tested before it is deployed.
   - Because loopback traffic never leaves the machine, a service bound only to 127.0.0.1 cannot be reached from outside, which is also a useful security property.

8. **What is static IP Address and dynamic IP Address?** *[BMA Signal Assistant Engineer (Computer) 2021 compact it 932 (ET: BUET)]*

Answer:

   Static IP address
   - An address configured manually on the device and fixed until someone changes it.
   - Advantages: always the same, so DNS records, port forwarding and firewall rules stay valid; needed by servers, printers, routers, CCTV cameras and remote-access hosts.
   - Disadvantages: manual work, risk of duplicate addresses, and difficult to manage in a large network.

   Dynamic IP address
   - An address leased automatically by a DHCP server for a limited time. When the lease expires the client renews it or receives a different address.
   - Advantages: no manual configuration, no address conflicts, efficient reuse of a limited pool, easy for laptops and phones that move between networks.
   - Disadvantages: the address can change, so it is unsuitable for a server; the network depends on the DHCP server being available.
   - It is assigned through the DORA exchange: Discover, Offer, Request, Acknowledge.

Comparison

| Point | Static | Dynamic |
|---|---|---|
| Assigned by | Administrator, manually | DHCP server |
| Changes | Never, unless edited | On lease renewal |
| Configuration effort | High | Very low |
| Conflict risk | Present | Avoided by the server |
| Typical use | Servers, routers, printers | PCs, laptops, phones |
| Cost | Usually chargeable from an ISP | Included by default |

   - A common middle option is a DHCP reservation, which ties one MAC address to one fixed IP, giving the stability of static with the central management of DHCP.

9. **১১. নিচের কোনটি লুপ ব্যাক আইপি এড্রেস?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*

Answer: The loopback IP address is `127.0.0.1`.

   - The entire block 127.0.0.0 – 127.255.255.255 (127.0.0.0/8) is reserved for loopback.
   - A packet addressed here is returned by the machine's own TCP/IP stack and never reaches the network card.
   - Its hostname is `localhost`; the IPv6 loopback address is `::1`.
   - It is used to test the TCP/IP stack (`ping 127.0.0.1`) and to reach services running on the same machine.
   - It is not 0.0.0.0 (default route), not 169.254.x.x (APIPA link-local), and not 255.255.255.255 (limited broadcast).

10. **(c) What is loopback address of a computer?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1143 (ET: N/A)]*

Answer: The loopback address of a computer is `127.0.0.1`.

   - The whole range 127.0.0.0/8 (127.0.0.0 – 127.255.255.255) is reserved for this purpose.
   - A packet sent to it is looped back inside the machine's own TCP/IP stack, so it never reaches the network card or the cable.
   - Its hostname is `localhost`; the IPv6 equivalent is `::1`.
   - Uses: `ping 127.0.0.1` tests whether the TCP/IP stack is installed and working, and a locally running server is reached as http://127.0.0.1:port during development.
   - If a ping to 127.0.0.1 fails, the fault is in the TCP/IP software of that machine, not in the network.

11. **Define the states of the DNS (Domain Name System). How does DNS resolve a domain name into an IP address?** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 224-225]]*

Answer: The Domain Name System (DNS) is a hierarchical, decentralized naming system that resolves human-readable domain names (e.g., `www.example.com`) into machine-routable IP addresses.

   Key DNS Components & Servers:
   - DNS Resolver (Recursive Server): Operated by ISPs or public providers (e.g., 8.8.8.8); acts on behalf of the client to query other DNS servers.
   - Root Name Server: Directs requests to Top-Level Domain (TLD) servers based on the domain extension (.com, .org, .bd).
   - TLD Name Server: Maintains directory information for all domains sharing a common extension.
   - Authoritative Name Server: Holds the actual DNS records (A, AAAA, CNAME, MX) for the target domain.

   Step-by-Step DNS Resolution Workflow:
   - Step 1: User types `www.example.com` in a browser. The local OS checks its DNS cache.
   - Step 2: If uncached, the query is forwarded to the Recursive DNS Resolver.
   - Step 3: The resolver queries a Root Name Server, which responds with the TLD server address for `.com`.
   - Step 4: The resolver queries the `.com` TLD server, which returns the Authoritative Name Server IP for `example.com`.
   - Step 5: The resolver queries the Authoritative Name Server, which returns the A-record (IP address).
   - Step 6: The recursive resolver caches the result and returns the IP address to the browser, enabling HTTP connection establishment.

12. **Complete the following table by identifying the source IP address and destination IP address of each packet (P1-P5) based on the network diagram.** *[BPDB Assistant Engineer (CSE) 09.10.2026 (ET: N/A)]*

    ```
                                          [PC] 192.168.0.18
                                                |
                                           Process 4
                                                v
       [PC] 192.168.0.10 --- Process 1 --> [Switch] 192.168.0.15
                         <-- Process 5 ---       |
                                           Process 2
                                                v
                                        (Server) 192.168.0.17
                                                |
                                           Process 3
                                                v
                                          [PC] 192.168.0.19
    ```

    Answer: Each packet carries the IP of the device where the arrow starts as the source address, and the IP of the device the arrowhead points to as the destination address. Reading the five arrows of the diagram:  <!-- verify -->

    | Packet | Source IP | Destination IP |
    |---|---|---|
    | P1 | 192.168.0.10 | 192.168.0.15 |
    | P2 | 192.168.0.15 | 192.168.0.17 |
    | P3 | 192.168.0.17 | 192.168.0.19 |
    | P4 | 192.168.0.18 | 192.168.0.15 |
    | P5 | 192.168.0.15 | 192.168.0.10 |

    - All five devices are inside the same 192.168.0.0/24 private network, so the packets are delivered directly, without a router or NAT.
    - The source and destination IP addresses sit in the IP (network layer) header and do not change while the packet stays in this LAN; only the MAC addresses change at each hop.

## OSI & TCP/IP Reference Model (58)

> Best Tutorial: [GeeksforGeeks - Open Systems Interconnection Model (OSI)](https://www.geeksforgeeks.org/computer-networks/open-systems-interconnection-model-osi/)

### OSI Model (30)

1. **Mention the layers of the OSI Model and the function of each layer.** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*

Answer: The OSI (Open Systems Interconnection) model, made by ISO in 1984, splits network communication into 7 layers. Each layer does one job and serves the layer above it.

| # | Layer | Main function | PDU | Examples |
|---|---|---|---|---|
| 7 | Application | Provides network services directly to the user's program | Data | HTTP, FTP |
| 6 | Presentation | Translation, encryption/decryption, compression | Data | SSL/TLS, JPEG |
| 5 | Session | Sets up, manages and ends a session; synchronisation | Data | NetBIOS, RPC |
| 4 | Transport | End-to-end delivery, segmentation, flow and error control | Segment (TCP) / Datagram (UDP) | TCP, UDP |
| 3 | Network | Logical addressing and routing between networks | Packet | IP, ICMP |
| 2 | Data Link | Node-to-node delivery, framing, MAC addressing, error detection | Frame | Ethernet, ARP |
| 1 | Physical | Sends raw bits as electrical, light or radio signals | Bit | Cables, Hubs |

   PDU Visual Structures (Network Layer Packet & Data Link Layer Frame):

   ```mermaid
   flowchart LR
       subgraph Packet ["Packet (Network Layer)"]
           direction LR
           IP1["Source IP₁"] --- SEG["Segment"] --- IP2["Destination IP₂"]
       end
   ```

   ```mermaid
   flowchart LR
       subgraph Frame ["Frame (Data Link Layer)"]
           direction LR
           MAC1["MAC₁<br>(Source MAC)"]
           
           subgraph Packet_Inside ["Packet"]
               direction LR
               IP1["IP₁"] --- SEG["Segment"] --- IP2["IP₂"]
           end
           
           MAC2["MAC₂<br>(Destination MAC)"]
           
           MAC1 --- Packet_Inside --- MAC2
       end
   ```

   Data Link has sub-layers LLC and MAC (devices: switch, bridge); Physical devices: hub, repeater, NIC. Port numbers live at Transport; TCP gives reliability/flow control, UDP gives speed.

   Memory aid (Layer 7 down to 1): All People Seem To Need Data Processing.

2. **OSI মডেলের ৭টি স্তরের কাজ কি? এই সমগ্র স্তরগুলোর ভূমিকা কি?** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

The OSI model has 7 layers. Their work and their overall role are as follows.

| # | Layer | Work it does |
|---|---|---|
| 7 | Application | Gives the user's program access to the network — web, mail, file transfer |
| 6 | Presentation | Data format translation, encryption/decryption, compression |
| 5 | Session | Opens, controls and closes the dialogue between two machines |
| 4 | Transport | Segmentation, reassembly, port addressing, flow and error control |
| 3 | Network | Logical (IP) addressing, routing, fragmentation |
| 2 | Data Link | Framing, MAC addressing, error detection, media access |
| 1 | Physical | Transmits raw bits over cable, fibre or radio |

   Role of the layer structure as a whole
   - Standardisation – equipment from different vendors can work together because every layer has an agreed interface.
   - Modularity – each layer can be changed or upgraded without disturbing the others. Wi-Fi replaced Ethernet at Layer 1–2 without changing IP or HTTP.
   - Simplicity – a large, complex problem is broken into seven small, manageable problems.
   - Troubleshooting – a fault can be isolated to one layer. "No link light" is Layer 1, "wrong IP" is Layer 3, "DNS failure" is Layer 7.
   - Teaching and design – it is the common vocabulary engineers use to describe networks.
   - Encapsulation – as data goes down the stack each layer adds its own header; on the receiving side each layer removes its own header. Every layer talks logically to its peer layer on the other machine.

3. **What is the OSI model? Explain the functions of each layer with examples.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*

Answer:

   What is the OSI model
   - OSI (Open Systems Interconnection) is a 7-layer reference model published by ISO in 1984. It describes how data moves from an application on one computer to an application on another, dividing the work into layers so that different vendors' equipment can interoperate.
   - It is a reference model, not a protocol. The internet actually runs on TCP/IP, but OSI remains the standard language for design and troubleshooting.

The seven layers with examples:

| # | Layer | Main function | Examples |
|---|---|---|---|
| 7 | Application | Provides network services directly to the user's program | HTTP, FTP |
| 6 | Presentation | Translation, encryption/decryption, compression | SSL/TLS, JPEG |
| 5 | Session | Sets up, manages and ends a session; synchronisation | NetBIOS, RPC |
| 4 | Transport | End-to-end delivery, segmentation, flow and error control | TCP, UDP |
| 3 | Network | Logical addressing and routing between networks | IP, ICMP |
| 2 | Data Link | Node-to-node delivery, framing, MAC addressing, error detection | Ethernet, ARP |
| 1 | Physical | Sends raw bits as electrical, light or radio signals | Cables, Hubs |

4. **(b) Name the OSI layers and give one example of a cyber threat at any tree of those layers.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*

Answer:

   The OSI layers (top to bottom):
   - 7 Application, 6 Presentation, 5 Session, 4 Transport, 3 Network, 2 Data Link, 1 Physical.

Cyber threats at three layers:

| Layer | Cyber Threat | How It Works & Defense |
|---|---|---|
| 7 Application | Phishing | Fake login pages trick users to steal passwords.<br>Defense: 2FA / MFA, User awareness training. |
| 4 Transport | TCP SYN Flood | Floods server with half-open requests to crash it.<br>Defense: SYN cookies, Rate limiting. |
| 3 Network | IP Spoofing | Uses a fake source IP to bypass firewall rules.<br>Defense: Packet filtering on routers, IPsec. |

5. **Write bottom to top OSI reference Model.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1449 (ET: N/A)]*

Answer: Bottom to top, the OSI reference model is:

   ```
   7. Application     <- top
   6. Presentation
   5. Session
   4. Transport
   3. Network
   2. Data Link
   1. Physical        <- bottom
   ```

   Bottom-to-top order in words
   - Physical -> Data Link -> Network -> Transport -> Session -> Presentation -> Application

   - Memory aid (bottom to top): Please Do Not Throw Sausage Pizza Away.
   - Memory aid (top to bottom): All People Seem To Need Data Processing.
   - Data travels down the stack at the sender and up the stack at the receiver.

6. **How many Layers of OSI?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1450 (ET: N/A)]*

Answer: The OSI model has `7 layers`.

   ```
   7. Application
   6. Presentation
   5. Session
   4. Transport
   3. Network
   2. Data Link
   1. Physical
   ```
   - It was defined by ISO in 1984.
   - The TCP/IP model, by contrast, has 4 layers (some books show 5).
   - Memory aid, top to bottom: All People Seem To Need Data Processing.

7. **রাউটার OSI এর কোন লেয়ারে থাকে?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1450 (ET: N/A)]*

Answer: A router works at the `Network layer, Layer 3` of the OSI model.

- It reads the destination IP address in the packet header and uses its routing table to choose the best path to the destination network.
- It joins different networks together, and it does not forward broadcasts, so each of its interfaces is a separate broadcast domain.
- Other functions at Layer 3: fragmentation, TTL decrement, NAT and ACL filtering.

Devices by layer:

| Layer | Devices |
|---|---|
| 1 Physical | Hub, repeater, cable, modem |
| 2 Data Link | Switch, bridge, NIC, access point |
| 3 Network | `Router`, Layer 3 switch |
| 4 Transport | Firewall (stateful), load balancer |
| 7 Application | Proxy server, gateway, WAF |

8. **Write the name of OSI layers.** *[NSDA Assistant Maintenance Engineer 11.05.2024 compact it 384 (ET: N/A)]*

Answer: The seven layers of the OSI model are:

   ```
   Layer 7 - Application
   Layer 6 - Presentation
   Layer 5 - Session
   Layer 4 - Transport
   Layer 3 - Network
   Layer 2 - Data Link
   Layer 1 - Physical
   ```

   - Top to bottom memory aid: All People Seem To Need Data Processing.
   - Bottom to top memory aid: Please Do Not Throw Sausage Pizza Away.
   - Layers 1–3 are called the network support layers, layers 5–7 the user support layers, and layer 4 links the two groups.

9. **Write the name of OSI layers protocol for every layers.** *[NSDA Assistant Maintenance Engineer 11.05.2024 compact it 384 (ET: N/A)]*

Answer: Protocols used at each OSI layer.

| # | Layer | Protocols |
|---|---|---|
| 7 | Application | HTTP, HTTPS, FTP, TFTP, SMTP, POP3, IMAP, DNS, DHCP, SNMP, Telnet, SSH, NTP |
| 6 | Presentation | SSL/TLS, JPEG, GIF, MPEG, ASCII, EBCDIC, MIME |
| 5 | Session | NetBIOS, RPC, PPTP, SQL sessions, SMB, NFS |
| 4 | Transport | TCP, UDP, SCTP |
| 3 | Network | IPv4, IPv6, ICMP, IGMP, ARP, RARP, OSPF, RIP, BGP, EIGRP, IPsec |
| 2 | Data Link | Ethernet (802.3), Wi-Fi (802.11), PPP, HDLC, Frame Relay, ATM, STP, VLAN (802.1Q) |
| 1 | Physical | RS-232, DSL, ISDN, USB, Bluetooth physical, cable and fibre standards |

   - Note: ARP is often placed at Layer 2, since it deals with MAC addresses, and sometimes at Layer 3, since it is triggered by IP. Both placements appear in textbooks.

10. **Write down the OSI model.** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 404 (ET: N/A)]*

Answer: The OSI model, published by ISO in 1984, has 7 layers.

| # | Layer | Function | PDU |
|---|---|---|---|
| 7 | Application | Network services for the user's program | Data |
| 6 | Presentation | Translation, encryption, compression | Data |
| 5 | Session | Establish, manage and terminate sessions | Data |
| 4 | Transport | End-to-end delivery, segmentation, flow control | Segment |
| 3 | Network | Logical addressing and routing | Packet |
| 2 | Data Link | Framing, MAC addressing, error detection | Frame |
| 1 | Physical | Raw bit transmission over the medium | Bit |

   - Purpose: to standardise communication so equipment from different vendors can interoperate, to break a complex problem into manageable parts, and to give engineers a common vocabulary for design and troubleshooting.
   - The lower three layers handle network support; the upper three handle user support; Transport joins the two halves.

11. **What is OSI Model? Write all layer name sequence should be top to bottom or bottom to top.** *[DESCO Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)]*

Answer:

   What is the OSI model
   - The Open Systems Interconnection model is a 7-layer reference framework published by ISO in 1984. It describes how data travels from an application on one machine to an application on another, and it lets equipment from different vendors interoperate.

Layer names, both directions

| Top to bottom | Bottom to top |
|---|---|
| 7 Application | 1 Physical |
| 6 Presentation | 2 Data Link |
| 5 Session | 3 Network |
| 4 Transport | 4 Transport |
| 3 Network | 5 Session |
| 2 Data Link | 6 Presentation |
| 1 Physical | 7 Application |

   Which direction is correct
   - Both are correct; the direction depends on what you are describing.
   - Data being sent travels top to bottom (encapsulation, at the sender).
   - Data being received travels bottom to top (decapsulation, at the receiver).
   - Memory aids: "All People Seem To Need Data Processing" (top down) and "Please Do Not Throw Sausage Pizza Away" (bottom up).

12. **(a) List down the layers of OSI model in top-down manner.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 480 (ET: N/A)]*

Answer: The OSI layers in top-down order:

   ```
   7. Application   - services for the user's program (HTTP, FTP, SMTP)
   6. Presentation  - translation, encryption, compression (TLS, JPEG)
   5. Session       - establishes, manages and ends sessions (NetBIOS, RPC)
   4. Transport     - end-to-end delivery, ports, flow control (TCP, UDP)
   3. Network       - logical addressing and routing (IP, ICMP, OSPF)
   2. Data Link     - framing, MAC addressing, error detection (Ethernet, PPP)
   1. Physical      - raw bits on the medium (cables, hubs, connectors)
   ```

   - Memory aid: All People Seem To Need Data Processing.
   - This is the direction data takes at the sender, where each layer adds its own header (encapsulation).

13. **Which layer is used to link the network support layers and user support layers?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*

Answer: The `Transport layer (Layer 4)` links the network support layers and the user support layers.

   - Network support layers: Physical (1), Data Link (2) and Network (3). They deal with the physical movement of data — electrical signals, MAC addresses and routing.
   - User support layers: Session (5), Presentation (6) and Application (7). They deal with interoperability between software processes.
   - The Transport layer sits between the two groups and makes sure that whatever the lower layers deliver is in a form the upper layers can use: it reassembles segments in the right order, recovers lost data, and hands a clean, complete stream upward.

   ```
   7 Application  |
   6 Presentation |  User support layers
   5 Session      |
   --------------------------------
   4 Transport    <- the link between the two groups
   --------------------------------
   3 Network      |
   2 Data Link    |  Network support layers
   1 Physical     |
   ```

14. **What is the number for the Network layer and the support layer?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*

Answer:

   - The `Network layer is Layer 3` of the OSI model. Its job is logical (IP) addressing and routing packets from source to destination across different networks. Devices: router and Layer 3 switch. PDU: packet.
   - The support layers are of two kinds:
     - Network support layers – `Layers 1, 2 and 3` (Physical, Data Link, Network). They handle the physical movement of bits, frames and packets.
     - User support layers – `Layers 5, 6 and 7` (Session, Presentation, Application). They let software processes interoperate.
   - Layer 4, Transport, is neither; it is the link between the two groups.

15. **(c) Write the all layers of OSI model.** *[BARC Programmer 04.08.2023 compact it 598 (ET: N/A)]*

Answer: The seven layers of the OSI model.

| # | Layer | Function | PDU | Device |
|---|---|---|---|---|
| 7 | Application | Services for the user's program | Data | Proxy, gateway |
| 6 | Presentation | Translation, encryption, compression | Data | — |
| 5 | Session | Session setup, control and termination | Data | — |
| 4 | Transport | End-to-end delivery, ports, flow control | Segment | Firewall |
| 3 | Network | Logical addressing, routing | Packet | Router |
| 2 | Data Link | Framing, MAC addressing, error detection | Frame | Switch, bridge |
| 1 | Physical | Raw bit transmission | Bit | Hub, cable, repeater |

   - Memory aid: All People Seem To Need Data Processing.

16. **In order to prevent that the company decided to add end to end encryption techniques which layer of the OSI model is suitable to work in considering parameters like development time, software maintainability and development cost, Give reasons for your concepts.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 438 (ET: BIBM)]*

Answer: For end-to-end encryption, the `Presentation layer (Layer 6)` is the classically correct answer, and in practice the work is done at the `Application layer (Layer 7)` using TLS.

   Why the upper layers are the right choice
   - End-to-end means the data must stay encrypted from the sender's application all the way to the receiver's application, passing through routers and switches untouched. Only an upper layer can do that; encryption placed lower down is decrypted at every hop.
   - The Presentation layer's defined job is exactly this — translation, compression and encryption of the data.

Judged against the three parameters asked for

| Parameter | Why the upper layer wins |
|---|---|
| Development time | TLS libraries (OpenSSL) are ready-made. Adding HTTPS to an application takes days, not months. Layer 2 or Layer 3 encryption needs new hardware and network redesign |
| Software maintainability | The change is confined to one place in the application. Certificate renewal and cipher upgrades are configuration, not code. Lower-layer encryption spreads the change across every router and switch |
| Development cost | No new hardware; certificates are cheap or free (Let's Encrypt). Layer 1 or 2 encryption needs specialised link encryptors on every link, which is far more expensive |

Comparison of the alternatives

| Layer | Technology | Scope | Verdict |
|---|---|---|---|
| 1 Physical | Link encryptor | One cable | Very costly, protects one hop only |
| 2 Data Link | MACsec | One LAN hop | Decrypted at each switch — not end to end |
| 3 Network | IPsec | Host to host or gateway to gateway | Genuinely secure, but complex to configure and manage |
| 4 Transport | TLS | Process to process | The practical, cheap and widely used choice |
| 6/7 Presentation / Application | TLS, PGP, S/MIME | Application to application | True end-to-end, lowest cost and effort |

   Conclusion
   - Implement encryption at the Presentation/Application layer using TLS (or PGP for mail). It gives true end-to-end protection, reuses proven libraries, keeps maintenance in one place, and needs no new hardware — the best result on all three parameters.

17. **(a) What is OSI model? Explain how two computers can exchange information using the OSI model.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 694 (ET: N/A)]*

Answer:

   What is the OSI model
   - A 7-layer reference model published by ISO in 1984 that describes how two computers exchange information. Each layer performs a defined function and offers a service to the layer above it.

   How two computers exchange information
   - Communication is logical between peer layers, but physical only at Layer 1. Data goes down the stack at the sender and up the stack at the receiver.

   ```
      COMPUTER A (sender)                      COMPUTER B (receiver)
   7  Application    <--- logical peer link --->  Application
   6  Presentation   <--- logical peer link --->  Presentation
   5  Session        <--- logical peer link --->  Session
   4  Transport      <--- logical peer link --->  Transport
   3  Network        <--- logical peer link --->  Network
   2  Data Link      <--- logical peer link --->  Data Link
   1  Physical  ======= actual cable / radio ===  Physical
   ```

   Step by step
   - At the sender, the Application layer produces the data (for example an HTTP GET).
   - Presentation encrypts and compresses it; Session marks the start of the dialogue.
   - Transport splits it into segments, numbers them and adds port numbers.
   - Network adds the source and destination IP addresses, making a packet.
   - Data Link wraps the packet in a frame with MAC addresses and a CRC.
   - Physical converts the frame into bits and puts them on the medium. This whole process is `encapsulation`.
   - At the receiver the reverse happens — `decapsulation`. Physical rebuilds the bits, Data Link checks the CRC and strips the MAC header, Network checks the IP address and strips the IP header, Transport reorders the segments and acknowledges them, and the upper layers decrypt and present the data to the application.
   - Each layer only reads the header its peer layer wrote, which is why the layers stay independent of each other.

18. **What is OSI model? Write different layers of OSI model.** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*

Answer:

   What is the OSI model
   - The Open Systems Interconnection model is a 7-layer reference model created by ISO in 1984. It divides the job of network communication into seven independent layers so that products from different vendors can work together, and so that a fault can be isolated to one layer.

The seven layers

| # | Layer | Function | PDU | Example protocols |
|---|---|---|---|---|
| 7 | Application | Network services for user programs | Data | HTTP, FTP, SMTP, DNS |
| 6 | Presentation | Translation, encryption, compression | Data | TLS, JPEG, ASCII |
| 5 | Session | Establish, manage, terminate sessions | Data | NetBIOS, RPC |
| 4 | Transport | End-to-end delivery, ports, flow control | Segment | TCP, UDP |
| 3 | Network | Logical addressing, routing | Packet | IP, ICMP, OSPF |
| 2 | Data Link | Framing, MAC addressing, error detection | Frame | Ethernet, PPP |
| 1 | Physical | Raw bit transmission | Bit | Cables, hubs |

   - Layers 1–3 are the network support layers, 5–7 the user support layers, and 4 joins them.

19. **(খ) Computer network এর OSI 7-Layer গুলো উদাহরণসহ লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 767 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The 7 layers of the OSI model with examples.

| # | Layer | Function | Real-world example |
|---|---|---|---|
| 7 | Application | Network services for the user's software | Typing www.google.com in Chrome — HTTP request |
| 6 | Presentation | Translation, encryption, compression | TLS encrypts the page; a JPEG photo is decoded; UTF-8 conversion |
| 5 | Session | Opens, keeps and closes the dialogue | A bank internet-banking session that stays alive until logout |
| 4 | Transport | Segmentation, ports, reliability | TCP port 443 splits the page into segments and re-sends any that are lost |
| 3 | Network | Logical addressing, path selection | The IP header carries the packet from 103.108.140.5 to Google's server through many routers |
| 2 | Data Link | Framing, MAC delivery on one hop | The Ethernet frame from your PC's NIC to the router's MAC address |
| 1 | Physical | Raw bits on the medium | Voltage on the UTP cable, light pulses in fibre, Wi-Fi radio waves |

   - Devices: hub at Layer 1, switch at Layer 2, router at Layer 3, firewall at Layer 4, proxy at Layer 7.
   - Memory aid: All People Seem To Need Data Processing.

20. **Computer Network এ OSI Model এর Layer কয়টি?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*

Answer: The OSI model has `7 layers`.

   ```
   7. Application
   6. Presentation
   5. Session
   4. Transport
   3. Network
   2. Data Link
   1. Physical
   ```
   - Defined by ISO in 1984.
   - The TCP/IP model, used in practice, has 4 layers.
   - Layers 1–3 are network support layers, 5–7 are user support layers, and layer 4 (Transport) links the two.

21. **OSI Model এর কাজ কী? এর লেয়ারসমূহ কী কী?** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 811 (ET: IBA)]*

Answer: (Answered in English, as required for IT topics.)

   Work of the OSI model
   - It is a reference framework that standardises how network communication happens, so equipment and software from different vendors can interoperate.
   - It divides one very complex problem into seven smaller ones, each with a clear job and a clear interface to its neighbours.
   - It allows any layer to be changed or upgraded without disturbing the others — Wi-Fi replaced cable at Layers 1 and 2 without touching IP or HTTP.
   - It makes troubleshooting systematic: no link light is Layer 1, wrong IP is Layer 3, DNS failure is Layer 7.
   - It provides the common vocabulary engineers use to describe networks.

Its layers

| # | Layer | Function |
|---|---|---|
| 7 | Application | Services for the user's program (HTTP, FTP, SMTP, DNS) |
| 6 | Presentation | Translation, encryption, compression (TLS, JPEG) |
| 5 | Session | Establish, manage and end the session (NetBIOS, RPC) |
| 4 | Transport | End-to-end delivery, ports, flow control (TCP, UDP) |
| 3 | Network | Logical addressing and routing (IP, ICMP, OSPF) |
| 2 | Data Link | Framing, MAC addressing, error detection (Ethernet, PPP) |
| 1 | Physical | Raw bit transmission (cable, fibre, radio) |

22. **What is OSI model? Write down the name of OSI model layer.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 837 (ET: N/A)]*

Answer:

   What is the OSI model
   - The Open Systems Interconnection model is a 7-layer reference model created by ISO in 1984 that describes how data travels from an application on one computer to an application on another. It standardises communication so that different vendors' products interoperate, and it makes fault isolation systematic.

   Names of the layers

   ```
   7. Application   - user services (HTTP, FTP, SMTP)
   6. Presentation  - translation, encryption, compression
   5. Session       - session setup, control, teardown
   4. Transport     - segmentation, ports, reliability (TCP, UDP)
   3. Network       - logical addressing and routing (IP)
   2. Data Link     - framing, MAC addressing, error detection
   1. Physical      - raw bits on the medium
   ```
   - Memory aid: All People Seem To Need Data Processing.

23. **Write down the functionality of OSI model.** *[Combined 4 Banks Assistant Programmer 2020 compact it 1007-1008 (ET: DU)]*

Answer: Functionality of the OSI model, layer by layer.

| # | Layer | Functionality |
|---|---|---|
| 7 | Application | Gives the user's program access to the network: file transfer, email, web browsing, directory services, name resolution |
| 6 | Presentation | Data translation between formats (ASCII, EBCDIC, UTF-8), encryption and decryption, compression |
| 5 | Session | Establishes, maintains and terminates sessions; dialogue control (half or full duplex); synchronisation checkpoints so a long transfer can resume |
| 4 | Transport | Segmentation and reassembly, port (service-point) addressing, connection control, end-to-end flow control, error control and retransmission |
| 3 | Network | Logical (IP) addressing, routing between networks, path determination, fragmentation, congestion control |
| 2 | Data Link | Framing, physical (MAC) addressing, error detection with CRC, flow control on the link, media access control |
| 1 | Physical | Bit transmission, definition of voltage, data rate, cable and connector type, transmission mode and physical topology |

   Overall functionality of the model
   - Standardisation so multi-vendor equipment interoperates.
   - Modularity — one layer can change without affecting the rest.
   - Encapsulation and decapsulation as data moves down and up the stack.
   - Systematic troubleshooting, layer by layer.
   - A common vocabulary for network design and teaching.

24. **OSI Model এর Layer গুলো বর্ণনা করুন।** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Description of the OSI layers.

   - Layer 1 – Physical. Moves raw bits across the medium. It defines voltage levels, bit timing, data rate, cable and connector type, transmission mode (simplex, half duplex, full duplex) and physical topology. Devices: hub, repeater, cable, modem.
   - Layer 2 – Data Link. Delivers frames from one node to the next node on the same link. It performs framing, adds 48-bit MAC addresses, detects errors with a CRC in the FCS field, and controls access to a shared medium. It has two sub-layers, LLC and MAC. Devices: switch, bridge, NIC.
   - Layer 3 – Network. Moves packets from the source network to the destination network. It provides logical (IP) addressing, chooses the best path using a routing table, fragments packets that are too large, and decrements the TTL. Protocols: IP, ICMP, ARP, OSPF, BGP. Device: router.
   - Layer 4 – Transport. Provides end-to-end delivery between processes. It splits data into segments, numbers them, adds port numbers, reassembles them in order, and provides flow control and error recovery. TCP is reliable and connection-oriented; UDP is fast and connectionless.
   - Layer 5 – Session. Establishes, manages and terminates the dialogue between two applications. It controls whether the exchange is half or full duplex and inserts synchronisation checkpoints so a long transfer can restart from the last checkpoint instead of the beginning.
   - Layer 6 – Presentation. The translator of the network: converts character sets and data formats, compresses data to save bandwidth, and encrypts and decrypts for security. Examples: TLS, JPEG, MPEG, ASCII.
   - Layer 7 – Application. The layer the user actually touches, through a browser, mail client or file transfer program. Protocols: HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SNMP, Telnet, SSH.

   - Data flows down the stack at the sender (encapsulation) and up the stack at the receiver (decapsulation): Data -> Segment -> Packet -> Frame -> Bits.

25. **(ক) OSI Model (Layer) এর সাতটি Layer কী কী? প্রথম দুটি সংক্ষেপে বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1097-1098 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

   The seven layers of the OSI model
   ```
   7. Application
   6. Presentation
   5. Session
   4. Transport
   3. Network
   2. Data Link
   1. Physical
   ```

   The first two layers described

   Layer 1 – Physical layer
   - Transmits raw bits (0s and 1s) over the physical medium as electrical voltage, light pulses or radio waves.
   - It defines the mechanical and electrical characteristics: cable and connector type, pin assignment, voltage levels, bit duration and data rate.
   - It defines the transmission mode — simplex, half duplex or full duplex — and the physical topology, such as bus, star or ring.
   - It performs no error checking at all; it simply moves bits.
   - PDU: bit. Devices: hub, repeater, cable, connector, modem.

   Layer 2 – Data Link layer
   - Delivers a frame from one node to the next node on the same physical link (hop-to-hop delivery).
   - Framing – groups bits into frames with a clear start and end.
   - Physical addressing – adds the 48-bit source and destination MAC addresses.
   - Error detection – appends a CRC in the FCS field; a corrupted frame is discarded.
   - Flow control – stops a fast sender from swamping a slow receiver on the link.
   - Media access control – decides who may transmit, using CSMA/CD on Ethernet or CSMA/CA on Wi-Fi.
   - Sub-layers: LLC (interface to Layer 3) and MAC (addressing and media access).
   - PDU: frame. Devices: switch, bridge, NIC. Protocols: Ethernet, PPP, HDLC.

26. **Describe the OSI layers. Draw a diagram to show the hierarchy when the data is transmitted or received.** *[Combined Bank Senior Officer (IT/ICT) 2019 compact it 1114 (ET: DU)]*

Answer:

The OSI layers

| # | Layer | Function | PDU |
|---|---|---|---|
| 7 | Application | Services for the user's program (HTTP, FTP, SMTP, DNS) | Data |
| 6 | Presentation | Translation, encryption, compression (TLS, JPEG) | Data |
| 5 | Session | Establish, manage and end the dialogue; checkpoints | Data |
| 4 | Transport | Segmentation, ports, reliability, flow control (TCP, UDP) | Segment |
| 3 | Network | Logical IP addressing and routing (IP, ICMP, OSPF) | Packet |
| 2 | Data Link | Framing, MAC addressing, CRC, media access (Ethernet) | Frame |
| 1 | Physical | Raw bits as voltage, light or radio | Bit |

   Hierarchy diagram — transmission and reception
   ```
      SENDER                                          RECEIVER
   7  Application     Data                    Data          Application  7
         |  add AH                             ^  strip AH      |
   6  Presentation   [PH | Data]              [PH | Data]   Presentation 6
         |  add PH                             ^  strip PH      |
   5  Session        [SH | Data]              [SH | Data]     Session    5
         |  add SH                             ^  strip SH      |
   4  Transport      [TCP | Data]  = SEGMENT   ^              Transport  4
         |  add TCP header                     ^  reorder + ACK
   3  Network        [IP | TCP | Data] = PACKET^                Network  3
         |  add IP header                      ^  check IP
   2  Data Link      [MAC | IP | TCP | Data | FCS] = FRAME    Data Link  2
         |  add MAC header + FCS               ^  check CRC
   1  Physical       1011010010110101 = BITS  --> BITS         Physical  1
                           |                        ^
                           +====== medium ==========+
   ```
   - Downward at the sender is `encapsulation`: every layer adds its own header.
   - Upward at the receiver is `decapsulation`: every layer removes only its own header and passes the rest up.
   - Each layer communicates logically with its peer layer on the other machine, but the only physical transfer happens at Layer 1.

27. **OSI model এর layer গুলোর নাম লিখ।** *[NPCBL Junior Technical Engineer 2019 compact it 1148 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) The names of the OSI model layers:

   ```
   7. Application
   6. Presentation
   5. Session
   4. Transport
   3. Network
   2. Data Link
   1. Physical
   ```

   - Memory aid, top to bottom: All People Seem To Need Data Processing.
   - Memory aid, bottom to top: Please Do Not Throw Sausage Pizza Away.

28. **What is OSI model? Which layers are important for data transfer and user interaction?** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1189 (ET: N/A)]*

Answer:

   What is the OSI model
   - A 7-layer reference model published by ISO in 1984 that describes how data moves from an application on one machine to an application on another, and lets multi-vendor equipment interoperate.

   Layers important for data transfer
   - `Physical (1)` – actually moves the bits over cable, fibre or radio. Without it nothing travels.
   - `Data Link (2)` – frames the data and delivers it hop by hop using MAC addresses, with CRC error detection.
   - `Network (3)` – gives logical IP addresses and routes the packet across networks. This is what makes end-to-end transfer between distant networks possible.
   - `Transport (4)` – the key layer for reliable transfer: segmentation, sequencing, acknowledgement, retransmission and flow control.

   Layers important for user interaction
   - `Session (5)` – opens, maintains and closes the user's dialogue, and adds checkpoints so a long transfer can resume.
   - `Presentation (6)` – makes data readable to the user: character-set translation, decompression and decryption.
   - `Application (7)` – the layer the user actually touches, through a browser, mail client or file transfer program.

   - In short: layers 1–4 are the network support (data transfer) layers, and layers 5–7 are the user support (interaction) layers, with Transport acting as the bridge between the two groups.

29. **Name OSI layer that transmitted bit stream to frames.** *[NWPGCL Assistant Engineer (CSE) 2018 compact it 1213-1214 (ET: N/A)]*

Answer: The `Data Link layer (Layer 2)` converts a bit stream into frames.

   - The Physical layer delivers an unstructured stream of bits. The Data Link layer performs `framing`: it groups those bits into meaningful units with a defined beginning and end, so the receiver knows where one frame stops and the next starts.
   - Each frame carries a header with the source and destination MAC addresses, and a trailer with the FCS (CRC) for error detection.

   ```
   Physical layer  : 1010110100101101110010101101 ...  (raw bits)
                               |
                        framing (Layer 2)
                               v
   Data Link layer : | Preamble | Dest MAC | Src MAC | Type | Data | FCS |
   ```

   - Framing methods include character count, byte stuffing with flag bytes, and bit stuffing (inserting a 0 after five consecutive 1s, as HDLC does).
   - Other Data Link functions: physical addressing, error detection, flow control and media access control.


30. **Draw and explain the 7 layers of the OSI Model.** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: The Open Systems Interconnection (OSI) reference model is a 7-layer architectural framework developed by ISO for standardized network communications.

    ```
    +-----------------------------------------+
    | 7. Application  (HTTP, DNS, SMTP, FTP)  |
    +-----------------------------------------+
    | 6. Presentation (SSL/TLS, JPEG, ASCII)  |
    +-----------------------------------------+
    | 5. Session      (RPC, NetBIOS, Sockets) |
    +-----------------------------------------+
    | 4. Transport    (TCP, UDP) - Segment    |
    +-----------------------------------------+
    | 3. Network      (IP, ICMP, OSPF) - Packet
    +-----------------------------------------+
    | 2. Data Link    (Ethernet, MAC) - Frame |
    +-----------------------------------------+
    | 1. Physical     (Bits, Cables, RJ-45)   |
    +-----------------------------------------+
    ```

    - Layer 7 - Application Layer: Provides direct network interface to user applications and services (HTTP, FTP, SMTP, DNS).
    - Layer 6 - Presentation Layer: Handles data formatting, syntax translation, data compression, and encryption/decryption (TLS, JPEG, ASCII).
    - Layer 5 - Session Layer: Establishes, manages, synchronizes, and terminates communication sessions between local and remote applications.
    - Layer 4 - Transport Layer: Provides end-to-end communication, flow control, segmentation, error recovery, and port addressing (TCP, UDP). PDU is Segment.
    - Layer 3 - Network Layer: Manages logical addressing (IP) and determines path selection/routing across internetworks. PDU is Packet.
    - Layer 2 - Data Link Layer: Handles physical node-to-node frame delivery, MAC addressing, error detection (CRC), and media access control. PDU is Frame.
    - Layer 1 - Physical Layer: Transmits raw unstructured bit streams over physical transmission media (cables, connectors, electrical/optical signals).

### TCP/IP Model (12)

1. **In the TCP/IP model, how is data known in the different layers?** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*

Answer: The name given to the data changes at every layer. The unit is called the PDU (Protocol Data Unit).

| TCP/IP layer | Name of the data (PDU) | Header added |
|---|---|---|
| Application | Data (or Message) | Application header |
| Transport | `Segment` (TCP) or `Datagram` (UDP) | Port numbers, sequence numbers |
| Internet / Network | `Packet` (or Datagram) | Source and destination IP addresses |
| Network Access / Data Link | `Frame` | Source and destination MAC addresses, FCS |
| Physical | `Bits` | None — raw signal |

   ```
   Application  |            Data            |
   Transport    | TCPhdr |   Data            |   -> Segment
   Internet     | IPhdr | TCPhdr | Data      |   -> Packet
   Net Access   | MAC | IPhdr | TCPhdr | Data | FCS |  -> Frame
   Physical     | 1011010010110101 ...       |   -> Bits
   ```

   - This wrapping process is called encapsulation at the sender and decapsulation at the receiver.
   - Memory aid: Data, Segment, Packet, Frame, Bits — "Do Some People Fear Birthdays".

2. **(b) Explain the TCP/IP protocol switch layers.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1444 (ET: N/A)]*

Answer: The TCP/IP protocol suite has 4 layers. It was created by the US Department of Defense and is the model the internet actually runs on.

| Layer | OSI equivalent | Function | Protocols |
|---|---|---|---|
| Application | 7, 6, 5 | User services, data formatting, session control — all in one layer | HTTP, HTTPS, FTP, SMTP, DNS, DHCP, SNMP, Telnet, SSH |
| Transport | 4 | End-to-end delivery, segmentation, port addressing, reliability | TCP, UDP |
| Internet | 3 | Logical (IP) addressing, routing, fragmentation | IP, ICMP, ARP, IGMP |
| Network Access (Link) | 2, 1 | Framing, MAC addressing, physical transmission | Ethernet, Wi-Fi, PPP, Frame Relay |

   Layer details
   - Application – the interface for the user's program. A browser uses HTTP, mail uses SMTP/POP3/IMAP, name lookup uses DNS.
   - Transport – TCP gives connection-oriented, reliable, ordered delivery with the three-way handshake, acknowledgements, retransmission and flow control. UDP is connectionless and fast, used for DNS, DHCP, streaming and VoIP. Port numbers identify the application.
   - Internet – IP puts a source and destination address on every packet and routers forward it hop by hop. It is connectionless and best-effort. ICMP reports errors and carries ping; ARP resolves IP to MAC.
   - Network Access – puts the packet into a frame, adds MAC addresses and a CRC, and drives the actual medium.

   - The "switching" between layers is encapsulation: each layer adds its own header on the way down and strips it on the way up.

3. **(b) Draw the diagram of TCP/IP protocol suite and mention the name of protocols used in different layers of TCP/IP.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*

Answer:

   Diagram of the TCP/IP protocol suite
   ```
   +---------------------------------------------------------------+
   | APPLICATION LAYER                                             |
   |  HTTP  HTTPS  FTP  TFTP  SMTP  POP3  IMAP  DNS  DHCP          |
   |  SNMP  Telnet  SSH  NTP                                       |
   +---------------------------------------------------------------+
   | TRANSPORT LAYER                                               |
   |            TCP                 |            UDP               |
   |  (reliable, connection-       |  (fast, connectionless)       |
   |   oriented, ordered)          |                               |
   +---------------------------------------------------------------+
   | INTERNET LAYER                                                |
   |      IPv4 / IPv6      ICMP      IGMP      ARP / RARP          |
   |      routing: OSPF, RIP, BGP, EIGRP                           |
   +---------------------------------------------------------------+
   | NETWORK ACCESS LAYER (Data Link + Physical)                   |
   |  Ethernet  Wi-Fi (802.11)  PPP  Frame Relay  ATM  DSL         |
   |  cables, fibre, connectors, NIC drivers                       |
   +---------------------------------------------------------------+
   ```

Protocols by layer

| Layer | Protocols |
|---|---|
| Application | HTTP (80), HTTPS (443), FTP (20/21), SMTP (25), POP3 (110), IMAP (143), DNS (53), DHCP (67/68), SNMP (161), Telnet (23), SSH (22) |
| Transport | TCP, UDP (and SCTP) |
| Internet | IPv4, IPv6, ICMP, IGMP, ARP, RARP, plus routing protocols OSPF, RIP, BGP, EIGRP |
| Network Access | Ethernet, Wi-Fi 802.11, PPP, HDLC, Frame Relay, ATM |

   - ARP sits between the Internet and Network Access layers, because it maps an IP address to a MAC address.

4. **Tabular representation of TCP/IP layer, functions of each layer, Associate protocols, device, and software in each layer. Different types of network firewalls. Explain NGFW compared to traditional firewall.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 301 (ET: BIBM)]*

Answer:

(a) TCP/IP layers, functions, protocols, devices and software

| Layer | Function | Protocols | Devices | Software |
|---|---|---|---|---|
| Application | User services, data format, session control | HTTP, HTTPS, FTP, SMTP, DNS, DHCP, SNMP, SSH | Proxy server, WAF, application gateway | Browser, mail client, web server, DNS server |
| Transport | End-to-end delivery, ports, flow and error control | TCP, UDP | Stateful firewall, load balancer | Socket library, TCP stack |
| Internet | Logical addressing, routing, fragmentation | IP, ICMP, ARP, IGMP, OSPF, BGP | Router, Layer 3 switch | Routing daemon, IP stack |
| Network Access | Framing, MAC addressing, physical signalling | Ethernet, Wi-Fi, PPP, ARP | Switch, bridge, hub, NIC, AP | NIC driver, firmware |

(b) Types of network firewall

| Type | How it works |
|---|---|
| Packet-filtering | Checks source/destination IP, port and protocol against ACLs. Fast but stateless |
| Stateful inspection | Keeps a connection table and allows return traffic only for sessions it saw start |
| Application-layer (proxy) | Terminates and re-originates the connection, inspecting the payload of HTTP, FTP, DNS |
| Circuit-level gateway | Validates the TCP handshake at the session layer, does not inspect content |
| NAT firewall | Hides internal addresses behind one public address |
| NGFW | All of the above plus deep packet inspection, IPS, application awareness and threat intelligence |
| Cloud / WAF | Delivered as a service; a WAF specifically protects web applications from SQLi and XSS |

(c) NGFW compared with a traditional firewall

| Point | Traditional firewall | Next Generation Firewall (NGFW) |
|---|---|---|
| Inspection depth | Header only (IP, port, protocol) | Deep packet inspection of the payload |
| Application awareness | Sees only port 80 or 443 | Identifies the actual application — Facebook, Skype, BitTorrent — even on port 443 |
| User awareness | IP based | Integrates with Active Directory, so rules follow the user |
| Threat prevention | None | Built-in IPS, antivirus, sandboxing, anti-bot |
| Encrypted traffic | Cannot inspect | SSL/TLS decryption and inspection |
| Intelligence | Static rules | Live threat-intelligence feeds and reputation lists |
| Cost and load | Cheap, fast | Expensive, needs more CPU |

   - In short: a traditional firewall asks "which port?", an NGFW asks "which application, which user, and is the content malicious?"

5. **Explain TCP/IP model and its protocol and device.** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 404 (ET: N/A)]*

Answer:

   The TCP/IP model
   - A 4-layer practical model developed by the US DoD and used by the internet. Each layer has real, implemented protocols, unlike the theoretical OSI model.

| Layer | Function | Protocols | Devices |
|---|---|---|---|
| Application | Services to the user program, formatting, sessions | HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SNMP, Telnet, SSH | Proxy, application gateway, WAF |
| Transport | Segmentation, ports, reliability, flow control | TCP, UDP | Stateful firewall, load balancer |
| Internet | IP addressing, routing, fragmentation | IP, ICMP, ARP, IGMP, OSPF, RIP, BGP | Router, Layer 3 switch |
| Network Access | Framing, MAC addressing, media access, bit transmission | Ethernet, Wi-Fi, PPP, Frame Relay | Switch, bridge, hub, NIC, modem, cable |

   Short explanation of each layer
   - Application – what the user sees: the browser, the mail client, name lookup through DNS.
   - Transport – TCP for reliable, ordered delivery with the three-way handshake and acknowledgements; UDP for speed with no guarantee. Port numbers identify the process.
   - Internet – IP gives every host a logical address; routers forward packets hop by hop using the longest prefix match. Best-effort and connectionless.
   - Network Access – merges the OSI Data Link and Physical layers; builds frames, adds MAC addresses and a CRC, and puts the signal on the wire.

   - Data unit names: Data -> Segment -> Packet -> Frame -> Bits.

6. **How many TCP/IP layer? Write its Layer name?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*

Answer: The TCP/IP model has `4 layers`.

   ```
   4. Application Layer      (OSI 7 + 6 + 5)
   3. Transport Layer        (OSI 4)
   2. Internet Layer         (OSI 3)
   1. Network Access Layer   (OSI 2 + 1)
   ```

| Layer | Also called | Protocols |
|---|---|---|
| Application | Process layer | HTTP, FTP, SMTP, DNS, DHCP, SSH |
| Transport | Host-to-host | TCP, UDP |
| Internet | Network layer | IP, ICMP, ARP, IGMP |
| Network Access | Link / Network Interface | Ethernet, Wi-Fi, PPP |

   - Some textbooks show a 5-layer version by splitting Network Access into separate Data Link and Physical layers.
   - It is also called the DoD model, since it came from the US Department of Defense.

7. **What is TCP/IP model? Briefly explain TCP/IP model.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 837 (ET: N/A)], [EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)]*

Answer:

   What is the TCP/IP model
   - TCP/IP (Transmission Control Protocol / Internet Protocol) is the 4-layer protocol suite that the internet actually runs on. It was developed by DARPA for the US Department of Defense in the 1970s and became the standard in 1983.
   - Unlike OSI, it was built protocol-first: the protocols existed and the model was written to describe them. That is why it is called a practical model.

The four layers

| Layer | Function | Main protocols |
|---|---|---|
| Application | Services for the user program, data formatting, session control | HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SNMP, Telnet, SSH |
| Transport | End-to-end delivery, segmentation, port addressing, reliability | TCP, UDP |
| Internet | Logical addressing, routing, fragmentation | IP, ICMP, ARP, IGMP |
| Network Access | Framing, MAC addressing, physical signalling | Ethernet, Wi-Fi, PPP, Frame Relay |

   Brief explanation
   - Application – combines OSI layers 5, 6 and 7. It is what the user's software talks to.
   - Transport – TCP sets up a connection with a three-way handshake (SYN, SYN-ACK, ACK), numbers every byte, acknowledges what arrives and retransmits what is lost. UDP simply sends, with no handshake, which suits DNS, DHCP, VoIP and video.
   - Internet – IP is connectionless and best-effort. Every packet carries a source and destination IP address, and each router forwards it independently using the longest prefix match.
   - Network Access – combines OSI layers 1 and 2. It builds frames, adds MAC addresses and a CRC, and transmits the signal.

   Data unit names: Data -> Segment -> Packet -> Frame -> Bits.

8. **TCP/IP model এর Layer গুলোর কাজ লিখুন।** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 698 (ET: DPI)]*

Answer: (Answered in English, as required for IT topics.) The TCP/IP model has 4 layers.

| Layer | Work it does |
|---|---|
| Application | Provides services to the user's program — web pages, email, file transfer, name lookup. Combines OSI layers 5, 6 and 7, so formatting, encryption and session control also happen here. Protocols: HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SNMP, Telnet, SSH |
| Transport | Breaks the message into segments, numbers them, adds port numbers so the right program receives them, and rebuilds them in order at the other end. TCP adds reliability — handshake, acknowledgement, retransmission, flow control and congestion control. UDP is fast and connectionless |
| Internet | Adds the source and destination IP addresses, chooses the path, and forwards the packet router by router. Also handles fragmentation and TTL. Protocols: IP, ICMP, ARP, IGMP, and the routing protocols OSPF, RIP, BGP |
| Network Access | Puts the packet into a frame with MAC addresses and a CRC, controls access to the medium, and converts the frame into electrical, optical or radio signals. Protocols: Ethernet, Wi-Fi, PPP |

   - Data unit at each layer: Data -> Segment -> Packet -> Frame -> Bits.
   - Adding a header at each layer going down is encapsulation; removing it going up is decapsulation.

9. **TCP/IP protocol suite -এর বিভিন্ন স্তরের নাম লিখুন? HTTPs কী? এর ব্যবহারের প্রয়োজনীয়তা সংক্ষেপে বর্ণনা করুন?** *[41th BCS 2021 compact it 882 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

Layers of the TCP/IP protocol suite

| Layer | Function | Protocols |
|---|---|---|
| Application | Services to the user's program | HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SNMP, SSH |
| Transport | Segmentation, ports, reliability | TCP, UDP |
| Internet | IP addressing, routing | IP, ICMP, ARP, IGMP |
| Network Access | Framing, MAC addressing, transmission | Ethernet, Wi-Fi, PPP |

   What is HTTPS
   - HTTPS (HyperText Transfer Protocol Secure) is HTTP running inside a TLS-encrypted channel. It uses TCP port 443, while plain HTTP uses port 80.
   - The browser and server first complete a TLS handshake: the server presents a certificate signed by a trusted CA, the two sides agree a symmetric session key, and all HTTP messages after that are encrypted with it.

   Why HTTPS is necessary
   - Confidentiality – passwords, card numbers and personal data cannot be read by anyone tapping the line. With plain HTTP everything travels in clear text.
   - Integrity – the TLS message authentication code detects any alteration, so an attacker cannot silently modify a page or inject content.
   - Authentication – the certificate proves the site really is the bank it claims to be, defeating fake sites and man-in-the-middle attacks.
   - Trust and compliance – browsers mark plain HTTP as "Not secure", and standards such as PCI-DSS require encryption for payment data.
   - SEO and modern features – search engines rank HTTPS sites higher, and features like HTTP/2 and service workers require it.

10. **বর্তমানে Hybrid network model জনপ্রিয় একটি মডেল। এই মডেলের পাঁচটি Layer হচ্ছে, Application, Transport, Physical, Data link and Network Layer। এদের কাজ দেওয়া আছে বামপাশের কলামে, ডানপাশের কলামে কাজ অনুসারে Layer গুলোর নাম লিখুন।** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 975-976 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) The five layers of the hybrid model, matched to the work described.

| Work described | Layer |
|---|---|
| Transmits raw bits over the medium; defines cable, voltage, connector and data rate | `Physical` |
| Turns bits into frames, adds MAC addresses, detects errors with CRC, controls access to the medium (hop-to-hop delivery) | `Data Link` |
| Gives logical IP addresses and selects the best route from source network to destination network; fragmentation | `Network` |
| Splits the message into segments, adds port numbers, provides end-to-end reliability, flow control and error recovery | `Transport` |
| Provides services to the user's program — web, email, file transfer, name resolution; also formatting and session control | `Application` |

   The hybrid (five-layer) model
   ```
   5. Application   (OSI 7 + 6 + 5)   HTTP, FTP, SMTP, DNS
   4. Transport     (OSI 4)           TCP, UDP
   3. Network       (OSI 3)           IP, ICMP, ARP
   2. Data Link     (OSI 2)           Ethernet, Wi-Fi, PPP
   1. Physical      (OSI 1)           cable, fibre, radio
   ```
   - It is popular because it keeps the practical protocol stack of TCP/IP but separates Physical from Data Link, which matches how real equipment is built — a hub at Layer 1, a switch at Layer 2.

11. **TCP/IP মডেলের Layers সমূহের কাজ সংক্ষেপে লিখুন।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1042-1043 (ET: DPI)]*

Answer: (Answered in English, as required for IT topics.) Work of the TCP/IP model layers, in short.

| Layer | Work |
|---|---|
| Application | Provides network services to the user's program — browsing, email, file transfer, name lookup. It also does the formatting, encryption and session control that OSI splits into layers 6 and 5. Protocols: HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SNMP, Telnet, SSH |
| Transport | Splits the message into segments, adds port numbers so the right program gets the data, and reassembles in order at the far end. TCP adds the three-way handshake, acknowledgements, retransmission, flow control and congestion control; UDP just sends, with no guarantee |
| Internet | Adds the source and destination IP addresses, selects the route, forwards the packet router by router, handles fragmentation and TTL. Protocols: IP, ICMP, ARP, IGMP, plus routing protocols OSPF, RIP, BGP |
| Network Access | Builds the frame with MAC addresses and a CRC, controls access to the medium, and converts the frame into electrical, optical or radio signals. Protocols: Ethernet, Wi-Fi, PPP |

   - Data unit at each stage: Data -> Segment -> Packet -> Frame -> Bits.

12. **(খ) TCP/IP প্রোটোকল কী কাজ করে তা বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1098 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The TCP/IP protocol suite is what makes internet communication possible. Its work, layer by layer.

   What TCP does
   - Establishes a connection with the three-way handshake (SYN, SYN-ACK, ACK) before any data moves.
   - Numbers every byte with a sequence number, so the receiver can reassemble the data in the right order.
   - Acknowledges what arrives and retransmits anything that is lost or corrupted, which makes delivery reliable.
   - Provides flow control through the sliding window, so a fast sender cannot swamp a slow receiver.
   - Provides congestion control (slow start, congestion avoidance) so the network is not overloaded.
   - Uses port numbers to deliver data to the correct application process.

   What IP does
   - Gives every host a unique logical address and puts a source and destination address on every packet.
   - Routes the packet hop by hop; each router makes an independent forwarding decision using the longest prefix match.
   - Fragments a packet that is larger than the link MTU and reassembles it at the destination.
   - It is connectionless and best-effort — it does not guarantee delivery, order or freedom from duplication. That is exactly why TCP exists on top of it.

   Supporting protocols
   - ICMP reports errors and carries ping and traceroute; ARP maps an IP address to a MAC address; DNS turns a name into an IP address; DHCP hands out addresses automatically; UDP offers fast, connectionless transport for DNS, VoIP and streaming.

   - Together: the application hands data to TCP, TCP makes it reliable and adds ports, IP adds addresses and finds the path, and the link layer physically moves it. The result is that any two hosts on earth can exchange data.

### OSI vs TCP/IP Comparison (7)

1. **Differentiate between OSI Model and TCP/IP Model. Draw the diagram of 4 Layers of TCP/IP Model including the main function of each layer and related protocols. List some basic functions performed at MAC layer.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 530 (ET: MIST)]*

Answer:

(a) OSI model vs TCP/IP model

| Point | OSI model | TCP/IP model |
|---|---|---|
| Layers | 7 | 4 (sometimes shown as 5) |
| Developed by | ISO, 1984 | US DoD / DARPA, 1970s |
| Nature | Theoretical reference model | Practical, implemented model |
| Protocols | Defines no protocols of its own | Built around real protocols (TCP, IP, HTTP) |
| Approach | Model first, protocols later | Protocols first, model described later |
| Session and Presentation | Separate layers 5 and 6 | Merged into the Application layer |
| Physical and Data Link | Separate layers 1 and 2 | Merged into Network Access |
| Transport | Connection-oriented only | Both connection-oriented (TCP) and connectionless (UDP) |
| Usage | Teaching, design, troubleshooting | The actual internet |
| Reliability | Layer dependent | Handled mainly at the Transport layer |

   (b) Four-layer TCP/IP diagram with functions and protocols
   ```
   +--------------------------------------------------------------+
   | APPLICATION  - user services, formatting, session control     |
   |   HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SNMP, SSH    |
   +--------------------------------------------------------------+
   | TRANSPORT    - segmentation, ports, reliability, flow control |
   |   TCP (reliable)            UDP (fast, connectionless)        |
   +--------------------------------------------------------------+
   | INTERNET     - logical IP addressing, routing, fragmentation  |
   |   IPv4, IPv6, ICMP, IGMP, ARP, OSPF, RIP, BGP                 |
   +--------------------------------------------------------------+
   | NETWORK ACCESS - framing, MAC addressing, bit transmission    |
   |   Ethernet 802.3, Wi-Fi 802.11, PPP, Frame Relay              |
   +--------------------------------------------------------------+
   ```

   (c) Basic functions of the MAC sub-layer
   - Physical addressing – adds the 48-bit source and destination MAC addresses to each frame.
   - Framing – marks where a frame starts and ends, and adds the FCS field.
   - Media access control – decides who may transmit, using CSMA/CD on classic Ethernet and CSMA/CA on Wi-Fi, so collisions are avoided or handled.
   - Error detection – computes and checks the CRC in the FCS; a corrupted frame is discarded.
   - Frame filtering and forwarding – a switch reads the destination MAC and sends the frame only out of the correct port.
   - Collision handling – on shared media, detects a collision, sends a jam signal and applies binary exponential backoff.

2. **Difference between OSI model and TCP/IP model. Relation between Data, Segment, Packet and Bit in OSI model.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 510 (ET: MIST)]*

Answer:

(a) OSI vs TCP/IP

| Point | OSI | TCP/IP |
|---|---|---|
| Number of layers | 7 | 4 |
| Developed by | ISO (1984) | US DoD / DARPA (1970s) |
| Type | Theoretical reference | Practical, in use today |
| Protocol dependence | Protocol independent | Protocol specific |
| Design order | Model first, then protocols | Protocols first, then model |
| Session and Presentation | Separate layers | Merged into Application |
| Physical and Data Link | Separate layers | Merged into Network Access |
| Transport service | Connection-oriented only | TCP and UDP both |
| Use | Teaching and troubleshooting | The real internet |

   (b) Relation between Data, Segment, Packet and Frame/Bit
   - These are the PDU (Protocol Data Unit) names — the same information called by a different name at each layer as headers are added.

| OSI layer | PDU name | Header added |
|---|---|---|
| 7, 6, 5 Application / Presentation / Session | `Data` | Application data |
| 4 Transport | `Segment` (TCP) / Datagram (UDP) | Ports, sequence and ACK numbers |
| 3 Network | `Packet` | Source and destination IP |
| 2 Data Link | `Frame` | Source and destination MAC + FCS |
| 1 Physical | `Bit` | None, raw signal |

   ```
   Data                                  (Application)
   [TCP hdr | Data]                      = Segment
   [IP hdr | TCP hdr | Data]             = Packet
   [MAC | IP hdr | TCP hdr | Data | FCS] = Frame
   1010110100101101 ...                  = Bits
   ```
   - Adding headers on the way down is encapsulation; removing them on the way up is decapsulation. The user's data is unchanged throughout — only the wrapping differs.

3. **What is the difference between DOD and OSI model?** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 700 (ET: BUET)]*

Answer: The DOD model is another name for the TCP/IP model, since it was created by the US Department of Defense. The question is therefore the OSI vs TCP/IP comparison.

| Point | OSI model | DOD (TCP/IP) model |
|---|---|---|
| Layers | 7 | 4 |
| Created by | ISO, 1984 | US DoD / DARPA, 1970s |
| Nature | Theoretical reference model | Practical, working model |
| Protocols | Defines none of its own | Built from real protocols — TCP, IP, HTTP |
| Order of design | Model first, protocols later | Protocols first, model later |
| Session and Presentation | Separate layers 5 and 6 | Merged into Application |
| Physical and Data Link | Separate layers 1 and 2 | Merged into Network Access |
| Transport | Connection-oriented only | TCP (connection-oriented) and UDP (connectionless) |
| Flexibility | Strict layer boundaries | Layers are less rigidly separated |
| Usage today | Teaching, design, troubleshooting | Runs the actual internet |

   Layer mapping
   ```
   OSI                      DOD / TCP-IP
   7 Application    |
   6 Presentation   |-----> Application
   5 Session        |
   4 Transport      ------> Transport (Host-to-Host)
   3 Network        ------> Internet
   2 Data Link      |-----> Network Access
   1 Physical       |
   ```

4. **What is OSI and TCP/IP model and briefly explain?** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 870-872 (ET: N/A)]*

Answer:

   OSI model
   - A 7-layer theoretical reference model published by ISO in 1984: Application, Presentation, Session, Transport, Network, Data Link, Physical.
   - It defines what each layer must do, but not the protocols that do it. Its value is as a common language for design, teaching and troubleshooting.

   TCP/IP model
   - A 4-layer practical model built by the US DoD in the 1970s and running the internet today: Application, Transport, Internet, Network Access.
   - It was built around real protocols — TCP, UDP, IP — which existed before the model was written down.

   Layer mapping
   ```
   OSI                       TCP/IP
   7 Application    |
   6 Presentation   |------>  Application
   5 Session        |
   4 Transport      ------->  Transport
   3 Network        ------->  Internet
   2 Data Link      |------>  Network Access
   1 Physical       |
   ```

Brief comparison

| Point | OSI | TCP/IP |
|---|---|---|
| Layers | 7 | 4 |
| Nature | Theoretical | Practical |
| Protocols | None of its own | TCP, IP, HTTP, etc. |
| Design order | Model then protocols | Protocols then model |
| Transport service | Connection-oriented only | TCP and UDP |
| Use today | Reference and teaching | The actual internet |

   - Both use encapsulation: Data -> Segment -> Packet -> Frame -> Bits.

5. **(d) What do you mean by network protocol? Compare TCP/IP protocol suite and OSI reference model.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1028 (ET: N/A)]*

Answer:

   What is a network protocol
   - A protocol is an agreed set of rules that governs how two devices exchange data. Both sides must follow the same rules or communication fails.
   - Three key elements: syntax (the format and order of the fields), semantics (what each field means and what action to take) and timing (when to send and how fast).
   - Examples: HTTP for web pages, TCP for reliable transport, IP for addressing and routing, SMTP for mail, DNS for name resolution.
   - Protocols are stacked: each layer's protocol adds its own header and uses the service of the layer below.

Comparison of the TCP/IP suite and the OSI reference model

| Point | OSI reference model | TCP/IP protocol suite |
|---|---|---|
| Layers | 7 | 4 |
| Developed by | ISO, 1984 | US DoD / DARPA, 1970s |
| Nature | Theoretical reference model | Practical, implemented suite |
| Protocols | Defines none of its own | Defines TCP, UDP, IP, ICMP, HTTP and others |
| Design order | Model designed first, protocols later | Protocols existed first, model described later |
| Session and Presentation | Separate layers 5 and 6 | Merged into the Application layer |
| Physical and Data Link | Separate layers 1 and 2 | Merged into Network Access |
| Transport service | Connection-oriented only | Connection-oriented (TCP) and connectionless (UDP) |
| Layer independence | Strict, well-defined boundaries | Boundaries less rigid |
| Adoption | Never fully implemented | Runs the whole internet |

   - Common ground: both are layered, both use encapsulation, and both provide end-to-end communication. The OSI model is used to explain, the TCP/IP suite to build.

6. **How many layers are used in OSI and TCP/IP model? Draw the layer.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1152 (ET: KUET)]*

Answer: The OSI model has `7 layers` and the TCP/IP model has `4 layers`.

   Diagram with the mapping between them
   ```
   +-------------------+           +-------------------------+
   |  OSI MODEL (7)    |           |  TCP/IP MODEL (4)       |
   +-------------------+           +-------------------------+
   | 7  Application    |  \        |                         |
   +-------------------+   \       |                         |
   | 6  Presentation   |    +----->|  4  Application         |
   +-------------------+   /       |     HTTP, FTP, SMTP,    |
   | 5  Session        |  /        |     DNS, DHCP, SSH      |
   +-------------------+           +-------------------------+
   | 4  Transport      | -------->  |  3  Transport           |
   |                   |           |     TCP, UDP            |
   +-------------------+           +-------------------------+
   | 3  Network        | -------->  |  2  Internet            |
   |                   |           |     IP, ICMP, ARP       |
   +-------------------+           +-------------------------+
   | 2  Data Link      |  \        |  1  Network Access      |
   +-------------------+   +-----> |     Ethernet, Wi-Fi,    |
   | 1  Physical       |  /        |     PPP, cables         |
   +-------------------+           +-------------------------+
   ```

   - OSI layers 7, 6 and 5 become one Application layer in TCP/IP.
   - OSI layers 2 and 1 become one Network Access layer.
   - OSI Transport and Network map one-to-one onto TCP/IP Transport and Internet.
   - Some books show a 5-layer TCP/IP model by keeping Physical and Data Link separate.

7. **Explain: ISO, OSI and TCP/IP model with figure.** *[ICT Ministry Assistant Programmer 2017 compact it 1241-1242 (ET: N/A)]*

**Explain Functionality of OSI reference model.** *[BRiCM Assistant Maintenance Engineer; Date: 24 Feburary, 2025 Exam Taker: BRiCM; Exam Type: Written [bitbox it book 40]]*

Answer:

   ISO
   - ISO (International Organization for Standardization) is the worldwide standards body founded in 1947 and based in Geneva. It publishes standards across every industry.
   - In networking, ISO is the organisation that created the OSI model in 1984. A common exam point: ISO is the body, OSI is the model — they are not the same thing.

   OSI model — 7 layers
   ```
   +---------------------------------------------------+
   | 7  Application   - HTTP, FTP, SMTP, DNS   | Data   |
   +---------------------------------------------------+
   | 6  Presentation  - TLS, JPEG, ASCII       | Data   |
   +---------------------------------------------------+
   | 5  Session       - NetBIOS, RPC           | Data   |
   +---------------------------------------------------+
   | 4  Transport     - TCP, UDP               | Segment|
   +---------------------------------------------------+
   | 3  Network       - IP, ICMP, OSPF         | Packet |
   +---------------------------------------------------+
   | 2  Data Link     - Ethernet, PPP, ARP     | Frame  |
   +---------------------------------------------------+
   | 1  Physical      - cable, fibre, radio    | Bits   |
   +---------------------------------------------------+
   ```
   - It is a theoretical reference model: it says what each layer must do, not which protocol does it.

   TCP/IP model — 4 layers
   ```
   +---------------------------------------------------+
   |  Application    HTTP HTTPS FTP SMTP DNS DHCP SSH  |
   +---------------------------------------------------+
   |  Transport      TCP        |        UDP           |
   +---------------------------------------------------+
   |  Internet       IP  ICMP  ARP  IGMP  OSPF  BGP    |
   +---------------------------------------------------+
   |  Network Access Ethernet  Wi-Fi  PPP  Frame Relay |
   +---------------------------------------------------+
   ```
   - It is the practical model the internet runs on, built by the US DoD.

Mapping and comparison

| OSI | TCP/IP |
|---|---|
| Application + Presentation + Session | Application |
| Transport | Transport |
| Network | Internet |
| Data Link + Physical | Network Access |

| Point | OSI | TCP/IP |
|---|---|---|
| Layers | 7 | 4 |
| Made by | ISO | US DoD |
| Nature | Theoretical | Practical |
| Protocols | None defined | TCP, IP, HTTP defined |
| Design order | Model first | Protocols first |
| In use | Reference only | The whole internet |

### Off-topic / Misplaced Content (5)

1. **(b) Given following values:** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 70]]*
True Positive (TP) = 560 True Negative (TN) = 330 False Positive (FP) = 60 False Negative (FN) = 50 Calculate the following: (i) Accuracy (ii) Precision (iii) Recall (iv) F1 Score

Answer:
   Given:
   - $\text{TP} = 560$
   - $\text{TN} = 330$
   - $\text{FP} = 60$
   - $\text{FN} = 50$
   - $\text{Total} = \text{TP} + \text{TN} + \text{FP} + \text{FN} = 560 + 330 + 60 + 50 = 1000$

   (i) Accuracy:
   $$\text{Accuracy} = \frac{\text{TP} + \text{TN}}{\text{Total}} = \frac{560 + 330}{1000} = \frac{890}{1000} = 0.89 \text{ (or } 89\%\text{)}$$

   (ii) Precision:
   $$\text{Precision} = \frac{\text{TP}}{\text{TP} + \text{FP}} = \frac{560}{560 + 60} = \frac{560}{620} \approx 0.9032 \text{ (or } 90.32\%\text{)}$$

   (iii) Recall (Sensitivity):
   $$\text{Recall} = \frac{\text{TP}}{\text{TP} + \text{FN}} = \frac{560}{560 + 50} = \frac{560}{610} \approx 0.9180 \text{ (or } 91.80\%\text{)}$$

   (iv) F1 Score:
   $$\text{F1 Score} = 2 \times \frac{\text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}} = \frac{2 \times \text{TP}}{2\text{TP} + \text{FP} + \text{FN}} = \frac{2 \times 560}{1120 + 60 + 50} = \frac{1120}{1230} \approx 0.9106 \text{ (or } 91.06\%\text{)}$$

2. **Write a Java class named BankAccount having the following: Private fields: account_name, account_number, balance (encapsulation), Methods: deposit(), withdraw(), display(). Show code with access control and method implementation.** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 226-228]]*

Answer:

   ```java
   public class BankAccount {
       // Private fields demonstrating encapsulation
       private String account_name;
       private String account_number;
       private double balance;

       // Parameterized Constructor
       public BankAccount(String account_name, String account_number, double initial_balance) {
           this.account_name = account_name;
           this.account_number = account_number;
           if (initial_balance >= 0) {
               this.balance = initial_balance;
           } else {
               this.balance = 0.0;
           }
       }

       // Method to deposit money
       public void deposit(double amount) {
           if (amount > 0) {
               this.balance += amount;
               System.out.println("Successfully deposited: BDT " + amount);
           } else {
               System.out.println("Invalid deposit amount.");
           }
       }

       // Method to withdraw money
       public void withdraw(double amount) {
           if (amount > 0 && amount <= this.balance) {
               this.balance -= amount;
               System.out.println("Successfully withdrawn: BDT " + amount);
           } else {
               System.out.println("Insufficient funds or invalid withdrawal amount.");
           }
       }

       // Method to display account details
       public void display() {
           System.out.println("Account Name   : " + this.account_name);
           System.out.println("Account Number : " + this.account_number);
           System.out.println("Current Balance: BDT " + this.balance);
       }
   }
   ```

3. **Add suitable prepositions (২টি বাক্য দেওয়া হয়).** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 238]]*

Answer:
   - 1. He is proficient in computer programming.
   - 2. She has been suffering from fever since Monday.
   - (Additional standard exam forms: He died of malaria; He is senior to me).

4. **Given a positive integer N, return the \text{N}^\text{th} row of Pascal's triangle. (Pascal's triangle is a triangular array of the binomial coefficients formed by summing up the elements or previous row.** *[ICB - Standard Aptitude Test (SAT) Post: Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Time: 1.00 Hours [bitbox it book 324]]*

Answer:
   Each element $C(N, k)$ in the $N$-th row (0-indexed) can be calculated iteratively in $O(N)$ time using the relation:
   $$C(N, k) = C(N, k-1) \times \frac{N - k + 1}{k}$$

   ```python
   def get_pascal_row(n):
       # n is 1-indexed row number
       row = [1]
       for k in range(1, n):
           val = row[-1] * (n - k) // k
           row.append(val)
       return row

   # Example for N = 5: returns [1, 4, 6, 4, 1]
   ```

5. **Preposition:** *[National Skills Development Authority – NSDA Post: Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:90 GK:60, T:30 [bitbox it book 376]]*

Answer:
   A preposition is a word placed before a noun or pronoun to indicate relation, direction, time, place, or location. Common exam rules and correct prepositions:
   - 1. Appropriate Prepositions:
     - Abide by (rules)
     - Agree with (a person) / Agree to (a proposal)
     - Congratulate on (success)
     - Prevent from (doing something)
   - 2. Time & Place:
     - In (months/years/large cities): in 2024, in Dhaka
     - On (days/dates): on Sunday, on 26th March
     - At (specific clock time/small location): at 10:00 AM, at Dhanmondi

### Networking Protocols & PDU Concepts (4)

1. **Fill up the following protocol table by work at which layer?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 452 (ET: BUET)]*

| Protocol Name | Layer |
|---|---|
| Carrier-Sense Multiple Access (CSMA) |  |
| Open Shortest Path First (OSPF) |  |
| Transmission Control Protocol (TCP) |  |
| Routing Information Protocol (RIP) |  |
| User datagram protocol (UDP) |  |

   Answer: Completed protocol table.

| Protocol Name | Layer |
|---|---|
| Carrier-Sense Multiple Access (CSMA) | Data Link layer (Layer 2), MAC sub-layer |
| Open Shortest Path First (OSPF) | Network layer (Layer 3) |
| Transmission Control Protocol (TCP) | Transport layer (Layer 4) |
| Routing Information Protocol (RIP) | Network layer (Layer 3) |
| User Datagram Protocol (UDP) | Transport layer (Layer 4) |

   Reasons
   - CSMA is a media-access method — it decides who may transmit on a shared medium — so it belongs to the MAC sub-layer of the Data Link layer. Variants: CSMA/CD on wired Ethernet, CSMA/CA on Wi-Fi.
   - OSPF is a link-state routing protocol that builds the IP routing table, so it is a Network layer function. It runs directly over IP as protocol number 89.
   - TCP provides end-to-end reliable delivery with ports, sequence numbers and acknowledgements — Transport layer.
   - RIP is a distance-vector routing protocol, also a Network layer function. Note that RIP messages are carried inside UDP port 520, but the job it performs is routing.
   - UDP provides connectionless transport with ports and a checksum — Transport layer.

2. **What is PDU?** *[BARC Data Entry Officer 10.09.2022 compact it 702 (ET: N/A)]*

Answer: PDU stands for `Protocol Data Unit` — the name given to a unit of data at a particular layer of the network model.

   - At each layer the data carries a different header, so it is given a different name.

| OSI layer | PDU name | What is added |
|---|---|---|
| 7, 6, 5 | Data (or Message) | Application information |
| 4 Transport | Segment (TCP) / Datagram (UDP) | Ports, sequence and acknowledgement numbers |
| 3 Network | Packet | Source and destination IP addresses |
| 2 Data Link | Frame | Source and destination MAC addresses + FCS |
| 1 Physical | Bit | Nothing — raw electrical, optical or radio signal |

   Structure of a PDU
   - A PDU generally has three parts: the header (control information written by that layer), the payload (the PDU handed down from the layer above, called the SDU or Service Data Unit), and sometimes a trailer, such as the Ethernet FCS.
   - Memory aid: Data, Segment, Packet, Frame, Bits.

3. **Which layer data packet receive port from sender to destination? (a) Data link layer (b) Network layer (c) Transport layer (d) None** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*

Answer: The correct option is `(c) Transport layer`.

   - Port numbers live in the TCP and UDP headers, which are added at the Transport layer. A port identifies which application process on the destination host should receive the data — HTTP 80, HTTPS 443, SSH 22, DNS 53.
   - Without a port, the receiving machine would know which host the data is for (from the IP address) but not which program.

Why the others are wrong

| Option | Uses which address |
|---|---|
| Data Link layer | MAC (physical) address — no ports |
| Network layer | IP (logical) address — no ports |
| Transport layer | `Port number` — correct |

   - Complete addressing chain: MAC address finds the machine on the local link, IP address finds the host across networks, port number finds the process inside that host, and the combination of IP and port is called a socket.

4. **Give answer of the following question:** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1161 (ET: BUET)]*
   a) IP address converted into physical address \_\_\_\_\_\_\_\_?
   b) Name are converted into domain name \_\_\_\_\_\_\_\_?
   c) Mail is transferred between various devices using \_\_\_\_\_\_\_\_ protocol.
   d) Data link layer responsible for convert IP address into \_\_\_\_\_\_\_\_?
   e) HTTP service provides using which protocol \_\_\_\_\_\_\_\_?

   Answer:

| # | Blank | Answer |
|---|---|---|
| a | IP address converted into physical address | `ARP` (Address Resolution Protocol) |
| b | Names are converted into domain name / IP address | `DNS` (Domain Name System) |
| c | Mail is transferred between devices using | `SMTP` (Simple Mail Transfer Protocol) |
| d | Data link layer converts IP address into | `MAC address` (physical address), through ARP |
| e | HTTP service is provided using which protocol | `TCP` (port 80; HTTPS uses TCP port 443) |

   Short notes
   - ARP broadcasts "who has this IP?" on the LAN and caches the MAC address that replies. RARP does the reverse and is now replaced by DHCP.
   - DNS resolves a hostname such as www.google.com into an IP address, using UDP port 53 for queries and TCP port 53 for zone transfers.
   - SMTP (port 25, or 587 with TLS) pushes mail from client to server and between servers. POP3 (110) and IMAP (143) are used to retrieve mail.
   - The Data Link layer works with MAC addresses only; ARP supplies the mapping so the frame can be addressed.
   - HTTP is an application-layer protocol that runs over TCP, because a web page must arrive complete and in order.

## Networking Fundamentals & Terminology (32)

1. **Define Computer Network. Describe different types of Computer Networks.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*

Answer: A computer network is a collection of two or more autonomous computing devices connected by a transmission medium and following common protocols, so that they can exchange data and share resources.

   - Devices are called `nodes`; a connection between two nodes is a `link`.
   - Purpose: resource sharing, communication, reliability, cost saving, central management.

Types by geographical area

| Type | Area | Speed | Example |
|---|---|---|---|
| PAN | 1–10 m | Kbps–few Mbps | Phone with Bluetooth earbuds |
| LAN | One building, 1–2 km | 100 Mbps–10 Gbps | Office or lab network |
| CAN | Nearby buildings, 1–5 km | 1–10 Gbps | University campus |
| MAN | One city, 5–50 km | 10 Mbps–several Gbps | City-wide ISP, bank branches in Dhaka |
| WAN | Country or world, 50 km+ | 1.5 Mbps–100 Gbps+ | The Internet |

   Other classifications
   - By architecture: `peer-to-peer` (all equal, small networks) and `client–server` (central servers, secure and scalable).
   - By technology: `broadcast` (shared channel) and `point-to-point` (separate links, needs routing).
   - Special types: `WLAN`, `SAN`, `VPN`, and Internet / Intranet / Extranet.

2. **(ক) IP address এবং MAC Address- এর মাঝে তুলনা করুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

Answer: (Answered in English, as required for IT topics.)

| Point | MAC Address | IP Address |
|---|---|---|
| Full form | Media Access Control | Internet Protocol |
| Type | Physical / hardware address | Logical address |
| OSI layer | 2 — Data Link | 3 — Network |
| Size | 48 bits | 32 bits (IPv4), 128 bits (IPv6) |
| Format | `4C:23:10:4A:1A:2A` | `192.168.10.5` |
| Assigned by | NIC manufacturer | Administrator, DHCP or ISP |
| Scope | One local network | Global, whole internet |
| Changes | Permanent | Changes with the network |
| Delivery | Hop-to-hop | End-to-end |
| Resolved by | `ARP` | `RARP` / DHCP |
| Used by | Switch | Router |

   - They work together: the IP header keeps the same source and destination all the way, while the MAC address is rewritten at every router for the next hop only.

3. **(ক) সংজ্ঞা লিখুন: (i) Propagation delay, (ii) Transmission delay.** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

Answer: (Answered in English, as required for IT topics.)

   (i) Propagation delay — the time one bit takes to travel through the medium from sender to receiver.

   $$T_p = \frac{\text{Distance }(d)}{\text{Propagation speed }(s)}$$

   - Depends only on distance and medium (about 2 × 10⁸ m/s in copper and fibre). Independent of packet size and bandwidth.

   (ii) Transmission delay — the time the sender needs to push all bits of a packet onto the link.

   $$T_t = \frac{\text{Packet length }(L)}{\text{Bandwidth }(B)}$$

   - Depends only on packet size and bandwidth. Independent of distance.
   - Example: a 1000-byte packet on a 10 Mbps, 100 km link → T_t = 8000/10⁷ = 0.8 ms, T_p = 10⁵/(2×10⁸) = 0.5 ms.
   - Total delay = T_t + T_p + queueing delay + processing delay.

4. **Write short note: Network, Protocol, link, gateway, Node.** *[BREB Assistant Programmer 18.02.2023 compact it 470 (ET: N/A)]*

Answer:

   - `Network` — two or more devices joined by a medium so they can exchange data and share resources. Classified by size as PAN, LAN, MAN, WAN.
   - `Protocol` — the agreed rules of communication. Three elements: syntax (format), semantics (meaning) and timing. Examples: HTTP, TCP, IP, SMTP.
   - `Link` — the physical or logical path directly joining two adjacent nodes. Guided (UTP, coaxial, fibre) or unguided (radio, microwave); point-to-point or multipoint.
   - `Gateway` — a node joining two networks that use `different` protocols, translating between them. Can work at any OSI layer. Each host's `default gateway` is the router used for all outside traffic.
   - `Node` — any device on the network having an address and able to send, receive or forward data. End nodes: PC, printer, server. Intermediate nodes: switch, router, gateway.

5. **(b) Define following terms: (i) Bandwidth (ii) Latency (iii) MAC Address (iv) IP address** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 491 (ET: N/A)]*

Answer:

   - `Bandwidth` — the maximum data-carrying capacity of a link, in bps, Kbps, Mbps, Gbps (in signal terms, the width of the frequency band in Hz). It is only the ceiling; the data actually delivered is `throughput`.
   - `Latency` — the total time a message takes to reach the destination = propagation + transmission + queueing + processing delay. RTT is the two-way value shown by `ping`. Its variation is called `jitter`.
   - `MAC address` — the 48-bit physical address burned into the NIC by its manufacturer, written as six hex pairs (`00:1A:2B:3C:4D:5E`). Works at Layer 2; used by switches.
   - `IP address` — the logical Layer 3 address of an interface: 32 bits in IPv4 (`192.168.1.1`), 128 bits in IPv6. Split into network and host parts by the subnet mask; used by routers.

6. **Define networking and Internetworking. What are the different types of network? Explain in details.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 672 (ET: N/A)]*

Answer:

   - `Networking` — connecting computing devices with media, devices and protocols so that they can share data and resources, plus the design and management of that single network.
   - `Internetworking` — joining two or more `separate` networks, possibly of different technologies, into one working system. It is done by `routers` (and gateways when protocols differ) and needs a common network-layer protocol, which is `IP`. The Internet is its biggest example.
   - Three kinds of internetwork: `Internet` (public, global), `Intranet` (private, one organisation) and `Extranet` (intranet opened to selected outsiders).

Types of network

| Type | Area | Ownership | Key points |
|---|---|---|---|
| PAN | 1–10 m | The individual | Bluetooth, NFC, infrared; personal devices only |
| LAN | Up to 1–2 km | The organisation | Ethernet or Wi-Fi, switches, private IPs; highest speed, lowest delay and error |
| CAN | 1–5 km | The institution | Joins several building LANs with a fibre backbone |
| MAN | 5–50 km | Usually an ISP | Fibre ring, Metro Ethernet, microwave; joins LANs across a city |
| WAN | 50 km+ | Links leased from carriers | MPLS, leased lines, satellite; higher delay and cost, routers everywhere |

   - Special-purpose: `WLAN` (802.11 radio), `SAN` (servers to storage), `VPN` (encrypted tunnel over the internet), `EPN` (all offices of one company).

7. **Write short note: (i) web server (ii) ISP (iii) Router (iv) Search Engine** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 680 (ET: N/A)]*

Answer:

   - `Web server` — software and machine that stores website files and serves them to browsers over HTTP (port 80) or HTTPS (port 443). It answers a request such as `GET /index.html` with a status code and the content, and passes dynamic requests to PHP, Node.js or Java. Examples: Apache, Nginx, IIS.
   - `ISP` (Internet Service Provider) — the company that sells internet connectivity along with an IP address, DNS and a route to the world. It provides the last-mile link (fibre, DSL, cable, mobile, leased line). Tiers: Tier 1 (global backbone), Tier 2 (regional), Tier 3 (local retail).
   - `Router` — a Layer 3 device that connects different networks and forwards packets using the destination IP address and a routing table (static, RIP, OSPF, BGP). It blocks broadcasts and usually also does NAT, DHCP and firewalling.
   - `Search engine` — a service that indexes web pages and returns ranked results for a query. It works in three stages: `crawling`, `indexing` and `ranking` (relevance, link popularity, freshness). Examples: Google, Bing, DuckDuckGo.

8. **What is Interface protocol?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*

Answer: An interface protocol is the set of rules and data formats agreed at an `interface` — the boundary between two adjacent layers, systems or devices — that defines exactly how they exchange data across that boundary.

   - A `protocol` is horizontal: rules between the `same` layer on two different machines.
   - An `interface` is vertical: rules between `adjacent` layers on the `same` machine. This is why one layer can be changed without disturbing the others.
   - It specifies the data format, the service primitives (`CONNECT`, `SEND`, `RECEIVE`, `DISCONNECT`), error reporting and flow control at that boundary.
   - Examples: the `socket` API between an application and TCP, `NDIS` between the OS stack and a NIC driver, `OpenFlow` between an SDN controller and a switch. In hardware, USB, SATA and RS-232 follow the same idea.

9. **(ক) সংজ্ঞা লিখুন: WWW, URL, HTTP, IP Address, Router.** *[Software Assistant Programmer 13.10.2022 compact it 708 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

   - `WWW` (World Wide Web) — the worldwide collection of linked documents stored on web servers and read with a browser, invented by Tim Berners-Lee at CERN in 1989. It stands on HTML, URL and HTTP. It is a service running `on` the internet, not the internet itself.
   - `URL` (Uniform Resource Locator) — the complete address of a web resource. In `https://www.example.com:443/docs/index.html?id=5#top`: `https` = scheme, `www.example.com` = host, `443` = port, `/docs/index.html` = path, `?id=5` = query, `#top` = fragment.
   - `HTTP` (HyperText Transfer Protocol) — the application-layer, request–response and `stateless` protocol used to transfer web pages, over TCP port 80 (HTTPS uses TLS on 443). Methods: GET, POST, PUT, DELETE. Status codes: 2xx success, 3xx redirect, 4xx client error, 5xx server error.
   - `IP address` — the logical Layer 3 address used to route packets: 32 bits in IPv4, 128 bits in IPv6, split into network and host parts by the subnet mask.
   - `Router` — a Layer 3 device joining different networks, forwarding packets by destination IP using a routing table, blocking broadcasts and often doing NAT and DHCP.

10. **What is computer network?** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*

Answer: A computer network is a group of two or more computing devices connected by a transmission medium and following common protocols, so that they can exchange data and share resources.

   - Needs four things: at least two nodes, a medium (UTP, fibre, radio), protocols (TCP/IP) and an addressing scheme (IP and MAC).
   - Shares files, databases, printers, storage and the internet connection.
   - Benefits: resource sharing, fast communication, reliability, lower cost, central administration and backup.
   - Classified by size as PAN, LAN, MAN, WAN; by architecture as peer-to-peer or client–server.
   - Judged on three criteria: performance, reliability and security.

11. **What is SDN?** *[IDRA Assistant Network Administrator 2022 compact it 727 (ET: N/A)]*

Answer: SDN (Software Defined Networking) is a network architecture in which the `control plane` is removed from individual switches and routers and placed in a central software `controller`, leaving the devices only to forward packets.

   - `Control plane` — decides how traffic should flow. In SDN it sits in the controller.
   - `Data plane` — actually forwards packets, using the flow rules the controller installs.
   - In a traditional network every device has its own brain and must be configured one by one; in SDN there is one brain for the whole network.

   Three layers
   - `Application layer` — network programs stating the policy (routing, load balancing, firewall, QoS).
   - `Control layer` — the SDN controller, holding a global view of the topology. Examples: OpenDaylight, ONOS, Ryu.
   - `Infrastructure layer` — plain switches with flow tables.
   - `Northbound API` (REST) joins applications to the controller; `Southbound API` (`OpenFlow`) joins the controller to the switches.

   - Advantages: central control, programmable and automated, cheap commodity hardware, dynamic re-routing, no vendor lock-in.
   - Disadvantages: the controller is a single point of failure and a security target, can become a bottleneck, and migration is complex.

12. **How to works networks?** *[IDRA Assistant Network Administrator 2022 compact it 727 (ET: N/A)]*

Answer: A network works by breaking data into `packets`, addressing each packet, and letting switches and routers carry them hop by hop to the destination, where they are reassembled — all controlled by a layered protocol stack.

   - Step 1 — the data is cut into small numbered segments. This is `packet switching`, which lets many conversations share one link.
   - Step 2 — headers are added going down the stack (`encapsulation`): transport adds port numbers → segment; network adds IP addresses → packet; data link adds MAC addresses and a CRC → frame; physical converts it to signals.
   - Step 3 — `DNS` converts the name to an IP address, and `ARP` finds the MAC address of the next hop (the destination, or the default gateway).
   - Step 4 — a `switch` forwards the frame by MAC to the correct port; a `router` reads the destination IP, looks up its routing table, decrements TTL and builds a new frame for the next hop. IP addresses never change; MAC addresses are rewritten at every hop.
   - Step 5 — the receiver removes the headers (`decapsulation`), the port number delivers the data to the right application, and TCP reorders the segments and requests any that were lost.

   ```
   Sender app -> segment -> packet -> frame -> bits
                    switch -> router -> router
   Receiver app <- segment <- packet <- frame <- bits
   ```

13. **(খ) Address গুলির সংক্ষিপ্ত বর্ণনা দিন। (i) Port Number (ii) IP অ্যাড্রেস (iii) MAC অ্যাড্রেস।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 775 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

   - `Port number` — a 16-bit number (0–65535) identifying the particular application inside a host. Ranges: `0–1023` well-known (FTP 21, SSH 22, SMTP 25, DNS 53, HTTP 80, HTTPS 443), `1024–49151` registered (MySQL 3306, RDP 3389), `49152–65535` dynamic. IP + port together is a `socket`, e.g. `192.168.1.5:443`.
   - `IP address` — the logical Layer 3 address used to route packets: 32 bits in IPv4, 128 bits in IPv6, split into network and host parts by the subnet mask. May be public or private, static or DHCP-assigned. Gives `end-to-end` delivery.
   - `MAC address` — the 48-bit physical address burned into the NIC, written as six hex pairs. First 3 bytes = OUI (vendor), last 3 bytes = card serial. Flat and unroutable; gives `hop-to-hop` delivery. `FF:FF:FF:FF:FF:FF` is broadcast.

| Address | Size | Layer | Identifies |
|---|---|---|---|
| MAC address | 48 bits | 2 — Data Link | The network card |
| IP address | 32 / 128 bits | 3 — Network | The host or interface |
| Port number | 16 bits | 4 — Transport | The process on the host |

14. **(i) নিচের MAC Address গুলো কোন ধরনের বের করুন। (a) 4C:23:10:4A:1A:2A (b) 45:24:56:2B:24:12 (c) FF:FF:FF:FF:FF:FF** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 788 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The type is decided by the least significant bit of the `first octet`, called the `I/G bit` — `0` = individual (unicast), `1` = group (multicast or broadcast).

| MAC address | First octet in binary | I/G bit | Type |
|---|---|---|---|
| `4C:23:10:4A:1A:2A` | `4C` = 0100 1100 | 0 | `Unicast` |
| `45:24:56:2B:24:12` | `45` = 0100 0101 | 1 | `Multicast` |
| `FF:FF:FF:FF:FF:FF` | `FF` = 1111 1111 | all bits 1 | `Broadcast` |

   - (a) I/G bit 0 → one single NIC. The next bit (`U/L bit`) is also 0, so it is universally administered — a genuine vendor-burned, globally unique address.
   - (b) I/G bit 1 → a group of interested receivers, not one card.
   - (c) All 48 bits are 1 → delivered to `every` device in the broadcast domain; used by ARP requests and DHCP Discover.
   - Note: IPv4 multicast MACs always begin with `01:00:5E`, IPv6 with `33:33`.

15. **If you have a company of two branch in the same city and they are connected. Which connection is used between then? (a) LAN (b) MAN (c) WAN (d) NONE** *[BCC Assistant Programmer 12.02.2021 compact it 811 (ET: BUET)]*

Answer: `(b) MAN` — Metropolitan Area Network.

   - A MAN spans a city or large town (about 5–50 km) and joins several LANs inside that city. Two branches in the `same city` is exactly this case.
   - Each branch has its own LAN internally; the link across the city between them is the MAN. It is normally a fibre ring, Metro Ethernet or microwave link rented from an ISP.
   - Why not the others: a `LAN` cannot exceed one building or small campus (1–2 km); a `WAN` is for distances above about 50 km, i.e. between cities or countries.

16. **Short Question: a) What are the protocol for connectionless and connection oriented? b) Why UTP cable are twisted? c) What are the main requirement of optical fiber splicing? d) Why use subnet mask? e) What the major difference between multicast and broadcast?** *[BPDB Assistant Engineer (CSE) 2021 compact it 816 (ET: BUET)]*

Answer:

   (a) Protocols
   - `Connection-oriented` — connection set up first, delivery ordered and acknowledged: `TCP` (three-way handshake), also SCTP, ATM, Frame Relay, X.25.
   - `Connectionless` — each datagram sent independently, no setup, no guarantee: `UDP`, also IP, ICMP, ARP, IGMP, and the applications on UDP — DNS, DHCP, TFTP, VoIP, streaming.

   (b) Why UTP pairs are twisted
   - External noise induces the `same` voltage on both wires (common mode), and the receiver reads only the difference between them, so the noise cancels out.
   - Twisting reverses the magnetic field every half twist, so radiation and `crosstalk` between neighbouring pairs cancel along the cable.
   - Each pair is given a different twist rate so adjacent pairs never couple consistently. More twists per inch allows a higher frequency — Cat 5e 100 MHz, Cat 6 250 MHz.

   (c) Main requirements of optical fibre splicing
   - Clean, correctly stripped ends, wiped with lint-free tissue and isopropyl alcohol.
   - A good `cleave` — flat end face perpendicular to the axis (within about 0.5°), with no chips.
   - Precise `core alignment`, done automatically under a camera in a modern splicer.
   - `Matched fibres` — same type, core diameter and refractive index profile.
   - Correct arc current and duration, clean electrodes.
   - Heat-shrink protection sleeve and testing with an OTDR. A good fusion splice loses under `0.1 dB`; a mechanical splice 0.2–0.5 dB.

   (d) Why a subnet mask is used
   - To separate the `network portion` from the `host portion` of an IP address.
   - To let a host decide whether a destination is local (deliver by ARP) or remote (send to the default gateway).
   - To divide one network into `subnets` for departments or branches, which shrinks the broadcast domain and improves performance.
   - To save addresses using VLSM, and to improve security since inter-subnet traffic must pass a router where ACLs apply.

   (e) Multicast vs broadcast

| Point | Broadcast | Multicast |
|---|---|---|
| Sent to | Every device in the segment | Only devices that joined the group |
| Mapping | One-to-all | One-to-many |
| Address | `255.255.255.255`, MAC `FF:FF:FF:FF:FF:FF` | `224.0.0.0–239.255.255.255`, MAC `01:00:5E…` |
| Membership | None needed | `IGMP` (MLD in IPv6) |
| Crosses a router | No | Yes, with PIM |
| Bandwidth | Wasteful | Efficient — one copy per link |
| Example | ARP request, DHCP Discover | IPTV, live streaming, OSPF updates |

   - In one line: broadcast disturbs everybody, multicast reaches only those who asked. IPv6 has removed broadcast entirely.

17. **Name of the Following figure:** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 880 (ET: BUET)]*
   Broadcast
   Unicast
   Multicast

Answer: The figures show the three transmission modes — `Unicast`, `Broadcast` and `Multicast`.

   ```
   Unicast (1-to-1)      Broadcast (1-to-all)     Multicast (1-to-many)
                              ,-> (A)                  ,-> (A) joined
   [S] -----> (B)         [S] +-> (B)              [S] |   (B) not joined
       (A) (C) (D)            +-> (C)                  `-> (C) joined
                              `-> (D)                      (D) not joined
   ```

| Mode | Mapping | Receivers | IPv4 address | MAC address |
|---|---|---|---|---|
| Unicast | One-to-one | Exactly one host | Any host address | The receiver's own MAC |
| Broadcast | One-to-all | Every host in the segment | `255.255.255.255` | `FF:FF:FF:FF:FF:FF` |
| Multicast | One-to-many | Only group members | `224.0.0.0–239.255.255.255` | `01:00:5E:xx:xx:xx` |

   - Unicast is used by almost all normal traffic (web, email, file transfer). Broadcast is used by ARP and DHCP, and is blocked by routers. Multicast needs `IGMP` membership and is used for IPTV and live streaming.
   - A fourth mode, `anycast` (one-to-nearest), is used by root DNS servers and CDNs.

18. **(i) Computer network কী? বিভিন্ন প্রকার Computer network সম্পর্কে আলোচনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 955-956 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) A computer network is a set of two or more computing devices joined by a transmission medium and running common protocols, so that they can exchange data and share resources.

| Type | Area | Speed | Medium | Example |
|---|---|---|---|---|
| PAN | 1–10 m | Kbps–few Mbps | Bluetooth, NFC, infrared | Phone with earbuds |
| LAN | 1–2 km | 100 Mbps–10 Gbps | UTP, fibre, Wi-Fi | Office network |
| CAN | 1–5 km | 1–10 Gbps | Fibre backbone | University campus |
| MAN | 5–50 km | 10 Mbps–several Gbps | Fibre ring, microwave | City-wide ISP |
| WAN | 50 km+ | 1.5 Mbps–100 Gbps+ | Leased line, MPLS, satellite | The Internet |

   Other classifications
   - By relationship: `peer-to-peer` (all machines equal, cheap, practical below about 10 nodes) and `client–server` (dedicated servers, central security and backup, scalable).
   - By technology: `broadcast` (one shared channel) and `point-to-point` (separate links, needs routing).
   - By access: `Internet` (public), `Intranet` (private, staff only), `Extranet` (opened to selected partners), `VPN` (encrypted tunnel over the internet).
   - Special-purpose: `WLAN`, `SAN`, `EPN`, `HAN`.

19. **What is difference between MAC Address and IP Address?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1018-1019 (ET: N/A)]*

Answer:

| Point | MAC Address | IP Address |
|---|---|---|
| Nature | Physical / hardware address | Logical / software address |
| OSI layer | 2 — Data Link | 3 — Network |
| Size | 48 bits | 32 bits (IPv4), 128 bits (IPv6) |
| Notation | Hex, `00:1A:2B:3C:4D:5E` | Dotted decimal, `192.168.1.1` |
| Assigned by | NIC manufacturer | Administrator, DHCP or ISP |
| Permanence | Permanent, burned in | Changes with the network |
| Scope | Local network only | Global |
| Structure | Flat — OUI + serial | Hierarchical — network + host |
| Delivery | Hop-to-hop | End-to-end |
| Changed at each hop | Yes | No |
| Resolved by | `ARP` | `RARP` / DHCP |
| Used for forwarding by | Switch, bridge | Router |

   Why both are needed
   - IP alone is not enough, because actual delivery on the wire happens between two adjacent interfaces and needs a physical address.
   - MAC alone is not enough, because MAC addresses are flat — a router would need an entry for every card in the world. IP's network/host split lets one entry cover a whole network.
   - `ARP` is the bridge between the two.

20. **(b) List the factors that affect the performance of a network.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1027 (ET: N/A)]*

Answer: Performance is measured by `bandwidth`, `throughput`, `latency`, `jitter` and `packet loss`. The factors affecting them are:

   - `Bandwidth of the links` — the slowest link on the path (the bottleneck) sets the ceiling for the whole path.
   - `Latency` and its four parts — propagation delay (distance), transmission delay (packet size ÷ bandwidth), queueing delay (buffer waiting) and processing delay (header inspection, NAT, encryption).
   - `Traffic load and congestion` — as offered traffic nears capacity, queues build, buffers overflow and TCP retransmissions add still more traffic.
   - `Number of users and devices` — each extra user takes a share of the same capacity; on a shared medium more devices also mean more collisions.
   - `Transmission medium` — fibre gives the highest bandwidth and lowest error; UTP is limited to 100 m; wireless suffers interference, obstacles and shared airtime.
   - `Hardware capacity` — router and switch CPU, memory, buffer size, backplane throughput, NIC speed, hardware vs software forwarding.
   - `Network design` — too many hops, poor routing, no redundancy, one oversized flat broadcast domain, badly placed servers.
   - `Errors and packet loss` — EMI, crosstalk, bad connectors, attenuation; every corrupted frame must be retransmitted.
   - `Protocol overhead` — header size, window size, TCP slow start, small packets, wrong MTU causing fragmentation.
   - `Broadcast traffic` — a large broadcast domain wastes bandwidth and CPU; a broadcast storm can stop the segment.
   - `Server and application behaviour` — a slow server or unindexed query can look like a network fault.
   - `Security overhead and attacks` — firewalls, IPS, VPN and TLS add delay; DoS and ARP flooding destroy performance.
   - `Configuration faults` — duplex or speed mismatch, wrong MTU, no QoS, DNS problems, old firmware.
   - `Environment` — heat, power fluctuation, cable runs beyond the standard limit, poor termination.

21. **(a) Write a brief history of the internet. How to access to the internet?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1028-1029 (ET: N/A)]*

Answer:

   (a) Brief history of the internet

| Year | Event |
|---|---|
| 1957 | USSR launches Sputnik; USA creates `ARPA` |
| 1961–64 | Kleinrock publishes `packet switching` theory; Baran proposes a survivable distributed network |
| 1969 | `ARPANET` goes live with 4 nodes — UCLA, SRI, UC Santa Barbara, Utah |
| 1971 | Ray Tomlinson writes the first `email` program and chooses the `@` sign |
| 1973–74 | Cerf and Kahn design `TCP/IP`; the word "internet" appears |
| 1983 | 1 January — ARPANET switches fully to TCP/IP, the `birthday of the internet`. `DNS` introduced |
| 1986 | `NSFNET` backbone opens the network to universities |
| 1989–90 | `Tim Berners-Lee` at CERN invents the `WWW` — HTML, HTTP, URL, first browser and server |
| 1993 | The `Mosaic` graphical browser makes web use explode |
| 1995 | Full commercialisation as NSFNET retires; Amazon and eBay launch |
| 1998 | Google founded; `IPv6` standardised |
| 2000s | Broadband replaces dial-up; Wi-Fi spreads; Facebook, YouTube begin social media |
| 2007+ | Smartphones make mobile internet dominant — 3G, 4G LTE, 5G |
| 2011 | IANA exhausts the free IPv4 pool, pushing IPv6 |

   - Bangladesh: email connectivity in 1993, full IP connection in `1996`, first submarine cable `SEA-ME-WE 4` at Cox's Bazar in 2006, SEA-ME-WE 5 in 2017.

   (b) How to access the internet
   - Four requirements: a `device`, a `NIC or modem`, an `ISP` subscription, and `TCP/IP` settings — IP address, subnet mask, default gateway and DNS, usually supplied by DHCP.

| Method | Typical speed | Note |
|---|---|---|
| Dial-up | Up to 56 Kbps | Obsolete; blocks the phone line |
| DSL / ADSL | Up to 24 Mbps down | Over the telephone pair to a DSLAM |
| Cable (HFC) | 100–1000 Mbps | Shared with the neighbourhood |
| Fibre / FTTH | 100 Mbps–10 Gbps | Fastest and most future-proof |
| Leased line | 2 Mbps–10 Gbps | Dedicated, with an SLA; used by offices and banks |
| Wi-Fi | 50 Mbps+ | Only the last few metres are wireless |
| Mobile 3G/4G/5G | 2 Mbps–1 Gbps+ | Fully mobile; data caps |
| Fixed wireless / WiMAX | 10–100 Mbps | Where cable cannot be laid |
| Satellite | 10–200 Mbps | Remote areas; GEO adds 500–600 ms delay |

   - In practice: choose an ISP, get the line terminated on an ONU or modem, connect a router running NAT, DHCP and Wi-Fi, then verify with `ipconfig`, `ping 8.8.8.8` and `nslookup`.

22. **(b) Define computer network. Sate some merits and demerits of a computer network.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1029 (ET: N/A)]*

Answer: A computer network is a collection of two or more computing devices connected by a transmission medium and following common protocols, so that they can exchange data and share resources.

   Merits
   - `Resource sharing` — one printer, scanner, storage or internet line serves many users.
   - `Data sharing` — files sit on a server, so everyone uses the same current copy.
   - `Fast, cheap communication` — email, chat, VoIP, video conferencing.
   - `Cost reduction` — site licences and low-cost clients using one powerful server.
   - `Central administration and backup` — accounts, permissions, patches and backups from one console.
   - `Reliability` — alternate paths and mirrored servers keep service running.
   - `Scalability and remote access` — new users or branches added easily; staff reach the office by VPN.

   Demerits
   - `Security risk` — one weak point exposes everything to hacking, sniffing and data theft.
   - `Virus and malware spread` — an infection travels across the network in minutes.
   - `High setup cost` — cabling, switches, routers, servers, UPS and licences.
   - `Skilled staff needed` — a network administrator must be employed and trained.
   - `Single point of failure` — if the server, switch or internet link fails, work stops for everybody.
   - `Maintenance burden` — constant monitoring, patching and hardware replacement.
   - `Performance degradation` — congestion and broadcast traffic slow everyone as users grow.
   - `Loss of privacy and misuse` — administrators can monitor traffic; users waste bandwidth and time on non-work browsing; illegal copying becomes easier.

   - Conclusion: the merits far outweigh the demerits, and most demerits are manageable with firewalls, antivirus, access control, redundancy, backups and a written security policy.

23. **b) Two IP address map to same Ethernet address. Will both of them receive packets?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1033 (ET: BUET)]*

Answer: `Yes` — both will receive the packets, because delivery on an Ethernet segment is decided by the MAC address alone, and that MAC is the same for both.

   - Ethernet is Layer 2 and knows nothing about IP. A NIC accepts a frame if the destination MAC matches its own address, the broadcast address, or a joined multicast group. The IP address inside plays no part in that decision.
   - Once accepted, the IP layer checks the destination IP. If both addresses are configured on that interface, the host accepts both and passes each to the right socket — this is exactly a `secondary` or `alias` IP address.
   - The mapping is one-way: `many IPs → one MAC` is legal, but `one IP → many MACs` is a duplicate-IP fault. The ARP cache is keyed on the IP, so several entries may point to the same MAC.
   - Legitimate cases: secondary/alias addressing, IPv6 (link-local + global on one MAC), router sub-interfaces carrying VLANs, `proxy ARP`, and virtual IPs in HSRP, VRRP or load balancers.
   - Abnormal case: if the two IPs belong to two `different` hosts and one has spoofed the other's MAC, both hosts see every frame — this is `ARP spoofing`, detected by a duplicate-MAC alarm or dynamic ARP inspection.

24. **Write short note: Node, Backbone, Router and Gateway.** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1049 (ET: BUET)]*

Answer:

   - `Node` — any device on a network with an address, able to send, receive or forward data. `End nodes` (hosts) are PCs, servers, printers, IoT sensors; `intermediate nodes` are hubs, switches, routers and gateways. A full mesh of n nodes needs n(n−1)/2 links.
   - `Backbone` — the high-capacity central part of a network carrying the aggregated traffic of all networks attached to it, built with the fastest technology available (10/40/100 Gbps fibre in a campus, terabit fibre in the internet backbone where Tier 1 providers peer using BGP). Types: collapsed, distributed and parallel backbone. In bus topology the shared cable itself is the backbone.
   - `Router` — a Layer 3 device joining `different` networks and forwarding packets by destination IP using a routing table (static, RIP, OSPF, EIGRP, BGP). It decrements TTL, blocks broadcasts (so each interface bounds a broadcast domain) and often does NAT, DHCP and firewalling.
   - `Gateway` — a node joining two networks that use `different` protocols or architectures, translating between them. It can work at any OSI layer, so it is the most complex and slowest connecting device. Each host's `default gateway` is the router used for outside traffic. Examples: email gateway, VoIP gateway, IPv4-to-IPv6 gateway.
   - Router vs gateway: a router joins networks speaking the `same` protocol at Layer 3; a gateway joins networks speaking `different` protocols at any layer. Every gateway routes, but not every router is a gateway.

25. **(খ) Public and Private Network-এর মধ্যে পার্থক্য লিখুন? IP address কী?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1073 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

| Point | Public network | Private network |
|---|---|---|
| Who can join | Anyone | Only authorised members |
| Ownership | ISP, telecom operator | One organisation or household |
| Addresses | `Public` IPs, globally routable | `Private` IPs (RFC 1918), reused everywhere |
| Reachable from internet | Yes, directly | No — must pass through NAT |
| Security | Low; encryption essential | Higher; firewall and access control |
| Speed | Shared, unpredictable | Dedicated, tunable with QoS |
| Administered by | The service provider | The organisation's own admin |
| Example | The Internet, café Wi-Fi, mobile data | Office LAN, home Wi-Fi, bank intranet |

   Private IP ranges (RFC 1918)
   - `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`. Internet routers drop these, so `NAT` must translate them. Also special: `127.0.0.0/8` loopback and `169.254.0.0/16` APIPA.

   What an IP address is
   - The logical Layer 3 address given to every interface on a TCP/IP network so packets can be routed to it.
   - `IPv4` is 32 bits in four decimal octets (`192.168.1.10`), about 4.3 billion addresses; `IPv6` is 128 bits in eight hex groups.
   - It has two parts separated by the subnet mask: the `network ID` (shared by all hosts on that network) and the `host ID` (unique to the device).
   - IPv4 classes: A (1–126), B (128–191), C (192–223), D (224–239 multicast), E (240–255 experimental) — now replaced by CIDR and VLSM.
   - It may be static or DHCP-assigned, public or private, and gives `end-to-end` delivery.

26. **What is MAC address?** *[BREB Assistant Hardware & Network Engineer 2019 compact it 1124 (ET: BREB)]*

Answer: A MAC (Media Access Control) address is a `48-bit` physical address permanently burned into a network interface card by its manufacturer, uniquely identifying that card inside a local network. It is also called the physical, hardware or burned-in address.

   - Written as 6 groups of 2 hex digits — `00:1A:2B:3C:4D:5E`. 48 bits gives about 281 trillion addresses.
   - Structure: first 3 bytes = `OUI` (vendor code assigned by IEEE), last 3 bytes = the card's serial number.
   - Two special bits in the first octet: the `I/G bit` (0 = unicast, 1 = multicast/broadcast) and the `U/L bit` (0 = vendor-assigned, 1 = locally administered).
   - Types: `unicast`, `multicast` (IPv4 starts `01:00:5E`) and `broadcast` (`FF:FF:FF:FF:FF:FF`).
   - Works at `Layer 2`; switches forward frames by it and learn it into a MAC address table. It gives `hop-to-hop` delivery and is rewritten at every router.
   - It is `flat` with no network/host split, so it cannot be routed. `ARP` discovers it from a known IP.
   - Used for MAC filtering, switch port security and DHCP reservation. It can be changed in software — `MAC spoofing`. View it with `ipconfig /all` or `ip link show`.

27. **(a) To setup a network among the computers of your office which type of network and network features will you prefer? Justify your choice?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1140-1141 (ET: N/A)]*

Answer: I would build a `switched Ethernet LAN` in a `star (extended-star)` topology, running the `client–server` model on `TCP/IP`, with Wi-Fi added for mobile devices.

   Choices and justification
   - `LAN` — the office is one building, well within the 1–2 km limit, so a LAN gives the highest speed and lowest delay at the lowest cost, fully owned with no line rental.
   - `Star topology` — every PC has its own cable to a central switch, so one faulty cable affects only itself, and adding a machine needs just a patch cable. A bus or ring fails completely on one break. Several floors become an extended star with a fibre uplink per floor.
   - `Client–server` — central file, database, DNS/DHCP and domain services give one authoritative copy of data, central accounts and one scheduled backup. Peer-to-peer is cheaper but unmanageable above about 10 machines.
   - `Medium` — Cat 6 UTP to each desk (Gigabit, under 100 m), fibre between floors (noise-immune), Wi-Fi 802.11ac/ax for laptops and phones.
   - `Addressing` — a private block with DHCP, subnetted per department (e.g. `192.168.10.0/24` accounts, `192.168.20.0/24` HR), with static IPs reserved for servers and printers. This limits broadcasts and eases troubleshooting.

   Features I would insist on
   - Managed switches with `VLANs`; structured cabling with patch panels and labels.
   - `Firewall` with NAT at the internet edge; `DHCP` and `DNS` servers; `Active Directory` for single sign-on.
   - `Redundancy` — dual uplinks with STP, dual power, dual ISP; `UPS` and generator backup.
   - Scheduled `backup` with an off-site copy; centrally managed antivirus.
   - `QoS` for VoIP and video; SNMP/syslog `monitoring`; Wi-Fi with WPA3 and a separate guest SSID; `VPN` for remote staff.
   - A secured, cooled server room, and full documentation of the IP plan, cable map and configurations.

28. **(b) Suppose, your office needs to setup a network which can uses for internet purpose only? What will be your steps to setup that network in terms of:** *[BPSC Assistant Programmer (ICT) 2019 compact it 1144 (ET: N/A)]*

Answer: For an internet-only network the design is simple — no internal servers are needed, only shared, secured internet access.

   - `Step 1 — Requirement analysis` — count users and devices, allow for growth, and estimate bandwidth (about 2–5 Mbps per user; so 50–100 Mbps for 30 users).
   - `Step 2 — Connection and ISP` — prefer `fibre (FTTH)` or a leased line with an SLA; take a second link from another ISP for failover. Get the WAN type from the ISP (DHCP, PPPoE or static).
   - `Step 3 — Hardware` — a router with firewall, NAT and DHCP; a managed switch with enough Gigabit ports (PoE if needed); wireless access points (one per 15–25 users); ONU/modem; UPS; rack; Cat 6 cable and patch panel.
   - `Step 4 — Cabling` — run Cat 6 to each desk, every run under 100 m and away from power cables; terminate on a patch panel, label both ends and test each link. Mount APs centrally with non-overlapping channels (1, 6, 11).
   - `Step 5 — IP plan` — a private block such as `192.168.1.0/24` with NAT; static addresses for infrastructure (router `.1`, switch `.2`, APs `.3–.10`, printers `.11–.20`); DHCP pool `.100–.200`; DNS set to the ISP's or `8.8.8.8` / `1.1.1.1`. One flat subnet is enough, with a VLAN only to separate guest traffic.
   - `Step 6 — Configuration` — router: WAN settings, NAT/PAT, DHCP server, DNS forwarders, changed admin password. Switch: management IP, staff and guest VLANs, unused ports disabled. APs: SSIDs with `WPA3`, guest SSID isolated.
   - `Step 7 — Security` — deny all unsolicited inbound traffic, permit only needed outbound ports; content filtering and endpoint antivirus; no default credentials; WAN-side management disabled; firmware updated; per-user bandwidth limits.
   - `Step 8 — Testing` — `ipconfig` for the lease, `ping` the gateway then `8.8.8.8`, `nslookup` for DNS, `tracert` for the path; speed test and Wi-Fi coverage check; test ISP failover.
   - `Step 9 — Documentation and maintenance` — record the IP plan, cable map, configurations and ISP contacts; keep configuration backups; monitor bandwidth by SNMP and review logs.
   - Not needed here: domain controller, file server, internal DNS zones or department subnetting — but a managed switch and VLAN-capable router are still worth buying so the LAN can be extended later.

29. **What is an access network? Briefly describe the available access network.** *[BTRC Assistant Director (Technical) 2019 compact it 1147 (ET: N/A)]*

Answer: An access network is the part of a network that physically connects the end user's premises to the edge of the service provider's network. It is the `last mile` — it sits between the customer's equipment and the provider's core, and being the slowest and costliest part per user, it decides the speed the customer actually gets.

   ```
   [ User's device ] -- Access network -- [ ISP edge ] -- Core / backbone -- [ Internet ]
   ```

| Access network | Medium | Typical speed | Key point |
|---|---|---|---|
| Dial-up | Telephone copper | Up to 56 Kbps | Obsolete; occupies the phone line |
| DSL / ADSL | Telephone copper to a DSLAM | Up to 24 Mbps down | Voice and data in different bands; speed falls with distance |
| Cable (HFC) | Fibre to a node + coaxial | 100 Mbps–1 Gbps | Coaxial segment shared with the neighbourhood |
| FTTH (PON) | Optical fibre to the home | 100 Mbps–10 Gbps | Fastest, most future-proof; one OLT fibre split to 32–64 homes |
| Leased line | Dedicated fibre or copper | 2 Mbps–10 Gbps | Symmetric with an SLA; for offices and banks |
| Wireless LAN (Wi-Fi) | 802.11 radio | 50 Mbps+ | Covers only the last few metres inside the premises |
| Cellular 3G/4G/5G | Radio to a base station | 10 Mbps–1 Gbps+ | Fully mobile; shared cell capacity and data caps |
| Fixed wireless / WiMAX | Microwave radio | 10–100 Mbps | Where cable cannot be laid; needs line of sight |
| Satellite | GEO VSAT or LEO | 10–200 Mbps | Reaches remote areas; GEO adds 500–600 ms delay |
| PLC | Electric mains wiring | 10–200 Mbps | Mostly used inside a building |

   - A provider network has three parts: the `access network` reaching the customer, the `distribution/aggregation network` collecting many customers, and the `core (backbone)` carrying traffic long distance.

30. **Explain the terms Domains, Bandwidth, Broadcast and Multicast.** *[Multiple Ministry Assistant Programmer 2017 compact it 1232 (ET: N/A)]*

Answer:

   `Domains` — the term has two meanings.
   - `Domain name` (DNS) — a name identifying an administrative area of the internet naming hierarchy, used in place of an IP address. Read right to left: in `www.example.com.bd`, `bd` is the country-code TLD, `com` the second level, `example` the registered domain, `www` the host. DNS resolves it to an IP on port 53.
   - `Collision domain` — the set of devices whose transmissions can collide, because they share the medium. `Broadcast domain` — the set of devices that receive a broadcast sent by any one of them.

| Device | Collision domains | Broadcast domains |
|---|---|---|
| Hub, 8 ports | 1 | 1 |
| Switch, 8 ports | 8 | 1 |
| Switch with 3 VLANs | 8 | 3 |
| Router, 4 interfaces | 4 | 4 |

   `Bandwidth`
   - The maximum data-carrying capacity of a link, in bps/Kbps/Mbps/Gbps (in signal terms, the frequency width in Hz).
   - It is only the ceiling; `throughput` — what is actually delivered — is always lower due to overhead, collisions and retransmissions. Maximum data rate is bounded by Nyquist (noiseless) and Shannon (noisy).

   `Broadcast`
   - `One-to-all`: every device in the segment receives it. MAC `FF:FF:FF:FF:FF:FF`; IP `255.255.255.255` or the subnet broadcast such as `192.168.1.255`.
   - A switch floods it; a `router blocks it`. Used by ARP and DHCP Discover. Excessive broadcast causes a `broadcast storm`. Removed in IPv6.

   `Multicast`
   - `One-to-many`: only hosts that joined the group receive it. IP `224.0.0.0–239.255.255.255`; MAC starts `01:00:5E`.
   - Membership by `IGMP` (MLD in IPv6), routed by `PIM`; a switch with IGMP snooping sends it only to member ports.
   - Only one copy travels per link, so it is efficient — used by IPTV, live streaming, and OSPF and RIPv2 updates.

31. **Differentiate between Intranet and Extranet.** *[Bangladesh Bank Assistant Maintenance Engineer 2016 compact it 1264 (ET: N/A)]*

Answer: Both are private networks built with internet technology (TCP/IP, HTTP, browsers) behind a firewall. The difference is `who is allowed in` — `intra` means within, `extra` means beyond.

| Point | Intranet | Extranet |
|---|---|---|
| Meaning | A private network used `inside` one organisation | An intranet extended to `selected outsiders` |
| Users | Employees only | Employees plus authorised suppliers, partners, clients |
| Scope | One organisation | Two or more organisations |
| Access from outside | Normally not allowed (or by VPN) | Allowed, but only to permitted resources |
| Managed on | The organisation's own policy | A `contractual` basis between the parties |
| Content | All internal material — HR policy, payroll, notices | Only the shared subset — order status, price lists, stock |
| Security need | High — firewall and internal authentication | Higher — firewall, DMZ, VPN, per-partner authorisation |
| Cost and risk | Lower | Higher, since an outsider is inside the boundary |
| Example | A bank's internal notice board and leave system | A bank's procurement portal for vendors |

   - Relative to the internet: `Internet` is public and global, `Intranet` is private and staff-only, and `Extranet` lies between the two.
   - Every extranet is an extension of an intranet, but not every intranet has one.

32. **a) Briefly discuss what a computer network means.** *[Ministry of Finance Programmer 2013 compact it 1272 (ET: N/A)]*

Answer: A computer network means an interconnected collection of two or more `autonomous` computing devices, joined by a transmission medium and following common protocols, so that they can exchange data and share resources.

   - `Autonomous` — each device works on its own, with no master controlling the others; this is what separates a network from a multiprocessor system.
   - Five components: `sender`, `receiver`, `message`, `medium` and `protocol`.
   - It makes possible hardware sharing, data and software sharing, communication, reliability through alternate paths, central control, and cost savings.
   - Classified by size (PAN, LAN, CAN, MAN, WAN), topology (bus, star, ring, mesh, tree, hybrid), architecture (peer-to-peer or client–server), technology (broadcast or point-to-point) and access (internet, intranet, extranet).
   - Judged on `performance`, `reliability` and `security`.
   - In short: a computer network turns a room full of separate computers into one cooperating system.

## Application Layer Protocols & Troubleshooting (DNS, DHCP, HTTPS) (25)

1. **** [http://BSCPL.bd.gov](http://BSCPL.bd.gov) is connected to multiple international ISPs, and users can successfully access other websites, but they are unable to access the [http://BSCPL.bd.gov](http://BSCPL.bd.gov) website. The network uses essential services such as DNS, DHCP, and HTTPS, each performing different functions in the communication process. Identify the roles of DNS, DHCP, and HTTPS, determine which component or configuration could be responsible for this site-specific failure, and explain the possible causes and troubleshooting steps. [BSCCPL AME 21-08-2026 (BUET)]

Answer: Other sites work but only this one site fails. That single fact narrows the problem sharply: the internet connection, DHCP and the general routing are all fine, so the fault lies in something specific to BSCPL.bd.gov.

Roles of the three services

| Service | Role in the communication | Port |
|---|---|---|
| DNS | Translates the name BSCPL.bd.gov into an IP address. Without it the browser has no address to connect to | UDP/TCP 53 |
| DHCP | Automatically gives each client an IP address, subnet mask, default gateway and DNS server address | UDP 67 (server), 68 (client) |
| HTTPS | Carries the actual web request over TCP inside a TLS-encrypted channel, and authenticates the server through its certificate | TCP 443 |

   Which component is responsible
   - `DNS is the most likely cause`, because a failure limited to one domain while every other site works is the classic signature of a name-resolution or a certificate problem for that domain. DHCP can be ruled out immediately — if DHCP were broken, nothing at all would work.

   Possible causes, grouped
   - `DNS`: authoritative server for bd.gov down/unreachable; A record missing/wrong/mistyped; zone or domain registration expired; stale/poisoned resolver cache pointing to an old IP; split-horizon DNS returning an internal address to outside users; long TTL keeping an old record cached after a genuine IP change.
   - `HTTPS/certificate`: TLS cert expired, wrong common name, or missing intermediate chain (browser blocks the site); only old TLS 1.0/1.1 supported; port 443 closed/firewalled.
   - `Server/network`: web server down or overloaded; firewall/ACL dropping traffic to that IP; asymmetric routing or a black-holed route at one of the ISPs.

   Troubleshooting steps, in order

   - Step 1 — confirm it is DNS
   ```
   nslookup BSCPL.bd.gov
   dig BSCPL.bd.gov +trace
   ```
   If no address is returned, the fault is DNS. If an address is returned, move to step 3.

   - Step 2 — test with a different resolver: `nslookup BSCPL.bd.gov 8.8.8.8`. If Google's resolver answers but the local one doesn't, the local DNS/cache is at fault — flush with `ipconfig /flushdns` or `systemd-resolve --flush-caches`.
   - Step 3 — test reachability of the resolved IP: `ping`, `tracert`, `telnet <IP> 443` — separates "unreachable host" from "service refused".
   - Step 4 — bypass DNS: add a temporary hosts-file entry mapping the correct IP. If the site then loads, DNS is confirmed as the problem.
   - Step 5 — check the certificate: `openssl s_client -connect BSCPL.bd.gov:443 -servername BSCPL.bd.gov` — check expiry, common name, chain.
   - Step 6 — check from outside (external checker or mobile connection): works outside but not inside → problem is local (firewall, internal DNS view, proxy).
   - Step 7 — check the server itself: confirm the web service is running, review logs, verify firewall allows 443.

2. **Write down the DNS function.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1449 (ET: N/A)]*

Answer: DNS (Domain Name System) is the internet's naming service. Its main function is to translate human-readable domain names into machine-readable IP addresses.

   Functions
   - Name to IP resolution (forward lookup) — www.google.com becomes 142.250.190.78. This is the primary job, and it is why people never have to remember numbers.
   - IP to name resolution (reverse lookup) — using PTR records in the in-addr.arpa zone. Mail servers rely on this to check that a sending IP matches its claimed name.
   - Mail routing — MX records tell a sending mail server which host accepts mail for a domain.
   - Load distribution — several A records for one name, or a short TTL, spread users across servers; this is how CDNs steer traffic.
   - Service discovery — SRV records advertise which host and port provide a service.
   - Aliasing — CNAME records point one name at another.
   - Caching — resolvers store answers for the TTL period, which cuts traffic and speeds up later lookups.
   - Hierarchy and delegation — the namespace is divided into zones, so no single server has to hold the whole internet.

Common record types

| Record | Purpose |
|---|---|
| A | Name to IPv4 address |
| AAAA | Name to IPv6 address |
| CNAME | Alias for another name |
| MX | Mail exchanger |
| NS | Name servers for the zone |
| PTR | IP to name (reverse) |
| SOA | Start of authority — zone parameters |
| TXT | Free text; used for SPF, DKIM and domain verification |

   - DNS uses port 53: UDP for ordinary queries, TCP for zone transfers and for responses larger than 512 bytes.

3. **Why does the Domain Name System (DNS) primarily use UDP as its transport layer protocol instead of TCP? Describe the sequence of events that take place during the DNS name resolution process when a user enters www.companybd.com into a web browser and presses Enter.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1421 (ET: E-Zone)]*

Answer:

   Why DNS uses UDP rather than TCP
   - Speed/low overhead — a query+reply is one small exchange; TCP's 3-way handshake would roughly triple the delay, and UDP's header (8 bytes vs TCP's 20) needs no connection setup/teardown.
   - Small messages fit inside 512 bytes, so TCP's segmentation/reliability machinery isn't needed; a lost reply is simply retried (cheaper than TCP's retransmission logic for a one-shot request).
   - Server scalability — UDP is stateless, so a busy resolver just answers and forgets instead of holding millions of open TCP connections.

   When DNS does use TCP: zone transfers (AXFR/IXFR, must be reliable); any response over 512 bytes (server sets the TC flag, resolver retries over TCP — common with DNSSEC/IPv6); and encrypted variants DoT/DoH.

   Sequence of events for www.companybd.com

   - Step 1 — the browser checks its own cache, then the operating system cache, then the hosts file. If a valid entry exists, resolution stops here.
   - Step 2 — if not cached, the OS sends a recursive query to the configured resolver, usually the ISP's or 8.8.8.8, on UDP port 53.
   - Step 3 — the resolver checks its own cache. If it has the answer within its TTL, it returns it immediately.
   - Step 4 — otherwise the resolver queries a root server. The root does not know the address, but replies with the name servers for `.com`. This is an iterative referral.
   - Step 5 — the resolver queries the `.com` TLD server, which replies with the authoritative name servers for `companybd.com`.
   - Step 6 — the resolver queries the authoritative server for companybd.com, which returns the A record for www with its IP address.
   - Step 7 — the resolver caches the answer for the TTL period and returns it to the client, which also caches it.
   - Step 8 — the browser now opens a TCP connection to that IP on port 443, completes the TLS handshake, sends the HTTP GET, and renders the page.

   ```
   Client --recursive--> Resolver --iterative--> Root (.)        "ask .com"
                                 --iterative--> .com TLD         "ask ns1.companybd.com"
                                 --iterative--> Authoritative     "93.184.x.x"
   Client <---answer------ Resolver (caches it for the TTL)
   ```
   - Note the pattern: the client makes one recursive query; the resolver does the iterative work of walking down the hierarchy.

4. **What is DHCP?** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*

Answer: DHCP (Dynamic Host Configuration Protocol) is an application-layer protocol that automatically assigns IP addresses and other network settings to devices when they join a network.

   What it supplies
   - IP address, subnet mask, default gateway, DNS server addresses, and often the domain name, NTP server and lease time.

   Key facts
   - Ports: UDP 67 for the server, UDP 68 for the client.
   - It works through the four-step `DORA` exchange: Discover, Offer, Request, Acknowledge.
   - Addresses are leased for a limited time and must be renewed, normally at 50 percent of the lease (T1) and again at 87.5 percent (T2).
   - A relay agent (IP helper) forwards DHCP broadcasts across a router, so one server can serve many subnets.

   Advantages
   - No manual configuration, so no typing errors and no duplicate addresses.
   - Central management; a change to the gateway or DNS server is made once, on the server.
   - Efficient reuse of a limited address pool as devices come and go.
   - Essential for mobile devices that move between networks.

   Disadvantages and risks
   - No built-in authentication, so a rogue DHCP server can hand out a false gateway and intercept traffic. DHCP snooping on the switch is the defence.
   - DHCP starvation, where an attacker requests every address in the pool. Port security limits it.
   - If the server fails, new clients cannot obtain an address.

   - Reservations tie one MAC address to one fixed IP, giving static-like stability with central management.

5. **Which protocol is used by the ping tools?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: The ping tool uses `ICMP` (Internet Control Message Protocol).

   - ping sends an ICMP Echo Request (Type 8) and waits for an ICMP Echo Reply (Type 0).
   - ICMP is a Network layer (Layer 3) protocol carried directly inside IP, with protocol number 1. It uses no port numbers, because it is not a transport protocol.
   - What ping reports: whether the host is reachable, the round-trip time in milliseconds, the TTL of the reply, and the percentage of packets lost.

Other ICMP messages

| Type | Message | Meaning |
|---|---|---|
| 0 | Echo Reply | Response to a ping |
| 3 | Destination Unreachable | No route, or port closed |
| 5 | Redirect | Use a better gateway |
| 8 | Echo Request | The ping itself |
| 11 | Time Exceeded | TTL reached zero — this is what traceroute exploits |

   - Note: traceroute on Linux uses UDP with increasing TTL by default, while Windows tracert uses ICMP. Many firewalls block ICMP, so a failed ping does not always mean the host is down.

6. **Which server can be used to dinamically assign IP address to the PCs is a LAN?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*

Answer: A `DHCP server` (Dynamic Host Configuration Protocol server) dynamically assigns IP addresses to PCs on a LAN.

   - It hands out the IP address, subnet mask, default gateway and DNS server addresses automatically, so no machine has to be configured by hand.
   - It runs on UDP port 67, with clients on port 68, and uses the DORA exchange — Discover, Offer, Request, Acknowledge.
   - It can be a dedicated server (Windows Server, Linux ISC DHCP), or the service built into a router or Layer 3 switch. Home routers all run one.
   - Each address is given on a lease and returned to the pool when the lease expires, so a limited pool serves many devices over time.
   - Reservations bind a specific MAC address to a fixed IP for printers and servers.
   - If no DHCP server answers, a Windows client self-assigns an APIPA address from 169.254.0.0/16, which only allows local communication — that address is a clear sign the DHCP server is unreachable.

7. **Explain how do DHCP work?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 565 (ET: N/A)], [BREB Assistant Programmer (AP) 21.02.2025 compact it 1335 (ET: N/A)]*

Answer: DHCP works through a four-step exchange known as `DORA` — Discover, Offer, Request, Acknowledge. It uses UDP port 67 (server) and 68 (client).

   The four steps

   - 1. DHCP DISCOVER — the client has no address, so it broadcasts to 255.255.255.255 from source 0.0.0.0, asking whether any DHCP server is present. The broadcast carries the client's MAC address.
   - 2. DHCP OFFER — every DHCP server that hears the discover reserves a free address from its pool and replies with an offer containing that IP, the subnet mask, gateway, DNS servers and the lease time.
   - 3. DHCP REQUEST — the client accepts one offer (normally the first that arrives) and broadcasts a request naming that server. The broadcast tells the other servers to release the addresses they had reserved.
   - 4. DHCP ACK — the chosen server confirms the assignment, writes the binding into its database, and the client configures its interface. If the address has become unavailable it sends a DHCP NAK instead, and the client restarts from Discover.

   ```
   CLIENT                                  SERVER
     |------- DHCP DISCOVER (broadcast) ----->|
     |<------ DHCP OFFER  (IP proposed) ------|
     |------- DHCP REQUEST (broadcast) ------>|
     |<------ DHCP ACK   (confirmed) ---------|
           client now has IP, mask, gateway, DNS
   ```

   Lease renewal
   - T1, at 50 percent of the lease, the client unicasts a renewal request to the same server.
   - T2, at 87.5 percent, if there was no reply, the client broadcasts to any server.
   - If the lease expires with no reply, the client gives up the address and starts DORA again.
   - `ipconfig /release` and `ipconfig /renew` force these steps manually.

   Across subnets
   - Routers do not forward broadcasts, so a DHCP relay agent (the `ip helper-address` command) converts the broadcast into a unicast towards the central server. That is how one server can serve many VLANs.

   Security notes
   - DHCP has no authentication. A rogue server can hand out a false gateway and become a man in the middle; DHCP snooping on the switch blocks offers from untrusted ports.
   - DHCP starvation exhausts the pool with forged MAC addresses; port security limits the number of MACs per port.

8. **SMTP, DNS, DHCP, NAT এর কাজ কি লিখ?** *[BTCL Junior Assistant Manager 2022 compact it 639 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.)

   SMTP (Simple Mail Transfer Protocol)
   - Sends and relays email. It pushes a message from the client to its mail server, and from one mail server to the next, until it reaches the recipient's server.
   - Ports: 25 for server-to-server relay, 587 for client submission with STARTTLS, 465 for implicit TLS.
   - It is a push protocol and handles sending only. Retrieval is done by POP3 (port 110) or IMAP (port 143).

   DNS (Domain Name System)
   - Translates domain names into IP addresses (forward lookup) and IP addresses back into names (reverse lookup, using PTR records).
   - Also directs mail with MX records, distributes load with multiple A records, and caches answers for the TTL period.
   - Port 53: UDP for queries, TCP for zone transfers and large responses.

   DHCP (Dynamic Host Configuration Protocol)
   - Automatically assigns an IP address, subnet mask, default gateway and DNS servers to a client joining the network.
   - Uses the DORA exchange over UDP ports 67 and 68; addresses are leased for a limited time and reused when returned.
   - Removes manual configuration errors and address conflicts.

   NAT (Network Address Translation)
   - Translates private IP addresses into a public one, so many internal hosts can share a single public address. This is a major reason IPv4 has lasted so long.
   - Types: static NAT (one-to-one), dynamic NAT (from a pool) and PAT or NAT overload (many-to-one, distinguished by port number — what home routers use).
   - It also hides internal addressing, which gives a basic layer of security, but it breaks end-to-end connectivity and complicates protocols such as VoIP and FTP.

9. **What is DNS? What is forward and reverse lookup DNS?** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 658 (ET: N/A)]*

Answer:

   What is DNS
   - The Domain Name System is the internet's distributed naming service. It translates human-readable domain names into IP addresses, so users never have to remember numbers.
   - It is hierarchical: root servers (.) at the top, then TLD servers (.com, .org, .bd), then authoritative servers for each individual domain. Each level delegates to the level below, so no single server holds the whole internet.
   - It runs on port 53 — UDP for ordinary queries, TCP for zone transfers and large responses — and it caches answers for the TTL period.

   Forward lookup
   - Converts a `name into an IP address`, which is the normal direction. www.example.com -> 93.184.216.34.
   - Uses A records (IPv4) and AAAA records (IPv6).
   - It is what happens every time a browser opens a website.

   Reverse lookup
   - Converts an `IP address into a name`. 93.184.216.34 -> www.example.com.
   - Uses PTR records held in the special zone `in-addr.arpa` for IPv4 (or ip6.arpa for IPv6). The IP is written backwards: 34.216.184.93.in-addr.arpa.
   - Uses: email anti-spam checks (a mail server verifies that the sending IP has a matching PTR record), logging and diagnostics that show names instead of numbers, and troubleshooting with `nslookup <IP>` or `dig -x <IP>`.

| Point | Forward lookup | Reverse lookup |
|---|---|---|
| Direction | Name -> IP | IP -> Name |
| Record type | A / AAAA | PTR |
| Zone | The normal domain zone | in-addr.arpa / ip6.arpa |
| Main use | Browsing, any client connection | Mail validation, logging, diagnostics |

10. **What is ICMP, SMTP, POP server, Boot loader and Clustering?** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 659 (ET: N/A)]*

Answer:

   ICMP (Internet Control Message Protocol)
   - A Network layer protocol carried inside IP (protocol number 1) that reports errors and carries diagnostic messages. It uses no port numbers.
   - Messages: Echo Request/Reply (ping), Destination Unreachable, Time Exceeded (used by traceroute), Redirect, Source Quench.
   - It does not carry user data; it exists so that hosts and routers can report problems.

   SMTP (Simple Mail Transfer Protocol)
   - The application-layer protocol that sends and relays email, from client to server and between servers. Ports 25 (relay), 587 (submission with TLS) and 465 (implicit TLS).
   - It is a push protocol; retrieval is handled by POP3 or IMAP. Related standards SPF, DKIM and DMARC verify the sender.

   POP server (Post Office Protocol)
   - A mail server that lets a client download messages from the mailbox, on port 110 (995 with SSL).
   - POP3 normally downloads and then deletes the message from the server, so mail lives on one device and offline access is easy.
   - IMAP (port 143, or 993 with SSL) is the alternative: it keeps mail on the server and synchronises folders and read status across many devices, which suits modern multi-device use.

   Boot loader
   - A small program that runs when a computer is switched on and loads the operating system kernel into memory.
   - Sequence: BIOS or UEFI performs POST, reads the MBR or the EFI system partition, and hands control to the boot loader, which then loads the kernel.
   - Examples: GRUB and LILO on Linux, Windows Boot Manager (bootmgr) on Windows, U-Boot on embedded systems. A multi-boot loader shows a menu of installed operating systems.

   Clustering
   - Joining several computers so they behave as one system, for higher availability and performance.
   - Types: high-availability clusters (a standby takes over if the active node fails), load-balancing clusters (work is shared among nodes), and high-performance computing clusters (many nodes compute in parallel).
   - Benefits: no single point of failure, scalability by adding nodes, and maintenance without downtime. Components include a heartbeat link, shared storage and a virtual IP that follows the active node.

11. **Write a command how to find DNS www.egcb.gov.bd and which protocol uses?** *[EGCB Assistant Engineer (CSE) 2022 compact it 716 (ET: BUET)]*

Answer:

   Commands to find the DNS record
   ```
   nslookup www.egcb.gov.bd
   dig www.egcb.gov.bd
   dig www.egcb.gov.bd A +short
   host www.egcb.gov.bd
   ```
   - `nslookup` works on both Windows and Linux. `dig` and `host` are the standard Linux tools and give more detail.
   - To query a specific server: `nslookup www.egcb.gov.bd 8.8.8.8`
   - To follow the full delegation chain from the root: `dig www.egcb.gov.bd +trace`
   - For the reverse direction: `nslookup <IP>` or `dig -x <IP>`

   Protocol used
   - The query itself uses `DNS`, which runs on `UDP port 53`.
   - TCP port 53 is used instead when the response is larger than 512 bytes (the server sets the TC flag and the resolver retries over TCP) and for zone transfers between name servers.
   - Encrypted variants: DNS over TLS on port 853 and DNS over HTTPS on port 443.

   Sample output shape
   ```
   Server:   8.8.8.8
   Address:  8.8.8.8#53

   Non-authoritative answer:
   Name:     www.egcb.gov.bd
   Address:  103.x.x.x
   ```
   - "Non-authoritative" means the answer came from a resolver's cache rather than from the domain's own authoritative server.

12. **For the following description of various IP networking protocols write down the protocol name and its full form in the following table:** *[BTCL Assistant Manager (Technical) 2021 compact it 764 (ET: BUET)]*

Answer: The description table was not printed with the question, so the standard IP networking protocols and their full forms are given.

| Protocol | Full form | Layer | Function |
|---|---|---|---|
| IP | Internet Protocol | Network | Logical addressing and routing of packets |
| TCP | Transmission Control Protocol | Transport | Reliable, connection-oriented, ordered delivery |
| UDP | User Datagram Protocol | Transport | Fast, connectionless delivery with no guarantee |
| ICMP | Internet Control Message Protocol | Network | Error reporting and diagnostics — ping, traceroute |
| ARP | Address Resolution Protocol | Network / Data Link | Maps a known IP address to a MAC address |
| RARP | Reverse Address Resolution Protocol | Network / Data Link | Maps a MAC address to an IP address (obsolete) |
| DHCP | Dynamic Host Configuration Protocol | Application | Automatically assigns IP, mask, gateway and DNS |
| DNS | Domain Name System | Application | Translates names to IP addresses and back |
| HTTP | HyperText Transfer Protocol | Application | Transfers web pages, TCP port 80 |
| HTTPS | HTTP Secure | Application | HTTP inside a TLS-encrypted channel, TCP port 443 |
| FTP | File Transfer Protocol | Application | File transfer, TCP ports 20 and 21 |
| SMTP | Simple Mail Transfer Protocol | Application | Sends and relays email, port 25/587 |
| POP3 | Post Office Protocol version 3 | Application | Downloads mail from the server, port 110 |
| IMAP | Internet Message Access Protocol | Application | Keeps and synchronises mail on the server, port 143 |
| SNMP | Simple Network Management Protocol | Application | Monitors and manages network devices, port 161 |
| Telnet | Telecommunication Network | Application | Remote login in plain text, port 23 |
| SSH | Secure Shell | Application | Encrypted remote login, port 22 |
| IGMP | Internet Group Management Protocol | Network | Multicast group membership |
| OSPF | Open Shortest Path First | Network | Link-state interior routing protocol |
| BGP | Border Gateway Protocol | Application over TCP 179 | Routing between autonomous systems |
| NAT | Network Address Translation | Network | Translates private addresses to public |

13. **(a) How does a browser retrieve IP address from URL?** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 794 (ET: N/A)]*

Answer: The browser turns a URL into an IP address through DNS resolution, checking a series of caches first and only then querying the DNS hierarchy.

   Step by step
   - Step 1 — the browser parses the URL and extracts the hostname. From `https://www.example.com/page.html` the hostname is www.example.com.
   - Step 2 — it checks its own DNS cache. Chrome keeps one; `chrome://net-internals/#dns` shows it.
   - Step 3 — it asks the operating system, which checks the OS resolver cache (`ipconfig /displaydns` on Windows).
   - Step 4 — the OS checks the hosts file, which overrides DNS entirely.
   - Step 5 — if still unresolved, the OS sends a recursive query to the configured DNS resolver on UDP port 53.
   - Step 6 — the resolver checks its own cache. If the record is present and within its TTL, it answers immediately.
   - Step 7 — otherwise the resolver walks the hierarchy iteratively: a root server refers it to the `.com` TLD servers, the TLD servers refer it to the authoritative servers for example.com, and the authoritative server returns the A record.
   - Step 8 — the resolver caches the answer for the TTL and returns it. The OS and the browser cache it too.
   - Step 9 — the browser opens a TCP connection to that IP on port 443, completes the TLS handshake, sends the HTTP request and renders the response.

   ```
   Browser cache -> OS cache -> hosts file -> Resolver cache
           -> Root (.) -> .com TLD -> Authoritative -> IP address
   ```
   - Caching at every level is what keeps this fast: most lookups never leave the machine, and few ever reach a root server.

14. **(d) What is DNS? “TCP/IP is used in DNS”- justify the statement.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 795 (ET: N/A)]*

Answer:

   What is DNS
   - The Domain Name System is the internet's distributed, hierarchical naming service. It translates domain names into IP addresses and back, using port 53.
   - Structure: root servers, TLD servers (.com, .org, .bd), and authoritative servers for each domain, with resolvers doing the lookup work on behalf of clients and caching the results for the TTL.
   - Records include A, AAAA, CNAME, MX, NS, PTR, SOA and TXT.

   Justification — "TCP/IP is used in DNS"
   - DNS is an application-layer protocol of the TCP/IP suite. It cannot work on its own; it relies on the lower layers of TCP/IP for every message it sends. Concretely:

   - It uses `UDP` (a TCP/IP transport protocol) on port 53 for ordinary queries and responses. UDP is chosen for speed, because a query is a single small exchange and a handshake would be wasteful.
   - It uses `TCP` on port 53 when a response exceeds 512 bytes (the server sets the TC flag and the resolver retries over TCP) and for zone transfers between primary and secondary servers, which must be reliable and are large.
   - It uses `IP` for addressing and routing: every DNS query is carried inside an IP packet from the resolver to the name server, and it is IP addresses that DNS ultimately returns.
   - It is defined as part of the TCP/IP application layer in RFC 1034 and RFC 1035, alongside HTTP, SMTP and FTP.
   - The dependency is mutual in practice: DNS needs TCP/IP to carry its messages, and TCP/IP applications need DNS to turn names into the addresses they must connect to.

   - Conclusion: the statement is correct. DNS is a TCP/IP application-layer service that uses both UDP and TCP over IP, which is exactly why it is described as "using TCP/IP".

15. **(b) How is Hierarchical DNS resolution done in Domain Naming System? Give an example resolution for xyz.uv.gov.bd domain name.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 802 (ET: N/A)]*

Answer:

   Hierarchical DNS resolution
   - The DNS namespace is a tree. No single server holds everything; each level knows only its children and delegates the rest.
   ```
                       . (root)
                       |
         +-------+-----+-----+-------+
        com     org    net    bd    edu        <- top-level domains
                               |
                             gov.bd            <- second level
                               |
                             uv.gov.bd         <- sub-domain
                               |
                           xyz.uv.gov.bd       <- host
   ```
   - The client sends one recursive query to its resolver; the resolver then performs iterative queries down the tree.

   Example — resolving xyz.uv.gov.bd

   - Step 1 — the client asks its local resolver for xyz.uv.gov.bd (recursive query).
   - Step 2 — the resolver checks its cache. If the answer is there and still within its TTL, it stops here.
   - Step 3 — otherwise it queries a `root server`. The root does not know the address, but it returns the name servers for `.bd`.
   - Step 4 — it queries the `.bd` TLD server, which returns the name servers for `gov.bd`.
   - Step 5 — it queries the `gov.bd` server, which returns the name servers for `uv.gov.bd`.
   - Step 6 — it queries the `uv.gov.bd` authoritative server, which finally returns the A record for `xyz.uv.gov.bd`, say 203.112.x.x.
   - Step 7 — the resolver caches every referral and the final answer for their TTLs, then returns the address to the client.

   ```
   Client --recursive--> Resolver
                           |--iterative--> Root        -> "ask .bd servers"
                           |--iterative--> .bd         -> "ask gov.bd servers"
                           |--iterative--> gov.bd      -> "ask uv.gov.bd servers"
                           |--iterative--> uv.gov.bd   -> "203.112.x.x"
   Client <--answer-------- Resolver
   ```
   - Why the hierarchy matters: it distributes both the data and the load, allows each organisation to manage its own zone, and makes the system scale to billions of names. Caching means a root server is rarely troubled — most queries are answered from a cache long before that.

16. **What is Web cashing? Why we use web cashing?** *[Sonali Bank Ltd. Officer IT 2021 compact it 908 (ET: N/A)]*

Answer:

   What is web caching
   - Web caching is storing a copy of a web resource — an HTML page, image, script or video segment — closer to the user, so that later requests are served from the copy instead of fetching it again from the origin server.
   - A proxy server that does this is called a web cache or proxy cache.

   Where caches exist
   - Browser cache — on the user's own disk, private to that user.
   - Proxy or organisational cache — one cache serving a whole office or campus.
   - ISP cache — serving all of a provider's customers.
   - CDN edge server — a distributed cache placed near users worldwide; this is the dominant form today.
   - Reverse proxy — sitting in front of the origin server to protect it.

   How it works
   - The client requests a resource. If the cache holds a fresh copy (its expiry has not passed), it returns it immediately — a cache hit.
   - If not, it forwards the request to the origin, stores the response and returns it — a cache miss.
   - Freshness is controlled by HTTP headers: `Cache-Control: max-age`, `Expires`, `ETag` and `Last-Modified`. A conditional request (`If-None-Match`) lets the server reply `304 Not Modified` with no body, which is very cheap.

   Why we use it
   - Faster response — the content comes from nearby, so latency drops sharply. This is the single biggest reason.
   - Less bandwidth used on the expensive upstream link, which matters greatly for an ISP or a campus.
   - Reduced load on the origin server, so it can serve more users with the same hardware.
   - Better availability — cached content may still be served when the origin is briefly unreachable.
   - Lower cost, since bandwidth and server capacity are the two main expenses of a busy site.
   - Better user experience and, indirectly, better search ranking.

   Limitations
   - Stale content if TTLs are set too long; personalised or private pages must not be cached (`Cache-Control: private, no-store`).
   - Cache invalidation is genuinely hard — the usual solution is versioned file names such as `style.v3.css`.

17. **What is DNS Resolver?** *[Sonali Bank Ltd. Officer IT 2021 compact it 908-909 (ET: N/A)]*

Answer: A DNS resolver (also called a recursive resolver or recursive name server) is the DNS server that does the actual work of looking up a name on behalf of a client.

   What it does
   - Receives a recursive query from the client — "give me the IP address for www.example.com".
   - Checks its own cache first. If a valid record is present, it answers straight away.
   - If not, it performs iterative queries down the hierarchy: root server -> TLD server -> authoritative server.
   - Caches the answer for its TTL, so later clients are served instantly.
   - Returns the final answer to the client, marked "non-authoritative" if it came from cache.

   Types of resolver
   - Stub resolver — the small piece of code inside the operating system or browser. It cannot walk the hierarchy; it just forwards the query to a recursive resolver.
   - Recursive resolver — the full resolver, run by an ISP or a public service, that does the hierarchy walk.
   - Forwarding resolver — passes queries to another resolver rather than resolving them itself, common on office routers.

   Common public resolvers
   - Google 8.8.8.8 and 8.8.4.4, Cloudflare 1.1.1.1, Quad9 9.9.9.9, OpenDNS 208.67.222.222.

   Why it matters
   - It is the component that makes caching effective, so most lookups never reach a root or TLD server.
   - Its choice affects speed, privacy and filtering — some resolvers block malicious domains, and DoH/DoT encrypt the query so it cannot be read or altered in transit.
   - A misconfigured or poisoned resolver is a serious security problem, since it can silently send users to attacker-controlled addresses. DNSSEC validation at the resolver is the defence.

18. **DNS server এবং DHCP server এর কাজ কী?** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 911 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.)

   DNS server
   - Translates domain names into IP addresses (forward lookup, A and AAAA records) and IP addresses back into names (reverse lookup, PTR records).
   - Directs email using MX records, and supports aliases (CNAME), name servers (NS) and verification data (TXT, for SPF and DKIM).
   - Works hierarchically — root, TLD, authoritative — and caches answers for the TTL period, which is what makes the whole system fast.
   - Port 53: UDP for queries, TCP for zone transfers and large responses.
   - Without DNS, users would have to type IP addresses for every site.

   DHCP server
   - Automatically assigns an IP address, subnet mask, default gateway and DNS server addresses to every device that joins the network.
   - Uses the DORA exchange — Discover, Offer, Request, Acknowledge — over UDP ports 67 and 68.
   - Addresses are leased for a limited time and returned to the pool when they expire, so a limited pool serves many devices.
   - Reservations tie a specific MAC address to a fixed IP for printers and servers.
   - Without DHCP, every device would need manual configuration, which is slow and causes duplicate-address errors.

   How they work together
   - DHCP tells a new client which DNS server to use. So DHCP configures the client, and DNS then lets that client find other hosts by name. A failure in DHCP stops a client getting on the network at all; a failure in DNS leaves it connected but unable to resolve names.

19. **দূরবর্তী কম্পিউটার সংযোগ এর জন্য কোন প্রোটোকল ব্যবহার করা হয়?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) For connecting to a remote computer, the protocols used are:

   - `SSH (Secure Shell)` — TCP port 22. The standard today. It provides an encrypted command-line session, plus secure file transfer through SCP and SFTP and port forwarding. It authenticates with a password or, better, a key pair.
   - `Telnet` — TCP port 23. The older protocol for the same purpose, but everything including the password travels in plain text, so it must not be used over an untrusted network. SSH replaced it.
   - `RDP (Remote Desktop Protocol)` — TCP port 3389. Microsoft's protocol for a full graphical Windows desktop, with encryption.
   - `VNC (Virtual Network Computing)` — port 5900. A cross-platform graphical remote desktop; it should be tunnelled through SSH or a VPN, since it is weakly encrypted on its own.

| Protocol | Port | Interface | Encrypted |
|---|---|---|---|
| SSH | 22 | Command line | Yes |
| Telnet | 23 | Command line | No |
| RDP | 3389 | Graphical (Windows) | Yes |
| VNC | 5900 | Graphical (cross-platform) | Weak, tunnel it |

   - Best practice for remote access: use SSH with key-based authentication, disable password login and root login, change the default port, and place the whole thing behind a VPN.

20. **(a) Differentiate between DNS server and caches.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1142 (ET: N/A)]*

Answer: A DNS server is the machine that answers name queries; a DNS cache is the temporary store of answers it has already learned.

| Point | DNS server | DNS cache |
|---|---|---|
| What it is | A service that resolves names to IP addresses | A temporary store of previous answers |
| Where it lives | A dedicated server, ISP resolver or router | Inside the browser, the OS, the resolver or the router |
| Data held | The authoritative zone file, or the full resolution capability | Only recently used records, and only while the TTL lasts |
| Persistence | Permanent, administratively maintained | Temporary; entries expire with the TTL and are lost on flush |
| Answer type | Authoritative if it owns the zone | Always non-authoritative |
| Purpose | To provide resolution for the namespace it serves | To make repeated lookups fast and reduce query traffic |
| Failure effect | Names cannot be resolved at all | Lookups become slower, and stale entries can point to a dead address |

   How they work together
   - A resolver is a DNS server that keeps a cache. On each query it looks in the cache first; only on a miss does it walk the hierarchy from root to TLD to authoritative server, and it then caches what it learns.
   - Caching exists at several levels — browser, operating system, router, ISP resolver — so most queries never leave the user's own machine.
   - Cache problems are flushed with `ipconfig /flushdns` on Windows or `systemd-resolve --flush-caches` on Linux; this is the standard fix after a site's IP address has changed.

21. **What is the difference between DNS server and caches? What is the importance of DNS cache in World Wide Web?** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1189 (ET: N/A)]*

Answer:

Difference between a DNS server and a cache

| Point | DNS server | DNS cache |
|---|---|---|
| Nature | A service that resolves names | A temporary store of already-resolved answers |
| Location | Dedicated server, ISP resolver, or router | Browser, OS, router, resolver |
| Contents | Zone data, or full resolution capability | Only recent records, held for their TTL |
| Lifetime | Permanent | Temporary, expires with the TTL |
| Authority | Authoritative for the zones it owns | Always non-authoritative |
| Purpose | To answer queries for the namespace | To answer repeat queries instantly |

   Importance of the DNS cache to the World Wide Web
   - Speed — a cached lookup takes microseconds; a full walk from root to TLD to authoritative server can take hundreds of milliseconds. Since a single modern web page may reference dozens of hostnames, caching removes a large part of page-load time.
   - Scale — there are billions of DNS queries per second worldwide. Without caching, the 13 root server clusters and the TLD servers would be overwhelmed instantly. Caching is what makes the hierarchy survivable.
   - Reduced bandwidth and cost, especially on expensive international links.
   - Resilience — if an authoritative server briefly fails, cached records keep the site reachable until they expire.
   - Better user experience, and indirectly better search ranking, because page load time is a ranking factor.

   The trade-off
   - Stale data. When a site changes its IP address, cached entries still point to the old one until the TTL expires. Administrators therefore lower the TTL before a planned migration.
   - Cache poisoning — an attacker injects a false record so users are silently sent to a malicious server. DNSSEC, source-port randomisation and query ID randomisation are the defences.
   - Fix for a client: `ipconfig /flushdns` on Windows, `systemd-resolve --flush-caches` on Linux.

22. **Write short notes on DHCP and SMTP.** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1227 (ET: N/A)]*

**What is the DHCP in computer networking? What is the purpose of DHCP in network.** *[BRiCM Assistant Maintenance Engineer; Date: 24 Feburary, 2025 Exam Taker: BRiCM; Exam Type: Written [bitbox it book 41]]*

Answer:

   DHCP (Dynamic Host Configuration Protocol)
   - An application-layer protocol that automatically gives a device joining a network its IP address, subnet mask, default gateway, DNS servers and lease time.
   - Ports: UDP 67 (server) and UDP 68 (client).
   - Works through the `DORA` exchange:
     - Discover — the client broadcasts, looking for a server.
     - Offer — servers reply with an available address and settings.
     - Request — the client broadcasts its acceptance of one offer.
     - Acknowledge — the chosen server confirms and records the binding.
   - Addresses are leased, renewed at T1 (50 percent) and T2 (87.5 percent) of the lease, and returned to the pool when they expire.
   - A relay agent (`ip helper-address`) forwards the broadcast across a router so one server can serve many subnets.
   - Benefits: no manual configuration, no duplicate addresses, central management, efficient reuse of a limited pool.
   - Risks: no authentication, so rogue servers and starvation attacks are possible. DHCP snooping and port security are the defences. If no server answers, a Windows client falls back to an APIPA address in 169.254.0.0/16.

   SMTP (Simple Mail Transfer Protocol)
   - The application-layer protocol used to send and relay email — from the client to its mail server, and from one mail server to the next.
   - Ports: 25 for server-to-server relay, 587 for client submission with STARTTLS, 465 for implicit TLS.
   - It is a push protocol and handles sending only; retrieval uses POP3 (110) or IMAP (143).
   - A session is a simple text dialogue: HELO/EHLO, MAIL FROM, RCPT TO, DATA, then the message ending with a single dot, then QUIT. The server replies with codes such as 250 OK and 550 Rejected.
   - Components: the Mail User Agent (the client program), the Mail Transfer Agent (Postfix, Sendmail, Exchange) and the Mail Delivery Agent that puts the message in the mailbox.
   - Weakness: SMTP by itself does not verify the sender, which is why spam and spoofing are possible. SPF, DKIM and DMARC were added to authenticate the sending domain.

23. **a. What is SQL, b. What is API c. What is recursion d. DNS port number?** *[Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15 [bitbox it book 91-92]]*

Answer:
   - a. SQL (Structured Query Language): A domain-specific standard programming language designed for managing, querying, defining, and manipulating data held in Relational Database Management Systems (RDBMS). Includes DDL (CREATE, ALTER), DML (SELECT, INSERT, UPDATE, DELETE), and DCL (GRANT, REVOKE).
   - b. API (Application Programming Interface): A formalized set of definitions, rules, and communication protocols that enables disparate software systems to interact, exchange data, and leverage each other's functionalities (e.g., RESTful APIs, SOAP, GraphQL).
   - c. Recursion: A computational method where a function solves a problem by calling itself repeatedly on smaller sub-problems until it reaches a terminating base case (e.g., factorial computation, DFS graph traversal).
   - d. DNS Port Number: Port 53. Standard name resolution queries use UDP port 53 for low-latency lookups; zone transfers and responses exceeding 512 bytes use TCP port 53.


24. **A system can successfully ping the public DNS IP 8.8.8.8, but cannot access web domains by name (e.g., website URL). What is the exact DNS/network issue, and how would you diagnose and resolve it step-by-step?** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: The system has healthy Layer 1–3 network connectivity and valid default gateway routing (since pinging 8.8.8.8 succeeds), but lacks operational DNS name resolution at Layer 7.

    - Exact Network Issue:
      The client cannot resolve Fully Qualified Domain Names (FQDNs) to IP addresses. Possible causes:
      - Missing or incorrect DNS server IP configured on the network adapter.
      - DNS server IP is configured but unreachable/timing out.
      - Outbound UDP/TCP port 53 traffic is blocked by a local firewall, router ACL, or ISP.
      - Corrupted local DNS resolver cache.

    - Step-by-Step Diagnosis and Resolution:
      - Step 1: Check Current DNS Configuration
        Run `ipconfig /all` (Windows) or `cat /etc/resolv.conf` (Linux). Verify whether valid DNS server IPs are assigned.
      - Step 2: Test DNS Resolution Directly
        Run `nslookup google.com` or `dig google.com`.
        - If it returns "DNS request timed out" or "Server failed", DNS resolution is failing.
        - Run `nslookup google.com 8.8.8.8` to force query against Google DNS:
          - If it succeeds: The client's configured DNS server is dead.
          - If it fails/times out: Outbound UDP/TCP port 53 is being blocked by a firewall or ISP.
      - Step 3: Flush Local DNS Cache
        Run `ipconfig /flushdns` (Windows) or `systemd-resolve --flush-caches` (Linux) to clear stale or poisoned entries.
      - Step 4: Configure Valid Public DNS
        Manually set or push via DHCP reliable DNS resolvers:
        - Primary DNS: `8.8.8.8` (Google) or `1.1.1.1` (Cloudflare).
        - Secondary DNS: `8.8.4.4` or `1.0.0.1`.
      - Step 5: Verify Resolution
        Ping `google.com` by domain name and open a web browser to confirm web access is restored.

25. **A corporate network pool experiences exhaustion due to a high volume of transient guest devices. What lease duration parameters adjustment resolves this?** *[RAKUB Assistant Network Engineer 05-06-2026]*

    Answer: Reduce the DHCP lease duration for the guest network pool from the typical default (e.g., 24–72 hours or 8 days) to a significantly shorter duration, typically between 1 to 4 hours (e.g., 1–2 hours in high-turnover environments).

    - Why This Resolves Pool Exhaustion:
      - Transient guest users (visitors, clients, delivery personnel) connect briefly and leave the premises.
      - Under standard long lease durations, their allocated IP addresses remain locked and reserved in the DHCP lease table for days after they have left.
      - Shortening the lease duration ensures that when transient devices leave and do not renew at the T1 timer (50% of lease time), the DHCP server expires the lease promptly and returns the IP address to the available free pool for new visitors.

    - Additional Recommended Adjustments:
      - Short Lease Time Configuration: Set guest DHCP scope lease time to 3600 seconds (1 hour) or 7200 seconds (2 hours).
      - Subnet Expansion: Expand the guest subnet pool (e.g., enlarge from a /24 to a /23 or /22 subnet) if physical guest traffic volume exceeds the pool capacity.
      - Enable Aggressive Lease Scavenging: Configure the DHCP server to reclaim abandoned or expired leases immediately.
      - Separate Guest VLAN/Scope: Ensure the guest network has a dedicated DHCP scope isolated from corporate devices.

## Networking Devices (24)


### Networking Devices (Hub, Switch, Router, Bridge, Gateway) (19)

1. **Describe the functions of a Switch and a Router and explain two key differences between these networking devices.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*

Answer:

   Functions of a switch (Layer 2)
   - Learns the MAC address of every device by reading the source address of incoming frames, and stores it against a port in the MAC address table.
   - Forwards each frame only out of the port where the destination MAC lives, instead of flooding it everywhere.
   - Floods a frame out of all ports when the destination MAC is unknown, or when it is a broadcast or multicast.
   - Gives every port its own collision domain, so full-duplex operation is possible and collisions disappear.
   - Runs Spanning Tree Protocol to prevent loops, supports VLANs, port security and QoS on a managed switch.

   Functions of a router (Layer 3)
   - Connects different networks and forwards packets between them using the destination IP address.
   - Builds and maintains a routing table, learned statically or through RIP, OSPF, EIGRP or BGP, and chooses the best path by longest prefix match.
   - Blocks broadcasts, so each interface bounds its own broadcast domain.
   - Performs NAT, DHCP service, ACL filtering, fragmentation and TTL decrement.
   - Rewrites the Layer 2 header at every hop while leaving the IP addresses unchanged.

Two key differences

| Point | Switch | Router |
|---|---|---|
| Layer and address used | Layer 2, forwards on `MAC address` | Layer 3, forwards on `IP address` |
| Domains | Separates collision domains but keeps one broadcast domain | Separates both collision and broadcast domains |

   - Third difference worth stating: a switch connects devices `within` one network, while a router connects `different` networks — which is why a LAN needs a switch and internet access needs a router.

2. **Briefly describe the following network devices: Repeater, Hub, Bridge, Switch and Router.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 325 (ET: BIBM)]*

Answer:

   Repeater — Layer 1
   - Receives a weakened signal, regenerates and retimes it, and sends it on. It extends the distance a segment can cover, for example beyond the 100 m limit of UTP.
   - It has two ports, understands nothing about addresses, and simply amplifies everything — including noise and collisions.

   Hub — Layer 1
   - A multi-port repeater. A frame arriving on one port is sent out of every other port.
   - All ports share one collision domain and one broadcast domain, so it works in half duplex and uses CSMA/CD. Performance collapses as devices are added.
   - Obsolete today; switches replaced hubs entirely.

   Bridge — Layer 2
   - Connects two LAN segments and forwards frames between them based on MAC addresses.
   - It learns which addresses live on which side and filters traffic, so local traffic stays local. This splits the collision domain in two while keeping one broadcast domain.
   - Usually has two ports; a switch is the modern multi-port version.

   Switch — Layer 2
   - A multi-port bridge with hardware forwarding. It learns MAC addresses into a table and sends each frame only to the correct port.
   - Every port is its own collision domain, so full duplex is possible and there are no collisions. All ports remain in one broadcast domain unless VLANs are configured.
   - Managed switches add VLANs, STP, port security, QoS and link aggregation.

   Router — Layer 3
   - Connects different networks and forwards packets using the destination IP address and a routing table.
   - It does not forward broadcasts, so it separates broadcast domains as well as collision domains.
   - Also performs NAT, DHCP, ACL filtering and fragmentation, and runs routing protocols.

Summary

| Device | Layer | Address used | Collision domains | Broadcast domains |
|---|---|---|---|---|
| Repeater | 1 | None | 1 | 1 |
| Hub | 1 | None | 1 | 1 |
| Bridge | 2 | MAC | One per port | 1 |
| Switch | 2 | MAC | One per port | 1 (or one per VLAN) |
| Router | 3 | IP | One per port | One per interface |

3. **How many collision domians are created when you segment a network with a 12-port switch?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*

Answer: A 12-port switch creates `12 collision domains` — one per port.

   Reason
   - A switch gives each port its own dedicated bandwidth and its own collision domain. Two devices on different ports can transmit at the same instant without colliding, because the switch buffers and forwards each frame independently.
   - With full-duplex links there are effectively no collisions at all, but the count of collision domains is still one per port.

   Broadcast domains
   - The same switch creates only `1 broadcast domain`, because a switch forwards broadcasts out of every port. Only a router — or VLANs configured on the switch — can split the broadcast domain.
   - If the 12 ports were divided into 3 VLANs, there would be 12 collision domains and 3 broadcast domains.

Comparison

| Device | Collision domains | Broadcast domains |
|---|---|---|
| 12-port hub | 1 | 1 |
| 12-port switch | `12` | `1` |
| 12-port switch with 3 VLANs | 12 | 3 |
| Router with 12 interfaces | 12 | 12 |

4. **Difference among Switch, Bridge and Router.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 524 (ET: MIST)]*

Answer:

| Point | Bridge | Switch | Router |
|---|---|---|---|
| OSI layer | 2 (Data Link) | 2 (Data Link) | 3 (Network) |
| Address used | MAC | MAC | IP |
| Ports | Usually 2 | Many — 8, 24, 48 | Few, typically 2–8 |
| Forwarding | Software based | Hardware (ASIC), very fast | Software and hardware, slower per packet |
| Purpose | Joins two LAN segments | Connects many devices in one LAN | Connects different networks |
| Collision domain | One per port | One per port | One per interface |
| Broadcast domain | One (shared) | One, or one per VLAN | One per interface — it blocks broadcasts |
| Routing table | No | No (a Layer 3 switch does) | Yes, with RIP, OSPF, BGP |
| NAT / DHCP / firewall | No | No | Yes |
| Speed | Slow | Very fast | Slower, because it inspects Layer 3 |
| Cost | Low | Moderate | High |

   Short summary
   - A bridge is the ancestor: two ports, learns MAC addresses, splits a collision domain.
   - A switch is a multi-port bridge in hardware — it is what every LAN uses today.
   - A router works one layer higher, joining separate networks and stopping broadcasts. It is what connects the LAN to the internet.

5. **Differentiate between Collision Domain and Broadcast Domain in computer network. What is the function of DNS and DHCP?** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 535 (ET: MIST)]*

Answer:

(a) Collision domain vs broadcast domain

| Point | Collision domain | Broadcast domain |
|---|---|---|
| Definition | The set of devices whose frames can collide with each other | The set of devices that receive a broadcast sent by any one of them |
| Layer | Physical / Data Link | Data Link / Network |
| Caused by | Shared medium and half duplex | The nature of a broadcast address |
| Broken by | Switch, bridge, router | Router, or VLANs on a switch |
| Not broken by | Hub, repeater | Hub, switch, bridge |
| Address | — | FF:FF:FF:FF:FF:FF or 255.255.255.255 |
| Effect of being large | Many collisions, retransmissions, poor throughput | Broadcast storms, wasted CPU on every host |

Device summary

| Device | Collision domains | Broadcast domains |
|---|---|---|
| Hub (8 ports) | 1 | 1 |
| Switch (8 ports) | 8 | 1 |
| Switch with 3 VLANs | 8 | 3 |
| Router (4 interfaces) | 4 | 4 |

   (b) Function of DNS
   - Translates domain names into IP addresses (A and AAAA records) and IP addresses back into names (PTR records).
   - Routes email using MX records, supports aliases with CNAME, and distributes load across servers.
   - Works hierarchically — root, TLD, authoritative — and caches answers for the TTL. Port 53, UDP for queries and TCP for zone transfers.

   (c) Function of DHCP
   - Automatically assigns an IP address, subnet mask, default gateway and DNS servers to a device joining the network.
   - Uses the DORA exchange — Discover, Offer, Request, Acknowledge — on UDP ports 67 and 68.
   - Leases addresses for a limited time and reuses them, removing manual configuration and duplicate-address errors.

6. **Write down the difference between gateway and firewall.** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 476 (ET: N/A)]*

Answer:

| Point | Gateway | Firewall |
|---|---|---|
| Purpose | Connects two networks that use different protocols or architectures, translating between them | Controls and filters traffic to protect a network from unauthorised access |
| Main job | Connectivity and protocol conversion | Security enforcement |
| OSI layer | Can operate at all seven layers | Layer 3 and 4 for a packet filter, up to Layer 7 for an NGFW or WAF |
| Traffic handling | Passes traffic through, converting formats | Permits or denies traffic against a rule set |
| Decision basis | Protocol and address translation rules | Source, destination, port, protocol, state, and content |
| Direction | Usually bidirectional pass-through | Inspects both directions, blocking what is not allowed |
| Examples | Default gateway (router), VoIP gateway (IP to PSTN), email gateway, API gateway | Packet filter, stateful firewall, proxy firewall, NGFW, WAF |
| Without it | Two dissimilar networks cannot communicate | The network is exposed to attack |

   Relationship
   - They are complementary, not alternatives. A gateway makes communication possible; a firewall decides which of that communication is allowed.
   - In practice a single box often does both: a home router is a gateway (NAT to the ISP) and a firewall (blocking unsolicited inbound traffic) at the same time. In an enterprise a "security gateway" or UTM device combines routing, NAT, firewall, IPS and content filtering.

7. **What is gateway? Is router and gateway have any difference?** *[BEPZA Programmer 03.11.2023 compact it 562 (ET: N/A)]*

Answer:

   What is a gateway
   - A gateway is a device that joins two networks that use different protocols, architectures or data formats, and translates between them so they can communicate.
   - It can operate at any layer of the OSI model, up to Layer 7, because full protocol conversion may need the payload to be rewritten.
   - Examples: a VoIP gateway between an IP network and the PSTN, an email gateway between SMTP and a proprietary mail system, an IoT gateway between Zigbee sensors and the internet, and an API gateway in front of microservices.
   - The `default gateway` on a PC is a special, common case: it is simply the router the host sends traffic to when the destination is outside its own subnet.

   Is there a difference from a router?
   - Yes. Every router is a kind of gateway, but not every gateway is a router.

| Point | Router | Gateway |
|---|---|---|
| Primary job | Forward packets between networks by IP address | Translate between different protocols or architectures |
| Requirement | Both networks must use the same protocol suite (IP) | The networks may use entirely different protocols |
| OSI layer | Layer 3 | Any layer, up to Layer 7 |
| Complexity | Reads the IP header only | May rewrite the entire message |
| Speed | Fast, hardware assisted | Slower, because of translation |
| Example | Joining 192.168.1.0/24 to 10.0.0.0/8 | Joining an IP network to the PSTN |

   Why the terms are used interchangeably
   - In an IP-only world, the device you send off-network traffic to is a router, and it is conventionally called the "default gateway". So in everyday networking the two words describe the same box. The distinction only becomes real when actual protocol translation is involved.

8. **অথবা, (ক) ডেটা ট্রান্সমিশনে Router ও Gateway এর মধ্যে কোনটি অধিকতর সুবিধাজনক-মতামত ব্যক্ত করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 615 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Which is more advantageous for data transmission, a router or a gateway?

   The short answer
   - For ordinary data transmission on an IP network, a `router is more advantageous`. A gateway is only preferable when the two networks genuinely speak different protocols.

Reasons a router is better for normal transmission

| Point | Router | Gateway |
|---|---|---|
| Speed | Very fast — reads only the IP header, and forwarding is done in hardware | Slower — may have to parse and rewrite the whole message |
| Complexity | Simple and well standardised | Complex, often application specific |
| Cost | Lower | Higher |
| Scalability | Handles millions of packets per second | Becomes a bottleneck under load |
| Reliability | Mature protocols, well understood failure modes | More moving parts, more failure points |
| Standardisation | Universal — IP, OSPF, BGP | Often proprietary to the pair of protocols involved |

   When a gateway is the better choice
   - The two networks use different protocol suites, for example an IP network and the PSTN, or a Zigbee sensor network and the internet. A router simply cannot do this.
   - Data format conversion is required, such as an email gateway or a protocol translator between an old mainframe system and a modern one.
   - Application-layer inspection or mediation is needed, as with an API gateway or a security gateway.

   Conclusion
   - If both networks speak IP — which is almost always the case today — use a router: it is faster, cheaper, simpler and more scalable.
   - Use a gateway only where translation is unavoidable, accepting the performance cost as the price of connectivity that would otherwise be impossible.
   - In practice modern devices blur the line: a single enterprise box routes, does NAT, filters and translates, so the real design question is which functions you enable rather than which device you buy.

9. **Write the Difference among Network Switch, Hub and Router.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1023 (ET: N/A)], [DESCO Sub-Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)], [BMA Signal Assistant Engineer (Computer) 2021 compact it 933 (ET: BUET)]*

Answer:

| Point | Hub | Switch | Router |
|---|---|---|---|
| OSI layer | 1 — Physical | 2 — Data Link | 3 — Network |
| Address used | None | MAC address | IP address |
| Forwarding | Broadcasts to all ports | Sends only to the correct port | Routes between networks by best path |
| Intelligence | None | Learns a MAC address table | Maintains a routing table |
| Collision domains | 1 for the whole device | One per port | One per interface |
| Broadcast domains | 1 | 1 (or one per VLAN) | One per interface |
| Duplex | Half only | Full duplex | Full duplex |
| Bandwidth | Shared among all ports | Dedicated per port | Depends on the link |
| Security | None — every device sees every frame | Better, frames go only where needed | Best — ACLs, NAT, firewall |
| Speed | Slowest | Very fast (hardware ASIC) | Slower per packet, more processing |
| Cost | Cheapest | Moderate | Highest |
| Use | Obsolete | Connects devices within a LAN | Connects different networks, LAN to internet |

   In one line each
   - Hub — a dumb repeater that shouts everything to everyone.
   - Switch — learns who is where and speaks only to the right port.
   - Router — knows about whole networks and finds the path between them.

10. **(iii) Router and Gateway এর ফাংশন লিখুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 789 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

   Functions of a router
   - Forwards packets between different networks using the destination IP address.
   - Maintains a routing table, learned statically or through RIP, OSPF, EIGRP or BGP, and selects the best path by longest prefix match.
   - Determines the path — choosing the best of several possible routes by metric.
   - Blocks broadcasts, so each interface is a separate broadcast domain.
   - Performs NAT, translating private addresses to a public one.
   - Acts as a DHCP server, handing out addresses on the LAN.
   - Filters traffic with access control lists, and often includes firewall functions.
   - Fragments packets that exceed the next link's MTU, and decrements the TTL to kill looping packets.
   - Rewrites the Layer 2 header at every hop while leaving the IP header addresses unchanged.

   Functions of a gateway
   - Connects two networks that use different protocols or architectures, and translates between them.
   - Converts data formats, character sets and message structures where required.
   - Can operate at every layer up to Layer 7, since full conversion may require rewriting the payload.
   - Acts as the entry and exit point for a network — the `default gateway` is the router a host uses for anything outside its own subnet.
   - Often adds security functions: filtering, authentication and logging at the network boundary.
   - Examples: VoIP gateway (IP to PSTN), email gateway, IoT gateway, API gateway, payment gateway.

   Relationship
   - Every router is a gateway, but a gateway may do far more than route: it may translate protocols entirely. On an all-IP network the two words are used for the same device.

11. **Write down the difference between Hub and Switch.** *[DMLC Assistant Teacher (ICT) 2021 compact it 825 (ET: N/A)]*

Answer:

| Point | Hub | Switch |
|---|---|---|
| OSI layer | 1 — Physical | 2 — Data Link |
| Address used | None | MAC address |
| Frame handling | Broadcasts to every port | Forwards only to the destination port |
| Intelligence | None; it is a multi-port repeater | Learns and stores a MAC address table |
| Collision domain | One for the whole device | One per port |
| Duplex | Half duplex only, uses CSMA/CD | Full duplex, so no collisions |
| Bandwidth | Shared — a 100 Mbps hub with 10 users gives about 10 Mbps each | Dedicated — every port gets the full 100 Mbps |
| Security | Poor; any device can sniff all traffic | Better; frames go only where they are needed |
| Performance | Falls sharply as devices are added | Stays high |
| Cost | Cheaper | Slightly more expensive |
| Status | Obsolete | Standard in every network today |

   Example
   - On a 100 Mbps hub with 10 active users, all 10 share one 100 Mbps collision domain, so each gets roughly 10 Mbps and collisions are constant.
   - On a 100 Mbps switch, each of the 10 users has a private 100 Mbps full-duplex link and there are no collisions at all.

12. **Wi-Fi access point বলতে কী বুঝানো হয়? Router and Switch -এর মধ্যে পার্থক্য লিখুন।** *[41th BCS 2021 compact it 883 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

   What is a Wi-Fi access point
   - An access point (AP) is a device that creates a wireless LAN and lets Wi-Fi clients join a wired network. It is the bridge between the radio side (802.11) and the cable side (Ethernet).
   - It broadcasts an SSID, authenticates clients with WPA2 or WPA3, and converts wireless frames into Ethernet frames and back.
   - It works at Layer 2 and is effectively a wireless switch port; it does not route.
   - Types: standalone (configured individually), controller-based (managed centrally in an enterprise), and mesh (APs relay for each other). Most are powered over Ethernet (PoE).
   - Multiple APs on different channels give roaming coverage across a building, and clients hand over between them.
   - A home "Wi-Fi router" is really three devices in one box: a router, a switch and an access point.

Router vs Switch

| Point | Switch | Router |
|---|---|---|
| OSI layer | 2 — Data Link | 3 — Network |
| Address used | MAC | IP |
| Purpose | Connects devices within one network | Connects different networks |
| Table kept | MAC address table | Routing table |
| Broadcast domain | One (or one per VLAN) | One per interface — it blocks broadcasts |
| Ports | Many (24, 48) | Few |
| Speed | Very fast, hardware forwarding | Slower, more processing per packet |
| Extra functions | VLANs, STP, port security | NAT, DHCP, ACL, firewall, routing protocols |
| Placement | Inside the LAN | At the network boundary |
| Cost | Lower | Higher |

13. **হাব, সুইচ ও রাউটার এর মধ্যে পার্থক্য লিখ।** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 947 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.)

| Point | Hub | Switch | Router |
|---|---|---|---|
| OSI layer | 1 — Physical | 2 — Data Link | 3 — Network |
| Address used | None | MAC address | IP address |
| Forwarding | Sends to every port | Sends only to the destination port | Routes between networks |
| Intelligence | None | Learns a MAC table | Maintains a routing table |
| Collision domain | 1 total | One per port | One per interface |
| Broadcast domain | 1 | 1 (or per VLAN) | One per interface |
| Duplex | Half only | Full | Full |
| Bandwidth | Shared | Dedicated per port | Depends on the link |
| Security | None | Moderate | Highest — ACL, NAT, firewall |
| Cost | Lowest | Moderate | Highest |
| Use | Obsolete | Building a LAN | Joining LAN to internet, or LAN to LAN |

   Simple summary
   - Hub — repeats everything to everyone, wasting bandwidth.
   - Switch — learns which device is on which port and delivers precisely.
   - Router — connects entire networks and chooses the best path between them.

14. **(c) Briefly describe three devices using which different LANs can be connected.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1030 (ET: N/A)]*

Answer: Three devices used to connect different LANs together.

   1. Bridge (Layer 2)
   - Connects two LAN segments that use the same protocol, and forwards frames between them based on MAC addresses.
   - It learns which addresses are on each side and filters local traffic, so only frames destined for the other side cross.
   - Effect: splits the collision domain in two but keeps a single broadcast domain.
   - Suitable when two segments of the same network need to be joined and local traffic kept local.

   2. Switch (Layer 2)
   - A multi-port bridge implemented in hardware. It connects many devices and many segments, forwarding each frame only to the correct port using its MAC address table.
   - Every port is its own collision domain, and full duplex removes collisions entirely.
   - With VLANs it can also create several logical LANs on one physical switch, which are then joined by a router.
   - Suitable for connecting LAN segments within one building at high speed.

   3. Router (Layer 3)
   - Connects LANs that are on different IP networks, forwarding packets by IP address using a routing table.
   - It blocks broadcasts, so each connected LAN keeps its own broadcast domain — this is what stops a broadcast storm in one LAN from affecting the others.
   - It can also join networks over a WAN link, and it adds NAT, DHCP and ACL filtering.
   - Suitable for connecting LANs in different buildings, cities, or with different addressing.

   Also worth mentioning
   - Gateway — needed when the two LANs use different protocol suites, since it translates between them.
   - Repeater or hub (Layer 1) — extends a segment but does not really "connect LANs"; it merely enlarges one.

| Device | Layer | Joins | Separates broadcasts |
|---|---|---|---|
| Bridge | 2 | Two segments of one LAN | No |
| Switch | 2 | Many segments and devices | No (yes with VLANs) |
| Router | 3 | Different IP networks | Yes |

15. **(ক) Hub এবং Switch কী? কোনটির ব্যবহার সুবিধাজনক সপক্ষে যুক্তি দিন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1098 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

   What is a hub
   - A Layer 1 device — a multi-port repeater. A frame arriving on one port is regenerated and sent out of every other port.
   - It has no intelligence, keeps no address table, and cannot tell one device from another.
   - All ports share one collision domain and one broadcast domain, so it must run half duplex with CSMA/CD.

   What is a switch
   - A Layer 2 device — a multi-port bridge implemented in hardware. It learns the MAC address behind each port and forwards a frame only to the port where its destination lives.
   - Every port is a separate collision domain, so full-duplex operation is possible and collisions disappear.
   - Managed switches add VLANs, STP, port security and QoS.

   Which is preferable, and why — the `switch`, decisively

   - Bandwidth. A 100 Mbps hub with 10 users shares one 100 Mbps pipe, so each user gets roughly 10 Mbps. On a switch each user has a private 100 Mbps full-duplex link.
   - Collisions. A hub's single collision domain means constant collisions and retransmissions as users increase; a switch has none.
   - Security. On a hub every device receives every frame, so any machine can sniff passwords. A switch sends frames only where they belong.
   - Scalability. Hub performance collapses beyond a handful of active users; a switch stays fast.
   - Features. VLANs, QoS, link aggregation and port security exist only on switches.
   - Cost. Switches are now so cheap that hubs have no price advantage at all, and hubs are effectively no longer manufactured.

   - The only argument ever made for a hub is that it repeats all traffic to all ports, which is occasionally convenient for packet capture — and even that is now done with a switch's port-mirroring (SPAN) feature.
   - Conclusion: use a switch in every practical situation.

16. **Difference among HUB, Switch and Router.** *[DESCO Assistant Engineer (CSE) 2019 compact it 1119 (ET: BUET)]*

Answer:

| Point | Hub | Switch | Router |
|---|---|---|---|
| OSI layer | 1 — Physical | 2 — Data Link | 3 — Network |
| Address used | None | MAC | IP |
| How it forwards | Floods every port | Consults a learned MAC table | Consults a routing table |
| Collision domains | 1 | One per port | One per interface |
| Broadcast domains | 1 | 1 (or one per VLAN) | One per interface |
| Duplex | Half only | Full | Full |
| Bandwidth per user | Shared | Dedicated | Depends on the link |
| Filtering | None | By MAC | By IP, port, protocol (ACL) |
| Extra features | None | VLAN, STP, port security, QoS | NAT, DHCP, firewall, routing protocols |
| Connects | Devices in one segment | Devices in one LAN | Different networks |
| Speed | Slowest | Fastest (ASIC) | Slower per packet |
| Cost | Lowest | Moderate | Highest |
| Status | Obsolete | Standard | Essential for internet access |

17. **(a) What are the difference among Hub, Switch and Routers?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1144 (ET: N/A)]*

Answer:

| Point | Hub | Switch | Router |
|---|---|---|---|
| OSI layer | 1 — Physical | 2 — Data Link | 3 — Network |
| Decision based on | Nothing; it just repeats | MAC address | IP address |
| Table maintained | None | MAC address table | Routing table |
| Traffic sent to | All ports | Only the destination port | The best next hop towards the destination network |
| Collision domain | One for the device | One per port | One per interface |
| Broadcast domain | One | One (VLANs can split it) | One per interface — blocks broadcasts |
| Duplex | Half duplex, CSMA/CD | Full duplex, no collisions | Full duplex |
| Security | None; everyone sees everything | Frames go only where needed | ACLs, NAT, firewall |
| Typical use | Obsolete | Building the LAN | Connecting LAN to internet or LAN to LAN |
| Cost | Lowest | Moderate | Highest |

   Practical illustration
   ```
   Internet
      |
   [ROUTER]        <- joins the LAN to the internet, blocks broadcasts, does NAT
      |
   [SWITCH]        <- connects all internal devices, one collision domain per port
    / | \
   PC PC PC
   ```
   - A hub would sit where the switch is, but would share bandwidth and let every PC see every frame — which is why it is no longer used.

18. **Difference between Router and Switch.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1151 (ET: KUET)]*

Answer:

| Point | Switch | Router |
|---|---|---|
| OSI layer | 2 — Data Link | 3 — Network |
| Address used | MAC address | IP address |
| Table kept | MAC address table | Routing table |
| Purpose | Connects devices within the same network | Connects different networks |
| Broadcast handling | Forwards broadcasts to all ports | Blocks broadcasts |
| Broadcast domain | One (or one per VLAN) | One per interface |
| Ports | Many — 8, 24, 48 | Few — 2 to 8 |
| Speed | Very fast, hardware ASIC forwarding | Slower, more processing per packet |
| Protocols run | STP, VLAN (802.1Q), LACP | RIP, OSPF, EIGRP, BGP |
| Extra functions | Port security, QoS, link aggregation | NAT, DHCP, ACL, firewall, VPN |
| Placement | Inside the LAN | At the boundary of the network |
| Cost | Lower | Higher |
| WAN support | No | Yes |

   Key point
   - A switch works `inside` a network; a router works `between` networks. That single distinction explains almost every other difference in the table — the addresses used, the tables kept, the handling of broadcasts and the placement in the topology.
   - A Layer 3 switch blurs the line: it does hardware routing between VLANs, combining switch speed with basic router function, but it still lacks WAN interfaces and the full feature set of a router.

19. **Describe about Hub, Switch and Router.** *[BPDB Assistant Engineer (CSE) 2018 compact it 1214 (ET: N/A)]*

**Two math from data communication (forget it)** *[BRiCM Assistant Maintenance Engineer; Date: 24 Feburary, 2025 Exam Taker: BRiCM; Exam Type: Written [bitbox it book 42]]*

Answer:

   Hub — Layer 1
   - A multi-port repeater. Any frame received on one port is regenerated and sent out of every other port, with no examination of addresses.
   - All ports share one collision domain and one broadcast domain, so it must work in half duplex using CSMA/CD, and bandwidth is shared among all users.
   - No intelligence, no filtering, no security — every device sees every frame.
   - Types were passive, active and intelligent. It is obsolete today, completely replaced by switches.

   Switch — Layer 2
   - A multi-port bridge built in hardware. It reads the source MAC address of every incoming frame and records which port it came from, building a MAC address table.
   - A frame is then forwarded only out of the port where its destination lives. Unknown, broadcast and multicast frames are flooded.
   - Each port is its own collision domain with dedicated bandwidth, and full duplex means no collisions at all.
   - Forwarding methods: store-and-forward (checks the CRC first, safest), cut-through (fastest) and fragment-free.
   - Managed switches add VLANs to split broadcast domains, Spanning Tree Protocol to prevent loops, port security, QoS and link aggregation.

   Router — Layer 3
   - Connects different networks and forwards packets between them using the destination IP address and a routing table, choosing the best path by longest prefix match.
   - Routes are learned statically or dynamically through RIP, OSPF, EIGRP or BGP.
   - It does not forward broadcasts, so every interface bounds a separate broadcast domain — this is what stops a broadcast storm spreading.
   - Additional functions: NAT, DHCP server, ACL filtering, VPN termination, fragmentation and TTL decrement.
   - It rewrites the Layer 2 frame at each hop while leaving the IP addresses untouched, which is why the IP header identifies the endpoints and the MAC header identifies only the current hop.

   ```
   Internet --- [ROUTER] --- [SWITCH] --- PC, PC, PC, Printer
                Layer 3       Layer 2
                IP, NAT       MAC, VLAN
   ```

### Off-topic / Misplaced (4)

1. **(c) Define context switch with proper example.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 73]]*

Answer:
   A Context Switch is the administrative procedure in an Operating System where the state (context) of currently executing process $P_1$ is saved into its Process Control Block (PCB), and the previously saved state of another process $P_2$ is loaded into CPU registers so that execution can seamlessly resume.

   Key Points:
   - Context switch is pure computational overhead as no useful user work is performed during the switch.
   - Context includes Program Counter (PC), CPU registers, memory management information, and process status flags.

   Example:
   In a Round Robin CPU scheduling system with a 10 ms time quantum:
   - Process $P_1$ runs for 10 ms until the timer interrupt fires.
   - The OS kernel saves $P_1$'s register values and execution pointer into $PCB_1$.
   - The CPU scheduler selects process $P_2$ from the ready queue, loads register states from $PCB_2$, and jumps to $P_2$'s Program Counter.

2. **(ক) একটি বিদ্যালয়ে প্রত্যেকে ১০পয়সা করে চাঁদা দিলে ৯০ টাকা হয়।কতজন শিক্ষার্থী ছিলো?** *[Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15 [bitbox it book 92]]*
(খ) a+b=7, ab=10 হলে (1/a^2 + 1/b^2) এর মান কত? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [bitbox it book 92]__

Answer:
   (ক)
   - মোট চাঁদার পরিমাণ = ৯০ টাকা = $90 	imes 100 = 9000$ পয়সা।
   - প্রত্যেকের চাঁদা = ১০ পয়সা।
   - অতএব, মোট শিক্ষার্থীর সংখ্যা = $rac{9000}{10} =$ ৯০০ জন।

   (খ)
   - দেওয়া আছে: $a + b = 7$ এবং $ab = 10$
   $$\frac{1}{a^2} + \frac{1}{b^2} = \frac{a^2 + b^2}{a^2 b^2} = \frac{(a + b)^2 - 2ab}{(ab)^2}$$
   - মান বসিয়ে:
   $$= \frac{7^2 - 2(10)}{10^2} = \frac{49 - 20}{100} = \frac{29}{100} = 0.29$$
   - নির্ণেয় মান: $\frac{29}{100}$ (বা ০.২৯)।

3. **(ক) চীন, যুক্তরাষ্ট্র, জাপান ও কানাডা এদের মধ্যে কে G-7 এর সদস্য নয়।** *[Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15 [bitbox it book 92]]*
(খ) chat gpt এর প্রতিষ্ঠাতা কে? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [bitbox it book 92]__

(গ) Nam, Asian, oic এর মধ্যে বাংলাদেশ কোনটির সদস্য নয়। __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [bitbox it book 92]__

(ঘ) বিমসটেক এর চেয়ারম্যান কোন দেশ এবং এর সদস্য সংখ্যা কয়টি? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [bitbox it book 92]__

(ঙ) নির্বাচন সংস্কার কমিশন ও সংবিধান সংস্কার কমিশনের প্রধান কে? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [bitbox it book 92]__

(চ) প্রতিবাদী তারুণ্যের জন্য ২১ শে পদক পেয়েছেন কে? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [bitbox it book 92]__

(ছ) wisi কোন দেশের উপজাতি? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [bitbox it book 92]__

(জ) নির্বাচন কমিশন সংবিধানের কত নং অনুচ্ছেদ এবং নির্বাচন কমিশন নিয়োগ দেন কে তার নাম। __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [bitbox it book 92]__

(ঝ) বাংলাদেশ মহিলা ফুটবল দল আন্তর্জাতিক কোন টুর্নামেন্ট এর জন্য নির্বাচিত হয়েছেন? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [bitbox it book 92]__

Answer:
   - (ক) চীন G-7 এর সদস্য নয় (G-7 সদস্য: যুক্তরাষ্ট্র, কানাডা, জাপান, যুক্তরাজ্য, ফ্রান্স, জার্মানি, ইতালি)।
   - (খ) ChatGPT তৈরি করেছে কৃত্রিম বুদ্ধিমত্তা গবেষণা প্রতিষ্ঠান OpenAI (প্রতিষ্ঠাতাদের মধ্যে স্যাম অল্টম্যান, গ্রেগ ব্রকম্যান, ইলন মাস্ক প্রমুখ উল্লেখযোগ্য)।
   - (গ) বাংলাদেশ ASEAN (আসিয়ান)-এর সদস্য নয় (বাংলাদেশ NAM ও OIC-এর সদস্য)।
   - (ঘ) বিমসটেক (BIMSTEC)-এর সদস্য রাষ্ট্র ৭টি (বাংলাদেশ, ভুটান, ভারত, মায়ানমার, নেপাল, শ্রীলঙ্কা ও থাইল্যান্ড)।
   - (ঙ) নির্বাচন ব্যবস্থা সংস্কার কমিশনের প্রধান: ড. বদিউল আলম মজুমদার; সংবিধান সংস্কার কমিশনের প্রধান: অধ্যাপক আলী রীয়াজ।
   - (চ) ২০২৫ সালের একুশে পদক ও জাতীয় স্বীকৃতিতে বৈষম্যবিরোধী ছাত্র আন্দোলনের তরুণ ও শহীদদের আত্মত্যাগ বিশেষভাবে সম্মানিত হয়েছে।
   - (ছ) উইঘুর (Uighur) চীনের জিনজিয়াং প্রদেশের প্রধান মুসলিম সংখ্যালঘু সম্প্রদায়।
   - (জ) বাংলাদেশ সংবিধানের ১১৮ নং অনুচ্ছেদ অনুযায়ী প্রধান নির্বাচন কমিশনার ও অন্যান্য নির্বাচন কমিশনারদের রাষ্ট্রপতি নিয়োগ প্রদান করেন।
   - (ঝ) বাংলাদেশ জাতীয় নারী ফুটবল দল সাফ নারী চ্যাম্পিয়নশিপ (SAFF Women's Championship) এবং এএফসি উইমেন্স এশিয়ান কাপ বাছাইপর্বের জন্য নির্বাচিত হয়েছে।

4. **(ক) থ্রি জিরো তত্ত্বের উদ্ভাবক কে? সংক্ষেপে লিখ।** *[Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15 [bitbox it book 92]]*
(খ) STP কত সালে প্রনয়ন করা হয়? এর সাথে মেট্রোরেলের সম্পর্ক কি? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [bitbox it book 92]__

Answer:
   - (ক) থ্রি জিরো তত্ত্বের (3 Zero Theory) প্রবক্তা শান্তিতে নোবেলজয়ী অর্থনীতিবিদ অধ্যাপক ড. মুহাম্মদ ইউনূস।
     তত্ত্বটির মূল ৩টি লক্ষ্য হলো:
     1. Zero Poverty (শূন্য দারিদ্র্য)
     2. Zero Unemployment (শূন্য বেকারত্ব - যুবসমাজকে চাকরিপ্রার্থীর বদলে উদ্যোক্তা হিসেবে গড়ে তোলা)
     3. Zero Net Carbon Emission (শূন্য কার্বন নিঃসরণ - পরিবেশবান্ধব টেকসই পৃথিবী গঠন)।
   - (খ) স্ট্র্যাটেজিক ট্রান্সপোর্ট প্ল্যান (STP) ২০০৫ সালে ২০ বছর মেয়াদে প্রণয়ন করা হয় (পরবর্তীতে ২০১৫ সালে RSTP সংশোধিত হয়)।
     সম্পর্ক: ঢাকা মহানগরীর তীব্র যানজট নিরসনে STP-এর সুপারিশের ভিত্তিতেই কৌশলগত গণপরিবহন ব্যবস্থা হিসেবে ম্যাস র‍্যাপিড ট্রানজিট (MRT বা মেট্রোরেল নেটওয়ার্কের ৫টি রুট) নির্মাণের মহাপরিকল্পনা গৃহীত ও বাস্তবায়ন করা হয়।

### Network Topology (1)

1. **What is the topology in data communication? What are the differences between Bus, Ring, Tree & star topology?** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 515]]*

Answer:
   Network Topology refers to the schematic layout and geometric arrangement of connected nodes (computers, printers) and communication links in a data communication network.

Comparison of Network Topologies:

| Feature | Bus Topology | Ring Topology | Star Topology | Tree Topology |
|---|---|---|---|---|
| Architecture | Nodes connected along a single linear central backbone cable | Nodes connected in a closed circular loop with unidirectional/bidirectional flow | All nodes connected individually to a central hub/switch | Hierarchical tree-like structure combining multiple star topologies on a bus backbone |
| Central Device | None (uses terminators at cable ends) | None (uses token passing) | Central Switch / Hub | Root switch / Concentrator |
| Single Point of Failure | Backbone cable failure brings down entire network | Single node or link failure breaks the whole loop | Central switch failure downs the network; individual cable fault affects only that node | Root node or backbone failure isolates entire branch subtrees |
| Scalability & Installation | Easy to install; difficult to troubleshoot when scaled | Easy to install; reconfiguration disrupts network | Very easy to add/remove devices without affecting others | Highly scalable for large corporate networks |
| Data Collision | High collision risk; uses CSMA/CD | No collisions due to token-based transmission | Minimal collision (switches manage collision domains) | Low collision within switched branch segments |

## Transport Layer (TCP & UDP) (22)

1. **A client needs to send 4000\text{ bytes} of data to a database server. The client divides the data into packets of 500\text{ bytes} each. The sequence number of the first packet is 3001. After 2500\text{ bytes} have been successfully sent, 2 packets are lost/failed. Assuming TCP cumulative ACK, complete the following table:** [BSCCPL AME 21-08-2026 (BUET)]

| SL | Client Packet Sequence No. | DB Server Sequence No. | ACK Sequence No. |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |

Assumption: The first 5 packets (2500\text{ bytes}) are sent successfully. Packets 6 and 7 are lost, while packet 8 arrives. The server sends a cumulative ACK for the next byte it is expecting. Find the missing values in the table.

   Answer:

   Setting up the numbering
   - Total data = 4000 bytes ÷ 500 = `8 packets`. Sequence number = first byte of that segment, so each packet's seq is 500 higher than the last (starting at 3001).
   - ACK = last byte received + 1 (cumulative ACK = "next byte I expect"). The server only ACKs, never sends data, so its own sequence number (`y`) never advances.

Completed table

| SL | Client Packet Sequence No. | DB Server Sequence No. | ACK Sequence No. |
|---|---|---|---|
| 1 | 3001 (bytes 3001–3500) | y | 3501 |
| 2 | 3501 (bytes 3501–4000) | y | 4001 |
| 3 | 4001 (bytes 4001–4500) | y | 4501 |
| 4 | 4501 (bytes 4501–5000) | y | 5001 |
| 5 | 5001 (bytes 5001–5500) | y | 5501 |
| 6 | 5501 (bytes 5501–6000) — `LOST` | — | no ACK sent |
| 7 | 6001 (bytes 6001–6500) — `LOST` | — | no ACK sent |
| 8 | 6501 (bytes 6501–7000) — arrives | y | `5501` (duplicate ACK) |

   Key rows: rows 1-5 arrive in order, each ACK advancing by 500 to 5501. Rows 6-7 never arrive, so no ACK. Row 8 arrives out of order — since ACK is cumulative and 5501-6500 is missing, the server repeats `ACK 5501` (`duplicate ACK`) and buffers packet 8.

   What happens next: three duplicate ACKs trigger `fast retransmit` — client resends packet 6 (seq 5501); server can now ACK up to 6001 (6001-6500 still missing). After packet 7 is retransmitted, the server has bytes 3001-7000 complete (including buffered packet 8) and sends `ACK 7001`.

| Retransmission | Client sends | Server ACK |
|---|---|---|
| 1st | seq 5501 | 6001 |
| 2nd | seq 6001 | `7001` (all 4000 bytes received) |

   - The final ACK of 7001 confirms 3001 + 4000 = 7001, so the whole 4000 bytes have been delivered.
   - With SACK (Selective Acknowledgement) enabled, the server could have told the sender in row 8 that it already had 6501–7000, so only the two genuinely missing segments would be resent. Plain cumulative ACK cannot express that.

2. **(b) Distinguish between TCP and UDP protocols.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 886 (ET: N/A)], [Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)], [BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 694 (ET: N/A)]*

Answer:

| Point | TCP | UDP |
|---|---|---|
| Full form | Transmission Control Protocol | User Datagram Protocol |
| Connection | Connection-oriented — three-way handshake first | Connectionless — just send |
| Reliability | Reliable; lost data is retransmitted | Unreliable; no retransmission |
| Acknowledgement | Yes, every segment is acknowledged | No |
| Ordering | Guaranteed, using sequence numbers | Not guaranteed; datagrams may arrive out of order |
| Error control | Checksum plus retransmission | Checksum only; a bad datagram is discarded |
| Flow control | Yes, sliding window | No |
| Congestion control | Yes — slow start, congestion avoidance | No |
| Header size | 20 bytes minimum (up to 60 with options) | 8 bytes, fixed |
| Speed | Slower, because of the overhead | Faster |
| Overhead | High | Very low |
| Data unit | Segment | Datagram |
| Broadcast / multicast | Not supported | Supported |
| Use when | Data must arrive complete and in order | Speed matters more than perfection |
| Examples | HTTP, HTTPS, FTP, SMTP, SSH, Telnet | DNS, DHCP, TFTP, SNMP, VoIP, streaming, online games |

   Summary
   - TCP is like registered post: slower, but you get a delivery confirmation and nothing is lost.
   - UDP is like an ordinary postcard: fast and cheap, but there is no guarantee it arrives.
   - A missing byte in a bank transfer is unacceptable, so TCP is used. A missing frame in a live video is barely noticed, and waiting for it would be worse than losing it, so UDP is used.

3. **Show the pictorial representation of TCP 3-way handshaking protocol for establishing a connection between a server and a client.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1339 (ET: N/A)]*

Answer: TCP establishes a connection with a three-way handshake before any data is sent, so that both sides agree on initial sequence numbers and confirm the other side is ready.

   Pictorial representation
   ```
      CLIENT                                        SERVER
         |                                             |
         |   1. SYN                                    |
         |     seq = x   (client's ISN)                |
         |     SYN flag = 1                            |
         |-------------------------------------------->|
         |                                             |
         |   2. SYN + ACK                              |
         |     seq = y   (server's ISN)                |
         |     ack = x + 1                             |
         |     SYN = 1, ACK = 1                        |
         |<--------------------------------------------|
         |                                             |
         |   3. ACK                                    |
         |     seq = x + 1                             |
         |     ack = y + 1                             |
         |     ACK = 1                                 |
         |-------------------------------------------->|
         |                                             |
         |============ CONNECTION ESTABLISHED =========|
         |            data transfer begins             |
   ```

   The three steps
   - Step 1 — SYN. The client picks a random initial sequence number x and sends a segment with the SYN flag set. It also advertises its window size and MSS. The client moves to SYN-SENT.
   - Step 2 — SYN + ACK. The server picks its own random ISN y, acknowledges the client's SYN with ack = x + 1, and sets both SYN and ACK flags. The server moves to SYN-RECEIVED.
   - Step 3 — ACK. The client acknowledges the server's SYN with ack = y + 1. Both sides move to ESTABLISHED, and data can flow.

   Why three steps and not two
   - Both directions must be synchronised. Step 1 and step 2 open and confirm the client-to-server direction; step 2 and step 3 open and confirm the server-to-client direction. Two messages could only synchronise one direction.
   - Random ISNs prevent an old, delayed segment from a previous connection being mistaken for current data, and make blind spoofing much harder.

   Related points
   - Closing the connection takes four steps (FIN, ACK, FIN, ACK), because each direction is closed independently.
   - The SYN flood attack exploits this handshake: the attacker sends many SYNs and never sends the final ACK, filling the server's half-open connection table. SYN cookies are the standard defence.

4. **What is the deference between TCP and UDP?** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*

Answer:

| Point | TCP | UDP |
|---|---|---|
| Connection | Connection-oriented (three-way handshake) | Connectionless |
| Reliability | Reliable — retransmits lost data | Unreliable — no retransmission |
| Acknowledgement | Yes | No |
| Ordering | Guaranteed by sequence numbers | Not guaranteed |
| Flow control | Yes, sliding window | No |
| Congestion control | Yes | No |
| Header | 20 bytes minimum | 8 bytes fixed |
| Speed | Slower | Faster |
| Data unit | Segment | Datagram |
| Broadcast | Not supported | Supported |
| Examples | HTTP, HTTPS, FTP, SMTP, SSH | DNS, DHCP, TFTP, SNMP, VoIP, video streaming |

   - Core idea: TCP guarantees delivery and pays for it in speed and overhead; UDP gives up the guarantee to gain speed and simplicity.
   - Choose TCP when every byte matters (file transfer, web pages, email). Choose UDP when timeliness matters more than completeness (live voice, video, DNS queries, gaming).

5. **3-way handshake protocol for TCP connection using diagram.** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 403 (ET: N/A)], [BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 876-877 (ET: BUET)]*

Answer: The three-way handshake is how TCP opens a connection and synchronises sequence numbers in both directions.

   Diagram
   ```
      CLIENT                                        SERVER
      (CLOSED)                                      (LISTEN)
         |                                             |
         |  SYN, seq = x                               |
         |-------------------------------------------->|
      (SYN-SENT)                                (SYN-RECEIVED)
         |                                             |
         |  SYN + ACK, seq = y, ack = x + 1            |
         |<--------------------------------------------|
         |                                             |
         |  ACK, seq = x + 1, ack = y + 1              |
         |-------------------------------------------->|
     (ESTABLISHED)                               (ESTABLISHED)
         |                                             |
         |============== data transfer ================|
   ```

   Steps
   - 1. SYN — the client chooses a random initial sequence number x, sets the SYN flag, and sends it along with its window size and MSS.
   - 2. SYN + ACK — the server chooses its own random ISN y, acknowledges with ack = x + 1, and sets SYN and ACK together in one segment.
   - 3. ACK — the client acknowledges the server's ISN with ack = y + 1. The connection is now open in both directions.

   Why three
   - Each direction needs its own sequence number synchronised and confirmed. Steps 1–2 handle client to server; steps 2–3 handle server to client. Merging the server's SYN and ACK into one segment is what reduces four messages to three.

   Connection termination — four-way
   ```
      Client  --- FIN ------------------->  Server
      Client  <-- ACK -------------------   Server
      Client  <-- FIN -------------------   Server
      Client  --- ACK ------------------->  Server   (then TIME-WAIT)
   ```
   - Closing takes four steps because TCP connections are full duplex, so each direction must be closed separately.

6. **Write a TCP/UDP used service name?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*

Answer: Services and their transport protocol.

Services that use TCP

| Service | Port | Why TCP |
|---|---|---|
| HTTP | 80 | A web page must arrive complete and in order |
| HTTPS | 443 | Same, plus TLS needs a reliable stream |
| FTP | 20 (data), 21 (control) | A file must be byte-perfect |
| SMTP | 25, 587 | Email must not lose text |
| POP3 / IMAP | 110 / 143 | Mail retrieval must be reliable |
| SSH | 22 | An interactive shell must not lose characters |
| Telnet | 23 | Same, without encryption |
| BGP | 179 | Routing updates must be reliable |
| LDAP | 389 | Directory queries |

Services that use UDP

| Service | Port | Why UDP |
|---|---|---|
| DNS | 53 | One small query and reply; speed matters, retry is cheap |
| DHCP | 67, 68 | Broadcast is needed, which TCP cannot do |
| TFTP | 69 | Deliberately simple, for booting devices |
| SNMP | 161, 162 | Small, frequent monitoring messages |
| NTP | 123 | Time sync; a late packet is useless anyway |
| RIP | 520 | Periodic routing broadcasts |
| VoIP (RTP) | dynamic | Retransmitting late audio is worse than dropping it |
| Video streaming, online games | dynamic | Low latency matters more than perfection |

   Services that use both
   - DNS — UDP 53 for normal queries, TCP 53 for zone transfers and responses over 512 bytes.
   - HTTP/3 — runs over QUIC, which is built on UDP but adds its own reliability.

7. **Difference between TCP and UDP. Distinguish between Cat5 and Cat6. Difference among exFAT, FAT32 and NTFS.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 523 (ET: MIST)]*

Answer:

(a) TCP vs UDP

| Point | TCP | UDP |
|---|---|---|
| Connection | Connection-oriented, three-way handshake | Connectionless |
| Reliability | Reliable, retransmits losses | Unreliable |
| Ordering | Guaranteed | Not guaranteed |
| Flow / congestion control | Yes | No |
| Header | 20 bytes minimum | 8 bytes |
| Speed | Slower | Faster |
| Broadcast | No | Yes |
| Examples | HTTP, FTP, SMTP, SSH | DNS, DHCP, VoIP, streaming |

(b) Cat5 vs Cat6

| Point | Cat5e | Cat6 |
|---|---|---|
| Bandwidth | 100 MHz | 250 MHz |
| Max speed | 1 Gbps up to 100 m | 10 Gbps up to 55 m, 1 Gbps to 100 m |
| Crosstalk | Higher | Much lower, tighter twists |
| Separator | None | A plastic spline separates the pairs |
| Cable diameter | Thinner, easier to pull | Thicker, stiffer |
| Cost | Lower | Higher |
| Use | General office networking | Backbone runs, data centres, PoE++ |

   - Cat6a extends 10 Gbps to the full 100 m, at 500 MHz. Plain Cat5 (not 5e) is limited to 100 Mbps and is obsolete.

(c) exFAT vs FAT32 vs NTFS

| Point | FAT32 | exFAT | NTFS |
|---|---|---|---|
| Max file size | 4 GB | 16 EB (effectively unlimited) | 16 EB |
| Max volume size | 2 TB (32 GB in the Windows formatter) | 128 PB | 256 TB |
| Journaling | No | No | Yes — recovers after a crash |
| Permissions and security | No | No | Yes — ACLs, encryption (EFS) |
| Compression / quotas | No | No | Yes |
| Compatibility | Almost every device ever made | Windows, macOS, modern Linux, most cameras | Windows fully; macOS read-only by default |
| Best for | Small USB sticks, very old devices | Large USB drives and SD cards used across systems | Windows system and internal drives |

   - Rule of thumb: NTFS for the Windows system drive, exFAT for a large removable drive shared between operating systems, FAT32 only when maximum compatibility with old hardware is required.

8. **Show a 3-way handshake protocol in TCP connection established using a diagram.** *[BICIC Assistant Programmer 2022 compact it 630 (ET: BUET)]*

Answer: The three-way handshake opens a TCP connection and synchronises sequence numbers in both directions before any data is sent.

   Diagram
   ```
      CLIENT                                        SERVER
      (CLOSED)                                      (LISTEN)
         |                                             |
         |  (1) SYN                                    |
         |      SYN = 1, seq = x                       |
         |-------------------------------------------->|
      (SYN-SENT)                                (SYN-RECEIVED)
         |                                             |
         |  (2) SYN + ACK                              |
         |      SYN = 1, ACK = 1                       |
         |      seq = y, ack = x + 1                   |
         |<--------------------------------------------|
         |                                             |
         |  (3) ACK                                    |
         |      ACK = 1                                |
         |      seq = x + 1, ack = y + 1               |
         |-------------------------------------------->|
      (ESTABLISHED)                              (ESTABLISHED)
         |                                             |
         |=========== data transfer begins ============|
   ```

   What each step does
   - (1) The client sends SYN with a random ISN x, plus its window size and MSS. This synchronises the client-to-server direction.
   - (2) The server replies with its own random ISN y and acknowledges x + 1. One segment carries both SYN and ACK, which is why the handshake is three steps and not four.
   - (3) The client acknowledges y + 1. Both directions are now synchronised and the connection is ESTABLISHED.

   Notes
   - Random ISNs stop an old delayed segment being accepted into a new connection, and make blind spoofing difficult.
   - Termination requires four steps (FIN, ACK, FIN, ACK) because each direction closes independently.
   - SYN flooding attacks this handshake by never sending step 3; SYN cookies defend against it.

9. **Differecne between TCP and UDP.** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 658 (ET: N/A)]*

Answer:

| Point | TCP | UDP |
|---|---|---|
| Full form | Transmission Control Protocol | User Datagram Protocol |
| Connection | Connection-oriented | Connectionless |
| Handshake | Three-way handshake before data | None |
| Reliability | Reliable — lost segments are retransmitted | Unreliable — no retransmission |
| Acknowledgement | Every segment acknowledged | None |
| Sequencing | Guaranteed in-order delivery | No ordering |
| Flow control | Sliding window | None |
| Congestion control | Slow start, congestion avoidance, fast recovery | None |
| Error checking | Checksum plus recovery | Checksum only, bad datagrams discarded |
| Header size | 20–60 bytes | 8 bytes |
| Data unit | Segment | Datagram |
| Speed | Slower | Faster |
| Overhead | High | Very low |
| Broadcast / multicast | Not supported | Supported |
| Weight | Heavyweight | Lightweight |
| Examples | HTTP, HTTPS, FTP, SMTP, SSH, Telnet | DNS, DHCP, TFTP, SNMP, NTP, VoIP, streaming, gaming |

   - Choose TCP when correctness matters more than speed; choose UDP when timeliness matters more than completeness.

10. **What is UDP protocol? UDP is reliable or not? Explain why or why not?** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 754 (ET: N/A)]*

Answer:

   What is UDP
   - UDP (User Datagram Protocol) is a connectionless transport-layer protocol defined in RFC 768. It simply wraps the application's data in an 8-byte header and hands it to IP.
   - Header fields: source port, destination port, length and checksum — nothing else.
   - No handshake, no acknowledgements, no sequence numbers, no retransmission, no flow control, no congestion control.
   - Data unit: datagram. It supports broadcast and multicast, which TCP does not.

   Is UDP reliable? — `No, UDP is not reliable.`

   Why it is unreliable
   - No acknowledgement — the sender never learns whether the datagram arrived. It sends and forgets.
   - No retransmission — a datagram lost to congestion, a full buffer or a bit error is simply gone.
   - No sequencing — datagrams may take different paths and arrive out of order, and UDP will not reorder them.
   - No duplicate detection — the same datagram may be delivered twice with no complaint.
   - No flow control — a fast sender can overwhelm a slow receiver, and the excess is dropped.
   - No congestion control — UDP keeps sending at the same rate even when the network is saturated, which can make congestion worse.
   - Its only error check is the checksum, and a datagram that fails it is silently discarded rather than repaired.

   Why UDP is still used, and used heavily
   - Speed — no handshake means no setup delay, so a DNS query and its reply take one round trip instead of four.
   - Low overhead — 8 header bytes against TCP's 20, which matters greatly for small messages.
   - No head-of-line blocking — in live audio or video, waiting for a lost packet ruins the stream. Dropping it and moving on is the correct behaviour.
   - Broadcast and multicast are possible, which is why DHCP and IPTV need UDP.
   - Statelessness lets a server handle far more clients, since there is no per-connection state to keep.
   - Applications that need reliability can add it themselves at the application layer, tuned to their own needs — this is exactly what QUIC (and therefore HTTP/3) does on top of UDP.

   - Uses: DNS, DHCP, TFTP, SNMP, NTP, RTP for voice and video, online games, and QUIC.

11. **The primary function of the Transmission Control Protocol (TCP). TCP performs six basic functions. What are the basic function performing by TCP?** *[BTRC Assistant Director (Technical) 2021 compact it 807-808 (ET: IBA)]*

Answer: The primary function of TCP is to provide reliable, ordered, error-checked delivery of a byte stream between two applications, turning the unreliable, best-effort service of IP into something an application can depend on.

   The six basic functions

   1. Connection establishment and termination
   - Sets up a connection with the three-way handshake (SYN, SYN-ACK, ACK) before any data flows, and closes it with a four-way exchange (FIN, ACK, FIN, ACK). Both sides agree on initial sequence numbers and options such as MSS and window scaling.

   2. Segmentation and reassembly
   - Breaks the application's byte stream into segments no larger than the MSS, numbers every byte, and reassembles them in the correct order at the receiver, regardless of the order in which they arrived.

   3. Reliable delivery — acknowledgement and retransmission
   - Every segment is acknowledged. If an ACK does not arrive before the retransmission timer expires, or three duplicate ACKs are seen, the segment is retransmitted. This is what makes an unreliable network reliable.

   4. Error control
   - A 16-bit checksum covers the header, the data and a pseudo-header containing the IP addresses. A corrupted segment is discarded and, because it is never acknowledged, it is retransmitted. Duplicates are detected and dropped using sequence numbers.

   5. Flow control
   - The receiver advertises a window size in every ACK, stating how many more bytes it can accept. The sender never has more than that amount unacknowledged, so a fast sender cannot overwhelm a slow receiver. This is the sliding window mechanism.

   6. Congestion control
   - TCP infers network congestion from packet loss and adjusts its sending rate: slow start, congestion avoidance, fast retransmit and fast recovery. This protects the network itself, not just the receiver.

   Also commonly listed
   - Multiplexing with port numbers, so many applications share one IP address; and full-duplex operation, with independent data flow and sequence numbering in each direction.

12. **(c) What is purpose of routers? How congestion control works in the TCP?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 886-887 (ET: N/A)]*

Answer:

   (a) Purpose of routers
   - Connect different networks and forward packets between them by destination IP, using a routing table (longest prefix match) — best path chosen via static entries or dynamic protocols (RIP, OSPF, EIGRP, BGP).
   - Separate broadcast domains (a router doesn't forward broadcasts), act as the default gateway/DHCP server, perform NAT so many hosts share one public IP, filter traffic via ACLs (often firewall/VPN too).
   - Fragment packets exceeding the next link's MTU, decrement TTL (kills loops), and interconnect different media (e.g. Ethernet to a WAN link).

   (b) How congestion control works in TCP
   - TCP has no direct signal from the network, so it infers congestion from `packet loss` and adjusts its sending rate. It keeps a congestion window (cwnd) alongside the receiver's advertised window, and sends the minimum of the two.

   The four phases

   - 1. Slow start — cwnd starts at 1 MSS and doubles every RTT (exponential) until it reaches ssthresh or a loss occurs.
   - 2. Congestion avoidance — once cwnd > ssthresh, growth becomes linear (~1 MSS per RTT), probing carefully instead of doubling.
   - 3. Fast retransmit — three duplicate ACKs mean one segment was lost; it's resent immediately without waiting for timeout.
   - 4. Fast recovery — ssthresh is halved and cwnd set to it, so sending continues at reduced rate (not collapsing to 1 MSS). A full timeout is treated as more serious: ssthresh halved, cwnd drops to 1 MSS, slow start restarts.

   ```
   cwnd
     |            /\        /\
     |           /  \      /  \        <- fast recovery: halve and continue
     |          /    \    /
     |         /      \  /
     |    ____/        \/
     |   /   linear growth (congestion avoidance)
     |  / exponential (slow start)
     +---------------------------------> time
           ^ ssthresh      ^ loss detected
   ```

   - The overall behaviour is called AIMD — Additive Increase, Multiplicative Decrease — and it is what keeps the internet from congestion collapse while sharing capacity roughly fairly between flows.
   - Modern variants: Reno, NewReno, CUBIC (the Linux default, which grows by a cubic function of time) and BBR (which models bandwidth and RTT instead of relying on loss).

13. **What is a TCP Three-way handshaking step?** *[Sonali Bank Ltd. Officer IT 2021 compact it 909 (ET: N/A)]*

Answer: The TCP three-way handshake has three steps and is used to open a connection before any data is transferred.

   Step 1 — SYN
   - The client sends a segment with the SYN flag set and a randomly chosen initial sequence number, seq = x.
   - It also advertises its receive window size and its MSS.
   - Client state: CLOSED -> SYN-SENT.

   Step 2 — SYN + ACK
   - The server replies with a single segment carrying both flags: SYN = 1 with its own random ISN, seq = y, and ACK = 1 with ack = x + 1.
   - The ack value x + 1 tells the client "I received your SYN, and I now expect byte x + 1".
   - Server state: LISTEN -> SYN-RECEIVED.

   Step 3 — ACK
   - The client acknowledges the server's SYN with seq = x + 1 and ack = y + 1.
   - Both sides move to ESTABLISHED and data transfer begins. This third segment may already carry data.

   ```
   CLIENT                                     SERVER
      |--- SYN, seq=x ------------------------->|
      |<-- SYN+ACK, seq=y, ack=x+1 -------------|
      |--- ACK, seq=x+1, ack=y+1 -------------->|
      |============ ESTABLISHED ===============|
   ```

   Why it takes exactly three steps
   - Both directions must be synchronised, which needs four logical events: client SYN, server ACK, server SYN, client ACK. The server combines its ACK and its SYN into one segment, reducing four to three.

   - Note: a connection is closed with four steps (FIN, ACK, FIN, ACK), because each direction of the full-duplex connection is closed independently.

14. **The primary function of the Transmission Control Protocol (TCP) is to turn an unreliable network into a reliable network that is free from lost and duplicate packets. What are the functions performed by TCP to make a network more reliable?** *[Sonali & Janata Bank Officer (IT) 2020 compact it 990 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

Answer: TCP makes an unreliable IP network reliable through the following mechanisms.

   1. Sequence numbers
   - Every byte in the stream is numbered. The receiver can therefore place segments in the correct order no matter what order they arrive in, and can detect a gap immediately.

   2. Acknowledgements
   - The receiver returns a cumulative ACK carrying the number of the next byte expected; duplicate ACKs give the sender extra information about what is missing.

   3. Retransmission
   - If an ACK doesn't arrive before the (RTT-derived) retransmission timer expires, the segment is resent. `Fast retransmit`: three duplicate ACKs are treated as evidence of a lost segment and it's resent at once.

   4. Checksum
   - A 16-bit checksum over header + data + pseudo-header detects corruption; a corrupted/unacknowledged segment is retransmitted.

   5. Duplicate detection
   - Sequence numbers let the receiver recognise and discard a segment it has already accepted, so a spurious retransmission causes no harm.

   6. Flow control — the sliding window
   - The receiver advertises how many bytes of free buffer it has. The sender keeps no more than that amount unacknowledged, so a fast sender never overruns a slow receiver and causes avoidable loss.

   7. Congestion control
   - Slow start, congestion avoidance, fast retransmit and fast recovery adjust the sending rate to the capacity of the network, which prevents the router-buffer overflow that would otherwise cause most losses in the first place.

   8. Connection management
   - The three-way handshake synchronises sequence numbers and confirms both ends are ready; the four-way close ensures no data is lost at teardown; and the TIME-WAIT state ensures old duplicates from a closed connection cannot contaminate a new one.

   9. Ordered delivery to the application
   - Out-of-order segments are buffered rather than delivered, so the application always sees the exact byte stream that was sent, in the right order and with nothing missing.

   - The combined result: the application sees a reliable, ordered, full-duplex byte stream, even though IP underneath offers no guarantee at all.

15. **a) A live video stream will be transmitted. Which Transport layer protocol will you use and why?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1033 (ET: BUET)]*

Answer: For a live video stream, use `UDP` (in practice RTP running over UDP).

   Reasons

   - Latency matters more than perfection. In a live stream, a frame that arrives late is useless — the moment it belongs to has already passed. TCP would stop and wait for a retransmission, delaying everything behind it.
   - No head-of-line blocking. TCP delivers bytes strictly in order, so one lost segment stalls the entire stream until it is recovered. UDP delivers what arrives, and the decoder simply conceals the gap.
   - Loss is tolerable. Video codecs handle a lost packet gracefully: a brief artefact or a repeated block, which the viewer barely notices. A frozen picture for two seconds is far worse.
   - No connection setup. UDP has no handshake, so a viewer joins the stream instantly.
   - Multicast is possible. One server can send a single stream to thousands of viewers using IP multicast, which TCP cannot do at all. For a live broadcast this is decisive.
   - Lower overhead. An 8-byte header instead of 20, and no ACK traffic flowing back, which matters when serving many viewers.
   - Constant rate. TCP's congestion control would repeatedly halve the sending rate, causing visible quality swings; UDP lets the application control its own rate and adapt the bitrate deliberately.

   What is used with it
   - `RTP` over UDP carries the media, adding sequence numbers and timestamps so the receiver can detect loss, reorder and synchronise audio with video.
   - `RTCP` reports quality statistics back so the sender can adapt.
   - WebRTC, used for video calls, is built on this stack.

   When TCP is used instead
   - Video on demand (YouTube, Netflix) uses HTTP over TCP with adaptive bitrate streaming (HLS, DASH), because it is not truly live: a buffer of several seconds hides the retransmissions, and TCP passes through firewalls easily.
   - Some live streaming also uses TCP-based protocols (RTMP, or HLS with low-latency extensions) for exactly that firewall-traversal reason, accepting the extra latency.
   - The rule: `interactive and live` -> UDP/RTP; `buffered playback` -> TCP/HTTP.

16. **(c) What is TCP protocol? How does it work?** *[BPSC Assistant Programmer (CSE) 2019 compact it 1125-1127 (ET: N/A)]*

Answer:

   What is TCP
   - TCP (Transmission Control Protocol) is the connection-oriented transport-layer protocol of the TCP/IP suite, defined in RFC 793. It provides a reliable, ordered, error-checked, full-duplex byte stream between two application processes.
   - It turns the unreliable, best-effort service of IP into something an application can rely on.
   - Header: 20 bytes minimum, containing source and destination ports, sequence number, acknowledgement number, flags (SYN, ACK, FIN, RST, PSH, URG), window size, checksum and urgent pointer.

   How it works

   - 1. Connection establishment — the three-way handshake
   ```
   CLIENT                                  SERVER
      |--- SYN, seq=x -------------------->|
      |<-- SYN+ACK, seq=y, ack=x+1 --------|
      |--- ACK, seq=x+1, ack=y+1 --------->|
      |=========== ESTABLISHED ============|
   ```
   Both sides agree on initial sequence numbers, window sizes and the MSS.

   - 2. Data transfer
     - The byte stream is divided into segments no larger than the MSS, and every byte is numbered.
     - The receiver acknowledges cumulatively, sending the number of the next byte it expects.
     - Segments arriving out of order are buffered and reordered; duplicates are discarded.

   - 3. Reliability
     - An unacknowledged segment is retransmitted when the adaptive retransmission timer expires.
     - Three duplicate ACKs trigger fast retransmit, without waiting for the timer.
     - A checksum over the header, data and pseudo-header detects corruption.

   - 4. Flow control
     - The receiver advertises a window size in every ACK. The sender keeps no more than that many bytes unacknowledged, so it cannot overwhelm a slow receiver. This is the sliding window.

   - 5. Congestion control
     - Slow start grows the congestion window exponentially, congestion avoidance then grows it linearly, and a loss halves it. The overall behaviour is AIMD, which shares network capacity fairly and prevents congestion collapse.

   - 6. Connection termination — four-way
   ```
      Client --- FIN ---> Server
      Client <-- ACK ---- Server
      Client <-- FIN ---- Server
      Client --- ACK ---> Server   (then TIME-WAIT)
   ```
   Each direction is closed independently, since the connection is full duplex.

   - 7. Multiplexing
     - Port numbers let many applications share one IP address. The four-tuple (source IP, source port, destination IP, destination port) uniquely identifies a connection.

   - Applications that use TCP: HTTP, HTTPS, FTP, SMTP, POP3, IMAP, SSH, Telnet and BGP — everything where losing a byte is unacceptable.

17. **Write down difference between TCP and UDP with write down some TCP and UDP protocols.** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160 (ET: BUET)]*

**Explain Three-Way Handshaking in TCP Protocol.** *[BRiCM Assistant Maintenance Engineer; Date: 24 Feburary, 2025 Exam Taker: BRiCM; Exam Type: Written [bitbox it book 39]]*

**Using the TCP/IP model, match each device and protocol to its appropriate layer and explain how they work together to enable communication between two computers on the internet.** *[BRiCM Assistant Maintenance Engineer; Date: 24 Feburary, 2025 Exam Taker: BRiCM; Exam Type: Written [bitbox it book 39]]*
Devices: Router, Switch, Network Interface Card (NIC), Web Server. Protocols: HTTP, TCP, IP, Ethernet

Answer:

Difference between TCP and UDP

| Point | TCP | UDP |
|---|---|---|
| Full form | Transmission Control Protocol | User Datagram Protocol |
| Connection | Connection-oriented; three-way handshake | Connectionless |
| Reliability | Reliable; retransmits what is lost | Unreliable; no retransmission |
| Acknowledgement | Yes, every segment | None |
| Ordering | Guaranteed by sequence numbers | Not guaranteed |
| Flow control | Sliding window | None |
| Congestion control | Slow start, congestion avoidance | None |
| Error handling | Checksum plus recovery | Checksum only; bad datagrams dropped |
| Header size | 20 bytes minimum, up to 60 | 8 bytes, fixed |
| Data unit | Segment | Datagram |
| Speed | Slower | Faster |
| Broadcast / multicast | Not supported | Supported |
| Weight | Heavyweight | Lightweight |

Protocols that run over TCP

| Protocol | Port | Purpose |
|---|---|---|
| HTTP | 80 | Web pages |
| HTTPS | 443 | Encrypted web |
| FTP | 20, 21 | File transfer |
| SMTP | 25, 587 | Sending email |
| POP3 | 110 | Downloading email |
| IMAP | 143 | Synchronised email |
| SSH | 22 | Encrypted remote login |
| Telnet | 23 | Plain-text remote login |
| BGP | 179 | Inter-AS routing |
| LDAP | 389 | Directory service |

Protocols that run over UDP

| Protocol | Port | Purpose |
|---|---|---|
| DNS | 53 | Name resolution (TCP for zone transfers) |
| DHCP | 67, 68 | Automatic IP configuration |
| TFTP | 69 | Simple file transfer, device booting |
| SNMP | 161, 162 | Network monitoring |
| NTP | 123 | Time synchronisation |
| RIP | 520 | Routing updates |
| RTP | dynamic | Voice and video streams |
| QUIC | 443 | The transport under HTTP/3 |

18. **(b) Draw the diagram of TCP/IP protocol suite and mention the name of protocols used in different layers of TCP/IP.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 71]]*

Answer:

   Diagram of the TCP/IP protocol suite
   ```
   +---------------------------------------------------------------+
   | APPLICATION LAYER                                             |
   |  HTTP  HTTPS  FTP  TFTP  SMTP  POP3  IMAP  DNS  DHCP          |
   |  SNMP  Telnet  SSH  NTP                                       |
   +---------------------------------------------------------------+
   | TRANSPORT LAYER                                               |
   |            TCP                 |            UDP               |
   |  (reliable, connection-       |  (fast, connectionless)       |
   |   oriented, ordered)          |                               |
   +---------------------------------------------------------------+
   | INTERNET LAYER                                                |
   |      IPv4 / IPv6      ICMP      IGMP      ARP / RARP          |
   |      routing: OSPF, RIP, BGP, EIGRP                           |
   +---------------------------------------------------------------+
   | NETWORK ACCESS LAYER (Data Link + Physical)                   |
   |  Ethernet  Wi-Fi (802.11)  PPP  Frame Relay  ATM  DSL         |
   |  cables, fibre, connectors, NIC drivers                       |
   +---------------------------------------------------------------+
   ```

Protocols by layer

| Layer | Protocols |
|---|---|
| Application | HTTP (80), HTTPS (443), FTP (20/21), SMTP (25), POP3 (110), IMAP (143), DNS (53), DHCP (67/68), SNMP (161), Telnet (23), SSH (22) |
| Transport | TCP, UDP (and SCTP) |
| Internet | IPv4, IPv6, ICMP, IGMP, ARP, RARP, plus routing protocols OSPF, RIP, BGP, EIGRP |
| Network Access | Ethernet, Wi-Fi 802.11, PPP, HDLC, Frame Relay, ATM |

   - ARP sits between the Internet and Network Access layers, because it maps an IP address to a MAC address.

19. **Write the difference between TCP and UDP.** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 241]]*

Answer:

| Feature | TCP (Transmission Control Protocol) | UDP (User Datagram Protocol) |
|---|---|---|
| Connection Type | Connection-oriented (Requires 3-way handshake before data transfer) | Connectionless (Sends data packets directly without establishing connection) |
| Reliability | Highly reliable; guarantees packet delivery via acknowledgments and retransmissions | Unreliable (Best-effort delivery); no delivery confirmation or retransmission |
| Packet Ordering | Strictly preserves packet order using sequence numbers | Does not guarantee ordering; packets may arrive out of order |
| Speed & Overhead | Slower speed with higher computational overhead | Extremely fast and lightweight with minimal latency |
| Header Size | 20 to 60 bytes (Variable header with control flags and options) | Fixed 8 bytes |
| Flow & Congestion Control | Implements windowing, flow control, and adaptive congestion avoidance | No flow or congestion control mechanisms |
| Protocols / Applications | HTTP/HTTPS, FTP, SMTP, SSH | DNS, DHCP, VoIP, Video Streaming, Online Gaming |

20. **a) Explain Three-Way Handshaking in TCP Protocol.** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 379]]*

Answer:
   The TCP Three-Way Handshake is the connection establishment mechanism used by TCP to synchronize sequence numbers and establish a reliable, full-duplex communication channel between client and server before data transmission begins.

   ```mermaid
   sequenceDiagram
       autonumber
       Client->>Server: SYN (seq = x)
       Server->>Client: SYN-ACK (seq = y, ack = x + 1)
       Client->>Server: ACK (seq = x + 1, ack = y + 1)
   ```

   Three Steps:
   - Step 1 (SYN): The client sends a TCP segment with the SYN (Synchronize) flag set to 1 and an initial sequence number `seq = x` to initiate connection.
   - Step 2 (SYN-ACK): The server receives the SYN, allocates buffer resources, and replies with SYN = 1 and ACK (Acknowledgment) = 1, setting its own sequence number `seq = y` and acknowledgment number `ack = x + 1`.
   - Step 3 (ACK): The client confirms receipt by sending an ACK segment with `ack = y + 1` and `seq = x + 1`. The connection enters the ESTABLISHED state on both sides, allowing application data to flow.

21. **b) Draw the TCP/IP and OSI reference Model diagram.** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 379]]*

Answer:

   ```
   +---------------------------+       +---------------------------+
   |      OSI 7-Layer Model    |       |     TCP/IP 4-Layer Model  |
   +---------------------------+       +---------------------------+
   | 7. Application Layer      | ----    | 6. Presentation Layer     | ----->| 4. Application Layer      |
   | 5. Session Layer          | ----/ |    (HTTP, DNS, SSH, FTP)  |
   +---------------------------+       +---------------------------+
   | 4. Transport Layer        | ----> | 3. Transport Layer        |
   |    (TCP, UDP)             |       |    (TCP, UDP)             |
   +---------------------------+       +---------------------------+
   | 3. Network Layer          | ----> | 2. Internet Layer         |
   |    (IP, ICMP, ARP)        |       |    (IP, ICMP, IGMP)       |
   +---------------------------+       +---------------------------+
   | 2. Data Link Layer        | ----\ | 1. Network Access Layer   |
   | 1. Physical Layer         | ----->|    (Ethernet, Wi-Fi, MAC) |
   +---------------------------+       +---------------------------+
   ```

22. **Write the full form of the protocols: NAT, DHCP, MAC, TCP-IP, HTTPS** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 379]]*

Answer:
   - NAT — Network Address Translation
   - DHCP — Dynamic Host Configuration Protocol
   - MAC — Media Access Control
   - TCP/IP — Transmission Control Protocol / Internet Protocol
   - HTTPS — HyperText Transfer Protocol Secure

## Routing Protocols & Route Configuration (22)


### Routing Protocols & Route Configuration (21)

1. **A BGP router receives multiple routes to the same destination network from different neighboring autonomous systems. The available routes are given in the following table, containing Path, LOCAL_PREF, AS_PATH, ORIGIN, and MED values. Using the standard BGP best-path selection rules, analyze the attributes in the given order and determine which path will be selected as the best route, showing the comparison and justification for each step.** [BSCCPL AME 21-08-2026 (BUET)]

| Path | LOCAL_PREF | AS_PATH | ORIGIN | MED |
|---|---|---|---|---|
| Path 1 | 200 | 65001 65010 | IGP | 50 |
| Path 2 | 150 | 65020 | IGP | 5 |
| Path 3 | 200 | 65030 65040 | IGP | 10 |
| Path 4 | 200 | 65050 65060 | IGP | 20 |

   Answer: BGP evaluates attributes in a fixed order and stops at the first attribute that produces a single winner.

   The BGP best-path selection order
   - 1. Highest WEIGHT (Cisco proprietary, local to the router)
   - 2. Highest LOCAL_PREF
   - 3. Locally originated route (network / redistribute / aggregate)
   - 4. Shortest AS_PATH
   - 5. Lowest ORIGIN type (IGP < EGP < Incomplete)
   - 6. Lowest MED
   - 7. eBGP over iBGP
   - 8. Lowest IGP metric to the next hop
   - 9. Oldest eBGP path, then lowest router ID, then lowest neighbour address

   Step-by-step comparison

   Step 1 — WEIGHT
   - Not given for any path, so all are equal at the default. No decision. Continue.

Step 2 — LOCAL_PREF (highest wins)

| Path | LOCAL_PREF | Result |
|---|---|---|
| Path 1 | 200 | survives |
| Path 2 | 150 | `ELIMINATED` |
| Path 3 | 200 | survives |
| Path 4 | 200 | survives |

   - Path 2 is removed even though it has the shortest AS_PATH and lowest MED — LOCAL_PREF is checked long before those, so a lower LOCAL_PREF loses regardless.

   Step 3 — Locally originated
   - None of the paths is locally originated; all are learned from neighbours. No decision.

Step 4 — Shortest AS_PATH

| Path | AS_PATH | Length |
|---|---|---|
| Path 1 | 65001 65010 | 2 |
| Path 3 | 65030 65040 | 2 |
| Path 4 | 65050 65060 | 2 |

   - All remaining paths have length 2. Tie. Continue.

   Step 5 — Lowest ORIGIN
   - All three are `IGP`, which is the lowest (best) origin code. Tie. Continue.

Step 6 — Lowest MED (lowest wins)

| Path | MED | Result |
|---|---|---|
| Path 1 | 50 | eliminated |
| Path 3 | `10` | `BEST` |
| Path 4 | 20 | eliminated |

   Conclusion
   - The selected best path is `Path 3` (LOCAL_PREF 200, AS_PATH 65030 65040, ORIGIN IGP, MED 10).

Justification summary

| Step | Attribute | Outcome |
|---|---|---|
| 1 | Weight | All equal |
| 2 | LOCAL_PREF | Path 2 eliminated (150 < 200) |
| 3 | Local origin | None |
| 4 | AS_PATH | All length 2, tie |
| 5 | ORIGIN | All IGP, tie |
| 6 | MED | Path 3 wins with 10 |

   Important practical caveat
   - By default BGP compares MED only between paths received from the `same` neighbouring AS. Here the three surviving paths come from AS 65001, AS 65030 and AS 65050 — three different neighbours — so on a real router the MED comparison would be skipped unless `bgp always-compare-med` is configured, and the decision would fall through to step 8 (lowest IGP metric to the next hop) or step 9 (lowest router ID).
   - The question asks for the standard rules applied in the given order, so `Path 3` is the intended answer.

2. **Static route Configuration: Configure R0 to reach PC1 you can assume any Vendor, Cisco, Huawei, juniper** *[Islami Bank PLC Senior Officer (Network/System) 14.03.2025 compact it 1331 (ET: BUET)]*

Answer: A static route is configured manually and tells the router exactly which next hop to use for a given destination network.

   Assumed topology
   ```
   PC0            R0            R1            PC1
   192.168.1.10   Gi0/0         Gi0/0         192.168.2.10
                  192.168.1.1   192.168.2.1
                  Gi0/1 -------- Gi0/1
                  10.0.0.1      10.0.0.2
                       (WAN link 10.0.0.0/30)
   ```
   - R0 knows about 192.168.1.0/24 directly, but not about 192.168.2.0/24 where PC1 lives. A static route is needed.

   Cisco IOS
   ```
   R0> enable
   R0# configure terminal
   R0(config)# interface GigabitEthernet0/0
   R0(config-if)#  ip address 192.168.1.1 255.255.255.0
   R0(config-if)#  no shutdown
   R0(config-if)# exit
   R0(config)# interface GigabitEthernet0/1
   R0(config-if)#  ip address 10.0.0.1 255.255.255.252
   R0(config-if)#  no shutdown
   R0(config-if)# exit
   !
   ! static route to reach PC1's network through R1
   R0(config)# ip route 192.168.2.0 255.255.255.0 10.0.0.2
   R0(config)# end
   R0# write memory
   ```
   - Syntax: `ip route <destination network> <mask> <next-hop IP | exit interface>`
   - A default route would instead be `ip route 0.0.0.0 0.0.0.0 10.0.0.2`.

   Return route on R1 (needed, or the reply cannot come back)
   ```
   R1(config)# ip route 192.168.1.0 255.255.255.0 10.0.0.1
   ```

   Huawei VRP
   ```
   [R0] interface GigabitEthernet0/0/1
   [R0-GigabitEthernet0/0/1] ip address 10.0.0.1 255.255.255.252
   [R0-GigabitEthernet0/0/1] quit
   [R0] ip route-static 192.168.2.0 255.255.255.0 10.0.0.2
   ```

   Juniper Junos
   ```
   user@R0# set interfaces ge-0/0/1 unit 0 family inet address 10.0.0.1/30
   user@R0# set routing-options static route 192.168.2.0/24 next-hop 10.0.0.2
   user@R0# commit
   ```

   Verification
   ```
   R0# show ip route
   R0# show ip route static
   R0# ping 192.168.2.10
   R0# traceroute 192.168.2.10
   ```
   - Points to remember: a static route needs a matching return route on the far side; the administrative distance of a static route is 1, so it beats any dynamic protocol; and on a broadcast link a next-hop IP address is preferred to an exit interface, because an exit interface alone forces proxy ARP.

3. **What is OSPF? Briefly Explain.** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1358 (ET: BUET)]*

Answer: OSPF (Open Shortest Path First) is a link-state, classless interior gateway protocol used to find the best path inside one autonomous system. It is an open standard (RFC 2328), so it works between vendors.

   How it works
   - Step 1 — Neighbour discovery. Each router sends Hello packets to multicast 224.0.0.5 every 10 seconds on a broadcast link, and forms adjacencies with routers that agree on area, timers and authentication.
   - Step 2 — Link-state advertisement. Each router describes its own links and their costs in an LSA and floods it to every router in the area.
   - Step 3 — Link-state database. Every router in an area ends up with an identical LSDB, which is a complete map of the area's topology.
   - Step 4 — SPF calculation. Each router runs `Dijkstra's shortest path first algorithm` on that map, placing itself at the root, and computes the lowest-cost path to every network.
   - Step 5 — Routing table. The best paths are installed. Only incremental updates are flooded afterwards, plus a full refresh every 30 minutes.

   Key characteristics
   - Metric: `cost` = reference bandwidth ÷ interface bandwidth (lower is better). Runs directly over IP (protocol 89, no TCP/UDP). Administrative distance 110.
   - Classless (carries subnet mask, supports VLSM/CIDR); converges fast since changes are flooded immediately; supports equal-cost multipath and MD5 authentication.

   Areas: large networks are divided into areas to limit LSA flooding/SPF cost. Area 0 is the backbone; every other area connects to it via an ABR; an ASBR connects OSPF to an external domain.
   - Three tables per router: neighbour, topology (LSDB), routing. DR/BDR are elected on broadcast networks to avoid full mesh adjacency (DR at multicast 224.0.0.6).

   Advantages and drawbacks
   - Advantages: fast convergence, no hop-count limit, efficient use of bandwidth, hierarchical and scalable, vendor neutral.
   - Drawbacks: more CPU and memory than RIP, more complex to design and configure, and requires careful area planning.

4. **Which of the following is a pair of routing protocol?** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*
   * **(A) TCP and IP**
   * **(B) HTTP and FTP**
   * **(C) RIP and OSPF**
   * **(D) ARP and RARP**

   Answer: The correct option is `(C) RIP and OSPF`.

   - RIP (Routing Information Protocol) — a distance-vector interior gateway protocol using hop count as its metric, with a maximum of 15 hops. Based on the Bellman-Ford algorithm.
   - OSPF (Open Shortest Path First) — a link-state interior gateway protocol using cost (based on bandwidth) as its metric. Based on Dijkstra's algorithm.
   - Both build and maintain the IP routing table, which is precisely what makes them routing protocols.

Why the others are wrong

| Option | What they actually are |
|---|---|
| (A) TCP and IP | TCP is a transport protocol, IP is a routed (not routing) protocol |
| (B) HTTP and FTP | Application-layer protocols for web and file transfer |
| (C) `RIP and OSPF` | `Both are routing protocols — correct` |
| (D) ARP and RARP | Address resolution protocols, mapping between IP and MAC |

   - Other routing protocols worth knowing: EIGRP (Cisco advanced distance vector), IS-IS (link state) and BGP (path vector, used between autonomous systems).
   - Important distinction: a routed protocol (IP) carries user data; a routing protocol (RIP, OSPF, BGP) carries the information routers use to build their tables.

5. **BGP is __________ protocol.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: BGP is a `path vector` routing protocol, and it is the `exterior gateway protocol (EGP)` of the internet.

   Key facts
   - Full form: Border Gateway Protocol. Current version is BGP-4 (RFC 4271).
   - Type: path vector — it advertises the complete AS_PATH, the list of autonomous systems a route has traversed, rather than a simple distance.
   - Use: routing `between` autonomous systems. It is what ties the whole internet together.
   - Transport: runs over `TCP port 179`, which gives it reliable delivery, so it needs no flooding mechanism of its own.
   - Administrative distance: 20 for eBGP, 200 for iBGP.
   - Metric: none in the usual sense. BGP chooses paths by `policy`, using attributes such as WEIGHT, LOCAL_PREF, AS_PATH length, ORIGIN and MED.

   Two forms
   - eBGP — between routers in different autonomous systems.
   - iBGP — between routers inside the same autonomous system, to carry external routes across it.

   Why the AS_PATH matters
   - Besides choosing the shortest path in AS terms, the AS_PATH prevents loops: a router rejects any advertisement that already contains its own AS number.

   - BGP is described as slow to converge and complex, but that is the price of carrying more than a million internet routes and of allowing each operator to express its own commercial routing policy.

6. **BGP stands for __________?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*

Answer: BGP stands for `Border Gateway Protocol`.

   - It is the exterior gateway protocol that routes traffic between autonomous systems, and it is what makes the global internet a single reachable network.
   - Current version: BGP-4, defined in RFC 4271.
   - It is a `path vector` protocol: it advertises the full AS_PATH, the list of autonomous systems a route has crossed.
   - It runs over `TCP port 179`, so delivery is reliable and ordered.
   - Administrative distance: 20 for eBGP, 200 for iBGP.
   - It selects paths by policy — WEIGHT, LOCAL_PREF, AS_PATH length, ORIGIN, MED — not by a simple metric.
   - The AS_PATH also prevents loops, since a router discards any route that already contains its own AS number.
   - Scale: the global BGP table now carries well over a million IPv4 prefixes.

7. **Which routing protocol use Dijkstra Algorithm?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*

Answer: `OSPF` (Open Shortest Path First) uses Dijkstra's algorithm, and so does `IS-IS`. Both are link-state protocols.

   How Dijkstra is used in OSPF
   - Every router floods LSAs describing its own links and their costs, so all routers in an area build an identical link-state database — a complete map of the topology.
   - Each router then runs Dijkstra's Shortest Path First algorithm on that map, placing itself at the root of the tree.
   - The algorithm repeatedly picks the nearest unvisited node, adds it to the tree, and relaxes the cost of its neighbours, until every network has a known lowest-cost path.
   - Those results become the routing table.
   - Metric: cost = reference bandwidth ÷ interface bandwidth, so faster links have lower cost.

Algorithms used by the other protocols

| Protocol | Type | Algorithm | Metric |
|---|---|---|---|
| RIP | Distance vector | Bellman-Ford | Hop count (max 15) |
| `OSPF` | Link state | `Dijkstra (SPF)` | Cost from bandwidth |
| IS-IS | Link state | `Dijkstra (SPF)` | Cost |
| EIGRP | Advanced distance vector | DUAL (Diffusing Update Algorithm) | Composite: bandwidth and delay |
| BGP | Path vector | Best-path selection by policy | Attributes, not a metric |

   - Note the pattern: link-state protocols need the whole topology, which is exactly what Dijkstra requires. Distance-vector protocols know only what their neighbours tell them, which is why they use Bellman-Ford instead.

8. **What is Routing? Explain different types of Routing? Why using benefit of an Adhoce routing? Which routing algorithm is used in shortest path algorithm?** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 525 (ET: MIST)]*

Answer:

   What is routing
   - Routing is the process of selecting a path for traffic to travel from a source network to a destination network, and forwarding packets along that path. Routers do this using the destination IP address and a routing table, choosing the entry with the longest matching prefix.

   Types of routing

   1. Static routing — routes entered manually by the administrator.
   - Advantages: no CPU or bandwidth overhead, complete control, secure, predictable.
   - Disadvantages: no automatic reaction to a link failure, and unmanageable in a large network.

   2. Default routing — a single route (0.0.0.0/0) used for everything not matched elsewhere. Typical on a stub network with one exit.

   3. Dynamic routing — routers learn routes from each other automatically.
   - Interior Gateway Protocols, used inside one autonomous system:
     - Distance vector — RIP, IGRP. Each router tells its neighbours its whole table; Bellman-Ford.
     - Link state — OSPF, IS-IS. Each router floods a description of its links; every router runs Dijkstra on a complete map.
     - Advanced distance vector — EIGRP, which uses the DUAL algorithm and keeps a topology table.
   - Exterior Gateway Protocol — BGP, a path vector protocol used between autonomous systems.

   Benefits of ad hoc routing
   - Used in MANETs and sensor networks with no fixed infrastructure and moving nodes — ideal for disaster relief, military and temporary field deployment.
   - Self-organising and self-healing (nodes discover neighbours, repair routes on failure/movement), multi-hop reach via intermediate nodes, low cost and rapid deployment (no towers/cabling/controller), and no single point of failure.
   - Protocol families: reactive (AODV, DSR — on-demand, low overhead), proactive (DSDV, OLSR — always-current tables, low latency), hybrid (ZRP).

   Shortest path algorithm
   - The classic shortest-path algorithm used in routing is `Dijkstra's algorithm`, employed by the link-state protocols OSPF and IS-IS.
   - Distance-vector protocols such as RIP use the `Bellman-Ford` algorithm instead, which also finds shortest paths but converges more slowly and can suffer from the count-to-infinity problem.

9. **(b) Distinguish between routing and forwarding. What are the advantages of net specific routing over host specific routing?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*

Answer:

(a) Routing vs forwarding

| Point | Routing | Forwarding |
|---|---|---|
| What it is | Deciding the paths — building the routing table | Moving one packet from an input port to the correct output port |
| Time scale | Slow, in the background; seconds to minutes | Fast, per packet; nanoseconds |
| Plane | Control plane | Data plane |
| Inputs | Routing protocol messages, administrative configuration | The destination IP address in the packet header |
| Output | The routing table (RIB), and from it the forwarding table (FIB) | The packet, sent out of one interface |
| Implementation | Software, running RIP, OSPF, BGP | Hardware, ASIC or TCAM lookup |
| Frequency | Runs when the topology changes | Runs for every single packet |

   - Analogy: routing is drawing the road map; forwarding is a driver reading the signpost at one junction and turning.
   - This separation is precisely what SDN exploits: it lifts the control plane out of the box and leaves only the forwarding plane behind.

   (b) Advantages of network-specific routing over host-specific routing
   - Host-specific routing keeps one entry per individual host; network-specific routing keeps one entry per whole network.

   - Much smaller routing tables. One entry for 192.168.1.0/24 replaces up to 254 host entries. On the internet this is the difference between a workable table and an impossible one.
   - Faster lookup, because there are fewer entries to search, which directly improves forwarding speed.
   - Less memory and cheaper hardware, since TCAM is expensive.
   - Less update traffic, because a network entry changes far less often than the set of hosts inside it.
   - Easier administration — adding a new PC to an existing subnet needs no routing change anywhere.
   - Better scalability, and it enables route aggregation (supernetting), where many networks are advertised as one prefix.
   - Faster convergence, because fewer entries have to be recomputed and re-advertised.

   - Host-specific routing is still used, sparingly, for special cases: a /32 route for a critical server, policy routing for one host, or troubleshooting. It is checked first, because the longest prefix always wins.

10. **Consider the following routing table at an IP router:** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 461 (ET: BUET)]*

| Network | Subnet mask | Outgoing Interface |
|---|---|---|
| 172.168.164.0 | 255.255.254.0 | Interface 0 |
| 172.168.166.0 | 255.255.254.0 | Interface 1 |
| 172.168.168.0 | 255.255.254.0 | Interface 2 |
| 172.168.170.0 | 255.255.254.0 | Interface 3 |
| 0.0.0.0 | Default | Interface 4 |

**For each IP address in Group: I indentify the correct choice of the outgoing from Group: II using the entries from the routing table above.**

| Group: I | Group: II |
|---|---|
| 172.168.165.121 | Interface 0 |
| 172.168.167.151 | Interface 1 |
| 172.168.163.151 | Interface 2 |
| 172.168.171.92 | Interface 3 |
| 0.0.0.0 | Interface 4 |

*[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 462 (ET: BUET)]*

   Answer: The router uses `longest prefix match`. Each mask is 255.255.254.0 (/23), so each entry covers 2 consecutive values in the third octet.

Step 1 — work out the range of each entry

| Network | Mask | Range covered | Interface |
|---|---|---|---|
| 172.168.164.0 | /23 | 172.168.164.0 – 172.168.165.255 | Interface 0 |
| 172.168.166.0 | /23 | 172.168.166.0 – 172.168.167.255 | Interface 1 |
| 172.168.168.0 | /23 | 172.168.168.0 – 172.168.169.255 | Interface 2 |
| 172.168.170.0 | /23 | 172.168.170.0 – 172.168.171.255 | Interface 3 |
| 0.0.0.0 | default | Everything else | Interface 4 |

Step 2 — match each address

| Group: I address | Falls in | Outgoing interface |
|---|---|---|
| 172.168.165.121 | 164.0 – 165.255 | `Interface 0` |
| 172.168.167.151 | 166.0 – 167.255 | `Interface 1` |
| 172.168.163.151 | No entry matches (163 < 164) | `Interface 4` (default) |
| 172.168.171.92 | 170.0 – 171.255 | `Interface 3` |
| 0.0.0.0 | Matches only the default route | `Interface 4` |

   Working shown for the tricky ones
   - 172.168.163.151 — the third octet 163 is below the lowest configured network, 164. No specific entry covers it, so the default route is used.
   - 172.168.171.92 — 171 is the odd half of the 170/171 pair, so it belongs to 172.168.170.0/23.
   - Note that Interface 2 (172.168.168.0/23, covering third octets 168 and 169) is not used by any address in this list.

   - Rule to remember for a /23: the block always starts on an even third octet and covers that octet and the next one.

11. **Define distance Vector and Link state routing protocols.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 635 (ET: N/A)]*

Answer:

   Distance vector routing
   - Each router knows only the distance (metric) and direction (next hop) to every destination — hence "distance vector".
   - It periodically sends its `entire routing table` to its `directly connected neighbours` only.
   - On receiving a neighbour's table it applies the Bellman-Ford equation: cost to X through neighbour N = cost to N + N's cost to X, keeping the minimum.
   - It has no map of the network; it trusts what neighbours say. This is "routing by rumour".
   - Convergence is slow, and the count-to-infinity problem can occur; it is limited by split horizon, route poisoning, poison reverse and hold-down timers.
   - Metric: usually hop count. RIP allows at most 15 hops, so 16 means unreachable.
   - Examples: RIP, RIPv2, IGRP. EIGRP is an advanced form using the DUAL algorithm.
   - Low CPU and memory use, easy to configure — suited to small networks.

   Link state routing
   - Each router discovers its own directly connected links and their costs, and floods this information as an LSA to `every router in the area`, not just to neighbours.
   - Every router therefore builds an identical link-state database — a complete map of the topology.
   - Each router independently runs `Dijkstra's SPF algorithm` on that map to compute the shortest path to every destination.
   - Updates are sent only when something changes (plus a periodic refresh), and they are flooded immediately, so convergence is fast.
   - Metric: cost, normally derived from bandwidth.
   - Examples: OSPF, IS-IS.
   - Needs more CPU and memory, and careful hierarchical design with areas — suited to large networks.

| Point | Distance vector | Link state |
|---|---|---|
| Knowledge | Only what neighbours report | Full topology map |
| Sends | Whole table, to neighbours | Link information, to everyone in the area |
| Frequency | Periodic (RIP every 30 s) | On change only |
| Algorithm | Bellman-Ford | Dijkstra |
| Convergence | Slow | Fast |
| Loops | Possible; needs split horizon and hold-down | Rare, because every router sees the same map |
| Resources | Low CPU and memory | High CPU and memory |
| Scale | Small networks | Large networks |

12. **What are static and dynamic routing? Given their relative advantages.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 635 (ET: N/A)]*

Answer:

   Static routing
   - Routes are entered manually by the administrator with a command such as `ip route 192.168.2.0 255.255.255.0 10.0.0.2`.
   - The router never changes them by itself; if the path fails, traffic simply stops until someone edits the configuration.
   - Administrative distance is 1, so a static route beats every dynamic protocol.

   Dynamic routing
   - Routers exchange information automatically using a routing protocol — RIP, OSPF, EIGRP, IS-IS or BGP — and build their tables themselves.
   - When a link fails, the protocol detects it and recomputes an alternative path without human intervention.

   Relative advantages

   Advantages of static routing
   - No CPU, memory or bandwidth overhead — nothing is exchanged between routers.
   - Complete administrative control over exactly which path is used.
   - More secure: no routing updates to intercept, spoof or poison.
   - Predictable and easy to troubleshoot; the path never changes unexpectedly.
   - Ideal for a small network, a stub site with one exit, or a backup route with a higher administrative distance (a floating static route).

   Advantages of dynamic routing
   - Automatic adaptation — a failed link is routed around within seconds, with no human action.
   - Scalable — a network of hundreds of routers is impossible to maintain by hand.
   - Less administrative work; adding a new network is advertised automatically.
   - Load balancing across equal-cost (and in EIGRP, unequal-cost) paths.
   - Chooses the best path by a real metric, and keeps choosing it as conditions change.
   - Fewer human errors than manual entry.

   Disadvantages of each
   - Static: no fault tolerance, unmanageable at scale, and every change is a manual change.
   - Dynamic: consumes CPU, memory and bandwidth; more complex to design and troubleshoot; and routing updates are a security surface, which is why authentication is used.

   When to use which
   - Static — small networks, stub sites, default routes to an ISP, backup routes, and specific policy exceptions.
   - Dynamic — medium and large networks, any network with redundant paths, and anywhere fast automatic recovery is needed.
   - Most real networks use both: dynamic routing internally, and a static default route pointing at the ISP.

13. **What is Routing? Write down the difference between static routing and dynamic routing.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 837-838 (ET: N/A)]*

Answer:

   What is routing
   - Routing is the process of choosing a path for traffic from a source network to a destination network, and forwarding packets along it. A router looks at the destination IP address of each packet and consults its routing table, selecting the entry with the longest matching prefix.
   - The routing table can be filled in three ways: directly connected networks, static routes and dynamic routing protocols.

Static routing vs dynamic routing

| Point | Static routing | Dynamic routing |
|---|---|---|
| Configuration | Entered manually by the administrator | Learned automatically by a routing protocol |
| Adaptation | None; a failed link stops traffic | Automatic reroute within seconds |
| Protocols used | None | RIP, OSPF, EIGRP, IS-IS, BGP |
| CPU and memory | Almost none | Significant |
| Bandwidth | None used | Routing updates consume bandwidth |
| Administrative distance | 1 | RIP 120, OSPF 110, EIGRP 90, eBGP 20 |
| Security | High — nothing to intercept or spoof | Lower; updates need authentication |
| Scalability | Poor beyond a few routers | Excellent |
| Complexity | Simple to write, hard to maintain at scale | Complex to design, easy to maintain |
| Predictability | Completely predictable | Path may change with conditions |
| Best suited to | Small or stub networks, default routes, backup routes | Medium and large networks with redundant paths |

   - Most production networks combine the two: a dynamic protocol inside the organisation, and a static default route towards the ISP.
   - A floating static route (a static route with a deliberately high administrative distance) is a common way to provide a backup path that only activates when the dynamic route disappears.

14. **Name of the Algorithm RIP, OSPF and EIGRP routing protocol.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 838 (ET: N/A)]*

Answer: The algorithm used by each protocol.

| Protocol | Full form | Type | Algorithm | Metric |
|---|---|---|---|---|
| RIP | Routing Information Protocol | Distance vector | `Bellman-Ford` | Hop count, maximum 15 |
| OSPF | Open Shortest Path First | Link state | `Dijkstra (Shortest Path First)` | Cost = reference bandwidth ÷ interface bandwidth |
| EIGRP | Enhanced Interior Gateway Routing Protocol | Advanced distance vector (hybrid) | `DUAL — Diffusing Update Algorithm` | Composite: bandwidth and delay by default |

   Brief notes
   - RIP / Bellman-Ford — each router adds one hop to what its neighbours report and keeps the minimum. Simple, but slow to converge and vulnerable to count-to-infinity, which is why split horizon and hold-down timers are needed. Updates every 30 seconds. Administrative distance 120.
   - OSPF / Dijkstra — every router floods LSAs, builds an identical map of the area, and computes the shortest-path tree with itself at the root. Fast convergence, no hop limit, scales with areas. Runs on IP protocol 89. Administrative distance 110.
   - EIGRP / DUAL — keeps a topology table with a successor (best route) and a feasible successor (a pre-verified loop-free backup). If the successor fails, the feasible successor is installed immediately with no recomputation, which gives near-instant convergence. Administrative distance 90 (internal). It is Cisco-originated but was published as RFC 7868.

   - Also worth knowing: IS-IS uses Dijkstra like OSPF, and BGP uses no shortest-path algorithm at all — it selects by policy attributes.

15. **What is Autonomous system? What is the difference between Link state routing protocol and Distance vector routing protocol?** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 838-839 (ET: N/A)]*

Answer:

   What is an autonomous system
   - An Autonomous System (AS) is a collection of IP networks and routers under a single administrative authority that presents a common, clearly defined routing policy to the internet.
   - Each AS is identified by a globally unique Autonomous System Number (ASN), assigned by IANA through the regional registries. ASNs were originally 16 bits (1–65535) and are now 32 bits; 64512–65534 is reserved for private use.
   - Examples: an ISP, a large university, a bank with its own internet presence, or a content provider such as Google (AS15169).
   - Routing inside an AS uses an Interior Gateway Protocol (RIP, OSPF, EIGRP, IS-IS); routing between autonomous systems uses the Exterior Gateway Protocol BGP.
   - The purpose of the concept is scalability: the internet is not treated as millions of individual routers but as tens of thousands of autonomous systems, each of which internally does what it likes.

Link state vs distance vector

| Point | Distance vector | Link state |
|---|---|---|
| What each router knows | Distance and next hop only, as reported by neighbours | The full topology of the area |
| What it sends | Its entire routing table | Information about its own links (LSAs) |
| Sends to | Directly connected neighbours only | Every router in the area, by flooding |
| When it sends | Periodically (RIP every 30 s) plus on change | Only when something changes, plus periodic refresh |
| Algorithm | Bellman-Ford | Dijkstra (SPF) |
| Convergence | Slow | Fast |
| Loop risk | Real; needs split horizon, poison reverse, hold-down | Very low, since all routers share one map |
| Count to infinity | Possible | Not possible |
| CPU and memory | Low | High |
| Bandwidth used | Higher (whole table, repeatedly) | Lower after the initial flood |
| Hierarchy | None | Areas, with a backbone area 0 |
| Scale | Small networks | Large networks |
| Examples | RIP, RIPv2, IGRP | OSPF, IS-IS |

   - EIGRP sits between the two: it is a distance-vector protocol at heart, but its DUAL algorithm and topology table give it link-state-like convergence speed.

16. **Cost calculation of EIGRP formula.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 839 (ET: N/A)]*

Answer: EIGRP uses a composite metric built from up to five components, weighted by the K values.

   Full formula
   ```
   Metric = 256 × [ (K1 × Bandwidth) + (K2 × Bandwidth) / (256 − Load) + (K3 × Delay) ]
                 × [ K5 / (Reliability + K4) ]
   ```
   - The last bracket is applied only when K5 is not zero.

   Default K values
   ```
   K1 = 1, K2 = 0, K3 = 1, K4 = 0, K5 = 0
   ```

   Simplified default formula
   - With the defaults, the load, reliability and MTU terms drop out entirely:
   ```
   Metric = 256 × (Bandwidth + Delay)
   ```
   where
   ```
   Bandwidth = 10,000,000 / (minimum bandwidth in kbps along the path)
   Delay     = (sum of all interface delays in microseconds) / 10
   ```

   Worked example
   - Path: FastEthernet (100,000 kbps, delay 100 µs) then Serial (1544 kbps, delay 20,000 µs).
   - Minimum bandwidth along the path = 1544 kbps
   ```
   Bandwidth term = 10,000,000 / 1544        = 6476  (integer division)
   Delay term     = (100 + 20,000) / 10      = 2010
   Metric         = 256 × (6476 + 2010)      = 256 × 8486 = 2,172,416
   ```

   Points to remember
   - Only the `minimum` bandwidth on the whole path is used, but the `sum` of all delays.
   - Bandwidth is expressed in kbps and delay in tens of microseconds; both use integer arithmetic, so remainders are discarded.
   - Load and reliability are excluded by default because they change constantly, and a metric that keeps changing causes route flapping.
   - The K values must match on both routers or the neighbour adjacency will not form.
   - Administrative distance: 90 for internal EIGRP, 170 for external.

17. **Given a totology of distance vector routing. Find the table of each node for the 1^{\text{st}} route.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 859-860 (ET: N/A)]*

Answer: The topology figure was not printed with the question, so the distance-vector procedure is given with a worked example that can be adapted to any topology.

   The algorithm (Bellman-Ford, as used by RIP)
   - Step 1 — Initialisation. Each node's table contains 0 to itself, the link cost to each direct neighbour, and infinity to every other node.
   - Step 2 — Exchange. Each node sends its whole distance vector to its direct neighbours only.
   - Step 3 — Update. On receiving neighbour N's vector, node X computes for every destination D:
   ```
   cost(X, D) = min over all neighbours N of [ cost(X, N) + cost(N, D) ]
   ```
   and records N as the next hop for the minimum.
   - Step 4 — Repeat until no table changes. That state is convergence.

   Worked example
   ```
           2          3
      A -------- B -------- C
       \                   /
        \_______ 7 _______/
   ```

Initial tables (round 0 — direct links only)

| From A | Cost | Next hop |
|---|---|---|
| A | 0 | — |
| B | 2 | B |
| C | 7 | C |

| From B | Cost | Next hop |
|---|---|---|
| A | 2 | A |
| B | 0 | — |
| C | 3 | C |

| From C | Cost | Next hop |
|---|---|---|
| A | 7 | A |
| B | 3 | B |
| C | 0 | — |

   After the first exchange (round 1)
   - A learns from B: cost to C via B = 2+3 = `5` (better than direct 7) → A updates. C learns from B: cost to A via B = 3+2 = `5` (better than direct 7) → C updates. B already has the best routes, so no change.

| From A | Cost | Next hop |
|---|---|---|
| A | 0 | — |
| B | 2 | B |
| C | `5` | `B` |

| From C | Cost | Next hop |
|---|---|---|
| A | `5` | `B` |
| B | 3 | B |
| C | 0 | — |

   - Round 2 produces no further change, so the network has converged.

   Key points: each node knows only distances/next hops, never the full topology ("routing by rumour"); convergence is slow and count-to-infinity can occur on link failure (countered by split horizon, poison reverse, hold-down timers); RIP uses hop count, max 15 (16 = unreachable). <!-- verify -->

18. **What is difference between link state routing and distance vector routing?** *[Sonali Bank Ltd. Officer IT 2021 compact it 909 (ET: N/A)]*

Answer:

| Point | Distance vector routing | Link state routing |
|---|---|---|
| What each router knows | Only the distance and direction reported by its neighbours | A complete map of the whole area |
| Information sent | The entire routing table | Only its own link information (LSA) |
| Sent to | Directly connected neighbours | Every router in the area, by flooding |
| When sent | Periodically (RIP every 30 s) and on change | Only when a change occurs, plus a periodic refresh |
| Algorithm | Bellman-Ford | Dijkstra (Shortest Path First) |
| Metric | Usually hop count | Cost, derived from bandwidth |
| Convergence | Slow | Fast |
| Routing loops | Possible; needs split horizon, poison reverse, hold-down | Very unlikely, since all routers share one map |
| Count to infinity | Can occur | Cannot occur |
| CPU and memory | Low | High |
| Bandwidth used | Higher — the whole table, repeatedly | Lower after the initial flood |
| Hierarchy | None | Areas, with backbone area 0 |
| Scalability | Small networks | Large networks |
| Configuration | Simple | Complex, needs area design |
| Examples | RIP, RIPv2, IGRP | OSPF, IS-IS |

   Core distinction
   - Distance vector: "tell your neighbours everything you know."
   - Link state: "tell everyone what you know about yourself."
   - That single difference explains the rest of the table — the algorithm each can use, the convergence speed, the loop behaviour and the resource cost.
   - EIGRP is a hybrid: distance vector in principle, but its DUAL algorithm and pre-computed feasible successors give it link-state-like convergence.


19. **OSPF & Dijkstra Algorithm: What is Link-State Advertisement (LSA) used for in OSPF? How does Dijkstra's shortest path algorithm work in OSPF routing?** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: Open Shortest Path First (OSPF) is an Interior Gateway Protocol (IGP) based on the link-state routing algorithm.

    - What Link-State Advertisement (LSA) is Used For:
      - LSAs are data packets generated by OSPF routers to advertise the state and cost of their local interfaces, neighboring links, and reachable network prefixes.
      - LSAs are reliably flooded throughout an OSPF area.
      - All routers in the same area collect these LSAs to construct an identical Link-State Database (LSDB), which acts as a complete topological map of the network.
      - Types of LSAs include Type 1 (Router LSA), Type 2 (Network LSA), Type 3 (Summary LSA), and Type 5 (AS-External LSA).

    - How Dijkstra's Algorithm Works in OSPF:
      - Step 1 (Graph Representation): The router treats the LSDB as a directed weighted graph where routers are nodes and links are edges with assigned costs (Cost = Reference Bandwidth / Interface Bandwidth).
      - Step 2 (Root Placement): The executing router places itself as the root node of the Shortest Path First (SPF) tree.
      - Step 3 (Iterative Path Computation):
        - Maintains two sets: visited nodes with permanent shortest distances, and unvisited candidate neighbor nodes.
        - Examines unvisited neighbors of the current node, computes cumulative path cost from the root, and updates tentative costs.
        - Selects the unvisited node with the smallest cumulative cost and marks it as permanent.
        - Repeats until all network destinations are included in the tree.
      - Step 4 (Routing Table Insertion): The resulting SPF tree determines the loop-free shortest path and next-hop IP interface for each destination subnet, installing them into the IP routing table.

20. **Border Gateway Protocol (BGP): List 5 steps/attributes used by BGP for best path selection, ordered from highest to lowest priority.** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: When a BGP router receives multiple routes to the same destination prefix, it evaluates path attributes sequentially and selects the best path using the following criteria (ordered highest to lowest priority):

    - 1. Highest Weight (Cisco proprietary):
      Evaluated first. A locally configured attribute on the router; highest weight wins (default 0, 32768 for locally originated routes). It is local to the router and not advertised to peers.
    - 2. Highest LOCAL_PREF (Local Preference):
      Standard BGP attribute advertised across internal BGP (iBGP) peers within the same Autonomous System (AS). Highest LOCAL_PREF wins (default 100).
    - 3. Locally Originated Routes:
      Prefers the path that was originated locally on the router via `network` or `aggregate` command over routes learned from other BGP peers.
    - 4. Shortest AS_PATH:
      Prefers the path traversing the fewest Autonomous System numbers in the AS_PATH attribute (shortest AS path length).
    - 5. Lowest Origin Code:
      Prefers the route with the lowest origin type: IGP (Internal) is preferred over EGP (Exterior), which is preferred over INCOMPLETE (redistributed routes).
    - Subsequent tie-breakers (if still tied): Lowest MED (Multi-Exit Discriminator) -> eBGP over iBGP -> Lowest IGP metric to BGP next hop -> Lowest BGP Router ID.

21. **A core router receives a packet with destination IP address 192.168.20.45. The router's forwarding table contains the following overlapping routes: 192.168.0.0/16, 192.168.16.0/20, 192.168.20.0/22, 192.168.20.32/27. Identify the exact routing interface the router will use to forward this packet.** *[RAKUB Assistant Network Engineer 05-06-2026]*

    Answer: Under standard IP forwarding, routers resolve overlapping routes using the Longest Prefix Match (LPM) rule, selecting the matching route with the most specific (longest) subnet mask.

    - Address Analysis of Destination IP (192.168.20.45):
      - Route 1: `192.168.0.0/16`
        Matches address range: 192.168.0.0 to 192.168.255.255. Match length = 16 bits.
      - Route 2: `192.168.16.0/20`
        Block size = 2^(32-20) = 4096 (16 in 3rd octet).
        Matches address range: 192.168.16.0 to 192.168.31.255. Match length = 20 bits.
      - Route 3: `192.168.20.0/22`
        Block size = 2^(32-22) = 1024 (4 in 3rd octet).
        Matches address range: 192.168.20.0 to 192.168.23.255. Match length = 22 bits.
      - Route 4: `192.168.20.32/27`
        4th octet block size = 2^(32-27) = 32.
        Subnet range: 192.168.20.32 to 192.168.20.63.
        Since 45 falls between 32 and 63, this route matches! Match length = 27 bits.

    - Decision:
      All four routes encompass destination IP 192.168.20.45. Applying the Longest Prefix Match rule:
      27 bits > 22 bits > 20 bits > 16 bits.

    - Conclusion:
      The router will forward the packet using the interface associated with the route `192.168.20.32/27`.

### Off-topic Math Problem (1)

1. **The trip from Dhata to Rajshahi takes 4\frac{1}{2} hours when travelling at a constant speed of 70 miles per hour. How long, in hours, does the trip take when travelling at a constant speed of 60 miles per hour.** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 357]]*

Answer:

   Step 1: Calculate total distance ($d$):
   - Given Speed ($v_1$) = $70\text{ mph}$
   - Time ($t_1$) = $4\frac{1}{2}\text{ hours} = 4.5\text{ hours} = \frac{9}{2}\text{ hours}$
   $$\text{Distance } (d) = v_1 \times t_1 = 70 \times 4.5 = 315\text{ miles}$$

   Step 2: Calculate time at new speed ($v_2 = 60\text{ mph}$):
   $$\text{New Time } (t_2) = \frac{\text{Distance } (d)}{v_2} = \frac{315}{60} = \frac{21}{4} = 5.25\text{ hours}$$

   - $5.25\text{ hours} = 5\frac{1}{4}\text{ hours} = 5\text{ hours and } 15\text{ minutes}$.

   Final Answer: 5.25 hours (or $5\frac{1}{4}$ hours).

## Physical Layer & Transmission Media (Cables & Wiring) (21)


### Physical Layer & Transmission Media (15)

1. **Straight through connection vs Crossover connection.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1448 (ET: N/A)]*

Answer: The difference is in how the two ends of the cable are wired.

| Point | Straight-through | Crossover |
|---|---|---|
| Wiring | Both ends use the same standard (T568A–T568A or T568B–T568B) | One end T568A, the other end T568B |
| Effect | Pin 1 to pin 1, pin 2 to pin 2, and so on | Transmit and receive pairs are swapped |
| Connects | Unlike devices | Like devices |
| Examples | PC to switch, PC to hub, router to switch, switch to router | PC to PC, switch to switch, router to router, PC to router |
| Pins swapped | None | 1↔3 and 2↔6 |
| Common use | Almost all normal cabling | Rare today |

   T568B colour order (the common standard)
   ```
   Pin 1  White/Orange      Pin 5  White/Blue
   Pin 2  Orange            Pin 6  Green
   Pin 3  White/Green       Pin 7  White/Brown
   Pin 4  Blue              Pin 8  Brown
   ```
   - T568A swaps the orange and green pairs. Both are electrically identical; only the colour order differs.

   Why the crossover exists
   - On a PC, pins 1 and 2 transmit while 3 and 6 receive. A switch is wired the opposite way (MDI-X), so a straight cable already lines up transmit with receive.
   - Connect two PCs directly and both would transmit on 1 and 2, so nothing is received. The crossover swaps the pairs to fix this.

   ```
   STRAIGHT-THROUGH        CROSSOVER
   1 --------- 1           1 ----\ /---- 1
   2 --------- 2           2 ---\ X /--- 2
   3 --------- 3           3 ----/ \---- 3
   6 --------- 6           6 ---------- 6
   ```

   - Modern relevance: almost every device made since about 2005 supports `Auto-MDI/MDIX`, which detects the wiring and adjusts automatically. In practice a straight-through cable now works everywhere, and crossover cables survive mainly on legacy equipment and in exam questions.

2. **Which transmission medium is used in LAN? Write their maximum length and capacity (bps).** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1452 (ET: N/A)]*

Answer: The transmission media used in a LAN, with their limits.

| Medium | Standard | Maximum length | Maximum capacity |
|---|---|---|---|
| UTP Cat5e | 1000BASE-T | 100 m | 1 Gbps |
| UTP Cat6 | 1000BASE-T / 10GBASE-T | 100 m at 1 Gbps, 55 m at 10 Gbps | 10 Gbps |
| UTP Cat6a | 10GBASE-T | 100 m | 10 Gbps |
| UTP Cat7 / Cat8 | 40GBASE-T | 100 m / 30 m | 10–40 Gbps |
| Coaxial (10BASE2, thin) | 10BASE2 | 185 m | 10 Mbps |
| Coaxial (10BASE5, thick) | 10BASE5 | 500 m | 10 Mbps |
| Multimode fibre | 1000BASE-SX, 10GBASE-SR | 550 m (1 Gbps), 300 m (10 Gbps) | 10–100 Gbps |
| Single-mode fibre | 1000BASE-LX, 10GBASE-LR | 10 km, up to 80 km with ZR optics | 100 Gbps and beyond |
| Wireless (Wi-Fi 6) | IEEE 802.11ax | 30–100 m indoors | Up to about 9.6 Gbps shared |

   The most common LAN medium
   - `UTP Cat5e or Cat6 with RJ45 connectors` is the standard choice for the horizontal cabling that reaches each desk: cheap, easy to terminate, and adequate at 1 Gbps to 100 m.
   - Optical fibre is used for the backbone between floors and buildings, because it has no distance limit at LAN scale and is immune to electrical interference.

   Why 100 m is the limit for UTP
   - The standard allows 90 m of solid horizontal cable plus 5 m of stranded patch cable at each end. Beyond that, attenuation weakens the signal and propagation delay breaks the collision-detection timing of the original Ethernet design.
   - A repeater, switch or media converter is used to go further.

3. **IEEE __________ Standard used Ethernet LAN?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: Ethernet LAN uses the `IEEE 802.3` standard.

   - IEEE 802.3 defines both the physical layer and the MAC sub-layer of wired Ethernet, including frame format, addressing and the CSMA/CD access method used on shared media.

The IEEE 802 family

| Standard | Technology |
|---|---|
| 802.1 | Bridging, VLANs (802.1Q), Spanning Tree |
| 802.2 | LLC (Logical Link Control) |
| `802.3` | `Ethernet` (CSMA/CD) |
| 802.4 | Token Bus (obsolete) |
| 802.5 | Token Ring (obsolete) |
| 802.11 | Wireless LAN (Wi-Fi) |
| 802.15.1 | Bluetooth |
| 802.15.4 | Zigbee, low-rate WPAN |
| 802.16 | WiMAX |
| 802.3af / 802.3at | Power over Ethernet |

   Common 802.3 variants
   - 10BASE-T (10 Mbps), 100BASE-TX (Fast Ethernet), 1000BASE-T (Gigabit), 10GBASE-T (10 Gigabit), and the fibre versions 1000BASE-SX and 1000BASE-LX.
   - The naming reads as: speed, BASE for baseband signalling, and then the medium or reach — T for twisted pair, F or S/L for fibre.

4. **What is the connector name copper cable in LAN?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*

Answer: The connector used with copper cable in a LAN is the `RJ45` connector.

   - Full form: Registered Jack 45. It is an 8-position, 8-contact (8P8C) modular plug used to terminate UTP and STP twisted-pair cable.
   - It carries four pairs — eight wires — wired to either the T568A or the T568B colour standard.
   - It is used with Cat5e, Cat6, Cat6a and Cat7 cables for 10BASE-T through 10GBASE-T Ethernet.
   - Tools: a crimping tool to attach it, and a cable tester to verify continuity and pair order.

Other connectors worth knowing

| Connector | Used with |
|---|---|
| `RJ45` | UTP/STP Ethernet — 8 pins |
| RJ11 | Telephone line and DSL — 4 or 6 pins, physically smaller |
| BNC | Thin coaxial cable, 10BASE2 |
| AUI / Vampire tap | Thick coaxial cable, 10BASE5 |
| F-type | Cable TV and cable modem coaxial |
| SC, LC, ST, MTRJ | Optical fibre |
| GBIC / SFP / SFP+ | Transceiver modules in switches |

   - Note that RJ45 and RJ11 look similar but are not interchangeable — RJ11 is narrower and will damage an RJ45 port's contacts if forced in.

5. **What are the different types of transmission media used for data communication? Explain their advantages and disadvantages.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 326 (ET: BIBM)]*

Answer: Transmission media are divided into guided (wired) and unguided (wireless).

   GUIDED MEDIA

   1. Twisted pair (UTP/STP) — insulated copper pairs twisted to cancel noise/crosstalk. Cat5e (1 Gbps), Cat6 (10 Gbps/55m), Cat6a (10 Gbps/100m); max run 100m, RJ45.
   - Advantages: cheapest, easy to install, flexible, universally supported. Disadvantages: limited to 100m, susceptible to EMI/crosstalk, lower bandwidth than fibre, tappable.

   2. Coaxial cable — copper core + insulation + braided shield + jacket; shield gives good noise immunity. Thinnet 10BASE2 (185m), thicknet 10BASE5 (500m); used for CATV/cable internet.
   - Advantages: better noise immunity & longer runs than twisted pair. Disadvantages: bulky, costlier than UTP, harder to install, obsolete for LANs.

   3. Optical fibre — glass/plastic core carrying light by total internal reflection. Single-mode (laser, tens of km) vs multimode (LED/VCSEL, hundreds of m).
   - Advantages: highest bandwidth (Tbps with WDM), very low attenuation, immune to EMI/RFI, hard to tap. Disadvantages: expensive, fragile, needs skilled splicing, carries no power.

   UNGUIDED MEDIA

   4. Radio waves (3 kHz-1 GHz) — omnidirectional, passes through walls; Wi-Fi, Bluetooth, mobile networks.
   - Advantages: mobility, no cabling. Disadvantages: shared bandwidth, interference, weaker security.

   5. Microwave (1-300 GHz) — directional, line-of-sight; point-to-point links, satellite uplinks.
   - Advantages: high bandwidth over long distance without cabling. Disadvantages: needs clear LOS, affected by rain, needs licence/towers.

   6. Infrared — short range, line-of-sight, blocked by walls; remote controls, device links.
   - Advantages: cheap, secure (can't leave room), no licence. Disadvantages: very short range, disturbed by sunlight.

   7. Satellite — reaches anywhere on earth including oceans/remote regions.
   - Advantages: enormous coverage, good for broadcast/disaster recovery. Disadvantages: high cost, ~250ms one-way latency (geostationary; LEO reduces this).

Choosing between them

| Requirement | Best choice |
|---|---|
| Cheap desk connection | UTP Cat6 |
| Long distance, high bandwidth | Single-mode fibre |
| Immunity to interference | Fibre |
| Mobility | Wi-Fi or cellular |
| Remote area, no infrastructure | Satellite |

6. **Difference between Guided and Unguided media. Difference between STP and UTP. Why using benefit UTP instead of STP?** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 523 (ET: MIST)]*

Answer:

(a) Guided vs unguided media

| Point | Guided (wired) | Unguided (wireless) |
|---|---|---|
| Path | A physical conductor confines the signal | The signal travels through free space |
| Direction | Point to point along the cable | Broadcast in all directions (or a beam) |
| Examples | Twisted pair, coaxial, optical fibre | Radio, microwave, infrared, satellite |
| Bandwidth | Very high, especially fibre | Lower and shared |
| Interference | Low, and shielded further in STP and fibre | High — other signals, weather, obstacles |
| Security | Better; physical access is needed to tap | Weaker; anyone in range can capture the signal |
| Installation | Cabling cost and effort | Quick, no cabling |
| Mobility | None | Full |
| Distance | Limited by attenuation, but fibre reaches far | Limited by power, obstacles and frequency |
| Cost | Higher installation, lower running cost | Lower installation, licence fees possible |

(b) STP vs UTP

| Point | UTP (Unshielded Twisted Pair) | STP (Shielded Twisted Pair) |
|---|---|---|
| Shielding | None — twisting alone resists noise | Foil or braid around each pair and/or the whole bundle |
| Noise immunity | Moderate | High |
| Cost | Cheaper | More expensive |
| Diameter and weight | Thin, light | Thick, heavy |
| Flexibility | Easy to pull round corners | Stiff, larger bend radius |
| Installation | Simple; no earthing needed | Must be properly grounded at one end, or the shield becomes an antenna |
| Termination | Standard RJ45, quick | Needs shielded connectors and more care |
| Speed and distance | 1–10 Gbps to 100 m | Same, but more reliable in noisy places |
| Typical use | Offices, homes, most LANs | Factories, hospitals, near heavy machinery, data centres |

   (c) Why UTP is preferred over STP
   - `Lower cost` (cable + connectors), `easier installation` (thinner, flexible, no grounding scheme needed), `no grounding risk` (a badly earthed STP shield can turn into an antenna or ground loop), `sufficient performance` (twisting alone gives enough noise rejection for 1-10 Gbps in a normal office), and `standard RJ45` tools every technician already has.
   - STP is still preferred where interference is genuinely severe: near motors, welding equipment, X-ray machines, or long runs beside power cables.

7. **What is the main benefit of broadband transmission system compared to baseband? What is the attenuation of transmission media? Distinguish between twisted pair, co-axial cable and fiber optics in tabular form.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 530 (ET: MIST)]*

Answer:

(a) Main benefit of broadband over baseband

| Point | Baseband | Broadband |
|---|---|---|
| Signal | The digital signal is placed directly on the medium | Signals are modulated onto different carrier frequencies |
| Channels | One channel uses the whole medium | Many channels share the medium by FDM |
| Direction | Usually bidirectional (half duplex) | Usually unidirectional per channel |
| Distance | Shorter; needs repeaters | Longer; uses amplifiers |
| Example | Ethernet (10BASE-T) | Cable TV, ADSL, cable internet |

   - Main benefit: broadband carries `multiple simultaneous signals over one medium` by dividing it into frequency channels — one coax can carry dozens of TV channels plus internet data at once, and reaches further since amplifiers handle analogue signals over long distances.

   (b) Attenuation of transmission media
   - Attenuation is the loss of signal strength through a medium (absorption + resistance), measured as `Attenuation (dB) = 10 log10(P2/P1)` (negative = loss). It increases with distance and frequency, hence cable length limits.
   - Remedies: amplifiers (analogue) and repeaters (digital — regenerate a clean signal rather than amplifying noise too).
   - Typical values: UTP Cat5e/6 — high (100m limit); coaxial — lower (185-500m runs); fibre — extremely low (~0.2 dB/km at 1550nm), so it spans tens of km without regeneration.

(c) Twisted pair vs coaxial vs fibre optic

| Point | Twisted pair | Coaxial cable | Optical fibre |
|---|---|---|---|
| Signal carried | Electrical | Electrical | Light |
| Bandwidth | Up to about 10 Gbps | Up to about 1 Gbps typical | Terabits with WDM |
| Distance | 100 m | 185 m (thin), 500 m (thick) | 300 m to 80 km and beyond |
| Attenuation | High | Medium | Very low |
| EMI immunity | Poor (UTP), better (STP) | Good, thanks to the shield | Complete immunity |
| Crosstalk | Present | Very low | None |
| Security | Easy to tap | Can be tapped | Very hard to tap undetected |
| Cost | Lowest | Medium | Highest (cable and equipment) |
| Installation | Easy | Moderate | Skilled work; splicing needs a fusion splicer |
| Flexibility | Very flexible | Stiff | Fragile, minimum bend radius |
| Weight | Light | Heavy | Very light |
| Connector | RJ45 | BNC, F-type | SC, LC, ST |
| Typical use | Desk connections in a LAN | Cable TV, HFC broadband | Backbone, WAN, submarine cables |

8. **Why we used straight-through and cross cable with example?** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 595 (ET: N/A)]*

Answer:

   Why the two cable types exist
   - A network interface transmits on one pair and receives on another. On a PC or router (MDI), pins 1 and 2 transmit and pins 3 and 6 receive. On a switch or hub (MDI-X), the roles are reversed internally.
   - Connecting two devices therefore requires that one side's transmit reaches the other side's receive. Whether the crossing is needed in the cable depends on whether the two devices are of the same type or not.

   Straight-through cable
   - Both ends wired identically (T568A–T568A or T568B–T568B). Pin 1 to pin 1, and so on.
   - Used to connect `unlike` devices, where one is MDI and the other MDI-X, so the crossing already happens inside the switch.
   - Examples:
     - PC to switch
     - PC to hub
     - Router to switch
     - Switch to router
     - Wireless access point to switch

   Crossover cable
   - One end T568A, the other T568B, which swaps pins 1↔3 and 2↔6.
   - Used to connect `like` devices, where both would otherwise transmit on the same pins.
   - Examples:
     - PC to PC directly
     - Switch to switch
     - Router to router
     - Hub to hub
     - PC to router (both are MDI, so this needs a crossover)

   ```
   STRAIGHT-THROUGH                CROSSOVER
   PC  1 TX ------- 1 RX  Switch   PC-A 1 TX ---\ /--- 1 TX PC-B
   PC  2 TX ------- 2 RX  Switch   PC-A 2 TX --\ X /-- 2 TX PC-B
   PC  3 RX ------- 3 TX  Switch   PC-A 3 RX --/ \--- 3 RX PC-B
   PC  6 RX ------- 6 TX  Switch   PC-A 6 RX -------- 6 RX PC-B
      (switch crosses internally)     (cable does the crossing)
   ```

   Memory rule
   - Different devices -> straight-through. Same devices -> crossover.
   - The one exception people forget is PC to router: although they look different, both are MDI, so a crossover is required on old equipment.

   Modern practice
   - Almost all equipment made since around 2005 supports `Auto-MDI/MDIX`, which senses the wiring and switches internally. With such equipment either cable works, and crossover cables have largely disappeared from use.

9. **(খ) Fiber optic cable, Twisted pair cable এবং Co-axial cable এর সুবিধাগুলো বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 629 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

   Optical fibre cable — advantages
   - Enormous bandwidth: terabits per second on a single fibre using WDM, far beyond any copper medium.
   - Very low attenuation, about 0.2 dB per kilometre, so signals travel tens of kilometres without regeneration.
   - Complete immunity to electromagnetic and radio interference, since it carries light, not electricity. It can run beside power cables safely.
   - No crosstalk between fibres.
   - Very high security: tapping a fibre without being detected is extremely difficult.
   - Light and thin, so a single duct carries far more capacity than with copper.
   - No electrical hazard, no spark risk, and no earthing problems — it is safe in explosive or high-voltage environments.
   - Not affected by corrosion or moisture in the way copper is.

   Twisted pair cable — advantages
   - Cheapest of all media, both cable and connectors.
   - Very easy to install, terminate and test; ordinary RJ45 plugs and a crimping tool are enough.
   - Thin, light and flexible, so it pulls easily through conduit and around corners.
   - Universally supported — every PC, switch and printer has an RJ45 port.
   - Adequate performance for almost all desk connections: 1 Gbps on Cat5e and 10 Gbps on Cat6a, both to 100 m.
   - Supports Power over Ethernet, so a single cable powers an IP phone, camera or access point.
   - Twisting itself cancels much of the external noise, and the shielded version (STP) handles noisy environments.

   Coaxial cable — advantages
   - Better noise immunity than unshielded twisted pair, because of the braided shield around the conductor.
   - Longer runs than twisted pair: 185 m for thinnet and 500 m for thicknet.
   - Higher bandwidth than early twisted pair, and a broadband coaxial system carries many frequency-division channels at once — this is how cable TV delivers dozens of channels plus internet on one cable.
   - Robust and durable; the construction resists physical damage.
   - Well suited to CATV and HFC broadband distribution, where it is still in wide use.

   - Summary of when each is chosen: fibre for backbone and long distance, twisted pair for the last hundred metres to the desk, coaxial for television and cable-broadband distribution.

10. **What happens when you use cables longer than the prescribed length in a network?** *[BOF Assistant Programmer 2022 compact it 732 (ET: MIST)]*

Answer: Exceeding the specified cable length causes the signal to degrade beyond what the receiver can correctly interpret. Several distinct problems appear.

   1. Attenuation
   - The signal loses strength with distance. Past the limit it becomes too weak for the receiver to distinguish 1 from 0, so bits are misread.

   2. Increased errors and retransmissions
   - Frames fail their CRC and are discarded. TCP retransmits them, so throughput falls sharply even though the link appears to be up.

   3. Intermittent or no connectivity
   - The link may fail to come up at all, or come up and drop repeatedly — the hardest kind of fault to diagnose, because it works sometimes.

   4. Timing and collision-detection failure (on shared Ethernet)
   - Classic Ethernet requires that a station still be transmitting when a collision reaches it. Excess length increases propagation delay, so collisions are detected too late — `late collisions` — and the frame is lost without retransmission by the MAC layer.

   5. Distortion and jitter
   - Different frequency components attenuate differently and arrive at slightly different times, spreading pulses into one another (intersymbol interference) and making the receiver's clock recovery unreliable.

   6. Speed negotiation dropping
   - A gigabit link may negotiate down to 100 Mbps, or a 10 Gbps link to 1 Gbps, because the higher speed cannot be sustained over the distance.

   7. More noise pickup
   - A longer run acts as a longer antenna, collecting more EMI and crosstalk.

Standard limits

| Medium | Limit |
|---|---|
| UTP Cat5e/Cat6 | 100 m (90 m solid + 2 × 5 m patch) |
| Coaxial 10BASE2 | 185 m |
| Coaxial 10BASE5 | 500 m |
| Multimode fibre | 550 m at 1 Gbps, 300 m at 10 Gbps |
| Single-mode fibre | 10 km, more with specialised optics |

   Solutions
   - Insert a `repeater` or, better, a `switch` at the midpoint to regenerate the signal.
   - Use `optical fibre` for the long run and a media converter at each end.
   - Redesign the cabling so that each horizontal run stays within 100 m by placing an intermediate distribution frame.
   - For a link that must be long and cheap, consider a wireless bridge instead.

11. **(ii) ব্যাখ্যা করুন: (a) 10Base5 (b) 10BaseF** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 789 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The naming convention reads as `<speed> BASE <medium or segment length>`.

   (a) 10BASE5 — "Thick Ethernet" or Thicknet
   - `10` = 10 Mbps data rate.
   - `BASE` = baseband signalling, meaning the digital signal occupies the whole medium with no modulation.
   - `5` = maximum segment length of 500 metres.
   - Medium: thick coaxial cable, about 10 mm diameter, rigid and yellow, hence the nickname "frozen yellow garden hose".
   - Topology: bus. Stations attach with a `vampire tap` that pierces the jacket to reach the core, connected through an AUI cable to a transceiver.
   - Rules: maximum 100 stations per segment, taps at least 2.5 m apart, both ends terminated with 50-ohm terminators, and the 5-4-3 rule (up to 5 segments, 4 repeaters, 3 populated).
   - It was the original Ethernet (IEEE 802.3, 1983), and it is completely obsolete: expensive, hard to install, and a single break brought down the entire segment.

   (b) 10BASE-F — Fibre Ethernet
   - `10` = 10 Mbps.
   - `BASE` = baseband.
   - `F` = optical fibre as the medium.
   - Uses two multimode fibres, one for transmit and one for receive, so it is naturally full duplex capable.
   - Segment length up to 2000 m, far beyond copper, because fibre attenuation is very low.
   - Complete immunity to EMI, so it suits runs between buildings, through industrial areas, or anywhere lightning or ground-potential differences make copper dangerous.
   - Variants: 10BASE-FL (link, 2 km, the common one), 10BASE-FB (backbone, for repeater interconnection) and 10BASE-FP (passive star).

Comparison

| Point | 10BASE5 | 10BASE-F |
|---|---|---|
| Medium | Thick coaxial | Optical fibre |
| Segment length | 500 m | 2000 m |
| Topology | Bus | Point to point / star |
| EMI immunity | Moderate | Complete |
| Installation | Very difficult | Skilled, needs splicing |
| Status | Obsolete | Superseded by 100BASE-FX and gigabit fibre |

12. **Explain 10baseT.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 839 (ET: N/A)]*

Answer: 10BASE-T is the IEEE 802.3i Ethernet standard that runs at 10 Mbps over twisted-pair cable. It is the version that made Ethernet universal.

   Reading the name
   - `10` = 10 Mbps data rate.
   - `BASE` = baseband signalling; the digital signal uses the entire medium with no carrier modulation.
   - `T` = twisted pair as the medium.

   Specifications
   - Medium: Category 3 or better UTP, using two of the four pairs — one for transmit (pins 1 and 2) and one for receive (pins 3 and 6).
   - Connector: RJ45.
   - Maximum segment length: `100 m` from the station to the hub or switch.
   - Topology: physical `star` — every station has its own cable to a central hub or switch. Logically it behaved as a bus when hubs were used.
   - Encoding: Manchester, which is self-clocking, so no separate clock line is needed. This costs bandwidth: 10 Mbps of data needs 20 Mbaud of signalling.
   - Access method: CSMA/CD on a hub; not needed on a full-duplex switched link.
   - Rules: the 5-4-3 rule for repeaters, and a minimum frame size of 64 bytes so that collisions are always detected in time.

   Why it replaced coaxial Ethernet
   - Star topology means one broken cable affects only one station, whereas a break in a 10BASE2 or 10BASE5 bus killed the whole segment.
   - Cheap, thin, flexible cable that is easy to install and terminate.
   - Easy to add or move a station — just patch a new port.
   - Central management and easy fault isolation; a link light shows immediately whether a station is connected.
   - It made structured cabling possible, which is why every modern building is wired this way.

   The family that followed
   - 100BASE-TX (Fast Ethernet, Cat5, 100 Mbps), 1000BASE-T (Gigabit, Cat5e, uses all four pairs), 10GBASE-T (Cat6a). All keep the 100 m limit and the RJ45 connector.

13. **Which media transfer data with higher bandwidth? Advantages of this media.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 843 (ET: N/A)]*

Answer: `Optical fibre` transfers data with the highest bandwidth of any transmission medium.

   Capacity
   - A single fibre carries terabits per second when wavelength division multiplexing is used: DWDM puts 40 to 160 separate wavelengths on one strand, each carrying 100 Gbps or more.
   - Individual links: 10, 40, 100 and 400 Gbps Ethernet are all standard, and submarine cables carry hundreds of terabits per fibre pair.
   - Copper, by comparison, tops out at about 10–40 Gbps over 30–100 m.

   Advantages of optical fibre

   - Enormous bandwidth — the usable optical spectrum is vastly wider than anything copper can support, and WDM multiplies it further.
   - Very low attenuation, about 0.2 dB per kilometre at 1550 nm, so signals travel 80 km or more without regeneration. Copper needs a repeater every 100 m.
   - Complete immunity to electromagnetic and radio interference, because it carries light rather than current. It can be run beside power cables, motors and radio transmitters with no effect.
   - No crosstalk between fibres in the same cable.
   - High security: tapping a fibre requires physically bending or breaking it, which is detectable, so eavesdropping is very difficult.
   - Light and thin — a fibre cable of the same capacity weighs a fraction of copper, so ducts hold far more capacity.
   - No electrical hazard: no sparks, no short circuits, no ground loops and no lightning-induced surges. It is safe in explosive atmospheres and between buildings at different ground potentials.
   - Not corroded by moisture the way copper conductors are.
   - Long service life and excellent future-proofing — the same installed fibre supports higher speeds simply by changing the transceivers at each end.

   Disadvantages, for balance
   - Higher cost of cable, transceivers and test equipment; fragile with a minimum bend radius; splicing and termination need trained technicians and a fusion splicer; and it cannot deliver power the way PoE does over copper.

   - Uses: internet backbones, submarine cables, metro and campus backbones, data centre interconnects, FTTH broadband, and CCTV or industrial links in electrically noisy places.

14. **(a) What are the problems that transmission lines suffer from? Briefly describe any one of them.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1026-1027 (ET: N/A)]*

Answer: Transmission lines suffer from three principal problems — `attenuation`, `distortion` and `noise`. Any of these can corrupt the signal enough to cause bit errors.

   The problems in brief
   - Attenuation — the signal weakens with distance as energy is absorbed by the medium.
   - Distortion — the signal changes shape, because different frequency components travel at different speeds and are attenuated by different amounts.
   - Noise — unwanted energy added to the signal: thermal, intermodulation, crosstalk and impulse noise.
   - Related effects: jitter (timing variation), echo (reflections from impedance mismatches), fading (varying strength on radio links) and limited bandwidth.

   Described in detail — Attenuation
   - Attenuation is the loss of signal strength as it propagates — electrical energy turns to heat via conductor resistance; optical energy is absorbed/scattered in fibre. Measured as `Attenuation (dB) = 10 log10(P2/P1)` (P1 = sent, P2 = received power; negative = loss, e.g. -3dB = half the power lost).
   - It grows with `distance` (hence max cable lengths: 100m UTP, 185m thin coax) and with `frequency` (higher data rates need shorter runs — Cat6 gives 10 Gbps at 55m but only 1 Gbps at 100m).
   - Once received power nears the noise floor, the receiver can't reliably distinguish 0/1 — errors rise, CRC fails, throughput collapses.
   - Remedies: `amplifier` (analogue, but also amplifies noise), `repeater` (digital — regenerates a clean signal, discarding noise), `equaliser` (boosts high frequencies to flatten response), or a lower-loss medium (fibre ~0.2 dB/km vs tens of dB/100m for copper).

15. **Explain 10Base2, 10Base5, 10BaseT and Ethernet.** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1276-1277 (ET: N/A)]*

Answer: The naming convention is `<speed> BASE <medium or maximum segment length>`, where BASE means baseband signalling.

   Ethernet
   - The dominant LAN technology, standardised as `IEEE 802.3`, defining the frame format, 48-bit MAC addressing and (on shared media) CSMA/CD. Frame: preamble, dest/source MAC, type/length, data (46-1500 bytes), FCS — 64-1518 bytes total.
   - Invented by Robert Metcalfe at Xerox PARC (1973), standardised 1983; scaled from 10 Mbps to 400 Gbps while keeping the same frame format — why it displaced every competing LAN technology.

   10BASE2 — Thin Ethernet ("Cheapernet"): 10 Mbps, `185m` max segment, thin RG-58 coax, BNC connectors + 50-ohm terminators, bus topology, max 30 stations/segment. Cheaper/easier than 10BASE5, but one break or missing terminator downs the whole segment.

   10BASE5 — Thick Ethernet ("Thicknet"): 10 Mbps, `500m` max segment, thick yellow coax, `vampire tap` + AUI drop cable, bus topology, max 100 stations/segment. The original Ethernet — expensive, hard to install, equally vulnerable to a single break.

   10BASE-T — Twisted Pair Ethernet: 10 Mbps, `100m` max (station to hub/switch), Cat3+ UTP with RJ45, physical `star` topology, Manchester encoding. Made Ethernet universal — a broken cable affects only one station, cabling is cheap/flexible, and faults are easy to isolate.

Comparison

| Point | 10BASE5 | 10BASE2 | 10BASE-T |
|---|---|---|---|
| Medium | Thick coax | Thin coax | UTP |
| Segment length | 500 m | 185 m | 100 m |
| Topology | Bus | Bus | Star |
| Connector | Vampire tap / AUI | BNC | RJ45 |
| Stations per segment | 100 | 30 | 1 per port |
| Effect of a break | Whole segment down | Whole segment down | One station only |
| Cost | High | Medium | Low |
| Status | Obsolete | Obsolete | Superseded by 100BASE-TX and gigabit |

### Off-topic / Misplaced (6)

1. **(c) Explain the rule of BIOS (Basic Input Output System) in the boot process of a PC. Describe the steps involved in booting a computer from power on to loading the operating system.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 66]]*

Answer:
   The BIOS (Basic Input/Output System) is firmware stored in non-volatile ROM/Flash memory on the motherboard that initializes, tests system hardware, and loads the operating system bootloader during computer startup.

   Booting Steps (Cold Boot Process):
   - 1. Power Supply & CPU Reset: Power-on sends electricity to the motherboard. The Power Supply Unit (PSU) asserts the `Power Good` signal, and the CPU initializes its registers and executes the reset vector pointing to the BIOS entry point.
   - 2. POST (Power-On Self-Test): BIOS executes POST to test core hardware components including CPU registers, RAM integrity, DMA controllers, system timers, display adapters, and keyboard. Beep codes signal any hardware errors.
   - 3. Hardware Initialization: Initializes chipset configurations, system buses, and Plug-and-Play (PnP) expansion cards.
   - 4. Boot Device Selection: BIOS consults CMOS/NVRAM configuration settings to determine the boot device order (e.g., NVMe SSD, SATA HDD, USB drive).
   - 5. Loading the Bootloader: BIOS reads the first sector (Master Boot Record - MBR / sector 0) of the selected boot drive into RAM at memory address `0x7C00` and executes it.
   - 6. OS Kernel Initialization: The bootloader (e.g., GRUB or Windows Boot Manager) loads the OS kernel and essential device drivers into RAM, transferring execution control to the Operating System.

2. **Consider the following C Program. (05)** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 310]]*
```c
#include <stdio.h>

int main () {
    int m = 10;
    int n, n1;
    n = ++m;
    n1 = m++;
    n--;
    --n1;
    n -= n1;
    printf("%d", n);
    return 0;
}
```
The output of the program is ________.?

Answer:
   Step-by-step Trace:
   - Initially: `m = 10`
   - `n = ++m;` -> Pre-increment: `m` becomes 11, then `n` is assigned 11 (`m = 11`, `n = 11`).
   - `n1 = m++;` -> Post-increment: `n1` is assigned 11, then `m` becomes 12 (`m = 12`, `n1 = 11`).
   - `n--;` -> Post-decrement: `n` decreases from 11 to 10 (`n = 10`).
   - `--n1;` -> Pre-decrement: `n1` decreases from 11 to 10 (`n1 = 10`).
   - `n -= n1;` -> `n = n - n1 = 10 - 10 = 0` (`n = 0`).
   - `printf("%d", n);` prints `0`.

   Output: 0

3. **b) After compiling and executing the following code what will be the output?** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 340]]*
Output: The recursive function is: F(n) = F(n-1)+F(n-2); with F(0)=0, F(1)=1

Answer:
   The given recurrence relation defines the standard Fibonacci Sequence:
   $$F(0) = 0$$
   $$F(1) = 1$$
   $$F(2) = F(1) + F(0) = 1 + 0 = 1$$
   $$F(3) = F(2) + F(1) = 1 + 1 = 2$$
   $$F(4) = F(3) + F(2) = 2 + 1 = 3$$
   $$F(5) = F(4) + F(3) = 3 + 2 = 5$$
   $$F(6) = F(5) + F(4) = 5 + 3 = 8$$

   Output Sequence: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ...

4. **What is the output of the following program? Also explain the output.** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 352-353]]*
```cpp
#include <iostream>
using namespace std;

void counter(int n) {
    if (n > 0) {
        cout << n << " ";
        counter(n - 1);
        cout << n << " ";
    }
}

int main() {
    int number = 5;
    counter(number);
    return 0;
}
```

Answer:
   Output:
   ```
   5 4 3 2 1 1 2 3 4 5 
   ```

   Explanation:
   - Phase 1 (Forward Recursion / Call phase): The function prints `n` before making the recursive call `counter(n - 1)`. For $n = 5, 4, 3, 2, 1$, it prints `5 4 3 2 1 `.
   - Base Case: At $n = 0$, condition $(n > 0)$ is false, so recursion halts.
   - Phase 2 (Unwinding / Return phase): As the call stack unwinds in Last-In-First-Out (LIFO) order, the second print statement `cout << n << " ";` executes for $n = 1, 2, 3, 4, 5$, printing `1 2 3 4 5 `.
   - Combined complete output is `5 4 3 2 1 1 2 3 4 5 `.

5. **Solve the following problem:** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5*8=40 [bitbox it book 387]]*
What is the output of V_o, and I_D

Answer:
   For a standard forward-biased silicon diode circuit with source voltage $V_{in}$ and series resistor $R$:
   - Silicon diode forward voltage drop: $V_D = 0.7	ext{ V}$ (Germanium: $V_D = 0.3	ext{ V}$).
   - Output Voltage across diode / load:
     $$V_o = V_{in} - I_D R = V_D = 0.7	ext{ V}$$ (or across resistor $V_o = V_{in} - 0.7	ext{ V}$)
   - Diode Current ($I_D$):
     $$I_D = \frac{V_{in} - V_D}{R}$$

6. **Write a program for sum of digits of a number. Without using library function other than basic input output.** *[Financial Reporting Council Bangladesh Post: Junior IT Manager; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 402]]*

Answer:

   ```c
   #include <stdio.h>

   int main(void) {
       long long num, temp;
       long long sum = 0;

       printf("Enter an integer: ");
       scanf("%lld", &num);

       temp = (num < 0) ? -num : num; // Handle negative integers

       while (temp > 0) {
           sum += (temp % 10); // Extract last digit and add to sum
           temp /= 10;         // Remove last digit
       }

       printf("Sum of digits = %lld\n", sum);
       return 0;
   }
   ```

## Wireless Networks & IoT (mmWave) (19)

1. **Describe Wi-Fi, Bluetooth, and WiMAX.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*

Answer:

   Wi-Fi — IEEE 802.11
   - A wireless LAN technology that connects devices to a network through an access point, usually within a home, office or campus.
   - Works in the 2.4 GHz, 5 GHz and 6 GHz unlicensed bands; range about 30–100 m indoors.
   - Uses CSMA/CA for medium access. Speeds range from 11 Mbps (802.11b) to several Gbps (802.11ax / Wi-Fi 6).

   Bluetooth — IEEE 802.15.1
   - A short-range wireless personal area network (WPAN) technology for connecting one device directly to another, such as a phone to a headset.
   - Works in the 2.4 GHz ISM band using frequency hopping spread spectrum; range about 10 m for Class 2 devices.
   - Low power and low data rate (1–3 Mbps classic, about 2 Mbps for BLE). Devices form a small network called a piconet, with one master and up to seven active slaves.

   WiMAX — IEEE 802.16
   - A wireless broadband technology for metropolitan area networks, used to deliver last-mile internet where cable or fibre is not available.
   - Works in 2–11 GHz (non line of sight) and 10–66 GHz (line of sight); range up to about 50 km from one base station.
   - Uses OFDM/OFDMA with MIMO, supports point-to-multipoint service and gives quality-of-service guarantees per connection.

Summary

| Point | Bluetooth | Wi-Fi | WiMAX |
|---|---|---|---|
| Standard | 802.15.1 | 802.11 | 802.16 |
| Network type | PAN | LAN | MAN |
| Typical range | 10 m | 100 m | 50 km |
| Power use | Very low | Medium | High |

2. **What is the use of mmWave in IoT?** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1454 (ET: BUET)]*

Answer:

   - mmWave means millimetre wave — radio frequencies from 24 GHz to 100 GHz, where the wavelength is only a few millimetres. It is the high band of 5G.
   - Very wide bandwidth is available at these frequencies, so an IoT device can get multi-gigabit speed and very low latency. This supports data-heavy IoT such as self-driving cars, industrial robots and HD video sensors.
   - Because the wavelength is tiny, the antenna is tiny too. A whole antenna array fits inside a small sensor, and beamforming can aim the signal at one device.
   - mmWave radar is used as a sensor itself: it detects motion, distance, speed and even breathing, and it works through thin walls, smoke and darkness where a camera fails. This is used in occupancy sensing, fall detection, traffic counting and industrial safety.
   - It supports very high device density, which suits smart factories and smart cities where thousands of sensors sit in a small area.
   - Limitation to mention: range is only a few hundred metres and the signal is easily blocked by walls, rain and even a human body, so mmWave needs many small cells and line of sight.

3. **What is IoT? Brefly explain.** *[Mongla Port Authority Assistant Programmer 2023 compact it 571 (ET: N/A)]*

Answer:

   - IoT (Internet of Things) is a network of physical objects — sensors, machines, vehicles, home appliances — that have electronics and network connectivity built in, so they can collect data and exchange it over the internet without human help.
   - The idea is simple: put a sensor on an ordinary object, give it an IP address, and it becomes a data source that a remote application can read and control.
   - Working flow: sensor collects data → a gateway sends it over the network → a cloud server stores and analyses it → the result is shown to the user or sent back as a command to an actuator.
   - Examples: smart electricity meter, fitness band, smart traffic light, agricultural soil-moisture sensor, remote patient monitor.
   - Benefits are automation, real-time monitoring and better decisions from data. The main concerns are security, privacy and the cost of managing a very large number of devices.

4. **How to work WiMax technology?** *[Mongla Port Authority Assistant Programmer 2023 compact it 571 (ET: N/A)]*

Answer:

   - WiMAX (Worldwide Interoperability for Microwave Access) is the IEEE 802.16 standard for wireless broadband over a metropolitan area. It replaces the last-mile cable between the ISP and the subscriber.
   - It has two main parts: a WiMAX base station (tower), and subscriber stations — an outdoor antenna or an indoor CPE modem at the user end.

   Working steps
   - The base station connects to the ISP core network by fibre or microwave backhaul.
   - The base station broadcasts over a licensed band and the subscriber station registers with it, after which the two authenticate and negotiate a connection.
   - Data is carried using OFDM/OFDMA, which splits the channel into many narrow orthogonal subcarriers; this survives multipath fading, so non line of sight operation is possible.
   - MIMO antennas and adaptive modulation (QPSK, 16-QAM, 64-QAM) are used — the modulation is lowered automatically when the signal weakens, so the link stays up.
   - The MAC layer is connection-oriented and grants bandwidth by scheduling, so each connection can be given a guaranteed QoS class.

   Modes
   - Fixed WiMAX (802.16d) — line of sight, 10–66 GHz, fixed rooftop antenna.
   - Mobile WiMAX (802.16e) — non line of sight, 2–11 GHz, supports handover while moving.

5. **Briefly describe the basis structure at a mobile cellular system with a proper figure.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 676 (ET: N/A)]*

Answer:

   A cellular system divides the service area into small hexagonal cells. Each cell has its own base station, and the same frequency is reused in cells that are far enough apart. This frequency reuse is what lets a limited spectrum serve millions of users.

```mermaid
flowchart LR
    MS["MS<br/>Mobile Station"] --> BTS["BTS<br/>Base Transceiver Station<br/>(antenna of one cell)"]
    BTS --> BSC["BSC<br/>Base Station Controller<br/>(controls many BTS)"]
    BSC --> MSC["MSC<br/>Mobile Switching Centre<br/>(switching + handover)"]
    MSC --> HLR["HLR / VLR<br/>subscriber databases"]
    MSC --> PSTN["PSTN / Internet"]
```

   - MS (Mobile Station) — the handset plus its SIM, which holds the subscriber identity.
   - BTS (Base Transceiver Station) — the antenna and radio equipment serving one cell; it is the radio link to the handset.
   - BSC (Base Station Controller) — controls a group of BTSs, allocates radio channels and manages handover between them.
   - MSC (Mobile Switching Centre) — the switching core; it sets up and releases calls, routes traffic to other networks and handles handover between BSCs.
   - HLR (Home Location Register) — permanent database of all subscribers of that operator. VLR (Visitor Location Register) — temporary record of subscribers currently in the area.
   - AUC and EIR are added for authentication and for blocking stolen handsets.

6. **How can you define IoT? What are the basic components of IoT?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 680 (ET: N/A)]*

Answer:

   Definition
   - IoT is a system of interconnected physical devices fitted with sensors, software and network connectivity, which collect data and exchange it over the internet with little or no human involvement.

   Basic components
   - Sensors and actuators — sensors read the physical world (temperature, motion, humidity); actuators act on it (open a valve, switch a motor).
   - Device or thing — the embedded board with a microcontroller that runs the sensor and holds the device identity.
   - Connectivity — the network that carries the data: Wi-Fi, Bluetooth, Zigbee, LoRa, NB-IoT or 5G.
   - Gateway — collects data from many local devices, does protocol translation and basic filtering, and forwards it to the cloud.
   - Cloud / data storage and processing — stores the incoming data, runs analytics and machine learning on it.
   - User interface — a mobile app or dashboard where the user sees the data and sends control commands.
   - Security layer — device authentication, encryption and firmware update, which must run across all the layers above.

7. **(a) Write down the features of 4G wireless networks.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 695 (ET: N/A)]*

Answer:

   - Fully packet-switched, all-IP network. There is no separate circuit-switched part; even voice is carried as IP (VoLTE).
   - High data rate — about 100 Mbps for a moving user and up to 1 Gbps for a stationary user, as set by the IMT-Advanced target.
   - Uses OFDMA on the downlink and SC-FDMA on the uplink, with MIMO antennas for higher throughput.
   - Flexible channel bandwidth: 1.4, 3, 5, 10, 15 and 20 MHz, and carrier aggregation in LTE-Advanced.
   - Low latency, roughly 10–50 ms, which makes video calling and online gaming usable.
   - Simpler flat architecture — fewer nodes between the handset and the internet, so less delay.
   - Seamless handover and global roaming, with backward compatibility to 3G and 2G.
   - Better spectral efficiency and improved security with stronger mutual authentication and encryption.

8. **5G প্রথম কত সালে ও কোথায় চালু হয়?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*

Answer:

   - 5G was first commercially launched in 2019.
   - South Korea launched the world's first nationwide commercial 5G service on 3 April 2019, through the operators SK Telecom, KT and LG U+.
   - The United States (Verizon) started its 5G service in Chicago and Minneapolis on the same day, so South Korea and the USA are both named as the first, with South Korea credited for the first nationwide launch.
   - In Bangladesh, Teletalk started limited 5G service on 12 December 2021.

9. **(ক) Wi-Fi Network সম্পর্কে সংক্ষিপ্ত বিবরণ দিন। Wi-Fi Sensor Network এবং Ad Hoc Network এর মধ্যে পার্থক্য লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 769 (ET: N/A)]*

Answer:

   Wi-Fi network
   - Wi-Fi is a wireless LAN technology based on IEEE 802.11 that connects devices to a network using radio waves instead of cables.
   - Devices join through an access point, which bridges the wireless side to the wired LAN. This arrangement is called infrastructure mode; the group of devices under one access point is a BSS, and several linked BSSs form an ESS.
   - It uses the 2.4 GHz, 5 GHz and 6 GHz unlicensed bands and CSMA/CA for medium access, since a radio cannot detect collisions while transmitting.
   - Security is provided by WPA2 or WPA3. Typical indoor range is 30–100 m.

   Difference

| Point | Wireless sensor network | Ad hoc network |
|---|---|---|
| Purpose | Sense the environment and report data to a sink | General peer-to-peer data communication |
| Nodes | Many small, cheap sensor nodes, often hundreds | Fewer, general-purpose devices such as laptops and phones |
| Power | Battery only, energy saving is the first design goal | Usually rechargeable, power is less critical |
| Traffic pattern | Mostly many-to-one, towards the base station or sink | Any-to-any between peers |
| Data rate | Very low | Moderate to high |
| Topology | Usually fixed after deployment | Changes constantly as nodes move |
| Example | Soil moisture monitoring in a field | Laptops sharing files directly with no router |

10. **Call Drop কী? এর কারণ গুলো উল্লেখ করুন।** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 810 (ET: IBA)]*

Answer:

    Definition
    - A call drop is when an already connected call is disconnected by the network before either user ends it. The Call Drop Rate (CDR) is the percentage of established calls that end this way, and regulators such as BTRC set a maximum allowed limit.

    Causes
    - Weak signal or poor coverage — the user moves into a coverage hole, a basement or a lift, and the received signal falls below the minimum usable level.
    - Handover failure — the mobile crosses into a new cell but the handover does not complete in time, so the old link is released before the new one is ready.
    - Network congestion — no free traffic channel in the target cell during busy hours, so the handover request is rejected.
    - Interference — co-channel and adjacent-channel interference, or poor frequency planning, raises the noise floor and the call becomes unusable.
    - Equipment and transmission faults — BTS hardware failure, power cut at the tower, or a broken backhaul link.
    - Antenna and planning problems — wrong tilt, wrong azimuth, overshooting cells, or too few sites for the subscriber load.
    - Handset side issues — low battery, faulty antenna, SIM problem, or very high speed of the user such as in a fast train.
    - Environmental causes — heavy rain fading, tall buildings and hills blocking the path, or dense foliage.

11. **LTE কী? এর এডভান্সড প্রযুক্তির নাম লিখুন।** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 811 (ET: IBA)]*

Answer:

    What LTE is
    - LTE stands for Long Term Evolution. It is the 3GPP standard for high-speed wireless broadband, usually marketed as 4G.
    - It is an all-IP, fully packet-switched network with no circuit-switched core; voice is carried as VoLTE.
    - It uses OFDMA on the downlink and SC-FDMA on the uplink, with MIMO antennas, and supports channel bandwidths from 1.4 MHz to 20 MHz.
    - The radio access network is called E-UTRAN and the core is called EPC (Evolved Packet Core).

    Advanced technology names
    - LTE-Advanced (3GPP Release 10) — carrier aggregation, higher-order MIMO up to 8×8, relay nodes and coordinated multipoint. This is the release that actually meets the IMT-Advanced 4G target of 1 Gbps.
    - LTE-Advanced Pro (Release 13 onward) — also called 4.5G; adds licensed assisted access, massive carrier aggregation, NB-IoT and LTE-M for machine communication.

12. **Wi-Fi, Bluetooth, Wi-Max, Cellure network এইগুলোকে দূরত্বের ক্রমানুসারে ছোট থেকে বড় এর দিক অনুসারে লিখ?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 867 (ET: BUET)]*

Answer:

    Order from smallest to largest range:

    Bluetooth → Wi-Fi → WiMAX → Cellular network

| Technology | Standard | Network type | Typical range |
|---|---|---|---|
| Bluetooth | 802.15.1 | PAN | about 10 m |
| Wi-Fi | 802.11 | LAN | about 100 m |
| WiMAX | 802.16 | MAN | up to about 50 km |
| Cellular | GSM / LTE / 5G | WAN | tens of km per cell, nationwide as a network |

    - The memory order is PAN → LAN → MAN → WAN, which matches the same sequence.

13. **(c) Difference between broadband Wi-Fi and Wi-Max communication technology.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 896 (ET: N/A)]*

Answer:

| Point | Broadband Wi-Fi | WiMAX |
|---|---|---|
| Standard | IEEE 802.11 | IEEE 802.16 |
| Network scope | LAN — home, office, hotspot | MAN — city-wide last-mile broadband |
| Range | about 30–100 m indoors | up to about 50 km from the base station |
| Spectrum | Unlicensed 2.4 / 5 / 6 GHz | Mostly licensed 2–11 GHz and 10–66 GHz |
| Access method | CSMA/CA — contention based, no guarantee | Scheduled and connection oriented, bandwidth granted by the base station |
| Quality of service | Best effort, degrades as users are added | Built-in QoS classes per connection |
| Line of sight | Non line of sight only, short distance | Both line of sight and non line of sight modes |
| Mobility | Limited, roaming between access points | Mobile WiMAX (802.16e) supports handover at vehicle speed |
| Typical use | Wireless internet inside a building | ISP delivering broadband to homes where cable is not available |

14. **What is wireless network system? Why CSMA/CA used instead of CSMA/CD?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 922-923 (ET: N/A)]*

Answer:

    Wireless network system
    - A network in which devices communicate by radio waves or infrared through free space, with no physical cable between them.
    - Types by coverage: WPAN (Bluetooth), WLAN (Wi-Fi), WMAN (WiMAX) and WWAN (cellular).
    - Main parts are the wireless NIC in each device, an access point or base station, and the antenna. Advantages are mobility and easy installation; drawbacks are lower security, interference and shared bandwidth.

    Why CSMA/CA and not CSMA/CD
    - A radio cannot detect a collision while it is transmitting. Its own transmitted signal is millions of times stronger than a distant incoming signal, so the weak collision is completely masked. Collision detection is therefore impossible.
    - A wireless NIC is normally half duplex on one channel — it cannot send and listen at the same time, which CSMA/CD requires.
    - The hidden terminal problem: two stations A and C may both be in range of the access point but not of each other. They cannot hear each other's transmission, so they collide at the access point without ever detecting it. RTS/CTS in CSMA/CA solves this.
    - A collision in radio is expensive — the whole frame is lost and must be retransmitted — so avoiding collisions is better than detecting them.

    How CSMA/CA avoids collisions
    - Sense the channel; if busy, wait.
    - If idle, wait for a DIFS interval and then a random backoff time before transmitting.
    - Optionally exchange RTS and CTS to reserve the medium.
    - The receiver sends an explicit ACK, since the sender cannot tell by itself whether the frame arrived.

15. **Write about 5G disadvantages: (a) Increased High Costs (b) Draining Battery of devices. (c) Increased infrastructure development cost** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 928 (ET: CTI)]*

Answer:

    (a) Increased high costs
    - Licensed 5G spectrum is sold at auction for very large sums, and operators pass that cost on in higher tariffs.
    - 5G handsets need extra mmWave antenna modules and a more complex modem, so device prices rise.
    - Existing 4G devices cannot be upgraded by software, so the whole user base has to buy new hardware.

    (b) Draining battery of devices
    - A 5G modem processes a far wider bandwidth and drives multiple antennas, which consumes much more power than a 4G modem.
    - mmWave signals are weak, so the handset raises its transmit power and constantly re-does beam search when the user moves.
    - The phone often keeps both 4G and 5G radios active in non-standalone mode, so two radios draw power at once. The result is faster battery drain and more heat.

    (c) Increased infrastructure development cost
    - mmWave covers only a few hundred metres, so operators must install a very large number of small cells instead of a few big towers.
    - Every small cell needs fibre backhaul, mains power, a rooftop or pole rental and municipal permission, which is slow and expensive.
    - The core must also be upgraded for network slicing and edge computing, so the investment is not limited to the radio side.
    - As a result, rollout starts in dense cities and rural areas are left behind, which widens the digital divide.

16. **Make a list of LTE Network elements.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 988 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

Answer:

    LTE has two parts — the radio access network E-UTRAN, and the core network EPC.

    E-UTRAN (radio side)
    - UE (User Equipment) — the handset or data device with its USIM.
    - eNodeB (Evolved Node B) — the base station. It handles the radio link, scheduling, and also the radio resource control and handover decisions that a separate controller used to do in 3G. There is no RNC in LTE.

    EPC (Evolved Packet Core)
    - MME (Mobility Management Entity) — the control-plane brain: authentication, bearer setup, tracking area update, paging and handover signalling.
    - S-GW (Serving Gateway) — anchors the user-plane data and forwards packets during handover between eNodeBs.
    - PDN-GW / P-GW (Packet Data Network Gateway) — the exit to the internet; allocates the IP address, enforces policy and does charging.
    - HSS (Home Subscriber Server) — the master subscriber database with the authentication keys; it replaces the HLR/AUC.
    - PCRF (Policy and Charging Rules Function) — decides QoS and charging rules per service.

```mermaid
flowchart LR
    UE["UE"] --> ENB["eNodeB"]
    ENB --> MME["MME (control)"]
    ENB --> SGW["S-GW (user data)"]
    MME --> HSS["HSS"]
    SGW --> PGW["PDN-GW"]
    PGW --> NET["Internet"]
    PGW --> PCRF["PCRF"]
```

17. **Explain Bluetooth, Wi-Fi and Cellular Network.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1023 (ET: N/A)]*

Answer:

    Bluetooth
    - A short-range personal area network technology (IEEE 802.15.1) for connecting two devices directly, such as a phone to a speaker or a car kit.
    - Works at 2.4 GHz with frequency hopping over 79 channels, which reduces interference. Range is about 10 m for a normal Class 2 device.
    - Devices pair once and then reconnect automatically. A master plus up to seven active slaves form a piconet. Bluetooth Low Energy is the version used by IoT sensors and wearables.

    Wi-Fi
    - A wireless LAN technology (IEEE 802.11) that gives internet access inside a building through an access point.
    - Works at 2.4 / 5 / 6 GHz, range about 30–100 m indoors, speeds from 11 Mbps up to several Gbps in Wi-Fi 6.
    - Uses CSMA/CA, and secures traffic with WPA2 or WPA3. Bandwidth is shared, so performance falls as more users join one access point.

    Cellular network
    - A wide area wireless network that divides the whole coverage area into cells, each served by a base station, and reuses the same frequency in distant cells.
    - It is run by a licensed operator over licensed spectrum, and supports both voice and data with nationwide coverage and handover while moving.
    - Generations: 2G (GSM, voice and SMS), 3G (UMTS, mobile data), 4G (LTE, all-IP broadband), 5G (very high speed, low latency, massive IoT).

    Comparison in one line: Bluetooth covers a room, Wi-Fi covers a building, cellular covers a country.

18. **(b) How cellular networks handoff works?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1142 (ET: N/A)]*

Answer:

    Handoff (handover) is the process of transferring an ongoing call or data session from one base station to another as the user moves, without dropping the connection.

    How it works
    - The mobile continuously measures the signal strength of its serving cell and of the neighbouring cells, and reports these measurements to the network.
    - When the serving signal falls below a threshold and a neighbour is better by a set margin, the network decides a handover is needed. A hysteresis margin and a time-to-trigger are used so that the mobile does not bounce between two cells.
    - Preparation — the network asks the target cell to reserve a channel and resources for this user.
    - Execution — the target accepts, the network sends a handover command to the mobile, and the mobile tunes to the new cell and synchronises with it.
    - Completion — the mobile confirms on the new cell, the data path is switched to the new base station, and the old cell releases its resources.

```mermaid
sequenceDiagram
    participant MS as Mobile
    participant S as Source cell
    participant T as Target cell
    MS->>S: Measurement report
    S->>T: Handover request
    T->>S: Handover request ACK
    S->>MS: Handover command
    MS->>T: Synchronise and confirm
    T->>S: Release old resources
```

    Types
    - Hard handoff — break before make; the old link is released before the new one is made. Used in GSM and LTE.
    - Soft handoff — make before break; the mobile talks to two base stations at once. Used in CDMA.
    - Intra-cell, inter-cell, inter-MSC and inter-system handover, depending on how far the move is.

19. **Write the basic function of GGSN and SGSN. Describe LTE radio technology.** *[BTRC Assistant Director (Technical) 2019 compact it 1145 (ET: N/A)]*

Answer:

    SGSN — Serving GPRS Support Node
    - The serving node for packet data in 2G/3G. It sits between the radio network and the GGSN.
    - Keeps track of the location of the mobile and manages mobility as the user moves between routing areas.
    - Performs authentication, ciphering and access control for the packet session.
    - Delivers packets to and from the mobiles in its service area, and does session management and charging records.

    GGSN — Gateway GPRS Support Node
    - The gateway between the operator's packet core and external networks such as the internet.
    - Allocates the IP address to the mobile and acts as the anchor point of the session.
    - Converts GPRS packets to and from the external network format, and tunnels them to the correct SGSN using GTP.
    - Applies policy, firewall rules and charging for internet traffic.
    - In LTE these two roles are taken over by the S-GW and the PDN-GW.

    LTE radio technology
    - Downlink uses OFDMA — the 20 MHz channel is split into many narrow orthogonal subcarriers of 15 kHz, and the scheduler gives different groups of subcarriers to different users. This resists multipath fading and gives high spectral efficiency.
    - Uplink uses SC-FDMA, a single-carrier variant. It is used because it has a much lower peak-to-average power ratio than OFDMA, which saves handset battery and allows a cheaper power amplifier.
    - MIMO with multiple transmit and receive antennas gives spatial multiplexing and diversity; LTE-Advanced supports up to 8×8.
    - Adaptive modulation and coding switches between QPSK, 16-QAM and 64-QAM according to channel quality.
    - Scalable bandwidth of 1.4, 3, 5, 10, 15 and 20 MHz, with carrier aggregation in LTE-Advanced to combine several carriers.
    - The smallest scheduling unit is the resource block — 12 subcarriers for 0.5 ms — and scheduling happens every 1 ms.

## Multiplexing & Bandwidth (19)


### Multiplexing & Bandwidth Calculations (18)

1. **Five channels, each with a 100-kHz bandwidth, are to be multiplexed together. What is the minimum bandwidth of the link if there is a need for a guard band of 10 kHz between the channels to prevent interference?** [SO IT 25-07-2026]

Answer: This is FDM, so the bandwidths and the guard bands simply add up.

   Given
   - Number of channels, n = 5
   - Bandwidth of each channel = 100 kHz
   - Guard band = 10 kHz

   Step 1 — total channel bandwidth
   - 5 × 100 = 500 kHz

   Step 2 — number of guard bands
   - Guard bands are needed only BETWEEN channels, not outside the first and last.
   - Number of guard bands = n − 1 = 5 − 1 = 4
   - Total guard bandwidth = 4 × 10 = 40 kHz

   Step 3 — minimum link bandwidth
   ```
   Total = 500 + 40 = 540 kHz
   ```

   ```
   |--100--|10|--100--|10|--100--|10|--100--|10|--100--|
      ch1   GB   ch2   GB   ch3   GB   ch4   GB   ch5
                    total = 540 kHz
   ```
   - Answer: `540 kHz`.
   - The common mistake is to use 5 guard bands instead of 4.

2. **ব্যান্ডউইথ (Bandwidth) বলতে কী বুঝায়?** *[সাধারণ জ্ঞান: বিজ্ঞান ও প্রযুক্তি, বিষয় কোড: ১০৪, মান: ৪০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

Answer: (Answered in English, as required for IT topics.)

   - Bandwidth is the maximum amount of data a communication channel can carry per unit of time. It is the capacity of the link — how wide the pipe is, not how fast a single drop travels through it.

   Two meanings
   - Digital (network) bandwidth — measured in bits per second: bps, kbps, Mbps, Gbps. A 100 Mbps link can carry at most 100 million bits per second.
   - Analogue (signal) bandwidth — measured in hertz: the range of frequencies a channel can pass. A voice channel of 300–3400 Hz has a bandwidth of 3100 Hz.
   - The two are linked by the Nyquist and Shannon formulas, which give the maximum bit rate obtainable from a given frequency bandwidth.

   Related terms that are often confused
   - Throughput — the data rate actually achieved, always lower than bandwidth because of protocol overhead, congestion and errors.
   - Latency — the delay in milliseconds. High bandwidth does not mean low latency: a satellite link can offer 100 Mbps with 600 ms delay.
   - Bandwidth-delay product — bandwidth × round-trip time, the amount of data "in flight" on the link at any moment.

   - Analogy: bandwidth is the width of a road (how many cars can pass per minute); latency is how long one car takes to reach the other end.

3. **6.9 Five channels, each with a 100-kHz bandwidth, are to be multiplexed together. What is the minimum bandwidth of the link if there is a need for a guard band of 10 kHz between the channels to prevent interference?** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

Answer: FDM problem — bandwidths and guard bands add up.

   Given
   - n = 5 channels, each 100 kHz; guard band 10 kHz

   Step 1 — channel bandwidth
   - 5 × 100 kHz = 500 kHz

   Step 2 — guard bands
   - Guard bands go only between adjacent channels: n − 1 = 4
   - 4 × 10 kHz = 40 kHz

   Step 3 — minimum link bandwidth
   ```
   500 kHz + 40 kHz = 540 kHz
   ```

   ```
   |-100-|GB|-100-|GB|-100-|GB|-100-|GB|-100-|
     ch1  10  ch2  10  ch3  10  ch4  10  ch5
                 total = 540 kHz
   ```
   - Answer: `540 kHz`.
   - Guard bands exist to stop adjacent channels interfering with each other, which is the price FDM pays for using frequency separation.

4. **Differentiate among TDM, FDM and WDM. How does working process in TDM?** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 511 (ET: MIST)]*

Answer:

Comparison of TDM, FDM and WDM

| Point | FDM | TDM | WDM |
|---|---|---|---|
| Full form | Frequency Division Multiplexing | Time Division Multiplexing | Wavelength Division Multiplexing |
| Divides | The frequency band | Time into slots | The optical spectrum into wavelengths |
| Signal type | Analogue | Digital (mainly) | Optical |
| Medium | Copper, radio | Copper, fibre, radio | Optical fibre only |
| Sharing | All channels transmit at the same time on different frequencies | All channels use the whole bandwidth, but at different times | All channels transmit at the same time on different colours of light |
| Guard needed | Guard band (frequency) | Guard time | Guard wavelength |
| Efficiency | Lower; guard bands waste spectrum | Higher | Very high — terabits per fibre |
| Interference | Crosstalk between adjacent bands | Slot synchronisation errors | Very low |
| Example | Radio and TV broadcast, cable TV, ADSL | T1/E1 carriers, GSM, SONET | DWDM and CWDM on long-haul fibre |

   - WDM is conceptually FDM applied to light: different wavelengths are simply different frequencies. CWDM uses widely spaced channels; DWDM packs 40–160 channels into one fibre.

   How TDM works
   - Step 1 — each input source is sampled or buffered in turn.
   - Step 2 — the multiplexer allocates a fixed time slot to each source, in a repeating round-robin order.
   - Step 3 — one pass through all sources forms a `frame`. A framing bit is added so the receiver can find the slot boundaries.
   - Step 4 — the frames are sent one after another over the shared link at a rate equal to the sum of all the input rates.
   - Step 5 — the demultiplexer stays synchronised using the framing bits and delivers each slot's data to the correct output.

   ```
   Input A: a1 a2 a3
   Input B: b1 b2 b3        --> output: | a1 b1 c1 | a2 b2 c2 | a3 b3 c3 |
   Input C: c1 c2 c3                      frame 1     frame 2    frame 3
   ```

   Two kinds of TDM
   - Synchronous TDM — every source gets a slot in every frame, whether or not it has data. Simple, but empty slots waste bandwidth.
   - Statistical (asynchronous) TDM — slots are given only to sources that actually have data, so an address must be carried with each slot. Far more efficient with bursty traffic.

5. **Describe the different types of Multiplexing.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 554 (ET: BIBM)]*

Answer: Multiplexing is the technique of sending several signals over one shared communication link, so that an expensive medium is used efficiently. The device at the sending end is the MUX and at the receiving end the DEMUX.

   ```
   A --\                                          /--> A
   B ----> [ MUX ] === one shared link === [ DEMUX ] --> B
   C --/                                          \--> C
   ```

   Types

   1. FDM — Frequency Division Multiplexing
   - The channel's frequency band is divided; each signal modulates a different carrier and occupies its own sub-band, all transmitting at the same time.
   - Guard bands separate adjacent channels to prevent interference.
   - Analogue technique. Used in radio and TV broadcasting, cable TV and ADSL.

   2. TDM — Time Division Multiplexing
   - Time is divided into slots; each source gets the whole bandwidth, but only during its own slot.
   - Digital technique. Used in T1/E1 carriers, SONET/SDH and GSM.
   - Sub-types:
     - Synchronous TDM — a fixed slot per source in every frame, even if it is empty. Simple, but wasteful.
     - Statistical TDM — slots are allocated on demand to sources that have data, with an address carried in each slot. Much more efficient for bursty traffic.

   3. WDM — Wavelength Division Multiplexing
   - Several optical signals of different wavelengths (colours) share one fibre. It is FDM applied to light.
   - CWDM uses a few widely spaced channels and is cheap; DWDM packs 40–160 closely spaced channels for terabit capacity on long-haul links.

   4. CDM / CDMA — Code Division Multiplexing
   - All users transmit at the same time on the same frequency, but each is given a unique orthogonal code (a chip sequence). The receiver recovers one user's data by correlating with that user's code.
   - Used in 3G mobile networks and GPS. Resistant to jamming and gives good security.

   5. OFDM — Orthogonal Frequency Division Multiplexing
   - A refinement of FDM using many narrow, mathematically orthogonal subcarriers that overlap without interfering, so no guard band is wasted.
   - Used in Wi-Fi, LTE, 5G, DVB and ADSL. It resists multipath fading very well.

   6. SDM — Space Division Multiplexing
   - Physically separate paths: multiple fibres in one cable, multiple pairs in one bundle, or MIMO antennas in space.

   Why multiplexing is used
   - The medium is expensive; one fibre or one radio channel can serve hundreds of users. It cuts cost, uses spectrum efficiently, and makes long-distance links economic.

6. **What technique allows simultaneous transmission of multiple signals across a single data link?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*

Answer: The technique is `multiplexing`.

   - Multiplexing allows several signals or data streams to share one physical link at the same time. A multiplexer (MUX) combines them at the sending end and a demultiplexer (DEMUX) separates them at the receiving end.

   Main types
   - FDM (Frequency Division Multiplexing) — each signal gets its own frequency band, and all transmit simultaneously. Used in radio, TV and cable.
   - TDM (Time Division Multiplexing) — each signal gets its own time slot and uses the full bandwidth during it. Used in T1/E1 and GSM.
   - WDM (Wavelength Division Multiplexing) — each signal gets its own wavelength of light on one fibre. Used in long-haul optical links.
   - CDM/CDMA — all signals share the same frequency and time, separated by unique orthogonal codes. Used in 3G and GPS.
   - OFDM — many overlapping orthogonal subcarriers; used in Wi-Fi, LTE and 5G.

   - Purpose: the transmission medium is expensive, so sharing one link among many users maximises its use and cuts cost per user.

7. **(খ) FDM এবং TDM এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 615 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

| Point | FDM | TDM |
|---|---|---|
| Full form | Frequency Division Multiplexing | Time Division Multiplexing |
| Divides | The frequency band into sub-bands | Time into slots |
| Signal type | Analogue | Digital (mainly) |
| Transmission | All channels transmit simultaneously, on different frequencies | Only one channel transmits at a time, using the whole bandwidth |
| Bandwidth per channel | A fixed portion of the total | The full bandwidth, for a fraction of the time |
| Separator needed | Guard band, in hertz | Guard time, in seconds |
| Synchronisation | Not critical | Critical — the receiver must know slot boundaries, hence framing bits |
| Circuitry | Simpler, but needs many modulators and filters | More complex timing, but simpler in digital form |
| Efficiency | Lower — guard bands waste spectrum | Higher, especially statistical TDM |
| Interference issue | Crosstalk between adjacent bands | Slot misalignment |
| Example | Radio, TV, cable TV, ADSL | T1/E1, SONET, GSM, ISDN |

   ```
   FDM                          TDM
   freq ^                       freq ^
     f3 |CCCCCCCCCCCC             |ABCABCABCABC
     f2 |BBBBBBBBBBBB             |
     f1 |AAAAAAAAAAAA             |
        +------------> time       +------------> time
    each user owns a band     each user owns a slot
   ```

8. **Show that the data rate of T-1 carrier is 1.544 Mbps.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*

Answer: The T-1 carrier multiplexes 24 voice channels using synchronous TDM.

   Step 1 — sampling rate for one voice channel
   - A voice signal is limited to 4 kHz. By the Nyquist theorem the sampling rate must be at least 2 × 4000 = `8000 samples per second`.

   Step 2 — bits per sample
   - PCM quantises each sample into `8 bits`.

   Step 3 — data rate of one channel
   ```
   8000 samples/s × 8 bits = 64,000 bps = 64 kbps  (this is the DS-0 rate)
   ```

   Step 4 — bits in one T-1 frame
   - 24 channels × 8 bits = 192 bits
   - Plus 1 framing bit for synchronisation
   ```
   Frame size = 192 + 1 = 193 bits
   ```

   Step 5 — frame rate
   - One frame carries one sample from every channel, and each channel is sampled 8000 times a second, so there are `8000 frames per second`.

   Step 6 — T-1 data rate
   ```
   193 bits/frame × 8000 frames/s = 1,544,000 bps = 1.544 Mbps
   ```

   - Hence the T-1 rate is `1.544 Mbps`, of which 1.536 Mbps (24 × 64 kbps) is payload and 8 kbps is framing overhead.
   - The European E-1 carrier uses 32 slots instead: 32 × 8 × 8000 = 2.048 Mbps.

9. **Suppose you are appointed as an Assistant Engineer in a Government organization. The number of telephone connections required for the organization is 1000. The per year increment of telephone connection is 100. Considering the life time of telephone equipment is to be 15 years, design a T-carrier based TDM system for the organization.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*

Answer:

   Step 1 — total connections needed over the equipment lifetime
   - Present requirement = 1000
   - Growth = 100 per year for 15 years = 1500
   ```
   Total = 1000 + 1500 = 2500 telephone connections
   ```

Step 2 — capacity of the T-carrier hierarchy

| Carrier | Voice channels | Data rate | Composition |
|---|---|---|---|
| DS-0 | 1 | 64 kbps | one voice channel |
| T-1 (DS-1) | 24 | 1.544 Mbps | 24 × DS-0 |
| T-2 (DS-2) | 96 | 6.312 Mbps | 4 × T-1 |
| T-3 (DS-3) | 672 | 44.736 Mbps | 7 × T-2 = 28 × T-1 |
| T-4 (DS-4) | 4032 | 274.176 Mbps | 6 × T-3 |

   Step 3 — choose the carrier

   - Using T-1 only: 2500 ÷ 24 = 104.17 -> `105 T-1 lines`. Too many links to manage.
   - Using T-2: 2500 ÷ 96 = 26.04 -> 27 T-2 lines. Still many.
   - Using T-3: 2500 ÷ 672 = 3.72 -> `4 T-3 lines`, giving 2688 channels.
   - Using T-4: one T-4 gives 4032 channels — far more than needed and unnecessarily costly.

   Step 4 — recommended design
   - Deploy `4 T-3 (DS-3) links`, total capacity 2688 voice channels and 178.944 Mbps.
   - Spare capacity = 2688 − 2500 = 188 channels, about 7 percent headroom for unexpected growth.

   ```
   2500 subscriber lines
           |
      [ PBX / Channel banks ]   -> groups of 24 into DS-1
           |
      [ M13 multiplexers ]      -> 28 DS-1 into each DS-3
           |
      4 × T-3 (44.736 Mbps each) --> to the public network
   ```

   Practical notes
   - Growth is not perfectly linear, so provisioning to the 15-year figure from day one is the safe engineering choice; alternatively add one T-3 roughly every four years.
   - A modern equivalent design would use SDH/SONET (STM-1 = 63 E-1 = 1890 channels) or, more likely today, VoIP over an IP network, where 2500 concurrent calls at about 100 kbps each need roughly 250 Mbps — comfortably within a 1 Gbps link.

10. **Compare between TDM and TDMA techniques.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 676 (ET: N/A)]*

Answer:

| Point | TDM | TDMA |
|---|---|---|
| Full form | Time Division Multiplexing | Time Division Multiple Access |
| Nature | A multiplexing technique | A channel-access (multiple-access) method |
| Where used | Wired links — T1/E1, SONET, PDH | Wireless systems — GSM, satellite, DECT |
| Sources | Several inputs at one physical location, feeding one multiplexer | Many users at different physical locations, sharing one radio channel |
| Slot assignment | Fixed and pre-assigned by the multiplexer | Assigned dynamically by the base station, and released when the call ends |
| Synchronisation | Simple; all inputs share one clock at the MUX | Difficult; users are at different distances, so timing advance is needed to keep bursts from overlapping |
| Guard interval | Small guard time | Larger guard time, because of propagation differences |
| Control | No signalling needed | Requires control channels for allocation and handover |
| Purpose | Combine several streams onto one link | Let many independent users share one channel |
| Example | 24 voice channels on a T-1 | 8 GSM calls on one 200 kHz carrier |

   Key insight
   - TDM is a `multiplexing` technique: the inputs are already together in one box, so the multiplexer just interleaves them.
   - TDMA is a `multiple-access` technique: the users are physically separate and must be told when to transmit, which is why it needs signalling, power control and timing advance.
   - In GSM, both appear together: TDMA divides each 200 kHz carrier into 8 time slots, and FDMA divides the band into carriers.

11. **Assume a TDMA based communication system having 8 transmission receiver pairs. Each source is sampled at 8KHz. That generates 16bits per sample if two synchronization bits are added to each frame calculate the data rate of TDMA line.** *[BDCCL Assistant Engineer (Network) 2022 compact it 742 (ET: N/A)], [Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)], [BTCL Assistant Manager (Technical) 2021 compact it 765 (ET: BUET)]*

Answer:

   Given
   - Number of transmitter–receiver pairs (sources) = 8
   - Sampling rate of each source = 8 kHz = 8000 samples per second
   - Bits per sample = 16
   - Synchronisation bits per frame = 2

   Step 1 — bits contributed by the sources in one frame
   - Each source puts one sample (16 bits) into each frame.
   ```
   8 × 16 = 128 bits
   ```

   Step 2 — total frame size
   ```
   Frame = 128 + 2 sync bits = 130 bits
   ```

   Step 3 — frame rate
   - Every source must be sampled 8000 times per second, and each frame carries one sample from each source.
   ```
   Frame rate = 8000 frames per second
   ```

   Step 4 — data rate of the TDMA line
   ```
   Data rate = frame size × frame rate
             = 130 × 8000
             = 1,040,000 bps
             = 1.04 Mbps
   ```

   - Answer: `1.04 Mbps`.
   - Check: each source alone runs at 16 × 8000 = 128 kbps; eight sources give 1.024 Mbps, and the 2 sync bits add 16 kbps, totalling 1.04 Mbps.

12. **Two channels, one with a bit rate of 190kbps and another with a bit rate 180 kbps are to be multiplexed using pulse stuffing TDM with no synchronization bits. Answer the following questions: (a) What is the size of a frame in bits? (b) What is the frame rate? (c) What is the duration of a frame? (d) What is the date rate?** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 857 (ET: N/A)]*

Answer: In pulse-stuffing TDM, extra dummy bits are added to the slower channel so that both channels run at the same rate as the fastest one.

   Given
   - Channel 1 = 190 kbps, Channel 2 = 180 kbps, no synchronisation bits, interleaved unit = 1 bit

   Step 0 — pulse stuffing
   - Channel 2 is stuffed from 180 kbps up to `190 kbps`, so both inputs are now equal.

   (a) Size of a frame
   - One frame carries one bit from each of the 2 channels.
   ```
   Frame size = 2 bits
   ```

   (b) Frame rate
   - Each channel supplies 190,000 bits per second, and each frame takes one bit from each.
   ```
   Frame rate = 190,000 frames per second
   ```

   (c) Duration of a frame
   ```
   Duration = 1 / 190,000 = 5.26 × 10^-6 s = 5.26 microseconds
   ```

   (d) Data rate of the link
   ```
   Data rate = frame size × frame rate = 2 × 190,000 = 380,000 bps = 380 kbps
   ```

| Item | Value |
|---|---|
| Frame size | 2 bits |
| Frame rate | 190 kfps |
| Frame duration | 5.26 µs |
| Link data rate | 380 kbps |

   - Of the 380 kbps, 10 kbps is stuffing overhead (the difference between 190 and 180 kbps on channel 2), which is the cost of making the rates match.

13. **What is Multiplexing? Write about Time division Multiplexing.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 870 (ET: N/A)]*

Answer:

   What is multiplexing
   - Multiplexing is sending several independent signals over a single shared communication link, so that an expensive medium is used efficiently.
   - The device that combines the signals is the multiplexer (MUX); the one that separates them at the far end is the demultiplexer (DEMUX).
   - Main types: FDM (by frequency), TDM (by time), WDM (by wavelength on fibre), CDM (by code) and OFDM (orthogonal subcarriers).
   - Purpose: one costly link — a fibre, a leased line, a radio channel — serves many users, which cuts cost per user dramatically.

   Time Division Multiplexing
   - The link's time is divided into small slots. Each source is given a slot in a repeating cycle, and during its slot it has the entire bandwidth of the link.
   - One complete cycle through all the sources is a `frame`. A framing bit is added so the receiver can find the slot boundaries and stay synchronised.
   - The output rate equals the sum of all the input rates, plus overhead.

   ```
   Input A: a1 a2 a3
   Input B: b1 b2 b3   ---> | a1 b1 c1 | a2 b2 c2 | a3 b3 c3 |
   Input C: c1 c2 c3          frame 1     frame 2     frame 3
   ```

   Two forms
   - Synchronous TDM — every source has a reserved slot in every frame, whether or not it has data. Simple and predictable, but empty slots waste bandwidth.
   - Statistical (asynchronous) TDM — slots are given only to sources with data ready, so each slot must carry an address. Much more efficient with bursty traffic, at the cost of extra overhead and variable delay.

   Related concepts
   - Bit interleaving takes one bit per source per frame; character (byte) interleaving takes one byte.
   - Pulse stuffing equalises sources of slightly different rates by adding dummy bits.

   - Example: a T-1 line carries 24 voice channels of 64 kbps each. Frame = 24 × 8 + 1 = 193 bits, sent 8000 times a second, giving 1.544 Mbps.

14. **(a) Distinguish between Frequency Division Multiplexing (FDM) and Time Division Multiplexing (TDM).** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 888 (ET: N/A)]*

Answer:

| Point | Frequency Division Multiplexing (FDM) | Time Division Multiplexing (TDM) |
|---|---|---|
| Resource divided | The frequency band | Time |
| How it shares | Each channel gets a permanent sub-band and transmits continuously | Each channel gets the whole bandwidth, but only in its own time slot |
| Signal type | Analogue | Digital (mainly) |
| Simultaneity | All channels transmit at the same time | Only one channel transmits at any instant |
| Separator | Guard band, measured in hertz | Guard time, measured in seconds |
| Synchronisation | Not critical | Critical — framing bits keep the receiver aligned |
| Bandwidth use | Fixed share per user, wasted if the user is idle | Slot wasted if the source is idle (synchronous TDM); statistical TDM avoids this |
| Efficiency | Lower, because guard bands consume spectrum | Higher |
| Hardware | Needs modulators, filters and oscillators per channel | Needs accurate timing and buffering |
| Interference | Crosstalk between adjacent bands | Slot overlap if timing drifts |
| Example | Radio, TV, cable TV, ADSL | T1/E1, SONET, GSM, ISDN |

   ```
   FDM                              TDM
   f ^                              f ^
   f3| CCCCCCCCCCCCCC                 | A B C A B C A B C
   f2| BBBBBBBBBBBBBB                 |
   f1| AAAAAAAAAAAAAA                 |
     +--------------> t               +----------------> t
   each user owns a frequency      each user owns a time slot
   ```
   - One-line summary: FDM shares the spectrum permanently, TDM shares the clock in turns. WDM is FDM applied to light, and OFDM is FDM with orthogonal subcarriers that need no guard band.

15. **TDM math: rate= 1.536 Mbps, message size= 960000, Slot=32, end to end circuit Switch time=800ms, calculate transfer time.** *[Sonali Bank Ltd. Officer IT 2021 compact it 910 (ET: N/A)]*

Answer: This is a circuit-switched TDM path. The message travels in one dedicated slot, so first find that slot's rate.

   Given
   - Total link rate = 1.536 Mbps
   - Number of slots per frame = 32
   - Message size = 960,000 bits
   - End-to-end circuit setup time = 800 ms = 0.8 s

   Step 1 — data rate of one slot
   ```
   Slot rate = 1,536,000 / 32 = 48,000 bps = 48 kbps
   ```

   Step 2 — time to transmit the message
   ```
   Transmission time = 960,000 / 48,000 = 20 seconds
   ```

   Step 3 — total transfer time
   ```
   Total = setup time + transmission time
         = 0.8 + 20
         = 20.8 seconds
   ```

| Item | Value |
|---|---|
| Slot rate | 48 kbps |
| Transmission time | 20 s |
| Setup time | 0.8 s |
| Total transfer time | `20.8 s` |

   - Note the characteristic of circuit switching: the full path is reserved before any data flows, so the setup delay is paid once, and after that the rate is guaranteed for the whole transfer.

16. **A want to send 2 files the size of each file is 500000 bit's data to B through TDM channel which has slot 16 channel bit rate 1.5 Mbps and 30 millisecond delay time, if no propagation delay; find out time to send the data.** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 925 (ET: CTI)]*

Answer:

   Given
   - 2 files, each 500,000 bits -> total 1,000,000 bits
   - TDM channel with 16 slots, total channel bit rate = 1.5 Mbps
   - Delay (setup) time = 30 ms = 0.03 s, no propagation delay

   Step 1 — data rate available in one slot
   ```
   Slot rate = 1,500,000 / 16 = 93,750 bps
   ```

   Step 2 — transmission time for the data
   ```
   Total bits = 2 × 500,000 = 1,000,000 bits
   Time = 1,000,000 / 93,750 = 10.67 seconds
   ```

   Step 3 — total time
   ```
   Total = 10.67 + 0.03 = 10.70 seconds
   ```

| Item | Value |
|---|---|
| Slot data rate | 93.75 kbps |
| Data transmission time | 10.67 s |
| Delay | 0.03 s |
| Total time | `10.70 s` |

   - Alternative reading: if the two files are sent in parallel over two separate slots, each file takes 500,000 ÷ 93,750 = 5.33 s, so the total is 5.33 + 0.03 = `5.36 s`. The single-slot answer above is the standard interpretation, since a circuit is normally allocated one slot.

17. **We have four sources, each creating 250 characters per second. If the interleaved unit is a character and 1 synchronizing bit is added to each frame. Now find- (a) the data rate of each source. (b) the duration of each character in each source.** *[BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)]*

Answer:

   Given
   - 4 sources, each producing 250 characters per second
   - Interleaved unit = 1 character = 8 bits
   - 1 synchronising bit added to each frame

   (a) Data rate of each source
   ```
   250 characters/s × 8 bits/character = 2000 bps = 2 kbps
   ```

   (b) Duration of each character in each source
   ```
   1 / 250 = 0.004 s = 4 milliseconds
   ```

   Supporting values often asked with this question
   - Frame rate = 250 frames per second (each frame carries one character from each source).
   - Frame size = (4 × 8) + 1 = 33 bits.
   - Output (link) data rate = 33 × 250 = 8250 bps.
   - Duration of a frame = 1 / 250 = 4 ms, the same as one input character, because one frame is produced per character period.
   - Output bit duration = 4 ms ÷ 33 = 121.2 µs.

| Item | Value |
|---|---|
| Data rate per source | 2 kbps |
| Character duration | 4 ms |
| Frame rate | 250 fps |
| Frame size | 33 bits |
| Link rate | 8250 bps |

   - Note that 4 × 2000 = 8000 bps of payload plus 250 bps of framing overhead gives the 8250 bps link rate.

18. **Figure shows synchronous TOM with a data stream for each input and one data stream for the output. The unit of data is 1bit. Find (a) the input bit duration (b) the output bit duration (c) the output bit rate and (d) the output frame rate.** *[Janata Bank Ltd SO ( Assistant Network Engineer) 2020 compact it 1009 (ET: N/A)]*

**A file of 10 MB needs to be sent over a network link with a bandwidth of 5 Mbps. Calculate: How long will it take to transmit the file? And What is the transmission delay if the propagation delay is 20 ms?** *[BRiCM Assistant Maintenance Engineer; Date: 24 Feburary, 2025 Exam Taker: BRiCM; Exam Type: Written [bitbox it book 42]]*

Answer: The figure was not printed with the question. The standard version of this problem uses three input sources of 1 kbps each with a 1-bit interleaving unit, and the general formulas are given so any figure can be solved.

   General formulas — synchronous TDM with n inputs, each at rate R bps, unit = 1 bit
   ```
   (a) Input bit duration   = 1 / R
   (b) Output bit duration  = (1 / R) / n  = input bit duration ÷ n
   (c) Output bit rate      = n × R
   (d) Output frame rate    = R          (one frame per input bit period)
   ```

   Worked with the standard values: 3 inputs, each 1 kbps

   (a) Input bit duration
   ```
   1 / 1000 = 0.001 s = 1 ms
   ```

   (b) Output bit duration
   - Three input bits must be squeezed into the time of one input bit.
   ```
   1 ms / 3 = 0.333 ms = 333.33 microseconds
   ```

   (c) Output bit rate
   ```
   3 × 1000 = 3000 bps = 3 kbps
   ```
   - Check: 1 / 333.33 µs = 3000 bps, which agrees.

   (d) Output frame rate
   - One frame carries one bit from each of the three inputs, and each input produces 1000 bits per second.
   ```
   Frame rate = 1000 frames per second
   ```

| Item | Value |
|---|---|
| Input bit duration | 1 ms |
| Output bit duration | 333.33 µs |
| Output bit rate | 3 kbps |
| Output frame rate | 1000 fps |

   - The pattern to remember: the frame rate always equals the input bit rate, and the output bit rate is always n times one input rate. <!-- verify -->

### Off-topic Math Problem (1)

1. **What are the propagation time and the transmission time for a 2.5-Kbyte message and if the bandwidth of the network is 1Gbps? Assume that the distance between the sender and the receiver is 12,000 km and that light travels at 2.4*10^8 m/s.** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 317]]*

Answer:

   Given Data:
   - Message Size ($L$) = $2.5\text{ KB} = 2.5 \times 1024 \times 8 = 20,480\text{ bits}$ (or $2.5 \times 1000 \times 8 = 20,000\text{ bits}$)
   - Bandwidth ($B$) = $1\text{ Gbps} = 10^9\text{ bps}$
   - Distance ($d$) = $12,000\text{ km} = 12,000 \times 10^3\text{ m} = 1.2 \times 10^7\text{ m}$
   - Propagation Speed ($v$) = $2.4 \times 10^8\text{ m/s}$

   1. Propagation Time ($T_{prop}$):
   $$T_{prop} = \frac{\text{Distance } (d)}{\text{Propagation Speed } (v)} = \frac{1.2 \times 10^7\text{ m}}{2.4 \times 10^8\text{ m/s}} = 0.05\text{ seconds} = 50\text{ ms}$$

   2. Transmission Time ($T_{trans}$):
   $$T_{trans} = \frac{\text{Message Size } (L)}{\text{Bandwidth } (B)} = \frac{20,480\text{ bits}}{10^9\text{ bps}} = 2.048 \times 10^{-5}\text{ seconds} = 0.02048\text{ ms} = 20.48\text{ }\mu\text{s}$$
   *(Note: Using decimal $2.5 \times 1000 \times 8 = 20,000\text{ bits}$, $T_{trans} = 20\text{ }\mu\text{s}$ or $0.02\text{ ms}$)*

   Summary:
   - Propagation Time = 50 ms (or $0.05\text{ s}$)
   - Transmission Time = 0.02048 ms (or $20.48\text{ }\mu\text{s}$)

## Network Address Translation (NAT) (18)


### NAT & PAT (14)

1. **Network Address Translation (NAT) maps internal networks to the public internet.**
   * (a) Explain the historical IP addressing limitation that made NAT a necessity globally.
   * (b) Explain the step-by-step logical translation process that occurs at a branch router when an internal employee (IP 192.168.1.5) sends a web request to an external server, and how the router correctly handles the returning response packet. *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

   Answer:

   (a) The historical IP addressing limitation that made NAT necessary

   - IPv4's `32-bit` address gives only ≈ `4.3 billion` addresses, and `classful addressing` wasted most of them: an organisation needing 500 hosts was handed a whole Class B of 65,534, and early blocks were never reclaimed.
   - Growth then far outran predictions (commercial use, home broadband, mobile, now IoT), and IANA's pool finally ran out in `February 2011`.
   - Three responses followed: `CIDR` (1993) stopped classful waste, `NAT` (RFC 1631, 1994) let many hosts share one public address, and `IPv6` is the permanent fix. NAT plus RFC 1918 private addressing (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) was the immediately deployable answer.

   (b) Step-by-step translation at the branch router

   Assume the employee's PC is 192.168.1.5, the router's public address is 203.0.113.10, and the web server is 93.184.216.34.

   Outbound — request leaving the branch

   - Step 1 — the PC creates the packet.
   ```
   Source      192.168.1.5 : 51000   (a random ephemeral port)
   Destination 93.184.216.34 : 80
   ```
   - Step 2 — different networks (per subnet mask), so the packet goes to the default gateway, the branch router.
   - Step 3 — the router receives it on its `inside` interface; the source is a private RFC 1918 address, unroutable on the internet.
   - Step 4 — the router `rewrites the source` to its own public address and allocates a unique source port:
   ```
   Source      203.0.113.10 : 62145
   Destination 93.184.216.34 : 80
   ```
   - Step 5 — it creates an entry in the `NAT translation table`:

| Inside local | Inside global | Outside global | Protocol |
|---|---|---|---|
| 192.168.1.5:51000 | 203.0.113.10:62145 | 93.184.216.34:80 | TCP |

   - Step 6 — the IP header changed, so the router recalculates the IP and TCP checksums, then forwards.

   Inbound — response returning to the branch

   - Step 7 — the web server replies to what it believes is the client:
   ```
   Source      93.184.216.34 : 80
   Destination 203.0.113.10 : 62145
   ```
   - Step 8 — it arrives on the `outside` interface; the router looks up port 62145 in the translation table and finds the entry.
   - Step 9 — it `rewrites the destination` back to the original private address and port:
   ```
   Source      93.184.216.34 : 80
   Destination 192.168.1.5 : 51000
   ```
   - Step 10 — checksums recalculated, packet forwarded to the PC, which sees a reply apparently straight from the server.
   - Step 11 — the entry is removed on connection close or idle timeout.

   ```
      PC                    ROUTER (NAT)                      SERVER
   192.168.1.5              203.0.113.10                  93.184.216.34
        |                        |                              |
        |--- src 192.168.1.5:51000 -->|                          |
        |                        |--- src 203.0.113.10:62145 --->|
        |                        |<-- dst 203.0.113.10:62145 ----|
        |<-- dst 192.168.1.5:51000 ---|                          |
   ```

   - The port number is the key: hundreds of internal hosts share one public address because each conversation gets a different source port, and that port identifies the return path. This form of NAT is called `PAT` or NAT overload.

2. **Connection between Public IP to Private IP is called __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: The mapping between a public IP address and a private IP address is called `NAT — Network Address Translation`.

   - NAT is performed by a router or firewall sitting at the boundary between the private network and the internet. It rewrites the source address of outgoing packets and the destination address of returning ones.
   - It exists because IPv4 addresses are scarce: RFC 1918 private addresses are not routable on the internet, so they must be translated to a public address before leaving the organisation.

Types

| Type | Mapping | Use |
|---|---|---|
| Static NAT | One private to one public, permanently | A server that must be reachable from outside |
| Dynamic NAT | Private addresses to a pool of public ones, as available | A group of users sharing several public addresses |
| `PAT` / NAT overload | Many private to one public, distinguished by port number | Home and office routers — the common case |

   - The specific variant that lets many hosts share a single public address is `PAT (Port Address Translation)`, also called NAT overload. It is what every home router does.
   - Related term: `port forwarding` is static NAT applied to a single port, used to expose an internal service to the internet.

3. **What is NAT? Explain with topological diagram.** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 589 (ET: BUET)]*

Answer:

   What is NAT
   - Network Address Translation is the process of rewriting the IP addresses in a packet's header as it passes through a router, so that hosts using private addresses can communicate with the public internet.
   - It was defined in RFC 1631 (1994) as a short-term answer to IPv4 address exhaustion, and it became permanent because it worked so well.
   - The router keeps a `translation table` recording which internal conversation corresponds to which external one.

   Topological diagram
   ```
           PRIVATE NETWORK                        PUBLIC INTERNET
          (RFC 1918 addresses)                  (globally routable)

      +-------------+
      | PC1         |
      | 192.168.1.10|\
      +-------------+ \
                       \      +----------------------+
      +-------------+    \    |    NAT ROUTER        |
      | PC2         |-----+---| inside: 192.168.1.1  |
      | 192.168.1.11|    /    | outside: 203.0.113.5 |-----> INTERNET
      +-------------+   /     |                      |       (web server
                       /      |  translation table   |        93.184.216.34)
      +-------------+ /       +----------------------+
      | PC3         |/
      | 192.168.1.12|
      +-------------+
   ```

Translation table (PAT example)

| Inside local | Inside global | Outside global |
|---|---|---|
| 192.168.1.10:51000 | 203.0.113.5:62001 | 93.184.216.34:80 |
| 192.168.1.11:49500 | 203.0.113.5:62002 | 93.184.216.34:80 |
| 192.168.1.12:52310 | 203.0.113.5:62003 | 142.250.190.78:443 |

   How it works
   - Outbound: the router replaces the private source address (and port) with its own public address and a unique port, records the mapping, recalculates the checksums, and forwards.
   - Inbound: the router matches the destination port against the table, restores the original private address and port, and delivers the packet internally.

Types of NAT

| Type | Mapping | Typical use |
|---|---|---|
| Static NAT | 1 private ↔ 1 public, fixed | A web or mail server that must be reachable from outside |
| Dynamic NAT | Many private ↔ a pool of public | Users sharing a small block of public addresses |
| PAT (overload) | Many private ↔ 1 public, by port | Home and office routers |

   Advantages and drawbacks
   - Advantages: conserves public addresses, hides the internal topology, allows internal renumbering without changing anything external, and lets one public address serve hundreds of hosts.
   - Drawbacks: breaks end-to-end connectivity, complicates peer-to-peer applications, VoIP and IPsec, needs application-layer gateways for protocols that embed addresses (FTP, SIP), adds router CPU load and state, and obscures which internal host generated traffic in external logs.

4. **Explain NAT? Differenc between IPv4 and IPv6.** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 549 (ET: BIBM)]*

Answer:

   (a) NAT
   - Network Address Translation rewrites the IP addresses in packet headers as they cross a router, so that hosts with private RFC 1918 addresses can reach the public internet.
   - Outbound, the router replaces the private source address (and, with PAT, the source port) with its own public address and records the mapping in a translation table. Inbound, it uses that table to restore the original private address.
   - It exists because IPv4 has only 4.3 billion addresses and they ran out; NAT lets hundreds of hosts share one.

Types

| Type | Mapping | Use |
|---|---|---|
| Static NAT | One to one, permanent | A server reachable from the internet |
| Dynamic NAT | Many to a pool | Shared public address block |
| PAT / overload | Many to one, by port number | Home and office routers |

   - Advantages: conserves addresses, hides internal topology, allows internal renumbering freely.
   - Drawbacks: breaks end-to-end connectivity, complicates VoIP, peer-to-peer and IPsec, needs ALGs for FTP and SIP, and adds state and CPU load to the router.

(b) IPv4 vs IPv6

| Point | IPv4 | IPv6 |
|---|---|---|
| Address size | 32 bits | 128 bits |
| Address space | ≈ 4.3 billion | ≈ 3.4 × 10^38 |
| Notation | 192.168.1.1 | 2001:db8::1 |
| Header | 20–60 bytes, 13 fields | 40 bytes fixed, 8 fields |
| Checksum | Present | Removed |
| Fragmentation | Sender or any router | Source only |
| Configuration | Manual or DHCP | SLAAC or DHCPv6 |
| Broadcast | Yes | None — multicast replaces it |
| Address types | Unicast, multicast, broadcast | Unicast, multicast, anycast |
| Address resolution | ARP | Neighbour Discovery (ICMPv6) |
| IPsec | Optional | Built in |
| `NAT` | `Essential` | `Not needed` |
| QoS | ToS field | Traffic Class + Flow Label |
| Loopback | 127.0.0.1 | ::1 |
| Typical LAN prefix | /24 | /64 |

   - The connection between the two answers: NAT exists only because IPv4 addresses are scarce. IPv6 removes the scarcity, so NAT becomes unnecessary and true end-to-end connectivity is restored.

5. **What is NAT? Write down the list of private IP address.** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 717 (ET: N/A)]*

Answer:

   What is NAT
   - Network Address Translation is the process by which a router rewrites the IP addresses in packet headers so that hosts using private addresses can communicate over the public internet.
   - Outbound, the private source address (and with PAT, the source port) is replaced by the router's public address, and the mapping is stored in a translation table. Inbound, the table is used in reverse to restore the original private address.
   - It was created in RFC 1631 to slow IPv4 address exhaustion, and it is why one public address from an ISP can serve an entire office.
   - Types: static NAT (one to one), dynamic NAT (many to a pool) and PAT or NAT overload (many to one, distinguished by port number).

List of private IP addresses (RFC 1918)

| Class | Range | CIDR | Mask | Number of addresses |
|---|---|---|---|---|
| A | 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 | 255.0.0.0 | 16,777,216 |
| B | 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 | 255.240.0.0 | 1,048,576 |
| C | 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 | 255.255.0.0 | 65,536 |

   - These addresses are dropped by internet routers, so they can be reused freely by every organisation, and they must be translated by NAT to reach the outside.
   - Related reserved ranges that are also non-routable: `169.254.0.0/16` (APIPA link-local, self-assigned when DHCP fails), `127.0.0.0/8` (loopback) and `100.64.0.0/10` (carrier-grade NAT space).
   - Common mistake to avoid: only 172.16 through 172.31 is private. 172.15.x.x and 172.32.x.x are public.

6. **Briefly explain Network Address Translation (NAT).** *[IDRA Assistant Network Administrator 2022 compact it 727 (ET: N/A)]*

Answer: Network Address Translation is the technique by which a router rewrites the IP addresses in a packet's header as it crosses the boundary between a private network and the internet.

   Why it exists
   - IPv4 provides only about 4.3 billion addresses, and they were exhausted. RFC 1918 defines private ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) that any organisation may reuse, but internet routers drop them. NAT translates them into a public address so that private hosts can still reach the outside.

   How it works
   - Outbound: the router replaces the private source address — and, with PAT, the source port — with its own public address and a unique port, and records the mapping in a translation table. It then recalculates the IP and TCP/UDP checksums.
   - Inbound: the router matches the returning packet's destination port against the table, restores the original private address and port, and forwards it internally.
   - Entries are removed when the connection closes or after an idle timeout.

Types

| Type | Mapping | Typical use |
|---|---|---|
| Static NAT | One private ↔ one public, permanent | A server that must be reachable from the internet |
| Dynamic NAT | Many private ↔ a pool of public, as available | Sharing a small block of public addresses |
| PAT / NAT overload | Many private ↔ one public, by port number | Every home and small office router |

   Advantages: conserves scarce public IPv4 addresses (hundreds of hosts behind one), hides internal topology, allows internal renumbering without external impact, gives a basic inbound barrier (unsolicited connections have no translation entry), and makes changing ISP easy.

   Disadvantages: breaks true end-to-end connectivity (complicates P2P, VoIP, gaming — worked around by STUN/TURN/port forwarding); interferes with IPsec (needs NAT-Traversal); protocols embedding addresses in payload (FTP, SIP) need application-layer gateways; adds router CPU/state load; obscures which internal host generated traffic.

   - IPv6 removes the need for NAT entirely, since addresses are no longer scarce.

7. **(i) Network Address Translation (NAT) ছবি সহ ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 787 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

   What NAT does
   - A router at the network boundary rewrites the private source address of outgoing packets into its own public address, records the mapping, and reverses the process for the replies. This lets hosts with non-routable RFC 1918 addresses use the internet.

   Diagram
   ```
      PRIVATE SIDE (inside)                       PUBLIC SIDE (outside)

     +--------------+
     | PC1          |
     | 192.168.1.10 |\
     +--------------+ \
                       \    +------------------------------+
     +--------------+   \   |        NAT ROUTER            |
     | PC2          |----+--| inside  192.168.1.1          |
     | 192.168.1.11 |   /   | outside 203.0.113.5          |====> INTERNET
     +--------------+  /    |                              |
                      /     |  +------------------------+  |
     +--------------+/      |  |  Translation table     |  |
     | PC3          |       |  +------------------------+  |
     | 192.168.1.12 |       +------------------------------+
     +--------------+
   ```

Translation table

| Inside local (private) | Inside global (public) | Outside global (destination) |
|---|---|---|
| 192.168.1.10:51000 | 203.0.113.5:62001 | 93.184.216.34:80 |
| 192.168.1.11:49500 | 203.0.113.5:62002 | 93.184.216.34:80 |
| 192.168.1.12:52310 | 203.0.113.5:62003 | 142.250.190.78:443 |

   Packet flow
   ```
   Outbound:  [192.168.1.10:51000 -> 93.184.216.34:80]
                 becomes
              [203.0.113.5:62001  -> 93.184.216.34:80]

   Inbound:   [93.184.216.34:80 -> 203.0.113.5:62001]
                 becomes
              [93.184.216.34:80 -> 192.168.1.10:51000]
   ```

   Terminology used in the table
   - `Inside local` — the private address as the internal host sees it.
   - `Inside global` — the public address the outside world sees for that host.
   - `Outside global` — the real public address of the destination.
   - `Outside local` — how the destination appears to the inside, usually the same as outside global.

   Types
   - Static NAT (one to one, fixed), dynamic NAT (many to a pool) and PAT / NAT overload (many to one, distinguished by port). PAT is what home routers use.

8. **(b) What is NAT? Mention its advantages.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 794 (ET: N/A)]*

Answer:

   What is NAT
   - Network Address Translation is the rewriting of IP addresses in packet headers by a router at the boundary of a private network, so that hosts with private RFC 1918 addresses can communicate with the public internet.
   - Outbound, the private source address and port are replaced with the router's public address and a unique port, and the mapping is stored in a translation table. Inbound, the table is used in reverse.
   - Defined in RFC 1631 (1994) as a response to IPv4 address exhaustion.
   - Types: static NAT (one to one), dynamic NAT (many to a pool) and PAT or NAT overload (many to one, by port).

   Advantages of NAT

   - `Conserves public IPv4 addresses.` This is the primary purpose. Hundreds or thousands of internal hosts share one public address, which is the single biggest reason IPv4 has survived three decades past its predicted exhaustion.
   - `Reduces cost`, since an organisation buys one or a few public addresses from its ISP instead of one per device.
   - `Hides the internal network.` Outsiders see only the public address, so internal addressing, host count and topology are not exposed. This makes reconnaissance harder.
   - `Provides a basic security barrier.` An unsolicited inbound packet has no matching translation entry, so it is discarded. This is not a substitute for a firewall, but it does stop casual scanning.
   - `Freedom to renumber internally.` The internal addressing plan can be redesigned without informing anyone outside, and without renegotiating addresses with the ISP.
   - `Simplifies changing ISP.` Only the router's outside address changes; not a single internal host needs reconfiguring.
   - `Allows merging of networks` that happen to use the same private ranges, by translating one side.
   - `Load distribution and redundancy`, since static NAT can map one public address to a pool of internal servers.
   - `Consistent internal addressing` for organisations with many branches, all of which can use the same private scheme.

   Disadvantages, for completeness
   - Breaks end-to-end connectivity, complicating peer-to-peer, VoIP and gaming; interferes with IPsec; needs ALGs for FTP and SIP; adds CPU load and state to the router; and makes it hard to attribute external traffic to a specific internal host.

9. **(a) Why do we need NAT? What are its advantages? Draw a topology diagram to explain NAT.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 799 (ET: N/A)]*

Answer:

   Why we need NAT
   - `IPv4 address exhaustion.` The 32-bit address space provides only about 4.3 billion addresses, and classful allocation wasted most of them. IANA's central pool ran out in February 2011. There are far more devices than addresses.
   - `Private addresses are not routable.` RFC 1918 ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) can be reused by every organisation, but internet routers drop them. Something must translate them into a public address, and that is NAT.
   - `Cost.` Public addresses must be leased from an ISP. NAT lets one address serve an entire office.
   - `Security and privacy.` Internal addressing and topology stay hidden, and unsolicited inbound traffic has no translation entry, so it is dropped.
   - `Flexibility.` Internal renumbering, changing ISP, or merging two networks that use the same private range all become manageable.

   Advantages
   - Conserves public addresses; reduces cost; hides internal topology; blocks unsolicited inbound connections by default; allows free internal renumbering; makes changing ISP trivial; and permits a common addressing scheme across all branches.

   Topology diagram
   ```
       PRIVATE NETWORK                                PUBLIC INTERNET
      (RFC 1918 addresses)

     +---------------+
     | PC1           |
     | 192.168.1.10  |\
     +---------------+ \
                        \    +-----------------------------+
     +---------------+    \   |       NAT ROUTER            |
     | PC2           |-----+--| inside  192.168.1.1         |
     | 192.168.1.11  |    /   | outside 203.0.113.5         |=====> INTERNET
     +---------------+   /    |                             |        |
                        /     |  NAT / PAT translation      |        v
     +---------------+ /      |  table                      |   Web server
     | Printer       |/       +-----------------------------+   93.184.216.34
     | 192.168.1.20  |
     +---------------+
   ```

Translation table

| Inside local | Inside global | Outside global |
|---|---|---|
| 192.168.1.10:51000 | 203.0.113.5:62001 | 93.184.216.34:80 |
| 192.168.1.11:49500 | 203.0.113.5:62002 | 93.184.216.34:80 |

   - Outbound, the source 192.168.1.10:51000 becomes 203.0.113.5:62001. Inbound, the reply addressed to 203.0.113.5:62001 is rewritten back to 192.168.1.10:51000.
   - The port number is what allows many hosts to share one public address; this variant is called PAT or NAT overload.

   Disadvantages worth mentioning
   - Breaks end-to-end connectivity, complicates VoIP, peer-to-peer and IPsec, requires ALGs for FTP and SIP, and adds state and CPU load to the router. IPv6 removes the need for NAT entirely.

10. **Why do we need NAT? Draw a topology diagram to explain NAT.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 841 (ET: N/A)]*

Answer:

   Why we need NAT
   - `IPv4 addresses ran out.` The 32-bit space gives about 4.3 billion addresses, and classful allocation wasted most of them. IANA exhausted its pool in February 2011, while the number of connected devices kept multiplying.
   - `Private addresses cannot be routed on the internet.` RFC 1918 ranges are reusable by everyone precisely because internet routers discard them, so they must be translated before leaving the organisation.
   - `Cost.` Public addresses are leased from an ISP; NAT lets one address serve hundreds of hosts.
   - `Security and privacy.` The internal addressing and topology are hidden, and unsolicited inbound packets have no translation entry, so they are dropped.
   - `Administrative flexibility.` Internal renumbering, changing ISP, or merging two networks using the same private range are all handled without touching internal hosts.

   Topology diagram
   ```
      INSIDE (private)                                OUTSIDE (public)

     +---------------+
     | PC1           |
     | 192.168.1.10  |\
     +---------------+ \
                        \   +------------------------------+
     +---------------+    \  |        NAT ROUTER            |
     | PC2           |-----+-| inside  192.168.1.1 (e0)     |
     | 192.168.1.11  |    /  | outside 203.0.113.5 (s0)     |======> INTERNET
     +---------------+   /   |                              |
                        /    |  translation table maps      |
     +---------------+  /    |  private:port <-> public:port |
     | PC3           | /     +------------------------------+
     | 192.168.1.12  |/
     +---------------+
   ```

   Packet flow
   ```
   Outbound
     PC1 sends   : src 192.168.1.10:51000  dst 93.184.216.34:80
     Router sends: src 203.0.113.5:62001   dst 93.184.216.34:80

   Inbound
     Server sends: src 93.184.216.34:80    dst 203.0.113.5:62001
     Router sends: src 93.184.216.34:80    dst 192.168.1.10:51000
   ```

Translation table

| Inside local | Inside global | Outside global |
|---|---|---|
| 192.168.1.10:51000 | 203.0.113.5:62001 | 93.184.216.34:80 |
| 192.168.1.11:49500 | 203.0.113.5:62002 | 142.250.190.78:443 |
| 192.168.1.12:52310 | 203.0.113.5:62003 | 8.8.8.8:53 |

   - The unique source port is what makes many-to-one sharing possible; the router uses it to identify which internal host a reply belongs to.

11. **What is PAT? How does a network PAT work?** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 841 (ET: N/A)]*

Answer:

   What is PAT
   - PAT (Port Address Translation), also called `NAT overload`, is the form of NAT in which `many private IP addresses share a single public IP address`, distinguished by using a different source port number for each conversation.
   - It is the variant used by virtually every home and small office router, and it is the reason one public address from an ISP can serve an entire building.

   How PAT works, step by step

   - Step 1 — an internal host sends a packet:
   ```
   src 192.168.1.10 : 51000    dst 93.184.216.34 : 80
   ```
   - Step 2 — the router receives it on the inside interface and sees a private source address.
   - Step 3 — it replaces the source with its own public address and a `unique source port` from its pool (1024-65535):
   ```
   src 203.0.113.5 : 62001     dst 93.184.216.34 : 80
   ```
   - Step 4 — records the mapping (keyed by that port), recalculates checksums, forwards.
   - Step 5 — reply arrives at 203.0.113.5:62001; router looks up port 62001 and rewrites the destination back to 192.168.1.10:51000.
   - Step 6 — entry removed on connection close or idle timeout.

Translation table

| Inside local | Inside global | Outside global |
|---|---|---|
| 192.168.1.10:51000 | 203.0.113.5:`62001` | 93.184.216.34:80 |
| 192.168.1.11:51000 | 203.0.113.5:`62002` | 93.184.216.34:80 |
| 192.168.1.12:44120 | 203.0.113.5:`62003` | 142.250.190.78:443 |

   - Note rows 1 and 2: both hosts happened to choose the same source port 51000, but the router allocated different global ports, so the replies are never confused. This port allocation is the whole trick.

NAT vs PAT

| Point | NAT (static or dynamic) | PAT (overload) |
|---|---|---|
| Mapping | One to one, or many to a pool | Many to one |
| Uses port numbers | No | Yes — this is the key difference |
| Public addresses needed | One per concurrent host | Just one |
| Address saving | Limited | Very large |
| Cost | Higher | Lowest |
| Typical use | Servers, address pools | Home and office internet access |

   - Capacity: ~64,000 ports available, so one public address can support thousands of simultaneous connections in practice.
   - Limitation: an internal host can't be reached from outside unless a `port forwarding` rule (static PAT) is configured.

12. **What is NAT?** *[BREB Assistant Hardware & Network Engineer 2019 compact it 1124 (ET: BREB)]*

Answer: NAT (Network Address Translation) is the process by which a router rewrites the IP addresses in a packet's header as it passes between a private network and the public internet.

   Purpose
   - IPv4 has only about 4.3 billion addresses, and they were exhausted. RFC 1918 defines private ranges — 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16 — that every organisation may reuse, but internet routers drop them. NAT translates them into a public address so private hosts can still reach the outside.

   How it works
   - Outbound: the private source address, and with PAT the source port, is replaced by the router's public address and a unique port. The mapping is recorded in the translation table and the checksums are recalculated.
   - Inbound: the router matches the returning packet against the table and restores the original private address and port.

Types

| Type | Mapping | Use |
|---|---|---|
| Static NAT | One to one, fixed | A server that must be reachable from outside |
| Dynamic NAT | Many to a pool, as available | Sharing a block of public addresses |
| PAT / overload | Many to one, by port | Home and office routers |

   Advantages
   - Conserves public addresses, reduces cost, hides internal topology, drops unsolicited inbound traffic by default, and allows internal renumbering or a change of ISP with no internal disruption.

   Disadvantages
   - Breaks end-to-end connectivity, complicates VoIP, peer-to-peer and online gaming, interferes with IPsec, requires application-layer gateways for FTP and SIP, adds CPU load and state to the router, and makes external logs point at a shared address rather than a specific host.

   - IPv6, with 3.4 × 10^38 addresses, removes the need for NAT altogether.

13. **Show the translation process of a NAT Box.** *[Agrani Bank Ltd. Officer (ICT) 2017 compact it 1224 (ET: N/A)]*

Answer: The NAT box (router) sits between the private network and the internet and rewrites addresses in both directions, using a translation table to keep track.

   The translation process
   ```
      INSIDE                    NAT BOX                       OUTSIDE
     192.168.1.10           203.0.113.5                  93.184.216.34
          |                       |                             |
     (1)  |--- src 192.168.1.10:51000 ------->|                 |
          |    dst 93.184.216.34:80           |                 |
          |                       |                             |
     (2)  |            [creates table entry]                    |
          |                       |                             |
     (3)  |                       |--- src 203.0.113.5:62001 -->|
          |                       |    dst 93.184.216.34:80     |
          |                       |                             |
     (4)  |                       |<-- src 93.184.216.34:80 ----|
          |                       |    dst 203.0.113.5:62001    |
          |                       |                             |
     (5)  |            [looks up port 62001 in the table]       |
          |                       |                             |
     (6)  |<-- src 93.184.216.34:80 ----------|                 |
          |    dst 192.168.1.10:51000         |                 |
   ```

   Step by step
   - (1) Internal host sends a packet with its private source address and an ephemeral port.
   - (2) NAT box sees the private source on the inside interface, allocates a free public port, creates a translation table entry.
   - (3) Rewrites source to `public address : allocated port`, recalculates checksums (IP + TCP/UDP via pseudo-header), forwards.
   - (4) External server replies to the public address/port — all it ever saw.
   - (5) NAT box matches destination port against the table, finds the internal host.
   - (6) Rewrites destination back to the original private address/port, recalculates checksums, delivers inside.
   - Entry deleted on connection close or idle timeout (~24h TCP, ~5min UDP).

Translation table structure

| Inside local | Inside global | Outside global | Protocol |
|---|---|---|---|
| 192.168.1.10:51000 | 203.0.113.5:62001 | 93.184.216.34:80 | TCP |
| 192.168.1.11:51000 | 203.0.113.5:62002 | 93.184.216.34:80 | TCP |
| 192.168.1.12:44120 | 203.0.113.5:62003 | 8.8.8.8:53 | UDP |

   Terminology
   - `Inside local` — the private address as seen inside.
   - `Inside global` — the public address the outside world sees for that host.
   - `Outside global` — the real public address of the destination.
   - `Outside local` — how the destination appears from inside; usually identical to outside global.

   - Key point: the unique `source port` is what allows many internal hosts to share a single public address. Rows 1 and 2 above show two hosts that chose the same internal port, yet the router keeps them separate by allocating different global ports.


14. **What is Port Address Translation (PAT) and how does it work?** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: Port Address Translation (PAT), also known as NAT Overload, is an extension of Network Address Translation that maps multiple private IP addresses to a single public IP address by assigning unique Layer 4 source port numbers to each session.

    - How PAT Works:
      - Step 1 (Outbound Request): When internal client PC1 (192.168.1.10:5000) sends a packet to an internet server, the router intercepts the packet.
      - Step 2 (Translation & Table Entry): The router replaces the private IP and source port with its own public IP and an assigned unique external port (e.g., 203.0.113.1:60001), saving this mapping into its NAT translation table.
      - Step 3 (Inbound Response): When the web server replies to 203.0.113.1:60001, the router inspects the destination port, looks up port 60001 in its NAT table, translates it back to 192.168.1.10:5000, and forwards the packet to PC1.
    - Benefits:
      - Conserves scarce IPv4 public addresses (thousands of internal devices can share a single public IP).
      - Provides an inherent security barrier because incoming unsolicited traffic cannot reach internal private IPs without an active state table entry.

### Off-topic (English/GK/math) (4)

1. **Read the following passage and answer the questions that follow:** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 329-330]]*
“The acquisition of knowledge is one of the most essential things of life. Man is not only a being, he is a being with mind, conscience and intelligence. These faculties of his mind can be made to grow and develop only with patience and knowledge. Where the universe is concerned, knowledge means knowing man, nature and the universe and their relationship. Man is born ignorant of the knowledge of the world. But he can attain it through learning and education. If man is capable of it in the future, he must attain the truth from man himself. Will he use his power cleverly? Philosophy should make it known that the truth can be revealed only when the tyranny of prejudice and blind traditions is broken away. And if philosophy can help us feel the value of true things, then it can bring light into a world of darkness.” Questions: (2 \times 5 = 10) (a) Why is the acquisition of knowledge essential? (b) How can knowledge grow? (c) Who is the being with mind, conscience and intelligence? (d) Where does the future danger to man come from? (e) How can philosophy bring light into a world of darkness?

Answer:
   - (a) The acquisition of knowledge is essential because it develops and enriches the human mind, conscience, and intelligence, enabling man to understand nature, the universe, and fundamental human relationships.
   - (b) Knowledge grows and develops through patient learning, education, and continuous inquiry.
   - (c) Man (the human being) is the unique being endowed with mind, conscience, and intelligence.
   - (d) The future danger comes from whether man will use his acquired power and knowledge cleverly or fall victim to blind traditions and misuse of power.
   - (e) Philosophy brings light into a world of darkness by breaking away the tyranny of prejudices and blind traditions, revealing truth, and illuminating the value of true things.

2. **জাতীয় ক্রীড়া পরিষদ (National Sports Council) কী? এর দায়িত্ব কী?** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 330]]*

Answer:
   জাতীয় ক্রীড়া পরিষদ (National Sports Council - NSC):
   - জাতীয় ক্রীড়া পরিষদ হলো যুব ও ক্রীড়া মন্ত্রণালয়ের অধীনস্থ বাংলাদেশের ক্রীড়া ক্ষেত্রের সর্বোচ্চ নিয়ন্ত্রণকারী, সমন্বয়কারী ও নির্বাহী সংবিধিবদ্ধ সরকারি সংস্থা (১৯৭৪ সালে প্রতিষ্ঠিত)।

   প্রধান দায়িত্ব ও কার্যাবলি:
   - ১. দেশে ক্রীড়া ফেডারেশন, অ্যাসোসিয়েশন ও ক্রীড়া সংস্থাগুলোর কার্যক্রম নিয়ন্ত্রণ ও বার্ষিক বাজেট বরাদ্দ প্রদান।
   - ২. দেশের সকল বিভাগ ও জেলা পর্যায়ের স্টেডিয়াম, জিমনেশিয়াম, সুইমিংপুল ও ক্রীড়া কমপ্লেক্স নির্মাণ, সংস্কার ও রক্ষণাবেক্ষণ।
   - ৩. তৃণমূল পর্যায় থেকে জাতীয় স্তরের দক্ষ খেলোয়াড় বাছাই ও নিয়মিত প্রশিক্ষণ কার্যক্রম পরিচালনা।
   - ৪. আন্তর্জাতিক ক্রীড়া প্রতিযোগিতায় অংশগ্রহণকারী জাতীয় দলসমূহের লজিস্টিক ও আর্থিক সহযোগিতা নিশ্চিতকরণ।

3. **NATO কী? এর সদস্য রাষ্ট্রসমূহের মধ্যে বর্তমান বিশ্ব প্রেক্ষাপটে কী ধরনের বিভক্তি লক্ষ্য করা যায়?** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 330]]*

Answer:
   ন্যাটো (NATO - North Atlantic Treaty Organization):
   - ১৯৪৯ সালের ৪ এপ্রিল ওয়াশিংটন চুক্তির মাধ্যমে প্রতিষ্ঠিত উত্তর আমেরিকা ও ইউরোপের দেশগুলোর একটি যৌথ রাজনৈতিক ও সামরিক প্রতিরক্ষা জোট (বর্তমান সদস্য সংখ্যা ৩২টি রাষ্ট্র)।

   বর্তমান প্রেক্ষাপটে সদস্য রাষ্ট্রসমূহের মধ্যকার বিভক্তি:
   - ১. প্রতিরক্ষা ব্যয় বরাদ্দ (Defense Spending): জিডিপির ন্যূনতম ২% প্রতিরক্ষা খাতে ব্যয় করার লক্ষ্যমাত্রা পূরণে যুক্তরাষ্ট্র এবং কিছু ইউরোপীয় মিত্রের মধ্যে দীর্ঘদিনের মতবিরোধ।
   - ২. ইউক্রেন যুদ্ধ কৌশল: ইউক্রেনকে দূরপাল্লার ভারী অস্ত্র সরবরাহ ও সরাসরি সামরিক সম্পৃক্ততার মাত্রা নিয়ে পূর্ব ইউরোপীয় রাষ্ট্রগুলোর কঠোর অবস্থান বনাম পশ্চিম ইউরোপীয় কিছু দেশের সতর্ক অবস্থান।
   - ৩. রাশিয়ার সাথে জ্বালানি ও দ্বিপাক্ষিক সম্পর্ক: তুরস্ক ও হাঙ্গেরির স্বাধীন কৌশলগত অবস্থান এবং ন্যাটোর সম্প্রসারণে সময়ক্ষেপণ জোটের অভ্যন্তরে সমন্বয়হীনতা প্রকাশ করে।

4. **Prove that n^2 < 2^n, for all natural number n \ge 5.** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 398]]*

Answer:
   We prove the inequality $n^2 < 2^n$ for all natural numbers $n \ge 5$ by Mathematical Induction.

   1. Base Case ($n = 5$):
   - Left Hand Side (LHS) = $5^2 = 25$
   - Right Hand Side (RHS) = $2^5 = 32$
   - Since $25 < 32$, the statement holds true for $n = 5$.

   2. Inductive Hypothesis:
   - Assume the statement holds true for $n = k$ where $k \ge 5$:
     $$k^2 < 2^k$$

   3. Inductive Step (Prove for $n = k + 1$):
   - We must show that $(k + 1)^2 < 2^{k+1}$.
   $$(k + 1)^2 = k^2 + 2k + 1$$
   - For all $k \ge 5$, we know that $2k + 1 < k^2$ (since $k^2 - 2k - 1 > 0$ for $k \ge 5$).
   - Therefore:
     $$(k + 1)^2 = k^2 + 2k + 1 < k^2 + k^2 = 2k^2$$
   - Applying the inductive hypothesis ($k^2 < 2^k$):
     $$2k^2 < 2 \times 2^k = 2^{k+1}$$
   - Hence:
     $$(k + 1)^2 < 2^{k+1}$$

   Conclusion:
   - By the Principle of Mathematical Induction, $n^2 < 2^n$ is true for all natural numbers $n \ge 5$.

## Communication System & Transmission Modes (17)

1. What is a communication system? Describe the different types of transmission modes with examples. *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

Answer:

   Communication system
   - A communication system is the set of hardware, software and medium that carries a message from a source to a destination in a form the destination can understand.
   - Its job is to move information reliably, so it must also handle coding, signalling and error control, not just carry the signal.

   Transmission modes — direction of flow

   Simplex
   - Data flows in one direction only. One device only sends, the other only receives.
   - Example: keyboard to computer, computer to monitor, radio and television broadcast.

   Half duplex
   - Both devices can send and receive, but only one at a time. The whole channel capacity is given to whichever side is transmitting.
   - Example: walkie-talkie, CB radio, a hub-based Ethernet segment.

   Full duplex
   - Both devices can send and receive at the same time. The link is either two separate paths or one path divided by frequency.
   - Example: telephone call, modern switched Ethernet, mobile phone conversation.

| Point | Simplex | Half duplex | Full duplex |
|---|---|---|---|
| Direction | One way | Two way, one at a time | Two way, at the same time |
| Channel use | Full capacity, one way | Full capacity, alternating | Capacity shared between two directions |
| Performance | Lowest | Medium | Highest |
| Example | Keyboard to CPU | Walkie-talkie | Telephone |

2. **How many types of modes are used in data transferring through networks? Briefly explain those modes. Differentiate between TCP vs UDP.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 338 (ET: BIBM)]*

Answer:

   Transmission modes are classified in two ways.

   By direction of flow — three types
   - Simplex — one direction only, such as keyboard to computer.
   - Half duplex — both directions but one at a time, such as a walkie-talkie.
   - Full duplex — both directions at the same time, such as a telephone call.

   By number of wires used — two types
   - Serial — bits are sent one after another on a single line. Cheap and suitable for long distance; used by USB, Ethernet and RS-232.
   - Parallel — several bits are sent at once on separate lines. Fast but expensive and limited to short distance because of skew and crosstalk; used by the old printer port.

   TCP vs UDP

| Point | TCP | UDP |
|---|---|---|
| Connection | Connection oriented, three-way handshake first | Connectionless, sends immediately |
| Reliability | Reliable — acknowledgement and retransmission | Unreliable — no acknowledgement, no retransmission |
| Ordering | Delivers data in order using sequence numbers | No ordering, packets may arrive out of order |
| Flow and congestion control | Yes, both | No |
| Header size | 20 bytes minimum | 8 bytes |
| Speed | Slower because of the extra control | Faster, very low overhead |
| Use | Web, email, file transfer, bank transaction | Video streaming, VoIP, online games, DNS |

3. **(b) Name and define five components of Data communication system with necessary diagram.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 487 (ET: N/A)]*

Answer:

```mermaid
flowchart LR
    S["1. Sender"] --> M["3. Transmission medium"]
    M --> R["2. Receiver"]
    MSG["4. Message (data)"] -.-> S
    P["5. Protocol (agreed rules)"] -.-> S
    P -.-> R
```

   - Message — the information to be communicated. It may be text, number, image, audio or video.
   - Sender — the device that creates and sends the message, such as a computer, phone or camera.
   - Receiver — the device that accepts the message, such as a computer, printer or television.
   - Transmission medium — the physical path the message travels on. It may be guided such as twisted pair, coaxial cable or optical fibre, or unguided such as radio, microwave or infrared.
   - Protocol — the set of rules both sides agree on. Without a common protocol two connected devices still cannot understand each other, in the same way that two people speaking different languages cannot talk.

4. **(a) Differentiate between half-duplex and full duplex transmission.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 489 (ET: N/A)]*

Answer:

| Point | Half duplex | Full duplex |
|---|---|---|
| Direction | Both directions, but only one at a time | Both directions at the same time |
| Channel capacity | Whole capacity goes to the side that is transmitting | Capacity is split between the two directions |
| Waiting | A device must wait for the other to finish | No waiting |
| Performance | Lower throughput | Roughly double the throughput |
| Collision | Possible, so CSMA/CD or a turn-taking rule is needed | No collision on a switched link |
| Implementation | One shared path | Two separate paths, or one path split by frequency |
| Example | Walkie-talkie, hub-based Ethernet | Telephone, switched Ethernet |

   - Short version: half duplex is a one-lane bridge where cars take turns; full duplex is a two-lane road where both directions move together.

5. **(গ) উদাহরণসহ Simplex, half-duplex এবং duplex কমিউনিকেশন সিস্টেমের পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 628 (ET: N/A)]*

Answer:

| Point | Simplex | Half duplex | Full duplex |
|---|---|---|---|
| Direction of data | One way only | Two way, one at a time | Two way, simultaneously |
| Roles | One device is always the sender, the other always the receiver | Both devices act as sender and receiver by turns | Both act as sender and receiver together |
| Channel capacity | Whole capacity used in one direction | Whole capacity used by the active side | Capacity shared by both directions |
| Throughput | Lowest | Medium | Highest |
| Example | Keyboard to CPU, TV and radio broadcast, printer | Walkie-talkie, CB radio, hub-based Ethernet | Telephone call, mobile call, switched Ethernet |

   - Note on terminology: duplex means two-way. Half duplex is two-way but alternating; full duplex is two-way at the same time. When a question says only duplex, it normally means full duplex.

6. **What is the difference between Synchronous and Asynchronous transmission?** *[CAAB Assistant Maintenance Engineer (AME) 2022 compact it 723 (ET: N/A)], [RAKUB Assistant Network System Engineer 03.11.2023 compact it 550 (ET: BIBM)]*

Answer:

| Point | Asynchronous transmission | Synchronous transmission |
|---|---|---|
| Unit sent | One character or byte at a time | A continuous block or frame of many bytes |
| Framing | Each character carries a start bit and one or two stop bits | The block is framed by sync characters or a flag, no per-character bits |
| Clock | No common clock, the receiver resynchronises on each start bit | Sender and receiver share a common clock, or the clock is recovered from the data |
| Gap between units | Gaps are allowed and may be of any length | No gaps, the stream is continuous |
| Overhead | High, about 2–3 extra bits for every 5–8 data bits | Low, a few bytes for a whole block |
| Speed and efficiency | Slower, less efficient | Faster, much more efficient for bulk data |
| Cost | Cheap and simple | More complex hardware |
| Example | Keyboard input, RS-232 serial port | Ethernet frames, SONET/SDH, disk and memory transfers |

7. **Briefly mention the main रणनीति impairments in telecommunication channel. Considering these impairments explain which communication is better between analog and digital communication systems?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 674 (ET: N/A)]*

Answer:

   Main transmission impairments

   Attenuation
   - Loss of signal strength as the signal travels through the medium, because energy is absorbed by the medium and converted to heat. It is measured in decibels.
   - Remedy: amplifiers for analog, repeaters for digital.

   Distortion
   - Change in the shape of the signal. A composite signal has many frequency components and each travels at a slightly different speed, so they arrive with different delays and the received waveform no longer matches the sent one.
   - This spreads the pulses and causes intersymbol interference. Remedy: equalisation and limiting the bandwidth.

   Noise
   - Unwanted energy added to the signal. Types are thermal noise from random electron motion, induced noise from motors and appliances, crosstalk from a neighbouring wire, and impulse noise from lightning or power spikes.
   - Measured as signal-to-noise ratio (SNR). Remedy: shielding, twisting, better SNR and error-correcting codes.

   Which is better — digital

   - An amplifier boosts the analog signal and the accumulated noise together. After several hops the noise is amplified so many times that the signal becomes unusable, and the damage is permanent.
   - A digital repeater does not amplify; it decides whether the incoming voltage is a 0 or a 1 and generates a brand new clean pulse. So noise picked up on one hop is removed and does not accumulate.
   - Digital also allows error detection and correction with CRC and Hamming code, encryption, compression and multiplexing, none of which is easy in analog.
   - Conclusion: because of attenuation, distortion and noise, digital communication is better for long distance and for reliable data, which is why the whole telecom network has moved to digital.

8. **Describe the data communication system with necessary diagram.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 679 (ET: N/A)]*

Answer:

   A data communication system is an arrangement of hardware and software that exchanges data between two devices through a transmission medium. Its effectiveness is judged by four things — delivery to the correct destination, accuracy, timeliness, and low jitter.

```mermaid
flowchart LR
    SRC["Source<br/>(computer)"] --> TX["Transmitter<br/>(modem / NIC)"]
    TX --> CH["Transmission medium<br/>(cable / radio)"]
    CH --> RX["Receiver<br/>(modem / NIC)"]
    RX --> DST["Destination<br/>(computer)"]
```

   - Source — produces the data to be sent.
   - Transmitter — converts the data into a signal that suits the medium, for example a modem turning bits into an analog signal.
   - Transmission medium — the physical path, guided (twisted pair, coaxial, fibre) or unguided (radio, microwave, satellite).
   - Receiver — converts the received signal back into data.
   - Destination — takes the data and uses it.
   - The five components in the standard five-part answer are message, sender, receiver, medium and protocol; the block model above shows how they are connected in practice.

9. **Write down the Data Communication elements.** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*

Answer:

    - Message — the data or information being exchanged: text, number, image, audio or video.
    - Sender — the device that sends the message, such as a computer, phone or sensor.
    - Receiver — the device that receives the message, such as a computer, printer or television.
    - Transmission medium — the physical path between sender and receiver: twisted pair, coaxial cable, optical fibre, radio, microwave or satellite.
    - Protocol — the agreed rules that govern the exchange, covering syntax, semantics and timing.

10. **(ক) Data Communication System এর পাঁচটি প্রধান Component এর চিত্রসহকারে বর্ণনা দিন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*

Answer:

```mermaid
flowchart LR
    SND["Sender"] -- "Message" --> MED["Transmission medium"]
    MED -- "Message" --> RCV["Receiver"]
    PRO["Protocol — rules followed by both sides"] -.-> SND
    PRO -.-> RCV
```

    - Message — the information itself. It may be text, numbers, pictures, audio or video.
    - Sender — the device that creates the message and puts it on the medium.
    - Receiver — the device that takes the message off the medium and uses it.
    - Transmission medium — the physical channel between them. Guided media are twisted pair, coaxial cable and optical fibre; unguided media are radio wave, microwave and infrared.
    - Protocol — the common set of rules. It fixes the syntax (format of the data), the semantics (meaning of each field) and the timing (when and how fast to send). Two devices connected by a wire still cannot communicate if they do not follow the same protocol.

11. **(খ) Data Communication কত প্রকার? উদাহরণসহ সংক্ষিপ্ত বর্ণনা দিন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*

Answer:

    Data communication is classified in two ways.

    By direction of data flow — three types
    - Simplex — one direction only. Example: keyboard to CPU, radio broadcast.
    - Half duplex — both directions, one at a time. Example: walkie-talkie.
    - Full duplex — both directions at the same time. Example: telephone call.

    By the way bits are placed on the line — two types
    - Serial — one bit at a time on a single line. Cheap and good for long distance. Example: USB, Ethernet. Serial is further divided into synchronous and asynchronous.
    - Parallel — several bits at a time on parallel lines. Fast but costly and only for short distance. Example: the old parallel printer port, internal system bus.

12. **Define full duplex with an example.** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*

Answer:

    - Full duplex is a transmission mode in which both devices can send and receive data at the same time. The link carries traffic in both directions simultaneously.
    - It is achieved either by using two separate physical paths, one for each direction, or by splitting one path into two frequency bands.
    - The total capacity of the link is shared between the two directions.
    - Example: a telephone call — both people can speak and hear at the same moment. Another example is a modern switched Ethernet link, where the PC and the switch each use a separate pair of wires.

13. **Which communication mode use serial communication? (a) Duplex (b) Half Duplex (c) Simplex (d) All** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*

Answer:

    - (d) All
    - Serial communication means sending one bit at a time over a single line. It says nothing about direction.
    - Simplex, half duplex and full duplex are direction modes, and every one of them can be implemented serially — for example a simplex serial sensor feed, a half duplex RS-485 bus, and a full duplex RS-232 link with separate TX and RX lines.

14. **(c) Illustrate a communication model in simplified form.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1027-1028 (ET: N/A)]*

Answer:

```mermaid
flowchart LR
    A["Source"] --> B["Transmitter"]
    B --> C["Transmission system"]
    C --> D["Receiver"]
    D --> E["Destination"]
```

    - Source — generates the data to be transmitted, for example a computer or a telephone.
    - Transmitter — encodes and converts the data into a signal suitable for the medium, for example a modem converting a bit stream into an analog signal.
    - Transmission system — the medium and any intermediate equipment, from a single cable up to a complex network.
    - Receiver — converts the received signal back into a form the destination can handle, for example a modem converting the analog signal back to bits.
    - Destination — accepts the incoming data and uses it.
    - The simplified form is often written as: Source → Transmitter → Channel → Receiver → Destination, with noise acting on the channel.

15. **(a) Draw a general model of communication system. Discuss different modes of communications.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1141-1142 (ET: N/A)]*

Answer:

```mermaid
flowchart LR
    S["Source"] --> T["Transmitter<br/>(encoder / modulator)"]
    T --> C["Channel<br/>(medium)"]
    C --> R["Receiver<br/>(demodulator / decoder)"]
    R --> D["Destination"]
    N["Noise"] -.-> C
```

    Modes of communication

    By direction
    - Simplex — one direction only. Example: television broadcast.
    - Half duplex — both directions but alternately. Example: walkie-talkie.
    - Full duplex — both directions at once. Example: telephone.

    By how bits are placed on the line
    - Serial — one bit at a time; cheap, used for long distance.
    - Parallel — many bits at once; fast but short distance only.

    By synchronisation
    - Asynchronous — one character at a time with start and stop bits; simple but high overhead.
    - Synchronous — continuous blocks with a shared clock; efficient for bulk data.

    By number of receivers
    - Unicast — one to one. Multicast — one to a group. Broadcast — one to all.

16. **Write down the problem of asynchronous data transmission? How to solve this Problem using synchronous data transmission?** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1152 (ET: KUET)]*

Answer:

    Problems of asynchronous transmission
    - High overhead. Every character of 5–8 data bits must carry a start bit, one or two stop bits and often a parity bit. So 2–3 extra bits are spent on every character, which can waste 20–30 percent of the capacity.
    - Low speed and low efficiency, which makes it unsuitable for bulk data such as a file transfer.
    - Idle gaps of any length are allowed between characters, so the line stays under-used.
    - The receiver resynchronises on every start bit, so a small clock drift within a long character can still cause a framing error.
    - No error control beyond a single parity bit, which cannot detect an even number of errors.

    How synchronous transmission solves it
    - Data is sent as a continuous block or frame of many bytes instead of one character at a time, so start and stop bits per character disappear and the overhead drops to a few bytes for the whole block.
    - The sender and receiver share a common clock, or the receiver recovers the clock from the data stream using line coding such as Manchester encoding, so timing stays locked for the whole block.
    - There are no gaps between bytes; the line is used continuously, which raises throughput sharply.
    - The block carries a strong error check such as CRC covering the whole frame, which is far better than one parity bit per character.
    - The cost is more complex and more expensive hardware, so asynchronous is still used for slow, bursty inputs such as a keyboard.

17. **What is data communication? Define Simplex, half duplex and full duplex.** *[ICT Ministry Assistant Programmer 2017 compact it 1239 (ET: N/A)]*

Answer:

    Data communication
    - Data communication is the exchange of data between two devices through some form of transmission medium, such as a cable or radio link.
    - For it to work the devices must be part of a communication system made of hardware and software, and must follow a common protocol.
    - Its quality is judged by delivery to the right destination, accuracy, timeliness and low jitter.

    Simplex
    - Data flows in one direction only; one device sends and the other only receives. Example: keyboard to computer, radio broadcast.

    Half duplex
    - Both devices can send and receive, but only one at a time. The full capacity of the channel goes to whichever side is currently transmitting. Example: walkie-talkie.

    Full duplex
    - Both devices can send and receive at the same time, using either two separate paths or one path split by frequency. The capacity is shared between the two directions. Example: telephone call, switched Ethernet.

## Data Rate & Channel Capacity (Nyquist, Shannon) (16)

1. **Nyquist math: See in Data Communication & Networking Chapter** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 499 (ET: N/A)]*

Answer:

   Nyquist is used for a noiseless channel. Shannon is used for a noisy channel.

   Nyquist bit rate (noiseless)

   ```
   C = 2 × B × log2(L)

   C = maximum bit rate in bps
   B = bandwidth of the channel in Hz
   L = number of signal levels
   ```

   Nyquist sampling theorem

   ```
   fs ≥ 2 × f_max          sampling rate must be at least twice the highest frequency
   Ts = 1 / fs             sampling interval
   ```

   Shannon capacity (noisy)

   ```
   C = B × log2(1 + SNR)

   SNR     = signal power / noise power   (a plain ratio)
   SNR(dB) = 10 log10(SNR)
   ```

   Worked example
   - A noiseless channel of 4 kHz uses 4 signal levels.
   - C = 2 × 4000 × log2(4) = 2 × 4000 × 2 = 16,000 bps = 16 kbps.
   - If noise is present with SNR = 1023, then C = 4000 × log2(1024) = 4000 × 10 = 40,000 bps, and the usable rate is the smaller of the two limits.

2. **Suppose that a digitized TV picture is to be transmitted from a source that uses a matrix of 480 × 500 picture elements (pixels), where each pixel can take on one of 32 intensity values. Assume that 30 pictures are sent per second. (This digital source is roughly equivalent to broadcast TV standards that have been adopted). Find the source rate R (bps).** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 (ET: BIBM)]*

Answer:

   Given
   - Frame size = 480 × 500 pixels
   - Intensity values per pixel = 32
   - Frame rate = 30 pictures per second

   Step 1 — bits needed per pixel
   ```
   32 = 2^5   →   bits per pixel = log2(32) = 5 bits
   ```

   Step 2 — pixels in one picture
   ```
   480 × 500 = 240,000 pixels
   ```

   Step 3 — bits in one picture
   ```
   240,000 × 5 = 1,200,000 bits per picture
   ```

   Step 4 — source rate
   ```
   R = 1,200,000 × 30 = 36,000,000 bps
   ```

   R = 36,000,000 bps = 36 Mbps

3. **One of the drawbacks of a small packet size is that a large function of link bandwidth is consumed by overhead bytes. To this end, supposed that the packet consists of P bytes and 5 bytes of header. Consider sending a digitally encoded voice source directly. Suppose the source is encoded a constant rate of 128 kbps. Assume each packet is entirely filled before the source sends the packet into the network. The time required to fill a packet is the packetization delay. Determine the packetization delay for length L-1500 bytes (roughly corresponding to maximum-sized Ethernet packet).** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 (ET: BIBM)]*

Answer:

   Given
   - Payload to be filled, L = 1500 bytes
   - Source encoding rate = 128 kbps = 128,000 bits per second
   - Packetization delay is the time the source needs to produce enough bits to fill the payload. Only the payload counts, because the 5-byte header is added by the protocol and is not generated by the voice coder.

   Step 1 — payload in bits
   ```
   1500 bytes × 8 = 12,000 bits
   ```

   Step 2 — time to produce those bits
   ```
   packetization delay = payload bits / source rate
                       = 12,000 / 128,000
                       = 0.09375 second
   ```

   Packetization delay = 0.09375 s = 93.75 ms

   - Comment: 93.75 ms of delay before the packet even leaves the sender is far above the 150 ms one-way budget for acceptable voice quality, so real VoIP uses a small payload of 20–160 bytes instead. That is the trade-off in the question: a big packet wastes less on header but adds a lot of delay.
   - If the question is read as 1500 bytes total including the 5-byte header, the payload is 1495 bytes = 11,960 bits and the delay becomes 11,960 / 128,000 = 93.44 ms.

4. **(ক) Bandwidth এবং Through put এর মধ্যে পার্থক্য কী?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 628 (ET: N/A)]*

Answer:

| Point | Bandwidth | Throughput |
|---|---|---|
| Meaning | The maximum capacity of a link — how much it could carry | The actual amount of data successfully delivered per second |
| Nature | A theoretical, fixed property of the medium | A measured, changing value |
| Depends on | Medium, frequency range, hardware | Traffic load, congestion, errors, retransmission, protocol overhead |
| Relation | Always the upper limit | Always less than or equal to bandwidth |
| Unit | bps, Mbps, Gbps | bps, Mbps, Gbps |
| Example | A 100 Mbps Ethernet link | The same link delivering only 60 Mbps during busy hours |

   - Analogy: bandwidth is the number of lanes in a road; throughput is how many cars actually get through in an hour.
   - Goodput is a related term — it is throughput counting only useful application data, after removing headers and retransmissions.

5. **The power of signal is 10\text{mW} and the power of the noise is 1\mu\text{W}; What are the values of \text{SNR} and \text{SNR}_{\text{dB}}?** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 651 (ET: BUET)]*

Answer:

   Given
   ```
   Signal power, Ps = 10 mW = 10 × 10^-3 W
   Noise power,  Pn = 1 µW  = 1 × 10^-6 W
   ```

   Step 1 — SNR as a plain ratio
   ```
   SNR = Ps / Pn
       = (10 × 10^-3) / (1 × 10^-6)
       = 10 × 10^3
       = 10,000
   ```

   Step 2 — SNR in decibels
   ```
   SNR(dB) = 10 log10(SNR)
           = 10 log10(10,000)
           = 10 × 4
           = 40 dB
   ```

   SNR = 10,000 and SNR(dB) = 40 dB

   - Note: SNR is a ratio of two powers, so it has no unit. A high SNR means the signal is far above the noise, which is what we want.

6. **We need to send 265\text{ kbps} over a noiseless channel with a bandwidth of 20\text{kHz}. How many signal levels do we need?** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 652 (ET: BUET)]*

Answer:

   Given
   ```
   C = 265 kbps = 265,000 bps
   B = 20 kHz   = 20,000 Hz
   Channel is noiseless → use the Nyquist formula
   ```

   Step 1 — write the formula
   ```
   C = 2 × B × log2(L)
   ```

   Step 2 — put the numbers in
   ```
   265,000 = 2 × 20,000 × log2(L)
   265,000 = 40,000 × log2(L)
   log2(L) = 265,000 / 40,000 = 6.625
   ```

   Step 3 — solve for L
   ```
   L = 2^6.625 = 98.7 levels
   ```

   L ≈ 98.7, which is not a power of 2

   - Since the number of signal levels must be a power of 2, this exact rate cannot be achieved. We must either increase the levels or reduce the bit rate.
   - With L = 128: C = 2 × 20,000 × log2(128) = 40,000 × 7 = 280 kbps, which is more than needed.
   - With L = 64: C = 2 × 20,000 × log2(64) = 40,000 × 6 = 240 kbps, which is less than needed.
   - So we use 128 signal levels.

7. **A telephone line normally has a bandwidth of 3000\text{ Hz} (300\text{ to } 3300\text{ Hz}) assigned foe data communications. The signal-to-noise ratio is usually 3162. Calculate the capacity for this channel?** *[RPGCL Assistant Manager (ICT) 2022 compact it 656 (ET: BUET)]*

Answer:

   Given
   ```
   B   = 3000 Hz
   SNR = 3162
   The channel is noisy → use the Shannon capacity formula
   ```

   Step 1 — formula
   ```
   C = B × log2(1 + SNR)
   ```

   Step 2 — substitute
   ```
   C = 3000 × log2(1 + 3162)
     = 3000 × log2(3163)
   ```

   Step 3 — evaluate the logarithm
   ```
   log2(3163) = log10(3163) / log10(2)
              = 3.5001 / 0.3010
              = 11.627
   ```

   Step 4 — final value
   ```
   C = 3000 × 11.627 = 34,881 bps
   ```

   C ≈ 34,881 bps ≈ 34.86 kbps

   - This is why the old dial-up telephone modem stopped at about 33.6 kbps. It was not a hardware limit, it was the Shannon limit of the line.

8. **Consider that a signal is transmitted over a channel of bandwidth 200kHz and the total path loss in the channel is found to be 60dB. The noise power per hertz at the receiver is- 100 dBm. Determine the required transmit power to achieve data rate of 40kb/s.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*

Answer:

   Given
   ```
   B          = 200 kHz = 200,000 Hz
   Path loss  = 60 dB
   N0         = -100 dBm/Hz  (noise power per hertz)
   C          = 40 kbps = 40,000 bps
   ```

   Step 1 — find the SNR needed, from Shannon
   ```
   C = B log2(1 + SNR)
   40,000 = 200,000 × log2(1 + SNR)
   log2(1 + SNR) = 0.2
   1 + SNR = 2^0.2 = 1.1487
   SNR = 0.1487
   ```

   Step 2 — SNR in dB
   ```
   SNR(dB) = 10 log10(0.1487) = -8.28 dB
   ```

   Step 3 — total noise power at the receiver
   ```
   N(dBm) = N0 + 10 log10(B)
          = -100 + 10 log10(200,000)
          = -100 + 53.01
          = -46.99 dBm
   ```

   Step 4 — required received signal power
   ```
   S(dBm) = N(dBm) + SNR(dB)
          = -46.99 + (-8.28)
          = -55.27 dBm
   ```

   Step 5 — add back the path loss to get the transmit power
   ```
   Pt(dBm) = S(dBm) + path loss
           = -55.27 + 60
           = 4.73 dBm
   ```

   Step 6 — convert to milliwatts
   ```
   Pt = 10^(4.73/10) = 10^0.473 = 2.97 mW
   ```

   Required transmit power ≈ 4.73 dBm ≈ 2.97 mW (about 3 mW)

9. **(গ) নিম্নে উল্লিখিত ডাটা ট্রান্সফার রেট গুলিকে bit/sec এর পরিণত করুন 50Mb/S; 10KB/S; 20MB/S; 10Kb/S.** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*

Answer:

   Rule to remember: small b = bit, capital B = byte, and 1 byte = 8 bits. For data rates the prefixes are decimal, so K = 10^3 and M = 10^6.

   ```
   50 Mb/s = 50 × 10^6 bits/s
           = 50,000,000 bit/sec

   10 KB/s = 10 × 10^3 bytes/s × 8
           = 10,000 × 8
           = 80,000 bit/sec

   20 MB/s = 20 × 10^6 bytes/s × 8
           = 20,000,000 × 8
           = 160,000,000 bit/sec

   10 Kb/s = 10 × 10^3 bits/s
           = 10,000 bit/sec
   ```

| Given rate | In bit/sec |
|---|---|
| 50 Mb/s | 50,000,000 |
| 10 KB/s | 80,000 |
| 20 MB/s | 160,000,000 |
| 10 Kb/s | 10,000 |

10. **What is the channel capacity for a teleprinter channel with a 300 Hz bandwidth and a signal-to-noise ratio of 3 dB?** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 719 (ET: N/A)]*

Answer:

    Given
    ```
    B       = 300 Hz
    SNR(dB) = 3 dB
    ```

    Step 1 — convert SNR from dB to a plain ratio, because the Shannon formula needs the ratio
    ```
    SNR(dB) = 10 log10(SNR)
    3 = 10 log10(SNR)
    log10(SNR) = 0.3
    SNR = 10^0.3 = 1.995 ≈ 2
    ```

    Step 2 — apply Shannon
    ```
    C = B log2(1 + SNR)
      = 300 × log2(1 + 2)
      = 300 × log2(3)
      = 300 × 1.585
      = 475.5 bps
    ```

    C ≈ 475 bps

    - Common mistake to avoid: never put 3 straight into the formula. The 3 is in decibels and must be converted to the ratio 2 first.

11. **Using the Nyquist theorem, we can sample 12 million times/sec. Four–level signals provide 2 bits per sample, for a total data rate of 24 Mbps.** *[NESCO Assistant Manager (ICT) 2021 compact it 908 (ET: BUET)]*

Answer:

    This statement is correct. It is the standard Nyquist calculation for a 6 MHz channel, and it can be justified in three steps.

    Step 1 — sampling rate from the Nyquist theorem
    ```
    A noiseless channel of bandwidth H can be sampled at most 2H times per second.
    12,000,000 = 2 × H   →   H = 6 MHz
    So the channel bandwidth is 6 MHz and the maximum sampling rate is 12 M samples/sec.
    ```

    Step 2 — bits carried by each sample
    ```
    Number of signal levels, L = 4
    bits per sample = log2(L) = log2(4) = 2 bits
    ```

    Step 3 — total data rate
    ```
    C = 2 × H × log2(L)
      = 12,000,000 × 2
      = 24,000,000 bps
      = 24 Mbps
    ```

    - The point of the example: raising the number of levels raises the bit rate without needing more bandwidth. With 16 levels the same channel would give 12 M × 4 = 48 Mbps.
    - The catch is noise. More levels sit closer together, so a small amount of noise causes a wrong decision. Shannon's formula sets the real ceiling.

12. **In serial communication employing 8 data bits, a parity bit and 2 stop bits. What is the minimum band rate requested to sustain a transfer rate of 300 characters per second?** *[BAUST Assistant Programmer 2021 compact it 918 (ET: N/A)]*

Answer:

    Given
    ```
    Data bits   = 8
    Parity bit  = 1
    Stop bits   = 2
    Start bit   = 1     (always present in asynchronous serial)
    Transfer rate = 300 characters per second
    ```

    Step 1 — total bits sent for one character
    ```
    1 start + 8 data + 1 parity + 2 stop = 12 bits per character
    ```

    Step 2 — bits per second
    ```
    300 characters/sec × 12 bits = 3600 bits/sec
    ```

    Minimum baud rate = 3600 baud

    - Here baud and bps are the same number because asynchronous serial uses two signal levels, so one signal change carries exactly one bit.
    - If a question does not count the start bit, the frame is 11 bits and the answer becomes 3300 baud. In standard asynchronous serial the start bit is always present, so 3600 is the expected answer.

13. **Find signal bit per second bound rate 1000 and 16-QAM signal.** *[BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)]*

Answer:

    Given
    ```
    Baud rate (symbol rate) = 1000 baud
    Modulation = 16-QAM
    ```

    Step 1 — bits carried by one symbol
    ```
    16-QAM has 16 distinct symbols.
    bits per symbol = log2(16) = 4 bits
    ```

    Step 2 — bit rate
    ```
    Bit rate = baud rate × bits per symbol
             = 1000 × 4
             = 4000 bps
    ```

    Bit rate = 4000 bps = 4 kbps

    - General rule: bit rate = baud rate × log2(L). Baud rate counts signal changes per second; bit rate counts bits per second. They are equal only when L = 2.

14. **Channel capacity related math. (প্রশ্ন সংগ্রহ করা সম্ভব হয়নি)** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1038 (ET: BUET)]*

15. **a) Determine the Nyquist sampling rate and the Nyquist sampling interval for the signal $X(t) = \sin(2100\pi t)$** *[38th BCS 2018 compact it 1177 (ET: N/A)]*

Answer:

    Given
    ```
    X(t) = sin(2100 π t)
    ```

    Step 1 — find the frequency of the signal
    ```
    Standard form: X(t) = sin(2 π f t)
    Compare:       2 π f = 2100 π
                   f = 2100 / 2 = 1050 Hz
    ```

    Step 2 — Nyquist sampling rate
    ```
    fs = 2 × f_max
       = 2 × 1050
       = 2100 samples per second (2100 Hz)
    ```

    Step 3 — Nyquist sampling interval
    ```
    Ts = 1 / fs
       = 1 / 2100
       = 4.7619 × 10^-4 second
       = 476.19 µs ≈ 0.476 ms
    ```

    Nyquist sampling rate = 2100 Hz, Nyquist sampling interval ≈ 476.19 µs

    - If the signal is sampled slower than 2100 Hz, aliasing occurs and the original signal cannot be recovered from the samples.

16. **Consider a noiseless channel with a bandwidth of 3 KHz transmitting a signal with two signal levels. What is the maximum bit rate?** *[Multiple Ministry Assistant Programmer 2017 compact it 1232 (ET: N/A)]*

Answer:

    Given
    ```
    B = 3 kHz = 3000 Hz
    L = 2 signal levels
    Channel is noiseless → Nyquist formula
    ```

    Step 1 — formula
    ```
    C = 2 × B × log2(L)
    ```

    Step 2 — substitute
    ```
    C = 2 × 3000 × log2(2)
      = 2 × 3000 × 1
      = 6000 bps
    ```

    Maximum bit rate = 6000 bps = 6 kbps

    - With 4 signal levels the same channel would give 2 × 3000 × 2 = 12,000 bps, showing that doubling the levels adds one bit per signal element.

## Error Detection & Data Communication (CRC, Throughput) (15)

1. (a) CMY color model এর উপাদানগুলো লিখুন (CMY color model এর কাজ কী?)
   (b) CRC এর কাজ কী? (IIB CRC-16 এর ক্ষেত্র এবং প্রশ্নগুলো আলোচনা করুন)
   (c) Data communication এর ক্ষেত্রে bandwidth এবং throughput এর মধ্যে পার্থক্য লিখুন। *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

Answer:

   (a) CMY colour model
   - Components: Cyan, Magenta, Yellow — secondary colours of light, primary colours of pigment.
   - Subtractive model: white light falls on paper and ink absorbs part of it; what's left is reflected. Cyan absorbs red, magenta absorbs green, yellow absorbs blue.
   - Work: used for printing (printers, press work), since ink absorbs rather than emits light — unlike RGB (additive), used for screens.
   - In practice CMYK is used (K = Key/black), since mixing all 3 inks gives muddy brown, not pure black. Conversion: C=1−R, M=1−G, Y=1−B (R,G,B normalised 0-1).

   (b) Work of CRC
   - CRC (Cyclic Redundancy Check) is a data-link-layer error detection method checking whether a frame was damaged in transit.
   - Sender: treats data as a binary number, appends (L−1) zeros (L = divisor length), divides by an agreed generator polynomial via modulo-2 (XOR) division, sends the remainder as CRC. Receiver divides the whole frame by the same divisor — remainder 0 = accept, else reject.
   - Detects all single/double-bit errors, all odd-count errors, and all burst errors shorter than the CRC length — used in Ethernet, Wi-Fi, ZIP files, disk sectors.
   - CRC-16: 16-bit checksum (16 zeros appended). Common polynomials: CRC-16-IBM (Modbus, USB), CRC-16-CCITT (HDLC, X.25, Bluetooth). Catches every burst error up to 16 bits (~99.997% of longer ones) — used where frames are short and processing cost must stay low; Ethernet uses the stronger CRC-32 instead.

   (c) Bandwidth vs throughput

| Point | Bandwidth | Throughput |
|---|---|---|
| Meaning | Maximum capacity of the link | Data actually delivered per second |
| Nature | Theoretical and fixed | Measured and variable |
| Depends on | Medium, frequency range, hardware | Congestion, errors, retransmission, protocol overhead |
| Relation | The upper limit | Always less than or equal to bandwidth |
| Example | A 100 Mbps link | The same link delivering 60 Mbps in busy hours |

2. **Data communication mathematical problems.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1368 (ET: BUET)]*

3. **Question on data communication transmission and signal related math.** *[DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1441 (ET: BUET)]*

4. **10Mbps bandwidth, average packet length 1500 bytes what is maximum packet arrival rate support without causing congestion.** *[Bangladesh Satellite Company Limited Assistant Engineer (CSE) 23.08.2025 compact it 1430 (ET: BUET)]*

Answer:

   Given
   ```
   Bandwidth = 10 Mbps = 10,000,000 bits per second
   Average packet length = 1500 bytes
   ```

   Step 1 — packet length in bits
   ```
   1500 bytes × 8 = 12,000 bits per packet
   ```

   Step 2 — maximum packets the link can carry per second
   ```
   packet arrival rate = bandwidth / bits per packet
                       = 10,000,000 / 12,000
                       = 833.33 packets per second
   ```

   Maximum arrival rate ≈ 833 packets per second

   - The link stays stable only while the arrival rate is below the service rate. At exactly 833.33 packets/s the utilisation is 100 percent, the queue grows without bound and congestion begins, so the practical design limit is kept well below this — typically 70–80 percent, about 580–660 packets per second.

5. **What is Total Latency for a 3-kbyte message (an e-mail) if the bandwidth of the network is 1Gbps? Assume that the distance between the sender and the receiver is 300\text{ km} and that light travels at 2 \times 10^8\text{ m/s}. Round Trip Time 50ms Queuing Time 5ms?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1320 (ET: DU)]*

Answer:

   Formula
   ```
   Total latency = propagation time + transmission time + queuing time + processing time
   ```

   Given
   ```
   Message size = 3 kbyte = 3000 bytes
   Bandwidth    = 1 Gbps = 10^9 bits per second
   Distance     = 300 km = 300,000 m
   Speed        = 2 × 10^8 m/s
   Queuing time = 5 ms
   Processing time is not given, so it is taken as negligible
   ```

   Step 1 — propagation time
   ```
   Tp = distance / speed
      = 300,000 / (2 × 10^8)
      = 1.5 × 10^-3 s
      = 1.5 ms
   ```

   Step 2 — transmission time
   ```
   Tt = message bits / bandwidth
      = (3000 × 8) / 10^9
      = 24,000 / 10^9
      = 24 × 10^-6 s
      = 0.024 ms
   ```

   Step 3 — add everything
   ```
   Total latency = 1.5 + 0.024 + 5
                 = 6.524 ms
   ```

   Total latency = 6.524 ms

   - The transmission time is tiny compared with the propagation and queuing time. This is typical of a high-bandwidth link: the delay comes from distance and queues, not from the size of the message.
   - Reading with the round trip time: if the 50 ms RTT is meant to replace the one-way propagation term — for example when a handshake must complete before the message is sent — then total latency = 50 + 0.024 + 5 = 55.024 ms. State which reading you use, because the question supplies both the distance and the RTT. <!-- verify -->

6. **Differentiate the following terms in tabular form:** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 300 (ET: BIBM)]*
   * **A. CSMA/CD and CSMA/CA.**
   * **B. Optical Communication and Satellite Communication.**
   * **C. Parity bit check, CRC and Checksum.**

Answer:

   A. CSMA/CD vs CSMA/CA

| Point | CSMA/CD | CSMA/CA |
|---|---|---|
| Full form | Carrier Sense Multiple Access with Collision Detection | Carrier Sense Multiple Access with Collision Avoidance |
| Approach | Detects a collision after it happens | Tries to prevent the collision from happening |
| Used in | Wired Ethernet (IEEE 802.3) | Wireless LAN (IEEE 802.11) |
| Why it fits | A wired NIC can listen while transmitting | A radio cannot hear a weak collision under its own strong signal |
| On collision | Stop, send a jam signal, wait a random backoff, retry | Collisions are avoided in advance using DIFS, random backoff and RTS/CTS |
| Acknowledgement | Not needed | Explicit ACK needed for every frame |
| Efficiency | Better, since the channel is freed quickly after a collision | Lower, because of the waiting and control frames |

   B. Optical communication vs Satellite communication

| Point | Optical communication | Satellite communication |
|---|---|---|
| Medium | Light through a glass fibre — guided | Microwave through free space — unguided |
| Bandwidth | Extremely high, terabits per second | Lower, limited transponder bandwidth |
| Propagation delay | Very low, about 5 µs per km | Very high, about 250–280 ms one way for GEO |
| Coverage | Point to point along the cable route | Very wide, covers oceans, deserts and remote areas |
| Interference and security | Immune to EMI, hard to tap | Affected by rain fade and solar noise, signal is broadcast so easier to intercept |
| Installation | Costly trenching, hard over sea and hills | No ground path needed, but the launch cost is very high |
| Error rate | Very low | Higher |
| Typical use | Backbone links, submarine cables, FTTH | Broadcasting, remote area links, GPS, disaster communication |

   C. Parity bit check vs CRC vs Checksum

| Point | Parity bit check | Checksum | CRC |
|---|---|---|---|
| Extra bits | 1 bit per data unit | One block, usually 16 bits | L − 1 bits, typically 16 or 32 |
| Method | Make the count of 1s even or odd | Add all blocks, wrap the carry, take the 1's complement | Modulo-2 binary division, send the remainder |
| Layer | Character-level serial links | Transport layer — TCP, UDP, IP | Data link layer — Ethernet, Wi-Fi |
| Detects | Odd number of errors only | Most errors, but cancelling errors slip through | All single, double and odd errors, and all bursts shorter than the CRC |
| Burst error | Poor | Moderate | Excellent |
| Cost | Cheapest | Cheap, software friendly | Higher, but done in hardware |
| Correction | No | No | No |

7. **Two math from data communication.** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 405 (ET: N/A)]*

8. **(গ) Data communication-এর সাপেক্ষে bandwidth এবং troughput এর সংজ্ঞা লিখুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

Answer:

   Bandwidth
   - Bandwidth is the maximum amount of data a link can carry per unit of time. It is the capacity of the channel.
   - In analog terms it is the range of frequencies the channel passes, measured in hertz. In digital terms it is the maximum bit rate, measured in bits per second.
   - It is fixed by the medium and the hardware, so it does not change with traffic.

   Throughput
   - Throughput is the amount of data that actually reaches the destination successfully per unit of time, measured in bits per second.
   - It is a measured value and it changes moment to moment with congestion, errors, retransmission and protocol overhead.
   - Throughput is always less than or equal to bandwidth.

   - Example: a link is sold as 100 Mbps (bandwidth) but a file download shows 60 Mbps (throughput). The remaining 40 Mbps is lost to headers, retransmission and sharing with other users.

9. **CRC is a redundancy error technique used to determine the error. Suppose the original data is 11100 and divisor is 1001.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 493 (ET: N/A)]*

Answer:

   Given
   ```
   Data    = 11100
   Divisor = 1001   (L = 4 bits)
   ```

   Step 1 — append (L − 1) = 3 zeros to the data
   ```
   Extended data = 11100 000
   ```

   Step 2 — divide 11100000 by 1001 using XOR (modulo-2) division
   ```
           1 1 1 1 1
        ┌──────────────
   1001 │ 1 1 1 0 0 0 0 0
          1 0 0 1
          ───────
          0 1 1 1 0
            1 0 0 1
            ───────
            0 1 1 1 0
              1 0 0 1
              ───────
              0 1 1 1 0
                1 0 0 1
                ───────
                0 1 1 1 0
                  1 0 0 1
                  ───────
                  0 1 1 1        ← remainder (last 3 bits) = 111
   ```

   Step 3 — the remainder is the CRC
   ```
   CRC = 111
   ```

   Step 4 — frame to transmit
   ```
   Transmitted frame = data + CRC = 11100 + 111 = 11100111
   ```

   Step 5 — check at the receiver
   ```
   Divide 11100111 by 1001:

   1110 ⊕ 1001 = 0111   → bring 0 → 1110
   1110 ⊕ 1001 = 0111   → bring 1 → 1111
   1111 ⊕ 1001 = 0110   → bring 1 → 1101
   1101 ⊕ 1001 = 0100   → bring 1 → 1001
   1001 ⊕ 1001 = 0000

   Remainder = 000 → no error, frame accepted
   ```

   CRC = 111 and the transmitted message is 11100111

10. **A telephone line normally has a bandwidth of 3000 Hz (300 to 3300 Hz) assigned for data communication. The SNR is usually 3162. What will be the capacity for this channel?** *[Combined Bank Assistant Programmer 09.06.2023 compact it 497 (ET: N/A)]*

Answer:

    Given
    ```
    B   = 3000 Hz
    SNR = 3162
    The channel is noisy → Shannon capacity formula
    ```

    Step 1 — formula
    ```
    C = B log2(1 + SNR)
    ```

    Step 2 — substitute
    ```
    C = 3000 × log2(1 + 3162)
      = 3000 × log2(3163)
    ```

    Step 3 — evaluate
    ```
    log2(3163) = log10(3163) / log10(2) = 3.5001 / 0.3010 = 11.627
    C = 3000 × 11.627 = 34,881 bps
    ```

    C ≈ 34,881 bps ≈ 34.86 kbps

    - This is the theoretical maximum for the line. No modulation scheme can beat it, which is why telephone modems stopped near 33.6 kbps.

11. **Which technique is used for binary division check in network?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*

Answer:

    - CRC — Cyclic Redundancy Check.
    - It is the only common error-detection method based on binary division. The data is treated as a binary number, divided by an agreed generator polynomial using modulo-2 (XOR) division, and the remainder is sent as the CRC.
    - At the receiver the whole frame is divided again by the same divisor. Remainder 0 means the frame is clean; any other remainder means it is corrupted.
    - Checksum uses addition and parity uses counting, so neither of them is a division method.

12. **Explain parity method for error detection. Write down the bit strings of “Delta” using ASCII.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 (ET: BIBM)]*

Answer:

    Parity method
    - One extra bit, called the parity bit, is added to every data unit so that the total number of 1s follows a fixed rule.
    - Even parity — the parity bit is chosen so that the total number of 1s becomes even. Odd parity — it is chosen so that the total becomes odd.
    - The receiver counts the 1s in what arrived. If the count breaks the rule, an error is detected and the unit is rejected.
    - It detects any odd number of errors (1, 3, 5 …) but cannot detect an even number of errors, because two flipped bits cancel each other in the count. It can detect but not correct.
    - Two-dimensional parity (LRC) improves this by adding a parity bit for each column of a block as well.

    Bit strings of "Delta" in 7-bit ASCII, with an even parity bit added in front

```
Char  Decimal   7-bit ASCII   Number of 1s   Even parity bit   Transmitted 8 bits
 D       68      1000100            2               0              0 1000100
 e      101      1100101            4               0              0 1100101
 l      108      1101100            4               0              0 1101100
 t      116      1110100            4               0              0 1110100
 a       97      1100001            3               1              1 1100001
```

    Full bit stream for "Delta" with even parity:
```
01000100 01100101 01101100 01110100 11100001
```

    - Without the parity bit the plain 7-bit ASCII strings are 1000100, 1100101, 1101100, 1110100 and 1100001.

13. **An end system sends 50 packets per second using the User Datagram Protocol (UDP) over a full duplex 100 Mbps ethernet LAN connection. Each packet consists 1500B of ethernet frame payload data. What is the throughput, when measured at the UDP layer?** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 718 (ET: N/A)]*

Answer:

    Given
    ```
    Packet rate = 50 packets per second
    Ethernet frame payload = 1500 bytes per packet
    ```

    Step 1 — peel off the headers inside the Ethernet payload
    ```
    Ethernet payload            = 1500 bytes   (this is the IP datagram)
    IP header                   =   20 bytes
    UDP datagram                = 1500 − 20    = 1480 bytes
    UDP header                  =    8 bytes
    UDP payload (application)   = 1480 − 8     = 1472 bytes
    ```

    Step 2 — bits of useful data per packet
    ```
    1472 × 8 = 11,776 bits
    ```

    Step 3 — throughput
    ```
    Throughput = 50 × 11,776
               = 588,800 bits per second
               = 588.8 kbps ≈ 0.5888 Mbps
    ```

    Throughput at the UDP layer ≈ 588.8 kbps

    - The 100 Mbps link is barely used; the application is only sending about 0.59 Mbps.
    - If the question counts the whole UDP datagram including its 8-byte header, the figure becomes 50 × 1480 × 8 = 592,000 bps = 592 kbps. The usual convention is to count only the payload delivered to the application, so 588.8 kbps is the expected answer.

14. **The message 11001001 is to be transmitted using the CRC polynomial x^3+1 to protect it from the errors. Now find out the message that should be transmitted.** *[BAUST Assistant Programmer 2021 compact it 917-918 (ET: N/A)]*

Answer:

    Step 1 — turn the polynomial into a binary divisor
    ```
    x^3 + 1  =  1·x^3 + 0·x^2 + 0·x^1 + 1
    Divisor  =  1 0 0 1    (L = 4 bits)
    ```

    Step 2 — append (L − 1) = 3 zeros to the message
    ```
    Message        = 11001001
    Extended data  = 11001001 000
    ```

    Step 3 — modulo-2 (XOR) division of 11001001000 by 1001
    ```
    1100 ⊕ 1001 = 0101   → bring 1 → 1011
    1011 ⊕ 1001 = 0010   → bring 0 → 0100
    0100 (MSB 0, no XOR) → bring 0 → 1000
    1000 ⊕ 1001 = 0001   → bring 1 → 0011
    0011 (MSB 0, no XOR) → bring 0 → 0110
    0110 (MSB 0, no XOR) → bring 0 → 1100
    1100 ⊕ 1001 = 0101   → bring 0 → 1010
    1010 ⊕ 1001 = 0011

    Remainder (last 3 bits) = 011
    ```

    Step 4 — CRC and transmitted message
    ```
    CRC = 011
    Transmitted message = 11001001 + 011 = 11001001011
    ```

    Step 5 — verification at the receiver
    ```
    Dividing 11001001011 by 1001 leaves remainder 000, so the frame is accepted.
    ```

    The message that should be transmitted is 11001001011

15. **Networking Related Math: (just figure is given)** *[BUET Msc 03.10.2026 compact it 1465 (ET: BUET)]*

## Network Topologies (15)

1. **What is Star vs Mesh Topology?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1449 (ET: N/A)]*

Answer:

   Star topology — every device is connected by its own cable to a central device, usually a switch. All traffic passes through that centre.

   Mesh topology — every device has a direct dedicated link to every other device, so traffic never passes through a third node.

| Point | Star | Mesh |
|---|---|---|
| Links for n devices | n | n(n − 1) / 2 |
| Ports per device | 1 | n − 1 |
| Central device | Needed (hub or switch) | Not needed |
| Single point of failure | Yes — the central device | No |
| Cabling cost | Low | Very high |
| Fault isolation | Easy, a bad cable affects one node | Easy, many alternative paths |
| Expansion | Very easy, just add a cable | Hard, every new node needs a link to all others |
| Typical use | Almost all LANs today | Backbone links, WAN cores, wireless mesh |

   - Example: an office LAN with PCs connected to a switch is star. Router-to-router links in an ISP backbone are mesh.

2. **(b) Define network topology and classify it.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1446 (ET: N/A)]*

Answer:

   Definition
   - Network topology is the arrangement of the devices and the links in a network — how the nodes are connected to each other.
   - Physical topology is the actual cable layout. Logical topology is the path the data actually follows, which can be different. A modern Ethernet LAN is physically a star but logically a bus.

   Classification

```mermaid
flowchart TD
    T["Network topology"] --> P["Physical"]
    T --> L["Logical"]
    P --> B["Bus"]
    P --> R["Ring"]
    P --> S["Star"]
    P --> M["Mesh"]
    P --> TR["Tree"]
    P --> H["Hybrid"]
```

   - Bus — all devices tap into one common backbone cable.
   - Ring — each device connects to exactly two neighbours, forming a closed loop.
   - Star — every device connects to one central hub or switch.
   - Mesh — every device has a dedicated link to every other device.
   - Tree — several star segments joined to a common backbone, in a hierarchy.
   - Hybrid — a mixture of two or more of the above, which is what most real networks are.

3. **Write 4 topology name?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*

Answer:

   - Bus topology
   - Ring topology
   - Star topology
   - Mesh topology
   - Tree and hybrid topology are also counted when more than four are asked.

4. **What is Network Topology? Distinguish between Bus, Ring, Tree and Star topology. Discuss how the Bus topology works.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 530 (ET: MIST)]*

Answer:

   Network topology
   - The physical or logical arrangement of nodes and links in a network — that is, how the computers are connected to one another.

   Difference

| Point | Bus | Ring | Tree | Star |
|---|---|---|---|---|
| Layout | One backbone cable, all nodes tap in | Closed loop, each node joins two neighbours | Hierarchy of star segments on a backbone | All nodes joined to one central device |
| Cable needed | Least | One link per node | Medium | One link per node plus a central device |
| Central device | None | None | Root switch and secondary switches | Hub or switch |
| Failure of one node | Does not stop the network | Breaks the ring in a single ring | Affects only that branch | Affects only that node |
| Failure of main cable | Whole network stops | Whole ring stops | The branch below stops | Whole network stops if the switch fails |
| Fault finding | Very difficult | Difficult | Easy per branch | Very easy |
| Expansion | Limited by backbone length | Must break the ring to add a node | Very easy, add another branch | Very easy |
| Data flow | Broadcast on the shared line | Token passes node to node | Down the hierarchy | Through the central device |

   How bus topology works
   - All nodes attach to a single backbone cable via a drop line and tap; both ends carry a terminator to absorb the signal (stop reflection).
   - A transmitted signal travels both directions along the backbone and reaches every node; each node checks the destination MAC and only the match keeps the frame.
   - Since the cable is shared, simultaneous transmissions collide, so bus Ethernet uses CSMA/CD (listen before sending; on collision, stop, random backoff, retry). Only one node transmits at a time, so bandwidth is shared and performance drops as nodes are added — why bus topology is obsolete today.

5. **What is Personal Area Network? What is needed component and explain?** *[Mongla Port Authority Assistant Programmer 2023 compact it 572 (ET: N/A)]*

Answer:

   Personal Area Network (PAN)
   - A very small network built around one person, covering about 10 metres, that connects the devices a single user carries or keeps on a desk.
   - It may be wired (USB, FireWire) or wireless — WPAN using Bluetooth, Zigbee, NFC or infrared.
   - Example: a phone connected to a smartwatch, a wireless headset and a car audio system at the same time.

   Components needed
   - End devices — the phone, laptop, smartwatch, headset, printer or sensor that will take part.
   - Wireless adapter or transceiver in each device — the Bluetooth, Zigbee, NFC or infrared radio chip that sends and receives.
   - A master or coordinator device — usually the phone or laptop. In Bluetooth the master plus up to seven active slaves form a piconet.
   - Communication protocol — Bluetooth (IEEE 802.15.1), Zigbee (802.15.4), NFC or IrDA, which defines pairing, addressing and data format.
   - Cables or connectors when the PAN is wired, such as USB.
   - Security mechanism — pairing with a PIN, authentication and encryption, since the signal is in the open air.
   - Optionally a gateway, when the PAN must reach the internet through a phone or router.

6. **What is Topology in data communication? What are differences between Bus, Ring, Tree and Star topology? Purpose of IEEE 802.11 committee.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 512 (ET: MIST)]*

Answer:

   Topology
   - Topology is the way the devices and links in a network are arranged — the geometric layout of the nodes and the cables joining them.

   Difference

| Point | Bus | Ring | Tree | Star |
|---|---|---|---|---|
| Structure | Single backbone cable | Closed loop | Hierarchical branches on a backbone | Central hub or switch |
| Cable cost | Lowest | Low | Medium | Medium |
| Node failure impact | Network keeps running | Single ring breaks | Only that branch | Only that node |
| Backbone or centre failure | Whole network down | Whole ring down | Branch below is cut off | Whole network down |
| Access method | CSMA/CD | Token passing | Depends on the segment | Switched, no contention |
| Troubleshooting | Hardest | Hard | Moderate | Easiest |
| Scalability | Poor | Poor | Very good | Good |
| Used today | Obsolete | Rare, used in FDDI and some MANs | Enterprise and campus networks | Standard for every LAN |

   Purpose of the IEEE 802.11 committee
   - It is the IEEE working group that writes the standards for Wireless LAN.
   - It defines the physical layer and the MAC sublayer for wireless networking — the frequency bands, modulation, frame format and the CSMA/CA access method.
   - It makes equipment from different vendors interoperable, which is what the Wi-Fi brand certifies.
   - It has produced the family 802.11a, b, g, n (Wi-Fi 4), ac (Wi-Fi 5), ax (Wi-Fi 6) and be (Wi-Fi 7), and the security amendment 802.11i that gave WPA2.

7. **(খ) একটি নেটওয়ার্কে n সংখ্যক ডিভাইসের জন্যে Bus, Mesh এবং Star টপোলজিতে তারের লিংকগুলোর সংখ্যা কত?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 628 (ET: N/A)]*

Answer:

| Topology | Number of links for n devices | Ports needed per device |
|---|---|---|
| Bus | n drop lines on 1 backbone cable | 1 |
| Star | n | 1 |
| Mesh | n(n − 1) / 2 | n − 1 |

   Reasoning
   ```
   Bus   : one common backbone; each device taps in with one drop line → n drop lines.
   Star  : each device has one cable to the central switch → n links.
   Mesh  : each device links to the other (n − 1) devices → n(n − 1) links counted twice,
           because a link is shared by two devices → n(n − 1) / 2 links.
   ```

   Example with n = 5
   ```
   Bus   : 1 backbone + 5 drop lines
   Star  : 5 links
   Mesh  : 5 × 4 / 2 = 10 links, and each device needs 4 ports
   ```

   - This is why mesh is used only where reliability matters more than cost: the link count grows with the square of n.

8. **What is network topology? Write the name all different topology used in computer networking with example, diagram and their activities.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 673 (ET: N/A)]*

Answer:

   Network topology is the arrangement of nodes and links in a network — how the devices are physically or logically connected.

```
 BUS                           RING
 ---+----+----+----+---         A --- B
    |    |    |    |            |     |
    A    B    C    D            D --- C

 STAR                          MESH
      A                          A-----B
      |                          |\   /|
 B -- SW -- C                    | \ / |
      |                          | / \ |
      D                          D-----C

 TREE
        Root switch
        /         \
   Switch1      Switch2
    /   \        /   \
   A     B      C     D
```

   - Bus — one backbone cable with terminators at both ends. The signal reaches every node and only the addressed node keeps it. Uses CSMA/CD. Example: old 10Base2 Ethernet.
   - Ring — a closed loop; data moves node to node in one direction and a token decides who may send. Example: Token Ring, FDDI.
   - Star — every node has its own cable to a central switch, which forwards each frame only to the destination port. Example: every modern office LAN.
   - Mesh — every node has a dedicated link to every other node, so there are many alternative paths. Example: ISP backbone routers, wireless mesh.
   - Tree — star segments connected in a hierarchy to a common backbone, with a root switch at the top. Example: a campus network with a core switch and floor switches.
   - Hybrid — a mixture, for example a star-bus or star-ring. Example: a large enterprise network.

9. **Write down the types of topology.** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*

Answer:

    Physical topology types
    - Bus topology
    - Ring topology
    - Star topology
    - Mesh topology — full mesh or partial mesh
    - Tree (hierarchical) topology
    - Hybrid topology

    - Topology is also divided into physical topology (the actual cable layout) and logical topology (the path the data follows). Modern Ethernet is physically a star but logically a bus.

10. **Write down the Disadvantages of Bus topology.** *[DMLC Assistant Teacher (ICT) 2021 compact it 825 (ET: N/A)]*

Answer:

    - Single point of failure — if the backbone cable breaks anywhere, the entire network goes down.
    - Fault finding is very difficult, because a break or a bad terminator anywhere affects everyone and there is no central device to test from.
    - Only one node can transmit at a time. The bandwidth is shared, so performance falls sharply as more nodes are added.
    - Collisions are frequent, so CSMA/CD and random backoff are needed, which wastes more capacity under load.
    - Limited cable length and limited number of nodes, because the signal weakens along the backbone.
    - Both ends must have a terminator. A missing terminator causes signal reflection and the network stops working.
    - No security — every frame passes every node, so any node can listen to all traffic.
    - Adding or removing a node disturbs the whole segment, and heavy traffic makes the problem worse.

11. **(b) Define network topologies with features.** *[National University Assistant Programmer 2020 compact it 977 (ET: DU)]*

Answer:

    Network topology is the physical or logical arrangement of the nodes and links in a network.

    Bus
    - One shared backbone cable with terminators at both ends. Cheapest and easiest to lay, but a cable break kills the network and troubleshooting is hard.

    Ring
    - A closed loop where each node connects to two neighbours and data travels in one direction, controlled by a token. Equal access for all nodes and no collision, but one break stops the ring unless a dual ring is used.

    Star
    - Every node has its own cable to a central switch. Easy to install, easy to expand, and a fault affects only one node. The switch is the single point of failure.

    Mesh
    - Every node is linked to every other node, giving n(n − 1)/2 links. Highly reliable with many alternative paths and no traffic congestion, but very expensive in cable and ports.

    Tree
    - Star groups arranged in a hierarchy on a common backbone. Scales well and suits large campuses, but the whole branch fails if the parent node fails.

    Hybrid
    - A combination of two or more topologies. Flexible and reliable, but complex to design and costly.

12. **(d) List some various types of Topologies. What are the factors to choose a topology?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1030 (ET: N/A)]*

Answer:

    Types of topology
    - Bus, Ring, Star, Mesh, Tree and Hybrid.

    Factors to consider when choosing a topology
    - Cost — cable length, number of ports and the price of central devices. Mesh is the most expensive, bus the cheapest.
    - Reliability and fault tolerance — how much damage one failed link or node causes, and whether alternative paths exist.
    - Scalability — how easy it is to add new nodes later without disturbing the existing network.
    - Size and geography of the area — one room, one floor, a whole campus or several cities.
    - Number of nodes and expected traffic load, because a shared medium collapses under heavy traffic.
    - Required bandwidth and performance, including whether dedicated bandwidth per node is needed.
    - Ease of installation and maintenance, and how quickly a fault can be located.
    - Security — whether every node should be able to hear all traffic.
    - Cabling and hardware available, and the type of medium to be used.
    - Future expansion plan and budget for it.

13. **(খ) Bus and Ring টপোলজির মধ্যে কোনটি ভালো এবং কেন?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1067 (ET: N/A)]*

Answer:

    Ring topology is generally better than bus topology.

    Reasons
    - No collision. In a ring only the node holding the token may transmit, so there is no contention. In a bus, collisions rise with load and CSMA/CD wastes capacity.
    - Predictable and fair access. Every node gets a turn, so the delay has an upper bound. In a bus a busy node can dominate the line.
    - Better performance under heavy load. Bus performance collapses as traffic grows; ring throughput stays steady.
    - The signal is regenerated at each node, so a ring can cover a longer distance than a bus, where the signal only weakens.
    - Fault tolerance can be added with a dual ring, as in FDDI, which heals itself when one link breaks. A bus cannot do this.

    Where bus is better
    - Cheaper, needs the least cable, and is simpler to install for a very small network.

    Limitation of the ring
    - In a single ring, one broken link or one failed node stops the whole ring, and adding a node needs the ring to be opened.

    - In practice both are obsolete. Modern networks use star, because a switch gives collision-free full-duplex links plus the easy fault isolation that neither bus nor ring offers.

14. **Draw Different type of Network topologies and mention their features.** *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 compact it 1166 (ET: N/A)]*

Answer:

```
 BUS                              RING
 ===+=====+=====+=====+===         A ---> B
    |     |     |     |            ^      |
    A     B     C     D            |      v
 (terminator at both ends)         D <--- C

 STAR                             MESH
        A                           A-------B
        |                           |\     /|
   B -- SWITCH -- C                 |  \ /  |
        |                           |  / \  |
        D                           D-------C

 TREE                             HYBRID
        Root switch                    Star + Bus
        /        \                  ===+=======+===
   Switch1     Switch2                 |       |
    /   \       /   \                 SW1     SW2
   A     B     C     D                / \     / \
                                     A   B   C   D
```

    Features

| Topology | Main feature | Strength | Weakness |
|---|---|---|---|
| Bus | One shared backbone, terminators at both ends | Cheapest, least cable | Cable break stops everything, hard to troubleshoot |
| Ring | Closed loop, token passing | No collision, fair and predictable access | One break stops the ring, hard to add nodes |
| Star | All nodes joined to a central switch | Easy to install and expand, fault affects one node | Central switch is a single point of failure |
| Mesh | Dedicated link between every pair, n(n−1)/2 links | Most reliable, no congestion, private links | Very expensive cabling and ports |
| Tree | Hierarchy of star segments on a backbone | Scales well for large campuses | Whole branch fails if the parent fails |
| Hybrid | Mixture of two or more topologies | Flexible, reliable, fits real buildings | Complex design and higher cost |


15. **What is network topology? Define and describe different types of network topology.** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: Network topology is the schematic layout and arrangement of network nodes and connecting communication links in a computer network.

    - Types of Network Topologies:
      - Star Topology: All nodes are individually connected to a central hub or switch. If a cable fails, only that single node is disconnected. Easy to troubleshoot, but if the central switch fails, the entire network goes down.
      - Bus Topology: All devices share a single common transmission backbone cable terminated at both ends. Simple and cost-effective for small networks, but cable break stops all communication and collisions increase with nodes.
      - Ring Topology: Each device is connected to exactly two neighboring devices, forming a circular unidirectional/bidirectional loop (Token Ring). Predictable performance without collisions, but a single link failure can break the whole ring.
      - Mesh Topology: Every device connects via dedicated point-to-point links to other devices (Full mesh: `n*(n-1)/2` links; Partial mesh). Offers highest redundancy, fault tolerance, and security, but requires expensive cabling.
      - Tree (Hierarchical) Topology: Combines multiple star topologies connected to a central bus backbone in a parent-child hierarchy. Scalable and easy to manage hierarchically.
      - Hybrid Topology: Combination of two or more distinct topologies (e.g., Star-Bus or Star-Ring) used in enterprise networks.

## IPv6 Addressing (15)

1. 4B:30:10:21:2A:1B, 4C:20:1B:2E:08:E7 Identify which of the given IPv6 addresses represent Unicast and Multicast communication, and determine whether any of them represents a Broadcast address. Explain your answer based on the IPv6 addressing rules. [BSCCPL AME 21-08-2026 (BUET)]

Answer:

   First note on the given values
   - Each value has 6 groups of two hex digits, which is 48 bits. That is the MAC address format, not IPv6. A real IPv6 address is 128 bits written as 8 groups of four hex digits separated by colons.
   - Reading them as the leading part of an IPv6 address, the rule is decided by the first bits, so the answer can still be given.

   IPv6 addressing rule used
   ```
   Multicast  : first 8 bits are all 1  →  FF00::/8   (address starts with FF)
   Global unicast : first 3 bits are 001 →  2000::/3  (starts with 2 or 3)
   Link-local unicast : FE80::/10
   Broadcast  : does not exist in IPv6
   ```

   Applying the rule
   - 4B:30:10:21:2A:1B — starts with 4B, not FF, so it is not multicast. It falls in the unicast part of the address space.
   - 4C:20:1B:2E:08:E7 — starts with 4C, not FF, so it is also not multicast and is likewise unicast.
   - Neither is a broadcast address, because IPv6 has removed broadcast completely.

   Why IPv6 has no broadcast
   - Broadcast in IPv4 forces every host on the link to process the frame even when it is not interested, which wastes CPU and bandwidth and makes smurf-type attacks easy.
   - IPv6 replaces it with multicast, where only the members of the group receive the packet. The well known groups are FF02::1 for all nodes on the link and FF02::2 for all routers on the link.
   - It also adds anycast, where the packet goes to the nearest one of several nodes sharing the address.

   Conclusion: both given addresses are unicast, neither is multicast, and neither is broadcast because IPv6 has no broadcast address. <!-- verify -->

2. A host is connected to an IPv6 network and needs to configure its own IPv6 address automatically using Stateless Address Autoconfiguration (SLAAC). Arrange the steps in the correct order and explain the purpose of each step. [BSCCPL AME 21-08-2026 (BUET)]

Answer:

   Correct order of SLAAC

```mermaid
flowchart TD
    A["1. Build link-local address<br/>FE80::/64 + interface ID"] --> B["2. Duplicate Address Detection<br/>on the link-local address"]
    B --> C["3. Send Router Solicitation<br/>to FF02::2"]
    C --> D["4. Receive Router Advertisement<br/>carrying the /64 prefix"]
    D --> E["5. Build global address<br/>prefix + interface ID"]
    E --> F["6. Duplicate Address Detection<br/>on the global address"]
    F --> G["7. Address is usable<br/>default gateway = router link-local"]
```

   Purpose of each step
   - Step 1 — Link-local address generation. The host makes FE80:: plus a 64-bit interface identifier, taken either from the MAC address by the EUI-64 method or generated randomly for privacy. Every IPv6 interface needs a link-local address before it can talk to anything.
   - Step 2 — Duplicate Address Detection on the link-local address. The host sends a Neighbor Solicitation to the solicited-node multicast group for that address. If nobody answers, the address is unique and becomes usable. This prevents two hosts using the same address.
   - Step 3 — Router Solicitation. The host sends an RS message to FF02::2, the all-routers multicast group, to ask any router on the link to advertise itself immediately instead of waiting for the next periodic advertisement.
   - Step 4 — Router Advertisement. The router replies with an RA that carries the network prefix (normally a /64), the prefix lifetime, the MTU, and the A, M and O flags that say whether SLAAC and DHCPv6 should be used.
   - Step 5 — Global address formation. The host joins the /64 prefix from the RA to its own 64-bit interface identifier and gets a full 128-bit global unicast address. No server is involved, which is why it is called stateless.
   - Step 6 — Duplicate Address Detection on the new global address, for the same reason as step 2.
   - Step 7 — The address becomes valid and the host installs the router's link-local address as its default gateway. If the O flag was set, the host also asks a DHCPv6 server for the DNS server address, since basic SLAAC does not supply DNS information.

3. **(a) What are the differences between IPv4 and IPv6, and why is IPv6 considered more secure?** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*

Answer:

| Point | IPv4 | IPv6 |
|---|---|---|
| Address size | 32 bits, about 4.3 billion addresses | 128 bits, about 3.4 × 10^38 addresses |
| Notation | Dotted decimal, 192.168.1.1 | Hexadecimal with colons, 2001:db8::1 |
| Header | 20–60 bytes, variable, 13 fields | 40 bytes, fixed, 8 fields |
| Header checksum | Present | Removed, left to layer 2 and layer 4 |
| Fragmentation | Done by the sender and by routers | Done only by the sender |
| Configuration | Manual or DHCP | SLAAC, auto-configuration without a server |
| Broadcast | Yes | No — replaced by multicast and anycast |
| IPsec | Optional add-on | Designed in as part of the protocol suite |
| NAT | Needed because addresses are short | Not needed, every device can have a public address |
| QoS | Type of Service field | Traffic Class and Flow Label fields |

   Why IPv6 is considered more secure
   - IPsec support is built into the protocol design, so authentication (AH) and encryption (ESP) are a standard part of the stack rather than an optional bolt-on.
   - The huge address space makes address scanning impractical. A /64 subnet holds 2^64 addresses, so an attacker cannot sweep it the way a /24 IPv4 subnet is swept in seconds.
   - No broadcast address, so broadcast amplification attacks such as smurf are not possible.
   - Neighbor Discovery can be protected with SEND (Secure Neighbor Discovery) using cryptographically generated addresses, which blocks ARP-spoofing style attacks.
   - No NAT, so end-to-end integrity checks and IPsec work without being broken by address rewriting.
   - Caution to state: IPv6 is not automatically safe. IPsec is available but often not enabled, and the flat public addressing removes the accidental hiding that NAT gave. A firewall is still essential.

4. **How many bits in IPv4 and IPv6 address? Why NAT is not required in IPv6?** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 398 (ET: BUET)]*

Answer:

   Address size
   ```
   IPv4 = 32 bits  → 2^32  ≈ 4.3 × 10^9 addresses
   IPv6 = 128 bits → 2^128 ≈ 3.4 × 10^38 addresses
   ```

   Why NAT is not required in IPv6
   - NAT was invented only to solve the IPv4 address shortage. It lets many private hosts share one public IPv4 address.
   - IPv6 has 128-bit addresses, which is enough to give a globally unique public address to every device on earth many times over. There is no shortage to work around.
   - A normal home or office is given a /64 or /56 prefix, so every device gets its own global address directly.
   - With no NAT the connection is truly end to end, which restores peer-to-peer applications, VoIP, online gaming and IPsec, all of which NAT breaks by rewriting addresses and ports.
   - It also removes the NAT state table, which was a bottleneck and a single point of failure in the router.
   - Note: removing NAT removes the accidental hiding it provided, so a stateful firewall must be used for protection instead.

5. **(ক) IP Address কী? IPv4 এবং IPv6 এর মধ্যে চারটি প্রধান পার্থক্য লিখুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 415 (ET: N/A)]*

Answer:

   IP address
   - An IP address is a unique logical address given to every device on a TCP/IP network, so that packets can be routed to the correct destination.
   - It works at the network layer and has two parts — a network portion and a host portion, separated by the subnet mask or prefix length.
   - It can be static (set manually) or dynamic (assigned by DHCP), and public (routable on the internet) or private (used inside a LAN).

   Four main differences

| Point | IPv4 | IPv6 |
|---|---|---|
| Address length | 32 bits, about 4.3 billion addresses | 128 bits, about 3.4 × 10^38 addresses |
| Notation | Dotted decimal, 192.168.10.1 | Hexadecimal with colons, 2001:db8::1 |
| Header | 20–60 bytes, variable, with checksum | 40 bytes, fixed, no checksum |
| Address types | Unicast, multicast, broadcast | Unicast, multicast, anycast — no broadcast |
| Configuration and NAT | DHCP or manual; NAT needed | SLAAC auto-configuration; NAT not needed |

6. **(a) Differentiate between IPV4 and IPV6.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 896 (ET: N/A)], [BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)], [WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 501 (ET: N/A)], [BMA Signal Assistant Engineer (Computer) 2021 compact it 932 (ET: BUET)]*

Answer:

| Point | IPv4 | IPv6 |
|---|---|---|
| Address size | 32 bits | 128 bits |
| Address space | About 4.3 × 10^9 | About 3.4 × 10^38 |
| Notation | Dotted decimal, 4 octets, 192.168.1.1 | Hexadecimal, 8 groups, 2001:db8::1 |
| Header size | 20–60 bytes, variable | 40 bytes, fixed |
| Header fields | 13 | 8, with extension headers for options |
| Checksum in header | Yes | Removed, which speeds up routers |
| Fragmentation | Sender and intermediate routers | Sender only, using Path MTU Discovery |
| Address resolution | ARP with broadcast | Neighbor Discovery Protocol with multicast |
| Configuration | Manual or DHCP | SLAAC or DHCPv6 |
| Address types | Unicast, multicast, broadcast | Unicast, multicast, anycast |
| Security | IPsec optional | IPsec part of the design |
| NAT | Required | Not required |
| QoS | Type of Service | Traffic Class and Flow Label |

7. **IPv4 and IPv6 how many bits and Why is NAT not needed in IPv6?** *[RPGCL Assistant Manager (ICT) 2022 compact it 652 (ET: BUET)]*

Answer:

   Number of bits
   ```
   IPv4 = 32 bits,  written as 4 octets in dotted decimal   → 2^32 addresses
   IPv6 = 128 bits, written as 8 hex groups of 16 bits      → 2^128 addresses
   ```

   Why NAT is not needed in IPv6
   - NAT exists only to stretch a limited pool of IPv4 addresses by letting many private hosts share one public address.
   - IPv6 has so many addresses that every device, in every home and office, can hold a globally unique public address. The problem NAT solved no longer exists.
   - An ISP normally gives a subscriber a whole /64 or /56 prefix, so there is nothing to translate.
   - Removing NAT restores true end-to-end connectivity, which makes VoIP, video calling, gaming, IPsec and peer-to-peer applications work without special helpers such as STUN or port forwarding.
   - The router no longer has to keep a large translation table, so it is simpler and faster.
   - Security must now come from a stateful firewall rather than from the side effect of NAT.

8. **IPv6 address কত বিটের?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*

Answer:

   - An IPv6 address is 128 bits long.
   - It is written as 8 groups of 4 hexadecimal digits, each group being 16 bits, separated by colons.
   - Example: 2001:0db8:85a3:0000:0000:8a2e:0370:7334, which shortens to 2001:db8:85a3::8a2e:370:7334.
   - Normally the first 64 bits are the network prefix and the last 64 bits are the interface identifier.

9. **What is the difference between stateful DHCPv6 and stateless DHCPv6?** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 840-841 (ET: N/A)]*

Answer:

| Point | Stateful DHCPv6 | Stateless DHCPv6 |
|---|---|---|
| Who gives the address | The DHCPv6 server assigns the full IPv6 address | The host builds its own address by SLAAC from the RA prefix |
| What the server supplies | Address, prefix, DNS, domain name, other options | Only extra options such as DNS server and domain name |
| Server keeps a record | Yes — it stores which address went to which client, so it holds state | No — it keeps no address binding |
| RA flag used | M flag = 1 (managed) | O flag = 1, A flag = 1 (other configuration) |
| Similar to | IPv4 DHCP | SLAAC plus a small information service |
| Control over addressing | Full control, easy to audit and log | Less control, host chooses its own interface ID |
| When to use | Enterprises that must track which device holds which address | Simple networks that only need DNS information |

   - Both exist because plain SLAAC gives an address but cannot give the DNS server address, which almost every host needs.

10. **What is DHCPv6?** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 841 (ET: N/A)]*

Answer:

    - DHCPv6 is the Dynamic Host Configuration Protocol for IPv6. It is the IPv6 version of DHCP, used to give hosts their address and other network settings automatically.
    - It works over UDP; the client uses port 546 and the server uses port 547. The client sends to the multicast address FF02::1:2, which reaches all DHCPv6 servers and relay agents on the link.
    - Message exchange is SOLICIT → ADVERTISE → REQUEST → REPLY, which matches DORA in IPv4 DHCP.
    - Two modes: stateful, where the server assigns the address and remembers it, and stateless, where the host makes its own address by SLAAC and asks DHCPv6 only for DNS and domain information.
    - It also supports prefix delegation (DHCPv6-PD), where an ISP hands a whole prefix such as a /56 to a customer router, which then splits it into /64 subnets.
    - It identifies clients by a DUID rather than by MAC address, so the identity survives a change of network card.

11. **Explain IPv6 link local address and multicast address.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 843 (ET: N/A)]*

Answer:

    Link-local address
    - Range FE80::/10, in practice always FE80::/64. Every IPv6 interface configures one automatically as soon as it comes up, even if no router exists.
    - It is valid only on that one link. A router never forwards a packet with a link-local source or destination, so the same FE80:: address can be reused on every link.
    - Formed as FE80:: plus a 64-bit interface identifier, taken from the MAC address by EUI-64 or generated randomly.
    - Used for Neighbor Discovery, Router Solicitation and Advertisement, DHCPv6 exchange, and as the next-hop address in routing tables. OSPFv3 and other routing protocols peer over link-local addresses.

    Multicast address
    - Range FF00::/8 — any address starting with FF is multicast. It delivers one packet to a group of interested nodes, and it replaces broadcast, which IPv6 does not have.
    - Format: FF, then 4 flag bits, then 4 scope bits, then the 112-bit group ID. The scope decides how far it travels — 1 is interface-local, 2 is link-local, 5 is site-local, E is global.
    - Well known groups:
      FF02::1 — all nodes on the link
      FF02::2 — all routers on the link
      FF02::5 and FF02::6 — OSPFv3 routers
      FF02::1:2 — all DHCPv6 servers and relay agents
      FF02::1:FFxx:xxxx — solicited-node multicast, used by Neighbor Discovery in place of ARP
    - Because only the members of the group process the packet, IPv6 wastes far less CPU and bandwidth than IPv4 broadcast.

12. **Write down the difference between IPv4 and IPv6.** *[BREB Assistant Junior Engineer (IT) 2019 compact it 1122-1123 (ET: BREB)]*

Answer:

| Point | IPv4 | IPv6 |
|---|---|---|
| Developed | 1981, RFC 791 | 1998, RFC 2460, updated by RFC 8200 |
| Address length | 32 bits | 128 bits |
| Total addresses | About 4.3 billion | About 3.4 × 10^38 |
| Written as | Dotted decimal, 172.16.0.5 | Hexadecimal with colons, 2001:db8::5 |
| Header length | 20–60 bytes, variable | 40 bytes, fixed |
| Checksum | Present in the header | Removed |
| Options | Inside the header | Separate extension headers |
| Fragmentation | Sender and routers | Sender only |
| Broadcast | Supported | Not supported, multicast is used |
| Anycast | Not formally defined | Supported |
| Address resolution | ARP | Neighbor Discovery Protocol |
| Auto configuration | DHCP only | SLAAC and DHCPv6 |
| IPsec | Optional | Built into the design |
| NAT | Commonly required | Not required |
| Minimum MTU | 576 bytes | 1280 bytes |

13. **How many bits for IPv6? Write an example IPv6?** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1150 (ET: KUET)]*

Answer:

    Number of bits
    - IPv6 is 128 bits long, written as 8 groups of 4 hexadecimal digits, each group being 16 bits, separated by colons.

    Example
    ```
    Full form       : 2001:0db8:85a3:0000:0000:8a2e:0370:7334
    Shortened form  : 2001:db8:85a3::8a2e:370:7334
    ```

    Shortening rules used
    - Leading zeros in a group may be dropped: 0db8 becomes db8, 0370 becomes 370.
    - One run of consecutive all-zero groups may be replaced by a double colon ::, and only one :: is allowed in an address.

    Other examples
    ```
    ::1                 loopback, equivalent to 127.0.0.1
    ::                  unspecified address, equivalent to 0.0.0.0
    FE80::1             link-local address
    FF02::1             all-nodes multicast on the link
    2001:db8::/32       the block reserved for documentation
    ```


14. **IPv4 vs IPv6: List 3 major differences between IPv4 and IPv6. What is used as a substitute for ARP in IPv6?** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: In IPv6, the Neighbor Discovery Protocol (NDP) is used as a substitute for ARP.

    - 3 Major Differences Between IPv4 and IPv6:
      | Parameter | IPv4 | IPv6 |
      |---|---|---|
      | Address Size & Space | 32-bit address (~4.3 billion addresses), represented in dotted decimal (e.g., `192.168.1.1`) | 128-bit address (~3.4 x 10^38 addresses), represented in hexadecimal with colons (e.g., `2001:db8::1`) |
      | Header & Processing | Variable length header (20–60 bytes) with checksum; routers perform packet fragmentation | Fixed length header (40 bytes) with no checksum; fragmentation done only by source host, speeding router transit |
      | Address Resolution | Uses broadcast-based Address Resolution Protocol (ARP) to map IP to MAC | Uses multicast-based Neighbor Discovery Protocol (NDP) using ICMPv6 Neighbor Solicitation / Advertisement |

    - Substitute for ARP in IPv6 (NDP):
      - IPv6 eliminates broadcast entirely. Instead, NDP operates via ICMPv6 using:
        - Neighbor Solicitation (NS - ICMPv6 type 135): Multicast to the solicited-node multicast address.
        - Neighbor Advertisement (NA - ICMPv6 type 136): Unicast response with the link-layer MAC address.

15. **IPv6 headers enable faster processing and resulting throughput across intermediates transit routers than the legacy IPv4. Explain the key reasons.** *[RAKUB Assistant Network Engineer 05-06-2026]*

    Answer: IPv6 headers enable faster processing and higher throughput on intermediate transit routers because the header architecture was redesigned to eliminate router-level bottlenecks present in IPv4.

    - Key Reasons for Faster Processing:
      - Fixed 40-Byte Header Size: IPv4 has a variable header length (20–60 bytes due to options) requiring routers to process the IHL (Internet Header Length) field. IPv6 has a fixed 40-byte base header, allowing hardware ASICs and pipelined CPUs to parse headers at line rate.
      - Elimination of Header Checksum: In IPv4, routers must recalculate and verify the header checksum at every hop because the TTL field decrements. IPv6 completely removed the header checksum (relying on Layer 2 and Layer 4 checksums), saving CPU cycles on intermediate routers.
      - No Router-Level Fragmentation: In IPv4, routers fragment packets that exceed an outgoing interface's MTU. In IPv6, intermediate transit routers never perform fragmentation; if a packet exceeds MTU, the router drops it and sends an ICMPv6 "Packet Too Big" message to the source host, which performs Path MTU Discovery (PMTUD).
      - Daisy-Chained Extension Headers: Specialized options in IPv6 are placed into separate Extension Headers chained via the "Next Header" field. Intermediate routers only inspect hop-by-hop extension headers, skipping all end-to-end options (e.g., routing, fragmentation, ESP).
      - Optimized Routing Table Lookups: Hierarchical address allocation in IPv6 facilitates efficient route summarization, keeping routing tables smaller and lookup times faster.

## Flow Control & Data Link Layer (Stop-and-Wait) (15)

1. A single-mode optical fiber communication link connects two locations 250\text{ km} apart using WDM technology with 50 channels, where each channel provides a bit rate of 10\text{ Gbps}. The refractive index of the fiber is 1.5, and data is transmitted using the Stop-and-Wait protocol. A 1\text{ GB} file is divided into suitable data frames, and after successfully receiving each frame, the receiver sends a 54-byte acknowledgment (ACK) back to the sender. Assuming no processing or queuing delay, determine the total time required to completely transfer the 1\text{ GB} file, including data transmission time, propagation delay, ACK transmission time, and the Stop-and-Wait waiting time. [BSCCPL AME 21-08-2026 (BUET)]

Answer:

   Given
   ```
   Distance          = 250 km = 250,000 m
   Refractive index  n = 1.5
   Channels          = 50, each 10 Gbps
   File size         = 1 GB
   ACK size          = 54 bytes
   Frame size        = 1500 bytes (standard Ethernet MTU, taken as the "suitable" frame)
   ```

   Step 1 — speed of light in the fiber
   ```
   v = c / n = (3 × 10^8) / 1.5 = 2 × 10^8 m/s
   ```

   Step 2 — propagation delay (one way)
   ```
   Tp = distance / v = 250,000 / (2 × 10^8)
      = 1.25 × 10^-3 s = 1250 µs
   ```

   Step 3 — total link bit rate with WDM
   ```
   R = 50 × 10 Gbps = 500 Gbps = 5 × 10^11 bps
   ```

   Step 4 — transmission time of one data frame
   ```
   Tt = (1500 × 8) / (5 × 10^11) = 12,000 / (5 × 10^11)
      = 2.4 × 10^-8 s = 0.024 µs
   ```

   Step 5 — transmission time of one ACK
   ```
   Tack = (54 × 8) / (5 × 10^11) = 432 / (5 × 10^11)
        = 8.64 × 10^-10 s = 0.00086 µs
   ```

   Step 6 — time for one Stop-and-Wait cycle
   ```
   Tcycle = Tt + Tp + Tack + Tp
          = 0.024 + 1250 + 0.00086 + 1250
          = 2500.025 µs = 2.500025 × 10^-3 s
   ```

   Step 7 — number of frames
   ```
   N = 1 GB / 1500 bytes = 10^9 / 1500 = 666,667 frames
   ```

   Step 8 — total transfer time
   ```
   Total = N × Tcycle
         = 666,667 × 2.500025 × 10^-3
         = 1666.68 s
         ≈ 27.8 minutes
   ```

   Total time ≈ 1666.7 seconds ≈ 27.8 minutes

   Link efficiency
   ```
   η = Tt / Tcycle = 0.024 / 2500.025 = 0.0000096 = 0.00096 %
   Effective throughput = 0.00096 % of 500 Gbps ≈ 4.8 Mbps
   ```

   - This is the real lesson of the problem. A 500 Gbps link is reduced to about 4.8 Mbps because Stop-and-Wait allows only one frame in flight while the sender waits 2500 µs for the acknowledgement. A sliding-window protocol with a large window is essential on a long fast link.
   - Assumptions to state in the exam: the frame size is taken as 1500 bytes because the question says "suitable data frames" without giving a value, and 1 GB is taken as 10^9 bytes. If 1 GB = 2^30 bytes is used, N = 715,828 and the total becomes about 1789.6 s. <!-- verify -->

2. **Using an explanation of the difference between flow-control and congestion control, discuss the impact of a stable end-to-end latency.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 424 (ET: BIBM)]*

Answer:

   Difference

| Point | Flow control | Congestion control |
|---|---|---|
| Protects | The receiver from being overwhelmed | The network — routers and links — from being overwhelmed |
| Problem solved | Receiver buffer overflow | Router queue overflow and packet loss |
| Scope | Between two endpoints only | Everyone sharing the network |
| Mechanism in TCP | Receiver window rwnd, advertised by the receiver | Congestion window cwnd, guessed by the sender from loss and delay |
| Feedback | Explicit — the receiver states its free buffer | Implicit — packet loss, timeout or ECN marking |
| Layer | Data link layer and transport layer | Transport and network layer |

   - TCP sends the smaller of the two windows, so both limits apply at once.

   Impact of a stable end-to-end latency
   - RTT estimation becomes accurate. TCP computes the retransmission timeout from the smoothed RTT and its variance, so a steady RTT gives a tight timeout. A jittery RTT forces a large timeout, and lost segments are then detected slowly.
   - Fewer spurious retransmissions. When latency suddenly rises, an ACK arrives after the timer has expired and the sender resends data that was never lost, wasting bandwidth and needlessly halving the congestion window.
   - Smooth window growth. Congestion control reacts to loss; with stable latency the sender can raise cwnd steadily and keep the pipe full, so throughput stays close to bandwidth × RTT.
   - Better flow control. The receiver window advertisement arrives predictably, so the sender neither stalls nor overruns the receiver.
   - Application quality. Voice, video and trading applications depend on low jitter, not only on low delay. A stable 100 ms is far better than a delay swinging between 20 ms and 150 ms, because the playout buffer can be kept small.
   - Fairness. When all flows see a similar stable RTT they converge to a fair share; flows with very different RTTs are treated unfairly by standard TCP.

3. **(খ) Congestion কী? Network-এ কীভাবে Congestion নিয়ন্ত্রণ করা যায়? আলোচনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 415 (ET: N/A)]*

Answer:

   What congestion is
   - Congestion happens when more packets enter a part of the network than it can carry. Router queues fill up, delay rises sharply and packets start being dropped.
   - If nothing is done, the senders retransmit the lost packets, which adds even more traffic. The throughput then collapses instead of levelling off. This is called congestion collapse.

   How congestion is controlled

   Open-loop methods — prevent it before it happens
   - Admission control — do not accept a new flow unless the resources for it are free.
   - Traffic shaping — smooth the sending rate with a leaky bucket or a token bucket, so bursts do not hit the router all at once.
   - Traffic policing — mark or drop traffic that exceeds the agreed rate at the network edge.
   - Good resource planning — enough bandwidth, enough buffer and enough router capacity.

   Closed-loop methods — react after it is detected
   - Slow start — the sender begins with a congestion window of one segment and doubles it every RTT until a threshold is reached.
   - Congestion avoidance — after the threshold, the window grows by only one segment per RTT, so the rise is linear and gentle.
   - Fast retransmit and fast recovery — three duplicate ACKs mean a single lost segment, so the sender resends it at once and halves the window instead of dropping back to one.
   - Explicit signalling — ECN marks the packet instead of dropping it; a choke packet or an ICMP source quench tells the sender to slow down.
   - Random Early Detection (RED) — the router drops a few packets early, before the queue is full, so senders slow down gradually rather than all at once.
   - Load shedding and priority dropping — discard the least important packets when the queue is already full.

   - Avoid confusing it with flow control: congestion control protects the network, flow control protects the receiver.

4. **Unit of data link layer?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*

Answer:

   - The unit, or protocol data unit (PDU), of the data link layer is the FRAME.
   - A frame is made of a header holding the source and destination MAC addresses, the payload (the network-layer packet), and a trailer holding the CRC for error detection.
   - PDU names at the other layers: bits at the physical layer, packet or datagram at the network layer, segment at the transport layer, and data or message at the upper layers.

5. **(ক) নেটওয়ার্কে ডাটা প্যাকেটে trailer কোথায় এবং কেন ব্যবহার করা হয়? উদাহরণ দিন।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 775 (ET: N/A)]*

Answer:

   Where the trailer is
   - The trailer is placed at the END of the frame, after the data, and it is added by the DATA LINK layer. The header goes in front of the data and the trailer goes behind it.

```
   +----------+----------------------+-----------+
   |  Header  |        Data          |  Trailer  |
   | MAC addr |   (network packet)   | FCS / CRC |
   +----------+----------------------+-----------+
```

   Why it is used
   - It carries the Frame Check Sequence (FCS), which is a CRC computed over the whole frame. The receiver recalculates it and compares; a mismatch means the frame was corrupted and it is discarded.
   - It can also mark the end of the frame, so the receiver knows where one frame stops and the next begins.
   - It is placed at the end and not at the front for a practical reason: the CRC can only be calculated after all the bits of the frame are known. Putting it last lets the sender compute it on the fly as the frame goes out.

   Examples
   - Ethernet (IEEE 802.3) — a 4-byte FCS field at the end of every frame, holding a CRC-32.
   - HDLC and PPP — a 2-byte or 4-byte FCS, followed by the closing flag 01111110.
   - Note that only the data link layer adds a trailer. The IP header and the TCP header are headers only, with no trailer.

6. **How STP works? Explain congestion control algorithm.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 842-843 (ET: N/A)]*

Answer:

   How STP works
   - STP (Spanning Tree Protocol, IEEE 802.1D) removes loops from a switched network. Loops are dangerous at layer 2 because a frame has no TTL, so a broadcast would circulate for ever and cause a broadcast storm.
   - Step 1 — elect the root bridge. All switches exchange BPDUs. The switch with the lowest bridge ID (priority followed by MAC address) becomes the root.
   - Step 2 — each non-root switch picks one root port, the port with the lowest path cost towards the root.
   - Step 3 — on every segment, one designated port is chosen, again by lowest cost to the root.
   - Step 4 — every remaining port is put into blocking state, which breaks the loop while keeping the link ready as a backup.
   - Port states are blocking, listening, learning, forwarding and disabled. Convergence takes about 30–50 seconds in classic STP, which is why RSTP (802.1w) is used today, converging in a few seconds.
   - If an active link fails, a blocked port is reactivated automatically, so STP gives loop prevention and redundancy together.

   Congestion control algorithm in TCP
   - Slow start — cwnd starts at 1 MSS and doubles every RTT, so growth is exponential until it reaches the slow-start threshold (ssthresh).
   - Congestion avoidance — beyond ssthresh, cwnd grows by only 1 MSS per RTT, which is additive increase.
   - On a timeout — the network is badly congested, so ssthresh is set to half the current window and cwnd drops back to 1 MSS, restarting slow start.
   - Fast retransmit — three duplicate ACKs indicate one lost segment, so it is resent immediately without waiting for the timer.
   - Fast recovery — after fast retransmit, cwnd is halved instead of reset to 1, so the connection keeps running. This combination is called AIMD, additive increase multiplicative decrease.
   - Supporting mechanisms at the router: RED drops a few packets early to warn senders, and ECN marks packets instead of dropping them.

7. **Host A is sending data to Host B over a full duplex link. A and B are using the sliding window protocol for flow control. The send and receive window size are 5 packets each. Data packets (sent only from A to B) are all 1000 bytes long and transmission time for such a packet is 50\mu\text{s}. Acknowledgement packets (sent only from B to A) are very small and require negligible transmission time. The propagation delay over the link is 200\mu\text{s}. What is the maximum achievable throughput in this communication?** *[BAUST Assistant Programmer 2021 compact it 918 (ET: N/A)]*

Answer:

   Given
   ```
   Window size, N   = 5 packets
   Packet size      = 1000 bytes = 8000 bits
   Transmission time, Tt = 50 µs
   Propagation delay, Tp = 200 µs
   ACK transmission time = negligible
   ```

   Step 1 — length of one cycle
   ```
   The sender may send 5 packets, then must wait for the first ACK.
   Cycle time = Tt + 2 × Tp
              = 50 + 2(200)
              = 450 µs
   ```

   Step 2 — check whether the window is enough to fill the pipe
   ```
   Time to send 5 packets = 5 × 50 = 250 µs
   250 µs < 450 µs, so the sender stalls and the link is not fully used.
   ```

   Step 3 — data delivered in one cycle
   ```
   5 packets × 8000 bits = 40,000 bits
   ```

   Step 4 — throughput
   ```
   Throughput = data per cycle / cycle time
              = 40,000 bits / (450 × 10^-6 s)
              = 8.889 × 10^7 bps
              = 88.89 Mbps
   ```

   Maximum achievable throughput ≈ 88.89 Mbps

   Cross-check with efficiency
   ```
   Link bandwidth = 8000 bits / 50 µs = 160 Mbps
   Efficiency η = (N × Tt) / (Tt + 2Tp) = (5 × 50) / 450 = 0.5556
   Throughput = 0.5556 × 160 Mbps = 88.89 Mbps  ✓
   ```

   - To use the link fully the window would need to be N ≥ (Tt + 2Tp) / Tt = 450/50 = 9 packets.

8. **What is the piggybacking and MAC Address?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 921 (ET: N/A)]*

Answer:

   Piggybacking
   - Piggybacking means carrying an acknowledgement inside an outgoing data frame instead of sending a separate ACK frame.
   - On a full-duplex link both sides usually have data to send. So when B has to acknowledge a frame from A, it waits a short time and places the ACK in the header of the next data frame going to A.
   - Advantage: one frame does the work of two, which saves bandwidth and improves channel utilisation.
   - Disadvantage: the ACK is delayed while B waits for data of its own. A timer is therefore used — if no data appears before it expires, a plain ACK is sent anyway.

   MAC address
   - A MAC (Media Access Control) address is the permanent physical address burned into a network interface card by the manufacturer. It identifies a device on a local network segment.
   - It is 48 bits long, written as 6 pairs of hexadecimal digits, for example 00:1A:2B:3C:4D:5E.
   - The first 24 bits are the OUI, which identifies the manufacturer; the last 24 bits are the serial number assigned by that manufacturer.
   - It works at the data link layer and is used only within one LAN. A router rewrites the source and destination MAC at every hop, while the IP addresses stay unchanged.
   - FF:FF:FF:FF:FF:FF is the broadcast MAC address. ARP is the protocol that finds the MAC address matching a known IP address.

9. **(i) Congestion Control কী? কী কী ভাবে Congestion Control করা যায়?** *[BPSC Assistant Network Engineer 2020 compact it 950 (ET: N/A)]*

Answer:

   What congestion control is
   - Congestion control is the set of techniques that stop too much traffic from entering the network, so that router queues do not overflow, delay does not explode and packets are not dropped.
   - Its aim is to protect the network as a whole, unlike flow control which protects only the receiver.

   Ways to control congestion

   Open loop — prevention
   - Admission control before a new flow is accepted.
   - Traffic shaping with a leaky bucket, which sends at a fixed rate, or a token bucket, which allows a controlled burst.
   - Traffic policing at the network edge, marking or dropping traffic above the agreed rate.
   - Retransmission, window and acknowledgement policies designed so they do not add unnecessary traffic.

   Closed loop — reaction
   - Slow start and congestion avoidance in TCP, which raise the sending rate gradually and cut it on loss (AIMD).
   - Fast retransmit and fast recovery, which repair a single loss without collapsing the window.
   - Backpressure, where a congested router tells the upstream router to slow down.
   - Choke packet or ICMP source quench sent directly to the sender.
   - Explicit Congestion Notification (ECN), which marks packets instead of dropping them.
   - Random Early Detection (RED) at the router, dropping a few packets before the queue is full.
   - Load shedding, discarding low-priority packets when the queue is already full.

10. **Two OSI layers which known as “flow Control” which are those? Write them and explain.** *[Bangladesh Bank Assistant Programmer 2019 compact it 1156 (ET: DU)]*

Answer:

    The two layers that perform flow control are the DATA LINK layer (Layer 2) and the TRANSPORT layer (Layer 4).

    Data link layer — hop by hop
    - It controls the flow between two directly connected devices on one physical link, for example a PC and the switch it is plugged into.
    - It makes sure a fast sender does not overflow the buffer of the adjacent receiver on that single hop.
    - Mechanisms: Stop-and-Wait, Go-Back-N and Selective Repeat sliding windows, and Ethernet PAUSE frames (IEEE 802.3x).
    - Its scope ends at the next device; it knows nothing about the far end of the path.

    Transport layer — end to end
    - It controls the flow between the two end hosts of the connection, across every router in between.
    - TCP does this with the receiver window (rwnd). The receiver advertises its free buffer space in every ACK, and the sender never sends more unacknowledged data than that.
    - A window of zero stops the sender completely; the sender then probes with a window-probe segment until the receiver opens the window again.
    - UDP has no flow control at all, which is one of the main differences from TCP.

    - Short way to remember it: layer 2 flow control is between neighbours, layer 4 flow control is between the two ends of the conversation.

11. **What is piggybacking in Networking? Difference among Hub, Switch and Router.** *[BCC-4TDC Assistant Programmer 2019 compact it 1161 (ET: BCC)]*

Answer:

    Piggybacking
    - Piggybacking is the technique of attaching an acknowledgement to an outgoing data frame instead of sending a separate ACK frame.
    - It works on a full-duplex link where both sides have data to send, so one frame carries both the data and the acknowledgement.
    - Advantage: saves bandwidth and improves channel utilisation. Disadvantage: the ACK is delayed while waiting for outgoing data, so a timer is used to send a plain ACK if no data appears.

    Difference among Hub, Switch and Router

| Point | Hub | Switch | Router |
|---|---|---|---|
| OSI layer | Layer 1, physical | Layer 2, data link | Layer 3, network |
| Address used | None | MAC address | IP address |
| Forwarding | Floods the frame to every port | Sends the frame only to the correct port | Routes the packet on the best path from the routing table |
| Intelligence | None, a multi-port repeater | Learns a MAC address table | Runs routing protocols such as RIP, OSPF, BGP |
| Collision domain | One for all ports | One per port | One per port |
| Broadcast domain | One | One (unless VLANs are used) | One per interface — it blocks broadcasts |
| Duplex | Half only | Full duplex | Full duplex |
| Connects | Devices in one LAN segment | Devices within one network | Two or more different networks |
| Extra features | None | VLAN, STP, port security, QoS | NAT, DHCP, ACL, firewall, fragmentation |
| Status | Obsolete | Standard in every LAN | Needed for internet access |

12. **Explain IEEE 802.3 frame format.** *[Multiple Ministry Assistant Programmer 2017 compact it 1233 (ET: N/A)]*

Answer:

    IEEE 802.3 is the standard Ethernet frame used on wired LANs.

```
 +----------+-----+----------+----------+--------+-----------+-----+-----+
 | Preamble | SFD | Dest MAC | Src MAC  | Length | Data      | Pad | FCS |
 |  7 bytes |  1  |  6 bytes | 6 bytes  | 2 bytes| 46-1500 B |     |  4  |
 +----------+-----+----------+----------+--------+-----------+-----+-----+
 |<-- not counted -->|<------------ frame: 64 to 1518 bytes ----------->|
```

    - Preamble — 7 bytes of alternating 1s and 0s (10101010). It lets the receiver's clock lock on to the incoming bit stream.
    - SFD (Start Frame Delimiter) — 1 byte, 10101011. The final pair of 1s tells the receiver that the actual frame starts with the next bit.
    - Destination MAC address — 6 bytes. The physical address of the receiver, or FF:FF:FF:FF:FF:FF for a broadcast.
    - Source MAC address — 6 bytes. The physical address of the sender.
    - Length or Type — 2 bytes. A value of 1500 or less is the length of the data field (802.3); a value of 1536 (0x0600) or more is the EtherType that names the upper-layer protocol, such as 0x0800 for IPv4.
    - Data — 46 to 1500 bytes, carrying the network-layer packet.
    - Pad — extra bytes added when the data is shorter than 46 bytes, so that the frame reaches the 64-byte minimum. The minimum exists so that CSMA/CD can detect a collision before the sender finishes transmitting.
    - FCS (Frame Check Sequence) — 4 bytes of CRC-32 in the trailer, covering everything from the destination address to the pad. The receiver recomputes it and discards the frame if it does not match.

    - Frame size: minimum 64 bytes, maximum 1518 bytes, not counting the preamble and SFD. A jumbo frame extends the data field up to 9000 bytes but is outside the standard.


13. **Spanning Tree Protocol (STP): Why is Spanning Tree Protocol used? Why do loops occur in switches, and how does STP work to prevent loops?** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: Spanning Tree Protocol (STP, IEEE 802.1D) is a Layer 2 network protocol used to prevent switching loops and broadcast storms in redundant Ethernet networks.

    - Why Loops Occur in Switches:
      - Redundant physical links between switches are deployed to avoid single points of failure.
      - When an unknown unicast or broadcast frame (e.g., ARP request) enters a switch, the switch floods it out of all ports.
      - Because Ethernet frames lack a TTL (Time-to-Live) field, looped frames circulate indefinitely between switches.
      - Consequences: Broadcast storms that saturate link bandwidth, MAC address table flapping (thrashing), and duplicate frame deliveries that crash host network stacks.

    - How STP Works to Prevent Loops:
      - Root Bridge Election: Switches exchange Bridge Protocol Data Units (BPDUs). The switch with the lowest Bridge ID (Priority + MAC address) is elected Root Bridge.
      - Port Role Determination:
        - Root Port (RP): One port on each non-root switch with the lowest root path cost to the root bridge.
        - Designated Port (DP): The port with the lowest path cost on each segment (forwards traffic). All ports on the Root Bridge are DPs.
        - Non-Designated / Blocking Port (BP): Redundant ports placed into blocking mode to break the loop.
      - Topology Pruning: Logically blocks redundant paths while keeping them in standby. If an active link fails, STP recalculates and unblocks the standby port automatically.

14. **Excessive broadcast traffic in LAN. What is the cause and solution?** *[RAKUB Assistant Network Engineer 05-06-2026]*

    Answer: Excessive broadcast traffic in a LAN (often escalating into a broadcast storm) occurs when broadcast frames consume excessive bandwidth and switch CPU cycles, degrading network performance.

    - Causes of Excessive Broadcast Traffic:
      - Switching Loops: Redundant physical switch links without Spanning Tree Protocol (STP enabled) or STP misconfiguration cause Layer 2 frames to circulate and multiply endlessly.
      - Oversized Broadcast Domains: A single flat network (e.g., large /16 or /20 subnet) with hundreds of hosts generating ARP requests, DHCP discovers, and NetBIOS broadcasts.
      - Faulty Hardware or Malfunctioning NIC: A failing network card or jabbering port that floods the network with continuous broadcast packets.
      - Malware / Worm Infections: Infected endpoint devices actively scanning the local subnet via ARP and UDP broadcasts to propagate.
      - IP/MAC Spoofing Attacks: Malicious hosts generating DoS floods via broadcast amplification.

    - Solutions:
      - Enable Spanning Tree Protocol (STP / RSTP / MSTP): Enforce STP with BPDU Guard and Root Guard to automatically block redundant paths and eliminate switching loops.
      - Network Segmentation via VLANs: Subdivide the flat LAN into smaller VLANs (e.g. max 150–250 hosts per subnet/VLAN) to confine broadcasts to small Layer 2 domains.
      - Broadcast Storm Control: Configure storm control thresholds on switch access ports to drop broadcast traffic exceeding a defined percentage (e.g. `storm-control broadcast level 10.0`).
      - Port Security & DAI: Implement Dynamic ARP Inspection (DAI) and DHCP Snooping to filter rogue ARP and DHCP broadcasts.
      - Identify and Quarantine Faulty Hosts: Monitor switch port counters (`show interfaces`) for abnormal broadcast rates and isolate defective or infected machines.

15. **A satellite link has a one-way propagation delay of 250 ms and a transmission rate 1 Mbps. Frame size 1000 bytes, calculate utilization efficiency if stop-and-wait protocol is used what is the minimum window size required to achieve 100% efficiency.** *[RAKUB Assistant Network Engineer 05-06-2026]*

    Answer: Given:
    - One-way propagation delay (Tp) = 250 ms = 0.250 s
    - Transmission rate (Bandwidth, B) = 1 Mbps = 10^6 bps
    - Frame size (L) = 1000 bytes = 1000 * 8 = 8000 bits

    - Step 1: Calculate Transmission Delay (Tt)
      Tt = L / B = 8000 bits / 10^6 bps = 0.008 s = 8 ms

    - Step 2: Calculate Propagation Parameter (a)
      a = Tp / Tt = 250 ms / 8 ms = 31.25

    - Step 3: Calculate Stop-and-Wait Utilization Efficiency (eta)
      Assuming negligible ACK transmission time and processing delay:
      Total cycle time = Tt + 2 * Tp = 8 ms + 2 * (250 ms) = 508 ms
      eta = Tt / (Tt + 2 * Tp) = 1 / (1 + 2a)
      eta = 8 / 508 = 0.015748 = 1.575%

    - Step 4: Calculate Minimum Window Size (W) for 100% Efficiency
      To achieve 100% efficiency (eta = 1.0) using sliding window protocol:
      W >= 1 + 2a = 1 + 2 * (31.25) = 1 + 62.5 = 63.5
      W = ceil(Total Cycle Time / Tt) = ceil(508 / 8) = 64 frames

    - Result:
      - Stop-and-Wait Efficiency = 1.575%
      - Minimum window size for 100% efficiency = 64 frames.

## Physical Layer & Optical Fiber (Attenuation & Power Budget) (13)

1. **A fiber optic network is designed using single-mode fiber with an attenuation of 0.35 dB/km. The network includes a splitter with a 14 dB loss as specified in the datasheet. Additionally, there are two mechanical splices (each with 0.1 dB loss) and two connectors (each with 0.75 dB loss). Given the following parameters:**
   * **Transmitter Power: 5 dBm**
   * **Receiver Sensitivity: -14 dBm**
   * **Fiber Attenuation: 0.35 dB/km**
   **Calculate the maximum fiber length (D) that can be used between the OLT (Optical Line Terminal) and ONU (Optical Network Unit) while maintaining an acceptable signal level.** *[Islami Bank PLC Senior Officer (Network/System) 14.03.2025 compact it 1332 (ET: BUET)]*

Answer:

   Given
   ```
   Transmitter power   Pt = 5 dBm
   Receiver sensitivity Pr = -14 dBm
   Fiber attenuation      = 0.35 dB/km
   Splitter loss          = 14 dB
   Mechanical splices     = 2 × 0.1 dB
   Connectors             = 2 × 0.75 dB
   ```

   Step 1 — total power budget
   ```
   Power budget = Pt − Pr
                = 5 − (−14)
                = 19 dB
   ```

   Step 2 — add up the fixed losses
   ```
   Splitter          = 14.0 dB
   Splices  2 × 0.1  =  0.2 dB
   Connectors 2 × 0.75 = 1.5 dB
   ------------------------------
   Total fixed loss  = 15.7 dB
   ```

   Step 3 — loss left for the fiber itself
   ```
   Fiber loss allowed = 19 − 15.7 = 3.3 dB
   ```

   Step 4 — maximum length
   ```
   D = fiber loss allowed / attenuation per km
     = 3.3 / 0.35
     = 9.43 km
   ```

   Maximum fiber length D ≈ 9.43 km

   - If a safety margin is required, subtract it before step 3. For example with a 3 dB margin the fiber loss allowed becomes 0.3 dB and D falls to only 0.86 km, which shows how heavily the 14 dB splitter dominates this PON design.

2. **(a) Why fiber optic cable is used in submarine instead of satellite?** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 431 (ET: BUET)]*

Answer:

   - Far higher capacity. One submarine fiber pair with WDM carries tens of terabits per second. A satellite transponder gives only a few hundred Mbps to a few Gbps, so a single cable replaces hundreds of satellites.
   - Much lower delay. Light in fiber takes about 5 µs per km, so Dhaka to Singapore is a few tens of milliseconds. A geostationary satellite adds about 250–280 ms one way because the signal must travel 36,000 km up and the same distance down. That delay ruins voice calls, video conferencing, gaming and financial trading.
   - Much lower cost per bit. The cable is expensive to lay once, but it then carries so much traffic for 25 years that the cost per gigabit is a tiny fraction of satellite cost.
   - Better reliability and signal quality. Fiber is immune to rain fade, solar interference and atmospheric conditions; satellite links degrade badly in heavy rain, which matters in a monsoon country.
   - More secure. The signal stays inside the glass, so it is very hard to intercept without being detected. A satellite signal is broadcast over a wide footprint and can be received by anyone in it.
   - Very low bit error rate and no need to share limited spectrum, since fiber does not use the crowded radio bands at all.
   - Satellite is still preferred for broadcasting to many receivers, for remote islands and hills, for ships and aircraft, and as a backup when the cable is cut.

3. **(b) Why the submarine cable is damaged under water?** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 432 (ET: BUET)]*

Answer:

   - Fishing activity — bottom trawling nets and dredging drag across the seabed and snag the cable. This is the single largest cause of faults in shallow water.
   - Ship anchors — an anchor dropped or dragged in a shipping lane cuts the cable. Together with fishing this accounts for most of the damage.
   - Natural causes — undersea earthquakes, submarine landslides and turbidity currents, which can break several cables at once.
   - Abrasion and chafing where the cable rubs against rock or coral on a rough seabed, especially where currents move it back and forth.
   - Corrosion and water ingress when the outer sheath is breached; seawater then attacks the metal conductor and weakens the cable.
   - Marine life — shark and fish bites have damaged cables, and marine growth adds stress.
   - Strong currents, tides and storm surge that move sediment and expose or shift a buried cable.
   - Human activity such as dredging, sand mining, construction of pipelines, and sabotage.
   - Manufacturing or installation faults — a bad splice, excessive bending or too much tension while laying.
   - Prevention: bury the cable in shallow water, use armoured cable near shore, publish cable routes on charts to warn shipping, and keep a repair ship on standby.

4. **(ক) ফাইবার অপটিক ক্যাবলের গঠন ও বৈশিষ্ট্য ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 614 (ET: N/A)]*

Answer:

   Structure

```
   +-------------------------------------+
   |  Outer jacket (PVC) — protection    |
   |  +-------------------------------+  |
   |  |  Strength member (Kevlar)     |  |
   |  |  +-------------------------+  |  |
   |  |  |  Buffer coating         |  |  |
   |  |  |  +-------------------+  |  |  |
   |  |  |  |  Cladding (n2)    |  |  |  |
   |  |  |  |  +-----------+    |  |  |  |
   |  |  |  |  | Core (n1) |    |  |  |  |
   |  |  |  |  +-----------+    |  |  |  |
   |  |  |  +-------------------+  |  |  |
   |  |  +-------------------------+  |  |
   |  +-------------------------------+  |
   +-------------------------------------+
            n1 > n2  (core index is higher)
```

   - Core — the thin glass centre that actually carries the light. Diameter about 8–10 µm in single-mode and 50–62.5 µm in multimode.
   - Cladding — a glass layer around the core with a slightly lower refractive index. This difference is what causes total internal reflection and keeps the light inside the core.
   - Buffer coating — a plastic layer that protects the glass from moisture and physical damage.
   - Strength member — Kevlar or aramid yarn that takes the pulling force during installation.
   - Outer jacket — the final PVC or polyethylene sheath.

   Characteristics
   - Very high bandwidth, terabits per second with WDM.
   - Very low attenuation, about 0.2 dB/km at 1550 nm, so repeaters can be 80–100 km apart.
   - Completely immune to electromagnetic interference and crosstalk, because it carries light not electricity.
   - Very secure — tapping the fiber disturbs the signal and is easily detected.
   - Light, thin and does not corrode.
   - Electrically isolated, so it is safe near high-voltage lines.
   - Drawbacks: the glass is brittle, splicing needs skilled work and a fusion splicer, and the equipment cost is higher than copper.

5. **Write down the Working principle of Optical Fibre.** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 649 (ET: BUET)]*

Answer:

   The working principle is total internal reflection.

   - The core has a higher refractive index (n1) than the cladding (n2). When light travelling in the core hits the boundary at an angle greater than the critical angle, none of it passes into the cladding — all of it is reflected back into the core.
   ```
   Critical angle:  θc = sin⁻¹ (n2 / n1)
   Condition for total internal reflection:  θ > θc  and  n1 > n2
   ```
   - Because of this the light keeps bouncing along the fiber and travels many kilometres with very little loss, even around gentle bends.
   - Only rays entering within the acceptance cone are guided. This is measured by the numerical aperture:
   ```
   NA = √(n1² − n2²)
   ```

   Working steps
   - The electrical signal is converted to light by an LED or a laser diode at the transmitter.
   - The light is modulated — usually simple on-off keying, where light on is 1 and light off is 0.
   - The light travels down the core by total internal reflection.
   - At the far end a photodiode (PIN or APD) converts the light back into an electrical signal.
   - For long links, optical amplifiers such as EDFA or regenerators are placed along the route to make up for attenuation.

6. **Define the attenuation and dispersion in an optical fiber. Draw the block diagram of a long-haul optical fiber communication system.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*

Answer:

   Attenuation
   - Attenuation is the loss of optical power as the signal travels along the fiber, measured in dB/km.
   ```
   Attenuation (dB) = 10 log10 (Pin / Pout)
   ```
   - Causes: absorption by impurities such as OH ions, Rayleigh scattering from tiny density variations in the glass, and bending losses at macro and micro bends.
   - It limits how far the signal can go before it must be amplified. Typical values are 0.2 dB/km at 1550 nm and 0.35 dB/km at 1310 nm.

   Dispersion
   - Dispersion is the spreading of the light pulse as it travels, so that a narrow pulse arrives wider than it was sent.
   - Types: modal dispersion, where different modes take different path lengths in multimode fiber; chromatic dispersion, where different wavelengths travel at different speeds; and polarisation mode dispersion.
   - Effect: adjacent pulses overlap, which is intersymbol interference. This limits the bit rate and the distance, and is expressed as the bandwidth-distance product in MHz·km.

   Block diagram of a long-haul system

```mermaid
flowchart LR
    IN["Electrical input"] --> DRV["Driver circuit"]
    DRV --> SRC["Optical source<br/>(laser diode)"]
    SRC --> C1["Connector / coupler"]
    C1 --> F1["Optical fiber cable"]
    F1 --> AMP["Optical amplifier (EDFA)<br/>or regenerator"]
    AMP --> F2["Optical fiber cable"]
    F2 --> DET["Photodetector<br/>(PIN / APD)"]
    DET --> AMP2["Amplifier + equaliser"]
    AMP2 --> OUT["Electrical output"]
```

   - The driver converts the electrical data into a current that switches the laser. The optical amplifier boosts the light directly without converting it back to electricity, which is why EDFAs made long submarine links possible.

7. **Define the principle of data transmission through the fiber optic cable.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*

Answer:

   - Data is carried as pulses of light instead of electrical voltage. The principle that keeps the light inside the fiber is total internal reflection.
   - The core has a higher refractive index than the cladding. Light striking the core-cladding boundary at an angle greater than the critical angle is reflected entirely back into the core, so it is guided down the fiber.
   ```
   n1 > n2      and      θc = sin⁻¹ (n2 / n1)
   ```
   - Data encoding is normally on-off keying: light present means binary 1, light absent means binary 0. The laser switches billions of times per second.
   - Transmission steps: electrical data → laser or LED converts it to light → light travels by total internal reflection → optical amplifiers restore power on long routes → photodiode converts the light back to an electrical signal → the receiver circuit regenerates the bits.
   - Many wavelengths can be sent down the same fiber at the same time using WDM, which multiplies the capacity without laying more cable.

8. **How can you do fix the signal attenuation problems?** *[BOF Assistant Programmer 2022 compact it 734 (ET: MIST)]*

Answer:

   - Use repeaters or regenerators, which receive the weak signal, decode it and transmit a fresh clean copy. In fiber, an EDFA optical amplifier boosts the light directly without converting it to electricity.
   - Use amplifiers on analog links, but note that an amplifier boosts the noise as well, so digital regeneration is preferred.
   - Choose a lower-loss medium — optical fiber at 0.2 dB/km instead of copper, or a thicker gauge copper cable with less resistance.
   - Keep the cable within its rated length. For example UTP Ethernet is limited to 100 m, so a switch or repeater must be added beyond that.
   - Operate at the wavelength or frequency where the medium has least loss, such as the 1550 nm window in silica fiber.
   - Reduce connectors, splices and sharp bends, since each one adds a fixed loss. Use fusion splices rather than mechanical ones.
   - Use good quality connectors and keep them clean, because dust on a fiber end face is a common cause of sudden loss.
   - Increase the transmit power or use a more sensitive receiver, within the power budget and eye-safety limits.
   - Shield and ground copper cables properly to cut interference, and keep them away from motors and power lines.
   - Design with a power budget: transmitter power minus receiver sensitivity must exceed the total loss plus a safety margin, usually 3 dB.

9. **Where are the low loss transmission windows of silicon based optical fiber and Which window is the most popular in communication and wave. Draw diagram of a long haul WDM Transmission system.** *[BTCL Assistant Manager (Technical) 2021 compact it 765 (ET: BUET)]*

Answer:

   Low-loss transmission windows of silica fiber

| Window | Wavelength | Typical attenuation | Note |
|---|---|---|---|
| 1st | 850 nm | about 3 dB/km | Cheap LED sources, short-distance multimode LAN |
| 2nd | 1310 nm | about 0.35 dB/km | Zero chromatic dispersion point |
| 3rd | 1550 nm | about 0.20 dB/km | Lowest loss, and the EDFA works here |

   - The most popular window for long-haul communication is 1550 nm, because it has the minimum attenuation of the three and because the erbium-doped fiber amplifier operates in this band. It is the C band, roughly 1530–1565 nm, and WDM systems are built around it.
   - The high-loss region between the windows is caused by the OH (water) absorption peak near 1385 nm. Modern low-water-peak fiber removes it and allows the whole 1260–1625 nm range to be used.

   Long-haul WDM transmission system

```mermaid
flowchart LR
    T1["Tx λ1"] --> MUX["WDM<br/>multiplexer"]
    T2["Tx λ2"] --> MUX
    T3["Tx λn"] --> MUX
    MUX --> BA["Booster<br/>amplifier"]
    BA --> F1["Fiber span"]
    F1 --> LA["Line amplifier<br/>(EDFA) every 80-100 km"]
    LA --> F2["Fiber span"]
    F2 --> PA["Pre-amplifier"]
    PA --> DEMUX["WDM<br/>demultiplexer"]
    DEMUX --> R1["Rx λ1"]
    DEMUX --> R2["Rx λ2"]
    DEMUX --> R3["Rx λn"]
```

   - Each transmitter uses a different wavelength. The multiplexer combines them onto one fiber, EDFAs amplify all wavelengths together along the route, and the demultiplexer separates them again at the far end. A dispersion compensation module is normally added at each amplifier site.

10. **A 1550nm fiber optic transmission Link if of 50km length without repeating with a signal mode fiber having loss of 0.2dB/km. The fiber is joined ever 2km with conductor each with 0.5dB loss. Determine the minimum average power which should be lunched in to the fiver in order to Tarantion an average optical power level of 10 micro-watts at the receiver.** *[BTCL Assistant Manager (Technical) 2021 compact it 766 (ET: BUET)]*

Answer:

    Given
    ```
    Link length          = 50 km
    Fiber loss           = 0.2 dB/km
    Section length       = 2 km, joined by connectors
    Connector loss       = 0.5 dB each
    Required received power = 10 µW
    ```

    Step 1 — fiber attenuation over the whole link
    ```
    Fiber loss = 50 × 0.2 = 10 dB
    ```

    Step 2 — number of connectors
    ```
    50 km ÷ 2 km = 25 sections
    Joints between 25 sections = 25 − 1 = 24 connectors
    Connector loss = 24 × 0.5 = 12 dB
    ```

    Step 3 — total link loss
    ```
    Total loss = 10 + 12 = 22 dB
    ```

    Step 4 — receiver power in dBm
    ```
    Pr(dBm) = 10 log10 (10 µW / 1 mW)
            = 10 log10 (0.01)
            = -20 dBm
    ```

    Step 5 — minimum launch power
    ```
    Pt(dBm) = Pr(dBm) + total loss
            = -20 + 22
            = 2 dBm
    ```

    Step 6 — convert to watts
    ```
    Pt = 10^(2/10) mW = 1.585 mW ≈ 1.58 mW
    ```

    Minimum average launch power = 2 dBm ≈ 1.58 mW

    - If the question is read as having a connector at the end of every 2 km section, that is 25 connectors and 12.5 dB, giving a total loss of 22.5 dB and a launch power of 2.5 dBm ≈ 1.78 mW. State the assumption you use.

11. **কোন মাধ্যমে আলোর Pulse ব্যবহৃত হয়?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*

Answer:

    - Optical fiber cable.
    - In optical fiber, data is carried as pulses of light rather than as electrical signals. Light present means binary 1 and light absent means binary 0.
    - The light is produced by an LED or a laser diode and is guided along the glass core by total internal reflection, because the core has a higher refractive index than the cladding.
    - Infrared wireless links also use light pulses, but through free space rather than a guided medium.

12. **What is 3dB?** *[BTRC Assistant Director (Technical) 2019 compact it 1145-1146 (ET: N/A)]*

Answer:

    - The decibel is a logarithmic way of comparing two power levels.
    ```
    Gain or loss in dB = 10 log10 (Pout / Pin)
    ```
    - 3 dB is the half-power point. A loss of 3 dB means the power has fallen to half; a gain of 3 dB means the power has doubled.
    ```
    10 log10 (2)   = +3.01 dB   → power doubled
    10 log10 (0.5) = -3.01 dB   → power halved
    ```
    - 3 dB bandwidth (also called the cut-off frequency or half-power bandwidth) is the range of frequencies over which the output power stays above half of its maximum. It is the standard way to state the bandwidth of a filter, an amplifier or an antenna.
    - In a fiber power budget, a 3 dB margin is normally kept as a safety reserve for ageing, repairs and extra splices.
    - Useful shortcuts: 3 dB = ×2, 10 dB = ×10, 20 dB = ×100, and 0 dBm = 1 mW.

13. **From single mode fiber and multimode fiber which one is suitable for LAN?** *[NWPGCL Assistant Engineer (CSE) 2019 compact it 1153 (ET: RUET)]*

Answer:

    Multimode fiber is suitable for a LAN.

    Reasons
    - A LAN covers only a few hundred metres, and multimode easily covers that distance, so the extra reach of single-mode is not needed.
    - Its core is much wider (50 or 62.5 µm against 8–10 µm), so alignment is easier, connectors and splices are cheaper, and installation is faster.
    - It can use a cheap LED or VCSEL source instead of a precision laser, which makes the transceiver several times cheaper.
    - Total cost of ownership is much lower for the short links inside a building, between floors or within a data centre.

    Where single-mode is used
    - Long-haul links, metro backbones, submarine cables and campus links beyond about 2 km, because it has no modal dispersion and much lower attenuation.

| Point | Multimode | Single-mode |
|---|---|---|
| Core diameter | 50 or 62.5 µm | 8–10 µm |
| Light source | LED or VCSEL | Laser diode |
| Distance | Up to about 550 m at 1 Gbps | Tens to hundreds of km |
| Dispersion | Modal dispersion present | No modal dispersion |
| Cost | Lower | Higher |
| Typical use | LAN, data centre, building backbone | WAN, metro, submarine |

## Network Services (DHCP, NAT) (11)

1. **What is the DHCP in computer networking?** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 405 (ET: N/A)]*

Answer:

   - DHCP stands for Dynamic Host Configuration Protocol. It is an application-layer protocol that gives a host its IP configuration automatically when it joins a network.
   - It supplies the IP address, subnet mask, default gateway, DNS server address and the lease time, so nothing has to be typed by hand.
   - It runs over UDP. The server listens on port 67 and the client uses port 68.
   - The exchange is DORA — Discover, Offer, Request, Acknowledge.
   - The address is given on lease for a fixed period. The client renews it at 50 percent of the lease time; if the lease expires the address goes back to the pool and can be reused.
   - Benefits: no manual configuration, no duplicate address conflicts, efficient reuse of a limited address pool, and central control of settings.

2. **What is the NAT in Computer networking?** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 405 (ET: N/A)]*

Answer:

   - NAT stands for Network Address Translation. It is the technique of changing the IP address inside a packet header as it passes through a router, so that many private hosts can share one or a few public IP addresses.
   - It was created to deal with the shortage of IPv4 addresses. Private ranges such as 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16 are not routable on the internet, so the router rewrites them into a public address on the way out and restores them on the way back.
   - The router keeps a translation table so it knows which reply belongs to which inside host.

   Types
   - Static NAT — one private address is permanently mapped to one public address. Used for a server that must be reachable from outside.
   - Dynamic NAT — private addresses are mapped to any free address from a public pool.
   - PAT (Port Address Translation), also called NAT overload — many private addresses share one public address, and the different sessions are separated by the source port number. This is what every home router does.

   - Advantages: saves public addresses and hides the internal network. Disadvantages: breaks true end-to-end connectivity, complicates VoIP, gaming and IPsec, and adds processing delay. IPv6 does not need NAT at all.

3. **NAT Stands for __________?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*

Answer:

   - NAT stands for Network Address Translation.
   - It translates private IP addresses into public IP addresses at the router, so that many internal hosts can reach the internet through one public address.

4. **Which two services are required to enable a computer to receive dynamic IP address and access internet using domain names?** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 634 (ET: N/A)]*

Answer:

   - DHCP (Dynamic Host Configuration Protocol) — gives the computer its IP address, subnet mask, default gateway and DNS server address automatically when it joins the network.
   - DNS (Domain Name System) — translates a domain name such as www.google.com into the IP address the computer needs to open the connection.

   - The two work together: DHCP hands the client the address of the DNS server, and the client then uses DNS to resolve every name it types. Without DHCP the settings must be entered by hand; without DNS the user would have to remember IP addresses.

5. **What is DHCP Server and why it is needed in a computer network.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 670 (ET: N/A)]*

Answer:

   DHCP server
   - A DHCP server is the machine or service that holds a pool of IP addresses and hands them out to clients on request, together with the subnet mask, default gateway, DNS server and lease time.
   - It listens on UDP port 67 and answers the client on port 68. It also stores the binding of each address to a client, so the same address is not given twice.

   Why it is needed
   - Manual configuration of hundreds of PCs is slow and error prone. DHCP configures every host automatically in a second.
   - It prevents duplicate IP address conflicts, because the server tracks which addresses are in use.
   - It reuses a limited address pool. A laptop that leaves the network releases its address after the lease expires, and another device can take it.
   - It supports mobility. A laptop moving between floors or offices gets a correct address for the new subnet automatically.
   - It gives central control. Changing the DNS server or gateway for the whole network means editing one setting on the server, not visiting every PC.
   - Reserved or static mappings can still be made by MAC address for printers and servers that need a fixed address.

6. **(b) Explain the message flow between a DHCP server and client. Show necessary timing diagram.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 799 (ET: N/A)]*

Answer:

   The exchange has four messages, remembered as DORA.

```mermaid
sequenceDiagram
    participant C as DHCP Client
    participant S as DHCP Server
    C->>S: 1. DHCPDISCOVER (broadcast 255.255.255.255, src 0.0.0.0)
    S->>C: 2. DHCPOFFER (offers an IP, mask, gateway, DNS, lease)
    C->>S: 3. DHCPREQUEST (broadcast, accepts one offer)
    S->>C: 4. DHCPACK (confirms, lease starts)
```

   - DHCPDISCOVER — the client has no address yet, so it sends a broadcast to 255.255.255.255 with source 0.0.0.0, asking any DHCP server on the link to answer.
   - DHCPOFFER — each server that hears it replies with a proposed IP address, subnet mask, default gateway, DNS server and lease time.
   - DHCPREQUEST — the client picks one offer, usually the first, and broadcasts its choice. The broadcast tells the other servers to withdraw their offers.
   - DHCPACK — the chosen server confirms, records the binding, and the lease begins. If the address is no longer free it sends DHCPNAK instead and the client starts again.

   Lease renewal timers
   - At T1, which is 50 percent of the lease, the client unicasts a DHCPREQUEST to renew.
   - At T2, which is 87.5 percent of the lease, if there is still no reply it broadcasts a request to any server (rebinding).
   - If the lease expires with no answer, the client gives up the address and restarts with DHCPDISCOVER.
   - DHCPRELEASE is sent when the client shuts down cleanly, returning the address to the pool.
   - If the server is on another subnet, a DHCP relay agent on the router forwards the broadcast to it, because routers do not pass broadcasts.

7. **What is APIPA?** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 840 (ET: N/A)]*

Answer:

   - APIPA stands for Automatic Private IP Addressing. It is the fallback used by a host when it asks for a DHCP address and no DHCP server answers.
   - The host then gives itself an address from the range 169.254.0.1 to 169.254.255.254, with subnet mask 255.255.0.0 (169.254.0.0/16).
   - Before using it, the host sends an ARP request to check that no other device on the link already holds that address. If there is a clash it picks another one.
   - It sets no default gateway and no DNS server, so the host can talk only to other devices on the same link. There is no internet access.
   - The host keeps trying to reach a DHCP server in the background, usually every five minutes, and switches to a proper address as soon as one replies.
   - Practical use: it lets two PCs connected by a single cable communicate with no server. Seeing a 169.254.x.x address in ipconfig is the classic sign that the DHCP server or the link to it has failed.

8. **What do you mean by DHCP server? Explain the benefits of using dedicated DHCP server. Briefly describe the main benefits of using IPv6 protocol.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 914 (ET: N/A)]*

Answer:

   DHCP server
   - A DHCP server is the service that holds a pool of IP addresses and leases them to clients automatically, along with the subnet mask, default gateway, DNS server and lease time. It uses UDP port 67 and answers clients on port 68.

   Benefits of a dedicated DHCP server
   - Central management — every scope, reservation and option for the whole organisation is configured in one place.
   - Better performance and reliability — a dedicated machine is not competing with routing or file-serving work, so it answers quickly even in a large network.
   - Redundancy and failover — two dedicated servers can split the scope or run in a failover pair, so addressing survives a server failure.
   - Large address pools and many scopes for many VLANs, which a small router-based DHCP service cannot handle.
   - Detailed logging and auditing — which MAC held which address at which time, which matters for security investigations.
   - Integration with DNS (dynamic DNS update) and with Active Directory, and easy MAC-based reservations for printers and servers.
   - Fine-grained options — TFTP server for PXE boot, NTP server, vendor-specific options for IP phones.

   Main benefits of IPv6
   - A vastly larger address space, 128 bits, which ends the address shortage and removes the need for NAT.
   - Simpler fixed 40-byte header with no checksum, so routers forward packets faster.
   - Stateless address auto-configuration (SLAAC), where a host builds its own address from the router advertisement without any server.
   - IPsec support designed into the protocol, giving authentication and encryption as a standard feature.
   - No broadcast; multicast and anycast are used instead, which cuts wasted traffic and blocks broadcast amplification attacks.
   - Better QoS through the Traffic Class and Flow Label fields.
   - True end-to-end connectivity, which restores VoIP, gaming and peer-to-peer applications that NAT used to break.
   - More efficient routing through hierarchical addressing and route aggregation.

9. **১৬. DHCP uses UDP port _____ for sending data to the server.** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 942 (ET: N/A)]*

Answer:

   - Port 67.
   - The DHCP server listens on UDP port 67, so every message the client sends to the server — DISCOVER, REQUEST, RELEASE — goes to destination port 67.
   - The client uses UDP port 68, and the server sends OFFER and ACK back to that port.
   - UDP is used rather than TCP because the client has no IP address yet and must broadcast, and a connection handshake is not possible in that state.

10. **DHCP কি? DHCP কিভাবে কাজ করে লিখুন।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1043 (ET: DPI)]*

Answer:

    What DHCP is
    - DHCP is the Dynamic Host Configuration Protocol. It automatically gives a host its IP address, subnet mask, default gateway, DNS server address and lease time when the host joins a network.
    - It is an application-layer protocol running over UDP, with the server on port 67 and the client on port 68.

    How it works — the DORA process
    - Discover — the client has no address, so it broadcasts a DHCPDISCOVER to 255.255.255.255 with source address 0.0.0.0, asking for a server.
    - Offer — every DHCP server that hears the broadcast replies with a DHCPOFFER containing a free IP address and the other settings.
    - Request — the client chooses one offer and broadcasts a DHCPREQUEST naming that server, which also tells the other servers to release their reserved addresses.
    - Acknowledge — the chosen server replies with DHCPACK, records the binding and starts the lease. The client can now use the address.

    Lease management
    - The client tries to renew at 50 percent of the lease time by unicasting a request to the same server, and at 87.5 percent it broadcasts to any server.
    - DHCPRELEASE returns the address when the host shuts down. If the lease expires with no renewal, the address goes back to the pool.
    - If the DHCP server is on a different subnet, a relay agent on the router forwards the client's broadcast to it.

11. **Write the disadvantage of manual IP. Name the protocol of dynamic IP assigning. DHCP how works?** *[BTCL Assistant Manager (Technical) 2017 compact it 1255 (ET: N/A)]*

Answer:

    Disadvantages of manual (static) IP configuration
    - Very time consuming — every host must be configured by hand, which is impossible for hundreds of machines.
    - High risk of duplicate addresses, which knocks both devices off the network and is hard to trace.
    - Typing mistakes in the mask, gateway or DNS cause faults that are difficult to find.
    - Poor use of the address pool — an address stays reserved even when the device is switched off or removed.
    - No mobility. A laptop moving to another subnet has to be reconfigured every time.
    - Changing the DNS server or gateway means visiting every machine.
    - Needs a record of every assignment, and that record goes out of date quickly.

    Protocol for dynamic IP assignment
    - DHCP — Dynamic Host Configuration Protocol. Its predecessor was BOOTP, and the IPv6 version is DHCPv6.

    How DHCP works
    - Discover — the client broadcasts DHCPDISCOVER because it has no address yet.
    - Offer — a DHCP server replies with DHCPOFFER carrying a free address, subnet mask, gateway, DNS and lease time.
    - Request — the client broadcasts DHCPREQUEST to accept one particular offer.
    - Acknowledge — the server sends DHCPACK, records the binding and the lease starts.
    - The client renews at half the lease time, and releases the address on shutdown so it can be reused.

## Digital Modulation & Signal Processing (BPSK, QPSK) (11)

1. **Draw Bit Error Rate vs Signal to Noise Ratio curve of QPSK and BPSK.** *[NWPGCL Assistant Manager (ICT) 12.01.2024 compact it 293 (ET: BUET)]*

Answer:

```
   BER
   1e-1 |*
        | *
        |  *  \
   1e-2 |   *   \
        |    *    \
        |     *     \
   1e-3 |      *      \
        |       *       \
        |        *        \
   1e-4 |         *         \
        |          *          \
   1e-5 |           *           \
        |            *            \
   1e-6 |             *             \
        +---+---+---+---+---+---+---+---+---> Eb/N0 (dB)
            0   2   4   6   8  10  12  14

   *  = BPSK and QPSK  (the two curves lie on top of each other)
   \  = a weaker scheme such as non-coherent FSK, shown for comparison
```

   Key points to state with the graph
   - The BER of both BPSK and QPSK is given by the same expression:
   ```
   Pb = Q( √(2 Eb / N0) )
   ```
   - So when BER is plotted against Eb/N0 per bit, the BPSK and QPSK curves are identical and lie exactly on top of each other.
   - The curve falls very steeply. Around 9.6 dB the BER reaches 10⁻⁵, and one or two more decibels drops it by another order of magnitude. This is called the waterfall shape.
   - The difference between them is efficiency, not error performance. QPSK carries 2 bits per symbol instead of 1, so it gives double the bit rate in the same bandwidth, for the same energy per bit.
   - Caution: if the x axis is the symbol SNR (Es/N0) instead of Eb/N0, then QPSK needs 3 dB more than BPSK for the same BER, because each QPSK symbol carries two bits.
   - Higher schemes such as 8-PSK and 16-QAM sit to the right of these curves — they need more SNR for the same BER, which is the price of packing more bits into a symbol.

2. **What is baseband and passband frequency?** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 499 (ET: N/A)]*

Answer:

   Baseband
   - Baseband is the original frequency range of the signal as it comes from the source, before any modulation. It starts at or near 0 Hz.
   - Example: speech occupies about 300 Hz to 3.4 kHz; a digital signal from a computer is a square wave whose spectrum starts at DC.
   - Baseband transmission sends the signal in this original range directly on the medium, so only one signal can use the medium at a time. Ethernet on UTP is baseband, which is why the standard is called 10BASE-T.

   Passband
   - Passband is the band of frequencies around a high carrier frequency into which the baseband signal is shifted by modulation.
   - Example: an FM radio station shifts an audio baseband signal up to 88–108 MHz; Wi-Fi shifts data up to 2.4 GHz.
   - Passband transmission allows many signals to share the medium at the same time on different carriers, which is frequency division multiplexing. Cable TV and all radio links are passband, or broadband.

| Point | Baseband | Passband |
|---|---|---|
| Frequency range | Starts near 0 Hz | Centred on a high carrier frequency |
| Modulation | Not needed | Required |
| Channel needed | Low-pass channel | Band-pass channel |
| Signals on the medium | One at a time | Many at once, on different carriers |
| Example | Ethernet on UTP, digital data on a cable | FM radio, Wi-Fi, cable TV, mobile |

3. **অথবা, (ক) Low-pass Channel এবং Band-pass Channel এর মধ্যে উদাহরণসহ পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 628 (ET: N/A)]*

Answer:

| Point | Low-pass channel | Band-pass channel |
|---|---|---|
| Bandwidth range | From 0 Hz up to some frequency f | From f1 to f2, where f1 is well above 0 |
| Passes | Low frequencies including DC | Only the band between f1 and f2 |
| Signal sent | Baseband signal, unmodulated | Passband signal, must be modulated onto a carrier |
| Modulation | Not needed | Compulsory |
| Number of signals | One signal uses the whole channel | Many signals share the medium on different carriers (FDM) |
| Example | A dedicated UTP cable in Ethernet, a coaxial cable carrying one digital stream | Telephone line for a dial-up modem (300–3300 Hz), FM radio band, Wi-Fi channel, cable TV |

   - Why modulation becomes compulsory on a band-pass channel: a digital baseband signal has energy at and near 0 Hz, and a band-pass channel blocks that region. Modulation shifts the whole spectrum up into the band the channel actually passes.
   - Classic example to quote: a telephone line is a band-pass channel from 300 Hz to 3300 Hz. A computer's digital signal cannot go on it directly, so a modem modulates it onto a carrier inside that band, and the modem at the far end demodulates it back.

4. **What is modulation? Why is it necessary?** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 637 (ET: N/A)]*

Answer:

   What modulation is
   - Modulation is the process of changing one property of a high-frequency carrier wave — its amplitude, frequency or phase — according to the information signal, so that the information is carried on the carrier.
   - Analog modulation: AM, FM, PM. Digital modulation: ASK, FSK, PSK, QAM.

   Why it is necessary
   - Antenna size. An efficient antenna must be about one quarter of the wavelength. A 3 kHz audio signal has a wavelength of 100 km, needing a 25 km antenna, which is impossible. Shifted to 100 MHz the antenna is only about 75 cm.
   - Long distance transmission. A baseband signal attenuates very quickly. A high-frequency carrier travels much further through the air.
   - Multiplexing. Many signals can share the same medium at the same time if each is placed on a different carrier frequency. Without modulation all radio stations would overlap and none would be usable.
   - Matching the channel. A band-pass channel such as a telephone line blocks frequencies near 0 Hz, so a baseband digital signal cannot pass. Modulation moves it into the band the channel allows.
   - Noise immunity. FM and PSK are far more resistant to amplitude noise than a raw baseband signal.
   - Higher data rate in the same bandwidth. Multilevel schemes such as QAM pack several bits into one symbol.
   - Regulatory allocation. Spectrum is licensed in bands, and modulation places each service in its allotted band.

5. **Amplitude Modulation related problem. (Approximate)** *[NPCBL Executive Trainee (IT) 2022 compact it 644 (ET: BUET)]*

6. **Compare between (i) AM and ASK and (ii) FM and FSK considering modulation scheme, bandwith requirement, noise tolerance and circuit complexity.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*

Answer:

   (i) AM vs ASK

| Point | AM (Amplitude Modulation) | ASK (Amplitude Shift Keying) |
|---|---|---|
| Modulating signal | Analog and continuous | Digital, only 0 and 1 |
| Carrier amplitude | Varies continuously with the message | Takes only two fixed levels; often carrier on for 1, off for 0 |
| Bandwidth | BW = 2 × fm (twice the highest message frequency) | BW = (1 + d) × Nbaud, typically about the baud rate |
| Noise tolerance | Poor — noise directly changes amplitude | Poor for the same reason, but the receiver only has to decide between two levels, so it survives a little better |
| Circuit complexity | Simple transmitter and receiver | Simplest of all digital schemes |
| Typical use | AM broadcast radio | Optical fiber on-off keying, infrared remote, low-cost RF links |

   (ii) FM vs FSK

| Point | FM (Frequency Modulation) | FSK (Frequency Shift Keying) |
|---|---|---|
| Modulating signal | Analog and continuous | Digital, only 0 and 1 |
| Carrier frequency | Varies continuously around the centre frequency | Switches between two fixed frequencies, f1 for 1 and f2 for 0 |
| Bandwidth | Large; by Carson's rule BW = 2(Δf + fm) | BW ≈ (f2 − f1) + Nbaud, wider than ASK |
| Noise tolerance | Very good — noise affects amplitude, and the receiver ignores amplitude | Very good, much better than ASK |
| Circuit complexity | More complex than AM, needs a discriminator or PLL | More complex than ASK, needs two oscillators or a PLL |
| Typical use | FM broadcast radio, TV sound | Low-speed modems, caller ID, Bluetooth (GFSK), LoRa |

   - The common thread: AM and ASK are cheap but weak against noise, because the information sits in the amplitude, and that is exactly what noise attacks. FM and FSK spend more bandwidth and more circuitry to put the information in the frequency, which noise leaves alone.

7. **What are the advantages of PSK and explain why coherent detection is necessary for demodulating the PSK signal?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*

Answer:

   Advantages of PSK
   - Best noise immunity of the basic schemes. The information is in the phase, while most channel noise attacks the amplitude, so PSK gives a much lower BER than ASK at the same SNR.
   - Constant envelope. The amplitude never changes, so the power amplifier can be driven at saturation, which is efficient and important for battery-powered and satellite transmitters.
   - Good bandwidth efficiency. It needs less bandwidth than FSK for the same bit rate.
   - Easy to extend to multilevel. QPSK, 8-PSK and 16-PSK carry 2, 3 and 4 bits per symbol, raising the data rate without extra bandwidth.
   - BPSK is the most robust digital scheme there is, which is why deep-space and satellite control links use it.
   - It combines naturally with amplitude to give QAM, the basis of modern Wi-Fi, LTE and cable modems.

   Why coherent detection is necessary
   - Phase is a relative quantity. There is no absolute reference for "0 degrees" in a received wave, so the receiver cannot tell what the phase is unless it has a reference to measure it against.
   - Coherent detection means the receiver locally regenerates a carrier that is exactly the same frequency and phase as the transmitter's carrier, usually with a phase-locked loop or a Costas loop, and multiplies the incoming signal by it. Only then does the phase difference become a measurable voltage.
   - An envelope detector is useless here, because the envelope of a PSK signal is constant — all the information is in the phase, and an amplitude detector sees nothing changing.
   - Without a correct phase reference the constellation rotates and the decision boundaries move, so the bits are decoded wrongly.
   - Cost of this: the receiver is more complex, and it suffers from phase ambiguity — the recovered carrier may lock 180° out of phase, inverting every bit.
   - The practical fix is DPSK (Differential PSK), where the data is encoded in the change of phase from one symbol to the next. The previous symbol becomes the reference, so no absolute carrier recovery is needed. The price is about 1–3 dB worse BER and errors that come in pairs.

8. **Draw the constellation diagram of QPSK, 8-PSK and 32-QAM. Why these multilevel signals prefereed and what are the challenges for multilevel modulation?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*

Answer:

   Constellation diagrams

```
 QPSK  (4 points, 2 bits/symbol)      8-PSK  (8 points, 3 bits/symbol)
          Q                                      Q
          |                                  *   |   *
     *    |    *                                \ | /
          |                               *  ----+----  *
   -------+------- I                              / | \
          |                                  *   |   *
     *    |    *                                     I
   all points on one circle             all 8 points on one circle,
   phases 45,135,225,315                phases 45 apart


 32-QAM  (32 points, 5 bits/symbol) — a 6x6 square with the 4 corners removed
                    Q
          .   *  *  *  *   .
          *   *  *  *  *   *
          *   *  *  *  *   *
     -----+------------------+----- I
          *   *  *  *  *   *
          *   *  *  *  *   *
          .   *  *  *  *   .
      ( .  = corner point removed, so 36 - 4 = 32 points )
```

   Why multilevel signals are preferred
   - More bits per symbol. QPSK carries 2, 8-PSK carries 3 and 32-QAM carries 5 bits in one symbol, so the bit rate rises without any extra bandwidth.
   ```
   Bit rate = baud rate × log2(L)
   ```
   - Bandwidth is expensive and licensed, so squeezing more bits into the same spectrum saves money.
   - Higher spectral efficiency in bits per second per hertz, which is what modern Wi-Fi, LTE, 5G, DSL and cable modems depend on.
   - Adaptive modulation becomes possible: the link uses 256-QAM when the signal is strong and falls back to QPSK when it weakens, so the connection stays up instead of dropping.

   Challenges of multilevel modulation
   - Points sit closer together, so a smaller amount of noise pushes a symbol across the decision boundary. Each step up needs roughly 3–6 dB more SNR for the same BER.
   - The receiver must recover the carrier phase very accurately, and any phase noise rotates the whole constellation.
   - QAM has a varying envelope, so the power amplifier must stay linear. A linear amplifier is less efficient and runs hotter, which matters on battery devices.
   - Sensitive to I/Q imbalance, timing jitter, frequency offset and non-linear distortion, all of which blur the constellation.
   - Needs strong forward error correction and equalisation to work at a usable BER.
   - Practical result: high-order QAM works only at short range with a clean signal, which is why a device close to the router sees 256-QAM and one far away falls back to QPSK.

9. **a) What is QAM? Explain it.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1030 (ET: N/A)]*

Answer:

   - QAM stands for Quadrature Amplitude Modulation. It changes the amplitude AND the phase of the carrier at the same time, so it is a combination of ASK and PSK.
   - Two carriers of the same frequency but 90 degrees apart are used — one is called I (in-phase, a cosine) and the other Q (quadrature, a sine). Each is amplitude-modulated by half of the data, and the two are added together.
   ```
   s(t) = I(t) cos(2πfc t) − Q(t) sin(2πfc t)
   ```
   - Because the two carriers are orthogonal, the receiver can separate them again perfectly, so two independent streams travel in the bandwidth of one.
   - The constellation diagram shows every possible symbol as a point on the I-Q plane. The distance of a point from the origin is its amplitude and the angle is its phase.
   - Bits per symbol: 16-QAM carries 4 bits, 64-QAM carries 6, 256-QAM carries 8, and 1024-QAM carries 10.
   ```
   Bit rate = baud rate × log2(L)
   ```
   - Advantage: very high spectral efficiency, so a large data rate fits in a small bandwidth.
   - Disadvantage: as the order rises the points crowd together and the scheme needs a high SNR and a linear amplifier.
   - Used in Wi-Fi, LTE and 5G, digital TV (DVB), cable modems (DOCSIS) and ADSL.

10. **b) Draw diagram for 16 QAM having? (i) 3 amplitudes, 12 phases (ii) 4 amplitudes, 8 phases** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1030-1031 (ET: N/A)]*

Answer:

    (i) 16-QAM with 3 amplitudes and 12 phases — the standard rectangular 4 × 4 constellation

```
                    Q
            +3  *   *   *   *
            +1  *   *   *   *
        --------+---+---+---+-------- I
            -1  *   *   *   *
            -3  *   *   *   *
               -3  -1  +1  +3
```

    Counting the amplitudes and phases
    ```
    The 16 points are at ( ±1, ±1 ), ( ±1, ±3 ), ( ±3, ±1 ), ( ±3, ±3 ).

    Amplitude = √(I² + Q²)
      4 inner points (±1, ±1)  → √2     ← amplitude 1
      8 middle points (±1,±3) and (±3,±1) → √10  ← amplitude 2
      4 outer points (±3, ±3)  → √18    ← amplitude 3
    So there are 3 distinct amplitudes.

    Phase = tan⁻¹(Q / I)
      the 4 inner and the 4 outer points share the same 4 phases: 45, 135, 225, 315
      the 8 middle points give 8 more phases: 18.4, 71.6, 108.4, 161.6, 198.4, 251.6, 288.4, 341.6
    So there are 4 + 8 = 12 distinct phases.
    ```

    (ii) 16-QAM with 4 amplitudes and 8 phases — a circular (polar) constellation

```
                     Q
              *      *      *
                \    |    /
          *  ----+---+---+----  *
                /    |    \
              *      *      *
                     I

      8 radial directions, spaced 45 degrees apart.
      On each direction two points are placed, at different radii,
      and across the whole constellation four distinct radii are used.
      8 phases x 2 points = 16 symbols, with 4 amplitude levels.
```

    - The first form is used in practice because the rectangular grid is easy to generate with two independent I and Q amplitude modulators, and easy to decide at the receiver.
    - The second form spreads the points more evenly on the circle, which can help on a channel with phase noise, but it is harder to build.
    - In both cases 16 symbols means log2(16) = 4 bits per symbol, so with a baud rate of 1000 the bit rate is 4000 bps.


11. **A net link utilizes 16QAM. If the underlying signal system operates at bound rate 2400 Baud. Calculate exact Corresponding data in bps.** *[RAKUB Assistant Network Engineer 05-06-2026]*

    Answer: Given:
    - Modulation scheme: 16-QAM (Quadrature Amplitude Modulation with 16 distinct signal states, M = 16)
    - Baud rate (Symbol rate), S = 2400 Baud (symbols/sec)

    - Calculation:
      Number of bits per symbol (n):
      n = log2(M) = log2(16) = 4 bits per symbol (or baud)

      Data rate in bits per second (R):
      R = Baud Rate * n
      R = 2400 * 4
      R = 9600 bps (or 9.6 kbps)

    - Result:
      The exact corresponding data rate is 9600 bps.

## Email Architecture & Protocols (SMTP, POP3, IMAP) (10)

1. **Sinthia wants to send an email to her friend (Afsana). He sends the email through application and transport layer.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1323 (ET: DU)]*
   * (a) Mention the protocol of application layer and transport layer.
   * (b) Write down the steps of Mail transfer from Afsana to Sinthia.

Answer:

   (a) Protocols used

| Layer | Protocol | Work it does |
|---|---|---|
| Application | SMTP (port 25, 587, 465) | Sends the mail from the client to the server, and from server to server |
| Application | POP3 (port 110, 995) or IMAP (port 143, 993) | Downloads or reads the mail from the receiver's mailbox |
| Application | DNS (port 53) | Finds the MX record, which names the mail server of the destination domain |
| Transport | TCP | Carries all of the above reliably. SMTP, POP3 and IMAP all run over TCP, never UDP |

   - TCP is used because an email must arrive complete and in order. A lost byte would corrupt the message, so the reliability, ordering and retransmission of TCP are essential.

   (b) Steps of mail transfer

```mermaid
flowchart LR
    UA1["Afsana<br/>User Agent"] --> MS1["Afsana's mail server<br/>(sender side)"]
    MS1 --> DNS["DNS lookup<br/>MX record of Sinthia's domain"]
    DNS --> MS1
    MS1 --> MS2["Sinthia's mail server<br/>(receiver side)"]
    MS2 --> MB["Sinthia's mailbox"]
    MB --> UA2["Sinthia<br/>User Agent"]
```

   - Step 1 — Afsana composes the mail in her user agent (Gmail app, Outlook or a browser) and presses send.
   - Step 2 — the user agent opens a TCP connection to Afsana's own mail server and pushes the message to it using SMTP.
   - Step 3 — Afsana's mail server reads the domain part of Sinthia's address and asks DNS for the MX record of that domain, which returns the name and then the IP address of Sinthia's mail server.
   - Step 4 — Afsana's server opens a TCP connection on port 25 to Sinthia's mail server and transfers the message with SMTP. If the far server is busy the message waits in a queue and is retried.
   - Step 5 — Sinthia's mail server accepts the message and places it in Sinthia's mailbox.
   - Step 6 — when Sinthia opens her mail client, it fetches the message from the mailbox using POP3 (download and usually delete) or IMAP (keep on the server and stay in sync).

   - Note the direction rule: SMTP is a push protocol and is used for every hop up to the receiver's mailbox. POP3 and IMAP are pull protocols and are used only for the last step, from the mailbox to the reader.

2. **Difference between: (i) SMTP and SNMP (ii) HTTP and HTTPs** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 550 (ET: BIBM)]*

Answer:

   (i) SMTP vs SNMP

| Point | SMTP | SNMP |
|---|---|---|
| Full form | Simple Mail Transfer Protocol | Simple Network Management Protocol |
| Purpose | Sends email between clients and mail servers | Monitors and manages network devices |
| Transport and port | TCP, port 25 (also 587 and 465) | UDP, port 161 for queries and 162 for traps |
| Parties involved | Mail client and mail servers | Manager (NMS) and agents on routers, switches, servers |
| What it carries | The email message itself | Device statistics such as CPU, interface traffic, errors, and alerts |
| Operations | HELO, MAIL FROM, RCPT TO, DATA, QUIT | GET, GETNEXT, SET, TRAP, INFORM |
| Reliability | Reliable, since TCP is used | Best effort, since UDP is used, so monitoring never adds load |

   (ii) HTTP vs HTTPS

| Point | HTTP | HTTPS |
|---|---|---|
| Full form | HyperText Transfer Protocol | HTTP Secure |
| Port | 80 | 443 |
| Encryption | None, data travels in plain text | Encrypted with SSL/TLS |
| Security | Anyone on the path can read or alter the data | Gives confidentiality, integrity and server authentication |
| Certificate | Not needed | Needs an SSL/TLS certificate from a CA |
| Browser display | Marked "Not secure" | Padlock icon |
| Speed | Slightly faster, no handshake | A small handshake cost, now negligible with TLS 1.3 and HTTP/2 |
| Use | Obsolete for real sites | Required for login, payment, and in practice for every site today |

3. **Which protocol is used for email received?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*

Answer:

   - POP3 (Post Office Protocol version 3) and IMAP (Internet Message Access Protocol) are the protocols used to receive email.
   - POP3 uses TCP port 110, or 995 with SSL. It downloads the mail to the local device and normally deletes it from the server.
   - IMAP uses TCP port 143, or 993 with SSL. It keeps the mail on the server and synchronises folders, read status and flags across all devices.
   - SMTP is not the answer here — SMTP is only for sending mail, on port 25.

4. **(a) Distinguish the purpose of SMTP and IMAP in email communication.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 688 (ET: N/A)]*

Answer:

| Point | SMTP | IMAP |
|---|---|---|
| Full form | Simple Mail Transfer Protocol | Internet Message Access Protocol |
| Purpose | Sending mail — from the client to the server, and from server to server | Reading mail — from the server mailbox to the client |
| Direction | Push | Pull |
| Port | 25, and 587 or 465 for client submission | 143, or 993 with SSL |
| Where mail is stored | Does not store, it only transfers | Mail stays on the server |
| Multiple devices | Not applicable | Fully synchronised across phone, laptop and web |
| Folders and flags | No concept of folders | Supports folders, read/unread flags, search on the server |
| Offline use | Not applicable | Works with a local cache, then syncs |

   - Working relation: SMTP carries the message all the way into the recipient's mailbox; IMAP is used only for the final step when the recipient opens the mailbox and reads it. The two are complementary, not alternatives.

5. **Email এর ক্ষেত্রে CC এবং BCC এর অর্থ কি বুঝায়?** *[BPSC Computer Operator 2021 compact it 780 (ET: N/A)]*

Answer:

   - CC stands for Carbon Copy. A copy of the mail is sent to these addresses, and every recipient can see who was put in the CC field. It is used to keep someone informed when the mail is not directly addressed to them.
   - BCC stands for Blind Carbon Copy. A copy is also sent to these addresses, but nobody else can see them. Recipients in the To and CC fields do not know that a BCC recipient exists, and BCC recipients cannot see each other.

| Field | Who sees the address | Typical use |
|---|---|---|
| To | Everyone | The main recipient, the person expected to act |
| CC | Everyone | People who need to know but are not expected to act |
| BCC | Only the sender | Privacy, or sending a notice to a large list |

   - The names come from the carbon paper once placed between sheets in a typewriter to make a duplicate copy.
   - Practical rule: use BCC when mailing a large list, so that no recipient's address is exposed to the others.

6. **Which of the following is correct email formate? (a) compact@webmail.com (b) compact@webmail@com (c) compact.webmail.com (d) None** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*

Answer:

   - (a) compact@webmail.com
   - A valid email address has the form localpart@domain — a user name, then exactly one @ sign, then the domain name.
   - (b) is wrong because it has two @ signs; only one is allowed.
   - (c) is wrong because it has no @ at all, so it is a domain name, not an email address.

7. **E-mail পাঠানো এবং রিসিভ করার জন্য একটি করে প্রোটোকলের নাম লিখ?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 866 (ET: BUET)]*

Answer:

   - For sending email: SMTP (Simple Mail Transfer Protocol), TCP port 25.
   - For receiving email: POP3 (Post Office Protocol version 3), TCP port 110. IMAP on port 143 is the other option for receiving.

8. **Which protocol provides e-mail facility amount different hosts?** *[BSEC Assistant Director (MIS) 2021 compact it 937 (ET: IBA)]*

Answer:

   - SMTP — Simple Mail Transfer Protocol.
   - It is the application-layer protocol that carries email between different hosts: from the sender's client to the sender's mail server, and then from that server to the recipient's mail server.
   - It runs over TCP on port 25, with 587 and 465 used for client submission.
   - Its command sequence is HELO or EHLO, MAIL FROM, RCPT TO, DATA and QUIT.
   - POP3 and IMAP only fetch mail from the recipient's own mailbox, so they do not transfer mail between hosts.

9. **ই-মেইল করার ক্ষেত্রে TO, CC ও BCC কোন ব্যবহার করা হয়?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 945 (ET: N/A)]*

Answer:

   - To — the main recipient of the mail, the person the message is actually addressed to and who is expected to act on it. Everyone can see this field.
   - CC (Carbon Copy) — people who should be kept informed but are not expected to act. Their addresses are visible to all recipients.
   - BCC (Blind Carbon Copy) — people who receive a copy without anyone else knowing. Their addresses are hidden from the To and CC recipients and from each other.

| Field | Meaning | Address visible to others | When to use |
|---|---|---|---|
| To | Direct recipient | Yes | Action is expected from this person |
| CC | Carbon copy | Yes | Only to keep informed |
| BCC | Blind carbon copy | No | Privacy, or a large mailing list |

   - Practical points: replying with Reply All goes to the To and CC recipients but never to the BCC list, and BCC is the correct way to mail many people without exposing their addresses to each other.

10. **(a) What is SMTP? How SMTP works?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1143 (ET: N/A)]*

Answer:

    What SMTP is
    - SMTP stands for Simple Mail Transfer Protocol. It is the application-layer protocol used to send email — from a client to its mail server, and from one mail server to another.
    - It runs over TCP, on port 25 for server-to-server transfer, and on 587 or 465 for a client submitting mail.
    - It is a push protocol and text based. It only sends mail; fetching mail from a mailbox is done by POP3 or IMAP.

    How SMTP works

```mermaid
sequenceDiagram
    participant C as Client / sending server
    participant S as Receiving mail server
    C->>S: TCP connection to port 25
    S->>C: 220 service ready
    C->>S: EHLO sender.com
    S->>C: 250 OK
    C->>S: MAIL FROM: <afsana@sender.com>
    S->>C: 250 OK
    C->>S: RCPT TO: <sinthia@receiver.com>
    S->>C: 250 OK
    C->>S: DATA
    S->>C: 354 start mail input
    C->>S: headers + body, ends with a single dot
    S->>C: 250 message accepted
    C->>S: QUIT
    S->>C: 221 closing connection
```

    - Connection — the sender opens a TCP connection to port 25 of the receiving server, which replies with code 220.
    - Handshake — the sender identifies itself with HELO or EHLO; EHLO also asks which extensions the server supports, such as STARTTLS and AUTH.
    - Envelope — MAIL FROM gives the sender address and RCPT TO gives each recipient. The server can reject a recipient here.
    - Message transfer — DATA begins the message; the headers and body follow and are ended by a line containing only a full stop.
    - Close — the server accepts with code 250 and the sender sends QUIT.
    - Before all this, the sending server queries DNS for the MX record of the recipient's domain to find which server to contact. If that server is unreachable the mail stays in the queue and delivery is retried for several days.

## Application Layer & Well-Known Port Numbers (6)

1. Full Form and Port Number – SSH, FTP, SMTP, DNS, IMAP. *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

Answer:

| Protocol | Full form | Port | Transport | Work |
|---|---|---|---|---|
| SSH | Secure Shell | 22 | TCP | Encrypted remote login and command execution |
| FTP | File Transfer Protocol | 21 control, 20 data | TCP | Transfers files between client and server |
| SMTP | Simple Mail Transfer Protocol | 25 (587, 465 for submission) | TCP | Sends email |
| DNS | Domain Name System | 53 | UDP for queries, TCP for zone transfer and large replies | Translates a domain name into an IP address |
| IMAP | Internet Message Access Protocol | 143 (993 with SSL) | TCP | Reads email kept on the server |

   - SSH replaced Telnet (port 23) because Telnet sends everything, including the password, in plain text.
   - FTP is unusual in using two ports: 21 carries the commands and 20 carries the file data in active mode.

2. **What is the port number used by DNS?** *[BBA Assistant Programmer 12.07.2025 compact it 1432 (ET: BUET)], [BCC Assistant Programmer 18.10.2025 compact it 1442 (ET: BCC)], [BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer:

   - DNS uses port 53.
   - It uses UDP port 53 for ordinary queries and replies, because a query and its answer are one small packet each and a TCP handshake would cost three extra packets.
   - It uses TCP port 53 when the reply is larger than 512 bytes and when a zone transfer between DNS servers is done, since those need reliable delivery.
   - DNS over TLS uses port 853 and DNS over HTTPS uses port 443.

3. **HTTPS এর পোর্ট নাম্বার কত?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer:

   - HTTPS uses TCP port 443.
   - Plain HTTP uses port 80. HTTPS is HTTP carried inside an SSL/TLS encrypted session, which is why it has its own port.

4. **Write the port address of the following applications of data communications. (i) HTTP; (ii) HTTPS; (iii) FTP; (iv) SMTP; (v) POP** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 671 (ET: N/A)]*

Answer:

| Application | Port | Transport |
|---|---|---|
| (i) HTTP | 80 | TCP |
| (ii) HTTPS | 443 | TCP |
| (iii) FTP | 21 for control, 20 for data | TCP |
| (iv) SMTP | 25 | TCP |
| (v) POP3 | 110, or 995 with SSL | TCP |

5. **Describe TCP/IP protocols and its ports.** *[BDCCL Assistant Engineer (Network) 2022 compact it 742 (ET: N/A)]*

Answer:

   The TCP/IP model has four layers, and each layer has its own protocols.

| Layer | Main protocols | Work |
|---|---|---|
| Application | HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SNMP, Telnet, SSH | Services the user actually uses |
| Transport | TCP, UDP | End-to-end delivery, port addressing, segmentation |
| Internet | IP, ICMP, ARP, IGMP | Logical addressing and routing between networks |
| Network access | Ethernet, Wi-Fi, PPP, HDLC | Framing, MAC addressing, physical transmission |

   TCP and UDP in brief
   - TCP is connection oriented and reliable. It uses a three-way handshake, sequence numbers, acknowledgements, retransmission, flow control and congestion control. Header is 20 bytes minimum.
   - UDP is connectionless and unreliable, with an 8-byte header and no acknowledgement. It is used where speed matters more than perfect delivery.

   Well-known ports

| Port | Protocol | Transport |
|---|---|---|
| 20, 21 | FTP data, FTP control | TCP |
| 22 | SSH | TCP |
| 23 | Telnet | TCP |
| 25 | SMTP | TCP |
| 53 | DNS | UDP, and TCP for zone transfer |
| 67, 68 | DHCP server, DHCP client | UDP |
| 69 | TFTP | UDP |
| 80 | HTTP | TCP |
| 110 | POP3 | TCP |
| 143 | IMAP | TCP |
| 161, 162 | SNMP, SNMP trap | UDP |
| 443 | HTTPS | TCP |
| 3306 | MySQL | TCP |

   - Port ranges: 0–1023 are well-known ports, 1024–49151 are registered ports, and 49152–65535 are dynamic or ephemeral ports used by clients.

6. **A server has port number 1223. A user is requesting the server (www.example.com) but it is showing server is not reached. How can you solve this?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1032 (ET: BUET)]*

Answer:

   Why it fails
   - The browser assumes port 80 for http:// and port 443 for https://. The service here is listening on port 1223, so the browser knocks on the wrong port and the connection is refused.

   Ways to solve it
   - Type the port in the URL. The quickest fix for the user:
   ```
   http://www.example.com:1223
   ```
   - Move the service to the standard port. Configure the web server to listen on 80 or 443, so that plain www.example.com works for everyone.
   - Use port forwarding or NAT on the router or firewall — map incoming port 80 to internal port 1223, so the outside world uses the normal port.
   - Put a reverse proxy such as Nginx or Apache in front. The proxy listens on 80 and 443 and forwards the request to 127.0.0.1:1223.
   - Open the port in the firewall. Check the server firewall (Windows Firewall, iptables, security group) and the network firewall actually allow inbound TCP 1223.
   - Verify the service is really running and bound to the right interface. A service bound only to 127.0.0.1 will not answer from outside; it must bind to 0.0.0.0.
   - Check DNS. Confirm that www.example.com resolves to the correct public IP, using nslookup or dig.
   - Test the path step by step: ping the host, then telnet www.example.com 1223 or use nmap to see whether the port is open, then check the server logs.

## Pulse Code Modulation (PCM) & Signal Processing (6)

1. **A PCM system have step resolution of 2V. Sinusoidal signal amplitude 10V. SNR=? And total number of bits=?** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)], [BTCL Assistant Manager (Technical) 2021 compact it 765 (ET: BUET)]*

Answer:

   Given
   ```
   Step size (resolution), Δ = 2 V
   Peak amplitude of the sinusoid, A = 10 V
   So the full swing is from -10 V to +10 V, that is 20 V
   ```

   Step 1 — number of quantisation levels
   ```
   L = full swing / step size
     = (2 × 10) / 2
     = 10 levels
   ```

   Step 2 — number of bits per sample
   ```
   n = log2(L) = log2(10) = 3.32
   n must be a whole number, so round up:  n = 4 bits per sample
   ```

   Step 3 — signal power of the sinusoid
   ```
   Ps = A² / 2 = 100 / 2 = 50 (normalised to 1 ohm)
   ```

   Step 4 — quantisation noise power
   ```
   Nq = Δ² / 12 = 4 / 12 = 0.3333
   ```

   Step 5 — signal to quantisation noise ratio
   ```
   SNR = Ps / Nq = 50 / 0.3333 = 150
   SNR(dB) = 10 log10(150) = 21.76 dB
   ```

   SNR = 150, that is 21.76 dB, and 4 bits per sample are needed

   Cross-check
   ```
   SNR = 1.5 L² = 1.5 × 10² = 150   ✓
   With 4 bits the hardware actually gives L = 16 levels, and then
   SNR(dB) = 1.76 + 6.02 n = 1.76 + 24.08 = 25.84 dB.
   ```

   - Useful rule to quote: every extra bit adds about 6 dB to the SNR of a PCM system.

2. **Draw Delta modulation figure and math. (Approximate)** *[NPCBL Executive Trainee (IT) 2022 compact it 648 (ET: BUET)]*

Answer:

   Delta modulation is the simplest form of PCM. It sends only one bit per sample — 1 if the signal has risen since the last sample, 0 if it has fallen.

   Block diagram

```mermaid
flowchart LR
    IN["Analog input m(t)"] --> CMP["Comparator<br/>m(t) − m'(t)"]
    CMP --> Q["1-bit quantiser<br/>+Δ or −Δ"]
    Q --> OUT["Output bit stream"]
    Q --> ACC["Accumulator<br/>(integrator)"]
    ACC --> DLY["Delay"]
    DLY --> CMP
```

   Staircase approximation

```
   Amplitude
      |            ____ actual signal m(t)
      |        ___/
      |    ___/  ___  staircase m'(t) follows in steps of Δ
      |  _/   _-'
      | /  _-'
      |/_-'
      +--------------------------------> time
        1 1 1 1 1 0 1 0 1 0 0 0     output bits
```

   Key equations
   ```
   Step size          = Δ
   Sampling frequency = fs
   Bit rate           = fs × 1 bit = fs

   Slope overload does not occur while
        Δ × fs  ≥  max | dm(t)/dt |

   For a sinusoid m(t) = A sin(2π fm t):
        max | dm/dt | = A × 2π fm
   so   Δ × fs ≥ 2π A fm     →    fs ≥ 2π A fm / Δ

   Granular (quantisation) noise power = Δ² / 3
   ```

   Two noises to name
   - Slope overload noise — the staircase cannot climb fast enough when the signal rises steeply. Fixed by a larger Δ or a higher fs.
   - Granular noise — the staircase keeps hunting up and down by ±Δ when the signal is almost flat. Fixed by a smaller Δ.
   - The two pull in opposite directions, which is why adaptive delta modulation (ADM) changes Δ automatically.

3. **A singla-tone message signal of bandwidth 4KHZ and amplitude 10V is transmitted by \Delta-modulation with step size 2V. Determine the data rate so that slope overloading noise is the minimum.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*

Answer:

   Given
   ```
   Message frequency, fm = 4 kHz = 4000 Hz
   Amplitude, A = 10 V
   Step size, Δ = 2 V
   ```

   Step 1 — condition to avoid slope overload
   ```
   The staircase must rise at least as fast as the signal:

        Δ × fs  ≥  max | dm(t)/dt |
   ```

   Step 2 — maximum slope of the message
   ```
   m(t) = A sin(2π fm t)
   dm/dt = A (2π fm) cos(2π fm t)
   max | dm/dt | = A × 2π fm
                 = 10 × 2π × 4000
                 = 251,327 V/s
   ```

   Step 3 — minimum sampling frequency
   ```
   fs ≥ (A × 2π fm) / Δ
      ≥ 251,327 / 2
      ≥ 125,664 samples per second
   ```

   Step 4 — data rate
   ```
   Delta modulation sends 1 bit per sample, so
   Data rate = fs × 1 = 125,664 bps ≈ 125.66 kbps
   ```

   Required data rate ≈ 125.7 kbps

   - Compare this with the Nyquist rate of only 8000 samples/s. Delta modulation must sample about 16 times faster than Nyquist just to keep up with the slope, which is the main cost of using a 1-bit quantiser.

4. **A single-tone message signal of bandwidth 4 KHZ is sampled by using a pulse train of frequency 200% higher than the Nyquist rate of the message signal to obtain PAM signal. The duty cycle of the pulse train is 20%. By drawing the amplitude spectrum of the PAM signal, determine its bandwidth.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 676 (ET: N/A)]*

Answer:

   Given
   ```
   Message bandwidth, fm = 4 kHz
   Duty cycle of the pulse train = 20 % = 0.2
   ```

   Step 1 — Nyquist rate
   ```
   f_Nyquist = 2 × fm = 2 × 4000 = 8000 samples/s = 8 kHz
   ```

   Step 2 — actual sampling frequency
   ```
   200 % higher than the Nyquist rate means the Nyquist rate plus 200 % of it:
   fs = 8 kHz + (200 % of 8 kHz)
      = 8 kHz + 16 kHz
      = 24 kHz
   ```

   Step 3 — pulse width from the duty cycle
   ```
   Sampling period, Ts = 1 / fs = 1 / 24,000 = 41.67 µs
   Pulse width, τ = duty cycle × Ts
                  = 0.2 × 41.67 µs
                  = 8.33 µs
   ```

   Step 4 — amplitude spectrum of the PAM signal

```
   |X(f)|
     |
     |  /\        /\        /\        /\
     | /  \      /  \      /  \      /  \
     |/    \    /    \    /    \    /    \
     +-----+----+-----+----+-----+----+-----+---> f
     0    24k  48k   72k  96k  120k

   Repeated copies of the message spectrum at 0, fs, 2fs, 3fs ...
   The whole picture is multiplied by a sinc envelope whose first
   null is at  f = 1/τ.
```

   Step 5 — bandwidth
   ```
   The sinc envelope of a flat-top pulse of width τ has its first null at 1/τ,
   and that is taken as the bandwidth of the PAM signal:

   BW = 1 / τ
      = 1 / (8.33 × 10^-6)
      = 120,000 Hz
      = 120 kHz
   ```

   Bandwidth of the PAM signal = 120 kHz

   - Note the relation: BW = 1/τ = fs / duty cycle = 24 kHz / 0.2 = 120 kHz. A narrower pulse gives a wider spectrum, which is the usual time-frequency trade-off.

5. **Define pulse amplitude modulation. Explaine the different type of computer network.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1107 (ET: AUST)]*

Answer:

   Pulse Amplitude Modulation (PAM)
   - PAM is the modulation in which the AMPLITUDE of a train of pulses is varied in proportion to the instantaneous value of the analog message signal, while the width and position of the pulses stay fixed.
   - It is the first step of analog-to-digital conversion. The analog signal is sampled at the Nyquist rate or higher, and each sample becomes a pulse whose height equals the sample value.
   - The output is still analog in amplitude but discrete in time. Quantising and encoding those pulse heights turns PAM into PCM.
   - Two forms: natural sampling, where the pulse top follows the signal, and flat-top sampling, where each pulse holds a constant value. Flat-top is the practical one and it introduces a sinc distortion called the aperture effect.
   - Used in Ethernet line coding (PAM-5 in 1000BASE-T, PAM-4 in modern high-speed links), in older telephone switching and as the input stage of every codec.

   Types of computer network

| Type | Full form | Coverage | Example |
|---|---|---|---|
| PAN | Personal Area Network | About 10 m, around one person | Phone paired with a smartwatch by Bluetooth |
| LAN | Local Area Network | One room, floor or building | Office network of PCs on a switch |
| CAN | Campus Area Network | Several nearby buildings | University campus network |
| MAN | Metropolitan Area Network | One city | Cable TV network, a city-wide ISP |
| WAN | Wide Area Network | Country or the whole world | The internet, a bank's branch network |

   - Other classifications worth a line: by architecture there is client-server and peer-to-peer; by medium there is wired and wireless; and a VPN is a private network built over a public one.

6. **Consider an audio signal with spectral component limited to the frequency band to 3300Hz. Assume that a sampling rate of 8000s/s with be used to generate a signal power to average needs to be 30dB.** *[NWPGCL Assistant Engineer (CSE) 2019 compact it 1154 (ET: RUET)]*
   a) What the minimum number of bit per sample?
   b) Calculate the minimum channel bandwidth required for transmission of such a PCM signal.

Answer:

   Given
   ```
   Message band     = 300 to 3300 Hz
   Sampling rate    fs = 8000 samples/s
   Required SNR     = 30 dB
   ```

   (a) Minimum number of bits per sample

   Step 1 — use the PCM SNR formula
   ```
   SNR(dB) = 1.76 + 6.02 n
   ```

   Step 2 — put the required SNR in
   ```
   30 ≤ 1.76 + 6.02 n
   6.02 n ≥ 28.24
   n ≥ 4.69
   ```

   Step 3 — round up, because n must be a whole number
   ```
   n = 5 bits per sample
   ```

   Minimum number of bits per sample = 5

   Check
   ```
   With n = 5:  SNR = 1.76 + 6.02(5) = 31.86 dB  ≥ 30 dB  ✓
   With n = 4:  SNR = 1.76 + 6.02(4) = 25.84 dB  < 30 dB  ✗
   ```

   (b) Minimum channel bandwidth

   Step 1 — bit rate of the PCM signal
   ```
   R = fs × n
     = 8000 × 5
     = 40,000 bps = 40 kbps
   ```

   Step 2 — minimum bandwidth from the Nyquist relation
   ```
   For a binary signal with two levels, C = 2B, so
   B = R / 2
     = 40,000 / 2
     = 20,000 Hz
     = 20 kHz
   ```

   Minimum channel bandwidth = 20 kHz

   - If a multilevel scheme with L levels were used, the bandwidth would fall to B = R / (2 log2 L); for example 4 levels would need only 10 kHz.

## Switching Techniques (Circuit vs Packet Switching) (5)

1. **Why is packet switching more suitable for internet communication?** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*

Answer:

   - Internet traffic is bursty. A user reads a page for two minutes and then clicks a link. Circuit switching would keep a dedicated path reserved during all that idle time; packet switching gives capacity only when there is data to send.
   - Statistical multiplexing. Many bursty users share the same link, and because their peaks do not happen together, the link carries far more users than a circuit-switched link of the same size.
   - No set-up delay. A packet can be sent immediately, while circuit switching needs a call set-up phase before any data moves.
   - Fault tolerance. Each packet is routed independently, so if a router or a link fails the remaining packets are rerouted around it. A circuit drops the whole call. This was the original design goal of ARPANET.
   - Different speeds and different technologies can be joined together, because routers store and forward each packet and can convert between link types.
   - Cheaper per bit and easier to scale, since capacity is shared instead of reserved.
   - Priority and QoS can be applied per packet, so voice packets can be sent ahead of a file download.
   - The cost is variable delay and jitter, and possible loss under congestion — which TCP and QoS mechanisms handle.

2. **Difference between circuit switching and packet switching. Identify which of the two is predominantly used in Internet communication and justify why?** *[BUET Assistant Programmer 21.06.2025 compact it 1435 (ET: BUET)]*

Answer:

| Point | Circuit switching | Packet switching |
|---|---|---|
| Path | A dedicated physical path is reserved before any data flows | No dedicated path; each packet is routed independently |
| Set-up phase | Required (call set-up) | Not required for datagram service |
| Unit sent | A continuous bit stream | Small packets with a header |
| Bandwidth | Reserved for the whole call, wasted when idle | Shared dynamically, used only when there is data |
| Efficiency | Low for bursty traffic | High |
| Delay | Constant and low once connected | Variable, because of queuing at each hop |
| Store and forward | No | Yes, per packet |
| On link failure | The call drops | Packets reroute around the failure |
| Order of arrival | Always in order | May arrive out of order |
| Cost | Higher | Lower |
| Example | Traditional telephone network (PSTN) | The internet, X.25, Frame Relay |

   Which one the internet uses, and why
   - The internet is predominantly PACKET SWITCHED.
   - Justification: internet traffic is bursty, so reserving capacity for an idle session wastes most of it. Packet switching multiplexes many bursty users onto the same links and achieves far higher utilisation.
   - It also survives failure. The network was designed to keep working when arbitrary nodes are destroyed, and only independent per-packet routing gives that.
   - It joins together links of very different speeds and technologies, which a single reserved circuit cannot do.
   - Modern note: even voice has moved onto packet switching as VoIP, because the efficiency gain outweighs the loss of guaranteed delay, and QoS mechanisms restore enough predictability.

3. **(c) Compare circuit switching and packet switching.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1353 (ET: N/A)]*, *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 72]]*

Answer:

| Point | Circuit switching | Packet switching |
|---|---|---|
| Connection | Connection oriented, path reserved end to end | Connectionless (datagram) or virtual circuit |
| Resource allocation | Fixed, reserved for the whole session | On demand, per packet |
| Set-up time | Needed | Not needed |
| Bandwidth use | Wasted when the line is idle | Used only when data exists |
| Delay | Fixed and predictable | Variable, with jitter |
| Congestion | Happens at set-up — the call is blocked | Happens during transfer — packets queue or are dropped |
| Reliability on failure | Whole call fails | Automatic rerouting |
| Header overhead | None per unit of data | Every packet carries a header |
| Charging model | By connection time | By volume of data |
| Suitable for | Continuous, constant-rate traffic such as voice | Bursty data traffic |
| Example | PSTN telephone call | Internet, email, web |

4. **Do you prefer packet switching compared to circuit switching in communication network? If Yes, why? How does packet switching work step by step? What applications use packet switching?** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 536 (ET: MIST)]*

Answer:

   Preference — yes, packet switching is preferred
   - Data traffic is bursty, and packet switching charges the network only while data is actually flowing, so utilisation is far higher.
   - No set-up delay, so a short transfer starts immediately.
   - It survives link and node failure by rerouting, while a circuit simply drops.
   - It is cheaper, scales better, and lets links of different speeds and technologies work together.
   - Circuit switching is still better only where a constant rate and a guaranteed fixed delay are essential, such as classic telephony.

   How packet switching works — step by step
   - The message is divided into small packets of a fixed maximum size.
   - Each packet is given a header containing the source IP, the destination IP, a sequence number and a checksum.
   - The packet is sent to the first router, which stores it fully, checks it, looks up the destination in its routing table and forwards it out of the best interface. This is store and forward.
   - Every packet is routed independently, so different packets of the same message may take different paths.
   - Packets may therefore arrive out of order, delayed, duplicated or not at all.
   - At the destination the transport layer uses the sequence numbers to reorder them, asks for retransmission of anything missing, and reassembles the original message.

```mermaid
flowchart LR
    M["Message"] --> S["Split into packets<br/>+ header"]
    S --> R1["Router 1"]
    R1 --> R2["Router 2"]
    R1 --> R3["Router 3 (alternate path)"]
    R2 --> D["Destination:<br/>reorder and reassemble"]
    R3 --> D
```

   Applications that use packet switching
   - The whole internet — web browsing over HTTP and HTTPS, email over SMTP, file transfer over FTP.
   - VoIP and video calling such as WhatsApp, Zoom and Skype.
   - Video streaming such as YouTube and Netflix.
   - Online gaming, cloud services, IoT sensor traffic.
   - Mobile data networks from 4G LTE onwards, which are fully packet switched.

5. **Why is packet suiting suitable for digital data transmission?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 681 (ET: N/A)]*

Answer:

   - Digital data is bursty, not continuous. Packet switching allocates bandwidth only during the burst, so nothing is wasted between bursts.
   - Statistical multiplexing lets many users share one link, because their bursts rarely coincide. This gives far higher utilisation than reserving a circuit for each user.
   - Digital data tolerates variable delay but not errors. Packet switching suits this, because each packet carries a checksum and a lost packet can simply be retransmitted.
   - Error control is easy per packet. A small corrupted packet is resent cheaply; in circuit switching the whole stream would be affected.
   - Independent routing gives fault tolerance — if a link fails, later packets take another path.
   - Different sources can use different data rates and different technologies on the same network, because routers store and forward.
   - Priority can be set per packet, so interactive traffic is served before bulk transfer.
   - No set-up delay, which matters because most digital transactions are short.

## WAN Technologies (SONET/SDH, ATM, WDM) (5)

1. **White short notes on: (i) SONET/SDH; (ii) IP telephony; (iii) WDM technology; (iv) ATM network** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*

Answer:

   (i) SONET / SDH
   - SONET (American standard) / SDH (international standard) carry many digital streams over optical fiber in a synchronised way.
   - Basic unit: STS-1/OC-1 (51.84 Mbps) in SONET, STM-1 (155.52 Mbps) in SDH; higher rates are exact multiples (OC-3, OC-12, OC-48...).
   - All nodes lock to one master clock, so a low-speed tributary can be added/dropped without demultiplexing the whole stream.
   - Built as a dual ring — a fiber cut is healed in under 50 ms via the protection path.
   - Used as the transport backbone of telecom carriers, under ATM/IP/Ethernet traffic.

   (ii) IP telephony
   - Also called VoIP — carries voice as IP packets instead of over a dedicated PSTN circuit.
   - Voice is sampled, compressed by a codec (G.711/G.729), packed into RTP over UDP; SIP (or older H.323) handles call signalling.
   - Advantages: much cheaper (esp. international calls), one network for voice+data, easy extras (voicemail-to-email, video).
   - Drawback: quality depends on the IP network — delay/jitter/loss degrade calls; needs power+internet. Examples: Skype, WhatsApp, Zoom, IP-PBX.

   (iii) WDM technology
   - Sends several signals down one fiber simultaneously, each on a different light wavelength — FDM applied to light.
   - A multiplexer combines wavelengths at one end, demultiplexer separates at the other; EDFA amplifiers boost all wavelengths together.
   - CWDM: ~18 channels, 20 nm spacing, cheap. DWDM: 40-160 channels, 0.8/0.4 nm spacing, used for long haul.
   - Multiplies existing fiber capacity many times without laying new cable — backbone of submarine/national networks.

   (iv) ATM network
   - Connection-oriented, cell-switching WAN technology carrying voice/video/data on one network.
   - Fixed 53-byte cell (5-byte header + 48-byte payload) — fixed size makes hardware switching fast and predictable.
   - Connection-oriented: virtual circuit set up first (VPI/VCI in header), all cells follow the same path in order.
   - Offers real QoS classes (CBR, VBR, ABR, UBR).
   - Widely used in 1990s-2000s carrier backbones/ADSL, now replaced by IP-over-MPLS/Carrier Ethernet, mainly because the 5-byte header on a 48-byte payload wastes ~10% bandwidth.

2. **(c) Explain IPTV and VOIP.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 794 (ET: N/A)]*

Answer:

   IPTV — Internet Protocol Television
   - IPTV is the delivery of television content as IP packets over a managed broadband network, instead of over terrestrial, satellite or cable broadcast.
   - The operator encodes the channels, and a set-top box or an app at the subscriber end decodes and shows them. Live channels are usually multicast so that one stream serves many viewers; video on demand is unicast to each viewer.
   - Three services are normally offered: live TV, time-shifted TV (catch-up), and video on demand.
   - Advantages: two-way interaction, pause and rewind of live TV, personalised recommendations, and one network for TV, internet and telephone (triple play).
   - It runs on a managed network with reserved bandwidth and QoS, which is what separates IPTV from ordinary internet video such as YouTube.

   VoIP — Voice over Internet Protocol
   - VoIP carries telephone calls as IP packets over a data network instead of over a circuit-switched telephone line.
   - Working steps: the microphone signal is digitised, compressed by a codec (G.711, G.729, Opus), placed in RTP packets carried over UDP, sent across the IP network, and reassembled and played at the far end. SIP handles the call set-up and teardown.
   - Equipment: an IP phone or a softphone, or an ordinary phone with an ATA adapter, plus an IP-PBX or a SIP provider, and a gateway to reach the PSTN.
   - Advantages: far lower cost, one network for voice and data, easy scaling, and features such as call forwarding, conferencing, voicemail to email and video.
   - Drawbacks: quality depends on the network, so delay above about 150 ms, jitter or packet loss makes the call bad; it also needs power and internet to work.

3. **Write the full form of the given technologies CX, IGW and IIG. Write feature of there technologies.** *[BTRC Assistant Director (Technical) 2021 compact it 806 (ET: IBA)]*

Answer:

   Full forms
   - ICX — Interconnection Exchange
   - IGW — International Gateway
   - IIG — International Internet Gateway

   ICX — Interconnection Exchange
   - It is the national transit switch that sits between the mobile and fixed access operators inside Bangladesh.
   - Every call between two different operators, and every international call going to or coming from an IGW, is routed through an ICX. Operators do not interconnect directly with each other.
   - It keeps the call detail records used for inter-operator billing and for revenue sharing with BTRC.
   - It gives the regulator one point to monitor and control domestic interconnection traffic.

   IGW — International Gateway
   - It is the gateway for international VOICE traffic — all incoming and outgoing overseas calls pass through it.
   - It connects the national network to foreign carriers, over TDM or IP interfaces.
   - It handles the settlement of international call rates, and it is the point where illegal VoIP call termination is detected and blocked.
   - Traffic path for an incoming international call: foreign carrier → IGW → ICX → access operator → subscriber.

   IIG — International Internet Gateway
   - It is the gateway for international DATA traffic — all internet bandwidth entering or leaving the country passes through an IIG.
   - It buys capacity from submarine cables (SEA-ME-WE consortium through BSCPLC) and from terrestrial links through India, and sells it to ISPs and mobile operators.
   - It gives the country a controlled point for international bandwidth, and supports peering and caching arrangements that keep local traffic local.

   - Summary of the chain: subscriber → ANS operator → ICX (domestic voice) or IIG (internet data) → IGW (international voice) → foreign network.

4. **TSCM এর কাজ কী? VoIP পরিচালনায় কী কী সরঞ্জামের প্রয়োজন হয়?** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 810 (ET: IBA)]*

Answer:

   Work of TSCM
   - TSCM stands for Technical Surveillance Counter-Measures. It is the practice of detecting and neutralising hidden eavesdropping devices and illegal transmitters.
   - Its work includes: sweeping a room or building for hidden microphones, cameras and GSM bugs; scanning the radio spectrum for unauthorised transmissions; inspecting telephone and network lines for taps; using non-linear junction detectors and thermal imaging to find electronics hidden inside walls and furniture; and checking for rogue Wi-Fi access points and IMSI catchers.
   - In a telecom regulator's context it also covers protecting sensitive facilities and communication links from interception, and verifying that the operator's equipment is not being used for unauthorised monitoring. <!-- verify -->

   Equipment needed to operate VoIP
   - IP phone (hardphone) or a softphone application on a PC or mobile.
   - ATA (Analog Telephone Adapter) if ordinary analog telephones are to be used.
   - IP-PBX or SIP server, which sets up, routes and tears down the calls.
   - VoIP gateway or media gateway, to connect the IP network to the PSTN.
   - Session Border Controller, for security, NAT traversal and call admission control at the network edge.
   - Router and managed switch with QoS configured, so that voice packets get priority over data.
   - Power over Ethernet switch, so the IP phones take power from the LAN cable.
   - A broadband internet connection with enough bandwidth — roughly 100 kbps per concurrent G.711 call.
   - UPS or backup power, because unlike a classic telephone line a VoIP phone dies when the power goes.
   - Headsets, and a codec such as G.711, G.729 or Opus running on the endpoints.

5. **Write down the difference between IPoE and PPPoE.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 839-840 (ET: N/A)]*

Answer:

| Point | PPPoE | IPoE |
|---|---|---|
| Full form | Point-to-Point Protocol over Ethernet | IP over Ethernet |
| Encapsulation | PPP frames carried inside Ethernet frames | IP packets carried directly in Ethernet frames |
| Session | Connection oriented — a session is set up with the BNG first | Connectionless, no session set-up |
| Authentication | Username and password per subscriber, using PAP or CHAP | No credentials; the subscriber is identified by MAC address, VLAN, option 82 or the physical port |
| Address assignment | Given by IPCP during PPP negotiation | Given by DHCP or DHCPv6 |
| Overhead | 8 extra bytes, so the usable MTU drops to 1492 | No extra header, full 1500-byte MTU |
| Connection time | Slower, because of the discovery and negotiation phases | Faster, the link is up as soon as DHCP replies |
| Accounting | Easy and accurate per user session | Harder, has to be based on IP or MAC |
| Multicast and IPTV | Poor — multicast has to be replicated per session | Native multicast, so it suits IPTV |
| Typical use | Traditional DSL broadband | Modern fiber (GPON), IPTV and high-speed residential networks |

   - Trade-off in one line: PPPoE gives the ISP strong per-user control and easy billing at the cost of overhead and complexity; IPoE is simpler, faster and better for IPTV, but the ISP must identify subscribers by the network itself.

## Network Layer (Packet Fragmentation & Tunneling) (4)

1. **(a) How do you define packet fragmentation? Explain briefly the transparent and non-transparent fragmentation with necessary diagram.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 481 (ET: N/A)]*

Answer:

   Packet fragmentation
   - Fragmentation is the breaking of a large packet into smaller pieces so that it can pass through a network whose MTU (Maximum Transmission Unit) is smaller than the packet.
   - Every network technology has its own MTU — Ethernet 1500 bytes, PPPoE 1492, FDDI 4352. A packet larger than the MTU of the next link must be cut into fragments or dropped.

   Transparent fragmentation

```mermaid
flowchart LR
    H1["Host A<br/>big packet"] --> G1["Gateway G1<br/>FRAGMENTS"]
    G1 --> N["Small-MTU network"]
    N --> G2["Gateway G2<br/>REASSEMBLES"]
    G2 --> H2["Host B<br/>full packet again"]
```

   - The gateway entering the small-MTU network splits the packet, and the gateway leaving that network puts the pieces back together immediately.
   - The rest of the network never knows fragmentation happened, which is why it is called transparent.
   - Advantages: later networks are unaffected, and each small network can use its own MTU freely.
   - Disadvantages: the exit gateway must buffer and wait for every fragment, all fragments must take the same route, and the work is repeated at every such network.

   Non-transparent fragmentation

```mermaid
flowchart LR
    H1["Host A<br/>big packet"] --> G1["Gateway G1<br/>FRAGMENTS"]
    G1 --> N["Small-MTU network"]
    N --> G2["Gateway G2<br/>forwards fragments as they are"]
    G2 --> G3["More gateways"]
    G3 --> H2["Host B<br/>REASSEMBLES"]
```

   - Once a packet is fragmented it stays fragmented all the way, and only the DESTINATION HOST reassembles it.
   - Advantages: gateways stay simple and stateless, fragments may take different routes, and no gateway has to buffer.
   - Disadvantages: every fragment carries a full header, so overhead rises, and the small fragment size is kept even on later networks with a large MTU.
   - IP uses non-transparent fragmentation.

2. **(b) Describe briefly the TCP/IP tunneling using appropriate diagram.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 482 (ET: N/A)]*

Answer:

   - Tunnelling means wrapping a whole packet of one protocol inside the payload of another packet, so that it can travel across a network that would not otherwise carry it. This is also called encapsulation.
   - It is used when two networks of the same type must be joined across a different network in between — for example two IPv6 islands connected over an IPv4 internet, or two branch offices joined over the public internet.

```mermaid
flowchart LR
    A["LAN A<br/>original packet"] --> E["Entry router<br/>ENCAPSULATE:<br/>add outer IP header"]
    E --> I["Public network<br/>(carries the outer packet only)"]
    I --> X["Exit router<br/>DECAPSULATE:<br/>strip outer header"]
    X --> B["LAN B<br/>original packet restored"]
```

   Packet structure inside the tunnel
```
   +---------------+---------------+-----------------+
   | Outer IP hdr  | Tunnel header | Original packet |
   | (router to    | (GRE/IPsec/   | (original IP    |
   |  router)      |  L2TP)        |  header + data) |
   +---------------+---------------+-----------------+
```

   - The entry router adds an outer IP header addressed to the exit router. Every router in between sees only the outer header and forwards it normally, with no idea what is inside.
   - The exit router removes the outer header and delivers the original packet into the destination LAN.
   - Common tunnelling protocols: GRE, IPsec (used by site-to-site VPNs), L2TP, PPTP, 6to4 and Teredo for IPv6 over IPv4, and MPLS in carrier networks.
   - Advantage: two private networks behave as if directly connected, and with IPsec the traffic is also encrypted.
   - Disadvantage: the extra headers reduce the usable MTU, which often causes fragmentation, and encapsulation adds processing overhead.

3. **Why network need packet fragmentation? Define different types of packet fragmentation with necessary diagram.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 666 (ET: N/A)]*

Answer:

   Why fragmentation is needed
   - Each network technology has its own MTU. Ethernet allows 1500 bytes, PPPoE 1492, a wireless link may allow less, FDDI allows 4352.
   - A packet coming from a large-MTU network may be too big for the next hop. Without fragmentation the router would simply drop it, so communication between the two networks would be impossible.
   - Fragmentation lets one network connect to another with a different MTU, which is what makes an internet of dissimilar networks work at all.
   - Smaller units also mean less data to retransmit when an error occurs, and less delay for other traffic waiting behind a huge packet.

   Types of fragmentation

   Transparent fragmentation
```
   Host A --> G1 (fragment) --> small-MTU net --> G2 (reassemble) --> Host B
                                                  ^ put back together here
```
   - The exit gateway reassembles the fragments immediately, so the next network sees the original packet. Simple for the rest of the path, but the exit gateway must buffer all fragments and they must all take the same route.

   Non-transparent fragmentation
```
   Host A --> G1 (fragment) --> net --> G2 --> net --> G3 --> Host B
                                                              ^ reassemble here only
```
   - Fragments stay fragmented until they reach the destination host, which reassembles them. Gateways stay simple and fragments may take different routes, but the header overhead is repeated on every fragment.

   How IP does it
   - IP uses non-transparent fragmentation. Three header fields make it work: Identification, which is the same in every fragment of one packet; Fragment Offset, which gives the position in units of 8 bytes; and the MF (More Fragments) flag, which is 1 in every fragment except the last.
   - If the DF (Do not Fragment) bit is set, the router drops the packet instead and returns an ICMP "fragmentation needed" message, which is how Path MTU Discovery works.
   - IPv6 removed router fragmentation completely; only the source host may fragment.

4. **Suppose a 22-byte packet is to be transmitted through a network of \text{MTU} = 3\text{ byte}. The elementary fragment size is 1\text{ byte}. Show the segment numbering of the above packet. Packet number is 217.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 667 (ET: N/A)]*

Answer:

   Given
   ```
   Packet size            = 22 bytes
   MTU                    = 3 bytes per fragment
   Elementary fragment    = 1 byte  (so the offset is counted in bytes)
   Packet number          = 217
   ```

   Step 1 — number of fragments
   ```
   Number of fragments = ceiling(22 / 3) = 8
   7 fragments carry 3 bytes each = 21 bytes, and the 8th carries the remaining 1 byte.
   ```

   Step 2 — numbering scheme
   ```
   Each fragment is labelled ( packet number , offset , end-of-packet bit )
   offset = position of the first byte of the fragment, in elementary fragment units
   end-of-packet bit = 1 means more fragments follow, 0 means this is the last one
   ```

   Step 3 — the fragment table

| Fragment | Bytes carried | Label (packet, offset, bit) |
|---|---|---|
| 1 | bytes 1–3 | (217, 0, 1) |
| 2 | bytes 4–6 | (217, 3, 1) |
| 3 | bytes 7–9 | (217, 6, 1) |
| 4 | bytes 10–12 | (217, 9, 1) |
| 5 | bytes 13–15 | (217, 12, 1) |
| 6 | bytes 16–18 | (217, 15, 1) |
| 7 | bytes 19–21 | (217, 18, 1) |
| 8 | byte 22 | (217, 21, 0) |

   ```
   (217,0,1) (217,3,1) (217,6,1) (217,9,1) (217,12,1) (217,15,1) (217,18,1) (217,21,0)
   ```

   - The packet number 217 is the same in all eight fragments, which is how the receiver knows they belong together.
   - The offset tells the receiver where to place each fragment, so they can be reassembled even if they arrive out of order.
   - The last fragment carries bit 0, which tells the receiver that nothing more is coming and reassembly can finish.

## Satellite Communication (4)

1. **(b) Difference between active and passive satellites.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 695 (ET: N/A)]*

Answer:

| Point | Passive satellite | Active satellite |
|---|---|---|
| Function | Only reflects the signal back, like a mirror in the sky | Receives, amplifies, changes the frequency and retransmits |
| Electronics on board | None, or almost none | Transponders, amplifiers, antennas, power system |
| Power source | Needs no power | Solar panels and batteries |
| Signal strength | Very weak on return, so huge ground antennas and high power are needed | Strong, because the signal is amplified before being sent down |
| Frequency | Comes back on the same frequency, so uplink and downlink interfere | Downlink uses a different frequency from the uplink, so there is no interference |
| Cost and complexity | Cheap and simple | Expensive and complex |
| Lifetime | Long, nothing can fail | Limited by fuel and electronics, about 15 years |
| Example | Echo 1 and Echo 2 (1960s balloon satellites), the Moon | Every modern satellite — Intelsat, Bangabandhu-1, GPS, VSAT |

   - Passive satellites were only used in the earliest experiments. Every practical satellite today is active, because the amplification and the frequency change are essential for a usable link.

2. **(c) Briefly describe different types of earth orbital satellite.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 695 (ET: N/A)]*

Answer:

| Type | Altitude | Orbital period | Main features |
|---|---|---|---|
| LEO — Low Earth Orbit | 160–2,000 km | 90–120 minutes | Very low delay (5–10 ms), small cheap satellites, but each one is visible for only a few minutes so a large constellation and handover are needed |
| MEO — Medium Earth Orbit | 2,000–35,786 km | 6–12 hours | Delay about 50–150 ms, fewer satellites needed than LEO, used mainly for navigation |
| GEO — Geostationary Orbit | 35,786 km | 24 hours | Appears fixed in the sky, so the ground antenna never moves; 3 satellites cover almost the whole earth; but delay is 250–280 ms one way and the poles are not covered |
| HEO — Highly Elliptical Orbit | 500 km to 40,000 km | 12 hours typically | Spends most of its time over one hemisphere, so it gives good coverage of high-latitude regions that GEO cannot reach |

   - Examples: LEO — Starlink, OneWeb, Iridium; MEO — GPS, Galileo, GLONASS; GEO — Bangabandhu-1, Intelsat, most TV broadcast satellites; HEO — the Russian Molniya series.
   - The trade-off in one line: the higher the orbit, the fewer satellites needed but the greater the delay and the launch cost.

3. **Satellite ভিত্তিক যোগাযোগের একটি অসুবিধা লিখুন।** *[DMLC Assistant Teacher (ICT) 2021 compact it 825 (ET: N/A)]*

Answer:

   - The main disadvantage is the high propagation delay. A geostationary satellite is 35,786 km above the earth, so the signal takes about 250 to 280 ms to go up and come down, and a round trip is over 500 ms. This makes voice calls awkward and interactive applications such as online gaming and video conferencing unusable.

   Other disadvantages that can be added
   - Very high launch and maintenance cost, and a satellite cannot be repaired once it is in orbit.
   - Rain fade — heavy rain absorbs Ku and Ka band signals, so the link degrades in bad weather.
   - Limited bandwidth compared with optical fiber.
   - The signal is broadcast over a wide footprint, so it is easier to intercept and must be encrypted.
   - Limited lifetime, about 15 years, set by the station-keeping fuel.

4. **How does mobile work? How many satellites are required to cover the earth?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1279-1280 (ET: N/A)]*

Answer:

   How a mobile phone works
   - The service area is divided into small cells, each covered by a base station (BTS). The same frequencies are reused in cells far enough apart, which is what lets a limited spectrum serve millions of users.
   - When the phone is switched on it scans for the strongest base station, registers with it, and is authenticated using the key in the SIM. Its location is stored in the HLR and VLR databases.
   - To make a call, the phone sends a request on the control channel. The BTS passes it to the BSC and then to the MSC, which looks up the called number, finds where that subscriber is, and sets up the path.
   - Voice is digitised, compressed by a codec, modulated and sent over the radio channel. The MSC routes it to another mobile, to the PSTN or to another network.
   - While the user moves, the phone keeps measuring the signal of neighbouring cells. When a neighbour becomes better, the network performs a handover and the call continues on the new cell without a break.
   - In 4G and 5G the whole system is packet switched, so voice itself travels as IP packets (VoLTE).

   Satellites required to cover the earth
   - Three geostationary satellites placed 120 degrees apart over the equator are enough to cover almost the entire earth.
   - The reason: a GEO satellite at 35,786 km sees about 42 percent of the globe, so three footprints overlap and cover all of it except the polar regions above roughly 75 degrees latitude.
   - To include the poles as well, a fourth satellite or a separate polar or highly elliptical orbit system is needed.
   - A LEO system needs far more — Iridium uses 66 satellites and Starlink uses thousands — because each LEO satellite covers a much smaller area and passes overhead in only a few minutes.

## Analog Modulation & Radio Receivers (3)

1. **With appropriate figures, distinguish between homodyne and heterodyne detection processes. Draw the block diagram of a super heterodyne AM receiver.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*

Answer:

   Homodyne detection

```
   RF in ---->[ Mixer ]----> Baseband out
                  ^
                  |
        Local oscillator at EXACTLY fc
        (same frequency and phase as the carrier)
```
   - The local oscillator runs at exactly the carrier frequency, so the mixer brings the signal straight down to baseband in one step. It is also called direct conversion or zero-IF.
   - Advantage: no intermediate frequency stage, so no image frequency problem, and the circuit is simple and easy to integrate on a chip.
   - Disadvantage: the local oscillator must be locked to the carrier in both frequency and phase, which needs a PLL or a Costas loop. It also suffers from DC offset and 1/f noise at baseband.

   Heterodyne detection

```
   RF in ---->[ Mixer ]----> IF ---->[ IF amp + filter ]----> Detector ----> Output
                  ^
                  |
        Local oscillator at fc + fIF
        (offset from the carrier)
```
   - The local oscillator is offset from the carrier, so the mixer produces a fixed intermediate frequency instead of baseband. The signal is amplified and filtered at that IF and only then demodulated.
   - Advantage: most of the gain and all of the sharp filtering happen at one fixed frequency, which is far easier to design, so selectivity and sensitivity are much better.
   - Disadvantage: it suffers from the image frequency, which must be removed by an RF filter before the mixer.

   Superheterodyne AM receiver

```mermaid
flowchart LR
    ANT["Antenna"] --> RF["RF amplifier<br/>+ tuned circuit"]
    RF --> MIX["Mixer"]
    LO["Local oscillator<br/>f_LO = f_c + 455 kHz"] --> MIX
    MIX --> IF["IF amplifier<br/>fixed 455 kHz"]
    IF --> DET["Envelope detector<br/>(diode)"]
    DET --> AF["AF amplifier"]
    AF --> SPK["Loudspeaker"]
    DET --> AGC["AGC"]
    AGC --> IF
    AGC --> RF
```

   - The RF stage selects the wanted station and rejects the image. The mixer and local oscillator shift every station down to the same fixed IF of 455 kHz for AM. The IF amplifier provides most of the gain and the sharp selectivity. The envelope detector recovers the audio, and AGC keeps the output level steady as the signal strength changes.

2. **Difference between AM and FM. (a) Which is prefer for long distance communication? (b) Which has low distortion? (c) Which has low interference?** *[EGCB Assistant Engineer (CSE) 2022 compact it 716 (ET: BUET)]*

Answer:

| Point | AM (Amplitude Modulation) | FM (Frequency Modulation) |
|---|---|---|
| What varies | Amplitude of the carrier | Frequency of the carrier |
| Bandwidth | Narrow, 2 × fm (about 10 kHz per station) | Wide, 2(Δf + fm) by Carson's rule (about 200 kHz per station) |
| Noise immunity | Poor — noise directly changes the amplitude | Very good — noise affects amplitude and the receiver limits it away |
| Sound quality | Low fidelity | High fidelity, stereo possible |
| Power efficiency | Poor, most power is in the carrier | Better, the carrier power is constant |
| Frequency band | 535–1605 kHz (medium wave) | 88–108 MHz (VHF) |
| Range | Very long, because of ground wave and ionospheric reflection | Line of sight, about 50–100 km |
| Circuit | Simple and cheap | More complex |

   (a) Preferred for long distance communication — AM
   - AM broadcasts in the medium and short wave bands, and those waves reflect from the ionosphere and follow the ground, so they travel hundreds or thousands of kilometres. FM is in the VHF band, which passes through the ionosphere and is limited to line of sight.

   (b) Lower distortion — FM
   - FM carries the information in the frequency, and the receiver's limiter stage removes all amplitude variation before demodulation, so amplitude distortion and noise are stripped out. Its wider bandwidth also allows a much better audio response.

   (c) Lower interference — FM
   - Most natural and man-made interference, such as lightning and motor sparks, is amplitude noise, which FM ignores. FM also has the capture effect, where the stronger of two signals on the same channel completely suppresses the weaker one, so no mixing is heard.

3. **A sinusoidal modulating waveform of amplitude 5V and frequency of 2 kHz is applied to FM generator, which has a frequency sensitivity of 40Hz/volt. Calculate the frequency deviation, modulation index and bandwidth.** *[BOF Assistant Programmer 2022 compact it 734 (ET: MIST)]*

Answer:

   Given
   ```
   Amplitude of the modulating signal, Am = 5 V
   Modulating frequency, fm = 2 kHz = 2000 Hz
   Frequency sensitivity, kf = 40 Hz per volt
   ```

   Step 1 — frequency deviation
   ```
   Δf = kf × Am
      = 40 × 5
      = 200 Hz
   ```

   Step 2 — modulation index
   ```
   β = Δf / fm
     = 200 / 2000
     = 0.1
   ```

   Step 3 — bandwidth by Carson's rule
   ```
   BW = 2 (Δf + fm)
      = 2 (200 + 2000)
      = 2 × 2200
      = 4400 Hz
      = 4.4 kHz
   ```

   Frequency deviation = 200 Hz, modulation index = 0.1, bandwidth = 4.4 kHz

   - Since β = 0.1 is much less than 1, this is narrowband FM. Its bandwidth is close to 2fm = 4 kHz, almost the same as AM would need. Wideband FM, with β much greater than 1, is what gives FM its high fidelity and noise immunity.

## Spread Spectrum & Multiple Access (CDMA, FHSS, DSSS) (3)

1. **What are the limitaions of CDMA?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*

Answer:

   - Near-far problem. A handset close to the tower drowns out a distant one, because all users share the same frequency at the same time. Very fast and accurate power control, about 800 times per second, is needed to prevent this, and it adds complexity.
   - Soft capacity limit and cell breathing. Every extra user raises the noise floor for everyone, so as the load grows the effective cell radius shrinks and edge users lose service.
   - Self-interference. Codes are not perfectly orthogonal in a real multipath channel, so users interfere with each other and the quality falls gradually as the load rises.
   - Higher complexity and cost. The handset needs a rake receiver, precise code synchronisation and tight power control, so it is more expensive and uses more battery.
   - Needs accurate timing. CDMA2000 systems depend on GPS timing at every base station, which is an extra dependency.
   - Wider bandwidth per carrier is required, and the codes must be centrally planned and managed.
   - Limited global roaming and a smaller handset ecosystem compared with GSM, which is why most operators moved to GSM-family technology.

2. **Mention the basic differences between frequency-hopped spread spectrum (FHSS) and direct sequence spread spectrum (DSSS) techniques.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*

Answer:

| Point | FHSS | DSSS |
|---|---|---|
| How the spectrum is spread | The carrier hops from one frequency to another in a pseudo-random sequence | Each data bit is multiplied by a faster pseudo-random chip code |
| Bandwidth used at any instant | Narrow, only the current hop channel | The full wide band, all the time |
| Synchronisation | Both ends must follow the same hopping pattern and timing | Both ends must use the same chip code and be chip-synchronised |
| Resistance to narrowband interference | Good — the signal simply hops away from the jammed channel | Good — the interference is spread out and falls below the noise floor at the despreader |
| Resistance to multipath | Moderate | Better, a rake receiver can combine the multipath copies |
| Processing gain | Number of hop channels | Ratio of chip rate to bit rate |
| Complexity and cost | Simpler and cheaper | More complex, needs fast correlators |
| Data rate | Lower | Higher |
| Example | Bluetooth, older 802.11 (1–2 Mbps), military anti-jam radio | 802.11b Wi-Fi, CDMA cellular, GPS |

   - Short way to state it: FHSS dodges interference by changing frequency; DSSS survives interference by spreading the signal so thin that the interference cannot destroy it.

3. **What is CDMA? Briefly explain.** *[BREB Assistant Junior Engineer (IT) 2019 compact it 1122 (ET: BREB)]*

Answer:

   - CDMA stands for Code Division Multiple Access. It is a multiple access method in which every user transmits on the SAME frequency at the SAME time, and the users are separated by unique orthogonal codes instead of by frequency or by time slot.
   - Each user's data bit is multiplied by its own pseudo-random chip code, which spreads the signal over a wide bandwidth. The receiver multiplies the incoming mixture by the same code and recovers only that user's data; all other users appear as low-level noise.
   - The classic analogy: many people talk in one room at the same time, but each pair speaks a different language, so each listener hears only their own partner.

   Comparison with the other methods
   - FDMA — each user gets a different frequency.
   - TDMA — each user gets a different time slot on the same frequency.
   - CDMA — all users share the same frequency and the same time, separated by code.

   - Advantages: high capacity, built-in security because the code is needed to decode, soft handover, resistance to interference and multipath, and no hard limit on the number of users.
   - Disadvantages: the near-far problem needing strict power control, self-interference as the load grows, and more complex and costly handsets.
   - Used in IS-95 and CDMA2000 cellular networks, in the WCDMA air interface of 3G, and in GPS.

## Line Coding & Digital Encoding (2)

1. **Assume we want to transmit the following binary string: 01001110. Show the resulting signal on the one using the following line coding techniques: (i) NRZ-L (ii) Manchester NRZ (iii) Unipolar RZ (binary string: 11011000100)** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 638 (ET: N/A)]*

Answer:

   (i) NRZ-L for 0 1 0 0 1 1 1 0
   Convention used: 1 = high (positive) level, 0 = low (zero or negative) level. The level stays for the whole bit and there is no return to zero.

```
   Bit :  0     1     0     0     1     1     1     0
          ___         ___________                   ___
   NRZ-L     |       |           |                 |
             |_______|           |_________________|
          (low=0 shown up here only for readability; read the level per bit)

   Cleaner form, + = high, - = low:

   Bit :  0   1   0   0   1   1   1   0
   Level: -   +   -   -   +   +   +   -
```

   (ii) Manchester for 0 1 0 0 1 1 1 0
   Every bit has a transition in the MIDDLE of the bit period. Using the IEEE 802.3 convention: 0 = high to low, 1 = low to high.

```
   Bit :   0      1      0      0      1      1      1      0
          ‾‾|__  __|‾‾  ‾‾|__  ‾‾|__  __|‾‾  __|‾‾  __|‾‾  ‾‾|__
          H  L   L  H   H  L   H  L   L  H   L  H   L  H   H  L
              ^ mid-bit transition in every bit
```
   - The mid-bit transition means the clock can always be recovered from the data, and there is no DC component. The price is that it needs twice the bandwidth of NRZ.

   (iii) Unipolar RZ for 1 1 0 1 1 0 0 0 1 0 0
   A 1 is a positive pulse for the FIRST HALF of the bit and then returns to zero; a 0 stays at zero for the whole bit.

```
   Bit :  1     1     0     1     1     0     0     0     1     0     0
         ‾|_   ‾|_   ___   ‾|_   ‾|_   ___   ___   ___   ‾|_   ___   ___
          ^     ^           ^     ^                       ^
       pulse in first half of every 1-bit, zero in the second half
```
   - Only one polarity is used, which is why it is called unipolar. The return to zero in every 1 gives some self-synchronisation, but a long run of 0s still gives no transition at all, and the scheme has a large DC component and poor bandwidth efficiency.

2. **What is Line coding? What is the different line coding techniques?** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 869-870 (ET: N/A)]*

Answer:

   What line coding is
   - Line coding is the process of converting binary data (1s and 0s) into a digital signal — a pattern of voltage levels — so that it can be sent over a transmission medium. It is digital-to-digital conversion.

   What a good line code must provide
   - Self-synchronisation, so the receiver can recover the clock from the data itself.
   - No DC component, so the signal can pass through transformers and AC-coupled links.
   - Low bandwidth requirement and good error detection ability.
   - Immunity to noise and interference.

   Line coding techniques

| Category | Scheme | How it works |
|---|---|---|
| Unipolar | NRZ | 1 = positive voltage, 0 = zero. Simple but has a large DC component |
| Polar | NRZ-L | The level itself carries the bit: one level for 1, another for 0 |
| Polar | NRZ-I | A transition at the start of a bit means 1; no transition means 0 |
| Polar | RZ | Three levels; the signal returns to zero in the middle of every bit, so the clock is always recoverable |
| Polar biphase | Manchester | A transition in the middle of every bit — 0 is high to low, 1 is low to high |
| Polar biphase | Differential Manchester | Always a mid-bit transition for the clock; a 0 also has a transition at the start of the bit and a 1 does not |
| Bipolar | AMI | 0 is zero volts; successive 1s alternate between positive and negative, which removes the DC component |
| Bipolar | Pseudoternary | The opposite of AMI — 1 is zero volts and 0s alternate |
| Multilevel | 2B1Q, 8B6T, MLT-3 | Several bits are mapped into fewer signal elements, which saves bandwidth |
| Multitransition | MLT-3 | Cycles through three levels; used in 100BASE-TX Ethernet |

   - Practical examples: Manchester in classic 10 Mbps Ethernet, MLT-3 with 4B/5B in 100BASE-TX, AMI in T1 lines, and 2B1Q in ISDN.

## Address Resolution (ARP & RARP) (2)

1. **(a) Discuss the main role of Address Resolution Protocol (ARP) in the network layer of TCP/IP protocol suite.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*

Answer:

   Main role
   - ARP maps a known IP address to the MAC address that goes with it on the same local network. It is the bridge between layer 3 addressing and layer 2 delivery.
   - Why it is needed: a host knows the destination IP address, but the frame that actually goes on the wire must carry a destination MAC address. Without ARP the packet cannot be placed in a frame at all.

   How it works
   - The sender first checks its ARP cache. If the mapping is there, it is used at once.
   - If not, the sender broadcasts an ARP Request to FF:FF:FF:FF:FF:FF asking "who has 192.168.1.10, tell 192.168.1.5". Every host on the segment receives it.
   - Only the host that owns that IP replies with a unicast ARP Reply containing its MAC address.
   - The sender stores the mapping in its ARP cache for a few minutes and builds the frame.

```mermaid
sequenceDiagram
    participant A as Host A (192.168.1.5)
    participant N as All hosts on the LAN
    participant B as Host B (192.168.1.10)
    A->>N: ARP Request (broadcast) — who has 192.168.1.10?
    B->>A: ARP Reply (unicast) — 192.168.1.10 is at 00:1A:2B:3C:4D:5E
```

   Other points worth stating
   - If the destination is on a different network, ARP resolves the MAC address of the DEFAULT GATEWAY, not of the final destination. The IP addresses stay the same end to end, while the MAC addresses are rewritten at every hop.
   - Related protocols: RARP finds an IP from a known MAC (now replaced by DHCP), Proxy ARP lets a router answer on behalf of another host, and Gratuitous ARP announces a host's own mapping after a change.
   - ARP has no authentication, so ARP spoofing is possible, where an attacker claims to own the gateway's IP and intercepts traffic. Dynamic ARP Inspection and static entries are the defences.
   - Note on layer: ARP sits between layer 3 and layer 2. It is usually grouped with the network layer in the TCP/IP suite because it serves IP, and IPv6 replaces it with the Neighbor Discovery Protocol.

2. **What is ARP? Briefly explain ARP.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 841-842 (ET: N/A)]*

Answer:

   - ARP stands for Address Resolution Protocol. It finds the MAC (physical) address that belongs to a known IP (logical) address on the same local network.
   - It is needed because an IP packet can only travel on a LAN inside an Ethernet frame, and that frame must carry a destination MAC address.

   Working steps
   - The sender looks in its ARP cache first. A hit means no request is needed.
   - On a miss, it broadcasts an ARP Request to all hosts on the segment, asking who owns that IP address.
   - The host that owns it sends back a unicast ARP Reply with its MAC address.
   - The sender caches the result, usually for a few minutes, and then sends the frame.
   - Command to view the table: `arp -a`.

   Types
   - Proxy ARP — a router replies on behalf of a host on another segment.
   - Gratuitous ARP — a host announces its own IP-to-MAC mapping, used to detect duplicate addresses and to update neighbours after a failover.
   - Reverse ARP (RARP) — the opposite direction, finding an IP from a MAC; replaced by BOOTP and then DHCP.
   - Inverse ARP — used in Frame Relay to find the IP at the far end of a virtual circuit.

   - Security note: ARP has no authentication, so ARP spoofing or poisoning lets an attacker impersonate the gateway and mount a man-in-the-middle attack. IPv6 does not use ARP; it uses the Neighbor Discovery Protocol instead.

## VLANs & Subnetting Comparison (2)

1. A large organization wants to isolate different departments and user groups within the same physical network to improve security, reduce broadcast traffic, and manage network resources efficiently. The network administrator is considering either subnetting or VLANs to achieve this isolation. Compare subnetting and VLANs in this scenario and determine which technique is more appropriate for logical network isolation, explaining how the selected technique improves security and traffic management. [BSCCPL AME 21-08-2026 (BUET)]

Answer:

   Comparison

| Point | Subnetting | VLAN |
|---|---|---|
| Layer | Layer 3, network layer | Layer 2, data link layer |
| Method | Divides one IP block into smaller IP ranges | Divides one physical switch into separate logical broadcast domains |
| Basis of grouping | IP address range | Switch port, MAC address or protocol — independent of location |
| Broadcast domain | Separated only if a router sits between the subnets | Separated by definition, one per VLAN |
| Moving a user | The device must be re-addressed for the new subnet | Just change the port's VLAN; the user can sit anywhere in the building |
| Hardware needed | A router or L3 switch | A managed switch supporting 802.1Q |
| Traffic between groups | Routed, and can be filtered by ACL | Needs inter-VLAN routing, and can also be filtered by ACL |
| Flexibility | Tied to physical location and cabling | Fully logical, a department spread over three floors is still one VLAN |

   Which one is more appropriate — VLAN
   - The requirement is isolation within the SAME physical network — exactly what VLAN does at layer 2. Subnetting alone doesn't isolate anything at layer 2: two subnets on the same switch still share one broadcast domain, and a host can simply be re-addressed into the other group.
   - In practice both are used together (each VLAN given its own subnet), but VLAN is the technique that actually creates the isolation.

   How VLANs improve security: traffic of one VLAN never reaches another at layer 2 (a compromised Sales PC cannot sniff Finance traffic); all inter-VLAN traffic passes through a router/L3 switch, giving one enforcement point for ACLs/firewall rules; sensitive servers or guests can be isolated to their own VLAN; malware blast radius is limited to one VLAN.

   How VLANs improve traffic management: each VLAN is its own broadcast domain, so ARP/DHCP broadcasts stay confined instead of flooding the whole org — better performance and easier troubleshooting; QoS can be applied per VLAN (e.g. voice VLAN prioritized); users can be moved by changing a port setting, with no re-cabling or re-addressing.

2. **What is VLAN? Difference between static and dynamic VLAN.** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 550 (ET: BIBM)]*

Answer:

   What a VLAN is
   - A VLAN (Virtual Local Area Network) is a logical grouping of devices on one or more physical switches, so that they behave as if they are on a separate LAN of their own.
   - Each VLAN is its own broadcast domain. Devices in different VLANs cannot talk at layer 2 and need a router or a layer 3 switch to communicate.
   - VLANs are tagged with a 12-bit VLAN ID carried in the IEEE 802.1Q header, giving 4094 usable VLANs. A trunk port carries several VLANs between switches; an access port belongs to one VLAN.
   - Benefits: smaller broadcast domains, better security, logical grouping regardless of physical location, easier moves and changes, and per-VLAN QoS.

   Static vs dynamic VLAN

| Point | Static VLAN | Dynamic VLAN |
|---|---|---|
| How membership is decided | By the switch PORT; the administrator assigns each port to a VLAN | By the DEVICE; membership follows the MAC address, the user login or 802.1X authentication |
| Also called | Port-based VLAN | MAC-based or policy-based VLAN |
| Server needed | None | A VMPS or a RADIUS server holding the membership database |
| If a user moves to another port | The user is now in that port's VLAN — the administrator must reconfigure | The device keeps its own VLAN automatically, wherever it is plugged in |
| Configuration effort | Simple to set up, but heavy to maintain in a large network | Harder to set up, much easier to maintain afterwards |
| Security | Weaker — anyone plugging into the port joins that VLAN | Stronger — the device or user must be recognised first |
| Typical use | Most small and medium networks | Large campuses, hot-desking offices, BYOD and guest networks |

## High Availability & Redundancy Protocols (VRRP, HSRP) (1)

1. **State the network protocol of VRRP?** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1359 (ET: BUET)]*

Answer:

   - VRRP stands for Virtual Router Redundancy Protocol. It is a layer 3 (network layer) redundancy protocol.
   - It runs directly over IP as IP protocol number 112 — it does not use TCP or UDP.
   - Advertisements are sent to the multicast address 224.0.0.18 for IPv4 and FF02::12 for IPv6, with a TTL of 255 so that the packets never leave the local segment.
   - It is an open IETF standard, defined in RFC 3768 and RFC 5798.

   What it does
   - Several physical routers share one virtual IP address and one virtual MAC address (00:00:5E:00:01:XX, where XX is the VRRP group ID). Hosts use that virtual IP as their default gateway.
   - One router is elected Master by priority, and the rest are Backup. The Master sends advertisements every second.
   - If the Backup stops hearing advertisements, it takes over the virtual IP and MAC within about three seconds. The hosts notice nothing, because their gateway address never changes.
   - This removes the default gateway as a single point of failure.

   Comparison with HSRP
   - HSRP is Cisco proprietary, uses UDP port 1985 and multicast 224.0.0.2, and calls its roles Active and Standby.
   - VRRP is the open standard equivalent and works across vendors. GLBP is a third option that also load balances across the gateways.
