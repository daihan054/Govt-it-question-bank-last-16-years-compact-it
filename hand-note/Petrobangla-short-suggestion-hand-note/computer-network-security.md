# Security & Cryptography — Short Suggestion Hand-Note

> **Petrobangla Short Suggestion & AD (ICT) Course Fast Revision Note**

### Course Outline Coverage:
- **Security Lec-01:** CIA Model, Firewall, VPN, IPS, IDS
- **Security Lec-02:** All kinds of attack, Hash function, Blockchain
- **Cryptography Lec-01:** Symmetric & Asymmetric Cryptography, Digital Signature

---

## Table of Contents

- [CIA Triad, Authorization & Non-Repudiation (Source: `computer-network-security.md`)](#cia-triad-authorization-non-repudiation)
- [Firewall, DMZ, Proxy, Blacklist/Whitelist, ACL (Source: `computer-network-security.md`)](#firewall-dmz-proxy-blacklistwhitelist-acl)
- [VPN & IPsec (Source: `computer-network-security.md`)](#vpn-ipsec)
- [IDS & IPS (Intrusion Detection / Prevention Systems) (Source: `computer-network-security.md`)](#ids-ips-intrusion-detection-prevention-systems)
- [Network Attacks (MITM, Spoofing, DoS/DDoS, ARP/DHCP/MAC/DNS, Sniffing, Session Hijacking) (Source: `computer-network-security.md`)](#network-attacks-mitm-spoofing-dosddos-arpdhcpmacdns-sniffing-session-hijacking)
- [Malware, Virus, Worm, Trojan, Rootkit, Ransomware & Antivirus (Source: `computer-network-security.md`)](#malware-virus-worm-trojan-rootkit-ransomware-antivirus)
- [Phishing, Cyber Attack Types & Hackers (Source: `computer-network-security.md`)](#phishing-cyber-attack-types-hackers)
- [Hashing (MD5, SHA, Avalanche Effect) & Hashing vs Encryption (Source: `computer-network-security.md`)](#hashing-md5-sha-avalanche-effect-hashing-vs-encryption)
- [Cryptography Basics (Encryption, Symmetric/Asymmetric, Ciphers, DES/AES) (Source: `computer-network-security.md`)](#cryptography-basics-encryption-symmetricasymmetric-ciphers-desaes)
- [Public-Key Cryptography (RSA, Diffie-Hellman, PKI) (Source: `computer-network-security.md`)](#public-key-cryptography-rsa-diffie-hellman-pki)
- [Digital Signature, Digital Certificate & Certificate Authority (Source: `computer-network-security.md`)](#digital-signature-digital-certificate-certificate-authority)
- [Blockchain Technology (Source: `computer-fundamental.md`)](#blockchain-technology)

---

## CIA Triad, Authorization & Non-Repudiation

### CIA triad — simple idea first
- Think of your **bank locker**: only you can open it (**confidentiality**), nobody can secretly change what is inside (**integrity**), and you can open it whenever the bank is open (**availability**).
- The **CIA triad** is the basic model of **information security**. GfG: it is a foundational model to "protect data and maintain secure, reliable systems", and it guides an organisation's security policies.
- **C = Confidentiality**, **I = Integrity**, **A = Availability**. (Not the American agency!)
- "Cyber security triad" in MCQ = **Confidentiality, Integrity, Availability**.

![The CIA triad drawn as a triangle with three labelled sides: 01 Confidentiality, 02 Integrity and 03 Availability](../images/cia-triad-gfg.webp)

*The three goals every security control serves. **Confidentiality** — only authorised people can read the data; broken by sniffing or a leak, defended by **encryption and access control**. **Integrity** — the data is correct and unaltered; broken by tampering or a MITM, defended by **hashing, digital signatures and checksums**. **Availability** — the data and service are there when needed; broken by **DDoS**, hardware failure or ransomware, defended by **redundancy, backups and failover**. Note how often they pull against each other: tighter confidentiality (more authentication steps, more encryption) tends to cost availability, which is the trade-off every security design argues about. Two more properties are usually examined alongside the triad but are **not part of it**: **authentication** (proving who you are) and **non-repudiation** (you cannot deny having done it) — and **authorisation** is what you are allowed to do *after* authentication succeeds. (Diagram: GeeksforGeeks, "The CIA Triad in Cryptography".)*
All three must work together for a system to be secure.

### 1. Confidentiality
- **Meaning:** sensitive information is seen **only by authorised people**; no unauthorised viewing or misuse.
- **Threats (GfG):** unauthorised access (exploited vulnerabilities, data breach), **weak encryption** (old algorithms like DES), **insider threats** (employees leaking data). Also eavesdropping/sniffing, shoulder surfing, social engineering (not from GfG).
- **Controls (GfG):**

| Method | Description |
|---|---|
| Encryption | Strong algorithms like **AES, RSA** instead of old DES |
| VPN | Encrypted tunnel for internet traffic; stops interception |
| Access control | Authentication + authorization limit who sees data |

- Other controls (not from GfG): data classification, MFA, need-to-know principle, screen locks.

### 2. Integrity
- **Meaning:** data stays **accurate, complete and unaltered**, in storage and in transit; only authorised changes are allowed.
- **Threats (GfG):** **data tampering** (intentional malicious change), **malware/ransomware** (corrupts or encrypts data).
- **Main control: hash functions** — MD5 (128-bit), SHA family (SHA-1, SHA-2, SHA-3). Also digital signatures, MAC/HMAC, checksums, version control, write permissions.
- **Hash check for integrity (GfG):**
  1. Host A makes hash **H1** of the data.
  2. H1 is sent with the data.
  3. Host B makes a new hash **H2** from the received data.
  4. **H1 = H2** → data unchanged. Even a one-character change gives a totally different hash.

```
Host A: data --hash--> H1 ----(data + H1)----> Host B: data --hash--> H2
                                               H1 == H2 ? "unchanged" : "tampered"
```

### 3. Availability
- **Meaning:** authorised users can use systems and data **whenever needed**.
- **Threats (GfG):** **DoS/DDoS** attacks flood resources → outages, downtime, money loss. Also hardware failure, power cut, natural disaster, ransomware (not from GfG for the last items).
- **Controls (GfG):**

| Strategy | Focus |
|---|---|
| Hardware maintenance | Regular upgrades, prevent component failure |
| Software updates | Patches keep performance and security |
| Failover systems | Redundancy, minimum downtime |
| Traffic management | Monitoring prevents bottlenecks/congestion |

- Others (not from GfG): backups, RAID, UPS/generator, DR site, load balancer, anti-DDoS service.

### Summary table
| Pillar | Question it answers | Threats | Controls |
|---|---|---|---|
| Confidentiality | Who can see it? | Unauthorised access, weak encryption, insiders, sniffing | Encryption (AES/RSA), VPN, access control, MFA |
| Integrity | Is it correct? | Tampering, malware, ransomware, MITM modification | Hash (MD5, SHA), digital signature, MAC |
| Availability | Can I use it now? | DoS/DDoS, hardware failure, disaster | Maintenance, updates, failover, backups, monitoring |

### How the three work together (example)
- **Bank customer data:** encryption + role-based access keeps balances secret (C); hashes, digital signatures and audit logs stop silent changes to transactions (I); redundant servers, backups and DDoS protection keep internet banking online (A).
- Trade-off: too much security (many locks) can reduce availability; too much openness hurts confidentiality. A good design **balances** all three.

### Real-world breaches (not from GfG)
| Breach | Pillar broken | What happened |
|---|---|---|
| **Bangladesh Bank cyber heist (2016)** | Integrity + confidentiality | Attackers stole SWIFT credentials and sent fake payment orders (~USD 81 million lost) |
| **WannaCry ransomware (2017)** | Availability (+ integrity) | Files encrypted; hospitals and firms could not work |
| **Equifax breach (2017)** | Confidentiality | Unpatched web server; data of ~147 million people stolen |
| **Mirai botnet DDoS (2016)** | Availability | IoT botnet took down DNS provider Dyn and many big websites |

### Attacks vs CIA (falsification, interception, masquerade, denial of service)
- Classic textbook mapping (not from GfG):

| Attack / concern | Meaning | Pillar it threatens | Defence |
|---|---|---|---|
| **Interception** | Unauthorised party reads data (eavesdropping) — passive | **Confidentiality** | Encryption |
| **Falsification (modification)** | Data altered in transit or storage — active | **Integrity** | Hash, MAC, signature |
| **Masquerade (fabrication)** | Attacker pretends to be someone else and creates fake messages | **Integrity / authenticity** | Authentication, digital signatures |
| **Denial of service (interruption)** | Service made unavailable | **Availability** | Redundancy, filtering, failover |

- So "preserving C, I, A" is just another way of saying "stop interception, falsification + masquerade, and denial of service".
- MCQ: "attack that threatens **integrity**" → **modification / falsification** (e.g., changing web pages, altering a transaction). A computer **no longer accessible** → **availability** is broken.
- Passive attacks (release of message, traffic analysis) mainly hit confidentiality; active attacks (masquerade, replay, modification, DoS) hit integrity and availability (GfG OSI security architecture: passive = monitor without altering; active = modify/disrupt/block).

### OSI security architecture — 5 security services (GfG)
1. **Authentication** — verify identity of user/device.
2. **Access control** — stop unauthorised use of resources.
3. **Data confidentiality** — stop disclosure.
4. **Data integrity** — data not altered.
5. **Non-repudiation** — sender cannot deny sending.
- Mechanisms: encryption, digital signatures, traffic padding, routing control.

### Authentication vs authorization
- **Authentication** = "**Who are you?**" — confirms identity with passwords, OTP, fingerprint, certificates.
- **Authorization** = "**What are you allowed to do?**" — checks permissions/roles of the verified user.
- Authentication comes **first**, authorization **after** it.
- GfG example: logging into a banking app with your credentials (authentication); seeing your own transactions but not someone else's account (authorization).

| Point | Authentication | Authorization |
|---|---|---|
| Question | Who are you? | What may you do? |
| Order | First | After authentication |
| Based on | Passwords, OTP, biometrics | Permissions, roles, policies |
| Implementation | Login page, OTP, fingerprint scan | RBAC, ACL, policy checks |
| Protects against | Unauthorised users | Unauthorised actions by logged-in users |
| Token / standard | **ID token, OpenID Connect (OIDC)** | **Access token, OAuth 2.0** |
| Visible to user? | Yes | Mostly no |
| Example | Login with password + OTP | Admin can delete, user can only read |

- Together with **Accounting** (logging what the user did), these form **AAA**.

### Non-repudiation
- **Meaning:** a participant **cannot deny** taking part in a communication or transaction. GfG: it gives **proof of delivery**, **identification of sender and receiver**, and **integrity** of data.
- **Four pillars (GfG):** verification, reliability, privacy, non-denial.
- **Tools (GfG):**

| Tool | Function |
|---|---|
| Digital signatures | Sender signs with private key; others verify with public key |
| Encryption | Stops third-party interception |
| Hash functions | Checksums (MD5, SHA-256) prove integrity |
| Audit logs | Record transaction history |
| MAC | Authenticates origin and detects change |

- **Example:** a customer signs a bank transfer of Tk 5 lakh with their private key. Later they say "I never sent it". The bank verifies the signature with the customer's public key; only that private key could have made it → the customer **cannot repudiate**. Similarly, an e-mail signed with S/MIME, an e-tender bid, or a courier delivery receipt signed by the receiver.
- **Applications:** e-commerce, financial operations, email, online contracts, audit logging.
- **Limitations (GfG):** if the private key is stolen, signatures can be forged; signatures alone may not be enough — use multiple layers (logs, timestamps).

| Aspect | Non-repudiation | Authenticity |
|---|---|---|
| Purpose | Stop denial of participation | Verify sender identity/source |
| Focus | Proof that can be shown to a third party (court) | Protecting the message source |

### Information system & steps to protect it (Bangla question)
- **Information system** = people + hardware + software + data + network + procedures that collect, process, store and share information (e.g., bank core banking system) (not from GfG).
- **Protection steps (not from GfG):** strong access control and MFA; encryption at rest and in transit; firewall, IDS/IPS; antivirus and patching; regular backups (3-2-1) and DR plan; staff security training; physical security (locked server room, CCTV); logging and monitoring; security policy and periodic audit; incident response plan.

### Common exam traps & quick MCQ facts
- CIA = **Confidentiality, Integrity, Availability**.
- Hash / digital signature → **integrity**; encryption → **confidentiality**; DDoS / backup / redundancy → **availability**.
- System down / not accessible → **availability** broken.
- Web page defacement / falsification / modification → **integrity**.
- Eavesdropping / sniffing / interception → **confidentiality**.
- Masquerade = pretending to be another entity (fabrication) → authenticity/integrity.
- **Non-repudiation** is achieved mainly by **digital signatures** (not by symmetric encryption, because both sides share the key).
- Authentication **before** authorization; OIDC = authentication, OAuth 2.0 = authorization.
- AAA = Authentication, Authorization, Accounting.
- Parkerian hexad adds possession, authenticity, utility (not from GfG).

### How to answer the previous questions
- **Attack that threatens integrity** → modification / falsification (alteration of data).
- **Principle broken if computer no longer accessible** → **availability**.
- **Cyber security triad means** → confidentiality, integrity, availability.
- **What does CIA stand for / explain each component / what is CIA triad** → definition + 3 pillar sections (meaning, threats, controls) + summary table + mermaid diagram.
- **Authentication and authorization + CIA triad, how it works** → comparison table, then CIA pillars and "how the three work together" bank example.
- **How C, I, A work together + one real breach** → working-together paragraph + one breach row (e.g., Bangladesh Bank heist 2016 or WannaCry), naming which pillars failed and what would have prevented it.
- **Relate C, I, A to falsification, interception, masquerade, DoS** → the "Attacks vs CIA" table.
- **Information System কী, সুরক্ষার পদক্ষেপ** → information-system definition + the protection-steps list.
- **Non-repudiation with example** → definition, tools table, bank-transfer example.

*Source (GfG): The CIA Triad in cryptography, Authentication vs authorization, What is non-repudiation, OSI security architecture, Cryptography and its types, What is cyber security — https://www.geeksforgeeks.org/cybersecurity/the-cia-triad-in-cryptography/ , https://www.geeksforgeeks.org/computer-networks/difference-between-authentication-and-authorization/ , https://www.geeksforgeeks.org/computer-networks/what-is-non-repudiation/ , https://www.geeksforgeeks.org/osi-security-architecture/ , https://www.geeksforgeeks.org/computer-networks/cryptography-and-its-types/ , https://www.geeksforgeeks.org/ethical-hacking/what-is-cyber-security/. The attack-to-CIA mapping, breach examples, information-system definition, protection-step list and Parkerian hexad are (not from GfG).*

**Previous MCQ questions:**
- **Which of the following is an attack that threatens the integrity of information?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 176 (ET: N/A)]*
- **Which of the following statements best describes how the principle would be broken if a computer was no longer accessible?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **Cyber security Triad means-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 151 (ET: DU)]*

**Previous Written questions:**
- **What does CIA stand for in information security? Explain each component briefly.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **What is authentication and authorization? What is the CIA triad in cyber security? How does it work?** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*
- **(a) What is the CIA triad of information system? Briefly describe its each component.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **Describe how the principles of Confidentiality, Integrity, and Availability work together to protect organizational data, and provide one real-world example of a security breach where one or more of these principles were compromised.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1428 (ET: E-Zone)]*
- **What is CIA Triad?** *[EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)], [Teletalk Assistant Manager (IT) 2023 compact it 465 (ET: N/A)]*
- **Preserving confidentiality integrity and availability of data is a restatement of the concern over falsification, interception, masquerade and denial of service. Explain how the first three concepts relate to the last four.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 435 (ET: BIBM)]*
- **Information System কী? Information Syetem -এর সুরক্ষায় প্রয়োজনীয় পদক্ষেপ সংক্ষেপে বর্ণনা করুন?** *[41th BCS 2021 compact it 883-884 (ET: N/A)]*
- **What is non-repudiation in network security? Give a proper example.** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1189 (ET: N/A)]*

---

## Firewall, DMZ, Proxy, Blacklist/Whitelist, ACL

### What is a firewall?
- A **firewall** is hardware or software (or both) that **watches and controls incoming and outgoing traffic** using predefined rules.
- It is a barrier between a **trusted** internal network and an **untrusted** outside network (the Internet).
- **Analogy (GfG):** a security guard at the gate of a minister's house — he checks every visitor and lets in only the allowed ones.
- Each packet gets one decision: **Accept** (allow), **Reject** (block and send an error back), **Drop** (block silently, no reply).
- A **default policy** handles packets that match no rule; best to set it to drop/reject ("default deny").

![A firewall drawn as a brick wall sitting between the internal network of two laptops on the LAN side and the Internet or WAN on the other side](../images/firewall-gfg.webp)

*A firewall is simply a **checkpoint between the trusted inside (LAN) and the untrusted outside (WAN/Internet)**, and **every packet in either direction must pass through it**. It compares each packet against an ordered **rule set / ACL** — source and destination IP, port and protocol — and either **permits** it, **denies** it silently (drop) or **rejects** it with a message, **logging** what it blocked. Two rules worth memorising: most firewalls apply the rules **top to bottom and stop at the first match**, so rule order changes behaviour; and the list ends with an **implicit deny-all**, meaning anything not explicitly allowed is blocked. A **packet-filter** firewall judges each packet alone (layer 3/4), a **stateful** firewall also remembers existing connections, and an **application/proxy** firewall inspects the content itself (layer 7). (Diagram: GeeksforGeeks, "Introduction of Firewall in Computer Network".)*
The firewall sits between the internet and the LAN and checks every packet.

### How it works
1. Every packet entering or leaving the network passes the firewall.
2. The firewall reads the packet header (source/destination IP, port, protocol) and sometimes the content.
3. It compares the packet with the rules **from top to bottom**; the **first matching rule** decides.
4. Safe packets go on; suspicious, blacklisted or malicious ones are blocked.
5. Blocked/odd traffic is logged and may raise an alert.
6. Packets that match no rule get the default policy.

**Example rule table (packet filter):**
| # | Source IP | Dest IP | Protocol | Dest port | Action |
|---|---|---|---|---|---|
| 1 | Any | 203.0.113.10 (web server) | TCP | 80, 443 | Accept |
| 2 | Any | 203.0.113.11 (mail) | TCP | 25 | Accept |
| 3 | Any | Any | TCP | 23 (Telnet) | Drop |
| 4 | Any | Any | UDP | Any | Drop |
| 5 | Any | Any | Any | Any | Drop (default) |
- GfG example: a filter that **blocks all UDP and all Telnet** stops outsiders from logging in to inside hosts with Telnet, and insiders from Telnet-ing out.

### Functions (why used)
- Stop unauthorised access, block malware/phishing/DoS, protect data, control network use (parental/work rules), detect insider misuse. It is the **first line of defence**.
- Hides internal network details (with NAT/proxy), enforces security policy in one place, logs and audits traffic.
- Where to put it in a LAN diagram: **between the router/internet and the internal switch**; servers for the public go in a DMZ.

![Network layout: the Internet connects to a router, then to a firewall, then to a LAN switch which feeds four workstations, with an IDS box attached alongside the LAN switch](../images/ids-gfg.webp)

*Where the firewall actually sits. Traffic from the **Internet** reaches the **router** first, then the **firewall**, and only then the **LAN switch** that feeds the workstations and servers — so the firewall is on the **single choke point** every packet must cross. Put it anywhere else and traffic can simply go around it. Notice the **IDS hanging off the side rather than in the line**: that is the difference between the two devices — a **firewall is inline and blocks**, an **IDS watches a copy of the traffic and only alerts** (an **IPS** is the inline version that can block). A real deployment usually adds a **DMZ** between two firewalls for the public servers, so the Internet never needs a path into this inner LAN at all. (Diagram: GeeksforGeeks, "Intrusion Detection System (IDS)".)*

### Advantages and disadvantages (GfG)
| Advantages | Disadvantages |
|---|---|
| Protects from unauthorised access | Can slow the network (inspection) |
| Prevents malware and attacks | Hardware firewalls are expensive |
| Easy to enforce security policy | May block legitimate traffic by mistake |
| Works with other tools (IDS, AV) | Needs regular updates and maintenance |
| Logs traffic for audit | Cannot stop insider attacks that never cross it, or malware on USB (not from GfG) |

### Types of firewall
**A. By filtering method (GfG):**
| Type | OSI layer | Idea | Pros / Cons |
|---|---|---|---|
| **Packet filtering** | Network (3) (+4) | Checks IP, port, protocol of each packet alone | Very fast, cheap / no content check, cannot hide topology |
| **Stateful inspection** | Transport (4) | Remembers connections in a **state table** | Safer, context-aware / heavier |
| **Proxy (application-level gateway)** | **Application (7)** | Middleman that reads app data; hides internal network | Deepest check, can audit / slow, not transparent |
| **Circuit-level gateway** | Session (5) | Checks only the TCP handshake is valid | Light / cannot see data inside |
| **NGFW** | 3–7 | DPI + IPS + malware detection + app control, can inspect encrypted traffic | Strong / costly |
| **WAF** | 7 | Protects web apps (HTTP) | Blocks SQLi/XSS |

**B. By deployment:** **network firewall** (perimeter, protects the whole network) vs **host-based firewall** (on one PC/server, e.g. Windows Defender Firewall).
**C. By architecture:** **perimeter** (edge), **internal** (between departments like HR/finance — stops insider threats, micro-segmentation), **distributed** (policy on every endpoint, no single point of failure).
**D. By form:** **hardware** (appliance, fast, reliable, costly — for offices) vs **software** (program, easy, cheap — for individuals and VMs).
- Proxy firewall filters at the **application layer** (MCQ).

### Packet filter firewall (in detail)
- Works at the **network layer**; uses IP and transport header fields.
- Each packet is examined **in isolation** — it remembers nothing, so it is very fast. That is why it is also called **stateless** and is basically an **ACL**.
- Checks: source IP, destination IP, source port, destination port, protocol (TCP/UDP/ICMP), interface, direction.

**Packet filter vs application-level gateway (GfG):**
| Aspect | Packet filter | Application-level gateway (proxy, bastion host) |
|---|---|---|
| Complexity | Simplest | More complex |
| Works at | Network layer | Application layer |
| Sees | Only addresses and protocol | Full data part of the packet |
| Audit | Difficult | Can audit user activity |
| Performance impact | Low | High |
| Hides topology? | No | Yes |
| Transparent to user? | Yes | No (user talks to proxy) |
- **Application gateway steps:** user connects (e.g. HTTP/FTP) → gateway asks for destination, user ID, password → after authentication it connects to the remote host **on the user's behalf**. Example: allow FTP **GET** but block **PUT**.

### Stateless vs stateful
| Aspect | Stateless | Stateful |
|---|---|---|
| Uses | Static header data (ACL) | Full connection context |
| Memory | No state table | **State table** of active connections |
| Security | Lower | Higher |
| Speed | Faster | Slower |
| Cost | Cheaper | More |
| Best for | Small business | Large business |
- State = last known status of a connection. TCP flags used: SYN, ACK, FIN, RST. A firewall is either stateless or stateful, **not both**.
- Example: a stateful firewall allows a reply packet from a web server **only if** an inside PC first sent the request; an unexpected "reply" is dropped.

### Traditional firewall vs NGFW
| Feature | Traditional | NGFW |
|---|---|---|
| Layer | 3 (–4) | 3–7 |
| Deep packet inspection | No | Yes |
| App awareness / control | No | Yes |
| IPS | No | Yes (built in) |
| User identity | No | Yes |
| SSL/TLS inspection | No | Yes |
| Threat intelligence / sandbox | No | Yes |
| Cost | Low | High |

### WAF vs network firewall
| Aspect | WAF | Network firewall |
|---|---|---|
| Layer | 7 | 3 and 4 |
| Protects | Web apps (HTTP/HTTPS) | Whole network |
| Blocks | SQLi, XSS, DDoS | Unauthorised access |
| Main job | Content analysis | Access control |
- The bank question "WPA firewall vs network firewall" means **WAF** (Web Application Firewall).

### NGFW vs WAF (not from GfG — built from the two tables above)
| Aspect | NGFW | WAF |
|---|---|---|
| Protects | Whole network, all protocols | Only web applications |
| Placement | Network perimeter | In front of web servers (often reverse proxy) |
| Layers | 3–7 | 7 (HTTP/HTTPS) |
| Typical blocks | Port/app misuse, intrusions, malware | SQL injection, XSS, CSRF, OWASP Top 10 |
| Rules based on | IP, port, app, user | HTTP request content |
| Use together? | Yes — NGFW at edge, WAF before web servers | |

### Firewall vs antivirus
| Aspect | Firewall | Antivirus |
|---|---|---|
| Form | Hardware + software | Software |
| Watches | Network traffic | Files and programs |
| Stops | Threats coming in | Removes infected files |
| Threat scope | External | External + internal |
| Layer | Network | Host / file |

### DMZ (Demilitarized Zone)
- A **buffer network** between the trusted internal network and the untrusted internet. It holds **public servers** (web, mail, DNS, FTP).
- If a DMZ server is hacked, the inner network is still protected.
- **Single-firewall** DMZ: one firewall with three legs (Internet, DMZ, LAN). **Dual-firewall** DMZ: external firewall + internal firewall (safer; use two vendors).
- **Parts / devices (GfG):** perimeter router (basic filtering), external firewall (allows only needed protocols like HTTP/HTTPS to the DMZ), DMZ servers, internal firewall (blocks DMZ → LAN). Also switches; often IDS/IPS (not from GfG).
- **How it works:** an outside user asks for the web server → external firewall allows it → the internal firewall **blocks** any attempt to go further into the LAN.

![A DMZ architecture: the private network on the left is separated by a firewall from a middle zone holding the mail server, web server and a router, which is separated by a second firewall from the Internet on the right](../images/dmz-architecture.png)

*The **two-firewall (screened subnet) DMZ**, the layout a bank or a telco actually uses. The **public-facing servers — web, mail, DNS — live in the middle zone**, reachable from the Internet through the **external firewall**. The **internal firewall** then stands between that zone and the private LAN, and its rules are the whole point: **a session may be opened from the Internet into the DMZ, and from the LAN into the DMZ, but never from the DMZ into the LAN**. So if an attacker fully compromises the web server, they have taken a machine that **cannot start a connection to the core banking system or the database** behind it. Use **two different vendors' firewalls** if you can, so one vulnerability does not open both. (Diagram: GeeksforGeeks, "What is Demilitarized Zone?".)*
- **Bank scenario diagram (Bangladesh Bank):** Internet → router → external firewall → DMZ (Mail server, DNS server, Web server) → internal firewall → internal switch → client PCs and core servers. Rules: Internet may reach only ports 25/53/80/443 in the DMZ; DMZ may not start connections into the LAN; clients reach DMZ servers through the internal firewall.
- **DMZ in a data center:** same idea — public-facing load balancers, web and reverse-proxy servers in the DMZ; app and database tiers behind the internal firewall.
- **Advantages:** protects the internal network, safe public services, shows only intended public data, works with firewalls/routers.
- **Disadvantages:** weak DMZ services can still be exploited; a hacked DMZ host may be used to attack further; authenticated attackers look like real users.
- **Sandbox** (not from GfG): an isolated safe area (VM/container) to run untrusted code or files for testing; anything it does cannot harm the real system. Used by AV and NGFWs to "detonate" suspicious attachments.

### Proxy server
- Sits between user and internet, **hides the user's IP**, caches pages, filters sites.
- **Steps (GfG):** 1) user requests a website → 2) request goes to the proxy → 3) proxy forwards it to the target server → 4) server replies to the proxy → 5) proxy checks the response and then sends it to the user.
- **Uses:** privacy, content control (office/parents), caching (faster, saves bandwidth), web scraping, accessing region-locked content.

| Proxy type | Meaning |
|---|---|
| **Forward** | Between users and internet; hides client identity |
| **Reverse** | In front of servers; load balancing, caching, protection |
| Web | Only HTTP/HTTPS |
| Anonymous | Hides IP but shows it is a proxy |
| High-anonymity (elite) | Hides IP **and** proxy use |
| **Transparent** | No anonymity; caching without user knowing |
| CGI / Suffix | Web-form based / adds URL suffix |
| Distorting | Sends a false IP |
| Tor onion / I2P | Multi-layer encrypted, decentralised |
| DNS proxy | Caches/filters DNS |
| Rotating | New IP for each request |

### Blacklist vs whitelist
- **Blacklisting (GfG wording in SSRF/DDoS pages):** block the IPs, URLs, domains listed; **allow everything else**.
- **Whitelisting:** allow only the listed IPs, URLs, domains; **deny everything else**.

| Point | Blacklist | Whitelist |
|---|---|---|
| Rule | Block listed items, allow rest | Allow listed items, block rest |
| Default | Default allow | **Default deny** |
| New/unknown threat | Gets through | Blocked |
| Security | Lower | **Higher** |
| Effort | Less (list of bad) | More (keep list of good) |
| Usability | Flexible | May block legitimate new items |
| Example | Spam filter blocking known bad senders | Only company apps may run on PCs |
- **Which is more secure?** Whitelist, because anything not explicitly trusted is denied — including zero-day threats that no blacklist knows yet.

### ACL (Access Control List)
- **Definition (GfG):** a set of rules for controlling network traffic and reducing attacks (on routers/firewalls).
- **Features:** rules checked **in order**; **first match** stops checking; **implicit deny** at the end (unmatched packets dropped).
- **Inbound ACL:** checked before routing. **Outbound ACL:** checked after routing, at the exit interface.

| ACL type | Filters on | Number range (Cisco) | Place it |
|---|---|---|---|
| **Standard** | **Source IP only** | 1–99, 1300–1999 | Near the **destination** |
| **Extended** | Source + destination IP, ports, protocol | 100–199, 2000–2699 | Near the **source** |
| Numbered | Identified by number; cannot delete one line | — | — |
| Named | Identified by name; can delete one line | — | — |
- Rules: one ACL per interface, per protocol, per direction; new lines go to the bottom; include at least one `permit`.
- **MCQ: two main types of ACL = Standard and Extended.**
```
access-list 10 deny 192.168.1.5        ! standard: block one host
access-list 10 permit any              ! allow the rest
access-list 110 deny tcp any host 10.0.0.2 eq 23   ! extended: block Telnet to 10.0.0.2
access-list 110 permit ip any any
interface g0/0
 ip access-group 110 in                ! apply inbound
```

### IDS / IPS link
- **IDS** only detects and alerts (passive); **IPS** sits inline and also blocks. IPS is a **security device** (MCQ "security equipment").
- **Critical site (e.g. nuclear power plant) IDS strategy (not from GfG):** segment IT and OT/SCADA networks with firewalls + DMZ; put **network IDS** at the boundary and inside the control network; use **host IDS** on key servers; use both **signature** and **anomaly** detection (baseline normal SCADA traffic); central logging/SIEM with 24×7 monitoring; incident-response plan; regular rule updates and audits; strict access control and no direct Internet to control systems. Details in the IDS & IPS topic.

### Common exam traps & quick MCQ facts
- Proxy / application-level firewall = **application layer**; packet filter = **network layer**; circuit-level = **session layer**.
- Stateless firewall = basically an **ACL**; stateful keeps a **state table**.
- Reject sends an error back; **Drop** is silent.
- NGFW = firewall + **DPI + IPS + app awareness**.
- WAF protects **web apps** from SQLi/XSS; works at layer 7.
- DMZ hosts **public** servers (web, mail, DNS); internal DB never in DMZ.
- Dual-firewall DMZ is safer than single-firewall.
- Whitelist = default deny = more secure.
- ACL types: **Standard (source IP)** and **Extended**; implicit **deny all** at the end.
- Standard ACL near destination; extended ACL near source.
- Firewall is used to **prevent unauthorised access**; antivirus removes malware.
- Firewall cannot stop a virus already on a USB stick or an insider who does not cross it.
- Application-level gateway is also called **bastion host**.

### How to answer the previous questions
- **Why firewall is used / to prevent we use firewall / function of firewall** → to prevent unauthorised access and control traffic by rules; list the functions.
- **Proxy firewall filters at** → application layer.
- **Security equipment** → firewall / IPS (choose the security device from the options).
- **Two main types of ACL** → Standard and Extended (plus numbered/named).
- **IDS strategy for nuclear power plant** → the critical-site IDS paragraph above.
- **Packet filter of firewall** → network-layer, header-based, stateless rule table + example.
- **NGFW vs WAF; WPA (WAF) vs network firewall** → the two tables.
- **Bangladesh Bank servers with firewall diagram / DMZ and firewall placement / DMZ in data center + devices / DMZ with figure** → DMZ mermaid diagram, list router, external firewall, DMZ servers, internal firewall, switch.
- **DMZ and sandbox** → DMZ section + sandbox definition.
- **Types of firewall; NGFW vs traditional** → type table + NGFW table.
- **Draw LAN with firewall + why important + 5 types** → LAN mermaid diagram; functions; packet filter, stateful, proxy, circuit-level, NGFW.
- **Blacklist vs whitelist; which more secure** → table + "whitelist, default deny".
- **Antivirus vs firewall** → table.
- **Proxy server** → steps + type table.
- **Stateful vs stateless** → table + example.

*Source (GfG): Firewall in computer network, Types of network firewall, Packet filter firewall and application level gateway, Stateless vs stateful, Traditional vs NGFW, WAF vs firewall, DMZ, Proxy server, Firewall vs antivirus, Access-lists (ACL), SSRF (whitelist/blacklist wording) — https://www.geeksforgeeks.org/computer-networks/introduction-of-firewall-in-computer-network/ , https://www.geeksforgeeks.org/computer-networks/types-of-network-firewall/ , https://www.geeksforgeeks.org/computer-networks/types-of-firewall-and-possible-attacks/ , https://www.geeksforgeeks.org/computer-networks/stateless-vs-stateful-packet-filtering-firewalls/ , https://www.geeksforgeeks.org/computer-networks/difference-between-traditional-firewall-and-next-generation-firewall/ , https://www.geeksforgeeks.org/computer-networks/difference-between-waf-and-firewall/ , https://www.geeksforgeeks.org/computer-networks/what-is-demiltarized-zone/ , https://www.geeksforgeeks.org/computer-networks/what-is-proxy-server/ , https://www.geeksforgeeks.org/difference-between-firewall-and-antivirus/ , https://www.geeksforgeeks.org/computer-networks/access-lists-acl/ , https://www.geeksforgeeks.org/ethical-hacking/server-side-request-forgery-ssrf/. Sandbox, NGFW-vs-WAF table, the nuclear-plant IDS strategy, the sample rule table and the Cisco ACL commands are (not from GfG).*

**Previous MCQ questions:**
- **In computers, why is Firewall used for?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*
- **A proxy firewall filters at ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*
- **To prevent we use firewall-** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*
- **Which of the following is the security equipment?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*
- **ACL (Access Control List) এর দুটি প্রধান ধরন হল?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*

**Previous Written questions:**
- **As a cybersecurity analyst at a nuclear power plant, what IDS strategies and steps are required to prevent cyberattacks?** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **What is Packet Filter of Firewall?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1450 (ET: N/A)]*
- **Write down the difference between Next-Generation Firewall (NGFW) and Web Application Firewall (WAF)?** *[Islami Bank PLC Senior Officer (Network/System) 14.03.2025 compact it 1331 (ET: BUET)]*
- **Bangladesh Bank have client server and the communication with Mail Server, DNS server, Web server. Bangladesh Bank want to ensure the security using firewall on those server. Draw a diagram with the scenario.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1323 (ET: DU)]*
- **What is Demilitarized Zone (DMZ) and sandbox for security test?** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 398 (ET: BUET)]*
- **Different types of network firewalls. Explain NGFW compared to traditional firewall.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 301 (ET: BIBM)]*
- **What is Firewall? Discuss about different types of Firewall.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 528 (ET: MIST)]*
- **Draw a diagram of LAN including network Firewall. Why is firewall important in network security? List 5 major types of network firewalls. Differentiate between Traditional Firewall and Next Generation Firewall.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 532 (ET: MIST)]*
- **What is firewall and why it is used?** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 475 (ET: N/A)]*
- **What is the function of a firewall?** *[BCC Assistant Programmer 11.11.2023 compact it 545 (ET: N/A)]*
- **DMZ and firewall placement in a diagram. (Approximate)** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 651 (ET: BUET)]*
- **What is Blacklist and Whitelist? Write down the difference between Black list and White list.** *[SPCB Sub-Assistant Programmer 2022 compact it 737 (ET: N/A)]*
- **What is DMZ in data center? Describe using diagram? Write the network devices in this system?** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 756 (ET: N/A)]*
- **Difference between blacklisting and whitelisting. Which is more secure and why?** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 864 (ET: BUET)]*
- **Write difference between Antivirus and Firewall.** *[BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)]*
- **What is firewell? Draw a LAN network to showing firewall.** *[BREB Junior Assistant Manager (ICT) 2021 compact it 949 (ET: N/A)]*
- **What is proxy server? Explain it.** *[BREB Assistant Junior Engineer (IT) 2019 compact it 1123 (ET: BREB)]*
- **What is firewall? explain its work. Draw a LAN network and a firewall where firewall will be situated.** *[Bangladesh Bank Assistant Programmer 2019 compact it 1156 (ET: DU)]*
- **What is Stateful and Stateless Firewall?** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1159 (ET: BUET)]*
- **What is DMZ? Explain with appropriate figure.** *[NESCO Manager (Software) 2018 compact it 1207 (ET: N/A)]*
- **Write the difference between WPA firewall and Network Firewall.** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5*8=40 [bitbox it book 385]]*

---

## VPN & IPsec

### What is a VPN?
- **Simple idea:** the Internet is a busy public road. A **VPN** builds a **private, locked tunnel** inside that road, so nobody on the road can see what travels inside.
- Technical definition (GfG): a **Virtual Private Network** creates an **encrypted tunnel between your device and a VPN server**. Your traffic becomes private and your **real IP address is hidden** (the server's IP is shown instead).
- "Virtual" = it uses the public Internet, not a dedicated leased line; "Private" = encryption + authentication make it behave like a private network.

![A VPN tunnel: a user's device connects over an encrypted tunnel through the public Internet to a VPN server, which then reaches the private network](../images/vpn-tunnel.webp)

*A **VPN** builds an **encrypted tunnel across the public Internet** so that a remote user behaves as if plugged into the office LAN. Two things happen inside that tunnel: the traffic is **encrypted**, so an ISP or a Wi-Fi snooper sees only ciphertext, and it is **encapsulated** — the original packet is wrapped in a new one addressed to the VPN gateway, which also **hides the user's real IP** from the destination. Know the two topologies: **remote-access VPN** (one user's device to the company gateway, the picture here) and **site-to-site VPN** (two office routers permanently tunnelled to each other). The usual protocols are **IPsec** (layer 3, the classic for site-to-site), **SSL/TLS VPN** (works through a browser, friendlier through firewalls), **L2TP/IPsec** and **OpenVPN/WireGuard**; **PPTP is obsolete and insecure**. A VPN protects the data **in transit only** — it does nothing about malware already on the device. (Diagram: GeeksforGeeks, "Virtual Private Network (VPN)".)*
All traffic goes through the tunnel, so outsiders (Wi-Fi owner, ISP, hacker) see only unreadable data.

### Purpose / why we use a VPN (GfG benefits)
1. **Privacy:** hides your IP and encrypts traffic, so ISPs, advertisers and third parties cannot easily watch your browsing.
2. **Security on public Wi-Fi:** passwords and bank data stay safe at airports, cafés, hotels.
3. **Remote access for employees:** staff at home reach internal bank/office systems securely.
4. **Connect branches:** head office and branch networks talk privately (site-to-site).
5. **Geographic flexibility:** change your apparent location to reach region-limited services.
6. **Reduce ISP throttling:** the ISP cannot see which activity to slow down.
- In computer-security terms a VPN gives **confidentiality** (encryption), **integrity** (hash/MAC on packets), **authentication** (only valid users/gateways join) and some **anonymity**.

### How a VPN works (5 steps, GfG)
1. **Connection establishment:** the VPN client authenticates (username/password, certificate, pre-shared key) and creates a secure session with the VPN server.
2. **Data encryption:** outgoing traffic is encrypted (e.g., AES-256), so intercepted packets look like random ciphertext.
3. **Tunneling:** each encrypted packet is **wrapped (encapsulated) inside a new packet** addressed to the VPN server; the server's IP replaces yours.
4. **Decryption and forwarding:** the server decrypts and forwards traffic to the destination; replies come back through the same tunnel.
5. **End-to-end protection:** confidentiality, integrity and anonymity are kept for the whole session.

#### Tunneling = packet inside a packet
```
Original packet : [ IP hdr: 10.0.1.5 -> 10.0.2.9 | data ]
After VPN       : [ New IP hdr: GW1 public IP -> GW2 public IP | VPN hdr | ENCRYPTED(original packet) | trailer ]
```

### How can a VPN provide a secure communication platform?
- **Encryption** (AES, ChaCha20) → eavesdroppers cannot read data.
- **Authentication** (certificates, PSK, user login, MFA) → only trusted users/gateways connect.
- **Integrity checks** (HMAC with SHA) → modified packets are dropped.
- **Tunneling** hides internal IP addresses and network structure.
- **Key exchange** (IKE / TLS handshake, Diffie-Hellman) → fresh session keys; with Perfect Forward Secrecy old sessions stay safe even if a key leaks.

### VPN types
#### By use / deployment (GfG)
| Type | Meaning | Example |
|---|---|---|
| **Remote access** | One user's device ↔ private network | Bank officer working from home |
| **Site-to-site** | Network ↔ network (router-to-router) | Head office ↔ branch offices |
| **Mobile VPN** | Stays connected while device switches Wi-Fi/cellular | Field staff on phones |
| **MPLS VPN** | Provider-managed, traffic prioritisation, **not encrypted by default** | Enterprise WAN from a telecom |

#### By protocol (GfG)
| Protocol | Key points | Use |
|---|---|---|
| **PPTP** | Old, fast, **weak security** | Legacy only |
| **L2TP/IPsec** | L2TP tunnel + IPsec encryption; double encapsulation → slower | Cross-platform |
| **OpenVPN** | Open source, **SSL/TLS**, AES-256/ChaCha20, UDP or TCP | General privacy, remote access |
| **IKEv2/IPsec** | Fast, **auto-reconnects** when network changes, PFS | Mobile, enterprise |
| **WireGuard** | Modern, light; ChaCha20, Poly1305, BLAKE2s; low latency | Streaming, gaming |
| **SSTP** | Microsoft; SSL/TLS over **TCP 443** → passes firewalls | Windows networks |

### Site-to-site vs remote-access VPN
```
SITE-TO-SITE
[Head office LAN]--[VPN gateway/router]==== encrypted tunnel over Internet ====[VPN gateway/router]--[Branch LAN]

REMOTE ACCESS
[Laptop + VPN client]==== encrypted tunnel over Internet ====[VPN concentrator/server]--[Office LAN]
[Phone  + VPN client]==== encrypted tunnel ==================/
```

| Aspect | Site-to-site | Remote access |
|---|---|---|
| Connects | Network ↔ network | Single user ↔ network |
| Also called | Router-to-router VPN | Client-to-site VPN |
| Client software | Not needed on each PC (gateways do it) | Needed on every device |
| Technology | Mostly **IPsec** | **SSL/TLS** and IPsec |
| Always on? | Yes, permanent | On demand, when user logs in |
| Number of users | Whole LANs | Many individual users |
| Best for | Branch offices | Roaming / home workers |

### VPN drawbacks (GfG)
- **Slower speed** (encryption + extra routing → latency).
- Some providers use weak encryption or **keep logs**.
- Some websites/countries **block VPNs**.
- Enterprise setup is **complex**.
- Free VPNs limit bandwidth; good ones cost money.
- Choosing a VPN (GfG): AES-256, OpenVPN/WireGuard/IKEv2, no-logs policy, fast servers, many locations, device support.

### IPsec (IP Security)
- GfG: **a set of network security protocols that protects data sent over an IP network** such as the Internet.
- Works at the **Network layer (Layer 3)** of OSI — so it protects **all** traffic above it (TCP, UDP, any application) without changing applications. Bank MCQ answer: **Network layer**.
- Gives **confidentiality, authentication (data origin), integrity and anti-replay** protection.
- Open standard → works across vendors (Cisco, Juniper, Windows, Linux).

#### IPsec key features (GfG)
| Feature | Description |
|---|---|
| Confidentiality | Encrypts data |
| Key management | Creates, exchanges, updates keys securely |
| Tunneling | Encapsulates IP packets |
| Flexibility | Point-to-point, site-to-site, remote access |
| Interoperability | Open standard, many vendors |

#### Components of IPsec
1. **AH (Authentication Header):** gives **authentication + integrity** (and anti-replay) — **no encryption**. (IP protocol 51, not from GfG.)
2. **ESP (Encapsulating Security Payload):** gives **encryption + integrity + authentication + anti-replay**. Most used. (IP protocol 50, not from GfG.)
3. **IKE (Internet Key Exchange):** negotiates **Security Associations** and distributes keys (uses UDP 500, not from GfG).
4. **SA (Security Association):** a one-way agreement on algorithms, keys and lifetime between two peers.
5. Architecture parts (GfG): protocols and algorithms, **DOI (Domain of Interpretation)**, key management.

| Protocol | Encryption | Integrity / auth | Anti-replay |
|---|---|---|---|
| AH | No | Yes | Yes |
| ESP | Yes | Yes | Yes |

#### How IPsec works (GfG 7 steps)
1. **Connection establishment** — devices negotiate security parameters.
2. **Key exchange via IKE** — shared keys created.
3. **Security protocol** — AH for authentication, ESP for encryption.
4. **Mode chosen** — transport or tunnel.
5. **Data protection** — authentication, encryption, integrity applied.
6. **Secure transmission** to the other end.
7. **Connection closure** — tunnel is torn down after use.

#### Two phases of setup
- **Phase 1 – IKE tunnel:** **Main mode** = 6 messages, protects identities, more secure; **Aggressive mode** = 3 messages, faster, less secure.
- **Phase 2 – IPsec tunnel:** negotiate the IPsec SAs (Quick mode) for actual data.

![An IPsec encrypted tunnel: a device behind router R1 reaches a device behind router R2 through an IPsec encrypted tunnel across the Internet](../images/ipsec-tunnel-gfg.webp)

![IPsec architecture: the architecture splits into the ESP protocol and the AH protocol, ESP using an encryption algorithm and both using an authentication algorithm, both feeding the DOI, which feeds Key Management](../images/ipsec-architecture-gfg.webp)

***Top picture:** the finished product — a **site-to-site IPsec tunnel** between routers R1 and R2, so the two private networks talk as if directly connected while the Internet in between sees only encrypted packets. **Bottom picture:** what is inside IPsec. The two protocols are the exam's favourite comparison: **AH (protocol 51)** gives **authentication and integrity only — no encryption**, while **ESP (protocol 50)** gives **encryption plus authentication**, which is why ESP is what is actually used. Both come in **transport mode** (only the payload is protected, for host-to-host) and **tunnel mode** (the **entire original packet including its header** is encrypted and re-wrapped, which is what a VPN gateway uses). Getting there takes **IKE in two phases**: **Phase 1** builds a secure management channel (the IKE SA, in main or aggressive mode) and authenticates the peers; **Phase 2** (quick mode) negotiates the actual **IPsec SA** that the data will use. Data then flows under AH or ESP until the tunnel is torn down. An **SA is one-way**, so a two-way conversation needs **two SAs**, each identified by its **SPI**. (Diagrams: GeeksforGeeks, "IP Security (IPsec)".)*

#### Transport vs tunnel mode (GfG)
| Aspect | Tunnel mode | Transport mode |
|---|---|---|
| Protects | **Whole IP packet** (header + payload) | **Payload only** |
| IP header | New outer header added | Original header kept |
| Security | Higher | Lower |
| Hides source/destination IPs | Yes | No |
| Overhead | Higher | Lower |
| Main use | **Site-to-site VPN**, VPN gateways | **Host-to-host** end-to-end |

#### IPsec uses, pros, cons (GfG)
- **Uses:** VPN tunnels, securing router traffic over public networks, verifying trusted data sources, encrypting application data in transit.
- **Advantages:** strong cryptographic protection, open standard with broad support, scales from small to large networks, many connection types.
- **Disadvantages:** complex configuration, device compatibility problems, encryption overhead, strict key management needed, protects only traffic that is configured.

### IPsec VPN vs SSL VPN (not from GfG)
| Point | IPsec VPN | SSL/TLS VPN |
|---|---|---|
| Layer | Network (L3) | Transport/Application |
| Client | Special client or gateway | Often just a browser or light client |
| Best for | Site-to-site | Remote access |
| Firewall friendly | Less (UDP 500/4500, ESP) | Yes (TCP 443) |

### Common exam traps & quick MCQ facts
- VPN = **Virtual Private Network**; core technique = **tunneling + encryption**.
- IPsec works at the **Network layer**; SSL/TLS works above transport; PPTP/L2TP are tunneling protocols at the data-link layer (L2) (not from GfG).
- **AH = no encryption**; **ESP = encryption**. Need confidentiality → ESP.
- **Tunnel mode** = whole packet, used for site-to-site; **transport mode** = payload only, host-to-host.
- IKE Phase 1 main mode = **6** messages; aggressive mode = **3** messages.
- SA is **one-directional**; two SAs needed for two-way traffic.
- SSTP uses **TCP 443**; WireGuard uses ChaCha20; PPTP is weakest.
- Site-to-site = **router-to-router**; remote access = **client-to-site**.
- MPLS VPN is **not encrypted by default**.
- A VPN does **not** stop malware or phishing by itself.

### How to answer the previous questions
- **In which layer IPsec works?** → **Network layer (Layer 3)**.
- **What is IPsec? Describe its components** → definition + AH, ESP, IKE, SA (+ DOI, key management) with the AH-vs-ESP table, then transport vs tunnel modes.
- **Purpose of VPN in computer security / why use it** → the 6-point purpose list + the C-I-A mapping sentence.
- **What is VPN, how it works** → definition, mermaid figure, 5 GfG steps, tunneling diagram.
- **How VPN gives a secure platform + site-to-site and remote-access with figures** → "secure communication platform" list + both ASCII figures + comparison table.
- **VPN, site-to-site vs remote access difference** → definition + the comparison table.

*Source (GfG): What is VPN, Site-to-site vs remote access VPN, IP Security (IPsec) — https://www.geeksforgeeks.org/computer-networks/what-is-vpn-how-it-works-types-of-vpn/ , https://www.geeksforgeeks.org/computer-networks/difference-between-site-to-site-vpn-and-remote-access-vpn/ , https://www.geeksforgeeks.org/computer-networks/ip-security-ipsec/. Protocol numbers (AH 51, ESP 50, UDP 500), the IPsec-vs-SSL VPN table and the layer of PPTP/L2TP are (not from GfG).*

**Previous MCQ questions:**
- **In which layer IPsec works?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*

**Previous Written questions:**
- **What is IPSec? Describe components of IPSec. (05)** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 313]]*
- **What is the purpose of VPN used in computer security?** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 476 (ET: N/A)]*
- **In which layer IPsec works?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **What is VPN? How it is working.** *[BOF Assistant Programmer 2022 compact it 732 (ET: MIST)]*
- **(a) How can VPN provide secure communication platform? Explain site-to-site VPN and remote-access VPN using necessary figures.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 800 (ET: N/A)]*
- **What is VPN? Difference between site to site VPN and Remote access VPN.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 840 (ET: N/A)]*
- **What is VPN? Why we use it?** *[Sonali Bank Ltd. Officer IT 2021 compact it 909 (ET: N/A)]*

---

## IDS & IPS (Intrusion Detection / Prevention Systems)

**Why it may come:** Firewall questions already appear often, and one written question asked for IDS strategy at a power plant; IPS was also an MCQ option.

### Definitions
- **Simple idea:** an IDS is like a **CCTV camera with an alarm** in a building. It watches and shouts when it sees a thief, but it does not lock the door. An IPS is like a **security guard at the gate** who sees the thief and also stops him.
- **IDS (Intrusion Detection System)** = hardware/software that **monitors** network or system activity for unauthorised access or policy violation, and **sends alerts**. It does **not** block traffic. GfG calls it a "watchdog".
- **IPS (Intrusion Prevention System)** = detects **and prevents** attacks in real time. It sits **inline** (traffic must pass through it), so it can drop packets or block connections.
- **Intrusion** = any action that tries to break confidentiality, integrity or availability (CIA) of a system, e.g. port scanning, malware, brute-force login, DoS/DDoS.

| | **IDS** (Intrusion **Detection** System) | **IPS** (Intrusion **Prevention** System) |
|---|---|---|
| Where it sits | **out of band** — beside the link, reading a **copy** of the traffic | **inline** — every packet passes through it |
| On a match | **raises an alert / logs** | **drops or blocks the packet** |
| Effect on traffic | **none** — it cannot stop anything | it **stops the attack in progress** |
| Risk | the attack is recorded but still succeeds | a **false positive blocks real users**; it is also a latency and failure point |
| Think of it as | a **CCTV camera** | a **security guard at the door** |

**Both detect the same two ways**, and the contrast is a standard question:
**signature-based** matches known attack patterns — accurate, few false positives, but
**blind to a zero-day**; **anomaly-based** learns a baseline of normal behaviour and flags
deviations — **can catch unknown attacks**, but produces **many false positives**.

By placement they split into **NIDS** (watches a network segment) and **HIDS** (runs on one
host, watching its files and logs).

**Against a firewall:** a **firewall decides by rule whether traffic is allowed at all**,
while an **IDS/IPS inspects traffic that is already allowed, looking for attacks inside
it** — which is why both are deployed together, not one instead of the other.
IDS only warns; IPS also stops the bad packet.

### Why do we need IDS/IPS if we have a firewall?
- A firewall allows or blocks traffic using **rules** (IP, port, protocol). If an attack comes through an **allowed** port (e.g. port 80/443), the firewall lets it in.
- A firewall usually does **not look inside** the packet deeply and does not watch **internal** traffic.
- IDS/IPS inspects packet **content and behaviour**, so it catches attacks that look like normal allowed traffic, and also attacks from **inside** the network.

### How an IDS works (step by step)
1. **Traffic monitoring** — capture packets from the network (NIDS) or read logs/files on a host (HIDS).
2. **Analysis / pattern matching** — compare the data with known attack signatures or with a "normal" profile.
3. **Alerting** — if something matches, raise an alert and write a log entry.
4. **Administrator action** — a human investigates and responds (IDS itself takes no action).

An **IPS** adds one more step: after analysis it **automatically acts** — drops the packet, resets the connection, blocks the source IP or updates firewall rules.

### Types of IDS (by where it is placed)
| Type | Full name | Where it runs | What it watches | Example idea |
|---|---|---|---|---|
| **NIDS** | Network IDS | Strategic points of the network (near router, firewall, switch SPAN port) | Traffic of the whole subnet | Detects a port scan against many servers |
| **HIDS** | Host IDS | On each single computer/server | Files, logs, processes of that host; compares file **snapshots** | Alerts when a system file is changed |
| **Hybrid IDS** | NIDS + HIDS | Both | Combines host and network data | Prelude |
| **APIDS** | Application Protocol-based IDS | Near a group of servers | Application protocol, e.g. **SQL** traffic to a database | Flags strange SQL queries |
| **PIDS** | Protocol-based IDS | In front of a web server | Protocol like **HTTP/HTTPS** | Flags abnormal HTTP requests |

#### HIDS vs NIDS
| Category | HIDS | NIDS |
|---|---|---|
| Concern | Single host | Entire network |
| Installed at | Every computer/server | Network junction points (router, server) |
| Method | Snapshot comparison with stored data | Live traffic examination |
| Operation | Non-real-time | Real-time |
| Detail of attack info | More detailed (file/process level) | Less detailed |
| Installation | Time-consuming (many places) | Simpler (few points) |
| Response | Slow | Fast |
| Weakness | Cannot see network-level attacks; must install everywhere | Hard to inspect encrypted traffic; may be slower than link speed |
| Host performance | Uses host resources | Does not affect hosts |

### Detection methods
| Method | How it works | Good at | Weak at |
|---|---|---|---|
| **Signature-based** (misuse) | Matches known attack patterns (like antivirus signatures) | Known attacks, few false alarms, easy to implement | **Zero-day / new** attacks until signature is updated |
| **Anomaly-based** | Learns "normal" behaviour (often with machine learning) and flags deviations | **Unknown** attacks | **High false positives** if badly tuned |
| **Behaviour-based** (used in IPS) | Watches actions of users/programs | Insider misuse, odd program actions | Needs good baseline |

- **False positive** = alarm on harmless traffic. **False negative** = a real attack is missed (more dangerous).

### Types of IPS (by placement)
- **NIPS** (Network-based IPS) — inline on the network, protects a whole segment.
- **HIPS** (Host-based IPS) — software on one host that blocks bad actions there.
- **WIPS** (Wireless IPS) — watches the Wi-Fi spectrum for rogue access points.
- **NBA** (Network Behaviour Analysis) — looks for unusual traffic flows such as DDoS. *(IPS sub-types list: not from GfG)*

### How attackers try to evade an IDS (concept only)
| Technique | Idea | Defence |
|---|---|---|
| **Fragmentation** | Split a bad packet into small pieces | IDS reassembles fragments before checking |
| **Packet encoding** | Hide content using Base64/hex | Decode/normalise before matching |
| **Traffic obfuscation** | Change packet structure | Protocol normalisation |
| **Encryption** | Hide payload inside encrypted traffic | TLS inspection at a proxy, HIDS on endpoint |
| **Address spoofing** | Fake source address / proxies | Correlate logs, ingress filtering |
| **Coordinated attack** | Many attackers / ports to confuse IDS | SIEM correlation |
| **Pattern evasion** | Slightly change attack to avoid signature | Add anomaly detection |

### IDS vs IPS
| Feature | IDS | IPS |
|---|---|---|
| Job | Detect and alert | Detect, alert and block |
| Placement | Out-of-band (gets a **copy** of traffic) | **Inline** (traffic passes through it) |
| Action | Alerts only | Blocks/neutralises |
| Response | After detection (passive) | Real time (active) |
| Effect if it fails | Network keeps working | Can stop traffic (single point of failure) |
| Risk of false positive | Only a wrong alert | Can block **legitimate** users |
| Use | Monitoring | Prevent breaches |
- Example (GfG): IDS alerts staff about odd traffic spikes at night. IPS sees a malicious payload and blocks it at once.

### Firewall vs IDS vs IPS
| Aspect | Firewall | IDS | IPS |
|---|---|---|---|
| Main function | Allow/deny traffic by rules | Detect and alert | Detect and block |
| Looks at | Headers (IP, port, protocol) | Headers + content + behaviour | Headers + content + behaviour |
| Internal threats | No internal monitoring | Alerts on internal attacks | Can block internal attacks |
| Nature | Preventive | Detective (passive) | Preventive (active) |

```
Internet --> [Router] --> [Firewall] --> [IPS inline] --> Switch --> Servers
                                              |
                                  SPAN copy --> [NIDS] --> SIEM / admin
                                                        (HIDS agents on servers)
```

### Advantages and limitations
- **Benefits (GfG):** detects malicious activity before big damage; finds network performance issues; helps **compliance** by recording activity; gives insight into weak points.
- **Limitations (GfG):** false alarms; resource intensive; needs regular signature updates and tuning; IDS does not prevent; complex to manage, needs skilled staff.
- Well-known tools *(not from GfG)*: **Snort**, **Suricata** (NIDS/NIPS), **OSSEC**, **Tripwire** (HIDS/file integrity), **Zeek**.

### IDS strategy for a critical site (e.g. power plant / bank)
*(not from GfG — standard practice)*
1. **Know the assets** — list control systems (SCADA/ICS), servers, critical data.
2. **Segment the network** — separate IT network and plant control (OT) network with firewalls and a DMZ.
3. **Place NIDS sensors** at the internet edge, at the IT/OT boundary and inside critical zones.
4. **Install HIDS** on critical servers and engineering workstations (file integrity monitoring).
5. **Use both detection methods** — signatures for known attacks + anomaly detection for unusual commands.
6. **Use IPS inline** where blocking is safe; for sensitive control traffic, prefer IDS (alert only) so a false positive does not stop the plant.
7. **Centralise logs in a SIEM**, correlate alerts, and keep signatures updated.
8. **Incident response plan** — who acts, how fast, how to isolate; test with drills.

### Common exam traps & quick MCQ facts
- IDS **detects**; IPS **detects and prevents** — "which one blocks?" → IPS.
- IDS is **passive** and **out-of-band**; IPS is **active** and **inline**.
- **HIDS** = on a host, uses file snapshots; **NIDS** = on the network, watches live packets.
- Signature-based cannot catch **zero-day** attacks; anomaly-based can, but gives more **false positives**.
- False negative (missed attack) is worse than false positive.
- An IDS cannot easily inspect **encrypted** traffic.
- Prelude = example of **hybrid** IDS (GfG). Snort = popular open-source NIDS/NIPS (not from GfG).
- APIDS watches application protocols such as **SQL**; PIDS watches **HTTP/HTTPS**.
- A firewall does not watch internal traffic; an IDS does.
- IPS failure can block the network (single point of failure) — IDS failure does not.
- Honeypot is a **decoy**, not an IDS, but it feeds intrusion information.
- SIEM = Security Information and Event Management — collects alerts from IDS/IPS, firewalls and logs.

### How to answer the previous questions
- **"Suggest an intrusion detection strategy for a power plant/critical site" (written):** define IDS, then list the 8-step strategy above (assets, segmentation, NIDS placement, HIDS, signature + anomaly, careful IPS, SIEM, incident response). Draw the placement diagram.
- **"Which device detects and blocks attacks?" (MCQ with IPS option):** IPS. If the option says "only alerts" → IDS.
- **"Difference between IDS and IPS / Firewall and IDS":** use the comparison tables (placement, action, passive vs active).
- **"Types of IDS" / "HIDS vs NIDS":** use the types table and HIDS vs NIDS table.
- **"Signature vs anomaly detection":** signature = known patterns, misses zero-day; anomaly = baseline deviation, catches new attacks, more false alarms.

*Source (GfG): IDS vs IPS — https://www.geeksforgeeks.org/ethical-hacking/intrusion-detection-systems-ids-vs-intrusion-prevention-systems-ips/ ; Intrusion Detection System (IDS) — https://www.geeksforgeeks.org/ethical-hacking/intrusion-detection-system-ids/ ; Difference between HIDS and NIDS — https://www.geeksforgeeks.org/computer-networks/difference-between-hids-and-nids/. The critical-site steps, IPS sub-types and tool names are (not from GfG).*

---

## Network Attacks (MITM, Spoofing, DoS/DDoS, ARP/DHCP/MAC/DNS, Sniffing, Session Hijacking)

### Big picture
- A **network attack** tries to steal, change or block data that moves through a network.
- Two big groups: **passive** (only watch) and **active** (change or block).
- **Analogy:** a passive attacker is someone who quietly reads your letters at the post office; an active attacker opens the letters, changes them, or burns the whole post office.
- Most layer-2 attacks (ARP, MAC, DHCP) work **only inside the same LAN**. DNS, DoS and IP spoofing work across the Internet.

| | **Passive attack** | **Active attack** |
|---|---|---|
| What the attacker does | **only listens** — nothing is changed | **changes, injects or blocks** traffic |
| Examples | **sniffing / eavesdropping**, **traffic analysis** | **MITM**, **ARP / DNS / IP spoofing**, **DoS and DDoS**, **DHCP starvation**, **MAC flooding**, **session hijacking**, **replay** |
| CIA goal broken | **confidentiality** | **integrity** and **availability** |
| Detectable? | **very hard — it leaves no trace** | usually yes — something visibly misbehaves |
| Main defence | **prevention: encrypt everything** | **detection and recovery**: IDS/IPS, filtering, rate limiting |

**The sentence that answers most MCQs: a passive attack is hard to detect but easy to
prevent** (encryption makes the captured traffic worthless), **while an active attack is
easy to detect but hard to prevent**.

Note that **traffic analysis counts as passive even when the traffic is encrypted** — who
talks to whom, how often and how much already leaks information, which is why padding and
cover traffic exist.
The tree shows that sniffing only watches, while all other attacks change or block traffic.

### Which layer does each attack hit?
| OSI layer | Attack | Protocol abused |
|---|---|---|
| Layer 2 (Data link) | MAC flooding, ARP spoofing, DHCP starvation (L2+L7) | Switch CAM table, ARP |
| Layer 3 (Network) | IP spoofing, ICMP flood, Ping of Death, Smurf | IP, ICMP |
| Layer 4 (Transport) | SYN flood, UDP flood, TCP session hijacking | TCP, UDP |
| Layer 7 (Application) | DNS spoofing, HTTP flood, Slowloris, cookie hijacking | DNS, HTTP |
(Layer mapping is standard, not from GfG.)

### Active vs passive attacks
| Aspect | Active attack | Passive attack |
|---|---|---|
| Data changed? | Yes | No |
| Effect on system | Disturbs work | No disturbance |
| Detection | Usually easy | Hard |
| Defence focus | Detection + recovery | **Prevention** (encryption) |
| Main goal | Damage / access | Collect information |
| CIA target | Integrity, availability | Confidentiality |
| Examples | DoS, masquerade, replay, modification | Eavesdropping, traffic analysis |
- **Active types:** masquerade (pretend to be someone), message modification, repudiation (denying an action), replay (re-send captured data), DoS.
- **Passive types:** release of message contents, traffic analysis (study size, timing, who talks to whom).
- Defence: strong login + MFA, encryption, firewall/IDS, patching, network segmentation, staff training, TLS/HTTPS.
- **Snooping** (not from GfG): getting information without permission, e.g. breaking into an office to read exam papers. It is a passive attack on confidentiality.
- Exam trick (not from GfG): "Attacker captures data and sends it again later **without change**" = **replay** (a masquerade-type active attack).

### Man-in-the-Middle (MITM)
- **Definition:** the attacker secretly sits **between two parties**, reads the messages and may change them. Both sides think they are talking directly to each other.
- **Analogy:** a postman who opens every letter, reads it, maybe edits it, then seals it again and delivers it.

![A man-in-the-middle attack: Alice on the left and Bob on the right each exchange messages with Eve in the middle, who relays them while keeping a copy](../images/mitm-attack-gfg.jpg)

***Alice ↔ Eve ↔ Bob.** Alice believes she is talking to Bob and Bob believes he is talking to Alice, but every message passes through **Eve**, who can **read it, keep a copy, or change it before forwarding**. Note what makes this dangerous: nothing looks broken to either end — the conversation works normally, so there is no error to notice. In practice Eve gets into the middle by **ARP spoofing on a LAN**, a **rogue Wi-Fi hotspot**, or **DNS spoofing**. The defences follow from the picture: **encryption (HTTPS/TLS) stops Eve reading it**, and **certificate checking stops Eve impersonating Bob** — which is why ignoring a browser certificate warning is precisely how a MITM succeeds. (Diagram: GeeksforGeeks, "Man in the Middle Attack".)*
- **How it happens (steps):**
  1. **Interception** — attacker puts himself in the path (ARP poisoning, rogue Wi-Fi, DNS spoofing).
  2. **Decryption / reading** — attacker reads traffic; with SSL stripping he downgrades HTTPS to HTTP.
  3. **Optional change** — inject scripts, change account numbers, steal cookies.
  4. **Forwarding** — passes traffic on so the victim notices nothing.
- **Ways to do it:** ARP cache poisoning, DNS spoofing, IP spoofing, rogue Wi-Fi access point, SSL stripping (downgrade HTTPS to HTTP).
- **Types:** rogue access point, ARP spoofing, DNS spoofing, email phishing, router spoofing.
- **Techniques:** sniffing, packet injection, SSL stripping, eavesdropping.
- **Warning signs:** browser certificate warnings, sudden traffic spikes, login errors with the right password, fake-looking sites.
- **Prevention (countermeasures):**
  1. **Strong encryption** — HTTPS/TLS everywhere, WPA2/WPA3 on Wi-Fi. **Encryption is the most effective single defence.**
  2. **Verify certificates**; use **HSTS** so the browser never falls back to HTTP.
  3. **VPN** on public Wi-Fi.
  4. **Mutual authentication / PKI**, nonces (one-time values) against replay.
  5. Static ARP / Dynamic ARP Inspection, DNSSEC, MFA.

### ARP spoofing / ARP poisoning
- ARP maps **IP address → MAC address** inside a LAN. ARP has **no authentication**, so any device can answer — this is the weakness the attack uses.
- Attack steps:
  1. **Target selection** — pick a host or (often) the **gateway/router**, because poisoning the router affects the whole subnet.
  2. **Launch** — with tools (Arpspoof, Driftnet) send **fake ARP replies** that link the attacker's MAC with the victim's/gateway's IP. Both sides get false data.
  3. All traffic now flows through the attacker, who can **inspect** (steal), **modify** (inject scripts) or **block** (DoS) it.

```
Normal:     PC (10.0.0.5) ---> Gateway 10.0.0.1 = MAC GG:GG
Poisoned:   Attacker says "10.0.0.1 is at AA:AA" (his own MAC)
            PC ---> Attacker (AA:AA) ---> real Gateway (GG:GG)
            Attacker also tells gateway "10.0.0.5 is at AA:AA"
```
- **Active ARP poisoning:** sends forged replies. **Passive:** only listens and records IP–MAC pairs for later.
- **Why used for MITM:** it puts the attacker *between* the two hosts without touching either host's software.
- Defence: static ARP entries, HTTPS/SSH/VPN, packet filters, monitoring (arpwatch), segmentation. Dynamic ARP inspection on switches (not from GfG).
- Check ARP cache: `arp -a` (Windows/Linux). Two IPs showing the **same MAC** is a sign of poisoning (not from GfG).

### DoS and DDoS
- **DoS (Denial of Service):** an attempt to make a service unavailable by flooding it with traffic or crashing it, **from a single source**.
- **DDoS (Distributed DoS):** the same, but from **many computers** (hundreds or thousands) at once, usually a **botnet**.
- **How a DDoS works:**
  1. Attacker infects many PCs/IoT devices with malware → they become **bots/zombies**.
  2. Bots are controlled by a **command-and-control (C&C)** server.
  3. On command, all bots send requests to the victim at the same time.
  4. The victim's bandwidth, CPU or memory is used up → real users cannot connect.

![A botnet: a single hacker in the centre surrounded by nine compromised machines each labelled Bot](../images/ddos-botnet-gfg.png)

*One hacker, many machines — and that is the entire difference between DoS and **DDoS**. Each "Bot" is an ordinary infected computer (a **zombie**) whose owner has no idea; together they are a **botnet**. The attacker does not usually contact them directly but through a **C&C (Command and Control) server**, which relays the order to flood a chosen **victim server** with traffic at a signal. Two consequences the exam wants: because the flood arrives from **thousands of different, genuine IP addresses**, blocking one source achieves nothing and the traffic is hard to tell from real users; and because the attacker is hidden behind the C&C and the bots, **tracing the real origin is very hard**. Defences are rate limiting, traffic scrubbing/CDN services, and blackhole routing. (Diagram: GeeksforGeeks, "DDoS Full Form".)*

| Aspect | DoS | DDoS |
|---|---|---|
| Source | One system | Many systems (botnet) |
| Traffic | Limited | Huge |
| Speed | Slower | Faster |
| Blocking | Easy (block one IP) | Hard (thousands of IPs) |
| Tracing | Easier | Very hard |
| Impact | Moderate | Severe |
- **DoS examples:** buffer overflow, ICMP flood / Ping of Death, Teardrop.
- **DDoS examples:** volumetric, fragmentation, application-layer, protocol attacks.
- **Six categories (GfG):**
  1. **Volume-based** — UDP flood (packets to random ports), ICMP flood.
  2. **Protocol** — **SYN flood** (half-open connections), **Ping of Death** (oversized packets).
  3. **Application layer** — HTTP flood, **Slowloris** (keeps many incomplete HTTP connections open).
  4. **DDoS** — amplification and botnet-based.
  5. **Resource exhaustion** — repeated requests to one resource until the app crashes.
  6. **Reflection** — spoof the victim's IP and ask third-party servers (DNS/NTP); the replies go to the victim.
- **SYN flood:** TCP needs SYN → SYN-ACK → ACK. Attacker sends many SYNs (often spoofed) and never sends ACK → half-open connections fill the server's backlog.
- **Amplification factor (not from GfG):** response size ÷ request size. Example: a 60-byte DNS query that triggers a 3,000-byte answer → factor = 3000/60 = **50×**. 1 Mbps of queries → 50 Mbps at the victim.
- **Other DoS effects (GfG):** browser redirection, closing connections, destroying data, resource starvation.
- **Impact:** lost revenue, bad reputation, mitigation cost, critical services (hospital, emergency) stopped, data loss.
- **Defence:** firewall, IPS, WAF, rate limiting, real-time DDoS protection / scrubbing service, CDN, patching, MFA, monitoring traffic.
- **NAT** (asked with DoS in one question) is *not from GfG*: Network Address Translation changes private IP to public IP; it also hides internal hosts.

### DHCP starvation (and DHCP-based MITM)
- DHCP gives IPs using **DORA**: Discover, Offer, Request, Acknowledge.
- **Attack steps:**
  1. Attacker sends **many fake DHCP Discover messages with spoofed MAC addresses**.
  2. The server gives a lease to each fake client, and its IP pool becomes empty in seconds.
  3. **Result 1 – DoS:** real users get no IP.
  4. Attacker now runs a **rogue DHCP server**, answering real clients.
  5. **Result 2 – MITM:** the rogue server gives the attacker's IP as **default gateway** and **DNS server**, so all traffic passes through the attacker.

![DHCP starvation attack: an attacker machine sends a first DHCP Discover packet through to an Nth DHCP Discover packet at a DHCP server on 10.10.10.1/24](../images/dhcp-starvation-gfg.jpg)

*A **DHCP starvation attack**. The attacker sends **thousands of DHCP DISCOVER packets, each with a different forged MAC address**, so the server hands out a lease for every one of them until the **address pool is completely empty**. From then on a genuine PC that asks for an address **gets nothing and cannot join the network** — that part is a plain denial of service. The dangerous follow-up is what usually comes next: the attacker starts a **rogue DHCP server** of their own and answers the victim's request with a lease whose **default gateway and DNS point at the attacker**, turning the starvation into a full **man-in-the-middle**. The standard defence is **DHCP snooping** on the switch, which trusts DHCP replies only from the port the real server is on, with **port security** limiting MAC addresses per port. (Diagram: GeeksforGeeks, "DHCP Starvation Attack".)*
- **Defence:** **port security** on switches (limit MAC addresses per port); **DHCP snooping** (trusted ports only may send OFFER) (not from GfG).
- Tool: **Yersinia** (layer-2 attack tool), packets seen in Wireshark.

### MAC flooding
- Attacker sends a huge number of frames with **false source MAC addresses**, so the switch's table fills and normal delivery fails.
- GfG page adds: people forget to change default MAC settings; attackers use laptops/wireless cards to send the false data.
- **Prevention (GfG):** strong device passwords, updated antivirus, OS updates, install vendor patches.
- Impact on switch (not from GfG): the **CAM table** (MAC address table) becomes full, the switch cannot learn new MACs, so it **floods every frame out of all ports like a hub** ("fail-open"). The attacker can now **sniff** other users' traffic (passwords, sessions) — that is how he benefits. Fix: **port security** (max MACs per port, sticky MAC, shutdown on violation). Tool: `macof`.

### DNS attacks
- DNS turns names (www.bank.com) into IP addresses. Attacking it can send users to fake sites or make sites unreachable.
- **Types (GfG):**
  1. **DoS** on DNS servers.
  2. **DDoS** on DNS servers.
  3. **DNS spoofing / cache poisoning** — traffic is sent to a "pirate" server.
  4. **Fast flux** — attacker keeps changing IP records to hide the real source (single flux / double flux).
  5. **Reflected attacks** — queries with the victim's IP as source; replies flood the victim.
  6. **Reflective amplification** — small query, very large answer.
  7. **DNS tunneling** — hides other data inside DNS queries/answers to bypass firewalls and exfiltrate data.
- **CSRF is NOT a DNS attack** (it is a web attack) — MCQ.
- **DNS spoofing / poisoning steps:** user asks resolver for IP → attacker injects a false record into the resolver's cache → every user of that resolver is redirected to the fake site (often a phishing page).
- **Prevention:** **DNSSEC** (digital signing of DNS data), IPsec/TLS source authentication, updated BIND software, patches, replicate DNS on many servers, block redundant queries, limit query rate, DNS filtering, monitoring.

### IP spoofing and spoofed packets
- **Spoofed packet** = a packet whose **source IP in the header is forged** so it looks like it came from a trusted host.
- **Uses in attacks:**
  - DoS / DDoS — flood with fake sources so the attacker cannot be traced or blocked.
  - Reflection — put the victim's IP as source so replies hit the victim.
  - Unauthorised access — bypass IP-based trust rules.
  - Data interception / session hijacking, damaging a company's reputation.
- **Protection:** hide internal IPs, **ingress/egress filtering** (drop packets that claim an internal source but arrive from outside), monitor packets, disable source-routed packets, use encryption and authentication instead of IP trust.

### Spoofing vs sniffing
| Point | Spoofing | Sniffing |
|---|---|---|
| Meaning | **Forging** an identity (IP, MAC, email, site, DNS) | **Capturing** network traffic |
| Type | Active | Mostly passive |
| Goal | Pretend to be trusted | Read data (passwords, tokens) |
| Needs to be on path? | No | Yes (same LAN / tap) |
| Tools | Arpspoof, forged headers | Wireshark, tcpdump, tcpflow |
| Defence | Authentication, filtering, SPF/DKIM | Encryption (TLS, SSH, VPN) |
- **Spoofing types:** IP, ARP, email, website, DNS, caller-ID. Email spoofing is stopped with **SPF, DKIM, DMARC**, S/MIME.
- Sniffers can also recover SSH passphrases offline and help session hijacking.
- MCQ: protocol that "sends data packets over an unprotected system" (no handshake, no ACK) → **UDP** (connectionless).

### Session hijacking
- Login usually happens **only at the start** of a TCP/web session. If the attacker gets the **session ID/cookie**, they can act as the user.
- **Steps (GfG):** 1) identify an active session → 2) intercept the session ID/token → 3) impersonate the user with it → 4) exploit (read data, transfer money).
- **Techniques:** packet sniffing (Wireshark, tcpdump), **XSS** (`document.cookie` sent to the attacker), IP spoofing, MITM, **session fixation** (attacker sets a known session ID before the victim logs in).
- Active hijacking = attacker takes over and kicks the user out; passive = attacker only watches the session (not from GfG).
- **Real cases (GfG):** Zoom-bombing (2020), Slack cookie bug (2019), GitLab tokens in URLs (2017).
- **Prevention:** HTTPS + HSTS, long random session IDs with expiry and regeneration after login, cookie flags `Secure` and `HttpOnly`, MFA, avoid public Wi-Fi, use VPN, log out properly.

```
Set-Cookie: SESSIONID=8f3a...e1; Secure; HttpOnly; SameSite=Strict
  Secure   -> cookie only sent over HTTPS (no sniffing)
  HttpOnly -> JavaScript cannot read it (stops XSS theft)
  SameSite -> not sent on cross-site requests (helps against CSRF)
```

### Client-side vs server-side attacks
| Client-side (runs on the user's browser/PC) | Server-side (targets the server/app/DB) |
|---|---|
| XSS, content spoofing, session fixation | SQL injection, command injection |
| Phishing, drive-by download, malware, keylogger | DoS/DDoS, buffer overflow on services |
| Clickjacking, CSRF (uses victim's browser) | Directory traversal, brute force on login |
| MITM on user Wi-Fi, cookie theft | DNS server poisoning, misconfiguration |
- GfG: client-side exploits are useful when the client sits **behind a firewall**; server-side filters are harder for attackers to bypass because the server code is not visible.
- **Client-side countermeasures (GfG):** antivirus + anti-spyware + firewall, patches (most cost-effective), backups, ACLs, strong non-pattern passwords, lockout after failed logins.

### Common exam traps & quick MCQ facts
- Capture + re-send later **without change** = **replay** attack.
- Single-source flood = **DoS**; many sources = **DDoS** (botnet).
- Breaking in to read exam papers = **snooping** (attack on confidentiality).
- **CSRF** is not a DNS attack; cache poisoning, DNS spoofing, DoS are.
- ARP spoofing works only inside a **LAN**; ARP has **no authentication**.
- MAC flooding fills the **CAM table**; switch then acts like a **hub**.
- DHCP starvation → DoS first, then **rogue DHCP** → MITM. Defence = **port security / DHCP snooping**.
- Most effective MITM defence = **encryption** (TLS/VPN) with certificate checking.
- SYN flood exploits the **TCP 3-way handshake**.
- Slowloris = application-layer, keeps HTTP connections half-open.
- **DNSSEC** protects DNS answers with digital signatures.
- Sniffing tools: **Wireshark, tcpdump**. L2 attack tool: **Yersinia**.
- Passive attacks are hard to **detect**, so we **prevent** them with encryption.
- UDP = connectionless, sends packets without protection/acknowledgement.

### How to answer the previous questions
- **Capture and retransmit later without altering** → replay attack (active).
- **Which is not a DNS attack** → CSRF.
- **Single-source flood that stops a service** → DoS.
- **Sends data packets over unprotected system** → UDP.
- **Most effective against MITM** → strong encryption (TLS/HTTPS, VPN) with certificate validation / mutual authentication.
- **Student breaks door to get exam paper** → snooping (passive attack on confidentiality; physical security breach).
- **ARP poisoning: what and how / with diagram / why for MITM** → ARP has no auth; 3 steps; ASCII diagram; it silently puts attacker between victim and gateway.
- **MITM: define + two countermeasures / how prevented / principle with diagram** → definition, sequence diagram, 4 steps, list encryption + certificate check + VPN + HSTS.
- **DoS vs DDoS / mechanism of DDoS** → botnet + C&C flowchart and the comparison table.
- **DoS and NAT** → DoS definition + NAT = private-to-public IP translation that hides internal hosts.
- **DoS and MITM how they occur; DoS, IP spoofing and MITM** → combine the three sections.
- **Attack DHCP server in MITM / DHCP starvation with diagram + related attack** → DORA, starvation steps, rogue DHCP server → MITM; diagram above.
- **MAC flooding: what, prevention, impact on switch, how attacker benefits** → CAM table full → floods like a hub → sniffing; port security.
- **DNS poisoning: what and how** → steps + DNSSEC.
- **DDoS and SQL injection** → DDoS here; SQL injection in the Web Vulnerabilities topic (malicious SQL in input fields, prevented by prepared statements).
- **Spoofing vs sniffing** → table. **Spoofed packet and its use** → IP spoofing section.
- **Session hijacking principle with diagram** → 4 steps + cookie flags.
- **Active vs passive** → comparison table with examples.
- **Which attacks are client side / server side** → client-vs-server table.

*Source (GfG): ARP spoofing, Session hijacking, MITM prevention, DoS vs DDoS, Types of DoS, DHCP starvation, MAC flooding prevention, DNS spoofing, Types of DNS attacks, DNS amplification, DNS tunneling, IP spoofing, Spoofing, Sniffing attack, Active and passive attacks, Types of client-side attacks — https://www.geeksforgeeks.org/computer-networks/what-is-arp-spoofing-arp-poisoning-attack/ , https://www.geeksforgeeks.org/ethical-hacking/session-hijacking/ , https://www.geeksforgeeks.org/blogs/how-to-prevent-man-in-the-middle-attack/ , https://www.geeksforgeeks.org/difference-between-dos-and-ddos-attack/ , https://www.geeksforgeeks.org/computer-networks/types-of-dos-attacks/ , https://www.geeksforgeeks.org/ethical-hacking/dhcp-starvation-attack/ , https://www.geeksforgeeks.org/how-to-prevent-mac-flooding/ , https://www.geeksforgeeks.org/computer-networks/dns-spoofing-or-dns-cache-poisoning/ , https://www.geeksforgeeks.org/ethical-hacking/types-of-dns-attacks-and-tactics-for-security/ , https://www.geeksforgeeks.org/computer-networks/dns-amplification/ , https://www.geeksforgeeks.org/computer-networks/dns-tunneling/ , https://www.geeksforgeeks.org/computer-networks/ip-spoofing/ , https://www.geeksforgeeks.org/computer-networks/what-is-spoofing-in-cyber-security/ , https://www.geeksforgeeks.org/ethical-hacking/active-and-passive-attacks-in-information-security/ , https://www.geeksforgeeks.org/what-is-sniffing-attack-in-system-hacking/ , https://www.geeksforgeeks.org/ethical-hacking/types-of-client-side-attacks/. The MAC-flooding page did not explain the CAM table, so that part is (not from GfG); GfG's sniffing page calls sniffing a form of DoS, which is unusual, so the spoofing-vs-sniffing table follows the GfG "What is Spoofing" page. OSI-layer mapping, amplification factor, DHCP snooping, C&C wording and the UDP note are (not from GfG).*

**Previous MCQ questions:**
- **An attacker sits between the sender and receiver and captures the information and retransmits to the receiver after some time without altering the information. This attack is called as ____** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 83 (ET: N/A)]*
- **Which is not a type of DNS attack?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*
- **________ is an assault on a service from a single source that floods it with so many requests that is becomes overwhelmed and is either stopped completely or operates at a significantly reduced rate.** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)]*
- **Which of the following sends data packets over unprotected system?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*
- **Which of the following mitigation techniques is MOST effective against a Man in the middle attack?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*
- **A student breaks the door of a professor's office to obtain a copy of the next day's examination. Define the type of security attack in this case.** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*

**Previous Written questions:**
- **(b) What is an ARP poisoning attack, and how does it work?** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **What is a Man-in-the-Middle (MITM) attack? Describe two countermeasures to prevent it.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **What is a DoS attack? Explain the mechanism of a DDoS attack and how it differs from a simple DoS attack.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **What is a Man-inThe Middle (MitM) attack? How can it be prevented?** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1337 (ET: N/A)]*
- **How to attack DHCP server in MIMA?** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 416 (ET: BUET)]*
- **What is MAC flooding? How to prevent MAC flooding?** *[Teletalk Assistant Manager (IT) 2023 compact it 466 (ET: N/A)], [Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 717 (ET: N/A)]*
- **What is Denial of Service (DoS) is and NAT?** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 659 (ET: N/A)]*
- **What do you understand by DOS attack and Man-in-the-middle attack? Please explain how it can be occurred?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 667 (ET: N/A)]*
- **What do you mean by a DNS poisoning attack, and how does it work?** *[GTCL Assistant Engineer (CSE) 2022 compact it 685 (ET: BUET)]*
- **What is DHCP starvation and how DHCP starvation work with diagram? Write down the related attack introduced by DHCP starvation?** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 753 (ET: N/A)]*
- **What is MAC flooding attack? What is the impact of this switch?** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 753 (ET: N/A)]*
- **What is DDoS and SQL Injection attack?** *[Sonali Bank Ltd. Officer IT 2021 compact it 909 (ET: N/A)]*
- **Explain ARP Spoofing attack with diagram. Why ARP spoofing attacker used to launch Man-in-the-Middle attack.** *[SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)]*
- **Difference between spoofing and sniffing** *[Combined 4 Banks Assistant Programmer 2020 compact it 1002 (ET: DU)]*
- **(d) Explain the principle of man in the middle and session hijacking attack with appropriate diagrams.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1134-1136 (ET: N/A)]*
- **(b) What is DHCP Starvation Attack? Explain briefly.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1138 (ET: N/A)]*
- **Briefly describe about DoS, IP address spoofing and Man-in-the-middle attacks.** *[BPDB Assistant Engineer (CSE) 2018 compact it 1215 (ET: N/A)]*
- **What is MAC Flood in Switch? How attacker gets benefitted from it?** *[BTCL Assistant Manager (Technical) 2017 compact it 1255 (ET: N/A)]*
- **Difference between active and passive atack.** *[BEPZA Programmer 03.11.2023 compact it 562 (ET: N/A)]*
- **Write down the difference between Active and Passive attack.** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 719 (ET: N/A)]*
- **Which security attacks (given) occur on client side or server side?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1033 (ET: BUET)]*
- **What is a spoofed packet, and how can it be used in network attacks?** *[Bangladesh Planning Commission Assistant Programmer; Date: 03 February 2024 Exam taker: BPSC; Sort Question and Broad Question:20+60 [bitbox it book 325]]*

---

## Malware, Virus, Worm, Trojan, Rootkit, Ransomware & Antivirus

### What is malware?
- **Malware** (= **mal**icious soft**ware**) is any program made to harm, exploit or get unauthorised access to a system, network or device.
- It can disrupt work, steal data and let an attacker control the system from far away.
- It runs **without the user's consent**. It may steal data, show unwanted ads or change system settings.
- **Real-life analogy:** malware is like a thief who enters your house. A *virus* hides inside your furniture, a *worm* walks from house to house by itself, a *Trojan* comes in as a gift box you opened yourself.

**How malware gets in (entry methods):**
1. Free software that comes bundled with hidden extras.
2. Clicking deceptive links in email, SMS or social media.
3. Opening attachments / messages from untrusted senders.
4. Visiting compromised websites (drive-by download).
5. Pirated software, infected USB drives, outdated antivirus or OS.

**Infection signs:** slow system, less free memory, full disk, browser redirects, fake "your PC is infected — buy now" warnings, many pop-ups, start-up / shut-down problems, boot failure, distorted screen.

![Types of malware listed with one-line effects: Botnets turn your PC into a zombie, Spyware steals your data, Adware spams you with ads, Ransomware blackmails you, Trojans sneak malware onto your PC, and Worms spread across computers](../images/malware-types-gfg.webp)

*The malware family in one place, each with the damage it does. Fix the distinctions that exams always ask for: a **virus needs a host file and a user action** to spread; a **worm is standalone and spreads by itself over the network** (no host, no click); a **Trojan does not replicate at all** — it simply pretends to be something useful so you install it; **ransomware encrypts your files and demands payment**; **spyware watches silently** while **adware floods you with ads**; and a **botnet** is your machine turned into a remote-controlled "zombie" in someone else's army. Not shown here but equally examinable: a **rootkit**, which hides itself and other malware by burrowing into the OS kernel, and that is exactly why it is the hardest kind to detect. (Diagram: GeeksforGeeks, "Malware and its types".)*
The tree shows the main malware families; each has a different way to spread or hide.

### Computer virus
- **Definition (GfG):** a virus is a program that can infect other programs by **modifying them** to include a copy of itself. That copy then goes on to infect more programs.
- When the infected (host) program runs, the virus code runs too.
- A virus **needs a host** (a file or program) to live and spread. This is the key point that separates it from a worm.
- Full form often asked: **VIRUS = Vital Information Resources Under Siege**.
- A virus **is a program** (a piece of software) — MCQ answer "Computer virus is a ___ → program".

**Components (parts) of a computer virus (GfG):**

| Component | What it does |
|---|---|
| **Transmission / infection mechanism** | How the virus spreads to other files or systems (attaching to .exe, boot sector, email). |
| **Payload** | The part that does the work after activation. It has (a) the infection program mechanism and (b) the destructive component (the actual harmful code). |
| **Trigger** (condition) | The event or date that activates the payload — e.g. a logic bomb waits for a condition (not from GfG naming, but standard). |

**Two basic phases (GfG):** every virus has an **insertion phase** (it inserts itself into the target) and an **execution phase** (it performs its action).
A common 4-phase textbook model (not from GfG): **Dormant → Propagation → Triggering → Execution**.

**What damage a virus does:** corrupts or deletes files, uses CPU/RAM so the PC slows, logs keystrokes, destroys system software, wipes the hard disk, causes crashes, creates heavy network traffic.

**How viruses spread:** sharing music/files/images, spam email attachments, free games/toolbars/media players, malicious websites, pirated software, USB/floppy disks.

### Types of virus (GfG)
| Type | Short meaning | Example (GfG) |
|---|---|---|
| **Boot sector virus** | Infects the boot sector / MBR; spreads by removable media | Polyboot, Stone, Disk Killer |
| **File infector / parasitic** | Attaches to .exe / .com files; runs first when program starts | Jerusalem |
| **Email virus** | Inside an email; activates when link/attachment is opened | ILOVEYOU (worm) |
| **Polymorphic** | **Changes its form/signature** on each infection to avoid antivirus | Cascade, Evil |
| **Macro virus** | Written in macro language of Word/Excel documents | Melissa, DMV |
| **Multipartite** | Infects boot sector **and** files at the same time; hard to remove | — |
| **Encrypted virus** | Hides its body by encryption; carries its own decryption routine | — |
| **Stealth virus** | Hides changes (masks file size, fools detection code); very hard to detect | Frodo, Whale |
| **Resident (memory-resident)** | Stays in **RAM**; infects files even after the host program ends | Randex, CMJ |
| **Direct action** | Attached to an .exe; acts only when that file runs, then exits | — |
| **Overwrite virus** | Destroys file content permanently | — |
| **Browser hijacker** | Changes browser settings, redirects to bad sites | — |
| **Hybrid** | Mix of several virus features | Happy99 |

- MCQ: "Viruses that take up residence in memory and are hard to detect" → **stealth virus** (resident virus also lives in memory; if the option list has *stealth*, choose stealth because of the words "hard to detect").

### Virus history (GfG timeline)
| Year | Name | Note |
|---|---|---|
| 1971 | **Creeper** | First experimental self-replicating program |
| 1982 | **Elk Cloner** | Apple II, floppy disks (Rich Skrenta) |
| 1986 | **Brain** | First MS-DOS virus, made by two Pakistani brothers; boot sector |
| 1988 | **Morris Worm** | First widely spreading worm on the Internet |
| 2000 | **ILOVEYOU** | Email worm; ~45 million people in a day |
| 2001 | Nimda, Code Red | Windows / web servers |
| 2003 | **SQL Slammer** | 75,000 systems in 10 minutes |
| 2004 | **MyDoom** | Costliest (~$38 billion) |
| 2008 | Conficker | Built huge botnets |
| 2010 | **Stuxnet** | Worm that damaged nuclear industrial control systems |
| 2013 | CryptoLocker | Ransomware, asked Bitcoin |
| 2017 | **WannaCry** | Ransomware worm, 230,000+ PCs in 150 countries |

### Worm
- A **standalone** program that **copies itself automatically** across a network. It needs **no host file and no user action**.
- It exploits OS / application weaknesses (open ports, unpatched services).
- It fills the system and network with copies, so bandwidth and memory are used up and the system slows or crashes.
- Types (GfG): email worm, instant-messaging worm, Internet worm (scans OS weaknesses), IRC worm, payload worms (delete / encrypt / install backdoor / make zombie), even "beneficial" worms that download patches.

### Trojan horse
- Malicious software **disguised as useful software** (a game, a crack, a free tool). The user installs it himself.
- It **does not replicate**. It relies on social engineering.
- After installation it can steal data, run a keylogger, or open a **backdoor** for remote access. It may stay dormant until activated.
- Can be introduced through **email attachments**, fake downloads, phishing links.
- Name comes from the Greek wooden horse that carried hidden soldiers into Troy.

### Virus vs worm vs Trojan
| Aspect | Virus | Worm | Trojan horse |
|---|---|---|---|
| Nature | Attaches to a file/program | Standalone program | Disguised as useful software |
| Replicates? | Yes, by attaching | Yes, alone | **No** |
| Needs host? | Yes | No | No (it is the "host" itself) |
| Needs user action? | Yes (run the file) | No | Yes (user installs it) |
| Spread | Infected files, email attachments | Network, open ports | Downloads, phishing mail |
| Speed of spread | Moderate | Very fast | Slow (one victim at a time) |
| Main damage | Corrupts/deletes files | Uses bandwidth, crashes | Data theft, backdoor |
| Example | Brain, Melissa | Morris, SQL Slammer | Zeus, Emotet |
- Main idea in one line (GfG): **viruses need hosts, worms spread on their own, Trojans trick the user and do not replicate.**
- **Trojan:** does not self-replicate; makes a **backdoor**; can be introduced through **email**. It is malware (MCQ).
- **Virus is a program** (MCQ). "Bug" is **not** malware (a bug is an accidental coding error).
- Examples: Morris Worm (1988), ILOVEYOU (2000), Nimda (2001), Stuxnet, WannaCry, Emotet, Pegasus.

### Other malware types
| Malware | What it does | Example |
|---|---|---|
| **Ransomware** | Encrypts files / locks device and asks money (often crypto) to unlock | WannaCry, CryptoLocker, Petya, LockBit |
| **Spyware** | Secretly watches the user; steals passwords, browsing history | Pegasus |
| **Adware** | Shows unwanted ads, tracks behaviour for targeted ads | — |
| **Botnet** | Network of infected PCs ("bots/zombies") controlled by an attacker; used for DDoS and spam | Conficker |
| **Rootkit** | Collection of tools to take and **hide** control of a system | — |
| **Logic bomb** | Hidden code that runs only when a condition/date is met | Jerusalem (Friday 13th) |
| **Backdoor** | Secret way to get back into a hacked system | — |
| **Keylogger** | Records keystrokes (passwords, card numbers) | — |
| **APT** (Advanced Persistent Threat) | Long-term, well-funded (often nation-state) attack | Flame |

### Ransomware in detail
**How it works (GfG, 5 steps):**
1. **Infection** — enters by phishing email, bad pop-up, exposed RDP, or drive-by download.
2. **Execution** — searches the disk for valuable files.
3. **Encryption** — locks the files with a key only the attacker has.
4. **Ransom demand** — a note asks for payment, usually in cryptocurrency.
5. **Decryption (if paid)** — attacker *may* send the key; data may still not come back.

**Types:** crypto ransomware (encrypts files), locker ransomware (locks whole device), scareware (fake infection alert), **RaaS** (Ransomware-as-a-Service, rented to other criminals), doxware / extortionware (threatens to publish data). **Double extortion** = steal data + encrypt it.
**Detection signs:** unknown file extensions, sudden slowdown, ransom note on screen, AV/firewall alerts.
**History:** AIDS Trojan (1989, first), CryptoLocker (2013), WannaCry (2017), Petya/NotPetya, LockBit, Clop/MOVEit.

### Rootkit and bootkit
- **Rootkit (GfG):** "a collection of tools that allow an attacker to take control of a system". Functions: hide the attacker's presence, give backdoor access, remove traces using log cleaners.
- Types: **application/file rootkit** (replaces normal binaries) and **kernel rootkit** (loadable kernel module in the OS core).
- Control methods: DLL injection, direct kernel object manipulation, hooking the execution flow.
- **Bootkit** = a rootkit that infects the **boot process** (MBR / boot loader / UEFI), so it loads **before** the OS and antivirus (not from GfG).

| Aspect | Rootkit | Virus |
|---|---|---|
| Goal | Persistent hidden control | Modify/delete data |
| Replication | No | Yes |
| Removal | Special tools / reinstall | Antivirus |
| Remote control | Yes | No |
| Harm | Higher | Lower |
- MCQ: a package of tools that makes a back door and hides traces = **rootkit**.

### Exfiltration and backdoor
- **Data exfiltration** = unauthorised copying / transfer of data **out of** a system or network (by malware, insider, or attacker). Example: spyware sending saved passwords to the attacker's server (not from GfG).
- **Backdoor** = a means of regaining access to a compromised system by installing or configuring software for remote access under attacker conditions (not from GfG).

### Protection and countermeasures
1. Install trusted **antivirus / anti-malware** and keep it updated.
2. Patch the OS and software quickly.
3. Verify the sender before opening attachments; avoid suspicious links and pop-ups (close with "X").
4. Download only from official stores / sites; never use pirated software.
5. Scan USB drives; disable auto-run.
6. Use a **firewall**.
7. Keep **offline / off-site backups** (best defence against ransomware).
8. Least privilege, network segmentation, MFA, strong passwords.
9. User training and phishing drills.

**Removal tools (GfG):** Malwarebytes, SUPERAntiSpyware, Microsoft Malicious Software Removal Tool (MSRT), Bitdefender, Adaware, Avast.

### Antivirus
- **Antivirus** = software that searches for, detects, prevents and removes malware (viruses, worms, adware…). It is **software**, not hardware.
- How it detects (not from GfG): **signature-based** (matches known patterns), **heuristic/behaviour-based** (suspicious actions), **sandboxing**.
- Examples: Kaspersky, Norton, Avast, McAfee, Bitdefender, Windows Defender, ESET NOD32 (not from GfG). Not antivirus: Win-pro, Security Point (bank MCQs).
- Benefits: better security, prevents data loss, protects reputation, keeps performance. Drawbacks: cost, false positives, may slow system, needs constant updates.
- Software installed from the internet that is **not** harmful = **legitimate software**; if harmful = **malware**.

### Common exam traps & quick MCQ facts
- Worm needs **no host and no user action**; virus needs both.
- Trojan **does not replicate**.
- Stealth virus = hides itself / hard to detect; polymorphic = changes signature; macro = Word/Excel documents.
- First MS-DOS virus = **Brain (1986)**, made in Pakistan; first virus-like program = **Creeper (1971)**.
- First Internet worm = **Morris (1988)**.
- WannaCry (2017) = ransomware + worm; exploited Windows SMB.
- Rootkit = hides + backdoor; bootkit = rootkit in boot process.
- A bug, firewall, or antivirus is **not** malware.
- VIRUS = Vital Information Resources Under Siege.
- Botnet machines are called **zombies / bots**; used for DDoS and spam.
- Logic bomb runs on a condition/date.
- Best ransomware defence = **offline backup**.
- Antivirus mainly uses **signature** matching.

### How to answer the previous questions
- **Package of tools that creates a backdoor and hides traces** → Rootkit.
- **What is a Trojan horse / one feature of Trojan** → malware disguised as useful software; it does not self-replicate; gives the attacker a backdoor. Introduced through email/downloads.
- **Virus that resides in memory and is hard to detect** → Stealth (resident) virus.
- **Means of regaining access to a compromised system** → Backdoor.
- **Downloaded software that is malicious / not malicious** → malware / legitimate software.
- **What is antivirus; name two; which is not antivirus** → software that detects and removes malware; Kaspersky, Norton; pick the unknown/fake name (Win-pro, Security Point).
- **Which is not malware** → bug (or firewall/antivirus if listed). **Computer virus is a** → program.
- **Virus vs worm (spread/replication); virus vs worm vs Trojan** → use the comparison table: host, user action, replication, speed.
- **What is exfiltration** → unauthorised transfer of data out of a system; give a spyware example.
- **Name a virus and a ransomware** → Brain / ILOVEYOU; WannaCry / CryptoLocker.
- **Rootkit and bootkit; QR code** → rootkit/bootkit as above. QR code = Quick Response code, a 2-D matrix barcode that stores URLs/text and is read by a phone camera (not from GfG).
- **Virus copies to six neighbour PCs then encrypts all data** → it behaves like a **ransomware worm** (e.g. WannaCry). Detect by ransom note, unknown file extensions, sudden slowdown, AV/IDS alerts; isolate the network, restore from offline backup.
- **Explain worm, botnet, ransomware, Trojan / malware with examples / five malware + five countermeasures** → use the "Other malware" table plus the 9-point protection list.
- **Components of a virus** → transmission mechanism + payload (infection mechanism + destructive code), plus trigger.
- **Threats to a computer system and how to secure it** → malware, phishing, DoS, unauthorised access; defend with antivirus, patches, firewall, backups, strong passwords/MFA, training.
- **Define ransomware attack** → the 5-step working + types.

*Source (GfG): Malware and its types, What is a computer virus, Malwares – malicious software, Virus vs worm vs Trojan, Rootkit vs virus, Ransomware — https://www.geeksforgeeks.org/ethical-hacking/malware-and-its-types/ , https://www.geeksforgeeks.org/ethical-hacking/what-is-a-computer-virus/ , https://www.geeksforgeeks.org/ethical-hacking/what-is-computer-virus/ , https://www.geeksforgeeks.org/computer-networks/malwares-malicious-software/ , https://www.geeksforgeeks.org/computer-networks/difference-between-virus-worm-and-trojan-horse/ , https://www.geeksforgeeks.org/difference-between-rootkit-and-virus/ , https://www.geeksforgeeks.org/computer-networks/ransomware-explained-how-it-works-and-how-to-prevent-it/. Bootkit, exfiltration, backdoor, 4-phase virus model, QR code, antivirus detection methods and product names are (not from GfG).*

**Previous MCQ questions:**
- **Which of the following is a package of unauthorized programs and tools that has functions to create a back door in a server and hide the trace of entry into the server?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 176 (ET: N/A)]*
- **In computer systems, what is ‘Trojan Horse’?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*
- **Viruses that take up residence in the computer’s memory and making hard to detect is called:** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 162 (ET: N/A)]*
- **________ a means of regaining access to a compromised system by installing software or configuring existing software to enable remote access under attacker-defined conditions.** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 151 (ET: DU)]*
- **Software downloaded from internet and installed that is malicious is called-** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **এন্টি ভাইরাস কি?** *[BPSC Instructor 31.10.2022 compact it 67 (ET: N/A)]*
- **নিচের কোনটি Antivirus নয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*
- **Which of the following is not antivirus software?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*
- **Which of the following is not a malware?** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*
- **Trojan can be introduced through-** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*
- **Computer virus is a ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*

**Previous Written questions:**
- **Differentiate between a Computer Virus and a Computer Worm based on how they spread and replicate across host networks.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*
- **What is exfiltration?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1449 (ET: N/A)]*
- **Software downloaded from internet and installed that is not malicious is called?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **একটি Virus ও Ransomware এর নাম লিখ?** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*
- **What is Trojan horse virus?** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*
- **Computer এর Virus কি?** *[BPSC Computer Operator 2021 compact it 780 (ET: N/A)]*
- **Trojan Horse কি?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*
- **What is QR code? What is Rootkit and bootkit?** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 820-821 (ET: BUET)]*
- **Suppose your computer system is attack by a VIRUS and it's also copy into the six neighbor computer. Then it encrypts your all data in your all data in your system so that you can’t detect your data. What is the name of the VIRUS, how can you detect it?** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 821 (ET: BUET)]*
- **‘Trojan Horse’ এর একটি বৈশিষ্ট্য লিখুন।** *[DMLC Assistant Teacher (ICT) 2021 compact it 825 (ET: N/A)]*
- **Explain: Worm, Botnet, Ransomware and Trojan horse.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 874 (ET: N/A)]*
- **Malware বলতে কী বুঝানো হয়? উদাহরণসহ সংক্ষেপে বর্ণনা করুন।** *[41th BCS 2021 compact it 883 (ET: N/A)]*
- **Define component of computer virus.** *[BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)]*
- **দুটি এন্টিভাইরাস সফটওয়্যার এর নাম লিখ।** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 945 (ET: N/A)]*
- **কম্পিউটার ভাইরাস, ওয়ার্ম এবং ট্রোজান হর্স এর মধ্যে পার্থক্য লিখ।** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 947 (ET: BUET)]*
- **Write down possible threats to a computer systems and how to provide security?** *[BTRC Assistant Director (Technical) 2019 compact it 1146 (ET: N/A)]*
- **What protection do you provide for your computer from malware?** *[Bangladesh Bank Assistant Programmer 2019 compact it 1155 (ET: DU)]*
- **Describe five types of malware threats and mention five known countermeasures.** *[Combined 3 Banks Assistant Programmer 2018 compact it 1197-1198 (ET: N/A)]*
- **Define ransomware attack.** *[NESCO Manager (Software) 2018 compact it 1209 (ET: N/A)]*
- **c) What is a computer virus? Name of the two software that are used to prevent the virus.** *[Ministry of Finance Programmer 2013 compact it 1272 (ET: N/A)]*

---

## Phishing, Cyber Attack Types & Hackers

### Phishing
- **Simple idea:** phishing = **"fishing" for passwords** — the attacker throws a fake bait (email, SMS, call, post) and waits for someone to bite.
- **Definition (GfG):** phishing is a cyber attack used to **steal users' information** such as login details and credit card numbers, by pretending to be a trusted organisation.
- The attacker uses **urgency, fear and trust**. Stolen data leads to identity theft, money fraud and account takeover.
- MCQ: "an email sent with web links that direct users to malicious websites" = **phishing**.

![Phishing methods listed: a malicious file carries fake attachment malware risk, free Wi-Fi allows data interception through a fake hotspot, a fake social profile gains trust to collect information, and a fake link leads to a phishing website for credential theft](../images/phishing-gfg.webp)

*The four doors phishing comes through. The chain is always the same — **a message that looks genuine → the victim clicks or opens → a fake login page or a malicious file → credentials or malware → fraud and account takeover** — only the bait changes. Learn the variants by target: **phishing** is mass email; **spear phishing** is aimed at one named person using real details about them; **whaling** targets an executive; **vishing** is by phone call and **smishing** by SMS; **pharming** skips the message entirely and poisons DNS so even a correctly typed address lands on the fake site. The detection habits are the exam answer: **check the real sender domain and hover the link before clicking**, distrust **urgency and threats**, never give an **OTP** to anyone, and remember that **2FA limits the damage even when the password is already gone**. (Diagram: GeeksforGeeks, "What is Phishing?".)*
The flow shows how one click on a fake link can end in stolen accounts.

#### How a phishing attack is carried out (step by step)
1. **Research:** attacker picks a target brand (e.g. a bank) or a person (LinkedIn, Facebook).
2. **Bait:** builds a look-alike domain (`dutchbangla-bank-verify.com`) and a cloned login page.
3. **Delivery:** sends email/SMS/call with urgency: "Your account will be blocked in 24 hours".
4. **Hook:** victim clicks, types username, password, OTP or card number.
5. **Use:** attacker logs in to the real site, moves money, or sells the data.
6. **Cover:** page redirects the victim to the real site so they suspect nothing.

#### Damage caused by phishing (Bangla question "কী ক্ষতি হতে পারে")
- Money loss from bank/mobile-banking accounts; identity theft; account takeover (email, social media).
- **Malware/ransomware** installed from attachments → whole office network infected.
- Data breach of company secrets → fines, lawsuits, reputation loss.
- Used as the first step of bigger attacks (e.g. the 2016 Bangladesh Bank heist began with spear-phishing emails — not from GfG).

### Types of phishing (GfG — 11 types)
| Type | Method | Target |
|---|---|---|
| **Email phishing** | Fake mail pretending to be a real company; urgency; bad attachment | General users |
| **Spear phishing** | Highly personalised after research | One person / department |
| **Whaling** | CEO fraud, researched on LinkedIn | Top executives (CEO, CFO) |
| **Vishing** | Voice call, spoofed caller ID | Account holders |
| **Smishing** | SMS with a bad link | Mobile users |
| **Clone phishing** | Copy of a real earlier email with link/attachment swapped | Previous recipients |
| **Angler phishing** | Fake customer-service accounts on social media | Platform users |
| **Pharming** | DNS poisoning; correct URL opens a fake site | All visitors |
| **HTTPS phishing** | Fake site that also has a padlock/SSL certificate | Security-aware users |
| **Pop-up phishing** | Fake "security alert" pop-ups | Web browsers |
| **Evil twin** | Fake Wi-Fi hotspot ("Cafe_WiFi_Free") → MITM | Public Wi-Fi users |
- Real case (GfG): **2016 Snapchat** — scammer impersonated the CEO (whaling) and got payroll data.

### Warning signs and prevention
- **Warning signs:** urgent or threatening language, generic greeting ("Dear customer"), spelling mistakes, sender domain slightly wrong (`amazon@domainregistrar.com`), link text ≠ real link (hover to see), unexpected attachment, request for OTP/PIN.
- **Prevention:** verify the sender, **hover over links**, enable **MFA**, keep software/browser updated, avoid public Wi-Fi for banking, never give passwords/OTP by email or phone, report the message, train staff (phishing simulations), use email filters with **SPF/DKIM/DMARC** (not from GfG), AI-based email security (GfG threats page).

### Phishing vs pharming
| Aspect | Phishing | Pharming |
|---|---|---|
| Method | Fake email / message with a link | DNS manipulation → redirect to fake site |
| User action needed | Must click the bait | Types the correct URL — no bait needed |
| Target | One person at a time | Many people together |
| Detection | Easier | Harder |
| Tool | Bad links, attachments | DNS server / hosts-file poisoning |
| Defence | Awareness, mail filters, MFA | DNSSEC, HTTPS certificate check, patched DNS (not from GfG) |
- Example (bank): a mail "your account is locked, click here" = phishing. Typing the real bank URL but landing on a fake page because DNS is poisoned = pharming.

### DoS / DDoS (short, for the "phishing and DoS" question)
- **DoS:** one machine floods a server so real users cannot get service (attack on **availability**).
- **DDoS:** many infected devices (**botnet**) flood at once — e.g. millions of HTTP requests.
- Prevention: DDoS protection service/CDN, firewall, IPS, rate limiting, traffic monitoring, extra bandwidth. (Full detail in the Network Attacks topic.)

### Common cyber attacks (GfG list — with example and prevention)
| # | Attack | Example (GfG) | Prevention |
|---|---|---|---|
| 1 | **Malware** | Trojan inside cracked software steals saved passwords | Antivirus, real-time protection, avoid suspicious downloads |
| 2 | **Phishing** | Fake Microsoft 365 login page | Check sender, hover links |
| 3 | **Ransomware** | **WannaCry** encrypts files, asks Bitcoin | Updates, MFA, backups, firewall |
| 4 | **DDoS** | Botnet sends millions of HTTP requests | DDoS protection, monitoring |
| 5 | **SQL injection** | `' OR '1'='1` login bypass | Parameterised queries, WAF |
| 6 | **Zero-day** | Unknown browser bug exploited before a patch | Auto-updates, vendor advisories |
| 7 | **MITM** | Sniffing credentials on public Wi-Fi | VPN, HTTPS |
| 8 | **Password attack** | Brute force on SSH | Strong passwords, MFA |
| 9 | **XSS** | Script injected into a web page steals cookies | Output encoding, CSP (not from this GfG page) |
| 10 | **DNS spoofing / session hijacking / insider / supply-chain / IoT** | — | See Network Attacks topic |
- **Top 10 for written answer:** malware, phishing, ransomware, DDoS, SQL injection, zero-day, MITM, password attack, XSS, social engineering (also: DNS spoofing, session hijacking, drive-by download, insider threat, IoT/botnet attack).
- **Top threats 2025 (GfG blog):** phishing, social engineering, SQL injection, cloud vulnerabilities, IoT attacks, weak data management, DDoS, ransomware, mobile attacks, third-party risk.

### Ransomware (detail)
- Malware that **encrypts** files or **locks** the system, then demands a ransom (usually crypto).
- Types: **crypto** (encrypts files), **locker** (locks screen), **scareware** (fake alerts), **RaaS** (ransomware-as-a-service), **doxware** (threatens to leak data).
- How it spreads: phishing attachments, RDP brute force, unpatched bugs (WannaCry used SMB/EternalBlue — not from GfG).
- Protect: **offline backups** (3-2-1 rule — not from GfG), patches, MFA, email filtering, least privilege, network segmentation. Average downtime ~**21 days** (GfG).

### Hackers by hat colour (GfG)
| Aspect | White hat | Black hat | Gray hat |
|---|---|---|---|
| Permission | Yes (ethical) | No | No, but no bad intent |
| Goal | Protect systems | Steal / damage / blackmail | Find flaws, report, may ask a fee |
| Law | Legal | Illegal | Sometimes illegal |
| Employer | Companies, governments | Criminal groups | Independent |
| Pay | Salary / bug bounty | Sale of stolen data | Sometimes asks for payment |
| Example | **Charlie Miller** (Apple bugs) | **Albert Gonzalez** (card theft) | **LulzSec** |
- Names come from old Western movies: hero = light hat, villain = dark hat.
- Other names (not from GfG): **script kiddie** (uses ready tools), **hacktivist** (political motive), **state-sponsored** hacker, **red team / blue team**.

### Cyber security basics
- **Cyber security** protects networks, systems, apps and data from attacks, keeping **CIA** (confidentiality, integrity, availability).
- **Seven types:** network, application, data (information), cloud, endpoint, operational, IoT security.

### Threats to a microfinance app hosted in your own data centre (scenario)
| Threat | Mitigation |
|---|---|
| SQL injection / XSS in the app | Secure coding, parameterised queries, WAF, pen test before go-live |
| Weak / default passwords, stolen credentials | Strong policy, MFA for staff and admins, lockout |
| Phishing of staff | Awareness training, mail filtering |
| Ransomware / malware | EDR/antivirus, patching, **offline backups**, segmentation |
| DDoS on the public portal | ISP/CDN DDoS protection, rate limiting |
| Insider fraud | Least privilege, maker-checker, audit logs, separation of duties |
| Unpatched OS/DB/vendor software | Patch management, vulnerability scanning |
| Data leakage / sniffing | TLS everywhere, DB encryption, DLP |
| Physical threats (fire, power, theft) | UPS/generator, fire suppression, CCTV, access control, DR site |
| Third-party (vendor) risk | Vendor security assessment, contract SLAs, source-code escrow |
- Architecture: app server in a **DMZ** behind a firewall, DB server in an internal zone, IDS/IPS + SIEM monitoring, incident-response plan. (Scenario answer not from GfG; threat list is GfG-based.)

### How to explain a cyber attack scenario (template, not from GfG)
1. **Identify** the attack type (phishing, DDoS, ransomware, MITM, SQLi…).
2. **Kill chain:** reconnaissance → delivery → exploitation → installation → command & control → action (theft/encryption).
3. **CIA impact:** which of confidentiality / integrity / availability was hit.
4. **Detection:** logs, IDS alerts, unusual traffic, user reports.
5. **Response:** isolate, eradicate, recover from backup, report.
6. **Prevention:** technical + human controls from the tables above.

### Common exam traps & quick MCQ facts
- Phishing by **SMS = smishing**, by **voice = vishing**, at **executives = whaling**, at a **specific person = spear phishing**.
- **Pharming** needs no bait email — DNS is poisoned.
- A padlock (HTTPS) does **not** prove a site is genuine (HTTPS phishing).
- Evil twin = fake Wi-Fi access point.
- Clone phishing re-sends a real past email with a changed link.
- WannaCry = ransomware asking for Bitcoin.
- Zero-day = no patch exists yet.
- White hat = legal with permission; grey hat = no permission, no malice; black hat = criminal.
- DDoS uses a **botnet**; it attacks availability.
- 2FA/MFA greatly reduces phishing damage, but users must never share OTPs.

### How to answer the previous questions
- **Email with links to malicious websites** → phishing.
- **What is phishing, types, prevention** → definition + 11-type table + warning signs + prevention.
- **Phishing and DoS briefly** → phishing definition + DoS/DDoS section.
- **Phishing vs pharming with examples** → comparison table + bank example.
- **How phishing attack is done + damage (Bangla)** → 6-step process + damage list.
- **Microfinance app threats + mitigation** → scenario table + architecture line.
- **10 most cyber attacks + black/grey/white hat** → top-10 list + hat table.
- **Cyber security + top 10 attacks + ransomware and DDoS** → cyber security basics + top-10 table + ransomware detail + DoS/DDoS section.
- **Encryption/decryption + cyber security + top 10 attacks** → encryption from Cryptography topic, then this topic's sections.
- **Ten attacks through the Internet** → the top-10 written list.
- **Explain a cyber attack scenario** → the 6-step scenario template.

*Source (GfG): Types of phishing attacks, Phishing vs pharming, Types of cyber attacks, Cyber security intro, White/Gray/Black hat hackers, Cybersecurity threats 2025, Ransomware — https://www.geeksforgeeks.org/ethical-hacking/types-of-phishing-attacks-and-how-to-identify-them/ , https://www.geeksforgeeks.org/difference-between-phishing-and-pharming/ , https://www.geeksforgeeks.org/cybersecurity/types-of-cyber-attacks/ , https://www.geeksforgeeks.org/ethical-hacking/what-is-cyber-security/ , https://www.geeksforgeeks.org/computer-networks/what-are-white-hat-gray-hat-and-black-hat-hackers/ , https://www.geeksforgeeks.org/blogs/cybersecurity-threats/ , https://www.geeksforgeeks.org/computer-networks/ransomware-explained-how-it-works-and-how-to-prevent-it/. The step-by-step phishing process, damage list, microfinance scenario table, scenario template, SPF/DKIM/DMARC, DNSSEC, 3-2-1 backup, EternalBlue and extra hacker names are (not from GfG).*

**Previous MCQ questions:**
- **Which of the following describes an email that is sent to users with web links that direct them to malicious websites?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*

**Previous Written questions:**
- **What is a phishing attack? Explain its types and discuss methods to prevent it.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **Briefly explain phishing attack and denial-of-service (DoS) attack.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1341 (ET: N/A)]*
- **(b) Distinguish between phishing and pharming. Give examples to explain.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 801 (ET: N/A)]*
- **Phishing attack এর মাধ্যমে কীভাবে attack করা হয়। উহার কারণে কি ক্ষতি হতে পারে?** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 913 (ET: BUET)]*
- **Let you procure a microfinance application and host it in your office's data centre. What kind of cyber-security threats should you be aware of and what steps would you take to mitigate the threats?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 332 (ET: BIBM)]*
- **Write down the 10 most Cyber attacks. Difference among Black Hat hacker, Grey hat hacker and white hat hacker.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 526 (ET: MIST)]*
- **What is Cyber Security? Write down the top 10 cyber attack. Discuss about Ransomware and DDoS attack.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 512 (ET: MIST)]*
- **What is meant by Encryption and Decryption? What is Cyber security? Write down the top 10 cyber attack.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 557 (ET: BIBM)]*
- **Write down ten name of different attack through internet.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1105-1106 (ET: AUST)]*, *[Probashi Kallyan Bank Programmer 2019 compact it 1158 (ET: AUST)]*
- **Write down the name of different attack through internet.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162 (ET: N/A)]*, *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1219 (ET: N/A)]*
- **Explain Cyber Attack Scenario-** *[DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1441 (ET: BUET)]*

---

## Hashing (MD5, SHA, Avalanche Effect) & Hashing vs Encryption

### What is a hash?
- **Simple idea:** a hash is a **fingerprint of data**. A whole book or a one-word message both give a short fingerprint of the same length. If even one letter of the book changes, the fingerprint changes completely.
- A **hash function** takes input of **any size** and gives a **fixed-size** output called the **hash value / message digest / checksum**.
- It is **one-way (irreversible)**: you cannot get the input back from the hash.
- **No key** is needed (unlike encryption).
- GfG: hashing is used for **integrity verification** without revealing the original content.

![A cryptographic hash function table: the input Fox and four nearly identical sentences each produce a completely different fixed-length digest, even when only one or two letters differ between inputs](../images/hash-function-gfg.webp)

*Everything about hashing is visible here. **Any input length gives the same fixed-length digest** — the one-word "Fox" and the full sentence both produce the same size output. Now compare the last four rows: they differ by **one or two letters** ("over" vs "ouer", "over" vs "oevr"), yet their digests share **nothing at all**. That is the **avalanche effect**, and it is why a hash detects even a one-bit change. A cryptographic hash must be **one-way** (you cannot work backwards from the digest to the message) and **collision-resistant** (two different messages must not share a digest). Sizes to memorise: **MD5 = 128 bits, SHA-1 = 160 bits, SHA-256 = 256 bits** — and **MD5 and SHA-1 are both broken by collision attacks, so only SHA-2/SHA-3 are acceptable now**. The key contrast: **encryption is two-way and needs a key; hashing is one-way and needs none** — which is exactly why passwords are **hashed (with a salt), never encrypted**. (Diagram: GeeksforGeeks, "The CIA Triad in Cryptography".)*
The flow shows that the same input always gives the same digest, so any change is easy to spot.

### How hashing is used to check integrity (step by step)
1. Sender computes **H1 = hash(message)**.
2. Sender sends message + H1 (H1 is often signed or sent safely).
3. Receiver computes **H2 = hash(received message)**.
4. If **H1 = H2** → message is intact; if not → it was tampered with (GfG: the receiver discards it).

### Properties of a good cryptographic hash
| Property | Meaning |
|---|---|
| Deterministic | Same input → same output every time |
| Fast | Quick to compute |
| Fixed output size | 128, 160, 256, 512 bits… regardless of input |
| Pre-image resistance | Given h, cannot find m with hash(m) = h (one-way) |
| Second pre-image resistance | Given m1, hard to find m2 ≠ m1 with same hash |
| Collision resistance | Hard to find **any** two inputs with the same hash |
| Avalanche effect | Tiny input change → very different hash |

### Avalanche effect
- **Definition:** a small change in the input (or key) — even **one bit** — must change **about 50% of the output bits**. This is called the **Strict Avalanche Criterion**.
- It is **desirable**. Without it, similar inputs would give similar outputs, and an attacker could use statistics to guess the input or find collisions.
- GfG: "even a small change in the input (like altering a single word or character) will completely change the resulting hash", which makes tampering easy to detect.
- Example (GfG): SHA-256 of "Hello World" and "Hello Wxrld" look completely unrelated.
- It also applies to block ciphers like DES and AES (changing 1 plaintext or key bit flips about half the ciphertext bits).

### SHA (Secure Hash Algorithm)
- GfG: SHA is a family of hash functions **developed by the NSA** and **standardised by NIST**, used for authentication, message integrity, digital signatures and key derivation.
- Working (GfG): input message → **preprocessing** (convert to binary, padding) → **hashing** (rounds of mathematical operations) → **fixed-size output**.
- Inside (not from GfG): the message is padded to a multiple of the block size, split into blocks, and each block passes through a **compression function** with many rounds (Merkle–Damgård design).

#### SHA-256 vs SHA-512
| Point | SHA-256 | SHA-512 |
|---|---|---|
| Family | SHA-2 | SHA-2 |
| Output | **256 bits** (32 bytes, 64 hex chars) | **512 bits** (64 bytes, 128 hex chars) |
| Word size | 32-bit words | 64-bit words |
| Block size | 512 bits (not from GfG) | 1024 bits (not from GfG) |
| Rounds | 64 (not from GfG) | 80 (not from GfG) |
| Speed | Faster on 32-bit CPUs | Faster on 64-bit CPUs |
| Security | Strong, no practical collision | Even larger margin |
| Common use | TLS certificates, Bitcoin, file checksums | High-security apps, password hashing schemes |

- GfG summary: SHA-512 gives stronger security through larger output and word size; SHA-256 balances security and speed.

### Hash algorithms overview
| Algorithm | Output | Note |
|---|---|---|
| MD5 | **128 bits** (32 hex) | Fast, **collision-broken**, insecure |
| SHA-1 | 160 bits (40 hex) | Deprecated, collisions found |
| SHA-224 / SHA-256 | 224 / 256 bits | SHA-2, widely used, blockchain |
| SHA-384 / SHA-512 | 384 / 512 bits | SHA-2 family |
| SHA-3 (Keccak) | 224–512 (variable) | Newest NIST standard, sponge design |
| BLAKE2 / BLAKE3 | — | Very fast, parallel |
- **MD5 vs SHA-1:** MD5 (1992, Rivest) — 128 bit — collision cost 2⁶⁴ — faster. SHA-1 (1995, NSA) — 160 bit — collision cost 2⁸⁰ — slower but a bit stronger. **Both are deprecated**; use SHA-256 or newer.
- **"How many bits is MD5?" → 128 bits.** MD5 is a **hash**, **not** an encryption algorithm (the question's "MD5 encryption" wording is a trap).

### Code: hashing in Python (not from GfG)
```python
import hashlib
print(hashlib.md5(b"abc").hexdigest())      # 128-bit -> 32 hex chars
print(hashlib.sha256(b"abc").hexdigest())   # 256-bit -> 64 hex chars
print(hashlib.sha256(b"abd").hexdigest())   # one letter changed
```
- Line 1: imports the standard hash library.
- Line 2 output: `900150983cd24fb0d6963f7d28e17f72`.
- Line 3 output: `ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`.
- Line 4 output: a completely different 64-hex string → **avalanche effect** in action.

### Hashing vs encryption vs encoding (GfG)
| Feature | Hashing | Encryption | Encoding |
|---|---|---|---|
| Reversibility | **One-way only** | Reversible **with key** | Reversible **without key** |
| Purpose | **Integrity** verification | **Confidentiality** | Data format compatibility |
| Key | No | Yes (encrypt and decrypt) | No |
| Output size | **Fixed** length | Same or larger than input | Often larger |
| Security | Verification only | Full protection | **None** (not a security mechanism) |
| Examples | MD5, SHA-256 | AES, RSA, Blowfish | Base64, URL encoding, ASCII |
| Use cases | Password storage, tamper detection, fast lookup | Secure communication, sensitive data storage | Web transmission, cross-platform data |

#### Operational difference (how each one actually runs)
- **Hashing:** `digest = H(data)` → store/send digest → later recompute and **compare**. Nothing is ever "decrypted".
- **Encryption:** `C = E(key, P)` → send C → receiver runs `P = D(key, C)` to **get the original back**.
- So: if you need the data again → **encrypt**. If you only need to check it (password login, file integrity) → **hash**.

#### Example: storing passwords
- Bad: store the password encrypted → anyone with the key gets all passwords.
- Good: store **hash(password + salt)**. At login, hash the typed password with the same salt and compare. A **salt** (random value per user) stops rainbow-table attacks; slow hashes like **bcrypt / Argon2 / PBKDF2** stop brute force (not from GfG).

### SHA vs AES (GfG)
| Aspect | SHA | AES |
|---|---|---|
| Type | Hash function | Symmetric encryption |
| Purpose | Authentication, integrity | Confidentiality, privacy |
| Operation | One-way | Two-way with shared key |

### Uses of hashing
- **Password storage** (store hash, not password).
- **File/download integrity** (compare published SHA-256 checksum).
- **Digital signatures** (sign the hash, not the whole file).
- **MAC / HMAC** (hash + secret key → message authentication).
- **Blockchain** (each block stores the previous block's hash).
- Hash tables / fast data lookup (non-cryptographic hashes).
- GfG real-life case: company ABC sends contracts with SHA-256 digests; the MNC recomputes the hash and accepts only if it matches.
- **Encryption + hashing + digital signature** together: encryption hides content, hashing detects change, signature proves who sent it (not from GfG for this sentence).

### Advantages and disadvantages of SHA (GfG)
- **Advantages:** supports non-repudiation (with signatures), collision resistance.
- **Disadvantages:** fixed-length output; secret keys used with it (HMAC) must still be managed carefully.

### Social engineering (asked with hashing)
- **Social engineering** = tricking **people** (not machines) into giving secrets or access — e.g., phishing e-mail, fake IT-support phone call (vishing), baiting with a USB drive, tailgating into a server room, pretexting. Defence: awareness training, verify requests by a second channel, MFA (see Phishing topic) (not from GfG in this topic).

### Common exam traps & quick MCQ facts
- **MD5 = 128-bit**, SHA-1 = 160-bit, SHA-256 = 256-bit, SHA-512 = 512-bit.
- MD5 and SHA are **hash functions, not encryption algorithms** → "Which is not a data encryption algorithm?" → **MD5 / SHA** (if DES, AES, RSA are the other options).
- Hashing is **one-way and keyless**; encryption is **two-way and keyed**; encoding (Base64) gives **no security**.
- Avalanche effect is **desirable**; ideal ≈ **50%** output bits change.
- SHA was designed by **NSA**, standardised by **NIST**; MD5 by **Ron Rivest**.
- MD5 and SHA-1 are **broken for collisions**; use SHA-256/SHA-3.
- SHA-256 output = **64 hex characters**; MD5 = 32 hex.
- Hash → **integrity**; encryption → **confidentiality**.
- Salt defeats **rainbow tables**.
- HMAC = hash + secret key → integrity **and** authentication.

### How to answer the previous questions
- **Which is not a data encryption algorithm?** → pick the **hash** (MD5/SHA) or encoding (Base64) option; DES, AES, RSA, Blowfish are encryption.
- **Operational difference between hashing and encryption** → definitions, the "operational difference" paragraph, the GfG comparison table, password-storage example.
- **What is social engineering? What is hashing? Different from encryption?** → social-engineering paragraph + hash definition + comparison table.
- **How many bits MD5?** → **128 bits** (and note MD5 is a hash, not encryption).
- **SHA-256 and SHA-512, avalanche effect, desirable?** → SHA section + SHA-256 vs SHA-512 table; avalanche definition with example; answer "**desirable**, because it hides input patterns and makes tampering obvious".

*Source (GfG): Difference between hashing, encryption and encoding, Cryptographic hash functions, Avalanche effect, MD5 vs SHA-1, How does a secure hash algorithm work, SHA-256 and SHA-3 — https://www.geeksforgeeks.org/computer-networks/difference-between-hashing-and-encryption/ , https://www.geeksforgeeks.org/dsa/cryptography-hash-functions/ , https://www.geeksforgeeks.org/computer-networks/avalanche-effect-in-cryptography/ , https://www.geeksforgeeks.org/computer-networks/difference-between-md5-and-sha1/ , https://www.geeksforgeeks.org/computer-networks/how-does-a-secure-hash-algorithm-work-in-cryptography/ , https://www.geeksforgeeks.org/computer-networks/sha-256-and-sha-3/. Block sizes, round counts, Python code outputs, salt/bcrypt note and the social-engineering paragraph are (not from GfG).*

**Previous MCQ questions:**
- **Which of the followings is not a data encryption algorithm?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*

**Previous Written questions:**
- **Explain the operational difference between Hashing and Encryption. [SO IT 25-07-2026]** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 701 (ET: BUET)], [BKSP Assistant Programmer 03.12.2022 compact it 730 (ET: N/A)]*
- **What is social engineering? What is hashing? How is it different from encryption?** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*
- **How many bits MD5 encryption?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **6.2 Explain the operational difference between Hashing and Encryption.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **What is SHA-256 and SHA-512 in network security, what is avalanche effect, is it desirable or undesirable.** *[RPGCL Assistant Manager (ICT) 2022 compact it 655 (ET: BUET)]*

---

## Cryptography Basics (Encryption, Symmetric/Asymmetric, Ciphers, DES/AES)

### What is cryptography?
- **Simple idea:** cryptography is the science of **locking a message** so that only the right person can unlock and read it.
- **Technical definition (GfG):** cryptography is a mathematical science that turns readable data (**plaintext**) into unreadable data (**ciphertext**) using an **algorithm** and a **key**, to stop unauthorized access.
- **Real-life analogy:** you put a letter in a box and lock it. The lock design = algorithm, the key = key. Anyone can see the box (ciphertext), but only the key holder can open it.
- It gives **confidentiality, integrity, authentication and non-repudiation**.

| Term | Meaning | Example |
|---|---|---|
| **Plaintext** | Original readable message | `HELLO` |
| **Ciphertext** | Scrambled, unreadable message | `KHOOR` |
| **Key** | Secret value that controls the algorithm | shift = 3 |
| **Cipher / algorithm** | The rule used to encrypt/decrypt | Caesar, AES, RSA |
| **Encryption** | Plaintext → ciphertext | `E(K, P) = C` |
| **Decryption** | Ciphertext → plaintext | `D(K, C) = P` |
| **Cryptanalysis** | Breaking ciphers without the key (not from GfG) | brute force |

![Symmetric encryption: Bob's message Hello Alice is encrypted into the ciphertext 6EB6957008E03CE4 and decrypted back to Hello Alice by Alice, with one secret key feeding both the encrypt and the decrypt box](../images/confidentiality-gfg.webp)

***Symmetric encryption**, and the single arrow that defines it: **the same secret key feeds both the encrypt box and the decrypt box**. Bob's plaintext "Hello Alice!" becomes the ciphertext `6EB6957008E03CE4`, and only someone holding that key can turn it back. Everything else follows from this picture. It is **fast**, so it is what actually encrypts bulk data (AES in TLS, in disk encryption, in VPNs). But the key has to **reach Alice somehow without being intercepted** — the **key-distribution problem** — and because every pair of people needs their own key, **n users need n(n-1)/2 keys**, which does not scale. Asymmetric cryptography exists to solve exactly those two problems, which is why real systems use **asymmetric to exchange the key and symmetric to carry the data**. (Diagram: GeeksforGeeks, "The CIA Triad in Cryptography".)*
The diagram shows the two-way process; the key controls both steps.

#### Plaintext vs ciphertext (NTRCA favourite)
| Point | Plaintext | Ciphertext |
|---|---|---|
| Readable? | Yes, by anyone | No, looks random |
| Stage | Input of encryption / output of decryption | Output of encryption / input of decryption |
| Safe to send on open network? | No | Yes (if algorithm and key are strong) |
| Example | `ATTACK AT DAWN` | `DWWDFN DW GDZQ` (Caesar, shift 3) |

### Features of cryptography (GfG)
| Feature | Meaning |
|---|---|
| Confidentiality | Only the intended receiver can read the data |
| Integrity | Data cannot be changed without being detected |
| Authentication | Sender and receiver identities are confirmed |
| Non-repudiation | Sender cannot later deny sending the message |
| Adaptability | Evolves against new threats |
| Interoperability | Works across different systems |

### How cryptography works (7 steps, GfG)
1. Write the **plaintext** (e.g. "Hello").
2. Choose an **algorithm** (AES, RSA, SHA-256).
3. Apply a **key**.
4. **Encrypt** → ciphertext (GfG example: "Hello" → "jknnq").
5. **Send or store** the ciphertext safely.
6. Receiver **decrypts** with the correct key → "Hello".
7. Use a **hash** to check that nothing changed (integrity).

### Role of encryption in security
- **Data in transit:** HTTPS/TLS, VPN, Wi-Fi (WPA2 uses AES) — a sniffer sees only ciphertext.
- **Data at rest:** disk/file/database encryption — a stolen laptop or DB dump is useless without the key.
- **Authentication & signatures:** private-key operations prove identity (digital signature).
- **Compliance & trust:** banks must encrypt card and customer data.
- Encryption **does not** stop DoS (availability) — it protects confidentiality.

### Three families (types of cryptography)
| Family | Keys | Examples | Main job |
|---|---|---|---|
| **Symmetric (secret-key)** | One shared key | DES, 3DES, AES, Blowfish, RC4 | Fast bulk encryption |
| **Asymmetric (public-key)** | Public + private key pair | RSA, ECC, Diffie-Hellman, ElGamal, DSA | Key exchange, signatures |
| **Hash function** | No key | MD5 (128-bit), SHA-1 (160-bit), SHA-256 (256-bit) | Integrity, password storage |

#### 1. Symmetric key cryptography
- Same key encrypts and decrypts: `P = D(K, E(K, P))`.
- **Fast and simple**, good for large files, disks, VPN tunnels.
- **Problem:** the key must be shared secretly first (key distribution problem). For n users, each pair needs a key → **n(n−1)/2 keys** (not from GfG). Example: 10 users → 10 × 9 / 2 = 45 keys.
- "Write two symmetric algorithms" → **AES and DES** (also 3DES, Blowfish, RC4).

#### 2. Asymmetric key cryptography
- Two keys: **public key** (shared with everyone) and **private key** (kept secret): `P = D(Kd, E(Ke, P))`.
- Encrypt with receiver's **public** key → only receiver's **private** key decrypts → confidentiality.
- Sign with sender's **private** key → anyone verifies with sender's **public** key → authentication + non-repudiation.
- n users need only **2n keys** (one pair each; not from GfG). Example: 10 users → 20 keys.

**RSA worked example (GfG):**
| Step | Calculation | Result |
|---|---|---|
| Choose primes | p = 3, q = 11 | — |
| n | 3 × 11 | 33 |
| φ(n) | (3−1)(11−1) | 20 |
| Choose e | 1 < e < 20, gcd(e, 20) = 1 | 7 |
| Find d | (d × 7) mod 20 = 1 | 3 |
| Public / private key | (7, 33) / (3, 33) | — |
| Encrypt M = 4 | C = 4^7 mod 33 = 16384 mod 33 | **16** |
| Decrypt | M = 16^3 mod 33 = 4096 mod 33 | **4** |

- Note: the GfG page prints C = 31 here, which is an arithmetic slip (4^7 = 16384 = 33 × 496 + 16). C = 31 is the answer when e = 3 (4³ = 64 mod 33 = 31), as in the Public-Key Cryptography topic.

- **ECC** gives the same strength as RSA with much **smaller keys**; curve `y² = x³ + ax + b mod p`; used in phones, IoT, TLS, Bitcoin.

#### 3. Hash functions
- Turn input of any length into a **fixed-length digest**; one-way, no key.
- MD5 = **128-bit** (32 hex chars), SHA-1 = **160-bit** (NSA, NIST 1995), SHA-256 = **256-bit** (SHA-2 family). MD6 by Ron Rivest (2008).
- Example (GfG): SHA-256("geeksforgeeks") = `f8d59362da74ffe8...fced78`.

### Symmetric vs asymmetric
| Feature | Symmetric | Asymmetric |
|---|---|---|
| Keys | 1 shared | 2 (public/private) |
| Speed | Very fast | Slow |
| Data size | Large | Small |
| Key length | 128 / 256 bits | 2048 bits or more |
| Security features | Confidentiality | Confidentiality + authenticity + non-repudiation |
| Key sharing | Must share secret safely | Public key can be open |
| Keys for n users | n(n−1)/2 | 2n |
| Use | Files, VPN, database | TLS, signatures, secure email |
| Examples | DES, 3DES, AES, RC4, Blowfish | RSA, ECC, DH, ElGamal, DSA |
- Formula (GfG): symmetric `P = D(K, E(K, P))`; asymmetric `P = D(Kd, E(Ke, P))`.
- **Hybrid approach:** asymmetric encryption exchanges a **symmetric session key**, then symmetric encryption protects the data (HTTPS/TLS).

**Example to write in an answer:** Alice wants to send "PAY 500" to Bob.
- Symmetric: Alice and Bob already share key K. Alice sends `AES(K, "PAY 500")`. Bob decrypts with the same K.
- Asymmetric: Alice gets Bob's public key, sends `RSA(Bob_public, "PAY 500")`. Only Bob's private key opens it.

### Types of ciphers
| Basis | Types | Example |
|---|---|---|
| How letters change | **Substitution** (replace) | Caesar, Vigenère, Atbash, ROT13 |
| | **Transposition** (reorder) | Rail Fence, columnar |
| How much data at a time | **Block cipher** (fixed blocks) | DES (64-bit), AES (128-bit) |
| | **Stream cipher** (bit/byte at a time, not from GfG) | RC4 |
| Number of alphabets | **Monoalphabetic** | Caesar |
| | **Polyalphabetic** | Vigenère |
| Keys | Symmetric / asymmetric | AES / RSA |

#### Classical ciphers (GfG table)
| Cipher | Idea |
|---|---|
| Caesar | Shift every letter by a fixed number |
| Vigenère | Keyword decides the shift for each letter |
| Atbash | Reverse alphabet (A↔Z, B↔Y) |
| ROT13 | Caesar with shift 13 (applying it twice gives back the text) |
| Rail Fence | Write in zig-zag rows, read row by row (transposition) |

#### Caesar / shift cipher
- Key K is an integer **0 to 25**. Letters A=0 … Z=25.
- **Encrypt:** `E(x) = (x + K) mod 26`. **Decrypt:** `D(x) = (x − K) mod 26` (add 26 if negative).
- **Worked example 1:** HELLO, K = 3 → H(7)+3=10=K, E(4)+3=7=H, L(11)+3=14=O, L→O, O(14)+3=17=R → **KHOOR**.
- **Worked example 2 (decrypt with wrap-around):** ciphertext `C`, K = 5 → (2 − 5) = −3 → −3 + 26 = 23 = **X**.
- Weak: only 26 possible keys → brute force in seconds; letter frequency also reveals it.

```c
/* Caesar shift cipher in C (uppercase only) */
#include <stdio.h>
int main(void) {
    char s[] = "HELLO";
    int k = 3, i;
    for (i = 0; s[i]; i++)
        s[i] = (s[i] - 'A' + k) % 26 + 'A';      /* encrypt */
    printf("%s\n", s);                            /* KHOOR */
    for (i = 0; s[i]; i++)
        s[i] = (s[i] - 'A' - k + 26) % 26 + 'A'; /* decrypt */
    printf("%s\n", s);                            /* HELLO */
    return 0;
}
```
- Line by line: `s[i] - 'A'` makes a number 0–25; `+ k` shifts; `% 26` wraps Z back to A; `+ 'A'` turns it into a letter again. The `+ 26` in decrypt avoids negative numbers. Output: `KHOOR` then `HELLO`. (Code is not from GfG.)

#### Vigenère cipher (polyalphabetic)
- Repeat the keyword under the plaintext. `Ei = (Pi + Ki) mod 26`, `Di = (Ei − Ki + 26) mod 26`.
- GfG example: GEEKSFORGEEKS with key AYUSH → **GCYCZFMLYLEIM**.
- **Worked example (exam question): plaintext `mypassword`, key `stream`**

| Plain | m | y | p | a | s | s | w | o | r | d |
|---|---|---|---|---|---|---|---|---|---|---|
| P value | 12 | 24 | 15 | 0 | 18 | 18 | 22 | 14 | 17 | 3 |
| Key | s | t | r | e | a | m | s | t | r | e |
| K value | 18 | 19 | 17 | 4 | 0 | 12 | 18 | 19 | 17 | 4 |
| (P+K) mod 26 | 4 | 17 | 6 | 4 | 18 | 4 | 14 | 7 | 8 | 7 |
| Cipher | e | r | g | e | s | e | o | h | i | h |

- Answer: **ERGESEOHIH** (calculated with the GfG formula).

### DES (Data Encryption Standard) — high-level method
- Symmetric **block cipher**, **64-bit block**, **64-bit key of which 56 bits are used** (every 8th bit = parity), **16 rounds**, each round uses a **48-bit subkey**, **Feistel structure**.

![DES structure: 64-bit plaintext goes through an Initial Permutation, then 16 rounds each fed a 48-bit subkey K1 to K16, then a 32-bit swap and the Inverse Initial Permutation to give the 64-bit ciphertext, while the 64-bit key passes through Permuted Choice 1, left circular shifts and Permuted Choice 2 to produce each subkey](../images/des-overview-gfg.webp)

![One DES round in detail: the right half goes through an Expansion Permutation from 32 to 48 bits, is XORed with the 48-bit round key, passes through 8 S-boxes back down to 32 bits and a P-box transposition, and is then XORed with the left half; the key halves are left-shifted and passed through a Contraction Permutation to make the round key](../images/des-rounds-gfg.webp)

***Top picture — the whole of DES.** A **64-bit plaintext block** enters, gets an **Initial Permutation**, passes through **16 rounds** each using its own **48-bit subkey K1…K16**, then a **32-bit swap** and the **Inverse Initial Permutation** produce the 64-bit ciphertext. Down the right-hand side is the **key schedule**: the 64-bit key loses its 8 parity bits at **PC-1 (so the real key is only 56 bits)**, and a **left circular shift plus PC-2** squeezes out a different 48-bit subkey for every round. **Bottom picture — one round.** The right half is **expanded 32 → 48 bits**, **XORed with the round key**, pushed through the **8 S-boxes** (back to 32 bits — the S-boxes are the only non-linear part and so the real source of DES's strength), **permuted by the P-box**, and finally **XORed with the left half**; the halves then swap. That shape is a **Feistel network**, and its beauty is that **decryption is the identical circuit with the subkeys applied in reverse order**. DES is now **broken by brute force** because 56 bits is only 2⁵⁶ keys — hence 3DES (112/168-bit effective) and then **AES** (128-bit blocks, 128/192/256-bit keys, 10/12/14 rounds, not a Feistel network). (Diagrams: GeeksforGeeks, "Data Encryption Standard (DES)".)*

**Steps (GfG):**
1. **Initial Permutation (IP)** rearranges the 64 bits (first output bit = input bit 58).
2. Split into **left (32)** and **right (32)** halves.
3. **Key schedule:** PC-1 drops the 8 parity bits → 56 bits → two 28-bit halves; each round left-shift by 1 (rounds 1, 2, 9, 16) or by 2 (others); **PC-2** picks 48 bits = round key.
4. **Each round (function F):** expansion E-box 32 → 48 bits → **XOR** with the 48-bit key → **8 S-boxes** (6 bits in, 4 bits out, 48 → 32) → **P-box** permutation.
5. Round equations: `Li = Ri−1`, `Ri = Li−1 XOR F(Ri−1, Ki)`.
6. After 16 rounds swap halves and apply **inverse IP** → ciphertext.
7. **Decryption** = same steps, subkeys in **reverse order (K16 → K1)**.
- S-box lookup: for 6 bits `101010`, outer bits `10` = row 2, inner bits `0101` = column 5.
- GfG test vector: plaintext `123456ABCD132536`, key `AABB09182736CCDD` → ciphertext `C0B7A8D05F3A829C`.
- Weakness: 56-bit key is brute-forceable, small 64-bit block; replaced by AES. **3DES** = DES applied three times (encrypt-decrypt-encrypt) for a longer effective key.
- DES uses **confusion** (substitution, S-box) and **diffusion** (permutation, P-box).

### AES (Advanced Encryption Standard)
- NIST standard (2001), Rijndael by Rijmen & Daemen. **128-bit block** (4×4 byte "state" grid).
- Key 128 / 192 / 256 bits → **10 / 12 / 14 rounds**.
- Each round: **SubBytes** (S-box) → **ShiftRows** (rows shifted 0, 1, 2, 3) → **MixColumns** (skipped in the last round) → **AddRoundKey** (XOR).
- Decryption uses the inverse steps in reverse order. Used in Wi-Fi, VPN, disk/file encryption, databases, password protection.

### DES vs AES
| Aspect | DES | AES |
|---|---|---|
| Year | 1977 | 2001 |
| Designer | IBM | Rijmen & Daemen |
| Key | 56 bits | 128 / 192 / 256 bits |
| Block | 64 bits | 128 bits |
| Rounds | 16 | 10 / 12 / 14 |
| Structure | Feistel network | Substitution-permutation |
| Security | Weak, deprecated | Strong, world standard |
- DES round work: expansion, XOR with round key, substitution, permutation. **3DES** repeats DES for extra safety.
- AES round work: byte substitution, shift rows, mix columns, add round key.

### Encryption vs hashing vs digital signature
| Point | Encryption | Hashing | Digital signature |
|---|---|---|---|
| Goal | Confidentiality | Integrity | Authentication + integrity + non-repudiation |
| Reversible? | Yes (with key) | No (one-way) | Verified, not "decrypted to read" |
| Key | Secret key or public/private | None | Signer's **private** key; verify with **public** key |
| Output size | About the same as input | Fixed (e.g. 256 bits) | Fixed-size signature |
| Examples | AES, RSA | MD5, SHA-256 | RSA signature, DSA, ECDSA |
| Cyber use | HTTPS, VPN, disk | Password storage, file checksum | Software signing, e-documents, certificates |
- Digital signature = **hash the message, then encrypt the hash with the sender's private key**.

### Encoding vs encryption
- **Encoding** (Base64, ASCII) changes format only. It is **not security** and needs no key. That is why the MCQ "transformation of a message into an encoded form" is **encoding**, while security uses encryption.

### Steganography
- Hides a secret message **inside an ordinary, non-secret file** (image, audio, video, text) so nobody knows a secret exists; extracted at the destination (GfG).
- Types (GfG): **image (LSB)**, text, audio, video, metadata (EXIF). Tools: Steghide, zsteg, ExifTool, binwalk.
- Cryptography hides the **meaning**; steganography hides the **existence** of the message. They are often used together.

### Factors for cryptographic strength
- **Key length** (longer key → more brute-force work; 2^56 for DES vs 2^128 for AES-128).
- **Algorithm strength** — public, well-studied, no known shortcut attack.
- **Key secrecy and key management** — safe generation, storage, distribution, rotation.
- **Randomness** of keys and IVs.
- **Confusion and diffusion** (enough rounds).
- **Block size** (64-bit blocks are weaker on large data — GfG DES disadvantages).
- Correct **implementation** (no side channels, no hard-coded keys).
(This list is mostly not from GfG; the key length, rounds and block-size facts are from the GfG DES/AES pages.)

### Designing a secure transmission (multi-path) protocol
1. Do a **key exchange** first (Diffie-Hellman / receiver's public key) to agree on a session key.
2. **Encrypt** the whole message with AES using that session key.
3. **Split** the ciphertext into packets (or use secret sharing so k of n parts are needed).
4. Add a **sequence number** and an **HMAC / hash** to every packet.
5. Send packets over **different routes** (multipath routing, different VPN tunnels).
6. Receiver checks each HMAC, reorders by sequence number, joins, decrypts.
7. An attacker on one path gets only part of the ciphertext → cannot decrypt. (Design is not from GfG.)

### Uses
- Password storage, HTTPS, digital currency, e-signatures, bank login, end-to-end chat encryption (WhatsApp, Signal).

### Common exam traps & quick MCQ facts
- DES: 64-bit block, **56-bit** effective key, **16** rounds, 48-bit subkeys, 8 S-boxes, Feistel.
- AES: 128-bit block, 128/192/256 key, **10/12/14** rounds; no MixColumns in the last round.
- MD5 = 128 bits, SHA-1 = 160 bits, SHA-256 = 256 bits; a hash uses **no key**.
- RSA, Diffie-Hellman, ECC, DSA = asymmetric; AES, DES, 3DES, RC4, Blowfish = symmetric; MD5/SHA = hash.
- Diffie-Hellman is for **key exchange**, not for encrypting data directly.
- Caesar key range 0–25; ROT13 is Caesar with 13.
- Vigenère = **polyalphabetic** substitution; Caesar = **monoalphabetic**.
- Transposition changes **position**, substitution changes **letters**.
- Encoding (Base64) is not encryption.
- Hiding data inside an image = **steganography**.
- Symmetric needs n(n−1)/2 keys; asymmetric needs 2n keys.
- A "false about cryptography" option usually says something like "asymmetric is faster" or "hashing is reversible".
- Encryption alone does not give **availability**.

### How to answer the previous questions
- **Hiding data in an ordinary file** → steganography.
- **Which one is an encryption function** → pick the reversible keyed function (AES/RSA, `E(K,P)`); MD5/SHA are hash functions, not encryption.
- **False statement about cryptography** → check each option against the features table and the symmetric/asymmetric table.
- **Vigenère `mypassword` + `stream`** → worked table: **ERGESEOHIH**.
- **Transformation into encoded form** → encoding.
- **Encryption and decryption with example / what is encryption, types, role** → definition, terms table, flow diagram, symmetric + asymmetric + hash types, Caesar example, "Role of encryption" bullets.
- **Encryption vs hashing vs digital signature** → the three-column table + uses.
- **Symmetric vs asymmetric with example** → comparison table + Alice/Bob example; examples AES/DES vs RSA/ECC.
- **Types of ciphers + factors for strength** → "Types of ciphers" table + strength list.
- **Draw public-key encryption using a hash function** → sender computes H(M), appends it, encrypts M‖H(M) with the receiver's public key; receiver decrypts with the private key and recomputes the hash to compare.
- **E-commerce transaction diagram** → customer browser → HTTPS/TLS → merchant server → payment gateway → card network/bank → approval back; TLS hybrid encryption protects each hop (not from GfG).
- **High-level method of DES** → the DES diagram + 7 steps.
- **Identify the type: MD5, AES, RSA, Diffie-Hellman** → hash; symmetric block cipher; asymmetric encryption/signature; asymmetric key-exchange.
- **Plaintext vs ciphertext** → the comparison table.
- **Two symmetric algorithms** → AES, DES.
- **Caesar/shift cipher encrypt & decrypt** → formulas + KHOOR example + wrap-around example + C code.
- **Cox's Bazar → Kuakata scenario:**
  - (a)/(e) **No digital signature**: only the receiver's public key Ku is used and the hash is not signed. To add one: compute H(M), encrypt H(M) with Cox's Bazar private key Kc⁻¹ (= signature), send `E_Ku(M ‖ Sig)`; Kuakata decrypts with Ku⁻¹, verifies Sig with Kc and compares hashes.
  - (b) Attack = **interception + blocking** → an active man-in-the-middle causing **interruption / denial of service** (attack on **availability**).
  - (c) Origin cannot be proved (anyone can encrypt with the public Ku); use signatures, certificates or mutual TLS. Trace the attacker with IDS logs and route/packet tracing.
  - (d)/(g) Manage: acknowledgements + timeouts + retransmission, multiple/redundant paths, VPN/IPsec tunnel, IDS/IPS, digital signatures + timestamps/nonces against replay.
  - (f) Provided: **confidentiality** (plus integrity against accidental change). Not provided: authentication, non-repudiation, availability (message blocked).
  - (h) Diagram: `M → H(M) → M‖H‖routing → encrypt with Ku → [attacker blocks] → Kuakata → decrypt with Ku⁻¹ → verify hash`.
- **Secure multi-path transmission protocol** → the 7-step design above.

*Source (GfG): Cryptography and its types, Symmetric vs asymmetric encryption, What is cipher, Caesar cipher, Vigenère cipher, AES vs DES, Hashing vs encryption, DES, AES — https://www.geeksforgeeks.org/computer-networks/cryptography-and-its-types/ , https://www.geeksforgeeks.org/computer-networks/difference-between-symmetric-and-asymmetric-key-encryption/ , https://www.geeksforgeeks.org/computer-networks/what-is-cipher/ , https://www.geeksforgeeks.org/caesar-cipher-in-cryptography/ , https://www.geeksforgeeks.org/dsa/vigenere-cipher/ , https://www.geeksforgeeks.org/computer-networks/difference-between-aes-and-des-ciphers/ , https://www.geeksforgeeks.org/computer-networks/difference-between-hashing-and-encryption/ , https://www.geeksforgeeks.org/computer-networks/data-encryption-standard-des-set-1/ , https://www.geeksforgeeks.org/computer-networks/advanced-encryption-standard-aes/. The C code, key-count formulas, strength-factor list, multipath design, e-commerce flow and scenario analysis are (not from GfG).*

**Previous MCQ questions:**
- **________ is the technique of hiding secret data within an ordinary, non-secret, file or message in order to avoid detection; the secret data is then extracted at its destination.** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*
- **Which one is an encryption function?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 57 (ET: N/A)]*
- **Which one of the following is false with respect to cryptography?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 108 (ET: N/A)]*
- **In a Vigenere cipher, plaintext is *mypassword* and key is *stream*. What is the cipher text?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)]*
- **The transformation of a message into an encoded from is known as ________** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*

**Previous Written questions:**
- **Explain the concepts of encryption and decryption with an example.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **What is Encryption? What are the types? Explain the role of Encryption in security.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **Write the differences among encryption, hashing, and digital signatures. Mention their uses in cybersecurity.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **Distinguish between Symmetric Encryption and Asymmetric Encryption. Give some examples of encryption algorithm. What are the different types of ciphers in cryptography? What are the factors to be considered for cryptographic strength?** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 533 (ET: MIST)]*
- **What is Symmetric and Asymmetric Encryption? Explain with example.** *[NPCBL Executive Trainee (Software) 26.05.2023 compact it 499 (ET: IBA)]*
- **What is symmetric and Asymmetric key explain with example?** *[Mongla Port Authority Assistant Programmer 2023 compact it 573 (ET: N/A)]*
- **What is Cryptography? Difference between Symmetric and Asymmetric encryption with example. Draw and design public key encryption using Hash function. Draw a diagram for e-commerce online transactions.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 512 (ET: MIST)]*
- **The high level method of DES...** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 450 (ET: BUET)]*
- **Difference between symmetric and asymetric key encryption.** *[BEPZA Programmer 03.11.2023 compact it 562 (ET: N/A)]*
- **Identify the type of algorithm? (i) MD5 (ii) AES (iii) RSA (iv) Diffie-Hellman** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 461 (ET: BUET)]*
- **(খ) Plaintext ও Cipher text এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 614 (ET: N/A)]*
- **(ii) Symmetric Key Encryption and Asymmetric Key Encryption ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 790 (ET: N/A)]*
- **(a) What is meant by Encryption and Decryption?** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 796 (ET: N/A)]*
- **Write two symmetric key algorithm name.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 859 (ET: N/A)]*
- **The Caesar Cipher is a type of shift cipher. Shift Ciphers work by using the modulo operator to encrypt and decrypt messages. The Shift Cipher has a key K, which is an integer from 0 to 25. How to Encrypt, How to decrypt.** *[Janata Bank Ltd SO ( Assistant Network Engineer) 2020 compact it 1009-1010 (ET: N/A)]*
- **(গ) Plain Text and Cipher Text-এর মধ্যে মূল পার্থক্য কী? লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1069 (ET: N/A)]*
- **(ক) Data encryption বলতে কী বোঝায়? বহুল ব্যবহৃত কয়েকটি encryption পদ্ধতির নাম লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1095 (ET: N/A)]*
- **Cryptography and Network Security Scenario: [BSCCPL AME 21-08-2026 (BUET)] Cox's Bazar wants to send confidential information to Kuakata through an insecure network. Cox's Bazar first generates a hash value using a Hash Function (H). The message, hash value, and routing data are combined and encrypted using Kuakata's Public Key (Ku). The encrypted ciphertext is transmitted through the network. During transmission, an attacker positioned between Cox's Bazar and Kuakata intercepts the encrypted data. The attacker captures the ciphertext and deliberately blocks it so that Kuakata never receives the message. However, the attacker is unable to read or decrypt the original message because Kuakata's Private Key (\text{Ku}^{-1}) is not available to the attacker. Kuakata is expected to decrypt the received ciphertext using its Private Key (\text{Ku}^{-1}) and verify the integrity of the message using the hash value whenever the message is successfully delivered. Questions: (a) Is there any digital signature? (b) Identify attack. (c) How to identify origin of the? (d) How to manage the attack. (e) Does the described communication provide a Digital Signature? Give reasons. If not, explain how Cox's Bazar can add a Digital Signature using Cox's Bazar's Private Key (\text{Kc}^{-1}) and verification using Cox's Bazar's Public Key (\text{Kc}). (f) Which security services are provided by the system among Confidentiality, Integrity, Authentication, Non-repudiation, and Availability? (g) Suggest suitable techniques or mechanisms to protect the communication against the attack identified in question (b). (h) Draw a complete communication diagram showing \text{Message} \to \text{Hash} \to \text{Routing Data} \to \text{Encryption with Ku} \to \text{Attacker} \to \text{Kuakata} \to \text{Decryption with } \text{Ku}^{-1}, and indicate the keys used in each stage.**
- **Imagine yu should design a secure transmission protocol for sending data from one node to another node. You should divide the message in the multiple packets and this packets will be using different path so that any one cannot decrypt the message.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 756 (ET: N/A)]*

---

## Public-Key Cryptography (RSA, Diffie-Hellman, PKI)

### Public/private key idea (simple first)
- Think of a **padlock and key**. You give open padlocks (public key) to everyone. Anyone can lock a box with your padlock, but **only you** have the key (private key) that opens it.
- Technical name: **public-key cryptography = asymmetric cryptography**. Each user has a **key pair** that is mathematically linked.
- **Public key** is shared with everyone. **Private key** stays secret with the owner.
- Encrypt with the **public key** → only the matching **private key** can decrypt (secrecy / confidentiality).
- Sign with the **private key** → anyone can verify with the **public key** (authenticity, non-repudiation).
- In an asymmetric process, the key used to **encrypt** data is the **public key**. In PKI the message is **decrypted with the private key** of the receiver.
- Main security fact (GfG): it is **computationally infeasible** to find the private key from the public key.

### Why does it exist?
- Symmetric encryption (DES, AES) uses **one shared secret key**. The big problem is **key distribution**: how do two strangers on the Internet share that key safely?
- Public-key cryptography solves this: you can publish your public key openly; nothing secret travels on the network.
- With n users, symmetric needs **n(n−1)/2** keys; public-key needs only **2n** keys (one pair each) (not from GfG).

### Five elements of public-key encryption (GfG)
| Element | Meaning |
|---|---|
| Plain text | Original readable message |
| Cipher text | Scrambled, unreadable output |
| Encryption algorithm | Turns plain text into cipher text using one key |
| Decryption algorithm | Turns cipher text back into plain text using the other key |
| Key pair | Public key + private key; one encrypts, the other decrypts |

### How it works — step by step
1. **Key pair generation:** the receiver (Bob) creates a public key and a private key.
2. Bob **publishes** the public key (for websites, inside an SSL certificate).
3. **Encryption:** the sender (Alice) takes Bob's public key and encrypts the message.
4. Ciphertext travels over the open Internet. An attacker who copies it cannot read it.
5. **Decryption:** Bob uses **his own private key** to recover the plain text.

![Public key encryption: plain text enters an encryption algorithm together with the public key (A,B,C,D) to give cipher text, which enters a decryption algorithm together with the private key (C) to give back the plain text](../images/public-key-encryption-gfg.jpg)

![An RSA worked example: the decryption formula M = C^d mod n applied with private key (33, 3) gives M = 7^3 mod 33 = 343 mod 33 = 13, recovering the original message](../images/rsa-example-gfg.webp)

***Top picture — the idea.** Two *different* keys: the message is **encrypted with the receiver's public key** (which everybody may have) and can only be **decrypted with the receiver's private key** (which nobody else has). That single asymmetry removes the key-distribution problem symmetric crypto suffers from, and **n users need only 2n keys, not n(n-1)/2**. **Bottom picture — RSA actually doing it**: `M = C^d mod n`, here `7³ mod 33 = 343 mod 33 = 13`. RSA's security rests on the fact that **multiplying two large primes is easy but factoring n back into them is not**; the key sizes are therefore large (**2048 bits or more**) and the maths is **slow**, which is why asymmetric crypto is used to **exchange a key or sign**, never to encrypt bulk data. Note the mirror image used for signing: **encrypt with your own private key**, and anyone can verify it with your public key — that gives authentication and non-repudiation instead of confidentiality. **Diffie-Hellman** is the other classic: it lets two parties derive a shared secret over an open channel, but it provides **no authentication**, which is exactly why it is vulnerable to a man-in-the-middle unless combined with certificates. (Diagrams: GeeksforGeeks, "Public Key Encryption" and "RSA Algorithm in Cryptography".)*
The picture shows that only the receiver's private key can open the message.

#### Two directions of use
| Goal | Encrypt / sign with | Decrypt / verify with | Gives |
|---|---|---|---|
| Secret message | Receiver's **public** key | Receiver's **private** key | Confidentiality |
| Digital signature | Sender's **private** key | Sender's **public** key | Authentication + integrity + non-repudiation |

#### Real example: HTTPS banking (GfG)
1. The bank server holds a private key; its public key is inside its SSL certificate.
2. Your browser reads the bank's public key from the certificate.
3. The browser makes a random **symmetric session key** and encrypts it with the bank's public key.
4. Only the bank can decrypt that session key (with its private key).
5. Both sides now use the fast symmetric key for the rest of the session. This mix is called **hybrid encryption**.

### Public vs private key
| Point | Public key | Private key |
|---|---|---|
| Shared? | Yes, with anyone | Never |
| Used for | Encrypt / verify signature | Decrypt / create signature |
| Held by | Anyone | Only the owner |
| If lost | Just publish again | Data and identity lost (irrecoverable) |
| Example | Slot of a letter box | Key that opens the letter box |

### Secret-key (symmetric) vs public-key (asymmetric) encryption
| Point | Secret key (symmetric) | Public key (asymmetric) |
|---|---|---|
| Keys | 1 shared key | 2 keys (pair) |
| Speed | Fast | Slow |
| Key distribution | Hard problem | Easy (public key is public) |
| Key length | 128/256 bit (AES) | 2048+ bit (RSA) |
| Gives non-repudiation | No | Yes (signatures) |
| Examples | DES, 3DES, AES, Blowfish, RC4 | RSA, Diffie-Hellman, ECC, ElGamal, DSA |
| Used for | Bulk data | Key exchange, signatures |

### RSA (Rivest–Shamir–Adleman)
- **Asymmetric** algorithm published in **1977** by Ron **R**ivest, Adi **S**hamir and Leonard **A**dleman.
- Security idea: **factoring a very large number n = p × q is hard**. If someone learns p and q, they can calculate d and decrypt.
- Supports **both encryption and digital signatures**. Typical key size **1024 or 2048 bits** (1024 is now considered weak).
- Three stages: **key generation → encryption → decryption**.

#### RSA key generation (GfG steps)
1. Choose two large primes **p** and **q** (kept secret).
2. Compute **n = p × q** (part of both keys).
3. Compute Euler's totient **Φ(n) = (p − 1)(q − 1)**.
4. Choose **e** such that **1 < e < Φ(n)** and **gcd(e, Φ(n)) = 1**.
5. Compute **d** so that **(d × e) ≡ 1 (mod Φ(n))** — d is the modular inverse of e (Extended Euclidean algorithm).
6. **Public key = (n, e)**, **Private key = (n, d)**.

#### RSA formulas
- **Encryption:** C = Mᵉ mod n
- **Decryption:** M = Cᵈ mod n
- Symbols: M = message as a number (must be < n), C = ciphertext, e = public exponent, d = private exponent, n = modulus.

#### Worked example 1 (small numbers)
- p = 3, q = 11 → n = 33, Φ = 2 × 10 = 20.
- Choose e = 3 (gcd(3, 20) = 1). Find d: 3 × 7 = 21 = 1 (mod 20) → **d = 7**.
- Public (3, 33), private (7, 33).
- M = 4 → C = 4³ mod 33 = 64 mod 33 = **31**.
- Decrypt: 31⁷ mod 33 = **4** ✓.

#### Worked example 2 (exam style "find d and C")
- p = 7, q = 13 → n = 91, Φ = 6 × 12 = 72.
- e = 5 (gcd(5, 72) = 1). Need 5d ≡ 1 (mod 72): 5 × 29 = 145 = 2 × 72 + 1 → **d = 29**.
- M = 10: 10² mod 91 = 9; 10⁴ = 9² = 81; 10⁵ = 81 × 10 = 810 mod 91 = 810 − 728 = **82** → C = 82.
- Tip: break large powers into squares (square-and-multiply), take mod at every step.

#### RSA code (Python, from GfG)
```python
def power(base, expo, m):          # fast modular exponentiation
    res = 1
    base = base % m
    while expo > 0:
        if expo & 1:               # if current bit is 1, multiply
            res = (res * base) % m
        base = (base * base) % m   # square the base
        expo = expo // 2
    return res

def gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

def modInverse(e, phi):            # find d with (e*d) % phi == 1
    for d in range(2, phi):
        if (e * d) % phi == 1:
            return d
    return -1

p, q = 7919, 1009
n = p * q                          # 7990271
phi = (p - 1) * (q - 1)
e = next(x for x in range(2, phi) if gcd(x, phi) == 1)   # smallest valid e = 5
d = modInverse(e, phi)
C = power(123, e, n)               # encrypt M = 123
print(e, d, n, C, power(C, d, n))
```
- Expected output (GfG): public key (5, 7990271), private key (1596269, 7990271), encrypted 3332110, decrypted **123**.

#### RSA advantages / disadvantages (GfG)
| Advantages | Disadvantages |
|---|---|
| Widely trusted, secure | **Slow**, not good for large data |
| Separate public and private keys | Needs **large keys** (storage, CPU) |
| Safe key exchange without sending the secret | Side-channel attacks (timing, power) |
| Digital signatures | Complex mathematics |
| Used in banking, e-commerce, TLS, SSH, PGP | Private-key management is hard; **quantum computers** threaten it |

### Diffie-Hellman key exchange
- Lets two people create the **same secret key over an open channel**. It does **not** encrypt messages itself; the result is used as a symmetric key.
- Public values: prime **P** and primitive root **G**. Private: **a** (Alice), **b** (Bob).

| Step | Alice | Bob |
|---|---|---|
| 1 | Knows P, G | Knows P, G |
| 2 | Picks secret a | Picks secret b |
| 3 | x = Gᵃ mod P | y = Gᵇ mod P |
| 4 | Sends x | Sends y |
| 5 | k = yᵃ mod P | k = xᵇ mod P |

- **Example 1:** P = 23, G = 5, a = 4, b = 3 → x = 5⁴ mod 23 = 4, y = 5³ mod 23 = 10 → shared secret = 10⁴ mod 23 = 4³ mod 23 = **18**.
- **Example 2:** P = 23, G = 9, a = 4, b = 3 → x = 9⁴ mod 23 = 6, y = 9³ mod 23 = 16 → k = 16⁴ mod 23 = 6³ mod 23 = **9**.
- Why both get the same key: yᵃ = G^(ab) = xᵇ (mod P).
- MCQ hint: "symmetric key is **K = G^(xy) mod N**, G and N public" → this is **Diffie-Hellman**.
- Security base: the **discrete logarithm problem** (hard to find a from Gᵃ mod P).
- **Weakness:** it does **not authenticate** the users, so a **MITM** attack works.

### MITM on Diffie-Hellman (adversary uses two key pairs)
1. Alice and Bob agree on p and g in public.
2. Alice picks a, Bob picks b. Attacker Malory picks **two secrets c and d** (her two key pairs).
3. Malory intercepts the real exchange. She sends **Bob gᶜ mod p** (pretending to be Alice) and sends **Alice gᵈ mod p** (pretending to be Bob).
4. Alice computes S1 = g^(da) mod p. Bob computes S2 = g^(cb) mod p. Malory can compute **both** S1 (from gᵃ and d) and S2 (from gᵇ and c).
5. Malory decrypts Alice's message with S1, reads/changes it, re-encrypts with S2 and forwards it to Bob (and the same in reverse).
- Result: **two separate secure channels** (Alice–Malory, Malory–Bob); neither victim notices.

```
Alice --(g^a)--> Malory --(g^c)--> Bob
Alice <--(g^d)-- Malory <--(g^b)-- Bob
Key S1 = g^(ad)            Key S2 = g^(bc)
```
- **Prevention** (not from GfG): authenticate public values with **digital signatures / certificates** (authenticated DH as in TLS, station-to-station protocol), or verify key fingerprints.

### Diffie-Hellman vs RSA
| Feature | Diffie-Hellman | RSA |
|---|---|---|
| Purpose | Key exchange only | Encryption + signatures + key exchange |
| Authenticates users | No | Yes (with signatures) |
| Hard problem | Discrete logarithm | Integer factoring |
| Perfect forward secrecy | Yes (ephemeral DH) | No |
| Year | 1976 (not from GfG) | 1977 |

### PKI (Public Key Infrastructure)
- A framework that **issues and manages digital certificates**, so we know a public key really belongs to a person or server. Without it, public keys could be faked (MITM).
- **Parts:** **CA** (issues and signs certificates, revokes bad ones), **RA** (Registration Authority — checks identity first), **digital certificate (X.509)**, **certificate management system**, **private-key token**.
- **Certificate classes:** 1 (email only), 2 (more personal info), 3 (identity verified in person), 4 (organisations/governments).
- **Certificate creation:** make key pair → CA asks for identity proof → build a **CSR** (certificate signing request) → owner signs CSR with private key → CA verifies and signs the certificate.
- GfG limitation: if a higher-level CA in the PKI chain is compromised, **all certificates under it become untrusted**.

### Applications of public-key cryptography (GfG)
- **SSL/TLS** (exchange session keys), **digital signatures**, **SSH keys** for server login, **blockchain** wallets (private key controls the wallet, public key is the address), secure email (PGP, S/MIME), VPN key exchange.

### Limitations (GfG)
- Short keys can be brute-forced; quantum computers are a future threat.
- Losing the private key → data and identity lost.
- MITM is possible if public keys are not verified.
- Much slower than symmetric encryption, so it is used only for small data (keys, hashes).

### Common exam traps & quick MCQ facts
- RSA = **asymmetric (public-key)** algorithm; DES/AES = symmetric.
- RSA full form: **Rivest–Shamir–Adleman**; year **1977**.
- Encrypt for secrecy with the **receiver's public key**; decrypt with the **receiver's private key**.
- Sign with **sender's private key**; verify with **sender's public key**.
- RSA public key = **(e, n)**, private key = **(d, n)**; **n = p × q**, **Φ(n) = (p−1)(q−1)**, **e·d ≡ 1 mod Φ(n)**.
- RSA security = difficulty of **factoring**; DH security = **discrete logarithm**; ECC = elliptic-curve discrete log.
- **K = G^(xy) mod N** → Diffie-Hellman.
- Diffie-Hellman is for **key exchange**, not message encryption, and has **no authentication** → MITM.
- Public-key systems are **slower**, so real systems use **hybrid** encryption (asymmetric for key, symmetric for data).
- PKI parts: CA, RA, certificate (**X.509**), CRL; CSR = Certificate Signing Request.
- "Which is not asymmetric?" → DES / AES / 3DES / Blowfish.
- Key count: symmetric n(n−1)/2, asymmetric 2n (not from GfG).

### How to answer the previous questions
- **"In cryptography, RSA is-"** → an **asymmetric / public-key** encryption algorithm.
- **"Key used to encrypt in asymmetric encryption"** → **public key** (of the receiver).
- **"K = G^{xy} mod N … protocol"** → **Diffie-Hellman** key exchange.
- **MITM on Diffie-Hellman with two key pairs** → write the 5 steps above + ASCII figure; say the attacker keeps two keys S1, S2 and relays; end with the fix (signed/authenticated DH).
- **"Key used to decrypt a PKI message"** → the receiver's **private key**.
- **Explain asymmetric encryption / public key cryptography কীভাবে কাজ করে** → definition, five elements, 5-step working, mermaid figure, HTTPS example, pros/cons.
- **Describe RSA and how it works** → 3 stages, 6 key-generation steps, two formulas, worked example 1 or 2, advantages/disadvantages.
- **Private key vs public key with example / difference** → public-vs-private table + padlock analogy + Alice/Bob example.
- **Secret key vs public key encryption** → symmetric-vs-asymmetric table with examples (AES vs RSA).
- **Public key encryption + digital signature with example** → this topic's working steps + "Two directions of use" table; details of signing are in the Digital Signature topic.

*Source (GfG): RSA algorithm, Public key encryption, Diffie-Hellman implementation, MITM on Diffie-Hellman, Diffie-Hellman vs RSA, Public Key Infrastructure, Symmetric vs asymmetric — https://www.geeksforgeeks.org/computer-networks/rsa-algorithm-cryptography/ , https://www.geeksforgeeks.org/computer-networks/public-key-encryption/ , https://www.geeksforgeeks.org/implementation-diffie-hellman-algorithm/ , https://www.geeksforgeeks.org/python/man-in-the-middle-attack-in-diffie-hellman-key-exchange/ , https://www.geeksforgeeks.org/computer-networks/difference-between-diffie-hellman-and-rsa/ , https://www.geeksforgeeks.org/computer-networks/public-key-infrastructure/ , https://www.geeksforgeeks.org/computer-networks/difference-between-symmetric-and-asymmetric-key-encryption/. The p=7/q=13 example, key-count formula, DH prevention and DH year are (not from GfG).*

**Previous MCQ questions:**
- **In cryptography, RSA is-** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*
- **In an asymmetric key encryption process, the key used to encrypt the data is known as a-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*
- **In the ____ protocol, the symmetric key is K= G^{xy} \pmod N, where G and N are public numbers.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)]*

**Previous Written questions:**
- **Describe a man-in the middle attack on the Diffie-Hellman key exchange protocol in which the adversary generates two public key pairs for the attack.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 434 (ET: BIBM)]*
- **What type of key used for decrypt message of PKI?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*
- **Breifly Explain Asymmetric encryption.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 501 (ET: N/A)]*
- **Describe RSA Algorithm and how it works?** *[Teletalk Assistant Manager (IT) 2023 compact it 467 (ET: N/A)]*
- **অথবা, (ক) Private key এবং Public key উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 614 (ET: N/A)]*
- **Difference between private key and public key.** *[BCC CA Monitoring System Project 2021 compact it 829 (ET: N/A)]*
- **(b) Describe secret key and public key encryption.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 896 (ET: N/A)]*
- **Public key cryptography কীভাবে কাজ করে?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1020 (ET: N/A)]*
- **What is public key encryption? Explain digital signature with example.** *[ICT Ministry Assistant Programmer 2017 compact it 1238-1239 (ET: N/A)]*

---

## Digital Signature, Digital Certificate & Certificate Authority

### What is a digital signature?
- **Simple idea:** a handwritten signature proves "I wrote this". A **digital signature** does the same for e-mail, PDF, software or a bank transaction — but it is made with mathematics, so it cannot be copied to another document.
- GfG definition: a **cryptographic technique that verifies the authenticity, integrity and non-repudiation** of a digital message or document.
  - **Authenticity** → the message really came from the claimed sender.
  - **Integrity** → the message was not changed on the way.
  - **Non-repudiation** → the sender cannot later deny sending it.
- It uses **asymmetric (public-key) cryptography** together with a **hash function**. MCQ answer for "Digital signature uses which algorithm?" → an **asymmetric / public-key algorithm such as RSA** (also DSA, ECDSA) plus a hash like SHA-256.
- Note: a digital signature does **not** give confidentiality by itself (the message may still be readable).

### Three parts (algorithms) of a digital signature (GfG)
1. **Key generation algorithm:** makes a **private key** (secret, used to sign) and a **public key** (shared, used to verify).
2. **Signing algorithm:** hash the message → a fixed-length **message digest** → encrypt the digest with the **sender's private key** → that encrypted digest is the **signature**.
3. **Verification algorithm:** decrypt the signature with the **sender's public key** → get the original digest → hash the received message again → compare. Same → valid.

#### Why only the hash is signed (GfG)
- A hash is **much shorter** than the message.
- Hashing is **faster** than public-key encryption.
- Security stays the same because a one-way hash cannot be reversed and any change gives a different hash.

### Working steps (step by step)
1. Sender creates a **message digest** with a one-way hash (e.g., SHA-256).
2. `Signature = Encrypt(sender private key, digest)`.
3. Message + signature are sent together (often with the sender's certificate).
4. Receiver decrypts the signature with the sender's **public key** → digest D1.
5. Receiver hashes the received message → digest D2.
6. If **D1 = D2** → message is genuine and unchanged. If not → forged or modified.

![Digital signature flow: on the sender side the message is hashed into a message digest which is encrypted with the private key to form the digital signature, the message and signature are sent together, and on the receiver side the signature is decrypted with the public key, the hash is recomputed, and the two digests are compared](../images/digital-signature-gfg.webp)

*Read the two columns. **Sender:** hash the message into a short **message digest**, then **encrypt that digest with the sender's private key** — the result *is* the digital signature — and send **message + signature** together. **Receiver:** **decrypt the signature with the sender's public key** to recover the original digest, independently **hash the received message**, and **compare the two**. If they match, three things are proved at once: the message was **not altered (integrity)**, it really came from the holder of that private key (**authentication**), and the sender **cannot later deny sending it (non-repudiation)**. Two points exams love. First, **only the digest is signed, not the whole message** — hashing first is what makes signing fast and keeps the signature a fixed size. Second, a digital signature gives **no confidentiality at all**; the message still travels in the clear unless you also encrypt it. The sender's public key itself is trusted because a **Certificate Authority** vouches for it in a **digital certificate**. (Diagram: GeeksforGeeks, "Digital Signatures and Certificates".)*
The sender signs the hash with a private key; the receiver checks it with the public key.

ASCII view (GfG style):
```
Sender  : Message -> Hash -> Digest -> (encrypt with PRIVATE key) -> Signature
Receiver: Signature -> (decrypt with sender PUBLIC key) -> Digest D1
          Message   -> Hash -> Digest D2
          D1 == D2 ?  valid : invalid
```

#### Worked example (toy RSA numbers, not from GfG)
- Sender's RSA keys: n = 33, public e = 3, private d = 7.
- Suppose hash(message) = **5**.
- Sign: s = 5⁷ mod 33. 5² = 25, 5⁴ = 625 mod 33 = 31, 5⁷ = 31 × 25 × 5 = 3875 mod 33 = **14** → signature = 14.
- Verify: 14³ mod 33 = 2744 mod 33 = **5** = hash of received message → valid ✓.
- If an attacker changes the message, its hash becomes (say) 8 ≠ 5 → rejected.

#### MCQ story: Laili and Mojnu
- Laili signs with **Laili's private key**. Mojnu verifies with **Laili's public key**. (Mojnu's own keys are not used for verifying.)

### Why is it important? Role in digital security
- Proves the **identity** of the signer (authentication).
- Detects any **tampering** (integrity).
- Gives **non-repudiation** → useful as legal proof (in Bangladesh, the **ICT Act 2006** gives legal value to digital signatures issued under the **CCA**, Controller of Certifying Authorities) (not from GfG).
- Builds **trust** in e-commerce, online banking, e-tender (e-GP), e-government.
- Saves time and paper: documents are signed remotely.

### Where is it used? (applications)
- Secure **e-mail** (S/MIME, PGP).
- **HTTPS websites** (server's certificate is signed by a CA).
- **Software / code signing** (Windows updates, mobile apps).
- **Document signing** (PDF contracts, government letters), **e-tender**, **e-banking**, SWIFT messages.
- Blockchain transactions (signed with the wallet's private key).

### Advantages and disadvantages (GfG)
| Advantages | Disadvantages |
|---|---|
| Strong authentication of user or website | CA fees (cost) |
| Integrity — stops unauthorised changes | Must be managed and **renewed before expiry** |
| Non-repudiation | Complex installation and configuration |
| Builds trust in e-commerce and banking | Depends on trusting the CA |
| Supports secure email, HTTPS, document signing | **Private key compromise** is very serious |

### Digital signature vs electronic signature (GfG)
| Aspect | Digital signature | Electronic signature |
|---|---|---|
| Mechanism | Cryptographic, uses PKI | Any electronic sign of consent (typed name, scanned image, "I agree" tick) |
| Keys | Public–private key pair | May not use cryptography |
| Services | Authentication, integrity, non-repudiation | Shows intent/approval |
| Security | High, tamper-evident | Depends on implementation |
| Use | Legally sensitive transactions | General agreements |

### Digital certificate and CA
- A **digital certificate** is an electronic document issued by a trusted third party called a **Certificate Authority (CA)**. It **binds an identity** (person, organisation, website) **to a public key** — like a national ID card for a public key.
- **Contents:** holder name, unique serial number, validity period, holder's public key, **CA's digital signature**.
- Standard: **X.509** (ITU-T).

#### X.509 certificate fields (GfG)
| Field | Purpose |
|---|---|
| Version number | X.509 version |
| Serial number | Unique number given by the CA |
| Signature algorithm identifier | Algorithm used to sign (e.g., SHA256withRSA) |
| Issuer name | Which CA issued it |
| Period of validity | Not-before and not-after dates |
| Subject name | Owner of the certificate |
| Subject's public key info | The public key + its algorithm |
| Extension block | Extra info (key usage, alternative names) |
| Signature | Hash of the certificate encrypted with the **CA's private key** |

#### Role / purpose of a Certificate Authority (CA)
1. **Verifies identity** of the applicant (often via an RA — Registration Authority).
2. **Issues** the digital certificate after validation (MCQ: role of CA in e-commerce = **issue digital certificates / vouch that a public key belongs to a party**).
3. **Digitally signs** each certificate with the CA's private key so anyone can check it with the CA's public key.
4. **Publishes** certificates in directories.
5. **Revokes** compromised certificates (CRL or OCSP).
6. Builds a **chain of trust**: root CA → intermediate CA → end-entity certificate. Browsers ship with trusted root CAs.
- Process: owner makes key pair → CA asks identity → **CSR** created → owner signs CSR (proves private-key possession) → CA validates and signs the certificate.
- Examples (not from GfG): DigiCert, Let's Encrypt, GlobalSign; in Bangladesh, licensed CAs work under the CCA.

#### Certificate advantages / disadvantages (GfG)
- **Advantages:** stops MITM and impersonation, authentication, browser trust (padlock), encryption, integrity.
- **Disadvantages:** phishing sites can also get certificates, old certificates may use weak algorithms, misconfiguration, cost, expiry issues.

### Digital signature vs digital certificate
| Aspect | Digital signature | Digital certificate |
|---|---|---|
| What is it | A value made from message hash + private key | An ID document for a public key |
| Purpose | Verify a **message/document** | Verify the **identity** of an entity |
| Made by | **Sender** (with own private key) | **Certificate Authority** |
| Standard | DSS (Digital Signature Standard) | **X.509** |
| Security services | Integrity, authenticity, non-repudiation | Authentication and trust |
| Relation | Verified using the public key… | …which comes from the certificate |

### Encryption vs hashing vs signature
| Tool | Gives | Key used |
|---|---|---|
| Encryption | Confidentiality (hides content) | Receiver's public key / shared key |
| Hashing | Integrity (detects change) | No key |
| Digital signature | Authenticity + integrity + non-repudiation | Sender's private key to sign |
- Together they give CIA + authenticity (not from GfG for this sentence).

### Common exam traps & quick MCQ facts
- Digital signature = **hash + asymmetric encryption of the hash with the sender's private key**.
- Verification needs the **sender's public key** (Laili's public key).
- Gives **authentication, integrity, non-repudiation** — NOT confidentiality.
- Only the **hash/digest** is signed, because it is short and fast.
- Common algorithms: **RSA, DSA, ECDSA**; hash: SHA-256 (MD5/SHA-1 are now weak).
- Certificate standard = **X.509**; signature standard = **DSS**.
- CA = trusted third party that **issues and signs** certificates; RA verifies identity; CRL/OCSP = revocation.
- Certificate contains the owner's **public key**, never the private key.
- CA signs certificates with the **CA's private key**.
- CSR = Certificate Signing Request.
- Electronic signature ≠ digital signature (electronic may have no cryptography).

### How to answer the previous questions
- **"Digital Signature uses which algorithm (for encryption)?"** → **asymmetric (public-key) algorithm, e.g., RSA**; the digest is encrypted with the sender's **private key**.
- **Laili signs, Mojnu verifies — needs?** → **Laili's public key**.
- **Role of CA in e-commerce** → issue/sign digital certificates that bind a public key to an identity (vouch for the key owner).
- **"Digital signature ensures-"** → authentication, integrity and **non-repudiation**.
- **What is a digital signature, why important / role in digital security / functionality (কার্যকারিতা)** → definition, 3 parts, 6 working steps, mermaid diagram, importance list, advantages.
- **What is digital signature, where used** → definition + applications list.
- **Explain shortly** → 3-4 lines: hash, sign with private key, verify with public key, gives CIA-style guarantees.
- **Digital signature vs digital certificate** → the comparison table above.
- **Purpose of CA in digital signature** → the 6-point CA role list + chain of trust.

*Source (GfG): Digital signatures and certificates, Public Key Infrastructure, X.509 authentication service, Cryptographic hash functions, What are digital certificates — https://www.geeksforgeeks.org/computer-networks/digital-signatures-certificates/ , https://www.geeksforgeeks.org/computer-networks/public-key-infrastructure/ , https://www.geeksforgeeks.org/computer-networks/x-509-authentication-service/ , https://www.geeksforgeeks.org/dsa/cryptography-hash-functions/ , https://www.geeksforgeeks.org/computer-networks/what-are-digital-certificates/. The toy RSA signing example, ICT Act/CCA note, CA brand examples and encryption-vs-hash-vs-signature table are (not from GfG).*

**Previous MCQ questions:**
- **Digital Signature uses which algorithm?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*
- **Digital signature uses which algorithm for encryption?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*
- **Laili digitally signs a message and sends it to Mojnu. Verification of the signature by Mojnu requires-** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*
- **Which of the following is the role of Certification Authority (CA) in electronic commerce using public key encryption?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 174 (ET: N/A)]*
- **Digital signature is a cryptographic method that ensures-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)]*

**Previous Written questions:**
- **b) What is a digital signature? And why is that important?** *[Ministry of Finance Programmer 2013 compact it 1272 (ET: N/A)]*
- **ডিজিটাল সিগনেচার (Digital Signature) কী? এর কার্যকারিতা ব্যাখ্যা করুন।** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **Difference between Digital signature and Digital certificate.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 527 (ET: MIST)]*
- **What is digital signature? Where is it used?** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 635 (ET: N/A)]*
- **What is a digital signature? Describe its role in digital security?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 679 (ET: N/A)]*
- **What is Digital signature? Explain shortly.** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 718 (ET: N/A)]*
- **(b) Write down the purpose of Certification Authority (CA) in Digital Signature.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 797 (ET: N/A)]*

---

## Blockchain Technology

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

![Three network shapes compared: a centralized network with one hub, a decentralized network with several hubs, and a distributed network where every node connects to several others with no hub at all](../images/blockchain-chain-gfg.png)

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
