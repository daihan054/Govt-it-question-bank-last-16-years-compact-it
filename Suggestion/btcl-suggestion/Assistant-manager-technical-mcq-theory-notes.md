# BTCL Assistant Manager (Technical) — Complete Theory Notes
> **Super Easy GeeksforGeeks Style Guide**  
> *Written in simple, clear English with direct MCQ pointers, easy formulas, and zero academic fluff.*

---

## Table of Contents
- [Topic 01: Cellular Communications Basics (1G to 5G)](#topic-01-cellular-communications-basics)
- [Topic 02: Telecom Basics (PCM, E1, Erlang, Switching, Optical)](#topic-02-telecom-basics)
- [Topic 03: Radio Communication Basics (Fading, Antennas, FSPL)](#topic-03-radio-communication-basics)
- [Topic 04: Cellular Network Concepts (Cluster, Reuse, Sectoring)](#topic-04-cellular-network-concepts)
- [Topic 05: Mobile Core & Backhaul (IP-RAN, Sync, Interfaces)](#topic-05-mobile-core--backhaul)
- [Topic 06: Packet-Switched Networks (GPRS, EDGE, EPS Bearers)](#topic-06-packet-switched-networks)
- [Topic 07: Network Function Virtualization (NFV & MANO)](#topic-07-network-function-virtualization-nfv)
- [Topic 08: Cloud RAN (C-RAN) & Open RAN (O-RAN)](#topic-08-cloud-ran-c-ran--open-ran-o-ran)
- [Topic 09: 5G Network Slicing (S-NSSAI, SST, NSSF)](#topic-09-5g-network-slicing)
- [Topic 10: Packet Switching & Call Control (SIP, Delays, RTP)](#topic-10-packet-switching--call-control)
- [Topic 11: Core Network Evolution (2G to 4G EPC to 5G SBA)](#topic-11-core-network-evolution)
- [Topic 12: Call Flows, Session & Mobility Control](#topic-12-call-flows-session--mobility-control)
- [Topic 13: IMS & VoLTE Architecture (CSCF Trio, Gateways)](#topic-13-ims--volte-architecture)
- [Topic 14: Mobile User Data & Authentication (IMSI, AKA, 5G SUCI)](#topic-14-mobile-user-data--authentication)
- [Topic 15: Telecom Registries (HLR, HSS, UDM, EIR, MNP)](#topic-15-telecom-registries)
- [Topic 16: Telecom Power Systems (-48V DC, SMPS, Batteries)](#topic-16-telecom-power-systems)
- [Topic 17: Automation, Scripting & Linux (Python, NETCONF, NS-3)](#topic-17-automation-scripting--linux)
- [Topic 18: Bangladesh Telecom Industry (BTRC, Submarine, Satellite)](#topic-18-bangladesh-telecom-industry)
- [Topic 19: Professional Communication Skills (7 Cs, Non-Verbal)](#topic-19-professional-communication-skills)
- [Topic 20: Quantitative & Analytical Aptitude Shortcuts](#topic-20-quantitative--analytical-aptitude)

---

## Topic 01: Cellular Communications Basics

### 1. 1G to 5G Evolution (At a Glance)
| Generation | Main Job | Multiple Access | Modulation | Key Fact |
| :--- | :--- | :--- | :--- | :--- |
| **1G** | Analog Voice | **FDMA** | FM (Analog) | Dedicated frequency per call (AMPS). |
| **2G** | Digital Voice + SMS | **TDMA** (GSM) / **CDMA** | **GMSK** (GSM) | 8 time slots per carrier. |
| **2.5G / 2.75G** | Packet Internet | TDMA | GMSK / **8-PSK** | GPRS (115 kbps), EDGE (384 kbps, 3x faster). |
| **3G** | Mobile Web | **CDMA (WCDMA)** | QPSK, 16-QAM | 3.84 Mcps chip rate, 5 MHz channel (UMTS). |
| **4G** | All-IP High Speed | **OFDMA** (DL) / **SC-FDMA** (UL) | QPSK to 256-QAM | Flat all-IP core (LTE). No circuit switching! |
| **5G** | eMBB, URLLC, IoT | **OFDMA** (Scalable) | Up to 256/1024-QAM | 3D Beamforming, Massive MIMO, Slicing. |

---

### 2. GMSK Modulation in 2G GSM
- 💡 **What is it?** Gaussian Minimum Shift Keying is the digital modulation method used in 2G GSM.
- ❓ **Why do we use it?** It has a **constant amplitude (constant envelope)**.
- ⚙️ **How it works:**
  - Because the signal level doesn't jump up and down, phone transmitters can use cheap, high-efficiency **Class-C power amplifiers**. This saves smartphone battery.
  - Bits pass through a Gaussian filter ($BT = 0.3$) to round sharp corners, preventing interference with neighbor channels.
- 🎯 **MCQ Secret:** "GSM modulation scheme with constant envelope" $\implies$ **GMSK**.

---

### 3. WCDMA (3G UMTS) Basics
- 💡 **What is it?** The 3G technology standard in Europe and Bangladesh.
- 🔢 **Numbers to Remember:**
  - Nominal Channel Bandwidth: **5 MHz**.
  - Standard Chip Rate: **3.84 Mcps** (Mega chips per second).
  - *(Note: American CDMA2000 uses 1.2288 Mcps in 1.25 MHz channel).*
- 🎯 **MCQ Secret:** "Chip rate of WCDMA across 5 MHz" $\implies$ **3.84 Mcps**.

---

### 4. 4G LTE Air Interface (Downlink vs Uplink)
- 💡 **Downlink (Tower $\to$ Phone): OFDMA**
  - Sends data over thousands of parallel subcarriers.
  - Immune to multipath reflections and echo interference.
- 💡 **Uplink (Phone $\to$ Tower): SC-FDMA (Single-Carrier FDMA)**
  - ❓ **Why not OFDMA on Uplink?** OFDMA has a high Peak-to-Average Power Ratio (PAPR), which drains phone batteries fast and needs costly linear amplifiers.
  - SC-FDMA has a **much lower PAPR**, saving phone battery life!
- 🔢 **Must-Remember LTE Numbers:**
  - **Subcarrier Spacing (SCS):** Fixed at **15 kHz**.
  - **Radio Frame Duration:** **10 ms** (has 10 subframes of 1 ms each).
  - **Time Slot Duration:** **0.5 ms** (2 slots = 1 subframe = 1 ms TTI).
  - **Resource Block (RB):** 12 subcarriers $\times$ 1 slot ($12 \times 15\text{ kHz} = 180\text{ kHz}$ wide).
  - **Symbols per Slot:** **7 OFDM symbols** (Normal Cyclic Prefix) or 6 symbols (Extended Cyclic Prefix).
  - **PRB Pair:** Smallest scheduled resource over 1 ms ($12 \text{ carriers} \times 14 \text{ symbols} = 168 \text{ Resource Elements}$).
  - **Max Single Carrier Bandwidth:** **20 MHz** (100 Resource Blocks).
- 🎯 **MCQ Secret:**
  - "LTE Downlink access" $\implies$ **OFDMA**.
  - "LTE Uplink access" $\implies$ **SC-FDMA** (to lower PAPR).
  - "Subcarrier spacing in LTE" $\implies$ **15 kHz**.

---

### 5. Cyclic Prefix (CP)
- 💡 **What is it?** Copying the tail end of an OFDM symbol and putting it at the front.
- ❓ **Why use it?** Eliminates **Inter-Symbol Interference (ISI)** caused by delayed multipath reflections and preserves subcarrier orthogonality.
- 🎯 **MCQ Secret:** "Purpose of Cyclic Prefix" $\implies$ **Eliminate ISI and maintain orthogonality.**

---

### 6. 5G New Radio (NR) Scalable Numerology
Unlike LTE's fixed 15 kHz, 5G subcarrier spacing can scale using parameter $\mu$ (mu):

$$\Delta f = 15 \times 2^\mu \text{ kHz}$$

- $\mu = 0 \implies 15\text{ kHz}$ (Sub-3 GHz FDD coverage).
- $\mu = 1 \implies 30\text{ kHz}$ (3.5 GHz C-band, standard for 5G data).
- $\mu = 2 \implies 60\text{ kHz}$.
- $\mu = 3 \implies 120\text{ kHz}$ (mmWave high speed).
- $\mu = 4 \implies 240\text{ kHz}$ (mmWave beam sync).
- 🎯 **MCQ Secret:** "5G NR subcarrier formula" $\implies$ $\mathbf{\Delta f = 15 \times 2^\mu\text{ kHz}}$.

---

### 7. 5G Frequency Ranges (FR1 vs FR2)
- **FR1 (Sub-7 GHz):** 410 MHz to 7.125 GHz. Max single carrier = **100 MHz**.
- **FR2 (mmWave):** 24.25 GHz to 52.6 GHz. Max single carrier = **400 MHz**.
- 🎯 **MCQ Secret:** "FR1 range" $\implies$ **410 MHz to 7.125 GHz (Sub-7 GHz)**.

---

### 8. Handover: Hard vs Soft Handover
- **Hard Handover ("Break-Before-Make"):**
  - Phone cuts off old base station before connecting to new one.
  - Used in: **2G GSM**, **4G LTE**, and **5G NR**.
- **Soft Handover ("Make-Before-Break"):**
  - Phone connects to new base station *while still talking* to the old one.
  - Used in: **3G WCDMA**.
- ❓ **Why doesn't 4G LTE support soft handover?**
  - LTE has a flat architecture with **no Radio Network Controller (RNC)**. Scheduling is done independently inside each eNodeB, making multi-tower combining impractical.
- 🎯 **MCQ Secret:** "Why LTE has only hard handover?" $\implies$ **No RNC; scheduling is distributed inside eNodeB.**

---

### 9. Massive MIMO & 3D Beamforming
- **Massive MIMO:** Tower uses 32 or 64 antennas (e.g. 64T64R).
- **3D Beamforming:** Instead of spraying radio power everywhere, the tower focuses sharp radio beams straight at active users in both horizontal (azimuth) and vertical (elevation) directions.
- 🎯 **MCQ Secret:** "Focuses radio signals toward user and cuts interference" $\implies$ **3D Digital Beamforming**.

---

### 10. Cell Synchronization & Physical Cell ID (PCI)
- Phone searches for cell using two signals:
  1. **PSS (Primary Synchronization Signal):** Gives slot timing and sub-ID ($0, 1, 2$).
  2. **SSS (Secondary Synchronization Signal):** Gives frame timing and group ID ($0$ to $167$).
- **PCI Formula:**
  $$\text{PCI} = 3 \times N_{ID}^{(1)} + N_{ID}^{(2)}$$
  - Total PCIs in LTE = $3 \times 168 = \mathbf{504}$. (In 5G NR, it is **1008**).
- 🎯 **MCQ Secret:** "Total PCIs in LTE" $\implies$ **504**.

---

### 11. Modulation Order (64-QAM vs 256-QAM)
- Bits per symbol = $\log_2(M)$.
- 64-QAM ($2^6$) carries **6 bits/symbol**.
- 256-QAM ($2^8$) carries **8 bits/symbol**.
- Speed advantage of 256-QAM over 64-QAM:
  $$\frac{8 - 6}{6} = \frac{2}{6} = \mathbf{33.33\% \text{ higher data rate}}.$$
- 🎯 **MCQ Secret:** "Advantage of 256-QAM over 64-QAM" $\implies$ **8 bits vs 6 bits (33.3% increase)**.

---

## Topic 02: Telecom Basics

### 1. Nyquist Sampling Theorem & DS0 Voice Channel
- 💡 **Nyquist Theorem:** Minimum sampling rate must be at least double the highest signal frequency:
  $$f_s \ge 2 \times f_{\max}$$
- **Telephone Voice:** Band-limited to 4 kHz ($300\text{ Hz}$ to $3400\text{ Hz}$).
- **Minimum Sampling Rate:**
  $$f_s = 2 \times 4000 = \mathbf{8,000\text{ samples/second}}$$
  - Sampling interval $T_s = 1/8000 = 125\ \mu\text{s}$.
- **DS0 Bit Rate (Digital Signal 0):**
  - Each sample is encoded in **8 bits** using PCM.
  - Bit rate = $8,000 \times 8 = \mathbf{64\text{ kbps}}$.
  - A 64 kbps channel is the fundamental voice channel in telecom, called **DS0**.
- 🎯 **MCQ Secret:**
  - "Sampling rate for 4 kHz telephone voice" $\implies$ **8,000 samples/sec**.
  - "Bit rate of DS0 voice channel" $\implies$ **64 kbps**.

---

### 2. Companding: A-Law vs $\mu$-Law
- 💡 **What is it?** Compressing loud voices and expanding quiet voices so quantization noise is small for quiet speech.
- **A-Law ($A = 87.6$):** Used in **Europe, Bangladesh, and most of the world**.
- **$\mu$-Law ($\mu = 255$):** Used in **North America and Japan**.
- 🎯 **MCQ Secret:** "Companding standard in Bangladesh/Europe" $\implies$ **A-law ($A=87.6$)**.

---

### 3. Transmission Lines: European E1 vs American T1
| Parameter | European E1 System | American T1 System |
| :--- | :--- | :--- |
| **Gross Bit Rate** | **2.048 Mbps** | **1.544 Mbps** |
| **Total Channels (Time Slots)** | **32 time slots** (TS0 to TS31) | 24 channels |
| **Frame Rate** | 8,000 frames/sec ($125\ \mu\text{s}$) | 8,000 frames/sec ($125\ \mu\text{s}$) |
| **Bits per Slot** | 8 bits | 8 bits |
| **Gross Calculation** | $32 \times 8 \times 8000 = \mathbf{2.048\text{ Mbps}}$ | $24 \times 8 + 1 \times 8000 = \mathbf{1.544\text{ Mbps}}$ |
| **Dedicated Time Slots** | **TS0:** Frame Alignment (Sync/FAW/CRC4)<br>**TS16:** Signaling (SS7 / CAS) | In-band / bit-robbing |
| **User Voice Channels** | **30 channels** (TS1-15, TS17-31) | 24 channels |

- 🎯 **MCQ Secret:**
  - "E1 gross bit rate" $\implies$ **2.048 Mbps** (32 channels).
  - "Which time slots for sync and signaling in E1?" $\implies$ **TS0 for sync, TS16 for signaling**.
  - "How many user voice channels in E1?" $\implies$ **30 channels**.

---

### 4. Channel Capacity: Nyquist vs Shannon
1. **Nyquist Formula (Noiseless Channel):**
   $$C = 2B \log_2(M)$$
   - *Example:* Bandwidth $B = 4\text{ kHz}$, signal levels $M = 16$:
     $$C = 2 \times 4000 \times \log_2(16) = 8000 \times 4 = \mathbf{32\text{ kbps}}.$$
2. **Shannon Formula (Noisy AWGN Channel):**
   $$C = B \log_2(1 + \text{SNR})$$
   - *Example:* $B = 3\text{ kHz}$, $\text{SNR} = 31$:
     $$C = 3000 \times \log_2(1 + 31) = 3000 \times \log_2(32) = 3000 \times 5 = \mathbf{15\text{ kbps}}.$$
- 🎯 **MCQ Secret:**
  - Noiseless $\implies$ $2B\log_2(M)$.
  - Noisy / SNR $\implies$ $B\log_2(1+\text{SNR})$.

---

### 5. Decibel Math (dBm & Watts)
- **dBm** is power relative to 1 milliwatt ($1\text{ mW}$):
  $$P(\text{dBm}) = 10 \log_{10}\left(\frac{P}{1\text{ mW}}\right)$$
- Quick Conversion Table:
  - $1\text{ mW} = \mathbf{0\text{ dBm}}$
  - $10\text{ mW} = \mathbf{10\text{ dBm}}$
  - $100\text{ mW} = \mathbf{20\text{ dBm}}$
  - $1\text{ W} = 1,000\text{ mW} = \mathbf{30\text{ dBm}}$
  - $10\text{ W} = 10,000\text{ mW} = \mathbf{40\text{ dBm}}$
- 🎯 **MCQ Secret:** "10 Watts in dBm" $\implies$ **40 dBm**.

---

### 6. Traffic Engineering & Erlang Formulas
- 💡 **What is an Erlang?** A measure of telephone traffic intensity.
  - **1 Erlang = 1 voice circuit continuously busy for 1 hour** (3,600 call-seconds or 60 call-minutes).
- **Traffic Intensity Formula:**
  $$A = \lambda \times H$$
  - $\lambda$ = arrival rate (calls/hour).
  - $H$ = holding duration per call (in hours).
  - *Example:* 1,200 calls during busy hour, each lasting 3 minutes ($3/60 = 0.05\text{ hr}$):
    $$A = 1200 \times 0.05 = \mathbf{60\text{ Erlangs}}.$$
- **Erlang-B vs Erlang-C:**
  - **Erlang-B (Blocked Calls Cleared - BCC):** If all lines are busy, the call is **immediately dropped/lost** (no queue). Used for telephone circuit dimensioning.
  - **Erlang-C (Blocked Calls Delayed - BCD):** Blocked calls wait in a **queue** (FIFO) until a line is free. Used for call centers.
- **Grade of Service (GoS):** Probability that a call is blocked during the busy hour (e.g. $\text{GoS} = 0.01$ means 1% blocking).
- 🎯 **MCQ Secret:** "Erlang-B model assumes?" $\implies$ **Blocked calls are immediately cleared (lost) without queuing.**

---

### 7. Optical Transmission & SDH
- **SDH (Synchronous Digital Hierarchy):**
  - **STM-1:** Base rate = **155.52 Mbps**.
  - **STM-4:** $4 \times 155.52 = \mathbf{622.08\text{ Mbps}}$.
  - **STM-16:** $\approx \mathbf{2.5\text{ Gbps}}$ (2488.32 Mbps).
  - **STM-64:** $\approx \mathbf{10\text{ Gbps}}$ (9953.28 Mbps).
- **PDH (Plesiochronous Digital Hierarchy):** "Plesio" means *almost* synchronous. Clocks drift slightly, requiring **bit stuffing (justification)**.
- **Optical Fiber Attenuation at 1550 nm:** Minimum loss window in silica glass is approximately **0.2 dB/km**.
- **Chromatic Dispersion:** Light of slightly different wavelengths travels at slightly different speeds in glass, causing light pulses to spread out in time.
- 🎯 **MCQ Secret:**
  - "STM-1 transmission bit rate" $\implies$ **155.52 Mbps**.
  - "Bit stuffing in PDH is needed for" $\implies$ **Clock frequency drift / jitter between nearly synchronous elements.**
  - "Fiber attenuation at 1550 nm" $\implies$ **~0.2 dB/km**.

---

### 8. Signaling System No. 7 (SS7)
- Out-of-band signaling system for telephone networks.
- **ISUP (ISDN User Part):** Sets up, manages, and tears down telephone calls.
- **MAP (Mobile Application Part):** Mobile roaming, location updates, SMS routing.
- **TCAP:** Database queries (800-numbers, HLR lookups).
- 🎯 **MCQ Secret:** "Protocol layer for telephone call establishment in SS7" $\implies$ **ISUP**.

---

## Topic 03: Radio Communication Basics

### 1. Free Space Propagation & Path Loss
- **Friis Formula:** Received power drops with the square of distance:
  $$P_r \propto \frac{1}{d^2}$$
- **FSPL Formula (Free Space Path Loss in dB):**
  $$\text{FSPL(dB)} = 20\log_{10}(d\text{ [km]}) + 20\log_{10}(f\text{ [MHz]}) + 32.44$$
  - *Golden Rule:* Doubling either distance or frequency adds **+6.02 dB** of loss.
- 🎯 **MCQ Secret:** "Free space received power scales with distance as" $\implies$ **Inversely proportional to $d^2$ ($1/d^2$)**.

---

### 2. Three Radio Propagation Mechanisms
1. **Reflection:** Radio wave bounces off large surfaces (Earth's surface, buildings) whose size is **much larger than $\lambda$**.
2. **Diffraction:** Wave bends around sharp knife-edges into shadow zones.
3. **Scattering:** Wave hits small objects (raindrops, street signs, leaves) whose size is **comparable to or smaller than $\lambda$**.
- 🎯 **MCQ Secret:** "Wave encounters obstruction much larger than wavelength" $\implies$ **Reflection**.

---

### 3. Multipath Fading: Rayleigh vs Rician
- **Rayleigh Fading:** Occurs when there is **NO Line-of-Sight (NLOS)**. The signal is made of many scattered waves. Common in dense cities.
- **Rician Fading:** Occurs when there is a **strong direct Line-of-Sight (LOS)** path plus scattered waves.
- **Rician $K$-Factor:**
  $$K = \frac{\text{Power in LOS path}}{\text{Power in scattered paths}}$$
  - If $K = 0 \implies$ Rician degrades to Rayleigh fading.
- **Shadowing (Slow Fading):** Caused by large hills and buildings. Follows a **Log-Normal distribution** (Gaussian in dB).
- 🎯 **MCQ Secret:**
  - "Fading with NO dominant LOS path" $\implies$ **Rayleigh fading**.
  - "Rician K-factor represents" $\implies$ **Ratio of dominant LOS power to diffuse scattered power**.
  - "Slow fading distribution" $\implies$ **Log-Normal distribution**.

---

### 4. Fresnel Zone & Clearance
- **Fresnel Zone:** An elliptical clearance zone between microwave towers.
- **60% Rule:** At least **60% of the 1st Fresnel zone ($0.6 F_1$)** must be completely clear of trees, hills, and buildings to avoid diffraction loss.
- 🎯 **MCQ Secret:** "Fresnel clearance percentage needed" $\implies$ **At least 60%**.

---

### 5. Antennas, VSWR & Downtilt
- **Half-Wave Dipole Gain:** Directivity over an isotropic radiator = **2.15 dBi** (0 dBd).
  $$G(\text{dBi}) = G(\text{dBd}) + 2.15$$
- **Half-Power Beamwidth (HPBW):** Angular width between the **-3 dB (half-power)** points of the main beam.
- **VSWR (Voltage Standing Wave Ratio):**
  $$\text{VSWR} = \frac{1 + |\Gamma|}{1 - |\Gamma|}$$
  - $\text{VSWR} = 1.0:1 \implies$ Perfect theoretical match ($|\Gamma| = 0$, Return Loss = $\infty\text{ dB}$, zero reflected power).
  - If $|\Gamma| = 0.2 \implies \text{VSWR} = \frac{1.2}{0.8} = \mathbf{1.5:1}$.
- **Electrical vs Mechanical Downtilt:**
  - **Mechanical Tilt:** Physically bends antenna bracket down. Distorts horizontal pattern (creates butterfly shape).
  - **Electrical Tilt:** Changes RF phase feed to antenna elements. Tilts beam cleanly and uniformly in all directions.
- **Cross-Polarization ($\pm 45^\circ$):** Two slant radiators inside one radome provide polarization diversity against fading in compact size.
- 🎯 **MCQ Secret:**
  - "Ideal half-wave dipole gain over isotropic" $\implies$ **2.15 dBi**.
  - "VSWR of 1.0:1 means" $\implies$ **Perfect impedance match with zero reflected power**.
  - "Reflection coefficient 0.2 gives VSWR" $\implies$ **1.5:1**.
  - "Electrical downtilt advantage" $\implies$ **Maintains uniform horizontal beamwidth across all azimuths**.

---

### 6. Doppler Shift & Channel Dynamics
- **Doppler Shift:** Moving toward tower at speed $v$ shifts received frequency:
  $$f_d = \frac{v}{\lambda} \cos\theta$$
  - *Example:* Speed $v = 30\text{ m/s}$ ($108\text{ km/h}$), Frequency $900\text{ MHz}$ ($\lambda = 0.333\text{ m}$):
    $$f_d = \frac{30}{0.333} = \mathbf{90\text{ Hz}}.$$
- **Coherence Time ($T_c$):** Time duration the channel stays unchanged. Inversely proportional to Doppler spread:
  $$T_c \approx \frac{1}{f_m}$$
  - Fast speed $\implies$ High Doppler $\implies$ Short $T_c \implies$ **Fast fading**.
- **Coherence Bandwidth ($B_c$):** Frequency band that fades equally. Inversely proportional to RMS delay spread ($\sigma_\tau$):
  $$B_c \approx \frac{1}{5\sigma_\tau}$$
  - Signal bandwidth $> B_c \implies$ **Frequency-selective fading**.
  - Signal bandwidth $< B_c \implies$ **Flat fading**.
- 🎯 **MCQ Secret:**
  - "Coherence time is inversely proportional to" $\implies$ **Maximum Doppler spread ($f_m$)**.
  - "Coherence bandwidth is inversely proportional to" $\implies$ **RMS delay spread ($\sigma_\tau$)**.
  - "Signal bandwidth wider than coherence bandwidth causes" $\implies$ **Frequency-selective fading**.

---

### 7. Atmospheric Effects & Radio Horizon
- **Tropospheric Ducting:** Temperature inversion traps VHF/UHF waves between air layers, bending them along Earth's curvature to travel hundreds of km beyond the normal horizon.
- **Rain Attenuation:** Raindrops absorb and scatter microwaves. Becomes severe **above 10 GHz** (impacts 18 GHz, 23 GHz, 80 GHz backhaul).
- **Radio Horizon Formula ($4/3$ Earth model):**
  $$d(\text{km}) \approx 4.12 \sqrt{h\text{ [m]}}$$
- 🎯 **MCQ Secret:**
  - "Tropospheric ducting" $\implies$ **Trapping waves due to steep negative refractive index gradient**.
  - "Rain attenuation becomes severe above" $\implies$ **10 GHz**.
  - "Radio horizon formula" $\implies$ **$4.12\sqrt{h}$**.

---

## Topic 04: Cellular Network Concepts

### 1. The Cellular Idea & Frequency Reuse
- 💡 **The Problem:** Radio spectrum is limited. One high-power tower cannot serve millions of phone calls.
- ⚙️ **The Solution:** Divide the map into small hexagonal cells. Reuse the same frequencies in cells located far enough apart so they don't interfere.
- 🎯 **MCQ Secret:** "Primary objective of hexagonal cells" $\implies$ **Enable frequency reuse across non-adjacent cells to expand system capacity.**

---

### 2. Cluster Size Formula ($N$)
A cluster is a group of $N$ cells using all available frequencies:
$$N = i^2 + ij + j^2$$
- Valid cluster sizes: $N = 1, 3, 4, 7, 9, 12, 13, 19, 21\dots$
- 🎯 **MCQ Secret:** "Cluster size formula" $\implies$ $\mathbf{N = i^2 + ij + j^2}$.

---

### 3. Co-Channel Reuse Ratio ($Q$) & $S/I$
- **Co-Channel Cells:** Cells using the exact same radio frequencies.
- **Reuse Ratio ($Q$):**
  $$Q = \frac{D}{R} = \sqrt{3N}$$
  - For $N = 7 \implies Q = \sqrt{21} \approx \mathbf{4.58}$.
- **Signal-to-Interference Ratio ($S/I$):**
  Assuming hexagonal cells, an omni base station receives interference from **6 first-tier co-channel cells**. With path loss exponent $n=4$:
  $$\frac{S}{I} = \frac{Q^4}{6} = \frac{(4.58)^4}{6} = \frac{441}{6} = 73.5 \implies \mathbf{18.7\text{ dB}}.$$
  - This matches the GSM standard target of $18\text{ dB}$.
- 🎯 **MCQ Secret:**
  - "Co-channel reuse ratio for N=7" $\implies$ **4.58**.
  - "S/I for N=7 and path loss exponent 4" $\implies$ **~18.7 dB**.

---

### 4. Co-Channel vs Adjacent Channel Interference
- **Co-Channel Interference (CCI):** Caused by cells using the **exact same frequency**. Reduced by increasing cluster size $N$ or sectoring.
- **Adjacent Channel Interference (ACI):** Caused by signals in **neighboring frequency channels** leaking in due to imperfect filters. Controlled by never assigning adjacent channels to the same cell site.
- 🎯 **MCQ Secret:** "Difference between CCI and ACI" $\implies$ **CCI uses exact same frequency; ACI is from immediately adjacent frequencies.**

---

### 5. Cell Sectoring & Capacity
- **Cell Sectoring:** Replacing omnidirectional antennas with directional sector antennas (typically **three $120^\circ$ sectors**).
- **The Magic:** In a $120^\circ$ sector, the phone receives interference from only **2 co-channel cells instead of 6**. This increases $S/I$ by **+4.77 dB**, allowing smaller cluster sizes and greater channel capacity.
- **Cell Splitting:** Subdividing heavily loaded macrocells into smaller microcells with lower power, increasing frequency reuse.
- 🎯 **MCQ Secret:** "How cell sectoring improves capacity" $\implies$ **Directional antennas reduce the number of co-channel interferers.**

---

### 6. Handover Hysteresis & Near-Far Problem
- **Hysteresis Margin:** Handover happens only when the new cell is stronger than the current cell by a margin:
  $$P_{\text{new}} > P_{\text{current}} + \Delta_{\text{hysteresis}}$$
  - Prevents the **"Ping-Pong effect"** (rapid bouncing back and forth).
- **Near-Far Problem in CDMA:** A user near the tower transmits with high power and drowns out a user far away. Solved by **fast closed-loop power control (1500 times/second)**.
- 🎯 **MCQ Secret:**
  - "Hysteresis margin prevents" $\implies$ **Ping-Pong handover**.
  - "Near-Far problem in CDMA is solved by" $\implies$ **Fast power control**.

---

## Topic 05: Mobile Core & Backhaul

### 1. Transport Terminology
- **Fronthaul:** Antenna/RU to BBU/DU.
- **Midhaul:** DU to CU (over **F1 interface**).
- **Backhaul:** Base Station (eNodeB/gNodeB) to Core Network (EPC/5GC).
- 🎯 **MCQ Secret:** "Backhaul connects" $\implies$ **Base Station Site to Core Network (EPC/5GC).**

---

### 2. 4G LTE Backhaul Interfaces & Protocols
- **S1-MME (Control Plane):** Connects eNodeB to MME. Transports signaling messages (Attach, Handover, Paging). Uses **SCTP (Stream Control Transmission Protocol)** over IP.
- **S1-U (User Plane):** Connects eNodeB to Serving Gateway (SGW). Transports user data packets. Uses **GTP-U encapsulated in UDP port 2152**.
- **X2 Interface:** Directly connects neighboring eNodeBs for fast handover and interference coordination.
- 🎯 **MCQ Secret:**
  - "eNodeB to MME interface" $\implies$ **S1-MME (S1-C)**.
  - "Transport protocol for S1-MME and X2-C" $\implies$ **SCTP**.
  - "S1-U transport" $\implies$ **GTP-U over UDP port 2152**.

---

### 3. IP-RAN & Clock Synchronization
- Modern backhaul uses **IP/MPLS over Carrier Ethernet and DWDM (IP-RAN)**.
- **Segment Routing (SR-MPLS):** Replaces legacy LDP and RSVP-TE, simplifying configuration.
- **Synchronization in Packet Networks:**
  - **SyncE (Synchronous Ethernet - G.8261/G.8262):** Physical layer (Layer 1) **frequency/clock speed** synchronization.
  - **IEEE 1588v2 PTP (Precision Time Protocol):** Packet timestamping for **sub-microsecond phase and Time-of-Day (ToD)** alignment (crucial for TDD and 5G).
- **Adaptive Modulation and Coding (AMC) in Microwave:** Drops from 1024-QAM to QPSK during heavy rain so backhaul link stays connected.
- 🎯 **MCQ Secret:**
  - "Delivers sub-microsecond phase/time sync in packet backhaul" $\implies$ **IEEE 1588v2 PTP**.
  - "Role of SyncE" $\implies$ **Physical-layer frequency (clock) synchronization over Ethernet**.
  - "Microwave dynamically changes modulation in rain via" $\implies$ **Adaptive Modulation and Coding (AMC)**.

---

## Topic 06: Packet-Switched Networks

### 1. GPRS & EDGE (2.5G & 2.75G)
- **GPRS (General Packet Radio Service):** The first packet data technology added on top of GSM.
  - **SGSN (Serving GPRS Support Node):** Tracks phone location, security, and routes packets to/from radio towers (PCU/BSC).
  - **GGSN (Gateway GPRS Support Node):** Gateway to the external Internet; gives IP addresses to phones.
- **EDGE:** Upgraded modulation to **8-PSK (3 bits/symbol)**, making data **3 times faster** than GPRS (up to 384 kbps) on the same 200 kHz GSM channels.
- 🎯 **MCQ Secret:**
  - "First packet-switched mobile data technology" $\implies$ **GPRS**.
  - "GPRS node that interfaces with external Internet and allocates IP" $\implies$ **GGSN**.
  - "GPRS node that tracks mobile location" $\implies$ **SGSN**.
  - "Modulation that made EDGE 3x faster" $\implies$ **8-PSK**.

---

### 2. PDP Context & APN
- **PDP Context (Packet Data Protocol Context):** A data record kept in the phone, SGSN, and GGSN. Stores the phone's IP address, APN, subscribed QoS, and tunnel IDs.
- **APN (Access Point Name):** A text string (like `"internet"` or `"ims"`) that tells the core network which gateway to connect to.
- **GTP Ports (Must Memorize!):**
  - **GTP-U (User Plane):** Carries actual user data packets over **UDP port 2152**.
  - **GTP-C (Control Plane):** Tunnel creation and management over **UDP port 2123**.
- 🎯 **MCQ Secret:**
  - "Contains session info, IP address, APN, QoS" $\implies$ **PDP Context**.
  - "Identifies external network subscriber wants to connect with" $\implies$ **Access Point Name (APN)**.
  - "GTP-U packets use UDP destination port" $\implies$ **2152**.

---

### 3. 4G LTE EPS Bearers & QCI
- **Default EPS Bearer:** Created automatically when phone turns on (Initial Attach). Stays active, gives the phone its IP address, best-effort non-GBR internet.
- **Dedicated EPS Bearer:** Created on-demand for special high-priority apps (e.g. **VoLTE voice**). Shares the same IP address as Default Bearer, but gets guaranteed bit rate (GBR).
- **Traffic Flow Template (TFT):** Packet filters that look at IP/ports and sort outgoing packets into Default vs Dedicated bearers.
- **QCI (QoS Class Identifier):** Scalar priority level (1 to 9):
  - **QCI = 1:** Conversational Voice (VoLTE), GBR, 100 ms delay budget, packet loss $10^{-2}$.
  - **QCI = 5:** IMS SIP Signaling, non-GBR, 100 ms delay budget.
  - **QCI = 9:** Default Best-Effort Internet browsing, non-GBR, 300 ms delay budget.
- 🎯 **MCQ Secret:**
  - "Bearer established during initial attach providing IP" $\implies$ **Default Bearer**.
  - "Bearer for VoLTE voice" $\implies$ **Dedicated Bearer (QCI = 1)**.
  - "QCI 1 delay budget" $\implies$ **100 ms**.

---

## Topic 07: Network Function Virtualization (NFV)

### 1. What is NFV and Why do we need it?
- 💡 **The Problem:** Telecom operators had to buy heavy, proprietary, expensive hardware appliances (e.g. specialized boxes for MME, HSS, SGSN). Upgrading required replacing the whole box.
- ⚙️ **The Solution:** Developed by **ETSI**. Run telecom network functions as software on standard **Commercial Off-The-Shelf (COTS)** x86 IT servers!
- 🎯 **MCQ Secret:**
  - "Primary objective of NFV" $\implies$ **Replace dedicated proprietary hardware appliances with software on standard COTS servers.**
  - "Standards body that created NFV" $\implies$ **ETSI**.

---

### 2. The ETSI NFV Architecture (3 Parts)
1. **NFVI (NFV Infrastructure):** The physical hardware (compute servers, storage, switches) + Virtualization layer (KVM/ESXi hypervisors).
2. **VNFs (Virtual Network Functions):** Telecom software instances (e.g. virtual MME, virtual router).
3. **NFV MANO (Management and Orchestration):** The brain that runs everything:
   - **NFVO (Orchestrator):** Controls end-to-end network services across multiple data centers.
   - **VNFM (VNF Manager):** Manages the **lifecycle of individual VNFs** (instantiating, scaling up/down, healing, terminating).
   - **VIM (Virtualized Infrastructure Manager):** Controls compute, storage, and networking in a data center (e.g. **OpenStack, VMware vSphere**).
- 🎯 **MCQ Secret:**
  - "Three domains of ETSI NFV" $\implies$ **NFVI, VNFs, and NFV MANO**.
  - "Three core blocks of MANO" $\implies$ **NFVO, VNFM, and VIM**.
  - "VIM's role" $\implies$ **Controlling compute, storage, and network resources (e.g. OpenStack)**.
  - "VNFM's role" $\implies$ **Managing VNF lifecycle (instantiation, scaling, healing, termination)**.

---

### 3. Speed Boosters: DPDK & SR-IOV
- **The Problem:** Standard Linux networking is too slow for telecom line-rate traffic because of kernel interrupts and buffer copies.
- **DPDK (Data Plane Development Kit):** Bypasses the Linux kernel, reads packets directly from network card memory in user space using Poll Mode Drivers.
- **SR-IOV (Single Root I/O Virtualization):** Splits a physical PCIe network card into multiple virtual cards (VFs), allowing virtual machines to talk directly to hardware without passing through hypervisor virtual switches.
- **VNFs vs CNFs:** VNFs run in heavy Virtual Machines (VMs); CNFs (Cloud-Native Network Functions) run in lightweight **Kubernetes containers**, starting up in milliseconds.
- 🎯 **MCQ Secret:**
  - "Bypasses Linux kernel for fast packet processing" $\implies$ **DPDK**.
  - "Splits physical NIC to bypass hypervisor" $\implies$ **SR-IOV**.

---

## Topic 08: Cloud RAN (C-RAN) & Open RAN (O-RAN)

### 1. Traditional C-RAN (Centralized RAN)
- 💡 **What is it?** Moving Baseband Units (BBUs) away from hot, expensive cell tower shelters into a centralized, air-conditioned **BBU pool**, connecting to Remote Radio Heads (RRHs) on the tower via fiber optic **fronthaul**.
- 🎯 **MCQ Secret:** "Traditional C-RAN architecture" $\implies$ **Centralizing BBUs into a shared pool, connected to RRHs via optical fronthaul.**

---

### 2. Fronthaul: CPRI vs eCPRI
- **Legacy CPRI (Common Public Radio Interface):**
  - Sent constant, raw digitized IQ samples.
  - ⚠️ **The Problem in 5G:** In 5G Massive MIMO (64T64R, 100 MHz), legacy CPRI requires **$> 100\text{ Gbps}$ of constant fiber bandwidth per tower**, which is commercially impossible!
- **eCPRI (Enhanced CPRI):**
  - Packet-based protocol running over standard **Ethernet (IEEE 802.3)**.
  - Bandwidth **scales with actual user traffic** (saves 90% bandwidth during quiet hours).
  - One-way latency budget: **$100\ \mu\text{s}$ to $250\ \mu\text{s}$**.
- 🎯 **MCQ Secret:**
  - "Legacy fronthaul protocol for raw IQ data" $\implies$ **CPRI**.
  - "Why CPRI is unscalable for 5G Massive MIMO" $\implies$ **Transmits raw IQ at constant bit rate, demanding >100 Gbps per tower.**
  - "Packetized replacement running over Ethernet" $\implies$ **eCPRI**.

---

### 3. O-RAN (Open Radio Access Network)
- 💡 **Core Mission:** Break open proprietary vendor lock-in (Huawei, Ericsson, Nokia). Allow mixing and matching radios and basebands from different vendors using open, standardized interfaces.
- **Decomposed 5G gNodeB (3 Nodes):**
  1. **O-RU (Radio Unit):** RF filtering and **Low-PHY** (FFT/iFFT, digital beamforming).
  2. **O-DU (Distributed Unit):** **High-PHY** (modulation, coding, HARQ) + MAC + RLC.
  3. **O-CU (Central Unit):** PDCP, RRC, SDAP. Split into **O-CU-CP** (Control) and **O-CU-UP** (User Plane) over the **E1 interface**.
- **Standard Fronthaul Split:** **Split Option 7-2x** (between O-RU and O-DU).
- **RAN Intelligent Controllers (RIC):**
  - **Non-RT RIC:** Operates on time $> 1\text{ second}$ using AI/ML microservices called **rApps** (interfaces via **A1**).
  - **Near-RT RIC:** Operates on near-real-time ($10\text{ ms} - 1000\text{ ms}$) using pluggable **xApps** to control radio resources (interfaces via **E2**).
- 🎯 **MCQ Secret:**
  - "O-RAN decomposed 5G nodes" $\implies$ **O-RU, O-DU, O-CU**.
  - "O-RAN standardized fronthaul split" $\implies$ **Split Option 7-2x**.
  - "Connects Near-RT RIC to base stations" $\implies$ **E2 interface**.
  - "Near-RT RIC applications" $\implies$ **xApps** ($10\text{ ms}$ to $1\text{ s}$).
  - "Non-RT RIC applications" $\implies$ **rApps** ($> 1\text{ s}$).

---

## Topic 09: 5G Network Slicing

### 1. What is Network Slicing?
- 💡 **The Concept:** Creating multiple independent, isolated virtual networks (slices) on top of one physical 5G network.
- ❓ **Why?** A 4K video user needs **huge bandwidth**, an autonomous car needs **1 ms latency**, and a smart water meter needs **10-year battery life**. Instead of building three separate networks, 5G creates three virtual slices.
- 🎯 **MCQ Secret:** "Fundamental concept of 5G Network Slicing" $\implies$ **Creating multiple independent, isolated end-to-end logical networks on a shared physical infrastructure.**

---

### 2. S-NSSAI Slice Identifier (32 bits)
$$\text{S-NSSAI} = \text{SST (8 bits)} + \text{SD (24 bits)}$$
- **SST (Slice/Service Type - 8 bits):** Standard slice category.
- **SD (Slice Differentiator - 24 bits):** Optional operator tag to differentiate customers.

#### 3GPP Standardized SST Values (Must Memorize!)
| SST | Slice Type | What is it for? |
| :---: | :--- | :--- |
| **1** | **eMBB** (Enhanced Mobile Broadband) | High speed data, video streaming, AR/VR. |
| **2** | **URLLC** (Ultra-Reliable Low-Latency) | Mission-critical, self-driving cars, robotics ($\le 1\text{ ms}$). |
| **3** | **mMTC / MIoT** (Massive IoT) | Millions of low-power smart sensors/meters. |
| **4** | **V2X** (Vehicle-to-Everything) | Automotive crash avoidance & telemetry. |

- **Allowed NSSAI:** The network can assign a maximum of **8 slices simultaneously** to a phone.
- **NSSF (Network Slice Selection Function):** The 5G Core node that selects the slice. Communicates with AMF via **N22 interface**.
- 🎯 **MCQ Secret:**
  - "S-NSSAI acronym" $\implies$ **Single Network Slice Selection Assistance Information**.
  - "S-NSSAI components" $\implies$ **SST (8-bit) and SD (24-bit)**.
  - "SST value for URLLC" $\implies$ **SST = 2**.
  - "SST value for mMTC / Massive IoT" $\implies$ **SST = 3**.
  - "Max S-NSSAIs simultaneously allowed to a UE" $\implies$ **8**.
  - "Core function responsible for slice selection" $\implies$ **NSSF** (via N22).

---

## Topic 10: Packet Switching & Call Control

### 1. Datagram vs Virtual Circuit
- **Datagram (Connectionless - IP):** Each packet is independent and carries full destination IP. Routers route each packet individually. Packets may take different paths and arrive out of order.
- **Virtual Circuit (Connection-Oriented - ATM, X.25, MPLS):** A logical path is pre-established before sending data. All packets follow the exact same path in order using connection labels.
- 🎯 **MCQ Secret:** "Difference between Datagram and Virtual Circuit" $\implies$ **Datagram routes each packet independently by destination IP; Virtual Circuit pre-establishes a path.**

---

### 2. Four Components of Packet Delay
Total delay = Processing + Queuing + Transmission + Propagation:
$$d_{\text{nodal}} = d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}}$$
- **Transmission Delay:** Time to push all bits into the wire:
  $$d_{\text{trans}} = \frac{L}{R} \quad (L = \text{packet bits}, R = \text{link bps})$$
  - *Example:* Packet length $L = 1250\text{ bytes} = 10,000\text{ bits}$, Link rate $R = 100\text{ Mbps} = 10^8\text{ bps}$:
    $$d_{\text{trans}} = \frac{10,000}{10^8} = 10^{-4}\text{ s} = \mathbf{0.1\text{ ms}} = 100\ \mu\text{s}.$$
- **Propagation Delay:** Time for a bit to travel through the physical wire at light speed ($d/s$).
- 🎯 **MCQ Secret:**
  - "4 delay components" $\implies$ **Processing, Queuing, Transmission, Propagation**.
  - "Transmission delay for 1250 bytes at 100 Mbps" $\implies$ **0.1 ms (100 µs)**.

---

### 3. Session Initiation Protocol (SIP - RFC 3261)
- 💡 **What is it?** A text-based signaling protocol used to initiate, manage, and end VoIP / VoLTE calls.
- **Key SIP Methods (Commands):**
  - **INVITE:** Starts a call session.
  - **100 Trying:** Server acknowledges receiving INVITE.
  - **180 Ringing:** Callee phone is actively ringing!
  - **200 OK:** Callee answered the call (success).
  - **ACK:** Confirms final response received (3-way handshake).
  - **BYE:** Ends an active call.
  - **CANCEL:** Cancels a call before it has been answered.
  - **REGISTER:** Registers phone's IP with SIP Registrar.
- **Key SIP Response Codes:**
  - **1xx (Provisional):** 100 Trying, 180 Ringing, 183 Session Progress.
  - **2xx (Success):** 200 OK.
  - **4xx (Client Error):** 400 Bad Request, 404 Not Found (user does not exist), 486 Busy Here (callee is on another call).
- **Companion Protocols:**
  - **SDP (Session Description Protocol - RFC 4566):** Carried in SIP body. Negotiates IP, UDP ports, and audio codecs (e.g. AMR-WB).
  - **RTP (Real-time Transport Protocol - RFC 3550):** Carries the actual digitized voice audio over **UDP**.
  - **RTCP:** Monitors jitter, packet loss, and latency.
- 🎯 **MCQ Secret:**
  - "SIP RFC number" $\implies$ **RFC 3261**.
  - "Method to initiate call" $\implies$ **INVITE**.
  - "Method to end active call" $\implies$ **BYE**.
  - "180 Ringing status" $\implies$ **Provisional: Destination phone is actively ringing.**
  - "Carries real-time voice over UDP" $\implies$ **RTP (RFC 3550)**.

---

## Topic 11: Core Network Evolution

### 1. The Core Network Journey
- **2G / 3G:** Had two completely separate core networks:
  - **Circuit-Switched (CS):** MSC / VLR for voice calls.
  - **Packet-Switched (PS):** SGSN / GGSN for internet data.
- **4G LTE Evolved Packet Core (EPC):**
  - **Completely threw away Circuit Switching.**
  - Flat, pure **all-IP packet network**.
  - Voice became packet data (**VoLTE** via IMS). Phones without VoLTE use **CSFB (Circuit-Switched Fallback)**, temporarily dropping down to 2G/3G to make a voice call.
- **5G Core (5GC) - Service-Based Architecture (SBA):**
  - Built as cloud-native **microservices**.
  - Control functions talk to each other using standard **RESTful APIs (HTTP/2 with JSON over TCP)**.
- 🎯 **MCQ Secret:**
  - "4G architectural change regarding circuit switching" $\implies$ **Completely eliminated CS domain; flat all-IP packet architecture.**
  - "Handset without VoLTE makes voice call via" $\implies$ **CSFB (Circuit-Switched Fallback) to 2G/3G.**
  - "5G Core control plane design paradigm" $\implies$ **Service-Based Architecture (SBA) with HTTP/2 and JSON over TCP.**

---

### 2. 4G to 5G Node Mapping Table (Must Memorize!)
| 4G EPC Node | 5G Core Equivalent | What is its job? |
| :--- | :--- | :--- |
| **MME** | **AMF** (Access & Mobility) | Handles connection, registration, and mobility tracking. |
| **MME (Session) + PGW-C** | **SMF** (Session Management) | Creates PDU sessions and gives IP addresses to phones. |
| **SGW + PGW (User Plane)** | **UPF** (User Plane Function) | Routes and forwards user data packets; applies QoS. |
| **HSS** | **UDM** (Logic) + **UDR** (Database) | **UDM:** Stateless authentication credentials.<br>**UDR:** Stateful SQL/NoSQL subscriber database. |
| **PCRF** | **PCF** (Policy Control) | Dynamic QoS and data throttling rules. |
| *(New in 5G)* | **NRF** (Network Repository) | Microservice registry. All 5G functions register and discover each other here. |
| *(New in 5G)* | **NEF** (Network Exposure) | Safely exposes 5G Core APIs to external businesses. |

---

### 3. CUPS (Control & User Plane Separation)
- In 4G Rel-14, gateways were split into Control (SGW-C, PGW-C) and User Plane (SGW-U, PGW-U).
- In 5G, SMF (control) and UPF (user plane) talk over the **N4 interface** using **PFCP (Packet Forwarding Control Protocol - TS 29.244)**.
- 🎯 **MCQ Secret:**
  - "5G node combining MME mobility" $\implies$ **AMF**.
  - "5G node handling session and IP allocation" $\implies$ **SMF**.
  - "5G node handling packet routing and forwarding" $\implies$ **UPF**.
  - "5G functions replacing 4G HSS" $\implies$ **UDM (logic) and UDR (database)**.
  - "5G service discovery function" $\implies$ **NRF**.
  - "Protocol between SMF and UPF" $\implies$ **PFCP (Packet Forwarding Control Protocol)**.

---

## Topic 12: Call Flows, Session & Mobility Control

### 1. 4G Initial Attach vs 5G Registration
When your phone turns on:
1. Connects to radio tower (RRC Connection).
2. Sends Attach Request (4G) or Registration Request (5G) to MME / AMF.
3. Authenticates with HSS / UDM (EPS-AKA / 5G-AKA).
4. Core allocates an IP address and sets up default bearer / PDU session.
5. Phone is now connected to the internet!
- 🎯 **MCQ Secret:** "5G SA initial procedure corresponding to LTE Attach" $\implies$ **Registration Procedure (Initial Registration)**.

---

### 2. 5G RRC States (3 States)
1. **RRC_IDLE:** Phone sleeps to save battery; core knows phone location at Tracking Area level.
2. **RRC_CONNECTED:** Active radio data transmission.
3. **RRC_INACTIVE (Brand new in 5G!):**
   - Radio link sleeps to save phone battery.
   - 🌟 **The Magic:** The tower (gNodeB) and 5GC **keep the phone's context and connection alive**.
   - When the phone wakes up, it reconnects **almost instantly without dozens of signaling round-trips**!
- 🎯 **MCQ Secret:**
  - "Three RRC states in 5G NR" $\implies$ **RRC_IDLE, RRC_INACTIVE, RRC_CONNECTED**.
  - "Advantage of RRC_INACTIVE" $\implies$ **Ultra-fast transition back to Connected mode with minimal signaling overhead.**

---

### 3. Tracking Areas & Paging
- **Tracking Area (TA):** A cluster of cells. The phone can move inside its assigned **Tracking Area List (TAL)** without notifying the network.
- **Tracking Area Update (TAU):** Sent by phone when:
  1. It moves into a cell **outside its assigned TAL**.
  2. The **periodic timer ($T_{3412}$)** expires (proves phone is still alive).
- **Paging:** When someone calls an idle phone, the core network tells all base stations in the phone's TAL to broadcast a paging message. The phone hears it and sends a **Service Request**.
- **Handover Event A3:** The main handover trigger in LTE/5G. Fires when a neighbor cell becomes an offset amount better than the serving cell.
- 🎯 **MCQ Secret:**
  - "When does idle UE initiate TAU?" $\implies$ **When it reselects a cell not in its TAL, or when periodic timer T3412 expires.**
  - "What is Paging?" $\implies$ **Network broadcasts over a Tracking Area to locate an idle UE for incoming traffic.**
  - "Primary handover measurement event" $\implies$ **Event A3**.

---

## Topic 13: IMS & VoLTE Architecture

### 1. Why do we need IMS?
- 💡 4G LTE and 5G have **no circuit-switched telephone exchanges** (no MSC).
- ⚙️ **IMS (IP Multimedia Subsystem):** An open standard architecture that delivers carrier-grade VoIP, **VoLTE (Voice over LTE)**, and **VoNR (Voice over 5G)** over pure IP packet networks.

---

### 2. The CSCF Trio (Call Session Control Functions)
The heart of IMS consists of three SIP proxy servers:
1. **P-CSCF (Proxy-CSCF):**
   - **First point of contact** for the mobile phone.
   - Secures the phone connection over the **Gm interface** using **IPsec ESP**.
   - Talks to PCRF/PCF over the **Rx interface** to trigger a high-priority voice bearer (**QCI = 1**).
2. **I-CSCF (Interrogating-CSCF):**
   - The front door of the home IMS network.
   - Queries the HSS over the **Cx interface (Diameter)** to find which S-CSCF serves the user.
   - Hides internal network topology (**THIG** - Topology Hiding Interwork Gateway).
3. **S-CSCF (Serving-CSCF):**
   - The central **SIP Registrar** and session controller.
   - Evaluates **Initial Filter Criteria (iFC)** stored in the user profile to invoke Application Servers.

---

### 3. Gateways & Telephony Servers
- **TAS (Telephony Application Server):** Delivers traditional phone features (Caller ID, Call Forwarding, Call Waiting, Conference Calling). Talks to S-CSCF over the **ISC interface**.
- **BGCF (Breakout Gateway Control Function):** Decides routing when calling a traditional landline/PSTN number.
- **MGCF (Media Gateway Controller Function):** Translates SIP signaling into **ISUP** signaling for the PSTN, and commands the Media Gateway via **H.248 / Megaco**.
- **MGW (Media Gateway):** Converts packet audio (**RTP/UDP**) into traditional **TDM 64 kbps (DS0)** voice circuits.
- **ENUM (RFC 6116):** Translates dialed phone numbers (`+88017...`) into routable SIP URIs using DNS NAPTR records.
- 🎯 **MCQ Secret:**
  - "Three primary types of CSCF" $\implies$ **P-CSCF, I-CSCF, S-CSCF**.
  - "First contact point between UE and IMS, terminates IPsec" $\implies$ **P-CSCF** (Gm interface).
  - "Queries HSS over Cx (Diameter) to find S-CSCF and hides topology" $\implies$ **I-CSCF**.
  - "Acts as central SIP registrar and evaluates iFC" $\implies$ **S-CSCF**.
  - "Translates SIP to ISUP for PSTN" $\implies$ **MGCF**.
  - "Translates phone number to SIP URI via DNS" $\implies$ **ENUM**.

---

## Topic 14: Mobile User Data & Authentication

### 1. Subscriber & Handset Identifiers
- **IMSI (International Mobile Subscriber Identity):**
  - Permanent internal identity (up to 15 digits) burned inside SIM card.
  - Structure: **MCC** (Mobile Country Code, 3 digits, 470 for BD) + **MNC** (Mobile Network Code, 2-3 digits, 01 for GP, 04 for Teletalk) + **MSIN** (up to 10 digits).
- **MSISDN:** The public, dialable telephone number you dial (ITU-T E.164: Country Code 880 + National Destination Code 17 + Subscriber Number).
- **Difference:** IMSI is internal and stored on SIM; MSISDN is external and dialed by people.
- **IMEI (International Mobile Equipment Identity):** 15 digits uniquely identifying the **physical phone hardware** (TAC 8 digits + Serial 6 digits + Checksum 1 digit).
- **TMSI (2G/3G) / GUTI (4G):** Temporary identities assigned dynamically over the radio so your permanent IMSI is not broadcast in the clear.
- 🎯 **MCQ Secret:**
  - "IMSI structure" $\implies$ **MCC, MNC, MSIN**.
  - "Difference between IMSI and MSISDN" $\implies$ **IMSI is internal identifier stored on SIM; MSISDN is public dialable phone number.**
  - "Identifies physical phone hardware" $\implies$ **IMEI**.
  - "Purpose of TMSI and GUTI" $\implies$ **Protect subscriber privacy by avoiding sending cleartext IMSI over radio.**

---

### 2. 5G Privacy: SUPI & SUCI
- **SUPI (Subscription Permanent Identifier):** The 5G permanent IMSI equivalent.
- ⚠️ **The Problem:** In 2G, 3G, and 4G, phones sent cleartext IMSI over the air when first turning on. Rogue fake towers (**IMSI-Catchers / Stingrays**) exploited this to track users.
- 🌟 **5G Solution (SUCI):** The SIM card encrypts the SUPI using the operator's public key via **ECIES (Elliptic Curve Integrated Encryption Scheme)** to produce a **SUCI (Subscription Concealed Identifier)**. Your permanent ID is NEVER sent in cleartext over 5G!
- 🎯 **MCQ Secret:** "5G encryption scheme used to conceal SUPI into SUCI" $\implies$ **ECIES (Elliptic Curve Integrated Encryption Scheme)**.

---

### 3. Authentication Evolution (2G vs 3G/4G vs 5G)
- **2G GSM (Unilateral / One-Way Authentication):**
  - Network authenticated the phone, but the phone **could not authenticate the network**.
  - Flaw: Attackers set up fake base stations (IMSI-catchers) to spoof legitimate towers.
- **3G / 4G (EPS-AKA Mutual Authentication):**
  - Both sides authenticate each other!
  - Network sends **RAND** and **AUTN (Authentication Token)**. The SIM verifies the AUTN to confirm the tower is genuine before sending back **RES**.
  - **4G Authentication Vector (4-Tuple):** RAND, AUTN, XRES, $K_{\text{ASME}}$.
- **5G Security:**
  - Supported protocols: **5G-AKA** and **EAP-AKA'**.
  - **AUSF (Authentication Server Function):** Verifies serving network, derives anchor key **$K_{\text{SEAF}}$**.
  - **User Plane Integrity Protection:** Full cryptographic signing of user data packets to prevent packet tampering. Standard ciphers: **SNOW 3G, AES, and ZUC**.
- **SIM Security:**
  - Incorrect PIN 3 times $\implies$ locked; unlock with 8-digit **PUK**.
  - Incorrect PUK 10 times $\implies$ **SIM permanently dead!**
  - **eSIM (eUICC):** Miniature chip soldered into phone motherboard, supports Remote SIM Provisioning (RSP).
- 🎯 **MCQ Secret:**
  - "2G GSM authentication vulnerability" $\implies$ **One-way (unilateral) authentication; mobile could not authenticate network.**
  - "How 3G/4G solved it" $\implies$ **Mutual authentication using Authentication Token (AUTN).**
  - "4G Authentication Vector components" $\implies$ **RAND, AUTN, XRES, $K_{\text{ASME}}$**.
  - "5G authentication protocols" $\implies$ **5G-AKA and EAP-AKA'**.

---

## Topic 15: Telecom Registries

### 1. HLR, HSS, and 5G UDM/UDR
- **2G / 3G HLR (Home Location Register):** Permanent master database storing user profiles and the current address of the **VLR (Visitor Location Register)**. Talks via **SS7 MAP (Mobile Application Part)**.
- **4G HSS (Home Subscriber Server):** Combines HLR and AuC functions into one database, communicating via **Diameter over SCTP (S6a interface)**.
- **5G Core Decoupling:**
  - **UDM (Unified Data Management):** Stateless application logic for credentials and authorization.
  - **UDR (Unified Data Repository):** Stateful SQL/NoSQL database storing user profiles and policies, queried via **Nudr HTTP/2 REST APIs**.
- **Cancel Location:** Sent by HSS to the old MME/VLR when a user roams to a new area, ordering the old node to delete the outdated session.
- 🎯 **MCQ Secret:**
  - "Master database in 2G/3G" $\implies$ **HLR**.
  - "4G database replacing HLR and AuC" $\implies$ **HSS**.
  - "5G functions replacing 4G HSS" $\implies$ **UDM and UDR**.
  - "Protocol between MME and HSS" $\implies$ **Diameter (S6a)**.
  - "Protocol for HLR-VLR queries" $\implies$ **SS7 MAP**.

---

### 2. EIR (Equipment Identity Register)
- Database that tracks the status of physical phones using their **IMEI**.
- **3 Standard Lists:**
  1. **White List:** Genuine, type-approved devices allowed normal network access.
  2. **Grey List:** Phones under observation for suspected cloning or testing.
  3. **Black List:** Stolen, illegal, or barred devices **strictly blocked from network access**.
- 🎯 **MCQ Secret:**
  - "Database tracking valid handsets via IMEI" $\implies$ **Equipment Identity Register (EIR)**.
  - "Three EIR lists" $\implies$ **White List, Grey List, Black List**.

---

### 3. Mobile Number Portability (MNP)
- 💡 Switch mobile operator while keeping your existing phone number and prefix.
- **NPDB / CRDB (Central Reference Database):** Central authoritative clearinghouse database mapping ported numbers to recipient network Routing Numbers (RN).
- **All Call Query (ACQ):** The switch queries the NPDB for **every single outgoing call** to ensure correct routing.
- 🎯 **MCQ Secret:**
  - "Central database storing ported numbers" $\implies$ **Number Portability Database (NPDB / CRDB)**.
  - "All Call Query method" $\implies$ **Originating switch queries NPDB for every call attempt.**

---

## Topic 16: Telecom Power Systems

### 1. Why Telecom Uses -48V DC (With Positive Grounded)?
- 💡 **Nominal Voltage:** **-48V DC**, with the **Positive (+) terminal tied to Earth Ground**.
- ❓ **Why Negative Potential?**
  - In damp underground conduits and cables, current leaks.
  - If the wire were positive (+), copper metal would turn into positive ions and dissolve into the soil, destroying underground cables!
  - With a negative potential (-), copper acts as a **cathode**, which **completely prevents electrochemical galvanic corrosion**.
  - Also, $<60\text{V DC}$ is Safety Extra-Low Voltage (SELV), safe from fatal electric shocks.
- 🎯 **MCQ Secret:**
  - "Standard DC voltage in telecom exchanges" $\implies$ **-48V DC**.
  - "Why is positive terminal connected to earth ground?" $\implies$ **To prevent destructive electrochemical galvanic corrosion of underground copper cables.**

---

### 2. Float Voltage Across 24-Cell Lead-Acid String
- A "-48V" battery bank actually consists of **24 individual lead-acid cells in series** (each cell nominal $2.0\text{V}$).
- Rectifiers maintain a continuous **Float Charge** of $\approx 2.23\text{V}$ to $2.27\text{V}$ per cell.
- The active DC bus float voltage is maintained at **-53.5V to -54.5V DC**.
- 🎯 **MCQ Secret:** "Float voltage across 24-cell lead-acid battery bank" $\implies$ **Between -53.5V DC and -54.5V DC (~2.25V per cell)**.

---

### 3. SMPS Rectifiers & Parallel Float (0 ms Transfer)
- **SMPS Rectifier (Switched-Mode Power Supply):**
  - Converts commercial utility AC mains ($230\text{V}/400\text{V}$) into regulated $-48\text{V DC}$.
  - Powers active telecom gear and simultaneously charges battery banks.
  - **High-Frequency Switching (50 kHz to 200 kHz):** Operating at high frequency dramatically shrinks transformer and coil size/weight and boosts efficiency to **$>96\%$**.
- **$N+1$ Redundancy:** Installing one extra rectifier module beyond the minimum required $N$. If one module blows up, the remaining $N$ carry 100% load with zero downtime.
- **Zero Transfer Time (0 ms Interruption):** The battery bank sits permanently connected in parallel across the DC bus (parallel float). When AC utility grid drops, current flows from batteries with **0 ms delay**!
- 🎯 **MCQ Secret:**
  - "Primary function of SMPS rectifier" $\implies$ **Converting incoming utility AC into regulated -48V DC while float-charging batteries.**
  - "Why SMPS uses high switching frequency" $\implies$ **Dramatically reduces physical size and weight of transformers while exceeding 95% efficiency.**
  - "N+1 redundancy meaning" $\implies$ **Installing one extra rectifier module beyond required N to maintain full load if one fails.**
  - "How zero transfer time is achieved" $\implies$ **Battery bank is permanently connected in parallel across the DC bus.**

---

### 4. Critical Battery Safety & Protection
- **Low Voltage Disconnect (LVD / BLCO):** An automatic switch that disconnects loads when battery voltage drops below **~42V to 43.2V** ($1.75\text{V}/\text{cell}$) during prolonged outages, protecting batteries from permanent sulfation and destruction.
- **Temperature Compensation:** Reduces rectifier float voltage as temperature rises (typically **$-3\text{ mV}/^\circ\text{C}/\text{cell}$**) to prevent **Thermal Runaway** (a fatal overheating loop where heat increases current, generating more heat until batteries melt or catch fire).
- **VRLA Batteries (Valve-Regulated Lead-Acid):** Sealed, maintenance-free batteries: **AGM** (Absorbed Glass Mat) and **Gel**.
- **Lithium Iron Phosphate ($LiFePO_4$ / LFP):** 3,000 to 5,000+ cycles (vs 500-800 for VRLA), operates up to 55°C without AC, and is 70% lighter.
- **ATS Interlocking:** Mechanical and electrical interlocks strictly prevent utility mains and generator from connecting at the same time, preventing catastrophic short circuits.
- **Earth Grounding Resistance:** Must be **$< 5\ \Omega$** (ideally $\le 1\ \Omega$) to safely dissipate lightning strikes.
- 🎯 **MCQ Secret:**
  - "Role of Low Voltage Disconnect (LVD)" $\implies$ **Disconnects loads when battery drops below critical threshold (~42V) to prevent deep discharge damage.**
  - "Purpose of temperature compensation" $\implies$ **Adjusts float voltage inversely with temperature to prevent thermal runaway.**
  - "VRLA stands for" $\implies$ **Valve-Regulated Lead-Acid**.
  - "Advantage of LiFePO4 batteries" $\implies$ **Higher cycle life (3,000-5,000 cycles), lighter weight, high temperature tolerance.**
  - "Max telecom grounding resistance" $\implies$ **Less than 5 Ohms (ideally <= 1 to 2 Ohms)**.

---

## Topic 17: Automation, Scripting & Linux

### 1. Python Network Automation Libraries
- **`paramiko` vs `netmiko`:**
  - `paramiko`: Low-level SSHv2 client library.
  - `netmiko`: Built on top of `paramiko` specifically for multi-vendor network devices (Cisco, Huawei, Juniper, Nokia). Automatically handles terminal paging (`--More--`), prompts, and config modes (`send_config_set()`).
- **`scapy` (Packet Crafting & Sniffing):**
  - Overloads the **slash operator (`/`)** to stack protocol layers:
    ```python
    pkt = IP(dst="10.0.0.1") / UDP(dport=2152) / GTP_U_Header() / IP()
    ```
- **`Jinja2`:** Template engine that generates hundreds of router configs using text templates with `{{ variable }}`.
- **`ncclient`:** Python library for client-side **NETCONF (RFC 6241)** automation.
- 🎯 **MCQ Secret:**
  - "Difference between paramiko and netmiko" $\implies$ **paramiko is low-level SSH; netmiko is tailored for multi-vendor network CLIs handling prompts and paging.**
  - "Python library for forging/sniffing packets" $\implies$ **Scapy**.
  - "Scapy operator to stack protocol layers" $\implies$ **The slash operator (`/`)**.
  - "Method in Netmiko to send configuration commands" $\implies$ **send_config_set()**.

---

### 2. Model-Driven Programmability: NETCONF, RESTCONF & YANG
- **YANG (RFC 6020 / RFC 7950):** Data modeling language defining the schema, structure, and constraints of network configurations.
- **NETCONF (RFC 6241):** Uses **XML over SSH** with stateful, persistent sessions.
- **RESTCONF (RFC 8040):** Uses standard HTTP methods (**GET, POST, PUT, DELETE, PATCH**) over **HTTPS** with **JSON or XML** payloads based on YANG models.
- 🎯 **MCQ Secret:**
  - "Data modeling language for NETCONF and RESTCONF" $\implies$ **YANG**.
  - "Difference between NETCONF and RESTCONF" $\implies$ **NETCONF uses XML over SSH; RESTCONF uses HTTP methods over HTTPS with JSON/XML.**

---

### 3. Telecom Simulators & Linux Utilities
- **NS-3:** Discrete-event network simulator written in **C++ with Python bindings**. `Node` represents a computing device (eNodeB, UE). **LENA** is the open-source LTE/EPC simulator module in NS-3.
- **`tcpdump`:** Linux packet capture command:
  ```bash
  tcpdump -i eth0 -w capture.pcap
  ```
- **Wireshark GTP Filter:**
  ```
  gtp  or  udp.port == 2152
  ```
- **`iperf3`:** Benchmarks bandwidth, jitter, and packet loss over TCP/UDP (`iperf3 -s` and `iperf3 -c <ip>`).
- **`awk`:** Extracts columns:
  ```bash
  awk -F',' '{print $3}' kpi.csv
  ```
- **`crontab`:** Linux daemon for scheduling periodic automated scripts.
- **Ansible:** Agentless automation engine using YAML Playbooks over SSH.
- 🎯 **MCQ Secret:**
  - "NS-3 is written in" $\implies$ **C++ with Python bindings**.
  - "LTE module in NS-3" $\implies$ **LENA module**.
  - "Wireshark filter for GTP-U" $\implies$ **gtp or udp.port == 2152**.
  - "Tool for active throughput and jitter testing" $\implies$ **iperf3**.

---

## Topic 18: Bangladesh Telecom Industry

### 1. Key History & Milestones
- **BTRC (Bangladesh Telecommunication Regulatory Commission):** Established on **January 31, 2002**, under the **Bangladesh Telecommunication Act, 2001 (Act No. XVIII of 2001)**.
- **BTTB Corporatization:** On **July 1, 2008**, BTTB was corporatized and split into:
  1. **BTCL (Bangladesh Telecommunications Company Limited)**
  2. **BSCCL (now Bangladesh Submarine Cables PLC - BSC PLC)**
- **Mobile Numbering Prefixes:**
  - **Teletalk:** **015** (State-owned; launched **first 3G in Oct 2012**).
  - **Grameenphone:** **017** and **013**.
  - **Robi:** **018** and **016**.
  - **Banglalink:** **019** and **014**.
- 🎯 **MCQ Secret:**
  - "Statutory act establishing BTRC" $\implies$ **Bangladesh Telecommunication Act, 2001**.
  - "Year BTTB was split into BTCL and BSCCL" $\implies$ **2008**.
  - "Teletalk prefix" $\implies$ **015**.
  - "First operator to launch commercial 3G in BD" $\implies$ **Teletalk (October 2012)**.

---

### 2. Submarine Cables & Satellite
- **SEA-ME-WE 4:** Bangladesh's first submarine cable. Commissioned in **2006**, landing at **Jhilongja, Cox's Bazar**.
- **SEA-ME-WE 5:** Second submarine cable. Commissioned in **2017**, landing at **Kuakata, Patuakhali**.
- **Managing Entity:** **Bangladesh Submarine Cables PLC (BSC PLC)**.
- **ITC (International Terrestrial Cable):** Overland cross-border fiber cables importing internet bandwidth via India for backup during undersea cable cuts.
- **Bangabandhu Satellite-1 (BS-1):**
  - **Launch Date:** **May 11, 2018 (UTC) / May 12, 2018 (BST)** on a **SpaceX Falcon 9** rocket.
  - **Orbital Slot:** **119.1° East Longitude** (leased from Intersputnik).
  - **Ground Stations:** Primary at **Joydebpur, Gazipur**; Secondary (backup) at **Betbunia, Rangamati**.
- 🎯 **MCQ Secret:**
  - "First submarine cable landing station" $\implies$ **Cox's Bazar (Jhilongja)**.
  - "Second submarine cable landing station" $\implies$ **Kuakata, Patuakhali**.
  - "Entity managing submarine cable landing stations" $\implies$ **Bangladesh Submarine Cables PLC (BSC PLC)**.
  - "Bangabandhu Satellite-1 launch date" $\implies$ **May 11, 2018 (UTC) / May 12 (BST)**.
  - "BS-1 orbital slot" $\implies$ **119.1° East longitude**.
  - "BS-1 ground stations" $\implies$ **Primary at Gazipur, secondary at Betbunia (Rangamati)**.

---

### 3. ILDTS Licensing Framework & Helplines
- **NTTN:** Nationwide Telecommunication Transmission Network (optical backbone - Fiber@Home, Summit, BTCL).
- **IGW:** International Gateway (routes international voice calls).
- **ICX:** Interconnection Exchange (switches domestic voice calls between operators and connects to IGWs).
- **IIG:** International Internet Gateway (supplies wholesale internet from submarine cables/ITCs to ISPs).
- **NIX:** National Internet Exchange (e.g. **BDIX** - keeps local Bangladesh internet traffic local).
- **Mobile Number Portability (MNP):** Launched on **October 1, 2018** (operated by Infozillion Teletech BD).
- **5G Spectrum Auction (2022):** Auctioned spectrum in **2.6 GHz and 3.5 GHz bands**.
- **National Emergency Helpline:** **999** (Police, Fire, Ambulance).
- **Citizen Service Helpline:** **333** (Government services and complaints).
- 🎯 **MCQ Secret:**
  - "NTTN stands for" $\implies$ **Nationwide Telecommunication Transmission Network**.
  - "Role of ICX" $\implies$ **Interconnecting domestic inter-operator calls and interfacing with IGWs**.
  - "Role of NIX (BDIX)" $\implies$ **Keeping domestic IP traffic local within Bangladesh**.
  - "MNP commercial launch in BD" $\implies$ **October 2018**.
  - "5G auction frequency bands in BD" $\implies$ **2.6 GHz and 3.5 GHz**.
  - "National emergency number" $\implies$ **999**.

---

## Topic 19: Professional Communication Skills

### 1. The 7 Cs of Effective Communication
1. **Clear:** Purpose is obvious and easily understood.
2. **Concise:** Brief, no fluff or wordy fillers.
3. **Concrete:** Supported by specific facts and figures.
4. **Correct:** Accurate facts, grammar, and technical terms.
5. **Coherent:** Logical structure that flows smoothly.
6. **Complete:** All necessary information is provided.
7. **Courteous:** Respectful, polite, and professional.
- 🎯 **MCQ Secret:** "List of 7 Cs" $\implies$ **Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous**.

---

### 2. Non-Verbal Communication Terms
- **Kinesics:** Study of **body language, facial expressions, eye contact, and posture**.
- **Proxemics:** Study of **physical space and distance** in communication.
- **Paralanguage (Vocalics):** Vocal tone, pitch, volume, pacing, rhythm, and pauses (how words are spoken).
- 🎯 **MCQ Secret:**
  - "Study of body movement and gestures" $\implies$ **Kinesics**.
  - "Study of interpersonal physical space and distance" $\implies$ **Proxemics**.
  - "Vocal aspects accompanying speech like tone and pitch" $\implies$ **Paralanguage (Vocalics)**.

---

### 3. Workplace Communication & Barriers
- **Grapevine:** Informal, unofficial communication and rumor network within an organization.
- **Downward Communication:** Directives and policies flowing from senior management down to employees.
- **Horizontal (Lateral) Communication:** Information exchange between colleagues of the same hierarchical level.
- **Semantic Barrier:** Misunderstandings caused by confusing words, jargon, or ambiguous symbols.
- **Active Listening:** Fully focusing on the speaker, observing non-verbal cues, and **paraphrasing/summarizing key points** to confirm understanding.
- **Hearing vs Listening:** Hearing is passive sound reception by the ear; listening is active, conscious mental understanding.
- **Bcc (Blind Carbon Copy):** Used when emailing large external groups to **protect recipient privacy** by hiding email addresses.
- **Blameless Post-Mortem:** Constructive retrospective meeting after a major system outage to find root causes and prevent recurrence without blaming people.
- **10-20-30 Rule (Guy Kawasaki):** Max **10 slides**, lasting **20 minutes**, minimum font size **30 points**.
- **Thomas-Kilmann Conflict Model:** **Collaborating (Win-Win)** is high in assertiveness and cooperation.
- 🎯 **MCQ Secret:**
  - "Informal unofficial rumor network" $\implies$ **Grapevine Communication**.
  - "Misunderstandings from jargon/language" $\implies$ **Semantic Barrier**.
  - "Active listening best practice" $\implies$ **Focusing completely, observing non-verbal cues, and paraphrasing back**.
  - "10-20-30 rule" $\implies$ **10 slides, 20 minutes, 30 point font**.

---

## Topic 20: Quantitative & Analytical Aptitude

### 1. Number Patterns & Series
- **Formula $2x + 1$ (or $2^n - 1$):**
  $$3, 7, 15, 31, 63, \mathbf{127} \quad (63 \times 2 + 1 = 127)$$
- **Perfect Cubes:** $1^3=1, 2^3=8, 3^3=27, 4^3=64, 5^3=125, 6^3=216, 7^3=343, 8^3=512, 9^3=729$.
  - In the sequence `27, 64, 125, 216, 343, 512, 720`: **720 is the odd one out** ($9^3 = 729$).

---

### 2. Train Passing a Point Object (Tower / Pole)
- When a train passes a point object, Distance = Length of Train.
- Speed conversion: $1\text{ km/h} = \frac{5}{18}\text{ m/s}$.
- *Problem:* A $150\text{ m}$ train travels at $54\text{ km/h}$. How long to pass a tower?
  $$\text{Speed} = 54 \times \frac{5}{18} = 15\text{ m/s}$$
  $$\text{Time} = \frac{\text{Distance}}{\text{Speed}} = \frac{150}{15} = \mathbf{10\text{ seconds}}.$$

---

### 3. Man-Days & Work Formula
$$\frac{M_1 \times D_1}{W_1} = \frac{M_2 \times D_2}{W_2}$$
- *Problem:* 6 technicians install 12 base stations in 8 days. How many days for 4 technicians to install 16 base stations?
  $$\frac{6 \times 8}{12} = 4 \implies \frac{4 \times D_2}{16} = 4 \implies \frac{D_2}{4} = 4 \implies D_2 = \mathbf{16\text{ days}}.$$

---

### 4. Pipes & Cisterns
- Pipe A fills in $x$ hours, Pipe B empties in $y$ hours:
  $$\text{Net rate} = \frac{1}{x} - \frac{1}{y}$$
- *Problem:* Pipe A fills in 4 hours, Pipe B empties in 6 hours:
  $$\text{Net rate} = \frac{1}{4} - \frac{1}{6} = \frac{3 - 2}{12} = \frac{1}{12} \implies \text{Total time} = \mathbf{12\text{ hours}}.$$

---

### 5. Clock Angle Formula
$$\theta = |30H - 5.5M|$$
- *Problem:* What is the angle at 3:30?
  $$\theta = |30(3) - 5.5(30)| = |90 - 165| = |-75| = \mathbf{75^\circ}.$$

---

### 6. Combinations Formula
$$\binom{n}{r} = \frac{n!}{r!(n - r)!}$$
- *Problem:* Select 4 engineers from a pool of 7:
  $$\binom{7}{4} = \frac{7 \times 6 \times 5 \times 4}{4 \times 3 \times 2 \times 1} = \frac{7 \times 6 \times 5}{6} = \mathbf{35\text{ ways}}.$$

---

### 7. Reliability & Probability
- *Problem:* Two links have failure rates of $0.05$ and $0.02$. Probability at least one works?
  $$P(\text{both fail}) = 0.05 \times 0.02 = 0.0010$$
  $$P(\text{at least one works}) = 1 - P(\text{both fail}) = 1 - 0.001 = \mathbf{0.999} \text{ (99.9% availability)}.$$
- *Dice Sum = 8:* Favorable outcomes: `(2,6), (3,5), (4,4), (5,3), (6,2)` = 5 outcomes out of 36 $\implies \mathbf{5/36}$.
- *Set Theory:* $n(A \cup B) = n(A) + n(B) - n(A \cap B)$.
  - 65 know Python, 45 know Linux, 20 know both:
    $$n(P \cup L) = 65 + 45 - 20 = 90 \implies \text{Neither} = 100 - 90 = \mathbf{10}.$$
- *Inverse Proportionality:* $\text{Load}_1 \times \text{Time}_1 = \text{Load}_2 \times \text{Time}_2$.
  - $1.2\text{ kW} \times 6\text{ hrs} = 1.8\text{ kW} \times T_2 \implies 7.2 = 1.8 T_2 \implies T_2 = \mathbf{4.0\text{ hours}}.$$
