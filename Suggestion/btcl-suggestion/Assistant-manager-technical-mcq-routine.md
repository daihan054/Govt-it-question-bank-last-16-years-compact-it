# BTCL Assistant Manager (Technical) — MCQ Preparation Routine

> **Exam: 16 October 2026, 10:00 AM. MCQ only, with negative marking.**
> Time available: **11 hours** — 13 Oct night (3h), 14 Oct morning (1h) + night (3h), 15 Oct morning (1h) + night (3h).
> Practice questions: `Suggestion/btcl-suggestion/Assistant-manager-technical-mcq-digest.md` (400 MCQs, 20 topics × 20).

## How to use this routine

- **Night = learn new material. Morning = closed-book recall of last night, not re-reading.** Sleep fixes memory, so testing yourself the next morning is worth roughly double the same minutes spent re-reading.
- In every night block, **read the hand-note subtopic first, then immediately do that topic's 20 MCQs from the digest.** Reading without testing does not stick.
- Keep **one A4 sheet** going from the first night — write only acronyms and "which node does what". On exam morning you read nothing else.
- Topics 19 (Communication) and 20 (Aptitude) get almost no study time on purpose. With 11 hours, an hour spent on 5GC is worth far more than an hour on percentages you already know.

## Negative marking rule (decide this before you start answering)

Check the penalty on the question paper first, then apply:

| Penalty | Random guess | Rule |
|---|---|---|
| **0.25** | EV = +0.06, slightly positive | **Attempt everything** |
| **0.50** | EV = −0.125, negative | Eliminate 2 options → **answer**. Eliminate 1 → breakeven. Eliminate none → **leave it** |

Answer in **two passes**: first pass only the certain ones, second pass the eliminable ones.

---

## The routine

| Time | What to study | Which hand-note file & subtopic to read |
|---|---|---|
| **13 Oct, 9:00–9:45 PM** | Cellular concept, frequency reuse `Q=√(3N)`, N = 1/3/4/7/12, cell splitting, sectoring, cell sizes. Do the worked reuse example by hand. | `hand-note/computer-networks.md` → **Cellular Networks (GSM, GPRS, LTE, 4G, 5G)** — "Cellular concept" + "Worked example — reuse ratio" |
| **13 Oct, 9:45–10:30 PM** | GSM architecture: draw MS→BTS→BSC→MSC + HLR/VLR/AUC/EIR **three times from memory**. BTS→NodeB→eNodeB→gNodeB. | `hand-note/computer-networks.md` → **Cellular Networks** — "Basic structure of a mobile cellular system" |
| **13 Oct, 10:30–10:45 PM** | Break — no screen | — |
| **13 Oct, 10:45–11:25 PM** | GSM technical (FDMA+TDMA, 200 kHz, 8 slots, GMSK) + GPRS (PCU, SGSN vs GGSN) + EDGE. | `hand-note/computer-networks.md` → **Cellular Networks** — "GSM" + "GPRS (2.5G) — SGSN and GGSN" |
| **13 Oct, 11:25 PM–12:00 AM** | 1G→5G generations table. Then **digest topics 1 and 4 (40 MCQs)**. | `hand-note/computer-networks.md` → **Cellular Networks** — "Generations (1G to 5G)" + "Common exam traps & quick MCQ facts" |
| **14 Oct, 6:00–6:30 AM** | **Closed-book recall:** GSM diagram, SGSN vs GGSN, generations table, reuse formula. Write on blank paper. | No file — blank paper only. Check against **Cellular Networks** afterwards |
| **14 Oct, 6:30–7:00 AM** | Telecom numbers: PCM 64 kbps, E1 2.048 (32 slots/30 voice), T1 1.544, A-law, STM-1 155.52, ATM 53 bytes, GPON, Erlang. Then **digest topic 2 (20 MCQs)**. | `hand-note/computer-networks.md` → **PCM & Sampling** · **WAN, Telephony & VoIP (SONET, ATM, PSTN, IPTV)** · **Multiplexing (FDM, TDM, WDM)** |
| **14 Oct, 9:00–9:50 PM** | **The core-network node map** — GSM→GPRS→EPC→5GC. MME/AMF, S-GW+P-GW/UPF, HSS/UDM+UDR, PCRF/PCF, AUSF, NRF, NSSF. Memorise the table cold. | `hand-note/computer-networks.md` → **Evolution from Circuit Switching to Packet Core (EPC & 5GC)** — the stage tables + both architecture images |
| **14 Oct, 9:50–10:30 PM** | Interfaces: S1-MME, S1-U, S5/S8, S6a, S11, S10, Gx, SGi, X2; N1–N6, N9, N11, N26. CUPS, GTP-C/GTP-U, SBA. Then **digest topics 6 and 11 (40 MCQs)**. | `hand-note/computer-networks.md` → **Evolution from Circuit Switching to Packet Core (EPC & 5GC)** — interface tables + "EPC vs 5GC" |
| **14 Oct, 10:30–10:45 PM** | Break | — |
| **14 Oct, 10:45–11:25 PM** | Fronthaul/midhaul/backhaul (RU-DU-CU-core), CPRI vs eCPRI, F1, ranges 20/80/200 km, PTP vs SyncE vs GNSS. Then **digest topic 5 (20 MCQs)**. | `hand-note/computer-networks.md` → **Mobile Core & Backhaul Architectures (Fronthaul, Midhaul, Backhaul)** |
| **14 Oct, 11:25 PM–12:00 AM** | LTE attach steps, 5G registration, default vs dedicated bearer, QCI 1/5/9, 5QI, APN/DNN, TAU, paging, X2 vs S1 / Xn vs N2. Then **digest topic 12 (20 MCQs)**. | `hand-note/computer-networks.md` → **Call Flow, Session Management & Mobility Control** |
| **15 Oct, 6:00–6:40 AM** | **Closed-book recall (the most valuable 40 minutes of the whole plan):** write the full core node map and every interface from memory. | No file — blank paper. Check against **Evolution from Circuit Switching to Packet Core (EPC & 5GC)** |
| **15 Oct, 6:40–7:00 AM** | Scripting tool names: ns-2 (TCL), ns-3 (C++/Python, LENA, 5G-LENA/CTTC), OMNeT++ (NED), Simu5G, MATLAB 5G Toolbox, Ansible, Netmiko, SNMP, NETCONF/YANG. Then **digest topic 17 (20 MCQs)**. | `hand-note/programming-languages.md` → **Scripting for Simulation, Modeling & Configuration of Cellular Systems** |
| **15 Oct, 9:00–9:40 PM** | IMS: P-CSCF → I-CSCF → S-CSCF roles, HSS/SLF, MGCF/BGCF/MRF, SIP (RFC 3261, port 5060), Diameter Cx/Sh, IMPI vs IMPU, VoLTE/CSFB/SRVCC/VoNR. Then **digest topics 10 and 13 (40 MCQs)**. | `hand-note/computer-networks.md` → **IMS Architecture for Voice & Multimedia Switching** — both diagrams |
| **15 Oct, 9:40–10:15 PM** | IMSI (MCC 470) / IMEI / MSISDN / TMSI / GUTI / SUPI → SUCI, A3-A5-A8, triplet vs quintet, HLR vs VLR, EIR, HSS = HLR+AuC, UDM+UDR+AUSF. Then **digest topics 14 and 15 (40 MCQs)**. | `hand-note/computer-networks.md` → **Mobile User Data Management & Authentication** + **HLR, HSS & Registry Systems for Mobile Communication** |
| **15 Oct, 10:15–10:30 PM** | Break | — |
| **15 Oct, 10:30–11:05 PM** | NFV (NFVI/VNF/MANO = NFVO+VNFM+VIM), C-RAN (BBU/RRH, 3 structures), O-RAN (O-RU/O-DU/O-CU, A1/E2/O1/O2, xApps vs rApps), slicing (SST 1=eMBB, 2=URLLC, 3=MIoT, 4=V2X). Then **digest topics 7, 8, 9 (60 MCQs)**. | `hand-note/computer-networks.md` → **Network Virtualization & Cloud Networking** (NFV part) · **Cloud RAN (C-RAN) & Open RAN (O-RAN)** · **5G Architecture, Network Slicing & Edge Computing** |
| **15 Oct, 11:05–11:35 PM** | Telecom power (−48V, why positive earthed, 24×2V cells, float/boost, LVD/BLVD/LLVD, Ah sizing) **and** Bangladesh telecom (BTCL 2008, BTRC 2002, SMW-4 Cox's Bazar / SMW-5 Kuakata, 4G 2018, 5G 2021, MCC 470 vs +880). Then **digest topics 16 and 18 (40 MCQs)**. | `hand-note/electrical-and-electronics.md` → **Power System for Telecom (-48V DC Plant, Rectifier & Battery Backup)**; `hand-note/gk.md` → **বাংলাদেশের টেলিযোগাযোগ শিল্প** |
| **15 Oct, 11:35 PM–12:00 AM** | **Timed drill, clock running:** 30 mixed questions from the digest, applying the negative-marking rule. This is practice, not study. | `Suggestion/btcl-suggestion/Assistant-manager-technical-mcq-digest.md` — pick at random across topics |
| **16 Oct, 7:00–7:40 AM** | **Your one A4 acronym sheet only.** Nothing new. | No file — the sheet you wrote yourself |
| **16 Oct, 7:40–8:00 AM** | Quick glance at vocabulary and the standard percentage/ratio/work formulas. Do not solve anything new. | `hand-note/english.md` → **Vocabulary, Synonyms, Antonyms & Idioms**; `hand-note/math.md` → **Percentage, Profit & Loss** · **Average & Age Problems** |

---

## Coverage check

All 20 syllabus topics are covered, and every digest topic is scheduled:

| Syllabus topic | Studied in | Digest topic |
|---|---|---|
| 1. Cellular Communications | 13 Oct night | 1 |
| 2. Telecom Basics | 14 Oct morning | 2 |
| 3. Radio Communication Basics | *see note below* | 3 |
| 4. Basic Concept of Cellular Networks | 13 Oct night | 4 |
| 5. Mobile Core and Backhaul | 14 Oct night | 5 |
| 6. Packet-Switched Mobile Networks | 14 Oct night | 6 |
| 7. NFV | 15 Oct night | 7 |
| 8. C-RAN & O-RAN | 15 Oct night | 8 |
| 9. 5G Network Slicing | 15 Oct night | 9 |
| 10. Packet Switching and Call Control | 15 Oct night | 10 |
| 11. EPC & 5GC | 14 Oct night | 11 |
| 12. Call Flow, Session, Mobility | 14 Oct night | 12 |
| 13. IMS Architecture | 15 Oct night | 13 |
| 14. User Data & Authentication | 15 Oct night | 14 |
| 15. HLR, HSS, Registry | 15 Oct night | 15 |
| 16. Power System for Telecom | 15 Oct night | 16 |
| 17. Scripting for Simulation | 15 Oct morning | 17 |
| 18. Telecom industry of Bangladesh | 15 Oct night | 18 |
| 19. Communication skill | 16 Oct morning | 19 |
| 20. Aptitude | 16 Oct morning | 20 |

**Note on topic 3 (Radio Communication Basics):** with only 11 hours it has no dedicated slot, because its marks are mostly small numericals that depend on six formulas. **Memorise just these, during meals or travel, and then do digest topic 3:**

`0 dBm = 1 mW` · `+3 dB = ×2, +10 dB = ×10` · `dBi = dBd + 2.15` · `FSPL = 32.44 + 20log d(km) + 20log f(MHz)` · `N = kTB, floor −174 dBm/Hz` · `Shannon C = B log₂(1+S/N)` vs `Nyquist C = 2B log₂M`

Plus: **Rayleigh = NLOS, Rician = LOS**, and **UHF = 300 MHz–3 GHz**.
Theory, if you get a free moment: `hand-note/computer-networks.md` → **Radio Communication Basics (dB, Link Budget, Propagation & Fading)**.

---

## If you fall behind

Drop in this order, worst value first: topic 20 (Aptitude) → topic 19 (Communication) → topic 17 (Scripting) → topic 3 (Radio numericals).

**Never drop:** topics 11, 12, 13, 14, 15 (the core network chain). They are the heaviest part of the syllabus and the part you cannot guess your way through.
