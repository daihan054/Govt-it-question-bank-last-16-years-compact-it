# Computer Network Security — Hand Note

Source: `all-previous-year-answer/written-answers/computer-network-security.md` and `all-previous-year-answer/mcq-answers/computer-network-security.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Malware, Virus, Worm, Trojan, Rootkit, Ransomware & Antivirus (11, 20)](#malware-virus-worm-trojan-rootkit-ransomware--antivirus-11-20)
2. [Network Attacks (MITM, Spoofing, DoS/DDoS, ARP/DHCP/MAC/DNS, Sniffing, Session Hijacking) (6, 22)](#network-attacks-mitm-spoofing-dosddos-arpdhcpmacdns-sniffing-session-hijacking-6-22)
3. [Firewall, DMZ, Proxy, Blacklist/Whitelist, ACL (5, 21)](#firewall-dmz-proxy-blacklistwhitelist-acl-5-21)
4. [Web Vulnerabilities (SQL Injection, XSS, CSRF, Web Server Security) (6, 19)](#web-vulnerabilities-sql-injection-xss-csrf-web-server-security-6-19)
5. [Cryptography Basics (Encryption, Symmetric/Asymmetric, Ciphers, DES/AES) (5, 19)](#cryptography-basics-encryption-symmetricasymmetric-ciphers-desaes-5-19)
6. [SSL/TLS, HTTPS, Secure Protocols (SSH, SFTP, SCP, 802.1x) (10, 12)](#ssltls-https-secure-protocols-ssh-sftp-scp-8021x-10-12)
7. [Cyber Crime, Cyber Threats, Vulnerability & Cyber Ethics (4, 11)](#cyber-crime-cyber-threats-vulnerability--cyber-ethics-4-11)
8. [Authentication, 2FA/MFA, Passwords & LDAP (2, 12)](#authentication-2famfa-passwords--ldap-2-12)
9. [Phishing, Cyber Attack Types & Hackers (1, 11)](#phishing-cyber-attack-types--hackers-1-11)
10. [Public-Key Cryptography (RSA, Diffie-Hellman, PKI) (3, 9)](#public-key-cryptography-rsa-diffie-hellman-pki-3-9)
11. [Digital Signature, Digital Certificate & Certificate Authority (5, 7)](#digital-signature-digital-certificate--certificate-authority-5-7)
12. [CIA Triad, Authorization & Non-Repudiation (3, 8)](#cia-triad-authorization--non-repudiation-3-8)
13. [VPN & IPsec (1, 7)](#vpn--ipsec-1-7)
14. [Hashing (MD5, SHA, Avalanche Effect) & Hashing vs Encryption (1, 5)](#hashing-md5-sha-avalanche-effect--hashing-vs-encryption-1-5)
15. [Email Security & Email Attacks (Spam, Phishing, Malware by Email) (3, 3)](#email-security--email-attacks-spam-phishing-malware-by-email-3-3)
16. [Cyber Law of Bangladesh & Critical Information Infrastructure (CII) (2, 3)](#cyber-law-of-bangladesh--critical-information-infrastructure-cii-2-3)
17. [Buffer Overflow & Software Security Checks (1, 2)](#buffer-overflow--software-security-checks-1-2)

# TOPIC which may come in future exam

1. [IDS & IPS (Intrusion Detection / Prevention Systems)](#ids--ips-intrusion-detection--prevention-systems-0-0)
2. [Wireless Security (WEP, WPA, WPA2, WPA3)](#wireless-security-wep-wpa-wpa2-wpa3-0-0)
3. [Access Control Models (DAC, MAC, RBAC, ABAC) & AAA](#access-control-models-dac-mac-rbac-abac--aaa-0-0)
4. [Kerberos Authentication](#kerberos-authentication-0-0)
5. [PGP & S/MIME (Secure Email)](#pgp--smime-secure-email-0-0)
6. [Penetration Testing & Ethical Hacking Phases](#penetration-testing--ethical-hacking-phases-0-0)
7. [Risk Management & Vulnerability Management](#risk-management--vulnerability-management-0-0)
8. [Zero Trust Security Model](#zero-trust-security-model-0-0)
9. [Honeypot & Honeynet](#honeypot--honeynet-0-0)
10. [Security Frameworks & Standards (NIST CSF, ISO 27001)](#security-frameworks--standards-nist-csf-iso-27001-0-0)

---

## Malware, Virus, Worm, Trojan, Rootkit, Ransomware & Antivirus (11, 20)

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

![Types of malware listed with one-line effects: Botnets turn your PC into a zombie, Spyware steals your data, Adware spams you with ads, Ransomware blackmails you, Trojans sneak malware onto your PC, and Worms spread across computers](images/malware-types-gfg.webp)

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

## Network Attacks (MITM, Spoofing, DoS/DDoS, ARP/DHCP/MAC/DNS, Sniffing, Session Hijacking) (6, 22)

### Big picture
- A **network attack** tries to steal, change or block data that moves through a network.
- Two big groups: **passive** (only watch) and **active** (change or block).
- **Analogy:** a passive attacker is someone who quietly reads your letters at the post office; an active attacker opens the letters, changes them, or burns the whole post office.
- Most layer-2 attacks (ARP, MAC, DHCP) work **only inside the same LAN**. DNS, DoS and IP spoofing work across the Internet.

| | **Passive attack** | **Active attack** |
|---|---|---|
| What the attacker does | **only listens** — nothing is changed | **changes, injects or blocks** traffic |
| Examples | **sniffing / eavesdropping**, **traffic analysis** | **MITM**, **ARP / DNS / IP spoofing**, **DoS and DDoS**, **DHCP starvation**, **MAC flooding**, **session hijacking**, **replay** |
| Which CIA goal it breaks | **confidentiality** | **integrity** and **availability** |
| Can you detect it? | **very hard — it leaves no trace** | usually yes — something visibly misbehaves |
| Main defence | **prevention: encrypt everything** | **detection and recovery**: IDS/IPS, filtering, rate limiting |

**The sentence that answers most MCQs:** a passive attack is **hard to detect but easy to
prevent** (encryption makes the captured traffic worthless), while an active attack is
**easy to detect but hard to prevent**. Note that **traffic analysis** is still passive even
though the traffic is encrypted — who talks to whom, how often and how much already leaks
information.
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

![A man-in-the-middle attack: Alice on the left and Bob on the right each exchange messages with Eve in the middle, who relays them while keeping a copy](images/mitm-attack-gfg.jpg)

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

![A botnet: a single hacker in the centre surrounded by nine compromised machines each labelled Bot](images/ddos-botnet-gfg.png)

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

![DHCP starvation attack: an attacker machine sends a first DHCP Discover packet through to an Nth DHCP Discover packet at a DHCP server on 10.10.10.1/24](images/dhcp-starvation-gfg.jpg)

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

## Firewall, DMZ, Proxy, Blacklist/Whitelist, ACL (5, 21)

### What is a firewall?
- A **firewall** is hardware or software (or both) that **watches and controls incoming and outgoing traffic** using predefined rules.
- It is a barrier between a **trusted** internal network and an **untrusted** outside network (the Internet).
- **Analogy (GfG):** a security guard at the gate of a minister's house — he checks every visitor and lets in only the allowed ones.
- Each packet gets one decision: **Accept** (allow), **Reject** (block and send an error back), **Drop** (block silently, no reply).
- A **default policy** handles packets that match no rule; best to set it to drop/reject ("default deny").

![A firewall drawn as a brick wall sitting between the internal network of two laptops on the LAN side and the Internet or WAN on the other side](images/firewall-gfg.webp)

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

![Network layout: the Internet connects to a router, then to a firewall, then to a LAN switch which feeds four workstations, with an IDS box attached alongside the LAN switch](images/ids-gfg.webp)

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

![A DMZ architecture: the private network on the left is separated by a firewall from a middle zone holding the mail server, web server and a router, which is separated by a second firewall from the Internet on the right](images/dmz-architecture.png)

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

## Web Vulnerabilities (SQL Injection, XSS, CSRF, Web Server Security) (6, 19)

### Overview
- Web apps are attacked mostly through **bad input handling**: the app trusts what the user types. Main three: **SQL injection, XSS, CSRF**.
- **Analogy:** a bank clerk who reads aloud *anything* written on a slip. If you write "…and also give me all the money in the vault", he reads it as an order. That is injection.
- Types of web application attacks (GfG cheat list): SQL injection, XSS, command injection, directory traversal, CSRF. Memory corruption (buffer overflow) also affects apps.

| Attack | What it really targets | How it works in one line | The fix |
|---|---|---|---|
| **SQL Injection** | the **database** | user input is pasted straight into a query, so `' OR '1'='1` turns a login check into "always true" | **parameterised queries / prepared statements**, input validation, least-privilege DB user |
| **XSS (Cross-Site Scripting)** | **other users' browsers** | the attacker stores or reflects a `<script>` that the victim's browser then runs, stealing their **session cookie** | **output encoding**, Content-Security-Policy, `HttpOnly` cookies |
| **CSRF (Cross-Site Request Forgery)** | the victim's **logged-in session** | a hidden request on another site rides on the cookie the browser sends automatically, so the server sees a genuine, authenticated action | **anti-CSRF token**, `SameSite` cookies, re-authenticate for sensitive actions |
| **Directory traversal** | **files on the server** | `../../etc/passwd` in a path parameter escapes the web root | canonicalise and validate paths, never build a path from raw input |
| **DoS, defacement, brute force** | the **server itself** | exhaust it, rewrite its pages, or guess credentials until one works | rate limiting, WAF, account lockout, MFA |

**The distinction examiners test:** **XSS abuses the user's trust in the site** (the victim's
browser runs the attacker's script because the site served it), while **CSRF abuses the
site's trust in the user** (the server honours a forged request because it carries a valid
cookie). And the single root cause behind SQLi, XSS and traversal alike is the same one:
**untrusted input was used without validation or escaping**.
The diagram shows which part each attack targets.

### Types of web application / web server attacks
| Attack | Short meaning | Main countermeasure |
|---|---|---|
| **SQL injection** | Malicious SQL in input runs on the DB | Prepared statements |
| **XSS** | Malicious script runs in other users' browsers | Output encoding, CSP |
| **CSRF** | Forged request from a logged-in browser | CSRF token, SameSite |
| **Command injection** | OS commands injected (e.g. `; rm -rf /`) | Never pass input to shell; whitelist |
| **Directory / path traversal** | `../../etc/passwd` to read files outside web root | Validate paths, whitelist, least privilege, no directory listing |
| **DoS / DDoS** | Flood server with requests | Rate limiting, CDN, load balancer, DDoS service |
| **Web defacement** | Attacker replaces site content | Access control, patching, file-integrity monitoring, backups, WAF |
| **SSH brute force** | Try many passwords for SSH | SSH keys, lockout, fail2ban, non-default port, 2FA |
| **DNS hijacking** | Change DNS records to redirect users | DNSSEC, 2FA on DNS account, monitoring |
| **MITM** | Intercept user ↔ server traffic | HTTPS/TLS, HSTS, certificate pinning, VPN |
| **HTTP response splitting** | Inject CR/LF into headers → cache poisoning/XSS | Input filtering, security headers |
(GfG "Web server and its types of attacks".)

### SQL Injection (SQLi)
- **Definition (GfG):** a web vulnerability where attackers inject malicious SQL through user inputs to manipulate backend database operations — leading to unauthorised access, change or deletion of data.
- Input places: form fields, URL parameters (`?id=1`), cookies, HTTP headers.
- Can read, change or delete data; can show usernames and passwords; can bypass login; may take over the whole DB server.

**How it works — login bypass example:**
```sql
-- Code builds the query by joining strings (BAD):
SELECT * FROM users WHERE username = '$user' AND password = '$pass';

-- Attacker types username:  admin' --
SELECT * FROM users WHERE username = 'admin' --' AND password = '';
-- "--" starts a comment, so the password check is removed -> logged in as admin

-- Attacker types password:  ' OR '1'='1
SELECT * FROM users WHERE username = '' AND password = '' OR '1'='1';
-- '1'='1' is always TRUE -> returns every row
```

**How an attack is launched (steps):**
1. Find an input that goes into a query (e.g. `product.php?cat=1`).
2. Test it with a single quote `'` — a DB error means it is vulnerable.
3. Find the number of columns: `1 ORDER BY 1`, `ORDER BY 2`… until an error.
4. Use `UNION SELECT` to pull data from other tables (DB names, tables, columns).
5. Extract usernames/password hashes; maybe write files or run commands.
- Tool that automates this: **SQLmap** (attack/testing tool, not a defence).

**Types (GfG):**
| Type | Idea | Example payload |
|---|---|---|
| **Error-based** | Force DB errors that reveal DB type, table and column names | `'` |
| **Union-based** | Join attacker's SELECT to the real one (same column count & types) | `1' UNION SELECT user, password FROM users` |
| **Boolean-based blind** | No output; page behaves differently for true/false | `admin' AND 1=1 --` vs `AND 1=2` |
| **Time-based blind** | Use `SLEEP()`; delay means condition true | `1' AND SLEEP(5) --` |
- Other names (not from GfG): in-band (error + union), inferential (blind), out-of-band (DNS/HTTP to attacker); second-order (stored then used later).

**Impact (GfG):** unauthorised data access, loss of integrity (change/delete), privilege escalation (admin login), service disruption, reputation damage.

**Prevention (GfG) — "how many ways":**
1. **Prepared statements / parameterised queries** — SQL code and data are sent separately; input is always treated as data (best defence).
2. **Stored procedures** — predefined SQL in the DB.
3. **Whitelist input validation** — allow only expected formats; block `'`, `--`, `;`.
4. **ORM frameworks** (e.g. Hibernate) that generate safe queries.
5. **Least privilege** DB accounts — give only SELECT/INSERT; no DROP/DELETE.
6. **Generic error messages** — never show SQL errors to users; log them.
7. **WAF** (e.g. ModSecurity), regular updates, real-time monitoring.

```php
// SAFE: prepared statement in PHP (mysqli)
$stmt = $conn->prepare("SELECT * FROM users WHERE username = ? AND password = ?");
$stmt->bind_param("ss", $username, $password);  // "ss" = two strings
$stmt->execute();                                // input can never change the SQL
```
- Line 1: the query has `?` placeholders, so its structure is fixed. Line 2: user data is bound as plain strings. Line 3: runs — `' OR '1'='1` is just a weird password, not SQL.
- `addslashes()` alone is **not enough** (GfG: numeric injection `1 OR 1=1` still works).
- MCQ: prevent SQLi → **use input validation** (or parameterised queries). Tool to detect SQLi vulnerabilities: **Metasploit** (as given in the bank answers; SQLmap is the specialised tool); tool to "delete" a vulnerability — not a real function (bank answer).
- "A database can be hacked by" → **all of the options** (SQL injection, weak passwords, privilege misuse…).

### Cross-Site Scripting (XSS)
- **Definition (GfG):** a vulnerability that lets an attacker **inject malicious client-side script (JavaScript) into a trusted website**; it runs in **other users' browsers** with the site's permissions.
- **How it works:** 1) attacker submits JS in a vulnerable input → 2) app does not sanitise → 3) another user opens the page → 4) browser runs the script as if it came from the site.
- **Impact:** steal session cookies, hijack account, act on the user's behalf, deface pages, redirect to bad sites, deliver malware/phishing.

| Type | Where payload lives | Needs victim click? | Example place |
|---|---|---|---|
| **Reflected** (non-persistent) | In the request (URL), reflected back at once | Yes, each time | Search box, error page, URL parameter |
| **Stored** (persistent) | Saved in DB on server | No — hits every visitor | Comment box, profile, review |
| **DOM-based** | Client-side JS writes unsafe data into the page | Varies | Browser-side code only |
- A classic test payload simply pops up an alert box (e.g. a small `<script>alert(1)</script>` in a field); if the alert runs, the field is vulnerable. Attackers replace the harmless alert with cookie-stealing code.
- **Prevention (GfG):** validate input, **encode output** before putting data in HTML/JS/URL, use **safe DOM methods**, apply a **Content Security Policy (CSP)**, sanitise HTML with a trusted library, set `HttpOnly` + `Secure` cookies, keep frameworks updated, do code reviews.

### CSRF (Cross-Site Request Forgery)
- **Definition (GfG):** a vulnerability that **tricks an authenticated user's browser into performing an unintended action** on a site where they are logged in — without their knowledge.
- It abuses two facts: HTTP is stateless, and the browser **automatically attaches the session cookie** to every request to that site.
- **How it works (steps):**
  1. Victim logs in to bank.com; the browser stores the session cookie.
  2. Attacker makes a malicious page or email with a hidden pre-filled request (e.g. a transfer form or image tag pointing at bank.com).
  3. Victim, still logged in, opens that page.
  4. The browser sends the request to bank.com **with the valid cookie**.
  5. bank.com sees a valid session and performs the action (money transfer, email change).
- **Conditions needed (GfG):** a sensitive state-changing action exists; authentication is cookie-based (auto-sent); request parameters are **predictable** (no secret token).
- **Prevention (GfG):**
  1. **CSRF tokens** (best) — a secret random value per session/request, placed in the form and checked by the server. The attacker cannot read or guess it, so forged requests fail.
  2. **SameSite cookie** attribute — `Strict` (strongest), `Lax` (balanced), `None` (needs `Secure`). Stops the cookie from being sent on cross-site requests.
  3. **Re-authentication** for sensitive actions (re-enter password / OTP).
  4. **Check Origin / Referer** headers so only trusted domains are accepted.

### XSS vs CSRF vs SQLi
| Aspect | XSS | CSRF | SQL Injection |
|---|---|---|---|
| Full name | Cross-Site Scripting | Cross-Site Request Forgery | SQL Injection |
| What is injected | Client-side script | A forged request | SQL code |
| JavaScript needed | Yes | No | No |
| Target | Other users' browsers | Victim's logged-in session | Database |
| Needs victim logged in? | No | **Yes** | No |
| Direction | Site → user | User's browser → site | User → database |
| Main fix | Output encoding + CSP | CSRF token + SameSite | Prepared statements |
- One line: **XSS steals/acts in the browser, CSRF rides the user's session, SQLi attacks the database.**

### Securing a web server / e-banking system
- **Transport:** HTTPS/TLS everywhere, HSTS, valid certificate (stops MITM and sniffing).
- **Perimeter:** firewall + **DMZ**, **WAF** (blocks SQLi/XSS), IPS, rate limiting / DDoS protection, load balancer, CDN.
- **App:** input validation + output encoding, parameterised queries, CSRF tokens, secure cookies (`HttpOnly`, `Secure`, `SameSite`), disable directory listing, remove default pages.
- **Access:** strong passwords, **MFA/2FA**, SSH keys, account lockout / fail2ban, non-default ports, least privilege, restrict admin to trusted IPs.
- **Operations:** patch OS/server/frameworks, file-integrity monitoring, logging + monitoring (SIEM), secure off-site backups, regular vulnerability scans and penetration tests.
- In PHP, store passwords **hashed and salted** (e.g. `password_hash()` with bcrypt), never plain or just "encrypted" (not from GfG).
- MCQ: "Password guessing" is **not** listed as a web-**server** attack type in the option set (bank answer); the standard GfG server-attack list is DoS/DDoS, defacement, SSH brute force, XSS, directory traversal, DNS hijacking, MITM, HTTP response splitting.

### Common exam traps & quick MCQ facts
- Best SQLi defence = **prepared / parameterised statements**.
- `' OR '1'='1` style input = classic **login-bypass** SQL injection.
- XSS injects **JavaScript**; CSRF uses **no script**; SQLi uses **SQL**.
- CSRF works only if the victim is **logged in** and the request is **predictable**; token kills it.
- Reflected XSS needs a click; **stored XSS** hits everyone automatically; DOM XSS is client-side.
- `HttpOnly` cookie stops **XSS** cookie theft; `SameSite` cookie stops **CSRF**.
- Directory traversal uses `../` to escape the web root.
- WAF protects against SQLi/XSS at layer 7.
- SQLmap = SQLi tool; Metasploit = exploitation framework (bank answer for "detect via SQLi").
- `addslashes()` alone does not fully stop SQLi.
- Union-based SQLi needs the **same number of columns**.
- Least-privilege DB account limits SQLi damage.

### How to answer the previous questions
- **How to prevent SQL injection / counter-measures / how many ways** → list prepared statements, stored procedures, whitelist validation, ORM, least privilege, generic errors, WAF.
- **What is SQL injection + how it is launched** → definition + the 5 launch steps + login-bypass example.
- **What is XSS and how to fix / prevent** → definition, three types, output encoding + CSP + sanitise + HttpOnly.
- **XSS and CSRF (and prevent)** → define both; CSRF token + SameSite for CSRF, encoding + CSP for XSS.
- **What is CSRF** → forged request from a logged-in browser; token defence.
- **SQLi vs XSS (two differences)** → use the comparison table (target DB vs browser; SQL vs JavaScript).
- **Different types of web application attacks** → the attack-type table.
- **Secure an e-banking web server / steps to secure a web server / tools & technology** → the "Securing a web server" checklist.
- **Session hijacking + encrypt username/password in PHP** → session hijacking (see Network Attacks); in PHP use `password_hash()`/bcrypt and HTTPS.
- **A database can be hacked by** → all of the given options.
- **Which is not a web server attack type** → password guessing (pick the odd one in the options).
- **Tool to detect/delete vulnerability via SQLi** → detect: Metasploit/SQLmap; "delete" is not a real tool function.

*Source (GfG): SQL injection, XSS, CSRF, XSS vs CSRF, XSS vs SQL injection, Web server and its types of attacks, Threat vulnerability risk exploit — https://www.geeksforgeeks.org/sql/sql-injection/ , https://www.geeksforgeeks.org/ethical-hacking/what-is-cross-site-scripting-xss/ , https://www.geeksforgeeks.org/ethical-hacking/what-is-cross-site-request-forgery-csrf/ , https://www.geeksforgeeks.org/difference-between-xss-and-csrf/ , https://www.geeksforgeeks.org/ethical-hacking/difference-between-xss-and-sql-injection/ , https://www.geeksforgeeks.org/web-server-and-its-types-of-attacks/ , https://www.geeksforgeeks.org/computer-networks/threat-vulnerability-risk-and-exploit/. The PHP password-hashing advice is (not from GfG).*

**Previous MCQ questions:**
- **How can we prevent SQL Injection Attack?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **Which of the following is not a web server attack type?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*
- **How can we prevent SQL Injection Attack?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)]*
- **A database can be hacked by-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 110 (ET: N/A)]*
- **Which tool could be used for detecting vulnerability through SQL injection?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)]*
- **Which tool could be used for deleting vulnerability through SQL Injection?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*

**Previous Written questions:**
- **Describe the SQL Injection and Cross-Site Scripting (XSS) web security threats and suggest preventive measures for each.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*
- **Explain the vulnerability of SQL Injection. How can it be prevented?** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **What is Cross site script and SQL injection?** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1333 (ET: BUET)]*
- **What is CSRF attack?** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1333 (ET: BUET)]*
- **What is CSRF and XSS?** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1361 (ET: BUET)]*
- **What is SQL Injection? How to Prevent against SQL Injection Attacks?** *[RAKUB Programmer (PO) 12.10.2021 compact it 853-854 (ET: N/A)], [RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 857 (ET: N/A)], [Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1439 (ET: BUET)]*
- **(b) Explain XSS and CSRF (how do you prevent these attacks).** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 415 (ET: BUET)]*
- **Your bank wants to secure an e-banking online system and wants to configure a web server in your data center. What kind of tools and technology do you use for this?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 309 (ET: BIBM)]*
- **What is SQL Injection attack? How it launched?** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 588 (ET: BUET)]*
- **Write the difference types of Web application attacks?** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 595 (ET: N/A)]*
- **Write two differences between SQL Injection and cross site scripting (XSS).** *[BICIC Assistant Programmer 2022 compact it 630 (ET: BUET)]*
- **What is SQL injection? How to prevent it?** *[SPCB Sub-Assistant Programmer 2022 compact it 738 (ET: N/A)]*
- **What is Cross site script XSS and how can fix it?** *[SPCB Sub-Assistant Programmer 2022 compact it 738 (ET: N/A)]*
- **Write down the counter measure of SQL injection attack.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 753 (ET: N/A)]*
- **What is SQL Injection? How can we protect web Application from SQL Injection attack?** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 874 (ET: N/A)]*
- **What is SQL injection? How many ways to prevent it?** *[Bangladesh Television Assistant Programmer 2019 compact it 1064 (ET: N/A)]*
- **(খ) Cross Site Scripting (XSS) বলতে কী বোঝায়? এর হাত থেকে রক্ষা পাওয়ার পদ্ধতিগুলো লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1090 (ET: N/A)]*
- **What is session hijacking and how to encrypt username and password in PHP?** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1227-1228 (ET: N/A)]*
- **What are the important steps to secure a web server?** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1228 (ET: N/A)]*

## Cryptography Basics (Encryption, Symmetric/Asymmetric, Ciphers, DES/AES) (5, 19)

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

![Symmetric encryption: Bob's message Hello Alice is encrypted into the ciphertext 6EB6957008E03CE4 and decrypted back to Hello Alice by Alice, with one secret key feeding both the encrypt and the decrypt box](images/confidentiality-gfg.webp)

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

![DES structure: 64-bit plaintext goes through an Initial Permutation, then 16 rounds each fed a 48-bit subkey K1 to K16, then a 32-bit swap and the Inverse Initial Permutation to give the 64-bit ciphertext, while the 64-bit key passes through Permuted Choice 1, left circular shifts and Permuted Choice 2 to produce each subkey](images/des-overview-gfg.webp)

![One DES round in detail: the right half goes through an Expansion Permutation from 32 to 48 bits, is XORed with the 48-bit round key, passes through 8 S-boxes back down to 32 bits and a P-box transposition, and is then XORed with the left half; the key halves are left-shifted and passed through a Contraction Permutation to make the round key](images/des-rounds-gfg.webp)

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

## SSL/TLS, HTTPS, Secure Protocols (SSH, SFTP, SCP, 802.1x) (10, 12)

### What is SSL/TLS?
- **Simple idea:** SSL/TLS builds a **private, locked tunnel** between your browser and a website, so nobody in the middle can read or change the data.
- **SSL (Secure Sockets Layer)** is an Internet security protocol that **encrypts data** between two devices. Made by **Netscape (1995)**. **TLS (Transport Layer Security)** is its newer, secure version, standardised by the **IETF**. People still say "SSL" as a common name.
- **Full forms:** SSL = Secure Sockets Layer, TLS = Transport Layer Security (the question spells it "TSL" by mistake).
- **Where it sits:** between the application layer (HTTP, SMTP, FTP) and the transport layer (TCP). HTTP + TLS = HTTPS (not from GfG wording).
- **Real-life analogy:** sending a letter in a sealed, tamper-proof envelope whose seal shows the sender's ID card (certificate).

#### The three main operations (MCQ: "main operation of SSL/TLS")
| Job | Meaning | How |
|---|---|---|
| **Encryption** | Data becomes unreadable to outsiders | Symmetric session key (AES) |
| **Authentication** | Proves the server (and maybe the client) is real | Digital certificate signed by a CA, checked in the handshake |
| **Data integrity** | Detects any change on the way | MAC / digital signatures |
- So the correct option for "main operation" is usually **all of the above** (encryption + authentication + integrity).

![The SSL/TLS handshake in four phases: phase 1 Client Hello and Server Hello establish the connection, phase 2 the server sends its certificate and key exchange, phase 3 the client sends its certificate and key exchange, phase 4 Change Cipher Spec and Handshake Finished end the handshake](images/ssl-handshake-gfg.webp)

*The handshake that happens before a single byte of your data moves. **Phase 1 — Client Hello / Server Hello:** the two sides agree the **TLS version, the cipher suite and random values**. **Phase 2 — server authentication:** the server sends its **X.509 certificate**, which the client checks against a trusted **Certificate Authority** — this is the step that proves the server is who it claims and stops a man-in-the-middle. **Phase 3 — key exchange:** a **pre-master secret** is exchanged using the server's **public key** (or Diffie-Hellman), and both sides independently derive the same **session keys**; client certificates are optional and rare. **Phase 4 — Change Cipher Spec / Finished:** everything after this point is **symmetrically encrypted**. The pattern to carry away: **asymmetric crypto is used only to agree the key, then fast symmetric crypto carries the data**. HTTPS is just HTTP inside this, on **port 443**. (Diagram: GeeksforGeeks, "Secure Socket Layer (SSL)".)*
The handshake ends with both sides sharing a symmetric session key.

### SSL protocols (layers inside SSL)
| Sub-protocol | Job |
|---|---|
| **Record Protocol** | Splits (fragments) data, adds a **MAC**, encrypts it, adds the SSL header — gives confidentiality + integrity |
| **Handshake Protocol** | Hello messages, server certificate/key, client certificate/key, change cipher spec — sets up the session |
| **Change Cipher Spec** | A **1-byte** message that switches on the agreed cipher parameters |
| **Alert Protocol** | Level 1 = **warning** (non-critical, e.g. expired certificate); Level 2 = **fatal** (connection closed) |

#### Handshake in 4 phases (GfG)
1. **Phase 1:** client and server exchange hello packets → agree protocol version, session ID, cipher suite.
2. **Phase 2:** server sends its **certificate** and server-key-exchange, ends with server hello done.
3. **Phase 3:** client replies with its certificate (if asked) and client-key-exchange.
4. **Phase 4:** **Change Cipher Spec** is sent, checks are done, handshake ends.

### Versions
| Version | Year | Note |
|---|---|---|
| SSL 1 | — | Never released |
| SSL 2 | 1995 | First public release |
| SSL 3 | 1996 | Last SSL version (MCQ: "SSL's final version was SSL 4.0" is the **false** statement; there was never SSL 4.0) |
| TLS 1.0 | 1999 | SSL's successor |
| TLS 1.1 | 2006 | Small fixes |
| TLS 1.2 | 2008 | Widely used |
| TLS 1.3 | 2018 | Modern, faster, uses ECDHE |

### TLS handshake (6 steps)
1. **ClientHello** – client lists the TLS versions and cipher suites it supports.
2. **ServerHello** – server picks a cipher suite and sends its **digital certificate**.
3. **Authentication** – client checks the certificate (trusted CA, valid date, right domain).
4. **Key exchange** – both sides agree on a premaster/shared secret.
5. **Session keys** – both compute the same **symmetric session key**.
6. **Secure communication** – all data is encrypted with the session key.
- **Key exchange types:** **RSA** (client encrypts premaster secret with server's public key; **no forward secrecy**), **Diffie-Hellman** (both compute the key, nothing sent directly), **ECDHE** (temporary/ephemeral keys → **forward secrecy**, used in TLS 1.3).
- **Cipher suite** = key exchange + bulk encryption + message authentication algorithms (e.g. ECDHE + AES-GCM + SHA-256).
- Why both asymmetric and symmetric? Asymmetric is slow but solves key sharing; symmetric is fast for bulk data → **hybrid**.
- **Handshake failures:** expired/invalid certificate, version mismatch, no common cipher suite.

#### Handshake components (GfG)
| Component | Function |
|---|---|
| Client | Device starting the connection (browser) |
| Server | Machine hosting the site/service |
| Digital certificate | Issued by a CA to prove the server's identity |
| Cipher suite | Set of algorithms both agree on |
| Session key | Symmetric key that encrypts the actual data |

### SSL certificates
- Features: encryption, authentication, integrity, non-repudiation, public-key cryptography, session resumption.
- **Types:** single-domain, **wildcard** (`*.example.com` covers sub-domains), multi-domain (SAN).
- **Validation levels:** **DV** (domain ownership only), **OV** (organisation checked), **EV** (strict checks; highest trust).

### SSL vs TLS
| | SSL | TLS |
|---|---|---|
| Developer | Netscape | IETF |
| Status | Deprecated, insecure | Current standard |
| Versions | 2.0, 3.0 | 1.0–1.3 |
| Security | Weaker algorithms | Stronger, better MAC (HMAC), forward secrecy |
| Use today | None (name survives) | HTTPS, secure APIs, SMTPS/IMAPS/POP3S |

### HTTP vs HTTPS
| Feature | HTTP | HTTPS |
|---|---|---|
| Data | Plain text | Encrypted (TLS/SSL) |
| Port | **80** | **443** |
| Indicator | "Not secure" | Padlock |
| Certificate | Not needed | Needed (from a CA) |
| Layer of security | None | TLS below HTTP |
| Speed | Slightly faster | Tiny extra cost for the handshake |
| Use | Public non-sensitive pages | Login, payment |
| Full form | HyperText Transfer Protocol | HyperText Transfer Protocol **Secure** |
- HTTPS advantages: protects data in transit, defends MITM/phishing, gives trust and better SEO. Disadvantages: certificate cost, extra CPU work, caching limits, misconfiguration.
- **Least secure** protocol among choices = HTTP. HTTPS is secure and works with a certificate from a CA.

#### How HTTPS protects a website (block diagram)
```
 Browser                                   Web server
 -------                                   ----------
 1. https://bank.com  ------ ClientHello ----->
                      <---- ServerHello + Certificate (public key, signed by CA)
 2. Check certificate with CA list in browser
 3. Key exchange (ECDHE)  <------------------>  both get the same session key
 4. GET /login  ===== AES-encrypted tunnel =====>  decrypt, process
                <===== encrypted response =======
 Attacker on Wi-Fi sees only random bytes; any change breaks the MAC.
```
- Protection gained: **confidentiality** (sniffer cannot read passwords), **integrity** (no silent change), **server authentication** (fake site has no valid certificate).

### If the private key is stolen
- If an attacker steals a site's **private key** and stays unseen, they can **decrypt captured traffic** (especially sessions that used RSA key exchange, i.e. without forward secrecy) and **impersonate the site** in a MITM attack, because they can now complete the handshake as the real server. Fix: **revoke** the certificate, issue a new key pair, use ECDHE (forward secrecy), store keys in an HSM. (Reasoning not from GfG; forward secrecy point is from GfG's ECDHE note.)

### Public CA and IP addresses (bank answer, not from GfG)
- A public CA can issue a certificate only for a **public (routable) IP**, never for a **private** one. Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.
- So 1.1.1.1, 8.8.4.1, 8.8.8.8 = **Yes**; 192.168.10.2, 172.16.8.1, 10.0.0.1 = **No**.

### SSH (Secure Shell)
- Secure protocol to **log in to a remote computer, run commands and transfer files** over an insecure network. Default port **TCP 22** (can be changed).
- Uses all three crypto tools: **asymmetric** (public/private key for authentication and key exchange), **symmetric** (session encryption), **hashing** (integrity).
- Protects against IP spoofing, IP source routing, DNS spoofing and connection hijacking.
- Supports file transfer through **SCP** and **SFTP**.
- **Clients:** Linux/macOS built-in `ssh`; Windows **PuTTY**; Android JuiceSSH.

```bash
sudo apt install openssh-server        # install SSH server (Ubuntu)
ssh admin@192.168.1.10                 # log in to remote host on port 22
ssh -p 2222 admin@192.168.1.10         # use a custom port
ssh-keygen -t ed25519                  # make a key pair for key-based login
scp report.pdf admin@192.168.1.10:/tmp/   # secure copy a file
sftp admin@192.168.1.10                # interactive secure file transfer
```
- Line by line: install server; connect as user `admin`; `-p` changes the port; `ssh-keygen` creates a public/private key pair (public key goes to the server's `~/.ssh/authorized_keys`); `scp` copies over SSH; `sftp` opens a secure FTP-like shell. (Commands partly from GfG SSH/Telnet page; scp/sftp/keygen lines not from GfG.)

#### SSH vs Telnet (GfG)
| Feature | SSH | Telnet |
|---|---|---|
| Security | Encrypted, confidentiality + integrity | Plain text, easy to sniff |
| Authentication | Password or public key | Basic, unencrypted |
| Default port | **22** | **23** |
| File transfer | SCP / SFTP | None |
| Status | Modern standard | Obsolete |

### SFTP, SCP, FTP, FTPS
- **SFTP** (SSH File Transfer Protocol) — encrypts **all data and commands**, runs over SSH, port **22**, adds a **MAC to every packet**, supports password or public-key login. Clients: WinSCP, FileZilla, Cyberduck.
- SFTP advantages: fast for large files in one session, strong security, server identity check. Disadvantages: setup complexity (key management), misconfiguration risk.

| Protocol | Secure? | Runs over | Port | Note |
|---|---|---|---|---|
| FTP | No (plain text) | TCP | 20/21 | Passwords visible |
| TFTP | No | UDP | 69 | No login at all (not from GfG) |
| FTPS | Yes | FTP + TLS | 990/21 | (not from GfG) |
| **SFTP** | Yes | SSH | 22 | File manager features |
| **SCP** | Yes | SSH | 22 | Simple fast copy (not from GfG) |

### IEEE 802.1X — port-based authentication
- A **port-based network access control** standard that uses **EAP** (Extensible Authentication Protocol).
- **Three parties:** **Supplicant** (laptop/phone asking to join), **Authenticator** (switch or wireless AP/WLAN controller), **Authentication server** (usually **RADIUS**).
- Steps: device plugs in → switch port is **unauthorized** (only 802.1X/EAP traffic allowed) → supplicant sends credentials/certificate → authenticator forwards to RADIUS → if valid, port becomes **authorized** and normal traffic flows.
- EAP variants: LEAP, EAP-FAST, PEAP, **EAP-TLS** (certificate-based, strongest). Used by WPA2/WPA3-**Enterprise**.

### Secure protocols (bank MCQ facts, not from GfG)
| Need | Answer |
|---|---|
| Secure file transfer | **SFTP** |
| Secure Telnet replacement | **SSH** |
| Most secure for router config copy | **SCP** |
| Port-based authentication | **IEEE 802.1x** |
| Secure email in transit | **TLS** |
| Network-level encryption | **IPsec** (HTTPS/TLS is above the network layer) |
| Secure web | HTTPS (443) |
| Secure remote access to whole network | VPN (IPsec / SSL VPN) |
- Secure client to a remote server: an **SSH client** (e.g. PuTTY, OpenSSH), port 22. Telnet (port 23) sends passwords in plain text.

#### Secure protocol ↔ insecure protocol (quick map, not from GfG)
| Insecure | Secure replacement |
|---|---|
| HTTP (80) | HTTPS (443) |
| Telnet (23) | SSH (22) |
| FTP (21) | SFTP (22) / FTPS (990) |
| SMTP (25) | SMTPS (465) / STARTTLS (587) |
| POP3 (110) | POP3S (995) |
| IMAP (143) | IMAPS (993) |
| LDAP (389) | LDAPS (636) |
| SNMPv1/v2 | SNMPv3 |

### Securing client ↔ database communication
1. Turn on **TLS/SSL** in the database server (e.g. MySQL `require_secure_transport=ON`, SQL Server "Force Encryption") with a CA-signed certificate.
2. Client connects with **SSL mode = verify-full / verify-ca** so it checks the server certificate.
3. Optionally use **client certificates** (mutual TLS).
4. Put the DB in a private subnet; allow only the app server IP in the **firewall**; or use an **SSH tunnel / VPN**.
5. Use least-privilege DB accounts, strong passwords, and audit logging.
(Steps are not from GfG.)

### Common exam traps & quick MCQ facts
- SSL by **Netscape**, TLS by **IETF**; there is **no SSL 4.0**.
- HTTPS port **443**, HTTP **80**, SSH/SFTP/SCP **22**, Telnet **23**, FTP **20/21**.
- HTTPS = HyperText Transfer Protocol **Secure**.
- SSL/TLS main jobs: encryption + authentication + integrity.
- Change Cipher Spec message is **1 byte**.
- Alert level 1 = warning, level 2 = fatal.
- Record protocol = fragment + MAC + encrypt + header.
- RSA key exchange has **no forward secrecy**; **ECDHE** gives forward secrecy.
- TLS uses **asymmetric** for the handshake, **symmetric** for the data.
- **IPsec** = network-layer encryption; TLS = transport/session level.
- **802.1X** = port-based authentication: supplicant, authenticator, authentication server (RADIUS).
- Public CAs do not sign certificates for private IPs (10.x, 172.16–31.x, 192.168.x).
- EV certificate = strongest validation; wildcard covers sub-domains.

### How to answer the previous questions
- **False statement about SSL** → look for "SSL 4.0" or "SSL is not deprecated" style options.
- **Main operation of SSL/TLS** → encryption, authentication, integrity (all of the above).
- **Least strong security protocol** → HTTP (or Telnet/FTP if those are the options).
- **Network-level encryption protocol** → IPsec.
- **What does HTTPS mean** → HyperText Transfer Protocol Secure (HTTP over TLS, port 443).
- **Secure file transfer** → SFTP; **port authentication standard** → IEEE 802.1X; **secure Telnet** → SSH; **most secure for device configs** → SCP; **secure connection method** → SSH/HTTPS/SFTP type option.
- **What is SSL / SSL, TLS, HTTPS** → definition, three jobs, four sub-protocols, handshake, versions table, SSL vs TLS, HTTP vs HTTPS.
- **Which client to connect securely to a remote server** → SSH client (PuTTY/OpenSSH) on port 22.
- **Secure client ↔ database communication** → the 5-step list above.
- **HTTP vs HTTPS / which is more secure (Bangla)** → comparison table; HTTPS is better because of TLS encryption + certificate.
- **Stolen private key, undetected** → decrypt recorded traffic (no forward secrecy) and impersonate the site; fix with revoke + new key + ECDHE.
- **Full form SSL / TSL** → Secure Sockets Layer / Transport Layer Security.
- **Which IP can get a public CA SSL certificate** → public IP = Yes, private IP = No.
- **How HTTPS protects a website (block diagram)** → the ASCII block diagram + three protections.
- **Threat vs vulnerability vs risk + SSL and TLS** → threat/vulnerability/risk from the Cyber Crime topic, then SSL vs TLS table here.

*Source (GfG): Secure Socket Layer, HTTP vs HTTPS, SSL/TLS handshake, SSH vs Telnet, SFTP, SSH command, Wireless security (802.1X/EAP) — https://www.geeksforgeeks.org/computer-networks/secure-socket-layer-ssl/ , https://www.geeksforgeeks.org/computer-networks/difference-between-http-and-https-2/ , https://www.geeksforgeeks.org/computer-networks/what-is-ssl-tls-handshake/ , https://www.geeksforgeeks.org/computer-networks/difference-ssh-telnet/ , https://www.geeksforgeeks.org/computer-networks/sftp-file-transfer-protocol/ , https://www.geeksforgeeks.org/linux-unix/ssh-command-in-linux-with-examples/ , https://www.geeksforgeeks.org/computer-networks/wireless-security-set-1/. The secure-protocol tables, port map, DB-connection steps, private-key-theft reasoning, public-CA/IP note, FTPS/SCP/TFTP details and the RADIUS port-state details are (not from GfG).*

**Previous MCQ questions:**
- **Which of the following statements is false with respect to SSL?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)]*
- **What is/are the main operation of SSL/TLS?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 176 (ET: N/A)]*
- **Which of the items listed below is the least strong security protocol?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*
- **Which protocol in data encryption of Network level?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*
- **What does https mean?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)]*
- **Which of the following is a secure way to transfer files from one device to another?** *[Pubali Bank Limited Officer (IT) 2012 compact it 262 (ET: N/A)]*
- **Which of the following standards provides port authentication?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*
- **Which of the following protocols has similar functionality to Telnet but operates more securely than Telnet?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*
- **Which of the following protocols is the MOST secure for transferring network device configurations?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*
- **Which of the following connections methods is considered secure?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*

**Previous Written questions:**
- **What is SSL?** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*, *[BREB Assistant Hardware & Network Engineer 2019 compact it 1124 (ET: BREB)]*
- **Which client is used to security cannot to a remote server?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*
- **Ensure secure communication between a client application and the database server.** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 314 (ET: N/A)]*
- **Difference between HTTP and HTTPs.** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 398 (ET: BUET)]*
- **(গ) HTTP ও HTTPS প্রোটোকলের মধ্যে সুরক্ষার দিক থেকে কোনটি কার্যকর?** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **Write down the basic differences of the following:**
- **What is SSL, TLS, and HTTPs?** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 594 (ET: N/A)]*
- **Attacker steals private key of website that uses transport layer security and remains undetected what can be done with private key?** *[Combined Bank Assistant Programmer 09.06.2023 compact it 493 (ET: N/A)]*
- **(a) Write the full form of those: (i) SSL (ii) TSL** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 819 (ET: BUET)]*
- **(b) Which IP address may have secured via SSL and publicly by the Certificate Authority(CA). If secured Write Yes or otherwise No.** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 819 (ET: BUET)]*
- **HTTPs কীভাবে একটি Website-এর সুরক্ষা দেয়? ব্লক ডায়াফ্রামের মাধ্যমে উত্তর দিন।** *[40th BCS 2020 compact it 971 (ET: BPSC)]*
- **What is the difference among threat, vulnerability and risk? Explain SSL and TLS.** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1050 (ET: BUET)]*

## Cyber Crime, Cyber Threats, Vulnerability & Cyber Ethics (4, 11)

### Cyber crime
- **Simple idea:** a crime where a **computer or the Internet is the weapon, the target, or both**.
- **Definition (GfG):** cyber crime = illegal activity using computers, networks or digital technology to **steal data, commit fraud, disrupt systems or spread malware**.
- **Real-life analogy:** a normal thief breaks a lock; a cyber thief breaks a password. The bank vault becomes a database.
- Hard to catch because of **cross-border networks and anonymous tools** (VPN/proxy), under-reporting and weak laws.

![Major cyber attacks listed with one-line descriptions: malware attacks damage the system, phishing attacks steal information with fake messages, ransomware locks data for money, DDoS attacks flood with traffic, SQL injection misuses database commands, and zero-day exploits use unknown weaknesses](images/cyber-attacks-types-gfg.webp)

*The commonest cyber crimes, each with what it actually does. Keep the **two legal categories** separate in your head: **crimes against the computer itself** — malware, DDoS, SQL injection, zero-day exploits, hacking — where the machine is the **target**; and **traditional crimes committed through a computer** — fraud, phishing, extortion, stalking, espionage — where the machine is only the **tool**. Phishing and ransomware straddle both, which is why they dominate real cases. A **zero-day** deserves its own note: it exploits a flaw the vendor **does not yet know about**, so no patch exists and signature-based antivirus cannot recognise it — the reason behaviour-based detection matters. In Bangladesh these are prosecuted under the **Cyber Security Act 2023** (which replaced the Digital Security Act 2018). (Diagram: GeeksforGeeks, "Types of Cyber Attacks".)*
The two branches separate crimes against computers from ordinary crimes done through computers.

### Types of cyber crime (GfG)
#### A. Attacks on computer systems and networks
| Type | Short meaning | Example |
|---|---|---|
| Malware attack | Virus, worm, Trojan, ransomware damage or steal | WannaCry encrypts files |
| DoS / DDoS | Flood a server so real users cannot use it | Botnet floods a bank website |
| Phishing | Fake mail/site steals passwords | "Your account is locked, click here" |
| Botnet | Army of infected devices controlled together | Mirai IoT botnet |
| Exploit | Use a software bug to break in | Unpatched server taken over |

#### B. Internet-facilitated traditional crimes
| Type | Short meaning |
|---|---|
| Cyber terrorism | Attacks on infrastructure (power, water) to create fear |
| Cyber extortion | Ransomware / threats to leak data unless paid |
| Cyber warfare | State-sponsored attacks on another country |
| Internet fraud | Online scams, fake shops, lottery scams |
| Cyberstalking / harassment | Repeated online threats or tracking |
| Financial fraud | Card fraud, mobile-banking fraud |
| Corporate espionage | Stealing business secrets |

#### Extra names for "write 8 cyber crimes" (not from GfG)
- Hacking, identity theft, credit-card fraud, cyberbullying, child pornography, software piracy, online defamation, spamming, email spoofing, salami attack, data diddling, logic bomb.

### Challenges and impact
- **Challenges (GfG):** low awareness, criminal anonymity (VPN/proxy), under-reporting, advanced attack methods, weak enforcement and penalties.
- **Impact:** money loss, data breach, downtime, reputation damage, legal/compliance fines, loss of customer trust.

### How to prevent cyber crime (steps)
| # | Step | Why |
|---|---|---|
| 1 | Strong, unique passwords | Stops guessing and reuse attacks |
| 2 | Updated antivirus | Detects malware |
| 3 | **MFA / 2FA** | Stolen password alone is not enough |
| 4 | Regular patches and updates | Closes known vulnerabilities |
| 5 | Encrypted connection on public Wi-Fi (VPN/HTTPS) | Stops sniffing |
| 6 | Care with email links and attachments | Stops phishing and malware |
| 7 | Backups (offline) | Recovery from ransomware (not from GfG) |
| 8 | Awareness training | Humans are the weakest link (not from GfG) |
| 9 | Firewall + IDS/IPS | Blocks and detects attacks (not from GfG) |
| 10 | Strong cyber laws and quick reporting | Deterrence (not from GfG) |
- **Reporting:** contact law enforcement with saved evidence (logs, screenshots, emails, transaction records). GfG examples: FBI IC3 (USA), Europol (EU). In Bangladesh (not from GfG) cases go to police cyber units (CID/CTTC cyber crime units) and are handled under the Cyber Security / Cyber Protection law; BGD e-GOV CIRT handles incidents.

### Cyber space and cyber threats
- **Cyber space** = the online world of networks, computers, devices and data where people communicate and do business (definition not from GfG).
- **Cyber security threat (GfG):** an action by an attacker with bad intent to steal data, cause damage or disrupt systems.

#### Top 10 cyber threats (GfG 2025 list) with prevention
| # | Threat | Prevention |
|---|---|---|
| 1 | Phishing | Email filtering, MFA, awareness training |
| 2 | Social engineering (75%+ of targeted attacks start by email) | Training, Zero Trust, behaviour analytics |
| 3 | SQL injection | Parameterised queries, WAF, pen testing |
| 4 | Cloud vulnerabilities | Encryption, identity management, CASB |
| 5 | IoT attacks | Segment IoT networks, monitoring |
| 6 | Poor data management | DLP, backups, access control |
| 7 | DDoS | DDoS detection, IPS, rate limiting |
| 8 | Ransomware (avg. 21 days downtime) | Offline backups, detection tools |
| 9 | Mobile device attacks | MDM, endpoint protection, encryption |
| 10 | Third-party / supply-chain | Vendor assessments, access controls |
- Also insider threats, zero-day exploits, MITM, password attacks.

### Why is cyber security important?
- Keeps **CIA** (confidentiality, integrity, availability) of data.
- Prevents money loss and downtime; protects customer trust and reputation.
- Needed for laws and regulations (e.g. bank guidelines).
- Society now runs on digital services (banking, power, health) → attacks hurt everyone.

#### Cyber security measures (answer list)
- **Technical:** firewall, IDS/IPS, antivirus/EDR, encryption, MFA, patching, backups, WAF, network segmentation, SIEM monitoring.
- **Organisational:** security policy, least privilege, training, incident-response plan, audits, vendor checks.
- **Physical:** locked server rooms, CCTV, access cards.

### Threat, vulnerability, risk, exploit
| Term | Meaning (GfG) | Examples |
|---|---|---|
| **Threat** | Any entity, event or condition that can damage systems | Malware, DDoS, insider, fire, flood |
| **Vulnerability** | A **weakness** in software, hardware, network, OS or process | Buffer overflow, default password, open port, missing patch |
| **Exploit** | Code/technique that **abuses** a vulnerability | Crafted request, SQLi payload |
| **Risk** | Chance that a threat exploits a vulnerability **and** the damage | "High risk of data theft" |
- **Formula (GfG): Risk = Likelihood × Impact.**
- **Worked example 1:** likelihood 4 (out of 5), impact 5 → risk score **20** = critical. **Worked example 2:** likelihood 2, impact 3 → **6** = low/medium. (Numbers not from GfG; formula is.)
- Risk levels: **low** (hard to exploit, small impact), **medium**, **high** (easy, big impact), **critical** (public, reliable exploit, severe).
- **Types of vulnerability (GfG):** software (SQLi, XSS, buffer overflow), configuration (default credentials, open ports), OS (missing updates), network (unencrypted protocols, weak Wi-Fi).
- **Types of exploit:** remote, local, privilege escalation, web-app, memory-corruption.
- **Example A:** outdated web server (vulnerability) + attackers scanning (threat) + crafted request (exploit) = risk of full server control.
- **Example B:** weak password without MFA (vulnerability) + brute-force bot (threat) + automated logins (exploit) = risk of email takeover.

```
 Threat ---uses---> Exploit ---abuses---> Vulnerability ===> Risk (Likelihood x Impact)
```

### Ethical hacking and hat colours
- Hacking a system **with permission only to find bugs** = **ethical hacking**; the person is a **white-hat hacker** (MCQ). "Hackers who find bugs and vulnerabilities" = white hat / ethical hackers (bug bounty hunters).
- Black hat = criminal; grey hat = no permission but no bad intent (details in the Phishing & Hackers topic).

### Insider risk (bank question)
- Statement: "Employees cause the most risk of fraud and computer compromise." → **Agree (mostly).**
- Justify: staff already have **access and trust**; mistakes (weak passwords, phishing clicks, misconfiguration) and misuse (fraud, data theft) bypass the firewall; GfG lists **insider threats** (privilege misuse, data leakage, credential sharing) as a main threat type.
- Controls: least privilege, **separation of duties**, maker-checker in banking, logging and audit, job rotation, mandatory leave, DLP, training, quick revoke on exit (controls not from GfG).

### Cyber threat intelligence (CTI)
- A database/feed of current threats: **IoCs** (bad IPs, domains, URLs, file hashes), **TTPs** (attacker methods, e.g. MITRE ATT&CK), exploited vulnerabilities and attacker profiles.
- Corporate use: block known-bad indicators on firewall/proxy/email gateway, feed the SIEM/IDS to raise alerts, prioritise patching of actively exploited CVEs, faster incident response. (Not from GfG; from the bank answer.)

### Cyber ethics
- **Cyber ethics (GfG)** = moral principles that guide people and organisations in using IT responsibly, legally and respectfully. MCQ: "investigating moral conduct concerning the digital media landscape" = **cyber ethics**.
| Principle | Example (GfG) |
|---|---|
| Privacy | Strong privacy settings on social media |
| Integrity | Bank transaction records cannot be changed without authorisation |
| Accountability | Employee actions on the network are logged and audited |
| Security | Antivirus blocks malware |
| Access | Accessible websites for people with disabilities |
| Digital responsibility | Give credit when using others' content |
- Ethical issues: cyberbullying, digital piracy, privacy violations, identity theft, misinformation.
- Benefits: trust, data protection, fewer legal risks, better digital citizenship.

### Other MCQ facts (not from GfG)
- **Copyright** protects original works, intellectual property and software.
- **Cyberchondria** = excessive health anxiety caused by searching symptoms online.
- **Bangladesh Bank heist (Feb 2016):** about US$81 million stolen via fake SWIFT messages; the governor engaged **World Informatix Cyber Security** (bank answer) for incident response.

### Banking security measures (essay outline, not from GfG)
1. **Strong authentication:** MFA/OTP, biometrics, device binding.
2. **Encryption:** TLS for all channels, encrypted databases and backups, HSM for card keys.
3. **Fraud monitoring:** real-time transaction analytics, limits, alerts by SMS.
4. **Network defence:** firewall, DMZ, IDS/IPS, WAF, segmentation, DDoS protection.
5. **Secure apps:** secure coding, pen tests, code signing, session timeout.
6. **People and process:** staff training, maker-checker, least privilege, audit logs, incident response, compliance with Bangladesh Bank ICT guideline.

### Common exam traps & quick MCQ facts
- Vulnerability = **weakness**; threat = **danger**; exploit = **tool/method**; risk = **probability × impact**.
- White hat = permission; black hat = criminal; grey hat = in-between.
- Cyber ethics = moral conduct in digital world.
- Cyberchondria is about online health searching, not a malware.
- Insider threat is often the largest risk because insiders bypass perimeter defences.
- IoC = Indicator of Compromise (hash, IP, domain).
- DDoS attacks **availability**; data theft attacks **confidentiality**; tampering attacks **integrity**.
- Botnet = network of infected "zombie" machines.
- Cyber terrorism targets critical infrastructure to cause fear.
- Bangladesh Bank heist used the **SWIFT** network (Feb 2016).

### How to answer the previous questions
- **Bangladesh Bank heist responder** → World Informatix Cyber Security.
- **Moral conduct in digital media** → cyber ethics (+ principles table).
- **Hackers who find bugs / hacking only to find bugs** → white-hat (ethical) hacker / ethical hacking.
- **Reason for cyberchondria** → excessive online searching about health symptoms.
- **Banking security measures essay** → 6-point outline above.
- **Types of cyber crime (Bangla)** → two categories + both tables; end with prevention.
- **Why cyber security, threats, measures** → "Why important" + top-10 threat table + measures list.
- **What is cybercrime + prevention steps (Bangla)** → definition + prevention table.
- **What is cyber space + threats / write cyber security threats** → cyber-space definition + top-10 list.
- **What is vulnerability** → GfG definition + four types + example.
- **CTI database + corporate use** → CTI section.
- **8 cyber crimes + 6 ways to stop them** → table A + table B + extra list; 6 ways from the prevention table.
- **Employees cause most risk – agree?** → insider-risk section (agree + justification + controls).

*Source (GfG): Cyber crime, Threat vulnerability risk and exploit, White/Gray/Black hat hackers, Cybersecurity threats 2025, Cyberethics — https://www.geeksforgeeks.org/cyber-crime/ , https://www.geeksforgeeks.org/computer-networks/threat-vulnerability-risk-and-exploit/ , https://www.geeksforgeeks.org/computer-networks/what-are-white-hat-gray-hat-and-black-hat-hackers/ , https://www.geeksforgeeks.org/blogs/cybersecurity-threats/ , https://www.geeksforgeeks.org/computer-networks/what-is-cyberethics/. Copyright, cyberchondria, CTI database, Bangladesh Bank heist details, Bangladesh reporting bodies, extra crime names, banking-security outline, numeric risk examples and insider controls are (not from GfG).*

**Previous MCQ questions:**
- **The Bangladesh Bank robbery, also known as the Bangladesh bank cyber heist, was a theft that took place in February 2016. The governor of the central bank engaged ________ to lead the security incident response, vulnerability assessment and remediation.** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*
- **Which of the following describes investigating moral conduct concerning the digital media landscape?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **What are hackers who find bugs and vulnerabilities called?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **Which one of the following is the reason for “Cyberchondria”?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*

**Previous Written questions:**
- **Focus Witting: Banking Security (English) [Discuss the key security measures used in modern banking applications to protect customer data and prevent fraud.]** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 229]]*
- **সাইবার অপরাধের প্রকারভেদ পরিবেশের স্থায়িত্ব বর্ণনা করুন।** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **Why is cyber security important? What are the common types of cyber threats? Explain cyber security measures.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **Hacking a system without cracking the system, only for finding bugs and vulgarities is called?** *[BCC Assistant Programmer 11.11.2023 compact it 545 (ET: N/A)]*
- **What is Cybercrime? Cybercrime রোধে প্রয়োজনীয় পদক্ষেপ গুলো লিখ।** *[NPCBL Junior Assistant Manager (ICT) 2022 compact it 642 (ET: BUET)]*
- **What is Cyber space? Write some threats of cyber space.** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*
- **Write the cyber security threats.** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*
- **What is Vulnerability?** *[BKSP Assistant Programmer 03.12.2022 compact it 730 (ET: N/A)]*
- **What is cyber threat intelligence database? What is the use of this in corporate office network?** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 752 (ET: N/A)]*
- **সাইবার অপরাধ কি? ৮টি সাইবার অপরাধ এর নাম লিখুন। সাইবার অপরাধ দূর করার জন্য ৬টি পন্থার নাম লিখুন।** *[BREB Junior Assistant Manager (ICT) 2021 compact it 948-949 (ET: N/A)]*
- **Employee causes the most risk of fraud and computer compromises- do you agree with the statement. Justify your answer.** *[Combined Bank Senior Officer (IT/ICT) 2019 compact it 1113 (ET: DU)]*

## Authentication, 2FA/MFA, Passwords & LDAP (2, 12)

### What is authentication?
- **Simple idea:** authentication answers **"Who are you?"** — the system checks that you really are the person you claim to be.
- **Real-life analogy:** a bank teller asks for your NID card (proof) before giving money. Showing the card = authentication; the teller checking how much you may withdraw = authorization.
- **Authentication** = prove identity. **Authorization** = "What can you do?" (permissions). **Accounting/Audit** = record what you did. Together = **AAA**.

| Point | Authentication | Authorization |
|---|---|---|
| Question | Who are you? | What are you allowed to do? |
| Comes | First | After authentication |
| Uses | Password, OTP, fingerprint, certificate | Permissions, roles, ACL |
| Visible to user? | Yes (login screen) | Mostly no |
| Example | Login to internet banking | Can view balance but not approve loans |

| Step | What happens | Which **factor** it is |
|---|---|---|
| 1 | User submits the **password** | **something you know** |
| 2 | Server verifies it against the **salted hash** it stores (never the password itself) | — |
| 3 | Server demands a **second, different** factor — an OTP on the phone, a hardware token, or a fingerprint | **something you have** / **something you are** |
| 4 | Server validates that factor | — |
| 5 | **Access granted**, session established | — |

**The rule that makes it two-factor:** the two factors must come from **different**
categories — **know** (password, PIN), **have** (phone, OTP token, smart card), **are**
(fingerprint, face, iris). A password **plus a security question is still only one factor**,
because both are things you know. **MFA** is the same idea with two *or more*; **2FA** is the
special case of exactly two. Why it matters: **a stolen password alone becomes useless**,
which is precisely what defeats phishing and credential stuffing — and why handing your
**OTP** to a caller destroys the whole protection.
The steps show two-factor login: first a password, then a second proof.

### Authentication factors
#### Three classic factor types (the "globally recognised" categories)
| Factor | Meaning | Examples |
|---|---|---|
| **Knowledge** | Something you **know** | Password, PIN, security question |
| **Possession** | Something you **have** | Phone (OTP), hardware token, smart card |
| **Inherence** | Something you **are** | Fingerprint, face, iris, voice |
#### Five pillars (GfG 2FA page) = the three above + two more
| Extra factor | Meaning | Example |
|---|---|---|
| **Location** | Where you log in from | IP address / GPS must be inside Bangladesh |
| **Time** | When you log in | Login allowed only 9 am–5 pm |

### Single-factor vs 2FA vs MFA
| Type | Factors | Example |
|---|---|---|
| Single-factor (SFA) | 1 | Password only |
| **2FA** | Exactly 2 **different** factors | Password + SMS OTP |
| **MFA** | 2 or more different factors | Password + OTP + fingerprint |
- **Trap:** password + PIN is **not** 2FA — both are "something you know" (same factor). Two different **categories** are needed.

### How 2FA works (5 steps, GfG)
1. User enters **username + password** (knowledge).
2. System asks for the **second factor**.
3. Server creates a **time-limited code** (6-digit **OTP**, valid 30–60 seconds) or push request.
4. User enters the OTP / taps the security key / gives a biometric.
5. Server **validates both factors** and grants access.

#### Worked example — bank transfer with 2FA
- Rahim logs into the bank app with password `******` (factor 1).
- He orders a transfer of 20,000 Tk. The bank sends OTP `482915` by SMS to his registered phone (factor 2, possession).
- He types the OTP within 60 seconds → transfer done. A hacker who stole only the password cannot finish because he does not have Rahim's phone.

#### How a TOTP code is made (authenticator apps, not from GfG)
```
 shared secret K (set once by QR code)   +   T = floor(current_unix_time / 30)
                 \                               /
                  ----->  HMAC-SHA1(K, T)  ------
                                |
                     truncate -> 6-digit code (changes every 30 s)
```
- Phone and server both know K and the time, so both compute the same code without sending it over the network.

### 2FA / MFA methods
| Category | Methods |
|---|---|
| Possession | SMS OTP, email OTP, authenticator apps (Google/Microsoft Authenticator, Authy), hardware tokens, push approval |
| Inherence | Fingerprint, Face ID, iris/retina, voice |
| Physical tokens | **YubiKey** (USB/NFC), smart cards, **FIDO2** security keys |
- Real examples (GfG): **Google** (SMS, voice call, Authenticator app, trusted devices), **Apple** (iCloud code on a new device), **Epic Games** (app or email for Fortnite).

### Advantages and problems
- **Good:** much safer than password only (Microsoft: 2FA blocks **99.9%** of automated attacks); defends phishing, password leaks, credential stuffing, brute force.
- **Problems (GfG):** SMS can be hijacked by **SIM swapping** (number porting); lost/stolen phone; tokens compromised at the manufacturer; email-based account reset can bypass 2FA; slower login; setup effort.
- Best practices (GfG): don't rely on email resets; prefer app/hardware keys over SMS; use different 2FA methods for different accounts.

### Biometric "concurrent two-factor" (MCQ)
- "Concurrent two-factor identity verification" in a biometric system checks **two biometric things at the same time** — bank answer: **facial identity and facial movement** (liveness check, e.g. blink/smile so a photo cannot fool it).

### Making online banking more secure without biometrics (strategy answer)
1. **App-based TOTP or push approval** instead of SMS OTP (stops SIM-swap).
2. **Hardware token / FIDO2 key** for corporate and high-value users.
3. **Device binding**: transactions allowed only from a registered device; new device needs extra verification.
4. **Transaction signing**: OTP tied to the amount and beneficiary account.
5. **Risk-based / adaptive authentication**: unusual location, time, or amount → step-up check or hold (location + time factors).
6. **Limits & cooling period** for new beneficiaries; SMS/email alerts for every transaction.
7. **Strong password policy**, account lockout after failed attempts, CAPTCHA.
8. **TLS everywhere**, certificate pinning in the app, session timeout.
9. **Fraud analytics** monitoring and customer awareness against phishing.
(Strategy list is not from GfG; location/time factors are from GfG.)

### How 2FA and digital signature protect data (Bangla question)
- **2FA** protects **access**: even if a password leaks, the attacker lacks the second factor → **authentication** strengthened.
- **Digital signature** protects the **data itself**: sender hashes the data and signs the hash with the private key; receiver verifies with the public key → **integrity, authentication of origin, non-repudiation**.
- Together: only the right person logs in (2FA) and every document/transaction they send cannot be changed or denied (signature).

### Passwords
- A **password** is a **special set of characters** that the computer associates with a specific user ID (MCQ).
- Good password: 12+ characters, upper + lower + digits + symbols, not a dictionary word, not reused; change if leaked; use a password manager (not from GfG).
- Password attacks: brute force, dictionary, credential stuffing, phishing, keylogging, **lookup/rainbow tables** on stolen hashes.

### Salted password hashing (password protection method)
- **Never store the plain password.** Store a **hash**, and add a **salt** first.
- **Salt (GfG):** a cryptographically secure **random string** added to the password **before hashing**, stored **alongside** the hash.
- **Why:** unsalted hashes fall to **lookup-table (rainbow-table) attacks** — the attacker pre-computes hashes of common passwords. With a unique random salt per user, every hash is unique, so tables are useless and two users with the same password get different hashes.
- Use slow algorithms like **bcrypt** (adds computing cost to each guess) or SHA-512 with salt; salt must be random (not static) and long.

#### Worked example (not from GfG)
| User | Password | Salt | Stored value |
|---|---|---|---|
| A | `dhaka123` | `x9Q2` | `x9Q2 : SHA256("dhaka123x9Q2")` |
| B | `dhaka123` | `L7pe` | `L7pe : SHA256("dhaka123L7pe")` |
- Same password, different stored hashes. **Login check:** read the salt, compute `hash(entered + salt)`, compare with the stored hash.

```php
<?php
// store
$hash = password_hash($_POST['pass'], PASSWORD_BCRYPT); // bcrypt + random salt inside
// verify at login
if (password_verify($_POST['pass'], $hash)) { echo "Login OK"; }
?>
```
- `password_hash` creates a random salt and a bcrypt hash in one string; `password_verify` re-hashes the typed password with that salt and compares. (Code not from GfG.)

### LDAP (Lightweight Directory Access Protocol)
- **Full form:** **Lightweight Directory Access Protocol.**
- An Internet protocol on **TCP/IP** used to **access information in directories** — mainly **Active Directory**. Default port **389**, LDAPS **636** (ports not from GfG).
- **Directory** = hierarchical collection of objects (users, computers, printers) with attributes; like a phone book for the network.
- **Models (GfG):** Information model (entries with attributes), **Naming model** (tree = **DIT**, each entry has a unique **Distinguished Name, DN**, e.g. `cn=Rahim,ou=IT,dc=bank,dc=com`), Functional model (query, update, authentication operations), Security model (**BIND**).
- **Operations:** authentication — **BIND/UNBIND**, Abandon; query — Search, Compare; update — Add, Delete, Modify.
- **Use for authentication:** many apps (email, VPN, Wi-Fi, intranet) ask the one LDAP server to check the username/password → **single central account** (single sign-on style).
- Advantages: one central data store used by many clients; supports many apps. Disadvantage: poor for relational-database style operations.

### Other authentication methods (quick list, not from GfG)
- **Certificate-based** (X.509, smart card), **token-based** (JWT, OAuth tokens), **Kerberos** tickets, **biometric**, **passwordless** (FIDO2/passkeys), **SSO**.

### Common exam traps & quick MCQ facts
- Three factor types: **know / have / are**; GfG adds **location** and **time**.
- 2FA = two **different** factor categories; password + PIN is still single-factor.
- OTP = One-Time Password; usually **6 digits**, valid **30–60 s**.
- Microsoft: 2FA blocks **99.9%** of automated attacks.
- SIM swapping defeats SMS OTP.
- Salt is **random**, stored **with** the hash; defeats rainbow tables.
- Hashing is one-way; encryption is two-way — store passwords **hashed**.
- LDAP = Lightweight Directory Access Protocol (port 389; LDAPS 636).
- LDAP BIND = authentication operation; DN = unique entry name.
- Authentication comes **before** authorization.
- Password = "special set of characters associated with a user ID".

### How to answer the previous questions
- **Concurrent two-factor biometric** → facial identity + facial movement (liveness).
- **Special set of characters with user ID** → password.
- **Define MFA + list the three categories** → definition + knowledge/possession/inherence table.
- **How 2FA and digital signature protect data (Bangla)** → the 2FA + digital-signature section.
- **What is 2FA, describe/define with example; how does 2FA work** → definition, 5-step process, bank worked example, methods.
- **Secure online banking beyond OTP** → the 9-point strategy.
- **What is authentication + 2FA short note (Bangla/English)** → authentication definition + authentication vs authorization table + 2FA section.
- **Full form of LDAP** → Lightweight Directory Access Protocol.
- **Method used to protect passwords (Bangla)** → salted hashing (bcrypt), with the worked table.

*Source (GfG): Two-factor authentication, Multi-factor authentication, Access control and its types, LDAP, Salted password hashing — https://www.geeksforgeeks.org/ethical-hacking/how-does-two-factor-authentication-2fa-work/ , https://www.geeksforgeeks.org/computer-networks/multifactor-authentication/ , https://www.geeksforgeeks.org/ethical-hacking/access-control-and-its-types/ , https://www.geeksforgeeks.org/lightweight-directory-access-protocol-ldap/ , https://www.geeksforgeeks.org/what-is-salted-password-hashing/. The TOTP diagram, banking strategy list, PHP code, salt table, LDAP ports, password tips and other-methods list are (not from GfG).*

**Previous MCQ questions:**
- **“Concurrent two-factor identity verification” is a biometric identification system that would requires ________.** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 125 (ET: N/A)]*
- **Special set of characters that computer associates with specific user identification is classified as ____.** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)]*

**Previous Written questions:**
- **Multi-Factor Authentication (MFA) is mandatory in modern banking infrastructure. (a) Define the concept of MFA and explicitly list the three globally recognized categories of authentication factors.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **টু-ফ্যাক্টর অথেনটিকেশন এবং ডিজিটাল সিগনেচার দিয়ে ডেটার সুরক্ষা কীভাবে করা হয়?** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **(a) What is 2-factor authentication? Describe it with an example.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1356 (ET: N/A)], [BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 796 (ET: N/A)]*
- **Your bank has an online banking system and this process is performed by sending OTP in mobile or OTP in mail when a customer transfers money from a mobile banking app or online. This is a secured policy. Without this biometric policy, how can you more secure your online banking? Explain your strategy.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 306 (ET: BIBM)]*
- **How to work two factor authentication?** *[Mongla Port Authority Assistant Programmer 2023 compact it 574 (ET: N/A)]*
- **(b) How do you define 2 factor authentication? Give example.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 486 (ET: N/A)]*
- **(খ) Authentication বলতে কি বুঝায়? Two Factor Authenticating কি? উদাহরণসহ ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 769 (ET: N/A)]*
- **What do you mean by two factor authentication? Explain with example.** *[BTRC Assistant Director (Technical) 2019 compact it 1147-1148 (ET: N/A)]*
- **Write down the full form of LDAP?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **১৮. পাসওয়ার্ড সুরক্ষা জন্য যে পদ্ধতি ব্যবহার করা হয় তার নাম কী?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 942 (ET: N/A)]*
- **(a) What is 2-factor authentication? Describe it with an example.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 65]]*
- **(a) What is authentication? With example write a short note on “Two factor authentication”. [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 335]]*

## Phishing, Cyber Attack Types & Hackers (1, 11)

### Phishing
- **Simple idea:** phishing = **"fishing" for passwords** — the attacker throws a fake bait (email, SMS, call, post) and waits for someone to bite.
- **Definition (GfG):** phishing is a cyber attack used to **steal users' information** such as login details and credit card numbers, by pretending to be a trusted organisation.
- The attacker uses **urgency, fear and trust**. Stolen data leads to identity theft, money fraud and account takeover.
- MCQ: "an email sent with web links that direct users to malicious websites" = **phishing**.

![Phishing methods listed: a malicious file carries fake attachment malware risk, free Wi-Fi allows data interception through a fake hotspot, a fake social profile gains trust to collect information, and a fake link leads to a phishing website for credential theft](images/phishing-gfg.webp)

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

## Public-Key Cryptography (RSA, Diffie-Hellman, PKI) (3, 9)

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

![Public key encryption: plain text enters an encryption algorithm together with the public key (A,B,C,D) to give cipher text, which enters a decryption algorithm together with the private key (C) to give back the plain text](images/public-key-encryption-gfg.jpg)

![An RSA worked example: the decryption formula M = C^d mod n applied with private key (33, 3) gives M = 7^3 mod 33 = 343 mod 33 = 13, recovering the original message](images/rsa-example-gfg.webp)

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

## Digital Signature, Digital Certificate & Certificate Authority (5, 7)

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

![Digital signature flow: on the sender side the message is hashed into a message digest which is encrypted with the private key to form the digital signature, the message and signature are sent together, and on the receiver side the signature is decrypted with the public key, the hash is recomputed, and the two digests are compared](images/digital-signature-gfg.webp)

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

## CIA Triad, Authorization & Non-Repudiation (3, 8)

### CIA triad — simple idea first
- Think of your **bank locker**: only you can open it (**confidentiality**), nobody can secretly change what is inside (**integrity**), and you can open it whenever the bank is open (**availability**).
- The **CIA triad** is the basic model of **information security**. GfG: it is a foundational model to "protect data and maintain secure, reliable systems", and it guides an organisation's security policies.
- **C = Confidentiality**, **I = Integrity**, **A = Availability**. (Not the American agency!)
- "Cyber security triad" in MCQ = **Confidentiality, Integrity, Availability**.

![The CIA triad drawn as a triangle with three labelled sides: 01 Confidentiality, 02 Integrity and 03 Availability](images/cia-triad-gfg.webp)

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

## VPN & IPsec (1, 7)

### What is a VPN?
- **Simple idea:** the Internet is a busy public road. A **VPN** builds a **private, locked tunnel** inside that road, so nobody on the road can see what travels inside.
- Technical definition (GfG): a **Virtual Private Network** creates an **encrypted tunnel between your device and a VPN server**. Your traffic becomes private and your **real IP address is hidden** (the server's IP is shown instead).
- "Virtual" = it uses the public Internet, not a dedicated leased line; "Private" = encryption + authentication make it behave like a private network.

![A VPN tunnel: a user's device connects over an encrypted tunnel through the public Internet to a VPN server, which then reaches the private network](images/vpn-tunnel.webp)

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

![An IPsec encrypted tunnel: a device behind router R1 reaches a device behind router R2 through an IPsec encrypted tunnel across the Internet](images/ipsec-tunnel-gfg.webp)

![IPsec architecture: the architecture splits into the ESP protocol and the AH protocol, ESP using an encryption algorithm and both using an authentication algorithm, both feeding the DOI, which feeds Key Management](images/ipsec-architecture-gfg.webp)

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

## Hashing (MD5, SHA, Avalanche Effect) & Hashing vs Encryption (1, 5)

### What is a hash?
- **Simple idea:** a hash is a **fingerprint of data**. A whole book or a one-word message both give a short fingerprint of the same length. If even one letter of the book changes, the fingerprint changes completely.
- A **hash function** takes input of **any size** and gives a **fixed-size** output called the **hash value / message digest / checksum**.
- It is **one-way (irreversible)**: you cannot get the input back from the hash.
- **No key** is needed (unlike encryption).
- GfG: hashing is used for **integrity verification** without revealing the original content.

![A cryptographic hash function table: the input Fox and four nearly identical sentences each produce a completely different fixed-length digest, even when only one or two letters differ between inputs](images/hash-function-gfg.webp)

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

## Email Security & Email Attacks (Spam, Phishing, Malware by Email) (3, 3)

### What is email? (basics, not from GfG)
- **Electronic mail (email)** = digital messages sent from one user's mailbox to another over the Internet. Address format: `username@domain` (e.g., `officer@bb.org.bd`).
- Protocols:

| Protocol | Job | Default port |
|---|---|---|
| **SMTP** (Simple Mail Transfer Protocol) | **Send** / relay mail between servers | 25 (server), 587 (client submission), 465 (SMTPS) |
| **POP3** (Post Office Protocol v3) | **Download** mail to one device (usually deletes from server) | 110 / 995 (SSL) |
| **IMAP** (Internet Message Access Protocol) | **Read mail kept on server**, sync many devices | 143 / 993 (SSL) |
| **MIME** | Lets email carry attachments, images, non-ASCII text | — |

- Path of an email: sender's mail client → SMTP → sender's mail server → (DNS MX lookup) → receiver's mail server → POP3/IMAP → receiver's client.

### Why is email a big target? (GfG)
- One message can carry **fake links** or **malicious attachments**; it reaches people directly.
- It relies on **human error and social engineering**.
- It targets individuals, businesses and organisations.
- GfG: email security = technical solutions (encryption, filtering) + smart user habits (strong passwords, spotting threats).

| Stage | What arrives | What it costs you |
|---|---|---|
| 1 | An email that **looks genuine** — spoofed sender, familiar branding, urgent wording | nothing yet |
| 2a | A **link** to a fake login page | **credentials stolen** → account takeover, fraud |
| 2b | An **attachment** (invoice.pdf.exe, a macro-enabled .docx, a .zip) | **malware installed** → ransomware, spyware, a bot |
| 3 | The attacker uses that access, often to **email everyone in your contacts** from your own account | the attack spreads with your name on it |

**The defences, in the order they act.** On the **server**: **SPF** (which servers may send
for this domain), **DKIM** (a signature proving the mail was not altered) and **DMARC**
(what to do when SPF or DKIM fails) — together they are what stops **sender spoofing**, plus
spam filtering and attachment scanning. On the **user**: check the **real sender domain**,
**hover a link before clicking**, never enable macros, and treat urgency as a warning sign.
For the content itself, **PGP or S/MIME** encrypt and sign the message end to end.
The flow shows that user action on one email starts most attacks.

### Email attack types (GfG)
| Attack | Meaning | Clue / defence |
|---|---|---|
| **Phishing** | Fake mail pretending to be a bank/company to steal passwords, card data | Fake links, urgency → check link, report |
| **Vishing** | **Voice** phishing; spoofed caller ID asks OTP/PIN | Banks never ask OTP on phone |
| **Smishing** | **SMS** phishing with a bad link | Do not tap unknown links |
| **Whaling** | Phishing aimed at **CEO/CFO**, asks big money transfers | Verify transfer by a second channel |
| **Pharming** | **DNS redirect** to a fake site even if URL typed correctly | DNSSEC, HTTPS certificate check |
| **Spyware** | Secretly records activity, keystrokes | Antivirus, avoid bundled downloads |
| **Scareware** | Fake "your PC is infected" warnings push malware | Ignore pop-ups, use real AV |
| **Adware** | Unwanted ads, tracks browsing | Remove unwanted software |
| **Spam** | **Unsolicited bulk email** (junk), often from **botnets** | Spam filter, block lists |

- Other email threats (not from GfG): **email spoofing** (forged "From" address), **Business Email Compromise (BEC)**, **malicious macros** in Office files, **email bombing** (flooding a mailbox — DoS), **attachment-based ransomware**.
- **Unsolicited email = spam.** An unsolicited message sent to many people at once is also **spam** (MCQ; the printed option text "spamug" is a typo).
- **If you download/open a bad email attachment:** you face a **malware** attack, usually through a **phishing** email (ransomware, trojan, keylogger, macro attack possible) — bank answer, not from GfG.

### How a malicious-attachment attack happens (step by step, not from GfG)
1. Attacker sends a convincing mail ("Invoice.pdf.exe", "Salary_update.docm").
2. User downloads and opens it.
3. A macro/script runs and downloads the real malware.
4. Malware steals data, encrypts files (ransomware) or opens a backdoor.
5. It spreads to contacts by sending more emails.
- **Defence:** do not open unexpected attachments, disable macros, attachment sandboxing, antivirus, updated software.

### Email security protocols (GfG)
| Protocol | Full form | What it does |
|---|---|---|
| **SPF** | Sender Policy Framework | DNS record listing **which mail servers may send** for a domain |
| **DKIM** | DomainKeys Identified Mail | Adds a **digital signature** to each mail to prove it is authentic and unchanged |
| **DMARC** | Domain-based Message Authentication, Reporting & Conformance | Uses SPF + DKIM and tells receivers to **reject, quarantine or allow** failed mail; sends reports |

- Together they stop **spoofing** and domain impersonation.

### Email encryption
| Method | Protects | Notes |
|---|---|---|
| **TLS (STARTTLS / SMTPS)** | Email **in transit** between client and server, server and server | MCQ: "encryption used for securing emails in transit" → **TLS** |
| **PGP** (Pretty Good Privacy) | End-to-end: content + signature | Web of trust, user-managed keys |
| **S/MIME** | End-to-end: content + signature | Uses X.509 certificates from a CA |
- Algorithms involved in email security (not from GfG): **RSA** (key exchange/signature), **AES / 3DES** (content encryption), **SHA-256** (hash), so the bank MCQ "Which algorithm is used in email security?" answer is **"All of the above"**.
- **End-to-end** = only sender and receiver can read; **in transit** = protected only while travelling (server can read).

### Benefits of email security (GfG)
| Benefit | Description |
|---|---|
| Phishing prevention | Filters detect suspicious mail before delivery |
| Access control | Strong authentication + encryption block intruders |
| Data protection | Encryption keeps content confidential |
| Malware detection | Attachments and links are scanned |
| Spam reduction | Smart filters block unwanted mail |
| Communication security | Stops impersonation and BEC |

### Prevention / best practices (GfG)
- Be careful with **unknown senders**; check grammar, urgent tone, real link address, unexpected attachments, requests for personal data.
- **Strong passwords** (12–16+ characters, mixed types) and **2FA** (SMS code, authenticator app, security key).
- Keep email clients, browsers and OS **updated**.
- Use **antivirus / anti-malware**.
- Enable **PGP or S/MIME** for confidential mail; use VPN on public Wi-Fi.
- Back up important messages; choose providers with spam filtering + MFA.
- Gmail **Confidential mode**: expiry date, SMS passcode, no forward/copy.

### Precautions against unnecessary / unwanted emails (spam)
- Do **not publish** your email address openly on websites; write it as "name [at] domain" (not from GfG).
- **Never reply** to spam or click "unsubscribe" in suspicious mail (it confirms your address is alive) (not from GfG).
- Use **spam filters**, block lists, "Report spam" button.
- Use a **separate address** for online sign-ups and shopping (not from GfG).
- Do not forward chain mails; untick "share my email" boxes on forms (not from GfG).
- Organisation level: SPF/DKIM/DMARC, mail gateway filtering, staff training.

### Organisational email security policy (GfG)
- Acceptable use, password + MFA rules, encryption rules, automatic malware/spam scanning, staff training, incident reporting, data retention, compliance (GDPR, HIPAA, PCI-DSS), monitoring and audit.

### Common exam traps & quick MCQ facts
- **Spam = unsolicited bulk email**.
- Email **in transit** is protected by **TLS**; **end-to-end** by **PGP/S/MIME**.
- **SMTP** sends (port 25/587); **POP3** (110) and **IMAP** (143) receive.
- SPF = allowed sender servers; DKIM = signature; DMARC = policy using both.
- **Whaling** = targets executives; **smishing** = SMS; **vishing** = voice; **pharming** = DNS redirect.
- Opening a malicious attachment → **malware attack** (ransomware/trojan).
- Spam often comes from **botnets**.
- **MIME** lets email carry attachments; **S/MIME** adds security to MIME.
- Email bombing is a form of **DoS** on a mailbox.

### How to answer the previous questions
- **Which algorithm is used in email security?** → bank answer **"All of the above"** (RSA, AES/3DES, SHA used by PGP and S/MIME).
- **Encryption for securing emails in transit** → **TLS** (STARTTLS).
- **Unsolicited email to many recipients / unsolicited email is called** → **Spam**.
- **If you downloaded the email … which attack?** → **malware attack via phishing** (e.g., ransomware/trojan in the attachment); add the 5-step attachment story and defences.
- **What is email? Precautions to prevent unwanted emails** → email definition + protocol table, then the precaution list (personal + organisational).

*Source (GfG): Types of email attacks, What is email security, What is DMARC, Spoofing in cyber security — https://www.geeksforgeeks.org/types-of-email-attacks/ , https://www.geeksforgeeks.org/ethical-hacking/what-is-email-security/ , https://www.geeksforgeeks.org/techtips/what-is-dmarc/ , https://www.geeksforgeeks.org/computer-networks/what-is-spoofing-in-cyber-security/. The email definition, ports, email path, attachment-attack steps, TLS-in-transit detail, algorithm list, several spam precautions and the "downloaded email" answer are (not from GfG).*

**Previous MCQ questions:**
- **Which algorithm is used in email security?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*
- **What kind of encryption is used for securing emails in transit?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*
- **An unsolicited e-mail message sent to many recipients at once is a-** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*

**Previous Written questions:**
- **Unsoliciated email is called?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*
- **If you downloaded the email, you will be able to face the problem. Which attack do you face?** *[BCC Assistant Programmer 11.11.2023 compact it 546 (ET: N/A)]*
- **e) What is email? What precautions can be taken to prevent unnecessary and unwanted e-mails?** *[Ministry of Finance Programmer 2013 compact it 1272 (ET: N/A)]*

## Cyber Law of Bangladesh & Critical Information Infrastructure (CII) (2, 3)

### Note on sources
- **No GfG page covers Bangladesh cyber law or CII.** Everything in this topic is **(not from GfG)**. It comes from the question-bank answers in this repository plus top web results (Wikipedia, Dhaka Tribune, The Daily Star, Mondaq, TBS) fetched for this note. Laws change by gazette — **check the latest gazette before the exam (verify)**.

### What is cyber law? (simple first)
- **Cyber law** = the set of laws that deals with crimes and rights in the **digital world**: hacking, online fraud, data theft, e-signatures, e-commerce, online harassment, protection of important government systems.
- Why needed: ordinary penal law (Penal Code 1860) did not cover things like "illegal access to a computer" or "digital forgery". Courts also needed to accept **electronic records and digital signatures** as legal evidence.

| Year | Law | What it did |
|---|---|---|
| **2006** | **ICT Act (Information & Communication Technology Act)** | Bangladesh's first cyber law — gave **legal recognition to electronic records and digital signatures** and created the Cyber Tribunal |
| **2018** | **Digital Security Act (DSA)** | **replaced the cyber-crime sections of the ICT Act**; created the **Digital Security Agency** and the concept of **Critical Information Infrastructure (CII)** |
| **2023** | **Cyber Security Act (CSA)** | **repealed and replaced the DSA**, keeping most of its structure while softening several penalties and making some offences bailable |
| **2025** | **Cyber Security Ordinance** | the most recent revision of the same framework |

**Critical Information Infrastructure (CII)** is the term to remember: any computer system
whose damage would harm **national security, the economy or public safety** — in practice
**banks, telecom operators, power, the central bank's payment systems and government
databases**. A declared CII carries extra legal duties: mandatory **security audits**,
**incident reporting**, and compliance with the regulator's directions. The national
incident-response body is **BGD e-GOV CIRT (the Computer Incident Response Team)**.
Bangladesh's main cyber law changed step by step; each law replaced or reformed the last.

### Timeline of laws (not from GfG)
| Law | Year / date | Main points |
|---|---|---|
| **ICT Act 2006** (amended 2009, 2013) | 2006 | First big law: legal status for **e-records and digital signatures**, **Controller of Certifying Authorities (CCA)** licenses CAs, offences like hacking, damage to computer systems, data theft; Cyber Tribunal; **section 57** (online defamation/"hurting religious sentiment") was criticised and later repealed |
| **Digital Security Act (DSA) 2018** | Oct 2018 | Created **Digital Security Agency**, **National Digital Security Council**, national **CIRT**; offences: illegal access, digital forgery, digital fraud, identity fraud, **cyber terrorism**, hacking, defamation; **section 15 = declaration of CII**; heavily criticised by journalists and rights groups |
| **Cyber Security Act (CSA) 2023** | Passed **13 Sept 2023** | **Replaced the DSA 2018**; kept most provisions, made some offences bailable, reduced some punishments, renamed the agency **Cyber Security Agency**; critics (Amnesty, TIB, Article 19) said it copied the DSA |
| **Cyber Security Ordinance 2025** (Ordinance No. 25 of 2025) | In force **21 May 2025** (verify) | Interim government **repealed CSA 2023**; dropped **9 controversial sections** (defamation, speech about national symbols, etc.); many pending cases dismissed; new offences: online sexual harassment, blackmail, sextortion, revenge porn, **using AI to commit crime**, online gambling, cyber terrorism; punishments up to **10 years** jail and **Tk 1 crore** fine (verify) |

- MCQ "Which year declared Cybersecurity act in Bangladesh?" – bank answer **2018** (the Digital Security Act). Be careful: the law literally named "Cyber Security Act" is **2023**, and the **2025 Ordinance** replaced it. Choose by the options given.

### Typical offences covered (ICT Act → DSA → CSA → Ordinance)
| Offence | Simple meaning |
|---|---|
| Illegal access | Entering a computer/network without permission |
| Hacking / damage to a computer system | Deleting, altering or destroying data or system |
| Introducing malware | Spreading virus, ransomware |
| Digital/electronic forgery | Making fake digital documents |
| Digital fraud / identity fraud | Using another person's identity or card online |
| Cyber terrorism | Attacking CII or essential services to threaten the state |
| Attack on CII | Illegal access or damage to Critical Information Infrastructure — highest punishments |
| Online harassment / sextortion | Blackmailing with private images, revenge porn (2025 Ordinance) |
| AI misuse | Using AI to commit any offence (2025 Ordinance) |

### Institutions in Bangladesh cyber security
| Body | Role |
|---|---|
| **ICT Division** | Ministry division that frames cyber policy and declares CII |
| **National Cyber Security Agency** (formerly Digital Security Agency) | Implements the cyber law, coordinates protection |
| **National Cyber Security Council** | High-level policy body |
| **BGD e-GOV CIRT** (under BCC) | National Computer Incident Response Team; handles incidents, alerts |
| **Bangladesh Computer Council (BCC)** | Runs e-GOV CIRT, national data centre, ICT training |
| **CCA** (Controller of Certifying Authorities) | Licenses CAs that issue digital signature certificates (ICT Act 2006) |
| **CTTC (DMP)** / Police Cyber Crime units | Investigate cyber crimes |
| **Cyber Tribunal** | Special court for cyber cases |

### CII – Critical Information Infrastructure
- **Definition:** computer systems, networks and data whose **destruction or disruption** would badly hurt **national security, economy, public health or safety**. Example: if Bangladesh Bank's payment system or the national power grid's control system is hacked, the whole country suffers.
- **Declared by:** the government through the **ICT Division** by **gazette** (DSA 2018 **section 15**; carried into the later laws).
- **Sectors:** government, banking and finance, energy and power, telecom, health, transport, water, defence, capital market, aviation.
- **How many:** first gazette on **4 October 2022 declared 29** organisations. **August 2023 added 5 → 34.** Later reported as **35** — bank answer marks this **"verify"** because the list changes by gazette.

#### The 29 organisations of the first gazette (Oct 2022, per Dhaka Tribune / Daily Star)
- President's Office, Prime Minister's Office, **Bangladesh Bank**, **National Board of Revenue (NBR)**, Bangladesh Data Center Company Ltd (BDCCL), Bridges Division, **Department of Immigration and Passports**, National Data Center, **Bangladesh Computer Council (BCC)**, **BTRC**, National ID Registration Wing / **Election Commission**, Central Procurement Technical Unit (CPTU, e-GP), **Sonali, Agrani, Janata, Rupali Bank**, Rooppur Nuclear Power Plant, **Biman Bangladesh Airlines**, Immigration (Bangladesh Police), **BTCL**, **BPDB**, **Power Grid Company of Bangladesh (PGCB)**, **Titas Gas**, Central Depository Bangladesh Ltd (CDBL), Bangabandhu Satellite Company Ltd, **BSEC**, **Civil Aviation Authority (CAAB)**, Office of the Registrar General (Birth and Death Registration), **Dhaka Stock Exchange**, **Chittagong Stock Exchange**.
- **Ten examples (safe answer):** President's Office, Prime Minister's Office, Bangladesh Bank, NBR, BDCCL, Election Commission (NID Wing), BTRC, Bangladesh Computer Council, BPDB, Department of Immigration and Passports.

#### Duties of a CII organisation
1. Appoint a security officer / follow the agency's guidelines.
2. Do **regular security audits** and **VAPT** (vulnerability assessment & penetration testing), at least yearly.
3. **Report incidents** quickly to the national CIRT.
4. Apply prescribed technical controls (access control, encryption, monitoring, backups).
5. Keep a **disaster recovery / business continuity plan**.
- Criticism (Editors' Council, 2022): listing CII could limit journalists from reporting on these bodies; the government said media may still report weaknesses.

### CTC / CTTC
- The written question "CTC কী?" is unclear. The bank answer reads it as **Counter Terrorism and Transnational Crime (CTTC)**, a Dhaka Metropolitan Police unit whose **Cyber Crime Investigation Division** handles hacking, online fraud, cyberbullying, online radicalisation and terror financing online.
- **কী কাজে ব্যবহার হয়:** detecting and investigating cyber crime, tracking online extremist content, digital forensics, helping victims of online harassment (e.g., "Police Cyber Support for Women").
- Other meanings (Cost To Company, Certificate of Travel Clearance) are less likely for an Immigration & Passports exam — mention them in one line if unsure.

### Copyright note
- The **Copyright Act** (Bangladesh: Copyright Act 2000, replaced by **Copyright Act 2023** — verify) protects **original works of authorship**: literary, musical, artistic works, films, **computer software/programs**, databases → MCQ answer "**All**".
- Software piracy, copying websites or code without permission = copyright infringement.

### Briefly — cyber security laws of Bangladesh (model answer outline)
1. Intro: cyber law protects people, data and state systems online.
2. **ICT Act 2006** — e-records, digital signature, CCA, hacking offences, section 57 issue.
3. **DSA 2018** — agency, council, CIRT, CII (s.15), cyber terrorism; criticism.
4. **CSA 2023** — replaced DSA, bailable offences, lower penalties, still criticised.
5. **Cyber Security Ordinance 2025** — repealed CSA; removed 9 speech sections; new AI-misuse and online-harassment offences; protects CII; agencies NCSA, BGD e-GOV CIRT, NSOC.
6. Related: Copyright Act, Bangladesh Telecommunication Act 2001, Pornography Control Act 2012, Bangladesh Bank ICT security guideline for banks.
7. Conclusion: balance security with freedom of expression.

### Common exam traps & quick MCQ facts
- First cyber law of Bangladesh: **ICT Act 2006**.
- **DSA = 2018**, **CSA = 2023** (13 Sept), **Cyber Security Ordinance = 2025** (verify).
- CII declared under **section 15 of DSA 2018**; first list = **29** organisations (Oct 2022).
- CII list is declared by the **ICT Division** by gazette.
- National CIRT = **BGD e-GOV CIRT** under **BCC**.
- CCA licenses Certifying Authorities for digital signatures (ICT Act 2006).
- Copyright protects software too.
- Section 57 belongs to the **ICT Act 2006**.

### How to answer the previous questions
- **Which is protected by copyright act?** → **All** (literary, artistic, software works).
- **Which year cyber security act declared?** → bank answer **2018** (DSA); mention 2023 (CSA) and 2025 (Ordinance) if written.
- **What is CII? How many? Name 10** → definition + sectors + count story (29 → 34 → 35, verify) + 10 names.
- **CTC কী? কী কাজে ব্যবহার হয়?** → CTTC explanation and its uses; note other meanings.
- **Briefly write about the cybersecurity laws of Bangladesh** → the 7-point model answer above + timeline table.

*Source: not from GfG (GfG has no Bangladesh cyber-law page). Top web results used — https://en.wikipedia.org/wiki/Cyber_Security_Act,_2023 , https://www.mondaq.com/new-technology/1659100/cyber-security-ordinance-2025-implications-for-businesses-in-bangladesh , https://www.tbsnews.net/bangladesh/govt-approves-cyber-security-ordinance-2025-repeals-9-sections-previous-law-1135181 , https://www.dhakatribune.com/bangladesh/295214/29-organizations-listed-as-%E2%80%98critical-information , https://www.thedailystar.net/news/bangladesh/news/29-institutions-critical-info-infrastructure-3134666 ; plus this repository's answer files (`all-previous-year-answer/written-answers`, `all-previous-year-answer/mcq-answers`), which carry a "verify" note on the CII count.*

**Previous MCQ questions:**
- **Which of the following protected by copyright ACT?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 22 (ET: BIBM)]*
- **Which year declared Cybersecurity act in Bangladesh?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 29 (ET: BUET)]*

**Previous Written questions:**
- **What is CII? How many CII organizations? Name 10 CII organization name.** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*
- **CTC কী? কী কাজে ব্যবহার হয়?** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **(c) Briefly write about the cybersecurity laws of Bangladesh.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*

## Buffer Overflow & Software Security Checks (1, 2)

### What is a buffer overflow?
- **Simple idea:** a glass holds 250 ml. If you pour 400 ml, water spills onto the table. In a program, a **buffer** is a fixed-size "glass" of memory; extra input **spills into nearby memory**.
- GfG definition: a **buffer** is "a temporary area for data storage". When more data is written than the buffer can hold, the extra data **overflows into adjacent memory**, which can **corrupt data, crash the program, or let an attacker run their own code**.
- It mostly happens in languages **without automatic bound checking** — **C and C++** (functions like `strcpy`, `gets`, `strcat`, `sprintf`). Java, Python, C# check array bounds automatically (not from GfG).
- GfG key insight: "a lot of bugs generated, in most cases can be exploited as a result of buffer overflow."

```
   stack grows down                   what the attacker sends
   +---------------------+
   |  return address     |  <-- overwritten with the address of the attacker's code
   +---------------------+
   |  saved frame ptr    |  <-- overwritten
   +---------------------+
   |  char buf[8]        |  <-- gets(buf) with 40 bytes of input writes past the end
   +---------------------+

   buf is 8 bytes.  The input is 40 bytes.  Nothing checks.
   The extra 32 bytes keep writing upward into memory that was never theirs.
```

*A **buffer overflow** happens when a program writes **more data into a fixed-size buffer
than it can hold**, and the surplus spills into whatever sits next to it in memory. The
dangerous target is the **return address** on the stack: overwrite it and, when the function
returns, the CPU jumps wherever the attacker chose — usually to shellcode the attacker also
supplied. Milder outcomes are a **crash (segmentation fault)** or silently corrupted data.*

*The root cause is always a function that **copies without checking the length**: in C,*
*`gets`, `strcpy`, `strcat`, `sprintf` and `scanf("%s")`. Replace them with the bounded*
*forms — `fgets`, `strncpy`, `snprintf` — and validate input length yourself. Modern systems*
*add three defences on top: **stack canaries** (a guard value checked before returning),*
***ASLR** (addresses randomised, so the attacker cannot predict where to jump) and*
***DEP/NX** (the stack is marked non-executable). Languages with bounds checking — Java,*
*Python, Rust — do not have this class of bug at all.*
The picture shows how too-long input spills out and breaks the program.

### How a stack-based overflow works (conceptual, step by step)
1. A function declares a local array, e.g., `char name[8];` → it lives on the **stack**.
2. Next to it on the stack are other local variables, the saved frame pointer and the **return address** (where the CPU goes after the function ends).
3. The program copies user input into `name` **without checking the length**.
4. Long input fills `name` and keeps writing **past its end**, overwriting neighbouring values.
5. When the function returns, the CPU jumps to the **corrupted return address** → program **crashes** (segmentation fault) or, in a real attack, jumps to code the attacker chose.

```
Stack frame (grows down)          After a too-long input
+----------------------+          +----------------------+
| return address       |   <--    | OVERWRITTEN          |  -> crash / hijack
| saved frame pointer  |          | OVERWRITTEN          |
| char name[8]         |          | AAAAAAAA (full)      |
+----------------------+          +----------------------+
```

### Types (GfG)
| Type | Where | Notes |
|---|---|---|
| **Stack-based** | Stack memory (local variables, return address) | **Most common**; overwrites return address |
| **Heap-based** | Heap (memory from `malloc`/`new`) | **Less common, harder**; corrupts heap data/pointers |
- Related memory bugs (not from GfG): **integer overflow** (size calculation wraps around → small buffer), **format-string bug** (`printf(user_input)`), **off-by-one** error.

### Example (GfG)
```c
#include <stdio.h>
#include <string.h>
int main(int argc, char *argv[]) {
    char buffer[5];            /* 5-byte buffer (8 bytes allocated on 32-bit) */
    if (argc < 2) return 1;
    strcpy(buffer, argv[1]);   /* copies input with NO size check */
    printf("%s\n", buffer);
    return 0;
}
```
- Line 4: a 5-byte array is created; on 32-bit systems memory alignment actually reserves **8 bytes** (2 double words).
- Line 6: `strcpy()` copies until it finds `'\0'` — it does **no bound checking**.
- Result (GfG): input of up to **8 bytes** runs fine; **9 or more bytes → "Segmentation fault"** because nearby stack data is destroyed.

#### Safe version (not from GfG)
```c
char buffer[5];
strncpy(buffer, argv[1], sizeof(buffer) - 1);  /* copy at most 4 chars */
buffer[sizeof(buffer) - 1] = '\0';             /* always terminate */
```
- `strncpy` limits the copy to the buffer size; the last line guarantees a proper string end. Long input is simply cut, the program does not crash.
- Similarly use `fgets(buf, sizeof buf, stdin)` instead of the dangerous `gets()`; `snprintf` instead of `sprintf`.

### Effects of a buffer overflow
- Program **crash** → **Denial of Service** (availability).
- **Data corruption** (integrity).
- **Arbitrary code execution / privilege escalation** (full system compromise).
- Information leak (reading beyond buffer, e.g., Heartbleed 2014 was an over-**read** bug in OpenSSL) (not from GfG).
- Famous case (not from GfG): the **Morris worm (1988)** spread using a buffer overflow in the `fingerd` service.

### Prevention (defence in depth)
| Layer | Method | Source |
|---|---|---|
| Coding | Safer functions `strncpy()`, `strncat()`, `memcpy()` with size, `strcpy_s()` | GfG |
| Coding | **Programmer must check buffer size** before copying; validate input length | GfG |
| Compiler | Compiler overflow-checking options | GfG |
| Runtime | Runtime protection / exception handling | GfG |
| Compiler | **Stack canaries** (secret value before return address; checked on return) | not from GfG |
| OS | **ASLR** (randomise memory addresses) | not from GfG |
| OS/CPU | **DEP / NX bit** (stack memory cannot execute code) | not from GfG |
| Language | Use memory-safe languages (Java, Rust, Go, Python) | not from GfG |
| Process | Code review, static analysis (SAST), fuzz testing, patching | not from GfG |

### Software vulnerability (MCQ idea)
- A **vulnerability** = a **weakness** in software, hardware or process that a threat can exploit. Example: **hidden bugs**, buffer overflow, SQL injection hole, weak default password, unpatched library.
- Threat (who/what can harm) → exploits a **vulnerability** (weakness) → creates **risk** (chance × impact).

### Security checks before releasing software
GfG says **security testing** is non-functional testing that verifies the application is protected against threats and unauthorised access, protecting CIA, and reduces risk **before production deployment**.

#### Checklist a programmer should run (pre-release)
1. **Input validation** — every input checked for length, type, range (stops buffer overflow, injection).
2. **Injection flaws** — parameterised SQL queries (SQL injection), output encoding (XSS), CSRF tokens.
3. **Authentication & authorization** — strong password rules, MFA, session timeout, role checks on every request.
4. **Sensitive data** — encrypt data at rest and in transit (TLS); hash passwords with salt; **no hard-coded passwords/keys** in code.
5. **Error handling & logging** — error messages do not leak stack traces or DB details; logs keep audit trail (non-repudiation).
6. **Third-party libraries** — scan dependencies (**SCA**) for known CVEs; update them.
7. **Configuration** — remove debug mode, default accounts, test pages; least privilege.
8. **Memory safety** — no unsafe C functions; compiler protections on.
9. **Testing** — code review, **SAST**, **DAST**, vulnerability scanning, **penetration testing**.
10. **Release** — code signing, version control, patch/update plan, security documentation.
(Checklist arrangement is not from GfG; items 6, 9 follow GfG's techniques.)

#### Security testing types (GfG)
| Type | Purpose |
|---|---|
| Vulnerability scanning | Automated detection of known weaknesses |
| Security scanning | Find weaknesses + suggest fixes |
| Penetration testing | Simulate real attacks |
| Risk assessment | Analyse and prioritise risks |
| Security auditing | Check configs and policies for compliance |
| Ethical hacking | Authorised experts hack to find holes |
| Posture assessment | Overall security picture |
| Application / network security testing | Code and configs / routers, firewalls |
| Social engineering testing | Simulated phishing |

#### Techniques (GfG)
| Technique | Meaning |
|---|---|
| **SAST** | Static — analyse **source code without running** it |
| **DAST** | Dynamic — test the **running** app (finds SQLi, XSS) |
| **IAST** | Interactive — static + dynamic with real-time feedback |
| **SCA** | Software Composition Analysis — third-party libraries |
| **MAST** | Mobile app security testing |
| **RASP** | Runtime self-protection inside the app |
- Modern practice: **DevSecOps** (security inside CI/CD), continuous scanning, Zero Trust.
- **Limitations (GfG):** cannot guarantee full protection; new and zero-day vulnerabilities appear later; needs expertise; time-consuming and costly.

### Common exam traps & quick MCQ facts
- Buffer overflow is mainly a **C/C++** problem; cause = **no bound checking** (`strcpy`, `gets`).
- **Stack-based** = most common; **heap-based** = harder.
- In GfG example: 5-byte buffer → 8 bytes allocated → **9 bytes → segmentation fault**.
- Safer functions: `strncpy`, `strncat`, `fgets`, `snprintf`, `strcpy_s`.
- Defences: **stack canary, ASLR, DEP/NX**, input validation.
- Buffer overflow can cause **DoS** or **code execution**.
- Vulnerability = **weakness** (e.g., hidden bugs); threat = potential danger; exploit = the code/technique that uses the weakness.
- SAST = without running; DAST = while running.
- Security testing is **non-functional** testing.

### How to answer the previous questions
- **Part of software vulnerability** → **hidden bugs** / weaknesses (define vulnerability vs threat vs risk).
- **Security checks before releasing software** → definition of security testing + the 10-point checklist + SAST/DAST/pen-test table.
- **Explain buffer overflow attack with example** → definition, glass analogy, stack diagram, GfG C example with output, types, effects, prevention table.

*Source (GfG): Buffer overflow attack with example, Threat vulnerability risk and exploit, Security testing — https://www.geeksforgeeks.org/cpp/buffer-overflow-attack-with-example/ , https://www.geeksforgeeks.org/computer-networks/threat-vulnerability-risk-and-exploit/ , https://www.geeksforgeeks.org/software-testing/security-testing/. The stack-frame diagram, safe code version, canary/ASLR/DEP, Morris worm, Heartbleed, memory-bug list and the arranged pre-release checklist are (not from GfG).*

**Previous MCQ questions:**
- **Which one is the part of software vulnerability?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*

**Previous Written questions:**
- **As a programmer when you release a software What security should you check before release your software.** *[National Skills Development Authority – NSDA Post: Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:90 GK:60, T:30 [bitbox it book 376-377]]*
- **Explain buffer overflow attack with an example.** *[BTCL Assistant Manager (Technical) 2023 compact it 592 (ET: BUET)]*

## IDS & IPS (Intrusion Detection / Prevention Systems) (0, 0)

**Why it may come:** Firewall questions already appear often, and one written question asked for IDS strategy at a power plant; IPS was also an MCQ option.

### Definitions
- **Simple idea:** an IDS is like a **CCTV camera with an alarm** in a building. It watches and shouts when it sees a thief, but it does not lock the door. An IPS is like a **security guard at the gate** who sees the thief and also stops him.
- **IDS (Intrusion Detection System)** = hardware/software that **monitors** network or system activity for unauthorised access or policy violation, and **sends alerts**. It does **not** block traffic. GfG calls it a "watchdog".
- **IPS (Intrusion Prevention System)** = detects **and prevents** attacks in real time. It sits **inline** (traffic must pass through it), so it can drop packets or block connections.
- **Intrusion** = any action that tries to break confidentiality, integrity or availability (CIA) of a system, e.g. port scanning, malware, brute-force login, DoS/DDoS.

| | **IDS** (Intrusion **Detection** System) | **IPS** (Intrusion **Prevention** System) |
|---|---|---|
| Where it sits | **out of band** — beside the link, reading a **copy** of the traffic (SPAN/TAP port) | **inline** — every packet physically passes through it |
| What it does on a match | **raises an alert / logs** | **drops or blocks the packet** |
| Effect on traffic | **none** — it cannot stop anything | it **can stop the attack in progress** |
| Risk | an attack is recorded but still succeeds | a **false positive blocks real users**, and the device is a **single point of failure / latency** |
| Think of it as | a **CCTV camera** | a **security guard at the door** |

**Both detect the same two ways**, and the contrast is a standard question:
**signature-based** (matches known attack patterns — accurate, few false positives, but
**blind to a zero-day**) versus **anomaly-based** (learns a baseline of normal behaviour and
flags deviations — **can catch unknown attacks**, but produces **many false positives**).
By placement they are also split into **NIDS** (watches a network segment) and **HIDS**
(runs on one host, watching its files and logs). Remember the firewall comparison too:
a **firewall decides by rules whether traffic is allowed at all**, while an **IDS/IPS
inspects traffic that is already allowed, looking for attacks inside it**.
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

## Wireless Security (WEP, WPA, WPA2, WPA3) (0, 0)

**Why it may come:** WPA appears in a bank question (as a typo for WAF) and Wi-Fi security is a natural next question after encryption and MITM (rogue AP, evil twin).

### Overview
- **Simple idea:** a wired cable is inside your wall, so a stranger cannot easily touch it. Wi-Fi signals go **through the air**, so anyone nearby with a laptop can "hear" them. Wireless security adds a **lock (authentication)** and a **secret language (encryption)** so only allowed people can join and read the data.
- **Wireless security encryption** = a method used to secure Wi-Fi communication between devices and routers. It scrambles data into **ciphertext**, protecting passwords, banking data, emails and business traffic.
- Wi-Fi standards come from **IEEE 802.11**; the security certifications (WPA, WPA2, WPA3) come from the **Wi-Fi Alliance**. Enterprise login uses **IEEE 802.1X** with a **RADIUS** server.
- Four main protocols: **WEP, WPA, WPA2, WPA3**.

| Year | Standard | Encryption | Status |
|---|---|---|---|
| **1999** | **WEP** (Wired Equivalent Privacy) | **RC4** with a **24-bit IV** | **completely broken** — the IV repeats so often the key can be recovered in minutes |
| **2003** | **WPA** | **TKIP** (still RC4, but a fresh key per packet) | a stop-gap so old WEP hardware could be patched; **also broken now** |
| **2004** | **WPA2** (IEEE **802.11i**) | **AES-CCMP** | the long-time standard; strong, but vulnerable to **KRACK** and to offline cracking of weak passphrases |
| **2018** | **WPA3** | **AES-GCMP** with **SAE** (Simultaneous Authentication of Equals) replacing the 4-way-handshake PSK | current; **SAE defeats offline dictionary attacks** and adds **forward secrecy** |

**The one-line history:** each generation exists because the previous one was broken — WEP
by its tiny repeating IV, WPA because TKIP still rested on RC4, WPA2 by KRACK and by weak
passphrases. Two more terms sit alongside this list: **WPS**, the push-button setup, has a
brute-forceable 8-digit PIN and **should be disabled**; and every version comes in
**Personal (PSK — one shared passphrase)** and **Enterprise (802.1X/RADIUS — per-user
credentials)** flavours, which is what an office or a bank actually deploys.
Each new version fixed weaknesses of the older one.

### How Wi-Fi security works (step by step, WPA2-Personal)
1. The router advertises its **SSID** (network name) and supported security.
2. The client chooses the network and the user types the **passphrase** (PSK).
3. Both sides derive the **PMK** (pairwise master key) from the passphrase and SSID.
4. The **4-way handshake** exchanges random numbers (nonces) and builds a fresh **PTK** (pairwise transient key) for this session, plus the **GTK** (group temporal key) for broadcast traffic.
5. All frames are then encrypted with **AES-CCMP** using the PTK.
6. The password itself is **never sent** in the air.

### The protocols one by one
#### WEP — Wired Equivalent Privacy (1999)
- Goal: give privacy "equivalent" to a wired LAN.
- **RC4** stream cipher, **40-bit or 104-bit key** (sold as 64/128-bit because a **24-bit IV** is added).
- Integrity by **CRC-32** (not cryptographic).
- **Static shared key**, same for all devices, no key management.
- Flaws disclosed in **2001**: short, repeating IVs let tools crack the key in minutes. Deprecated by 2003. Status: **broken — never use**.

#### WPA — Wi-Fi Protected Access (2003)
- Quick replacement for WEP that could run on **old hardware** (firmware update).
- Still RC4, but wrapped with **TKIP** (Temporal Key Integrity Protocol): a **new 128-bit key per packet**, so WEP-style attacks fail.
- **MIC** (Message Integrity Check, "Michael") instead of CRC-32; **sequence counter** stops replay attacks.
- **4-way handshake**, minimum **8-character** password, modes **WPA-PSK** (Personal) and **WPA-Enterprise** (802.1X/EAP).
- GfG lists the key as **256-bit**.

#### WPA2 (2004)
- Mandatory **AES** encryption in **CCMP** mode (Counter Mode with CBC-MAC Protocol) — replaces TKIP.
- Keys: **PTK** (pairwise, per client) and **GTK** (group, broadcast).
- Weakness: **KRACK** (Key Reinstallation Attack, 2017) on the 4-way handshake; offline **dictionary attack** on a captured handshake if the password is weak.

#### WPA3 (2018)
- **SAE** (Simultaneous Authentication of Equals, "Dragonfly") replaces PSK handshake — resists **offline dictionary attacks**.
- **Forward secrecy**: if the password leaks later, old captured traffic still cannot be decrypted.
- **Individualised encryption** per connection, even on open networks (Enhanced Open / OWE).
- **Wi-Fi Easy Connect**: add devices with no screen (IoT) by QR code.
- **WPA3-Enterprise 192-bit** mode for government/defence.

### WEP vs WPA
| Feature | WEP | WPA |
|---|---|---|
| Full name | Wired Equivalent Privacy | Wi-Fi Protected Access |
| Year | 1999 | 2003 |
| Encryption | RC4 stream cipher | RC4 + **TKIP** (AES in WPA2) |
| Key | 40-bit or 104-bit (24-bit IV) | 256-bit, dynamic per packet |
| Authentication | Open system or shared key | WPA-PSK or WPA-Enterprise |
| Integrity | CRC-32 | Message Integrity Check (MIC) |
| Key management | None | 4-way handshake |
| Replay protection | No | Yes (sequence counter) |
| Hardware | Current only | Old and new hardware |
| Status | Broken since 2001 disclosure | Better, but old |
- WPA works with older hardware; **minimum password 8 characters**; supports WPA-PSK and WPA-Enterprise (EAP).

### WPA2 vs WPA3
| Aspect | WPA2 | WPA3 |
|---|---|---|
| Encryption | AES (CCMP) | Individualised encryption per connection |
| Authentication | 4-way handshake (PSK) | **SAE** (Simultaneous Authentication of Equals) |
| Weakness | **KRACK** attack | Stronger against dictionary attacks |
| Forward secrecy | No | Yes |
| Setup help | Pre-shared key | Wi-Fi Easy Connect |
| Hardware | Widely supported | May need updates |
- WPA2 keys: **PTK** (pairwise) and **GTK** (group).

### All four at a glance
| Protocol | Cipher | Integrity | Key exchange | Security today |
|---|---|---|---|---|
| WEP | RC4 | CRC-32 | Static key | Very low |
| WPA | RC4 + TKIP | MIC (Michael) | 4-way handshake | Low |
| WPA2 | AES-CCMP | CBC-MAC | 4-way handshake | High (with strong password) |
| WPA3 | AES (GCMP-256 in 192-bit mode) | GMAC / CBC-MAC | SAE | Very high |
*(Integrity / GCMP details: not from GfG)*

### Personal vs Enterprise mode
| Mode | How users log in | Where used |
|---|---|---|
| **Personal (PSK / SAE)** | One shared password for everyone | Homes, small shops |
| **Enterprise (802.1X/EAP)** | Each user has own username/password or certificate, checked by a **RADIUS** server | Offices, universities, banks |
- GfG recommendation: **WPA3-Personal** for homes, **WPA3-Enterprise** for organisations, WPA2-AES only if WPA3 is not supported, **avoid WEP and open networks**.

### Common wireless attacks (concept + defence)
| Attack | What happens | Prevention |
|---|---|---|
| **War driving** | Attacker drives around with scanning software mapping weak/open Wi-Fi | Use WPA2/WPA3, hide nothing important on open networks |
| **WEP attack** | Weak, repeated IVs let tools recover the key | Stop using WEP |
| **WPA/WPA2 handshake cracking** | Capture handshake, guess password offline | Long random passphrase; WPA3-SAE |
| **Replay attack** | Old valid packets resent later | Sequence counters, nonces (WPA+) |
| **RF jamming** | Noise on 2.4/5 GHz makes devices drop | Detect with WIPS, use wired backup |
| **Wi-Fi spoofing / Evil twin / Rogue AP** | Fake AP with same SSID tricks users | WPA-Enterprise with server certificate, WIPS, user awareness, VPN |
| **Packet sniffing** | Capture frames (e.g. Wireshark) | Strong encryption, HTTPS, VPN |
| **Deauthentication attack** | Spoofed 802.11 deauth frames kick users off (DoS, or to capture handshake) | **802.11w** Protected Management Frames (mandatory in WPA3) *(not from GfG)* |
| **MITM** | Attacker sits between client and AP | HTTPS, VPN, certificate checks |

### Best practices for securing a Wi-Fi network
1. Use **WPA3** (or WPA2-AES); never WEP or WPA-TKIP.
2. Strong passphrase (12+ characters, mixed).
3. Change the router's **default admin password**; update firmware.
4. Disable **WPS** (PIN can be brute-forced) *(not from GfG)*.
5. Separate **guest network** from the main LAN.
6. Use **802.1X/RADIUS** in offices; deploy **WIPS** for rogue AP detection.
7. MAC filtering and hiding SSID are **weak** extras, not real security (MAC can be spoofed, SSID is still visible in frames).

### Common exam traps & quick MCQ facts
- WEP full form = **Wired Equivalent Privacy** (not "Wireless Encryption Protocol").
- WPA = **Wi-Fi Protected Access**; WPA2 uses **AES-CCMP**; WPA uses **TKIP**.
- WEP uses **RC4** with a **24-bit IV** and **CRC-32**.
- WEP 64-bit = 40-bit key + 24-bit IV; 128-bit = 104-bit key + 24-bit IV.
- **SAE** = Simultaneous Authentication of Equals — the WPA3 handshake.
- **KRACK** attacks WPA2's 4-way handshake.
- WPA3 adds **forward secrecy**; WPA2 does not.
- Minimum WPA passphrase = **8 characters** (max 63) *(max: not from GfG)*.
- Enterprise mode uses **802.1X + EAP + RADIUS**.
- Evil twin = fake AP with the same SSID; rogue AP = unauthorised AP plugged into the LAN.
- Deauthentication attack is a **DoS** attack on 802.11 management frames.
- Do not confuse **WPA** (Wi-Fi) with **WAF** (Web Application Firewall).
- Most secure listed option in an MCQ is usually **WPA3** (or WPA2-AES if WPA3 is absent).

### How to answer the previous questions
- **Bank MCQ with "WPA" as an option where the context is web application protection:** the correct concept is **WAF** (Web Application Firewall); WPA is a Wi-Fi protocol — read the options carefully.
- **"Which is the most secure Wi-Fi protocol?"** → WPA3 (then WPA2-AES, WPA, WEP).
- **"Difference between WEP and WPA / WPA2 and WPA3"** → use the two comparison tables (cipher, key, integrity, handshake, replay protection).
- **"What is an evil twin / rogue access point and how to prevent it?"** → fake AP; prevent with 802.1X server certificates, WIPS, VPN, user awareness.
- **"How do you secure a wireless network?"** → list the 7 best practices.

*Source (GfG): Difference between WEP and WPA, WPA3 vs WPA2 — https://www.geeksforgeeks.org/computer-networks/difference-between-wep-and-wpa/ , https://www.geeksforgeeks.org/computer-networks/what-is-wpa3-vs-wpa2/ ; Types of Wireless Security Encryption — https://www.geeksforgeeks.org/types-of-wireless-security-encryption/ ; Wireless Attacks — https://www.geeksforgeeks.org/types-of-wireless-and-mobile-device-attacks/*

## Access Control Models (DAC, MAC, RBAC, ABAC) & AAA (0, 0)

**Why it may come:** ACL, authentication and authorization already appear in the bank; access-control models are a standard security chapter topic.

### What is access control?
- **Simple idea:** in a bank branch, a customer can enter the hall, a cashier can enter the cash counter, and only the manager and one officer together can open the vault. Deciding **who can go where and do what** is access control.
- **Definition (GfG):** a security framework that determines **who can access** information, systems or physical spaces, and gives each user **only the right level** of access.
- It combines **authentication** ("who are you?") and **authorization** ("what may you do?").
- **Five parts:** authentication (reader/biometric), authorization (software), access (lock), management (users/roles), **audit** (logs all attempts with time, user ID, location).
- Two categories: **physical** (doors, badges, keycards, biometrics) and **logical** (passwords, MFA, firewalls, file permissions, database privileges).

| Step | The **AAA** name | The question it answers | Example |
|---|---|---|---|
| 1 | **Authentication** | **Who are you?** | password, OTP, certificate, fingerprint |
| 2 | **Authorization** | **What are you allowed to do?** | this user may read the table but not drop it |
| 3 | — | the access actually happens | the file opens, the command runs |
| 4 | **Accounting (Auditing)** | **What did you do?** | login time, commands issued, bytes transferred |

**Keep the first two apart — it is the single most common trap.** Authentication **proves
identity**; authorisation **grants permission**, and it only ever happens *after*
authentication succeeds. Logging in as a valid user and then being refused a file is
**authorisation** failing, not authentication. **Accounting** closes the loop and is what
makes **non-repudiation** possible: without a log nobody can prove who did what afterwards.
Every access passes identity check, permission check, and is then logged.

### Key terms
| Term | Meaning |
|---|---|
| **Subject** | The active entity asking for access (user, process) |
| **Object** | The resource being accessed (file, printer, table, room) |
| **Permission / right** | Allowed action: read, write, execute, delete |
| **Identification** | Claiming an identity (typing a username) |
| **Authentication** | Proving that identity (password, OTP, fingerprint) |
| **Authorization** | Granting rights after authentication |
| **Accountability / Accounting** | Recording what the subject did |
| **ACL** (Access Control List) | List attached to an **object** saying which subjects may do what |
| **Capability list** | List attached to a **subject** saying which objects it may use *(not from GfG)* |

### Principles behind every model *(standard security principles, not from GfG)*
- **Least privilege** — give only the minimum rights needed for the job.
- **Need-to-know** — even with clearance, see only data needed for your task.
- **Separation of duties** — one critical job split between two people (maker-checker in banks).
- **Default deny** — if no rule allows it, block it.

### Access control models
#### 1. DAC — Discretionary Access Control
- The **owner** of a resource decides who gets access, and users can pass rights to others.
- Based on **user identity**; implemented with ACLs (e.g. Windows NTFS permissions, Linux `rwx` owner/group/others).
- Flexible and cheap, but **lower security** — malware running as the user inherits all the user's rights.
- GfG example: you post an Instagram story and tag someone; they can repost it — **you** decide.

#### 2. MAC — Mandatory Access Control
- A **central authority** sets access using **security labels** (Top Secret, Secret, Confidential, Unclassified) and **clearances**. Users **cannot change** permissions.
- Very secure, rigid, complex. Used in military, government, **SELinux**.
- GfG example: Instagram "Close Friends" — only that group sees it and nobody can repost; Instagram controls the rule, not you.
- Classic MAC rule *(not from GfG)*: **Bell-LaPadula** (confidentiality) — "no read up, no write down".

#### 3. RBAC — Role-Based Access Control
- Permissions are given to **roles** (job functions); users get roles. Change a person's job → just change the role.
- Components: **Users, Roles, Permissions, Role assignments** (one user may have several roles, e.g. Student + Lab Assistant).
- GfG implementation steps: 1) define roles, 2) assign permissions to roles, 3) assign users to roles, 4) enforce, 5) modify when business changes, 6) audit and monitor.
- Example: HR staff cannot create network accounts; a bank teller role can post deposits but cannot approve loans.
- Limits: initial setup takes time; big firms may need many roles ("role explosion"); poor design causes overlap.

#### 4. ABAC — Attribute-Based Access Control
- Decision uses **attributes** of the user (department, clearance), resource (sensitivity), action and **environment** (time, location, device).
- Very flexible and dynamic — suited to **cloud** and **zero trust**.
- Example: "Doctors may read records of patients in their own ward, from a hospital device, during their shift."

#### 5. Rule-Based Access Control (Ru-BAC)
- Predefined system **rules**, often time/context based, applied automatically to everyone.
- Example: students may enter the lab only during class hours; a firewall rule set is rule-based.

#### 6. Or-BAC — Organisation-Based Access Control
- Policy is defined at **organisation level**, separate from the technical implementation. Useful for large enterprises.

### Comparison of models
| Model | Who decides | Security | Flexibility | Example |
|---|---|---|---|---|
| **DAC** Discretionary | Resource owner | Flexible, lower | High | Personal computers, file sharing |
| **MAC** Mandatory | Central authority, labels/clearances | Very high, rigid | Low | Military, government, SELinux |
| **RBAC** Role-based | Job role | Easy to manage | Medium | HR staff cannot create network accounts |
| **ABAC** Attribute-based | User, device, environment attributes | Very flexible | Very high | Cloud, zero trust |
| **Rule-based** | Predefined rules (time etc.) | Automatic | Medium | Lab open only in class hours |
| **Or-BAC** Organisation-based | Policy separate from technology | For big firms | Medium | Enterprise policy |

#### DAC vs MAC (GfG)
| Aspect | DAC | MAC |
|---|---|---|
| Control authority | Owner decides | System/admin strictly controls |
| Permission transfer | Users can share | Users cannot modify |
| Management | Flexible and easy | Strict, rigid policies |
| Security level | Lower, user-dependent | High, system-enforced |
| Basis | User identity | Clearances and classification levels |
| Weakness | Misuse and malware | Complex, costly to maintain |
| Primary use | Commercial, everyday | Military, government |
- DAC vs MAC in one line: DAC gives control to the data owner (flexible, less secure); MAC uses strict system rules (rigid, highly secure).

#### RBAC vs ABAC *(not from GfG)*
| RBAC | ABAC |
|---|---|
| Access by role only | Access by many attributes + context |
| Simple to audit | Fine-grained, dynamic |
| Can cause role explosion | Policies are more complex to write |

### Example: Linux permissions (DAC in practice)
```bash
ls -l report.txt
# -rw-r----- 1 rahim accounts 2048 Jan 1 report.txt
chmod 640 report.txt   # owner rw-, group r--, others ---
chown karim report.txt # change owner (needs root)
```
- `rw-` (6) owner can read/write; `r--` (4) group can read; `---` (0) others nothing.
- The **owner** decides with `chmod` — that is why this is **discretionary**.

### AAA — Authentication, Authorization, Accounting
- **AAA (GfG):** an architectural framework to gain access to computer resources, **enforce policies** and **audit usage**.
1. **Authentication** — checks the user's credentials against the stored database.
2. **Authorization** — decides how much of the network and which services the user may use.
3. **Accounting** — measures usage: **login time, data sent, data received, logout time** — used for billing, auditing, capacity planning.

| Step | Who talks to whom | What moves |
|---|---|---|
| 1 | **User → network device (NAS: switch, router, VPN gateway, Wi-Fi AP)** | login credentials |
| 2 | **NAS → AAA server** | an Access-Request carrying those credentials |
| 3 | **AAA server → NAS** | Access-**Accept** (with the user's rights) or Access-**Reject** |
| 4 | **NAS → AAA server** | accounting records: session start, stop, duration, bytes |

The point of the design is **central control**: credentials live on **one server**, not on
every switch, so disabling one account locks the user out of the whole estate at once.

| | **RADIUS** | **TACACS+** |
|---|---|---|
| Transport / port | **UDP** 1812 (auth), 1813 (acct) | **TCP** 49 |
| What it encrypts | **only the password** | the **entire packet body** |
| AAA split | **authentication and authorization combined** | **all three separated**, so authorisation can be managed on its own |
| Typical use | **network access**: Wi-Fi 802.1X, VPN, dial-up | **device administration**: who may run which command on a router |
| Origin | open standard (RFC) | Cisco |

#### RADIUS vs TACACS+
| Feature | RADIUS | TACACS+ |
|---|---|---|
| Full form | Remote Authentication Dial-In User Service | Terminal Access Controller Access-Control System Plus |
| Developer | Open standard | Cisco proprietary |
| Transport | **UDP 1812** (auth), **1813** (accounting) | **TCP 49** |
| Encryption | Only the **password** | **Entire** packet body |
| AAA separation | Authentication + authorization combined | All three separated |
| Typical use | Network access (Wi-Fi 802.1X, VPN) | Device administration (router/switch login) |
- AAA advantages (GfG): scalability, centralised control, standard protocols, unique user credentials. Disadvantages: complex RADIUS setup, choosing server software, on-premises maintenance.

### Common exam traps & quick MCQ facts
- Authentication comes **before** authorization.
- Accounting = **tracking usage** (third A), not authentication.
- **DAC** = owner decides; **MAC** = system/labels decide; **RBAC** = job role decides.
- MAC uses **security labels/clearances**; used in **military**; SELinux is MAC.
- Linux file `chmod` permissions are an example of **DAC**.
- ABAC is the model used for **zero trust / cloud** fine-grained policy.
- Least privilege = minimum rights needed.
- ACL is attached to the **object**; capability list to the **subject**.
- RADIUS uses **UDP** (1812/1813); TACACS+ uses **TCP 49**.
- TACACS+ encrypts the whole payload; RADIUS encrypts only the password.
- Audit/logging gives **accountability** and supports **non-repudiation**.

### How to answer the previous questions
- **"What is access control? Describe its types"** → definition, five components, then DAC/MAC/RBAC/ABAC/rule-based with one example each (comparison table).
- **"Difference between DAC and MAC"** → use the GfG DAC vs MAC table.
- **"Authentication vs authorization"** → who you are vs what you can do; authentication first.
- **"What is AAA?"** → three As with accounting fields; mention RADIUS/TACACS+.
- **"What is an ACL?"** → list on an object of subjects + allowed actions; e.g. router ACL or file ACL.

*Source (GfG): Access control and its types — https://www.geeksforgeeks.org/ethical-hacking/access-control-and-its-types/ ; Difference between DAC and MAC — https://www.geeksforgeeks.org/computer-networks/difference-between-dac-and-mac/ ; Role-based access control — https://www.geeksforgeeks.org/ethical-hacking/role-based-access-control-1/ ; AAA — https://www.geeksforgeeks.org/what-is-aaa-authentication-authorization-and-accounting/ ; TACACS+ vs RADIUS (search summary) — https://www.geeksforgeeks.org/difference-between-tacacs-and-radius/*

## Kerberos Authentication (0, 0)

**Why it may come:** LDAP and authentication are already asked; Kerberos is the standard network login protocol behind Active Directory.

### What is Kerberos?
- **Simple idea (amusement park):** you show your ID once at the main gate and buy a **wristband** (TGT). For each ride you show the wristband at a ticket booth and get a **ride ticket** (service ticket). You never show your ID card at every ride. Kerberos works the same way for computers.
- **Definition (GfG):** a **centralised authentication protocol** made at **MIT**. "Kerberos provides a centralized authentication server whose function is to authenticate users to servers and servers to users." It uses a trusted third party, the **Key Distribution Center (KDC)**, and **symmetric keys**. It gives **time-limited tickets**, so passwords are not sent again and again.
- Name comes from the three-headed dog of Greek myth — three parties: **client, server, KDC**.
- Default port **88** (TCP/UDP); current version **Kerberos v5** (RFC 4120) *(not from GfG)*.

![Kerberos message flow: the user exchanges messages 1 and 2 with the Authentication Server, messages 3 and 4 with the Ticket Granting Server inside the Kerberos realm, and messages 5 and 6 with the application server](images/kerberos-gfg.webp)

*Kerberos, numbered exactly as the exchange happens. **(1)** the user asks the **Authentication Server** to log in; **(2)** the AS returns a **TGT (Ticket Granting Ticket)** encrypted with a key derived from the user's password — so a wrong password simply fails to decrypt it, and **the password itself never crosses the network**. **(3)** the user presents that TGT to the **TGS** asking for a particular service; **(4)** the TGS issues a **service ticket**; **(5, 6)** the user presents that ticket to the application server and is let in. The whole point is **single sign-on**: one password entry buys tickets for every service, because steps 3-6 repeat without touching the password again. Three facts that get asked: Kerberos uses **symmetric-key cryptography** (and a **trusted third party, the KDC = AS + TGS**); tickets carry **timestamps and expire**, which is what blocks a **replay attack** — and therefore **all clocks must be synchronised** (typically within 5 minutes, hence NTP); and it runs on **port 88** and is the default authentication in **Windows Active Directory**. The weakness is obvious from the diagram: the **KDC is a single point of failure**. (Diagram: GeeksforGeeks, "Kerberos".)*
The client first gets a TGT, then a service ticket, then reaches the server.

### Why was it needed?
- In an open network, sending passwords to every server is dangerous (sniffing, replay).
- Every server keeping its own password list is hard to manage.
- Kerberos gives: **password never travels on the network**, **one login for many services (SSO)**, **mutual authentication** (client also verifies server), and tickets that **expire**.

### Components
| Component | Role |
|---|---|
| **AS (Authentication Server)** | Checks user credentials at login, issues **TGT** (Ticket Granting Ticket) + session key |
| **TGS (Ticket Granting Server)** | Takes a TGT, issues a **service ticket** for a particular server |
| **Database** | Stores user credentials (secret keys) and permissions |
| **KDC** | Usually runs both AS and TGS (+ database) |
| **Principal** | Any user or service with an identity in Kerberos *(not from GfG)* |
| **Realm** | An administrative domain served by one KDC, e.g. `BANK.LOCAL` *(not from GfG)* |

### Key terms
- **TGT** — "pass" proving you logged in; encrypted with the **TGS's key**, so the user cannot alter it.
- **Service ticket** — pass for one service; encrypted with that **service's key**.
- **Session key** — temporary symmetric key shared by client and TGS (or client and server).
- **Authenticator** — client name + **timestamp**, encrypted with the session key; proves the ticket is being used by its real owner and stops **replay**.
- **Timestamp / lifetime** — tickets expire (often about 10 hours); clocks must be in sync (typically within 5 minutes) *(numbers: not from GfG)*.

### Six steps (GfG)
1. **User request** — user logs in and asks the AS for access.
2. **AS verification** — AS checks the database and sends **TGT + session key**, encrypted with a key derived from the user's password.
3. **TGT decryption** — the user's machine decrypts the reply with the password-derived key and sends **TGT + authenticator** to the TGS.
4. **TGS processing** — TGS validates the TGT and issues a **service ticket** (+ new session key).
5. **Service request** — user sends the service ticket + new authenticator to the application server.
6. **Access granted** — server decrypts the ticket with its own key, verifies, and grants access (optionally proves itself back → mutual authentication).

```
 Client                     KDC (AS + TGS)                  File server
   | --- AS_REQ (user ID) ------> |                               |
   | <-- AS_REP: TGT, {Ksess}Kuser |                              |
   | --- TGS_REQ: TGT + auth ----> |                              |
   | <-- TGS_REP: ticket, {K2}Ksess|                              |
   | --- AP_REQ: ticket + auth ------------------------------->   |
   | <-- AP_REP (optional, mutual auth) -----------------------   |
```
*(Message names AS_REQ/TGS_REQ/AP_REQ: not from GfG)*

### Where it is used
- **Microsoft Active Directory** (default Windows domain login), NFS, Samba; also SSH, POP, SMTP can use it.
- Uses (GfG): single user authentication by a central server, **Single Sign-On (SSO)**, **mutual** client–server verification, permission-based authorization, network security management.

### Strengths and weaknesses
| Strengths (GfG) | Limitations (GfG) |
|---|---|
| Strong, upgradeable encryption | Each service must be modified ("kerberised") |
| Password not sent over network | Poor in time-sharing environments |
| SSO and mutual authentication | KDC must always be online and secure — **single point of failure** |
| Dependable with strong password policies | Central key management; breach of KDC affects all services |
| Tickets expire automatically | Assumes client machines are secure; hard to scale very large |

- Attacks to defend against (GfG): **ticket forgery**, **brute force / credential stuffing**, malware and encryption **downgrade**. Defences: strong passwords, AES encryption types only, protect the KDC, short ticket lifetimes, monitor logs *(defences: not from GfG)*.

### Comparisons
#### Kerberos vs LDAP *(not from GfG)*
| Kerberos | LDAP |
|---|---|
| **Authentication protocol** (proves identity with tickets) | **Directory access protocol** (looks up users, groups, attributes) |
| Port 88 | Port 389 (636 for LDAPS) |
| Gives SSO | Stores the user database |
- In Active Directory they work **together**: LDAP is the directory, Kerberos does the login.

#### Kerberos vs RADIUS (GfG)
| Aspect | Kerberos | RADIUS |
|---|---|---|
| Main use | Network authentication with tickets | Centralised AAA for network access |
| SSO | Yes | No |
| Accounting | Not provided | Included |
| Scalability | Limited for very large networks | Highly scalable |

#### Kerberos vs NTLM *(not from GfG)*
- NTLM is older Windows challenge–response login, no mutual authentication, no third party. Kerberos replaced it as default from Windows 2000.

### Common exam traps & quick MCQ facts
- Kerberos was developed at **MIT** (Project Athena).
- Uses **symmetric-key** cryptography (not public key) and a **trusted third party** (KDC).
- KDC = **AS + TGS** (+ database).
- **TGT** = Ticket Granting Ticket — issued by the **AS**, not the TGS.
- Service tickets are issued by the **TGS**.
- Authenticator contains a **timestamp** → protects against **replay attacks**; so **clock synchronisation** is required.
- Provides **SSO** and **mutual authentication**.
- Default port **88**.
- Weak point: **KDC is a single point of failure**.
- Default authentication protocol of **Windows Active Directory**.
- Kerberos does authentication; it does **not** provide accounting.

### How to answer the previous questions
- No direct previous question yet; likely patterns:
- **"What is Kerberos? Explain its working with a diagram"** → definition, components table, six steps, flowchart.
- **"What is a TGT?" / "Who issues the service ticket?"** → TGT from AS; service ticket from TGS.
- **"Which protocol provides SSO in Windows domains?"** → Kerberos.
- **"How does Kerberos prevent replay attacks?"** → timestamped authenticator + ticket lifetime.
- **"Advantages and limitations"** → use the strengths/limitations table.

*Source (GfG): Kerberos — https://www.geeksforgeeks.org/computer-networks/kerberos/ ; Difference between Kerberos and RADIUS — https://www.geeksforgeeks.org/difference-between-kerberos-and-radius/. Port, realm, message names, LDAP/NTLM comparisons are (not from GfG).*

## PGP & S/MIME (Secure Email) (0, 0)

**Why it may come:** the bank asks "which algorithm is used in email security" and about email encryption; PGP and S/MIME are the standard answers.

### Why email needs extra security
- Normal email (SMTP) was designed in the early internet days. By default the message travels as **plain text** and can be read or changed by anyone on the path (mail servers, sniffers).
- SMTP also does not prove **who** sent the mail → spoofing and phishing.
- **Simple idea:** a normal email is a **postcard** — anyone handling it can read it. PGP/S/MIME turn it into a **sealed, signed envelope**: only the receiver can open it (confidentiality) and the receiver can check the sender's seal (authentication + integrity).
- Both PGP and S/MIME give **end-to-end** security: the message is protected from the sender's computer to the receiver's computer, not only on one link (unlike TLS between mail servers).

### Basics
- **PGP (Pretty Good Privacy):** encryption software (Phil Zimmermann, 1991 — *not from GfG*) giving **confidentiality, integrity and authentication** with a **hybrid** system (symmetric + public-key). Uses a **web of trust**, **user-managed keys**, **compresses data before encryption**, works on Windows, Linux, macOS. Used for emails **and files**. Open standard form: **OpenPGP** / GnuPG *(not from GfG)*.
- **S/MIME (Secure/Multipurpose Internet Mail Extensions):** a protocol that secures **MIME** email (MIME, 1991, let email carry attachments — images, audio, video, documents). Uses public-key **certificates issued by a CA** (X.509). Gives authentication, integrity, encryption and **non-repudiation**; built into Outlook, Apple Mail, etc.

### PGP services
| Service | How PGP does it | Algorithms (GfG examples) |
|---|---|---|
| **Authentication** (digital signature) | Hash message, encrypt hash with sender's **private** key | SHA-1 + RSA (or DSS) |
| **Confidentiality** | Encrypt message with a one-time **session key**; encrypt that key with receiver's **public** key | CAST-128, IDEA, 3DES + RSA |
| **Compression** | Compress after signing, before encryption | ZIP |
| **Email compatibility** | Convert binary to ASCII text *(not from GfG)* | Radix-64 |
| **Segmentation** | Split long messages *(not from GfG)* | — |

### How PGP authentication works (GfG)
**Sender**
1. Pass the message M through a hash function (**SHA-1**) → hash H(M).
2. Encrypt H(M) with the **sender's private key** → digital signature.
3. Attach the signature to the message.
4. Compress message + signature and send.

**Receiver**
1. Decompress.
2. Decrypt the signature with the **sender's public key** → original hash.
3. Hash the received message with the same function.
4. Compare: **equal → authentic and unchanged**; different → forged or altered.

### How PGP confidentiality works (GfG)
**Sender**
1. Compress the message.
2. Generate a random **session key Ks**; encrypt the message with Ks using a symmetric cipher (CAST-128 / IDEA / 3DES).
3. Encrypt Ks with the **receiver's public key** (RSA).
4. Send encrypted message + encrypted key together.

**Receiver**
1. Decrypt Ks with **own private key**.
2. Decrypt the message with Ks.
3. Decompress to get the original.

| # | Step | Why this step exists |
|---|---|---|
| 1 | **Hash the message and sign the digest with the sender's private key** | gives **authentication, integrity and non-repudiation** |
| 2 | **Compress** (ZIP) | smaller message, and it also **removes patterns** that would help a cryptanalyst |
| 3 | **Encrypt the compressed message with a fresh random session key** (symmetric: AES/IDEA/3DES) | symmetric crypto is **fast enough for the whole message** |
| 4 | **Encrypt that session key with the receiver's public key** (RSA) | solves key distribution — only the receiver can unwrap it |
| 5 | **Send** message + signature + wrapped session key together | the receiver reverses every step |

This is the standard **hybrid (digital envelope)** pattern: **asymmetric crypto carries only
the small session key, symmetric crypto carries the bulk data** — the same compromise TLS
makes, and for the same reason. Note the order: **sign first, then compress, then encrypt**,
so the signature covers the original text. The difference from **S/MIME** is trust, not
mechanism: **PGP uses a decentralised "web of trust"** where users sign each other's keys,
while **S/MIME relies on X.509 certificates from a Certificate Authority**, which is why
S/MIME is what corporate mail clients use.
The message is signed and encrypted, and only the receiver's private key unlocks the session key. (Single combined flow is a common description, not from GfG.)

- **Why hybrid?** Symmetric encryption is **fast** for long messages; public-key encryption solves **key distribution**. So the big message uses a symmetric key, and only the small session key uses RSA.
- **Combined (GfG):** PGP applies authentication **and** confidentiality together: sign first, then compress, then encrypt.

### Which key is used where? (exam favourite)
| Action | Key used |
|---|---|
| Sender signs | **Sender's private key** |
| Receiver verifies signature | **Sender's public key** |
| Sender encrypts session key | **Receiver's public key** |
| Receiver decrypts session key | **Receiver's private key** |

### How S/MIME works (GfG)
1. The user gets a key pair and an **X.509 certificate** from a trusted **CA**.
2. Sender signs the message with own private key (sender authenticity, non-repudiation).
3. Message and attachments are encrypted using the **recipient's public key** (in practice via a symmetric content key, like PGP — *not from GfG*).
4. Encrypted mail travels normally through **SMTP**.
5. Recipient decrypts with their **private key** and verifies the signature with the sender's certificate.
- Applications: corporate mail, government classified mail, legal documents, international business, anti-phishing/anti-spoofing.

### Web of trust vs CA (trust models)
| Web of trust (PGP) | Certificate Authority (S/MIME) |
|---|---|
| Users sign each other's public keys | A trusted CA signs the certificate |
| Decentralised, no central authority | Centralised hierarchy (root CA → intermediate → user) |
| Free, flexible | Costs money, needs PKI |
| Hard for non-technical users | Built into email clients, easy in enterprises |

### PGP vs S/MIME
| Feature | PGP | S/MIME |
|---|---|---|
| Scope | Email and files | Mostly email (with multimedia attachments) |
| Trust model | Web of trust | Certificate Authority |
| Key management | User-controlled, manual exchange | Central, issued certificates |
| Users | Individuals, personal/office | Organisations, enterprises, industry |
| Implementation | Harder for non-technical users | Built into email clients |
| Cost | Cheaper | More expensive (certificates, infrastructure) |
| Designed for | Plain text mainly | Email + multimedia |
| Encryption / signature / integrity | Yes | Yes |

### Related email-security protocols (for comparison, not from GfG)
| Protocol | What it protects |
|---|---|
| **SMTPS / STARTTLS** | Encrypts the link between mail servers/clients (not end-to-end) |
| **SPF** | Lists which servers may send mail for a domain |
| **DKIM** | Domain signs outgoing mail headers/body |
| **DMARC** | Policy using SPF + DKIM to reject spoofed mail |
| **PEM** (Privacy Enhanced Mail) | Older email security standard, replaced by S/MIME/PGP |

### Advantages and disadvantages
- **PGP advantages (GfG):** strong encryption, confidentiality, digital signatures, hybrid cryptography.
- **PGP disadvantages (GfG):** complex to use, difficult key management, misconfiguration risks, **no anonymity** (sender/receiver still visible).
- **S/MIME advantages (GfG):** message verification, integrity, **non-repudiation**, encryption, secure multimedia transfer, privacy.
- **S/MIME disadvantages** *(not from GfG)*: certificates cost money and expire; webmail support is limited; headers (subject line) are not encrypted.

### Common exam traps & quick MCQ facts
- PGP = **Pretty Good Privacy**; S/MIME = **Secure/Multipurpose Internet Mail Extensions**.
- PGP is **hybrid** (symmetric + asymmetric).
- PGP uses **web of trust**; S/MIME uses **CA / X.509 certificates**.
- PGP **compresses before encryption** (and after signing).
- Typical PGP algorithms: **RSA**, SHA-1, **IDEA**, CAST-128, 3DES.
- Session key is **one-time** and random.
- Signing uses the **sender's private** key; encrypting uses the **receiver's public** key.
- S/MIME extends **MIME**, which allowed attachments in email.
- Both provide **end-to-end** protection; TLS on SMTP is only **hop-by-hop**.
- PGP does **not** give anonymity.
- "Which algorithm is used in email security?" → **PGP** (or S/MIME; RSA inside).

### How to answer the previous questions
- **"Which algorithm/protocol is used for email security?" (bank MCQ)** → PGP (S/MIME also correct if PGP is absent); mention it uses RSA + a symmetric cipher.
- **"How is email encrypted?" (written)** → explain PGP confidentiality steps (session key + receiver's public key) and authentication steps (hash + sender's private key); draw the flow.
- **"Difference between PGP and S/MIME"** → use the comparison table (trust model, key management, users, cost).
- **"What services does PGP provide?"** → authentication, confidentiality, compression, email compatibility, segmentation.

*Source (GfG): PGP vs S/MIME — https://www.geeksforgeeks.org/computer-networks/difference-between-pgp-and-s-mime/ ; PGP Authentication and Confidentiality — https://www.geeksforgeeks.org/computer-networks/pgp-authentication-and-confidentiality/ ; What is S/MIME — https://www.geeksforgeeks.org/what-is-s-mime/. The single combined flow diagram, Radix-64/segmentation, SPF/DKIM/DMARC table are (not from GfG).*

## Penetration Testing & Ethical Hacking Phases (0, 0)

**Why it may come:** white-hat / ethical hacking and SQL-injection tools already appear in MCQs.

### What is it?
- **Simple idea:** a bank hires a trusted locksmith to try to break into its own vault — with written permission — so it can fix the weak locks before real robbers come. That is ethical hacking / penetration testing.
- **Ethical hacking** = testing systems with the owner's **permission** to find weaknesses before attackers do. It "simulates real-world cyberattacks in a controlled and legal environment" (GfG).
- **Penetration testing (pen test)** = "a practice where a **simulated cyber attack** is conducted on your computer systems to find and fix any weak spots before real attackers can exploit them" (GfG). It proves whether a weakness can really be exploited.
- **Vulnerability assessment** only **lists** weaknesses (scanning); a pen test goes further and tries to **exploit** them safely.

### Types of hackers (quick recall)
| Hat | Who | Permission? |
|---|---|---|
| **White hat** | Ethical hacker / pen tester | Yes |
| **Black hat** | Criminal hacker | No |
| **Grey hat** | Hacks without permission but without bad intent, then reports | No |
| Script kiddie | Uses ready tools without deep skill | No |
| Hacktivist | Hacks for a political/social cause | No |

### Five phases of hacking (GfG)
![Five penetration testing methods listed: External Testing, Internal Testing, Blind Testing, Double-Blind Testing and Targeted Testing](images/pentest-methods-gfg.webp)

*The five ways an engagement can be set up — and they are a different axis from the **five phases** the steps above describe, so keep both. **External** attacks the internet-facing assets from outside; **Internal** simulates an attacker who is already inside (a malicious employee or a stolen laptop); **Blind** gives the tester only the company name, so it reproduces what a real outsider could learn; **Double-blind** additionally keeps the **security team unaware**, which tests detection and response, not just the systems; **Targeted** has tester and defender working together openly as a training exercise. The related vocabulary is **black box** (no internal knowledge), **white box** (full source and architecture) and **grey box** (partial). Whatever the method, the phases run in the same order — **Reconnaissance → Scanning → Gaining access → Maintaining access → Covering tracks → Report** — and the one thing that makes all of it **ethical hacking rather than a crime is prior written authorisation (the scope and rules of engagement)**. (Diagram: GeeksforGeeks, "Penetration Testing".)*
Five phases of hacking, followed by the report that testers write.

| Phase | Work | Tools |
|---|---|---|
| 1 Reconnaissance (footprinting) | Collect domain, IP, DNS info; passive (Google, WHOIS, LinkedIn) or active (ping sweep, DNS queries) | WHOIS, Maltego, theHarvester, Recon-ng, Google dorking |
| 2 Scanning | Open ports, services, OS, software versions, vulnerabilities; port scan, vulnerability scan, network mapping | Nmap, Nikto, OpenVAS, Nessus, Netdiscover |
| 3 Gaining access | Exploit flaws: SQLi, XSS, password cracking, buffer overflow, outdated software | Metasploit, SQLmap, Burp Suite, Hydra, BeEF |
| 4 Maintaining access | Privilege escalation, lateral movement, persistence, data exfiltration | Meterpreter, Mimikatz, Empire, PowerSploit |
| 5 Covering tracks | Clear logs, hide files/processes, change timestamps (attackers only; testers usually skip) | Rootkits, Timestomp, Clearev |
- After all phases, testers write a **report** with fixes.
- GfG examples: Nmap shows ports 80 and 443 open with an **outdated Apache** (scanning); SQLmap tests a login form for SQL injection (gaining access); Mimikatz shows whether stored credentials could give full admin control (maintaining access).

#### Passive vs active reconnaissance
| Passive | Active |
|---|---|
| No direct contact with target | Directly touches target systems |
| Google, social media, WHOIS, job posts | Ping sweep, port scan, DNS queries |
| Hard to detect | Can be detected by IDS/logs |

### Pen-testing stages (GfG pen-test page — 5 stages)
1. **Planning and reconnaissance** — agree scope, goals, rules; gather info.
2. **Scanning** — static (code review) and dynamic (running app) analysis; find ports, services, vulnerabilities.
3. **Gaining access** — exploit to show what an attacker could do.
4. **Maintaining access** — check whether access can persist (shows how serious it is).
5. **Analysis and reporting** — vulnerabilities, impact, evidence, **remediation** advice.

#### PTES — Penetration Testing Execution Standard (7 phases)
Pre-engagement interactions → Intelligence gathering → Threat modelling → Vulnerability analysis → Exploitation → Post-exploitation → Reporting.

### Types of pen test
#### By tester's knowledge
| Type | Tester knows | Simulates | Example |
|---|---|---|---|
| **Black box** | Nothing | Outside attacker | Only the company name is given |
| **Grey box** | Partial (e.g. a normal user login) | Insider with limited rights / attacker after a breach | Tester gets a customer account |
| **White box** (clear/glass box) | Everything — source code, architecture, credentials | Deep internal review | Full code and network diagram given |

#### By method (GfG)
- **External** — attacks internet-facing assets (website, mail server, DNS).
- **Internal** — from inside the LAN; simulates a malicious insider or stolen account.
- **Blind** — tester gets only the target's name.
- **Double-blind** — the security team is also **not told**, so their real response is tested.
- **Targeted** — tester and IT team work together, seeing each step in real time.

#### By target *(common classification, not from GfG)*
Network, web application, wireless, mobile (Android/iOS), social engineering (phishing tests), physical, cloud.

### Rules of engagement (GfG "critical rules")
- **Written authorization** before any test — without it, it is a crime (in Bangladesh, the Cyber Security / Digital Security law punishes illegal access — *not from GfG*).
- Clearly defined **scope** (which IPs, apps, time window).
- **Do not damage** systems or data; preserve availability.
- Keep findings **confidential**; report responsibly.
- Document every step.

### Penetration testing vs ethical hacking (GfG)
| Aspect | Penetration testing | Ethical hacking |
|---|---|---|
| Goal | Find vulnerabilities in a target environment | Find flaws using all attack techniques |
| Scope | Specific, defined area | Wide, organisation-wide (people, process, technology) |
| Expertise | Domain-specific | Broad knowledge |
| Paperwork | Less | More (legal agreements) |
| Duration | Short, time-boxed | Longer, continuous |
| Access | Only designated systems | Wide access |
- In short: ethical hacking is the **wide idea**; pen testing is one **focused, time-limited test** inside it.

### Vulnerability assessment vs penetration testing *(not from GfG)*
| Vulnerability assessment | Penetration test |
|---|---|
| Finds and lists weaknesses | Tries to exploit them |
| Mostly automated scanners | Manual + automated |
| Breadth (many issues) | Depth (how far an attacker gets) |
| Frequent (monthly) | Periodic (yearly, after big changes) |

### Common tools (GfG)
- **Nmap** — network discovery and port scanning.
- **Nessus / OpenVAS** — vulnerability scanners.
- **Wireshark** — packet capture and analysis.
- **Burp Suite** — web application testing proxy.
- **Metasploit** — exploitation framework.
- **SQLmap** — tests for SQL injection.
- **Hydra** — password-guessing (brute force) tester.
- **Kali Linux** — OS that bundles these tools *(not from GfG)*.

### Advantages and limits
- **Advantages (GfG):** finds weaknesses before attackers, validates security controls, helps prioritise risks, reduces breach chance, raises awareness, supports **compliance** (PCI DSS, HIPAA, ISO 27001).
- **Limits (GfG):** narrow, time-limited scope may miss issues; costs time and skilled people; risk of service disruption if badly planned.

### Common exam traps & quick MCQ facts
- First phase = **Reconnaissance / footprinting**; last attacker phase = **covering tracks**.
- Ethical hacker = **white hat**.
- **Black box** = no knowledge; **white box** = full knowledge; **grey box** = partial.
- **Double-blind**: even the defenders do not know about the test.
- Nmap = **port scanner**; Nessus = **vulnerability scanner**; Wireshark = **packet sniffer/analyser**; SQLmap = **SQL injection** tool; Metasploit = **exploitation framework**; Burp Suite = **web app** testing.
- WHOIS = **passive** reconnaissance.
- Pen test **needs written permission**; scope must be agreed first.
- Vulnerability scan finds; pen test **exploits**.
- PTES has **7** phases; the classic hacking model has **5**.

### How to answer the previous questions
- **"Who is a white-hat hacker?" (MCQ)** → an ethical hacker who tests with permission.
- **"Which tool is used for SQL injection testing?" (MCQ)** → SQLmap (Burp Suite for general web testing).
- **"What is penetration testing? Describe its phases" (written)** → definition, the five phases table with one tool each, then mention the report.
- **"Black box vs white box testing"** → use the knowledge table.
- **"Difference between ethical hacking and pen testing / vulnerability assessment"** → use the two comparison tables.

*Source (GfG): 5 Phases of hacking — https://www.geeksforgeeks.org/ethical-hacking/5-phases-hacking/ ; What is penetration testing — https://www.geeksforgeeks.org/penetration-testing/ ; Difference between penetration testing and ethical hacking — https://www.geeksforgeeks.org/computer-networks/difference-between-penetration-testing-and-ethical-hacking/ ; PTES (search summary) — https://www.geeksforgeeks.org/software-engineering/penetration-testing-execution-standard-ptes/*

## Risk Management & Vulnerability Management (0, 0)

**Why it may come:** "threat, vulnerability and risk" is already a written question; risk assessment is the next logical step.

### Simple idea first
- Your house has a **broken window** (vulnerability). There are **thieves** in the area (threat). A thief could climb in through that window (**exploit**). The chance that this happens, and how much you would lose, is the **risk**. Fixing the window or installing a grill is a **control**.
- **Risk management** = finding these risks, measuring them, and deciding what to do about each one, again and again.
- **Vulnerability management** = the continuous job of finding and fixing technical weaknesses (missing patches, bad settings).

### Key terms
| Term | GfG meaning | Example |
|---|---|---|
| **Asset** | Anything of value: data, server, people, reputation | Customer database |
| **Threat** | Any entity, event or condition able to damage systems | Hacker, malware, flood, insider |
| **Threat source / agent** | Method or actor that exploits a weakness, on purpose or by accident | Phishing email with a malware link |
| **Vulnerability** | A weakness in software, hardware, network, OS or process | Unpatched server, default password |
| **Exploit** | Code, technique or attack method that abuses a vulnerability | Specially crafted request against a known flaw |
| **Risk** | Probability a threat exploits a vulnerability **and** the harm caused | Data theft from the database |
| **Impact** | Loss if it happens | Fines, downtime, lost trust |
| **Likelihood** | Chance it happens | High if internet-facing and well-known flaw |
| **Control / safeguard** | Measure that reduces risk | Patch, firewall, MFA, backup |

- **Threat types (GfG):** malware (ransomware, trojan, worm, spyware, rootkit); network (DDoS, ARP spoofing, DNS poisoning, sniffing); insider (privilege misuse, data leakage, credential sharing); physical (theft, fire, flood, power failure, sabotage).

### Formulas
- **Risk = Likelihood × Impact** (GfG).
- **A + T + V = R** — Assets + Threats + Vulnerabilities together make Risk (GfG "Set-1"). No asset, no threat, or no vulnerability → no risk.
- NIST SP 800-30: risk is "a function of the likelihood of a given threat-source exercising a particular potential vulnerability, and the resulting impact".
- Quantitative formulas *(standard, not from GfG)*:
  - **SLE** (Single Loss Expectancy) = Asset Value (AV) × Exposure Factor (EF)
  - **ALE** (Annual Loss Expectancy) = SLE × ARO (Annualised Rate of Occurrence)

#### Worked example 1 — qualitative score
Scale 1–5 for likelihood and impact.
| Risk | Likelihood | Impact | Score = L × I | Level |
|---|---|---|---|---|
| Ransomware on file server | 4 | 5 | 20 | Critical |
| Laptop theft | 3 | 3 | 9 | Medium |
| Flood in data centre (3rd floor) | 1 | 5 | 5 | Low |
Treat the highest score first.

#### Worked example 2 — ALE *(not from GfG)*
- A web server is worth 10,00,000 Tk. A DDoS outage destroys 20% of its value per event → EF = 0.2.
- SLE = 10,00,000 × 0.2 = **2,00,000 Tk**.
- Expected 3 attacks per year → ARO = 3. ALE = 2,00,000 × 3 = **6,00,000 Tk/year**.
- A DDoS protection service costing 2,00,000 Tk/year that cuts ARO to 0.5 gives new ALE = 1,00,000. Saving = 6,00,000 − 1,00,000 − 2,00,000 = **3,00,000 Tk** → worth buying.

### Risk levels (GfG)
| Level | Sign |
|---|---|
| Low | Hard to exploit, small impact |
| Medium | Needs conditions, moderate impact |
| High | Easy to exploit, big impact |
| Critical | Public attack surface, reliable exploit, severe impact |

### Vulnerability sources (GfG)
- **Software:** buffer overflow, SQLi, XSS, RCE. **Configuration:** default passwords, open ports, weak passwords, bad firewall rules. **OS:** missing updates, unsupported OS, insecure services. **Network:** unencrypted protocols, weak Wi-Fi, misconfigured routers.
- **Exploit types:** remote, local, privilege escalation, web-application, memory corruption.
- GfG real examples: **unpatched web server** (threat = criminal scanning; vulnerability = known RCE; risk = full server control) and **weak employee password** (threat = brute force; vulnerability = weak password without MFA; risk = access to mail and files).

### Risk management process (GfG, six stages)
![The risk management process in four stages: Risk Identification, Risk Assessment, Risk Monitoring and Risk Planning](images/risk-management-process-gfg.webp)

*Risk management as a **loop, not a one-off project** — the last stage feeds back into the first, because new systems and new threats appear constantly. **Identify** what could go wrong (assets, threats, vulnerabilities); **Assess** each one, which in practice means **Risk = Threat x Vulnerability x Impact**, or more simply **likelihood x impact**, so that limited money goes to the biggest exposures first; **Plan** the response, and here there are exactly **four choices — avoid, reduce/mitigate, transfer (insurance, outsourcing) or accept** the risk; then **Monitor** continuously and go round again. Two definitions the exam separates: a **vulnerability** is the weakness itself, a **threat** is whatever might exploit it, and **risk** only exists where the two meet an asset that matters. Note also that **residual risk** — what is left after the controls are in place — never reaches zero, which is why acceptance is a legitimate answer. (Diagram: GeeksforGeeks, "Software Engineering - Risk Management".)*
Risk work is a loop: find, measure, reduce, and watch again.

1. **Context establishment** — mission, structure, locations, culture; budget, political and technical constraints.
2. **Risk assessment** — **identification** (assets, threats, vulnerabilities), **estimation** (likelihood, impact), **evaluation** (compare with acceptance level, rank).
3. **Risk mitigation / treatment** — choose controls.
4. **Risk communication** — tell management and staff.
5. **Monitoring and review** — risks change; re-assess.
6. **IT evaluation and assessment** — test the controls.
- Removing all risk is almost impossible; the goal is an **acceptable level** at the **least cost**.

### Risk treatment options
| Option (GfG name) | Meaning | Example |
|---|---|---|
| **Risk assumption / acceptance** | Accept the risk, keep running | Low-value test server |
| **Risk avoidance** | Stop the risky activity | Do not store card numbers at all |
| **Risk limitation / reduction** | Add controls to reduce likelihood or impact | Patch, MFA, backup |
| **Risk planning** | Prioritise and plan controls | Security roadmap |
| **Research and acknowledgement** | Admit the flaw, research fixes | Wait for vendor patch, monitor |
| **Risk transference** | Move the loss to someone else | Cyber insurance, outsourcing |

### Roles (GfG)
Senior management, CIO, system/information owners, business managers, **CISO/ISSO**, IT security practitioners, awareness trainers.

### Vulnerability management lifecycle (GfG search summary)
1. **Prepare and plan** — scope, policy.
2. **Identify assets and scan** — scanners like Nessus, OpenVAS.
3. **Prioritise / rank** — use **CVSS** score (0.0–10.0) plus business context.
4. **Remediate** — patch, reconfigure, or add compensating controls.
5. **Verify and monitor** continuously — rescan.
6. **Report and improve**.
- CVSS bands *(not from GfG)*: 0.1–3.9 Low, 4.0–6.9 Medium, 7.0–8.9 High, 9.0–10.0 Critical. **CVE** = public ID of a known vulnerability (e.g. CVE-2021-44228) *(not from GfG)*.

#### Risk-Based Vulnerability Management (RBVM, GfG)
- Instead of patching everything by CVSS alone, prioritise by **real-world threat, exploitability, business impact, asset criticality, CVSS and exposure** (internet-facing or not).
- Steps: objectives → asset recognition → vulnerability scanning → mitigation/remediation.
- Scoring methods: **CVSS**, **DREAD**, **FAIR** (money value), **OWASP Risk Rating**, **NIST RMF**.
| Aspect | Traditional VM | RBVM |
|---|---|---|
| Focus | Fix all by severity | Fix by business risk |
| Process | CVSS + fixed schedule | Risk + business impact |
| Benefit | Broad coverage | Best use of limited resources |
- RBVM drawbacks: costly tools/people, hard to scale, continuous monitoring, may ignore many small risks that combine.

### Comparisons
#### Threat vs vulnerability vs risk
| Threat | Vulnerability | Risk |
|---|---|---|
| Something that can cause harm | Weakness that can be used | Chance + damage of harm happening |
| Often outside our control | Under our control (we can fix) | Managed by reducing T or V or impact |
| Hacker, flood | Unpatched OS | Data loss from ransomware |

#### Qualitative vs quantitative risk analysis *(not from GfG)*
| Qualitative | Quantitative |
|---|---|
| Uses High/Medium/Low or 1–5 scales | Uses money values (SLE, ALE) |
| Fast, subjective | Slower, objective, needs data |

### Common exam traps & quick MCQ facts
- **Risk = Likelihood × Impact** (also Threat × Vulnerability × Impact in some books).
- A **vulnerability** is a weakness; a **threat** is a possible danger; an **exploit** is the method.
- A threat without a vulnerability gives **no** risk.
- Cyber insurance = **risk transfer**; stopping a service = **risk avoidance**.
- **Residual risk** = risk left after controls *(not from GfG)*.
- CVSS score range = **0.0 to 10.0**.
- CVE = Common Vulnerabilities and Exposures; CVSS = Common Vulnerability Scoring System.
- NIST **SP 800-30** = guide for risk assessment.
- ALE = SLE × ARO; SLE = AV × EF.
- Zero-day = vulnerability with **no patch yet**.

### How to answer the previous questions
- **"Define threat, vulnerability and risk with examples" (written)** → the key-terms table + the house analogy + GfG unpatched-server example; give Risk = Likelihood × Impact.
- **"What is risk management? Explain its steps"** → six-stage loop and treatment options.
- **"How would you assess the risk of X?"** → identify asset, threat, vulnerability → score likelihood and impact (example 1) → choose treatment.
- **"What is vulnerability management / CVSS?"** → lifecycle steps, CVSS 0–10, RBVM idea.

*Source (GfG): Threat, vulnerability, risk and exploit — https://www.geeksforgeeks.org/computer-networks/threat-vulnerability-risk-and-exploit/ ; Risk management for information security Set-1 — https://www.geeksforgeeks.org/risk-management-for-information-security-set-1/ ; Risk-based vulnerability management — https://www.geeksforgeeks.org/what-is-risk-based-vulnerability-management/ ; lifecycle/CVSS from search summary. SLE/ALE, CVSS bands, CVE and residual risk are (not from GfG).*

## Zero Trust Security Model (0, 0)

**Why it may come:** the exam pattern now mixes modern topics (MFA, VPN, cloud). Zero Trust is the modern replacement of perimeter firewalls.

### Idea
- **"Never trust, always verify."** No user or device is trusted just because it is inside the network.
- **Simple analogy:** the old model is a **castle with a moat** — once you cross the drawbridge (VPN/firewall), you can walk into every room. Zero Trust is a **modern hotel**: your key card is checked at **every door**, opens only **your** room, expires at checkout, and cameras watch the corridors.
- **Definition (GfG):** a modern cybersecurity framework that protects against data breaches, ransomware and insider attacks by making **every user, device and application prove it is legitimate before each access, wherever it is located**.
- Main standard: **NIST SP 800-207** (2020). Term "Zero Trust" made popular by **Forrester** (John Kindervag, 2010 — *not from GfG*).

| Step | Principle | What it replaces |
|---|---|---|
| 1 | **Verify explicitly** — authenticate **both the user and the device**, every time | "you are inside the office LAN, so you are trusted" |
| 2 | **Least privilege** — grant only the access needed, only for as long as it is needed | broad standing access once logged in |
| 3 | **Micro-segmentation** — each resource is its own protected zone | one flat internal network |
| 4 | **Continuous monitoring** — trust is **re-evaluated constantly**, not granted once per session | authenticate at the door and never again |

**The motto is "never trust, always verify"**, and the idea it kills is the old
**castle-and-moat** model — a hard perimeter with a soft, fully trusted inside. Zero Trust
**assumes the attacker is already inside**, so there is **no trusted network location at
all**: a request from the office LAN is treated exactly like one from a coffee shop. The
payoff is that a single compromised laptop no longer gives **lateral movement** across the
estate. The reference model is **NIST SP 800-207**.
Every request is checked, limited and watched.

### Why the old perimeter model fails
- In the old model, once someone enters the corporate network (via VPN or past the firewall) they can **move freely** — emails, customer data, finance.
- Today data and users are **outside** the office: cloud (SaaS), remote work, mobile, BYOD, partners. There is no single "inside" any more.
- GfG: **more than 45% of breaches** come from stolen or weak passwords — so a login alone must not give wide access.
- Attackers who get one foothold (phishing) use **lateral movement** to reach critical servers.

### Principles (GfG)
1. **Never trust, always verify** — no automatic trust.
2. **Least privilege** — minimum rights; **JIT** (Just-In-Time) and **JEA** (Just-Enough-Access) give temporary, minimal permissions.
3. **Microsegmentation** — split the network into small isolated zones; stops **lateral movement**.
4. **Continuous monitoring** — real-time detection of unusual activity.
5. **Device security** — only compliant, patched, trusted devices connect.
6. **Strong authentication (MFA)** — several factors, not just a password.

#### NIST 800-207 three core principles (GfG ZTA page)
| Principle | Meaning |
|---|---|
| **Verify explicitly** | Decide on every request using identity, device health, time, location, context |
| **Use least privilege** | Per-session, minimal, identity-based access; access to one resource does not give access to others |
| **Assume breach** | Expect attackers inside; micro-segment, encrypt end to end, monitor, have incident response |

### Zero Trust Architecture components (NIST, GfG)
| Component | Role | Plain-English job |
|---|---|---|
| **Subject** | the user or device making the request | who is asking |
| **PEP — Policy Enforcement Point** | sits **in the data path**, in front of the resource | **opens or closes the door**; nothing reaches the resource except through it |
| **PA — Policy Administrator** | relays the decision to the PEP and issues/revokes the session credential | **passes the verdict on** |
| **PE — Policy Engine** | makes the **allow/deny decision** using the trust algorithm | **the brain** |
| **Supporting inputs** | identity management, **CDM** (continuous diagnostics and mitigation), threat intelligence, device posture, SIEM logs | the evidence the PE judges on |

Reading it as one sentence: **the subject asks the PEP; the PEP consults the PA, which asks
the PE; the PE decides from live identity, device-health and threat data; the answer comes
back and the PEP lets the request through or kills it.** Together the PE and PA form the
**Policy Decision Point (PDP)**, and the split that matters is **PDP decides, PEP enforces**.
Because the PE re-checks on every request with current data, access **can be withdrawn
mid-session** the moment the device falls out of compliance. (Model: **NIST SP 800-207**.)
| Component | Job |
|---|---|
| **Policy Engine (PE)** | Makes the final allow/deny decision using policy + inputs; logs decisions |
| **Policy Administrator (PA)** | Opens/closes the path, creates session tokens, tells the PEP |
| **Policy Enforcement Point (PEP)** | Gateway/agent that actually enables, monitors and ends the connection |
| **CDM** (Continuous Diagnostics and Mitigation) | Reports device state: patches, software integrity, vulnerabilities |
| **Threat intelligence feeds** | New attacks, malware, vulnerabilities |
| **Identity management** | User accounts, roles, attributes |
- **Trust algorithm** inputs: access request, subject database, asset database, resource requirements, threat intelligence.
- PE + PA together are the **Policy Decision Point (PDP)** *(not from GfG)*.

### Five pillars (GfG)
**Identity** (SSO, MFA, IAM), **Devices** (servers, laptops, mobiles, IoT, BYOD), **Networks** (encryption, microsegmentation), **Applications & workloads**, **Data** (at rest, in motion, in use).

### How a request is handled (step by step)
1. An employee on a laptop requests the HR application.
2. PEP intercepts and sends the request to the PE.
3. PE checks: **who** (identity + MFA), **what device** (patched? antivirus on?), **where/when** (usual country and time?), **what** (role allows HR app?), threat intel.
4. If allowed, PA creates a **short session** only to that app — not the whole network.
5. Monitoring continues; if behaviour turns risky (e.g. mass download), access is cut immediately.

### Implementation steps (GfG)
1. **Identify and classify assets** by sensitivity.
2. **Map the network** — users, devices, applications, data flows.
3. **Segment** into zones by department/function.
4. **Configure access controls** — RBAC + MFA.
5. **Monitor behaviour** — IDS, SIEM, analytics.
6. **Continuous improvement** — update policies and tools.
- ZTA phases: **Visualize → Mitigate → Optimize**.

### Traditional vs zero trust
| Aspect | Traditional | Zero trust |
|---|---|---|
| Trust model | Implicit inside the perimeter | No implicit trust; continuous verification |
| Access basis | Network perimeter (firewall/VPN) | Identity and behaviour |
| Inside users | Trusted | Continuously verified |
| Access scope | Broad after login | Per-session, least privilege |
| Authentication | Only at login | Continuous |
| Lateral movement | Free | Blocked by microsegmentation |
| Device visibility | Limited | Only compliant devices |
| Cloud fit | Weak | Designed for cloud/hybrid |

### ZTNA vs VPN
| VPN | ZTNA (Zero Trust Network Access) |
|---|---|
| Puts the user **on the network** | Connects the user **to one application** only |
| Trust after login | Verify every request |
| Lateral movement possible | Not possible |
| Hard to scale, backhauls traffic | Cloud-delivered, scales easily |
- GfG: Google **BeyondCorp** replaced VPNs — employees use corporate apps without a VPN.

### Advantages and challenges
- **Advantages (GfG):** stronger data protection; fewer ransomware and insider risks; better visibility; limits APTs; scalable; faster incident response; supports remote work and multi-cloud; compliance with **GDPR, HIPAA, PCI-DSS, NIST 800-207**; no VPN dependence.
- **Challenges** *(not from GfG)*: complex and costly to roll out, legacy systems may not support it, more prompts for users, needs good asset inventory and identity management.

### History and real examples (GfG)
| Year | Event |
|---|---|
| 2004 | Jericho Forum — "de-perimeterisation" |
| 2014 | Google **BeyondCorp** |
| 2017 | Gartner **CARTA** |
| 2018 | Forrester extends Zero Trust to many pillars |
| 2020 | **NIST SP 800-207** |
- US government ordered federal agencies to adopt Zero Trust by 2024; **CISA** published the **Zero Trust Maturity Model**. Netflix uses API controls, microsegmentation and AI monitoring.

### Common exam traps & quick MCQ facts
- Motto: **"Never trust, always verify."**
- Standard: **NIST SP 800-207**.
- **Microsegmentation** stops **lateral movement**.
- Zero Trust does **not** mean "trust nobody, block everything" — it means verify every request and give least privilege.
- Google's implementation = **BeyondCorp**.
- Zero Trust's access model fits **ABAC/RBAC + MFA**.
- **PEP** enforces; **PE** decides; **PA** sets up the session.
- "Assume breach" is a Zero Trust principle.
- ZTNA is the Zero Trust alternative to **VPN**.
- Traditional model = **castle-and-moat / perimeter** security.

### How to answer the previous questions
- No direct previous question yet; likely patterns:
- **"What is Zero Trust? State its principles"** → definition + motto + six principles.
- **"Traditional perimeter security vs Zero Trust"** → comparison table.
- **"How would you implement Zero Trust in a bank?"** → six implementation steps; mention MFA, RBAC, microsegmentation, SIEM.
- **"Which principle stops lateral movement?"** → microsegmentation (and least privilege).

*Source (GfG): Zero Trust Security Model — https://www.geeksforgeeks.org/ethical-hacking/zero-security-model/ ; Zero Trust Architecture in Security — https://www.geeksforgeeks.org/ethical-hacking/zero-trust-architecture-in-security/ ; ZTNA vs VPN points from search summary of https://www.geeksforgeeks.org/system-design/zero-trust-architecture-system-design/*

## Honeypot & Honeynet (0, 0)

**Why it may come:** many exam sets ask deception tools next to firewall and IDS.

### What is a honeypot?
- **Simple analogy:** police leave a "bait car" with the keys inside. A thief who steals it is caught on hidden cameras, and the police learn how car thieves work. A honeypot is a bait computer.
- **Definition (GfG):** "a network-attached system used as a **trap** for cyber-attackers to **detect and study** the tricks and types of attacks used by hackers." It is a **decoy system** that looks real (fake data, weak-looking security) to **lure attackers**, so defenders can watch their methods safely while real assets stay protected.
- **Key point:** a honeypot has **no real users and no real business purpose**. So **any** traffic to it is suspicious — this gives very few false positives *(reasoning: not from GfG)*.
- Two core objectives (GfG): **divert attention** away from real assets, and **engage the attacker** long enough to track the threat.

| | What it is |
|---|---|
| **The decoy** | a system that **looks like a valuable target but holds nothing real** — a fake database server, a fake SCADA box, a deliberately weak login |
| **Why it works** | **no legitimate user has any reason to touch it**, so **every single connection to it is suspicious by definition** — which is why a honeypot produces **almost no false positives**, unlike an IDS |
| **What you gain** | the attacker's **tools, techniques and source** are logged while they waste time on a worthless machine, and the **real systems stay untouched** |
| **Low-interaction** | emulates just a few services; **safe and easy**, but gathers little |
| **High-interaction** | a real OS with real services; **rich intelligence**, but it can be **fully compromised and used to attack others**, so it must be tightly contained |
| **Honeynet** | a **whole network of honeypots**, used to study attacks on a realistic multi-machine environment |

**Two cautions the exam likes.** A honeypot is a **detection and research tool, not a
protection** — it does not stop anything, it only watches. And a badly isolated
high-interaction honeypot becomes a **liability**: once owned, it is a real machine inside
your address space from which the attacker can pivot.
The attacker wastes time on the trap while real systems stay safe.

### How a honeypot works (GfG, four functions)
1. **Detection and monitoring** — record every command, file and connection; spot attack patterns and even **zero-day** exploits.
2. **Diversion** — the attacker spends time and resources on the decoy instead of real servers.
3. **Research and analysis** — study tools, tactics and malware to improve defences.
4. **Early warning** — an alert fires the moment someone touches it, so the team reacts quickly.

#### Typical placement *(not from GfG)*
```
Internet --> Firewall --> DMZ: [Web server] [Honeypot "db-backup-01"]
                      --> Internal LAN: real servers  (honeypot isolated, logs to SIEM)
```
- Place it where attackers will look (DMZ or inside the LAN), give it an attractive name, keep it **isolated** so it cannot be used to attack real systems, and send its logs to a separate secure server.

### Types
| By | Types |
|---|---|
| Purpose | **Research** (study attacks) and **production** (distract attackers) |
| Interaction | **Low** (fake services, easy to spot), **medium**, **high** (real OS, costly, risky) |

#### By purpose
- **Research honeypot** — used by analysts, universities, security firms to learn attack methods and build prevention strategies. Complex, rich data.
- **Production honeypot** — placed beside real production servers inside a company as a **front-end decoy**; buys time for admins to patch weak points. Simpler.

#### By interaction level
| Level | What it offers | Pros | Cons |
|---|---|---|---|
| **Low interaction** | Simulates a few common services (e.g. fake SSH/HTTP banner) | Easy, cheap, safe | Little data; experienced attackers detect it |
| **Medium interaction** | More services and customised responses | More realistic | More work |
| **High interaction** | Real operating systems and many services | Most data, most convincing | Complex, expensive; **risky** if taken over |

#### Special kinds *(not from GfG)*
- **Spam trap / email honeypot** — fake email addresses that only spammers collect.
- **Database honeypot** — fake DB to attract SQL injection.
- **Honeytoken** — fake record/credential (e.g. a fake admin password in a file); any use of it raises an alarm.
- **Malware honeypot** — fake vulnerable services to capture malware samples.

### What is a honeynet?
- **Definition (GfG):** "a network of interconnected honeypots and similar systems and real data". It imitates a whole network so researchers can study attacks **at scale**.
- **Components (GfG):**
  - **Honeypots** — computers made for attacker interaction.
  - **Applications and services** — believable entry points.
  - **No user authorisation** — only unauthorised people ever enter, so every action is suspicious.
  - **Honeywall** — gateway that **monitors, records and controls** all traffic in and out of the honeynet (stops the attacker using it to hit others).
- Advantages: blocks infected connections; combines many threat views → full picture of attacker goals. Disadvantages: compromised honeypots can be launch pads; high cost and maintenance.
- Example project: **The Honeynet Project** (non-profit research group) *(not from GfG)*.

### Honeypot vs honeynet (GfG)
| Feature | Honeypot | Honeynet |
|---|---|---|
| Scope | Single device | Network of many devices |
| Hardware | Low capacity | High capacity |
| Technology | Limited | Multiple (encryption, honeywall, etc.) |
| Cost and maintenance | Low | High |
| Accuracy | Moderate | High |
| Best for | Small organisations, offices | Large enterprises, data centres |

### Honeypot vs IDS vs firewall *(not from GfG)*
| Tool | Role | Traffic it sees |
|---|---|---|
| Firewall | Blocks/permits by rules | All traffic at the boundary |
| IDS | Detects attacks in real traffic, alerts | Real production traffic (many false positives possible) |
| Honeypot | Decoy that attracts and records attackers | Only attacker traffic (almost no false positives) |
- They are **complementary**: honeypot data improves IDS signatures and firewall rules.

### Advantages and disadvantages (GfG)
- **Advantages:** real-time threat intelligence; detects malicious activity even when communication is **encrypted** (because it sees the end-host actions); wastes attacker time; detects zero-day attacks; low cost (simple honeypots); improves overall security.
- **Disadvantages:** experienced attackers can **fingerprint** and recognise it; sees **only attacks aimed at it** (not attacks on real systems); a hacked honeypot can be used to **attack others**; analysing data takes effort.
- **Best practices (GfG):** continuous monitoring; analyse and report the data; keep it isolated from production.

### Legal / ethical note *(not from GfG)*
- A honeypot must only **observe**; it must not "hack back". Logs may contain personal data, so follow privacy law. Entrapment is generally not an issue because the attacker acts on their own, but get legal advice in your organisation.

### Real examples (GfG)
- **Valve (2023):** hidden game data reachable only by cheat tools caught and banned **40,000 Dota 2 cheaters**.
- **SophosLabs (2018):** a honeypot captured the **Chalubo** Linux botnet used for DDoS and revealed its evasion tricks.

### Common exam traps & quick MCQ facts
- Honeypot = **decoy/trap** system; it is not a firewall and not a normal IDS.
- **Honeynet** = network of honeypots; **honeywall** = gateway that monitors/controls the honeynet.
- **High-interaction** = real OS, most data, most risk; **low-interaction** = emulated services, safe, easy to detect.
- **Research** honeypots study attackers; **production** honeypots protect a company.
- Any traffic to a honeypot is suspicious → very **low false positives**.
- A honeypot sees only attacks that **touch it**.
- **Honeytoken** = fake data item that alarms when used.
- Spam trap = email honeypot.
- Honeypots help detect **zero-day** attacks.

### How to answer the previous questions
- No direct previous question yet; likely patterns:
- **"What is a honeypot? How does it help security?"** → definition, four functions, diagram.
- **"Types of honeypot"** → research vs production; low/medium/high interaction table.
- **"Honeypot vs honeynet"** → GfG comparison table + honeywall.
- **"Advantages and disadvantages of honeypots"** → lists above.

*Source (GfG): What is Honeypot? — https://www.geeksforgeeks.org/blogs/what-is-honeypot/ ; Honeypot vs Honeynet — https://www.geeksforgeeks.org/ethical-hacking/honeypot-vs-honeynet/. Placement diagram, special kinds, IDS comparison, legal note and Honeynet Project are (not from GfG).*

## Security Frameworks & Standards (NIST CSF, ISO 27001) (0, 0)

**Why it may come:** bank/CII questions (BDCCL, Bangladesh Bank) ask about compliance and information-security management.

### Cybersecurity framework
- **Simple idea:** building codes tell engineers how to make a safe building (fire exits, wiring rules). A **security framework** is a "building code" for protecting information: a ready checklist of what to do, in what order, and how to measure it.
- **Definition (GfG):** a framework helps organisations "protect digital assets and manage evolving cyber risks through a **structured and consistent** approach". A **standard** (like ISO 27001) is a formal document you can be **certified** against; a framework (like NIST CSF) is usually **voluntary guidance**.
- Main parts (GfG): **Framework Core**, **Implementation Tiers**, **Profiles**.

| Component | Function (GfG) |
|---|---|
| **Framework Core** | Lists the security activities/controls and helps find gaps |
| **Implementation Tiers** | Measure **maturity** (how well practices are done) given mission and risk tolerance |
| **Profiles** | Customise the framework to the organisation's goals — "current profile" vs "target profile" |
- NIST tiers *(not from GfG)*: Tier 1 **Partial**, Tier 2 **Risk-informed**, Tier 3 **Repeatable**, Tier 4 **Adaptive**.

### How an organisation uses a framework (GfG process)
1. **Assess current security** — existing policies, tools, controls.
2. **Define required guidelines** — the target standard.
3. **Implement** — new tools, updated policies, fix vulnerabilities.
4. **Evaluate progress** — checks, tests, audits.
5. **Analyse risk** continuously — find threats and act early.

### NIST Cybersecurity Framework (CSF)
- Made by **NIST** (US National Institute of Standards and Technology), first version **2014** *(not from GfG)*, voluntary, used worldwide.

| # | Function | What it covers |
|---|---|---|
| 1 | **Identify** | know your **assets, data, risks and business context** — you cannot protect what you have not listed |
| 2 | **Protect** | the safeguards: **access control, encryption, awareness training, patching, backups** |
| 3 | **Detect** | spot an incident while it is happening: **monitoring, IDS/IPS, SIEM, log review** |
| 4 | **Respond** | contain and handle it: **incident response plan, communication, analysis, mitigation** |
| 5 | **Recover** | restore normal service and **feed the lessons back into Identify** — which is why the five form a **loop, not a line** |

That is the **NIST Cybersecurity Framework (CSF)**, and the five function names are the most
commonly asked list in the whole topic — remember them in order. Distinguish it from
**ISO/IEC 27001**, which is the **certifiable international standard for an Information
Security Management System (ISMS)**: NIST CSF is a **voluntary framework you measure
yourself against**, while ISO 27001 is something an organisation is **audited and certified**
for. Related ones worth recognising: **ISO 27002** (the control guidance), **PCI-DSS** (card
payments), **COBIT** (IT governance) and **CIS Controls** (a prioritised technical checklist).
NIST CSF's five functions form a continuous cycle.

#### Five functions
| Function | Purpose | Examples |
|---|---|---|
| **Identify** | Know assets, systems, vulnerabilities, threats, risks | Asset inventory, risk assessment |
| **Protect** | Put safeguards in place | Access control, MFA, encryption, training, patching |
| **Detect** | Find incidents early | IDS, SIEM, log monitoring |
| **Respond** | Act on an incident | Incident response plan, containment, communication |
| **Recover** | Restore and improve | Backups, disaster recovery, lessons learned |
- **CSF 2.0 (2024)** added a sixth function, **Govern** (strategy, roles, policy, supply-chain risk) *(not from GfG — verify)*.
- Memory trick: **"I Prefer Doing Real Research"** → Identify, Protect, Detect, Respond, Recover.

### ISO/IEC 27001 and 27002
- **ISO 27001** = international standard with the **requirements for an ISMS** (Information Security Management System). An ISMS is a structured set of **policies, procedures and controls** covering **people, process and technology** to protect information (GfG search summary).
- Organisations can be **certified** against ISO 27001 by an accredited auditor.
- **ISO 27002** = detailed **best-practice guidance** for the controls (how to implement them).
- **ISO 27005** = information security **risk management**.
- Uses the **PDCA** cycle (GfG): **Plan** (set ISMS scope, assess risk) → **Do** (implement controls) → **Check** (monitor, audit) → **Act** (correct and improve).

#### ISO 27001:2022 structure *(not from GfG — top web results)*
- **Clauses 4–10** are mandatory requirements: 4 Context, 5 Leadership, 6 Planning (risk assessment and treatment), 7 Support, 8 Operation, 9 Performance evaluation (internal audit, management review), 10 Improvement.
- **Annex A** has **93 controls** in **4 themes**: Organisational (37), People (8), Physical (14), Technological (34). The 2013 version had 114 controls in 14 domains.
- New 2022 controls include threat intelligence, cloud security, data masking, data leakage prevention, secure coding, web filtering.
- **Statement of Applicability (SoA)** — document listing which Annex A controls apply and why.

### Framework types (GfG)
| Type | Purpose | Examples |
|---|---|---|
| Risk management | Identify, assess, treat risk | NIST RMF, ISO/IEC 27005 |
| Compliance | Meet laws/regulations | GDPR (EU privacy), HIPAA (US health data) |
| Control | Concrete security controls | CIS Controls, NIST CSF |
| Governance | Align IT/security with business | COBIT, ITIL |
| Incident response | Prepare, detect, respond, recover | NIST SP 800-61, SANS |
- Other common names (GfG): **FISMA** (US federal), **SOC 2** (service organisations' controls report), HIPAA.

### Other important standards *(not from GfG)*
| Name | Area |
|---|---|
| **PCI DSS** | Payment card data — required for banks/merchants handling cards |
| **CIS Controls** | 18 prioritised technical controls |
| **COBIT** | IT governance (ISACA) |
| **ITIL** | IT service management |
| **GDPR** | EU data protection law |
| **SWIFT CSP** | Security controls for banks on the SWIFT network |
| **Bangladesh Bank ICT Security Guideline** | ICT security rules for banks/FIs in Bangladesh (verify latest version) |

### Comparisons
#### NIST CSF vs ISO 27001
| Point | NIST CSF | ISO 27001 |
|---|---|---|
| Nature | Voluntary framework | International standard |
| Certification | No | Yes |
| Structure | Functions → categories → subcategories | Clauses 4–10 + Annex A controls |
| Origin | USA (NIST) | ISO/IEC (international) |
| Focus | Cyber-risk outcomes | Management system (ISMS) |

#### Framework vs standard vs policy vs guideline *(not from GfG)*
- **Policy** = the organisation's own high-level rule ("all laptops must be encrypted").
- **Standard** = mandatory specific requirement (ISO 27001, PCI DSS).
- **Guideline** = recommended, optional advice.
- **Procedure** = step-by-step instructions.
- **Framework** = overall structure linking all of them.

### Benefits (GfG)
- Globally recognised common language; better collaboration across teams and industries.
- Lower cost through structured, reusable models.
- Stronger resilience and risk management; easier compliance and audits; customer trust.

### Common exam traps & quick MCQ facts
- NIST CSF five functions: **Identify, Protect, Detect, Respond, Recover** (CSF 2.0 adds **Govern**).
- **ISO 27001** = ISMS **requirements** (certifiable); **ISO 27002** = control **guidance**; **ISO 27005** = risk management.
- ISMS = **Information Security Management System**.
- ISO 27001 follows **PDCA** (Plan-Do-Check-Act).
- ISO 27001:2022 Annex A = **93 controls, 4 themes**.
- **COBIT** = IT governance; **ITIL** = IT service management.
- **PCI DSS** = card payment security; **HIPAA** = health data (US); **GDPR** = EU privacy.
- NIST SP **800-61** = incident handling; SP **800-30** = risk assessment; SP **800-207** = Zero Trust.
- NIST CSF parts: Core, **Implementation Tiers**, Profiles.
- CIA triad is the goal; frameworks are the method.

### How to answer the previous questions
- No direct previous question yet; likely patterns:
- **"What is ISO 27001 / ISMS?"** → ISMS definition, certifiable standard, PDCA, clauses 4–10, Annex A 93 controls.
- **"Explain the NIST Cybersecurity Framework"** → three components + five functions table with examples.
- **"Name some security standards for banks"** → ISO 27001, PCI DSS, SWIFT CSP, Bangladesh Bank ICT Security Guideline, NIST CSF.
- **"Which framework is for IT governance?"** → COBIT.

*Source (GfG): Cybersecurity Framework — https://www.geeksforgeeks.org/computer-networks/what-is-cybersecurity-framework/ ; ISO 27001/27002 and ISMS from search summaries: https://www.geeksforgeeks.org/blogs/top-cybersecurity-frameworks/ , https://www.geeksforgeeks.org/software-engineering/overview-of-pdca-cycle/ ; ISO 27001:2022 clause and Annex A details (not from GfG): https://www.dqsglobal.com/en/explore/blog/iso-27001-annex-a*
