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

1. What multiple access technique was fundamentally used in first-generation (1G) analog cellular systems such as AMPS and TACS? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) Time Division Multiple Access (TDMA)
B) Frequency Division Multiple Access (FDMA)
C) Code Division Multiple Access (CDMA)
D) Orthogonal Frequency Division Multiple Access (OFDMA)
**Answer: B**
*Explanation: First-generation (1G) cellular networks used analog FM modulation combined with Frequency Division Multiple Access (FDMA), where each voice call was allocated a dedicated, distinct frequency channel during the call.*

2. In GSM (2G) cellular communication, what digital modulation scheme is employed over the radio path to achieve constant envelope and high spectral efficiency? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) Quadrature Phase Shift Keying (QPSK)
B) Gaussian Minimum Shift Keying (GMSK)
C) 16-Quadrature Amplitude Modulation (16-QAM)
D) Binary Phase Shift Keying (BPSK)
**Answer: B**
*Explanation: GSM utilizes Gaussian Minimum Shift Keying (GMSK) with a BT product of 0.3. GMSK is a continuous-phase frequency shift keying technique that provides a constant envelope, allowing non-linear Class-C power amplifiers to be used efficiently without severe spectral regrowth.*

3. In UMTS (3G) cellular systems based on WCDMA, what is the standardized chip rate across the 5 MHz radio channel? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) 1.2288 Mcps
B) 3.84 Mcps
C) 7.68 Mcps
D) 15.36 Mcps
**Answer: B**
*Explanation: 3GPP WCDMA (UMTS) specifies a nominal channel bandwidth of 5 MHz and a standard chip rate of 3.84 Mcps (Mega chips per second). cdmaOne/CDMA2000 1x uses 1.2288 Mcps.*

4. Which channel multiple access scheme is used in the downlink and uplink of 4G LTE radio transmission, respectively? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) OFDMA in downlink and SC-FDMA in uplink
B) SC-FDMA in downlink and OFDMA in uplink
C) CDMA in downlink and TDMA in uplink
D) OFDMA in both downlink and uplink
**Answer: A**
*Explanation: LTE uses OFDMA (Orthogonal Frequency Division Multiple Access) on the downlink for multipath immunity and spectral efficiency, and SC-FDMA (Single-Carrier FDMA, also known as DFT-spread OFDM) on the uplink to maintain a low Peak-to-Average Power Ratio (PAPR), saving UE battery life.*

5. What is the fundamental subcarrier spacing (SCS) defined for standard 4G LTE systems? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) 7.5 kHz
B) 15 kHz
C) 30 kHz
D) 60 kHz
**Answer: B**
*Explanation: LTE uses a fixed subcarrier spacing of 15 kHz (with a 7.5 kHz option reserved specifically for MBSFN broadcast). Each Resource Block (RB) consists of 12 consecutive subcarriers over 1 time slot (0.5 ms), spanning a bandwidth of 180 kHz.*

6. In 5G New Radio (NR), subcarrier spacing is flexible and scalable according to the numerology parameter $\mu$ via which formula? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) $\Delta f = 15 \times \mu$ kHz
B) $\Delta f = 15 \times 2^\mu$ kHz
C) $\Delta f = 15 \times 2^{(\mu - 1)}$ kHz
D) $\Delta f = 30 \times 2^\mu$ kHz
**Answer: B**
*Explanation: 3GPP Release 15 defines 5G NR numerology as $\Delta f = 15 \times 2^\mu$ kHz, where $\mu = 0$ gives 15 kHz, $\mu = 1$ gives 30 kHz, $\mu = 2$ gives 60 kHz, $\mu = 3$ gives 120 kHz, and $\mu = 4$ gives 240 kHz.*

7. Under 3GPP 5G specifications, Frequency Range 1 (FR1) is designated as: (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) 410 MHz to 7.125 GHz (Sub-7 GHz)
B) 24.25 GHz to 52.6 GHz (mmWave)
C) 800 MHz to 2600 MHz only
D) 52.6 GHz to 71 GHz
**Answer: A**
*Explanation: 3GPP defines FR1 (commonly referred to as Sub-6 GHz or Sub-7 GHz) from 410 MHz to 7125 MHz. FR2 covers the millimeter-wave (mmWave) bands from 24.25 GHz to 52.6 GHz (extended up to 71 GHz in Rel-17).*

8. In UMTS WCDMA, what type of handover allows the mobile terminal to simultaneously maintain radio links with multiple base stations belonging to different NodeBs? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) Hard handover
B) Soft handover
C) Softer handover
D) Inter-RAT handover
**Answer: B**
*Explanation: Soft handover occurs when the mobile station communicates simultaneously with two or more base stations (different NodeBs) on the same frequency. Softer handover occurs when the links are between different sectors of the same NodeB.*

9. Why does 4G LTE NOT support soft handover, relying strictly on hard handover? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) LTE does not have a Radio Network Controller (RNC); baseband scheduling is distributed exclusively at the eNodeB
B) LTE is an analog cellular system
C) LTE does not support IP packets
D) LTE frequencies are too high to penetrate walls
**Answer: A**
*Explanation: LTE features a flattened RAN architecture without an RNC. Because scheduling and hybrid ARQ (HARQ) are handled locally and independently inside each eNodeB, macro-diversity combining of data across multiple eNodeBs is impractical, making hard handover (break-before-make) standard.*

10. What is the maximum channel bandwidth supported by a single component carrier in 4G LTE-Advanced without Carrier Aggregation? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) 5 MHz
B) 10 MHz
C) 20 MHz
D) 100 MHz
**Answer: C**
*Explanation: In 4G LTE (Rel-8/9/10), the maximum bandwidth of a single component carrier is 20 MHz (containing 100 Resource Blocks). Carrier Aggregation (CA) allows combining up to 5 component carriers in LTE-A to reach 100 MHz.*

11. What is the maximum theoretical channel bandwidth of a single component carrier in 5G NR FR1 and FR2, respectively? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) 20 MHz in FR1 and 100 MHz in FR2
B) 100 MHz in FR1 and 400 MHz in FR2
C) 50 MHz in FR1 and 200 MHz in FR2
D) 200 MHz in FR1 and 800 MHz in FR2
**Answer: B**
*Explanation: According to 3GPP specifications, the maximum contiguous carrier bandwidth for 5G NR is 100 MHz in FR1 (Sub-7 GHz) and 400 MHz in FR2 (mmWave).*

12. In GSM 2G, a single TDMA frame consists of how many time slots and has what total duration? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) 4 time slots, 2.308 ms
B) 8 time slots, 4.615 ms
C) 16 time slots, 10.0 ms
D) 8 time slots, 10.0 ms
**Answer: B**
*Explanation: A GSM TDMA frame comprises 8 physical time slots (numbered TS0 to TS7), each lasting 0.577 ms (156.25 bit periods), resulting in a total frame duration of $8 \times 0.577 \approx 4.615$ ms.*

13. What is the primary purpose of the Cyclic Prefix (CP) inserted in OFDM transmissions? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) To increase the peak transmitted power of the carrier
B) To eliminate Inter-Symbol Interference (ISI) caused by multipath delay spread and maintain subcarrier orthogonality
C) To encrypt the payload data at the physical layer
D) To synchronize GPS clock pulses across towers
**Answer: B**
*Explanation: The Cyclic Prefix copies the end of an OFDM symbol and prepends it to the beginning. As long as the channel's multipath delay spread is shorter than the CP length, ISI is completely avoided and orthogonality among subcarriers is preserved.*

14. In 4G LTE, how many consecutive OFDM symbols are contained in a standard 0.5 ms slot when using a normal Cyclic Prefix? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) 6 symbols
B) 7 symbols
C) 12 symbols
D) 14 symbols
**Answer: B**
*Explanation: Under a normal Cyclic Prefix, an LTE slot (0.5 ms) contains 7 OFDM symbols. A subframe (1.0 ms) consists of 2 slots, containing 14 OFDM symbols. With an extended CP (used in high-delay environments), a slot contains 6 symbols (12 per subframe).*

15. What is the fundamental physical unit of resource allocation scheduled by the LTE MAC layer over a 1 ms subframe? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) Resource Element (RE)
B) Physical Resource Block (PRB) pair
C) Frame
D) Slot
**Answer: B**
*Explanation: A Resource Element (RE) is 1 subcarrier by 1 OFDM symbol. A Resource Block (RB) is 12 subcarriers over 1 slot (0.5 ms). The minimum schedulable transmission time interval (TTI = 1 ms) corresponds to a PRB pair (12 subcarriers $\times$ 14 OFDM symbols = 168 REs).*

16. What key technological advance enables Massive MIMO in 5G NR to focus radio signals toward individual users while suppressing interference? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) Analog frequency demodulation
B) 3D Digital Beamforming
C) Manchester line coding
D) Circuit switching
**Answer: B**
*Explanation: Massive MIMO employs large antenna arrays (e.g., 64T64R) and advanced digital signal processing algorithms to perform 3D beamforming, creating sharp, steerable directive beams toward specific active UEs in azimuth and elevation.*

17. Which duplexing method uses separate, distinct frequency bands for uplink and downlink communications? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) Time Division Duplex (TDD)
B) Frequency Division Duplex (FDD)
C) Spatial Division Duplex (SDD)
D) Code Division Duplex (CDD)
**Answer: B**
*Explanation: Frequency Division Duplex (FDD) assigns paired, symmetric frequency spectrum bands separated by a duplex gap for simultaneous uplink and downlink transmission. TDD uses a single frequency band, alternating uplink and downlink in time.*

18. In cellular network engineering, what is the Primary Synchronization Signal (PSS) and Secondary Synchronization Signal (SSS) primarily used for in LTE and 5G? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) Authenticating the subscriber's SIM card
B) Radio frame timing acquisition, frequency synchronization, and Physical Cell ID (PCI) detection
C) Encrypting voice packets over the air interface
D) Requesting IP address assignment from DHCP
**Answer: B**
*Explanation: During cell search, the UE first detects the PSS (giving slot timing and physical layer cell identity within the group, 0-2) and then SSS (giving frame timing and physical cell identity group, 0-167), allowing calculation of the Physical Cell ID: $\text{PCI} = 3 \times N_{ID}^{(1)} + N_{ID}^{(2)}$ (total 504 PCIs in LTE).*

19. Which 3GPP release officially introduced the initial non-standalone (NSA) and standalone (SA) 5G New Radio (NR) specifications? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) Release 12
B) Release 14
C) Release 15
D) Release 17
**Answer: C**
*Explanation: 3GPP Release 15 (frozen in 2018) was the milestone specification that officially defined 5G New Radio, including NSA (Option 3x) and SA (Option 2) architectures.*

20. What is the peak spectral efficiency advantage of 256-QAM modulation compared to 64-QAM modulation in cellular downlink? (hand-note/computer-networks.md/cellular-networks-generations-2g-3g-4g-5g)
A) 256-QAM transmits 8 bits per symbol versus 6 bits per symbol in 64-QAM (33.3% increase)
B) 256-QAM transmits 16 bits per symbol versus 8 bits per symbol in 64-QAM (100% increase)
C) 256-QAM transmits 4 bits per symbol versus 2 bits per symbol in 64-QAM
D) 256-QAM transmits 10 bits per symbol versus 6 bits per symbol in 64-QAM
**Answer: A**
*Explanation: The number of bits carried per modulation symbol is $\log_2(M)$. For 64-QAM ($2^6$), each symbol carries 6 bits. For 256-QAM ($2^8$), each symbol carries 8 bits. Thus, $(8-6)/6 = 33.33\%$ higher peak theoretical data rate under excellent radio conditions (high SINR).*


## Topic 02: Telecom Basics

21. According to the Nyquist Sampling Theorem, to avoid aliasing when digitizing an analog telephone signal band-limited to 4 kHz, what must be the minimum sampling rate? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) 4,000 samples/second
B) 8,000 samples/second
C) 16,000 samples/second
D) 32,000 samples/second
**Answer: B**
*Explanation: Nyquist theorem dictates that the minimum sampling frequency must be at least twice the maximum signal frequency: $f_s \ge 2 \times f_{max} = 2 \times 4000 = 8000$ samples/sec (sampling period $T_s = 125\ \mu\text{s}$).*

22. What is the bit rate of a standard Digital Signal 0 (DS0) voice channel in telecommunications? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) 32 kbps
B) 56 kbps
C) 64 kbps
D) 128 kbps
**Answer: C**
*Explanation: A standard telephone voice signal sampled at 8,000 samples/sec with 8 bits per sample via Pulse Code Modulation (PCM) yields $8,000 \times 8 = 64,000$ bps = 64 kbps. This 64 kbps channel is designated as DS0.*

23. Which non-linear companding logarithmic curve is standardized by ITU-T (Recommendation G.711) for PCM systems in Europe and Bangladesh? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) $\mu$-law ($A = 87.6$)
B) A-law ($A = 87.6$)
C) $\mu$-law ($\mu = 255$)
D) Linear uniform quantization
**Answer: B**
*Explanation: ITU-T G.711 specifies two standard companding algorithms: A-law ($A = 87.6$), used throughout Europe, Bangladesh, and most of the world; and $\mu$-law ($\mu = 255$), used primarily in North America and Japan.*

24. A standard European E1 transmission line consists of how many 64 kbps channels and provides what aggregate gross data rate? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) 24 channels, 1.544 Mbps
B) 30 channels, 1.920 Mbps
C) 32 channels, 2.048 Mbps
D) 64 channels, 4.096 Mbps
**Answer: C**
*Explanation: An E1 frame consists of 32 time slots of 8 bits each, sampled at 8,000 frames/sec: $32 \times 8 \times 8,000 = 2.048$ Mbps. Time slot 0 (TS0) is used for frame alignment/synchronization, and TS16 is used for Common Channel Signaling (CCS), leaving 30 channels for user traffic.*

25. In an E1 framing structure, which time slots are dedicated to frame synchronization and signaling, respectively? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) TS0 for synchronization and TS16 for signaling
B) TS1 for synchronization and TS31 for signaling
C) TS15 for synchronization and TS16 for signaling
D) TS0 for signaling and TS31 for synchronization
**Answer: A**
*Explanation: In ITU-T G.704 E1 framing, Time Slot 0 (TS0) carries the Frame Alignment Word (FAW) and CRC-4 checks, while Time Slot 16 (TS16) carries signaling (CAS or CCS/SS7/ISDN PRI).*

26. What is the channel capacity of a noiseless channel having a bandwidth of 4 kHz transmitting a multi-level signal with 16 distinct signal levels according to Nyquist's formula? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) 16 kbps
B) 32 kbps
C) 64 kbps
D) 128 kbps
**Answer: B**
*Explanation: Nyquist noiseless capacity formula is $C = 2B \log_2(M)$. Here $B = 4000$ Hz, $M = 16$. Thus, $C = 2 \times 4000 \times \log_2(16) = 8000 \times 4 = 32,000$ bps = 32 kbps.*

27. If an AWGN channel has a bandwidth of 3 kHz and a Signal-to-Noise Ratio (SNR) of 31 (approx 15 dB), what is the theoretical maximum Shannon capacity? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) 9 kbps
B) 15 kbps
C) 30 kbps
D) 45 kbps
**Answer: B**
*Explanation: Shannon capacity theorem states $C = B \log_2(1 + \text{SNR})$. Given $B = 3000$ Hz and $\text{SNR} = 31$, $C = 3000 \times \log_2(1 + 31) = 3000 \times \log_2(32) = 3000 \times 5 = 15,000$ bps = 15 kbps.*

28. In telecom transmission calculations, an absolute power level of 0 dBm corresponds to: (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) 0 Watts
B) 1 milliWatt (mW)
C) 1 Watt (W)
D) 10 milliWatts (mW)
**Answer: B**
*Explanation: dBm is decibels referenced to 1 milliwatt: $P(\text{dBm}) = 10 \log_{10}(P / 1\text{ mW})$. When $P = 1\text{ mW}$, $10 \log_{10}(1) = 0\text{ dBm}$.*

29. If a transmitter outputs 10 Watts of RF power, what is this power represented in dBm? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) 10 dBm
B) 30 dBm
C) 40 dBm
D) 70 dBm
**Answer: C**
*Explanation: $10\text{ W} = 10,000\text{ mW}$. $P(\text{dBm}) = 10 \log_{10}(10,000) = 10 \times 4 = 40\text{ dBm}$.*

30. In telecommunications traffic engineering, one "Erlang" represents: (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) 1 call per second
B) Continuous occupancy of one voice circuit for one hour (3600 call-seconds)
C) 100 calls per day
D) 1 kilobit per second of voice data
**Answer: B**
*Explanation: An Erlang is a dimensionless unit of telecommunications traffic intensity. One Erlang corresponds to the continuous occupation of one transmission channel for an entire hour (i.e., 3,600 call-seconds or 60 call-minutes per hour).*

31. If a telecom switch receives 1,200 calls during the busy hour, and each call has an average holding duration of 3 minutes, what is the carried traffic in Erlangs? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) 36 Erlangs
B) 60 Erlangs
C) 120 Erlangs
D) 360 Erlangs
**Answer: B**
*Explanation: Traffic intensity $A = \lambda \times H$, where $\lambda$ is arrival rate (1200 calls/hour) and $H$ is average holding time ($3/60 = 0.05$ hours). Thus, $A = 1200 \times 0.05 = 60$ Erlangs.*

32. The Erlang-B formula is strictly used for dimensioning circuits under which operational assumption? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) Blocked calls are held in a waiting queue until a circuit becomes free
B) Blocked calls are immediately cleared (lost) from the system without queuing
C) Infinite call retries without delay
D) Call holding times follow a deterministic constant distribution
**Answer: B**
*Explanation: The Erlang-B model assumes "Blocked Calls Cleared" (BCC)—calls arriving when all channels are occupied are immediately dropped without queuing. Erlang-C assumes "Blocked Calls Delayed" (BCD), where blocked calls wait in a FIFO queue.*

33. What is the fundamental difference between Circuit Switching and Packet Switching? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) Circuit switching reserves dedicated end-to-end bandwidth for the entire session duration, whereas packet switching shares transmission capacity dynamically on demand
B) Circuit switching operates only over optical fibers
C) Packet switching cannot handle digital data
D) Circuit switching provides variable packet latency and out-of-order delivery
**Answer: A**
*Explanation: Circuit switching sets up a dedicated, static physical circuit between sender and receiver with guaranteed bandwidth and minimal jitter. Packet switching breaks messages into discrete packets that share transmission links dynamically via statistical multiplexing.*

34. In Synchronous Digital Hierarchy (SDH), what is the basic fundamental transmission bit rate of an STM-1 (Synchronous Transport Module level 1) frame? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) 51.84 Mbps
B) 155.52 Mbps
C) 622.08 Mbps
D) 2488.32 Mbps
**Answer: B**
*Explanation: In ITU-T SDH, STM-1 is the fundamental transmission module with a bit rate of 155.52 Mbps (consisting of a $9 \times 270$ byte matrix repeated every 125 $\mu$s). STM-4 is 622.08 Mbps, STM-16 is 2488.32 Mbps (~2.5 Gbps), and STM-64 is 9953.28 Mbps (~10 Gbps).*

35. In Plesiochronous Digital Hierarchy (PDH), what phenomenon occurs when multiplexing bit streams from distinct clocks, requiring bit stuffing (justification)? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) Jitter and clock frequency drift between nearly synchronous network elements
B) Absolute phase locking
C) Multipath fading
D) Total internal reflection
**Answer: A**
*Explanation: "Plesiochronous" means nearly synchronous. In PDH, each tributary operates with a slightly different independent clock oscillator; bit stuffing (justification) is required to adjust bit rates before time-division multiplexing into higher hierarchical levels.*

36. In telephone networks, what signaling protocol family is universally used for out-of-band call setup, routing, and database queries in legacy PSTN and 2G/3G core? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) Signaling System No. 7 (SS7)
B) Simple Mail Transfer Protocol (SMTP)
C) Address Resolution Protocol (ARP)
D) Telnet
**Answer: A**
*Explanation: Signaling System No. 7 (SS7) is the standard ITU-T Common Channel Signaling (CCS) protocol suite that performs out-of-band call setup, tear down, billing, SMS, and mobility queries (MAP) across telecom networks.*

37. Which SS7 protocol layer is responsible for telephone call establishment, management, and release over the circuit-switched PSTN? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) MTP1 (Message Transfer Part 1)
B) ISUP (ISDN User Part)
C) TCAP (Transaction Capabilities Application Part)
D) SCCP (Signaling Connection Control Part)
**Answer: B**
*Explanation: ISUP (ISDN User Part) provides signaling functions required to set up, manage, and release trunk circuits that carry voice and data calls over circuit-switched networks. TCAP handles non-circuit database queries (like HLR queries).*

38. What is the Grade of Service (GoS) in telecommunications network design? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) The ratio of voice call volume to data call volume
B) The probability that an attempted call will be blocked or delayed during the busy hour
C) The physical diameter of copper cable pairs
D) The maximum battery autonomy time in an exchange
**Answer: B**
*Explanation: Grade of Service (GoS) is a metric expressing the probability that a call will be blocked (in loss systems, e.g., $P_b = 0.01$ or 1% blocking) or experience a delay exceeding a specific threshold (in queuing systems) during the busy hour.*

39. In optical fiber communications, what physical phenomenon causes different spectral components of an optical pulse to travel at different velocities along a single-mode fiber? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) Modal dispersion
B) Chromatic dispersion
C) Rayleigh scattering
D) Raman amplification
**Answer: B**
*Explanation: Chromatic dispersion occurs because the refractive index of optical glass varies with wavelength (material dispersion) and light confinement depends on wavelength (waveguide dispersion), causing different wavelength components of an optical pulse to arrive at slightly different times.*

40. What is the fundamental optical attenuation loss typically achieved at the 1550 nm transmission window in standard single-mode optical fiber (ITU-T G.652)? (hand-note/computer-networks.md/telecom-basics-switching-transmission-multiplexing)
A) ~3.0 dB/km
B) ~0.2 dB/km
C) ~0.8 dB/km
D) ~0.02 dB/km
**Answer: B**
*Explanation: Standard silica single-mode fiber exhibits its minimum theoretical attenuation loss of approximately 0.18 to 0.22 dB/km in the 1550 nm C-band window, which is why long-haul DWDM and telecom transmission systems operate at 1550 nm.*


## Topic 03: Radio Communication Basics

41. In free-space radio propagation, according to the Friis transmission equation, how does received power ($P_r$) scale with distance ($d$)? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) Inversely proportional to distance ($P_r \propto 1/d$)
B) Inversely proportional to the square of distance ($P_r \propto 1/d^2$)
C) Inversely proportional to the fourth power of distance ($P_r \propto 1/d^4$)
D) Linearly proportional to distance ($P_r \propto d$)
**Answer: B**
*Explanation: The Friis transmission formula is $P_r = P_t G_t G_r \left(\frac{\lambda}{4\pi d}\right)^2$. Thus, received power in unobstructed free space is inversely proportional to the square of the distance ($1/d^2$). In terrestrial mobile environments with ground reflection, it typically decays as $1/d^3$ to $1/d^4$.*

42. What is the Free Space Path Loss (FSPL in dB) formula for a link of distance $d$ in kilometers and carrier frequency $f$ in megahertz? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) $\text{FSPL(dB)} = 20\log_{10}(d) + 20\log_{10}(f) + 32.44$
B) $\text{FSPL(dB)} = 10\log_{10}(d) + 10\log_{10}(f) + 32.44$
C) $\text{FSPL(dB)} = 20\log_{10}(d) + 10\log_{10}(f) - 147.55$
D) $\text{FSPL(dB)} = 40\log_{10}(d) + 20\log_{10}(f) + 20$
**Answer: A**
*Explanation: The standard free-space path loss formula is $\text{FSPL(dB)} = 20\log_{10}(d\text{ [km]}) + 20\log_{10}(f\text{ [MHz]}) + 32.44$. Doubling either the distance or the frequency adds 6.02 dB of path loss.*

43. Which radio propagation mechanism dominates when an electromagnetic wavefront encounters an obstruction whose physical dimensions are much larger than the wavelength, such as the Earth's surface or large buildings? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) Diffraction
B) Reflection
C) Scattering
D) Refraction
**Answer: B**
*Explanation: Reflection occurs when a propagating radio wave impinges upon an object that has very large dimensions compared to the wavelength (e.g., ground surface, water bodies, walls). Diffraction occurs at sharp obstacle edges, and scattering occurs when the object dimensions are comparable to or smaller than $\lambda$.*

44. Which statistical fading distribution accurately models small-scale multipath fading in a wireless environment where NO dominant Line-of-Sight (LOS) path exists? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) Rician fading
B) Rayleigh fading
C) Nakagami-q fading
D) Log-normal fading
**Answer: B**
*Explanation: When there is no dominant Line-of-Sight (LOS) path between transmitter and receiver and the received signal consists of many scattered multipath waves, the envelope of the received signal follows a Rayleigh distribution. When a strong direct LOS component is present, it follows a Rician distribution.*

45. In Rician fading, what does the Rician K-factor represent? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) The ratio of carrier frequency to channel bandwidth
B) The ratio of power in the dominant specular Line-of-Sight path to the diffuse scattered multipath power
C) The ratio of antenna height to tower radius
D) The thermal noise power spectral density
**Answer: B**
*Explanation: The Rician $K$-factor is defined as the ratio of the power in the dominant Line-of-Sight component ($s^2$) to the total power in the scattered/diffuse multipath components ($2\sigma^2$): $K = s^2 / (2\sigma^2)$. As $K \to 0$, Rician fading degrades to Rayleigh fading.*

46. What percentage of the first Fresnel zone must remain completely unobstructed by terrain or obstacles to achieve essentially free-space propagation in point-to-point microwave links? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) At least 20%
B) At least 60%
C) Exactly 100%
D) At least 95%
**Answer: B**
*Explanation: In microwave line-of-sight path design, standard engineering practice requires that at least 60% of the first Fresnel zone radius ($0.6 F_1$) be kept completely free of any terrain, foliage, or structural obstructions to avoid significant diffraction loss.*

47. What is the theoretical gain of an ideal half-wave ($\lambda/2$) dipole antenna over a theoretical isotropic radiator? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) 0 dBi
B) 2.15 dBi
C) 3.0 dBi
D) 6.0 dBi
**Answer: B**
*Explanation: A theoretical half-wave dipole has a directive gain of 1.64 relative to an isotropic radiator: $G = 10 \log_{10}(1.64) = 2.15$ dBi. Therefore, an antenna gain expressed in dBd is related to dBi by: $G(\text{dBi}) = G(\text{dBd}) + 2.15$.*

48. A Voltage Standing Wave Ratio (VSWR) of 1.0:1 on a transmission line feeding a cellular base station antenna indicates: (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) Complete reflection of RF power back into the transmitter
B) A perfect theoretical impedance match with zero reflected power (Return Loss = $\infty$ dB)
C) A completely broken or shorted transmission line
D) High insertion loss of 3 dB
**Answer: B**
*Explanation: A VSWR of 1.0:1 represents a perfect characteristic impedance match ($Z_L = Z_0$). The reflection coefficient $\Gamma = 0$, meaning 100% of the forward power is delivered to the antenna and zero power is reflected back.*

49. If an antenna transmission line has a reflection coefficient magnitude $|\Gamma| = 0.2$, what is the Voltage Standing Wave Ratio (VSWR)? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) 1.2:1
B) 1.5:1
C) 2.0:1
D) 4.0:1
**Answer: B**
*Explanation: $\text{VSWR} = \frac{1 + |\Gamma|}{1 - |\Gamma|} = \frac{1 + 0.2}{1 - 0.2} = \frac{1.2}{0.8} = 1.5:1$.*

50. What is the Doppler shift experienced by a mobile terminal moving at a velocity of 30 m/s (108 km/h) directly toward a cellular base station transmitting at 900 MHz (wavelength $\lambda = 0.333$ m)? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) 10 Hz
B) 90 Hz
C) 300 Hz
D) 900 Hz
**Answer: B**
*Explanation: The maximum Doppler shift is $f_d = \frac{v}{\lambda} \cos(\theta)$. When moving directly toward the base station, $\theta = 0^\circ$ ($\cos(0)=1$). With $f = 900$ MHz, $\lambda = c/f = 3 \times 10^8 / (9 \times 10^8) = 0.3333$ m. Thus, $f_d = 30 / 0.3333 = 90$ Hz.*

51. Coherence time ($T_c$) of a wireless channel is inversely proportional to: (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) Delay spread
B) Maximum Doppler spread ($f_m$)
C) Transmit power
D) Antenna height
**Answer: B**
*Explanation: Coherence time measures the time duration over which the channel impulse response remains essentially invariant. It is inversely proportional to the maximum Doppler shift: $T_c \approx \frac{1}{f_m}$ (or $T_c \approx \frac{0.423}{f_m}$). High vehicle speed produces large Doppler spread, resulting in very short coherence time (fast fading).*

52. Coherence bandwidth ($B_c$) of a wireless channel is inversely proportional to: (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) Doppler spread
B) RMS delay spread ($\sigma_\tau$)
C) Carrier frequency
D) Antenna aperture
**Answer: B**
*Explanation: Coherence bandwidth is the frequency range over which all spectral components experience approximately equal channel gain. It is inversely related to the multipath RMS delay spread: $B_c \approx \frac{1}{5\sigma_\tau}$ (for 50% correlation). If signal bandwidth exceeds $B_c$, the channel experiences frequency-selective fading.*

53. When the bandwidth of a transmitted radio signal is significantly wider than the coherence bandwidth of the wireless propagation channel, what type of fading occurs? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) Flat fading
B) Frequency-selective fading
C) Slow fading
D) Log-normal shadow fading
**Answer: B**
*Explanation: When signal bandwidth $B_s > B_c$ (or symbol period $T_s < \sigma_\tau$), different frequency components of the signal suffer different amplitudes of attenuation. This induces frequency-selective fading and Inter-Symbol Interference (ISI).*

54. In antenna engineering, what does the Half-Power Beamwidth (HPBW) signify? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) The total angular span between points on the radiation pattern where radiated power drops to half (-3 dB) of its peak value
B) The physical width of the antenna reflector in centimeters
C) The frequency band where antenna efficiency drops by 50%
D) The angle at which antenna polarization rotates 90 degrees
**Answer: A**
*Explanation: Half-Power Beamwidth (HPBW) is the angular separation between the two directions in which the antenna radiation intensity drops to half (-3 dB) of the maximum main-beam value in a given plane (azimuth or elevation).*

55. In cellular base station antenna arrays, what is the key difference between electrical downtilt and mechanical downtilt? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) Mechanical downtilt changes phase differences electronically while electrical tilt uses a motor
B) Electrical downtilt modifies the RF signal phase to each radiating element, maintaining uniform horizontal beamwidth across all azimuths, whereas mechanical downtilt tilts the physical bracket, distorting the side coverage pattern
C) Electrical downtilt only works on GSM 900 MHz
D) Mechanical tilt eliminates all co-channel interference completely
**Answer: B**
*Explanation: Mechanical tilt physically tilts the antenna chassis down, which deforms the horizontal radiation pattern (creating a "butterfly" distortion at the rear and sides). Electrical tilt adjusts the relative RF phase feed between vertical elements, tilting the beam uniformly in all azimuthal directions without radiation pattern deformation.*

56. What type of antenna polarization is standardly deployed in modern cellular sector antennas to achieve polarization diversity in compact dimensions? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) Circular polarization
B) Dual slant cross-polarization ($\pm 45^\circ$)
C) Horizontal linear polarization only
D) Elliptical right-hand polarization only
**Answer: B**
*Explanation: Modern cellular base stations predominantly use cross-polarized (dual-slant $\pm 45^\circ$) antennas. The two orthogonal slant elements provide decorrelated reception signals, offering high diversity gain against multipath fading while housing both polarizations in a single compact radome.*

57. In radio wave propagation, what is the atmospheric phenomenon known as "tropospheric ducting"? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) Trapping of VHF/UHF waves in an atmospheric layer due to a steep negative vertical gradient of refractive index, guiding signals far beyond the line-of-sight horizon
B) Total absorption of radio waves by thunderstorm rain clouds
C) Complete reflection of high frequencies by the F2 ionospheric layer
D) Scattering of microwaves by space debris
**Answer: A**
*Explanation: Tropospheric ducting occurs during temperature inversions (warm dry air over cool moist air), causing rapid changes in the refractive index. This bends radio waves downward around the curvature of the Earth, channeling VHF, UHF, and microwave signals over hundreds of kilometers beyond normal radio horizon.*

58. What is the primary cause of slow fading (shadowing) in mobile radio environments, and which statistical distribution is standardly used to model it? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) Constructive interference of multipath waves; Rayleigh distribution
B) Obstruction by large terrain features, hills, and buildings along the path; Log-Normal distribution
C) High vehicular speed; Poisson distribution
D) Ionospheric solar flares; Gaussian distribution
**Answer: B**
*Explanation: Shadowing (slow fading) is caused by variations in the local clutter and obstacles (hills, tall structures, trees) blocking the main path. The local mean received power fluctuates slowly over distances of tens of meters, accurately modeled by a Log-Normal distribution (Gaussian in decibels).*

59. The radio horizon distance ($d$ in km) for an antenna at height $h$ (in meters) above flat Earth, accounting for standard atmospheric refraction ($4/3$ Earth radius model), is given approximately by: (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) $d \approx 3.57 \sqrt{h}$
B) $d \approx 4.12 \sqrt{h}$
C) $d \approx 1.25 \sqrt{h}$
D) $d \approx 9.8 \sqrt{h}$
**Answer: B**
*Explanation: Accounting for the effective Earth radius factor $k = 4/3$ due to standard atmospheric refraction, the line-of-sight radio horizon is $d(\text{km}) \approx \sqrt{2 k R h} \approx 4.12 \sqrt{h\text{ [m]}}$. The geometric horizon without atmospheric bending is approximately $3.57 \sqrt{h}$.*

60. What is the fundamental cause of rain attenuation in microwave and millimeter-wave wireless links, becoming particularly severe above which frequency? (hand-note/electrical-and-electronics.md/radio-communication-propagation-antennas)
A) Absorption and scattering of electromagnetic energy by raindrops whose physical size is comparable to the wavelength; severe above 10 GHz
B) Ionization of oxygen atoms at 900 MHz
C) Reflection of radio waves by cloud moisture at 300 kHz
D) Polarization rotation caused by earth's magnetic field at 1.8 GHz
**Answer: A**
*Explanation: Raindrops absorb and scatter RF energy when raindrop sizes (1 to 5 mm) become comparable to the signal's wavelength. While negligible below 5 GHz, rain attenuation becomes significant above 10 GHz and severely impacts 18 GHz, 23 GHz, and 70/80 GHz E-band backhaul links.*


## Topic 04: Basic Concept of Cellular Networks

61. In cellular network engineering, what is the primary fundamental objective of replacing a single high-power transmitter with a network of low-power hexagonal cells? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) To eliminate all base station maintenance costs
B) To enable frequency reuse across non-adjacent cells, exponentially expanding subscriber system capacity
C) To make mobile handsets larger and heavier
D) To avoid using antennas on towers
**Answer: B**
*Explanation: By dividing a geographic area into small cells served by low-power base stations, the available radio spectrum can be reused repeatedly across cells that are separated by sufficient physical distance, multiplying total system capacity.*

62. The total number of cells in a cellular cluster ($N$) must satisfy which geometric formula, where $i$ and $j$ are non-negative integers? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) $N = i + j$
B) $N = i^2 + ij + j^2$
C) $N = i^2 + 2ij + j^2$
D) $N = 2i^2 + j^2$
**Answer: B**
*Explanation: For a regular hexagonal tessellation, the number of cells per cluster $N$ must satisfy $N = i^2 + ij + j^2$, where $i$ and $j$ represent shift steps. Valid cluster sizes include $N = 1, 3, 4, 7, 9, 12, 13, 19, 21$, etc.*

63. In a cellular system with a 7-cell cluster size ($N = 7$), what is the Co-channel Reuse Ratio ($Q = D/R$), where $D$ is the distance to the nearest co-channel cell and $R$ is cell radius? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) 2.65
B) 3.46
C) 4.58
D) 6.00
**Answer: C**
*Explanation: The co-channel reuse ratio is given by $Q = D/R = \sqrt{3N}$. For $N = 7$: $Q = \sqrt{3 \times 7} = \sqrt{21} \approx 4.58$. A larger $Q$ increases physical separation, reducing co-channel interference.*

64. Assuming a path loss exponent $n = 4$ and a 7-cell reuse pattern ($N = 7$) with an omnidirectional base station experiencing interference from all 6 first-tier co-channel cells, what is the signal-to-interference ratio ($S/I$)? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) ~18.7 dB
B) ~12.2 dB
C) ~25.4 dB
D) ~8.5 dB
**Answer: A**
*Explanation: For an omnidirectional cell with 6 co-channel interferers: $S/I \approx \frac{R^{-n}}{6 \times D^{-n}} = \frac{Q^n}{6} = \frac{(\sqrt{21})^4}{6} = \frac{21^2}{6} = \frac{441}{6} = 73.5$. In decibels: $10 \log_{10}(73.5) \approx 18.66$ dB, which safely exceeds the 18 dB threshold required for acceptable voice quality in 2G AMPS/GSM.*

65. What is the primary difference between Co-Channel Interference (CCI) and Adjacent Channel Interference (ACI)? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) CCI is caused by cells sharing the exact same frequency channel, while ACI is caused by signals from channels that are immediately adjacent in frequency
B) CCI only affects satellite phones, while ACI affects landline phones
C) CCI cannot be reduced by increasing cluster size, while ACI can
D) CCI is caused by imperfect antenna grounding
**Answer: A**
*Explanation: Co-Channel Interference (CCI) occurs between cells operating on the identical radio frequency channel. Adjacent Channel Interference (ACI) arises from spectral leakage, imperfect bandpass filtering, and sidebands from transmissions on adjacent frequency channels.*

66. How does cell sectoring (e.g., dividing an omnidirectional cell into three $120^\circ$ sectors) improve cellular network capacity? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) It increases transmit power across all towers
B) It uses directional antennas to reduce the number of co-channel interfering base stations from 6 down to 2 (or 1), allowing a smaller cluster size $N$
C) It doubles the physical area covered by the tower
D) It eliminates the need for handovers
**Answer: B**
*Explanation: By replacing an omnidirectional antenna with three $120^\circ$ directional antennas, each sector only receives co-channel interference from 2 first-tier interferers instead of all 6. This significantly increases $S/I$, enabling operators to reduce the cluster size $N$ (e.g., from 7 to 4 or 3) and thus increase spectrum reuse and capacity.*

67. What technique involves subdividing congested macrocells into smaller microcells with lower transmit power and lower antenna heights to increase system capacity? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) Cell sectoring
B) Cell splitting
C) Frequency hopping
D) Power pooling
**Answer: B**
*Explanation: Cell splitting is the process of dividing congested high-traffic cells into smaller cells (e.g., halving the radius $R$). Since each new smaller cell has its own base station and channels, channel capacity per unit area increases dramatically while keeping transmit power low.*

68. In cellular mobility management, what is "Handover Hysteresis"? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) A margin by which a target base station's signal must exceed the current serving base station's signal before handover is initiated, preventing the "ping-pong" effect
B) The total financial cost of transferring a call between operators
C) The delay during battery recharging
D) The time taken for an SMS to be delivered
**Answer: A**
*Explanation: Hysteresis margin (\Delta) requires the neighbor cell's received signal strength to exceed the serving cell's signal strength by a positive margin (\Delta) for a specified time-to-trigger (\text{TTT}) before handover executes. This prevents the mobile device from repeatedly bouncing back and forth (ping-pong handover) at cell borders.*

69. In a cellular architecture, an "Umbrella Cell" configuration is specifically engineered to: (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) Provide high data rates exclusively to stationary laptop users
B) Cover high-speed vehicular users via an overlaid macrocell, minimizing frequent handovers between underlying microcells
C) Shield cell tower electronics from thunderstorm precipitation
D) Eliminate the need for core network switching
**Answer: B**
*Explanation: An umbrella cell overlays multiple microcells with a wide-coverage macrocell. Fast-moving vehicles are served by the umbrella macrocell to prevent rapid, repetitive handovers through small microcells, while slow or pedestrian users are handled by microcells.*

70. What is a "Guard Channel" strategy in cellular call admission control? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) Reserving a specific subset of radio channels exclusively for handover calls, prioritizing ongoing calls over new call attempts
B) Encrypting channel control bits with military ciphers
C) A channel dedicated to emergency police broadcasts
D) A backup channel that carries power supply telemetry
**Answer: A**
*Explanation: The Guard Channel technique reserves a portion of total available channels exclusively for handover requests. New call originations are blocked if all non-reserved channels are busy, reducing call dropping probability (forced termination) at the expense of a slight increase in new call blocking probability.*

71. In GSM networks, what is Mobile Assisted Handover (MAHO)? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) The mobile station continuously measures the signal strength/quality of the serving cell and neighboring cells, periodically reporting measurements to the BSC to make handover decisions
B) The user manually presses a keypad button to switch towers
C) The base station hands over its call control authority to the handset
D) The core network changes subscriber billing rate automatically
**Answer: A**
*Explanation: Under Mobile Assisted Handover (MAHO), the mobile handset monitors signal level and Bit Error Rate (BER) of the serving cell and Broadcast Control Channels (BCCH) of adjacent neighbor cells during idle TDMA slots, sending Measurement Reports to the BSC.*

72. In CDMA and WCDMA networks, what phenomenon causes a cell's physical coverage area to contract (shrink) as the number of active users increases? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) Cell breathing
B) Cell fading
C) Cell splitting
D) Multipath dispersion
**Answer: A**
*Explanation: In CDMA-based systems, all users share the same frequency band. As more users transmit, the total interference/noise floor rises. To maintain the target signal-to-noise ratio, the effective coverage boundary shrinks inward. This dynamic expansion and contraction is called "cell breathing."*

73. What is the fundamental function of Power Control in CDMA and 3G cellular systems? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) To solve the "Near-Far Problem" by ensuring all mobile signals arrive at the base station with approximately equal received power levels
B) To recharge the mobile battery through wireless power transfer
C) To increase the base station cooling fan speed
D) To shut down transmitters during lightning storms
**Answer: A**
*Explanation: In CDMA, a mobile transmitter very close to the base station could drown out weaker signals from distant mobiles if transmitting at the same power (the Near-Far Problem). Fast closed-loop power control (up to 1,500 times/second in WCDMA) adjusts UE transmit power so all signals reach the NodeB at equal power.*

74. What is the frequency reuse factor of 4G LTE and 5G NR systems when using basic full spectrum deployment? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) $N = 7$
B) $N = 4$
C) $N = 1$
D) $N = 12$
**Answer: C**
*Explanation: Modern 4G LTE and 5G NR systems are designed for universal frequency reuse ($N = 1$), where every cell uses the exact same frequency band across the entire network. Inter-cell interference is managed via advanced coordination techniques like ICIC, eICIC, and CoMP.*

75. To mitigate severe Inter-Cell Interference at cell edges in LTE systems with frequency reuse factor $N = 1$, which coordination technique is utilized? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) Inter-Cell Interference Coordination (ICIC) / Fractional Frequency Reuse (FFR)
B) Disabling cell edge mobile handsets entirely
C) Reverting to analog FDMA modulation
D) Increasing cluster size to $N = 21$
**Answer: A**
*Explanation: Fractional Frequency Reuse (FFR) and Inter-Cell Interference Coordination (ICIC) allocate common subcarriers at full power to cell center users, while dividing cell edge subcarriers among orthogonal sub-bands across neighboring cells, exchanging Over-the-Air and X2 coordination messages (RNTP, OI, HII).*

76. In cellular frequency planning, what is the Primary BCCH Carrier in GSM? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) The dedicated RF carrier on which TS0 is used to transmit broadcast information (FCCH, SCH, BCCH, CCCH) continuously at constant maximum power
B) A carrier reserved exclusively for data packets in GPRS
C) A temporary frequency assigned during emergency alerts
D) The frequency used for microwave transmission between BSC and MSC
**Answer: A**
*Explanation: The BCCH (Broadcast Control Channel) carrier is transmitted continuously at constant, full power without dynamic power control. Mobile handsets measure this constant beacon to perform cell selection, reselection, and handover signal quality evaluations.*

77. What is the Timing Advance (TA) parameter in GSM and LTE networks? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) A command sent by the base station instructing the mobile station to transmit its uplink bursts slightly earlier to compensate for propagation delay
B) A method to advance the billing clock for peak-hour calls
C) A setting that changes the frequency band every 5 minutes
D) A parameter that skips paging messages during congestion
**Answer: A**
*Explanation: Because mobile stations are located at varying distances from the tower, their uplink signals arrive after different propagation delays. The base station measures the arrival time and sends a Timing Advance (TA) value instructing the UE to advance its transmission so its bursts arrive precisely synchronized within assigned time slots.*

78. In GSM, one Timing Advance (TA) step corresponds to a round-trip distance change of approximately: (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) 100 meters
B) 550 meters (one-way distance)
C) 1,100 meters (one-way distance)
D) 5,000 meters
**Answer: B**
*Explanation: One bit period in GSM is $T_{bit} = 3.69\ \mu\text{s}$. A single TA step corresponds to one bit duration: $d = \frac{c \times T_{bit}}{2} = \frac{3 \times 10^8 \times 3.69 \times 10^{-6}}{2} \approx 553.5$ meters. Therefore, each TA increment represents approximately 550 meters of distance from the cell tower.*

79. What is the fundamental concept behind Coordinated Multi-Point (CoMP) transmission in LTE-Advanced and 5G? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) Multiple geographically separated base station antennas dynamically coordinate and transmit/receive signals simultaneously to/from a single mobile at the cell edge
B) Base stations take turns transmitting every alternate minute
C) A mobile device connects to four satellite systems simultaneously
D) Towers mechanically rotate their masts toward active users
**Answer: A**
*Explanation: CoMP enables multiple coordinating base station sites to jointly transmit downlink data to a cell-edge UE (Joint Transmission) or coordinate scheduling and beamforming (CS/CB), converting destructive cell-edge interference into constructive signal energy.*

80. What is the primary purpose of Discontinuous Reception (DRX) in cellular user equipment? (hand-note/computer-networks.md/cellular-concepts-frequency-reuse-handover-interference)
A) To shut off the UE's receiver circuitry during predefined periods when no data is scheduled, significantly conserving battery power
B) To drop low-priority calls during network congestion
C) To switch between 4G and 3G every 10 seconds
D) To prevent the device from receiving roaming charges
**Answer: A**
*Explanation: Discontinuous Reception (DRX) allows the mobile station to power down its RF receiver for scheduled intervals, waking up periodically only at defined paging occasions to check for paging messages or scheduled downlink data, dramatically extending battery life in idle and connected states.*

## Topic 05: Mobile Core and Backhaul Architectures

81. In cellular network transport terminology, which link represents the "Backhaul" connection? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) The RF link between the mobile handset (UE) and the antenna
B) The transport link connecting the Base Station Site (or BBU/gNodeB/centralized aggregation node) to the Core Network (EPC/5GC)
C) The fiber link between the remote radio head (RRH) and the baseband unit (BBU)
D) The copper connection between the battery rack and the rectifier
**Answer: B**
*Explanation: Mobile backhaul refers to the intermediate transport network connecting cellular base station sites (eNodeB/gNodeB or BSC/RNC) back to the centralized mobile core network (MSC/SGSN/EPC/5GC). The link between RRU and BBU is termed "fronthaul."*

82. In 4G LTE architecture, which interface connects the eNodeB to the Mobility Management Entity (MME) for control plane signaling? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) S1-U
B) S1-MME (S1-C)
C) S5/S8
D) X2
**Answer: B**
*Explanation: In LTE EPC, the S1 interface connects the eNodeB to the core network: S1-MME (or S1-C) connects to the MME using SCTP/S1AP for control plane signaling, while S1-U connects to the Serving Gateway (S-GW) using GTP-U for user data transport.*

83. Which transport protocol is mandatory in the 4G LTE backhaul for reliable transport of S1-MME and X2-C control plane signaling messages? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) User Datagram Protocol (UDP)
B) Stream Control Transmission Protocol (SCTP)
C) Transmission Control Protocol (TCP) without congestion control
D) Internet Control Message Protocol (ICMP)
**Answer: B**
*Explanation: 3GPP mandates Stream Control Transmission Protocol (SCTP, RFC 4960) over IP for transport of LTE and 5G control plane protocols (S1AP, X2AP, NGAP, XnAP) because of its multi-homing support, message-oriented framing, and immunity to head-of-line blocking.*

84. What transport technology has universally replaced legacy TDM/ATM backhaul in modern mobile networks (IP RAN)? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) Circuit-switched PDH lines
B) IP/MPLS (Multi-Protocol Label Switching) over Carrier Ethernet and optical transport
C) Analog microwave frequency modulation
D) Frame Relay
**Answer: B**
*Explanation: Modern mobile backhaul networks are based on IP RAN running IP/MPLS over Carrier Ethernet and WDM/OTN fiber links. IP/MPLS provides deterministic QoS, fast reroute (MPLS-TE FRR < 50 ms), statistical multiplexing, and traffic engineering required for high-bandwidth 4G and 5G.*

85. In modern packet-based mobile backhaul networks without physical GPS antennas at every base station, which protocol is widely deployed to deliver sub-microsecond phase and frequency synchronization? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) Network Time Protocol (NTP)
B) IEEE 1588v2 Precision Time Protocol (PTP)
C) Simple Network Management Protocol (SNMP)
D) Routing Information Protocol (RIP)
**Answer: B**
*Explanation: IEEE 1588v2 Precision Time Protocol (PTP), often combined with Synchronous Ethernet (SyncE), distributes high-precision time and phase synchronization with sub-microsecond accuracy over packet-switched Ethernet/IP backhauls, which is strictly mandatory for TDD-LTE, LTE-A CoMP, and 5G NR.*

86. What is the fundamental role of Synchronous Ethernet (SyncE - ITU-T G.8261/G.8262) in telecom backhaul? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) To carry voice payloads over satellite
B) To transfer physical-layer frequency (clock) synchronization over the Ethernet physical layer
C) To encrypt IP backhaul packets
D) To assign dynamic IP addresses to base stations
**Answer: B**
*Explanation: Synchronous Ethernet (SyncE) operates at the physical layer of Ethernet (similar to SDH/SONET), distributing highly stable frequency (clock) across the network. To achieve phase/time synchronization for TDD, SyncE is combined with IEEE 1588v2 PTP.*

87. In microwave backhaul links, what feature dynamically changes modulation order (e.g., from 1024-QAM down to QPSK) during heavy rain to maintain link availability without dropping the call? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) Adaptive Modulation and Coding (ACM)
B) Automatic Call Distribution (ACD)
C) Fast Fourier Transform (FFT)
D) Bit Stuffing
**Answer: A**
*Explanation: Adaptive Modulation and Coding (ACM) in digital microwave radios continuously monitors the link channel quality (RSL/MSE). During heavy rain fade, ACM hitlessly lowers the modulation level to maintain high link availability, dynamically prioritizing critical voice/signaling over best-effort data.*

88. Which high-frequency microwave band (71-76 GHz and 81-86 GHz) is widely deployed for multi-gigabit ultra-broadband mobile backhaul and fronthaul over short distances? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) L-band (1-2 GHz)
B) C-band (4-8 GHz)
C) Ku-band (12-18 GHz)
D) E-band (70/80 GHz)
**Answer: D**
*Explanation: E-band millimeter-wave spectrum (71–76 GHz and 81–86 GHz) provides up to 10 GHz of allocated bandwidth, supporting capacities of 10 to 20 Gbps over link distances of 1 to 3 km, making it ideal for 5G mobile backhaul and fronthaul.*

89. In 4G LTE backhaul, which logical interface connects two neighboring eNodeBs directly for fast handover signaling and interference coordination? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) S1-MME
B) X2 interface
C) S11
D) S6a
**Answer: B**
*Explanation: The X2 interface connects neighboring eNodeBs to support fast inter-eNodeB handover without involving the MME in the data path, as well as carrying Inter-Cell Interference Coordination (ICIC) signaling.*

90. In 5G New Radio, which interface connects two neighboring gNodeBs? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) X2
B) Xn interface
C) N2
D) N3
**Answer: B**
*Explanation: In 5G NR Standalone (SA) architecture, adjacent gNodeBs connect directly via the Xn interface (Xn-C for control plane and Xn-U for user plane). In Non-Standalone (NSA) dual connectivity between an eNodeB and en-gNodeB, the interface is X2.*

91. What is the designated 3GPP 5G interface connecting the gNodeB to the Access and Mobility Management Function (AMF) in the 5G Core? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) N1
B) N2 (using NGAP over SCTP)
C) N3 (using GTP-U over UDP)
D) N4
**Answer: B**
*Explanation: The N2 interface (part of the NG interface) provides the control plane connection between the 5G RAN (gNodeB) and the AMF, utilizing NGAP (Next Generation Application Protocol) over SCTP. N3 connects the gNodeB to the UPF for user plane traffic.*

92. In 5G mobile core architecture, which interface connects the gNodeB to the User Plane Function (UPF) for carrying subscriber IP traffic? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) N1
B) N2
C) N3 (GTP-U)
D) N6
**Answer: C**
*Explanation: The N3 reference point connects the 5G Radio Access Network (gNodeB) to the User Plane Function (UPF), transporting user data packets inside GPRS Tunneling Protocol User plane (GTP-U) tunnels over UDP port 2152.*

93. In 5G Core, which reference point connects the User Plane Function (UPF) to the external Data Network (DN, e.g., the Internet, IMS, or corporate IP network)? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) N3
B) N4
C) N6
D) N9
**Answer: C**
*Explanation: The N6 reference point connects the UPF to external Data Networks (DNs), equivalent to the SGi interface in 4G LTE EPC. N4 connects SMF to UPF, and N9 connects intermediate UPFs.*

94. What is the fundamental function of Segment Routing (SR-MPLS / SRv6) in modern 5G mobile backhaul networks? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) It eliminates the need for IP addresses
B) It simplifies network operations by encoding the forwarding path directly into packet headers (source routing), removing per-flow state from intermediate nodes and facilitating network slicing
C) It prevents data from entering fiber cables
D) It converts digital voice to analog AM
**Answer: B**
*Explanation: Segment Routing (SR) uses source routing where the ingress router embeds an ordered list of segments (labels in SR-MPLS or IPv6 extension headers in SRv6). This eliminates LDP and RSVP-TE signaling, simplifies the control plane, enables scalable traffic engineering, and underpins end-to-end 5G network slicing.*

95. In optical backhaul, what is the primary difference between CWDM (Coarse WDM) and DWDM (Dense WDM)? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) CWDM has a wide channel spacing of 20 nm (up to 18 channels) with uncooled lasers, whereas DWDM has tight spacing ($\le 0.8$ nm / 100 GHz or 50 GHz) requiring temperature-stabilized lasers for high capacity
B) CWDM carries microwave signals while DWDM carries satellite signals
C) CWDM requires optical amplifiers at every 5 meters
D) DWDM uses copper coaxial cables
**Answer: A**
*Explanation: CWDM (ITU-T G.694.2) uses wide 20 nm channel spacing between 1270 nm and 1610 nm using inexpensive uncooled lasers. DWDM (ITU-T G.694.1) uses narrow spacing (0.8 nm / 100 GHz, 0.4 nm / 50 GHz, or flexible grid) supporting 80+ wavelengths over long distances using EDFAs.*

96. In telecom backhaul resilience, what does MPLS Fast Reroute (FRR) achieve when an optical link is severed? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) Reboots the central office routers
B) Reroutes traffic to pre-computed backup label switched paths (LSPs) in under 50 milliseconds
C) Disconnects all active voice calls
D) Modulates the signal onto AM radio
**Answer: B**
*Explanation: MPLS Fast Reroute (FRR) utilizes local repair mechanisms to switch user traffic to pre-calculated, pre-signaled backup bypass tunnels in less than 50 milliseconds upon detecting a physical link or node failure, preventing dropped voice calls and video freezes.*

97. What is the functional role of a Cell Site Router (CSR) located at a mobile base station tower? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) Transmitting RF energy directly to mobile handsets
B) Aggregating traffic from multiple collocated RAN radios (2G, 3G, 4G, 5G), providing IP/MPLS encapsulation, QoS tagging, and clock synchronization onto the backhaul
C) Providing air conditioning to the tower shelter
D) Charging the backup diesel generator
**Answer: B**
*Explanation: A Cell Site Router (CSR) is a hardened IP/MPLS edge router situated at the cell site. It aggregates 2G/3G/4G/5G baseband units, enforces QoS prioritization, provides IEEE 1588v2/SyncE synchronization, and connects the tower to the backhaul transport ring.*

98. In mobile backhaul QoS classification, which traffic class must receive Strict Priority (SP) queuing with minimum jitter and zero packet drops? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) Best-effort Internet browsing
B) Cellular Control Plane Signaling (S1AP, NGAP) and Clock Synchronization (IEEE 1588v2 PTP)
C) Background software updates
D) YouTube video buffering
**Answer: B**
*Explanation: Telecommunications control plane signaling and synchronization packets (PTP/SyncE) require strict priority queuing, lowest latency, and minimal jitter. Any drop or delay in clock synchronization causes cell site outages and frame transmission slip errors.*

99. In 4G/5G mobile transport, what is the Midhaul interface? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) The link connecting the Central Unit (CU) to the Distributed Unit (DU) over the 3GPP F1 interface
B) The link connecting the antenna to the duplexer
C) The submarine cable connecting two continents
D) The copper wire connecting the telephone headset
**Answer: A**
*Explanation: In disaggregated 5G architectures: Fronthaul connects the Radio Unit (RU) to the Distributed Unit (DU); Midhaul connects the Distributed Unit (DU) to the Central Unit (CU) over the 3GPP standardized F1 interface; and Backhaul connects the Central Unit (CU) to the 5G Core.*

100. In Carrier Ethernet backhaul (MEF standards), what is an E-Line service? (hand-note/computer-networks.md/mobile-core-backhaul-fronthaul-transport-ip-mpls)
A) A multipoint-to-multipoint bridged network
B) A point-to-point Ethernet Virtual Connection (EVC) connecting a cell site directly to the core aggregation switch
C) A broadcast television cable system
D) An analog telephone line
**Answer: B**
*Explanation: Metro Ethernet Forum (MEF) defines E-Line as an Ethernet point-to-point service (EPL or EVPL) connecting two User Network Interfaces (UNIs), standardly used to connect individual cell site routers directly to a centralized aggregation node.*


## Topic 06: Packet-Switched Mobile Networks

101. What was the first packet-switched mobile data technology introduced as an overlay on GSM (2.5G) networks? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) High-Speed Downlink Packet Access (HSDPA)
B) General Packet Radio Service (GPRS)
C) Long Term Evolution (LTE)
D) Dual-Cell HSPA+
**Answer: B**
*Explanation: General Packet Radio Service (GPRS), known as 2.5G, was the first packet-switched cellular overlay on GSM networks, enabling "always-on" mobile internet access using IP packets over shared radio channels.*

102. In GPRS/EDGE core network architecture, which core network node tracks mobile location, performs security, and routes packets to/from the radio access network (PCU/BSC)? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) Gateway GPRS Support Node (GGSN)
B) Serving GPRS Support Node (SGSN)
C) Mobile Switching Center (MSC)
D) Home Location Register (HLR)
**Answer: B**
*Explanation: The SGSN (Serving GPRS Support Node) is responsible for the delivery of data packets from and to the mobile stations within its geographic service area, handling packet routing, transfer, mobility management (attach/detach), logical link management, and authentication.*

103. Which GPRS core node interfaces directly with external packet data networks (PDN/Internet) and allocates IP addresses to mobile terminals? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) Serving GPRS Support Node (SGSN)
B) Gateway GPRS Support Node (GGSN)
C) Packet Control Unit (PCU)
D) Base Station Controller (BSC)
**Answer: B**
*Explanation: The GGSN (Gateway GPRS Support Node) acts as an anchor router between the mobile GPRS network and external IP networks (the Internet, corporate APNs). It assigns IP addresses to mobile devices and converts GPRS packets coming from the SGSN into the appropriate PDP format.*

104. What is a "PDP Context" (Packet Data Protocol Context) in GPRS and 3G networks? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) An encryption key stored in the SIM card
B) A data structure maintained by both the UE, SGSN, and GGSN containing the subscriber's session information, assigned IP address, APN, QoS parameters, and tunnel IDs
C) A voice call billing counter
D) The physical slot assigned in a TDMA frame
**Answer: B**
*Explanation: A PDP Context is a logical session established between the mobile device and the GGSN containing subscriber identity, IP address, Access Point Name (APN), QoS profile, and GPRS Tunneling Protocol (GTP) Tunnel Endpoint Identifiers (TEID).*

105. In mobile packet networks, what does the Access Point Name (APN) identify? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) The physical serial number of the handset
B) A reference to the external packet data network (PDN) or gateway that the mobile subscriber wants to communicate with (e.g., "internet", "ims", "mms")
C) The geographic GPS coordinates of the base station
D) The Wi-Fi SSID broadcast by the cell tower
**Answer: B**
*Explanation: The APN is a configured identifier that defines the target packet network (e.g., public Internet, private corporate intranet, or operator IMS network) that a mobile data user wishes to reach, determining routing and gateway selection.*

106. GPRS Tunneling Protocol User Plane (GTP-U) packets are encapsulated and transported across the mobile core using which underlying transport protocol and destination UDP port? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) TCP port 80
B) UDP port 2152
C) TCP port 2123
D) SCTP port 3868
**Answer: B**
*Explanation: GTP-U (GPRS Tunneling Protocol User Plane, TS 29.281) encapsulates subscriber IP data packets inside UDP/IP packets using standardized destination UDP port 2152. GTP-C (Control Plane) uses UDP port 2123.*

107. What modulation scheme upgrade enabled EDGE (Enhanced Data rates for GSM Evolution) to achieve three times higher bit rates than standard GPRS? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) 8-PSK (8-Phase Shift Keying)
B) 64-QAM
C) BPSK
D) 16-FSK
**Answer: A**
*Explanation: EDGE introduced 8-PSK modulation alongside standard GMSK. 8-PSK produces 3 bits per symbol compared to 1 bit per symbol in GMSK, increasing the maximum theoretical raw data rate from 171.2 kbps in GPRS up to 473.6 kbps in EDGE.*

108. In 4G LTE Evolved Packet Core (EPC), what entity replaced the traditional SGSN for control plane mobility and session signaling? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) Serving Gateway (S-GW)
B) Mobility Management Entity (MME)
C) Packet Data Network Gateway (P-GW)
D) Home Subscriber Server (HSS)
**Answer: B**
*Explanation: The MME (Mobility Management Entity) is the primary control-plane node in the 4G LTE EPC. It handles UE tracking, paging, bearer activation/deactivation, handover signaling, and user authentication (in coordination with HSS).*

109. What is the fundamental function of the Serving Gateway (S-GW) in 4G LTE EPC? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) Performing subscriber authentication and encryption keys derivation
B) Acting as the local user-plane mobility anchor for inter-eNodeB handovers and forwarding IP packets between eNodeBs and P-GW
C) Hosting the subscriber database
D) Assigning radio frequencies to towers
**Answer: B**
*Explanation: The S-GW (Serving Gateway) routes and forwards user data packets, functioning as the local mobility anchor for the user plane during inter-eNodeB handovers and buffering downlink packets when the UE is in idle mode.*

110. Which core node in 4G EPC performs IP address allocation to the UE, enforces QoS policy rules, and provides packet filtering and deep packet inspection (DPI)? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) Mobility Management Entity (MME)
B) Packet Data Network Gateway (P-GW)
C) Home Subscriber Server (HSS)
D) eNodeB
**Answer: B**
*Explanation: The P-GW (Packet Data Network Gateway) is the point of interconnect between EPC and external IP networks. It assigns IP addresses to UEs, enforces QoS, performs per-user packet filtering, charging, and acts as the ultimate packet anchor.*

111. What is an "EPS Bearer" in 4G LTE networks? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) A mechanical mount holding the base station antenna
B) An end-to-end logical IP transmission pipeline established between the UE and the P-GW with a specific Quality of Service (QoS) guarantee
C) A battery charging cable
D) An encryption chip inside the SIM
**Answer: B**
*Explanation: An EPS (Evolved Packet System) bearer is an end-to-end virtual connection between the UE and the P-GW. All user traffic mapped to a specific EPS bearer receives the same packet forwarding treatment and QoS parameters.*

112. In 4G LTE, what is the difference between a "Default Bearer" and a "Dedicated Bearer"? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) Default bearer is established during initial network attach and remains active for the session lifetime providing best-effort IP connectivity; dedicated bearer is established on demand to provide specific guaranteed QoS (e.g., VoLTE voice)
B) Default bearer is circuit-switched while dedicated bearer is packet-switched
C) Default bearer only works over Wi-Fi
D) Dedicated bearer does not require an IP address
**Answer: A**
*Explanation: A Default Bearer is established automatically whenever a UE attaches to an LTE network and is assigned an IP address (best-effort QoS, QCI=9). A Dedicated Bearer is established on top of an existing default bearer to provide dedicated QoS (e.g., QCI=1 for VoLTE voice) without assigning a new IP address.*

113. What is the QoS Class Identifier (QCI) standardized for conversational VoLTE (Voice over LTE) calls in 4G networks? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) QCI = 1 (Guaranteed Bit Rate, 100 ms packet delay budget, $10^{-2}$ packet error loss rate)
B) QCI = 5
C) QCI = 9
D) QCI = 8
**Answer: A**
*Explanation: In 3GPP TS 23.203, QCI 1 is specifically designated for conversational voice (VoLTE), featuring Guaranteed Bit Rate (GBR), priority level 2, packet delay budget of 100 ms, and packet error loss rate of $10^{-2}$. QCI 5 is used for IMS signaling, and QCI 9 is best-effort default data.*

114. Which node in the 4G EPC makes dynamic policy decisions, authorizing QoS and charging rules per subscriber session? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) Policy and Charging Rules Function (PCRF)
B) Mobility Management Entity (MME)
C) Home Location Register (HLR)
D) Serving Gateway (S-GW)
**Answer: A**
*Explanation: The PCRF (Policy and Charging Rules Function) is the policy engine of EPC. It determines QoS policies (bandwidth, priority) and charging rules (prepaid/postpaid limits) per subscriber flow, pushing them to the P-GW (acting as PCEF) over the Gx interface (Diameter).*

115. What are the four 3GPP Quality of Service (QoS) traffic classes standardized for UMTS packet-switched services? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) Conversational, Streaming, Interactive, and Background
B) Gold, Silver, Bronze, and Platinum
C) Voice, Video, SMS, and Email
D) First-class, Business, Economy, and Standby
**Answer: A**
*Explanation: 3GPP TS 23.107 standardizes four QoS classes: Conversational (real-time voice, strict delay/jitter constraints), Streaming (continuous video/audio), Interactive (web browsing, database access, request-response), and Background (email, SMS, file download, delay-tolerant).*

116. In LTE EPC, which interface connects the MME to the HSS to download subscriber profile information and authentication vectors? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) S6a (Diameter protocol)
B) S1-MME
C) S11
D) Gx
**Answer: A**
*Explanation: The S6a interface connects the MME to the Home Subscriber Server (HSS). It runs the Diameter protocol over SCTP/IP to authenticate the subscriber and retrieve subscription profiles and roaming restrictions.*

117. Which protocol interface connects the MME to the Serving Gateway (S-GW) to request the creation, modification, and deletion of EPS bearers? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) S11 (GTPv2-C)
B) S5/S8 (GTP-U)
C) S1-U
D) X2-C
**Answer: A**
*Explanation: The S11 interface connects the MME to the S-GW, utilizing GPRS Tunneling Protocol Control Plane version 2 (GTPv2-C) to manage EPS session bearers.*

118. What is the fundamental architecture concept known as CUPS (Control and User Plane Separation) introduced in 3GPP Release 14 for EPC? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) Splitting S-GW and P-GW into independent control-plane nodes (SGW-C, PGW-C) and user-plane nodes (SGW-U, PGW-U) communicating over the Sx interface
B) Replacing copper cables with fiber optic cables
C) Running user plane over 2G and control plane over 4G
D) Splitting SIM cards into two chips
**Answer: A**
*Explanation: 3GPP Release 14 introduced CUPS to decouple the packet core control plane from user plane forwarding. This allows operators to scale control plane (SGW-C, PGW-C) independently in centralized data centers while pushing lightweight user-plane forwarding engines (SGW-U, PGW-U) to the network edge near users to minimize latency.*

119. In 4G LTE EPC, which protocol handles mobility signaling between an S-GW and a P-GW across different operator networks during roaming? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) S8 interface (using GTP or PMIPv6)
B) S1-MME
C) S6a
D) Diameter Rx
**Answer: A**
*Explanation: The S8 interface connects the Visited PLMN's Serving Gateway (S-GW) to the Home PLMN's Packet Data Network Gateway (P-GW) during roaming scenarios, using either GTP or Proxy Mobile IPv6 (PMIPv6).*

120. In mobile networks, what is "Deep Packet Inspection" (DPI) performed by packet gateways? (hand-note/computer-networks.md/packet-switched-mobile-networks-gprs-edge-epc)
A) Examining packet headers and payload contents up to Layer 7 (Application layer) to identify specific application traffic (e.g., YouTube, WhatsApp) for QoS prioritization, zero-rating, and security filtering
B) Testing physical wire insulation on cables
C) Measuring the physical weight of fiber optic strands
D) Verifying the MAC address of the network interface card
**Answer: A**
*Explanation: Deep Packet Inspection (DPI) evaluates packet payloads beyond basic IP/port headers up to Layer 7. This allows mobile operators to classify application types, enforce fair usage policies, prioritize interactive traffic, and implement zero-rated data plans.*


## Topic 07: Network Function Virtualization (NFV) in Cellular Systems

121. What is the primary objective of Network Function Virtualization (NFV) in telecommunications networks? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) To replace dedicated proprietary hardware telecom appliances with software running on standard commercial off-the-shelf (COTS) high-volume servers
B) To convert digital cellular signals into analog radio waves
C) To increase the physical weight of central office racks
D) To eliminate the need for computer programming
**Answer: A**
*Explanation: NFV decodes telecom network functions (e.g., MME, S-GW, P-GW, firewalls, SBCs) from proprietary hardware, transforming them into software instances running as Virtual Network Functions (VNFs) on standardized COTS x86 servers, reducing CapEx and OpEx.*

122. Which international standards organization created and defined the architectural framework for Network Function Virtualization (NFV)? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) European Telecommunications Standards Institute (ETSI)
B) Institute of Electrical and Electronics Engineers (IEEE)
C) Internet Engineering Task Force (IETF)
D) Wi-Fi Alliance
**Answer: A**
*Explanation: The ETSI (European Telecommunications Standards Institute) Industry Specification Group (ISG) on NFV defined the globally accepted NFV Architectural Framework in 2012.*

123. According to the ETSI NFV architectural framework, what are the three primary functional working domains? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) NFVI (NFV Infrastructure), VNFs (Virtual Network Functions), and NFV MANO (Management and Orchestration)
B) Transmitter, Receiver, and Antenna
C) CPU, GPU, and RAM
D) GSM, UMTS, and LTE
**Answer: A**
*Explanation: The ETSI NFV architectural framework is structured into three fundamental components: 1) NFV Infrastructure (NFVI - hardware and virtualization layer), 2) Virtual Network Functions (VNFs - software implementations of network elements), and 3) NFV Management and Orchestration (MANO).*

124. What are the three core functional blocks that comprise the ETSI NFV MANO (Management and Orchestration) architecture? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) NFVO (NFV Orchestrator), VNFM (VNF Manager), and VIM (Virtualized Infrastructure Manager)
B) BSS, OSS, and CRM
C) MSC, HLR, and VLR
D) AMF, SMF, and UPF
**Answer: A**
*Explanation: NFV MANO consists of: 1) NFV Orchestrator (NFVO - onboards network services and coordinates resources), 2) VNF Manager (VNFM - manages lifecycle of VNF instances like scale up/down), and 3) Virtualized Infrastructure Manager (VIM - manages NFVI compute, storage, and network resources, e.g., OpenStack).*

125. In the NFV MANO framework, what is the specific role of the Virtualized Infrastructure Manager (VIM)? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) Controlling and managing the compute, storage, and network resources of the NFVI within an operator's data center (e.g., OpenStack, VMware vSphere)
B) Designing billing rate plans for prepaid subscribers
C) Manufacturing fiber optic cables
D) Transmitting radio signals over the air
**Answer: A**
*Explanation: The VIM controls and manages NFVI compute, network, and storage resources in a virtualization domain, allocating virtual machines, virtual networks, and block storage requested by the NFVO or VNFM.*

126. What is the responsibility of the VNF Manager (VNFM) in the NFV framework? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) Managing the lifecycle of VNF instances (instantiation, configuration, scaling, healing, updating, and termination)
B) Installing physical server blades into racks
C) Generating monthly telephone bills for consumers
D) Routing Internet traffic directly to end users
**Answer: A**
*Explanation: The VNF Manager (VNFM) is dedicated to the lifecycle management of VNF instances, executing instantiation, auto-scaling (adding/removing VM instances based on CPU/traffic load), fault healing, and software upgrades.*

127. What is the role of the NFV Orchestrator (NFVO)? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) Orchestrating NFVI infrastructure resources across multiple VIMs and managing the end-to-end lifecycle of Network Services composed of chained VNFs
B) Formatting hard drives on laptops
C) Replacing base station antenna cables
D) Decrypting subscriber voice conversations
**Answer: A**
*Explanation: The NFVO coordinates the authorization and allocation of NFVI resources across diverse data centers (VIMs) and creates end-to-end telecom Network Services by connecting and chaining multiple VNFs (Service Function Chaining).*

128. What technology allows a Virtual Machine or container to bypass the hypervisor virtual switch and access a physical network interface card (NIC) directly for maximum packet throughput? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) SR-IOV (Single Root I/O Virtualization)
B) FAT32 File System
C) Direct Memory Insertion
D) Bluetooth pairing
**Answer: A**
*Explanation: SR-IOV (Single Root I/O Virtualization) enables a single physical PCIe NIC to present multiple separate virtual PCI interfaces (Virtual Functions, VFs) directly to guest VMs, bypassing the kernel and hypervisor vSwitch, drastically cutting packet latency and maximizing line-rate throughput.*

129. What open-source software library provides fast user-space packet processing by bypassing the Linux kernel network stack and using polling-mode drivers? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) Data Plane Development Kit (DPDK)
B) OpenOffice
C) Apache Web Server
D) MySQL Server
**Answer: A**
*Explanation: DPDK (Data Plane Development Kit) is an open-source framework of libraries and network interface controller drivers that enables fast packet processing by executing network drivers in user space and using poll-mode drivers, bypassing kernel context switching and interrupt overhead.*

130. What is "Service Function Chaining" (SFC) in an NFV telecommunications cloud? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) Steering subscriber packet flows through an ordered sequence of virtual network services (e.g., Firewall $	o$ DPI $	o$ NAT $	o$ Content Cache $	o$ P-GW)
B) Linking battery cables in a series circuit
C) Tying together fiber optic cables with plastic zip ties
D) Chaining servers with physical security padlocks
**Answer: A**
*Explanation: Service Function Chaining (SFC) defines an ordered path through which selected network traffic is steered, traversing a sequence of virtual network functions (such as CGNAT, DPI, firewall, parental controls, video optimization) in a programmable, policy-defined manner.*

131. What is the fundamental difference between a Virtual Network Function (VNF) and a Cloud-Native Network Function (CNF)? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) VNFs are packaged as Virtual Machines running on hypervisors, while CNFs are decomposed into containerized microservices managed by container orchestrators like Kubernetes
B) VNFs only run on Android phones while CNFs run on iPhones
C) VNFs cannot process IP packets
D) CNFs require proprietary hardware ASICs
**Answer: A**
*Explanation: While VNFs are typically monolithic software images deployed inside heavyweight Virtual Machines (VMs) on hypervisors, CNFs are designed following cloud-native microservices patterns, packaged in lightweight containers (Docker/OCI), and orchestrated via Kubernetes for rapid spin-up and granular scalability.*

132. In ETSI NFV terminology, what is a VNF Descriptor (VNFD)? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) A deployment configuration template (typically written in YAML/TOSCA) describing the operational behavior, resource requirements (CPU, RAM, NICs), and scaling policies of a VNF
B) A printed technical instruction booklet shipped with a server
C) The marketing brochure published by a telecom vendor
D) A hardware barcode sticker on a blade chassis
**Answer: A**
*Explanation: A VNFD (VNF Descriptor) is a standardized configuration template describing deployment requirements, virtual link connectivity, internal virtual components (VNFCs), required computing resources, and lifecycle management KPIs used by the VNFM for automated deployment.*

133. What is the role of OpenStack in a typical telecom NFV deployment? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) It serves as the Virtualized Infrastructure Manager (VIM), orchestrating compute (Nova), storage (Cinder), and networking (Neutron)
B) It acts as the physical cellular antenna
C) It replaces the mobile subscriber's SIM card
D) It converts optical fiber light into microwave pulses
**Answer: A**
*Explanation: OpenStack is the most widely adopted open-source Virtualized Infrastructure Manager (VIM) in telecom NFV architectures, controlling large pools of compute (Nova), networking (Neutron), and storage (Cinder) across telecom data centers.*

134. Which OpenStack networking plugin/mechanism is commonly utilized in NFV to provide high-performance virtual switching? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) OVS-DPDK (Open vSwitch accelerated with DPDK)
B) Standard Linux bridge with default kernel interrupts
C) Dial-up modem driver
D) NetBIOS
**Answer: A**
*Explanation: Open vSwitch running with the Data Plane Development Kit (OVS-DPDK) executes packet switching entirely in user space, achieving multi-gigabit line-rate packet forwarding suitable for high-throughput telecom VNFs.*

135. What is "NUMA" (Non-Uniform Memory Access) pinning and why is it critical in NFV high-performance computing nodes? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) Binding a VNF's virtual CPUs, memory allocation, and PCIe NIC interfaces to the same physical CPU socket to prevent cross-socket bus latency
B) Turning off server power when memory is full
C) Storing subscriber phone numbers in alphabetical order
D) Randomly assigning memory addresses across motherboards
**Answer: A**
*Explanation: In multi-socket servers, accessing memory attached to a remote CPU socket incurs significant latency across the interconnect bus (QPI/UPI). NUMA pinning aligns a VNF's vCPUs, memory, and PCIe NIC to the same physical NUMA node, avoiding cross-bus latency.*

136. What is "CPU Pinning" in NFV hypervisor tuning? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) Dedicated 1:1 binding of a specific Virtual CPU (vCPU) of a VNF to an isolated physical CPU core, preventing CPU contention and context switching
B) Soldering the CPU permanently onto the motherboard socket
C) Limiting the CPU clock speed to save electricity
D) Locking the server rack door with a combination pin
**Answer: A**
*Explanation: CPU pinning binds specific vCPUs of a performance-critical VNF (such as a 4G/5G user plane gateway) directly to dedicated physical processor cores, isolating them from hypervisor OS tasks and preventing CPU scheduling latency.*

137. In NFV MANO, what does the descriptor known as NSD (Network Service Descriptor) specify? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) The topology, interconnection relationships, and forwarding paths between multiple VNFs that together form an end-to-end telecommunications service
B) The password of the system administrator
C) The retail price of the subscriber SIM card
D) The serial number of the rack cooling fan
**Answer: A**
*Explanation: An NSD (Network Service Descriptor) is a top-level template that models an entire telecommunications service (e.g., a virtual IMS or virtual EPC), defining which VNFs are included, how they connect via Virtual Links, and their Service Function Chains.*

138. What does "VNF Auto-Healing" signify in cloud-native telecom operations? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) The automatic detection of a failed VNF instance and immediate automated recovery or replacement by the VNFM without human intervention
B) Medical treatment of cellular field technicians
C) Polishing scratched optical fiber connectors
D) Using anti-virus software on office PCs
**Answer: A**
*Explanation: VNF auto-healing is an automated fault-recovery capability where the VNFM detects an unhealthy or crashed VNF instance through health checks, automatically restarting, recreating, or migrating the VNF to another healthy compute node.*

139. How does Network Function Virtualization (NFV) differ conceptually from Software-Defined Networking (SDN)? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) NFV focuses on migrating network functions from proprietary hardware to virtualized software; SDN focuses on separating the network control plane from the data forwarding plane
B) NFV is for home routers; SDN is for space satellites
C) NFV only handles analog voice; SDN only handles digital data
D) There is no difference; they are identical terms
**Answer: A**
*Explanation: NFV decouples network applications/functions from dedicated hardware to run on virtualized standard servers. SDN decouples the control plane (routing intelligence) from the data plane (packet forwarding hardware), providing centralized programmable network control. They are complementary.*

140. In carrier-grade NFV deployments, what is the required service availability target (the "five nines" standard)? (hand-note/cloud-computing.md/nfv-vnf-mano-orchestration-cellular-virtualization)
A) 90.000%
B) 95.000%
C) 99.999% (less than 5.26 minutes of unscheduled downtime per year)
D) 99.000%
**Answer: C**
*Explanation: Carrier-grade telecommunications networks mandate "five nines" (99.999%) availability, which equates to a maximum allowable unplanned downtime of no more than 5 minutes and 15 seconds per entire year across all services.*


## Topic 08: Cloud Radio Access Networks (C-RAN) & Open Radio Access Networks (O-RAN)

141. What is the fundamental architecture of a traditional Cloud Radio Access Network (C-RAN)? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) Centralizing Baseband Units (BBUs) from multiple cell sites into a shared centralized BBU pool, connecting to Remote Radio Heads (RRHs) via high-speed optical fronthaul links
B) Moving all core network switches onto satellite dishes
C) Storing voice messages on public internet websites
D) Replacing fiber optic cables with copper telephone lines
**Answer: A**
*Explanation: In C-RAN, the baseband processing units (BBUs) are decoupled from the cell towers and consolidated into centralized BBU pools (central offices/edge data centers). Only lightweight Remote Radio Heads (RRHs) remain at the cell towers, connected via high-bandwidth optical fronthaul.*

142. What legacy digital interface protocol was standardly used to carry raw digitized IQ radio samples over fiber in early C-RAN deployments? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) Common Public Radio Interface (CPRI)
B) Hypertext Transfer Protocol (HTTP)
C) Simple Mail Transfer Protocol (SMTP)
D) Telnet
**Answer: A**
*Explanation: Early C-RAN utilized the Common Public Radio Interface (CPRI) to stream digitized time-domain In-phase and Quadrature (IQ) radio samples over dedicated optical links between the BBU and RRH.*

143. Why does legacy CPRI become impractical and unscalable for 5G Massive MIMO (e.g., 64T64R with 100 MHz bandwidth)? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) CPRI transmits raw IQ data at a constant bit rate that scales linearly with antenna count and bandwidth, demanding over 100 Gbps of constant fronthaul bandwidth per tower
B) CPRI cannot work over single-mode optical fibers
C) CPRI is an analog protocol that cannot carry digital bits
D) CPRI was banned by the United Nations
**Answer: A**
*Explanation: Legacy CPRI streams uncompressed IQ samples continuously regardless of user traffic load. For a 64T64R 100 MHz 5G carrier, CPRI requires ~100 to 150 Gbps of dedicated, rigid bandwidth per site, making optical fronthaul prohibitively expensive.*

144. Which packetized protocol over standard Ethernet (IEEE 802.3) was introduced to replace legacy CPRI, scaling fronthaul bandwidth with actual user traffic load? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) eCPRI (Enhanced Common Public Radio Interface)
B) FTP
C) TFTP
D) AppleTalk
**Answer: A**
*Explanation: eCPRI defines a packetized, Ethernet-based specification that encapsulates radio data into standard Ethernet frames or IP/UDP packets. Bandwidth scales with actual physical resource block (PRB) usage rather than raw antenna elements, enabling statistical multiplexing.*

145. What is the core mission of the O-RAN ALLIANCE? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) To disaggregate the proprietary RAN ecosystem into open, interoperable, multi-vendor, software-defined, and intelligent components connected via standardized open interfaces
B) To build closed proprietary microchips
C) To manufacture smartphone glass screens
D) To restrict cellular technology to a single vendor
**Answer: A**
*Explanation: The O-RAN Alliance aims to transform the Radio Access Network industry by opening up proprietary interfaces, enabling operators to mix and match radio units, baseband hardware, and RAN software from diverse vendors while injecting AI/ML-driven intelligence.*

146. In the 3GPP and O-RAN disaggregated architecture, what are the three decomposed functional nodes of a 5G gNodeB? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) O-CU (Central Unit), O-DU (Distributed Unit), and O-RU (Radio Unit)
B) BTS, BSC, and MSC
C) NodeB, RNC, and SGSN
D) MME, SGW, and PGW
**Answer: A**
*Explanation: The gNodeB is disaggregated into: 1) O-CU (Open Central Unit - handles non-real-time higher layers: RRC, SDAP, PDCP), 2) O-DU (Open Distributed Unit - handles real-time lower layers: RLC, MAC, High-PHY), and 3) O-RU (Open Radio Unit - handles Low-PHY and RF).*

147. Which functional split option is officially standardized by the O-RAN Alliance (WG4) for the Open Fronthaul interface between O-DU and O-RU? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) Split Option 2
B) Split Option 7-2x
C) Split Option 8
D) Split Option 6
**Answer: B**
*Explanation: The O-RAN Alliance selected Split Option 7-2x (variants 7-2a and 7-2b) as the open fronthaul standard. In Split 7-2x, higher PHY functions (coding, scrambling, layer mapping) stay in the O-DU, while lower PHY functions (FFT/iFFT, CP addition, digital beamforming) are handled by the O-RU.*

148. In the O-RAN Split 7-2x architecture, which signal processing operations are specifically executed inside the O-RU (Radio Unit)? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) Fast Fourier Transform (FFT) / Inverse FFT (iFFT), Cyclic Prefix (CP) addition/removal, and digital beamforming
B) MAC layer scheduling and HARQ retransmissions
C) RRC connection state handling
D) IP packet encryption
**Answer: A**
*Explanation: Under Split 7-2x, the O-RU executes digital beamforming weight application, Inverse Fast Fourier Transform (iFFT) and Cyclic Prefix insertion on downlink, and CP removal and Fast Fourier Transform (FFT) on uplink before transmitting frequency-domain IQ symbols over eCPRI.*

149. In 3GPP specifications, which functional split is standardized for the F1 interface connecting the Central Unit (CU) and Distributed Unit (DU)? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) Split Option 2 (PDCP/RLC split)
B) Split Option 8
C) Split Option 1
D) Split Option 7
**Answer: A**
*Explanation: 3GPP standardized Split Option 2 for the F1 interface: the Central Unit (CU) hosts RRC and PDCP (and SDAP in 5G), while the Distributed Unit (DU) hosts RLC, MAC, and the Physical layer.*

150. Within the O-CU (Open Central Unit), what interface connects the O-CU Control Plane (O-CU-CP) and O-CU User Plane (O-CU-UP)? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) E1 interface
B) F1-C
C) X2
D) N3
**Answer: A**
*Explanation: 3GPP TS 38.460 specifies the E1 interface as the standardized control-plane reference point between the O-CU-CP (hosting RRC and PDCP control) and the O-CU-UP (hosting PDCP user plane and SDAP).*

151. What is the RAN Intelligent Controller (RIC) in the O-RAN architecture? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) A software-defined component that enables advanced AI/ML-driven optimization, policy control, and automation of radio access network resources
B) An analog volume control knob on a radio
C) A hand-held walkie-talkie
D) A backup generator starter motor
**Answer: A**
*Explanation: The RIC is a software-defined intelligence platform in O-RAN that runs third-party optimization applications to programmatically control, automate, and optimize radio resource management (RRM), interference, handover, and energy consumption using AI and machine learning.*

152. What are the two types of RAN Intelligent Controllers (RIC) defined by the O-RAN architecture? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) Non-Real-Time RIC (Non-RT RIC) and Near-Real-Time RIC (Near-RT RIC)
B) Analog RIC and Digital RIC
C) Fixed RIC and Mobile RIC
D) Fast RIC and Slow RIC
**Answer: A**
*Explanation: O-RAN defines two complementary controllers: 1) Non-Real-Time RIC (operates on control loops > 1 second inside the SMO), and 2) Near-Real-Time RIC (operates on control loops between 10 ms and 1 second).*

153. What is the typical operational control-loop latency of the Near-RT RIC, and what are its hosted microservice applications called? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) Latency between 10 ms and 1 second; applications are called "xApps"
B) Latency greater than 1 hour; applications are called "zApps"
C) Latency less than 1 microsecond; applications are called "cApps"
D) Latency exactly 24 hours; applications are called "pApps"
**Answer: A**
*Explanation: The Near-RT RIC operates within control loops ranging from 10 milliseconds to 1 second. It hosts specialized plug-and-play microservices called "xApps" that perform real-time optimization like traffic steering, QoS enforcement, and cell load balancing.*

154. What is the operational control-loop latency of the Non-RT RIC, and what are its hosted applications called? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) Latency greater than 1 second (> 1 s); applications are called "rApps"
B) Latency under 1 millisecond; applications are called "xApps"
C) Latency of exactly 1 minute; applications are called "bApps"
D) Latency of 5 nanoseconds; applications are called "mApps"
**Answer: A**
*Explanation: The Non-RT RIC resides inside the Service Management and Orchestration (SMO) framework, executing control loops exceeding 1 second (> 1 s). It hosts applications called "rApps" that perform policy guidance, AI model training, and long-term network analytics.*

155. Which standardized open interface connects the Near-RT RIC to the underlying E2 Nodes (O-CU-CP, O-CU-UP, and O-DU)? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) E2 interface
B) A1 interface
C) O1 interface
D) Open Fronthaul
**Answer: A**
*Explanation: The E2 interface is the standardized interface connecting the Near-RT RIC to the O-RAN nodes (O-CU-CP, O-CU-UP, O-DU). It allows xApps to collect granular radio telemetry and execute RAN control policies in near-real time.*

156. Which O-RAN interface connects the Non-RT RIC (inside SMO) to the Near-RT RIC to provide intent-based policies and AI/ML model deployment? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) A1 interface
B) E2 interface
C) O1 interface
D) F1-U
**Answer: A**
*Explanation: The A1 interface connects the Non-RT RIC to the Near-RT RIC. It communicates policy management guidelines, intent enforcement, and trained machine learning models from the SMO down to xApps running in the Near-RT RIC.*

157. What is the role of the O1 interface in the O-RAN architecture? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) Providing FCAPS (Fault, Configuration, Accounting, Performance, and Security) management between the SMO and all O-RAN network elements (O-CU, O-DU, O-RU, Near-RT RIC)
B) Transmitting user voice packets to cell phones
C) Supplying AC power to cell sites
D) Connecting laptop web browsers to Wi-Fi
**Answer: A**
*Explanation: The O1 interface provides operations and management (O&M) connectivity between the Service Management and Orchestration (SMO) framework and O-RAN components, supporting standardized FCAPS operations via NETCONF/YANG.*

158. What does "SMO" stand for in the O-RAN Alliance architectural framework? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) Service Management and Orchestration
B) Synchronous Microwave Oscillator
C) Subscriber Mobile Organization
D) Standard Modulation Output
**Answer: A**
*Explanation: SMO stands for Service Management and Orchestration. It is the centralized management framework responsible for end-to-end lifecycle management of RAN components, hosting the Non-RT RIC, and managing O-Cloud resources via the O2 interface.*

159. In O-RAN architecture, what is the "O-Cloud"? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) The cloud computing platform comprising physical hardware nodes, virtualization layer, and software management that hosts virtualized O-RAN functions (O-CU, O-DU, Near-RT RIC)
B) Rain clouds that cause radio fading
C) An online backup service for iPhone contacts
D) A weather forecast server
**Answer: A**
*Explanation: The O-Cloud (O-RAN Cloud) is the telco-grade cloud infrastructure platform (consisting of COTS compute nodes, accelerators like FPGA/ASIC/GPU, and virtualization/container software) that hosts O-RAN virtual network functions.*

160. What is the primary difference between the Open Fronthaul C-Plane, U-Plane, S-Plane, and M-Plane in O-RAN WG4 specifications? (hand-note/computer-networks.md/c-ran-o-ran-fronthaul-split-ric-e2-open-interfaces)
A) C-Plane carries scheduling commands/beamforming weights; U-Plane carries user IQ data; S-Plane carries timing/synchronization (IEEE 1588); M-Plane carries management/configuration (NETCONF)
B) They represent four different color-coded optical fiber cables
C) They are four different frequencies of FM radio
D) They represent four separate telephone numbers for technicians
**Answer: A**
*Explanation: O-RAN WG4 defines four planes across the Open Fronthaul: Control (C-Plane) for scheduling/beamforming directives; User (U-Plane) for IQ user data transfer; Synchronization (S-Plane) for precise phase/frequency alignment using IEEE 1588v2/SyncE; and Management (M-Plane) for FCAPS configuration using NETCONF/YANG.*

## Topic 09: 5G Network Slicing

161. What is the fundamental concept of 5G Network Slicing as defined by 3GPP? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) Dividing physical optical cables into smaller copper wires
B) Creating multiple independent, isolated, end-to-end logical networks on top of a shared physical infrastructure, each customized for specific business and QoS requirements
C) Restricting data usage to daylight hours only
D) Giving every subscriber a separate cell tower
**Answer: B**
*Explanation: 5G Network Slicing allows telecom operators to create dedicated, logically isolated virtual networks (slices) over a shared physical infrastructure. Each slice provides specific SLA guarantees (latency, reliability, throughput) for diverse service types.*

162. What does the acronym S-NSSAI stand for in 3GPP 5G specifications? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) System Network Slice Selection Access Identifier
B) Single Network Slice Selection Assistance Information
C) Secure Network Slice Service Application Integration
D) Service Node Slice Selection Availability Indicator
**Answer: B**
*Explanation: 3GPP defines S-NSSAI as Single Network Slice Selection Assistance Information. An S-NSSAI uniquely identifies an individual network slice.*

163. What two primary fields compose an S-NSSAI structure? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) Slice/Service Type (SST, 8-bit) and Slice Differentiator (SD, 24-bit)
B) PLMN ID and Cell ID
C) IMSI and IMEI
D) IP address and Subnet mask
**Answer: A**
*Explanation: An S-NSSAI is composed of a mandatory 8-bit Slice/Service Type (SST) which describes the expected network behavior in terms of features and services, and an optional 24-bit Slice Differentiator (SD) that distinguishes among multiple slices of the same SST.*

164. What is the 3GPP standardized SST (Slice/Service Type) value designated for Ultra-Reliable Low-Latency Communications (URLLC)? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) SST = 1
B) SST = 2
C) SST = 3
D) SST = 4
**Answer: B**
*Explanation: 3GPP standardizes four global SST values: SST = 1 for eMBB (Enhanced Mobile Broadband); SST = 2 for URLLC (Ultra-Reliable Low-Latency Communications); SST = 3 for MIoT/mMTC (Massive IoT); and SST = 4 for V2X (Vehicle-to-Everything).*

165. What is the standardized SST value designated for Massive IoT (mMTC / MIoT)? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) SST = 1
B) SST = 2
C) SST = 3
D) SST = 4
**Answer: C**
*Explanation: SST value 3 is standardized for Massive IoT (mMTC/MIoT), optimized for high connection density, small intermittent packet payloads, and extended battery lifetimes.*

166. What is the maximum number of S-NSSAIs that can be simultaneously signaled in an Allowed NSSAI to a UE over the air interface? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) 4
B) 8
C) 16
D) 32
**Answer: B**
*Explanation: 3GPP specifications define that a UE can be simultaneously served by and have active access to a maximum of 8 S-NSSAIs in its Allowed NSSAI at any given time.*

167. In 5G Core, which control-plane Network Function is specifically responsible for selecting the appropriate network slice instances and determining the Allowed NSSAI for a UE? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) NSSF (Network Slice Selection Function)
B) UPF (User Plane Function)
C) SMF (Session Management Function)
D) CHF (Charging Function)
**Answer: A**
*Explanation: The NSSF (Network Slice Selection Function) evaluates slice selection policies, determines the Allowed NSSAI and Configured NSSAI for the UE's current registration area, and selects the target AMF or network slice instance.*

168. Which 3GPP reference point/interface connects the AMF to the NSSF? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) N1
B) N11
C) N22 (Nnssf service-based interface)
D) N4
**Answer: C**
*Explanation: The reference point between the Access and Mobility Management Function (AMF) and the NSSF is designated as N22 (using the service-based interface Nnssf_NSSelection).*

169. What is the "Configured NSSAI" in 5G network slicing? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) The set of S-NSSAIs provisioned in the UE by the home network (via USIM or OTA signaling) applicable to one or more PLMNs
B) The slices the user selects in their mobile browser settings
C) The slice used exclusively for software downloads
D) A list of defective cell towers
**Answer: A**
*Explanation: The Configured NSSAI is provisioned by the operator into the UE (in the USIM or via NAS registration accept message) indicating which slices the UE is authorized to request in that serving PLMN.*

170. During the 5G Registration procedure, what is the "Requested NSSAI"? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) The list of S-NSSAIs that the UE explicitly requests from the network in its NAS Registration Request message
B) The list of rejected slices sent by the core network
C) The billing invoice for network usage
D) A list of all available Wi-Fi access points
**Answer: A**
*Explanation: The Requested NSSAI contains the S-NSSAIs that the UE submits to the network in its Registration Request message, chosen from its Configured NSSAI based on active application requirements.*

171. What does the "Allowed NSSAI" represent? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) The set of S-NSSAIs approved and authorized by the serving AMF/NSSF that the UE is allowed to use in its current Registration Area
B) The list of public websites the user is permitted to visit
C) The slices available only when connected to a home router
D) Slices reserved exclusively for national defense
**Answer: A**
*Explanation: The Allowed NSSAI is the list of slices provided by the serving AMF to the UE upon successful registration, indicating the specific S-NSSAIs that the UE is authorized to establish PDU sessions with in that tracking area.*

172. If a UE requests an S-NSSAI that the currently connected AMF cannot support, what procedure does the NSSF coordinate? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) Permanent disconnection of the SIM card
B) AMF Reallocation procedure, redirecting the UE to an AMF that supports the requested slice
C) Downgrading the user to 2G GSM permanently
D) Disabling the gNodeB radio transmitter
**Answer: B**
*Explanation: If the initial AMF receiving the registration request cannot serve the requested slice, the NSSF provides a candidate AMF Set or target AMF address. The initial AMF then executes an AMF Reallocation via the gNodeB to route the UE's NAS signaling to the appropriate AMF.*

173. What is "Slice Isolation" in 5G network slicing? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) Enforcing architectural, performance, and security boundaries so that congestion, faults, or security breaches in one slice do not impact the operation or SLA of another slice
B) Turning off the cell tower when not in use
C) Physical air-gapping of mobile handsets
D) Placing servers in sound-proof rooms
**Answer: A**
*Explanation: Slice isolation ensures performance, fault, and security independence between slices. Even if an eMBB slice experiences extreme traffic surges or DDoS attacks, an adjacent URLLC (e.g., smart grid control or automated vehicles) slice continues uninterrupted with guaranteed latency and bandwidth.*

174. Which transport network technology is standardly deployed to deliver hard, deterministic, time-sensitive isolation for 5G network slices at the physical/link layer? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) FlexE (Flexible Ethernet - OIF standard) and Hard Slicing via OTN / TDM sub-channels
B) Dial-up modem multiplexing
C) Unshielded Twisted Pair Cat3 cables
D) Unmanaged Ethernet hubs
**Answer: A**
*Explanation: Flexible Ethernet (FlexE) decouples the MAC rate from the physical PHY rate, providing hard physical-layer time-division multiplexed slicing over standard Ethernet interfaces. This delivers deterministic latency, zero packet jitter, and strict circuit-like isolation for URLLC slices.*

175. How is a 5G PDU Session tied to a specific network slice? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) Every PDU Session is established associated with exactly one specific S-NSSAI and one Data Network Name (DNN)
B) PDU Sessions are independent of slices
C) One PDU Session contains all 8 S-NSSAIs simultaneously
D) Slices only apply to SMS messages
**Answer: A**
*Explanation: When establishing a PDU session, the UE includes an S-NSSAI and a DNN. A PDU session belongs to exactly one network slice, ensuring that all user data flows belonging to that session traverse the specific dedicated UPF and QoS pathways allocated to that slice.*

176. Which network function acts as the central policy repository that provides user-subscription-based slice restrictions and authorization to the AMF/NSSF? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) Unified Data Management (UDM)
B) User Plane Function (UPF)
C) SMF
D) EIR
**Answer: A**
*Explanation: The UDM stores the subscriber's permanent subscription profile, including the Subscribed S-NSSAIs and default S-NSSAI. During registration, the AMF queries the UDM (via Nudm_SDM) to verify which slices the user is subscribed to.*

177. In 5G RAN slicing, what is the difference between "Hard Slicing" and "Soft Slicing"? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) Hard slicing statically reserves dedicated physical resource blocks (PRBs) exclusively for a slice; soft slicing dynamically shares PRBs using weighted priority scheduling
B) Hard slicing is for concrete buildings; soft slicing is for open fields
C) Hard slicing uses high-voltage power lines
D) Soft slicing only operates on Saturday and Sunday
**Answer: A**
*Explanation: Hard slicing in the RAN dedicates fixed, non-sharable Radio Resource Blocks (PRBs) to a slice, ensuring guaranteed bandwidth at the cost of lower multiplexing efficiency. Soft slicing dynamically allocates PRBs based on real-time traffic and QoS weights, maximizing spectral efficiency.*

178. What 3GPP specification framework standardizes Network Slice Management and Orchestration (NSMS / NSSMF)? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) 3GPP TS 28.530 / TS 28.531 (Management and orchestration; Concepts and lifecycle management)
B) ITU-T G.703
C) IEEE 802.11b
D) RFC 791
**Answer: A**
*Explanation: 3GPP TS 28.530 and TS 28.531 define the lifecycle management, orchestration, and provisioning of 5G network slices, including the CSMF (Communication Service Management Function), NSMF (Network Slice Management Function), and NSSMF (Network Slice Subnet Management Function).*

179. What is the role of the Network Slice Subnet Management Function (NSSMF)? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) Managing the lifecycle, configuration, and performance of slice subnets within a specific network domain (e.g., RAN NSSMF, Core NSSMF, Transport NSSMF)
B) Printing monthly customer bills
C) Regulating battery backup voltage
D) Designing smartphone antennas
**Answer: A**
*Explanation: The NSSMF is responsible for domain-specific slice management. An end-to-end slice is decomposed by the NSMF into three subnets: RAN Subnet (managed by RAN NSSMF), Transport Subnet (TN NSSMF), and Core Subnet (Core NSSMF).*

180. Which component in the UE operating system maps application traffic (e.g., enterprise VPN vs YouTube) to the appropriate S-NSSAI and PDU Session? (hand-note/computer-networks.md/5g-network-slicing-nssai-nssf-embb-urllc-mmtc)
A) URSP (UE Route Selection Policy) rules provisioned by the PCF
B) The mobile screen brightness controller
C) The SIM card pin lock
D) The Bluetooth driver
**Answer: A**
*Explanation: URSP (UE Route Selection Policy) rules are sent by the Policy Control Function (PCF) to the UE. The UE OS uses URSP traffic descriptors (Application ID, IP 5-tuple, domain) to route application traffic to the corresponding S-NSSAI, DNN, and PDU session.*


## Topic 10: Packet Switching and Call Control

181. What is the fundamental difference between Datagram Packet Switching and Virtual Circuit Packet Switching? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) In datagram switching, every packet is treated independently and routed individually based on destination IP; in virtual circuit switching, a logical connection path is pre-established before data transmission, and all packets follow that path using connection identifiers
B) Datagram switching uses telephone copper cables while virtual circuit uses radio
C) Virtual circuit switching does not support digital data
D) Datagram switching requires dedicated reserved bandwidth for the entire call
**Answer: A**
*Explanation: Datagram networks (e.g., the Internet Protocol) are connectionless; intermediate routers inspect destination addresses on every packet independently. Virtual circuit networks (e.g., X.25, Frame Relay, ATM, MPLS) establish a logical path beforehand, and packets carry short virtual circuit identifiers (VCI/labels).*

182. In packet networks, total nodal packet delay consists of which four fundamental components? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) Processing delay, Queuing delay, Transmission delay, and Propagation delay
B) Dialing delay, Ringing delay, Speaking delay, and Hanging up delay
C) Uplink delay, Downlink delay, Satellite delay, and Copper delay
D) Modulation delay, Coding delay, Interleaving delay, and Encryption delay
**Answer: A**
*Explanation: Total nodal delay $d_{nodal} = d_{proc} + d_{queue} + d_{trans} + d_{prop}$. Processing delay is header examination; queuing delay is wait time in buffer; transmission delay is $L/R$ (packet length divided by link transmission rate); and propagation delay is $d/s$ (physical distance divided by propagation speed).*

183. If a packet has a length of 1,250 bytes (10,000 bits) and is transmitted over a 100 Mbps Ethernet link, what is the Transmission Delay ($d_{trans}$)? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) 0.1 milliseconds ($100\ \mu\text{s}$)
B) 1.0 millisecond
C) 10 milliseconds
D) 0.01 milliseconds ($10\ \mu\text{s}$)
**Answer: A**
*Explanation: Transmission delay $d_{trans} = L / R = \frac{10,000\text{ bits}}{100 \times 10^6\text{ bps}} = 10^{-4}\text{ seconds} = 0.1\text{ ms} = 100\ \mu\text{s}$.*

184. Session Initiation Protocol (SIP) is standardized under which IETF Request for Comments (RFC)? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) RFC 791
B) RFC 2460
C) RFC 3261
D) RFC 2131
**Answer: C**
*Explanation: SIP (Session Initiation Protocol) is standardized under IETF RFC 3261 as an application-layer text-based control protocol for creating, modifying, and terminating multimedia sessions (VoIP, video, conferencing).*

185. In SIP protocol operations, which request method is sent by a User Agent Client to initiate a multimedia call session? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) INVITE
B) REGISTER
C) SUBSCRIBE
D) NOTIFY
**Answer: A**
*Explanation: The SIP INVITE method is used to initiate a multimedia call session with another user agent. It carries session description details (in SDP) proposing media codecs, IP addresses, and ports.*

186. Which SIP request method is sent to terminate an established, active call session? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) CANCEL
B) BYE
C) DROP
D) DISCONNECT
**Answer: B**
*Explanation: The SIP BYE method is sent by either party to release and terminate an already established, answered session. (CANCEL is used to abort a pending call before it has been answered).*

187. In SIP status response codes, what does a "180 Ringing" message indicate? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) A provisional (informational) response indicating the destination user agent is actively alerting/ringing the callee
B) A successful final response confirming call connection
C) A client authentication error
D) A server failure
**Answer: A**
*Explanation: SIP response codes follow HTTP conventions: 1xx codes are provisional/informational. "180 Ringing" indicates the destination terminal has received the INVITE and is actively alerting the recipient.*

188. Which SIP status response code represents successful session establishment ("200 OK")? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) 200 OK
B) 202 Accepted
C) 404 Not Found
D) 486 Busy Here
**Answer: A**
*Explanation: "200 OK" is the standard success code indicating that the destination party has answered the call or successfully processed the request.*

189. In a standard SIP call flow, after the calling party receives a "200 OK" response to an INVITE, which SIP method MUST the caller transmit to confirm the three-way handshake? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) ACK
B) PRACK
C) CONFIRM
D) UPDATE
**Answer: A**
*Explanation: SIP uses a three-way handshake for session establishment: INVITE $\to$ 200 OK $\to$ ACK. The ACK method confirms that the client received the final 200 OK response, after which real-time media flows directly via RTP.*

190. What is the fundamental role of Session Description Protocol (SDP - RFC 4566) carried inside SIP message bodies? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) Describing multimedia session capabilities, including supported audio/video codecs, sampling rates, IP addresses, and UDP port numbers for media exchange
B) Authenticating credit card payments for phone calls
C) Routing IP packets across core routers
D) Decrypting GSM A5/1 algorithms
**Answer: A**
*Explanation: SDP (RFC 4566) is a format for describing multimedia session parameters. It negotiates media details between endpoints, specifying media type (audio/video), transport protocol (RTP/AVP), IP unicast addresses, port numbers, and codecs (e.g., AMR-WB, G.711, H.264).*

191. Which transport protocol is universally used to carry actual real-time digitized voice and video payload packets in VoIP, VoLTE, and IMS networks? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) Real-time Transport Protocol (RTP) running over UDP
B) Transmission Control Protocol (TCP)
C) File Transfer Protocol (FTP)
D) Simple Network Management Protocol (SNMP)
**Answer: A**
*Explanation: RTP (RFC 3550) runs over UDP to transport real-time audio and video payloads. It includes payload type identification, packet sequence numbering, and timestamps needed for jitter buffering and synchronized playback.*

192. What is the primary function of RTCP (Real-time Transport Control Protocol)? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) Monitoring QoS and transmission statistics (packet loss, round-trip delay, and interarrival jitter) of the ongoing RTP media stream
B) Establishing call routing tables
C) Re-transmitting lost voice packets using TCP
D) Setting up firewall passwords
**Answer: A**
*Explanation: RTCP works alongside RTP, periodically transmitting control packets to participants to report reception quality metrics (fraction lost, cumulative packets lost, jitter, round-trip time), allowing endpoints to adapt transmission rates.*

193. Why is UDP preferred over TCP for transmitting real-time voice and video payloads? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) Real-time voice cannot tolerate retransmission latency; lost voice packets are better concealed than delayed by TCP acknowledgments and head-of-line blocking
B) UDP provides higher encryption than TCP
C) TCP cannot run over optical fiber cables
D) UDP is a hardware protocol while TCP is software
**Answer: A**
*Explanation: Interactive conversational voice requires end-to-end one-way latency under 150 ms (ITU-T G.114). TCP's automatic retransmissions introduce delays that make late packets useless for playback, while head-of-line blocking stalls subsequent speech. UDP transmits immediately without retransmission overhead.*

194. What protocol replaced RADIUS as the primary AAA (Authentication, Authorization, and Accounting) and policy/charging protocol in 4G LTE EPC and IMS? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) Diameter Protocol (RFC 6733)
B) TACACS+
C) Kerberos
D) SNMPv3
**Answer: A**
*Explanation: The Diameter protocol (RFC 6733) was designed as the successor to RADIUS. Running over SCTP/TCP, Diameter provides reliable transport, server-initiated messages, stateful sessions, failover capabilities, and rich Attribute-Value Pairs (AVPs) required for 4G/IMS interfaces (S6a, Gx, Rx, Cx).*

195. Which underlying transport protocol is mandated for running the Diameter protocol in telecom core networks? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) SCTP (or TCP)
B) UDP
C) ICMP
D) IGMP
**Answer: A**
*Explanation: RFC 6733 specifies that Diameter must run over reliable transport protocols, mandating SCTP (Stream Control Transmission Protocol) or TCP, eliminating the UDP packet-drop vulnerability present in legacy RADIUS.*

196. What is a Diameter Agent known as a "Diameter Routing Agent" (DRA)? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) A centralized proxy/router in 4G/IMS core networks that load-balances, routes, and aggregates Diameter signaling messages across MMEs, HSSs, PCRFs, and OCSs
B) A software program that downloads movies
C) A physical antenna coupler on a tower
D) A hand-held telephone set
**Answer: A**
*Explanation: A Diameter Routing Agent (DRA) acts as a centralized signaling proxy in the LTE/IMS core, routing Diameter requests based on Realm, Destination-Host, and subscriber identities (IMSI/MSISDN), eliminating complex full-mesh signaling links.*

197. In VoIP call control, what is the function of a Session Border Controller (SBC)? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) Securing the telecom VoIP/IMS network perimeter, performing NAT traversal, topology hiding, protocol interworking, and protecting against DoS attacks
B) Manufacturing copper telephone patch cables
C) Regulating voltage in the diesel generator
D) Providing Wi-Fi passwords to office visitors
**Answer: A**
*Explanation: An SBC sits at the border between different IP networks (e.g., between access network and core, or between peering operators). It provides perimeter security, firewall/NAT traversal, media transcoding, SIP header normalization, and topology hiding.*

198. What is the fundamental role of Media Gateway Control Protocol (MGCP / Megaco / ITU-T H.248)? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) Controlling physical Media Gateways (MGWs) from a centralized Media Gateway Controller (MGC / Softswitch) to convert between TDM voice circuits and RTP IP streams
B) Connecting personal computers to laser printers
C) Compressing email messages
D) Setting up Bluetooth headsets
**Answer: A**
*Explanation: ITU-T H.248 / Megaco is a master-slave call control protocol used by a centralized Media Gateway Controller (Softswitch/MGCF) to instruct distributed Media Gateways (MGWs) to establish, modify, and release media streams between TDM circuits and IP RTP packets.*

199. What does the SIP response code "486 Busy Here" signify? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) The callee's end system was contacted successfully but the user is currently engaged in another call and unwilling to accept additional calls
B) The requested phone number does not exist
C) The server has run out of memory
D) The user needs to recharge their balance
**Answer: A**
*Explanation: "486 Busy Here" is a 4xx client-error response indicating that the called party's device is currently busy with another call and cannot accept the incoming session.*

200. In packet-switched call flows, what mechanism is implemented to maintain ongoing VoIP audio across symmetric NAT routers that close idle UDP pinholes? (hand-note/computer-networks.md/packet-switching-call-control-sip-sdp-diameter-gtp)
A) Periodic SIP keep-alive messages (CRLF or OPTIONS) and STUN/TURN/ICE protocols
B) Turning off the router firewall permanently
C) Converting the voice to an MP3 file
D) Re-dialing the phone number every 10 seconds
**Answer: A**
*Explanation: NAT devices close idle UDP pinholes after 30-60 seconds. SIP endpoints employ periodic keep-alive pings (SIP OPTIONS, empty CRLF packets) along with STUN (Session Traversal Utilities for NAT), TURN, and ICE to discover public bindings and keep firewall pinholes open.*


## Topic 11: Evolution from Circuit Switching to Packet Core (EPC & 5GC)

201. In legacy 2G/3G mobile networks, how were voice calls and mobile data handled architecturally? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) Dual-domain architecture: Circuit-Switched (CS) domain via MSC/VLR for voice calls, and Packet-Switched (PS) domain via SGSN/GGSN for data
B) Both voice and data were handled exclusively by the Internet
C) Voice was sent via satellite and data via copper cables
D) Voice was digitized as email messages
**Answer: A**
*Explanation: 2G GSM and 3G UMTS maintained two separate core networks: the Circuit-Switched (CS) domain (MSC/VLR, GMSC) dedicated to real-time voice, and the Packet-Switched (PS) domain (SGSN, GGSN) dedicated to packet data.*

202. What revolutionary architectural change did 4G LTE Evolved Packet Core (EPC) introduce regarding circuit switching? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) LTE completely eliminated the circuit-switched core domain, implementing a pure, flat, all-IP packet-switched architecture
B) LTE introduced analog telephone lines to every cell tower
C) LTE restored rotary telephone dials
D) LTE eliminated packet data to focus purely on circuit voice
**Answer: A**
*Explanation: LTE EPC introduced an "All-IP" flat architecture. Circuit-switched hardware (MSCs) was completely removed from the 4G core. All services—including voice (via VoLTE/IMS), messaging, and web browsing—are transported as IP packets over a unified packet core.*

203. In 4G LTE networks without an IMS core for VoLTE, how does an LTE handset make a traditional voice call? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) Circuit-Switched Fallback (CSFB) to 2G GSM or 3G UMTS
B) Voice cannot be transmitted under any circumstances
C) The call is sent as a text email
D) The phone switches to FM radio transmission
**Answer: A**
*Explanation: Circuit-Switched Fallback (CSFB, 3GPP TS 23.272) is an interim mechanism allowing an LTE UE to temporarily revert back to a legacy 2G or 3G circuit-switched network to place or receive a voice call via the SGs interface between MME and legacy MSC.*

204. What is the fundamental design paradigm of the 5G Core (5GC) control plane? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) Service-Based Architecture (SBA) utilizing stateless microservices communicating via RESTful APIs (HTTP/2 with JSON)
B) Proprietary binary signaling over coaxial cables
C) Circuit-switched SS7 over E1 trunks
D) Analog tone signaling
**Answer: A**
*Explanation: 5G Core control plane is built on Service-Based Architecture (SBA). Instead of point-to-point reference interfaces with custom binary protocols, Network Functions (NFs) act as service producers and consumers interacting via RESTful APIs over HTTP/2 using JSON serialization.*

205. In the 5G Service-Based Architecture (SBA), which transport protocol and application layer protocol are standardized for control plane NF service communication? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) TCP as transport, HTTP/2 as application layer protocol with JSON payloads
B) UDP with raw ASCII text
C) SCTP with SS7 MTP3
D) NetBEUI
**Answer: A**
*Explanation: 3GPP TS 29.500 standardizes the 5GC Service-Based Architecture on HTTP/2 running over TCP (with TLS for encryption). Payloads are serialized in JSON format, adopting modern web scale software paradigms.*

206. Which 5G Core Network Function combines the mobility and access control functions previously performed by the 4G MME? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) AMF (Access and Mobility Management Function)
B) SMF (Session Management Function)
C) UPF (User Plane Function)
D) AUSF (Authentication Server Function)
**Answer: A**
*Explanation: The AMF terminates the NAS signaling (N1) and RAN control signaling (N2), handling registration, connection management, reachability, mobility, and access authentication coordination, replacing the mobility management half of the 4G MME.*

207. Which 5G Core Network Function handles session establishment, IP address allocation, and session management, separating these duties from mobility management? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) Session Management Function (SMF)
B) AMF
C) PCF
D) NRF
**Answer: A**
*Explanation: The SMF is responsible for session management (PDU session establishment, modification, and release), IP address allocation to UEs, and configuring forwarding rules into the UPF over the N4 interface, decoupling session management from mobility (AMF).*

208. In 5G Core, which single entity handles all user plane packet routing, forwarding, QoS enforcement, and external network interconnect, replacing both the 4G SGW-U and PGW-U? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) User Plane Function (UPF)
B) AMF
C) AUSF
D) UDM
**Answer: A**
*Explanation: The UPF (User Plane Function) is the unified data-plane entity in the 5GC. It handles packet routing and forwarding, acts as mobility anchor, enforces QoS, applies packet inspection/filtering, and connects to external Data Networks (DN via N6).*

209. Which 5GC Network Function acts as the central service discovery registry where all Network Functions register their IP addresses, profiles, and supported services? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) Network Repository Function (NRF)
B) User Plane Function (UPF)
C) Network Exposure Function (NEF)
D) Short Message Service Function (SMSF)
**Answer: A**
*Explanation: The NRF (Network Repository Function) maintains an active registry of all deployed 5G NFs and their capabilities. When a NF (e.g., AMF) needs to find another NF (e.g., SMF or UDM), it queries the NRF via the Nnrf interface, enabling dynamic service discovery.*

210. Which 5G Core Network Function is responsible for securely exposing 5G core capabilities and events to third-party and external enterprise applications? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) Network Exposure Function (NEF)
B) Unified Data Repository (UDR)
C) Charging Function (CHF)
D) Binding Support Function (BSF)
**Answer: A**
*Explanation: The NEF (Network Exposure Function) acts as a secure API gateway between the 5G Core and external third-party application functions (AFs), translating internal parameters and securely exposing network events (e.g., device location, QoS on demand).*

211. In 5G Core, which function replaces the 4G PCRF for policy decisions and QoS rule creation? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) Policy Control Function (PCF)
B) AMF
C) UDM
D) NSSF
**Answer: A**
*Explanation: The PCF (Policy Control Function) governs network behavior by providing policy rules to control plane functions (AMF and SMF), determining QoS limits, network slicing policies, and charging policies.*

212. Which protocol is utilized over the N4 interface between the SMF (Control Plane) and the UPF (User Plane) in 5GC? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) Packet Forwarding Control Protocol (PFCP - 3GPP TS 29.244)
B) BGP
C) SIP
D) SNMP
**Answer: A**
*Explanation: The N4 interface uses PFCP (Packet Forwarding Control Protocol, 3GPP TS 29.244) over UDP. The SMF uses PFCP to program Packet Detection Rules (PDRs), Forwarding Action Rules (FARs), and QoS Enforcement Rules (QERs) into the UPF.*

213. What is the fundamental difference between 5G Non-Standalone (NSA) and 5G Standalone (SA) deployments? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) 5G NSA (Option 3x) anchors control signaling to an existing 4G eNodeB and 4G EPC core; 5G SA (Option 2) connects 5G gNodeBs directly to a cloud-native 5G Core (5GC) without requiring any 4G infrastructure
B) NSA operates without antennas; SA operates with antennas
C) NSA is only for laptops; SA is only for mobile phones
D) NSA operates on analog radio; SA operates on digital radio
**Answer: A**
*Explanation: In 5G NSA (Option 3x), the 5G NR radio operates in Dual Connectivity alongside an LTE anchor eNodeB connected to the legacy 4G EPC core. In 5G SA (Option 2), the gNodeB connects directly to a new cloud-native 5G Core (5GC), enabling full slicing, ultra-low latency, and SBA.*

214. In 5G NSA architecture, which specific 3GPP deployment option is most widely deployed by global operators for initial commercial 5G rollout? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) Option 3x (EN-DC: E-UTRA-NR Dual Connectivity with EPC)
B) Option 1
C) Option 5
D) Option 7
**Answer: A**
*Explanation: Option 3x is the dominant commercial NSA architecture. The eNodeB acts as the master node handling control plane signaling with the 4G EPC (MME), while user plane data is split directly at the 5G en-gNodeB and forwarded to the 4G S-GW.*

215. What is the "Subscription Permanent Identifier" (SUPI) in 5G, and what legacy parameter does it correspond to? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) The globally unique permanent identity of a subscriber, corresponding directly to the IMSI in 2G/3G/4G
B) The IMEI of the handset
C) The temporary IP address
D) The Wi-Fi MAC address
**Answer: A**
*Explanation: The SUPI (Subscription Permanent Identifier) is the 5G equivalent of the IMSI, uniquely identifying the subscriber. To preserve privacy, the SUPI is never transmitted in cleartext over the 5G radio interface.*

216. How does 5G eliminate IMSI-catchers (false base station eavesdropping) over the radio interface? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) The UE encrypts the SUPI using the operator's public key (via ECIES scheme) inside the USIM, generating a Subscription Concealed Identifier (SUCI) before over-the-air transmission
B) The UE turns off its transmitter
C) The UE changes its phone number every 2 minutes
D) 5G does not use any encryption
**Answer: A**
*Explanation: In 5G, the cleartext SUPI is never broadcast over the air. Instead, the USIM encrypts the SUPI using the home operator's public key using Elliptic Curve Integrated Encryption Scheme (ECIES) to generate a SUCI (Subscription Concealed Identifier), completely thwarting IMSI-catcher attacks.*

217. In 5G Core, which function decrypts the SUCI to recover the true subscriber SUPI? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) Subscription Identifier De-concealing Function (SIDF) located within the UDM/UDR
B) The gNodeB base station
C) The local AMF
D) The UPF
**Answer: A**
*Explanation: The SIDF (Subscription Identifier De-concealing Function) resides inside the home network's UDM/UDR. Using the operator's private key, the SIDF decrypts the SUCI received from the AUSF/AMF to recover the subscriber's permanent SUPI.*

218. In 5G Core, which function performs subscriber authentication and key generation in conjunction with the UDM? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) Authentication Server Function (AUSF)
B) Session Management Function (SMF)
C) User Plane Function (UPF)
D) Short Message Service Function (SMSF)
**Answer: A**
*Explanation: The AUSF (Authentication Server Function) acts as the authentication server in 5GC, performing 5G-AKA or EAP-AKA' authentication procedures by obtaining authentication vectors from the UDM and validating authentication responses.*

219. What is the fundamental difference between State-full and Stateless design in 5G Core Network Functions? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) Stateless NFs separate compute processing logic from data storage, saving all subscriber session state in an external Unified Data Repository (UDR) or Unstructured Data Storage Function (UDSF)
B) State-full NFs are faster
C) Stateless NFs do not use power
D) There is no difference
**Answer: A**
*Explanation: In a stateless 5GC design, NFs (like AMF and SMF) do not store subscriber session data locally in memory. Instead, state is persisted in an external shared database (UDSF/UDR). If an NF instance crashes, any other NF instance can instantly retrieve the state and continue service without interruption.*

220. What is the function of the Unstructured Data Storage Function (UDSF) in 5GC? (hand-note/computer-networks.md/evolution-circuit-switching-to-packet-core-epc-5gc-sba)
A) Storing dynamic, unstructured session and context data for stateless Network Functions
B) Storing audio music files for ringtones
C) Storing video surveillance footage
D) Backing up the operating system of routers
**Answer: A**
*Explanation: The UDSF (Unstructured Data Storage Function) is standardized in 3GPP TS 23.501 to store transient, dynamic unstructured operational state and session data for any 5G NF, enabling full NF statelessness and instant scaling.*


## Topic 12: Call Flow, Session Management, and Mobility Control

221. In 4G LTE, what is the initial signaling procedure executed by a UE upon powering on to register with the network and obtain an IP address? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) Initial Attach Procedure
B) Tracking Area Update only
C) Service Request without attach
D) Paging Response
**Answer: A**
*Explanation: The LTE Initial Attach procedure (3GPP TS 23.401) registers the UE with the EPC (MME, HSS), executes mutual authentication, establishes default EPS bearer context, and assigns an IP address to provide "always-on" IP connectivity.*

222. In 5G Standalone (SA), what is the initial procedure corresponding to the LTE Attach procedure? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) Registration Procedure (Registration Type: Initial Registration)
B) PDU Session Release
C) De-registration
D) Handover Command
**Answer: A**
*Explanation: In 5G NR Standalone (3GPP TS 23.502), the UE registers with the 5G Core using the "Initial Registration" procedure, establishing a signaling connection with the AMF, completing authentication (5G-AKA), and obtaining registration area authorization.*

223. What are the three RRC (Radio Resource Control) states defined for a UE in 5G New Radio? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) RRC_IDLE, RRC_INACTIVE, and RRC_CONNECTED
B) OFF, STANDBY, and ON
C) SLEEP, RUN, and STOP
D) LISTEN, TRANSMIT, and PAUSE
**Answer: A**
*Explanation: 5G NR defines three RRC states: 1) RRC_IDLE (low power, no RRC context, core-managed paging); 2) RRC_INACTIVE (new state: UE is idle to save battery, but RAN retains UE context and core connection, enabling sub-10 ms resumption); and 3) RRC_CONNECTED (active data transmission).*

224. What is the primary operational advantage of the 5G "RRC_INACTIVE" state over standard RRC_IDLE? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) Enables ultra-fast transition back to RRC_CONNECTED with minimal signaling overhead because the gNodeB and 5GC maintain the UE's access context and UPF connection
B) Doubles the mobile battery capacity
C) Allows the UE to transmit at 10 times higher RF power
D) Eliminates the need for antennas
**Answer: A**
*Explanation: In RRC_INACTIVE, the core network (AMF/UPF) still considers the UE connected. When data arrives, the UE resumes the RRC connection directly with the gNodeB via a 2-step handshake without repeating end-to-end NAS core signaling, reducing latency from ~50 ms down to under 10 ms.*

225. In mobile networks, what is a "Tracking Area" (TA) in 4G LTE and 5G? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) A logical cluster of neighboring cells within which an idle UE can move freely without needing to transmit a Tracking Area Update (TAU) message to the core network
B) A GPS tracking feature used by police
C) The physical surface area of the base station cabinet
D) The coverage area of an entire country
**Answer: A**
*Explanation: A Tracking Area (TA) is a group of cell sites designated by a Tracking Area Code (TAC). When an idle UE moves between cells belonging to the same assigned Tracking Area Identity (TAI), it does not transmit signaling updates, conserving UE battery and radio resources.*

226. When does an idle UE initiate a Tracking Area Update (TAU) in 4G LTE or Mobility Registration Update in 5G? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) When it reselects a cell whose TAI is not included in the UE's currently assigned Tracking Area List (TAL), or when the periodic update timer ($T_{3412}$) expires
B) Every time it moves 5 meters
C) Whenever the screen brightness changes
D) When the user sends a text message
**Answer: A**
*Explanation: The UE sends a TAU when it crosses into a cell outside its assigned Tracking Area List (TAL), or when the periodic TAU timer ($T_{3412}$, typically 54 minutes) expires to verify network reachability, or during handover.*

227. What is the "Paging" procedure in cellular networks? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) The process where the network broadcasts a notification message across all cells of the UE's registered Tracking Area to notify an idle UE of incoming downlink data or voice calls
B) Sending a pager beep to a doctor
C) Recharging the phone battery wirelessly
D) Printing a paper receipt for data usage
**Answer: A**
*Explanation: When downlink data arrives at the gateway (S-GW or UPF) for an IDLE mobile, the core network triggers a Paging Request. The MME/AMF instructs all base stations in the UE's current Tracking Area to broadcast a Paging message over the radio channel to wake the UE.*

228. In 4G LTE and 5G, what is the "Service Request" procedure? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) The signaling procedure initiated by an idle UE (or triggered by paging) to transition from ECM-IDLE to ECM-CONNECTED and re-establish radio and user-plane data bearers
B) Asking customer care for a balance refund
C) Registering a new SIM card
D) Ordering a new broadband cable connection
**Answer: A**
*Explanation: When an idle UE has uplink data to send, or receives a Paging message for incoming downlink data, it initiates a Service Request to transition to CONNECTED mode and re-establish physical radio bearers ($S_1$-U/N3).*

229. In LTE mobility management, what is an "X2-based Handover"? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) A handover between two eNodeBs executed directly over the X2 interface without involving the MME in the handover preparation or execution path
B) A handover between two different mobile operators
C) A handover between satellite and Wi-Fi
D) A handover requiring manual cable switching
**Answer: A**
*Explanation: In X2-based handover, the source and target eNodeBs negotiate the handover directly via the X2 interface. The MME is only notified after successful execution to switch the downlink user-plane path (Path Switch Request) at the S-GW, minimizing latency and signaling.*

230. When must an "S1-based Handover" be performed in LTE instead of an X2-based handover? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) When there is no direct X2 interface between source and target eNodeBs, or when the X2 link is down or blocked, routing signaling through the MME
B) When the phone battery is low
C) When the phone is traveling at speeds over 500 km/h
D) When the user is making an emergency call
**Answer: A**
*Explanation: If no direct X2 interface exists between the two eNodeBs (or if X2 handover fails), the source eNodeB initiates an S1-based handover via the MME, which prepares the target eNodeB through S1-MME signaling.*

231. In 3GPP mobility measurement reporting, what does the "Event A3" measurement report trigger? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) Neighbor cell becomes better than the serving cell by an offset margin ($M_n + O_{fn} + O_{cn} - Hys > M_s + O_{fs} + O_{cs} + Off$)
B) Serving cell becomes better than absolute threshold
C) Serving cell becomes worse than absolute threshold
D) Handset battery drops below 10%
**Answer: A**
*Explanation: Event A3 is the primary intra-frequency and inter-frequency handover trigger in LTE/5G. It fires when a neighboring cell's signal quality becomes offset-better than the current serving cell's signal, prompting the base station to initiate a handover.*

232. In LTE/5G measurement events, what does "Event A2" indicate? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) Serving cell signal quality drops below an absolute threshold (often used to trigger inter-frequency or inter-RAT search measurements)
B) Serving cell signal becomes maximum
C) Target cell signal disappears completely
D) Mobile terminal enters airplane mode
**Answer: A**
*Explanation: Event A2 triggers when the serving cell's measured signal falls below a predefined threshold. The base station typically uses Event A2 to turn on gap-assisted inter-frequency or inter-RAT (e.g., 3G/2G) measurements to find alternative coverage.*

233. In 5G New Radio, what measurement event corresponds to a neighbor cell becoming better than the serving cell (analogous to LTE A3)? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) Event A3
B) Event B1
C) Event C2
D) Event D1
**Answer: A**
*Explanation: 3GPP TS 38.331 defines Event A3 in 5G NR identically to LTE: neighbor cell becomes an offset better than the SpCell/PCell.*

234. In 5G Core, what is the role of the SMF during PDU Session Establishment? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) Allocating an IP address/prefix to the UE, selecting the UPF, configuring packet forwarding rules via PFCP over N4, and returning authorized QoS profiles to the AMF
B) Transmitting radio signals over the antenna
C) Encrypting voice packets with SIM ciphers
D) Calculating battery consumption
**Answer: A**
*Explanation: When the UE requests a PDU session, the SMF evaluates subscription data, selects an optimal UPF, allocates an IP address, programs forwarding rules and QoS enforcement rules into the UPF via N4 (PFCP), and sends session parameters back to the AMF.*

235. What is the function of the "Tunnel Endpoint Identifier" (TEID) in GTP-U packet tunneling? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) A unique 32-bit integer in the GTP-U header that identifies a specific bearer/session tunnel at the receiving tunnel endpoint
B) The password of the user's email account
C) The GPS altitude of the base station
D) The MAC address of the core router
**Answer: A**
*Explanation: The TEID (Tunnel Endpoint Identifier) is a 32-bit field in the GTP header. Each node (eNodeB/gNodeB, S-GW/UPF) assigns a local TEID when creating a tunnel endpoint. Downlink and uplink GTP packets carry this TEID to route packets to the specific UE bearer context.*

236. What is a "Path Switch Request" message in LTE and 5G mobility call flows? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) A message sent by the target base station to the core network (MME/AMF) after successful handover execution, requesting the user plane gateway to switch the downlink tunnel to the target base station
B) An instruction to change the railway track switch
C) A request to change the optical fiber cable color
D) A message requesting customer account cancellation
**Answer: A**
*Explanation: After completing an X2/Xn handover, the target base station sends a Path Switch Request to the MME/AMF. The MME/AMF instructs the S-GW/UPF (via Modify Bearer / PFCP Session Modification) to switch the downlink GTP-U tunnel path to the target base station.*

237. During an active handover in LTE or 5G, what mechanism prevents the loss of unacknowledged downlink packets currently in transit to the source base station? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) Data Forwarding (Packet Forwarding) from the source base station to the target base station over the X2/Xn interface (or S1/N2)
B) Discarding all packets and requesting re-transmission from the web server
C) Storing packets permanently on the SIM card
D) Converting packets into SMS messages
**Answer: A**
*Explanation: During handover execution, the source base station forwards undelivered downlink packets and unacknowledged uplink packets to the target base station across the X2/Xn interface (or indirect tunneling via S-GW/UPF), guaranteeing lossless handover for TCP/data streams.*

238. In 5G session management, what are the three supported PDU Session types? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) IPv4, IPv6, IPv4v6, Unstructured, and Ethernet
B) Text, Audio, and Video only
C) Copper, Fiber, and Wireless
D) Local, National, and International
**Answer: A**
*Explanation: 3GPP TS 23.501 defines five PDU Session types: 1) IPv4, 2) IPv6, 3) IPv4v6 (dual stack), 4) Unstructured (for lightweight IoT sensor data without IP overhead), and 5) Ethernet (for industrial LAN interconnections and smart factory robotics).*

239. What is "Session and Service Continuity" (SSC) Mode 1 in 5G system specifications? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) The network preserves the subscriber's IP address and UPF anchor point regardless of UE mobility across the entire network
B) The IP address changes every 3 seconds
C) The session drops whenever the mobile moves
D) All data is routed through a foreign satellite
**Answer: A**
*Explanation: 5G specifies three SSC modes: SSC Mode 1 guarantees that the network preserves the same IP address and UPF anchor regardless of the UE's movement (standard for VoIP/enterprise VPN). SSC Mode 2 uses "break-before-make", and SSC Mode 3 uses "make-before-break" IP address switching.*

240. In 5G SSC Mode 3, how is user session continuity maintained when switching to a new edge UPF? (hand-note/computer-networks.md/call-flow-session-management-mobility-paging-handover)
A) "Make-Before-Break": the network establishes a new PDU session with a new IP address via the new UPF before terminating the old PDU session and old IP address
B) Immediately releasing the connection without warning
C) Forcing the phone to reboot
D) Moving the physical SIM card to another slot
**Answer: A**
*Explanation: SSC Mode 3 provides "Make-Before-Break" session continuity. The network establishes connectivity via the new UPF and assigns a second IP address while maintaining the previous session for a grace period, allowing applications to migrate connections smoothly.*

## Topic 13: IMS Architecture for Voice and Multimedia Switching

241. What is the fundamental purpose of the IP Multimedia Subsystem (IMS) in 4G LTE and 5G networks? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) Providing an architectural framework for delivering standardized, carrier-grade, real-time multimedia services (voice over LTE/VoNR, video calling, Rich Communication Services) over an all-IP packet core
B) Converting digital bits into analog electricity for copper lines
C) Replacing the need for cell phone displays
D) Re-routing Internet traffic through satellite dishes only
**Answer: A**
*Explanation: The IP Multimedia Subsystem (IMS), standardized by 3GPP and ETSI, provides a unified, access-independent service platform for real-time conversational voice (VoLTE, VoNR), video calls, and RCS messaging over IP packet networks using SIP.*

242. In IMS architecture, what does the core acronym "CSCF" represent? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) Call Session Control Function
B) Circuit Switched Central Facility
C) Cellular Station Control Frequency
D) Common Signaling Code Format
**Answer: A**
*Explanation: CSCF stands for Call Session Control Function. CSCFs are the central SIP signaling servers (SIP proxies/registrars) responsible for call establishment, routing, and session control in the IMS network.*

243. What are the three primary types of Call Session Control Functions (CSCF) in the IMS architecture? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) Proxy-CSCF (P-CSCF), Interrogating-CSCF (I-CSCF), and Serving-CSCF (S-CSCF)
B) Primary-CSCF, Secondary-CSCF, and Tertiary-CSCF
C) Public-CSCF, Private-CSCF, and Protected-CSCF
D) Peak-CSCF, Intermediate-CSCF, and Base-CSCF
**Answer: A**
*Explanation: The IMS signaling plane consists of: 1) P-CSCF (Proxy-CSCF, the first contact point for the UE), 2) I-CSCF (Interrogating-CSCF, queries HSS for subscriber location and hides network topology), and 3) S-CSCF (Serving-CSCF, the primary session controller and SIP registrar).*

244. What is the specific role of the Proxy-CSCF (P-CSCF) in IMS? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) Serving as the first contact point between the user equipment (UE) and the IMS network, terminating IPsec security associations (Gm interface) and enforcing QoS via PCRF
B) Storing user passwords in a plain text file
C) Billing credit cards directly
D) Converting audio into Morse code
**Answer: A**
*Explanation: The P-CSCF is the first point of contact for the UE in IMS. It establishes IPsec Security Associations over the Gm interface with the UE, verifies SIP messages, forwards them to the I-CSCF/S-CSCF, and communicates with the PCRF/PCF (via Rx interface) for dynamic QoS resource allocation.*

245. Which IMS interface connects the UE to the P-CSCF for SIP signaling? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) Gm interface (SIP over IPsec ESP)
B) Cx interface
C) Mw interface
D) Sh interface
**Answer: A**
*Explanation: The Gm reference point connects the UE to the P-CSCF, utilizing SIP and SDP over IPsec Encapsulating Security Payload (ESP) in VoLTE for secure signaling transfer.*

246. What is the specific function of the Interrogating-CSCF (I-CSCF) in IMS? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) Querying the HSS/UDM over the Cx interface (Diameter) to locate which S-CSCF is assigned to a subscriber, and providing Topology Hiding Interwork Gateway (THIG) functionality
B) Directing the cell tower antenna rotation
C) Supplying DC power to the base station
D) Transcoding video streams into MP3
**Answer: A**
*Explanation: The I-CSCF sits at the edge of an operator's administrative domain. During registration or incoming call routing, it queries the HSS/UDM (Cx/Diameter) to determine the assigned S-CSCF. It can also hide internal network topology from external operators using the THIG function.*

247. What is the primary role of the Serving-CSCF (S-CSCF) in the IMS core? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) Acting as the central SIP registrar, executing session control, evaluating Initial Filter Criteria (iFC) to trigger Application Servers (AS), and routing calls
B) Repairing physical fiber cable cuts
C) Storing user multimedia video files
D) Regulating air conditioning in the exchange
**Answer: A**
*Explanation: The S-CSCF is the brain of IMS session control. It acts as the official SIP registrar, authenticates the subscriber (using IMS-AKA), manages call routing, and evaluates Initial Filter Criteria (iFC) to invoke Telephony Application Servers (TAS).*

248. Which interface connects the S-CSCF and I-CSCF to the Home Subscriber Server (HSS) in IMS? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) Cx interface (Diameter protocol)
B) Gm interface
C) S1-MME
D) Gx interface
**Answer: A**
*Explanation: The Cx interface connects the I-CSCF and S-CSCF to the HSS, running the Diameter protocol (3GPP TS 29.228/229) to download authentication vectors (UAR/SAR) and user service profiles.*

249. In IMS, what are "Initial Filter Criteria" (iFC)? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) A set of conditional logic rules stored in the subscriber's IMS profile at the HSS and downloaded by the S-CSCF to determine which Application Servers (AS) should be invoked for a call
B) Filters that clean dust from optical lenses
C) Audio equalization parameters for bass and treble
D) Spam filters for email inboxes
**Answer: A**
*Explanation: Initial Filter Criteria (iFC) are XML-based logic rules evaluated by the S-CSCF for each incoming SIP request (INVITE, REGISTER, etc.). If trigger points match (e.g., dialed number, method, header), the S-CSCF routes the SIP request to designated Application Servers (e.g., Telephony Application Server - TAS).*

250. What is the role of the Telephony Application Server (TAS) in a VoLTE/IMS deployment? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) Providing supplementary telecom telephony services such as Call Forwarding, Call Waiting, Call Hold, Conference Calling, and Caller ID presentation (MMTel)
B) Storing smartphone wallpaper images
C) Routing IP packets across core routers
D) Providing GPS navigation maps
**Answer: A**
*Explanation: The TAS (Telephony Application Server) hosts Multimedia Telephony (MMTel, 3GPP TS 24.173) service logic, delivering traditional and advanced telephony supplementary features (call hold, call forwarding, multi-party conference, call barring, caller ID) to VoLTE and VoNR subscribers.*

251. What interface connects the S-CSCF to Application Servers (such as TAS) in IMS? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) ISC interface (IMS Service Control, running SIP)
B) Gm interface
C) Mw interface
D) Cx interface
**Answer: A**
*Explanation: The ISC (IMS Service Control) reference point operates between the S-CSCF and Application Servers, running pure SIP to pass call signaling through requested service applications.*

252. Which IMS node is responsible for interworking IMS SIP signaling with legacy PSTN/ISUP signaling when a VoLTE subscriber calls a traditional landline? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) Media Gateway Control Function (MGCF)
B) Serving-CSCF
C) Proxy-CSCF
D) HSS
**Answer: A**
*Explanation: The MGCF (Media Gateway Control Function) converts between IMS SIP signaling and legacy PSTN SS7 ISUP / BICC signaling, while controlling an IMS Media Gateway (IMS-MGW) via the Mn (H.248) interface to transcode media.*

253. Which IMS node performs physical user-plane media conversion between IP RTP voice streams and PSTN TDM 64 kbps (E1/DS0) circuits? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) IMS Media Gateway (IMS-MGW)
B) Breakout Gateway Control Function (BGCF)
C) P-CSCF
D) HSS
**Answer: A**
*Explanation: The IMS-MGW terminates bearer channels from a switched circuit PSTN network and media streams from an IP network (RTP), performing media conversion and payload transcoding under the control of the MGCF.*

254. What is the function of the Breakout Gateway Control Function (BGCF) in IMS? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) Selecting the appropriate network domain or specific MGCF in which breakout to the legacy circuit-switched PSTN should occur based on dialed telephone digits
B) Breaking down concrete cell tower foundations
C) Decrypting SIM card ciphers
D) Disconnecting delinquent customer lines
**Answer: A**
*Explanation: When a call terminates on the circuit-switched PSTN, the BGCF determines whether the breakout should occur in the local network or a foreign network, selecting the optimal MGCF or forwarding the signaling to another network's BGCF.*

255. What mechanism enables an ongoing VoLTE voice call to seamlessly transfer to a 2G/3G circuit-switched call when the UE moves out of 4G LTE coverage? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) Single Radio Voice Call Continuity (SRVCC - 3GPP TS 23.216)
B) Roaming Data Handover
C) Fast Reboot
D) Wi-Fi Auto-connect
**Answer: A**
*Explanation: SRVCC (Single Radio Voice Call Continuity) is a 3GPP standard that allows a single-radio LTE handset engaged in an active VoLTE call to hand over seamlessly to a legacy 2G GSM or 3G UMTS circuit-switched voice channel without call dropping when LTE coverage degrades.*

256. Which node coordinates the SRVCC handover between the 4G MME and the legacy 2G/3G MSC Server? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) SRVCC-enabled MSC Server via the Sv interface (GTPv2)
B) Internet Service Provider
C) DNS Root Server
D) DHCP Server
**Answer: A**
*Explanation: During SRVCC, the MME detects LTE degradation and initiates handover to an SRVCC-enhanced MSC Server over the Sv interface using GTPv2. The MSC prepares CS radio resources in 2G/3G and coordinates with the IMS Service Centralization and Continuity Application Server (SCC AS).*

257. Which voice codec is mandatory for high-definition voice (HD Voice) in VoLTE deployments according to 3GPP standards? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) AMR-WB (Adaptive Multi-Rate Wideband, G.722.2)
B) MP3
C) G.711 A-law only
D) FLAC
**Answer: A**
*Explanation: 3GPP mandates Adaptive Multi-Rate Wideband (AMR-WB / ITU-T G.722.2) with a 12.65 kbps mandatory configuration for HD Voice in VoLTE. It samples speech at 16 kHz (50 Hz - 7 kHz audio bandwidth), delivering superior clarity over legacy 3.4 kHz PSTN speech.*

258. What is the latest advanced audio codec standardized for 5G voice (VoNR) and immersive telephony? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) EVS (Enhanced Voice Services)
B) AAC-LC
C) Vorbis
D) MIDI
**Answer: A**
*Explanation: EVS (Enhanced Voice Services, 3GPP TS 26.441) is the standard audio codec for 5G VoNR and advanced VoLTE, supporting full-band (up to 20 kHz) and super-wideband audio, high error resilience against packet loss, and enhanced music compression.*

259. What is the role of the Media Resource Function Processor (MRFP) and Controller (MRFC) in IMS? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) Providing media plane processing such as playing recorded announcements, tone generation (ringback), and multi-party conference call mixing
B) Storing subscriber monthly invoices
C) Managing power cables in data centers
D) Setting up radio frequency channels on towers
**Answer: A**
*Explanation: The MRF is split into MRFC (signaling controller) and MRFP (media processor). It handles conference call media mixing, DTMF tone detection and generation, interactive voice response (IVR) announcements, and transcoding.*

260. What is "VoNR" (Voice over New Radio) in 5G Standalone networks? (hand-note/computer-networks.md/ims-architecture-pcscf-scscf-icscf-volte-sip)
A) Real-time voice calls carried natively as IP packets over the 5G NR radio and 5G Core, anchored by the IMS core
B) Voice sent over AM radio frequencies
C) Voice converted to text messages
D) Circuit-switched voice on 5G
**Answer: A**
*Explanation: Voice over New Radio (VoNR) provides native, carrier-grade voice service over 5G Standalone (SA) radio and 5GC using an IMS core, delivering sub-second call setup times, ultra-low latency, and superior high-definition audio quality via the EVS codec without EPS fallback.*


## Topic 14: Mobile User Data Management & Authentication

261. What does the acronym IMSI stand for in cellular telecommunications? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) International Mobile Subscriber Identity
B) Internal Mobile System Interface
C) Integrated Microwave Station Identifier
D) Internet Mobile Server Index
**Answer: A**
*Explanation: IMSI stands for International Mobile Subscriber Identity. It is a globally unique identifier (maximum 15 digits) assigned to every cellular subscriber, stored securely within the SIM/USIM card.*

262. What are the three standardized components that make up an IMSI number? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) Mobile Country Code (MCC), Mobile Network Code (MNC), and Mobile Station Identification Number (MSIN)
B) Area Code, Exchange Code, and Line Code
C) IP Address, Port Number, and MAC Address
D) IMEI, TAC, and Serial Number
**Answer: A**
*Explanation: An IMSI consists of: 1) MCC (Mobile Country Code, 3 digits, e.g., 470 for Bangladesh); 2) MNC (Mobile Network Code, 2 or 3 digits, e.g., 01 for Grameenphone, 04 for Teletalk); and 3) MSIN (Mobile Station Identification Number, up to 10 digits).*

263. What is the ITU-T standardized structure of a public mobile telephone number known as MSISDN (E.164)? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) Country Code (CC), National Destination Code (NDC), and Subscriber Number (SN)
B) IP Address and Subnet Mask
C) Domain Name and Top-Level Domain
D) MAC address and VLAN ID
**Answer: A**
*Explanation: An MSISDN (Mobile Station International Subscriber Directory Number) conforms to ITU-T E.164 format and consists of: Country Code (CC, e.g., 880 for Bangladesh), National Destination Code (NDC, e.g., 17 for GP, 15 for Teletalk), and Subscriber Number (SN).*

264. What is the fundamental difference between IMSI and MSISDN? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) IMSI is the internal subscriber identifier used by network elements and stored on the SIM; MSISDN is the public dialable phone number dialed by people to reach the subscriber
B) IMSI is for iPhones; MSISDN is for Android phones
C) IMSI changes with every phone call; MSISDN never changes
D) MSISDN is an IP address; IMSI is a MAC address
**Answer: A**
*Explanation: The IMSI is an internal, non-dialable identifier used exclusively within the cellular signaling network for authentication and routing. The MSISDN is the external, dialable E.164 directory telephone number assigned to that subscription in the HLR/HSS database.*

265. What does the acronym IMEI stand for, and what does it uniquely identify? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) International Mobile Equipment Identity; it uniquely identifies the physical mobile device/handset hardware
B) International Mobile Email Identifier; it identifies email accounts
C) Integrated Media Encryption Index; it identifies SIM encryption keys
D) Internet Modem Ethernet Interface; it identifies Wi-Fi routers
**Answer: A**
*Explanation: The IMEI (International Mobile Equipment Identity) is a unique 15-digit code identifying the physical terminal device (handset/modem). It consists of the Type Allocation Code (TAC, 8 digits), Serial Number (SNR, 6 digits), and a Luhn checksum digit (CD).*

266. What is the purpose of the Temporary Mobile Subscriber Identity (TMSI in 2G/3G) and Globally Unique Temporary Identifier (GUTI in 4G LTE)? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) To protect subscriber privacy by avoiding transmitting the permanent cleartext IMSI over the vulnerable radio interface after initial attach
B) To provide free mobile data to prepaid users
C) To limit the speed of vehicle drivers
D) To prevent battery overheating
**Answer: A**
*Explanation: Transmitting the permanent IMSI over the air allows eavesdroppers to track a subscriber's location. The core network assigns a temporary identifier (TMSI in 2G/3G, GUTI in LTE, 5G-GUTI in 5G) that is renewed periodically for all subsequent radio signaling.*

267. What secret cryptographic master key is permanently provisioned into both the physical USIM card and the operator's Authentication Center (AuC) / UDM? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) Master Key $K$ (128-bit or 256-bit symmetric key)
B) Public RSA Key of Google
C) Wi-Fi WPA2 Pre-Shared Key
D) Windows Admin Password
**Answer: A**
*Explanation: The master shared secret key $K$ (128-bit in 2G/3G/4G, up to 256-bit in 5G) is burned securely inside the USIM's tamper-resistant cryptographic chip and stored in the operator's AuC/UDM/ARPF. It is never exposed outside the secure chip.*

268. What was the major security vulnerability in legacy 2G GSM authentication that was exploited by fake base stations (IMSI-Catchers)? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) One-way (unilateral) authentication: the network authenticated the mobile, but the mobile had no cryptographic mechanism to authenticate the network
B) Lack of copper wiring
C) Use of 64-bit IP addresses
D) Slow microprocessor speeds
**Answer: A**
*Explanation: 2G GSM authentication was strictly unilateral: the network authenticated the subscriber using a challenge-response (RAND/SRES), but the handset had no way to verify whether the cell tower was legitimate, allowing rogue base stations (IMSI-catchers) to spoof legitimate towers.*

269. How did 3G UMTS and 4G LTE solve the unilateral authentication vulnerability of 2G? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) By introducing the Authentication and Key Agreement (AKA) protocol with mutual authentication using an Authentication Token (AUTN)
B) By requiring users to enter passwords on every phone call
C) By disabling encryption entirely
D) By banning foreign SIM cards
**Answer: A**
*Explanation: EPS-AKA (TS 33.401) introduces mutual authentication: the network sends a challenge consisting of a random number (RAND) and an Authentication Token (AUTN). The USIM verifies the AUTN (using its secret key $K$ and Sequence Number SQN) to authenticate the network before returning its response (RES).*

270. In the 4G LTE EPS-AKA authentication mechanism, what are the components of an Authentication Vector generated by the HSS? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) RAND, AUTN, XRES, and $K_{ASME}$
B) IP Address, MAC Address, Port Number, and Subnet Mask
C) PIN1, PIN2, PUK1, and PUK2
D) IMEI, IMSI, MSISDN, and CID
**Answer: A**
*Explanation: In LTE, the HSS generates a 4-tuple EPS Authentication Vector: 1) RAND (Random Challenge), 2) AUTN (Authentication Token), 3) XRES (Expected Response), and 4) $K_{ASME}$ (Key Access Security Management Entity, base key for NAS and AS encryption).*

271. In 4G LTE security architecture, which key is derived from $K_{ASME}$ to protect NAS signaling between the UE and the MME? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) $K_{NASenc}$ (for NAS ciphering) and $K_{NASint}$ (for NAS integrity protection)
B) WEP 64-bit key
C) SSL Certificate
D) DES key
**Answer: A**
*Explanation: From $K_{ASME}$, the UE and MME derive $K_{NASenc}$ (for ciphering NAS messages) and $K_{NASint}$ (for integrity protection of NAS messages). They also derive $K_{eNB}$, from which radio interface keys ($K_{RRCenc}, K_{RRCint}, K_{UPenc}$) are derived.*

272. What are the two standardized authentication protocols supported in 5G Standalone networks by the AUSF? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) 5G-AKA and EAP-AKA' (3GPP TS 33.501)
B) PAP and CHAP
C) Kerberos and NTLM
D) WPA-Personal and WEP
**Answer: A**
*Explanation: 3GPP TS 33.501 defines two mandatory authentication frameworks in 5G: 5G-AKA (5G Authentication and Key Agreement) and EAP-AKA' (Extensible Authentication Protocol method for AKA'), both supporting 256-bit keys and anti-bidding-down.*

273. What is the role of the Authentication Server Function (AUSF) in the 5G Core? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) Terminating authentication requests from the AMF, fetching authentication vectors from the UDM, and verifying the UE's authentication response
B) Assigning IP addresses to user equipment
C) Providing streaming video movies
D) Generating telephone ringing sounds
**Answer: A**
*Explanation: The AUSF resides between the serving AMF and the home UDM. It verifies that the serving network is authorized to authenticate the UE, initiates 5G-AKA or EAP-AKA', validates the UE's response, and derives intermediate anchor keys ($K_{SEAF}$).*

274. In 5G security, what is the role of the $K_{SEAF}$ key? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) Security Anchor Function key derived by the AUSF and provided to the serving AMF to anchor security in the visited network
B) A master password for database administrators
C) A public key on a website
D) An encryption key for fiber cables
**Answer: A**
*Explanation: In 5G, $K_{SEAF}$ (Security Anchor Function key) is derived by the AUSF from $K_{AUSF}$. It is provided to the serving AMF/SEAF, from which the AMF key ($K_{AMF}$) is derived, ensuring serving network isolation.*

275. What mathematical encryption scheme is used by a 5G USIM to generate the Subscription Concealed Identifier (SUCI) from the SUPI? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) ECIES (Elliptic Curve Integrated Encryption Scheme) using the home operator's public key
B) ROT13 cipher
C) MD5 hashing
D) Plaintext XOR with zero
**Answer: A**
*Explanation: 3GPP TS 33.501 mandates ECIES (Elliptic Curve Integrated Encryption Scheme), an asymmetric cryptographic algorithm using elliptic curve cryptography (Curve25519 or secp256r1) with the home network's public key to conceal the SUPI into a SUCI.*

276. What does "SIM Over-The-Air" (OTA) technology allow a mobile operator to perform? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) Remotely update, configure, and manage SIM card data, applets, and PLMN steering lists securely over SMS or HTTPS without swapping the card
B) Charge the smartphone battery through radio waves
C) Clean the phone's touch screen glass
D) Track the user's heartbeat
**Answer: A**
*Explanation: SIM OTA (Over-The-Air) technology uses encrypted SMS (SMPP) or HTTP over TLS to communicate with the SIM's Card Application Toolkit (CAT/USAT), enabling operators to remotely push roaming profiles, preferred PLMN lists, and applet updates.*

277. What is an eSIM (embedded SIM / eUICC)? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) A physical tamper-resistant chip soldered directly into the mobile device motherboard supporting Remote SIM Provisioning (RSP) of operator profiles
B) An electronic software file stored on a USB flash drive
C) A virtual credit card for buying games
D) A standard plastic SIM card cut with scissors
**Answer: A**
*Explanation: An eSIM (eUICC) is a hardware chip soldered into the device compliant with GSMA Remote SIM Provisioning (RSP) specifications. It allows users to download and switch operator subscription profiles over the air without changing physical plastic SIMs.*

278. In SIM card security, what is the function of the PUK (PIN Unblocking Key)? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) An 8-digit operator code required to unblock a SIM card whose PIN has been entered incorrectly 3 consecutive times
B) A code to reboot the cell tower
C) A password for free international calls
D) A license key for Windows
**Answer: A**
*Explanation: If a user enters an incorrect SIM PIN 3 consecutive times, the SIM locks for security. The PUK (PIN Unblocking Key), stored in the operator's database, is required to unlock it. Entering the PUK incorrectly 10 times permanently disables the SIM.*

279. What is User Plane Integrity Protection in 5G New Radio? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) Cryptographically signing user data packets over the air to detect and prevent packet tampering, spoofing, and manipulation attacks
B) Preventing phone cases from breaking
C) Limiting the maximum volume of phone speakers
D) Checking user fingerprints before unlocking the phone
**Answer: A**
*Explanation: Unlike LTE, which only supported integrity protection for control plane signaling, 5G NR introduced full User Plane Integrity Protection (up to full 5G data rates), preventing adversaries from altering user packet contents or injecting malicious packets over the radio.*

280. What algorithm suite is standardized for 5G encryption and integrity algorithms (NEA / NIA)? (hand-note/computer-network-security.md/mobile-authentication-aka-udm-ausf-sim-keys)
A) 128-bit and 256-bit SNOW 3G, AES (CTR/GCM), and ZUC stream ciphers
B) DES and 3DES
C) RC4 cipher
D) Base64 encoding
**Answer: A**
*Explanation: 3GPP specifies three standardized cryptographic suites for 5G encryption (NEA1, NEA2, NEA3) and integrity (NIA1, NIA2, NIA3): 128-bit and 256-bit versions of SNOW 3G, AES (Advanced Encryption Standard), and ZUC stream ciphers.*


## Topic 15: HLR, HSS, and Registry Systems for Mobile Communication

281. In 2G GSM and 3G UMTS networks, what is the primary role of the Home Location Register (HLR)? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) The central master database that permanently stores subscriber profiles, authorized telecom services, and the current location (VLR address) of all mobile subscribers
B) A temporary cache on the cell tower
C) A billing kiosk at customer service centers
D) An antenna switchboard
**Answer: A**
*Explanation: The HLR is the authoritative database in 2G/3G networks storing permanent subscriber records (IMSI, MSISDN, subscribed services, call forwarding settings) along with dynamic location info (the address of the current Visitor Location Register - VLR).*

282. What is the Visitor Location Register (VLR) in 2G/3G mobile networks? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) A temporary database integrated with an MSC that caches subscriber profiles and location areas for subscribers currently roaming within its geographic service area
B) The registry of foreign tourists visiting a country
C) A guest book at a telecom office
D) A list of unauthorized phone numbers
**Answer: A**
*Explanation: The VLR is a dynamic database collocated with an MSC. When a subscriber roams into an MSC's service area, the VLR downloads the subscriber's profile from their HLR, eliminating repeated remote database queries for local call handling.*

283. Which SS7 protocol application layer is used to execute queries and update subscriber location between MSC/VLR and HLR? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) Mobile Application Part (MAP)
B) ISDN User Part (ISUP)
C) File Transfer Protocol (FTP)
D) Simple Network Management Protocol (SNMP)
**Answer: A**
*Explanation: The SS7 Mobile Application Part (MAP, 3GPP TS 29.002) is the signaling protocol layer used for location updates, roaming profile downloads, SMS routing, and subscriber authentication queries between MSC/VLR, SGSN, and HLR.*

284. In 4G LTE networks, what subscriber database entity evolved from and subsumed the functions of the legacy 2G/3G HLR and AuC? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) Home Subscriber Server (HSS)
B) Mobility Management Entity (MME)
C) Serving Gateway (S-GW)
D) Packet Data Gateway (P-GW)
**Answer: A**
*Explanation: The Home Subscriber Server (HSS) is the central subscriber database in 4G LTE EPC and IMS. It combines the functions of the legacy HLR and Authentication Center (AuC), utilizing the Diameter protocol instead of SS7 MAP.*

285. Which Diameter-based interface connects the 4G MME to the HSS for subscriber authentication, location update, and profile download? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) S6a interface
B) S1-MME
C) S11
D) Gx
**Answer: A**
*Explanation: The S6a interface connects the MME to the HSS. It runs Diameter over SCTP/IP to perform Authentication Information Requests (AIR), Update Location Requests (ULR), and Cancel Location Requests.*

286. What is the Equipment Identity Register (EIR) in cellular networks? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) A database that tracks the validity and status of physical mobile equipment handsets based on their IMEI numbers
B) An inventory catalog of office furniture
C) A register of electrical transformers
D) A list of cell tower mast heights
**Answer: A**
*Explanation: The EIR (Equipment Identity Register) is a network registry that tracks IMEI numbers to prevent stolen, cloned, or non-type-approved devices from accessing the cellular network.*

287. In the Equipment Identity Register (EIR), what are the three standardized device lists? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) White List, Grey List, and Black List
B) Red List, Blue List, and Green List
C) Gold List, Silver List, and Bronze List
D) Master List, Slave List, and Guest List
**Answer: A**
*Explanation: 3GPP TS 22.016 defines three lists: 1) White List: valid, approved equipment permitted to operate normally; 2) Grey List: devices under observation for suspected cloning or faults; 3) Black List: stolen, illegal, or barred devices denied all network access.*

288. In 5G Core (5GC), which two decoupled network functions evolve from and replace the 4G HSS? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) Unified Data Management (UDM) and Unified Data Repository (UDR)
B) AMF and SMF
C) UPF and PCF
D) NRF and NEF
**Answer: A**
*Explanation: In 5GC, the HSS is decomposed into: 1) Unified Data Management (UDM - stateless business application logic for authentication, credentials, and access authorization) and 2) Unified Data Repository (UDR - stateful database storing subscription, policy, and structured data).*

289. Which 3GPP service-based interface connects the UDM to the UDR in 5G Core? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) Nudr interface
B) Nudm interface
C) Nnrf interface
D) N4 interface
**Answer: A**
*Explanation: The UDM queries and updates user data stored in the UDR via the standardized service-based Nudr interface (using HTTP/2 REST APIs).*

290. What is Mobile Number Portability (MNP)? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) A telecom service enabling mobile subscribers to switch from one mobile network operator to another while retaining their original mobile telephone number
B) Moving a cell tower from one city to another
C) Carrying a mobile phone across international borders
D) Transferring data between two phones via Bluetooth
**Answer: A**
*Explanation: Mobile Number Portability (MNP) empowers mobile telephone users to retain their existing phone numbers (including MSISDN prefix) when transitioning between service providers, promoting operator competition.*

291. In MNP implementations, what centralized registry database stores the current operator routing information for all ported numbers? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) Number Portability Database (NPDB / CRDB - Central Reference Database)
B) Google Search Index
C) Wikipedia
D) DNS Root Zone
**Answer: A**
*Explanation: The Number Portability Database (NPDB), often maintained by a central clearinghouse (Central Reference Database - CRDB), stores the authoritative mapping between ported MSISDNs and their current recipient network Routing Numbers (RN).*

292. In MNP call routing, what is the "All Call Query" (ACQ) method? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) The originating switch queries the Number Portability Database (NPDB) for every outgoing call attempt to retrieve the accurate routing prefix before routing the call
B) The switch calls all numbers in the phone book simultaneously
C) The caller announces their name to an operator
D) The network broadcasts an alert to every cell site
**Answer: A**
*Explanation: In All Call Query (ACQ), the originating network queries the NPDB for every call attempt regardless of the dialed prefix to verify if the number is ported, ensuring direct and efficient call routing to the terminating operator.*

293. What is the Authentication Center (AuC) in 2G/3G mobile networks? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) A highly secure protected vault/database associated with the HLR that stores secret master keys ($K$) and generates authentication triplets/quintuplets
B) A customer service repair shop
C) A physical security checkpoint at an office entrance
D) A police station verification desk
**Answer: A**
*Explanation: The AuC is a secure repository integrated with the HLR that stores subscriber root secret keys ($K$). It computes authentication vectors (triplets in 2G: RAND, SRES, $K_c$; quintuplets in 3G: RAND, AUTN, XRES, CK, IK) without ever exposing the master key $K$.*

294. In 2G GSM authentication, what are the three parameters comprising an Authentication Triplet? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) RAND (Random Challenge), SRES (Signed Response), and $K_c$ (Ciphering Key)
B) IMSI, IMEI, and MSISDN
C) PIN, PUK, and Password
D) MCC, MNC, and LAC
**Answer: A**
*Explanation: 2G GSM authentication uses triplets: 1) RAND (128-bit random challenge), 2) SRES (32-bit response generated by algorithm A3), and 3) $K_c$ (64-bit encryption key generated by algorithm A8).*

295. In 3G UMTS authentication, what are the five parameters comprising an Authentication Quintuplet? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) RAND, AUTN, XRES, CK (Cipher Key), and IK (Integrity Key)
B) IMSI, IMEI, TMSI, MSISDN, and APN
C) User ID, Password, Token, Certificate, and Cookie
D) IP, Subnet, Gateway, DNS1, and DNS2
**Answer: A**
*Explanation: 3G UMTS uses quintuplets: 1) RAND, 2) AUTN (Authentication Token), 3) XRES (Expected Response), 4) CK (128-bit Cipher Key), and 5) IK (128-bit Integrity Key).*

296. In 4G LTE, what is the "Cancel Location" message sent by the HSS to an MME? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) A Diameter S6a message instructing an old MME to purge a subscriber's session context because the subscriber has roamed to and registered with a new MME
B) A message canceling a phone's GPS feature
C) A command that turns off cell tower radios
D) A request to refund money to a customer
**Answer: A**
*Explanation: When a mobile attaches to a new MME, the HSS receives an Update Location Request. The HSS sends a Cancel Location Request (CLR) to the previous MME, instructing it to release and delete the subscriber's local mobility context.*

297. In mobile database architecture, what is a "Standalone HLR / HSS (SDM - Shared Data Manager)"? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) A unified subscriber data management platform that consolidates 2G/3G HLR, 4G HSS, and 5G UDM profiles into a single centralized database schema
B) A laptop running on batteries
C) A backup hard drive kept in a safe
D) An offline spreadsheet file
**Answer: A**
*Explanation: Modern telecom operators deploy converged Subscriber Data Management (SDM) systems that unify 2G/3G HLR, 4G HSS, 5G UDM, and EIR subscriber profiles in a multi-RAT distributed database, ensuring seamless inter-generation mobility and unified profile provisioning.*

298. Which protocol is utilized in 5G Core to query and manage the 5G Equipment Identity Register (5G-EIR)? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) N5g-eir (HTTP/2 RESTful API)
B) SS7 MAP
C) Diameter S13
D) TFTP
**Answer: A**
*Explanation: In 5G Core, the 5G-EIR exposes the `N5g-eir_EquipmentIdentityCheck` service over HTTP/2 REST APIs to the AMF to verify the PEI (IMEI/IMEISV) against the Black/Grey/White lists.*

299. What is a "Roaming Steering" (Steering of Roaming - SoR) system in mobile user data registries? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) A system deployed at the home operator's HLR/UDM that dynamically steers roaming subscribers onto preferred partner networks abroad to minimize roaming interconnect costs
B) A mechanical steering wheel for cell tower maintenance vans
C) A GPS autopilot navigation system
D) A tool for managing antenna azimuth
**Answer: A**
*Explanation: Steering of Roaming (SoR) allows a home operator to dynamically direct its outbound roaming subscribers to partner networks in foreign countries with whom the operator has negotiated favorable wholesale discount agreements, using MAP/Diameter signaling or 3GPP Rel-16 SoR over NAS.*

300. In subscriber databases, what is the difference between provisioning and activation? (hand-note/database.md/hlr-hss-eir-auc-udr-subscriber-registries)
A) Provisioning creates and configures the subscriber's account and profile parameters in the HLR/HSS/BSS; activation enables network service access and authorizes network usage
B) Provisioning is done by hardware; activation is done by software
C) Provisioning only applies to postpaid accounts; activation is for prepaid
D) They are completely synonymous terms
**Answer: A**
*Explanation: Provisioning involves writing and configuring subscriber records, IMSI, MSISDN, QoS profiles, and service entitlements into core registries (HLR/HSS/UDM/PCRF). Activation is the subsequent operational step that enables the line on the network, validating credentials for live traffic.*


## Topic 16: Power System for Telecom

301. What is the standard nominal direct current (DC) operating voltage utilized in telecommunication central offices and cellular base station sites worldwide? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) +12V DC
B) -48V DC
C) +110V DC
D) -220V DC
**Answer: B**
*Explanation: Telecommunication infrastructure operates universally on nominal -48V DC (positive grounded). This standard originated in early telephone networks and remains the universal power backbone for telecom exchanges and base stations.*

302. Why is a standard telecom DC power plant configured with a negative voltage (-48V DC) with the positive terminal connected to earth ground? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) To mitigate and prevent destructive electrochemical galvanic corrosion of underground copper cables and metallic conduits
B) Because negative electricity travels faster than positive electricity
C) To prevent lightning strikes from entering the building
D) To make the equipment smaller in physical size
**Answer: A**
*Explanation: When moisture permeates underground cables and connections, DC current leakage occurs. If the system were positive, positive copper ions would migrate away from the conductors, rapidly corroding and dissolving copper cables. In a negative-potential system (-48V with positive grounded), the metal structure acts as a cathode, preventing galvanic corrosion.*

303. In a nominal -48V telecom power plant, what is the typical continuous operating Float Voltage maintained across a 24-cell lead-acid battery bank? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) Exactly -40.0V DC
B) Between -53.5V DC and -54.5V DC (~2.25V per cell)
C) Exactly -48.0V DC
D) Between -60.0V DC and -70.0V DC
**Answer: B**
*Explanation: While nominally called "-48V", lead-acid battery strings consist of 24 cells in series (each nominal 2.0V). To keep cells fully charged and offset self-discharge, the rectifiers maintain a float voltage of ~2.23V to 2.27V per cell, resulting in an active bus voltage of -53.5V to -54.5V DC.*

304. What is the primary operational function of a Switched-Mode Power Supply (SMPS) rectifier module in a telecom power plant? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) Converting incoming commercial utility AC power (single-phase 230V or three-phase 400V) into regulated -48V DC power while simultaneously float-charging backup battery banks
B) Converting DC power to AC for office lighting
C) Storing diesel fuel for backup generators
D) Measuring radio wave power from antennas
**Answer: A**
*Explanation: A telecom SMPS rectifier converts utility AC grid power into tightly regulated -48V DC power to power the active telecom load (baseband units, routers, switches) while simultaneously supplying charging current to maintain the backup battery bank.*

305. Why do SMPS rectifiers utilize high-frequency switching (typically 50 kHz to several hundred kHz) rather than traditional 50 Hz linear power supplies? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) Higher switching frequencies dramatically reduce the physical size and weight of internal transformers and filtering inductors while achieving efficiencies over 95%
B) Higher frequencies prevent radio interference on cell towers
C) Higher frequencies eliminate the need for electrical grounds
D) High frequencies generate audio alarms during power failure
**Answer: A**
*Explanation: The size and weight of transformer cores are inversely proportional to operating frequency. By switching at 50-200 kHz instead of 50/60 Hz mains frequency, SMPS transformers and chokes are orders of magnitude smaller, lighter, and more energy-efficient ($>96\%$ efficiency).*

306. What does "$N+1$ Redundancy" mean when configuring SMPS rectifier modules in a telecom power cabinet? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) Installing one additional rectifier module beyond the minimum number $N$ required to support the maximum site load and battery charging, ensuring uninterrupted operation if one module fails
B) Doubling the number of batteries every month
C) Running one generator per tower
D) Installing two separate power cords on every server
**Answer: A**
*Explanation: $N+1$ redundancy ensures that if $N$ rectifier modules are needed to carry the total site load and battery recharge requirements, at least $N+1$ modules are installed. If any single module fails, the remaining $N$ modules carry 100% of the load without site degradation.*

307. How does a telecom DC power plant ensure zero transfer time (uninterrupted power) when utility commercial AC mains fails? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) The battery bank is permanently connected in parallel across the DC bus; when AC fails, batteries instantly take over supplying DC current with zero switching interruption
B) A mechanical relay switches the power in 5 seconds
C) The diesel generator starts in 1 microsecond
D) A technician manually plugs in a backup cable
**Answer: A**
*Explanation: Telecom power plants use a parallel "float" architecture. The battery bank sits permanently across the -48V DC bus in parallel with the rectifiers. If AC mains drops, current seamlessly flows from the batteries without a single microsecond of interruption (zero transfer time).*

308. What is a "Low Voltage Disconnect" (LVD) or "Battery Low Cut-Off" (BLCO) contactor in a telecom DC power system? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) An electromechanical disconnect switch that automatically disconnects non-essential or all DC loads when battery voltage drops below a critical threshold (e.g., ~42V–43.2V) during prolonged outages
B) A circuit that turns off site lights at night
C) A switch that lowers the air conditioner fan speed
D) A device that reduces the subscriber's bill during outages
**Answer: A**
*Explanation: Allowing lead-acid or lithium batteries to discharge below their safe cutoff voltage (~1.75V to 1.80V/cell, or ~42V–43.2V for a 24-cell string) causes irreversible chemical damage, sulfation, or cell inversion. The LVD contactor automatically disconnects loads to safeguard battery longevity.*

309. What is the operational purpose of Temperature Compensation in telecom battery chargers? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) Automatically adjusting float charge voltage inversely with battery ambient temperature (lowering voltage in hot environments and raising voltage in cold environments) to prevent thermal runaway or undercharging
B) Turning on building heaters in summer
C) Measuring the temperature of fiber optic cables
D) Regulating the smartphone display brightness
**Answer: A**
*Explanation: Lead-acid battery chemical reaction rates increase at higher temperatures. If charging voltage remains fixed in hot weather, excessive current causes electrolyte dry-out and destructive thermal runaway. Rectifiers use temperature compensation (typically $-3\ \text{mV}/^\circ\text{C}/\text{cell}$) to adjust float voltage dynamically.*

310. What does the acronym VRLA stand for in telecommunication battery technology? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) Valve-Regulated Lead-Acid
B) Voltage-Regulated Linear Alternator
C) Variable-Resistance Lithium Array
D) Vacuum-Resistant Lead Alloy
**Answer: A**
*Explanation: VRLA stands for Valve-Regulated Lead-Acid battery. VRLA batteries are sealed, maintenance-free batteries equipped with one-way pressure-relief valves, recombining oxygen internally without requiring distilled water replenishment (available as AGM or Gel types).*

311. What are the two primary types of VRLA battery construction widely deployed in telecom backup systems? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) Absorbed Glass Mat (AGM) and Gel (Gelled Electrolyte)
B) Alkaline and Carbon-Zinc
C) Nickel-Cadmium and Mercury
D) Dry Cell and Wet Flashlight
**Answer: A**
*Explanation: VRLA batteries are built as either: 1) Absorbed Glass Mat (AGM), where electrolyte is held in porous fiberglass separators (high discharge rates, cost-effective); or 2) Gel, where silica dust turns electrolyte into an immobilized gel (superior high-temperature tolerance and deep-cycle life).*

312. What primary advantages make Lithium Iron Phosphate ($LiFePO_4$) batteries increasingly popular as replacements for lead-acid VRLA in cellular base stations? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) Much higher cycle life (3,000–5,000+ cycles), significantly lighter weight, higher operating temperature tolerance without degradation, and faster recharge capability
B) They are made from natural wood
C) They require zero electrical wiring
D) They operate without chemical reactions
**Answer: A**
*Explanation: $LiFePO_4$ (LFP) lithium chemistry offers significant telecom benefits: 4-5 times the cycle life of VRLA (3000+ cycles at 80% DoD vs 500-800 for VRLA), 70% reduction in weight, high thermal stability (operating reliably up to 55°C without AC), and rapid 1-2 hour fast-charging.*

313. What is the fundamental role of the Battery Management System (BMS) in a telecom lithium-ion ($LiFePO_4$) battery module? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) Monitoring cell voltages, temperatures, and state-of-charge (SoC), while enforcing cell balancing and over-voltage, under-voltage, over-current, and short-circuit protection
B) Invoicing customers for electricity
C) Connecting the battery directly to the Internet
D) Regulating the diesel engine fuel pump
**Answer: A**
*Explanation: A BMS is an electronic supervisory system integrated into lithium battery packs. It monitors individual cell voltages and temperatures, executes active or passive cell balancing, calculates State of Charge (SoC) / State of Health (SoH), and disconnects cells if safety limits are breached.*

314. What does the "C-rating" (e.g., 0.1C, 0.2C, 1C) of a battery denote? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) The charge or discharge current normalized relative to the battery's total rated Ampere-hour (Ah) capacity
B) The Celsius temperature of the terminal lugs
C) The cost of the battery in dollars
D) The copper thickness of the plates
**Answer: A**
*Explanation: C-rate measures the rate at which a battery is charged or discharged relative to its nominal capacity. For a 100 Ah battery, 1C represents a 100 A current (1-hour discharge), while 0.1C (the standard VRLA charging current) represents a 10 A current (10-hour rate).*

315. In telecommunications AC power distribution, what is an "Online Double-Conversion" UPS system? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) A UPS that continuously converts incoming AC to DC (rectifier) and immediately inverts that DC back to clean regulated AC (inverter), ensuring zero transfer time and complete isolation from mains disturbances
B) A system that uses two separate battery brands
C) A generator with two exhaust pipes
D) A manual mechanical double-throw switch
**Answer: A**
*Explanation: In an Online Double-Conversion UPS (VFI - Voltage and Frequency Independent), 100% of the load power continuously passes through an AC-to-DC rectifier and DC-to-AC inverter. When utility AC fails, the DC bus draws from the battery with zero switching break (0 ms transfer time).*

316. What is the role of an Automatic Mains Failure (AMF) panel in a telecom base station power backup setup? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) Automatically sensing commercial grid failure, starting the backup Diesel Generator (DG) set, transferring load via an Automatic Transfer Switch (ATS), and shutting down the generator when grid returns
B) Turning off the cell tower when rain starts
C) Sending billing invoices to commercial power authorities
D) Disconnecting mobile phones during storms
**Answer: A**
*Explanation: An AMF panel continuously monitors commercial AC mains. Upon detecting phase loss or sustained outage, it signals the Diesel Generator to crank, verifies generator frequency/voltage, switches the load via the ATS, and restores mains load before initiating generator cool-down upon grid restoration.*

317. Why is an Automatic Transfer Switch (ATS) engineered with mechanical and electrical interlocking? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) To strictly prevent simultaneous connection of commercial utility mains and backup generator power, which would cause violent out-of-phase short circuits and back-feeding into the grid
B) To lock the cabinet door against theft
C) To allow both power sources to merge into one wire
D) To make the switch click louder
**Answer: A**
*Explanation: An ATS employs interlocking to ensure that the commercial mains contactor and the generator contactor can never close simultaneously under any fault condition. Parallel connection without synchronization causes catastrophic out-of-phase short circuits and dangerous back-feeding to line workers.*

318. What is the primary purpose of a Surge Protective Device (SPD / Class B & C arresters) installed at a telecom base station AC power entrance? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) Diverting high-energy transient voltage surges caused by direct or nearby lightning strikes to earth ground, protecting delicate rectifiers and telecom equipment
B) Filtering out high-frequency radio noise from radio towers
C) Increasing AC mains voltage during brownouts
D) Regulating battery float voltage
**Answer: A**
*Explanation: Lightning strikes on cell towers or overhead AC lines induce massive kilovolt transients. Metal Oxide Varistor (MOV) or Gas Discharge Tube (GDT) based SPDs clamp transient voltages and divert surge currents safely to the ground ring before they damage telecom rectifiers.*

319. What is the acceptable maximum electrical earth grounding resistance recommended by international telecom engineering standards (e.g., IEEE 1100, ITU-T K.27) for telecom central offices and base stations? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) Less than 5 Ohms (ideally $\le 1$ to 2 Ohms)
B) 100 to 200 Ohms
C) Exactly 500 Ohms
D) Zero Ohms is prohibited
**Answer: A**
*Explanation: Telecom grounding standards mandate a very low grounding resistance—typically less than 5 Ohms (and ideally $\le 1\ \Omega$ for major central offices). A low-impedance ground path is essential to dissipate lightning currents, equalize site potentials, and ensure personnel and equipment safety.*

320. What is "Thermal Runaway" in telecom VRLA lead-acid batteries? (hand-note/electrical-and-electronics.md/telecom-power-systems-48v-smps-ups-battery-vrla-lifepo4)
A) A destructive self-reinforcing condition where internal battery heat increases charging current absorption, which generates even more internal heat, culminating in battery swelling, melting, or fire
B) A fast running athlete carrying a battery
C) An overheating cell phone antenna
D) A generator cooling fan failure
**Answer: A**
*Explanation: In sealed VRLA batteries, recombination reactions generate heat. In high ambient temperatures with inadequate ventilation or overcharging, internal battery resistance drops, drawing higher current. This generates more heat in a destructive positive feedback loop, leading to cell swelling, melting, or catastrophic fire.*

## Topic 17: Scripting for Simulation, Modeling and Configuration of Cellular Systems

321. In Python-based network automation, what is the core architectural difference between the `paramiko` library and the `netmiko` library? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) `paramiko` is a general-purpose, low-level SSHv2 client library; `netmiko` is built on top of `paramiko` specifically tailored to manage multi-vendor network device CLIs by automatically handling terminal prompts, paging, and configuration modes
B) `paramiko` is for Wi-Fi; `netmiko` is for Bluetooth
C) `netmiko` only runs on Windows 95
D) `paramiko` is written in Java; `netmiko` is written in C++
**Answer: A**
*Explanation: Paramiko provides foundational low-level SSHv2 channel primitives. Netmiko extends Paramiko by abstracting vendor-specific CLI quirks (Cisco, Huawei, Juniper, Nokia), handling terminal paging (`--More--`), dynamic prompt detection, timing, and enable/config mode transitions.*

322. Which Python library is standardly used for forging, crafting, decoding, and sniffing raw network and telecom protocol packets (including IP, TCP, UDP, SCTP, and GTP)? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) NumPy
B) Scapy
C) Pandas
D) Matplotlib
**Answer: B**
*Explanation: Scapy is an interactive packet manipulation library in Python. It enables engineers to forge, decode, send, and capture packets across a wide range of protocols, stacking layers using the slash (`/`) operator (e.g., `IP()/UDP()/GTP_U_Header()/IP()`), essential for telecom fuzzing and conformance testing.*

323. In Scapy, which operator is overloaded to stack different protocol layers into an encapsulated packet? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) The plus operator (`+`)
B) The slash operator (`/`)
C) The asterisk operator (`*`)
D) The bitwise AND operator (`&`)
**Answer: B**
*Explanation: Scapy overloads the division/slash (`/`) operator to compose protocol stacks. For example, `packet = Ether() / IP(dst="10.0.0.1") / TCP(dport=80) / "Hello"` binds each lower layer to the next higher layer.*

324. What is NS-3 (Network Simulator 3) in telecommunications research and system modeling? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) A discrete-event network simulator written in C++ with Python bindings used to model packet data networks, cellular radio protocols (LTE/5G), and routing algorithms
B) A proprietary router operating system from Cisco
C) A hardware antenna measurement chamber
D) A 3D CAD tool for tower mechanical design
**Answer: A**
*Explanation: NS-3 is an open-source, discrete-event network simulator widely used in telecommunications research. Its core engine is implemented in C++ (with Python scripting bindings), offering detailed protocol models for Wi-Fi, LTE (LENA module), 5G NR (5G-LENA), and IP routing.*

325. In the NS-3 simulation framework, what does a `Node` object represent? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) A basic computing device abstraction (such as a host, router, eNodeB, or mobile terminal) to which applications, protocol stacks, and network devices are bound
B) A physical fiber optic cable
C) A line of code in the script
D) A graph node for plotting diagrams
**Answer: A**
*Explanation: In NS-3, a `Node` represents a foundational computing entity (a computer, router, base station, or UE). Developers install protocol stacks (`InternetStackHelper`), Network Devices (`NetDevice`), and Applications onto Nodes to simulate network topologies.*

326. What is the LENA module in NS-3? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) An open-source LTE/EPC network simulator module within NS-3 developed by CTTC that models LTE radio protocol stacks (PHY, MAC, RLC, PDCP) and core network elements
B) An artificial intelligence chatbot
C) A battery charging algorithm
D) An optical lens cleaner
**Answer: A**
*Explanation: The LENA (LTE Network Simulator) project in NS-3 models the LTE E-UTRAN (eNodeB and UE protocol stacks including multi-user schedulers like Proportional Fair and Round Robin) and EPC (MME, SGW, PGW), enabling comprehensive cellular performance simulation.*

327. In model-driven telecom network configuration, what is NETCONF (RFC 6241)? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) A network management protocol that provides mechanisms to install, manipulate, and delete configurations on network devices using XML-encoded RPCs over secure transport (SSH/TLS)
B) A video conferencing application
C) A replacement for cellular radio antennas
D) A serial console cable standard
**Answer: A**
*Explanation: NETCONF (Network Configuration Protocol, RFC 6241) is an IETF standard that replaces legacy CLI screen scraping with structured, programmatic configuration management, utilizing XML-encoded Remote Procedure Calls (RPCs) over secure SSH.*

328. What data modeling language is standardly used to define the schema and configuration structures manipulated by NETCONF and RESTCONF? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) YANG (RFC 6020 / RFC 7950)
B) HTML5
C) SQL
D) Markdown
**Answer: A**
*Explanation: YANG (Yet Another Next Generation) is the standard data modeling language used to define configuration and state data, notifications, and RPCs for network devices managed via NETCONF and RESTCONF.*

329. What is the fundamental difference between NETCONF and RESTCONF (RFC 8040)? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) NETCONF uses XML over SSH with persistent sessions; RESTCONF uses HTTP methods (GET, POST, PUT, DELETE, PATCH) over HTTPS with JSON or XML data models defined in YANG
B) RESTCONF only runs on personal computers
C) NETCONF cannot configure IP addresses
D) RESTCONF requires an analog modem
**Answer: A**
*Explanation: RESTCONF provides a RESTful HTTP-based interface to access data defined in YANG schemas using standard HTTP verbs (GET, POST, PUT, PATCH, DELETE) and supporting both JSON and XML encodings over HTTPS, providing a web-friendly alternative to NETCONF's stateful SSH sessions.*

330. Which Python library is widely used to interact programmatically with NETCONF-capable telecom network equipment? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) `ncclient`
B) `pygame`
C) `tkinter`
D) `pillow`
**Answer: A**
*Explanation: `ncclient` (Python library for NETCONF clients) simplifies interacting with network devices over NETCONF, allowing Python scripts to retrieve running configs (`get_config`), push XML templates (`edit_config`), and commit changes across multi-vendor equipment.*

331. On a Linux-based telecom core server, which command-line utility is standardly used to capture live packet traces on a specific network interface to a `.pcap` file? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) `tcpdump -i eth0 -w capture.pcap`
B) `cat eth0 > capture.pcap`
C) `ls -l eth0`
D) `ping -c 10 eth0`
**Answer: A**
*Explanation: `tcpdump` is the premier command-line packet analyzer for Linux. The syntax `tcpdump -i eth0 -w capture.pcap` captures raw network packets traversing interface `eth0` and saves them in standard PCAP format for inspection in Wireshark.*

332. In Wireshark / TShark, which display filter expression filters exclusively for GTP-U packets on UDP port 2152? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) `gtp` or `udp.port == 2152`
B) `tcp.port == 80`
C) `icmp`
D) `arp`
**Answer: A**
*Explanation: In Wireshark, entering `gtp` or `udp.port == 2152` filters the packet trace to display only GPRS Tunneling Protocol (GTP-U) user-plane traffic flowing across S1-U, S5/S8, or N3 interfaces.*

333. Which Linux command-line tool is designed for active measurement of maximum achievable bandwidth, jitter, and packet loss between two network endpoints over TCP and UDP? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) `iperf3`
B) `traceroute`
C) `grep`
D) `touch`
**Answer: A**
*Explanation: `iperf3` is the standard tool for active benchmarking of network throughput. By running a server (`iperf3 -s`) and client (`iperf3 -c <server_ip>`), telecom engineers measure end-to-end TCP/UDP bandwidth, latency, jitter, and packet loss across backhaul links.*

334. In a Bash script running on a Linux gateway, what command extracts only the third column from a comma-separated CSV file containing cell site performance KPIs? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) `awk -F',' '{print $3}' kpi.csv`
B) `grep -i '3' kpi.csv`
C) `sed 's/3//g' kpi.csv`
D) `sort -k3 kpi.csv`
**Answer: A**
*Explanation: In AWK, the `-F','` flag sets the field delimiter to a comma, and `{print $3}` extracts and prints the 3rd field/column of each row in `kpi.csv`.*

335. In Linux administration, which automated daemon scheduling table is used to execute recurring telecom maintenance and log backup scripts at scheduled intervals? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) `crontab`
B) `systemd-journald`
C) `iptables`
D) `fstab`
**Answer: A**
*Explanation: `cron` is the time-based job scheduler in Unix-like operating systems. Engineers configure `crontab` files to schedule automated tasks (e.g., daily 2 AM base station configuration backups, automated log rotation, health checks).*

336. In MATLAB's 5G Toolbox, what does the function `nrWaveformGenerator` perform? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) Generates 3GPP-compliant 5G NR uplink and downlink physical waveforms with customizable subcarrier spacing, bandwidth, and resource grids
B) Plays audio music through computer speakers
C) Draws mechanical CAD blueprints for cell towers
D) Formats computer hard drives
**Answer: A**
*Explanation: The MATLAB 5G Toolbox provides `nrWaveformGenerator` to generate fully compliant 3GPP Release 15/16/17 5G New Radio baseband waveforms (SSB, PDSCH, PDCCH, PUSCH) for RF simulation, algorithm verification, and software-defined radio (SDR) transmission.*

337. In Python network automation, what is the role of Jinja2 templating? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) Generating customized device configuration files (Cisco, Huawei, Nokia) dynamically by populating standardized text templates with variables from YAML/JSON data models
B) Creating video animations
C) Playing online computer games
D) Converting Python code to assembly language
**Answer: A**
*Explanation: Jinja2 is a template engine for Python. Network automation scripts combine Jinja2 templates (containing CLI config skeletons with `{{ variable }}` tags) with structured data (YAML/JSON) to automatically generate hundreds of router/base station configs.*

338. In Python scripting with Netmiko, which method sends configuration commands to a network device and automatically enters and exits configuration mode? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) `send_config_set()`
B) `send_command()`
C) `write_file()`
D) `read_channel()`
**Answer: A**
*Explanation: In Netmiko, `send_config_set()` takes a list of configuration commands, automatically enters global configuration mode (e.g., `configure terminal`), executes each command, checks for errors, and cleanly exits configuration mode. (`send_command()` is used for `show` commands).*

339. What open-source Software-Defined Radio (SDR) software suite implements a complete 3GPP 4G LTE and 5G NSA/SA software stack running on Linux with standard SDR RF frontends (like USRP)? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) srsRAN (formerly srsLTE) and OpenAirInterface (OAI)
B) Apache HTTP Server
C) WordPress
D) VLC Media Player
**Answer: A**
*Explanation: srsRAN and OpenAirInterface (OAI) are prominent open-source software-defined radio projects that provide complete end-to-end software implementations of 4G LTE and 5G NR (gNodeB, eNodeB, UE, and 5GC/EPC) running on standard PCs with SDR hardware like USRP.*

340. What is Ansible and how is it utilized in telecommunication cloud infrastructure automation? (hand-note/c-programming.md/telecom-scripting-python-linux-bash-ns3-matlab-automation)
A) An agentless open-source automation engine utilizing YAML-based Playbooks to configure servers, deploy NFV virtual machines, and manage network device states over SSH
B) A word processing application
C) An optical fiber cleaver tool
D) A diesel generator coolant brand
**Answer: A**
*Explanation: Ansible is an agentless infrastructure automation and configuration management tool. It uses declarative YAML "Playbooks" and modules over SSH to provision virtualized infrastructure (OpenStack/K8s), configure switches, and automate telecom VNF deployments.*


## Topic 18: Basic knowledge about Telecom industry of Bangladesh

341. Under which statutory legislation was the Bangladesh Telecommunication Regulatory Commission (BTRC) established? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) Bangladesh Telecommunication Act, 2001
B) Information and Communication Technology Act, 2006
C) Telegraph Act of 1885
D) Digital Security Act, 2018
**Answer: A**
*Explanation: BTRC (Bangladesh Telecommunication Regulatory Commission) was established on January 31, 2002, as an independent statutory regulatory body under the provisions of the Bangladesh Telecommunication Act, 2001 (Act No. XVIII of 2001).*

342. In which year was the state-owned Bangladesh Telegraph and Telephone Board (BTTB) corporatized and split into BTCL (Bangladesh Telecommunications Company Limited) and BSCCL? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) 2001
B) 2008
C) 2012
D) 2018
**Answer: B**
*Explanation: On July 1, 2008, the caretaker government corporatized the state-owned BTTB, reconstituting it into Bangladesh Telecommunications Company Limited (BTCL) as a public limited company, with international submarine cable assets transferred to BSCCL.*

343. What is the dial-in mobile network prefix (National Destination Code) assigned to Teletalk Bangladesh Limited, the state-owned mobile operator? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) 015
B) 017
C) 018
D) 019
**Answer: A**
*Explanation: In the National Numbering Plan of Bangladesh: Teletalk is assigned `015`, Grameenphone has `017` (and `013`), Robi Axiata has `018` (and `016`), and Banglalink has `019` (and `014`).*

344. Which mobile operator was the first to launch commercial 3G services in Bangladesh in October 2012? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) Teletalk Bangladesh Limited
B) Grameenphone
C) Robi Axiata
D) Banglalink
**Answer: A**
*Explanation: State-owned operator Teletalk was the first to launch commercial 3G (WCDMA) services experimentally in October 2012 in Dhaka, prior to the general 3G spectrum auction for private operators held by BTRC in September 2013.*

345. Where is the landing station of Bangladesh's first submarine telecommunications cable (SEA-ME-WE 4) located? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) Cox's Bazar (Jhilongja)
B) Kuakata, Patuakhali
C) Chittagong Port
D) Saint Martin's Island
**Answer: A**
*Explanation: Bangladesh joined the South East Asia-Middle East-Western Europe 4 (SEA-ME-WE 4) submarine cable consortium in 2004, and its first landing station was commissioned in May 2006 at Jhilongja, Cox's Bazar.*

346. Where is the landing station of Bangladesh's second submarine cable (SEA-ME-WE 5) situated? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) Kuakata, Patuakhali
B) Cox's Bazar
C) Mongla, Bagerhat
D) Teknaf
**Answer: A**
*Explanation: Bangladesh's second submarine cable, SEA-ME-WE 5, was commercially inaugurated in September 2017, landing at Kuakata, Kalapara Upazila in Patuakhali district.*

347. Which state-owned entity manages and operates Bangladesh's international submarine cable landing stations and bandwidth wholesale? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) Bangladesh Submarine Cables PLC (BSC PLC, formerly BSCCL)
B) BTCL
C) Teletalk
D) BTRC
**Answer: A**
*Explanation: Bangladesh Submarine Cables PLC (BSC PLC, formerly Bangladesh Submarine Cable Company Limited - BSCCL) is the state-owned enterprise responsible for operating the submarine cable landing stations (SMW-4, SMW-5, and upcoming SMW-6).*

348. On which date was Bangladesh's first geostationary communications satellite, "Bangabandhu Satellite-1" (BS-1), successfully launched into space? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) May 11, 2018 (UTC) / May 12, 2018 (BST)
B) March 26, 2017
C) December 16, 2018
D) January 1, 2019
**Answer: A**
*Explanation: Bangabandhu Satellite-1 (BS-1) was manufactured by Thales Alenia Space and launched on May 11, 2018 (UTC) aboard a SpaceX Falcon 9 Block 5 rocket from Kennedy Space Center, Florida.*

349. What is the orbital slot position assigned to Bangabandhu Satellite-1 (BS-1) in the geostationary orbit? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) $119.1^\circ$ East longitude
B) $83.0^\circ$ East longitude
C) $50.0^\circ$ East longitude
D) $140.5^\circ$ East longitude
**Answer: A**
*Explanation: Bangladesh purchased the rights to the orbital slot at $119.1^\circ$ East longitude from Russian satellite company Intersputnik to position Bangabandhu Satellite-1.*

350. Where are the primary and secondary ground control stations of Bangabandhu Satellite-1 located in Bangladesh? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) Primary ground station at Gazipur (Sreepur/Joydebpur) and secondary/backup station at Betbunia, Rangamati
B) Savar and Cox's Bazar
C) Sylhet and Rajshahi
D) Khulna and Barisal
**Answer: A**
*Explanation: The Primary Satellite Ground Control Station is located at Joydebpur (Gazipur), and the secondary/backup Ground Station is situated at Betbunia in Rangamati district (where Bangladesh's historic first satellite earth station was inaugurated by Bangabandhu in 1975).*

351. In the telecommunications regulatory licensing regime of Bangladesh (ILDTS Policy), what does "NTTN" stand for? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) Nationwide Telecommunication Transmission Network
B) National Telephone Transport Node
C) Network Transmission Terminal Node
D) National Telecom Technical Network
**Answer: A**
*Explanation: NTTN stands for Nationwide Telecommunication Transmission Network. NTTN license holders (such as Fiber@Home, Summit Communications, Bahon, and BTCL) build and maintain nationwide optical fiber transmission backbone infrastructure, leasing capacity to operators.*

352. In the Bangladesh International Long Distance Telecommunication Services (ILDTS) policy, what is the role of an International Gateway (IGW)? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) Routing international incoming and outgoing voice telephone traffic between domestic operators (via ICX) and overseas international carriers
B) Providing home Wi-Fi broadband
C) Manufacturing SIM cards
D) Repairing cell phone screens
**Answer: A**
*Explanation: An International Gateway (IGW) operates switching facilities to route all international voice calls between overseas operators and domestic networks (interfacing domestically with Interconnection Exchanges - ICXs).*

353. In Bangladesh's telecom architecture, what is the function of an Interconnection Exchange (ICX)? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) Providing switching and interconnection for domestic inter-operator voice calls between different Access Network Service (ANS) providers (e.g., between GP, Robi, Teletalk, and BTCL) and interfacing with IGWs
B) Storing web pages for faster browsing
C) Connecting laptops to wireless printers
D) Selling mobile handsets
**Answer: A**
*Explanation: Interconnection Exchanges (ICXs) switch inter-operator domestic calls between different telecom operators and channel international voice calls between ANS providers and IGWs, enforcing billing reconciliation and national call monitoring.*

354. What is the role of an International Internet Gateway (IIG) in Bangladesh? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) Routing international internet IP bandwidth from submarine cables (BSCCL) and International Terrestrial Cables (ITCs) to domestic ISPs and mobile operators
B) Dialing overseas telephone numbers
C) Managing satellite antennas
D) Designing web pages
**Answer: A**
*Explanation: IIGs (International Internet Gateways) aggregate international internet data traffic from BSCCL submarine cables and terrestrial cross-border fiber links (ITCs with India), supplying wholesale IP bandwidth to local ISPs and mobile operators.*

355. What is a National Internet Exchange (NIX) in the Bangladesh internet ecosystem? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) A localized routing exchange where domestic ISPs, mobile operators, and content delivery networks (CDNs) peer directly to keep domestic IP traffic local within Bangladesh
B) A stock exchange for telecom shares
C) An international airport terminal
D) A satellite TV dish
**Answer: A**
*Explanation: National Internet Exchanges (NIXes, like Bangladesh Internet Exchange - BDIX) route local Bangladeshi internet traffic directly between local networks, preventing domestic traffic from traversing international submarine routes, cutting latency and conserving foreign exchange.*

356. In which year was Mobile Number Portability (MNP) officially commercially launched in Bangladesh? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) October 2018
B) January 2012
C) March 2015
D) December 2021
**Answer: A**
*Explanation: Mobile Number Portability (MNP) was commercially launched in Bangladesh on October 1, 2018. Infozillion Teletech BD operates the centralized MNP clearinghouse in Bangladesh.*

357. In the 2022 5G spectrum auction conducted by BTRC, which two primary radio frequency bands were auctioned to mobile operators? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) 2.6 GHz (2600 MHz) and 3.5 GHz (3500 MHz) bands
B) 400 MHz and 700 MHz bands
C) 10 GHz and 24 GHz bands
D) 900 MHz and 1800 MHz bands only
**Answer: A**
*Explanation: In March 2022, BTRC held a landmark 5G spectrum auction where a total of 190 MHz of spectrum across the 2.6 GHz (Band n41/n38) and 3.5 GHz (Band n78/C-band) frequency bands was acquired by Grameenphone, Robi, Banglalink, and Teletalk.*

358. What is the Emergency National Helpline number launched in Bangladesh to access police, fire service, and ambulance services via any phone? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) 999
B) 100
C) 911
D) 333
**Answer: A**
*Explanation: The National Emergency Service helpline `999` is a toll-free 24/7 service in Bangladesh allowing citizens to reach police, fire service, and ambulance services from any mobile or fixed phone.*

359. What is the short code `333` designated for in Bangladesh? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) National helpline for government services, social problem redressal, disaster relief, and citizen information (a2i initiative)
B) Emergency fire service only
C) Traffic police complaints
D) SIM card balance inquiry
**Answer: A**
*Explanation: `333` is the national citizen service helpline developed by the Aspire to Innovate (a2i) programme, providing government service information, social grievance reporting, and humanitarian assistance.*

360. In Bangladesh, what is an "ITC" (International Terrestrial Cable) license? (hand-note/gk.md/bangladesh-telecom-industry-btcl-btrc-teletalk-submarine-cable-bs1)
A) A license permitting private operators to import cross-border terrestrial fiber-optic internet bandwidth overland via India, providing redundancy to submarine cables
B) A license to manufacture television cables
C) A license to dig water drainage canals
D) A license for satellite TV broadcasting
**Answer: A**
*Explanation: International Terrestrial Cable (ITC) operators (such as Summit, Fiber@Home, Mango, Novocom) import international IP bandwidth terrestrially via optical fiber across Bangladesh-India border land customs stations, providing critical geographic redundancy during submarine cable cuts.*


## Topic 19: Communication skill related topic

361. Which of the following correctly lists the universally recognized "7 Cs" of effective professional communication? (hand-note/english.md/technical-and-professional-communication-skills)
A) Clear, Concise, Concrete, Correct, Coherent, Complete, and Courteous
B) Clever, Complex, Casual, Critical, Careful, Central, and Cautious
C) Colorful, Creative, Catchy, Cheap, Circular, Closed, and Calculated
D) Command, Control, Check, Correct, Continue, Cancel, and Close
**Answer: A**
*Explanation: The 7 Cs of effective communication are: Clear (easily understood), Concise (brief and to the point), Concrete (specific and fact-based), Correct (accurate grammar and facts), Coherent (logical structure), Complete (all necessary info provided), and Courteous (respectful and professional).*

362. In organizational communication theory, what is "Grapevine Communication"? (hand-note/english.md/technical-and-professional-communication-skills)
A) Informal, unofficial interpersonal communication and rumor channels that flourish naturally within an organization outside formal administrative hierarchy
B) Agricultural reports on fruit farming
C) Encrypted fiber-optic network communication
D) Formal executive board meetings
**Answer: A**
*Explanation: The grapevine is the informal, unofficial network of communication inside an organization. It cuts across official organizational chains of command, spreading information rapidly via personal social connections and word-of-mouth.*

363. What does "Kinesics" study in non-verbal communication? (hand-note/english.md/technical-and-professional-communication-skills)
A) Communication through body movements, gestures, facial expressions, and posture
B) Communication through physical interpersonal distance and personal space
C) Communication through voice pitch, volume, and tone
D) Written communication via formal letters
**Answer: A**
*Explanation: Kinesics is the study of body motion communication, including facial expressions, eye contact (oculesics), gestures, head nods, and physical posture.*

364. What does "Proxemics" refer to in non-verbal communication studies? (hand-note/english.md/technical-and-professional-communication-skills)
A) The study of how people use interpersonal physical space and distance in communication
B) The study of eye blink rates
C) The study of font sizes in emails
D) The study of radio signal propagation
**Answer: A**
*Explanation: Proxemics (coined by Edward T. Hall) explores how humans perceive and use physical space and interpersonal distance (intimate, personal, social, and public space) to convey social meaning and relationships.*

365. What does "Paralanguage" (Vocalics) encompass in verbal and spoken communication? (hand-note/english.md/technical-and-professional-communication-skills)
A) Vocal aspects of speech accompanying spoken words, such as tone, pitch, volume, pacing, inflection, and vocal pauses
B) Foreign languages spoken through an interpreter
C) Programming syntax errors in software
D) Sign language for hearing impaired
**Answer: A**
*Explanation: Paralanguage refers to non-lexical vocal qualities—how something is said rather than what is said—including voice inflection, pitch, rate of speech, volume, rhythm, and pauses, which profoundly shape meaning.*

366. What is a "Semantic Barrier" in interpersonal and organizational communication? (hand-note/english.md/technical-and-professional-communication-skills)
A) Misunderstandings arising from language differences, jargon, ambiguous words, or conflicting interpretations of symbols between sender and receiver
B) Physical noise from a loud diesel generator
C) A firewall blocking email servers
D) Poor eye vision of the listener
**Answer: A**
*Explanation: Semantic barriers occur when sender and receiver attach different meanings to words or technical jargon. In telecom engineering, using dense technical acronyms with non-technical management creates severe semantic misunderstandings.*

367. Which of the following best exemplifies "Active Listening"? (hand-note/english.md/technical-and-professional-communication-skills)
A) Focusing completely on the speaker, withholding judgment, observing non-verbal cues, and paraphrasing key points back to confirm understanding
B) Waiting impatiently for the speaker to pause so you can interrupt and argue
C) Looking at a smartphone while someone is speaking
D) Nodding continuously without registering the content
**Answer: A**
*Explanation: Active listening is a structured communication technique requiring full cognitive engagement: maintaining eye contact, suspending premature judgment, acknowledging non-verbal signals, and periodically summarizing or paraphrasing the speaker's thoughts to ensure mutual understanding.*

368. What is the standard purpose of the "Executive Summary" in a technical engineering report? (hand-note/english.md/technical-and-professional-communication-skills)
A) A concise synopsis summarizing the report's core purpose, key findings, analysis, and strategic recommendations for busy decision-makers without needing to read the entire report
B) A biography of the company chief executive officer
C) An itemized invoice of executive travel expenses
D) A legal copyright warning notice
**Answer: A**
*Explanation: An Executive Summary provides a high-level overview of a technical report. It synthesizes problem background, methodology, critical empirical findings, and actionable recommendations so that executives can grasp the essential decisions rapidly.*

369. In professional email correspondence, when is it appropriate to place recipients in the "Bcc" (Blind Carbon Copy) field? (hand-note/english.md/technical-and-professional-communication-skills)
A) When emailing a large group of external stakeholders where privacy dictates that individual email addresses should not be exposed to other recipients
B) When you want every recipient to reply-all to each other
C) When the email contains a virus attachment
D) When sending an email to yourself only
**Answer: A**
*Explanation: Bcc (Blind Carbon Copy) conceals recipient email addresses from other recipients. It is appropriate when broadcasting announcements to large external mailing lists to respect recipient privacy, or to discreetly archive records.*

370. In the communication process model, what is "Feedback"? (hand-note/english.md/technical-and-professional-communication-skills)
A) The receiver's verbal or non-verbal reaction transmitted back to the sender, indicating how the original message was interpreted and understood
B) High-pitched screeching noise from an audio loudspeaker
C) Sending an automated email out-of-office autoreply
D) Discarding unread letters into the trash
**Answer: A**
*Explanation: Feedback completes the communication loop. It is the message sent by the receiver back to the sender demonstrating whether the message was accurately comprehended, misunderstood, or rejected, enabling the sender to adjust the communication.*

371. What is "Horizontal Communication" (Lateral Communication) within an organization? (hand-note/english.md/technical-and-professional-communication-skills)
A) Information exchange between peers, colleagues, or departments operating at the same hierarchical organizational level
B) Orders given by the CEO down to junior field technicians
C) Grievance petitions submitted by labor unions to the board
D) Communication during sleep
**Answer: A**
*Explanation: Horizontal (or lateral) communication occurs across individuals, peers, or functional departments of equal hierarchical standing (e.g., communication between an Assistant Manager Technical and an Assistant Manager IT) to coordinate cross-departmental operations.*

372. Which conflict resolution style (Thomas-Kilmann Model) seeks a win-win solution where both parties work assertively and cooperatively to satisfy all mutual concerns? (hand-note/english.md/technical-and-professional-communication-skills)
A) Collaborating
B) Competing (Forcing)
C) Avoiding
D) Accommodating
**Answer: A**
*Explanation: The Collaborating style (Win-Win) is high in assertiveness and high in cooperation. Both parties explore underlying interests openly to create an integrated solution that fully addresses all mutual concerns.*

373. What is "Downward Communication" in a corporate hierarchy? (hand-note/english.md/technical-and-professional-communication-skills)
A) Flow of directives, policies, procedures, job instructions, and performance feedback from senior management down to subordinate employees
B) Employees complaining to their supervisors
C) Whispering rumors in the hallway
D) Sending emails to outside vendors
**Answer: A**
*Explanation: Downward communication flows from higher to lower levels in an administrative hierarchy, conveying operational instructions, company policies, strategic goals, and formal performance reviews.*

374. In technical writing, what is the key characteristic of an objective, professional tone? (hand-note/english.md/technical-and-professional-communication-skills)
A) Using precise, evidence-based language supported by measurable data, facts, and logical structure, while avoiding emotional bias or unsubstantiated speculation
B) Using humorous jokes in every paragraph
C) Writing in angry, demanding language
D) Including fictional stories to entertain readers
**Answer: A**
*Explanation: Professional technical writing prioritizes objectivity, accuracy, clarity, and precision. It avoids emotional superlatives, colloquialisms, and unsubstantiated claims, relying on verified data, standards, and logical deduction.*

375. What is the fundamental difference between "Hearing" and "Listening"? (hand-note/english.md/technical-and-professional-communication-skills)
A) Hearing is a passive physiological sensory process of perceiving sound waves; listening is an active, conscious cognitive process of interpreting and understanding the meaning of those sounds
B) Hearing requires eyes while listening requires ears
C) Hearing is only done by machines; listening is done by animals
D) There is no distinction
**Answer: A**
*Explanation: Hearing is the involuntary, physiological reception of acoustic sound waves by the ear. Listening requires conscious intellectual effort, attention, decoding, and mental evaluation to understand and assign meaning to the received message.*

376. In technical team management, what is a "Post-Mortem" or "After-Action Review" meeting conducted after a major telecom outage? (hand-note/english.md/technical-and-professional-communication-skills)
A) A blameless retrospective analysis where engineers examine what occurred, identify root causes, evaluate what went well, and establish preventive actions to avoid recurrence
B) A disciplinary hearing to terminate employees
C) A celebration party for completing a project
D) A medical examination of injured personnel
**Answer: A**
*Explanation: A blameless technical post-mortem reviews an outage or system failure constructively. It documents the timeline, identifies systemic root causes, and develops actionable preventive engineering steps without assigning personal blame.*

377. In public speaking and technical presentations, what is the rule of thumb known as the "10-20-30 Rule" popularized by Guy Kawasaki? (hand-note/english.md/technical-and-professional-communication-skills)
A) A presentation should have no more than 10 slides, last no longer than 20 minutes, and contain font no smaller than 30 points
B) 10 speakers, 20 minutes each, 30 slides each
C) 10 questions, 20 answers, 30 attendees
D) $10 cost, 20 pages, 30 days
**Answer: A**
*Explanation: The 10-20-30 rule posits that an effective presentation should contain no more than 10 slides, last no more than 20 minutes, and use a clean font size of at least 30 points to ensure legibility and concise delivery.*

378. What does "Cross-Cultural Communication Barrier" refer to in a multinational telecom environment? (hand-note/english.md/technical-and-professional-communication-skills)
A) Miscommunications resulting from differing cultural norms, communication styles, values, and contextual expectations between team members of diverse cultural backgrounds
B) Physical electrical barriers around high-voltage equipment
C) Language translation software errors on websites
D) Customs duties on imported telecommunications equipment
**Answer: A**
*Explanation: Cross-cultural communication challenges arise when individuals from diverse national or organizational cultures interpret communication cues differently (e.g., high-context vs low-context cultures, direct vs indirect feedback, differing body language conventions).*

379. In professional workplace assertiveness, what distinguishes "Assertive Communication" from "Aggressive Communication"? (hand-note/english.md/technical-and-professional-communication-skills)
A) Assertive communication expresses one's needs, boundaries, and opinions honestly and respectfully while valuing the rights of others; aggressive communication imposes opinions by violating, dominating, or humiliating others
B) Assertive communication is shouting loudly; aggressive is speaking quietly
C) Assertive communication is only used in writing; aggressive is only spoken
D) Assertive communication always yields to the other party
**Answer: A**
*Explanation: Assertive communication balances self-respect with respect for others—stating perspectives and boundaries clearly and constructively. Aggressive communication seeks dominance through intimidation, hostility, or ignoring others' rights.*

380. What is the "Terms of Reference" (ToR) section in an official engineering project document? (hand-note/english.md/technical-and-professional-communication-skills)
A) A foundational document defining the purpose, scope of work, operational duties, deliverables, and timeline of a technical project or committee
B) A dictionary glossary of technical terms
C) The manufacturer warranty policy
D) A list of employee telephone numbers
**Answer: A**
*Explanation: Terms of Reference (ToR) define the scope, objectives, responsibilities, deliverables, resource allocation, and reporting structure for an investigation, committee, or engineering project.*


## Topic 20: Aptitude related topic

381. What is the next number in the sequence: 3, 7, 15, 31, 63, ___? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 95
B) 127
C) 128
D) 126
**Answer: B**
*Explanation: Each term is obtained by multiplying the previous term by 2 and adding 1: $3 \times 2 + 1 = 7$, $7 \times 2 + 1 = 15$, $15 \times 2 + 1 = 31$, $31 \times 2 + 1 = 63$. Thus, the next term is $63 \times 2 + 1 = 126 + 1 = 127$. (Alternatively, $2^{n+1} - 1$: for $n=6$, $2^7 - 1 = 128 - 1 = 127$).*

382. A transmission engineer tests a cellular link. The link achieves 75 Mbps, which is 25% faster than the legacy link. What was the speed of the legacy link? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 50 Mbps
B) 60 Mbps
C) 62.5 Mbps
D) 55 Mbps
**Answer: B**
*Explanation: Let the legacy speed be $x$. Then $x + 0.25x = 75 \implies 1.25x = 75 \implies x = 75 / 1.25 = 60$ Mbps.*

383. If 6 technicians can install 12 telecom base stations in 8 days, how many days will it take for 4 technicians to install 16 base stations working at the same rate? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 12 days
B) 16 days
C) 18 days
D) 20 days
**Answer: B**
*Explanation: Using the man-days formula: $\frac{M_1 \times D_1}{W_1} = \frac{M_2 \times D_2}{W_2}$. Here $M_1 = 6, D_1 = 8, W_1 = 12$, and $M_2 = 4, W_2 = 16$. Thus: $\frac{6 \times 8}{12} = \frac{48}{12} = 4$. Then $\frac{4 \times D_2}{16} = 4 \implies \frac{D_2}{4} = 4 \implies D_2 = 16$ days.*

384. A train 150 meters long is traveling at a constant speed of 54 km/h. How many seconds will it take to completely pass an optical transmission tower? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 8 seconds
B) 10 seconds
C) 12 seconds
D) 15 seconds
**Answer: B**
*Explanation: Speed in m/s: $54 \times \frac{5}{18} = 15$ m/s. The distance to pass a point object (the tower) is the length of the train (150 m). Time $t = \frac{\text{Distance}}{\text{Speed}} = \frac{150}{15} = 10$ seconds.*

385. In a telecom data center, Pipe A can fill a cooling water tank in 4 hours, and Pipe B can empty it in 6 hours. If both pipes are opened simultaneously when the tank is empty, how long will it take to fill the tank? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 10 hours
B) 12 hours
C) 15 hours
D) 24 hours
**Answer: B**
*Explanation: Net filling rate per hour $= \frac{1}{4} - \frac{1}{6} = \frac{3 - 2}{12} = \frac{1}{12}$ of the tank per hour. Therefore, it will take $\frac{1}{1/12} = 12$ hours to completely fill the tank.*

386. The ratio of the speeds of two microwave data packets is 4:5. If the first packet takes 30 minutes to reach its destination across a simulated network, how long does the second packet take? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 24 minutes
B) 25 minutes
C) 37.5 minutes
D) 20 minutes
**Answer: A**
*Explanation: For a constant distance, time is inversely proportional to speed: $\frac{T_1}{T_2} = \frac{S_2}{S_1} = \frac{5}{4}$. Given $T_1 = 30$ minutes: $\frac{30}{T_2} = \frac{5}{4} \implies 5 T_2 = 120 \implies T_2 = 24$ minutes.*

387. An optical fiber drum was purchased for ৳8,000 and sold for ৳9,600. What is the percentage profit? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 16%
B) 20%
C) 25%
D) 15%
**Answer: B**
*Explanation: $\text{Profit} = 9600 - 8000 = 1600$. $\text{Percentage Profit} = \left(\frac{1600}{8000}\right) \times 100\% = \frac{1}{5} \times 100\% = 20\%$.*

388. In how many different ways can a team of 4 telecom engineers be selected from a pool of 7 qualified senior engineers? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 28
B) 35
C) 210
D) 840
**Answer: B**
*Explanation: Number of combinations is given by $\binom{n}{r} = \frac{n!}{r!(n-r)!}$. Here $\binom{7}{4} = \frac{7 \times 6 \times 5 \times 4}{4 \times 3 \times 2 \times 1} = \frac{7 \times 6 \times 5}{6} = 35$.*

389. Two unbiased dice are rolled simultaneously. What is the probability that the sum of the numbers rolled is equal to 8? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 5/36
B) 1/6
C) 7/36
D) 1/9
**Answer: A**
*Explanation: Total possible outcomes $= 6 \times 6 = 36$. Favorable outcomes with sum $= 8$ are: (2,6), (3,5), (4,4), (5,3), (6,2) — total 5 outcomes. Probability $P = \frac{5}{36}$.*

390. A principal amount of ৳10,000 is invested at an annual compound interest rate of 10% compounded annually. What is the total compound interest earned after 2 years? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) ৳2,000
B) ৳2,100
C) ৳2,200
D) ৳1,100
**Answer: B**
*Explanation: $A = P(1 + r)^t = 10000(1 + 0.10)^2 = 10000 \times 1.21 = ৳12,100$. Compound Interest $= A - P = 12100 - 10000 = ৳2,100$.*

391. If in a certain code language, "ROUTER" is encoded as "URXWHU", how will "SWITCH" be encoded in that same system? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) VZLWFK
B) VYMWFK
C) VXKVEJ
D) VZLXFK
**Answer: A**
*Explanation: Each letter in the word is shifted forward by 3 alphabetical positions (+3 shift): R(+3)->U, O(+3)->R, U(+3)->X, T(+3)->W, E(+3)->H, R(+3)->U. Applying the same rule to "SWITCH": S(+3)->V, W(+3)->Z, I(+3)->L, T(+3)->W, C(+3)->F, H(+3)->K. Thus, the encoded word is VZLWFK.*

392. Pointing to a photograph of a telecom executive, Rahim says: "His mother is the only daughter of my mother." How is Rahim related to the executive in the photograph? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) Father
B) Maternal Uncle
C) Brother
D) Grandfather
**Answer: B**
*Explanation: "The only daughter of my mother" is Rahim's sister. The executive's mother is Rahim's sister. Therefore, Rahim is the maternal uncle (মামা) of the person in the photograph.*

393. A field surveyor walks 20 meters North, then turns right and walks 30 meters East, then turns right again and walks 20 meters South. How far and in which direction is the surveyor from the original starting point? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 30 meters East
B) 30 meters West
C) 20 meters North
D) 50 meters East
**Answer: A**
*Explanation: Walking 20 m North and later 20 m South cancels out the North-South displacement ($+20 - 20 = 0$). The only net displacement is 30 meters due East.*

394. Given the statements "All cell towers are antennas" and "Some antennas are amplifiers", which conclusion logically follows? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) Some cell towers are amplifiers
B) Some amplifiers are antennas
C) All amplifiers are cell towers
D) No antenna is an amplifier
**Answer: B**
*Explanation: From statement 2 ("Some antennas are amplifiers"), conversion directly yields "Some amplifiers are antennas". There is no guaranteed overlap between cell towers and amplifiers from the premises.*

395. Find the odd one out among the following numbers: 27, 64, 125, 216, 343, 512, 720. (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 216
B) 343
C) 720
D) 125
**Answer: C**
*Explanation: All numbers in the list are perfect cubes: $27 = 3^3$, $64 = 4^3$, $125 = 5^3$, $216 = 6^3$, $343 = 7^3$, $512 = 8^3$. However, $720$ is not a cube ($9^3 = 729$). Thus, 720 is the odd one out.*

396. The average age of a team of 5 telecom maintenance engineers is 28 years. If the age of the senior lead engineer is included, the average age increases to 30 years. What is the age of the senior lead engineer? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 38 years
B) 40 years
C) 42 years
D) 36 years
**Answer: B**
*Explanation: Total age of 5 engineers $= 5 \times 28 = 140$ years. Total age of 6 engineers $= 6 \times 30 = 180$ years. Age of the lead engineer $= 180 - 140 = 40$ years.*

397. If a battery backup runtime of a cell site is inversely proportional to the power load drawn, and the battery provides 6 hours of backup at a load of 1.2 kW, what will be the runtime if the load increases to 1.8 kW? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 3.5 hours
B) 4.0 hours
C) 4.5 hours
D) 5.0 hours
**Answer: B**
*Explanation: Since runtime is inversely proportional to load: $\text{Load}_1 \times \text{Time}_1 = \text{Load}_2 \times \text{Time}_2$. Here $1.2 \times 6 = 1.8 \times T_2 \implies 7.2 = 1.8 T_2 \implies T_2 = \frac{7.2}{1.8} = 4.0$ hours.*

398. In a group of 100 telecom candidates, 65 know Python, 45 know Linux, and 20 know both Python and Linux. How many candidates know neither Python nor Linux? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 10
B) 15
C) 20
D) 5
**Answer: A**
*Explanation: Using the principle of inclusion-exclusion: $n(P \cup L) = n(P) + n(L) - n(P \cap L) = 65 + 45 - 20 = 90$. Candidates knowing neither $= 100 - 90 = 10$.*

399. A clock shows the time as 3:30. What is the angle between the hour hand and the minute hand? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 60 degrees
B) 75 degrees
C) 85 degrees
D) 90 degrees
**Answer: B**
*Explanation: Angle formula is $\theta = |30H - 5.5M|$. For $H = 3$ and $M = 30$: $\theta = |30(3) - 5.5(30)| = |90 - 165| = |-75| = 75^\circ$.*

400. In a survey of transmission reliability, two independent microwave links have failure probabilities of 0.05 and 0.02 during a storm. What is the probability that at least one of the links remains operational? (hand-note/math.md/quantitative-and-analytical-aptitude)
A) 0.999
B) 0.930
C) 0.980
D) 0.950
**Answer: A**
*Explanation: Both links fail simultaneously with probability $P(\text{both fail}) = 0.05 \times 0.02 = 0.0010$. The probability that at least one link remains operational is $1 - P(\text{both fail}) = 1 - 0.001 = 0.999$ (99.9% link availability).*
