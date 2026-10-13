# BTCL Assistant Manager (Technical) MCQ Exam Digest & Question Bank
### Examination Conducting Body Pattern: BUET (Bangladesh University of Engineering and Technology)
### Curated & Technical Double-Checked by Gemini for BTCL Technical Recruitment Examination
### Total Questions: 400 MCQs (20 Core Syllabus Topics x 20 High-Yield MCQs Each)

---

## SYLLABUS BREAKDOWN & HIGH-YIELD TOPIC INDEX

1. [Topic 01: Technical Topics related to Cellular Communications](#topic-01-technical-topics-related-to-cellular-communications) (Q001 - Q020)
2. [Topic 02: Telecom Basics](#topic-02-telecom-basics) (Q021 - Q040)
3. [Topic 03: Radio Communication Basics](#topic-03-radio-communication-basics) (Q041 - Q060)
4. [Topic 04: Basic Concept of Cellular Networks](#topic-04-basic-concept-of-cellular-networks) (Q061 - Q080)
5. [Topic 05: Mobile Core and Backhaul Architectures](#topic-05-mobile-core-and-backhaul-architectures) (Q081 - Q100)
6. [Topic 06: Packet-Switched Mobile Networks](#topic-06-packet-switched-mobile-networks) (Q101 - Q120)
7. [Topic 07: Network Function Virtualization (NFV) in Cellular Systems](#topic-07-network-function-virtualization-nfv-in-cellular-systems) (Q121 - Q140)
8. [Topic 08: Cloud Radio Access Networks (C-RAN) & Open Radio Access Networks (O-RAN)](#topic-08-cloud-radio-access-networks-c-ran--open-radio-access-networks-o-ran) (Q141 - Q160)
9. [Topic 09: 5G Network Slicing](#topic-09-5g-network-slicing) (Q181 - Q200)
10. [Topic 10: Packet Switching and Call Control](#topic-10-packet-switching-and-call-control) (Q181 - Q200)
11. [Topic 11: Evolution from Circuit Switching to Packet Core (EPC & 5GC)](#topic-11-evolution-from-circuit-switching-to-packet-core-epc--5gc) (Q201 - Q220)
12. [Topic 12: Call Flow, Session Management, and Mobility Control](#topic-12-call-flow-session-management-and-mobility-control) (Q221 - Q240)
13. [Topic 13: IMS Architecture for Voice and Multimedia Switching](#topic-13-ims-architecture-for-voice-and-multimedia-switching) (Q241 - Q260)
14. [Topic 14: Mobile User Data Management & Authentication](#topic-14-mobile-user-data-management--authentication) (Q261 - Q280)
15. [Topic 15: HLR, HSS, and Registry Systems for Mobile Communication](#topic-15-hlr-hss-and-registry-systems-for-mobile-communication) (Q281 - Q300)
16. [Topic 16: Power System for Telecom](#topic-16-power-system-for-telecom) (Q301 - Q320)
17. [Topic 17: Scripting for Simulation, Modeling and Configuration of Cellular Systems](#topic-17-scripting-for-simulation-modeling-and-configuration-of-cellular-systems) (Q321 - Q340)
18. [Topic 18: Basic knowledge about Telecom industry of Bangladesh](#topic-18-basic-knowledge-about-telecom-industry-of-bangladesh) (Q341 - Q360)
19. [Topic 19: Communication skill related topic](#topic-19-communication-skill-related-topic) (Q361 - Q380)
20. [Topic 20: Aptitude related topic](#topic-20-aptitude-related-topic) (Q381 - Q400)

---

## Topic 01: Technical Topics related to Cellular Communications

1. **What multiple access technique was fundamentally used in first-generation (1G) analog cellular systems such as AMPS and TACS?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) Time Division Multiple Access (TDMA)  
   b) Frequency Division Multiple Access (FDMA)  
   c) Code Division Multiple Access (CDMA)  
   d) Orthogonal Frequency Division Multiple Access (OFDMA)

   answer: b — Frequency Division Multiple Access (FDMA)  
   explanation: First-generation (1G) cellular networks used analog FM modulation combined with Frequency Division Multiple Access (FDMA), where each voice call was allocated a dedicated, distinct frequency channel during the call.

2. **In GSM (2G) cellular communication, what digital modulation scheme is employed over the radio path to achieve constant envelope and high spectral efficiency?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) Quadrature Phase Shift Keying (QPSK)  
   b) Gaussian Minimum Shift Keying (GMSK)  
   c) 16-Quadrature Amplitude Modulation (16-QAM)  
   d) Binary Phase Shift Keying (BPSK)

   answer: b — Gaussian Minimum Shift Keying (GMSK)  
   explanation: GSM utilizes Gaussian Minimum Shift Keying (GMSK) with a BT product of 0.3. GMSK is a continuous-phase frequency shift keying technique that provides a constant envelope, allowing non-linear Class-C power amplifiers to be used efficiently without severe spectral regrowth.

3. **In UMTS (3G) cellular systems based on WCDMA, what is the standardized chip rate across the 5 MHz radio channel?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) 1.2288 Mcps  
   b) 3.84 Mcps  
   c) 7.68 Mcps  
   d) 15.36 Mcps

   answer: b — 3.84 Mcps  
   explanation: 3GPP WCDMA (UMTS) specifies a nominal channel bandwidth of 5 MHz and a standard chip rate of 3.84 Mcps (Mega chips per second). cdmaOne/CDMA2000 1x uses 1.2288 Mcps.

4. **Which channel multiple access scheme is used in the downlink and uplink of 4G LTE radio transmission, respectively?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) OFDMA in downlink and SC-FDMA in uplink  
   b) SC-FDMA in downlink and OFDMA in uplink  
   c) CDMA in downlink and TDMA in uplink  
   d) OFDMA in both downlink and uplink

   answer: a — OFDMA in downlink and SC-FDMA in uplink  
   explanation: LTE uses OFDMA (Orthogonal Frequency Division Multiple Access) on the downlink for multipath immunity and spectral efficiency, and SC-FDMA (Single-Carrier FDMA, also known as DFT-spread OFDM) on the uplink to maintain a low Peak-to-Average Power Ratio (PAPR), saving UE battery life.

5. **What is the fundamental subcarrier spacing (SCS) defined for standard 4G LTE systems?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) 7.5 kHz  
   b) 15 kHz  
   c) 30 kHz  
   d) 60 kHz

   answer: b — 15 kHz  
   explanation: LTE uses a fixed subcarrier spacing of 15 kHz (with a 7.5 kHz option reserved specifically for MBSFN broadcast). Each Resource Block (RB) consists of 12 consecutive subcarriers over 1 time slot (0.5 ms), spanning a bandwidth of 180 kHz.

6. **In 5G New Radio (NR), subcarrier spacing is flexible and scalable according to the numerology parameter $\mu$ via which formula?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) $\Delta f = 15 \times \mu$ kHz  
   b) $\Delta f = 15 \times 2^\mu$ kHz  
   c) $\Delta f = 15 \times 2^{(\mu - 1)}$ kHz  
   d) $\Delta f = 30 \times 2^\mu$ kHz

   answer: b — $\Delta f = 15 \times 2^\mu$ kHz  
   explanation: 3GPP Release 15 defines 5G NR numerology as $\Delta f = 15 \times 2^\mu$ kHz, where $\mu = 0$ gives 15 kHz, $\mu = 1$ gives 30 kHz, $\mu = 2$ gives 60 kHz, $\mu = 3$ gives 120 kHz, and $\mu = 4$ gives 240 kHz.

7. **Under 3GPP 5G specifications, Frequency Range 1 (FR1) is designated as:** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) 410 MHz to 7.125 GHz (Sub-7 GHz)  
   b) 24.25 GHz to 52.6 GHz (mmWave)  
   c) 800 MHz to 2600 MHz only  
   d) 52.6 GHz to 71 GHz

   answer: a — 410 MHz to 7.125 GHz (Sub-7 GHz)  
   explanation: 3GPP defines FR1 (commonly referred to as Sub-6 GHz or Sub-7 GHz) from 410 MHz to 7125 MHz. FR2 covers the millimeter-wave (mmWave) bands from 24.25 GHz to 52.6 GHz (extended up to 71 GHz in Rel-17).

8. **In UMTS WCDMA, what type of handover allows the mobile terminal to simultaneously maintain radio links with multiple base stations belonging to different NodeBs?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) Hard handover  
   b) Soft handover  
   c) Softer handover  
   d) Inter-RAT handover

   answer: b — Soft handover  
   explanation: Soft handover occurs when the mobile station communicates simultaneously with two or more base stations (different NodeBs) on the same frequency. Softer handover occurs when the links are between different sectors of the same NodeB.

9. **Why does 4G LTE NOT support soft handover, relying strictly on hard handover?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) LTE does not have a Radio Network Controller (RNC); baseband scheduling is distributed exclusively at the eNodeB  
   b) LTE is an analog cellular system  
   c) LTE does not support IP packets  
   d) LTE frequencies are too high to penetrate walls

   answer: a — LTE does not have a Radio Network Controller (RNC); baseband scheduling is distributed exclusively at the eNodeB  
   explanation: LTE features a flattened RAN architecture without an RNC. Because scheduling and hybrid ARQ (HARQ) are handled locally and independently inside each eNodeB, macro-diversity combining of data across multiple eNodeBs is impractical, making hard handover (break-before-make) standard.

10. **What is the maximum channel bandwidth supported by a single component carrier in 4G LTE-Advanced without Carrier Aggregation?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) 5 MHz  
   b) 10 MHz  
   c) 20 MHz  
   d) 100 MHz

   answer: c — 20 MHz  
   explanation: In 4G LTE (Rel-8/9/10), the maximum bandwidth of a single component carrier is 20 MHz (containing 100 Resource Blocks). Carrier Aggregation (CA) allows combining up to 5 component carriers in LTE-A to reach 100 MHz.

11. **What is the maximum theoretical channel bandwidth of a single component carrier in 5G NR FR1 and FR2, respectively?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) 20 MHz in FR1 and 100 MHz in FR2  
   b) 100 MHz in FR1 and 400 MHz in FR2  
   c) 50 MHz in FR1 and 200 MHz in FR2  
   d) 200 MHz in FR1 and 800 MHz in FR2

   answer: b — 100 MHz in FR1 and 400 MHz in FR2  
   explanation: According to 3GPP specifications, the maximum contiguous carrier bandwidth for 5G NR is 100 MHz in FR1 (Sub-7 GHz) and 400 MHz in FR2 (mmWave).

12. **In GSM 2G, a single TDMA frame consists of how many time slots and has what total duration?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) 4 time slots, 2.308 ms  
   b) 8 time slots, 4.615 ms  
   c) 16 time slots, 10.0 ms  
   d) 8 time slots, 10.0 ms

   answer: b — 8 time slots, 4.615 ms  
   explanation: A GSM TDMA frame comprises 8 physical time slots (numbered TS0 to TS7), each lasting 0.577 ms (156.25 bit periods), resulting in a total frame duration of $8 \times 0.577 \approx 4.615$ ms.

13. **What is the primary purpose of the Cyclic Prefix (CP) inserted in OFDM transmissions?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) To increase the peak transmitted power of the carrier  
   b) To eliminate Inter-Symbol Interference (ISI) caused by multipath delay spread and maintain subcarrier orthogonality  
   c) To encrypt the payload data at the physical layer  
   d) To synchronize GPS clock pulses across towers

   answer: b — To eliminate Inter-Symbol Interference (ISI) caused by multipath delay spread and maintain subcarrier orthogonality  
   explanation: The Cyclic Prefix copies the end of an OFDM symbol and prepends it to the beginning. As long as the channel's multipath delay spread is shorter than the CP length, ISI is completely avoided and orthogonality among subcarriers is preserved.

14. **In 4G LTE, how many consecutive OFDM symbols are contained in a standard 0.5 ms slot when using a normal Cyclic Prefix?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) 6 symbols  
   b) 7 symbols  
   c) 12 symbols  
   d) 14 symbols

   answer: b — 7 symbols  
   explanation: Under a normal Cyclic Prefix, an LTE slot (0.5 ms) contains 7 OFDM symbols. A subframe (1.0 ms) consists of 2 slots, containing 14 OFDM symbols. With an extended CP (used in high-delay environments), a slot contains 6 symbols (12 per subframe).

15. **What is the fundamental physical unit of resource allocation scheduled by the LTE MAC layer over a 1 ms subframe?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) Resource Element (RE)  
   b) Physical Resource Block (PRB) pair  
   c) Frame  
   d) Slot

   answer: b — Physical Resource Block (PRB) pair  
   explanation: A Resource Element (RE) is 1 subcarrier by 1 OFDM symbol. A Resource Block (RB) is 12 subcarriers over 1 slot (0.5 ms). The minimum schedulable transmission time interval (TTI = 1 ms) corresponds to a PRB pair (12 subcarriers $\times$ 14 OFDM symbols = 168 REs).

16. **What key technological advance enables Massive MIMO in 5G NR to focus radio signals toward individual users while suppressing interference?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) Analog frequency demodulation  
   b) 3D Digital Beamforming  
   c) Manchester line coding  
   d) Circuit switching

   answer: b — 3D Digital Beamforming  
   explanation: Massive MIMO employs large antenna arrays (e.g., 64T64R) and advanced digital signal processing algorithms to perform 3D beamforming, creating sharp, steerable directive beams toward specific active UEs in azimuth and elevation.

17. **Which duplexing method uses separate, distinct frequency bands for uplink and downlink communications?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) Time Division Duplex (TDD)  
   b) Frequency Division Duplex (FDD)  
   c) Spatial Division Duplex (SDD)  
   d) Code Division Duplex (CDD)

   answer: b — Frequency Division Duplex (FDD)  
   explanation: Frequency Division Duplex (FDD) assigns paired, symmetric frequency spectrum bands separated by a duplex gap for simultaneous uplink and downlink transmission. TDD uses a single frequency band, alternating uplink and downlink in time.

18. **In cellular network engineering, what is the Primary Synchronization Signal (PSS) and Secondary Synchronization Signal (SSS) primarily used for in LTE and 5G?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) Authenticating the subscriber's SIM card  
   b) Radio frame timing acquisition, frequency synchronization, and Physical Cell ID (PCI) detection  
   c) Encrypting voice packets over the air interface  
   d) Requesting IP address assignment from DHCP

   answer: b — Radio frame timing acquisition, frequency synchronization, and Physical Cell ID (PCI) detection  
   explanation: During cell search, the UE first detects the PSS (giving slot timing and physical layer cell identity within the group, 0-2) and then SSS (giving frame timing and physical cell identity group, 0-167), allowing calculation of the Physical Cell ID: $\text{PCI} = 3 \times N_{ID}^{(1)} + N_{ID}^{(2)}$ (total 504 PCIs in LTE).

19. **Which 3GPP release officially introduced the initial non-standalone (NSA) and standalone (SA) 5G New Radio (NR) specifications?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) Release 12  
   b) Release 14  
   c) Release 15  
   d) Release 17

   answer: c — Release 15  
   explanation: 3GPP Release 15 (frozen in 2018) was the milestone specification that officially defined 5G New Radio, including NSA (Option 3x) and SA (Option 2) architectures.

20. **What is the peak spectral efficiency advantage of 256-QAM modulation compared to 64-QAM modulation in cellular downlink?** *(hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)*  
   a) 256-QAM transmits 8 bits per symbol versus 6 bits per symbol in 64-QAM (33.3% increase)  
   b) 256-QAM transmits 16 bits per symbol versus 8 bits per symbol in 64-QAM (100% increase)  
   c) 256-QAM transmits 4 bits per symbol versus 2 bits per symbol in 64-QAM  
   d) 256-QAM transmits 10 bits per symbol versus 6 bits per symbol in 64-QAM

   answer: a — 256-QAM transmits 8 bits per symbol versus 6 bits per symbol in 64-QAM (33.3% increase)  
   explanation: The number of bits carried per modulation symbol is $\log_2(M)$. For 64-QAM ($2^6$), each symbol carries 6 bits. For 256-QAM ($2^8$), each symbol carries 8 bits. Thus, $(8-6)/6 = 33.33\%$ higher peak theoretical data rate under excellent radio conditions (high SINR).


## Topic 02: Telecom Basics

21. **According to the Nyquist Sampling Theorem, to avoid aliasing when digitizing an analog telephone signal band-limited to 4 kHz, what must be the minimum sampling rate?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) 4,000 samples/second  
   b) 8,000 samples/second  
   c) 16,000 samples/second  
   d) 32,000 samples/second

   answer: b — 8,000 samples/second  
   explanation: Nyquist theorem dictates that the minimum sampling frequency must be at least twice the maximum signal frequency: $f_s \ge 2 \times f_{max} = 2 \times 4000 = 8000$ samples/sec (sampling period $T_s = 125\ \mu\text{s}$).

22. **What is the bit rate of a standard Digital Signal 0 (DS0) voice channel in telecommunications?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) 32 kbps  
   b) 56 kbps  
   c) 64 kbps  
   d) 128 kbps

   answer: c — 64 kbps  
   explanation: A standard telephone voice signal sampled at 8,000 samples/sec with 8 bits per sample via Pulse Code Modulation (PCM) yields $8,000 \times 8 = 64,000$ bps = 64 kbps. This 64 kbps channel is designated as DS0.

23. **Which non-linear companding logarithmic curve is standardized by ITU-T (Recommendation G.711) for PCM systems in Europe and Bangladesh?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) $\mu$-law ($A = 87.6$)  
   b) A-law ($A = 87.6$)  
   c) $\mu$-law ($\mu = 255$)  
   d) Linear uniform quantization

   answer: b — A-law ($A = 87.6$)  
   explanation: ITU-T G.711 specifies two standard companding algorithms: A-law ($A = 87.6$), used throughout Europe, Bangladesh, and most of the world; and $\mu$-law ($\mu = 255$), used primarily in North America and Japan.

24. **A standard European E1 transmission line consists of how many 64 kbps channels and provides what aggregate gross data rate?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) 24 channels, 1.544 Mbps  
   b) 30 channels, 1.920 Mbps  
   c) 32 channels, 2.048 Mbps  
   d) 64 channels, 4.096 Mbps

   answer: c — 32 channels, 2.048 Mbps  
   explanation: An E1 frame consists of 32 time slots of 8 bits each, sampled at 8,000 frames/sec: $32 \times 8 \times 8,000 = 2.048$ Mbps. Time slot 0 (TS0) is used for frame alignment/synchronization, and TS16 is used for Common Channel Signaling (CCS), leaving 30 channels for user traffic.

25. **In an E1 framing structure, which time slots are dedicated to frame synchronization and signaling, respectively?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) TS0 for synchronization and TS16 for signaling  
   b) TS1 for synchronization and TS31 for signaling  
   c) TS15 for synchronization and TS16 for signaling  
   d) TS0 for signaling and TS31 for synchronization

   answer: a — TS0 for synchronization and TS16 for signaling  
   explanation: In ITU-T G.704 E1 framing, Time Slot 0 (TS0) carries the Frame Alignment Word (FAW) and CRC-4 checks, while Time Slot 16 (TS16) carries signaling (CAS or CCS/SS7/ISDN PRI).

26. **What is the channel capacity of a noiseless channel having a bandwidth of 4 kHz transmitting a multi-level signal with 16 distinct signal levels according to Nyquist's formula?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) 16 kbps  
   b) 32 kbps  
   c) 64 kbps  
   d) 128 kbps

   answer: b — 32 kbps  
   explanation: Nyquist noiseless capacity formula is $C = 2B \log_2(M)$. Here $B = 4000$ Hz, $M = 16$. Thus, $C = 2 \times 4000 \times \log_2(16) = 8000 \times 4 = 32,000$ bps = 32 kbps.

27. **If an AWGN channel has a bandwidth of 3 kHz and a Signal-to-Noise Ratio (SNR) of 31 (approx 15 dB), what is the theoretical maximum Shannon capacity?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) 9 kbps  
   b) 15 kbps  
   c) 30 kbps  
   d) 45 kbps

   answer: b — 15 kbps  
   explanation: Shannon capacity theorem states $C = B \log_2(1 + \text{SNR})$. Given $B = 3000$ Hz and $\text{SNR} = 31$, $C = 3000 \times \log_2(1 + 31) = 3000 \times \log_2(32) = 3000 \times 5 = 15,000$ bps = 15 kbps.

28. **In telecom transmission calculations, an absolute power level of 0 dBm corresponds to:** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) 0 Watts  
   b) 1 milliWatt (mW)  
   c) 1 Watt (W)  
   d) 10 milliWatts (mW)

   answer: b — 1 milliWatt (mW)  
   explanation: dBm is decibels referenced to 1 milliwatt: $P(\text{dBm}) = 10 \log_{10}(P / 1\text{ mW})$. When $P = 1\text{ mW}$, $10 \log_{10}(1) = 0\text{ dBm}$.

29. **If a transmitter outputs 10 Watts of RF power, what is this power represented in dBm?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) 10 dBm  
   b) 30 dBm  
   c) 40 dBm  
   d) 70 dBm

   answer: c — 40 dBm  
   explanation: $10\text{ W} = 10,000\text{ mW}$. $P(\text{dBm}) = 10 \log_{10}(10,000) = 10 \times 4 = 40\text{ dBm}$.

30. **In telecommunications traffic engineering, one "Erlang" represents:** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) 1 call per second  
   b) Continuous occupancy of one voice circuit for one hour (3600 call-seconds)  
   c) 100 calls per day  
   d) 1 kilobit per second of voice data

   answer: b — Continuous occupancy of one voice circuit for one hour (3600 call-seconds)  
   explanation: An Erlang is a dimensionless unit of telecommunications traffic intensity. One Erlang corresponds to the continuous occupation of one transmission channel for an entire hour (i.e., 3,600 call-seconds or 60 call-minutes per hour).

31. **If a telecom switch receives 1,200 calls during the busy hour, and each call has an average holding duration of 3 minutes, what is the carried traffic in Erlangs?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) 36 Erlangs  
   b) 60 Erlangs  
   c) 120 Erlangs  
   d) 360 Erlangs

   answer: b — 60 Erlangs  
   explanation: Traffic intensity $A = \lambda \times H$, where $\lambda$ is arrival rate (1200 calls/hour) and $H$ is average holding time ($3/60 = 0.05$ hours). Thus, $A = 1200 \times 0.05 = 60$ Erlangs.

32. **The Erlang-B formula is strictly used for dimensioning circuits under which operational assumption?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) Blocked calls are held in a waiting queue until a circuit becomes free  
   b) Blocked calls are immediately cleared (lost) from the system without queuing  
   c) Infinite call retries without delay  
   d) Call holding times follow a deterministic constant distribution

   answer: b — Blocked calls are immediately cleared (lost) from the system without queuing  
   explanation: The Erlang-B model assumes "Blocked Calls Cleared" (BCC)—calls arriving when all channels are occupied are immediately dropped without queuing. Erlang-C assumes "Blocked Calls Delayed" (BCD), where blocked calls wait in a FIFO queue.

33. **What is the fundamental difference between Circuit Switching and Packet Switching?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) Circuit switching reserves dedicated end-to-end bandwidth for the entire session duration, whereas packet switching shares transmission capacity dynamically on demand  
   b) Circuit switching operates only over optical fibers  
   c) Packet switching cannot handle digital data  
   d) Circuit switching provides variable packet latency and out-of-order delivery

   answer: a — Circuit switching reserves dedicated end-to-end bandwidth for the entire session duration, whereas packet switching shares transmission capacity dynamically on demand  
   explanation: Circuit switching sets up a dedicated, static physical circuit between sender and receiver with guaranteed bandwidth and minimal jitter. Packet switching breaks messages into discrete packets that share transmission links dynamically via statistical multiplexing.

34. **In Synchronous Digital Hierarchy (SDH), what is the basic fundamental transmission bit rate of an STM-1 (Synchronous Transport Module level 1) frame?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) 51.84 Mbps  
   b) 155.52 Mbps  
   c) 622.08 Mbps  
   d) 2488.32 Mbps

   answer: b — 155.52 Mbps  
   explanation: In ITU-T SDH, STM-1 is the fundamental transmission module with a bit rate of 155.52 Mbps (consisting of a $9 \times 270$ byte matrix repeated every 125 $\mu$s). STM-4 is 622.08 Mbps, STM-16 is 2488.32 Mbps (~2.5 Gbps), and STM-64 is 9953.28 Mbps (~10 Gbps).

35. **In Plesiochronous Digital Hierarchy (PDH), what phenomenon occurs when multiplexing bit streams from distinct clocks, requiring bit stuffing (justification)?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) Jitter and clock frequency drift between nearly synchronous network elements  
   b) Absolute phase locking  
   c) Multipath fading  
   d) Total internal reflection

   answer: a — Jitter and clock frequency drift between nearly synchronous network elements  
   explanation: "Plesiochronous" means nearly synchronous. In PDH, each tributary operates with a slightly different independent clock oscillator; bit stuffing (justification) is required to adjust bit rates before time-division multiplexing into higher hierarchical levels.

36. **In telephone networks, what signaling protocol family is universally used for out-of-band call setup, routing, and database queries in legacy PSTN and 2G/3G core?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) Signaling System No. 7 (SS7)  
   b) Simple Mail Transfer Protocol (SMTP)  
   c) Address Resolution Protocol (ARP)  
   d) Telnet

   answer: a — Signaling System No. 7 (SS7)  
   explanation: Signaling System No. 7 (SS7) is the standard ITU-T Common Channel Signaling (CCS) protocol suite that performs out-of-band call setup, tear down, billing, SMS, and mobility queries (MAP) across telecom networks.

37. **Which SS7 protocol layer is responsible for telephone call establishment, management, and release over the circuit-switched PSTN?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) MTP1 (Message Transfer Part 1)  
   b) ISUP (ISDN User Part)  
   c) TCAP (Transaction Capabilities Application Part)  
   d) SCCP (Signaling Connection Control Part)

   answer: b — ISUP (ISDN User Part)  
   explanation: ISUP (ISDN User Part) provides signaling functions required to set up, manage, and release trunk circuits that carry voice and data calls over circuit-switched networks. TCAP handles non-circuit database queries (like HLR queries).

38. **What is the Grade of Service (GoS) in telecommunications network design?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) The ratio of voice call volume to data call volume  
   b) The probability that an attempted call will be blocked or delayed during the busy hour  
   c) The physical diameter of copper cable pairs  
   d) The maximum battery autonomy time in an exchange

   answer: b — The probability that an attempted call will be blocked or delayed during the busy hour  
   explanation: Grade of Service (GoS) is a metric expressing the probability that a call will be blocked (in loss systems, e.g., $P_b = 0.01$ or 1% blocking) or experience a delay exceeding a specific threshold (in queuing systems) during the busy hour.

39. **In optical fiber communications, what physical phenomenon causes different spectral components of an optical pulse to travel at different velocities along a single-mode fiber?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) Modal dispersion  
   b) Chromatic dispersion  
   c) Rayleigh scattering  
   d) Raman amplification

   answer: b — Chromatic dispersion  
   explanation: Chromatic dispersion occurs because the refractive index of optical glass varies with wavelength (material dispersion) and light confinement depends on wavelength (waveguide dispersion), causing different wavelength components of an optical pulse to arrive at slightly different times.

40. **What is the fundamental optical attenuation loss typically achieved at the 1550 nm transmission window in standard single-mode optical fiber (ITU-T G.652)?** *(hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)*  
   a) ~3.0 dB/km  
   b) ~0.2 dB/km  
   c) ~0.8 dB/km  
   d) ~0.02 dB/km

   answer: b — ~0.2 dB/km  
   explanation: Standard silica single-mode fiber exhibits its minimum theoretical attenuation loss of approximately 0.18 to 0.22 dB/km in the 1550 nm C-band window, which is why long-haul DWDM and telecom transmission systems operate at 1550 nm.


## Topic 03: Radio Communication Basics

41. **In free-space radio propagation, according to the Friis transmission equation, how does received power ($P_r$) scale with distance ($d$)?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) Inversely proportional to distance ($P_r \propto 1/d$)  
   b) Inversely proportional to the square of distance ($P_r \propto 1/d^2$)  
   c) Inversely proportional to the fourth power of distance ($P_r \propto 1/d^4$)  
   d) Linearly proportional to distance ($P_r \propto d$)

   answer: b — Inversely proportional to the square of distance ($P_r \propto 1/d^2$)  
   explanation: The Friis transmission formula is $P_r = P_t G_t G_r \left(\frac{\lambda}{4\pi d}\right)^2$. Thus, received power in unobstructed free space is inversely proportional to the square of the distance ($1/d^2$). In terrestrial mobile environments with ground reflection, it typically decays as $1/d^3$ to $1/d^4$.

42. **What is the Free Space Path Loss (FSPL in dB) formula for a link of distance $d$ in kilometers and carrier frequency $f$ in megahertz?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) $\text{FSPL(dB)} = 20\log_{10}(d) + 20\log_{10}(f) + 32.44$  
   b) $\text{FSPL(dB)} = 10\log_{10}(d) + 10\log_{10}(f) + 32.44$  
   c) $\text{FSPL(dB)} = 20\log_{10}(d) + 10\log_{10}(f) - 147.55$  
   d) $\text{FSPL(dB)} = 40\log_{10}(d) + 20\log_{10}(f) + 20$

   answer: a — $\text{FSPL(dB)} = 20\log_{10}(d) + 20\log_{10}(f) + 32.44$  
   explanation: The standard free-space path loss formula is $\text{FSPL(dB)} = 20\log_{10}(d\text{ [km]}) + 20\log_{10}(f\text{ [MHz]}) + 32.44$. Doubling either the distance or the frequency adds 6.02 dB of path loss.

43. **Which radio propagation mechanism dominates when an electromagnetic wavefront encounters an obstruction whose physical dimensions are much larger than the wavelength, such as the Earth's surface or large buildings?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) Diffraction  
   b) Reflection  
   c) Scattering  
   d) Refraction

   answer: b — Reflection  
   explanation: Reflection occurs when a propagating radio wave impinges upon an object that has very large dimensions compared to the wavelength (e.g., ground surface, water bodies, walls). Diffraction occurs at sharp obstacle edges, and scattering occurs when the object dimensions are comparable to or smaller than $\lambda$.

44. **Which statistical fading distribution accurately models small-scale multipath fading in a wireless environment where NO dominant Line-of-Sight (LOS) path exists?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) Rician fading  
   b) Rayleigh fading  
   c) Nakagami-q fading  
   d) Log-normal fading

   answer: b — Rayleigh fading  
   explanation: When there is no dominant Line-of-Sight (LOS) path between transmitter and receiver and the received signal consists of many scattered multipath waves, the envelope of the received signal follows a Rayleigh distribution. When a strong direct LOS component is present, it follows a Rician distribution.

45. **In Rician fading, what does the Rician K-factor represent?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) The ratio of carrier frequency to channel bandwidth  
   b) The ratio of power in the dominant specular Line-of-Sight path to the diffuse scattered multipath power  
   c) The ratio of antenna height to tower radius  
   d) The thermal noise power spectral density

   answer: b — The ratio of power in the dominant specular Line-of-Sight path to the diffuse scattered multipath power  
   explanation: The Rician $K$-factor is defined as the ratio of the power in the dominant Line-of-Sight component ($s^2$) to the total power in the scattered/diffuse multipath components ($2\sigma^2$): $K = s^2 / (2\sigma^2)$. As $K \to 0$, Rician fading degrades to Rayleigh fading.

46. **What percentage of the first Fresnel zone must remain completely unobstructed by terrain or obstacles to achieve essentially free-space propagation in point-to-point microwave links?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) At least 20%  
   b) At least 60%  
   c) Exactly 100%  
   d) At least 95%

   answer: b — At least 60%  
   explanation: In microwave line-of-sight path design, standard engineering practice requires that at least 60% of the first Fresnel zone radius ($0.6 F_1$) be kept completely free of any terrain, foliage, or structural obstructions to avoid significant diffraction loss.

47. **What is the theoretical gain of an ideal half-wave ($\lambda/2$) dipole antenna over a theoretical isotropic radiator?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) 0 dBi  
   b) 2.15 dBi  
   c) 3.0 dBi  
   d) 6.0 dBi

   answer: b — 2.15 dBi  
   explanation: A theoretical half-wave dipole has a directive gain of 1.64 relative to an isotropic radiator: $G = 10 \log_{10}(1.64) = 2.15$ dBi. Therefore, an antenna gain expressed in dBd is related to dBi by: $G(\text{dBi}) = G(\text{dBd}) + 2.15$.

48. **A Voltage Standing Wave Ratio (VSWR) of 1.0:1 on a transmission line feeding a cellular base station antenna indicates:** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) Complete reflection of RF power back into the transmitter  
   b) A perfect theoretical impedance match with zero reflected power (Return Loss = $\infty$ dB)  
   c) A completely broken or shorted transmission line  
   d) High insertion loss of 3 dB

   answer: b — A perfect theoretical impedance match with zero reflected power (Return Loss = $\infty$ dB)  
   explanation: A VSWR of 1.0:1 represents a perfect characteristic impedance match ($Z_L = Z_0$). The reflection coefficient $\Gamma = 0$, meaning 100% of the forward power is delivered to the antenna and zero power is reflected back.

49. **If an antenna transmission line has a reflection coefficient magnitude $|\Gamma| = 0.2$, what is the Voltage Standing Wave Ratio (VSWR)?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) 1.2:1  
   b) 1.5:1  
   c) 2.0:1  
   d) 4.0:1

   answer: b — 1.5:1  
   explanation: $\text{VSWR} = \frac{1 + |\Gamma|}{1 - |\Gamma|} = \frac{1 + 0.2}{1 - 0.2} = \frac{1.2}{0.8} = 1.5:1$.

50. **What is the Doppler shift experienced by a mobile terminal moving at a velocity of 30 m/s (108 km/h) directly toward a cellular base station transmitting at 900 MHz (wavelength $\lambda = 0.333$ m)?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) 10 Hz  
   b) 90 Hz  
   c) 300 Hz  
   d) 900 Hz

   answer: b — 90 Hz  
   explanation: The maximum Doppler shift is $f_d = \frac{v}{\lambda} \cos(\theta)$. When moving directly toward the base station, $\theta = 0^\circ$ ($\cos(0)=1$). With $f = 900$ MHz, $\lambda = c/f = 3 \times 10^8 / (9 \times 10^8) = 0.3333$ m. Thus, $f_d = 30 / 0.3333 = 90$ Hz.

51. **Coherence time ($T_c$) of a wireless channel is inversely proportional to:** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) Delay spread  
   b) Maximum Doppler spread ($f_m$)  
   c) Transmit power  
   d) Antenna height

   answer: b — Maximum Doppler spread ($f_m$)  
   explanation: Coherence time measures the time duration over which the channel impulse response remains essentially invariant. It is inversely proportional to the maximum Doppler shift: $T_c \approx \frac{1}{f_m}$ (or $T_c \approx \frac{0.423}{f_m}$). High vehicle speed produces large Doppler spread, resulting in very short coherence time (fast fading).

52. **Coherence bandwidth ($B_c$) of a wireless channel is inversely proportional to:** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) Doppler spread  
   b) RMS delay spread ($\sigma_\tau$)  
   c) Carrier frequency  
   d) Antenna aperture

   answer: b — RMS delay spread ($\sigma_\tau$)  
   explanation: Coherence bandwidth is the frequency range over which all spectral components experience approximately equal channel gain. It is inversely related to the multipath RMS delay spread: $B_c \approx \frac{1}{5\sigma_\tau}$ (for 50% correlation). If signal bandwidth exceeds $B_c$, the channel experiences frequency-selective fading.

53. **When the bandwidth of a transmitted radio signal is significantly wider than the coherence bandwidth of the wireless propagation channel, what type of fading occurs?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) Flat fading  
   b) Frequency-selective fading  
   c) Slow fading  
   d) Log-normal shadow fading

   answer: b — Frequency-selective fading  
   explanation: When signal bandwidth $B_s > B_c$ (or symbol period $T_s < \sigma_\tau$), different frequency components of the signal suffer different amplitudes of attenuation. This induces frequency-selective fading and Inter-Symbol Interference (ISI).

54. **In antenna engineering, what does the Half-Power Beamwidth (HPBW) signify?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) The total angular span between points on the radiation pattern where radiated power drops to half (-3 dB) of its peak value  
   b) The physical width of the antenna reflector in centimeters  
   c) The frequency band where antenna efficiency drops by 50%  
   d) The angle at which antenna polarization rotates 90 degrees

   answer: a — The total angular span between points on the radiation pattern where radiated power drops to half (-3 dB) of its peak value  
   explanation: Half-Power Beamwidth (HPBW) is the angular separation between the two directions in which the antenna radiation intensity drops to half (-3 dB) of the maximum main-beam value in a given plane (azimuth or elevation).

55. **In cellular base station antenna arrays, what is the key difference between electrical downtilt and mechanical downtilt?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) Mechanical downtilt changes phase differences electronically while electrical tilt uses a motor  
   b) Electrical downtilt modifies the RF signal phase to each radiating element, maintaining uniform horizontal beamwidth across all azimuths, whereas mechanical downtilt tilts the physical bracket, distorting the side coverage pattern  
   c) Electrical downtilt only works on GSM 900 MHz  
   d) Mechanical tilt eliminates all co-channel interference completely

   answer: b — Electrical downtilt modifies the RF signal phase to each radiating element, maintaining uniform horizontal beamwidth across all azimuths, whereas mechanical downtilt tilts the physical bracket, distorting the side coverage pattern  
   explanation: Mechanical tilt physically tilts the antenna chassis down, which deforms the horizontal radiation pattern (creating a "butterfly" distortion at the rear and sides). Electrical tilt adjusts the relative RF phase feed between vertical elements, tilting the beam uniformly in all azimuthal directions without radiation pattern deformation.

56. **What type of antenna polarization is standardly deployed in modern cellular sector antennas to achieve polarization diversity in compact dimensions?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) Circular polarization  
   b) Dual slant cross-polarization ($\pm 45^\circ$)  
   c) Horizontal linear polarization only  
   d) Elliptical right-hand polarization only

   answer: b — Dual slant cross-polarization ($\pm 45^\circ$)  
   explanation: Modern cellular base stations predominantly use cross-polarized (dual-slant $\pm 45^\circ$) antennas. The two orthogonal slant elements provide decorrelated reception signals, offering high diversity gain against multipath fading while housing both polarizations in a single compact radome.

57. **In radio wave propagation, what is the atmospheric phenomenon known as "tropospheric ducting"?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) Trapping of VHF/UHF waves in an atmospheric layer due to a steep negative vertical gradient of refractive index, guiding signals far beyond the line-of-sight horizon  
   b) Total absorption of radio waves by thunderstorm rain clouds  
   c) Complete reflection of high frequencies by the F2 ionospheric layer  
   d) Scattering of microwaves by space debris

   answer: a — Trapping of VHF/UHF waves in an atmospheric layer due to a steep negative vertical gradient of refractive index, guiding signals far beyond the line-of-sight horizon  
   explanation: Tropospheric ducting occurs during temperature inversions (warm dry air over cool moist air), causing rapid changes in the refractive index. This bends radio waves downward around the curvature of the Earth, channeling VHF, UHF, and microwave signals over hundreds of kilometers beyond normal radio horizon.

58. **What is the primary cause of slow fading (shadowing) in mobile radio environments, and which statistical distribution is standardly used to model it?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) Constructive interference of multipath waves; Rayleigh distribution  
   b) Obstruction by large terrain features, hills, and buildings along the path; Log-Normal distribution  
   c) High vehicular speed; Poisson distribution  
   d) Ionospheric solar flares; Gaussian distribution

   answer: b — Obstruction by large terrain features, hills, and buildings along the path; Log-Normal distribution  
   explanation: Shadowing (slow fading) is caused by variations in the local clutter and obstacles (hills, tall structures, trees) blocking the main path. The local mean received power fluctuates slowly over distances of tens of meters, accurately modeled by a Log-Normal distribution (Gaussian in decibels).

59. **The radio horizon distance ($d$ in km) for an antenna at height $h$ (in meters) above flat Earth, accounting for standard atmospheric refraction ($4/3$ Earth radius model), is given approximately by:** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) $d \approx 3.57 \sqrt{h}$  
   b) $d \approx 4.12 \sqrt{h}$  
   c) $d \approx 1.25 \sqrt{h}$  
   d) $d \approx 9.8 \sqrt{h}$

   answer: b — $d \approx 4.12 \sqrt{h}$  
   explanation: Accounting for the effective Earth radius factor $k = 4/3$ due to standard atmospheric refraction, the line-of-sight radio horizon is $d(\text{km}) \approx \sqrt{2 k R h} \approx 4.12 \sqrt{h\text{ [m]}}$. The geometric horizon without atmospheric bending is approximately $3.57 \sqrt{h}$.

60. **What is the fundamental cause of rain attenuation in microwave and millimeter-wave wireless links, becoming particularly severe above which frequency?** *(hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)*  
   a) Absorption and scattering of electromagnetic energy by raindrops whose physical size is comparable to the wavelength; severe above 10 GHz  
   b) Ionization of oxygen atoms at 900 MHz  
   c) Reflection of radio waves by cloud moisture at 300 kHz  
   d) Polarization rotation caused by earth's magnetic field at 1.8 GHz

   answer: a — Absorption and scattering of electromagnetic energy by raindrops whose physical size is comparable to the wavelength; severe above 10 GHz  
   explanation: Raindrops absorb and scatter RF energy when raindrop sizes (1 to 5 mm) become comparable to the signal's wavelength. While negligible below 5 GHz, rain attenuation becomes significant above 10 GHz and severely impacts 18 GHz, 23 GHz, and 70/80 GHz E-band backhaul links.


## Topic 04: Basic Concept of Cellular Networks

61. **In cellular network engineering, what is the primary fundamental objective of replacing a single high-power transmitter with a network of low-power hexagonal cells?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) To eliminate all base station maintenance costs  
   b) To enable frequency reuse across non-adjacent cells, exponentially expanding subscriber system capacity  
   c) To make mobile handsets larger and heavier  
   d) To avoid using antennas on towers

   answer: b — To enable frequency reuse across non-adjacent cells, exponentially expanding subscriber system capacity  
   explanation: By dividing a geographic area into small cells served by low-power base stations, the available radio spectrum can be reused repeatedly across cells that are separated by sufficient physical distance, multiplying total system capacity.

62. **The total number of cells in a cellular cluster ($N$) must satisfy which geometric formula, where $i$ and $j$ are non-negative integers?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) $N = i + j$  
   b) $N = i^2 + ij + j^2$  
   c) $N = i^2 + 2ij + j^2$  
   d) $N = 2i^2 + j^2$

   answer: b — $N = i^2 + ij + j^2$  
   explanation: For a regular hexagonal tessellation, the number of cells per cluster $N$ must satisfy $N = i^2 + ij + j^2$, where $i$ and $j$ represent shift steps. Valid cluster sizes include $N = 1, 3, 4, 7, 9, 12, 13, 19, 21$, etc.

63. **In a cellular system with a 7-cell cluster size ($N = 7$), what is the Co-channel Reuse Ratio ($Q = D/R$), where $D$ is the distance to the nearest co-channel cell and $R$ is cell radius?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) 2.65  
   b) 3.46  
   c) 4.58  
   d) 6.00

   answer: c — 4.58  
   explanation: The co-channel reuse ratio is given by $Q = D/R = \sqrt{3N}$. For $N = 7$: $Q = \sqrt{3 \times 7} = \sqrt{21} \approx 4.58$. A larger $Q$ increases physical separation, reducing co-channel interference.

64. **Assuming a path loss exponent $n = 4$ and a 7-cell reuse pattern ($N = 7$) with an omnidirectional base station experiencing interference from all 6 first-tier co-channel cells, what is the signal-to-interference ratio ($S/I$)?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) ~18.7 dB  
   b) ~12.2 dB  
   c) ~25.4 dB  
   d) ~8.5 dB

   answer: a — ~18.7 dB  
   explanation: For an omnidirectional cell with 6 co-channel interferers: $S/I \approx \frac{R^{-n}}{6 \times D^{-n}} = \frac{Q^n}{6} = \frac{(\sqrt{21})^4}{6} = \frac{21^2}{6} = \frac{441}{6} = 73.5$. In decibels: $10 \log_{10}(73.5) \approx 18.66$ dB, which safely exceeds the 18 dB threshold required for acceptable voice quality in 2G AMPS/GSM.

65. **What is the primary difference between Co-Channel Interference (CCI) and Adjacent Channel Interference (ACI)?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) CCI is caused by cells sharing the exact same frequency channel, while ACI is caused by signals from channels that are immediately adjacent in frequency  
   b) CCI only affects satellite phones, while ACI affects landline phones  
   c) CCI cannot be reduced by increasing cluster size, while ACI can  
   d) CCI is caused by imperfect antenna grounding

   answer: a — CCI is caused by cells sharing the exact same frequency channel, while ACI is caused by signals from channels that are immediately adjacent in frequency  
   explanation: Co-Channel Interference (CCI) occurs between cells operating on the identical radio frequency channel. Adjacent Channel Interference (ACI) arises from spectral leakage, imperfect bandpass filtering, and sidebands from transmissions on adjacent frequency channels.

66. **How does cell sectoring (e.g., dividing an omnidirectional cell into three $120^\circ$ sectors) improve cellular network capacity?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) It increases transmit power across all towers  
   b) It uses directional antennas to reduce the number of co-channel interfering base stations from 6 down to 2 (or 1), allowing a smaller cluster size $N$  
   c) It doubles the physical area covered by the tower  
   d) It eliminates the need for handovers

   answer: b — It uses directional antennas to reduce the number of co-channel interfering base stations from 6 down to 2 (or 1), allowing a smaller cluster size $N$  
   explanation: By replacing an omnidirectional antenna with three $120^\circ$ directional antennas, each sector only receives co-channel interference from 2 first-tier interferers instead of all 6. This significantly increases $S/I$, enabling operators to reduce the cluster size $N$ (e.g., from 7 to 4 or 3) and thus increase spectrum reuse and capacity.

67. **What technique involves subdividing congested macrocells into smaller microcells with lower transmit power and lower antenna heights to increase system capacity?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) Cell sectoring  
   b) Cell splitting  
   c) Frequency hopping  
   d) Power pooling

   answer: b — Cell splitting  
   explanation: Cell splitting is the process of dividing congested high-traffic cells into smaller cells (e.g., halving the radius $R$). Since each new smaller cell has its own base station and channels, channel capacity per unit area increases dramatically while keeping transmit power low.

68. **In cellular mobility management, what is "Handover Hysteresis"?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) A margin by which a target base station's signal must exceed the current serving base station's signal before handover is initiated, preventing the "ping-pong" effect  
   b) The total financial cost of transferring a call between operators  
   c) The delay during battery recharging  
   d) The time taken for an SMS to be delivered

   answer: a — A margin by which a target base station's signal must exceed the current serving base station's signal before handover is initiated, preventing the "ping-pong" effect  
   explanation: Hysteresis margin (\Delta) requires the neighbor cell's received signal strength to exceed the serving cell's signal strength by a positive margin (\Delta) for a specified time-to-trigger (\text{TTT}) before handover executes. This prevents the mobile device from repeatedly bouncing back and forth (ping-pong handover) at cell borders.

69. **In a cellular architecture, an "Umbrella Cell" configuration is specifically engineered to:** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) Provide high data rates exclusively to stationary laptop users  
   b) Cover high-speed vehicular users via an overlaid macrocell, minimizing frequent handovers between underlying microcells  
   c) Shield cell tower electronics from thunderstorm precipitation  
   d) Eliminate the need for core network switching

   answer: b — Cover high-speed vehicular users via an overlaid macrocell, minimizing frequent handovers between underlying microcells  
   explanation: An umbrella cell overlays multiple microcells with a wide-coverage macrocell. Fast-moving vehicles are served by the umbrella macrocell to prevent rapid, repetitive handovers through small microcells, while slow or pedestrian users are handled by microcells.

70. **What is a "Guard Channel" strategy in cellular call admission control?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) Reserving a specific subset of radio channels exclusively for handover calls, prioritizing ongoing calls over new call attempts  
   b) Encrypting channel control bits with military ciphers  
   c) A channel dedicated to emergency police broadcasts  
   d) A backup channel that carries power supply telemetry

   answer: a — Reserving a specific subset of radio channels exclusively for handover calls, prioritizing ongoing calls over new call attempts  
   explanation: The Guard Channel technique reserves a portion of total available channels exclusively for handover requests. New call originations are blocked if all non-reserved channels are busy, reducing call dropping probability (forced termination) at the expense of a slight increase in new call blocking probability.

71. **In GSM networks, what is Mobile Assisted Handover (MAHO)?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) The mobile station continuously measures the signal strength/quality of the serving cell and neighboring cells, periodically reporting measurements to the BSC to make handover decisions  
   b) The user manually presses a keypad button to switch towers  
   c) The base station hands over its call control authority to the handset  
   d) The core network changes subscriber billing rate automatically

   answer: a — The mobile station continuously measures the signal strength/quality of the serving cell and neighboring cells, periodically reporting measurements to the BSC to make handover decisions  
   explanation: Under Mobile Assisted Handover (MAHO), the mobile handset monitors signal level and Bit Error Rate (BER) of the serving cell and Broadcast Control Channels (BCCH) of adjacent neighbor cells during idle TDMA slots, sending Measurement Reports to the BSC.

72. **In CDMA and WCDMA networks, what phenomenon causes a cell's physical coverage area to contract (shrink) as the number of active users increases?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) Cell breathing  
   b) Cell fading  
   c) Cell splitting  
   d) Multipath dispersion

   answer: a — Cell breathing  
   explanation: In CDMA-based systems, all users share the same frequency band. As more users transmit, the total interference/noise floor rises. To maintain the target signal-to-noise ratio, the effective coverage boundary shrinks inward. This dynamic expansion and contraction is called "cell breathing."

73. **What is the fundamental function of Power Control in CDMA and 3G cellular systems?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) To solve the "Near-Far Problem" by ensuring all mobile signals arrive at the base station with approximately equal received power levels  
   b) To recharge the mobile battery through wireless power transfer  
   c) To increase the base station cooling fan speed  
   d) To shut down transmitters during lightning storms

   answer: a — To solve the "Near-Far Problem" by ensuring all mobile signals arrive at the base station with approximately equal received power levels  
   explanation: In CDMA, a mobile transmitter very close to the base station could drown out weaker signals from distant mobiles if transmitting at the same power (the Near-Far Problem). Fast closed-loop power control (up to 1,500 times/second in WCDMA) adjusts UE transmit power so all signals reach the NodeB at equal power.

74. **What is the frequency reuse factor of 4G LTE and 5G NR systems when using basic full spectrum deployment?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) $N = 7$  
   b) $N = 4$  
   c) $N = 1$  
   d) $N = 12$

   answer: c — $N = 1$  
   explanation: Modern 4G LTE and 5G NR systems are designed for universal frequency reuse ($N = 1$), where every cell uses the exact same frequency band across the entire network. Inter-cell interference is managed via advanced coordination techniques like ICIC, eICIC, and CoMP.

75. **To mitigate severe Inter-Cell Interference at cell edges in LTE systems with frequency reuse factor $N = 1$, which coordination technique is utilized?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) Inter-Cell Interference Coordination (ICIC) / Fractional Frequency Reuse (FFR)  
   b) Disabling cell edge mobile handsets entirely  
   c) Reverting to analog FDMA modulation  
   d) Increasing cluster size to $N = 21$

   answer: a — Inter-Cell Interference Coordination (ICIC) / Fractional Frequency Reuse (FFR)  
   explanation: Fractional Frequency Reuse (FFR) and Inter-Cell Interference Coordination (ICIC) allocate common subcarriers at full power to cell center users, while dividing cell edge subcarriers among orthogonal sub-bands across neighboring cells, exchanging Over-the-Air and X2 coordination messages (RNTP, OI, HII).

76. **In cellular frequency planning, what is the Primary BCCH Carrier in GSM?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) The dedicated RF carrier on which TS0 is used to transmit broadcast information (FCCH, SCH, BCCH, CCCH) continuously at constant maximum power  
   b) A carrier reserved exclusively for data packets in GPRS  
   c) A temporary frequency assigned during emergency alerts  
   d) The frequency used for microwave transmission between BSC and MSC

   answer: a — The dedicated RF carrier on which TS0 is used to transmit broadcast information (FCCH, SCH, BCCH, CCCH) continuously at constant maximum power  
   explanation: The BCCH (Broadcast Control Channel) carrier is transmitted continuously at constant, full power without dynamic power control. Mobile handsets measure this constant beacon to perform cell selection, reselection, and handover signal quality evaluations.

77. **What is the Timing Advance (TA) parameter in GSM and LTE networks?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) A command sent by the base station instructing the mobile station to transmit its uplink bursts slightly earlier to compensate for propagation delay  
   b) A method to advance the billing clock for peak-hour calls  
   c) A setting that changes the frequency band every 5 minutes  
   d) A parameter that skips paging messages during congestion

   answer: a — A command sent by the base station instructing the mobile station to transmit its uplink bursts slightly earlier to compensate for propagation delay  
   explanation: Because mobile stations are located at varying distances from the tower, their uplink signals arrive after different propagation delays. The base station measures the arrival time and sends a Timing Advance (TA) value instructing the UE to advance its transmission so its bursts arrive precisely synchronized within assigned time slots.

78. **In GSM, one Timing Advance (TA) step corresponds to a round-trip distance change of approximately:** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) 100 meters  
   b) 550 meters (one-way distance)  
   c) 1,100 meters (one-way distance)  
   d) 5,000 meters

   answer: b — 550 meters (one-way distance)  
   explanation: One bit period in GSM is $T_{bit} = 3.69\ \mu\text{s}$. A single TA step corresponds to one bit duration: $d = \frac{c \times T_{bit}}{2} = \frac{3 \times 10^8 \times 3.69 \times 10^{-6}}{2} \approx 553.5$ meters. Therefore, each TA increment represents approximately 550 meters of distance from the cell tower.

79. **What is the fundamental concept behind Coordinated Multi-Point (CoMP) transmission in LTE-Advanced and 5G?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) Multiple geographically separated base station antennas dynamically coordinate and transmit/receive signals simultaneously to/from a single mobile at the cell edge  
   b) Base stations take turns transmitting every alternate minute  
   c) A mobile device connects to four satellite systems simultaneously  
   d) Towers mechanically rotate their masts toward active users

   answer: a — Multiple geographically separated base station antennas dynamically coordinate and transmit/receive signals simultaneously to/from a single mobile at the cell edge  
   explanation: CoMP enables multiple coordinating base station sites to jointly transmit downlink data to a cell-edge UE (Joint Transmission) or coordinate scheduling and beamforming (CS/CB), converting destructive cell-edge interference into constructive signal energy.

80. **What is the primary purpose of Discontinuous Reception (DRX) in cellular user equipment?** *(hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)*  
   a) To shut off the UE's receiver circuitry during predefined periods when no data is scheduled, significantly conserving battery power  
   b) To drop low-priority calls during network congestion  
   c) To switch between 4G and 3G every 10 seconds  
   d) To prevent the device from receiving roaming charges

   answer: a — To shut off the UE's receiver circuitry during predefined periods when no data is scheduled, significantly conserving battery power  
   explanation: Discontinuous Reception (DRX) allows the mobile station to power down its RF receiver for scheduled intervals, waking up periodically only at defined paging occasions to check for paging messages or scheduled downlink data, dramatically extending battery life in idle and connected states.

## Topic 05: Mobile Core and Backhaul Architectures

81. **In cellular network transport terminology, which link represents the "Backhaul" connection?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) The RF link between the mobile handset (UE) and the antenna  
   b) The transport link connecting the Base Station Site (or BBU/gNodeB/centralized aggregation node) to the Core Network (EPC/5GC)  
   c) The fiber link between the remote radio head (RRH) and the baseband unit (BBU)  
   d) The copper connection between the battery rack and the rectifier

   answer: b — The transport link connecting the Base Station Site (or BBU/gNodeB/centralized aggregation node) to the Core Network (EPC/5GC)  
   explanation: Mobile backhaul refers to the intermediate transport network connecting cellular base station sites (eNodeB/gNodeB or BSC/RNC) back to the centralized mobile core network (MSC/SGSN/EPC/5GC). The link between RRU and BBU is termed "fronthaul."

82. **In 4G LTE architecture, which interface connects the eNodeB to the Mobility Management Entity (MME) for control plane signaling?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) S1-U  
   b) S1-MME (S1-C)  
   c) S5/S8  
   d) X2

   answer: b — S1-MME (S1-C)  
   explanation: In LTE EPC, the S1 interface connects the eNodeB to the core network: S1-MME (or S1-C) connects to the MME using SCTP/S1AP for control plane signaling, while S1-U connects to the Serving Gateway (S-GW) using GTP-U for user data transport.

83. **Which transport protocol is mandatory in the 4G LTE backhaul for reliable transport of S1-MME and X2-C control plane signaling messages?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) User Datagram Protocol (UDP)  
   b) Stream Control Transmission Protocol (SCTP)  
   c) Transmission Control Protocol (TCP) without congestion control  
   d) Internet Control Message Protocol (ICMP)

   answer: b — Stream Control Transmission Protocol (SCTP)  
   explanation: 3GPP mandates Stream Control Transmission Protocol (SCTP, RFC 4960) over IP for transport of LTE and 5G control plane protocols (S1AP, X2AP, NGAP, XnAP) because of its multi-homing support, message-oriented framing, and immunity to head-of-line blocking.

84. **What transport technology has universally replaced legacy TDM/ATM backhaul in modern mobile networks (IP RAN)?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) Circuit-switched PDH lines  
   b) IP/MPLS (Multi-Protocol Label Switching) over Carrier Ethernet and optical transport  
   c) Analog microwave frequency modulation  
   d) Frame Relay

   answer: b — IP/MPLS (Multi-Protocol Label Switching) over Carrier Ethernet and optical transport  
   explanation: Modern mobile backhaul networks are based on IP RAN running IP/MPLS over Carrier Ethernet and WDM/OTN fiber links. IP/MPLS provides deterministic QoS, fast reroute (MPLS-TE FRR < 50 ms), statistical multiplexing, and traffic engineering required for high-bandwidth 4G and 5G.

85. **In modern packet-based mobile backhaul networks without physical GPS antennas at every base station, which protocol is widely deployed to deliver sub-microsecond phase and frequency synchronization?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) Network Time Protocol (NTP)  
   b) IEEE 1588v2 Precision Time Protocol (PTP)  
   c) Simple Network Management Protocol (SNMP)  
   d) Routing Information Protocol (RIP)

   answer: b — IEEE 1588v2 Precision Time Protocol (PTP)  
   explanation: IEEE 1588v2 Precision Time Protocol (PTP), often combined with Synchronous Ethernet (SyncE), distributes high-precision time and phase synchronization with sub-microsecond accuracy over packet-switched Ethernet/IP backhauls, which is strictly mandatory for TDD-LTE, LTE-A CoMP, and 5G NR.

86. **What is the fundamental role of Synchronous Ethernet (SyncE - ITU-T G.8261/G.8262) in telecom backhaul?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) To carry voice payloads over satellite  
   b) To transfer physical-layer frequency (clock) synchronization over the Ethernet physical layer  
   c) To encrypt IP backhaul packets  
   d) To assign dynamic IP addresses to base stations

   answer: b — To transfer physical-layer frequency (clock) synchronization over the Ethernet physical layer  
   explanation: Synchronous Ethernet (SyncE) operates at the physical layer of Ethernet (similar to SDH/SONET), distributing highly stable frequency (clock) across the network. To achieve phase/time synchronization for TDD, SyncE is combined with IEEE 1588v2 PTP.

87. **In microwave backhaul links, what feature dynamically changes modulation order (e.g., from 1024-QAM down to QPSK) during heavy rain to maintain link availability without dropping the call?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) Adaptive Modulation and Coding (ACM)  
   b) Automatic Call Distribution (ACD)  
   c) Fast Fourier Transform (FFT)  
   d) Bit Stuffing

   answer: a — Adaptive Modulation and Coding (ACM)  
   explanation: Adaptive Modulation and Coding (ACM) in digital microwave radios continuously monitors the link channel quality (RSL/MSE). During heavy rain fade, ACM hitlessly lowers the modulation level to maintain high link availability, dynamically prioritizing critical voice/signaling over best-effort data.

88. **Which high-frequency microwave band (71-76 GHz and 81-86 GHz) is widely deployed for multi-gigabit ultra-broadband mobile backhaul and fronthaul over short distances?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) L-band (1-2 GHz)  
   b) C-band (4-8 GHz)  
   c) Ku-band (12-18 GHz)  
   d) E-band (70/80 GHz)

   answer: d — E-band (70/80 GHz)  
   explanation: E-band millimeter-wave spectrum (71–76 GHz and 81–86 GHz) provides up to 10 GHz of allocated bandwidth, supporting capacities of 10 to 20 Gbps over link distances of 1 to 3 km, making it ideal for 5G mobile backhaul and fronthaul.

89. **In 4G LTE backhaul, which logical interface connects two neighboring eNodeBs directly for fast handover signaling and interference coordination?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) S1-MME  
   b) X2 interface  
   c) S11  
   d) S6a

   answer: b — X2 interface  
   explanation: The X2 interface connects neighboring eNodeBs to support fast inter-eNodeB handover without involving the MME in the data path, as well as carrying Inter-Cell Interference Coordination (ICIC) signaling.

90. **In 5G New Radio, which interface connects two neighboring gNodeBs?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) X2  
   b) Xn interface  
   c) N2  
   d) N3

   answer: b — Xn interface  
   explanation: In 5G NR Standalone (SA) architecture, adjacent gNodeBs connect directly via the Xn interface (Xn-C for control plane and Xn-U for user plane). In Non-Standalone (NSA) dual connectivity between an eNodeB and en-gNodeB, the interface is X2.

91. **What is the designated 3GPP 5G interface connecting the gNodeB to the Access and Mobility Management Function (AMF) in the 5G Core?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) N1  
   b) N2 (using NGAP over SCTP)  
   c) N3 (using GTP-U over UDP)  
   d) N4

   answer: b — N2 (using NGAP over SCTP)  
   explanation: The N2 interface (part of the NG interface) provides the control plane connection between the 5G RAN (gNodeB) and the AMF, utilizing NGAP (Next Generation Application Protocol) over SCTP. N3 connects the gNodeB to the UPF for user plane traffic.

92. **In 5G mobile core architecture, which interface connects the gNodeB to the User Plane Function (UPF) for carrying subscriber IP traffic?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) N1  
   b) N2  
   c) N3 (GTP-U)  
   d) N6

   answer: c — N3 (GTP-U)  
   explanation: The N3 reference point connects the 5G Radio Access Network (gNodeB) to the User Plane Function (UPF), transporting user data packets inside GPRS Tunneling Protocol User plane (GTP-U) tunnels over UDP port 2152.

93. **In 5G Core, which reference point connects the User Plane Function (UPF) to the external Data Network (DN, e.g., the Internet, IMS, or corporate IP network)?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) N3  
   b) N4  
   c) N6  
   d) N9

   answer: c — N6  
   explanation: The N6 reference point connects the UPF to external Data Networks (DNs), equivalent to the SGi interface in 4G LTE EPC. N4 connects SMF to UPF, and N9 connects intermediate UPFs.

94. **What is the fundamental function of Segment Routing (SR-MPLS / SRv6) in modern 5G mobile backhaul networks?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) It eliminates the need for IP addresses  
   b) It simplifies network operations by encoding the forwarding path directly into packet headers (source routing), removing per-flow state from intermediate nodes and facilitating network slicing  
   c) It prevents data from entering fiber cables  
   d) It converts digital voice to analog AM

   answer: b — It simplifies network operations by encoding the forwarding path directly into packet headers (source routing), removing per-flow state from intermediate nodes and facilitating network slicing  
   explanation: Segment Routing (SR) uses source routing where the ingress router embeds an ordered list of segments (labels in SR-MPLS or IPv6 extension headers in SRv6). This eliminates LDP and RSVP-TE signaling, simplifies the control plane, enables scalable traffic engineering, and underpins end-to-end 5G network slicing.

95. **In optical backhaul, what is the primary difference between CWDM (Coarse WDM) and DWDM (Dense WDM)?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) CWDM has a wide channel spacing of 20 nm (up to 18 channels) with uncooled lasers, whereas DWDM has tight spacing ($\le 0.8$ nm / 100 GHz or 50 GHz) requiring temperature-stabilized lasers for high capacity  
   b) CWDM carries microwave signals while DWDM carries satellite signals  
   c) CWDM requires optical amplifiers at every 5 meters  
   d) DWDM uses copper coaxial cables

   answer: a — CWDM has a wide channel spacing of 20 nm (up to 18 channels) with uncooled lasers, whereas DWDM has tight spacing ($\le 0.8$ nm / 100 GHz or 50 GHz) requiring temperature-stabilized lasers for high capacity  
   explanation: CWDM (ITU-T G.694.2) uses wide 20 nm channel spacing between 1270 nm and 1610 nm using inexpensive uncooled lasers. DWDM (ITU-T G.694.1) uses narrow spacing (0.8 nm / 100 GHz, 0.4 nm / 50 GHz, or flexible grid) supporting 80+ wavelengths over long distances using EDFAs.

96. **In telecom backhaul resilience, what does MPLS Fast Reroute (FRR) achieve when an optical link is severed?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) Reboots the central office routers  
   b) Reroutes traffic to pre-computed backup label switched paths (LSPs) in under 50 milliseconds  
   c) Disconnects all active voice calls  
   d) Modulates the signal onto AM radio

   answer: b — Reroutes traffic to pre-computed backup label switched paths (LSPs) in under 50 milliseconds  
   explanation: MPLS Fast Reroute (FRR) utilizes local repair mechanisms to switch user traffic to pre-calculated, pre-signaled backup bypass tunnels in less than 50 milliseconds upon detecting a physical link or node failure, preventing dropped voice calls and video freezes.

97. **What is the functional role of a Cell Site Router (CSR) located at a mobile base station tower?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) Transmitting RF energy directly to mobile handsets  
   b) Aggregating traffic from multiple collocated RAN radios (2G, 3G, 4G, 5G), providing IP/MPLS encapsulation, QoS tagging, and clock synchronization onto the backhaul  
   c) Providing air conditioning to the tower shelter  
   d) Charging the backup diesel generator

   answer: b — Aggregating traffic from multiple collocated RAN radios (2G, 3G, 4G, 5G), providing IP/MPLS encapsulation, QoS tagging, and clock synchronization onto the backhaul  
   explanation: A Cell Site Router (CSR) is a hardened IP/MPLS edge router situated at the cell site. It aggregates 2G/3G/4G/5G baseband units, enforces QoS prioritization, provides IEEE 1588v2/SyncE synchronization, and connects the tower to the backhaul transport ring.

98. **In mobile backhaul QoS classification, which traffic class must receive Strict Priority (SP) queuing with minimum jitter and zero packet drops?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) Best-effort Internet browsing  
   b) Cellular Control Plane Signaling (S1AP, NGAP) and Clock Synchronization (IEEE 1588v2 PTP)  
   c) Background software updates  
   d) YouTube video buffering

   answer: b — Cellular Control Plane Signaling (S1AP, NGAP) and Clock Synchronization (IEEE 1588v2 PTP)  
   explanation: Telecommunications control plane signaling and synchronization packets (PTP/SyncE) require strict priority queuing, lowest latency, and minimal jitter. Any drop or delay in clock synchronization causes cell site outages and frame transmission slip errors.

99. **In 4G/5G mobile transport, what is the Midhaul interface?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) The link connecting the Central Unit (CU) to the Distributed Unit (DU) over the 3GPP F1 interface  
   b) The link connecting the antenna to the duplexer  
   c) The submarine cable connecting two continents  
   d) The copper wire connecting the telephone headset

   answer: a — The link connecting the Central Unit (CU) to the Distributed Unit (DU) over the 3GPP F1 interface  
   explanation: In disaggregated 5G architectures: Fronthaul connects the Radio Unit (RU) to the Distributed Unit (DU); Midhaul connects the Distributed Unit (DU) to the Central Unit (CU) over the 3GPP standardized F1 interface; and Backhaul connects the Central Unit (CU) to the 5G Core.

100. **In Carrier Ethernet backhaul (MEF standards), what is an E-Line service?** *(hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)*  
   a) A multipoint-to-multipoint bridged network  
   b) A point-to-point Ethernet Virtual Connection (EVC) connecting a cell site directly to the core aggregation switch  
   c) A broadcast television cable system  
   d) An analog telephone line

   answer: b — A point-to-point Ethernet Virtual Connection (EVC) connecting a cell site directly to the core aggregation switch  
   explanation: Metro Ethernet Forum (MEF) defines E-Line as an Ethernet point-to-point service (EPL or EVPL) connecting two User Network Interfaces (UNIs), standardly used to connect individual cell site routers directly to a centralized aggregation node.


## Topic 06: Packet-Switched Mobile Networks

101. **What was the first packet-switched mobile data technology introduced as an overlay on GSM (2.5G) networks?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) High-Speed Downlink Packet Access (HSDPA)  
   b) General Packet Radio Service (GPRS)  
   c) Long Term Evolution (LTE)  
   d) Dual-Cell HSPA+

   answer: b — General Packet Radio Service (GPRS)  
   explanation: General Packet Radio Service (GPRS), known as 2.5G, was the first packet-switched cellular overlay on GSM networks, enabling "always-on" mobile internet access using IP packets over shared radio channels.

102. **In GPRS/EDGE core network architecture, which core network node tracks mobile location, performs security, and routes packets to/from the radio access network (PCU/BSC)?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) Gateway GPRS Support Node (GGSN)  
   b) Serving GPRS Support Node (SGSN)  
   c) Mobile Switching Center (MSC)  
   d) Home Location Register (HLR)

   answer: b — Serving GPRS Support Node (SGSN)  
   explanation: The SGSN (Serving GPRS Support Node) is responsible for the delivery of data packets from and to the mobile stations within its geographic service area, handling packet routing, transfer, mobility management (attach/detach), logical link management, and authentication.

103. **Which GPRS core node interfaces directly with external packet data networks (PDN/Internet) and allocates IP addresses to mobile terminals?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) Serving GPRS Support Node (SGSN)  
   b) Gateway GPRS Support Node (GGSN)  
   c) Packet Control Unit (PCU)  
   d) Base Station Controller (BSC)

   answer: b — Gateway GPRS Support Node (GGSN)  
   explanation: The GGSN (Gateway GPRS Support Node) acts as an anchor router between the mobile GPRS network and external IP networks (the Internet, corporate APNs). It assigns IP addresses to mobile devices and converts GPRS packets coming from the SGSN into the appropriate PDP format.

104. **What is a "PDP Context" (Packet Data Protocol Context) in GPRS and 3G networks?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) An encryption key stored in the SIM card  
   b) A data structure maintained by both the UE, SGSN, and GGSN containing the subscriber's session information, assigned IP address, APN, QoS parameters, and tunnel IDs  
   c) A voice call billing counter  
   d) The physical slot assigned in a TDMA frame

   answer: b — A data structure maintained by both the UE, SGSN, and GGSN containing the subscriber's session information, assigned IP address, APN, QoS parameters, and tunnel IDs  
   explanation: A PDP Context is a logical session established between the mobile device and the GGSN containing subscriber identity, IP address, Access Point Name (APN), QoS profile, and GPRS Tunneling Protocol (GTP) Tunnel Endpoint Identifiers (TEID).

105. **In mobile packet networks, what does the Access Point Name (APN) identify?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) The physical serial number of the handset  
   b) A reference to the external packet data network (PDN) or gateway that the mobile subscriber wants to communicate with (e.g., "internet", "ims", "mms")  
   c) The geographic GPS coordinates of the base station  
   d) The Wi-Fi SSID broadcast by the cell tower

   answer: b — A reference to the external packet data network (PDN) or gateway that the mobile subscriber wants to communicate with (e.g., "internet", "ims", "mms")  
   explanation: The APN is a configured identifier that defines the target packet network (e.g., public Internet, private corporate intranet, or operator IMS network) that a mobile data user wishes to reach, determining routing and gateway selection.

106. **GPRS Tunneling Protocol User Plane (GTP-U) packets are encapsulated and transported across the mobile core using which underlying transport protocol and destination UDP port?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) TCP port 80  
   b) UDP port 2152  
   c) TCP port 2123  
   d) SCTP port 3868

   answer: b — UDP port 2152  
   explanation: GTP-U (GPRS Tunneling Protocol User Plane, TS 29.281) encapsulates subscriber IP data packets inside UDP/IP packets using standardized destination UDP port 2152. GTP-C (Control Plane) uses UDP port 2123.

107. **What modulation scheme upgrade enabled EDGE (Enhanced Data rates for GSM Evolution) to achieve three times higher bit rates than standard GPRS?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) 8-PSK (8-Phase Shift Keying)  
   b) 64-QAM  
   c) BPSK  
   d) 16-FSK

   answer: a — 8-PSK (8-Phase Shift Keying)  
   explanation: EDGE introduced 8-PSK modulation alongside standard GMSK. 8-PSK produces 3 bits per symbol compared to 1 bit per symbol in GMSK, increasing the maximum theoretical raw data rate from 171.2 kbps in GPRS up to 473.6 kbps in EDGE.

108. **In 4G LTE Evolved Packet Core (EPC), what entity replaced the traditional SGSN for control plane mobility and session signaling?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) Serving Gateway (S-GW)  
   b) Mobility Management Entity (MME)  
   c) Packet Data Network Gateway (P-GW)  
   d) Home Subscriber Server (HSS)

   answer: b — Mobility Management Entity (MME)  
   explanation: The MME (Mobility Management Entity) is the primary control-plane node in the 4G LTE EPC. It handles UE tracking, paging, bearer activation/deactivation, handover signaling, and user authentication (in coordination with HSS).

109. **What is the fundamental function of the Serving Gateway (S-GW) in 4G LTE EPC?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) Performing subscriber authentication and encryption keys derivation  
   b) Acting as the local user-plane mobility anchor for inter-eNodeB handovers and forwarding IP packets between eNodeBs and P-GW  
   c) Hosting the subscriber database  
   d) Assigning radio frequencies to towers

   answer: b — Acting as the local user-plane mobility anchor for inter-eNodeB handovers and forwarding IP packets between eNodeBs and P-GW  
   explanation: The S-GW (Serving Gateway) routes and forwards user data packets, functioning as the local mobility anchor for the user plane during inter-eNodeB handovers and buffering downlink packets when the UE is in idle mode.

110. **Which core node in 4G EPC performs IP address allocation to the UE, enforces QoS policy rules, and provides packet filtering and deep packet inspection (DPI)?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) Mobility Management Entity (MME)  
   b) Packet Data Network Gateway (P-GW)  
   c) Home Subscriber Server (HSS)  
   d) eNodeB

   answer: b — Packet Data Network Gateway (P-GW)  
   explanation: The P-GW (Packet Data Network Gateway) is the point of interconnect between EPC and external IP networks. It assigns IP addresses to UEs, enforces QoS, performs per-user packet filtering, charging, and acts as the ultimate packet anchor.

111. **What is an "EPS Bearer" in 4G LTE networks?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) A mechanical mount holding the base station antenna  
   b) An end-to-end logical IP transmission pipeline established between the UE and the P-GW with a specific Quality of Service (QoS) guarantee  
   c) A battery charging cable  
   d) An encryption chip inside the SIM

   answer: b — An end-to-end logical IP transmission pipeline established between the UE and the P-GW with a specific Quality of Service (QoS) guarantee  
   explanation: An EPS (Evolved Packet System) bearer is an end-to-end virtual connection between the UE and the P-GW. All user traffic mapped to a specific EPS bearer receives the same packet forwarding treatment and QoS parameters.

112. **In 4G LTE, what is the difference between a "Default Bearer" and a "Dedicated Bearer"?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) Default bearer is established during initial network attach and remains active for the session lifetime providing best-effort IP connectivity; dedicated bearer is established on demand to provide specific guaranteed QoS (e.g., VoLTE voice)  
   b) Default bearer is circuit-switched while dedicated bearer is packet-switched  
   c) Default bearer only works over Wi-Fi  
   d) Dedicated bearer does not require an IP address

   answer: a — Default bearer is established during initial network attach and remains active for the session lifetime providing best-effort IP connectivity; dedicated bearer is established on demand to provide specific guaranteed QoS (e.g., VoLTE voice)  
   explanation: A Default Bearer is established automatically whenever a UE attaches to an LTE network and is assigned an IP address (best-effort QoS, QCI=9). A Dedicated Bearer is established on top of an existing default bearer to provide dedicated QoS (e.g., QCI=1 for VoLTE voice) without assigning a new IP address.

113. **What is the QoS Class Identifier (QCI) standardized for conversational VoLTE (Voice over LTE) calls in 4G networks?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) QCI = 1 (Guaranteed Bit Rate, 100 ms packet delay budget, $10^{-2}$ packet error loss rate)  
   b) QCI = 5  
   c) QCI = 9  
   d) QCI = 8

   answer: a — QCI = 1 (Guaranteed Bit Rate, 100 ms packet delay budget, $10^{-2}$ packet error loss rate)  
   explanation: In 3GPP TS 23.203, QCI 1 is specifically designated for conversational voice (VoLTE), featuring Guaranteed Bit Rate (GBR), priority level 2, packet delay budget of 100 ms, and packet error loss rate of $10^{-2}$. QCI 5 is used for IMS signaling, and QCI 9 is best-effort default data.

114. **Which node in the 4G EPC makes dynamic policy decisions, authorizing QoS and charging rules per subscriber session?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) Policy and Charging Rules Function (PCRF)  
   b) Mobility Management Entity (MME)  
   c) Home Location Register (HLR)  
   d) Serving Gateway (S-GW)

   answer: a — Policy and Charging Rules Function (PCRF)  
   explanation: The PCRF (Policy and Charging Rules Function) is the policy engine of EPC. It determines QoS policies (bandwidth, priority) and charging rules (prepaid/postpaid limits) per subscriber flow, pushing them to the P-GW (acting as PCEF) over the Gx interface (Diameter).

115. **What are the four 3GPP Quality of Service (QoS) traffic classes standardized for UMTS packet-switched services?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) Conversational, Streaming, Interactive, and Background  
   b) Gold, Silver, Bronze, and Platinum  
   c) Voice, Video, SMS, and Email  
   d) First-class, Business, Economy, and Standby

   answer: a — Conversational, Streaming, Interactive, and Background  
   explanation: 3GPP TS 23.107 standardizes four QoS classes: Conversational (real-time voice, strict delay/jitter constraints), Streaming (continuous video/audio), Interactive (web browsing, database access, request-response), and Background (email, SMS, file download, delay-tolerant).

116. **In LTE EPC, which interface connects the MME to the HSS to download subscriber profile information and authentication vectors?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) S6a (Diameter protocol)  
   b) S1-MME  
   c) S11  
   d) Gx

   answer: a — S6a (Diameter protocol)  
   explanation: The S6a interface connects the MME to the Home Subscriber Server (HSS). It runs the Diameter protocol over SCTP/IP to authenticate the subscriber and retrieve subscription profiles and roaming restrictions.

117. **Which protocol interface connects the MME to the Serving Gateway (S-GW) to request the creation, modification, and deletion of EPS bearers?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) S11 (GTPv2-C)  
   b) S5/S8 (GTP-U)  
   c) S1-U  
   d) X2-C

   answer: a — S11 (GTPv2-C)  
   explanation: The S11 interface connects the MME to the S-GW, utilizing GPRS Tunneling Protocol Control Plane version 2 (GTPv2-C) to manage EPS session bearers.

118. **What is the fundamental architecture concept known as CUPS (Control and User Plane Separation) introduced in 3GPP Release 14 for EPC?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) Splitting S-GW and P-GW into independent control-plane nodes (SGW-C, PGW-C) and user-plane nodes (SGW-U, PGW-U) communicating over the Sx interface  
   b) Replacing copper cables with fiber optic cables  
   c) Running user plane over 2G and control plane over 4G  
   d) Splitting SIM cards into two chips

   answer: a — Splitting S-GW and P-GW into independent control-plane nodes (SGW-C, PGW-C) and user-plane nodes (SGW-U, PGW-U) communicating over the Sx interface  
   explanation: 3GPP Release 14 introduced CUPS to decouple the packet core control plane from user plane forwarding. This allows operators to scale control plane (SGW-C, PGW-C) independently in centralized data centers while pushing lightweight user-plane forwarding engines (SGW-U, PGW-U) to the network edge near users to minimize latency.

119. **In 4G LTE EPC, which protocol handles mobility signaling between an S-GW and a P-GW across different operator networks during roaming?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) S8 interface (using GTP or PMIPv6)  
   b) S1-MME  
   c) S6a  
   d) Diameter Rx

   answer: a — S8 interface (using GTP or PMIPv6)  
   explanation: The S8 interface connects the Visited PLMN's Serving Gateway (S-GW) to the Home PLMN's Packet Data Network Gateway (P-GW) during roaming scenarios, using either GTP or Proxy Mobile IPv6 (PMIPv6).

120. **In mobile networks, what is "Deep Packet Inspection" (DPI) performed by packet gateways?** *(hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)*  
   a) Examining packet headers and payload contents up to Layer 7 (Application layer) to identify specific application traffic (e.g., YouTube, WhatsApp) for QoS prioritization, zero-rating, and security filtering  
   b) Testing physical wire insulation on cables  
   c) Measuring the physical weight of fiber optic strands  
   d) Verifying the MAC address of the network interface card

   answer: a — Examining packet headers and payload contents up to Layer 7 (Application layer) to identify specific application traffic (e.g., YouTube, WhatsApp) for QoS prioritization, zero-rating, and security filtering  
   explanation: Deep Packet Inspection (DPI) evaluates packet payloads beyond basic IP/port headers up to Layer 7. This allows mobile operators to classify application types, enforce fair usage policies, prioritize interactive traffic, and implement zero-rated data plans.


## Topic 07: Network Function Virtualization (NFV) in Cellular Systems

121. **What is the primary objective of Network Function Virtualization (NFV) in telecommunications networks?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) To replace dedicated proprietary hardware telecom appliances with software running on standard commercial off-the-shelf (COTS) high-volume servers  
   b) To convert digital cellular signals into analog radio waves  
   c) To increase the physical weight of central office racks  
   d) To eliminate the need for computer programming

   answer: a — To replace dedicated proprietary hardware telecom appliances with software running on standard commercial off-the-shelf (COTS) high-volume servers  
   explanation: NFV decodes telecom network functions (e.g., MME, S-GW, P-GW, firewalls, SBCs) from proprietary hardware, transforming them into software instances running as Virtual Network Functions (VNFs) on standardized COTS x86 servers, reducing CapEx and OpEx.

122. **Which international standards organization created and defined the architectural framework for Network Function Virtualization (NFV)?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) European Telecommunications Standards Institute (ETSI)  
   b) Institute of Electrical and Electronics Engineers (IEEE)  
   c) Internet Engineering Task Force (IETF)  
   d) Wi-Fi Alliance

   answer: a — European Telecommunications Standards Institute (ETSI)  
   explanation: The ETSI (European Telecommunications Standards Institute) Industry Specification Group (ISG) on NFV defined the globally accepted NFV Architectural Framework in 2012.

123. **According to the ETSI NFV architectural framework, what are the three primary functional working domains?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) NFVI (NFV Infrastructure), VNFs (Virtual Network Functions), and NFV MANO (Management and Orchestration)  
   b) Transmitter, Receiver, and Antenna  
   c) CPU, GPU, and RAM  
   d) GSM, UMTS, and LTE

   answer: a — NFVI (NFV Infrastructure), VNFs (Virtual Network Functions), and NFV MANO (Management and Orchestration)  
   explanation: The ETSI NFV architectural framework is structured into three fundamental components: 1) NFV Infrastructure (NFVI - hardware and virtualization layer), 2) Virtual Network Functions (VNFs - software implementations of network elements), and 3) NFV Management and Orchestration (MANO).

124. **What are the three core functional blocks that comprise the ETSI NFV MANO (Management and Orchestration) architecture?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) NFVO (NFV Orchestrator), VNFM (VNF Manager), and VIM (Virtualized Infrastructure Manager)  
   b) BSS, OSS, and CRM  
   c) MSC, HLR, and VLR  
   d) AMF, SMF, and UPF

   answer: a — NFVO (NFV Orchestrator), VNFM (VNF Manager), and VIM (Virtualized Infrastructure Manager)  
   explanation: NFV MANO consists of: 1) NFV Orchestrator (NFVO - onboards network services and coordinates resources), 2) VNF Manager (VNFM - manages lifecycle of VNF instances like scale up/down), and 3) Virtualized Infrastructure Manager (VIM - manages NFVI compute, storage, and network resources, e.g., OpenStack).

125. **In the NFV MANO framework, what is the specific role of the Virtualized Infrastructure Manager (VIM)?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) Controlling and managing the compute, storage, and network resources of the NFVI within an operator's data center (e.g., OpenStack, VMware vSphere)  
   b) Designing billing rate plans for prepaid subscribers  
   c) Manufacturing fiber optic cables  
   d) Transmitting radio signals over the air

   answer: a — Controlling and managing the compute, storage, and network resources of the NFVI within an operator's data center (e.g., OpenStack, VMware vSphere)  
   explanation: The VIM controls and manages NFVI compute, network, and storage resources in a virtualization domain, allocating virtual machines, virtual networks, and block storage requested by the NFVO or VNFM.

126. **What is the responsibility of the VNF Manager (VNFM) in the NFV framework?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) Managing the lifecycle of VNF instances (instantiation, configuration, scaling, healing, updating, and termination)  
   b) Installing physical server blades into racks  
   c) Generating monthly telephone bills for consumers  
   d) Routing Internet traffic directly to end users

   answer: a — Managing the lifecycle of VNF instances (instantiation, configuration, scaling, healing, updating, and termination)  
   explanation: The VNF Manager (VNFM) is dedicated to the lifecycle management of VNF instances, executing instantiation, auto-scaling (adding/removing VM instances based on CPU/traffic load), fault healing, and software upgrades.

127. **What is the role of the NFV Orchestrator (NFVO)?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) Orchestrating NFVI infrastructure resources across multiple VIMs and managing the end-to-end lifecycle of Network Services composed of chained VNFs  
   b) Formatting hard drives on laptops  
   c) Replacing base station antenna cables  
   d) Decrypting subscriber voice conversations

   answer: a — Orchestrating NFVI infrastructure resources across multiple VIMs and managing the end-to-end lifecycle of Network Services composed of chained VNFs  
   explanation: The NFVO coordinates the authorization and allocation of NFVI resources across diverse data centers (VIMs) and creates end-to-end telecom Network Services by connecting and chaining multiple VNFs (Service Function Chaining).

128. **What technology allows a Virtual Machine or container to bypass the hypervisor virtual switch and access a physical network interface card (NIC) directly for maximum packet throughput?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) SR-IOV (Single Root I/O Virtualization)  
   b) FAT32 File System  
   c) Direct Memory Insertion  
   d) Bluetooth pairing

   answer: a — SR-IOV (Single Root I/O Virtualization)  
   explanation: SR-IOV (Single Root I/O Virtualization) enables a single physical PCIe NIC to present multiple separate virtual PCI interfaces (Virtual Functions, VFs) directly to guest VMs, bypassing the kernel and hypervisor vSwitch, drastically cutting packet latency and maximizing line-rate throughput.

129. **What open-source software library provides fast user-space packet processing by bypassing the Linux kernel network stack and using polling-mode drivers?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) Data Plane Development Kit (DPDK)  
   b) OpenOffice  
   c) Apache Web Server  
   d) MySQL Server

   answer: a — Data Plane Development Kit (DPDK)  
   explanation: DPDK (Data Plane Development Kit) is an open-source framework of libraries and network interface controller drivers that enables fast packet processing by executing network drivers in user space and using poll-mode drivers, bypassing kernel context switching and interrupt overhead.

130. **What is "Service Function Chaining" (SFC) in an NFV telecommunications cloud?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) Steering subscriber packet flows through an ordered sequence of virtual network services (e.g., Firewall $	o$ DPI $	o$ NAT $	o$ Content Cache $	o$ P-GW)  
   b) Linking battery cables in a series circuit  
   c) Tying together fiber optic cables with plastic zip ties  
   d) Chaining servers with physical security padlocks

   answer: a — Steering subscriber packet flows through an ordered sequence of virtual network services (e.g., Firewall $	o$ DPI $	o$ NAT $	o$ Content Cache $	o$ P-GW)  
   explanation: Service Function Chaining (SFC) defines an ordered path through which selected network traffic is steered, traversing a sequence of virtual network functions (such as CGNAT, DPI, firewall, parental controls, video optimization) in a programmable, policy-defined manner.

131. **What is the fundamental difference between a Virtual Network Function (VNF) and a Cloud-Native Network Function (CNF)?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) VNFs are packaged as Virtual Machines running on hypervisors, while CNFs are decomposed into containerized microservices managed by container orchestrators like Kubernetes  
   b) VNFs only run on Android phones while CNFs run on iPhones  
   c) VNFs cannot process IP packets  
   d) CNFs require proprietary hardware ASICs

   answer: a — VNFs are packaged as Virtual Machines running on hypervisors, while CNFs are decomposed into containerized microservices managed by container orchestrators like Kubernetes  
   explanation: While VNFs are typically monolithic software images deployed inside heavyweight Virtual Machines (VMs) on hypervisors, CNFs are designed following cloud-native microservices patterns, packaged in lightweight containers (Docker/OCI), and orchestrated via Kubernetes for rapid spin-up and granular scalability.

132. **In ETSI NFV terminology, what is a VNF Descriptor (VNFD)?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) A deployment configuration template (typically written in YAML/TOSCA) describing the operational behavior, resource requirements (CPU, RAM, NICs), and scaling policies of a VNF  
   b) A printed technical instruction booklet shipped with a server  
   c) The marketing brochure published by a telecom vendor  
   d) A hardware barcode sticker on a blade chassis

   answer: a — A deployment configuration template (typically written in YAML/TOSCA) describing the operational behavior, resource requirements (CPU, RAM, NICs), and scaling policies of a VNF  
   explanation: A VNFD (VNF Descriptor) is a standardized configuration template describing deployment requirements, virtual link connectivity, internal virtual components (VNFCs), required computing resources, and lifecycle management KPIs used by the VNFM for automated deployment.

133. **What is the role of OpenStack in a typical telecom NFV deployment?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) It serves as the Virtualized Infrastructure Manager (VIM), orchestrating compute (Nova), storage (Cinder), and networking (Neutron)  
   b) It acts as the physical cellular antenna  
   c) It replaces the mobile subscriber's SIM card  
   d) It converts optical fiber light into microwave pulses

   answer: a — It serves as the Virtualized Infrastructure Manager (VIM), orchestrating compute (Nova), storage (Cinder), and networking (Neutron)  
   explanation: OpenStack is the most widely adopted open-source Virtualized Infrastructure Manager (VIM) in telecom NFV architectures, controlling large pools of compute (Nova), networking (Neutron), and storage (Cinder) across telecom data centers.

134. **Which OpenStack networking plugin/mechanism is commonly utilized in NFV to provide high-performance virtual switching?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) OVS-DPDK (Open vSwitch accelerated with DPDK)  
   b) Standard Linux bridge with default kernel interrupts  
   c) Dial-up modem driver  
   d) NetBIOS

   answer: a — OVS-DPDK (Open vSwitch accelerated with DPDK)  
   explanation: Open vSwitch running with the Data Plane Development Kit (OVS-DPDK) executes packet switching entirely in user space, achieving multi-gigabit line-rate packet forwarding suitable for high-throughput telecom VNFs.

135. **What is "NUMA" (Non-Uniform Memory Access) pinning and why is it critical in NFV high-performance computing nodes?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) Binding a VNF's virtual CPUs, memory allocation, and PCIe NIC interfaces to the same physical CPU socket to prevent cross-socket bus latency  
   b) Turning off server power when memory is full  
   c) Storing subscriber phone numbers in alphabetical order  
   d) Randomly assigning memory addresses across motherboards

   answer: a — Binding a VNF's virtual CPUs, memory allocation, and PCIe NIC interfaces to the same physical CPU socket to prevent cross-socket bus latency  
   explanation: In multi-socket servers, accessing memory attached to a remote CPU socket incurs significant latency across the interconnect bus (QPI/UPI). NUMA pinning aligns a VNF's vCPUs, memory, and PCIe NIC to the same physical NUMA node, avoiding cross-bus latency.

136. **What is "CPU Pinning" in NFV hypervisor tuning?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) Dedicated 1:1 binding of a specific Virtual CPU (vCPU) of a VNF to an isolated physical CPU core, preventing CPU contention and context switching  
   b) Soldering the CPU permanently onto the motherboard socket  
   c) Limiting the CPU clock speed to save electricity  
   d) Locking the server rack door with a combination pin

   answer: a — Dedicated 1:1 binding of a specific Virtual CPU (vCPU) of a VNF to an isolated physical CPU core, preventing CPU contention and context switching  
   explanation: CPU pinning binds specific vCPUs of a performance-critical VNF (such as a 4G/5G user plane gateway) directly to dedicated physical processor cores, isolating them from hypervisor OS tasks and preventing CPU scheduling latency.

137. **In NFV MANO, what does the descriptor known as NSD (Network Service Descriptor) specify?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) The topology, interconnection relationships, and forwarding paths between multiple VNFs that together form an end-to-end telecommunications service  
   b) The password of the system administrator  
   c) The retail price of the subscriber SIM card  
   d) The serial number of the rack cooling fan

   answer: a — The topology, interconnection relationships, and forwarding paths between multiple VNFs that together form an end-to-end telecommunications service  
   explanation: An NSD (Network Service Descriptor) is a top-level template that models an entire telecommunications service (e.g., a virtual IMS or virtual EPC), defining which VNFs are included, how they connect via Virtual Links, and their Service Function Chains.

138. **What does "VNF Auto-Healing" signify in cloud-native telecom operations?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) The automatic detection of a failed VNF instance and immediate automated recovery or replacement by the VNFM without human intervention  
   b) Medical treatment of cellular field technicians  
   c) Polishing scratched optical fiber connectors  
   d) Using anti-virus software on office PCs

   answer: a — The automatic detection of a failed VNF instance and immediate automated recovery or replacement by the VNFM without human intervention  
   explanation: VNF auto-healing is an automated fault-recovery capability where the VNFM detects an unhealthy or crashed VNF instance through health checks, automatically restarting, recreating, or migrating the VNF to another healthy compute node.

139. **How does Network Function Virtualization (NFV) differ conceptually from Software-Defined Networking (SDN)?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) NFV focuses on migrating network functions from proprietary hardware to virtualized software; SDN focuses on separating the network control plane from the data forwarding plane  
   b) NFV is for home routers; SDN is for space satellites  
   c) NFV only handles analog voice; SDN only handles digital data  
   d) There is no difference; they are identical terms

   answer: a — NFV focuses on migrating network functions from proprietary hardware to virtualized software; SDN focuses on separating the network control plane from the data forwarding plane  
   explanation: NFV decouples network applications/functions from dedicated hardware to run on virtualized standard servers. SDN decouples the control plane (routing intelligence) from the data plane (packet forwarding hardware), providing centralized programmable network control. They are complementary.

140. **In carrier-grade NFV deployments, what is the required service availability target (the "five nines" standard)?** *(hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)*  
   a) 90.000%  
   b) 95.000%  
   c) 99.999% (less than 5.26 minutes of unscheduled downtime per year)  
   d) 99.000%

   answer: c — 99.999% (less than 5.26 minutes of unscheduled downtime per year)  
   explanation: Carrier-grade telecommunications networks mandate "five nines" (99.999%) availability, which equates to a maximum allowable unplanned downtime of no more than 5 minutes and 15 seconds per entire year across all services.


## Topic 08: Cloud Radio Access Networks (C-RAN) & Open Radio Access Networks (O-RAN)

141. **What is the fundamental architecture of a traditional Cloud Radio Access Network (C-RAN)?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) Centralizing Baseband Units (BBUs) from multiple cell sites into a shared centralized BBU pool, connecting to Remote Radio Heads (RRHs) via high-speed optical fronthaul links  
   b) Moving all core network switches onto satellite dishes  
   c) Storing voice messages on public internet websites  
   d) Replacing fiber optic cables with copper telephone lines

   answer: a — Centralizing Baseband Units (BBUs) from multiple cell sites into a shared centralized BBU pool, connecting to Remote Radio Heads (RRHs) via high-speed optical fronthaul links  
   explanation: In C-RAN, the baseband processing units (BBUs) are decoupled from the cell towers and consolidated into centralized BBU pools (central offices/edge data centers). Only lightweight Remote Radio Heads (RRHs) remain at the cell towers, connected via high-bandwidth optical fronthaul.

142. **What legacy digital interface protocol was standardly used to carry raw digitized IQ radio samples over fiber in early C-RAN deployments?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) Common Public Radio Interface (CPRI)  
   b) Hypertext Transfer Protocol (HTTP)  
   c) Simple Mail Transfer Protocol (SMTP)  
   d) Telnet

   answer: a — Common Public Radio Interface (CPRI)  
   explanation: Early C-RAN utilized the Common Public Radio Interface (CPRI) to stream digitized time-domain In-phase and Quadrature (IQ) radio samples over dedicated optical links between the BBU and RRH.

143. **Why does legacy CPRI become impractical and unscalable for 5G Massive MIMO (e.g., 64T64R with 100 MHz bandwidth)?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) CPRI transmits raw IQ data at a constant bit rate that scales linearly with antenna count and bandwidth, demanding over 100 Gbps of constant fronthaul bandwidth per tower  
   b) CPRI cannot work over single-mode optical fibers  
   c) CPRI is an analog protocol that cannot carry digital bits  
   d) CPRI was banned by the United Nations

   answer: a — CPRI transmits raw IQ data at a constant bit rate that scales linearly with antenna count and bandwidth, demanding over 100 Gbps of constant fronthaul bandwidth per tower  
   explanation: Legacy CPRI streams uncompressed IQ samples continuously regardless of user traffic load. For a 64T64R 100 MHz 5G carrier, CPRI requires ~100 to 150 Gbps of dedicated, rigid bandwidth per site, making optical fronthaul prohibitively expensive.

144. **Which packetized protocol over standard Ethernet (IEEE 802.3) was introduced to replace legacy CPRI, scaling fronthaul bandwidth with actual user traffic load?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) eCPRI (Enhanced Common Public Radio Interface)  
   b) FTP  
   c) TFTP  
   d) AppleTalk

   answer: a — eCPRI (Enhanced Common Public Radio Interface)  
   explanation: eCPRI defines a packetized, Ethernet-based specification that encapsulates radio data into standard Ethernet frames or IP/UDP packets. Bandwidth scales with actual physical resource block (PRB) usage rather than raw antenna elements, enabling statistical multiplexing.

145. **What is the core mission of the O-RAN ALLIANCE?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) To disaggregate the proprietary RAN ecosystem into open, interoperable, multi-vendor, software-defined, and intelligent components connected via standardized open interfaces  
   b) To build closed proprietary microchips  
   c) To manufacture smartphone glass screens  
   d) To restrict cellular technology to a single vendor

   answer: a — To disaggregate the proprietary RAN ecosystem into open, interoperable, multi-vendor, software-defined, and intelligent components connected via standardized open interfaces  
   explanation: The O-RAN Alliance aims to transform the Radio Access Network industry by opening up proprietary interfaces, enabling operators to mix and match radio units, baseband hardware, and RAN software from diverse vendors while injecting AI/ML-driven intelligence.

146. **In the 3GPP and O-RAN disaggregated architecture, what are the three decomposed functional nodes of a 5G gNodeB?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) O-CU (Central Unit), O-DU (Distributed Unit), and O-RU (Radio Unit)  
   b) BTS, BSC, and MSC  
   c) NodeB, RNC, and SGSN  
   d) MME, SGW, and PGW

   answer: a — O-CU (Central Unit), O-DU (Distributed Unit), and O-RU (Radio Unit)  
   explanation: The gNodeB is disaggregated into: 1) O-CU (Open Central Unit - handles non-real-time higher layers: RRC, SDAP, PDCP), 2) O-DU (Open Distributed Unit - handles real-time lower layers: RLC, MAC, High-PHY), and 3) O-RU (Open Radio Unit - handles Low-PHY and RF).

147. **Which functional split option is officially standardized by the O-RAN Alliance (WG4) for the Open Fronthaul interface between O-DU and O-RU?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) Split Option 2  
   b) Split Option 7-2x  
   c) Split Option 8  
   d) Split Option 6

   answer: b — Split Option 7-2x  
   explanation: The O-RAN Alliance selected Split Option 7-2x (variants 7-2a and 7-2b) as the open fronthaul standard. In Split 7-2x, higher PHY functions (coding, scrambling, layer mapping) stay in the O-DU, while lower PHY functions (FFT/iFFT, CP addition, digital beamforming) are handled by the O-RU.

148. **In the O-RAN Split 7-2x architecture, which signal processing operations are specifically executed inside the O-RU (Radio Unit)?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) Fast Fourier Transform (FFT) / Inverse FFT (iFFT), Cyclic Prefix (CP) addition/removal, and digital beamforming  
   b) MAC layer scheduling and HARQ retransmissions  
   c) RRC connection state handling  
   d) IP packet encryption

   answer: a — Fast Fourier Transform (FFT) / Inverse FFT (iFFT), Cyclic Prefix (CP) addition/removal, and digital beamforming  
   explanation: Under Split 7-2x, the O-RU executes digital beamforming weight application, Inverse Fast Fourier Transform (iFFT) and Cyclic Prefix insertion on downlink, and CP removal and Fast Fourier Transform (FFT) on uplink before transmitting frequency-domain IQ symbols over eCPRI.

149. **In 3GPP specifications, which functional split is standardized for the F1 interface connecting the Central Unit (CU) and Distributed Unit (DU)?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) Split Option 2 (PDCP/RLC split)  
   b) Split Option 8  
   c) Split Option 1  
   d) Split Option 7

   answer: a — Split Option 2 (PDCP/RLC split)  
   explanation: 3GPP standardized Split Option 2 for the F1 interface: the Central Unit (CU) hosts RRC and PDCP (and SDAP in 5G), while the Distributed Unit (DU) hosts RLC, MAC, and the Physical layer.

150. **Within the O-CU (Open Central Unit), what interface connects the O-CU Control Plane (O-CU-CP) and O-CU User Plane (O-CU-UP)?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) E1 interface  
   b) F1-C  
   c) X2  
   d) N3

   answer: a — E1 interface  
   explanation: 3GPP TS 38.460 specifies the E1 interface as the standardized control-plane reference point between the O-CU-CP (hosting RRC and PDCP control) and the O-CU-UP (hosting PDCP user plane and SDAP).

151. **What is the RAN Intelligent Controller (RIC) in the O-RAN architecture?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) A software-defined component that enables advanced AI/ML-driven optimization, policy control, and automation of radio access network resources  
   b) An analog volume control knob on a radio  
   c) A hand-held walkie-talkie  
   d) A backup generator starter motor

   answer: a — A software-defined component that enables advanced AI/ML-driven optimization, policy control, and automation of radio access network resources  
   explanation: The RIC is a software-defined intelligence platform in O-RAN that runs third-party optimization applications to programmatically control, automate, and optimize radio resource management (RRM), interference, handover, and energy consumption using AI and machine learning.

152. **What are the two types of RAN Intelligent Controllers (RIC) defined by the O-RAN architecture?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) Non-Real-Time RIC (Non-RT RIC) and Near-Real-Time RIC (Near-RT RIC)  
   b) Analog RIC and Digital RIC  
   c) Fixed RIC and Mobile RIC  
   d) Fast RIC and Slow RIC

   answer: a — Non-Real-Time RIC (Non-RT RIC) and Near-Real-Time RIC (Near-RT RIC)  
   explanation: O-RAN defines two complementary controllers: 1) Non-Real-Time RIC (operates on control loops > 1 second inside the SMO), and 2) Near-Real-Time RIC (operates on control loops between 10 ms and 1 second).

153. **What is the typical operational control-loop latency of the Near-RT RIC, and what are its hosted microservice applications called?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) Latency between 10 ms and 1 second; applications are called "xApps"  
   b) Latency greater than 1 hour; applications are called "zApps"  
   c) Latency less than 1 microsecond; applications are called "cApps"  
   d) Latency exactly 24 hours; applications are called "pApps"

   answer: a — Latency between 10 ms and 1 second; applications are called "xApps"  
   explanation: The Near-RT RIC operates within control loops ranging from 10 milliseconds to 1 second. It hosts specialized plug-and-play microservices called "xApps" that perform real-time optimization like traffic steering, QoS enforcement, and cell load balancing.

154. **What is the operational control-loop latency of the Non-RT RIC, and what are its hosted applications called?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) Latency greater than 1 second (> 1 s); applications are called "rApps"  
   b) Latency under 1 millisecond; applications are called "xApps"  
   c) Latency of exactly 1 minute; applications are called "bApps"  
   d) Latency of 5 nanoseconds; applications are called "mApps"

   answer: a — Latency greater than 1 second (> 1 s); applications are called "rApps"  
   explanation: The Non-RT RIC resides inside the Service Management and Orchestration (SMO) framework, executing control loops exceeding 1 second (> 1 s). It hosts applications called "rApps" that perform policy guidance, AI model training, and long-term network analytics.

155. **Which standardized open interface connects the Near-RT RIC to the underlying E2 Nodes (O-CU-CP, O-CU-UP, and O-DU)?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) E2 interface  
   b) A1 interface  
   c) O1 interface  
   d) Open Fronthaul

   answer: a — E2 interface  
   explanation: The E2 interface is the standardized interface connecting the Near-RT RIC to the O-RAN nodes (O-CU-CP, O-CU-UP, O-DU). It allows xApps to collect granular radio telemetry and execute RAN control policies in near-real time.

156. **Which O-RAN interface connects the Non-RT RIC (inside SMO) to the Near-RT RIC to provide intent-based policies and AI/ML model deployment?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) A1 interface  
   b) E2 interface  
   c) O1 interface  
   d) F1-U

   answer: a — A1 interface  
   explanation: The A1 interface connects the Non-RT RIC to the Near-RT RIC. It communicates policy management guidelines, intent enforcement, and trained machine learning models from the SMO down to xApps running in the Near-RT RIC.

157. **What is the role of the O1 interface in the O-RAN architecture?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) Providing FCAPS (Fault, Configuration, Accounting, Performance, and Security) management between the SMO and all O-RAN network elements (O-CU, O-DU, O-RU, Near-RT RIC)  
   b) Transmitting user voice packets to cell phones  
   c) Supplying AC power to cell sites  
   d) Connecting laptop web browsers to Wi-Fi

   answer: a — Providing FCAPS (Fault, Configuration, Accounting, Performance, and Security) management between the SMO and all O-RAN network elements (O-CU, O-DU, O-RU, Near-RT RIC)  
   explanation: The O1 interface provides operations and management (O&M) connectivity between the Service Management and Orchestration (SMO) framework and O-RAN components, supporting standardized FCAPS operations via NETCONF/YANG.

158. **What does "SMO" stand for in the O-RAN Alliance architectural framework?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) Service Management and Orchestration  
   b) Synchronous Microwave Oscillator  
   c) Subscriber Mobile Organization  
   d) Standard Modulation Output

   answer: a — Service Management and Orchestration  
   explanation: SMO stands for Service Management and Orchestration. It is the centralized management framework responsible for end-to-end lifecycle management of RAN components, hosting the Non-RT RIC, and managing O-Cloud resources via the O2 interface.

159. **In O-RAN architecture, what is the "O-Cloud"?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) The cloud computing platform comprising physical hardware nodes, virtualization layer, and software management that hosts virtualized O-RAN functions (O-CU, O-DU, Near-RT RIC)  
   b) Rain clouds that cause radio fading  
   c) An online backup service for iPhone contacts  
   d) A weather forecast server

   answer: a — The cloud computing platform comprising physical hardware nodes, virtualization layer, and software management that hosts virtualized O-RAN functions (O-CU, O-DU, Near-RT RIC)  
   explanation: The O-Cloud (O-RAN Cloud) is the telco-grade cloud infrastructure platform (consisting of COTS compute nodes, accelerators like FPGA/ASIC/GPU, and virtualization/container software) that hosts O-RAN virtual network functions.

160. **What is the primary difference between the Open Fronthaul C-Plane, U-Plane, S-Plane, and M-Plane in O-RAN WG4 specifications?** *(hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)*  
   a) C-Plane carries scheduling commands/beamforming weights; U-Plane carries user IQ data; S-Plane carries timing/synchronization (IEEE 1588); M-Plane carries management/configuration (NETCONF)  
   b) They represent four different color-coded optical fiber cables  
   c) They are four different frequencies of FM radio  
   d) They represent four separate telephone numbers for technicians

   answer: a — C-Plane carries scheduling commands/beamforming weights; U-Plane carries user IQ data; S-Plane carries timing/synchronization (IEEE 1588); M-Plane carries management/configuration (NETCONF)  
   explanation: O-RAN WG4 defines four planes across the Open Fronthaul: Control (C-Plane) for scheduling/beamforming directives; User (U-Plane) for IQ user data transfer; Synchronization (S-Plane) for precise phase/frequency alignment using IEEE 1588v2/SyncE; and Management (M-Plane) for FCAPS configuration using NETCONF/YANG.

## Topic 09: 5G Network Slicing

161. **What is the fundamental concept of 5G Network Slicing as defined by 3GPP?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) Dividing physical optical cables into smaller copper wires  
   b) Creating multiple independent, isolated, end-to-end logical networks on top of a shared physical infrastructure, each customized for specific business and QoS requirements  
   c) Restricting data usage to daylight hours only  
   d) Giving every subscriber a separate cell tower

   answer: b — Creating multiple independent, isolated, end-to-end logical networks on top of a shared physical infrastructure, each customized for specific business and QoS requirements  
   explanation: 5G Network Slicing allows telecom operators to create dedicated, logically isolated virtual networks (slices) over a shared physical infrastructure. Each slice provides specific SLA guarantees (latency, reliability, throughput) for diverse service types.

162. **What does the acronym S-NSSAI stand for in 3GPP 5G specifications?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) System Network Slice Selection Access Identifier  
   b) Single Network Slice Selection Assistance Information  
   c) Secure Network Slice Service Application Integration  
   d) Service Node Slice Selection Availability Indicator

   answer: b — Single Network Slice Selection Assistance Information  
   explanation: 3GPP defines S-NSSAI as Single Network Slice Selection Assistance Information. An S-NSSAI uniquely identifies an individual network slice.

163. **What two primary fields compose an S-NSSAI structure?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) Slice/Service Type (SST, 8-bit) and Slice Differentiator (SD, 24-bit)  
   b) PLMN ID and Cell ID  
   c) IMSI and IMEI  
   d) IP address and Subnet mask

   answer: a — Slice/Service Type (SST, 8-bit) and Slice Differentiator (SD, 24-bit)  
   explanation: An S-NSSAI is composed of a mandatory 8-bit Slice/Service Type (SST) which describes the expected network behavior in terms of features and services, and an optional 24-bit Slice Differentiator (SD) that distinguishes among multiple slices of the same SST.

164. **What is the 3GPP standardized SST (Slice/Service Type) value designated for Ultra-Reliable Low-Latency Communications (URLLC)?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) SST = 1  
   b) SST = 2  
   c) SST = 3  
   d) SST = 4

   answer: b — SST = 2  
   explanation: 3GPP standardizes four global SST values: SST = 1 for eMBB (Enhanced Mobile Broadband); SST = 2 for URLLC (Ultra-Reliable Low-Latency Communications); SST = 3 for MIoT/mMTC (Massive IoT); and SST = 4 for V2X (Vehicle-to-Everything).

165. **What is the standardized SST value designated for Massive IoT (mMTC / MIoT)?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) SST = 1  
   b) SST = 2  
   c) SST = 3  
   d) SST = 4

   answer: c — SST = 3  
   explanation: SST value 3 is standardized for Massive IoT (mMTC/MIoT), optimized for high connection density, small intermittent packet payloads, and extended battery lifetimes.

166. **What is the maximum number of S-NSSAIs that can be simultaneously signaled in an Allowed NSSAI to a UE over the air interface?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) 4  
   b) 8  
   c) 16  
   d) 32

   answer: b — 8  
   explanation: 3GPP specifications define that a UE can be simultaneously served by and have active access to a maximum of 8 S-NSSAIs in its Allowed NSSAI at any given time.

167. **In 5G Core, which control-plane Network Function is specifically responsible for selecting the appropriate network slice instances and determining the Allowed NSSAI for a UE?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) NSSF (Network Slice Selection Function)  
   b) UPF (User Plane Function)  
   c) SMF (Session Management Function)  
   d) CHF (Charging Function)

   answer: a — NSSF (Network Slice Selection Function)  
   explanation: The NSSF (Network Slice Selection Function) evaluates slice selection policies, determines the Allowed NSSAI and Configured NSSAI for the UE's current registration area, and selects the target AMF or network slice instance.

168. **Which 3GPP reference point/interface connects the AMF to the NSSF?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) N1  
   b) N11  
   c) N22 (Nnssf service-based interface)  
   d) N4

   answer: c — N22 (Nnssf service-based interface)  
   explanation: The reference point between the Access and Mobility Management Function (AMF) and the NSSF is designated as N22 (using the service-based interface Nnssf_NSSelection).

169. **What is the "Configured NSSAI" in 5G network slicing?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) The set of S-NSSAIs provisioned in the UE by the home network (via USIM or OTA signaling) applicable to one or more PLMNs  
   b) The slices the user selects in their mobile browser settings  
   c) The slice used exclusively for software downloads  
   d) A list of defective cell towers

   answer: a — The set of S-NSSAIs provisioned in the UE by the home network (via USIM or OTA signaling) applicable to one or more PLMNs  
   explanation: The Configured NSSAI is provisioned by the operator into the UE (in the USIM or via NAS registration accept message) indicating which slices the UE is authorized to request in that serving PLMN.

170. **During the 5G Registration procedure, what is the "Requested NSSAI"?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) The list of S-NSSAIs that the UE explicitly requests from the network in its NAS Registration Request message  
   b) The list of rejected slices sent by the core network  
   c) The billing invoice for network usage  
   d) A list of all available Wi-Fi access points

   answer: a — The list of S-NSSAIs that the UE explicitly requests from the network in its NAS Registration Request message  
   explanation: The Requested NSSAI contains the S-NSSAIs that the UE submits to the network in its Registration Request message, chosen from its Configured NSSAI based on active application requirements.

171. **What does the "Allowed NSSAI" represent?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) The set of S-NSSAIs approved and authorized by the serving AMF/NSSF that the UE is allowed to use in its current Registration Area  
   b) The list of public websites the user is permitted to visit  
   c) The slices available only when connected to a home router  
   d) Slices reserved exclusively for national defense

   answer: a — The set of S-NSSAIs approved and authorized by the serving AMF/NSSF that the UE is allowed to use in its current Registration Area  
   explanation: The Allowed NSSAI is the list of slices provided by the serving AMF to the UE upon successful registration, indicating the specific S-NSSAIs that the UE is authorized to establish PDU sessions with in that tracking area.

172. **If a UE requests an S-NSSAI that the currently connected AMF cannot support, what procedure does the NSSF coordinate?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) Permanent disconnection of the SIM card  
   b) AMF Reallocation procedure, redirecting the UE to an AMF that supports the requested slice  
   c) Downgrading the user to 2G GSM permanently  
   d) Disabling the gNodeB radio transmitter

   answer: b — AMF Reallocation procedure, redirecting the UE to an AMF that supports the requested slice  
   explanation: If the initial AMF receiving the registration request cannot serve the requested slice, the NSSF provides a candidate AMF Set or target AMF address. The initial AMF then executes an AMF Reallocation via the gNodeB to route the UE's NAS signaling to the appropriate AMF.

173. **What is "Slice Isolation" in 5G network slicing?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) Enforcing architectural, performance, and security boundaries so that congestion, faults, or security breaches in one slice do not impact the operation or SLA of another slice  
   b) Turning off the cell tower when not in use  
   c) Physical air-gapping of mobile handsets  
   d) Placing servers in sound-proof rooms

   answer: a — Enforcing architectural, performance, and security boundaries so that congestion, faults, or security breaches in one slice do not impact the operation or SLA of another slice  
   explanation: Slice isolation ensures performance, fault, and security independence between slices. Even if an eMBB slice experiences extreme traffic surges or DDoS attacks, an adjacent URLLC (e.g., smart grid control or automated vehicles) slice continues uninterrupted with guaranteed latency and bandwidth.

174. **Which transport network technology is standardly deployed to deliver hard, deterministic, time-sensitive isolation for 5G network slices at the physical/link layer?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) FlexE (Flexible Ethernet - OIF standard) and Hard Slicing via OTN / TDM sub-channels  
   b) Dial-up modem multiplexing  
   c) Unshielded Twisted Pair Cat3 cables  
   d) Unmanaged Ethernet hubs

   answer: a — FlexE (Flexible Ethernet - OIF standard) and Hard Slicing via OTN / TDM sub-channels  
   explanation: Flexible Ethernet (FlexE) decouples the MAC rate from the physical PHY rate, providing hard physical-layer time-division multiplexed slicing over standard Ethernet interfaces. This delivers deterministic latency, zero packet jitter, and strict circuit-like isolation for URLLC slices.

175. **How is a 5G PDU Session tied to a specific network slice?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) Every PDU Session is established associated with exactly one specific S-NSSAI and one Data Network Name (DNN)  
   b) PDU Sessions are independent of slices  
   c) One PDU Session contains all 8 S-NSSAIs simultaneously  
   d) Slices only apply to SMS messages

   answer: a — Every PDU Session is established associated with exactly one specific S-NSSAI and one Data Network Name (DNN)  
   explanation: When establishing a PDU session, the UE includes an S-NSSAI and a DNN. A PDU session belongs to exactly one network slice, ensuring that all user data flows belonging to that session traverse the specific dedicated UPF and QoS pathways allocated to that slice.

176. **Which network function acts as the central policy repository that provides user-subscription-based slice restrictions and authorization to the AMF/NSSF?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) Unified Data Management (UDM)  
   b) User Plane Function (UPF)  
   c) SMF  
   d) EIR

   answer: a — Unified Data Management (UDM)  
   explanation: The UDM stores the subscriber's permanent subscription profile, including the Subscribed S-NSSAIs and default S-NSSAI. During registration, the AMF queries the UDM (via Nudm_SDM) to verify which slices the user is subscribed to.

177. **In 5G RAN slicing, what is the difference between "Hard Slicing" and "Soft Slicing"?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) Hard slicing statically reserves dedicated physical resource blocks (PRBs) exclusively for a slice; soft slicing dynamically shares PRBs using weighted priority scheduling  
   b) Hard slicing is for concrete buildings; soft slicing is for open fields  
   c) Hard slicing uses high-voltage power lines  
   d) Soft slicing only operates on Saturday and Sunday

   answer: a — Hard slicing statically reserves dedicated physical resource blocks (PRBs) exclusively for a slice; soft slicing dynamically shares PRBs using weighted priority scheduling  
   explanation: Hard slicing in the RAN dedicates fixed, non-sharable Radio Resource Blocks (PRBs) to a slice, ensuring guaranteed bandwidth at the cost of lower multiplexing efficiency. Soft slicing dynamically allocates PRBs based on real-time traffic and QoS weights, maximizing spectral efficiency.

178. **What 3GPP specification framework standardizes Network Slice Management and Orchestration (NSMS / NSSMF)?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) 3GPP TS 28.530 / TS 28.531 (Management and orchestration; Concepts and lifecycle management)  
   b) ITU-T G.703  
   c) IEEE 802.11b  
   d) RFC 791

   answer: a — 3GPP TS 28.530 / TS 28.531 (Management and orchestration; Concepts and lifecycle management)  
   explanation: 3GPP TS 28.530 and TS 28.531 define the lifecycle management, orchestration, and provisioning of 5G network slices, including the CSMF (Communication Service Management Function), NSMF (Network Slice Management Function), and NSSMF (Network Slice Subnet Management Function).

179. **What is the role of the Network Slice Subnet Management Function (NSSMF)?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) Managing the lifecycle, configuration, and performance of slice subnets within a specific network domain (e.g., RAN NSSMF, Core NSSMF, Transport NSSMF)  
   b) Printing monthly customer bills  
   c) Regulating battery backup voltage  
   d) Designing smartphone antennas

   answer: a — Managing the lifecycle, configuration, and performance of slice subnets within a specific network domain (e.g., RAN NSSMF, Core NSSMF, Transport NSSMF)  
   explanation: The NSSMF is responsible for domain-specific slice management. An end-to-end slice is decomposed by the NSMF into three subnets: RAN Subnet (managed by RAN NSSMF), Transport Subnet (TN NSSMF), and Core Subnet (Core NSSMF).

180. **Which component in the UE operating system maps application traffic (e.g., enterprise VPN vs YouTube) to the appropriate S-NSSAI and PDU Session?** *(hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)*  
   a) URSP (UE Route Selection Policy) rules provisioned by the PCF  
   b) The mobile screen brightness controller  
   c) The SIM card pin lock  
   d) The Bluetooth driver

   answer: a — URSP (UE Route Selection Policy) rules provisioned by the PCF  
   explanation: URSP (UE Route Selection Policy) rules are sent by the Policy Control Function (PCF) to the UE. The UE OS uses URSP traffic descriptors (Application ID, IP 5-tuple, domain) to route application traffic to the corresponding S-NSSAI, DNN, and PDU session.


## Topic 10: Packet Switching and Call Control

181. **What is the fundamental difference between Datagram Packet Switching and Virtual Circuit Packet Switching?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) In datagram switching, every packet is treated independently and routed individually based on destination IP; in virtual circuit switching, a logical connection path is pre-established before data transmission, and all packets follow that path using connection identifiers  
   b) Datagram switching uses telephone copper cables while virtual circuit uses radio  
   c) Virtual circuit switching does not support digital data  
   d) Datagram switching requires dedicated reserved bandwidth for the entire call

   answer: a — In datagram switching, every packet is treated independently and routed individually based on destination IP; in virtual circuit switching, a logical connection path is pre-established before data transmission, and all packets follow that path using connection identifiers  
   explanation: Datagram networks (e.g., the Internet Protocol) are connectionless; intermediate routers inspect destination addresses on every packet independently. Virtual circuit networks (e.g., X.25, Frame Relay, ATM, MPLS) establish a logical path beforehand, and packets carry short virtual circuit identifiers (VCI/labels).

182. **In packet networks, total nodal packet delay consists of which four fundamental components?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) Processing delay, Queuing delay, Transmission delay, and Propagation delay  
   b) Dialing delay, Ringing delay, Speaking delay, and Hanging up delay  
   c) Uplink delay, Downlink delay, Satellite delay, and Copper delay  
   d) Modulation delay, Coding delay, Interleaving delay, and Encryption delay

   answer: a — Processing delay, Queuing delay, Transmission delay, and Propagation delay  
   explanation: Total nodal delay $d_{nodal} = d_{proc} + d_{queue} + d_{trans} + d_{prop}$. Processing delay is header examination; queuing delay is wait time in buffer; transmission delay is $L/R$ (packet length divided by link transmission rate); and propagation delay is $d/s$ (physical distance divided by propagation speed).

183. **If a packet has a length of 1,250 bytes (10,000 bits) and is transmitted over a 100 Mbps Ethernet link, what is the Transmission Delay ($d_{trans}$)?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) 0.1 milliseconds ($100\ \mu\text{s}$)  
   b) 1.0 millisecond  
   c) 10 milliseconds  
   d) 0.01 milliseconds ($10\ \mu\text{s}$)

   answer: a — 0.1 milliseconds ($100\ \mu\text{s}$)  
   explanation: Transmission delay $d_{trans} = L / R = \frac{10,000\text{ bits}}{100 \times 10^6\text{ bps}} = 10^{-4}\text{ seconds} = 0.1\text{ ms} = 100\ \mu\text{s}$.

184. **Session Initiation Protocol (SIP) is standardized under which IETF Request for Comments (RFC)?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) RFC 791  
   b) RFC 2460  
   c) RFC 3261  
   d) RFC 2131

   answer: c — RFC 3261  
   explanation: SIP (Session Initiation Protocol) is standardized under IETF RFC 3261 as an application-layer text-based control protocol for creating, modifying, and terminating multimedia sessions (VoIP, video, conferencing).

185. **In SIP protocol operations, which request method is sent by a User Agent Client to initiate a multimedia call session?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) INVITE  
   b) REGISTER  
   c) SUBSCRIBE  
   d) NOTIFY

   answer: a — INVITE  
   explanation: The SIP INVITE method is used to initiate a multimedia call session with another user agent. It carries session description details (in SDP) proposing media codecs, IP addresses, and ports.

186. **Which SIP request method is sent to terminate an established, active call session?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) CANCEL  
   b) BYE  
   c) DROP  
   d) DISCONNECT

   answer: b — BYE  
   explanation: The SIP BYE method is sent by either party to release and terminate an already established, answered session. (CANCEL is used to abort a pending call before it has been answered).

187. **In SIP status response codes, what does a "180 Ringing" message indicate?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) A provisional (informational) response indicating the destination user agent is actively alerting/ringing the callee  
   b) A successful final response confirming call connection  
   c) A client authentication error  
   d) A server failure

   answer: a — A provisional (informational) response indicating the destination user agent is actively alerting/ringing the callee  
   explanation: SIP response codes follow HTTP conventions: 1xx codes are provisional/informational. "180 Ringing" indicates the destination terminal has received the INVITE and is actively alerting the recipient.

188. **Which SIP status response code represents successful session establishment ("200 OK")?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) 200 OK  
   b) 202 Accepted  
   c) 404 Not Found  
   d) 486 Busy Here

   answer: a — 200 OK  
   explanation: "200 OK" is the standard success code indicating that the destination party has answered the call or successfully processed the request.

189. **In a standard SIP call flow, after the calling party receives a "200 OK" response to an INVITE, which SIP method MUST the caller transmit to confirm the three-way handshake?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) ACK  
   b) PRACK  
   c) CONFIRM  
   d) UPDATE

   answer: a — ACK  
   explanation: SIP uses a three-way handshake for session establishment: INVITE $\to$ 200 OK $\to$ ACK. The ACK method confirms that the client received the final 200 OK response, after which real-time media flows directly via RTP.

190. **What is the fundamental role of Session Description Protocol (SDP - RFC 4566) carried inside SIP message bodies?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) Describing multimedia session capabilities, including supported audio/video codecs, sampling rates, IP addresses, and UDP port numbers for media exchange  
   b) Authenticating credit card payments for phone calls  
   c) Routing IP packets across core routers  
   d) Decrypting GSM A5/1 algorithms

   answer: a — Describing multimedia session capabilities, including supported audio/video codecs, sampling rates, IP addresses, and UDP port numbers for media exchange  
   explanation: SDP (RFC 4566) is a format for describing multimedia session parameters. It negotiates media details between endpoints, specifying media type (audio/video), transport protocol (RTP/AVP), IP unicast addresses, port numbers, and codecs (e.g., AMR-WB, G.711, H.264).

191. **Which transport protocol is universally used to carry actual real-time digitized voice and video payload packets in VoIP, VoLTE, and IMS networks?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) Real-time Transport Protocol (RTP) running over UDP  
   b) Transmission Control Protocol (TCP)  
   c) File Transfer Protocol (FTP)  
   d) Simple Network Management Protocol (SNMP)

   answer: a — Real-time Transport Protocol (RTP) running over UDP  
   explanation: RTP (RFC 3550) runs over UDP to transport real-time audio and video payloads. It includes payload type identification, packet sequence numbering, and timestamps needed for jitter buffering and synchronized playback.

192. **What is the primary function of RTCP (Real-time Transport Control Protocol)?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) Monitoring QoS and transmission statistics (packet loss, round-trip delay, and interarrival jitter) of the ongoing RTP media stream  
   b) Establishing call routing tables  
   c) Re-transmitting lost voice packets using TCP  
   d) Setting up firewall passwords

   answer: a — Monitoring QoS and transmission statistics (packet loss, round-trip delay, and interarrival jitter) of the ongoing RTP media stream  
   explanation: RTCP works alongside RTP, periodically transmitting control packets to participants to report reception quality metrics (fraction lost, cumulative packets lost, jitter, round-trip time), allowing endpoints to adapt transmission rates.

193. **Why is UDP preferred over TCP for transmitting real-time voice and video payloads?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) Real-time voice cannot tolerate retransmission latency; lost voice packets are better concealed than delayed by TCP acknowledgments and head-of-line blocking  
   b) UDP provides higher encryption than TCP  
   c) TCP cannot run over optical fiber cables  
   d) UDP is a hardware protocol while TCP is software

   answer: a — Real-time voice cannot tolerate retransmission latency; lost voice packets are better concealed than delayed by TCP acknowledgments and head-of-line blocking  
   explanation: Interactive conversational voice requires end-to-end one-way latency under 150 ms (ITU-T G.114). TCP's automatic retransmissions introduce delays that make late packets useless for playback, while head-of-line blocking stalls subsequent speech. UDP transmits immediately without retransmission overhead.

194. **What protocol replaced RADIUS as the primary AAA (Authentication, Authorization, and Accounting) and policy/charging protocol in 4G LTE EPC and IMS?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) Diameter Protocol (RFC 6733)  
   b) TACACS+  
   c) Kerberos  
   d) SNMPv3

   answer: a — Diameter Protocol (RFC 6733)  
   explanation: The Diameter protocol (RFC 6733) was designed as the successor to RADIUS. Running over SCTP/TCP, Diameter provides reliable transport, server-initiated messages, stateful sessions, failover capabilities, and rich Attribute-Value Pairs (AVPs) required for 4G/IMS interfaces (S6a, Gx, Rx, Cx).

195. **Which underlying transport protocol is mandated for running the Diameter protocol in telecom core networks?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) SCTP (or TCP)  
   b) UDP  
   c) ICMP  
   d) IGMP

   answer: a — SCTP (or TCP)  
   explanation: RFC 6733 specifies that Diameter must run over reliable transport protocols, mandating SCTP (Stream Control Transmission Protocol) or TCP, eliminating the UDP packet-drop vulnerability present in legacy RADIUS.

196. **What is a Diameter Agent known as a "Diameter Routing Agent" (DRA)?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) A centralized proxy/router in 4G/IMS core networks that load-balances, routes, and aggregates Diameter signaling messages across MMEs, HSSs, PCRFs, and OCSs  
   b) A software program that downloads movies  
   c) A physical antenna coupler on a tower  
   d) A hand-held telephone set

   answer: a — A centralized proxy/router in 4G/IMS core networks that load-balances, routes, and aggregates Diameter signaling messages across MMEs, HSSs, PCRFs, and OCSs  
   explanation: A Diameter Routing Agent (DRA) acts as a centralized signaling proxy in the LTE/IMS core, routing Diameter requests based on Realm, Destination-Host, and subscriber identities (IMSI/MSISDN), eliminating complex full-mesh signaling links.

197. **In VoIP call control, what is the function of a Session Border Controller (SBC)?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) Securing the telecom VoIP/IMS network perimeter, performing NAT traversal, topology hiding, protocol interworking, and protecting against DoS attacks  
   b) Manufacturing copper telephone patch cables  
   c) Regulating voltage in the diesel generator  
   d) Providing Wi-Fi passwords to office visitors

   answer: a — Securing the telecom VoIP/IMS network perimeter, performing NAT traversal, topology hiding, protocol interworking, and protecting against DoS attacks  
   explanation: An SBC sits at the border between different IP networks (e.g., between access network and core, or between peering operators). It provides perimeter security, firewall/NAT traversal, media transcoding, SIP header normalization, and topology hiding.

198. **What is the fundamental role of Media Gateway Control Protocol (MGCP / Megaco / ITU-T H.248)?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) Controlling physical Media Gateways (MGWs) from a centralized Media Gateway Controller (MGC / Softswitch) to convert between TDM voice circuits and RTP IP streams  
   b) Connecting personal computers to laser printers  
   c) Compressing email messages  
   d) Setting up Bluetooth headsets

   answer: a — Controlling physical Media Gateways (MGWs) from a centralized Media Gateway Controller (MGC / Softswitch) to convert between TDM voice circuits and RTP IP streams  
   explanation: ITU-T H.248 / Megaco is a master-slave call control protocol used by a centralized Media Gateway Controller (Softswitch/MGCF) to instruct distributed Media Gateways (MGWs) to establish, modify, and release media streams between TDM circuits and IP RTP packets.

199. **What does the SIP response code "486 Busy Here" signify?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) The callee's end system was contacted successfully but the user is currently engaged in another call and unwilling to accept additional calls  
   b) The requested phone number does not exist  
   c) The server has run out of memory  
   d) The user needs to recharge their balance

   answer: a — The callee's end system was contacted successfully but the user is currently engaged in another call and unwilling to accept additional calls  
   explanation: "486 Busy Here" is a 4xx client-error response indicating that the called party's device is currently busy with another call and cannot accept the incoming session.

200. **In packet-switched call flows, what mechanism is implemented to maintain ongoing VoIP audio across symmetric NAT routers that close idle UDP pinholes?** *(hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)*  
   a) Periodic SIP keep-alive messages (CRLF or OPTIONS) and STUN/TURN/ICE protocols  
   b) Turning off the router firewall permanently  
   c) Converting the voice to an MP3 file  
   d) Re-dialing the phone number every 10 seconds

   answer: a — Periodic SIP keep-alive messages (CRLF or OPTIONS) and STUN/TURN/ICE protocols  
   explanation: NAT devices close idle UDP pinholes after 30-60 seconds. SIP endpoints employ periodic keep-alive pings (SIP OPTIONS, empty CRLF packets) along with STUN (Session Traversal Utilities for NAT), TURN, and ICE to discover public bindings and keep firewall pinholes open.


## Topic 11: Evolution from Circuit Switching to Packet Core (EPC & 5GC)

201. **In legacy 2G/3G mobile networks, how were voice calls and mobile data handled architecturally?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) Dual-domain architecture: Circuit-Switched (CS) domain via MSC/VLR for voice calls, and Packet-Switched (PS) domain via SGSN/GGSN for data  
   b) Both voice and data were handled exclusively by the Internet  
   c) Voice was sent via satellite and data via copper cables  
   d) Voice was digitized as email messages

   answer: a — Dual-domain architecture: Circuit-Switched (CS) domain via MSC/VLR for voice calls, and Packet-Switched (PS) domain via SGSN/GGSN for data  
   explanation: 2G GSM and 3G UMTS maintained two separate core networks: the Circuit-Switched (CS) domain (MSC/VLR, GMSC) dedicated to real-time voice, and the Packet-Switched (PS) domain (SGSN, GGSN) dedicated to packet data.

202. **What revolutionary architectural change did 4G LTE Evolved Packet Core (EPC) introduce regarding circuit switching?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) LTE completely eliminated the circuit-switched core domain, implementing a pure, flat, all-IP packet-switched architecture  
   b) LTE introduced analog telephone lines to every cell tower  
   c) LTE restored rotary telephone dials  
   d) LTE eliminated packet data to focus purely on circuit voice

   answer: a — LTE completely eliminated the circuit-switched core domain, implementing a pure, flat, all-IP packet-switched architecture  
   explanation: LTE EPC introduced an "All-IP" flat architecture. Circuit-switched hardware (MSCs) was completely removed from the 4G core. All services—including voice (via VoLTE/IMS), messaging, and web browsing—are transported as IP packets over a unified packet core.

203. **In 4G LTE networks without an IMS core for VoLTE, how does an LTE handset make a traditional voice call?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) Circuit-Switched Fallback (CSFB) to 2G GSM or 3G UMTS  
   b) Voice cannot be transmitted under any circumstances  
   c) The call is sent as a text email  
   d) The phone switches to FM radio transmission

   answer: a — Circuit-Switched Fallback (CSFB) to 2G GSM or 3G UMTS  
   explanation: Circuit-Switched Fallback (CSFB, 3GPP TS 23.272) is an interim mechanism allowing an LTE UE to temporarily revert back to a legacy 2G or 3G circuit-switched network to place or receive a voice call via the SGs interface between MME and legacy MSC.

204. **What is the fundamental design paradigm of the 5G Core (5GC) control plane?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) Service-Based Architecture (SBA) utilizing stateless microservices communicating via RESTful APIs (HTTP/2 with JSON)  
   b) Proprietary binary signaling over coaxial cables  
   c) Circuit-switched SS7 over E1 trunks  
   d) Analog tone signaling

   answer: a — Service-Based Architecture (SBA) utilizing stateless microservices communicating via RESTful APIs (HTTP/2 with JSON)  
   explanation: 5G Core control plane is built on Service-Based Architecture (SBA). Instead of point-to-point reference interfaces with custom binary protocols, Network Functions (NFs) act as service producers and consumers interacting via RESTful APIs over HTTP/2 using JSON serialization.

205. **In the 5G Service-Based Architecture (SBA), which transport protocol and application layer protocol are standardized for control plane NF service communication?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) TCP as transport, HTTP/2 as application layer protocol with JSON payloads  
   b) UDP with raw ASCII text  
   c) SCTP with SS7 MTP3  
   d) NetBEUI

   answer: a — TCP as transport, HTTP/2 as application layer protocol with JSON payloads  
   explanation: 3GPP TS 29.500 standardizes the 5GC Service-Based Architecture on HTTP/2 running over TCP (with TLS for encryption). Payloads are serialized in JSON format, adopting modern web scale software paradigms.

206. **Which 5G Core Network Function combines the mobility and access control functions previously performed by the 4G MME?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) AMF (Access and Mobility Management Function)  
   b) SMF (Session Management Function)  
   c) UPF (User Plane Function)  
   d) AUSF (Authentication Server Function)

   answer: a — AMF (Access and Mobility Management Function)  
   explanation: The AMF terminates the NAS signaling (N1) and RAN control signaling (N2), handling registration, connection management, reachability, mobility, and access authentication coordination, replacing the mobility management half of the 4G MME.

207. **Which 5G Core Network Function handles session establishment, IP address allocation, and session management, separating these duties from mobility management?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) Session Management Function (SMF)  
   b) AMF  
   c) PCF  
   d) NRF

   answer: a — Session Management Function (SMF)  
   explanation: The SMF is responsible for session management (PDU session establishment, modification, and release), IP address allocation to UEs, and configuring forwarding rules into the UPF over the N4 interface, decoupling session management from mobility (AMF).

208. **In 5G Core, which single entity handles all user plane packet routing, forwarding, QoS enforcement, and external network interconnect, replacing both the 4G SGW-U and PGW-U?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) User Plane Function (UPF)  
   b) AMF  
   c) AUSF  
   d) UDM

   answer: a — User Plane Function (UPF)  
   explanation: The UPF (User Plane Function) is the unified data-plane entity in the 5GC. It handles packet routing and forwarding, acts as mobility anchor, enforces QoS, applies packet inspection/filtering, and connects to external Data Networks (DN via N6).

209. **Which 5GC Network Function acts as the central service discovery registry where all Network Functions register their IP addresses, profiles, and supported services?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) Network Repository Function (NRF)  
   b) User Plane Function (UPF)  
   c) Network Exposure Function (NEF)  
   d) Short Message Service Function (SMSF)

   answer: a — Network Repository Function (NRF)  
   explanation: The NRF (Network Repository Function) maintains an active registry of all deployed 5G NFs and their capabilities. When a NF (e.g., AMF) needs to find another NF (e.g., SMF or UDM), it queries the NRF via the Nnrf interface, enabling dynamic service discovery.

210. **Which 5G Core Network Function is responsible for securely exposing 5G core capabilities and events to third-party and external enterprise applications?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) Network Exposure Function (NEF)  
   b) Unified Data Repository (UDR)  
   c) Charging Function (CHF)  
   d) Binding Support Function (BSF)

   answer: a — Network Exposure Function (NEF)  
   explanation: The NEF (Network Exposure Function) acts as a secure API gateway between the 5G Core and external third-party application functions (AFs), translating internal parameters and securely exposing network events (e.g., device location, QoS on demand).

211. **In 5G Core, which function replaces the 4G PCRF for policy decisions and QoS rule creation?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) Policy Control Function (PCF)  
   b) AMF  
   c) UDM  
   d) NSSF

   answer: a — Policy Control Function (PCF)  
   explanation: The PCF (Policy Control Function) governs network behavior by providing policy rules to control plane functions (AMF and SMF), determining QoS limits, network slicing policies, and charging policies.

212. **Which protocol is utilized over the N4 interface between the SMF (Control Plane) and the UPF (User Plane) in 5GC?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) Packet Forwarding Control Protocol (PFCP - 3GPP TS 29.244)  
   b) BGP  
   c) SIP  
   d) SNMP

   answer: a — Packet Forwarding Control Protocol (PFCP - 3GPP TS 29.244)  
   explanation: The N4 interface uses PFCP (Packet Forwarding Control Protocol, 3GPP TS 29.244) over UDP. The SMF uses PFCP to program Packet Detection Rules (PDRs), Forwarding Action Rules (FARs), and QoS Enforcement Rules (QERs) into the UPF.

213. **What is the fundamental difference between 5G Non-Standalone (NSA) and 5G Standalone (SA) deployments?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) 5G NSA (Option 3x) anchors control signaling to an existing 4G eNodeB and 4G EPC core; 5G SA (Option 2) connects 5G gNodeBs directly to a cloud-native 5G Core (5GC) without requiring any 4G infrastructure  
   b) NSA operates without antennas; SA operates with antennas  
   c) NSA is only for laptops; SA is only for mobile phones  
   d) NSA operates on analog radio; SA operates on digital radio

   answer: a — 5G NSA (Option 3x) anchors control signaling to an existing 4G eNodeB and 4G EPC core; 5G SA (Option 2) connects 5G gNodeBs directly to a cloud-native 5G Core (5GC) without requiring any 4G infrastructure  
   explanation: In 5G NSA (Option 3x), the 5G NR radio operates in Dual Connectivity alongside an LTE anchor eNodeB connected to the legacy 4G EPC core. In 5G SA (Option 2), the gNodeB connects directly to a new cloud-native 5G Core (5GC), enabling full slicing, ultra-low latency, and SBA.

214. **In 5G NSA architecture, which specific 3GPP deployment option is most widely deployed by global operators for initial commercial 5G rollout?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) Option 3x (EN-DC: E-UTRA-NR Dual Connectivity with EPC)  
   b) Option 1  
   c) Option 5  
   d) Option 7

   answer: a — Option 3x (EN-DC: E-UTRA-NR Dual Connectivity with EPC)  
   explanation: Option 3x is the dominant commercial NSA architecture. The eNodeB acts as the master node handling control plane signaling with the 4G EPC (MME), while user plane data is split directly at the 5G en-gNodeB and forwarded to the 4G S-GW.

215. **What is the "Subscription Permanent Identifier" (SUPI) in 5G, and what legacy parameter does it correspond to?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) The globally unique permanent identity of a subscriber, corresponding directly to the IMSI in 2G/3G/4G  
   b) The IMEI of the handset  
   c) The temporary IP address  
   d) The Wi-Fi MAC address

   answer: a — The globally unique permanent identity of a subscriber, corresponding directly to the IMSI in 2G/3G/4G  
   explanation: The SUPI (Subscription Permanent Identifier) is the 5G equivalent of the IMSI, uniquely identifying the subscriber. To preserve privacy, the SUPI is never transmitted in cleartext over the 5G radio interface.

216. **How does 5G eliminate IMSI-catchers (false base station eavesdropping) over the radio interface?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) The UE encrypts the SUPI using the operator's public key (via ECIES scheme) inside the USIM, generating a Subscription Concealed Identifier (SUCI) before over-the-air transmission  
   b) The UE turns off its transmitter  
   c) The UE changes its phone number every 2 minutes  
   d) 5G does not use any encryption

   answer: a — The UE encrypts the SUPI using the operator's public key (via ECIES scheme) inside the USIM, generating a Subscription Concealed Identifier (SUCI) before over-the-air transmission  
   explanation: In 5G, the cleartext SUPI is never broadcast over the air. Instead, the USIM encrypts the SUPI using the home operator's public key using Elliptic Curve Integrated Encryption Scheme (ECIES) to generate a SUCI (Subscription Concealed Identifier), completely thwarting IMSI-catcher attacks.

217. **In 5G Core, which function decrypts the SUCI to recover the true subscriber SUPI?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) Subscription Identifier De-concealing Function (SIDF) located within the UDM/UDR  
   b) The gNodeB base station  
   c) The local AMF  
   d) The UPF

   answer: a — Subscription Identifier De-concealing Function (SIDF) located within the UDM/UDR  
   explanation: The SIDF (Subscription Identifier De-concealing Function) resides inside the home network's UDM/UDR. Using the operator's private key, the SIDF decrypts the SUCI received from the AUSF/AMF to recover the subscriber's permanent SUPI.

218. **In 5G Core, which function performs subscriber authentication and key generation in conjunction with the UDM?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) Authentication Server Function (AUSF)  
   b) Session Management Function (SMF)  
   c) User Plane Function (UPF)  
   d) Short Message Service Function (SMSF)

   answer: a — Authentication Server Function (AUSF)  
   explanation: The AUSF (Authentication Server Function) acts as the authentication server in 5GC, performing 5G-AKA or EAP-AKA' authentication procedures by obtaining authentication vectors from the UDM and validating authentication responses.

219. **What is the fundamental difference between State-full and Stateless design in 5G Core Network Functions?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) Stateless NFs separate compute processing logic from data storage, saving all subscriber session state in an external Unified Data Repository (UDR) or Unstructured Data Storage Function (UDSF)  
   b) State-full NFs are faster  
   c) Stateless NFs do not use power  
   d) There is no difference

   answer: a — Stateless NFs separate compute processing logic from data storage, saving all subscriber session state in an external Unified Data Repository (UDR) or Unstructured Data Storage Function (UDSF)  
   explanation: In a stateless 5GC design, NFs (like AMF and SMF) do not store subscriber session data locally in memory. Instead, state is persisted in an external shared database (UDSF/UDR). If an NF instance crashes, any other NF instance can instantly retrieve the state and continue service without interruption.

220. **What is the function of the Unstructured Data Storage Function (UDSF) in 5GC?** *(hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)*  
   a) Storing dynamic, unstructured session and context data for stateless Network Functions  
   b) Storing audio music files for ringtones  
   c) Storing video surveillance footage  
   d) Backing up the operating system of routers

   answer: a — Storing dynamic, unstructured session and context data for stateless Network Functions  
   explanation: The UDSF (Unstructured Data Storage Function) is standardized in 3GPP TS 23.501 to store transient, dynamic unstructured operational state and session data for any 5G NF, enabling full NF statelessness and instant scaling.


## Topic 12: Call Flow, Session Management, and Mobility Control

221. **In 4G LTE, what is the initial signaling procedure executed by a UE upon powering on to register with the network and obtain an IP address?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) Initial Attach Procedure  
   b) Tracking Area Update only  
   c) Service Request without attach  
   d) Paging Response

   answer: a — Initial Attach Procedure  
   explanation: The LTE Initial Attach procedure (3GPP TS 23.401) registers the UE with the EPC (MME, HSS), executes mutual authentication, establishes default EPS bearer context, and assigns an IP address to provide "always-on" IP connectivity.

222. **In 5G Standalone (SA), what is the initial procedure corresponding to the LTE Attach procedure?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) Registration Procedure (Registration Type: Initial Registration)  
   b) PDU Session Release  
   c) De-registration  
   d) Handover Command

   answer: a — Registration Procedure (Registration Type: Initial Registration)  
   explanation: In 5G NR Standalone (3GPP TS 23.502), the UE registers with the 5G Core using the "Initial Registration" procedure, establishing a signaling connection with the AMF, completing authentication (5G-AKA), and obtaining registration area authorization.

223. **What are the three RRC (Radio Resource Control) states defined for a UE in 5G New Radio?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) RRC_IDLE, RRC_INACTIVE, and RRC_CONNECTED  
   b) OFF, STANDBY, and ON  
   c) SLEEP, RUN, and STOP  
   d) LISTEN, TRANSMIT, and PAUSE

   answer: a — RRC_IDLE, RRC_INACTIVE, and RRC_CONNECTED  
   explanation: 5G NR defines three RRC states: 1) RRC_IDLE (low power, no RRC context, core-managed paging); 2) RRC_INACTIVE (new state: UE is idle to save battery, but RAN retains UE context and core connection, enabling sub-10 ms resumption); and 3) RRC_CONNECTED (active data transmission).

224. **What is the primary operational advantage of the 5G "RRC_INACTIVE" state over standard RRC_IDLE?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) Enables ultra-fast transition back to RRC_CONNECTED with minimal signaling overhead because the gNodeB and 5GC maintain the UE's access context and UPF connection  
   b) Doubles the mobile battery capacity  
   c) Allows the UE to transmit at 10 times higher RF power  
   d) Eliminates the need for antennas

   answer: a — Enables ultra-fast transition back to RRC_CONNECTED with minimal signaling overhead because the gNodeB and 5GC maintain the UE's access context and UPF connection  
   explanation: In RRC_INACTIVE, the core network (AMF/UPF) still considers the UE connected. When data arrives, the UE resumes the RRC connection directly with the gNodeB via a 2-step handshake without repeating end-to-end NAS core signaling, reducing latency from ~50 ms down to under 10 ms.

225. **In mobile networks, what is a "Tracking Area" (TA) in 4G LTE and 5G?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) A logical cluster of neighboring cells within which an idle UE can move freely without needing to transmit a Tracking Area Update (TAU) message to the core network  
   b) A GPS tracking feature used by police  
   c) The physical surface area of the base station cabinet  
   d) The coverage area of an entire country

   answer: a — A logical cluster of neighboring cells within which an idle UE can move freely without needing to transmit a Tracking Area Update (TAU) message to the core network  
   explanation: A Tracking Area (TA) is a group of cell sites designated by a Tracking Area Code (TAC). When an idle UE moves between cells belonging to the same assigned Tracking Area Identity (TAI), it does not transmit signaling updates, conserving UE battery and radio resources.

226. **When does an idle UE initiate a Tracking Area Update (TAU) in 4G LTE or Mobility Registration Update in 5G?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) When it reselects a cell whose TAI is not included in the UE's currently assigned Tracking Area List (TAL), or when the periodic update timer ($T_{3412}$) expires  
   b) Every time it moves 5 meters  
   c) Whenever the screen brightness changes  
   d) When the user sends a text message

   answer: a — When it reselects a cell whose TAI is not included in the UE's currently assigned Tracking Area List (TAL), or when the periodic update timer ($T_{3412}$) expires  
   explanation: The UE sends a TAU when it crosses into a cell outside its assigned Tracking Area List (TAL), or when the periodic TAU timer ($T_{3412}$, typically 54 minutes) expires to verify network reachability, or during handover.

227. **What is the "Paging" procedure in cellular networks?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) The process where the network broadcasts a notification message across all cells of the UE's registered Tracking Area to notify an idle UE of incoming downlink data or voice calls  
   b) Sending a pager beep to a doctor  
   c) Recharging the phone battery wirelessly  
   d) Printing a paper receipt for data usage

   answer: a — The process where the network broadcasts a notification message across all cells of the UE's registered Tracking Area to notify an idle UE of incoming downlink data or voice calls  
   explanation: When downlink data arrives at the gateway (S-GW or UPF) for an IDLE mobile, the core network triggers a Paging Request. The MME/AMF instructs all base stations in the UE's current Tracking Area to broadcast a Paging message over the radio channel to wake the UE.

228. **In 4G LTE and 5G, what is the "Service Request" procedure?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) The signaling procedure initiated by an idle UE (or triggered by paging) to transition from ECM-IDLE to ECM-CONNECTED and re-establish radio and user-plane data bearers  
   b) Asking customer care for a balance refund  
   c) Registering a new SIM card  
   d) Ordering a new broadband cable connection

   answer: a — The signaling procedure initiated by an idle UE (or triggered by paging) to transition from ECM-IDLE to ECM-CONNECTED and re-establish radio and user-plane data bearers  
   explanation: When an idle UE has uplink data to send, or receives a Paging message for incoming downlink data, it initiates a Service Request to transition to CONNECTED mode and re-establish physical radio bearers ($S_1$-U/N3).

229. **In LTE mobility management, what is an "X2-based Handover"?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) A handover between two eNodeBs executed directly over the X2 interface without involving the MME in the handover preparation or execution path  
   b) A handover between two different mobile operators  
   c) A handover between satellite and Wi-Fi  
   d) A handover requiring manual cable switching

   answer: a — A handover between two eNodeBs executed directly over the X2 interface without involving the MME in the handover preparation or execution path  
   explanation: In X2-based handover, the source and target eNodeBs negotiate the handover directly via the X2 interface. The MME is only notified after successful execution to switch the downlink user-plane path (Path Switch Request) at the S-GW, minimizing latency and signaling.

230. **When must an "S1-based Handover" be performed in LTE instead of an X2-based handover?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) When there is no direct X2 interface between source and target eNodeBs, or when the X2 link is down or blocked, routing signaling through the MME  
   b) When the phone battery is low  
   c) When the phone is traveling at speeds over 500 km/h  
   d) When the user is making an emergency call

   answer: a — When there is no direct X2 interface between source and target eNodeBs, or when the X2 link is down or blocked, routing signaling through the MME  
   explanation: If no direct X2 interface exists between the two eNodeBs (or if X2 handover fails), the source eNodeB initiates an S1-based handover via the MME, which prepares the target eNodeB through S1-MME signaling.

231. **In 3GPP mobility measurement reporting, what does the "Event A3" measurement report trigger?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) Neighbor cell becomes better than the serving cell by an offset margin ($M_n + O_{fn} + O_{cn} - Hys > M_s + O_{fs} + O_{cs} + Off$)  
   b) Serving cell becomes better than absolute threshold  
   c) Serving cell becomes worse than absolute threshold  
   d) Handset battery drops below 10%

   answer: a — Neighbor cell becomes better than the serving cell by an offset margin ($M_n + O_{fn} + O_{cn} - Hys > M_s + O_{fs} + O_{cs} + Off$)  
   explanation: Event A3 is the primary intra-frequency and inter-frequency handover trigger in LTE/5G. It fires when a neighboring cell's signal quality becomes offset-better than the current serving cell's signal, prompting the base station to initiate a handover.

232. **In LTE/5G measurement events, what does "Event A2" indicate?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) Serving cell signal quality drops below an absolute threshold (often used to trigger inter-frequency or inter-RAT search measurements)  
   b) Serving cell signal becomes maximum  
   c) Target cell signal disappears completely  
   d) Mobile terminal enters airplane mode

   answer: a — Serving cell signal quality drops below an absolute threshold (often used to trigger inter-frequency or inter-RAT search measurements)  
   explanation: Event A2 triggers when the serving cell's measured signal falls below a predefined threshold. The base station typically uses Event A2 to turn on gap-assisted inter-frequency or inter-RAT (e.g., 3G/2G) measurements to find alternative coverage.

233. **In 5G New Radio, what measurement event corresponds to a neighbor cell becoming better than the serving cell (analogous to LTE A3)?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) Event A3  
   b) Event B1  
   c) Event C2  
   d) Event D1

   answer: a — Event A3  
   explanation: 3GPP TS 38.331 defines Event A3 in 5G NR identically to LTE: neighbor cell becomes an offset better than the SpCell/PCell.

234. **In 5G Core, what is the role of the SMF during PDU Session Establishment?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) Allocating an IP address/prefix to the UE, selecting the UPF, configuring packet forwarding rules via PFCP over N4, and returning authorized QoS profiles to the AMF  
   b) Transmitting radio signals over the antenna  
   c) Encrypting voice packets with SIM ciphers  
   d) Calculating battery consumption

   answer: a — Allocating an IP address/prefix to the UE, selecting the UPF, configuring packet forwarding rules via PFCP over N4, and returning authorized QoS profiles to the AMF  
   explanation: When the UE requests a PDU session, the SMF evaluates subscription data, selects an optimal UPF, allocates an IP address, programs forwarding rules and QoS enforcement rules into the UPF via N4 (PFCP), and sends session parameters back to the AMF.

235. **What is the function of the "Tunnel Endpoint Identifier" (TEID) in GTP-U packet tunneling?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) A unique 32-bit integer in the GTP-U header that identifies a specific bearer/session tunnel at the receiving tunnel endpoint  
   b) The password of the user's email account  
   c) The GPS altitude of the base station  
   d) The MAC address of the core router

   answer: a — A unique 32-bit integer in the GTP-U header that identifies a specific bearer/session tunnel at the receiving tunnel endpoint  
   explanation: The TEID (Tunnel Endpoint Identifier) is a 32-bit field in the GTP header. Each node (eNodeB/gNodeB, S-GW/UPF) assigns a local TEID when creating a tunnel endpoint. Downlink and uplink GTP packets carry this TEID to route packets to the specific UE bearer context.

236. **What is a "Path Switch Request" message in LTE and 5G mobility call flows?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) A message sent by the target base station to the core network (MME/AMF) after successful handover execution, requesting the user plane gateway to switch the downlink tunnel to the target base station  
   b) An instruction to change the railway track switch  
   c) A request to change the optical fiber cable color  
   d) A message requesting customer account cancellation

   answer: a — A message sent by the target base station to the core network (MME/AMF) after successful handover execution, requesting the user plane gateway to switch the downlink tunnel to the target base station  
   explanation: After completing an X2/Xn handover, the target base station sends a Path Switch Request to the MME/AMF. The MME/AMF instructs the S-GW/UPF (via Modify Bearer / PFCP Session Modification) to switch the downlink GTP-U tunnel path to the target base station.

237. **During an active handover in LTE or 5G, what mechanism prevents the loss of unacknowledged downlink packets currently in transit to the source base station?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) Data Forwarding (Packet Forwarding) from the source base station to the target base station over the X2/Xn interface (or S1/N2)  
   b) Discarding all packets and requesting re-transmission from the web server  
   c) Storing packets permanently on the SIM card  
   d) Converting packets into SMS messages

   answer: a — Data Forwarding (Packet Forwarding) from the source base station to the target base station over the X2/Xn interface (or S1/N2)  
   explanation: During handover execution, the source base station forwards undelivered downlink packets and unacknowledged uplink packets to the target base station across the X2/Xn interface (or indirect tunneling via S-GW/UPF), guaranteeing lossless handover for TCP/data streams.

238. **In 5G session management, what are the three supported PDU Session types?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) IPv4, IPv6, IPv4v6, Unstructured, and Ethernet  
   b) Text, Audio, and Video only  
   c) Copper, Fiber, and Wireless  
   d) Local, National, and International

   answer: a — IPv4, IPv6, IPv4v6, Unstructured, and Ethernet  
   explanation: 3GPP TS 23.501 defines five PDU Session types: 1) IPv4, 2) IPv6, 3) IPv4v6 (dual stack), 4) Unstructured (for lightweight IoT sensor data without IP overhead), and 5) Ethernet (for industrial LAN interconnections and smart factory robotics).

239. **What is "Session and Service Continuity" (SSC) Mode 1 in 5G system specifications?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) The network preserves the subscriber's IP address and UPF anchor point regardless of UE mobility across the entire network  
   b) The IP address changes every 3 seconds  
   c) The session drops whenever the mobile moves  
   d) All data is routed through a foreign satellite

   answer: a — The network preserves the subscriber's IP address and UPF anchor point regardless of UE mobility across the entire network  
   explanation: 5G specifies three SSC modes: SSC Mode 1 guarantees that the network preserves the same IP address and UPF anchor regardless of the UE's movement (standard for VoIP/enterprise VPN). SSC Mode 2 uses "break-before-make", and SSC Mode 3 uses "make-before-break" IP address switching.

240. **In 5G SSC Mode 3, how is user session continuity maintained when switching to a new edge UPF?** *(hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)*  
   a) "Make-Before-Break": the network establishes a new PDU session with a new IP address via the new UPF before terminating the old PDU session and old IP address  
   b) Immediately releasing the connection without warning  
   c) Forcing the phone to reboot  
   d) Moving the physical SIM card to another slot

   answer: a — "Make-Before-Break": the network establishes a new PDU session with a new IP address via the new UPF before terminating the old PDU session and old IP address  
   explanation: SSC Mode 3 provides "Make-Before-Break" session continuity. The network establishes connectivity via the new UPF and assigns a second IP address while maintaining the previous session for a grace period, allowing applications to migrate connections smoothly.

## Topic 13: IMS Architecture for Voice and Multimedia Switching

241. **What is the fundamental purpose of the IP Multimedia Subsystem (IMS) in 4G LTE and 5G networks?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) Providing an architectural framework for delivering standardized, carrier-grade, real-time multimedia services (voice over LTE/VoNR, video calling, Rich Communication Services) over an all-IP packet core  
   b) Converting digital bits into analog electricity for copper lines  
   c) Replacing the need for cell phone displays  
   d) Re-routing Internet traffic through satellite dishes only

   answer: a — Providing an architectural framework for delivering standardized, carrier-grade, real-time multimedia services (voice over LTE/VoNR, video calling, Rich Communication Services) over an all-IP packet core  
   explanation: The IP Multimedia Subsystem (IMS), standardized by 3GPP and ETSI, provides a unified, access-independent service platform for real-time conversational voice (VoLTE, VoNR), video calls, and RCS messaging over IP packet networks using SIP.

242. **In IMS architecture, what does the core acronym "CSCF" represent?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) Call Session Control Function  
   b) Circuit Switched Central Facility  
   c) Cellular Station Control Frequency  
   d) Common Signaling Code Format

   answer: a — Call Session Control Function  
   explanation: CSCF stands for Call Session Control Function. CSCFs are the central SIP signaling servers (SIP proxies/registrars) responsible for call establishment, routing, and session control in the IMS network.

243. **What are the three primary types of Call Session Control Functions (CSCF) in the IMS architecture?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) Proxy-CSCF (P-CSCF), Interrogating-CSCF (I-CSCF), and Serving-CSCF (S-CSCF)  
   b) Primary-CSCF, Secondary-CSCF, and Tertiary-CSCF  
   c) Public-CSCF, Private-CSCF, and Protected-CSCF  
   d) Peak-CSCF, Intermediate-CSCF, and Base-CSCF

   answer: a — Proxy-CSCF (P-CSCF), Interrogating-CSCF (I-CSCF), and Serving-CSCF (S-CSCF)  
   explanation: The IMS signaling plane consists of: 1) P-CSCF (Proxy-CSCF, the first contact point for the UE), 2) I-CSCF (Interrogating-CSCF, queries HSS for subscriber location and hides network topology), and 3) S-CSCF (Serving-CSCF, the primary session controller and SIP registrar).

244. **What is the specific role of the Proxy-CSCF (P-CSCF) in IMS?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) Serving as the first contact point between the user equipment (UE) and the IMS network, terminating IPsec security associations (Gm interface) and enforcing QoS via PCRF  
   b) Storing user passwords in a plain text file  
   c) Billing credit cards directly  
   d) Converting audio into Morse code

   answer: a — Serving as the first contact point between the user equipment (UE) and the IMS network, terminating IPsec security associations (Gm interface) and enforcing QoS via PCRF  
   explanation: The P-CSCF is the first point of contact for the UE in IMS. It establishes IPsec Security Associations over the Gm interface with the UE, verifies SIP messages, forwards them to the I-CSCF/S-CSCF, and communicates with the PCRF/PCF (via Rx interface) for dynamic QoS resource allocation.

245. **Which IMS interface connects the UE to the P-CSCF for SIP signaling?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) Gm interface (SIP over IPsec ESP)  
   b) Cx interface  
   c) Mw interface  
   d) Sh interface

   answer: a — Gm interface (SIP over IPsec ESP)  
   explanation: The Gm reference point connects the UE to the P-CSCF, utilizing SIP and SDP over IPsec Encapsulating Security Payload (ESP) in VoLTE for secure signaling transfer.

246. **What is the specific function of the Interrogating-CSCF (I-CSCF) in IMS?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) Querying the HSS/UDM over the Cx interface (Diameter) to locate which S-CSCF is assigned to a subscriber, and providing Topology Hiding Interwork Gateway (THIG) functionality  
   b) Directing the cell tower antenna rotation  
   c) Supplying DC power to the base station  
   d) Transcoding video streams into MP3

   answer: a — Querying the HSS/UDM over the Cx interface (Diameter) to locate which S-CSCF is assigned to a subscriber, and providing Topology Hiding Interwork Gateway (THIG) functionality  
   explanation: The I-CSCF sits at the edge of an operator's administrative domain. During registration or incoming call routing, it queries the HSS/UDM (Cx/Diameter) to determine the assigned S-CSCF. It can also hide internal network topology from external operators using the THIG function.

247. **What is the primary role of the Serving-CSCF (S-CSCF) in the IMS core?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) Acting as the central SIP registrar, executing session control, evaluating Initial Filter Criteria (iFC) to trigger Application Servers (AS), and routing calls  
   b) Repairing physical fiber cable cuts  
   c) Storing user multimedia video files  
   d) Regulating air conditioning in the exchange

   answer: a — Acting as the central SIP registrar, executing session control, evaluating Initial Filter Criteria (iFC) to trigger Application Servers (AS), and routing calls  
   explanation: The S-CSCF is the brain of IMS session control. It acts as the official SIP registrar, authenticates the subscriber (using IMS-AKA), manages call routing, and evaluates Initial Filter Criteria (iFC) to invoke Telephony Application Servers (TAS).

248. **Which interface connects the S-CSCF and I-CSCF to the Home Subscriber Server (HSS) in IMS?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) Cx interface (Diameter protocol)  
   b) Gm interface  
   c) S1-MME  
   d) Gx interface

   answer: a — Cx interface (Diameter protocol)  
   explanation: The Cx interface connects the I-CSCF and S-CSCF to the HSS, running the Diameter protocol (3GPP TS 29.228/229) to download authentication vectors (UAR/SAR) and user service profiles.

249. **In IMS, what are "Initial Filter Criteria" (iFC)?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) A set of conditional logic rules stored in the subscriber's IMS profile at the HSS and downloaded by the S-CSCF to determine which Application Servers (AS) should be invoked for a call  
   b) Filters that clean dust from optical lenses  
   c) Audio equalization parameters for bass and treble  
   d) Spam filters for email inboxes

   answer: a — A set of conditional logic rules stored in the subscriber's IMS profile at the HSS and downloaded by the S-CSCF to determine which Application Servers (AS) should be invoked for a call  
   explanation: Initial Filter Criteria (iFC) are XML-based logic rules evaluated by the S-CSCF for each incoming SIP request (INVITE, REGISTER, etc.). If trigger points match (e.g., dialed number, method, header), the S-CSCF routes the SIP request to designated Application Servers (e.g., Telephony Application Server - TAS).

250. **What is the role of the Telephony Application Server (TAS) in a VoLTE/IMS deployment?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) Providing supplementary telecom telephony services such as Call Forwarding, Call Waiting, Call Hold, Conference Calling, and Caller ID presentation (MMTel)  
   b) Storing smartphone wallpaper images  
   c) Routing IP packets across core routers  
   d) Providing GPS navigation maps

   answer: a — Providing supplementary telecom telephony services such as Call Forwarding, Call Waiting, Call Hold, Conference Calling, and Caller ID presentation (MMTel)  
   explanation: The TAS (Telephony Application Server) hosts Multimedia Telephony (MMTel, 3GPP TS 24.173) service logic, delivering traditional and advanced telephony supplementary features (call hold, call forwarding, multi-party conference, call barring, caller ID) to VoLTE and VoNR subscribers.

251. **What interface connects the S-CSCF to Application Servers (such as TAS) in IMS?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) ISC interface (IMS Service Control, running SIP)  
   b) Gm interface  
   c) Mw interface  
   d) Cx interface

   answer: a — ISC interface (IMS Service Control, running SIP)  
   explanation: The ISC (IMS Service Control) reference point operates between the S-CSCF and Application Servers, running pure SIP to pass call signaling through requested service applications.

252. **Which IMS node is responsible for interworking IMS SIP signaling with legacy PSTN/ISUP signaling when a VoLTE subscriber calls a traditional landline?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) Media Gateway Control Function (MGCF)  
   b) Serving-CSCF  
   c) Proxy-CSCF  
   d) HSS

   answer: a — Media Gateway Control Function (MGCF)  
   explanation: The MGCF (Media Gateway Control Function) converts between IMS SIP signaling and legacy PSTN SS7 ISUP / BICC signaling, while controlling an IMS Media Gateway (IMS-MGW) via the Mn (H.248) interface to transcode media.

253. **Which IMS node performs physical user-plane media conversion between IP RTP voice streams and PSTN TDM 64 kbps (E1/DS0) circuits?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) IMS Media Gateway (IMS-MGW)  
   b) Breakout Gateway Control Function (BGCF)  
   c) P-CSCF  
   d) HSS

   answer: a — IMS Media Gateway (IMS-MGW)  
   explanation: The IMS-MGW terminates bearer channels from a switched circuit PSTN network and media streams from an IP network (RTP), performing media conversion and payload transcoding under the control of the MGCF.

254. **What is the function of the Breakout Gateway Control Function (BGCF) in IMS?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) Selecting the appropriate network domain or specific MGCF in which breakout to the legacy circuit-switched PSTN should occur based on dialed telephone digits  
   b) Breaking down concrete cell tower foundations  
   c) Decrypting SIM card ciphers  
   d) Disconnecting delinquent customer lines

   answer: a — Selecting the appropriate network domain or specific MGCF in which breakout to the legacy circuit-switched PSTN should occur based on dialed telephone digits  
   explanation: When a call terminates on the circuit-switched PSTN, the BGCF determines whether the breakout should occur in the local network or a foreign network, selecting the optimal MGCF or forwarding the signaling to another network's BGCF.

255. **What mechanism enables an ongoing VoLTE voice call to seamlessly transfer to a 2G/3G circuit-switched call when the UE moves out of 4G LTE coverage?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) Single Radio Voice Call Continuity (SRVCC - 3GPP TS 23.216)  
   b) Roaming Data Handover  
   c) Fast Reboot  
   d) Wi-Fi Auto-connect

   answer: a — Single Radio Voice Call Continuity (SRVCC - 3GPP TS 23.216)  
   explanation: SRVCC (Single Radio Voice Call Continuity) is a 3GPP standard that allows a single-radio LTE handset engaged in an active VoLTE call to hand over seamlessly to a legacy 2G GSM or 3G UMTS circuit-switched voice channel without call dropping when LTE coverage degrades.

256. **Which node coordinates the SRVCC handover between the 4G MME and the legacy 2G/3G MSC Server?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) SRVCC-enabled MSC Server via the Sv interface (GTPv2)  
   b) Internet Service Provider  
   c) DNS Root Server  
   d) DHCP Server

   answer: a — SRVCC-enabled MSC Server via the Sv interface (GTPv2)  
   explanation: During SRVCC, the MME detects LTE degradation and initiates handover to an SRVCC-enhanced MSC Server over the Sv interface using GTPv2. The MSC prepares CS radio resources in 2G/3G and coordinates with the IMS Service Centralization and Continuity Application Server (SCC AS).

257. **Which voice codec is mandatory for high-definition voice (HD Voice) in VoLTE deployments according to 3GPP standards?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) AMR-WB (Adaptive Multi-Rate Wideband, G.722.2)  
   b) MP3  
   c) G.711 A-law only  
   d) FLAC

   answer: a — AMR-WB (Adaptive Multi-Rate Wideband, G.722.2)  
   explanation: 3GPP mandates Adaptive Multi-Rate Wideband (AMR-WB / ITU-T G.722.2) with a 12.65 kbps mandatory configuration for HD Voice in VoLTE. It samples speech at 16 kHz (50 Hz - 7 kHz audio bandwidth), delivering superior clarity over legacy 3.4 kHz PSTN speech.

258. **What is the latest advanced audio codec standardized for 5G voice (VoNR) and immersive telephony?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) EVS (Enhanced Voice Services)  
   b) AAC-LC  
   c) Vorbis  
   d) MIDI

   answer: a — EVS (Enhanced Voice Services)  
   explanation: EVS (Enhanced Voice Services, 3GPP TS 26.441) is the standard audio codec for 5G VoNR and advanced VoLTE, supporting full-band (up to 20 kHz) and super-wideband audio, high error resilience against packet loss, and enhanced music compression.

259. **What is the role of the Media Resource Function Processor (MRFP) and Controller (MRFC) in IMS?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) Providing media plane processing such as playing recorded announcements, tone generation (ringback), and multi-party conference call mixing  
   b) Storing subscriber monthly invoices  
   c) Managing power cables in data centers  
   d) Setting up radio frequency channels on towers

   answer: a — Providing media plane processing such as playing recorded announcements, tone generation (ringback), and multi-party conference call mixing  
   explanation: The MRF is split into MRFC (signaling controller) and MRFP (media processor). It handles conference call media mixing, DTMF tone detection and generation, interactive voice response (IVR) announcements, and transcoding.

260. **What is "VoNR" (Voice over New Radio) in 5G Standalone networks?** *(hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)*  
   a) Real-time voice calls carried natively as IP packets over the 5G NR radio and 5G Core, anchored by the IMS core  
   b) Voice sent over AM radio frequencies  
   c) Voice converted to text messages  
   d) Circuit-switched voice on 5G

   answer: a — Real-time voice calls carried natively as IP packets over the 5G NR radio and 5G Core, anchored by the IMS core  
   explanation: Voice over New Radio (VoNR) provides native, carrier-grade voice service over 5G Standalone (SA) radio and 5GC using an IMS core, delivering sub-second call setup times, ultra-low latency, and superior high-definition audio quality via the EVS codec without EPS fallback.


## Topic 14: Mobile User Data Management & Authentication

261. **What does the acronym IMSI stand for in cellular telecommunications?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) International Mobile Subscriber Identity  
   b) Internal Mobile System Interface  
   c) Integrated Microwave Station Identifier  
   d) Internet Mobile Server Index

   answer: a — International Mobile Subscriber Identity  
   explanation: IMSI stands for International Mobile Subscriber Identity. It is a globally unique identifier (maximum 15 digits) assigned to every cellular subscriber, stored securely within the SIM/USIM card.

262. **What are the three standardized components that make up an IMSI number?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) Mobile Country Code (MCC), Mobile Network Code (MNC), and Mobile Station Identification Number (MSIN)  
   b) Area Code, Exchange Code, and Line Code  
   c) IP Address, Port Number, and MAC Address  
   d) IMEI, TAC, and Serial Number

   answer: a — Mobile Country Code (MCC), Mobile Network Code (MNC), and Mobile Station Identification Number (MSIN)  
   explanation: An IMSI consists of: 1) MCC (Mobile Country Code, 3 digits, e.g., 470 for Bangladesh); 2) MNC (Mobile Network Code, 2 or 3 digits, e.g., 01 for Grameenphone, 04 for Teletalk); and 3) MSIN (Mobile Station Identification Number, up to 10 digits).

263. **What is the ITU-T standardized structure of a public mobile telephone number known as MSISDN (E.164)?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) Country Code (CC), National Destination Code (NDC), and Subscriber Number (SN)  
   b) IP Address and Subnet Mask  
   c) Domain Name and Top-Level Domain  
   d) MAC address and VLAN ID

   answer: a — Country Code (CC), National Destination Code (NDC), and Subscriber Number (SN)  
   explanation: An MSISDN (Mobile Station International Subscriber Directory Number) conforms to ITU-T E.164 format and consists of: Country Code (CC, e.g., 880 for Bangladesh), National Destination Code (NDC, e.g., 17 for GP, 15 for Teletalk), and Subscriber Number (SN).

264. **What is the fundamental difference between IMSI and MSISDN?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) IMSI is the internal subscriber identifier used by network elements and stored on the SIM; MSISDN is the public dialable phone number dialed by people to reach the subscriber  
   b) IMSI is for iPhones; MSISDN is for Android phones  
   c) IMSI changes with every phone call; MSISDN never changes  
   d) MSISDN is an IP address; IMSI is a MAC address

   answer: a — IMSI is the internal subscriber identifier used by network elements and stored on the SIM; MSISDN is the public dialable phone number dialed by people to reach the subscriber  
   explanation: The IMSI is an internal, non-dialable identifier used exclusively within the cellular signaling network for authentication and routing. The MSISDN is the external, dialable E.164 directory telephone number assigned to that subscription in the HLR/HSS database.

265. **What does the acronym IMEI stand for, and what does it uniquely identify?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) International Mobile Equipment Identity; it uniquely identifies the physical mobile device/handset hardware  
   b) International Mobile Email Identifier; it identifies email accounts  
   c) Integrated Media Encryption Index; it identifies SIM encryption keys  
   d) Internet Modem Ethernet Interface; it identifies Wi-Fi routers

   answer: a — International Mobile Equipment Identity; it uniquely identifies the physical mobile device/handset hardware  
   explanation: The IMEI (International Mobile Equipment Identity) is a unique 15-digit code identifying the physical terminal device (handset/modem). It consists of the Type Allocation Code (TAC, 8 digits), Serial Number (SNR, 6 digits), and a Luhn checksum digit (CD).

266. **What is the purpose of the Temporary Mobile Subscriber Identity (TMSI in 2G/3G) and Globally Unique Temporary Identifier (GUTI in 4G LTE)?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) To protect subscriber privacy by avoiding transmitting the permanent cleartext IMSI over the vulnerable radio interface after initial attach  
   b) To provide free mobile data to prepaid users  
   c) To limit the speed of vehicle drivers  
   d) To prevent battery overheating

   answer: a — To protect subscriber privacy by avoiding transmitting the permanent cleartext IMSI over the vulnerable radio interface after initial attach  
   explanation: Transmitting the permanent IMSI over the air allows eavesdroppers to track a subscriber's location. The core network assigns a temporary identifier (TMSI in 2G/3G, GUTI in LTE, 5G-GUTI in 5G) that is renewed periodically for all subsequent radio signaling.

267. **What secret cryptographic master key is permanently provisioned into both the physical USIM card and the operator's Authentication Center (AuC) / UDM?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) Master Key $K$ (128-bit or 256-bit symmetric key)  
   b) Public RSA Key of Google  
   c) Wi-Fi WPA2 Pre-Shared Key  
   d) Windows Admin Password

   answer: a — Master Key $K$ (128-bit or 256-bit symmetric key)  
   explanation: The master shared secret key $K$ (128-bit in 2G/3G/4G, up to 256-bit in 5G) is burned securely inside the USIM's tamper-resistant cryptographic chip and stored in the operator's AuC/UDM/ARPF. It is never exposed outside the secure chip.

268. **What was the major security vulnerability in legacy 2G GSM authentication that was exploited by fake base stations (IMSI-Catchers)?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) One-way (unilateral) authentication: the network authenticated the mobile, but the mobile had no cryptographic mechanism to authenticate the network  
   b) Lack of copper wiring  
   c) Use of 64-bit IP addresses  
   d) Slow microprocessor speeds

   answer: a — One-way (unilateral) authentication: the network authenticated the mobile, but the mobile had no cryptographic mechanism to authenticate the network  
   explanation: 2G GSM authentication was strictly unilateral: the network authenticated the subscriber using a challenge-response (RAND/SRES), but the handset had no way to verify whether the cell tower was legitimate, allowing rogue base stations (IMSI-catchers) to spoof legitimate towers.

269. **How did 3G UMTS and 4G LTE solve the unilateral authentication vulnerability of 2G?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) By introducing the Authentication and Key Agreement (AKA) protocol with mutual authentication using an Authentication Token (AUTN)  
   b) By requiring users to enter passwords on every phone call  
   c) By disabling encryption entirely  
   d) By banning foreign SIM cards

   answer: a — By introducing the Authentication and Key Agreement (AKA) protocol with mutual authentication using an Authentication Token (AUTN)  
   explanation: EPS-AKA (TS 33.401) introduces mutual authentication: the network sends a challenge consisting of a random number (RAND) and an Authentication Token (AUTN). The USIM verifies the AUTN (using its secret key $K$ and Sequence Number SQN) to authenticate the network before returning its response (RES).

270. **In the 4G LTE EPS-AKA authentication mechanism, what are the components of an Authentication Vector generated by the HSS?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) RAND, AUTN, XRES, and $K_{ASME}$  
   b) IP Address, MAC Address, Port Number, and Subnet Mask  
   c) PIN1, PIN2, PUK1, and PUK2  
   d) IMEI, IMSI, MSISDN, and CID

   answer: a — RAND, AUTN, XRES, and $K_{ASME}$  
   explanation: In LTE, the HSS generates a 4-tuple EPS Authentication Vector: 1) RAND (Random Challenge), 2) AUTN (Authentication Token), 3) XRES (Expected Response), and 4) $K_{ASME}$ (Key Access Security Management Entity, base key for NAS and AS encryption).

271. **In 4G LTE security architecture, which key is derived from $K_{ASME}$ to protect NAS signaling between the UE and the MME?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) $K_{NASenc}$ (for NAS ciphering) and $K_{NASint}$ (for NAS integrity protection)  
   b) WEP 64-bit key  
   c) SSL Certificate  
   d) DES key

   answer: a — $K_{NASenc}$ (for NAS ciphering) and $K_{NASint}$ (for NAS integrity protection)  
   explanation: From $K_{ASME}$, the UE and MME derive $K_{NASenc}$ (for ciphering NAS messages) and $K_{NASint}$ (for integrity protection of NAS messages). They also derive $K_{eNB}$, from which radio interface keys ($K_{RRCenc}, K_{RRCint}, K_{UPenc}$) are derived.

272. **What are the two standardized authentication protocols supported in 5G Standalone networks by the AUSF?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) 5G-AKA and EAP-AKA' (3GPP TS 33.501)  
   b) PAP and CHAP  
   c) Kerberos and NTLM  
   d) WPA-Personal and WEP

   answer: a — 5G-AKA and EAP-AKA' (3GPP TS 33.501)  
   explanation: 3GPP TS 33.501 defines two mandatory authentication frameworks in 5G: 5G-AKA (5G Authentication and Key Agreement) and EAP-AKA' (Extensible Authentication Protocol method for AKA'), both supporting 256-bit keys and anti-bidding-down.

273. **What is the role of the Authentication Server Function (AUSF) in the 5G Core?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) Terminating authentication requests from the AMF, fetching authentication vectors from the UDM, and verifying the UE's authentication response  
   b) Assigning IP addresses to user equipment  
   c) Providing streaming video movies  
   d) Generating telephone ringing sounds

   answer: a — Terminating authentication requests from the AMF, fetching authentication vectors from the UDM, and verifying the UE's authentication response  
   explanation: The AUSF resides between the serving AMF and the home UDM. It verifies that the serving network is authorized to authenticate the UE, initiates 5G-AKA or EAP-AKA', validates the UE's response, and derives intermediate anchor keys ($K_{SEAF}$).

274. **In 5G security, what is the role of the $K_{SEAF}$ key?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) Security Anchor Function key derived by the AUSF and provided to the serving AMF to anchor security in the visited network  
   b) A master password for database administrators  
   c) A public key on a website  
   d) An encryption key for fiber cables

   answer: a — Security Anchor Function key derived by the AUSF and provided to the serving AMF to anchor security in the visited network  
   explanation: In 5G, $K_{SEAF}$ (Security Anchor Function key) is derived by the AUSF from $K_{AUSF}$. It is provided to the serving AMF/SEAF, from which the AMF key ($K_{AMF}$) is derived, ensuring serving network isolation.

275. **What mathematical encryption scheme is used by a 5G USIM to generate the Subscription Concealed Identifier (SUCI) from the SUPI?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) ECIES (Elliptic Curve Integrated Encryption Scheme) using the home operator's public key  
   b) ROT13 cipher  
   c) MD5 hashing  
   d) Plaintext XOR with zero

   answer: a — ECIES (Elliptic Curve Integrated Encryption Scheme) using the home operator's public key  
   explanation: 3GPP TS 33.501 mandates ECIES (Elliptic Curve Integrated Encryption Scheme), an asymmetric cryptographic algorithm using elliptic curve cryptography (Curve25519 or secp256r1) with the home network's public key to conceal the SUPI into a SUCI.

276. **What does "SIM Over-The-Air" (OTA) technology allow a mobile operator to perform?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) Remotely update, configure, and manage SIM card data, applets, and PLMN steering lists securely over SMS or HTTPS without swapping the card  
   b) Charge the smartphone battery through radio waves  
   c) Clean the phone's touch screen glass  
   d) Track the user's heartbeat

   answer: a — Remotely update, configure, and manage SIM card data, applets, and PLMN steering lists securely over SMS or HTTPS without swapping the card  
   explanation: SIM OTA (Over-The-Air) technology uses encrypted SMS (SMPP) or HTTP over TLS to communicate with the SIM's Card Application Toolkit (CAT/USAT), enabling operators to remotely push roaming profiles, preferred PLMN lists, and applet updates.

277. **What is an eSIM (embedded SIM / eUICC)?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) A physical tamper-resistant chip soldered directly into the mobile device motherboard supporting Remote SIM Provisioning (RSP) of operator profiles  
   b) An electronic software file stored on a USB flash drive  
   c) A virtual credit card for buying games  
   d) A standard plastic SIM card cut with scissors

   answer: a — A physical tamper-resistant chip soldered directly into the mobile device motherboard supporting Remote SIM Provisioning (RSP) of operator profiles  
   explanation: An eSIM (eUICC) is a hardware chip soldered into the device compliant with GSMA Remote SIM Provisioning (RSP) specifications. It allows users to download and switch operator subscription profiles over the air without changing physical plastic SIMs.

278. **In SIM card security, what is the function of the PUK (PIN Unblocking Key)?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) An 8-digit operator code required to unblock a SIM card whose PIN has been entered incorrectly 3 consecutive times  
   b) A code to reboot the cell tower  
   c) A password for free international calls  
   d) A license key for Windows

   answer: a — An 8-digit operator code required to unblock a SIM card whose PIN has been entered incorrectly 3 consecutive times  
   explanation: If a user enters an incorrect SIM PIN 3 consecutive times, the SIM locks for security. The PUK (PIN Unblocking Key), stored in the operator's database, is required to unlock it. Entering the PUK incorrectly 10 times permanently disables the SIM.

279. **What is User Plane Integrity Protection in 5G New Radio?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) Cryptographically signing user data packets over the air to detect and prevent packet tampering, spoofing, and manipulation attacks  
   b) Preventing phone cases from breaking  
   c) Limiting the maximum volume of phone speakers  
   d) Checking user fingerprints before unlocking the phone

   answer: a — Cryptographically signing user data packets over the air to detect and prevent packet tampering, spoofing, and manipulation attacks  
   explanation: Unlike LTE, which only supported integrity protection for control plane signaling, 5G NR introduced full User Plane Integrity Protection (up to full 5G data rates), preventing adversaries from altering user packet contents or injecting malicious packets over the radio.

280. **What algorithm suite is standardized for 5G encryption and integrity algorithms (NEA / NIA)?** *(hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)*  
   a) 128-bit and 256-bit SNOW 3G, AES (CTR/GCM), and ZUC stream ciphers  
   b) DES and 3DES  
   c) RC4 cipher  
   d) Base64 encoding

   answer: a — 128-bit and 256-bit SNOW 3G, AES (CTR/GCM), and ZUC stream ciphers  
   explanation: 3GPP specifies three standardized cryptographic suites for 5G encryption (NEA1, NEA2, NEA3) and integrity (NIA1, NIA2, NIA3): 128-bit and 256-bit versions of SNOW 3G, AES (Advanced Encryption Standard), and ZUC stream ciphers.


## Topic 15: HLR, HSS, and Registry Systems for Mobile Communication

281. **In 2G GSM and 3G UMTS networks, what is the primary role of the Home Location Register (HLR)?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) The central master database that permanently stores subscriber profiles, authorized telecom services, and the current location (VLR address) of all mobile subscribers  
   b) A temporary cache on the cell tower  
   c) A billing kiosk at customer service centers  
   d) An antenna switchboard

   answer: a — The central master database that permanently stores subscriber profiles, authorized telecom services, and the current location (VLR address) of all mobile subscribers  
   explanation: The HLR is the authoritative database in 2G/3G networks storing permanent subscriber records (IMSI, MSISDN, subscribed services, call forwarding settings) along with dynamic location info (the address of the current Visitor Location Register - VLR).

282. **What is the Visitor Location Register (VLR) in 2G/3G mobile networks?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) A temporary database integrated with an MSC that caches subscriber profiles and location areas for subscribers currently roaming within its geographic service area  
   b) The registry of foreign tourists visiting a country  
   c) A guest book at a telecom office  
   d) A list of unauthorized phone numbers

   answer: a — A temporary database integrated with an MSC that caches subscriber profiles and location areas for subscribers currently roaming within its geographic service area  
   explanation: The VLR is a dynamic database collocated with an MSC. When a subscriber roams into an MSC's service area, the VLR downloads the subscriber's profile from their HLR, eliminating repeated remote database queries for local call handling.

283. **Which SS7 protocol application layer is used to execute queries and update subscriber location between MSC/VLR and HLR?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) Mobile Application Part (MAP)  
   b) ISDN User Part (ISUP)  
   c) File Transfer Protocol (FTP)  
   d) Simple Network Management Protocol (SNMP)

   answer: a — Mobile Application Part (MAP)  
   explanation: The SS7 Mobile Application Part (MAP, 3GPP TS 29.002) is the signaling protocol layer used for location updates, roaming profile downloads, SMS routing, and subscriber authentication queries between MSC/VLR, SGSN, and HLR.

284. **In 4G LTE networks, what subscriber database entity evolved from and subsumed the functions of the legacy 2G/3G HLR and AuC?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) Home Subscriber Server (HSS)  
   b) Mobility Management Entity (MME)  
   c) Serving Gateway (S-GW)  
   d) Packet Data Gateway (P-GW)

   answer: a — Home Subscriber Server (HSS)  
   explanation: The Home Subscriber Server (HSS) is the central subscriber database in 4G LTE EPC and IMS. It combines the functions of the legacy HLR and Authentication Center (AuC), utilizing the Diameter protocol instead of SS7 MAP.

285. **Which Diameter-based interface connects the 4G MME to the HSS for subscriber authentication, location update, and profile download?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) S6a interface  
   b) S1-MME  
   c) S11  
   d) Gx

   answer: a — S6a interface  
   explanation: The S6a interface connects the MME to the HSS. It runs Diameter over SCTP/IP to perform Authentication Information Requests (AIR), Update Location Requests (ULR), and Cancel Location Requests.

286. **What is the Equipment Identity Register (EIR) in cellular networks?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) A database that tracks the validity and status of physical mobile equipment handsets based on their IMEI numbers  
   b) An inventory catalog of office furniture  
   c) A register of electrical transformers  
   d) A list of cell tower mast heights

   answer: a — A database that tracks the validity and status of physical mobile equipment handsets based on their IMEI numbers  
   explanation: The EIR (Equipment Identity Register) is a network registry that tracks IMEI numbers to prevent stolen, cloned, or non-type-approved devices from accessing the cellular network.

287. **In the Equipment Identity Register (EIR), what are the three standardized device lists?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) White List, Grey List, and Black List  
   b) Red List, Blue List, and Green List  
   c) Gold List, Silver List, and Bronze List  
   d) Master List, Slave List, and Guest List

   answer: a — White List, Grey List, and Black List  
   explanation: 3GPP TS 22.016 defines three lists: 1) White List: valid, approved equipment permitted to operate normally; 2) Grey List: devices under observation for suspected cloning or faults; 3) Black List: stolen, illegal, or barred devices denied all network access.

288. **In 5G Core (5GC), which two decoupled network functions evolve from and replace the 4G HSS?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) Unified Data Management (UDM) and Unified Data Repository (UDR)  
   b) AMF and SMF  
   c) UPF and PCF  
   d) NRF and NEF

   answer: a — Unified Data Management (UDM) and Unified Data Repository (UDR)  
   explanation: In 5GC, the HSS is decomposed into: 1) Unified Data Management (UDM - stateless business application logic for authentication, credentials, and access authorization) and 2) Unified Data Repository (UDR - stateful database storing subscription, policy, and structured data).

289. **Which 3GPP service-based interface connects the UDM to the UDR in 5G Core?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) Nudr interface  
   b) Nudm interface  
   c) Nnrf interface  
   d) N4 interface

   answer: a — Nudr interface  
   explanation: The UDM queries and updates user data stored in the UDR via the standardized service-based Nudr interface (using HTTP/2 REST APIs).

290. **What is Mobile Number Portability (MNP)?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) A telecom service enabling mobile subscribers to switch from one mobile network operator to another while retaining their original mobile telephone number  
   b) Moving a cell tower from one city to another  
   c) Carrying a mobile phone across international borders  
   d) Transferring data between two phones via Bluetooth

   answer: a — A telecom service enabling mobile subscribers to switch from one mobile network operator to another while retaining their original mobile telephone number  
   explanation: Mobile Number Portability (MNP) empowers mobile telephone users to retain their existing phone numbers (including MSISDN prefix) when transitioning between service providers, promoting operator competition.

291. **In MNP implementations, what centralized registry database stores the current operator routing information for all ported numbers?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) Number Portability Database (NPDB / CRDB - Central Reference Database)  
   b) Google Search Index  
   c) Wikipedia  
   d) DNS Root Zone

   answer: a — Number Portability Database (NPDB / CRDB - Central Reference Database)  
   explanation: The Number Portability Database (NPDB), often maintained by a central clearinghouse (Central Reference Database - CRDB), stores the authoritative mapping between ported MSISDNs and their current recipient network Routing Numbers (RN).

292. **In MNP call routing, what is the "All Call Query" (ACQ) method?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) The originating switch queries the Number Portability Database (NPDB) for every outgoing call attempt to retrieve the accurate routing prefix before routing the call  
   b) The switch calls all numbers in the phone book simultaneously  
   c) The caller announces their name to an operator  
   d) The network broadcasts an alert to every cell site

   answer: a — The originating switch queries the Number Portability Database (NPDB) for every outgoing call attempt to retrieve the accurate routing prefix before routing the call  
   explanation: In All Call Query (ACQ), the originating network queries the NPDB for every call attempt regardless of the dialed prefix to verify if the number is ported, ensuring direct and efficient call routing to the terminating operator.

293. **What is the Authentication Center (AuC) in 2G/3G mobile networks?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) A highly secure protected vault/database associated with the HLR that stores secret master keys ($K$) and generates authentication triplets/quintuplets  
   b) A customer service repair shop  
   c) A physical security checkpoint at an office entrance  
   d) A police station verification desk

   answer: a — A highly secure protected vault/database associated with the HLR that stores secret master keys ($K$) and generates authentication triplets/quintuplets  
   explanation: The AuC is a secure repository integrated with the HLR that stores subscriber root secret keys ($K$). It computes authentication vectors (triplets in 2G: RAND, SRES, $K_c$; quintuplets in 3G: RAND, AUTN, XRES, CK, IK) without ever exposing the master key $K$.

294. **In 2G GSM authentication, what are the three parameters comprising an Authentication Triplet?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) RAND (Random Challenge), SRES (Signed Response), and $K_c$ (Ciphering Key)  
   b) IMSI, IMEI, and MSISDN  
   c) PIN, PUK, and Password  
   d) MCC, MNC, and LAC

   answer: a — RAND (Random Challenge), SRES (Signed Response), and $K_c$ (Ciphering Key)  
   explanation: 2G GSM authentication uses triplets: 1) RAND (128-bit random challenge), 2) SRES (32-bit response generated by algorithm A3), and 3) $K_c$ (64-bit encryption key generated by algorithm A8).

295. **In 3G UMTS authentication, what are the five parameters comprising an Authentication Quintuplet?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) RAND, AUTN, XRES, CK (Cipher Key), and IK (Integrity Key)  
   b) IMSI, IMEI, TMSI, MSISDN, and APN  
   c) User ID, Password, Token, Certificate, and Cookie  
   d) IP, Subnet, Gateway, DNS1, and DNS2

   answer: a — RAND, AUTN, XRES, CK (Cipher Key), and IK (Integrity Key)  
   explanation: 3G UMTS uses quintuplets: 1) RAND, 2) AUTN (Authentication Token), 3) XRES (Expected Response), 4) CK (128-bit Cipher Key), and 5) IK (128-bit Integrity Key).

296. **In 4G LTE, what is the "Cancel Location" message sent by the HSS to an MME?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) A Diameter S6a message instructing an old MME to purge a subscriber's session context because the subscriber has roamed to and registered with a new MME  
   b) A message canceling a phone's GPS feature  
   c) A command that turns off cell tower radios  
   d) A request to refund money to a customer

   answer: a — A Diameter S6a message instructing an old MME to purge a subscriber's session context because the subscriber has roamed to and registered with a new MME  
   explanation: When a mobile attaches to a new MME, the HSS receives an Update Location Request. The HSS sends a Cancel Location Request (CLR) to the previous MME, instructing it to release and delete the subscriber's local mobility context.

297. **In mobile database architecture, what is a "Standalone HLR / HSS (SDM - Shared Data Manager)"?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) A unified subscriber data management platform that consolidates 2G/3G HLR, 4G HSS, and 5G UDM profiles into a single centralized database schema  
   b) A laptop running on batteries  
   c) A backup hard drive kept in a safe  
   d) An offline spreadsheet file

   answer: a — A unified subscriber data management platform that consolidates 2G/3G HLR, 4G HSS, and 5G UDM profiles into a single centralized database schema  
   explanation: Modern telecom operators deploy converged Subscriber Data Management (SDM) systems that unify 2G/3G HLR, 4G HSS, 5G UDM, and EIR subscriber profiles in a multi-RAT distributed database, ensuring seamless inter-generation mobility and unified profile provisioning.

298. **Which protocol is utilized in 5G Core to query and manage the 5G Equipment Identity Register (5G-EIR)?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) N5g-eir (HTTP/2 RESTful API)  
   b) SS7 MAP  
   c) Diameter S13  
   d) TFTP

   answer: a — N5g-eir (HTTP/2 RESTful API)  
   explanation: In 5G Core, the 5G-EIR exposes the `N5g-eir_EquipmentIdentityCheck` service over HTTP/2 REST APIs to the AMF to verify the PEI (IMEI/IMEISV) against the Black/Grey/White lists.

299. **What is a "Roaming Steering" (Steering of Roaming - SoR) system in mobile user data registries?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) A system deployed at the home operator's HLR/UDM that dynamically steers roaming subscribers onto preferred partner networks abroad to minimize roaming interconnect costs  
   b) A mechanical steering wheel for cell tower maintenance vans  
   c) A GPS autopilot navigation system  
   d) A tool for managing antenna azimuth

   answer: a — A system deployed at the home operator's HLR/UDM that dynamically steers roaming subscribers onto preferred partner networks abroad to minimize roaming interconnect costs  
   explanation: Steering of Roaming (SoR) allows a home operator to dynamically direct its outbound roaming subscribers to partner networks in foreign countries with whom the operator has negotiated favorable wholesale discount agreements, using MAP/Diameter signaling or 3GPP Rel-16 SoR over NAS.

300. **In subscriber databases, what is the difference between provisioning and activation?** *(hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)*  
   a) Provisioning creates and configures the subscriber's account and profile parameters in the HLR/HSS/BSS; activation enables network service access and authorizes network usage  
   b) Provisioning is done by hardware; activation is done by software  
   c) Provisioning only applies to postpaid accounts; activation is for prepaid  
   d) They are completely synonymous terms

   answer: a — Provisioning creates and configures the subscriber's account and profile parameters in the HLR/HSS/BSS; activation enables network service access and authorizes network usage  
   explanation: Provisioning involves writing and configuring subscriber records, IMSI, MSISDN, QoS profiles, and service entitlements into core registries (HLR/HSS/UDM/PCRF). Activation is the subsequent operational step that enables the line on the network, validating credentials for live traffic.


## Topic 16: Power System for Telecom

301. **What is the standard nominal direct current (DC) operating voltage utilized in telecommunication central offices and cellular base station sites worldwide?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) +12V DC  
   b) -48V DC  
   c) +110V DC  
   d) -220V DC

   answer: b — -48V DC  
   explanation: Telecommunication infrastructure operates universally on nominal -48V DC (positive grounded). This standard originated in early telephone networks and remains the universal power backbone for telecom exchanges and base stations.

302. **Why is a standard telecom DC power plant configured with a negative voltage (-48V DC) with the positive terminal connected to earth ground?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) To mitigate and prevent destructive electrochemical galvanic corrosion of underground copper cables and metallic conduits  
   b) Because negative electricity travels faster than positive electricity  
   c) To prevent lightning strikes from entering the building  
   d) To make the equipment smaller in physical size

   answer: a — To mitigate and prevent destructive electrochemical galvanic corrosion of underground copper cables and metallic conduits  
   explanation: When moisture permeates underground cables and connections, DC current leakage occurs. If the system were positive, positive copper ions would migrate away from the conductors, rapidly corroding and dissolving copper cables. In a negative-potential system (-48V with positive grounded), the metal structure acts as a cathode, preventing galvanic corrosion.

303. **In a nominal -48V telecom power plant, what is the typical continuous operating Float Voltage maintained across a 24-cell lead-acid battery bank?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) Exactly -40.0V DC  
   b) Between -53.5V DC and -54.5V DC (~2.25V per cell)  
   c) Exactly -48.0V DC  
   d) Between -60.0V DC and -70.0V DC

   answer: b — Between -53.5V DC and -54.5V DC (~2.25V per cell)  
   explanation: While nominally called "-48V", lead-acid battery strings consist of 24 cells in series (each nominal 2.0V). To keep cells fully charged and offset self-discharge, the rectifiers maintain a float voltage of ~2.23V to 2.27V per cell, resulting in an active bus voltage of -53.5V to -54.5V DC.

304. **What is the primary operational function of a Switched-Mode Power Supply (SMPS) rectifier module in a telecom power plant?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) Converting incoming commercial utility AC power (single-phase 230V or three-phase 400V) into regulated -48V DC power while simultaneously float-charging backup battery banks  
   b) Converting DC power to AC for office lighting  
   c) Storing diesel fuel for backup generators  
   d) Measuring radio wave power from antennas

   answer: a — Converting incoming commercial utility AC power (single-phase 230V or three-phase 400V) into regulated -48V DC power while simultaneously float-charging backup battery banks  
   explanation: A telecom SMPS rectifier converts utility AC grid power into tightly regulated -48V DC power to power the active telecom load (baseband units, routers, switches) while simultaneously supplying charging current to maintain the backup battery bank.

305. **Why do SMPS rectifiers utilize high-frequency switching (typically 50 kHz to several hundred kHz) rather than traditional 50 Hz linear power supplies?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) Higher switching frequencies dramatically reduce the physical size and weight of internal transformers and filtering inductors while achieving efficiencies over 95%  
   b) Higher frequencies prevent radio interference on cell towers  
   c) Higher frequencies eliminate the need for electrical grounds  
   d) High frequencies generate audio alarms during power failure

   answer: a — Higher switching frequencies dramatically reduce the physical size and weight of internal transformers and filtering inductors while achieving efficiencies over 95%  
   explanation: The size and weight of transformer cores are inversely proportional to operating frequency. By switching at 50-200 kHz instead of 50/60 Hz mains frequency, SMPS transformers and chokes are orders of magnitude smaller, lighter, and more energy-efficient ($>96\%$ efficiency).

306. **What does "$N+1$ Redundancy" mean when configuring SMPS rectifier modules in a telecom power cabinet?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) Installing one additional rectifier module beyond the minimum number $N$ required to support the maximum site load and battery charging, ensuring uninterrupted operation if one module fails  
   b) Doubling the number of batteries every month  
   c) Running one generator per tower  
   d) Installing two separate power cords on every server

   answer: a — Installing one additional rectifier module beyond the minimum number $N$ required to support the maximum site load and battery charging, ensuring uninterrupted operation if one module fails  
   explanation: $N+1$ redundancy ensures that if $N$ rectifier modules are needed to carry the total site load and battery recharge requirements, at least $N+1$ modules are installed. If any single module fails, the remaining $N$ modules carry 100% of the load without site degradation.

307. **How does a telecom DC power plant ensure zero transfer time (uninterrupted power) when utility commercial AC mains fails?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) The battery bank is permanently connected in parallel across the DC bus; when AC fails, batteries instantly take over supplying DC current with zero switching interruption  
   b) A mechanical relay switches the power in 5 seconds  
   c) The diesel generator starts in 1 microsecond  
   d) A technician manually plugs in a backup cable

   answer: a — The battery bank is permanently connected in parallel across the DC bus; when AC fails, batteries instantly take over supplying DC current with zero switching interruption  
   explanation: Telecom power plants use a parallel "float" architecture. The battery bank sits permanently across the -48V DC bus in parallel with the rectifiers. If AC mains drops, current seamlessly flows from the batteries without a single microsecond of interruption (zero transfer time).

308. **What is a "Low Voltage Disconnect" (LVD) or "Battery Low Cut-Off" (BLCO) contactor in a telecom DC power system?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) An electromechanical disconnect switch that automatically disconnects non-essential or all DC loads when battery voltage drops below a critical threshold (e.g., ~42V–43.2V) during prolonged outages  
   b) A circuit that turns off site lights at night  
   c) A switch that lowers the air conditioner fan speed  
   d) A device that reduces the subscriber's bill during outages

   answer: a — An electromechanical disconnect switch that automatically disconnects non-essential or all DC loads when battery voltage drops below a critical threshold (e.g., ~42V–43.2V) during prolonged outages  
   explanation: Allowing lead-acid or lithium batteries to discharge below their safe cutoff voltage (~1.75V to 1.80V/cell, or ~42V–43.2V for a 24-cell string) causes irreversible chemical damage, sulfation, or cell inversion. The LVD contactor automatically disconnects loads to safeguard battery longevity.

309. **What is the operational purpose of Temperature Compensation in telecom battery chargers?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) Automatically adjusting float charge voltage inversely with battery ambient temperature (lowering voltage in hot environments and raising voltage in cold environments) to prevent thermal runaway or undercharging  
   b) Turning on building heaters in summer  
   c) Measuring the temperature of fiber optic cables  
   d) Regulating the smartphone display brightness

   answer: a — Automatically adjusting float charge voltage inversely with battery ambient temperature (lowering voltage in hot environments and raising voltage in cold environments) to prevent thermal runaway or undercharging  
   explanation: Lead-acid battery chemical reaction rates increase at higher temperatures. If charging voltage remains fixed in hot weather, excessive current causes electrolyte dry-out and destructive thermal runaway. Rectifiers use temperature compensation (typically $-3\ \text{mV}/^\circ\text{C}/\text{cell}$) to adjust float voltage dynamically.

310. **What does the acronym VRLA stand for in telecommunication battery technology?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) Valve-Regulated Lead-Acid  
   b) Voltage-Regulated Linear Alternator  
   c) Variable-Resistance Lithium Array  
   d) Vacuum-Resistant Lead Alloy

   answer: a — Valve-Regulated Lead-Acid  
   explanation: VRLA stands for Valve-Regulated Lead-Acid battery. VRLA batteries are sealed, maintenance-free batteries equipped with one-way pressure-relief valves, recombining oxygen internally without requiring distilled water replenishment (available as AGM or Gel types).

311. **What are the two primary types of VRLA battery construction widely deployed in telecom backup systems?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) Absorbed Glass Mat (AGM) and Gel (Gelled Electrolyte)  
   b) Alkaline and Carbon-Zinc  
   c) Nickel-Cadmium and Mercury  
   d) Dry Cell and Wet Flashlight

   answer: a — Absorbed Glass Mat (AGM) and Gel (Gelled Electrolyte)  
   explanation: VRLA batteries are built as either: 1) Absorbed Glass Mat (AGM), where electrolyte is held in porous fiberglass separators (high discharge rates, cost-effective); or 2) Gel, where silica dust turns electrolyte into an immobilized gel (superior high-temperature tolerance and deep-cycle life).

312. **What primary advantages make Lithium Iron Phosphate ($LiFePO_4$) batteries increasingly popular as replacements for lead-acid VRLA in cellular base stations?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) Much higher cycle life (3,000–5,000+ cycles), significantly lighter weight, higher operating temperature tolerance without degradation, and faster recharge capability  
   b) They are made from natural wood  
   c) They require zero electrical wiring  
   d) They operate without chemical reactions

   answer: a — Much higher cycle life (3,000–5,000+ cycles), significantly lighter weight, higher operating temperature tolerance without degradation, and faster recharge capability  
   explanation: $LiFePO_4$ (LFP) lithium chemistry offers significant telecom benefits: 4-5 times the cycle life of VRLA (3000+ cycles at 80% DoD vs 500-800 for VRLA), 70% reduction in weight, high thermal stability (operating reliably up to 55°C without AC), and rapid 1-2 hour fast-charging.

313. **What is the fundamental role of the Battery Management System (BMS) in a telecom lithium-ion ($LiFePO_4$) battery module?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) Monitoring cell voltages, temperatures, and state-of-charge (SoC), while enforcing cell balancing and over-voltage, under-voltage, over-current, and short-circuit protection  
   b) Invoicing customers for electricity  
   c) Connecting the battery directly to the Internet  
   d) Regulating the diesel engine fuel pump

   answer: a — Monitoring cell voltages, temperatures, and state-of-charge (SoC), while enforcing cell balancing and over-voltage, under-voltage, over-current, and short-circuit protection  
   explanation: A BMS is an electronic supervisory system integrated into lithium battery packs. It monitors individual cell voltages and temperatures, executes active or passive cell balancing, calculates State of Charge (SoC) / State of Health (SoH), and disconnects cells if safety limits are breached.

314. **What does the "C-rating" (e.g., 0.1C, 0.2C, 1C) of a battery denote?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) The charge or discharge current normalized relative to the battery's total rated Ampere-hour (Ah) capacity  
   b) The Celsius temperature of the terminal lugs  
   c) The cost of the battery in dollars  
   d) The copper thickness of the plates

   answer: a — The charge or discharge current normalized relative to the battery's total rated Ampere-hour (Ah) capacity  
   explanation: C-rate measures the rate at which a battery is charged or discharged relative to its nominal capacity. For a 100 Ah battery, 1C represents a 100 A current (1-hour discharge), while 0.1C (the standard VRLA charging current) represents a 10 A current (10-hour rate).

315. **In telecommunications AC power distribution, what is an "Online Double-Conversion" UPS system?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) A UPS that continuously converts incoming AC to DC (rectifier) and immediately inverts that DC back to clean regulated AC (inverter), ensuring zero transfer time and complete isolation from mains disturbances  
   b) A system that uses two separate battery brands  
   c) A generator with two exhaust pipes  
   d) A manual mechanical double-throw switch

   answer: a — A UPS that continuously converts incoming AC to DC (rectifier) and immediately inverts that DC back to clean regulated AC (inverter), ensuring zero transfer time and complete isolation from mains disturbances  
   explanation: In an Online Double-Conversion UPS (VFI - Voltage and Frequency Independent), 100% of the load power continuously passes through an AC-to-DC rectifier and DC-to-AC inverter. When utility AC fails, the DC bus draws from the battery with zero switching break (0 ms transfer time).

316. **What is the role of an Automatic Mains Failure (AMF) panel in a telecom base station power backup setup?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) Automatically sensing commercial grid failure, starting the backup Diesel Generator (DG) set, transferring load via an Automatic Transfer Switch (ATS), and shutting down the generator when grid returns  
   b) Turning off the cell tower when rain starts  
   c) Sending billing invoices to commercial power authorities  
   d) Disconnecting mobile phones during storms

   answer: a — Automatically sensing commercial grid failure, starting the backup Diesel Generator (DG) set, transferring load via an Automatic Transfer Switch (ATS), and shutting down the generator when grid returns  
   explanation: An AMF panel continuously monitors commercial AC mains. Upon detecting phase loss or sustained outage, it signals the Diesel Generator to crank, verifies generator frequency/voltage, switches the load via the ATS, and restores mains load before initiating generator cool-down upon grid restoration.

317. **Why is an Automatic Transfer Switch (ATS) engineered with mechanical and electrical interlocking?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) To strictly prevent simultaneous connection of commercial utility mains and backup generator power, which would cause violent out-of-phase short circuits and back-feeding into the grid  
   b) To lock the cabinet door against theft  
   c) To allow both power sources to merge into one wire  
   d) To make the switch click louder

   answer: a — To strictly prevent simultaneous connection of commercial utility mains and backup generator power, which would cause violent out-of-phase short circuits and back-feeding into the grid  
   explanation: An ATS employs interlocking to ensure that the commercial mains contactor and the generator contactor can never close simultaneously under any fault condition. Parallel connection without synchronization causes catastrophic out-of-phase short circuits and dangerous back-feeding to line workers.

318. **What is the primary purpose of a Surge Protective Device (SPD / Class B & C arresters) installed at a telecom base station AC power entrance?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) Diverting high-energy transient voltage surges caused by direct or nearby lightning strikes to earth ground, protecting delicate rectifiers and telecom equipment  
   b) Filtering out high-frequency radio noise from radio towers  
   c) Increasing AC mains voltage during brownouts  
   d) Regulating battery float voltage

   answer: a — Diverting high-energy transient voltage surges caused by direct or nearby lightning strikes to earth ground, protecting delicate rectifiers and telecom equipment  
   explanation: Lightning strikes on cell towers or overhead AC lines induce massive kilovolt transients. Metal Oxide Varistor (MOV) or Gas Discharge Tube (GDT) based SPDs clamp transient voltages and divert surge currents safely to the ground ring before they damage telecom rectifiers.

319. **What is the acceptable maximum electrical earth grounding resistance recommended by international telecom engineering standards (e.g., IEEE 1100, ITU-T K.27) for telecom central offices and base stations?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) Less than 5 Ohms (ideally $\le 1$ to 2 Ohms)  
   b) 100 to 200 Ohms  
   c) Exactly 500 Ohms  
   d) Zero Ohms is prohibited

   answer: a — Less than 5 Ohms (ideally $\le 1$ to 2 Ohms)  
   explanation: Telecom grounding standards mandate a very low grounding resistance—typically less than 5 Ohms (and ideally $\le 1\ \Omega$ for major central offices). A low-impedance ground path is essential to dissipate lightning currents, equalize site potentials, and ensure personnel and equipment safety.

320. **What is "Thermal Runaway" in telecom VRLA lead-acid batteries?** *(hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)*  
   a) A destructive self-reinforcing condition where internal battery heat increases charging current absorption, which generates even more internal heat, culminating in battery swelling, melting, or fire  
   b) A fast running athlete carrying a battery  
   c) An overheating cell phone antenna  
   d) A generator cooling fan failure

   answer: a — A destructive self-reinforcing condition where internal battery heat increases charging current absorption, which generates even more internal heat, culminating in battery swelling, melting, or fire  
   explanation: In sealed VRLA batteries, recombination reactions generate heat. In high ambient temperatures with inadequate ventilation or overcharging, internal battery resistance drops, drawing higher current. This generates more heat in a destructive positive feedback loop, leading to cell swelling, melting, or catastrophic fire.

## Topic 17: Scripting for Simulation, Modeling and Configuration of Cellular Systems

321. **In Python-based network automation, what is the core architectural difference between the `paramiko` library and the `netmiko` library?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) `paramiko` is a general-purpose, low-level SSHv2 client library; `netmiko` is built on top of `paramiko` specifically tailored to manage multi-vendor network device CLIs by automatically handling terminal prompts, paging, and configuration modes  
   b) `paramiko` is for Wi-Fi; `netmiko` is for Bluetooth  
   c) `netmiko` only runs on Windows 95  
   d) `paramiko` is written in Java; `netmiko` is written in C++

   answer: a — `paramiko` is a general-purpose, low-level SSHv2 client library; `netmiko` is built on top of `paramiko` specifically tailored to manage multi-vendor network device CLIs by automatically handling terminal prompts, paging, and configuration modes  
   explanation: Paramiko provides foundational low-level SSHv2 channel primitives. Netmiko extends Paramiko by abstracting vendor-specific CLI quirks (Cisco, Huawei, Juniper, Nokia), handling terminal paging (`--More--`), dynamic prompt detection, timing, and enable/config mode transitions.

322. **Which Python library is standardly used for forging, crafting, decoding, and sniffing raw network and telecom protocol packets (including IP, TCP, UDP, SCTP, and GTP)?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) NumPy  
   b) Scapy  
   c) Pandas  
   d) Matplotlib

   answer: b — Scapy  
   explanation: Scapy is an interactive packet manipulation library in Python. It enables engineers to forge, decode, send, and capture packets across a wide range of protocols, stacking layers using the slash (`/`) operator (e.g., `IP()/UDP()/GTP_U_Header()/IP()`), essential for telecom fuzzing and conformance testing.

323. **In Scapy, which operator is overloaded to stack different protocol layers into an encapsulated packet?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) The plus operator (`+`)  
   b) The slash operator (`/`)  
   c) The asterisk operator (`*`)  
   d) The bitwise AND operator (`&`)

   answer: b — The slash operator (`/`)  
   explanation: Scapy overloads the division/slash (`/`) operator to compose protocol stacks. For example, `packet = Ether() / IP(dst="10.0.0.1") / TCP(dport=80) / "Hello"` binds each lower layer to the next higher layer.

324. **What is NS-3 (Network Simulator 3) in telecommunications research and system modeling?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) A discrete-event network simulator written in C++ with Python bindings used to model packet data networks, cellular radio protocols (LTE/5G), and routing algorithms  
   b) A proprietary router operating system from Cisco  
   c) A hardware antenna measurement chamber  
   d) A 3D CAD tool for tower mechanical design

   answer: a — A discrete-event network simulator written in C++ with Python bindings used to model packet data networks, cellular radio protocols (LTE/5G), and routing algorithms  
   explanation: NS-3 is an open-source, discrete-event network simulator widely used in telecommunications research. Its core engine is implemented in C++ (with Python scripting bindings), offering detailed protocol models for Wi-Fi, LTE (LENA module), 5G NR (5G-LENA), and IP routing.

325. **In the NS-3 simulation framework, what does a `Node` object represent?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) A basic computing device abstraction (such as a host, router, eNodeB, or mobile terminal) to which applications, protocol stacks, and network devices are bound  
   b) A physical fiber optic cable  
   c) A line of code in the script  
   d) A graph node for plotting diagrams

   answer: a — A basic computing device abstraction (such as a host, router, eNodeB, or mobile terminal) to which applications, protocol stacks, and network devices are bound  
   explanation: In NS-3, a `Node` represents a foundational computing entity (a computer, router, base station, or UE). Developers install protocol stacks (`InternetStackHelper`), Network Devices (`NetDevice`), and Applications onto Nodes to simulate network topologies.

326. **What is the LENA module in NS-3?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) An open-source LTE/EPC network simulator module within NS-3 developed by CTTC that models LTE radio protocol stacks (PHY, MAC, RLC, PDCP) and core network elements  
   b) An artificial intelligence chatbot  
   c) A battery charging algorithm  
   d) An optical lens cleaner

   answer: a — An open-source LTE/EPC network simulator module within NS-3 developed by CTTC that models LTE radio protocol stacks (PHY, MAC, RLC, PDCP) and core network elements  
   explanation: The LENA (LTE Network Simulator) project in NS-3 models the LTE E-UTRAN (eNodeB and UE protocol stacks including multi-user schedulers like Proportional Fair and Round Robin) and EPC (MME, SGW, PGW), enabling comprehensive cellular performance simulation.

327. **In model-driven telecom network configuration, what is NETCONF (RFC 6241)?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) A network management protocol that provides mechanisms to install, manipulate, and delete configurations on network devices using XML-encoded RPCs over secure transport (SSH/TLS)  
   b) A video conferencing application  
   c) A replacement for cellular radio antennas  
   d) A serial console cable standard

   answer: a — A network management protocol that provides mechanisms to install, manipulate, and delete configurations on network devices using XML-encoded RPCs over secure transport (SSH/TLS)  
   explanation: NETCONF (Network Configuration Protocol, RFC 6241) is an IETF standard that replaces legacy CLI screen scraping with structured, programmatic configuration management, utilizing XML-encoded Remote Procedure Calls (RPCs) over secure SSH.

328. **What data modeling language is standardly used to define the schema and configuration structures manipulated by NETCONF and RESTCONF?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) YANG (RFC 6020 / RFC 7950)  
   b) HTML5  
   c) SQL  
   d) Markdown

   answer: a — YANG (RFC 6020 / RFC 7950)  
   explanation: YANG (Yet Another Next Generation) is the standard data modeling language used to define configuration and state data, notifications, and RPCs for network devices managed via NETCONF and RESTCONF.

329. **What is the fundamental difference between NETCONF and RESTCONF (RFC 8040)?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) NETCONF uses XML over SSH with persistent sessions; RESTCONF uses HTTP methods (GET, POST, PUT, DELETE, PATCH) over HTTPS with JSON or XML data models defined in YANG  
   b) RESTCONF only runs on personal computers  
   c) NETCONF cannot configure IP addresses  
   d) RESTCONF requires an analog modem

   answer: a — NETCONF uses XML over SSH with persistent sessions; RESTCONF uses HTTP methods (GET, POST, PUT, DELETE, PATCH) over HTTPS with JSON or XML data models defined in YANG  
   explanation: RESTCONF provides a RESTful HTTP-based interface to access data defined in YANG schemas using standard HTTP verbs (GET, POST, PUT, PATCH, DELETE) and supporting both JSON and XML encodings over HTTPS, providing a web-friendly alternative to NETCONF's stateful SSH sessions.

330. **Which Python library is widely used to interact programmatically with NETCONF-capable telecom network equipment?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) `ncclient`  
   b) `pygame`  
   c) `tkinter`  
   d) `pillow`

   answer: a — `ncclient`  
   explanation: `ncclient` (Python library for NETCONF clients) simplifies interacting with network devices over NETCONF, allowing Python scripts to retrieve running configs (`get_config`), push XML templates (`edit_config`), and commit changes across multi-vendor equipment.

331. **On a Linux-based telecom core server, which command-line utility is standardly used to capture live packet traces on a specific network interface to a `.pcap` file?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) `tcpdump -i eth0 -w capture.pcap`  
   b) `cat eth0 > capture.pcap`  
   c) `ls -l eth0`  
   d) `ping -c 10 eth0`

   answer: a — `tcpdump -i eth0 -w capture.pcap`  
   explanation: `tcpdump` is the premier command-line packet analyzer for Linux. The syntax `tcpdump -i eth0 -w capture.pcap` captures raw network packets traversing interface `eth0` and saves them in standard PCAP format for inspection in Wireshark.

332. **In Wireshark / TShark, which display filter expression filters exclusively for GTP-U packets on UDP port 2152?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) `gtp` or `udp.port == 2152`  
   b) `tcp.port == 80`  
   c) `icmp`  
   d) `arp`

   answer: a — `gtp` or `udp.port == 2152`  
   explanation: In Wireshark, entering `gtp` or `udp.port == 2152` filters the packet trace to display only GPRS Tunneling Protocol (GTP-U) user-plane traffic flowing across S1-U, S5/S8, or N3 interfaces.

333. **Which Linux command-line tool is designed for active measurement of maximum achievable bandwidth, jitter, and packet loss between two network endpoints over TCP and UDP?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) `iperf3`  
   b) `traceroute`  
   c) `grep`  
   d) `touch`

   answer: a — `iperf3`  
   explanation: `iperf3` is the standard tool for active benchmarking of network throughput. By running a server (`iperf3 -s`) and client (`iperf3 -c <server_ip>`), telecom engineers measure end-to-end TCP/UDP bandwidth, latency, jitter, and packet loss across backhaul links.

334. **In a Bash script running on a Linux gateway, what command extracts only the third column from a comma-separated CSV file containing cell site performance KPIs?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) `awk -F',' '{print $3}' kpi.csv`  
   b) `grep -i '3' kpi.csv`  
   c) `sed 's/3//g' kpi.csv`  
   d) `sort -k3 kpi.csv`

   answer: a — `awk -F',' '{print $3}' kpi.csv`  
   explanation: In AWK, the `-F','` flag sets the field delimiter to a comma, and `{print $3}` extracts and prints the 3rd field/column of each row in `kpi.csv`.

335. **In Linux administration, which automated daemon scheduling table is used to execute recurring telecom maintenance and log backup scripts at scheduled intervals?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) `crontab`  
   b) `systemd-journald`  
   c) `iptables`  
   d) `fstab`

   answer: a — `crontab`  
   explanation: `cron` is the time-based job scheduler in Unix-like operating systems. Engineers configure `crontab` files to schedule automated tasks (e.g., daily 2 AM base station configuration backups, automated log rotation, health checks).

336. **In MATLAB's 5G Toolbox, what does the function `nrWaveformGenerator` perform?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) Generates 3GPP-compliant 5G NR uplink and downlink physical waveforms with customizable subcarrier spacing, bandwidth, and resource grids  
   b) Plays audio music through computer speakers  
   c) Draws mechanical CAD blueprints for cell towers  
   d) Formats computer hard drives

   answer: a — Generates 3GPP-compliant 5G NR uplink and downlink physical waveforms with customizable subcarrier spacing, bandwidth, and resource grids  
   explanation: The MATLAB 5G Toolbox provides `nrWaveformGenerator` to generate fully compliant 3GPP Release 15/16/17 5G New Radio baseband waveforms (SSB, PDSCH, PDCCH, PUSCH) for RF simulation, algorithm verification, and software-defined radio (SDR) transmission.

337. **In Python network automation, what is the role of Jinja2 templating?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) Generating customized device configuration files (Cisco, Huawei, Nokia) dynamically by populating standardized text templates with variables from YAML/JSON data models  
   b) Creating video animations  
   c) Playing online computer games  
   d) Converting Python code to assembly language

   answer: a — Generating customized device configuration files (Cisco, Huawei, Nokia) dynamically by populating standardized text templates with variables from YAML/JSON data models  
   explanation: Jinja2 is a template engine for Python. Network automation scripts combine Jinja2 templates (containing CLI config skeletons with `{{ variable }}` tags) with structured data (YAML/JSON) to automatically generate hundreds of router/base station configs.

338. **In Python scripting with Netmiko, which method sends configuration commands to a network device and automatically enters and exits configuration mode?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) `send_config_set()`  
   b) `send_command()`  
   c) `write_file()`  
   d) `read_channel()`

   answer: a — `send_config_set()`  
   explanation: In Netmiko, `send_config_set()` takes a list of configuration commands, automatically enters global configuration mode (e.g., `configure terminal`), executes each command, checks for errors, and cleanly exits configuration mode. (`send_command()` is used for `show` commands).

339. **What open-source Software-Defined Radio (SDR) software suite implements a complete 3GPP 4G LTE and 5G NSA/SA software stack running on Linux with standard SDR RF frontends (like USRP)?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) srsRAN (formerly srsLTE) and OpenAirInterface (OAI)  
   b) Apache HTTP Server  
   c) WordPress  
   d) VLC Media Player

   answer: a — srsRAN (formerly srsLTE) and OpenAirInterface (OAI)  
   explanation: srsRAN and OpenAirInterface (OAI) are prominent open-source software-defined radio projects that provide complete end-to-end software implementations of 4G LTE and 5G NR (gNodeB, eNodeB, UE, and 5GC/EPC) running on standard PCs with SDR hardware like USRP.

340. **What is Ansible and how is it utilized in telecommunication cloud infrastructure automation?** *(hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)*  
   a) An agentless open-source automation engine utilizing YAML-based Playbooks to configure servers, deploy NFV virtual machines, and manage network device states over SSH  
   b) A word processing application  
   c) An optical fiber cleaver tool  
   d) A diesel generator coolant brand

   answer: a — An agentless open-source automation engine utilizing YAML-based Playbooks to configure servers, deploy NFV virtual machines, and manage network device states over SSH  
   explanation: Ansible is an agentless infrastructure automation and configuration management tool. It uses declarative YAML "Playbooks" and modules over SSH to provision virtualized infrastructure (OpenStack/K8s), configure switches, and automate telecom VNF deployments.


## Topic 18: Basic knowledge about Telecom industry of Bangladesh

341. **Under which statutory legislation was the Bangladesh Telecommunication Regulatory Commission (BTRC) established?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) Bangladesh Telecommunication Act, 2001  
   b) Information and Communication Technology Act, 2006  
   c) Telegraph Act of 1885  
   d) Digital Security Act, 2018

   answer: a — Bangladesh Telecommunication Act, 2001  
   explanation: BTRC (Bangladesh Telecommunication Regulatory Commission) was established on January 31, 2002, as an independent statutory regulatory body under the provisions of the Bangladesh Telecommunication Act, 2001 (Act No. XVIII of 2001).

342. **In which year was the state-owned Bangladesh Telegraph and Telephone Board (BTTB) corporatized and split into BTCL (Bangladesh Telecommunications Company Limited) and BSCCL?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) 2001  
   b) 2008  
   c) 2012  
   d) 2018

   answer: b — 2008  
   explanation: On July 1, 2008, the caretaker government corporatized the state-owned BTTB, reconstituting it into Bangladesh Telecommunications Company Limited (BTCL) as a public limited company, with international submarine cable assets transferred to BSCCL.

343. **What is the dial-in mobile network prefix (National Destination Code) assigned to Teletalk Bangladesh Limited, the state-owned mobile operator?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) 015  
   b) 017  
   c) 018  
   d) 019

   answer: a — 015  
   explanation: In the National Numbering Plan of Bangladesh: Teletalk is assigned `015`, Grameenphone has `017` (and `013`), Robi Axiata has `018` (and `016`), and Banglalink has `019` (and `014`).

344. **Which mobile operator was the first to launch commercial 3G services in Bangladesh in October 2012?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) Teletalk Bangladesh Limited  
   b) Grameenphone  
   c) Robi Axiata  
   d) Banglalink

   answer: a — Teletalk Bangladesh Limited  
   explanation: State-owned operator Teletalk was the first to launch commercial 3G (WCDMA) services experimentally in October 2012 in Dhaka, prior to the general 3G spectrum auction for private operators held by BTRC in September 2013.

345. **Where is the landing station of Bangladesh's first submarine telecommunications cable (SEA-ME-WE 4) located?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) Cox's Bazar (Jhilongja)  
   b) Kuakata, Patuakhali  
   c) Chittagong Port  
   d) Saint Martin's Island

   answer: a — Cox's Bazar (Jhilongja)  
   explanation: Bangladesh joined the South East Asia-Middle East-Western Europe 4 (SEA-ME-WE 4) submarine cable consortium in 2004, and its first landing station was commissioned in May 2006 at Jhilongja, Cox's Bazar.

346. **Where is the landing station of Bangladesh's second submarine cable (SEA-ME-WE 5) situated?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) Kuakata, Patuakhali  
   b) Cox's Bazar  
   c) Mongla, Bagerhat  
   d) Teknaf

   answer: a — Kuakata, Patuakhali  
   explanation: Bangladesh's second submarine cable, SEA-ME-WE 5, was commercially inaugurated in September 2017, landing at Kuakata, Kalapara Upazila in Patuakhali district.

347. **Which state-owned entity manages and operates Bangladesh's international submarine cable landing stations and bandwidth wholesale?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) Bangladesh Submarine Cables PLC (BSC PLC, formerly BSCCL)  
   b) BTCL  
   c) Teletalk  
   d) BTRC

   answer: a — Bangladesh Submarine Cables PLC (BSC PLC, formerly BSCCL)  
   explanation: Bangladesh Submarine Cables PLC (BSC PLC, formerly Bangladesh Submarine Cable Company Limited - BSCCL) is the state-owned enterprise responsible for operating the submarine cable landing stations (SMW-4, SMW-5, and upcoming SMW-6).

348. **On which date was Bangladesh's first geostationary communications satellite, "Bangabandhu Satellite-1" (BS-1), successfully launched into space?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) May 11, 2018 (UTC) / May 12, 2018 (BST)  
   b) March 26, 2017  
   c) December 16, 2018  
   d) January 1, 2019

   answer: a — May 11, 2018 (UTC) / May 12, 2018 (BST)  
   explanation: Bangabandhu Satellite-1 (BS-1) was manufactured by Thales Alenia Space and launched on May 11, 2018 (UTC) aboard a SpaceX Falcon 9 Block 5 rocket from Kennedy Space Center, Florida.

349. **What is the orbital slot position assigned to Bangabandhu Satellite-1 (BS-1) in the geostationary orbit?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) $119.1^\circ$ East longitude  
   b) $83.0^\circ$ East longitude  
   c) $50.0^\circ$ East longitude  
   d) $140.5^\circ$ East longitude

   answer: a — $119.1^\circ$ East longitude  
   explanation: Bangladesh purchased the rights to the orbital slot at $119.1^\circ$ East longitude from Russian satellite company Intersputnik to position Bangabandhu Satellite-1.

350. **Where are the primary and secondary ground control stations of Bangabandhu Satellite-1 located in Bangladesh?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) Primary ground station at Gazipur (Sreepur/Joydebpur) and secondary/backup station at Betbunia, Rangamati  
   b) Savar and Cox's Bazar  
   c) Sylhet and Rajshahi  
   d) Khulna and Barisal

   answer: a — Primary ground station at Gazipur (Sreepur/Joydebpur) and secondary/backup station at Betbunia, Rangamati  
   explanation: The Primary Satellite Ground Control Station is located at Joydebpur (Gazipur), and the secondary/backup Ground Station is situated at Betbunia in Rangamati district (where Bangladesh's historic first satellite earth station was inaugurated by Bangabandhu in 1975).

351. **In the telecommunications regulatory licensing regime of Bangladesh (ILDTS Policy), what does "NTTN" stand for?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) Nationwide Telecommunication Transmission Network  
   b) National Telephone Transport Node  
   c) Network Transmission Terminal Node  
   d) National Telecom Technical Network

   answer: a — Nationwide Telecommunication Transmission Network  
   explanation: NTTN stands for Nationwide Telecommunication Transmission Network. NTTN license holders (such as Fiber@Home, Summit Communications, Bahon, and BTCL) build and maintain nationwide optical fiber transmission backbone infrastructure, leasing capacity to operators.

352. **In the Bangladesh International Long Distance Telecommunication Services (ILDTS) policy, what is the role of an International Gateway (IGW)?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) Routing international incoming and outgoing voice telephone traffic between domestic operators (via ICX) and overseas international carriers  
   b) Providing home Wi-Fi broadband  
   c) Manufacturing SIM cards  
   d) Repairing cell phone screens

   answer: a — Routing international incoming and outgoing voice telephone traffic between domestic operators (via ICX) and overseas international carriers  
   explanation: An International Gateway (IGW) operates switching facilities to route all international voice calls between overseas operators and domestic networks (interfacing domestically with Interconnection Exchanges - ICXs).

353. **In Bangladesh's telecom architecture, what is the function of an Interconnection Exchange (ICX)?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) Providing switching and interconnection for domestic inter-operator voice calls between different Access Network Service (ANS) providers (e.g., between GP, Robi, Teletalk, and BTCL) and interfacing with IGWs  
   b) Storing web pages for faster browsing  
   c) Connecting laptops to wireless printers  
   d) Selling mobile handsets

   answer: a — Providing switching and interconnection for domestic inter-operator voice calls between different Access Network Service (ANS) providers (e.g., between GP, Robi, Teletalk, and BTCL) and interfacing with IGWs  
   explanation: Interconnection Exchanges (ICXs) switch inter-operator domestic calls between different telecom operators and channel international voice calls between ANS providers and IGWs, enforcing billing reconciliation and national call monitoring.

354. **What is the role of an International Internet Gateway (IIG) in Bangladesh?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) Routing international internet IP bandwidth from submarine cables (BSCCL) and International Terrestrial Cables (ITCs) to domestic ISPs and mobile operators  
   b) Dialing overseas telephone numbers  
   c) Managing satellite antennas  
   d) Designing web pages

   answer: a — Routing international internet IP bandwidth from submarine cables (BSCCL) and International Terrestrial Cables (ITCs) to domestic ISPs and mobile operators  
   explanation: IIGs (International Internet Gateways) aggregate international internet data traffic from BSCCL submarine cables and terrestrial cross-border fiber links (ITCs with India), supplying wholesale IP bandwidth to local ISPs and mobile operators.

355. **What is a National Internet Exchange (NIX) in the Bangladesh internet ecosystem?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) A localized routing exchange where domestic ISPs, mobile operators, and content delivery networks (CDNs) peer directly to keep domestic IP traffic local within Bangladesh  
   b) A stock exchange for telecom shares  
   c) An international airport terminal  
   d) A satellite TV dish

   answer: a — A localized routing exchange where domestic ISPs, mobile operators, and content delivery networks (CDNs) peer directly to keep domestic IP traffic local within Bangladesh  
   explanation: National Internet Exchanges (NIXes, like Bangladesh Internet Exchange - BDIX) route local Bangladeshi internet traffic directly between local networks, preventing domestic traffic from traversing international submarine routes, cutting latency and conserving foreign exchange.

356. **In which year was Mobile Number Portability (MNP) officially commercially launched in Bangladesh?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) October 2018  
   b) January 2012  
   c) March 2015  
   d) December 2021

   answer: a — October 2018  
   explanation: Mobile Number Portability (MNP) was commercially launched in Bangladesh on October 1, 2018. Infozillion Teletech BD operates the centralized MNP clearinghouse in Bangladesh.

357. **In the 2022 5G spectrum auction conducted by BTRC, which two primary radio frequency bands were auctioned to mobile operators?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) 2.6 GHz (2600 MHz) and 3.5 GHz (3500 MHz) bands  
   b) 400 MHz and 700 MHz bands  
   c) 10 GHz and 24 GHz bands  
   d) 900 MHz and 1800 MHz bands only

   answer: a — 2.6 GHz (2600 MHz) and 3.5 GHz (3500 MHz) bands  
   explanation: In March 2022, BTRC held a landmark 5G spectrum auction where a total of 190 MHz of spectrum across the 2.6 GHz (Band n41/n38) and 3.5 GHz (Band n78/C-band) frequency bands was acquired by Grameenphone, Robi, Banglalink, and Teletalk.

358. **What is the Emergency National Helpline number launched in Bangladesh to access police, fire service, and ambulance services via any phone?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) 999  
   b) 100  
   c) 911  
   d) 333

   answer: a — 999  
   explanation: The National Emergency Service helpline `999` is a toll-free 24/7 service in Bangladesh allowing citizens to reach police, fire service, and ambulance services from any mobile or fixed phone.

359. **What is the short code `333` designated for in Bangladesh?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) National helpline for government services, social problem redressal, disaster relief, and citizen information (a2i initiative)  
   b) Emergency fire service only  
   c) Traffic police complaints  
   d) SIM card balance inquiry

   answer: a — National helpline for government services, social problem redressal, disaster relief, and citizen information (a2i initiative)  
   explanation: `333` is the national citizen service helpline developed by the Aspire to Innovate (a2i) programme, providing government service information, social grievance reporting, and humanitarian assistance.

360. **In Bangladesh, what is an "ITC" (International Terrestrial Cable) license?** *(hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)*  
   a) A license permitting private operators to import cross-border terrestrial fiber-optic internet bandwidth overland via India, providing redundancy to submarine cables  
   b) A license to manufacture television cables  
   c) A license to dig water drainage canals  
   d) A license for satellite TV broadcasting

   answer: a — A license permitting private operators to import cross-border terrestrial fiber-optic internet bandwidth overland via India, providing redundancy to submarine cables  
   explanation: International Terrestrial Cable (ITC) operators (such as Summit, Fiber@Home, Mango, Novocom) import international IP bandwidth terrestrially via optical fiber across Bangladesh-India border land customs stations, providing critical geographic redundancy during submarine cable cuts.


## Topic 19: Communication skill related topic

361. **Which of the following correctly lists the universally recognized "7 Cs" of effective professional communication?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) Clear, Concise, Concrete, Correct, Coherent, Complete, and Courteous  
   b) Clever, Complex, Casual, Critical, Careful, Central, and Cautious  
   c) Colorful, Creative, Catchy, Cheap, Circular, Closed, and Calculated  
   d) Command, Control, Check, Correct, Continue, Cancel, and Close

   answer: a — Clear, Concise, Concrete, Correct, Coherent, Complete, and Courteous  
   explanation: The 7 Cs of effective communication are: Clear (easily understood), Concise (brief and to the point), Concrete (specific and fact-based), Correct (accurate grammar and facts), Coherent (logical structure), Complete (all necessary info provided), and Courteous (respectful and professional).

362. **In organizational communication theory, what is "Grapevine Communication"?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) Informal, unofficial interpersonal communication and rumor channels that flourish naturally within an organization outside formal administrative hierarchy  
   b) Agricultural reports on fruit farming  
   c) Encrypted fiber-optic network communication  
   d) Formal executive board meetings

   answer: a — Informal, unofficial interpersonal communication and rumor channels that flourish naturally within an organization outside formal administrative hierarchy  
   explanation: The grapevine is the informal, unofficial network of communication inside an organization. It cuts across official organizational chains of command, spreading information rapidly via personal social connections and word-of-mouth.

363. **What does "Kinesics" study in non-verbal communication?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) Communication through body movements, gestures, facial expressions, and posture  
   b) Communication through physical interpersonal distance and personal space  
   c) Communication through voice pitch, volume, and tone  
   d) Written communication via formal letters

   answer: a — Communication through body movements, gestures, facial expressions, and posture  
   explanation: Kinesics is the study of body motion communication, including facial expressions, eye contact (oculesics), gestures, head nods, and physical posture.

364. **What does "Proxemics" refer to in non-verbal communication studies?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) The study of how people use interpersonal physical space and distance in communication  
   b) The study of eye blink rates  
   c) The study of font sizes in emails  
   d) The study of radio signal propagation

   answer: a — The study of how people use interpersonal physical space and distance in communication  
   explanation: Proxemics (coined by Edward T. Hall) explores how humans perceive and use physical space and interpersonal distance (intimate, personal, social, and public space) to convey social meaning and relationships.

365. **What does "Paralanguage" (Vocalics) encompass in verbal and spoken communication?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) Vocal aspects of speech accompanying spoken words, such as tone, pitch, volume, pacing, inflection, and vocal pauses  
   b) Foreign languages spoken through an interpreter  
   c) Programming syntax errors in software  
   d) Sign language for hearing impaired

   answer: a — Vocal aspects of speech accompanying spoken words, such as tone, pitch, volume, pacing, inflection, and vocal pauses  
   explanation: Paralanguage refers to non-lexical vocal qualities—how something is said rather than what is said—including voice inflection, pitch, rate of speech, volume, rhythm, and pauses, which profoundly shape meaning.

366. **What is a "Semantic Barrier" in interpersonal and organizational communication?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) Misunderstandings arising from language differences, jargon, ambiguous words, or conflicting interpretations of symbols between sender and receiver  
   b) Physical noise from a loud diesel generator  
   c) A firewall blocking email servers  
   d) Poor eye vision of the listener

   answer: a — Misunderstandings arising from language differences, jargon, ambiguous words, or conflicting interpretations of symbols between sender and receiver  
   explanation: Semantic barriers occur when sender and receiver attach different meanings to words or technical jargon. In telecom engineering, using dense technical acronyms with non-technical management creates severe semantic misunderstandings.

367. **Which of the following best exemplifies "Active Listening"?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) Focusing completely on the speaker, withholding judgment, observing non-verbal cues, and paraphrasing key points back to confirm understanding  
   b) Waiting impatiently for the speaker to pause so you can interrupt and argue  
   c) Looking at a smartphone while someone is speaking  
   d) Nodding continuously without registering the content

   answer: a — Focusing completely on the speaker, withholding judgment, observing non-verbal cues, and paraphrasing key points back to confirm understanding  
   explanation: Active listening is a structured communication technique requiring full cognitive engagement: maintaining eye contact, suspending premature judgment, acknowledging non-verbal signals, and periodically summarizing or paraphrasing the speaker's thoughts to ensure mutual understanding.

368. **What is the standard purpose of the "Executive Summary" in a technical engineering report?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) A concise synopsis summarizing the report's core purpose, key findings, analysis, and strategic recommendations for busy decision-makers without needing to read the entire report  
   b) A biography of the company chief executive officer  
   c) An itemized invoice of executive travel expenses  
   d) A legal copyright warning notice

   answer: a — A concise synopsis summarizing the report's core purpose, key findings, analysis, and strategic recommendations for busy decision-makers without needing to read the entire report  
   explanation: An Executive Summary provides a high-level overview of a technical report. It synthesizes problem background, methodology, critical empirical findings, and actionable recommendations so that executives can grasp the essential decisions rapidly.

369. **In professional email correspondence, when is it appropriate to place recipients in the "Bcc" (Blind Carbon Copy) field?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) When emailing a large group of external stakeholders where privacy dictates that individual email addresses should not be exposed to other recipients  
   b) When you want every recipient to reply-all to each other  
   c) When the email contains a virus attachment  
   d) When sending an email to yourself only

   answer: a — When emailing a large group of external stakeholders where privacy dictates that individual email addresses should not be exposed to other recipients  
   explanation: Bcc (Blind Carbon Copy) conceals recipient email addresses from other recipients. It is appropriate when broadcasting announcements to large external mailing lists to respect recipient privacy, or to discreetly archive records.

370. **In the communication process model, what is "Feedback"?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) The receiver's verbal or non-verbal reaction transmitted back to the sender, indicating how the original message was interpreted and understood  
   b) High-pitched screeching noise from an audio loudspeaker  
   c) Sending an automated email out-of-office autoreply  
   d) Discarding unread letters into the trash

   answer: a — The receiver's verbal or non-verbal reaction transmitted back to the sender, indicating how the original message was interpreted and understood  
   explanation: Feedback completes the communication loop. It is the message sent by the receiver back to the sender demonstrating whether the message was accurately comprehended, misunderstood, or rejected, enabling the sender to adjust the communication.

371. **What is "Horizontal Communication" (Lateral Communication) within an organization?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) Information exchange between peers, colleagues, or departments operating at the same hierarchical organizational level  
   b) Orders given by the CEO down to junior field technicians  
   c) Grievance petitions submitted by labor unions to the board  
   d) Communication during sleep

   answer: a — Information exchange between peers, colleagues, or departments operating at the same hierarchical organizational level  
   explanation: Horizontal (or lateral) communication occurs across individuals, peers, or functional departments of equal hierarchical standing (e.g., communication between an Assistant Manager Technical and an Assistant Manager IT) to coordinate cross-departmental operations.

372. **Which conflict resolution style (Thomas-Kilmann Model) seeks a win-win solution where both parties work assertively and cooperatively to satisfy all mutual concerns?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) Collaborating  
   b) Competing (Forcing)  
   c) Avoiding  
   d) Accommodating

   answer: a — Collaborating  
   explanation: The Collaborating style (Win-Win) is high in assertiveness and high in cooperation. Both parties explore underlying interests openly to create an integrated solution that fully addresses all mutual concerns.

373. **What is "Downward Communication" in a corporate hierarchy?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) Flow of directives, policies, procedures, job instructions, and performance feedback from senior management down to subordinate employees  
   b) Employees complaining to their supervisors  
   c) Whispering rumors in the hallway  
   d) Sending emails to outside vendors

   answer: a — Flow of directives, policies, procedures, job instructions, and performance feedback from senior management down to subordinate employees  
   explanation: Downward communication flows from higher to lower levels in an administrative hierarchy, conveying operational instructions, company policies, strategic goals, and formal performance reviews.

374. **In technical writing, what is the key characteristic of an objective, professional tone?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) Using precise, evidence-based language supported by measurable data, facts, and logical structure, while avoiding emotional bias or unsubstantiated speculation  
   b) Using humorous jokes in every paragraph  
   c) Writing in angry, demanding language  
   d) Including fictional stories to entertain readers

   answer: a — Using precise, evidence-based language supported by measurable data, facts, and logical structure, while avoiding emotional bias or unsubstantiated speculation  
   explanation: Professional technical writing prioritizes objectivity, accuracy, clarity, and precision. It avoids emotional superlatives, colloquialisms, and unsubstantiated claims, relying on verified data, standards, and logical deduction.

375. **What is the fundamental difference between "Hearing" and "Listening"?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) Hearing is a passive physiological sensory process of perceiving sound waves; listening is an active, conscious cognitive process of interpreting and understanding the meaning of those sounds  
   b) Hearing requires eyes while listening requires ears  
   c) Hearing is only done by machines; listening is done by animals  
   d) There is no distinction

   answer: a — Hearing is a passive physiological sensory process of perceiving sound waves; listening is an active, conscious cognitive process of interpreting and understanding the meaning of those sounds  
   explanation: Hearing is the involuntary, physiological reception of acoustic sound waves by the ear. Listening requires conscious intellectual effort, attention, decoding, and mental evaluation to understand and assign meaning to the received message.

376. **In technical team management, what is a "Post-Mortem" or "After-Action Review" meeting conducted after a major telecom outage?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) A blameless retrospective analysis where engineers examine what occurred, identify root causes, evaluate what went well, and establish preventive actions to avoid recurrence  
   b) A disciplinary hearing to terminate employees  
   c) A celebration party for completing a project  
   d) A medical examination of injured personnel

   answer: a — A blameless retrospective analysis where engineers examine what occurred, identify root causes, evaluate what went well, and establish preventive actions to avoid recurrence  
   explanation: A blameless technical post-mortem reviews an outage or system failure constructively. It documents the timeline, identifies systemic root causes, and develops actionable preventive engineering steps without assigning personal blame.

377. **In public speaking and technical presentations, what is the rule of thumb known as the "10-20-30 Rule" popularized by Guy Kawasaki?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) A presentation should have no more than 10 slides, last no longer than 20 minutes, and contain font no smaller than 30 points  
   b) 10 speakers, 20 minutes each, 30 slides each  
   c) 10 questions, 20 answers, 30 attendees  
   d) $10 cost, 20 pages, 30 days

   answer: a — A presentation should have no more than 10 slides, last no longer than 20 minutes, and contain font no smaller than 30 points  
   explanation: The 10-20-30 rule posits that an effective presentation should contain no more than 10 slides, last no more than 20 minutes, and use a clean font size of at least 30 points to ensure legibility and concise delivery.

378. **What does "Cross-Cultural Communication Barrier" refer to in a multinational telecom environment?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) Miscommunications resulting from differing cultural norms, communication styles, values, and contextual expectations between team members of diverse cultural backgrounds  
   b) Physical electrical barriers around high-voltage equipment  
   c) Language translation software errors on websites  
   d) Customs duties on imported telecommunications equipment

   answer: a — Miscommunications resulting from differing cultural norms, communication styles, values, and contextual expectations between team members of diverse cultural backgrounds  
   explanation: Cross-cultural communication challenges arise when individuals from diverse national or organizational cultures interpret communication cues differently (e.g., high-context vs low-context cultures, direct vs indirect feedback, differing body language conventions).

379. **In professional workplace assertiveness, what distinguishes "Assertive Communication" from "Aggressive Communication"?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) Assertive communication expresses one's needs, boundaries, and opinions honestly and respectfully while valuing the rights of others; aggressive communication imposes opinions by violating, dominating, or humiliating others  
   b) Assertive communication is shouting loudly; aggressive is speaking quietly  
   c) Assertive communication is only used in writing; aggressive is only spoken  
   d) Assertive communication always yields to the other party

   answer: a — Assertive communication expresses one's needs, boundaries, and opinions honestly and respectfully while valuing the rights of others; aggressive communication imposes opinions by violating, dominating, or humiliating others  
   explanation: Assertive communication balances self-respect with respect for others—stating perspectives and boundaries clearly and constructively. Aggressive communication seeks dominance through intimidation, hostility, or ignoring others' rights.

380. **What is the "Terms of Reference" (ToR) section in an official engineering project document?** *(hand-note/english.md/technical-and-professional-communication-skills)*  
   a) A foundational document defining the purpose, scope of work, operational duties, deliverables, and timeline of a technical project or committee  
   b) A dictionary glossary of technical terms  
   c) The manufacturer warranty policy  
   d) A list of employee telephone numbers

   answer: a — A foundational document defining the purpose, scope of work, operational duties, deliverables, and timeline of a technical project or committee  
   explanation: Terms of Reference (ToR) define the scope, objectives, responsibilities, deliverables, resource allocation, and reporting structure for an investigation, committee, or engineering project.


## Topic 20: Aptitude related topic

381. **What is the next number in the sequence: 3, 7, 15, 31, 63, ___?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 95  
   b) 127  
   c) 128  
   d) 126

   answer: b — 127  
   explanation: Each term is obtained by multiplying the previous term by 2 and adding 1: $3 \times 2 + 1 = 7$, $7 \times 2 + 1 = 15$, $15 \times 2 + 1 = 31$, $31 \times 2 + 1 = 63$. Thus, the next term is $63 \times 2 + 1 = 126 + 1 = 127$. (Alternatively, $2^{n+1} - 1$: for $n=6$, $2^7 - 1 = 128 - 1 = 127$).

382. **A transmission engineer tests a cellular link. The link achieves 75 Mbps, which is 25% faster than the legacy link. What was the speed of the legacy link?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 50 Mbps  
   b) 60 Mbps  
   c) 62.5 Mbps  
   d) 55 Mbps

   answer: b — 60 Mbps  
   explanation: Let the legacy speed be $x$. Then $x + 0.25x = 75 \implies 1.25x = 75 \implies x = 75 / 1.25 = 60$ Mbps.

383. **If 6 technicians can install 12 telecom base stations in 8 days, how many days will it take for 4 technicians to install 16 base stations working at the same rate?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 12 days  
   b) 16 days  
   c) 18 days  
   d) 20 days

   answer: b — 16 days  
   explanation: Using the man-days formula: $\frac{M_1 \times D_1}{W_1} = \frac{M_2 \times D_2}{W_2}$. Here $M_1 = 6, D_1 = 8, W_1 = 12$, and $M_2 = 4, W_2 = 16$. Thus: $\frac{6 \times 8}{12} = \frac{48}{12} = 4$. Then $\frac{4 \times D_2}{16} = 4 \implies \frac{D_2}{4} = 4 \implies D_2 = 16$ days.

384. **A train 150 meters long is traveling at a constant speed of 54 km/h. How many seconds will it take to completely pass an optical transmission tower?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 8 seconds  
   b) 10 seconds  
   c) 12 seconds  
   d) 15 seconds

   answer: b — 10 seconds  
   explanation: Speed in m/s: $54 \times \frac{5}{18} = 15$ m/s. The distance to pass a point object (the tower) is the length of the train (150 m). Time $t = \frac{\text{Distance}}{\text{Speed}} = \frac{150}{15} = 10$ seconds.

385. **In a telecom data center, Pipe A can fill a cooling water tank in 4 hours, and Pipe B can empty it in 6 hours. If both pipes are opened simultaneously when the tank is empty, how long will it take to fill the tank?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 10 hours  
   b) 12 hours  
   c) 15 hours  
   d) 24 hours

   answer: b — 12 hours  
   explanation: Net filling rate per hour $= \frac{1}{4} - \frac{1}{6} = \frac{3 - 2}{12} = \frac{1}{12}$ of the tank per hour. Therefore, it will take $\frac{1}{1/12} = 12$ hours to completely fill the tank.

386. **The ratio of the speeds of two microwave data packets is 4:5. If the first packet takes 30 minutes to reach its destination across a simulated network, how long does the second packet take?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 24 minutes  
   b) 25 minutes  
   c) 37.5 minutes  
   d) 20 minutes

   answer: a — 24 minutes  
   explanation: For a constant distance, time is inversely proportional to speed: $\frac{T_1}{T_2} = \frac{S_2}{S_1} = \frac{5}{4}$. Given $T_1 = 30$ minutes: $\frac{30}{T_2} = \frac{5}{4} \implies 5 T_2 = 120 \implies T_2 = 24$ minutes.

387. **An optical fiber drum was purchased for ৳8,000 and sold for ৳9,600. What is the percentage profit?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 16%  
   b) 20%  
   c) 25%  
   d) 15%

   answer: b — 20%  
   explanation: $\text{Profit} = 9600 - 8000 = 1600$. $\text{Percentage Profit} = \left(\frac{1600}{8000}\right) \times 100\% = \frac{1}{5} \times 100\% = 20\%$.

388. **In how many different ways can a team of 4 telecom engineers be selected from a pool of 7 qualified senior engineers?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 28  
   b) 35  
   c) 210  
   d) 840

   answer: b — 35  
   explanation: Number of combinations is given by $\binom{n}{r} = \frac{n!}{r!(n-r)!}$. Here $\binom{7}{4} = \frac{7 \times 6 \times 5 \times 4}{4 \times 3 \times 2 \times 1} = \frac{7 \times 6 \times 5}{6} = 35$.

389. **Two unbiased dice are rolled simultaneously. What is the probability that the sum of the numbers rolled is equal to 8?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 5/36  
   b) 1/6  
   c) 7/36  
   d) 1/9

   answer: a — 5/36  
   explanation: Total possible outcomes $= 6 \times 6 = 36$. Favorable outcomes with sum $= 8$ are: (2,6), (3,5), (4,4), (5,3), (6,2) — total 5 outcomes. Probability $P = \frac{5}{36}$.

390. **A principal amount of ৳10,000 is invested at an annual compound interest rate of 10% compounded annually. What is the total compound interest earned after 2 years?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) ৳2,000  
   b) ৳2,100  
   c) ৳2,200  
   d) ৳1,100

   answer: b — ৳2,100  
   explanation: $A = P(1 + r)^t = 10000(1 + 0.10)^2 = 10000 \times 1.21 = ৳12,100$. Compound Interest $= A - P = 12100 - 10000 = ৳2,100$.

391. **If in a certain code language, "ROUTER" is encoded as "URXWHU", how will "SWITCH" be encoded in that same system?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) VZLWFK  
   b) VYMWFK  
   c) VXKVEJ  
   d) VZLXFK

   answer: a — VZLWFK  
   explanation: Each letter in the word is shifted forward by 3 alphabetical positions (+3 shift): R(+3)->U, O(+3)->R, U(+3)->X, T(+3)->W, E(+3)->H, R(+3)->U. Applying the same rule to "SWITCH": S(+3)->V, W(+3)->Z, I(+3)->L, T(+3)->W, C(+3)->F, H(+3)->K. Thus, the encoded word is VZLWFK.

392. **Pointing to a photograph of a telecom executive, Rahim says: "His mother is the only daughter of my mother." How is Rahim related to the executive in the photograph?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) Father  
   b) Maternal Uncle  
   c) Brother  
   d) Grandfather

   answer: b — Maternal Uncle  
   explanation: "The only daughter of my mother" is Rahim's sister. The executive's mother is Rahim's sister. Therefore, Rahim is the maternal uncle (মামা) of the person in the photograph.

393. **A field surveyor walks 20 meters North, then turns right and walks 30 meters East, then turns right again and walks 20 meters South. How far and in which direction is the surveyor from the original starting point?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 30 meters East  
   b) 30 meters West  
   c) 20 meters North  
   d) 50 meters East

   answer: a — 30 meters East  
   explanation: Walking 20 m North and later 20 m South cancels out the North-South displacement ($+20 - 20 = 0$). The only net displacement is 30 meters due East.

394. **Given the statements "All cell towers are antennas" and "Some antennas are amplifiers", which conclusion logically follows?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) Some cell towers are amplifiers  
   b) Some amplifiers are antennas  
   c) All amplifiers are cell towers  
   d) No antenna is an amplifier

   answer: b — Some amplifiers are antennas  
   explanation: From statement 2 ("Some antennas are amplifiers"), conversion directly yields "Some amplifiers are antennas". There is no guaranteed overlap between cell towers and amplifiers from the premises.

395. **Find the odd one out among the following numbers: 27, 64, 125, 216, 343, 512, 720.** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 216  
   b) 343  
   c) 720  
   d) 125

   answer: c — 720  
   explanation: All numbers in the list are perfect cubes: $27 = 3^3$, $64 = 4^3$, $125 = 5^3$, $216 = 6^3$, $343 = 7^3$, $512 = 8^3$. However, $720$ is not a cube ($9^3 = 729$). Thus, 720 is the odd one out.

396. **The average age of a team of 5 telecom maintenance engineers is 28 years. If the age of the senior lead engineer is included, the average age increases to 30 years. What is the age of the senior lead engineer?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 38 years  
   b) 40 years  
   c) 42 years  
   d) 36 years

   answer: b — 40 years  
   explanation: Total age of 5 engineers $= 5 \times 28 = 140$ years. Total age of 6 engineers $= 6 \times 30 = 180$ years. Age of the lead engineer $= 180 - 140 = 40$ years.

397. **If a battery backup runtime of a cell site is inversely proportional to the power load drawn, and the battery provides 6 hours of backup at a load of 1.2 kW, what will be the runtime if the load increases to 1.8 kW?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 3.5 hours  
   b) 4.0 hours  
   c) 4.5 hours  
   d) 5.0 hours

   answer: b — 4.0 hours  
   explanation: Since runtime is inversely proportional to load: $\text{Load}_1 \times \text{Time}_1 = \text{Load}_2 \times \text{Time}_2$. Here $1.2 \times 6 = 1.8 \times T_2 \implies 7.2 = 1.8 T_2 \implies T_2 = \frac{7.2}{1.8} = 4.0$ hours.

398. **In a group of 100 telecom candidates, 65 know Python, 45 know Linux, and 20 know both Python and Linux. How many candidates know neither Python nor Linux?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 10  
   b) 15  
   c) 20  
   d) 5

   answer: a — 10  
   explanation: Using the principle of inclusion-exclusion: $n(P \cup L) = n(P) + n(L) - n(P \cap L) = 65 + 45 - 20 = 90$. Candidates knowing neither $= 100 - 90 = 10$.

399. **A clock shows the time as 3:30. What is the angle between the hour hand and the minute hand?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 60 degrees  
   b) 75 degrees  
   c) 85 degrees  
   d) 90 degrees

   answer: b — 75 degrees  
   explanation: Angle formula is $\theta = |30H - 5.5M|$. For $H = 3$ and $M = 30$: $\theta = |30(3) - 5.5(30)| = |90 - 165| = |-75| = 75^\circ$.

400. **In a survey of transmission reliability, two independent microwave links have failure probabilities of 0.05 and 0.02 during a storm. What is the probability that at least one of the links remains operational?** *(hand-note/math.md/quantitative-and-analytical-aptitude)*  
   a) 0.999  
   b) 0.930  
   c) 0.980  
   d) 0.950

   answer: a — 0.999  
   explanation: Both links fail simultaneously with probability $P(\text{both fail}) = 0.05 \times 0.02 = 0.0010$. The probability that at least one link remains operational is $1 - P(\text{both fail}) = 1 - 0.001 = 0.999$ (99.9% link availability).
