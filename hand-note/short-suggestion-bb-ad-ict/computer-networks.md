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
Layers 1–3 are called **network support (lower) layers**, layers 5–7 **user support (upper) layers**, and layer 4 links the two groups.

### Layer 1 – Physical
Sends **raw bits** over the medium and turns received signals back into bits.
- Bit synchronization (clock), bit rate (bps).
- Defines physical topology (bus, star, mesh) and transmission mode (simplex, half-duplex, full-duplex).
- **PDU:** bits. **Protocols/standards:** USB, SONET/SDH. **Devices:** hub, repeater, modem, cables. No sublayers.

### Layer 2 – Data Link
Reliable **node-to-node** delivery on the same link.
- **Framing:** puts network-layer packets into frames with start/stop marks.
- **Hardware (MAC) addressing:** adds sender/receiver MAC in the frame header.
- **Error control:** detects damaged/lost frames and retransmits. **Flow control:** matches sender speed to receiver speed. **Access control:** decides who sends when the channel is shared.
- **PDU:** frame. **Protocols:** Ethernet, PPP, PPTP. **Devices:** switch, bridge.
- **Two sublayers:** **LLC** (Logical Link Control – flow and error control, talks to upper layer) and **MAC** (Media Access Control – medium access and hardware address).

### Layer 3 – Network
Moves data **between different networks**.
- **Logical addressing:** adds source and destination **IP addresses**.
- **Routing:** picks the best path from source to destination.
- **Internetworking:** links different networks.
- **PDU:** packet. **Protocols:** IP, ICMP, IGMP, OSPF. **Devices:** router (and Layer-3 switch).

### Layer 4 – Transport
**End-to-end delivery of the whole message**, to the right application.
- **Service-point (port) addressing:** port numbers (e.g. 80 for web) deliver data to the correct process.
- **Segmentation and reassembly:** big messages are split into segments with sequence numbers and rebuilt at the destination.
- **Reliability:** **TCP** is connection-oriented (handshake, acknowledgements, error checking). **UDP** is connectionless (fast, no guarantee).
- Also does flow control and error control end to end.
- **PDU:** segment (TCP) / datagram (UDP). **Protocols:** TCP, UDP, SCTP.

### Layer 5 – Session
The **dialog manager**: opens, maintains and closes the session between applications.
- Authentication and security of the session.
- **Synchronization:** inserts **checkpoints** so a failed transfer can resume from the last checkpoint.
- **Dialog control:** decides half-duplex or full-duplex.
- **PDU:** data. **Protocol example:** RPC.

### Layer 6 – Presentation
The **translation layer**: makes sure data can be understood by the receiver.
- **Translation:** converts between different data formats (e.g. ASCII/EBCDIC).
- **Encryption/decryption:** plaintext ↔ ciphertext (TLS/SSL).
- **Compression:** reduces bits to send.
- Handles media formats such as JPEG, MPEG, GIF.
- **PDU:** data. **Protocols:** TLS/SSL, MIME.

### Layer 7 – Application
The **direct interface between the user's software and the network**.
- Uses high-level protocols: HTTP/HTTPS (web), SMTP (email), FTP (files), DNS (names), DHCP.
- **Network virtual terminal:** log in to a remote host as if you were there. **File transfer and management.** **Directory services.**
- **PDU:** data.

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

### Encapsulation and decapsulation
At the **sender**, data goes **down** the stack and each layer adds its header: Transport makes **segments**, Network makes **packets**, Data Link makes **frames** (header + trailer), Physical sends **bits**. At the **receiver**, data goes **up** and each layer removes its header (decapsulation).

### Example: sending an email
1. Application: you write and send the mail in Gmail/Outlook. 2. Presentation: data is formatted/encrypted. 3. Session: a connection is opened. 4. Transport: split into segments with sequence numbers and error checks. 5. Network: packets get IP addresses and routes. 6. Data Link: frames get MAC addresses and CRC. 7. Physical: bits travel as electrical/optical/radio signals. The receiver reverses the steps.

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

*Source (GfG): open-systems-interconnection-model-osi — https://www.geeksforgeeks.org/computer-networks/open-systems-interconnection-model-osi/*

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
TCP/IP is a **four-layer** framework that explains how data is communicated between devices using standard protocols. It is the base of the Internet, standardised by **RFC 1122**, and was developed for **ARPANET** (US Department of Defense, so it is also called the **DoD model** or **Internet protocol suite**). Books sometimes draw it with **five layers** by splitting Physical from Data Link.

### Layer 1 – Application
The top layer, the bridge between user programs and the network. Covers the jobs of OSI layers 5–7.
- Functions: supports user applications (browser, email client, file sharing), formats data so both sides understand, provides **encryption** for secure communication, manages **sessions**.
- Protocols: **HTTP/HTTPS, FTP, SMTP, POP3, IMAP, DNS, Telnet** (also DHCP, SSH).

### Layer 2 – Transport
End-to-end communication: reliable and efficient delivery.
- Splits big messages into segments and reassembles them, controls data flow, uses **port numbers** so many applications share the network.
- **TCP:** checks errors with checksums, resends lost or bad data, needs a connection first. Used for web, downloads, email.
- **UDP:** checks errors but does not recover; packets may arrive out of order. Used for live video, gaming, VoIP.

### Layer 3 – Internet (Network)
Addressing and routing between networks.
- Assigns **IP addresses**, finds the best path, **fragments** big packets and reassembles them.
- Protocols: **IP, ICMP, ARP** (also IGMP).

### Layer 4 – Network Access (Link)
Manages the physical transmission. Covers OSI layers 1–2.
- Sends raw bits over Ethernet cable, fibre or Wi-Fi; organises data into **frames**; detects errors with checksum or CRC; identifies devices with **hardware (MAC) addresses**; controls access to a shared medium to avoid collisions.
- Technologies: **Ethernet, Wi-Fi, PPP.**

### PDU names

| Layer | PDU |
|---|---|
| Application | Message / data |
| Transport | Segment (TCP) / Datagram (UDP) |
| Internet | Packet |
| Network Access | Frame (then bits) |

### How it works (encapsulation)
**Sending:** Application creates data → Transport adds a TCP/UDP header (segments) → Internet adds an IP header (packets) → Network Access adds a frame header/trailer and sends bits.
**Receiving:** Network Access checks the frame for errors → Internet unpacks the packet and checks the IP → Transport rebuilds the message (TCP fixes missing data) → Application shows it to the user.

### Layer-by-layer facts
- Router → Internet layer. Switch → Network Access layer. Gateway/firewall → upper layers.
- Email protocols (SMTP, POP3, IMAP) → Application layer.
- **HTTPS** = HTTP + TLS/SSL encryption on port 443: privacy, integrity and proof of who runs the site.
- **Not a TCP/IP layer:** Session and Presentation (they belong to OSI).
- TCP/IP has **4** layers (Internet protocol suite); OSI has **7**.

### Advantages
Foundation of the Internet, platform independent, dependable (TCP), scalable from a LAN to the world, **open standard** not controlled by one company.

### Disadvantages
Hard to learn all the protocols, **loose layer boundaries**, TCP overhead, weak built-in security (TLS/SSL had to be added), not originally built for real-time audio/video.

```mermaid
flowchart TD
  A["Application: HTTP, DNS, SMTP"] --> T["Transport: TCP, UDP"]
  T --> I["Internet: IP, ICMP, ARP"]
  I --> N["Network Access: Ethernet, Wi-Fi"]
```
Data starts at the Application layer and each lower layer adds its own header before the bits reach the wire.

*Source (GfG): tcp-ip-model — https://www.geeksforgeeks.org/computer-networks/tcp-ip-model/*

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
- **OSI model:** made by **ISO** as a conceptual **reference** framework with **7 layers**. It was developed before the Internet became widespread. Mainly used for teaching and for thinking about networks.
- **TCP/IP model:** developed by the **US Department of Defense** for **ARPANET**, from the practical need to build the Internet. It defines real protocols. It is the **actual protocol stack** of the Internet. GfG's comparison page draws it with **5 layers** (Physical, Data Link, Network, Transport, Application); the classic version has 4.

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

### Layer mapping

| OSI | TCP/IP |
|---|---|
| Application, Presentation, Session | Application |
| Transport | Transport |
| Network | Internet |
| Data Link, Physical | Network Access |

The top three OSI layers fold into one TCP/IP Application layer; the bottom two fold into one Network Access layer.

### Data units from top to bottom
Data → **Segment** (Transport) → **Packet** (Network/Internet) → **Frame** (Data Link) → **Bits** (Physical).

### Other names and facts
- TCP/IP is also called the **DoD model** or **Internet protocol suite**.
- **Common points:** both are layered, both have application, transport and network-type layers, both use packet switching.
- **Why TCP/IP won:** simple, proven on ARPANET, open standard, every real device supports it.
- **Number of layers:** OSI = 7, TCP/IP = 4 (or 5).
- Relationship between data, segment, packet, frame: application data is cut into segments, each segment is placed in a packet, each packet is placed in a frame.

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

*Source (GfG): difference-between-osi-model-and-tcp-ip-model, tcp-ip-model — https://www.geeksforgeeks.org/computer-networks/difference-between-osi-model-and-tcp-ip-model/*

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
TCP and UDP are the two main **transport layer** protocols, in both the OSI and TCP/IP models. They give **end-to-end communication between applications** using **port numbers** (16-bit). They differ in reliability, speed and use.

### TCP – Transmission Control Protocol
A **connection-oriented, reliable** protocol. A connection is set up before data is sent, and it guarantees ordered, accurate delivery. It adds overhead, so it is slower.

**TCP services**
1. **Process-to-process communication** using 16-bit port numbers.
2. **Stream delivery:** data is a continuous stream of bytes, cut into segments.
3. **Full-duplex:** both sides send at the same time.
4. **Connection-oriented:** three phases – connection setup, data exchange, termination.
5. **Reliability:** checksums, acknowledgements, retransmission, sequencing, congestion control.
6. **Multiplexing:** many connections share one link using different ports.

**TCP segment header (20–60 bytes)**

| Field | Size | Purpose |
|---|---|---|
| Source port | 16 bits | Sender's application |
| Destination port | 16 bits | Receiver's application |
| Sequence number | 32 bits | Position of the first byte in this segment |
| Acknowledgement number | 32 bits | Next byte expected |
| Header length (HLEN) | 4 bits | Header size in 32-bit words (5–15) |
| Control flags | 6 bits | URG, ACK, PSH, RST, SYN, FIN |
| Window size | 16 bits | Sender's buffer space (flow control) |
| Checksum | 16 bits | Error detection (compulsory) |
| Urgent pointer | 16 bits | Where urgent data ends |

### TCP 3-way handshake (opens a connection)
1. **SYN:** client → server. SYN flag = 1, sends its initial sequence number (e.g. `seq = 1000`).
2. **SYN-ACK:** server → client. SYN and ACK set. Sends its own number (`seq = 5000`) and acknowledges the client (`ack = 1001`, which is client's seq + 1).
3. **ACK:** client → server. `seq = 1001`, `ack = 5001`. The connection is now **ESTABLISHED**.
**Why three steps?** Both sides must agree on starting sequence numbers before any data flows. **Closing** uses four steps with FIN and ACK.

### UDP – User Datagram Protocol
A **lightweight, connectionless** protocol. It sends data and "forgets" it. No handshake, no delivery guarantee, no ordering, no retransmission, no flow or congestion control. Error checking is left to higher layers.
**UDP header = fixed 8 bytes:** source port (16), destination port (16), length (16), checksum (16; optional in IPv4).
- **Features:** fast, small overhead, supports broadcast and multicast.
- **Used by:** DNS, DHCP, VoIP, streaming, RIP, NTP, online games.
- **Disadvantages:** may lose or reorder data, no error correction, open to UDP-flood DDoS attacks.

### TCP vs UDP (GfG comparison)

| Point | TCP | UDP |
|---|---|---|
| Connection | Connection-oriented (3-way handshake) | Connectionless |
| Delivery | Guaranteed, with ACKs | No guarantee, no ACK |
| Ordering | In order | Not ensured |
| Error handling | Retransmits lost packets | No retransmission |
| Flow / congestion control | Yes | No |
| Speed | Slower | Faster |
| Header | 20–60 bytes (variable) | 8 bytes (fixed) |
| Data treatment | Byte stream, needs reassembly | Independent messages |
| Broadcast / multicast | Not supported | Supported |
| Examples | HTTP, HTTPS, FTP, SMTP | DNS, DHCP, VoIP, streaming |

**Rule of thumb:** need every byte correct → TCP. Need speed and can lose a little → UDP. A live video stream uses UDP. DNS mainly uses UDP (port 53) because a query and answer are small; it uses TCP for big answers and zone transfers.

### Extra points for exams
- Data unit: TCP = **segment**, UDP = **datagram**.
- Sockets = IP address + port number (e.g. `192.168.1.5:80`).
- Congestion control in TCP: slow start, congestion avoidance, fast retransmit. Flow control: sliding window.
- Segmentation example: a client sending 4000 bytes over TCP splits it into segments (limited by MSS) each with a sequence number.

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

*Source (GfG): differences-between-tcp-and-udp, tcp-3-way-handshake-process, services-and-segment-structure-in-tcp, user-datagram-protocol-udp — https://www.geeksforgeeks.org/computer-networks/differences-between-tcp-and-udp/*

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

### Rules for IDs
- Host ID must be unique in its network. It cannot be all 0s (that is the **network address**) and cannot be all 1s (that is the **broadcast address**).
- Network ID cannot start with 127 and cannot be all 0s or all 1s.
- The first address of a block is the network address; the last is the broadcast address.

### Limits of classful addressing
The system was rigid. A company needing 300 hosts had to take a whole Class B (65,534 addresses), wasting tens of thousands. This caused **IP wastage** and **routing inefficiency**, so CIDR replaced it. The one advantage was speed: a router could see the class from the first bits.

### Private and public IP addresses
**Private IPs** work inside a local network only and are **not routable on the Internet**. A router or NAT gives them to devices. IANA reserved three ranges:
- Class A: `10.0.0.0 – 10.255.255.255` (about 16.7 million addresses, large enterprises)
- Class B: `172.16.0.0 – 172.31.255.255` (about 1 million, medium organisations)
- Class C: `192.168.0.0 – 192.168.255.255` (65,536, homes and small offices)
IPv6 uses **Unique Local Addresses** `fc00::/7` (`fd00::/8` for local use).

**Why use private IPs?** They save scarce public IPs, keep internal traffic hidden and secure, let devices talk without Internet, and allow easy growth. Since they cannot reach the Internet, **NAT** translates them to a public IP (this adds some processing delay).

| Point | Public IP | Private IP |
|---|---|---|
| Access | Global | Local only |
| Given by | ISP | Router / NAT |
| Unique? | Unique in the world | Can repeat in different networks |
| Purpose | Identify on the Internet | Identify inside a LAN |

Advantages of private IPs: more security, lower cost, flexible control, scalable. Disadvantages: not reachable from outside, NAT overhead and latency, harder management in big distributed networks, trouble with services that need public IPs.

### Other types of IP addresses
- **Static IP:** fixed, changes only when the admin changes it (good for servers).
- **Dynamic IP:** given by a DHCP server, can change from time to time.
- **Dedicated IP:** one IP for one website. **Shared IP:** many websites share one IP (cheaper).
- By delivery: **Unicast** (one to one), **Broadcast** (one to all, `255.255.255.255`), **Multicast** (one to a group, Class D), **Anycast** (to the nearest of several).

### Special addresses
- **Loopback `127.0.0.0 – 127.255.255.255`.** The most used is `127.0.0.1` (**localhost**). Data sent here never leaves the computer. Uses: testing the TCP/IP stack, troubleshooting, local software testing, router setup (BGP/OSPF loopback interfaces). `ping 127.0.0.1` and `ping 127.15.90.69` succeed, but `127.0.0.0` (network) and `127.255.255.255` (broadcast) do not. IPv6 loopback is `::1`.
- **Link-local `169.254.0.0 – 169.254.255.255` (APIPA):** self-assigned when DHCP is not available. IPv6 link-local is `fe80::/10`.
- **`0.0.0.0/8`:** "this network", used when a device is starting.
- **`255.255.255.255`:** limited broadcast. **Directed broadcast:** host part all 1s of a network.

### IPv4 vs IPv6 in short
IPv4: 32 bits, decimal, about 4.3 billion addresses, IPsec optional. IPv6: 128 bits, hexadecimal, about 340 undecillion addresses, IPsec built in. (See the IPv6 topic.)

```mermaid
flowchart TD
  IP["IPv4 address (32 bits)"] --> N["Network ID"]
  IP --> H["Host ID"]
  N --> C["Class A, B, C decides how many bits"]
  H --> S["All 0s = network address, all 1s = broadcast"]
```
The class (or the CIDR mask) decides where the line between network and host falls.

*Source (GfG): introduction-of-classful-ip-addressing, private-ip-addresses-in-networking, what-is-a-loopback-address, structure-and-types-of-ip-address — https://www.geeksforgeeks.org/computer-networks/introduction-of-classful-ip-addressing/*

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
IPv6 is the next-generation Internet Protocol. IPv4 has only 32-bit addresses (about 4.29 billion), and they are running out because so many devices (computers, phones, IoT sensors, smart-home devices) now need an address. IPv6 uses **128-bit addresses**, about **3.4 × 10³⁸ (340 undecillion)** addresses. It was designed to work alongside IPv4.

### Address format
An IPv6 address is **eight groups of four hexadecimal digits**, separated by colons. Each group is 16 bits. Example: `3001:0da8:75a3:0000:0000:8a2e:0370:7334`.
**Structure:** the first 64 bits are the **network part** and the last 64 bits are the **Interface ID (host part)**.
- **Global routing prefix (48 bits):** identifies the network. Given by ISPs and regional registries.
- **Subnet ID (16 bits):** used inside an organisation to make subnets.
- **Interface/Host ID (64 bits):** identifies the device.
Prefix notation: `/64` means the first 64 bits are the network.

### Shortening (compression) rules
1. Remove **leading zeros** in each group: `0001` → `1`, `0092` → `92`.
2. Replace **one** run of consecutive all-zero groups with `::`. It can be used **only once** per address. If there are several zero runs, replace the longest one.
Examples: `1111:2222:3333:0000:0000:1000:ffee:0001` → `1111:2222:3333::1000:ffee:1`. `1a2b:0000:0000:0000:0000:0000:0000:0002` → `1a2b::2`.

### Types of IPv6 addresses
- **Unicast:** identifies **one interface**. A packet sent to it reaches only that interface.
  - **Global unicast** (`2000::/3`): public Internet addresses.
  - **Link-local** (`fe80::/10`): valid only on the local link; every IPv6 interface has one.
  - **Unique local** (`fc00::/7`): private addresses, like IPv4 private ranges.
  - **Loopback:** `::1`.
- **Multicast** (`ff00::/8`): identifies a **group** of interfaces; used only as a destination. Good for streaming to many receivers at once.
- **Anycast:** the same address is given to several devices; the packet goes to the **nearest** one.
- **No broadcast in IPv6.** Multicast replaces it.

### IPv6 header (fixed 40 bytes, 8 fields)

| Field | Size | Purpose |
|---|---|---|
| Version | 4 bits | Always 6 |
| Traffic class | 8 bits | Priority / QoS |
| Flow label | 20 bits | Marks packets of the same flow for special handling |
| Payload length | 16 bits | Size of payload (0–65,535 bytes) |
| Next header | 8 bits | Says what follows (extension header or TCP/UDP) |
| Hop limit | 8 bits | Like TTL; max routers a packet may cross |
| Source address | 128 bits | Sender |
| Destination address | 128 bits | Receiver |

**Extension headers** (zero or more, in a fixed order): Hop-by-Hop Options, Routing, Fragment, Destination Options, Authentication (AH), Encapsulating Security Payload (ESP).

### Key features
- Hexadecimal, colon notation. **Automatic address configuration** and renumbering. **No header checksum** (upper layers and the link layer check errors). **Multicast instead of broadcast.** **Prefix aggregation** makes routing simpler. **IPsec is built in.**
- Auto-configuration: **SLAAC** (stateless: the host builds its address from the router's prefix + its own interface ID, often EUI-64 from the MAC), **DHCPv6** (stateless gives only extra info like DNS; stateful gives the full address), or manual.

### IPv4 vs IPv6 (GfG table)

| Point | IPv4 | IPv6 |
|---|---|---|
| Address size | 32 bits | 128 bits |
| Notation | Decimal, dots (`192.168.0.1`) | Hex, colons (`2001:db8::1`) |
| Address space | About 4.3 billion | Huge |
| Configuration | Manual or DHCP | SLAAC, DHCPv6 or manual |
| Connectivity | End-to-end broken by NAT | End-to-end restored, **no NAT needed** |
| IPsec | Optional | Built in |
| Fragmentation | By sender and routers | Only by the sender |
| Flow label | Not supported | Flow Label field |
| Header checksum | Yes | No |
| Communication | Unicast, broadcast, multicast | Unicast, multicast, anycast (no broadcast) |
| Header size | Variable 20–60 bytes | Fixed 40 bytes |
| Classes | A, B, C, D, E | No classes |
| Subnetting | VLSM | Prefix-based |

**Why NAT is not needed in IPv6:** there are so many addresses that every device can have its own public address.

### Advantages
Large address space, better security (IPsec built in), efficient multicast, simpler routing through aggregation, self-configuration, better reliability.

### Disadvantages / challenges
IPv4 and IPv6 **cannot talk to each other directly**. IPv6 cannot run on IPv4-only hardware. The migration is slow and costly. Transition methods: **dual stack** (run both), **tunneling** (IPv6 packet inside an IPv4 packet), **translation** (NAT64).

```mermaid
flowchart LR
  H["Host"] -->|"Router Advertisement (network prefix)"| R["Router"]
  R --> H
  H --> A["Builds its own IPv6 address (prefix + interface ID)"]
```
The router announces the network prefix. The host adds its own 64-bit interface ID and gets a full address without a DHCP server (SLAAC).

*Source (GfG): what-is-ipv6, ipv6-addressing-format-and-conventions, differences-between-ipv4-and-ipv6, internet-protocol-version-6-ipv6-header — https://www.geeksforgeeks.org/computer-networks/what-is-ipv6/*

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
- **CIDR notation** writes the mask as `/n`, where n is the number of network bits. `/24` = `255.255.255.0`. This is shorter and it ignores classes.
- **Finding the network address:** do a bitwise **AND** between the IP address and the mask. Example: `200.1.2.20` AND `255.255.255.192` = `200.1.2.0`.

### How subnetting works (step by step)
Take a host bit or bits and use them as **subnet bits**. The network bits stay the same.
Example: Class C network `193.1.2.0`, we want 2 subnets. Borrow 1 host bit.
- Subnet 1 (bit = 0): `193.1.2.0` to `193.1.2.127`. Network ID `193.1.2.0`, broadcast `193.1.2.127`, usable hosts 126.
- Subnet 2 (bit = 1): `193.1.2.128` to `193.1.2.255`. Network ID `193.1.2.128`, broadcast `193.1.2.255`, usable hosts 126.
- Mask for both: `255.255.255.128` (`/25`).

### Formulas
- Number of subnets = `2^n` (n = borrowed bits). 2 subnets need 1 bit, 4 need 2 bits, 8 need 3 bits.
- Usable hosts per subnet = `2^h − 2` (h = host bits left). We remove the **network address** (all host bits 0) and the **broadcast address** (all host bits 1).
- More subnets means fewer hosts per subnet. Splitting `/24` (254 hosts) into two `/25` gives 126 + 126 = 252 usable hosts, because two more addresses are lost.

### Quick reference table

| Mask | CIDR | Subnets | Usable hosts | Block size |
|---|---|---|---|---|
| 255.255.255.0 | /24 | 1 | 254 | 256 |
| 255.255.255.128 | /25 | 2 | 126 | 128 |
| 255.255.255.192 | /26 | 4 | 62 | 64 |
| 255.255.255.224 | /27 | 8 | 30 | 32 |
| 255.255.255.240 | /28 | 16 | 14 | 16 |
| 255.255.255.248 | /29 | 32 | 6 | 8 |
| 255.255.255.252 | /30 | 64 | 2 | 4 |

### Exam recipe for "find network, broadcast and hosts"
1. Find host bits: `32 − prefix`.
2. Block size = `2^host bits` (or `256 − mask octet`).
3. List the multiples of the block size. The network address is the multiple at or just below the given IP.
4. Broadcast = next network − 1. Usable range = network + 1 to broadcast − 1.
Example: `192.168.1.50/28` → block 16 → network `192.168.1.48`, broadcast `192.168.1.63`, hosts `.49` to `.62` (14 hosts).

Worked examples from GfG for host counting:
- `9.1.5.31` is Class A. Mask `255.0.0.0`. AND gives network `9.0.0.0`. Host bits 24, so usable hosts `2^24 − 2 = 16,777,214`. Broadcast `9.255.255.255`.
- `201.20.30.40` is Class C. Mask `255.255.255.0`. Network `201.20.30.0`. Hosts `2^8 − 2 = 254`. Broadcast `201.20.30.255`.

### Advantages of subnetting
- **Better security:** departments are isolated (HR data is hidden from Sales).
- **Less broadcast traffic** and better performance. Important subnets (like video conferencing) can get priority.
- **Easier management:** small networks are simpler to monitor and fix.
- **Efficient use** of IP addresses.

### Disadvantages
- Two addresses are lost in every subnet (network and broadcast).
- More equipment (routers, switches) means more cost.
- Planning, documentation and routing become more complex.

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

**VLSM advantages:** efficient use of IPs, flexible design, easy growth, less broadcast, very important for public IPs.
**VLSM disadvantages:** needs careful planning and skill, more configuration and documentation, risk of IP conflicts if done wrongly, old hardware or protocols may not support it, needs trained staff.

**Subnetting vs supernetting:** subnetting splits one network into many. Supernetting (route aggregation) joins many small networks into one bigger block to keep routing tables small.

```mermaid
flowchart LR
  A["192.168.1.0/24 (256 addresses)"] --> B["Sales /25 (126 hosts)"]
  A --> C["Development /26 (62 hosts)"]
  A --> D["Accounts /27 (30 hosts)"]
  A --> E["Management /29 (6 hosts)"]
```
The big block is cut into pieces of different sizes. The biggest need is served first and each next block starts where the last one ended.

*Source (GfG): introduction-to-subnetting, introduction-of-variable-length-subnet-mask-vlsm, how-to-calculate-number-of-host-in-a-subnet, role-of-subnet-mask — https://www.geeksforgeeks.org/computer-networks/introduction-to-subnetting/*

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

### MAC address vs IP address
Every device has two addresses: a **MAC (hardware/physical) address** on the network card and an **IP (logical/software) address**.

| Point | MAC address | IP address |
|---|---|---|
| Size | 48 bits (6 bytes), hex | 32 bits (IPv4) or 128 bits (IPv6) |
| Example | `00:1A:2B:3C:4D:5E` | `192.168.1.10` |
| Layer | Data Link (2) | Network (3) |
| Given by | Manufacturer | Admin or DHCP |
| Changes? | Fixed | Changes with the network |
| Works | Inside one LAN | Across networks |

- The first 24 bits = **OUI** (manufacturer), the last 24 = device number. Types: unicast, multicast, broadcast (`FF:FF:FF:FF:FF:FF`).
- When a packet crosses routers, the **IP stays the same** but the **MAC changes at each hop**.

### ARP – Address Resolution Protocol
**ARP maps an IPv4 address to a MAC address on a local network** so frames can be delivered. It works between the Network and Data Link layers (RFC 826).

**How ARP works**
1. The host first checks its **ARP cache** (a table of recent IP→MAC pairs). If found, it sends straight away.
2. If not found, it **broadcasts an ARP request**: "Who has IP x.x.x.x?"
3. Every device on the LAN receives it and compares the IP with its own.
4. Only the owner sends a **unicast ARP reply** with its MAC.
5. The sender saves the pair in its cache. Entries **time out** so stale data is removed.

**ARP packet fields:** Hardware type (2 bytes; Ethernet = 1), Protocol type (2 bytes; IPv4 = 0x0800), Hardware length (6) and Protocol length (4), Operation (1 = request, 2 = reply), Sender MAC and IP, Target MAC and IP (unknown in a request).
**Cache entry types:** static (added manually) and dynamic (learned automatically). Command: `arp -a`.

**Types of ARP**
- **Proxy ARP:** a router answers on behalf of a host in another network, giving its own MAC.
- **Gratuitous ARP:** a device announces its own IP–MAC pair without being asked. Detects duplicate IPs and updates caches (used at start-up or failover).
- **Inverse ARP:** finds an IP from a link address in non-broadcast networks (Frame Relay, ATM).
- **RARP:** see below.

**Advantages:** automatic, needs no configuration, caching cuts traffic, adapts to change, works with Ethernet. **Disadvantages:** broadcast overhead, cache timeout issues, works only inside one broadcast domain, has **no authentication** so it can be attacked (**ARP spoofing**). Too much proxy ARP complicates troubleshooting.

### RARP – Reverse ARP
RARP finds an **IP address when only the MAC is known**. It was made for **diskless workstations** that boot without stored settings.
1. Client broadcasts a RARP request with its MAC. 2. A RARP server looks in its MAC→IP table. 3. It replies with the IP. 4. The client configures itself.
Packet format is like ARP, but Operation = **3 (request)** and **4 (reply)**. Limits: needs a RARP server on each network, no subnet or router support, no security. It is **obsolete**, replaced by **BOOTP** and **DHCP**.

| Point | ARP | RARP |
|---|---|---|
| Function | IP → MAC | MAC → IP |
| Use | Get a MAC from an IP | Get an IP from a MAC |
| Status | Widely used (RFC 826) | Obsolete (RFC 903) |

### ICMP – Internet Control Message Protocol
ICMP is a Layer-3 helper protocol for **error reporting and network diagnostics**. It is connectionless and its messages travel inside IP datagrams.
- **Error messages:** Destination Unreachable (e.g. network unknown), Time Exceeded (TTL reached 0), Redirect, Source Quench, Parameter Problem.
- **Query messages:** Echo Request / Echo Reply (used by `ping`), etc.
- `ping` and `tracert` rely on ICMP.
- **IGMP** (Internet Group Management Protocol) lets hosts join and leave **multicast** groups (Class D addresses).
- **IP** itself is connectionless and does not guarantee delivery; TCP adds reliability.

```mermaid
sequenceDiagram
  participant A as Host A
  participant All as All hosts on the LAN
  participant B as Host B
  A->>All: ARP request (broadcast): who has IP of B?
  B->>A: ARP reply (unicast): my MAC is xx
```
Only the owner of the asked IP answers. Host A saves that MAC and then sends frames directly.

*Source (GfG): arp-protocol, what-is-rarp, network-layer-protocols — https://www.geeksforgeeks.org/computer-networks/arp-protocol/*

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
DNS is the **phone book of the Internet**. People remember names like `google.com`; computers need IP addresses. DNS **translates a domain name into the IP address** of the server that hosts the site. This is called **name resolution**. It uses **port 53**, mainly **UDP** (small queries and answers), and **TCP** for large answers and zone transfers.

### Hierarchy (five levels)
Read a name from right to left. Example `www.example.com.`
1. **Root (`.`)** – the starting point.
2. **Top-Level Domain (TLD)** – `.com`, `.org`, `.net`, `.edu` or a country code like `.bd`.
3. **Second-level domain** – the registered name (`example`).
4. **Subdomain** – `www`, `mail`, `blog`.
5. **Hostname** – a specific server or device.
ICANN controls the domain system of the world.

### Types of domains
- **gTLD (generic):** `.com`, `.org`, `.net`; not tied to a country.
- **ccTLD (country code):** `.in`, `.us`, `.uk`, `.jp`, `.bd`; managed by national authorities.
- **Reverse DNS domains:** `in-addr.arpa` (IPv4) and `ip6.arpa` (IPv6).

### DNS servers
- **DNS resolver (recursive resolver):** usually run by the ISP; does the work for the client.
- **Root server:** knows which servers handle each TLD.
- **TLD server:** knows the authoritative server for each domain in that TLD.
- **Authoritative server:** holds the real records and returns the IP address.
A **DNS client** is called a **resolver**. A DNS server stores records like A, AAAA, MX, CNAME, NS, PTR.

### Resolution steps (DNS lookup)
1. The user types a domain name in the browser.
2. The browser, OS (and router) **cache** is checked, then the hosts file.
3. If not found, the request goes to the **DNS resolver** (usually the ISP).
4. The resolver asks a **root server**, which points to the correct **TLD server**.
5. The TLD server points to the domain's **authoritative server**.
6. The authoritative server returns the **IP address**.
7. The resolver sends the IP back to the browser (and caches it).
8. The browser connects to the web server and the page loads.

### Query types
- **Recursive:** the resolver does the full lookup and returns the final IP or an error.
- **Iterative:** a server returns the best answer it has or a **referral** to another server; the resolver keeps asking.
- **Non-recursive:** the answer is already in cache and is returned at once.

### Caching and TTL
Caching keeps earlier answers so the next lookup is fast and load on servers is smaller. **TTL (Time To Live)**, in seconds, says how long a record may stay in cache. After TTL ends a new lookup is done. An answer coming from cache is **non-authoritative**.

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
- **Forward lookup:** name → IP (`nslookup example.com`).
- **Reverse lookup:** IP → name, using PTR records. Useful in troubleshooting and for **email security** (checking sender authenticity, reducing spam).

### Advantages
Caching speeds up lookups; load is spread over many servers; scales to the whole Internet; the hierarchical naming is well organised.
### Limitations
Cached data can be outdated for a while; DNS can be attacked (spoofing, cache poisoning). Dynamic DNS updates records automatically when an IP changes.

### Related exam questions
- "How does a browser get an IP from a URL?" → steps above.
- "TCP/IP is used in DNS" → DNS uses UDP normally, TCP for big transfers, so it uses both.
- "DNS server vs cache" → the server holds authoritative records; the cache holds temporary copies of earlier answers.

```mermaid
sequenceDiagram
  participant B as Browser
  participant R as Resolver (ISP)
  participant Root as Root server
  participant T as TLD server
  participant A as Authoritative server
  B->>R: IP of www.example.com?
  R->>Root: Who handles .com?
  Root->>R: Ask the TLD server
  R->>T: Who handles example.com?
  T->>R: Ask the authoritative server
  R->>A: IP of www.example.com?
  A->>R: 93.184.x.x
  R->>B: 93.184.x.x
```
The resolver walks down the tree, asking one level at a time, and returns the final IP to the browser.

*Source (GfG): domain-name-system-dns-in-application-layer, details-on-dns, working-of-domain-name-system-dns-server — https://www.geeksforgeeks.org/computer-networks/domain-name-system-dns-in-application-layer/*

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
**DHCP (Dynamic Host Configuration Protocol)** automatically gives IP addresses and other settings (subnet mask, default gateway, DNS server) to devices. Without it, an administrator would type these settings on every device by hand. DHCP works at the **Application layer** and uses **UDP**: **port 67 for the server, port 68 for the client**.

### Components
- **DHCP server:** holds the pool of IP addresses and hands them out.
- **DHCP client:** any device (PC, phone, printer, IoT) that asks for settings.
- **DHCP relay:** forwards requests and replies between clients and a server that is on a different subnet.
- **IP address pool (scope):** the range of addresses available. Some can be **excluded or reserved** (for servers, printers).
- **Lease:** the time an address is valid. The client must **renew** it before it expires.
- **DHCP options:** extra parameters such as DNS servers, domain name, NTP servers.
- **Default gateway:** lets clients reach other networks.

### The DORA process (4 messages)
1. **Discover:** a new device broadcasts "is there a DHCP server?" It broadcasts because it does not know any server yet. Sent when the device boots or connects without a valid IP.
2. **Offer:** a server replies with an available IP (in the `yiaddr` field) and options (mask, gateway, DNS, lease time), plus its own server ID.
3. **Request:** the client picks one offer and asks that server to allocate it. This message also tells other servers to release their offered IPs.
4. **Acknowledge (ACK):** the chosen server confirms and gives the full configuration. Only now can the client use the address.

### Other DHCP messages
- **NAK:** server says the requested IP is invalid (outside scope, already used, or client moved network).
- **Decline:** client says the offered IP is already in use (found using an ARP probe).
- **Release:** client returns its IP before the lease ends.
- **Inform:** a device with a static IP asks only for options like DNS.

### Packet fields (a few important ones)
Transaction ID (32 bits, matches requests and replies), Your IP address (`yiaddr`), Server IP address, Gateway IP address (the **relay agent's** IP), Client hardware address (MAC), Hardware length (6 for Ethernet), Server name, Options.

### Extra features
**Failover** (two servers share leases), **dynamic DNS updates** (A/PTR records updated automatically), **audit logging** of lease events.

### Advantages and disadvantages
- Advantages: no manual typing, no duplicate IPs, easy management, efficient use of addresses, fast setup.
- Disadvantages: less predictable addresses, needs a DHCP server, **no built-in authentication**.
- **Attacks:** *DHCP starvation* (flood requests with fake MACs to use up the pool) and *rogue DHCP server* (a fake server gives wrong gateway/DNS). **Defences:** DHCP snooping on switches (accept replies only from trusted ports), port security or rate limiting, IP/MAC filtering and log monitoring.

### DHCP vs static IP

| Point | DHCP | Static IP |
|---|---|---|
| Assignment | Automatic, dynamic | Manual, fixed |
| Duration | Temporary (lease) | Permanent |
| Effort | Low | High |
| Address | Can change | Always the same |
| Best for | Laptops, phones, general office | Servers, printers, routers |
| Problems | Less predictable, needs a server | Manual errors, address waste, more admin work |

### APIPA (Automatic Private IP Addressing)
If no DHCP server answers, Windows gives itself an address in **`169.254.0.0/16`**. Such a device can talk only to devices on the same local link, not to the Internet. Seeing `169.254.x.x` normally means "DHCP is not working". If two offices with the same DHCP range (e.g. `192.168.0.0/24`) are joined, IP conflicts appear; fix it by using different ranges.

### DHCP vs DNS
DHCP gives IP settings to a device. DNS turns names into IPs. Both are Application layer services and both use UDP.

```mermaid
sequenceDiagram
  participant C as Client
  participant S as DHCP Server
  C->>S: DISCOVER (broadcast)
  S->>C: OFFER (IP + options + lease)
  C->>S: REQUEST (I choose this offer)
  S->>C: ACK (IP is yours)
```
The four messages spell DORA. After the ACK the device uses the IP until the lease ends, then renews it.

*Source (GfG): dynamic-host-configuration-protocol-dhcp, dynamic-host-configuration-protocol-dhcp-vs-static-ip-assignment — https://www.geeksforgeeks.org/computer-networks/dynamic-host-configuration-protocol-dhcp/*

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
**NAT (Network Address Translation)** lets many devices in a **private network** reach the Internet using **one (or a few) public IP address(es)**. It is done by a router or firewall at the network border, and it translates **local (private) IPs into global (public) IPs** and back.

### Why is it needed?
IPv4 has only 2³² (about 4.3 billion) addresses, not enough for all devices. NAT lets many devices **share** public addresses, so it slows the exhaustion of the IPv4 pool. It also **hides the internal network** and gives some privacy and security.

### How NAT works
1. A private device sends a packet to the Internet. It reaches the NAT router.
2. The router **replaces the private source IP with its public IP** (and assigns a unique port) and records the mapping in the **NAT table**.
3. The Internet server replies to the public IP and port.
4. The router looks in the NAT table, **replaces the public IP and port with the original private IP**, and forwards the packet to the right device.
The private IPs stay hidden from the Internet.

**Translation table example (public IP `203.0.113.5`)**

| Inside local (private) | Inside global (public) |
|---|---|
| 192.168.1.10 : port 80 | 203.0.113.5 : 5001 |
| 192.168.1.11 : port 443 | 203.0.113.5 : 5002 |
| 192.168.1.12 : port 443 | 203.0.113.5 : 5003 |

### NAT terminology
- **Inside addresses** belong to your internal network (translated by NAT). **Outside addresses** belong to external networks. *Inside local* = private address of an inside host. *Inside global* = its public address. *Outside global* = public address of the outside host.
- Private ranges usually translated: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.

### Types of NAT
1. **Static NAT:** **one-to-one** fixed mapping of a private IP to a public IP. Simple and predictable; good for servers that must be reachable from outside (web hosting). But it needs one public IP per device.
2. **Dynamic NAT:** private IPs are mapped to public IPs taken from a **pool**, temporarily, when needed. If the pool is empty, **new requests are denied**. Good when the number of users is predictable.
3. **PAT (Port Address Translation) / NAT Overload:** **many private IPs share one public IP**, told apart by **port numbers**. The most common and the cheapest; supports thousands of users on one address.

### PAT in three steps
1. **Port assignment:** each new session gets a unique source port chosen from a pool; private IP + port identify the session.
2. **Translation table:** the router records private IP:port ↔ public IP:port.
3. **Dynamic port allocation:** ports are picked from the pool to avoid conflicts.
PAT benefits: efficient use of one IP, added security (ports are hard to predict), cost saving, simple management.

### NAT vs PAT

| Point | NAT | PAT |
|---|---|---|
| Meaning | Translate private IP → public IP | Translate using IP **and port** |
| Relationship | Broad category | A special kind of NAT |
| Types | Static, dynamic, overload | Static and overloaded |
| Public IPs used | One per host (static) or a pool | One for many hosts |

### Advantages
Saves public IPv4 addresses, lets many devices share one IP, hides internal addresses and topology (privacy), rejects unsolicited incoming packets, reduces routing table size.
### Disadvantages
Breaks end-to-end connectivity, trouble for VoIP, gaming and peer-to-peer apps, processing overhead on the router, harder tracing, and packets are dropped when the pool is used up.

### IPv6 and NAT
IPv6 has so many addresses that NAT is **not needed**.

### Related exam facts
- The connection between a public IP and a private IP is called **NAT**.
- NAT works at the Network layer on a router/firewall; PAT also uses Transport-layer port numbers.

```mermaid
flowchart LR
  P1["PC 192.168.1.10"] --> R["NAT router"]
  P2["PC 192.168.1.11"] --> R
  R -->|"Public IP 203.0.113.5"| I["Internet"]
```
Two PCs with private IPs go out through one router and share the router's single public IP. Port numbers keep their traffic separate.

*Source (GfG): network-address-translation-nat, types-of-network-address-translation-nat, difference-between-network-address-translation-nat-and-port-address-translation-pat, advanced-nat-techniques-port-address-translation — https://www.geeksforgeeks.org/computer-networks/network-address-translation-nat/*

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

### How routing works (step by step)
1. A device starts sending data.
2. The message is broken into **packets**. Each packet carries the destination IP in its header.
3. Each router looks up its **routing table** to find the best path.
4. Packets pass through routers one **hop** at a time. If a packet exceeds the maximum hop limit it is dropped (this stops endless loops).
5. At the destination, packets are reassembled and checked for errors.

### Routing table
A routing table is a list kept by every router: destination network, next hop, outgoing interface and cost (metric). The router uses it to find "the best and shortest path". **Routing** builds the table (control plane); **forwarding** uses it to send each packet (data plane).

### Types of routing
- **Static routing:** the admin types every route by hand. Non-adaptive. Full control, simple, no extra CPU or bandwidth, good for small networks. But it cannot react to a failed link and becomes hard and less secure as the network grows.
- **Dynamic routing:** routers learn routes automatically using a routing protocol and update them when the network changes (adaptive). Good for large networks. Costs extra CPU and bandwidth and gives the admin less control.
- **Default routing:** used **when no other route matches**. Packets go to a default gateway using the route `0.0.0.0/0`. Best for a network with one exit. A wrong default route can make some destinations unreachable.

### Routing metrics (how the "best" path is judged)
- **Hop count** – number of routers crossed. **Bandwidth** – prefer high capacity links. **Delay** – time from source to destination. **Load** – prefer less busy paths. **Reliability** – prefer stable links.

### Classification of routing algorithms
- **Adaptive (dynamic):** change decisions when topology or traffic changes. Types: *isolated* (a node decides alone), *centralized* (one node knows everything; single point of failure), *distributed* (a node learns from neighbours).
- **Non-adaptive (static):** routes fixed at boot. Examples: **flooding** (send on every line except the one it came from; use hop counts to stop loops) and **random walk**.
- **Distance vector:** each router keeps a table of distance and direction to every node and shares it with neighbours. Uses the **Bellman-Ford** algorithm. Can form routing loops.
- **Link state:** each router builds a complete map of the network and shares it with all others. Uses **Dijkstra's** shortest-path algorithm. Supports VLSM.

### Two families of protocols
- **IGP (Interior Gateway Protocol)** – inside one **Autonomous System (AS)**: RIP, OSPF, EIGRP, IS-IS.
- **EGP (Exterior Gateway Protocol)** – between autonomous systems: **BGP**. An AS is a group of networks under one administration (e.g. one ISP).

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

### EIGRP
Cisco's **hybrid** protocol: mixes distance vector and link state. Metric uses bandwidth and delay (and optionally load and reliability).

### BGP (Border Gateway Protocol)
- The **exterior gateway protocol** of the Internet, a **path-vector** protocol. Each AS needs at least one BGP router that peers with routers of other ASes. Uses **TCP port 179**.
- **eBGP** = between different ASes. **iBGP** = inside the same AS.
- **Route selection attributes:** Weight (Cisco only, higher is better), **AS-Path** (shorter is better), Local Preference (higher is better), Next Hop.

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

### Distance vector vs link state

| Point | Distance vector | Link state |
|---|---|---|
| Knowledge | Neighbours only ("routing by rumour") | Whole topology |
| Algorithm | Bellman-Ford | Dijkstra |
| Loops | Possible (count-to-infinity) | Rare |
| Resources | Low | High |
| Examples | RIP | OSPF, IS-IS |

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

*Source (GfG): what-is-routing, routing-information-protocol-rip, difference-between-rip-and-ospf, classification-of-routing-algorithms, border-gateway-protocol-bgp — https://www.geeksforgeeks.org/computer-networks/what-is-routing/*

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
A **firewall** is a network security system, available as **hardware or software**, that **monitors and controls incoming and outgoing traffic based on predefined rules**. It acts as a digital gatekeeper between a trusted network (your LAN) and an untrusted one (the Internet).
For every packet it can: **Accept** (allow), **Reject** (block and send an error back) or **Drop** (block silently).

### How it works
Every packet is compared with the security rules (an **ACL – Access Control List**). Matching traffic passes; suspicious or blacklisted traffic is blocked. Blocked or unusual traffic is **logged** and serious threats can raise alerts.
**Default policy:** since you cannot write a rule for everything, the firewall needs a default action for unmatched traffic. Best practice: **drop or reject by default, allow only what is needed.**
Rule example: `allow tcp any → 192.168.1.10 port 443`, then `deny all`.

### Types by filtering method (GfG)

| Type | How it works | Layer | Pros | Cons |
|---|---|---|---|---|
| **Packet-filtering** | Checks IP, port and protocol of each packet alone | Network (3) | Very fast, light | Does not inspect data inside, limited threat detection |
| **Stateful inspection** | Tracks active connections in a **state table** and decides with context | Transport (3–4) | More secure, remembers past traffic | Uses more resources, cannot see application threats |
| **Proxy (application-level)** | Acts as a **middleman** between user and server; inspects application data; hides the internal network | Application (7) | Deepest filtering, hides internal details | Slower, complex |
| **Circuit-level gateway** | Validates session set-up (e.g. TCP handshake) without inspecting data | Session (5) | Low overhead | Does not see threats inside packets |
| **Next-generation firewall (NGFW)** | Combines several methods: intrusion prevention, malware detection, can inspect encrypted traffic | Layers 3–7 | Very strong | Can slow the network, costly |
| **Web application firewall (WAF)** | Protects web apps from application-layer attacks | 7 | Stops web attacks | Web only |

**A stateless packet filter** checks each packet alone (fast); **a stateful firewall** (Layers 3 and 4) remembers connection details and spots forged packets.

### Types by placement and form
- **Network (perimeter) firewall:** protects the whole network at its boundary. **Host-based firewall:** installed on one computer or server. **Internal / distributed firewalls** protect segments or many locations.
- **Hardware firewall:** a box at the network entry point. **Software firewall:** a program on one machine.

### Benefits
Blocks unauthorised access, stops viruses and phishing before they arrive, protects sensitive data, enforces policies (workplace or parental controls), helps spot suspicious internal activity.
### Limits
Bad rules can block legitimate work; needs regular updates; cannot stop everything, especially threats hidden in encrypted traffic or application flaws. Complex rule sets are hard to manage.

### Firewall vs gateway
Firewall filters traffic for **security**. A gateway connects **different networks/protocols** and translates. One device can do both, but the jobs differ.

### DMZ and threats by OSI layer
- **DMZ (demilitarised zone):** a middle network where public servers (web, mail) sit, so if they are hacked the inner LAN stays safe.
- Threat examples by layer: Application – SQL injection, phishing; Presentation – SSL stripping; Session – hijacking; Transport – SYN flood, port scan; Network – IP spoofing, ping flood; Data Link – MAC flooding, ARP spoofing; Physical – cable tapping, jamming.
- **SSL/TLS:** encrypts connections and is the base of HTTPS. A packet-filtering firewall works at OSI layer 3/4.

```mermaid
flowchart LR
  I["Internet"] --> F["Firewall (rules)"]
  F --> D["DMZ: web, mail servers"]
  F --> L["Inner LAN"]
```
Every packet from the Internet meets the firewall rules first. Public servers sit in the DMZ and the private LAN is kept behind.

*Source (GfG): introduction-of-firewall-in-computer-network, types-of-network-firewall — https://www.geeksforgeeks.org/computer-networks/introduction-of-firewall-in-computer-network/*

**Previous MCQ questions:**
- **In Which layer basic packet filtering firewall works of OSI model?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*

**Previous Written questions:**
- **Write down the difference between gateway and firewall.** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 476 (ET: N/A)]*

## Network Design (Hierarchical Model, Redundancy & High Availability) (0, 0)

**Why it may come in exams:** the syllabus already asks Subnetting, VLSM, Routing and Topologies one by one — "network designing" is the natural combined question that ties all of them together (design a campus/office network, or explain how to make one reliable). Several banks (Bangladesh Bank, combined bank exams) like scenario-style design questions.

### What network design means
- Network design is the process of **placing devices and links** in a network so it follows structured engineering principles: **hierarchy**, **modularity**, **resiliency**, and **flexibility**.
- Old, flat designs (every device plugged into a shared hub/switch) become hard to manage as the network grows — broadcast traffic and unwanted traffic are hard to control or filter. A **hierarchical design** breaks the network into layers so each layer has one clear job, which makes the whole network easier to plan, secure, and expand.

### The 3-layer hierarchical model
| Layer | Job | Typical features |
|---|---|---|
| **Access layer** | Where end-user devices (PC, printer, phone) connect to the network — the network's "edge" | Layer 2 switching, port security, QoS, ARP inspection |
| **Distribution layer** | The boundary between access and core; aggregates traffic from many access switches | Routing (OSPF/EIGRP), access control lists (policy-based filtering), redundancy, load balancing |
| **Core layer** | The network's backbone — moves traffic between distribution blocks as fast as possible | High-speed switching only; avoids heavy security/filtering work so it stays fast; built for reliability and fault tolerance |

```mermaid
flowchart TD
    Core["Core Layer — high-speed backbone"]
    D1["Distribution Layer — routing, ACL, redundancy"]
    D2["Distribution Layer — routing, ACL, redundancy"]
    A1["Access Layer — end-user switches"]
    A2["Access Layer — end-user switches"]
    Core --> D1
    Core --> D2
    D1 --> A1
    D2 --> A2
```

- **Collapsed core (2-tier design):** for a small office/branch, the distribution and core layers are merged into a single device. This is cheaper and simpler while keeping most of the benefits of the full 3-tier design — common in small-scale enterprise design questions.

### Redundancy and high availability
- **High Availability (HA)** means the network keeps serving users without going down. It is measured as: `Availability = (Minutes in month − Downtime minutes) × 100 / Minutes in month`.
- **Redundancy** means adding backup paths, devices, or resources so one failure does not bring the network down. Four common types:

| Redundancy type | Protects against |
|---|---|
| **Power redundancy** | Power supply/electricity failure |
| **Data redundancy** | Data loss (backups/secondary storage) |
| **Geographic redundancy** | A disaster at one site (network spans multiple locations) |
| **Pathway redundancy** | A single link/route failing (multiple alternate paths exist) |

- **Design principles that support HA:**
  - **Load balancing** — spread traffic across multiple servers/links (Round Robin, Source-IP Hash, Least Connections).
  - **Failover** — a standby device automatically takes over the instant the active one fails, with no manual action needed.
  - **Redundancy protocols by layer** — Layer 1/2 uses Link Aggregation (LACP) and Spanning Tree Protocol (STP/RSTP) so backup links don't cause loops; Layer 3 uses First-Hop Redundancy Protocols like HSRP and dynamic routing (OSPF, EIGRP, BGP) so a router failure doesn't strand a subnet.
  - **Security in the design** — firewalls at the boundary, secured Wi-Fi, and controlled device access are part of the design, not an afterthought.
  - **Regular testing** — failover and load tests, plus documentation, so the redundancy actually works when it is needed.

*Source (GfG): Hierarchical Network Design, Network Design Principles for High Availability and Redundancy — https://www.geeksforgeeks.org/computer-networks/hierarchical-network-design/ , https://www.geeksforgeeks.org/network-design-principles-for-high-availability-and-redundancy/*
