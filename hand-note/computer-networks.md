# Computer Networks — Hand Note

Source: `all-previous-year-answer/written-answers/computer-networks.md` and `all-previous-year-answer/mcq-answers/computer-networks.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Subnetting, CIDR & VLSM (22, 83)](#subnetting-cidr--vlsm-22-83)
2. [Networking Devices (Hub, Switch, Router, Bridge, Gateway, Modem) (30, 18)](#networking-devices-hub-switch-router-bridge-gateway-modem-30-18)
3. [IPv4 Addressing (Classes, Private/Public, Loopback) (16, 31)](#ipv4-addressing-classes-privatepublic-loopback-16-31)
4. [OSI Model (8, 31)](#osi-model-8-31)
5. [Bandwidth, Data Rate, Delay & Noise (Nyquist, Shannon) (13, 26)](#bandwidth-data-rate-delay--noise-nyquist-shannon-13-26)
6. [Routing & Routing Protocols (12, 18)](#routing--routing-protocols-12-18)
7. [Transmission Media & Cabling (14, 15)](#transmission-media--cabling-14-15)
8. [Networking Basics, Internet & Protocols (11, 16)](#networking-basics-internet--protocols-11-16)
9. [Email Protocols (SMTP, POP3, IMAP) (16, 11)](#email-protocols-smtp-pop3-imap-16-11)
10. [TCP & UDP (Transport Layer) (7, 19)](#tcp--udp-transport-layer-7-19)
11. [IPv6 Addressing (13, 13)](#ipv6-addressing-13-13)
12. [DHCP & APIPA (10, 13)](#dhcp--apipa-10-13)
13. [Multiplexing (FDM, TDM, WDM) (5, 17)](#multiplexing-fdm-tdm-wdm-5-17)
14. [Wi-Fi, Bluetooth & WiMAX (14, 7)](#wi-fi-bluetooth--wimax-14-7)
15. [DNS (Domain Name System) (6, 14)](#dns-domain-name-system-6-14)
16. [Data Communication Basics & Transmission Modes (4, 16)](#data-communication-basics--transmission-modes-4-16)
17. [Optical Fiber Communication (6, 14)](#optical-fiber-communication-6-14)
18. [Signals & Modulation (AM, FM, ASK, FSK, PSK, QAM) (6, 13)](#signals--modulation-am-fm-ask-fsk-psk-qam-6-13)
19. [Port Numbers & Sockets (9, 9)](#port-numbers--sockets-9-9)
20. [Network Types (PAN, LAN, MAN, WAN, Intranet, Extranet) (8, 10)](#network-types-pan-lan-man-wan-intranet-extranet-8-10)
21. [Data Link Layer, Flow Control & Congestion Control (6, 12)](#data-link-layer-flow-control--congestion-control-6-12)
22. [Cellular Networks (GSM, GPRS, LTE, 4G, 5G) (8, 9)](#cellular-networks-gsm-gprs-lte-4g-5g-8-9)
23. [MAC Address, ARP, RARP & ICMP (5, 11)](#mac-address-arp-rarp--icmp-5-11)
24. [TCP/IP Model (3, 13)](#tcpip-model-3-13)
25. [Network Topologies (2, 14)](#network-topologies-2-14)
26. [Web & File Transfer Protocols (HTTP, HTTPS, FTP, Telnet, SSH) (13, 2)](#web--file-transfer-protocols-http-https-ftp-telnet-ssh-13-2)
27. [NAT & PAT (0, 15)](#nat--pat-0-15)
28. [WAN, Telephony & VoIP (SONET, ATM, PSTN, IPTV) (9, 5)](#wan-telephony--voip-sonet-atm-pstn-iptv-9-5)
29. [PCM & Sampling (4, 7)](#pcm--sampling-4-7)
30. [Network Troubleshooting Commands (7, 2)](#network-troubleshooting-commands-7-2)
31. [Error Detection (Parity, Checksum, CRC) (3, 6)](#error-detection-parity-checksum-crc-3-6)
32. [OSI vs TCP/IP Comparison (0, 8)](#osi-vs-tcpip-comparison-0-8)
33. [Switching (Circuit vs Packet) (3, 5)](#switching-circuit-vs-packet-3-5)
34. [IP Packet Fragmentation & Tunneling (2, 4)](#ip-packet-fragmentation--tunneling-2-4)
35. [Satellite Communication (2, 4)](#satellite-communication-2-4)
36. [Client-Server, Peer-to-Peer & RPC (5, 0)](#client-server-peer-to-peer--rpc-5-0)
37. [SNMP & Network Management (4, 0)](#snmp--network-management-4-0)
38. [IoT & mmWave (0, 3)](#iot--mmwave-0-3)
39. [Spread Spectrum & CDMA (0, 3)](#spread-spectrum--cdma-0-3)
40. [Line Coding & Digital Encoding (1, 2)](#line-coding--digital-encoding-1-2)
41. [VLAN (1, 2)](#vlan-1-2)
42. [Firewall & Network Security (1, 1)](#firewall--network-security-1-1)
43. [Software Defined Networking (SDN) (0, 1)](#software-defined-networking-sdn-0-1)
44. [First-Hop Redundancy (VRRP & HSRP) (0, 1)](#first-hop-redundancy-vrrp--hsrp-0-1)

# TOPIC which may come in future exam

1. [Network Design (Hierarchical Model, Redundancy & High Availability)](#network-design-hierarchical-model-redundancy--high-availability-0-0)
2. [IPv4 to IPv6 Transition Mechanisms](#ipv4-to-ipv6-transition-mechanisms-0-0)
3. [Network Virtualization & Cloud Networking](#network-virtualization--cloud-networking-0-0)
4. [VPN & IPsec](#vpn--ipsec-0-0)
5. [Wireless Security (WEP, WPA2, WPA3)](#wireless-security-wep-wpa2-wpa3-0-0)
6. [Spanning Tree Protocol (STP)](#spanning-tree-protocol-stp-0-0)
7. [Quality of Service (QoS) & Traffic Shaping](#quality-of-service-qos--traffic-shaping-0-0)
8. [5G Architecture, Network Slicing & Edge Computing](#5g-architecture-network-slicing--edge-computing-0-0)
9. [MPLS (Multiprotocol Label Switching)](#mpls-multiprotocol-label-switching-0-0)
10. [Load Balancing, Proxy & CDN](#load-balancing-proxy--cdn-0-0)
11. [Link Aggregation (LACP) & Switch Port Security](#link-aggregation-lacp--switch-port-security-0-0)
12. [IoT Protocols (MQTT, CoAP, Zigbee, LoRa)](#iot-protocols-mqtt-coap-zigbee-lora-0-0)
13. [Wireshark & Packet Analysis](#wireshark--packet-analysis-0-0)
14. [Evolution from Circuit Switching to Packet Core (EPC & 5GC) (for BTCL AM syllabus)](#evolution-from-circuit-switching-to-packet-core-epc--5gc-for-btcl-am-syllabus-0-0)
15. [Call Flow, Session Management & Mobility Control (for BTCL AM syllabus)](#call-flow-session-management--mobility-control-for-btcl-am-syllabus-0-0)
16. [IMS Architecture for Voice & Multimedia Switching (for BTCL AM syllabus)](#ims-architecture-for-voice--multimedia-switching-for-btcl-am-syllabus-0-0)
17. [Mobile Core & Backhaul Architectures (Fronthaul, Midhaul, Backhaul) (for BTCL AM syllabus)](#mobile-core--backhaul-architectures-fronthaul-midhaul-backhaul-for-btcl-am-syllabus-0-0)
18. [Cloud RAN (C-RAN) & Open RAN (O-RAN) (for BTCL AM syllabus)](#cloud-ran-c-ran--open-ran-o-ran-for-btcl-am-syllabus-0-0)
19. [Mobile User Data Management & Authentication (for BTCL AM syllabus)](#mobile-user-data-management--authentication-for-btcl-am-syllabus-0-0)
20. [HLR, HSS & Registry Systems for Mobile Communication (for BTCL AM syllabus)](#hlr-hss--registry-systems-for-mobile-communication-for-btcl-am-syllabus-0-0)
21. [Radio Communication Basics (dB, Link Budget, Propagation & Fading) (for BTCL AM syllabus)](#radio-communication-basics-db-link-budget-propagation--fading-for-btcl-am-syllabus-0-0)

---

## Subnetting, CIDR & VLSM (22, 83)

### What is subnetting?
Subnetting means dividing one large IP network into smaller logical networks called **subnets**. Each subnet behaves like a separate network. Devices inside one subnet talk directly. Devices in different subnets need a **router**.

**Real-life analogy:** a big apartment building has one street address (the network). Inside, each flat has its own number (the subnet), and each room in a flat is a host. The postman (router) uses the building address first and the flat number next.

### Why do we need it?
Take a company with a Class C block `192.168.1.0/24` (256 addresses) and three departments.
- **Without subnetting:** all departments sit in one flat network. Only about 80 of the 256 addresses are really used, so many are wasted. Every broadcast reaches every device. Any department can reach any other department.
- **With subnetting:** the block is cut into three smaller networks, each sized for its department. Traffic stays inside the department, which improves speed. The departments are isolated, which improves security. Free space is left for growth.

| Department | Devices | Addresses given | Subnet |
|---|---|---|---|
| Sales | 20 | 32 | 192.168.1.0/27 |
| HR | 10 | 16 | 192.168.1.32/28 |
| IT | 50 | 64 | 192.168.1.64/26 |

### Basic ideas you must know
- An IPv4 address has **32 bits**, written as four octets (example `192.168.1.1`). It has a **network part** and a **host part**.
- Classful split: Class A = 8 network bits / 24 host bits, Class B = 16 / 16, Class C = 24 / 8.
- A **subnet mask** is a 32-bit number. Its **1s mark the network part** and its **0s mark the host part**. Default masks: Class A `255.0.0.0`, Class B `255.255.0.0`, Class C `255.255.255.0`.
- The 1s in a mask are always **contiguous** (all 1s first, then all 0s). So a valid mask octet can only be one of: `0, 128, 192, 224, 240, 248, 252, 254, 255`.
- **CIDR notation** writes the mask as `/n`, where n is the number of network bits. `/24` = `255.255.255.0`. This is shorter and it ignores classes.
- **Finding the network address:** do a bitwise **AND** between the IP address and the mask. Example: `200.1.2.20` AND `255.255.255.192` = `200.1.2.0`.
- **Wildcard mask** = `255.255.255.255 − subnet mask` (the mask inverted). `/29` mask `255.255.255.248` → wildcard `0.0.0.7`. Used in Cisco ACLs and OSPF.

### Mask octet values (memorize)

| Bits set in octet | Binary | Decimal | Block size in that octet |
|---|---|---|---|
| 1 | 10000000 | 128 | 128 |
| 2 | 11000000 | 192 | 64 |
| 3 | 11100000 | 224 | 32 |
| 4 | 11110000 | 240 | 16 |
| 5 | 11111000 | 248 | 8 |
| 6 | 11111100 | 252 | 4 |
| 7 | 11111110 | 254 | 2 |
| 8 | 11111111 | 255 | 1 |

So `/20` = 8+8+4 → `255.255.240.0`; `/22` = `255.255.252.0`; `/23` = `255.255.254.0`; `/19` = `255.255.224.0`; `/27` = `255.255.255.224`.

### How subnetting works (step by step)
Take a host bit or bits and use them as **subnet bits**. The network bits stay the same.
Example: Class C network `193.1.2.0`, we want 2 subnets. Borrow 1 host bit.
- Subnet 1 (bit = 0): `193.1.2.0` to `193.1.2.127`. Network ID `193.1.2.0`, broadcast `193.1.2.127`, usable hosts 126.
- Subnet 2 (bit = 1): `193.1.2.128` to `193.1.2.255`. Network ID `193.1.2.128`, broadcast `193.1.2.255`, usable hosts 126.
- Mask for both: `255.255.255.128` (`/25`).

```
IP  : 193.1.2.  1 | 0000000      <- 1 borrowed subnet bit, 7 host bits
          network | sub | host
Mask: 11111111.11111111.11111111.1 0000000  = /25
```

### Formulas

| Quantity | Formula | Symbols |
|---|---|---|
| Number of subnets | `2^s` | s = borrowed (subnet) bits = new prefix − default prefix |
| Total addresses per subnet (block size) | `2^h` | h = host bits = 32 − prefix |
| Usable hosts per subnet | `2^h − 2` | minus network address and broadcast address |
| Block size in the "interesting" octet | `256 − mask octet` | e.g. mask .224 → 32 |
| Network ID (GfG equation) | `floor(host octet ÷ block) × block` | done in the interesting octet |
| Broadcast | `network + block − 1` (or next network − 1) | |

- 2 subnets need 1 bit, 4 need 2 bits, 8 need 3 bits, 10–16 need 4 bits, 17–32 need 5 bits.
- We remove the **network address** (all host bits 0) and the **broadcast address** (all host bits 1).
- More subnets means fewer hosts per subnet. Splitting `/24` (254 hosts) into two `/25` gives 126 + 126 = 252 usable hosts, because two more addresses are lost.
- Exception: `/31` (point-to-point, RFC 3021) uses both addresses and `/32` is a single host route (not from GfG).

### Quick reference table

| Mask | CIDR | Subnets (from a /24) | Usable hosts | Block size |
|---|---|---|---|---|
| 255.255.255.0 | /24 | 1 | 254 | 256 |
| 255.255.255.128 | /25 | 2 | 126 | 128 |
| 255.255.255.192 | /26 | 4 | 62 | 64 |
| 255.255.255.224 | /27 | 8 | 30 | 32 |
| 255.255.255.240 | /28 | 16 | 14 | 16 |
| 255.255.255.248 | /29 | 32 | 6 | 8 |
| 255.255.255.252 | /30 | 64 | 2 | 4 |

Bigger blocks (third octet):

| CIDR | Mask | Total addresses | Usable hosts |
|---|---|---|---|
| /16 | 255.255.0.0 | 65,536 | 65,534 |
| /19 | 255.255.224.0 | 8,192 | 8,190 |
| /20 | 255.255.240.0 | 4,096 | 4,094 |
| /21 | 255.255.248.0 | 2,048 | 2,046 |
| /22 | 255.255.252.0 | 1,024 | 1,022 |
| /23 | 255.255.254.0 | 512 | 510 |

### Exam recipe for "find network, broadcast and hosts"
1. Find host bits: `32 − prefix`.
2. Block size = `2^host bits` (or `256 − mask octet`). Find the **interesting octet** (the octet where the mask is not 255 and not 0).
3. List the multiples of the block size in that octet. The network address is the multiple at or just below the given IP. Octets after it become 0.
4. Broadcast = next network − 1 (octets after the interesting one become 255). Usable range = network + 1 to broadcast − 1.
Example: `192.168.1.50/28` → block 16 → network `192.168.1.48`, broadcast `192.168.1.63`, hosts `.49` to `.62` (14 hosts).

**More GfG classless examples (equation method):**

| Given | Calculation | Network | Broadcast | First host | Last host |
|---|---|---|---|---|---|
| 192.168.1.65/28 | 65 ÷ 16 = 4.06 → 4 × 16 = 64 | .64 | .79 | .65 | .78 |
| 192.168.20.166/25 | 166 ÷ 128 = 1.29 → 128 | .128 | .255 | .129 | .254 |
| 192.168.30.14/29 | 14 ÷ 8 = 1.75 → 8 | .8 | .15 | .9 | .14 |
| 192.168.20.86/30 | 86 ÷ 4 = 21.5 → 84 | .84 | .87 | .85 | .86 |

GfG also does a classful-B example: `172.16.0.0/25` → subnets `2^(25−16) = 512`, hosts `2^(32−25) − 2 = 126`. First subnet: `172.16.0.0`, hosts `.1`–`.126`, broadcast `172.16.0.127`.

Worked examples from GfG for host counting:
- `9.1.5.31` is Class A. Mask `255.0.0.0`. AND gives network `9.0.0.0`. Host bits 24, so usable hosts `2^24 − 2 = 16,777,214`. Broadcast `9.255.255.255`.
- `201.20.30.40` is Class C. Mask `255.255.255.0`. Network `201.20.30.0`. Hosts `2^8 − 2 = 254`. Broadcast `201.20.30.255`.

### Worked example A — interesting octet is the 3rd octet
**`172.16.128.123/22`**
1. Host bits = 32 − 22 = 10 → total `2^10 = 1024`, usable **1022**.
2. Mask: 8+8+6 → `255.255.252.0`. Interesting octet = 3rd, block = 256 − 252 = **4**.
3. Multiples of 4 in 3rd octet: …124, **128**, 132… → network `172.16.128.0`.
4. Broadcast = next network (`172.16.132.0`) − 1 = `172.16.131.255`.
5. Usable: `172.16.128.1` – `172.16.131.254`.

### Worked example B — divide into equal subnets
**`10.10.0.0/16` into 8 equal subnets; find mask and the 3rd subnet's first/last host.**
1. 8 = `2^3` → borrow 3 bits → new prefix `/19` → mask `255.255.224.0`.
2. Block in 3rd octet = 256 − 224 = 32. Subnets: `10.10.0.0`, `10.10.32.0`, **`10.10.64.0`**, `10.10.96.0`, … `10.10.224.0`.
3. 3rd subnet: network `10.10.64.0`, first host `10.10.64.1`, last host `10.10.95.254`, broadcast `10.10.95.255`. Each subnet has 8,190 usable hosts.

### Worked example C — "requirement" questions (choose the mask)
- **"Class C into max 14 subnets, each up to 14 hosts"** → need 4 subnet bits (16 subnets) and 4 host bits (`2^4 − 2 = 14`). Mask `255.255.255.240` (/28).
- **"5 subnets, each at least 16 hosts" (classful)** → 3 bits give 8 subnets; 5 host bits give 30 hosts (4 host bits give only 14). Mask `255.255.255.224` (/27).
- **"200 hosts"** → `2^8 − 2 = 254 ≥ 200`, `2^7 − 2 = 126` is too small → `/24`, `255.255.255.0`.
- **"254 usable hosts"** → `/24`, `255.255.255.0`.
- **"LANs with 5 to 26 hosts"** → biggest is 26 → need 5 host bits (30) → `255.255.255.224`.
- **"Class A, 20 subnets, 260 hosts each; can 255.255.255.0 be used?"** → `/24` gives only 254 hosts < 260 → **No**. Use `/23` (`255.255.254.0`, 510 hosts; still gives `2^15` subnets).

### Worked example D — classful "subnets and hosts" (borrowed from the default)
- **`172.16.0.0/19`** (Class B, default /16): subnet bits = 3 → **8 subnets**; host bits = 13 → **8,190 hosts** each.
- **`172.20.0.0/27`** (Class B): subnet bits = 11 → **2,048 subnets**; host bits = 5 → **30 hosts**.
- **Class B with mask `255.255.248.0`**: host bits = 11 → **2,046 hosts**; subnet bits 5 → 32 subnets.
- **`255.255.240.0` on Class B**: 4 subnet bits → 16 subnets, 12 host bits → 4,094 hosts.
- **`255.224.0.0`**: first octet 255 only → **Class A** mask with 3 extra bits → **8 subnets** (`2^21 − 2` hosts each).
- **`200.10.10.10/20`**: total addresses = `2^(32−20) = 4,096`.

### VLSM (Variable Length Subnet Mask)
**Problem with fixed-length subnetting (FLSM):** all subnets have the same size. If one department needs 10 addresses and another needs 50, both get 254. A lot is wasted.
**VLSM** allows subnets of different sizes inside the same network. A small mask (like `/25`) gives many hosts; a large mask (like `/29`) gives few hosts.

**VLSM method**
1. Work out the number of hosts each subnet needs.
2. Sort the needs from largest to smallest.
3. Give the largest requirement first, using the smallest prefix that fits. The next subnet starts right after the previous one ends.

**Full GfG example:** block `192.168.1.0/24`

| Department | Hosts needed | Prefix | Subnet | Usable range | Broadcast |
|---|---|---|---|---|---|
| Sales & Purchase | 120 | /25 (126) | 192.168.1.0 | .1 – .126 | .127 |
| Development | 50 | /26 (62) | 192.168.1.128 | .129 – .190 | .191 |
| Accounts | 26 | /27 (30) | 192.168.1.192 | .193 – .222 | .223 |
| Management | 5 | /29 (6) | 192.168.1.224 | .225 – .230 | .231 |

`/28` could also hold 5 hosts, but `/29` wastes less. With VLSM only 222 usable addresses are used. FLSM would give 254 × 4 = 1,016 addresses, so VLSM saves about 78%.

**VLSM example 2 (exam):** `14.24.74.0/24`, Subnet A needs 120, Subnet B needs 60.
- A: 120 → 7 host bits (126) → `14.24.74.0/25`, broadcast `14.24.74.127`.
- B: 60 → 6 host bits (62) → `14.24.74.128/26`, broadcast `14.24.74.191`.
- Free space left: `14.24.74.192/26`.

**VLSM example 3 (large hosts):** A = 2000, B = 1000, C = 6000, D = 8000 hosts. Sorted: 8000, 6000, 2000, 1000. Note `192.168.0.0/20` has only 4,096 addresses, so it **cannot** hold 17,000 hosts; the exam answer assumes a big enough block such as `192.168.0.0/16` (not from GfG):

| Dept | Hosts | Prefix (usable) | Network | First host | Last host | Mask |
|---|---|---|---|---|---|---|
| D | 8000 | /19 (8190) | 192.168.0.0 | 192.168.0.1 | 192.168.31.254 | 255.255.224.0 |
| C | 6000 | /19 (8190) | 192.168.32.0 | 192.168.32.1 | 192.168.63.254 | 255.255.224.0 |
| A | 2000 | /21 (2046) | 192.168.64.0 | 192.168.64.1 | 192.168.71.254 | 255.255.248.0 |
| B | 1000 | /22 (1022) | 192.168.72.0 | 192.168.72.1 | 192.168.75.254 | 255.255.252.0 |

**VLSM advantages:** efficient use of IPs, flexible design, easy growth, less broadcast, very important for public IPs.
**VLSM disadvantages:** needs careful planning and skill, more configuration and documentation, risk of IP conflicts if done wrongly, old hardware or protocols may not support it, needs trained staff. VLSM needs a **classless routing protocol** that carries the mask (RIPv2, OSPF, EIGRP), not RIPv1.

![Subnetting example: the block 192.168.1.0/24 branches down into three departments, Sales with 20 devices, HR with 10 devices and IT with 50 devices](images/subnetting-example.webp)

*Work this example through and VLSM becomes mechanical. One **/24 gives 256 addresses (254 usable)**, and the three departments need very different amounts, so giving each an equal share would waste most of them. The VLSM rule is **allocate the largest requirement first**: **IT needs 50**, so it gets a **/26** (62 usable) covering .0-.63; **Sales needs 20**, so it gets a **/27** (30 usable) covering .64-.95; **HR needs 10**, so it gets a **/28** (14 usable) covering .96-.111. Everything from .112 onward is still free for growth. Remember the two addresses you can never assign to a host in each subnet — the **all-zeros network address** and the **all-ones broadcast address** — which is why usable hosts are always **2^n - 2**. (Diagram: GeeksforGeeks, "Introduction to Subnetting".)*
The big block is cut into pieces of different sizes. The biggest need is served first and each next block starts where the last one ended.

### CIDR (Classless Inter-Domain Routing)
- CIDR is a method of IP address allocation and routing that gives addresses by **prefix length**, not by fixed class A/B/C. It was introduced because classful blocks wasted space (GfG: a Class B block wastes tens of thousands of hosts for a small organization; Class A is far too big; Class C is too small for a growing network).
- Notation `a.b.c.d/n`.

**Rules for a valid CIDR block (GfG):**
1. All addresses must be **contiguous**.
2. Block size must be a **power of 2**.
3. The **first address must be divisible by the block size** (its last host bits are all 0).

**GfG validation example:** Is `100.1.2.32` – `100.1.2.47` a valid block? 16 addresses (`2^4`) ✓, contiguous ✓, first IP last octet `00100000` → last 4 bits are 0 ✓ → **valid** (`100.1.2.32/28`).

**Range → prefix example:** `10.12.2.0` to `10.12.3.255` = 512 addresses = `2^9` → prefix `32 − 9 = /23`; `10.12.2.0` is divisible (2 is even in 3rd octet) → **`10.12.2.0/23`**.

**Longest prefix match:** when a router has several CIDR entries that match a destination, it chooses the entry with the **longest prefix** (most specific). Example: packet to `131.23.151.76`; table has `131.16.0.0/12`, `131.28.0.0/14`, `131.19.0.0/16`, `131.22.0.0/15`. Check each: `/12` → 131.16–131.31 ✓; `/14` → 131.28–131.31 ✗; `/16` → 131.19 only ✗; `/15` → 131.22–131.23 ✓. Longest matching = **/15** → that entry's interface is used.

**CIDR advantages:** efficient IP usage, flexible allocation, route aggregation (faster routing), lower admin overhead.
**CIDR disadvantages:** more complex to manage, old devices may not support it, firewall/ACL rules become harder.

### Subnetting vs supernetting
**Subnetting vs supernetting:** subnetting splits one network into many. Supernetting (route aggregation) joins many small networks into one bigger block to keep routing tables small.

**Supernetting conditions (GfG):** networks must be contiguous, all of equal size (power of 2), and the first network ID must be exactly divisible by the total supernet size.
**GfG example:** `200.1.0.0/24`, `200.1.1.0/24`, `200.1.2.0/24`, `200.1.3.0/24` → 4 blocks × 256 = 1024 = `2^10`; first address has its last 10 bits 0 → supernet **`200.1.0.0/22`**, mask `255.255.252.0`.

| Point | Subnetting | Supernetting |
|---|---|---|
| Action | Divide one network | Combine many networks |
| Mask bits | Increase (borrow host bits) | Decrease (borrow network bits) |
| Mask used | Longer (e.g., /24 → /26) | Shorter (e.g., /24 → /22) |
| Goal | Less broadcast, security, IP efficiency | Smaller routing table, faster lookup |
| Also called | — | Route summarization / aggregation |

| Point | FLSM | VLSM |
|---|---|---|
| Subnet sizes | All equal | Different |
| Wastage | High | Low |
| Routing protocol | Classful works (RIPv1) | Needs classless (RIPv2, OSPF, EIGRP) |
| Planning | Simple | Complex |

### Advantages of subnetting
- **Better security:** departments are isolated (HR data is hidden from Sales).
- **Less broadcast traffic** and better performance. Important subnets (like video conferencing) can get priority.
- **Easier management:** small networks are simpler to monitor and fix.
- **Efficient use** of IP addresses.

### Disadvantages
- Two addresses are lost in every subnet (network and broadcast).
- More equipment (routers, switches) means more cost.
- Planning, documentation and routing become more complex.

### Router command for Internet access (Cisco, not from GfG)
To let an inside network reach the ISP, the gateway router needs a **default route** (and usually NAT):
```
Router(config)# ip route 0.0.0.0 0.0.0.0 <ISP-next-hop-IP>
Router(config)# ip route 0.0.0.0 0.0.0.0 Serial0/0/0
```
- Line 1: send every unknown destination (`0.0.0.0/0`) to the ISP's next-hop IP.
- Line 2: same idea, but uses the exit interface instead of a next-hop IP.

### Common exam traps & quick MCQ facts
- Usable hosts = `2^h − 2`, not `2^h`. "How many addresses" means `2^h` (no minus 2).
- `255.255.255.224` → **30** hosts; `.240` → 14; `.248` → 6; `.252` → 2 (used for point-to-point links).
- `/30` = 2 usable hosts — the classic router-to-router link mask.
- `/23` → 510 hosts, `/22` → 1022, `/21` → 2046, `/20` → 4094.
- A host address can end in `.0` or `.255` in a `/23` or bigger block (e.g., `192.168.10.255` in `192.168.10.0/23` is a valid host).
- Network address of `178.112.13.10/8` = `178.0.0.0` (CIDR overrides the class).
- `172.16.66.0/21` → block 8 in 3rd octet → subnet `172.16.64.0`.
- `192.168.7.1` and `192.168.8.1` are on the same subnet only with mask `255.255.240.0` (/20 covers `192.168.0.0`–`192.168.15.255`); /21 splits them (0–7 and 8–15).
- Mask octets other than 0/128/192/224/240/248/252/254/255 are **invalid**.
- Wildcard of `/26` = `0.0.0.63`.
- VLSM needs classless routing protocols; RIPv1 and IGRP are classful.
- Subnetting increases mask bits; supernetting decreases them.
- Bit count for subnets: 10 subnets need 4 bits (`2^3 = 8` is not enough).
- Network address = IP AND mask; broadcast = IP OR wildcard.

### How to answer the previous questions
- **"Given IP/prefix (or IP + mask), find network, broadcast, first/last host, mask, hosts"** (e.g., `192.168.10.100/26`, `102.168.1.50` + `.240`, `192.168.111.169/28`, `192.168.5.154/27`, `172.16.236.92/27`): use the exam recipe. Answers: `/26` → `192.168.10.64`–`.127`, hosts `.65`–`.126`; `.240` → `102.168.1.48`/`.63`; `/28` → `.160`/`.175`, hosts `.161`–`.174`; `/27` → `.128`/`.159`; `172.16.236.92/27` → `172.16.236.64`/`.95`, mask `255.255.255.224`.
- **3rd-octet cases** (`/22`, `/23`, `/21`, `/20`, mask `255.255.192.0`): work in the 3rd octet (worked example A). `10.2.3.20/22` → `10.2.0.0`–`10.2.3.255`, mask `255.255.252.0`, 1022 hosts. `172.3.16.156/23` → `172.3.16.0`, mask `255.255.254.0`, 510 hosts. `192.168.10.0/23` → 510 usable, mask `255.255.254.0`, broadcast `192.168.11.255`, last host `192.168.11.254`. `172.168.128.0/20` → broadcast `172.168.143.255`, 4094 hosts. `168.20.96.63` + `255.255.192.0` → `168.20.64.0` / `168.20.127.255`, 16,382 hosts. `10.0.0.100` + `255.255.240.0` → `10.0.0.0`.
- **2nd-octet / big blocks** (`192.9.205.31/16`, `240.133.10.20/8`, `178.112.13.10/8`): zero/255 the host octets: `192.9.0.0` / `192.9.255.255`, 65,534 hosts; `240.0.0.0`, mask `255.0.0.0`, `2^24 − 2` hosts.
- **"Divide into N equal subnets"** (4, 8, 16, 32 subnets): borrow `log2 N` bits (worked example B). `192.168.1.0/24` into 4 → `/26` (`255.255.255.192`): `.0`, `.64`, `.128`, `.192`. `212.15.180.0/24` into 16 → `/28`, 14 hosts each. `172.168.10.0/24` into 32 → `/29`: subnet 1 hosts `.1`–`.6`, subnet 32 = `172.168.10.248`, hosts `.249`–`.254`. `172.18.10.0/23` into 4 → `/25`: `172.18.10.0`, `.10.128`, `.11.0`, `.11.128`. `172.16.20.0/25` into 4 → `/27`: `.0`, `.32`, `.64`, `.96`. `200.1.2.0/24` with 3 subnets → borrow 2 bits (`/26`) and use 3 of the 4.
- **"Nth subnet" questions** (`192.168.0.0/29`, 10th and 22nd): subnet k starts at `(k − 1) × block`. 10th → `192.168.0.72`, hosts `.73`–`.78`; 22nd → `192.168.0.168`, hosts `.169`–`.174`.
- **VLSM / unequal requirements** (120 & 60, 50 & 23 PCs, departments with 2000/1000/6000/8000, `245.248.128.0/20` among departments): sort largest first, pick the smallest fitting prefix, place blocks back to back. `172.16.2.1/22` for 50 and 23 PCs → `172.16.0.0/26` (`.1`–`.62`, bc `.63`) and `172.16.0.64/27` (`.65`–`.94`, bc `.95`). For `245.248.128.0/20` (GATE style: half, quarter, quarter) → `245.248.128.0/21`, `245.248.136.0/22`, `245.248.140.0/22`.
- **"Choose the mask for a requirement"** (14×14, 5×16, 200 hosts, 254 hosts, 5–26 hosts, Class A 20×260): see worked example C.
- **"How many subnets and hosts"** (`172.16.0.0/19`, `172.20.0.0/27`, `255.255.240.0`, Class B mask 248, `255.224.0.0`, `192.168.100.9/26`): see worked example D. For `192.168.100.9/26` → total subnets 4, block size 64, valid hosts 62, total hosts 64.
- **"Max hosts with 255.255.255.224"** → 30. **"Valid hosts with 255.255.255.192"** → 62.
- **"Two computers in the same /28 subnet — valid assignment?"** → both IPs must lie in the same 16-block and must not be the network or broadcast (e.g., `.17` and `.30` are valid; `.15` and `.17` are not).
- **"CIDR prefix for a range / block granted"** → count addresses, take `log2`, check alignment (`10.12.2.0/23`). `205.16.37.39/28` → first `205.16.37.32`, last `205.16.37.47`. `2.2.2.64/20` needing 10 subnets → 4 more bits → `/24`.
- **"Which interface does the CIDR router use"** → longest prefix match (see CIDR section).
- **"Router command for internet access"** → default static route `ip route 0.0.0.0 0.0.0.0 <next-hop>` (plus NAT overload for private addresses).
- **"Identify class, network, directed broadcast, limited broadcast"** (`1.2.3.4`, `130.1.2.3`, `220.15.1.10`, `200.1.10.100`, `172.16.99.45`): class by first octet, network = default mask AND, directed broadcast = host bits all 1, limited broadcast is always `255.255.255.255`. E.g., `130.1.2.3` → Class B, `130.1.0.0`, `130.1.255.255`. `172.16.99.45` → `255.255.0.0`, `172.16.0.0`, `172.16.255.255`.
- **"Class, type, wildcard"** (`192.168.19.24/29`) → Class C, private, 6 hosts, network `.24`, broadcast `.31`, mask `255.255.255.248`, wildcard `0.0.0.7`.
- **"192.168.1.0/22 usable hosts"** → `2^10 − 2 = 1022` (the proper network ID is `192.168.0.0/22`).
- **"Two subnets of 192.16.0.0"** → `/25`, 126 hosts each; first subnet `192.16.0.0`, first host `.1`, last host `.126`, broadcast `.127`.
- **Theory: "What is subnet / subnet mask, why used, benefits"** → definition + the advantages list + the department example above.

*Source (GfG): introduction-to-subnetting, introduction-of-variable-length-subnet-mask-vlsm, how-to-calculate-number-of-host-in-a-subnet, role-of-subnet-mask — https://www.geeksforgeeks.org/computer-networks/introduction-to-subnetting/ ; https://www.geeksforgeeks.org/computer-networks/classless-inter-domain-routing-cidr/ ; https://www.geeksforgeeks.org/computer-networks/ipv4-classless-subnet-equation/ ; https://www.geeksforgeeks.org/computer-networks/supernetting-in-network-layer/*

**Previous MCQ questions:**
- **You are given the IP address 192.168.10.100/26. Answer the following question.** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 378]]*
- **Given, IP address: 102.168.1.50 and Subnet Mask: 255.255.255.240** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 397]]*
- **An IP address is given 192.168.3.0, need to 254 useable host. What is the CIDR value and subnet mask?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*
- **What is IP class and number of sub-networks if the subnet mask is 255.224.0.0?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
- **What is the maximum number of IP addresses that can be assigned to be the host on a local subnet that uses the 255.255.255.224 subnet mask?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*
- **How many address is there 200.10.10.10/20** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*
- **Which is suitable subnet mask for 200 host?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*
- **An organization is granted a block; one address is 2.2.2.64/20. The organization needs 10 subnets. What is the subnet prefix length?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*
- **What is the network address for the IP address 178.112.13.10/8?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*
- **On a class B network, how many hosts are available at each site with subnet mask of 248?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*
- **Suppose you need to assign IPv4 address to two computers of your company so that the both computers belong to the subnet. 255.255.255.240. Which of the following is a valid assignment?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)]*
- **Network 10.20.30.0 was assigned to the ITGod company to connect its ISP. The administrator of ITGod would like to configure one router with commands to access the internet. Which commands could be configured on the Gateway Router to allow internet access to the center network?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET:…
- **Classless Inter Domain Routing (CIDR) receives a packet with address 131.23.151.76. The routers routing table has the following entries** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*
- **Suppose, a Class C network address is 192.168.10.0 and subnet mask is 255.255.255.192. How many valid hosts per subnet can be obtainable?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
- **To divide a class C network into a maximum of 14 subnets – each capable of having up to 14 hosts, the subnet mask used should be:** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*
- **To divide a class C network into a maximum of 14 subnets- each capable of having up to 14 hosts. The subnet mask used should be ____** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*
- **To divide a class C network into a maximum of 14 subnets – each capable of having up to 14 hosts, the subnet mask use should be-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)]*
- **What is the maximum number of IP addresses that can be assigned to hosts on a local subnet that uses the 255.255.255.224 subnet mask?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*
- **You need to subnet a network that has 5 subnets, each with at least 16 hosts. Which classful subnet mask you use?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*
- **The network address of 172.16.0.0/19 provides how many subnets and hosts?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*
- **What is the subnetwork number of a host with an IP address of 172.16.66.0/21?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*
- **Which of the following subnet masks identifies 192.168.7.1 and 192.168.8.1 as being on the same subnet?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*

**Previous Written questions:**
- **An organization is granted the IPv4 network block 14.24.74.0/24 and needs to segment it into two subnets: Subnet A (requires 120 addresses) and Subnet B (requires 60 addresses). Allocating sequentially from the requirement first to maximize remaining address space, state only the Network Address (with its CIDR mask) and the Broadcast Address for both su…
- **An organization has been assigned the IPv4 network address 192.168.1.0/24. As part of the network deployment, the network administrator is required to divide the address space into four equal-sized subnets to support different departments. Determine the Network Address, Subnet Mask (both CIDR and dotted-decimal notation).** *[Officer (IT) 31 Jul 2026 bs…
- **Subnetting logic requires precise binary calculation. A network engineer is tasked with dividing the internal network 192.168.10.0/24 into exactly 4 equal subnets for four different bank branches. Show the mathematical calculation to determine how many bits must be borrowed to create 4 subnets, and state the new Subnet Mask in both CIDR notation and dec…
- **Network Address, Broadcast Address, Subnet Mask and Usable Host IP Range of: 10.0.0.0/30, 192.168.0.0/23, 172.16.1.0/24.** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*
- **A bank has the network block 192.168.10.0/24. The IT manager wants to divide this into 4 equal subnets.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **What is subnetting? For the network 192.168.1.0/22, how many usable host addresses does it have?** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **Given IP address 10.0.0.100 and Subnet mask 255.255.240.0 which is network address?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1449 (ET: N/A)]*
- **Given IP address 10.10.0.0/16, you have divide the network into eight equal subnets. Find the subnet mask in dotted decimal and CIDR notation. Also find the first and last usable IP addresses of third subnet.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1362 (ET: BUET)], [DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1440 (ET: BUET)]*
- **Subnet mask & Total host calculation.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **Given the network 245.248.128.0/20, divide the address space among three departments as follows:**
- **Find out the network address and Broadcast address of the address: 192.168.0.0/28** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1360 (ET: BUET)]*
- **(a) An organization wants to divide its LAN IP address 192.168.0.0/24 into 4 subnets according to buildings. The buildings IP address creiteria are given below.**
- **(a) A network has been assigned the IP address 200.1.2.0/24. It has 3 subnets. Determine the following for each subnet:** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*
- **The IP address of a device in a network is 172.16.128.123/22. Answer the following questions:** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1343 (ET: N/A)]*
- **Find the network address, subnet mask, broadcast address, and usable host IP range for the following IP address: 192.9.205.31/16.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1339 (ET: N/A)]*
- **What is the CIDR Prefixes exactly represents the range of IP addresses 10.12.2.0 to 10.12.3.255?** *[BCIC Assistant Programmer 14.02.2025 compact it 1328 (ET: BUET)]*
- **Given IP address 192.168.0.0/28, determine Network address, Broadcast address, First usable IP, Last usable IP.** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*
- **Given an IP address 192.168.111.169/28. Then Determine the (i) Network address (ii) Broadcast address (iii) First usable Host (iv) Last usable Host.** *[BBA Assistant Maintenance Engineer 12.07.2025 compact it 1431 (ET: BUET)]*
- **What is the maximum number of valid hosts in a network?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Given IP address 10.2.3.20/22 find the Total valid Host address in this IP?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Given IP address 192.168.1.50, Subnet Mask: 255.255.255.240. Find the valid IP range. Also find Network address and Broadcast address.** *[NWPGCL Assistant Manager (ICT) 12.01.2024 compact it 292 (ET: BUET)], [BTCL Assistant Manager (Technical) 2023 compact it 594 (ET: BUET)], [BPDB Assistant Engineer (CSE) 10.05.2024 compact it 389 (ET: BUET)], [BIWTA…
- **Given IP Address: 192.168.5.154/27, Calculate a) Network Address b) First valid host c) Last valid host d) Broadcast address e) Subnet mask** *[NSDA Assistant Maintenance Engineer 11.05.2024 compact it 383 (ET: N/A)]*
- **Given IP address 192.168. 2.0/ 24; Determine to network address and broadcast address.** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 405 (ET: N/A)]*
- **Given a (slash) /26 based network address. Find Subnet mask, broadcast address, number of host, Number of valid host and number of subnet.** *[BKSP Assistant Programmer 13.07.2024 compact it 1459 (ET: N/A)]*
- **(a) Given 4 Network interface in a table and find which of the following network is on which network.** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 433 (ET: BUET)]*
- **6.10 An organization is granted the IPv4 network block 14.24.74.0/24 and needs to segment it into two subnets: Subnet A (requires 120 addresses) and Subnet B (requires 60 addresses). Allocating sequentially from the requirement first to maximize remaining address space, state only the Network Address (with its CIDR mask) and the Broadcast Address for bo…
- **An IP address subnet mask is 255.255.255.224 which is the subnet address in this block?** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 507 (ET: N/A)]*
- **What do you mean by Subnet and Subnet Mask? The network address of 172.16.0.0/19 provides how many subnets and hosts? What is the function of OSPF?** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 536 (ET: MIST)]*
- **In HR department have 12 IP enable devices are available in our office and have a big IP block 172.16.5.0/24. To consider your HR department find a suitable IP block than also answer the following question.**
- **(b) Find out the default mask, network address and broadcast address of the classful IPv4 address: 172.16.99.45** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 480 (ET: N/A)]*
- **Identify the class, network IP address, direct broadcast address and limited broadcast address of the following IP address: (i) 1.2.3.4 (ii) 130.1.2.3 (iii) 220.15.1.10 (iv) 200.1.10.100** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 637 (ET: N/A)]*
- **What is the subnet mask in 10.2.1.3/22 network?** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 637 (ET: N/A)]*
- **Given IP Address: 192.168.5.154/26, Calculate network address and subnet mask.** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 657 (ET: N/A)]*
- **Which subnet mask would be appropriate for address range to submit for up to LANs, with each LAN contains 5 to 26 hosts?** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 659 (ET: N/A)]*
- **Given IP Address: 192.168.19.24/29, find out the following IP Class & type, Number of Host, Network address, Broadcast address, Wildcard, and Subnet mask.** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 659 (ET: N/A)]*
- **Find network address, subnet mask, broadcast address and IP host range of 192.168.100.128/26** *[GTCL Assistant Engineer (CSE) 2022 compact it 685 (ET: BUET)]*
- **What is subnet mask? Given IP address 192.168.0.0/29 find 10^{\text{th}} and 22^{\text{th}} subnet first host address and last host address.** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 701 (ET: BUET)]*
- **Given IP: 168.20.96.63, Subnet mask: 255.255.192.0 Find network address, broadcast address and number of host.** *[Petrobangla Assistant Manager (IT) 16.09.2022 compact it 712 (ET: BUET)]*
- **An IP address is: 172.162.100.25/27, Find out the following: (a) Network Address (b) IP class (c) Subnet mask (d) Broadcast address (e) Hosts per subnet** *[IDRA Assistant Network Administrator 2022 compact it 727 (ET: N/A)]*
- **A network IP address is 172.16.236.92/27. Find out the: (a) Subnet mask (b) Network Address (c) Broadcast Address** *[NWPGCL Junior Assistant Manager (IT) 2022 compact it 731 (ET: N/A)]*
- **Given IP address 172.3.16.156/23 and find out the following answer: (i) Network address (ii) Subnet mask (iii) Number of host** *[BOF Assistant Programmer 2022 compact it 733 (ET: MIST)]*
- **Answer the following: (i) 192.168.10.0/23, How many usable address? (ii) 192.168.10.0/23, Find subnet mask. (iii) 192.168.10.0/23, Find Broadcast Address. (iv) 192.168.10.0/23, What is last usable host?** *[BTCL Assistant Manager (Technical) 2021 compact it 764 (ET: BUET)]*
- **(ii) CIDR কী? 192.168.100.9/26 IP address থেকে (a) Total subnets (b) Block size (c) Valid Hosts (d) Total hosts বের করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 788 (ET: N/A)]*
- **(a) What is the usable number of host IP addresses available on a network that has a /26 mask? Write down the subset mask of this network. Write down the first and the last IP address that can be assigned to host PCs if the network address is 192.168.30.128/26. What address should be used for broadcast purpose in this Network?** *[BPSC Sub-Assistant Eng…
- **Answer the following: (i) 192.168.10.2/28, Find subnet mask. (ii) 192.168.10.2/28, Find Network Address. (iii) 192.168.10.2/28, Find IP Address of the first host? (iv) 192.168.10.2/28, Find IP Address of the last host? (v) 192.168.10.2/28, Find Broadcast Address.** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **A network address is given 172.18.10.0/23, divide this network address into 4 subnets and find every subnet address, start address, subnet mask, broadcast address etc.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 843-844 (ET: N/A)]*
- **A network address is given 172.168.0.0/28, divide this network address into 4 subnets and find every subnet address, start address, subnet mask, broadcast address etc.** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 856 (ET: N/A)]*
- **In a “Class A” network total 20 subnets are needed with maximum 260 hosts per subnets. Can 255.255.255.0 subnet mask be used in this?** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 862 (ET: BUET)]*
- **Find Network address, Valid Host, Subnet mask and Broadcast address from 172.16.128.120/25.** *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 compact it 867 (ET: BUET)]*
- **What is the range of class C IPv4 address? Suppose, Class C network has four subnets. How many usable PC needed each subnet?** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 875-876 (ET: BUET)]*
- **(a) What is the subnet mask of 10.2.1.3/26 and What is the usable number of IP address on network that has a 26 mask?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 886 (ET: N/A)]*
- **172.168.128.0/20 এর Broadcast Address বের কর এবং কতগুলো Computer (Host) Connect করা যাবে?** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 913 (ET: BUET)]*
- **Suppose a network with IP address 192.16.0.0 is divided into 2 subnets, find number of hosts per subnet. Also for the first subnet, find- (i) First Subnet address (ii) First host address (iii) Last host address (iv) Broadcast address** *[BAUST Assistant Programmer 2021 compact it 919 (ET: N/A)]*
- **Find the Subnet mask from the following IP: 192.168.3.0/22** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 922 (ET: N/A)]*
- **VLSM Subnetting. Given an IP address, 192.168.0.0/20 For creating 4 subnets department of A, B, C, D with 2000, 1000, 6000 and 8000 hosts, find out every department first and last IP address. Also write the subnet mask of q.x.y.z/notation.** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 927 (ET: CTI)]*
- **You are given a IP address 172.16.20.0/25 have four subnets. For each department find the following information. (CSE, EEE, IPE, PME)** *[NRCC Assistant Programmer 2021 compact it 931 (ET: N/A)]*
- **Using the IP address 192.168.10.0/23 find out- (i) Subnet/First address (ii) Last Address (iii) Subnet mask** *[SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)]*
- **Consider the IP address 10.20.30.0/25 now answer the below question: (i) What is the subnet mask of the above IP address? (ii) How many host per subnet have? (iii) What is the Broadcast address of this 10.20.30.0/3 IP address?** *[Janata Bank Assistant System Administrator 2021 compact it 938 (ET: N/A)]*
- **২. 192.168.10.0/28 এর জন্য সাবনেট মাস্ক হবে কোনটি?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **A IP Address is: 172.16.128.120/25 now answers the following questions: (i) What is the network address of this IP? (ii) What is the subnet mask? (iii) What is the broadcast address? (iv) How many connection is possible in this network?** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 975 (ET: BUET)]*
- **(a) A IP address is 172.20.0.0/27. How many subnets and hosts per subnet?** *[National University Assistant Programmer 2020 compact it 977 (ET: DU)]*
- **Given IP address 172.16.128.120/25 what is the subnet mask, network address, broadcast address and total usable host in this network?** *[NACTAR Assistant Instructor (ICT) 2020 compact it 991 (ET: N/A)]*
- **Given IP address is 172.168.10.0/24, administrator wants to create 32 subnets, then find out sub netmask, number of address of each subnet, first and last address of subnet 1, first and last address of subnet 32.** *[Combined 4 Banks Assistant Programmer 2020 compact it 1012 (ET: DU)]*
- **Given IP Address 180.79.35.5/24, Find the (i) Network address (ii) Broadcast address (iii) Subnet mask (iv) Total valid host (v) IP address class** *[PGCB Sub-Assistant Engineer (CSE) 2020 compact it 1043 (ET: BUET)]*
- **(b) Find subnet of 172.16.2.1/22 which will be applicable for your office room having 50 and 23 PCs. Also find the first and last usable ip addresses along with board cast address.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1141 (ET: N/A)]*
- **Find the subnet and host number of 255.255.240.0** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160 (ET: BUET)]*
- **Find subnet mask and number of host on each subnet mask at a class B IP address is 172.16.2.1/23.** *[Palli Sanchay Bank Assistant Programmer 2018 compact it 1168 (ET: N/A)]*
- **Find Network Address, Broadcast Address, Net mask, valid host of the IP address is: 192.16.13.0/30** *[NESCO Assistant Manager (MIS & ICT) 2018 compact it 1176-1177 (ET: N/A)]*
- **Given an IP address is 240.133.10.20/8 Find out network address, number of host and subnet mask.** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1192 (ET: N/A)]*
- **Calculate subnet mask and network address from the given IP address 192.168.5.44/26.** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1212 (ET: N/A)]*
- **How many subnets and hosts per subnet can you get from the network 172.20.0.0/27?** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1226 (ET: N/A)]*
- **A block address is granted to a small organization. If one of the addresses is 205.16.37.39/28, what is the first and last address of the block?** *[Multiple Ministry Assistant Programmer 2017 compact it 1230 (ET: N/A)]*
- **Given an IP address 10.2.3.20/22, Find out the number of host and subnet mask.** *[BTCL Assistant Manager (Technical) 2017 compact it 1254 (ET: N/A)]*
- **(a) A network has been assigned to the IP address 200.1.2.0/24 It has 3 subnets. Determine the following for each subnet:** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 71]]*
- **Given IP address 10.10.0.0/16, you have divided the network into eight equal subnets. Find the subnet mask in dotted decimal and CIDR notation. Also find the first and last usable IP address of the third subnet.** *[Dhaka Power Distribution Company (DPDC) Post: Junior Assistant Manager Exam Taker: BUET Date: 27.06.2025 [bitbox it book 83]]*
- **Calculate the Network address, Broadcast address, Minimum host address, and Maximum host address of the following IP: 192.168.111.165/28** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 239]]*
- **A device in a network has an IP Address 172.16.128.120/25. Based on this information answer the following: [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 335]]*
- **Given a Sub net mask 255.255.255.240 and IP address 192.168.1.50. Then find the network address, usable host range and broadcast address.** *[North-West Power Generation Company Limited Assistant Manager (ICT); Date: 24 Feburary, 2024 Exam taker: BUET; GK:60, Written:40 [bitbox it book 372]]*
- **Given the IP address 192.2.1.0/24** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5*8=40 [bitbox it book 386-387]]*
- **Given an IP address: 212.15.180.0/24 and wants to divide into 16 subnet.** *[Financial Reporting Council Bangladesh Assistant Programmer; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 401]]*
- **(b) What is a subnet? What benefits will you get using subnets for this office?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 324 (ET: BIBM)]*
- **What is subnet mask? Why it is used?** *[Mongla Port Authority Assistant Programmer 2023 compact it 573 (ET: N/A)]*
- **Explain why subnet mask is used?** *[Multiple Ministry Assistant Programmer 2017 compact it 1232-1233 (ET: N/A)]*

## Networking Devices (Hub, Switch, Router, Bridge, Gateway, Modem) (30, 18)

### What are network devices?
Network devices are physical appliances that let computers on a network communicate. They work at different **OSI layers**. Together they extend coverage, cut congestion, improve security and speed, and solve signal-loss problems.

**Simple analogy:** think of a city. A **repeater** is a loudspeaker that makes a weak voice louder. A **hub** is a person who shouts every letter to the whole street. A **switch** is a postman who knows every house number on one street (MAC). A **router** is the post office that sends letters between cities (IP). A **gateway** is a translator at the border who changes one language to another.

### Devices by OSI layer (big picture)

| OSI layer | Devices | Address/unit used |
|---|---|---|
| 1 Physical | Repeater, Hub, Modem*, cables, media converter, transceiver | Bits / signals (no address) |
| 2 Data Link | Switch, Bridge, Access Point, NIC | MAC address, frames |
| 3 Network | Router, Layer-3 switch, Brouter (2+3) | IP address, packets |
| 4–7 Upper | Gateway, Firewall (stateful/app), Proxy server, Load balancer | Ports, protocols, application data |

\*A modem is usually placed at Layer 1 because it changes the signal form (some books put it at Layer 1–2).

![Common types of network devices shown as labelled icons: Hub, Router, Gateway, NIC, Modem on the top row and Repeater, WAP, Firewall, IDPS, VPN on the bottom row](images/network-devices-icons.png)

*These are the devices, but the examinable question is always **which OSI layer each one works at**, so learn them in this order. **Layer 1 (Physical) — Repeater, Hub, Modem, cables:** they only regenerate or pass signals and understand no addresses at all, so a hub forwards every frame to every port. **Layer 2 (Data Link) — Switch, Bridge, NIC, Wireless Access Point:** these read **MAC addresses** and forward a frame only to the right port. **Layer 3 (Network) — Router, Brouter, Layer-3 switch:** these read **IP addresses** and move traffic between different networks. **Layer 4-7 — Gateway, Firewall, Proxy:** these look into ports, sessions and even application content; a **gateway is a protocol converter and can work at any layer**. One line worth memorising: **hub = one collision domain, switch = one collision domain per port, router = separate broadcast domains**. (Diagram: GeeksforGeeks, "Network Devices".)*
Higher-layer devices are smarter: they look deeper into the data before deciding what to do.

### Layer 1 – Physical layer devices
- **Repeater:** receives a weak signal (attenuated over a long cable), **amplifies it and re-sends it**. Used to extend Wi-Fi or push Ethernet beyond its normal 100 m limit. A digital repeater **regenerates** the bit pattern (it does not just make noise louder). It has **2 ports** and does **not** filter anything. It is the classic answer to "which Layer-1 device enlarges a LAN segment / extends signal strength".
- **Hub:** a central connection point of a LAN. It takes a signal on one port and **blindly broadcasts it to all other ports**. It does not know who the receiver is. This gives collisions, poor security and wasted bandwidth. A hub is a **multiport repeater** and is now **obsolete** (replaced by switches). All ports share **one collision domain**.
  - **Active hub:** has its own power, regenerates the signal.
  - **Passive hub:** no power; only joins wires (no amplification).
  - **Intelligent hub:** adds management/monitoring features (not from GfG).
- **Modem (Modulator-Demodulator):** converts digital data from the computer to analog signals for telephone/cable lines (**modulation**) and back (**demodulation**). It links your home network to the ISP through telephone, cable or fibre. It is the device that "converts digital signals into sound (analog) for the telephone line and back".
- **Media converter / transceiver:** changes one media type to another, e.g., copper (UTP) to fibre. A media converter is also known as a **transceiver**. Fibre ports on modern switches use plug-in transceiver modules such as **GBIC / SFP** (not from GfG).

### Layer 2 – Data Link layer devices
- **Switch:** a fast device that connects computers, printers and servers in a LAN. It **learns the MAC address of every connected device** (stored in a MAC table) and sends data **only to the port of the destination**. It is a **multiport bridge with buffers**. Result: fewer collisions, more speed and security. **Each switch port is its own collision domain.**
- **Bridge:** joins two LAN segments and **filters traffic by MAC address**, keeping local traffic local. Few ports. Mostly replaced by switches.
- **Access Point (AP):** lets Wi-Fi devices join a wired network. It only gives Wi-Fi signal. It **does not route or hand out IP addresses**.
- **NIC (Network Interface Card):** the card in a computer that connects it to the network and holds its MAC address. Also called network adapter / LAN card. Wired NIC uses an RJ-45 port; wireless NIC has an antenna.

#### How a switch works (step by step)
1. A frame arrives on a port. The switch reads the **source MAC** and writes "this MAC lives on this port" in its **MAC address table (CAM table)** — this is **learning**.
2. It reads the **destination MAC** and looks it up in the table.
3. **Found** → send the frame out of that one port only (**forwarding**). If the destination is on the same port it came from, drop it (**filtering**).
4. **Not found**, or the destination is broadcast `FF:FF:FF:FF:FF:FF` → send it out of all ports except the incoming one (**flooding**).
5. Old entries are removed after an ageing time (about 300 s on Cisco — not from GfG).

GfG wording: a switch encapsulates IP packets in frames that carry source and destination MAC addresses; the receiving device accepts the frame whose destination MAC matches.

#### Switch types
| Type | Meaning |
|---|---|
| **Unmanaged** | Plug and play, no configuration. Small/home networks or temporary setups. |
| **Managed** | Configurable (VLAN, QoS, link aggregation, SNMP monitoring, port security, STP). Centralized management for larger networks. |
| **Layer-3 switch** (multilayer) | Switches by MAC **and** routes by IP at wire speed; best choice for inter-department (inter-VLAN) routing inside one organization (not from GfG). |
| **PoE switch** | Gives electrical power over the Ethernet cable to IP phones, cameras, APs (not from GfG). |

Switching methods (not from GfG): **store-and-forward** (whole frame received, CRC checked — reliable), **cut-through** (forwards after reading the destination MAC — fastest), **fragment-free** (reads first 64 bytes — a middle path).

#### Bridge types (GfG)
- **Transparent bridge:** invisible to other devices; does not need reconfiguration when stations are added/removed; blocks or forwards by MAC address. Uses **backward learning** and spanning tree.
- **Source routing bridge:** designed by **IBM for Token Ring**; the **source station puts the whole route in the frame**, so the frame follows a fixed path.
- **Translational bridge:** converts data between two different network types (e.g., Token Ring ↔ Ethernet).

**Bridging models:** *local bridging* joins nearby LAN segments; *remote bridging* joins two bridges over a WAN link.

**How a bridge works (GfG):** 1. receive frames from both segments → 2. build a MAC table by seeing where frames come from → 3. **filter**: if destination is on the same segment, keep it local → 4. **forward**: if on the other side, pass it → 5. repeat both directions.

**Bridge advantages:** extends the network, creates separate collision domains (more bandwidth), buffers between different MAC protocols, more reliable, simple to install, protocol-transparent.
**Bridge disadvantages:** costlier than hub/repeater, slower (must process MAC), **cannot filter broadcast traffic**, can cause **broadcast storms** (when loops exist).
A bridge "separates a single network into two segments but lets the two segments appear as one network to higher protocols" — because it works below Layer 3, IP sees one network.

### Layer 3 – Network layer devices
- **Router:** connects different networks using **IP addresses**. It keeps a **routing table** and picks the best path. It **stops broadcast traffic**, so it separates broadcast domains. It needs at least two networks to connect. Used in LAN, MAN and WAN.
- **Brouter (bridging router):** works at Layer 2 and 3. It **routes** known protocols like TCP/IP and **bridges** unknown or legacy ones. Rarely used now.

#### How a router works (step by step)
1. A packet arrives on an interface. The router removes the Layer-2 frame.
2. It reads the **destination IP address** in the packet header.
3. It looks in the **routing table** and picks the best match (**longest prefix match**).
4. It reduces the **TTL by 1** (drops the packet if TTL = 0) and rebuilds the frame with new MAC addresses for the next link.
5. It sends the packet out of the chosen interface toward the next hop.
GfG adds: home routers also give local IP addresses to devices (DHCP), connect the modem to devices, and support **NAT**.

**Router types (GfG):** *wireless router* (Wi-Fi + password access for many users) and *wired router* (cables to PCs; often with Wi-Fi AP and VoIP). Other types: core router, edge router, virtual router (not from GfG).

**Router advantages (GfG):** joins different architectures (Ethernet, WLAN, Wi-Fi), secure password access, reduces traffic/collisions, intelligent best-path delivery, supports NAT.

### Layers 4–7 – higher devices
- **Gateway:** an entry/exit point between two networks that use **different protocols**. It translates data so both sides understand. Examples: connecting a TCP/IP network to an old mainframe, or turning private LAN requests into public Internet requests. Also called a *protocol converter*. It can work at **all seven layers**.
- **Firewall:** hardware, software or both that **monitors and controls traffic by security rules**. It can be a physical box at the network edge or software on one PC/server. It tracks active connections.
- **Proxy server:** stands between users and the Internet; hides user IPs, caches pages, filters websites. "A proxy server is used as the computer that acts as an **intermediary** between a client and the Internet" — it can also act as a firewall and a cache.

### Hub vs Switch vs Router (very common question)

| Point | Hub | Switch | Router |
|---|---|---|---|
| OSI layer | 1 (Physical) | 2 (Data Link) | 3 (Network) |
| Works on | Broadcast (all ports) | MAC address | IP address |
| Data unit | Bits / signal | Frame | Packet |
| Data flow (GfG) | Broadcast | Unicast to destination | Routed on best path |
| Function | Multiport repeater; signal at one port appears on all | Sends only to the intended device | Reads packet headers, finds best path |
| Intelligence | Not intelligent ("dumb") | Intelligent ("smart") | Most intelligent ("smarter") |
| Transmission | Half duplex | Full duplex | Full duplex |
| Networks needed | One | One | At least two |
| Table kept | None | MAC (CAM) table | Routing table |
| Cost | Cheapest | Medium | Most expensive |
| Speed (GfG) | 10–100 Mbps | 10–100 Mbps | 1–100 Mbps |
| Used in | LAN | LAN | LAN, MAN, WAN |
| Collision domain | One for all ports | One per port | One per interface |
| Broadcast domain | One | One (unless VLAN) | Separated (one per interface) |
| NAT support | No | No | Yes |

### Router vs Switch (GfG table)

| Feature | Router | Switch |
|---|---|---|
| Main objective | Connect **networks** | Connect **devices** in one network |
| Layer | Network (3) | Data link (2) |
| Used in | LAN, MAN, WAN | LAN |
| Data unit | Packet | Frame |
| Collision | Less collision | No collision in full duplex |
| NAT | Compatible | Not compatible |
| Cost | More expensive | Cheaper |
| Minimum networks | At least two | One |
| Kinds of routing/switching | Adaptive and non-adaptive routing | Circuit, packet and message switching |

### Switch vs Bridge vs Router

| Point | Bridge | Switch | Router |
|---|---|---|---|
| Layer | 2 | 2 | 3 |
| Ports | Usually 2 | Many (8–48+) | Few interfaces |
| Switching | Software based | Hardware (ASIC), faster | Software/hardware routing |
| Decision by | MAC | MAC | IP |
| Buffer | Small/none | Yes | Yes |
| Breaks collision domain | Yes | Yes (per port) | Yes |
| Breaks broadcast domain | No | No (only with VLAN) | Yes |

### Other exam comparisons
- **Switch vs Bridge:** a switch has many ports, does hardware switching, and is faster; a bridge has few ports.
- **Router vs Gateway:** a router moves packets between similar IP networks. A gateway translates between different protocol types. The "default gateway" of a PC is usually the router. Every gateway can act as a router, but not every router is a gateway. For sending data between **different** protocol networks a gateway is better; for speed between similar IP networks a router is better.
- **Collision domain:** devices whose frames can collide. A 12-port switch creates 12 collision domains. **Broadcast domain:** devices that hear each other's broadcasts. Only routers (or VLANs) split it.
- **Firewall vs gateway:** the firewall filters for security; the gateway converts protocols.
- **Repeater vs Hub:** repeater has 2 ports; a hub is a multiport repeater.
- **Modem vs Router:** modem connects you to the ISP (signal conversion); router shares that connection among many devices and routes between networks.
- **Access point vs Router:** AP only gives Wi-Fi to an existing wired LAN; a wireless router also routes, does NAT and DHCP.

### Collision domain vs broadcast domain (worked example)

| Point | Collision domain | Broadcast domain |
|---|---|---|
| Meaning | Area where two frames sent at the same time can collide | Area where a broadcast frame reaches every device |
| Split by | Switch, bridge, router (each port) | Router (each interface), VLAN |
| Not split by | Hub, repeater | Hub, switch, bridge |

Example network: Router with 2 interfaces → each goes to a 4-port switch → one switch port goes to an 8-port hub.
- Broadcast domains = **2** (one per router interface).
- Collision domains = each switch port is one (the hub with all its PCs is just one of those ports) + router-to-switch links. Hub ports never add new collision domains.
- **12-port switch** → **12 collision domains, 1 broadcast domain**.
- Replacing hubs with switches **increases the number of collision domains** (each smaller), so fewer collisions and fewer retransmissions.

### Ethernet and availability facts
- On a shared (hub/bus) Ethernet LAN only **one pair of stations** can talk at a time, because all share one collision domain (CSMA/CD). With a switch, many pairs can talk at once.
- **Availability of a system (reliability):** devices in **series** → multiply: `A = a × b × c`. Devices in **parallel** (any one is enough) → `A = 1 − (1 − b)(1 − b)`. Example: server (a), two clients in parallel (b each), printer (c) all needed: `A = a × [1 − (1 − b)²] × c` (not from GfG).

### Cisco / loopback quick facts (not from GfG)
- Load a new IOS into a router: `copy tftp flash` (copy IOS image from a TFTP server into flash memory).
- Save configuration: `copy running-config startup-config`. Show config: `show running-config`.
- A **loopback plug** (loopback adapter) sends the port's output back into its own input. It is used to **test a NIC/port** and diagnose hardware faults; `ping 127.0.0.1` tests the TCP/IP stack in software.

### Advantages and disadvantages summary

| Device | Advantage | Disadvantage |
|---|---|---|
| Repeater | Cheap, extends distance | No filtering, passes noise/collisions |
| Hub | Very cheap, simple | One collision domain, no security, obsolete |
| Bridge | Splits collision domains, simple | Cannot stop broadcasts, few ports |
| Switch | Full duplex, per-port collision domain, secure | Cannot stop broadcasts (without VLAN), costlier than hub |
| Router | Stops broadcasts, best path, NAT, joins WAN | Expensive, slower than switch, needs configuration |
| Gateway | Joins different protocols | Complex, slower (translation) |

### Benefits of network devices (GfG)
1. Enable communication by sending and receiving data. 2. Give efficient and secure connections. 3. Improve performance by managing traffic. 4. Extend coverage and fix attenuation.

![Typical interconnection of network devices: a Router at the top connects down to Switch 1 and Switch 2; each switch connects to a Hub (Hub A and Hub B) which in turn connects to several PCs, and a Bridge joins one group of PCs to another segment](images/network-devices-interconnect.jpg)

*This is how the devices actually stack up in a real network, and the shape tells you the hierarchy. **PCs connect to a hub or switch, switches connect to a router, and the router is the only device that reaches another network.** Note the **bridge** joining two segments — a bridge is essentially a two-port switch, built to connect segments rather than hosts. Trace any packet upward and you can see the rule in action: it stays at Layer 2 while it is inside one network, and only when it must leave does it reach the **router at Layer 3**. In a home setup the **modem** sits above the router, converting the ISP's signal to Ethernet. (Diagram: GeeksforGeeks, "Devices used in each layer of TCP/IP model".)*
PCs in one LAN talk through the switch by MAC address. Traffic to another network goes to the router, then through the modem to the ISP.

### Common exam traps & quick MCQ facts
- Hub = **multiport repeater**; switch = **multiport bridge**.
- Only a **router** (or VLAN on a switch) breaks a **broadcast domain**. Switches and bridges break **collision domains**.
- A single switch port = **one collision domain**.
- Repeater and hub are Layer 1 — they do not read any address.
- Modem converts **digital ↔ analog**; it is not a router.
- **Wi-Fi is a technology/standard, not a device** — so "which is not a network device? → Wi-Fi".
- NIC = **Network Interface Card**; it holds the 48-bit MAC address.
- Gateway can work at all 7 layers and is called a **protocol converter**.
- Source-routing bridge = IBM Token Ring; transparent bridge = Ethernet (IEEE 802.1D).
- A bridge **does not** filter broadcasts — a common "FALSE statement" option is "a bridge stops broadcasts".
- Managed switch = supports **VLAN, SNMP, QoS, port mirroring**; unmanaged = plug and play.
- Media converter = **transceiver**; fibre switch ports need **SFP/GBIC** modules.
- Switch reduces collisions; router reduces broadcasts.
- Access Point does **not** assign IP addresses (DHCP is in the router).

### How to answer the previous questions
- **"Primary function of a repeater" / "Layer-1 device to enlarge a LAN / extend signal strength"** → repeater: regenerates and re-sends the weak signal to extend distance.
- **"Converts digital to analog" / "digital signals into sound for telephone"** → modem.
- **"Which is not a network device?" (Wi-Fi)** → Wi-Fi is a wireless standard, not a device.
- **"NIC stands for"** → Network Interface Card.
- **"Device used to connect a number of LANs" / "connecting device between LANs"** → bridge (same type LANs) or router (different networks); for many LANs the usual key is **router**. For the "three devices to connect LANs" written question: bridge, switch, router (and gateway for different protocols) — describe each in 2–3 lines.
- **"Proxy server is used as the computer…"** → as an intermediary between users and the Internet (hides IP, caches, filters).
- **"A single switch port is considered as"** → a separate collision domain.
- **"FALSE statement about a bridge"** → the one that says it stops broadcasts or works at Layer 3.
- **"Forwards based on MAC address"** → switch (or bridge).
- **"Loopback plug task"** → testing a port/NIC.
- **"Wrong information about switch"** → any option saying it works on IP / breaks broadcast domains / is Layer 1.
- **"Availability of the system"** → series multiply, parallel `1 − Π(1 − x)` (see availability facts).
- **"How many pairs can communicate simultaneously on (shared) Ethernet LAN"** → one.
- **"Hardware/software that connects two devices so they can communicate"** → interface (a gateway when protocols differ).
- **"Device that splits a network into two segments but looks like one network to higher protocols"** → bridge.
- **"Which device can block broadcast traffic / break up a broadcast domain"** → router.
- **"Bridge is a ___ device"** → Layer 2 (data link) device.
- **"Server machine is connected to"** → the switch (LAN) of the network.
- **"Media converter is also known as"** → transceiver. **"New switch, fibre network compatibility"** → a fibre transceiver module (SFP/GBIC).
- **"Replacing hubs with switches increases…"** → the number of collision domains.
- **"Segment a network and cut congestion"** → switch (or bridge/router).
- **"Statement about a managed switch"** → configurable: VLAN, SNMP, QoS, monitoring.
- **"Forward data between departments by IP in a small organization"** → Layer-3 switch (or router).
- **"Command to load new Cisco IOS"** → `copy tftp flash`.
- **Written: "Describe repeater, hub, bridge, switch, router"** → 2–3 lines each from the layer sections above.
- **Written: "Difference among hub, switch, router" / "router vs switch" / "switch, bridge, router"** → use the three comparison tables; give at least 5 points (layer, address, data unit, collision/broadcast domain, cost, used in).
- **Written: "Functions of switch and router + two key differences"** → how-it-works steps for both + layer and MAC-vs-IP differences.
- **Written: "12-port switch collision domains"** → 12.
- **Written: "Collision domain vs broadcast domain"** → use the collision/broadcast table and example (DNS = name→IP, DHCP = automatic IP config).
- **Written: "What is gateway? Router vs gateway" / "which is better for data transmission"** → see "Router vs Gateway".
- **Written: "Wi-Fi access point"** → AP joins wireless devices to the wired LAN; no routing, no IP assignment.
- **Written: "Hub and switch, which is better"** → switch: per-port collision domain, full duplex, unicast, secure.

*Source (GfG): network-devices-hub-repeater-bridge-switch-router-gateways, difference-between-hub-switch-and-router — https://www.geeksforgeeks.org/computer-networks/network-devices-hub-repeater-bridge-switch-router-gateways/ ; https://www.geeksforgeeks.org/computer-networks/what-is-bridge-in-computer-network-types-uses-functions-differences/ ; https://www.geeksforgeeks.org/computer-networks/difference-between-router-and-switch/*

**Previous MCQ questions:**
- **What is the primary function of a Repeater in a computer network?** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 217]]*
- **Which command loads a new version of the Cisco IOS into a router** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*
- **Which device converts digital to analog signal?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*
- **নিচের কোনটি নেটওয়ার্ক ডিভাইস নয়? **Ans: Wi-Fi**** *[EGCB Assistant Engineer (ICT) 2022 compact it 72 (ET: BUET)]*
- **NIC Stands for–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*
- **Which of the following is a device that is used to connect a number of LANs?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **A proxy server is used as the computer–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*
- **A single switch port is considered as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*
- **Which of the following statements is FALSE regarding a bridge?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*
- **Which of the following devices takes data sent from one network device and forward it to the destination node based on MAC address?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*
- **Which layer 1 devices can be used to enlarge the area covered by a single LAN segment?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*
- **Using Loopbacks (plug) which task can be done from the given list?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 176 (ET: N/A)]*
- **Which information is wrong for Switch?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
- **Which of the following statements about connecting device between LANs is accurate?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*
- **A system connects a server, two clients and a printer via LAN as shown in the figure below. This system provides access to the data stored in the server from the printer based on the commands issued by a client. If the availability of the server, each of the client and the printer is a, b and c, respectively, what is the availability of the system?** *[…
- **How many pairs of stations can simultaneously communicate on Ethernet LAN?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **Device which converts digital signals into sound and sound from telephone handset into digital signals is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)]*
- **Any hardware or software which is used to connect two devices by enabling them to communicate is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)]*
- **What device separates a single network into two segments but lets the two segments appear as one to higher protocols?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*
- **কোন device টি Broadcast traffic আটকাতে পারে?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*
- **Bridge is a ________ device.** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*
- **Server machine is connected to—** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*
- **Which of the following devices can be used to break-up a broadcast domain?** *[Pubali Bank Limited Officer (IT) 2012 compact it 262 (ET: N/A)]*
- **A media converter is also known as a-** *[Pubali Bank Limited Officer (IT) 2012 compact it 262 (ET: N/A)]*
- **A new LAN switch is installed with on fiber ports. Which of the following would a technician need on the new switch to allow compatibility to the existing fiber network?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*
- **The task of replacing hubs with switches reduces retransmissions by increasing which of the following?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*
- **Which of the following devices will segment a network and help cut down on network congestion?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*
- **Which of the following devices is used to extend the signal strength on network segment?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*
- **Which of following statements is connected with managed switch?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 48 (ET: N/A)]*
- **In a comparatively small organization if you want data forwarding among departments based on IP address which one of the following will be a better bet for networking?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*

**Previous Written questions:**
- **Describe the functions of a Switch and a Router and explain two key differences between these networking devices.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*
- **Briefly describe the following network devices: Repeater, Hub, Bridge, Switch and Router.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 325 (ET: BIBM)]*
- **How many collision domians are created when you segment a network with a 12-port switch?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **Difference among Switch, Bridge and Router.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 524 (ET: MIST)]*
- **Differentiate between Collision Domain and Broadcast Domain in computer network. What is the function of DNS and DHCP?** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 535 (ET: MIST)]*
- **What is gateway? Is router and gateway have any difference?** *[BEPZA Programmer 03.11.2023 compact it 562 (ET: N/A)]*
- **অথবা, (ক) ডেটা ট্রান্সমিশনে Router ও Gateway এর মধ্যে কোনটি অধিকতর সুবিধাজনক-মতামত ব্যক্ত করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 615 (ET: N/A)]*
- **Write the Difference among Network Switch, Hub and Router.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1023 (ET: N/A)], [DESCO Sub-Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)], [BMA Signal Assistant Engineer (Computer) 2021 compact it 933 (ET: BUET)]*
- **(iii) Router and Gateway এর ফাংশন লিখুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 789 (ET: N/A)]*
- **Write down the difference between Hub and Switch.** *[DMLC Assistant Teacher (ICT) 2021 compact it 825 (ET: N/A)]*
- **Wi-Fi access point বলতে কী বুঝানো হয়? Router and Switch -এর মধ্যে পার্থক্য লিখুন।** *[41th BCS 2021 compact it 883 (ET: N/A)]*
- **হাব, সুইচ ও রাউটার এর মধ্যে পার্থক্য লিখ।** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 947 (ET: BUET)]*
- **(c) Briefly describe three devices using which different LANs can be connected.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1030 (ET: N/A)]*
- **(ক) Hub এবং Switch কী? কোনটির ব্যবহার সুবিধাজনক সপক্ষে যুক্তি দিন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1098 (ET: N/A)]*
- **Difference among HUB, Switch and Router.** *[DESCO Assistant Engineer (CSE) 2019 compact it 1119 (ET: BUET)]*
- **(a) What are the difference among Hub, Switch and Routers?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1144 (ET: N/A)]*
- **Difference between Router and Switch.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1151 (ET: KUET)]*
- **Describe about Hub, Switch and Router.** *[BPDB Assistant Engineer (CSE) 2018 compact it 1214 (ET: N/A)]*

## IPv4 Addressing (Classes, Private/Public, Loopback) (16, 31)

### What is an IP address?
An IP address is a unique number that identifies a device on a network. IPv4 uses **32 bits**. It is written in **dotted decimal notation**: four octets, each 0–255, separated by dots (example `192.168.1.15`). Leading zeros are not allowed (`054` is wrong, `54` is right). It can also be written in hexadecimal, but this is rare.
Every address has two parts:
- **Network ID** – identifies the network.
- **Host ID** – identifies the device inside that network.

**Analogy:** an IP address is like a postal address. The network ID is the area/road name, the host ID is the house number. A letter (packet) first reaches the right area, then the right house.

**Why is an IP address necessary?**
- **Identification:** every device needs a unique logical address so others can find it.
- **Location / routing:** routers read the network ID to decide where to send a packet across many networks (a MAC address cannot do this, because it has no network part).
- **Communication:** every packet carries a source IP and a destination IP, so replies come back.
- IP addressing is the job of the **network layer (Layer 3)**; the IP protocol "defines the addressing capability" of the network.

**Total IPv4 addresses:** `2^32 = 4,294,967,296` (about 4.3 billion).

### Dotted decimal ↔ binary (worked example)
Each octet is 8 bits with place values `128 64 32 16 8 4 2 1`.

**Convert `192.168.101.5` to binary:**

| Octet | Decimal | Split into place values | Binary |
|---|---|---|---|
| 1 | 192 | 128 + 64 | 11000000 |
| 2 | 168 | 128 + 32 + 8 | 10101000 |
| 3 | 101 | 64 + 32 + 4 + 1 | 01100101 |
| 4 | 5 | 4 + 1 | 00000101 |

Result: `11000000.10101000.01100101.00000101`. First bits `110` → **Class C**, default mask `/24`, network `192.168.101.0`, host part `.5`, private address.

**Binary → decimal:** `00001010.00000001.00000010.00000011` = `10.1.2.3`.

### Classful addressing (used 1981–1993)
The 32-bit space was divided into five fixed classes. The first few bits tell the class.

| Class | Leading bits | Range | Default mask | Network bits / host bits | Networks | Usable hosts per network |
|---|---|---|---|---|---|---|
| A | 0 | 0.0.0.0 – 127.255.255.255 | 255.0.0.0 | 8 / 24 | 127 (GfG) | 2²⁴ − 2 = 16,777,214 |
| B | 10 | 128.0.0.0 – 191.255.255.255 | 255.255.0.0 | 16 / 16 | 2¹⁴ = 16,384 | 2¹⁶ − 2 = 65,534 |
| C | 110 | 192.0.0.0 – 223.255.255.255 | 255.255.255.0 | 24 / 8 | 2²¹ = 2,097,152 | 2⁸ − 2 = 254 |
| D | 1110 | 224.0.0.0 – 239.255.255.255 | none | no split | – | Multicast (28-bit group ID) |
| E | 1111 | 240.0.0.0 – 255.255.255.255 | none | no split | – | Experimental / research |

Notes: In practice Class A's first octet is used as 1–126, because `0` and `127` are reserved. Class D and E have no network/host split and no subnet mask.

**Where the network counts come from (formulas):**
- Class A: 8 network bits, but the first bit is fixed `0` → `2^7 = 128` networks (GfG lists 127 / 126 usable after removing 0 and 127).
- Class B: first 2 bits fixed `10` → `2^(16−2) = 2^14 = 16,384` networks.
- Class C: first 3 bits fixed `110` → `2^(24−3) = 2^21 = 2,097,152` networks.
- Hosts per network = `2^(host bits) − 2`.
- "Class C is a **24-bit network** (8-bit host) address."

**Use of each class (GfG):** A → very large networks; B → medium to large; C → small networks; D → multicast; E → experimental/research.

**Quick class finder (first octet):**

| First octet | Class | Example |
|---|---|---|
| 1 – 126 | A | 10.1.1.1, 1.1.191.168 |
| 127 | Loopback (inside A range) | 127.0.0.1 |
| 128 – 191 | B | 172.16.1.1, 130.1.2.3 |
| 192 – 223 | C | 192.168.1.100, 208.177.23.1 |
| 224 – 239 | D | 239.2.2.2 |
| 240 – 255 | E | 240.133.10.20 |

### Rules for IDs
- Host ID must be unique in its network. It cannot be all 0s (that is the **network address**) and cannot be all 1s (that is the **broadcast address**).
- Network ID cannot start with 127 and cannot be all 0s or all 1s.
- The first address of a block is the network address; the last is the broadcast address.

### Checking if an IP address is valid (step by step)
1. It must have **exactly 4 octets** separated by dots.
2. Each octet must be a whole number **0–255** (`256`, `300` are invalid).
3. No leading zeros, no letters (`192.168.01.1` is not standard; `192.168.a.1` is invalid).
4. For a **host** address: it must not be the network address or the broadcast address of its subnet, must not be in Class D/E, and must not start with 0 or 127.

| Address | Valid host? | Reason |
|---|---|---|
| 192.168.1.256 | No | 256 > 255 |
| 10.0.0 | No | only 3 octets |
| 172.16.5.10 | Yes | Class B private host |
| 192.168.1.0 (/24) | No | network address |
| 192.168.1.255 (/24) | No | broadcast address |
| 224.0.0.5 | Not a host | Class D multicast |
| 127.0.0.1 | Loopback only | not usable on a LAN |

### Limits of classful addressing
The system was rigid. A company needing 300 hosts had to take a whole Class B (65,534 addresses), wasting tens of thousands. This caused **IP wastage** and **routing inefficiency**, so CIDR replaced it. The one advantage was speed: a router could see the class from the first bits.

**Benefits of classful addressing (GfG):** simple assignment, router finds class from leading bits, supports different network sizes, fixed ranges are compatible everywhere, less subnetting work.

### Classful vs classless (CIDR) — motivation and comparison
**Primary motivation for moving to classless:** classful blocks came in only three sizes (16 M, 65 K, 254 hosts), so most organizations got far more or far fewer addresses than needed → huge **waste** of the limited IPv4 space and very **large routing tables**. CIDR (1993) gives blocks of any power-of-2 size (`/n`), allows **VLSM**, and allows **route aggregation (supernetting)**.

| Parameter (GfG) | Classful | Classless (CIDR) |
|---|---|---|
| Introduced | 1981 | 1993 |
| Structure | Fixed classes A–E | Flexible prefix `/n` |
| Mask | Default by class | Any prefix length |
| VLSM support | No | Yes |
| CIDR / supernetting | No | Yes |
| Address waste | High | Low |
| Routing updates | Regular / periodic | Triggered |
| Troubleshooting | Easier | More complex |
| Address division | Network, Subnet, Host | Prefix (network) and Host |
| Routing protocols | RIPv1, IGRP | RIPv2, OSPF, EIGRP, BGP |

### Private and public IP addresses
**Private IPs** work inside a local network only and are **not routable on the Internet**. A router or NAT gives them to devices. IANA reserved three ranges (RFC 1918):
- Class A: `10.0.0.0 – 10.255.255.255` (about 16.7 million addresses, large enterprises)
- Class B: `172.16.0.0 – 172.31.255.255` (about 1 million, medium organisations)
- Class C: `192.168.0.0 – 192.168.255.255` (65,536, homes and small offices)
IPv6 uses **Unique Local Addresses** `fc00::/7` (`fd00::/8` for local use).

| Class | Private range | CIDR | Number of networks | Max hosts in the private block |
|---|---|---|---|---|
| A | 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 | 1 Class A network | 2²⁴ − 2 = 16,777,214 |
| B | 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 | 16 Class B networks | 2²⁰ − 2 = 1,048,574 (65,534 per /16) |
| C | 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 | 256 Class C networks | 2¹⁶ − 2 = 65,534 (254 per /24) |

**Public ranges** = the rest of each class (not from GfG):
- Class A public: `1.0.0.0 – 9.255.255.255` and `11.0.0.0 – 126.255.255.255`.
- Class B public: `128.0.0.0 – 172.15.255.255` and `172.32.0.0 – 191.255.255.255`.
- Class C public: `192.0.0.0 – 192.167.255.255` and `192.169.0.0 – 223.255.255.255`.

**Traps:** `172.172.172.172` and `172.32.0.1` are **public** (outside 16–31). `192.192.192.192` is public. `10.10.10.10` is private. `169.254.x.x` is link-local, not RFC 1918 private.

**Why use private IPs?** They save scarce public IPs, keep internal traffic hidden and secure, let devices talk without Internet, and allow easy growth. Since they cannot reach the Internet, **NAT** translates them to a public IP (this adds some processing delay).

| Point | Public IP | Private IP |
|---|---|---|
| Access | Global | Local only |
| Given by | ISP | Router / NAT |
| Unique? | Unique in the world | Can repeat in different networks |
| Purpose | Identify on the Internet | Identify inside a LAN |
| Cost | Paid (from ISP) | Free |
| Security | Directly exposed | Hidden behind NAT |
| Example | 8.8.8.8 | 192.168.1.10 |

Advantages of private IPs: more security, lower cost, flexible control, scalable. Disadvantages: not reachable from outside, NAT overhead and latency, harder management in big distributed networks, trouble with services that need public IPs.

### Other types of IP addresses
- **Static IP:** fixed, changes only when the admin changes it (good for servers).
- **Dynamic IP:** given by a DHCP server, can change from time to time.
- **Dedicated IP:** one IP for one website. **Shared IP:** many websites share one IP (cheaper).
- By delivery: **Unicast** (one to one), **Broadcast** (one to all, `255.255.255.255`), **Multicast** (one to a group, Class D), **Anycast** (to the nearest of several).

| Point | Static IP | Dynamic IP |
|---|---|---|
| Assigned by | Admin, manually | DHCP server, automatically |
| Changes? | No | Can change on each lease |
| Best for | Servers, printers, CCTV, remote access | Home users, laptops, phones |
| Cost / security | Costlier, easier to target | Cheaper, slightly safer |
| Setup | Manual work, risk of conflict | No manual work |

### Special addresses
- **Loopback `127.0.0.0 – 127.255.255.255`.** The most used is `127.0.0.1` (**localhost**). Data sent here never leaves the computer. Uses: testing the TCP/IP stack, troubleshooting, local software testing, router setup (BGP/OSPF loopback interfaces). `ping 127.0.0.1` and `ping 127.15.90.69` succeed, but `127.0.0.0` (network) and `127.255.255.255` (broadcast) do not. IPv6 loopback is `::1`.
- **Link-local `169.254.0.0 – 169.254.255.255` (APIPA):** self-assigned when DHCP is not available. IPv6 link-local is `fe80::/10`.
- **`0.0.0.0/8`:** "this network", used when a device is starting.
- **`255.255.255.255`:** limited broadcast. **Directed broadcast:** host part all 1s of a network.

#### Loopback in detail (GfG)
- **How it works:** the TCP/IP stack sees the destination is 127.x.x.x and processes the packet **inside the stack itself**, without sending anything onto the network.
- **localhost** is the host name that maps to `127.0.0.1` (and `::1`), usually in the `hosts` file.
- **Loopback interface:** a virtual interface that lets engineers "ping" the device itself; on routers it is always up, so it is used as a stable **router ID** for OSPF/BGP.

```
C:\> ping 127.0.0.1        -> Sent = 4, Received = 4, Lost = 0 (0% loss)
C:\> ping 127.0.0.0        -> General failure (100% loss)      [network address]
C:\> ping 127.255.255.255  -> Request timed out (100% loss)    [broadcast]
C:\> ping ::1              -> Sent = 4, Received = 4, Lost = 0
```
- Command to test connectivity: **`ping`** (also `tracert`/`traceroute` for the path). `ping 127.0.0.1` proves the local TCP/IP stack works; `ping <gateway>` proves LAN connectivity.

| Feature (GfG) | Loopback | Link-local | Unique local |
|---|---|---|---|
| Purpose | Self-test | One-subnet communication | Organization internal |
| IPv4 | 127.0.0.0/8 | 169.254.0.0/16 | – |
| IPv6 | ::1 | fe80::/10 | fc00::/7 |
| Routed? | Never | Never | Not globally |

**Loopback advantages:** easy device discovery, router ID for BGP/OSPF, tests connectivity, tests IP software. **Disadvantages:** needs its own address (overhead with RIP/IGRP), cannot detect external network faults.

#### Directed vs limited broadcast (worked example)

| Address | Class | Network | Directed broadcast | Limited broadcast |
|---|---|---|---|---|
| 1.2.3.4 | A | 1.0.0.0 | 1.255.255.255 | 255.255.255.255 |
| 130.1.2.3 | B | 130.1.0.0 | 130.1.255.255 | 255.255.255.255 |
| 220.15.1.10 | C | 220.15.1.0 | 220.15.1.255 | 255.255.255.255 |

Directed broadcast reaches all hosts of one **specific** network (routers may forward it). Limited broadcast stays in the **local** network only (routers never forward it).

### IPv4 header and IPv4 vs IPv6 in short
- IPv4 header is 20–60 bytes; it has fields like version, header length, TTL, protocol, header checksum, source IP, destination IP (not from GfG).
IPv4: 32 bits, decimal, about 4.3 billion addresses, IPsec optional. IPv6: 128 bits, hexadecimal, about 340 undecillion addresses, IPsec built in. (See the IPv6 topic.)

![Diagram showing how the 32 bits of an IPv4 address split into Network ID and Host ID for each class: Class A starts with 0 and uses 8 bits for network, Class B starts with 10 and uses 16, Class C starts with 110 and uses 24, while Class D starts with 1110 and Class E with 1111 and have no host part](images/ipv4-network-id-host-id.webp)

*Notice two things. First, the **leading bits** (0, 10, 110, 1110, 1111) are what actually identify the class. Second, **the split point moves right as you go from A to C** — more network bits means more networks but fewer hosts in each. Class D (multicast) and Class E (reserved) have no host portion at all. Remember separately that in any network the **all-zero host part is the network address and the all-ones host part is the broadcast address**. (Diagram: GeeksforGeeks, "Introduction to Subnetting".)*
The class (or the CIDR mask) decides where the line between network and host falls.

### Common exam traps & quick MCQ facts
- IPv4 = **32 bits**, 4 octets; total `2^32 ≈ 4.29 billion` addresses.
- Class C default mask = **255.255.255.0**; Class B = 255.255.0.0; Class A = 255.0.0.0.
- Class C gives **254 hosts** per network; Class B 65,534; Class A 16,777,214.
- `127.x.x.x` is loopback, not a usable Class A host network.
- `172.16.0.0 – 172.31.255.255` is private; `172.32.x.x` is **public**.
- `169.254.x.x` = APIPA (DHCP failed), not RFC 1918.
- Class D (224–239) = multicast; Class E (240–255) = experimental. No default mask for D and E.
- `208.177.23.1` → Class C (192–223).
- `192.168.1.100` → Class C (private).
- Limited broadcast is always `255.255.255.255`.
- In a `/16` like `172.16.0.0/16`, addresses such as `172.16.28.0`, `172.16.28.1` and `172.16.28.255` are **all valid hosts** (only `172.16.0.0` and `172.16.255.255` are reserved).
- Classful → classless motivation: **address waste** and routing table growth.
- IPv6 loopback = `::1`; IPv6 link-local = `fe80::/10`.

### How to answer the previous questions
- **"Which defines the addressing capability of the network?"** → the IP (Internet Protocol) at the network layer — the IP addressing scheme (IPv4/IPv6).
- **"Which is the loopback address?" / "identify the loopback from a table and give the range"** → any `127.x.x.x`, most often `127.0.0.1`; range `127.0.0.0 – 127.255.255.255`; reason: traffic is looped back inside the TCP/IP stack.
- **"Which cannot be a public IP?" / "Which is a private IP?"** → the one inside `10/8`, `172.16/12` or `192.168/16` (e.g., `10.10.10.10`).
- **"Which is not a valid IP?"** → apply the 4-step validity check (octet > 255, wrong number of octets).
- **"How many IPs in IPv4?"** → `2^32 = 4,294,967,296`.
- **"Class C is for ___ bit network"** → 24-bit.
- **"Class of 192.168.1.100 / 208.177.23.1"** → Class C. **"Class giving max 254 hosts"** → Class C.
- **Written: "Check valid IPs from a table"** → use the validity table method.
- **Written: "Private ranges of Class A, B, C" (with max hosts)** → the private table above.
- **Written: "Public and private ranges of A, B, C"** → private table + public ranges list.
- **Written: "Class C default subnet mask" / "what is default subnet mask"** → the mask a class uses when no subnetting is done; Class C = `255.255.255.0`.
- **Written: "Motivation from classful to classless" / "classful vs classless"** → waste + routing table size; then the comparison table; then find the classes using the first-octet table.
- **Written: "Convert 192.168.101.5 to binary"** → see the worked conversion table.
- **Written: "What is IP address and why necessary"** → definition + the "why necessary" bullets.
- **Written: "Network and host range / max networks and hosts of A, B, C"** → classful table + network-count formulas.
- **Written: "Public and private IP" / "class B private list"** → definition + comparison + `172.16.0.0 – 172.31.255.255`.
- **Written: "Identify 192.168.1.1 and 1.1.191.168"** → first is Class C private; second is Class A public.
- **Written: "Loopback address, localhost, test command"** → `127.0.0.1`, localhost = name of the loopback, test with `ping`.
- **Written: "Bits to identify an IPv4 address"** → 32.
- **Written: "Which cannot be used in 172.16.28.0/16 — .0, .1, .255"** → in a /16 all three are valid hosts; only `172.16.0.0` and `172.16.255.255` cannot be assigned. DHCP assigns IPs dynamically; `10.10.10.10` is private; SSH port = 22.
- **Written: "Static vs dynamic IP"** → comparison table above.

*Source (GfG): introduction-of-classful-ip-addressing, private-ip-addresses-in-networking, what-is-a-loopback-address, structure-and-types-of-ip-address — https://www.geeksforgeeks.org/computer-networks/introduction-of-classful-ip-addressing/ ; https://www.geeksforgeeks.org/computer-networks/what-is-a-loopback-address/ ; https://www.geeksforgeeks.org/classful-vs-classless-addressing/*

**Previous MCQ questions:**
- **Which of the following defines the addressing capabilities of the networking?** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*
- **From the given table of IP addresses, identify which address is a Loopback address. Explain the reason behind your answer and mention the standard range of loopback addresses.** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 382]]*
- **Which of the following TCP/IP address constitute the loopback address?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*
- **Which of the following TCP/IP address constitute the loopback address?** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*
- **Which of the following cannot be used as a public IP address?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)], [Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 76 (ET: N/A)]*
- **Which one is Private IP address?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*
- **Which of the following is a private IP address?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*
- **Which one is the loopback address?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **Which of the following is not a valid IP address?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*
- **How many IP addresses can be assigned using IPv4 techniques?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
- **Class C IP address is for ________ bit network.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*
- **উল্লেখিত কোনটি Private IP address?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*
- **Which of the following TCP/IP addresses constitute the loopback address?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*
- **192.168.1.100 এই IP address টি কোন class এর অন্তর্ভুক্ত?** *[BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*
- **Which class of IP address provides a maximum of only 254 host address per network ID?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*
- **Which of the following classes is the address 208.177.23.1?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*

**Previous Written questions:**
- **Check the valid IP address from the following table.** *[BREB Assistant Programmer (AP) 21.02.2025 compact it 1335 (ET: N/A)]*
- **Write down the private IP address rang for class B?** *[BCC Assistant Programmer 18.10.2025 compact it 1442 (ET: BCC)]*
- **Write range of private IP address Class A, B and C.** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*
- **What are the private IP Ranges for the following IP classes? Class A, Class B and Class C** *[BBA Assistant Maintenance Engineer 12.07.2025 compact it 1431 (ET: BUET)]*
- **Which is Class C Default Subnet Mask?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **What is the primary motivation for classful IP address to classless IP addressing?** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 316 (ET: N/A)]*
- **Write down the Public and Private IPv4 address for Class A, Class B and Class C.** *[NSDA Assistant Maintenance Engineer 11.05.2024 compact it 384 (ET: N/A)]*
- **Write Class A private IP range.** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **(খ) Classful এবং Classless IP address এর পার্থক্য কী? নিচের IP গুলোর Class নির্ণয় করুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **Write down the basic differences of the following:**
- **Convert the decimal IP address 192.168.101.5 into binary IP address. Fill-up the following in tabular form:** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 539 (ET: MIST)]*
- **What is IP address? Explain the necessity of IP address in network?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 564 (ET: N/A)]*
- **What is private IP range class A, B and C with maximum host of each class?** *[BREB Assistant Programmer 18.02.2023 compact it 470 (ET: N/A)]*
- **In IPv4 show the network address and host address range of class A, B and C.** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 656 (ET: N/A)]*
- **Mention the maximum number of networks and hosts used in Class A, B and C networks.** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 659 (ET: N/A)]*
- **What is the range of IPv4 address class A, B and C?** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*
- **What is default subnet mask?** *[BARC Data Entry Officer 10.09.2022 compact it 702 (ET: N/A)]*
- **What is Public and Private IP?** *[IDRA Assistant Network Administrator 2022 compact it 728 (ET: N/A)]*
- **৯. ক্লাস C এর ডিফল্ট সাবনেট মাস্ক কত?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **What is private IP? List the class B private IP.** *[Bangladesh Television Assistant Programmer 2019 compact it 1066 (ET: N/A)]*
- **Identify the IP address: (i) 192.168.1.1 (ii) 1.1.191.168** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1119 (ET: BUET)]*
- **Write 3 private IP address range.** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160 (ET: BUET)]*
- **Write down the Private IP address ranges of Class A, Class B, and Class C.** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 240]]*
- **Mention the public and private address ranges of IPv4 for class A, class B and class C.** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 378]]*
- **Local loopback address কি? কোন কমান্ড ব্যবহার করে কানেক্টিভিটি টেস্ট করা হয়?** *[BTCL - JAM ( Technical) 05.04.2024 compact it 383 (ET: BUET)]*
- **How many bits need to identify an IP address in IPv4?** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*
- **Select the correct answer: (i) Which cannot IP address 172.16.28.0/16- (a) .0 (b) .1 (c) .255 (d) All (ii) Which at the follow Dynamically Assign Protocol? (a) DHCP (b) ARP (c) ICMP (d) TCP (iii) Which one is Private IP address? (a) 10.10.10.10 (b) 172.172.172.172 (c) 192.192.192.192 (d) All (iv) SSH Protocol port number is _____. (v) Which is the name…
- **Define IP 127.0.0.1, what is localhost?** *[BMA Signal Assistant Engineer (Computer) 2021 compact it 932 (ET: BUET)]*
- **What is static IP Address and dynamic IP Address?** *[BMA Signal Assistant Engineer (Computer) 2021 compact it 932 (ET: BUET)]*
- **১১. নিচের কোনটি লুপ ব্যাক আইপি এড্রেস?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **(c) What is loopback address of a computer?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1143 (ET: N/A)]*

## OSI Model (8, 31)

### What is the OSI model?
OSI (**Open Systems Interconnection**) is a conceptual framework made by **ISO**. It explains how data moves across a network using **seven layers**. Each layer has one clear job and talks only to the layers above and below it. Because of this, we can design, build and troubleshoot networks one layer at a time, and different vendors' systems stay compatible.
**Memory trick (top to bottom):** *All People Seem To Need Data Processing* = Application, Presentation, Session, Transport, Network, Data Link, Physical.
**Bottom to top:** *Please Do Not Throw Sausage Pizza Away* = Physical, Data Link, Network, Transport, Session, Presentation, Application.
Layers 1–3 are called **network support (lower) layers**, layers 5–7 **user support (upper) layers**, and layer 4 links the two groups.

**Key facts:** developed by ISO (standard ISO 7498, published 1984 — not from GfG); it is a **reference model** (a guide), while the **TCP/IP model** is what the Internet actually runs on.

**Real-life analogy:** sending a letter through a company. The manager writes it (Application), a secretary translates and seals it (Presentation), the receptionist arranges the call/meeting (Session), the dispatch desk splits a big parcel into numbered boxes (Transport), the courier picks the road (Network), the local van moves it house to house (Data Link), and the road itself carries the van (Physical).

**Why the layered approach? (functionality of the OSI model)**
- Breaks a big, complex problem into **7 small, simple jobs**.
- **Standardization:** vendors build to the same interfaces, so devices from different companies work together (interoperability).
- **Modularity:** change one layer (e.g., copper → fibre) without changing others.
- **Troubleshooting:** check layer by layer (cable → MAC → IP → port → app).
- **Teaching/design tool:** gives common names (frame, packet, segment).

### Layer 1 – Physical
Sends **raw bits** over the medium and turns received signals back into bits.
- Bit synchronization (clock), bit rate (bps).
- Defines physical topology (bus, star, mesh) and transmission mode (simplex, half-duplex, full-duplex).
- Defines connectors, voltages, pin layouts, cable types, frequencies (electrical and mechanical specification).
- **PDU:** bits. **Protocols/standards:** USB, SONET/SDH, RS-232, DSL, 10BASE-T. **Devices:** hub, repeater, modem, cables. No sublayers.

### Layer 2 – Data Link
Reliable **node-to-node** delivery on the same link.
- **Framing:** puts network-layer packets into frames with start/stop marks. It is the layer that turns the **bit stream into frames**.
- **Hardware (MAC) addressing:** adds sender/receiver MAC in the frame header.
- **Error control:** detects damaged/lost frames and retransmits (CRC in the trailer). **Flow control:** matches sender speed to receiver speed. **Access control:** decides who sends when the channel is shared (CSMA/CD, CSMA/CA).
- **PDU:** frame. **Protocols:** Ethernet, PPP, PPTP, HDLC, Frame Relay, ARP (often placed at 2/3). **Devices:** switch, bridge, NIC, access point.
- **Two sublayers:** **LLC** (Logical Link Control – flow and error control, talks to upper layer) and **MAC** (Media Access Control – medium access and hardware address).

### Layer 3 – Network
Moves data **between different networks**.
- **Logical addressing:** adds source and destination **IP addresses**.
- **Routing:** picks the best path from source to destination (handles routing of data across segments/networks).
- **Internetworking:** links different networks; also fragmentation of packets.
- **PDU:** packet. **Protocols:** IP, ICMP, IGMP, OSPF, RIP, IPsec. **Devices:** router (and Layer-3 switch).

### Layer 4 – Transport
**End-to-end delivery of the whole message**, to the right application.
- **Service-point (port) addressing:** port numbers (e.g. 80 for web) deliver data to the correct process.
- **Segmentation and reassembly:** big messages are split into segments with sequence numbers and rebuilt at the destination.
- **Reliability:** **TCP** is connection-oriented (handshake, acknowledgements, error checking). **UDP** is connectionless (fast, no guarantee).
- Also does flow control and error control end to end.
- **PDU:** segment (TCP) / datagram (UDP). **Protocols:** TCP, UDP, SCTP.
- Called the **heart of the OSI model**; it links the network-support layers with the user-support layers.

### Layer 5 – Session
The **dialog manager**: opens, maintains and closes the session between applications.
- Authentication and security of the session.
- **Synchronization:** inserts **checkpoints** so a failed transfer can resume from the last checkpoint.
- **Dialog control:** decides half-duplex or full-duplex.
- **PDU:** data. **Protocol example:** RPC, NetBIOS, PPTP session setup, SQL sessions.

### Layer 6 – Presentation
The **translation layer**: makes sure data can be understood by the receiver.
- **Translation:** converts between different data formats (e.g. ASCII/EBCDIC).
- **Encryption/decryption:** plaintext ↔ ciphertext (TLS/SSL).
- **Compression:** reduces bits to send.
- Handles media formats such as JPEG, MPEG, GIF.
- **PDU:** data. **Protocols:** TLS/SSL, MIME.
- Also called the **syntax layer**.

### Layer 7 – Application
The **direct interface between the user's software and the network**. It is the layer that "determines the interface of the system with the user".
- Uses high-level protocols: HTTP/HTTPS (web), SMTP (email), FTP (files), DNS (names), DHCP, Telnet, SNMP, POP3, IMAP.
- **Network virtual terminal:** log in to a remote host as if you were there. **File transfer and management.** **Directory services.** Mail services.
- **PDU:** data (in the Internet/TCP-IP stack the application-layer PDU is called a **message**).
- Note: the application layer is not the user app itself (Chrome, Outlook); it is the protocol the app uses.

### Summary table

| # | Layer | PDU | Key job | Example |
|---|---|---|---|---|
| 7 | Application | Data | Network services to user | HTTP, SMTP, FTP, DNS |
| 6 | Presentation | Data | Translate, encrypt, compress | TLS/SSL, JPEG |
| 5 | Session | Data | Start, keep, end sessions | RPC |
| 4 | Transport | Segment / Datagram | End-to-end delivery | TCP, UDP |
| 3 | Network | Packet | IP addressing and routing | IP, ICMP, router |
| 2 | Data Link | Frame | MAC addressing, framing | Ethernet, switch |
| 1 | Physical | Bits | Send bits on the medium | Cables, hub |

### Protocols, devices and addresses at each layer (fill-up table answer)

| Protocol / item | Layer | | Device | Layer |
|---|---|---|---|---|
| HTTP, FTP, SMTP, DNS, DHCP, Telnet, SNMP | 7 Application | | Gateway | 4–7 (all) |
| SSL/TLS, JPEG, MPEG, ASCII | 6 Presentation | | Firewall (packet filter) | 3–4 |
| RPC, NetBIOS | 5 Session | | Router | 3 |
| TCP, UDP, SCTP | 4 Transport | | Switch, bridge, NIC | 2 |
| IP, ICMP, IGMP, OSPF, RIP, IPsec | 3 Network | | Hub, repeater, modem | 1 |
| Ethernet, PPP, HDLC, ARP | 2 Data Link | | | |
| RS-232, USB, DSL, cables | 1 Physical | | | |

| Address type | Layer |
|---|---|
| Physical (MAC) address | 2 |
| Logical (IP) address | 3 |
| Port (service-point) address | 4 |
| Specific (URL/email) address | 7 |

### What is a PDU?
**PDU (Protocol Data Unit)** = the unit of data handled at one layer, **including that layer's header** (and trailer). As data goes down, each layer wraps the PDU of the layer above (that inner PDU is called its **SDU — Service Data Unit**).

| Layer | PDU name |
|---|---|
| Application / Presentation / Session | Data (message) |
| Transport | Segment (TCP) / Datagram (UDP) |
| Network | Packet (IP datagram) |
| Data Link | Frame |
| Physical | Bits |

### Encapsulation and decapsulation
At the **sender**, data goes **down** the stack and each layer adds its header: Transport makes **segments**, Network makes **packets**, Data Link makes **frames** (header + trailer), Physical sends **bits**. At the **receiver**, data goes **up** and each layer removes its header (decapsulation).

```
Sender (down)                                         Receiver (up)
L7  [DATA]                                            remove nothing -> DATA
L4  [TCP hdr | DATA]                    = segment     remove TCP hdr
L3  [IP hdr | TCP hdr | DATA]           = packet      remove IP hdr
L2  [MAC hdr | IP | TCP | DATA | FCS]   = frame       check FCS, remove MAC hdr
L1  0101100111010...                    = bits        rebuild frame from bits
```
Only the data link layer adds a **trailer** (FCS/CRC). Each layer on one host talks **logically** to the same layer on the other host (peer-to-peer communication).

### How two computers exchange information using OSI (step by step)
1. **Application:** you write and send the mail in Gmail/Outlook (SMTP).
2. **Presentation:** data is formatted, compressed and encrypted.
3. **Session:** a session is opened with the server and checkpoints are set.
4. **Transport:** split into segments with sequence numbers, ports and error checks.
5. **Network:** packets get source/destination IP addresses and a route.
6. **Data Link:** frames get MAC addresses and CRC.
7. **Physical:** bits travel as electrical/optical/radio signals.
The receiver reverses the steps (Physical → Application).
Intermediate devices only go up to the layer they need: a **switch** opens the frame (L2), a **router** opens the packet (L3).

### Example: sending an email
1. Application: you write and send the mail in Gmail/Outlook. 2. Presentation: data is formatted/encrypted. 3. Session: a connection is opened. 4. Transport: split into segments with sequence numbers and error checks. 5. Network: packets get IP addresses and routes. 6. Data Link: frames get MAC addresses and CRC. 7. Physical: bits travel as electrical/optical/radio signals. The receiver reverses the steps.

### Layers important for data transfer vs user interaction
- **Data transfer (network support):** Physical, Data Link, Network (and Transport for end-to-end reliability). Mostly in hardware/OS (NIC, drivers, kernel).
- **User interaction (user support):** Session, Presentation, Application. Mostly in application software.
- The lower layers (1–2) live in hardware/firmware; the upper layers are software, which is why some books call layers 3–7 (or 4–7) the "software part" of the networking framework (not from GfG).

### Cyber threats at each layer (exam: "one threat per layer")

| Layer | Example threat | Defence |
|---|---|---|
| 7 Application | SQL injection, XSS, HTTP flood, malware | WAF, input validation |
| 6 Presentation | SSL stripping, weak encryption, malformed data | Strong TLS |
| 5 Session | Session hijacking, cookie theft | Secure tokens, timeouts |
| 4 Transport | **SYN flood**, UDP flood, TCP connection exhaustion | SYN cookies, firewall |
| 3 Network | IP spoofing, **Smurf / ICMP flood**, IP fragmentation attack, MITM | ACLs, IPsec |
| 2 Data Link | **MAC flooding, ARP poisoning**, VLAN hopping | Port security, DAI |
| 1 Physical | Wire-tapping, device tampering, jamming, cable cut | Locks, CCTV, shielding |

(GfG lists SYN/UDP floods at Layer 4, Smurf/ICMP floods and fragmentation at Layer 3, injection and XSS at Layer 7, and MAC flooding/ARP poisoning and tampering at the lower layers.)

### Facts often asked
- Router = Layer 3; switch = Layer 2; hub = Layer 1; packet-filter firewall = Layer 3/4.
- Flow control works at Layers 2 and 4. Congestion control is at Layer 4 (TCP) and Layer 3.
- End-to-end encryption is typically at the Presentation (or Transport) layer.
- Layer that links user-support and network-support layers = Transport (Layer 4).

### Where should end-to-end encryption be placed? (exam favourite)

**End-to-end encryption** means the data is encrypted at the sending host and decrypted only at the receiving host, so routers and switches in between see only ciphertext. **Link encryption** is different: it decrypts and re-encrypts at every hop, so the message is plaintext inside each intermediate node. The layer you choose decides the cost and effort:

| Layer | Example | Development time and cost | Maintainability | Really end-to-end? |
|---|---|---|---|---|
| Application (7) | PGP, S/MIME, messaging-app encryption | Highest — each application writes its own crypto and key handling | Poor — the same crypto code is repeated in every app | Yes, strongest — only the two endpoints hold the keys |
| Transport (4) — TLS/SSL | HTTPS | Low — one ready-made library wraps the socket, so each app needs a small change | Good — upgrade or fix the library in one place | Yes, process to process |
| Network (3) — IPsec | VPN | Low for the app (transparent), but needs OS/router configuration and key setup | Medium — configuration per host or gateway | Host to host, or only gateway to gateway (tunnel) |
| Data link (2) / Physical (1) | WPA2, MACsec | Depends on hardware | Depends on hardware | No — protects one link only |

- For a company that wants end-to-end protection with low development time, low cost and easy maintenance, the usual answer is the **Transport layer (TLS)**. Choose the **Application layer** when even the intermediate service must not read the data (for example messaging apps), and accept the higher cost.
- SSL/TLS is used between a browser and a server; IPsec is used between two routers (site-to-site VPN) or a firewall and a host (remote-access VPN).
- Some books draw TLS at the Presentation layer (6) and others at the Transport layer (4), so state which layer you assume and give the reasons.

*Source (GfG): What is E2EE (End to End Encryption)?, IP Security (IPSec), Difference between IPSec and SSL — https://www.geeksforgeeks.org/computer-networks/what-is-e2eeend-to-end-encryption/, https://www.geeksforgeeks.org/computer-networks/ip-security-ipsec/, https://www.geeksforgeeks.org/difference-between-ipsec-and-ssl/. The layer-by-layer cost and maintainability comparison is my own reasoning (not from GfG).*

![The seven layers of the OSI model stacked from Application at the top down to Physical at the bottom, each with its responsibility written beside it: Application provides services to the user, Presentation handles syntax and semantics, Session establishes and terminates interaction, Transport does process-to-process delivery, Network delivers packets source to destination, Data Link moves frames hop to hop, and Physical moves individual bits](images/osi-seven-layers.png)

*Read it top to bottom and learn the one-line job of each layer written on the right — that single sentence per layer answers most OSI questions. Memory aid downward: **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing. (Diagram: GeeksforGeeks, "OSI Full Form — Open System Interconnection".)*
On the sender's side data moves down the stack to the wire. On the receiver's side it moves back up.

![Data flow through the OSI model: the Sender's seven layers run down the left side and the Receiver's seven layers up the right side; in the middle the packet grows a new header box at each layer going down, from plain Data at the Application layer to Data wrapped in six headers at the Physical layer, then travels across and is unwrapped on the way up](images/osi-data-flow.png)

*This single picture explains **encapsulation**, which is the heart of every layered-model question. Going **down the sender's stack, each layer adds its own header** to what it received from above — watch the boxes accumulate in the middle column. The Physical layer finally puts the bits on the wire. Going **up the receiver's stack, each layer strips off only its own header** and hands the rest upward, which is why a layer only ever talks to its **peer layer** on the other side. Note the vocabulary that goes with it: the unit is called a **segment at Transport, packet at Network, frame at Data Link and bits at Physical**. (Diagram: GeeksforGeeks, "OSI Full Form - Open System Interconnection".)*
A router only climbs up to Layer 3 to read the IP address; the end hosts use all seven layers.

### Advantages and disadvantages of the OSI model
**Advantages:** clear separation of jobs; vendor-neutral standard; supports both connection-oriented and connectionless services; easy troubleshooting; good teaching model; layers can change independently.
**Disadvantages:** only theoretical (no real protocol suite fully follows it); session and presentation layers are thin, while data link and network are heavy; some functions repeat in many layers (error control at 2 and 4); it came after TCP/IP was already popular (not from GfG).

### Common exam traps & quick MCQ facts
- OSI has **7 layers**; TCP/IP has 4 (or 5 in some books).
- OSI was made by **ISO**, not IEEE or IETF.
- **End-to-end (process-to-process) delivery** → Transport. **Hop-to-hop (node-to-node)** → Data Link. **Host-to-host across networks / routing** → Network.
- **Bit stream to frames** → Data Link. **Bits on wire** → Physical.
- **Encryption, compression, translation** → Presentation. **Checkpoints / dialog control** → Session.
- **User interface to network** → Application.
- Data Link sublayers: **LLC** (upper) and **MAC** (lower).
- Only the Data Link layer adds a **trailer**.
- Network support layers = **1, 2, 3**; user support layers = **5, 6, 7**; link = **4**.
- Transport PDU = segment; Network PDU = packet; Data Link PDU = frame.
- Router at Layer 3; Layer-3 switch also at 3; bridge at 2; repeater at 1; gateway can be at all layers.
- TLS is drawn at Layer 6 in GfG's table, though it runs above TCP.

### How to answer the previous questions
- **"How many layers in OSI / in the networking framework"** → 7 (Physical to Application). If asked about the "software part", explain that the upper layers are implemented in software while layers 1–2 are hardware/firmware.
- **"PDU of the application layer in the Internet stack"** → message (data). **"What is PDU"** → definition + PDU table.
- **"Major function of transport layer" / "best explains layer 4" / "end-to-end delivery of entire message"** → Transport: end-to-end delivery, port addressing, segmentation, flow and error control.
- **"Which layer is the user interface"** → Application.
- **"Which layer handles routing across segments" / "Router is in which layer"** → Network (Layer 3).
- **Written: "Name the layers (top-down / bottom-up / write OSI model)"** → list with the memory tricks; draw the stack diagram.
- **Written: "Functions of each layer with examples / protocols for every layer"** → use the per-layer sections + protocol table.
- **Written: "What is the role of all the layers together / functionality of OSI"** → "Why the layered approach" bullets.
- **Written: "OSI layers + one cyber threat at three layers"** → cyber-threat table (e.g., SYN flood at L4, ARP poisoning at L2, SQL injection at L7).
- **Written: "Layer linking network support and user support layers"** → Transport (Layer 4). **"Numbers of network support and user support layers"** → network support = 1–3, user support = 5–7.
- **Written: "Which layer for end-to-end encryption considering development time, maintainability, cost"** → Transport (TLS) with the reasons in the E2EE table; mention Application layer as the strongest but costliest.
- **Written: "How two computers exchange information using OSI" / "draw hierarchy when data is transmitted or received"** → step list + encapsulation ASCII + two-host mermaid diagram.
- **Written: "Which layers are important for data transfer and user interaction"** → see that section.
- **Written: "Name the layer that turns bit stream into frames"** → Data Link.
- **Written: "Fill up the protocol table by layer"** → protocol/device table.
- **Written: "Describe the first two layers"** → Physical and Data Link sections.

*Source (GfG): open-systems-interconnection-model-osi — https://www.geeksforgeeks.org/computer-networks/open-systems-interconnection-model-osi/ ; https://www.geeksforgeeks.org/computer-networks/what-is-ddosdistributed-denial-of-service/ (layer-wise attack names)*

**Previous MCQ questions:**
- **How many layers are there in the software part of networking framework?** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*
- **Which of the followings is the Protocol Data Unit (PDU) for the application layer in the Internet stack?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*
- **Major function of a transport layer in the OSI model is to perform** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*
- **Open System Interconnection (OSI) model has ________ layer.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)]*
- **Which layer of OSI determines the interface of the system with the user?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*
- **The end-to-end delivery of the entire message is the responsibility of the ________ layer.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*
- **Which of the following BEST explains the functions of OSI layer 4?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*
- **Which of the following OSI layers handles the routing of data across segments?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*

**Previous Written questions:**
- **Mention the layers of the OSI Model and the function of each layer.** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*
- **OSI মডেলের ৭টি স্তরের কাজ কি? এই সমগ্র স্তরগুলোর ভূমিকা কি?** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **What is the OSI model? Explain the functions of each layer with examples.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **(b) Name the OSI layers and give one example of a cyber threat at any tree of those layers.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **Write bottom to top OSI reference Model.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1449 (ET: N/A)]*
- **How many Layers of OSI?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1450 (ET: N/A)]*
- **রাউটার OSI এর কোন লেয়ারে থাকে?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1450 (ET: N/A)]*
- **Write the name of OSI layers.** *[NSDA Assistant Maintenance Engineer 11.05.2024 compact it 384 (ET: N/A)]*
- **Write the name of OSI layers protocol for every layers.** *[NSDA Assistant Maintenance Engineer 11.05.2024 compact it 384 (ET: N/A)]*
- **Write down the OSI model.** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 404 (ET: N/A)]*
- **What is OSI Model? Write all layer name sequence should be top to bottom or bottom to top.** *[DESCO Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)]*
- **(a) List down the layers of OSI model in top-down manner.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 480 (ET: N/A)]*
- **Which layer is used to link the network support layers and user support layers?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **What is the number for the Network layer and the support layer?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **(c) Write the all layers of OSI model.** *[BARC Programmer 04.08.2023 compact it 598 (ET: N/A)]*
- **In order to prevent that the company decided to add end to end encryption techniques which layer of the OSI model is suitable to work in considering parameters like development time, software maintainability and development cost, Give reasons for your concepts.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 438 (ET: BIBM)]*
- **(a) What is OSI model? Explain how two computers can exchange information using the OSI model.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 694 (ET: N/A)]*
- **What is OSI model? Write different layers of OSI model.** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*
- **(খ) Computer network এর OSI 7-Layer গুলো উদাহরণসহ লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 767 (ET: N/A)]*
- **Computer Network এ OSI Model এর Layer কয়টি?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **OSI Model এর কাজ কী? এর লেয়ারসমূহ কী কী?** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 811 (ET: IBA)]*
- **What is OSI model? Write down the name of OSI model layer.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 837 (ET: N/A)]*
- **Write down the functionality of OSI model.** *[Combined 4 Banks Assistant Programmer 2020 compact it 1007-1008 (ET: DU)]*
- **OSI Model এর Layer গুলো বর্ণনা করুন।** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)]*
- **(ক) OSI Model (Layer) এর সাতটি Layer কী কী? প্রথম দুটি সংক্ষেপে বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1097-1098 (ET: N/A)]*
- **Describe the OSI layers. Draw a diagram to show the hierarchy when the data is transmitted or received.** *[Combined Bank Senior Officer (IT/ICT) 2019 compact it 1114 (ET: DU)]*
- **OSI model এর layer গুলোর নাম লিখ।** *[NPCBL Junior Technical Engineer 2019 compact it 1148 (ET: BUET)]*
- **What is OSI model? Which layers are important for data transfer and user interaction?** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1189 (ET: N/A)]*
- **Name OSI layer that transmitted bit stream to frames.** *[NWPGCL Assistant Engineer (CSE) 2018 compact it 1213-1214 (ET: N/A)]*
- **Fill up the following protocol table by work at which layer?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 452 (ET: BUET)]*
- **What is PDU?** *[BARC Data Entry Officer 10.09.2022 compact it 702 (ET: N/A)]*

## Bandwidth, Data Rate, Delay & Noise (Nyquist, Shannon) (13, 26)

### Basic terms
- **Bandwidth:** the range of frequencies a channel can carry (in Hz). In networking it is also used for the maximum bits per second.
- **Bit rate:** how many bits are sent per second (bps).
- **Baud rate:** signal changes per second. `Bit rate = baud rate × bits per symbol`.
- **Throughput:** the *actual* data rate achieved. It is always at or below the bandwidth.
- **Latency (delay)** = propagation + transmission + queuing + processing delay.
  - Propagation time = distance ÷ signal speed.
  - Transmission time = message size ÷ bandwidth.
- **Noise:** unwanted energy (thermal, crosstalk, impulse) that spoils the signal. Other impairments: **attenuation** (loss of strength) and **distortion** (change of shape).
- **SNR (signal-to-noise ratio)** = signal power ÷ noise power. In decibels: `SNR(dB) = 10 × log10(SNR)`. Example: SNR 1000 → 30 dB. To reverse: `SNR = 10^(dB/10)`.
- Units: 1 Kbps = 10³ bps, 1 Mbps = 10⁶ bps, 1 Gbps = 10⁹ bps, 1 byte = 8 bits.
- **bps** = **bits per second**; **Bps** (capital B) = bytes per second.

### Bandwidth in two senses (GfG)
**Bandwidth** means "the amount of data that can be sent in a fixed time" — it is the **capacity** of the pipe, not the speed of the water.

| Bandwidth in Hertz | Bandwidth in bits per second |
|---|---|
| Range of frequencies in a composite signal or that a channel can pass | Number of bits per second a channel/link can carry |
| Example: telephone line 4 kHz (voice 300–3300 Hz) | Example: Fast Ethernet 100 Mbps |
| Used for analog signals | Used for digital links |

An increase in bandwidth in Hz means an increase in bandwidth in bps (they are linked by Nyquist/Shannon).

### Network performance parameters (GfG)
Network performance is measured by **bandwidth, latency (delay), bandwidth-delay product, throughput and jitter**. "Response time and transit time" are used to assess the **performance** of a network (reliability is assessed by failure frequency, security by protection from attacks).

**1. Throughput** — "the number of messages successfully transmitted per unit time". Bandwidth is the potential; throughput is the actual.
- GfG example: a 10 Mbps network passes 12,000 frames per minute, each 10,000 bits → throughput = `12,000 × 10,000 / 60 = 2 Mbps` (one fifth of the bandwidth).
- Highway analogy: a road built for 200 cars per minute (bandwidth) but only 150 move (throughput).

| Point | Bandwidth | Throughput |
|---|---|---|
| Meaning | Maximum possible data rate (capacity) | Actual data rate achieved |
| Nature | Theoretical, potential | Practical, measured |
| Affected by | Medium, hardware | Congestion, errors, protocol overhead, latency |
| Relation | Always ≥ throughput | Always ≤ bandwidth |
| Unit | Hz or bps | bps |

**2. Latency (delay)** — total time from the first bit leaving the source until the last bit arrives.
`Latency = Propagation time + Transmission time + Queuing time + Processing delay`

| Delay | Formula / meaning | Depends on |
|---|---|---|
| **Transmission delay** | `message size (bits) ÷ bandwidth (bps)` — time to push all bits onto the link | Packet size, bandwidth |
| **Propagation delay** | `distance ÷ propagation speed` — time for one bit to travel the link | Distance, medium (light ≈ 2×10⁸ m/s in cable/fibre, 3×10⁸ in air) |
| **Queuing delay** | Time waiting in router buffers | Traffic load (variable) |
| **Processing delay** | Time for a router to read the header and decide the route | Router speed, protocol |

**3. Bandwidth-delay product** = `bandwidth × delay` = the number of bits that fill the link at one time.
- GfG: 1 bps × 5 s = 5 bits; 3 bps × 5 s = 15 bits.
- For a full-duplex link where the sender waits for an acknowledgment, the burst size = `2 × bandwidth × delay`.

**4. Jitter** — "packet delay variance": different packets get different delays. Bad for audio/video (clicks, flickering, frozen video). Causes: congestion, EMI, crosstalk. Fix: **jitter buffer**, stable routes, QoS.

### Factors that affect network performance
- **Bandwidth** of links and **number of users** (load).
- **Latency, jitter, packet loss** and **congestion**.
- **Transmission medium** (copper vs fibre vs wireless) and distance.
- **Network infrastructure** (routers, switches, IP addressing, wireless protocols) and topology.
- **Hardware** (CPU, buffer memory) and **software / applications** (heavy or badly written apps).
- **Network issues** such as hardware faults and loopholes.
- **Security** features (scanning, encryption) use bandwidth and CPU.
- (Classic book criteria: number of users, type of medium, hardware, software.)

### Transmission impairments (GfG)
A signal at the end of a medium is not the same as at the start. Three causes:
1. **Attenuation** — loss of energy with distance. Fix: amplifier (analog) or repeater (digital).
   `Attenuation (dB) = 10 log10(P2 / P1)` (power) or `20 log10(V2 / V1)` (voltage). A negative value means loss.
   Example: power falls from 10 mW to 5 mW → `10 log10(0.5) = −3 dB` (signal lost half its power).
2. **Distortion** — the signal changes shape because different frequency components travel at different speeds (phase shift).
3. **Noise** — unwanted signals:
   - **Thermal** (random motion of electrons), **induced** (motors, appliances), **crosstalk** (one wire affects another), **impulse** (spikes from lightning, power lines).
- **SNR** compares the signal to the noise. Noiseless ideal: SNR = ∞ (never reached in real life).

**Analog vs digital under impairments:** digital is better. A digital repeater **regenerates** clean 0/1 pulses, so noise does not add up over distance; an analog amplifier boosts the noise too. Digital also allows error detection/correction, encryption and easy multiplexing.

### Noiseless channel – Nyquist bit rate
A perfect channel still has a limit because of its bandwidth.
`Bit rate = 2 × Bandwidth × log2(L)` bits/sec, where L = number of signal levels.
- Nyquist proved that a low-pass signal can be fully rebuilt from **2 × bandwidth samples per second**.
- The data rate grows with the number of levels but cannot exceed twice the bandwidth (per level).
- **Example 1:** bandwidth 3000 Hz, 2 levels → `2 × 3000 × log2(2)` = **6000 bps**.
- **Example 2:** we need 265 kbps over 20 kHz. `265,000 = 2 × 20,000 × log2(L)` → `log2(L) = 6.625` → `L ≈ 98.7`. So about 99 levels are needed (in practice 128).
- **Example 3:** bandwidth 200 kHz, 4 levels → `2 × 200,000 × log2(4) = 2 × 200,000 × 2` = **800 kbps**.
- **Example 4:** "We can sample 12 million times/s; four-level signals give 2 bits per sample → 24 Mbps." This means bandwidth = 6 MHz (2 × 6 MHz = 12 M samples/s) and `12 × 10⁶ × 2 = 24 Mbps`.
- Advantages (in theory): highest data rate, no errors, low delay. Disadvantages: it exists only in theory (every real channel has noise), it is expensive and impractical.

### Nyquist sampling theorem (for analog → digital)
- Sampling rate must be at least **2 × highest frequency** (`fs ≥ 2 fmax`).
- **Example:** spectrum bandwidth 500 Hz, highest frequency 600 Hz → sampling rate = `2 × 600` = **1200 samples/s** (we use the highest frequency, not the bandwidth).

### Noisy channel – Shannon capacity
Real channels have noise, so the limit is lower.
`Capacity = Bandwidth × log2(1 + SNR)` bits/sec (SNR as a plain ratio, not dB).
- **Example 1:** telephone line, 3000 Hz, SNR = 3162 → `3000 × log2(3163) = 3000 × 11.62` = **34,860 bps**.
- **Example 2:** SNR = 36 dB, bandwidth 2 MHz. `SNR = 10^3.6 = 3981`. `C = 2×10⁶ × log2(3982)` ≈ **24 Mbps**.
- **Example 3:** bandwidth 1 MHz, SNR = 63 → `10⁶ × log2(64) = 10⁶ × 6` = **6 Mbps**.
- **Example 4 (dB first):** teleprinter, 300 Hz, SNR = 3 dB → `SNR = 10^0.3 ≈ 2` → `C = 300 × log2(3) = 300 × 1.585` ≈ **475 bps**.
- **Example 5:** extremely noisy channel, SNR ≈ 0 → `C = B × log2(1 + 0) = B × 0` = **0** (no data can pass, whatever the bandwidth).
- **Real case:** ADSL with 1 MHz bandwidth and 40 dB SNR (about 10 km) gets at most about **13 Mbps**, however clever the modulation is.
- Capacity depends on the signal power because SNR = signal power ÷ noise power. Shannon gives only the *upper limit*; it does not tell you how to reach it.
- Advantages: realistic, works for long distance, error-correction can be used. Disadvantages: lower rate, extra error-correction overhead, signal quality drops with interference.

### SNR from powers (worked example)
Signal 10 mW, noise 1 µW:
- `SNR = 10 × 10⁻³ / 1 × 10⁻⁶ = 10,000`.
- `SNR(dB) = 10 log10(10,000) = 10 × 4 = 40 dB`.

### Nyquist vs Shannon

| Point | Nyquist (noiseless) | Shannon (noisy) |
|---|---|---|
| Formula | `2 B log2(L)` | `B log2(1 + SNR)` |
| Maximum rate | Higher (ideal) | Lower (real) |
| Uses | Signal levels | SNR |
| Practicality | Theory | Real world |

**How to use them together:** Shannon gives the highest possible rate for the channel. Nyquist tells how many signal levels you need to get near that rate.
Example (Forouzan style): B = 1 MHz, SNR = 63 → Shannon 6 Mbps; choose 4 Mbps for safety; Nyquist `4 Mbps = 2 × 1 MHz × log2(L)` → L = 4 levels.

### Bit rate, baud rate and data-size problems

| Problem | Calculation | Answer |
|---|---|---|
| Baud 1000, 16-QAM (16 = 2⁴ → 4 bits/symbol) | `1000 × 4` | **4000 bps** |
| Download 100 pages/s, 24 lines × 80 chars, 8 bits/char | `100 × 24 × 80 × 8` | **1,536,000 bps ≈ 1.536 Mbps** |
| Digitized TV: 480 × 500 pixels, 32 intensities (5 bits), 30 pictures/s | `480 × 500 × 5 × 30` | **36,000,000 bps = 36 Mbps** |
| Serial: 8 data + 1 parity + 2 stop + 1 start = 12 bits/char, 300 char/s | `12 × 300` | **3600 baud** (efficiency 8/12 = 66.7%) |
| 10 Mbps link, average packet 1500 bytes | `10×10⁶ ÷ (1500 × 8)` | **≈ 833 packets/s** max arrival rate |
| Voice 128 kbps into packets of P data bytes + 5-byte header | fill time = `8P ÷ 128,000` s; overhead = `5 ÷ (P + 5)` | e.g., P = 1500 → 93.75 ms packetization delay; small P → large overhead share |

**Unit conversion to bit/s** (decimal units):
- 50 Mb/s = 50 × 10⁶ = **50,000,000 bit/s**
- 10 KB/s = 10 × 10³ × 8 = **80,000 bit/s** (81,920 if K = 1024)
- 20 MB/s = 20 × 10⁶ × 8 = **160,000,000 bit/s**
- 10 Kb/s = **10,000 bit/s**
Rule: lower-case **b** = bit, upper-case **B** = byte (× 8).

### Delay examples
- A 2.5 kB message on a 1 Gbps link over 12,000 km at `2.4×10⁸` m/s: transmission time = `(2500×8) / 10⁹` = 20 µs; propagation time = `12,000,000 / 2.4×10⁸` = 50 ms. Total ≈ 50.02 ms. For long distances propagation dominates. (GfG uses 2.5 KB = 2560 bytes → transmission 0.020 ms; same answer.)
- **Serial link efficiency:** with 8 data bits + 1 parity + 2 stop + 1 start = 12 bits, efficiency = 8/12 = 66.7%.
- **Satellite:** 50 Mbps, round-trip propagation 500 ms, 1000-bit frame. One-way propagation = 250 ms; transmission = `1000 / 50×10⁶` = 0.02 ms. Time to receive = **≈ 250.02 ms**.
- **Total latency, 3 kB over 300 km, 1 Gbps, 2×10⁸ m/s, queuing 5 ms:** propagation = `300,000 / 2×10⁸` = 1.5 ms; transmission = `3000 × 8 / 10⁹` = 0.024 ms; queuing = 5 ms. One-way latency = 1.5 + 0.024 + 5 = **6.524 ms**. (If the question wants the given RTT of 50 ms added for the reply/handshake, add it: 56.524 ms — state your assumption.)

### Power budget problem (Shannon + dB)
"Bandwidth 200 kHz, path loss 60 dB, noise −100 dBm/Hz, required rate 40 kb/s. Find transmit power."
1. Shannon: `40,000 = 200,000 × log2(1 + SNR)` → `log2(1 + SNR) = 0.2` → `SNR = 2^0.2 − 1 = 0.149` → `10 log10(0.149) ≈ −8.3 dB`.
2. Noise power = −100 dBm/Hz + `10 log10(200,000)` (= 53 dB) = **−47 dBm**.
3. Required received power = −47 + (−8.3) = **−55.3 dBm**.
4. Transmit power = received + path loss = −55.3 + 60 = **+4.7 dBm ≈ 3 mW** (not from GfG — standard dB method).

![Bandwidth-delay product illustration: a Sender on the left and Receiver on the right with bandwidth 1 bps and delay 5 s, so bandwidth times delay equals 5 bits; five rows show the link after 1 s, 2 s, 3 s, 4 s and 5 s, with one more bit entering the link each second until five bits are in flight at once](images/bandwidth-delay-product.png)

*Watch the bits fill the link row by row. With a **bandwidth of 1 bps and a propagation delay of 5 s**, five bits are **in flight** at the moment the first one arrives — that product, **bandwidth x delay = 5 bits**, is the **bandwidth-delay product**, the amount of data the link itself can hold. Keep the two delays apart: **transmission delay = packet size / bandwidth** (how long to push the bits out of the sender, so it depends on packet size) while **propagation delay = distance / propagation speed** (how long one bit takes to travel, so it depends only on distance and medium, never on packet size). Add **queuing delay** (waiting in a router's buffer, the only one that swings with traffic load) and **processing delay** (header check and next-hop lookup), and the four together make the **end-to-end delay**. (Diagram: GeeksforGeeks, "Performance of a Network".)*
Transmission time is how long it takes to push all bits onto the link. Propagation time is how long one bit takes to cross it.

### Common exam traps & quick MCQ facts
- Shannon uses SNR as a **ratio**; convert dB first: `SNR = 10^(dB/10)` (3 dB ≈ 2, 10 dB = 10, 20 dB = 100, 30 dB = 1000).
- Nyquist uses **levels L**; bits per level = `log2 L` (4 levels = 2 bits, 16 = 4 bits, 64 = 6 bits).
- SNR = 0 → capacity = 0.
- Sampling rate uses the **highest frequency** (`2 × fmax`), not the bandwidth.
- Transmission delay depends on **size and bandwidth**; propagation delay depends on **distance and speed** — not on packet size.
- `bps` = bits per second; `Bps` = bytes per second.
- 16-QAM = 4 bits/baud; 64-QAM = 6 bits/baud; QPSK = 2 bits/baud.
- Throughput ≤ bandwidth always.
- Response time and transit time measure **performance**.
- Telephone voice band: 300–3400 Hz (about 3–4 kHz). Classic voice-band data rate keys: 9600 bps (older books); dial-up modems peak at 56 kbps (not from GfG).
- Jitter = variation in delay; latency = the delay itself.
- Attenuation in dB is negative for loss; amplifiers give positive gain.

### How to answer the previous questions
- **"Response and transit time are used to assess"** → network performance.
- **"bps stands for"** → bits per second.
- **"Sampling rate, bandwidth 500 Hz, highest 600 Hz"** → 1200 samples/s.
- **"Required bit rate for 100 pages/s (24 × 80 × 8)"** → 1.536 Mbps.
- **"Propagation (and transmission) time for 2.5 KB, 1 Gbps, 12,000 km"** → 50 ms and 0.02 ms.
- **"Max data rate, 200 kHz, four levels"** → 800 kbps (Nyquist).
- **"50 Mbps satellite, 500 ms RTT, 1000-bit frame"** → ≈ 250.02 ms.
- **"SNR almost zero, bandwidth B"** → capacity 0.
- **"1 MHz, SNR 63"** → 6 Mbps.
- **"Max speed of voice band"** → see traps (usual key 9600 bps; 56 kbps for modern modems).
- **Written: "Define propagation and transmission delay"** → delay table with formulas.
- **Written: "Factors affecting performance"** → factors list.
- **Written: "What is bandwidth" / "bandwidth vs throughput" / "define bandwidth and throughput"** → bandwidth section + comparison table.
- **Written: "Main impairments; analog vs digital which is better"** → attenuation, distortion, noise; digital better (regeneration, error control).
- **Written: "Nyquist math" / "265 kbps over 20 kHz levels" / "3 kHz two levels"** → Nyquist examples (≈ 99 → 128 levels; 6000 bps).
- **Written: "Digitized TV source rate"** → 36 Mbps.
- **Written: "Small packet overhead, P bytes + 5-byte header, 128 kbps voice"** → packetization delay `8P/128000` s; overhead fraction `5/(P+5)`.
- **Written: "SNR and SNR_dB for 10 mW and 1 µW"** → 10,000 and 40 dB.
- **Written: "Telephone line 3000 Hz, SNR 3162 capacity"** → 34,860 bps.
- **Written: "Transmit power for 40 kb/s, 200 kHz, 60 dB loss, −100 dBm/Hz"** → power budget method, ≈ +4.7 dBm.
- **Written: "Convert 50 Mb/s, 10 KB/s, 20 MB/s, 10 Kb/s to bit/s"** → unit conversion list.
- **Written: "Teleprinter 300 Hz, 3 dB"** → ≈ 475 bps.
- **Written: "12 million samples/s, four-level, 24 Mbps"** → explain with Nyquist (B = 6 MHz, 2 bits/sample).
- **Written: "Serial 8 data + parity + 2 stop, 300 char/s"** → 3600 baud (with start bit).
- **Written: "Baud 1000 with 16-QAM"** → 4000 bps.
- **Written: "10 Mbps, 1500-byte packets, max arrival rate"** → ≈ 833 packets/s.
- **Written: "Total latency 3 KB, 300 km, 1 Gbps, queuing 5 ms"** → 6.524 ms (state RTT assumption).
- **Generic "data communication math"** → identify which formula: levels → Nyquist, SNR → Shannon, distance → propagation, size → transmission, symbols → baud.

*Source (GfG): maximum-data-rate-channel-capacity-for-noiseless-and-noisy-channels — https://www.geeksforgeeks.org/computer-networks/maximum-data-rate-channel-capacity-for-noiseless-and-noisy-channels/ ; https://www.geeksforgeeks.org/computer-networks/performance-of-a-network/ ; https://www.geeksforgeeks.org/computer-networks/transmission-impairment-in-data-communication/*

**Previous MCQ questions:**
- **In a network, the response and transit time is used to assess-** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **The abbreviation of bps stands for-** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*
- **In a network, the response and transit time is used to assess—[ নেটওয়ার্কে রেসপন্স এবং ট্রানজিট টাইম কী মূল্যায়নের জন্য ব্যবহৃত হয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 502]]*
- **If the frequency spectrum of a signal has a bandwidth of 500Hz with the highest frequency is 600Hz. What should be the sampling rate according to the Nyquist theorem?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*
- **Assume we need to download text documents at the rate of 100 pages per second. A page is an average of 24 lines with 80 characters in each line and one character requires 8 bits. What is the required bit rate of the channel?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*
- **What is the propagation time for a 2.5-kbyte message (an e-mail) if the bandwidth of the network is 1Gbps? Assume that the distance between the sender and the receiver is 12,000 km and that light travels at 2.4 \times 10^8\text{ m/s}.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*
- **What is the maximum data rate of a channel with a bandwidth of 200 KHz if we use four levels of digital signaling?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*
- **Suppose we want to download text documents at the rate of 100 pages per second. Assume that a page consists of an average of 24 lines with 80 characters in each line. What is the required bit rate of the channel?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*
- **Consider a 50 Mbps satellite channel with a 500 milliseconds round top propagation delay. If the sender wants to transmit 1000 bit frames, how much time will it take for the receiver to receive the frame?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*
- **Assume we need to download text documents at the rate of 100 pages per sec. Each page contains an average of 24 lines with 80 characters in each line. If we assume that one character requires 8 bit, what is the required bit rate of the channel?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*
- **Consider an extremely noisy channel in which the value of the signal-to-noise ratio is almost zero. For this channel, is the bandwidth is B then what is the channel capacity?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*
- **The bandwidth of a channel is 1MHz. The SNR for this channel is 63. What is the bit rate?** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*
- **Maximum speed of voice band is ---** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*

**Previous Written questions:**
- **(ক) সংজ্ঞা লিখুন: (i) Propagation delay, (ii) Transmission delay.** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **(b) List the factors that affect the performance of a network.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1027 (ET: N/A)]*
- **ব্যান্ডউইথ (Bandwidth) বলতে কী বুঝায়?** *[সাধারণ জ্ঞান: বিজ্ঞান ও প্রযুক্তি, বিষয় কোড: ১০৪, মান: ৪০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **What are the propagation time and the transmission time for a 2.5-Kbyte message and if the bandwidth of the network is 1Gbps? Assume that the distance between the sender and the receiver is 12,000 km and that light travels at 2.4*10^8 m/s.** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50…
- **Briefly mention the main रणनीति impairments in telecommunication channel. Considering these impairments explain which communication is better between analog and digital communication systems?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 674 (ET: N/A)]*
- **Nyquist math: See in Data Communication & Networking Chapter** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 499 (ET: N/A)]*
- **Suppose that a digitized TV picture is to be transmitted from a source that uses a matrix of 480 × 500 picture elements (pixels), where each pixel can take on one of 32 intensity values. Assume that 30 pictures are sent per second. (This digital source is roughly equivalent to broadcast TV standards that have been adopted). Find the source rate R (bps).…
- **One of the drawbacks of a small packet size is that a large function of link bandwidth is consumed by overhead bytes. To this end, supposed that the packet consists of P bytes and 5 bytes of header. Consider sending a digitally encoded voice source directly. Suppose the source is encoded a constant rate of 128 kbps. Assume each packet is entirely filled…
- **(ক) Bandwidth এবং Through put এর মধ্যে পার্থক্য কী?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 628 (ET: N/A)]*
- **The power of signal is 10\text{mW} and the power of the noise is 1\mu\text{W}; What are the values of \text{SNR} and \text{SNR}_{\text{dB}}?** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 651 (ET: BUET)]*
- **We need to send 265\text{ kbps} over a noiseless channel with a bandwidth of 20\text{kHz}. How many signal levels do we need?** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 652 (ET: BUET)]*
- **A telephone line normally has a bandwidth of 3000\text{ Hz} (300\text{ to } 3300\text{ Hz}) assigned foe data communications. The signal-to-noise ratio is usually 3162. Calculate the capacity for this channel?** *[RPGCL Assistant Manager (ICT) 2022 compact it 656 (ET: BUET)]*
- **Consider that a signal is transmitted over a channel of bandwidth 200kHz and the total path loss in the channel is found to be 60dB. The noise power per hertz at the receiver is- 100 dBm. Determine the required transmit power to achieve data rate of 40kb/s.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (E…
- **(গ) নিম্নে উল্লিখিত ডাটা ট্রান্সফার রেট গুলিকে bit/sec এর পরিণত করুন 50Mb/S; 10KB/S; 20MB/S; 10Kb/S.** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*
- **What is the channel capacity for a teleprinter channel with a 300 Hz bandwidth and a signal-to-noise ratio of 3 dB?** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 719 (ET: N/A)]*
- **Using the Nyquist theorem, we can sample 12 million times/sec. Four–level signals provide 2 bits per sample, for a total data rate of 24 Mbps.** *[NESCO Assistant Manager (ICT) 2021 compact it 908 (ET: BUET)]*
- **In serial communication employing 8 data bits, a parity bit and 2 stop bits. What is the minimum band rate requested to sustain a transfer rate of 300 characters per second?** *[BAUST Assistant Programmer 2021 compact it 918 (ET: N/A)]*
- **Find signal bit per second bound rate 1000 and 16-QAM signal.** *[BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)]*
- **Channel capacity related math. (প্রশ্ন সংগ্রহ করা সম্ভব হয়নি)** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1038 (ET: BUET)]*
- **Consider a noiseless channel with a bandwidth of 3 KHz transmitting a signal with two signal levels. What is the maximum bit rate?** *[Multiple Ministry Assistant Programmer 2017 compact it 1232 (ET: N/A)]*
- **Data communication mathematical problems.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1368 (ET: BUET)]*
- **Question on data communication transmission and signal related math.** *[DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1441 (ET: BUET)]*
- **10Mbps bandwidth, average packet length 1500 bytes what is maximum packet arrival rate support without causing congestion.** *[Bangladesh Satellite Company Limited Assistant Engineer (CSE) 23.08.2025 compact it 1430 (ET: BUET)]*
- **What is Total Latency for a 3-kbyte message (an e-mail) if the bandwidth of the network is 1Gbps? Assume that the distance between the sender and the receiver is 300\text{ km} and that light travels at 2 \times 10^8\text{ m/s}. Round Trip Time 50ms Queuing Time 5ms?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1320 (ET: DU)]*
- **Two math from data communication.** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 405 (ET: N/A)]*
- **(গ) Data communication-এর সাপেক্ষে bandwidth এবং troughput এর সংজ্ঞা লিখুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

## Routing & Routing Protocols (12, 18)

### What is routing?
Routing is the process of **choosing the best path** for data to travel across one or more networks. A **router** does this at **Layer 3** of the OSI model. It looks at the destination IP address and picks the most suitable path. A router does three jobs: **forward** packets between networks, **read** the destination address, and **select** the best route.

**Analogy:** Google Maps for packets. The routing protocol is the map service that keeps learning road conditions; the routing table is the list of directions; forwarding is actually driving the car to the next junction.

Routing is the **major issue of the network layer** (Layer 3) — that is where path selection happens.

### How routing works (step by step)
1. A device starts sending data.
2. The message is broken into **packets**. Each packet carries the destination IP in its header.
3. Each router looks up its **routing table** to find the best path.
4. Packets pass through routers one **hop** at a time. If a packet exceeds the maximum hop limit it is dropped (this stops endless loops).
5. At the destination, packets are reassembled and checked for errors.

A router makes its decision only from the **destination IP address** and its routing table — it does not care whether the packet carries web data or SQL Server database logs.

### Routing table
A routing table is a list kept by every router: destination network, next hop, outgoing interface and cost (metric). The router uses it to find "the best and shortest path". **Routing** builds the table (control plane); **forwarding** uses it to send each packet (data plane).

```
Destination      Mask             Next hop       Interface  Metric
192.168.1.0      255.255.255.0    directly conn. Gi0/0      0
10.0.0.0         255.0.0.0        172.16.1.2     Se0/0/0    2
10.1.0.0         255.255.0.0      172.16.2.2     Se0/0/1    1
0.0.0.0          0.0.0.0          203.0.113.1    Gi0/1      -   (default route)
```
**Lookup rule — longest prefix match:** a packet for `10.1.5.9` matches both `10.0.0.0/8` and `10.1.0.0/16`; the router picks **/16** (more specific) → `Se0/0/1`. A packet for `8.8.8.8` matches only `0.0.0.0/0` → default route.

**Exam method for "Consider the routing table at an IP router; which interface for address X?"**
1. Convert each entry to a prefix (network + mask).
2. AND the destination address with each mask; compare with the network column.
3. Among all matches choose the **longest mask**; if nothing matches use the default entry.

### Routing vs forwarding

| Point | Routing | Forwarding |
|---|---|---|
| Meaning | Deciding the paths and building the routing table | Moving each arriving packet to the right output interface |
| Plane | Control plane | Data plane |
| Done by | Routing protocols (RIP, OSPF, BGP) / admin | Router hardware/software lookup per packet |
| Time scale | Seconds/minutes (when topology changes) | Nanoseconds (every packet) |
| Analogy | Planning the route on a map | Turning at the junction |

### Net-specific vs host-specific routing
- **Host-specific:** one table entry for each destination host (`/32`).
- **Net-specific:** one entry for a whole network.
- **Advantages of net-specific:** much **smaller routing table**, **faster search**, less memory and fewer updates. Host-specific is used only when the admin wants special control over one host (security, testing, a special path).
Other techniques: **next-hop method** (store only the next hop, not the full path) and **default method** (one default entry).

### Types of routing
- **Static routing:** the admin types every route by hand. Non-adaptive. Full control, simple, no extra CPU or bandwidth, good for small networks. But it cannot react to a failed link and becomes hard and less secure as the network grows. A routing table maintained **manually** = static routing table.
- **Dynamic routing:** routers learn routes automatically using a routing protocol and update them when the network changes (adaptive). Good for large networks. Costs extra CPU and bandwidth and gives the admin less control.
- **Default routing:** used **when no other route matches**. Packets go to a default gateway using the route `0.0.0.0/0`. Best for a network with one exit. A wrong default route can make some destinations unreachable.

| Point | Static routing | Dynamic routing |
|---|---|---|
| Route entry | Manual by admin | Automatic by protocol |
| Adapts to failure | No | Yes |
| CPU / bandwidth use | None | Uses both |
| Security | High (nothing advertised) | Lower (updates can be spoofed) |
| Complexity for big networks | Very hard | Easy |
| Admin distance (Cisco) | 1 | RIP 120, OSPF 110, EIGRP 90 |
| Best for | Small, stub networks | Large, changing networks |
| Examples | `ip route` command | RIP, OSPF, EIGRP, BGP |

### Static route configuration (not from GfG)
Topology: `PC1 (192.168.2.10) — R1 — 10.0.0.0/30 — R0 — PC0`. R0 must reach PC1's LAN `192.168.2.0/24` through R1 (`10.0.0.2`).
```
! Cisco (R0)
R0(config)# ip route 192.168.2.0 255.255.255.0 10.0.0.2
R0(config)# ip route 0.0.0.0 0.0.0.0 10.0.0.2        ! optional default route
R0# show ip route                                      ! verify: S 192.168.2.0/24 [1/0] via 10.0.0.2

# Huawei (R0)
[R0] ip route-static 192.168.2.0 24 10.0.0.2

# Juniper (R0)
set routing-options static route 192.168.2.0/24 next-hop 10.0.0.2
```
- `ip route <destination network> <mask> <next-hop IP or exit interface>`.
- `[1/0]` = administrative distance 1, metric 0. R1 also needs a return route to PC0's LAN.

### Routing metrics (how the "best" path is judged)
- **Hop count** – number of routers crossed. **Bandwidth** – prefer high capacity links. **Delay** – time from source to destination. **Load** – prefer less busy paths. **Reliability** – prefer stable links. Also **cost** (OSPF) and **MTU**.

### Classification of routing algorithms
- **Adaptive (dynamic):** change decisions when topology or traffic changes. Types: *isolated* (a node decides alone), *centralized* (one node knows everything; single point of failure), *distributed* (a node learns from neighbours).
- **Non-adaptive (static):** routes fixed at boot. Examples: **flooding** (send on every line except the one it came from; use hop counts to stop loops) and **random walk**.
- **Distance vector:** each router keeps a table of distance and direction to every node and shares it with neighbours. Uses the **Bellman-Ford** algorithm. Can form routing loops.
- **Link state:** each router builds a complete map of the network and shares it with all others. Uses **Dijkstra's** shortest-path algorithm. Supports VLSM.
- **Path vector:** each route carries the full list of ASes it passes (BGP).
- **Ad hoc (MANET) routing:** for wireless networks without fixed routers (AODV, DSR, OLSR). **Benefit:** no infrastructure needed, quick setup for disaster/military/temporary networks, nodes act as routers and routes adapt as devices move (not from GfG).

### Distance Vector Routing in detail (GfG)
- Each router keeps a table with the distance (cost/hops) to **every** other router, and shares it **only with its neighbours**, **periodically** (and when something changes).
- **Initialization:** distance to itself = 0, distance to all others = ∞ (only direct neighbours are known).
- **Bellman-Ford equation:**
  `Dx(y) = min over all neighbours v { c(x, v) + Dv(y) }`
  - `Dx(y)` = least cost from x to y; `c(x, v)` = cost of the link x→v; `Dv(y)` = neighbour v's advertised cost to y.

**Worked example (first round):** links A–B = 1, B–C = 2, A–C = 5, C–D = 1.

Initial tables (only own links known):

| From \ To | A | B | C | D |
|---|---|---|---|---|
| A | 0 | 1 | 5 | ∞ |
| B | 1 | 0 | 2 | ∞ |
| C | 5 | 2 | 0 | 1 |
| D | ∞ | ∞ | 1 | 0 |

After A receives B's and C's vectors (1st update):
- A→C = min(5 direct, 1 + B→C 2 = 3) = **3 via B**.
- A→D = min(1 + B→D ∞, 5 + C→D 1 = 6) = **6 via C** (after one more round it becomes 1 + 2 + 1 = 4 via B).
- New A table: A 0, B 1 (B), C 3 (B), D 6 (C).
The process repeats until no table changes (**convergence**).

**DVR advantages:** finds shortest paths, works in LAN/MAN/WAN, simple, low resources.
**DVR disadvantages:** slow convergence, **count-to-infinity**, periodic updates waste bandwidth, poor scalability.

**Count-to-infinity:** when a link fails, two routers keep telling each other a wrong, slowly increasing distance (1, 2, 3, … 16). Fixes: **split horizon** (do not advertise a route back to the neighbour you learned it from), **route poisoning** (advertise the dead route with metric 16/∞), **hold-down timers**, poison reverse.

### Two families of protocols
- **IGP (Interior Gateway Protocol)** – inside one **Autonomous System (AS)**: RIP, OSPF, EIGRP, IS-IS. These are **intra-domain** routing protocols.
- **EGP (Exterior Gateway Protocol)** – between autonomous systems: **BGP**. An AS is a group of networks under one administration (e.g. one ISP). These are **inter-domain** protocols.
- **Autonomous System:** a set of routers and networks run by **one organization with one routing policy**, identified by an **AS number** (ASN, 16-bit or 32-bit, e.g., AS 65000 private). Example: a whole ISP or a big bank.

![External BGP diagram: a box labelled 1st Autonomous System contains Router 1 with two internal routers, a box labelled 2nd Autonomous System contains Router 2 with two internal routers, and a link between Router 1 and Router 2 is labelled Sharing of routing information](images/bgp-ebgp.png)

*The boxes are the key idea: an **Autonomous System (AS)** is one organisation's network under a single routing policy, identified by an **AS number**. Inside each box an **IGP (Interior Gateway Protocol)** such as **OSPF, RIP or EIGRP** finds the best paths. Between the boxes, the border routers speak **BGP**, the **EGP (Exterior Gateway Protocol)** that glues the whole Internet together. The link drawn here, between two routers in *different* ASes, is **eBGP**; when BGP runs between routers *inside* the same AS to carry those learned routes across, it is called **iBGP**. BGP is a **path-vector** protocol — it advertises the full AS-path, which is also how it detects and avoids loops — and it chooses routes by **policy**, not merely by shortest distance. It runs over **TCP port 179**. (Diagram: GeeksforGeeks, "Border Gateway Protocol (BGP)".)*
Inside each AS an IGP finds paths; between ASes BGP exchanges reachability.

### RIP (Routing Information Protocol)
- **Distance vector**, metric = **hop count**. Each router = 1 hop. **Maximum 15 hops; 16 = unreachable.**
- Sends the **entire routing table every 30 seconds** to neighbours. Works at Layer 3, uses **UDP (port 520)**.
- **Timers:** update 30 s, invalid 180 s, hold-down 180 s, flush 240 s.
- Versions: **RIPv1** (1988) – broadcast, classful, no authentication. **RIPv2** (1993) – multicast (`224.0.0.9`), classless, authentication. **RIPng** (1997) – for IPv6, multicast.
- Problems: slow convergence, **count-to-infinity**, small networks only. Fixes: **split horizon, route poisoning, hold-down timers**.

### OSPF (Open Shortest Path First)
- **Link state**, uses **Dijkstra**. Metric = **cost** (based on bandwidth). No hop limit.
- Builds three tables: **neighbour table, topology table, routing table**. Networks are split into **areas** (backbone area 0) so it scales.
- Sends only *changes*, uses multicast `224.0.0.5` and `224.0.0.6`, runs directly over IP (protocol 89). Faster convergence, lower bandwidth use, but needs more CPU and memory.
- **Cost formula (Cisco):** `cost = reference bandwidth (100 Mbps) ÷ interface bandwidth`. FastEthernet 100 Mbps → 1; 10 Mbps Ethernet → 10; T1 1.544 Mbps → 64 (not from GfG).
- **How OSPF works:** 1. send **Hello** packets to find neighbours (every 10 s on Ethernet); 2. elect **DR/BDR** on multi-access LANs; 3. exchange **LSAs** (link-state advertisements) to build an identical **LSDB**; 4. run **Dijkstra (SPF)** to build the shortest-path tree; 5. put best routes in the routing table; 6. send updates only when a link changes.
- **OSPF network types (Forouzan):** point-to-point, **transient** (a LAN like Ethernet with several routers attached — needs a DR), stub (only one router), virtual link. So "an Ethernet LAN running OSPF with five attached routers" is a **transient network**.

### EIGRP (Enhanced Interior Gateway Routing Protocol)
Cisco's **hybrid** protocol: mixes distance vector and link state. Metric uses bandwidth and delay (and optionally load and reliability).
- Algorithm: **DUAL** (Diffusing Update Algorithm) — fast convergence with loop-free backup routes (feasible successors).
- IP protocol **88**; multicast `224.0.0.10`; Hello every 5 s, hold/dead 15 s.
- Admin distance: internal **90**, external **170**, summary 5.
- Supports VLSM/CIDR, partial updates, and **unequal-cost load balancing**.
- Neighbours need same AS number, same K values, same subnet, same authentication.

**EIGRP composite metric (cost calculation):**
`Metric = 256 × [ K1 × BW + (K2 × BW)/(256 − Load) + K3 × Delay ] × [ K5 / (Reliability + K4) ]`
- `BW = 10⁷ ÷ (minimum bandwidth on the path in kbps)`; `Delay = (sum of interface delays in µs) ÷ 10`.
- Default K values: **K1 = 1, K2 = 0, K3 = 1, K4 = 0, K5 = 0** (if K5 = 0, the last bracket is ignored) → **`Metric = 256 × (BW + Delay)`**.
- K1 = bandwidth, K2 = load, K3 = delay, K4 = reliability, K5 = MTU.
- **Example:** slowest link 1544 kbps (T1), total delay 20,100 µs → BW = 10⁷/1544 = 6476; Delay = 20,100/10 = 2010 → Metric = 256 × (6476 + 2010) = 256 × 8486 = **2,172,416** (formula not from GfG).

### BGP (Border Gateway Protocol)
- The **exterior gateway protocol** of the Internet, a **path-vector** protocol. Each AS needs at least one BGP router that peers with routers of other ASes. Uses **TCP port 179**.
- **eBGP** = between different ASes. **iBGP** = inside the same AS.
- **Route selection attributes:** Weight (Cisco only, higher is better), **AS-Path** (shorter is better), Local Preference (higher is better), Next Hop.
- GfG features: inter-AS routing, path information in advertisements, **policy support**, TCP-based, CIDR support, authentication with passwords, multihoming, very slow convergence (compared with OSPF).
- BGP peers: 1. open a TCP session and authenticate, 2. send reachability information (positive or negative), 3. keep checking that peer and link are alive (keepalives).
- **AS_PATH** is the attribute that lists the ASes on the route; it prevents loops (a router rejects a route containing its own AS) — so "the protocol that uses AS-path to build its table" is **BGP**.

**BGP best-path selection order (Cisco, not from GfG):**
1. Highest **Weight** (Cisco local).
2. Highest **LOCAL_PREF**.
3. Locally originated route.
4. Shortest **AS_PATH**.
5. Lowest **ORIGIN** type (IGP `i` < EGP `e` < incomplete `?`).
6. Lowest **MED**.
7. eBGP over iBGP.
8. Lowest IGP cost to next hop, then oldest route, then lowest router ID.
**How to use it:** go down the list; at the first attribute where the paths differ, the better value wins and you stop. Example: paths P1 (LP 100, AS_PATH 3 ASes), P2 (LP 200, AS_PATH 5 ASes) → P2 wins at step 2 even though its AS_PATH is longer.

### RIP vs OSPF (GfG table)

| Point | RIP | OSPF |
|---|---|---|
| Full name | Routing Information Protocol | Open Shortest Path First |
| Type | Distance vector | Link state |
| Algorithm | Bellman-Ford | Dijkstra |
| Metric | Hop count | Bandwidth (cost) |
| Maximum hops | 15 | No limit |
| Administrative distance | 120 | 110 |
| Transport | UDP | IP |
| Multicast address | 224.0.0.9 | 224.0.0.5 and 224.0.0.6 |
| Updates | Whole table every 30 s | Only changes |
| Convergence | Slow | Fast |
| Bandwidth use | Higher | Lower |
| Best for | Small networks | Large networks |

### Protocol summary (algorithm names)

| Protocol | Type | Algorithm | Metric | Transport | AD |
|---|---|---|---|---|---|
| RIP | Distance vector (IGP) | Bellman-Ford | Hop count | UDP 520 | 120 |
| OSPF | Link state (IGP) | Dijkstra (SPF) | Cost (bandwidth) | IP proto 89 | 110 |
| EIGRP | Hybrid / advanced DV (IGP) | DUAL | Bandwidth + delay | IP proto 88 | 90 |
| IS-IS | Link state (IGP) | Dijkstra | Cost | Runs on Layer 2 (CLNS) | 115 |
| BGP | Path vector (EGP) | Best-path attributes | AS_PATH, policies | TCP 179 | eBGP 20 / iBGP 200 |

### Distance vector vs link state

| Point | Distance vector | Link state |
|---|---|---|
| Knowledge | Neighbours only ("routing by rumour") | Whole topology |
| Algorithm | Bellman-Ford | Dijkstra |
| What is shared | Whole routing table | Only link-state information (LSAs) |
| Shared with | Neighbours only | All routers in the area (flooding) |
| Update | Periodic (e.g., every 30 s) | Triggered (on change) |
| Convergence | Slow | Fast |
| Loops | Possible (count-to-infinity) | Rare |
| Resources | Low | High (CPU, memory) |
| Examples | RIP, IGRP | OSPF, IS-IS |

### Advantages and disadvantages of routing
Advantages: sends data by the best path, automatic algorithms cut admin work, scalable, load balancing lowers loss. Disadvantages: static routing does not scale or adapt; dynamic routing uses bandwidth and CPU; a bad default route breaks delivery.

![Routing working example: a Sender on the left and a Receiver on the right with a mesh of routers between them; several possible paths are drawn as dotted black lines while one chosen path through the lower routers is highlighted in red](images/routing-best-path.webp)

*Several paths exist, but only one is chosen — that choice is **routing**. Each router reads the packet's **destination IP**, looks it up in its **routing table** and forwards it one hop onward; no single router knows the whole path. The winner is decided by a **metric**: **hop count** (RIP), **bandwidth and delay** (OSPF, EIGRP) or administrative **policy** (BGP). The unused black paths are not wasted — if the red path breaks, the protocol **reconverges** and a backup becomes the new best path, which is why redundant links are built in the first place. Remember the two families: **distance-vector** (RIP, EIGRP — tell your neighbours everything you know) versus **link-state** (OSPF — tell everyone what your neighbours are, then each router computes the whole map with Dijkstra). (Diagram: GeeksforGeeks, "What is Routing?".)*
R1 checks its routing table and sends the packet on the cheapest path. If R2 fails, a dynamic protocol switches to the backup through R3.

### Common exam traps & quick MCQ facts
- Dijkstra → **OSPF** (and IS-IS). Bellman-Ford → **RIP**. DUAL → **EIGRP**. Path vector → **BGP**.
- Count-to-infinity → **distance vector** routing (RIP).
- RIP max hops = 15; 16 = infinity. RIP update = 30 s.
- OSPF metric = **cost** (bandwidth). RIP metric = hop count.
- BGP = **Border Gateway Protocol**, exterior / inter-domain / path vector, TCP 179.
- Intra-domain pair = **RIP and OSPF**. Inter-domain = BGP.
- Distance-vector tables are updated **periodically** by exchanging info with **neighbours**.
- Static route admin distance = 1; directly connected = 0.
- OSPF backbone = **area 0**. OSPF multicast 224.0.0.5 (all routers) and 224.0.0.6 (DR/BDR).
- EIGRP default K values: K1 = K3 = 1, others 0.
- Longest prefix match decides between overlapping routes.
- Routing = control plane; forwarding = data plane.

### How to answer the previous questions
- **"Ethernet LAN using OSPF with five routers is a ___ network"** → transient network.
- **"Pair of intra-domain routing protocols" / "pair of routing protocols"** → RIP and OSPF (any two IGPs).
- **"Count-to-infinity occurs in"** → distance vector routing.
- **"DV tables are updated"** → periodically, by exchanging tables with neighbours.
- **"Routing protocol using Dijkstra"** → OSPF.
- **"Routing is the major issue for"** → the network layer.
- **"Metric for OSPF"** → cost (bandwidth).
- **"Routing table maintained manually"** → static.
- **"How the router decides for SQL server logs"** → by the destination IP address in its routing table (longest prefix match), like any other packet.
- **"Uses AS-path to build the table" / "BGP is ___ protocol" / "BGP stands for"** → BGP; exterior (path-vector) protocol; Border Gateway Protocol.
- **Written: "BGP best path from a table of LOCAL_PREF, AS_PATH, ORIGIN, MED"** → apply the selection order step by step and stop at the first difference.
- **Written: "Static route configuration R0 → PC1"** → `ip route` command block (Cisco/Huawei/Juniper).
- **Written: "What is OSPF"** → OSPF section + how-it-works steps.
- **Written: "What is routing, types, benefit of ad hoc routing, shortest path algorithm"** → definition, static/dynamic/default, ad hoc benefits, Dijkstra.
- **Written: "Routing vs forwarding; net-specific vs host-specific"** → both comparison sections.
- **Written: "Routing table at an IP router — which interface"** → longest prefix match method.
- **Written: "Define distance vector and link state" / "difference"** → definitions + DV vs LS table.
- **Written: "Static vs dynamic routing and advantages"** → static vs dynamic table.
- **Written: "Algorithm of RIP, OSPF, EIGRP"** → Bellman-Ford, Dijkstra, DUAL.
- **Written: "What is an autonomous system"** → AS definition + ASN + IGP/EGP split.
- **Written: "EIGRP cost formula"** → composite metric with default K values + example.
- **Written: "Distance vector tables of each node for the first round"** → initial table + one Bellman-Ford update as in the worked example.

*Source (GfG): what-is-routing, routing-information-protocol-rip, difference-between-rip-and-ospf, classification-of-routing-algorithms, border-gateway-protocol-bgp — https://www.geeksforgeeks.org/computer-networks/what-is-routing/ ; https://www.geeksforgeeks.org/computer-networks/distance-vector-routing-dvr-protocol/ ; https://www.geeksforgeeks.org/computer-networks/border-gateway-protocol-bgp/ ; https://www.geeksforgeeks.org/computer-networks/eigrp-fundamentals/*

**Previous MCQ questions:**
- **An Ethernet LAN using the OSPF protocol with five attached routers can be called a _______ network.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*
- **Which of the following pairs is an example of intra-domain routing protocols?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*
- **Count-to-infinity problem occurs in ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*
- **Which of the following pairs is an example of routing protocols?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)]*
- **Which of the following pairs is an example of intra-domain routing protocols?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*
- **Distance vector routing algorithm is a dynamic routing algorithm. The routing tables in distance vector routing algorithm are updated ____.** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*
- **কোন Routing Protocol এ Dijkstra Algorithm ব্যবহার করা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*
- **Routing is clearly the major issue for:** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*
- **Which of the following is the metric used for OSPF?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*
- **Which of the following describes a routing table that needs to be maintained manually?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*
- **How the router makes decisions for SQL server database logs?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*
- **Which of the following routing protocols uses As-path as one of the methods to build the routing table?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*

**Previous Written questions:**
- **A BGP router receives multiple routes to the same destination network from different neighboring autonomous systems. The available routes are given in the following table, containing Path, LOCAL_PREF, AS_PATH, ORIGIN, and MED values. Using the standard BGP best-path selection rules, analyze the attributes in the given order and determine which path will…
- **Static route Configuration: Configure R0 to reach PC1 you can assume any Vendor, Cisco, Huawei, juniper** *[Islami Bank PLC Senior Officer (Network/System) 14.03.2025 compact it 1331 (ET: BUET)]*
- **What is OSPF? Briefly Explain.** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1358 (ET: BUET)]*
- **Which of the following is a pair of routing protocol?** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*
- **BGP is __________ protocol.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **BGP stands for __________?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **Which routing protocol use Dijkstra Algorithm?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **What is Routing? Explain different types of Routing? Why using benefit of an Adhoce routing? Which routing algorithm is used in shortest path algorithm?** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 525 (ET: MIST)]*
- **(b) Distinguish between routing and forwarding. What are the advantages of net specific routing over host specific routing?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*
- **Consider the following routing table at an IP router:** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 461 (ET: BUET)]*
- **Define distance Vector and Link state routing protocols.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 635 (ET: N/A)]*
- **What are static and dynamic routing? Given their relative advantages.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 635 (ET: N/A)]*
- **What is Routing? Write down the difference between static routing and dynamic routing.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 837-838 (ET: N/A)]*
- **Name of the Algorithm RIP, OSPF and EIGRP routing protocol.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 838 (ET: N/A)]*
- **What is Autonomous system? What is the difference between Link state routing protocol and Distance vector routing protocol?** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 838-839 (ET: N/A)]*
- **Cost calculation of EIGRP formula.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 839 (ET: N/A)]*
- **Given a totology of distance vector routing. Find the table of each node for the 1^{\text{st}} route.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 859-860 (ET: N/A)]*
- **What is difference between link state routing and distance vector routing?** *[Sonali Bank Ltd. Officer IT 2021 compact it 909 (ET: N/A)]*

## Transmission Media & Cabling (14, 15)

### What is transmission media?
Transmission media is the **physical or wireless path (channel)** that carries data signals from a sender to a receiver. It sits **below the Physical layer** (Layer 1) of the OSI model — some books call it "Layer 0". When an exam asks *"A path for carrying signals between a source and a destination is known as —"*, the answer is **transmission medium / channel / link**.

**Simple analogy:** the road is the medium, the car is the signal. A narrow village road (telephone wire) carries few cars; a highway (optical fibre) carries thousands.

When choosing media we look at four things:
1. **Distance** – how far the signal must go.
2. **Bandwidth** – how much data per second it can carry.
3. **Interference** – how easily noise disturbs it.
4. **Cost** – cable, installation and maintenance.

There are two groups: **guided** (wired) and **unguided** (wireless).

![Tree diagram of transmission media types: Types of Transmission Media splits into Guided Media, which branches to Twisted Pair Cable, Coaxial Cable and Optical Fiber Cable, and Unguided Media, which branches to Radiowaves, Microwaves and Infrared](images/transmission-media-types.webp)

*The whole topic in one picture. **Guided means the signal is confined inside a physical conductor** (copper or glass), **unguided means it travels through air**. If you can redraw these six leaves you can answer almost any transmission-media question. (Diagram: GeeksforGeeks, "Types of Transmission Media".)*
Wired media guide the signal along a cable. Wireless media send it through open space.

### Guided media (wired)
Signals are confined to a fixed cable path. Key features (GfG):
- Physical cable gives a dedicated, well-defined path.
- Higher data rates than wireless in general.
- Better security because the signal does not leak into the air.
- Works for short and long distance.

### 1. Twisted pair cable
Two insulated copper wires **twisted together** in a spiral. One carries the signal, the other acts as ground reference.

**Why twist? (written favourite — "Why UTP cables are twisted?")** In one twist wire A is near the noise source and B is far; in the next twist it is reversed. So noise hits both wires equally and **cancels out** at the receiver (which reads the *difference* between the two wires). This reduces **EMI** (electromagnetic interference) and **crosstalk** (signal leaking from one pair into a neighbour pair).

- **UTP (Unshielded Twisted Pair):** no metal shield. Most common cable in LANs today.
- **STP (Shielded Twisted Pair):** has a metal foil or copper braid shield around the pairs.

| Point | UTP | STP |
|---|---|---|
| Shield | None — twisting alone controls noise | Foil or braid shield |
| Cost | Least expensive | Costlier |
| Installation | Easy, light, flexible | Harder, bulky, needs grounding |
| Noise / EMI | More affected | Much less affected |
| Use | Office/home Ethernet, telephone | Factories, high-noise areas, high speed |
| Connector | RJ-45 | RJ-45 (shielded) |

**Why use UTP instead of STP?** UTP is cheaper, thinner, lighter, easy to bend and terminate, does not need grounding, and in an ordinary office the noise level is low enough that twisting alone is sufficient. That is why almost every office LAN uses UTP (Cat5e/Cat6).

**UTP categories (GfG table):**

| Category | Bandwidth | Speed | Typical use |
|---|---|---|---|
| Cat 1 | 1.4 MHz | 1 Mbps | Telephone wire |
| Cat 2 | 4 MHz | 4 Mbps | Transmission lines |
| Cat 3 | 16 MHz | 16 Mbps | 10BaseT Ethernet |
| Cat 4 | 20 MHz | 20 Mbps | Token Ring |
| Cat 5 | 100 MHz | 100 Mbps | 100BaseT (Fast Ethernet) |
| Cat 5e | 100 MHz | 1 Gbps | Gigabit Ethernet |
| Cat 6 | 250 MHz | 10 Gbps (short runs) | Gigabit / 10G Ethernet |
| Cat 7 | 600 MHz | 10 Gbps | 10G Ethernet |
| Cat 8 | 2 GHz | 25–40 Gbps | Data centres |

Maximum length of a twisted-pair Ethernet segment = **100 m** (90 m permanent link + patch cords).

### 2. Coaxial cable
Structure (from inside to outside): **central copper conductor → dielectric insulation (PVC/Teflon) → metal mesh shield → outer jacket**.
- **Advantages:** higher bandwidth than twisted pair, good shielding against EMI, supports **baseband and broadband**, can carry many channels with **FDM** (cable TV).
- **Disadvantages:** costlier than twisted pair, bulky, needs proper grounding, can be physically tapped.
- **Types:** RG-58 (thin Ethernet), RG-8/RG-11 (thick Ethernet), RG-59 and **RG-6** (cable TV/broadband), hardline, tri-axial.
- **Connectors:** **BNC** (Bayonet Neill–Concelman), F-type (TV), N-type, SMA, TNC.
- **Uses:** cable TV, cable broadband, CCTV, old Ethernet (10Base2 / 10Base5).
- Coaxial is the classic answer for **"medium used for broadband local networks"** (cable TV-style broadband LANs).

### 3. Optical fibre cable
Sends data as **light pulses** through a glass or plastic core by **total internal reflection**. Structure: **core** (high refractive index) → **cladding** (lower refractive index) → coating → jacket.
- **Single-mode:** one light ray, very thin core (~9 µm), laser source, longest distance (tens of km).
- **Multi-mode:** many rays, thicker core (50/62.5 µm), LED source, cheaper, shorter distance (~2 km).
- **Connectors:** ST, SC, LC, FC.
- **Advantages:** very high bandwidth (Gbps–Tbps), lowest attenuation, immune to EMI and lightning, light and thin, no corrosion, very hard to tap (secure).
- **Disadvantages:** expensive, difficult installation and **splicing**, fragile, unidirectional (needs two fibres for full duplex).
- **Uses:** Internet backbone, undersea cables, medical endoscopy, defence, ISP links.

So for **"which transfers data at the highest speed / has higher bandwidth"** → **optical fibre**.

### Comparison table — twisted pair vs coaxial vs fibre (GfG)

| Point | Twisted pair | Coaxial | Optical fibre |
|---|---|---|---|
| Signal | Electrical | Electrical | Light |
| Made of | Insulated copper pair | Conductor + insulation + shield | Glass/plastic fibre |
| Installation | Easy | Fairly easy | Difficult |
| Bandwidth / data rate | Low | Moderately high | Very high |
| Attenuation | Very high | Low | Very low |
| EMI | Affected | Reduced | None |
| Noise immunity | Low | Higher | Highest |
| Cost | Very low | Moderate | Expensive |
| Repeater spacing | 2–10 km | 1–10 km | 10–100 km |
| Security | Not guaranteed | Not guaranteed | Guaranteed |
| Connector | RJ-45 | BNC / F-type | ST / SC / LC |

### Unguided media (wireless)
Signals travel through air or space as electromagnetic waves. Good for mobility and broadcast; less secure.

| Feature | Radio waves | Microwaves | Infrared |
|---|---|---|---|
| Frequency | 3 kHz – 300 GHz | 1 GHz – 300 GHz | 300 GHz – 400 THz |
| Direction | Omnidirectional | Highly directional | Directional |
| Line-of-sight? | No | **Yes** | **Yes** |
| Penetrates walls | Yes | Poorly | No |
| Security | Low | Medium | Relatively high |
| Licence | Some bands need licence | Mostly licensed | Unlicensed |
| Cost | Low–moderate | High (antennas, towers) | Low |
| Distance | Long | Long | Very short |
| Uses | AM/FM radio, TV, cordless, mobile | Satellite, radar, mobile backhaul, TV links | TV remote, wireless keyboard/mouse, printers |

- **Radio waves:** shortwave (AM), VHF (FM, TV), UHF (TV, mobile).
- **Microwaves:** cheaper than laying cable across rivers/hills; hurt by rain and fog; obstacles block them. **Line-of-sight** → antennas must "see" each other (towers are kept ~50 km apart because of earth curvature).
- **Infrared:** cannot pass walls, so a remote in one room does not disturb another room.

So **"which medium requires line-of-sight?"** → **microwave** (also infrared; satellite uplink).

### LAN data rates and the usual LAN medium
- **Typical LAN data rate** is of the order of **Mbps** (10/100/1000 Mbps); modern LANs reach Gbps. WANs historically run at kbps–Mbps.
- **Usual LAN medium:** **UTP (Cat5e/Cat6) with RJ-45**, max **100 m** per segment, bit rate **100 Mbps (Cat5) to 1 Gbps (Cat5e/6)**, up to 10 Gbps for short Cat6/6a runs. Fibre is used for backbones between buildings.
- **Standard for wired Ethernet LAN: IEEE 802.3.** (802.11 = Wi-Fi, 802.15 = Bluetooth/PAN, 802.16 = WiMAX.)
- **Connector for copper LAN cable: RJ-45** (8 pins, 4 pairs). Telephone uses RJ-11.

### Ethernet naming: `<speed>Base<length or medium>`
Read the name in three parts: **10** = 10 Mbps, **Base** = baseband signalling, last part = max length in hundreds of metres (5 → 500 m, 2 → ~200 m) **or** the medium (T = twisted pair, F = fibre).

| Name | Speed | Medium | Max segment | Note |
|---|---|---|---|---|
| **10Base5** | 10 Mbps | Thick coax (RG-8, 50 Ω) | **500 m** | "Thicknet", bus, vampire taps, Manchester encoding |
| **10Base2** | 10 Mbps | Thin coax (RG-58, 50 Ω) | **185 m** | "Thinnet / Cheapernet", BNC T-connectors |
| **10BaseT** | 10 Mbps | UTP Cat3+ | **100 m** | Star topology to a hub/switch, RJ-45 |
| **10BaseF** | 10 Mbps | Optical fibre | ~2000 m | Immune to EMI |
| 100BaseTX | 100 Mbps | UTP Cat5 | 100 m | Fast Ethernet |
| 100BaseFX | 100 Mbps | Multimode fibre | 2 km | Fast Ethernet over fibre |
| 1000BaseT | 1 Gbps | UTP Cat5e/6 | 100 m | Gigabit, uses all 4 pairs |
| 1000BaseSX / LX | 1 Gbps | MM / SM fibre | 550 m / 5 km | Gigabit fibre |

(100Base/1000Base distances are standard IEEE values — not from GfG.)

**Ethernet** itself = the dominant wired LAN technology (IEEE 802.3), invented by Robert Metcalfe in 1973, works at OSI Layers 1–2, PDU = frame, access method **CSMA/CD**, classic 10 Mbps Ethernet uses **Manchester encoding** (baud rate = 2 × bit rate).

### Straight-through, crossover and rollover cables
An RJ-45 plug has 8 pins wired by **T568A** or **T568B** colour order.

| Pin | T568A | T568B |
|---|---|---|
| 1 | White/Green | White/Orange |
| 2 | Green | Orange |
| 3 | White/Orange | White/Green |
| 4 | Blue | Blue |
| 5 | White/Blue | White/Blue |
| 6 | Orange | Green |
| 7 | White/Brown | White/Brown |
| 8 | Brown | Brown |

The only difference: the **orange and green pairs are swapped**. In 10/100 Mbps Ethernet, pins **1,2 = transmit** and **3,6 = receive**.

| Parameter | Straight-through | Crossover | Rollover (console) |
|---|---|---|---|
| Wiring | Same standard both ends (B–B or A–A) | A on one end, B on the other | Pin 1↔8, 2↔7 … fully reversed |
| Tx/Rx | Stay straight | 1,2 crossed to 3,6 | Not Ethernet |
| Connects | **Different** devices | **Similar** devices | PC COM/serial port ↔ router/switch **console** port |
| Examples | PC–switch, switch–router, PC–hub | PC–PC, switch–switch, hub–hub, router–router, PC–router (direct) | Initial router configuration |
| Availability | Very common | Less common | Comes with Cisco devices (blue cable) |

**Why do we need two kinds?** A PC transmits on pins 1,2 and a switch *receives* on 1,2 — so a straight cable works between them. Two PCs both transmit on 1,2; if joined straight, transmit meets transmit and nothing works. The crossover cable sends one side's transmit pins to the other side's receive pins.

**Note:** modern switches and NICs support **Auto MDI-X**, which detects and fixes the crossing electronically, so either cable works (not from GfG).

### Baseband vs broadband

| Baseband | Broadband |
|---|---|
| One **digital** signal uses the whole bandwidth | Many **analog** (modulated) signals share the cable on different frequency channels |
| No multiplexing (or TDM) | Uses **FDM** |
| Bidirectional on one cable | Usually unidirectional per channel |
| Short distance (repeaters needed) | Longer distance (amplifiers) |
| Example: Ethernet (10Base5, 10BaseT) | Example: cable TV, cable modem, DSL |

**Main benefit of broadband over baseband:** many independent channels (voice, video, data) travel **at the same time** on one cable, and the signal can go further.

### Transmission impairments (problems transmission lines suffer from)
The received signal is never exactly the sent signal. Three causes (GfG):
1. **Attenuation** — loss of signal strength (energy) as it travels, because of the resistance of the medium. Measured in **decibels (dB)**: `Attenuation (dB) = 10 log10 (P1 / P2)` where P1 = sent power, P2 = received power. Fix: **amplifiers** (analog) or **repeaters/regenerators** (digital).
2. **Distortion** — the signal changes **shape** because its different frequency components travel at different speeds (phase shift / delay).
3. **Noise** — unwanted signals added to the data. Types: **thermal** noise (random electron motion), **induced** noise (motors, appliances), **crosstalk** (one wire affects another), **impulse** noise (lightning, power spikes).

**Worked example 1:** power sent = 10 mW, power received = 5 mW. Attenuation = 10 log10(10/5) = 10 × 0.301 = **3 dB** (half the power lost). If an amplifier then boosts it back, gain = −3 dB loss + 3 dB gain = 0 dB net.

**Worked example 2:** a signal passes three sections: −4 dB, +10 dB (amplifier), −3 dB. Net = −4 + 10 − 3 = **+3 dB** → output power is about 2 × input.

Engineers design media around three factors: **bandwidth** (range of frequencies it supports), **transmission impairment** and **interference** (unwanted external signals).

### What happens if a cable is longer than the prescribed length?
- **Attenuation** grows → the signal becomes too weak and the receiver cannot read it.
- **Noise and crosstalk** become relatively larger → more bit errors, CRC errors, retransmissions, slow network.
- In shared (CSMA/CD) Ethernet, the round-trip time exceeds the minimum frame time → **late collisions** go undetected.
- The link may drop to a lower speed or fail completely.
- **Fix:** keep UTP ≤ 100 m, or put a **repeater / switch** in the middle, or use fibre for long runs.

### Other connectors and standards seen in MCQs
- **IEEE 1394 = FireWire** (Apple; also i.LINK by Sony). High-speed serial bus, up to 63 devices, 400 Mbps (FireWire 400) / 800 Mbps (1394b), hot-swappable. Used by **digital camcorders, external hard disks, audio interfaces**.
- RJ-11 = telephone; RJ-45 = Ethernet; BNC = coax; ST/SC/LC = fibre; DB-9 = serial (COM).

### Advantages / disadvantages summary
- **Guided:** + fast, secure, reliable; − cabling cost, no mobility, physical damage.
- **Unguided:** + mobility, easy to cover hard terrain, no cable cost; − less secure, weather and obstacles affect it, spectrum licence.

### Common exam traps & quick MCQ facts
- Path from source to destination = **transmission medium / channel**.
- **BNC** connector → **coaxial** cable. **RJ-45** → twisted pair. ST/SC/LC → fibre.
- Highest speed / highest bandwidth / lowest attenuation / no EMI → **optical fibre**.
- Broadband LAN medium (classic MCQ) → **coaxial cable**.
- Line-of-sight needed → **microwave** (and infrared).
- PC ↔ switch → **straight-through**. Switch ↔ switch (Layer 2) → **crossover**. PC COM ↔ router console → **rollover**.
- Single node to switch wiring standard → **T568B straight-through** (T568A–T568A also works).
- Ethernet = **IEEE 802.3**; Wi-Fi = 802.11; FireWire = **IEEE 1394**.
- 10Base5 = 500 m thick coax; 10Base2 = 185 m thin coax; 10BaseT = 100 m UTP; 10BaseF = fibre.
- Twisting cancels **EMI and crosstalk**.
- Typical LAN rate → **Mbps** order.
- Fibre works by **total internal reflection**; core index > cladding index.
- Single-mode = long distance, laser; multimode = short, LED.
- Three impairments: **attenuation, distortion, noise**.
- Infrared cannot pass walls; radio waves are omnidirectional.

### How to answer the previous questions
- **"A path for carrying signals between source and destination"** → transmission medium (channel).
- **"Medium used for broadband local networks"** → coaxial cable.
- **"Which transfers data at the highest speed" / "which has higher bandwidth"** → optical fibre.
- **"Typical data rate in LAN"** → order of Mbps (10/100/1000 Mbps).
- **Written: "Which medium is used in LAN, maximum length and bit rate"** → UTP Cat5e/6 with RJ-45, 100 m, 100 Mbps–1 Gbps (fibre for backbone); add TCP/IP data names: Application = data/message, Transport = segment (TCP)/datagram (UDP), Internet = packet, Link = frame/bits.
- **"BNC connector is used for ___ cable"** → coaxial.
- **"Cable to connect multiple layer 2 switches"** → crossover.
- **"Devices using IEEE 1394"** → FireWire devices — digital camcorders, external drives.
- **"Requires line-of-sight"** → microwave.
- **"Cable from host COM port to router/switch"** → rollover (console) cable.
- **"Wiring standard to connect a single node to a switch"** → straight-through (T568B on both ends).
- **Written: "Straight-through vs crossover / why use them with example"** → the comparison table + Tx/Rx explanation + examples (PC–switch, PC–PC).
- **"IEEE ___ standard for Ethernet LAN"** → 802.3. **"Connector name of copper LAN cable"** → RJ-45.
- **Written: "Types of transmission media with advantages and disadvantages" / "advantages of fibre, twisted pair, coax"** → guided/unguided tree + each cable's pros/cons + wireless table.
- **Written: "Guided vs unguided; STP vs UTP; why UTP over STP"** → guided vs unguided summary, UTP vs STP table, "why UTP" paragraph.
- **Written: "Benefit of broadband over baseband; what is attenuation; tabular difference of TP, coax, fibre"** → baseband vs broadband table, attenuation with dB formula, three-cable comparison table.
- **Written: "Cable longer than prescribed length"** → attenuation, errors, late collisions, fix with repeater/switch/fibre.
- **Written: "Explain 10Base5, 10Base2, 10BaseT, 10BaseF, Ethernet"** → naming rule + Ethernet table + Ethernet definition.
- **Written: "Problems transmission lines suffer from"** → attenuation, distortion, noise (explain one in detail with dB example).

*Source (GfG): types-transmission-media, twisted-pair-cable, difference-between-twisted-pair-cable-co-axial-cable-and-optical-fiber-cable, types-of-ethernet-cable, difference-between-straight-through-cable-and-crossover-cable, rj45-color-code, what-is-ethernet, firewire — https://www.geeksforgeeks.org/computer-networks/types-transmission-media/ , https://www.geeksforgeeks.org/computer-networks/types-of-ethernet-cable/ , https://www.geeksforgeeks.org/computer-networks/difference-between-straight-through-cable-and-crossover-cable/ , https://www.geeksforgeeks.org/computer-networks/rj45-color-code/ , https://www.geeksforgeeks.org/computer-networks/what-is-ethernet/ , https://www.geeksforgeeks.org/computer-networks/firewire/*

**Previous MCQ questions:**
- **A path for carrying signals between a source and a destination is known as-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)], [Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*
- **Which of the following medium is used for broadband local networks?** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)]*
- **Which one transfers data at the highest speed?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*
- **Which of the following medium is used for broadband local networks?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **Typical data transfer rates in LAN are of the order of-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*
- **(b) Which transmission medium is usually used in a LAN? What is its maximum length and bit rate? Write the name of data at different layers of the TCP/IP model.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 236]]*
- **The BNC connector is a miniature quick connect/disconnect connector that is used for ________ cable.** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*
- **Which of the following cables is used to connect multiple layer 2 switches?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*
- **Which of the following devices uses the IEEE 1394 standard?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*
- **Which of the following communication medium requires ‘line-of-sight’?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*
- **Which one of the following have higher bandwidth?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*
- **Which type of cable is used to connect the COM port of a host to the COM port of a router or switch?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*
- **Which type of cable is used to connect the COM port of a host to the COM port of a router or switch?** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*
- **Which of the following wiring standards would most likely be used to connect a single network node to a switch?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*

**Previous Written questions:**
- **Straight through connection vs Crossover connection.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1448 (ET: N/A)]*
- **Which transmission medium is used in LAN? Write their maximum length and capacity (bps).** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1452 (ET: N/A)]*
- **IEEE __________ Standard used Ethernet LAN?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **What is the connector name copper cable in LAN?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*
- **What are the different types of transmission media used for data communication? Explain their advantages and disadvantages.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 326 (ET: BIBM)]*
- **Difference between Guided and Unguided media. Difference between STP and UTP. Why using benefit UTP instead of STP?** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 523 (ET: MIST)]*
- **What is the main benefit of broadband transmission system compared to baseband? What is the attenuation of transmission media? Distinguish between twisted pair, co-axial cable and fiber optics in tabular form.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 530 (ET: MIST)]*
- **Why we used straight-through and cross cable with example?** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 595 (ET: N/A)]*
- **(খ) Fiber optic cable, Twisted pair cable এবং Co-axial cable এর সুবিধাগুলো বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 629 (ET: N/A)]*
- **What happens when you use cables longer than the prescribed length in a network?** *[BOF Assistant Programmer 2022 compact it 732 (ET: MIST)]*
- **(ii) ব্যাখ্যা করুন: (a) 10Base5 (b) 10BaseF** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 789 (ET: N/A)]*
- **Explain 10baseT.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 839 (ET: N/A)]*
- **Which media transfer data with higher bandwidth? Advantages of this media.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 843 (ET: N/A)]*
- **(a) What are the problems that transmission lines suffer from? Briefly describe any one of them.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1026-1027 (ET: N/A)]*
- **Explain 10Base2, 10Base5, 10BaseT and Ethernet.** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1276-1277 (ET: N/A)]*

## Networking Basics, Internet & Protocols (11, 16)

### What is a computer network?
A computer network is a **collection of interconnected devices that communicate to exchange data and resources**. It gives us services like email, file sharing, databases, websites, video conferencing and Internet access. Devices follow agreed rules (protocols) so that information travels accurately, quickly and securely.

**Simple definition for a written answer:** "A computer network is a set of two or more computers (nodes) connected by a transmission medium (link) and following common rules (protocols) so that they can share data and resources."

**Analogy:** a postal system. Houses are nodes, roads are links, the address format and delivery rules are protocols, post offices are routers.

### Core components
- **Nodes:** the devices on the network (computers, servers, phones, printers, routers). Each node has a unique **IP address**.
- **Links:** the connections between nodes. Wired (Ethernet, fibre) or wireless (Wi-Fi, radio).
- **Protocols:** the standard rules of communication. They define how packets are formatted, sent, received and acknowledged.
- **Network devices:** routers and switches control the flow of information.
- **Transmission media:** carry the data (cable, fibre, air).

### What is a protocol? (the most asked one-liner)
A **protocol** is "a set of rules and standards that define how devices on a network communicate with each other". So *"Set of rules is called ___"* and *"Rules used to establish and maintain communication are called ___"* → **protocol**.

A protocol has three key elements (classic textbook answer, not from GfG):
1. **Syntax** – the format/structure of the data (which bits mean what).
2. **Semantics** – the meaning of each section (what action to take).
3. **Timing** – when data is sent and how fast.

Examples: IP, TCP, UDP, HTTP, FTP, SMTP, DNS, DHCP.

**Interface protocol (not from GfG):** a protocol that defines how two **adjacent layers or two devices/components connect and exchange data at their boundary (interface)** — e.g. the rules between a computer and a modem (RS-232), between a host and a disk (SATA, SCSI, USB), or the service interface between OSI layer N and N+1. A peer protocol talks to the *same layer on another machine*; an interface protocol talks *across a boundary on the same machine or between attached devices*.

### How a network works (step by step, GfG)
1. Nodes (computers, servers, routers, switches) send or receive data.
2. They are connected by wires/fibre or by wireless (Wi-Fi, radio).
3. Data is broken into small **packets**.
4. **Protocols** define how packets are formatted, sent, received and acknowledged.
5. Every device has a unique **IP address**, so packets can be routed correctly.
6. **Switches and routers** forward packets along the best path.
7. **Firewalls** watch the traffic and allow or deny it by security rules.

![Chart titled Basic of Computer Networks with four building blocks around it: Node, Transmission Media, Networking Devices and Service Provider Networks](images/network-basics.webp)

*Every network, from two laptops in a room to the whole Internet, is built from these four things. A **node** is any device that sends or receives (computer, phone, server). **Transmission media** is what carries the signal (copper, fibre, air). **Networking devices** are the boxes in between (switch, router, hub). **Service provider networks** are the carriers you lease capacity from when the distance is too great to cover yourself. So "Computer A talks to Computer B through a switch" is simply **node -> device -> media -> device -> node**. (Diagram: GeeksforGeeks, "Basics of Computer Networking".)*
Two nodes talk through links and network devices, and both follow the same protocol so they understand each other.

### Network architectures
- **Client-server:** servers control resources and clients ask for them. Central control and easy backup, but the server is a single point of failure.
- **Peer-to-peer (P2P):** no central control; each device is both client and server (a **peer**). Cheap and simple, but hard to secure and manage.

### Key devices (GfG table)

| Device | Function |
|---|---|
| Router | Connects multiple networks; directs data between them (uses IP) |
| Switch | Connects devices inside a network; sends data only to the intended device |
| Hub | Broadcasts data to all connected devices |
| Bridge | Connects network segments; filters traffic by MAC |
| Gateway | Connects networks that use **different protocols** (translator) |
| Access point | Provides wireless connectivity |
| Modem | Converts digital ↔ analog signals for transmission (modulator-demodulator) |
| Firewall | Monitors and controls traffic; blocks unauthorized access |

See the Devices topic for detail.

### Goals / advantages of networking (merits)
- **Resource sharing** — hardware (printer), software and data shared by many users.
- **Internet and cloud access.**
- **Cost efficiency** through shared infrastructure.
- **Reliability** — backup paths and fault tolerance.
- **Scalability** — easy to add devices.
- **Security and control** — login, access limits, monitoring.
- **Communication** — email, chat, video calls.

### Demerits (disadvantages)
- **Security risks** — hacking, viruses spread quickly over the network.
- **Setup and maintenance cost** — cables, devices, skilled administrators.
- **Single point of failure** — if the server or core switch fails, many users stop.
- **Dependence** — work stops when the network is down.
- **Privacy** — data can be intercepted if not encrypted.

### Basic terms (GfG + exam lists)

| Term | Meaning |
|---|---|
| Node | Any device connected to a network (PC, printer, router) |
| Host | A computer that provides or uses services on a network |
| Client / Server / Peer | Requests info / provides info / does both |
| Link | Physical or wireless connection between two nodes |
| Protocol | Set of rules for communication |
| Gateway | Device/node that joins two networks using different protocols; the "door" from a LAN to the Internet (default gateway) |
| Router | Layer-3 device that forwards packets between networks by IP address |
| Backbone | The high-speed main link/network that joins smaller networks (e.g. fibre between buildings, Internet backbone) |
| Bandwidth | Capacity of a link — maximum data per second (bps) |
| Latency | Time delay for data to go from source to destination (ms) |
| IP address | Unique numeric (logical) ID of a device, e.g. 192.154.3.29 (32-bit in IPv4) |
| MAC address | 48-bit physical (hardware) address burnt into the NIC, e.g. 00:1A:2B:3C:4D:5E |
| DNS | Translates domain names into IP addresses |
| DHCP | Automatically gives IP address and settings |
| Domain | A named area of the Internet (`example.com`) — or a group of computers managed together under one administration |
| ISP | Internet Service Provider — company that gives Internet access (e.g. BTCL, Link3) |
| Web server | Computer/software that stores websites and sends pages to browsers over HTTP |
| Search engine | Web service that crawls and indexes pages and returns results for keywords (Google, Bing) |
| URL | Uniform Resource Locator — full address of a web resource: `https://www.example.com/page.html` (protocol + domain + path) |
| WWW | World Wide Web — collection of linked web pages accessed through URLs using HTTP |
| HTTP | HyperText Transfer Protocol — rules to transfer web pages between browser and server (port 80) |
| Unicast / Broadcast / Multicast | One-to-one / one-to-all / one-to-a-chosen-group |
| Internetworking | Joining many networks; the Internet is the biggest internetwork |

**Broadcast vs multicast (BPDB short question):** broadcast goes to **every** host in the network (e.g. 192.168.1.255, ARP request) and every host must process it; multicast goes only to hosts that **joined a group** (224.0.0.0–239.255.255.255, e.g. video streaming, OSPF hellos), saving bandwidth.

### Network types (GfG list)
LAN (small area), MAN (city), WAN (country/world), **SAN** (Storage Area Network — high-speed access to storage), **VPN** (secure tunnel over a public network). Full detail in the Network Types topic.

### The Internet and WWW
- **Internet** = global system of interconnected networks that uses TCP/IP. It is the **infrastructure** (hardware + protocols).
- **WWW** = collection of web pages and documents linked by hypertext and accessed through URLs and HTTP. It is a **service** that runs on the Internet.

| Aspect | WWW | Internet |
|---|---|---|
| What | Collection of web pages | Global network of computers |
| Nature | Service / software | Infrastructure / hardware |
| Relation | Subset | Superset |
| Protocol | HTTP/HTTPS | IP (TCP/IP suite) |
| Inventor | Tim Berners-Lee, 1989 (CERN) | Vint Cerf & Bob Kahn (TCP/IP) |
| Analogy | A book | The library |

**How the Internet works (GfG):** client sends a request in the browser → DNS converts the domain name to an IP address → the request is routed through ISPs and routers to the server → the server processes it and returns the web page. Physical infrastructure: optical fibre, copper wire, LAN/WAN/MAN, mobile 2G–5G, Wi-Fi. **ICANN** manages IP addresses and DNS worldwide.

### Brief history of the Internet (GfG timeline)

| Year | Event |
|---|---|
| 1957 | USSR launches Sputnik → USA creates **ARPA** (Advanced Research Projects Agency) |
| 1962 | J.C.R. Licklider proposes the "Intergalactic Computer Network" |
| 1969 | **ARPANET** launched — world's **first packet-switching network** (first message "LO", UCLA → Stanford Research Institute) |
| 1971 | Ray Tomlinson sends the first **email**, introduces "@" |
| 1973–74 | Vint Cerf & Bob Kahn design **TCP/IP**; word "Internet" first used |
| 1 Jan 1983 | ARPANET switches fully to **TCP/IP** — "birth of the modern Internet"; DNS invented (Paul Mockapetris) |
| 1985 | First domain registered: symbolics.com |
| 1989–91 | Tim Berners-Lee invents the **World Wide Web** at CERN; public in 1991 |
| 1990 | ARPANET decommissioned |
| 1993 | **Mosaic**, first popular graphical browser |
| 1998 | Google launched |
| 2007 | iPhone — mobile Internet era |

- **ARPANET** = **Advanced Research Projects Agency Network**, funded by the US Department of Defense. It is the answer to **"which was the first network?"**
- **Fathers of the Internet:** Vint Cerf and Bob Kahn.
- In Bangladesh, the Internet came through VSAT (online) in **1996** (not from GfG).

### How to access / connect to the Internet
A computer needs (1) an **ISP** account, (2) a connection medium and a device (modem/router/NIC), (3) TCP/IP settings (often from DHCP) and (4) software such as a browser. Common connection types (not from GfG):

| Method | How | Typical speed |
|---|---|---|
| Dial-up | Analog **modem** over a telephone line | up to 56 kbps |
| DSL / ADSL | Telephone copper line, digital, always on | Mbps |
| Cable broadband | Coaxial cable TV network + cable modem | Mbps–Gbps |
| Fibre (FTTH / GPON) | Optical fibre to the home + ONU | 100 Mbps–Gbps |
| Mobile (3G/4G/5G) | Cellular network, SIM | Mbps–Gbps |
| Wi-Fi hotspot | Wireless LAN connected to a broadband line | Mbps |
| Satellite / VSAT | Dish to a satellite | Mbps, high delay |
| Leased line | Dedicated line from ISP to an office | Guaranteed Mbps |

So a computer can be connected to the Internet **through a modem and a telephone line, a LAN connected to an ISP, a wireless network, a mobile network etc.**

### Global village and the Internet
**Global village** = the idea that the world has become like one village because communication is instant everywhere. The **Internet / ICT (Information and Communication Technology)** is its backbone: a message reaches the USA as fast as it reaches the neighbour's house. So for "*time to communicate between Bangladesh and USA is the same as between two adjacent houses*" → this is true for **Internet/e-mail communication (global village concept)**, and "*backbone of the global village*" → **Internet (ICT)**.

### Factors that affect network performance
Bandwidth, latency, traffic load (congestion), number of hops, hardware quality, transmission errors and retransmissions, protocol overhead, distance and medium.

### Common full forms
| Short | Full form |
|---|---|
| ARPANET | Advanced Research Projects Agency Network |
| DHCP | Dynamic Host Configuration Protocol |
| ARP | Address Resolution Protocol |
| DNS | Domain Name System |
| NAT | Network Address Translation |
| MAC | Media Access Control |
| TCP/IP | Transmission Control Protocol / Internet Protocol |
| HTTP / HTTPS | HyperText Transfer Protocol / … Secure |
| SSL | Secure Sockets Layer |
| NIC | Network Interface Card |
| ISP | Internet Service Provider |
| URL | Uniform Resource Locator |
| WWW | World Wide Web |
| ICANN | Internet Corporation for Assigned Names and Numbers |
| bps | bits per second |

### Related models
The **OSI model** has 7 layers; the **TCP/IP model** has 4 layers. Other advanced topics: network security, QoS, wireless standards.

### Common exam traps & quick MCQ facts
- Set of rules for communication = **protocol** (not "standard", not "program").
- First network / first packet-switched network = **ARPANET (1969)**.
- ARPANET = **Advanced Research Projects Agency Network** (US DoD).
- TCP/IP adopted on **1 January 1983**.
- First email: **Ray Tomlinson, 1971**. WWW: **Tim Berners-Lee, 1989**. First graphical browser popular: **Mosaic**.
- Internet ≠ WWW. WWW is a service running on the Internet.
- Gateway joins networks with **different protocols**; router joins networks with the same (IP) protocol.
- Backbone = high-capacity main path linking smaller networks.
- Bandwidth = capacity (bps); latency = delay (ms) — they are different.
- MAC = 48-bit physical; IPv4 = 32-bit logical.
- Multicast = to a group; broadcast = to all.
- A host that both requests and gives service = **peer**.
- Modem converts digital ↔ analog; it is needed for dial-up Internet.
- ICANN manages IP addresses and DNS globally.

### How to answer the previous questions
- **"Set of rules is called" / "Rules used to establish and maintain communication"** → protocol.
- **"ARPANET stands for"** → Advanced Research Projects Agency Network.
- **"A computer can be connected to the Internet by…"** → through an ISP using a modem (telephone line), LAN/broadband, wireless or mobile network — see the connection table.
- **"Which was the first network?"** → ARPANET.
- **"Time to communicate Bangladesh–USA equals two adjacent houses — in which case?" / "Backbone of global village"** → Internet/ICT (global village concept).
- **"Which does not require a computer for transmission?"** → pick the non-computer service among the options (e.g. telephone/fax/telegram) — every Internet service (email, WWW, FTP) needs a computer/device.
- **"Full form DHCP, ARP, NAT, MAC, TCP/IP, HTTPS"** → full forms table.
- **Written short notes: Network, Protocol, Link, Gateway, Node, Backbone, Router** → terms table + protocol section.
- **Written: "Define bandwidth, latency, MAC address, IP address"** → terms table (add units and examples).
- **Written: "Web server, ISP, Router, Search engine"** → terms table.
- **Written: "What is interface protocol?"** → interface protocol paragraph.
- **Written: "সংজ্ঞা: WWW, URL, HTTP, IP Address, Router"** → terms table + Internet vs WWW.
- **Written: "What is a computer network / how do networks work"** → definition + 7-step "how it works" + diagram.
- **Written short: "connectionless vs connection-oriented protocols"** → UDP (connectionless), TCP (connection-oriented); **"why UTP is twisted"** → to cancel EMI and crosstalk; **"why subnet mask"** → to separate network and host parts and divide a network into subnets; **"multicast vs broadcast"** → paragraph above.
- **Written: "Brief history of the Internet, how to access it"** → history table + connection methods.
- **Written: "Define network; merits and demerits"** → definition + advantages + demerits lists.
- **Written: "Domains, Bandwidth, Broadcast, Multicast"** → terms table.

*Source (GfG): basics-computer-networking, introduction-to-basic-networking-terminology, history-of-internet, what-is-internet-definition-uses-working-advantages-and-disadvantages — https://www.geeksforgeeks.org/computer-networks/basics-computer-networking/ , https://www.geeksforgeeks.org/computer-networks/introduction-to-basic-networking-terminology/ , https://www.geeksforgeeks.org/websites-apps/history-of-internet/ , https://www.geeksforgeeks.org/what-is-internet-definition-uses-working-advantages-and-disadvantages/*

**Previous MCQ questions:**
- **Set of rules is called _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*
- **ARPANET stands for-** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*
- **কম্পিউটারকে নিম্নলিখিতভাবে Internet এর সাথে সংযুক্ত করা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*
- **কোনটি প্রথম Network?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*
- **“The time to communicate between Bangladesh and USA is the same as that to communicate between two adjacent houses is Bangladesh”- In which case is the above true?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*
- **Which one acts as the backbone of global village?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*
- **“The time to communicate between Bangladesh and USA is the same as that to communicate between two adjacent houses in Bangladesh,”- In which case is the above true?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*
- **Rules used to establish & maintain communication is called ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*
- **Which of the following does not require a computer for transmission?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*
- **Short Questions: 5\*2=10** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 240]]*
- **a) Write full form: DHCP and ARP** *[Financial Reporting Council Bangladesh Post: Junior IT Manager; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 402]]*

**Previous Written questions:**
- **Give answer of the following question:** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1161 (ET: BUET)]*
- **Write short note: Network, Protocol, link, gateway, Node.** *[BREB Assistant Programmer 18.02.2023 compact it 470 (ET: N/A)]*
- **(b) Define following terms: (i) Bandwidth (ii) Latency (iii) MAC Address (iv) IP address** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 491 (ET: N/A)]*
- **Write short note: (i) web server (ii) ISP (iii) Router (iv) Search Engine** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 680 (ET: N/A)]*
- **What is Interface protocol?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*
- **(ক) সংজ্ঞা লিখুন: WWW, URL, HTTP, IP Address, Router.** *[Software Assistant Programmer 13.10.2022 compact it 708 (ET: N/A)]*
- **What is computer network?** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*
- **How to works networks?** *[IDRA Assistant Network Administrator 2022 compact it 727 (ET: N/A)]*
- **Short Question: a) What are the protocol for connectionless and connection oriented? b) Why UTP cable are twisted? c) What are the main requirement of optical fiber splicing? d) Why use subnet mask? e) What the major difference between multicast and broadcast?** *[BPDB Assistant Engineer (CSE) 2021 compact it 816 (ET: BUET)]*
- **Name of the Following figure:** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 880 (ET: BUET)]*
- **(a) Write a brief history of the internet. How to access to the internet?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1028-1029 (ET: N/A)]*
- **(b) Define computer network. Sate some merits and demerits of a computer network.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1029 (ET: N/A)]*
- **Write short note: Node, Backbone, Router and Gateway.** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1049 (ET: BUET)]*
- **Explain the terms Domains, Bandwidth, Broadcast and Multicast.** *[Multiple Ministry Assistant Programmer 2017 compact it 1232 (ET: N/A)]*
- **a) Briefly discuss what a computer network means.** *[Ministry of Finance Programmer 2013 compact it 1272 (ET: N/A)]*
- **Write the full form of the protocols: NAT, DHCP, MAC, TCP-IP, HTTPS** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 379]]*

## Email Protocols (SMTP, POP3, IMAP) (16, 11)

### What is email delivery?
An email travels from the sender's computer to the receiver's mailbox. Different protocols do the *sending* and the *receiving*:
- **Sending (push):** SMTP.
- **Receiving / reading (pull):** POP3 or IMAP (or HTTP when you use webmail like Gmail in a browser).

**Analogy:** SMTP is the postman who carries the letter to the receiver's post office. POP3/IMAP is you going to the post office to collect it — POP3 takes the letter home, IMAP lets you read it at the post office from any branch.

All email protocols are **application-layer** protocols that run on top of **TCP** (reliable, connection-oriented).

### Email address format
An email address is `username@domain`, e.g. `abc@xxx.bd`.
- `abc` = user name (mailbox).
- `@` = separator (introduced by Ray Tomlinson, 1971) — it **must** be present, and exactly once.
- `xxx.bd` = the **domain name** of the mail server (host computer's name). `xxx` is the organization/domain name, `.bd` is the country-code top-level domain (Bangladesh).
- Valid: `compact@webmail.com`. Invalid: `compact@webmail@com` (two @), `compact.webmail.com` (no @).

### Components of the email system (GfG)
- **MUA (Mail User Agent):** the client program to write and read mail (Outlook, Thunderbird, Gmail app).
- **MSA (Mail Submission Agent):** accepts mail from the MUA and hands it to an MTA.
- **MTA (Mail Transfer Agent):** software that moves mail from one system to another using SMTP (e.g. Postfix, Sendmail, Exchange).
- **MDA (Mail Delivery Agent):** puts the mail into the user's mailbox on the local server.
- **MAA (Message Access Agent):** POP3 and IMAP are MAAs — they let the receiver pull mail from the mailbox.
- **Mail queue:** temporary storage for outgoing mail waiting to be sent.

### SMTP – Simple Mail Transfer Protocol
An **application-layer** protocol used to **send** email from client to server and **between servers**. It uses a **TCP** connection and is a **push** protocol.
- **Ports (GfG):**

| Port | Purpose |
|---|---|
| 25 | Server-to-server relay (classic SMTP); often blocked by ISPs for outgoing mail |
| **587** | Secure submission with TLS (client → server) — recommended |
| 465 | Old SMTPS (SMTP over SSL) — deprecated |
| 2525 | Unofficial alternative when 25 is blocked |

- **Types of delivery:** **end-to-end** (sender SMTP talks directly to the receiver's server, usually between organizations) and **store-and-forward** (mail passes through several intermediate MTAs/relays).
- **SMTP envelope:** sender address, recipient addresses and routing info used by servers — separate from the header/body and not shown to the reader (like the address on a paper envelope).

#### How SMTP works (step by step)
1. User writes mail in the **MUA** (Outlook/Gmail).
2. The MUA hands it to the **MSA/MTA** of the sender (mail queue).
3. The sender's MTA (SMTP client) opens a **TCP connection on port 25** to the receiver's MTA (SMTP server).
4. They exchange SMTP **commands and data**.
5. Mail may pass through **relays**; **gateways** convert between SMTP and non-SMTP systems.
6. The receiver's MTA (via MDA) stores the mail in the user's **mailbox**.
7. The receiver's MUA downloads/reads it with **POP3 or IMAP**.

**Flow:** User → MUA → MSA → sender MTA → relays → receiver MTA → MDA → mailbox → receiver MUA → user.

#### SMTP commands (GfG)

| Command | Meaning | Use |
|---|---|---|
| `HELO` | Identify the sender host (`EHLO` in Extended SMTP) | Mandatory |
| `MAIL FROM:` | Sender address | Mandatory |
| `RCPT TO:` | Recipient address (repeat for many) | Mandatory |
| `DATA` | Start of the message body (ends with a line containing only `.`) | Mandatory |
| `QUIT` | Close the TCP connection | Mandatory |
| `RSET` | Abort the current transaction, keep connection | Recommended |
| `VRFY` | Verify a user name | Recommended |
| `NOOP` | No operation (keep-alive) | Recommended |
| `EXPN` | Expand a mailing list | Seldom |
| `TURN` | Swap sender/receiver roles | Seldom |

#### Sample SMTP session (S = server, C = client)
```
S: 220 mail.xxx.bd ESMTP ready
C: HELO client.example.com
S: 250 Hello client.example.com
C: MAIL FROM:<sinthia@example.com>
S: 250 OK
C: RCPT TO:<afsana@xxx.bd>
S: 250 OK
C: DATA
S: 354 Start mail input; end with <CRLF>.<CRLF>
C: Subject: Hello
C:
C: Hi Afsana, how are you?
C: .
S: 250 OK, message queued
C: QUIT
S: 221 Bye
```
Line by line: the server greets with code 220; `HELO` identifies the client; `MAIL FROM` and `RCPT TO` build the envelope; `DATA` → server answers 354; the body ends with a single dot; `250` means accepted; `QUIT` → `221` closes the connection. Reply codes: 2xx = success, 3xx = send more, 4xx = temporary error, 5xx = permanent error (not from GfG).

#### SMTP vs Extended SMTP (ESMTP)

| Feature | SMTP | ESMTP |
|---|---|---|
| Authentication | No — made spam easy | Sender authentication (SMTP AUTH) |
| Multimedia | Needs MIME | Direct multimedia support |
| Greeting | `HELO` | `EHLO` |
| Size | Cannot reduce message size | Size declaration/reduction |

- **Advantages:** reliable and prompt delivery, bulk mail to many recipients, low cost and wide coverage, mail tracking, organizations can run their own servers.
- **Disadvantages:** ports often blocked by firewalls, security weaknesses (no encryption/authentication in plain SMTP), very simple protocol, **7-bit ASCII only** (needs MIME), long messages may be rejected, many hops can delay or fail delivery, spam.
- SMTP only *pushes* mail out. It does not keep a user's mailbox.

### POP3 – Post Office Protocol version 3
A **pull** protocol (MAA) used to **retrieve** mail onto **one device**. The client connects, downloads all messages, and by default **deletes them from the server** ("delete mode"; "keep mode" leaves a copy).
- Port **110** (plain), **995** (POP3 over SSL/TLS).
- Commands: `USER`, `PASS`, `STAT` (count/size), `LIST`, `RETR n` (retrieve), `DELE n` (delete), `RSET`, `QUIT`.
- **Advantages:** read mail offline, little server storage, simple setup, supported by almost all clients, fast access to downloaded mail.
- **Disadvantages:** no real-time sync, mail stays on one device, cannot organise or search on the server, risk from malicious attachments stored locally, local folders can be corrupted.

### IMAP – Internet Message Access Protocol
A **pull** protocol (MAA) that lets you **access and manage mail on the server**. Current version **IMAP4**, created by **Mark Crispin in 1986**. Mail **stays on the server**; folders and read/unread status **sync across all devices** (bidirectional).
- Port **143** (plain), **993** (IMAP over SSL/TLS).
- Commands: `LOGIN`, `SELECT`, `EXAMINE`, `CREATE`, `DELETE`, `RENAME`, `FETCH`, `SEARCH`, `LOGOUT`.
- You can see headers first and download a message only when needed, search on the server, create/rename folders.
- **Advantages:** sync between all sessions, access from anywhere, easy to change device, no local storage needed.
- **Disadvantages:** needs Internet to read mail, slower than POP3, uses more server storage, harder to maintain.

### SMTP vs POP3 vs IMAP (GfG)

| Point | SMTP | POP3 | IMAP |
|---|---|---|---|
| Full name | Simple Mail Transfer Protocol | Post Office Protocol v3 | Internet Message Access Protocol |
| Purpose | **Send** mail | **Download** mail | **Access/manage** mail on server |
| Type | Push | Pull | Pull |
| Works between | Sender → server, server → server | Receiver ↔ server | Receiver ↔ server |
| Port (plain / secure) | 25 (587, 465) | 110 / 995 | 143 / 993 |
| Storage | No storage, transfer only | Downloads all mail, usually deletes from server | Keeps mail on server |
| State | Stateless | Stateful | Stateful |
| Multi-device sync | – | No (unidirectional) | Yes (bidirectional) |
| Search before download | – | No | Yes |
| Speed | – | Faster | Slower |
| Transport | TCP | TCP | TCP |

**Easy memory:** SMTP = **S**end. POP3 / IMAP = **P**ick up.

### POP3 vs IMAP — when to choose
- **POP3:** one computer, slow/expensive Internet, want offline archive, small server quota.
- **IMAP:** phone + laptop + office PC, need the same folders everywhere, want server-side search.

### TO, CC and BCC
- **TO** = main receiver(s) — the mail is directly for them.
- **CC (Carbon Copy)** = extra receivers who should be informed; **everyone can see** CC addresses.
- **BCC (Blind Carbon Copy)** = hidden receivers; **others cannot see** BCC names. Used for mass mail to protect privacy, or to quietly keep someone informed.

### MIME – Multipurpose Internet Mail Extensions
SMTP carries only plain **7-bit ASCII** text. **MIME** is a standard that extends email so it can carry images, audio, video, documents and non-English text (UTF-8). It encodes binary data into 7-bit ASCII, sends it through SMTP, and the receiver decodes it.

**MIME headers (GfG):**

| Header | Purpose |
|---|---|
| MIME-Version | Version, normally 1.0 |
| Content-Type | Type/subtype: `text/plain`, `text/html`, `image/jpeg`, `audio/mpeg`, `multipart/mixed` |
| Content-Transfer-Encoding | `base64`, `quoted-printable`, 7bit, 8bit, binary |
| Content-Disposition | `inline` or `attachment` |
| Content-ID | Unique ID of an embedded object |
| Content-Description | Short description of the part |

**Multipart subtypes (not from GfG — classic Forouzan table):**

| Subtype | Meaning |
|---|---|
| `multipart/mixed` | Several parts that must be shown **in a given order** |
| `multipart/parallel` | Several parts whose **order is not important** |
| `multipart/alternative` | The **same message in different formats** (plain text + HTML) |
| `multipart/digest` | Each part is itself an email message (like `mixed`, default type message/rfc822) |

So: *"email with a text greeting, a picture of a cake and a song, order not important — Content-Type?"* → **multipart/parallel**. Parts are separated by **boundary** strings.

- **MIME advantages:** many data types, multilingual text, HTML formatting, attachments. **Disadvantages:** larger mail size (base64 adds ~33%), complex, old systems may misread it.
- **S/MIME** adds encryption and digital signatures to MIME mail.

### Webmail and the A1/A2/A3 question
Classic question (GATE style): A1 = send an email from a mail client to a mail server; A2 = download an email from the mailbox server to a mail client; A3 = check email in a web browser. Protocols → **A1: SMTP, A2: POP (or IMAP), A3: HTTP**. In webmail (Gmail in a browser) the browser talks to the mail server by **HTTP/HTTPS**; the mail servers still talk to each other by SMTP.

### Layered view — "Sinthia sends an email to Afsana"
| Layer | What happens |
|---|---|
| Application | Sinthia's MUA uses **SMTP** (to her server); Afsana later uses **POP3/IMAP** (or HTTP for webmail). DNS (MX record) finds Afsana's mail server. |
| Transport | **TCP** — reliable, connection-oriented; 3-way handshake; destination port 25/587 (SMTP), 110/995 (POP3), 143/993 (IMAP); source port random (ephemeral). Data is cut into **segments**. |
| Internet | IP adds source/destination IP → **packet** |
| Network access | Ethernet/Wi-Fi adds MAC addresses → **frame** → bits |
So email is an **application-layer** service that relies on TCP at the transport layer.

### SMTP vs SNMP (exam pair — the names look alike)

| Point | SMTP | SNMP |
|---|---|---|
| Full form | Simple **Mail** Transfer Protocol | Simple **Network Management** Protocol |
| Job | Send/relay email | Monitor and manage routers, switches, servers |
| Transport | TCP | UDP |
| Port | 25 (587) | 161 (agent), 162 (traps) |
| Parts | MUA, MTA, MDA | Manager, agent, MIB |

**HTTP vs HTTPS (same question):** HTTP = plain text, port 80, no encryption; HTTPS = HTTP over SSL/TLS, port 443, encrypted and authenticated with a certificate.

### Other related terms
- **POP server** = a mail server that runs the POP3 service so clients can download mail (port 110).
- **ICMP** = Internet Control Message Protocol (error/diagnostic messages, used by `ping`) — see the ARP/ICMP topic.
- **MX record** in DNS tells which server accepts mail for a domain.

![The basic SMTP model: a sender at a terminal passes mail to a User Agent, which places it in a queue of mail to be sent, which is picked up by the client Message Transfer Agent; that MTA opens a TCP connection on TCP Port 25 to the server Message Transfer Agent, carrying SMTP commands, replies and mail; the server MTA deposits the mail in user mailboxes, from which the receiver's User Agent fetches it for the user at a terminal](images/smtp-model.webp)

*Follow the mail left to right along the top, then right to left along the bottom. The **User Agent (MUA)** is your mail program; the **Message Transfer Agent (MTA)** is the mail server. **SMTP is a push protocol** and does the whole upper path, using **TCP port 25** between servers (modern clients submit on **587**, or **465** with implicit TLS). But notice the bottom row: once mail lands in the **user mailbox**, SMTP's job is over — the recipient **pulls** it down with **POP3 (port 110)** or **IMAP (port 143)**. That push/pull split is the single most tested fact about email protocols: **POP3 usually downloads and deletes, while IMAP keeps mail on the server and syncs across devices**. (Diagram: GeeksforGeeks, "Simple Mail Transfer Protocol (SMTP)".)*
The sender pushes mail out with SMTP. The receiver pulls mail in with POP3 or IMAP.

### Common exam traps & quick MCQ facts
- Send mail = **SMTP**; receive mail = **POP3 / IMAP**.
- Email protocols work at the **application layer** (over TCP).
- SMTP port **25**; POP3 **110**; IMAP **143**; secure: 465/587, 995, 993.
- SMTP is a **push** protocol; POP3 and IMAP are **pull** protocols.
- SMTP supports only **7-bit ASCII** → MIME needed for attachments.
- POP3 usually **deletes** mail from the server after download; IMAP **keeps** it.
- IMAP version in use = **IMAP4**.
- `@` must be in every address; the part after `@` is the **domain (mail server host)**.
- BCC receivers are **hidden**; CC receivers are visible.
- Order not important → `multipart/parallel`; same content in different formats → `multipart/alternative`.
- SMTP ≠ SNMP (mail vs network management).
- Webmail uses **HTTP/HTTPS** between browser and server.
- SMTP command to start the body = `DATA`; to identify = `HELO`/`EHLO`.

### How to answer the previous questions
- **"Email address has user name, @ and the ___ computer's name"** → host (mail server/domain) computer.
- **"Protocol to send emails" / "full form of SMTP" / "What is SMTP"** → SMTP, Simple Mail Transfer Protocol — definition + port 25 + push.
- **"Protocol for receiving e-mails" / "POP3 is a protocol for"** → POP3 (or IMAP) — retrieving/downloading mail from the server.
- **"In abc@xxx.bd, 'xxx' indicates"** → domain name (organization's mail server name); `.bd` = country code.
- **"Birthday greeting + cake picture + song, order not important — Content-type"** → multipart/parallel.
- **"Which symbol must be in an e-mail address"** → @.
- **"Activities A1, A2, A3 related to email"** → SMTP, POP (IMAP), HTTP.
- **"Which is an E-mail protocol" / "which is related to email service"** → SMTP / POP3 / IMAP / MIME (pick the one listed).
- **"Email is a protocol of which layer"** → application layer.
- **Written: "ICMP, SMTP, POP server"** → short definitions from this topic.
- **Written: "Sinthia sends email through application and transport layer"** → layered table: SMTP/POP3/IMAP + DNS at application; TCP, ports, segments at transport.
- **Written: "SMTP vs SNMP; HTTP vs HTTPS"** → SMTP vs SNMP table + HTTP/HTTPS line.
- **Written: "Protocol used for email received"** → POP3/IMAP with ports.
- **Written: "Purpose of SMTP vs IMAP"** → SMTP sends/relays (push); IMAP accesses and syncs mail kept on the server (pull) — use the 3-way table.
- **Written: "CC and BCC" / "TO, CC, BCC usage"** → TO/CC/BCC section.
- **Written: "Correct email format"** → (a) compact@webmail.com.
- **Written: "One protocol each for sending and receiving"** → SMTP; POP3 (or IMAP).
- **Written: "Protocol that provides e-mail facility among different hosts"** → SMTP.
- **Written: "What is SMTP, how does it work"** → definition, 7 steps, commands, sample session, diagram.

*Source (GfG): simple-mail-transfer-protocol-smtp, email-protocols, imap-vs-pop3-vs-smtp, differences-between-pop3-and-imap, multipurpose-internet-mail-extension-mime-protocol — https://www.geeksforgeeks.org/computer-networks/simple-mail-transfer-protocol-smtp/ , https://www.geeksforgeeks.org/computer-networks/differences-between-pop3-and-imap/ , https://www.geeksforgeeks.org/computer-networks/multipurpose-internet-mail-extension-mime-protocol/*

**Previous MCQ questions:**
- **An email address has a user name, the @ symbol and the ________ computer's Name** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*
- **Which protocol is used to send emails? [ ইমেইল পাঠানোর জন্য কোন প্রোটোকল ব্যবহৃত হয়? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*
- **Which of the following protocols is used for receiving e-mails?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*
- **In an email address "abc@xxx.bd", the portion 'xxx' indicate** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)]*
- **An email contains a textual birthday greeting, a picture of a cake, and a song. The order is not important. What is the Content-type?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*
- **Which symbol must remain in e-mail address?** *[BREB Assistant Enforcement Coordinator 2021 compact it 140 (ET: N/A)]*
- **What is the full form of SMTP?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*
- **Consider the activities A1, A2 and A3 related to email:** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 174 (ET: N/A)]*
- **নিচের কোনটি E-mail protocol?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*
- **E-mail service এর সাথে সম্পর্কযুক্ত কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*
- **POP3 is a protocol for-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)]*
- **Email service এর সাথে কোনটি সম্পৃক্ত?** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
- **Email is a protocol of following layer-** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*
- **Email is a protocol of the following layer?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)]*
- **POP3(Post Office Protocol V3) is a protocol for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*
- **What is SMTP?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*

**Previous Written questions:**
- **What is ICMP, SMTP, POP server, Boot loader and Clustering?** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 659 (ET: N/A)]*
- **Sinthia wants to send an email to her friend (Afsana). He sends the email through application and transport layer.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1323 (ET: DU)]*
- **Difference between: (i) SMTP and SNMP (ii) HTTP and HTTPs** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 550 (ET: BIBM)]*
- **Which protocol is used for email received?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **(a) Distinguish the purpose of SMTP and IMAP in email communication.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 688 (ET: N/A)]*
- **Email এর ক্ষেত্রে CC এবং BCC এর অর্থ কি বুঝায়?** *[BPSC Computer Operator 2021 compact it 780 (ET: N/A)]*
- **Which of the following is correct email formate? (a) compact@webmail.com (b) compact@webmail@com (c) compact.webmail.com (d) None** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **E-mail পাঠানো এবং রিসিভ করার জন্য একটি করে প্রোটোকলের নাম লিখ?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 866 (ET: BUET)]*
- **Which protocol provides e-mail facility amount different hosts?** *[BSEC Assistant Director (MIS) 2021 compact it 937 (ET: IBA)]*
- **ই-মেইল করার ক্ষেত্রে TO, CC ও BCC কোন ব্যবহার করা হয়?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 945 (ET: N/A)]*
- **(a) What is SMTP? How SMTP works?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1143 (ET: N/A)]*

## TCP & UDP (Transport Layer) (7, 19)

### Role of the Transport layer
TCP and UDP are the two main **transport layer** protocols, in both the OSI (Layer 4) and TCP/IP models. They give **end-to-end (process-to-process) communication between applications** using **port numbers** (16-bit, 0–65535). The network layer (IP) only takes a packet from host to host; the transport layer takes the data to the **right program** on that host.

**Analogy:** IP is the address of a building; the port number is the flat number; TCP is a registered courier that needs a signature for every parcel; UDP is dropping a leaflet in the letterbox — fast, but nobody confirms it arrived.

So, *"Which pair is an example of transport layer protocols?"* → **TCP and UDP** (SCTP is a third one).

### TCP – Transmission Control Protocol
A **connection-oriented, reliable, byte-stream** protocol. A connection is set up before data is sent, and TCP guarantees **ordered, error-free, duplicate-free** delivery. It adds overhead, so it is slower than UDP. TCP's main job is to **turn an unreliable network (IP) into a reliable one**.

**TCP services (the "six functions" — GfG)**
1. **Process-to-process communication** using 16-bit port numbers.
2. **Stream delivery:** data is a continuous stream of bytes, grouped into **segments**, each put inside an IP packet.
3. **Full-duplex:** both sides send at the same time.
4. **Connection-oriented:** three phases – **connection setup, data transfer, termination**.
5. **Reliability:** checksums, acknowledgements, retransmission, sequencing, congestion control.
6. **Multiplexing:** many logical connections share one physical link using different ports.

**How TCP makes the network reliable (written answer)**
| Problem in IP | TCP mechanism |
|---|---|
| Lost segments | **Acknowledgement (ACK) + retransmission timer**; if no ACK before timeout, resend |
| Out-of-order arrival | **Sequence numbers** — receiver reorders bytes |
| Duplicate segments | Sequence numbers let the receiver discard duplicates |
| Corrupted bits | **Checksum** (mandatory) — bad segment is dropped, then retransmitted |
| Fast sender, slow receiver | **Flow control** with the **sliding window** (window size field) |
| Too much traffic in the network | **Congestion control** (slow start, congestion avoidance, fast retransmit) |
| Both sides must agree to start | **3-way handshake** |

### TCP segment header (20–60 bytes)

| Field | Size | Purpose |
|---|---|---|
| Source port | 16 bits | Sender's application |
| Destination port | 16 bits | Receiver's application |
| Sequence number | 32 bits | Number of the first byte in this segment |
| Acknowledgement number | 32 bits | Next byte expected from the other side |
| Header length (HLEN) | 4 bits | Header size in 4-byte words (5–15 → 20–60 bytes) |
| Reserved | 6 bits (older texts) | For future use |
| Control flags | 6 bits | URG, ACK, PSH, RST, SYN, FIN |
| Window size | 16 bits | Receiver buffer space (flow control) |
| Checksum | 16 bits | Error detection (compulsory) |
| Urgent pointer | 16 bits | Where urgent data ends (valid when URG = 1) |
| Options | 0–40 bytes | MSS, window scale, timestamps, SACK |

**Flags:** URG = urgent pointer valid; ACK = ack number valid; PSH = push data to the app now; RST = reset (abort) connection; SYN = synchronize sequence numbers (open); FIN = finish (close).

**Byte numbering:** every byte has a number. The first number is random (ISN). If a segment carries bytes 1001–1500, seq = 1001 and the receiver replies ack = 1501 ("I expect byte 1501 next"). This is a **cumulative ACK**: ack = N means all bytes before N arrived.

### TCP 3-way handshake (opens a connection)
1. **SYN:** client → server. SYN flag = 1, sends its initial sequence number (ISN), e.g. `seq = 1000`. Client state: SYN-SENT.
2. **SYN-ACK:** server → client. SYN and ACK set. Sends its own ISN (`seq = 5000`) and acknowledges the client (`ack = 1001` = client seq + 1, because SYN consumes one sequence number). Server state: SYN-RECEIVED.
3. **ACK:** client → server. `seq = 1001`, `ack = 5001`. The connection is now **ESTABLISHED** on both sides; data can flow.

**Why three steps?** Both sides must announce and confirm their starting sequence numbers. Two steps would not let the server know its own ISN was received; three is the minimum. It also prevents an old, delayed SYN from opening a false connection.

![TCP three-way handshake diagram: the TCP Client sends SYN to the TCP Server, the server replies with SYN/ACK, and the client answers with ACK; the client side is labelled Client Ports and the server side Service ports](images/tcp-three-way-handshake.png)

*Three messages, and you must be able to name them in order: **SYN -> SYN/ACK -> ACK**, after which the connection is **ESTABLISHED**. The sequence numbers matter in exams: the client sends SYN with its own **seq**, the server replies with its own seq plus **ack = client seq + 1**, and the client finishes with **ack = server seq + 1**. Note the bottom of the picture — the client uses a temporary high-numbered **ephemeral port** while the server listens on a fixed **well-known service port** (80, 443, 25). Closing a connection takes **four** messages (FIN, ACK, FIN, ACK), not three. **UDP has no handshake at all**, which is exactly why it is faster and connectionless. (Diagram: GeeksforGeeks, "TCP 3-Way Handshake Process".)*
Three messages set up a reliable channel before any real data is sent.

**ASCII version for a written paper:**
```
 Client                                   Server
   |  ---- SYN, seq=x ------------------->  |   (LISTEN -> SYN-RCVD)
   |  <--- SYN+ACK, seq=y, ack=x+1 -------  |
   |  ---- ACK, seq=x+1, ack=y+1 -------->  |
   |        ESTABLISHED  <=====>  ESTABLISHED
```
"Handshaking procedure takes place in" → the **transport layer** (TCP connection setup).

### TCP connection termination (GfG)
- **Graceful release (4 steps with FIN):** 1) client sends **FIN** → FIN_WAIT_1; 2) server sends **ACK** → client FIN_WAIT_2, server CLOSE_WAIT; 3) server finishes and sends its own **FIN** → LAST_ACK; 4) client sends **ACK** → TIME_WAIT (waits 2×MSL) → CLOSED; server → CLOSED.
- **Abrupt release:** one side sends **RST** (invalid segment, connection does not exist, resource problem).

### TCP flow control and error control
- **Flow control:** receiver advertises a **window (rwnd)**; the sender may have at most that many unacknowledged bytes in flight (**sliding window**). Window 0 = stop.
- **Error control:** checksum + ACK + timeout retransmission. **Fast retransmit:** 3 duplicate ACKs → resend the missing segment at once without waiting for the timer.
- If a receiver "failed to receive all segments it should acknowledge", the sender **retransmits** the unacknowledged segments; to improve reliability the hosts can **reduce the window size** (send less before waiting for an ACK).

### TCP congestion control (GfG)
TCP keeps a **congestion window (cwnd)**. Sending window = min(rwnd, cwnd). Three phases:

1. **Slow start** — cwnd starts at 1 MSS and **doubles every RTT** (exponential): 1, 2, 4, 8 … until it reaches the threshold **ssthresh**. After n RTTs, cwnd = 2^n.
2. **Congestion avoidance** — after ssthresh, cwnd grows by **1 MSS per RTT** (linear, additive increase): i, i+1, i+2 …
3. **Congestion detection** (multiplicative decrease):
   - **Timeout** (strong congestion): ssthresh = cwnd / 2, **cwnd = 1**, go back to slow start (TCP Tahoe behaviour).
   - **3 duplicate ACKs** (mild congestion): ssthresh = cwnd / 2, **cwnd = ssthresh**, continue congestion avoidance (fast recovery, TCP Reno).

This is called **AIMD** (Additive Increase, Multiplicative Decrease).

**Worked example (congestion window):** MSS = 1 KB, ssthresh = 16 KB, start cwnd = 1 KB.
| RTT | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| cwnd (KB) | 1 | 2 | 4 | 8 | 16 | 17 | 18 | 19 |
At RTT 4 cwnd reaches ssthresh → linear growth. If a **timeout** happens at cwnd = 20 KB → new ssthresh = 10 KB and cwnd = 1 KB (slow start again: 1, 2, 4, 8, 10, 11 …). If instead **3 duplicate ACKs** arrive at 20 KB → ssthresh = 10, cwnd = 10, then 11, 12 …

### Worked example — TCP sequence numbers with cumulative ACK
*Client sends 4000 bytes in 500-byte segments; first sequence number 3001; after 2500 bytes are delivered, 2 segments are lost.*

| Segment | Bytes (sequence range) | Seq no. | Result | Cumulative ACK sent by server |
|---|---|---|---|---|
| 1 | 3001–3500 | 3001 | Received | 3501 |
| 2 | 3501–4000 | 3501 | Received | 4001 |
| 3 | 4001–4500 | 4001 | Received | 4501 |
| 4 | 4501–5000 | 4501 | Received | 5001 |
| 5 | 5001–5500 | 5001 | Received (2500 bytes done) | **5501** |
| 6 | 5501–6000 | 5501 | **Lost** | – |
| 7 | 6001–6500 | 6001 | **Lost** | – |
| 8 | 6501–7000 | 6501 | Received out of order (buffered) | 5501 (duplicate ACK) |
| 6 (resent) | 5501–6000 | 5501 | Received | 6001 |
| 7 (resent) | 6001–6500 | 6001 | Received | **7001** (covers segment 8 too) |

Steps: segments = 4000 / 500 = 8; seq of segment k = 3001 + 500(k − 1); last byte = 3001 + 4000 − 1 = 7000. With cumulative ACK the server keeps saying "5501" until the gap is filled; after the retransmissions one ACK of 7001 confirms everything.

### UDP – User Datagram Protocol
A **lightweight, connectionless** protocol: "fast, connectionless, lightweight communication with no handshake, no acknowledgements, and no retransmission" (GfG). Each message (**datagram**) is independent.

**UDP header = fixed 8 bytes:**
| Field | Size | Purpose |
|---|---|---|
| Source port | 16 bits | Sender's port |
| Destination port | 16 bits | Receiver's port |
| Length | 16 bits | Header + data length (min 8) |
| Checksum | 16 bits | Error detection — optional in IPv4, mandatory in IPv6 |

- A **pseudo header** (source IP, destination IP, protocol number 17, UDP length) is used only for checksum calculation; it is never sent.
- **Is UDP reliable? No.** Why: no ACK so no delivery guarantee, no sequence numbers so no ordering, no retransmission of lost data, checksum only detects errors (and the bad datagram is just dropped), no flow or congestion control. Reliability, if needed, must be done by the application (e.g. QUIC, TFTP's own ACKs).
- **Advantages:** very small overhead, no connection delay, good for real-time traffic, supports **broadcast and multicast**.
- **Used by:** DNS (53), DHCP (67/68), TFTP (69), SNMP (161/162), RIP (520), NTP (123), VoIP, live video streaming, online games.
- **Disadvantages:** may lose, duplicate or reorder data; vulnerable to **UDP-flood DDoS** (spoofed packets to random ports; mitigate with rate limiting, firewalls, IPS).

### TCP vs UDP (GfG comparison)

| Point | TCP | UDP |
|---|---|---|
| Connection | Connection-oriented (3-way handshake) | Connectionless |
| Delivery | Guaranteed, with ACKs | No guarantee, no ACK |
| Ordering | In order (sequence numbers) | Not ensured |
| Error handling | Checksum (mandatory) + retransmission | Checksum (optional in IPv4), no retransmission |
| Flow / congestion control | Yes | No |
| Speed | Slower | Faster |
| Header | 20–60 bytes (variable) | 8 bytes (fixed) |
| Data unit | Segment (byte stream) | Datagram (message) |
| Broadcast / multicast | Not supported | Supported |
| Protocol number in IP | 6 | 17 |
| Examples | HTTP, HTTPS, FTP, SMTP, POP3, IMAP, SSH, Telnet | DNS, DHCP, TFTP, SNMP, RIP, NTP, VoIP, streaming |

**Services using both:** DNS (UDP for normal queries, TCP for big answers/zone transfer), some games and SIP.

**Rule of thumb:** need every byte correct → TCP. Need speed and can lose a little → UDP.
- **Live video stream → UDP**: a late frame is useless, so retransmitting it is pointless; UDP has no handshake delay and no retransmission stalls, and it supports multicast. A small loss only causes a tiny glitch. (Recorded video like YouTube on-demand normally uses TCP/HTTP.)
- **"Avoid retransmitting lost packets"** → **UDP**.
- **"Connection-oriented reliable service for sending messages"** → **TCP**.

### Extra points for exams
- Sockets = IP address + port number (e.g. `192.168.1.5:80`); a TCP connection is identified by the 4-tuple (src IP, src port, dst IP, dst port).
- TCP = Transmission Control Protocol (not "Transfer"). UDP = User Datagram Protocol.
- **Purpose of routers** (asked with congestion control): connect different networks and forward packets by best path using the destination IP — see Routing topic.
- **Cat5 vs Cat6 (asked together):** Cat5 = 100 MHz, 100 Mbps; Cat5e = 100 MHz, 1 Gbps; Cat6 = 250 MHz, 1 Gbps (10 Gbps up to ~55 m), tighter twists and less crosstalk (GfG cable table).
- **exFAT vs FAT32 vs NTFS (same question, not from GfG):** FAT32 — max file 4 GB, max volume 2 TB (Windows format), no permissions/journal, works everywhere; exFAT — for flash drives, very large files (16 EB), no journal, light; NTFS — Windows default, journaling, permissions, encryption, compression, max file 16 TB+.

### Common exam traps & quick MCQ facts
- TCP and UDP are **transport layer** (Layer 4) protocols.
- TCP = connection-oriented, reliable; UDP = connectionless, unreliable, fast.
- Header: TCP 20–60 bytes; UDP fixed **8 bytes**.
- 3-way handshake = SYN → SYN-ACK → ACK; termination = FIN/ACK (4 segments) or RST.
- SYN consumes one sequence number → ack = ISN + 1.
- TCP checksum is mandatory; UDP checksum is optional in IPv4.
- IP protocol numbers: TCP = 6, UDP = 17.
- Slow start = exponential; congestion avoidance = linear; timeout → cwnd = 1.
- Flow control uses the **window size** field (sliding window).
- DNS, DHCP, TFTP, SNMP, RIP, NTP use **UDP**; HTTP, FTP, SMTP, Telnet, SSH use **TCP**.
- UDP supports multicast/broadcast; TCP does not.
- TCP data unit = segment; UDP = datagram.
- Cumulative ACK number = next byte expected.

### How to answer the previous questions
- **"Handshaking procedure takes place in"** → transport layer (TCP 3-way handshake).
- **"Receiver failed to receive all segments — how to improve reliability"** → sender retransmits unacknowledged segments; reduce the window size.
- **"কোনটি UDP use করে?"** → DNS / DHCP / TFTP / SNMP (whichever is in the options).
- **"Pair of transport layer protocols"** → TCP and UDP.
- **"TCP দিয়ে কী বোঝায়"** → Transmission Control Protocol.
- **"Connection-oriented reliable service"** → TCP. **"Avoid retransmitting lost packets"** → UDP.
- **Written: "4000 bytes, 500-byte packets, first seq 3001, 2 packets lost, cumulative ACK table"** → the sequence-number worked example.
- **Written: "Distinguish TCP and UDP" (+ name some protocols / services)** → TCP vs UDP table + example lists.
- **Written: "Pictorial 3-way handshake / explain each step"** → mermaid or ASCII diagram + three numbered steps with seq/ack values.
- **Written: "What is UDP; is it reliable; why"** → UDP section + "Is UDP reliable? No" list.
- **Written: "Six basic functions of TCP" / "functions to make a network reliable"** → six services + reliability table.
- **Written: "Purpose of routers; how congestion control works in TCP"** → router one-liner + three phases + worked cwnd example.
- **Written: "Live video stream — which transport protocol and why"** → UDP, with the four reasons.
- **Written: "What is TCP, how does it work"** → definition + handshake + data transfer with seq/ack + termination.
- **Written: "TCP vs UDP + Cat5 vs Cat6 + exFAT/FAT32/NTFS"** → the three comparison blocks.

*Source (GfG): differences-between-tcp-and-udp, tcp-3-way-handshake-process, services-and-segment-structure-in-tcp, user-datagram-protocol-udp, tcp-congestion-control, tcp-connection-termination — https://www.geeksforgeeks.org/computer-networks/differences-between-tcp-and-udp/ , https://www.geeksforgeeks.org/computer-networks/tcp-3-way-handshake-process/ , https://www.geeksforgeeks.org/computer-networks/services-and-segment-structure-in-tcp/ , https://www.geeksforgeeks.org/computer-networks/user-datagram-protocol-udp/ , https://www.geeksforgeeks.org/computer-networks/tcp-congestion-control/ , https://www.geeksforgeeks.org/computer-networks/tcp-connection-termination/*

**Previous MCQ questions:**
- **Handshaking procedure takes place in ________.** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 179 (ET: N/A)]*
- **A receiving host has failed to receive all of the segments that is should acknowledge what can the host do the improve the reliability of this communication session?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*
- **কোনটি UDP protocol use করে?** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
- **Which of the following pairs is an example of transport layer protocols of the OSI model?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)]*
- **TCP দিয়ে কোনটি বোঝানো হয়?** *[BCIC Assistant Programmer 2022 compact it 61 (ET: BUET)]*
- **________ Provides a connection oriented reliable service for sending message.** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)]*
- **Which of the following transport protocols should be used to avoid retransmitting lost packets?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*

**Previous Written questions:**
- **A client needs to send 4000\text{ bytes} of data to a database server. The client divides the data into packets of 500\text{ bytes} each. The sequence number of the first packet is 3001. After 2500\text{ bytes} have been successfully sent, 2 packets are lost/failed. Assuming TCP cumulative ACK, complete the following table:** [BSCCPL AME 21-08-2026 (BUET)]
- **(b) Distinguish between TCP and UDP protocols.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 886 (ET: N/A)], [Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)], [BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 694 (ET: N/A)]*
- **Show the pictorial representation of TCP 3-way handshaking protocol for establishing a connection between a server and a client.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1339 (ET: N/A)]*
- **What is the deference between TCP and UDP?** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*
- **3-way handshake protocol for TCP connection using diagram.** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 403 (ET: N/A)], [BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 876-877 (ET: BUET)]*
- **Write a TCP/UDP used service name?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **Difference between TCP and UDP. Distinguish between Cat5 and Cat6. Difference among exFAT, FAT32 and NTFS.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 523 (ET: MIST)]*
- **Show a 3-way handshake protocol in TCP connection established using a diagram.** *[BICIC Assistant Programmer 2022 compact it 630 (ET: BUET)]*
- **Differecne between TCP and UDP.** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 658 (ET: N/A)]*
- **What is UDP protocol? UDP is reliable or not? Explain why or why not?** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 754 (ET: N/A)]*
- **The primary function of the Transmission Control Protocol (TCP). TCP performs six basic functions. What are the basic function performing by TCP?** *[BTRC Assistant Director (Technical) 2021 compact it 807-808 (ET: IBA)]*
- **(c) What is purpose of routers? How congestion control works in the TCP?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 886-887 (ET: N/A)]*
- **What is a TCP Three-way handshaking step?** *[Sonali Bank Ltd. Officer IT 2021 compact it 909 (ET: N/A)]*
- **The primary function of the Transmission Control Protocol (TCP) is to turn an unreliable network into a reliable network that is free from lost and duplicate packets. What are the functions performed by TCP to make a network more reliable?** *[Sonali & Janata Bank Officer (IT) 2020 compact it 990 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N…
- **a) A live video stream will be transmitted. Which Transport layer protocol will you use and why?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1033 (ET: BUET)]*
- **(c) What is TCP protocol? How does it work?** *[BPSC Assistant Programmer (CSE) 2019 compact it 1125-1127 (ET: N/A)]*
- **Write down difference between TCP and UDP with write down some TCP and UDP protocols.** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1160 (ET: BUET)]*
- **Write the difference between TCP and UDP.** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 241]]*
- **a) Explain Three-Way Handshaking in TCP Protocol.** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 379]]*

## IPv6 Addressing (13, 13)

### What is IPv6 and why do we need it?
IPv6 (Internet Protocol version 6) is the upgraded Internet Protocol. IPv4 has only **32-bit** addresses (2³² ≈ **4.29 billion**), and they are running out because so many devices (computers, phones, IoT sensors, smart-home devices) now need an address. IPv6 uses **128-bit addresses**: 2¹²⁸ ≈ **3.4 × 10³⁸ (340 undecillion)** addresses. It was designed to work alongside IPv4 during a long transition.

**Analogy:** IPv4 is a city where every phone number has 8 digits and the numbers have run out; IPv6 is the same city with 39-digit numbers — enough for every grain of sand.

**MCQ answer for every "how long / how many bits is an IPv6 address"** → **128 bits (16 bytes)**. IPv4 = 32 bits (4 bytes).

### Address format
An IPv6 address is **eight groups of four hexadecimal digits**, separated by colons. Each group = 16 bits (4 hex digits × 4 bits). 8 × 16 = 128 bits.
Example: `2001:0db8:85a3:0000:0000:8a2e:0370:7334`.

**Structure of a global unicast address (GfG):**

| Part | Size | Who sets it |
|---|---|---|
| Global routing prefix | 48 bits | ISP / regional registry |
| Subnet ID | 16 bits | The organisation (65,536 subnets) |
| Interface ID (host part) | 64 bits | The device (SLAAC/EUI-64, DHCPv6, manual) |

The first 64 bits are the **network prefix**; prefix notation `/64` means the first 64 bits are the network (like CIDR in IPv4).

### Shortening (compression) rules
1. Remove **leading zeros** in each group: `0001` → `1`, `0092` → `92`, `0000` → `0`.
2. Replace **one** run of consecutive all-zero groups with `::`. It can be used **only once** per address (otherwise you cannot tell how many zeros each `::` hides). If there are several zero runs, replace the longest one.

**Worked examples**
1. `1111:2222:3333:0000:0000:1000:ffee:0001` → `1111:2222:3333::1000:ffee:1`.
2. `1a2b:0000:0000:0000:0000:0000:0000:0002` → `1a2b::2`.
3. `2001:0db8:0000:0000:0001:0000:0000:0001` → `2001:db8::1:0:0:1` (first, equal-length run replaced; only one `::`).
4. Expand `fe80::1` → `fe80:0000:0000:0000:0000:0000:0000:0001` (8 groups − 2 written = 6 zero groups).
5. Loopback `0:0:0:0:0:0:0:1` → `::1`; unspecified address all zeros → `::`.

**Example answer for "write an example IPv6 address"** → `2001:db8:acad:1::10/64` (2001:db8::/32 is the documentation prefix).

### Types of IPv6 addresses (addressing modes)
IPv6 has three addressing methods: **unicast, multicast, anycast**. **Broadcast is not defined in IPv6** — multicast (e.g. "all nodes" `ff02::1`) replaces it. So *"IPv6 does not support which addressing mode?"* → **broadcast**.

- **Unicast:** identifies **one interface**; a packet reaches only that interface.
  - **Global unicast** (`2000::/3`, first bits `001`): public, routable on the Internet.
  - **Link-local** (`fe80::/10`, first bits `1111 1110 10`): valid only on the local link (one LAN segment); **routers never forward** it. Every IPv6 interface creates one automatically; used for Neighbor Discovery, routing protocol neighbours, and as the default-gateway address.
  - **Unique local** (`fc00::/7`, in practice `fd00::/8`): private, like IPv4 10.x / 192.168.x. (The old **site-local** `fec0::/10` is deprecated.)
  - **Loopback:** `::1`. **Unspecified:** `::`.
  - **IPv4-mapped:** `::ffff:w.x.y.z`; IPv4-compatible `::w.x.y.z` (old).
- **Multicast** (`ff00::/8`, first byte `ff`): identifies a **group** of interfaces; a packet goes to all members. Used only as a destination. Examples: `ff02::1` all nodes on the link, `ff02::2` all routers, `ff02::1:ffXX:XXXX` solicited-node (used by DAD/ARP replacement). The 4-bit **scope** field: 2 = link, 5 = site, 8 = organisation, e = global.
- **Anycast:** the same address is given to several devices; the packet goes to the **nearest** one (by routing distance). Used for DNS root servers and CDNs.

| Prefix (first bits) | Type | Share of space |
|---|---|---|
| 001 | Global unicast | 1/8 |
| 1111 1110 10 | Link-local unicast | 1/1024 |
| 1111 1110 11 | Site-local (deprecated) | 1/1024 |
| 1111 1111 | Multicast | 1/256 |

### Unicast vs multicast at the MAC level (the BUET 4B:… / 4C:… question)
Addresses like `4B:30:10:21:2A:1B` and `4C:20:1B:2E:08:E7` have **6 bytes (48 bits)** — that is the size of a **MAC address**, not an IPv6 address (an IPv6 address has 8 groups of 16 bits and would never be written as six 2-digit groups). The rule for unicast/multicast is the **least significant bit (I/G bit) of the first byte**:
- `4B` = 0100 101**1** → last bit 1 → **multicast**.
- `4C` = 0100 110**0** → last bit 0 → **unicast**.
- **Broadcast** would be `FF:FF:FF:FF:FF:FF` (all ones) → **neither** is broadcast. Also, IPv6 itself has no broadcast at all; IPv6 multicast maps to MAC addresses starting `33:33:` (not from GfG).
- In IPv6 proper, the test is simpler: an address starting with `ff` is multicast; everything else (except anycast, which looks like unicast) is unicast.

### IPv6 header (fixed 40 bytes, 8 fields)

| Field | Size | Purpose |
|---|---|---|
| Version | 4 bits | Always 6 |
| Traffic class | 8 bits | Priority / QoS (like IPv4 ToS) |
| Flow label | 20 bits | Marks packets of the same flow (real-time audio/video) for special handling |
| Payload length | 16 bits | Size of payload after the base header (0–65,535 bytes) |
| Next header | 8 bits | What follows (an extension header or TCP = 6 / UDP = 17) |
| Hop limit | 8 bits | Like IPv4 TTL; decremented by each router |
| Source address | 128 bits | Sender |
| Destination address | 128 bits | Receiver |

4 + 8 + 20 + 16 + 8 + 8 = 64 bits (8 bytes) + 2 × 16 bytes = **40 bytes**. So *"An IPv6 basic header is fixed as"* → **40 bytes**.

**Removed from IPv4:** header checksum, header length (IHL), fragmentation fields (moved to an extension header), options (moved to extension headers).

**Extension headers** (zero or more, in a recommended order): Hop-by-Hop Options, Routing, Fragment, Destination Options, Authentication (AH), Encapsulating Security Payload (ESP).

### Key features (GfG)
- **Large address space** — 128-bit.
- **Better header format** — fixed base header, options moved out → faster router processing.
- **New options / extensibility** through extension headers.
- **Traffic Class and Flow Label** for multimedia and QoS.
- **Built-in security** — IPsec (AH and ESP) is part of the design (mandatory to implement in the original standard).
- **No header checksum** (upper layers and the link layer check errors).
- **Multicast and anycast instead of broadcast.**
- **Auto-configuration** (SLAAC) and easy renumbering.
- **Fragmentation only by the sender** (uses Path MTU Discovery); routers never fragment.
- **No NAT needed** — end-to-end connectivity restored.

### Address auto-configuration: SLAAC vs DHCPv6
An IPv6 host can get an address three ways: **manual**, **SLAAC (stateless)**, or **DHCPv6 (stateful)**.

#### SLAAC — steps in the correct order (GfG)
1. **Create a link-local address:** prefix `fe80::/64` + a 64-bit interface ID (from **EUI-64** or random).
2. **Duplicate Address Detection (DAD):** send a **Neighbor Solicitation (NS)** for that address. If no **Neighbor Advertisement (NA)** comes back in time, the address is unique.
3. **Router Solicitation (RS):** the host sends RS to the all-routers multicast **`ff02::2`** (instead of waiting for the periodic advertisement).
4. **Router Advertisement (RA):** the router replies (to `ff02::1`) with the **prefix, prefix length, default gateway** (its link-local address) and flags.
5. **Build the global unicast address:** prefix from RA + interface ID.
6. **DAD again** on the new global address; then use it, with the router as default gateway.

Purpose of each step: link-local gives the host a way to talk on the link at all; DAD prevents two devices using one address; RS/RA find the router and the network prefix; the final address lets the host reach the Internet.

![Wireshark capture of a real ICMPv6 Router Advertisement: source fe80::c805:16ff:fe70:1c, destination ff02::1, ICMPv6 type Router Advertisement (134), with the Managed address configuration and Other configuration flags both Not set, a router lifetime of 1800 seconds, and ICMPv6 options carrying the source link-layer address, MTU 1500 and Prefix information 2001:db8:6783:57::/64](images/ipv6-slaac.png)

*This is an actual **Router Advertisement** captured on the wire, and it shows every piece SLAAC needs. The steps are: the host first builds a **link-local address (fe80::)** and runs **Duplicate Address Detection**; it may send a **Router Solicitation to ff02::2** (all routers); the router answers with a **Router Advertisement to ff02::1** (all nodes), exactly as in the Src and Dst lines above. Look at the bottom line — **Prefix information 2001:db8:6783:57::/64** — the host takes that **/64 prefix and appends its own interface ID** to form a global address, then runs DAD again. The two highlighted flags decide how much DHCPv6 is needed: with **M (Managed) and O (Other) both "Not set"**, as here, the host configures itself entirely by SLAAC with no DHCPv6 server at all. (Screenshot: GeeksforGeeks, "What is IPv6 Stateless Address Autoconfiguration?".)*
SLAAC needs no DHCP server: the router gives the prefix, the host builds the rest.

#### EUI-64 worked example (GfG)
MAC `FC:99:47:75:CE:E0` → split `FC:99:47` | `75:CE:E0` → insert `FF:FE` in the middle → `FC:99:47:FF:FE:75:CE:E0` → flip the **7th bit** (U/L bit) of the first byte: `FC` = 1111 11**0**0 → 1111 11**1**0 = `FE` → interface ID **`FE99:47FF:FE75:CEE0`**. With prefix `2001:db8:1:1::/64` the address is `2001:db8:1:1:fe99:47ff:fe75:cee0`.

Second example: MAC `00:1A:2B:3C:4D:5E` → `00:1A:2B:FF:FE:3C:4D:5E` → `00` = 0000 0000 → 0000 0010 = `02` → interface ID `021A:2BFF:FE3C:4D5E` → link-local `fe80::21a:2bff:fe3c:4d5e`.

#### DHCPv6 — stateful vs stateless
**DHCPv6** = Dynamic Host Configuration Protocol for IPv6 (UDP ports **546 client / 547 server**; clients use multicast `ff02::1:2` — not from GfG). GfG notes that SLAAC alone does not standardise giving DNS servers, so organisations combine SLAAC with DHCP.

| Point | Stateless DHCPv6 | Stateful DHCPv6 |
|---|---|---|
| Who gives the address | Host makes it with **SLAAC** | **DHCPv6 server** assigns it |
| What DHCPv6 gives | Only extra info: DNS server, domain name, NTP | Full address + DNS + other options |
| Server keeps a record (state) of who has which address? | No | **Yes** (lease table — "stateful") |
| RA flags | **O = 1** (Other config), M = 0 | **M = 1** (Managed) |
| Control / logging | Less | More (good for audit) |
| Like IPv4 | — | Similar to normal IPv4 DHCP |

### IPv4 vs IPv6 (GfG table)

| Point | IPv4 | IPv6 |
|---|---|---|
| Address size | 32 bits | 128 bits |
| Notation | Decimal, dots (`192.168.0.1`) | Hex, colons (`2001:db8::1`) |
| Address space | About 4.3 billion | 3.4 × 10³⁸ |
| Configuration | Manual or DHCP | SLAAC, DHCPv6 or manual |
| Connectivity | End-to-end broken by NAT | End-to-end restored, **no NAT needed** |
| IPsec | Optional | Built in |
| Fragmentation | By sender and routers | Only by the sender |
| Flow label | Not supported | Flow Label field |
| Header checksum | Yes | No |
| Communication | Unicast, broadcast, multicast | Unicast, multicast, anycast (no broadcast) |
| Header size | Variable 20–60 bytes, 12+ fields | Fixed 40 bytes, 8 fields |
| Classes | A, B, C, D, E | No classes |
| Address resolution | ARP (broadcast) | Neighbor Discovery (ICMPv6 multicast) |
| Loopback | 127.0.0.1 | ::1 |
| Subnetting | VLSM | Prefix-based |

### Why is IPv6 considered more secure?
- **IPsec (AH + ESP)** was built into the protocol design → authentication, integrity and encryption at the network layer for every application.
- The huge address space makes **random scanning** of a subnet (2⁶⁴ hosts) practically impossible.
- **Neighbor Discovery** can be protected with SEND (Secure Neighbor Discovery) instead of spoofable ARP (not from GfG).
- End-to-end addressing allows true end-to-end encryption without NAT breaking it.

### Why is NAT not needed in IPv6?
NAT was invented because IPv4 addresses ran out. IPv6 has so many addresses (each /64 subnet alone has 2⁶⁴ ≈ 1.8 × 10¹⁹) that **every device can have its own public, globally unique address**. Firewalls give the security, so NAT's address-saving job disappears and true end-to-end connectivity is restored.

### Advantages
Large address space, better security (IPsec built in), efficient multicast, simpler routing through prefix aggregation, self-configuration, faster router processing (fixed 40-byte header), better QoS with flow label, real-time data handling.

### Disadvantages / challenges
IPv4 and IPv6 **cannot talk to each other directly** (no backward compatibility). IPv6 cannot run on IPv4-only hardware. The migration is slow and costly. Transition methods: **dual stack** (run both), **tunneling** (an IPv6 packet carried inside an IPv4 packet, or the reverse — "IPv4 encapsulated in IPv6" is also **tunneling**), **translation** (NAT64/DNS64). See the IPv4-to-IPv6 Transition topic.

### Common exam traps & quick MCQ facts
- IPv6 = **128 bits** = 16 bytes = 8 groups × 16 bits = 32 hex digits.
- IPv6 base header = **40 bytes** fixed, 8 fields.
- No **broadcast** in IPv6; it has unicast, multicast, anycast.
- `::` only **once** in an address.
- Loopback `::1`; link-local `fe80::/10`; multicast `ff00::/8`; global unicast `2000::/3`; unique local `fc00::/7`.
- Routers do not forward link-local packets.
- Hop Limit in IPv6 = TTL in IPv4. Flow label = 20 bits.
- No header checksum in IPv6. Fragmentation only at the source.
- IPv4 inside IPv6 (or IPv6 inside IPv4) = **tunneling**.
- ARP is replaced by **Neighbor Discovery (ICMPv6)**.
- SLAAC uses RS (to ff02::2) and RA; DAD uses NS/NA.
- EUI-64: insert FFFE + flip 7th bit.
- Stateful DHCPv6 = M flag; stateless = O flag.
- "Not an advantage of IPv6" → anything claiming backward compatibility with IPv4, a header checksum or broadcast support.

### How to answer the previous questions
- **"How long / how many bits is an IPv6 address" (all versions, Bangla too)** → 128 bits.
- **"IPv6 does not support which addressing mode"** → broadcast.
- **"IPv4 encapsulated to IPv6 is known as"** → tunneling.
- **"IPv6 basic header is fixed as"** → 40 bytes.
- **"Which is not an advantage of IPv6 over IPv4"** → choose the false claim (e.g. backward compatibility / direct communication with IPv4).
- **Written: "4B:30:10:21:2A:1B, 4C:20:1B:2E:08:E7 — unicast/multicast/broadcast"** → check LSB of the first byte: 4B multicast, 4C unicast; none broadcast (broadcast = all F, and IPv6 has no broadcast).
- **Written: "Arrange SLAAC steps"** → the 6 ordered steps with purpose.
- **Written: "IPv4 vs IPv6 and why IPv6 is more secure"** → comparison table + security list.
- **Written: "Bits in IPv4/IPv6; why NAT is not needed in IPv6"** → 32/128 + the NAT paragraph.
- **Written: "What is IP address; four differences IPv4 vs IPv6"** → IP address = unique logical address of an interface; pick 4 rows of the table (size, notation, header, broadcast/IPsec).
- **Written: "Stateful vs stateless DHCPv6" / "What is DHCPv6"** → DHCPv6 definition + table.
- **Written: "Explain link-local and multicast address"** → address-type section (fe80::/10, not routed; ff00::/8 groups, scopes, ff02::1/::2).
- **Written: "How many bits for IPv6, write an example"** → 128 bits; `2001:db8:acad:1::10`.

*Source (GfG): what-is-ipv6, internet-protocol-version-6-ipv6, ipv6-addressing-format-and-conventions, differences-between-ipv4-and-ipv6, internet-protocol-version-6-ipv6-header, what-is-ipv6-stateless-address-autoconfiguration, ipv6-eui-64-extended-unique-identifier, link-local-address — https://www.geeksforgeeks.org/computer-networks/what-is-ipv6/ , https://www.geeksforgeeks.org/computer-networks/internet-protocol-version-6-ipv6/ , https://www.geeksforgeeks.org/computer-networks/what-is-ipv6-stateless-address-autoconfiguration/ , https://www.geeksforgeeks.org/computer-networks/ipv6-eui-64-extended-unique-identifier/*

**Previous MCQ questions:**
- **How long is an IPv6 address?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*
- **IPv6 does not support which of the following addressing modes?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*
- **The IPv4 is encapsulated to IPv6 which is known as ______.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
- **How many bits of IPv6 address?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*
- **IPv6 is how many bits?** *[BCC Assistant Programmer 11.11.2023 compact it 35 (ET: N/A)]*
- **How long is an IPv6 address?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)]*
- **How many bits in IPv6?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **An IPv6 basic header is fixed as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*
- **How many bit addresses of IPv6 version?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*
- **একটি IPv6 address এর দৈর্ঘ্য কত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*
- **What is not the advantage of IPv6 over IPv4?** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*
- **How long is an IPv6 address?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*
- **Which of the following is the number of bits used for IPv6?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*

**Previous Written questions:**
- 4B:30:10:21:2A:1B, 4C:20:1B:2E:08:E7 Identify which of the given IPv6 addresses represent Unicast and Multicast communication, and determine whether any of them represents a Broadcast address. Explain your answer based on the IPv6 addressing rules. [BSCCPL AME 21-08-2026 (BUET)]
- A host is connected to an IPv6 network and needs to configure its own IPv6 address automatically using Stateless Address Autoconfiguration (SLAAC). Arrange the steps in the correct order and explain the purpose of each step. [BSCCPL AME 21-08-2026 (BUET)]
- **(a) What are the differences between IPv4 and IPv6, and why is IPv6 considered more secure?** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **How many bits in IPv4 and IPv6 address? Why NAT is not required in IPv6?** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 398 (ET: BUET)]*
- **(ক) IP Address কী? IPv4 এবং IPv6 এর মধ্যে চারটি প্রধান পার্থক্য লিখুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 415 (ET: N/A)]*
- **(a) Differentiate between IPV4 and IPV6.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 896 (ET: N/A)], [BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)], [WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 501 (ET: N/A)], [BMA Signal Assistant Engineer (Computer) 2021 compact it 932 (ET:…
- **IPv4 and IPv6 how many bits and Why is NAT not needed in IPv6?** *[RPGCL Assistant Manager (ICT) 2022 compact it 652 (ET: BUET)]*
- **IPv6 address কত বিটের?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **What is the difference between stateful DHCPv6 and stateless DHCPv6?** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 840-841 (ET: N/A)]*
- **What is DHCPv6?** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 841 (ET: N/A)]*
- **Explain IPv6 link local address and multicast address.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 843 (ET: N/A)]*
- **Write down the difference between IPv4 and IPv6.** *[BREB Assistant Junior Engineer (IT) 2019 compact it 1122-1123 (ET: BREB)]*
- **How many bits for IPv6? Write an example IPv6?** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1150 (ET: KUET)]*

## DHCP & APIPA (10, 13)

### What is DHCP?
**DHCP (Dynamic Host Configuration Protocol)** is a **client-server** protocol that **automatically gives IP addresses and other network settings** to devices. Without it, an administrator would type these settings on every device by hand.

DHCP hands out four main things (GfG):
1. A unique **IP address**.
2. The **subnet mask** (which part is network, which is host).
3. The **default gateway** (router IP to leave the local network).
4. The **DNS server** address (to turn names into IPs).
Plus extras such as lease time, domain name, NTP server.

So the classic MCQ *"___ is a client-server program that provides an IP address, subnet mask, IP address of a router and IP address of a name server to a computer"* → **DHCP**.

- Layer: **Application layer**. Transport: **UDP**. **Port 67 = server, port 68 = client.** (Answer to *"DHCP uses UDP port ___ for sending data to the server"* → **67**.)
- DHCP grew out of the older **BOOTP** (Bootstrap Protocol) and uses the same ports and packet format (not from GfG).

**Analogy:** a hotel reception. You arrive (Discover), the receptionist offers room 205 (Offer), you say "I'll take 205" (Request), and you get the key card for 3 nights (ACK + lease). When you leave early you hand the key back (Release).

### Why is a DHCP server needed? (disadvantages of manual IP)
Problems with manual (static) IP on every PC:
- Time-consuming on hundreds of PCs; every change (new DNS, new gateway) must be repeated everywhere.
- **Typing mistakes** → wrong mask/gateway → no connectivity.
- **Duplicate IP conflicts** when two people pick the same address.
- **Address waste** — addresses of retired or travelling laptops stay "used".
- Hard for mobile users moving between networks.
DHCP removes all of these: central management, no duplicates, address reuse through leases. That is why *"What can greatly reduce TCP/IP configuration problems?"* → **a DHCP server**.

**Benefits of a dedicated DHCP server:** one central place to manage scopes, reservations and options; reliable (not dependent on a home router); logging/audit of who got which IP; can serve many subnets through relay agents; supports failover and dynamic DNS updates; better security (snooping, filtering).

### Components (GfG)

| Component | Function |
|---|---|
| DHCP server | Manages the service, keeps the IP pool, assigns addresses and settings |
| DHCP client | Any device (PC, mobile, printer, IoT) asking for settings |
| DHCP relay agent | Router/switch feature that forwards DHCP broadcasts to a server in another subnet (Cisco: `ip helper-address`) |
| IP address pool (scope) | Range of addresses available; some **excluded** or **reserved** |
| Lease | Time an address is valid; client must renew it |
| DHCP options | Extra parameters: DNS, domain name, NTP servers |
| Default gateway | Router IP for reaching other networks |
| DNS servers | Addresses that resolve names to IPs |

**Reservation:** a fixed IP inside the scope tied to a device's **MAC address** — the device still uses DHCP but always gets the same IP. Used for **printers, servers, network devices** (anything others must find at a known address). So *"a reserved set of IPs in a DHCP scope is commonly assigned to"* → **printers / servers**.

### Three ways DHCP allocates addresses (not from GfG)
- **Automatic (permanent):** server gives an address forever.
- **Dynamic:** address given for a **lease** time, then reused — the normal method.
- **Manual (reservation/static mapping):** admin binds MAC → IP.

### The DORA process (4 messages)
1. **Discover:** a new device **broadcasts** "is there a DHCP server?". It broadcasts because it does not know any server yet and has no IP. Source IP `0.0.0.0`, destination `255.255.255.255`, UDP 68 → 67. So *"DHCP discover message is of which type?"* → **broadcast** (client → server).
2. **Offer:** a server replies with an available IP (in the `yiaddr` field) and options (mask, gateway, DNS, lease time), plus its own **server identifier**. Broadcast or unicast.
3. **Request:** the client picks one offer and **broadcasts** a request naming that server. This tells the chosen server to allocate it and tells **other servers to withdraw** their offers.
4. **Acknowledge (ACK):** the chosen server confirms and gives the full configuration. Only now does the client use the address (it may first send an ARP probe to be sure nobody else has it).

![Step 1 DHCP DISCOVER: the client broadcasts with destination MAC FFFFFFFFFFFF, source IP 0.0.0.0 and destination IP 255.255.255.255](images/dhcp-1-discover.webp)

![Step 2 DHCP OFFER: the server offers an IP address to the client](images/dhcp-2-offer.webp)

![Step 3 DHCP REQUEST: the client requests the specific offered IP address](images/dhcp-3-request.webp)

![Step 4 DHCP ACK: the server confirms and assigns the IP address](images/dhcp-4-ack.webp)

*The four steps spell **DORA — Discover, Offer, Request, Acknowledge**. Read the address box in the first picture carefully, because that is what gets examined: the client has no address yet, so it sends from **source IP 0.0.0.0** to **destination 255.255.255.255** with destination MAC **FF:FF:FF:FF:FF:FF** — a full broadcast. The server **offers** an address, the client **requests** that specific one (broadcast again, which is how the *other* DHCP servers learn their offers were refused and can release them), and the server **acknowledges**, handing over the IP, subnet mask, default gateway, DNS servers and the **lease time**. DHCP runs over **UDP ports 67 (server) and 68 (client)**, and because DISCOVER is a broadcast it cannot cross a router — that is why remote subnets need a **DHCP relay agent**. If no server answers at all, the host falls back to **APIPA, 169.254.x.x**. (Diagrams: GeeksforGeeks, "Dynamic Host Configuration Protocol (DHCP)".)*
The four messages spell **DORA**. After the ACK the device uses the IP until the lease ends, then renews it.

**Timing diagram (ASCII) for written answers**
```
Client (port 68)                      Server (port 67)
  |---- DHCPDISCOVER (bcast) -------->|   t0
  |<--- DHCPOFFER ---------------------|   t1
  |---- DHCPREQUEST (bcast) --------->|   t2
  |<--- DHCPACK -----------------------|   t3  -> IP bound, lease starts
  |        ... 50% of lease (T1) ...   |
  |---- DHCPREQUEST (unicast renew) ->|
  |<--- DHCPACK (lease extended) ------|
  |        ... at shutdown ...         |
  |---- DHCPRELEASE ----------------->|
```

### Lease renewal (not from GfG — standard RFC 2131 timers)
- At **T1 = 50 %** of the lease the client **unicasts** a REQUEST to the same server to renew.
- If no answer, at **T2 = 87.5 %** it **broadcasts** a REQUEST to any server (rebinding).
- If the lease expires without renewal, the client must stop using the IP and start DORA again.
- Example: lease = 8 days → renew at 4 days, rebind at 7 days.

### Other DHCP messages (GfG)
- **NAK:** server says the requested IP is invalid (outside scope, already used, or client moved to another network) → client restarts DORA.
- **Decline:** client says the offered IP is already in use (found by an ARP probe / gratuitous ARP) → server marks it unavailable.
- **Release:** client returns its IP before the lease ends (shutdown, `ipconfig /release`).
- **Inform:** a device with a static IP asks only for options like DNS; server answers with ACK containing options only.

### Packet fields (GfG)

| Field | Size | Purpose |
|---|---|---|
| Hardware length | 8 bits | MAC length (6 for Ethernet) |
| Hop count | 8 bits | Number of relay hops |
| Transaction ID | 32 bits | Matches requests and replies |
| Number of seconds | 16 bits | Time since client started |
| Flags | 16 bits | Ask for a broadcast reply |
| Client IP (`ciaddr`) | 4 bytes | Client's current IP (0 if none) |
| Your IP (`yiaddr`) | 4 bytes | IP offered/assigned by the server |
| Server IP (`siaddr`) | 4 bytes | Server's IP |
| Gateway IP (`giaddr`) | 4 bytes | Relay agent's IP |
| Client hardware address | 16 bytes | Client MAC |
| Server name | 64 bytes | Optional host name |
| Boot file name | 128 bytes | For diskless clients |
| Options | Variable | Mask, router, DNS, lease time, message type … |

### DHCP relay — server in another subnet
DHCP Discover is a broadcast, and **routers do not forward broadcasts**. So a router interface is configured as a **relay agent**: it catches the broadcast, puts its own IP in `giaddr`, and **unicasts** it to the DHCP server. The server uses `giaddr` to pick the right scope.
```
interface GigabitEthernet0/1
 ip helper-address 10.0.0.5      ! forward DHCP broadcasts to server 10.0.0.5
```

### Windows/Linux commands (not from GfG)
- `ipconfig /all` — show IP, DHCP server, lease times. `ipconfig /release` — give the IP back. `ipconfig /renew` — run DORA again.
- Linux: `dhclient -r` (release), `dhclient eth0` (request).

### Extra features (GfG)
**Failover** (two servers share leases; if one fails the other continues), **dynamic DNS updates** (A/PTR records updated automatically), **audit logging** of lease events.

### Advantages and disadvantages
- **Advantages:** no manual typing, no duplicate IPs, central and easy management, efficient reuse of addresses, fast setup of new devices, easy mobility.
- **Disadvantages:** addresses can change (bad for servers), the DHCP server is a single point of failure (unless failover), **no built-in authentication**.
- **Attacks (GfG):** *DHCP starvation* (flood requests with fake MACs to use up the pool), *rogue DHCP server* (fake server gives wrong gateway/DNS), *man-in-the-middle* through an attacker-controlled gateway, *DNS misuse* (malicious DNS option for phishing). **Defences:** DHCP snooping on switches (accept server replies only on trusted ports), port security or rate limiting, IP/MAC filtering and log monitoring.

### DHCP vs static IP

| Point | DHCP | Static IP |
|---|---|---|
| Assignment | Automatic, dynamic | Manual, fixed |
| Duration | Temporary (lease) | Permanent |
| Effort | Low | High |
| Address | Can change | Always the same |
| Errors / conflicts | Avoided by the server | Typing mistakes and duplicates possible |
| Best for | Laptops, phones, general office PCs | Servers, printers, routers |
| Problems | Less predictable, needs a server | Manual errors, address waste, more admin work |

### APIPA (Automatic Private IP Addressing)
**APIPA** is a Windows feature: if a device **cannot get an address from a DHCP server**, it gives **itself** an address from the **link-local** block that the IETF reserved: **`169.254.0.1 – 169.254.255.254`, mask `255.255.0.0` (/16)**.

**How it works (GfG):**
1. Device tries to contact a DHCP server.
2. No server answers → APIPA activates.
3. Device picks a random address in 169.254.x.x and uses **ARP** to check nobody else has it.
4. It can now talk to other APIPA devices **on the same local link** only — **no default gateway, no Internet**.
5. It keeps checking for a DHCP server **every 5 minutes**.
6. When a DHCP server appears, DHCP replaces the APIPA address.

- **Advantages:** DHCP backup, simple peer-to-peer local communication, no manual setup, **troubleshooting signal** — seeing `169.254.x.x` means "DHCP is not working".
- **Disadvantages:** no gateway → no Internet or other subnets, may reduce performance, only for small/local use.
- IPv6 equivalent: the always-present link-local address `fe80::/10`.

### The "two offices both using 192.168.0.0/24" problem
Two offices each used DHCP scope `192.168.0.0/24` (254 hosts). After merging into one network there are IP conflicts and too few addresses. The most cost-effective fix is **not new hardware** but **re-addressing**: e.g. **change the subnet mask to /23 (255.255.254.0)**, giving `192.168.0.0/23` = 510 hosts in one larger scope (or give each office its own different range such as 192.168.0.0/24 and 192.168.1.0/24 with routing). Update the DHCP scope accordingly.

### DHCP vs DNS — two services needed to get online by name
DHCP gives IP settings to a device; DNS turns names into IPs. Both are Application layer services and both use UDP (DHCP 67/68, DNS 53). *"Which two services are required for a dynamic IP and Internet access using domain names?"* → **DHCP and DNS**.

### Common exam traps & quick MCQ facts
- DHCP = **Dynamic Host Configuration Protocol**.
- DHCP uses **UDP 67 (server) / 68 (client)**; application layer.
- DORA = Discover, Offer, Request, Acknowledge.
- **Discover is a broadcast** (0.0.0.0 → 255.255.255.255); Request is also broadcast during first allocation.
- Server dynamically assigning IPs in a LAN = **DHCP server**.
- Reserved addresses in a scope → printers, servers.
- APIPA range = **169.254.0.0/16**; means DHCP failure; no gateway.
- Relay agent puts its IP in **giaddr**; Cisco command `ip helper-address`.
- Lease renew at **50 %** (T1), rebind at **87.5 %** (T2).
- DHCP has no built-in authentication → starvation / rogue server attacks → **DHCP snooping**.
- DHCP replaced BOOTP; for IPv6 → **DHCPv6** (ports 546/547).
- `ipconfig /release` and `/renew` control the lease on Windows.

### How to answer the previous questions
- **"Protocol that assigns/dynamically assigns IP addresses" / "DHCP is–" / "DHCP means"** → DHCP, Dynamic Host Configuration Protocol.
- **"Client-server program that provides IP, mask, router IP, name server IP"** → DHCP.
- **"Server to dynamically assign IPs to PCs in a LAN"** (MCQ and written) → DHCP server.
- **"What can greatly reduce TCP/IP configuration problems"** → DHCP server.
- **"DHCP discover message type"** → broadcast.
- **"Reserved IPs in a DHCP scope assigned to"** → printers/servers (devices needing a fixed address).
- **"Two offices with 192.168.0.0/24 ran out of addresses"** → change mask to /23 (or re-address one office) — the cheap fix.
- **Written: "What is DHCP / DHCP in networking / DHCP কী"** → definition + 4 things it gives + ports.
- **Written: "How does DHCP work" / "message flow with timing diagram"** → DORA steps + mermaid + ASCII timing diagram + lease renewal.
- **Written: "Short notes on DHCP and SMTP"** → DHCP summary here + SMTP from the Email topic.
- **Written: "Two services for dynamic IP and domain names"** → DHCP and DNS.
- **Written: "DHCP server and why needed" / "benefits of a dedicated DHCP server"** → "Why needed" and "benefits" lists (IPv6 benefits → IPv6 topic).
- **Written: "What is APIPA"** → APIPA section.
- **Written: "DHCP uses UDP port ___ for sending data to the server"** → 67.
- **Written: "Disadvantages of manual IP; name dynamic IP protocol; how DHCP works"** → manual-IP problems + DHCP + DORA.

*Source (GfG): dynamic-host-configuration-protocol-dhcp, dynamic-host-configuration-protocol-dhcp-vs-static-ip-assignment, what-is-apipa-automatic-private-ip-addressing — https://www.geeksforgeeks.org/computer-networks/dynamic-host-configuration-protocol-dhcp/ , https://www.geeksforgeeks.org/what-is-apipa-automatic-private-ip-addressing/*

**Previous MCQ questions:**
- **Which protocol assigns IP address to the client connected in the internet?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*
- **DHCP is–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*
- **_______ is a client-server program that provides and IP address, subnet mask, IP address of a router, and IP address of a name server to a computer.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*
- **Which protocol dynamically assigns IP addresses in a TCP/IP network?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 175 (ET: N/A)]*
- **DHCP means?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **Which server can you use to dynamically assign IP addresses to the PCs in a LAN?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*
- **What can greatly reduce TCP/IP configuration problem?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*
- **DHCP discover message টি কোন ধরনের?** *[BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*
- **A reserved set of IP addresses in a DHCP scope is commonly assigned to which of the following network devices?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*
- **Two networks in different offices have been using DHCP set up for 192.168.00/24. After consolidating the offices networks, they have run out of IP Addresses. Which of the following is the MOST cost effect solution?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*

**Previous Written questions:**
- **What is DHCP?** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*
- **Which server can be used to dinamically assign IP address to the PCs is a LAN?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*
- **Explain how do DHCP work?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 565 (ET: N/A)], [BREB Assistant Programmer (AP) 21.02.2025 compact it 1335 (ET: N/A)]*
- **Write short notes on DHCP and SMTP.** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1227 (ET: N/A)]*
- **What is the DHCP in computer networking?** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 405 (ET: N/A)]*
- **Which two services are required to enable a computer to receive dynamic IP address and access internet using domain names?** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 634 (ET: N/A)]*
- **What is DHCP Server and why it is needed in a computer network.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 670 (ET: N/A)]*
- **(b) Explain the message flow between a DHCP server and client. Show necessary timing diagram.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 799 (ET: N/A)]*
- **What is APIPA?** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 840 (ET: N/A)]*
- **What do you mean by DHCP server? Explain the benefits of using dedicated DHCP server. Briefly describe the main benefits of using IPv6 protocol.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 914 (ET: N/A)]*
- **১৬. DHCP uses UDP port _____ for sending data to the server.** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 942 (ET: N/A)]*
- **DHCP কি? DHCP কিভাবে কাজ করে লিখুন।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1043 (ET: DPI)]*
- **Write the disadvantage of manual IP. Name the protocol of dynamic IP assigning. DHCP how works?** *[BTCL Assistant Manager (Technical) 2017 compact it 1255 (ET: N/A)]*

## Multiplexing (FDM, TDM, WDM) (5, 17)

### What is multiplexing?
Multiplexing **combines many signals into one signal over a shared medium**. GfG says it in one line: **"multiple sources but one link."** A **MUX (multiplexer)** joins the signals at the sender and a **DEMUX (demultiplexer)** separates them at the receiver. It uses the bandwidth well and increases capacity.

- **MUX:** takes **n input lines** and gives **1 output line**.
- **DEMUX:** takes **1 input line** and gives **n output lines**, sending each signal to its own destination.
- Without multiplexing, every pair of devices would need its own cable. With a MUX, all devices connect to one MUX and share one line, so wiring and I/O ports are reduced.

**Real-life analogy:** a highway with many lanes (FDM = each car gets its own lane all the time), or a single-lane bridge with traffic lights (TDM = each direction gets the whole bridge for a short turn).

Uses (GfG):
- **Telephone:** many calls on one line.
- **Internet / data networks:** data of many users on one line.
- **Satellite:** many signals on one transponder bandwidth.
- **Resource optimization:** best use of limited bandwidth.

So the MCQ *"A device that allows one of several analog or digital input signals to be selected and transmits the selected input into a single medium"* → **Multiplexer (MUX)**. And *"What technique allows simultaneous transmission of multiple signals across a single data link?"* → **Multiplexing**.

![Multiplexing concept diagram: n input lines enter a MUX block on the left, a single link labelled '1 link, n channels' carries them across, and a DEMUX block on the right splits them back into n output lines](images/multiplexing-mux-demux.png)

*The idea behind every multiplexing scheme in one picture: **n separate inputs share one physical link, then are separated again at the far end**. FDM gives each input its own frequency band, TDM gives each its own time slot, and WDM gives each its own wavelength of light on a fibre — but the MUX/DEMUX shape above stays the same in all three. (Diagram: GeeksforGeeks, "Types of Multiplexing in Data Communications".)*
Three inputs share one link and are separated again at the far end.

### Main types at a glance

| Type | What is divided | Signal | Example |
|---|---|---|---|
| FDM | Frequency (bandwidth) | Analog | AM/FM radio, TV, 1G phones |
| TDM | Time | Digital (mainly) | T-1, E-1, ISDN, GSM slots |
| WDM | Light wavelength | Optical | Fibre backbone, ISP, data centre |
| CDM / CDMA | Codes | Digital | CDMA mobile phones |
| OFDM | Many close orthogonal sub-carriers | Digital | Digital radio (DAB), Wi-Fi, 4G (not all from GfG) |
| SDM | Space (separate paths) + FDM/TDM ideas | Both | Some passive optical networks |

### 1. FDM – Frequency Division Multiplexing
- The bandwidth of the medium is divided into many **frequency channels**. Each signal gets its own frequency band. All signals travel **at the same time**.
- Each signal **modulates a different carrier frequency**. So the MCQ *"A number of signals can be carried simultaneously if each signal is modulated onto a different carrier frequency"* → **FDM**.
- **Guard bands** (unused strips) separate the channels to stop **cross-talk** (interference between neighbour channels).
- Used with **analog** signals: AM/FM radio, TV broadcasting, first-generation mobile phones.

**How FDM works (step by step):**
1. Each input signal (say a voice of 0-4 kHz) is given a carrier, e.g. 20 kHz, 24 kHz, 28 kHz.
2. Each signal modulates its carrier, so it moves up to its own band.
3. The modulated signals are added together into one composite signal and sent.
4. At the receiver, **band-pass filters** pick each band out.
5. Each band is demodulated back to the original signal.

**Advantages (GfG):** simple modulation, many signals at the same time, no time synchronisation needed, works well with analog.
**Disadvantages (GfG):** cannot use the full cable capacity (guard bands waste some), bands must not overlap, prone to cross-talk, limited number of channels.

#### FDM bandwidth formula
`Minimum link bandwidth = (N × channel bandwidth) + ((N − 1) × guard band)`
- `N` = number of channels.
- `N − 1` = number of guard bands (a guard band sits **between** two channels, so 5 channels need **4** guard bands).

**Worked example 1 (guard band 10 kHz):** 5 channels × 100 kHz = 500 kHz. Guard bands = 4 × 10 = 40 kHz. **Total = 540 kHz.**

**Worked example 2 (guard band 5 kHz):** 5 × 100 = 500 kHz. 4 × 5 = 20 kHz. **Total = 520 kHz.**

**Worked example 3 (reverse):** a 700 kHz link carries 6 channels with 10 kHz guard bands. Channel bandwidth = (700 − 5 × 10) / 6 = 650 / 6 ≈ **108.3 kHz**.

### 2. TDM – Time Division Multiplexing
- All signals use the **same frequency but at different times**. GfG: *"each user periodically gets the entire bandwidth for a small burst of time."*
- Each connection gets a **time slot**. One round of slots from all inputs is called a **frame**.
- Used for **digital** signals. So *"Which multiplexing technique transmits digital signals?"* → **TDM**.

**How TDM works (step by step):**
1. The MUX looks at input 1, takes one unit (bit / byte / character), puts it in slot 1.
2. It moves to input 2, then input 3 ... in **round-robin** order (like a rotating switch).
3. After the last input, one **frame** is complete; sync (framing) bits may be added at the start.
4. The frames go out on the high-speed link one after another.
5. The DEMUX, which is in sync with the MUX, sends slot 1 to output 1, slot 2 to output 2, and so on.

```
Input A: A1 A2 A3          Frame 1     Frame 2     Frame 3
Input B: B1 B2 B3   MUX →  [A1 B1 C1] [A2 B2 C2] [A3 B3 C3]  → DEMUX
Input C: C1 C2 C3
```

#### Types of TDM
- **Synchronous TDM:** every input has a **fixed slot in every frame**, even if it has no data. Empty slots waste capacity. Number of slots per frame = number of inputs. Needs **synchronisation (framing) bits** at the start of each frame. Examples: **T-1, E-1, ISDN**.
- **Statistical (asynchronous) TDM:** slots are given **only to inputs that have data**. No empty slots, so capacity is fully used. Each slot must carry the **address** of its data. Number of slots per frame is **less than** the number of inputs. Uses buffering.
- **Interleaving TDM:** a rotating switch at each end takes units in turn (bit, byte or character interleaving).

#### Synchronous TDM vs Statistical TDM (GfG table)

| Aspect | Synchronous TDM | Statistical TDM |
|---|---|---|
| Slot allocation | Fixed, predetermined | Dynamic, only on demand |
| Slots per frame | = number of input lines | < number of input lines |
| Empty slots | Yes (wasted) | No |
| Synchronisation bits | Needed | Not needed |
| Addressing | Not needed (position tells owner) | Each slot carries an address |
| Buffering | Not used | Used (queues) |
| Latency | Low, predictable | Can increase at peak |
| Complexity | Simple | More complex |

#### TDM formulas (synchronous)
Let `n` = number of inputs, each input rate `R`, unit = `k` bits per slot.
- **Input unit duration** = `k / R` (e.g. 1 bit at 1 kbps = 1 ms).
- **Frame duration** = input unit duration (one frame carries one unit from each input).
- **Frame rate** = `1 / frame duration` = `R / k` frames per second.
- **Output bit rate** = `n × R` (+ sync bits × frame rate if sync bits exist).
- **Output unit (slot) duration** = input unit duration / `n`.
- **Rate given frames and slot size:** `rate = frames per second × bits per slot` (per input).

**Worked example A:** link sends 4000 frames/s, each slot has 8 bits → rate of one input = 4000 × 8 = **32 kbps**.

**Worked example B (Forouzan-style figure, not from GfG):** 4 inputs, each 1 kbps, unit = 1 bit.
- (a) Input bit duration = 1 / 1000 = **1 ms**.
- (b) Output bit duration = 1 ms / 4 = **250 µs**.
- (c) Output bit rate = 4 × 1 kbps = **4 kbps**.
- (d) Output frame rate = **1000 frames/s** (same as input unit rate).

**Worked example C (character interleaving + sync bit, not from GfG):** 4 sources, each 250 characters/s, 1 sync bit per frame.
- (a) Data rate of each source = 250 × 8 = **2000 bps = 2 kbps**.
- (b) Duration of each character in a source = 1 / 250 = **4 ms**.
- Frame rate = 250 frames/s; frame duration = 4 ms.
- Bits per frame = 4 × 8 + 1 = **33 bits**; link rate = 33 × 250 = **8250 bps**.

**Worked example D (TDMA with sync bits, not from GfG):** 8 pairs, each sampled at 8 kHz, 16 bits/sample, 2 sync bits per frame.
- Bits per frame = 8 × 16 + 2 = **130 bits**.
- Frames per second = 8000 (one sample per source per frame).
- Line rate = 130 × 8000 = **1,040,000 bps = 1.04 Mbps**.

#### Pulse stuffing (bit padding)
When inputs have different but close rates, the MUX adds dummy bits to the slower input so all look equally fast (not from GfG).
**Example:** 190 kbps and 180 kbps, no sync bits. Stuff the 180 kbps channel up to 190 kbps.
- (a) Frame size = 1 bit from each channel = **2 bits**.
- (b) Frame rate = **190,000 frames/s**.
- (c) Frame duration = 1 / 190,000 ≈ **5.26 µs**.
- (d) Data rate = 2 × 190,000 = **380 kbps**.

#### Circuit transfer time in a TDM network (Kurose-style, not from GfG)
`slot rate = link rate / number of slots`
`transfer time = setup time + (file size / slot rate)`

**Example E:** rate 1.536 Mbps, 32 slots, file 960,000 bits, setup 800 ms.
- Slot rate = 1,536,000 / 32 = 48,000 bps.
- Transmission = 960,000 / 48,000 = 20 s.
- **Total = 20 + 0.8 = 20.8 s.**

**Example F:** 2 files × 500,000 bits, 16 slots, 1.5 Mbps, 30 ms setup, no propagation delay.
- Slot rate = 1,500,000 / 16 = 93,750 bps.
- Both files on the same circuit: 1,000,000 / 93,750 = 10.667 s → **total ≈ 10.697 s**.
- (If each file had its own circuit in parallel: 500,000 / 93,750 = 5.333 s + 0.03 = 5.363 s.) Always state your assumption.

### 3. T-carrier and E-carrier hierarchy
**T-1 frame:** 24 voice channels × 8 bits + 1 framing bit = **193 bits per frame**. A voice channel is sampled 8000 times/s, so there are **8000 frames/s**.
`T-1 rate = 193 × 8000 = 1,544,000 bps = 1.544 Mbps` (user data = 24 × 64 kbps = 1.536 Mbps; framing = 8 kbps).

| Line | Voice channels | Rate | Notes (not from GfG) |
|---|---|---|---|
| DS-0 | 1 | 64 kbps | one PCM voice |
| T-1 (DS-1) | 24 | 1.544 Mbps | North America, Japan |
| T-2 (DS-2) | 96 | 6.312 Mbps | 4 × T-1 |
| T-3 (DS-3) | 672 | 44.736 Mbps | 28 × T-1 |
| T-4 (DS-4) | 4032 | 274.176 Mbps | 6 × T-3 |
| E-1 | 30 (+2 control) | 2.048 Mbps | Europe, Bangladesh (32 × 64 kbps) |

**Design example (T-carrier for an office, not from GfG):** 1000 lines now, +100 per year, life 15 years.
1. Lines needed at end of life = 1000 + 100 × 15 = **2500**.
2. Using T-1 (24 channels): 2500 / 24 = 104.17 → **105 T-1 lines**.
3. Or using T-3 (672 channels): 2500 / 672 = 3.72 → **4 T-3 lines** (= 2688 channels, 188 spare).
4. Mention: each voice = 64 kbps PCM, 8000 frames/s; total traffic ≈ 2500 × 64 kbps = 160 Mbps.

### 4. WDM – Wavelength Division Multiplexing
- The **optical version of FDM**. Many light signals with different **wavelengths (colours, "lambdas")** share one optical fibre. At the receiver a demultiplexer (a prism / grating) splits them again.
- How it works (GfG): each signal on its own wavelength → combined into one fibre → separated by wavelength at the far end → routed to its destination.
- Used in telecom, cable TV, ISPs and data centres for high-speed long-distance links.
- **DWDM (Dense WDM):** about **80 channels**, spacing **0.8 nm or less**, very high capacity.
- **CWDM (Coarse WDM):** up to about **18 channels**, spacing **20 nm**, cheaper.
- **WDM advantages over TDM (GfG):** higher data rate and capacity, lower power, less complex equipment, easy upgrade.

### 5. CDM / CDMA – Code Division
Every signal has a **unique code** and all signals use the **same time and the same frequency**. The receiver uses the code to pull out its own signal. Used in CDMA phones and 3G (see Spread Spectrum topic). GfG notes it improves security because only the right code can decode.

### 6. OFDM and SDM (GfG, short)
- **OFDM:** like FDM but uses many closely spaced, overlapping but **orthogonal** sub-carriers, so no guard band is wasted. Used in digital radio (DAB, DRM), satellite radio, wired data; also Wi-Fi and 4G LTE (not from GfG).
- **SDM (Space Division):** uses separate physical paths (or mixes FDM and TDM ideas); used in some passive optical networks.

### FDM vs TDM vs WDM (GfG table)

| Point | FDM | TDM | WDM |
|---|---|---|---|
| Full name | Frequency Division Multiplexing | Time Division Multiplexing | Wavelength Division Multiplexing |
| Signal type | Analog (needs guard band) | Digital and analog | Optical |
| Sharing by | Frequency band | Time slot | Light wavelength |
| Timing | All at once | One after another | All at once |
| Guard | Guard band | Guard time / sync bits | Wavelength spacing |
| Interference | Cross-talk possible | Little (needs sync) | Very low |
| Used in | Radio, TV | GSM, SDH, T-1 | Long-distance high-capacity fibre |

### FDM vs TDM (short answer form)

| FDM | TDM |
|---|---|
| Shares frequency | Shares time |
| Signals sent simultaneously | Signals sent one by one in slots |
| Mainly analog | Mainly digital |
| Needs guard bands | Needs synchronisation (framing) bits |
| Circuit complex (filters, carriers) | Circuit simpler |
| More cross-talk | Less cross-talk |

### FDMA vs TDMA vs CDMA (multiple access)
These share a channel among **different users** in different places (mobile phones).

| Point | FDMA | TDMA | CDMA |
|---|---|---|---|
| Shares | Frequency bands | Time slots | Codes (both time and frequency) |
| Data rate | Low | Medium | High |
| Synchronisation | Not required | Required | Not required |
| Signal | Continuous | Burst | Digital |
| Flexibility | Limited | Moderate | High |
| Example | 1G AMPS | 2G GSM | 3G / IS-95 |

**TDM vs TDMA:**

| TDM | TDMA |
|---|---|
| Multiplexing technique at one place (one MUX combines local signals) | Multiple **access** technique: separate users in different places share a channel |
| Signals combined physically at the MUX | Each user transmits in its own burst through the air |
| Used in T-1/E-1, SDH backbone | Used in GSM (8 slots per carrier) |
| Synchronisation inside one device | Synchronisation among all mobile stations + guard times |

### Advantages and disadvantages of multiplexing (GfG)
**Advantages:**
- Efficient bandwidth use; one line instead of many.
- More data sent at the same time.
- Scalable: new streams can be added without new cables.
- Flexible: TDM, FDM, WDM, CDM for different needs.
- Cost-effective infrastructure.

**Disadvantages:**
- Synchronisation of many streams is hard (risk of errors).
- Extra latency from MUX/DEMUX processing.
- Signal degradation over long distance (needs repeaters).
- More complex resource management.
- **Single point of failure:** if the MUX fails, all channels fail.

### Common exam traps & quick MCQ facts
- MUX = n inputs → 1 output; DEMUX = 1 input → n outputs.
- 5 channels need **4** guard bands, not 5.
- FDM → analog; TDM → digital; WDM → optical (light).
- "Different carrier frequency for each signal" → **FDM**.
- WDM is the optical form of **FDM**, not TDM.
- Synchronous TDM wastes empty slots; statistical TDM carries **addresses**.
- T-1 = 24 channels, 193 bits/frame, 8000 frames/s, **1.544 Mbps**.
- E-1 = 32 slots (30 voice), **2.048 Mbps**.
- One PCM voice channel = 8 bits × 8000 = **64 kbps** (DS-0).
- DWDM ≈ 80 channels at ≤ 0.8 nm; CWDM ≈ 18 channels at 20 nm.
- GSM uses **TDMA + FDMA**; 1G AMPS uses **FDMA**; IS-95 uses **CDMA**.
- OFDM sub-carriers are **orthogonal**, so they may overlap without interference.
- Frame duration in synchronous TDM = duration of one input unit.

### How to answer the previous questions
- **"Device that selects several inputs and sends them on one medium"** → Multiplexer (MUX).
- **"4000 frames/s, 8 bits per slot, TDM rate?"** → 4000 × 8 = 32 kbps.
- **"5 channels × 100 kHz, guard band 5 kHz / 10 kHz"** → 500 + 4 × guard = 520 kHz / 540 kHz. Show the formula and say why 4 guard bands.
- **"Each signal modulated on a different carrier frequency"** → FDM.
- **"Which technique transmits digital signals?"** → TDM.
- **"Differentiate TDM, FDM, WDM; how TDM works" / "types of multiplexing"** → give the 3-way table, then the 5-step TDM process + frame sketch, then sync vs statistical TDM.
- **"Technique for simultaneous transmission over one link"** → Multiplexing (define MUX/DEMUX, list types).
- **"FDM vs TDM" (Bangla too)** → use the short FDM vs TDM table.
- **"Show T-1 = 1.544 Mbps"** → 24 × 8 + 1 = 193 bits; × 8000 = 1.544 Mbps.
- **"Design a T-carrier TDM system for 1000 + 100/year for 15 years"** → 2500 lines → 105 T-1 or 4 T-3; explain 64 kbps per voice and T-1 frame.
- **"TDM vs TDMA"** → use the TDM vs TDMA table.
- **"TDMA, 8 pairs, 8 kHz, 16 bits, 2 sync bits"** → (8 × 16 + 2) × 8000 = 1.04 Mbps.
- **"Pulse stuffing 190 / 180 kbps"** → frame 2 bits, 190,000 frames/s, 5.26 µs, 380 kbps.
- **"TDM transfer time" (1.536 Mbps, 32 slots, 960000 bits, 800 ms)** → 48 kbps per slot → 20 s + 0.8 s = 20.8 s; same method for 1.5 Mbps / 16 slots / 30 ms → ≈ 10.70 s (state assumption).
- **"4 sources, 250 chars/s, 1 sync bit"** → 2 kbps per source, 4 ms per character (frame = 33 bits, link 8250 bps).
- **"Synchronous TDM figure, unit 1 bit"** → input bit duration = 1/R, output bit duration = 1/(nR), output rate = nR, frame rate = R (e.g. 1 ms, 250 µs, 4 kbps, 1000 frames/s for 4 × 1 kbps).

*Source (GfG): types-of-multiplexing-in-data-communications, frequency-division-and-time-division-multiplexing, difference-between-fdmtdm-and-wdm, difference-between-fdma-tdma-and-cdma — https://www.geeksforgeeks.org/computer-networks/types-of-multiplexing-in-data-communications/ ; https://www.geeksforgeeks.org/computer-networks/difference-between-synchronous-tdm-and-statistical-tdm/ ; https://www.geeksforgeeks.org/multiplexing-channel-sharing-in-computer-network/*

**Previous MCQ questions:**
- **A device that allows one of several analog or digital input signals which are to be selected and transmits input that is selected into a single medium is called-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)]*
- **If link transmits 4000 frames per second and each slot has 8 bits, the transmission rate of circuit of this TDM is _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*
- **Five channels, each with a 100-kHz bandwidth, are to be multiplexed together. What is the minimum bandwidth of the link if there is a need for a guard band of 5 kHz between the channels to prevent interference?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*
- **A number of signal can be carried simultaneously if each signal is modulated that a different carried frequency called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*
- **Which multiplexing technique transmits digital signals?** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*

**Previous Written questions:**
- **Five channels, each with a 100-kHz bandwidth, are to be multiplexed together. What is the minimum bandwidth of the link if there is a need for a guard band of 10 kHz between the channels to prevent interference?** [SO IT 25-07-2026]
- **6.9 Five channels, each with a 100-kHz bandwidth, are to be multiplexed together. What is the minimum bandwidth of the link if there is a need for a guard band of 10 kHz between the channels to prevent interference?** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **Differentiate among TDM, FDM and WDM. How does working process in TDM?** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 511 (ET: MIST)]*
- **Describe the different types of Multiplexing.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 554 (ET: BIBM)]*
- **What technique allows simultaneous transmission of multiple signals across a single data link?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **(খ) FDM এবং TDM এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 615 (ET: N/A)]*
- **Show that the data rate of T-1 carrier is 1.544 Mbps.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **Suppose you are appointed as an Assistant Engineer in a Government organization. The number of telephone connections required for the organization is 1000. The per year increment of telephone connection is 100. Considering the life time of telephone equipment is to be 15 years, design a T-carrier based TDM system for the organization.** *[BPSC (Ministry…
- **Compare between TDM and TDMA techniques.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 676 (ET: N/A)]*
- **Assume a TDMA based communication system having 8 transmission receiver pairs. Each source is sampled at 8KHz. That generates 16bits per sample if two synchronization bits are added to each frame calculate the data rate of TDMA line.** *[BDCCL Assistant Engineer (Network) 2022 compact it 742 (ET: N/A)], [Water Supply and Sewerage Authority (WASA); Assis…
- **Two channels, one with a bit rate of 190kbps and another with a bit rate 180 kbps are to be multiplexed using pulse stuffing TDM with no synchronization bits. Answer the following questions: (a) What is the size of a frame in bits? (b) What is the frame rate? (c) What is the duration of a frame? (d) What is the date rate?** *[RAKUB Maintenance Engineer…
- **What is Multiplexing? Write about Time division Multiplexing.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 870 (ET: N/A)]*
- **(a) Distinguish between Frequency Division Multiplexing (FDM) and Time Division Multiplexing (TDM).** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 888 (ET: N/A)]*
- **TDM math: rate= 1.536 Mbps, message size= 960000, Slot=32, end to end circuit Switch time=800ms, calculate transfer time.** *[Sonali Bank Ltd. Officer IT 2021 compact it 910 (ET: N/A)]*
- **A want to send 2 files the size of each file is 500000 bit's data to B through TDM channel which has slot 16 channel bit rate 1.5 Mbps and 30 millisecond delay time, if no propagation delay; find out time to send the data.** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 925 (ET: CTI)]*
- **We have four sources, each creating 250 characters per second. If the interleaved unit is a character and 1 synchronizing bit is added to each frame. Now find- (a) the data rate of each source. (b) the duration of each character in each source.** *[BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)]*
- **Figure shows synchronous TOM with a data stream for each input and one data stream for the output. The unit of data is 1bit. Find (a) the input bit duration (b) the output bit duration (c) the output bit rate and (d) the output frame rate.** *[Janata Bank Ltd SO ( Assistant Network Engineer) 2020 compact it 1009 (ET: N/A)]*

## Wi-Fi, Bluetooth & WiMAX (14, 7)

### What is a wireless network?
A **wireless network** connects devices using **radio waves (or infrared / microwaves)** instead of cables. Devices send data through the air to an **access point** or directly to each other.
- **Why it exists:** no cabling cost, mobility (laptops, phones), quick setup in places where cables are hard (old buildings, villages, battlefields).
- **Families by range (short → long):** **Bluetooth (PAN, ~10 m) → Wi-Fi (WLAN, ~100 m) → WiMAX (WMAN, up to ~50 km) → Cellular (WWAN, nationwide)**. This order is a favourite written question.

| Technology | IEEE standard | Network type | Typical range | Typical speed |
|---|---|---|---|---|
| Bluetooth | 802.15.1 | PAN | ~10 m (≈30 feet) | ~1-3 Mbps (Classic) |
| Zigbee | 802.15.4 | PAN / sensor | 10-100 m | 250 kbps (not from GfG) |
| Wi-Fi | 802.11 | LAN (WLAN) | ~30-100 m | Mbps to Gbps |
| WiMAX | 802.16 | MAN (WMAN) | up to ~50 km | ~70-75 Mbps |
| Cellular (4G/5G) | 3GPP (not IEEE) | WAN | many km per cell, country-wide | Mbps to Gbps |

### Wi-Fi
**Wi-Fi** is wireless networking that lets devices communicate without cables. It is defined by the **IEEE 802.11** family of standards and works by sending data over radio bands. (Wi-Fi is a brand name of the Wi-Fi Alliance; it is often read as **"Wireless Fidelity"**.) So *"Wi-Fi stands for Wireless ___"* → **Fidelity**. Wi-Fi is a **LAN (WLAN)** technology, used for **wireless Internet / networking**.

**Frequency bands**
- **2.4 GHz:** longest range, lower speed, more interference (microwave ovens, Bluetooth).
- **5 GHz:** much higher speed, less interference, shorter range.
- **6 GHz** (Wi-Fi 6E and later): faster, lower delay, many more channels (59+), good for AR/VR.
Single-band routers use one band; dual-band use 2.4 + 5 GHz; tri-band add 6 GHz.

**IEEE 802.11 standards**

| Standard | Year | Band | Max speed | Wi-Fi name |
|---|---|---|---|---|
| 802.11 | 1997 | 2.4 GHz | 2 Mbps | – |
| 802.11a | 1999 | 5 GHz | 54 Mbps | – |
| 802.11b | 1999 | 2.4 GHz | 11 Mbps | – |
| 802.11g | 2003 | 2.4 GHz | 54 Mbps | – |
| 802.11n | 2009 | 2.4 and 5 GHz | up to 600 Mbps | Wi-Fi 4 |
| 802.11ac | 2014 | 5 GHz | up to 6.9 Gbps | Wi-Fi 5 |
| 802.11ax | 2019 | 2.4 and 5 GHz | up to 9.6 Gbps | Wi-Fi 6 |
| 802.11ax (6E) | 2021 | + 6 GHz | 9.6 Gbps | Wi-Fi 6E |
| 802.11be | 2024 | 2.4, 5, 6 GHz | up to 46 Gbps | Wi-Fi 7 |

802.11b was more successful than 802.11a although slower. 802.11n introduced dual-band and MIMO (multiple antennas).

**Backward compatibility trap:** a network runs at the speed of its **slowest common standard**. A laptop that supports 802.11g/n but never goes above **11 Mbps** is connected to an **802.11b-only router** (11 Mbps is the 802.11b maximum).

**Other 802.11 letters often asked (not from GfG):** 802.11e = QoS, 802.11h = spectrum management for 5 GHz (DFS/TPC, Europe), 802.11i = security (WPA2), 802.11s = mesh.

### 802.11 architecture
- **Station (STA):** any wireless device (laptop, phone).
- **BSS (Basic Service Set):** a group of stations around an **Access Point (AP)**.
  - *Infrastructure BSS:* stations talk through the AP (which bridges to the wired network).
  - *Independent BSS (IBSS, ad hoc):* stations talk directly with **no AP**. So *"wireless network configured without an access point"* → **Ad hoc**.
- **ESS (Extended Service Set):** several BSSs joined by a **distribution system** (wired backbone). Users can **roam** between APs.
- **Access point:** connects the wireless medium to the wired system; works like a bridge at **Layer 2 (Data Link)**.
- **SSID:** the network name broadcast by the AP (not from GfG).
- A **hotspot** is a public place (café, airport) where an AP gives **wireless Internet access**.
- The MAC layer offers services such as association, authentication, distribution, integration and privacy.

![IEEE 802.11 infrastructure network diagram: a Wired Network at the top forms the Distributed System; below it two Access Points each connect wirelessly to two Devices, and the whole collection of both APs and their devices is bracketed as the ESS](images/wifi-infrastructure-bss.png)

*Three terms live in this one picture, and exams ask you to tell them apart. One **AP plus the devices associated with it is a BSS (Basic Service Set)** — that is "infrastructure mode". **Two or more BSSs joined by the distribution system form an ESS (Extended Service Set)**, which is why a laptop can walk across an office and roam from one AP to the next without dropping. The **distribution system** is simply the wired backbone, normally plain Ethernet. If there is **no AP at all** and devices talk directly, that is an **ad-hoc network or IBSS (Independent BSS)**. (Diagram: GeeksforGeeks, "IEEE 802.11 Architecture".)*
Wireless devices reach the Access Point by radio. The AP joins them to the wired network and the Internet.

**Infrastructure vs Ad hoc mode**

| Point | Infrastructure mode | Ad hoc mode |
|---|---|---|
| Access point | Required | Not used |
| Communication | Station → AP → station | Station → station directly |
| Internet access | Easy through AP | Only if one node shares |
| Scale | Large (ESS, roaming) | Small, temporary |
| Example | Office / home Wi-Fi | Two laptops sharing files, battlefield |

**Wi-Fi mesh network:** several cooperating nodes (one main router + satellites) cover the whole home with one SSID and steady throughput. This is the popular answer for *"smooth Wi-Fi for gaming, streaming and smart home devices"* → **Wi-Fi Mesh Network System**.

### Why CSMA/CA in wireless instead of CSMA/CD?
Both are versions of **CSMA (Carrier Sense Multiple Access)**: a device first **senses** the channel and sends only if it is idle.

- **CSMA/CD (Collision Detection)** – wired Ethernet: send, keep listening, and if a collision is detected stop, send a jam signal and back off.
- **CSMA/CA (Collision Avoidance)** – Wi-Fi: try to **avoid** the collision before it happens, because in wireless the collision **cannot be detected** reliably.

Reasons CSMA/CD fails in wireless (GfG):
1. **Hidden terminal problem:** A and C are both in range of B but **not of each other**. Both sense "idle" and send to B. Their frames collide at B, but A and C never notice.
2. A wireless radio usually **cannot transmit and listen at the same time** (its own strong signal drowns the weak incoming one).
3. Signal strength fades fast with distance, so the sender's view of the channel differs from the receiver's view.
4. **Exposed terminal problem:** C hears B sending to A and wrongly waits, even though C could safely send to D.

**How CSMA/CA works (step by step):**
1. Sense the channel. If busy, wait.
2. When idle, wait a short gap called **IFS (Inter-Frame Space)** (not from GfG).
3. Then wait a **random backoff** time from the **contention window**.
4. (Optional) Send **RTS (Request To Send)**; receiver replies **CTS (Clear To Send)**. Nodes that hear the CTS stay silent → solves the hidden terminal.
5. Send the data frame.
6. Receiver sends an **ACK**. No ACK → assume collision → back off and retry.

| Feature | CSMA/CD | CSMA/CA |
|---|---|---|
| Idea | Detect collision after it happens | Avoid collision before it happens |
| Used in | Wired shared Ethernet (802.3) | Wireless LAN (802.11) |
| Collision handling | Stop + jam + back off | Random backoff, RTS/CTS |
| ACK | Not standard | Used to confirm delivery |
| Works with hidden nodes | No | Yes (with RTS/CTS) |

### Bluetooth
**Bluetooth** is a **short-range wireless** technology that lets devices exchange data over radio waves without cables, mainly for simple, low-power, personal connectivity (GfG).
- Standard **IEEE 802.15.1**, band **2.4 GHz ISM (2.400–2.483 GHz)**, modulation **GFSK**, uses **frequency hopping** to avoid interference.
- Range about **10 m (≈ 30 feet)** for common Class 2 devices → a **PAN (Personal Area Network)** device.
- Speed: about **1-3 Mbps** for Classic (older figure 2.1 Mbps).
- Named after the Danish king Harald Bluetooth (not from GfG).

**Versions (GfG):**
- **Bluetooth Classic (BR/EDR):** continuous data and audio streaming (headphones, speakers, keyboards); more power.
- **Bluetooth Low Energy (BLE):** sends small amounts of data now and then, very low power; used in wearables, sensors, IoT, health monitors.

**Bluetooth network architecture (GfG):**
- **Piconet:** **1 master (primary) + up to 7 active slaves (secondaries)**. The master controls the hopping pattern.
- **Scatternet:** several piconets joined because a device belongs to more than one piconet (acts as a bridge).

```
   Piconet 1                 Piconet 2
 S1   S2   S3              S5     S6
   \  |  /                   \   /
     M1 ------- S4 (bridge) ---- M2
   /     \                      |
 S7       S8                    S9
   (M = master, S = slave; S4 is in both piconets → scatternet)
```

**Bluetooth protocol stack (GfG):**

| Layer | Function |
|---|---|
| Radio (RF) | Air interface, modulation, frequency hopping |
| Baseband | MAC-like: connection set-up, addressing, timing |
| Link Manager (LMP) | Authentication, encryption, link management |
| L2CAP | Segmentation, reassembly, multiplexing |
| SDP | Service discovery (what a device can do) |
| RFCOMM | Serial port emulation (cable replacement) |
| OBEX | File and object exchange |

**Advantages:** low cost, easy, no cables, ad hoc pairing, voice + data, low power (BLE), very widely supported.
**Disadvantages:** short range, low speed vs Wi-Fi, 2.4 GHz interference, security risks if pairing is weak, classic piconet has no routing (Bluetooth Mesh adds multi-hop).
**Uses:** wireless headsets, keyboards/mice, car hands-free, file/photo transfer, fitness trackers, medical sensors.

### Bluetooth vs Wi-Fi (GfG)

| Point | Bluetooth | Wi-Fi |
|---|---|---|
| Standard | IEEE 802.15.1 | IEEE 802.11 |
| Range | About 10 m | About 100 m |
| Speed | 2.1 Mbps | Up to 600 Mbps (older figure) |
| Frequency | 2.400–2.483 GHz | 2.4 GHz and 5 GHz |
| Security | Lower | Better (WPA2/WPA3) |
| Power | Low | High |
| Use | Pairing personal devices | Internet and networking |
| Modulation | GFSK | OFDM, QAM |
| Devices | Few connections | Many devices |
| Needs | Bluetooth adapter | Router + adapter |
| Network type | PAN | LAN |

### WiMAX
**WiMAX (Worldwide Interoperability for Microwave Access)** is based on **IEEE 802.16**. It is called "Wi-Fi on steroids" because it gives more speed and coverage. It is a **MAN** technology.
- **Range up to 50 km**, **speed up to 70–75 Mbps**, works even without line of sight.
- **Layers:** *Physical* (frequency, sync, encoding; uses QPSK, 16-QAM, 64-QAM), *MAC* (point-to-multipoint, based on CSMA/CA), *Convergence* (converts upper-layer data units to MAC units).

**How WiMAX works (step by step):**
1. The ISP connects a **WiMAX base station (tower)** to its wired backbone (fibre).
2. The tower covers a large area (several km, up to ~50 km).
3. Customer equipment (an outdoor/indoor **CPE**, a USB dongle or built-in WiMAX card) talks to the tower.
4. **Non-line-of-sight (NLOS)** mode: lower frequency, signal bends around obstacles — for normal users.
5. **Line-of-sight (LOS)** mode: dish antenna pointed at the tower, higher frequency, more speed — used for backhaul between towers.
6. The base station schedules who sends when (point-to-multipoint MAC), so QoS can be given.
(Steps 3-6 partly not from GfG.)

- **Advantages:** wide coverage (good for rural areas), high rates, scalable, international standard, cost-effective. **Limitations:** meant for fixed or nomadic use, not fast mobility; interference, eavesdropping and jamming risks; few devices; poor penetration through obstacles.
- **Uses:** broadband access, wireless backhaul, public safety, smart grids, telemedicine, VoIP, video surveillance. In Bangladesh, **Banglalion** and **Qubee** gave WiMAX Internet (not from GfG).

### Wi-Fi vs WiMAX

| Point | Wi-Fi | WiMAX |
|---|---|---|
| Standard | IEEE 802.11 | IEEE 802.16 |
| Network | WLAN | WMAN |
| Range | ~30-100 m | up to ~50 km |
| Speed | Mbps to Gbps (newer) | ~70-75 Mbps |
| MAC | CSMA/CA (contention) | Scheduled, point-to-multipoint |
| QoS | Weak (802.11e adds) | Built-in |
| Spectrum | Unlicensed 2.4/5/6 GHz | Licensed and unlicensed (2-66 GHz) |
| Mobility | Good inside a building | Fixed / nomadic |
| Device support | Huge | Few |

### Cellular network (short)
A **cellular network** divides a big area into small **cells**, each with a **base station (BTS / eNodeB / gNodeB)**. Neighbouring cells use different frequencies; far cells **reuse** them. A moving phone is passed from cell to cell by **handoff**. Generations: 1G analog (FDMA) → 2G GSM (TDMA) → 3G (CDMA/WCDMA) → 4G LTE (OFDMA) → 5G. It has the longest range of the four technologies (see Cellular Networks topic).

### Wireless ad hoc network vs Wireless sensor network (GfG)
- **Ad hoc network:** wireless network **without infrastructure** (no AP). Nodes move freely and topology changes quickly. Includes MANET, VANET, mesh.
- **Wireless sensor network (WSN):** many tiny, cheap sensor nodes **sense the environment** (temperature, humidity, light) and send the data hop by hop to a **sink** (base station).

| Aspect | Wireless ad hoc network | Wireless sensor network |
|---|---|---|
| Purpose | General communication | Sensing a specific environment |
| Design | Application-independent | Application-dependent |
| Number of nodes | Few, powerful | Very many, tiny, cheap |
| Medium | Radio waves | Radio, infrared, optical |
| Routing | Hop-to-hop | Query-based or location-based |
| Traffic | Point-to-point | Many-to-one (to sink), one-to-many |
| Addressing | IP address | Local MAC / spatial address |
| Data rate | High | Low |
| Data type | Voice, video, files | Sensor readings |
| Power | Can be high | Very low (battery for years) |
| Mobility | Nodes mobile | Nodes mostly stationary |
| Topology | Peer-to-peer | Hierarchical or mesh |
| Protocols | Standard TCP/IP | Custom low-energy protocols |
| Applications | Military battlefield, disaster rescue, Bluetooth PAN | Environment, health care, agriculture, positioning |

### Common exam traps & quick MCQ facts
- Wi-Fi = **Wireless Fidelity**, IEEE **802.11**, a **LAN** technology.
- Bluetooth = IEEE **802.15.1**, **PAN**, ~**10 m / 30 feet**, 2.4 GHz, frequency hopping.
- WiMAX = IEEE **802.16**, **MAN**, ~**50 km**.
- Shortest range of Bluetooth, Wi-Fi, WiMAX, cellular → **Bluetooth**.
- Piconet = 1 master + **7** active slaves; joined piconets = **scatternet**.
- 802.11n max = **600 Mbps**; 802.11b = **11 Mbps**; 802.11a/g = **54 Mbps**.
- 802.11a uses **5 GHz**; 802.11b/g use **2.4 GHz**.
- Access point works at **Layer 2 (Data Link)**.
- Network without an access point → **ad hoc (IBSS)**.
- Hotspot → place offering **wireless Internet** via an AP.
- Wi-Fi uses **CSMA/CA**; wired Ethernet uses **CSMA/CD**.
- RTS/CTS solves the **hidden terminal** problem.
- Laptop stuck at 11 Mbps → router is **802.11b only**.
- Smooth Wi-Fi across a home → **mesh Wi-Fi system**.

### How to answer the previous questions
- **"Wi-Fi stands for / full form"** → Wireless Fidelity (IEEE 802.11).
- **"Bluetooth is good for about ..."** → ~30 feet (10 m).
- **"Which technology has the shortest range?" / "order Wi-Fi, Bluetooth, WiMAX, cellular by distance"** → Bluetooth < Wi-Fi < WiMAX < Cellular (give ranges from the first table).
- **"Max data rate of 802.11n"** → 600 Mbps.
- **"Access point operates in which OSI layer?"** → Data Link (Layer 2).
- **"What is hotspot? / Wi-Fi is for?"** → wireless Internet access through an AP.
- **"Bluetooth is which type? / Wi-Fi is which type of network?"** → PAN / LAN (WLAN).
- **"Popular technology for smooth Wi-Fi for gaming, streaming, smart home"** → Wi-Fi mesh network system.
- **"Wireless network without an access point"** → ad hoc.
- **"802.11g laptop limited to 11 Mbps"** → router is 802.11b only.
- **"Describe Wi-Fi, Bluetooth, WiMAX" / "Explain Bluetooth, Wi-Fi and cellular"** → definition + standard + band + range + speed + uses for each, then the range comparison table.
- **"How does WiMAX work?"** → tower + CPE, LOS/NLOS modes, 802.16 layers (physical, MAC, convergence), range/speed.
- **"Wi-Fi network; Wi-Fi sensor network vs ad hoc network"** → Wi-Fi intro + BSS/ESS, then the ad hoc vs WSN table.
- **"Broadband Wi-Fi vs WiMAX"** → use the Wi-Fi vs WiMAX table.
- **"What is a wireless network? Why CSMA/CA instead of CSMA/CD?"** → define; then hidden terminal + cannot listen while sending; CSMA/CA steps with IFS, backoff, RTS/CTS, ACK.

*Source (GfG): wi-fi-standards-explained, wimax-in-computer-network, difference-between-bluetooth-and-wi-fi, ieee-802-11-architecture — https://www.geeksforgeeks.org/computer-networks/wi-fi-standards-explained/ ; https://www.geeksforgeeks.org/computer-networks/bluetooth/ ; https://www.geeksforgeeks.org/computer-networks/carrier-sense-multiple-access-csma/ ; https://www.geeksforgeeks.org/computer-networks/collision-avoidance-in-wireless-networks/ ; https://www.geeksforgeeks.org/differences-between-wireless-adhoc-network-and-wireless-sensor-network/*

**Previous MCQ questions:**
- **Wi-Fi stands for the Wireless ________** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*
- **The full form of “Wi-Fi” is-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*
- **Bluetooth is a type of radio wave information transmission system that is good for about-** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
- **নিচের networking technology গুলোর মধ্যে কোনটি সাধারণত সবচেয়ে কম দূরত্বে (বা সবচেয়ে কাছাকাছি) তথ্য প্রেরণের জন্য ব্যবহৃত হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 61 (ET: BUET)]*
- **What is the maximum data rate in IEEE 802.11n?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*
- **An Access point operates in which layer of OSI model?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*
- **কোনটা ওয়্যারলেস নেটওয়ার্ক হটস্পট?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*
- **Bluetooth কোন ধরনের device?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*
- **Wi-fi কোন ধরনের নেটওয়ার্ক?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*
- **Wi-Fi for?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **What is the current popular technology for Maintaining smooth Wi-Fi performance and throughput for gaming, video streaming, and smart home devices?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*
- **What is hotpot?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*
- **Which of the following wireless networks is configured without an access point?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*
- **A small office home office (SOHO) wireless user reports their new laptop is 802.11h and 802.11g capable but with not wirelessly connect faster than 11mbps. Which of the following is the cause of the problem?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*

**Previous Written questions:**
- **Describe Wi-Fi, Bluetooth, and WiMAX.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **How to work WiMax technology?** *[Mongla Port Authority Assistant Programmer 2023 compact it 571 (ET: N/A)]*
- **(ক) Wi-Fi Network সম্পর্কে সংক্ষিপ্ত বিবরণ দিন। Wi-Fi Sensor Network এবং Ad Hoc Network এর মধ্যে পার্থক্য লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 769 (ET: N/A)]*
- **Wi-Fi, Bluetooth, Wi-Max, Cellure network এইগুলোকে দূরত্বের ক্রমানুসারে ছোট থেকে বড় এর দিক অনুসারে লিখ?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 867 (ET: BUET)]*
- **(c) Difference between broadband Wi-Fi and Wi-Max communication technology.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 896 (ET: N/A)]*
- **What is wireless network system? Why CSMA/CA used instead of CSMA/CD?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 922-923 (ET: N/A)]*
- **Explain Bluetooth, Wi-Fi and Cellular Network.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1023 (ET: N/A)]*

## DNS (Domain Name System) (6, 14)

### What is DNS?
DNS is the **phone book of the Internet**. People remember names like `google.com`; computers need IP addresses. DNS **translates a domain name into the IP address** of the server that hosts the site. This is called **name resolution** (name-to-address mapping). GfG: DNS works in a **hierarchical and distributed** way and improves speed through **caching**.
- Layer: **Application layer** protocol.
- Port **53**. It uses **UDP** for normal queries and **TCP** for large answers and zone transfers. So it uses both of the TCP/IP transport protocols.
- Defined in RFC 1034 / 1035 (not from GfG).

**Why DNS exists:** IP addresses are hard to remember and can change (server moves to a new host). With DNS the name stays the same; only the record is updated.

**Analogy:** your phone's contact list. You tap "Ammu"; the phone looks up the number and dials it. DNS looks up the IP and the browser "dials" it.

### Functions of DNS
1. **Forward resolution:** name → IP (A / AAAA records).
2. **Reverse resolution:** IP → name (PTR records).
3. **Mail routing:** tells which server receives mail for a domain (MX records).
4. **Aliasing:** one name points to another (CNAME).
5. **Load distribution:** one name can return several IPs (round-robin DNS) (not from GfG).
6. **Verification / security text:** TXT records (SPF, domain ownership proof).
7. **Caching** to make repeat lookups fast.

### Hierarchy (five levels)
Read a name from right to left. Example `www.example.com.`
1. **Root (`.`)** – the starting point.
2. **Top-Level Domain (TLD)** – `.com`, `.org`, `.net`, `.edu` or a country code like `.bd`.
3. **Second-level domain** – the registered name (`example`).
4. **Subdomain** – `www`, `mail`, `blog`.
5. **Hostname** – a specific server or device (`web1`, `mailserver`, `ftp`).
**ICANN** (Internet Corporation for Assigned Names and Numbers) controls the domain system of the world. (In Bangladesh `.bd` is managed by BTCL — not from GfG.)

```
                       . (root)
          ┌─────────────┼──────────────┐
         com           org             bd
          │                          ┌──┴───┐
       example                      gov     com
          │                          │
         www                        uv
                                     │
                                    xyz      → xyz.uv.gov.bd
```

### Types of domains
- **gTLD (generic):** `.com`, `.org`, `.net`; not tied to a country.
- **ccTLD (country code):** `.in`, `.us`, `.uk`, `.jp`, `.bd`; managed by national authorities.
- **Reverse DNS domains:** `in-addr.arpa` (IPv4) and `ip6.arpa` (IPv6).

### Components (the "states/parts" of DNS)
- **Domain name space:** the tree of names above.
- **Resource records / zone files:** the data (A, MX, ...) stored on name servers.
- **Name servers:** programs that hold the records and answer queries.
- **Resolver:** the client side that asks the questions.

### DNS servers
- **DNS resolver (recursive resolver):** usually run by the ISP (or public ones like 8.8.8.8). It sits between the client and DNS servers, starts the queries and does the work for the client.
- **Root server:** knows which servers handle each TLD. There are 13 named root server sets (A to M) (not from GfG).
- **TLD server:** knows the authoritative server for each domain in that TLD.
- **Authoritative server:** holds the real records and returns the IP address. Primary (master) holds the original zone; secondary (slave) holds a copy via **zone transfer** (not from GfG).
A **DNS client** is called a **resolver**. A DNS server stores records like A, AAAA, MX, CNAME, NS, PTR. So *"What does a DNS database contain?"* → name server records, hostname-to-address records **and** aliases → **all of these**.

### Resolution steps (DNS lookup)
1. The user types a domain name in the browser.
2. The browser, OS (and router) **cache** is checked, then the hosts file.
3. If not found, the request goes to the **DNS resolver** (usually the ISP).
4. The resolver asks a **root server**, which points to the correct **TLD server**.
5. The TLD server points to the domain's **authoritative server**.
6. The authoritative server returns the **IP address**.
7. The resolver sends the IP back to the browser (and caches it).
8. The browser connects to the web server and the page loads.

![Address resolution in DNS: in the top row a computer sends the name example.com to a DNS Server, which returns the address 132.34.45.121 and the request reaches the server in the cloud; in the bottom row the reverse is shown, with example.com going in and 132.34.45.121 coming back to the computer](images/dns-resolution.webp)

*The picture shows the outcome — **a name goes in, an IP address comes back** — but in reality that middle box is a chain, and the chain is what gets examined. The resolver works down the hierarchy: **browser cache -> OS cache -> ISP resolver -> root server -> TLD server (.com, .org) -> authoritative server**, and only the authoritative server actually holds the record. The **root server does not know the address**; it only says which TLD server to ask next. A **recursive** query means the resolver chases the whole chain for you; an **iterative** query means each server just returns its best referral. Answers are cached for the duration of the record's **TTL**. (Diagram: GeeksforGeeks, "Address Resolution in DNS".)*
The resolver walks down the tree, asking one level at a time, and returns the final IP to the browser.

**Worked example: hierarchical resolution of `xyz.uv.gov.bd`**
1. Client asks its local resolver for `xyz.uv.gov.bd`; not in cache.
2. Resolver → **root server**: "who handles `.bd`?" → referral to the `.bd` TLD server.
3. Resolver → **`.bd` server**: "who handles `gov.bd`?" → referral to the `gov.bd` name server.
4. Resolver → **`gov.bd` server**: "who handles `uv.gov.bd`?" → referral to the `uv.gov.bd` authoritative server.
5. Resolver → **`uv.gov.bd` server**: "A record of `xyz.uv.gov.bd`?" → returns the IP.
6. Resolver caches the answer (for its TTL) and gives it to the client.
Here client→resolver is **recursive**, resolver→other servers is **iterative**.

### Query types
- **Recursive:** the resolver does the full lookup and returns the final IP or an error.
- **Iterative:** a server returns the best answer it has or a **referral** to another server; the resolver keeps asking.
- **Non-recursive:** the answer is already in cache (or at the authoritative server) and is returned at once.

| Point | Recursive query | Iterative query |
|---|---|---|
| Who does the work | Server being asked (resolver) | Client/resolver keeps asking |
| Reply | Final answer or error | Answer or referral |
| Load on asked server | High | Low |
| Typical use | Client → ISP resolver | Resolver → root/TLD/authoritative |

### Caching and TTL
Caching keeps earlier answers so the next lookup is fast and load on servers is smaller. **TTL (Time To Live)**, in seconds, says how long a record may stay in cache (e.g. TTL 3600 = 1 hour). After TTL ends a new lookup is done. An answer coming from cache is **non-authoritative**.

**DNS server vs DNS cache**

| Point | DNS server (authoritative) | DNS cache |
|---|---|---|
| What | Holds the original zone records | Temporary copy of earlier answers |
| Where | On name servers of the domain owner | Browser, OS, router, ISP resolver |
| Answer type | Authoritative | Non-authoritative |
| Lifetime | Until admin changes it | Until TTL expires |
| Purpose | Be the source of truth | Speed up repeat lookups, reduce traffic |

**Importance of DNS cache in the WWW:** pages open faster (no full lookup for each link), less load on root/TLD servers, less Internet traffic, and sites still resolve for a while if an upstream server is briefly down. Risk: stale entries and **cache poisoning**.

### DNS record types

| Record | Meaning | Example |
|---|---|---|
| **A** | Name → IPv4 address | `example.com → 104.26.10.228` |
| **AAAA** | Name → IPv6 address | `example.com → 2506:4700:20::681a:bc6` |
| **CNAME** | Alias of another name | `marketing.geeksforgeeks.org → marketing.shopify.com` |
| **MX** | Mail server of the domain (with priority; lower = first) | – |
| **NS** | Authoritative name server | – |
| **PTR** | IP → name (reverse lookup) | – |
| **TXT** | Any text: spam prevention (authorised senders), domain ownership proof | – |
| **SOA** | Start of authority: zone information | – |

### Forward and reverse lookup
- **Forward lookup:** name → IP (`nslookup example.com`). Uses A/AAAA records.
- **Reverse lookup:** IP → name, using PTR records in `in-addr.arpa` (IPv4) or `ip6.arpa` (IPv6). Example: `8.8.8.8` is looked up as `8.8.8.8.in-addr.arpa` → `dns.google`. Useful in **network diagnostics** and for **email security** (checking sender authenticity, reducing spam).

| Point | Forward lookup | Reverse lookup |
|---|---|---|
| Input → output | Name → IP | IP → name |
| Record | A / AAAA | PTR |
| Zone | Normal domain zone | in-addr.arpa / ip6.arpa |
| Use | Browsing, every connection | Troubleshooting, mail server checks, logs |

### Why DNS uses UDP (and when TCP)
**Why UDP (GfG):**
1. **Faster:** no 3-way handshake; a query is one UDP request + one UDP reply.
2. **Small messages:** normal queries/answers fit within **512 bytes**.
3. **Scalable:** servers do not keep connection state, so they can answer millions of clients.
4. **Reliability at application level:** if no reply comes, the resolver just times out and resends.

**When TCP is used (GfG):**
- Answer is **bigger than 512 bytes** (and EDNS is not supported) → retry over TCP.
- **Zone transfer** (AXFR/IXFR) between primary and secondary servers.
- Some resolvers are configured to use TCP always (also DNS over TLS / HTTPS — not from GfG).

So *"TCP/IP is used in DNS — justify"* → DNS runs over the TCP/IP suite: it uses **UDP port 53** for queries and **TCP port 53** for large replies and zone transfers, and IP to carry them.

### DNS commands
```
nslookup www.egcb.gov.bd          # forward lookup (Windows/Linux)
nslookup www.egcb.gov.bd 8.8.8.8  # ask a specific DNS server
nslookup 8.8.8.8                  # reverse lookup
dig www.egcb.gov.bd               # Linux: detailed answer
dig +trace www.egcb.gov.bd        # shows root -> TLD -> authoritative path
dig -x 8.8.8.8                    # reverse lookup
ipconfig /displaydns              # Windows: view DNS cache
ipconfig /flushdns                # Windows: clear DNS cache
```
- `nslookup` prints "Server:" (your resolver) and then the "Name/Address" answer. If it says **"Non-authoritative answer"**, the reply came from a cache.
- Protocol used: **DNS over UDP port 53** (not from GfG for command details).

### DNS vs DHCP (often asked together)

| Point | DNS | DHCP |
|---|---|---|
| Job | Name ↔ IP translation | Gives IP, mask, gateway, DNS to hosts automatically |
| Port | 53 (UDP/TCP) | 67 server, 68 client (UDP) |
| When used | Every time a name is used | When a device joins the network / lease renew |
| If it fails | Names do not resolve, IPs still work | Device gets no IP (APIPA 169.254.x.x) |

Other short roles: **SMTP** sends mail (port 25); **NAT** translates private IPs to a public IP; **HTTPS** carries web pages securely over TLS (port 443).

### Troubleshooting: one website fails, others work
If other sites open, DHCP, gateway and Internet link are fine. Suspect **DNS** for that domain (missing/wrong A record, expired domain, stale cache) or the **site's HTTPS/server** (expired certificate, port 443 blocked, server down).
1. `nslookup site` → no answer = DNS problem.
2. Try another resolver (`nslookup site 8.8.8.8`); flush cache (`ipconfig /flushdns`).
3. `ping` / `tracert` the IP → reachability.
4. Check port 443 / certificate; check server and firewall logs.

### Advantages
Caching speeds up lookups; load is spread over many servers; scales to the whole Internet; the hierarchical naming is well organised; names stay stable even if IPs change.
### Limitations
Cached data can be outdated for a while; DNS can be attacked (**spoofing, cache poisoning, DDoS on DNS servers**); if DNS fails users cannot reach sites by name. **DNSSEC** adds signatures to protect records (not from GfG). Dynamic DNS updates records automatically when an IP changes.

### Common exam traps & quick MCQ facts
- DNS port = **53**; mainly **UDP**, TCP for zone transfer / > 512 bytes.
- DNS client = **resolver**.
- Answer from cache = **non-authoritative**.
- Domain system controlled worldwide by **ICANN**.
- Name → IP mapping is done by **DNS** (not DHCP, not ARP; ARP maps IP → MAC).
- A = IPv4, **AAAA = IPv6**, MX = mail, CNAME = alias, PTR = reverse, NS = name server.
- Reverse lookup zone: **in-addr.arpa**.
- Top of the tree = **root (.)**; `.com` = gTLD; `.bd` = ccTLD.
- TTL is in **seconds**.
- Lower MX preference value = **higher priority**.
- `nslookup` / `dig` are the DNS query commands.

### How to answer the previous questions
- **"Who controls domains in the world?"** → ICANN.
- **"A DNS client is called?"** → Resolver.
- **"Response from cache is classified as?"** → Non-authoritative.
- **"Domain name to IP mapping is done by?"** → DNS.
- **"What does the DNS database contain?"** → all: NS records, host-to-address (A) records, aliases (CNAME).
- **"Define the states/components of DNS; how DNS resolves a name"** → name space + records + name servers + resolver; then the 8 steps and the diagram.
- **"BSCPL.bd.gov not reachable while others work; roles of DNS, DHCP, HTTPS"** → give the three roles, rule out DHCP, blame DNS record/cache or certificate/server; list the troubleshooting steps.
- **"Write the DNS function"** → list the 7 functions.
- **"Why UDP not TCP; steps when user types www.companybd.com"** → 4 UDP reasons + TCP cases; then the 8 resolution steps.
- **"Functions of SMTP, DNS, DHCP, NAT" / "DNS server and DHCP server"** → one-line roles + DNS vs DHCP table.
- **"What is DNS? Forward and reverse lookup"** → definition + forward vs reverse table.
- **"Command to find DNS of www.egcb.gov.bd and protocol"** → `nslookup www.egcb.gov.bd` (or `dig`), DNS over UDP port 53.
- **"How does a browser get the IP from a URL?"** → cache check → resolver → root → TLD → authoritative → IP → connect.
- **"TCP/IP is used in DNS – justify"** → UDP 53 for queries, TCP 53 for big replies/zone transfers, over IP.
- **"Hierarchical resolution example for xyz.uv.gov.bd"** → the 6-step worked example.
- **"What is a DNS resolver?"** → client-side/ISP server that receives the query and performs recursive lookup on the client's behalf.
- **"DNS server vs caches; importance of DNS cache"** → use the server vs cache table + importance list.

*Source (GfG): domain-name-system-dns-in-application-layer, details-on-dns, working-of-domain-name-system-dns-server — https://www.geeksforgeeks.org/computer-networks/domain-name-system-dns-in-application-layer/ ; https://www.geeksforgeeks.org/computer-networks/why-does-dns-use-udp-and-not-tcp/*

**Previous MCQ questions:**
- **Who is controlling "Domain" in the world?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*
- **A DNS client is called a ____________** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*
- **A DNS response is classified as ____ if the information comes from a cache memory.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*
- **Domain Name থেকে IP-mapping করতে কোনটি কাজ করে?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*
- **Domain name to IP address mapping is done by-** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*
- **What does DNS database contain?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*

**Previous Written questions:**
- **Define the states of the DNS (Domain Name System). How does DNS resolve a domain name into an IP address?** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 224-225]]*
- **** [http://BSCPL.bd.gov](http://BSCPL.bd.gov) is connected to multiple international ISPs, and users can successfully access other websites, but they are unable to access the [http://BSCPL.bd.gov](http://BSCPL.bd.gov) website. The network uses essential services such as DNS, DHCP, and HTTPS, each performing different functions in the communication proce…
- **Write down the DNS function.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1449 (ET: N/A)]*
- **Why does the Domain Name System (DNS) primarily use UDP as its transport layer protocol instead of TCP? Describe the sequence of events that take place during the DNS name resolution process when a user enters www.companybd.com into a web browser and presses Enter.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1421 (ET: E-Zone)]*
- **SMTP, DNS, DHCP, NAT এর কাজ কি লিখ?** *[BTCL Junior Assistant Manager 2022 compact it 639 (ET: BUET)]*
- **What is DNS? What is forward and reverse lookup DNS?** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 658 (ET: N/A)]*
- **Write a command how to find DNS www.egcb.gov.bd and which protocol uses?** *[EGCB Assistant Engineer (CSE) 2022 compact it 716 (ET: BUET)]*
- **(a) How does a browser retrieve IP address from URL?** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 794 (ET: N/A)]*
- **(d) What is DNS? “TCP/IP is used in DNS”- justify the statement.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 795 (ET: N/A)]*
- **(b) How is Hierarchical DNS resolution done in Domain Naming System? Give an example resolution for xyz.uv.gov.bd domain name.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 802 (ET: N/A)]*
- **What is DNS Resolver?** *[Sonali Bank Ltd. Officer IT 2021 compact it 908-909 (ET: N/A)]*
- **DNS server এবং DHCP server এর কাজ কী?** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 911 (ET: BUET)]*
- **(a) Differentiate between DNS server and caches.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1142 (ET: N/A)]*
- **What is the difference between DNS server and caches? What is the importance of DNS cache in World Wide Web?** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1189 (ET: N/A)]*

## Data Communication Basics & Transmission Modes (4, 16)

### What is data communication?
Data communication is **transferring data between two or more devices, systems or places over a transmission medium**. It powers email, video calls and Internet services.
- "Data" = facts in any agreed form (text, numbers, image, audio, video).
- "Communication" = sharing it. So data communication = exchanging data between devices through some medium.
- **Local** communication: devices in the same building (LAN). **Remote** communication: devices far apart (WAN, Internet).

**Analogy:** posting a letter. The letter is the **message**, you are the **sender**, your friend is the **receiver**, the postal service is the **medium**, and the address format / language you both understand is the **protocol**.

### Five components
1. **Message:** the information (text, audio, video, image, numbers).
2. **Sender:** the device that sends (computer, phone, camera). The sender is the **source** of data, e.g. a **computer** (modem, cable and router only carry data).
3. **Receiver:** the device that gets the message (computer, telephone, workstation).
4. **Transmission medium:** the physical or wireless path between them (cable, fibre, radio).
5. **Protocol:** the set of rules both sides follow so the data format is understood (e.g. TCP/IP). Without a protocol, two connected devices are like two people speaking different languages.

![The five components of a data communication system: a Sender on the left and a Receiver on the right, joined by a Transmission medium, with a Message travelling between them, and a Set of rules (Protocol) listed as Rule 1, Rule 2 to Rule n held by both sides](images/data-communication-components.png)

*Five components, and exams ask you to list them: **message** (the information itself), **sender**, **receiver**, **transmission medium** (the physical path) and **protocol** (the agreed rules). Notice the picture gives the **same rule book to both ends** — that is the point of a protocol. Without a shared protocol the signal still arrives but neither side can interpret it, which is why two devices using different protocols cannot communicate even on a perfect cable. (Diagram: GeeksforGeeks, "Components of Data Communication System".)*
Both sender and receiver follow the same protocol; the message travels through the medium.

### Characteristics (qualities) of good data communication
1. **Delivery:** data must reach the correct receiver only.
2. **Accuracy:** data must arrive without errors (or errors must be corrected).
3. **Timeliness:** data must arrive in time (late audio/video is useless).
4. **Jitter:** variation in packet arrival time must be small (e.g. voice packets every 30 ms, not 30 ms then 40 ms).

### Communication system models
**Three major components (simplest model):** **Transmitter → Link (channel) → Receiver**. This is the answer to *"The three major components of a communication system are ___"*.

**General (simplified) communication model** — five blocks (Stallings model, not from GfG):

```
 Source  →  Transmitter  →  Transmission System  →  Receiver  →  Destination
 (PC)       (modem)          (telephone line,        (modem)      (server)
                              fibre, radio)
```
- **Source:** creates the data (a PC, a person speaking into a phone).
- **Transmitter:** converts data into a signal that suits the medium (modem, NIC).
- **Transmission system:** the line or network that carries the signal.
- **Receiver:** turns the signal back into data.
- **Destination:** finally uses the data.
Noise enters the transmission system and can corrupt the signal.

### Channels
- **Guided (wired):** twisted pair (UTP/STP), coaxial cable, optical fibre.
- **Unguided (wireless):** microwave, radio waves, infrared.

### Types of data flow (transmission modes)
GfG: transmission modes **describe how data is exchanged between two devices over a channel** — which direction it flows and whether both can talk at once. There are **3 modes**.

**1. Simplex** – one direction only. One device sends and the other only receives; no feedback. Example: **keyboard → computer, keyboard and monitor**, radio and TV broadcast, loudspeaker.
- Pros: simple and cheap, uses the full bandwidth in one direction, good for broadcast.
- Cons: receiver cannot report errors, cannot confirm delivery, unsuitable for interactive systems.

**2. Half-duplex** – both directions, but **one at a time** on a shared channel. Devices take turns. Example: **walkie-talkie** (press to talk, release to listen), old hub-based Ethernet, CB radio.
- Pros: cheaper than full-duplex, uses one channel well, two-way possible.
- Cons: cannot send and receive together, waiting delays, performance drops with heavy traffic, collisions possible if control fails.

**3. Full-duplex (duplex)** – both directions **at the same time**, using separate channels or divided bandwidth. Example: **telephone** (both talk and listen together), mobile call, modern switched Ethernet, video conferencing.
- Pros: fastest, no waiting, good for real-time interactive use.
- Cons: costs more, needs more complex hardware and more bandwidth.

```
Simplex:      A ───────────────▶ B
Half-duplex:  A ───────────────▶ B   (time 1)
              A ◀─────────────── B   (time 2)
Full-duplex:  A ───────────────▶ B   (same time)
              A ◀─────────────── B
```

![Transmission modes diagram showing the three types: Simplex with data flowing one way only, Half Duplex with data flowing both ways but only one direction at a time, and Full Duplex with data flowing in both directions simultaneously](images/transmission-modes.webp)

*Three modes, and the exam wants the everyday example with each. **Simplex — one direction only**, the receiver can never reply: a keyboard to a computer, a monitor, radio and TV broadcast. **Half duplex — both directions, but only one at a time**, so the line must be turned around: a walkie-talkie, and old Ethernet on a hub. **Full duplex — both directions at the same time**, which needs either two separate channels or enough capacity to share: a telephone call, and modern switched Ethernet. Capacity follows from this: in half duplex the whole bandwidth belongs to whoever is currently sending, while in full duplex it is effectively doubled. (Diagram: GeeksforGeeks, "Transmission Modes in Computer Networks".)*
In full-duplex both arrows work together. In half-duplex only one works at a time. In simplex only the top arrow exists.

| Point | Simplex | Half-duplex | Full-duplex |
|---|---|---|---|
| Direction | One way | Two way, alternating | Two way, together |
| Channels | One | One shared | Separate or divided |
| Send and receive at once | No | No | Yes |
| Cost | Lowest | Medium | Highest |
| Speed / performance | Slowest | Medium | Fastest |
| Error feedback | None | Possible | Possible |
| Bandwidth use | Whole for one direction | Whole, one side at a time | Split (or two links) |
| Example | Broadcast, keyboard | Walkie-talkie | Telephone |

**Half-duplex vs full-duplex (short form):**

| Half-duplex | Full-duplex |
|---|---|
| Both sides send, but in turns | Both sides send simultaneously |
| One shared channel | Two channels / divided bandwidth |
| Needs a rule to decide whose turn (e.g. CSMA/CD) | No collisions on a switched link |
| Lower throughput | Up to double throughput |
| Walkie-talkie, hub Ethernet | Telephone, switch Ethernet |

### Parallel vs serial transmission (by how many bits move together)
- **Parallel:** many bits (e.g. 8) move together on many wires, one clock tick. Fast, but only for short distances because of skew and crosstalk (inside a PC, old printer cable).
- **Serial:** bits move one after another on one wire. Used for long distances (USB, Ethernet, SATA). Cheaper (fewer wires).
- Serial can be **synchronous**, **asynchronous** or **isochronous** (fixed rate, for real-time audio/video — not from GfG).
- Simplex, half-duplex and full-duplex can all use serial lines, so *"Which communication mode uses serial communication?"* → **All**.

| Point | Parallel | Serial |
|---|---|---|
| Bits at a time | Many (n wires) | One |
| Speed over short distance | High | Lower |
| Distance | Short | Long |
| Cost | High (many wires) | Low |
| Example | Old printer port, internal bus | USB, Ethernet, RS-232 |

### Asynchronous vs synchronous transmission
- **Asynchronous:** sends **one byte/character at a time**, each with a **start bit (0)** and **stop bit(s) (1)**. No shared clock; gaps between bytes are random. Cheap, but the extra bits add overhead. Examples: keyboard, RS-232 serial; GfG examples (at the application level): email, forums, letters.
- **Synchronous:** sends a large **block/frame** of bytes with a **shared clock** (or clock embedded in the signal) and **no gaps**. Sync characters/flags mark the frame start. Faster and more efficient. Examples: links between computers, GfG: chat rooms, telephone, video conferencing.

```
Asynchronous:  [start|8 data bits|stop]  gap  [start|8 data bits|stop]  gap ...
Synchronous:   [SYNC][byte][byte][byte][byte][byte] ... [byte][end flag]
```

| Feature (GfG) | Synchronous | Asynchronous |
|---|---|---|
| Data unit | Blocks / frames | Bytes / characters |
| Speed | Fast | Slow |
| Cost | Expensive | Economical |
| Interval between units | Constant | Random |
| Gaps between data | None | Present |
| Start/stop bits | Not used | Used |
| Clock | Shared, precisely synchronised | Not needed |
| Latency | Low | High |
| Efficiency | High | Lower |

**Efficiency example 1:** 8 data bits + 1 start + 1 parity + 2 stop = 12 bits → 8/12 = **66.7%** efficient.
**Efficiency example 2:** 8 data + 1 start + 1 stop = 10 bits → 8/10 = **80%**. At 9600 bps the user data rate = 9600 × 0.8 = 7680 bps = 960 characters/s.
**Efficiency example 3 (synchronous):** a frame of 1000 data bytes with 8 bytes of header/flags → 1000/1008 ≈ **99.2%**.

**Problems of asynchronous transmission and the synchronous solution:**
1. **Overhead:** 2-3 extra bits per byte (20-33% waste) → synchronous sends large blocks with only a small header.
2. **Slow:** gaps and per-byte framing → synchronous sends a continuous stream.
3. **Clock drift / timing errors:** receiver re-syncs only on each start bit; over long bytes or high speed the clocks drift → synchronous uses a shared clock or clock recovered from the signal (e.g. Manchester coding), plus sync characters.
4. **Poor for large files and real-time data** → synchronous is used for bulk and high-speed links.

### Analog and digital signals
An **analog** signal is a smooth continuous wave (voice on old phone line); a **digital** signal has discrete levels (0 and 1). Signals suffer **attenuation** (loss of strength), **distortion** (shape change) and **noise** (unwanted signals). A **modem** converts digital ↔ analog.

### Types of data communication (by connection)
- **Point-to-point:** a dedicated link between exactly two devices (e.g. a leased line).
- **Multipoint (multidrop):** many devices share one link (e.g. bus LAN).
- By mode: simplex, half-duplex, full-duplex (above).
- By distance: local and remote.

### Transmission modes vs TCP/UDP (asked together)
| Point | TCP | UDP |
|---|---|---|
| Connection | Connection-oriented (3-way handshake) | Connectionless |
| Reliability | Reliable, ACK, retransmission | No guarantee |
| Order | In order | May be out of order |
| Speed | Slower | Faster |
| Header | 20-60 bytes | 8 bytes |
| Use | Web, email, FTP | DNS, VoIP, streaming, games |
(Details in the TCP & UDP topic.)

### Advantages of data communication (short)
Fast sharing of information, resource sharing (printers, files), lower cost than paper/travel, remote work and banking, real-time services (video calls). Drawbacks: security risks, dependence on network, cost of setup.

### Common exam traps & quick MCQ facts
- Five components: message, sender, receiver, medium, **protocol**.
- Three major components: **transmitter, link, receiver**.
- Source of data communication → **computer** (not modem/cable/router).
- Computer ↔ keyboard → **simplex**.
- Walkie-talkie → **half-duplex**; telephone → **full-duplex**.
- TV / radio broadcast → **simplex**.
- Full-duplex is also just called **duplex**.
- Hub-based Ethernet = half-duplex; switch port = full-duplex.
- Asynchronous uses **start and stop bits**; synchronous uses a **clock** and sync bytes.
- Parallel = short distance; serial = long distance.
- Jitter = **variation in delay**, not the delay itself.
- All three modes (simplex, half, full) can work over serial lines.

### How to answer the previous questions
- **"Computer and keyboard communication is ___"** → simplex.
- **"Five components: message, sender, receiver, medium and ___"** → protocol.
- **"Source of data communication"** → computer.
- **"Three major components of a communication system"** → transmitter, link, receiver.
- **"What is a communication system? Types of transmission modes with examples" / "How many modes; explain"** → definition + 3 modes, each with definition, example, pros/cons + table; if TCP vs UDP is also asked, add the TCP/UDP table.
- **"Name and define the five components with diagram" (Bangla too) / "Data communication elements"** → list 5 + the sender-medium-receiver diagram.
- **"Half-duplex vs full-duplex"** → use the short table.
- **"Simplex vs half vs full duplex with examples" (Bangla)** → 3-way table + ASCII arrows.
- **"Synchronous vs asynchronous transmission"** → the GfG table + frame sketch.
- **"Describe the data communication system with diagram" / "Draw a general model; modes"** → 5-block model (source, transmitter, transmission system, receiver, destination) + modes.
- **"Data communication কত প্রকার?"** → by direction: simplex, half-duplex, full-duplex (with examples); also local/remote, serial/parallel.
- **"Define full duplex with an example"** → both ways at once; telephone.
- **"Which mode uses serial communication?"** → All.
- **"Illustrate a communication model in simplified form"** → source → transmitter → transmission system → receiver → destination.
- **"Problems of asynchronous transmission and synchronous solution"** → overhead, slow, clock drift, poor for bulk → blocks, shared clock, sync characters; give efficiency numbers.
- **"What is data communication? Define simplex, half, full duplex"** → definition + the three modes.

*Source (GfG): transmission-modes-computer-networks, data-communication-definition-components-types-channels — https://www.geeksforgeeks.org/computer-networks/transmission-modes-computer-networks/ ; https://www.geeksforgeeks.org/computer-networks/difference-between-synchronous-and-asynchronous-transmission/*

**Previous MCQ questions:**
- **Communication between a computer and a keyboard involves ______ transmission.** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*
- **Five components that make up a data communications system are message, sender, receiver, medium and-** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)]*
- **Which one of the following is the source of data communication?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*
- **A The three major components of a communication system are ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*

**Previous Written questions:**
- What is a communication system? Describe the different types of transmission modes with examples. *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **How many types of modes are used in data transferring through networks? Briefly explain those modes. Differentiate between TCP vs UDP.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 338 (ET: BIBM)]*
- **(b) Name and define five components of Data communication system with necessary diagram.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 487 (ET: N/A)]*
- **(a) Differentiate between half-duplex and full duplex transmission.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 489 (ET: N/A)]*
- **(গ) উদাহরণসহ Simplex, half-duplex এবং duplex কমিউনিকেশন সিস্টেমের পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 628 (ET: N/A)]*
- **What is the difference between Synchronous and Asynchronous transmission?** *[CAAB Assistant Maintenance Engineer (AME) 2022 compact it 723 (ET: N/A)], [RAKUB Assistant Network System Engineer 03.11.2023 compact it 550 (ET: BIBM)]*
- **Describe the data communication system with necessary diagram.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 679 (ET: N/A)]*
- **Write down the Data Communication elements.** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*
- **(ক) Data Communication System এর পাঁচটি প্রধান Component এর চিত্রসহকারে বর্ণনা দিন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*
- **(খ) Data Communication কত প্রকার? উদাহরণসহ সংক্ষিপ্ত বর্ণনা দিন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 704 (ET: N/A)]*
- **Define full duplex with an example.** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*
- **Which communication mode use serial communication? (a) Duplex (b) Half Duplex (c) Simplex (d) All** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **(c) Illustrate a communication model in simplified form.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1027-1028 (ET: N/A)]*
- **(a) Draw a general model of communication system. Discuss different modes of communications.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1141-1142 (ET: N/A)]*
- **Write down the problem of asynchronous data transmission? How to solve this Problem using synchronous data transmission?** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1152 (ET: KUET)]*
- **What is data communication? Define Simplex, half duplex and full duplex.** *[ICT Ministry Assistant Programmer 2017 compact it 1239 (ET: N/A)]*

## Optical Fiber Communication (6, 14)

### What is an optical fibre?
An optical fibre is a thin strand of glass or plastic that carries data as **pulses of light**. A laser or LED turns data into light; the light travels through the core, bouncing off the cladding; a photodetector at the far end turns it back into electrical data. It gives very high speed with little signal loss. So *"Which medium uses pulses of light?"* → **optical fibre**.

**Analogy:** a long, very clean, mirror-lined pipe. You shine a torch in at one end; the light keeps bouncing off the mirror walls and comes out at the other end, even round gentle bends.

**Why it exists:** copper cables lose signal quickly, pick up electrical noise and carry limited bandwidth. Light in glass goes much farther, carries far more data and ignores electrical noise. That is why the Internet backbone, submarine cables and links between bank branches use fibre.

### Structure (inside to outside)
1. **Core:** the central path for light, made of transparent dielectric material (about 5–100 µm across).
2. **Cladding:** a solid dielectric layer around the core with a **lower refractive index**. It keeps light inside the core by **total internal reflection**. (MCQ: *"the core is surrounded by a solid dielectric ___"* → **cladding**.)
3. **Buffer coating:** a plastic layer (silicone rubber) that protects the fibre; total diameter about **250–300 µm**.
4. **Strength members + outer jacket:** Kevlar yarn and a PVC/PE jacket protect the cable (not from GfG).

```
   ┌───────────────── Jacket ─────────────────┐
   │  ┌────────────── Buffer ──────────────┐  │
   │  │  ┌─────────── Cladding (n2) ────┐  │  │
   │  │  │        Core (n1 > n2)        │  │  │
   │  │  └──────────────────────────────┘  │  │
   │  └────────────────────────────────────┘  │
   └──────────────────────────────────────────┘
```

**Characteristics (বৈশিষ্ট্য):** carries light not electricity; very high bandwidth; low loss (~0.2 dB/km at 1550 nm); immune to EMI; light and thin; secure; one-way light per fibre (a pair is used for two-way).

### Working principle: total internal reflection (TIR)
When light going through the denser core meets the cladding at an angle **greater than the critical angle**, it is reflected back into the core instead of escaping. It zig-zags down the fibre. So the MCQ *"Which phenomenon of light happens in optical fibre?"* → **total internal reflection (পূর্ণ অভ্যন্তরীণ প্রতিফলন)**.

Two conditions for TIR:
1. Light must go from a **denser** medium (core, higher n1) to a **rarer** medium (cladding, lower n2).
2. The angle of incidence must be **greater than the critical angle** θc.

**Critical angle formula (GfG):** `θc = sin⁻¹(n2 / n1)`
- n1 = refractive index of core, n2 = refractive index of cladding.
- Example: n1 = 1.50, n2 = 1.45 → θc = sin⁻¹(0.9667) ≈ **75.2°**.

**Numerical aperture (light-gathering power, not from GfG):** `NA = √(n1² − n2²) = sin θa` (θa = acceptance angle).
- Example: n1 = 1.50, n2 = 1.45 → NA = √(2.25 − 2.1025) = √0.1475 ≈ **0.384**; θa ≈ 22.6°.

**Speed of light in fibre:** `v = c / n`. For n = 1.5, v = 3×10⁸ / 1.5 = **2×10⁸ m/s**. Propagation delay of 250 km = 250,000 / 2×10⁸ = 1.25 ms.

### Steps of data transmission through fibre
1. Electrical data enters the **transmitter**.
2. A **laser diode or LED** switches on/off (or changes intensity) to make light pulses (1 = light, 0 = no light).
3. Light enters the core within the acceptance angle.
4. It travels by **total internal reflection** along the core.
5. Long links use **repeaters/optical amplifiers (EDFA)** to boost the light.
6. A **photodetector (PIN or APD photodiode)** at the receiver turns light back into electrical current.
7. The receiver circuit amplifies and decodes it back to data.

### Types
**By mode of transmission**
- **Single-mode fibre (SMF):** only one light path (mode). Very thin core (about 9 µm; GfG also says ~5 µm). Laser light source. Very low dispersion, so **long distance**, telecom and cable TV. Wavelengths 1310 nm and 1550 nm. Bandwidth up to about 100,000 GHz. Costlier (transceivers 1.5–5 × more).
- **Multimode fibre (MMF):** many light paths at once. Larger core (50 or 62.5 µm). LED (or laser) source. **Modal dispersion** (rays with different path lengths arrive at different times) limits bandwidth and distance, so it suits **short distance / LANs** and security systems. Wavelengths 850 nm and 1300 nm. Cheaper.

**By refractive index**
- **Step-index:** constant refractive index in the core; light reflects sharply at the boundary (meridional rays cross the axis).
- **Graded-index:** the refractive index falls gradually from centre to edge, so rays bend smoothly (helical/skew rays) and arrive closer together (less dispersion).

**By material:** glass fibre, or plastic optical fibre (PMMA core).

### Single-mode vs multimode

| Point | Single-mode | Multimode |
|---|---|---|
| Core size | ~9 µm | 50 µm or more |
| Light source | Laser | LED (or laser) |
| Dispersion | Very low | High (modal) |
| Distance | Long (tens–hundreds of km) | Short (up to ~2 km) |
| Bandwidth | Very high | Lower |
| Wavelength | 1310 / 1550 nm | 850 / 1300 nm |
| Cost | Higher | Lower |
| Use | Telecom, undersea, CATV | LAN, campus, security systems |

**Which is suitable for LAN?** → **Multimode**: distances inside a building/campus are short, LED transceivers are cheap, and modal dispersion does not matter over a few hundred metres.

### Fibre vs copper (UTP / coaxial)

| Point | Optical fibre | Copper |
|---|---|---|
| Signal | Light | Electricity |
| Bandwidth | Highest | Lower |
| Distance without repeater | Tens of km | ~100 m (UTP) |
| EMI / lightning | Immune | Affected |
| Security | Hard to tap | Easier to tap |
| Weight | Light, thin | Heavier |
| Cost / installation | Higher, needs skill | Cheap, easy |

### Advantages
- **Huge bandwidth** (higher than copper). **Long distance** with low power loss. **Immune to EMI.** **Small and light** (about 4.5 times smaller than copper). **Very secure** – hard to tap, produces no electromagnetic energy. **Resists chemicals / corrosion**, flexible. Can be **cheaper** than copper over long runs. Low maintenance. Light is the fastest signal.

### Disadvantages
- High installation cost (needs special test equipment, e.g. OTDR). **Fragile** – glass breaks if bent too much. **Splicing is delicate** – a bad joint hurts the signal. Easily cut during construction work.
- **Unidirectional light propagation:** light goes one way in a fibre, so two-way links need two fibres (or two wavelengths). This is the MCQ answer for *"disadvantage of optical fibre"*. (Corrosion resistance and immunity to tapping are advantages.)

### Problems inside a fibre
**Attenuation (GfG):** light intensity falls as it travels; it limits distance. Measured in **dB/km**.
`α (dB/km) = (10 / L) × log10( P(0) / P(L) )`
- **Intrinsic:** *absorption* (atomic defects, impurities; ~0.4 dB/km at 1310 nm, ~0.25 dB/km at 1550 nm) and *scattering* (Rayleigh, from tiny density changes).
- **Extrinsic:** *bending losses* (macro bends = large curves; micro bends = tiny kinks from manufacturing stress) and *coupling losses* (splice 0.05–0.3 dB, connector 0.3–0.75 dB).
- **How to fix attenuation (GfG):** repeaters/regenerators, optical amplifiers (EDFA), high-quality low-loss fibre, avoid sharp bends (check during manufacture and laying), use the low-loss wavelength (1550 nm), good fusion splices, clean connectors, error-correcting codes.

**Dispersion:** a light pulse **spreads out in time** as it travels, so neighbouring pulses overlap (inter-symbol interference) and the bit rate is limited.
- *Modal (intermodal)* – different modes take different path lengths (multimode only).
- *Chromatic* = *material* (n changes with wavelength) + *waveguide* dispersion.
- **Fix:** single-mode fibre, graded-index fibre, dispersion-compensating fibre, narrow-linewidth lasers.

| Point | Attenuation | Dispersion |
|---|---|---|
| What happens | Power falls | Pulse spreads |
| Unit | dB/km | ps/(nm·km) or ns/km |
| Limits | Distance | Bit rate (bandwidth) |
| Fix | Amplifier / repeater | SMF, graded index, compensation |

### Low-loss transmission windows (silica fibre)
| Window | Wavelength | Typical loss | Notes |
|---|---|---|---|
| 1st | **850 nm** | ~2–3 dB/km | Cheap LEDs, multimode LANs |
| 2nd | **1310 nm** | ~0.35–0.4 dB/km | Zero dispersion point of standard SMF |
| 3rd | **1550 nm** | ~0.2–0.25 dB/km | **Lowest loss; most popular** for long-haul and DWDM (EDFA works here) |
(GfG gives 0.4 dB/km at 1310 nm and 0.25 dB/km at 1550 nm; other values not from GfG.)

### Block diagram of a long-haul optical fibre system
```
Data ─▶ Encoder/Modulator ─▶ Laser (TX) ─▶ ══fibre══ ─▶ EDFA/Repeater ─▶ ══fibre══ ─▶ Photodetector (RX) ─▶ Amplifier + Decoder ─▶ Data
```
**Long-haul WDM system:**
```
λ1 TX ─┐                                                       ┌─▶ λ1 RX
λ2 TX ─┼─▶ WDM MUX ─▶ fibre ─▶ EDFA ─▶ fibre ─▶ EDFA ─▶ WDM DEMUX ┼─▶ λ2 RX
λn TX ─┘                                                       └─▶ λn RX
```
Each transmitter uses a different wavelength; the MUX combines them; in-line EDFAs boost all wavelengths together (every ~80–100 km); the DEMUX separates them.

![Cut-away diagram of an optical fibre cable showing, from the centre outwards, the Core, then the Cladding, then the Coating, then the Strength Member, then the Outer Jacket](images/optical-fiber-structure.png)

*The complete optical link runs **transmitter (laser or LED) -> fibre -> receiver (photodetector)**, and this picture opens up the middle part. Light travels only in the **core**; the **cladding** has a slightly lower refractive index, which is what causes **total internal reflection** and keeps the light trapped inside. The **coating, strength member and outer jacket** add no optical function at all — they exist purely to protect the glass from moisture and from being pulled apart during installation. (Diagram: GeeksforGeeks, "Optical Fibre Cable".)*
Electrical data becomes light at the transmitter, the fibre guides the light, and the receiver turns it back into electrical data.

### Decibel basics
- `dB = 10 log10(P_out / P_in)` (a ratio). `dBm = 10 log10(P / 1 mW)` (an absolute power).
- **3 dB** means power is **halved** (−3 dB) or **doubled** (+3 dB), because 10 log10(2) ≈ 3. 10 dB = ×10, 20 dB = ×100.
- 1 mW = 0 dBm; 10 µW = −20 dBm; 1 µW = −30 dBm.
- In dB, losses simply **add**.

### Power budget calculation (common exam type)
`Received power = Transmit power − (fibre loss per km × length) − connector losses − splice losses − other losses`.

**Example 1:** 0 dBm − (0.2 dB/km × 50 km) − 2 dB = **−12 dBm**.

**Example 2 – maximum length (PON):** Tx 5 dBm, Rx sensitivity −14 dBm, fibre 0.35 dB/km, splitter 14 dB, 2 splices × 0.1 dB, 2 connectors × 0.75 dB.
1. Budget = 5 − (−14) = 19 dB.
2. Fixed losses = 14 + 0.2 + 1.5 = 15.7 dB.
3. Left for fibre = 19 − 15.7 = 3.3 dB.
4. D = 3.3 / 0.35 ≈ **9.43 km**.

**Example 3 – minimum launch power:** 1550 nm, 50 km, 0.2 dB/km, a connector every 2 km (0.5 dB each), need 10 µW at receiver.
1. Fibre loss = 50 × 0.2 = 10 dB.
2. Sections = 50/2 = 25 → joints = 24 → 24 × 0.5 = 12 dB.
3. Total loss = 22 dB.
4. Pr = 10 log10(10 µW / 1 mW) = −20 dBm.
5. Pt = −20 + 22 = **+2 dBm ≈ 1.58 mW**.

**Example 4 – WDM link with stop-and-wait:** 250 km, n = 1.5, 50 channels × 10 Gbps, 1 GB file, 54-byte ACK, frames of 1500 bytes (assumed).
1. v = 3×10⁸/1.5 = 2×10⁸ m/s → Tp = 1.25 ms.
2. R = 50 × 10 = 500 Gbps.
3. Tt(frame) = 12,000 / 5×10¹¹ = 0.024 µs; Tt(ACK) = 432 / 5×10¹¹ ≈ 0.00086 µs.
4. Cycle = Tt + 2Tp + Tack ≈ 2.500025 ms.
5. Frames = 10⁹ / 1500 ≈ 666,667 → total ≈ 666,667 × 2.500025 ms ≈ **1666.7 s (≈ 27.8 min)**. (Propagation dominates; stop-and-wait wastes the huge bandwidth.)

### Submarine cables
- **Why fibre instead of satellite under the sea:** far more bandwidth (Tbps), much lower delay (no 36,000 km trip to GEO → ~240 ms saved), lower cost per bit over the cable lifetime, not affected by rain/weather, more secure, ~25-year life.
- **Why submarine cables get damaged:** ship **anchors** and **fishing trawlers** (most common), **earthquakes and underwater landslides**, strong currents and abrasion on rocks, shark bites (rare), and ageing / power-feed faults.
- **Bangladesh:** connected through **SEA-ME-WE 4** (Cox's Bazar, 2006) and **SEA-ME-WE 5** (Kuakata, 2017) — **2** cables at the time of the exam; SEA-ME-WE 6 was being added (as of 2025, verify) (not from GfG). Operator: BSCPLC.

### Uses
Computer networking (backbone, links between office branches), Internet backbone and ISP links, TV/CATV, telephone trunks, military, medical endoscopy and illumination, undersea communication, sensors. MCQ: *"Fibre optical cable is used for"* → **data connectivity among the branches of offices**.

### Common exam traps & quick MCQ facts
- Working principle = **total internal reflection**, not refraction.
- Core refractive index **>** cladding refractive index.
- Critical angle θc = sin⁻¹(n2/n1).
- Single-mode → laser, long distance; multimode → LED, LAN.
- Lowest-loss window = **1550 nm** (~0.2 dB/km).
- 3 dB = half (or double) power.
- 0 dBm = 1 mW.
- Light in fibre travels at about **2×10⁸ m/s** (n ≈ 1.5).
- Fibre is immune to EMI and hard to tap; its drawback is cost, fragility, and **one-way light**.
- Fibre has the **highest bandwidth** of all guided media.
- Modal dispersion only exists in **multimode** fibre.
- Bangladesh submarine cables (exam time): **2** (SEA-ME-WE 4 and 5).

### How to answer the previous questions
- **"Which light phenomenon / principle in optical fibre?"** → total internal reflection.
- **"Core surrounded by a solid dielectric ___"** → cladding.
- **"How many submarine cables (Bangladesh)?"** → 2 (SEA-ME-WE 4, SEA-ME-WE 5).
- **"Disadvantage of optical fibre"** → unidirectional light propagation (also cost, fragility).
- **"Fibre cable is used for"** → connectivity among office branches (long, high-bandwidth links).
- **"Medium that uses light pulses"** → optical fibre.
- **"PON max length (5 dBm, −14 dBm, 0.35 dB/km, 14 dB splitter ...)"** → budget − fixed losses ÷ dB/km = 9.43 km (Example 2).
- **"Why fibre in submarine instead of satellite? Why is it damaged?"** → the two lists under Submarine cables.
- **"Structure and characteristics of fibre" (Bangla)** → core/cladding/buffer/jacket drawing + characteristics list.
- **"Working principle / principle of data transmission"** → TIR with two conditions + critical angle + 7 steps.
- **"Define attenuation and dispersion; block diagram of long-haul system"** → definitions + table + block diagram.
- **"How to fix attenuation?"** → repeaters/EDFA, low-loss fibre, 1550 nm, avoid bends, good splices/connectors.
- **"Low-loss windows; most popular; long-haul WDM diagram"** → 850/1310/1550 nm, 1550 most popular, WDM diagram.
- **"1550 nm, 50 km, 0.2 dB/km, connector every 2 km, 10 µW"** → 22 dB loss → +2 dBm ≈ 1.58 mW (Example 3).
- **"What is 3 dB?"** → half-power point: a 3 dB loss halves power, a 3 dB gain doubles it.
- **"Single-mode or multimode for LAN?"** → multimode, with reasons.
- **"250 km WDM link, stop-and-wait, 1 GB file"** → Example 4 steps (state frame-size assumption).

*Source (GfG): fiber-optics-and-types, modes-of-propagation-in-optical-fiber, single-mode-vs-multimode-fiber-cable, advantages-and-disadvantages-of-fibre-optic-cable — https://www.geeksforgeeks.org/computer-networks/fiber-optics-and-types/ ; https://www.geeksforgeeks.org/electronics-engineering/attenuation/ ; https://www.geeksforgeeks.org/electronics-engineering/graded-index-fiber/*

**Previous MCQ questions:**
- **অপটিক্যাল ফাইবারে আলোর কোন ঘটনাটি ঘটে?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*
- **An optical fiber has a signal solid dielectric cylinder knowns as the core which is surrounded by a solid dielectric ______ is called?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **অপটিক্যাল ফাইবার আলোর কোন নীতিতে কাজ করে?** *[BPSC Instructor 31.10.2022 compact it 68 (ET: N/A)]*
- **Submarine ক্যাবল কয়টি?** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 73 (ET: N/A)]*
- **Which is the disadvantage of Optical Fiber?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)], [Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*
- **Fiber optical cable is used for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*

**Previous Written questions:**
- **A fiber optic network is designed using single-mode fiber with an attenuation of 0.35 dB/km. The network includes a splitter with a 14 dB loss as specified in the datasheet. Additionally, there are two mechanical splices (each with 0.1 dB loss) and two connectors (each with 0.75 dB loss). Given the following parameters:**
- **(a) Why fiber optic cable is used in submarine instead of satellite?** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 431 (ET: BUET)]*
- **(b) Why the submarine cable is damaged under water?** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 432 (ET: BUET)]*
- **(ক) ফাইবার অপটিক ক্যাবলের গঠন ও বৈশিষ্ট্য ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 614 (ET: N/A)]*
- **Write down the Working principle of Optical Fibre.** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 649 (ET: BUET)]*
- **Define the attenuation and dispersion in an optical fiber. Draw the block diagram of a long-haul optical fiber communication system.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **Define the principle of data transmission through the fiber optic cable.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*
- **How can you do fix the signal attenuation problems?** *[BOF Assistant Programmer 2022 compact it 734 (ET: MIST)]*
- **Where are the low loss transmission windows of silicon based optical fiber and Which window is the most popular in communication and wave. Draw diagram of a long haul WDM Transmission system.** *[BTCL Assistant Manager (Technical) 2021 compact it 765 (ET: BUET)]*
- **A 1550nm fiber optic transmission Link if of 50km length without repeating with a signal mode fiber having loss of 0.2dB/km. The fiber is joined ever 2km with conductor each with 0.5dB loss. Determine the minimum average power which should be lunched in to the fiver in order to Tarantion an average optical power level of 10 micro-watts at the receiver.*…
- **কোন মাধ্যমে আলোর Pulse ব্যবহৃত হয়?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **What is 3dB?** *[BTRC Assistant Director (Technical) 2019 compact it 1145-1146 (ET: N/A)]*
- **From single mode fiber and multimode fiber which one is suitable for LAN?** *[NWPGCL Assistant Engineer (CSE) 2019 compact it 1153 (ET: RUET)]*
- A single-mode optical fiber communication link connects two locations 250\text{ km} apart using WDM technology with 50 channels, where each channel provides a bit rate of 10\text{ Gbps}. The refractive index of the fiber is 1.5, and data is transmitted using the Stop-and-Wait protocol. A 1\text{ GB} file is divided into suitable data frames, and after suc…

## Signals & Modulation (AM, FM, ASK, FSK, PSK, QAM) (6, 13)

### Signal basics (needed before modulation)
A **signal** is a changing quantity (voltage, light, radio wave) that carries information.
- **Analog signal:** continuous, smooth, infinite values (voice). **Digital signal:** discrete levels, usually 0 and 1.
- A **sine wave** is described by three things:
  - **Amplitude (A):** height (peak value), in volts.
  - **Frequency (f):** cycles per second, in Hz. **Period** T = 1/f.
  - **Phase (φ):** position of the wave relative to time 0, in degrees or radians.
- **Phase from a cycle offset:** `phase = fraction of cycle × 360°`. One full cycle = 360° = 2π rad.
  - Example (MCQ): offset **1/6 cycle** → 1/6 × 360 = **60°** = 1/6 × 2π = **π/3 rad ≈ 1.047 rad**.
  - Example 2: 1/4 cycle → 90° = π/2 rad.
- **Bandwidth** = highest frequency − lowest frequency of a signal.

### What is modulation?
Modulation is the process of **changing a carrier wave to carry information**. GfG: it is "superimposing a high-frequency carrier signal with a low-frequency message signal." The **carrier** has no information itself, only its own amplitude, frequency and phase. The **message (modulating) signal** is put into the carrier by changing one of these. Getting the message back at the receiver is **demodulation** (decoding a modulated signal). The device that does both is a **modem** (modulator–demodulator).

**Analogy:** your voice (message) is too weak to reach a far friend, so you put it on a fast vehicle (carrier). At the destination the passenger gets off (demodulation).

### Why do we need it?
- **Smaller antennas:** the antenna should be about one-tenth (λ/10, or λ/4) of the wavelength. Very low-frequency signals (below 5 kHz) would need huge antennas. Example: a 5 kHz signal has λ = 3×10⁸/5000 = 60 km → antenna ~6 km! At 1 MHz, λ = 300 m → antenna ~30 m.
- **Longer wireless range** without cables and lower infrastructure cost (saves transmit energy).
- **Less interference**, better reception quality.
- **Multiplexing:** many signals (from various sources) can share one channel using different carriers.
- **Bandwidth adjustment** to suit the channel.
Used in Wi-Fi, FM radio, mobile phones.
- Trap: modulation does **not** make the system simpler and cheaper — it adds circuits. So *"Which is not a purpose of modulation?"* → **"to make the system simpler and cost-effective"**.

### Types of modulation (overview)

| Message | Carrier | Name | Examples |
|---|---|---|---|
| Analog | Analog (sine) | Analog modulation | AM, FM, PM |
| Digital | Analog (sine) | Digital modulation (shift keying) | ASK, FSK, PSK, QAM |
| Analog | Pulse train | Pulse modulation | PAM, PWM, PPM, PCM, DM |

### Analog modulation (analog message on analog carrier)
- **AM (Amplitude Modulation):** only the amplitude of the carrier changes; frequency and phase stay fixed. Bandwidth = `2 × fm` (twice the message frequency). Simple (uses a multiplier) but more affected by noise. Used in AM radio; often chosen for long distance (medium/short waves travel far by ground/sky wave).
- **FM (Frequency Modulation):** only the frequency changes. Narrowband FM bandwidth ≈ `2 × maximum modulation frequency`; wideband FM needs much more. Made with a VCO (voltage-controlled oscillator). Better noise immunity and quality (FM radio).
- **PM (Phase Modulation):** only the phase changes. Bandwidth `2(h + 1)fm` (h = modulation index).

#### AM formulas (not from GfG unless marked)
- Modulation index `m = Am / Ac` (Am = message amplitude, Ac = carrier amplitude). m ≤ 1 to avoid over-modulation.
- Sidebands: **USB = fc + fm**, **LSB = fc − fm**. Bandwidth `B = 2fm` (GfG).
- Total power `Pt = Pc (1 + m²/2)`; efficiency `η = m² / (2 + m²)` (max 33.3% at m = 1).
- **Example (AM problem):** Ac = 10 V, Am = 5 V, fc = 1 MHz, fm = 5 kHz, Pc = 100 W.
  1. m = 5/10 = 0.5.
  2. USB = 1005 kHz, LSB = 995 kHz, B = 10 kHz.
  3. Pt = 100(1 + 0.25/2) = **112.5 W**; sideband power = 12.5 W; η = 0.25/2.25 = 11.1%.

#### FM formulas (GfG: Carson's rule)
- Frequency deviation `Δf = kf × Am` (kf = frequency sensitivity, Hz/V).
- Modulation index `mf = Δf / fm`.
- **Carson's rule:** `B = 2(Δf + fm) = 2fm(mf + 1)`; it holds ~98% of the FM power.
- NBFM (mf << 1): B ≈ 2fm. WBFM (mf >> 1): B ≈ 2Δf.
- **GfG example:** fm = 10 kHz, Δf = 4 kHz → B = 2(10 + 4) = **28 kHz**.
- **Exam example:** Am = 5 V, fm = 2 kHz, kf = 40 Hz/V.
  1. Δf = 40 × 5 = **200 Hz**.
  2. mf = 200 / 2000 = **0.1** (narrowband).
  3. B = 2(200 + 2000) = **4400 Hz = 4.4 kHz** (≈ 2fm = 4 kHz as NBFM).
- FM radio: Δf = 75 kHz, fm = 15 kHz → B = 2(75 + 15) = 180 kHz (≈ 200 kHz channel) (not from GfG).

#### AM vs FM

| Point | AM | FM |
|---|---|---|
| What changes | Amplitude | Frequency |
| Bandwidth | Small, 2fm (AM radio ~10 kHz) | Large, 2(Δf + fm) (FM radio ~200 kHz) |
| Noise / interference | More (noise adds to amplitude) | Less (receiver ignores amplitude) |
| Distortion | Higher | **Lower** |
| Sound quality | Lower | High fidelity |
| Range | **Long distance** (ground/sky wave) | Shorter, line of sight (VHF) |
| Circuit | Simple, cheap | More complex |
| Power efficiency | Low (carrier wastes power) | Constant amplitude, efficient amplifiers |
So: long distance → **AM**; low distortion → **FM**; low interference → **FM**.

### Digital modulation (digital data on an analog carrier)
- **ASK (Amplitude Shift Keying):** each symbol gets a different amplitude. Binary ASK: logic 1 = 12 V, logic 0 = 0 V (example) — **On-Off Keying (OOK)** when 0 = no carrier. Simple and clear, but weak against amplitude noise, and sudden amplitude changes waste bandwidth. Used in optical fibre (light on/off), IR remotes.
- **FSK (Frequency Shift Keying):** each symbol gets a different frequency (e.g. 1 = 50 MHz, 0 = 25 MHz). Robust against amplitude noise, but needs wider bandwidth and phase jumps spread the spectrum. Used in old modems, caller ID, Bluetooth (GFSK).
- **PSK (Phase Shift Keying):** each symbol gets a different phase. **BPSK** uses two phases (e.g. 0° and 180°; GfG example 0° and 90°) = 1 bit per symbol. **QPSK** uses four phases (45°, 135°, 225°, 315°) = 2 bits per symbol. Good bandwidth efficiency and noise immunity, but the receiver is complex and needs **coherent detection** (a phase reference); phase errors cause bit errors.
- **QAM (Quadrature Amplitude Modulation):** a mix of **ASK and PSK** (both amplitude and phase change). It puts two signals on two carriers that are 90° apart (I = cosine, Q = sine; orthogonal), so two message signals share one channel. It gives high data rate, good noise immunity and low error probability. Downsides: complex receiver, coherent demodulation, needs linear amplifiers that use more power. Used in Wi-Fi (256-QAM in Wi-Fi 5; 1024-QAM in Wi-Fi 6), cable modems and LTE.
- MCQ: *"Which is a digital modulation technique?"* → **PSK** (PCM and DM digitise an analog signal; they are not carrier modulation). *"Modulation used in data communication"* → **phase modulation / PSK and QAM** in modems.

**Steps of BPSK modulation:**
1. Convert bits to polar levels: 1 → +1, 0 → −1.
2. Multiply by the carrier cos(2πfct).
3. Bit 1 sends cos (0°), bit 0 sends −cos (180°).
4. Receiver multiplies by a locally generated carrier **in the same phase**, integrates over a bit, and checks the sign.

**Why coherent detection is needed for PSK:** information is in the **phase**; amplitude and frequency stay the same for 0 and 1. A receiver can only tell 0° from 180° if it has a **reference carrier with the exact same frequency and phase** (recovered by a PLL / Costas loop). Envelope (non-coherent) detection sees the same envelope for both symbols, so it fails. (DPSK avoids this by coding the change of phase.) (not from GfG)

**Advantages of PSK:** best noise / BER performance of the basic keying schemes, constant envelope (efficient amplifiers), good bandwidth efficiency (QPSK sends 2 bits in BPSK's bandwidth), widely used (Wi-Fi, satellite, RFID).

#### AM vs ASK and FM vs FSK

| Point | AM | ASK | FM | FSK |
|---|---|---|---|---|
| Message | Analog | Digital (0/1) | Analog | Digital (0/1) |
| What varies | Amplitude, continuously | Amplitude, 2 levels | Frequency, continuously | Frequency, 2 values |
| Bandwidth | 2fm | ≈ (1 + d) × baud | 2(Δf + fm) | ≈ (f1 − f2) + (1 + d) × baud |
| Noise tolerance | Poor | Poor | Very good | Good |
| Circuit complexity | Simple | Simplest | More complex | More than ASK |

### M-ary schemes and bits per symbol
In **M-ary** modulation `log2(M)` bits are sent together per symbol. `bits per symbol = log2(number of states)`. Examples: 16-ary = 4 bits, 64-QAM = 6 bits, 256-QAM = 8 bits.
- **Bit rate = baud rate × bits per symbol.** Example: 1000 baud with 16-QAM = 4000 bps.
- **Bandwidth (Forouzan):** `B = (1 + d) × S` where S = baud rate and d (0 to 1) depends on filtering.
- **MCQ example:** 12 Mbps with QPSK (2 bits/symbol), d = 0 → S = 6 Mbaud → **B = 6 MHz**.
- **Example 2:** 2400 baud, 64-QAM → 2400 × 6 = 14,400 bps.

**Why multilevel signals are preferred:** more bits per symbol → higher bit rate in the same bandwidth (better spectral efficiency).
**Challenges:** points are closer, so a little noise causes errors (needs higher SNR); needs linear amplifiers, precise carrier/phase recovery, complex equalisers and more power.

### Constellation diagrams
A **constellation diagram** shows each symbol as a dot: distance from centre = amplitude, angle = phase. More dots mean more bits per symbol but more errors in noise.

```
QPSK (4 points, 2 bits)      8-PSK (8 points on one circle, 3 bits)
      Q                               Q
  01  |  00                       *   *   *
   *  |  *                      *     |     *
 -----+-----  I               --*-----+-----*-- I
   *  |  *                      *     |     *
  11  |  10                       *   *   *

32-QAM (cross shape, 5 bits: 6x6 grid minus 4 corners)
        *  *  *  *
     *  *  *  *  *  *
     *  *  *  *  *  *
     *  *  *  *  *  *
     *  *  *  *  *  *
        *  *  *  *
```
**16-QAM variants:**
- (i) **3 amplitudes, 12 phases:** 3 rings; the 16 points are spread so that 12 different angles are used (e.g. 4 points on the inner ring, 8 on the middle, 4 on the outer, at alternating angles). Total = 16 symbols = 4 bits.
- (ii) **4 amplitudes, 8 phases:** 8 angles 45° apart, each angle carrying 2 amplitude levels, using 4 amplitude values overall → 8 × 2 = 16 points.
- Common square 16-QAM = 4 × 4 grid (3 amplitudes, 12 phases in practice). (not from GfG)

### BER vs SNR curve of BPSK and QPSK
- BER falls steeply (waterfall) as Eb/N0 rises.
- **BPSK and QPSK have the same BER vs Eb/N0 curve:** `Pb = Q(√(2Eb/N0))`; BER 10⁻⁵ needs about 9.6 dB. QPSK simply sends 2 bits per symbol (I and Q are two independent BPSKs), so it has double spectral efficiency for the same BER. Plotted against **symbol** SNR, QPSK needs 3 dB more. (not from GfG)
```
BER
1e-1 |\\
1e-2 | \\        BPSK = QPSK (same curve vs Eb/N0)
1e-3 |  \\
1e-4 |   \\
1e-5 |    \\_____
     +----------------- Eb/N0 (dB)
     0  2  4  6  8  10
```

### Baseband, passband, low-pass and band-pass channels
- **Baseband:** signal frequencies start near **0 Hz** (no carrier). Sent over a **low-pass channel** (bandwidth from 0 to f). Example: Ethernet on a LAN cable, a voice signal 0–4 kHz.
- **Passband:** signal shifted up around a **carrier** fc. Sent over a **band-pass channel** (bandwidth from f1 to f2, not starting at 0). Example: radio, TV, Wi-Fi, DSL.
- To send digital data over a band-pass channel we must **modulate**.

| Point | Low-pass channel (baseband) | Band-pass channel (passband) |
|---|---|---|
| Frequency range | 0 to f | f1 to f2 (f1 > 0) |
| Modulation | Not needed (line coding) | Needed |
| Example | LAN cable between two PCs | Radio link, telephone voice band |

### Homodyne vs heterodyne detection
- **Homodyne (direct conversion):** the received signal is mixed with a local oscillator of the **same frequency** as the carrier → directly back to baseband. Simple, few parts, but suffers DC offset and needs exact frequency/phase.
- **Heterodyne:** mixed with a local oscillator of a **different frequency**, giving a fixed **intermediate frequency (IF)**; the message is then detected from the IF. Better selectivity and gain.
- **Superheterodyne AM receiver block diagram:**
```
Antenna → RF amplifier → Mixer → IF amplifier (455 kHz) → Detector (envelope) → Audio amplifier → Speaker
                           ↑                                     │
                    Local oscillator (fc + 455 kHz)              └── AGC back to RF/IF amps
```
(not from GfG)

### Advantages and disadvantages of digital modulation (GfG)
Advantages: high noise immunity, easier encryption (security), compression (bandwidth efficiency), error detection/correction (accuracy), higher capacity (with TDMA). Disadvantages: needs ADC/DAC circuits (more cost), tight synchronisation of oscillators, uses more power than pulse modulation (PAM, PWM, PPM).
Applications: military, mobile networks, digital broadcasting (DAB, DVB), radar.

### Line coding vs modulation
**Line coding** maps digital data to a **digital** signal (NRZ, Manchester) for baseband. **Modulation** maps data onto an **analog carrier** for passband.

![Amplitude Modulation: three stacked waveforms showing the slow Modulating Signal on top, the fast Carrier Signal in the middle, and the Amplitude Modulation result at the bottom where the carrier's envelope traces the shape of the modulating signal](images/modulation-am.png)

![Frequency Modulation: the modulating signal, the carrier, and the FM result where the carrier's spacing tightens and loosens with the message while its height stays constant](images/modulation-fm.png)

![Phase Modulation: the modulating signal, the carrier, and the PM result where the carrier's phase shifts according to the message amplitude](images/modulation-pm.png)

*The chain is always **message signal + carrier wave -> modulator -> channel -> demodulator**, and the only question is **which of the carrier's three properties is varied**. Compare the bottom trace in each picture. **AM** varies the carrier's **amplitude** — notice the envelope copying the message shape, while the spacing of the cycles never changes. **FM** varies the **frequency** — the cycles bunch up and spread out while the height stays constant, which is why FM resists amplitude noise and sounds cleaner than AM. **PM** varies the **phase**, which is why FM and PM waveforms look so similar. Why modulate at all? To shift the signal to a frequency that can actually radiate from a reasonably sized antenna, and to let many signals share one medium at different carrier frequencies. The digital equivalents are **ASK, FSK and PSK**, which switch the same three properties between discrete levels instead of varying them smoothly. (Diagrams: GeeksforGeeks, "Analog to Analog Conversion (Modulation)".)*
The modulator mixes the message with the carrier. The demodulator at the far end pulls the original message out again.

### Common exam traps & quick MCQ facts
- Decoding a modulated signal = **demodulation**.
- Making the system simpler/cheaper is **not** a purpose of modulation.
- 1/6 cycle = **60° = π/3 rad**.
- QPSK = 2 bits/symbol; 12 Mbps QPSK (d = 0) → **6 MHz**.
- AM bandwidth = **2fm**; FM (Carson) = **2(Δf + fm)**.
- mf = Δf / fm; Δf = kf × Am.
- QAM = ASK + PSK combined.
- PSK needs **coherent** detection; FSK/ASK can use non-coherent.
- BPSK and QPSK have the **same** BER vs Eb/N0.
- bits per symbol = log2(M): 16-QAM = 4, 64-QAM = 6, 256-QAM = 8.
- Long distance → AM; low distortion and low interference → FM.
- PCM and DM are **digitisation** techniques, not carrier modulation.

### How to answer the previous questions
- **"Modulation used in data communication?"** → phase modulation (PSK/QAM in modems).
- **"1/6 cycle offset: phase?"** → 60°, π/3 rad.
- **"Bandwidth for 12 Mbps QPSK (d = 0)"** → 6 MHz.
- **"Not a purpose of modulation"** → making the system simpler and cheaper.
- **"Decoding a modulated signal"** → demodulation (choose "none of the above" if absent).
- **"Digital modulation technique?"** → PSK.
- **"BER vs SNR of QPSK and BPSK"** → waterfall curve; same curve vs Eb/N0.
- **"Baseband and passband" / "low-pass vs band-pass channel" (Bangla)** → definitions + table + examples.
- **"What is modulation? Why necessary?"** → definition + 5 reasons with the antenna calculation.
- **"AM problem"** → use m, sidebands, B = 2fm, Pt = Pc(1 + m²/2) as in the AM example.
- **"Compare AM vs ASK and FM vs FSK (scheme, bandwidth, noise, complexity)"** → the 4-column table.
- **"Advantages of PSK; why coherent detection"** → PSK advantages list + phase-reference reason.
- **"Constellation of QPSK, 8-PSK, 32-QAM; why multilevel; challenges"** → ASCII constellations + reasons + challenges.
- **"What is QAM?"** → ASK + PSK on I and Q carriers; bits = log2(M); uses.
- **"16-QAM with 3 amplitudes 12 phases / 4 amplitudes 8 phases"** → describe and sketch rings/angles.
- **"Homodyne vs heterodyne; superheterodyne AM receiver"** → definitions + block diagram.
- **"AM vs FM; long distance / low distortion / low interference"** → table; AM, FM, FM.
- **"FM: 5 V, 2 kHz, 40 Hz/V"** → Δf = 200 Hz, mf = 0.1, B = 4.4 kHz.

*Source (GfG): what-is-modulation, digital-modulation-techniques, analog-to-analog-conversion-modulation, quadrature-amplitude-modulation — https://www.geeksforgeeks.org/what-is-modulation/ ; https://www.geeksforgeeks.org/electronics-engineering/digital-modulation-techniques/ ; https://www.geeksforgeeks.org/electronics-engineering/carsons-rule/ ; https://www.geeksforgeeks.org/digital-logic/analog-to-analog-conversion-modulation/*

**Previous MCQ questions:**
- **Which of the following modulation is used in data communication?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **A sine wave is offset \frac{1}{6} cycle with respect to time 0. What is its phase in degrees and radians?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*
- **Which one is the bandwidth for a signal transmitting at 12 Mbps for QPSK (d=0)?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*
- **Which one is not the purpose of modulation in a communication system?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*
- **The action of decoding a modulated signal is known as -** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*
- **Which of the following is a digital modulation technique?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*

**Previous Written questions:**
- **Draw Bit Error Rate vs Signal to Noise Ratio curve of QPSK and BPSK.** *[NWPGCL Assistant Manager (ICT) 12.01.2024 compact it 293 (ET: BUET)]*
- **What is baseband and passband frequency?** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 499 (ET: N/A)]*
- **অথবা, (ক) Low-pass Channel এবং Band-pass Channel এর মধ্যে উদাহরণসহ পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 628 (ET: N/A)]*
- **What is modulation? Why is it necessary?** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 637 (ET: N/A)]*
- **Amplitude Modulation related problem. (Approximate)** *[NPCBL Executive Trainee (IT) 2022 compact it 644 (ET: BUET)]*
- **Compare between (i) AM and ASK and (ii) FM and FSK considering modulation scheme, bandwith requirement, noise tolerance and circuit complexity.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **What are the advantages of PSK and explain why coherent detection is necessary for demodulating the PSK signal?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **Draw the constellation diagram of QPSK, 8-PSK and 32-QAM. Why these multilevel signals prefereed and what are the challenges for multilevel modulation?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **a) What is QAM? Explain it.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1030 (ET: N/A)]*
- **b) Draw diagram for 16 QAM having? (i) 3 amplitudes, 12 phases (ii) 4 amplitudes, 8 phases** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1030-1031 (ET: N/A)]*
- **With appropriate figures, distinguish between homodyne and heterodyne detection processes. Draw the block diagram of a super heterodyne AM receiver.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **Difference between AM and FM. (a) Which is prefer for long distance communication? (b) Which has low distortion? (c) Which has low interference?** *[EGCB Assistant Engineer (CSE) 2022 compact it 716 (ET: BUET)]*
- **A sinusoidal modulating waveform of amplitude 5V and frequency of 2 kHz is applied to FM generator, which has a frequency sensitivity of 40Hz/volt. Calculate the frequency deviation, modulation index and bandwidth.** *[BOF Assistant Programmer 2022 compact it 734 (ET: MIST)]*

## Port Numbers & Sockets (9, 9)

### What is a port?
An IP address finds the **computer**. A **port number** finds the **program (application/service)** on that computer. Ports work at the **Transport layer** with TCP and UDP, so many applications can use the network at the same time without mixing up their data. Port numbers are **16-bit**: **0 to 65,535** (65,536 possible values).
**Analogy:** IP address = building address, port = flat number.

**Technical definition (GfG):** a port is a *logical identifier used to distinguish different applications or services on a device, allowing network traffic to reach the correct program*.

### Why ports exist
- **Service identification:** one PC can run a web server, a mail server and an SSH server at the same time — each listens on its own port.
- **Efficient routing inside the host:** the operating system reads the destination port of an arriving segment and hands the data to the right program (this is called **demultiplexing**; collecting data from many programs into one IP stream is **multiplexing**).
- **Traffic control and security:** firewalls allow or block traffic by port number (e.g. "allow TCP 443, block TCP 23").
- **Scalability:** a single server can support thousands of client connections because each client uses a different source port.

### How ports work — step by step
1. A server program starts and **listens** on a fixed port (e.g. a web server on TCP 80).
2. A client program asks its OS for a socket; the OS gives it a random **ephemeral (temporary) port**, e.g. 51234.
3. The client sends a segment: source IP:port = `10.0.0.5:51234`, destination IP:port = `203.0.113.9:80`.
4. IP delivers the packet to host 203.0.113.9 (Network layer job).
5. The Transport layer of the server reads the **destination port 80** and gives the data to the web server process (Transport layer job — **process-to-process delivery**).
6. The reply goes back with source and destination swapped (`203.0.113.9:80 → 10.0.0.5:51234`).

| Layer | Address used | Delivery type |
|---|---|---|
| Data link | MAC address (48-bit) | Node-to-node (hop-to-hop) |
| Network | IP address (32/128-bit) | Host-to-host |
| Transport | Port number (16-bit) | Process-to-process (port-to-port) |
| Application | Domain name / URL | User-level name |

So the answer to "which layer delivers data to the receiving **port**?" is the **Transport layer**.

### Port ranges

| Category | Range | Use |
|---|---|---|
| Well-known ports | 0 – 1023 | Standard services (HTTP, FTP, SSH), allocated by IANA to server services |
| Registered ports | 1024 – 49151 | Specific applications (MySQL 3306, SQL Server 1433, Oracle 1521) |
| Dynamic / private (ephemeral) | 49152 – 65535 | Temporary client connections |

- IANA = **Internet Assigned Numbers Authority** — keeps the official list.
- On Linux, only the **root/admin** user can open a listening port below 1024 (not from GfG).

### Types of ports (GfG classification)
1. **Physical ports** — hardware connectors: USB, Ethernet RJ-45, HDMI, audio jack.
2. **Logical / network ports** — software endpoints numbered 0–65535 (this topic). Also described as internal (LAN only) and external (internet-facing).
3. **Serial and parallel ports** — legacy hardware; serial sends one bit at a time, parallel sends many bits at once.
4. **Virtual ports** — software-defined ports for virtual machines, containers and internal app communication.

### Socket
**IP address + port number (+ protocol) = socket**, e.g. `192.168.1.5:80`. The socket identifies one end of a connection. GfG: *a socket is one endpoint of a two-way communication link between two programs running on the network*; it gives **inter-process communication (IPC)** across machines by creating named contact points.

- A TCP connection is uniquely identified by a **socket pair** (also called the **4-tuple / 5-tuple**): (source IP, source port, destination IP, destination port, protocol).
- Many clients can talk to the same server port 80 at once because their source IP or source port differ.
- A programming interface for network programs is also called a socket — **Berkeley sockets** on Unix/Linux and **Winsock** (Windows Sockets API) on Windows. Sockets and Winsock are therefore examples of **network programming interfaces (APIs / middleware-type system software)**.

#### Types of sockets

| Socket type | Transport | Nature | Analogy |
|---|---|---|---|
| **Stream socket** (`SOCK_STREAM`) | TCP | Connection-oriented, sequenced, reliable byte stream, no record boundaries | Telephone call |
| **Datagram socket** (`SOCK_DGRAM`) | UDP | Connectionless, each packet independent, may be lost/reordered | Posting letters in a mailbox |
| **Raw socket** (`SOCK_RAW`) | IP directly | Lets program build its own headers (ping, packet tools) (not from GfG) | — |

#### Socket programming functions (GfG)

| Function | Purpose | Used by |
|---|---|---|
| `socket()` | Create a socket | Client and server |
| `bind()` | Attach the socket to an IP + port (identification) | Server |
| `listen()` | Get ready to receive connections | Server |
| `connect()` | Start a connection to the server | Client |
| `accept()` | Accept an incoming connection (returns a new socket) | Server |
| `write()` / `send()` | Send data | Both |
| `read()` / `recv()` | Receive data | Both |
| `close()` | Close the connection | Both |

![State diagram for the server and client model of sockets: the server calls socket, then bind, then listen, then accept and blocks waiting; the client calls socket then connect; once connected both sides exchange data with read and write and finish with close](images/socket-state-diagram.png)

*Learn the two columns as a pair, because the order is what gets asked. **Server: socket() -> bind() -> listen() -> accept()**, then it blocks until someone arrives. **Client: socket() -> connect()**. The **bind()** is what ties the server to a **well-known port** (80, 443, 25) so clients know where to find it; a client normally skips bind and is given a temporary **ephemeral port** automatically. **accept() returns a brand-new socket** dedicated to that one client, leaving the original listening socket free for the next arrival — that is how one server handles many clients at once. After that both sides just **read()/write()** and finally **close()**. The pair **(IP address + port number)** is what defines a socket, and a connection is identified by the four-tuple of both ends. (Diagram: GeeksforGeeks, "Socket Programming in C/C++".)*

#### Small Python example (TCP echo)
```python
# server.py
import socket
s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)  # TCP stream socket
s.bind(("0.0.0.0", 5000))      # listen on all interfaces, port 5000
s.listen(1)                    # queue of 1 pending connection
conn, addr = s.accept()        # wait for a client
data = conn.recv(1024)         # read up to 1024 bytes
conn.send(data.upper())        # echo back in upper case
conn.close()

# client.py
import socket
c = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
c.connect(("127.0.0.1", 5000)) # OS picks an ephemeral source port
c.send(b"hello")
print(c.recv(1024))            # expected output: b'HELLO'
c.close()
```
- `AF_INET` = IPv4 family; `SOCK_STREAM` = TCP. For UDP use `SOCK_DGRAM` with `sendto()/recvfrom()` and no `listen/accept/connect`.

### Client and server ports
A server listens on a fixed well-known port (e.g. 80). The client picks a random high port (e.g. 51234). Example: a server on port 1223 is on a *registered* port (1024–49151), so a browser will not use it automatically — the URL must name it.

### Port vs IP address vs MAC address

| Point | MAC address | IP address | Port number |
|---|---|---|---|
| Size | 48 bits | 32 bits (IPv4) / 128 bits (IPv6) | 16 bits |
| Identifies | Network card | Host on a network | Process/service on a host |
| Layer | Data link | Network | Transport |
| Example | 00:1A:2B:3C:4D:5E | 192.168.1.10 | 443 |

### Well-known ports to memorise

| Port | Service | Transport |
|---|---|---|
| 20 / 21 | FTP (data / control) | TCP |
| 22 | SSH (secure shell, also SCP/SFTP) | TCP |
| 23 | Telnet | TCP |
| 25 | SMTP | TCP |
| 53 | DNS | UDP and TCP |
| 67 / 68 | DHCP (server / client) | UDP |
| 69 | TFTP | UDP |
| 80 | HTTP | TCP |
| 88 | Kerberos | TCP, UDP |
| 110 | POP3 | TCP |
| 123 | NTP | UDP |
| 137–139 | NetBIOS | TCP, UDP |
| 143 | IMAP | TCP |
| 161 / 162 | SNMP (agent / trap) | UDP |
| 179 | BGP | TCP |
| 389 | LDAP (not from GfG) | TCP |
| 443 | HTTPS (HTTP over SSL/TLS) | TCP |
| 465 | SMTPS (SMTP over SSL) | TCP |
| 587 | SMTP message submission | TCP |
| 636 | LDAP over SSL | TCP |
| 993 | IMAPS (IMAP over SSL) | TCP |
| 995 | POP3S (POP3 over SSL) | TCP |
| 1433 | Microsoft SQL Server | TCP |
| 1521 | Oracle database listener (default) | TCP |
| 2483 / 2484 | Oracle DB client (plain / SSL) | TCP, UDP |
| 3306 | MySQL | TCP |
| 3389 | RDP (remote desktop) | TCP |
| 5432 | PostgreSQL | TCP |
| 5900 | VNC | TCP |
| 8080 | Alternative HTTP / web servers, proxies | TCP |

### Full forms often asked with ports

| Short | Full form | Port |
|---|---|---|
| SSH | Secure Shell | 22 |
| FTP | File Transfer Protocol | 20/21 |
| SMTP | Simple Mail Transfer Protocol | 25 |
| DNS | Domain Name System | 53 |
| IMAP | Internet Message Access Protocol | 143 |
| POP | Post Office Protocol (v3) | 110 |
| HTTP | HyperText Transfer Protocol | 80 |
| HTTPS | HyperText Transfer Protocol Secure | 443 |
| DHCP | Dynamic Host Configuration Protocol | 67/68 |
| SNMP | Simple Network Management Protocol | 161/162 |
| TFTP | Trivial File Transfer Protocol | 69 |
| NTP | Network Time Protocol | 123 |

### Services that use both TCP and UDP
**DNS (53)** is the classic answer: UDP for normal small queries, TCP for large responses (> 512 bytes) and zone transfers. VoIP signalling (SIP, 5060), Kerberos (88) and LDAP also use both. TCP and UDP keep separate port tables, so `TCP 53` and `UDP 53` are different doors.

| Uses TCP only | Uses UDP only | Uses both |
|---|---|---|
| HTTP, HTTPS, FTP, SMTP, POP3, IMAP, SSH, Telnet, BGP | DHCP, TFTP, SNMP, NTP, RIP (520) | DNS, Kerberos, SIP, LDAP |

### Describe TCP/IP protocols and their ports (written answer skeleton)
- **Application layer:** HTTP 80, HTTPS 443, FTP 20/21, SMTP 25, POP3 110, IMAP 143, DNS 53, DHCP 67/68, SNMP 161, Telnet 23, SSH 22.
- **Transport layer:** TCP (connection-oriented, reliable) and UDP (connectionless, fast) — these carry the port numbers in their headers (16-bit source port + 16-bit destination port).
- **Internet layer:** IP, ICMP, ARP — no port numbers here (ICMP has types/codes, not ports).
- **Network access layer:** Ethernet, Wi-Fi.

### Troubleshooting: server on a non-standard port (e.g. 1223)
1. Put the port in the URL: `http://www.example.com:1223` — browsers try 80/443 by default.
2. Check the service is listening: `netstat -an | find "1223"` (Windows) or `ss -tlnp | grep 1223` (Linux).
3. Test reachability of that port: `telnet www.example.com 1223` or `Test-NetConnection www.example.com -Port 1223`.
4. Check DNS: `nslookup www.example.com` gives the right IP.
5. Open the port in the server firewall and any network firewall/NAT (port forwarding 1223 → server).
6. Check the service binds to the right interface (`0.0.0.0`, not only `127.0.0.1`).

### Advantages and limits of port-based design
- **Advantages:** many apps share one IP; simple firewall rules; standard well-known ports make services easy to find.
- **Limits:** a port only says *where*, not *who* — attackers can run traffic on port 80/443 to bypass simple firewalls; port scans reveal open services; NAT must rewrite ports (PAT).

### Common exam traps & quick MCQ facts
- Port number size = **16 bits** → max **65535**.
- IP + port = **socket**; socket pair identifies a **connection**.
- Ports belong to the **Transport layer** (TCP/UDP header), not the Network layer.
- Well-known 0–1023; registered 1024–49151; dynamic 49152–65535.
- FTP uses **two** ports: 20 data, 21 control.
- DHCP: server **67**, client **68**, over UDP.
- SNMP: **161** queries, **162** traps.
- DNS = **53**, both TCP and UDP.
- HTTPS = **443**; HTTP alternative = **8080**.
- Oracle listener default = **1521**; MySQL = **3306**; SQL Server = **1433**; PostgreSQL = **5432**.
- Telnet 23 is **unencrypted**; SSH 22 is encrypted.
- RDP = **3389**.
- Sockets and **Winsock** are network programming interfaces (APIs).
- Stream socket = TCP; datagram socket = UDP.
- ICMP (ping) has **no port numbers**.

### How to answer the previous questions
- **"IP address + port number is called?"** → socket.
- **"Sockets and Winsock are examples of what kind of software?"** → network programming interface / API (system-level communication software).
- **"Port of Oracle DB / DNS / HTTPS"** → 1521 / 53 / 443.
- **"Which service uses both TCP and UDP?"** → DNS (choose DNS among options).
- **"Which layer delivers data to the receiving port?"** → (c) Transport layer.
- **"Protocol name and full form table" / "Full form and port of SSH, FTP, SMTP, DNS, IMAP"** → use the full-forms table above.
- **"Port of HTTP, HTTPS, FTP, SMTP, POP"** → 80, 443, 20/21, 25, 110.
- **"Describe TCP/IP protocols and their ports"** → layer-wise skeleton above.
- **"Server on port 1223 not reached — how to solve?"** → the 6-step troubleshooting list (URL with :1223, listening, firewall, DNS, NAT).
- **BCC short questions on ports** → define port, range, socket, and give 4-5 well-known ports.

*Source (GfG): what-is-ports-in-networking, 50-common-ports-you-should-know, socket-in-computer-network, tcp-ip-ports-and-its-applications — https://www.geeksforgeeks.org/computer-networks/what-is-ports-in-networking/ ; https://www.geeksforgeeks.org/computer-networks/50-common-ports-you-should-know/ ; https://www.geeksforgeeks.org/computer-networks/socket-in-computer-network/*

**Previous MCQ questions:**
- **The combination of an IP address and a port number is known as ____.** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*
- **The combination of an IP address and a port number is known as ____.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)]*
- **Sockets and Winsock কোন ধরনের সফটওয়্যারের উদাহরণ?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*
- **Answer the following short questions: 5*2=10 \*\*(Bangladesh Computer Council (BCC) Post: AP/TW Mark: 4*10=40; Date: 18 Oct 2025) \*\*** *[bitbox it book 242]*
- **What is the port address of Oracle Database?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*
- **DNS port number is:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*
- **Which of the following services uses both TCP and UDP ports?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*
- **Which of the following protocol used TCP and UDP ports?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*
- **Which of the following protocols uses both TCP and UDP ports?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*

**Previous Written questions:**
- **Which layer data packet receive port from sender to destination? (a) Data link layer (b) Network layer (c) Transport layer (d) None** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **For the following description of various IP networking protocols write down the protocol name and its full form in the following table:** *[BTCL Assistant Manager (Technical) 2021 compact it 764 (ET: BUET)]*
- **a. What is SQL, b. What is API c. What is recursion d. DNS port number?** *[Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15 [bitbox it book 91-92]]*
- Full Form and Port Number – SSH, FTP, SMTP, DNS, IMAP. *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*
- **What is the port number used by DNS?** *[BBA Assistant Programmer 12.07.2025 compact it 1432 (ET: BUET)], [BCC Assistant Programmer 18.10.2025 compact it 1442 (ET: BCC)], [BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **HTTPS এর পোর্ট নাম্বার কত?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Write the port address of the following applications of data communications. (i) HTTP; (ii) HTTPS; (iii) FTP; (iv) SMTP; (v) POP** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 671 (ET: N/A)]*
- **Describe TCP/IP protocols and its ports.** *[BDCCL Assistant Engineer (Network) 2022 compact it 742 (ET: N/A)]*
- **A server has port number 1223. A user is requesting the server (www.example.com) but it is showing server is not reached. How can you solve this?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1032 (ET: BUET)]*

## Network Types (PAN, LAN, MAN, WAN, Intranet, Extranet) (8, 10)

### What is a computer network?
A **computer network** is a group of two or more computers and devices (nodes) linked together by a **transmission medium** (cable or radio) so they can **share data and resources** — files, printers, Internet access, applications.
- **Networking** = connecting computers/devices so they can communicate.
- **Internetworking** = connecting **two or more separate networks** (LAN to LAN, LAN to WAN) through routers/gateways so they act as one larger network. The **Internet** is the biggest internetwork ("network of networks").

**Basic components of any network:** nodes (PCs, phones, servers), NIC (network interface card), transmission medium (twisted pair, fibre, radio), connecting devices (hub, switch, router, access point, modem), protocols (TCP/IP, Ethernet), and network software (OS, drivers).

**Why networks?** Resource sharing, communication (email, chat, video), centralised data, backup, lower cost (one printer for all), remote access.

Networks are classified in three main ways (GfG): **by area**, **by transmission style**, **by ownership/access**.

### Classification by area covered

**PAN – Personal Area Network**
- Range: **under 10 m** (1–10 m). Connects personal devices around one person: phone, tablet, laptop, earbuds. Uses Bluetooth, NFC, infrared, USB.
- Pros: no cables, low energy. Cons: very small coverage, low bandwidth, interference.
- **Components needed:** personal devices (phone, laptop, smartwatch), a **Bluetooth/NFC/IR radio** in each device (or USB cable for wired PAN), a master device (e.g. phone as Bluetooth master in a **piconet** of up to 8 active devices), and pairing/security software.
- Types: **wired PAN** (USB, FireWire) and **wireless PAN / WPAN** (Bluetooth — IEEE 802.15.1, ZigBee — 802.15.4).
- Example: smartphone + wireless earbuds + smartwatch; Body Area Network (health sensors).

**LAN – Local Area Network**
- Range: **up to ~2 km**: a home, office, building or small campus. Speed **100–1000 Mbps** today (older 4–16 Mbps). Uses Ethernet (twisted pair, coax) or Wi-Fi, connected by a switch with private IP addressing.
- Pros: fast transfer, easy setup, shares printers/scanners/files. Cons: small area, limited scaling, congestion when overused.
- Standards: **IEEE 802.3** (Ethernet), **IEEE 802.11** (Wi-Fi / WLAN).

**CAN – Campus Area Network**
- Interconnects several LANs across a campus or nearby buildings under one management (a university or a corporate campus). Uses Ethernet and fibre. Bigger than a LAN, smaller than a MAN.

**MAN – Metropolitan Area Network**
- Range: **5–50 km**: a city or between nearby cities. Uses fibre, microwave, Metro Ethernet. Can work as an ISP network. Standard: **DQDB (Distributed Queue Dual Bus, IEEE 802.6)**. WiMAX (IEEE 802.16) is a wireless MAN (WMAN).
- Pros: faster than a WAN over a city. Cons: expensive setup, congestion, lower fault tolerance and security.
- Example: two branches of a company **in the same city** → MAN; city cable-TV network.

**WAN – Wide Area Network**
- Range: **above 50 km** (often > 100 miles): countries and continents. Uses telephone lines, radio waves, satellites, leased lines, MPLS. The **Internet** is the largest WAN. Can be private (a bank's network) or public. Gives access to **regional service providers**.
- Pros: global reach, remote resource access. Cons: costly, slower than LAN, weaker fault tolerance, more errors and delay.
- Example: branches in **different cities** → WAN; a bank's nationwide ATM network.

**Other names you may see**
- **SAN – Storage Area Network:** high-speed network that connects servers to shared disk storage (Fibre Channel, iSCSI). (not from GfG)
- **EPN – Enterprise Private Network:** a company's own network linking its sites. (not from GfG)
- **HAN – Home Area Network:** a LAN inside a house. (not from GfG)
- **WLAN / WMAN / WWAN:** wireless versions of LAN / MAN / WAN.

| Type | Area | Speed | Owner | Example | Typical technology |
|---|---|---|---|---|---|
| PAN | < 10 m | Low | One person | Phone + Bluetooth earbuds | Bluetooth, NFC, USB |
| LAN | up to 2 km | High | One organisation | Office, school lab | Ethernet, Wi-Fi |
| CAN | campus | High | One organisation | University | Ethernet, fibre |
| MAN | 5–50 km | Medium | Company / city / ISP | City cable network | Fibre, Metro Ethernet, DQDB |
| WAN | > 50 km | Lower | Many / ISPs | The Internet | Leased lines, satellite, MPLS |

### LAN vs MAN vs WAN (exam table)

| Point | LAN | MAN | WAN |
|---|---|---|---|
| Full form | Local Area Network | Metropolitan Area Network | Wide Area Network |
| Area | Building/campus | City | Country/world |
| Speed | Highest | Medium | Lowest |
| Delay (propagation) | Very small | Moderate | Large |
| Fault tolerance | High | Lower | Lower |
| Congestion | Low | More | High |
| Design & maintenance | Easy | Harder | Hardest |
| Cost | Low | Higher | Highest |
| Ownership | Private | Private or public | Private or public |

### Classification by communication style
- **Point-to-point:** a dedicated link between two devices; one-to-one; needs routing when there are many hops (Internet, leased lines, telephone). Low delay, not scalable.
- **Multipoint:** many devices share one channel (cheap, can congest).
- **Broadcast:** a shared medium; one sender, all receive; no dedicated paths (Ethernet, Wi-Fi). Each frame has a destination address so only the right node keeps it.

### Classification by ownership
- **Private network:** owned by one person or organisation, restricted access with authentication (office LAN, corporate intranet).
- **Public network:** owned by service providers or government, open access with little authorisation (Internet, public Wi-Fi, cellular).
- **Hybrid network:** a mix of private and public parts (a corporate network connected to the Internet, enterprise cloud — private + public cloud, banking platforms, VPN over the Internet).

#### Public vs private network

| Point | Public network | Private network |
|---|---|---|
| Access | Anyone | Only authorised users |
| Owner | ISP / government / telecom | One organisation |
| IP addresses | Public, globally unique | Private (10.x, 172.16–31.x, 192.168.x) behind NAT |
| Security | Lower, needs encryption | Higher, controlled |
| Cost to user | Cheap (shared) | Costly (own equipment/leased lines) |
| Example | Internet, public Wi-Fi | Bank's internal LAN |

An **IP address** is the logical 32-bit (IPv4) or 128-bit (IPv6) number that identifies a device on an IP network (see IPv4 topic).

### Classification by architecture (also asked)
- **Client-server:** central server gives services; clients request (web, mail).
- **Peer-to-peer (P2P):** every node is equal, shares directly (BitTorrent, small home LAN).

### Switching classification (old MCQ)
- **Circuit-switched** (telephone), **packet-switched** (Internet), **message-switched** (store-and-forward).
- A network in which a **human operator** must route signals (old manual telephone switchboard) is called a **T-switched (manually switched) network** (not from GfG, verify).

### Internet, Intranet and Extranet

| Point | Internet | Intranet | Extranet |
|---|---|---|---|
| Access | Public, open to all | Private, employees only | Restricted: employees + authorised outsiders |
| Scope | Worldwide | Inside one organisation | Organisation + chosen partners |
| Purpose | Global communication | Internal collaboration | Secure work with suppliers, partners, clients |
| Security | Needs protection | Organisation's controls | Extra access control, encryption, authentication |
| Owner | No single owner | The organisation | Organisation(s) involved |
| Target users | General public | Employees | Employees, suppliers, partners, clients |
| Example | Public websites | Employee portal, HR system | Supplier ordering portal, dealer portal |

- **Intranet** (GfG): *a private network used within an organization for internal communication and resource sharing*. It uses Internet technology (TCP/IP, web browsers) but stays behind a firewall.
- **Extranet** (GfG): *a controlled extension of an organization's Intranet that gives authorised external users access to selected resources*. So **extranet allows outsiders (partners/vendors/customers) limited access to the company intranet**.
- **VPN (Virtual Private Network):** a private network built over the public Internet using encryption ("a private network based on a public network"). Extranets are often reached over VPN.

![Three concentric circles: the outermost is the Internet, labelled The World; inside it the Extranet, reaching suppliers, customers and collaborators; and at the centre the Intranet, marked the company only](images/intranet-extranet.png)

*Three rings, three audiences — that is the entire distinction. The **Intranet** is the innermost circle, reachable by **employees only**, and it is the company's private network. The **Extranet** extends a controlled slice of that outward to **trusted outsiders — suppliers, customers, partners** — usually through a login or a VPN, so it is an intranet with selected doors opened. The **Internet** is everything, open to the world. The key exam line: **an extranet is a part of the intranet deliberately exposed to specific external parties, not a separate network**. (Diagram: GeeksforGeeks, "Difference between Intranet and Extranet".)*

### Access network
An **access network** is the part that **physically connects an end system (home/office PC) to its first router — the edge router of the ISP**. It is the "last mile".

| Access type | Medium | Notes (GfG) |
|---|---|---|
| DSL / ADSL | Telephone copper line | Voice + data together; about 24 Mbps down, 2.5 Mbps up (ADSL2+) |
| Cable / HFC | Coaxial + fibre (hybrid fibre-coax) | Cable-TV operators; shared bandwidth |
| FTTH | Optical fibre to the home | Fastest, most future-proof, high initial cost |
| Ethernet | Twisted pair / coax | Enterprise and campus access |
| Wireless LAN (Wi-Fi) | Radio via access point | Homes, offices, public hotspots |
| Cellular 3G/4G LTE/5G | Radio via base station | Mobile access; 5G for VR, autonomous cars |
| Satellite | Radio via satellite | Remote areas; high latency |
| WiMAX | Wide-area radio | Rural/suburban |
| PLC | Electric power wiring | Low-cost alternative |
| Others | Bluetooth, NFC, ZigBee, LoRaWAN | Short-range / IoT access |

### Setting up a network for an office (written approach)
1. **Choose type:** a **LAN** (wired Ethernet + Wi-Fi = hybrid LAN) in a **star topology** around a switch.
2. **Devices:** PCs with NICs, a **managed switch** (Gigabit), a **router/firewall**, Wi-Fi **access point**, **modem/ONU** from the ISP.
3. **Cabling:** Cat-6 UTP to each desk; fibre for backbone between floors.
4. **Addressing:** private IP range (e.g. 192.168.10.0/24) with **DHCP**; **NAT** on the router for Internet.
5. **Features to prefer:** high speed, security (firewall, WPA2/WPA3, VLANs for departments), shared printer/file server, scalability, central management.
6. **Internet-only network:** ISP connection (FTTH/leased line) → router with NAT + firewall → switch/Wi-Fi → clients; DNS from ISP or public resolver; no internal servers needed; bandwidth plan per user; content filtering if required.

### Advantages and disadvantages of computer networks
- **Advantages:** resource sharing, communication, central data storage, backup, cost saving, flexibility, remote access.
- **Disadvantages:** security threats (virus, hacking), setup cost, needs skilled admin, single point of failure (central server/switch), privacy issues.

![Types of Networks chart in three columns: Based on Area Covered lists Personal Area Network, Local Area Network, Metropolitan Area Network and Wide Area Network; Based on Types of Communication lists Point-to-Point, Multipoint and Broadcast Networks; Based on Type of Architecture lists Peer-to-Peer, Client-Server and Hybrid Networks](images/network-types.webp)

*Networks are classified three different ways, and exam questions can come from any column. The **first column is the one asked most often** — learn it with the distances attached: **PAN under 10 m** (Bluetooth, personal devices), **LAN up to about 2 km** (a building or campus, usually Ethernet), **MAN about 5-50 km** (a city), **WAN over 50 km** (countries and continents, using leased lines, radio or satellite). A **CAN (Campus Area Network)** sits between LAN and MAN. (Diagram: GeeksforGeeks, "Types of Area Networks - LAN, MAN and WAN".)*
Each step covers a larger area than the one before. The Internet is the biggest WAN.

### Common exam traps & quick MCQ facts
- Order by size: **PAN < LAN < CAN < MAN < WAN**.
- **DQDB (IEEE 802.6)** is the MAN standard.
- Ethernet = **IEEE 802.3**; Wi-Fi = **802.11**; Bluetooth = **802.15.1**; WiMAX = **802.16**.
- Two branches in **same city** → **MAN**; **different cities/countries** → **WAN**.
- Network spanning **> 100 miles** giving access to regional providers → **WAN**.
- Network used by large organisations over regional, national or global area → **WAN** (enterprise WAN).
- **Private network over a public network** → **VPN**.
- **Extranet** = intranet + limited access for outside partners.
- **Intranet** uses Internet (TCP/IP, web) technology but is private.
- Internet = largest WAN; has **no single owner**.
- **Hybrid network** example: a corporate LAN connected to the Internet / private + public cloud.
- Access network = connection from end system to the **edge router**.
- PAN range ≈ 10 m; Bluetooth piconet = 1 master + 7 active slaves.
- FTTH = most expensive but most future-proof access.

### How to answer the previous questions
- **"Network > 100 miles giving access to regional service providers"** → WAN.
- **"Example of hybrid network"** → pick the option that mixes private + public (e.g. corporate LAN joined to the Internet, hybrid cloud).
- **"Private network based on public network"** → VPN.
- **"Extranet allows-"** → limited access for authorised outsiders (partners, suppliers, customers) to an organisation's intranet.
- **"DQDB is a standard for"** → MAN.
- **"Network needing human intervention to route signals"** → T-switched (manual switch) network (verify).
- **"Network used by large organisations over regional/national/global area"** → WAN (enterprise network).
- **"Define computer network / networking and internetworking; describe types"** → definitions + area table + ownership + transmission style + LAN/MAN/WAN table.
- **"Two branches in the same city"** → (b) MAN.
- **"Public vs private network; what is IP address"** → the public/private table + IP definition.
- **"Which network for your office; justify" / "Internet-only network steps"** → the office setup steps.
- **"What is an access network? Describe available ones"** → definition + access-type table.
- **"Intranet vs Extranet"** → the 3-column table (drop the Internet column if asked only two).
- **"What is PAN? Needed components"** → PAN definition, range, wired/wireless types, components list.

*Source (GfG): types-of-area-networks-lan-man-and-wan, types-of-computer-networks, difference-between-internet-intranet-and-extranet, access-networks — https://www.geeksforgeeks.org/computer-networks/types-of-area-networks-lan-man-and-wan/ ; https://www.geeksforgeeks.org/computer-networks/types-of-computer-networks/ ; https://www.geeksforgeeks.org/computer-networks/difference-between-internet-intranet-and-extranet/ ; https://www.geeksforgeeks.org/computer-networks/access-networks/*

**Previous MCQ questions:**
- **What type of network provides access to the regional service providers and typically span distances greater than 100 miles?** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)]*
- **Which one is an example of hybrid network?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*
- **Which one of the following is a private network based on public network?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*
- **Extranet allows-** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*
- **Distributed Queue Dual Bus is a standard for------** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*
- **Distributed Queue Dual Bus is a standard for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **A network that requires human intervention of route signals is called a-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **A communication network which is used by large organizations over regional, national or global area is called-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*

**Previous Written questions:**
- **Define Computer Network. Describe different types of Computer Networks.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **Define networking and Internetworking. What are the different types of network? Explain in details.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 672 (ET: N/A)]*
- **If you have a company of two branch in the same city and they are connected. Which connection is used between then? (a) LAN (b) MAN (c) WAN (d) NONE** *[BCC Assistant Programmer 12.02.2021 compact it 811 (ET: BUET)]*
- **(i) Computer network কী? বিভিন্ন প্রকার Computer network সম্পর্কে আলোচনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 955-956 (ET: N/A)]*
- **(খ) Public and Private Network-এর মধ্যে পার্থক্য লিখুন? IP address কী?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1073 (ET: N/A)]*
- **(a) To setup a network among the computers of your office which type of network and network features will you prefer? Justify your choice?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1140-1141 (ET: N/A)]*
- **(b) Suppose, your office needs to setup a network which can uses for internet purpose only? What will be your steps to setup that network in terms of:** *[BPSC Assistant Programmer (ICT) 2019 compact it 1144 (ET: N/A)]*
- **What is an access network? Briefly describe the available access network.** *[BTRC Assistant Director (Technical) 2019 compact it 1147 (ET: N/A)]*
- **Differentiate between Intranet and Extranet.** *[Bangladesh Bank Assistant Maintenance Engineer 2016 compact it 1264 (ET: N/A)]*
- **What is Personal Area Network? What is needed component and explain?** *[Mongla Port Authority Assistant Programmer 2023 compact it 572 (ET: N/A)]*

## Data Link Layer, Flow Control & Congestion Control (6, 12)

### The Data Link layer (Layer 2)
It moves data between devices on the **same link/LAN** (node-to-node / hop-to-hop delivery). It cannot route across networks — that is the Network layer's job. It "organises raw bits from the physical layer into **frames**".
**Analogy:** the Network layer plans the whole trip (city to city); the Data Link layer drives each single road segment between two junctions.

**Services**
- **Framing:** adds a header and trailer to a packet to make a frame. Also marks where a frame starts and ends (flag bytes, bit/byte stuffing).
- **Addressing:** uses **MAC addresses** (48-bit physical address) to find devices on the local link.
- **Error control:** *detection* by parity, checksum and **CRC**; *correction* by **ARQ** (Stop-and-Wait, Go-Back-N, Selective Repeat) or **forward error correction** (Hamming code, Reed-Solomon).
- **Flow control:** Stop-and-Wait or Sliding Window.
- **Access control:** decides who may send on a shared medium (**CSMA/CD** for wired Ethernet, **CSMA/CA** for Wi-Fi).

**Not a Data Link layer job:** routing / path selection, logical (IP) addressing, end-to-end (process-to-process) delivery, congestion control across the network, encryption/compression (Presentation), session handling.

**Sublayers:** **LLC** (Logical Link Control, IEEE 802.2 – flow and error control, links to upper layer, multiplexes network protocols) and **MAC** (Media Access Control – medium access, hardware address, framing for the medium).

| Layer | Data unit (PDU) |
|---|---|
| Application/Presentation/Session | Data / message |
| Transport | Segment (TCP) / datagram (UDP) |
| Network | Packet |
| **Data Link** | **Frame** |
| Physical | Bits |

### Frame and trailer
**Frame:** header (addresses, type) + data (payload = network-layer packet) + trailer (error check, FCS).
- **Where is the trailer?** At the **end** of the frame, added by the **Data Link layer** only (other layers add headers only).
- **Why?** It holds the **FCS / CRC** check value. The sender can only compute the CRC after the whole data has passed through, so it is appended at the end; the receiver recomputes the CRC as bits arrive and compares it with the trailer. If they differ, the frame is corrupted and is dropped.
- **Example:** in an Ethernet frame the 4-byte **FCS (CRC-32)** is the trailer. In HDLC the trailer is FCS + closing flag `01111110`.

**Ethernet (IEEE 802.3) frame format:**
```
+----------+-----+---------+---------+-----------+---------------+-----+
| Preamble | SFD | Dest    | Source  | Type /    | Data          | FCS |
| 7 bytes  | 1 B | MAC 6 B | MAC 6 B | Length 2B | 46-1500 bytes | 4 B |
+----------+-----+---------+---------+-----------+---------------+-----+
```
| Field | Size | Purpose |
|---|---|---|
| Preamble | 7 bytes | Alternating 1010… pattern for clock synchronisation |
| SFD (Start Frame Delimiter) | 1 byte | `10101011` — marks frame start |
| Destination MAC | 6 bytes | Receiver's hardware address (unicast/multicast/broadcast FF:FF:FF:FF:FF:FF) |
| Source MAC | 6 bytes | Sender's hardware address |
| Type/Length | 2 bytes | ≥ 1536 (0x0600) = EtherType (0x0800 IPv4, 0x86DD IPv6, 0x0806 ARP); ≤ 1500 = length |
| Data + pad | 46–1500 bytes | Payload; padded if < 46 |
| FCS | 4 bytes | CRC-32 for error detection |

- Minimum frame (without preamble/SFD) = 6+6+2+46+4 = **64 bytes**; maximum = 6+6+2+1500+4 = **1518 bytes**. MTU of Ethernet = **1500 bytes**.
- Minimum size exists so that a sender is still transmitting when a collision comes back (CSMA/CD needs it).

### Flow control
Flow control **controls the speed of sending so the receiver is not overwhelmed**. Goals: stop **buffer overflow**, match speeds, keep the system stable, share resources fairly. It works at the **Data Link layer** (hop-to-hop) and the **Transport layer** (end-to-end, TCP window). These are the two OSI layers known for flow control.

**Two approaches (GfG)**
- **Feedback-based:** the receiver tells the sender when/how much to send (ACKs, window updates). Techniques: ready-signal handshaking; **credit-based** flow control (Fibre Channel: one frame per credit). TCP uses this.
- **Rate-based:** the sender sends at an agreed fixed rate with no feedback (streaming). Techniques: leaky bucket, token bucket, traffic shaping (delay excess) and policing (drop excess).

**Stop-and-Wait**
- Sender sends **one frame** and waits for an **ACK**. If no ACK comes before the **timeout**, it resends.
- Uses sequence numbers **0 and 1** to avoid duplicates. Cases: lost data → timer resends; lost ACK → resend after timeout; delayed ACK → sequence numbers prevent confusion.
- Efficiency: one frame per round-trip time (RTT). `Efficiency = 1 / (1 + 2a)`, where `a = propagation time / transmission time`.
- Pros: simple, reliable, fine for LANs. Cons: poor use of the link, bad for satellite/high-delay links.

![Stop-and-Wait ARQ timing diagram showing the sender transmitting a numbered frame, starting a timer, waiting for the acknowledgement from the receiver, and only then sending the next frame; if the timer expires before the ACK arrives the same frame is retransmitted](images/stop-and-wait-arq.png)

*The rule is in the name: **send one frame, then stop and wait for its acknowledgement before sending the next**. Three mechanisms make it reliable. A **timer** starts with each frame — if it expires, the frame is **retransmitted**. **Sequence numbers** (alternating 0 and 1) let the receiver spot a duplicate when an ACK was lost rather than the frame. And the **ACK number tells the sender which frame is expected next**. The weakness is efficiency: the link sits idle during the whole round-trip, which is why **Go-Back-N** and **Selective Repeat** sliding-window protocols allow several frames in flight at once. (Diagram: GeeksforGeeks, "Stop and Wait ARQ".)*
In Stop-and-Wait every frame waits for its acknowledgement before the next one is sent.

**Sliding Window**
- Sender may send **many frames** before waiting for ACKs. It keeps a **window** of unacknowledged frames and slides it forward as ACKs arrive. Keeps the pipe full (**pipelining**).
- Types: **Go-Back-N** (resend from the lost frame onward; receiver window = 1) and **Selective Repeat** (resend only the lost frame; receiver buffers out-of-order frames).
- Pros: much better use of bandwidth. Cons: more memory and complexity. TCP uses it.

| Point | Stop-and-Wait | Sliding Window |
|---|---|---|
| Frames sent before ACK | One | Many (window N) |
| Efficiency | Low, 1/(1+2a) | High, N/(1+2a) (max 1) |
| Implementation | Simple | Complex |
| Resources | Small | More buffers |
| Sequence numbers | 0, 1 (1 bit) | 0 … 2^k − 1 |

| Point | Go-Back-N | Selective Repeat |
|---|---|---|
| Sender window | 2^k − 1 | 2^(k−1) |
| Receiver window | 1 | Same as sender |
| Retransmits | Lost frame + all after it | Only lost frame |
| Receiver complexity | Simple | Needs buffering and sorting |
| Bandwidth waste | More | Less |

#### Key formulas (GfG)
- Transmission delay `Tt = L / B` (frame length / bandwidth).
- Propagation delay `Tp = d / v` (distance / signal speed).
- `a = Tp / Tt`.
- Stop-and-Wait efficiency `η = 1 / (1 + 2a)`; sliding window `η = N / (1 + 2a)` (if N ≥ 1 + 2a, η = 1).
- Throughput = η × B. Optimal window for 100 % use = `1 + 2a`. Sequence bits needed = `⌈log2(1 + 2a)⌉`.

#### Worked example 1 — GATE 2003 (the asked question)
Window = 5 packets, packet = 1000 bytes, Tt = 50 µs, Tp = 200 µs, ACK time negligible.
1. One cycle = Tt + 2Tp = 50 + 400 = **450 µs** (first packet sent, then wait for its ACK).
2. In that cycle A can send the whole window: 5 × 50 = 250 µs < 450 µs, so A sends 5 packets then idles.
3. Data per cycle = 5 × 1000 = 5000 bytes.
4. Throughput = 5000 bytes / 450 µs = **11.11 × 10^6 bytes/s ≈ 88.9 Mbps**.
(Check: B = 1000 B / 50 µs = 20 MB/s; a = 4; η = 5/9 = 0.556; 0.556 × 20 MB/s = 11.11 MB/s.)

#### Worked example 2 — Stop-and-Wait
B = 1 Mbps, frame = 1000 bits, Tp = 2 ms. Tt = 1000/10^6 = 1 ms; a = 2; η = 1/(1+4) = **20 %**; throughput = 0.2 Mbps. Window to reach 100 % = 1 + 2a = 5 frames → 3 sequence bits.

### Piggybacking
The receiver attaches its ACK to a **data frame it is sending back** (in a full-duplex/bidirectional link), so fewer separate ACK frames are needed.
- Advantage: saves bandwidth, fewer frames. Disadvantage: if the receiver has no data to send, the ACK is delayed — so a timer forces a separate ACK after a short wait.
- TCP does this: the ACK field rides on data segments.

### Congestion control
**Congestion** happens when too much data is sent at once, causing delay, packet loss or even network collapse (like a traffic jam). **Congestion control** = techniques to **prevent, detect and manage** it. Benefits: stability, less delay and loss, higher throughput, fair sharing, better user experience, prevents congestion collapse.
- **Causes:** too many senders, slow routers, small buffers, bursty traffic, low-bandwidth links, retransmissions making it worse.

**Open-loop (prevention) policies** (not from GfG): retransmission policy, window policy (Selective Repeat), discarding policy, acknowledgement policy, admission policy.
**Closed-loop (removal) methods** (not from GfG): **backpressure** (congested node stops receiving from upstream), **choke packet** (router sends a warning packet to the source), **implicit signalling** (source infers from delay/loss), **explicit signalling** (ECN bits forward/backward).

**Leaky bucket**
- Packets queue in a bucket and leave at a **fixed rate**; overflow is dropped. Simple but rigid and wastes bandwidth when traffic is bursty.

**Token bucket**
- Tokens are made at a fixed rate r and stored up to capacity C; a packet can leave only if it takes a token. It **allows bursts** while keeping the average rate, so it is more flexible and loses fewer packets.
- Burst length formula (not from GfG): `S = C / (M − r)` where M = max output rate. Example: C = 250 KB, r = 2 MB/s, M = 25 MB/s → S = 0.25/23 ≈ **10.9 ms**.

| Point | Leaky bucket | Token bucket |
|---|---|---|
| Output | Constant rate | Variable, bursts allowed |
| When bucket full | Packets dropped | Tokens discarded, packets not |
| Flexibility | Rigid | Flexible |
| Idle saving | No | Saves tokens for later bursts |

**Other methods:** load shedding (drop packets on purpose), traffic shaping, **RED** (random early detection). **TCP** does congestion control with **slow start** (cwnd doubles each RTT), **congestion avoidance** (cwnd +1 per RTT after ssthresh), **fast retransmit** (3 duplicate ACKs) and fast recovery.
- Congestion control is mainly a **Network/Transport layer** job (TCP at Transport; router queue management at Network).

![Leaky bucket diagram: a tap pours an irregular bursty flow into a bucket labelled Leaky Bucket, which drips out at a steady fixed flow; beside it two charts contrast bursty data alternating between 12 Mbps and 2 Mbps with fixed data at a constant 3 Mbps](images/leaky-bucket.webp)

*The whole algorithm in one picture: **traffic arrives in bursts, the bucket absorbs them, and output leaves at a constant rate**. The two charts on the right make the point — 12 Mbps and 2 Mbps spikes going in become a steady 3 Mbps coming out. If the bucket overflows, the excess packets are simply dropped. Contrast this with the **token bucket**, which does allow a controlled burst. (Diagram: GeeksforGeeks, "Leaky Bucket Algorithm".)*

### Flow control vs congestion control

| Point | Flow control | Congestion control |
|---|---|---|
| Protects | The **receiver** (its buffer) | The **network** (routers, links) |
| Scope | One sender – one receiver | All senders sharing the network |
| Layer | Data Link and Transport | Network and Transport |
| Controlled by | Receiver feedback (window size) | Network signals (loss, delay, ECN) |
| TCP variable | rwnd (receive window) | cwnd (congestion window) |
| Example | Sliding window, stop-and-wait | Slow start, leaky/token bucket, RED |

TCP actually sends `min(rwnd, cwnd)`.
**Impact of a stable end-to-end latency:** when RTT is steady, the sender can set an accurate timeout and window (window ≈ bandwidth × RTT), so flow control keeps the pipe full without overflow; congestion control can read rising delay as an early sign of queues building. Fewer false timeouts → fewer needless retransmissions → better throughput. Varying latency (jitter) causes spurious retransmits and hurts real-time traffic.

### CSMA/CD vs CSMA/CA
| Point | CSMA/CD | CSMA/CA |
|---|---|---|
| Full form | Carrier Sense Multiple Access / Collision Detection | … / Collision Avoidance |
| Medium | Wired Ethernet (IEEE 802.3) | Wireless LAN (IEEE 802.11) |
| Idea | Detect collision after it happens, send jam signal, back off | Avoid collision before sending (IFS wait, RTS/CTS, ACK) |
| Efficiency | Works well in wired half-duplex | Needed because radios cannot detect collisions while sending |

Media access in classic Ethernet/Internet LANs → **CSMA/CD**.

### Synchronous data link protocols
- **BSC / BISYNC** (Binary Synchronous Communication, IBM, character-oriented), **SDLC** (Synchronous Data Link Control, IBM, bit-oriented), **HDLC** (High-level Data Link Control, ISO, bit-oriented), **LAPB**, **PPP** (Point-to-Point Protocol, used for dial-up/point-to-point links).
- **Not** synchronous: **asynchronous protocols** like XMODEM/YMODEM/Kermit (start-stop) — pick these when asked "which is not a standard synchronous protocol".

### STP (brief — see the STP topic)
**Spanning Tree Protocol (IEEE 802.1D)** removes Layer-2 loops: switches elect a **root bridge** (lowest bridge ID), each switch picks a **root port** (lowest cost to root), each segment picks a **designated port**, and all other ports are **blocked**. Uses BPDU messages.

### Common exam traps & quick MCQ facts
- Data Link PDU = **frame**; physical = bits; network = packet; transport = segment.
- Only the Data Link layer adds a **trailer** (FCS/CRC).
- Ethernet min frame **64 B**, max **1518 B**, MTU **1500 B**, FCS = **CRC-32**.
- LLC = 802.2; Ethernet = 802.3; Wi-Fi = 802.11.
- Flow control layers: **Data Link and Transport**.
- Congestion control layers: **Network** (and Transport/TCP).
- Stop-and-Wait uses only seq numbers 0/1; efficiency 1/(1+2a).
- Go-Back-N receiver window = **1**.
- Selective Repeat window ≤ 2^(k−1).
- Token bucket allows **bursts**; leaky bucket gives **constant** output.
- Routing is **not** a Data Link layer job.
- Piggybacking = ACK carried on a data frame.
- CSMA/CD = wired; CSMA/CA = wireless.
- HDLC flag = **01111110**.

### How to answer the previous questions
- **"Not a standard synchronous protocol"** → choose the asynchronous one (e.g. XMODEM/Kermit) — BSC, SDLC, HDLC are synchronous.
- **"Media access method in (Ethernet) networks"** → CSMA/CD.
- **"Congestion control is done in which layer?"** → Network layer (TCP also at Transport).
- **"Not work of Data Link layer"** → routing / logical addressing.
- **"Differentiate in tabular form"** → use the tables: flow vs congestion, stop-and-wait vs sliding window, GBN vs SR, CSMA/CD vs CA, leaky vs token.
- **"Flow vs congestion control; impact of stable latency"** → comparison table + the latency paragraph.
- **"What is congestion; how to control" (Bangla)** → definition, causes, open-loop + closed-loop methods, leaky/token bucket, TCP slow start.
- **"Unit of data link layer"** → frame.
- **"Where and why trailer is used"** → end of frame, carries FCS/CRC computed after the data; Ethernet example.
- **"How STP works; congestion control algorithm"** → STP 3-step election + leaky/token bucket.
- **"Sliding window throughput problem"** → worked example 1: 11.11 × 10^6 bytes/s.
- **"Piggybacking and MAC address"** → piggybacking section + MAC = 48-bit hardware address in NIC.
- **"Two OSI layers known for flow control"** → Data Link (hop-to-hop) and Transport (end-to-end).
- **"IEEE 802.3 frame format"** → the frame diagram and field table.

*Source (GfG): flow-control-in-data-link-layer, data-link-layer-services, stop-and-wait-arq, congestion-control-in-computer-networks, sliding-window-protocol-set-1, GATE 2003 flow control question — https://www.geeksforgeeks.org/computer-networks/flow-control-in-data-link-layer/ ; https://www.geeksforgeeks.org/computer-networks/congestion-control-in-computer-networks/ ; https://www.geeksforgeeks.org/computer-networks/sliding-window-protocol-set-1/ ; https://www.geeksforgeeks.org/questions/host-a-is-sending-data-to-host-b-over/*

**Previous MCQ questions:**
- **Which of the following is not standard synchronous communication protocol?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*
- **Which of the following is not a standard synchronous communication protocol?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 217 (ET: AUST)]*
- **Which of the following is not a standard synchronous communication protocol?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **ইন্টারনেটে নেটওয়ার্কে Media Access করার জন্য কোন পদ্ধতি ব্যবহৃত হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*
- **Congestion Control কোন layer-এ করা হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*
- **Which is not work of Data link layer?** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*

**Previous Written questions:**
- **Differentiate the following terms in tabular form:** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 300 (ET: BIBM)]*
- **Using an explanation of the difference between flow-control and congestion control, discuss the impact of a stable end-to-end latency.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 424 (ET: BIBM)]*
- **(খ) Congestion কী? Network-এ কীভাবে Congestion নিয়ন্ত্রণ করা যায়? আলোচনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 415 (ET: N/A)]*
- **Unit of data link layer?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **(ক) নেটওয়ার্কে ডাটা প্যাকেটে trailer কোথায় এবং কেন ব্যবহার করা হয়? উদাহরণ দিন।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 775 (ET: N/A)]*
- **How STP works? Explain congestion control algorithm.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 842-843 (ET: N/A)]*
- **Host A is sending data to Host B over a full duplex link. A and B are using the sliding window protocol for flow control. The send and receive window size are 5 packets each. Data packets (sent only from A to B) are all 1000 bytes long and transmission time for such a packet is 50\mu\text{s}. Acknowledgement packets (sent only from B to A) are very smal…
- **What is the piggybacking and MAC Address?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 921 (ET: N/A)]*
- **(i) Congestion Control কী? কী কী ভাবে Congestion Control করা যায়?** *[BPSC Assistant Network Engineer 2020 compact it 950 (ET: N/A)]*
- **Two OSI layers which known as “flow Control” which are those? Write them and explain.** *[Bangladesh Bank Assistant Programmer 2019 compact it 1156 (ET: DU)]*
- **What is piggybacking in Networking? Difference among Hub, Switch and Router.** *[BCC-4TDC Assistant Programmer 2019 compact it 1161 (ET: BCC)]*
- **Explain IEEE 802.3 frame format.** *[Multiple Ministry Assistant Programmer 2017 compact it 1233 (ET: N/A)]*

## Cellular Networks (GSM, GPRS, LTE, 4G, 5G) (8, 9)

### Cellular concept
A cellular network divides an area into **cells**. Each cell has a **base station** (like a Wi-Fi access point but bigger) that connects to a **Mobile Switching Centre (MSC)**. The MSC handles call set-up and mobility and links to wide-area networks. Cells are drawn as **hexagons** because a hexagon is close to a circle and tiles the area well.
**Analogy:** the country is a honeycomb; every honeycomb cell has its own tower, and when you walk from one cell to the next your call is quietly handed to the next tower.

- **Frequency reuse:** neighbouring cells use different frequencies; far-apart cells can **reuse** the same ones. This lets millions of users share limited spectrum. Co-channel reuse ratio: `Q = D / R = √(3N)` (D = distance between co-channel cells, R = cell radius, N = cluster size; N = i² + ij + j², e.g. 3, 4, 7, 12).
- **Cell splitting:** a busy cell is divided into smaller cells with lower-power towers to add capacity.
- **Sectoring:** directional antennas split a cell into 3 (120°) or 6 (60°) sectors to cut interference.
- **Cell sizes:** femto (a few metres), pico (tens of metres), micro (hundreds of metres), macro (several km), mega (hundreds of km, satellite).
- Sharing methods (multiple access): **FDMA** (split by frequency), **TDMA** (split by time slots), **CDMA** (all users share the whole band, separated by codes), **OFDMA** (many orthogonal sub-carriers — LTE/5G).

#### Worked example — reuse ratio
Cluster size N = 7, cell radius R = 2 km. Q = √(3 × 7) = √21 ≈ **4.58**, so D = 4.58 × 2 ≈ **9.17 km** between cells using the same frequency.
If 700 channels are available with N = 7 → **100 channels per cell**.

### Basic structure of a mobile cellular system
```
 [Phone/MS] ~~radio~~ [BTS tower] ---- [BSC] ---- [MSC] ---- [PSTN / other networks]
                                            |        |
                                            |     [HLR] [VLR] [AUC] [EIR]
                                         [PCU] -> [SGSN] -> [GGSN] -> Internet
```
**Main parts**
- **Mobile Station (MS)** = phone (ME, mobile equipment) + **SIM** (Subscriber Identity Module holding IMSI and secret key Ki).
- **BTS** (Base Transceiver Station, the tower and radio; "NodeB" in 3G, **"eNodeB" in LTE**, "gNodeB" in 5G). **BSC** (Base Station Controller, manages many BTSs, does handoff between them, allocates channels).
- **MSC** (Mobile Switching Centre) connects calls, routes them, handles handoff between BSCs and links to the PSTN.
- **HLR** (Home Location Register — permanent database of the operator's subscribers), **VLR** (Visitor Location Register — temporary data of subscribers now in the MSC area), **AUC** (Authentication Centre), **EIR** (Equipment Identity Register — allowed/banned IMEIs), **OMC** (operation and maintenance).
- GSM groups them as **MS**, **BSS** (BTS + BSC), **NSS** (MSC, HLR, VLR, AUC, EIR), **OSS**.

### GSM
- **GSM** = Global System for Mobile Communications (2G). Bands: **850, 900, 1800, 1900 MHz** (Bangladesh: 900/1800). Uses **FDMA + TDMA**: 200 kHz channels each divided into **8 time slots**; 124 frequency channels (GSM-900). Modulation **GMSK**. Data about 9.6 kbps (circuit-switched).
- Features: international roaming, clear voice, SIM-based security (authentication, encryption), SMS. Limits: poor coverage in remote areas, congestion at peak time, slow data, eavesdropping risk. Still used for IoT.

### GPRS (2.5G) — SGSN and GGSN
**GPRS = General Packet Radio Service.** It adds **packet-switched data** to GSM (always-on, pay per data). Speed ~ 56–114 kbps (theoretical 171.2 kbps). New parts added on top of GSM:
- **PCU (Packet Control Unit)** at the BSC — sends data traffic to the SGSN instead of the MSC.
- **SGSN (Serving GPRS Support Node):** the "MSC for data". Packet delivery to/from the mobile in its area, **mobility management** (attach/detach, location tracking), LLC management, **authentication**, charging/billing records.
- **GGSN (Gateway GPRS Support Node):** the **gateway to external packet networks** (Internet, corporate). Converts GPRS packets to IP (and back), assigns IP addresses, keeps the subscriber's current SGSN address and profile, does charging, works like a router/firewall to the outside.
- Path: Phone → BTS → BSC (PCU) → **SGSN** → (GPRS backbone) → **GGSN** → Internet.
- **EDGE** (2.75G, Enhanced Data rates for GSM Evolution) raised data to ~ 384 kbps using 8-PSK.

### Generations (1G to 5G)

| Gen | Technology | Speed (GfG) | Main feature |
|---|---|---|---|
| 0G | Pre-cellular radio | ~2.4 kbps | Vehicle radio phones, no handoff |
| 1G (1980s) | AMPS (analog, FDMA) | ~2.4 kbps | Analog voice only, no roaming |
| 2G (1991) | GSM, CDMA (IS-95), TDMA | 9.6–384 kbps | Digital voice, **SMS**, encryption |
| 2.5G / 2.75G | GPRS / EDGE | up to ~128–384 kbps | Packet data, MMS, WAP |
| 3G (≈2001) | UMTS (WCDMA), HSPA, CDMA2000 | hundreds kbps – 2 Mbps (HSPA higher) | Mobile Internet, video calls, GPS |
| 4G (≈2009) | **LTE (Long Term Evolution)**, LTE-Advanced, WiMAX | 100 Mbps – 1 Gbps | **All-IP**, VoLTE, HD streaming |
| 5G (2019) | NR (New Radio), sub-6 GHz + mmWave | up to 10–20 Gbps | ~1 ms latency, massive IoT, network slicing |

### 4G and LTE
**LTE = Long Term Evolution** (3GPP Release 8). It is the main 4G radio technology. **LTE-Advanced (LTE-A, Release 10)** is the "true 4G" (IMT-Advanced) version; **LTE-Advanced Pro** (Release 13, "4.5G") followed.

**Features of 4G networks**
- **All-IP** network: voice also travels as IP packets (**VoLTE**).
- High data rate: ~100 Mbps for moving users, up to 1 Gbps for stationary users (IMT-Advanced target).
- **OFDMA** downlink and **SC-FDMA** uplink (SC-FDMA saves phone battery).
- **MIMO** antennas (2×2, 4×4, 8×8), **carrier aggregation** (LTE-A joins several bands).
- Low latency (~ 30–50 ms), fast handoff, global roaming.
- Flexible bandwidth 1.4, 3, 5, 10, 15, 20 MHz; both **FDD** and **TDD**.
- Modulation QPSK, 16-QAM, 64-QAM (256-QAM in LTE-A Pro).
- Better QoS for HD video, gaming, mobile TV.

**LTE radio technology:** OFDMA divides the channel into many narrow (15 kHz) orthogonal sub-carriers; users get **resource blocks** (12 sub-carriers × 0.5 ms). This resists multipath fading and lets the scheduler give each user the best frequencies. The uplink uses **SC-FDMA** to keep peak power low. MIMO sends several data streams in parallel.

**LTE network elements (EPS = E-UTRAN + EPC)**

| Element | Role |
|---|---|
| **UE** (User Equipment) | Phone with USIM |
| **eNodeB** (E-UTRAN Node B) | Base station; radio control, scheduling, handoff (no separate BSC/RNC in LTE) |
| **MME** (Mobility Management Entity) | Control plane: attach, authentication, tracking, paging, bearer setup |
| **S-GW** (Serving Gateway) | Routes user data; mobility anchor between eNodeBs |
| **P-GW / PDN-GW** (Packet Data Network Gateway) | Gateway to Internet; IP address allocation, policy enforcement |
| **HSS** (Home Subscriber Server) | Subscriber database (like HLR + AUC) |
| **PCRF** (Policy and Charging Rules Function) | QoS and charging rules |
| IMS (optional) | Carries VoLTE voice/video calls |

![Functional architecture of the EPS network: UE connects over LTE-Uu to eNodeBs inside the E-UTRAN box, which are linked to each other by X2; S1-MME runs to the MME and S1-U to the SGW inside the EPC box; the MME connects to the HSS over S6a and to another MME over S10, and to the SGW over S11; the SGW connects to the PGW over S5, the PGW reaches the PDN over SGi, and the PCRF attaches to the PGW over Gx](images/epc-eps-architecture.png)

*Trace the **two separate paths** and LTE's structure becomes clear. **Control path:** UE -> eNodeB -> **S1-MME** -> **MME**, which authenticates you against the **HSS over S6a** and sets up bearers. **User-data path:** UE -> eNodeB -> **S1-U** -> **SGW** -> **S5** -> **PGW** -> **SGi** -> Internet. The **MME never carries user data** — that split is the single most tested fact here. The **SGW is the mobility anchor** (it stays fixed while you move between eNodeBs, which is why **X2** exists for direct eNodeB-to-eNodeB handover), and the **PGW allocates your IP address** and applies the policy rules the **PCRF** sends over **Gx**. (Diagram: TELCOMA Certifications, via TelecomTrainer, "Functional Architecture of the EPS Network in LTE".)*

### GSM vs LTE (GfG)

| Aspect | GSM | LTE |
|---|---|---|
| Purpose | Voice + basic data | High-speed data |
| Generation | 2G (with 3G evolution) | 4G |
| Access | FDMA + TDMA | OFDMA (down) + SC-FDMA (up) |
| Bands | 900 / 1800 MHz | Bands 1–25, 33–41 (FDD/TDD) |
| Modulation | GMSK | QPSK, 16-QAM, 64-QAM |
| Channel numbers | ARFCN | EARFCN |
| MIMO | 2×2 | 4×4 and 8×8 |
| Speed | Slow | ~100 Mbps down / 50 Mbps up |
| Channels | Physical, logical | Physical, logical, transport |

### 5G
- Peak speed up to **20 Gbps** (ITU target; GfG also quotes 10 Gbps ideal), average above 100 Mbps; **10–30× faster than 4G**; latency **~1 ms** (4G ~50 ms).
- Uses OFDM, sub-6 GHz and **mmWave** bands, **massive MIMO**, beamforming, **C-RAN** (cloud RAN) and a **software-based, cloud-built core**.
- Three service types: **eMBB** (enhanced mobile broadband), **URLLC** (ultra-reliable low-latency), **mMTC** (massive machine-type / IoT).
- **Network slicing:** many virtual networks on one physical network for different needs.
- Core functions (service-based architecture): **AMF** (access and mobility), **SMF** (session), **UPF** (user plane), **UDM/UDR** (user data), **AUSF** (authentication), **PCF** (policy), **NRF** (function directory), **NSSF** (network slicing), **NWDAF** (analytics).
- Supports IoT, voice and non-voice services. **5G first launched commercially in April 2019 in South Korea (and the USA, Verizon) (verify exact day: 3 April 2019).**
- **Disadvantages:** high cost (spectrum + equipment), much **more infrastructure** (mmWave is short range and blocked by walls, so many small cells), **battery drain** in phones, limited early coverage, upload speeds lag, security/privacy concerns, older phones incompatible.

| Point (GfG) | 4G | 5G |
|---|---|---|
| Download peak | ~1 Gbps | ~2.5 Gbps+ (target 20) |
| Upload | ~500 Mbps | ~1.25 Gbps |
| Latency | ~50 ms | ~1 ms |
| Access | OFDMA | OFDM, BDMA, cognitive radio |
| Uses | Mobile TV, HD video | Remote surgery, self-driving cars, smart city, IoT |

### Handoff (handover)
**Handoff** = moving an ongoing call or data session from one base station to another as the user moves. The MSC notices signal strength falling in the old cell and rising in the new one, then moves the call to a new channel.

**How it works**
1. The phone and the BTS measure signal strength/quality continuously.
2. Signal drops below a **handoff threshold** (a little above the minimum usable level).
3. The phone reports neighbour-cell measurements (mobile-assisted handoff).
4. The BSC/MSC picks the best neighbour with a free channel.
5. The new channel is set up and the call is switched; the old one is released.

- **Hard handoff:** *break before make* – the old link is dropped, then the new one is made. Cheaper, one channel, used in TDM/FDM (GSM). Small possible delay.
- **Soft handoff:** *make before break* – the phone is linked to two or more base stations at once. Better quality and lower delay but costs more; works only in **CDMA**-type networks, **not GSM or LTE**.
- **Delayed handoff:** no base station is free to accept the call, so it continues until the signal is too weak (may drop).
- **Mobile-assisted handoff (MAHO):** the phone helps choose a better cell (GSM/TDMA).
- Priority: handoff calls get **guard channels** because dropping an ongoing call is worse than blocking a new one.

### Other terms
- **Call drop:** a call cut off midway before either party hangs up. **Causes:** weak signal / coverage holes, network congestion (no free channel), **failed handoff**, interference, poor tower placement or tower faults, fast movement, building penetration loss, phone or SIM problems, power failure at BTS.
- **Call Setup Success Rate (CSSR):** successful calls ÷ all call attempts (a key QoS measure). **Call Drop Rate** = dropped calls ÷ established calls.
- **Group SMS:** one message to many receivers → a **multicast / point-to-multipoint** service.
- Mobile phones use **radio waves (microwave band, via air)** as the medium.
- **IMEI** = phone identity (15 digits); **IMSI** = subscriber identity in the SIM.
- **VSAT:** small satellite dish terminal (see Satellite topic).

![GSM architecture diagram divided into three vertical sections: Mobile Station on the left with two MS units crossing the Radio Air interface, Base Station in the middle where several BTS units feed into two BSCs across the Abis interface, and Network Switching on the right where the A interface leads to the MSC, with HLR, VLR and AUC above it, EIR and PSTN below it, and the OMC of the Operational Support Subsystem on the far right](images/gsm-architecture.png)

*This is the diagram to redraw from memory, because the dotted vertical lines are the exam's favourite dividing points. **MS (Mobile Station)** = handset + SIM, talking over the **radio air interface**. **BSS (Base Station Subsystem)** = the **BTS** towers plus the **BSC** that controls them, joined by the **Abis interface**; the BSC handles channel allocation and handover between its BTSs. The **A interface** carries that into the **NSS (Network Switching Subsystem)**, built around the **MSC**, with its four databases: **HLR** (permanent subscriber record), **VLR** (temporary copy for visitors), **AUC** (authentication keys) and **EIR** (IMEI black/white lists). The **PSTN** link is how a mobile call reaches a landline, and the **OMC** is the operations and maintenance centre. (Diagram: GeeksforGeeks, "GSM in Wireless Communication".)*
The phone talks by radio to the nearest tower. The core network then connects the call or data to the wider world.

### Common exam traps & quick MCQ facts
- LTE = **Long Term Evolution**; GPRS = **General Packet Radio Service**; GSM = **Global System for Mobile communications**.
- GSM = FDMA + TDMA, 200 kHz, 8 slots, GMSK.
- LTE = OFDMA down + SC-FDMA up; base station = **eNodeB**; 5G base station = **gNodeB**.
- Soft handoff = **CDMA**, connected to two base stations at once.
- 1G analog; 2G first digital + SMS; 4G first **all-IP**.
- SGSN = serving node (mobility); GGSN = gateway to Internet.
- HLR = permanent subscriber data; VLR = temporary visitor data.
- 5G latency ~1 ms; 4G ~50 ms.
- 5G first commercial: **2019, South Korea / USA**.
- Hexagon cells; reuse ratio √(3N).
- CSSR = successful calls / total attempts.
- LTE-Advanced = Release 10 ("true 4G").
- "False about 4G/5G" options often say 5G has higher latency, or 4G is all-analog — both false.

### How to answer the previous questions
- **"Ratio of successful calls to all attempts"** → Call Setup Success Rate.
- **"Full form of LTE / GPRS"** → Long Term Evolution / General Packet Radio Service.
- **"False statement about 4G and 5G"** → find the one that reverses facts (5G slower, higher latency, 4G not IP etc.).
- **"Group SMS is"** → multicast (one-to-many) service.
- **"Call with two base stations at the same time"** → soft handoff.
- **"Medium used by mobile phones"** → radio/microwave waves through air.
- **"Basic structure of a mobile cellular system with figure"** → ASCII block diagram + parts list + frequency reuse.
- **"Features of 4G"** → the 4G features list.
- **"When and where did 5G first launch?" (Bangla)** → April 2019, South Korea (and USA).
- **"What is call drop; causes"** → definition + causes list.
- **"What is LTE; advanced version name"** → LTE definition + LTE-Advanced / LTE-Advanced Pro.
- **"5G disadvantages"** → cost, battery drain, infrastructure (small cells), coverage, compatibility.
- **"List LTE network elements"** → UE, eNodeB, MME, S-GW, P-GW, HSS, PCRF.
- **"How handoff works"** → 5-step process + hard/soft/delayed/MAHO.
- **"Function of GGSN and SGSN; LTE radio technology"** → GPRS section + OFDMA/SC-FDMA/MIMO paragraph.

*Source (GfG): cellular-networks, gsm-in-wireless-communication, difference-between-gsm-and-lte, handoff-in-cellular-telecommunications, 5g-network-architecture, generations-of-wireless-communication, gprs-architecture-in-wireless-communication, difference-between-4g-and-5g — https://www.geeksforgeeks.org/cellular-networks/ ; https://www.geeksforgeeks.org/computer-networks/difference-between-gsm-and-lte/ ; https://www.geeksforgeeks.org/computer-networks/generations-of-wireless-communication/ ; https://www.geeksforgeeks.org/computer-networks/gprs-architecture-in-wireless-communication/ ; https://www.geeksforgeeks.org/difference-between-4g-and-5g/*

**Previous MCQ questions:**
- **The ration of number of successful calls to the number of all call attempts is known as:** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*
- **LTE এর পূর্ণ নাম কি?** *[BTRC Assistant Director (Technical) 2022 compact it 64 (ET: MIST)]*
- **Which one of the following is false with respect to 4G and 5G cellular network?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*
- **GPRS এর পূর্ণরূপ কি?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*
- **Group sms is ________** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **When an ongoing call or data session can communicate with two base stations at the same time, the phenomenon is known as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)]*
- **LTE means -** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*
- **What medium is used to communicate by mobile phones?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*

**Previous Written questions:**
- **Briefly describe the basis structure at a mobile cellular system with a proper figure.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 676 (ET: N/A)]*
- **(a) Write down the features of 4G wireless networks.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 695 (ET: N/A)]*
- **5G প্রথম কত সালে ও কোথায় চালু হয়?** *[BWMRI Assistant Maintenance Engineer 2022 compact it 736 (ET: N/A)]*
- **Call Drop কী? এর কারণ গুলো উল্লেখ করুন।** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 810 (ET: IBA)]*
- **LTE কী? এর এডভান্সড প্রযুক্তির নাম লিখুন।** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 811 (ET: IBA)]*
- **Write about 5G disadvantages: (a) Increased High Costs (b) Draining Battery of devices. (c) Increased infrastructure development cost** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 928 (ET: CTI)]*
- **Make a list of LTE Network elements.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 988 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **(b) How cellular networks handoff works?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1142 (ET: N/A)]*
- **Write the basic function of GGSN and SGSN. Describe LTE radio technology.** *[BTRC Assistant Director (Technical) 2019 compact it 1145 (ET: N/A)]*

## MAC Address, ARP, RARP & ICMP (5, 11)

### Three addresses of a networked program
Data needs three addresses to reach the right place:

| Address | Layer | Size | Answers the question | Example |
|---|---|---|---|---|
| **MAC (physical)** | Data Link (2) | 48 bits | Which network card on this link? | `00:1A:2B:3C:4D:5E` |
| **IP (logical)** | Network (3) | 32 / 128 bits | Which host on which network? | `192.168.1.10` |
| **Port** | Transport (4) | 16 bits | Which program on that host? | `443` |

**Analogy:** IP address = your postal address (changes when you move house), MAC address = your national ID number (stays with you), port = which person inside the house.

### MAC address
A **MAC (Media Access Control) address** is a unique **48-bit hardware number burned into the network card (NIC)** by the manufacturer. It is also called the **physical address, hardware address, Ethernet address or burned-in address (BIA)**. It works at the **Data Link layer**.

**Format (GfG)**
- 12 hexadecimal digits = 6 bytes. Written as `00:1A:2B:3C:4D:5E` (colon notation — Linux), `00-1A-2B-3C-4D-5E` (hyphen — Windows), or `001A.2B3C.4D5E` (period notation — Cisco).
- **First 24 bits (6 hex digits) = OUI** (Organizationally Unique Identifier) — identifies the manufacturer (e.g. Cisco `CC:46:D6`, Google `3C:5A:B4`, HP `3C:D9:2B`, Huawei `00:9A:CD`).
- **Last 24 bits = NIC-specific** number set by the manufacturer.
- Total possible addresses = 2^48 ≈ 281 trillion.

**Two special bits in the first byte**

| Bit of first octet | Name | 0 means | 1 means |
|---|---|---|---|
| Bit 0 (LSB) | I/G bit | **Individual → unicast** | **Group → multicast** |
| Bit 1 | U/L bit | Universally administered (OUI from IEEE) | Locally administered (set by admin/software) |

**Types of MAC addresses**
1. **Unicast:** frame goes to one NIC. LSB of first byte = **0** (first byte is an **even** hex number). A source MAC is always unicast.
2. **Multicast:** frame goes to a group. LSB of first byte = **1** (first byte **odd**). IEEE block `01-80-C2-xx-xx-xx` for standard protocols (e.g. STP); IPv4 multicast maps to `01-00-5E-…`.
3. **Broadcast:** frame goes to every device in the LAN: **`FF:FF:FF:FF:FF:FF`** (all 48 bits = 1).

#### Worked example — find the type
- `4C:23:10:4A:1A:2A` → first byte 4C = 0100 11**0**0 → LSB 0 → **unicast** (also bit 1 = 0 → universal).
- `45:24:56:2B:24:12` → first byte 45 = 0100 010**1** → LSB 1 → **multicast**.
- `FF:FF:FF:FF:FF:FF` → all ones → **broadcast**.
Shortcut: look at the **second hex digit** of the first byte — even (0,2,4,6,8,A,C,E) = unicast, odd = multicast.

**MAC cloning (GfG):** some ISPs give an IP only to a registered MAC. When you change your router you can **clone** the old MAC onto the new router so the ISP still recognises it.

**Advantages:** unique identity, simple troubleshooting, MAC filtering for security, multicast support, low overhead. **Disadvantages:** limited 48-bit space, **can be spoofed**, **flat (non-hierarchical)** so it cannot be used for routing across networks, changes if the NIC is replaced.

### MAC address vs IP address

| Point | MAC address | IP address |
|---|---|---|
| Full form | Media Access Control | Internet Protocol |
| Size | 48 bits (6 bytes), hex | 32 bits (IPv4) or 128 bits (IPv6) |
| Example | `00:1A:2B:3C:4D:5E` | `192.168.1.10` |
| Type | Physical / hardware | Logical / software |
| Layer | Data Link (2) | Network (3) |
| Given by | Manufacturer (NIC) | Admin (static) or DHCP |
| Changes? | Fixed (can be spoofed) | Changes with the network |
| Structure | Flat (OUI + serial) | Hierarchical (network + host) |
| Works | Inside one LAN (hop) | Across networks (end to end) |
| Found by | ARP (from IP) | RARP/DHCP (from MAC), DNS (from name) |
| Broadcast | FF:FF:FF:FF:FF:FF | 255.255.255.255 / host bits all 1 |
| Used by | Switches | Routers |

- When a packet crosses routers, the **IP stays the same** but the **MAC changes at each hop**.
- **A router looks at the destination IP address (its network part)** to choose where to forward a packet to another network; a switch looks at the destination MAC.

```
Host A ---- R1 ---- R2 ---- Host B
Hop 1: src MAC=A,   dst MAC=R1    | src IP=A, dst IP=B
Hop 2: src MAC=R1,  dst MAC=R2    | src IP=A, dst IP=B
Hop 3: src MAC=R2,  dst MAC=B     | src IP=A, dst IP=B
```

### ARP – Address Resolution Protocol
**ARP maps an IPv4 address to a MAC address on a local network** so frames can be delivered. It works between the Network and Data Link layers (RFC 826). In the TCP/IP suite it is treated as a network-layer (Internet layer) support protocol; IPv6 replaces it with **NDP** (Neighbor Discovery, ICMPv6).

**Main role of ARP in the network layer:** IP decides the next-hop IP address (destination host if on the same subnet, otherwise the default gateway). But Ethernet can only deliver to a MAC. ARP finds the MAC of that next hop, so the IP packet can be put into a frame. Without ARP, IP could not use Ethernet.

**How ARP works**
1. The host first checks its **ARP cache** (a table of recent IP→MAC pairs). If found, it sends straight away.
2. If not found, it **broadcasts an ARP request** (dest MAC FF:FF:FF:FF:FF:FF): "Who has IP x.x.x.x? Tell y.y.y.y".
3. Every device on the LAN receives it and compares the IP with its own.
4. Only the owner sends a **unicast ARP reply** with its MAC.
5. The sender saves the pair in its cache. Entries **time out** so stale data is removed.
- If the destination is on **another network**, the host ARPs for the **default gateway's** MAC, not for the far host.

**ARP packet fields:** Hardware type (2 bytes; Ethernet = 1), Protocol type (2 bytes; IPv4 = 0x0800), Hardware length (6) and Protocol length (4), Operation (1 = request, 2 = reply), Sender MAC and IP, Target MAC and IP (unknown in a request — all zeros). ARP frames have EtherType **0x0806**; packet size 28 bytes.
**Cache entry types:** static (added manually) and dynamic (learned automatically). Command: `arp -a` (view), `arp -d` (delete), `arp -s` (add static).

**Types of ARP**
- **Proxy ARP:** a router answers on behalf of a host in another network, giving its own MAC.
- **Gratuitous ARP:** a device announces its own IP–MAC pair without being asked. Detects duplicate IPs and updates caches (used at start-up or failover).
- **Inverse ARP (InARP):** finds an IP from a link address (DLCI) in non-broadcast networks (Frame Relay, ATM).
- **RARP:** see below.

**Advantages:** automatic, needs no configuration, caching cuts traffic, adapts to change, works with Ethernet. **Disadvantages:** broadcast overhead, cache timeout issues, works only inside one broadcast domain, has **no authentication** so it can be attacked (**ARP spoofing / poisoning** — a fake reply links the gateway IP to a wrong MAC). **Defences:** static ARP entries for gateways, **Dynamic ARP Inspection (DAI)** on switches, DHCP snooping, port security, ARP-watch monitoring tools.

### Two IP addresses mapped to the same Ethernet address
Yes — **both will receive packets**. Ethernet delivers frames by MAC only, so every frame for either IP reaches the same NIC. The host then accepts the packet if it owns that IP (e.g. **IP aliasing** — one NIC with two IPs, or a router doing **proxy ARP** for several hosts). If it is an accident (duplicate/spoofed entry), traffic meant for one host goes to the wrong machine — gratuitous ARP is used to detect such conflicts.

### RARP – Reverse ARP
RARP finds an **IP address when only the MAC is known**. It was made for **diskless workstations** that boot without stored settings.
1. Client broadcasts a RARP request with its MAC. 2. A RARP server looks in its MAC→IP table. 3. It replies with the IP. 4. The client configures itself.
Packet format is like ARP, but Operation = **3 (request)** and **4 (reply)**. Limits: needs a RARP server on each network, no subnet or router support, gives only the IP (no mask/gateway), no security. It is **obsolete**, replaced by **BOOTP** and **DHCP**.

| Point | ARP | RARP |
|---|---|---|
| Function | IP → MAC | MAC → IP |
| Use | Get a MAC from an IP | Get an IP from a MAC |
| Request type | Broadcast | Broadcast |
| Reply type | Unicast | Unicast |
| Server needed | No (owner replies) | Yes (RARP server) |
| Operation code | 1 / 2 | 3 / 4 |
| Status | Widely used (RFC 826) | Obsolete (RFC 903) |

### ICMP – Internet Control Message Protocol
ICMP is a Layer-3 helper protocol for **error reporting and network diagnostics**, because IP itself has no error reporting. It is connectionless and its messages travel inside IP datagrams (IP protocol number **1**). It has **no ports**.

**ICMP header (first 32 bits):** Type (8 bits) · Code (8 bits) · Checksum (16 bits), then rest of header and data (for errors: the IP header + first 8 bytes of the failed packet).

| Type | Message | Kind |
|---|---|---|
| 0 | Echo Reply | Query |
| 3 | **Destination Unreachable** (code 0 net, 1 host, 2 protocol, 3 port, 4 fragmentation needed) | Error |
| 4 | Source Quench (slow down — congestion; now deprecated) | Error |
| 5 | Redirect (use a better router) | Error |
| 8 | Echo Request | Query |
| 9 / 10 | Router Advertisement / Solicitation | Query |
| 11 | **Time Exceeded** (TTL = 0 in transit, or reassembly timeout) | Error |
| 12 | Parameter Problem (bad header) | Error |
| 13 / 14 | Timestamp / Timestamp Reply | Query |

- `ping` uses Echo Request (8) and Echo Reply (0). `tracert`/`traceroute` uses TTL = 1, 2, 3… and reads the Time Exceeded (11) replies from each router.
- **"Destination network unknown/unreachable" message back to the source** is sent by **ICMP** (type 3, code 0/6).
- ICMP errors are never sent about another ICMP error, a broadcast/multicast packet or a non-first fragment.
- **ICMP-based attacks (GfG, conceptually):** Ping of Death (oversized packet), ICMP flood (too many pings), Smurf attack (spoofed broadcast pings). **Prevention:** rate-limit ICMP, drop oversized/fragmented ICMP, disable directed broadcasts on routers, firewall filtering.

### IGMP and IP
- **IGMP** (Internet Group Management Protocol) lets hosts join and leave **multicast** groups (Class D addresses 224.0.0.0–239.255.255.255).
- **IP** itself is connectionless and does not guarantee delivery; TCP adds reliability.

| Protocol | Job | Layer | Carried in |
|---|---|---|---|
| ARP | IP → MAC | Between 2 and 3 | Ethernet frame (0x0806) |
| RARP | MAC → IP | Between 2 and 3 | Ethernet frame (0x8035) |
| ICMP | Errors, ping | 3 | IP (protocol 1) |
| IGMP | Multicast groups | 3 | IP (protocol 2) |
| DHCP | Full IP configuration | 7 | UDP 67/68 |

![ARP diagram showing a host that knows the destination IP address but needs the matching MAC address, sending an ARP request onto the local network and receiving an ARP reply containing the hardware address](images/arp-overview.webp)

*ARP exists because of a mismatch: a host knows the destination's **IP address** but an Ethernet frame must carry a **MAC address**. So the sender shouts an **ARP request as a broadcast** to every device on the LAN — *who has this IP?* — and only the owner answers, with an **ARP reply sent as a unicast** straight back. The answer is kept in the **ARP cache** for a short time so the question is not repeated for every packet. Remember the direction of the related protocols: **ARP maps IP to MAC, RARP maps MAC to IP**, and ARP works only **within one local network** — it never crosses a router. (Diagram: GeeksforGeeks, "How Address Resolution Protocol (ARP) Works".)*
Only the owner of the asked IP answers. Host A saves that MAC and then sends frames directly.

### Common exam traps & quick MCQ facts
- MAC = **48 bits** (12 hex digits, 6 bytes); OUI = first **24 bits**.
- IPv4 = 32 bits; IPv6 = 128 bits; port = 16 bits.
- ARP: **IP → MAC**; RARP: **MAC → IP**; ARP request is **broadcast**, reply is **unicast**.
- First-byte LSB 0 → unicast; 1 → multicast; all F → broadcast.
- Router reads **IP**; switch reads **MAC**.
- MAC changes every hop; IP stays the same (without NAT).
- ICMP "destination unreachable" = type **3**; "time exceeded" = type **11**; echo request **8**, reply **0**.
- `ping` and `tracert` use **ICMP**.
- RARP is replaced by **BOOTP/DHCP**.
- IPv6 uses **NDP** instead of ARP.
- ARP EtherType = **0x0806**; IPv4 = 0x0800.
- ARP spoofing is possible because ARP has **no authentication**.

### How to answer the previous questions
- **"Host on network A sends to network B: router looks at which address?"** → destination IP address (network part).
- **"Mapping a known IP to MAC" / "ARP is used for" / "IP থেকে MAC আনার protocol"** → ARP.
- **"Protocol sending 'destination network unknown' back to the source"** → ICMP.
- **"IP vs MAC difference / comparison" (Bangla/English)** → the 13-row comparison table.
- **"Mapping MAC to IP"** → RARP (today DHCP/BOOTP).
- **"Bits in a MAC address"** → 48.
- **"Briefly describe port number, IP and MAC address"** → the three-address table + definitions.
- **"Find type of given MAC addresses"** → LSB rule: (a) unicast, (b) multicast, (c) broadcast.
- **"Two IPs map to the same Ethernet address; will both receive?"** → yes, explanation above.
- **"What is MAC address?"** → definition + format + OUI + types.
- **"Role of ARP in the network layer" / "What is ARP? explain"** → role paragraph + 5 steps + packet fields + types + spoofing defence.

*Source (GfG): arp-protocol, what-is-rarp, network-layer-protocols, mac-address-in-computer-network, internet-control-message-protocol-icmp — https://www.geeksforgeeks.org/computer-networks/arp-protocol/ ; https://www.geeksforgeeks.org/computer-networks/mac-address-in-computer-network/ ; https://www.geeksforgeeks.org/computer-networks/internet-control-message-protocol-icmp/*

**Previous MCQ questions:**
- **When a host on network A sends a message to a host on network B, which address does the router look at?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*
- **Mapping of a known IP address to a MAC layer address is done by which of the following protocols?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*
- **The address resolution protocol (ARP) is used for-** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*
- **IP address থেকে MAC address আনার protocol কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*
- **Which protocol is used to send a destination network unknown message back to the originating host?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 76 (ET: N/A)]*

**Previous Written questions:**
- **(a) IP address এবং MAC/MU এর পার্থক্য লেখ।**
- **Mapping between MAC to IP address?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **How many bits are in a MAC address?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **(ক) IP address এবং MAC Address- এর মাঝে তুলনা করুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **(খ) Address গুলির সংক্ষিপ্ত বর্ণনা দিন। (i) Port Number (ii) IP অ্যাড্রেস (iii) MAC অ্যাড্রেস।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 775 (ET: N/A)]*
- **(i) নিচের MAC Address গুলো কোন ধরনের বের করুন। (a) 4C:23:10:4A:1A:2A (b) 45:24:56:2B:24:12 (c) FF:FF:FF:FF:FF:FF** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 788 (ET: N/A)]*
- **What is difference between MAC Address and IP Address?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1018-1019 (ET: N/A)]*
- **b) Two IP address map to same Ethernet address. Will both of them receive packets?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1033 (ET: BUET)]*
- **What is MAC address?** *[BREB Assistant Hardware & Network Engineer 2019 compact it 1124 (ET: BREB)]*
- **(a) Discuss the main role of Address Resolution Protocol (ARP) in the network layer of TCP/IP protocol suite.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 490 (ET: N/A)]*
- **What is ARP? Briefly explain ARP.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 841-842 (ET: N/A)]*

## TCP/IP Model (3, 13)

### What is the TCP/IP model?
TCP/IP is a **four-layer** framework that explains how data is communicated between devices using standard protocols. It is the base of the Internet, standardised by **RFC 1122**, and was developed for **ARPANET** (US Department of Defense, so it is also called the **DoD model** or **Internet protocol suite**). Books sometimes draw it with **five layers** by splitting Physical from Data Link (the **hybrid / five-layer model** used by Tanenbaum and Forouzan).
- The name comes from its two most important protocols: **TCP** (Transmission Control Protocol) and **IP** (Internet Protocol).
- **What does TCP/IP do?** It breaks data into packets, gives every device an address, routes packets across many networks, and makes sure they arrive complete and in order — so any two computers on any hardware can talk.
- **Analogy:** sending a parcel. Application = writing the letter; Transport = packing it into numbered boxes and asking for a receipt; Internet = the postal system choosing roads between cities; Network Access = the truck on each road.

### Four-layer and five-layer views

| # | TCP/IP (4-layer) | Hybrid (5-layer) | OSI layers covered |
|---|---|---|---|
| 4 | Application | Application | 7 Application, 6 Presentation, 5 Session |
| 3 | Transport (Host-to-Host) | Transport | 4 Transport |
| 2 | Internet | Network | 3 Network |
| 1 | Network Access (Link / Network Interface) | Data Link + Physical | 2 Data Link, 1 Physical |

### Layer 1 (top) – Application
The top layer, the bridge between user programs and the network. Covers the jobs of OSI layers 5–7.
- Functions: supports user applications (browser, email client, file sharing), formats data so both sides understand, provides **encryption** for secure communication, manages **sessions**.
- Protocols: **HTTP/HTTPS, FTP, SMTP, POP3, IMAP, DNS, Telnet** (also DHCP, SSH, SNMP, TFTP, NTP).

### Layer 2 – Transport (Host-to-Host)
End-to-end communication: reliable and efficient delivery.
- Splits big messages into segments and reassembles them, controls data flow, uses **port numbers** so many applications share the network (multiplexing).
- **TCP:** connection-oriented (3-way handshake), checks errors with checksums, resends lost or bad data, delivers in order, flow and congestion control. Used for web, downloads, email.
- **UDP:** connectionless, faster, checks errors but does not recover; packets may arrive out of order. Used for live video, gaming, VoIP, DNS queries.

### Layer 3 – Internet (Network)
Addressing and routing between networks.
- Assigns **IP addresses**, finds the best path, **fragments** big packets and reassembles them.
- Protocols: **IP (IPv4/IPv6), ICMP, ARP** (also IGMP, RARP); routing protocols (OSPF, RIP) support this layer.

### Layer 4 (bottom) – Network Access (Link)
Manages the physical transmission. Covers OSI layers 1–2.
- Sends raw bits over Ethernet cable, fibre or Wi-Fi; organises data into **frames**; detects errors with checksum or CRC; identifies devices with **hardware (MAC) addresses**; controls access to a shared medium to avoid collisions.
- Technologies: **Ethernet, Wi-Fi, PPP**, Frame Relay, DSL.

### Tabular summary: layer, functions, protocols, devices, software

| Layer | Main functions | Protocols | Devices | Software / example |
|---|---|---|---|---|
| Application | User services, data format, encryption, sessions | HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SSH, Telnet, SNMP | Gateway, proxy server, application firewall (NGFW), L7 load balancer | Browser, email client, FTP client, web server (Apache) |
| Transport | End-to-end delivery, segmentation, ports, flow & error control | TCP, UDP (SCTP) | L4 firewall / load balancer, host OS | OS TCP/IP stack, socket API |
| Internet | Logical addressing, routing, fragmentation | IP, ICMP, ARP, IGMP, (OSPF, RIP, BGP) | **Router**, Layer-3 switch | `ping`, `tracert`, routing daemons |
| Network Access | Framing, MAC addressing, media access, bits on wire | Ethernet (802.3), Wi-Fi (802.11), PPP, ARP* | **Switch, bridge, NIC, hub, repeater, modem, access point, cables** | NIC drivers, Wireshark capture |

*ARP sits between Internet and Network Access; most books put it in the Internet layer.

### Diagram of the TCP/IP protocol suite
```
+-------------------------------------------------------------+
| Application | HTTP  FTP  SMTP  POP3  IMAP  DNS  DHCP  SNMP  |
|             | Telnet  SSH  TFTP                              |
+-------------+-----------------------------------------------+
| Transport   |        TCP                 UDP                 |
+-------------+-----------------------------------------------+
| Internet    |   IP   ICMP   IGMP   ARP   RARP               |
+-------------+-----------------------------------------------+
| Network     | Ethernet  Wi-Fi  PPP  Frame Relay  ATM        |
| Access      | (twisted pair, fibre, radio)                  |
+-------------------------------------------------------------+
TCP carries: HTTP, FTP, SMTP, POP3, IMAP, Telnet, SSH
UDP carries: DHCP, TFTP, SNMP, (DNS mostly)
```

### PDU names (how data is known in each layer)

| Layer | PDU |
|---|---|
| Application | Message / data |
| Transport | **Segment** (TCP) / **Datagram** (UDP) |
| Internet | **Packet** (IP datagram) |
| Network Access | **Frame** (then **bits** on the medium) |

### How it works (encapsulation)
**Sending:** Application creates data → Transport adds a TCP/UDP header (segments) → Internet adds an IP header (packets) → Network Access adds a frame header/trailer and sends bits.
**Receiving:** Network Access checks the frame for errors → Internet unpacks the packet and checks the IP → Transport rebuilds the message (TCP fixes missing data) → Application shows it to the user.

```
Data                                   [ DATA ]
Segment                      [TCP hdr][ DATA ]
Packet                [IP hdr][TCP hdr][ DATA ]
Frame        [Eth hdr][IP hdr][TCP hdr][ DATA ][FCS]
Bits        0101101010110...
```

#### Worked example — opening `https://example.com`
1. **Application:** browser asks DNS (UDP 53) for the IP, then builds an HTTPS request (TLS-encrypted).
2. **Transport:** TCP does the 3-way handshake with port 443, splits the request into segments, numbers them.
3. **Internet:** IP adds source/destination IP; routers forward hop by hop.
4. **Network Access:** ARP finds the gateway MAC; Ethernet/Wi-Fi frames carry the packet to the router.
5. At the server, the layers peel off headers in reverse and the web server reads the request.

### Layer-by-layer facts
- Router → Internet layer. Switch → Network Access layer. Gateway/firewall → upper layers.
- Email protocols (SMTP, POP3, IMAP) → Application layer.
- **HTTPS** = HTTP + TLS/SSL encryption on port 443: privacy, integrity and proof of who runs the site.
- **Not a TCP/IP layer:** Session and Presentation (they belong to OSI).
- TCP/IP has **4** layers (Internet protocol suite); OSI has **7**.

### HTTPS — what and why
- **HTTPS (HyperText Transfer Protocol Secure)** = HTTP running over **TLS/SSL**, port **443**.
- **Why needed:** (1) **Confidentiality** — encrypts passwords, card numbers, bank data; (2) **Integrity** — data cannot be changed in transit; (3) **Authentication** — the digital certificate proves the website is real (stops fake sites / man-in-the-middle); (4) browsers mark HTTP pages "Not secure"; (5) search engines rank HTTPS higher; (6) needed for online banking, e-commerce, e-government.

### Five-layer hybrid model — match the job to the layer

| Job | Layer |
|---|---|
| Electrical/optical signals, bits, cables, connectors | Physical |
| Framing, MAC address, error detection on one link, media access | Data Link |
| Logical (IP) addressing, routing between networks | Network |
| Port numbers, end-to-end reliability, segmentation, flow control | Transport |
| User services: web, email, file transfer, DNS | Application |

### TCP/IP vs OSI (short; see the OSI vs TCP/IP topic)

| Point | TCP/IP | OSI |
|---|---|---|
| Layers | 4 | 7 |
| Design | Protocol first, practical | Model first, theoretical |
| Use | Real Internet standard | Teaching reference |
| Layer boundaries | Loose | Strict |

### Firewalls in the TCP/IP model (asked with this topic)
- **Packet-filtering firewall:** checks IP, port, protocol (Internet/Transport layers); fast but cannot see content.
- **Stateful inspection firewall:** remembers active connections; allows only packets that belong to a known session.
- **Proxy (application-level gateway) firewall:** stands in the middle at the Application layer and inspects requests.
- **Circuit-level gateway:** checks TCP handshakes / sessions (not from GfG).
- **NGFW (Next-Generation Firewall):** works from Layer 3 to Layer 7 — adds **deep packet inspection (DPI)**, **intrusion prevention (IPS)**, **application awareness/control**, **user-identity rules**, SSL inspection, threat intelligence and sandboxing.

| Point | Traditional firewall | NGFW |
|---|---|---|
| Layers | 3–4 (IP, port, protocol) | 3–7 |
| Inspection | Packet header | Deep packet inspection of content |
| Control by | IP / port | Application, user, content |
| Threats stopped | Basic (unwanted ports/IPs) | Malware, ransomware, APTs, intrusions |
| Extra features | Few (NAT, VPN) | IPS, sandboxing, URL filtering, SSL decryption |
| Speed | Faster | Slower (heavier inspection) |
| Cost | Lower | Higher |

### Advantages
Foundation of the Internet, platform independent, dependable (TCP), scalable from a LAN to the world, **open standard** not controlled by one company, client-server and routable.

### Disadvantages
Hard to learn all the protocols, **loose layer boundaries**, TCP overhead, weak built-in security (TLS/SSL had to be added), not originally built for real-time audio/video, does not separate service/interface/protocol clearly.

![The four layers of the TCP/IP model stacked in order: Application Layer at the top, then Transport Layer, then Internet Layer, then Network Access or Link Layer at the bottom](images/tcpip-four-layers.webp)

*The practical stack that the Internet actually runs on. Going down: **Application** (HTTP, DNS, SMTP, FTP), **Transport** (TCP, UDP), **Internet** (IP, ICMP, ARP) and **Network Access** (Ethernet, Wi-Fi, the cable itself). (Diagram: GeeksforGeeks, "TCP/IP Model".)*
Data starts at the Application layer and each lower layer adds its own header before the bits reach the wire.

### Common exam traps & quick MCQ facts
- Internet protocol suite (TCP/IP) layers = **4** (5 in the hybrid textbook model).
- **Session and Presentation** are not TCP/IP layers.
- TCP/IP standard document = **RFC 1122**; developed for **ARPANET / DoD**.
- Transport PDU = segment; Internet PDU = packet; Link PDU = frame.
- IP, ICMP, ARP, IGMP → Internet layer.
- TCP, UDP → Transport layer.
- HTTP, FTP, SMTP, DNS, DHCP → Application layer.
- Router → Internet; switch → Network Access.
- HTTPS port = **443**; HTTP = 80.
- TCP/IP model came **before** OSI (1970s vs 1984).
- NGFW works up to **Layer 7**; traditional firewall at Layer 3–4.

### How to answer the previous questions
- **"How many layers in the Internet protocol suite?"** → 4.
- **"Not a valid layer in TCP/IP"** → Session or Presentation.
- **"How is data known in different layers?"** → PDU table: message, segment/datagram, packet, frame, bits.
- **"Explain TCP/IP protocol suite layers" / "What is TCP/IP model; explain" / "functions of layers" (Bangla)** → 4 layer sections + encapsulation steps.
- **"Draw diagram of TCP/IP suite with protocols"** → the ASCII protocol-suite diagram.
- **"Tabular: layer, functions, protocols, devices, software; firewall types; NGFW vs traditional"** → the big table + firewall section + NGFW table.
- **"Explain TCP/IP model with protocols and devices"** → big table.
- **"How many layers; names"** → Application, Transport, Internet, Network Access.
- **"Layers of TCP/IP; what is HTTPS; why needed" (41st BCS)** → layer names + HTTPS section.
- **"Hybrid 5-layer model: match job to layer"** → the five-layer matching table.
- **"What does TCP/IP do?" (Bangla)** → the "What does TCP/IP do" bullet + parcel analogy + encapsulation.

*Source (GfG): tcp-ip-model, difference-between-traditional-firewall-and-next-generation-firewall, types-of-network-firewall — https://www.geeksforgeeks.org/computer-networks/tcp-ip-model/ ; https://www.geeksforgeeks.org/computer-networks/difference-between-traditional-firewall-and-next-generation-firewall/ ; https://www.geeksforgeeks.org/computer-networks/types-of-network-firewall/*

**Previous MCQ questions:**
- **How many layer internet protocol suites?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*
- **How many layers Internet protocol suite?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*
- **In TCP/IP model, which one is not a valid layer?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)]*

**Previous Written questions:**
- **In the TCP/IP model, how is data known in the different layers?** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **(b) Explain the TCP/IP protocol switch layers.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1444 (ET: N/A)]*
- **(b) Draw the diagram of TCP/IP protocol suite and mention the name of protocols used in different layers of TCP/IP.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1352 (ET: N/A)]*
- **Tabular representation of TCP/IP layer, functions of each layer, Associate protocols, device, and software in each layer. Different types of network firewalls. Explain NGFW compared to traditional firewall.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 301 (ET: BIBM)]*
- **Explain TCP/IP model and its protocol and device.** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 404 (ET: N/A)]*
- **How many TCP/IP layer? Write its Layer name?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **What is TCP/IP model? Briefly explain TCP/IP model.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 837 (ET: N/A)], [EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)]*
- **TCP/IP model এর Layer গুলোর কাজ লিখুন।** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 698 (ET: DPI)]*
- **TCP/IP protocol suite -এর বিভিন্ন স্তরের নাম লিখুন? HTTPs কী? এর ব্যবহারের প্রয়োজনীয়তা সংক্ষেপে বর্ণনা করুন?** *[41th BCS 2021 compact it 882 (ET: N/A)]*
- **বর্তমানে Hybrid network model জনপ্রিয় একটি মডেল। এই মডেলের পাঁচটি Layer হচ্ছে, Application, Transport, Physical, Data link and Network Layer। এদের কাজ দেওয়া আছে বামপাশের কলামে, ডানপাশের কলামে কাজ অনুসারে Layer গুলোর নাম লিখুন।** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 975-976 (ET: BUET)]*
- **TCP/IP মডেলের Layers সমূহের কাজ সংক্ষেপে লিখুন।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1042-1043 (ET: DPI)]*
- **(খ) TCP/IP প্রোটোকল কী কাজ করে তা বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1098 (ET: N/A)]*
- **(b) Draw the diagram of TCP/IP protocol suite and mention the name of protocols used in different layers of TCP/IP.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 71]]*

## Network Topologies (2, 14)

### What is topology?
Network topology is **how devices (nodes) and connections (links) are arranged** in a network. In data communication it describes the **geometric layout of links and nodes** and therefore the path data takes.
- **Physical topology** = the real layout of devices and cables.
- **Logical topology** = how data actually flows, which may differ. Example: old Token Ring was physically a star (cables to a MAU box) but logically a ring; classic hub-based Ethernet is physically a star but logically a bus.
**Analogy:** topology is the road map of a town — a single main road (bus), a roundabout (ring), all roads meeting at one square (star), every house joined to every other (mesh).

### Classification of topologies
```
Topology
 |-- Point-to-point
 |-- Multipoint (shared)
      |-- Bus
      |-- Ring (single / dual)
      |-- Star
      |-- Mesh (full / partial)
      |-- Tree (hierarchical)
      |-- Hybrid
      |-- Daisy chain (linear / ring)
```

### 1. Point-to-point
Two devices joined directly by a dedicated link. Example: two routers linked directly, a PC to a printer. Pros: fast, secure, simple, no collisions. Cons: not scalable, link failure stops communication.

### 2. Bus
All devices share **one main cable (backbone)**. Data travels along it and every device sees it, but only the addressed one takes it. Example: old Ethernet on coaxial cable (10Base2/10Base5).

**How bus topology works**
1. Each computer connects to the backbone with a **drop line** and a **tap / T-connector**.
2. A sender puts its frame on the cable with the destination address.
3. The signal travels **in both directions** to every node.
4. Every node reads the address; only the matching node copies the frame, the others ignore it.
5. When the signal reaches either end, a **terminator** (a resistor, e.g. 50 Ω) absorbs it so it does not bounce back and corrupt later signals.
6. Only one node may send at a time; access is controlled by **CSMA/CD** — listen first, send if idle, and if two collide, both stop and retry after a random back-off.

- **Advantages (GfG):** easiest way to link devices in a line, works well for small networks, **less cable than star**, easy to add/remove a node, very **cheap** compared with mesh and star.
- **Disadvantages (GfG):** not good for large networks, **backbone break stops the whole network** (or splits it in two), hard to find faults, **terminators needed at both ends**, more devices = slower and **more collisions**, cable length limit, low security (every node sees every frame).

### 3. Ring
Each device connects to **exactly two others**, forming a closed loop with data moving in a fixed direction. Every node **repeats (regenerates)** the signal to the next one. Token-passing systems (**Token Ring, IEEE 802.5**; FDDI) let devices take turns: only the node holding the **token** may send.
- **Dual ring** (FDDI, SONET) uses a second ring in the opposite direction as backup.
- Pros: orderly transmission, no collisions with a token, equal access, good under steady/heavy load, low installation cost, signal regenerated at every node. Cons: one link or device failure can stop the (single) ring, hard to troubleshoot, adding devices disturbs the ring, latency grows with devices.

### 4. Star
All devices connect to a **central switch (or hub)**. All communication passes through it. Example: office LAN.
- Needs **n links** (one per device), each device needs one port; the hub needs n ports.
- Pros: easy to add/remove devices, central management, one cable failure affects only that device, easy fault finding, cheap twisted-pair cable. Cons: the central device is a **single point of failure**, more cable than bus, higher cost.
- In a star LAN the central controller is called the **hub (or switch)**.

### 5. Mesh
Every device is linked to several others by separate links. Data can take different paths. Example: wireless home/office mesh, Internet backbone, WAN between bank data centres.
- **Full mesh:** each node links to all others (each node has `N − 1` links/ports). **Partial mesh:** only some nodes are interlinked.
- Pros: very reliable, fault tolerant, no single point of failure, secure (dedicated links), no traffic problems. Cons: expensive, lots of cable and ports, hard to set up and manage.

### 6. Tree
A hierarchy of star networks joined to a backbone; combines bus and star features (parent–child branches). Example: a large organisation whose departments have their own segments joined to a main network.
- Pros: scalable, easy branch expansion, easy to manage segments, fault isolation per branch. Cons: backbone/root failure affects many, more cable, complex.

### 7. Hybrid
A mix of two or more topologies. Example: a university with star networks inside buildings joined by another topology between buildings (star-bus, star-ring).
- Pros: flexible, scalable, customisable. Cons: complex and costly.

### 8. Daisy chain
Devices connected one after another in a line (linear) or with ends joined (ring). Easy and cheap, but one failure breaks the chain and performance drops as devices are added.

```
BUS:    [A]---[B]---[C]---[D]   (T)=terminator at each end
         |     |     |     |
 (T)=====================================(T)

RING:   [A]---[B]
         |     |
        [D]---[C]

STAR:        [A]
              |
       [B]--[SWITCH]--[C]
              |
             [D]

MESH (4 nodes, 6 links): every node joined to every other
```

### Comparison

| Topology | Cost | Reliability | Scalability | Complexity |
|---|---|---|---|---|
| Bus | Lowest | Low | Low | Low |
| Ring | Medium | Low–medium | Low | Medium |
| Star | Medium | Good (except centre) | Moderate | Low |
| Mesh | Highest | Highest | Good | High |
| Tree | Medium | Medium | Very good | Medium |
| Hybrid | Varies | Varies | Very good | High |

### Bus vs Ring vs Tree vs Star (written favourite)

| Point | Bus | Ring | Tree | Star |
|---|---|---|---|---|
| Layout | One backbone cable | Closed loop | Hierarchy of stars on a backbone | All to a central hub/switch |
| Links for n nodes | 1 backbone + n drops | n | n − 1 (as a tree) | n |
| Data flow | Broadcast both ways | One direction, node to node | Down/up the branches | Through the centre |
| Access control | CSMA/CD | Token passing | Per segment | Switch / hub |
| Collisions | Many under load | None with token | Per segment | None with switch |
| Effect of one failure | Backbone break = all down | One node/link = ring down (single ring) | Root/backbone = branches down | Only that node (hub = all) |
| Fault finding | Hard | Hard | Medium | Easy |
| Adding a node | Easy (until limit) | Disturbs ring | Easy (add branch) | Very easy |
| Terminator | Needed | Not needed | At backbone ends | Not needed |
| Cost | Lowest | Low | Medium | Medium |
| Example | Old 10Base2 Ethernet | Token Ring, FDDI | Campus network | Modern office LAN |

### Bus vs Ring — which is better? (GfG)
| Aspect | Ring | Bus |
|---|---|---|
| Connection | Each node to two neighbours | Single backbone |
| Transmission | Through every node in turn | Directly sender to receiver |
| Collisions | Minimal (token) | Higher under traffic |
| Failure | One break can stop all | Backbone break stops all; a node failure does not |
| Termination | Not needed | Terminators at both ends |
| Expansion | Complex | Simple |

**Answer:** under **heavy load** a ring is better because token passing gives every node fair, collision-free access and the signal is regenerated at each node. For a **small, cheap, easily extended** network a bus is better. Most exam answers favour the **ring for performance** and the bus for cost.

### Star vs Mesh (GfG)

| Aspect | Star | Mesh |
|---|---|---|
| Connection | Through a central hub/switch | Direct device to device |
| Links for N nodes | N | N(N − 1)/2 |
| Cost | Lower | Higher |
| Complexity | Simple | Complex |
| Robustness | Hub failure = total outage | One failure does not affect others |
| Installation | Easy | Hard (lots of cable) |
| Scalability | Good | Poor |
| Typical use | LANs | WANs, backbones |

### Cable-length formulas (n devices)
- Full mesh links = `n(n − 1) / 2`; each device needs `n − 1` ports. Example: 10 devices → 45 links.
- Star: `n` links. Ring: `n` links. Bus: `n` drop lines + 1 backbone.

#### Worked examples
1. **n = 6, full mesh:** links = 6 × 5 / 2 = **15**; ports per device = **5**; total ports = 6 × 5 = 30.
2. **n = 6, star:** **6** links (one per device); the switch needs 6 ports.
3. **n = 6, bus:** **1 backbone + 6 drop lines**.
4. **n = 6, ring:** **6** links; each device has 2 ports.
5. **Mesh with 28 links — how many nodes?** n(n − 1)/2 = 28 → n² − n − 56 = 0 → **n = 8**.

### Factors for choosing a topology
Cost (devices + cable), cable length and building layout, reliability / fault tolerance needed, scalability (future growth), speed and traffic load, ease of installation and troubleshooting, security, available media (wired/wireless).

### IEEE 802.11 committee — purpose
The **IEEE 802.11 working group** makes the standards for **Wireless LANs (Wi-Fi)**: the physical layer and MAC sublayer rules (CSMA/CA, frequencies 2.4/5/6 GHz, data rates) — 802.11a/b/g/n (Wi-Fi 4)/ac (Wi-Fi 5)/ax (Wi-Fi 6/6E)/be (Wi-Fi 7) — plus security (802.11i → WPA2). Its goal is interoperable wireless devices from different vendors. (Related: 802.3 Ethernet, 802.5 Token Ring, 802.15 PAN/Bluetooth, 802.16 WiMAX.)

![Star topology diagram showing several computers each connected by its own separate cable to one central switch or hub in the middle](images/topology-star.webp)

*In a **star** every node has its own cable to a central device, so one broken cable affects only that one node — but the central device is a single point of failure for the whole network. This is the topology almost every modern office LAN actually uses. (Diagram: GeeksforGeeks, "Types of Network Topology".)*
This is a star topology. Each PC has its own cable to the switch, so a broken cable affects only that one PC.

### Common exam traps & quick MCQ facts
- Central device of a star LAN = **hub (or switch)**.
- **Bus** needs **terminators**; ring does not.
- One node failure brings down the whole network → **ring** (single ring); backbone cable break → **bus**.
- Most reliable = **mesh**; cheapest = **bus**; most common today = **star** (extended star).
- Full mesh links = **n(n − 1)/2**; ports per node = **n − 1**.
- Star needs **n** links; ring needs **n** links.
- Token Ring = **IEEE 802.5**; Ethernet = 802.3; Wi-Fi = 802.11.
- Tree = hierarchy of stars on a bus backbone.
- Physical vs logical topology can differ (hub Ethernet: physical star, logical bus).
- Bus uses CSMA/CD; ring uses token passing.

### How to answer the previous questions
- **"Whole network breaks if a node is defective"** → ring topology (single ring); if the option says "cable/backbone", bus.
- **"Central controller of a star LAN" (Bangla)** → hub (switch).
- **"What is topology; Bus vs Ring vs Tree vs Star"** → definition + the 4-column comparison table.
- **"Star vs Mesh"** → the GfG star/mesh table.
- **"Define topology and classify it" / "types of topology" / "write 4 names"** → classification tree + 8 types.
- **"Distinguish Bus, Ring, Tree, Star; how bus works"** → table + 6-step bus working.
- **"Topology difference + purpose of IEEE 802.11"** → table + 802.11 paragraph.
- **"Links for n devices in bus, mesh, star" (Bangla)** → bus: 1 backbone + n drops; mesh: n(n−1)/2; star: n.
- **"All topologies with example, diagram and activity" / "draw topologies with features"** → ASCII diagrams + each section's example and pros/cons.
- **"Disadvantages of bus"** → GfG disadvantages list.
- **"Define topologies with features"** → each section's description + pros.
- **"Types and factors to choose a topology"** → list + factors.
- **"Bus or Ring — which is better and why?" (Bangla)** → ring for heavy load/fair access; bus for small cheap networks (table).

*Source (GfG): types-of-network-topology, network-topology, advantages-and-disadvantages-of-bus-topology, difference-between-ring-topology-and-bus-topology-in-computer-networks, difference-between-star-and-mesh-topology — https://www.geeksforgeeks.org/computer-networks/types-of-network-topology/ ; https://www.geeksforgeeks.org/computer-networks/advantages-and-disadvantages-of-bus-topology/ ; https://www.geeksforgeeks.org/computer-networks/difference-between-ring-topology-and-bus-topology-in-computer-networks/ ; https://www.geeksforgeeks.org/difference-between-star-and-mesh-topology/*

**Previous MCQ questions:**
- **Whole network will break if node is defect in which network topology?** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*
- **সাধারণত Star topology LAN এর central controller কে কি বলা হয়?** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*

**Previous Written questions:**
- **What is the topology in data communication? What are the differences between Bus, Ring, Tree & star topology?** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 515]]*
- **What is Star vs Mesh Topology?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1449 (ET: N/A)]*
- **(b) Define network topology and classify it.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1446 (ET: N/A)]*
- **Write 4 topology name?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*
- **What is Network Topology? Distinguish between Bus, Ring, Tree and Star topology. Discuss how the Bus topology works.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 530 (ET: MIST)]*
- **What is Topology in data communication? What are differences between Bus, Ring, Tree and Star topology? Purpose of IEEE 802.11 committee.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 512 (ET: MIST)]*
- **(খ) একটি নেটওয়ার্কে n সংখ্যক ডিভাইসের জন্যে Bus, Mesh এবং Star টপোলজিতে তারের লিংকগুলোর সংখ্যা কত?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 628 (ET: N/A)]*
- **What is network topology? Write the name all different topology used in computer networking with example, diagram and their activities.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 673 (ET: N/A)]*
- **Write down the types of topology.** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*
- **Write down the Disadvantages of Bus topology.** *[DMLC Assistant Teacher (ICT) 2021 compact it 825 (ET: N/A)]*
- **(b) Define network topologies with features.** *[National University Assistant Programmer 2020 compact it 977 (ET: DU)]*
- **(d) List some various types of Topologies. What are the factors to choose a topology?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1030 (ET: N/A)]*
- **(খ) Bus and Ring টপোলজির মধ্যে কোনটি ভালো এবং কেন?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1067 (ET: N/A)]*
- **Draw Different type of Network topologies and mention their features.** *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 compact it 1166 (ET: N/A)]*

## Web & File Transfer Protocols (HTTP, HTTPS, FTP, Telnet, SSH) (13, 2)

These are **Application-layer** protocols. Application-layer protocols are the rules used by software applications to exchange data across a network (OSI and TCP/IP). All of them in this topic run over **TCP** (except TFTP, which uses UDP).

| Protocol | Full form | Port | Transport | Job |
|---|---|---|---|---|
| HTTP | HyperText Transfer Protocol | 80 | TCP | Web pages |
| HTTPS | HyperText Transfer Protocol Secure | 443 | TCP | Secure web pages |
| FTP | File Transfer Protocol | 20 (data), 21 (control) | TCP | File upload/download |
| TFTP | Trivial File Transfer Protocol | 69 | UDP | Simple file copy, no login |
| SFTP | SSH File Transfer Protocol | 22 | TCP | Secure file transfer over SSH |
| FTPS | FTP over SSL/TLS | 989/990 | TCP | Secure FTP |
| Telnet | Teletype Network | 23 | TCP | Remote login (plain text) |
| SSH | Secure Shell | 22 | TCP | Secure remote login |
| RDP | Remote Desktop Protocol | 3389 | TCP | Remote graphical desktop |

### HTTP – HyperText Transfer Protocol
The backbone of the World Wide Web. It governs how **browsers (clients)** and **web servers** exchange text, images and multimedia. Port **80**, runs on TCP.
- **Stateless:** each request is independent; the server keeps no memory of earlier requests. Cookies (and sessions/tokens) are used to remember users.
- **Text-based** messages, **client-server** model, **request–response** cycle.
- **URL (Uniform Resource Locator)** = protocol (scheme) + domain (host) + optional port + path + optional query, e.g. `https://example.com:443/products/index.html?id=5`.
- Related terms: **URI** (Uniform Resource Identifier, the general name), **HTML** (HyperText Markup Language — the page language), **WWW** (World Wide Web, invented by Tim Berners-Lee, 1989–91).

**HTTP request format**
```
GET /index.html HTTP/1.1          <- request line: method, path, version
Host: www.example.com             <- headers
User-Agent: Mozilla/5.0
Accept: text/html
                                  <- blank line
(body - empty for GET)
```
**HTTP response format**
```
HTTP/1.1 200 OK                   <- status line
Content-Type: text/html
Content-Length: 1024
                                  <- blank line
<html> ... </html>                <- body
```

**HTTP methods:** `GET` (read data), `POST` (send data / create), `PUT` (create or fully replace), `PATCH` (partial update), `DELETE` (remove), `HEAD` (headers only), `OPTIONS` (list supported methods), `TRACE` (echo for debugging), `CONNECT` (open a tunnel, e.g. for HTTPS through a proxy).

| GET | POST |
|---|---|
| Data in URL query string | Data in request body |
| Visible, can be bookmarked/cached | Not shown in URL, not cached |
| Length limited by URL size | Large data allowed |
| Idempotent (safe to repeat) | Not idempotent |
| For reading | For sending/creating |

**How a page loads (step by step)**
1. User types `http://example.com`.
2. Browser asks **DNS** for the IP address.
3. Browser opens a **TCP connection** to port 80 (3-way handshake) — for HTTPS, also a **TLS handshake** on 443.
4. Browser sends the HTTP request (method, URL, headers, optional body).
5. Server processes it and replies with a **status code**, headers and a body (HTML, CSS, image, JavaScript, JSON).
6. Browser parses the HTML and asks for every extra resource (images, CSS, JS).
7. Page is rendered; the connection is kept open (persistent) or closed.

**Status code classes:** `1xx` informational, `2xx` success (`200 OK`, `201 Created`), `3xx` redirection (`301 Moved Permanently`, `302 Found`, `304 Not Modified`), `4xx` client error (`400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`), `5xx` server error (`500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable`).

**Persistent vs non-persistent HTTP (GfG)**
- **Non-persistent (HTTP/1.0 default):** a new TCP connection for **each object** → **2 RTT + transmit time per object** (1 RTT for TCP setup, 1 RTT for request/response). More CPU overhead.
- **Persistent (HTTP/1.1 default, keep-alive):** the connection stays open for many objects. **Non-pipelined:** 2 RTT first, then 1 RTT per object. **Pipelined:** 2 RTT first, then about 1 RTT for all remaining objects.
- **Worked example:** a page with 1 HTML file + 10 images, RTT = 10 ms, ignore transmit time.
  - Non-persistent, no parallel: 11 objects × 2 RTT = 22 RTT = **220 ms**.
  - Persistent, non-pipelined: 2 RTT + 10 × 1 RTT = 12 RTT = **120 ms**.
  - Persistent, pipelined: 2 RTT + 1 RTT = 3 RTT = **30 ms**.

**Versions:** 0.9 (1991), 1.0 (1996, RFC 1945), 1.1 (1997–99, RFC 2068/2616 — persistent connections, Host header), 2.0 (2015, RFC 7540 — binary framing, multiplexing, header compression, server push), 3.0 (2022, over **QUIC/UDP**, RFC 9114).
**Advantages:** works on any OS, works with many protocols, efficient. **Disadvantages:** data is unencrypted, weak for large or many transfers, needs extra tools to keep state, no built-in security.

### HTTPS
**HTTPS = HyperText Transfer Protocol Secure** = HTTP over **TLS/SSL**. Encrypts data, so it protects against eavesdropping and man-in-the-middle attacks. Default port **443** (used by most web servers for secure browsing). It gives **privacy** (encryption), **integrity** (no tampering) and **authentication** (certificate proves the site's identity). Used for banking, shopping, login pages. SSL = Secure Sockets Layer (TLS = Transport Layer Security is its successor). The browser shows a **padlock** icon.

**TLS handshake (simple view)**
1. Client Hello: supported TLS versions and cipher suites.
2. Server Hello + **digital certificate** (contains public key, signed by a Certificate Authority).
3. Client verifies the certificate with the CA's public key.
4. Both sides agree a **session key** (key exchange, e.g. ECDHE) — asymmetric cryptography used only here.
5. All further HTTP data is encrypted with the fast **symmetric** session key (e.g. AES).

| Point | HTTP | HTTPS |
|---|---|---|
| Port | 80 | 443 |
| Security | Plain text | Encrypted (TLS/SSL) |
| Certificate | Not needed | SSL/TLS certificate needed |
| Layer of security | — | Between Application and Transport |
| URL starts with | `http://` | `https://` |
| Speed | Slightly faster | Tiny overhead (handshake) |
| SEO / browser | "Not secure" warning | Padlock, ranked higher |

### FTP – File Transfer Protocol
An Internet standard for **uploading and downloading files** between computers. It is both a protocol and a program. It uses **two TCP connections**: **port 21 = control** (commands, login; stays open the whole session) and **port 20 = data** (files, directory lists; opened per transfer). Because control and data travel separately FTP is called **out-of-band**. Needs a **username and password**. The site that offers files is called an **FTP site** (also **FTP server / archive**). Command: `ftp machinename`. Data is sent in plain text in normal FTP.
- **Active vs passive mode:** in **active** mode the **server** opens the data connection back to the client (from port 20) — often blocked by client firewalls/NAT. In **passive** mode the **client** opens both connections; the server tells it which port to use — works through firewalls (not from GfG for the details).
- **Data types (GfG):** ASCII, EBCDIC, Image (binary), Local.
- **Common commands:** `get` (download one file), `mget` (many), `put`/`mput` (upload), `ls`/`dir`, `cd`, `bye`/`quit`. Binary mode `binary`, text mode `ascii`.
- **Anonymous FTP:** log in with username `anonymous` (email as password) — read-only public downloads.
- **Secure versions:** **SFTP** (runs inside SSH, port 22) and **FTPS** (FTP + TLS).
- **TFTP (Trivial FTP):** a simplified FTP for quick transfers **without authentication**, port **69**, UDP. Used to boot diskless machines and to back up router/switch configs.

![FTP diagram showing a client laptop on the left and a server on the right, joined by two separate arrows: a solid Control Channel from client to server and a dashed Data Channel back from server to client](images/ftp-channels.webp)

*The examinable feature of FTP is that it uses **two separate TCP connections at the same time**. The **control channel on TCP port 21** stays open for the whole session and carries only commands and replies (USER, PASS, LIST, RETR). The **data channel on TCP port 20** is opened separately and carries the actual file bytes, then closes. In **active mode** the server opens the data connection back to the client (which firewalls often block); in **passive mode** the client opens both, which is why passive FTP is the norm today. Plain FTP sends the password in clear text — **FTPS or SFTP** are the secure replacements. (Diagram: GeeksforGeeks, "File Transfer Protocol (FTP)".)*

### HTTP vs FTP

| Point | HTTP | FTP |
|---|---|---|
| Purpose | Transfer web pages to browsers | Upload/download files |
| Ports | TCP 80 | TCP 20 and 21 |
| Connections | One (data) | Two (control + data) |
| Control info | In-band (headers with data) | Out-of-band (separate control line) |
| Login | Not required | Required (or anonymous) |
| Best for | Small files | Large files |
| State | Stateless | Keeps state (current directory, login) |
| Encryption | No (plain text) | No (plain text) |

### Telnet
**Telnet** (Teletype Network) = remote login and terminal emulation on port **23**. Lets you use a far-away server as if you sat in front of it (`telnet RemoteServer`). It sends everything, **including passwords, in plain text**, so it is unsafe and now replaced by SSH. Still handy to test whether a TCP port is open: `telnet mail.example.com 25`.

### SSH – Secure Shell
Secure remote login, command execution and file transfer on port **22**. All traffic is **encrypted** (confidentiality and integrity). Uses password or **public/private key** authentication. Supports **SCP** and **SFTP**, and **port forwarding (tunnelling)**. Used for secure administration of servers and network devices.
```
ssh admin@192.168.1.10          # log in to a remote Linux server
ssh-keygen -t ed25519           # create a key pair
scp report.pdf admin@host:/tmp  # copy a file securely
```

### SSH vs Telnet

| Point | SSH | Telnet |
|---|---|---|
| Security | Encrypted | Plain text (eavesdropping possible) |
| Authentication | Strong (password or keys) | Basic |
| Port | 22 | 23 |
| File transfer | SCP, SFTP | None |
| Status | Modern standard | Obsolete |

**Remote access to a computer system** → Telnet / SSH (command line) or **RDP** (Windows graphical desktop, port 3389), VNC (5900), TeamViewer/AnyDesk (apps). For "commonly used to remotely access a computer system" pick **SSH / Remote Desktop** (Telnet if SSH is not listed).

### Other Application-layer protocols (GfG list)
SMTP (25, 587), POP3 (110), DNS (53), DHCP (67/68), SNMP (161/162), NFS (2049, mount remote files as local), LPD (515, printer sharing), IRC (6667, chat), MIME (email attachments), NNTP (119, newsgroups), LDAP (389 / 636, directory services), NTP (123, clock sync), MQTT (1883 / 8883, IoT messaging), SIP (5060 / 5061, VoIP sessions), X Window (6000+). **Remote desktop:** RDP on 3389.

### Web caching
**Web caching** = keeping copies of popular web objects (pages, images, scripts) **closer to the user** — in the browser, in a **proxy server (web cache)** at the ISP/office, or in a **CDN** — so repeated requests do not travel to the original server.

**How a proxy web cache works (GfG)**
1. The browser sends its HTTP GET to the proxy cache instead of the origin server.
2. The proxy checks its local cache.
3. **Cache hit:** it returns the stored copy at once.
4. **Cache miss:** it may ask neighbouring caches; if none has it, it fetches from the origin server.
5. It stores a copy and serves the client; later requests are served from the cache.
- Freshness: the **conditional GET** (`If-Modified-Since` header) asks the server "has it changed?"; the server replies **304 Not Modified** (no body) if not, saving bandwidth. Headers like `Cache-Control: max-age` and `Expires` also control freshness.

**Why we use web caching:** faster page load (lower latency), less **bandwidth use** on the institution's Internet link, **lower load** on origin web servers, better scalability, higher availability (cached copy still served if one server fails), cheaper Internet bills.
**Limits:** stale (out-of-date) content, not suitable for private/dynamic pages, storage cost.

**Worked example (cache hit ratio):** an office link carries 1000 requests/s; with a 40 % hit rate only 600 requests/s go to the Internet, so link use drops by 40 % and average delay falls.

![HTTP request-response diagram showing a client browser sending an HTTP request to a web server and the server returning an HTTP response with a status code and the requested content](images/http-request-response.webp)

*HTTP is a **request-response** protocol and it is **stateless** — the server keeps no memory of previous requests, which is exactly why **cookies and sessions** had to be invented. A request carries a **method** (GET to fetch, POST to submit, PUT, DELETE), a URL and headers; the response carries a **status code** and the content. Learn the status families: **2xx success** (200 OK), **3xx redirect** (301, 302), **4xx client error** (400, 401, 403, **404 Not Found**) and **5xx server error** (500, 502, 503). HTTP runs on **TCP port 80** and **HTTPS on 443**, where the same messages travel inside a **TLS** tunnel. (Diagram: GeeksforGeeks, "HTTP Full Form".)*
The browser asks for a page and the server replies with a status code and the content.

### Common exam traps & quick MCQ facts
- HTTP **80**, HTTPS **443**, FTP **20 data / 21 control**, SSH/SFTP **22**, Telnet **23**, TFTP **69 (UDP)**, RDP **3389**.
- FTP = **File Transfer Protocol**; uses **TCP**, **two** connections.
- HTTPS = **HyperText Transfer Protocol Secure**; secure web browsing protocol.
- URL = **Uniform Resource Locator**.
- FTP sites are called **FTP servers / archives**.
- HTTP is **stateless**; FTP keeps state.
- HTTP/1.1 = persistent connections by default; HTTP/3 runs over **QUIC (UDP)**.
- `404` = not found; `200` = OK; `500` = server error; `304` = not modified (cache).
- Telnet sends passwords in **plain text**; SSH encrypts.
- TFTP has **no authentication**.
- FTP control info is **out-of-band**; HTTP is **in-band**.

### How to answer the previous questions
- **"FTP sites are often called"** → FTP servers / archives (the place storing files for download).
- **"Default port of HTTPS" (for many web servers)** → 443.
- **"Expansion of FTP"** → File Transfer Protocol.
- **"HTTPS stands for"** → HyperText Transfer Protocol Secure.
- **"Commonly used to remotely access a computer"** → SSH / Remote Desktop (Telnet in old option sets).
- **"Port of FTP" / "ports used for FTP traffic"** → 20 and 21.
- **"URL stands for"** → Uniform Resource Locator.
- **"Default port of HTTP"** → 80.
- **"FTP uses which (protocol)?"** → TCP.
- **"Protocol for secure web browsing"** → HTTPS (SSL/TLS).
- **"What is web caching; why use it?"** → definition + 5 working steps + benefits list.
- **"Protocol for remote computer connection" (Bangla)** → Telnet / SSH (SSH preferred, secure).

*Source (GfG): protocols-application-layer, what-is-http, difference-between-ftp-and-http, difference-ssh-telnet, http-non-persistent-persistent-connection, file-transfer-protocol-ftp-in-application-layer, web-proxy-caching-in-distributed-system — https://www.geeksforgeeks.org/computer-networks/protocols-application-layer/ ; https://www.geeksforgeeks.org/computer-networks/http-non-persistent-persistent-connection/ ; https://www.geeksforgeeks.org/computer-networks/file-transfer-protocol-ftp-in-application-layer/ ; https://www.geeksforgeeks.org/system-design/web-proxy-caching-in-distributed-system/*

**Previous MCQ questions:**
- **FTP site are often called ________** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*
- **Which of these is the default port number when using HTTPS?[ HTTPS ব্যবহারের সময় ডিফল্ট পোর্ট নম্বর কোনটি? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 502]]*
- **Expansion of FTP is _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*
- **What does stands for HTTPs?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*
- **Which of the following is commonly used to remotely access a computer system?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*
- **Which of these is the default port number for many web servers when suing HTTPS?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **What is the port address of FTP protocol?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*
- **URL stands for-** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 176 (ET: N/A)]*
- **Which one of the following is the default port of HTTP?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **FTP protocol নিচের কোনটি ব্যবহার করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*
- **Which protocol is used for secure web browsing?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*
- **Which protocol is used for secured web browsing?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*
- **Which of the following ports would be commonly used for FTP traffic?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*

**Previous Written questions:**
- **What is Web cashing? Why we use web cashing?** *[Sonali Bank Ltd. Officer IT 2021 compact it 908 (ET: N/A)]*
- **দূরবর্তী কম্পিউটার সংযোগ এর জন্য কোন প্রোটোকল ব্যবহার করা হয়?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*

## NAT & PAT (0, 15)

### What is NAT?
**NAT (Network Address Translation)** lets many devices in a **private network** reach the Internet using **one (or a few) public IP address(es)**. It is done by a router or firewall at the network border, and it translates **local (private) IPs into global (public) IPs** and back. In short, NAT **maps internal networks to the public Internet**, and the link between a public IP and a private IP is called **NAT**.
**Analogy:** an office with one public phone number and a receptionist. Staff have internal extensions (private IPs). Outgoing calls show the office number (public IP); the receptionist (NAT router) remembers who called whom and connects the reply to the right extension.

### Why do we need NAT?
- IPv4 has only 2³² (about **4.3 billion**) addresses, not enough for all devices. NAT lets many devices **share** public addresses, so it slows the exhaustion of the IPv4 pool.
- Private addresses (RFC 1918) are free to use inside any organisation but **cannot be routed on the Internet** — NAT is the bridge.
- It **hides the internal network** and gives some privacy and security (outsiders cannot start connections to inside hosts unless a mapping exists).
- Lets an organisation **change ISP** without renumbering all internal hosts.

### Private IP address list (RFC 1918)

| Class | Private range | CIDR | Number of addresses |
|---|---|---|---|
| A | 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 | 16,777,216 |
| B | 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 | 1,048,576 |
| C | 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 | 65,536 |

Also special (not RFC 1918): 127.0.0.0/8 loopback, 169.254.0.0/16 APIPA (link-local), 100.64.0.0/10 carrier-grade NAT shared space.

### How NAT works
1. A private device sends a packet to the Internet. It reaches the NAT router.
2. The router **replaces the private source IP with its public IP** (and assigns a unique port) and records the mapping in the **NAT table**.
3. The Internet server replies to the public IP and port.
4. The router looks in the NAT table, **replaces the public IP and port with the original private IP**, and forwards the packet to the right device.
The private IPs stay hidden from the Internet. The router must also **recompute the IP and TCP/UDP checksums** because the addresses changed.

**Translation table example (public IP `203.0.113.5`)**

| Inside local (private) | Inside global (public) |
|---|---|
| 192.168.1.10 : port 80 | 203.0.113.5 : 5001 |
| 192.168.1.11 : port 443 | 203.0.113.5 : 5002 |
| 192.168.1.12 : port 443 | 203.0.113.5 : 5003 |

### Translation process of a NAT box (worked example)
PC `192.168.1.10` opens a web page on server `93.184.216.34:80`. Router public IP = `203.0.113.5`.

| Step | Where | Source | Destination |
|---|---|---|---|
| 1 Outgoing, inside | LAN | 192.168.1.10 : 51000 | 93.184.216.34 : 80 |
| 2 NAT rewrites source | Router | **203.0.113.5 : 62001** | 93.184.216.34 : 80 |
| 3 Reply from server | Internet | 93.184.216.34 : 80 | 203.0.113.5 : 62001 |
| 4 NAT rewrites destination | Router | 93.184.216.34 : 80 | **192.168.1.10 : 51000** |

NAT table entry created at step 2: `192.168.1.10:51000 ↔ 203.0.113.5:62001 ↔ 93.184.216.34:80 (TCP)`. The entry times out when the session ends.

### NAT terminology
- **Inside addresses** belong to your internal network (translated by NAT). **Outside addresses** belong to external networks (not controlled by you).
- **Inside local** = private address of an inside host (192.168.1.10).
- **Inside global** = the public address that represents that inside host (203.0.113.5).
- **Outside global** = real public address of the outside host (93.184.216.34).
- **Outside local** = address of the outside host as seen from inside (usually same as outside global).
- Private ranges usually translated: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.

### Topology diagram
```
   Private network (inside)                      Public Internet (outside)
 +------------------+
 | PC1 192.168.1.10 |---+
 +------------------+   |   +-----------------------+
 +------------------+   +---| NAT router            |      +-------------------+
 | PC2 192.168.1.11 |-------| in: 192.168.1.1       |------| Web server        |
 +------------------+   +---| out: 203.0.113.5      |      | 93.184.216.34     |
 +------------------+   |   | NAT table             |      +-------------------+
 | PC3 192.168.1.12 |---+   +-----------------------+
 +------------------+
```

![Diagram of how NAT works: private hosts with 192.168.x.x addresses on the inside send traffic to a NAT router, which rewrites the private source address into a single public address before forwarding the traffic to the Internet, and reverses the translation on the way back](images/nat-working.webp)

*Follow a packet left to right. Going out, the **NAT router rewrites the private source address into the public one**; coming back, it looks up its translation table and rewrites the destination back to the correct private host. This is why many devices can share one public IPv4 address, and it is the main reason IPv4 has survived its address exhaustion. (Diagram: GeeksforGeeks, "Network Address Translation (NAT)".)*
Two PCs with private IPs go out through one router and share the router's single public IP. Port numbers keep their traffic separate.

### Types of NAT
1. **Static NAT:** **one-to-one** fixed (permanent) mapping of a private IP to a public IP. Simple and predictable; good for servers that must be reachable from outside (web hosting, mail server). But it needs one public IP per device — not cost-effective for big networks.
2. **Dynamic NAT:** private IPs are mapped to public IPs taken from a **pool**, temporarily, when needed. Mapping is freed when the session ends. If the pool is empty, **new requests are denied**. Good when the number of users is predictable. Needs several public IPs.
3. **PAT (Port Address Translation) / NAT Overload / IP masquerading:** **many private IPs share one public IP**, told apart by **port numbers**. The most common and the cheapest; supports thousands of users on one address (about 65,000 sessions per public IP per protocol in theory).

| Type | Mapping | Public IPs needed | Typical use |
|---|---|---|---|
| Static NAT | 1 private : 1 public (fixed) | One per host | Servers reachable from Internet |
| Dynamic NAT | Many private : pool (temporary) | A pool | Medium offices |
| PAT / overload | Many private : 1 public (+ ports) | One | Homes, offices, ISPs |

**Other NAT techniques (GfG):** static mapping, IP masquerading, translation-table mapping, PAT, **round-robin mapping** (spreads incoming connections on one public IP over several inside servers — a simple load balancing), **port forwarding** (fixed public port → inside server, e.g. TCP 80 → 192.168.1.20:80). **Port number masking:** when two inside hosts use the same source port to the same server, PAT changes the port as well so each session stays unique.

### What is PAT and how does it work?
**PAT** translates **both the IP address and the port number**, so many inside hosts share one public IP.
1. **Port assignment:** each new session gets a unique source port chosen from a pool; private IP + port identify the session.
2. **Translation table:** the router records private IP:port ↔ public IP:port.
3. **Dynamic port allocation:** ports are picked from the pool to avoid conflicts (if two PCs both use source port 51000, one is changed to e.g. 62002).
4. Returning packets are matched by **destination port** and sent to the right inside host.
PAT benefits: efficient use of one IP, added security (ports are hard to predict), cost saving, simple management.

**Cisco-style example (not from GfG):**
```
interface g0/0
 ip nat inside                ! LAN side
interface g0/1
 ip nat outside               ! Internet side
access-list 1 permit 192.168.1.0 0.0.0.255
ip nat inside source list 1 interface g0/1 overload   ! PAT
ip nat inside source static 192.168.1.20 203.0.113.6  ! static NAT for a server
show ip nat translations      ! view the NAT table
```

### NAT vs PAT

| Point | NAT | PAT |
|---|---|---|
| Meaning | Translate private IP → public IP | Translate using IP **and port** |
| Relationship | Broad category | A special kind of NAT |
| Types | Static, dynamic, overload | Static and overloaded |
| Public IPs used | One per host (static) or a pool | One for many hosts |
| Layer info used | Network (IP) | Network + Transport (port) |

### Advantages
Saves public IPv4 addresses, lets many devices share one IP, hides internal addresses and topology (privacy), rejects unsolicited incoming packets, reduces routing table size, easy ISP change, flexible internal addressing.
### Disadvantages
Breaks end-to-end connectivity, trouble for VoIP (SIP), gaming, IPsec and peer-to-peer apps (needs NAT traversal / ALG / STUN), processing overhead on the router (rewriting and checksums), harder tracing and logging of who did what, and packets are dropped when the pool is used up.

### IPv6 and NAT; IPv4 vs IPv6
IPv6 has so many addresses (2^128) that NAT is **not needed** — every device can have a global address, restoring end-to-end connectivity.

| Point (GfG) | IPv4 | IPv6 |
|---|---|---|
| Address size | 32 bits (~4.3 billion) | 128 bits (~3.4 × 10^38) |
| Notation | Dotted decimal `192.168.0.1` | Hex with colons `2001:db8::1` |
| Header | Variable 20–60 bytes | Fixed 40 bytes |
| Checksum in header | Yes | No |
| IPsec | Optional | Built in (mandatory support) |
| Configuration | Manual, DHCP | SLAAC, DHCPv6, manual |
| NAT | Widely used | Not needed |
| Fragmentation | Sender and routers | Sender only |
| Broadcast | Yes | No — multicast and anycast instead |
| ARP | ARP | Neighbor Discovery (ICMPv6) |

### Related exam facts
- The connection between a public IP and a private IP is called **NAT**.
- NAT works at the Network layer on a router/firewall; PAT also uses Transport-layer port numbers.
- NAT is defined in **RFC 1631 / RFC 3022**.

### Common exam traps & quick MCQ facts
- NAT = **Network Address Translation**; PAT = **Port Address Translation**.
- PAT = NAT **overload** = IP masquerading.
- Static NAT = one-to-one; dynamic = pool; PAT = many-to-one.
- Private ranges: **10/8, 172.16/12, 192.168/16**.
- Inside local = private IP of an inside host; inside global = its public IP.
- Dynamic NAT pool empty → new connections **denied**.
- NAT breaks **end-to-end** connectivity; IPv6 makes NAT unnecessary.
- PAT can handle about **65,535** sessions per public IP (port space).
- Servers that must be reachable from outside need **static NAT / port forwarding**.
- NAT changes addresses so checksums must be recalculated.

### How to answer the previous questions
- **"NAT maps internal networks to the public Internet" / "Public IP to private IP connection is called" / "NAT stands for"** → Network Address Translation.
- **"What is NAT? Explain with topology diagram" / "NAT with figure" (Bangla)** → definition + 4 steps + ASCII topology + table.
- **"Explain NAT; IPv4 vs IPv6"** → NAT section + the IPv4/IPv6 table.
- **"What is NAT; list private IP addresses"** → definition + RFC 1918 table.
- **"Briefly explain NAT" / "NAT in computer networking"** → definition, why, how, types.
- **"What is NAT; advantages"** → definition + advantages list.
- **"Why do we need NAT; advantages; topology diagram"** → need list + advantages + diagram.
- **"What is PAT; how does it work?"** → PAT section (4 steps + port masking).
- **"Show translation process of a NAT box"** → the 4-row worked-example table.

*Source (GfG): network-address-translation-nat, types-of-network-address-translation-nat, difference-between-network-address-translation-nat-and-port-address-translation-pat, advanced-nat-techniques-port-address-translation, differences-between-ipv4-and-ipv6 — https://www.geeksforgeeks.org/computer-networks/network-address-translation-nat/ ; https://www.geeksforgeeks.org/computer-networks/differences-between-ipv4-and-ipv6/*

**Previous Written questions:**
- **Network Address Translation (NAT) maps internal networks to the public internet.**
- **Connection between Public IP to Private IP is called __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **What is NAT? Explain with topological diagram.** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 589 (ET: BUET)]*
- **Explain NAT? Differenc between IPv4 and IPv6.** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 549 (ET: BIBM)]*
- **What is NAT? Write down the list of private IP address.** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 717 (ET: N/A)]*
- **Briefly explain Network Address Translation (NAT).** *[IDRA Assistant Network Administrator 2022 compact it 727 (ET: N/A)]*
- **(i) Network Address Translation (NAT) ছবি সহ ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 787 (ET: N/A)]*
- **(b) What is NAT? Mention its advantages.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 794 (ET: N/A)]*
- **(a) Why do we need NAT? What are its advantages? Draw a topology diagram to explain NAT.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 799 (ET: N/A)]*
- **Why do we need NAT? Draw a topology diagram to explain NAT.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 841 (ET: N/A)]*
- **What is PAT? How does a network PAT work?** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 841 (ET: N/A)]*
- **What is NAT?** *[BREB Assistant Hardware & Network Engineer 2019 compact it 1124 (ET: BREB)]*
- **Show the translation process of a NAT Box.** *[Agrani Bank Ltd. Officer (ICT) 2017 compact it 1224 (ET: N/A)]*
- **What is the NAT in Computer networking?** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 405 (ET: N/A)]*
- **NAT Stands for __________?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1461 (ET: N/A)]*

## WAN, Telephony & VoIP (SONET, ATM, PSTN, IPTV) (9, 5)

### WAN technologies
A WAN connects networks over long distances (cities, countries). Older/typical WAN technologies: **SONET/SDH, ATM, Frame Relay, MPLS, leased lines (T1/E1), ISDN, packet over SONET (PoS)**, plus DSL, cable, satellite and Metro Ethernet for access.

| WAN technology | Medium | Switching | Typical speed | Note |
|---|---|---|---|---|
| Leased line (T1/E1) | Copper/fibre | Dedicated circuit | 1.544 / 2.048 Mbps | Always-on, private |
| ISDN | Telephone copper | Circuit | 64 kbps per B channel | Digital dial-up |
| Frame Relay | Leased digital lines | Packet (variable frames) | up to ~45 Mbps | Virtual circuits (DLCI), no error recovery |
| ATM | Fibre (SONET) / copper | Cell (53-byte fixed) | 155 Mbps – 622 Mbps+ | QoS for voice/video/data |
| **SONET/SDH** | **Optical fibre only** | TDM, synchronous | 51.84 Mbps – 40 Gbps | Telecom backbone |
| MPLS | Any | Label switching | Any | Modern carrier WAN |
| Satellite / VSAT | Radio | — | kbps – Mbps | Remote areas, long delay |

- **WAN that requires fibre optics** → **SONET/SDH** (FDDI is a fibre LAN/MAN).
- **WAN that does not use Ethernet cable and is used for long distances** → technologies using telephone/fibre/radio links such as SONET, Frame Relay, leased line or satellite — pick the one in the options that is not Ethernet-based (verify against the option set).

### SONET (Synchronous Optical Network)
A standard digital protocol from **Bellcore** (standardised by **ANSI**) to send large amounts of data over **optical fibre** over long distances. It carries many digital streams at once using lasers or LEDs. Mainly used in **North America**; the international equivalent is **SDH**.
- **Network elements:** STS multiplexer (electrical → optical and multiplexing), STS demultiplexer (optical → electrical), **regenerator** (repeater), **add/drop multiplexer** (insert or remove signals without demultiplexing everything).
- **Connections:** *section* (between neighbouring devices), *line* (between adjacent multiplexers), *path* (end to end).
- **Four layers:** **Path** (source to destination), **Line** (across a line between multiplexers), **Section** (across a physical section), **Photonic** (physical; light = 1, no light = 0).
- **Frame:** STS-1 frame = **9 rows × 90 columns = 810 bytes**, sent every **125 µs** (8000 frames/s) → 810 × 8 × 8000 = **51.84 Mbps**. First 3 columns = transport overhead (9 × 3 = 27 bytes).
- **Speeds:** basic unit **OC-1/STS-1 = 51.84 Mbps**; OC-n = n × 51.84 Mbps.

| SONET | SDH | Rate |
|---|---|---|
| OC-1 / STS-1 | — | 51.84 Mbps |
| OC-3 | STM-1 | 155.52 Mbps |
| OC-12 | STM-4 | 622.08 Mbps |
| OC-48 | STM-16 | 2.488 Gbps |
| OC-192 | STM-64 | 9.953 Gbps |
| OC-768 | STM-256 | 39.81 Gbps |

- Advantages: long distance, low EMI, high rates, large bandwidth, self-healing rings (fast protection switching), standard multi-vendor. Disadvantages: few compatible standards, extra multiplexing needed, high overhead, weak management for DWDM.

### SONET vs SDH

| Point | SONET | SDH |
|---|---|---|
| Full form | Synchronous Optical Network | Synchronous Digital Hierarchy |
| Developed by | ANSI | ITU-T |
| Basic unit | OC-1 / STS-1 (51.84 Mbps) | STM-1 (155.52 Mbps) |
| Transport overhead | 9×3 = 27 bytes | 9×9 = 81 bytes |
| Modes | Synchronous only | Synchronous and asynchronous |
| Used in | North America | Europe, Asia (Bangladesh) and rest of the world |

### WDM technology (short note)
**WDM (Wavelength Division Multiplexing)** sends many signals on **one fibre using different wavelengths (colours) of light** — FDM for light. A multiplexer (prism/grating) combines them; a demultiplexer separates them. **CWDM** (coarse, ~18 channels, 20 nm spacing, cheap) and **DWDM** (dense, 40–160 channels, 0.8/0.4 nm spacing, long-haul backbones, with EDFA optical amplifiers). It multiplies fibre capacity without laying new cable. (See Multiplexing topic.)

### ATM (Asynchronous Transfer Mode)
An **ITU-T** standard. Sends all types of traffic (data, voice, video) in small **fixed-size cells**. Connection-oriented cell switching ("asynchronous" because cells are sent only when there is data, not in fixed time slots).
- **Cell = 53 bytes = 5-byte header + 48-byte payload.** Small fixed cells keep delay and jitter low for voice and make hardware switching fast.
- **Header fields:** GFC (4 bits, UNI only), **VPI** (8 bits UNI / 12 bits NNI), **VCI** (16 bits), **PT** payload type (3), **CLP** cell loss priority (1), **HEC** header error control (8 — CRC on the header).
- **UNI header** (user–network interface, has a Generic Flow Control field). **NNI header** (between switches, has a 12-bit VPI).
- **Virtual Path (VPC)** = a bundle of **Virtual Channels (VCC)**, identified by **VPI / VCI**.
- **Layers:** AAL (ATM Adaptation Layer, makes 48-byte payloads — AAL1 constant bit-rate voice, AAL2 variable bit-rate, AAL3/4 data, AAL5 IP data), ATM layer (switching, multiplexing, congestion control), Physical layer (often SONET).
- Gives end-to-end quality of service for constant and variable rate traffic (service classes CBR, VBR, ABR, UBR). Uses 20-byte NSAP addresses for signalling.
- **Downside:** "cell tax" (5/53 ≈ 9.4 % overhead), complex, path must be set up first; largely replaced by MPLS and Ethernet.

```
| GFC(4) | VPI(8) | VCI(16) | PT(3) | CLP(1) | HEC(8) |  48-byte payload  |
|<-------------- 5-byte header (UNI) -------------->|
```

### PSTN, voice channel and DTMF
- **PSTN (Public Switched Telephone Network):** the old circuit-switched telephone network. A voice channel is about **300–3400 Hz ≈ 3.1 kHz** wide.
- **Maximum data rate of a 3.1 kHz voice channel:** by Shannon, C = B log2(1 + SNR). With SNR ≈ 30 dB (1000): C = 3100 × log2(1001) ≈ 3100 × 9.97 ≈ **30.9 kbps ≈ 33.6 kbps** (V.34 modem limit). 56 kbps (V.90) is reached only downstream when one end is digital. (not from GfG)
- **DTMF (Dual-Tone Multi-Frequency):** each key = one low (row) + one high (column) frequency.

| Hz | 1209 | 1336 | 1477 | 1633 |
|---|---|---|---|---|
| **697** | 1 | 2 | **3** | A |
| **770** | 4 | 5 | 6 | B |
| **852** | 7 | 8 | 9 | C |
| **941** | * | 0 | # | D |

So 697 Hz + 1477 Hz = key **3**.

### Jitter and wander
- **Jitter:** short-term variation of a signal's timing (or of packet delay). In packet networks it is the variation in delay between packets; it hurts voice and video. Measured in ms (packets) or unit intervals (digital lines).
- **Wander:** slow, long-term timing variation.
- ITU-T dividing point between jitter and wander = **10 Hz**: phase variation **above 10 Hz = jitter**, **below 10 Hz = wander** (not from GfG).
- Fix for packet jitter: a **jitter buffer** at the receiver, QoS priority for voice.

### VoIP – Voice over Internet Protocol
VoIP sends **voice as digital data packets over the Internet** instead of phone lines. (If an MCQ prints "VOID/VoIP stands for", the answer is **Voice over Internet Protocol**.)
- **How it works:** voice → converted to digital signals (codec, e.g. G.711 64 kbps, G.729 8 kbps) → put in RTP/UDP/IP packets → sent over broadband → if a normal phone number is called, converted back to analog by a gateway before reaching it. Calls can start from a PC, smartphone or VoIP phone; also at Wi-Fi hotspots.
- **Equipment needed to run VoIP:** high-speed Internet (cable modem/LAN/fibre), **IP phone** or **ATA (analog telephone adapter)** for an ordinary phone, or a PC/smartphone with **softphone** software, microphone and headset; on the provider side an **IP-PBX / softswitch**, **SIP server**, **VoIP gateway** to the PSTN, QoS-capable router/switch (PoE switch for IP phones), and session border controller (SBC) for security.
- **Advantages:** cheap long-distance and international calls, extra features (call forwarding, voicemail-to-email, video), no separate phone line, often bundled free with broadband. **Disadvantages:** fails in a power cut without backup, emergency-call problems, audio delay, variable quality.
- **VoIP vs traditional phone:** VoIP = digital, needs Internet, cheaper long distance, more features; traditional = analog, works in power cuts, direct emergency access.
- **Protocols:** **SIP** (Session Initiation Protocol – sets up, changes and ends sessions; ports 5060/5061), **H.323** (ITU standard that lets telephones on the public phone network talk to computers on the Internet). **RTP** carries the voice, **RTCP** controls it. Others: MGCP, H.248/Megaco, IAX (Asterisk).
- **H.323 parts:** *Terminal* (end device), *Gateway* (connects Internet and telephone network, translates H.323 ↔ PSTN), *Gatekeeper* (controls terminals in a zone), *MCU* (multi-party conferencing). Protocols: G.711/G.723.1 (compression), H.245 (negotiate compression), Q.931 (call set-up and release), H.225 (talk to the gatekeeper).
- Voice quality depends on **delay** (< 150 ms one-way is good), **jitter** (delay variation) and **packet loss** (< 1 %). **IP telephony** means the same idea (telephone service over IP networks, inside a company or across the Internet).

![SIP call flow in three labelled phases: Establishing, where the caller sends INVITE with address and options, receives OK with address, and replies ACK; Communication, a wide band labelled Exchange audio; and Terminating, where BYE is sent](images/sip-call-flow.webp)

*Three phases, and the message names are what get asked. **Establishing: INVITE -> 200 OK -> ACK** — the same three-step pattern as a TCP handshake, with the media capabilities (codec, IP, port) carried inside the INVITE and the OK as **SDP**. **Communication:** notice the audio band is drawn as a single block separate from the signalling — the voice travels as **RTP**, directly between the endpoints, **not through the SIP proxy**. **Terminating: BYE**, acknowledged with 200 OK. Other methods worth knowing: **REGISTER** (tell the registrar where you are), **CANCEL** (abandon a call still ringing) and the provisional replies **100 Trying / 180 Ringing**. SIP uses **port 5060**, or **5061** with TLS. (The right-hand party is mislabelled "Text" in the original diagram; it is the callee.) (Diagram: GeeksforGeeks, "Session Initiation Protocol (SIP)".)*

### IPTV
**IPTV (Internet Protocol Television)** delivers TV channels and video-on-demand as **IP packets** over a **managed operator network** to a **set-top box** or smart TV, instead of cable/satellite broadcast.
- Live channels use **IP multicast** (IGMP join/leave when you change channels) so one stream serves many viewers; VoD uses unicast.
- Services: live TV, **VoD**, time-shift/catch-up TV, interactive TV, EPG.
- **IPTV vs OTT:** IPTV runs on the operator's own QoS-controlled network; OTT (YouTube, Netflix) streams over the open Internet with no quality guarantee.
- Advantages: on-demand content, HD/4K quality, interactivity, triple play (TV + Internet + VoIP on one line). Disadvantages: needs high, stable bandwidth; sensitive to packet loss and jitter.

### HFC and CMTS
- **HFC (Hybrid Fibre-Coax):** fibre from the cable operator's head-end to neighbourhood nodes, then coaxial cable to homes.
- **CMTS (Cable Modem Termination System):** installed in the **distribution hub/head-end**; receives data from the Internet and passes it to the **combiner** (which mixes it with TV channels) and talks to the subscribers' cable modems (DOCSIS standard).

### IPoE vs PPPoE

| Point | PPPoE | IPoE |
|---|---|---|
| Full form | Point-to-Point Protocol over Ethernet | IP over Ethernet |
| Login | Username/password per session (PAP/CHAP) | No login; DHCP gives IP (identity by MAC/port, DHCP option 82) |
| Session | Explicit PPP session (discovery + session stage) | No session layer |
| Overhead | 8 extra bytes → MTU 1492 | Normal MTU 1500 |
| Multicast/IPTV | Harder | Easier (good for IPTV) |
| Use | Traditional DSL/FTTH broadband in BD | Modern FTTH, IPTV, carrier networks |

(not from GfG)

### Bangladesh telecom gateways (licensing terms)
- **IIG – International Internet Gateway:** licensed operators that connect Bangladesh's Internet to the global Internet (via submarine cables SEA-ME-WE 4/5/6 and ITC); sell bandwidth to ISPs/NIX.
- **IGW – International Gateway:** handles **international voice calls** in and out of the country.
- **ICX – Interconnection Exchange:** switches **domestic calls between different operators** (e.g. GP ↔ Robi) and passes international traffic between operators and IGWs; helps BTRC monitor and bill.
- **NIX – National Internet Exchange:** exchanges local Internet traffic between ISPs inside the country.
- **TSCM:** commonly Technical Surveillance Counter-Measures — detecting illegal bugs/eavesdropping devices; in BTRC context it may refer to a traffic/spectrum monitoring system (verify).
(This block is not from GfG; regulator facts — verify current licence details with BTRC.)

![Wide Area Network diagram: a cloud labelled Wide Area Network containing interconnected provider switches, with a router at each of four sites outside it — Data Center, Branch Office, Remote Office and Regional Office — each joined to the cloud by a WAN link](images/wan-diagram.webp)

*The shape to notice is that **each site has its own LAN and its own router, and the router is the only door out**. Between those routers sits the **WAN**, which the organisation does not own — it leases capacity across it. That is the defining difference from a LAN: a **LAN is privately owned and covers a building or campus; a WAN crosses cities or countries using a carrier's infrastructure**, which is why it costs more and is normally slower per rupee. The link technologies drawn inside that cloud are **leased lines, MPLS, SONET/SDH, metro Ethernet** or, increasingly, encrypted **VPN tunnels over the public Internet**. (Diagram: GeeksforGeeks, "Types of Area Networks - LAN, MAN and WAN".)*
Two LANs in different cities are joined by routers over a WAN link.

### Common exam traps & quick MCQ facts
- ATM cell = **53 bytes** (5 header + 48 payload).
- SONET OC-1 = **51.84 Mbps**; STM-1 = OC-3 = **155.52 Mbps**; frame every **125 µs**.
- SONET by ANSI (North America); SDH by ITU-T.
- **SIP** and **H.323** = VoIP signalling; **RTP** = voice media.
- H.323 lets PSTN phones talk to Internet computers.
- DTMF 697 + 1477 Hz = **3**.
- Voice channel ≈ **3.1 kHz**; modem limit ≈ **33.6 kbps** (56k downstream only).
- Jitter vs wander dividing point = **10 Hz**.
- CMTS sits in the HFC hub/head-end.
- PPPoE needs login; IPoE uses DHCP.
- IIG = Internet gateway; IGW = international voice; ICX = inter-operator exchange.
- SONET/SDH **require optical fibre**.

### How to answer the previous questions
- **"Dividing point between wander and jitter"** → 10 Hz.
- **"Max data rate of a 3.1 kHz PSTN voice channel"** → Shannon ≈ 30–33.6 kbps (choose 33.6 kbps / the Shannon value in options).
- **"Common protocol for VoIP"** → SIP (or H.323).
- **"VOID/VoIP stands for"** → Voice over Internet Protocol.
- **"HFC device in the distribution hub passing data to the combiner"** → CMTS.
- **"697 and 1477 Hz punched"** → 3.
- **"Standard letting PSTN phones talk to Internet computers"** → H.323.
- **"WAN technology requiring fibre"** → SONET.
- **"WAN type not using Ethernet cable, long distance"** → SONET/leased line/satellite as per options.
- **"Short notes: SONET/SDH, IP telephony, WDM, ATM"** → the four sections above.
- **"Explain IPTV and VoIP"** → IPTV section + VoIP section.
- **"Full forms and features of ICX, IGW, IIG"** → Bangladesh gateway block.
- **"Function of TSCM; equipment for VoIP" (Bangla)** → TSCM line (verify) + equipment list.
- **"IPoE vs PPPoE"** → the comparison table.

*Source (GfG): synchronous-optical-network-sonet, difference-between-sonet-and-sdh, asynchronous-transfer-mode-atm-in-computer-network, voice-over-internet-protocol-voip, internet-telephony-protocol-h-323 — https://www.geeksforgeeks.org/computer-networks/synchronous-optical-network-sonet/ ; https://www.geeksforgeeks.org/computer-networks/asynchronous-transfer-mode-atm-in-computer-network/ ; https://www.geeksforgeeks.org/computer-networks/voice-over-internet-protocol-voip/*

**Previous MCQ questions:**
- **What is the acceptance value of dividing point between the wonder and jitter?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*
- **If the voice channel is free in PSTN then what would be the maximum data rate supported by 3.1 KHz bandwidth of voice channel?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*
- **Which of the following is a commonly used protocol for VoIP network communication?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*
- **VOID stands for ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*
- **The _______ is an HFC network device installed inside the distribution hub that receives data from the internet and passes them to the combiner.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)]*
- **If the end office receives two bursts of analog signals with frequencies of 697 and 1477 Hz, then the number ____ has been punched.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)]*
- **_______ is a standard to allow telephones on the public telephone network to talk to computers connected to the Internet.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*
- **Which of the following WAN technologies requires fiber optics?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*
- **Which of the following WAN technology types does not use an Ethernet cable as a medium for communication and is used for long distances?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*

**Previous Written questions:**
- **White short notes on: (i) SONET/SDH; (ii) IP telephony; (iii) WDM technology; (iv) ATM network** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **(c) Explain IPTV and VOIP.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 794 (ET: N/A)]*
- **Write the full form of the given technologies CX, IGW and IIG. Write feature of there technologies.** *[BTRC Assistant Director (Technical) 2021 compact it 806 (ET: IBA)]*
- **TSCM এর কাজ কী? VoIP পরিচালনায় কী কী সরঞ্জামের প্রয়োজন হয়?** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 810 (ET: IBA)]*
- **Write down the difference between IPoE and PPPoE.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 839-840 (ET: N/A)]*

## PCM & Sampling (4, 7)

### Analog to digital conversion
**PCM (Pulse Code Modulation)** is the most common way to turn an **analog signal into digital data**. It uses 4, 8 or 16 bits per sample and needs an encoder and a decoder at the two ends (a **codec**).

**Why we need it:** analog signals (voice, music, temperature) are continuous. Computers, VoIP, digital PBX and the Internet work only with bits. ADC (analog-to-digital converter) is the bridge. Real-life analogy: a video is just many still photos per second; PCM is "many measurements per second, each written as a number".

**Pre-processing:** a **low-pass filter** first removes very high frequencies so that aliasing does not happen. Then PCM has three stages.

**1. Sampling** – measure the signal at regular time intervals.
- *Ideal sampling:* instantaneous pulses (theory only). *Natural sampling:* pulses of finite width. *Flat-top sampling:* the top of each pulse is kept constant (most common, used in practice).
- **Nyquist theorem:** the sampling rate must be **at least twice the highest frequency** of the signal: `fs ≥ 2 × fm`. The minimum rate is the **Nyquist rate**; the time between samples at that rate is the **Nyquist interval** (`1 / fs`).
- Example: CD audio has frequencies up to 20 kHz, so it must be sampled at at least **40,000 Hz**. Voice up to 4 kHz needs **8,000 samples/s**.
- **Low-pass signal:** Nyquist rate = 2 × highest frequency. For a **bandpass signal** the rule needs both the lowest and highest frequency; if only the bandwidth is known, the minimum rate **cannot be found** (Forouzan).
- **Aliasing:** if you sample too slowly, high frequencies appear as false low frequencies (noise, distortion, data loss). Prevent it with an **anti-aliasing low-pass filter** and by sampling fast enough.

**2. Quantization** – round each sample to one of a fixed set of levels.
1. Divide the amplitude range (Vmax to Vmin) into `L` zones, each of height `d = (Vmax − Vmin) / L`.
2. Divide each sample by `d` (normalise) and round to the nearest level.
3. The difference between real and rounded value is the **quantization error / noise** (at most `d/2`).

**3. Encoding** – write each level as an `n`-bit binary code, `n = log2(L)` (round up). An 8-bit sample gives `L = 256` levels.

```
Analog --> [Low-pass filter] --> [Sampler] --> [Quantizer] --> [Encoder] --> 1011 0110 ...
                                  PAM           rounded          binary
```

### Useful formulas
- **Nyquist rate** = 2 × fmax. **Nyquist interval** = 1 / (2 × fmax).
- **Levels** `L = 2^n`; **bits** `n = log2 L`.
- **Bit rate = sampling rate × bits per sample.** Voice: 8000 × 8 = **64 kbps** (one digital voice channel, DS0).
- **Quantization SNR:** `SNR(dB) ≈ 6.02 n + 1.76` (full-scale sine wave). Each extra bit adds about **6 dB**.
- **Step size** `d = (Vmax − Vmin) / L`. **Quantization noise power** = `d² / 12`.
- Sine wave of amplitude A: signal power = `A² / 2`, so SNR = `(A²/2) / (d²/12)`.

### PAM – Pulse Amplitude Modulation
The amplitude of a train of pulses is changed in line with the analog signal. It is the **first step** (sampling) before quantization. PAM itself is still analog (pulse heights can take any value).
- **Steps:** sampling (at Nyquist rate or higher) → quantization → modulation → transmission → reception → reconstruction with a low-pass filter.
- Types: **flat-top PAM** (constant amplitude over the pulse; used in telecom) and **natural PAM** (follows the wave; simpler but noisier). By pulses: single-pulse (SPAM) and double-pulse (DPAM, better against noise).
- Advantages: simple circuits, works with digital systems. Disadvantages: sensitive to amplitude noise, needs big bandwidth, needs synchronisation.
- Uses: DSL modems, fibre communication, ECG signals.
- **PAM bandwidth (rough):** the pulse train has pulse width `τ = duty cycle / fs`. Main spectrum lobe reaches about `1/τ`.

### Delta Modulation (DM)
Sends only **1 bit per sample**: `1` if the signal went up compared to the staircase, `0` if it went down. The receiver rebuilds a staircase and smooths it with a low-pass filter.
- **Modulator:** comparator + 1-bit quantizer + integrator (staircase maker) in feedback.
- **Slope-overload distortion:** signal changes faster than the step can follow. No overload if `δ × fs ≥ 2π × fm × A` (step size × sampling rate ≥ maximum slope of a sine wave `A sin 2πfm t`).
- **Granular noise:** step too big when the signal is flat – the staircase hunts up and down.
- **Adaptive delta modulation (ADM):** step size changes – large on steep slopes, small on gentle ones.
- **DPCM** (Differential PCM) sends the *difference* between samples using several bits; DM is DPCM with one bit.

### PCM vs DM (GfG)

| Point | PCM | DM |
|---|---|---|
| Bits per sample | 4, 8 or 16 | 1 |
| Bandwidth | Highest | Lowest |
| Implementation | Complex, costly | Simple, cheap |
| SNR | Good | Poor |
| Feedback | None | Present in transmitter |
| Quality | High (audio/video telephony) | Lower (speech, image) |
| Main problem | Quantization error | Slope overload, granular noise |
| Equipment | Encoder + decoder (codec) | Modulator + demodulator |

**PCM advantages:** high noise immunity, digital processing, compression, error detection/correction, high quality (CD, telephony). **Disadvantages:** high bandwidth, complexity, quantization error, high power.
**DM advantages:** simple, cheap, low bandwidth. **Disadvantages:** slope overload, granular noise, lower quality.

**Codec (coder-decoder):** the device that digitises (A/D) and converts back (D/A).

![PCM quantization diagram: the amplitude range between Vmax and Vmin is divided into L horizontal zones each of height d, and the sampled values are mapped to the level at the middle of whichever zone they fall in](images/pcm-quantization.png)

*PCM turns an analogue wave into bits in **three steps: sampling -> quantization -> encoding**, and this picture shows the middle one, which is where the error comes from. The amplitude range is split into **L zones each of height d = (Vmax - Vmin) / L**, and every sample is rounded to the **mid-point of its zone** — the gap between the true value and that mid-point is the **quantization error**, and it is the only step of the three that loses information. More levels means smaller zones and less error: **L = 2^n for n bits**, and each extra bit improves the signal-to-quantization-noise ratio by about **6 dB**. For telephone speech the chain is **8000 samples/s x 8 bits = 64 kbps**, the standard DS0 channel, and **non-uniform quantization (A-law in Europe and Bangladesh, mu-law in North America)** gives quiet sounds finer zones than loud ones. (Diagram: GeeksforGeeks, "Analog to Digital Conversion".)*
The smooth wave is measured, rounded to levels, and written as binary numbers.

### Worked examples
**Example 1 (Nyquist rate and interval).** `x(t) = sin(2100πt)`. Compare with `sin(2πft)`: `2πf = 2100π` so `f = 1050 Hz`. Nyquist rate `= 2 × 1050 = 2100 samples/s`. Nyquist interval `= 1/2100 ≈ 476.2 µs`.

**Example 2 (PCM step size and SNR).** Step size 2 V, sine amplitude 10 V, so the range is −10 V to +10 V = 20 V.
- Levels `L = 20 / 2 = 10`. Bits `n = ceil(log2 10) = 4`.
- Exact SNR: signal power `A²/2 = 50`; noise power `d²/12 = 4/12 = 0.333`; SNR = 150 = `10 log10 150 ≈ 21.76 dB`.
- Formula method with `n = 4`: `6.02×4 + 1.76 = 25.84 dB`. State which method you used; many answer keys use `6.02n + 1.76`.

**Example 3 (DM data rate).** Single tone fm = 4 kHz, A = 10 V, step δ = 2 V. No slope overload: `δ fs ≥ 2π fm A`, so `fs = 2π × 4000 × 10 / 2 ≈ 125,664 Hz`. Since DM sends 1 bit/sample, data rate ≈ **125.7 kbps**.

**Example 4 (PAM bandwidth).** fm = 4 kHz, Nyquist rate = 8 kHz. Pulse train "200% higher than Nyquist" = 8 + 16 = **24 kHz** (if read as 2× Nyquist it is 16 kHz). Duty 20%: `τ = 0.2 / 24000 = 8.33 µs`. First null of the spectrum at `1/τ ≈ 120 kHz`, so PAM bandwidth ≈ **120 kHz** (80 kHz for the 16 kHz reading). Draw the spectrum as repeated copies of the message spectrum around multiples of fs under a sinc envelope.

**Example 5 (bits for a target SNR).** Audio up to 3300 Hz, sampling 8000 s/s, needed SNR 30 dB. `n ≥ (30 − 1.76)/6.02 = 4.69`, so **n = 5 bits**. Bit rate = 8000 × 5 = **40 kbps**.

**Example 6 (voice).** Voice 0–4000 Hz → 8000 samples/s; 8 bits/sample → 64 kbps; `L = 256`.

### Common exam traps & quick MCQ facts
- The technique that digitises analog signals using a **codec** = **PCM**.
- Nyquist: `fs ≥ 2 fmax`. Telephone voice: 8000 samples/s, 8 bits, **64 kbps**.
- CD audio: 44.1 kHz sampling, 16 bits (20 kHz audio, so at least 40 kHz).
- A **complex bandpass** signal with known bandwidth only: minimum sampling rate **cannot be determined** (need the highest frequency).
- A **low-pass** signal with bandwidth B: minimum rate = 2B.
- Sampling too slowly causes **aliasing**; rounding causes **quantization error**.
- PAM = sampling only (analog). PCM = sampling + quantization + encoding (digital).
- DM uses **1 bit/sample**; problems = slope overload and granular noise.
- `n = log2 L`; each bit adds ~6 dB SNR.
- ADC "strictly" converts analog to digital: PCM (a modem does digital-to-analog modulation, a codec does both).
- Flat-top sampling is the practical method.

### How to answer the previous questions
- **"Technique used by a codec to digitise analog signal"** → PCM. Also "strictly used to convert analog to digital" → PCM / ADC.
- **"Complex bandpass signal 300 kHz, minimum sampling rate?"** → not determinable without the highest frequency (for a low-pass 300 kHz signal it would be 600 ksps).
- **"Voice 0–4000 Hz … bits per sample"** → sampling 8000/s; with 8 bits/sample bit rate 64 kbps.
- **Nyquist rate/interval of a sine** → read frequency from `2πf`, double it, interval = 1/rate (Example 1).
- **PCM step/SNR/bits** → range ÷ step = L, bits = log2 L, SNR = 6.02n + 1.76 (Example 2).
- **Draw delta modulation** → input wave, staircase approximation, output bits 1/0, mention step size δ; equation `e(nTs) = x(nTs) − x̂((n−1)Ts)`, output 1 if e > 0.
- **DM data rate/slope overload** → `fs = 2π fm A / δ` (Example 3).
- **PAM bandwidth** → pulse width from duty cycle, bandwidth ≈ 1/τ (Example 4).
- **Define PAM** → pulse amplitude varies with message sample; first step of PCM; flat-top vs natural.
- **Required SNR for audio** → solve for n (Example 5).

*Source (GfG): analog-to-digital-conversion, difference-between-pulse-code-modulation-pcm-and-delta-modulation-dm, pulse-amplitude-modulation, nyquist-sampling-theorem — https://www.geeksforgeeks.org/analog-to-digital-conversion ; https://www.geeksforgeeks.org/difference-between-pulse-code-modulation-pcm-and-delta-modulation-dm ; https://www.geeksforgeeks.org/nyquist-sampling-theorem. Worked-example formulas (slope overload, quantization noise d^2/12) are standard textbook results (not from GfG).*

**Previous MCQ questions:**
- **The technique that is used to digitize analog signal by a codec is called-** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*
- **A complex bandpass signal has a bandwidth of 300kHz. What is the minimum sampling rate for this signal?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **The human voice normally contains frequencies from 0 to 4000Hz. If bits per sample?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **Which of the following is strictly used to convert analog to digital signals?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*

**Previous Written questions:**
- **a) Determine the Nyquist sampling rate and the Nyquist sampling interval for the signal $X(t) = \sin(2100\pi t)$** *[38th BCS 2018 compact it 1177 (ET: N/A)]*
- **A PCM system have step resolution of 2V. Sinusoidal signal amplitude 10V. SNR=? And total number of bits=?** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)], [BTCL Assistant Manager (Technical) 2021 compact it 765 (ET: BUET)]*
- **Draw Delta modulation figure and math. (Approximate)** *[NPCBL Executive Trainee (IT) 2022 compact it 648 (ET: BUET)]*
- **A singla-tone message signal of bandwidth 4KHZ and amplitude 10V is transmitted by \Delta-modulation with step size 2V. Determine the data rate so that slope overloading noise is the minimum.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **A single-tone message signal of bandwidth 4 KHZ is sampled by using a pulse train of frequency 200% higher than the Nyquist rate of the message signal to obtain PAM signal. The duty cycle of the pulse train is 20%. By drawing the amplitude spectrum of the PAM signal, determine its bandwidth.** *[BPSC (Ministry of Home Affairs) Assistant Database Adminis…
- **Define pulse amplitude modulation. Explaine the different type of computer network.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1107 (ET: AUST)]*
- **Consider an audio signal with spectral component limited to the frequency band to 3300Hz. Assume that a sampling rate of 8000s/s with be used to generate a signal power to average needs to be 30dB.** *[NWPGCL Assistant Engineer (CSE) 2019 compact it 1154 (ET: RUET)]*

## Network Troubleshooting Commands (7, 2)

### What is network troubleshooting?
**Network troubleshooting** is the process of **finding and fixing problems** in a computer network. Think of a doctor: first check the simple things (is the cable plugged in?), then use tests (ping, tracert) to locate the sick part. Always work **step by step, from the lowest layer to the highest** (physical → network → application).

### The main tools

| Command | What it does |
|---|---|
| `ping` | **P**acket **I**nternet **G**roper. Sends **ICMP echo requests** and waits for replies to test whether a host is reachable. Shows success, **round-trip time (ms)** (min/max/average) and **packet-loss %**. "100% loss" = unreachable |
| `ipconfig` (Windows) / `ifconfig`, `ip a` (Linux) | Shows IPv4 address, subnet mask and default gateway |
| `ipconfig /all` | Adds MAC (physical) address, IPv6, DHCP and DNS server details |
| `ipconfig /release` and `/renew` | Give back and ask again for a DHCP address |
| `ipconfig /flushdns` | Clears the local DNS cache |
| `tracert` (Windows) / `traceroute` (Linux) | Shows the **path** to a destination, hop by hop (up to 30 hops), with the time for each hop. `* * *` (timeout) means a router did not answer. Uses ICMP/TTL |
| `pathping` | Combines ping and traceroute: sends packets to every router on the path and shows **loss per hop** |
| `nslookup` / `dig` | Queries **DNS**: gives the IP for a name (and the name for an IP) |
| `netstat` | Shows active **connections and ports** (`-n` numeric, `-a` all, `-b` program, `-f` full names) |
| `arp -a` | Shows the ARP table (IP ↔ MAC) |
| `systeminfo` | Shows system and network card details |
| `hostname` | Shows the computer name |
| `route print` | Shows the routing table |
| `telnet host port` | Tests whether a TCP port (e.g. 80) is open |

**How ping works:** the sender sends an ICMP **Echo Request** (type 8); the target answers with an ICMP **Echo Reply** (type 0). The time between them is the round-trip time (RTT). `ping` uses the **ICMP** protocol (no TCP/UDP port).

**How traceroute works:** it sends packets with **TTL = 1, 2, 3 …**. Each router lowers TTL by 1; the router where TTL reaches 0 sends back an ICMP "Time Exceeded" message. So each reply reveals one router on the path.

**Sample ping output (shape):**
```
Reply from 142.250.x.x: bytes=32 time=24ms TTL=115
Packets: Sent = 4, Received = 4, Lost = 0 (0% loss)
Minimum = 22ms, Maximum = 27ms, Average = 24ms
```

### Ping vs tracert vs pathping (GfG)

| Feature | Ping | Traceroute | PathPing |
|---|---|---|---|
| Purpose | Is the destination reachable? | Which routers are on the path? | Which part of the path is slow or lossy? |
| Shows routers | No | Yes | Yes |
| Response time | Destination only | Each hop | Each hop (statistics) |
| Packet loss | Overall % | Per-hop timeouts | Detailed per-hop loss |
| Speed | Fast | Medium | Slow (collects statistics for minutes) |

### Troubleshooting steps (bottom to top)
1. **Cable and link light:** is it plugged in? For a new workstation that cannot talk on an Ethernet LAN, check the **physical connection** first.
2. **IP settings:** correct IP, mask, gateway? Did DHCP work (avoid `169.254.x.x` = APIPA)?
3. **`ping 127.0.0.1`** – tests the TCP/IP software on your own PC (loopback).
4. **Ping your own IP** – tests your network card configuration.
5. **Ping the default gateway** – tests the local network.
6. **Ping a remote IP** (e.g. `8.8.8.8`) – tests the path to the Internet.
7. **Ping a name** (e.g. `google.com`) – if this fails but step 6 works, the problem is **DNS**.

### Reading the symptoms

| Result | Likely meaning |
|---|---|
| `Request timed out` | Host down, firewall blocks ICMP, or no route |
| `Destination host unreachable` | Local router has no route, or ARP failed |
| `Ping works by IP, fails by name` | DNS problem |
| Ping to 127.0.0.1 fails | TCP/IP stack/NIC driver problem |
| Ping to gateway fails | Local cable, switch, IP or VLAN problem |
| Tracert stops at one hop | Problem after that router (or it blocks ICMP) |
| IP `169.254.x.x` | DHCP server not reached |

### Typical exam questions and answers
- Host cannot reach Google → `ping google.com`, `nslookup google.com`, then `tracert` (finds **which intermediate device** fails).
- To find the **MAC address of a router** → `arp -a` (after pinging it).
- To list **established connections** (e.g. port 80) → `netstat`.
- To see the **destination path** → `tracert`.
- To check if a **web server is up** → `ping` it (or `telnet server 80`).
- To list **destination MAC addresses** → the ARP table.
- Loading a new Cisco IOS on a router → `copy tftp flash`.
- **Loopback plug:** a small connector that sends a port's own signal back to itself to test the port.
- Command to check LAN connection → `ping` (or `ipconfig` to see the settings).

```
   1. Check the cable and link lights        <- is it physically connected?
            |
            v
   2. ipconfig  /  ifconfig                  <- do we even have an IP?
            |
            +--> 169.254.x.x ? --> APIPA: the DHCP server never answered
            |
            v
   3. ping 127.0.0.1                         <- is the TCP/IP stack itself alive?
            |                                   (fails => reinstall/repair the stack)
            v
   4. ping the DEFAULT GATEWAY               <- can we reach our own router?
            |                                   (fails => LAN / cable / switch / IP config)
            v
   5. ping 8.8.8.8                           <- can we reach the internet BY IP?
            |                                   (fails => gateway, ISP or routing)
            v
   6. ping google.com                        <- can we RESOLVE a name?
            |
            +--> 8.8.8.8 works but the name fails  ==>  DNS PROBLEM
```

**The method is to work upward through the layers, testing one thing at a time**, so
that the first step which fails localises the fault:

| Step tests | OSI layer | A failure here means |
|---|---|---|
| cable and link lights | **1 Physical** | cable, port or NIC |
| `ipconfig` | **3 Network** | no address — **169.254.x.x means APIPA**, so DHCP failed |
| `ping 127.0.0.1` | **3** (local stack) | the **TCP/IP stack on this machine** is broken |
| `ping gateway` | **3** (LAN) | local network, switch or wrong subnet mask |
| `ping 8.8.8.8` | **3** (internet) | gateway, ISP or routing |
| `ping google.com` | **7** (DNS) | **DNS only** — everything else is fine |

**The single most useful result is step 5 succeeding while step 6 fails: that isolates
the fault to DNS**, because the network itself is demonstrably working. The fix is to
check the configured DNS servers, or test with `nslookup`.

Other tools worth naming: **`tracert`/`traceroute`** shows **where** along the path the
packets stop, **`netstat`** lists active connections and listening ports, **`arp -a`**
shows the MAC cache, and **`ipconfig /release`** then **`/renew`** forces a fresh DHCP
lease.
Test from the closest thing to the farthest. The first step that fails shows where the problem is.

### Common exam traps & quick MCQ facts
- `ping` = **P**acket **I**nternet **G**roper; protocol = **ICMP**.
- `tracert` default maximum = **30 hops**; Linux command is `traceroute`.
- `pathping` = ping + tracert, gives **loss per hop**.
- `nslookup` / `dig` test **DNS**; `ipconfig /all` shows **MAC** and DNS/DHCP.
- `netstat` shows connections and listening ports; `arp -a` shows IP–MAC pairs.
- `127.0.0.1` is the loopback address (own PC).
- First thing to check for a new workstation with no network: **physical connection (cable / link light)**.
- `100% loss` = unreachable; `* * *` in tracert = no reply from that hop.
- `ipconfig` (Windows) vs `ifconfig` (Linux); `ip a` is the modern Linux command.
- Ping uses ICMP, not TCP, so a firewall may block it even if the web server works.

### How to answer the previous questions
- **"Workstation just installed, cannot communicate – check first?"** → the physical connection (cable, NIC, link light), then IP settings.
- **"Check whether a web server is available"** → `ping` (reachability); to test the web service itself, `telnet server 80`.
- **"Which command shows the intermediary device responsible for the failure?"** → `tracert` (shows the hop where it stops).
- **"Find the MAC address of a connecting router"** → `arp -a`.
- **"View the path packets take"** → `tracert`/`traceroute`.
- **"Status of all established TCP connections on port 80"** → `netstat`.
- **"List destination MAC addresses"** → the ARP table (`arp`).
- **"Command for checking LAN connection"** → `ping <IP>`; **"Protocol used by ping"** → ICMP.

*Source (GfG): network-troubleshooting-techniques, networking-commands-for-troubleshooting-windows — https://www.geeksforgeeks.org/computer-networks/network-troubleshooting-techniques/ ; https://www.geeksforgeeks.org/networking-commands-for-troubleshooting-windows/. Traceroute TTL mechanism, symptom table and extra commands (route print, ipconfig /flushdns) are standard knowledge (not from GfG).*

**Previous MCQ questions:**
- **A workstation has just been installed on an Ethernet LAN, but cannot communicate with the network. What should you check first?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*
- **To cheek to see of the Web server you are trying to reach is available or is down, which command line utility should you use?** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)]*
- **A host machine is unable to communicate with google server. Which command is the most appropriate to run at host machine to determine which intermediary device is responsible for this failure?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*
- **Which of the following commands can be used to find the MAC address of a connecting router?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*
- **An administrator is troubleshooting network connectivity and would like to view the path that packets are taking from workstation A to server: 1. Which of the following command line tools is MOST appropriate to use?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*
- **Which of the following commands would MOST likely be used to list the status of all established TCP connections on port 80?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*
- **Which of the following will list the destination MAC addresses?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*

**Previous Written questions:**
- **Write Command for check LAN connecte?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*
- **Which protocol is used by the ping tools?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

## Error Detection (Parity, Checksum, CRC) (3, 6)

### Why do errors happen?
Noise, interference and signal distortion can flip bits while data travels. Error detection adds extra (**redundant**) bits so the receiver can notice a problem. A bad frame is discarded and a resend may be requested. Analogy: a teacher writes "total = 10 marks" at the bottom of a list; if the parts do not add up, you know a mistake was made.
- **Single-bit error:** only one bit changes. **Burst error:** two or more **consecutive** bits change (length is counted from the first to the last wrong bit).
- **Detection** finds an error; **correction** fixes it (Hamming code, FEC, or ARQ resend).
- Codeword length: `n = m + r` (data bits + redundant bits).

### 1. Simple parity check
Add one **parity bit** to the message.
- **Even parity:** total number of 1s (including the parity bit) must be even. Data `1011000` has three 1s (odd) → add `1` → `10110001`.
- **Odd parity:** total number of 1s must be odd.
- Receiver counts the 1s. A wrong count means an error.
- **Good:** detects **all single-bit and all odd-number-of-bit errors**; very easy hardware/software.
- **Bad:** **fails when an even number of bits flip** (count stays right); unsuitable for noisy channels; cannot correct.

**Example – parity for "Delta" in 8-bit ASCII (7 data bits + even parity in the 8th bit):**

| Char | ASCII | Binary (8 bit) | 1s | Even-parity bit |
|---|---|---|---|---|
| D | 68 | 01000100 | 2 | 0 |
| e | 101 | 01100101 | 4 | 0 |
| l | 108 | 01101100 | 4 | 0 |
| t | 116 | 01110100 | 4 | 0 |
| a | 97 | 01100001 | 3 | 1 |

(Plain ASCII bit strings: `01000100 01100101 01101100 01110100 01100001`. With the MSB used as an even-parity bit, `a` becomes `11100001`; the others already have even 1s.)

### 2. Two-dimensional parity
Arrange data in rows; compute parity for every **row and every column** and send them with the data.
- It can find **and locate** a single wrong bit (the row and column both fail), so it can **correct** it.
- Detects many multi-bit errors. Some patterns (four bits in a rectangle) still escape. Fails if the parity bits themselves are corrupted.

### 3. Checksum
Used by upper-layer protocols (**IPv4 header, TCP, UDP, ICMP**).
**Sender:** split data into `k` segments of `m` bits (often 16) → add them with **1's complement addition** (wrap the carry around) → complement the sum → this is the checksum → send data + checksum.
**Receiver:** add all segments **including** the checksum → if the result is all 1s (complement is all 0s), the data is accepted; otherwise discarded.
**Example:** data `10101001` and `00111001`. Sum = `11100010`. Checksum (complement) = `00011101`. Receiver: `10101001 + 00111001 + 00011101 = 11111111` → complement `00000000` → **no error**.
- **Good:** fast, easy in software, catches many errors.
- **Bad:** detection only; two errors that cancel in the sum are missed; less reliable than CRC.

### 4. CRC – Cyclic Redundancy Check
Based on **binary (modulo-2) division**, not addition. Very strong: detects single-bit, multi-bit and **burst errors**. Used in **Ethernet (CRC-32), HDLC, PPP, USB, hard disks, Wi-Fi**.
**Modulo-2 arithmetic:** no carry/borrow; add = subtract = **XOR** (0⊕0=0, 0⊕1=1, 1⊕0=1, 1⊕1=0).

**Sender steps**
1. Choose a **generator polynomial**, e.g. `x³ + 1` = divisor `1001` (degree 3, 4 bits). Write bit `1` for each power present (x³, x², x¹, x⁰ → 1 0 0 1).
2. Append **(k−1) zeros** (k = divisor length; here 3) to the data.
3. Divide by the divisor using **modulo-2 (XOR) division**. The remainder has k−1 bits (pad with leading zeros).
4. **Replace the appended zeros with the remainder** and send the frame (codeword length = n + k − 1).

**Receiver steps:** divide the received frame by the same divisor. **Remainder 0 → accept.** Non-zero → error, ask for resend.

**Worked example A – data `11100`, divisor `1001`.**
1. Append 3 zeros: `11100000`.
2. Divide (XOR step by step): `1110 ⊕ 1001 = 0111` → bring down next 0: `1110 ⊕ 1001 = 0111` → repeat for the remaining bits … after the last bit the remainder is **`111`**.
3. Transmit `11100` + `111` = **`11100111`**.
4. Receiver divides `11100111` by `1001` → remainder `000` → accepted.

**Worked example B – message `11001001`, polynomial `x³ + 1` (`1001`).** Append `000` → `11001001000`. Dividing gives remainder **`011`**. Transmitted message = **`11001001011`**.

**Worked example C – dataword `1010000`, divisor `1001`.** Remainder `011` → codeword `1010000011`.

**Tip:** during the division, if the leading bit of the current 4 bits is 0, XOR with `0000` (just shift); if 1, XOR with the divisor.

### Checksum vs CRC (GfG)

| Point | Checksum | CRC |
|---|---|---|
| Method | Simple addition (1's complement) | Polynomial (binary, modulo-2) division |
| Accuracy | Low; can miss errors that cancel | High; catches burst and multi-bit errors |
| Complexity / speed | Simple, fast in software | More complex (but easy in hardware) |
| Overhead | Small | Slightly higher |
| Used in | IPv4, UDP, TCP | Ethernet, HDLC, USB, hard drives, wireless |
| Correction | No | No (detect only) |

### Comparison of all three

| Method | Idea | Finds | Misses |
|---|---|---|---|
| Parity | One extra bit | Odd number of bit errors | Even number of bit errors |
| 2-D parity | Row + column parity | Single bit (and corrects it), many multi-bit | Rectangle patterns |
| Checksum | Sum of data | Most simple errors | Errors that cancel out |
| CRC | Remainder of division | Burst and multi-bit errors | Very rare patterns |

![Worked CRC example: original message 1010000 with generator polynomial x cubed plus 1 giving the 4-bit CRC generator 1001; the sender appends three zeros and divides 1010000000 by 1001 to get remainder 0011, so the transmitted message becomes 1010000011; the receiver divides 1010000011 by the same 1001 and gets remainder 0000, meaning the data is accepted](images/crc-working.webp)

*Work through the two columns side by side and CRC stops being mysterious. **Sender:** append **(n-1) zeros** for an n-bit generator (here 4-bit generator 1001, so three zeros), divide using XOR, and **append the remainder** instead of the zeros — giving 1010000011. **Receiver:** divide the received bits by the *same* generator. **A remainder of zero means no error was detected**; any non-zero remainder means the frame is discarded. Note the division is modulo-2 (plain XOR), with no carries or borrows. (Diagram: GeeksforGeeks, "Error Detection in Computer Networks".)*
The receiver repeats the same division. A zero remainder means the data most likely arrived intact.

### Related calculations seen in this topic's questions
- **Channel capacity (Shannon):** `C = B log2(1 + SNR)`. B = 3000 Hz, SNR = 3162: `C = 3000 × log2(3163) ≈ 3000 × 11.63 ≈ 34,881 bps ≈ 34.9 kbps`.
- **Throughput at UDP layer:** 50 packets/s × 1500 B × 8 = 600,000 bps = **600 kbps** (counting the full 1500 B). If the 1500 B includes 20 B IP + 8 B UDP headers, UDP data is 1472 B → 50 × 1472 × 8 = 588,800 bps ≈ **588.8 kbps**. Full-duplex 100 Mbps link is far from saturated.

### Common exam traps & quick MCQ facts
- **CRC** = Cyclic Redundancy Check; technique for "binary division check" = CRC.
- Parity bit → "error detection method involving parity bits" = **Parity check** (simple/2-D).
- Parity cannot detect an **even** number of flipped bits.
- Only **2-D parity** (of the parity family) can locate/correct a single-bit error.
- Checksum uses **1's complement** addition; receiver result **all 1s** = OK.
- CRC remainder length = **degree of polynomial** = divisor length − 1.
- CRC at receiver: remainder **0** = no error.
- Detection ≠ correction; Hamming code corrects.
- "Type of error when data moves from one device to another" = **transmission error** (single-bit or burst).
- Ethernet uses **CRC-32**; IP/TCP/UDP headers use **checksum**.

### How to answer the previous questions
- **"Full meaning of CRC"** → Cyclic Redundancy Check.
- **"Which method uses parity bits?"** → Parity check (vertical/longitudinal redundancy check).
- **"Type of error in transmission"** → single-bit and burst errors (noise-induced).
- **"CRC with data 11100 and divisor 1001"** → append 3 zeros, divide, remainder 111, send 11100111 (Example A).
- **"11001001 with x³+1"** → transmit `11001001011` (Example B).
- **"Technique for binary division check"** → CRC.
- **"Explain parity; ASCII bits of Delta"** → explain even/odd parity, then give the table above.
- **"Channel capacity 3000 Hz, SNR 3162"** → Shannon formula, ≈ 34.9 kbps.
- **"UDP throughput"** → packets/s × bytes × 8 (see calculation above).

*Source (GfG): error-detection-in-computer-networks, error-detection-code-checksum, error-detection-codes-parity-bit-method, how-does-crc-in-a-frame-determine-if-data-is-intact, difference-between-checksum-and-crc — https://www.geeksforgeeks.org/computer-networks/error-detection-in-computer-networks/. The CRC remainders, the ASCII parity table and the capacity/throughput calculations were computed by us (not from GfG).*

**Previous MCQ questions:**
- **Full meaning of CRC is-** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*
- **Which error detection method involves the use of parity bits?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*
- **Type of error which occurs when data is transferred from one device to another is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)]*

**Previous Written questions:**
- **CRC is a redundancy error technique used to determine the error. Suppose the original data is 11100 and divisor is 1001.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 493 (ET: N/A)]*
- **A telephone line normally has a bandwidth of 3000 Hz (300 to 3300 Hz) assigned for data communication. The SNR is usually 3162. What will be the capacity for this channel?** *[Combined Bank Assistant Programmer 09.06.2023 compact it 497 (ET: N/A)]*
- **Which technique is used for binary division check in network?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **Explain parity method for error detection. Write down the bit strings of “Delta” using ASCII.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 (ET: BIBM)]*
- **An end system sends 50 packets per second using the User Datagram Protocol (UDP) over a full duplex 100 Mbps ethernet LAN connection. Each packet consists 1500B of ethernet frame payload data. What is the throughput, when measured at the UDP layer?** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 718 (ET: N/A)]*
- **The message 11001001 is to be transmitted using the CRC polynomial x^3+1 to protect it from the errors. Now find out the message that should be transmitted.** *[BAUST Assistant Programmer 2021 compact it 917-918 (ET: N/A)]*

## OSI vs TCP/IP Comparison (0, 8)

### Two models, two purposes
- **OSI model:** made by **ISO** as a conceptual **reference** framework with **7 layers**. It was developed before the Internet became widespread. Mainly used for teaching, network design and troubleshooting ("which layer is the fault in?").
- **TCP/IP model:** developed by the **US Department of Defense** for **ARPANET**, from the practical need to build the Internet. It defines real protocols and is the **actual protocol stack** of the Internet. GfG's comparison page draws it with **5 layers** (Physical, Data Link, Network, Transport, Application); the classic textbook version has **4** (Network Access, Internet, Transport, Application).
- Analogy: OSI is the *blueprint drawn first by an architect*; TCP/IP is the *house that was already built and is now lived in*.

### Layers and their jobs (GfG)

| OSI layer | Main job | Examples / units |
|---|---|---|
| 7 Application | Services to the user program | HTTP, FTP, SMTP, DNS |
| 6 Presentation | Translation, encryption, compression, formatting | SSL/TLS, JPEG, ASCII |
| 5 Session | Start, manage, end sessions; checkpoints | RPC, NetBIOS |
| 4 Transport | End-to-end delivery, segmentation, flow/error control | TCP, UDP (segment) |
| 3 Network | Logical addressing and routing | IP, ICMP (packet), routers |
| 2 Data Link | Node-to-node delivery, MAC addressing, framing, FCS | Ethernet (frame), switches |
| 1 Physical | Raw bits as signals on media | cables, hubs, NIC (bits) |

TCP/IP Application layer = OSI 5+6+7; TCP/IP Transport = OSI 4; TCP/IP Internet/Network = OSI 3 (IP, ICMP, ARP, RARP); TCP/IP Network Access = OSI 1+2.

### Comparison table

| Point | OSI | TCP/IP |
|---|---|---|
| Layers | 7 | 4 (or 5) |
| Developed by | ISO | US DoD (ARPANET) |
| Approach | Model first, protocols later; **conceptual**, no specific protocols | Protocols first, model later; **defines protocols** (TCP, UDP, IP, HTTP) |
| Layer independence | Each layer strictly independent with clear interfaces | Layers more integrated, less rigid boundaries |
| Session layer | Separate | Merged into Application |
| Presentation layer | Separate | Merged into Application |
| Data Link + Physical | Two layers | One layer (Network Access) |
| Network layer | Connectionless and connection-oriented services | Connectionless (IP) only |
| Transport layer | Connection-oriented only | Both TCP and UDP |
| Practical use | Theory, teaching, reference | The Internet |
| Timeline | Created before the Internet spread | Designed for ARPANET/Internet |

### Layer mapping

| OSI | TCP/IP |
|---|---|
| Application, Presentation, Session | Application |
| Transport | Transport |
| Network | Internet |
| Data Link, Physical | Network Access |

The top three OSI layers fold into one TCP/IP Application layer; the bottom two fold into one Network Access layer.

### Data units from top to bottom
Data → **Segment** (Transport; "datagram" for UDP) → **Packet** (Network/Internet) → **Frame** (Data Link) → **Bits** (Physical).
- Relationship: application data is cut into segments, each segment is wrapped in an IP **packet** (adds IP header), each packet is wrapped in a **frame** (adds MAC header and trailer), and the frame is sent as **bits**.
- Going down = **encapsulation** (each layer adds a header); going up at the receiver = **de-encapsulation**.

### Other names and facts
- TCP/IP is also called the **DoD model**, **ARPANET model** or **Internet protocol suite**. (DoD vs OSI question = the same OSI vs TCP/IP comparison.)
- **Common points:** both are layered, both have application, transport and network-type layers, both use packet switching.
- **Why TCP/IP won:** simple, proven on ARPANET, open standard, every real device supports it; OSI protocols were complex and arrived late.
- **Network protocol:** a set of rules that two devices follow to communicate (format, order, error handling).
- **MAC layer functions (Data Link sub-layer):** framing, MAC addressing, medium access control (CSMA/CD, CSMA/CA), error detection (FCS/CRC), flow control.

### 4 layers of TCP/IP with protocols (for the "draw the diagram" question)

| Layer | Function | Protocols |
|---|---|---|
| Application | User services and data formatting | HTTP, FTP, SMTP, DNS, DHCP, SNMP |
| Transport | End-to-end, segmentation, reliability | TCP, UDP |
| Internet | Addressing, routing, fragmentation | IP, ICMP, ARP, IGMP |
| Network Access | Frames, MAC, physical signalling | Ethernet, Wi-Fi, PPP |

![Side-by-side comparison of the OSI and TCP/IP models: the OSI Application, Presentation and Session layers all map to the single TCP/IP Application Layer; OSI Transport maps to TCP/IP Transport; OSI Network maps to the Internet Layer; and OSI Data Link and Physical together map to the TCP/IP Network Access or Link Layer](images/osi-vs-tcpip.webp)

*This is the comparison worth memorising as a picture rather than as a list. **Three OSI layers collapse into one TCP/IP Application layer at the top, and two collapse into one Network Access layer at the bottom**, which is exactly why OSI has 7 layers and TCP/IP has 4. The middle two map one to one, with only the name changing (Network becomes Internet). (Diagram: GeeksforGeeks, "TCP/IP Model".)*
Seven OSI layers fold into four TCP/IP layers. The top three OSI layers become one, and the bottom two become one.

### Common exam traps & quick MCQ facts
- OSI = **7** layers; TCP/IP = **4** (classic) or **5** (GfG).
- OSI by **ISO**; TCP/IP by **DoD**.
- OSI has Session and Presentation layers; TCP/IP does not.
- TCP/IP Transport offers both TCP and UDP; OSI transport is connection-oriented in the original definition.
- OSI is a **reference** model; TCP/IP is the **implemented** model.
- Data unit names: segment, packet, frame, bits.
- Routers work at Network layer; switches at Data Link; hubs at Physical.
- TCP/IP layers are less strict than OSI layers.

### How to answer the previous questions
- **Differentiate OSI and TCP/IP / compare protocol suite and reference model** → use the comparison table (layers, developer, approach, independence, session/presentation, usage).
- **Draw 4-layer TCP/IP with function and protocols; MAC layer functions** → the 4-layer table above plus MAC functions.
- **Relation of Data, Segment, Packet, Bit** → data → segment → packet → frame → bits (encapsulation).
- **DoD vs OSI** → same as OSI vs TCP/IP; DoD = TCP/IP.
- **What is OSI and TCP/IP, briefly** → one definition each, then list layers.
- **How many layers? Draw** → 7 and 4 (5); draw the mapping figure.
- **Explain ISO, OSI and TCP/IP with figure** → ISO = International Organization for Standardization, which created OSI; draw OSI + TCP/IP side by side.

*Source (GfG): difference-between-osi-model-and-tcp-ip-model, tcp-ip-model — https://www.geeksforgeeks.org/computer-networks/difference-between-osi-model-and-tcp-ip-model/. The MAC-layer function list and encapsulation wording are standard knowledge (not from GfG).*

**Previous Written questions:**
- **Differentiate between OSI Model and TCP/IP Model. Draw the diagram of 4 Layers of TCP/IP Model including the main function of each layer and related protocols. List some basic functions performed at MAC layer.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 530 (ET: MIST)]*
- **Difference between OSI model and TCP/IP model. Relation between Data, Segment, Packet and Bit in OSI model.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 510 (ET: MIST)]*
- **What is the difference between DOD and OSI model?** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 700 (ET: BUET)]*
- **What is OSI and TCP/IP model and briefly explain?** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 870-872 (ET: N/A)]*
- **(d) What do you mean by network protocol? Compare TCP/IP protocol suite and OSI reference model.** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1028 (ET: N/A)]*
- **How many layers are used in OSI and TCP/IP model? Draw the layer.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1152 (ET: KUET)]*
- **Explain: ISO, OSI and TCP/IP model with figure.** *[ICT Ministry Assistant Programmer 2017 compact it 1241-1242 (ET: N/A)]*
- **b) Draw the TCP/IP and OSI reference Model diagram.** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 379]]*

## Switching (Circuit vs Packet) (3, 5)

### Why switching?
**Switching** is the process of moving data from one device to another, or from one network to another, using **switches**. It decides how data finds its way from sender to receiver. There are three main kinds: circuit, packet and message switching. Analogy: circuit switching = a **private phone line**; packet switching = **post-office letters**, each travelling on its own; message switching = a **parcel** stored at each post office before moving on.

### Circuit switching
A **dedicated path (circuit)** is built between sender and receiver **before** data flows and stays reserved for the whole conversation. Used in traditional **telephone networks** (PSTN) and dial-up. It works at the **physical layer**.
- **Three phases:** 1) **Circuit establishment** through several switching centres, 2) **Data transfer**, 3) **Circuit disconnection** (all links released).
- Bandwidth is divided into pieces; the **delay is constant** and there is no store-and-forward.
- Uses **FDM** or **TDM** multiplexing switches (TDM suits long links with heavy traffic). Switch types: **space-division** (crossbar), **time-division**, and combined.
- Advantages: guaranteed bandwidth, low and predictable latency, no delay after set-up, reliable, supports QoS, good for **real-time voice/video**.
- Disadvantages: wastes bandwidth when idle, poor scalability, breaks if the path fails, expensive, unsuitable for bursty data, call set-up time.
- Because the direct connection is reserved, data flows **continuously, in order, without per-packet routing delay**.

### Packet switching
Data is split into **packets**, each with a header (source/destination address, sequence number) and payload. Packets travel independently, possibly by different routes, using **store-and-forward**; no path is reserved. This is how the **Internet** works. It works at the Data Link and Network layers.
- **Datagram approach (connectionless):** each packet is routed on its own with full addressing; may arrive out of order; upper layers handle reliability (IP).
- **Virtual-circuit approach (connection-oriented):** a logical path is set up first (setup, data transfer, tear-down); packets follow it in order. Examples: X.25, Frame Relay, ATM, MPLS.
- **Delays:** transmission, propagation, queuing, processing. `End-to-end delay = processing + queuing + transmission + propagation`.
- Advantages: efficient bandwidth sharing, low cost, scalable, fault tolerant (re-routing), flexible. Disadvantages: unordered delivery (needs sequence numbers), variable delay (jitter), weak QoS, loss when congested, not ideal for real-time voice.
- **How packet switching works (step by step):** 1) message cut into packets; 2) each packet gets a header; 3) packets are sent into the network; 4) each router stores the packet, reads the destination, picks the best next hop and forwards it; 5) packets may take different routes; 6) the destination reorders them by sequence number and rebuilds the message; 7) missing packets are re-requested by a higher layer (TCP).
- **Applications:** web browsing, email, file transfer, VoIP (with QoS), streaming, IoT, online games.

### Message switching
The **whole message** is sent as one unit; each node **stores the entire message and then forwards it** (**store and forward**), in RAM or on disk. Good for email, fax, telex. Advantages: reduces congestion by buffering, shares channels, allows priorities. Disadvantages: **delay**, needs big storage at nodes, cannot be used for real-time traffic.

### Circuit vs packet switching (GfG)

| Point | Circuit switching | Packet switching |
|---|---|---|
| Set-up | Needed: establish, transfer, release | Not needed (datagram) |
| Path knowledge | Whole path known, fixed route | Only destination known; dynamic routing |
| Processing | Source system only | Source and all intermediate nodes |
| Delay | Uniform | Non-uniform |
| Resources | Reserved for the call | Shared |
| Reliability | More reliable | Less reliable |
| Store and forward | No | Yes |
| Layer | Physical | Data link and network |
| Best for | Voice, real time | Data, Internet |
| Bandwidth use | Wasteful when idle | Efficient |
| Cost | High | Lower |

### Simple delay example
Message of 1,000,000 bits, 3 links, each 1 Mbps, ignore propagation.
- **Message switching:** each hop sends the whole message: 3 × 1 s = **3 s**.
- **Packet switching** with 10 packets of 100,000 bits: first packet takes 3 × 0.1 = 0.3 s, then 9 more packets pipeline at 0.1 s each → 0.3 + 0.9 = **1.2 s**.
This pipelining is why packet switching is faster for large data.

### Why packet switching for the Internet?
Data is bursty (short bursts, long silence). Packet switching lets many users share links, adapts to failures (re-routing), costs less and scales to millions of users. It suits digital data because packets are small, an error affects only one packet, and different data types can share the same link.
- **First WAN packet-switching network with distributed control:** **ARPANET** (one of the first to use TCP/IP).
- **"Delivery delayed because data must be stored at each node"** = message switching / store-and-forward.

![Circuit switching diagram: node A connects through switch P1, then P2, then P4, then P6 to node B, forming one dedicated path through the network while the alternative route through P3 and P5 stays unused](images/circuit-switching.webp)

*Trace the single bold path **A -> P1 -> P2 -> P4 -> P6 -> B**: in **circuit switching** that path is reserved for the whole call and no one else may use it, even during silence. The lower route through P3 and P5 sits idle. In **packet switching** there is no reservation — each packet is forwarded independently and successive packets may take different routes, so the link is shared and nothing is wasted during pauses. That is the entire trade-off: **circuit switching gives guaranteed, steady quality but wastes capacity; packet switching uses capacity efficiently but adds variable queuing delay**. (Diagram: GeeksforGeeks, "Circuit Switching in Computer Network".)*
In circuit switching only the solid path is reserved. In packet switching packets may also take the dotted path.

### Common exam traps & quick MCQ facts
- Circuit switching works at the **Physical layer**; packet switching at **Data link / Network**.
- Circuit switching has **three phases**; packet switching (datagram) has none.
- Telephone network = circuit switching; Internet = packet switching.
- Datagram = connectionless; virtual circuit = connection-oriented packet switching.
- Message switching = store-and-forward of the **whole message**.
- Circuit-switching delay is uniform; packet-switching delay varies.
- Circuit switching wastes bandwidth when idle.
- ARPANET = first WAN packet-switching network.
- X.25, Frame Relay, ATM = virtual-circuit packet switching.

### How to answer the previous questions
- **"Why is packet switching suitable for Internet / digital data?"** → bursty traffic, shared links, low cost, scalability, fault tolerance, small-packet error recovery.
- **"Difference between circuit and packet switching; which is used on the Internet and why"** → comparison table; packet switching, with justification above.
- **"Prefer packet switching? How does it work step by step? Applications?"** → yes; the 7 steps and application list above.
- **MCQ "delivery delayed because data stored in RAM"** → message switching (store-and-forward).
- **MCQ "first wide-area packet-switching network"** → ARPANET.
- **MCQ "direct connection between sender and receiver"** → circuit switching: data sent continuously over the dedicated path.

*Source (GfG): difference-between-circuit-switching-and-packet-switching, circuit-switching-in-computer-network, packet-switching-and-delays-in-computer-network, message-switching-techniques — https://www.geeksforgeeks.org/computer-networks/difference-between-circuit-switching-and-packet-switching/. The delay example and switch-type list are standard knowledge (not from GfG).*

**Previous MCQ questions:**
- **In which type of circuit switching, delivery of data is delayed because data must be stored and retrieved from RAM.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*
- **The ________ was the first wide-area packet-switching network with distributed control and one of the first networks to implement the TCP/IP protocol suite.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*
- **The direct connection is made between sender & Receiver so data can be transmitted ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*

**Previous Written questions:**
- **Why is packet switching more suitable for internet communication?** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **Difference between circuit switching and packet switching. Identify which of the two is predominantly used in Internet communication and justify why?** *[BUET Assistant Programmer 21.06.2025 compact it 1435 (ET: BUET)]*
- **(c) Compare circuit switching and packet switching.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1353 (ET: N/A)]*, *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox…
- **Do you prefer packet switching compared to circuit switching in communication network? If Yes, why? How does packet switching work step by step? What applications use packet switching?** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 536 (ET: MIST)]*
- **Why is packet suiting suitable for digital data transmission?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 681 (ET: N/A)]*

## IP Packet Fragmentation & Tunneling (2, 4)

### MTU and why fragmentation is needed
**MTU (Maximum Transmission Unit)** is the largest amount of data a network can carry in one packet, in bytes. **Ethernet MTU = 1500 bytes** (WAN links can be 9000+ "jumbo"). An IPv4 datagram can be up to **65,535 bytes**, so it may be bigger than the MTU of a link on its path. Then it must be split into smaller pieces. This is **fragmentation**. **Path MTU discovery** finds the smallest MTU on the whole path. (Also: **MSS** is the largest TCP data segment, related to the MTU: MSS = MTU − 40 for IPv4 + TCP headers.)

**Why it is needed:** each network has its own MTU limit; the source may not know the smallest MTU on the route; hardware/protocol limits; and smaller pieces mean less data to resend after a loss. Fragmentation can occur at the **source or at routers**; **reassembly happens only at the destination**.

### IPv4 header fields used
- **Identification (16 bits):** same number in all fragments of one datagram (with source IP it identifies the datagram).
- **Flags (3 bits):** bit 1 reserved; **DF** (Do not Fragment): if 1 and the packet is too big, it is **dropped** and an **ICMP error** ("fragmentation needed") is sent. **MF** (More Fragments): 1 for every fragment except the last (0).
- **Fragment offset (13 bits):** position of the fragment's data in the original datagram, in units of **8 bytes**.
- **Total length:** size of this fragment. **Header length (IHL):** 5 for a 20-byte header (20/4).

### Rules for fragmenting
1. Only the **data** is split; the 20-byte header is copied into each fragment (with updated length/flags/offset).
2. Data in each fragment (except the last) must be a **multiple of 8 bytes**.
3. Max data per fragment = `floor((MTU − header) / 8) × 8`.
4. Offset = (data bytes before this fragment) / 8.
5. MF = 1 for all but the last fragment.

### Reassembly
Only the **destination host** puts the fragments back together (they may take different paths). Steps: find a fragmented datagram by MF/offset → match by Identification → find the first fragment (offset 0) → order by offset → continue until MF = 0.

### Worked examples
**Example 1 (GfG).** A 4000-byte datagram is fragmented into three pieces:
- Fragment 1: bytes 0–1399, **offset 0**, MF = 1.
- Fragment 2: bytes 1400–2799, **offset 1400 / 8 = 175**, MF = 1.
- Fragment 3: bytes 2800–3999, **offset 2800 / 8 = 350**, MF = 0.

**Example 2.** 3000-byte packet (20-byte header + 2980 data) over MTU 1500. Max data per fragment = 1500 − 20 = 1480 (a multiple of 8). Fragments: data 1480, 1480, 20; offsets 0, 185, 370; MF = 1, 1, 0.

**Example 3 (GfG, efficiency).** MTU 200, IP packet 520 bytes (500 data), header 20. Data per fragment = 180, rounded down to **176** (multiple of 8). Fragments: 176 + 176 + 148 = 3. Header length field = 20/4 = 5. Efficiency = useful/total = 500 / (500 + 3×20) = 500/560 ≈ **89.3%** (GfG shows 89.2%). Throughput = efficiency × bottleneck bandwidth.

**Example 4 (22-byte packet, MTU 3, elementary fragment 1 byte, packet no. 217).** This is the Tanenbaum-style scheme: each fragment is tagged *packet number . elementary-fragment number* with an **end-of-packet (EOP)** bit on the last one. Assuming the MTU limits the data to 3 elementary fragments per piece, the pieces are bytes 0–2, 3–5, 6–8, 9–11, 12–14, 15–17, 18–20, 21 → **8 fragments** numbered `217.0, 217.3, 217.6, 217.9, 217.12, 217.15, 217.18, 217.21`, with EOP = 1 only on the last (217.21). State your assumption about the header in the answer. If a 1-byte header also has to fit in the MTU, only 2 data bytes fit per fragment, giving 11 fragments.

### Types of fragmentation
- **Transparent:** the exit router (gateway) of the small-MTU network re-joins the fragments, so later networks see one packet. All fragments must pass the same exit gateway; extra work at each gateway.
- **Non-transparent:** fragments travel on separately and are joined only at the destination. **IP uses this**; no gateway work, but fragments need numbering info and may be fragmented again.

### Disadvantages
Extra load on routers, lower efficiency, **losing one fragment means resending the whole packet**, out-of-order arrival, only the first fragment has the full upper-layer header (this confuses firewalls and NAT). IPv6 does **not** let routers fragment (only the source does).

### Tunneling
**Tunneling** wraps one packet **inside another** so it can cross a network that does not understand it.
- Example: an **IPv6 packet inside an IPv4 packet** to cross an IPv4-only network; or a private LAN packet inside a public IP packet in a **VPN**.
- Used in VPNs (GRE, IPsec, L2TP). The tunnel entry adds an outer header (**encapsulation**); the tunnel exit removes it (**decapsulation**).
- Tunnels add overhead (e.g. EoIP at least 42 bytes), so the MTU should be set to avoid extra fragmentation.
- Diagram: `Host A --[IPv6]--> Entry router --[IPv4 header + IPv6 packet]--> Exit router --[IPv6]--> Host B`.

### TTL and ICMP
Every router reduces the packet's **TTL** by 1. At 0 the packet is dropped and ICMP "Time Exceeded" is sent. A packet starting with TTL 32 that crosses *k* routers arrives with at most 32 − k. (For the LAN/ISP figure question, count the routers crossed before R and subtract.)

### Packets and layers
A packet visits the **network layer at every router and at both hosts**, and the **data link layer at every hop**. For source S → router R → destination D: network layer visited 3 times (S, R, D); data link layer 4 times (S, R in, R out, D).

![IP fragmentation worked example: an original 4020-byte datagram carrying bytes 0000-3999 with identification 14,567 and offset 000 is split into Fragment 1 (bytes 0000-1399, MF=1, offset 000), Fragment 2 (bytes 1400-2799, MF=1, offset 175) and Fragment 3 (bytes 2800-3999, MF=0, offset 350); Fragment 2 is then split again into Fragment 2.1 (bytes 1400-2199, offset 175) and Fragment 2.2 (bytes 2200-2799, offset 275)](images/ip-fragmentation.webp)

*Follow the numbers and the whole mechanism becomes clear. **All fragments keep the same Identification (14,567)** — that is how the destination knows they belong together. The **MF (More Fragments) flag is 1 on every fragment except the last**, where it is 0, which is how the receiver knows it has them all. The **fragment offset is measured in units of 8 bytes**, which is why 1400 bytes becomes offset 175 (1400 divided by 8) and 2800 becomes 350. Notice that **Fragment 2 is fragmented again** further along the path — fragmentation can happen at any router, but **reassembly happens only at the destination**. (Diagram: GeeksforGeeks, "Fragmentation in Network Layer".)*
The router cuts the big packet into pieces that fit the next link. The destination puts the pieces back together.

### Common exam traps & quick MCQ facts
- Ethernet MTU = **1500 bytes**; max IPv4 datagram = **65,535 bytes**.
- Offset is in **8-byte units**; every non-last fragment's data is a multiple of 8.
- MF = 0 only on the **last** fragment (and unfragmented packets).
- DF = 1 + too big → dropped + ICMP error.
- Reassembly at the **destination only** (IP is non-transparent).
- Identification field is the same in all fragments.
- S→R→D: network layer 3 visits, data link layer 4 visits.
- Tunneling = packet inside a packet (e.g. IPv6 over IPv4, VPN).

### How to answer the previous questions
- **Define fragmentation; transparent vs non-transparent with diagram** → MTU definition, then the two types above; draw gateway re-joining versus destination re-joining.
- **TCP/IP tunneling** → encapsulation at entry, decapsulation at exit, IPv6-in-IPv4/VPN diagram.
- **Why fragmentation is needed; types** → different MTUs, unknown path MTU, smaller retransmissions; then types.
- **22-byte packet, MTU 3** → Example 4 numbering (state the assumption).
- **TTL at R / visits to network and data link layers** → TTL decreases per router; S→R→D = 3 network, 4 data-link visits.

*Source (GfG): fragmentation-network-layer, what-is-mtumaximum-transmission-unit, how-mtu-and-mss-affect-networks — https://www.geeksforgeeks.org/computer-networks/fragmentation-network-layer/. Tanenbaum-style numbering (Example 4) and the tunneling diagram are standard textbook content (not from GfG).*

**Previous MCQ questions:**
- **In the diagram shown below. L1 is an Ethernet LAN and L2 is a Token-Ring LAN. An IP packet originates from sender S and traverses to R, as shown. The link within each ISP, and across two ISPs, are all point to point optical links. The initial value of TTL is 32. The maximum possible value of TTL field when R receives the datagram is-** *[Rupali Bank Ltd…
- **Assume that Source S and Destination D are connected through an intermediate router R. How many times a packet has to visit the network layer and data link layer during a transmission from S to D?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*

**Previous Written questions:**
- **(a) How do you define packet fragmentation? Explain briefly the transparent and non-transparent fragmentation with necessary diagram.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 481 (ET: N/A)]*
- **(b) Describe briefly the TCP/IP tunneling using appropriate diagram.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 482 (ET: N/A)]*
- **Why network need packet fragmentation? Define different types of packet fragmentation with necessary diagram.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 666 (ET: N/A)]*
- **Suppose a 22-byte packet is to be transmitted through a network of \text{MTU} = 3\text{ byte}. The elementary fragment size is 1\text{ byte}. Show the segment numbering of the above packet. Packet number is 217.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 667 (ET: N/A)]*

## Satellite Communication (2, 4)

### What is satellite communication?
A satellite orbits the Earth and **relays radio signals between ground (earth) stations**. It can cover a huge area, including places where cables are hard to lay (oceans, mountains, deserts). A satellite network is a set of nodes (satellites, earth stations, user terminals, phones). Like a cellular network, it divides the Earth into cells.
- **Working:** ground station → **uplink** (higher frequency) → satellite **transponder** (receives, amplifies, shifts the frequency) → **downlink** (lower frequency) → another ground station. Frequencies are in the gigahertz (microwave) range.
- **Why uplink is higher:** earth stations have more power than satellites (which run on solar power), and the higher frequency copes with attenuation; up and down frequencies must differ to avoid interference.
- **Footprint:** the area on Earth that a satellite's antenna beam covers.
- **Orbit:** the path of the satellite: equatorial, inclined or polar.
- Analogy: a very tall radio tower in the sky that every ground station can "see".

### Orbit types (GfG)

| Orbit | Altitude | Orbital period | Notes |
|---|---|---|---|
| **LEO** (Low Earth Orbit) | 500–1,200 km | 95–120 minutes | Speed 20,000–25,000 km/h; short delay; needs many satellites for global coverage. Sub-types: little LEOs (< 1 GHz, low-rate messaging), big LEOs (1–3 GHz, voice: Iridium, Globalstar), broadband LEOs (Teledesic) |
| **MEO** (Medium Earth Orbit) | GfG: 5,000–12,000 km (between the Van Allen belts) | 6–8 hours | **GPS** (24 satellites; 4 visible from any point) for navigation, positioning and timing |
| **GEO** (Geostationary) | ~35,786 km (about 36,000 km) | 24 hours | Looks **fixed** in the sky above the equator; huge coverage; **at least 3 equidistant satellites cover the Earth**; used for TV/radio broadcast; long delay |

- (Not from GfG) Real GPS altitude is about 20,200 km; textbooks often say MEO up to 20,000 km. Use the figure your book gives.
- **GEO delay:** one-way ground → satellite → ground ≈ 2 × 36,000 km / 300,000 km/s ≈ **0.24–0.27 s**. A question and its answer therefore take about half a second.
- **GPS principle:** **trilateration** – if you know your distance from three points you know where you are (a 4th satellite fixes the receiver clock).

### Satellite systems
- **Iridium:** started by Motorola in 1990, service in 1998; **66 satellites in 6 orbits (11 per orbit)** at 750 km; handheld phones; satellites relay calls to each other (inter-satellite links).
- **Globalstar:** **48 satellites in 6 polar orbits** (8 per orbit) at about 1,400 km; relays through satellites **and** ground stations (no direct satellite-to-satellite relay).
- **Teledesic:** started 1990 by Craig McCaw and Bill Gates; planned **288 satellites in 12 LEO orbits at 1,350 km** as "Internet in the sky" (broadband, fibre-like); suspended on 1 October 2002 after the commercial failure of Iridium and Globalstar.

### Network elements of a LEO constellation
**ISL** (inter-satellite link), **UML** (user mobile link: phone ↔ satellite), **GWL** (gateway link: satellite ↔ Earth station). Each satellite works like a switch.

### Active vs passive satellites

| Point | Active | Passive |
|---|---|---|
| Action | Receives, **amplifies** and re-sends the signal | Only **reflects** the signal like a mirror |
| Power | Has power source and transponder | No power |
| Example | All modern communication satellites | Early Echo balloon |
| Signal quality | Strong | Weak |

### Frequency bands

| Band | Uplink / downlink (approx.) | Note |
|---|---|---|
| L band | 1–2 GHz | Mobile, GPS |
| C band | 6 / 4 GHz | Less rain fade, big dishes |
| Ku band | 14 / 12 GHz | TV, VSAT |
| Ka band | 30 / 20 GHz | Broadband; more rain fade |

The **1–30 GHz** range is called the **microwave** range (also called SHF/microwave). Higher bands give more bandwidth but suffer more **rain fade**.

### VSAT
**VSAT = Very Small Aperture Terminal:** a small satellite dish (about 0.75–3 m) used for two-way data, voice and Internet at banks, ATMs, petrol stations and remote offices, usually linked to a central **hub** station in a star network.

### Advantages and disadvantages
- **Advantages:** wide coverage, reaches remote areas, easy broadcast to many receivers at once, quick to deploy, independent of ground infrastructure.
- **Disadvantages:** high **propagation delay** (especially GEO), high launch cost, weather effects (rain fade), needs a clear line to the sky, signals can be intercepted (needs encryption), limited lifespan (about 10–15 years), poor for real-time use at GEO.

### How does a mobile phone work with satellites? How many satellites cover the Earth?
Most mobile phones talk to **cell towers** (base stations), not to satellites; the towers connect to the core network by fibre or microwave. Only special **satellite phones** (Iridium, Globalstar) talk to satellites directly. **Three GEO satellites** placed 120° apart can cover almost the whole Earth (except the poles); LEO systems need dozens (66 for Iridium).

### Fibre vs satellite for submarine links
Undersea fibre has far more bandwidth, much less delay and lower cost per bit, so most international traffic uses submarine fibre. Satellites remain useful for remote areas, ships, aircraft and broadcast.

![Satellite communication diagram with the Space Segment Subsystem at the top and the Earth Segment Subsystem at the bottom, joined by two Communication Links, one arrow pointing up and one pointing down](images/satellite-subsystem.png)

*Those two arrows are the whole of satellite communication, and they have names: the **uplink** goes earth station to satellite, the **downlink** goes satellite back to earth. **The two must use different frequencies**, otherwise the satellite's own powerful transmitter would drown the faint signal it is trying to receive — so the satellite performs **frequency conversion**. The device on board that receives, amplifies, converts and retransmits is the **transponder**; a plain one is called **bent pipe**, while a **regenerative** transponder also decodes and re-encodes the signal. The **earth segment** is the ground stations with their antennas and transceivers. For a geostationary satellite at about **36,000 km**, the round trip imposes roughly **250 ms of propagation delay**, which is why satellite links are poor for interactive traffic. (Diagram: GeeksforGeeks, "What is Satellite Subsystem?".)*
The ground station sends up on one frequency. The satellite changes the frequency and sends it back down to another station.

### Common exam traps & quick MCQ facts
- **GEO:** about 36,000 km, 24 h, fixed position, 3 satellites for global coverage.
- **LEO:** 500–1,200 km, least delay, many satellites. **MEO:** GPS.
- **Uplink > downlink** frequency.
- **VSAT** = Very Small Aperture Terminal.
- **1–30 GHz** = microwave range.
- Iridium = 66 satellites, 750 km; Globalstar = 48 satellites, 1,400 km; Teledesic = 288 satellites, 1,350 km.
- Active satellite amplifies; passive only reflects.
- GPS uses trilateration; 24 satellites.
- Satellite delay is the main disadvantage; GEO ≈ 250 ms one way.

### How to answer the previous questions
- **"VSAT বলতে কী বুঝায়?"** → Very Small Aperture Terminal: a small satellite dish terminal for two-way data/voice communication.
- **"1 GHz to 30 GHz is called?"** → Microwave range.
- **"Active vs passive satellites"** → use the table above.
- **"Different types of earth orbital satellite"** → LEO, MEO, GEO table with altitude, period and uses.
- **"A disadvantage of satellite communication" (Bangla question)** → high propagation delay / high cost / weather effects (any one, with one line of explanation).
- **"How does mobile work? How many satellites to cover Earth?"** → mobile uses towers; three GEO satellites cover the Earth.

*Source (GfG): global-mobile-satellite-system — https://www.geeksforgeeks.org/computer-networks/global-mobile-satellite-system/. VSAT detail, band table, delay calculation and real GPS altitude are standard textbook facts (not from GfG).*

**Previous MCQ questions:**
- **VSAT বলতে বুঝায়?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*
- **A frequency range 1\text{ GHz to }30\text{ GHz} is referred to as ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*

**Previous Written questions:**
- **(b) Difference between active and passive satellites.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 695 (ET: N/A)]*
- **(c) Briefly describe different types of earth orbital satellite.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 695 (ET: N/A)]*
- **Satellite ভিত্তিক যোগাযোগের একটি অসুবিধা লিখুন।** *[DMLC Assistant Teacher (ICT) 2021 compact it 825 (ET: N/A)]*
- **How does mobile work? How many satellites are required to cover the earth?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 1279-1280 (ET: N/A)]*

## Client-Server, Peer-to-Peer & RPC (5, 0)

### Client-server model
A network architecture where **clients send requests** for resources or services and **servers process them and reply**. Analogy: a restaurant – customers (clients) order, the kitchen (server) cooks and serves many customers at once.
- **Client:** a device or program that asks (Chrome, Firefox, Gmail, Outlook). The client program **starts the conversation, sends requests and shows the results**; it does not wait for others to call it.
- **Server:** a system that stores resources, manages data and answers requests (Apache, Nginx, mail server, database server). It **listens continuously** (passive open) and can serve many clients at once.
- Flow: Client → Request → Server → Processing → Response → Client.
- **Centralised management** gives better security and consistency.
- Uses: web browsing, email, online banking, social media, cloud storage, database applications, APIs.

**What happens when you open a web page:** (1) you type a URL; (2) DNS converts the name to an IP address; (3) the browser sends an HTTP/HTTPS request; (4) the server replies with HTML, CSS, JavaScript, images; (5) the browser renders the page.

**Socket steps (GfG C++ example, port 8080):**
- Server: create socket → bind → listen → accept → receive → send.
- Client: create socket → connect → send → receive.

**Tiers**
- **2-tier:** client talks directly to the server (server does processing and storage). Good for small apps; hard to scale.
- **3-tier:** presentation layer (client UI), application layer (business logic), data layer (database). The client never touches the database directly, which is more secure and scalable. Widely used in web and enterprise systems.
- **n-tier:** more layers (cache, load balancer, API gateway).

**Advantages:** central data management, access control and authentication, many users at once, consistent data, easy maintenance (updates on the server). **Limitations:** server is a single point of failure, bottlenecks under heavy load, high infrastructure cost, needs a network, scaling needs load balancing, replication and backup.
**Cluster:** a group of servers acting as one; a client-server cluster uses a **load balancer** to share requests among servers (the usual approach in the cluster question).
**Thin vs fat client:** thin client does little work (browser); fat client does much processing locally.

### Peer-to-peer (P2P)
No central server. **Every node is both client and server** and shares resources directly. Examples: BitTorrent, file sharing, blockchain, and **Skype** (early Skype used a P2P architecture for conversations).
- Advantages: cheaper, more capacity as nodes join, no single point of failure. Disadvantages: hard to secure and manage, prone to denial-of-service and malware spread, less stable as it grows, no central backup.

### Client-server vs peer-to-peer (GfG)

| Point | Client-server | Peer-to-peer |
|---|---|---|
| Roles | Differentiated: specific servers and clients | Not differentiated |
| Focus | Sharing information | Connectivity |
| Data storage | Centralised on server | Distributed on peers |
| Service | Server answers requests | All nodes request and respond |
| Cost | Higher | Lower |
| Stability | More stable | Less stable as it grows |
| Security | Easier to control | Harder |
| Best size | Small and large networks | Small (under about 10 computers) |
| Example | Web, email, bank | BitTorrent, Skype (early) |

### RPC – Remote Procedure Call
A protocol that lets a program **run a function on another computer as if it were local**. It hides the network details.
1. The client calls a **local stub** function (looks like a normal call).
2. The client stub **marshals** (packs) the arguments into bytes.
3. The request goes over the network (TCP/UDP).
4. The server stub **unmarshals** (unpacks) the arguments.
5. The real procedure runs on the server.
6. The result returns through the same steps in reverse.
- RPC gives the client **a stub for each remote procedure** (a separate one for each procedure).
- **Types:** synchronous (client waits), asynchronous, one-way (fire and forget), callback, batch.
- **Advantages:** simple to use, modular, reusable, hides network complexity. **Drawbacks:** error handling and timeouts, latency, marshalling overhead, security needs, harder to debug.
- Related: sockets and Winsock are programming interfaces for network software; modern relatives are REST APIs, gRPC and Java RMI.

![Client-server model diagram showing clients sending requests to a central server and the server returning responses](images/client-server-model.png)

*The defining feature is that **clients never talk to each other directly — every exchange goes through the server**, which holds the shared resource and decides what each client may have. Compare this with **peer-to-peer**, where every node is both client and server, and there is no central point. The weakness of the client-server model is the mirror image of its strength: the server is a **single point of failure** and a bottleneck under load. (Diagram: GeeksforGeeks, "Client-Server Model".)*
Many clients send requests to one server. The server answers each one and may use a database behind the scenes.

![Remote Procedure Call working diagram: the client program calls a local client stub, which marshals the parameters and sends them over the network to the server stub, which unmarshals them and calls the actual server procedure; the result travels back the same way](images/rpc-working.png)

*The point of RPC is that **the client program calls a remote procedure as if it were a local function** — the network is hidden. The hiding is done by the **stubs**. The **client stub** takes the call, packs the parameters into a message (**marshalling**) and sends it; the **server stub** unpacks them (**unmarshalling**), calls the real procedure, and sends the result back the same way. Marshalling matters because the two machines may store numbers differently, so a common representation is needed. RPC is **synchronous** — the caller blocks until the reply arrives — and it is the ancestor of today's **REST and gRPC** APIs. (Diagram: GeeksforGeeks, "Remote Procedure Call (RPC)".)*

### Common exam traps & quick MCQ facts
- Client **initiates** requests; server **waits** and answers.
- Examples of client-server: web browser + web server, email client + mail server, database client + DB server.
- Skype (early) = **peer-to-peer**; BitTorrent = P2P.
- Cluster client-server uses a **load balancer**.
- RPC: a **stub** per remote procedure on the client; **marshalling** = packing arguments.
- 3-tier = presentation, application, data.
- P2P is cheaper but less secure and less stable; client-server is more stable.
- Server = single point of failure (unless clustered).

### How to answer the previous questions
- **"RPC provides a(an) ____ on the client side, a separate one for each remote procedure"** → **stub** (client stub).
- **"Example of a client-server model?"** → web browsing (browser ↔ web server), email, FTP – anything with a central server answering requests.
- **"In client-server, what does the client program do?"** → sends requests to the server, waits for the response and shows the result to the user (it initiates the communication).
- **"Skype architecture during conversation?"** → peer-to-peer.
- **"Approach in client-server model of the cluster?"** → requests are distributed among servers by a load balancer (many servers act as one logical server).

*Source (GfG): client-server-model, difference-between-client-server-and-peer-to-peer-network, what-is-rpc-mechanism-in-distributed-system — https://www.geeksforgeeks.org/client-server-model/. The thin/fat client note, n-tier, RPC sequence diagram and modern RPC relatives are standard knowledge (not from GfG).*

**Previous MCQ questions:**
- **RPC provides a(an) ________ on the client side, a separate one for each remote procedure.** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)]*
- **Which of the following is an example of a client server model?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **In client server system what does the client program?** *[DESCO Assistant Engineer (CSE) 2016 compact it 258 (ET: N/A)]*
- **What type of architecture does Skype use while conversation?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*
- **Which approach is used in the client server model of the cluster?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*

## SNMP & Network Management (4, 0)

### What is SNMP?
**SNMP (Simple Network Management Protocol)** is an Internet-standard, **application-layer** protocol for **managing and monitoring network devices** (routers, switches, servers, printers, firewalls, load balancers) in IP networks. Administrators use it to watch performance, find faults and configure remote devices. It runs over **UDP**: **port 161** (agent receives requests) and **port 162** (manager receives traps).
- Analogy: a hospital monitoring room – the central desk (manager) asks each bed's sensor (agent) for readings and gets an alarm (trap) when something goes wrong.
- Collects information in a **standard** way from devices of any manufacturer.

### Components
- **SNMP Manager (NMS – Network Management Station):** the central system running SNMP client software; it monitors the network and sends commands to agents.
- **SNMP Agent:** software on each managed device. It keeps a database of information about the device and answers the manager.
- **MIB (Management Information Base):** a hierarchical database (tree) of the resources to manage, made of objects/variables, each with an **OID** (object identifier, like `1.3.6.1.2.1`). Eight standard MIB groups: System, Interface, Address Translation, IP, UDP, EGP, ICMP, TCP.
- **SMI (Structure of Management Information):** rules for naming and defining objects.

### Operations (messages)

| Message | Function |
|---|---|
| GetRequest | Read a value from the agent |
| GetNextRequest | Read the next value in a table (when the index is unknown) |
| SetRequest | Change a value on the agent |
| Response | The reply (also confirms a change) |
| Trap | An **unsolicited** alarm the agent sends when a fault happens |
| InformRequest | A trap that is acknowledged (acknowledges trap receipt) |
| GetBulkRequest | (v2c) read many values in one request |

- **Polling:** the manager regularly asks agents for data. **Traps** are agent-initiated, so they save polling.

### Versions and security

| Version | Security | Notes |
|---|---|---|
| SNMPv1 | Community strings (like passwords), UDP only | Simple, weak security (RFC 1155/1157) |
| SNMPv2c | Community strings, UDP (TCP optional) | Better MIB structure, adds Inform and GetBulk |
| SNMPv3 | HMAC with MD5/SHA authentication and DES-56 encryption | Most secure, allows remote configuration |

**SNMPv3 security levels:** `noAuthNoPriv` (community string only, no encryption), `authNoPriv` (HMAC-MD5 authentication, no encryption), `authPriv` (HMAC-MD5/SHA + DES encryption). Defensive tip: use v3 with `authPriv`, change default community strings ("public"/"private") and restrict who can reach the agent.

### Advantages
Easy to implement, agents are widely available, low agent overhead, extensible, effective manager–agent model for LAN-managed objects.
### Disadvantages
Poor scalability, heavy polling traffic, not object-oriented, no standard control definitions, many proprietary (private) MIB extensions, weak security in v1/v2c. **Too much polling can overload the CPU of a managed device** (a classic exam question: the protocol is SNMP).

### What it is used for
Watching bandwidth, finding which user or device uses the most traffic, catching failures early, raising alerts. Related tools: **NetFlow / sFlow** (traffic statistics per flow), **Syslog** (event logs), **RMON** (remote monitoring).
- **Monitoring who uses excessive bandwidth on P2P services:** use **traffic/flow monitoring (NetFlow/protocol analyser/SNMP-based bandwidth monitoring)** rather than simply checking logs.

### FCAPS – five areas of network management (ISO)
1. **Fault management:** log, detect and respond to faults (link, host or router failure). SNMP traps help.
2. **Configuration management:** track devices and their hardware/software settings.
3. **Accounting management:** specify, log and control user/device access to resources (quotas, usage charging).
4. **Performance management:** measure, report and control utilisation and throughput of routers and links. SNMP is central.
5. **Security management:** control access to network resources by policy (key distribution, firewalls).

### Extra points
- **Managed switch:** a switch that can be configured and monitored (SNMP, VLANs, port settings). An **unmanaged switch** just works with no control.
- **SNMP vs SMTP:** SNMP = network management; SMTP = sending email.
- **SNMP vs ICMP/ping:** ping tests reachability only; SNMP reads detailed device data.

![SNMP architecture diagram: on the left an agent device such as a router or switch contains SNMP Agent Software and a MIB Database; on the right the SNMP Manager contains the NMS and SNMP Manager Software; between them an Internet or intranet cloud carries SNMP Commands from manager to agent and SNMP Responses back](images/snmp-architecture.jpg)

*Three parts and two directions. The **manager (NMS)** asks, the **agent** inside each router or switch answers, and the **MIB** is the structured database of everything the agent can report. Commands flow left-to-right as **GET / GETNEXT / SET**, responses flow back, and the one exception is the **TRAP**, which the agent sends on its own when something goes wrong without being asked. SNMP uses **UDP ports 161 (agent) and 162 (traps)**. (Diagram: GeeksforGeeks, "Simple Network Management Protocol (SNMP)".)*
The manager asks and the agent answers from its MIB. The agent can also send a trap by itself when something goes wrong.

### Common exam traps & quick MCQ facts
- SNMP = **Simple Network Management Protocol**; application layer; **UDP 161/162**.
- Standard protocol for network management = **SNMP**.
- Manager = NMS; agent = on the device; database = **MIB**.
- **Trap** = agent-initiated alert; **Get/Set** = manager-initiated.
- SNMPv3 = authentication + encryption; v1/v2c = community strings only.
- Excessive polling → CPU overload on the managed device.
- FCAPS = Fault, Configuration, Accounting, Performance, Security.
- 8 MIB groups listed above.

### How to answer the previous questions
- **"Standard protocol for network management features?"** (repeated) → **SNMP**.
- **"Monitor employees using excessive bandwidth on P2P services — best technique?"** → network traffic/bandwidth monitoring (flow analysis such as NetFlow, SNMP-based monitoring, protocol analyser) that shows usage per user/IP.
- **"Which protocol can cause overload on the CPU of a managed device?"** → SNMP (heavy polling).

*Source (GfG): simple-network-management-protocol-snmp, areas-of-network-management — https://www.geeksforgeeks.org/computer-networks/simple-network-management-protocol-snmp/. OID example, GetBulk, RMON and the defensive tips are standard knowledge (not from GfG).*

**Previous MCQ questions:**
- **Which of the standard protocol for network management features?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)]*
- **Which of the standard protocol for network management features?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **An administrator would like to monitor the network to evaluate which employees are using an excessive amount of bandwidth on peer to peer sharing services. Which of the following monitoring techniques would be best?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*
- **Which protocol can cause overload on a CPU of a managed device?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 233 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*

## IoT & mmWave (0, 3)

### What is IoT?
The **Internet of Things (IoT)** is "a network of physical objects embedded with sensors, software and communication technology" that **connect to the Internet and exchange data automatically** without human help. It extends Internet connectivity from computers and phones to everyday devices, machines and systems.
- **Real-life picture:** a smart AC measures room temperature (sensor), sends it to the cloud, the cloud rule says "too hot", and the AC compressor starts (actuator). You never touched it.
- **Why it exists:** cheap sensors, cheap chips and wide wireless coverage make it easy to collect real-world data and act on it automatically.
- Core ideas: real-time data collection, monitoring, automated response, better efficiency, accuracy and convenience.

### Basic components of an IoT system (answer to "What are the basic components of IoT?")
1. **IoT devices ("things")**: physical objects that sense or act (appliances, machines, vehicles, wearables).
2. **Sensors and actuators:** sensors collect data (temperature, humidity, motion, sound, pressure, gas, infrared, ultrasonic distance, light, images, gyroscope); **actuators receive control signals and convert them into physical action** (switch on/off, run motors, open valves).
3. **Embedded processing units:** microcontrollers or microprocessors that run the device logic.
4. **Connectivity modules:** Wi-Fi, Bluetooth, Zigbee, LoRaWAN, cellular, LPWAN.
5. **IoT gateways:** collect data from many devices, **translate protocols** and send it securely to cloud or edge.
6. **Cloud or edge platforms:** store and analyse the big data. Edge computing processes data near the source to reduce delay.
7. **User interface and applications:** dashboards, mobile apps and web pages for monitoring, control and alerts.

### Common sensors and what they do

| Sensor | Function |
|---|---|
| Temperature | Measures heat changes |
| Image | Captures pictures for cameras / computer vision |
| Gyro | Detects angular velocity and orientation |
| Obstacle | Detects obstacles to prevent collision |
| RF | Detects and tracks by radio frequency |
| IR (infrared) | Detects heat signature and motion |
| Gas (MQ-02 / MQ-05) | Senses carbon monoxide, methane, smoke |
| LDR | Measures light intensity |
| Ultrasonic | Measures distance by reflected sound waves |

### How an IoT device works (step by step)
1. **Data collection and transmission:** sensors read the environment and send data to a gateway or processor.
2. **Processing and trigger generation:** the data is analysed; a **trigger** is made when a pre-set condition is true (e.g. temperature > 30 C).
3. **Actuation:** the actuator performs the action (fan ON).
4. **Information reception:** the device also receives information and settings from the network.
5. **Device-to-network communication:** using MQTT, CoAP, Zigbee, HTTP, FTP and similar protocols.
The system can also learn from outside information and improve over time.

### IoT architecture (four layers)
- **Perception / sensing layer:** sensors, actuators, microcontrollers, RFID and NFC tags. Collects raw data and identifies objects.
- **Network / transport layer:** carries data securely to gateways, edge nodes or cloud; routing and addressing. Technologies: Wi-Fi, Bluetooth, Zigbee, LoRaWAN, Ethernet, satellite, routers and switches.
- **Processing / middleware layer:** cleans, filters, analyses and stores data; manages devices, scalability, authentication. Uses IoT cloud platforms, data lakes, stream processing, machine learning. Output: alerts and automation rules.
- **Application layer:** dashboards and web/mobile apps; domain-specific solutions (smart home, health).
Some books use a 3-layer model (perception, network, application) or 5 layers; GfG uses 4.

### Enabling technologies
- **RFID and NFC:** automatic identification and short-range data exchange.
- **Embedded systems:** dedicated computing units that control sensors and actuators.
- **Wireless Sensor Networks (WSN):** many wireless sensor nodes for environment and industry monitoring.
- **Cloud computing and big data:** scalable storage and analysis.
- **Edge and fog computing:** process near the source, less latency and bandwidth.

### IoT communication protocols

| Layer | Protocol | Note |
|---|---|---|
| Application | **MQTT** | Lightweight publish/subscribe; remote, low-power devices |
| Application | **CoAP** | Simple web-like protocol for constrained devices; uses **UDP** |
| Application | **HTTP** | Connects devices to web servers and cloud |
| Transport | **TCP** | Reliable, ordered delivery |
| Transport | **UDP** | Fast, connectionless; real-time data |
| Network | **IPv6** | Large address space for billions of devices |
| Network | **6LoWPAN** | IPv6 over low-power wireless networks |

### Applications
- **Smart home:** remote control of lights, heating, appliances, security.
- **Smart city:** traffic, waste, street lighting, environment monitoring.
- **Healthcare / wearables:** remote vital-sign monitoring, personal care.
- **Industrial IoT (IIoT):** factory optimisation, predictive maintenance, machine-to-machine talk.
- **Agriculture:** soil, crop and irrigation monitoring.
- **Transport / logistics:** vehicle tracking, fleet and cargo monitoring.

### Advantages and disadvantages

| Advantages | Disadvantages |
|---|---|
| Automation and efficiency | Large **attack surface**; weak security, botnets |
| Real-time monitoring | **Privacy** risk (always-on sensors) |
| Resource optimisation (energy, water) | Depends on Internet / cloud availability |
| Data-driven decisions | **Interoperability** problems between vendors |
| Cost reduction, less downtime | Hard to manage updates, patches, batteries |

### mmWave (millimetre wave) and IoT
mmWave is radio spectrum of about **30-300 GHz** (wavelength 1-10 mm). 5G uses parts of it (roughly 24-100 GHz, "as of 2024" - verify exact bands).
- **Why "millimetre":** wavelength = c / f. At 30 GHz, 3x10^8 / 30x10^9 = 0.01 m = 10 mm; at 300 GHz it is 1 mm.
- **Pros:** huge bandwidth, speeds above 1 Gbps (tests up to about 20 Gbit/s in 5G high band), latency as low as about 1 ms, tiny antennas (hundreds of elements fit on a small base station).
- **Cons:** short range, **cannot pass obstacles** (walls, rain, leaves), so many **small cells** are placed close together; high hardware cost and power use.
- **5G pillars (GfG):** mmWave, small cells, **massive MIMO** (about 100 antennas instead of about 12 on a 4G tower), **beamforming** (aims the signal and switches to a stronger tower when blocked), full duplex.
- **5G bands (GfG):** low band (best coverage, up to about 100 Mbps), mid band (faster, less coverage, good for factories), high band = mmWave (fastest, very limited coverage).
- **Uses for IoT:** fast data for dense sensors in factories and cities; precise **radar sensing** (motion, gesture, distance, vital signs) using mmWave radar; wireless backhaul for small cells; narrow beams give little interference.
- **Challenges:** line-of-sight need, hardware cost, securing huge numbers of devices.

![Four stage IoT architecture stacked from bottom to top: Sensing Layer (physical object, sensor and actuator) for data gathering, Network Layer (Internet gateway and network technology) for data transmission, Data Processing Layer (processing unit, data analytics and decision unit) to process information, and Application Layer (smart applications and management); an arrow on the left shows data flowing in both directions](images/iot-architecture.webp)

*Read it bottom to top and the labels on the right tell you each layer's one job: **gather, transmit, process, present**. The **Sensing Layer** is the physical sensors and actuators; the **Network Layer** is the gateway and the connectivity (Wi-Fi, Zigbee, LoRaWAN, 5G); the **Data Processing Layer** is where analytics and decisions happen, at the edge or in the cloud; the **Application Layer** is the app the user actually touches. Note the arrow runs **both ways** — sensors send data up, and commands travel back down to actuators. Some books collapse this into a **3-layer model** (perception, network, application) by folding processing into the network layer. (Diagram: GeeksforGeeks, "Architecture of Internet of Things (IoT)".)*
A sensor sends data through a gateway to the cloud. The user sees it and can send a command back to a device.

### Common exam traps & quick MCQ facts
- IoT = physical objects + sensors + software + connectivity.
- **Sensor** senses; **actuator** acts. Do not mix them up.
- **Gateway** translates protocols between devices and the cloud.
- MQTT = publish/subscribe; CoAP = UDP-based, web-like; 6LoWPAN = IPv6 for low-power devices.
- IoT architecture in GfG = 4 layers: perception, network, processing, application.
- mmWave range = 30-300 GHz; short range, high speed, low latency.
- mmWave is blocked by walls and rain, so 5G needs **small cells**.
- Edge computing = processing near the device to reduce latency.
- Main IoT risks: security, privacy, interoperability.
- RFID and NFC = identification technologies of the perception layer.

### How to answer the previous questions
- **"What is IoT? Briefly explain."** -> one-line definition, 3-4 components, one example (smart AC), then list applications.
- **"How can you define IoT? What are the basic components?"** -> definition plus the 7-point component list above.
- **"What is the use of mmWave in IoT?"** -> define mmWave (30-300 GHz); uses: high-speed links for dense sensors, radar sensing, small-cell backhaul, low latency; add short-range drawback and beamforming/small cells as the fix.
- If asked for architecture, draw the 4-layer flowchart and give two lines per layer.

*Source (GfG): introduction-to-internet-of-things-iot-set-1, architecture-of-internet-of-things-iot, 5g-technology-and-its-significance — https://www.geeksforgeeks.org/computer-networks/introduction-to-internet-of-things-iot-set-1/ , https://geeksforgeeks.org/5g-technology-and-its-significance . The wavelength calculation is standard physics (not from GfG).*

**Previous Written questions:**
- **What is the use of mmWave in IoT?** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1454 (ET: BUET)]*
- **What is IoT? Brefly explain.** *[Mongla Port Authority Assistant Programmer 2023 compact it 571 (ET: N/A)]*
- **How can you define IoT? What are the basic components of IoT?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 680 (ET: N/A)]*

## Spread Spectrum & CDMA (0, 3)

### Spread spectrum
**Spread spectrum** is a wireless technique that **spreads the transmitted signal over a much wider bandwidth than the original signal needs**. It was first developed for the military.
- **Analogy:** instead of whispering one clear message on one channel (easy to hear or jam), you scatter the message across a huge band so it looks like noise to outsiders.
- **How:** a **spread code** (pseudo-noise / pseudo-random code) enlarges the bandwidth. The **receiver must use the same code** to "despread" the signal back to the original.
- **Principles:** the bandwidth given to each station must be much larger than needed; spreading happens **after** the source makes its signal.
- **Conditions:** bandwidth of the spread signal >> bandwidth of the baseband signal; a pseudo-noise code does the spreading and is repeated exactly at the receiver.

**Why use it (characteristics):**
- Resistance to **interference and jamming**.
- **Security / privacy** - hard to intercept.
- Immunity to **multipath** distortion.
- Higher channel capacity and **multiple access** (many users share a band).

### Two main techniques: FHSS and DSSS

#### FHSS - Frequency Hopping Spread Spectrum
The transmitter **rapidly switches its carrier frequency** among many channels. A **pseudo-random code**, known to both ends, decides the frequency of each hop (the pattern is the **hopset**). A frequency synthesiser makes each carrier.
- **Pros:** synchronisation is not affected by distance, higher processing gain than DSSS, less affected by multipath fading, resists narrow-band interference.
- **Cons:** needs very wide bandwidth (GHz range), complex and expensive digital frequency synthesisers.
- Speed about **up to 3 Mbps**; modulation multilevel FSK.
- **Uses:** **Bluetooth**, military links, walkie-talkies, WLANs, remote controls.

#### DSSS - Direct Sequence Spread Spectrum
Each data bit is **replaced by `n` bits called chips** using a spreading code. The **chip rate** = n x data bit rate. Wireless LANs use **n = 11**, so 11 times the original bandwidth.
- The data is multiplied (XOR) with the code to make the wide signal; the receiver multiplies again with the same code to recover the data.
- **Pros:** best against jamming, better noise performance than FHSS, low interference to others.
- **Cons:** lower processing gain than FHSS, smaller channel bandwidth than FHSS, synchronisation depends on transmitter-receiver distance, more affected by multipath fading.
- Speed about **up to 11 Mbps**; modulation BPSK.
- **Uses:** **GPS**, **CDMA cellular**, satellite links, wireless sensor networks, 802.11b.
- **Processing gain** = spread bandwidth / original bandwidth (not from GfG as a formula).

#### Tiny DSSS example (XOR)
Data bit = 1, chip code (n = 4) = `1011`. Spread = data XOR code per chip: `1 XOR 1,0,1,1` -> `0100`. The receiver XORs again with `1011` -> `1111`, which means bit 1. (Illustrative example, not from GfG.)

### FHSS vs DSSS (GfG)

| Point | FHSS | DSSS |
|---|---|---|
| Idea | Carrier hops in a fixed pattern (hopset) | Signal spread by a chip code |
| Band | Narrow carrier that switches channels | One wide band |
| Interference resistance | Higher (hopping makes interception hard) | Lower (wide band) |
| Multipath fading | Less affected | More affected |
| Synchronisation | Not affected by distance | Affected by distance |
| Speed | Up to 3 Mbps | Up to 11 Mbps |
| Modulation | Multilevel FSK | BPSK |
| Processing gain | Higher | Lower |
| Bandwidth need | Very wide (GHz) | Chip rate x data rate |
| Used in | Bluetooth, military, WLAN | GPS, CDMA, satellite |

### Multiple access: FDMA, TDMA, CDMA
- **FDMA (Frequency Division Multiple Access):** the band is split into frequency bands, one per station. Small unused **guard bands** separate them. Simple, low receiver processing, users transmit continuously without sync. Wastes spectrum when users are idle; adjacent-channel interference.
- **TDMA:** each user gets a **time slot** on the same frequency; needs time synchronisation.
- **CDMA (Code Division Multiple Access):** **all stations transmit at the same time over the entire frequency band**. Each user has a **unique code sequence**. The receiver uses the matching code to pick its own signal.
- **Analogy (GfG):** FDMA = each person gets their own radio station; CDMA = everyone on the same station but in different languages.

| Feature | FDMA | CDMA |
|---|---|---|
| Bandwidth sharing | Divided among stations | Shared by all stations |
| Codeword | Not required | Necessary |
| Guard | Guard bands only | Guard bands and guard time |
| Variable rate | Difficult | Easy |
| Near-far problem | Absent | Present |
| Capacity | Low | Large |
| Flexibility | Less | More |
| Cost | Generally costly | Installation costly; low operating cost |

CDMA advantages: higher capacity, better security (spread spectrum), **soft handoff** between cells.

### How CDMA separates users (worked example, not from GfG)
Use orthogonal chip codes: A = `[+1 +1 +1 +1]`, B = `[+1 -1 +1 -1]`.
1. A sends bit 1 (+1) and B sends bit 0 (-1) at the same time.
2. Signals add on the air: A = [1 1 1 1], B = [-1 1 -1 1]; sum = **[0 2 0 2]**.
3. Receiver A takes the inner product with A's code: 0+2+0+2 = 4; 4/4 = +1 -> bit **1**.
4. Receiver B: 0 - 2 + 0 - 2 = -4; -4/4 = -1 -> bit **0**.
Because codes are orthogonal (inner product 0), the other user's signal cancels out.

### Limitations of CDMA (exam favourite)
- **Near-far problem:** a nearby user's strong signal drowns a far user's, so careful **power control** is needed.
- **Complex** hardware and infrastructure, higher installation cost.
- Needs **precise synchronisation**, hard in mobile environments.
- **Soft capacity:** more users means poorer quality for everyone.
- Needs wide bandwidth.

![Direct Sequence Spread Spectrum block diagram: an Original Signal of bandwidth B enters a Spreading block that is driven from below by a Chip generator, and emerges as a Spreaded Signal of much wider bandwidth Bss](images/dsss-block.png)

*Compare the two red bandwidth arrows and the whole idea is visible: a **narrow signal of bandwidth B goes in and a much wider signal Bss comes out**. The spreading is done by multiplying each data bit by a fast **pseudo-random chip code** from the chip generator, so one bit becomes **n chips** and the **chip rate is n times the bit rate** (Wi-Fi 802.11b used n = 11). Spreading the same power over a wide band pushes the signal down near the noise floor, which makes it **hard to intercept and hard to jam**. The receiver multiplies by the **same code** to despread it; anyone without the code sees only noise. Because different users can be given **different orthogonal codes on the same frequency at the same time**, DSSS is the basis of **CDMA**. The alternative scheme, **FHSS**, instead hops the carrier rapidly between frequencies following a pseudo-random pattern. (Diagram: GeeksforGeeks, "What is Spread Spectrum?".)*
The code spreads the signal wide. Only a receiver with the same code can squeeze it back into the original data.

### Common exam traps & quick MCQ facts
- Spread spectrum: signal bandwidth >> needed bandwidth.
- FHSS = hopping carrier (Bluetooth); DSSS = chip code (GPS, CDMA, 802.11b).
- FHSS up to ~3 Mbps; DSSS up to ~11 Mbps.
- DSSS chip rate = n x bit rate; WLAN n = 11.
- FHSS has higher processing gain; DSSS has better noise performance.
- CDMA uses codes, FDMA uses frequency slices, TDMA uses time slices.
- CDMA's main problem = **near-far problem**.
- CDMA needs no guard bands between users in frequency but needs power control and code sync.
- Receiver must use the **same code** to despread.
- Spread spectrum came from the military.

### How to answer the previous questions
- **"What are the limitations of CDMA?"** -> near-far problem, complex hardware, precise synchronisation, soft capacity, wide bandwidth.
- **"Differences between FHSS and DSSS"** -> comparison table: hopping vs chips, speed 3 vs 11 Mbps, FSK vs BPSK, processing gain, multipath, uses.
- **"What is CDMA? Briefly explain."** -> all users transmit together over the full band with unique codes; receiver picks its signal with the matching code; add the FDMA analogy, advantages (capacity, security, soft handoff) and one limitation.

*Source (GfG): what-is-spread-spectrum, fhss-vs-dsss, difference-between-fdma-and-cdma — https://www.geeksforgeeks.org/computer-networks/what-is-spread-spectrum/ , https://www.geeksforgeeks.org/computer-networks/difference-between-fdma-and-cdma/ . The XOR and orthogonal-code worked examples are illustrative (not from GfG).*

**Previous Written questions:**
- **What are the limitaions of CDMA?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **Mention the basic differences between frequency-hopped spread spectrum (FHSS) and direct sequence spread spectrum (DSSS) techniques.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 675 (ET: N/A)]*
- **What is CDMA? Briefly explain.** *[BREB Assistant Junior Engineer (IT) 2019 compact it 1122 (ET: BREB)]*

## Line Coding & Digital Encoding (1, 2)

### What is line coding?
**Line coding = converting digital data (bits) into a digital signal (voltage levels)** so it can travel on a wire and the receiver can get the original bits back. It is also called **digital-to-digital conversion** and is a **baseband** technique. Example: a computer sending data to a printer. It prevents pulse overlap and signal distortion.

**Goals of a good line code:**
- No **DC component** (average voltage should be zero; some media cannot carry DC).
- **Self-synchronisation:** the receiver can recover the clock from the signal itself.
- **Low bandwidth** use.
- Some **error detection** ability and **noise** resistance.
Poor codes suffer from **DC component** and **loss of synchronisation** when many identical bits come in a row (the receiver cannot tell where one bit ends).

### Three categories

```
Line coding
 |- Unipolar  : Unipolar NRZ
 |- Polar     : NRZ-L, NRZ-I, RZ, Manchester, Differential Manchester
 |- Bipolar   : AMI, Pseudoternary
```

**1. Unipolar** - one voltage polarity. Bit 1 = positive voltage, bit 0 = zero (idle). Also called **on-off signalling** or unipolar NRZ.
- Problems: **DC component** (average is not zero) and **synchronisation** loss in long constant runs.

**2. Polar** - two voltage levels (positive and negative); much less DC problem.
- **NRZ-L (Non-Return to Zero, Level):** the **level** gives the bit (e.g. high = 1, low = 0). Voltage changes only when a different bit comes.
- **NRZ-I (Non-Return to Zero, Inverted):** a **transition at the start of the bit = 1**; no transition = 0. Gives some synchronisation on every 1.
- **RZ (Return to Zero):** three levels (positive, negative, zero). The signal **returns to zero in the middle** of every bit. Problem: two signal changes per bit, so **more bandwidth**.
- **Manchester:** a **mid-bit transition in every bit**. **Low-to-high = 1, high-to-low = 0** (IEEE 802.3 convention; Thomas convention is the opposite). Self-clocking. Used in **IEEE 802.3 Ethernet (10 Mbps)**, RFID, NFC, IR protocols. Needs **twice the bandwidth** of NRZ.
- **Differential Manchester:** always a mid-bit transition (used for clock); the bit is decided by the **start of the bit: a transition = 0, no transition = 1**. Also called biphase mark code. Used in **IEEE 802.5 Token Ring**. Robust against polarity reversal, but more complex.

**3. Bipolar** - three levels (+, -, 0).
- **AMI (Alternate Mark Inversion):** 0 = zero volts; **1s alternate between + and -**, so DC never builds up. **Pseudoternary** is the reverse (1 = zero, 0 alternates).

### Comparison table (GfG)

| Technique | Levels | Advantages | Disadvantages |
|---|---|---|---|
| Unipolar | 2 (0, +) | Easy to implement | DC component, sync loss |
| Polar NRZ | 2 (+, -) | Less DC, some sync | Long runs of 0s or 1s lose sync |
| RZ | 3 | Sync | More bandwidth |
| Manchester | 2 | Self-clocking, sync | Needs 2x bandwidth |
| Differential Manchester | 2 | Self-clocking, polarity-proof | Complex encode/decode |
| Bipolar AMI | 3 | No DC, some sync | Complex; long 0 runs lose sync |

### Manchester vs Differential Manchester (GfG)

| Point | Manchester | Differential Manchester |
|---|---|---|
| Bit rule | Low to high = 1; high to low = 0 | No transition at start = 1; transition at start = 0 |
| Synchronisation | Better | Less effective |
| Signal rate | One transition per bit (maybe one more at the end) | At least one, possibly two per bit |
| Bandwidth | Needs more than NRZ | 2x NRZ; more |
| Standard | IEEE 802.3 (Ethernet) | IEEE 802.5 (Token Ring) |
| Implementation | Simpler | More complex |

### Worked example 1: bit string `01001110`
Convention: NRZ-L 1 = high (H), 0 = low (L). Manchester IEEE: 1 = L then H, 0 = H then L. Unipolar RZ: 1 = high for first half then zero, 0 = zero all bit.

| Bit | 0 | 1 | 0 | 0 | 1 | 1 | 1 | 0 |
|---|---|---|---|---|---|---|---|---|
| NRZ-L | L | H | L | L | H | H | H | L |
| Manchester (halves) | HL | LH | HL | HL | LH | LH | LH | HL |
| Unipolar RZ (halves) | 00 | H0 | 00 | 00 | H0 | H0 | H0 | 00 |
| NRZ-I (start low) | L | H | H | H | L | H | L | L |
| AMI | 0 | + | 0 | 0 | - | + | - | 0 |

Rule check: NRZ-I flips on every 1 (bit 2, 5, 6, 7). AMI 1s alternate +, -, +, -.

### Worked example 2: bit string `11011000100`
- **NRZ-L:** H H L H H L L L H L L.
- **Manchester (IEEE):** LH LH HL LH LH HL HL HL LH HL HL.
- **Unipolar RZ:** H0 H0 00 H0 H0 00 00 00 H0 00 00.
Draw each as a step waveform: for Manchester every bit cell has a change in the middle.

### Worked example 3: Differential Manchester of `01001110`
Assume the line was low before the first bit. Always a mid-bit change; start-of-bit change for 0, none for 1.
Result: HL LH LH LH HL LH HL HL (steps: bit 0 changes at start so goes up then down mid-bit, bit 1 has no start change, and so on).

### Trade-offs
- NRZ is simple but a long run of the same bit loses sync.
- Manchester syncs easily but uses **twice** the bandwidth (baud rate = 2 x bit rate).
- AMI avoids DC but a long run of zeros can lose sync; fixed by scrambling (**B8ZS, HDB3** - not from GfG).
- **Block coding** (4B/5B, 8B/10B) adds extra bits so enough transitions exist (not from GfG).

### Line coding vs modulation
Line coding: digital data -> **digital signal** (baseband). Modulation (ASK, FSK, PSK): data -> **analog** carrier wave. Both are "digital data" conversions, differing in the output signal.

![Line coding diagram showing a sequence of binary bits being converted into a digital voltage signal waveform on the transmission line](images/line-coding.png)

***Line coding converts a string of bits into the actual voltage pattern** that travels on the wire — digital data in, digital signal out. A good scheme has to do three jobs at once: keep the **DC component** near zero, provide enough transitions for the receiver to **recover the clock** and stay synchronised, and use bandwidth efficiently. That is why the common schemes differ: **NRZ-L** is simplest but loses synchronisation on a long run of identical bits; **NRZ-I** inverts on a 1; **Manchester** guarantees a transition in the middle of every bit (self-clocking, but needs double the bandwidth); **Differential Manchester** does the same using transitions at the start; and **AMI** alternates the polarity of 1s to cancel the DC component. (Diagram: GeeksforGeeks, "Line Coding".)*
The encoder maps bits to voltage levels. The decoder at the other end maps the voltages back to bits.

### Common exam traps & quick MCQ facts
- Line coding = **digital data to digital signal**.
- Manchester: low-to-high = 1 (IEEE 802.3); Ethernet uses Manchester.
- Differential Manchester: **transition = 0**, no transition = 1; Token Ring (802.5).
- NRZ-I: transition = 1. NRZ-L: level decides.
- RZ returns to zero in mid-bit; uses 3 levels.
- Bipolar AMI: alternate 1s +/-; 0 = zero volt.
- Unipolar suffers DC component.
- Manchester bandwidth is 2x NRZ.
- Both Manchester types are **self-synchronising**.
- To identify a coding from a waveform: mid-bit transition in every bit = Manchester family; three levels with zero = RZ or bipolar.

### How to answer the previous questions
- **"What is line coding? Different techniques?"** -> definition, goals, three categories with sub-types (the tree above), comparison table.
- **"Show the signal for 01001110 using NRZ-L, Manchester, Unipolar RZ" (and 11011000100)** -> use the worked tables; draw step waveforms with a clock grid, state the convention you use.
- **MCQ "name of this line coding technique (waveform given)"** -> look for: constant level per bit = NRZ-L; transition only on 1 = NRZ-I; mid-bit transition every bit = Manchester; three levels alternating = AMI.

*Source (GfG): digital-to-digital-conversion-in-computer-network, difference-between-manchester-and-differential-manchester-encoding — https://www.geeksforgeeks.org/computer-networks/digital-to-digital-conversion-in-computer-network/ , https://www.geeksforgeeks.org/computer-networks/difference-between-manchester-and-differential-manchester-encoding/ . The worked waveforms, B8ZS/HDB3 and block coding notes are standard knowledge (not from GfG).*

**Previous MCQ questions:**
- **A line coding scheme of digital to digital conversion in given below. What is the name of this line coding technique?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 151 (ET: DU)]*

**Previous Written questions:**
- **Assume we want to transmit the following binary string: 01001110. Show the resulting signal on the one using the following line coding techniques: (i) NRZ-L (ii) Manchester NRZ (iii) Unipolar RZ (binary string: 11011000100)** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 638 (ET: N/A)]*
- **What is Line coding? What is the different line coding techniques?** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 869-870 (ET: N/A)]*

## VLAN (1, 2)

### What is a VLAN?
A **VLAN (Virtual LAN)** is "a logical grouping of devices within a network that allows them to communicate as if they are on the same local network, even if they are physically connected to different switches". It splits one physical switch (or network) into several **separate logical networks**. It is defined by **IEEE 802.1Q** and works at **Layer 2**. Devices in different VLANs cannot talk directly even when plugged into the same switch. Grouping is done in software, without changing cables.
- **Analogy:** one office building (physical switch) with locked floors (VLANs). People on the HR floor cannot walk into Finance without going through reception (the router).
- A **VLAN = one broadcast domain**. A broadcast sent in VLAN 10 never reaches VLAN 20.

### Why use VLANs? (GfG benefits)
- **Security:** isolate departments (HR, Finance, IT), sensitive traffic stays separate.
- **Performance:** less broadcast and multicast traffic because each VLAN is its own broadcast domain.
- **Management:** move a user by changing a setting, not cables; logical grouping.
- **Flexibility:** users of one VLAN can sit in different rooms or buildings.
- **Cost:** one switch serves many groups, fewer routers and switches.
- **Scalability:** a big network becomes smaller segments.

### Types of VLAN
- **Default VLAN:** all ports start in it (**VLAN 1** on most switches). Cannot be renamed or deleted.
- **Data VLAN:** carries only user-generated traffic.
- **Voice VLAN:** high priority for VoIP, for good call quality and low latency.
- **Management VLAN:** for switch administration (SSH, SNMP, logging).
- **Native VLAN:** used on **802.1Q trunk** ports; untagged frames arriving on the trunk belong to it.
- **Port-based (static) VLAN:** the admin assigns each **port** to a VLAN by hand.
- **Dynamic VLAN:** the VLAN is chosen automatically from the device's **MAC address**, user login or policy (VMPS / RADIUS).
- **Tagged VLAN:** many VLANs share one port by tagging frames with a VLAN ID.
- **Protocol-based VLAN:** the VLAN is chosen from Layer-3 protocol type (rare).

### Static vs dynamic VLAN (written-question favourite)

| Point | Static (port-based) VLAN | Dynamic VLAN |
|---|---|---|
| Membership based on | **Switch port** | **MAC address**, user ID / authentication, protocol |
| Configuration | Manual by admin on each port | Automatic by policy server (VMPS / RADIUS) |
| User moves to another port | Admin must reassign the port | VLAN follows the user automatically |
| Flexibility | Low | High |
| Admin work | More for big, changing networks | Less once set up |
| Standard support | Well supported | Vendor-specific, weaker standard |
| Persistence | Part of switch configuration (stays after reboot) | Assigned when the device connects |
| Cost / complexity | Simple, cheap | Needs extra server and database |

### VLAN ID ranges (Cisco, GfG)

| Range | Purpose |
|---|---|
| 0, 4095 | Reserved for 802.1Q; cannot be configured |
| 1 | Default VLAN (carries STP, CDP, VTP traffic) |
| 2-1001 | Normal range; fully configurable |
| 1002-1005 | Legacy FDDI / Token Ring; cannot be removed |
| 1006-4094 | Extended range for large networks |

### Ports, links and trunking
- **Access link / port:** belongs to **one** VLAN; connects untagged end devices such as PCs.
- **Trunk link / port:** carries traffic of **many** VLANs between switches using **IEEE 802.1Q tagging**.
- **Hybrid link:** carries both tagged and untagged frames (vendor-specific).
- **802.1Q tag:** a **4-byte** field inserted in the Ethernet frame (the FCS is recomputed); 12-bit VLAN ID gives 4096 values, usable IDs **1-4094**. Cisco's older tagging was **ISL**.
- **VTP** (VLAN Trunking Protocol, Cisco) shares the VLAN list between switches.

### Basic configuration (Cisco style, GfG)
```
Switch(config)# vlan 2
Switch(config-vlan)# name Accounts
Switch(config)# interface fa0/0
Switch(config-if)# switchport mode access
Switch(config-if)# switchport access vlan 2
```
- Lines 1-2: create VLAN 2 and name it. Lines 3-5: put port fa0/0 into VLAN 2 as an access port.

### Inter-VLAN routing
Different VLANs cannot reach each other without Layer-3 help: a **router ("router-on-a-stick")** with one trunk link and sub-interfaces, or a **Layer-3 switch**. Same VLAN = direct switching; different VLAN = routing.

### VLAN vs subnet (subnetting vs VLAN)

| Point | VLAN | Subnet |
|---|---|---|
| Layer | 2 (Data Link) | 3 (Network) |
| Works with | MAC addresses / switch ports | IP addresses |
| Configured | On the switch, by port | By IP address and mask |
| Broadcast domain | Each VLAN has its own | Subnetting also shrinks the domain |
| Location | Can span physical areas | Set by IP assignment |
| Hardware | Managed switch | Router or L3 device |
| Between them | Needs router / L3 switch | Needs a router |
Usually **one VLAN maps to one subnet** (VLAN 10 <-> `192.168.10.0/24`). In practice both are used together.

**Scenario answer (isolate departments for security and less broadcast):** best choice = **VLANs plus one subnet per VLAN**. VLANs give Layer-2 isolation and flexible membership (move a user without rewiring); subnetting alone needs separate physical wiring or router ports and cannot group scattered users. Use ACLs on the router / L3 switch to control inter-VLAN traffic.

### Real-time applications
VoIP with QoS (voice VLAN), video conferencing, cloud / data-centre tenant isolation, IoT segmentation, gaming traffic priority, secure remote access.

### Disadvantages
- Planning and configuration are more complex.
- 4094-ID limit in very large networks.
- **VLAN hopping** attacks if misconfigured (defence: disable unused ports, do not use VLAN 1 as native, set ports to access mode).
- Legacy devices may not understand tags.
- Troubleshooting is harder because traffic is isolated.

### To create VLANs you need
A **managed switch** (an unmanaged switch cannot do VLANs). Hubs and simple switches cannot.

![VLAN configuration diagram: a Router connects down to a Layer 2 Switch over a trunk link labelled IEEE 802.1Q, and the switch's ports Fa0/0, Fa0/1 and Fa0/2 connect to hosts, two of which are in VLAN 2 on 192.168.1.x and one in VLAN 3 on 192.168.2.x](images/vlan-configuration.webp)

*Three things to take from this picture. First, **ports on one physical switch are assigned to different VLANs**, so VLAN membership is logical, not physical. Second, the link up to the router is a **trunk carrying IEEE 802.1Q tags**, which is how several VLANs share one cable. Third, notice the two VLAN 2 hosts share a subnet while VLAN 3 has its own — **each VLAN is a separate broadcast domain, so traffic between VLANs must go up to the router** (inter-VLAN routing, or "router on a stick"). (Diagram: GeeksforGeeks, "Virtual LAN (VLAN)".)*
One switch, three separate logical networks. Only the router can pass traffic between them.

### Common exam traps & quick MCQ facts
- VLAN = logical segmentation at **Layer 2**; standard **IEEE 802.1Q**.
- Each VLAN = a separate **broadcast domain**.
- 802.1Q tag = **4 bytes**; usable VLAN IDs 1-4094.
- Default VLAN = **VLAN 1**; cannot be deleted.
- Access port = one VLAN; trunk port = many VLANs.
- Component needed to create VLANs = **managed (Layer-2/3) switch**.
- Inter-VLAN communication needs a **router or Layer-3 switch**.
- Static = port-based; dynamic = MAC / user-based.
- Cisco's older trunk tagging = ISL; VTP = shares VLAN info.
- VLAN hopping is the main VLAN attack.

### How to answer the previous questions
- **MCQ "Which component creates VLANs?"** -> a managed switch (Layer 2 / Layer 3 switch).
- **"What is VLAN? Difference between static and dynamic VLAN"** -> definition + benefits, then the static vs dynamic table.
- **"Compare subnetting and VLANs for isolating departments"** -> use the VLAN vs subnet table and the scenario answer above (use both; VLAN for isolation, one subnet per VLAN, router/ACL between).

*Source (GfG): types-of-virtual-lan-vlan, difference-between-vlan-and-subnet, virtual-lan-vlan — https://www.geeksforgeeks.org/computer-networks/types-of-virtual-lan-vlan/ , https://www.geeksforgeeks.org/computer-networks/virtual-lan-vlan/ . The static-vs-dynamic table partly follows a general web search result (not GfG).*

**Previous MCQ questions:**
- **Which of the following network components would be used to create VLANs?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*

**Previous Written questions:**
- A large organization wants to isolate different departments and user groups within the same physical network to improve security, reduce broadcast traffic, and manage network resources efficiently. The network administrator is considering either subnetting or VLANs to achieve this isolation. Compare subnetting and VLANs in this scenario and determine whic…
- **What is VLAN? Difference between static and dynamic VLAN.** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 550 (ET: BIBM)]*

## Firewall & Network Security (1, 1)

### What is a firewall?
A **firewall** is a network security system, available as **hardware or software**, that **monitors and controls incoming and outgoing traffic based on predefined rules**. It is a digital gatekeeper between a trusted network (your LAN) and an untrusted one (the Internet).
- **Analogy:** the security guard at a building gate who checks every visitor against a list. Names on the list pass; unknown or banned people are stopped.
- For every packet it can do one of three actions:
  - **Accept** - allow the traffic.
  - **Reject** - block and **send an error** back to the sender.
  - **Drop** - block **silently**, no reply.

### Why do we need a firewall? (importance)
1. **Prevent unauthorised access** - only trusted users and verified traffic pass.
2. **Block malicious traffic** - viruses, phishing, denial-of-service attacks.
3. **Protect sensitive information** - personal and company data.
4. **Control network use** - enforce policies (workplace limits, parental control).
5. **Mitigate insider risk** - spot suspicious applications and data leaving the network.

### How a firewall works (step by step)
1. Every packet entering or leaving the network must pass through the firewall.
2. Each packet is compared with the security rules, the **ACL (Access Control List)**, from top to bottom.
3. Safe packets are allowed; suspicious or blacklisted packets are blocked.
4. Blocked or unusual traffic is **logged**; serious threats raise real-time alerts.
5. A **default policy** (accept, reject or drop) handles traffic that matches no rule. **Best practice: default = drop or reject, allow only what is needed.**

**Example rule set (read top to bottom, first match wins):**

| # | Action | Protocol | Source | Destination | Port |
|---|---|---|---|---|---|
| 1 | Allow | TCP | any | 192.168.1.10 (web server) | 443 |
| 2 | Allow | TCP | 10.0.0.0/24 (admin LAN) | 192.168.1.10 | 22 |
| 3 | Deny | any | any | any | any |
A web request to port 443 matches rule 1 and passes. A Telnet attempt (port 23) matches only rule 3 and is dropped.

### Types by filtering method (GfG)

| Type | How it works | OSI layer | Pros | Cons |
|---|---|---|---|---|
| **Packet-filtering** | Checks source/destination IP, port and protocol of each packet alone (stateless) | Network (3) | Very fast, light | Cannot inspect data inside; limited threat detection |
| **Stateful inspection** | Tracks active connections in a **state table**; decides with context | Transport (3-4) | More secure; remembers past traffic; spots forged packets | More resources; cannot see application threats |
| **Proxy (application-level)** | Acts as a **middleman**; inspects application data; hides the internal network | Application (7) | Deepest filtering | Slower, complex |
| **Circuit-level gateway** | Validates session set-up (e.g. TCP handshake) without inspecting data | Session (5) | Low overhead | Cannot see threats inside packets |
| **Next-generation firewall (NGFW)** | Combines methods: intrusion prevention, malware detection, can inspect encrypted traffic | 3-7 | Very strong | Costly; may slow the network |
| **Web application firewall (WAF)** | Protects web apps from application-layer attacks (e.g. SQL injection, XSS) | 7 | Stops web attacks | Web traffic only |

### Types by placement and form
- **By systems protected:** **network firewall** (guards a whole network at its boundary) and **host-based firewall** (installed on one computer or server).
- **By location:** **perimeter**, **internal** (protects segments inside) and **distributed** firewalls.
- **By form factor:** **hardware firewall** (a box at the network entry) and **software firewall** (a program on one machine).

### Stateless vs stateful (exam favourite)

| Point | Stateless packet filter | Stateful firewall |
|---|---|---|
| Looks at | Each packet alone | Packet + connection state |
| Memory | None | State table (source, destination, ports, TCP state) |
| Speed | Faster | Slightly slower |
| Security | Weaker (can be fooled by forged replies) | Better |
| Return traffic | Needs explicit rule | Allowed automatically for established connections |

### Benefits and limits
- **Benefits:** blocks unauthorised access, stops threats early, protects data, enforces policy, helps spot internal problems.
- **Limits:** bad rules can block legitimate work; needs regular updates; cannot stop everything (threats hidden in encrypted traffic, application flaws, a user who is tricked); complex rule sets are hard to manage; cannot protect against a threat that does not cross it (e.g. infected USB).

### Firewall vs gateway (written-question favourite)

| Point | Firewall | Gateway |
|---|---|---|
| Main job | **Security**: filter allowed/blocked traffic | **Connectivity**: join two different networks or protocols and translate |
| Works on | Rules (ACL), state, application data | Protocol conversion, routing between networks |
| Form | Hardware or software | Hardware or software (router often acts as one) |
| Example | Blocks port 23 from the Internet | Connects a LAN to the Internet or an SMTP gateway to another mail system |
| Decision | Allow / reject / drop | Convert and forward |
One device (a router with firewall features) may do both, but the jobs differ.

### DMZ and threats by OSI layer
- **DMZ (demilitarised zone):** a middle network where public servers (web, mail, DNS) sit. If they are hacked, the inner LAN stays safe. A common set-up uses two firewalls or one with three interfaces.
- **Threat examples by layer (defensive view):** Application - SQL injection, phishing; Presentation - SSL stripping; Session - session hijacking; Transport - SYN flood, port scan; Network - IP spoofing, ping flood; Data Link - MAC flooding, ARP spoofing; Physical - cable tapping, jamming.
- **SSL/TLS:** encrypts a connection and is the base of HTTPS.

![DMZ architecture diagram: the Private Network on the left is separated by a firewall from a middle zone containing the mail server, web server and a router, which is separated by a second firewall from the Internet on the right](images/dmz-architecture.png)

*Read it right to left. The **DMZ sits between two firewalls**, so the public can reach the web and mail servers without ever touching the private network. The rule to remember is that **a session can be opened from the outside into the DMZ, but the DMZ cannot open a session into the private LAN** — that one-way property is the whole point of a demilitarised zone. (Diagram: GeeksforGeeks, "What is Demilitarized Zone?".)*
Every packet from the Internet meets the firewall rules first. Public servers sit in the DMZ and the private LAN is kept behind.

### Common exam traps & quick MCQ facts
- A **basic packet-filtering firewall works at the Network layer (Layer 3)** of OSI; it also looks at ports, so some books say Layer 3/4. In GfG's table: packet filtering = network layer.
- Stateful inspection = Layers 3-4 (transport); proxy = Layer 7; circuit-level = session layer (5).
- Three actions: **Accept, Reject, Drop**. Reject sends an error; Drop is silent.
- Best default policy = **deny/drop all**, then allow needed traffic.
- ACL rules are checked **in order**; first match wins.
- Proxy firewall hides internal IP addresses.
- NGFW = firewall + IPS + deep inspection + malware filtering.
- WAF protects web applications (HTTP).
- Host-based firewall = on one device; network firewall = at the boundary.
- DMZ = zone for public-facing servers.

### How to answer the previous questions
- **MCQ "In which layer does a basic packet filtering firewall work?"** -> Network layer (Layer 3); it filters on IP address, port, protocol.
- **"Difference between gateway and firewall"** -> use the firewall vs gateway table: security filter vs network/protocol connector.
- If asked "what is a firewall and its types" -> definition, three actions, then the six-type table.

*Source (GfG): introduction-of-firewall-in-computer-network, types-of-network-firewall — https://www.geeksforgeeks.org/computer-networks/introduction-of-firewall-in-computer-network/ . The example ACL, stateless-vs-stateful table and firewall-vs-gateway table are standard knowledge (not from GfG).*

**Previous MCQ questions:**
- **In Which layer basic packet filtering firewall works of OSI model?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*

**Previous Written questions:**
- **Write down the difference between gateway and firewall.** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 476 (ET: N/A)]*

## Software Defined Networking (SDN) (0, 1)

### What is SDN?
**SDN (Software Defined Networking)** is a network management approach that uses **software-based controllers to control network behaviour centrally and dynamically**, improving flexibility, performance and monitoring. Its key idea is to **separate the control plane from the data plane**. The network devices become simple forwarding elements that follow the controller's instructions.
- **Analogy:** in a traditional network every traffic policeman (router) decides alone. In SDN one central control room sees all roads and tells every policeman what to do.

### Why SDN is needed
Traditional networks need **device-by-device** configuration, which is slow and error-prone. SDN gives:
- **Centralised control:** one controller enforces the same policy everywhere.
- **Programmability:** automated configuration, faster deployment, fewer mistakes.
- **Flexibility and agility:** adapt to traffic changes without touching every device.

### Control plane vs data plane (GfG table)

| Aspect | Control plane | Data plane |
|---|---|---|
| Purpose | Decision-making and control logic | Actual packet forwarding |
| Function | Decides routing paths and policies | Forwards packets by the rules |
| Location in SDN | Central **controller** | Switches and routers |
| Decision making | Makes forwarding decisions | Follows instructions |
| Network view | **Global** | Local (device level) |
| Programmability | High | Limited |
| Complexity | Logically complex | Simple and fast |
In a **traditional network** both planes live inside every device. There is also a **management plane** (configuration/monitoring) - not from GfG.

### Three-layer architecture
1. **Application layer:** network apps such as traffic management, firewall, load balancing, intrusion detection, monitoring. They define policy and talk to the controller by **northbound APIs**.
2. **Control layer:** the **SDN controller** (the brain; e.g. OpenDaylight, ONOS). Translates application needs into forwarding rules and keeps the global topology view.
3. **Infrastructure layer (data plane):** physical and virtual switches/routers. They forward packets and make no independent decisions.

### APIs
- **Northbound API:** applications <-> controller; usually **REST**. Lets applications state high-level policy (routing, load balancing) without low-level details.
- **Southbound API:** controller <-> network devices. **OpenFlow** is the best-known protocol; it lets the controller program the **flow tables** of switches directly.
- Memory trick: **N**orth = **N**etwork applications above; **S**outh = **S**witches below. (East-west APIs link controllers to each other - not from GfG.)

### How OpenFlow forwarding works (step by step)
1. A packet arrives at a switch.
2. The switch looks in its **flow table**. Each entry is *match -> action* (match on ports, IP, MAC...; action = forward, drop, modify).
3. If an entry matches, the action is done at wire speed.
4. If there is **no match** (table miss), the switch sends the packet (or its header) to the controller (a "packet-in" message).
5. The controller decides and **installs a new flow entry** in the switch (and maybe on the path); later packets of that flow match directly.
(Steps 4-5 wording are standard OpenFlow knowledge, not from GfG.)

### SDN components
- **SDN applications:** define policy (traffic, security, load balancing).
- **SDN controller:** global view, makes decisions, converts policy to device rules.
- **SDN networking devices:** physical or virtual switches/routers in the data plane.

### Models of SDN implementation
- **Open SDN:** standard protocols such as OpenFlow; "dumb" switches, intelligence in the controller; vendor-neutral; good for research and multi-vendor networks.
- **API-based SDN:** devices expose APIs; the controller configures them via **REST, gRPC or NETCONF**; good for automation.
- **Overlay SDN:** builds virtual networks over existing physical hardware using tunnels (**VXLAN, NVGRE, GRE**); good for multi-tenancy and data centres; underlying devices unchanged.
- **Hybrid SDN:** traditional + SDN devices together; allows step-by-step migration; needs careful policy management.

### SDN vs traditional network (GfG)

| Aspect | Traditional | SDN |
|---|---|---|
| Architecture | Control and data planes in each device | Separated, central control |
| Device role | Forwarding and decisions | Forwarding only |
| Management | Manual, device by device | Automated, central |
| Configuration | CLI (slow, error-prone) | API-based (fast, flexible) |
| Scalability | Limited by devices | High; one controller, many devices |
| Behaviour | Hardware-dependent, mostly fixed | Dynamic, software-controlled |
| Interoperability | Vendor-dependent | Vendor-neutral protocols |
| Fault recovery | Slow, per device | Controller reroutes quickly |
| New services | Hardware changes (costly) | Software deployment (cheaper) |

### Advantages
Centralised control, **automation**, **programmability**, flexibility, scalability, **cost efficiency** (commodity hardware), better fault handling, faster innovation.

### Disadvantages / challenges
- The **controller is a single point of failure** - use redundant (clustered) controllers.
- Possible **bottleneck** in very large networks.
- Reliability depends on controller availability and failover design.
- The controller is a **high-value security target** - needs strong authentication, access control and monitoring.
- Migration from legacy networks is complex; new skills needed.

### Use cases
Data centres (automatic provisioning), cloud networking (multi-tenant virtual networks), traffic management (real-time load balancing), network virtualisation, centralised security policy and quick threat response. SDN is also the base of **SD-WAN** (not from GfG).

**SDN vs NFV (not from GfG):** SDN separates control from forwarding. **NFV (Network Functions Virtualization)** runs functions such as firewall and router as software on standard servers. They complement each other.

![SDN architecture diagram with three stacked layers: Application Layer at the top, Control Layer in the middle and Infrastructure Layer at the bottom, with Northbound APIs joining the application and control layers and Southbound APIs joining the control and infrastructure layers](images/sdn-architecture.webp)

*The two API names are the part examiners ask about. **Northbound APIs face upwards** from the controller to the applications ("what do you want the network to do?"), and **Southbound APIs face downwards** to the actual switches and routers ("here is how to forward it") — OpenFlow is the classic southbound protocol. The Infrastructure Layer is simply the data plane that has had its brain removed. (Diagram: GeeksforGeeks, "Software Defined Networking".)*
The controller decides. The switches only carry out its rules.

### Common exam traps & quick MCQ facts
- SDN = **separate control plane from data plane**; central controller.
- Controller = the **brain**; switches = forwarding only.
- Northbound = apps to controller (REST); Southbound = controller to switches (**OpenFlow**).
- OpenFlow programs the **flow tables** of switches.
- Three layers: application, control, infrastructure.
- Four models: Open, API-based, Overlay, Hybrid.
- Main weakness: **single point of failure** of the controller.
- Overlay SDN uses VXLAN/NVGRE/GRE tunnels.
- SDN lowers cost by using commodity hardware.
- SDN gives a **global view**; each traditional device has only a local view.

### How to answer the previous questions
- **"What is SDN?"** -> definition (software controller, centralised, control/data plane separation), the 3-layer architecture with a diagram, northbound/southbound APIs (OpenFlow), 3-4 advantages and the controller-failure disadvantage. A comparison with traditional networks adds marks.

*Source (GfG): software-defined-networking, architecture-of-software-defined-networks-sdn — https://www.geeksforgeeks.org/computer-networks/software-defined-networking/ . The OpenFlow step list, management plane, SDN vs NFV and SD-WAN notes are standard knowledge (not from GfG).*

**Previous Written questions:**
- **What is SDN?** *[IDRA Assistant Network Administrator 2022 compact it 727 (ET: N/A)]*

## First-Hop Redundancy (VRRP & HSRP) (0, 1)

### Why is it needed?
Hosts in a LAN use one **default gateway** (a router). If that router fails, every host loses access outside the LAN: a **single point of failure**. **First-Hop Redundancy Protocols (FHRP)** automatically replace a failed gateway router with a working backup. They are a *class* of protocols, not one protocol: **HSRP, VRRP and GLBP**.
- **Analogy:** a school with one main gate guard. If he is sick, nobody can leave. With FHRP there are two guards but students always say "the gate guard" (the virtual identity); if one is absent, the other answers.
- **Core mechanism:** two or more routers share a **virtual IP address and virtual MAC address**. Hosts use the virtual IP as their default gateway. If the active router dies, the standby takes over the virtual addresses and hosts change **no** setting.

### How it works (step by step)
1. Routers R1 and R2 are configured in one group with virtual IP 192.168.1.1.
2. Routers exchange **hello / advertisement** messages and **elect** one forwarder (highest priority; tie = highest interface IP).
3. The winner answers ARP for the virtual IP with the virtual MAC and forwards traffic.
4. The other router monitors the hellos.
5. If the hellos stop (hold time expires), the backup becomes the forwarder and keeps the same virtual IP/MAC. Failover takes only seconds.
6. With **preemption**, a recovered higher-priority router takes the role back.

### HSRP - Hot Standby Router Protocol
- **Cisco proprietary** (RFC 2281), UDP port **1985**.
- Roles: one **Active** router forwards traffic; one **Standby** is ready; other routers are in **Listen** state.
- States (GfG): Disabled -> Init -> Listen -> Speak -> Standby -> Active.
- **Hello** to multicast **224.0.0.2** every **3 s** (hold time 10 s).
- **Election:** highest priority (1-255, **default 100**), then highest interface IP.
- **Preemption: disabled by default.**
- Virtual MAC: `0000.0c07.acXX` (XX = group number).

### VRRP - Virtual Router Redundancy Protocol
- **Open standard** (RFC 5798). Uses IP **protocol number 112**, multicast **224.0.0.18**.
- Roles: one **Master** forwards traffic; all others are **Backup**.
- The Master sends **advertisements every 1 second**; if backups stop hearing them, one becomes Master.
- **Election:** highest priority (1-255, default 100), then highest IP. **Preemption: enabled by default.**
- The virtual IP **can be the same as a router's real IP** (that router becomes Master with priority 255).
- **VRRPv2 = IPv4 only; VRRPv3 = IPv4 and IPv6.**
- Virtual MAC: `0000.5e00.01XX`.

### GLBP - Gateway Load Balancing Protocol
- **Cisco proprietary**, port **3222**, multicast **224.0.0.102**, hello every 3 s, preemption disabled by default.
- Unlike HSRP and VRRP, it does **real load balancing**: all routers in the group forward traffic.

| Component | Function | Quantity |
|---|---|---|
| **AVG** (Active Virtual Gateway) | Answers ARP requests; assigns a virtual MAC to each AVF | 1 per group |
| **AVF** (Active Virtual Forwarder) | Forwards data traffic | Up to **4** per group |
- The AVG hands out different virtual MACs in ARP replies, so hosts spread across several routers while keeping a **single virtual IP**.
- Load-balancing schemes (not from GfG): round-robin, weighted, host-dependent.

### HSRP vs VRRP vs GLBP

| Point | HSRP | VRRP | GLBP |
|---|---|---|---|
| Standard | Cisco proprietary | **Open (RFC 5798)** | Cisco proprietary |
| Roles | Active / Standby | Master / Backup | AVG / AVF |
| Multicast | 224.0.0.2 | 224.0.0.18 | 224.0.0.102 |
| Port / protocol | UDP 1985 | IP protocol 112 | UDP 3222 |
| Default preemption | Disabled | **Enabled** | Disabled |
| Active forwarders | 1 | 1 | Up to 4 |
| Load balancing | No | No | **Yes** |
| Hello timer | 3 s | 1 s | 3 s |
| Default priority | 100 | 100 | 100 |
| Virtual IP | Separate address | Can equal a real IP | Separate address |

### Worked example (election)
Routers: R1 priority 110 IP 192.168.1.2; R2 priority 100 IP 192.168.1.3; R3 priority 100 IP 192.168.1.4.
- Highest priority = R1 -> **Active / Master**.
- Between R2 and R3 (tie on 100), the higher IP wins -> R3 is **Standby** (HSRP) or the next Backup candidate (VRRP).
- If R1 fails, R3 takes over. If R1 returns: VRRP (preemption on) gives the role back to R1; HSRP (preemption off) keeps R3 unless preemption is configured.

### Benefits and limits
- **Benefits:** high availability, automatic failover, no host reconfiguration, one stable gateway address.
- **Limits:** HSRP and GLBP are Cisco-only; HSRP/VRRP leave the standby router idle (wasted capacity); needs careful priority and tracking design.

![First-hop redundancy topology: a client PC with IP 10.1.1.128 and gateway 10.1.1.100 connects through Switch 0 to two routers, R1 on 10.1.1.1/24 and R2 on 10.1.1.2/24, both of which share the virtual IP 10.1.1.100 and connect upward to the cloud](images/hsrp-virtual-ip.png)

*The key detail is in the client's settings: its **default gateway is 10.1.1.100, which is not the real address of either router** — it is a **virtual IP shared by R1 and R2**. One router is **Active (HSRP) or Master (VRRP)** and actually forwards; the other sits as **Standby or Backup**, listening to hello messages. If the active router dies, the standby takes over the same virtual IP **and the same virtual MAC**, so the client never notices and never has to change its configuration. The router with the **higher priority wins** the election. HSRP is Cisco-proprietary; **VRRP is the open standard** doing the same job. (Diagram: GeeksforGeeks, "Hot Standby Router Protocol (HSRP)".)*
PCs always use the virtual IP. Router B silently takes over if Router A stops answering.

### Common exam traps & quick MCQ facts
- FHRP removes the **default gateway single point of failure**.
- **VRRP = open standard** (RFC 5798); HSRP and GLBP = Cisco proprietary.
- VRRP roles: **Master / Backup**; HSRP: **Active / Standby**.
- VRRP uses **IP protocol 112**, multicast **224.0.0.18**; HSRP uses UDP **1985**, 224.0.0.2; GLBP UDP 3222, 224.0.0.102.
- VRRP preemption is **on by default**; HSRP/GLBP **off**.
- Only **GLBP load-balances** (up to 4 AVFs).
- Default priority = **100**; range 1-255.
- VRRP hello (advertisement) = **1 s**; HSRP/GLBP = 3 s.
- VRRPv3 supports IPv6.
- Hosts use the **virtual IP** as default gateway.

### How to answer the previous questions
- **"State the network protocol of VRRP"** -> VRRP (Virtual Router Redundancy Protocol): open standard RFC 5798, IP protocol 112, multicast 224.0.0.18; Master/Backup routers share a virtual IP; Master advertises every second; election by priority then IP; preemption on by default. Add one line on HSRP/GLBP for contrast and the diagram.

*Source (GfG): firsthop-redundancy-protocol, hsrp-vs-vrrp-vs-glbp-protocols — https://www.geeksforgeeks.org/computer-networks/firsthop-redundancy-protocol/ . The election example, HSRP hold time, virtual MAC formats and the limits list are standard knowledge (not from GfG).*

**Previous Written questions:**
- **State the network protocol of VRRP?** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1359 (ET: BUET)]*
## Network Design (Hierarchical Model, Redundancy & High Availability) (0, 0)

**Why it may come in exams:** the syllabus already asks Subnetting, VLSM, Routing and Topologies one by one - "network designing" is the natural combined question that ties all of them together (design a campus/office network, or explain how to make one reliable). Several banks like scenario-style design questions.

### What network design means
- Network design is the process of **placing devices and links** so the network follows structured engineering principles. GfG lists four: 
  - **Hierarchy** - divide a complex network into manageable layers.
  - **Modularity** - use specialised functional modules so each is easy to build and replace.
  - **Resiliency** - cope with expected events (maintenance) and unexpected ones (failures, attacks).
  - **Flexibility** - expand without rebuilding.
- **Why hierarchical?** Old **flat** designs (every device on shared hubs/switches) become slow as they grow; broadcast and unwanted traffic is hard to control or filter. A **hierarchical design** gives each layer one clear job, so the network is easier to plan, secure, troubleshoot and expand. It is the industry best practice for networks that are **reliable, resilient, scalable and cost-effective**.
- **Analogy:** a country road system - village roads (access), district roads (distribution), highways (core).

### The 3-layer hierarchical model

| Layer | Job | Typical features |
|---|---|---|
| **Access layer** | Where end-user devices (PC, printer, phone, AP) connect - the network edge | Layer 2 switching, **port security**, QoS, ARP inspection, discovery protocols (CDP/LLDP) |
| **Distribution layer** | Boundary between access and core; **aggregates** traffic from many access switches | Routing (OSPF/EIGRP), **ACLs** (policy-based filtering), redundancy, load balancing, inter-VLAN routing |
| **Core layer** | The **backbone**; moves traffic between distribution blocks as fast as possible | High-speed switching only; avoids CPU-heavy security/filtering; built for reliability and fault tolerance |

![Three-layer hierarchical network design: at the top the Core Layer with high-speed servers connecting to the Internet, in the middle the Distribution Layer with two routers cross-linked redundantly to the core, and at the bottom the Access Layer with switches and access points connecting end-user laptops](images/hierarchical-network-design.png)

*Each layer has exactly one job, and exams ask you to match them. **Access Layer** — plugs the end users in (Layer 2 switches, access points, port security). **Distribution Layer** — the policy layer, doing routing between VLANs, ACLs and filtering, and aggregating the access switches. **Core Layer** — the backbone, built for nothing but **switching large volumes as fast as possible**, so no filtering is done here. Notice the **crossed links between distribution and core**: that redundancy is deliberate, so any single device or link can fail without cutting the network. In small offices the distribution and core are merged into one device, which is called a **collapsed core**. (Diagram: GeeksforGeeks, "Three-Layer Hierarchical Model in Cisco".)*

- **Collapsed core (2-tier design):** in a small office or branch, distribution and core are merged into one device. Cheaper and simpler but keeps most benefits of the 3-tier model.
- **Benefits of the hierarchy:** easier fault isolation, simpler troubleshooting, scalability (add a block without touching others), predictable performance, cost saving (use cheap switches at the access layer), policy applied in one layer.

### Redundancy and high availability
- **High Availability (HA):** the network keeps serving users with minimal downtime.
  - Formula (GfG): `Availability % = (Minutes in month - Downtime minutes) x 100 / Minutes in month`.
  - **Worked example:** a 30-day month has 30 x 24 x 60 = 43,200 minutes. With 43.2 minutes of downtime: (43,200 - 43.2) x 100 / 43,200 = **99.9%** ("three nines"). 99.99% allows only about 4.3 minutes per month. (Calculation is ours, not from GfG.)
- **Redundancy:** adding backup paths, devices or resources so a single failure does not stop the network.

| Redundancy type | Protects against |
|---|---|
| **Power redundancy** | Electricity or power-supply failure (UPS, generator, dual PSU) |
| **Data redundancy** | Data loss (backups, RAID, secondary storage) |
| **Geographic redundancy** | A disaster at one site (multiple locations, disaster-recovery site) |
| **Pathway redundancy** | A single link or route failing (multiple alternate paths) |

### Design principles that support HA
- **Load balancing** - spread traffic over multiple servers or links (Round Robin, Source-IP Hash, Least Connections).
- **Failover** - a standby device automatically takes over the instant the active one fails, with no manual action.
- **Redundancy protocols by layer:**
  - Layer 1/2: **Link Aggregation (LACP)** and **Spanning Tree Protocol (STP/RSTP)** so backup links do not cause loops.
  - Layer 3: **First-Hop Redundancy Protocols (HSRP, VRRP)** and dynamic routing (**OSPF, EIGRP, BGP**) so a router failure does not strand a subnet.
- **Security in the design** - firewalls at the boundary, secured Wi-Fi, controlled device access.
- **Regular testing and documentation** - failover and load tests so redundancy works when needed.

### Worked design scenario (answer template)
"Design a network for a 3-floor office with 150 users and a server room."
1. **Access:** one managed switch per floor (VLAN per department, port security).
2. **Distribution/core (collapsed):** two Layer-3 switches linked together; each access switch connects to **both** (pathway redundancy); STP/LACP prevent loops; HSRP/VRRP gives a redundant default gateway.
3. **Servers:** in a separate VLAN/DMZ behind a firewall; dual power supply and UPS.
4. **Internet:** two ISP links with failover; firewall at the edge.
5. **Addressing:** one subnet per VLAN (VLSM), DHCP for users, static IPs for servers.
6. **Backup:** daily data backup and an off-site copy.
(Scenario is an illustrative template, not from GfG.)

### Common exam traps & quick MCQ facts
- 3 layers: **Access, Distribution, Core**.
- Access = end devices, port security; Distribution = policy, ACLs, routing, aggregation; Core = fast backbone, no heavy filtering.
- **Collapsed core** = 2-tier for small networks.
- Four design principles: hierarchy, modularity, resiliency, flexibility.
- Four redundancy types: power, data, geographic, pathway.
- Redundant links need **STP** to avoid loops.
- Redundant gateways use **HSRP / VRRP**.
- More "nines" = less downtime (99.999% about 5 min per year).
- Core layer should **not** apply CPU-heavy security services.
- Failover = automatic switchover to the standby.

### How to answer the previous questions
This topic has no direct past question. Likely forms: "Explain the 3-layer hierarchical model", "How do you make a network highly available?", "Design a network for an organisation". Answer with: principles -> 3-layer table and diagram -> collapsed core -> redundancy types -> HA protocols -> the scenario template above.

*Source (GfG): Hierarchical Network Design, Network Design Principles for High Availability and Redundancy — https://www.geeksforgeeks.org/computer-networks/hierarchical-network-design/ , https://www.geeksforgeeks.org/network-design-principles-for-high-availability-and-redundancy/ . The availability worked example and the design scenario are our own illustrations (not from GfG).*

## IPv4 to IPv6 Transition Mechanisms (0, 0)

**Why it may come in exams:** IPv6 already has many MCQ and written questions, so the next step is asking *how* the two versions coexist.

### The problem
IPv4 uses **32-bit** addresses and is running out; IPv6 uses **128-bit** addresses ("trillions" of unique IPs). But IPv4 and IPv6 **cannot talk to each other directly**, and IPv6 cannot run on IPv4-only hardware. The world cannot switch in one day, so **transition means co-existence, not replacement** (GfG). Transition mechanisms let both live together while networks migrate.
- **Analogy:** two countries with different languages need an interpreter (translation), a bilingual person (dual stack) or a sealed envelope carried through the other country (tunneling).

GfG names **three primary technologies**: dual-stack, tunneling, NAT-PT.

### 1. Dual stack
A device or router runs **both IPv4 and IPv6 at the same time**. A router interface holds both an IPv4 and an IPv6 address, so hosts of either version can reach a common dual-configured server without changing their own addresses. The host uses whichever version the other side supports (DNS tells it which).
- **Pros:** devices keep their original addresses, direct communication with both kinds of hosts, little disruption, easy to understand.
- **Cons:** needs dual-capable routers and hosts, more complex configuration, needs **both** address types (IPv4 shortage remains), more memory and processing.

### 2. Tunneling
**Encapsulating** packets of one version inside packets of the other (usually **IPv6 inside IPv4**; the reverse is also possible) so they can cross an incompatible transit network. The **tunnel entry** router adds an outer IPv4 header; the **tunnel exit** router removes it.
- **Pros:** isolated IPv6 networks can communicate across IPv4; uses existing infrastructure.
- **Cons:** extra header overhead (for IPv6-in-IPv4, 20 extra bytes) and processing delay; harder troubleshooting; MTU/fragmentation issues.
- **Common tunnel types (not from GfG):**
  - **Manual tunnels (6in4)** and **GRE** tunnels: configured by hand between two endpoints.
  - **6to4:** automatic tunneling over IPv4 using the prefix **`2002::/16`** (the 32-bit IPv4 address of the router is embedded in the IPv6 prefix). Needs public IPv4 addresses and struggles with NAT.
  - **Teredo:** IPv6 for hosts **behind an IPv4 NAT**; wraps IPv6 packets in **UDP**; uses a **Teredo server** and **relay**.
  - **ISATAP (Intra-Site Automatic Tunnel Addressing Protocol):** IPv6-in-IPv4 inside one organisation through an ISATAP router; not for communication between organisations.

### 3. Translation (NAT-PT)
**NAT Protocol Translation (NAT-PT)** is a device that **removes the header of the first (sender) IP version and adds the header of the second (receiver) version**. Each side believes the other uses its own version. It allows IPv6-only and IPv4-only hosts to talk without either being dual-stack.
- **Pros:** communication without dual stack; hosts need little awareness.
- **Cons:** header changes can break some applications (e.g. those that carry IP addresses in data); needs dedicated translators in the path; single point of failure.
- **Newer forms (not from GfG):** **NAT64 with DNS64** (lets IPv6-only clients reach IPv4 servers; DNS64 makes fake AAAA records) and **464XLAT** (common on mobile networks). NAT-PT itself was later deprecated in favour of NAT64.

### Comparison

| Method | Idea | Use case | Main drawback |
|---|---|---|---|
| Dual stack | Run both protocols | Best option when possible | Needs both address types, more complexity |
| Tunneling | Wrap IPv6 in IPv4 (or reverse) | Cross IPv4-only links | Overhead, delay |
| Translation (NAT-PT / NAT64) | Convert headers | IPv6-only <-> IPv4-only hosts | May break applications |

### Worked example: 6to4 prefix (not from GfG)
Router public IPv4 = **192.0.2.1**.
1. Convert each byte to hex: 192 = C0, 0 = 00, 2 = 02, 1 = 01 -> `C000:0201`.
2. 6to4 prefix = `2002:` + `C000:0201` -> **`2002:C000:0201::/48`**.
3. The site's IPv6 network sits under this /48, and IPv4 networks route the encapsulated packets to 192.0.2.1.

### Packet picture of tunneling
```
[ Outer IPv4 header | IPv6 header | TCP/UDP data ]
   added at tunnel entry, removed at tunnel exit
```
The IPv4 network only sees and routes the outer IPv4 header (IP protocol number **41** for IPv6-in-IPv4; not from GfG).

### Useful IPv6 facts for this topic
- IPv6 header: fixed **40 bytes**, no header checksum, routers do not fragment (only the sender does).
- 128-bit addresses, so **no NAT needed**.
- Past MCQ: the technique of carrying one version's packets inside the other = **tunneling**.

![IPv6 tunneling diagram showing IPv6 networks at each end connected across an intermediate IPv4 network, with the IPv6 packets encapsulated inside IPv4 packets for the journey through the tunnel](images/ipv6-tunneling.webp)

***Tunneling** is one of the three ways IPv4 and IPv6 coexist. The entry router **encapsulates the whole IPv6 packet inside an IPv4 packet**, the IPv4-only network in the middle forwards it like any ordinary IPv4 traffic without knowing what is inside, and the exit router **strips the outer header** and delivers the original IPv6 packet. The named tunneling schemes are **6to4** (automatic, no manual tunnel configuration), **Teredo** (wraps IPv6 in UDP so it can cross NAT devices) and **ISATAP** (for inside an organisation, not the global Internet). The other two coexistence methods are **dual stack** (devices run both protocols at once) and **NAT-PT / translation** (rewriting one protocol's header into the other). (Diagram: GeeksforGeeks, "Transition From IPv4 to IPv6 Address".)*
The IPv6 packet rides inside an IPv4 wrapper across the old network and is unwrapped at the other side.

### Common exam traps & quick MCQ facts
- Three GfG methods: **dual stack, tunneling, NAT-PT**.
- Transition = **co-existence**, not replacement.
- IPv4 and IPv6 are **not directly compatible**.
- **Tunneling = encapsulation** of one IP version in another.
- **Dual stack** = both protocols on the same device; keeps original addresses.
- **NAT-PT** swaps the IP headers between versions.
- 6to4 prefix = **2002::/16**; Teredo uses **UDP** and works behind NAT.
- IPv4 = 32 bits; IPv6 = 128 bits.
- Dual stack needs both IPv4 and IPv6 addresses.
- IPv6-in-IPv4 tunnel adds an outer IPv4 header.

### How to answer the previous questions
- **MCQ "IPv4 packets carried inside IPv6 packets is called?"** -> **Tunneling** (encapsulation).
- **"How do IPv4 and IPv6 coexist / transition methods?"** -> three methods with one-line idea, pros and cons, comparison table, tunnel diagram.
- If asked about a specific tunnel (6to4/Teredo/ISATAP) -> use the bullets above.

*Source (GfG): transition-from-ipv4-to-ipv6-address, ipv6-transition-mechanisms — https://www.geeksforgeeks.org/transition-from-ipv4-to-ipv6-address/ . 6to4 / Teredo / ISATAP details, NAT64, the worked 6to4 example and protocol 41 are standard knowledge (not from GfG).*

## Network Virtualization & Cloud Networking (0, 0)

**Why it may come in exams:** cloud, virtualisation and SDN are in newer IT syllabi; so far only "What is SDN?" has appeared.

### What is network virtualization?
GfG: "Network virtualization is a process of **logically grouping physical networks and making them operate as single or multiple independent networks** called **virtual networks**." It **abstracts networking functions from the hardware**, so **many virtual networks run on one shared physical network**. Each virtual network behaves as if it had its own switches, routers and firewalls. It is the base of virtualisation in cloud computing.
- **Analogy:** one big building (physical network) divided into many private flats (virtual networks) with their own locks.

### Tools of network virtualization (GfG)
1. **Physical switch OS** - a switch operating system with built-in virtualization features.
2. **Hypervisor** - creates **virtual switches** and virtual networks (using third-party software or native networking), letting many VMs share one hardware device.

### Functions of network virtualization
- Group nodes functionally into virtual networks.
- Share resources among virtual networks.
- Let nodes communicate without frame routing; manage and restrict traffic.
- Enforce routing between virtual network segments.

### Key ideas
- **Virtual machine (VM):** a software computer on a physical host, managed by a **hypervisor** (VMware, KVM, Hyper-V). **Containers** (Docker, Kubernetes) have their own virtual networks too.
- **Virtual switch (vSwitch):** software switch connecting the VMs inside one host.
- **VLAN, VPN:** simple older forms of virtualisation (VLAN splits a switch; VPN builds a private network over a public one).
- **Network overlays:** **VXLAN** and **GENEVE** give Layer-2 virtualization over a Layer-3 network. **VXLAN** wraps Ethernet frames in **UDP** and adds a **24-bit segment ID** (about 16 million networks vs 4,096 VLANs; not from GfG page). Related: **NVGRE, GRE**.
- **VMware NSX:** an example product giving software-defined networking, switching, firewalling and routing.

### Network virtualization in a virtual data centre (GfG)
- **Physical network layer:** adapters, switches, bridges, repeaters, routers, hubs connecting servers, storage and clients.
- **Virtual machine network layer:** **virtual switches** that give VMs and the hypervisor kernel connectivity and link to the physical network.

### NFV - Network Functions Virtualization
NFV **virtualizes traditional network functions** (routing, load balancing, firewalls, VPN, intrusion detection) so they run **as software on standard servers** instead of dedicated hardware boxes. These software functions are **VNFs (Virtual Network Functions)**.

**Three architecture parts:**
- **NFVI / virtualised infrastructure:** compute, storage and networking (using hypervisors or containers) that host the VNFs.
- **VNFs:** the software functions; each can be deployed and scaled independently.
- **MANO (Management and Orchestration):** handles VNF life cycle, resources and automation through the **NFV Orchestrator (NFVO)**, **VNF Manager (VNFM)** and **Virtualized Infrastructure Manager (VIM)**.

**How NFV works (4 steps, GfG):** 1) functions run as software on VMs/containers; 2) hypervisors and SDN controllers handle provisioning and orchestration; 3) services deploy, update or scale automatically without physical set-up; 4) central orchestration optimises resources.

**Applications:** telecom networks (IMS, EPC, 5G core), **vCPE**, security services, load balancing, cloud data centres, enterprise WAN and VPN.

| NFV advantage | NFV challenge |
|---|---|
| Cost saving (commodity servers, pay-as-you-go) | Weaker physical security on shared servers |
| Faster deployment (hours not weeks) | Malware can spread between VNFs on the same host |
| Dynamic scalability | Reduced visibility of east-west traffic |
| Simpler management | Dependence on hypervisor/orchestrator flaws |
| Flexibility | Performance overhead (latency, contention) |

### NFV vs SDN (GfG)

| Aspect | NFV | SDN |
|---|---|---|
| Main function | Virtualises network **functions** as software | Separates **control plane from data plane** |
| Approach | Replace hardware devices with virtual services | Central controller manages traffic |
| Focus | Service deployment | Network behaviour control |
| Infrastructure | Standard general-purpose servers | Programmable network devices |
| Components | VNFs, NFVI, MANO | Controller, switches, APIs |
| Benefit | Service flexibility, scalability | Control and automation |
They are often combined.

### Cloud networking
- **Service models:** **IaaS** (raw servers/network), **PaaS** (platform to run apps), **SaaS** (finished apps like Gmail). Deployment: public, private, hybrid cloud (not from GfG).
- **Parts:** **VPC** (Virtual Private Cloud, your private network inside a public cloud), subnets, **security groups** (virtual firewalls), virtual routers, gateways, load balancers, VPN or direct links to on-premises offices.
- Uses tunnelling (VXLAN, NVGRE, GRE) to link virtual switches for **multi-tenant** data centres.

### Advantages of network virtualization (GfG)

| Benefit | Detail |
|---|---|
| Manageability | Easy node grouping, central VM configuration |
| Cost reduction | No separate physical network per group |
| Resource utilisation | Many VMs share the physical network |
| Performance | Restricted broadcasts make VMs efficient |
| Security | Data isolation between VMs |

### Disadvantages
Needs abstract IT management; must coexist with physical devices (hybrid); more system complexity; initial investment; learning curve. Risks: misconfiguration, VM escape, attacks through shared hosts.

### Applications
Application testing, network consolidation and segmentation, performance engineering, faster application deployment, testing congestion and connectivity problems.

![Bare-metal virtualization architecture: Hardware at the bottom, the Hypervisor (VMM) directly above it, then VM1, VM2 and VMn side by side, each carrying its own Guest OS and application on top](images/virtualization-bare-metal.png)

*Notice what is missing between **Hardware** and **Hypervisor** — there is no host operating system. That is what makes this a **Type 1 or bare-metal hypervisor** (VMware ESXi, Hyper-V, KVM, Xen), and why it is faster and used in data centres. A **Type 2 or hosted hypervisor** (VirtualBox, VMware Workstation) inserts a host OS in that gap, so every guest instruction passes through it — fine for a laptop, too slow for production. Also note **each VM carries its own full Guest OS**; that is the key difference from **containers**, which share the host kernel and are therefore much lighter. (Diagram: GeeksforGeeks, "The Architecture of Virtualization in Cloud Computing".)*
One real server hosts many VMs. A virtual switch links them to each other and to the real network.

### Common exam traps & quick MCQ facts
- Network virtualization = many **virtual networks on one physical network**.
- **Hypervisor** creates virtual switches and VMs.
- **NFV** = network functions as software (VNFs); **SDN** = control/data plane separation.
- NFV parts: **NFVI, VNF, MANO** (NFVO, VNFM, VIM).
- **VXLAN** = Layer-2 over Layer-3 using UDP; 24-bit ID (~16 M segments); VLAN = 12-bit (4096).
- **VPC** = private network in a public cloud.
- IaaS / PaaS / SaaS: infrastructure / platform / software.
- VLAN and VPN are early virtualization forms.
- Main NFV risk: shared-host security and reduced east-west visibility.

### How to answer the previous questions
This topic has no direct previous question (only "What is SDN?" is in the SDN topic). Likely forms: "What is network virtualization?", "Explain NFV", "NFV vs SDN", "What is VXLAN / VPC?". Use: definition -> tools (hypervisor, vSwitch) -> NFV architecture -> NFV vs SDN table -> benefits and risks.

*Source (GfG): network-functions-virtualization, network-virtualization-in-cloud-computing — https://www.geeksforgeeks.org/computer-networks/network-functions-virtualization/ , https://www.geeksforgeeks.org/network-virtualization-in-cloud-computing/ . VXLAN 24-bit detail and cloud service-model notes are standard knowledge (not from GfG).*

## VPN & IPsec (0, 0)

**Why it may come in exams:** tunneling and "private network over a public network" already appear in questions; the next step is how a VPN or IPsec works.

### What is a VPN?
A **Virtual Private Network** is "a security technology that creates an **encrypted tunnel** between your device and a VPN server over the Internet, so your traffic travels privately and your real IP address is hidden."
- **Analogy:** a sealed, armoured pipe through a public road. People can see a pipe going by, but not what is inside.
- **Why use it:** privacy (hides IP, ISP and advertisers cannot watch), safety on **public Wi-Fi**, access to region-locked content, less ISP throttling, and **secure remote access** to a company LAN.

### How a VPN works (five steps, GfG)
1. **Connection:** the VPN client authenticates the user and starts a secure session with the VPN server.
2. **Encryption:** outgoing data is encrypted so intercepted packets are unreadable.
3. **Tunneling:** encrypted data moves through the tunnel; the server uses **its own public IP**, hiding yours.
4. **Decryption and forwarding:** the server decrypts and sends data to the target; replies return through the tunnel.
5. **Protection:** you get confidentiality, integrity (no tampering) and some anonymity.

### Types by deployment

| Type | Purpose |
|---|---|
| **Remote-access VPN** | One user <-> company network (remote workers) |
| **Site-to-site VPN** | Connects two networks (head office <-> branch) through gateways |
| **Mobile VPN** | Keeps the session alive while a phone switches between Wi-Fi and cellular |
| **MPLS VPN** | Provider-managed business VPN with scalability and traffic priority; usually **no encryption** by default |

### VPN protocols

| Protocol | Notes |
|---|---|
| **PPTP** | Old, fast, weak security; legacy only; not for sensitive data |
| **L2TP/IPsec** | Better than PPTP; **double encapsulation** reduces speed |
| **OpenVPN** | Open source, SSL/TLS; UDP (speed) or TCP (reliability); AES-256, ChaCha20 |
| **IKEv2/IPsec** | Secure and fast; **re-connects quickly** (good for mobiles); AES-256, Perfect Forward Secrecy |
| **WireGuard** | Modern, lightweight, fast, low latency; ChaCha20, Poly1305, BLAKE2s |
| **SSTP** | Microsoft; tunnels over SSL/TLS on **TCP 443** so it passes most firewalls; mainly Windows |
| **GRE** | A tunnel **without** encryption (not from GfG page) |

### IPsec (IP Security)
"IPsec is a set of network security protocols used to protect data transmitted over an IP network." It works at the **Network layer** and gives **confidentiality, authentication and integrity**.
- Features: confidentiality, key management, tunneling, flexibility (point-to-point, site-to-site, remote access), interoperability (open standard).
- **Three main protocols:**
  - **AH (Authentication Header):** authentication and integrity, **no encryption**.
  - **ESP (Encapsulating Security Payload):** integrity, **encryption**, authentication and anti-replay.
  - **IKE (Internet Key Exchange):** sets up the **Security Association (SA)** and exchanges keys. An SA is the agreed set of security parameters (algorithms, keys, lifetime).
- Architecture: protocols + algorithms + **DOI (Domain of Interpretation)** + key management.

### How IPsec works (GfG steps)
1) devices start a secure connection; 2) keys exchanged by **IKE**; 3) **AH / ESP** applied; 4) works in **transport or tunnel mode**; 5) authentication and encryption; 6) integrity check; 7) data flows through the tunnel; 8) connection closes.

**IKE phases:**
- **Phase 1 - IKE tunnel:** **Main mode** (six messages, identity protected, more secure) or **Aggressive mode** (three messages, faster, less secure).
- **Phase 2 - IPsec tunnel (Quick mode):** negotiates the IPsec SAs and how the data is protected.

### Tunnel mode vs transport mode

| Point | Tunnel mode | Transport mode |
|---|---|---|
| Protects | **Entire original IP packet** (header + data) | Only the **payload** |
| IP header | New outer IP header added | Original header stays |
| Security level | Higher | Lower |
| Use | **Site-to-site VPN** | **Host-to-host** |
| IP addresses | Hidden | Visible |
| Overhead | Higher (extra header) | Lower |

### AH vs ESP

| Point | AH | ESP |
|---|---|---|
| Encryption | No | **Yes** |
| Authentication | Yes (header + payload) | Yes (payload) |
| Integrity | Yes | Yes |
| Anti-replay | Yes | Yes |
| IP protocol number (not from GfG) | 51 | 50 |

### Worked example: branch to head-office VPN
Branch router (203.0.113.1) and head-office router (198.51.100.1) form a **site-to-site IPsec tunnel-mode** VPN.
1. IKE Phase 1 builds a secure control channel; Phase 2 creates the SAs.
2. A PC at the branch sends a packet 192.168.10.5 -> 192.168.20.8.
3. The branch router **encrypts the whole packet (ESP)** and adds a **new outer header** 203.0.113.1 -> 198.51.100.1.
4. The head-office router verifies, decrypts and delivers the original packet inside the LAN.
The Internet only ever sees the two gateway addresses. (Example addresses are ours.)

### IPsec and VPN advantages / disadvantages
- **IPsec pros:** strong cryptography, open standard, many vendors, scalable. **Cons:** complex set-up, compatibility problems, encryption overhead, rigorous key management, protects only traffic configured for IPsec.
- **VPN pros:** privacy, public Wi-Fi safety, bypass geo-blocks, less throttling, secure remote work. **Cons:** slower speed, provider quality varies (weak encryption or logging), websites block VPNs, complex enterprise set-up, cost (free VPNs have limits).
- **Choosing a VPN (GfG):** strong encryption (AES-256), secure protocol (OpenVPN, WireGuard, IKEv2), no-logs policy, performance, server coverage, device compatibility, support.

The three security goals (**CIA**): Confidentiality, Integrity, Authentication (availability is the fourth "A" in the CIA triad).

![VPN concept diagram: two tunnel mouths on either side of an Internet cloud joined by a dark band labelled VPN Tunnel carrying Encrypted Data in both directions](images/vpn-tunnel.webp)

*The picture shows the one idea that matters: **a VPN builds an encrypted tunnel across the public Internet**, so the traffic inside it is unreadable to anyone in between. In practice the left mouth is the **remote user's VPN client** and the right mouth is the **VPN gateway at the company LAN**; once the tunnel is up, the remote machine behaves as if it were sitting inside the office network. The gateway also replaces the user's public IP with its own. Common protocols: **IPsec, L2TP, PPTP, SSTP, SSH**. (Diagram: GeeksforGeeks, "Virtual Private Network (VPN)".)*
The user's traffic is wrapped and encrypted, crosses the open Internet, and is unwrapped at the company gateway.

### Common exam traps & quick MCQ facts
- VPN = encrypted **tunnel** over a public network.
- IPsec works at the **Network layer (Layer 3)**.
- **AH = no encryption**; **ESP = encryption**.
- **IKE** builds SAs and exchanges keys.
- **Tunnel mode** protects the whole packet (site-to-site); **transport mode** protects payload only (host-to-host).
- IKE Main mode = 6 messages; Aggressive = 3.
- PPTP = weak; OpenVPN = SSL/TLS; SSTP = TCP 443; WireGuard = newest and light.
- MPLS VPN = provider-managed, not encrypted by default.
- Site-to-site VPN joins two networks; remote-access joins a user to a network.
- A VPN hides your IP from the destination (shows the VPN server's IP).

### How to answer the previous questions
This topic has no direct previous question. Likely forms: "What is a VPN? How does it work?", "Types of VPN", "What is IPsec? AH vs ESP; tunnel vs transport mode". Use: definition -> 5 steps -> types table -> protocols -> IPsec components -> mode table -> diagram.

*Source (GfG): what-is-vpn-how-it-works-types-of-vpn, ip-security-ipsec — https://www.geeksforgeeks.org/computer-networks/what-is-vpn-how-it-works-types-of-vpn/ , https://www.geeksforgeeks.org/computer-networks/ip-security-ipsec/ . GRE note, AH/ESP protocol numbers and the worked example are standard knowledge (not from GfG).*

## Wireless Security (WEP, WPA2, WPA3) (0, 0)

**Why it may come in exams:** Wi-Fi questions are common but so far ask only about speed, range and definitions, not security.

### Why wireless needs security
Wi-Fi signals travel through the air, so anyone within range can capture them (unlike a cable). Wi-Fi security therefore uses **encryption** (scramble the data) and **authentication** (prove who you are).
- **Analogy:** a wired LAN is a private phone line; Wi-Fi is shouting across a room, so you must speak in a secret code.
- Evolution: **WEP (1999) -> WPA (2003) -> WPA2 (2004) -> WPA3 (2018)**.

### WEP - Wired Equivalent Privacy
- Introduced **1999**; aims for confidentiality "comparable to a traditional wired network".
- Encryption: **RC4 stream cipher** with a **40-bit or 104-bit key** + a **24-bit initialisation vector (IV)**.
- Integrity check: **CRC-32** checksum. Authentication: open system or shared key.
- **Broken:** severe design flaws exposed in **2001** (short, reused IV; no key management; no replay protection). **Deprecated in 2003. Never use it.**

### WPA - Wi-Fi Protected Access
- Developed by the **Wi-Fi Alliance in 2003** (based on draft 802.11i) to replace WEP without new hardware.
- **RC4 with TKIP** (Temporal Key Integrity Protocol), **256-bit** keys; **dynamic keying - a new key for every packet**.
- **MIC (Message Integrity Check)**, **replay protection** by a sequence counter, authentication by **EAP**, **WPA-PSK** (home) or **WPA-Enterprise**, key management by the **4-way handshake**. Password minimum **8 characters**. Backward compatible with WEP hardware.

### WEP vs WPA (GfG)

| Point | WEP | WPA |
|---|---|---|
| Full form | Wired Equivalent Privacy | Wi-Fi Protected Access |
| Introduced | 1999 | 2003 |
| Encryption | RC4 only | RC4 + TKIP (or AES) |
| Key size | 40 or 104 bits | 256 bits |
| Authentication | Open system / shared key | WPA-PSK / WPA-Enterprise |
| Integrity | CRC-32 | MIC |
| Replay protection | None | Sequence counter |
| Key management | None | 4-way handshake |
| Status | Deprecated | Superseded by WPA2/3 |

### WPA2
Uses **AES with CCMP** for encryption (much stronger than RC4/TKIP) and the **4-way handshake** for authentication. Mandatory for Wi-Fi certified devices since about 2006 (not from GfG). Widely supported, but the **KRACK** attack exposed a weakness in the handshake.

### WPA3 (announced January 2018)
- **SAE (Simultaneous Authentication of Equals):** a stronger handshake than WPA2's 4-way handshake; protects against offline password guessing.
- **Individualised encryption:** each device gets its own keys (useful on open networks - "Enhanced Open", not from GfG).
- **Forward secrecy:** even if a key is cracked later, **past traffic cannot be decrypted** (every session key is unique).
- **Dictionary-attack protection:** repeated wrong password attempts are detected and blocked.
- **Wi-Fi Easy Connect:** easier, secure device provisioning (good for IoT).
- Needs updated hardware and software; still being adopted.

| Point | WPA3 | WPA2 |
|---|---|---|
| Encryption | Individualised per device (GCMP in the standard; not from GfG) | AES (CCMP) |
| Authentication | **SAE** | 4-way handshake (PSK) |
| Attack resistance | Resists modern attacks, forward secrecy | KRACK-vulnerable |
| Dictionary attacks | Blocked by design | Possible offline |
| Provisioning | Wi-Fi Easy Connect | Traditional PSK |
| Deployment | Gradual | Widely deployed |

### Personal vs enterprise mode
- **Personal (PSK):** one shared password for all users; used at home.
- **Enterprise (802.1X):** each user has their own login checked by a **RADIUS** server using EAP; used in companies.

### How the 4-way handshake idea works (conceptual)
1. Client and access point (AP) already know the passphrase (never sent over the air).
2. They exchange random numbers and each builds the same session key.
3. They prove to each other they have the key without sending it.
4. Encrypted data starts. (Simplified description; not from GfG.)

### Common attacks and good practice (defensive)
- **Attacks:** eavesdropping, **evil twin** (fake access point with the same name), **deauthentication** attack, KRACK, dictionary/password cracking, rogue access points.
- **Good practice:** use **WPA2/WPA3** with a long, random passphrase; turn off **WPS**; change default router admin password; update firmware; use a separate **guest network**; hide nothing on SSID (hiding SSID and MAC filtering give only weak help); use VPN on public Wi-Fi.

![802.1X EAP authentication chain: a laptop labelled Supplicant on the left, a wireless LAN controller labelled WLC in the middle, and an Authentication server on the right, with arrows running left to right](images/wireless-eap-auth.png)

*Enterprise Wi-Fi authentication has **three roles, not two**, and this is the picture of it. The **supplicant** is the client device, the **authenticator** is the access point or wireless LAN controller, and the **authentication server** (normally **RADIUS**) is what actually decides. The AP merely relays **EAP** messages until the server says yes, then installs the keys — this is **WPA2/WPA3-Enterprise (802.1X)**, where every user has their own credentials. The simpler home mode is **WPA2-Personal (PSK)**, where everyone shares one passphrase and the client and AP run a **4-way handshake** to derive the session keys; capturing that handshake is exactly what lets an attacker run an offline dictionary attack on a weak passphrase. Know the generations in order: **WEP** (RC4, static key, broken), **WPA** (RC4 + TKIP, a stop-gap), **WPA2** (**AES-CCMP**, 4-way handshake) and **WPA3** (replaces the handshake with **SAE**, which resists offline guessing). (Diagram: GeeksforGeeks, "Wireless Security".)*
After the handshake both sides hold the same key and all data over the air is encrypted.

### Common exam traps & quick MCQ facts
- Order of strength: **WEP < WPA < WPA2 < WPA3**.
- WEP = **RC4**, 40/104-bit key + 24-bit IV, CRC-32.
- WPA = **TKIP**, per-packet key, MIC.
- WPA2 = **AES (CCMP)**; weakness **KRACK**.
- WPA3 = **SAE**, forward secrecy, individual encryption.
- WEP year 1999; WPA 2003; WPA3 2018.
- WEP was deprecated because of **IV and key weaknesses**.
- **4-way handshake** is used by WPA and WPA2; SAE replaces it in WPA3.
- Enterprise Wi-Fi uses **802.1X + RADIUS**.
- Evil twin = fake AP with a real network name.

### How to answer the previous questions
This topic has no direct previous question. Likely forms: "Compare WEP, WPA, WPA2, WPA3", "Why is WEP insecure?", "What is the 4-way handshake / SAE?". Use the WEP vs WPA table, then the WPA3 vs WPA2 table, then a closing recommendation (use WPA3, or WPA2-AES at minimum).

*Source (GfG): difference-between-wep-and-wpa, what-is-wpa3-vs-wpa2 — https://www.geeksforgeeks.org/computer-networks/difference-between-wep-and-wpa/ , https://www.geeksforgeeks.org/computer-networks/what-is-wpa3-vs-wpa2/ (the WPA3 page was read via the search summary only). WPA2 year, GCMP, Enhanced Open and the handshake outline are standard knowledge (not from GfG).*

## Spanning Tree Protocol (STP) (0, 0)

**Why it may come in exams:** loops, redundancy and switch topics are common; STP appeared as a passing mention in one congestion question, so a direct question is plausible.

### The problem: loops in a switched network
To get backup, network designers join switches with **redundant links**. But Ethernet frames have **no TTL**, so a frame (especially a **broadcast**) can circle forever. Each loop copies the broadcast again, which eats all bandwidth: a **broadcast storm**. Also the MAC address tables become unstable (MAC flapping). The network can crash within seconds.
- **Analogy:** a ring road with no exit signs; the same car keeps going around and more cars join until traffic jams.

### What STP does
**STP (Spanning Tree Protocol, IEEE 802.1D)** keeps the redundant links but puts some switch ports in a **blocking** state, so the network becomes a loop-free **tree**. One switch is elected **root**, shortest paths to it are calculated and the redundant paths stay in **standby**. If an active link fails, STP recalculates and unblocks a port. (The word "Bridge" is used because STP was invented before switches.)

### Key terms
- **Bridge ID (BID):** **8 bytes = 2-byte priority + 6-byte MAC address**. **Lowest BID wins.** Default priority = **32768**; if priorities tie, the lower MAC wins.
- **Path cost:** a number per link from speed; **faster link = lower cost**. Common classic values (not from GfG): 10 Mbps = 100, 100 Mbps = 19, 1 Gbps = 4, 10 Gbps = 2.
- **BPDU (Bridge Protocol Data Unit):** the message switches exchange; usual is the **Hello BPDU** carrying BID and cost. Sent every **2 s** by default (not from GfG).
- **Root bridge:** the reference switch. **Root port:** a non-root switch's best port toward the root. **Designated port:** the forwarding port of a segment. **Blocked / alternate port:** does not forward.

### How STP works (three steps, GfG)
1. **Elect the root bridge:** every switch first thinks it is the root and sends Hello BPDUs. The one with the **lowest BID** wins. **All ports on the root switch are in forwarding state.**
2. **Choose root ports:** each non-root switch picks the port with the **minimum path cost to the root** as its **root port** (forwarding).
3. **Choose designated ports:** on every segment, the switch with the lowest root cost is the designated switch; its port is the **designated port** (forwarding). **All other working ports are blocked.**

| Port type | State |
|---|---|
| All ports of the root switch | Forwarding |
| Root port of a non-root switch | Forwarding |
| Designated ports | Forwarding |
| All other working ports | Blocking |

### Worked example (three switches, all 100 Mbps)
SW1, SW2, SW3 are joined in a triangle. All have priority 32768; MACs: SW1 = AA, SW2 = BB, SW3 = CC. Each link costs 19.
1. **Root:** priorities tie; lowest MAC = AA, so **SW1 is root**. Both its ports forward.
2. **Root ports:** SW2 reaches SW1 directly (cost 19) or via SW3 (19 + 19 = 38) -> root port = direct link. Same for SW3.
3. **Segment SW2-SW3:** both have root cost 19; tie broken by lower BID -> **SW2** has the designated port. **SW3's port on this segment is blocked.**
Result: the triangle becomes a tree (SW2 - SW1 - SW3). If SW1-SW3 fails, SW3's blocked port moves to forwarding via SW2. (Illustrative example, not from GfG.)

### Port states (classic STP, not from GfG)
**Blocking (20 s) -> Listening (15 s) -> Learning (15 s) -> Forwarding**, plus Disabled. Full convergence takes about **30-50 s** (GfG: up to 32 s for 802.1D; Cisco PVST+ about 50 s).
- Blocking: receives BPDUs only. Listening: processes BPDUs, no MAC learning. Learning: builds the MAC table, no forwarding. Forwarding: normal.

### Types of STP (GfG)

| Protocol | Standard | Trees | Speed | Load balancing | Vendor |
|---|---|---|---|---|---|
| **STP** | IEEE 802.1D | One for the whole network | Slow (up to ~32 s) | No | General |
| **RSTP** | IEEE **802.1w** | One for the whole network | **Fast** | No | General |
| **MSTP** | IEEE **802.1s** | One per **group of VLANs** | Fast | Yes | General |
| **PVST+** | Cisco (802.1D based) | One **per VLAN** | Slow (~50 s) | Yes | Cisco |
| **RPVST+** | Cisco (802.1w based) | One RSTP **per VLAN** | Fast | Yes | Cisco |

**Pros and cons:**
- **STP:** low CPU/memory, simple, wide support; but no load balancing and the path to root may not be best for all destinations.
- **RSTP:** loop prevention, much faster, backward compatible with STP; but more CPU/memory, complex in large networks, no per-VLAN load balancing.
- **MSTP:** groups VLANs and runs RSTP per group; high redundancy, load balancing, lower CPU than per-VLAN; but complex configuration and troubleshooting.
- **PVST+:** separate tree per VLAN, optimum load balancing, less wasted bandwidth; but slow convergence and more CPU/memory.
- **RPVST+:** fast recovery plus per-VLAN load balancing; but higher resource use and limited compatibility with non-Cisco devices.

### STP protection features (Cisco, not from GfG)
- **PortFast:** skip the delay on ports with end devices (PCs).
- **BPDU Guard:** shut a PortFast port that receives a BPDU.
- **Root Guard:** stop a port from becoming a root port (protects the chosen root).
- **Loop Guard / UDLD:** protect against one-way link failures.

### STP vs a loop-free design
Layer-3 routing has a **TTL** field, so loops die out; Layer-2 frames have no TTL, so STP is needed. Link aggregation (LACP) joins parallel links into one logical link so STP sees only one link.

![Spanning Tree Protocol topology: three switches in a triangle, Switch1 with priority 24577 wins the root bridge election and both its ports are marked DP (Designated Port); Switch2 and Switch3 both have priority 34769 and each has a port marked RP (Root Port) facing Switch1, while the link between Switch2 and Switch3 carries the remaining ports](images/stp-root-bridge.jpg)

*Read the election first: **the lowest Bridge ID wins**, and the Bridge ID is **priority followed by MAC address**. Switch1's priority is **24577** against 34769 for the other two, so it becomes the **Root Bridge** — and every port on a root bridge is a **Designated Port (DP)**, always forwarding. Each non-root switch then picks exactly **one Root Port (RP)**, the port with the lowest path cost back to the root. On the remaining link one side becomes designated and the other is **blocked**, which is how STP breaks the physical loop while keeping it available as a standby path. Without STP a Layer 2 loop causes a **broadcast storm**. Classic STP takes about **50 seconds** to converge; **RSTP** is the faster replacement. (Diagram: GeeksforGeeks, "Spanning Tree Protocol in CCNA".)*
The link between SW2 and SW3 would make a loop, so STP blocks one end. It opens again only if another link fails.

### Common exam traps & quick MCQ facts
- STP = **IEEE 802.1D**; RSTP = **802.1w**; MSTP = **802.1s**.
- Purpose: **prevent Layer-2 loops** and broadcast storms.
- Root bridge = **lowest BID** (priority first, then MAC).
- BID = 2-byte priority + 6-byte MAC (8 bytes).
- Faster link = **lower path cost**.
- Blocking ports still receive BPDUs.
- PVST+ and RPVST+ are **Cisco proprietary**; one tree per VLAN.
- Only the **root switch** has all ports forwarding.
- Classic STP is slow (30-50 s); RSTP converges in seconds.
- Ethernet frames have no TTL, which is why loops are dangerous.

### How to answer the previous questions
This topic has no direct previous question. Likely forms: "What is STP? Why is it needed?", "How is the root bridge elected?", "Compare STP, RSTP, PVST+, MSTP". Use: loop problem -> STP idea -> 3 steps -> worked example -> types table -> diagram.

*Source (GfG): working-of-spanning-tree-protocol-stp, types-of-spanning-tree-protocol-stp — https://www.geeksforgeeks.org/working-of-spanning-tree-protocol-stp/ , https://www.geeksforgeeks.org/types-of-spanning-tree-protocol-stp/ . Path-cost values, timers, port-state durations, protection features and the worked example are standard knowledge (not from GfG).*

## Quality of Service (QoS) & Traffic Shaping (0, 0)

**Why it may come in exams:** delay, jitter, VoIP and congestion-control questions already appear.

### Why QoS?
A network carries many kinds of traffic at once. A voice call needs **low delay**; a file download needs **speed and no loss**. **QoS (Quality of Service)** is a set of traffic management and control mechanisms that **give different priority to different applications, users or flows**, or guarantee a performance level (bit rate, delay, jitter, loss) to a flow. It matters most when capacity is not enough, especially for real-time **VoIP, IPTV and video**.
- **Analogy:** an ambulance lane on a busy road. Ambulances (voice) get priority; trucks (file transfer) can wait.

**QoS measures (flow characteristics):** **bandwidth**, **delay (latency)**, **jitter** (variation in delay) and **packet loss** / reliability.

| Application | Needs |
|---|---|
| Voice (VoIP) | Low delay, low jitter; small loss tolerable |
| Video streaming | High bandwidth, low jitter |
| Email, file transfer | No loss; delay unimportant |
| Online gaming | Very low delay |

### How QoS works (GfG mechanisms)
1. **Packet marking / classification:** packets are labelled (voice, video, data) so devices know their priority. Marks: **DSCP** (IP header) and **CoS** (Ethernet 802.1p).
2. **Virtual queues:** separate queues per priority; high-priority traffic goes into a faster queue and may get guaranteed bandwidth.
3. **Bandwidth management:** **shaping** or **policing** keeps each flow within limits so one flow cannot take everything.
- QoS lowers delay and delay variation, which improves call and video quality.

### Congestion and traffic shaping
**Congestion** = too much data at once causing delay, loss or collapse. **Traffic shaping** controls the **amount and rate** of traffic sent into the network. The two main shaping algorithms are **leaky bucket** and **token bucket**.

### Leaky bucket
Incoming packets are stored in a **fixed-size buffer (bucket)** and released at a **constant rate**. If the bucket is full, new packets are **discarded**. It converts bursty input into smooth, uniform output (like a bucket with a small hole at the bottom).
- **Steps (variable-size packets, GfG):** at every clock tick set a counter `n` to the capacity; while `n` > size of the head packet, send the packet and subtract its size; when it no longer fits, wait for the next tick.
- **Worked example 1 (GfG):** `n = 1000`, packets 200, 400, 450.
  - 1000 > 200 -> send 200, n = 800.
  - 800 > 400 -> send 400, n = 400.
  - 400 < 450 -> stop, wait for the next clock tick.
- **Worked example 2 (GfG simulation):** bucket size = 10 packets, input = 4 per cycle, output = 1 per cycle.
  - Cycle 1: buffer = 4. Cycle 2: 3 + 4 = 7. Cycle 3: 6 + 4 = 10 (full).
  - Cycle 4: 9 + 4 = 13 > 10 -> the 4 incoming packets are lost (**packet loss = 4**); buffer = 9 after one packet leaves.
- **Pros:** prevents spikes, smooth predictable flow, simple, predictable bandwidth. **Cons:** handles bursts badly, loses packets when full, **wastes bandwidth** when traffic is low, poor adaptability.
- **Uses:** router/switch traffic shaping, QoS bandwidth control, VoIP, video streaming, legacy ATM networks.

### Token bucket
**Tokens are added at a constant rate `r`** into a bucket up to a maximum capacity **`B`**. A packet can be sent only if enough tokens are available (typically 1 token per byte or per packet) and it **uses** the tokens. During idle time tokens pile up, so a **burst** can be sent fast later, then the rate falls back to `r`.
- **Steps (GfG):** 1) create bucket; 2) refill tokens at rate `r` until full; 3) packet arrives and token availability is checked; 4) if available, remove a token and transmit; 5) if the bucket is empty, **delay or drop** the packet.
- **Parameters:** token = permission unit; `r` = average rate; `B` = maximum burst size.
- **Worked example (GfG):** `r = 5 Mbps`, `B = 10 MB`: after idle time the bucket is full, so the sender can burst **10 MB at once**, then continues at **5 Mbps**.
- **Small example (ours):** `r = 1 token/s`, `B = 4`, 1 token per packet. Bucket is full; 6 packets arrive at t = 0. Four are sent immediately; the other 2 wait: one is sent at t = 1 s and one at t = 2 s. Average rate stays 1 packet/s after the burst.
- **Pros:** allows bursts but controls the long-term average; reduces sudden congestion; tunable; widely used in QoS, shaping and policing. **Cons:** no guarantee of zero loss in heavy congestion; needs buffering and careful tuning of `r` and `B`.
- **Uses:** router/switch QoS, outgoing traffic shaping, ISP bandwidth plans, video bitrate spikes, cloud networking and **API rate limiting**.

### Leaky bucket vs token bucket (GfG)

| Point | Leaky bucket | Token bucket |
|---|---|---|
| What the bucket holds | Packets | Tokens |
| Output | Constant rate (uniform) | Allows bursts up to `B` |
| Token dependency | No | Yes |
| When bucket is full | **Discards packets** | Discards **tokens**, keeps packets |
| Transmission pattern | Continuous at fixed rate | When tokens are available |
| Burst handling | Converts to uniform traffic | Allows faster transmission |
| Flexibility | Rigid | Flexible |

### Other QoS tools
- **Queuing:** FIFO, priority queuing, weighted fair queuing, low-latency queuing (strict priority for voice).
- **Policing:** drops or re-marks traffic above a limit (shaping **buffers** it instead).
- **Congestion avoidance:** **RED** (Random Early Detection) drops a few packets early so TCP slows down.
- **Models:** **best effort** (no guarantee), **IntServ** (reserve resources per flow with RSVP), **DiffServ** (class-based, scalable).
- **QoS vs QoE:** QoS is measured in the network (delay, loss); QoE (Quality of Experience) is how happy the user is.
(Queuing, policing, RED, IntServ/DiffServ notes are standard knowledge, not from the fetched GfG pages.)

![Diagram of the techniques used to implement Quality of Service in a network, covering classification and marking of traffic, queuing and scheduling, and bandwidth shaping and policing](images/qos-implementing.webp)

*QoS exists because a link treats every packet equally by default, yet **a voice packet 200 ms late is useless while a file-download packet 200 ms late is harmless**. The implementation is a pipeline. First **classify and mark** — identify the traffic and stamp it, in IP with a **DSCP** value in the ToS byte (for example **EF, Expedited Forwarding, for voice**). Then **queue and schedule** — put each class in its own queue and serve the high-priority queue first (priority queuing, weighted fair queuing). Finally **shape or police** — shaping buffers traffic that exceeds its rate and releases it smoothly, while **policing simply drops or demotes the excess**. The four parameters being protected are **bandwidth, delay, jitter and packet loss**. (Diagram: GeeksforGeeks, "Quality of Service and Multimedia".)*
Voice packets go into a fast queue and are served first. Normal data waits its turn.

### Common exam traps & quick MCQ facts
- QoS measures: **bandwidth, delay, jitter, packet loss**.
- **Jitter** = variation of delay; it hurts voice and video most.
- **Leaky bucket** = constant output, drops packets when full.
- **Token bucket** = allows bursts; tokens added at rate `r`, capacity `B`.
- Token bucket full -> tokens are discarded, not packets.
- Shaping buffers/delays excess traffic; policing drops it.
- **DSCP** is in the IP header; **DiffServ** uses it.
- **IntServ** reserves resources (RSVP); **DiffServ** is scalable.
- VoIP needs low delay; file transfer needs reliability.
- RED = early random drop for congestion avoidance.

### How to answer the previous questions
This topic has no direct previous question. Likely forms: "What is QoS?", "Explain leaky bucket / token bucket", "Differentiate them", "Numerical: packets and counter". For numericals use the GfG n = 1000 steps; for theory give the comparison table and the diagram.

*Source (GfG): leaky-bucket-algorithm, token-bucket-algorithm, computer-network-quality-of-service-and-multimedia — https://www.geeksforgeeks.org/computer-networks/leaky-bucket-algorithm/ , https://www.geeksforgeeks.org/computer-networks/token-bucket-algorithm/ , https://www.geeksforgeeks.org/computer-networks/computer-network-quality-of-service-and-multimedia/ (QoS page read via search summary only).*

## 5G Architecture, Network Slicing & Edge Computing (0, 0)

**Why it may come in exams:** 5G already appears in MCQ and written questions (launch year, disadvantages, 4G vs 5G); slicing and edge computing are the next-level questions.

### 5G basics
5G is more than a faster 4G. GfG quotes **peak speeds up to 20 Gbps** and average speeds above 100 Mbps (4G max about 1 Gbps), with latency as low as about **1 ms**. It uses **OFDM** over channels of about 100-800 MHz, **C-RAN** (Cloud Radio Access Network) instead of traditional RAN, and a **software-based, cloud-native core** built to the **3GPP** standard. It supports IoT, voice and data together.
- **Three big service types:** eMBB (fast broadband), URLLC (critical, low delay), mMTC (huge number of IoT devices).
- **Key technologies:** new spectrum (low, mid and **mmWave** bands), **massive MIMO** and **beamforming**, many **small cells**, network slicing, edge computing.

### 4G vs 5G (GfG table)

| Feature | 4G | 5G |
|---|---|---|
| Download speed | 1 Gbps max | 2.5 Gbps max (GfG table); peak up to 20 Gbps in theory |
| Upload speed | 500 Mbps max | 1.25 Gbps max |
| RAN | Traditional RAN | **C-RAN** |
| Latency | About tens of ms (not from GfG) | As low as ~1 ms |
| Core | EPC (not from GfG) | Cloud-native service-based core |
GfG itself shows two different speed figures (20 Gbps peak vs 2.5 Gbps in the table), so for exams quote "up to 20 Gbps peak" for 5G and "about 1 Gbps" for 4G.

### 5G system parts
- **UE:** user equipment (phone). **gNB:** the 5G base station. **NG-RAN:** the radio access network (gNBs).
- **Core functions (service-based architecture):** NFs expose services to authorised consumers through standard interfaces.

| Function | Purpose |
|---|---|
| **AMF** | Access and mobility management (not on the fetched page; standard knowledge) |
| **SMF** | Session management (standard knowledge) |
| **UPF** | User-plane path / packet forwarding (standard knowledge) |
| **NRF** (Network Repository Function) | Directory so network functions can find each other |
| **PCF** (Policy Control Function) | Policies and access rules |
| **BSF** (Binding Support Function) | Coordinates multiple PCFs |
| **SCP** (Service Communication Proxy) | Routes traffic, adds reliability and security |
| **NSSF** (Network Slice Selection Function) | Chooses the right slice for a service |
| **UDM / UDR** | User data and authentication credentials |
| **AUSF** | Authenticates the user |
| **NWDAF** | Network data analytics for better experience |
- **NSA vs SA (not from GfG):** **Non-Standalone** uses 5G radio on a 4G core; **Standalone** uses a full 5G core.

### Network slicing
GfG: "Network slicing is a 5G technology that allows the creation of **multiple virtual networks over a single shared physical infrastructure**", each slice customised for latency, bandwidth and reliability.
- **Analogy:** one highway divided into lanes - an ambulance lane (URLLC), a bus lane (eMBB), and a lane for many small scooters (mMTC).

**How it works (three phases):**
1. **Slice creation and planning:** the operator defines the purpose from application needs (bandwidth, latency, reliability, security).
2. **Resource allocation:** spectrum, computing and virtual network functions are assigned to each slice.
3. **Isolation and management:** each slice has its own control and management; a problem in one slice does not hurt others.

**Three slice categories**

| Slice | Meaning | Needs | Examples |
|---|---|---|---|
| **eMBB** | Enhanced Mobile Broadband | Very high data rate | HD video, VR, cloud services |
| **URLLC** | Ultra-Reliable Low-Latency Communication | Very low delay, high reliability | Autonomous cars, industrial automation, remote surgery, telemedicine |
| **mMTC** | Massive Machine-Type Communication | Huge device count, low power | Smart cities, smart farming |

**Use cases:** smart-city traffic and lighting, autonomous vehicles (dedicated low-latency slice), Industry 4.0 smart factories.

| Advantages | Disadvantages |
|---|---|
| Customised resources, better performance | Operational complexity, specialist staff needed |
| Better QoS (low latency, high reliability) | Resource contention if allocation is poor |
| **Multi-tenancy** with secure isolation | Interoperability and privacy challenges |
| Lower operating cost | High upfront investment |
| Dynamic create/modify/scale | Extra signalling |
| Threats contained by isolation | Isolation risks |

### Edge computing (MEC)
**Multi-access Edge Computing** places computing **close to the user or the cell tower** instead of a far-away cloud. Data is processed near where it is created, so delay drops to a few milliseconds.
- **Why:** self-driving cars, AR/VR, factory robots and video analytics cannot wait for a round trip to a distant data centre.
- In 5G, the core can select a **UPF near the edge** so user traffic goes to a **local data network** (local routing; not from GfG).
- **Cloud vs edge:** cloud = central, large, higher latency; edge = local, small, very low latency.
- **Benefits:** low latency, less backbone traffic, better privacy (data stays local). **Limits:** many small sites to manage, limited capacity per site.

### Worked example: choosing a slice
A hospital wants remote surgery (needs about 1 ms latency, 99.999% reliability), a campus wants CCTV streaming (needs 100 Mbps) and a farm wants 10,000 soil sensors. Match: surgery -> **URLLC**, CCTV -> **eMBB**, soil sensors -> **mMTC**. (Illustrative example, not from GfG.)

![5G system architecture: the user plane along the bottom runs UE to RAN to UPF to DN joined by N1, N2, N3 and N6, while the control plane above the dashed line holds NSSF, NEF, NRF, PCF, UDM and AF on a service bus with NSSAAF, AUSF, AMF, SMF and SCP beneath them](images/5gc-sba-architecture.png)

*Follow the bottom row and you have the whole data path: **device (UE) -> RAN (the gNB) -> UPF -> Data Network**. Everything above the dashed line is **control only** and never touches user traffic. Two things make 5G different from 4G here. First, **the UPF can be placed wherever the operator likes** — pull it out to a regional site next to the base station and traffic reaches the Internet from the edge instead of crossing the country, which is **MEC (Multi-access Edge Computing)** and is how 5G reaches ~1 ms latency. Second, the control functions sit on a **common service bus (SBA)** rather than fixed point-to-point links, so a slice can be assembled from whichever functions it needs. (Diagram: GeeksforGeeks, "5G Network Architecture".)*
The same core network is cut into slices, each tuned to a different need. Edge servers near the tower cut the delay.

### Common exam traps & quick MCQ facts
- 5G peak speed **up to 20 Gbps**; latency about **1 ms**.
- 5G RAN = **C-RAN**; core = software-based, cloud-native, **service-based**.
- **eMBB** = broadband; **URLLC** = critical, low delay; **mMTC** = massive IoT.
- Network slicing = many **virtual networks on one physical network**.
- **NSSF** selects slices; **NRF** = directory; **PCF** = policy; **AUSF** = authentication; **UDM** = user data.
- gNB = 5G base station.
- **MEC** = computing near the tower.
- mmWave gives speed but short range (needs small cells).
- Slicing benefits: multi-tenancy and isolation.
- NSA = 5G radio + 4G core; SA = full 5G.

### How to answer the previous questions
This topic has no direct previous question. Likely forms: "What is 5G network slicing?", "Explain eMBB, URLLC, mMTC", "What is edge computing?", "4G vs 5G". Use: definition -> 3 slice types table -> 3 phases -> benefits/challenges -> edge computing -> diagram.

*Source (GfG): network-slicing-in-5g-networks, 5g-network-architecture — https://www.geeksforgeeks.org/computer-networks/network-slicing-in-5g-networks/ , https://www.geeksforgeeks.org/computer-networks/5g-network-architecture/ . AMF/SMF/UPF, NSA/SA, edge-computing details and the worked example are standard knowledge (not from GfG).*

## MPLS (Multiprotocol Label Switching) (0, 0)

**Why it may come in exams:** WAN technologies (SONET, ATM, WDM, VoIP) are already asked; MPLS is the modern WAN core.

### What is MPLS?
**MPLS (Multi-Protocol Label Switching)** is an advanced packet-forwarding technique. Instead of every router searching a big Layer-3 routing table for each IP packet, MPLS attaches a **short, fixed-length label** to packets and routers forward by the label alone. Labels create **pre-defined paths** through the network, giving faster delivery, better **QoS**, simpler **traffic engineering** and better **VPN** support.
- MPLS sits **between Layer 2 (Data Link) and Layer 3 (Network)**, so it is called a **"Layer 2.5" protocol**.
- It is "multi-protocol" because it can carry many protocols (IP, Ethernet, ATM, Frame Relay) as payload.
- **Analogy:** a courier sorts parcels by a colour sticker at the first depot; later depots only read the sticker, not the full address.

### Why MPLS? (motivation)
Traditional IP routing needs a **longest-prefix-match lookup** at every hop. MPLS does a simple **exact-match label lookup**, faster and predictable. It also lets the provider choose paths (traffic engineering) rather than always the shortest path.

### MPLS header (32 bits)
Inserted **between the Layer-2 and Layer-3 headers** (called the "shim" header):

| Field | Bits | Purpose |
|---|---|---|
| **Label** | 20 | Forwarding identifier (0 to 2^20 - 1 = 1,048,575) |
| **EXP** (Experimental) | 3 | QoS / traffic priority |
| **S** (Bottom of Stack) | 1 | 1 = last label in the stack |
| **TTL** | 8 | Decremented each hop; prevents loops |
Total = 20 + 3 + 1 + 8 = **32 bits (4 bytes)**. Labels can be **stacked** for hierarchical routing (e.g. VPN label + transport label).

```
| Layer-2 header | MPLS label(s) 32 bits each | IP header | Data |
```

### Router roles and terms
- **CE (Customer Edge) router:** at the customer's border; talks to the provider's PE router.
- **PE (Provider Edge) router:** at the edge of the provider network; **adds and removes labels**.
- **LSR (Label Switch Router):** core router that understands and switches labels.
  - **Ingress LSR:** receives packets from CE and starts label assignment (**push**).
  - **Intermediate (transit) LSR:** swaps labels (**swap**).
  - **Egress LSR:** ends the MPLS domain and removes the label (**pop**) before sending to CE.
- **LSP (Label Switched Path):** the one-way path a labelled packet follows.
- **FEC (Forwarding Equivalence Class):** a group of packets treated the same way (same label/path).
- **LFIB (Label Forwarding Information Base):** the table mapping incoming label -> outgoing label and interface.
- **LDP (Label Distribution Protocol):** shares labels between neighbouring routers.

### Three label operations
- **Push:** add a label. **Swap:** replace a label with a new one. **Pop:** remove the label.

### Forwarding process (step by step)
1. **Ingress (Push):** the CE sends an IP packet to the PE; the PE decides the FEC from the destination and **pushes** an MPLS header with a label.
2. **Core (Swap):** each intermediate LSR looks **only at the label** in its LFIB, **swaps** it for the next label and forwards.
3. **Egress (Pop):** the egress PE **pops** the header and sends the original IP packet to the destination CE.
Only the edge routers look at the IP header; the core is label-only.

### Worked example (label path)
Source -> Ingress PE -> LSR1 -> LSR2 -> Egress PE -> Destination.

| Router | Incoming label | Operation | Outgoing label |
|---|---|---|---|
| Ingress PE | none (plain IP) | **Push** | 20 |
| LSR1 | 20 | **Swap** | 35 |
| LSR2 | 35 | **Swap** | 47 |
| Egress PE | 47 | **Pop** | none (plain IP) |
(Numbers are illustrative.) Penultimate hop popping (pop one hop earlier) is used in practice (not from GfG).

### MPLS and VPN
GfG: "MPLS can separate traffic of different customers similar to VPNs." But MPLS **does not encrypt** data; it **isolates** customer traffic in separate label-switched paths. A normal VPN (IPsec) encrypts data over the public Internet.

| Point | MPLS VPN | Internet (IPsec) VPN |
|---|---|---|
| Network | Provider's private network | Public Internet |
| Encryption | No (isolation only) | Yes |
| Performance / SLA | Guaranteed, stable, QoS | Best effort |
| Cost | Higher | Lower |
| Set-up | Provider-managed | Self-managed |

### Advantages
- Fast label-based forwarding.
- Supports **multiple protocols**.
- **Traffic engineering** (steer traffic away from busy links).
- **QoS** support (EXP bits).
- Scalable **Layer-3 VPN** support.
- Reliable: TTL loop prevention, fast reroute.

### Disadvantages
- Higher cost than plain IP routing.
- Complex configuration and management.
- **Weaker security** than an encrypted VPN (no encryption).
- Not practical for small networks.

![MPLS network diagram: four customer routers sit outside a cloud labelled MPLS Network containing six routers, all of which are labelled LSR, with the routers at the edge of the cloud identified as Provider's Edge (PE) routers connecting to the customers](images/mpls-network.webp)

*Learn the two router roles from this picture, then the three label actions. **PE (Provider Edge)** routers sit at the border and face the customer; **LSR (Label Switch Router)** routers sit in the core. Now the mechanic: the **ingress PE pushes** a label onto the packet, each **LSR swaps** that label for the next one as it hops along the path, and the **egress PE pops** the label off and delivers a normal IP packet. Because the core routers only read a short label instead of doing a full routing-table lookup, forwarding is fast — MPLS is often called a "layer 2.5" technology since its **32-bit header sits between the Layer 2 and Layer 3 headers**. (Diagram: GeeksforGeeks, "Multi Protocol Label Switching (MPLS)".)*
The label is added once at the entrance, swapped at each hop and removed at the exit.

### Common exam traps & quick MCQ facts
- MPLS = **Layer 2.5** (between Data Link and Network).
- MPLS header = **32 bits**: Label 20, EXP 3, S 1, TTL 8.
- Operations: **Push, Swap, Pop**.
- **PE** adds/removes labels; **LSR** swaps labels; **CE** = customer side.
- Ingress = push; transit = swap; egress = pop.
- **LDP** distributes labels; **LFIB** is the label table.
- MPLS VPN = **no encryption**, only isolation.
- MPLS gives **traffic engineering** and QoS.
- TTL field stops loops.
- Label stack is allowed (S bit marks the bottom).

### How to answer the previous questions
This topic has no direct previous question. Likely forms: "What is MPLS? How does it work?", "Describe the MPLS header", "MPLS vs IP routing", "MPLS VPN". Use: definition + Layer 2.5 -> header table -> roles -> push/swap/pop path table -> advantages/disadvantages.

*Source (GfG): multi-protocol-label-switching-mpls — https://www.geeksforgeeks.org/computer-networks/multi-protocol-label-switching-mpls/ . The worked label table, LFIB/FEC details, penultimate hop popping and the MPLS-vs-IPsec table are standard knowledge (not from GfG).*

## Load Balancing, Proxy & CDN (0, 0)

**Why it may come in exams:** proxy servers, web caching and clustering have already appeared as one-liners.

### Load balancer
A **load balancer** is a networking device or software that **distributes incoming traffic among several backend servers** so no single server is overloaded. Goals: **high availability**, efficient use of servers, high performance and fault tolerance.
- **Analogy:** the manager of a bank hall who sends each customer to the counter with the shortest queue.
- **Algorithms:** **round robin** (servers take turns), **weighted round robin** (stronger server gets more), **least connections** (send to the server with fewest active connections), **IP hash** (same client always goes to the same server; useful for sessions).
- **Layer 4 balancer:** decides by IP address and port (fast). **Layer 7 balancer:** reads HTTP content (URL, cookies, headers) for smarter routing.
- **Health checks:** the balancer tests servers and **stops sending traffic to a dead one** (automatic failover). It can also do **SSL termination**.
- **Examples:** HAProxy, **AWS Elastic Load Balancing**, F5 BIG-IP. Used in clouds, data centres and big web applications.
- **Deployment:** placed between clients and servers.

**Worked example (round robin):** three servers S1, S2, S3 and requests R1-R6 -> R1:S1, R2:S2, R3:S3, R4:S1, R5:S2, R6:S3. If S2 fails a health check, R2 and later go only to S1 and S3. (Example is ours.)

### Proxy server
- **Forward proxy:** sits in front of **users**. It hides user IP addresses, caches pages, filters websites (e.g. school or office filtering) and can log traffic.
- **Reverse proxy:** sits in front of **servers**, between clients and back-end servers; forwards requests by configured rules; clients never see the back-end servers.
  - **Security:** filters malicious traffic, hides server details, DDoS protection, access control.
  - **Performance:** **caches** static content (images, CSS, JavaScript) and sometimes dynamic content, reducing latency and server load.
  - **SSL/TLS termination:** does encryption/decryption so back-end servers are relieved.

### Reverse proxy vs load balancer (GfG)

| Point | Reverse proxy | Load balancer |
|---|---|---|
| Main goal | Security, performance, caching | Traffic distribution, **high availability** |
| Functionality | Intermediary handling requests/responses; caching; SSL termination | Spreads traffic over many servers; health checks |
| Caching | **Yes** (static and some dynamic) | Usually **no** |
| SSL termination | Yes | Can do |
| Security | Access control, DDoS protection | Basic IP whitelisting and firewall rules |
| Placement | In front of web/application servers | Between clients and server farm |
| Examples | Apache HTTP Server, HAProxy | HAProxy, AWS ELB, F5 BIG-IP |
They are complementary and are often used together. A reverse proxy with several back-ends is effectively also a load balancer.

### Forward proxy vs reverse proxy

| Point | Forward proxy | Reverse proxy |
|---|---|---|
| Represents | The **client** | The **server** |
| Hides | User identity / IP | Server identity |
| Typical use | Content filtering, anonymity, caching for users | Protection, caching, load sharing for servers |

### CDN - Content Delivery Network
A **CDN** is "a distributed network of servers designed to improve the **speed, availability, scalability and reliability** of content delivery." **Edge servers** placed in many regions cache and serve content close to users.
- **Without CDN:** every request travels to the origin server -> high latency for far users, slowdown in peak traffic, risk of overload and downtime.
- **With CDN:** requests go to a nearby edge server -> low latency, traffic spread, steady performance in spikes.

**How a CDN works (GfG steps):**
1. The user requests content from a website.
2. The CDN finds the user's location and routes the request to the **nearest edge server**.
3. If the content is **cached** there, it is delivered immediately.
4. If not, the edge server fetches it from the **origin server**, caches it, and delivers it.
5. The cached copy stays at the edge for future requests (until it expires).

**Components:** **edge servers** (cache and deliver), **origin server** (the source), **content distribution nodes** (routing/optimisation), **control plane** (software managing caching, routing, load balancing).

**Content types:** **static** (images, logos, CSS, JavaScript; easy to cache) and **dynamic** (social feeds, login data, weather; generated in real time, cached only briefly).

**CDN types:**
- **Public:** Cloudflare, Akamai, Amazon CloudFront.
- **Private:** Google Cloud CDN, Netflix Open Connect.
- **Peer-to-peer:** BitTorrent, webTorrent.
- **Hybrid:** Microsoft Azure CDN.
- **Push CDN:** content is **pre-uploaded** to servers (KeyCDN, CDN77). **Pull CDN:** content is **fetched on demand** (CloudFront, Cloudflare).

**Applications:** streaming (Netflix, YouTube), e-commerce (Amazon), software updates, online games, APIs for mobile/web apps.

| CDN benefits | CDN challenges |
|---|---|
| Faster load time, lower latency | Extra cost |
| Better user engagement | Technical expertise and tuning needed |
| Handles traffic spikes (scalability) | Careful security configuration |
| Redundancy / reliability | |
| Lower bandwidth cost at origin | |
| Security: DDoS protection, TLS, web firewall | |

### Web caching and clustering
- **Web caching** stores a copy of popular pages closer to the user to save time and bandwidth. Proxy servers, browsers and CDNs all cache.
- **Clustering** = a group of servers working as one system for performance or backup (failover). A load balancer is often the front door of a cluster.

### Load balancer vs CDN
A load balancer spreads requests among servers **in one site (or a few)**; a CDN spreads **content** to many geographically distributed edge servers. CDN is about distance and caching; load balancer is about sharing work.

![Load balancing diagram titled With Load Balancing: five client laptops on the left all send their requests into a single load balancer in the middle, which distributes them outward to Server 1, Server 2, Server 3 and Server 4 on the right](images/load-balancer.webp)

*Every client talks to **one address — the load balancer** — and never knows which server actually answered. That gives three things at once: **scalability** (add Server 5 without telling the clients), **availability** (if Server 2 dies the balancer stops sending it traffic) and **even load**. Common distribution algorithms are **round robin, least connections, weighted round robin and IP hash**; health checks are what let it detect a dead server. A **reverse proxy** sits in the same place but its purpose is caching, TLS termination and hiding the servers, while a **CDN** pushes copies of static content to edge locations near the user. (Diagram: GeeksforGeeks, "What is Load Balancer?".)*
The balancer hands each request to a healthy server so no single server is overloaded.

### Common exam traps & quick MCQ facts
- Load balancer goal = **high availability** and even load.
- Algorithms: round robin, least connections, IP hash, weighted.
- Forward proxy protects the **client**; reverse proxy protects the **server**.
- Reverse proxy **caches**; load balancer usually does not.
- Both can do SSL termination.
- CDN uses **edge servers** near users; **origin server** holds the original.
- **Push CDN** = pre-uploaded; **Pull CDN** = on-demand.
- Examples: Cloudflare, Akamai, CloudFront (public CDNs); HAProxy, AWS ELB, F5 (balancers).
- Static content is cached easily; dynamic content briefly.
- CDN reduces latency, origin load and bandwidth cost.

### How to answer the previous questions
This topic has no direct previous question in its own lists; related one-liners are proxy server, web caching and clustering. Use the forward vs reverse proxy table for "proxy", the CDN steps for "how does a CDN work", and the reverse proxy vs load balancer table for "difference".

*Source (GfG): reverse-proxy-vs-load-balancer, what-is-content-delivery-networkcdn-in-system-design — https://www.geeksforgeeks.org/system-design/reverse-proxy-vs-load-balancer/ , https://www.geeksforgeeks.org/system-design/what-is-content-delivery-networkcdn-in-system-design/ . Algorithm details, forward-proxy table and the round-robin example are standard knowledge (not from GfG).*

## Link Aggregation (LACP) & Switch Port Security (0, 0)

**Why it may come in exams:** switches, MAC addresses, ARP, VLANs and managed switches appear repeatedly.

### Link aggregation and LACP
**Link aggregation** combines several physical Ethernet links into **one logical link**. **LACP (Link Aggregation Control Protocol)** is the **IEEE standard** protocol that **automatically detects and negotiates** this aggregation between connected devices. It raises bandwidth and reliability, and the group looks like a single interface.
- **Analogy:** four narrow lanes merged into one wide road; if one lane is closed, traffic still flows on the other three.
- **LAG (Link Aggregation Group):** the logical bundle.
- **Limits:** up to **16 interfaces** in one group, with a maximum of **8 active** links; the rest are **standby**.
- **Standards:** **IEEE 802.3ad** (original) and **IEEE 802.1AX** (successor, better fault tolerance, used in data centres).
- **Modes:**
  - **Active** - the port sends **LACPDUs** to start and maintain aggregation.
  - **Passive** - the port only **replies** to LACPDUs; a bundle forms only if the other side is **active**.
  - Active-active and active-passive form a bundle; **passive-passive does not**.
- **LACP timers:** **Fast** = LACPDU every **1 s**; **Slow (default)** = every **30 s**. LACP multicast address: **01:80:C2:00:00:02**.
- **Load balancing:** traffic is spread by **hashing** MAC, IP or TCP/UDP port information (per packet, per flow or per socket). A **single flow still uses one link**, so one download will not exceed one link's speed.
- **OSI view (GfG):** L1 combines physical links; L2 groups ports and manages MAC addressing; hashing can use L3/L4 info.

### Benefits and limitations
- **Benefits:** more capacity (four 1 Gbps links = about 4 Gbps total), **automatic failover**, simpler management, cheaper than buying a faster single link. **STP sees the bundle as one link, so no port is blocked** by STP.
- **Limitations:** needs compatible devices and careful configuration; wrong hashing can cause **packet reordering** or uneven use; strict VLAN handling needed; limited port scalability.
- **Applications:** switch uplinks in enterprise LANs, data centres, service-provider WAN bundles, high-availability servers (NIC teaming).

### LACP vs PAgP vs EtherChannel
- **LACP** = open IEEE standard; works across vendors.
- **PAgP (Port Aggregation Protocol)** = **Cisco proprietary**.
- **EtherChannel** = Cisco's name for link aggregation (it can use LACP or PAgP).
(From the earlier GfG search results and standard knowledge.)

### Cisco configuration example (GfG)
```
Switch(config)# interface range fa0/0 - 3
Switch(config-if-range)# channel-group 1 mode active
Switch(config-if-range)# exit
Switch# show etherchannel summary
```
- Line 1: select interfaces fa0/0 to fa0/3. Line 2: put them into bundle 1 with LACP **active** mode. Line 4: verify the bundle.

### Worked example
Two switches are joined by 3 x 1 Gbps links in one LAG.
- Total capacity = 3 Gbps. A single file transfer (one flow) still gets 1 Gbps because its hash picks one link; many flows together can use all 3 Gbps.
- If one link fails, capacity falls to 2 Gbps automatically; no loop and no outage. (Example is ours.)

### Switch port security
**Port security** is a **Layer-2** defence that restricts unauthorised access to switch ports. GfG: "Ethernet LANs are very much vulnerable to attack as the switch ports are open to use by default." It works in two steps:
1. **MAC address limiting** - restrict how many MAC addresses can be learned on a port.
2. **Violation response** - drop traffic or log when an unauthorised device connects.
- It works **on access ports only** (convert the port to access mode first).
- Stops **MAC flooding**, unauthorised devices, rogue switches.

**Violation modes (GfG)**

| Mode | What happens |
|---|---|
| **Protect** | Drops packets from unknown MACs until the count falls below the maximum; **no log** |
| **Restrict** | Drops like Protect **plus** log message, violation counter and **SNMP trap** |
| **Shutdown** | Port goes **err-disabled** immediately; stays down until the admin acts (default mode on Cisco) |
| **Sticky** | **Not a violation mode.** The switch **learns MACs dynamically and saves them** in running config without typing them |

**Configuration (GfG):**
```
S1(config)# interface fa0/1
S1(config-if)# switchport mode access
S1(config-if)# switchport port-security
S1(config-if)# switchport port-security mac-address sticky
S1(config-if)# switchport port-security maximum 2
S1(config-if)# switchport port-security violation shutdown
```
- With maximum 2 and sticky: the **first 2 MACs learned** on the port are stored; a **third** device triggers the configured violation action.
- Static alternative: `switchport port-security mac-address aa.bb.cc.dd.ee.ff`.

### Other port protection features (not from GfG)
- **DHCP snooping:** only trusted ports may send DHCP replies (stops rogue DHCP servers).
- **Dynamic ARP Inspection (DAI):** blocks ARP spoofing.
- **802.1X:** user must authenticate before the port works.
- **BPDU Guard / Root Guard:** protect STP.
- Disable unused ports and put them in an unused VLAN.

![LACP port selection diagram showing several physical switch ports, fa0/0 to fa0/3, bundled together into a single logical link aggregation group LAG 1 between two switches](images/lacp-port-selection.png)

***Link aggregation bundles several physical links into one logical link**, and the picture shows ports fa0/0 to fa0/3 combined into a single group. Two benefits at once: the **bandwidth adds up** (four 1 Gbps links behave as one 4 Gbps pipe) and you get **redundancy** — if one cable fails the group keeps running on the rest, with no spanning-tree reconvergence because the bundle already looks like a single link to STP. The standard protocol is **LACP (IEEE 802.3ad / 802.1AX)**, where ports are set to **active** or **passive** mode; Cisco's proprietary equivalent is **PAgP**, and the general feature name is **EtherChannel**. For the bundle to form, every member port must match in **speed, duplex and VLAN configuration**. (Diagram: GeeksforGeeks, "Link Aggregation Control Protocol (LACP)".)*
Three cables are bundled into one logical link. Traffic is shared between them and continues if one cable fails.

### Common exam traps & quick MCQ facts
- LACP = **IEEE 802.3ad / 802.1AX**; PAgP = Cisco; EtherChannel = Cisco name.
- Max **16** links per group, **8 active**.
- Modes: **Active** starts, **Passive** only replies; **passive-passive fails**.
- LACP fast = 1 s, slow = 30 s (default).
- LACP multicast = 01:80:C2:00:00:02.
- A single flow uses **one** link.
- Port security works only on **access ports**.
- Violation modes: **Protect, Restrict, Shutdown**; sticky is not a mode.
- Shutdown = port disabled until admin re-enables; Restrict = drop + log + SNMP trap.
- Port security stops MAC flooding and unknown devices.

### How to answer the previous questions
This topic has no direct previous question. Likely forms: "What is LACP / link aggregation?", "Explain port security and violation modes", "LACP vs PAgP". Use: definition -> modes/limits -> benefits -> config -> port security table.

*Source (GfG): link-aggregation-control-protocol, port-security-in-computer-network — https://www.geeksforgeeks.org/computer-networks/link-aggregation-control-protocol/ , https://www.geeksforgeeks.org/computer-networks/port-security-in-computer-network/ . PAgP/EtherChannel notes, other protection features and the worked example are standard knowledge (not from GfG).*

## IoT Protocols (MQTT, CoAP, Zigbee, LoRa) (0, 0)

**Why it may come in exams:** IoT already appears in written questions ("What is IoT?", "components of IoT"); protocol-level questions are the next depth level.

### Why special IoT protocols?
Small IoT devices (sensors, wearables) have little **power, memory and bandwidth**. Heavy protocols such as plain HTTP over TCP with big headers are not ideal. So IoT uses **lightweight** protocols: **MQTT, CoAP, Zigbee, HTTP, FTP** and others (GfG IoT page). Both **MQTT and CoAP are application-layer protocols**.

### MQTT - Message Queuing Telemetry Transport
GfG: "a simple, lightweight messaging protocol used to establish communication between multiple devices", designed for IoT devices with **high latency and limited bandwidth**; a perfect protocol for **machine-to-machine (M2M)** communication. It is **TCP-based** and uses the **publish/subscribe** model.
- **Analogy:** a newspaper stand. Writers (publishers) drop articles under a heading (topic); readers (subscribers) take the headings they like. They never meet; the stand (broker) does the work.
- **Publisher:** sends a message on a **topic**. **Subscriber:** receives messages from topics it subscribed to. **Broker:** the central hub that **filters by topic and delivers**; all clients talk **only through the broker**. A broker can handle thousands of clients (depends on implementation).
- **Decoupling:** publisher and subscriber do not know each other, need not run at the same time.
- **Offline subscribers:** the broker **buffers messages** and delivers them when the subscriber returns.
- **Topics:** UTF-8 strings with `/` separators, case-sensitive, e.g. `home/kitchen/table`.
  - **`+` = single-level wildcard:** `home/+/table` matches kitchen, bedroom and living-room tables.
  - **`#` = multi-level wildcard:** `home/groundfloor/#` matches everything on that floor.
- **QoS levels:** **0 = at most once** (fire and forget), **1 = at least once** (may duplicate), **2 = exactly once** (safest, slowest).
- **Features:** **retained messages** (new subscribers instantly get the last message of a topic), **Last Will and Testament (LWT)** (a pre-set message is sent if a client drops unexpectedly), session management, TLS security with username/password or certificates.
- **Ports:** **1883** (unencrypted), **8883** (TLS).
- **Size:** fixed header only **2 bytes**; payload up to **256 MB**.
- **Pros:** one-to-many, many-to-one, many-to-many; bi-directional; tiny packets; low power; quick delivery.
- **Cons:** slower send cycles than CoAP; no built-in encryption (needs TLS); topic-based discovery; hard to scale into a global network.

**Worked example:** a temperature sensor publishes `25` to topic `home/livingroom/temp` (QoS 1). A phone app subscribed to `home/+/temp` receives it through the broker. If the app was offline, the broker keeps the message and delivers it on reconnect. (Example is ours, in the style of the GfG JavaScript sample.)

### CoAP - Constrained Application Protocol
Introduced by the **IETF in 2014** for **constrained environments**. A **web-based, HTTP-like** application protocol that works over **UDP** (port **5683**; not from GfG). Uses **GET, POST, PUT, DELETE**, is **RESTful**, has a **4-byte** header, supports **multicast** (UDP feature) and low overhead. Good for **utility area networks** and LANs.

### CoAP vs MQTT (GfG)

| Basis | CoAP | MQTT |
|---|---|---|
| Full form | Constrained Application Protocol | Message Queuing Telemetry Transport |
| Model | **Request-response** | **Publish-subscribe** |
| Messaging | Asynchronous and synchronous | Asynchronous only |
| Transport | **UDP** | **TCP** |
| Header | **4 bytes** | **2 bytes** |
| RESTful | Yes | No |
| Persistence | Not supported | Supported (live data) |
| Message labelling | Yes | No |
| Use case | Utility area networks | IoT applications |
| Communication | One-to-one | Many-to-many |
| LAN effectiveness | Excellent | Low |

### Wireless links for IoT (not from GfG; general knowledge and web summaries)

| Technology | Range | Speed | Power | Typical use |
|---|---|---|---|---|
| Bluetooth Low Energy | 10-100 m | 1-2 Mbps | Very low | Wearables |
| **Zigbee** (IEEE 802.15.4, mesh) | 10-100 m | up to **250 kbps** | Very low | Smart home, lighting |
| Z-Wave | ~30 m mesh | 100 kbps | Low | Home automation |
| **LoRa / LoRaWAN** | **2-15 km** (city-wide per gateway) | up to ~50 kbps | Very low (battery up to ~10 years) | Farming, smart meters |
| NB-IoT / LTE-M | Cellular | up to ~1 Mbps | Low | City sensors, tracking |
| Wi-Fi | ~50 m | High | Higher | Cameras, appliances |

- **Zigbee:** built on **IEEE 802.15.4** PHY/MAC; adds network layer, application layer and Zigbee Device Objects; **mesh** topology; up to about **65,536** devices; low power, low cost, short range.
- **LoRa vs LoRaWAN:** **LoRa** = physical layer (license-free sub-GHz bands such as 868/915 MHz) for long-range, low-power links; **LoRaWAN** = MAC/upper layer that manages gateways and end nodes. Good for wide-area (smart city, remote farm) where Zigbee's short range is not enough.
- **IPv6 and 6LoWPAN:** IoT needs billions of addresses; **6LoWPAN** squeezes IPv6 into tiny 802.15.4 packets.

### Security issues (defensive view)
Weak default passwords, no updates, open services, **botnets** (e.g. Mirai). Fixes: TLS for MQTT/CoAP (DTLS), strong unique logins, regular firmware updates, network segmentation.

![MQTT publish-subscribe model diagram: publishers send messages on a topic to a central broker, and the broker forwards each message to the clients that have subscribed to that topic](images/mqtt-pub-sub.png)

*The point of publish-subscribe is that **the publisher and the subscriber never know about each other** — they only know the **broker** and the **topic** name. A sensor publishes to a topic such as `home/room1/temperature`; anything subscribed to that topic receives it. This decoupling is why MQTT suits IoT: a sensor can be asleep or offline and the broker will **buffer messages** for it. MQTT runs **over TCP**, is deliberately lightweight for low-bandwidth devices, and offers three **QoS levels — 0 at most once, 1 at least once, 2 exactly once**. Compare with **CoAP**, which is UDP-based and uses a request-response style instead. (Diagram: GeeksforGeeks, "Message Queue Telemetry Transport Protocol (MQTT)".)*
Sensors do not talk to apps directly. They send to the broker, which forwards each message to everyone who subscribed to that topic.

### Common exam traps & quick MCQ facts
- MQTT = **publish/subscribe**, **TCP**, needs a **broker**, header **2 bytes**, ports **1883 / 8883**.
- CoAP = **request/response**, **UDP**, header **4 bytes**, RESTful, introduced by **IETF 2014**.
- MQTT QoS: **0, 1, 2** (at most once, at least once, exactly once).
- Wildcards: **+** one level, **#** many levels.
- **LWT** = message sent when a client disconnects abnormally.
- **Retained message** = last message kept for new subscribers.
- Zigbee = **IEEE 802.15.4**, mesh, 250 kbps; LoRa = long range, low power.
- 6LoWPAN = IPv6 over low-power wireless.
- MQTT has no native encryption (use TLS).
- CoAP is more suited to LAN/utility networks; MQTT to many-to-many M2M.

### How to answer the previous questions
This topic has no direct previous question. Likely forms: "What is MQTT? Explain publish/subscribe", "Difference between MQTT and CoAP", "Protocols used in IoT". Use: definition -> broker/topic/QoS -> comparison table -> wireless link table.

*Source (GfG): introduction-of-message-queue-telemetry-transport-protocol-mqtt, difference-between-coap-and-mqtt-protocols, introduction-to-internet-of-things-iot-set-1 — https://www.geeksforgeeks.org/computer-networks/introduction-of-message-queue-telemetry-transport-protocol-mqtt/ , https://www.geeksforgeeks.org/computer-networks/difference-between-coap-and-mqtt-protocols/ . Zigbee/LoRa/Z-Wave/NB-IoT table, CoAP port 5683 and the worked example are not from GfG (the GfG search returned no Zigbee/LoRa page; figures were taken from general web summaries and standard knowledge - verify).*

## Wireshark & Packet Analysis (0, 0)

**Why it may come in exams:** many questions ask about handshakes, headers, DNS and DHCP, which Wireshark shows directly.

### What is Wireshark?
**Wireshark** is a network **protocol analyzer**. It **captures the packets travelling on a network and shows what is inside them**, like an **X-ray machine** for network communication. It helps you understand traffic flow, find problems and study protocols. Capturing packets is called **packet sniffing**. It is free, open source and runs on Windows, macOS and Linux.
- **Analogy:** a post-office inspector who photographs every envelope passing by and lets you read the address labels and contents (if not encrypted).
- **Key capabilities (GfG):** capture live traffic in **pcap / pcapng** format; detailed packet inspection with powerful filters; troubleshooting, security monitoring and learning.

### How packet capturing works
- Wireshark puts the **network interface card (NIC) into promiscuous mode**, so it sees **all packets on the network segment**, not only those addressed to your PC. (On a switched network you still see only your own, broadcast and multicast traffic unless the port is mirrored - not from GfG.)
- Captured traffic is saved as **`.pcap` or `.pcapng`**.
- Modern Windows uses **Npcap** (Nmap's packet capture library).
- **Steps to capture:** 1) open Wireshark; 2) select the interface (Wi-Fi/Ethernet); 3) click the **shark-fin** Start button (optionally set a capture filter); 4) generate traffic; 5) stop; 6) analyse and save.

### The three panes (analysis views)
1. **Packet List pane:** one line per packet - number, time, source, destination, protocol, length, info.
2. **Packet Details pane:** **layer-by-layer breakdown** of the selected packet (Frame -> Ethernet -> IP -> TCP/UDP -> application).
3. **Packet Bytes pane:** the raw **hexadecimal and ASCII**.
You can see source/destination addresses (IPv4/IPv6), ports and protocol names.

### Capture filters vs display filters

| Point | Capture filter | Display filter |
|---|---|---|
| When applied | **Before/during** capture | **After** capture |
| Effect | Limits what is **recorded** | Limits what is **shown**; data is kept |
| Syntax | BPF style: `host`, `net`, `port` | Wireshark style: `ip.addr ==`, `tcp.port ==` |
| Use | Save space, reduce noise | Explore the captured data |

**Capture filter types (GfG):**

| Type | Purpose | Example |
|---|---|---|
| `host` | Traffic to/from a device | `host 192.168.1.10` |
| `net` | Traffic in a network | `net 192.168.1.0/24`, `src net 10.0.0.0/8` |
| `port` | Traffic on a port | `port 80`, `src port 53`, `dst port 443` |
| Logical operators | Combine conditions | `and`, `or`, `not` |
Example: `host 10.0.0.5 and not port 22`.

**Display filter examples (GfG):**
- `tcp.port == 80` - TCP port 80.
- `ip.addr == 192.168.1.5` - packets from or to that host.
- `tcp.port == 80 or udp.port == 53` - web or DNS traffic.
- `http.request.uri contains "login"` - HTTP requests with "login" in the URI.
- `ip.src == 192.168.0.0/16 and ip.dst == 192.168.0.0/16` - traffic inside the network.
- Also: `dns`, `http`, `icmp`, `arp`, `tcp.flags.syn == 1`.
- **Useful views:** **Follow TCP Stream** (read a whole conversation), **Statistics** (protocol hierarchy, conversations, I/O graph).

### Worked example: reading a TCP handshake
Filter: `tcp.flags.syn == 1 or tcp.flags.ack == 1`. You would see three packets:
1. Client -> Server: **SYN** (seq = x).
2. Server -> Client: **SYN, ACK** (seq = y, ack = x + 1).
3. Client -> Server: **ACK** (ack = y + 1).
Then HTTP data follows. If the SYN is repeated with no SYN-ACK, the server or port may be unreachable or filtered. (Example is ours.)

### What you can see (protocols)
The **TCP 3-way handshake**, **DNS** queries and replies, **DHCP DORA** (Discover, Offer, Request, ACK), **ARP** requests and replies, **ICMP** ping, HTTP requests, TLS handshakes (content encrypted).

### Plugins
Plugins (dissectors) extend Wireshark: deeper insights and custom statistics, support for new or custom protocols, integration with other monitoring tools, better capture-file format handling.

### Applications (GfG)
- Diagnosing network and **Wi-Fi connectivity** problems.
- Monitoring devices for **unusual or malicious traffic**.
- **Testing and debugging** network-enabled applications.
- **Learning** how protocols work.
- **Network forensics** and security investigations.
- Also: finding retransmissions and slow links; checking whether passwords travel in **plain text** over HTTP, FTP or Telnet (not from GfG).

### Related tools (not from GfG)
`tcpdump` (command-line capture), **tshark** (Wireshark's command-line version), NetFlow/sFlow (traffic statistics), SNMP monitors, **nmap** (port scanning).

### Ethics and law
Capture only networks you own or have **written permission** to test. Sniffing other people's traffic is illegal in most countries. Encryption (HTTPS, TLS, VPN) protects against sniffing.

### Wireshark vs tcpdump (quick)

| Point | Wireshark | tcpdump |
|---|---|---|
| Interface | GUI | Command line |
| Decoding | Rich, layer-by-layer | Basic text |
| Best for | Analysis, learning | Quick capture on servers |

![Wireshark capture window showing the three standard panes: the top packet list pane with one row per captured packet, the middle packet details pane showing the protocol layers of the selected packet expanded as a tree, and the bottom packet bytes pane showing the raw hexadecimal and ASCII data](images/wireshark-capture.webp)

*This is the window you are asked to describe. **Top pane — packet list**, one line per packet with time, source, destination and protocol. **Middle pane — packet details**, the selected packet broken open layer by layer (Ethernet, IP, TCP, application), which is the OSI model made visible. **Bottom pane — packet bytes**, the raw hex and ASCII. To capture every packet on the segment and not just your own, the network card must be in **promiscuous mode**, and captures are saved in **.pcap** files. Note the difference: a **capture filter** decides what is recorded in the first place, while a **display filter** only hides what is already recorded. (Screenshot: GeeksforGeeks, "Wireshark - Packet Capturing and Analyzing".)*
The tool copies packets from the wire, applies filters and decodes each layer so a person can read it.

### Common exam traps & quick MCQ facts
- Wireshark = **network protocol analyzer / packet sniffer**.
- NIC in **promiscuous mode** sees all packets on the segment.
- File formats: **.pcap / .pcapng**; library **Npcap**.
- **Capture filter** = before capture; **display filter** = after capture.
- Three panes: **list, details, bytes**.
- Filter `tcp.port == 80` is a **display** filter; `port 80` is a **capture** filter.
- Wireshark can show **plain-text passwords** over unencrypted protocols.
- It shows the TCP handshake, DNS, DHCP, ARP.
- Use only with permission.
- Packet sniffing = "X-ray" for the network.

### How to answer the previous questions
This topic has no direct previous question. Likely forms: "What is Wireshark / packet sniffing?", "Capture vs display filter", "How can you analyse the TCP handshake?". Use: definition -> promiscuous mode -> three panes -> filters table -> uses -> ethics.

*Source (GfG): wireshark-packet-capturing-and-analyzing — https://www.geeksforgeeks.org/computer-networks/wireshark-packet-capturing-and-analyzing/ . Capture steps, switched-network note, handshake and DHCP/ARP details, related tools and the comparison table are standard knowledge (not from GfG).*

## Evolution from Circuit Switching to Packet Core (EPC & 5GC) (for BTCL AM syllabus) (0, 0)

**Why it may come in exams:** this is the backbone topic of the BTCL Assistant Manager (Technical) syllabus. Almost every "which node does what" MCQ comes from the tables in this section.

### The big picture — why the core kept changing
In the beginning a mobile network was built to carry **voice only**. A voice call needs a path that stays reserved from start to finish, so 2G used **circuit switching**: the **MSC (Mobile Switching Centre)** reserved a 64 kbps channel for your call and held it until you hung up. That is simple and gives steady quality, but it wastes the channel whenever nobody is speaking, and it is very bad for data (web browsing is bursty — busy for a moment, idle for a while).

So the core network was rebuilt step by step, and every step moved it further towards **packet switching**, where data is cut into packets and each packet is forwarded independently over a shared link.

| Step | Generation | What changed in the core |
|---|---|---|
| 1 | 2G (GSM) | **Circuit-switched only**. MSC + HLR/VLR carry voice. Data is 9.6 kbps over a circuit. |
| 2 | 2.5G (GPRS) | A **parallel packet core** is bolted on: **SGSN + GGSN**. Voice still goes through the MSC, data now goes through the packet nodes. |
| 3 | 3G (UMTS) | Same two-domain idea, faster radio (WCDMA). CS domain + PS domain side by side. |
| 4 | 4G (LTE / EPC) | The circuit domain is **removed**. The core becomes **all-IP** — even voice is packets (VoLTE). Nodes: MME, S-GW, P-GW, HSS, PCRF. |
| 5 | 4.5G (CUPS) | **Control and User Plane Separation** (3GPP Release 14) splits the gateways into control and user halves. This is the rehearsal for 5G. |
| 6 | 5G (5GC) | The core is broken into many small **network functions** that talk over a web-style **service bus** instead of fixed links. Cloud-native. |

**Analogy for the whole journey:** 2G is like a telephone operator who physically plugs your line into the receiver's line and leaves the plug in. GPRS adds a separate postal service beside the operator for letters (data). LTE closes the switchboard and sends everything by post, including voice. 5GC turns the post office into many small specialist desks that anyone can walk up to and request a service from.

### Stage 2 — the GPRS packet core (2.5G)
GPRS did not replace GSM; it added a **packet-switched data path** next to the circuit-switched voice path.
- **PCU (Packet Control Unit)** sits at the BSC and decides: voice traffic to the MSC, data traffic to the SGSN.
- **SGSN (Serving GPRS Support Node)** is the "MSC for data". It does mobility management (attach/detach, tracking which routing area you are in), authentication, and charging records for data.
- **GGSN (Gateway GPRS Support Node)** is the **gateway to the outside IP world**. It gives the phone an IP address, converts GPRS packets into plain IP packets, and acts like a router/firewall towards the Internet.
- Data path: `Phone -> BTS -> BSC (PCU) -> SGSN -> GGSN -> Internet`

### Stage 4 — EPC, the 4G packet core
In LTE the whole system is called **EPS (Evolved Packet System) = E-UTRAN (radio) + EPC (core)**. The core has only packet nodes.

| Node | Full name | What it does |
|---|---|---|
| **eNodeB** | Evolved Node B | The LTE base station. Unlike GSM there is **no BSC** — the eNodeB schedules users and decides handovers itself, which is why LTE is called a **flat architecture**. |
| **MME** | Mobility Management Entity | **Control plane only — it never touches user data.** Handles attach, authentication (with the HSS), NAS signalling, bearer set-up, tracking areas, paging of idle phones, and choosing the gateways. The "brain". |
| **S-GW** | Serving Gateway | **User plane.** The local **mobility anchor**: when you move from one eNodeB to another the S-GW stays fixed, so the data path does not break. Forwards packets through GTP tunnels. |
| **P-GW** | PDN Gateway | **User plane.** The **exit door to the outside** (Internet, operator services). Allocates the phone's IP address, enforces policy and charging, does packet inspection and lawful intercept. |
| **HSS** | Home Subscriber Server | The subscriber database = **old HLR + AuC merged**, now speaking **Diameter** instead of SS7. |
| **PCRF** | Policy and Charging Rules Function | Decides the QoS and charging rules for each data flow (for example, give VoLTE a guaranteed bit rate). |

**Main EPC interfaces (very common MCQ):**

| Interface | Between | Carries |
|---|---|---|
| **S1-MME** | eNodeB <-> MME | Control signalling (S1-AP) |
| **S1-U** | eNodeB <-> S-GW | User data (GTP-U tunnel) |
| **S11** | MME <-> S-GW | Session control (GTP-C) |
| **S5 / S8** | S-GW <-> P-GW | User data + control. **S5 when both are in the same operator, S8 when roaming** (different operators). |
| **S6a** | MME <-> HSS | Authentication and subscription data, over **Diameter** |
| **Gx** | PCRF <-> P-GW | Policy and charging rules |
| **SGi** | P-GW <-> Internet | Plain IP to the outside network |
| **X2** | eNodeB <-> eNodeB | Direct link between neighbours, used for fast handover |
| **S10** | MME <-> MME | Between two MMEs, used when the phone moves to an area served by a different MME |

**Two protocol names worth memorising:** **GTP-C** carries control messages between core nodes, **GTP-U** carries the user's actual data inside a tunnel.

![Functional architecture of the EPS network — UE, E-UTRAN (eNodeB, X2) and EPC (MME, SGW, PGW, HSS, PCRF) with the LTE-Uu, S1-MME, S1-U, S6a, S10, S11, S5, Gx and SGi interfaces](images/epc-eps-architecture.png)

*EPS = E-UTRAN + EPC. Note the dashed boxes: the left one is the radio side, the right one is the core. Trace the two paths with your finger — control goes eNodeB -> S1-MME -> MME -> S11 -> SGW, and user data goes eNodeB -> S1-U -> SGW -> S5 -> PGW -> SGi -> Internet. (Diagram: TELCOMA Certifications, via TelecomTrainer, "Understanding the Functional Architecture of the EPS Network in LTE".)*

### Stage 5 — CUPS (the bridge to 5G)
Up to Release 13 control and data sat inside the same box, so to add capacity you had to add whole nodes, and you could not push the data path close to the user. **CUPS (Release 14)** split the gateways into a control part and a user part (P-GW-C / P-GW-U, S-GW-C / S-GW-U). Now each part scales separately and the user part can sit at the network edge. 5G simply makes this split permanent.

### Stage 6 — 5GC, the 5G core
The 5G core is **not** a set of big boxes. It is a set of small **Network Functions (NFs)**, each offering its services through a web-style API. This design is called **SBA (Service Based Architecture)**: GfG states that network functions offer services to authorised consumers through service-based interfaces, and each service is made of procedures. The NFs talk over **HTTP/2 with JSON**, the same technology web servers use — not old point-to-point telecom links.

| NF | Full name | What it does (and the 4G node it replaces) |
|---|---|---|
| **gNodeB** | Next-generation Node B | The 5G base station |
| **AMF** | Access and Mobility Management Function | Registration, connection, mobility, paging — the **MME's control role** |
| **SMF** | Session Management Function | Creates and manages PDU sessions, allocates IP, controls the UPF — the **control half of S-GW/P-GW** |
| **UPF** | User Plane Function | Forwards all user packets, enforces policy, connects to data networks — the **user half of S-GW + P-GW**. Note: **5GC has no S-GW at all.** |
| **AUSF** | Authentication Server Function | Runs authentication (the old **AuC** role). The AMF selects the AUSF during registration. |
| **UDM** | Unified Data Management | Manages subscriber identity, keys and access |
| **UDR** | Unified Data Repository | **Stores** the subscriber data that UDM uses. UDM is the stateless front desk, UDR is the filing cabinet. |
| **PCF** | Policy Control Function | Policy and charging rules — replaces **PCRF** |
| **NRF** | Network Repository Function | The **directory**: every NF registers here, and other NFs look here to discover it |
| **NSSF** | Network Slice Selection Function | Picks which **network slice** serves the user |
| **NEF** | Network Exposure Function | Safely exposes network capability to outside applications |
| **AF** | Application Function | An application (operator's own or a trusted third party) that asks the network for special treatment, for example low latency for a game |
| **NSSAAF** | Network Slice Specific Authentication and Authorization Function | Extra authentication when a particular slice needs it |
| **NWDAF** | Network Data Analytics Function | Analyses network data to improve performance and user experience |
| **SCP** | Service Communication Proxy | Routes traffic between NFs and adds reliability |
| **BSF** | Binding Support Function | Helps several PCFs work together |
| **SIDF** | Subscription Identifier De-concealing Function | Part of UDM; decrypts the hidden subscriber identity (SUCI back to SUPI) |

**Main 5GC interfaces (called reference points N1–N6):**

| Interface | Between | Carries |
|---|---|---|
| **N1** | UE <-> AMF | NAS signalling from the phone |
| **N2** | gNodeB <-> AMF | RAN control signalling (NG-AP) — replaces S1-MME |
| **N3** | gNodeB <-> UPF | User data (GTP-U) — replaces S1-U |
| **N4** | SMF <-> UPF | Control of the user plane, using the **PFCP** protocol |
| **N6** | UPF <-> Data Network | Plain IP to the Internet — replaces SGi |
| **N9** | UPF <-> UPF | Between two user-plane functions |
| **N11** | AMF <-> SMF | Session request signalling |
| **N26** | MME <-> AMF | **Interworking** so a session can move between EPC and 5GC |

### 4G EPC vs 5G 5GC — the comparison that gets asked

| Point | EPC (4G) | 5GC (5G) |
|---|---|---|
| Design style | A few large monolithic nodes | Many small **network functions** |
| How nodes talk | Fixed point-to-point interfaces (Diameter, GTP-C) | **Service bus, HTTP/2 + JSON REST APIs** |
| Control/user split | Combined (until CUPS) | **Fully separated** by design |
| Subscriber database | HSS | **UDM + UDR** split, with **AUSF** for authentication |
| Mobility anchor | S-GW | **UPF** |
| Gateways | S-GW + P-GW | **UPF only** (no S-GW) |
| Where it runs | Mostly dedicated telecom hardware | **Cloud-native**, containers, can sit at the edge |
| Slicing | Not supported | **Native network slicing** (NSSF) |
| Scaling | Add a whole node | Scale one function only |
| Access types | 3GPP radio access | Also **non-3GPP access** (for example fixed line, Wi-Fi) |

### NSA vs SA (a favourite trick question)
- **NSA (Non-Standalone):** the 5G radio (gNodeB) is used for speed, but the **control plane still runs on the LTE eNodeB and the EPC core**. This is how almost every operator launched 5G first, because it is cheap and quick.
- **SA (Standalone):** a real 5G core (5GC) with gNodeB only. Only SA gives true low latency, network slicing and edge computing.

![5G core service-based architecture — control plane functions NSSF, NEF, NRF, PCF, UDM, AF on the service bus with Nnssf, Nnef, Nnrf, Npcf, Nudm, Naf interfaces, second row NSSAAF, AUSF, AMF, SMF, SCP, and the user plane showing UE, RAN, UPF and DN linked by N1, N2, N3, N4 and N6](images/5gc-sba-architecture.png)

*Read this diagram in two halves. **Above the dashed line** is the control plane: every network function hangs off one common bus, and each one's own interface is simply the letter **N** plus its name in small letters (**Namf** for AMF, **Nsmf** for SMF, **Nudm** for UDM, and so on) — that is what "service-based" means. **Below the dashed line** is the user plane, and it is remarkably short: **UE -> RAN -> UPF -> DN**, joined by **N3** and **N6**, with **N1** and **N2** carrying signalling up to the AMF and **N4** letting the SMF steer the UPF. Control messages climb to AMF and SMF; the user's real traffic goes straight through the UPF to the Internet. That is why the 5G data path is called **flat**. (Diagram: GeeksforGeeks, "5G Network Architecture".)*

### Common exam traps & quick MCQ facts
- Circuit switching reserves a path; packet switching shares the link. **2G = circuit, GPRS onward = packet, LTE = all-IP.**
- **MME is control plane only** — it never carries user data. User data goes S-GW then P-GW.
- **S-GW** = mobility anchor (inside the network); **P-GW** = gateway to the outside and the node that gives the **IP address**.
- **S5 = non-roaming, S8 = roaming** (same S-GW to P-GW link).
- **S6a** is MME to HSS and runs **Diameter**. HSS = HLR + AuC, Diameter-based; HLR was SS7/MAP-based.
- EPC has **no MSC** and no circuit-switched domain.
- In 5GC: **MME becomes AMF (mobility) + SMF (session)**; **S-GW + P-GW become UPF**; **HSS becomes UDM + UDR + AUSF**; **PCRF becomes PCF**.
- **5GC has no S-GW.**
- 5GC transport = **HTTP/2 + JSON (SBA)**; EPC = Diameter and GTP.
- **N2 = gNB to AMF**, **N3 = gNB to UPF (user data)**, **N4 = SMF to UPF (PFCP)**, **N6 = UPF to Internet**.
- **NRF** = where network functions discover each other. **NSSF** = slice selection. **NWDAF** = analytics. **SIDF** = SUCI decryption.
- **GTP-U** carries user data; **GTP-C** carries control.
- **CUPS = Release 14**, the control/user plane split before 5G.
- **NSA uses the 4G core; SA uses the 5G core.**
- **N26** is the EPC to 5GC interworking interface.

### How to answer the previous questions
This topic has no direct previous question in the bank yet, but the BTCL AM (Technical) syllabus names it three times (packet-switched mobile networks, packet switching and call control, and evolution from circuit switching to packet core). Likely MCQ forms: "Which node allocates the IP address?" (P-GW / UPF), "MME belongs to which plane?" (control), "Which 5G function replaces the MME?" (AMF), "Which interface connects gNB and UPF?" (N3). For a written answer use: why the core evolved -> the six-step table -> EPC node table -> 5GC node table -> EPC vs 5GC comparison -> NSA vs SA.

*Source (GfG): 5g-network-architecture (service-based architecture statement, and the NRF, PCF, BSF, SCP, NSSF, UDM/UDR, AUSF, NWDAF descriptions), 4g-to-5g-transformation — https://www.geeksforgeeks.org/computer-networks/5g-network-architecture/ , https://www.geeksforgeeks.org/computer-networks/4g-to-5g-transformation/ . GfG has no article on the EPC itself, so the EPC node/interface tables and the EPC-to-5GC mapping come from the best available internet sources: Nick vs Networking "5GC for EPC Folks" — https://nickvsnetworking.com/5gc-for-epc-folks-control-plane-signalling/ , RF Essentials 5G Core glossary — https://rfessentials.com/resources/rf-glossary/5g-core/ , and Lund University mobile-core lecture notes — https://www.eit.lth.se/fileadmin/eit/courses/eitp30/Lp1-2022/L-MobileCore.pdf . The authoritative specifications are 3GPP TS 23.401 (EPC) and TS 23.501 (5GC).*

## Call Flow, Session Management & Mobility Control (for BTCL AM syllabus) (0, 0)

**Why it may come in exams:** the BTCL AM (Technical) syllabus asks for this by name. Questions are usually "which message comes first", "which node pages the phone", or "which handover type is faster".

### Three jobs that must happen before you can use your phone
1. **Attach / Registration** — the phone tells the network "I am here, let me in", the network checks who it is, and gives it an IP address.
2. **Session management** — the network builds a pipe (bearer or PDU session) with the right quality for the service you use.
3. **Mobility control** — while you move, the network keeps track of where you are and moves your connection from tower to tower without dropping it.

### A. Mobile-originated call in GSM (the classic exam flow)
1. The phone asks for a channel on the **RACH** (Random Access Channel).
2. The network answers on **AGCH** and gives a signalling channel (**SDCCH**).
3. On the SDCCH the phone does **authentication, ciphering and the call set-up request**.
4. The **MSC** checks the subscriber's data in the **VLR** (is this service allowed?).
5. The MSC routes the call out towards the PSTN or another mobile.
6. A **traffic channel (TCH)** is assigned and voice starts flowing.

### B. Mobile-terminated (incoming) call in GSM
GfG gives this flow directly:
1. The **country code of the dialled number** is used to find the receiver's location and the MSC the subscriber belongs to.
2. The **HLR keeps track of which MSC/VLR the phone is visiting**, which makes authentication easier.
3. The MSC generates a temporary **MSRN (Mobile Station Roaming Number)** so the call can be routed to the correct MSC.
4. The MSC **pages all the BSCs**, and each BSC pages its BTSs.
5. A **radio channel is established** between the phone and the BTS.
6. The phone replies to the MSC, the MSC starts call encoding and sends a call confirmation, and the phone **rings**.

The **GMSC (Gateway MSC)** is the node that receives the call from outside and asks the HLR where the subscriber is; the HLR answers with the MSRN.

### C. LTE Attach procedure (the most important flow to memorise)
| Step | What happens |
|---|---|
| 1 | **Random access.** The phone picks one of the **64 RACH preambles** in the cell. The eNodeB replies with a Random Access Response and a temporary **C-RNTI**. |
| 2 | **RRC connection** is set up between phone and eNodeB. |
| 3 | **Attach Request** (a NAS message containing the **IMSI** and the PLMN id) goes to the eNodeB, which forwards it to the **MME**. |
| 4 | **Authentication.** The MME fetches authentication vectors from the **HSS over S6a** and runs **EPS-AKA** with the phone. |
| 5 | **Security set-up.** NAS ciphering and integrity protection are switched on. |
| 6 | **Session creation.** The MME asks the **S-GW** to create a GTP tunnel; the S-GW forwards a Create Session Request to the **P-GW**, which makes an EPS bearer context entry, allocates the **IP address** and generates a Charging Id. |
| 7 | **Default bearer activation.** The MME sends the eNodeB an Initial Context Setup Request containing the **QCI** and the maximum uplink/downlink bit rate, together with NAS Attach Accept. The eNodeB sets up radio resources from that QoS information. |
| 8 | **Attach Complete.** The phone confirms, the MME sends a Modify Bearer Request to the S-GW, and user data can flow. |

**Memory hook for the order:** *Random access -> RRC -> Attach Request -> Authenticate -> Secure -> Create Session -> Bearer -> Complete.*

### D. 5G Registration procedure (same idea, new names)
1. The phone sends a **Registration Request** to the **AMF** over **N1** (through the gNodeB over N2). Instead of a plain IMSI it sends a **SUCI**, the encrypted form of its permanent identity.
2. The AMF selects an **AUSF**; the **UDM/SIDF** decrypts the SUCI into the **SUPI**.
3. **5G-AKA** authentication runs, keys are derived, security is switched on.
4. The AMF assigns a **5G-GUTI** (a temporary identity used from now on).
5. For data the phone asks for a **PDU Session Establishment**. The AMF picks an **SMF** (over N11); the SMF picks a **UPF** (over N4 using PFCP) and allocates the IP address.
6. User traffic now flows gNodeB -> UPF (N3) -> Internet (N6).

**One-line difference:** in LTE the phone's first message carries the IMSI in the clear; in 5G it carries the **encrypted SUCI**, which is the main privacy improvement.

### E. Session management — bearers and QoS
A **bearer** is a logical pipe with an agreed quality between the phone and the gateway. In 5G the same idea is called a **PDU session** with **QoS flows**.

| Type | Meaning |
|---|---|
| **Default bearer** | Created during attach and kept for the whole time you are attached. **Non-GBR** (no guaranteed bit rate) — best-effort, used for general Internet traffic. |
| **Dedicated bearer** | Created on demand for a service that needs special treatment, for example VoLTE voice or video streaming. Can be **GBR** (guaranteed bit rate). |

- **QCI (QoS Class Identifier)** in LTE is a number that tells the network the priority, delay budget and loss rate for that bearer. **QCI 1 = IMS voice (GBR)**, **QCI 9 = general best-effort data (non-GBR)**.
- In 5G the same number is called **5QI (5G QoS Identifier)**.
- **APN-AMBR** limits the total bit rate of all non-GBR bearers for one APN; the subscription data in the HSS carries the **EPS subscribed QoS profile** and the subscribed APN-AMBR.
- **APN (Access Point Name)** in LTE names which external network the P-GW should connect you to (internet, MMS, operator service). In 5G the equivalent is the **DNN (Data Network Name)**.

### F. Mobility control — idle mode (location management)
When your phone is not actively sending data it goes to **idle mode** to save battery. The network then does not know your exact cell, only a bigger area.

| Term | Meaning |
|---|---|
| **Location Area (LA)** | 2G/3G grouping of cells, tracked by the VLR |
| **Routing Area (RA)** | GPRS equivalent for packet data, tracked by the SGSN |
| **Tracking Area (TA)** | LTE grouping of cells. While idle, the network knows the phone only at **TA level, not cell level**. |
| **TAI list** | The list of tracking areas the phone may roam inside **without** reporting |
| **TAU (Tracking Area Update)** | Sent when the phone leaves its TAI list, or periodically |
| **Paging** | When downlink data arrives for an idle phone, the network broadcasts a paging message **across the whole tracking area** to wake it up. The phone wakes at fixed intervals to check for pages. |

**The trade-off that gets asked:** a **small** TA list means the phone must do TAU often (more signalling from the phone, battery drain). A **large** TA list reduces TAU, but paging must then be broadcast over a bigger area, so the network signalling load goes up. Without tracking areas the MME would have to page the entire network.

**Mobility states in LTE:** **EMM-Registered / EMM-Deregistered** (is the phone attached?) and **ECM-Idle / ECM-Connected** (is there an active signalling connection?).

### G. Mobility control — connected mode (handover)
**Handover (handoff)** = moving an ongoing call or data session from one base station to another as the user moves, without the user noticing. The network watches the signal falling in the old cell and rising in the new one, then switches.

| Handover type | Path | Note |
|---|---|---|
| **X2 handover** (LTE) | eNodeB talks **directly** to the neighbour eNodeB over **X2** | **Faster**, the usual case; core is only told afterwards |
| **S1 handover** (LTE) | Goes **through the MME** | Used when there is no X2 link between the two eNodeBs |
| **Xn handover** (5G) | gNodeB to gNodeB directly | 5G equivalent of X2 |
| **N2 handover** (5G) | Through the AMF | 5G equivalent of S1 |
| **Hard handover** | Old link is **broken before** the new one is made ("break before make") | GSM, LTE |
| **Soft handover** | Phone talks to **two base stations at once** during the move ("make before break") | **CDMA / 3G only** |
| **Intra-frequency / inter-frequency** | Same carrier frequency or a different one | — |
| **Intra-RAT / inter-RAT** | Inside one technology, or between technologies (LTE to 3G) | — |

- **Mobility anchor:** the node that stays fixed so the data path survives the move — **S-GW in LTE**, **UPF in 5G**, **GGSN in GPRS**.
- GfG adds the general wireless view: **roaming** is the ability to keep wireless connectivity while moving between access points in an area, and **handover protocols** provide a smooth transition between access points without interruption.
- **Mobile IP** solves the same problem at the IP layer: a **home agent** and **foreign agent** keep the phone reachable at its **home address** while it uses a temporary **care-of address**, giving very small packet loss and low latency during handover.

### H. Voice in an all-IP network (call control)
Because LTE removed the circuit-switched domain, voice needed a new answer:
- **CSFB (Circuit Switched Fallback):** when you make a call, the phone **drops back to 2G/3G** for voice and returns to LTE afterwards. Simple but slow to set up calls.
- **VoLTE (Voice over LTE):** voice is carried as IP packets on a **dedicated GBR bearer with QCI 1**, controlled by **IMS**. Call set-up is fast and voice quality is higher.
- **SRVCC (Single Radio Voice Call Continuity):** if you walk out of LTE coverage **during** a VoLTE call, SRVCC hands the live call over to the 2G/3G circuit network so it does not drop.
- **VoNR (Voice over New Radio):** the same idea on 5G SA.

### The LTE attach as a message ladder
No freely licensed picture of this flow was available, so here it is drawn as a sequence. The three blocks match the three phases used in the standard references: **RRC connection establishment**, then **attach and authentication**, then **default bearer setup**.

```
  UE        eNodeB       MME        HSS       S-GW       P-GW
   |           |          |          |          |          |
   |--1 RACH-->|          |          |          |          |   random access preamble
   |<--2 RAR---|          |          |          |          |   + C-RNTI assigned
   |--3 RRC--->|          |          |          |          |   RRC connection setup
   |                      |          |          |          |
   |--4 Attach Request--->|          |          |          |   NAS, carries IMSI
   |                      |--5 Auth->|          |          |   S6a / Diameter
   |                      |<-6 vectors          |          |
   |<--7 Auth + NAS ------|          |          |          |   EPS-AKA, then ciphering
   |     Security Mode    |          |          |          |
   |                      |--8 Update Location->|          |   subscription + QoS profile
   |                      |          |          |          |
   |                      |--9 Create Session-->|          |   S11, GTP-C
   |                      |          |          |--10 CS-->|   S5/S8
   |                      |          |          |<-11 resp-|   IP address + Charging Id
   |                      |<--12 Create Session Response---|
   |           |<-13 Initial Context Setup + Attach Accept |   carries QCI, bit rates
   |<-14 RRC---|          |          |          |          |   radio bearers configured
   |  Reconfiguration     |          |          |          |
   |--15 Attach Complete->|          |          |          |
   |                      |--16 Modify Bearer-->|          |   USER DATA NOW FLOWS
```

**The four phases of an LTE attach**, which is how the 16 steps are remembered:

| Steps | Phase | What is achieved |
|---|---|---|
| **1-3** | **Random access and RRC setup** | the UE gets a radio channel and a **C-RNTI** |
| **4-8** | **Authentication and identification** | **EPS-AKA** mutual authentication against the **HSS**, then NAS security; the MME fetches the **subscription and QoS profile** |
| **9-12** | **Session / bearer creation in the core** | the **S-GW and P-GW** build the GTP tunnels and the **P-GW allocates the UE its IP address** |
| **13-16** | **Radio bearer setup and completion** | radio resources configured with the right **QCI**, then **user data flows** |

**The elements to be able to name:** **eNodeB** is the base station; **MME** is the
control-plane brain (authentication, mobility, bearer management) and **handles no user
data at all**; **HSS** is the subscriber database holding the **IMSI** and keys; the
**S-GW** anchors the user plane during handovers; and the **P-GW** is the gateway to the
outside world, which **assigns the IP address** and applies charging and policy.

**Note where the IP address appears — step 11, from the P-GW** — and that **user traffic
only begins at step 16**; everything before it is signalling. In **5G** the same roles are
renamed: **gNB**, **AMF** (mobility), **SMF** (session), **UPF** (user plane) and
**UDM** (subscriber data).

**Read it top to bottom once, then cover the right half and try to name the next message.** The three things to remember are: the **IMSI travels in step 4**, the **IP address is born in step 11 at the P-GW**, and **data cannot flow until step 16**.

### Common exam traps & quick MCQ facts
- First uplink message of any connection = on the **RACH**. LTE has **64 RACH preambles**.
- The **Attach Request** goes to the **MME**; in 5G the **Registration Request** goes to the **AMF**.
- The **IP address** is given by the **P-GW** (LTE) or **UPF** (5G), never by the MME/AMF.
- **Default bearer = non-GBR**, created at attach. **Dedicated bearer** can be **GBR**, created on demand.
- **QCI 1 = IMS voice**, **QCI 9 = default data**. In 5G the name is **5QI**.
- **APN** (LTE) = **DNN** (5G).
- In idle mode the network knows the phone at **tracking area level, not cell level**.
- **Paging** is done over the **whole tracking area**.
- **TAU** happens when the phone leaves its **TAI list**, or periodically.
- **X2/Xn handover is faster** than S1/N2 because it skips the core.
- **CDMA uses soft handover ("make before break"); GSM/LTE use hard handover ("break before make").**
- Mobility anchor: **GGSN (GPRS) -> S-GW (LTE) -> UPF (5G)**.
- **MSRN** is the temporary number used to route an incoming GSM call to the right MSC.
- Voice on LTE: **CSFB** (fall back before the call), **VoLTE** (IMS over LTE), **SRVCC** (hand a live call down to 2G/3G), **VoNR** (voice on 5G).

### How to answer the previous questions
This topic has no direct previous question in the bank. The nearest existing material is the "Handoff (handover)" part of the Cellular Networks topic. Likely MCQ forms: "Which node pages the UE?", "What is the first message in LTE attach?", "Which handover is faster, X2 or S1?", "What is QCI 1 used for?". For a written answer use: three jobs (attach, session, mobility) -> LTE attach table -> bearer and QCI table -> tracking area and paging -> handover table -> CSFB/VoLTE/SRVCC.

*Source (GfG): how-incoming-calls-to-a-mobile-phone-are-handled-in-gsm (the six-step mobile-terminated flow and the HLR/MSRN roles), how-gsm-works (RACH, AGCH, SDCCH, SACCH, FACCH channel roles), wireless-network-roaming-and-handover-protocols (roaming and handover definitions), mobile-ip-and-network-mobility-protocols (Mobile IP, home/foreign agent, low handover loss), technical-challenges-of-mobile-computing (location management) — https://www.geeksforgeeks.org/how-incoming-calls-to-a-mobile-phone-are-handled-in-gsm/ , https://www.geeksforgeeks.org/computer-networks/how-gsm-works/ , https://www.geeksforgeeks.org/computer-networks/wireless-network-roaming-and-handover-protocols/ , https://www.geeksforgeeks.org/computer-networks/mobile-ip-and-network-mobility-protocols/ , https://www.geeksforgeeks.org/computer-networks/technical-challenges-of-mobile-computing/ . GfG has no LTE attach or 5G registration article, so those flows come from the best internet sources: EventHelix LTE attach call flow — https://www.eventhelix.com/lte/attach/lte-attach.pdf , RCR Wireless LTE attach walk-through — https://rcrwireless.com/20140509/fundamentals/lte-attach-procedure , Netmanias LTE tracking area and TAU — https://netmanias.com/en/post/blog/5930/lte-tau/lte-tracking-area-ta-and-tracking-area-update-tau , TelecomTrainer LTE paging — https://www.telecomtrainer.com/how-does-lte-handle-the-paging-mechanism-to-notify-ues-of-incoming-calls-or-messages . Authoritative specs: 3GPP TS 23.401 and TS 24.301 (LTE), TS 23.502 (5G procedures).*

## IMS Architecture for Voice & Multimedia Switching (for BTCL AM syllabus) (0, 0)

**Why it may come in exams:** named directly in the BTCL AM (Technical) syllabus. The classic MCQ is "which CSCF is the first point of contact?" — the answer is **P-CSCF**.

### What is IMS?
**IMS = IP Multimedia Subsystem.** It is a **standardised framework made by 3GPP** for delivering multimedia services (voice, video, messaging, presence) **over IP**, across both fixed and mobile networks. Its key idea is that it **separates control, session and media functions**, which makes the network modular, flexible and ready for the cloud.

**Why it was needed:** when LTE removed the circuit-switched domain, there was no MSC left to set up a voice call. IMS is the replacement "switchboard", but it works on IP and it is **access independent** — the same IMS core serves a call whether you arrive over LTE, 5G, Wi-Fi or fixed broadband. That is why one IMS gives you **VoLTE, VoWiFi, VoNR and RCS** all at once.

**Analogy:** think of IMS as the receptionist, switchboard and operator of a large office, sitting on top of a plain IP network. The IP network only moves packets; IMS decides who is calling whom, whether they are allowed, which services apply, and where the media should flow.

### The three layers
| Layer | Also called | What sits there |
|---|---|---|
| **Access / Transport layer** | Connectivity layer | The access network (LTE, 5G NR, Wi-Fi, fixed broadband) plus media gateways. Connects the user and converts media. |
| **Control layer** | Session layer | The **CSCFs**, **HSS** and **SBC**. Does session control, signalling, authentication and policy. **This is the heart of IMS.** |
| **Application / Service layer** | Service layer | **Application servers** such as **MTAS/TAS** and the **MRF**. Provides the actual features (call forwarding, conferencing, announcements). |

### The three CSCFs — the exam favourite
**CSCF = Call Session Control Function.** It is a SIP server, and there are three kinds. Remembering which is which is worth several marks.

| CSCF | Full name | Role | Memory hook |
|---|---|---|---|
| **P-CSCF** | **Proxy** CSCF | The **first point of contact** for the user's phone inside IMS. It is a **stateful SIP proxy** for all messages going to and from that phone, is allocated at registration and **does not change for the whole registration**. It applies **IPSec security and QoS policy** and stops unauthorised access to the IMS core. | **P = Phone's door** |
| **I-CSCF** | **Interrogating** CSCF | The **entry point from outside** (other IMS networks, or the incoming side of the home network). It is a **stateless SIP proxy**. Its main job is to **query the HSS** (over Diameter) and **find/select which S-CSCF** should serve this user, then forward the message there. | **I = Information desk, asks the HSS** |
| **S-CSCF** | **Serving** CSCF | The **central node of the signalling plane**. Acts as the **SIP registrar**: it registers users and keeps the binding between the public user identity and the user profile. Downloads the **service profile** from the HSS and decides **which application servers** a SIP request must be routed through. | **S = Serves the subscriber, the brain** |

### Other IMS nodes
| Node | Full name | What it does |
|---|---|---|
| **HSS** | Home Subscriber Server | The central subscriber database: **private and public user identities, IMS access parameters, authentication data and service triggering information**. Talks to I-CSCF and S-CSCF. |
| **SLF** | Subscription Locator Function | Needed only when there is **more than one HSS** — it maps a user address to the correct HSS. |
| **MGCF** | Media Gateway Control Function | Controls the media gateway and **translates SIP signalling into ISUP** so IMS can talk to the old PSTN. |
| **IM-MGW / MGW** | (IMS) Media Gateway | Converts the **media itself** (RTP packets to PCM voice) and does transcoding between IMS and circuit-switched networks. |
| **BGCF** | Breakout Gateway Control Function | Decides **where** a call to the PSTN should leave the IMS network (which MGCF / which network). |
| **MRF** | Multimedia Resource Function | Provides **announcements, conference audio mixing and transcoding**. Split into **MRFC** (controller, handles SIP) and **MRFP** (processor, handles the media). |
| **SBC** | Session Border Controller | Sits at the border. **A-SBC** on the access side protects against subscriber-side threats; **N-SBC** faces other providers. Does **media anchoring, NAT traversal and topology hiding**. |
| **BGF** | Border Gateway Function | Controls media streams at the network border; works with MRF and SBC for policy, NAT and QoS. |
| **AS** | Application Server | Hosts the services. **MTAS/TAS (Multimedia Telephony Application Server)** gives call forwarding, call waiting and conferencing, and is the **service enabler for VoLTE and VoWiFi**. |
| **CUDb** | Centralized User Database | Stores subscriber and service data that does not need authentication, complementing the HSS. |

### Protocols used in IMS
| Protocol | Used for | Key detail |
|---|---|---|
| **SIP** | Session signalling (set up, modify, end a session) | **RFC 3261**, port **5060** (TCP/UDP), **5061** for SIP over TLS. Methods: REGISTER, INVITE, ACK, BYE, CANCEL, OPTIONS |
| **SDP** | Describing the media (codec, IP, port) inside SIP messages | Carried in the SIP body |
| **Diameter** | Talking to the HSS | **Cx/Dx** between CSCF and HSS/SLF, **Sh** between application server and HSS |
| **RTP / RTCP** | Carrying the actual voice and video packets | RTP = media, RTCP = quality reports |
| **ENUM** | Translating an **E.164 telephone number into a SIP URI** | Uses DNS |
| **H.248 / Megaco** | MGCF controlling the media gateway | — |

**Reference points (interface names) — a full list worth one careful read:**

| Reference point | Between | Protocol |
|---|---|---|
| **Gm** | UE / VoIP gateway <-> P-CSCF | SIP |
| **Mw** | CSCF <-> CSCF | SIP |
| **Cx** | I-CSCF / S-CSCF <-> HSS | Diameter |
| **Dx** | I-CSCF / S-CSCF <-> SLF | Diameter |
| **Sh** | Application server <-> HSS | Diameter |
| **ISC** | S-CSCF <-> application server | SIP |
| **Mg** | MGCF <-> I/S-CSCF | SIP (ISUP converted to SIP) |
| **Mi** | S-CSCF <-> BGCF | SIP |
| **Mj** | BGCF <-> MGCF | SIP |
| **Mn** | MGCF <-> IM-MGW | H.248 |
| **Mr / Mr'** | S-CSCF or AS <-> MRFC | SIP |
| **Mp** | MRFC <-> MRFP | H.248 |

**Memory hook for the PSTN breakout chain:** **Mi -> Mj -> Mn**, which is S-CSCF -> BGCF -> MGCF -> media gateway. The letters run in alphabetical order along the path.

**Two more nodes named in the standard:** **IBCF (Interconnection Border Control Function)** is the gateway to external IMS networks, and **MRB (Media Resource Broker)** selects which media resource (MRF) to use. The **SGW (Signalling Gateway)** converts the lower-layer signalling transport towards the PSTN.

### IMS user identities
- **IMPI (IP Multimedia Private Identity):** one permanent identity per subscription, used for **authentication**. It is like the IMSI — the user never sees it.
- **IMPU (IP Multimedia Public Identity):** the identity **others use to reach you**. It is a **SIP URI** (`sip:daihan@operator.com`) or a **tel URI** (`tel:+8801...`). One subscription can have **several IMPUs**.
- **Memory hook:** IMPI = **I**nternal (private, for login). IMPU = **P**ublic (for the public to dial).

### IMS registration flow (step by step)
1. **P-CSCF discovery** — the phone learns a P-CSCF address, through DHCP, DNS, or the PDN connection set-up.
2. The phone sends a **SIP REGISTER** to the **P-CSCF**.
3. Using the **home domain name** inside the REGISTER, the P-CSCF forwards the registration to an **I-CSCF** of the home network.
4. The **I-CSCF queries the HSS over Cx** for capabilities and **selects an S-CSCF**, then forwards the REGISTER there.
5. The **S-CSCF fetches authentication vectors from the HSS** and challenges the phone (**IMS-AKA**). The phone answers with a second REGISTER containing the response.
6. The S-CSCF checks the answer, **downloads the user's service profile** and sends **200 OK** back through I-CSCF and P-CSCF to the phone.
7. The phone **re-registers periodically** to refresh; later it can de-register.

### IMS call (session) flow
1. The caller's phone sends a **SIP INVITE** (with SDP describing the media) to its **P-CSCF**.
2. The P-CSCF forwards it to the **S-CSCF**, which checks the service profile and routes the request through any **application server** that applies (MTAS for telephony features).
3. To reach the called party the S-CSCF uses the **I-CSCF** of the destination network, which asks the **HSS** which S-CSCF serves that user.
4. The called side's S-CSCF and P-CSCF deliver the INVITE to the called phone; **180 Ringing** and then **200 OK** come back.
5. **Media resources** are allocated through the **MRF**, directed by the **BGF**, and **RTP media flows through the SBC/BGF** — note that media does **not** follow the signalling path through the CSCFs.
6. If the call must go to a landline, the **BGCF** chooses the breakout point and the **MGCF + MGW** convert SIP to ISUP and RTP to PCM.
7. **BYE** ends the session.

![3GPP / TISPAN IMS architectural overview showing three layers: the Service/Application layer with application servers on top, the IMS layer in the middle containing HSS, SLF, the CSCF block with S-CSCF, I-CSCF and P-CSCF, plus BGCF and MGCF, and the Transport layer below with RAN, SGSN, GGSN, DSLAM, WLAN access, MRF (MRFC and MRFP), IMS-MGW and SGW connecting out to the CS networks (PSTN) and IPv4/IPv6 data networks](images/ims-architecture.png)

*This is the standard picture, and the **three slanted boxes are exactly the three layers** from the table above. Follow a VoLTE call upward: your phone enters at the bottom **Transport layer** through the RAN, climbs into the **IMS layer** where the **P-CSCF** catches it first and the **S-CSCF** runs the session (with the **HSS** and **SLF** beside them holding the subscriber data), and services are added from the **Service/Application layer** at the top. On the right edge, **BGCF -> MGCF -> SGW/IMS-MGW** is the escape route to the old **CS networks (PSTN)**. (Diagram: Wikipedia / Wikimedia Commons, "IP Multimedia Subsystem", 3GPP-TISPAN IMS architectural overview.)*

![IMS call flow as a message ladder across two operator networks: columns for UE-1, P-CSCF-1, S-CSCF-1, I-CSCF-2, S-CSCF-2, P-CSCF-2 and UE-2 with two HSS boxes on top, showing INVITE, 100 Trying, 183 Session processing, PRACK, 180 Ringing, 200 OK and ACK passing along the chain, then a direct RTP/RTCP media stream between the two phones, and finally BYE and 200 OK](images/ims-call-flow.png)

*The same call drawn as a message ladder, and it is worth studying slowly because it shows a call **between two different operators**. Read the column headings first: the caller's side is **UE-1 -> P-CSCF-1 -> S-CSCF-1**, then the call crosses into the other network through **I-CSCF-2** (the entry point, exactly as described above), and comes down the far side as **S-CSCF-2 -> P-CSCF-2 -> UE-2**. Each HSS sits above its own network's CSCFs.*

*Two things to take away. First, the message order: **INVITE -> 100 Trying -> 183 Session processing -> PRACK -> 180 Ringing -> 200 OK -> ACK**, and **BYE -> 200 OK** to hang up. Second, and most importantly, look at the wide arrow across the middle — the caption inside it says the conversation runs on a **direct RTP/RTCP connection between the two SIP phones**. So the **signalling zig-zags through every CSCF, but the voice itself does not**. That is the single most commonly tested idea about IMS. (Diagram: Wikipedia / Wikimedia Commons, "IP Multimedia Subsystem", IMS call flow with SIP messages.)*

### Voice over LTE and its relatives
| Term | Meaning |
|---|---|
| **VoLTE** | Voice over LTE: voice as IP packets on a **dedicated GBR bearer (QCI 1)**, controlled by IMS. GfG notes the audio band widens from **300–3400 Hz to about 50–7000 Hz**, giving HD voice, with faster call set-up and lower battery use than apps like Skype. |
| **VoWiFi** | The same IMS voice service carried over Wi-Fi |
| **VoNR** | Voice over New Radio: IMS voice on 5G standalone |
| **CSFB** | Circuit Switched Fallback: the phone leaves LTE and uses 2G/3G for the call |
| **SRVCC** | Single Radio Voice Call Continuity: hands an **ongoing** VoLTE call down to the 2G/3G circuit network when LTE coverage ends |
| **RCS** | Rich Communication Services: IMS-based messaging that replaces SMS |

**Note on mixed calls:** a VoIP-to-VoIP call stays inside the LTE/IMS network. A call towards a circuit-switched network is handed by IMS to the legacy network through a legacy MSC and the media gateway.

### Advantages and disadvantages
| Advantage | Disadvantage / challenge |
|---|---|
| Access independent — one core for LTE, 5G, Wi-Fi, fixed | Many nodes, so the architecture is complex to design and operate |
| Standard SIP, so multi-vendor equipment works together | Needs careful QoS or voice quality falls |
| Easy to add new services at the application layer | Needs IMS-capable handsets (early VoLTE had device restrictions and call drops) |
| One subscriber database (HSS) for all services | Security must be handled at the border (hence the SBC) |
| Charging and lawful intercept built in | Higher initial investment than reusing the old MSC |

### Common exam traps & quick MCQ facts
- **IMS is a 3GPP framework** and is **access independent**.
- **P-CSCF = first point of contact for the phone** (stateful proxy, fixed for the registration).
- **I-CSCF = entry point from outside, queries the HSS, selects the S-CSCF** (stateless proxy).
- **S-CSCF = SIP registrar and central session controller**, holds the service profile.
- **HSS** stores private and public identities, authentication data and service triggers. **SLF** is needed only with multiple HSSs.
- **SIP = RFC 3261, port 5060 (5061 with TLS)**. **SDP** describes the media, **RTP** carries it.
- Diameter interfaces: **Cx/Dx** to HSS/SLF, **Sh** to application server.
- **MGCF** converts **SIP to ISUP**; the **MGW** converts the **media**; **BGCF** chooses the **breakout point**.
- **MRF = MRFC (control) + MRFP (media)** for conference, announcement, transcoding.
- **IMPI = private (authentication)**, **IMPU = public (SIP URI or tel URI)**; one subscription can have many IMPUs.
- **ENUM** maps an **E.164 number to a SIP URI**.
- **Media does not flow through the CSCFs** — only signalling does.
- **VoLTE uses QCI 1**. **CSFB** falls back before the call; **SRVCC** moves a live call.
- IMS registration uses **IMS-AKA**; the first REGISTER is challenged and a second REGISTER carries the response.

### How to answer the previous questions
This topic has no direct previous question in the bank. Likely MCQ forms: "Which is the first point of contact in IMS?" (P-CSCF), "Which node acts as SIP registrar?" (S-CSCF), "Which protocol does IMS use for session control?" (SIP), "Which node interworks with PSTN signalling?" (MGCF). For a written answer use: definition and why it was needed -> three layers -> the three CSCFs table -> other nodes -> protocols -> registration flow -> call flow -> VoLTE/SRVCC/CSFB.

*Source: GfG has no IMS architecture article, so this section is built from the best available internet sources. TelecomTrainer, "Understanding the IMS Core Network Architecture" (three layers, P/I/S-CSCF roles, SBC, MRF, HSS, MTAS, CUDb, BGF, registration and session flow) — https://www.telecomtrainer.com/understanding-the-ims-core-network-architecture-key-components-and-functional-flow-explained ; TelecomTrainer, "IMS (IP multimedia sub-system)" (3GPP framework, separation of control/session/media, SIP basis) — https://www.telecomtrainer.com/ims-ip-multimedia-sub-system/ ; Cloudifying the 3GPP IP Multimedia Subsystem survey (stateful/stateless proxy roles, HSS and SLF) — https://arxiv.org/pdf/1512.00434 ; SlideShare IMS Registration Flow (P-CSCF discovery and the REGISTER sequence) — https://www.slideshare.net/slideshow/ims-registration-flow/36834982 . GfG was used for the VoLTE facts only: difference-between-lte-and-volte and advantages-and-disadvantages-of-volte (audio band 300-3400 Hz widening to 50-7000 Hz, faster set-up, lower battery, device restrictions, IMS handover to legacy MSC) — https://www.geeksforgeeks.org/computer-networks/difference-between-lte-and-volte/ , https://www.geeksforgeeks.org/advantages-and-disadvantages-of-volte/ . Authoritative specs: 3GPP TS 23.228 (IMS architecture), TS 24.229 (SIP call control), TS 23.216 (SRVCC), TS 23.272 (CSFB).*

## Mobile Core & Backhaul Architectures (Fronthaul, Midhaul, Backhaul) (for BTCL AM syllabus) (0, 0)

**Why it may come in exams:** named directly in the BTCL AM (Technical) syllabus. The classic MCQ is "which segment connects the DU and the CU?" (midhaul, over F1) or "which interface is used in fronthaul?" (CPRI/eCPRI).

### The one idea behind this whole topic
A mobile tower is not a single box any more. In old 2G/3G networks the tower had **one cabinet** that did everything, and a single cable called the **backhaul** carried its traffic to the core network. In 4G and especially 5G the base station is **split into three pieces** that can sit in three different places:

- **RU (Radio Unit)** — on the tower, with the antenna. Does the radio and the lowest part of the physical layer.
- **DU (Distributed Unit)** — nearby (tower base or a small local room). Does the time-critical work: scheduling, MAC, RLC, upper physical layer.
- **CU (Central Unit)** — far away in a regional data centre. Does the non-time-critical work: PDCP, RRC, SDAP.

Once the base station is cut into three, the **links between the pieces need names**, and that is exactly what this topic is:

| Segment | Connects | Interface used |
|---|---|---|
| **Fronthaul (FH)** | **RU <-> DU** | **CPRI / eCPRI / O-RAN Open Fronthaul** |
| **Midhaul (MH)** | **DU <-> CU** | **F1** (3GPP defined) |
| **Backhaul (BH)** | **CU <-> packet core** (EPC in 4G, 5GC in 5G) | **S1** in 4G; **N2 and N3** in 5G |

All three together are called **X-haul** (also written "xhaul" or "crosshaul") — one transport network carrying all of them.

**Analogy:** think of a restaurant chain. The **waiter at the table** is the RU. The **kitchen in that branch** is the DU — it must be close, because hot food cannot travel far. The **central office that plans menus and prices** is the CU — it can be in another city, because those decisions are not urgent. Fronthaul is the walk from table to kitchen (must be very fast), midhaul is the branch-to-head-office line, and backhaul is head office to the company's main servers.

![X-haul evolution in 5G networks: a map-style diagram showing 5G RAN sites with RU, DU and CU/DU nodes joined by fronthaul rings, a midhaul network through a regional MTSO/MEC site, a backhaul aggregation network, a C-RAN site, and a 4G RAN, all leading to the EPC/NGC core, with a summary box giving fronthaul DU-RU using CPRI/eCPRI/ORAN at under 20 km and microseconds latency, midhaul CU-DU using F1 at under 80 km and low milliseconds, and backhaul CU-packet core using S1 for 4G and N1, N2, N3 for 5G at under 200 km and tens of milliseconds](images/xhaul-fronthaul-midhaul-backhaul.png)

*The box at the bottom of this diagram is the single most exam-worthy thing in the section — **memorise those three rows**. Also notice in the picture that some sites are drawn as **CU/DU** together and others have the **DU separate near the towers**: that is the whole point of a flexible split, the operator chooses where to cut depending on how much fibre is available. (Diagram: TELCOMA Certifications, via TelecomTrainer, "X-Haul Evolution in 5G Networks".)*

### The numbers table (memorise this)

| | Fronthaul | Midhaul | Backhaul |
|---|---|---|---|
| **Connects** | RU to DU | DU to CU | CU to packet core |
| **Interfaces** | CPRI, eCPRI, O-RAN Open Fronthaul | F1 (F1-C and F1-U) | S1 (4G); N1, N2, N3 (5G) |
| **Range** | **under 20 km** | **under 80 km** | **under 200 km** |
| **Latency allowed** | **microseconds** | **low milliseconds** | **tens of milliseconds** |
| **Bandwidth need** | **Very heavy** (worst of the three, especially with massive MIMO) | Medium | Large volume but less latency-sensitive |
| **Usual medium** | Fibre (dark fibre, WDM, PON) | Fibre | Fibre, microwave, satellite |

**Why fronthaul is the hardest:** it carries the radio signal itself, before it has been compressed into user data. Classic **CPRI sends time-domain IQ samples for every antenna**, so the bit rate goes up with the number of antennas and does not go down when the cell is empty. A massive-MIMO 5G radio would need an impossible amount of CPRI bandwidth — this is the problem that forced the industry to invent eCPRI.

### CPRI vs eCPRI

| Point | CPRI | eCPRI |
|---|---|---|
| Full name | Common Public Radio Interface | enhanced CPRI |
| What it carries | **Time-domain IQ samples per antenna** | **Layer data** between the radio and the compute node (a higher point in the stack) |
| Bandwidth | Very high, fixed, grows with antennas | Much lower, and it **varies with real traffic** |
| Technology | Dedicated constant-bit-rate link | **Packet-based**; no physical layer is mandated, and **Ethernet is the expected choice** |
| Statistical sharing | Not possible | Possible, so links can be shared |
| Used in | 4G C-RAN | 5G, O-RAN Open Fronthaul (split 7-2x) |

Older equipment is handled by converting it: a converged access switch can carry **CPRI over Ethernet using IEEE 1914.3 (Radio over Ethernet, RoE)**, which lets legacy CPRI and new eCPRI share one transport network. Two other older fronthaul interfaces worth knowing by name are **OBSAI** and **ORI**.

### The functional split — why midhaul exists at all
3GPP defined several possible points at which to cut the base station protocol stack. Two matter for this topic:

- **Option 2 (PDCP / RLC split)** — the cut between **CU and DU**. Everything above the split (PDCP, RRC, SDAP) goes to the CU, everything below (RLC, MAC, High-PHY) stays in the DU. The link across this cut is **F1**, which is **midhaul**. This split is tolerant of delay, which is why the CU can be 80 km away.
- **Option 7-2x (intra-PHY split)** — the cut between **DU and RU**, used by **O-RAN Open Fronthaul**. The RU keeps only Low-PHY and RF (FFT/iFFT, PRACH extraction) and everything else goes to the DU. This split is very delay-sensitive, which is why fronthaul is limited to about 20 km.

**Simple way to remember:** the **higher up the stack you cut, the further apart the two pieces may sit**. Option 2 is a high cut, so midhaul is long. Option 7-2x is a low cut, so fronthaul is short.

**F1 has two halves:** **F1-C** carries control signalling between CU-CP and DU, and **F1-U** carries user data between CU-UP and DU.

### Transport media used for backhaul
| Medium | Where it is used | Notes |
|---|---|---|
| **Optical fibre** | The preferred choice everywhere, and the only realistic one for fronthaul | Highest capacity, lowest latency. Delivered as dark fibre, **GPON**, **IP/MPLS**, **OTN/DWDM** |
| **Microwave radio** | Very common for backhaul and midhaul where fibre is not available | Licensed or unlicensed bands; capacity limited by spectrum and weather (rain fade) |
| **Satellite / VSAT** | Remote areas, islands, chars, disaster recovery | High latency, so poor for fronthaul |
| **Copper (xDSL)** | Legacy small sites | Low capacity, being retired |

**Bangladesh context:** operators mostly do not build their own long-distance fibre. The national fibre transmission is carried by **NTTN (Nationwide Telecommunication Transmission Network) operators** — **Fiber@Home**, **Summit Communications** and **BTCL** — while **tower companies** own and share the physical BTS sites. Knowing this fits both this topic and the "Telecom industry of Bangladesh" syllabus item.

### Synchronisation — the quiet requirement everyone forgets
Radio units must agree on **time and frequency** very precisely, otherwise cells interfere with each other. This matters more in 5G because:
- **TDD** (uplink and downlink share one frequency and take turns) only works if every radio starts its turn at the same instant.
- Features such as **carrier aggregation, MIMO and CoMP** need radios to be phase-aligned.

| Method | What it gives |
|---|---|
| **SyncE (Synchronous Ethernet)** | **Frequency** synchronisation, carried in the Ethernet physical layer |
| **IEEE 1588v2 PTP (Precision Time Protocol)** | **Phase and time** synchronisation over a packet network |
| **GNSS / GPS receiver at the site** | Direct time reference from satellites, commonly used for TDD |
| **Boundary clock / transparent clock** | Functions placed inside switches to stop delay variation from spoiling PTP |

**Memory hook:** **SyncE = frequency, PTP (1588v2) = time and phase, GNSS = the satellite reference.**

### 4G transport vs 5G transport

| Parameter | 4G transport | 5G transport (X-haul) |
|---|---|---|
| Architecture | Mainly just backhaul | **Fronthaul + midhaul + backhaul** |
| Interfaces | S1, CPRI | CPRI, **eCPRI**, O-RAN, **F1**, N1/N2/N3 |
| Latency need | Tens of ms | **Microseconds to ms** |
| Bandwidth need | Moderate | **Extremely high** (5G NR, massive MIMO) |
| Flexibility | Limited | Highly flexible and disaggregated |

### Where the core sits in all this
The backhaul ends at the **packet core** — **EPC** in 4G (MME, S-GW, P-GW) or **5GC** in 5G (AMF, SMF, UPF). Those nodes are covered in detail in the *Evolution from Circuit Switching to Packet Core (EPC & 5GC)* topic in this same file. The one new idea 5G adds here is that the **UPF can be moved out of the central core and placed at the edge**, next to the CU in a regional site (an **MEC** site). When that happens, user traffic leaves towards the Internet from the edge and never travels all the way to the central core, which is how 5G reaches very low latency.

### Challenges in building X-haul
- **Fibre cost**, especially outside cities — this is the single biggest practical problem.
- Holding microsecond fronthaul latency over distance.
- **Multi-vendor integration** when O-RAN open interfaces are used.
- **Power and space limits** at DU/CU sites.
- A **wider security attack surface**, because there are now many more links and sites to protect.
- Synchronisation accuracy must be maintained end to end.

### Common exam traps & quick MCQ facts
- **Fronthaul = RU to DU. Midhaul = DU to CU. Backhaul = CU to core.** This one line answers most questions.
- All three together are called **X-haul / crosshaul**.
- **Fronthaul interface = CPRI or eCPRI**; **midhaul interface = F1**; **backhaul = S1 (4G), N2/N3 (5G)**.
- Range: **FH under 20 km, MH under 80 km, BH under 200 km**.
- Latency: **FH microseconds, MH low milliseconds, BH tens of milliseconds**.
- **Fronthaul needs the most bandwidth** of the three.
- **CPRI carries time-domain IQ samples per antenna** and is constant bit rate; **eCPRI is packet-based, usually over Ethernet**, and its rate varies with traffic.
- **IEEE 1914.3 = Radio over Ethernet (RoE)**, used to carry CPRI over Ethernet.
- **Option 2 = CU/DU split (F1, midhaul)**; **option 7-2x = DU/RU split (Open Fronthaul)**.
- **F1-C = control, F1-U = user data.**
- **SyncE gives frequency; IEEE 1588v2 PTP gives phase/time; GNSS gives the satellite reference.** TDD cannot work without accurate time sync.
- Fibre is the only practical fronthaul medium; **microwave is mainly a backhaul option**; satellite has too much latency for fronthaul.
- **OBSAI and ORI** are older fronthaul interfaces alongside CPRI.
- In 5G the **UPF can be placed at the edge (MEC)** so traffic exits locally.
- In Bangladesh, long-distance transmission is provided by **NTTN operators (Fiber@Home, Summit Communications, BTCL)**.

### How to answer the previous questions
This topic has no direct previous question in the bank. Likely MCQ forms: "Fronthaul connects which two units?", "Which interface connects DU and CU?", "Which has the strictest latency requirement?", "CPRI vs eCPRI — which is packet based?", "Which protocol gives phase synchronisation?". For a written answer use: why the base station was split into RU/DU/CU -> the three-segment table -> the range/latency/bandwidth table -> CPRI vs eCPRI -> functional split options -> transport media -> synchronisation -> challenges.

*Source: GeeksforGeeks has no article on mobile backhaul, fronthaul or midhaul, so this section is built from the best available internet sources, all read for this note. TelecomTrainer, "X-Haul Evolution in 5G Networks: Fronthaul, Midhaul, and Backhaul Explained" (segment definitions, the interface/range/latency table, the 4G vs 5G transport comparison, media and challenges, and the diagram) — https://www.telecomtrainer.com/x-haul-evolution-in-5g-networks-fronthaul-midhaul-and-backhaul-explained/ ; IEEE Future Networks, 5G Transport Seminar and Optical Transport Networks decks (CPRI/OBSAI/ORI, the lower-layer split, F1 placement) — https://5g.ieee.org/images/files/pdf/SummerSchool/Winter2019/IEEE_5G_Transport_Seminar_March_2019.pdf , https://5g.ieee.org/images/files/pdf/SummerSchool/Winter2020/IEEE_Future_Networks_Optical_Transport_Networks_Feb_2020.pdf ; Cisco, "Best Practices Guide for Cisco Network Converged Fronthaul Systems" (eCPRI being packet-based and Ethernet-oriented, CPRI-to-Ethernet conversion with IEEE 1914.3) — https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5xx/fronthaul/BestPracticesGuide-CiscoFrontHaul.html ; Nokia Bell Labs, "Efficient transport of enhanced CPRI fronthaul over PON" (fronthaul over PON) — https://www.nokia.com/bell-labs/publications-and-media/publications/efficient-transport-of-enhanced-cpri-fronthaul-over-pon/ ; Ericsson, "Packet fronthaul" white paper — https://www.ericsson.com/48dc39/assets/local/reports-papers/white-papers/2026/packet-fronthaul.pdf . The synchronisation details (SyncE, IEEE 1588v2 PTP, GNSS, boundary and transparent clocks) and the Bangladesh NTTN note are standard knowledge, not taken from the pages above.*

## Cloud RAN (C-RAN) & Open RAN (O-RAN) (for BTCL AM syllabus) (0, 0)

**Why it may come in exams:** named directly in the BTCL AM (Technical) syllabus. These are "new technology" topics, so the questions are almost always **definitions and abbreviations** — easy marks if the acronyms are memorised.

### Start here: what RAN means
**RAN = Radio Access Network** — everything between the phone and the core network: the antenna, the radio, and the equipment that processes the radio signal. There are three ways to build it, and they are the whole of this topic:

| Style | Full name | Idea |
|---|---|---|
| **D-RAN** | Distributed RAN | The **traditional** way. Every tower has its own complete base station cabinet at its base. |
| **C-RAN** | **Centralized / Cloud** RAN | The processing is **taken away from the towers** and pooled in one central place. |
| **O-RAN** | **Open** RAN | The base station is **split into standard pieces with open interfaces**, so different vendors' boxes work together, and an **AI controller** is added. |

**They are not rivals.** C-RAN is about *where* the processing sits; O-RAN is about *who may supply the boxes and how they talk*. A modern 5G network is usually both at once.

---

### Part A — C-RAN (Cloud Radio Access Network)

### What it is
In a traditional RAN each tower runs its own equipment. GfG explains that in C-RAN, **several towers instead connect to a shared, centralized cloud-based data centre which handles the processing for all of them**. This makes the network more efficient and saves energy, and the towers themselves become **simpler and cheaper**.

The reason it was invented: traditional RANs use many independent base stations, and **as you add more of them the interference grows**, because they reuse the same frequencies and nobody coordinates them.

### The BBU / RRH split
C-RAN separates the base station into two parts:

| Part | Full name | Where it sits | What it does |
|---|---|---|---|
| **RRH / RRU** | Remote Radio Head / Remote Radio Unit | **On the tower**, next to the antenna | The radio itself: amplification, filtering, analog-to-digital conversion |
| **BBU** | **Baseband Unit** | **Centralised in a BBU pool** at a data centre | All the digital signal processing and protocol work |

The link between them is the **fronthaul** (see the *Mobile Core & Backhaul Architectures* topic in this file), carried by **CPRI or eCPRI**.

**Analogy:** instead of every village having its own small power generator (D-RAN), you build one big power station and run cables out to the villages (C-RAN). The villages still need the sockets (RRH), but the heavy machinery is in one place where it can be shared, cooled and maintained cheaply.

### The three C-RAN structures (a likely MCQ)
GfG lists three, and they differ in **how much of the protocol stack is moved to the BBU**:

| Structure | Physical layer | MAC layer | Effect |
|---|---|---|---|
| **Fully centralized** | At the **BBU** | At the **BBU** (plus network layer) | Easiest operation and maintenance; **heaviest fronthaul load** |
| **Partially centralized** | At the **BBU** | At the **RRU** | **Reduces the RRU-to-BBU communication overhead** |
| **Hybrid centralized** | At the **RRU** | At the **BBU** | A middle option |

### Virtualization in the BBU pool
GfG states that **network virtualization happens at the BBU pool level**: the remote units are distributed across **virtual machines sharing CPU resources**. Each BBU behaves as a **virtual node** and the links to the remote radio units are **virtual links**, all running on shared physical hardware. Because the BBUs are virtual machines, they are **far easier to start and stop than physical equipment**, which is what makes the network cheap to scale and change.

![Virtualization of the BBU in C-RAN: three RRU boxes at the top, each connected down to its own BBU; the three BBUs sit inside a box labelled "Virtual machines"; below them a wide block labelled "BBU POOL OPERATING SYSTEM" rests on three "physical resources" blocks inside a box labelled "Physical Machines"](images/cran-bbu-pool.png)

*Read this bottom-up and the idea becomes obvious. At the very bottom there is just **ordinary shared hardware** ("physical resources"). On top of it runs the **BBU pool operating system**. That operating system creates **virtual machines**, and each virtual machine is one **BBU**. Each BBU then serves one **RRU** out on a tower. So a "base station" is now just software running in a data centre — which is exactly why you can add, remove or move one without climbing a tower. (Diagram: GeeksforGeeks, "Cloud Radio Access Network (C-RAN)".)*

### C-RAN advantages (GfG list)
- **Scalability** — new access points can be added without extra hardware at each one.
- **Energy efficiency** — the remote heads can be simple, and one central unit can be optimised and cooled properly.
- **Resource sharing and virtualization** — resources are allocated flexibly and on demand ("pooling gain": a pool sized for the busy hour of the *whole city* is far smaller than the sum of each tower's busy hour).
- **Better resource utilisation**, with less load on backbone servers.
- **Lower latency**, through advanced optimisation techniques.
- **Simplified, centralised management** of deployment and operations.
- Supports **advanced technologies and edge service deployment** — because the BBUs sit together, they can coordinate, which is what makes **CoMP (Coordinated Multi-Point)** and joint interference handling possible.

### C-RAN challenges (GfG list)
- **High bandwidth requirement** on the fronthaul, which can itself add latency.
- **High hardware and maintenance cost** for the central baseband equipment.
- A **single point of failure** at the central unit.
- **Security risk** — a breach at the centre can compromise the whole network.
- **Poor fit for low-traffic or rural areas**, where the fibre cost cannot be justified.
- **Interference** when many remote heads are deployed in one location.

GfG notes the natural places to use it: dense urban areas, high-traffic locations such as transport hubs and large commercial complexes, and real-time services like video streaming and online gaming.

---

### Part B — O-RAN (Open Radio Access Network)

### Why O-RAN exists
Traditional RAN equipment **tightly couples hardware and software, usually from a single vendor**. If an operator buys radios from one company, it must usually buy that company's baseband and software too. This closed model **stifles innovation, raises costs and limits operator control** — it is called *vendor lock-in*.

O-RAN answers this with four moves:
1. **Separate hardware from software.**
2. **Standardise the interfaces** between the components.
3. **Allow multi-vendor interoperability** — mix and match boxes.
4. **Add AI/ML** for network optimisation.

The work is done by the **O-RAN Alliance**, an operator-led industry body formed in 2018.

### The components
O-RAN takes the 5G base station and **disaggregates** it into named logical nodes. The O-RAN Software Community defines them as follows:

| Node | Full name | Hosts (protocol layers) |
|---|---|---|
| **O-RU** | O-RAN **Radio** Unit | **Low-PHY layer and RF processing** (FFT/iFFT, PRACH extraction), based on a lower-layer functional split |
| **O-DU** | O-RAN **Distributed** Unit | **RLC, MAC and High-PHY** layers. Does real-time scheduling, HARQ, resource allocation |
| **O-CU-CP** | O-RAN Central Unit — **Control Plane** | **RRC and the control-plane part of PDCP**. Connection setup/teardown, mobility signalling |
| **O-CU-UP** | O-RAN Central Unit — **User Plane** | **The user-plane part of PDCP, and SDAP**. Header compression, security |
| **Near-RT RIC** | Near-Real-Time RAN Intelligent Controller | Near-real-time control and optimisation of O-RAN elements through fine-grained data collection and action over E2 |
| **Non-RT RIC** | Non-Real-Time RAN Intelligent Controller | Non-real-time control, **AI/ML model training and updating**, and policy-based guidance to the Near-RT RIC. **It lives inside the SMO.** |
| **SMO** | Service Management and Orchestration Framework | The management plane: configuration, monitoring, lifecycle management, onboarding of rApps/xApps. Merges traditional OSS/NMS roles with cloud-native management |
| **O-Cloud** | O-RAN Cloud platform | The virtualised compute, storage and networking (VMs and containers) that the O-CU, O-DU and RIC run on |
| **O-eNB** | O-RAN eNodeB | A 4G base station brought into the O-RAN framework |

**Memory hook for the stack order, top to bottom: CU -> DU -> RU.** The **CU does the slow, clever work**, the **DU does the fast, time-critical work**, and the **RU does the radio**.

![O-RAN architecture from the O-RAN Alliance: the Service Management and Orchestration Framework box at the top containing the Non-Real-Time RIC, with O1 links down to the Near-Real-Time RAN Intelligent Controller, O-eNB, O-CU-CP, O-CU-UP and O-DU, an O2 link down to O-Cloud, an A1 link from the Non-RT RIC to the Near-RT RIC, E2 links from the Near-RT RIC to O-eNB, O-CU-CP, O-CU-UP and O-DU, E1 between O-CU-CP and O-CU-UP, F1-c and F1-u down to the O-DU, Open Fronthaul CUS-Plane and M-Plane between O-DU and O-RU, and external X2-c, X2-u, Xn-c, Xn-u, NG-c and NG-u interfaces](images/oran-architecture.png)

*This is the official picture and it is worth five minutes of your time. Read it in three passes. **First pass — the vertical order:** SMO at the top, then Near-RT RIC, then O-CU-CP and O-CU-UP, then O-DU, then O-RU at the bottom, with O-Cloud underneath everything. **Second pass — the two intelligence loops:** the orange **A1** line carries policy down from the Non-RT RIC to the Near-RT RIC, and the orange **E2** lines let the Near-RT RIC reach into the O-CU and O-DU. **Third pass — the management lines:** the long **O1** lines run from the SMO to almost every node (that is plain management, FCAPS), and **O2** goes to the O-Cloud. Everything on the right edge (X2, Xn, NG) is just the normal 3GPP connection to neighbours and to the core. (Diagram: O-RAN Alliance, via TELCOMA Certifications.)*

### The interfaces (the highest-value table in this section)

| Interface | Between | What it carries |
|---|---|---|
| **A1** | **Non-RT RIC <-> Near-RT RIC** | **Policies**, AI/ML models and aggregated KPIs — policy-driven optimisation |
| **E2** | **Near-RT RIC <-> O-CU-CP, O-CU-UP, O-DU, O-eNB** | **Near-real-time telemetry and control**; the endpoints are called **"E2 nodes"** and are controlled by **xApps** |
| **O1** | **SMO <-> O-RAN managed elements** (Near-RT RIC, O-CU, O-DU, O-eNB) | **FCAPS** management — Fault, Configuration, Accounting, Performance, Security — plus software and file management |
| **O2** | **SMO <-> O-Cloud** | Orchestration of the virtualised RAN resources |
| **E1** | **O-CU-CP <-> O-CU-UP** | Coordination between the control and user halves of the CU |
| **F1-C / F1-U** | **O-CU <-> O-DU** | 3GPP-defined; F1-C control signalling, F1-U user data (this is the **midhaul**) |
| **Open Fronthaul CUS-Plane** | **O-DU <-> O-RU** | **C**ontrol, **U**ser and **S**ynchronisation planes of the fronthaul |
| **Open Fronthaul M-Plane** | **SMO / O-DU <-> O-RU** | **M**anagement plane of the fronthaul: configuration, monitoring |
| **NG-c / NG-u, Xn-c / Xn-u, X2-c / X2-u** | O-CU <-> core or neighbouring base stations | Standard 3GPP interfaces to the 5G core, to neighbour gNBs, and to LTE eNBs |

**Memory hook for the four O-RAN-only letters:**
- **A1 = policy** (A for *Advice* from above)
- **E2 = real-time control** (E for *Execute* on the RAN)
- **O1 = management** (O for *Operations*)
- **O2 = cloud** (the second O is the *O-Cloud*)

### The two RICs and the two control loops
This is the heart of O-RAN and the most likely written question.

| | **Non-RT RIC** | **Near-RT RIC** |
|---|---|---|
| Timescale | **More than 1 second** | **About 10 ms to 1 second** |
| Lives in | **Inside the SMO** | Separate node |
| Apps it hosts | **rApps** | **xApps** |
| What it does | Long-term optimisation, analytics, **AI/ML model training**, policy creation | Fine-grained real-time control: **load balancing, interference management, mobility optimisation, radio-bearer optimisation** |
| Talks through | A1 (to Near-RT RIC), plus O1, O2 and the Open FH M-Plane via SMO services | **E2** (to O-CU and O-DU) |

**How the closed loop works:** the Non-RT RIC collects network-wide data and **trains** an AI model, then pushes the model or a policy down over **A1**. The Near-RT RIC runs **xApps** that apply that model in real time, reaching into the O-CU and O-DU over **E2**. Meanwhile the SMO manages everything over **O1** and **O2**. The result is a network that optimises itself.

**Memory hook:** **rApps are slow and clever (Non-RT RIC); xApps are fast and reactive (Near-RT RIC).**

### Functional splits used by O-RAN
- **Option 2 (PDCP/RLC)** — the **CU-to-DU** cut, carried by **F1**. A high cut, so the CU can be far away (midhaul, under 80 km).
- **Option 7-2x (intra-PHY)** — the **DU-to-RU** cut, carried by the **Open Fronthaul**. A low cut, so the RU must be close (fronthaul, under 20 km). This is the split that makes eCPRI practical instead of raw CPRI.

### O-RAN benefits and challenges

| Benefits | Challenges |
|---|---|
| **Vendor interoperability** — mix components from different suppliers | **Multi-vendor integration** is genuinely hard |
| **Intelligent control** through RIC-driven AI/ML | **Interoperability testing** of every open interface |
| **Cost saving** — cheaper commodity hardware, lower CAPEX and OPEX | **Security and compliance risk** spread across many vendors |
| **Scalability** — cloud-native design scales dynamically | **Real-time performance** is harder to guarantee once boxes are split |
| **Faster innovation** — third parties can write rApps and xApps | More interfaces means a **wider attack surface** |

The O-RAN Alliance works with **3GPP and ETSI** standardisation to reduce these problems.

### D-RAN vs C-RAN vs O-RAN — the summary table

| Point | **D-RAN** | **C-RAN** | **O-RAN** |
|---|---|---|---|
| Main idea | Everything at the tower | **Processing centralised** in a BBU pool | **Open interfaces + disaggregation + AI** |
| Units | One integrated base station | **BBU + RRH** | **O-CU + O-DU + O-RU** |
| Vendors | Single vendor | Usually single vendor | **Multi-vendor by design** |
| Intelligence | Local, fixed | Centralised coordination (CoMP) | **RIC with xApps and rApps** |
| Standard body | 3GPP | 3GPP / industry | **O-RAN Alliance** (with 3GPP, ETSI) |
| Fronthaul | Short internal cable | **CPRI / eCPRI** | **Open Fronthaul (7-2x)** |
| Main weakness | Costly, no coordination | Fronthaul bandwidth, single point of failure | Integration and testing complexity |

### Common exam traps & quick MCQ facts
- **C-RAN = Centralized or Cloud Radio Access Network**; **O-RAN = Open Radio Access Network**.
- **C-RAN splits the base station into BBU + RRH/RRU**; the **BBU is centralised into a pool**.
- The link between **RRH and BBU is the fronthaul**, carried by **CPRI/eCPRI**.
- The **three C-RAN structures** are **fully centralized** (PHY + MAC at the BBU), **partially centralized** (PHY at BBU, MAC at RRU), and **hybrid** (PHY at RRU, rest at BBU).
- In C-RAN, **virtualization happens at the BBU pool**, each BBU being a virtual machine on shared hardware.
- C-RAN's biggest problems: **fronthaul bandwidth, cost, and a single point of failure**.
- **D-RAN** is the opposite of C-RAN (every tower keeps its own equipment).
- **O-RAN Alliance was formed in 2018** and is operator-led.
- O-RAN nodes: **O-RU (Low-PHY + RF), O-DU (RLC/MAC/High-PHY), O-CU-CP (RRC + PDCP-C), O-CU-UP (PDCP-U + SDAP)**.
- **A1 = Non-RT RIC to Near-RT RIC (policy). E2 = Near-RT RIC to O-CU/O-DU (real-time control). O1 = SMO management (FCAPS). O2 = SMO to O-Cloud.**
- **E1 connects O-CU-CP and O-CU-UP. F1 connects O-CU and O-DU.**
- **Near-RT RIC = 10 ms to 1 s, hosts xApps. Non-RT RIC = above 1 s, hosts rApps, sits inside the SMO.**
- **SMO** = Service Management and Orchestration; **O-Cloud** = the virtualisation platform.
- **Option 2 = CU/DU split; option 7-2x = DU/RU split (Open Fronthaul).**
- **FCAPS** = Fault, Configuration, Accounting, Performance, Security — carried on **O1**.
- O-RAN's purpose is to **end vendor lock-in** and add **AI/ML-driven optimisation**.

### How to answer the previous questions
This topic has no direct previous question in the bank, though the existing *5G Architecture, Network Slicing & Edge Computing* topic already mentions that 5G uses C-RAN instead of a traditional RAN. Likely MCQ forms: "C-RAN stands for?", "Which two parts does C-RAN split a base station into?", "Which interface connects the Non-RT RIC and Near-RT RIC?" (A1), "xApps run on which controller?" (Near-RT RIC), "What is the timescale of the Near-RT RIC?" (10 ms to 1 s). For a written answer use: what RAN means -> D-RAN vs C-RAN vs O-RAN -> C-RAN BBU/RRH split and the three structures -> virtualization diagram -> C-RAN advantages and challenges -> why O-RAN exists -> O-RAN node table -> interface table -> the two RICs and the control loop -> benefits and challenges -> the summary comparison table.

*Source (GfG): cloud-radio-access-network-c-ran (the C-RAN definition, the motivation about interference, the BBU/RRH split, the three centralization structures, BBU-pool virtualization with virtual nodes and virtual links, the advantages and challenges lists, and the BBU virtualization diagram) — https://www.geeksforgeeks.org/cloud-radio-access-network-c-ran/ ; 5g-network-architecture (4G traditional RAN versus 5G C-RAN) — https://www.geeksforgeeks.org/computer-networks/5g-network-architecture/ . GeeksforGeeks has no O-RAN article, so Part B comes from the best available internet sources, all read for this note: O-RAN Software Community, "O-RAN Architecture Overview" (the authoritative definitions of O-RU, O-DU, O-CU-CP, O-CU-UP, Near-RT RIC, Non-RT RIC, SMO, and the E2, O1 and O1* interfaces, and xApps as plug-ins) — https://docs.o-ran-sc.org/en/latest/architecture/architecture.html ; TelecomTrainer, "O-RAN Architecture Explained" and "Understanding O-RAN Architecture" (why O-RAN exists, the component responsibilities, the full interface table, O-Cloud, benefits and challenges, and the architecture diagram) — https://www.telecomtrainer.com/o-ran-architecture-explained-key-components-interfaces-and-functionality/ , https://www.telecomtrainer.com/understanding-o-ran-architecture-components-interfaces-functional-split-explained/ ; "Toward Next Generation Open Radio Access Network — What O-RAN Can and Cannot Do!" (control-loop timescales, rApps and xApps roles) — https://arxiv.org/pdf/2111.13754 . The functional split option numbers (2 and 7-2x) are standard O-RAN/3GPP knowledge.*

## Mobile User Data Management & Authentication (for BTCL AM syllabus) (0, 0)

**Why it may come in exams:** named directly in the BTCL AM (Technical) syllabus. The reliable MCQs here are **IMSI has how many digits**, **what A3/A5/A8 do**, and **what SUCI is for**. (The databases that store all this — HLR, VLR, HSS, UDM — are covered in the next topic, *HLR, HSS & Registry Systems*.)

### The problem being solved
A mobile network is a radio network, and **anybody can transmit on radio**. So before the network gives you service it must answer two questions:
1. **Who are you?** — identity
2. **Can you prove it?** — authentication

And there is a third question that only became important later:
3. **Can an eavesdropper tell who you are?** — privacy

This topic is those three questions in order.

---

### Part A — the SIM card

| Term | Meaning |
|---|---|
| **MS (Mobile Station)** | The whole phone = **ME (Mobile Equipment)** + **SIM** |
| **SIM** | **Subscriber Identity Module** — a small smart card holding the subscriber's identity (**IMSI**) and a **secret key Ki** |
| **USIM** | The 3G/4G/5G version of the SIM, with stronger algorithms and **mutual authentication**. The key is called **K**. |
| **eSIM** | An **embedded** SIM soldered into the device and programmed over the air — no plastic card |

**The single most important fact about the SIM:** the **secret key (Ki or K) never leaves the SIM card**. It is also stored in exactly one other place in the world — the operator's **AuC (Authentication Centre)**. Authentication works by both sides doing the same sum with that key and comparing answers; the key itself is never transmitted.

**Why the SIM matters conceptually:** it separates the **subscriber** from the **device**. Move the SIM to another phone and your number moves with it. That is why the network has two different identities — one for the person (IMSI) and one for the handset (IMEI).

---

### Part B — the identities (a very common MCQ area)

| Identity | Full name | What it identifies | Length / form |
|---|---|---|---|
| **IMSI** | International Mobile Subscriber Identity | **The subscriber** (the SIM) | **15 digits**, stored in the SIM and the HLR |
| **IMEI** | International Mobile Equipment Identity | **The handset**, not the person | **15 digits**, checked against the EIR |
| **MSISDN** | Mobile Station ISDN Number | **The dialable phone number** | E.164 format, e.g. +8801XXXXXXXXX |
| **TMSI** | Temporary Mobile Subscriber Identity | A **temporary stand-in for the IMSI** | Assigned by the VLR, changes often |
| **P-TMSI** | Packet TMSI | The same idea for GPRS packet service | Assigned by the SGSN |
| **GUTI** | Globally Unique Temporary Identity | The LTE version of TMSI | Assigned by the MME |
| **5G-GUTI** | 5G GUTI | The 5G version | Assigned by the AMF |
| **SUPI** | Subscription Permanent Identifier | **The 5G replacement for the IMSI** | Permanent, never sent over the air in the clear |
| **SUCI** | Subscription Concealed Identifier | **The encrypted form of the SUPI** | What the phone actually sends |
| **MSRN** | Mobile Station Roaming Number | A temporary number used to **route an incoming call** to the right MSC | Given out by the VLR on request |

#### IMSI structure — know how to break it apart
An IMSI is **15 digits** made of three parts:

```
IMSI  =  MCC  +  MNC  +  MSIN
          (3)   (2-3)   (rest)
```

| Part | Full name | Meaning |
|---|---|---|
| **MCC** | Mobile Country Code | **3 digits**, identifies the country. **Bangladesh = 470** |
| **MNC** | Mobile Network Code | **2 or 3 digits**, identifies the operator inside that country |
| **MSIN** | Mobile Subscriber Identification Number | The rest — the individual subscriber |

**Worked example.** Take the IMSI `470015123456789`:
- `470` = **MCC** -> Bangladesh
- `01` = **MNC** -> that operator inside Bangladesh
- `5123456789` = **MSIN** -> this particular subscriber

**Remember the pattern as "country, company, customer".**

#### Why temporary identities exist
If the phone sent its permanent IMSI every single time, anyone with a radio receiver could sit outside a building and record exactly which subscribers are inside. So after the first contact the network issues a **TMSI / GUTI**, a temporary number that is **changed regularly**, and the phone uses that instead. The mapping from TMSI back to IMSI is known only to the VLR (or MME/AMF).

---

### Part C — authentication in GSM (2G)

GSM uses three algorithms. Their names are nearly guaranteed MCQ material:

| Algorithm | Job | Where it runs |
|---|---|---|
| **A3** | **Authentication** — proves the SIM knows Ki | SIM and AuC |
| **A8** | **Key generation** — produces the ciphering key **Kc** | SIM and AuC |
| **A5** | **Ciphering (encryption)** of the radio link | ME (the handset) and the BTS |

**Memory hook: A3 Authenticates, A8 makes the key (Kc), A5 Scrambles the air.**

#### The GSM authentication steps
1. The phone presents its identity (IMSI or TMSI).
2. The **AuC** picks a random number **RAND** and, using **Ki**, computes:
   - **SRES** (Signed RESponse) with **A3**
   - **Kc** (ciphering key) with **A8**
   These three values **(RAND, SRES, Kc)** together are called the **GSM triplet**, and they are passed to the VLR.
3. The network sends **RAND** to the phone.
4. The SIM does the same sums with its own Ki and returns its own **SRES**.
5. The VLR compares the two SRES values. If they match, the subscriber is genuine.
6. **Kc** is then used with **A5** to encrypt the conversation on the radio path.

#### The great weakness of GSM — one-way authentication
In GSM **only the network authenticates the phone**. The phone has **no way to check that the network is genuine**. This is a real, exploitable flaw:

- A criminal can set up a **fake base station** with a strong signal. Phones nearby will attach to it because they cannot tell it is fake.
- The fake station can then ask each phone for its **IMSI in plain text**, because in 2G, 3G and 4G the IMSI is **not encrypted and is transmitted in plain text** during the first attach.
- Such a device is called an **IMSI catcher** (or "stingray"). It can track who is present in an area, and in 2G it can also force the phone to turn encryption off.

**This single flaw is the reason for everything in Part E below.**

---

### Part D — authentication in 3G, 4G: AKA and mutual authentication

From UMTS onwards the protocol is called **AKA (Authentication and Key Agreement)**, and the crucial change is that it is **mutual** — the phone also verifies the network.

The GSM triplet grows into the **UMTS quintet**, five values instead of three:

| Value | Meaning |
|---|---|
| **RAND** | Random challenge |
| **XRES** | Expected RESponse — what the network expects back |
| **CK** | Cipher Key (for encryption) |
| **IK** | Integrity Key (to prove messages were not altered) |
| **AUTN** | **AUTHentication tokeN — this is the new one.** The phone checks AUTN to confirm the *network* is genuine |

**Memory hook: triplet (3) in GSM = one-way; quintet (5) in UMTS/LTE = mutual, and the extra value that makes it mutual is AUTN.**

#### LTE — EPS-AKA
LTE uses **EPS-AKA**, run between the phone and the **MME**, with vectors fetched from the **HSS** over the **S6a** interface (Diameter).
- A master key called **K_ASME** is derived, and from it separate keys are produced for:
  - **NAS security** — protecting signalling between phone and MME
  - **AS security** — protecting the radio link between phone and eNodeB
- Both **ciphering** and **integrity protection** are applied. The algorithm families are named **EEA** (EPS Encryption Algorithm) and **EIA** (EPS Integrity Algorithm).
- Note the layered design: **signalling is both encrypted and integrity-protected, while user data is encrypted** — this is a frequent exam detail.

---

### Part E — 5G: SUPI, SUCI and the privacy fix

5G finally closes the IMSI-catcher hole.

- The permanent identity is now called the **SUPI (Subscription Permanent Identifier)**, and **the device does not send it directly**.
- Instead the phone sends the **SUCI (Subscription Concealed Identifier)** — the SUPI **encrypted with the home network's public key**, together with a random nonce so that the result looks different every time.
- **Only part is encrypted.** Operators usually encrypt **only the MSIN**, while the **MCC and MNC are left in the clear**, because the serving network needs them to know which home network to forward the message to.
- On the network side, the **SIDF (Subscription Identifier De-concealing Function)**, which sits inside the **UDM**, decrypts the SUCI and recovers the SUPI.
- Authentication then runs as **5G-AKA** (or **EAP-AKA'** for non-3GPP access), coordinated by the **AUSF**.

#### Why the very first registration must use SUCI
During **initial registration** the phone does **not yet hold a 5G-GUTI or any valid security context** — there is no shared temporary identity and no agreed key. The SUCI is therefore the **only identity it can safely offer**. After successful authentication the AMF assigns a **5G-GUTI**, which is used for later registrations and is refreshed regularly for extra privacy.

#### Honest limits of the protection
This is worth knowing because it shows real understanding:
- A **"null scheme"** exists in the standard, which applies **no encryption at all**. If an operator configured that, the protection would be lost.
- Research on **"SUCI-catchers"** has shown that by exploiting known weaknesses in the AKA procedure, an attacker can capture encrypted SUCIs and **link them across sessions**. That lets the attacker ask "is this particular user present in this area?" even without ever learning the permanent identity.

So 5G makes passive IMSI harvesting far harder, but it is **not a complete cure**.

---

### Generation-by-generation summary (the table to memorise)

| Point | **GSM (2G)** | **UMTS (3G) / LTE (4G)** | **5G** |
|---|---|---|---|
| Permanent identity | **IMSI** | IMSI | **SUPI** |
| Sent over the air as | **IMSI in plain text** | IMSI in plain text | **SUCI (encrypted)** |
| Temporary identity | **TMSI** | TMSI / **GUTI** | **5G-GUTI** |
| Secret key | **Ki** | **K** | **K** |
| Algorithms | **A3, A8, A5** | AKA (f1–f5), with KASME in LTE | **5G-AKA, EAP-AKA'** |
| Vectors | **Triplet** (RAND, SRES, Kc) | **Quintet** (RAND, XRES, CK, IK, **AUTN**) | 5G vectors |
| Authentication direction | **One-way** (network checks phone only) | **Mutual** | **Mutual** |
| Authentication node | **AuC** | **AuC / HSS** | **AUSF + UDM (SIDF)** |
| Vulnerable to IMSI catcher? | **Yes, badly** | **Yes** (identity still in the clear) | **Much harder**, but SUCI-catcher research exists |

### Common exam traps & quick MCQ facts
- **IMSI = 15 digits = MCC (3) + MNC (2-3) + MSIN.** **Bangladesh MCC = 470.**
- **IMEI identifies the handset; IMSI identifies the subscriber; MSISDN is the dialable number.** Do not mix these up — this is the most common trap in the whole topic.
- **IMEI is also 15 digits** and is checked against the **EIR**.
- The **secret key Ki/K never leaves the SIM**, and exists only in the SIM and the **AuC**.
- **A3 = authentication, A8 = key generation (Kc), A5 = ciphering.**
- **GSM triplet = RAND, SRES, Kc.** **UMTS quintet = RAND, XRES, CK, IK, AUTN.**
- **AUTN is what makes authentication mutual.**
- **GSM authentication is one-way** — that is why **fake base stations / IMSI catchers** work.
- In **2G, 3G and 4G the IMSI is sent in plain text** at first attach.
- **TMSI/GUTI exist for privacy**, and are changed regularly.
- **5G: SUPI is permanent, SUCI is the encrypted version sent over the air.**
- SUCI encrypts the **MSIN only**; **MCC and MNC stay readable** so the message can be routed.
- The **SIDF inside the UDM** de-conceals SUCI back to SUPI.
- 5G authentication = **5G-AKA** (or **EAP-AKA'**), run via the **AUSF**.
- The first registration must use **SUCI** because no 5G-GUTI or security context exists yet.
- LTE derives **K_ASME**, and protects **NAS** (phone-MME) and **AS** (phone-eNodeB) separately, using **EEA** (encryption) and **EIA** (integrity) algorithms.
- **eSIM** is an embedded SIM programmed over the air.

### How to answer the previous questions
This topic has no direct previous question in the bank, but the Cellular Networks topic already mentions the SIM holding IMSI and Ki. Likely MCQ forms: "How many digits is an IMSI?", "Which algorithm does ciphering in GSM?", "Which identity belongs to the handset?", "What does SUCI protect against?", "Which 5G function de-conceals the SUPI?". For a written answer use: the three questions (who/prove/privacy) -> SIM and the secret key -> the identity table with the IMSI breakdown -> GSM A3/A8/A5 and the triplet -> the one-way weakness and IMSI catchers -> AKA, the quintet and AUTN -> LTE EPS-AKA and KASME -> 5G SUPI/SUCI/SIDF -> the generation summary table.

*Source (GfG): gsm-in-wireless-communication and traditional-wireless-mobile-communication (the SIM holding IMSI and the authentication key, the AuC performing subscriber authentication, the EIR holding valid equipment identities, and the HLR storing IMSI and subscribed services) — https://www.geeksforgeeks.org/gsm-in-wireless-communication/ , https://geeksforgeeks.org/traditional-wireless-mobile-communication ; how-gsm-works (the SDCCH carrying call set-up, authentication, ciphering and location update) — https://www.geeksforgeeks.org/computer-networks/how-gsm-works/ . GeeksforGeeks has no article on SUPI/SUCI, 5G-AKA or the EPS key hierarchy, so Parts D and E come from the best available internet sources, all read for this note: TelecomTrainer, "5G Identity Exchange Explained: SUPI, SUCI, and GUTI Authentication" and "Understanding SUCI in 5G" — https://www.telecomtrainer.com/5g-identity-exchange-explained-supi-suci-and-guti-authentication-in-5g-networks , https://www.telecomtrainer.com/understanding-suci-in-5g-subscription-concealed-identifiers-explained/ ; 5G Hub, "Subscriber privacy in 5G network" (IMSIs transmitted in plain text on 2G/3G/4G, SUCI construction with nonce and public key, only MSIN concealed, SIDF in the UDM) — https://5ghub.us/subscriber-privacy-in-5g-network/ ; Mpirical, "5G anonymity and the SUCI" — https://www.mpirical.com/blog/5g-anonymity-and-the-suci ; "5G System Security Analysis" (registration triggered before any GUTI or security context exists) — https://arxiv.org/pdf/2108.08700 ; the SUCI-catcher linkability research — https://montsecure.com/files/5g_suci_catcher.pdf . The GSM triplet/UMTS quintet contents, the A3/A5/A8 split and the KASME/EEA/EIA key hierarchy are standard 3GPP knowledge (TS 33.102 for UMTS, TS 33.401 for LTE, TS 33.501 for 5G).*

## HLR, HSS & Registry Systems for Mobile Communication (for BTCL AM syllabus) (0, 0)

**Why it may come in exams:** named directly in the BTCL AM (Technical) syllabus. The guaranteed question is **HLR vs VLR** — permanent versus temporary. (The identities and algorithms these databases store are covered in the previous topic, *Mobile User Data Management & Authentication*.)

### Why a mobile network needs databases at all
A fixed telephone never moves, so the exchange always knows where the line is. A **mobile** subscriber moves constantly, so the network must continuously answer:
- Who is this subscriber and what services have they paid for?
- **Where are they right now?**
- Is their handset a legal, non-stolen one?
- Is the secret key correct?

Each of those questions is answered by its own database — a **register**. Together they are the "registry systems" of the syllabus.

**Analogy:** think of a university. The **HLR** is the central student records office — permanent, one record per student, kept for years. The **VLR** is the attendance register of whichever classroom the student happens to be sitting in today — temporary, thrown away when they leave. The **AuC** is the sealed cupboard holding the answer key to the exam. The **EIR** is the gate register of banned ID cards.

---

### Part A — the four GSM registers

#### 1. HLR — Home Location Register
The **master, permanent database** of the operator. GfG describes it as **the reference database for subscriber parameters such as the subscriber's ID, location and authentication key**, and notes that a single HLR database stores **the MS-specific information such as IMSI and subscribed services as well as the current location area**.

What it holds:
- **IMSI** (the permanent subscriber identity)
- **MSISDN** (the dialable phone number)
- **Subscribed services** — which features the subscriber has paid for (call waiting, roaming, data)
- **Authentication key** reference
- **The current location area**, and crucially **which MSC/VLR the subscriber is visiting right now**

GfG makes the key operational point: **it is the job of the HLR to keep track of the MSC/VLR the MS visits, so that the authentication process of the subscriber becomes easier.** Each subscriber belongs to **exactly one HLR for life** — their "home".

#### 2. VLR — Visitor Location Register
The **temporary** database attached to an MSC. GfG defines it as **a database with the exact location of all mobile subscribers currently present in the service area of the MSC**, and says it **contains a copy of most of the data stored in the HLR, which is temporary and exists only until the subscriber is active** in that area.

What it does:
- Holds a **downloaded copy** of the subscriber's HLR record while they are in this MSC's area
- Stores temporary data: location, preferences, allowed services, and the **TMSI**
- **Works with the MSC to run authentication** — before setting up a call, the MSC checks subscriber data in the VLR
- Allocates the **MSRN** when an incoming call must be routed

When the subscriber leaves the area, the VLR record is deleted and the new VLR downloads a fresh copy from the HLR.

#### 3. AuC — Authentication Centre
GfG says simply that it **performs authentication of subscribers**. In detail it is a **protected database that stores a copy of the secret key held on each subscriber's SIM**, used for **authentication and ciphering of the radio channel**.

It is usually built physically together with the HLR, but it is logically separate and far more heavily protected, because the secret keys are the crown jewels of the operator.

#### 4. EIR — Equipment Identity Register
GfG describes it as **a database of valid mobile equipment on the network**. It checks the **IMEI** — the handset, not the person — and classically holds three lists:

| List | Meaning |
|---|---|
| **White list** | Approved handsets, allowed on the network |
| **Grey list** | Handsets under observation (faulty, or being monitored) |
| **Black list** | **Stolen or barred** handsets, refused service |

**This is how a stolen phone can be blocked even when the thief inserts a new SIM** — because the block is on the IMEI, not the IMSI.

### HLR vs VLR — the comparison that is always asked

| Point | **HLR** | **VLR** |
|---|---|---|
| Full name | Home Location Register | Visitor Location Register |
| Data lifetime | **Permanent** | **Temporary** — only while the subscriber is active in that area |
| How many per operator | Usually **one logical HLR** per subscriber (their home) | **One per MSC** area |
| What it stores | IMSI, MSISDN, subscribed services, authentication key, current MSC/VLR | A **copy of most HLR data**, plus TMSI and exact location |
| Knows location to | Which **MSC/VLR area** the subscriber is in | The **exact location** within that area |
| Who it serves | All of that operator's subscribers, wherever they are | Only the subscribers **currently present** in this area |
| Source of its data | The operator's own records | **Downloaded from the HLR** |

**One-line memory hook: HLR = permanent home record; VLR = temporary visitor copy.**

### How the registers cooperate — an incoming call
This is the classic written question, and GfG's mobile-terminated call article gives the sequence:
1. The dialled number's **country code is used to find the subscriber's location** and the MSC they are linked to.
2. The **GMSC** (the gateway MSC that receives the call from outside) asks the **HLR**: "where is this subscriber?"
3. Because the **HLR tracks which MSC/VLR the phone is visiting**, it can ask that VLR for a temporary routing number.
4. The MSC generates an **MSRN (Mobile Station Roaming Number)** so the call can be routed to the correct MSC.
5. That MSC **pages all its BSCs**, and each BSC pages its BTSs.
6. A **radio channel is established**, the phone replies, and it **rings**.

![Mobile Terminated Call flow in GSM, numbered 1 to 11: the PSTN sends the MSISDN to the GMSC, the GMSC queries the HLR, the HLR asks the VLR and receives the MSRN, the MSRN is returned to the GMSC which routes the call to the MSC, the MSC pages through the BSC and BTS in the BSS, and the call reaches the MS](images/gsm-mt-call-flow.png)

*Follow the numbers and the role of each database becomes obvious. The call arrives from the **PSTN carrying only the MSISDN** (the dialled number), which says nothing about where the subscriber physically is. The **GMSC** is the gateway that receives it and asks the **HLR**. The HLR knows only which **MSC/VLR area** the subscriber is in, so it asks that **VLR**, which issues a temporary **MSRN (Mobile Station Roaming Number)**. That MSRN is a routable number, so the GMSC can now forward the call to the correct **MSC**. The MSC then **pages** through the **BSC** and its **BTS** towers, the handset answers, a traffic channel is assigned and the phone rings. The two identifiers are the thing to remember: **MSISDN gets the call to the network, MSRN gets it to the right switch**. (Diagram: GeeksforGeeks, "How Incoming Calls to a Mobile Phone are Handled in GSM?".)*
*No freely licensed diagram of this register interaction was available, so it is drawn here. The solid line is the call path; the dotted lines are the two checking registers.*

---

### Part B — how the registers evolved into HSS and UDM

As networks moved to all-IP, the old SS7-based registers were replaced.

#### HSS — Home Subscriber Server (3G IMS, 4G LTE)
The **HSS is the HLR and the AuC merged into one node**, rebuilt for an IP network.

- It is **the central database of the mobile network containing user-related information such as subscription, location and identification information**.
- It speaks **Diameter** instead of the old **SS7/MAP** protocol.
- In LTE it connects to the **MME over the S6a interface**, supplying authentication vectors and the subscriber's **EPS subscribed QoS profile** and **APN-AMBR**.
- In **IMS** it additionally stores **private and public user identities (IMPI/IMPU), IMS access parameters and service triggering information**, and is reached by the I-CSCF and S-CSCF over the **Cx** interface and by application servers over **Sh**.
- **SLF (Subscription Locator Function):** when a network has **more than one HSS**, the SLF maps a user address to the right HSS. (If there is only one HSS, no SLF is needed.)

#### UDM + UDR + AUSF (5G)
5G splits the HSS into separate functions, following the general 5G principle of separating logic from data:

| Function | Role |
|---|---|
| **UDM (Unified Data Management)** | The **stateless front-end logic** — manages identity, access authorisation and which functions serve a user |
| **UDR (Unified Data Repository)** | The **storage** — actually holds the subscriber data that UDM works with |
| **AUSF (Authentication Server Function)** | Performs the **authentication** (the old AuC job) |
| **SIDF (Subscription Identifier De-concealing Function)** | Sits **inside the UDM**; decrypts **SUCI back to SUPI** |

**Why split UDM from UDR?** Because a stateless front end can be scaled up and down freely in a cloud, while the data sits safely in one place. This is the same thinking behind the control/user plane split elsewhere in 5G.

### HLR vs HSS vs UDM+UDR — the evolution table

| Point | **HLR (2G/3G)** | **HSS (4G LTE / IMS)** | **UDM + UDR (5G)** |
|---|---|---|---|
| What it is | Subscriber master database | **HLR + AuC merged** | **HSS split into logic + storage** |
| Protocol | **SS7 / MAP** | **Diameter** | **HTTP/2 service-based (SBA)** |
| Main interface | MAP to MSC/VLR | **S6a** to MME; **Cx/Sh** in IMS | **N8, N10, N13** service interfaces |
| Authentication done by | **AuC** (separate) | **Built into the HSS** | **AUSF** (separate function again) |
| Privacy function | None | None | **SIDF** inside UDM (SUCI to SUPI) |
| Data and logic | Together | Together | **Separated** (UDM logic, UDR data) |
| Multi-database locator | — | **SLF** | **NRF** discovery |

**The one-line story to remember: HLR + AuC -> HSS -> UDM + UDR + AUSF.**

### Part C — other registry systems worth naming
- **EIR** survives into 5G as the **5G-EIR**, still checking the IMEI (called **PEI**, Permanent Equipment Identifier, in 5G).
- **SPR (Subscription Profile Repository)** stores policy and charging subscription data used by the PCRF/PCF.
- **MNP (Mobile Number Portability) database** — when a subscriber keeps their number but changes operator, the number no longer reveals the operator, so a central database must be queried to find out which network now owns that number. **Bangladesh launched MNP in October 2018.**
- **ENUM** — maps an **E.164 telephone number to a SIP URI** using DNS, used in IMS.
- **NRF (Network Repository Function)** — not a subscriber register, but the 5G *directory of network functions*; mentioning the difference shows good understanding.

### Common exam traps & quick MCQ facts
- **HLR = permanent, one home per subscriber. VLR = temporary, one per MSC area.**
- The **VLR holds a copy of most of the HLR data**, and only while the subscriber is active there.
- The **HLR tracks which MSC/VLR the subscriber is visiting** — that is how incoming calls are routed.
- **MSRN** is the temporary routing number used to deliver an incoming call.
- **AuC** stores a **copy of the SIM's secret key** and is used for **authentication and radio ciphering**.
- **EIR checks the IMEI** (the handset) with **white / grey / black lists** — this is how **stolen phones are blocked**.
- **HSS = HLR + AuC merged**, uses **Diameter**; **HLR used SS7/MAP**.
- **S6a** connects **MME and HSS**. In IMS, **Cx** connects CSCF to HSS, **Sh** connects application server to HSS.
- **SLF is needed only when there is more than one HSS.**
- In 5G: **UDM = stateless logic, UDR = data storage, AUSF = authentication, SIDF = SUCI de-concealment.**
- 5G replaces IMEI with **PEI**, still checked by the **5G-EIR**.
- Before setting up a call the **MSC checks the subscriber data in the VLR**.
- **NRF is a network-function directory, not a subscriber database** — do not confuse it with UDR.

### How to answer the previous questions
This topic has no direct previous question in the bank, although the Cellular Networks topic already lists HLR, VLR, AuC and EIR as parts of the GSM NSS. Likely MCQ forms: "Which register is temporary?" (VLR), "Which database stores the IMEI lists?" (EIR), "HSS is a combination of which two?" (HLR + AuC), "Which protocol does the HSS use?" (Diameter), "Which 5G function stores subscriber data?" (UDR). For a written answer use: why mobile networks need registers -> the four GSM registers one by one -> the HLR vs VLR table -> the incoming-call cooperation flow -> HSS as HLR+AuC with Diameter -> the 5G split into UDM/UDR/AUSF/SIDF -> the evolution table.

*Source (GfG): gsm-in-wireless-communication (the HLR as reference database for subscriber ID, location and authentication key; the VLR as a database of the exact location of subscribers in the MSC service area holding a temporary copy of HLR data; the EIR as a database of valid mobile equipment; the AuC performing authentication), traditional-wireless-mobile-communication (the HLR storing IMSI, subscribed services and current location area), how-incoming-calls-to-a-mobile-phone-are-handled-in-gsm (the HLR tracking the visited MSC/VLR to ease authentication, MSRN generation, the paging sequence, and the MSC checking subscriber data in the VLR before call set-up) — https://www.geeksforgeeks.org/gsm-in-wireless-communication/ , https://geeksforgeeks.org/traditional-wireless-mobile-communication , https://www.geeksforgeeks.org/how-incoming-calls-to-a-mobile-phone-are-handled-in-gsm/ . GeeksforGeeks has no article on the HSS, UDM or UDR, so Part B comes from the best available internet sources, all read for this note: the IMS HSS description (central database of subscription, location and identification information; private and public identities; IMS access parameters and service triggering information; SLF needed when more than one HSS exists) in "Cloudifying the 3GPP IP Multimedia Subsystem" — https://arxiv.org/pdf/1512.00434 ; Nick vs Networking, "5GC for EPC Folks" (HSS functions now split across UDM and AUSF) — https://nickvsnetworking.com/5gc-for-epc-folks-control-plane-signalling/ ; GfG 5G Network Architecture (UDM managing identity and access while UDR stores the data UDM uses; AUSF handling authentication and privacy) — https://www.geeksforgeeks.org/computer-networks/5g-network-architecture/ ; 5G Hub on the SIDF inside the UDM — https://5ghub.us/subscriber-privacy-in-5g-network/ ; the AuC storing a copy of the SIM secret key for authentication and radio-channel ciphering, from a USPTO authentication-centre patent background — https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/H1918 . The EIR white/grey/black list breakdown, SPR, ENUM, PEI and the Bangladesh MNP date are standard knowledge.*

## Radio Communication Basics (dB, Link Budget, Propagation & Fading) (for BTCL AM syllabus) (0, 0)

**Why it may come in exams:** "Radio Communication Basics" is its own line in the BTCL AM (Technical) syllabus. The marks here come from **small numerical questions** (dB conversions, path loss, Shannon capacity) and from **fading type definitions**. Both are easy once the few formulas below are memorised.

*(Modulation schemes, multiplexing and spread spectrum are already covered in this file under **Signals & Modulation**, **Multiplexing** and **Spread Spectrum & CDMA** — this topic covers what those sections do not: power maths, link budget, propagation and fading.)*

---

### Part A — the decibel, and why engineers love it

Radio powers vary enormously: a transmitter may send 20 watts and the receiver may get 0.000000001 watts. Writing those numbers is painful, so engineers use **logarithms**. The benefit is that **multiplication becomes addition** — a whole link can be worked out by adding and subtracting.

| Unit | Meaning | Reference |
|---|---|---|
| **dB** | A **ratio** between two powers — a gain or a loss | No reference; it is relative |
| **dBm** | An **absolute power**, referenced to **1 milliwatt** | **0 dBm = 1 mW** |
| **dBW** | An absolute power referenced to **1 watt** | 0 dBW = 1 W = **30 dBm** |
| **dBi** | Antenna gain compared with an **isotropic** (perfect point) radiator | — |
| **dBd** | Antenna gain compared with a **half-wave dipole** | **dBi = dBd + 2.15** |

**The formula:** `power in dB = 10 × log10(P2 / P1)`

**The three numbers that answer most MCQs:**

| Change | Means |
|---|---|
| **+3 dB** | Power **doubled** |
| **-3 dB** | Power **halved** |
| **+10 dB** | Power **×10** |
| **+20 dB** | Power **×100** |
| **0 dBm** | **1 mW** |

**Worked example 1.** A transmitter outputs 2 W. What is that in dBm?
2 W = 2000 mW. `10 × log10(2000) = 10 × 3.301 = **33 dBm**`.
Quick check without a calculator: 1 W = 1000 mW = 30 dBm, and doubling adds 3 dB, so 2 W = 33 dBm. ✔

**Worked example 2.** An amplifier has 13 dB gain and the input is 0 dBm. Output?
`0 + 13 = 13 dBm`. And 13 dB = 10 dB + 3 dB = ×10 then ×2 = **×20**, so 1 mW becomes 20 mW. ✔

**Worked example 3.** A cable loses 3 dB and an antenna gives 17 dBi. Net?
`-3 + 17 = +14 dB`. **This is the whole point of dB — you just add.**

---

### Part B — free space path loss and the Friis equation

As a radio wave spreads out, its power thins over the surface of an expanding sphere, so the received power falls with the **square of the distance**.

**The Friis form, as GfG writes it:**

```
Pt / Pr = (4πd)² / (Gt · Gr · λ²)  =  (4πfd)² / (Gt · Gr · c²)
```

where **Pt** = transmit power, **Pr** = receive power, **d** = distance between the antennas, **λ** = wavelength, **f** = frequency, **Gt / Gr** = transmit and receive antenna gains, **c** = speed of light (≈ 3 × 10⁸ m/s).

*(Note: GfG writes the ratio as Pt/Pr, which is the loss. The same relation written the other way round, Pr/Pt, is the gain. Check which way round a question wants before substituting.)*

**The practical dB version — memorise this one:**

```
FSPL (dB) = 32.44 + 20·log10( d in km ) + 20·log10( f in MHz )
```

**Worked example.** A link runs 10 km at 900 MHz.
- `20 × log10(10) = 20`
- `20 × log10(900) = 20 × 2.954 = 59.1`
- `FSPL = 32.44 + 20 + 59.1 = **111.5 dB**`

**Two facts that fall straight out of the formula and are often asked:**
- **Double the distance -> +6 dB more loss** (because 20·log10(2) = 6).
- **Double the frequency -> +6 dB more loss.** This is exactly why **high-frequency mmWave 5G needs many small cells** while 900 MHz travels far — a point worth writing in any 5G answer.

---

### Part C — the link budget

A **link budget** is an accounting of **all the gains and losses from the transmitter, through the medium, to the receiver**. Because everything is in dB, it is one addition sum:

```
Pr (dBm) = Pt (dBm) + Gt (dBi) + Gr (dBi) − FSPL (dB) − other losses (dB) − fade margin (dB)
```

| Term | Meaning |
|---|---|
| **Pt** | Transmit power |
| **Gt, Gr** | Transmit and receive **antenna gains** |
| **FSPL** | Free space path loss |
| **Other losses** | Feeder/cable loss, connector loss, body loss, atmospheric and rain absorption |
| **Fade margin** | Extra decibels kept in hand to survive **fading** |
| **Receiver sensitivity** | The weakest signal the receiver can still decode |

**The link works if `Pr` is greater than the receiver sensitivity.** The difference between them is the **system margin**.

**Worked example.** Pt = 43 dBm, Gt = 17 dBi, Gr = 2 dBi, FSPL = 111.5 dB, cable loss 3 dB, fade margin 10 dB.
`Pr = 43 + 17 + 2 − 111.5 − 3 − 10 = **−62.5 dBm**`
If the receiver sensitivity is −100 dBm, there is **37.5 dB of margin**, so the link is comfortable.

**Why a fade margin at all?** Because fading is random. Rather than predicting every fade, engineers simply **add some margin depending on the expected severity**. Mitigation techniques such as **antenna diversity or frequency hopping** reduce how much margin is needed.

#### Noise — the floor you cannot go below
Every resistor and every receiver generates **thermal noise**:

```
N = k · T · B
```
where **k = 1.38 × 10⁻²³ J/K** (Boltzmann's constant), **T** = temperature in kelvin, **B** = bandwidth in Hz.

At room temperature this works out to a **noise floor of −174 dBm per hertz**. So:
`Noise power (dBm) = −174 + 10·log10(B in Hz) + NF`, where **NF (noise figure)** is how much extra noise the receiver itself adds.

**Worked example.** For a 20 MHz LTE channel: `−174 + 10·log10(20,000,000) = −174 + 73 = −101 dBm`. With a 5 dB noise figure the real floor is about **−96 dBm**.

#### The quality measures

| Term | Meaning |
|---|---|
| **SNR** | **S**ignal-to-**N**oise **R**atio |
| **SINR** | Signal to **Interference + Noise** Ratio — the one that matters in cellular, because other cells interfere |
| **C/I** | Carrier-to-Interference ratio |
| **BER** | **B**it **E**rror **R**ate — fraction of bits received wrongly |
| **EVM** | Error Vector Magnitude — how far the received symbol sits from where it should be |
| **RSSI / RSRP / RSRQ** | Received signal strength indicators used in LTE measurement reports |

---

### Part D — channel capacity: Shannon vs Nyquist

These two are constantly confused, and telling them apart is worth easy marks.

| | **Nyquist** | **Shannon** |
|---|---|---|
| Formula | `C = 2 · B · log2(M)` | `C = B · log2(1 + S/N)` |
| Assumes | A **noiseless** channel | A **noisy** channel |
| Depends on | **Number of signal levels M** | **Signal-to-noise ratio** |
| Tells you | The maximum rate for a given number of levels | The absolute theoretical ceiling |

**Memory hook: Nyquist counts *levels*, Shannon counts *noise*.**

**Worked example (Shannon).** B = 20 MHz, SNR = 30 dB.
30 dB as a plain ratio = 10³ = 1000.
`C = 20 × 10⁶ × log2(1001) ≈ 20 × 10⁶ × 9.97 ≈ **199 Mbps**`

**Worked example (Nyquist).** B = 3000 Hz, 16 levels.
`C = 2 × 3000 × log2(16) = 2 × 3000 × 4 = **24,000 bps**`

**Useful shortcut:** SNR in dB divided by 3 gives roughly the bits per second per hertz, so 30 dB ≈ 10 bps/Hz. ✔ (matches the answer above)

---

### Part E — fading

**Fading is the fluctuation of a radio signal's strength and quality over time and distance.** GfG attributes it to **multipath propagation, atmospheric conditions and moving objects in the transmission path**, and notes that the effect is **especially significant in high-frequency bands**.

![Classification tree of fading: the box "Fading" splits into "Small Scale Fading" and "Large Scale Fading"; small scale fading splits further into "Multipath delay spread" and "Dopplers Spread", while large scale fading splits into "Path Loss" and "Shadowing"](images/fading-types-gfg.png)

*This single tree is the skeleton of the whole topic, and if you can redraw it from memory you can answer almost any fading question. **Left branch = small scale**, caused by the signal arriving by several paths at once, changing over centimetres and microseconds. **Right branch = large scale**, caused by distance and big obstacles, changing over kilometres and minutes. (Diagram: GeeksforGeeks, "Fading in Wireless Communication".)*

#### Small-scale fading
Caused mainly by **multipath propagation** — reflection, diffraction and scattering. Signal strength varies over **short distances, from a few centimetres to a few metres**, and can change **within microseconds or less**. The effects are interference and distortion.

**1. Multipath delay spread.** Copies of the signal arrive at different times, causing rapid amplitude and phase variation. If one symbol's echo overlaps the next symbol, you get **ISI (Inter-Symbol Interference)**. The **RMS delay spread** measures how spread out the arrivals are:
- **Large RMS delay spread -> more frequency-selective channel**
- **Small RMS delay spread -> flatter channel**

**2. Doppler spread.** Relative motion between transmitter and receiver **shifts the signal frequency** (Doppler shift), producing rapid amplitude and phase change. **Doppler spread** measures how fast that shift is changing: **larger spread means the channel varies faster**.

The Doppler shift itself is:
```
fd = (v · f) / c            (or equivalently v / λ)
```
**Worked example.** A train at 30 m/s (108 km/h) using a 1800 MHz carrier:
`fd = (30 × 1800×10⁶) / (3×10⁸) = **180 Hz**`

#### Large-scale fading
Occurs when **obstacles block or shadow the wave**, causing large signal loss. It varies over **long distances (typically kilometres)** and changes **slowly, over seconds to minutes**. It affects the **whole signal**, not individual bits.

**1. Path loss.** The reduction in power as the signal travels, depending on distance, frequency, obstacles and environment (the FSPL formula in Part B). **Mitigation:** raise transmit power, use directional antennas, or shorten the distance.

**2. Shadowing.** Obstacles make the received power vary as the receiver moves. It is normally modelled as **log-normal**, with a mean and standard deviation set by the environment. **Mitigation:** diversity, or signal processing that estimates and compensates for it.

#### Small-scale vs large-scale — GfG's comparison table

| Parameter | **Small-Scale** | **Large-Scale** |
|---|---|---|
| Time variation | **Rapid** | **Slow** |
| Cause | **Multipath** | **Obstacles and distance** |
| Typical scale | **Centimetres to metres** | **Kilometres** |
| Effect | Deep fades, interference, distortion | Reduced overall received power |
| Mitigation | Equalization, diversity, adaptive modulation | Power control, antenna placement, repeaters, site diversity |

#### Statistical fading models

| Model | When it applies | Typical environment |
|---|---|---|
| **Rayleigh** | **No line of sight (NLOS)** — only scattered paths | **Dense urban areas** |
| **Rician** | **A dominant line-of-sight component plus weaker multipath** | Indoors with reflective surfaces, open areas |
| **Nakagami** | Moderate-to-severe multipath, a flexible general model | Mobile communication, satellite links |
| **Weibull** | Channels whose fading conditions change over time | Varying environments |

**The one-line exam answer: Rayleigh = NLOS, Rician = LOS present.**

#### Two more classifications (not on the GfG page, but standard and often asked)
| Pair | Distinction |
|---|---|
| **Flat vs frequency-selective** | **Flat**: the whole signal bandwidth fades together (delay spread small). **Frequency-selective**: some frequencies fade while others do not (delay spread large, causes ISI) |
| **Fast vs slow** | **Fast**: the channel changes within one symbol (high Doppler). **Slow**: the channel stays steady over many symbols |

#### Mitigation techniques (GfG list)
- **Diversity** — combine several antennas, channels or paths carrying the same transmission (space, frequency, time and polarization diversity).
- **Equalization** — digital signal processing that undoes the time dispersion caused by multipath or Doppler.
- **Power control** — adjust transmit power to hold quality steady.
- **Robust modulation and coding** — schemes such as QPSK or 16-QAM that tolerate more noise and distortion.
- **Adaptive modulation** — change the modulation and data rate to match the channel.
- **Antenna placement, repeaters and site diversity** — for large-scale fading.
- (Standard additions: **OFDM**, which splits the channel into many narrow sub-carriers so that a frequency-selective channel looks flat to each one, and **MIMO / beamforming**.)

#### Empirical propagation models to know by name
- **Okumura-Hata** — the classic model for urban/suburban/rural path loss in the 150–1500 MHz range.
- **COST-231 Hata** — the extension to 2000 MHz, used for PCS/3G planning.
- **Friis** — free space only, the ideal case.

---

### Part F — antennas, bands and duplexing (quick reference)

| Antenna term | Meaning |
|---|---|
| **Gain** | Combines the antenna's **directivity and efficiency**; how well it concentrates power in a chosen direction (transmit) or collects it (receive). Measured in **dBi** |
| **Directivity** | How focused the radiation pattern is, ignoring losses |
| **Beamwidth** | The angular width of the main lobe (usually at the −3 dB points) |
| **VSWR** | Voltage Standing Wave Ratio — how well the antenna is matched. **Ideal = 1:1**, acceptable **below 1.5** |
| **Return loss** | The dB version of the same idea — higher is better |
| **Polarization** | Orientation of the wave: vertical, horizontal, or **cross/slant (±45°)** as used on mobile sectors |
| **Isotropic** | A theoretical point source radiating equally in all directions — the 0 dBi reference |
| **Half-wave dipole** | The practical reference antenna, **2.15 dBi** |
| **Yagi** | Directional, used for point-to-point |
| **Parabolic dish** | Very high gain, narrow beam, used for microwave backhaul |
| **Sectoral panel** | What is actually on a mobile tower, typically covering 120° |

**Frequency bands:**

| Band | Range | Typical use |
|---|---|---|
| **HF** | 3–30 MHz | Long-distance shortwave |
| **VHF** | **30–300 MHz** | FM radio, TV |
| **UHF** | **300 MHz – 3 GHz** | **Most mobile: GSM 900/1800, LTE, sub-3 GHz 5G**, Wi-Fi 2.4 GHz |
| **SHF** | **3–30 GHz** | Microwave backhaul, satellite, Wi-Fi 5 GHz, 5G mid-band |
| **EHF** | **30–300 GHz** | **mmWave 5G**, very short range |

**Duplexing and access:**
- **FDD (Frequency Division Duplex):** uplink and downlink use **different frequencies**, simultaneously. Needs paired spectrum.
- **TDD (Time Division Duplex):** uplink and downlink use the **same frequency at different times**. Needs accurate time synchronisation (see the backhaul topic).
- **Multiple access:** **FDMA** (split by frequency), **TDMA** (split by time slots), **CDMA** (all share the band, separated by codes), **OFDMA** (many orthogonal sub-carriers — LTE and 5G).

### Common exam traps & quick MCQ facts
- **0 dBm = 1 mW. 30 dBm = 1 W.** **dB is a ratio; dBm is an absolute power.**
- **+3 dB = double, −3 dB = half, +10 dB = ten times, +20 dB = hundred times.**
- **dBi = dBd + 2.15.** A **half-wave dipole = 2.15 dBi**; an **isotropic antenna = 0 dBi**.
- **FSPL (dB) = 32.44 + 20log10(d in km) + 20log10(f in MHz).**
- **Doubling distance or doubling frequency each add 6 dB of loss.**
- A link budget is just **addition in dB**; the link works if received power exceeds **receiver sensitivity**.
- **Fade margin** is spare dB kept for fading; diversity and frequency hopping reduce how much is needed.
- **Thermal noise N = kTB**, k = 1.38×10⁻²³; the **noise floor is −174 dBm/Hz**.
- **Nyquist C = 2B·log2(M)** is for a **noiseless** channel; **Shannon C = B·log2(1+S/N)** is for a **noisy** one.
- **Fading splits into small-scale (multipath delay spread, Doppler spread) and large-scale (path loss, shadowing).**
- **Small-scale varies over centimetres-to-metres and microseconds; large-scale over kilometres and minutes.**
- **Shadowing is modelled as log-normal.**
- **Rayleigh = NLOS; Rician = LOS present.** Nakagami and Weibull are the flexible general models.
- **Large RMS delay spread -> frequency-selective channel; small -> flat.**
- **Doppler shift fd = v·f/c.** Higher speed or higher frequency means more Doppler.
- **ISI is caused by multipath delay spread**, and **OFDM** is the standard cure.
- **VSWR ideal is 1:1**, acceptable below 1.5.
- **UHF = 300 MHz to 3 GHz** and carries most mobile service; **EHF = 30-300 GHz** is mmWave.
- **FDD uses different frequencies; TDD uses different times** and therefore needs time synchronisation.
- **Okumura-Hata** (150-1500 MHz) and **COST-231** (up to 2000 MHz) are the empirical path-loss models.

### How to answer the previous questions
This topic has no direct previous question of its own, but the existing **Bandwidth, Data Rate, Delay & Noise (Nyquist, Shannon)** topic in this file already carries many related numerical questions, and **Signals & Modulation** covers the waveform side. Likely MCQ forms here: "0 dBm equals?", "+3 dB means?", "Rayleigh fading occurs when?", "Which fading is caused by obstacles?", "Doppler shift formula?", "Shannon vs Nyquist — which uses SNR?". For a written answer use: why dB is used -> the dB table with a worked example -> FSPL formula and example -> the link budget sum with an example -> noise floor -> Shannon vs Nyquist -> the fading tree -> small vs large scale table -> fading models -> mitigation -> antenna and band reference.

*Source (GfG): fading-in-wireless-communication (the definition of fading and its causes; the small-scale and large-scale split with the classification diagram; multipath delay spread, RMS delay spread and ISI; Doppler spread; path loss with the Friis/free-space formula in both λ and f forms; shadowing as log-normal; the Rayleigh, Rician, Nakagami and Weibull models; the small-scale versus large-scale comparison table; and the mitigation list of diversity, equalization, power control, robust and adaptive modulation, antenna placement, repeaters and site diversity) — https://www.geeksforgeeks.org/fading-in-wireless-communication/ . GeeksforGeeks has no dedicated link-budget or decibel article, so Parts A, C and D come from the best available internet sources, all read for this note: the link budget as an accounting of all gains and losses through the medium including propagation attenuation, antenna gains and feedline losses, and antenna gain as directivity combined with electrical efficiency — https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10390317 ; the Friis equation written in log scale (received dBm = transmit dBm + gains in dBi + 20log10(λ/4πd)) and the practice of adding a margin for randomly varying fading — https://arxiv.org/pdf/2211.16850 , https://arxiv.org/pdf/0804.2708 . The 32.44 constant form of FSPL, the kTB noise floor of −174 dBm/Hz, the Shannon and Nyquist formulas, the flat/frequency-selective and fast/slow classifications, the antenna reference table, the frequency band ranges, FDD/TDD and the Okumura-Hata and COST-231 model names are standard textbook knowledge.*
