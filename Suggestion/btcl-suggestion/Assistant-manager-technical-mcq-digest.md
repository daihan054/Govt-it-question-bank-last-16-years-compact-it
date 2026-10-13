# BTCL Assistant Manager (Technical) — MCQ Digest

> **400 practice MCQs** (20 syllabus topics × 20 questions), written in the style BUET uses when it sets BTCL papers.
> Option formatting follows `all-previous-year-question/mcq/*.md` and the answer style follows `all-previous-year-answer/mcq-answers/*.md`.
> Each topic heading carries, in brackets, **which hand-note file and subtopic to read** if the theory is unclear.

**How this was built**
1. All previous BTCL questions in this repo were read first — 24 Assistant Manager (Technical) written questions (2017, 2021, 2023) and the 44-question Junior Assistant Manager 2022 MCQ paper.
2. The BUET-set questions across the bank (`ET: BUET`) were studied for pattern.
3. For each syllabus topic, online MCQ sets and technical references were read before writing.
4. Every answer was checked against a standard or an authoritative source; where sources disagreed, the specification was followed and the conflict is noted in the explanation.

**What the BTCL + BUET pattern actually looks like** (from the real papers in this repo)
- BUET mixes three kinds of question: **plain definition / full form**, **"which node or layer does X"**, and **a small numerical you can finish in under a minute**.
- The old BTCL AM (Technical) papers were heavily numerical — subnetting ranges, optical-fibre loss budgets, PCM/TDMA bit rates, op-amp gain, pipeline cycles. Expect the same habit applied to the new telecom syllabus.
- Technical questions in this bank are **83% in English** (266 of 320 in the networks MCQ file), so this digest is written in English. General-knowledge questions on BTCL papers are usually in Bangla — topic 18 therefore keeps Bangla terms.
- Negative marking is expected, so each question has exactly one defensible answer; the distractors are plausible, not silly.

**Progress:** topics 1–7 of 20 complete (140 of 400 questions).

---

## 1. Technical Topics related to Cellular Communications (20) [hand-note/computer-networks.md → Cellular Networks (GSM, GPRS, LTE, 4G, 5G)]

1. **In a cellular system, cells are drawn as hexagons mainly because —**  
   (a) hexagons are easier to draw  
   (b) a hexagon is close to a circle and tiles an area without gaps or overlap  
   (c) antennas radiate in a hexagonal pattern  
   (d) hexagons reduce transmitter power

   answer: b — a hexagon is close to a circle and tiles an area without gaps or overlap  
   explanation: A hexagon approximates the circular coverage of an antenna while tessellating perfectly, so no area is left uncovered and none is covered twice.

2. **The co-channel reuse ratio Q for a cluster size N is given by —**  
   (a) Q = 3N  
   (b) Q = √(3N)  
   (c) Q = N/3  
   (d) Q = 3√N

   answer: b — Q = √(3N)  
   explanation: Q = D/R = √(3N), where D is the distance between co-channel cells and R is the cell radius.

3. **Which of the following is NOT a valid cluster size in cellular frequency reuse?**  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 7

   answer: c — 5  
   explanation: Valid N values satisfy N = i² + ij + j², giving 1, 3, 4, 7, 9, 12, 13 … 5 cannot be formed.

4. **A system has 700 channels and a cluster size of N = 7. Channels per cell is —**  
   (a) 50  
   (b) 100  
   (c) 140  
   (d) 700

   answer: b — 100  
   explanation: 700 ÷ 7 = 100 channels per cell.

5. **With cluster size N = 7 and cell radius R = 2 km, the distance between two co-channel cells is about —**  
   (a) 4.58 km  
   (b) 9.17 km  
   (c) 14 km  
   (d) 21 km

   answer: b — 9.17 km  
   explanation: Q = √(3×7) = √21 ≈ 4.58, so D = Q × R = 4.58 × 2 ≈ 9.17 km.

6. **Dividing a congested cell into smaller cells with lower-power transmitters is called —**  
   (a) sectoring  
   (b) cell splitting  
   (c) frequency reuse  
   (d) handoff

   answer: b — cell splitting  
   explanation: Cell splitting adds capacity by increasing the number of cells per unit area.

7. **Using directional antennas to divide one cell into 3 or 6 parts is called —**  
   (a) cell splitting  
   (b) sectoring  
   (c) cell dragging  
   (d) trunking

   answer: b — sectoring  
   explanation: Sectoring uses 120° (3 sectors) or 60° (6 sectors) directional antennas mainly to reduce co-channel interference.

8. **Arrange these cells from smallest to largest coverage —**  
   (a) femto → pico → micro → macro  
   (b) pico → femto → macro → micro  
   (c) macro → micro → pico → femto  
   (d) micro → macro → femto → pico

   answer: a — femto → pico → micro → macro  
   explanation: Femto covers a few metres, pico tens of metres, micro hundreds of metres and macro several kilometres.

9. **In GSM, which network element performs handoff between BTSs and allocates radio channels?**  
   (a) MSC  
   (b) BSC  
   (c) HLR  
   (d) BTS

   answer: b — BSC  
   explanation: The Base Station Controller manages many BTSs, handles inter-BTS handover and allocates channels.

10. **The GSM base station is called NodeB in 3G. What is it called in 4G and 5G respectively?**  
    (a) eNodeB and gNodeB  
    (b) gNodeB and eNodeB  
    (c) eNodeB and NodeB+  
    (d) BTS and gNodeB

    answer: a — eNodeB and gNodeB  
    explanation: The naming runs BTS (2G) → NodeB (3G) → eNodeB (4G) → gNodeB (5G).

11. **A Mobile Station (MS) consists of —**  
    (a) BTS and BSC  
    (b) ME (Mobile Equipment) and SIM  
    (c) MSC and VLR  
    (d) SIM and HLR

    answer: b — ME (Mobile Equipment) and SIM  
    explanation: The handset hardware plus the SIM card that holds the IMSI and the secret key Ki.

12. **GSM uses which combination of multiple-access techniques?**  
    (a) CDMA only  
    (b) FDMA + TDMA  
    (c) OFDMA + SC-FDMA  
    (d) TDMA only

    answer: b — FDMA + TDMA  
    explanation: GSM uses 200 kHz FDMA carriers, each divided into 8 TDMA time slots.

13. **The modulation technique used in GSM is —**  
    (a) QPSK  
    (b) GMSK  
    (c) 64-QAM  
    (d) OFDM

    answer: b — GMSK  
    explanation: Gaussian Minimum Shift Keying is chosen for its constant envelope and narrow spectrum.

14. **Number of time slots per carrier in GSM is —**  
    (a) 4  
    (b) 8  
    (c) 16  
    (d) 124

    answer: b — 8  
    explanation: Each 200 kHz GSM carrier carries 8 TDMA time slots. 124 is the number of carriers in GSM-900.

15. **In LTE, which multiple-access scheme is used in the uplink?**  
    (a) OFDMA  
    (b) SC-FDMA  
    (c) TDMA  
    (d) CDMA

    answer: b — SC-FDMA  
    explanation: SC-FDMA has a lower peak-to-average power ratio, which saves handset battery. OFDMA is used in the downlink.

16. **An LTE resource block consists of —**  
    (a) 12 sub-carriers × 0.5 ms  
    (b) 15 sub-carriers × 1 ms  
    (c) 8 sub-carriers × 0.5 ms  
    (d) 12 sub-carriers × 1 s

    answer: a — 12 sub-carriers × 0.5 ms  
    explanation: 12 sub-carriers of 15 kHz each, over one 0.5 ms slot.

17. **Which handover type is used in CDMA systems, where the mobile connects to two base stations at once?**  
    (a) Hard handover  
    (b) Soft handover  
    (c) Blind handover  
    (d) Vertical handover

    answer: b — Soft handover  
    explanation: Soft handover is "make before break". GSM and LTE use hard handover, which is "break before make".

18. **Which generation first introduced SMS?**  
    (a) 1G  
    (b) 2G  
    (c) 3G  
    (d) 4G

    answer: b — 2G  
    explanation: 2G (GSM) brought digital voice, SMS and encryption. 1G was analogue voice only.

19. **In GPRS, the node that acts as the gateway to external packet networks and assigns the IP address is —**  
    (a) SGSN  
    (b) GGSN  
    (c) PCU  
    (d) MSC

    answer: b — GGSN  
    explanation: The GGSN converts GPRS packets to IP and connects to the Internet. The SGSN handles mobility and authentication for data.

20. **The 5G NR peak data rate targeted by IMT-2020 is approximately —**  
    (a) 100 Mbps  
    (b) 1 Gbps  
    (c) 20 Gbps  
    (d) 100 Gbps

    answer: c — 20 Gbps  
    explanation: IMT-2020 targets a 20 Gbps downlink peak. 4G LTE-Advanced targets about 1 Gbps.

---

## 2. Telecom Basics (20) [hand-note/computer-networks.md → PCM & Sampling · WAN, Telephony & VoIP (SONET, ATM, PSTN, IPTV) · Multiplexing (FDM, TDM, WDM)]

1. **The standard bit rate of one PCM voice channel (DS0) is —**  
   (a) 8 kbps  
   (b) 32 kbps  
   (c) 64 kbps  
   (d) 128 kbps

   answer: c — 64 kbps  
   explanation: 8000 samples per second × 8 bits per sample = 64 kbps.

2. **Human voice is band-limited to 300–3400 Hz and sampled at 8 kHz. This sampling rate follows —**  
   (a) Shannon's theorem  
   (b) Nyquist sampling theorem  
   (c) Ohm's law  
   (d) Hartley's law

   answer: b — Nyquist sampling theorem  
   explanation: Nyquist requires fs ≥ 2 × fmax. 2 × 3400 = 6800 Hz, rounded up to 8 kHz with a guard band.

3. **An E1 carrier has how many total time slots and what bit rate?**  
   (a) 24 slots, 1.544 Mbps  
   (b) 32 slots, 2.048 Mbps  
   (c) 30 slots, 2.048 Mbps  
   (d) 32 slots, 1.544 Mbps

   answer: b — 32 slots, 2.048 Mbps  
   explanation: E1 has 32 slots of 64 kbps = 2.048 Mbps, of which 30 carry voice and 2 carry framing and signalling. Option (c) is the classic trap.

4. **The T1 carrier used in North America has a bit rate of —**  
   (a) 1.544 Mbps  
   (b) 2.048 Mbps  
   (c) 8.448 Mbps  
   (d) 34 Mbps

   answer: a — 1.544 Mbps  
   explanation: 24 channels × 64 kbps + 8 kbps framing = 1.544 Mbps.

5. **Which companding law is used in Europe and Bangladesh?**  
   (a) μ-law  
   (b) A-law  
   (c) δ-law  
   (d) λ-law

   answer: b — A-law  
   explanation: A-law is the European and E1 standard. μ-law is used in North America and Japan with T1.

6. **STM-1 in the SDH hierarchy has a bit rate of —**  
   (a) 51.84 Mbps  
   (b) 155.52 Mbps  
   (c) 622.08 Mbps  
   (d) 2.5 Gbps

   answer: b — 155.52 Mbps  
   explanation: STM-1 = 155.52 Mbps, STM-4 = 622.08 Mbps, STM-16 = 2.5 Gbps, STM-64 = 10 Gbps. 51.84 Mbps is SONET OC-1.

7. **The size of an ATM cell is —**  
   (a) 48 bytes  
   (b) 53 bytes  
   (c) 64 bytes  
   (d) 128 bytes

   answer: b — 53 bytes  
   explanation: A 5-byte header plus a 48-byte payload gives a fixed 53-byte cell.

8. **Which signalling system is used in the traditional PSTN for call setup?**  
   (a) SIP  
   (b) SS7  
   (c) Diameter  
   (d) RTP

   answer: b — SS7  
   explanation: Signalling System No. 7 (CCS7), with ISUP for call control and MAP for mobile signalling.

9. **In a GPON system, the typical downstream and upstream rates are —**  
   (a) 1.244 Gbps down, 2.488 Gbps up  
   (b) 2.488 Gbps down, 1.244 Gbps up  
   (c) 1 Gbps down, 1 Gbps up  
   (d) 10 Gbps down, 10 Gbps up

   answer: b — 2.488 Gbps down, 1.244 Gbps up  
   explanation: GPON is asymmetric, typically with a 1:64 split ratio.

10. **Erlang is the unit of —**  
    (a) bandwidth  
    (b) telephone traffic intensity  
    (c) signal power  
    (d) attenuation

    answer: b — telephone traffic intensity  
    explanation: One Erlang equals one circuit occupied continuously for one hour.

11. **Grade of Service (GoS) in telephony refers to —**  
    (a) voice clarity  
    (b) probability of a call being blocked  
    (c) number of subscribers  
    (d) billing accuracy

    answer: b — probability of a call being blocked  
    explanation: A GoS of 0.02 means 2 calls in 100 are blocked during the busy hour.

12. **The international telephone numbering plan is defined by —**  
    (a) E.164  
    (b) X.25  
    (c) V.90  
    (d) G.711

    answer: a — E.164  
    explanation: ITU-T E.164 defines international numbers. Bangladesh's country code is +880.

13. **Which ITU-T standard defines 64 kbps PCM voice coding?**  
    (a) G.711  
    (b) G.729  
    (c) H.323  
    (d) G.992

    answer: a — G.711  
    explanation: G.711 is 64 kbps PCM. G.729 is a compressed 8 kbps codec and G.992 is ADSL.

14. **In frequency division multiplexing (FDM), the signals are separated by —**  
    (a) time slots  
    (b) different frequency bands with guard bands  
    (c) orthogonal codes  
    (d) different wavelengths only

    answer: b — different frequency bands with guard bands  
    explanation: FDM assigns each signal its own frequency band, separated by guard bands to prevent overlap.

15. **WDM is essentially FDM applied to —**  
    (a) copper cable  
    (b) optical fibre  
    (c) radio links  
    (d) satellite links

    answer: b — optical fibre  
    explanation: Wavelength Division Multiplexing carries several wavelengths of light on one fibre.

16. **Quantization noise in PCM can be reduced by —**  
    (a) decreasing the number of bits per sample  
    (b) increasing the number of bits per sample  
    (c) decreasing the sampling rate  
    (d) using a narrower bandwidth

    answer: b — increasing the number of bits per sample  
    explanation: More bits means a smaller step size and less quantization error. Each extra bit improves SQNR by about 6 dB.

17. **The three steps of PCM in the correct order are —**  
    (a) quantization → sampling → encoding  
    (b) sampling → quantization → encoding  
    (c) encoding → sampling → quantization  
    (d) sampling → encoding → quantization

    answer: b — sampling → quantization → encoding  
    explanation: Sample the analogue wave, quantize to discrete levels, then encode into bits.

18. **Which of the following is a circuit-switched network?**  
    (a) Internet  
    (b) PSTN  
    (c) GPRS  
    (d) LTE

    answer: b — PSTN  
    explanation: PSTN reserves a dedicated path for the whole call. GPRS and LTE are packet-switched.

19. **In optical fibre, the wavelength window with the lowest attenuation is around —**  
    (a) 850 nm  
    (b) 1310 nm  
    (c) 1550 nm  
    (d) 1625 nm

    answer: c — 1550 nm  
    explanation: The third window at 1550 nm has the lowest loss, about 0.2 dB/km, which is why long-haul and WDM systems use it. 1310 nm is the zero-dispersion window of standard single-mode fibre.

20. **A 50 km single-mode link has fibre loss 0.2 dB/km and a joint every 2 km with 0.5 dB loss per joint. The total loss is —**  
    (a) 10 dB  
    (b) 12 dB  
    (c) 22 dB  
    (d) 35 dB

    answer: c — 22 dB  
    explanation: Fibre loss = 50 × 0.2 = 10 dB. Joints = (50 ÷ 2) − 1 = 24, giving 24 × 0.5 = 12 dB. Total = 22 dB. This is modelled on the real BTCL AM 2021 written question in this repo; if a paper counts 25 joints the total becomes 22.5 dB, so read the wording carefully.

---

## 3. Radio Communication Basics (20) [hand-note/computer-networks.md → Radio Communication Basics (dB, Link Budget, Propagation & Fading) · Signals & Modulation]

1. **0 dBm is equal to —**  
   (a) 0 W  
   (b) 1 mW  
   (c) 1 W  
   (d) 1 µW

   answer: b — 1 mW  
   explanation: dBm is referenced to 1 milliwatt, so 0 dBm = 1 mW and 30 dBm = 1 W.

2. **An increase of 3 dB in power means the power has —**  
   (a) halved  
   (b) doubled  
   (c) increased ten times  
   (d) stayed the same

   answer: b — doubled  
   explanation: +3 dB is approximately ×2, +10 dB is ×10 and −3 dB is ÷2.

3. **Antenna gain expressed in dBi is measured relative to —**  
   (a) a half-wave dipole  
   (b) an isotropic radiator  
   (c) a parabolic dish  
   (d) a Yagi antenna

   answer: b — an isotropic radiator  
   explanation: dBi is relative to an isotropic radiator; dBd is relative to a half-wave dipole.

4. **An antenna has a gain of 10 dBi. Its gain in dBd is —**  
   (a) 12.15 dBd  
   (b) 7.85 dBd  
   (c) 10 dBd  
   (d) 5 dBd

   answer: b — 7.85 dBd  
   explanation: dBd = dBi − 2.15, so 10 − 2.15 = 7.85 dBd.

5. **The free-space path loss formula in dB is —**  
   (a) 32.44 + 10 log d(km) + 10 log f(MHz)  
   (b) 32.44 + 20 log d(km) + 20 log f(MHz)  
   (c) 20 + 32.44 log d(km) × f(MHz)  
   (d) 92.45 + 10 log d(km) + 10 log f(GHz)

   answer: b — 32.44 + 20 log d(km) + 20 log f(MHz)  
   explanation: The same loss expressed with d in km and f in GHz uses the constant 92.45 instead of 32.44.

6. **If the distance of a radio link is doubled, the free-space path loss increases by —**  
   (a) 3 dB  
   (b) 6 dB  
   (c) 10 dB  
   (d) 20 dB

   answer: b — 6 dB  
   explanation: 20 log₁₀ 2 = 6 dB. Doubling the frequency also adds 6 dB.

7. **Pt = 30 dBm, Gt = Gr = 12 dBi, path loss = 130 dB and cable losses = 2 dB. The received power is —**  
   (a) −78 dBm  
   (b) −88 dBm  
   (c) −66 dBm  
   (d) −102 dBm

   answer: a — −78 dBm  
   explanation: 30 + 12 + 12 − 130 − 2 = −78 dBm. A link budget in dB is simply an addition sum.

8. **Fade margin in a link budget means —**  
   (a) the loss in the cable  
   (b) received power in excess of the minimum required for acceptable performance  
   (c) the gain of the receiving antenna  
   (d) the noise figure of the receiver

   answer: b — received power in excess of the minimum required for acceptable performance  
   explanation: It is the safety margin kept so the link survives temporary fading.

9. **Typical receiver sensitivity for a radio system falls in the range —**  
   (a) −10 to −30 dBm  
   (b) −90 to −120 dBm  
   (c) +10 to +30 dBm  
   (d) −1 to −5 dBm

   answer: b — −90 to −120 dBm  
   explanation: Practical receivers are usually quoted between about −90 and −120 dBm.

10. **The thermal noise power formula is —**  
    (a) N = kT/B  
    (b) N = kTB  
    (c) N = k/TB  
    (d) N = T/kB

    answer: b — N = kTB  
    explanation: k = 1.38 × 10⁻²³ J/K. This gives a noise floor of about −174 dBm/Hz at room temperature.

11. **The noise floor of a receiver per hertz of bandwidth at room temperature is about —**  
    (a) −174 dBm/Hz  
    (b) −100 dBm/Hz  
    (c) −50 dBm/Hz  
    (d) −204 dBm/Hz

    answer: a — −174 dBm/Hz  
    explanation: For a 20 MHz channel the floor is −174 + 10 log(20×10⁶) ≈ −101 dBm, before adding the receiver noise figure.

12. **Shannon's channel capacity formula is —**  
    (a) C = 2B log₂ M  
    (b) C = B log₂(1 + S/N)  
    (c) C = B/2 × S/N  
    (d) C = B × M

    answer: b — C = B log₂(1 + S/N)  
    explanation: Shannon applies to a noisy channel. Nyquist's C = 2B log₂M applies to a noiseless one and counts signal levels instead of noise.

13. **A channel has 20 MHz bandwidth and an SNR of 30 dB. The approximate Shannon capacity is —**  
    (a) 60 Mbps  
    (b) 120 Mbps  
    (c) 200 Mbps  
    (d) 600 Mbps

    answer: c — 200 Mbps  
    explanation: 30 dB is a ratio of 1000, so C = 20×10⁶ × log₂(1001) ≈ 20×10⁶ × 9.97 ≈ 199 Mbps.

14. **Fading caused by obstacles blocking the signal path, varying over kilometres, is —**  
    (a) small-scale fading  
    (b) large-scale fading  
    (c) Doppler fading  
    (d) flat fading

    answer: b — large-scale fading  
    explanation: Large-scale fading covers path loss and shadowing. Small-scale fading is the rapid multipath variation over centimetres to metres.

15. **Rayleigh fading is the correct model when —**  
    (a) a strong line-of-sight path exists  
    (b) there is no line-of-sight path, only scattered multipath  
    (c) the receiver is stationary  
    (d) the channel is noiseless

    answer: b — there is no line-of-sight path, only scattered multipath  
    explanation: Rayleigh models NLOS conditions such as dense urban areas. Rician applies when a dominant LOS component exists.

16. **Shadowing is usually modelled statistically as a —**  
    (a) uniform distribution  
    (b) log-normal distribution  
    (c) Poisson distribution  
    (d) binomial distribution

    answer: b — log-normal distribution  
    explanation: Shadow fading is log-normally distributed about the mean path loss.

17. **The Doppler shift experienced by a mobile is given by —**  
    (a) fd = c/(v·f)  
    (b) fd = v·f/c  
    (c) fd = v·c/f  
    (d) fd = f/(v·c)

    answer: b — fd = v·f/c  
    explanation: Equivalently fd = v/λ. A vehicle at 30 m/s on an 1800 MHz carrier sees about 180 Hz.

18. **Inter-symbol interference (ISI) in a wireless channel is mainly caused by —**  
    (a) thermal noise  
    (b) multipath delay spread  
    (c) antenna gain  
    (d) frequency reuse

    answer: b — multipath delay spread  
    explanation: Echoes arriving late overlap the next symbol. OFDM with a cyclic prefix is the standard cure.

19. **The ideal VSWR for a perfectly matched antenna is —**  
    (a) 0:1  
    (b) 1:1  
    (c) 1.5:1  
    (d) 2:1

    answer: b — 1:1  
    explanation: 1:1 means no reflected power. Below 1.5:1 is normally acceptable in practice.

20. **The UHF band, which carries most mobile services, spans —**  
    (a) 3–30 MHz  
    (b) 30–300 MHz  
    (c) 300 MHz – 3 GHz  
    (d) 30–300 GHz

    answer: c — 300 MHz – 3 GHz  
    explanation: VHF is 30–300 MHz, SHF is 3–30 GHz and EHF (mmWave) is 30–300 GHz.

---

## 4. Basic Concept of Cellular Networks (20) [hand-note/computer-networks.md → Cellular Networks (GSM, GPRS, LTE, 4G, 5G) · Call Flow, Session Management & Mobility Control]

1. **The main reason for dividing a service area into cells is —**  
   (a) to reduce the cost of handsets  
   (b) to reuse the limited frequency spectrum many times  
   (c) to increase transmitter power  
   (d) to avoid using antennas

   answer: b — to reuse the limited frequency spectrum many times  
   explanation: Spectrum is limited, so splitting coverage into small cells lets the same frequencies serve many users at once.

2. **Interference between two cells using the same set of frequencies is called —**  
   (a) adjacent channel interference  
   (b) co-channel interference  
   (c) intermodulation  
   (d) thermal noise

   answer: b — co-channel interference  
   explanation: It is controlled by keeping co-channel cells far apart, which is the reuse distance D.

3. **Interference from signals in a neighbouring frequency band is —**  
   (a) co-channel interference  
   (b) adjacent channel interference  
   (c) Doppler interference  
   (d) crosstalk

   answer: b — adjacent channel interference  
   explanation: It is reduced by guard bands and good receiver filtering.

4. **As cluster size N increases, co-channel interference —**  
   (a) increases  
   (b) decreases  
   (c) stays the same  
   (d) becomes infinite

   answer: b — decreases  
   explanation: A larger N means a greater reuse distance and less interference, but fewer channels per cell and so lower capacity. This trade-off is the heart of cell planning.

5. **Handoff (handover) is the process of —**  
   (a) registering a new subscriber  
   (b) transferring an ongoing call from one base station to another  
   (c) billing a completed call  
   (d) encrypting a call

   answer: b — transferring an ongoing call from one base station to another  
   explanation: It keeps an active call alive as the user moves between cells.

6. **"Break before make" describes which handover type?**  
   (a) Soft handover  
   (b) Hard handover  
   (c) Softer handover  
   (d) Vertical handover

   answer: b — Hard handover  
   explanation: Hard handover releases the old link before making the new one. GSM and LTE use it; CDMA uses soft handover.

7. **In GSM, a handover is generally originated by the —**  
   (a) Mobile Station  
   (b) MSC  
   (c) HLR  
   (d) EIR

   answer: b — MSC  
   explanation: The MSC starts the handover by requesting resources in the target cell. The BSC manages handovers inside one BSS area.

8. **The database that permanently stores a subscriber's IMSI, MSISDN and subscribed services is —**  
   (a) VLR  
   (b) HLR  
   (c) EIR  
   (d) AuC

   answer: b — HLR  
   explanation: The HLR holds static data (IMSI, MSISDN, subscribed services) plus the dynamic current location area.

9. **When a mobile enters a new MSC area and the VLR does not have its record, the VLR —**  
   (a) rejects the subscriber  
   (b) requests a copy of the subscription from the HLR  
   (c) creates a new IMSI  
   (d) contacts the EIR

   answer: b — requests a copy of the subscription from the HLR  
   explanation: The HLR sends the copy, updates itself, and instructs the old VLR to delete its record.

10. **Which register is used to block stolen handsets?**  
    (a) HLR  
    (b) VLR  
    (c) EIR  
    (d) AuC

    answer: c — EIR  
    explanation: The EIR holds white, grey and black lists of IMEIs, so the block follows the handset even if the SIM is changed.

11. **Paging a mobile means —**  
    (a) charging it for a call  
    (b) broadcasting a message to locate an idle mobile before delivering a call  
    (c) encrypting the voice channel  
    (d) measuring its signal strength

    answer: b — broadcasting a message to locate an idle mobile before delivering a call  
    explanation: The network pages across the whole location or tracking area to wake the idle phone.

12. **The temporary number generated so that an incoming GSM call can be routed to the correct MSC is —**  
    (a) IMSI  
    (b) IMEI  
    (c) MSRN  
    (d) TMSI

    answer: c — MSRN  
    explanation: The Mobile Station Roaming Number is supplied to the GMSC through the HLR.

13. **One Erlang of traffic means —**  
    (a) one call per day  
    (b) one circuit occupied continuously for one hour  
    (c) one byte per second  
    (d) one dropped call per hour

    answer: b — one circuit occupied continuously for one hour  
    explanation: Traffic intensity A = call arrival rate × average holding time.

14. **Trunking in a cellular system allows —**  
    (a) each user a permanently assigned channel  
    (b) a large number of users to share a small number of channels on demand  
    (c) all users to transmit at the same time on one frequency  
    (d) calls to be routed only within one cell

    answer: b — a large number of users to share a small number of channels on demand  
    explanation: The Erlang B formula relates offered traffic, number of channels and blocking probability.

15. **In the near-far problem of CDMA, the correct remedy is —**  
    (a) frequency hopping  
    (b) power control  
    (c) increasing cluster size  
    (d) sectoring

    answer: b — power control  
    explanation: A near mobile would swamp a distant one, so fast power control keeps all received powers roughly equal at the base station.

16. **Umbrella cells are used mainly to —**  
    (a) increase indoor coverage  
    (b) serve fast-moving users and reduce frequent handovers  
    (c) reduce transmitter cost  
    (d) replace microcells entirely

    answer: b — serve fast-moving users and reduce frequent handovers  
    explanation: A large umbrella cell overlays small cells so a fast vehicle does not hand over every few seconds.

17. **Which of these increases the capacity of a cellular system?**  
    (a) Increasing cluster size N  
    (b) Cell splitting and sectoring  
    (c) Increasing transmitter power only  
    (d) Increasing the guard band

    answer: b — Cell splitting and sectoring  
    explanation: Both add usable channels per unit area. Increasing N actually reduces capacity.

18. **The mobility anchor that keeps the data path intact during handover in LTE is —**  
    (a) MME  
    (b) S-GW  
    (c) P-GW  
    (d) HSS

    answer: b — S-GW  
    explanation: The Serving Gateway stays fixed while the phone moves between eNodeBs. In 5G this role belongs to the UPF.

19. **In LTE, an idle mobile's location is known to the network at the level of —**  
    (a) exact cell  
    (b) tracking area  
    (c) country  
    (d) individual antenna sector

    answer: b — tracking area  
    explanation: Idle mode is tracked at tracking-area level. A TAU is sent when the phone leaves its TAI list.

20. **Which handover does not involve the core network and is therefore faster in LTE?**  
    (a) S1 handover  
    (b) X2 handover  
    (c) Inter-RAT handover  
    (d) CS fallback

    answer: b — X2 handover  
    explanation: X2 runs directly between eNodeBs, while S1 handover goes through the MME. In 5G the equivalents are Xn and N2.

---

## 5. Mobile Core and Backhaul Architectures (20) [hand-note/computer-networks.md → Mobile Core & Backhaul Architectures (Fronthaul, Midhaul, Backhaul)]

1. **In a disaggregated 5G base station, the fronthaul connects —**  
   (a) CU and the core network  
   (b) DU and CU  
   (c) RU and DU  
   (d) two neighbouring gNodeBs

   answer: c — RU and DU  
   explanation: Fronthaul is RU to DU, midhaul is DU to CU, and backhaul is CU to the packet core.

2. **The midhaul segment uses which 3GPP-defined interface?**  
   (a) S1  
   (b) F1  
   (c) X2  
   (d) eCPRI

   answer: b — F1  
   explanation: F1 connects the CU and the DU, with F1-C for control and F1-U for user data.

3. **Backhaul in a 5G network connects —**  
   (a) RU to DU  
   (b) DU to CU  
   (c) CU to the packet core (EPC or 5GC)  
   (d) UE to RU

   answer: c — CU to the packet core (EPC or 5GC)  
   explanation: Backhaul carries all subscriber and enterprise traffic from the CU into the core.

4. **Which segment has the strictest latency requirement?**  
   (a) Fronthaul  
   (b) Midhaul  
   (c) Backhaul  
   (d) All are equal

   answer: a — Fronthaul  
   explanation: Fronthaul latency is measured in microseconds, midhaul in low milliseconds and backhaul in tens of milliseconds.

5. **The typical maximum reach of the fronthaul segment is about —**  
   (a) 20 km  
   (b) 80 km  
   (c) 200 km  
   (d) 500 km

   answer: a — 20 km  
   explanation: Fronthaul is under about 20 km, midhaul under 80 km and backhaul under 200 km.

6. **Classic CPRI carries —**  
   (a) IP packets  
   (b) time-domain IQ samples per antenna  
   (c) Ethernet frames only  
   (d) compressed user data

   answer: b — time-domain IQ samples per antenna  
   explanation: Because it sends raw radio samples, CPRI bandwidth grows with the number of antennas and does not fall when the cell is idle.

7. **The main advantage of eCPRI over CPRI is that eCPRI is —**  
   (a) analogue  
   (b) packet-based, so it can run over Ethernet and its rate varies with traffic  
   (c) slower but cheaper  
   (d) used only in 2G networks

   answer: b — packet-based, so it can run over Ethernet and its rate varies with traffic  
   explanation: eCPRI does not mandate a physical layer and Ethernet is the expected choice, which allows statistical sharing of the link.

8. **Which standard allows legacy CPRI to be carried over an Ethernet transport?**  
   (a) IEEE 802.3  
   (b) IEEE 1914.3 (Radio over Ethernet)  
   (c) IEEE 802.1Q  
   (d) IEEE 1588v2

   answer: b — IEEE 1914.3 (Radio over Ethernet)  
   explanation: RoE lets legacy CPRI and new eCPRI share one packet transport network.

9. **Which protocol provides phase and time synchronisation over a packet network?**  
   (a) NTP  
   (b) IEEE 1588v2 PTP  
   (c) SyncE  
   (d) BGP

   answer: b — IEEE 1588v2 PTP  
   explanation: PTP carries phase and time. SyncE carries frequency only, and GNSS provides a direct satellite time reference.

10. **Synchronous Ethernet (SyncE) provides —**  
    (a) phase synchronisation  
    (b) frequency synchronisation  
    (c) time-of-day synchronisation  
    (d) packet ordering

    answer: b — frequency synchronisation  
    explanation: SyncE delivers frequency through the Ethernet physical layer; phase and time need PTP or GNSS.

11. **Accurate time synchronisation is essential mainly for which duplexing scheme?**  
    (a) FDD  
    (b) TDD  
    (c) Both equally  
    (d) Neither

    answer: b — TDD  
    explanation: In TDD, uplink and downlink share one frequency and take turns, so every radio must start its turn at the same instant.

12. **The functional split used between CU and DU is commonly —**  
    (a) Option 2 (PDCP/RLC)  
    (b) Option 7-2x  
    (c) Option 8  
    (d) Option 1

    answer: a — Option 2 (PDCP/RLC)  
    explanation: Option 2 is a high split that tolerates delay, which is why the CU can sit up to 80 km away. Option 7-2x is the DU-to-RU split used by Open Fronthaul.

13. **F1-U carries —**  
    (a) control signalling  
    (b) user-plane data  
    (c) synchronisation  
    (d) management data

    answer: b — user-plane data  
    explanation: F1-C carries control signalling and F1-U carries user data between CU and DU.

14. **All three transport segments taken together are collectively called —**  
    (a) X-haul (or crosshaul)  
    (b) Metro Ethernet  
    (c) SD-WAN  
    (d) Backbone

    answer: a — X-haul (or crosshaul)  
    explanation: X-haul means one converged transport network carrying fronthaul, midhaul and backhaul.

15. **Which medium is the only practical choice for fronthaul?**  
    (a) Microwave  
    (b) Satellite  
    (c) Optical fibre  
    (d) Copper xDSL

    answer: c — Optical fibre  
    explanation: Only fibre offers the bandwidth and microsecond latency fronthaul needs. Microwave is common for backhaul and satellite has far too much latency.

16. **In Bangladesh, nationwide fibre transmission for operators is provided mainly by —**  
    (a) NTTN operators such as Fiber@Home, Summit Communications and BTCL  
    (b) IGW operators  
    (c) ICX operators  
    (d) IIG operators

    answer: a — NTTN operators such as Fiber@Home, Summit Communications and BTCL  
    explanation: NTTN means Nationwide Telecommunication Transmission Network. IGW handles international voice, IIG international Internet and ICX interconnection of domestic calls.

17. **Placing the UPF at a regional edge site instead of the central core mainly achieves —**  
    (a) lower latency and local traffic breakout  
    (b) higher transmit power  
    (c) more spectrum  
    (d) simpler billing

    answer: a — lower latency and local traffic breakout  
    explanation: This is the basis of MEC, where traffic reaches the Internet from the edge instead of travelling to the central core.

18. **Which segment typically carries the largest raw bandwidth per cell site?**  
    (a) Fronthaul  
    (b) Midhaul  
    (c) Backhaul  
    (d) The core network

    answer: a — Fronthaul  
    explanation: Fronthaul carries the radio signal before it is reduced to user data, so massive MIMO makes it extremely bandwidth-heavy.

19. **A boundary clock or transparent clock inside a switch is used to —**  
    (a) increase bandwidth  
    (b) reduce packet delay variation so PTP stays accurate  
    (c) encrypt the fronthaul  
    (d) compress IQ samples

    answer: b — reduce packet delay variation so PTP stays accurate  
    explanation: Without them, queueing delay in switches would spoil the timing accuracy that PTP delivers.

20. **In 4G, the backhaul interface from the base station towards the core is —**  
    (a) S1  
    (b) F1  
    (c) N3  
    (d) X2

    answer: a — S1  
    explanation: S1 is the 4G backhaul interface (S1-MME for control, S1-U for user data). In 5G the equivalents are N2 and N3. X2 is between neighbouring eNodeBs, not towards the core.

---

## 6. Packet-Switched Mobile Networks (20) [hand-note/computer-networks.md → Evolution from Circuit Switching to Packet Core (EPC & 5GC) · Switching (Circuit vs Packet)]

1. **The main difference between circuit switching and packet switching is that circuit switching —**  
   (a) sends data in packets  
   (b) reserves a dedicated path for the whole session  
   (c) is always faster  
   (d) needs no signalling

   answer: b — reserves a dedicated path for the whole session  
   explanation: The reserved circuit gives steady quality but wastes capacity during silence, which is why data services moved to packet switching.

2. **Which generation first introduced packet-switched data to GSM?**  
   (a) 1G  
   (b) 2.5G (GPRS)  
   (c) 3G  
   (d) 4G

   answer: b — 2.5G (GPRS)  
   explanation: GPRS added a packet core (SGSN and GGSN) beside the existing circuit-switched voice path.

3. **In GPRS, which element sits at the BSC and separates data traffic from voice traffic?**  
   (a) PCU  
   (b) SGSN  
   (c) GGSN  
   (d) MSC

   answer: a — PCU  
   explanation: The Packet Control Unit sends data to the SGSN while voice continues to the MSC.

4. **The SGSN in GPRS is best described as —**  
   (a) the gateway to the Internet  
   (b) the "MSC for data" handling mobility, authentication and charging  
   (c) a radio transmitter  
   (d) a subscriber database

   answer: b — the "MSC for data" handling mobility, authentication and charging  
   explanation: The GGSN is the Internet gateway; the SGSN manages the subscriber within its service area.

5. **The correct GPRS data path is —**  
   (a) Phone → BTS → BSC (PCU) → SGSN → GGSN → Internet  
   (b) Phone → BTS → MSC → HLR → Internet  
   (c) Phone → BSC → GGSN → SGSN → Internet  
   (d) Phone → SGSN → BTS → GGSN → Internet

   answer: a — Phone → BTS → BSC (PCU) → SGSN → GGSN → Internet  
   explanation: Data leaves the radio side at the PCU, is handled by the SGSN, and exits through the GGSN.

6. **EDGE (2.75G) achieves higher data rates than GPRS mainly by using —**  
   (a) 8-PSK modulation  
   (b) more time slots only  
   (c) CDMA  
   (d) OFDM

   answer: a — 8-PSK modulation  
   explanation: 8-PSK carries 3 bits per symbol instead of GMSK's 1, lifting rates to about 384 kbps.

7. **LTE is described as an "all-IP" network because —**  
   (a) it has no base stations  
   (b) the circuit-switched domain is removed and even voice travels as IP packets  
   (c) it uses only IPv6  
   (d) it has no core network

   answer: b — the circuit-switched domain is removed and even voice travels as IP packets  
   explanation: There is no MSC in the EPC, so voice is carried by VoLTE over IMS.

8. **A bearer in LTE is best described as —**  
   (a) a physical cable  
   (b) a logical pipe with an agreed quality of service between the UE and the gateway  
   (c) a type of antenna  
   (d) a billing record

   answer: b — a logical pipe with an agreed quality of service between the UE and the gateway  
   explanation: In 5G the same idea is called a PDU session carrying QoS flows.

9. **The default bearer created during LTE attach is —**  
   (a) GBR  
   (b) non-GBR  
   (c) always encrypted only  
   (d) used for voice only

   answer: b — non-GBR  
   explanation: The default bearer is best-effort with no guaranteed bit rate. Dedicated bearers may be GBR.

10. **QCI 1 in LTE is normally used for —**  
    (a) best-effort Internet browsing  
    (b) IMS voice (VoLTE)  
    (c) file download  
    (d) SMS

    answer: b — IMS voice (VoLTE)  
    explanation: QCI 1 is a GBR class reserved for conversational voice. QCI 9 is the usual best-effort default.

11. **The 5G equivalent of the LTE QCI is called —**  
    (a) 5QI  
    (b) 5GC  
    (c) QFI only  
    (d) GBR

    answer: a — 5QI  
    explanation: The 5G QoS Identifier plays the same role, identifying the treatment a QoS flow receives.

12. **APN in LTE specifies —**  
    (a) the radio frequency to use  
    (b) which external packet data network the P-GW should connect the user to  
    (c) the handset model  
    (d) the encryption key

    answer: b — which external packet data network the P-GW should connect the user to  
    explanation: In 5G the equivalent parameter is the DNN (Data Network Name).

13. **Which protocol tunnels user data between EPC nodes?**  
    (a) GTP-U  
    (b) GTP-C  
    (c) Diameter  
    (d) SIP

    answer: a — GTP-U  
    explanation: GTP-U carries user data in a tunnel; GTP-C carries the control messages that set the tunnel up.

14. **In 5G, the protocol used on the N4 interface between SMF and UPF is —**  
    (a) GTP-C  
    (b) PFCP  
    (c) Diameter  
    (d) SIP

    answer: b — PFCP  
    explanation: Packet Forwarding Control Protocol lets the SMF program the UPF's forwarding rules.

15. **Which statement about packet switching is TRUE?**  
    (a) Bandwidth is reserved for the whole session  
    (b) Packets may take different routes and are forwarded independently  
    (c) It cannot carry voice  
    (d) It requires a dedicated physical circuit

    answer: b — Packets may take different routes and are forwarded independently  
    explanation: This statistical sharing is exactly why packet switching suits bursty data traffic.

16. **CUPS, introduced in 3GPP Release 14, stands for —**  
    (a) Control and User Plane Separation  
    (b) Common User Packet Service  
    (c) Centralised Unit Packet Switching  
    (d) Core Unified Packet System

    answer: a — Control and User Plane Separation  
    explanation: It split the gateways into control and user halves, and was the rehearsal for the 5G architecture.

17. **In 5GC, the node that forwards all user-plane packets is —**  
    (a) AMF  
    (b) SMF  
    (c) UPF  
    (d) NRF

    answer: c — UPF  
    explanation: The UPF absorbs the user-plane roles of both the S-GW and the P-GW. Note that 5GC has no S-GW at all.

18. **Which node allocates the IP address to the user equipment in LTE?**  
    (a) MME  
    (b) S-GW  
    (c) P-GW  
    (d) HSS

    answer: c — P-GW  
    explanation: The PDN Gateway allocates the IP address, enforces QoS and connects to external networks. In 5G the UPF, directed by the SMF, performs this role.

19. **Mobile broadband data in 5G is carried inside a —**  
    (a) PDU session  
    (b) circuit  
    (c) time slot  
    (d) frequency band only

    answer: a — PDU session  
    explanation: A PDU session replaces the LTE EPS bearer concept and contains one or more QoS flows.

20. **Which of the following is NOT part of the GPRS packet core?**  
    (a) SGSN  
    (b) GGSN  
    (c) PCU  
    (d) BSC alone without PCU

    answer: d — BSC alone without PCU  
    explanation: A plain BSC belongs to the circuit-switched GSM radio network; only when a PCU is added does it feed the packet core.

---

## 7. Network Function Virtualization (NFV) in Cellular Systems (20) [hand-note/computer-networks.md → Network Virtualization & Cloud Networking (NFV section) · Software Defined Networking (SDN)]

1. **NFV stands for —**  
   (a) Network Function Virtualization  
   (b) New Frequency Variation  
   (c) Network Fibre Validation  
   (d) Node Failure Verification

   answer: a — Network Function Virtualization  
   explanation: It runs network functions as software on standard servers instead of dedicated hardware boxes.

2. **Which standards body defined the NFV architectural framework?**  
   (a) IEEE  
   (b) ETSI  
   (c) IETF  
   (d) ITU-R

   answer: b — ETSI  
   explanation: The ETSI NFV Industry Specification Group defined NFVI, VNF and MANO.

3. **The three main blocks of the ETSI NFV framework are —**  
   (a) NFVI, VNF and MANO  
   (b) RAN, core and transport  
   (c) CU, DU and RU  
   (d) NFVO, VNFM and VIM

   answer: a — NFVI, VNF and MANO  
   explanation: NFVO, VNFM and VIM are the three parts *inside* MANO, not the top-level blocks.

4. **NFVI refers to —**  
   (a) the compute, storage and network resources plus the virtualization layer that VNFs run on  
   (b) the orchestrator  
   (c) the software network function itself  
   (d) the radio unit

   answer: a — the compute, storage and network resources plus the virtualization layer that VNFs run on  
   explanation: NFVI is the foundation on which every VNF executes.

5. **A VNF is —**  
   (a) a dedicated hardware appliance  
   (b) a software application providing one or more network functions, running on virtualized infrastructure  
   (c) a type of optical fibre  
   (d) a radio frequency band

   answer: b — a software application providing one or more network functions, running on virtualized infrastructure  
   explanation: Firewalls, routers and even core nodes such as the MME can be delivered as VNFs.

6. **MANO consists of —**  
   (a) NFVO, VNFM and VIM  
   (b) NFVI, VNF and VIM  
   (c) NFVO, NFVI and VNF  
   (d) VNFM, VNF and NFVI

   answer: a — NFVO, VNFM and VIM  
   explanation: NFVI is not part of MANO; MANO is purely the management and orchestration layer.

7. **Which component manages the lifecycle of an individual VNF, including instantiation, scaling and termination?**  
   (a) NFVO  
   (b) VNFM  
   (c) VIM  
   (d) NFVI

   answer: b — VNFM  
   explanation: The VNF Manager handles one VNF's lifecycle; the NFVO coordinates whole services.

8. **The VIM is responsible for —**  
   (a) controlling how VNFs use compute, storage and network resources  
   (b) writing the VNF software  
   (c) transmitting radio signals  
   (d) billing subscribers

   answer: a — controlling how VNFs use compute, storage and network resources  
   explanation: OpenStack is the most common VIM implementation.

9. **Which component orchestrates resources across several VIMs and builds end-to-end network services?**  
   (a) VNFM  
   (b) NFVO  
   (c) VIM  
   (d) NFVI

   answer: b — NFVO  
   explanation: The NFV Orchestrator performs both resource orchestration and network service orchestration.

10. **The main difference between NFV and SDN is that NFV —**  
    (a) separates the control plane from the data plane  
    (b) virtualizes network functions as software, while SDN separates control from forwarding  
    (c) is a type of radio access technology  
    (d) only applies to Wi-Fi

    answer: b — virtualizes network functions as software, while SDN separates control from forwarding  
    explanation: They are complementary and are often deployed together.

11. **Which of these is a typical benefit of NFV?**  
    (a) Higher hardware cost  
    (b) Faster service deployment, in hours rather than weeks  
    (c) More physical appliances  
    (d) Vendor lock-in

    answer: b — Faster service deployment, in hours rather than weeks  
    explanation: Software can be instantiated on existing commodity servers without new hardware installation.

12. **A significant security risk introduced by NFV is —**  
    (a) higher antenna gain  
    (b) malware spreading between VNFs sharing the same physical host  
    (c) longer cable runs  
    (d) higher spectrum cost

    answer: b — malware spreading between VNFs sharing the same physical host  
    explanation: Shared infrastructure also reduces visibility of east-west traffic between VNFs.

13. **A CNF differs from a VNF in that a CNF runs in —**  
    (a) containers, typically orchestrated by Kubernetes  
    (b) dedicated hardware  
    (c) analogue circuits  
    (d) the radio unit only

    answer: a — containers, typically orchestrated by Kubernetes  
    explanation: Cloud-native Network Functions are the container-based evolution of VNFs, and the 5G core is built this way.

14. **vEPC means —**  
    (a) a virtualized Evolved Packet Core running as software  
    (b) a very efficient power converter  
    (c) a virtual end-point controller  
    (d) a voice encoding protocol

    answer: a — a virtualized Evolved Packet Core running as software  
    explanation: Telecom applications of NFV include IMS, EPC and the 5G core, plus vCPE and security services.

15. **Service Function Chaining (SFC) in NFV means —**  
    (a) linking VNFs in a defined sequence so traffic passes through them in order  
    (b) joining optical fibres  
    (c) chaining base stations together  
    (d) encrypting a data chain

    answer: a — linking VNFs in a defined sequence so traffic passes through them in order  
    explanation: For example traffic may pass firewall → load balancer → NAT, each as a separate VNF.

16. **PNF stands for —**  
    (a) Physical Network Function  
    (b) Packet Network Filter  
    (c) Private Network Framework  
    (d) Protocol Negotiation Function

    answer: a — Physical Network Function  
    explanation: A PNF is the traditional hardware appliance that a VNF replaces; real networks often run both together.

17. **Which hypervisor-based concept lets many VNFs share one physical server?**  
    (a) Virtual machine  
    (b) Optical splitter  
    (c) Duplexer  
    (d) Repeater

    answer: a — Virtual machine  
    explanation: The hypervisor creates virtual machines and virtual switches so VNFs share one hardware device.

18. **NFV mainly reduces which type of operator cost?**  
    (a) Only spectrum licence cost  
    (b) Both CAPEX and OPEX, by replacing proprietary appliances with commodity servers  
    (c) Only tower rental  
    (d) Only electricity

    answer: b — Both CAPEX and OPEX, by replacing proprietary appliances with commodity servers  
    explanation: Standard servers are cheaper to buy and a software upgrade is cheaper than a hardware swap.

19. **In 5G, NFV is essential mainly because —**  
    (a) the 5G core is cloud-native and its functions run as software  
    (b) 5G uses analogue radios  
    (c) 5G has no core network  
    (d) 5G does not need orchestration

    answer: a — the 5G core is cloud-native and its functions run as software  
    explanation: Network slicing in particular depends on being able to instantiate function instances on demand.

20. **Which is NOT a part of MANO?**  
    (a) NFVO  
    (b) VNFM  
    (c) VIM  
    (d) NFVI

    answer: d — NFVI  
    explanation: NFVI is the infrastructure being managed, not part of the management and orchestration layer itself. This is the most common trap in NFV questions.

---
