# Data Communication & Computer Networks — Short Suggestion Hand-Note

> **Petrobangla Short Suggestion & AD (ICT) Course Fast Revision Note**

### Course Outline Coverage:
- **Lec-01:** OSI Model, TCP/IP Model
- **Lec-02:** DNS, DHCP, NAT, PAT, ARP, Networking Device
- **Lec-03:** Error Detection and Control related Math, IPv4 & IPv6
- **Lec-04:** Subnetting, VLSM related Math
- **Lec-05:** Noise Related math, Bandwidth math, Multiplexing math, PCM math

---

## Table of Contents

- [OSI Model (Source: `computer-networks.md`)](#osi-model)
- [TCP/IP Model (Source: `computer-networks.md`)](#tcpip-model)
- [OSI vs TCP/IP Comparison (Source: `computer-networks.md`)](#osi-vs-tcpip-comparison)
- [DNS (Domain Name System) (Source: `computer-networks.md`)](#dns-domain-name-system)
- [DHCP & APIPA (Source: `computer-networks.md`)](#dhcp-apipa)
- [NAT & PAT (Source: `computer-networks.md`)](#nat-pat)
- [MAC Address, ARP, RARP & ICMP (Source: `computer-networks.md`)](#mac-address-arp-rarp-icmp)
- [Networking Devices (Hub, Switch, Router, Bridge, Gateway, Modem) (Source: `computer-networks.md`)](#networking-devices-hub-switch-router-bridge-gateway-modem)
- [Error Detection (Parity, Checksum, CRC) (Source: `computer-networks.md`)](#error-detection-parity-checksum-crc)
- [Data Link Layer, Flow Control & Congestion Control (Source: `computer-networks.md`)](#data-link-layer-flow-control-congestion-control)
- [IPv4 Addressing (Classes, Private/Public, Loopback) (Source: `computer-networks.md`)](#ipv4-addressing-classes-privatepublic-loopback)
- [IPv6 Addressing (Source: `computer-networks.md`)](#ipv6-addressing)
- [Subnetting, CIDR & VLSM (with Math) (Source: `computer-networks.md`)](#subnetting-cidr-vlsm-with-math)
- [Bandwidth, Data Rate, Delay & Noise (Nyquist, Shannon Math) (Source: `computer-networks.md`)](#bandwidth-data-rate-delay-noise-nyquist-shannon-math)
- [Multiplexing (FDM, TDM, WDM Math) (Source: `computer-networks.md`)](#multiplexing-fdm-tdm-wdm-math)
- [PCM & Sampling (Math) (Source: `computer-networks.md`)](#pcm-sampling-math)

---

## OSI Model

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

![The seven OSI layers stacked from layer 7 Application at the top down through Presentation, Session, Transport, Network, Data Link to layer 1 Physical](../images/osi-seven-layers.png)

*The seven layers, top to bottom. Remember them with **"All People Seem To Need Data Processing"** (7→1) or **"Please Do Not Throw Sausage Pizza Away"** (1→7). What each one carries is the examinable part: **Physical** moves raw **bits** over the medium; **Data Link** groups them into **frames**, adds **MAC addresses** and does error detection (**CRC**) — its sublayers are **LLC and MAC**; **Network** adds **IP addresses** and routes **packets**; **Transport** provides **end-to-end delivery** with **TCP/UDP port numbers**, splitting data into **segments**; **Session** opens, manages and closes conversations; **Presentation** handles **translation, encryption and compression**; **Application** is the layer the user's program talks to (HTTP, SMTP, FTP). The **PDU names — bits, frames, packets, segments, data** — are asked constantly, as is the fact that **encryption belongs to the Presentation layer** and **routers work at layer 3**. (Diagram: GeeksforGeeks, "OSI Model".)*
On the sender's side data moves down the stack to the wire. On the receiver's side it moves back up.

![Data flow through the OSI model: on the sending host data passes down all seven layers, crosses the physical medium to an intermediate router which processes only the lower three layers, and then travels up all seven layers on the receiving host](../images/osi-data-flow.png)

*How data actually travels, and the point is the **router in the middle**. On the sender, data goes **down** the stack, each layer adding its own **header** — that is **encapsulation**. It crosses the physical medium, and on the receiver it goes **up**, each layer stripping its own header (**de-encapsulation**). The router in between only climbs to **layer 3**: it needs the **IP address to decide where to forward**, so it has no reason to look at the transport or application layers at all. That single fact explains the whole device hierarchy — a **hub works at layer 1**, a **switch at layer 2**, a **router at layer 3**, and only the **end hosts** run the full seven. Note also that each layer **talks logically to its peer layer** on the other host (the sender's Transport layer to the receiver's Transport layer), even though the data physically travels all the way down and back up. (Diagram: GeeksforGeeks, "OSI Model Layers".)*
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

---

## TCP/IP Model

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

![The four TCP/IP layers: Application, Transport, Internet and Network Access, with their protocols listed beside each](../images/tcpip-four-layers.webp)

*The **TCP/IP model** is what the internet actually runs on, and it has **four layers** against OSI's seven. **Application** merges OSI's top three (Application, Presentation, Session) and holds **HTTP, HTTPS, FTP, SMTP, DNS, DHCP, Telnet, SSH**. **Transport** is end-to-end delivery — **TCP** (connection-oriented, reliable, ordered, with acknowledgements and retransmission) and **UDP** (connectionless, unreliable, but fast and low-overhead, used for DNS, DHCP, VoIP and streaming). **Internet** handles addressing and routing — **IP, ICMP, ARP, IGMP**. **Network Access (Link)** merges OSI's Data Link and Physical — **Ethernet, Wi-Fi, PPP**. Port numbers worth memorising: **FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67/68, HTTP 80, POP3 110, IMAP 143, HTTPS 443**. (Diagram: GeeksforGeeks, "TCP/IP Model".)*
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

---

## OSI vs TCP/IP Comparison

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

![OSI and TCP/IP models side by side, showing OSI's seven layers mapped onto TCP/IP's four, with Application, Presentation and Session all mapping to TCP/IP's Application layer and Data Link and Physical mapping to Network Access](../images/osi-vs-tcpip.webp)

*The mapping, layer by layer. **OSI's Application, Presentation and Session all collapse into TCP/IP's single Application layer**, and **Data Link plus Physical collapse into Network Access**; Transport and Network map one-to-one onto Transport and Internet.

| | **OSI** | **TCP/IP** |
|---|---|---|
| Layers | **7** | **4** |
| Developed by | **ISO** | **DARPA** |
| Role | a **theoretical reference model** | a **practical, implemented** protocol suite |
| Protocol dependence | **protocol-independent** — a generic framework | **built around its own protocols** |
| Layer coupling | strictly separated | some layers overlap |
| Transport | connection-oriented only | **both** TCP and UDP |
| Use today | **teaching, troubleshooting and vocabulary** | **what the internet actually runs on** |

**The one-line answer examiners want: OSI is the reference model used to describe and teach networking; TCP/IP is the model actually implemented.** That is also why engineers still say "a layer-3 problem" (OSI vocabulary) while the traffic itself runs on TCP/IP. (Diagram: GeeksforGeeks, "Difference between OSI and TCP/IP Model".)*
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

---

## DNS (Domain Name System)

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

![DNS resolution steps: the browser asks the resolver, which queries the root server, then the TLD server, then the authoritative name server, and finally returns the IP address to the browser](../images/dns-resolution.webp)

***DNS translates a name into an IP address**, because the network can only route to numbers. If the resolver has nothing cached it walks the hierarchy: **root server** (which knows who runs `.com`) → **TLD server** (which knows who is authoritative for `example.com`) → **authoritative server** (which holds the actual record) → the IP comes back. Only then does the browser open a TCP connection. Two distinctions get asked. **Recursive vs iterative:** the client makes a **recursive** query — "go and find me the final answer" — while the resolver makes **iterative** queries to each server, each returning a referral to the next. And **caching** is why this is fast in practice: the browser, the OS and the resolver all keep answers until the **TTL** expires. **DNS runs on port 53**, uses **UDP** for ordinary lookups and **TCP** for zone transfers and large responses. Record types: **A** (IPv4), **AAAA** (IPv6), **CNAME** (alias), **MX** (mail), **NS** (name server), **PTR** (reverse lookup). This lookup is exactly what **DNS spoofing/pharming** attacks. (Diagram: GeeksforGeeks, "Domain Name System (DNS)".)*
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

---

## DHCP & APIPA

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

![Step 1 DISCOVER: a client with no IP broadcasts a DHCP discover message to find any DHCP server](../images/dhcp-1-discover.webp)

![Step 2 OFFER: the DHCP server replies offering an IP address, subnet mask, gateway, DNS and a lease time](../images/dhcp-2-offer.webp)

![Step 3 REQUEST: the client broadcasts its acceptance of that particular offer](../images/dhcp-3-request.webp)

![Step 4 ACK: the server acknowledges and the address is now leased to the client](../images/dhcp-4-ack.webp)

*The four steps of **DORA — Discover, Offer, Request, Acknowledge** — which is the most asked item in DHCP. **Discover:** the client has no address at all, so it **broadcasts** from **0.0.0.0 to 255.255.255.255**. **Offer:** a server proposes an address plus the **subnet mask, default gateway, DNS servers and lease time**. **Request:** the client **broadcasts again** — not unicasts — because if several servers made offers, the broadcast tells the others their offers are declined. **Acknowledge:** the server confirms and the lease begins. The client then **renews at T1 = 50% of the lease** (unicast to the same server) and, failing that, at **T2 = 87.5%** by broadcast. DHCP uses **UDP ports 67 (server) and 68 (client)**. If no server answers at all, the host falls back to **APIPA — a self-assigned 169.254.x.x address** — which gives LAN-only connectivity and is the classic sign of a dead DHCP server. (Diagrams: GeeksforGeeks, "Dynamic Host Configuration Protocol (DHCP)".)*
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

---

## NAT & PAT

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

![NAT in operation: private hosts on a 192.168.x.x network send traffic through a NAT router which rewrites the source address to a single public IP before forwarding to the internet](../images/nat-working.webp)

***NAT rewrites the private source address in each outgoing packet to the router's public address**, and reverses the translation on the way back. It exists because **IPv4 addresses ran out**: an entire office can share **one** public IP. The **private ranges** reserved for this (RFC 1918) are worth memorising — **10.0.0.0/8**, **172.16.0.0/12** and **192.168.0.0/16** — and these are **never routable on the public internet**.

| Type | How it maps |
|---|---|
| **Static NAT** | **one private ↔ one public**, fixed — for a server that must be reachable from outside |
| **Dynamic NAT** | private addresses take public ones **from a pool**, as available |
| **PAT / NAT overload** | **many private → one public**, distinguished by **port number** — what almost every home router does |

**PAT is the one that actually solves the shortage**, since it multiplexes thousands of sessions onto a single address by tracking **IP + port** pairs in a translation table. The security side-effect is that NAT **hides the internal topology** and blocks unsolicited inbound connections — though it is **not a firewall**. Its cost is breaking end-to-end connectivity, which is why **VoIP, gaming and peer-to-peer need port forwarding, STUN or UPnP**. (Diagram: GeeksforGeeks, "Network Address Translation (NAT)".)*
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

---

## MAC Address, ARP, RARP & ICMP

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

![ARP operation: a host broadcasts an ARP request asking which machine owns a given IP address, and the owner replies with its MAC address](../images/arp-overview.webp)

***ARP finds the MAC address that belongs to a known IP address** — necessary because the **Data Link layer can only deliver to a MAC**, while applications work with IPs. The exchange is two messages and the asymmetry is the point: the **request is broadcast** to every host on the LAN ("who has 192.168.1.5?"), but the **reply is unicast** back to the asker alone. The result is cached in the **ARP table** for a few minutes, so the broadcast is not repeated for every packet.

| Protocol | Direction | Purpose |
|---|---|---|
| **ARP** | **IP → MAC** | the normal case |
| **RARP** | **MAC → IP** | obsolete, replaced by **DHCP** |
| **ICMP** | — | error and diagnostic messages — **ping** and **traceroute** |

**ARP is examined alongside its weakness: it has no authentication**, so any host may answer a request with its own MAC. That is **ARP spoofing/poisoning**, which puts an attacker in the middle of the conversation — countered by **dynamic ARP inspection** and static entries. Note too that **ARP is confined to a single LAN**: for a destination on another network, the host ARPs for its **default gateway**, not for the final destination. (Diagram: GeeksforGeeks, "ARP Protocol".)*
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

---

## Networking Devices (Hub, Switch, Router, Bridge, Gateway, Modem)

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

| OSI layer | Devices | What they understand |
|---|---|---|
| **4-7** Transport-Application | **Gateway, Firewall, Proxy**, load balancer | **ports and content** — a gateway even **translates between protocols** |
| **3** Network | **Router**, **Brouter**, **Layer-3 switch** | **IP addresses** — routes between networks |
| **2** Data Link | **Switch**, **Bridge**, **Access Point**, **NIC** | **MAC addresses** — forwards frames within one network |
| **1** Physical | **Repeater**, **Hub**, **Modem**, cables | **only bits** — no addresses at all |

**The rule running down the table: the higher the layer, the more the device understands,
and the more intelligent its forwarding decision.** A hub cannot tell one frame from
another and copies everything everywhere; a switch reads the **MAC**; a router reads the
**IP**; a firewall reads **ports and sometimes the payload itself**.

**Collision and broadcast domains** are the examined consequence:

| Device | Collision domains | Broadcast domains |
|---|---|---|
| **Hub** | **1** (all ports share one) | 1 |
| **Switch** | **1 per port** | **1** (unless VLANs divide it) |
| **Router** | 1 per port | **1 per port** — it **does not forward broadcasts** |

**So a switch breaks up collision domains while a router breaks up broadcast domains** — the
single most asked line in this topic, and the reason a broadcast storm floods a whole
switched LAN but stops at the router.

Two more worth defining: a **modem** modulates digital data onto an analog carrier and back
(**mo**dulator-**dem**odulator), and a **gateway** is the only device that **translates
between different protocols**, which is why it must operate right up at the application
layer.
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

![A network built from devices: computers connect to hubs, hubs to switches, two switches to a router at the top, and a bridge joins one more segment of computers](../images/network-devices-interconnect.jpg)

*A real network showing where each device sits, and the hierarchy is the exam answer.

| Device | OSI layer | Forwards using | Collision domains | Broadcast domains |
|---|---|---|---|---|
| **Hub / Repeater** | **1 Physical** | nothing — **copies bits to every port** | **one, shared** | one |
| **Bridge** | **2 Data Link** | **MAC address** | one per port | one |
| **Switch** | **2 Data Link** | **MAC address** | **one per port** | **one** (unless VLANs) |
| **Router** | **3 Network** | **IP address** | one per port | **one per port** — it **blocks broadcasts** |
| **Gateway** | **4-7** | protocol translation | — | — |

**The two key facts: a switch divides collision domains but not broadcast domains, while a router divides both.** That is precisely why a broadcast storm spreads across an entire switched LAN but stops dead at the router. The other contrast is hub versus switch — a **hub repeats every frame to every port** (so all ports share one collision domain and bandwidth), whereas a **switch learns MAC addresses and forwards only to the correct port**, giving each port its own full bandwidth. (Diagram: GeeksforGeeks, "Network Devices".)*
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

---

## Error Detection (Parity, Checksum, CRC)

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

![CRC error detection: the sender divides the data by a generator polynomial and appends the remainder as check bits, and the receiver divides the received frame by the same polynomial, accepting it only if the remainder is zero](../images/crc-working.webp)

***CRC (Cyclic Redundancy Check)** works by **binary division**. The sender appends **n zeros** (for a generator of n+1 bits), divides by the **generator polynomial** using **XOR**, and replaces those zeros with the **remainder — the CRC bits**. The receiver divides the whole received frame by the **same generator**: **remainder zero means accept, anything else means the frame was corrupted** and is discarded for retransmission.

| Method | Detects | Overhead |
|---|---|---|
| **Parity bit** | **odd numbers of bit errors only** — misses any even number | 1 bit |
| **Checksum** | most errors; used by **IP, TCP, UDP** headers | 16 bits |
| **CRC** | **all single-bit and burst errors up to the generator's length** — far the strongest | n bits |

**The crucial distinction: these are error *detection*, not error *correction*** — they tell you a frame is damaged, and the fix is **retransmission (ARQ)**. **Hamming code** is the one that actually **corrects**, locating a single-bit error from its parity bits. CRC is what **Ethernet's Frame Check Sequence** uses, which is why it is the Data Link layer's standard. (Diagram: GeeksforGeeks, "Cyclic Redundancy Check (CRC)".)*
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

---

## Data Link Layer, Flow Control & Congestion Control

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

![Stop-and-wait ARQ: the sender transmits frame 0 and waits, the receiver acknowledges, then the sender transmits frame 1 and waits for its acknowledgement](../images/stop-and-wait-arq.png)

***Stop-and-Wait**: send one frame, then **wait for its acknowledgement before sending the next**. Simple and needing only a **1-bit sequence number** (alternating 0 and 1, which is enough to detect a duplicate caused by a lost ACK), but **badly inefficient on a long or fast link**, because the sender idles for a whole round-trip after every single frame.

| Protocol | Window size | Retransmits on error |
|---|---|---|
| **Stop-and-Wait** | **1** | just that frame |
| **Go-Back-N** | **N** | the errored frame **and every frame after it** |
| **Selective Repeat** | N | **only the damaged frame** |

**The sliding-window protocols exist precisely to fill that idle time** by allowing several frames in flight at once. **Go-Back-N** needs no receiver buffer but wastes bandwidth re-sending good frames; **Selective Repeat** is efficient but the receiver must **buffer and reorder**. Window sizes: Go-Back-N allows **2ᵐ − 1** and Selective Repeat **2ᵐ⁻¹** for an m-bit sequence number. **Efficiency = N / (1 + 2a)** where **a = propagation time / transmission time** — so the longer the link, the larger the window must be. Keep **flow control** (stopping a fast sender from drowning a slow receiver) apart from **congestion control** (stopping senders from overloading the **network**). (Diagram: GeeksforGeeks, "Stop and Wait ARQ".)*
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

![The leaky bucket algorithm: bursty incoming traffic fills a bucket, water leaks out at a constant rate, and anything arriving once the bucket is full overflows and is discarded](../images/leaky-bucket.webp)

*The **leaky bucket** algorithm shapes traffic. Packets arrive in **bursts** and go into a queue (the bucket); they leave at a **fixed, constant rate**, whatever the input looked like; and if the bucket is **full, the excess is simply discarded**. The effect is to convert a bursty stream into a **smooth, predictable one** — which is what a network needs to avoid congestion.

| | **Leaky bucket** | **Token bucket** |
|---|---|---|
| Output rate | **strictly constant** | **can burst** up to the tokens saved |
| Saves unused capacity? | **no** — idle time is lost | **yes** — tokens accumulate |
| Discards | excess **packets** | excess **tokens** |
| Flexibility | rigid | **more flexible**, so more widely used |

**That second row is the examined difference:** a host that has been quiet can, with a token bucket, send a **burst** afterwards because it has banked tokens; with a leaky bucket it can never exceed the drain rate no matter how long it waited.

The related terms: **congestion control** manages load across the whole **network** (TCP's slow start, congestion avoidance, AIMD), while **flow control** is strictly **end-to-end** between one sender and one receiver. (Diagram: GeeksforGeeks, "Leaky Bucket Algorithm".)*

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

---

## IPv4 Addressing (Classes, Private/Public, Loopback)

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

![An IPv4 address split into a network ID portion and a host ID portion, with the class determining how many bits each part occupies](../images/ipv4-network-id-host-id.webp)

*Every IPv4 address is **32 bits** split into a **Network ID** and a **Host ID**, and the **class** decides where the split falls.

| Class | First octet | Default mask | Network/Host bits | Hosts per network |
|---|---|---|---|---|
| **A** | **1-126** | **/8** (255.0.0.0) | 8 / 24 | **16,777,214** |
| **B** | **128-191** | **/16** (255.255.0.0) | 16 / 16 | **65,534** |
| **C** | **192-223** | **/24** (255.255.255.0) | 24 / 8 | **254** |
| **D** | **224-239** | — | **multicast** | — |
| **E** | **240-255** | — | **experimental** | — |

**The two addresses you can never assign to a host** are the rule to state: **all host bits 0 = the network address**, and **all host bits 1 = the broadcast address**. That is why usable hosts are **2ⁿ − 2**.

Other reserved values that get asked: **127.0.0.1** is **loopback** (which is why 127 is missing from class A's range), **169.254.x.x** is **APIPA**, and **10/172.16-31/192.168** are the **private** ranges. (Diagram: GeeksforGeeks, "IPv4 Addressing".)*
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

---

## IPv6 Addressing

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

![IPv6 stateless address autoconfiguration: the host forms a link-local address, performs duplicate address detection, sends a router solicitation, receives a router advertisement with the prefix, and forms its global address](../images/ipv6-slaac.png)

***SLAAC — Stateless Address Autoconfiguration** — is how an IPv6 host configures itself **without any DHCP server**, which is one of IPv6's headline features. The host first builds a **link-local address (fe80::/10)** from its interface identifier and runs **DAD (Duplicate Address Detection)** using a Neighbour Solicitation to be sure nobody else has it. It then **multicasts a Router Solicitation to ff02::2** (the all-routers group); the router replies with a **Router Advertisement carrying the network prefix and gateway**, and the host forms its **global address = prefix + interface ID**, running DAD once more.

**IPv6 essentials:** **128 bits** (against IPv4's 32), written as **eight groups of four hex digits**, with **`::` collapsing one run of consecutive zero groups — usable only once per address**. There is **no broadcast** in IPv6 (multicast replaces it), **no NAT needed**, **IPsec support is built in**, the header is **simpler and fixed at 40 bytes**, and **fragmentation is done by the source host, not by routers**. Transition mechanisms are **dual stack**, **tunnelling** and **translation (NAT64)**. (Diagram: GeeksforGeeks, "IPv6 Stateless Address Autoconfiguration".)*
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

---

## Subnetting, CIDR & VLSM (with Math)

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

![Subnetting 192.168.1.0/24 into smaller subnets of different sizes, each with its own network address, usable host range and broadcast address](../images/subnetting-192-168-1-0.webp)

***VLSM (Variable Length Subnet Masking)** gives each department a subnet **sized to its actual need**, instead of wasting a fixed block on everyone. The method is always the same: **sort the requirements largest first**, then allocate.

| Department | Hosts needed | Prefix | Block size | Usable hosts |
|---|---|---|---|---|
| **Sales** | ~126 | **/25** | 128 | **126** |
| **Development** | ~62 | **/26** | 64 | **62** |
| **Accounts** | ~30 | **/27** | 32 | **30** |
| **Management** | ~6 | **/29** | 8 | **6** |

**The formulas to have ready:** **hosts = 2^(32−prefix) − 2** (subtracting the network and broadcast addresses), **subnets = 2^(borrowed bits)**, and **block size = 256 − the interesting octet of the mask**.

**Why largest first matters:** allocating a small subnet into the middle of the space fragments it and can leave no contiguous block large enough for a bigger department later. **CIDR** is the same idea applied above the old class boundaries — `/x` notation replacing classful masks entirely, which is also what allows **route summarisation**. (Diagram: GeeksforGeeks, "Subnetting and VLSM".)*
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

---

## Bandwidth, Data Rate, Delay & Noise (Nyquist, Shannon Math)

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

| Delay | Formula | Depends on |
|---|---|---|
| **Transmission delay** | **packet size ÷ bandwidth** | **how big** the packet is and **how fast** the link is |
| **Propagation delay** | **distance ÷ propagation speed** | **how far** it must travel — *not* on packet size |
| **Queuing delay** | time waiting in router buffers | **congestion** |
| **Processing delay** | time the router spends examining the header | router speed |

> **Total delay = transmission + propagation + queuing + processing**

**The distinction that gets tested: transmission delay depends on the packet's size, while
propagation delay depends only on the distance.** Sending a 1 KB packet and a 1 MB packet
across the same link gives very different transmission times but **identical propagation
time**. Propagation speed is roughly **2 × 10⁸ m/s** in copper or fibre (about two-thirds of
the speed of light).

**Bandwidth vs throughput vs latency** is the other confusion worth settling:
**bandwidth** is the link's **maximum theoretical** rate, **throughput** is what you
**actually achieve** (always lower, after overhead, congestion and errors), and **latency**
is the **delay** for data to get there. A satellite link can have huge bandwidth and still
feel slow, because its propagation delay is enormous.

**The two capacity formulas:**
> **Nyquist (noiseless): C = 2 × B × log₂(L)** bits/s, for L signal levels
> **Shannon (noisy): C = B × log₂(1 + S/N)** bits/s

**SNR in decibels = 10 × log₁₀(S/N)**. The lesson of Shannon's formula is that **noise
sets a hard ceiling on capacity** — beyond it, adding more signal levels only produces
errors, which is why Nyquist alone is optimistic for any real channel.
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

---

## Multiplexing (FDM, TDM, WDM Math)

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

![Multiplexing: three separate inputs enter a multiplexer, share one common transmission link, and are separated again by a demultiplexer into three outputs](../images/multiplexing-mux-demux.png)

***Multiplexing lets several signals share one physical link**, and a **demultiplexer** separates them again at the far end — which is what makes long-distance links economic, since laying the cable is the expensive part.

| Technique | Shares the link by | Used for |
|---|---|---|
| **FDM** Frequency Division | giving each signal its **own frequency band**, separated by **guard bands** | radio, TV, analog cable |
| **TDM** Time Division | giving each signal its **own time slot** | **digital telephony**, E1/T1 |
| **WDM** Wavelength Division | giving each signal its **own wavelength (colour) of light** | **fibre optics** — essentially FDM for light |
| **CDM / CDMA** Code Division | giving each signal a **unique code**, all sharing the whole band and time | mobile networks |

**TDM splits into two kinds**, and the distinction is regularly asked: **synchronous TDM** gives every source a fixed slot **whether or not it has data**, so empty slots waste bandwidth; **asynchronous (statistical) TDM** allocates slots **only to sources that actually have data**, which is far more efficient but needs addressing in each slot.

Bandwidth arithmetic: in FDM the link bandwidth must be **at least the sum of the signal bandwidths plus the guard bands**; in TDM the link's **data rate must be at least the sum of the input rates**. **E1 = 32 channels × 64 kbps = 2.048 Mbps**, **T1 = 24 channels = 1.544 Mbps**. (Diagram: GeeksforGeeks, "Multiplexing in Computer Networks".)*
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

---

## PCM & Sampling (Math)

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

![Pulse code modulation: a continuous analog waveform is sampled at intervals, each sample is quantized to the nearest discrete level, and each level is encoded as a binary code word](../images/pcm-quantization.png)

***PCM — Pulse Code Modulation — turns an analog signal into digital bits in three steps.** **Sampling:** measure the amplitude at regular intervals. **Quantization:** round each sample to the nearest of a fixed set of levels — this is where **quantization error** (at most **half a step**) enters, and it is **unavoidable**; the only cure is more bits. **Encoding:** write each level as a binary code word.

**The two formulas that carry the numericals:**
> **Nyquist: f_s ≥ 2 × f_max** — sample at **at least twice the highest frequency**, or high frequencies masquerade as low ones (**aliasing**), which is why an **anti-aliasing low-pass filter** precedes every sampler.
> **Bit rate = sampling rate × bits per sample**

**The worked example to remember is telephony:** voice is limited to **4 kHz**, so sampling at **8000 samples/s** with **8 bits** per sample gives **64 kbps** — the standard **DS0** channel from which E1 and T1 are built. For audio CDs the figures are **44.1 kHz × 16 bits × 2 channels ≈ 1.41 Mbps**. With **n bits there are 2ⁿ levels**, and **SNR improves by about 6 dB per extra bit**. (Diagram: GeeksforGeeks, "Pulse Code Modulation".)*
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
