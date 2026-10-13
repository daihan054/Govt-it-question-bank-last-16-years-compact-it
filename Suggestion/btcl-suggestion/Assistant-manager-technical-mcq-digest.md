# BTCL Assistant Manager (Technical) — MCQ Digest

> **400 practice MCQs** (20 syllabus topics × 20 questions), written in the style BUET uses when it sets BTCL papers.
> Every question has 4 options, the answer, and a one-line reason. Each topic heading carries, in brackets, **which hand-note file and subtopic to read** if the theory is unclear.

**How this was built**
1. All previous BTCL questions in this repo were read first — 24 Assistant Manager (Technical) written questions (2017, 2021, 2023) and the 44-question Junior Assistant Manager 2022 MCQ paper.
2. The BUET-set questions across the bank (`ET: BUET`) were studied for pattern.
3. For each syllabus topic, online MCQ sets and technical references were read before writing.
4. Every answer was checked against a standard or an authoritative source; where sources disagreed, the specification was followed and the conflict is noted under the question.

**What the BTCL + BUET pattern actually looks like** (from the real papers in this repo)
- BUET mixes three kinds of question: **plain definition / full form**, **"which node or layer does X"**, and **a small numerical you can finish in under a minute**.
- The old BTCL AM (Technical) papers were heavily numerical — subnetting ranges, optical-fibre loss budgets, PCM/TDMA bit rates, op-amp gain, pipeline cycles. Expect the same habit applied to the new telecom syllabus.
- Technical questions in this bank are **83% in English** (266 of 320 in the networks MCQ file), so this digest is written in English. General-knowledge questions on BTCL papers are usually in Bangla — topic 18 therefore keeps Bangla terms.
- Negative marking is expected, so each question here has exactly one defensible answer; distractors are plausible, not silly.

**Progress:** topics 1–2 of 20 complete (40 of 400 questions).

---

## 1. Technical Topics related to Cellular Communications (20) [hand-note/computer-networks.md → Cellular Networks (GSM, GPRS, LTE, 4G, 5G)]

**1.** In a cellular system, cells are drawn as hexagons mainly because —
A) hexagons are easier to draw
B) a hexagon is close to a circle and tiles an area without gaps or overlap
C) antennas radiate in a hexagonal pattern
D) hexagons reduce transmitter power

**Ans: B** — a hexagon approximates the circular coverage of an antenna while tessellating perfectly, so no area is left uncovered and none is covered twice.

**2.** The co-channel reuse ratio Q for a cluster size N is given by —
A) Q = 3N
B) Q = √(3N)
C) Q = N/3
D) Q = 3√N

**Ans: B** — Q = D/R = √(3N), where D is the distance between co-channel cells and R is the cell radius.

**3.** Which of the following is **not** a valid cluster size in cellular frequency reuse?
A) 3
B) 4
C) 5
D) 7

**Ans: C** — valid N values satisfy N = i² + ij + j², giving 1, 3, 4, 7, 9, 12, 13 … 5 cannot be formed.

**4.** A system has 700 channels and a cluster size of N = 7. Channels per cell =
A) 50
B) 100
C) 140
D) 700

**Ans: B** — 700 ÷ 7 = 100 channels per cell.

**5.** With cluster size N = 7 and cell radius R = 2 km, the distance between two co-channel cells is about —
A) 4.58 km
B) 9.17 km
C) 14 km
D) 21 km

**Ans: B** — Q = √21 ≈ 4.58, so D = Q × R = 4.58 × 2 ≈ 9.17 km.

**6.** Dividing a congested cell into smaller cells with lower-power transmitters is called —
A) sectoring
B) cell splitting
C) frequency reuse
D) handoff

**Ans: B** — cell splitting adds capacity by increasing the number of cells per unit area.

**7.** Using directional antennas to divide one cell into 3 or 6 parts is called —
A) cell splitting
B) sectoring
C) cell dragging
D) trunking

**Ans: B** — sectoring uses 120° (3 sectors) or 60° (6 sectors) directional antennas mainly to reduce co-channel interference.

**8.** Arrange these cells from smallest to largest coverage:
A) femto → pico → micro → macro
B) pico → femto → macro → micro
C) macro → micro → pico → femto
D) micro → macro → femto → pico

**Ans: A** — femto (a few metres) → pico (tens of metres) → micro (hundreds of metres) → macro (several km).

**9.** In GSM, which network element performs handoff between BTSs and allocates radio channels?
A) MSC
B) BSC
C) HLR
D) BTS

**Ans: B** — the Base Station Controller manages many BTSs, handles inter-BTS handover and channel allocation.

**10.** The GSM base station is called NodeB in 3G. What is it called in 4G and 5G respectively?
A) eNodeB and gNodeB
B) gNodeB and eNodeB
C) eNodeB and NodeB+
D) BTS and gNodeB

**Ans: A** — BTS (2G) → NodeB (3G) → eNodeB (4G) → gNodeB (5G).

**11.** A Mobile Station (MS) consists of —
A) BTS and BSC
B) ME (Mobile Equipment) and SIM
C) MSC and VLR
D) SIM and HLR

**Ans: B** — the handset hardware plus the SIM card holding the IMSI and key Ki.

**12.** GSM uses which combination of multiple-access techniques?
A) CDMA only
B) FDMA + TDMA
C) OFDMA + SC-FDMA
D) TDMA only

**Ans: B** — 200 kHz FDMA carriers, each divided into 8 TDMA time slots.

**13.** The modulation technique used in GSM is —
A) QPSK
B) GMSK
C) 64-QAM
D) OFDM

**Ans: B** — Gaussian Minimum Shift Keying, chosen for its constant envelope and narrow spectrum.

**14.** Number of time slots per carrier in GSM =
A) 4
B) 8
C) 16
D) 124

**Ans: B** — each 200 kHz GSM carrier carries 8 TDMA time slots.

**15.** In LTE, which multiple-access scheme is used in the **uplink**?
A) OFDMA
B) SC-FDMA
C) TDMA
D) CDMA

**Ans: B** — SC-FDMA is used uplink because its lower peak-to-average power ratio saves handset battery; OFDMA is used downlink.

**16.** An LTE resource block consists of —
A) 12 sub-carriers × 0.5 ms
B) 15 sub-carriers × 1 ms
C) 8 sub-carriers × 0.5 ms
D) 12 sub-carriers × 1 s

**Ans: A** — 12 sub-carriers of 15 kHz each, over one 0.5 ms slot.

**17.** Which handover type is used in CDMA systems, where the mobile connects to two base stations at once?
A) Hard handover
B) Soft handover
C) Blind handover
D) Vertical handover

**Ans: B** — soft handover is "make before break"; GSM and LTE use hard handover ("break before make").

**18.** Which technology first introduced SMS?
A) 1G
B) 2G
C) 3G
D) 4G

**Ans: B** — 2G (GSM) brought digital voice, SMS and encryption; 1G was analogue voice only.

**19.** In GPRS, the node that acts as the gateway to external packet networks and assigns the IP address is —
A) SGSN
B) GGSN
C) PCU
D) MSC

**Ans: B** — the GGSN converts GPRS packets to IP and connects to the Internet; the SGSN handles mobility and authentication for data.

**20.** 5G NR peak data rate as targeted by IMT-2020 is approximately —
A) 100 Mbps
B) 1 Gbps
C) 20 Gbps
D) 100 Gbps

**Ans: C** — IMT-2020 targets 20 Gbps downlink peak; 4G LTE-Advanced targets about 1 Gbps.

---

## 2. Telecom Basics (20) [hand-note/computer-networks.md → PCM & Sampling · WAN, Telephony & VoIP (SONET, ATM, PSTN, IPTV) · Multiplexing (FDM, TDM, WDM)]

**1.** The standard bit rate of one PCM voice channel (DS0) is —
A) 8 kbps
B) 32 kbps
C) 64 kbps
D) 128 kbps

**Ans: C** — 8000 samples/s × 8 bits = 64 kbps.

**2.** Human voice is band-limited to 300–3400 Hz and sampled at 8 kHz. This sampling rate follows —
A) Shannon's theorem
B) Nyquist sampling theorem
C) Ohm's law
D) Hartley's law

**Ans: B** — Nyquist requires fs ≥ 2 × fmax; 2 × 3400 = 6800 Hz, rounded up to 8 kHz with a guard band.

**3.** An E1 carrier has how many total time slots and what bit rate?
A) 24 slots, 1.544 Mbps
B) 32 slots, 2.048 Mbps
C) 30 slots, 2.048 Mbps
D) 32 slots, 1.544 Mbps

**Ans: B** — E1 has 32 slots of 64 kbps = 2.048 Mbps, of which **30 carry voice** and 2 carry framing and signalling.

**4.** The T1 carrier used in North America has a bit rate of —
A) 1.544 Mbps
B) 2.048 Mbps
C) 8.448 Mbps
D) 34 Mbps

**Ans: A** — 24 channels × 64 kbps + 8 kbps framing = 1.544 Mbps.

**5.** Which companding law is used in Europe and Bangladesh?
A) μ-law
B) A-law
C) δ-law
D) λ-law

**Ans: B** — A-law is the European/E1 standard; μ-law is used in North America and Japan with T1.

**6.** STM-1 in the SDH hierarchy has a bit rate of —
A) 51.84 Mbps
B) 155.52 Mbps
C) 622.08 Mbps
D) 2.5 Gbps

**Ans: B** — STM-1 = 155.52 Mbps; STM-4 = 622.08 Mbps, STM-16 = 2.5 Gbps, STM-64 = 10 Gbps.

**7.** The size of an ATM cell is —
A) 48 bytes
B) 53 bytes
C) 64 bytes
D) 128 bytes

**Ans: B** — 5-byte header + 48-byte payload = 53 bytes, fixed length.

**8.** Which signalling system is used in traditional PSTN networks for call setup?
A) SIP
B) SS7
C) Diameter
D) RTP

**Ans: B** — Signalling System No. 7 (CCS7), with ISUP for call control and MAP for mobile signalling.

**9.** In a GPON system, the typical downstream and upstream rates are —
A) 1.244 Gbps down, 2.488 Gbps up
B) 2.488 Gbps down, 1.244 Gbps up
C) 1 Gbps down, 1 Gbps up
D) 10 Gbps down, 10 Gbps up

**Ans: B** — GPON is asymmetric: 2.488 Gbps downstream, 1.244 Gbps upstream, typically split 1:64.

**10.** Erlang is the unit of —
A) bandwidth
B) telephone traffic intensity
C) signal power
D) attenuation

**Ans: B** — one Erlang equals one circuit occupied continuously for one hour.

**11.** Grade of Service (GoS) in telephony refers to —
A) voice clarity
B) probability of a call being blocked
C) number of subscribers
D) billing accuracy

**Ans: B** — GoS is the blocking probability, for example 0.02 meaning 2 calls in 100 are blocked at the busy hour.

**12.** The international telephone numbering plan is defined by —
A) E.164
B) X.25
C) V.90
D) G.711

**Ans: A** — ITU-T E.164 defines international numbers; Bangladesh's country code is +880.

**13.** Which ITU-T standard defines 64 kbps PCM voice coding?
A) G.711
B) G.729
C) H.323
D) G.992

**Ans: A** — G.711 is 64 kbps PCM; G.729 is a compressed 8 kbps codec.

**14.** In frequency division multiplexing (FDM), the signals are separated by —
A) time slots
B) different frequency bands with guard bands
C) orthogonal codes
D) different wavelengths only

**Ans: B** — FDM assigns each signal its own frequency band, separated by guard bands.

**15.** WDM is essentially FDM applied to —
A) copper cable
B) optical fibre
C) radio links
D) satellite links

**Ans: B** — Wavelength Division Multiplexing carries several wavelengths (colours) of light on one fibre.

**16.** Quantization noise in PCM can be reduced by —
A) decreasing the number of bits per sample
B) increasing the number of bits per sample
C) decreasing the sampling rate
D) using a narrower bandwidth

**Ans: B** — more bits means smaller step size, so less quantization error. Each extra bit improves SQNR by about 6 dB.

**17.** The three steps of PCM in correct order are —
A) quantization → sampling → encoding
B) sampling → quantization → encoding
C) encoding → sampling → quantization
D) sampling → encoding → quantization

**Ans: B** — sample the analogue wave, quantize to discrete levels, then encode into bits.

**18.** Which of the following is a **circuit-switched** network?
A) Internet
B) PSTN
C) GPRS
D) LTE

**Ans: B** — PSTN reserves a dedicated path for the whole call; GPRS and LTE are packet-switched.

**19.** In optical fibre, the wavelength window with the lowest attenuation is around —
A) 850 nm
B) 1310 nm
C) 1550 nm
D) 1625 nm

**Ans: C** — the 1550 nm third window has the lowest loss (about 0.2 dB/km), which is why long-haul and WDM systems use it; 1310 nm is the zero-dispersion window of standard single-mode fibre.

**20.** A 50 km single-mode link has fibre loss 0.2 dB/km and a joint every 2 km with 0.5 dB loss per joint. Total loss is —
A) 10 dB
B) 12 dB
C) 22 dB
D) 35 dB

**Ans: C** — fibre loss = 50 × 0.2 = 10 dB; joints = (50 ÷ 2) − 1 = 24 joints × 0.5 = 12 dB; total = 22 dB. *(This is modelled on the real BTCL AM 2021 written question in this repo. If a paper counts 25 joints, the total becomes 22.5 dB — read the wording carefully.)*

---
