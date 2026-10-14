# BTCL Assistant Manager (Technical) — Complete MCQ Theory Notes
> **A Comprehensive, Easy-to-Understand Theory Guide (GeeksforGeeks Style)**  
> **Target Exam:** BTCL Assistant Manager (Technical / Telecom / IT)  
> **Source Digest:** Based on all 20 Topics & 400 MCQs from `Assistant-manager-technical-mcq-gemini-digest.md`

---

## Table of Contents
1. [Topic 01: Technical Topics related to Cellular Communications](#topic-01-technical-topics-related-to-cellular-communications)
2. [Topic 02: Telecom Basics (PCM, E1, Erlang, Switching, SDH/PDH)](#topic-02-telecom-basics)
3. [Topic 03: Radio Communication Basics (Fading, Antennas, Propagation)](#topic-03-radio-communication-basics)
4. [Topic 04: Basic Concepts of Cellular Networks (Frequency Reuse, Cell Planning)](#topic-04-basic-concepts-of-cellular-networks)
5. [Topic 05: Mobile Core and Backhaul Architectures (IP-RAN, Sync, Interfaces)](#topic-05-mobile-core-and-backhaul-architectures)
6. [Topic 06: Packet-Switched Mobile Networks (GPRS, EDGE, 3G PS Core)](#topic-06-packet-switched-mobile-networks)
7. [Topic 07: Network Function Virtualization (NFV) in Cellular Systems](#topic-07-network-function-virtualization-nfv-in-cellular-systems)
8. [Topic 08: Cloud RAN (C-RAN) and Open RAN (O-RAN)](#topic-08-cloud-ran-c-ran-and-open-ran-o-ran)
9. [Topic 09: 5G Network Slicing (S-NSSAI, SST, NSSF)](#topic-09-5g-network-slicing)
10. [Topic 10: Packet Switching and Call Control (SIP, Delays, RTP)](#topic-10-packet-switching-and-call-control)
11. [Topic 11: Evolution from Circuit Switching to Packet Core (EPC & 5GC SBA)](#topic-11-evolution-from-circuit-switching-to-packet-core-epc--5gc)
12. [Topic 12: Call Flow, Session Management, and Mobility Control](#topic-12-call-flow-session-management-and-mobility-control)
13. [Topic 13: IMS Architecture for Voice and Multimedia Switching (VoLTE/VoNR)](#topic-13-ims-architecture-for-voice-and-multimedia-switching)
14. [Topic 14: Mobile User Data Management & Authentication (IMSI, AKA, Security)](#topic-14-mobile-user-data-management--authentication)
15. [Topic 15: HLR, HSS, and Registry Systems (UDM, EIR, MNP)](#topic-15-hlr-hss-and-registry-systems-for-mobile-communication)
16. [Topic 16: Power System for Telecom (-48V DC, Rectifiers, Batteries, UPS)](#topic-16-power-system-for-telecom)
17. [Topic 17: Scripting for Simulation, Modeling, and Configuration (Python, NS-3, Linux)](#topic-17-scripting-for-simulation-modeling-and-configuration-of-cellular-systems)
18. [Topic 18: Basic Knowledge about Telecom Industry of Bangladesh](#topic-18-basic-knowledge-about-telecom-industry-of-bangladesh)
19. [Topic 19: Professional Communication Skills for Engineers](#topic-19-communication-skill-related-topic)
20. [Topic 20: Quantitative & Analytical Aptitude Formulas and Shortcuts](#topic-20-aptitude-related-topic)

---

## Topic 01: Technical Topics related to Cellular Communications

### 1. Evolution of Cellular Generations (1G to 5G)
Each generation brought a revolution in speed, multiple access, and network architecture:

| Generation | Primary Service | Multiple Access | Modulation Scheme | Key Features / Notes |
| :--- | :--- | :--- | :--- | :--- |
| **1G** (1980s) | Analog Voice | **FDMA** | FM (Analog) | AMPS (USA), TACS (UK), NMT. Dedicated frequency per call. |
| **2G** (1990s) | Digital Voice + SMS | **TDMA / CDMA** | **GMSK** (GSM) | GSM (8 time slots per carrier), cdmaOne (IS-95). Digital security. |
| **2.5G / 2.75G** | Packet Data | TDMA | GMSK / 8-PSK | GPRS (up to 115 kbps), EDGE (8-PSK, 3x faster, up to 384 kbps). |
| **3G** (2000s) | Mobile Broadband | **CDMA (WCDMA)** | QPSK, 16-QAM | UMTS (3.84 Mcps chip rate, 5 MHz channel), CDMA2000 1x (1.2288 Mcps). |
| **4G** (2010s) | All-IP Ultra-Broadband | **OFDMA** (DL) / **SC-FDMA** (UL) | QPSK to 256-QAM | LTE / LTE-Advanced. All-IP packet network. No circuit-switching. |
| **5G** (2020s) | eMBB, URLLC, mMTC | **OFDMA** with scalable numerology | Up to 256-QAM / 1024-QAM | Massive MIMO, Beamforming, Network Slicing, Service-Based Architecture. |

---

### 2. Digital Modulation in GSM: GMSK
- **What is GMSK?** Gaussian Minimum Shift Keying is a type of continuous-phase frequency shift keying (CPFSK).
- **Why GMSK in GSM?**
  1. **Constant Envelope:** The signal amplitude remains constant. This means base station and mobile power amplifiers can operate in the non-linear, high-efficiency region (**Class-C amplifiers**) without distorting the signal or wasting battery.
  2. **Gaussian Filter ($BT = 0.3$):** Pre-filtering the digital bits with a Gaussian filter rounds the phase transitions, suppressing side-lobes and preventing interference with adjacent radio channels.

---

### 3. WCDMA (3G UMTS) Fundamentals
- **Nominal Channel Bandwidth:** $5\text{ MHz}$.
- **Standard Chip Rate:** **$3.84\text{ Mcps}$** (Mega chips per second).
  - *Comparison:* In American cdmaOne / CDMA2000, the chip rate is $1.2288\text{ Mcps}$ in a $1.25\text{ MHz}$ channel.
- **Spreading Codes:** User data bits are multiplied by a high-rate pseudo-random code (OVSF codes for channelization and Gold codes for scrambling).

---

### 4. 4G LTE Air Interface Structure
LTE uses different transmission techniques for Downlink (DL) and Uplink (UL):

1. **Downlink: OFDMA (Orthogonal Frequency Division Multiple Access)**
   - Transmits thousands of closely spaced orthogonal subcarriers.
   - Immune to multipath fading and inter-symbol interference (ISI).
2. **Uplink: SC-FDMA (Single-Carrier Frequency Division Multiple Access / DFT-spread OFDM)**
   - **Why?** OFDMA produces high Peak-to-Average Power Ratio (PAPR), requiring expensive and battery-draining linear amplifiers.
   - SC-FDMA has a much **lower PAPR**, which saves smartphone battery life and reduces handset power amplifier cost.

#### LTE Frame and Resource Grid Numbers (Must Remember!)
- **LTE Radio Frame Duration:** $10\text{ ms}$.
- **Subframe Duration:** $1.0\text{ ms}$ (= 1 Transmission Time Interval, TTI). Each frame has 10 subframes.
- **Time Slot Duration:** $0.5\text{ ms}$. Each subframe has 2 slots.
- **Subcarrier Spacing (SCS):** Fixed at **$15\text{ kHz}$**. (A $7.5\text{ kHz}$ option exists only for MBSFN broadcast).
- **Resource Block (RB):**
  - Frequency dimension: 12 subcarriers ($12 \times 15\text{ kHz} = 180\text{ kHz}$).
  - Time dimension: 1 slot ($0.5\text{ ms}$).
  - Number of OFDM symbols per slot:
    - **Normal Cyclic Prefix (CP):** **7 symbols** per slot (14 symbols per subframe).
    - **Extended Cyclic Prefix:** **6 symbols** per slot (12 symbols per subframe, used for large cells / high delay spread).
- **Resource Element (RE):** The smallest physical unit = 1 subcarrier $\times$ 1 OFDM symbol.
- **Physical Resource Block (PRB) Pair:** The minimum allocatable unit scheduled by the MAC scheduler over 1 ms ($12 \text{ subcarriers} \times 14 \text{ symbols} = 168 \text{ REs}$).
- **Maximum Channel Bandwidth (Single Carrier):** **$20\text{ MHz}$** (contains 100 Resource Blocks). Carrier Aggregation (CA) can combine up to 5 carriers to reach $100\text{ MHz}$.

---

### 5. Cyclic Prefix (CP)
- **What is it?** A copy of the end of an OFDM symbol placed at the front of the symbol.
- **Purpose:**
  1. Completely eliminates **Inter-Symbol Interference (ISI)** caused by multipath delay spread.
  2. Converts linear channel convolution into circular convolution, preserving the **orthogonality** of subcarriers so they don't interfere with each other.

---

### 6. 5G New Radio (NR) Numerology & Scalable Subcarrier Spacing
Unlike LTE's fixed $15\text{ kHz}$, 5G NR supports flexible subcarrier spacing defined by the parameter $\mu$ (mu):

$$\Delta f = 15 \times 2^\mu \text{ kHz}$$

| $\mu$ | Subcarrier Spacing ($\Delta f$) | Slot Duration | Standard Use Case |
| :--- | :--- | :--- | :--- |
| **0** | $15\text{ kHz}$ | $1.0\text{ ms}$ | Sub-3 GHz (FDD coverage) |
| **1** | $30\text{ kHz}$ | $0.5\text{ ms}$ | 3.5 GHz C-Band (TDD eMBB) |
| **2** | $60\text{ kHz}$ | $0.25\text{ ms}$ | Sub-6 GHz and mmWave |
| **3** | $120\text{ kHz}$ | $0.125\text{ ms}$ | mmWave (FR2 high throughput) |
| **4** | $240\text{ kHz}$ | $0.0625\text{ ms}$ | mmWave Synchronization (SSB) |

---

### 7. 5G Frequency Ranges (FR1 vs FR2)
- **FR1 (Sub-7 GHz):** $410\text{ MHz}$ to $7.125\text{ GHz}$ (often called Sub-6 GHz). Maximum single carrier bandwidth = **$100\text{ MHz}$**.
- **FR2 (Millimeter Wave / mmWave):** $24.25\text{ GHz}$ to $52.6\text{ GHz}$ (extended to $71\text{ GHz}$ in Rel-17). Maximum single carrier bandwidth = **$400\text{ MHz}$**.

---

### 8. Handover Mechanisms (Hard vs Soft Handover)
- **Hard Handover ("Break-Before-Make"):**
  - The mobile terminal disconnects from the old base station before connecting to the new one.
  - Used in: **GSM (2G)** and **LTE (4G) / 5G NR**.
- **Soft Handover ("Make-Before-Break"):**
  - The mobile connects to the new base station *while still connected* to the old base station.
  - Both base stations transmit/receive simultaneously on the same frequency.
  - Used in: **3G UMTS (WCDMA)**.
- **Softer Handover:**
  - Handover between two different *sectors of the same base station (NodeB)*.
- **Why does 4G LTE NOT support soft handover?**
  - LTE removed the centralized Radio Network Controller (RNC). The LTE architecture is "flat". Scheduling and Hybrid ARQ (HARQ) are done independently inside each **eNodeB**. Macro-diversity combining across different eNodeBs is impractical without a central controller, so LTE strictly uses hard handover.

---

### 9. Massive MIMO & 3D Beamforming
- **Massive MIMO:** Uses large antenna arrays (e.g., 32T32R, 64T64R) at the base station.
- **3D Digital Beamforming:** Instead of broadcasting power over the entire sector, the base station adjusts the phase and amplitude of signals to form narrow, steerable beams directed straight at active users in both horizontal (azimuth) and vertical (elevation) planes. This increases received signal power and dramatically cuts interference.

---

### 10. Duplexing Schemes (FDD vs TDD)
- **FDD (Frequency Division Duplex):**
  - Uses two separate, paired frequency bands: one for Uplink (UL) and one for Downlink (DL), separated by a duplex gap.
  - Both UL and DL transmit simultaneously. Ideal for symmetric voice traffic.
- **TDD (Time Division Duplex):**
  - Uses a single frequency band.
  - Alternates UL and DL in different time slots. Ideal for asymmetric traffic (e.g., streaming video where DL traffic >> UL traffic).

---

### 11. Cell Synchronization & Physical Cell ID (PCI)
When a mobile phone turns on, it performs cell search using two signals:
1. **PSS (Primary Synchronization Signal):** Gives 5 ms slot boundary timing and physical layer sub-ID ($N_{ID}^{(2)} \in \{0, 1, 2\}$).
2. **SSS (Secondary Synchronization Signal):** Gives 10 ms radio frame timing and cell group ID ($N_{ID}^{(1)} \in \{0, 1, \dots, 167\}$).
3. **PCI Formula:**
   $$\text{PCI} = 3 \times N_{ID}^{(1)} + N_{ID}^{(2)}$$
   - Total number of unique PCIs in LTE = $3 \times 168 = \mathbf{504}$. (In 5G NR, it is doubled to **1008**).

---

### 12. Modulation Order & Spectral Efficiency
Number of bits transmitted per modulation symbol = $\log_2(M)$:
- **QPSK ($M=4$):** $\log_2(4) = 2\text{ bits/symbol}$.
- **16-QAM ($M=16$):** $\log_2(16) = 4\text{ bits/symbol}$.
- **64-QAM ($M=64$):** $\log_2(64) = 6\text{ bits/symbol}$.
- **256-QAM ($M=256$):** $\log_2(256) = 8\text{ bits/symbol}$.
- **Advantage of 256-QAM over 64-QAM:**
  $$\frac{8 - 6}{6} = \frac{2}{6} = 33.33\% \text{ increase in peak data rate}.$$

---

### 13. 3GPP Release 15: 5G NSA vs SA
- **Non-Standalone (NSA - Option 3x):** 5G NR radio is anchored to an existing 4G LTE EPC core. Quickest way for operators to roll out 5G data.
- **Standalone (SA - Option 2):** 5G NR radio connects directly to the new 5G Core (5GC). Unlocks full 5G capabilities (Network Slicing, ultra-low latency).

---

## Topic 02: Telecom Basics

### 1. Nyquist Sampling Theorem & PCM Voice Channel
- **Nyquist Rate Formula:**
  $$f_s \ge 2 \times f_{\max}$$
- **Telephone Voice Bandwidth:** Standard telephone voice is band-limited between $300\text{ Hz}$ and $3400\text{ Hz}$ (nominally considered $4\text{ kHz}$).
- **Minimum Sampling Rate:**
  $$f_s = 2 \times 4000\text{ Hz} = 8,000\text{ samples/second}$$
  - Time between samples ($T_s$) = $1 / 8000 = 125\ \mu\text{s}$.
- **DS0 (Digital Signal 0) Bit Rate:**
  - Each sample is quantized into **8 bits** using Pulse Code Modulation (PCM).
  - Bit rate = $8,000\text{ samples/s} \times 8\text{ bits/sample} = \mathbf{64\text{ kbps}}$.
  - A 64 kbps channel is the fundamental building block of digital telephony, called **DS0**.

---

### 2. Logarithmic Companding: A-Law vs $\mu$-Law
Quantizing voice uniformly causes high quantization noise for quiet voices. **Companding (Compressing + Expanding)** uses smaller quantization steps for weak signals and larger steps for loud signals:
- **A-Law ($A = 87.6$):** Standardized by ITU-T G.711. Used in **Europe, Bangladesh, and most of the world**.
- **$\mu$-Law ($\mu = 255$):** Used primarily in **North America and Japan**.

---

### 3. Transmission Hierarchies: E1 vs T1
In digital telecommunications, channels are multiplexed into standardized frames:

| Parameter | European E1 System | North American T1 System |
| :--- | :--- | :--- |
| **Gross Bit Rate** | **$2.048\text{ Mbps}$** | **$1.544\text{ Mbps}$** |
| **Total Channels (Time Slots)** | **32 time slots** (TS0 to TS31) | 24 channels |
| **Frame Duration** | $125\ \mu\text{s}$ ($8,000\text{ frames/sec}$) | $125\ \mu\text{s}$ |
| **Bits per Time Slot** | 8 bits | 8 bits |
| **Bits per Frame** | $32 \times 8 = 256\text{ bits}$ | $24 \times 8 + 1\text{ framing bit} = 193\text{ bits}$ |
| **Dedicated Time Slots** | **TS0:** Frame Alignment & Sync (FAW/CRC4)<br>**TS16:** Common Channel Signaling (SS7/CAS) | Bit robbing / out-of-band |
| **User Voice Traffic Channels** | **30 voice channels** (TS1-TS15, TS17-TS31) | 24 channels |

---

### 4. Channel Capacity Theorems

#### A. Nyquist Capacity Formula (Noiseless Channel)
For a channel with bandwidth $B$ and $M$ discrete signal voltage levels:
$$C = 2B \log_2(M) \text{ bps}$$
- *Example:* Bandwidth $B = 4\text{ kHz}$, Signal levels $M = 16$:
  $$C = 2 \times 4000 \times \log_2(16) = 8000 \times 4 = 32,000\text{ bps} = 32\text{ kbps}.$$

#### B. Shannon Capacity Theorem (Noisy AWGN Channel)
Calculates the maximum theoretical error-free data rate over an Additive White Gaussian Noise channel:
$$C = B \log_2(1 + \text{SNR}) \text{ bps}$$
- *Note:* $\text{SNR}$ must be a linear power ratio (not in dB).
- *Example:* Bandwidth $B = 3\text{ kHz}$, $\text{SNR} = 31$ (which is $\approx 15\text{ dB}$):
  $$C = 3000 \times \log_2(1 + 31) = 3000 \times \log_2(32) = 3000 \times 5 = 15,000\text{ bps} = 15\text{ kbps}.$$

---

### 5. Decibel Power Calculations (dB, dBm, Watts)
Telecom engineers measure power logarithmically:
- **dBm Definition:** Power referenced to 1 milliwatt ($1\text{ mW}$):
  $$P(\text{dBm}) = 10 \log_{10}\left(\frac{P}{1\text{ mW}}\right)$$
- **Key Reference Points:**
  - $1\text{ mW} = 0\text{ dBm}$
  - $10\text{ mW} = 10\text{ dBm}$
  - $100\text{ mW} = 20\text{ dBm}$
  - $1\text{ W} = 1,000\text{ mW} = 30\text{ dBm}$
  - $10\text{ W} = 10,000\text{ mW} = 10 \log_{10}(10^4) = \mathbf{40\text{ dBm}}$
  - Adding $+3\text{ dB}$ doubles power; subtracting $-3\text{ dB}$ halves power.

---

### 6. Traffic Engineering & Erlang Formulas
- **Erlang Definition:** A dimensionless unit of telecommunications traffic intensity.
  - **$1\text{ Erlang}$** = Continuous occupancy of 1 voice channel for 1 full hour ($3,600\text{ call-seconds}$ or $60\text{ call-minutes}$).
- **Traffic Intensity Formula:**
  $$A = \lambda \times H$$
  - $\lambda$ = call arrival rate (calls per hour).
  - $H$ = average holding duration per call (in hours).
  - *Example:* 1,200 calls during the busy hour, each call lasting 3 minutes:
    $$H = \frac{3}{60} = 0.05\text{ hours} \implies A = 1200 \times 0.05 = \mathbf{60\text{ Erlangs}}.$$
- **Erlang-B vs Erlang-C:**
  - **Erlang-B (Blocked Calls Cleared - BCC):** Assumes calls that find all channels busy are **immediately dropped/lost** (no queuing). Used to calculate how many telephone trunks/circuits are needed.
  - **Erlang-C (Blocked Calls Delayed - BCD):** Assumes blocked calls wait in a **queue (FIFO)** until a channel becomes free. Used for call centers and packet buffers.
- **Grade of Service (GoS):** The probability that a call will be blocked or delayed during the busy hour (e.g., $\text{GoS} = 0.01$ means 1% of calls are blocked).

---

### 7. Circuit Switching vs Packet Switching
- **Circuit Switching:** A dedicated physical circuit is set up end-to-end between caller and receiver before communication begins. Guaranteed bandwidth, fixed constant delay, zero jitter, but inefficient resource utilization.
- **Packet Switching:** Data is divided into discrete packets. Packets share transmission lines dynamically using **statistical multiplexing**. Efficient line utilization, but variable latency and potential packet loss.

---

### 8. Optical Transmission & Digital Hierarchies
- **SDH (Synchronous Digital Hierarchy):**
  - **STM-1 (Synchronous Transport Module 1):** Fundamental SDH transmission rate = **$155.52\text{ Mbps}$**.
  - $\text{STM-4} = 4 \times 155.52 = 622.08\text{ Mbps}$.
  - $\text{STM-16} = 16 \times 155.52 \approx 2.5\text{ Gbps}$ ($2488.32\text{ Mbps}$).
  - $\text{STM-64} \approx 10\text{ Gbps}$ ($9953.28\text{ Mbps}$).
- **PDH (Plesiochronous Digital Hierarchy) & Bit Stuffing:** "Plesiochronous" means *almost* synchronous. Network nodes run on separate, independent clock oscillators. Because clocks drift slightly, **bit stuffing (justification)** is used to align bit streams before multiplexing.
- **Optical Fiber Windows & Attenuation:**
  - **1550 nm Window (C-Band):** Lowest theoretical attenuation in standard single-mode silica glass (ITU-T G.652) $\approx \mathbf{0.2\text{ dB/km}}$. Used for long-haul DWDM and core telecom links.
  - **1310 nm Window:** Zero chromatic dispersion window ($pprox 0.35\text{ dB/km}$).
- **Chromatic Dispersion:** Light of slightly different wavelengths travels at slightly different speeds inside the fiber glass, causing optical pulses to spread out in time and limit transmission distance.

---

### 9. Signaling System No. 7 (SS7)
SS7 is the global out-of-band signaling network that controls telephone call setup, tear-down, billing, and roaming:
- **ISUP (ISDN User Part):** Sets up, manages, and tears down circuit-switched telephone calls/trunks.
- **MAP (Mobile Application Part):** Handles mobile-specific queries: location updates, roaming, SMS delivery, and subscriber authentication between MSC/VLR and HLR.
- **TCAP (Transaction Capabilities Application Part):** Handles non-circuit-related database transactions (queries to 800-numbers, HLR lookups).
- **MTP (Message Transfer Part 1, 2, 3):** Provides reliable physical, data link, and routing layers for SS7 signaling messages.

---

## Topic 03: Radio Communication Basics

### 1. Free Space Propagation & Friis Transmission Equation
In unobstructed free space, radio waves spread out spherically:
$$P_r = P_t G_t G_r \left(\frac{\lambda}{4\pi d}\right)^2$$
- Received power ($P_r$) is **inversely proportional to the square of the distance ($1/d^2$)**.
- In terrestrial mobile environments (with terrain and ground reflection), power drops faster, typically as $1/d^3$ to $1/d^4$.

### 2. Free Space Path Loss (FSPL) Formula
When distance $d$ is in **kilometers (km)** and frequency $f$ is in **megahertz (MHz)**:
$$\text{FSPL (dB)} = 20\log_{10}(d) + 20\log_{10}(f) + 32.44$$
- *Rule of thumb:* Doubling either the distance or the frequency adds **$+6\text{ dB}$** of path loss.

---

### 3. Three Fundamental Radio Propagation Mechanisms
1. **Reflection:** Occurs when a radio wave hits an object whose dimensions are **much larger than the wavelength** $\lambda$ (e.g., Earth's surface, buildings, walls).
2. **Diffraction:** Occurs when the radio wave path is obstructed by a sharp edge or corner (knife-edge obstacle), bending waves into the shadowed region behind the obstacle.
3. **Scattering:** Occurs when waves impinge upon objects whose dimensions are **comparable to or smaller than $\lambda$** (e.g., foliage, lamp posts, rain droplets), scattering energy in all directions.

---

### 4. Small-Scale Multipath Fading Distributions
When radio signals bounce off multiple buildings and arrive via multiple paths:
- **Rayleigh Fading:** Occurs when there is **NO dominant Line-of-Sight (LOS)** path between transmitter and receiver (diffuse scattered multipath only). Common in dense urban non-line-of-sight environments.
- **Rician Fading:** Occurs when there is a **strong dominant Line-of-Sight (LOS)** component plus scattered multipath waves.
- **Rician $K$-Factor:** The ratio of power in the dominant LOS path to the power in the scattered multipath components:
  $$K = \frac{P_{\text{LOS}}}{P_{\text{scattered}}}$$
  - When $K = 0$ ($-\infty\text{ dB}$), Rician fading turns into Rayleigh fading.

---

### 5. Microwave Path Design & Fresnel Zones
- **Fresnel Zone:** An elliptical volume between transmitter and receiver where wave reflections can reinforce or cancel the direct signal.
- **Fresnel Clearance Rule:** In point-to-point microwave engineering, at least **60% of the first Fresnel zone radius ($0.6 F_1$)** must remain completely free of any terrain, trees, or building obstructions to guarantee free-space transmission without diffraction loss.

---

### 6. Antenna Fundamentals
- **Half-Wave Dipole Antenna Gain:** Directivity over an ideal isotropic radiator = **$2.15\text{ dBi}$** ($0\text{ dBd}$).
  $$G(\text{dBi}) = G(\text{dBd}) + 2.15$$
- **Half-Power Beamwidth (HPBW):** The angular span between the two points on the radiation pattern where power drops by half (**$-3\text{ dB}$**) relative to the main beam peak.
- **VSWR (Voltage Standing Wave Ratio):**
  $$\text{VSWR} = \frac{1 + |\Gamma|}{1 - |\Gamma|}$$
  - $\Gamma$ = reflection coefficient magnitude.
  - A VSWR of **1.0:1** indicates a perfect impedance match ($|\Gamma| = 0$, Return Loss = $\infty\text{ dB}$, zero reflected power).
  - If $|\Gamma| = 0.2$:
    $$\text{VSWR} = \frac{1 + 0.2}{1 - 0.2} = \frac{1.2}{0.8} = \mathbf{1.5:1}.$$
- **Antenna Downtilt:**
  - **Mechanical Downtilt:** Physically tilts the antenna mounting bracket downward. Distorts the horizontal radiation pattern (creates a butterfly pattern at the sides).
  - **Electrical Downtilt:** Changes the phase of the RF signal fed to each antenna element inside the array. Tilts the beam uniformly in all horizontal directions without deforming the beam pattern.
- **Cross-Polarization ($\pm 45^\circ$ Dual-Slant):** Modern cellular antennas use two orthogonal radiators tilted at $+45^\circ$ and $-45^\circ$. This provides polarization diversity against multipath fading inside one compact radome.

---

### 7. Doppler Effect & Channel Dynamics
When a mobile terminal moves at speed $v$ relative to a base station transmitting at frequency $f$ (wavelength $\lambda$):
- **Doppler Shift Formula:**
  $$f_d = \frac{v}{\lambda} \cos(\theta)$$
  - *Example:* Vehicle moving directly toward tower ($	heta = 0^\circ$) at $30\text{ m/s}$ ($108\text{ km/h}$) with $f = 900\text{ MHz}$ ($\lambda = 0.333\text{ m}$):
    $$f_d = \frac{30}{0.333} = \mathbf{90\text{ Hz}}.$$
- **Coherence Time ($T_c$):** The time duration over which the wireless channel characteristics remain unchanged. Inversely proportional to Doppler spread:
  $$T_c \approx \frac{1}{f_m}$$
  - Fast moving vehicle $\implies$ Large Doppler spread $\implies$ Small coherence time $\implies$ **Fast fading**.
- **Coherence Bandwidth ($B_c$):** The frequency range over which all frequency components experience equal fading. Inversely proportional to RMS multipath delay spread ($\sigma_\tau$):
  $$B_c \approx \frac{1}{5\sigma_\tau}$$
  - If signal bandwidth $B_s > B_c$, different frequencies fade differently $\implies$ **Frequency-selective fading**.
  - If $B_s < B_c$, all frequencies fade together $\implies$ **Flat fading**.

---

### 8. Atmospheric & Environmental Effects
- **Radio Horizon Formula:** Because atmospheric density decreases with altitude, radio rays curve slightly downward. Using the standard $4/3$ effective Earth radius model:
  $$d(\text{km}) \approx 4.12 \sqrt{h\text{ [meters]}}$$
- **Tropospheric Ducting:** Occurs during temperature inversions (warm dry air trapping cool moist air). The steep vertical gradient of refractive index traps VHF/UHF waves and bends them along the Earth's curvature, carrying signals hundreds of kilometers beyond the normal horizon.
- **Rain Attenuation:** Raindrops absorb and scatter microwave energy when drop sizes ($1-5\text{ mm}$) become comparable to wavelength. Negligible below 5 GHz, but becomes severe **above 10 GHz** (severely impacts 18 GHz, 23 GHz, and 80 GHz E-band mobile backhaul).
- **Shadowing (Slow Fading):** Caused by large obstacles (hills, tall buildings). The local mean received power fluctuates slowly over distances of tens of meters, modeled accurately by a **Log-Normal distribution** (Gaussian in dB).

---

## Topic 04: Basic Concept of Cellular Networks

### 1. The Cellular Concept & Frequency Reuse
- **Why Cells?** Instead of using one high-power transmitter to cover an entire city (which exhausts limited radio frequencies), cellular engineering divides the area into many small hexagonal cells with low-power transmitters.
- **Frequency Reuse:** Frequencies allocated to one cell can be reused in another cell located far enough away so that co-channel interference is negligible. This multiplies total network capacity without requiring more spectrum.

---

### 2. Geometry of Hexagonal Cells & Cluster Size
A cluster is a group of $N$ contiguous cells that together use the entire set of available radio frequencies:
$$N = i^2 + ij + j^2$$
where $i$ and $j$ are non-negative integers (shift parameters).
- Possible valid cluster sizes: $N = 1, 3, 4, 7, 9, 12, 13, 19, 21, \dots$
- To find nearest co-channel cells: Move $i$ cells along any hexagon face, turn $60^\circ$ counter-clockwise, and move $j$ cells.

---

### 3. Co-Channel Reuse Ratio ($Q$) & Interference
- **Co-Channel Cells:** Cells that use the exact same radio frequencies.
- **Co-Channel Reuse Ratio ($Q$):**
  $$Q = \frac{D}{R} = \sqrt{3N}$$
  - $D$ = distance between centers of nearest co-channel cells.
  - $R$ = cell radius.
  - For $N = 7$:
    $$Q = \sqrt{3 \times 7} = \sqrt{21} \approx \mathbf{4.58}.$$
- **Signal-to-Interference Ratio ($S/I$):**
  Assuming hexagonal geometry, a center cell receives interference from **6 first-tier co-channel cells**. With path loss exponent $n$:
  $$\frac{S}{I} = \frac{R^{-n}}{6 \times D^{-n}} = \frac{Q^n}{6} = \frac{(\sqrt{3N})^n}{6}$$
  - For $N = 7$ and $n = 4$:
    $$\frac{S}{I} = \frac{(4.58)^4}{6} = \frac{441}{6} = 73.5 \implies 10\log_{10}(73.5) \approx \mathbf{18.7\text{ dB}}.$$
  - This exceeds the traditional GSM voice target requirement of $18\text{ dB}$.

---

### 4. Types of Interference
1. **Co-Channel Interference (CCI):** Caused by cells using the **exact same frequency**. Reduced by increasing cluster size $N$ or using cell sectoring.
2. **Adjacent Channel Interference (ACI):** Caused by signals transmitted in **immediately adjacent frequency bands** spilling into the receiver due to imperfect receiver bandpass filters. Controlled by careful channel assignment (never assigning adjacent channels to the same cell site).

---

### 5. Techniques to Expand Cellular Capacity
1. **Cell Sectoring:**
   - Replaces an omnidirectional antenna with directional sector antennas (typically **three $120^\circ$ sectors** or six $60^\circ$ sectors).
   - In a $120^\circ$ 3-sector cell, the mobile receives interference from only **2 first-tier co-channel cells instead of 6**. This significantly increases $S/I$, allowing smaller cluster sizes ($N$) and greater channel capacity.
2. **Cell Splitting:**
   - Subdividing congested, heavily loaded macrocells into smaller microcells with reduced antenna heights and lower transmitter power.
   - Increases the number of base stations per square kilometer, multiplying frequency reuse.
3. **Microcells and Small Cells / Femtocells:**
   - Deployed indoors or at street level to handle hotspots and offload traffic from macrocells.

---

### 6. Handover Criteria & Margin
- Handover occurs when a mobile moves from one cell to another.
- **Hysteresis Margin:** Handover is triggered only when the new cell's signal strength exceeds the current cell by a predetermined margin:
  $$P_{\text{new}} > P_{\text{current}} + \Delta_{\text{hysteresis}}$$
- Prevents the **"Ping-Pong effect"** (rapid, repetitive handover back and forth when a mobile travels along a cell boundary).

---

### 7. Near-Far Problem & Fast Power Control in CDMA
- **The Problem:** In CDMA, all users transmit on the same frequency at the same time. If a user near the base station transmits with the same power as a user far away, the near user's strong signal will completely drown out the far user's weak signal at the base station.
- **Solution:** Strict, high-speed closed-loop **Power Control** (e.g., $1500\text{ times/second}$ in WCDMA). The base station adjusts each mobile's transmit power so that signals from all mobiles arrive at the base station with equal power.

---

## Topic 05: Mobile Core and Backhaul Architectures

### 1. Cellular Network Transport Architecture Overview
A cellular network consists of three transport segments:
1. **Fronthaul:** Connects the antenna/Radio Unit (RU / RRH) to the Distributed Unit (DU) or Baseband Unit (BBU).
2. **Midhaul:** Connects the Distributed Unit (DU) to the Central Unit (CU) over the **F1 interface**.
3. **Backhaul:** Connects the Base Station site (eNodeB / gNodeB / BBU hotel) to the **Core Network** (EPC in 4G, 5GC in 5G).

```
[Antenna / RU] --- (Fronthaul: eCPRI) ---> [DU] --- (Midhaul: F1) ---> [CU / eNB] --- (Backhaul: IP-RAN) ---> [Core Network: EPC / 5GC]
```

---

### 2. 4G LTE Core Interfaces & Protocols
LTE simplified the radio access and core network by eliminating legacy controllers:
- **S1-MME (S1-C):**
  - Connects **eNodeB** to the **MME** (Mobility Management Entity).
  - Used strictly for **Control Plane** signaling (Attach, Tracking Area Update, Paging, Handover control).
  - **Transport Protocol:** **SCTP (Stream Control Transmission Protocol)** over IP. SCTP provides multi-streaming and multi-homing for ultra-reliable signaling delivery.
- **S1-U:**
  - Connects **eNodeB** to the **Serving Gateway (SGW)**.
  - Used strictly for **User Plane** traffic (subscriber internet data).
  - **Transport Protocol:** **GTP-U (GPRS Tunneling Protocol User Plane)** encapsulated in **UDP port 2152**.
- **X2 Interface:**
  - Directly interconnects neighboring **eNodeBs**.
  - **X2-C (Control):** Fast inter-cell handover (without involving core network), Inter-Cell Interference Coordination (ICIC), and Dual Connectivity. Uses **SCTP**.
  - **X2-U (User):** Data forwarding during handover to prevent packet loss. Uses **GTP-U**.

---

### 3. Modern Mobile Backhaul: IP-RAN & MPLS
- Legacy mobile networks used TDM (E1/T1 circuits) and ATM.
- Modern backhaul is entirely **IP-RAN (IP Radio Access Network)**:
  - Built on **Carrier Ethernet** and **IP/MPLS (Multiprotocol Label Switching)** over fiber-optic DWDM.
  - **Segment Routing (SR-MPLS / SRv6):** Eliminates complex legacy protocols like LDP and RSVP-TE. It encodes routing paths directly inside packet headers as an ordered list of instructions (segments), dramatically simplifying backhaul configuration.
  - **Ethernet Services (MEF Standards):**
    - **E-Line:** Point-to-point Ethernet virtual private line (ideal for cell site backhaul).
    - **E-LAN:** Multipoint-to-multipoint transparent LAN.
    - **E-Tree:** Point-to-multipoint (hub-and-spoke).

---

### 4. Clock & Phase Synchronization in Packet Backhaul
Wireless base stations need precise synchronization to prevent interference and enable handovers:
1. **SyncE (Synchronous Ethernet - ITU-T G.8261 / G.8262):**
   - Operates at the **Physical Layer (Layer 1)**.
   - Delivers accurate **frequency (clock speed)** synchronization across Ethernet links, mimicking traditional TDM clocking. It cannot provide time-of-day or phase alignment.
2. **IEEE 1588v2 PTP (Precision Time Protocol):**
   - Operates at the **Packet Layer (Layer 2 / Layer 3)**.
   - Uses timestamped packet exchange to deliver **sub-microsecond phase and Time-of-Day (ToD)** alignment across packet networks. Mandatory for TDD-LTE and 5G NR to prevent cross-slot interference without needing expensive GPS antennas at every tower.

---

### 5. Microwave Backhaul & Adaptive Modulation
- Where fiber is difficult or expensive to lay, high-capacity digital microwave links provide backhaul (operating at $6\text{ GHz}$ to $42\text{ GHz}$, and $70/80\text{ GHz}$ E-Band for multi-gigabit short links).
- **Adaptive Modulation and Coding (AMC):**
  - In clear weather, the link operates at ultra-high modulation (e.g., **1024-QAM / 4096-QAM**) for maximum data capacity.
  - During heavy rain (rain fade), AMC dynamically and seamlessly steps down modulation (e.g., to 64-QAM, 16-QAM, or **QPSK**).
  - This prevents total link drop, keeping voice and critical control signaling alive.

---

### 6. Optical WDM in Transport Networks
- **CWDM (Coarse Wavelength Division Multiplexing):** Wide channel spacing of **$20\text{ nm}$**, uses low-cost uncooled lasers. Typically supports up to 16-18 wavelengths over short/metro distances.
- **DWDM (Dense Wavelength Division Multiplexing):** Very narrow channel spacing (typically **$0.8\text{ nm} / 100\text{ GHz}$** or $50\text{ GHz}$ grid). Supports 80 to 96+ optical channels per fiber strand over long-haul distances using optical amplifiers (EDFA).
- **Ethernet Ring Protection Switching (ERPS - ITU-T G.8032):** Provides carrier-grade fault recovery in optical Ethernet rings, restoring traffic in **$< 50\text{ ms}$** if a fiber cut occurs.

---

## Topic 06: Packet-Switched Mobile Networks

### 1. The Birth of Mobile Packet Data: GPRS & EDGE
- **GPRS (General Packet Radio Service - 2.5G):**
  - First packet-switched mobile data technology layered over GSM.
  - Eliminated the need for circuit-switched dial-up data.
  - Users are "always on", billed for volume of data transferred (Megabytes) rather than connection time.
- **GPRS Core Network Architecture:**
  - **SGSN (Serving GPRS Support Node):**
    - Connects to the Radio Access Network (via PCU in BSC).
    - Responsible for packet routing, mobility management, ciphering, and logical link management.
  - **GGSN (Gateway GPRS Support Node):**
    - Acts as the anchor and gateway to external Packet Data Networks (**PDN / Public Internet**).
    - Assigns dynamic IP addresses to mobile devices and acts as the mobile's default gateway.
- **EDGE (Enhanced Data rates for GSM Evolution - 2.75G):**
  - Upgraded the modulation from GMSK (1 bit/symbol) to **8-PSK (3 bits/symbol)**.
  - Enabled **3 times higher bit rates** (up to $384\text{ kbps}$) using existing GSM $200\text{ kHz}$ radio carriers without changing RF hardware.

---

### 2. Session Management: PDP Context & APN
- **PDP Context (Packet Data Protocol Context):**
  - A vital data structure maintained in the mobile phone (UE), SGSN, and GGSN.
  - Contains: Assigned IP address, IMSI, subscribed QoS parameters, tunnel identifiers (TEIDs), and APN.
- **APN (Access Point Name):**
  - A text string configured on the mobile that tells the core network which external gateway or service network to connect to (e.g., `"internet"`, `"ims"`, `"mms"`).

---

### 3. GTP Protocol (GPRS Tunneling Protocol)
User data packets (e.g., standard IP packets from a smartphone) are encapsulated inside GTP tunnels so they can be routed across the mobile network while the user moves:
- **GTP-C (Control Plane):** Used to create, update, and delete tunnel sessions between core nodes. Uses **UDP port 2123**.
- **GTP-U (User Plane):** Encapsulates and transports actual user IP packets across the mobile core. Uses **UDP port 2152**.

---

### 4. 4G LTE Evolved Packet System (EPS) Bearers
In 4G LTE, the packet session is represented as an **EPS Bearer** (a virtual data pipeline with defined QoS):
1. **Default EPS Bearer:**
   - Established automatically when the phone completes the **Initial Attach** procedure.
   - Remains active as long as the phone is connected.
   - Provides non-GBR (best-effort) internet connectivity and holds the mobile's IP address.
2. **Dedicated EPS Bearer:**
   - Established on-demand for specific high-priority applications (e.g., **VoLTE call**).
   - Linked to the Default Bearer and shares the same IP address.
   - Can provide **GBR (Guaranteed Bit Rate)** with strict packet delay budgets.
3. **Traffic Flow Template (TFT):**
   - A set of packet filters (source/destination IP, ports, protocol) that classifies outgoing packets and routes them into the correct bearer (Default vs Dedicated).

#### QCI (QoS Class Identifier) in LTE
A scalar number (1 to 9) that dictates how the network prioritizes packets:
- **QCI = 1:** Conversational Voice (VoLTE). GBR, Packet Delay Budget = **$100\text{ ms}$**, Packet Loss Rate = $10^{-2}$.
- **QCI = 5:** IMS Control Signaling (SIP). Non-GBR, Packet Delay Budget = **$100\text{ ms}$**, Packet Loss Rate = $10^{-6}$.
- **QCI = 9:** Default Best-Effort Internet browsing. Non-GBR, Delay Budget = **$300\text{ ms}$**, Loss Rate = $10^{-6}$.

---

### 5. Core Gateways Evolution
- **SGW (Serving Gateway):** Acts as the local mobility anchor for the user plane when the UE moves between eNodeBs.
- **PGW (Packet Data Network Gateway):** The perimeter gateway connecting to the outside internet. Performs UE IP address allocation, per-subscriber packet filtering, charging, and Policy and Charging Enforcement (PCEF).
- **S5/S8 Interface:** Connects SGW and PGW. S5 is used within the same operator network; S8 is used when roaming between different operator networks.

---

## Topic 07: Network Function Virtualization (NFV) in Cellular Systems

### 1. What is NFV and Why do we need it?
- **Traditional Telecom Problem:** Telecom networks were built using dedicated, expensive, proprietary hardware appliances (e.g., hardware MSC, SGSN, MME, SGSN boxes from specific vendors). Adding capacity took months, and upgrades required physical hardware replacement.
- **NFV Solution:** Developed by **ETSI (European Telecommunications Standards Institute)**. NFV decouples telecom network software from proprietary hardware, running telecom functions as software (Virtual Network Functions - VNFs) on standard **Commercial Off-The-Shelf (COTS)** x86 servers.

---

### 2. ETSI NFV Architectural Framework
The ETSI framework divides the system into three main working domains:

```
+-----------------------------------------------------------+
|          NFV MANO (Management and Orchestration)          |
|    [ NFVO (Orchestrator) ] <-> [ VNFM ] <-> [ VIM ]       |
+-----------------------------------------------------------+
      ^                                    ^
      |                                    |
+--------------------+            +-------------------------+
| VNFs (Virtual      |            | NFVI (Infrastructure)   |
| Network Functions) | <--------> | Compute / Storage / Net |
| [vMME] [vSGW] [vIMS|            | Hypervisors / COTS HW   |
+--------------------+            +-------------------------+
```

1. **NFVI (NFV Infrastructure):**
   - All physical hardware resources (COTS compute servers, storage arrays, network switches).
   - The virtualization layer (Type-1 Hypervisors like **KVM, VMware ESXi**, or container runtimes).
   - Virtual resources (Virtual Compute, Virtual Storage, Virtual Networks) allocated to VNFs.
2. **VNFs (Virtual Network Functions):**
   - The software implementations of telecom network functions (e.g., virtual MME, virtual HSS, virtual BNG, virtual IMS).
3. **NFV MANO (Management and Orchestration):**
   Composed of three specialized functional entities:
   - **NFVO (NFV Orchestrator):** Manages end-to-end lifecycle of Network Services across multiple VNFs and coordinates resource allocation with VIMs.
   - **VNFM (VNF Manager):** Responsible for the lifecycle management of individual VNF instances (**instantiation, configuration, scaling up/down, healing, and termination**).
   - **VIM (Virtualized Infrastructure Manager):** Directly controls and manages the physical and virtualized compute, network, and storage resources within a data center (e.g., **OpenStack**, VMware vSphere).

---

### 3. High-Performance Packet Processing in NFV
Telecom user-plane processing requires handling tens of millions of packets per second. Standard Linux kernel networking is too slow due to CPU interrupts and context switching:
1. **DPDK (Data Plane Development Kit):**
   - Bypasses the Linux kernel network stack.
   - Uses **Poll Mode Drivers (PMD)** and zero-copy user-space memory buffers, allowing VNFs to process packets directly from NIC memory at true physical wire speed.
2. **SR-IOV (Single Root I/O Virtualization):**
   - Allows a single physical PCIe network adapter to partition itself into multiple Virtual Functions (VFs).
   - Each virtual machine is given direct access to a physical NIC slice, completely bypassing the hypervisor's virtual switch (vSwitch) and achieving near bare-metal throughput and microsecond latency.

---

### 4. VNFs vs CNFs (Cloud-Native Network Functions)
- **VNF (Virtual Machine Based):** Runs inside a full virtual machine with its own guest operating system. Large footprint (Gigabytes), minutes to boot, heavy hypervisor overhead.
- **CNF (Container Based / Cloud-Native):** Runs inside lightweight Linux containers managed by **Kubernetes**. Containers share the host OS kernel, start up in milliseconds, consume minimal memory, and follow **microservices architecture** with declarative auto-scaling.

---

### 5. Service Function Chaining (SFC)
- Connecting virtual network functions in a specific sequential order to deliver a complete telecom service (e.g., traffic flows through `Firewall -> DPI -> PGW-U -> NAT`). Represented in ETSI NFV as a **VNF Forwarding Graph (VNFFG)**.

---

## Topic 08: Cloud Radio Access Networks (C-RAN) & Open Radio Access Networks (O-RAN)

### 1. Traditional C-RAN (Cloud / Centralized RAN)
- **Traditional Distributed RAN (D-RAN):** Every cell tower has both the radio antenna and the full Baseband Unit (BBU) sitting in a shelter at the base of the tower. High site rental, air-conditioning power, and maintenance costs.
- **C-RAN Concept:** Decouples the radio components:
  - **RRH (Remote Radio Head):** Mounted up on the antenna mast.
  - **BBU Pool (Centralized BBU):** BBUs from dozens of towers are pooled together in a single centralized central office or data center.
  - **Fronthaul:** High-speed optical fiber connecting the RRH on the tower to the centralized BBU pool.
- **Benefits:** Massive reduction in tower power and cooling, lower real-estate rent, easier maintenance, and centralized interference cancellation (CoMP).

---

### 2. Fronthaul Protocols: CPRI vs eCPRI
- **Legacy CPRI (Common Public Radio Interface):**
  - Transmits **raw digitized IQ radio samples** over synchronous optical links (TDM-like).
  - **The Problem:** CPRI bit rate is **constant and scales linearly** with antenna count and channel bandwidth, regardless of whether any subscriber is using data. For a 5G 64T64R Massive MIMO tower with 100 MHz bandwidth, legacy CPRI requires **$> 100\text{ Gbps}$** of continuous bandwidth per tower, which is commercially impossible.
- **eCPRI (Enhanced CPRI):**
  - Standardized packet-based protocol that runs over standard **Ethernet (IEEE 802.3)**.
  - Bandwidth **scales dynamically with actual user traffic load** (saving 90% bandwidth during low traffic hours).
  - Maximum allowable one-way latency for eCPRI fronthaul is strictly **$100\ \mu\text{s}$ to $250\ \mu\text{s}$**.

---

### 3. O-RAN (Open Radio Access Network)
- **The Problem with Legacy RAN:** Dominated by a few proprietary vendors (Huawei, Ericsson, Nokia). Baseband units and radios from different vendors could not talk to each other ("Vendor Lock-in").
- **Mission of O-RAN ALLIANCE:** To disaggregate the RAN into open, interoperable, multi-vendor components connected by standardized, open interfaces.

---

### 4. 3GPP & O-RAN Disaggregated Architecture
The 5G gNodeB base station is split into three separate logical nodes:

```
[ O-RU (Radio Unit) ] 
       ^
       |--- Open Fronthaul (Split 7-2x)
       v
[ O-DU (Distributed Unit) ]
       ^
       |--- F1 Interface (Midhaul)
       v
[ O-CU (Central Unit) ]  --> [ 5G Core Network ]
```

1. **O-RU (O-RAN Radio Unit):** Processes RF signals and lower Physical Layer (Low-PHY) functions (FFT/iFFT, cyclic prefix insertion, beamforming digital filtering).
2. **O-DU (O-RAN Distributed Unit):** Processes High-PHY (channel coding, modulation, scrambling, HARQ), MAC layer (scheduling), and RLC layer.
3. **O-CU (O-RAN Central Unit):** Processes higher layer protocols. It is further split into:
   - **O-CU-CP (Control Plane):** RRC and PDCP-C signaling.
   - **O-CU-UP (User Plane):** PDCP-U and SDAP data processing.
   - Connected internally via the **E1 interface**.

#### 3GPP Split Option 7-2x (Standard Fronthaul Split)
O-RAN selected **Split 7-2x** between the O-RU and O-DU:
- **Low-PHY** stays in the O-RU.
- **High-PHY** moves to the O-DU.
- This provides the optimal balance: it keeps the Radio Unit lightweight and cost-effective while significantly reducing fronthaul transmission bandwidth.

---

### 5. RAN Intelligent Controllers (RIC)
O-RAN embeds software-defined intelligence and AI/ML into the radio network through two controllers:
1. **Non-Real-Time RIC (Non-RT RIC):**
   - Resides in the Service Management and Orchestration (SMO) framework.
   - Operates on time scales **$> 1.0\text{ second}$**.
   - Uses AI/ML models to drive long-term radio network optimization, traffic steering, and energy savings through microservices called **rApps**.
   - Interfaces with Near-RT RIC via the **A1 interface**.
2. **Near-Real-Time RIC (Near-RT RIC):**
   - Operates in near-real-time (**$10\text{ ms}$ to $1,000\text{ ms}$**).
   - Executes fine-grained radio resource management, mobility management, and interference mitigation using pluggable applications called **xApps**.
   - Controls O-CU and O-DU nodes via the **E2 interface**.

---

### 6. Summary of Open O-RAN Interfaces
- **Open Fronthaul:** Connects O-RU to O-DU (uses 4 planes: C-Plane for control, U-Plane for user data, S-Plane for synchronization via PTP, and M-Plane for management via NETCONF).
- **F1 Interface:** Connects O-DU to O-CU (F1-C for control, F1-U for user plane).
- **E1 Interface:** Connects O-CU-CP to O-CU-UP.
- **E2 Interface:** Connects Near-RT RIC to O-CU and O-DU.
- **A1 Interface:** Connects Non-RT RIC to Near-RT RIC.
- **O1 Interface:** Connects all O-RAN nodes to SMO for FCAPS management.

---

## Topic 09: 5G Network Slicing

### 1. What is 5G Network Slicing?
- **Definition:** Network Slicing allows a physical mobile network operator to create multiple **independent, isolated, end-to-end logical networks (slices)** on top of a single shared physical infrastructure.
- **Why do we need it?** One size does not fit all. 5G serves drastically different industries:
  - Streaming a 4K movie needs **gigabits of bandwidth**.
  - An autonomous car needs **1 millisecond latency** with five-nines reliability.
  - A smart water meter needs **10-year battery life** sending 100 bytes once a day.
- Instead of building three separate expensive networks, 5G creates three virtual slices.

---

### 2. Network Slice Identifiers: S-NSSAI
A network slice is globally identified by **S-NSSAI (Single Network Slice Selection Assistance Information)**:
$$\text{S-NSSAI (32 bits)} = \text{SST (8 bits)} + \text{SD (24 bits)}$$
1. **SST (Slice/Service Type - 8 bits):** Defines the standardized expected slice behavior and features.
2. **SD (Slice Differentiator - 24 bits):** An optional operator-specific tag to differentiate between multiple slices of the same service type (e.g., differentiating between slice for Enterprise A vs Enterprise B).

#### 3GPP Standardized SST Values (Must Memorize!)
| SST Value | Slice Type | Target Use Case / Characteristics |
| :---: | :--- | :--- |
| **1** | **eMBB** (Enhanced Mobile Broadband) | High data rates, streaming, mobile internet, AR/VR. |
| **2** | **URLLC** (Ultra-Reliable Low Latency) | Mission-critical, autonomous driving, factory robotics ($\le 1\text{ ms}$ latency). |
| **3** | **mMTC / MIoT** (Massive IoT) | Millions of low-power sensor devices per $\text{km}^2$, smart metering. |
| **4** | **V2X** (Vehicle-to-Everything) | Intelligent automotive transport systems, road safety. |

---

### 3. NSSAI Terminology in 5G Signalling
- **Configured NSSAI:** The set of S-NSSAIs provisioned in the UE by the operator (stored on the SIM or pushed OTA).
- **Requested NSSAI:** The list of S-NSSAIs the UE asks to connect to during the Registration Request.
- **Allowed NSSAI:** The set of S-NSSAIs approved by the network for the current registration area. The UE can be served by a **maximum of 8 slices simultaneously**.

---

### 4. Slice Selection in 5G Core: NSSF
- **NSSF (Network Slice Selection Function):**
  - The dedicated control-plane network function in 5G Core responsible for selecting the appropriate network slice instance(s).
  - Determines the **Allowed NSSAI** and selects which AMF, SMF, and UPF instances should serve the subscriber.
  - Interfaces with the **AMF via the N22 interface** (service-based `Nnssf`).

---

### 5. End-to-End Slicing Implementation
A true slice spans across all network segments:
1. **Radio Slicing (RAN):** Radio Resource Management (RRM) scheduler allocates dedicated Physical Resource Blocks (PRBs) or guarantees percentage shares to specific slices.
2. **Transport Slicing:** Uses **FlexE (Flexible Ethernet)** for hard time-slot isolation and **Segment Routing (SR-MPLS / SRv6)** for low-latency traffic paths.
3. **Core Slicing:** Slices can share a common AMF, but connect to **dedicated SMF and UPF instances** tailored for that service (e.g., UPF located at the edge for URLLC).

---

## Topic 10: Packet Switching and Call Control

### 1. Datagram vs Virtual Circuit Packet Switching
- **Datagram Packet Switching (Connectionless - IP):**
  - No connection setup phase.
  - Each packet is treated independently and contains full source and destination IP addresses.
  - Intermediate routers make independent routing decisions per packet. Packets can take different physical routes and arrive out-of-order.
- **Virtual Circuit Packet Switching (Connection-Oriented - ATM, X.25, MPLS):**
  - A logical connection path is pre-established before data transmission begins.
  - Packets carry a short connection identifier (e.g., VPI/VCI or MPLS Label) instead of full destination addresses. All packets follow the exact same path in order.

---

### 2. Four Components of Nodal Packet Delay
Total packet latency across a network node is the sum of four distinct delays:
$$d_{\text{nodal}} = d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}}$$

1. **Processing Delay ($d_{\text{proc}}$):** Time required by the router to inspect packet headers, check checksums, and perform routing table lookups (microseconds).
2. **Queuing Delay ($d_{\text{queue}}$):** Time the packet waits inside output buffer queues before transmission. Depends on traffic congestion.
3. **Transmission Delay ($d_{\text{trans}}$):** Time required to push all packet bits onto the physical link:
   $$d_{\text{trans}} = \frac{L}{R}$$
   where $L$ = packet length in bits, $R$ = link transmission rate (bps).
   - *Example:* Packet length $L = 1,250\text{ bytes} = 10,000\text{ bits}$, Link rate $R = 100\text{ Mbps} = 10^8\text{ bps}$:
     $$d_{\text{trans}} = \frac{10,000}{10^8} = 10^{-4}\text{ seconds} = \mathbf{0.1\text{ ms}} = 100\ \mu\text{s}.$$
4. **Propagation Delay ($d_{\text{prop}}$):** Time taken for a bit to travel through the physical medium from sender to receiver at the speed of light:
   $$d_{\text{prop}} = \frac{d}{s}$$
   where $d$ = link distance, $s$ = propagation speed ($pprox 2 \times 10^8\text{ m/s}$ in optical fiber).

---

### 3. Session Initiation Protocol (SIP - RFC 3261)
SIP is an application-layer, text-based signaling protocol used to create, modify, and terminate multimedia sessions (VoIP, VoLTE, video calls).

#### Standard SIP Methods (Commands)
- **INVITE:** Initiates a call session with media description (SDP).
- **ACK:** Confirms final response received for an INVITE.
- **BYE:** Terminates an established, active call session.
- **CANCEL:** Cancels a pending call attempt before it has been answered.
- **REGISTER:** Registers the user's current IP address with the SIP Registrar.
- **OPTIONS:** Queries server capabilities.
- **PRACK:** Provisional Response Acknowledgement (ensures reliable delivery of 1xx responses).

#### Standard SIP Response Code Classes
- **1xx (Informational / Provisional):** Request received, proceeding.
  - **100 Trying:** Server is processing request.
  - **180 Ringing:** Callee device is actively ringing/alerting.
  - **183 Session Progress:** Used for early media (e.g., ringback tone or announcement before call is answered).
- **2xx (Success):** Request was successfully received, understood, and accepted.
  - **200 OK:** Call accepted / session established.
- **3xx (Redirection):** Further action required to complete request.
  - **302 Moved Temporarily:** Call forwarded.
- **4xx (Client Error):** Request contains bad syntax or cannot be fulfilled.
  - **400 Bad Request:** Malformed SIP header.
  - **401 Unauthorized:** Authentication required.
  - **404 Not Found:** Dialed number/user does not exist.
  - **486 Busy Here:** Callee is busy on another call.
  - **487 Request Terminated:** Call was cancelled by caller before being answered.
- **5xx (Server Error):** Server failed to fulfill an apparently valid request (e.g., **503 Service Unavailable**).
- **6xx (Global Failure):** Request cannot be fulfilled by any server (e.g., **603 Decline**).

---

### 4. Supporting Multimedia Protocols
- **SDP (Session Description Protocol - RFC 4566):** Carried inside the payload of SIP messages. Specifies media capabilities: IP addresses, UDP port numbers, audio/video codecs (e.g., AMR-WB, Opus, H.264), and packetization interval.
- **RTP (Real-time Transport Protocol - RFC 3550):** Transports the actual digitized voice/video audio payload over **UDP**. Adds sequence numbers and timestamps to reconstruct audio in real time.
- **RTCP (RTP Control Protocol):** Monitors transmission statistics (packet loss, round-trip delay, and packet arrival jitter) to evaluate quality of service.
- **Jitter Buffer:** A temporary storage buffer at the receiver that absorbs packet arrival delay variations (jitter) so audio is played out smoothly.

---

## Topic 11: Evolution from Circuit Switching to Packet Core (EPC & 5GC)

### 1. The Core Network Evolution Journey
1. **2G/3G Dual-Domain Core:**
   - **Circuit-Switched (CS) Domain:** Handled voice calls using MSC (Mobile Switching Center) and VLR over SS7.
   - **Packet-Switched (PS) Domain:** Handled mobile data using SGSN and GGSN over IP.
2. **4G LTE Evolved Packet Core (EPC):**
   - **Completely removed Circuit Switching.**
   - A pure, flat, **all-IP packet-switched network**.
   - Voice is treated as packet data (**VoLTE** via IMS). Handsets without VoLTE use **CSFB (Circuit Switched Fallback)**, temporarily dropping down to 2G/3G to make a voice call.
3. **5G Core (5GC) - Service-Based Architecture (SBA):**
   - Built on cloud-native **microservices**.
   - Control-plane network functions communicate with each other using **RESTful APIs (HTTP/2 with JSON payloads) over TCP**, replacing legacy telecom binary protocols.

---

### 2. Network Function Evolution Mapping (Must Learn!)
| 4G EPC Node | 5G Core (5GC) Equivalent | Key Functions / Responsibilities |
| :--- | :--- | :--- |
| **MME** (Mobility Management Entity) | **AMF** (Access and Mobility Management Function) | Handles NAS signaling, registration, connection, and mobility management. |
| **MME** (Session part) + **PGW-C** | **SMF** (Session Management Function) | Session establishment, IP address allocation, UPF selection, DHCP. |
| **SGW** + **PGW** (User Plane) | **UPF** (User Plane Function) | Packet routing, forwarding, GTP-U encapsulation/decapsulation, QoS enforcement. |
| **HSS** (Home Subscriber Server) | **UDM** (Unified Data Management) + **UDR** (Repository) | **UDM:** Stateless authentication & authorization logic.<br>**UDR:** Database storing subscriber profiles & policies. |
| **PCRF** (Policy & Charging Rules) | **PCF** (Policy Control Function) | Dynamic policy rules, QoS authorization, slicing policies. |
| *(None - New in 5G)* | **NRF** (Network Repository Function) | Central service registry. Network Functions discover each other dynamically via NRF. |
| *(None - New in 5G)* | **NEF** (Network Exposure Function) | Securely exposes 5G Core capabilities and events to external enterprise APIs. |

---

### 3. Control and User Plane Separation (CUPS - 3GPP Rel-14)
- **Concept:** Before CUPS, telecom gateways (SGW/PGW) had control plane and user plane tightly bundled in the same hardware chassis.
- **CUPS Architecture:** Splits the gateway into:
  - **Control Plane:** SGW-C and PGW-C (centralized in regional data centers).
  - **User Plane:** SGW-U and PGW-U (pushed close to the edge near base stations).
- **Protocol:** Communicates using **PFCP (Packet Forwarding Control Protocol - TS 29.244)** over the **Sx interface** (in 4G) and **N4 interface** (in 5G between SMF and UPF).

---

### 4. 5G Core Reference Points & Service Interfaces
- **N1:** UE to AMF (NAS signaling).
- **N2:** gNodeB to AMF (Control plane signaling).
- **N3:** gNodeB to UPF (User plane GTP-U tunnel).
- **N4:** SMF to UPF (PFCP session control).
- **N6:** UPF to external Data Network (DN / Internet).
- **N9:** UPF to intermediate UPF.
- **N22:** AMF to NSSF (Slice selection).
- **SBA Service Names:** `Namf`, `Nsmf`, `Nnrf`, `Npcf`, `Nudm`, `Nudr`.

---

## Topic 12: Call Flow, Session Management, and Mobility Control

### 1. 4G Initial Attach vs 5G Initial Registration
When a mobile phone powers on, it executes an initial registration flow:
1. **Radio Connection:** Mobile establishes an RRC connection with the base station.
2. **Attach / Registration Request:** Mobile sends its identity (IMSI in 4G, encrypted SUCI in 5G) to the core (MME / AMF).
3. **Authentication & Security:** Network challenges the UE (EPS-AKA / 5G-AKA). Both authenticate each other, and NAS encryption/integrity is activated.
4. **Location Update:** MME/AMF registers the mobile's location in the HSS/UDM.
5. **Session & Default Bearer Creation:** MME/SMF establishes a default session, assigns an IP address, and configures GTP tunnels through SGW/PGW or UPF.
6. **Attach Complete:** Radio bearer is configured; phone is now online.

---

### 2. 5G NR RRC States (3 States)
Unlike 4G LTE which has only two states (IDLE and CONNECTED), 5G NR introduces a revolutionary third state:
1. **RRC_IDLE:** No radio connection. Core knows UE location at Tracking Area level. Mobile sleeps to save battery.
2. **RRC_CONNECTED:** Active radio connection. Uplink and downlink data transfer is occurring.
3. **RRC_INACTIVE:**
   - The radio link with the UE is suspended to save smartphone battery.
   - **Crucial difference:** The gNodeB and 5GC **retain the UE's access context and active UPF tunnel**.
   - When the user taps a link, the connection returns to `RRC_CONNECTED` **almost instantly (saving dozens of signaling round-trips)**, delivering low latency for bursty smartphone apps.

---

### 3. Tracking Areas & Paging
- **Tracking Area (TA):** A cluster of neighboring cells grouped together. Identified globally by **TAI (Tracking Area Identity = MCC + MNC + TAC)**.
- **Tracking Area List (TAL):** The network assigns a list of several TAs to the mobile. The mobile can move freely within all cells of its TAL without sending any signaling to the core.
- **Tracking Area Update (TAU / Mobility Registration):** Triggered when:
  1. The mobile enters a cell whose TAI is **not in its assigned TAL**.
  2. The **periodic TAU timer ($T_{3412}$)** expires (confirms phone is still alive).
- **Paging Procedure:** When an incoming packet arrives for an idle mobile:
  1. UPF/SGW signals the AMF/MME (Downlink Data Notification).
  2. AMF/MME sends **Paging messages to all base stations within the mobile's TAL**.
  3. Base stations broadcast the paging request over the air.
  4. The mobile hears the page and sends a **Service Request** to transition to Connected mode.

---

### 4. Handover Signaling Flow & Event A3
- **Measurement Report (Event A3):** The primary handover trigger in LTE and 5G. Triggered when a neighboring cell's signal becomes better than the serving cell by a specified offset ($A3\text{-offset}$) for a set time-to-trigger.
- **X2 / Xn Handover:** Performed directly between two base stations without involving the core network control plane. Fastest handover.
- **S1 / N2 Handover:** Used when there is no direct X2/Xn link between the base stations. Signaled through the MME/AMF.
- **Path Switch Request:** Once the mobile connects to the target base station, the target base station informs the MME/AMF to switch the downlink GTP tunnel from the old base station to the new one.

---

### 5. Access Stratum (AS) vs Non-Access Stratum (NAS)
- **NAS (Non-Access Stratum):** Protocols that communicate directly between the **UE and the Core Network (MME/AMF)**. Messages pass through the base station transparently without the base station inspecting them (e.g., Attach, Authentication, TAU).
- **AS (Access Stratum):** Protocols that operate between the **UE and the Base Station (eNodeB/gNodeB)** over the radio link (PHY, MAC, RLC, PDCP, and RRC).

---

## Topic 13: IMS Architecture for Voice and Multimedia Switching

### 1. What is IMS and Why do we need it?
- **The Challenge:** 4G LTE and 5G networks are pure packet data networks. They have no circuit switches (no MSC). How do we provide carrier-grade voice calls with guaranteed quality, emergency dialing, and billing?
- **The IMS Solution:** The **IP Multimedia Subsystem (IMS)** is a standardized 3GPP architectural framework that delivers real-time voice, video, and multimedia over IP packet networks. It powers **VoLTE (Voice over LTE)**, **VoNR (Voice over New Radio in 5G)**, and **RCS (Rich Communication Services)**.

---

### 2. The Core CSCF Trio (Call Session Control Functions)
The heart of IMS is the CSCF, which is split into three specialized SIP proxy servers:

```
[ UE / VoLTE Handset ]
       |
       |--- Gm (SIP over IPsec)
       v
  [ P-CSCF ]  <--- Rx ---> [ PCRF / PCF ] (QoS Authorization: QCI=1)
       |
       |--- Mw (SIP)
       v
  [ I-CSCF ]  <--- Cx (Diameter) ---> [ HSS / UDM ]
       |
       |--- Mw (SIP)
       v
  [ S-CSCF ]  <--- ISC (SIP) ---> [ Application Servers: TAS ]
       |
       +--- Mg ---> [ MGCF ] ---> [ PSTN / Legacy Networks ]
```

1. **P-CSCF (Proxy-CSCF):**
   - The **first point of contact** between the mobile terminal and the IMS network.
   - Terminates the **IPsec security associations** with the UE over the **Gm interface**.
   - Inspects SIP messages and interacts with the **PCRF/PCF via the Rx interface** to trigger the establishment of a dedicated QoS voice bearer (**QCI = 1**).
2. **I-CSCF (Interrogating-CSCF):**
   - Sits at the entrance of the operator's home IMS network.
   - Queries the **HSS over the Cx interface (Diameter)** to find out which S-CSCF is assigned to serve the subscriber.
   - Provides **THIG (Topology Hiding Interwork Gateway)** functionality to hide internal network IP addresses and server names from external networks.
3. **S-CSCF (Serving-CSCF):**
   - The central session controller and **SIP Registrar**.
   - Maintains subscriber registration and session states.
   - Evaluates **Initial Filter Criteria (iFC)** stored in the subscriber's profile to decide which Application Servers to invoke.

---

### 3. Application Servers & Telephony Services
- **TAS (Telephony Application Server):** Implements all traditional telephony features (Caller ID, Call Forwarding, Call Waiting, Call Hold, Conference Calling) in the IP domain.
- **ISC (IMS Service Control) Interface:** The SIP-based interface connecting the S-CSCF to Application Servers.
- **Initial Filter Criteria (iFC):** A set of rules downloaded from the HSS that tells the S-CSCF: *"If an INVITE matches this condition, route it to TAS before completing the call."*

---

### 4. Interworking with Legacy PSTN & Other Carriers
- **BGCF (Breakout Gateway Control Function):** Decides where to route a call destined for a traditional PSTN/landline number. Selects an MGCF in the local network or forwards to another network's BGCF.
- **MGCF (Media Gateway Controller Function):** Translates SIP call control messages into **ISUP/BICC** signaling for the legacy PSTN, and controls the Media Gateway via the **H.248 / Megaco** protocol.
- **MGW (Media Gateway):** Converts digitized packet voice (**RTP/UDP over IP**) into traditional **TDM 64 kbps (DS0)** voice circuits on PSTN trunks.
- **IBCF / TrGW:** Interconnection Border Control Function and Transition Gateway that secure and transcode media at the border between two different mobile operators.
- **ENUM (Telephone Number Mapping - RFC 6116):** Uses DNS NAPTR records to translate standard international E.164 phone numbers (e.g., `+88017...`) into routable SIP URIs (`sip:+88017...@ims.mnc.mcc.3gppnetwork.org`).

---

## Topic 14: Mobile User Data Management & Authentication

### 1. Cellular Subscriber & Device Identifiers
Every mobile subscriber and device has a specific set of standardized identifiers:

| Identifier | Full Name | Standard Format / Structure | Purpose |
| :--- | :--- | :--- | :--- |
| **IMSI** | International Mobile Subscriber Identity | Max 15 digits:<br>• **MCC** (3 digits, e.g., 470 for BD)<br>• **MNC** (2-3 digits, e.g., 01 for GP, 04 for Teletalk)<br>• **MSIN** (up to 10 digits) | Internal permanent subscriber identity stored securely inside the SIM card. |
| **MSISDN** | Mobile Station International Subscriber Directory Number | E.164 format (max 15 digits):<br>• **CC** (Country Code, 880)<br>• **NDC** (e.g., 17 for GP, 15 for Teletalk)<br>• **SN** (Subscriber Number) | Public dialable telephone number dialed by people to place a call. |
| **IMEI** | International Mobile Equipment Identity | 15 digits:<br>• **TAC** (Type Allocation Code, 8 digits)<br>• **SNR** (Serial Number, 6 digits)<br>• **CD** (Luhn Checksum, 1 digit) | Uniquely identifies the physical mobile handset / device hardware. |
| **TMSI / GUTI** | Temporary Mobile Subscriber Identity / Globally Unique Temporary Identifier | Assigned dynamically by MSC/VLR (TMSI) or MME (GUTI / 5G-GUTI) | Protects subscriber privacy by avoiding transmitting cleartext IMSI over the radio. |

---

### 2. 5G Privacy: SUPI and SUCI
- **SUPI (Subscription Permanent Identifier):** The 5G equivalent of IMSI.
- **SUCI (Subscription Concealed Identifier):**
  - **The Problem:** In 2G, 3G, and 4G, the cleartext IMSI was sent unencrypted over the air during initial power-on. Rogue devices called **IMSI-Catchers (Stingrays)** exploit this to spy on and track users.
  - **5G Solution:** In 5G, the SIM card encrypts the SUPI using the home operator's public key via **ECIES (Elliptic Curve Integrated Encryption Scheme)** to create a SUCI. The SUPI is never transmitted in cleartext over the radio!

---

### 3. Authentication Evolution Across Generations
- **2G GSM (Unilateral Authentication):**
  - The network authenticated the phone, but the phone **could not authenticate the network**.
  - A rogue base station could impersonate a genuine mobile tower, allowing man-in-the-middle attacks.
- **3G UMTS & 4G LTE (Mutual Authentication - EPS-AKA):**
  - Both the handset and the network authenticate each other using an **Authentication Token (AUTN)** and a shared 128-bit master secret key ($K$) burned inside the USIM.
  - **4G Authentication Vector (4-Tuple generated by HSS):**
    1. **RAND:** Random challenge.
    2. **AUTN:** Authentication Token (verifies network identity and Sequence Number SQN).
    3. **XRES:** Expected Response from UE.
    4. **$K_{\text{ASME}}$:** Base security key for Access Security Management Entity.
- **Keys derived from $K_{\text{ASME}}$ in 4G:**
  - $K_{\text{NASenc}}$ & $K_{\text{NASint}}$: Encrypts and integrity-protects NAS signaling between UE and MME.
  - $K_{\text{eNB}}$: Base key given to eNodeB, from which RRC and user-plane keys are derived.
- **5G Standalone Security:**
  - Supported protocols: **5G-AKA** and **EAP-AKA'** (TS 33.501).
  - **AUSF (Authentication Server Function):** Verifies serving network authorization, initiates authentication, and derives the security anchor key **$K_{\text{SEAF}}$**.
  - **User Plane Integrity Protection:** 5G introduces full cryptographic signing of user data packets over the air to prevent tampering and packet injection attacks. Standard suites: **SNOW 3G, AES, and ZUC**.

---

### 4. SIM Hardware Technologies
- **Master Key $K$:** A 128-bit or 256-bit symmetric cryptographic key permanently provisioned inside the tamper-resistant SIM silicon and operator's AuC/UDM. It can never be read or extracted.
- **PIN & PUK Security:**
  - Entering an incorrect SIM PIN **3 consecutive times** locks the SIM.
  - The 8-digit **PUK (PIN Unblocking Key)** is required to unlock it.
  - Entering an incorrect PUK **10 consecutive times permanently destroys the SIM card**.
- **SIM OTA (Over-The-Air):** Uses encrypted SMS or HTTPS to remotely configure SIM applets, roaming steering lists, and network parameters without physical replacement.
- **eSIM (embedded SIM / eUICC):** A miniature chip soldered directly onto the smartphone motherboard compliant with GSMA Remote SIM Provisioning (RSP), allowing users to switch mobile operators digitally.

---

## Topic 15: HLR, HSS, and Registry Systems for Mobile Communication

### 1. Subscriber Databases Evolution
| Generation | Database Entity | Key Features / Protocols |
| :--- | :--- | :--- |
| **2G / 3G** | **HLR** (Home Location Register) + **AuC** (Authentication Center) | Permanent master database for subscriber profiles. Interacts with VLR via **SS7 MAP (Mobile Application Part)**. |
| **4G LTE** | **HSS** (Home Subscriber Server) | Combines HLR and AuC functions into an IP-based database. Communicates with MME via **Diameter over SCTP (S6a interface)**. |
| **5G Core** | **UDM** (Unified Data Management) + **UDR** (Unified Data Repository) | **Decoupled Architecture:**<br>• **UDM:** Stateless application logic for authentication credentials, authorization, and subscription data.<br>• **UDR:** Stateful SQL/NoSQL database storing user profiles, policy data, and structured records.<br>• Connected via **Nudr interface** (HTTP/2 REST APIs). |

---

### 2. Visitor Location Register (VLR) & Location Management
- **VLR (Visitor Location Register):** A dynamic, temporary database collocated with the MSC. When a subscriber moves into an MSC's coverage area, the VLR downloads the subscriber's profile from their HLR, avoiding repeated remote lookups during call setup.
- **Cancel Location:** When a subscriber roams from MME-1 to MME-2, the HSS receives an Update Location Request from MME-2 and immediately sends a **Cancel Location (Diameter S6a)** message to MME-1, commanding it to delete the old session context.

---

### 3. Equipment Identity Register (EIR)
The EIR is an operator database that verifies handset hardware legitimacy using the **IMEI**:
- **White List:** Legitimate, type-approved mobile devices permitted to access the network.
- **Grey List:** Handsets under surveillance (suspected of cloning, software faults, or testing).
- **Black List:** Stolen, uncertified, or illegal mobile devices that are **strictly barred from accessing the network**.
- In 5G Core, the **5G-EIR** is queried by the AMF via the **`N5g-eir`** HTTP/2 REST service.

---

### 4. Mobile Number Portability (MNP)
- **Concept:** Allows subscribers to switch to a competitor mobile operator while keeping their original phone number and prefix.
- **NPDB / CRDB (Central Reference Database):** A central authoritative clearinghouse database mapping ported MSISDNs to recipient network **Routing Numbers (RN)**.
- **All Call Query (ACQ):** The originating telecom switch queries the NPDB for **every single outgoing call** to verify if the number has been ported, ensuring direct and efficient call routing to the correct network.

---

### 5. Authentication Vectors Summary
- **2G GSM Triplet:** `[RAND, SRES, Kc]`
- **3G UMTS Quintuplet:** `[RAND, AUTN, XRES, CK, IK]`
- **4G LTE EPS Vector:** `[RAND, AUTN, XRES, K_ASME]`
- **5G Vector (generated by UDM/ARPF):** `[RAND, AUTN, XRES*, K_AUSF]`

---

## Topic 16: Power System for Telecom

### 1. The Standard Telecom Operating Voltage: -48V DC
- **Nominal Voltage:** **$-48\text{V DC}$** (with the **Positive terminal connected to Earth Ground**).
- **Why Negative Potential (-48V)?**
  - **Galvanic Corrosion Prevention:** In underground telecom vaults and damp cell towers, moisture creates an electrochemical electrolyte. If the conductors were held at a positive potential, positive copper ions ($Cu^{2+}$) would migrate toward ground, rapidly dissolving and destroying underground cables. With a negative potential (positive grounded), the copper acts as a cathode, completely preventing electrolytic corrosion.
  - **Safety:** Voltage below $60\text{V DC}$ is classified as Safety Extra-Low Voltage (SELV), safe from lethal electric shock hazards.

---

### 2. Float Voltage Across 24-Cell Lead-Acid Battery String
- While nominally called "-48V", a telecom lead-acid battery bank consists of **24 individual cells in series** (each cell nominal $2.0\text{V}$).
- To offset self-discharge and keep cells fully charged, rectifiers maintain a continuous **Float Voltage** of approximately **$2.23\text{V}$ to $2.27\text{V}$ per cell**.
- Active DC bus float voltage is maintained between **$-53.5\text{V DC}$ and $-54.5\text{V DC}$**.

---

### 3. SMPS Rectifiers & Parallel Float Architecture
- **SMPS (Switched-Mode Power Supply) Rectifier:**
  - Converts incoming commercial utility AC mains ($230\text{V}$ single-phase or $400\text{V}$ three-phase) into tightly regulated $-48\text{V DC}$ power.
  - Powers the active telecom load (baseband units, routers, optical gear) while simultaneously charging the backup batteries.
  - **High Switching Frequency (50 kHz to 200+ kHz):** Higher frequency dramatically reduces the size and weight of magnetic transformers and filtering inductors while boosting efficiency to **$> 96\%$**.
- **$N+1$ Redundancy:** Installing one extra rectifier module beyond the minimum required $N$. If any single module fails, the remaining modules carry 100% of the load without site downtime.
- **Zero Transfer Time (0 ms Interruption):** The battery bank sits permanently connected in parallel across the $-48\text{V}$ DC bus. When commercial AC fails, current instantaneously flows from the batteries without a single microsecond of switching break.

---

### 4. Battery Technologies for Telecom
1. **VRLA (Valve-Regulated Lead-Acid):**
   - Sealed, maintenance-free batteries with pressure-relief valves.
   - **AGM (Absorbed Glass Mat):** Electrolyte absorbed in porous glass fiber separators. High discharge rates, cost-effective.
   - **Gel:** Silica gel electrolyte. Superior performance in deep-discharge cycles and high-temperature environments.
2. **Lithium Iron Phosphate ($LiFePO_4$ / LFP):**
   - Rapidly replacing VRLA in cellular base stations.
   - **Advantages:**
     - High cycle life (**3,000 to 5,000+ cycles** vs 500-800 for VRLA).
     - **70% lighter weight** (can be mounted on tower poles).
     - High temperature resilience (operates up to $55^\circ\text{C}$ without air conditioning).
     - Rapid charging (1 to 2 hours vs 8-10 hours for VRLA).
3. **BMS (Battery Management System):**
   - Integrated supervisory electronics in lithium battery packs.
   - Monitors cell voltages and temperatures, enforces **cell balancing**, tracks State of Charge (SoC), and provides over-voltage, under-voltage, and short-circuit cutoff.
4. **C-Rating Definition:** Charge/discharge current normalized relative to battery Ampere-hour (Ah) rating. For a $100\text{ Ah}$ battery, **1C = 100 A**, and **0.1C = 10 A** (standard VRLA recharge rate).

---

### 5. Critical Protection & Safety Elements
- **Low Voltage Disconnect (LVD / BLCO):** An electromechanical contactor that automatically disconnects loads when battery voltage drops below **$\approx 42\text{V}$ to $43.2\text{V}$** ($1.75\text{V}/\text{cell}$) during prolonged blackouts, preventing permanent battery sulfation or cell destruction.
- **Temperature Compensation:** Automatically reduces rectifier float voltage as temperature rises (typically **$-3\text{ mV}/^\circ\text{C}/\text{cell}$**) to prevent **Thermal Runaway** (a fatal self-reinforcing loop where heat causes excessive charging current, creating more heat until batteries swell or catch fire).
- **Online Double-Conversion UPS:** Continuously converts AC to DC and inverts DC back to clean AC. Provides **0 ms transfer time** and complete isolation from mains surges for AC-powered data centers.
- **Automatic Transfer Switch (ATS) Interlocking:** Uses mechanical and electrical interlocks to guarantee utility grid power and backup diesel generator power **can never connect simultaneously**, preventing catastrophic out-of-phase explosions and back-feeding.
- **Earth Grounding Standards:** International telecom standards (IEEE 1100, ITU-T K.27) mandate total site grounding resistance **less than 5 Ohms ($\le 5\ \Omega$)**, and ideally **$\le 1\ \Omega$ to $2\ \Omega$** to safely dissipate lightning strikes.

---

## Topic 17: Scripting for Simulation, Modeling and Configuration of Cellular Systems

### 1. Python Automation Libraries for Network & Telecom Engineering
- **`paramiko` vs `netmiko`:**
  - **`paramiko`:** A foundational, low-level Python library for handling **SSHv2** client connections. You must manually handle buffer reading, timing, and prompts.
  - **`netmiko`:** Built on top of `paramiko` specifically designed for **multi-vendor network devices** (Cisco, Huawei, Juniper, Nokia). It automatically handles terminal pagination (`--More--`), prompt detection, and configuration mode transitions.
  - **Key Netmiko Methods:**
    - `send_command()`: Used to execute operational commands (e.g., `show ip interface brief`, `display board`).
    - `send_config_set()`: Automatically enters global configuration mode (`configure terminal`), applies a list of commands, and exits cleanly.
- **`scapy` (Packet Crafting & Sniffing):**
  - Interactive packet manipulation tool in Python.
  - Overloads the **slash operator (`/`)** to stack protocol layers:
    ```python
    pkt = Ether() / IP(dst="10.10.10.1") / UDP(dport=2152) / GTP_U_Header() / IP() / ICMP()
    send(pkt)
    ```
- **`ncclient`:** Python library for client-side **NETCONF (RFC 6241)** automation, sending XML-based RPCs (`get_config`, `edit_config`) over SSH.
- **`Jinja2` Templating:** Generates hundreds of standardized router/base station configuration files by injecting variables (from JSON/YAML data files) into template skeletons containing `{{ variable_name }}`.

---

### 2. Model-Driven Programmability: NETCONF, RESTCONF & YANG
- **The Problem:** Legacy network automation relied on "screen scraping" CLI text, which broke whenever a vendor changed CLI output spacing or punctuation.
- **YANG (RFC 6020 / RFC 7950):** The standard **data modeling language** used to define the schema, structure, constraints, and state of network configurations.
- **NETCONF (RFC 6241):** Network Configuration Protocol. Uses **XML encoding over secure SSH** sessions. Stateful connection, supports transactions and rollbacks.
- **RESTCONF (RFC 8040):** A lightweight, HTTP-based interface to access data defined in YANG models. Uses standard **HTTP methods (GET, POST, PUT, DELETE, PATCH)** over **HTTPS** with **JSON or XML** payloads. Stateless and web-friendly.

---

### 3. Telecom Network Simulators
- **NS-3 (Network Simulator 3):**
  - A discrete-event network simulator written in **C++ with Python scripting bindings**.
  - **`Node` Class:** The fundamental computing abstraction in NS-3 representing a computer, router, eNodeB, or mobile phone.
  - **LENA Module:** CTTC's open-source LTE/EPC simulator module within NS-3 that simulates full LTE radio protocol stacks (PHY, MAC, RLC, PDCP) and core nodes (MME, SGW, PGW) with scheduling algorithms (Proportional Fair, Round Robin).
- **OpenAirInterface (OAI) & srsRAN:**
  - Leading open-source Software-Defined Radio (SDR) projects.
  - Provide full 3GPP-compliant 4G/5G radio protocol stacks running on Linux with standard RF hardware (e.g., Ettus USRP).
- **MATLAB 5G Toolbox:**
  - `nrWaveformGenerator`: Generates 3GPP-compliant 5G NR baseband waveforms (SSB, PDSCH, PDCCH) for RF algorithm simulation.

---

### 4. Linux Telecom Utilities & Troubleshooting
- **`tcpdump`:** Command-line packet capture tool.
  ```bash
  tcpdump -i eth0 -w traffic_capture.pcap
  ```
- **Wireshark Display Filter for GTP-U:**
  ```
  gtp  or  udp.port == 2152
  ```
- **`iperf3`:** Tool for actively benchmarking maximum throughput, packet loss, and jitter over TCP and UDP:
  ```bash
  # Server side:
  iperf3 -s
  # Client side (testing 1 Gbps UDP throughput):
  iperf3 -c 192.168.1.10 -u -b 1G
  ```
- **`awk` for Log / KPI Parsing:**
  ```bash
  # Extract the 3rd column from a comma-separated KPI file:
  awk -F',' '{print $3}' kpi_data.csv
  ```
- **`crontab`:** Daemon used to schedule automated maintenance jobs (e.g., daily 2 AM backup of router configurations).
- **Ansible:** Agentless automation engine using YAML **Playbooks** over SSH to configure servers and deploy telecom VNFs.

---

## Topic 18: Basic knowledge about Telecom industry of Bangladesh

### 1. Regulatory Body & Corporatization History
- **BTRC (Bangladesh Telecommunication Regulatory Commission):**
  - Established on **January 31, 2002**, under the statutory authority of the **Bangladesh Telecommunication Act, 2001 (Act No. XVIII of 2001)**.
  - Functions as the independent statutory regulator for spectrum, licensing, tariff, and quality of service.
- **BTTB Corporatization:**
  - On **July 1, 2008**, the government corporatized the state-owned Bangladesh Telegraph and Telephone Board (BTTB), splitting it into:
    1. **BTCL (Bangladesh Telecommunications Company Limited):** State-owned public limited company operating domestic fixed-line telecommunications, transmission, and internet.
    2. **BSCCL (now Bangladesh Submarine Cables PLC - BSC PLC):** State enterprise operating international submarine cable systems.

---

### 2. Mobile Network Operators & Numbering Plan
In the National Numbering Plan of Bangladesh, each operator is assigned a unique National Destination Code (NDC) prefix:

| Operator Name | Ownership / Brand | Assigned Prefix (NDC) | Key Milestones |
| :--- | :--- | :--- | :--- |
| **Teletalk Bangladesh Limited** | 100% State-Owned | **015** | First to launch commercial **3G in October 2012**. |
| **Grameenphone (GP)** | Telenor (55.8%) + Grameen Telecom | **017** (and **013**) | Largest subscriber base in Bangladesh. |
| **Robi Axiata Limited** | Axiata Group + Bharti Airtel | **018** (and **016**) | Merged with Airtel Bangladesh in 2016. |
| **Banglalink** | VEON | **019** (and **014**) | 3rd largest mobile operator. |

---

### 3. International Submarine Cables & Connectivity
1. **SEA-ME-WE 4 (South East Asia-Middle East-Western Europe 4):**
   - Bangladesh's first submarine cable.
   - Commissioned in **May 2006**.
   - Landing Station: **Jhilongja, Cox's Bazar**.
2. **SEA-ME-WE 5:**
   - Bangladesh's second submarine cable.
   - Inaugurated in **September 2017**.
   - Landing Station: **Kuakata, Patuakhali**.
3. **SEA-ME-WE 6:** Upcoming third submarine cable, planned to land at Cox's Bazar.
4. **ITC (International Terrestrial Cable) Licenses:**
   - Overland cross-border fiber-optic links connecting Bangladesh to India across land customs borders (operated by Summit, Fiber@Home, Mango, Novocom).
   - Provides vital geographical redundancy when undersea submarine cables suffer deep-sea cuts.

---

### 4. Bangabandhu Satellite-1 (BS-1)
- **Launch Date:** **May 11, 2018 (UTC) / May 12, 2018 (BST)** aboard a **SpaceX Falcon 9 Block 5** rocket from Kennedy Space Center, Florida.
- **Manufacturer:** Thales Alenia Space (France).
- **Orbital Slot:** **$119.1^\circ\text{ East Longitude}$** in the Geostationary Orbit (slot rights leased from Intersputnik).
- **Payload:** 40 transponders (26 Ku-band and 14 C-band).
- **Ground Control Stations:**
  - **Primary Station:** Joydebpur, Gazipur.
  - **Secondary (Backup) Station:** Betbunia, Rangamati (site of Bangladesh's historic first satellite earth station opened in 1975).
- **Operating Entity:** Bangladesh Satellite Company Limited (BSCL).

---

### 5. Telecom Licensing Framework (ILDTS Policy)
- **NTTN (Nationwide Telecommunication Transmission Network):** Builds and leases physical optical fiber transmission backbone infrastructure nationwide (e.g., Fiber@Home, Summit Communications, Bahon, BTCL).
- **IGW (International Gateway):** Routes international incoming and outgoing telephone voice calls between domestic operators (via ICX) and international carriers.
- **ICX (Interconnection Exchange):** Switches domestic inter-operator voice calls between different access providers (GP, Robi, Teletalk, BTCL) and connects them to IGWs.
- **IIG (International Internet Gateway):** Supplies wholesale international internet IP bandwidth from submarine cables and ITCs to domestic ISPs and mobile operators.
- **NIX (National Internet Exchange):** Local routing exchange (such as **BDIX**) where local ISPs and mobile operators peer directly to keep domestic internet traffic inside Bangladesh without sending it abroad.

---

### 6. Landmark Milestones & National Helplines
- **Mobile Number Portability (MNP):** Officially launched in Bangladesh on **October 1, 2018** (operated by Infozillion Teletech BD).
- **5G Spectrum Auction (March 2022):** BTRC auctioned 190 MHz of 5G spectrum across the **$2.6\text{ GHz}$** and **$3.5\text{ GHz}$** bands.
- **National Emergency Helpline `999`:** Free 24/7 emergency hotline for Police, Fire Service, and Ambulance.
- **Citizen Service Helpline `333`:** National information helpline for government citizen services, disaster relief, and grievance redressal (developed by a2i).

---

## Topic 19: Communication Skill related topic

### 1. The 7 Cs of Effective Communication
The gold standard for professional communication in corporate and engineering environments:
1. **Clear:** The message must be easily understood; purpose is obvious.
2. **Concise:** Keep it brief; avoid wordiness or redundant filler.
3. **Concrete:** Specific, definite, and supported by facts and figures (not vague).
4. **Correct:** Accurate facts, numbers, grammar, and technical terms.
5. **Coherent:** Logically structured; thoughts flow smoothly from one point to the next.
6. **Complete:** Provides all necessary information needed by the receiver to take action.
7. **Courteous:** Respectful, polite, professional, and positive.

---

### 2. Non-Verbal Communication Disciplines
Non-verbal communication accounts for over 50% of interpersonal interaction:
- **Kinesics:** The study of **body language**, including posture, facial expressions, eye contact, and gestures.
- **Proxemics:** The study of **physical space and distance** in communication (intimate, personal, social, and public zones).
- **Paralanguage (Vocalics):** How something is said rather than what words are spoken—including **tone, pitch, volume, pacing, rhythm, and pauses**.

---

### 3. Organizational Communication Channels & Barriers
- **Grapevine Communication:** Informal, unofficial communication and rumor networks that spread rapidly through social channels outside official management hierarchy.
- **Downward Communication:** Directives, policies, job instructions, and performance feedback flowing from senior management down to subordinates.
- **Horizontal (Lateral) Communication:** Coordination and dialogue between colleagues or departments operating at the same administrative level (e.g., between an Assistant Manager Technical and an Assistant Manager IT).
- **Semantic Barriers:** Misunderstandings that happen when sender and receiver interpret words, acronyms, or technical jargon differently.
- **Cross-Cultural Barriers:** Miscommunications caused by differing cultural backgrounds, communication styles (direct vs indirect), and norms.

---

### 4. Active Listening vs Hearing
- **Hearing:** An involuntary, passive physiological sensory process of detecting acoustic sound waves with the ear.
- **Listening:** An active, conscious intellectual process involving attention, comprehension, decoding, and evaluation.
- **Active Listening:** Fully focusing on the speaker, withholding judgment, noting non-verbal signals, and **paraphrasing or summarizing key points** back to the speaker to confirm mutual understanding.

---

### 5. Technical Reporting & Presentation Rules
- **Executive Summary:** A concise synopsis placed at the start of a long technical report that summarizes the core problem, empirical findings, and strategic recommendations for busy decision-makers.
- **Bcc (Blind Carbon Copy):** Used in email when broadcasting to large external stakeholder lists to **protect recipient privacy** by hiding individual email addresses.
- **Blameless Post-Mortem (After-Action Review):** A constructive engineering retrospective meeting held after a major system outage to identify systemic root causes and preventive actions **without placing individual blame**.
- **The 10-20-30 Presentation Rule (Guy Kawasaki):** An effective presentation should contain no more than **10 slides**, last no longer than **20 minutes**, and use a clean font size of at least **30 points**.
- **Conflict Resolution (Thomas-Kilmann Model):** The **Collaborating style (Win-Win)** is high in assertiveness and high in cooperation, exploring root concerns to reach a mutually optimal solution.
- **Assertive vs Aggressive:** Assertive expresses boundaries and needs with clarity and respect; aggressive seeks to dominate, coerce, or belittle others.

---

## Topic 20: Aptitude related topic

### 1. Number Series & Pattern Recognition
- **Common Patterns:**
  - Powers of 2 minus 1: $2^{n+1} - 1 \implies 3, 7, 15, 31, 63, \mathbf{127}$ ($63 \times 2 + 1 = 127$).
  - Perfect Cubes: $1^3=1, 2^3=8, 3^3=27, 4^3=64, 5^3=125, 6^3=216, 7^3=343, 8^3=512, 9^3=729$. (Note: 720 is NOT a cube).

---

### 2. Time, Work & Man-Days Formula
The universal work equation:
$$\frac{M_1 \times D_1 \times H_1}{W_1} = \frac{M_2 \times D_2 \times H_2}{W_2}$$
where $M$ = number of workers, $D$ = days, $H$ = hours/day, $W$ = work done.
- *Problem:* 6 technicians install 12 base stations in 8 days. How many days will it take for 4 technicians to install 16 base stations?
  $$\frac{6 \times 8}{12} = \frac{48}{12} = 4$$
  $$\frac{4 \times D_2}{16} = 4 \implies \frac{D_2}{4} = 4 \implies D_2 = \mathbf{16\text{ days}}.$$

---

### 3. Speed, Distance & Time Shortcuts
- **Speed Conversion:**
  $$1\text{ km/h} = \frac{5}{18}\text{ m/s} \quad \text{and} \quad 1\text{ m/s} = \frac{18}{5}\text{ km/h}$$
- **Train Passing a Point Object (Pole / Tower / Person):**
  $$\text{Time} = \frac{\text{Length of Train}}{\text{Speed of Train}}$$
  - *Example:* A $150\text{ m}$ train traveling at $54\text{ km/h}$ passing a telecom tower:
    $$\text{Speed} = 54 \times \frac{5}{18} = 15\text{ m/s} \implies \text{Time} = \frac{150}{15} = \mathbf{10\text{ seconds}}.$$
- **Inverse Proportionality of Speed and Time:**
  For a fixed distance, time is inversely proportional to speed:
  $$\frac{T_1}{T_2} = \frac{S_2}{S_1}$$
  - *Example:* Speed ratio is $4:5$. If packet 1 takes 30 minutes:
    $$\frac{30}{T_2} = \frac{5}{4} \implies 5T_2 = 120 \implies T_2 = \mathbf{24\text{ minutes}}.$$

---

### 4. Pipes and Cisterns
- If Pipe A fills a tank in $x$ hours and Pipe B empties it in $y$ hours (where $y > x$):
  $$\text{Net rate per hour} = \frac{1}{x} - \frac{1}{y}$$
  - *Example:* Pipe A fills in 4 hours, Pipe B empties in 6 hours:
    $$\text{Net rate} = \frac{1}{4} - \frac{1}{6} = \frac{3 - 2}{12} = \frac{1}{12} \implies \text{Time to fill} = \mathbf{12\text{ hours}}.$$

---

### 5. Percentage, Profit & Interest
- **Reverse Percentage:**
  - A 75 Mbps link is 25% faster than legacy speed $x$:
    $$1.25x = 75 \implies x = \frac{75}{1.25} = \mathbf{60\text{ Mbps}}.$$
- **Profit Percentage:**
  $$\text{Profit \%} = \left(\frac{\text{Selling Price} - \text{Cost Price}}{\text{Cost Price}}\right) \times 100\%$$
  - Bought for ৳8,000, sold for ৳9,600:
    $$\text{Profit} = 1600 \implies \left(\frac{1600}{8000}\right) \times 100\% = \mathbf{20\%}.$$
- **Compound Interest (CI):**
  $$A = P \left(1 + r\right)^t \quad \text{and} \quad \text{CI} = A - P$$
  - Principal $P = ৳10,000$, Rate $r = 10\%$, Time $t = 2\text{ years}$:
    $$A = 10000(1 + 0.10)^2 = 10000 \times 1.21 = ৳12,100 \implies \text{CI} = 12100 - 10000 = \mathbf{৳2,100}.$$

---

### 6. Permutations, Combinations & Probability
- **Combinations Formula (Selection):**
  $$\binom{n}{r} = \frac{n!}{r!(n - r)!}$$
  - Selecting 4 engineers from a pool of 7:
    $$\binom{7}{4} = \frac{7 \times 6 \times 5 \times 4}{4 \times 3 \times 2 \times 1} = \frac{7 \times 6 \times 5}{6} = \mathbf{35\text{ ways}}.$$
- **Probability of Dice Sum:**
  - Two dice rolled: Total possible outcomes = $6 \times 6 = 36$.
  - Favorable outcomes with sum = 8: `(2,6), (3,5), (4,4), (5,3), (6,2)` = **5 outcomes**.
  - $$P = \mathbf{\frac{5}{36}}.$$
- **System Reliability / Complement Rule:**
  - Two microwave links have independent failure probabilities of $0.05$ and $0.02$.
  - Probability that **both fail** = $0.05 \times 0.02 = 0.0010$.
  - Probability that **at least one link works**:
    $$P(\text{at least one works}) = 1 - P(\text{both fail}) = 1 - 0.001 = \mathbf{0.999} \text{ (99.9% availability)}.$$

---

### 7. Logical Reasoning, Sets & Clocks
- **Set Theory (Inclusion-Exclusion Principle):**
  $$n(A \cup B) = n(A) + n(B) - n(A \cap B)$$
  - 100 candidates: 65 know Python, 45 know Linux, 20 know both.
    $$n(P \cup L) = 65 + 45 - 20 = 90.$$
    $$\text{Candidates knowing neither} = 100 - 90 = \mathbf{10}.$$
- **Clock Angle Formula:**
  $$\theta = |30H - 5.5M|$$
  where $H$ = hour, $M$ = minutes.
  - At 3:30 ($H = 3, M = 30$):
    $$\theta = |30(3) - 5.5(30)| = |90 - 165| = |-75| = \mathbf{75^\circ}.$$
- **Direction Sense:**
  - Walking 20 m North, turning right for 30 m East, turning right for 20 m South:
  - North ($+20$) and South ($-20$) cancel each other out.
  - Net position = **30 meters East**.
- **Inverse Proportionality Problem:**
  $$\text{Load}_1 \times \text{Time}_1 = \text{Load}_2 \times \text{Time}_2$$
  - $1.2\text{ kW} \times 6\text{ hours} = 1.8\text{ kW} \times T_2 \implies 7.2 = 1.8 T_2 \implies T_2 = \mathbf{4.0\text{ hours}}.$$
