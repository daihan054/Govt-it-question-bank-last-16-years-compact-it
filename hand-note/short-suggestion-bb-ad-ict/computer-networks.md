# Computer Networking — Short Suggestion (Bangladesh Bank AD)

Extracted from `hand-note/computer-networks.md` — only the topics from Sir's short suggestion list. Counts are written as **(MCQ count, Written count)**.

## Topics

1. OSI Model (8, 31)
2. TCP/IP Model (3, 13)
3. OSI vs TCP/IP Comparison (0, 8)
4. TCP & UDP (Transport Layer) (7, 19)
5. IPv4 Addressing (Classes, Private/Public, Loopback) (16, 31)
6. IPv6 Addressing (13, 13)
7. Subnetting, CIDR & VLSM (22, 83)
8. MAC Address, ARP, RARP & ICMP (5, 11)
9. DNS (Domain Name System) (6, 14)
10. DHCP & APIPA (10, 13)
11. NAT & PAT (0, 15)
12. Routing & Routing Protocols (12, 18)
13. Firewall & Network Security (1, 1)
14. Network Design (Hierarchical Model, Redundancy & High Availability) (0, 0)

---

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

```mermaid
flowchart TD
  L7["7 Application"] --> L6["6 Presentation"]
  L6 --> L5["5 Session"]
  L5 --> L4["4 Transport"]
  L4 --> L3["3 Network"]
  L3 --> L2["2 Data Link"]
  L2 --> L1["1 Physical"]
```
On the sender's side data moves down the stack to the wire. On the receiver's side it moves back up.

```mermaid
flowchart LR
  subgraph A["Host A"]
    A7["7-5 App/Pres/Sess"] --> A4["4 Transport"] --> A3["3 Network"] --> A2["2 Data Link"] --> A1["1 Physical"]
  end
  subgraph R["Router"]
    R1["1 Physical"] --> R2["2 Data Link"] --> R3["3 Network"] --> R2b["2 Data Link"] --> R1b["1 Physical"]
  end
  subgraph B["Host B"]
    B1["1 Physical"] --> B2["2 Data Link"] --> B3["3 Network"] --> B4["4 Transport"] --> B7["7-5 App/Pres/Sess"]
  end
  A1 --> R1
  R1b --> B1
```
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

```mermaid
flowchart TD
  A["Application: HTTP, DNS, SMTP"] --> T["Transport: TCP, UDP"]
  T --> I["Internet: IP, ICMP, ARP"]
  I --> N["Network Access: Ethernet, Wi-Fi"]
```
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

```mermaid
flowchart LR
  subgraph OSI
    O7["Application / Presentation / Session"]
    O4["Transport"]
    O3["Network"]
    O2["Data Link / Physical"]
  end
  subgraph TCPIP
    T4["Application"]
    T3["Transport"]
    T2["Internet"]
    T1["Network Access"]
  end
  O7 --- T4
  O4 --- T3
  O3 --- T2
  O2 --- T1
```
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

```mermaid
sequenceDiagram
  participant C as Client
  participant S as Server
  C->>S: SYN (seq = 1000)
  S->>C: SYN-ACK (seq = 5000, ack = 1001)
  C->>S: ACK (seq = 1001, ack = 5001)
  Note over C,S: Connection ESTABLISHED
```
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

```mermaid
flowchart TD
  IP["IPv4 address (32 bits)"] --> N["Network ID"]
  IP --> H["Host ID"]
  N --> C["Class A, B, C decides how many bits"]
  H --> S["All 0s = network address, all 1s = broadcast"]
```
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

```mermaid
sequenceDiagram
  participant H as Host
  participant R as Router
  H->>H: Make link-local fe80::IID and run DAD (NS)
  H->>R: Router Solicitation to ff02::2
  R->>H: Router Advertisement (prefix, gateway, M/O flags)
  H->>H: Global address = prefix + IID, DAD again
```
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

```mermaid
flowchart LR
  A["192.168.1.0/24 (256 addresses)"] --> B["Sales /25 (126 hosts)"]
  A --> C["Development /26 (62 hosts)"]
  A --> D["Accounts /27 (30 hosts)"]
  A --> E["Management /29 (6 hosts)"]
```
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

```mermaid
sequenceDiagram
  participant A as Host A
  participant All as All hosts on the LAN
  participant B as Host B
  A->>All: ARP request (broadcast): who has IP of B?
  B->>A: ARP reply (unicast): my MAC is xx
```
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

```mermaid
flowchart LR
  B["Browser"] -->|"1. IP of www.example.com?"| R["Resolver (ISP)"]
  R -->|"2. ask"| RT["Root server"]
  RT -->|"3. go to .com TLD"| R
  R -->|"4. ask"| T["TLD server (.com)"]
  T -->|"5. go to authoritative"| R
  R -->|"6. ask"| A["Authoritative server"]
  A -->|"7. 93.184.x.x"| R
  R -->|"8. 93.184.x.x"| B
```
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

```mermaid
sequenceDiagram
  participant C as Client (no IP)
  participant S as DHCP Server
  C->>S: DHCPDISCOVER (broadcast, 0.0.0.0 to 255.255.255.255)
  S->>C: DHCPOFFER (IP + mask + gateway + DNS + lease)
  C->>S: DHCPREQUEST (broadcast: I choose this server)
  S->>C: DHCPACK (IP is yours for the lease time)
  Note over C: Uses IP, renews at T1 = 50 percent of lease
```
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

```mermaid
flowchart LR
  P1["PC 192.168.1.10"] --> R["NAT router"]
  P2["PC 192.168.1.11"] --> R
  R -->|"Public IP 203.0.113.5"| I["Internet"]
```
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

```mermaid
flowchart LR
  subgraph AS1["AS 100 (ISP-1) - IGP: OSPF"]
    A1["R1"] --- A2["R2"]
  end
  subgraph AS2["AS 200 (ISP-2) - IGP: RIP/EIGRP"]
    B1["R3"] --- B2["R4"]
  end
  A2 ==>|"eBGP (EGP)"| B1
```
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

```mermaid
flowchart LR
  PC["PC 1"] --> R1["Router R1"]
  R1 -->|"Best path"| R2["Router R2"]
  R1 -.->|"Backup path"| R3["Router R3"]
  R2 --> S["Server"]
  R3 -.-> S
```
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

```mermaid
flowchart LR
  I["Internet"] --> F["Firewall (rules)"]
  F --> D["DMZ: web, mail servers"]
  F --> L["Inner LAN"]
```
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

```mermaid
flowchart TD
    Core["Core Layer - high-speed backbone"]
    D1["Distribution Layer - routing, ACL, redundancy"]
    D2["Distribution Layer - routing, ACL, redundancy"]
    A1["Access Layer - end-user switches"]
    A2["Access Layer - end-user switches"]
    Core --> D1
    Core --> D2
    D1 --> A1
    D2 --> A2
```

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
