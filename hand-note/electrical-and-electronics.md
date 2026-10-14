# Electrical and Electronics — Hand Note

Source: `all-previous-year-answer/written-answers/electrical-and-electronics.md` and `all-previous-year-answer/mcq-answers/electrical-and-electronics.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Circuit Analysis & Network Theorems (Thevenin, Norton, Superposition) (17, 7)](#circuit-analysis--network-theorems-thevenin-norton-superposition-17-7)
2. [Transformers & Electrical Machines (Motors & Generators) (19, 2)](#transformers--electrical-machines-motors--generators-19-2)
3. [Diodes & Rectifiers (PN Junction, Zener, LED) (15, 6)](#diodes--rectifiers-pn-junction-zener-led-15-6)
4. [Transistors (BJT & FET) (12, 9)](#transistors-bjt--fet-12-9)
5. [Signals & Waveforms (14, 1)](#signals--waveforms-14-1)
6. [Power Systems & Generation (Transmission & Distribution) (13, 1)](#power-systems--generation-transmission--distribution-13-1)
7. [Passive Components (R, L, C & Materials) (10, 1)](#passive-components-r-l-c--materials-10-1)
8. [Operational Amplifiers (Op-Amp) (6, 2)](#operational-amplifiers-op-amp-6-2)
9. [Protection Devices (Fuse, MCB, MCCB, Relay, Circuit Breaker) (4, 2)](#protection-devices-fuse-mcb-mccb-relay-circuit-breaker-4-2)
10. [DAC & ADC (Digital-Analog Conversion) (0, 4)](#dac--adc-digital-analog-conversion-0-4)
11. [AC Circuits & Power Analysis (RLC, Power Factor) (2, 2)](#ac-circuits--power-analysis-rlc-power-factor-2-2)
12. [Sensor Circuits & Automated Control Systems (0, 2)](#sensor-circuits--automated-control-systems-0-2)

# TOPIC which may come in future exam

1. [Electrical Safety, Earthing & Shock Protection](#electrical-safety-earthing--shock-protection-0-0)
2. [Battery Types & Charging](#battery-types--charging-0-0)
3. [DC Motor Types, Starters & Speed Control](#dc-motor-types-starters--speed-control-0-0)
4. [Power Factor Correction & Improvement Methods](#power-factor-correction--improvement-methods-0-0)
5. [Filters (Passive & Active, LPF/HPF/BPF/BSF)](#filters-passive--active-lpfhpfbpfbsf-0-0)
6. [Oscillators (RC, LC, Crystal)](#oscillators-rc-lc-crystal-0-0)
7. [Three-Phase Systems (Star & Delta Connections)](#three-phase-systems-star--delta-connections-0-0)
8. [Electrical Measuring Instruments (Ammeter, Voltmeter, Wattmeter)](#electrical-measuring-instruments-ammeter-voltmeter-wattmeter-0-0)
9. [Renewable Energy & Solar PV Systems](#renewable-energy--solar-pv-systems-0-0)
10. [UPS, Inverters & Backup Power Systems](#ups-inverters--backup-power-systems-0-0)
11. [Power System for Telecom (-48V DC Plant, Rectifier & Battery Backup) (for BTCL AM syllabus)](#power-system-for-telecom--48v-dc-plant-rectifier--battery-backup-for-btcl-am-syllabus-0-0)

---

## Circuit Analysis & Network Theorems (Thevenin, Norton, Superposition) (17, 7)

### What is network analysis?
- **Network analysis** means finding unknown values (voltage, current, power) in a circuit made of resistors, sources and other components. The basic tools are **Ohm's Law**, **Kirchhoff's Laws**, and simplification **theorems**.
- Key words: a **node** is a point where two or more components meet; a **branch** connects two nodes; a **mesh/loop** is a closed path with no smaller loop inside it; a **port** is a pair of terminals where the current entering one equals the current leaving the other.
- **Active elements** (voltage source, current source) supply energy. **Passive elements** (resistor, inductor, capacitor) only consume or store it.
- Real-life picture: a house is a network. The mains is the source, every lamp and fan is a branch, and each one needs the full mains voltage - so they are connected in **parallel**.

| Law / theorem | Statement | Use it when |
|---|---|---|
| **Ohm's law** | **V = I × R** | one resistor, or an equivalent resistance |
| **KCL** (current / junction) | the **sum of currents entering a node = sum leaving** — charge is conserved | solving by **node voltages** |
| **KVL** (voltage / loop) | the **sum of EMFs and IR drops around any closed loop = 0** — energy is conserved | solving by **mesh currents** |
| **Superposition** | with several sources, find the response to **one source at a time** (short other voltage sources, open other current sources) and **add** the results | **linear** circuits with multiple sources |
| **Thevenin** | any linear network seen from two terminals = **one voltage source V_th in series with R_th** | you must re-analyse for **many different load values** |
| **Norton** | the same network = **one current source I_N in parallel with R_N** | the dual of Thevenin; **R_N = R_th**, **I_N = V_th / R_th** |
| **Maximum power transfer** | the load receives maximum power when **R_L = R_th** | matching a load to a source |

**How to find the Thevenin equivalent** — the standard numerical:
**V_th** = the **open-circuit voltage** across the two terminals with the load removed.
**R_th** = the resistance looking back into those terminals with **every independent source
deactivated** — **voltage sources replaced by a short, current sources by an open**.

**The catch examiners test:** at maximum power transfer the **efficiency is only 50%**,
because an equal amount is dissipated in R_th. That is acceptable in signal and
communication circuits, where getting the *signal* across matters, but it is unacceptable in
**power systems**, which are deliberately run with **R_L ≫ R_source** for high efficiency.
Note also that **superposition applies only to linear circuits, and only to voltage and
current — never to power**, since power depends on the square of the current.

### Basic quantities and formulas
| Quantity | Symbol / Unit | Formula |
|---|---|---|
| Current | I (ampere) | I = dq/dt = Q/t |
| Voltage | V (volt) | V = W/Q |
| Resistance | R (ohm) | R = V/I = ρL/A |
| Power | P (watt) | P = VI = I²R = V²/R |
| Energy | E (joule or kWh) | E = P × t |

- **1 kWh = 1 unit = 3.6 × 10⁶ J**.
- Resistance of a wire: **R = ρL/A**. If length rises, R rises; if cross-section area (A = πd²/4) rises, R falls. So R ∝ L/d².
- Bulb rating "P watt - V volt" means R = V²/P (the bulb's hot resistance).

### Ohm's Law
- Statement: voltage across a conductor is directly proportional to current through it, at constant temperature.
- Formula: **V = I × R**
- Example: R = 500 Ω, V = 10 V → I = 10/500 = **0.02 A**.

### Series and parallel connections
| | Series | Parallel |
|---|---|---|
| Current | same in all parts | divides among branches |
| Voltage | divides | same across all branches |
| Total R | R = R1 + R2 + ... | 1/R = 1/R1 + 1/R2 + ... |
| Two resistors | sum | R = R1R2/(R1+R2) |
| Effect of one part failing | whole circuit stops | other branches keep working |
| Used in | fuse with load, old Christmas lights | house wiring, street lights |

- In parallel, total resistance is **always smaller than the smallest** resistor. With R1 < R2, R_total < R1.
- **Voltage divider** (series): V_k = V × R_k / R_total. **Current divider** (two parallel): I1 = I × R2/(R1+R2).
- n equal resistors R in parallel give R/n.
- **Voltage sources**: series-aiding add (6 V + 9 V = 15 V); series-opposing subtract (9 − 6 = 3 V).

### Kirchhoff's Laws
- **KCL (Current Law)**: total current entering a node equals total current leaving it - Σi = 0. Based on conservation of charge.
- **KVL (Voltage Law)**: the algebraic sum of voltages around any closed loop is zero - Σv = 0. Based on conservation of energy.
- Worked example (KVL): going around a loop, Vs + 10 − 20 − 50 + 30 = 0 → **Vs = 30 V**.
- **Node method** (uses KCL) and **mesh method** (uses KVL) are the two systematic ways to solve any multi-source circuit: write one equation per unknown node voltage / mesh current and solve.

### Worked example 1 - parallel resistors
Three resistors 10 Ω, 20 Ω, 30 Ω in parallel across 60 V. Total current = V/10 + V/20 + V/30 = 6 + 3 + 2 = **11 A** (R_eq = 60/11 = 5.45 Ω).

### Worked example 2 - power and energy
A resistor takes 5 A at 220 V; heat needed is 99 kJ. P = 220 × 5 = 1100 W. t = E/P = 99000/1100 = **90 s**.

### Superposition Theorem
- In a linear circuit with **more than one independent source**, the response (current/voltage) in any branch = algebraic sum of the responses caused by **each source acting alone** (all other voltage sources shorted, all other current sources opened).
- Steps: (1) deactivate all but one source, (2) find the response, (3) repeat for every source, (4) add all responses algebraically (watch the direction/sign).
- Worked example: V₁ (voltage source alone) = 4 × 6/12 = 2 V; V₂ (current source alone) = 8 V → total V = 2 + 8 = **10 V**.
- Based on the property of **linearity** (additivity + homogeneity).
- Limitation: only valid for **linear** circuits; fails for non-linear elements (diodes, transistors in non-linear region). **Power cannot be superposed** because P = I²R is not linear - add currents/voltages first, then compute power.
- Dependent sources are never deactivated.

### Thevenin's Theorem
- Statement: any linear two-terminal circuit can be replaced by one voltage source **V_th** in series with one resistance **R_th**, connected to the load.
- Steps: (1) remove the load, (2) find open-circuit voltage across the open terminals = V_th, (3) deactivate all sources (short voltage sources, open current sources) and find resistance seen from the terminals = R_th, (4) redraw as V_th in series with R_th and reconnect the load.
- Worked example: V_th = 40 V, R_th = 8 Ω, load R_L = 2 Ω → I_L = 40/(8+2) = **4 A**.
- Typical R_th calculation: a 12 V source with R1 = 2 Ω in series then R2 = 3 Ω in parallel branch, etc. Use V_th = V × R2/(R1+R2) and R_th = R3 + R1R2/(R1+R2).

### Norton's Theorem
- Statement: "dual" of Thevenin's theorem - any linear two-terminal circuit can be replaced by one current source **I_N** in **parallel** with one resistance **R_N**.
- Steps: (1) short the load terminals and find the short-circuit current = I_N, (2) deactivate all sources and find resistance seen from terminals = R_N (this always equals R_th), (3) redraw as I_N parallel with R_N, (4) find load current by current division.
- Relation between the two theorems: **I_N = V_th / R_th**, **R_N = R_th**, V_th = I_N × R_N.
- Worked example: I_N = 2 A, R_N = 4.5 Ω, load R_L = 1.5 Ω → I_L = I_N × R_N/(R_N+R_L) = 2 × 4.5/6 = **1.5 A**; load voltage = 1.5 × 1.5 = 2.25 V.

```
   Thevenin                       Norton
  Rth                         ---------------
 --/\/\/--+--                 |      |      |
  |       |                  (IN)    RN     RL
 (Vth)    RL                  |      |      |
  |       |                   ---------------
```

### Maximum Power Transfer Theorem
- Statement: maximum power is delivered to a load when the **load resistance equals the Thevenin resistance** of the source (R_L = R_th).
- **P_max = V_th² / (4 R_th)**.
- Efficiency at maximum power = **50%** (half the power is lost inside the source). So it is used in communication/electronics, not in power systems.
- AC case: maximum power when **Z_L = Z_th\*** (complex conjugate), i.e. R_L = R_th and X_L = −X_th.
- Example: R_th = 10 Ω, V_th = 40 V → P_max = 1600/40 = **40 W**.

### Worked example 3 - Norton from two measurements
A DC supply gives 30 V at 400 mA and 28 V at 600 mA. The internal (Thevenin/Norton) resistance R = ΔV/ΔI = (30−28)/(0.6−0.4) = 2/0.2 = **10 Ω**. Open-circuit voltage V_th = 30 + 0.4 × 10 = **34 V**. So Norton: **I_N = 34/10 = 3.4 A in parallel with R_N = 10 Ω**.

### Worked example 4 - AC power
200 V, 25 A, phase angle 25°: P = VI cos φ = 200 × 25 × cos 25° = 5000 × 0.9063 ≈ **4531 W** (apparent power S = 5000 VA).

### Comparison table
| Theorem | Equivalent form | Best used for |
|---|---|---|
| Superposition | sum of individual-source responses | circuits with 2+ independent sources |
| Thevenin | single V source + series R | finding current/voltage across **one** changing load |
| Norton | single I source + parallel R | same as Thevenin, current-source form |
| Max. power transfer | R_L = R_th | choosing the load for most power |

### Advantages / disadvantages / applications
- **Advantages**: simplify a complex network to a single source + resistor before studying one branch; help predict circuit behaviour and design power/load matching; isolate one element for analysis.
- **Disadvantages**: only apply to **linear** circuits; results are ideal-case and can be inaccurate for real, non-linear circuits; harder to apply as circuits grow very large; focus on steady state.
- **Applications**: finding voltage/current/power, load matching in telecom, audio and antenna systems, fault finding, power distribution studies.

### Common exam traps & quick MCQ facts
- Bulbs in street lighting and house appliances are connected in **parallel**.
- Parallel total resistance is **less than the smallest** resistor.
- Series-opposing sources: **subtract** (9 V − 6 V = 3 V).
- Wire diameter ×2 and length ×4 → R ∝ L/d² = 4/4 → **same resistance**.
- 60 W, 220 V bulb: R = 220²/60 ≈ **807 Ω**. 100 W, 200 V: R = **400 Ω**.
- A 12 Ω wire cut in two equal halves and paralleled: 6 || 6 = **3 Ω**.
- Superposition is based on **linearity**; voltage sources → short, current sources → open.
- Thevenin R_th = Norton R_N; I_N = V_th/R_th.
- Maximum power transfer: R_L = R_th, efficiency 50%, P_max = V_th²/4R_th.
- What drives current in a circuit: **potential difference (EMF/voltage source)**.
- 1 kWh = 1 Board of Trade unit; February 2020 had **29 days** (leap year).
- KCL = charge conservation; KVL = energy conservation.
- Current from charge: i = dq/dt (differentiate q, then substitute t).

### How to answer the previous questions
- **Parallel resistor current (10/20/30 Ω, 60 V)** and "R1 < R2 parallel": sum V/R for each branch (11 A); total R is less than R1.
- **House/street-light wiring**: parallel (same voltage to each, independent switching).
- **Charge to current (q = 5t sin 4πt mC)**: i = dq/dt = 5 sin 4πt + 20πt cos 4πt mA; at t = 0.5 s → 0 + 10π × 1 ≈ 31.4 mA (the printed formula is garbled; use the product rule).
- **Boil water**: P = VI, t = E/P = 90 s.
- **Wire resistance with changed dimensions**: R = ρL/A, A ∝ d²; the 2d, 4L case gives same R.
- **Series-opposing sources**: subtract. **Bulb rating → resistance**: R = V²/P. **Ohm's law (33 Ω, 2 A)**: V = 66 V.
- **Monthly energy**: P × hours × days / 1000 = 100 × 7 × 29 / 1000 = 20.3 kWh.
- **Superposition basis / Rth, Vth max power**: linearity; P_max = V_th²/4R_th = 40 W.
- **AC power question**: P = VI cos φ.
- **Written "Find I / R / I_ab / current across 2 Ω"**: pick the method that fits - simplify series/parallel first; for a single changing branch use Thevenin (remove branch, find V_th, R_th, I = V_th/(R_th+R)); for a current-source form use Norton; for several sources use superposition or mesh/node equations. Always show the redrawn equivalent circuit and the final substitution.
- **Norton from two load readings**: use R = ΔV/ΔI, then V_th, then I_N = V_th/R (example 3).

*Source (GfG): Network Analysis in Electric Circuits, Norton's Theorem, Maximum Power Transfer Theorem — https://www.geeksforgeeks.org/electrical-engineering/network-analysis-in-electric-circuits/ , https://www.geeksforgeeks.org/nortons-theorem/ , https://www.geeksforgeeks.org/maximum-power-transfer-theorem/*

**Previous MCQ questions:**
- **In the given circuit, resistors of 10$\Omega$, 20$\Omega$, and 30$\Omega$ are connected in parallel, and a voltage source of 60V is applied across them. What is the equivalent current flowing from the voltage source?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*
- **Two resistors R1 and R2 are connected in parallel with R1 < R2. Choose all correct answers below. The total resistance of the combination below is: ______.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*
- **একটি ঘরে ব্যবহৃত বৈদ্যুতিক যন্ত্রপাতি কিভাবে লাগানো থাকে?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*
- **The total charge entering a terminal is given by q=5t\sin 4\mu t\text{ mC}. What is the current at t=0.5\text{ S}?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*
- **A certain amount of water is boiled by inserting a current carrying resistor in water. The heat energy required to boil the water is 99kJ. The current taken by the resistor is 5A at 220V. What is the time required to boil water?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*
- **Bulbs in street lighting are connected in ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 57 (ET: N/A)]*
- **কোন পরিবাহীর তারের ব্যাস দ্বিগুণ এবং দৈর্ঘ্য চারগুণ করা হলে উহার রোধ কত হবে?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*
- **A circuit has two different voltage sources that are connected in a series-opposing form. If the sources are rated at 6V and 9V, what is the total source voltage?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*
- **একটি বাল্বে 60W-220V লেখা থাকলে তার রোধ কত ওহম?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*
- **33 (ohm) resistor সার্কিটে 2amp তড়িৎপ্রবাহ চালিত হলে রেজিস্টারের ভোল্টেজ কত?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*
- **বর্তনীতে তড়িৎ প্রবাহে সৃষ্টি করে কোনটি?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*
- **১০০ ওয়াটের একটি বৈদ্যুতিক বাতি প্রতিদিন ৭ ঘণ্টা জ্বললে ২০২০ সালের ফেব্রুয়ারী মাসে কত তড়িৎ শক্তি খরচ হবে?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*
- **১০০ ওয়াট ও ২০০ ভোল্ট বিশিষ্ট একটি বাতির রোধ কত?** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*
- **A wire resistance is 12 ohms. If it is divided into two parts and the parts are then connected in a parallel combination what will be resistance?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 202 (ET: IBA)]*
- **The concept of which Superposition theorem is based on-** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*
- **A load is connected to a network. At the terminal to which the load is connected, R_{\text{th}}=10 and V_{\text{th}}=40\text{V}. The maximum possible power supplied to the load is-** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*
- **A power system is providing 200\text{ V ac at }25\text{ A}. The phase angle between current and voltage is 25^\circ. What is the power consumed by the system?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*

**Previous Written questions:**
- **Find the Norton equivalent circuit for a DC power supply that has a 30 V terminal voltage when delivering 400mA and a 28V terminal voltage. When delivering 600mA.** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1436 (ET: BUET)]*
- **Find R and I from a circuit.** *[Petrobangla Assistant Manager (IT) 16.09.2022 compact it 714 (ET: BUET)]*
- **Find the Value of I.** *[BMA Signal Assistant Engineer (Computer) 2021 compact it 933 (ET: BUET)]*
- **নিচের সার্কিটের মোট রেজিস্ট্যান্স বের করে, I_3 এর কারেন্ট বের কর।** *[BREB Junior Assistant Manager (ICT) 2021 compact it 949 (ET: N/A)]*
- **EEE related 3 math question.** *[BREB Assistant General Manager (IT) 2021 compact it 935 (ET: N/A)]*
- **Find current across 2 \Omega resistor using Thevenin Theorem:** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 417 (ET: BUET)]*
- **Find the Value of I_{ab} using Norton's Theorem.** *[BMA Signal Assistant Engineer (Computer) 2021 compact it 933 (ET: BUET)]*

## Transformers & Electrical Machines (Motors & Generators) (19, 2)

### What is a transformer?
- A **transformer** is a static (no moving parts) AC device that transfers electrical energy from one circuit to another at the **same frequency**, but can change the **voltage level**. It works by **mutual induction** (Faraday's Law) between a primary and a secondary winding sharing one magnetic core.
- It **transforms voltage and current** (not power, not frequency). It does **not work on DC** - a steady DC gives no changing flux, so no induced EMF. It also blocks DC and electrically isolates two circuits.
- Real-life use: the phone charger and computer power supply (step-down + isolation), the pole-top transformer outside your house (11 kV → 400/230 V), the power-plant transformer (step-up for transmission).

![A transformer: an AC supply Vp drives a current Ip through a primary coil of Np turns wound on a laminated iron core, the magnetic flux circulates round the core, and a secondary coil of Ns turns delivers Vs and Is to a lamp](images/transformer-working-gfg.jpg)

*Follow the dashed arrows round the core — that circulating **magnetic flux** is the only connection between the two sides. The AC in the primary creates a **changing flux**, and by **Faraday's law of electromagnetic induction** a changing flux through the secondary induces a voltage there. Two consequences follow immediately. **A transformer works on AC only** — DC produces a steady flux, no change, no induced EMF — which is the single most asked fact about it. And **the two windings are electrically isolated**; power crosses as magnetism, not as current, which is why transformers also provide safety isolation. The governing relation is the **turns ratio**:

> **Vs / Vp = Ns / Np = Ip / Is**

So **more turns on the secondary steps the voltage up** and fewer steps it down — and because an ideal transformer conserves power (**Vp·Ip = Vs·Is**), **stepping voltage up steps current down** in the same proportion. A transformer changes voltage and current but **never the frequency, and never the power** (bar losses). The **core is laminated** to break up **eddy currents**, and the two loss mechanisms examined are **copper loss (I²R in the windings, varying with load)** and **iron loss (hysteresis + eddy currents, essentially constant)**. Efficiency is typically **95-99%**, the highest of any electrical machine, because there are **no moving parts**. (Diagram: GeeksforGeeks, "Transformer".)*

### How a transformer works (steps)
1. AC voltage is applied to the **primary** winding.
2. The primary current produces an **alternating magnetic flux** in the iron core.
3. The core carries almost all flux to the **secondary** winding.
4. The changing flux induces an **EMF in the secondary** (Faraday's law).
5. If a load is connected, secondary current flows, and the primary draws extra current to balance it.

### EMF equation and turn ratio
- E₁ = −N₁(dΦ/dt), E₂ = −N₂(dΦ/dt) → **E₁/E₂ = N₁/N₂**
- **Turn ratio K = N₂/N₁ = V₂/V₁ = I₁/I₂** (ideal transformer, equal input/output power: V₁I₁ = V₂I₂).
- Step-up: N₂ > N₁ so V₂ > V₁ and I₂ < I₁. Step-down: N₂ < N₁ so V₂ < V₁ and I₂ > I₁.
- The **high-voltage winding always has more turns** (thin wire); the low-voltage winding has fewer turns (thick wire). So in a step-up transformer the secondary has more turns; in a step-down one the primary has more turns.
- EMF equation: **E = 4.44 f N Φm** (volts), where f = frequency, N = turns, Φm = maximum flux. Since Φm = Bm × A, flux density **Bm ∝ V/f**.
- Worked example 1: Vp = 120 V, turn ratio = 10 → Vs = 120 × 10 = **1200 V**.
- Worked example 2: primary turns N₁ = 1000, output 10 kW at Vs = 1000 V → Is = 10 A; with Ip = 8 A, N₂ = (Ip/Is)×N₁ = (8/10)×1000 = **800 turns**.
- Worked example 3: 22 kVA, 2200/220 V, secondary 50 turns → K = 10, primary turns = 10 × 50 = **500**.
- Worked example 4 (step-down current change): load current changes by 15 A; supply current changes by 15 × (N₂/N₁), which is **less than 15 A** for a step-down transformer (e.g. ratio 10:1 → 1.5 A).
- Worked example 5 (V and f change): voltage ↑ 50% (×1.5), frequency ↓ 50% (×0.5) → Bm ∝ V/f = 1.5/0.5 = **3 times** (core saturates, magnetising current rises sharply).

### Transformer parts
| Part | Job |
|---|---|
| Core (laminated silicon steel) | low-reluctance path for flux, laminated to cut eddy-current loss |
| Windings (copper) | primary (input) and secondary (output) coils |
| Insulation | keeps primary/secondary separate (paper, tape, oil) |
| Tank + oil | protection + cooling + insulation (oil-filled types) |
| Conservator | holds extra oil as it expands when hot |
| Breather | keeps moisture out of the oil (silica gel) |
| Radiators/fans | remove heat |

### Types of transformers
| Basis | Types |
|---|---|
| Voltage | step-up, step-down |
| Core | iron core, ferrite core (SMPS, high frequency), toroidal, air core (RF) |
| Winding | two-winding, **auto-transformer** (one winding, tapped; e.g. VARIAC) |
| Use | power, distribution, measurement (CT, PT), pulse, audio/output (impedance matching) |
| Phase | single-phase, three-phase |

- **Which transformer is used in a computer?** The power supply (SMPS) uses a **step-down transformer with a ferrite core** (high frequency); old linear adaptors use a laminated-iron step-down transformer.
- Auto-transformer: smaller, cheaper, better efficiency, but **no electrical isolation**.
- CT (current transformer) steps current down for ammeters; PT (potential transformer) steps voltage down for voltmeters. Never open-circuit a CT secondary.

### Ideal vs practical transformer
- **Ideal**: no winding resistance, no leakage flux, no core loss, infinite permeability, 100% efficiency.
- **Practical**: has copper loss, core loss, leakage flux and magnetising current.

### Efficiency and losses
- η = Output Power / Input Power = Output / (Output + Losses) × 100%.
- **Copper loss** (I²R heating in windings, depends on load, **variable**) and **core/iron loss** (hysteresis + eddy current, depends on voltage and frequency, **constant**) are the two main losses.
- **Flux leakage**: fixed by tighter winding and better core shape. **Eddy current**: fixed by **laminating** the core (this is why cores are laminated). **Hysteresis**: fixed by choosing low-hysteresis core material (silicon steel).
- **Condition for maximum efficiency**: **copper loss = iron (core) loss** (variable loss = constant loss). Load at maximum efficiency = full load × √(Pi/Pcu).
- **Voltage regulation** = (V_no-load − V_full-load)/V_full-load × 100%.
- **Parallel operation of single-phase transformers**: the most essential condition is **same polarity** (and same voltage ratio; ideally equal per-unit impedance for load sharing). Three-phase transformers also need the same phase sequence and phase-angle shift.
- **Three-phase connections**: Y-Y, Δ-Δ, Y-Δ, Δ-Y. In **Y-Y**, the **neutral** is made available so that unbalanced load current and third-harmonic currents have a path, the phase voltages stay stable and the system can be earthed / give a 4-wire supply.

### Electrical machines: motors and generators
- **Electric machine** = device converting electrical ⇄ mechanical energy. Stationary machine: transformer. Dynamic (rotating) machines: motors and generators.
- **Motor**: electrical energy → mechanical energy (rotation). A current-carrying rotor coil placed in a magnetic field feels a force and turns (Fleming's left-hand rule).
- **Generator**: mechanical energy → electrical energy, using electromagnetic induction (a coil rotating in a magnetic field induces EMF; Fleming's right-hand rule). So the device that converts mechanical into electrical energy is a **generator (dynamo / alternator)**.
- Both share: **stator** (stationary part) and **rotor** (rotating part); DC machines additionally use a **commutator** and **brushes**. A generator needs a **prime mover** (turbine/engine).

| Machine type | Power source | Example use |
|---|---|---|
| DC motor/generator | direct current | robotics, traction, old power plants |
| AC induction motor | alternating current | industrial drives, fans, pumps |
| Synchronous motor/alternator | alternating current | power plants, power-factor correction |

### DC generator facts
- EMF equation: **E = (P Φ Z N)/(60 A)**. So generated EMF is directly proportional to **flux per pole (Φ) and speed (N)**.
- **Commutator**: converts the alternating EMF induced in the armature into **unidirectional (DC)** output - its sole purpose.
- Two DC generators in parallel: if the field of one is weakened too much, its EMF drops below the bus voltage; it stops supplying, takes **no load (the other takes the whole load)** and may even **run as a motor** (current reverses).

### AC machines - alternator and induction motor
- **Synchronous speed**: **Ns = 120 f / P** (rpm), f = frequency (Hz), P = number of poles. So **more poles → lower speed** for the same frequency (alternator speed falls if pole number is increased at fixed f; or frequency falls if speed is fixed).
- **Slip**: s = (Ns − N)/Ns. Rotor speed N = Ns(1 − s). An induction motor always runs a little **below** Ns (slip 0.5%-5% at full load); slip = 1 at start.
- Speed of the stator field **relative to the rotor** = Ns − N (this is the slip speed).
- **Synchronous motor**: runs at exactly Ns (slip 0), **not self-starting**. **Under-excited → lagging power factor; over-excited → leading power factor** (used as a synchronous condenser to correct PF).
- **Single-phase induction motor**: **zero starting torque** (two equal opposite rotating fields), so it needs an extra **starting winding** (auxiliary winding about 90° electrical from the main winding), capacitor or shading coil. Types: split-phase, capacitor-start, capacitor-run, shaded-pole.
- **Three-phase induction motor**: self-starting, rugged, cheap - the industrial workhorse. Max torque is independent of rotor resistance, but the slip at max torque is s = R₂/X₂; adding rotor resistance increases starting torque (slip-ring motor).
- Raising an induction motor's efficiency or power factor does not noticeably change its speed - speed depends mainly on frequency, poles and load (slip), and stays slightly below Ns.

### Worked example 6 - induction motor relative speed
4-pole, 50 Hz induction motor running at 1300 rpm. Ns = 120×50/4 = 1500 rpm. Speed of stator field relative to rotor = 1500 − 1300 = **200 rpm** (slip = 200/1500 = 13.3%).

### Worked example 7 - alternator feeding a motor (written question)
12-pole alternator at 500 rpm: f = PN/120 = 12 × 500/120 = **50 Hz**. 8-pole induction motor: Ns = 120 × 50/8 = **750 rpm**. Slip 3% → full-load speed N = 750 × (1 − 0.03) = **727.5 rpm**.

### Comparison table
| | Transformer | Motor | Generator |
|---|---|---|---|
| Moving parts | none | yes | yes |
| Energy | AC voltage level change | electrical → mechanical | mechanical → electrical |
| Principle | mutual induction | force on conductor | electromagnetic induction |
| Efficiency | very high (95-99%) | 80-95% | 85-98% |

### DC motor speed
- Speed of a DC shunt motor can be raised **above full-load speed by weakening the field** (field rheostat / field control) since N ∝ V/Φ. Below base speed: armature voltage control or armature rheostat.

### Advantages / disadvantages of electric machines
- **Advantages**: high efficiency, low running cost, precise speed/torque control, low maintenance (fewer moving parts than engines), clean.
- **Disadvantages**: high upfront cost, depends on stable power supply, complex machines need trained operators.

### Common exam traps & quick MCQ facts
- Transformer changes **voltage and current**; frequency and power (ideally) stay the same.
- Transformer does not work on DC.
- Core is **laminated to reduce eddy-current loss**.
- Maximum efficiency when **copper loss = iron loss**.
- High-voltage winding = more turns.
- Parallel transformers: **same polarity** is essential.
- Ns = 120f/P; more poles → less speed.
- Induction motor never reaches Ns; synchronous motor does.
- Under-excited synchronous motor → lagging PF; over-excited → leading.
- Commutator = converts AC to DC in a DC generator.
- DC generator EMF ∝ flux × speed.
- Single-phase induction motor is not self-starting.
- Weak field in DC shunt motor → higher speed (a broken field circuit makes it race dangerously).
- Generator = mechanical → electrical; motor = electrical → mechanical.

### How to answer the previous questions
- **Step-down transformer, load current changes 15 A**: supply current change = 15 × N₂/N₁ (smaller than 15 A).
- **EMF of DC generator is proportional to**: flux per pole and speed.
- **Parallel transformers' essential condition**: same polarity (and same voltage ratio).
- **V up 50%, f down 50%**: Bm ∝ V/f → becomes 3 times.
- **Which winding has more turns**: the high-voltage one (secondary for step-up, primary for step-down; the Bangla key given secondary).
- **Why laminate the core**: to reduce eddy-current loss.
- **Why neutral in Y-Y**: path for unbalanced/triplen-harmonic currents, stable phase voltages, earthing and 4-wire supply.
- **Efficiency/PF up, induction motor speed?** Speed stays almost the same (slightly higher as slip drops) - the question text is garbled (verify).
- **Single-phase motor stator winding question** (text garbled, verify): the single-phase motor stator has a main (running) winding and an auxiliary (starting) winding displaced by 90 electrical degrees.
- **Synchronous motor at under-excitation**: lagging PF.
- **Alternator pole number increased**: speed decreases (N = 120f/P).
- **Mechanical → electrical device**: generator/alternator. **A transformer transforms**: voltage (and current) levels.
- **Induction motor relative speed / alternator-motor slip** (written): Ns = 120f/P, then N = Ns(1 − s) - see examples 6 and 7.
- **DC shunt motor speed above full load**: field weakening. **Max efficiency**: Pcu = Pi. **Two generators in parallel, weak field**: it stops generating/acts as motor. **Commutator**: AC → DC.
- **Transformer in computer**: step-down (SMPS ferrite-core) transformer.

*Source (GfG): Transformer – Definition, Types, Working Principle, Equations & Examples, Types of Electric Machines, Torque Slip Characteristics of Induction Motor — https://www.geeksforgeeks.org/physics/transformer/ , https://www.geeksforgeeks.org/transformer/ , https://www.geeksforgeeks.org/electrical-engineering/types-of-electric-machines/ , https://www.geeksforgeeks.org/electrical-engineering/torque-slip-characteristics-of-induction-motor/ ; EMF equation, Ns = 120f/P, parallel-operation and synchronous-motor excitation facts are standard theory (not from GfG).*

**Previous MCQ questions:**
- **In a step down transformer, there is a change of 15A in the load current. This results in changing of supply current of -** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*
- **The emf generated in a DC generator is directly proportional to-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*
- **For successful operation of two single phase transformers connected in parallel, the most essential condition is that them** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 48 (ET: N/A)]*
- **The applied voltage of a certain transformer is increased by 50%, while the frequency is reduced by 50%. The Maximum core flux density will.** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 49 (ET: N/A)]*
- **ট্রান্সফরমারের কোন উইন্ডিং এ বেশি প্যাঁচ থাকে? সেকন্ডারি উইন্ডিং** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*
- **ট্রান্সফরমারের কোন উইন্ডিং এ বেশি প্যাঁচ থাকে?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*
- **নিম্নের কোনটি কমানোর জন্য ট্রান্সফরমারের কোর লেমিনেটিং করা হয়?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)], [BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*
- **Y-Y Connection এ neutral করা হয় কেন?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*
- **Efficiency এবং power factor বাড়ালে induction motor Gi speed কি হবে?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **Stator winding single phase motor 97 PETIT RT?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **Synchronous motor run in What type of power factor at under excitation** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **What will be speed if pole no is increased in alternator?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **Which device converts mechanical energy into electrical energy?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 175 (ET: N/A)]*
- **A transformer transforms ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*
- **A 4-pole 50Hz induction motor running at 1300 rpm. The speed of stator magnetic field with respect to rotor is ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*
- **The speed of a DC shunt motor is required to be more than full load speed. This is possible by-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*
- **The ordinary efficiency of a given transformer is maximum when-** *[BPSC Assistant Maintenance Engineer 2019 compact it 189 (ET: N/A)]*
- **If two generators are running in parallel and field of one of the generators is weakened too much then it will-** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*
- **The sole purpose of a commutator in a DC generator is to-** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*

**Previous Written questions:**
- **Which Transformer is used in computer?** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 404 (ET: N/A)]*
- **A 3phase 12 pole alternator running at 500 rpm supplying power to an 8 pole induction motor. If ship is 3% what is the full load speed of the motor?** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1054 (ET: BUET)]*

## Diodes & Rectifiers (PN Junction, Zener, LED) (15, 6)

### Semiconductor basics (needed for diode questions)
- **Conductor**: no forbidden gap (conduction and valence bands overlap). **Insulator**: very large gap (> ~5 eV). **Semiconductor**: small gap (Si 1.1 eV, Ge 0.67 eV).
- At **absolute zero (0 K)** a pure semiconductor behaves like an **insulator** (no free electrons). Heat raises conductivity - semiconductors have a **negative temperature coefficient** of resistance.
- **Doping** adds impurities: **n-type** uses **pentavalent** atoms (P, As, Sb) → extra electrons (majority carriers = electrons). **p-type** uses **trivalent** atoms (Boron, Aluminium, Gallium, Indium) → holes (majority carriers = holes). So adding boron to silicon makes it **p-type**.

### PN junction diode
- A **PN junction diode** is a two-terminal semiconductor made by joining **p-type** and **n-type** material. It conducts current mainly in **one direction**. Terminals: **anode (P)** and **cathode (N)**.
- **Symbol**: a triangle with a bar; the **arrow shows the direction of conventional current flow (anode → cathode)**, the bar is the cathode.
- **Formation**: holes diffuse from p to n and electrons from n to p. Near the junction they recombine and leave fixed ions - this is the **depletion region** (no free carriers). It forms **as soon as the p and n regions are joined (even with zero bias)** and creates a **built-in potential barrier** (E₀ = V_T ln(N_D N_A / n_i²)).
- **Zero bias**: no external voltage; the barrier stops current.
- **Forward bias**: p-side to (+), n-side to (−). The barrier shrinks, the depletion region becomes thin; current flows easily once the barrier is overcome (~0.7 V silicon, ~0.3 V germanium).
- **Reverse bias**: p-side to (−), n-side to (+). The barrier widens; almost no current flows (only a tiny leakage current of minority carriers) until **breakdown voltage**.

![A full-wave bridge rectifier: an AC input feeds a bridge of four diodes A, B, C and D, whose output drives a smoothing capacitor in parallel with a load resistor RL](images/full-wave-rectifier-gfg.png)

*A diode is a **one-way valve for current**, and this is what that property is used for. In **forward bias** (p-side positive) the barrier shrinks and the diode **conducts** once past the knee voltage — **0.7 V for silicon, 0.3 V for germanium**. In **reverse bias** it **blocks**, passing only a tiny leakage current, until the **breakdown voltage**. In the **bridge rectifier** shown, the four diodes conduct in **diagonal pairs**: on one half-cycle A and C conduct, on the other B and D — so **both halves of the AC waveform are steered through the load in the same direction**, giving full-wave rectification **without a centre-tapped transformer**. The **capacitor across R_L is the filter**, charging at the peaks and discharging between them to smooth the pulsating DC and reduce the **ripple**. Numbers to remember: **half-wave** uses **1 diode**, has ripple factor **1.21** and efficiency **40.6%**, with output frequency = **f**; **full-wave/bridge** uses **2 or 4 diodes**, ripple factor **0.48**, efficiency **81.2%**, and output frequency **2f** — the doubled frequency being why it is so much easier to smooth. **PIV** for a bridge is **Vm**, against **2Vm** for the centre-tapped type. The special diodes: a **Zener** is **designed to operate in reverse breakdown** and so acts as a **voltage regulator**, and an **LED** emits light when forward biased. (Diagram: GeeksforGeeks, "Full Wave Rectifier".)*

| Bias | Depletion width | Current | Capacitance type |
|---|---|---|---|
| Forward | narrow | large | **diffusion capacitance** |
| Reverse | wide | tiny leakage | **transition (depletion) capacitance** (varactor use) |

### V-I characteristic (three zones)
1. Zero bias - no current.
2. Forward bias - current rises slowly, then steeply once the knee (cut-in) voltage is crossed.
3. Reverse bias - tiny reverse-saturation current until breakdown.
- Ideal diode = closed switch when forward biased, open switch when reverse biased.

### Diode current - worked example (written question type)
A diode (forward drop 0.75 V) is in series with a 10 kΩ resistor and a source Vs: **I = (Vs − 0.75 V)/10 kΩ**. For Vs = 10 V → I = 9.25/10 000 = **0.925 mA**. Steps: (1) check the diode is forward biased, (2) replace it by a 0.75 V drop, (3) apply KVL, (4) Ohm's law. If the source were reversed, I ≈ 0.

### Rectifiers (Diode application: AC → DC)
- A **rectifier** converts AC to DC using one or more diodes. It is the device that makes **DC from AC**; the reverse job (DC → AC) is done by an **inverter**.
- **Half-wave rectifier**: single diode; only the positive half-cycle passes, the other half is blocked (output = 0). Simple but has high ripple. Output frequency = input frequency.
- **Full-wave centre-tapped rectifier**: 2 diodes + centre-tapped transformer; **PIV = 2Vm**.
- **Bridge rectifier**: 4 diodes, no centre tap; **PIV = Vm**; two diodes conduct in each half-cycle; output frequency = **2 × input frequency**.

```
Half-wave:  input  /\  /\      output  /\    /\
                  /  \/  \            /  \__/  \
Full-wave:  output /\/\/\/\   (both halves positive)
```

| Formula | Half-wave | Full-wave |
|---|---|---|
| Vdc | Vm/π (≈0.318 Vm) | 2Vm/π (≈0.636 Vm) |
| Vrms | Vm/2 | Vm/√2 |
| Idc | Im/π | 2Im/π |
| Ripple factor γ | **1.21** | **0.482** |
| Max. efficiency | **40.6%** | **81.2%** |
| Form factor | 1.57 | 1.11 |
| Output with diode drop | Vp/π − Vd | bridge: Vm − 2Vd |

- General: Ripple Factor γ = √[(Vrms/Vavg)² − 1]; η = (Pout/Pin) × 100.
- Worked example 1 (half-wave): Pout = 15 W, Pin = 40 W → η = (15/40)×100 = **37.5%**.
- Worked example 2 (bridge): input 10 sin(2π·60t) V → Vm = 10 V; Vout peak = 10 − 2(0.7) = **8.6 V**; Vrms(input) = 7.07 V; output ripple frequency = 120 Hz.
- Worked example 3 (half-wave, 6 V peak, RL = 100 Ω, diode RD = 6 Ω): Im = 6/106 ≈ 57 mA, Idc = Im/π ≈ 18.1 mA, Vdc ≈ 1.81 V, η ≈ 37%.
- **Filter**: a capacitor across the load charges at the peaks and discharges in the gaps, reducing ripple (larger C → smaller ripple; ripple voltage ≈ I/(2fC) for full-wave). Other filters: choke (inductor), LC, π-filter.

### Zener diode
- A heavily doped PN junction designed to work in **reverse breakdown**. It conducts in the **reverse** direction at a fixed breakdown voltage **Vz** (2.4 V to 200 V), so it is used as a **shunt voltage regulator**. In forward bias it behaves like a normal diode.
- **During breakdown the voltage across the Zener stays almost constant** while the current changes a lot - the key property.
- Two breakdown mechanisms: **Zener breakdown** (tunnelling, heavy doping, thin depletion layer, Vz below about 5-6 V, negative temperature coefficient) and **Avalanche breakdown** (collision ionisation, light doping, above ~6 V, positive temperature coefficient). Around 5-6 V the temperature effects cancel (most stable).
- Needs a **series resistor** to limit current; the Zener must be in **reverse bias** and operate between Iz(min) and Iz(max); power rating Pz = Vz × Iz(max).
- Uses: voltage regulation, over-voltage protection, clipping circuits, reference voltage.
- Series resistor: Rs = (Vin − Vz)/(Iz + IL).

### LED and other special diodes
| Type | Special property | Common use |
|---|---|---|
| Zener diode | operated in reverse breakdown at a fixed voltage | voltage regulation |
| LED (Light Emitting Diode) | forward-biased, emits light by electron-hole recombination (GaAs, GaP, GaN) | indicators, displays, lighting |
| Photodiode | reverse-biased, current rises with light | sensors, optical receivers |
| Schottky diode | metal-semiconductor junction; very low forward drop (0.2-0.3 V), fast | high-speed switching/rectification |
| Varactor | reverse-bias capacitance varies with voltage | tuners, oscillators |
| Tunnel diode | negative resistance | microwave oscillators |
| Laser diode | LED with an optical resonator; coherent light | fibre optics, CD/DVD, laser pointers |

**LED vs Laser diode** (not from GfG): LED light is incoherent, wide spectrum (20-40 nm), diverging, low power, simple, cheap, long-lived; laser diode has mirrors (resonator), emits narrow, coherent, directional beam, higher power, needs a threshold current and driver, costs more.

**Functions of a diode**: rectification, clipping/clamping, voltage regulation (Zener), switching, demodulation, protection (freewheeling/flyback), logic gates, light emission/detection.

**Four-layer device**: **SCR/thyristor (PNPN)**, Shockley diode - a three-layer device is a BJT, two-layer is a diode.

**Integrated circuit (IC)**: a complete circuit of transistors with diodes, resistors and capacitors built on one chip.

**Diode vs inductor** (written "What is Diode and Inductor?"): a diode is a one-way semiconductor device (current only anode → cathode); an inductor is a passive coil that stores energy in a magnetic field and opposes change in current (V = L di/dt, unit henry).

### Advantages / disadvantages
- **Half-wave**: simple, cheap, but low efficiency (~40.6% max), high ripple, wastes half the cycle, DC saturates transformer.
- **Full-wave/bridge**: higher efficiency (~81.2% max), lower ripple, double ripple frequency; bridge needs 4 diodes (two drops, Vm − 2Vd); centre-tapped needs a special transformer and PIV = 2Vm.
- Applications of rectifiers: chargers, power supplies, AM demodulation, peak detectors.

### Common exam traps & quick MCQ facts
- Depletion layer forms at the junction as soon as p and n are joined.
- Diode arrow = conventional current direction (anode to cathode).
- Si cut-in 0.7 V, Ge 0.3 V.
- Half-wave efficiency 40.6%, full-wave 81.2%; ripple 1.21 vs 0.482.
- Bridge PIV = Vm; centre-tap PIV = 2Vm.
- Full-wave output frequency = 2 × input frequency.
- Zener works in **reverse breakdown**; the voltage across it stays nearly constant.
- Forward-bias capacitance = **diffusion capacitance**; reverse = transition/depletion capacitance.
- p-type dopant = trivalent (boron, Al, Ga, In); n-type = pentavalent (P, As, Sb).
- Pure semiconductor at 0 K = insulator. No forbidden gap = conductor.
- SCR is the four-layer device. Rectifier = AC → DC. Inverter = DC → AC.
- Capacitor filter reduces ripple factor but cannot remove it completely.

### How to answer the previous questions
- **Arrow in diode symbol**: shows conventional current direction.
- **When is the depletion layer formed**: on joining p and n (diffusion and recombination at the junction).
- **What stays constant in Zener breakdown**: the voltage across the diode. **Zener is a ___ conducting device / what must be true**: conducts in reverse breakdown; reverse biased and with a series resistor.
- **Full-wave efficiency**: 81.2%. **Four-layer device**: SCR (thyristor). **AC → DC device / work of a rectifier / how to convert AC to DC**: rectifier (transformer → rectifier diodes → filter capacitor → regulator).
- **Complete circuit with transistors, diodes, R, C**: integrated circuit (IC).
- **Silicon + what becomes p-type**: boron (trivalent). **Forward-bias capacitance**: diffusion. **No forbidden region**: conductor. **Semiconductor at absolute zero**: insulator.
- **Explain PN junction working with symbol, forward vs reverse**: draw symbol; define depletion region, barrier; give table of forward vs reverse bias and V-I curve.
- **Current through 10 kΩ with 0.75 V drop**: KVL, I = (V − 0.75)/10k.
- **LED vs laser diode / functions of diode**: use the comparison above. **Name of AC to DC**: rectification.

*Source (GfG): PN Junction Diode, Half Wave Rectifier, Full Wave Rectifier, Zener Diode — https://www.geeksforgeeks.org/physics/p-n-junction-diode/ , https://www.geeksforgeeks.org/electronics-engineering/half-wave-rectifier/ , https://www.geeksforgeeks.org/physics/full-wave-rectifier/ , https://www.geeksforgeeks.org/zener-diode/ ; LED vs laser diode and doping facts are standard theory (not from GfG).*

**Previous MCQ questions:**
- **একটি ডায়োডের সাংকেতিক চিত্রে দেখানো তীর চিহ্নটি কী নির্দেশ করে?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*
- **একটি ডায়োডে ডিপলেশন লেয়ার কখন তৈরি হয়?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*
- **ব্রেকডাউন ঘটলে জিনার ডায়োডের ক্ষেত্রে কোনটি প্রায় অপরিবর্তিত থাকে?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*
- **ফুল-ওয়েভ রেক্টিফায়ারের কর্মদক্ষতা কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*
- **নিম্নের কোনটি চার লেয়ার বিশিষ্ট ডিভাইস?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)], [BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*
- **নিচের কোন ইলেকট্রনিক্স যন্ত্র AC থেকে DC তৈরি করতে পারে?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*
- **ট্রানজিস্টরের সাথে ডায়াড বা রেজিস্টর এবং ক্যাপাসিটর দিয়ে তৈরি পূর্ণাঙ্গ সার্কিটকে কী বলে?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*
- **সিলিকনের সাথে কোন পদার্থ যোগ করলে তা p-টাইপে পরিণত হয়?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*
- **Which type of capacitance form in forward bias.** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **When there is no forbidden region between the conductance band and valence band, the substance is called.** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 202 (ET: IBA)]*
- **At absolute zero temperature, a semiconductor behaves as a/an-** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*
- **What is the Work of a Rectifier?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*
- **Zener diode is a _____ conducting device.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*
- **What should be true for a Zener Diode?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*
- **Which device is need to converts AC to DC?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*

**Previous Written questions:**
- **What is the name of AC current to DC current?** *[BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 404 (ET: N/A)]*
- **How to AC converted into DC?** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 595 (ET: N/A)]*
- **Explain the working principle of a PN junction diode. Draw its symbol and describe the difference between forward bias and reverse bias.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*
- **Determine the current passing through a 10\text{ k}\Omega resistor. Assume a forward voltage drop of 0.75\text{ V} across the diode.** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1439 (ET: BUET)]*
- **What is Diode and Inductor?** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 498 (ET: N/A)]*
- **How does LED differ from Laser Diod? What are the function of Diode?** *[BTRC Assistant Director (Technical) 2021 compact it 808 (ET: IBA)]*

## Transistors (BJT & FET) (12, 9)

### What is a transistor?
- A **transistor** is a three-terminal semiconductor device that works as an **amplifier** (small signal → big signal) and as an **electronic switch**. The word comes from "transfer resistor". It is the building block of every IC, CPU and memory chip.
- Two big families: **BJT** (Bipolar Junction Transistor - current-controlled) and **FET** (Field Effect Transistor - voltage-controlled).

### BJT (Bipolar Junction Transistor)
- **BJT** = **B**ipolar **J**unction **T**ransistor. It has **3 terminals** and **2 PN junctions**: **Emitter (E)**, **Base (B)**, **Collector (C)**. It comes in **NPN** and **PNP** types. "Bipolar" because both electrons and holes carry current.
- **Doping/size**: Emitter = heavily doped (emits carriers); **Base = very thin and lightly doped**; Collector = moderately doped and physically the largest (collects carriers, dissipates heat).
- In an **n-p-n** transistor the middle **P** part is the **base**. In a **p-n-p** transistor the middle N part is the base.
- Core rule: **I_C = β × I_B** - a small base current controls a much larger collector current (current-controlled device). Also **I_E = I_B + I_C**.
- **Current flow**: in an NPN transistor, electrons flow from the **emitter to the collector** (conventional current flows collector → emitter); in a PNP, holes flow from emitter to collector. Normal operation: **emitter-base junction forward biased, collector-base junction reverse biased**.

| Region | Emitter-Base junction | Collector-Base junction | Behaves as |
|---|---|---|---|
| **Active** | **forward** biased | **reverse** biased | an **amplifier** — Ic = β × Ib |
| **Saturation** | **forward** | **forward** | a **closed switch** (ON) |
| **Cut-off** | **reverse** | **reverse** | an **open switch** (OFF) |
| **Reverse-active** | reverse | forward | rarely used, poor gain |

**So a transistor used as a switch is driven between saturation and cut-off, while a
transistor used as an amplifier is biased in the active region** — that one line answers
most BJT questions.

**The current relations:** **Ie = Ib + Ic**, **β = Ic / Ib** (current gain, typically
50-300), **α = Ic / Ie** (slightly less than 1), and the two are linked by
**β = α / (1 − α)** and **α = β / (β + 1)**. The **base is made very thin and lightly
doped** so that most carriers injected from the emitter sweep straight through to the
collector rather than recombining — which is precisely why Ic is so much larger than Ib.

| | **BJT** | **FET** |
|---|---|---|
| Controlled by | **current** (Ib) | **voltage** (Vgs) |
| Carriers | **bipolar** — both electrons and holes | **unipolar** — one type only |
| Input impedance | **low** | **very high** |
| Terminals | Emitter, Base, Collector | Source, Gate, Drain |
| Noise, power | noisier, higher power | quieter, lower power, **denser on a chip** |

That last row is why **MOSFETs**, not BJTs, are what modern ICs are built from. The three
BJT configurations are **common emitter** (high voltage *and* current gain, **output phase
inverted** — the usual amplifier), **common base** (high voltage gain, current gain < 1) and
**common collector / emitter follower** (voltage gain ≈ 1, used as a **buffer** for impedance
matching).

### BJT operating regions
| Region | Junction bias | Use |
|---|---|---|
| Active | Base-Emitter forward, Collector-Base reverse | amplification |
| Saturation | both junctions forward | transistor fully ON (closed switch), VCE(sat) ≈ 0.2 V |
| Cut-off | both junctions reverse | transistor fully OFF (open switch), IB = 0, IC ≈ 0 |

### Current gains and their relations
- **α (alpha)** = I_C/I_E (always slightly **< 1**, e.g. 0.95-0.99) - used in common base.
- **β (beta)** = I_C/I_B (typically 20-500) - used in common emitter.
- **γ (gamma)** = I_E/I_B = β + 1 - used in common collector.
- Relations: **β = α/(1 − α)**, **α = β/(1 + β)**, **I_E = I_B(1 + β)**.

### BJT configurations
| Configuration | Input/Output/Common | Voltage gain | Current gain | Power gain | Input Z | Output Z | Phase shift |
|---|---|---|---|---|---|---|---|
| Common Emitter (CE) | Base/Collector/Emitter | Medium-high | Medium (β) | **Highest** | Medium | Medium-high | 180° |
| Common Base (CB) | Emitter/Collector/Base | High | Low (α < 1) | Medium | Low | Very high | 0° |
| Common Collector (CC) | Base/Emitter/Collector | Low (≈1) | High (γ) | Medium | **High** | **Low** | 0° |

- **Common collector = emitter follower = voltage follower** (output follows input; voltage gain just under 1). Main purpose: **impedance matching / buffering** - connect a high-impedance source to a low-impedance load.
- **CE** is the most widely used amplifier (audio). **CB** is used at high frequencies (RF) and for impedance matching. Maximum **voltage gain** is the question's twist: CB can give high voltage gain, CE gives high voltage **and** highest power gain - read the question: usually "CE gives maximum voltage gain" in textbooks with loads; the GfG table lists CB as high voltage gain and CE medium. State the one your key uses (verify).

### Biasing and frequency response
- **Biasing** sets the DC operating point (Q-point) in the middle of the active region. If the circuit is **not biased correctly**, the signal is **distorted/clipped**, the transistor may go into saturation/cut-off, and a hot transistor may suffer **thermal runaway**. Methods: fixed bias, collector-to-base bias, voltage-divider bias (most stable), emitter bias.
- The gain of a transistor amplifier **falls at high frequency** because of **internal junction (inter-electrode) and stray/wiring capacitances** (and transit time). Gain falls at low frequency because of coupling and bypass capacitors.

### BJT as switch and amplifier
- **Switch**: IB = 0 → cut-off (OFF); enough IB → saturation (ON). Used in logic gates, relay drivers.
- **Amplifier**: biased in active region; a small base signal gives a large collector signal.
- Worked example 1: CB circuit, α = 0.95, I_B = 0.2 mA. I_E = I_B/(1 − α) = 0.2/0.05 = **4 mA**; I_C = α I_E = 3.8 mA.
- Worked example 2: I_E = 1 A, I_C = 0.95 A → I_B = I_E − I_C = **0.05 A** (50 mA); α = 0.95, β = 19.
- Worked example 3: β = 100, I_B = 20 µA → I_C = 2 mA, I_E = 2.02 mA.

### FET (Field Effect Transistor)
- A **FET** is a **voltage-controlled, unipolar** device (only majority carriers) with terminals **Gate (G), Drain (D), Source (S)**. The gate voltage creates an electric field that controls current in the channel - almost **no gate current** (very high input impedance, low noise, small size, low power).
- **JFET**: PN-junction gate on a doped silicon bar; the reverse-biased gate depletion region **pinches off** the channel as |VGS| increases. It is **voltage controlled**, not current controlled.
- **MOSFET** (Metal Oxide Semiconductor FET): gate insulated from channel by SiO₂, so input resistance is even higher than JFET. Types: **depletion mode** (conducts at VGS = 0; gate voltage reduces current) and **enhancement mode** (needs gate voltage > threshold V_T to form a channel). **NMOS** channel = electrons (n-channel), **PMOS** = holes. CMOS = NMOS + PMOS together (basis of digital ICs).
- **Body effect**: for an n-channel enhancement MOSFET, if the source is at a higher potential than the bulk (V_SB > 0), the **threshold voltage V_T increases**.

#### How an n-channel JFET works with various VGS and VDS
1. **VGS = 0, small VDS**: channel fully open; I_D rises linearly with VDS (ohmic region).
2. **VGS = 0, VDS increases to pinch-off (V_P)**: depletion layers touch near the drain; I_D stops growing and becomes constant **I_DSS** (saturation).
3. **VGS negative**: reverse bias widens depletion regions, narrowing the channel; I_D falls and pinch-off happens at smaller VDS.
4. **VGS = V_GS(off) (= −V_P)**: channel closed, I_D = 0 (cut-off).
5. Very large VDS: **breakdown**. Drain current in saturation: **I_D = I_DSS (1 − VGS/V_P)²**.

#### NMOS working (enhancement)
- Structure: p-type substrate, two heavily doped n+ regions (source and drain), thin oxide layer and metal/poly-Si gate on top.
- VGS < V_T: no channel, **cut-off**. VGS > V_T: electrons are attracted under the oxide, forming an **n-channel** (inversion layer); then current flows from drain to source.
- **Triode (linear) region** (V_DS < V_GS − V_T): **I_D = k[(V_GS − V_T)V_DS − V_DS²/2]**, where k = μnCox(W/L). Acts like a voltage-controlled resistor.
- **Saturation region** (V_DS ≥ V_GS − V_T): **I_D = (k/2)(V_GS − V_T)²** - constant current, used for amplifiers.
- Worked example 4 (written): k = 1.3 mA/V², V_GS = 2.5 V, V_t = 0.95 V; assume V_DS = 0.5 V (a reasonable linear-region value, V_DS < V_GS − V_t = 1.55 V). I_D = 1.3[(1.55)(0.5) − 0.5²/2] = 1.3 × (0.775 − 0.125) = **0.845 mA**. (Always state the assumed V_DS.)

### FET operating regions
| Region | Condition | Behaviour |
|---|---|---|
| Ohmic | VDS < pinch-off | acts as voltage-controlled resistor |
| Saturation | VDS > (VGS−VP) | constant current, used for amplification |
| Cut-off | VGS < pinch-off voltage | current = 0, device OFF |
| Breakdown | VDS very high | uncontrolled current, can damage the device |

- **JFET amplifier configurations**: common source (180° shift, most used), common drain/**source follower** (buffer, gain ≈ 1), common gate.
- JFET parameters: **transconductance g_m = ΔI_D/ΔV_GS**, drain resistance r_d = ΔV_DS/ΔI_D, amplification factor μ = g_m × r_d.

### BJT vs FET - comparison table
| Feature | BJT | FET |
|---|---|---|
| Control | Current-controlled | Voltage-controlled |
| Carriers | Bipolar (electrons + holes) | Unipolar (one type) |
| Input impedance | Low | Very high |
| Noise | Higher | Lower |
| Terminals | Emitter, Base, Collector | Source, Gate, Drain |
| Gain-bandwidth | Higher | Lower |
| Size / ICs | Larger | Smaller; ideal for VLSI |
| Thermal stability | Less (thermal runaway) | Better |
| Switching speed | Slower | Faster, low power |

### Advantages / disadvantages / applications
- **BJT**: high gain and good high-frequency performance, but more noise, higher power use and lower thermal stability. Uses: audio amplifiers, switches, oscillators, logic gates.
- **FET**: very high input impedance, low power/noise, tiny - but generally lower gain-bandwidth than BJT and the MOS gate is fragile against static charge. Uses: buffers, RF stages, power switches, memory, CPUs.

### Common exam traps & quick MCQ facts
- BJT = Bipolar Junction Transistor; 3 terminals; 2 junctions.
- Middle layer (base) of n-p-n is **P**, thin and lightly doped.
- Active region: **BE forward, BC reverse**. Saturation: both forward. Cut-off: both reverse.
- I_C = β I_B; α < 1; β = α/(1 − α).
- Common collector = emitter follower = voltage follower; high Z in, low Z out; no phase shift.
- CE: 180° phase shift; CB and CC: 0°.
- FET and JFET are **voltage controlled** (not current controlled).
- MOSFET has the highest input impedance (insulated gate).
- Body effect: V_SB > 0 raises V_T.
- Gain drops at high frequency due to junction/stray capacitance.
- Wrong biasing → distortion, bad Q-point, thermal runaway.
- Saturation = ON switch, cut-off = OFF switch.
- Electrons flow from emitter to collector in an NPN transistor.

### How to answer the previous questions
- **Voltage follower / emitter follower / common collector**: CC configuration; purpose is impedance matching/buffering.
- **Gain falls at high frequency**: internal and stray capacitances.
- **JFET: current controlled?** No - voltage controlled, unipolar, high input impedance. **BJT**: bipolar, current-controlled, 3 terminals.
- **Wrong biasing result**: distortion / wrong Q-point / transistor not in active region.
- **P part of n-p-n**: base. **Active region biasing**: BE forward, BC reverse.
- **MOSFET V_SB > 0**: threshold voltage rises.
- **CB, α = 0.95, I_B = 0.2 mA, find I_E**: I_E = I_B/(1 − α) = 4 mA.
- **I_E = 1 A, I_C = 0.95 A, find I_B**: 0.05 A.
- **Written short questions**: BJT = Bipolar Junction Transistor; 3 terminals; in NPN current (electrons) flows emitter → collector; I_C = β I_B; max voltage gain - see the CB/CE note above (verify with your key).
- **NMOS linear current**: use I_D = k[(V_GS − V_t)V_DS − V_DS²/2] with a stated V_DS.
- **Describe cut-off, saturation, active + n-channel JFET**: use the region table plus the five JFET steps; draw the output characteristic (I_D versus V_DS curves for different V_GS) and a BJT output curve with the three regions labelled.
- **Draw and explain NMOS**: structure + cut-off/triode/saturation equations above.

*Source (GfG): Bipolar Junction Transistor – Types, Construction and Operation, FET Transistor – Definition, Working, Types and Applications — https://www.geeksforgeeks.org/electronics-engineering/bipolar-junction-transistor/ , https://www.geeksforgeeks.org/electrical-engineering/fet-transistor/ ; MOSFET square-law equations, α/β relations, body effect, JFET steps are standard theory (not from GfG).*

**Previous MCQ questions:**
- **Which configuration of Bipolar Junction Transistor is known as voltage follower?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*
- **Generally, the gain of a transistor amplifier falls at high frequency due to the** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*
- **জাংশন ফিল্ড ইফেক্ট ট্রানজিস্টর- কারেন্ট নিয়ন্ত্রিত** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*
- **বাইপোলার জংশন ট্রানজিস্টরের-** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*
- **জংশন ফিল্ড ইফেক্ট ট্রানজিস্টর-** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*
- **ইমিটার ফলোয়ার ব্যবহারের প্রধান উদ্দেশ্য কি?-** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)], [BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*
- **ট্রানজিস্টরের সার্কিট সঠিকভাবে বায়াসিং করা না হলে-** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)], [BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*
- **n-p-n ট্রানজিস্টরে 'P' অংশটি কী?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*
- **Active region এ BJT এর base-emitter and base collector কোন bias এ থাকে?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **For an n-channel enhancement type MOSFET, if the source is connected at a higher potential than that of the bulk (i.e. V_{SB} > 0), the threshold voltage V_T of the MOSFET will-** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **In common base circuit of a transistor, current amplification factor is 0.95. Calculate the emitter current if base current is 0.2mA.** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 202 (ET: IBA)]*
- **The common collector amplifier is also known as ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*

**Previous Written questions:**
- **What does BJT stand for?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1450 (ET: N/A)]*
- **How many terminals does a BJT have?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1450 (ET: N/A)]*
- **In an NPN transistor, the current flows from _____** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1450 (ET: N/A)]*
- **Which BJT configuration gives maximum voltage gain?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1450 (ET: N/A)]*
- **Collector current (Ic) is related to base current (Ib) by _____** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1450 (ET: N/A)]*
- **N-Channel MOS operating in the linear region. Calculate the current passing through the channel of the transistor. Given: \mu_n C_{ox} (W/L) = 1.3\text{ mA/V}^2, V_{GS} = 2.5\text{ V}, V_t = 0.95\text{ V}. Assume reasonable values for missing parameters if necessary.** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1439 (ET: BUET)]*
- **Describe cut off, saturation and active region of operation of a transistor with diagram. Explain the working principal of ab n-channel JFET with various values of V_{GS} and V_{DS}.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 445 (ET: BIBM)]*
- **(a) Draw and explain the operation of NMOS transistor.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 688 (ET: N/A)]*
- **ইমিটার কারেন্টের মান 1 Amp, কালেক্টর কারেন্ট 0.95 A হলে বেইস (Base) কারেন্টের মান কত? একটি চিত্র দেওয়া ছিল!!** *[BREB Junior Assistant Manager (ICT) 2021 compact it 949 (ET: N/A)]*

## Signals & Waveforms (14, 1)

### What is a signal?
- A **signal** is a physical quantity (like voltage or current) that **varies with time** and carries information. Example: your voice turns into a changing voltage inside a microphone.
- Three main characteristics: **Amplitude** (maximum displacement from the axis, tells strength), **Frequency** (cycles per second, unit hertz), **Time period** (duration of one cycle).

| Pair | | |
|---|---|---|
| **Analog vs Digital** | **analog** takes **infinitely many values** and varies continuously (a sine wave, a microphone output) | **digital** takes only **discrete values**, in electronics just **0 and 1** (a square wave) |
| **Periodic vs Aperiodic** | **periodic** repeats the same pattern every **T** seconds, so **f = 1/T** | **aperiodic** never repeats — speech, a single pulse |
| **Deterministic vs Random** | **deterministic** can be written as a formula and predicted exactly | **random (stochastic)** can only be described statistically — **noise** |
| **Continuous-time vs Discrete-time** | defined at **every instant** | defined only at **sampled instants** |
| **Even vs Odd** | x(−t) = x(t) — symmetric about the vertical axis (**cosine**) | x(−t) = −x(t) — symmetric about the origin (**sine**) |

**The quantities that describe a periodic wave:** **amplitude** (peak height), **period T**
(seconds for one cycle), **frequency f = 1/T** (hertz), **phase** (where in the cycle it
starts), and **wavelength λ = v/f**.

**For a sine wave** the standard relations are **RMS = Vm / √2 ≈ 0.707 Vm**,
**average = 2Vm / π ≈ 0.637 Vm**, **form factor = RMS/average ≈ 1.11** and
**peak factor = Vm/RMS ≈ 1.414**. RMS is the value that matters because it is the
**equivalent DC value that would deliver the same heating power** — so "230 V mains" is an
RMS figure, and its actual peak is about **325 V**.

**Why digital is preferred in practice:** it is **far more immune to noise** (a threshold
restores a degraded 1 or 0 exactly, whereas analog noise accumulates irreversibly), it can
be **stored, copied and error-corrected without loss**, and it can be processed by ordinary
computers. **Sampling** converts analog to digital, and by the **Nyquist theorem the sampling
rate must be at least twice the highest frequency present**, or **aliasing** results.

### Basic wave formulas
| Quantity | Formula |
|---|---|
| Frequency and period | **f = 1/T** |
| Wavelength | **λ = v/f** (for radio waves v = c = 3 × 10⁸ m/s) |
| Angular frequency | ω = 2πf |
| Sine wave | v(t) = Vm sin(ωt + φ) |
| Peak-to-peak | Vpp = 2 Vm |
| RMS of sine | Vrms = Vm/√2 = 0.707 Vm |
| Average (half cycle) | Vavg = 2Vm/π = 0.637 Vm |
| Form factor | Vrms/Vavg = 1.11 (sine) |
| Peak factor | Vm/Vrms = 1.414 (sine) |

- **Wavelength** = the distance a wave travels in **one cycle**.
- Worked example 1: peak-to-peak 20 V sine wave → Vm = 10 V, Vrms = 7.07 V, Vavg = 6.37 V.
- Worked example 2: period T = 10 ms → f = 1/0.01 = **100 Hz**.
- Worked example 3: station broadcasts at 630 kHz: λ = c/f = 3×10⁸/630 000 = **476 m**. (The question text says "630 Hz" - a typo for kHz; if literally 630 Hz, λ = 4.76 × 10⁵ m.)

### Main classifications
| Basis | Types | Meaning |
|---|---|---|
| Value | Analog vs Digital | continuous range vs finite set of values (0/1) |
| Time nature | Continuous-time vs Discrete-time | defined at every instant vs only at fixed instants |
| Repetition | Periodic vs Aperiodic | repeats with fixed frequency vs does not repeat |
| Predictability | Deterministic vs Random | fixed known pattern vs cannot be exactly predicted |
| Symmetry | Even f(t) = f(-t) vs Odd f(t) = -f(-t) | symmetric about y-axis (e.g. cosine) vs symmetric about origin (e.g. sine) |

- Continuous-time signals are analysed with **Fourier/Laplace** transforms; discrete-time with **DFT/z-transform**.
- Digital signals are more noise-resistant; analog signals can carry more detail but degrade easily.

### Common periodic waveforms
- **Sine wave**, **square wave**, **triangular wave**, **sawtooth wave** - the standard shapes in exam diagrams and signal generators.
- Square wave = odd harmonics of a sine; sawtooth/triangle have different harmonic content. The unit-step u(t), unit impulse δ(t) and ramp are common test signals in system analysis.

### Operations performed on signals
| Operation | What it does |
|---|---|
| Amplification | increases signal strength |
| Attenuation | decreases amplitude (loss during travel) |
| Modulation | changes a carrier's properties to carry information over distance |
| Encoding | applies a special code for security/compactness |
| Decoding | recovers the original signal from an encoded one |

- **Gain in multi-stage systems**: overall gain = product of stage gains (ratios) or **sum of gains in dB**. Output power = input power × G1 × G2 × G3. Example: input 1 mW, gains 10, 5 and 0.5 → 25 mW. (The "three-stage" figure in the question is missing - apply this rule; dB add, ratios multiply.)
- **Decibel**: dB = 10 log₁₀(P2/P1) = 20 log₁₀(V2/V1). +3 dB ≈ ×2 power; +20 dB = ×10 voltage.
- **SNR** (signal-to-noise ratio) = signal power/noise power (SNR dB = 10 log₁₀ of the ratio). Higher SNR is better; a usable link needs a minimum SNR (the exam question is garbled - verify).

### Audio frequency vs radio frequency
| | Audio Frequency (AF) | Radio Frequency (RF) |
|---|---|---|
| Range | about **20 Hz - 20 kHz** (human hearing) | about **3 kHz - 300 GHz** |
| Nature | sound/baseband signals | high-frequency carriers radiated by antennas |
| Travels far? | no, needs conversion | yes, by modulation onto RF carrier |

- The second part of that written question (ten 10 Ω resistors in series; "transistor" is a typo for resistor): R = 10 × 10 = **100 Ω**.

### Modulation (why and AM)
- **Why modulate**: low-frequency signals need huge antennas (antenna length ≈ λ/4), would overlap with each other, and cannot travel far. Modulation shifts them onto a high-frequency **carrier**, allows many stations (frequency-division sharing) and uses short antennas.
- **Amplitude Modulation (AM)**: the **amplitude of the carrier changes in proportion to the message signal; carrier frequency stays constant**.
- AM wave: C_m(t) = (A_c + A_m sin ω_m t) sin ω_c t. **Modulation index μ = A_m/A_c**. μ < 1 = linear modulation; **μ > 1 = over-modulation (distortion)**.
- AM frequencies: carrier f_c, upper sideband f_c + f_m, lower sideband f_c − f_m. **Bandwidth BW = 2 f_m**. Sideband power efficiency η = μ²/(2 + μ²) × 100% (max 33.3% at μ = 1).
- Worked example 4: carrier 3 MHz, 30 V; message 2 kHz, 25 V → μ = 25/30 = 0.83, USB = 3002 kHz, LSB = 2998 kHz, BW = 4 kHz.
- Types: DSB-FC (standard AM), **DSB-SC**, **SSB** (one sideband - saves bandwidth/power), **VSB** (TV video).
- AM vs FM: AM is cheaper, simpler, longer range, noisier and poorer quality; FM changes the carrier **frequency**, has better quality and noise immunity but needs more bandwidth. **PM** changes the phase.
- Demodulation of AM: envelope (diode) detector.

### System and transmission-line facts seen in the questions
- **LTI system**: H(s) = Laplace transform of impulse response h(t). For H(s) = 1/(s + 2): h(t) = e^(−2t) u(t) → **h(0) = 1**. Conversely, for c(t) = 0.5 e^(−0.5t): H(s) = 0.5/(s + 0.5) = **1/(2s + 1)**.
- **Lossless transmission line**: characteristic impedance **Z₀ = √(L/C)**. L = 8.5 nH/m, C = 300 pF/m: Z₀ = √(8.5×10⁻⁹/300×10⁻¹²) = √28.33 ≈ **5.3 Ω**.
- **Maxwell's divergence laws**: **∇·D = ρ** (electric flux lines begin and end on charges - divergence is the charge density) and **∇·B = 0** (magnetic flux density has **zero divergence**; no magnetic monopoles, flux lines are closed loops).
- **Filters**: an RC **low-pass** filter fed with constant-amplitude signal from 0 to 40 kHz gives the **maximum load voltage at the lowest frequency (0 Hz/DC)**; the output falls above the cut-off f_c = 1/(2πRC). A filter with a single transmission band where neither cut-off is zero or infinite is a **band-pass filter**.
- **Signal conversion between forms** (question "সিগন্যালের পারস্পরিক রূপান্তর করে"): the **transducer** converts one form of signal/energy to another (e.g. sound ⇄ electrical); ADC/DAC convert analog ⇄ digital; a modem converts digital ⇄ analog for lines (verify which option your key lists).

### Advantages / disadvantages / applications
- **Advantages**: very fast (near light-speed) communication; easy analog/digital conversion; instruments can be calibrated.
- **Disadvantages**: signals lose strength over distance (**attenuation**), pick up **noise**/interference, can be misused/intercepted, and distort in propagation.
- **Applications**: telecommunication, radar and satellite systems, medical (ECG, ultrasound, CT), weather monitoring, TV/radio broadcasting.

### Common exam traps & quick MCQ facts
- f = 1/T; 10 ms → 100 Hz.
- Vpp = 2 Vm; Vrms = 0.707 Vm; average (half-cycle) 0.637 Vm.
- Wavelength = distance travelled in one cycle = v/f.
- AM changes the **amplitude** of the carrier; carrier frequency constant. FM changes frequency.
- AM bandwidth = 2 f_m; μ must be ≤ 1.
- Audio range 20 Hz-20 kHz.
- Cosine = even signal; sine = odd signal.
- Z₀ = √(L/C) for a lossless line.
- ∇·B = 0 always.
- Decibels add for cascaded stages; ratios multiply.
- Low-pass passes low frequencies; maximum output at 0 Hz.
- Band-pass = single band with both cut-offs finite and non-zero.
- Digital signal = two levels; more noise-immune.
- Attenuation = loss of strength; amplification = gain.

### How to answer the previous questions
- **Peak-to-peak 20 V sine**: Vm = 10 V, Vrms = 7.07 V. **Period 10 ms**: 100 Hz.
- **Wavelength of radio station**: λ = c/f. **Distance covered in one cycle**: wavelength.
- **What happens in AM**: carrier amplitude varies with the message; frequency constant.
- **Impulse response / transfer function questions**: use the Laplace pair e^(−at)u(t) ↔ 1/(s + a).
- **Characteristic impedance**: √(L/C) ≈ 5.3 Ω.
- **RC low-pass, max voltage**: at the lowest frequency (0 Hz).
- **Divergence of electric/magnetic flux density**: ∇·D = ρ, ∇·B = 0.
- **Three-stage system output**: multiply gains (add dB).
- **Single-band filter**: band-pass.
- **AF vs RF; resistors in series**: use the AF/RF table; 10 × 10 Ω = 100 Ω.
- **Minimum SNR question** is garbled - write the SNR definition and say higher is better (verify).

*Source (GfG): What are the Different Types of Signals?, Amplitude Modulation — https://www.geeksforgeeks.org/electrical-engineering/what-are-the-different-types-of-signals/ , https://www.geeksforgeeks.org/physics/amplitude-modulation-definition-types-expression/ ; formulas for RMS/average, LTI, transmission line, Maxwell divergence and dB are standard theory (not from GfG).*

**Previous MCQ questions:**
- **একটি সূষম সাইন তরঙ্গের পিক-টু-পিক ভোল্টেজ ২০ ভোল্ট হলে-** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*
- **একটি তরঙ্গের পিরিয়ড ১০ মিলি সেকেন্ড হলে এটির ফ্রিকুয়েন্সি কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*
- **Minimum SNR PC a pulg?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*
- **The transfer function of an LTI system is given as \frac{1}{s+2}. What is the value of its impulse response at t=0?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*
- **A loss-less transmission line has L=8.5\text{ nH/m} and C=300\text{ pF/m}. What is the characteristic impedance of the line?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*
- **A voltage source supplies a signal of constant amplitude from 0 to 40kHz to a RC filter (low-pass). The load resistor experiences the maximum voltage at ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*
- **Which of the following statement holds true for the divergence of electric and magnetic flux densities?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*
- **অ্যাম্প্লিচিউড মডুলেশনে কি ঘটে?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*
- **ঢাকা বেতার কেন্দ্র মিডিয়াম ওয়েভে 630Hz এ অনুষ্ঠান সম্প্রচার করে। রেডিও তরঙ্গে বেগ 3 \times 10^8\text{ ms}^{-1} হলে তরঙ্গ। দৈর্ঘ্য কত হবে?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*
- **What is the output power in watts of the following three-stage system?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)]*
- **সিগন্যালের পারস্পরিক রূপান্তর করে-** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*
- **একটি ওয়েভ এক সাইকেল এ যে দূরত্ব অতিক্রম করে তাকে বলে-** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*
- **The unit-impulse response of a system is given by c(t) = 0.5e^{-0.5t}. Its transformer function is-** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*
- **A filter having a single continuous transmission band with neither the upper nor the lower cutoff frequencies is zero or infinite is called-** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*

**Previous Written questions:**
- **Audio Frequency ও Radio Frequency এর মধ্যেকার পার্থক্য লিখুন। ১০ ওহমের ১০টি ট্রানজিস্টর কোন সিরিজে সংযুক্ত হলে তাতে রেজিস্ট্যান্স কত হবে?** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 810 (ET: IBA)]*

## Power Systems & Generation (Transmission & Distribution) (13, 1)

### The three stages of a power system
- **Generation**: power plants (thermal, hydro, nuclear, etc.) produce electricity, typically at 11–35 kV.
- **Transmission**: step-up transformers raise voltage to very high levels (230 kV and above) for long-distance travel — high voltage means **lower current for the same power**, which cuts I²R transmission loss.
- **Distribution**: step-down substations reduce voltage in stages until it reaches safe levels for consumers (400 V three-phase / 230 V single-phase typical).
- Real-life picture: like a water system - big river (generation), big pipeline (transmission), small street pipes (distribution), taps in the house (consumers).

```
  POWER PLANT          STEP-UP            TRANSMISSION           STEP-DOWN         DISTRIBUTION
  generation            x1000               long distance         substation          to homes

   [ G ]  11-25 kV  -->  [ |[ ]| ]  -->  ===== 132/230/400 kV ===== --> [ |[ ]| ] --> 11 kV
  generator              transformer        towers, low current        transformer      feeders
                                                                                           |
                                                                                           v
                                                                                   [ |[ ]| ] pole
                                                                                           |
                                                                                   230 V single phase
                                                                                   400 V three phase
```

| Stage | Typical voltage in Bangladesh |
|---|---|
| **Generation** | **11 kV** (up to ~25 kV) |
| **Transmission** | **132 kV, 230 kV, 400 kV** |
| **Primary distribution** | **33 kV, 11 kV** |
| **Secondary distribution (consumer)** | **230 V single-phase, 400 V three-phase, 50 Hz** |

**Why the voltage is stepped up for transmission — the central exam point.** Power is
**P = VI**, so for a fixed power, **raising V lowers I in proportion**. Line loss is
**P_loss = I²R**, which depends on the **square** of the current — so **cutting the current
to a tenth cuts the loss to a hundredth**. Lower current also allows **thinner, cheaper
conductors**. The voltage is then stepped back down near the consumer because high voltage
is lethal and needs large clearances.

**Why AC rather than DC for distribution:** AC voltage can be **changed efficiently by a
transformer**, which is simply not possible for DC with comparable simplicity. (**HVDC** is
used for very long links and undersea cables, where it avoids reactive losses.)

The organisations to name for Bangladesh: **PGCB** owns transmission, **BPDB, DPDC, DESCO,
REB/PBS** handle distribution, and the grid runs at **50 Hz**.

### Why high voltage for transmission?
- Power P = V × I. For the same P, a higher V means a smaller I, and I²R loss shrinks fast since it depends on the **square** of current. This is the main reason transmission uses very high voltages.
- Line loss for three-phase: P_loss = 3I²R. Worked example: 100 MW sent at 100 kV (unity pf, single-phase picture) needs I = 1000 A; at 200 kV I = 500 A, so loss falls to **1/4**. Doubling the voltage cuts the loss to one quarter.
- Also, higher voltage → thinner (cheaper) conductors for the same power and less voltage drop.
- Why **AC** wins in power systems: voltage is easily stepped up/down by transformers. (High-Voltage DC is used only for very long lines or undersea cables.) Common voltages in Bangladesh grid: 400 kV, 230 kV, 132 kV transmission; 33 kV and 11 kV primary distribution; 400/230 V secondary (not from GfG).
- The condition for efficient electricity transmission = **high voltage, low current**.

### Power generation - how the plants work
| Plant | Energy chain | Notes |
|---|---|---|
| **Thermal (steam)** | fuel (coal/gas/oil) heat → boiler steam → **steam turbine** (mechanical) → generator | heat is converted into mechanical energy by the turbine; Rankine cycle |
| **Gas turbine** | gas burns in combustor → hot gas spins turbine → generator | quick start, Brayton cycle |
| **Combined cycle** | gas turbine + heat recovery steam generator (HRSG) + steam turbine | uses waste heat of gas turbine; ~10% higher efficiency than simple thermal; **a gas turbine is needed to convert a steam cycle into a combined cycle** |
| **Hydro** | water potential → kinetic → turbine → generator | dam, penstock, turbine; pumped storage stores energy |
| **Nuclear** | fission heat → steam → turbine → generator | high capital cost, low fuel cost, no air pollution, **base-load plant** |
| **Diesel** | diesel engine → alternator | small (up to ~50 MW), emergency backup, quick start, costly fuel |
| **Solar / wind** | PV or turbine | variable, renewable |

- Energy transformation in hydro: potential energy (height) → kinetic (falling water) → mechanical (turbine) → electrical (generator).
- **Nuclear power plant** is invariably used as a **base-load plant** (runs continuously at constant output; high capital, low running cost, slow to change load). Peak load is met by hydro/gas/diesel.
- A **power unit of a nuclear plant** is designed for about **50 years** life per the exam key (modern designs claim 60 years - verify); the nuclear plant's output transmission voltage in the exam key is **400 kV**. (Bangladesh's Rooppur NPP: 2 × 1200 MW VVER-1200 units, as of 2026 - verify; not from GfG.)
- Hydro: advantages - no pollution, renewable, flood control/irrigation; disadvantages - high cost, depends on rainfall, submerges land. Diesel: low maintenance, small area, fast start; high fuel cost, short life, limited capacity.

### Transmission line parameters
- A line has four parameters: **series resistance R** and **series inductance L**; **shunt capacitance C** and **shunt conductance G (leakage)**.
- **Impedance and capacitance of a line depend upon the geometry/size of conductors**: conductor radius, spacing between conductors, height above ground and length (not on the load).
- Classification by length: **short line** (< ~80 km; only R, L), **medium** (~80-250 km; add lumped C, nominal-T or nominal-π), **long** (> ~250 km; distributed parameters).
- **Shunt capacitance** matters in medium/long lines: it draws a **charging current**, affects **voltage regulation, line efficiency** and causes the **Ferranti effect** (receiving-end voltage higher than sending-end voltage at light/no load).
- **Skin effect**: AC concentrates at the conductor surface, raising resistance; **corona** is ionisation of air around conductors at very high voltage (power loss + radio noise).
- Voltage regulation = (V_NL − V_FL)/V_FL × 100%; efficiency = P_receiving/P_sending × 100%.
- Insulators (pin, suspension, strain) hold the conductors on towers. ACSR (aluminium conductor steel reinforced) is the usual conductor.

### Distribution system classification
| Basis | Types |
|---|---|
| Current type | AC distribution (standard, easy to transform) vs DC distribution (lower loss, no skin effect, needs conversion equipment) |
| Voltage stage | Primary distribution (11–33 kV) vs Secondary distribution (400 V / 230 V, direct to consumer) |
| Construction | Overhead (cheap, weather-exposed) vs Underground (costly, weather-safe, better looking) |
| Connection layout | Radial (single path, simple, less reliable) vs Ring Main (loop, more reliable) vs Interconnected (multiple substations, most reliable) |

- DC distribution types: unipolar (2-wire) and bipolar (3-wire: two conductors + neutral, lower voltage drop).
- Consumer 3-phase 4-wire system gives 400 V line-to-line and 230 V line-to-neutral.

### Key components
| Component | Function |
|---|---|
| Substation | receives high-voltage power and steps it down |
| Feeder | carries power from substation towards consumers |
| Switchgear | circuit breakers/switches that control and protect the flow |
| Distribution transformer | final step-down to consumer-usable voltage |
| Busbar | common conductor where feeders connect |
| Lightning/surge arrester | protects equipment from over-voltages |

### Advantages / disadvantages
- **Radial system**: simple and cheap, but a single fault can cut power to everyone downstream (low reliability, higher voltage drop).
- **Ring main system**: power can reach a point from two directions, so a fault in one section does not cut supply — costs more to build.
- **Interconnected system**: most reliable and flexible but complex and expensive.
- **AC**: easy voltage transformation, lower losses over long distance, but skin effect. **DC**: no skin effect, better power-flow control, but conversion losses.

### Power measurement in 3-phase (two-wattmeter method)
- Total power **P = W₁ + W₂**; power factor angle: **tan φ = √3 (W₁ − W₂)/(W₁ + W₂)**.
- If both wattmeters read the **same**, W₁ = W₂ → tan φ = 0 → φ = 0 → **power factor = 1 (unity)**. If W₁ = 0, pf = 0.5 (lagging or leading); if one reading is negative, pf < 0.5.

### Common exam traps & quick MCQ facts
- Transmission uses **high voltage, low current** to reduce I²R loss; AC is preferred because transformers can change voltage.
- Heat → mechanical energy via **turbine** (steam turbine in thermal plants).
- Combined cycle = gas turbine + steam turbine (needs a gas turbine and HRSG).
- Nuclear plant = **base-load** plant; exam key: max transmission voltage **400 kV**, power unit life **50 years**.
- Hydro uses a dam, penstock and turbine; pumped storage stores energy.
- Diesel plant: small, quick start, emergency use.
- Ferranti effect: receiving-end voltage > sending-end voltage (light load, shunt capacitance).
- Line parameters: R, L (series); C, G (shunt). Line impedance/capacitance depend on conductor size, spacing and height.
- Two wattmeters equal → pf = 1.
- Primary distribution 11-33 kV; secondary 400/230 V.
- Ring main more reliable than radial.
- "DC current invented by" - the exam key is usually Thomas Edison (DC power systems); AC systems are credited to Tesla/Westinghouse (not from GfG, verify; Volta invented the battery/first steady DC source).

### How to answer the previous questions
- **Who invented DC / condition of transmission / parameters affected by shunt capacitance**: DC systems - Edison (verify); transmission - high voltage and low current (low I²R loss); shunt capacitance affects charging current, voltage regulation, efficiency and causes Ferranti effect.
- **Impedance and capacitance of a transmission line depend upon**: conductor size, spacing, length and height.
- **Combined cycle needs which turbine**: gas turbine. **Heat → mechanical energy**: steam/turbine. **Nuclear plant type**: base-load. **Nuclear transmission voltage / life**: 400 kV and 50 years (as in key).
- **Two-wattmeter identical readings**: pf = unity (1).
- **Written "BREB power transmission interrupt"**: explain why interruptions happen (faults, overload, lightning, equipment failure, maintenance, weather) and the protection methods (relays, circuit breakers, ring/interconnected network, auto-reclosers, backup generation).

*Source (GfG): Distribution Systems in Power System, Hydroelectric Power, Diesel Power Plant — https://www.geeksforgeeks.org/electrical-engineering/distribution-systems-in-power-system/ , https://www.geeksforgeeks.org/physics/hydroelectric-power/ , https://www.geeksforgeeks.org/diesel-power-plant/ ; transmission-line parameters, Ferranti effect, two-wattmeter method, nuclear/combined-cycle facts and Bangladesh grid voltages are standard theory (not from GfG), the nuclear-plant figures are the exam key (verify).*

**Previous MCQ questions:**
- **DC current invented by ______.** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 29 (ET: BUET)]*
- **Condition of electricity transmission is-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*
- **Impedance and capacitance of a transmission line depend upon-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*
- **The affected parameter by shunt capacitance are ______** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 48 (ET: N/A)]*
- **কোনো সাইকেলকে কম্বাইন্ড সাইকেলে রূপান্তর করতে নিচের কোনটির প্রয়োজন হয়?** *[EGCB Sub-Assistant Engineer (ICT) 2022 compact it 64 (ET: BUET)]*
- **নিউক্লিয়ার পাওয়ার প্লান্টের পাওয়ার ট্রান্সমিশনের জন্য সর্বোচ্চ কত ট্রান্সমিশন ভোল্টেজ ব্যবহার করা হবে?** *[EGCB Sub-Assistant Engineer (ICT) 2022 compact it 64 (ET: BUET)]*
- **নিউক্লিয়ার পাওয়ার প্লান্টের পাওয়ার ইউনিটের আয়ুষ্কাল কত?** *[EGCB Sub-Assistant Engineer (ICT) 2022 compact it 64 (ET: BUET)]*
- **নিউক্লিয়ার পাওয়ার প্ল্যান্টের পাওয়ার ট্রান্সমিশনের জন্য সর্বোচ্চ ট্রান্সমিশন ভোল্টেজ কত? **Ans: 400KB**** *[EGCB Assistant Engineer (ICT) 2022 compact it 72 (ET: BUET)]*
- **নিউক্লিয়ার পাওয়ার প্ল্যান্টের “পাওয়ার ইউনিট” এর আয়ুষ্কাল কত বছর? **Ans: 50 Year**** *[EGCB Assistant Engineer (ICT) 2022 compact it 72 (ET: BUET)]*
- **কোনো সাইকেলকে কম্বাইন্ড সাইকেলে রূপান্তর করতে নিচের কোন টারবাইনের প্রয়োজন হয়? **Ans: গ্যাস টারবাইন**** *[EGCB Assistant Engineer (ICT) 2022 compact it 72 (ET: BUET)]*
- **তাপ শক্তিকে যান্ত্রিক শক্তিতে রূপান্তর করা হয় কীভাবে?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*
- **A nuclear power plant is invariably used as a ______ plant.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*
- **In a 3-phase power measurement by two-wattmeters method, both wattmeters have identical reading. The power factor of the load is ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*

**Previous Written questions:**
- **BREB power transmission interrupt related.** *[BREB Assistant General Manager (IT) 2021 compact it 935 (ET: N/A)]*

## Passive Components (R, L, C & Materials) (10, 1)

### What makes a component "passive"?
- A **passive component** does not need an external power supply to do its basic job, and it cannot **amplify** a signal — it can only **resist, store, or release** electrical energy. It can only absorb power and cannot control current flow on its own.
- **Active components** (transistors, diodes, ICs) need external power and can amplify/generate signals.
- Real-life analogy: a resistor is a narrow pipe, a capacitor is a water tank (stores charge), an inductor is a heavy flywheel (resists change in current).

| Component | Symbol / unit | Stores energy as | Opposition to AC | In DC steady state |
|---|---|---|---|---|
| **Resistor** | R, **ohm (Ω)** | **none** — it dissipates as heat | **R**, independent of frequency | behaves normally |
| **Capacitor** | C, **farad (F)** | an **electric field** between plates | **Xc = 1/(2πfC)** — **falls** as f rises | acts as an **open circuit** (blocks DC) |
| **Inductor** | L, **henry (H)** | a **magnetic field** in the coil | **Xl = 2πfL** — **rises** as f rises | acts as a **short circuit** |
| **Transformer** | — | transfers via mutual flux | — | **does nothing** — needs changing flux |

**"Passive" means the component cannot supply net energy or provide gain** — it only
dissipates or stores it. **Active** components (diodes, transistors, ICs, op-amps) need a
power supply and **can amplify**.

**Energy stored:** capacitor **E = ½CV²**, inductor **E = ½LI²**.

**The frequency behaviour in that table is what makes filters possible:** since Xc falls
and Xl rises with frequency, a capacitor **passes high frequencies and blocks low ones**,
while an inductor does the opposite — which is the whole basis of low-pass and high-pass
design, and of using a capacitor to couple signal while blocking DC.

**Combination rules**, which are opposite for C and R:
**series R: R = R₁ + R₂**; **parallel R: 1/R = 1/R₁ + 1/R₂**.
**Series C: 1/C = 1/C₁ + 1/C₂**; **parallel C: C = C₁ + C₂**.
Inductors combine like resistors.

Materials: **conductors** have many free electrons (copper, aluminium, silver — the best
conductor); **insulators** have none free (rubber, glass, mica); **semiconductors** sit
between (silicon, germanium) and, unusually, their **resistance falls as temperature rises**
— a **negative temperature coefficient**, the opposite of a metal.

### The four core passive components
| Component | Stores/does | Formula | Unit | Typical use |
|---|---|---|---|---|
| Resistor | limits current, converts energy to heat | V = I × R | ohm (Ω) | current limiting, biasing |
| Capacitor | stores energy in an **electric field** | I(t) = C·dV/dt, Q = CV | farad (F) | filtering, timing, energy storage |
| Inductor | stores energy in a **magnetic field** | V(t) = L·di/dt | henry (H) | ripple reduction, RF chokes, resonance |
| Transformer | transfers power between two coils, changes voltage | I₁/I₂ = N₂/N₁ | - | voltage step-up/down |

### Resistor
- Opposes current; R = ρL/A (ρ = resistivity). Made from carbon, metal film, wire-wound (tungsten, constantan, nichrome).
- Types: fixed, variable (potentiometer, rheostat), thermistor (NTC/PTC), LDR, varistor.
- Power rating: P = I²R. Series: R = R1 + R2; parallel: 1/R = 1/R1 + 1/R2.
- **Colour code** (4 bands): digit, digit, multiplier, tolerance (gold ±5%, silver ±10%). Digits: black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9. Example: brown-black-red-gold = 10 × 10² = **1 kΩ ±5%**.
- Metals (copper, aluminium) have positive temperature coefficient; carbon and semiconductors have negative.

### Capacitor
- **Capacitor** = two conducting plates separated by a **dielectric** (insulator). So "two parallel conductors separated by an insulator" = a **capacitor**. Capacitance **C = Q/V**; for a parallel plate: **C = ε A / d** (more plate area or better dielectric → more C; more distance → less C).
- Energy stored: **E = ½ C V²**. Blocks DC, passes AC (reactance X_C = 1/(2πfC)).
- **Series**: 1/C_eq = 1/C₁ + 1/C₂ + ... (same charge, less total C). **Parallel**: C_eq = C₁ + C₂ + ... (same voltage, more total C). N identical: C/N (series), N·C (parallel).
- Worked example 1: 2, 6, 8, 3 µF in series → 1/C = 1/2 + 1/6 + 1/8 + 1/3 = 27/24 → C = 0.89 µF. In parallel → **19 µF**.
- Worked example 2: C = 100 µF at 10 V → E = ½ × 100×10⁻⁶ × 100 = **5 mJ**.
- Units: 1 µF = 10⁻⁶ F, 1 nF = 10⁻⁹ F, **1 pF = 10⁻¹² F** (so 1 pico-farad = 10⁻¹² farad).
- Types: ceramic, electrolytic (polarised, large C), tantalum, film, **variable** (tuning), supercapacitor.

### Inductor
- A coil of insulated wire storing energy in a magnetic field: **E = ½ L I²**. Opposes sudden change in current (Lenz's law); acts like a short for DC, high impedance for high-frequency AC (X_L = 2πfL).
- **Inductance L = μ₀ μᵣ N² A / l**. It **depends on**: number of turns N (∝ N²), cross-sectional area A, length l (longer → less L), and **core permeability μ** (iron core gives much more than air). It does **not** depend on the current through it or the applied voltage (for a linear core), nor on the wire's resistance in the ideal case.
- Series L = L₁ + L₂ (no coupling); parallel 1/L = 1/L₁ + 1/L₂ (like resistors).
- Uses: filters/chokes, ripple reduction, RF tuning with C (LC resonance), transformers, relays.

### Transformer (as a passive component)
- Two coils on a magnetic core; transfers power by mutual induction; I₁/I₂ = N₂/N₁; power constant on both sides (ideal). Details are in the Transformers topic.

### Materials and magnetism
| Class | Meaning | Examples |
|---|---|---|
| Conductor | no/small gap, free electrons; high conductivity | copper, silver, aluminium, gold |
| Semiconductor | small gap; conductivity controllable | Si, Ge, GaAs |
| **Insulator** | very large gap; no free electrons | porcelain (ceramic), glass, rubber, mica, PVC, paper, dry air |
| Dielectric | insulator that polarises in an electric field (capacitor material) | mica, ceramic, paper, plastic films, air |

- **Insulators** for overhead lines are made of **porcelain/ceramic or glass** (also polymer); wires are coated with PVC/rubber.
- **Permeability (μ)** = how easily a material allows magnetic flux. μ₀ (free space) = 4π × 10⁻⁷ H/m.
  - **Ferromagnetic** (iron, nickel, cobalt): μr ≫ 1, very high; used in transformer cores; show hysteresis and saturation.
  - **Paramagnetic** (aluminium, platinum): μr slightly **> 1**.
  - **Diamagnetic** (copper, bismuth, gold, water, silver): μr slightly **< 1**, so permeability is **less than free space**; weakly repelled by magnets.
- **Piezoelectric effect**: certain crystals (**quartz**, Rochelle salt, some ceramics) generate a voltage when **mechanical pressure/stress** is applied - and vice versa. Cause: mechanical strain that displaces charges in a crystal lattice with no centre of symmetry. Used in crystal oscillators, microphones, lighters, sensors.
- **Dry but rechargeable cell**: the **nickel-cadmium (Ni-Cd)** cell (also Ni-MH and lithium-ion are dry rechargeable). Ordinary Leclanche (zinc-carbon) dry cells are not rechargeable; lead-acid is wet.

### Battery vs capacitor (written)
| | Battery | Capacitor |
|---|---|---|
| Energy storage | chemical energy | electric field (static charge) |
| Charge/discharge | slow | very fast |
| Energy density | high | low |
| Voltage during discharge | nearly constant | falls steadily |
| Life | limited charge cycles | very many cycles |
| Polarity of output | DC only | can couple AC, block DC |
| Use | long-term power (phones, UPS) | filtering, timing, flash, smoothing |

### Active vs passive — comparison table
| Aspect | Active | Passive |
|---|---|---|
| External power | Needed | Not needed |
| Power gain | Can provide | Cannot provide |
| Role | Produces/controls energy | Stores/dissipates energy |
| Examples | Transistor, diode, IC | Resistor, capacitor, inductor, transformer |

### Advantages / disadvantages
- **Advantages**: simple, cheap, reliable, need no power supply, provide isolation and energy storage.
- **Disadvantages**: cannot amplify signals, offer limited control over a circuit's behaviour compared to active devices; real parts have parasitic effects (a resistor has small inductance, a capacitor has ESR).

### Common exam traps & quick MCQ facts
- Passive = no amplification and no external power: R, L, C, transformer. Transistor/diode = active.
- C = Q/V, unit farad; 1 pF = 10⁻¹² F; E = ½CV².
- Capacitors in series add like resistors in parallel; in parallel they add directly.
- Inductor: V = L di/dt; E = ½LI²; unit henry.
- Inductance depends on turns, area, length and core permeability - **not** on current.
- Capacitor = two conductors separated by an insulator (dielectric).
- Insulator materials: porcelain, glass, rubber, mica.
- Diamagnetic material has μ less than μ₀; ferromagnetic has very high μ.
- Piezoelectric effect = voltage from mechanical stress.
- Dry rechargeable cell = Ni-Cd.
- Capacitor blocks DC, inductor passes DC.

### How to answer the previous questions
- **What inductance depends on / does not depend on**: use L = μN²A/l; not on current or voltage.
- **Insulator material**: porcelain/glass/rubber. **1 pico farad**: 10⁻¹² F.
- **Cause of piezoelectric effect**: mechanical stress on crystals such as quartz.
- **Dry rechargeable cell**: Ni-Cd. **Parallel conductors with an insulator**: capacitor.
- **Permeability less than space**: diamagnetic material.
- **Battery vs capacitor (written)**: use the comparison table (chemical vs electric-field storage, speed, energy density).

*Source (GfG): Passive Components for Electrical Circuits – Properties, Working & Types, Capacitors in Series and Parallel, Inductance Formula — https://www.geeksforgeeks.org/electrical-engineering/passive-components/ , https://www.geeksforgeeks.org/capacitors-in-series-and-in-parallel/ , https://www.geeksforgeeks.org/inductance-formula/ ; colour code, piezoelectric, magnetic-materials and cell-type facts are standard theory (not from GfG).*

**Previous MCQ questions:**
- **What does inductance depend on?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*
- **কোন পদার্থ দিয়ে ইনসুলেটর তৈরি করা হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*
- **১ পিকো ফ্যারাডে = কত ফ্যারাডে?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*
- **পাইজোইলেক্ট্রিক ইফেক্টও কারণ কি?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*
- **ইন্ডাক্টরের ইন্ডাক্টেন্স নিম্নের কোনটির উপর নির্ভর করেনা?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)]*
- **নিচের কোন সেলটি শুষ্ক কিন্তু পুনরায় চার্জযোগ্য?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*
- **দুইটি সমান্তরাল পরিবাহী কে কোন অপরিবাহী দ্বারা পৃথক করা হলে তাকে কি বলে?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*
- **ইন্ডাক্টরের ইন্ডাক্টেন্স নিম্নের কোনটির উপর নির্ভর করে না?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*
- **নিচের কোন সেলটি শুষ্ক কিন্তু পুনরায় চার্জযোগ্য?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*
- **কোন ধরনের ম্যাটেরিয়ালের Permeability স্পেস এর তুলনায় কম?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*

**Previous Written questions:**
- **What is the difference between battery and capacitor?** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1226 (ET: N/A)]*

## Operational Amplifiers (Op-Amp) (6, 2)

### What is an op-amp?
- An **operational amplifier (op-amp)** is a high-gain, direct-coupled **voltage amplifier** with **two inputs** — inverting (−) and non-inverting (+) — and **one output** (it is a three-signal-terminal device; real chips also have two power pins, +Vcc and −Vee). Output: **Vout = A (V₊ − V₋)**, where A is the open-loop gain.
- Inside, it has a differential input stage, a gain stage and a low-impedance output stage. The common chip is the **741** (8-pin IC).
- Name origin: first used to perform mathematical **operations** (add, subtract, integrate, differentiate) in analog computers.
- **Ideal op-amp** properties: infinite open-loop gain, infinite input impedance (no input current), zero output impedance, infinite bandwidth, infinite CMRR, infinite slew rate, zero offset (**output is 0 V when both inputs are 0 V**).

| Characteristic | Ideal | Practical (e.g. 741) |
|---|---|---|
| Open-loop gain | infinite | about 10⁵ (hundreds of thousands) |
| Input impedance | infinite | very high (MΩ) |
| Output impedance | zero | very low (about 75 Ω) |
| Bandwidth | infinite | limited (gain-bandwidth ≈ 1 MHz) |
| CMRR | infinite | very high (≈ 90 dB) |
| Slew rate | infinite | limited (≈ 0.5 V/µs) |

| Configuration | Gain | Input signal goes to | Output phase |
|---|---|---|---|
| **Open loop** | **enormous (≈ 10⁵-10⁶)** — so the output **saturates** to one supply rail; used as a **comparator** | either input | — |
| **Inverting** | **A = − Rf / Rin** | the **−** input | **inverted (180°)** |
| **Non-inverting** | **A = 1 + Rf / Rin** | the **+** input | in phase |
| **Voltage follower (buffer)** | **A = 1** | the **+** input, output tied to **−** | in phase |

**The ideal op-amp assumptions**, which is what most numericals rest on: **infinite open-loop
gain**, **infinite input impedance** (so **no current flows into either input**), **zero
output impedance**, **infinite bandwidth** and **zero offset**.

**The "virtual short" is the trick that solves inverting-amplifier problems.** With negative
feedback and enormous gain, the op-amp drives its output until the **two inputs are at
practically the same voltage**. So in the inverting configuration, where the + input is
grounded, the − input sits at **0 V — a "virtual ground"** — even though it is not connected
to ground. From there the gain formula falls straight out of Ohm's law.

**Why a buffer with a gain of 1 is useful at all:** its **very high input impedance and very
low output impedance** let a weak, high-impedance source drive a heavy load **without being
loaded down** — it isolates one stage from the next.

Other standard configurations worth naming: **summing amplifier** (adds several inputs),
**difference amplifier**, **integrator** (capacitor in the feedback path) and
**differentiator** (capacitor at the input). The classic part number is the **741**; real
limitations are **finite slew rate** and the **gain-bandwidth product**.

### Open loop vs closed loop
- **Open loop**: no feedback path; gain is theoretically infinite (practically very large), so even a tiny input difference saturates the output at +Vsat or −Vsat. Here the op-amp works only as a **comparator**.
- **Closed loop**: a part of the output is fed back to the inverting input (**negative feedback**). This controls and reduces the gain to a **predictable, stable** value — used for real amplification.
- **Negative feedback in an amplifier** (exam favourite): it **reduces the gain**, but **increases stability, bandwidth and input impedance (series type), and decreases distortion, noise and output impedance**. Positive feedback increases gain and makes the circuit an **oscillator** (or Schmitt trigger).
- **Golden rules for ideal op-amp with negative feedback**: (1) no current flows into the inputs; (2) the two inputs are at the same voltage (**virtual short**). In the inverting amplifier the inverting pin is a **virtual ground**.

### Standard configurations & gain formulas
| Configuration | Gain formula | Note |
|---|---|---|
| Inverting amplifier | Vout = −(Rf/Rin)·Vin | output inverted (180° phase); input impedance ≈ Rin |
| Non-inverting amplifier | Vout = (1 + Rf/R₁)·Vin | output in phase; very high input impedance; gain ≥ 1 |
| Voltage follower/buffer | Vout = Vin (gain = 1) | Rf = 0 and R₁ = ∞; used for impedance matching, no inversion |
| Summing amplifier | Vout = −Rf·(V1/R1 + V2/R2 + …) | adds multiple inputs, inverted; used as a **DAC** and audio mixer |
| Difference (subtractor) | Vout = (Rf/R1)·(V2 − V1) | amplifies the difference of two inputs |
| Integrator | Vout = −(1/RC) ∫Vin dt | **step input gives a ramp (linearly rising/falling) output** |
| Differentiator | Vout = −RC·dVin/dt | step in → spike; ramp in → constant |
| Comparator | Vout = +Vsat if V₊ > V₋, else −Vsat | open loop, digital-like output |

- Worked example 1 (non-inverting): R₁ = 10 kΩ, Rf = 20 kΩ → closed-loop gain = 1 + 20/10 = **3**.
- Worked example 2 (inverting): Rin = 2 kΩ, Rf = 10 kΩ, Vin = 0.5 V → gain = −5, Vout = **−2.5 V**.
- Worked example 3 (summing): R1 = R2 = R3 = Rf = 10 kΩ, V1 = 1 V, V2 = 2 V, V3 = 3 V → Vout = −(1 + 2 + 3) = **−6 V**.
- Worked example 4 (cascade/dual stage, written-question style): when a circuit has two op-amps, find each stage gain with the rules above and **multiply**: e.g. stage 1 inverting −Rf1/R1, stage 2 non-inverting 1 + Rf2/R2; V_o/V_i = product. Use virtual short and KCL at the inverting node for odd circuits.
- Worked example 5 (integrator, R = 10 kΩ, C = 0.1 µF, step 1 V): Vout slope = −1/(RC) = −1/(10⁴ × 10⁻⁷) = **−1000 V/s** (until saturation).

### Key terminologies
| Term | Meaning |
|---|---|
| Slew Rate (SR) | max rate output voltage can change, in V/µs; SR = (dVo/dt)max |
| Input Offset Voltage | small voltage applied between inputs to make output zero |
| Output Offset Voltage | non-zero output seen with zero input |
| Input Bias Current | average of the two input currents: (Ib1 + Ib2)/2 |
| Input Offset Current | |Ib1 − Ib2| |
| CMRR | ratio of differential gain to common-mode gain — higher is better (rejects noise common to both inputs) |
| SVRR / PSRR | change in offset voltage per change in supply voltage |

### Applications
- Amplifiers, active filters (LPF, HPF, BPF), comparators, oscillators, rectifiers/peak detectors (precision), integrators/differentiators, voltage-to-current and current-to-voltage converters, logarithmic amplifiers, phase shifters, audio mixers and **digital-to-analog converters** (a **summing amplifier**, i.e. the inverting adder with binary weighted or R-2R resistors).
- How **AC is converted to DC** (second part of a written question): a transformer steps down the AC, a **rectifier** (diodes) converts it to pulsating DC, a **filter** (capacitor) smooths it and a **regulator** (Zener/IC 78xx) stabilises it - the combined unit is a DC power supply. Op-amps can also build a **precision rectifier**.

### Advantages / disadvantages
- **Advantages**: very high gain, compact, flexible (can add, subtract, integrate, differentiate signals), stable in closed loop, cheap, easy to integrate.
- **Disadvantages**: real op-amps have finite bandwidth and slew rate, small offset errors, cannot handle high power, and need a dual/split power supply for many designs.

### Common exam traps & quick MCQ facts
- Inverting gain = −Rf/Rin; non-inverting gain = 1 + Rf/R₁.
- Voltage follower gain = 1; high input and low output impedance.
- Both inputs at 0 V → ideal output **0 V**.
- Integrator with a step input → **ramp** output; differentiator with ramp → constant.
- Summing amplifier is used in a **DAC**.
- Open-loop op-amp = comparator; closed-loop = amplifier.
- Negative feedback reduces gain but improves stability and bandwidth.
- Virtual ground at the inverting input of an inverting amplifier.
- Ideal op-amp: infinite input impedance, zero output impedance.
- CMRR high = good; ideal infinite.
- Slew rate unit = V/µs.
- Inverting amplifier shifts phase by 180°.

### How to answer the previous questions
- **Integrator with step input**: ramp (linearly changing) output.
- **Amplifier in a DAC**: summing (inverting adder) amplifier.
- **Non-inverting gain with 10 kΩ input, 20 kΩ feedback**: 1 + 20/10 = 3.
- **Which statement is true for op-amp**: pick the ideal properties (infinite gain/input impedance, zero output impedance).
- **Zero volts on both inputs**: ideal output 0 V.
- **Negative feedback in an amplifier**: reduces gain, stabilises, widens bandwidth, reduces distortion.
- **Find V_o/V_i for ideal op-amps**: replace op-amps by virtual short and no-input-current rules, write node equations, then multiply stage gains.
- **Main features of op-amp**: the ideal/practical table above; **AC → DC**: transformer, rectifier, filter, regulator.

*Source (GfG): Operational Amplifier (op-amp) in Digital Electronics, Op Amp Applications — https://www.geeksforgeeks.org/digital-logic/operational-amplifier-op-amp-in-digital-electronics/ , https://www.geeksforgeeks.org/electrical-engineering/op-amp-applications/ ; worked examples and the power-supply chain are standard theory (not from GfG).*

**Previous MCQ questions:**
- **When a step signal input is applying to an-amp integrator, the output will be-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*
- **Which of the following amplifier is used in a digital to analog coverter circuit?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 48 (ET: N/A)]*
- **নন-ইনভারটিং অপারেশনাল অ্যাম্প্লিফায়ারের ইনপুট রেজিস্টেন্স ১০ কিলো ওহম এবং ফিডব্যাক রেজিস্টেন্স ২০ কিলো ওহম হলে ক্লোজড-লুপ গেইন কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*
- **Op-amp এর ক্ষেত্রে কোনটি সত্য?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **With zero volts on both inputs, what is the ideal output of an Operational Amplifier?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 174 (ET: N/A)]*
- **Negative feedback in an amplifier ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*

**Previous Written questions:**
- **Assuming Ideal Op Amps, Find The Voltage Gain V_o/V_i of the following circuit.** *[BTCL Assistant Manager (Technical) 2021 compact it 764 (ET: BUET)]*
- **একটি Operational Amplifier এর প্রধান বৈশিষ্ট কী কী? AC Power কিভাবে DC পাওয়ারে রূপান্তরিত হয়?** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 809 (ET: IBA)]*

## Protection Devices (Fuse, MCB, MCCB, Relay, Circuit Breaker) (4, 2)

### Why protection devices?
- Faults such as **overload** (too much current for long time), **short circuit** (very large current through a low-resistance path), **earth leakage** and **surges** can burn wires, destroy equipment and cause fire or shock. A protection device senses the abnormal condition and **disconnects the circuit**.
- Real-life picture: a fuse is like a "sacrificial" thin link - it breaks to save the rest; a circuit breaker is like an automatic switch you can turn back on.

### Fuse
- A **fuse** is a thin wire/strip (silver, zinc, copper, aluminium, tin-lead alloy) with a **low melting point**. It works on the **heating effect of current**: excess current heats the element until it melts and breaks the circuit. It must be **replaced** after it blows.
- Parts: fuse element, body, end caps/terminals, optional blow-out vent.
- **Rating**: a fuse is rated by its **current (amperes)** it can carry continuously (and a voltage rating and breaking capacity). A circuit is normally run at about 75% of fuse rating. Fusing current is greater than rated current (about 1.5-2×).
- Types: **rewireable (kit-kat)** for homes; **cartridge** (D-type, link type, HRC - high rupturing capacity, sand-filled); **drop-out**; **striker**; **switch fuse**; HV types - cartridge HRC, liquid, **expulsion**. Also AC fuses vs DC fuses (DC fuses are larger because DC arcs persist).
- Advantages: compact, cheap, simple, low maintenance. Disadvantages: one-time use, downtime for replacement, limited protection range and less precise. (Fuse speed: HRC/fast fuses are quick; rewireable ones are slow - it depends on type.)

### Circuit breaker
- A **circuit breaker** is a switch that **automatically opens** on overcurrent/short-circuit (a trip coil/relay acts) and can be **reset/reclosed** manually or automatically without replacing any part.
- It also acts as a manual on/off switch.

| Device | Protects against | How it acts | Reusable? |
|---|---|---|---|
| **Fuse** | **overcurrent and short circuit** | a thin wire **melts** and breaks the circuit | **no** — must be replaced |
| **MCB** (Miniature Circuit Breaker) | overload (thermal, bimetallic strip) **and** short circuit (magnetic, instant) | trips mechanically | **yes** — just switch it back on |
| **MCCB** (Moulded Case CB) | the same, at **higher current ratings** | trips, with adjustable settings | yes |
| **RCCB / ELCB / RCD** | **earth leakage — i.e. electric shock** | detects an **imbalance between live and neutral current** (typically **30 mA**) and trips | yes |
| **RCBO** | **both** overcurrent and earth leakage | combined MCB + RCCB | yes |
| **ACB / VCB / SF6 CB** | faults at **medium and high voltage** | arc quenched in **air / vacuum / SF6 gas** | yes |
| **Relay** | **senses** a fault condition | does not break the current itself — it **signals the breaker to trip** | yes |
| **Surge arrester / SPD** | **lightning and switching surges** | diverts the surge to earth | yes |

**The distinction that matters most for safety: an MCB does not protect a person, and an
RCCB does not protect the wiring.** An MCB trips on **current magnitude**, which is about
protecting the **cable** from overheating; a person can be electrocuted by a current far too
small to trip it. An RCCB instead compares **live current against neutral current** — if
they differ, the missing current is leaking to earth, possibly **through a human body**, and
it trips in milliseconds. That is why modern installations fit **both**, or an RCBO.

**Fuse vs MCB** is the other standard comparison: a fuse is **cheaper and faster-acting** but
**single-use** and can be replaced with the wrong rating; an MCB is **resettable, more
accurate and safer to operate**, and also serves as an isolating switch.

### Circuit breaker types
| Type | Voltage range | Arc-quenching medium | Key feature |
|---|---|---|---|
| MCB (Miniature CB) | Low (230/400 V), up to ~100 A | Air | compact, resettable, home/office use; thermal + magnetic trip |
| MCCB (Moulded Case CB) | Low, up to ~1600 A (not from GfG) | Air | adjustable trip settings, higher breaking capacity; industrial panels |
| RCCB/RCD (Residual Current CB) | Low | Air | trips on earth-leakage current (as low as 30 mA) — protects against shock; does not protect from overload |
| ACB (Air CB) | < 450 V (low voltage) | Air | 800 A–10 kA, fast re-closing |
| Oil CB | Medium-High | Transformer oil | oldest type, oil both insulates and quenches arc |
| VCB (Vacuum CB) | Medium (up to ~33 kV) | Vacuum | almost maintenance-free, long life |
| SF6 CB | Extra High (up to 800 kV) | SF6 gas | best arc-quenching, used for the highest voltages |
| Air-blast CB | High | compressed air | fast, noisy |

- **MCB** trips by two mechanisms: **thermal** (bimetallic strip - slow, for overload) and **magnetic** (solenoid - instant, for short circuit). **MCB curves**: B, C, D (trip at 3-5×, 5-10×, 10-20× rated current).
- **High-speed circuit breaker**: opens in a few milliseconds; used for **DC traction systems and to protect rectifiers/semiconductor devices** where very quick interruption limits fault energy (verify, not from GfG).

### How arc quenching works (concept)
- When contacts of a breaker separate under load, the current tries to keep flowing through the ionised air/gas gap, forming an **arc**. The breaker's medium (air, oil, vacuum, or SF6 gas) is designed to cool and stretch this arc quickly so it extinguishes. AC arcs are easier to quench because current crosses zero 100 times a second (at 50 Hz).

### Relay
- A **relay** is an electrically operated **switch**: a small current in a **coil** magnetises an iron core, attracts an **armature**, and opens/closes **contacts** (NO = normally open, NC = normally closed); a spring returns the armature when the coil is de-energised.
- **Functions**: switching, signal amplification (low power controls high power), remote control, **protection** (sensing overcurrent/overvoltage/faults and sending a trip signal to the breaker), time delay, sequence control, interlocking and electrical isolation.
- Types: electromagnetic (attraction/induction type), **solid-state relay (SSR)** (no moving parts, silent, long life), **reed relay**, polarised/non-polarised, AC/DC. Protection relays: overcurrent, differential, distance, earth-fault, Buchholz.
- In protection, the **relay detects**, the **circuit breaker interrupts**.
- **Harmonic restraint** (transformer differential protection): the energising **magnetising inrush current** is rich in the **2nd harmonic**; the relay uses this to **restrain (not trip)** and guards against **false tripping due to inrush current**.

### Surge protection
- **Surges** (lightning, switching) are short high-voltage spikes. **Surge protective devices (SPD)/surge arresters/MOV (metal oxide varistor), TVS diodes** divert the excess energy to earth. A **surge protector** is the device that "helps prevent power surges".

### Comparison: Fuse vs MCB (also fuse vs breaker)
| Aspect | Fuse | MCB / Circuit breaker |
|---|---|---|
| Operating principle | element melts (heating effect) | trip coil/bimetal/solenoid, switching principle |
| Reusable? | No (must replace) | Yes (reset switch) |
| Response | depends on type; HRC is quick | fast and adjustable |
| Cost | very low initial, repeated replacement | higher initial, reusable |
| Precision | less precise | can be calibrated more precisely |
| Manual on/off | no | yes |
| Safety extras | limited | earth-fault/arc-fault options, indicator of trip |
| Size | compact | larger |
| Maintenance | regular replacement | minimal |

- **Which is more suitable for modern offices?** The **MCB** (with RCCB): quick restoration after a trip (no spare fuses or downtime), precise and repeatable protection, manual isolation for maintenance, a clear trip indication, and compatibility with distribution boards. Fuses still suit small electronics and as backup (e.g. HRC fuse upstream for high fault levels).

### Functions in one line (written question)
- **Relay**: senses abnormal condition and gives the trip/control signal (also a remote switch).
- **Fuse**: melts to break the circuit on overcurrent (one-time).
- **Circuit breaker**: automatically opens (and can be reset) on fault and also switches load manually.

### Advantages / disadvantages
- **Fuse**: cheap and simple, but slow to replace and less precise.
- **MCB**: reusable and fast, but costs more and has limited breaking capacity compared to ACB/VCB/SF6 breakers.
- **SF6 breaker**: excellent for very high voltage, but expensive and needs gas-leak monitoring (SF6 is a strong greenhouse gas).
- **Relay**: isolation and small control power, but mechanical wear (electromagnetic type) and slower than SSR.

### Common exam traps & quick MCQ facts
- Fuse rating = **current in amperes**.
- Fuse works on the heating effect of current; its element has a low melting point.
- Fuse is connected in **series** with the load (on the live wire).
- MCB: resettable; thermal + magnetic trip. RCCB: protects against earth-leakage shock.
- SF6 breaker = highest voltage; VCB = medium voltage, almost maintenance free; oil CB = oldest.
- Arc is quenched by air/oil/vacuum/SF6.
- Relay = detects fault; breaker = interrupts.
- Harmonic restraint stops false tripping on **inrush current**.
- Surge protector/SPD stops power surges.
- HRC fuse = sand-filled, high breaking capacity.
- Solid-state relay has no moving parts.

### How to answer the previous questions
- **Rating of fuse**: current in amperes (plus voltage/breaking capacity).
- **High-speed circuit breaker**: quick interruption of faults, especially DC/traction/rectifier circuits.
- **Prevents power surges**: surge protector (SPD/MOV).
- **Harmonic restraint in transformer protection**: guards against false operation due to magnetising inrush current (2nd harmonic).
- **Fuse vs MCB; suitability for offices**: use the comparison table and finish with MCB (+RCCB) with reasons.
- **Functions of relay, fuse and circuit breaker**: the three one-line functions above.

*Source (GfG): Types of Circuit Breakers, What is a Fuse, Types of Relays, Difference Between Fuse and Circuit Breaker — https://www.geeksforgeeks.org/electrical-engineering/types-of-circuit-breakers/ , https://www.geeksforgeeks.org/electrical-engineering/fuse/ , https://www.geeksforgeeks.org/electronics-engineering/types-of-relays/ , https://www.geeksforgeeks.org/difference-between-fuse-and-circuit-breaker/ ; MCCB, MCB curves, harmonic restraint, high-speed breaker and surge facts are standard theory (not from GfG).*

**Previous MCQ questions:**
- **The rating of fuse is expressed as ______** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*
- **The use of a high speed circuit breaker-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)]*
- **_______ helps prevent power surges.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)]*
- **For the protection of transformer, harmonic restraint is used to guard against ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*

**Previous Written questions:**
- **Differentiate between a Fuse and a Miniature Circuit Breaker (MCB). Which one is more suitable for modern office electrical installations and why?** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*
- **Write down the function of Relay, Fuse and Circuit Breaker.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 874 (ET: N/A)]*

## DAC & ADC (Digital-Analog Conversion) (0, 4)

### Why convert between analog and digital?
- Real-world quantities (sound, temperature, light, pressure) are **analog** (continuous). Computers only understand **digital** (discrete 0/1) data. **ADC** (Analog-to-Digital Converter) and **DAC** (Digital-to-Analog Converter) bridge the two worlds.
- Real-life picture: a phone microphone → ADC → bits stored/processed → DAC → loudspeaker.
- ADC history use: made VoIP, digital PBX, digital audio/video and instrument readouts possible.

| | **ADC** (Analog → Digital) | **DAC** (Digital → Analog) |
|---|---|---|
| Converts | a continuous voltage into a **binary number** | a binary number back into a **voltage** |
| Steps | **sampling → quantisation → encoding** | weighted summing and smoothing |
| Real example | microphone → sound card; sensor → Arduino | music player → speaker; digital control → motor drive |
| Types | **flash** (fastest, most comparators), **SAR** (the usual compromise), **dual-slope** (slow, very accurate, noise-rejecting), **sigma-delta** (high resolution, audio) | **weighted resistor**, **R-2R ladder** (the practical one) |

**The numbers that get asked.** An **n-bit converter has 2ⁿ levels**, so an 8-bit ADC
resolves **256** levels and a 12-bit one **4096**. **Resolution (step size) = V_ref / 2ⁿ** —
with a 5 V reference, an 8-bit ADC resolves to **5/256 ≈ 19.5 mV**. **Quantisation error**
is at most **½** of one step, and it is **unavoidable** — it is the price of representing a
continuous value with a finite number of bits, and the only way to reduce it is **more bits**.

**The sampling rule is the other certainty: by the Nyquist-Shannon theorem, the sampling
frequency must be at least twice the highest frequency in the signal** (**f_s ≥ 2f_max**).
Sample more slowly and high frequencies are misread as low ones — **aliasing** — which is
why an **anti-aliasing low-pass filter** is placed before every ADC. Audio CDs sample at
**44.1 kHz** precisely because human hearing stops around 20 kHz.

### Resolution
- **Resolution** = number of discrete steps a converter can represent, set by the number of bits **n**: total levels = 2ⁿ.
- **Step size (LSB / resolution) = (Vmax − Vmin) / 2ⁿ** (many books use 2ⁿ − 1 for a DAC full-scale of Vref; state which you use - the answers differ only slightly).
- Worked example 1: 8-bit ADC/DAC, Vref = 5 V → 2⁸ = 256 levels → resolution = 5/255 ≈ **19.6 mV** per step (5/256 = 19.5 mV). A 10-bit converter gives a finer step (~4.9 mV) — more bits = finer resolution.
- **Worked example 2 (12-bit DAC, 0 to 3.3 V)**: levels = 2¹² = 4096. Resolution = 3.3/(4096 − 1) = 3.3/4095 ≈ **0.806 mV** (3.3/4096 = 0.805 mV; both round to about 0.81 mV). Percentage resolution = 1/4095 ≈ 0.024%.
- **Worked example 3 (8-bit ADC, full scale 2.56 V, min 0 V, input 1.7 V)**: step = 2.56/256 = **10 mV**. Digital code = 1.7/0.01 = **170** → binary **1010 1010₂** (128 + 32 + 8 + 2). (If step = 2.56/255 = 10.039 mV, code = 169.3 → 169 = 10101001; the usual key uses 2ⁿ = 256 → 10101010.)
- Full-scale output of an n-bit DAC = Vref × (2ⁿ − 1)/2ⁿ. For a DAC: Vout = (decimal value of input code) × step.
- Number of bits needed for L levels: **n = log₂ L**.

### ADC — three steps of Pulse Code Modulation (PCM)
| Step | What happens |
|---|---|
| Sampling | measure the signal at regular intervals; **Nyquist rule**: sampling rate Fs ≥ 2 × highest frequency in the signal (ideal, natural, flat-top sampling) |
| Quantization | round each sample to the nearest of L = 2ⁿ discrete levels; zone size d = (Vmax − Vmin)/L; introduces small "quantization error" (up to ± d/2) |
| Encoding | convert each quantized level into an n-bit binary code |

- **How an analog signal becomes digital (written answer outline)**: (1) anti-aliasing low-pass filter, (2) sample-and-hold circuit samples the signal, (3) quantizer maps it to one of 2ⁿ levels, (4) encoder outputs an n-bit binary word; draw a block diagram: Analog in → Low-pass filter → Sampler → Quantizer → Encoder → Digital out.
- Aliasing = distortion when Fs < 2 × f_max (Nyquist violated). Telephone speech: 8 kHz sampling × 8 bits = 64 kbps; audio CD: 44.1 kHz, 16 bits.

### Types of ADC (exam-relevant)
| Type | Idea | Speed | Best for |
|---|---|---|---|
| Counter-type (digital ramp) | counts up until internal DAC output matches input | slow | simple, low-cost, accurate |
| Flash (parallel) ADC | compares input to all levels at once (2ⁿ − 1 comparators) | very fast | high-speed applications (video, radar) |
| Successive Approximation (SAR) | binary search, halving the range each step; n clock cycles | medium | general-purpose, common in microcontrollers |
| Dual-slope / integrating | integrates input, then reference | slow, very accurate, noise rejecting | digital multimeters |
| Sigma-delta | oversampling + filtering | slow, high resolution | audio, precision measurement |

#### Counter-type ADC circuit (answer to "draw an ADC")
```
 Vin ----->(+)\
              | Comparator -----> AND gate ---> Counter ---> n-bit digital output
 DAC out -->(-)/                    ^ (clock)         |
    ^                                                 |
    +-------------------------------------------------+
         (counter output feeds the DAC)
```
1. Counter starts at 0, so DAC output = 0 and comparator output is HIGH.
2. AND gate passes clock pulses; counter counts up; the DAC output rises as a staircase.
3. When the DAC output exceeds Vin, the comparator goes LOW, the AND gate blocks the clock.
4. The last count is latched as the digital output.
- **Counter-type ADC conversion time** = (N − 1) × Tc for N counts; maximum = **(2ⁿ − 1) × Tc**, where Tc = clock period. Example: 8-bit, 1 MHz clock → worst case 255 µs.

### Delta modulation (simplified alternative to PCM)
- Instead of sending the full sample value, it sends **1 bit per sample**: 1 if the signal increased since the last step, 0 if it decreased, building a "staircase" approximation.
- The demodulator uses a staircase maker + delay unit followed by a low-pass filter.
- **Adaptive Delta Modulation (ADM)** improves this further by using bigger steps for steep signal changes and smaller steps for gentle changes (avoids slope overload).

### DAC - Digital to Analog Converter
- A **DAC** turns an n-bit binary word into an analog voltage/current: **Vout = Vref × (D / 2ⁿ)**, D = decimal value of the code.
- **Binary-weighted resistor DAC**: an inverting summing op-amp with input resistors R, 2R, 4R, 8R...; each bit switch adds a weighted current. Simple, but needs very wide resistor ranges - impractical beyond about 4 bits.
- **R-2R ladder DAC**: uses only two resistor values (R and 2R), so it is accurate and the common choice. Each rung adds a current half of the one above it (binary weighted). A summing op-amp turns the current into voltage.
- Worked example 4 (4-bit R-2R, Vref = 5 V, input 1010₂ = 10): Vout = 5 × 10/16 = **3.125 V**.
- The **op-amp used in a DAC is the summing (inverting adder) amplifier** (current-to-voltage conversion).
- DAC settling time, glitches and monotonicity are practical specifications.

### Advantages / disadvantages
- **Counter-type ADC**: simple, accurate, good linearity, but slow - unsuitable for fast-changing signals, and conversion time depends on the input.
- **Flash ADC**: very fast, but needs 2ⁿ − 1 comparators (expensive, high power, big) for high resolution.
- **SAR ADC**: good balance of speed, cost and resolution, but needs an accurate DAC inside.
- **R-2R DAC**: only two resistor values, easy to make in ICs; needs precise resistor matching.
- **Digital signals**: noise-immune, easy to store and process; ADC adds quantization error.

### Applications
- Digital audio and video, mobile phones, digital multimeters, medical equipment (ECG/EEG), data acquisition, industrial control, automotive sensors, communication systems, microcontroller sensor inputs.

### Common exam traps & quick MCQ facts
- Levels = 2ⁿ; bits n = log₂ L.
- Resolution = Vfs/2ⁿ (or Vfs/(2ⁿ − 1)).
- Nyquist: Fs ≥ 2 f_max.
- PCM steps: sampling → quantization → encoding.
- Flash ADC = fastest; counter-type = slow; SAR = binary search in n steps.
- Counter-type max conversion time = (2ⁿ − 1) Tc.
- Quantization error is at most ± ½ LSB.
- Delta modulation uses 1 bit per sample.
- R-2R ladder needs only two resistor values.
- DAC output is a staircase; a low-pass filter smooths it.
- A 10-bit ADC has 1024 levels; 12-bit has 4096; 16-bit has 65 536.
- Summing amplifier is the op-amp circuit of a DAC.

### How to answer the previous questions
- **12-bit DAC over 0-3.3 V, resolution**: 3.3/4095 ≈ 0.806 mV (≈ 0.8 mV).
- **8-bit ADC with 2.56 V full scale, input 1.7 V**: step 10 mV → code 170 = 10101010₂.
- **Draw an ADC circuit / how an A/D converter works (with diagram)**: draw the counter-type ADC (or the PCM block diagram), then write the sampling-quantization-encoding steps and Nyquist rule.
- Include a one-line comparison of flash, SAR and counter types if marks allow.

*Source (GfG): Analog to Digital Conversion, Counter-Type Analog-to-Digital Converter (ADC) — https://www.geeksforgeeks.org/digital-logic/analog-to-digital-conversion/ , https://www.geeksforgeeks.org/digital-logic/counter-type-analog-to-digital-converter-adc/ ; the DAC (binary-weighted and R-2R) description, flash/SAR/dual-slope details and worked numeric answers are standard theory (not from GfG; no GfG DAC page was found).*

**Previous Written questions:**
- **You are required to convert a 12-bit digital number to an analogue voltage over the voltage range of 0 to 3.3V with a Digital-to-Analogue Converter (DAC). What is the resolution of the analogue output?** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 419 (ET: BIBM)]*
- **An 8 bit (Analog to Digital Converter) = 2.56v. Let the minimum analog voltage = 0v. Calculate binary data output if analog input=1.7** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 391 (ET: BUET)]*
- **Draw an ADC converter circuit which convert an analog signal to digital signal.** *[Petrobangla Assistant Manager (IT) 16.09.2022 compact it 714 (ET: BUET)]*
- **(ক) A/D Converter দ্বারা কিভাবে একটি Analog signal Digital signal এ রূপান্তরিত করা হয়। ডায়াগ্রাম সহ লিখুন।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 776 (ET: N/A)]*

## AC Circuits & Power Analysis (RLC, Power Factor) (2, 2)

### What is an AC circuit? (simple idea first)
- In **DC** the current flows one way only. In **AC** the voltage and current keep changing direction again and again, like a swing going forward and backward.
- Standard form: **v = Vm sin(ωt)**, **i = Im sin(ωt ± φ)**, where **ω = 2πf** (angular frequency, rad/s) and f is frequency in Hz (Bangladesh supply = **50 Hz**, 220 V RMS single-phase, 400 V three-phase).
- **RMS value** = Vm/√2 ≈ 0.707 Vm. It is the "effective" value: the DC value that gives the same heating in a resistor.
- **Average value** of a full sine cycle = 0; of a half cycle = 0.637 Vm. **Form factor** = RMS/average = 1.11. **Peak factor** = Vm/RMS = 1.414.

| Element | Phase of current vs voltage | Opposition | Power consumed |
|---|---|---|---|
| **Resistor** | **in phase**, φ = 0° | **R** | **real power** — it is dissipated as heat |
| **Inductor** | current **lags** by **90°** | **X_L = 2πfL** | **none on average** — energy is stored and returned |
| **Capacitor** | current **leads** by **90°** | **X_C = 1/(2πfC)** | **none on average** |

**The mnemonic is ELI the ICE man:** in an inductor (**L**) **E** leads **I**; in a capacitor
(**C**) **I** leads **E**.

**The RLC relations:**
- **Impedance Z = √(R² + (X_L − X_C)²)**, and **V = I × Z**
- **Phase angle φ = tan⁻¹((X_L − X_C) / R)**
- **Power factor = cos φ = R / Z**
- **Resonance** occurs when **X_L = X_C**, at **fᵣ = 1 / (2π√(LC))**

**At resonance** the two reactances cancel exactly, so **Z = R, its minimum**, the **current
is maximum**, and the **power factor is 1** — the circuit looks purely resistive. That is the
principle behind tuning a radio to one station.

**The three powers**, which form the **power triangle**:
**Real power P = VI cosφ (watt)** — the power that actually does work;
**Reactive power Q = VI sinφ (VAR)** — shuttled back and forth, doing none;
**Apparent power S = VI (VA)** — the vector sum, **S² = P² + Q²**, and what the supply and
cables must actually be rated for. This is why **transformers and generators are rated in
kVA, not kW** — their limit is set by current and voltage, regardless of the load's
power factor.

Memory trick: **ELI the ICE man** - in an Inductor (L) the voltage (E) comes before current (I): **E leads I**. In a Capacitor (C) the current (I) leads voltage (E).

### Reactance and impedance
- **Resistance (R)** opposes both AC and DC. Voltage and current are **in phase**.
- **Reactance (X)** opposes only AC and stores energy instead of wasting it.
- **Impedance (Z)** is the total opposition (resistance + reactance). Unit of all three: **ohm (Ω)**.

| Quantity | Formula | Meaning |
|---|---|---|
| Inductive reactance | XL = ωL = 2πfL | grows with frequency (inductor passes DC, blocks high-f AC) |
| Capacitive reactance | XC = 1/(ωC) = 1/(2πfC) | falls with frequency (capacitor blocks DC, passes high-f AC) |
| Series RLC impedance | Z = √[R² + (XL − XC)²] | total opposition |
| Phase angle | φ = tan⁻¹[(XL − XC)/R] | angle between V and I |
| Ohm's law (AC) | I = V/Z | use RMS values |
| Admittance | Y = 1/Z (siemens) | used in parallel circuits |

### Behaviour of the series RLC circuit
Same current flows through R, L and C (series). Voltages add as phasors: VR in phase with I, VL leads by 90°, VC lags by 90°.

| Condition | Nature of circuit | Phase angle |
|---|---|---|
| XL > XC | inductive (current lags) | φ > 0 (lagging) |
| XL < XC | capacitive (current leads) | φ < 0 (leading) |
| XL = XC | purely resistive = **resonance** | φ = 0 |

Steps to solve any series RLC problem:
1. Find ω = 2πf.
2. Find XL and XC.
3. Find Z = √[R² + (XL−XC)²].
4. Find I = V/Z, then φ and power factor cos φ = R/Z.
5. Find power P = I²R (only the resistor consumes real power).

### Resonance in RLC circuits
- **Resonance** happens when **XL = XC**. The reactive effects cancel each other.
- **Resonant frequency: f₀ = 1/(2π√(LC))**, i.e. ω₀ = 1/√(LC).
- **Quality factor** Q = ω₀L/R = (1/R)√(L/C). Bandwidth BW = f₀/Q. High Q = sharp, narrow, selective circuit.

| Property | Series resonance | Parallel resonance |
|---|---|---|
| Impedance at f₀ | **minimum** (= R) | **maximum** (very large) |
| Current at f₀ | **maximum** (= V/R) | **minimum** |
| Circuit name | acceptor circuit | rejector circuit |
| Magnifies | voltage (VL = VC = Q·V) | current |
| Power factor | unity | unity |
| Use | radio tuning, oscillators | RF filters, induction heating |

Disadvantage: very high voltage across L and C at series resonance can overheat or damage components.

### Power in AC circuits (power triangle)
| Power | Formula | Unit | Meaning |
|---|---|---|---|
| Real / active | P = VI cos φ | watt (W) | does useful work |
| Reactive | Q = VI sin φ | VAR | goes back and forth between source and L/C |
| Apparent | S = VI | VA | total supplied |
| Complex | S = P + jQ | VA | vector form |

- **Power triangle: S² = P² + Q²**. Power factor **PF = cos φ = P/S = R/Z**.
- PF is between 0 and 1. Purely resistive = 1. Purely inductive/capacitive = 0. Inductive load gives *lagging* PF; capacitive load gives *leading* PF.
- Low PF means more current for the same real power, so more line loss (I²R) and bigger cables/transformers. This is why industries must keep PF near 0.95 (see the Power Factor Correction topic).

### Worked examples
**Example 1 (series RLC, current).** R = 30 Ω, L = 15 mH, C = 51 μF, V = 12 V, f = 60 Hz.
- XL = 2π·60·0.015 = 5.655 Ω; XC = 1/(2π·60·51×10⁻⁶) = 52.07 Ω.
- Z = √[30² + (5.655 − 52.07)²] = √(900 + 2154) = **55.2 Ω**.
- I = 12/55.2 = **217 mA**. Since XC > XL the circuit is capacitive (current leads).

**Example 2 (power triangle).** P = 12 W, Q = 5 VAR → S = √(144+25) = 13 VA, PF = 12/13 = **0.923**. If S = 5 VA and Q = 4 VAR → P = √(25−16) = 3 W, PF = **0.6**.

**Example 3 (resonant frequency).** L = 0.08 H, C = 8 μF → f₀ = 1/(2π√(0.08×8×10⁻⁶)) = 1/(2π × 0.0008) = **199 Hz**. At 50 Hz (V = 240 V, R = 4 Ω): XL = 25.12 Ω, XC = 398.1 Ω, Z ≈ **373 Ω** - far from resonance, so little current.

**Example 4 (PF of RLC).** L = 0.2 H, C = 200 μF, R = 30 Ω, f = 50 Hz.
- XL = 62.83 Ω, XC = 15.92 Ω, net X = 46.91 Ω inductive.
- φ = tan⁻¹(46.91/30) = 57.4°, so **PF = cos 57.4° ≈ 0.54 lagging**. (Note: the GfG page prints 0.999 here; that is a slip - cos(1.0019 rad) is 0.54. Always check by PF = R/Z = 30/55.7 = 0.54.)

**Example 5 (the written question).** Two-element series circuit, P = 940 W, PF = 0.707 leading, v = 99 cos(600t + 30°) V.
- P = (Vm·Im/2)·cos φ → 940 = (99·Im/2)(0.707) → Im = **26.9 A**.
- |Z| = Vm/Im = 99/26.9 = **3.69 Ω**. φ = cos⁻¹0.707 = 45°.
- R = Z cos φ = **2.61 Ω**; |X| = Z sin φ = **2.61 Ω**.
- Leading means capacitive, so the elements are a **resistor 2.61 Ω and a capacitor**: XC = 1/(ωC) → C = 1/(600 × 2.61) = **639 μF**.

### Skin effect (AC conductor behaviour)
- With AC, the changing magnetic field inside a conductor induces eddy currents that push the current towards the **surface** ("skin"). The core carries little current.
- Effect grows with **frequency, conductivity, permeability and diameter**. **Skin depth δ = 1/√(π f μ σ)** falls as f rises (copper: about 8.5 mm at 60 Hz, 0.25 mm at 60 kHz) (not from GfG).
- Result: effective AC resistance **> DC resistance**. Remedies: hollow or stranded conductors, **ACSR** (steel core for strength, aluminium outside for current), Litz wire at high frequency.
- Related effect: **proximity effect** (nearby conductors distort current distribution).

### Role of a transistor in a circuit (short answer for the written question)
- A transistor works as a **switch** (cut-off/saturation) and as an **amplifier** (active region), controlling a large current with a small base/gate signal. It is the building block of logic gates, amplifiers, oscillators and power supplies. RLC networks are used with transistors to set frequency, filter and tune.

### AC vs DC
| Aspect | AC | DC |
|---|---|---|
| Direction | alternates | one direction |
| Frequency | 50/60 Hz | 0 |
| Transformer use | yes - easy step up/down | no |
| Long-distance loss | low (high voltage) | high (unless HVDC) |
| Source | alternator | battery, solar cell |
| Power factor | exists | none |

### Advantages / disadvantages of AC
- **Advantages**: voltage easily changed by transformers, cheap generation and low-loss transmission, AC motors simple and rugged.
- **Disadvantages**: skin effect, reactive power and PF issues, more dangerous at the same voltage level, cannot be stored directly.

### Common exam traps & quick MCQ facts
- Power factor = cos φ = real power / apparent power = R/Z. Range 0 to 1.
- Unity power factor = purely resistive load, or resonance.
- Inductor: current **lags** voltage 90°. Capacitor: current **leads** 90°.
- XL = 2πfL (up with f); XC = 1/(2πfC) (down with f).
- At series resonance: Z minimum = R, I maximum, PF = 1, φ = 0.
- At parallel resonance: Z maximum, I minimum.
- f₀ = 1/(2π√LC) does not depend on R.
- Real power in kW, reactive in kVAR, apparent in kVA.
- Only the resistor dissipates real power; L and C only store/return energy.
- The fact that AC current flows mostly near the conductor surface is the **skin effect**.
- Skin effect increases with frequency, so effective AC resistance exceeds DC resistance.
- RMS = 0.707 × peak; average of half-cycle = 0.637 × peak.
- Time constant of RL = L/R; of RC = RC (transient, not AC steady state).
- DC circuits have no power factor.

### How to answer the previous questions
- **"What is power factor?"** (Bangla MCQ): cos φ, the ratio of real power (kW) to apparent power (kVA); also the cosine of the angle between voltage and current. Give the formula, range 0-1, and lagging/leading idea.
- **"Current mostly on the surface of conductor is called…"**: **skin effect**. Mention frequency dependence and ACSR as the remedy.
- **"Two-element series circuit with power and PF given"**: use Example 5. Steps: Im from P = (VmIm/2)cos φ, then Z, then R = Z cos φ, X = Z sin φ, leading = capacitor, lagging = inductor.
- **"What is an RLC circuit? Role of a transistor?"**: define series/parallel RLC with Z formula, resonance f₀ and Q; then give the transistor switch/amplifier role above.

*Source (GfG): Series LCR Circuits, Resonance in Electric Circuits, Power Factor in AC Circuit — https://www.geeksforgeeks.org/physics/series-lcr-circuits/ , https://www.geeksforgeeks.org/electrical-engineering/resonance-in-electric-circuits/ , https://www.geeksforgeeks.org/ac-circuits/ , https://www.geeksforgeeks.org/power-factor-in-ac-circuit/ ; skin-effect depth figures and transistor role not from GfG*

**Previous MCQ questions:**
- **পাওয়ার ফ্যাক্টর কি?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*
- **The fact that the conductor carries more current on the surface of core is known as-** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*

**Previous Written questions:**
- **A two-element series circuit has an average power of 940\text{W} and a power factor of 0.707 (leading). Determine the circuit elements if the applied voltage is V = 99\cos(600t + 30^\circ)\text{V}.** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1439 (ET: BUET)]*
- **RLC সার্কিট কী? বৈদ্যুতিক সার্কিটে ট্রানজিস্টরের ভূমিকা কী?** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 809-810 (ET: IBA)]*

## Sensor Circuits & Automated Control Systems (0, 2)

### What is a sensor? (simple idea first)
- A **sensor** is the "sense organ" of a machine. It detects a change in the physical world (light, heat, pressure, motion, gas, sound) and converts it into an **electrical signal** that a circuit or microcontroller can read.
- Real-life analogy: your eye is a light sensor, your skin a temperature/pressure sensor, and your brain the controller that decides what to do.
- A **transducer** converts one form of energy into another; a sensor is a transducer whose output is an electrical signal. An **actuator** does the reverse job: it takes a signal and makes something happen (motor turns, lamp glows, relay clicks).

```
   PHYSICAL      SENSOR        SIGNAL         CONTROLLER        ACTUATOR      PHYSICAL
   quantity    (transducer)  conditioning                                      action

   heat,    -->  [ LDR  ]  --> [ amplify  ] --> [ Arduino ] --> [ relay  ] --> lamp on,
   light,        [ LM35 ]      [ filter   ]     [ compare ]     [ motor  ]     motor turns,
   motion,       [ PIR  ]      [ ADC      ]     [ decide  ]     [ LED    ]     alarm sounds
   distance      [ HC-SR04 ]                          |
                                                      |
                      <---------- FEEDBACK -----------+   (closed loop only)
```

| Stage | What it does | Examples |
|---|---|---|
| **Sensor / transducer** | converts a **physical quantity into an electrical signal** | **LDR** light · **LM35** temperature · **PIR** motion · **HC-SR04** ultrasonic distance · **thermistor**, strain gauge |
| **Signal conditioning** | amplify, filter, and **digitise with an ADC** | op-amp, filter |
| **Controller** | **decides** — compares the reading with a set point | Arduino, PLC, microcontroller |
| **Actuator** | converts the decision **back into physical action** | **relay**, motor, solenoid, LED, buzzer |

**Open loop vs closed loop is the examined distinction.** An **open-loop** system acts and
**never checks the result** — a washing machine running a fixed timer, regardless of how
clean the clothes are: simple and cheap, but it cannot correct for disturbances. A
**closed-loop (feedback)** system **measures the output and feeds it back** to correct the
error — an air conditioner with a thermostat, or **cruise control**: accurate and
self-correcting, but more complex and capable of becoming **unstable** if badly tuned. The
standard industrial controller is the **PID**, combining **Proportional, Integral and
Derivative** terms.

**Why a relay sits between the controller and a mains load:** an Arduino pin supplies only
**5 V at a few milliamps**, so it cannot drive a 220 V lamp. The relay is an **electrically
isolated switch** — a small coil current closes contacts that carry the large load current.

### Key sensor terms
| Term | Meaning |
|---|---|
| Resolution | smallest change the sensor can detect |
| Sensitivity | how strongly the output responds to a small input change |
| Deviation / error | difference between measured value and true value |
| Range | minimum to maximum input the sensor can measure |
| Accuracy | closeness to the true value |
| Response time | how fast the output follows the input |

### Classification of sensors
| Based on | Types | Examples |
|---|---|---|
| Power | **Active** (makes its own signal) / **Passive** (only receives) | Active: ultrasonic, LiDAR. Passive: PIR, thermometer, LDR |
| Detection means | Radiological, chemical, biological | UV/X-ray sensor; gas, pH sensor; biosensor, glucose, EEG |
| Conversion | Thermal, electromagnetic | thermocouple, RTD, thermistor; Hall effect, current sensor |
| Output signal | **Analog** (continuous voltage) / **Digital** (0 or 1) | thermistor (analog); digital temperature sensor |

- Analog sensors are more exposed to noise; digital outputs are cleaner.

### Common sensor types (exam-relevant)
| Sensor | Principle | Typical use |
|---|---|---|
| **LDR** (light dependent resistor, CdS) | resistance **falls** when light **rises** | street lights, light meters, alarms |
| **Thermocouple** | two different metals give a voltage proportional to temperature difference | furnaces, industry |
| **RTD** | pure-metal resistance rises with temperature (accurate, costly) | industrial |
| **Thermistor** | semiconductor resistance changes strongly with temperature (NTC / PTC) | thermostats, fans |
| **Gas sensor** (e.g. MQ-series) | sensing-layer resistance changes in presence of the gas (methane, propane, CO, LPG) | leakage alarms, air quality |
| **Smoke sensor** | ionization or photoelectric | fire alarms |
| **IR sensor** | IR LED emitter + receiver; reflected/blocked light | obstacle detection, line follower |
| **PIR sensor** | detects change in infrared heat from moving bodies (passive) | motion lights, burglar alarms |
| **Ultrasonic sensor** | sends ~40 kHz sound pulse, measures echo time | parking sensors, distance meters |
| **Proximity - inductive** | electromagnetic induction; detects metal only | conveyor belts |
| **Proximity - capacitive** | capacitance change; detects plastic, liquid | liquid level, touchscreen |
| **Touch sensor** | capacitive or resistive (pressure presses two layers together) | phone screens |
| **Pressure sensor** | piezoelectric / resistive / capacitive | automotive, aerospace |
| **Hall sensor** | voltage across a conductor in a magnetic field | speed sensing, current sensing |

**Ultrasonic distance:** Distance = (Speed of sound × Time)/2. We divide by 2 because the pulse travels to the object **and back**.
Example: echo time 5.8 ms, speed 340 m/s → d = 340 × 0.0058 / 2 = **0.986 m (about 1 m)**.

### LDR in a voltage divider (how a controller reads it)
- A microcontroller reads **voltage**, not resistance. So we connect the LDR in series with a fixed resistor (say 10 kΩ) between 5 V and GND and read the junction.
- With LDR on the top: **bright light → LDR resistance small → junction voltage high**; **dark → LDR resistance large → junction voltage low**. (If you swap their places the logic reverses - always check the wiring.)
- Example: LDR = 1 kΩ (bright), R = 10 kΩ: V_out = 5 × 10/(1+10) = **4.55 V**. LDR = 100 kΩ (dark): V_out = 5 × 10/110 = **0.45 V**.

### Worked design: automatic street light (previous written question)
**Requirement:** lamp OFF in sunlight, automatically ON at night.

**Components:** LDR, 10 kΩ resistor (or potentiometer to set the threshold), microcontroller (Arduino) **or** a comparator (LM358/LM393) / NPN transistor (BC547), relay module, lamp, 5 V supply, flyback diode across relay coil.

**Block diagram:**

```
       +5V
        |
      [LDR]          <- resistance HIGH in dark, LOW in light
        |
        +-----------> A0  (Arduino analog input, reads 0-1023)
        |
      [10k]          <- fixed resistor completes the voltage divider
        |
       GND

   A0 value --> compare with threshold --> digital pin --> [ transistor ] --> [ RELAY ]
                                                              + flyback          |
                                                                diode            v
                                                                          220 V STREET LAMP
```

**How the divider works:** the LDR and the 10 k resistor split the 5 V between them, and
**A0 reads the voltage at their junction**. In **darkness the LDR's resistance is high**, so
it drops most of the 5 V and **A0 reads low**; in bright light its resistance falls and **A0
reads high**. The Arduino's 10-bit ADC reports this as **0-1023**, and the sketch simply
compares that number with a chosen threshold.

| Part | Why it is there |
|---|---|
| **LDR** | the sensor — light-dependent resistor |
| **10 k resistor** | forms the **voltage divider**; without it there is no varying voltage to read, only a floating pin |
| **Threshold comparison** | turns a continuous reading into an on/off decision |
| **Transistor** | the Arduino pin supplies only ~20 mA, far too little for a relay coil, so the transistor **amplifies the current** |
| **Flyback diode** | across the coil — absorbs the **back-EMF spike** when the coil switches off, which would otherwise destroy the transistor |
| **Relay** | **isolates** the 5 V logic from the **220 V** mains and switches the lamp |

**One practical refinement worth mentioning:** add **hysteresis** (switch on below one
threshold, off above a slightly higher one), or the lamp will **flicker on and off** at dusk
as the reading hovers around a single threshold.

**Steps:**
1. Connect LDR between 5 V and A0; connect 10 kΩ from A0 to GND.
2. Read `analogRead(A0)` (0-1023). In daylight value is high; at night it is low (with this wiring).
3. If value is below a threshold (set by experiment, e.g. 300) → output pin HIGH → transistor drives relay → lamp ON. Else lamp OFF.
4. Add a little **hysteresis** (turn ON below 300, OFF above 400) so the lamp does not flicker at dawn/dusk or when a car headlight shines on the LDR.

**Code (Arduino, based on the GfG sunlight-detection program but with the logic reversed for a lamp):**

```cpp
const int LDR_PIN = A0;      // sensor input
const int RELAY_PIN = 13;    // output to relay driver

void setup() {
  pinMode(LDR_PIN, INPUT);
  pinMode(RELAY_PIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int value = analogRead(LDR_PIN);   // 0..1023
  Serial.println(value);
  if (value < 300) {                 // dark
    digitalWrite(RELAY_PIN, HIGH);   // lamp ON
  } else if (value > 400) {          // bright
    digitalWrite(RELAY_PIN, LOW);    // lamp OFF
  }
}
```
- GfG's original program turns pin 13 HIGH when `value > 500` (buzzer/light on when it is bright). For a street light we reverse the test so that **dark → ON**.
- Without a microcontroller: LDR + potentiometer feed an LM358 comparator; its output drives the transistor and relay. Cheaper and needs no code.

**Advantages:** no manual switching, saves energy, long life. **Disadvantages:** dust on the LDR, sensitivity to rain/moisture, false trigger from headlights, needs maintenance (battery/backup).

### Gas-leakage detection (previous written question)
- A **gas sensor (MQ-2 / MQ-5, MQ-6 for LPG/methane)** has a heated sensing layer whose resistance falls when gas touches it. A built-in divider turns this into an **analog voltage (AO)** that rises with gas concentration. A comparator on the module also gives a **digital output (DO)**: HIGH/LOW when concentration crosses a threshold set by the potentiometer.
- So the signal sent to the microcontroller is an **analog voltage proportional to gas concentration** (read by ADC pin) or a **digital 0/1 alarm signal** (read by a digital pin).
- The controller compares the value with a safe limit and switches on a **buzzer, LED, exhaust fan, and gas valve (solenoid) closing relay**, and may send an SMS (GSM module).

### A simple automated control loop
1. **Sense** (sensor) → 2. **Decide** (microcontroller compares with set point) → 3. **Act** (actuator). When the loop checks the result again and corrects itself it is a **closed-loop (feedback)** system; if it never checks the result it is **open-loop**.
- Example closed loop: thermostat - temperature sensor → controller → heater relay; the heater switches off when the set temperature is reached.

### Advantages / disadvantages
- **Advantages**: automation, consistent quality, safety/security (alarms), cost saving, precise research data.
- **Disadvantages**: high-quality sensors are costly, power use (a problem for battery/IoT), affected by temperature, humidity and ageing, false alarms, privacy issues with smart devices.
- **Future**: IoT, miniaturization (wearables, implants), AI/ML for predictive maintenance.

### Common exam traps & quick MCQ facts
- LDR: light up → resistance down (inverse relation).
- Ultrasonic: Distance = (speed × time)/2; frequency above 20 kHz (typically 40 kHz).
- Active sensors emit energy (ultrasonic, LiDAR); passive only detect (PIR, thermometer, LDR).
- PIR detects motion by sensing change in infrared radiation from warm bodies.
- Thermocouple: two dissimilar metals; RTD: platinum, accurate; thermistor: NTC resistance falls as temperature rises.
- Inductive proximity sensor detects only **metal**; capacitive detects metal and non-metal.
- Analog sensor gives continuous voltage; digital gives 0/1.
- Arduino `analogRead` returns **0-1023** (10-bit ADC for 0-5 V).
- Resolution = smallest detectable change; sensitivity = output change per input change.
- A relay is needed because a microcontroller pin gives only about 20-40 mA at 5 V and cannot drive a 220 V lamp directly.
- Gas leak sensor output to MCU: analog voltage (via ADC) or a digital alarm signal.
- Hall effect sensor works with magnetic fields; also used to measure current without contact.
- Piezoelectric sensors convert pressure/vibration into voltage.

### How to answer the previous questions
- **"Design an automated street light (OFF in sunlight, ON at night)"**: draw the block diagram and give the LDR + 10 kΩ divider, Arduino/comparator, transistor + relay, lamp; explain steps, give the code and mention hysteresis. Marks come from: sensor choice, working logic, circuit blocks, and one limitation.
- **"Which signal does a gas sensor send to the microcontroller on a leak?"**: an **analog voltage** proportional to gas concentration (or digital HIGH/LOW alarm from its comparator output); the MCU then triggers buzzer/valve/fan. Name MQ-series sensor as the example.

*Source (GfG): Sensors in Electrical Engineering, Smart SunLight Detection using Arduino — https://www.geeksforgeeks.org/electronics-engineering/sensors-in-electrical-engineering/ , https://www.geeksforgeeks.org/electronics-engineering/smart-sunlight-detection-using-arduino/ ; PIR/hysteresis/MQ-sensor output details and voltage-divider values not from GfG*

**Previous Written questions:**
- **Design and implement an automated street light control system. The system should ensure that the street lights remain off during the presence of sunlight and automatically turn on in the absence of sunlight (i.e., during nighttime or low ambient light conditions).** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1365 (ET: BUET)]*
- **Which signal a sensor could to send the signal to microcontroller if the sensor finds any gas leakage point?** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 861 (ET: N/A)]*

## Electrical Safety, Earthing & Shock Protection (0, 0)

**Why it may come in exams:** earthing/grounding is a classic safety topic in electrical job exams (BREB, PGCB, PDB, REB-type IT/electrical posts often quiz basic safety); it is closely related to the Protection Devices topic already seen above.

### What is earthing? (simple idea first)
- **Earthing (grounding)** connects the **non-current-carrying metal parts** of equipment (or the neutral of a system) to the **earth** through a **low-resistance path**.
- Idea: electricity always takes the easiest path. If a live wire touches a metal body, a person touching the body could become that path. Earthing gives the current a much easier path into the ground, so the person stays safe and the fuse/MCB trips.
- Analogy: a drain pipe on a roof - without it, water (fault current) goes wherever it likes; with it, water goes safely to the ground.

### How earthing protects (step by step)
1. A live wire loses insulation and touches the metal casing (a **fault**).
2. The casing is bonded to the earth wire, so a **large fault current** flows through it to the earth electrode.
3. The large current blows the **fuse / trips the MCB / RCD** within a short time.
4. Meanwhile the casing stays at nearly **0 V**, so touching it is safe.

| Type | What is connected to earth | Purpose |
|---|---|---|
| **System (neutral) earthing** | the **neutral point** of the supply/transformer | stabilises the system voltage and lets protection operate on a fault |
| **Equipment earthing** | the **metal body** of every appliance | if a live wire touches the casing, the fault current flows to earth and **trips the breaker instead of electrocuting the user** |

| Method | Construction |
|---|---|
| **Pipe earthing** | a **GI pipe** (about 38 mm × 2 m) driven vertically, surrounded by alternating layers of **charcoal and salt** — the commonest and cheapest |
| **Plate earthing** | a **copper or GI plate** (e.g. 60×60 cm) buried ≈3 m deep, also packed with charcoal and salt |
| **Strip / rod earthing** | strips or rods buried in trenches — used in rocky soil |

**Why charcoal and salt:** they **retain moisture and lower the soil resistivity**, which is
what keeps the earth resistance low. The target is typically **below 1 Ω for a substation
and below 5 Ω for a domestic installation** — a high-resistance earth cannot pass enough
fault current to trip the breaker, which makes the whole arrangement useless.

**Earthing vs grounding vs bonding** is the terminology question: *earthing* and *grounding*
mean the same thing (British and American usage), while **bonding** means joining all metal
parts together so they sit at the **same potential**, whether or not they are earthed.

**Shock protection in order of effectiveness:** proper **earthing**, an **RCCB/ELCB** (trips
on a **30 mA** imbalance, fast enough to prevent fibrillation), **double insulation**, and
correct **fuse/MCB** ratings. The severity of a shock depends on the **current through the
body, not the voltage** — roughly **1 mA** is perceptible, **10-16 mA** causes "let-go"
failure where the victim cannot release the conductor, and **above ~50 mA** risks
**ventricular fibrillation**. The standard wire colours are **green/yellow for earth**,
**blue for neutral**, **brown or red for live**.

### Types of earthing
**By what is earthed**
| Type | What is connected to earth | Note |
|---|---|---|
| **Equipment earthing** | metal body/casing of appliances | protects people from shock; most common in homes |
| **System / neutral earthing** | neutral of the supply (star point of transformer/generator) | stabilises voltage, helps protective devices work |

**By electrode (method)**
| Type | Method | Notes |
|---|---|---|
| **Pipe earthing** | galvanized-steel perforated pipe buried vertically | cheap, most common; water poured to keep soil moist |
| **Plate earthing** | copper or galvanized-iron plate buried vertically at depth (about 3 m) | size/depth chosen using soil resistivity |
| **Strip / wire earthing** | long metal strip buried horizontally in a trench | good where soil is rocky or space is limited; industry, transmission lines |
| **Rod earthing** | copper-bonded rod driven into ground | common for modern buildings, with a chemical/bentonite backfill (not from GfG) |
| **Mesh / grid earthing** | network of buried conductors | substations; keeps touch and step voltage low (not from GfG) |

### Components of an earthing system
- **Earthing electrode** - the metal part in the soil (pipe, plate, rod, strip).
- **Earthing conductor** - copper/aluminium wire joining equipment to the electrode.
- **Bonding** - joins all metal parts so they stay at the same potential (no sparks between them).
- **Earth pit / inspection chamber** - lets you test and water the electrode.

### Installation and testing (maintenance)
- Place electrodes at the specified depth, connect all non-current-carrying parts, and ensure continuous fault-current path.
- In a 3-pin plug: **Live**, **Neutral** and **Earth** pins - the earth pin is longer and connects to the metal body.
- **Soil resistivity test** - check soil moisture and chemistry before and after installation.
- **Fall-of-potential test** - measures earth resistance: pass a known current and measure the voltage drop. Good earth resistance is generally **a few ohms or less** (commonly under 5 ohm for buildings, under 1 ohm for big substations) (not from GfG, check local code).
- **Visual inspection** for corrosion and loose joints; corrosion-resistant materials extend life.

### Worked example (voltage on a faulty body)
- Earth resistance Re = 5 Ω, fault current to earth If = 10 A → body potential = If × Re = **50 V** (still high - this is why a fuse/RCD must trip quickly and why low Re matters).
- Same fault with Re = 1 Ω → only **10 V**. Lower earth resistance = safer.
- With no earth at all, the casing floats at **220 V** and a person touching it could receive a lethal shock.

### Electric shock basics (related)
- Dangerous effects depend on **current** through the body, not voltage alone: about **1 mA** is just felt, **5-10 mA** gives the "let-go" limit, **above ~15 mA** causes muscle convulsions, **above ~50 mA** may be fatal (ventricular fibrillation) (not from GfG, approximate).
- Body resistance changes: dry skin is high (about 100 kΩ), wet skin much lower, so wet hands are very dangerous.
- **RCD / ELCB / GFCI** trips at about **30 mA** leakage and gives extra protection beyond earthing.
- First aid: switch off supply first, never touch the victim directly, use dry insulator, then CPR if not breathing.

### Earthing vs neutral (common exam confusion)
| Aspect | Earth wire | Neutral wire |
|---|---|---|
| Normal current | none (only during a fault) | carries the normal return current |
| Purpose | safety - drains fault current | completes the circuit |
| Connected to | metal body / earth electrode | transformer star point, switches off with the phase in double-pole breakers |
| Colour (Bangladesh/IEC) | green/yellow | blue (older: black) (not from GfG) |

### Earthing vs grounding vs bonding
- In British/Asian usage **earthing** = connecting to the ground; in American usage **grounding** is the same thing.
- **Bonding** only joins metal parts to each other so they stay at equal potential; it may or may not connect to ground.

### Applications
- Lightning protection (down conductor to earth), surge protection, noise reduction in audio/data cables, static-charge control (fuel stations), medical facilities (potential equalisation), earth-fault current path in transformers and substations, safety of computer/server rooms.

### Advantages / disadvantages
- **Advantages**: prevents shocks and fires from leakage, protects equipment from surges and lightning, reduces electrical noise, keeps metal parts at safe potential.
- **Disadvantages**: electrodes corrode and resistance rises with time, poor installation gives a false sense of safety, needs regular testing, installation and maintenance are costly, expertise needed in design.

### Common exam traps & quick MCQ facts
- Earthing connects metal parts to the earth via **low resistance**; the earth wire does not carry current in normal conditions.
- Pipe earthing: galvanized-steel perforated pipe, vertical, economical. Plate earthing: copper or iron plate. Strip earthing: horizontal strip.
- Neutral earthing is also called **system earthing**; used in star-connected systems.
- Equipment earthing = metal casings; protects people.
- The **earth pin** of a 3-pin plug is the longest and thickest.
- Earthing helps the fuse/MCB blow when a fault occurs.
- Fall-of-potential test measures earth resistance; soil moisture lowers resistance.
- Lower earth resistance = better earthing.
- Earth wire colour: green-yellow in IEC (not from GfG).
- Pipe/plate earth resistance is reduced by adding salt and charcoal layers around the electrode (not from GfG).
- ELCB/RCD trips at about 30 mA leakage (not from GfG).
- Earthing does not stop shock alone - protective devices (fuse, MCB, RCD) must also operate.

### How to answer the previous questions
- This topic has no direct past question, so be ready for: **"What is earthing? Why needed?"** (definition + 4-step protection + low-resistance path), **"Types of earthing"** (pipe/plate/strip; neutral vs equipment), **"Earth vs neutral"** (use the table), **"Fall-of-potential/soil test"**, and **"Which wire is the longest pin?"** (earth). For numeric ones use V = I × Re.

*Source (GfG): Earthing - Types, Components, Testing and Maintenance — https://www.geeksforgeeks.org/electrical-engineering/earthing/ ; shock-current thresholds, rod/mesh earthing, colour codes and resistance limits not from GfG*

## Battery Types & Charging (0, 0)

**Why it may come in exams:** batteries appear across many chapters (UPS/inverter, embedded systems, IoT devices) and basic chemistry-of-batteries questions are a common general-electrical exam pattern.

### What is a battery? (simple idea first)
- A **cell** is one electrochemical unit. A **battery** is one or more cells joined together (series to raise voltage, parallel to raise current/capacity).
- It makes electricity from a **redox (chemical) reaction** between two electrodes in an **electrolyte**. Analogy: a water tank on a roof - stored chemical energy pushes electrons out when you open the tap (close the circuit).
- **Anode** (negative terminal in discharge) loses electrons (oxidation). **Cathode** (positive terminal in discharge) gains electrons (reduction). **Electrolyte** lets ions move between them so charge stays balanced.
- Example (Daniell cell): Anode Zn → Zn²⁺ + 2e⁻; Cathode Cu²⁺ + 2e⁻ → Cu; electrolytes ZnSO₄ and CuSO₄.

### How a battery works (steps)
1. Connect a load across the terminals.
2. Electrons flow from the anode through the external circuit to the cathode (this is the current).
3. Ions move inside the electrolyte to complete the loop.
4. Reactants slowly get used up, so voltage drops. A primary cell is then "dead"; a secondary cell can be **recharged** by forcing current backward, reversing the reaction.

| | **Primary cell** | **Secondary cell** |
|---|---|---|
| Rechargeable | **no** — the chemical reaction is **irreversible** | **yes** — the reaction is **reversible** |
| Examples | dry cell (Zn-C), **alkaline**, lithium coin cells | **lead-acid, Li-ion, NiCd, NiMH** |
| Internal resistance | **high** | **low**, so it can deliver large currents |
| Use | low-drain, occasional — remotes, clocks | phones, vehicles, **UPS and backup** |

| Type | Cell voltage | Strengths | Weaknesses |
|---|---|---|---|
| **Lead-acid** | **2 V** per cell (so a car battery is **6 cells = 12 V**) | **cheap**, delivers very high surge current | **heavy**, low energy density, needs ventilation |
| **Li-ion** | **3.6-3.7 V** | **highest energy density**, light, **no memory effect**, slow self-discharge | costly, degrades with age, **fire risk if damaged or overcharged** — needs a **BMS** |
| **NiCd** | **1.2 V** | tough, works in cold, many cycles | **memory effect**, and **cadmium is toxic** |
| **NiMH** | **1.2 V** | more capacity than NiCd, less toxic | higher self-discharge |

**Terms that get asked.** **Capacity in Ah** — a 100 Ah battery can in principle supply 5 A
for 20 hours. **C-rate** — charging at 0.5C means at half the capacity figure in amps.
**Depth of discharge (DoD)** — how far it is drained; **lead-acid life shortens sharply
beyond about 50% DoD**, while Li-ion tolerates much deeper cycling. **Memory effect** — the
NiCd fault where repeated partial discharges make the cell "forget" its full capacity.

**Charging stages for lead-acid** are **bulk (constant current) → absorption (constant
voltage) → float (maintenance)**; Li-ion uses the same **CC-CV** idea. **Overcharging a
lead-acid cell electrolyses the water and releases hydrogen**, which is why battery rooms
must be ventilated; overcharging Li-ion risks **thermal runaway**, which is why its BMS is
not optional. **VRLA/SMF** batteries are the sealed, maintenance-free lead-acid type used in
UPS and telecom plants.

### Key battery terms
| Term | Meaning |
|---|---|
| Voltage | potential difference between terminals |
| Capacity | charge stored, in **Ah** or **mAh** |
| Energy | Wh = V × Ah |
| Energy density | energy per unit weight (Wh/kg) or volume (Wh/L) |
| C-rate | charging/discharging current relative to capacity (1C = capacity in A) |
| Cycle life | number of charge-discharge cycles before capacity falls (e.g. to 80%) |
| Self-discharge | loss of charge when not in use |
| Depth of discharge (DoD) | % of capacity used |
| Internal resistance | causes voltage drop and heating under load |

### Primary vs secondary cells
| Aspect | Primary (non-rechargeable) | Secondary (rechargeable) |
|---|---|---|
| Reuse | single use | many cycles |
| Examples | zinc-carbon, alkaline, lithium coin, Daniell cell, atomic battery, Al-air | lead-acid, Li-ion, NiCd, NiMH, Ni-Fe, sodium-ion |
| Typical voltage | about 1.5 V | Li-ion 3.6-3.7 V, NiCd/NiMH 1.2 V, lead-acid 2 V (2.1 V) per cell |
| Capacity | lower | higher, suits high drain |
| Cost | lower at first | higher at first, cheaper long-term |
| Maintenance | none | needs proper charging |
| Uses | remotes, clocks, toys, hearing aids, emergency lights, space probes | phones, laptops, EVs, UPS, solar storage |

### Common secondary batteries
| Battery | Voltage/cell | Electrodes / electrolyte | Notes |
|---|---|---|---|
| **Lead-acid** | 2.1 V (nominal 2 V) | Pb (negative), PbO₂ (positive), dilute H₂SO₄ | invented 1859 by Gaston Plante; cheap, heavy, high surge current - cars, UPS, inverters |
| **Nickel-Cadmium (NiCd)** | 1.2 V | Ni oxide-hydroxide / Cd, KOH | about 2000 cycles; memory effect; cadmium is toxic |
| **Nickel-Metal Hydride (NiMH)** | 1.2 V | NiOOH / metal hydride | higher capacity than NiCd, less toxic (not from GfG) |
| **Nickel-Iron (Ni-Fe)** | 1.2 V | Ni / Fe | very long life - railways, forklifts, mines |
| **Lithium-ion** | 3.6-3.7 V | graphite anode, lithium metal-oxide cathode, lithium salt electrolyte | highest energy density, no memory effect, slow self-discharge; phones, laptops, EVs |
| **Sodium-ion** | about 3 V (not from GfG) | sodium as charge carrier | cheaper alternative, newer |

### Lead-acid battery reactions (a favourite)
- Discharge: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O. Both plates become lead sulphate, acid gets weaker, electrolyte density falls.
- Charge: reverse reaction; acid strength and density rise. Charging produces hydrogen gas - ventilation needed (not from GfG).
- A 12 V car battery has **6 cells × 2 V** in series. A fully charged cell reads about 2.1-2.2 V, specific gravity about 1.28 (not from GfG).

### Charging methods
| Method | How | Note |
|---|---|---|
| **Constant current (CC)** | fixed current; voltage adjusts | simple; risk of overcharge if not stopped |
| **Constant voltage (CV)** | fixed voltage per cell; current is high at first and falls as battery fills | gentle ending |
| **CC-CV (two-stage)** | CC until a voltage limit, then CV until current tapers | standard for **Li-ion** |
| **Trickle / float** | tiny current to cancel self-discharge | UPS lead-acid batteries |
| **Fast charging** | high current | heats the battery, shortens life |

- Overcharging Li-ion is dangerous (heat, fire) so a **BMS (battery management system)** protects against overcharge, deep discharge, over-current and imbalance (not from GfG).
- Never deep-discharge lead-acid: **sulphation** (hard PbSO₄ crystals) permanently reduces capacity.

### Worked examples
1. **Energy.** 12 V, 100 Ah battery stores 12 × 100 = **1200 Wh (1.2 kWh)**.
2. **Backup time.** A 12 V 100 Ah battery supplies a 120 W load: current = 120/12 = 10 A, ideal time = 100/10 = **10 h**. In practice only 50% DoD is used for lead-acid, so about **5 h**, and inverter losses reduce it further.
3. **Series/parallel.** Four 1.5 V cells in series = **6 V**, same capacity. Four in parallel = **1.5 V**, four times the capacity (current).
4. **Charging time.** 60 Ah battery charged at 6 A: ideal time = 60/6 = **10 h**; with ~80% charge efficiency about **12.5 h**.

### Advantages / disadvantages
- **Primary cells**: ready to use, long shelf life, low self-discharge, wide temperature range; but cannot be recharged, limited capacity, heavy-metal pollution, repeated replacement cost.
- **Secondary cells**: reusable, cost-effective long term, higher capacity, less waste; but charging time, finite cycles, higher initial price, a little lower voltage than primary cells.

### Common exam traps & quick MCQ facts
- Anode loses electrons (oxidation); cathode gains electrons (reduction) - in a galvanic cell/battery during discharge.
- Primary = non-rechargeable; secondary = rechargeable.
- Lead-acid: 2.1 V per cell, electrolyte dilute sulphuric acid, invented 1859 (Gaston Plante).
- Li-ion: 3.7 V nominal, highest energy density, no memory effect.
- NiCd: 1.2 V, memory effect, toxic cadmium.
- Capacity unit: Ah/mAh; energy unit: Wh.
- Cells in series add voltage; in parallel add capacity.
- Alkaline cell electrolyte: KOH (potassium hydroxide); pH above 7.
- Atomic (nuclear) battery uses radioactive decay - spacecraft, pacemakers.
- UPS and inverter use lead-acid (VRLA) batteries; most phones use Li-ion/Li-polymer.
- A dry cell (Leclanche) is a primary cell; Daniell cell = Zn and Cu.
- Lead-acid discharge: acid density falls, both plates become PbSO₄.

### How to answer the previous questions
- No past questions are recorded, so prepare patterns: **"Primary vs secondary battery"** (use the table), **"Name the parts and working of a battery"** (anode/cathode/electrolyte + 4 steps), **"Lead-acid reaction and charging"** (reactions + CC-CV), **"Which battery in phone/UPS/EV?"** (Li-ion / lead-acid / Li-ion), and numeric **"battery backup time"** (use Wh = V × Ah ÷ load, apply DoD).

*Source (GfG): Types of Battery, What is Battery and its Types — https://www.geeksforgeeks.org/battery-types/ , https://www.geeksforgeeks.org/what-is-a-battery-and-its-types/ ; lead-acid reactions, BMS, backup-time examples and NiMH/sodium-ion voltage not from GfG*

## DC Motor Types, Starters & Speed Control (0, 0)

**Why it may come in exams:** DC motors and their starters are a standard electrical-machines topic, and a natural extension of the Transformers & Machines topic already asked about in past papers.

### What is a DC motor? (simple idea first)
- A **DC motor** converts **DC electrical energy into mechanical rotation**.
- Principle: a current-carrying conductor in a magnetic field feels a force (**F = B I L sin θ**). Direction is given by **Fleming's left-hand rule** (First finger = Field, seCond finger = Current, thuMb = Motion). A generator uses the right-hand rule.
- Analogy: two magnets pushing on each other keep a wheel turning; the commutator keeps flipping the current so the push is always in the same direction.

### Main parts
| Part | Job |
|---|---|
| **Yoke (frame)** | outer body, carries magnetic flux, protects the machine |
| **Field poles and winding (stator)** | produce the main magnetic field |
| **Armature (rotor)** | laminated silicon-steel core (0.3-0.5 mm laminations) with conductors; produces torque |
| **Commutator** | copper segments that reverse the armature current every half turn, giving unidirectional torque |
| **Brushes** | graphite blocks that carry current between the fixed supply and the rotating commutator |
| **Bearings / end plates** | support the shaft and enclose the motor |

### Key equations (all symbols explained)
- **Voltage equation:** V = Eb + Ia·Ra. (V = supply voltage, Eb = back EMF, Ia = armature current, Ra = armature resistance.)
- **Back EMF:** Eb = (P Φ Z N)/(60 A). (P = poles, Φ = flux per pole in Wb, Z = total conductors, N = rpm, A = parallel paths: A = P for lap, A = 2 for wave winding.)
- **Speed:** N ∝ Eb/Φ, so N = K·Eb/Φ.
- **Torque:** T = 0.159 (P Z/A) Φ Ia N·m, so **T ∝ Φ·Ia**.
- **Mechanical power developed:** Pm = Eb·Ia = T·ω.
- **Efficiency** η = output/input; input = V·I (line current).
- **Starting current** (Eb = 0): Ia(start) = V/Ra - very large because Ra is tiny.

### Types of DC motors (by field-winding connection)
| Type | Field winding | Key trait | Uses |
|---|---|---|---|
| **Series** | in **series** with armature (few thick turns) | very high starting torque, T ∝ Ia²; speed falls sharply with load; **never start with no load - runs away** | trains, trams, cranes, hoists, electric traction |
| **Shunt** | in **parallel** (many thin turns) | nearly **constant speed** (1-5% drop), moderate starting torque | lathes, fans, pumps, machine tools |
| **Compound - cumulative** | both series + shunt, fluxes add | high starting torque and fairly steady speed | rolling mills, presses, elevators |
| **Compound - differential** | fluxes oppose | poor starting torque; rarely used | - |
| **Separately excited** | field from separate source | best speed control | Ward-Leonard systems |
| **PMDC** | permanent magnet | simple, small, no field loss | toys, small appliances, wipers |

| Type | Field winding | Starting torque | Speed behaviour | Used for |
|---|---|---|---|---|
| **Series** | **in series** with the armature | **very high** | **varies greatly** with load; **must never be started off-load — it will run away and destroy itself** | traction, cranes, hoists, starter motors |
| **Shunt** | **in parallel** with the armature | moderate | **almost constant** | lathes, fans, pumps, conveyors |
| **Compound** | **both** series and shunt | **high** | reasonably steady | presses, lifts, rolling mills |
| **Separately excited** | from its **own supply** | controllable | **very precisely controllable** | industrial drives needing accurate speed |
| **PMDC** | a **permanent magnet**, no field winding | moderate | linear | toys, car accessories, small robotics |

**Why a series motor must never run unloaded** is the classic question: its **speed is
inversely related to the flux, and its flux is produced by the load current itself**. Remove
the load and the current collapses, the flux collapses, and the speed rises without limit
until the armature flies apart. The same relationship is why it develops enormous torque at
standstill — exactly what a train or a crane needs.

**The governing relations:** back EMF **E_b = (ΦZNP)/(60A)**, terminal voltage
**V = E_b + I_a R_a**, torque **T ∝ Φ × I_a**, and speed **N ∝ E_b / Φ**.

**The three speed-control methods follow from N ∝ E_b/Φ:** **flux control** (weaken the
field to go **above** rated speed), **armature/rheostatic control** (drop voltage across a
series resistance to go **below** rated speed — simple but wasteful) and **voltage control**
(vary the supply, as a **Ward-Leonard** set or a modern chopper does — efficient and smooth).

**Why a starter is needed:** at standstill there is **no back EMF**, so by V = E_b + I_aR_a
the starting current is limited only by the **very small armature resistance** and would be
enormous. A **3-point or 4-point starter** inserts resistance at start and cuts it out as the
motor speeds up and generates its own back EMF.

### Characteristic comparison
| Quantity | Series | Shunt | Compound |
|---|---|---|---|
| Starting torque | highest | medium | high |
| No-load speed | dangerously high | steady | steady (limited) |
| Speed regulation | poor | very good | moderate |
| Speed control | difficult | easy | moderate |

### Why a starter is needed
- At standstill **Eb = 0**, so Ia = V/Ra. Example: V = 220 V, Ra = 0.5 Ω → Ia = **440 A**, many times full-load current - it would burn the armature and damage the commutator/supply.
- A **starter** adds resistance **Rst** in series with the armature at start: Ia = V/(Ra + Rst). As the motor speeds up Eb rises and the resistance is cut out step by step. At full speed all of it is removed (RUN position).
- Example: to limit starting current to 30 A on 220 V with Ra = 0.5 Ω: Ra + Rst = 220/30 = 7.33 Ω → **Rst = 6.83 Ω**.

### 3-point starter
- Terminals **L** (line), **A** (armature), **F** (field). Parts: variable starting resistance with studs (OFF, 1, 2, ... RUN), handle (lever) with spring, **no-volt coil (NVC)**, **overload release (OLR)**, soft-iron keeper, brass **arc** that connects the NVC/field to supply while the handle moves.
- Working: move handle from OFF to stud 1 → Ia = V/(Ra + Rst). Move step by step to RUN; the NVC electromagnet holds the handle on the keeper.
- **No-volt release:** if supply fails, the NVC loses magnetism and the spring returns the handle to OFF, so the motor does not restart suddenly at full voltage when power returns. It also protects against **open-circuit of the shunt field**.
- **Overload release:** current flows through the OLR electromagnet; if it exceeds the limit the armature of OLR lifts and **short-circuits the NVC**, so the handle returns to OFF.
- Weakness: the NVC is in series with the field, so when the field rheostat reduces the field current for high speed, the NVC may lose its holding force and drop the handle.

### 4-point starter
- Has a 4th terminal **N**: the NVC is connected **independently of the field circuit** across the supply, so changing the field-rheostat setting does not affect the NVC. So a 4-point starter suits motors needing **wide speed control by field weakening**.

| Feature | 3-point | 4-point |
|---|---|---|
| Terminals | L, A, F | L, A, F + N (4th for NVC) |
| NVC | in series with field | separate shunt circuit |
| Speed range by field control | limited | large |
| Cost / size | lower | higher |
| Best for | constant-speed shunt and compound motors | variable-speed shunt motors |

### Speed control of DC motors (from N ∝ Eb/Φ)
| Method | Idea | Applies to |
|---|---|---|
| **Flux (field) control** | rheostat in series with shunt field - weaker flux → **higher** speed (above base speed) | shunt |
| **Armature (rheostat) control** | resistance in series with armature - **lower** speed (below base), wasteful | shunt, series |
| **Armature voltage control** | vary armature voltage (e.g. **Ward-Leonard**, thyristor/chopper) - smooth speed from zero to base | separately excited, shunt |
| **Field diverter / tapped field / series-parallel** | adjust series field strength | series (traction) |

- Note the trick: **weaker flux → higher speed** (N ∝ 1/Φ); but torque falls as T ∝ Φ·Ia.
- Modern drives use **PWM choppers / thyristor converters** for efficient control (not from GfG).

### Worked examples
1. **Back EMF (from GfG).** P = 4, Φ = 0.02 Wb, Z = 400, A = 2, N = 600 rpm → Eb = (4 × 0.02 × 400 × 600)/(60 × 2) = **160 V**.
2. **Torque (from GfG).** P = 4, Φ = 0.02 Wb, Z = 300, A = 2, Ia = 10 A → T = 0.159 × 4 × 0.02 × 300/2 × 10 = **19.08 N·m**.
3. **Armature current.** V = 220 V, Eb = 200 V, Ra = 0.5 Ω → Ia = (220 − 200)/0.5 = **40 A**; input power to armature = 220 × 40 = 8800 W; mechanical power = Eb·Ia = 200 × 40 = **8000 W**; copper loss = Ia²Ra = **800 W**.
4. **Speed change.** Weaken the flux by 10% with Eb about constant: N2 = N1 × Φ1/Φ2 = N1/0.9 = **1.11 N1** (11% faster).
5. **Force on conductor (from GfG).** B = 0.8 T, I = 3 A, L = 0.5 m, θ = 90° → F = 0.8 × 3 × 0.5 = **1.2 N**.

### Advantages / disadvantages
- **Series motor**: huge starting torque; but dangerous overspeed at no load, must be geared/coupled to a load.
- **Shunt motor**: steady speed and easy control; but lower starting torque.
- **DC motors overall**: excellent speed control and torque; but **commutator and brushes need maintenance**, sparking, higher cost than induction motors, not for explosive areas.

### Common exam traps & quick MCQ facts
- Back EMF is zero at start, so starting current is very high - hence the **starter**.
- Eb = V − Ia·Ra; motor develops mechanical power Eb·Ia.
- **Series motor** = highest starting torque; must not run unloaded.
- **Shunt motor** = nearly constant speed.
- Fleming's **left-hand** rule for motor; **right-hand** rule for generator.
- N ∝ Eb/Φ; T ∝ Φ·Ia; for series motor T ∝ Ia²; for shunt motor T ∝ Ia.
- 3-point starter: terminals L, A, F; 4-point has an extra terminal for NVC.
- **NVC (no-volt release)** returns the handle to OFF on supply failure; **OLR** protects against overload.
- Starter handle in the **RUN** position has all starting resistance cut out.
- Commutator converts AC inside the armature into DC output in a generator and reverses current in a motor.
- Weaken the field of a shunt motor and speed **rises** (field loss with open shunt field can cause dangerous overspeed).
- Ward-Leonard method gives smooth wide-range speed control.
- Lap winding A = P; wave winding A = 2.
- 3-point starter is used for shunt and compound motors.

### How to answer the previous questions
- No past questions are recorded for this topic. Expect: **"Types of DC motor and uses"** (table), **"Why a starter?"** (Eb = 0 → Ia = V/Ra, example 220 V/0.5 Ω = 440 A), **"3-point vs 4-point starter"** (table), **"Functions of NVC and OLR"**, **"Speed control methods"** and numeric **back-EMF / torque / armature-current** problems (examples 1-3).

*Source (GfG): DC Motor, 3 Point Starter — https://www.geeksforgeeks.org/electrical-engineering/dc-motor/ , https://www.geeksforgeeks.org/electrical-engineering/3-point-starter/ ; no GfG page found for speed-control methods, series/shunt characteristics, starting resistance example, lap/wave and Ward-Leonard (marked not from GfG)*

## Power Factor Correction & Improvement Methods (0, 0)

**Why it may come in exams:** this directly extends the AC Circuits & Power Analysis topic (power factor definition already asked) into its practical fix, a common follow-up exam angle.

### What is power factor? (quick recap)
- **Power factor (PF) = cos φ = real power P (kW) ÷ apparent power S (kVA).** φ is the angle between voltage and current. Range: 0 to 1 (ideal = 1, "unity").
- Power triangle: **S² = P² + Q²**; P = S cos φ; Q = S sin φ = P tan φ.
- Most factory loads (induction motors, transformers, arc furnaces, discharge lamps) are **inductive**, so current **lags** voltage and PF is **lagging**.

### Why is low power factor bad?
- Real power P = V I cos φ → **I = P/(V cos φ)**. For the same useful power, a low PF means **more current**.
- More current causes: larger **I²R copper loss**, bigger **voltage drop** (poor voltage regulation), thicker cables, and larger generators/transformers (rated in kVA = kW/cos φ).
- Utilities often charge a **penalty** for PF below about 0.85-0.95 and give a rebate for high PF.
- Analogy: a beer mug with foam - you pay for the whole mug (kVA) but only drink the beer (kW). The foam is reactive power (kVAR).

### Causes of low power factor
- Lightly loaded induction motors (they still draw magnetising current).
- Industrial heating furnaces (arc/induction), arc lamps and discharge lamps (tube lights without capacitors).
- Variable loads causing magnetising-current changes.

**Power factor = cos φ = Real power (kW) ÷ Apparent power (kVA)** — the fraction of the
current drawn that is actually doing useful work.

| | |
|---|---|
| **Why it is low** | **inductive loads** — induction motors, transformers, fluorescent chokes, welding sets — draw a **lagging** reactive current |
| **Why it matters** | for the same real power, a low PF means **more current**, hence **higher I²R losses**, **larger cables and transformers**, **greater voltage drop**, and a **utility penalty** on the bill |
| **The fix** | connect a **capacitor bank in parallel** with the load |
| **Why that works** | a capacitor draws a **leading** reactive current, which **cancels the motor's lagging reactive current**, so the reactive power circulates locally between capacitor and motor **instead of being drawn from the supply** |

**Note what correction does and does not change: the real power (kW) stays exactly the
same** — what falls is the **reactive power (kVAR)** and therefore the **apparent power
(kVA) and the line current**.

**The calculation**, which is the standard numerical:

> **kVAR required = P × (tan φ₁ − tan φ₂)**

where φ₁ is the original angle and φ₂ the target. For example, 100 kW at **PF 0.7**
(φ₁ ≈ 45.6°) corrected to **PF 0.95** (φ₂ ≈ 18.2°) needs
**100 × (1.02 − 0.33) ≈ 69 kVAR**.

**Methods:** **static capacitor banks** (commonest, cheap, maintenance-free, switched in
steps by an **APFC** relay as the load varies), **synchronous condensers** (an over-excited
synchronous motor running on no load — used at large substations, giving smooth control) and
**phase advancers** for induction motors.

**Do not over-correct.** Pushing past unity makes the system **leading**, which causes
**over-voltage** and can be as costly as a lagging PF; **0.95 lagging** is the usual target.

### How improvement works
- The inductive load needs lagging reactive power Q. A **capacitor** (leading current, 90° ahead of voltage) supplies Q **locally**, so the supply does not have to carry it. **Real power P stays the same; only Q and S fall.**

### Methods of power factor improvement
| Method | How it works | Pros | Cons |
|---|---|---|---|
| **Static capacitor (capacitor bank)** | connected in parallel with the load; supplies leading current | low loss, no moving parts, little maintenance, light, no foundation | life about 8-10 years, switching surges, damaged by over-voltage, repair cost |
| **Synchronous condenser** | over-excited synchronous motor running at **no load**; acts like a variable capacitor, DC excitation controls PF from lagging to leading | long life, reliable, no harmonics, smooth adjustment | high cost, not self-starting (needs a starting device), noisy |
| **Phase advancer** | AC exciter on the shaft of an induction motor, supplies rotor excitation at slip frequency | good where synchronous motors cannot be used | uneconomical below about 150 kW (200 HP) |

- Capacitors may be fixed at the load, or as an **automatic power factor correction (APFC) panel** that switches banks in steps to follow the load (not from GfG).

### Formula to find the capacitor size
- Load P (kW) with PF cos φ1, to be raised to cos φ2:
  **Qc (kVAR) = P (tan φ1 − tan φ2)**
- Capacitance per phase (single-phase view): Qc = V² ω C → **C = Qc/(2π f V²)**.

### Worked examples
1. **Apparent power fall (from GfG).** Factory load 500 kW. At PF 0.85: S1 = 500/0.85 = **588.24 kVA**. At PF 0.95: S2 = 500/0.95 = **526.32 kVA**. The kVA drops by **61.9 kVA (10.5%)**, so the same transformer can carry more load and the demand charge falls. (GfG then prices this at Rs 9.60 per unit and finds about Rs 594 saving per month; billing details differ by utility.)
2. **Capacitor needed (same load).** φ1 = cos⁻¹0.85 = 31.79°, tan = 0.6197; φ2 = cos⁻¹0.95 = 18.19°, tan = 0.3287. Qc = 500 × (0.6197 − 0.3287) = **145.5 kVAR**.
3. **Capacitor in farads.** Single-phase, 230 V, 50 Hz, Qc = 5 kVAR: C = 5000/(2π × 50 × 230²) = 5000/16 619 000 ≈ **301 μF**.
4. **Current reduction.** 10 kW single-phase load at 230 V. PF 0.7: I = 10000/(230 × 0.7) = **62.1 A**. PF 0.95: I = 10000/(230 × 0.95) = **45.8 A**. Current falls by 26%, so I²R loss falls by about **46%** (ratio (45.8/62.1)² = 0.544).
5. **Find PF from P and Q.** P = 80 kW, Q = 60 kVAR → S = 100 kVA, PF = **0.8 lagging**.

### Over-correction
- Adding too much capacitance makes the net load **capacitive** (leading PF). This can cause **over-voltage**, resonance with the supply inductance and extra losses. Aim for 0.95-0.98, not above 1.
- At **no load** capacitors should be disconnected (or APFC switches them off) to avoid leading PF and voltage rise.

### Advantages / disadvantages of PF improvement
- **Advantages**: lower electricity bills, less I²R loss, better voltage regulation, smaller conductors/transformers/switchgear for the same kW, extra capacity in existing equipment.
- **Disadvantages**: capital cost, maintenance of capacitor banks, over-correction risk, harmonic resonance risk, inrush current when switching.

### Common exam traps & quick MCQ facts
- Low power factor means higher current, not higher real power.
- PF is improved by **adding capacitors in parallel** with an inductive load.
- Capacitor current **leads** voltage by 90°.
- Synchronous motor, **over-excited** and at no-load = **synchronous condenser** (leading PF).
- Phase advancer is used with **induction motors** only.
- kVA = kW/cos φ; bigger machines are needed at low PF.
- Industrial inductive loads give a **lagging** PF.
- Power factor improvement does not change real power (kW); it reduces kVAR and kVA.
- Capacitor bank life about 8-10 years; synchronous condenser lasts longer but costs more.
- Qc = P (tan φ1 − tan φ2).
- Over-correction causes a leading PF and voltage rise.
- Phase advancer is uneconomical below ~150 kW.
- Utilities penalise PF below the set limit (often 0.85-0.9; not from GfG, differs by country).

### How to answer the previous questions
- No past questions are recorded for this topic itself. Related past questions are: **"What is power factor?"** (see the AC Circuits topic) and the AC power problem there. Be ready for **"Why improve PF? List methods"** (low current, losses, three methods with pros/cons), **"Capacitor needed to raise PF from x to y"** (Qc = P(tan φ1 − tan φ2), example 2) and **"Advantages and disadvantages of the three methods"** (table).

*Source (GfG): Power Factor Improvement - Definition, Derivations and Methods — https://www.geeksforgeeks.org/electrical-engineering/power-factor-improvement/ ; Qc formula worked examples 2-5 and APFC details not from GfG*

## Filters (Passive & Active, LPF/HPF/BPF/BSF) (0, 0)

**Why it may come in exams:** filters connect directly to two already-tested topics (Op-Amp and Passive Components: R, L, C), making them a natural "next" exam question once those basics are known.

### What is a filter circuit? (simple idea first)
- A **filter** lets some **frequencies** of a signal pass and blocks (attenuates) others. Analogy: a tea strainer - water (wanted) passes, tea leaves (unwanted) stay.
- It uses the fact that **XL = 2πfL rises** with frequency and **XC = 1/(2πfC) falls** with frequency, so L and C treat low and high frequencies differently.
- Why needed: remove **noise**, smooth **power-supply ripple**, shape audio (bass/treble), select a radio station, stop **aliasing** before an ADC.

| Filter | Passes | Blocks | Simplest RC form | Typical use |
|---|---|---|---|---|
| **Low-pass (LPF)** | **below** f_c | above f_c | output taken **across C** | smoothing a rectifier, anti-aliasing before an ADC, bass |
| **High-pass (HPF)** | **above** f_c | below f_c | output taken **across R** | blocking DC, coupling between amplifier stages, treble |
| **Band-pass (BPF)** | a **range** between f₁ and f₂ | everything outside | LPF **+** HPF in series, or an RLC tuned circuit | radio tuning, selecting one channel |
| **Band-stop / notch** | everything outside | a **narrow range** | LPF **+** HPF in parallel | removing **50 Hz mains hum** |

**Cut-off frequency for a simple RC filter: f_c = 1 / (2πRC)** — the point where the output
has fallen to **70.7% of the input (−3 dB)**, i.e. where **half the power** is left. For an
RL filter, **f_c = R / (2πL)**.

**Why the component choice gives the behaviour** is the understanding question, and it comes
straight from reactance. **X_C = 1/(2πfC) falls as frequency rises**, so a capacitor across
the output **shorts high frequencies to ground** — a low-pass. Put the capacitor in series
instead and it **blocks the low frequencies** from getting through — a high-pass. Inductors
behave the opposite way, since **X_L rises with frequency**.

| | **Passive filter** | **Active filter** |
|---|---|---|
| Built from | **R, L, C only** | R, C **plus an op-amp** |
| Power supply | **not needed** | **required** |
| Gain | **≤ 1** — it always attenuates | **can amplify** |
| Inductors | often needed — bulky and lossy at low frequency | **avoided entirely** |
| Best at | **high frequencies**, high power | **low frequencies**, signal processing |

A filter's sharpness is its **order** — a first-order filter rolls off at **20 dB/decade**, a
second-order at 40, and so on; the named response shapes are **Butterworth** (flattest
passband), **Chebyshev** (sharper, with ripple) and **Bessel** (best phase behaviour).

### Four basic filter types
| Filter | Passes | Blocks | Key parameters |
|---|---|---|---|
| **Low-Pass (LPF)** | below cutoff fc | above fc | fc, roll-off (dB/decade) |
| **High-Pass (HPF)** | above fc | below fc | fc, roll-off |
| **Band-Pass (BPF)** | between f_low and f_high | outside the band | centre frequency, bandwidth BW = f_high − f_low |
| **Band-Stop / Notch (BSF)** | all except a narrow band | the band (e.g. 50 Hz hum) | centre frequency, BW |

- **Cutoff frequency fc** = frequency where output power falls to half, i.e. **−3 dB** point; output voltage = **0.707** of the maximum.
- **Centre frequency** of a band filter = √(f_low × f_high) (geometric mean).
- **Roll-off:** first-order filter = **20 dB/decade (6 dB/octave)**; each added order adds another 20 dB/decade (not from GfG).
- **Order** = number of reactive parts (L or C); higher order gives a sharper cut but more phase shift and more parts.
- **Q factor** of a band-pass filter = f_centre / BW. High Q = narrow, selective.

### Simple passive RC filters
- **RC low-pass:** output taken across the **capacitor**. At low f, XC is large so the signal passes; at high f, XC is small so the signal is shorted to ground.
- **RC high-pass:** output taken across the **resistor** (capacitor in series). The capacitor blocks DC and low f.
- **Cutoff: fc = 1/(2πRC)** for both (RL filters: fc = R/(2πL)).
- **RL low-pass:** output across the resistor; **RL high-pass:** output across the inductor (not from GfG).
- **Series LC resonant band-pass / parallel LC band-pass** use resonance f₀ = 1/(2π√LC).

### Components used (from GfG)
| Component | Role |
|---|---|
| Resistor | limits current; sets time constant with C |
| Capacitor | passes AC, blocks DC |
| Inductor | blocks high-frequency, passes low-frequency (and DC) |

### Passive vs active filters
| Aspect | Passive filter | Active filter |
|---|---|---|
| Components | R, L, C only | R, C + **op-amp/transistor** (usually no inductor) |
| Power supply | not needed | needed |
| Gain | none (loss, gain < 1) | can amplify (gain > 1) |
| Q factor | very low | high |
| Weight/size | larger (inductors) | smaller, light |
| Cost / complexity | cheap, simple | costlier, more complex |
| Loading | affected by the load | op-amp isolates the load (high input, low output impedance) |
| Frequency limit | works at high frequency (RF) | limited by op-amp gain-bandwidth (not from GfG) |

- Common active designs: **Butterworth** (maximally flat pass-band), **Chebyshev** (steeper but with ripple), **Bessel** (best phase/linear delay), **Sallen-Key** topology (not from GfG).
- **Digital (DSP) filters**: ADC samples the signal, a processor does multiply-add maths (FIR/IIR), a DAC returns an analog output if needed.

### Worked examples
1. **LPF cutoff.** R = 1 kΩ, C = 0.1 μF → fc = 1/(2π × 1000 × 0.1×10⁻⁶) = 1/(6.283×10⁻⁴) = **1592 Hz (1.59 kHz)**. A 10 kHz noise component is attenuated about 16 dB (first order: |H| = 1/√(1+(f/fc)²) = 1/√(1+39.5) = 0.157).
2. **Design HPF for 50 Hz.** Choose C = 1 μF → R = 1/(2π × 50 × 1×10⁻⁶) = **3.18 kΩ**.
3. **Band-pass.** f_low = 300 Hz, f_high = 3400 Hz (voice band) → BW = **3100 Hz**; centre = √(300 × 3400) = **1010 Hz**; Q = 1010/3100 = **0.33**.
4. **Power supply ripple.** A rectifier output has 100 Hz ripple (full-wave, 50 Hz mains). A capacitor filter is a low-pass filter that bypasses the ripple to ground; larger C → lower ripple.
5. **Notch for mains hum.** To remove 50 Hz hum from an ECG, use a notch (BSF) tuned to 50 Hz.

### Applications
- **Audio**: bass/treble, speaker crossover (LPF to woofer, HPF to tweeter).
- **Power supplies**: smoothing ripple after rectification (capacitor/LC/π filters).
- **Communication**: tuning to a station (BPF), carrier selection.
- **ADC front-end**: **anti-aliasing LPF** before sampling.
- **Noise/interference rejection**; reducing hum by notch filters.

### Advantages / disadvantages
- **Advantages**: precise control of frequency content, removes noise/ripple, improves signal quality, can be customised, used from DSP to power electronics.
- **Disadvantages**: component tolerance changes fc, sharp filters need complex circuits, active filters add non-linearity and power use, some desired signal inevitably lost, phase delay/ringing with steep filters.

### Common exam traps & quick MCQ facts
- LPF passes low and blocks high frequencies; HPF is the opposite.
- fc = 1/(2πRC); at fc the output is 0.707 of input (−3 dB).
- A capacitor in series with the signal gives high-pass; capacitor to ground gives low-pass.
- An inductor in series gives low-pass; inductor to ground gives high-pass (not from GfG).
- Band-pass bandwidth BW = f_high − f_low.
- Notch filter = band-stop; removes 50/60 Hz hum.
- Active filters need a supply and use op-amps; passive ones need no power and cannot amplify.
- Passive filters have very low Q; active filters high Q.
- Anti-aliasing filter is a low-pass filter placed before an ADC.
- Filter order = number of reactive components; each order adds 20 dB/decade roll-off.
- A capacitor filter after a rectifier is a low-pass filter smoothing ripple.
- Active filters avoid bulky inductors, so are lighter.
- Butterworth = flat pass-band; Chebyshev = steeper with ripple (not from GfG).

### How to answer the previous questions
- No past questions are recorded for this topic. Be ready for: **"Types of filter and what they pass"** (table), **"Passive vs active"** (table), **"Cutoff frequency / design a filter"** (fc = 1/2πRC, examples 1-2), **"Which filter removes noise / hum / ripple / aliasing?"** (LPF/notch/capacitor filter/anti-alias LPF), and **"bandwidth/Q of a BPF"** (example 3).

*Source (GfG): Filter Circuit — Components, Types, Characteristics, Applications — https://www.geeksforgeeks.org/electrical-engineering/filter-circuit/ ; RC/RL cutoff formulas, roll-off, Q and Butterworth/Chebyshev facts not from GfG (marked)*

## Oscillators (RC, LC, Crystal) (0, 0)

**Why it may come in exams:** oscillators are the natural companion topic to Op-Amps and Transistors (both already tested), since real oscillator circuits are built from exactly those components.

### What is an oscillator? (simple idea first)
- An **oscillator** makes a continuous, repeating waveform (sine, square, triangle) **without any input signal**. It turns **DC power into an AC signal** of a chosen frequency using an amplifier and **positive feedback**.
- Analogy: a child on a swing - small pushes (feedback) at the right moment keep the swing going. Positive feedback = push in phase with the motion.
- **Feedback** means sending part of the output back to the input. With amplifier gain A and feedback fraction β: the gain with positive feedback is **A/(1 − Aβ)**.
- How does it start with no input? Tiny **thermal noise** in the circuit contains all frequencies; the circuit picks the right one and amplifies it until it settles.

```
        DC power in
             |
             v
   +--> [ AMPLIFIER  A ] -----+----> AC output (no AC input is ever applied)
   |                          |
   |                          v
   +---- [ FEEDBACK  beta ] <-+      POSITIVE feedback: the output feeds its own input
```

**An oscillator converts DC into a continuous AC waveform with no AC input at all** — it is
an amplifier that supplies its own input through **positive feedback**. Oscillation starts
from circuit noise and sustains itself when the **Barkhausen criteria** are met:

> **1. Loop gain |Aβ| = 1**    **2. Total phase shift around the loop = 0° (or 360°)**

If **|Aβ| > 1** the amplitude grows until the amplifier clips; if **< 1** the oscillation
dies out. Practical designs start with a gain slightly above 1 and rely on saturation or an
AGC element to settle at exactly 1.

| Type | Frequency-setting network | Typical range | Note |
|---|---|---|---|
| **RC** — phase shift, **Wien bridge** | **R and C** | **audio, low frequency** | the phase-shift type uses **three RC sections of 60°** to make up 180° |
| **LC** — **Hartley** (tapped inductor), **Colpitts** (tapped capacitor) | **L and C** | **radio frequency** | **f = 1/(2π√(LC))** |
| **Crystal** | a **quartz crystal** | fixed, very precise | **by far the most stable** |

**Why a crystal oscillator is used for clocks** — the usual exam question: quartz is
**piezoelectric** and has an extremely high **Q factor**, so its resonant frequency barely
shifts with temperature, supply voltage or ageing. That stability is why every computer,
watch and microcontroller takes its timing from a crystal rather than from an RC or LC
circuit. **Hartley = tapped inductor, Colpitts = tapped capacitor** is the pair most often
confused.

### Barkhausen criterion (the rule every oscillator must satisfy)
1. **Phase:** total phase shift around the loop = **0° or 360°** (feedback is positive).
2. **Magnitude:** loop gain **|Aβ| = 1**.

| Condition | Result |
|---|---|
| Aβ < 1 | oscillations **die out** (decaying) |
| Aβ = 1 | **sustained**, constant amplitude |
| Aβ > 1 | amplitude **grows** until the circuit clips (distorts) |

- In practice the circuit starts with Aβ slightly > 1 so oscillation builds up, then non-linearity/AGC brings it back to exactly 1.

### Classification
| Group | Output | Examples |
|---|---|---|
| **Sinusoidal (harmonic)** | sine wave | RC (phase-shift, Wien bridge), LC (Hartley, Colpitts), crystal |
| **Non-sinusoidal (relaxation)** | square, triangular, saw-tooth | multivibrators (astable), 555 timer, UJT oscillator |

### Common oscillator types
| Type | Frequency-setting elements | Frequency formula | Notes |
|---|---|---|---|
| **RC phase-shift** | 3 RC sections (60° each = 180°) + CE transistor (180°) | **f = 1/(2πRC√6)** | audio range; needs gain **≥ 29** |
| **Wien bridge** | lead-lag RC network + non-inverting op-amp | **f = 1/(2πRC)** | phase 0°; gain **≥ 3**; 1 Hz-1 MHz; low distortion |
| **Hartley** | **two inductors** (L1, L2 tapped coil) + one capacitor | f = 1/(2π√((L1+L2)C)) | RF; feedback from inductive divider; 1915 by Ralph Hartley |
| **Colpitts** | **two capacitors** (C1, C2) + one inductor | f = 1/(2π√(L·Ceq)), Ceq = C1C2/(C1+C2) | RF; capacitive divider feedback |
| **Crystal** | quartz crystal (piezoelectric) | series f_s = 1/(2π√(LC)) of crystal's equivalent circuit | extremely stable (ppm accuracy); clocks, watches, microprocessors |

- Remember: **Hartley = two L's, Colpitts = two C's.**
- **Tank circuit** = L and C in parallel; energy swings between them (like a pendulum). The amplifier replaces the small resistive losses so the swing never dies.
- **Hartley working (from GfG):** the capacitor charges and discharges through L2 → magnetic field builds and collapses → back EMF recharges the capacitor; L2's oscillation passes to L1 with 180° shift, the transistor adds another 180°, total 360° = Barkhausen satisfied.

### Wien bridge details (from GfG)
- Series R1-C1 and parallel R2-C2 form a **lead-lag** network. At high frequency C2 shorts the output (lag); at low frequency C1 blocks (lead); at the resonant frequency Xc = R and phase shift = 0°, attenuation β = 1/3.
- The op-amp must supply gain **Av = 1 + R3/R4 ≥ 3** (so R3 = 2·R4 gives exactly 3).
- Compare:

| Feature | RC phase-shift | Wien bridge |
|---|---|---|
| Phase shift | 360° (180° + 180°) | 0° |
| Op-amp mode | inverting | non-inverting |
| Minimum gain | ≥ 29 | ≥ 3 |
| Frequency | 1/(2πRC√6) | 1/(2πRC) |
| Tuning | difficult (3 parts to change) | easy |

### Worked examples
1. **RC phase-shift.** R = 10 kΩ, C = 0.01 μF → f = 1/(2π × 10⁴ × 10⁻⁸ × 2.449) = 1/(1.539×10⁻³) = **650 Hz**.
2. **Wien bridge (from GfG).** R1 = R2 = 200 kΩ, C1 = C2 = 600 pF → f = 1/(2π × 200×10³ × 600×10⁻¹²) = **1.326 kHz**. Design for 3.2 kHz with C = 3.8 nF → R = **13.1 kΩ**; choose R3 = 80 kΩ, R4 = 40 kΩ for gain 3.
3. **Colpitts.** L = 1 mH, C1 = 0.5 mF, C2 = 0.2 mF → Ceq = (0.5×0.2)/(0.7) = 0.1429 mF; f = 1/(2π√(10⁻³ × 1.429×10⁻⁴)) = **421 Hz**. (GfG's Hartley page prints this same expression and quotes 1.146 MHz, which is a calculation slip; the value that follows from the formula is about 421 Hz.)
4. **Hartley.** L1 = 20 μH, L2 = 30 μH, C = 100 pF → f = 1/(2π√(50×10⁻⁶ × 100×10⁻¹²)); the product is 5×10⁻¹⁵, its square root is 7.07×10⁻⁸, and 2π × 7.07×10⁻⁸ = 4.44×10⁻⁷, so f = **2.25 MHz** (not from GfG).
5. **Crystal.** A 32.768 kHz watch crystal is divided by 2¹⁵ (15 flip-flops) to give exactly **1 Hz** (not from GfG).

### Applications
- **Clock pulses** in microprocessors and computers, **signal generators** in labs, radio and TV transmitters/receivers (local oscillator), quartz watches, metal detectors, inverters, audio/video equipment.

### Advantages / disadvantages
- **RC oscillators**: simple, cheap, good for low/audio frequencies; poor frequency stability, not for RF.
- **LC oscillators**: good for radio frequency, better stability than RC; bulky inductors, harder to tune over a wide range.
- **Crystal oscillators**: highly accurate and stable; fixed frequency, costlier, fragile.
- **Wien bridge**: low distortion, easy tuning; lowish amplitude, limited to about 1 MHz.
- **Hartley**: simple, wide tuning range; harmonic-rich output (not from GfG).

### Common exam traps & quick MCQ facts
- Oscillator uses **positive feedback**; amplifier uses negative feedback.
- Barkhausen: loop phase 0°/360° and |Aβ| = 1.
- Aβ < 1 decaying; Aβ > 1 growing; Aβ = 1 sustained.
- RC phase-shift: three RC stages × 60° = 180° + transistor 180°; f = 1/(2πRC√6); gain ≥ 29.
- Wien bridge: 0° shift, gain ≥ 3, f = 1/(2πRC).
- Hartley = two inductors; Colpitts = two capacitors.
- Crystal oscillator is the most stable; works on the piezoelectric effect.
- Thermal noise starts oscillation.
- 555 timer in astable mode is a square-wave (relaxation) oscillator.
- Colpitts and Hartley are used for RF (above ~1 MHz); RC types for audio.
- Tank circuit f = 1/(2π√LC).
- Oscillators convert DC into AC.

### How to answer the previous questions
- No past questions are recorded for this topic. Be ready for: **"What is an oscillator? Barkhausen criterion?"** (definition + two conditions + table), **"Name types"** (classification table), **"RC phase-shift frequency / Wien bridge"** (formulas, examples 1-2), **"Why crystal oscillator?"** (stability), and **"Hartley vs Colpitts"** (two L vs two C).

*Source (GfG): What is Oscillator, Hartley Oscillator, Wien Bridge Oscillator — https://www.geeksforgeeks.org/electronics-engineering/what-is-oscillator-electronic-oscillator-circuit/ , https://www.geeksforgeeks.org/hartley-oscillator/ , https://www.geeksforgeeks.org/wien-bridge-oscillator/ ; Colpitts/crystal formulas, examples 4-5 and relaxation oscillators not from GfG*

## Three-Phase Systems (Star & Delta Connections) (0, 0)

**Why it may come in exams:** three-phase power is the backbone of real power systems (already a tested topic - Power Systems & Generation), and star/delta connection is the standard next-level question in that area.

### What is a three-phase system? (simple idea first)
- A **three-phase supply** has **three AC voltages of equal magnitude, 120° apart** in time (phases R, Y, B or A, B, C; Bangladesh uses 50 Hz). Phase sequence R → Y → B.
- Why three? Power from a single-phase supply pulsates to zero twice per cycle; three-phase power is **constant (smooth)**. A three-phase system also carries more power with less copper, and three-phase motors are **self-starting** and rugged.
- Analogy: three people pushing a merry-go-round one after another - it never stops being pushed.
- **Balanced load** = same impedance in all three phases; the three currents then sum to zero.

| | **Star (Y / wye)** | **Delta (Δ / mesh)** |
|---|---|---|
| Wires | **4** — three lines **+ neutral** | **3** — **no neutral** |
| Voltage | **V_L = √3 × V_ph** | **V_L = V_ph** |
| Current | **I_L = I_ph** | **I_L = √3 × I_ph** |
| Gives two voltages? | **yes** — 400 V between lines, **230 V line-to-neutral** | no, only one |
| Typical use | **distribution to consumers**, and motor **starting** | **transmission**, and motor **running** |

**Power is the same formula for both:** **P = √3 × V_L × I_L × cosφ**.

**Why star is used for consumer distribution** is the key point: the **neutral gives two
usable voltages from one supply** — **400 V** between any two lines for industrial
three-phase motors, and **230 V** between any line and neutral for ordinary single-phase
sockets. Delta cannot do this.

**The star-delta starter** applies the same relationship to limit starting current. Started
in **star**, each winding receives only **V_L/√3**, so the **starting current and torque are
both cut to one third**; once the motor is up to speed it is switched to **delta** for full
voltage and full torque. This is the standard way to start induction motors above about 5 kW.

**Why three phases at all, rather than one:** the three waveforms are **120° apart**, so the
**total instantaneous power is constant** rather than pulsating — giving smoother torque and
less vibration. Three-phase also **transmits more power with less conductor material**, and
it is **self-starting** in motors, where a single-phase motor needs an auxiliary winding. In
a **balanced** star system the three line currents cancel, so the **neutral carries no
current at all**; it only carries the imbalance.

### Star (Y) and Delta (Δ) connection
- **Star:** one end of each of the three windings is joined at a common **neutral (star) point**; the other ends go to the lines. Either 3-wire or **4-wire** (with neutral).
- **Delta:** the three windings are joined end to start forming a closed triangle; the lines come from the three corners. **3-wire**, no neutral. Also called **mesh** connection.
- **Phase** quantities = across/through one winding. **Line** quantities = between two lines / in a line wire.

### Voltage/current relations (balanced)
| Connection | Line voltage | Line current | Phase voltage | Phase current |
|---|---|---|---|---|
| **Star** | VL = **√3** VP | IL = IP | VP = VL/√3 | same as line |
| **Delta** | VL = VP | IL = **√3** IP | same as line | IP = IL/√3 |

- In star, the line voltage **leads** the phase voltage by 30°. In delta, line current lags phase current by 30°.
- Bangladesh supply: **400 V line-to-line, 230 V line-to-neutral** (400/√3 = 231 V).

### Power in three-phase (both connections, balanced)
- **Real power: P = √3 VL IL cos φ**  (= 3 VP IP cos φ).
- **Reactive power: Q = √3 VL IL sin φ**. **Apparent power: S = √3 VL IL.**
- cos φ is the power factor of **each phase** (the load), not the line.
- **Two-wattmeter method:** P = W1 + W2; power factor from tan φ = √3 (W1 − W2)/(W1 + W2). Equal readings means unity PF; one reading zero means PF 0.5 (not from GfG).

### Star ↔ Delta conversion (resistance networks)
**Delta → Star** (RAB, RBC, RCA in delta):
- RA = (RAB × RCA)/(RAB + RBC + RCA); RB = (RAB × RBC)/(sum); RC = (RBC × RCA)/(sum).
**Star → Delta** (RA, RB, RC in star):
- RAB = RA + RB + (RA·RB)/RC; RBC = RB + RC + (RB·RC)/RA; RCA = RC + RA + (RC·RA)/RB.
- **Shortcut for equal resistors:** R_delta = **3 R_star** and R_star = R_delta/3.
- Memory trick: Delta→Star: product of the two **adjacent** resistors ÷ sum. Star→Delta: sum of pairs + product ÷ the **opposite** one.

### Worked examples
1. **Star→Delta (from GfG).** RA = 2 Ω, RB = 4 Ω, RC = 6 Ω → RAB = 2 + 4 + (2×4)/6 = **22/3 Ω ≈ 7.33 Ω**; RBC = 4 + 6 + (4×6)/2 = **22 Ω**; RCA = 6 + 2 + (6×2)/4 = **11 Ω**.
2. **Star load power.** 400 V line, line current 10 A, PF 0.8 → P = √3 × 400 × 10 × 0.8 = **5.54 kW**; S = 6.93 kVA; Q = 4.16 kVAR. Phase voltage = 400/√3 = 231 V.
3. **Delta currents.** Delta load, line current 17.32 A → phase current = 17.32/√3 = **10 A**. If the line voltage is 400 V, each winding gets the full 400 V.
4. **Delta→Star equal.** Three 30 Ω resistors in delta → each star arm = 30/3 = **10 Ω**.
5. **Same load, star vs delta.** A load connected in delta draws **3 times** the line current and **3 times** the power of the same load in star (P_delta = 3 P_star) - the basis of star-delta motor starters (not from GfG).

### Star vs delta - comparison
| Feature | Star (Y) | Delta (Δ) |
|---|---|---|
| Also called | wye | mesh |
| Wires | 4 (3 phase + neutral) | 3 |
| Neutral point | available | absent |
| VL, IL | VL = √3 VP, IL = IP | VL = VP, IL = √3 IP |
| Distance | long-distance transmission, distribution | short distance |
| Load types | single-phase and three-phase (using neutral) | three-phase only |
| Unbalanced load | handles well | harder to balance |
| Insulation per winding | low (sees VL/√3) | high (full VL) |
| Turns needed | fewer (for same line voltage) | more |
| Current per winding | higher | lower (IL/√3) |

### Where used
- **Star**: generator windings (earthed neutral), transmission, distribution transformers' secondary (415/230 V four-wire), starting of motors (low voltage across each winding).
- **Delta**: transformer primaries and some secondaries, short distribution, motor running connection for high-torque, closed delta stops third-harmonic circulation problems (not from GfG).
- **Star-delta starter**: motor starts in star (1/√3 voltage per winding, 1/3 starting current), then switches to delta for running.
- Common transformer groups: **Dyn11** (delta primary, star secondary with neutral) is typical for distribution (not from GfG).

### Advantages / disadvantages
- **Star**: neutral available for single-phase supply, lower insulation cost, suits unbalanced loads and long lines; faults diagnosis; has third-harmonic problems if neutral is not earthed.
- **Delta**: simple, no neutral cost, lower winding current, circulates third harmonics inside the loop; but no neutral, hard to balance, cannot serve single-phase loads directly, and one open phase still runs in "open delta" at 57.7% capacity (not from GfG).

### Common exam traps & quick MCQ facts
- Star: VL = √3 VP, IL = IP. Delta: VL = VP, IL = √3 IP.
- Three phases are **120°** apart; sum of balanced phasors = 0.
- Star has a **neutral**; delta does not.
- P = √3 VL IL cos φ for balanced load in both star and delta.
- Delta resistance = 3 × star resistance (equal resistors).
- Neutral current in a balanced star load = 0.
- Delta is commonly called mesh connection.
- Bangladesh: 400 V line, 230 V phase, 50 Hz.
- Star-delta starter reduces starting current to one-third.
- Two-wattmeter method measures three-phase power.
- Single-phase 3-wire domestic supply is taken from one phase and neutral of a star system.
- Power in a balanced three-phase system is constant (no pulsation).
- Line voltage in star leads the phase voltage by 30°.

### How to answer the previous questions
- No past questions are recorded for this topic. Be ready for: **"Star vs delta"** (table), **"Relation between line and phase quantities"** (table, derive VL = √3 VP from phasor difference of two 120°-apart voltages), **"Convert delta to star / star to delta"** (formulas, example 1), **"Power in three-phase"** (P = √3 VL IL cos φ, example 2), and **"Why three-phase?"** (constant power, less copper, self-starting motors).

*Source (GfG): Star and Delta Connection — Conversions and Solved Examples — https://www.geeksforgeeks.org/electronics-engineering/star-and-delta-connection/ ; power formulas, two-wattmeter, star-delta starter, transformer groups and open-delta facts not from GfG*

## Electrical Measuring Instruments (Ammeter, Voltmeter, Wattmeter) (0, 0)

**Why it may come in exams:** every electrical exam eventually tests "how do you measure X" - these three instruments are the most basic and most likely to appear once circuit-theory basics (already tested) are known.

### Why we need instruments (simple idea first)
- To know what a circuit is doing we measure **current, voltage, power, resistance**. The key idea: **an instrument must not disturb the circuit it measures.** So an ammeter should have **very low resistance** and a voltmeter **very high resistance**.

### The three basic instruments
| Instrument | Measures | Connected | Ideal resistance | Unit | Symbol |
|---|---|---|---|---|---|
| **Ammeter** | current | in **series** | zero (very low) | ampere (A) | circle with A |
| **Voltmeter** | potential difference | in **parallel** (across) | infinite (very high) | volt (V) | circle with V |
| **Wattmeter** | power | CC in series + PC in parallel | CC low, PC high | watt (W) | W |

| Instrument | Measures | Connected | Ideal resistance | Why |
|---|---|---|---|---|
| **Ammeter** | current (A) | **in series** with the load | **zero** (very low) | it must carry the load current **without adding resistance** or altering what it measures |
| **Voltmeter** | voltage (V) | **in parallel** across the load | **infinite** (very high) | it must draw **almost no current**, or it would load the circuit |
| **Wattmeter** | real power (W) | **CC in series, PC in parallel** | — | it must sense current **and** voltage together |
| **Energy meter** | energy (kWh) | in series with the supply | — | what the electricity bill is based on |
| **Multimeter** | V, I, R (and more) | as appropriate | — | |

**The two mistakes that destroy instruments**, and the standard exam question: connecting an
**ammeter in parallel** across a supply puts its **near-zero resistance straight across the
source** — effectively a short circuit, and it burns out. Connecting a **voltmeter in
series** inserts a **huge resistance** into the circuit, so almost no current flows and the
load simply stops working.

**Extending the range** is the other standard calculation. An ammeter's range is extended
with a **shunt — a low resistance in parallel** that diverts most of the current. A
voltmeter's range is extended with a **multiplier — a high resistance in series** that drops
most of the voltage.

**Instrument types:** **PMMC (permanent magnet moving coil)** reads **DC only**, has a
**uniform scale** and is very accurate — it responds to the average value, so on AC it reads
zero. **Moving iron** works on **both AC and DC**, reads **RMS**, and has a **non-uniform**
scale. **Digital** meters are the modern default. The error terms worth defining:
**accuracy** is closeness to the true value, **precision** is repeatability, **sensitivity**
is the smallest change detectable, and **resolution** is the smallest increment displayed.

Why this connection: an ammeter must carry the whole circuit current, so it goes in series. A voltmeter must read the voltage across a component and draw almost no current, so it goes in parallel with it. A voltmeter wrongly put in series blocks the current (very high resistance); an ammeter wrongly put in parallel is a short circuit that can burn it out.

### Ammeter
- Measures DC or AC current, from milliamps to kiloamps.
- **Types (from GfG):** moving coil (PMMC, DC only in practice), electrodynamic (AC, lab accuracy), **moving iron (AC and DC, industrial)**, digital (ADC reading voltage across a shunt), hot-wire (AC, heating effect), integrating (energy meter, ampere-hour meter).
- **Range extension - shunt:** a low resistance in **parallel** with the meter movement. **Rsh = Im Rm/(I − Im)** where Im = full-scale current of the movement, Rm = its resistance, I = new full-scale current.
- Example: Im = 1 mA, Rm = 50 Ω, extend to 1 A → Rsh = 0.001 × 50/(1 − 0.001) = **0.05005 Ω**.

### Voltmeter
- Measures potential difference between two points; AC or DC; DC range about 10 mV to 1000 V (GfG).
- **Types:** analog (galvanometer + high series resistance), digital, amplified (milli/micro-voltmeter), **moving iron (AC & DC, deflection ∝ V²)**, **PMMC / D'Arsonval (DC only, deflection ∝ current)**, rectifier type (rectifier + PMMC for AC).
- **Range extension - multiplier:** high resistance in **series**. **Rs = V/Im − Rm**.
- Example: Im = 1 mA, Rm = 50 Ω, want 100 V range → Rs = 100/0.001 − 50 = **99 950 Ω**.
- **Sensitivity (Ω/V)** = 1/Im: a 1 mA movement gives 1000 Ω/V. Higher sensitivity = less loading.
- **Loading effect:** meter with finite resistance changes the circuit and reads low. Example: measuring across one 100 kΩ resistor of a 100 kΩ-100 kΩ divider on a 10 V supply with a 10 kΩ/V meter on a 10 V range (100 kΩ meter) gives 3.33 V instead of 5 V.

### Wattmeter
- Measures **power**. It has two coils:
  - **Current coil (CC):** fixed, **low resistance, in series** with the load, carries the load current.
  - **Potential (pressure) coil (PC):** moving, **high resistance, in parallel** with the load, carries current proportional to the voltage.
- Torque on the pointer ∝ V × I × cos φ = **real power**. Reading = P = VI cos φ.
- **Types (from GfG):** analog (pointer), digital (data logging, RS-485/Modbus), **induction type** (disk, AC only), **dynamometer/electrodynamic type** (most common, AC and DC), electronic (CT/PT + processor).
- Two-element wattmeters measure active power only; three-element ones measure active and reactive.
- Applications: residential energy monitoring, industrial power management, solar/wind monitoring, lab work, power quality analysis.

### Other important instruments (extra exam coverage; not from GfG unless noted)
| Instrument | Use |
|---|---|
| **Multimeter** | voltage, current, resistance in one (AVO meter) |
| **Energy meter (kWh meter)** | measures energy = power × time (induction disk or electronic) |
| **Megger** | measures very high insulation resistance (MΩ) |
| **Clamp meter** | current without breaking the circuit (current transformer / Hall) |
| **CRO / oscilloscope** | shows waveform, frequency, amplitude |
| **Galvanometer** | detects small currents (moving-coil); base of ammeter/voltmeter |
| **Wheatstone bridge** | measures unknown resistance |
| **Earth tester** | earth resistance |
| **Frequency meter / power factor meter** | frequency / PF |

### Analog vs digital
| Aspect | Analog | Digital |
|---|---|---|
| Display | pointer + scale | numeric |
| Precision | lower, parallax error | higher |
| Extras | none | data logging, communication, auto-range |
| Power | none for basic | battery/supply needed |
| Cost | cheaper (basic) | more |

### Instrument types by principle (quick)
| Type | Works on | AC/DC |
|---|---|---|
| PMMC | magnet + moving coil | DC only |
| Moving iron (MI) | iron vane in coil field | AC and DC |
| Dynamometer | fixed + moving coil | AC and DC |
| Hot wire | heating effect | AC and DC |
| Induction | eddy-current torque | AC only |
| Rectifier | rectifier + PMMC | AC |

### Worked examples
1. **Shunt:** shown above, **Rsh ≈ 0.05 Ω** for 1 A range.
2. **Multiplier:** shown above, **99.95 kΩ** for 100 V.
3. **Power by wattmeter:** V = 230 V, I = 5 A, PF = 0.8 → reading = 230 × 5 × 0.8 = **920 W**.
4. **Energy:** a 1.5 kW heater runs 4 h → energy = 6 kWh; at Tk 8/unit = Tk 48 (tariff illustrative).
5. **Voltmeter from Ohm's law (GfG):** V = Im × Rse + Vm; for Im = 1 mA, Vm = 0.05 V and V = 100 V → Rse = (100 − 0.05)/0.001 = 99 950 Ω.

### Advantages / disadvantages
- **Advantages**: direct real-time readings for testing, troubleshooting and monitoring; digital types add logging and precision.
- **Disadvantages**: instruments load the circuit, causing error (ammeter resistance, voltmeter current); analog types have limited resolution and parallax; need regular calibration; costly high-quality types.

### Common exam traps & quick MCQ facts
- Ammeter in **series** (low R); voltmeter in **parallel** (high R).
- Ideal ammeter resistance = 0; ideal voltmeter resistance = infinity.
- **Shunt** (parallel, low R) converts galvanometer to ammeter; **multiplier** (series, high R) converts to voltmeter.
- Wattmeter: CC in series, PC in parallel; reads VI cos φ.
- PMMC works only on DC; moving iron works on AC and DC.
- Induction-type meters work only on AC.
- Energy meter measures kWh; unit of electricity (1 unit) = 1 kWh.
- Megger measures insulation resistance.
- Voltmeter sensitivity = 1/full-scale current in Ω/V.
- Wrongly putting an ammeter in parallel causes a short circuit.
- A digital ammeter measures voltage across a known shunt.
- Clamp meter measures current without breaking the circuit.
- Deflection in MI instrument ∝ I² (square-law scale) (not from GfG).

### How to answer the previous questions
- No past questions are recorded for this topic. Expect: **"How are ammeter, voltmeter, wattmeter connected and why?"** (table and reasoning), **"Convert galvanometer to ammeter/voltmeter"** (Rsh and Rs formulas, examples 1-2), **"Working of a wattmeter"** (CC and PC, torque ∝ VI cos φ), **"Types of ammeter/voltmeter"** (lists), and **"Which meter measures insulation / energy?"** (megger / kWh meter).

*Source (GfG): Wattmeter, Ammeter, Voltmeter — https://www.geeksforgeeks.org/electronics-engineering/wattmeter/ , https://www.geeksforgeeks.org/electrical-engineering/ammeter-in-electrical-circuits/ , https://www.geeksforgeeks.org/physics/voltmeter/ ; shunt/multiplier derivations, loading effect and the extra-instrument table not from GfG*

## Renewable Energy & Solar PV Systems (0, 0)

**Why it may come in exams:** renewable energy/solar is an increasingly common current-affairs-meets-technical topic in Bangladeshi government exams, and connects directly to the Diodes topic (a solar cell is a PN-junction device).

### What is solar energy? (simple idea first)
- **Solar energy** is energy from the sun's radiation - **renewable** (never runs out), **clean** (no emissions while running) and free.
- Two main technologies: **photovoltaic (PV)** = sunlight → electricity directly; **solar thermal** = sunlight → heat (hot water, steam to drive a turbine).
- Analogy: a solar panel is like a leaf, but it makes electricity instead of sugar.

### How a solar PV cell works (photovoltaic effect)
1. Sunlight is made of **photons**. They hit a **p-n junction** made of semiconductor (usually **silicon**).
2. A photon with enough energy knocks an electron free, creating an **electron-hole pair** (photogeneration).
3. The junction's **built-in electric field** pushes electrons to the **n-side** and holes to the **p-side** (charge separation, barrier potential).
4. This separation creates a **photovoltage** (about 0.5-0.6 V per silicon cell, not from GfG).
5. Connect a load and the electrons flow through the external circuit as **DC current**.

![Solar cell construction: sunlight falls on a panel made of an anti-reflective cover glass over an N-type semiconductor layer above a P-type semiconductor layer](images/solar-cell-gfg.jpg)

*A solar cell is **a large-area PN junction**, and the labels give its structure: **anti-reflective cover glass** on top (so light is absorbed rather than bounced away), then a thin **N-type** layer, then the **P-type** base. The physics is the **photovoltaic effect**: a photon with enough energy knocks an electron free, creating an **electron-hole pair**, and the junction's built-in electric field **sweeps electrons one way and holes the other** — that separation is the voltage, and connecting a load lets the current flow. Facts worth memorising: **one silicon cell gives about 0.5-0.6 V** regardless of its size (area sets the *current*, not the voltage), so cells are **wired in series into modules** to reach a useful voltage; commercial **efficiency is about 15-22%**; and the output is **DC**. The rest of the system follows from that: a **charge controller** protects the battery from overcharging, a **battery bank** stores energy for the night, and an **inverter converts DC to AC** for ordinary appliances or for export to the grid. **MPPT (Maximum Power Point Tracking)** controllers extract noticeably more energy than simple PWM ones. The cell types in order of efficiency and cost are **monocrystalline > polycrystalline > thin film**. (Diagram: GeeksforGeeks, "Solar Cell".)*

- A solar cell works like a **diode that is lit up**: in the dark it behaves as a normal diode, in light its I-V curve shifts down into the fourth quadrant and it delivers power.
- Cell → **module (panel)** (cells in series, e.g. 36-72 cells) → **string/array** (modules in series for voltage, parallel for current).
- Key parameters: **open-circuit voltage Voc**, **short-circuit current Isc**, **maximum power point (MPP)**, **fill factor FF = Pmax/(Voc × Isc)**, **efficiency η = Pmax/(irradiance × area)** (not from GfG).
- Standard test: **1000 W/m², 25 °C, AM 1.5** (STC); panel rating in **Wp (watt-peak)** (not from GfG).

### Main components of a solar PV system
| Component | Role |
|---|---|
| **Solar panel (PV module)** | sunlight → DC |
| **Charge controller** | protects battery from overcharge/deep discharge; MPPT type tracks maximum power |
| **Battery bank** | stores energy for night/cloudy days (lead-acid or Li-ion) |
| **Inverter** | DC → AC for normal appliances / grid |
| **Load** | the appliances using the power |
| **Mounting, cables, protection** | frames, DC/AC breakers, surge protection, earthing |

### Types of solar energy (GfG lists five)
| Type | Idea |
|---|---|
| **Photovoltaic (PV)** | semiconductor cells → electricity directly |
| **Solar thermal** | collectors heat water for homes/industry |
| **Concentrated Solar Power (CSP)** | mirrors/lenses focus sunlight to make very hot fluid → steam → turbine; can store heat |
| **Passive solar** | building design (windows, thermal mass) without machines |
| **Building-Integrated PV (BIPV)** | panels built into roofs, walls, windows |

### Types of PV systems
| System | Idea | Battery? |
|---|---|---|
| **Off-grid (stand-alone)** | panels + charge controller + battery + inverter; for remote areas | yes |
| **Grid-tied (on-grid)** | inverter synchronises with the utility; can export extra power (net metering) | usually no |
| **Hybrid** | grid + battery + panels; backup during outage | yes |

- **Solar Home System (SHS)** is widespread in rural Bangladesh for off-grid homes (IDCOL programme) (verify).
- **Cell technologies:** monocrystalline (highest efficiency, costly), polycrystalline (cheaper), thin-film such as CdTe, CIGS (flexible, lower efficiency) (efficiency numbers not from GfG).

### How solar power reaches users (distribution)
1. Panels make DC. 2. Inverter converts DC to AC. 3. Transformer steps voltage to the grid level. 4. Grid-tied power goes into the utility network; substations adjust voltage; lines carry power to homes and industry. 5. Off-grid systems send the power to batteries. 6. A smart grid monitors and balances supply and demand.

### Worked examples
1. **Daily energy.** One 300 Wp panel, 5 peak-sun-hours per day, system derating 0.75 → energy = 300 × 5 × 0.75 = **1125 Wh ≈ 1.1 kWh/day**. (Peak-sun-hours for Bangladesh about 4-5 (verify).)
2. **Number of panels.** Load = 3 kWh/day → panels = 3000/1125 = 2.67 → **3 panels**.
3. **Battery size.** 3 kWh/day, 1 day autonomy, 12 V lead-acid with 50% DoD → capacity = 3000/(12 × 0.5) = **500 Ah** (24 V system: 250 Ah).
4. **Efficiency.** A 1.6 m² panel in 1000 W/m² gives 300 W → η = 300/(1000 × 1.6) = **18.75%**.
5. **Series/parallel.** Panels of 20 V, 8 A: two in series = 40 V, 8 A; two in parallel = 20 V, 16 A.

### Characteristics and applications
- Inexhaustible, no greenhouse gases, no fuel cost, ideal for remote/off-grid sites, short construction time, long panel life (about 25 years, not from GfG).
- Applications: **solar electricity** (irrigation pumps, grid, homes), **solar water heaters**, **solar furnaces**, **solar greenhouses**, **solar distillation** (saline → distilled water), street lights, satellites.

### Advantages / disadvantages
- **Advantages**: clean and renewable, energy independence, lowers fossil-fuel import and electricity bills, low maintenance, scalable (rooftop to solar park), helps grid stability through distributed generation.
- **Disadvantages**: **intermittent** (none at night, less on cloudy days), high upfront cost, storage is costly and technically hard, needs large area, panel efficiency 15-22% only, dust/heat reduce output, e-waste from batteries/panels.

### Common exam traps & quick MCQ facts
- A solar cell is a **p-n junction diode**; works on the **photovoltaic effect**.
- Solar PV output is **DC**; an inverter makes AC.
- Charge controller prevents battery overcharge; MPPT = maximum power point tracker.
- CSP uses mirrors/lenses to make steam; PV uses semiconductors.
- Silicon cell about 0.5-0.6 V; panel of 36 cells about 12 V class (not from GfG).
- Panel rating unit: **Wp**.
- Off-grid system needs battery; grid-tied does not (normally).
- Passive solar = building design with no mechanical parts; BIPV = panels inside building.
- Solar thermal is for heat; PV is for electricity.
- Anti-islanding: a grid-tied inverter must switch off during a grid outage (for lineman safety).
- Efficiency is affected by temperature (output **falls** as cell temperature rises) (not from GfG).
- Bangladesh sunshine is plentiful, so solar home systems and rooftop programmes are promoted (verify current figures).

### How to answer the previous questions
- No past questions are recorded for this topic. Be ready for: **"How does a solar cell work?"** (5 steps above), **"Components of a solar system"** (table + block diagram), **"Types of solar energy"** (five types), **"Advantages/disadvantages"**, **"Off-grid vs grid-tied"**, and numeric **panel/battery sizing** (examples 1-3).

*Source (GfG): Solar Energy - Types, Working Principles and Block Diagram — https://www.geeksforgeeks.org/electrical-engineering/solar-energy/ ; system types, cell parameters, sizing examples and Bangladesh facts not from GfG (Bangladesh facts verify)*

## UPS, Inverters & Backup Power Systems (0, 0)

**Why it may come in exams:** UPS/inverter is one of the most practical, everyday IT-office electrical devices, and a natural extension once DC/AC conversion basics (DAC/ADC, diodes/rectifiers) are already tested.

### What is a UPS? (simple idea first)
- A **UPS (Uninterruptible Power Supply)** keeps connected equipment (computers, servers, network gear) running when the mains power fails, using a **battery + inverter**, with no or very short break (a few milliseconds).
- It also protects against **voltage sags, surges, spikes and noise** (depending on type).
- Analogy: a spare tyre already mounted and spinning - when the main supply fails the car keeps moving at once.
- **Inverter** = converts DC to AC. **Rectifier/charger** = converts AC to DC. **UPS = rectifier + battery + inverter + (static switch)**.
- Difference between UPS and a plain **home inverter**: a UPS switches in a few ms (or zero) so computers do not reboot; a home inverter/IPS typically takes 10-20 ms or more to switch (not from GfG).

```
   AC mains ---> [ RECTIFIER ] ---> [ BATTERY ] ---> [ INVERTER ] ---> AC out ---> LOAD
       |          AC to DC          stores DC         DC to AC                      ^
       |                                                                            |
       +------------------- STATIC BYPASS (while mains is healthy) -----------------+
```

| Block | Job |
|---|---|
| **Rectifier / charger** | converts incoming **AC to DC** and keeps the battery charged |
| **Battery** | stores the **DC** energy that carries the load through an outage |
| **Inverter** | converts **DC back to AC** for the load |
| **Static bypass** | routes mains straight to the load when it is healthy, or during an inverter fault |

| | **Offline / standby UPS** | **Line-interactive** | **Online / double-conversion** |
|---|---|---|---|
| Normal path | **mains straight to the load** | mains, with **AVR** regulating voltage | **always** through rectifier → inverter |
| Transfer time | **~5-10 ms** | ~2-4 ms | **zero — no break at all** |
| Protection | basic | good | **complete** — isolates the load from every mains disturbance |
| Cost / efficiency | cheapest | middle | dearest, lowest efficiency |
| Use | home PCs | small offices | **servers, data centres, medical and telecom** |

**UPS vs generator** is the comparison to state: a **UPS switches over instantly but runs
only for minutes**, while a **generator runs indefinitely but takes 10-30 seconds to start**.
Serious installations therefore use **both** — the UPS carries the load through the gap
until the generator comes up to speed.

**Inverter output waveform** matters and is often asked: a **pure sine wave** is required for
sensitive and inductive equipment, while a cheap **modified square wave** can cause buzzing,
overheating in motors and problems for some power supplies. UPS capacity is rated in
**kVA**, and the **backup time depends on the battery's Ah capacity against the load**.

### Working of an inverter (from GfG)
1. **DC source** (battery or solar panel) feeds the inverter.
2. **Switching circuit** - transistors/MOSFETs/IGBTs turn the DC on and off very fast (H-bridge).
3. **Control circuit** makes the **PWM (pulse width modulation)** pattern - the width of pulses is varied so the average output looks like a sine wave.
4. **Filter** removes harmonics; an optional **transformer** steps the voltage up to 220/230 V.
5. **Output** feeds the AC load.

### Types of UPS (by topology; not from GfG)
| Type | How it works | Protection | Switch time | Cost / use |
|---|---|---|---|---|
| **Offline (standby)** | mains goes straight to load; inverter wakes up only when mains fails | basic | about 5-10 ms | cheap; home PCs |
| **Line-interactive** | like offline plus an **AVR (multi-tap autotransformer)** that corrects under/over-voltage without using the battery | good voltage regulation | about 2-4 ms | small offices, networks |
| **Online (double conversion)** | load is **always** fed by the inverter; AC → DC → AC all the time | best - isolates load from all mains problems | **zero** | servers, data centres, hospitals; costly, less efficient, more heat |

- The online UPS is also called **double-conversion** UPS. It gives perfectly clean, constant-frequency power.

### Inverter output waveform types (from GfG)
| Type | Waveform | Cost | Best for | Drawback |
|---|---|---|---|---|
| **Square wave** | rectangular | cheapest | simple loads (bulbs, heaters) | high harmonic distortion, can damage electronics |
| **Modified sine wave** | stepped approximation | medium | most household appliances | some devices hum/heat; motors run less efficiently |
| **Pure sine wave** | smooth like grid | highest | sensitive electronics, medical, motors, computers | costlier, heavier |

### Inverter classification (GfG)
| Basis | Types |
|---|---|
| By DC source | **VSI** (voltage source - constant DC voltage, PWM control; most common in UPS, solar, motor drives) / **CSI** (current source - inductor in DC link, large industrial motor drives) |
| By phase | single-phase (homes, offices) / three-phase (industry, solar farms; 120° apart) |
| By PWM technique | PWM inverters (efficient, flexible voltage/frequency) |
| By voltage levels | two-level / **multilevel** (low harmonic, high power, but complex and costly) |
| Special | **Grid-tie** inverter (synchronises with grid, **MPPT**, anti-islanding) / **Off-grid** inverter (battery charger, standalone) |

### Battery backup time
- **Backup time (h) = (Battery voltage × Ah × efficiency × usable DoD) / Load (W)**.
- Typical values: inverter efficiency about 85-90%, lead-acid usable DoD about 50%, Li-ion about 80-90% (not from GfG).
- **UPS rating:** VA vs W - **W = VA × power factor** (typical PC UPS PF 0.6-0.8; modern online UPS PF up to 0.9-1.0). Pick a UPS about **25-30% bigger** than the load.

### Worked examples
1. **Backup time.** 12 V, 100 Ah lead-acid battery, 200 W load, inverter efficiency 85%, DoD 50% → T = (12 × 100 × 0.85 × 0.5)/200 = **2.55 h**.
2. **Load sizing.** PC 300 W + monitor 100 W + router 20 W = 420 W. Divide by PF 0.7 → **600 VA** needed; add 25% margin → choose **750-1000 VA** UPS.
3. **Battery current.** 500 W load on a 24 V system at 90% efficiency → I = 500/(24 × 0.9) = **23.1 A** from the battery.
4. **Number of batteries.** A 24 V system built from 12 V batteries = **2 in series**; to double the Ah, add two more in parallel (series-parallel bank).
5. **Charging time.** 100 Ah battery with a 10 A charger: about 100/10 = 10 h, practically **12-14 h** with losses.

### Where used
- Computer rooms, servers, ATM/banking, hospitals, telecom towers, CCTV, home inverters/IPS during load-shedding (very common in Bangladesh), solar systems (inverter), electric vehicles (motor drives), industrial drives (VSI/CSI).

### Advantages / disadvantages
- **Advantages**: prevents data loss and hardware damage during power cuts, gives time for **safe shutdown** or generator start, filters voltage problems, pure-sine units suit all electronics.
- **Disadvantages**: limited backup time, batteries need periodic replacement (3-5 years for lead-acid, not from GfG) and maintenance, extra cost (pure sine, online UPS much more), generates heat and fan noise, online UPS is less energy-efficient.

### Common exam traps & quick MCQ facts
- UPS = Uninterruptible Power Supply; keeps load powered during mains failure.
- Inverter converts **DC to AC**; rectifier AC to DC.
- Online UPS = zero transfer time (double conversion); offline = short switch-over.
- Pure sine wave = best quality; square wave = cheapest and worst.
- VSI is the most common inverter type in UPS and solar systems.
- PWM = pulse width modulation controls inverter output.
- Switches in inverters: MOSFET/IGBT.
- Grid-tie inverters must have anti-islanding protection and MPPT.
- UPS rating in VA; real power in W = VA × PF.
- Battery backup time = (V × Ah) / load (with derating).
- Line-interactive UPS has AVR; offline does not.
- A UPS battery is usually sealed lead-acid (VRLA).
- CSI uses an inductor (current source); VSI uses a capacitor (voltage source) in the DC link (not from GfG).

### How to answer the previous questions
- No past questions are recorded for this topic. Be ready for: **"What is UPS? Types and working"** (definition + block diagram + three types), **"UPS vs inverter"**, **"Types of inverter by waveform"** (table), **"Compute backup time / UPS size"** (examples 1-2), and **"Where is online UPS used?"** (servers, hospitals).

*Source (GfG): Types of Inverters — https://www.geeksforgeeks.org/electrical-engineering/types-of-inverters/ ; UPS topologies (offline/line-interactive/online), backup-time formula and sizing examples not from GfG (GfG search for UPS returned only patents)*

## Power System for Telecom (-48V DC Plant, Rectifier & Battery Backup) (for BTCL AM syllabus) (0, 0)

**Why it may come in exams:** "Power System for Telecom" is its own line in the BTCL AM (Technical) syllabus, and BTCL runs thousands of exchange and tower sites. The single most likely question is **why telecom equipment uses −48 V DC**.

### The one-sentence summary
A telecom site takes ordinary AC mains, converts it to **−48 volts DC** with rectifiers, runs the equipment from that DC bus, and keeps a **battery bank floating across the same bus** so that if the mains fails the batteries carry the load **instantly, with no break at all**. In other words, **the whole power plant behaves like one very large UPS**.

### Why DC, and why −48 V in particular?
This is the question that gets asked, so learn all five reasons:

1. **Telecom equipment natively runs on DC.** Supplying DC directly **avoids an inversion stage**, which improves efficiency.
2. **Zero switching delay.** Because the battery is already connected to the bus, there is **no transfer time** when the mains fails — unlike an AC UPS, which must switch over. There are also **no frequency or phase synchronisation problems**.
3. **Less corrosion.** The **positive pole is earthed**, so the equipment and the lines sit at a **negative potential**. In electrolysis it is the **positive electrode that corrodes**, so keeping the lines negative **minimises corrosion** of cables and connectors buried in the ground. This is the classic textbook reason.
4. **Safety.** 48 V is below the usual 50 V extra-low-voltage safety threshold, so it is much safer for technicians than mains voltage.
5. **Practical wiring.** Earthing the positive pole allows **single-pole switching**, and it helps **avoid crosstalk and other disturbances** on the lines.

**Why 48 and not some other number?** It is the highest convenient voltage that is still "safe to touch", and it is built from **24 lead-acid cells of 2 V each**. Higher voltage also means lower current for the same power, so thinner copper.

### The power chain, block by block
A telecom base-station or exchange power plant has five or six stages:

| # | Block | What it does |
|---|---|---|
| 1 | **AC source + ATS** | Mains grid, with a **diesel generator (DG)** as backup. An **ATS (Automatic Transfer Switch)** moves the load between them automatically |
| 2 | **AC input distribution** | Accepts **220 V / 380 V AC**, with circuit breakers, **surge and lightning protection**, filtering, and dual-input switching at some sites |
| 3 | **Rectifier system** | **High-frequency SMPS rectifier modules** convert AC to **−48 V DC**. **Hot-swappable**, operate **in parallel with load sharing**, with **voltage regulation and current limiting**. Efficiency **up to 95%+** |
| 4 | **−48 V DC bus** | Feeds the load, and keeps the **battery on float charge** during normal operation |
| 5 | **Battery bank** | Stores energy, supplies the load during an outage, and **stabilises the DC voltage** |
| 6 | **DC distribution** | Splits the output into branches, each protected by its own **breaker or fuse**, plus the **LVD** contactors |
| 7 | **Monitoring and control** | Tracks AC input, DC output, and battery voltage, current and temperature; controls the charging mode; raises **alarms**; coordinates rectifiers and load balancing |

**What the site actually powers:** the **BBU**, the **RRU**, transmission equipment, monitoring systems, and cooling and auxiliary devices. (Note that air-conditioning is usually an **AC** load, not a DC one, so it is normally *not* protected by the DC battery — a practical detail worth knowing.)

```
  AC mains grid ---+
                   +--> [ ATS ] --> [ AC input distribution ] --> [ SMPS RECTIFIERS ]
  Diesel generator-+   automatic      breakers, SPD,               N+1, hot-swap,
                        transfer      lightning protection          load sharing
                        switch                                            |
                                                                          v
  Solar array ....> [ charge controller ] ..................>  === -48 V DC BUS ===
  (off-grid sites)                                              |        |
                                                                |        v
                                                                |   [ BATTERY BANK ]
                                                                |   24 VRLA cells x 2 V
                                                                v
                                                        [ BLVD / LLVD ]
                                                     low-voltage disconnect
                                                                |
                                                                v
                                                   [ DC distribution: breakers ]
                                                        |        |         |
                                                        v        v         v
                                                    BBU/RRU   transmission  monitoring
                                                                            & auxiliary

   [ MONITORING & CONTROL UNIT ] ....> rectifiers, battery bank, BLVD
```

| Block | What it does |
|---|---|
| **ATS** | switches automatically between **grid and diesel generator** |
| **AC input distribution** | breakers, **SPD** and lightning protection before anything sensitive |
| **SMPS rectifiers** | convert AC to the **−48 V DC** the equipment runs on; **N+1 redundant, hot-swappable, sharing load** |
| **−48 V DC bus** | the common rail everything connects to |
| **Battery bank** | **24 VRLA cells × 2 V = 48 V**, floating on the bus so there is **no break at all** when AC fails |
| **BLVD / LLVD** | **Battery / Load Low-Voltage Disconnect** — sheds non-essential load first, then disconnects the battery before it is damaged by deep discharge |
| **DC distribution** | branch breakers and fuses out to **BBU/RRU**, transmission gear and auxiliaries |
| **Monitoring unit** | alarms, battery health, remote management |

**Why telecom uses −48 V DC, negative with respect to earth** — the question BTCL and
similar exams actually ask. **(1)** The positive terminal is earthed, so the metalwork sits
at **−0 V and the copper conductors are negative**, which greatly **reduces electrolytic
corrosion** of buried cables and connectors. **(2) 48 V is below the ~50 V safety threshold**
for low-voltage wiring, so it is safe to work on. **(3)** It is a long-standing standard
inherited from telephone exchanges, so all telecom equipment expects it. **(4)** The battery
**floats directly across the bus**, giving a genuinely **uninterrupted** supply — no transfer
time whatever, unlike an AC UPS.
*No freely licensed block diagram of a −48 V plant could be found online (the good ones are inside vendor manuals from Vertiv, Eltek and Huawei), so this one is drawn from the written sources cited at the end. Note the key feature: the **battery hangs directly on the DC bus**, it is not switched in — that is what gives zero changeover time.*

### The three operating modes
| Mode | What happens |
|---|---|
| **Normal** | The **rectifiers power the load** and the batteries sit on **float charge**. In a typical site the rectifiers supply power about **95% of the time** |
| **Outage** | The rectifiers stop; the **batteries take over instantly**, and the monitoring system estimates the remaining capacity |
| **Recovery** | The rectifiers restart, the load returns to them, and the batteries recharge — **fast/equalization charging first if deeply discharged, then back to float** |

### The battery bank
- Type: **VRLA (Valve Regulated Lead Acid)** is the telecom standard; lithium-ion is increasingly used at new sites.
- Construction: cells of **2 V each**, connected in series. **24 cells × 2 V = 48 V** (sources also quote strings of 24 to 26 cells).
- Typical backup time: **3 to 8 hours**, depending on configuration.

#### Charging modes
| Mode | Purpose | Typical voltage |
|---|---|---|
| **Float** | Holds the battery full and offsets self-discharge during normal operation | About **2.15 V/cell**, giving a regulated **51.5 V ± 0.5 V** in one common (Indian-style) specification; a US-style plant quotes about **53.5 V** |
| **Equalization / boost** | **Fast charge after a discharge**, and balances differences between cells | Up to about **56 V** in the US-style plant |
| **Temperature compensation** | Adjusts the charging voltage as temperature changes (hot batteries need less voltage) | Varies |

**Be honest in an exam that the exact numbers differ by standard.** Different national specifications and different battery makers quote different float voltages — roughly **2.15 to 2.25 V per cell**. The right answer in practice always comes from the **battery manufacturer's datasheet and the operator's site standard**.

#### LVD — low voltage disconnect (an easy mark)
If a long outage is allowed to drain the battery completely, the battery is permanently damaged. So a contactor called an **LVD** opens at a preset voltage:

| Term | Meaning |
|---|---|
| **LVD** | **Low Voltage Disconnect** — a contactor that **opens when the bus voltage falls to a preset threshold**, shedding load to protect the battery |
| **BLVD** | **Battery-side LVD** — sits between the **battery and the bus** |
| **LLVD** | **Load-side LVD** — sits in the **load path**, and is set to trip **first**, so that **non-critical loads are shed before critical ones** |
| **UVD** | Under-Voltage Disconnect — another name for the same protection |

A typical low-voltage cutoff for the load is around **42 V**. Importantly, the **LVD does not reconnect the load until the rectifier voltage has climbed back to a preset restore point** — otherwise the system would oscillate on and off.

**Memory hook: LLVD sheds the Less important Load first; BLVD finally disconnects the Battery itself.**

#### Sizing the battery — the calculation to practise
```
Required capacity (Ah) = Load current (A) × Backup time (hours) ÷ derating factors
```

**Worked example 1.** A site draws **50 A** and needs **4 hours** of backup.
`50 × 4 = 200 Ah` — and because you must not discharge a lead-acid battery fully, and capacity falls with age and temperature, a real design would choose perhaps **250–300 Ah**.

**Worked example 2 — sizing the rectifier.** A vendor example: a BTS site with a **400 Ah battery set**, a **50 A site load** and **40 A for battery charging** needs:
`50 + 40 = 90 A`, so a **100 A rectifier capacity** is specified.
**The rule to remember: rectifier capacity must cover the load *plus* the battery recharge current**, not just the load.

### Redundancy, protection and reliability
- **N+1 redundancy:** one more rectifier module than strictly needed, so that **even if one module fails the others continue supplying power without interruption**. Modules are **hot-swappable**, so a faulty one is replaced without switching the site off.
- **Protections built into the plant:** input over/under-voltage, output overload and short-circuit, **battery over-discharge** protection, surge and lightning protection, and module redundancy.
- **Earthing and lightning:** telecom sites use a low-resistance earth (commonly specified at **≤ 5 Ω**, and **≤ 1 Ω** for sensitive sites), with a **lightning arrester** on the tower and **SPDs (Surge Protection Devices)** on incoming AC and signal lines. The **positive pole of the DC plant is bonded to earth**.
- **Monitoring parameters:** battery voltage, float voltage, battery current, temperature, battery health and alarm conditions — alongside battery testing and preventive maintenance.
- **Reliability terms:** **MTBF** (Mean Time Between Failures), **MTTR** (Mean Time To Repair), and **availability = MTBF / (MTBF + MTTR)**, usually quoted as "five nines" (99.999%).
- **Power quality terms:** **power factor** and **THD (Total Harmonic Distortion)** — modern rectifiers include power factor correction to avoid polluting the AC supply.

### Off-grid and green sites
Many rural Bangladeshi tower sites have poor or no grid supply, so they use:
- **Solar PV arrays** with a charge controller feeding the same −48 V bus (a **solar hybrid** site),
- a **DG set** that runs only when needed,
- deep-cycle batteries sized for longer autonomy,
- and sometimes **site sharing** between operators to cut total power consumption.

### Related topics already in this file
The component-level theory behind this section is covered elsewhere in this hand-note: **Diodes & Rectifiers (PN Junction, Zener, LED)** for how rectification works, **Battery Types & Charging**, **UPS, Inverters & Backup Power Systems**, **Electrical Safety, Earthing & Shock Protection**, and **Renewable Energy & Solar PV Systems**. Read this section as the *telecom application* of those.

### Common exam traps & quick MCQ facts
- Telecom equipment runs on **−48 V DC** with the **positive pole earthed**.
- The main reason given for the negative polarity is **reduced corrosion** (in electrolysis the positive electrode corrodes).
- Other reasons: **no inversion stage (efficiency)**, **zero switching delay**, **no frequency/phase sync problem**, **safety below 50 V**, **single-pole switching**, **less crosstalk**.
- **48 V = 24 lead-acid cells × 2 V.**
- The chain is **AC mains or DG -> ATS -> AC distribution -> SMPS rectifier -> −48 V bus -> DC distribution -> load**, with the **battery floating on the bus**.
- The plant **behaves like a large UPS**; the battery is **always connected**, so there is **no changeover time**.
- Rectifiers are **hot-swappable, parallel, load-sharing**, with **N+1 redundancy** and efficiency **above 95%**.
- **Float charging** keeps the battery topped up; **equalization/boost** charges fast after a discharge; **temperature compensation** adjusts for heat.
- Float is roughly **2.15–2.25 V per cell**; typical plant float figures quoted are **51.5 V** or **53.5 V**, equalize up to **56 V**, load cutoff around **42 V**.
- **LVD protects the battery from deep discharge**; **LLVD sheds non-critical load first**, **BLVD disconnects the battery**; it **will not reconnect until a preset restore voltage**.
- **Battery Ah = load current × backup hours** (then derate).
- **Rectifier capacity = site load + battery recharge current.**
- Typical backup is **3 to 8 hours**.
- Earth resistance target is commonly **≤ 5 Ω**; lightning arrester and **SPD** protect the site.
- **Availability = MTBF / (MTBF + MTTR).**

### How to answer the previous questions
This topic has no direct previous question in the bank, but the existing **Power Systems & Generation**, **Diodes & Rectifiers**, **Battery Types & Charging** and **UPS, Inverters & Backup Power Systems** topics in this file carry the underlying theory. Likely MCQ forms: "Telecom equipment uses which voltage?" (−48 V DC), "Why is the positive terminal earthed?" (corrosion), "How many 2 V cells make a 48 V string?" (24), "What does LVD protect?" (the battery from deep discharge), "A 50 A load needs 4 hours backup — what battery capacity?" (200 Ah). For a written answer use: why DC and why −48 V (five reasons) -> the block chain with the diagram -> three operating modes -> battery and charging modes -> LVD/BLVD/LLVD -> sizing calculations -> redundancy, earthing and protection -> off-grid solar hybrid.

*Source: GeeksforGeeks has no article on telecom DC power plants, so this section is built from the best available internet sources, all read for this note. EverExceed, "Understanding Telecom Base Station Power Systems: Structure and Working Logic of 48V DC UPS" (why DC avoids an inversion stage, zero switching delay and no frequency/phase sync issue, the five-stage chain of AC input distribution, high-frequency rectifiers, battery storage, DC output distribution and monitoring, 220/380 V AC input, hot-swap and parallel load-sharing rectifiers with 95%+ efficiency, the three operating modes, float/equalization/temperature-compensated charging, the protection list, 3–8 hour backup, and the ~95% of the time figure) — https://www.everexceed.com/blog/understanding-telecom-base-station-power-systems-structure-and-working-logic-of-48v-dc-ups_b815 ; Vertiv/BATTCON, "To LVD or not to LVD… that is the question" (the LVD as a contactor opening at a preset threshold to shed load and preserve the battery, the battery-side versus load-side LVD distinction, and no reconnection until the rectifier reaches its restore point) — https://www.vertiv.com/48dd3b/globalassets/documents/battcon-static-assets/2000/to-lvd-or-not-to-lvd...that-is-the-question.pdf ; Analog Devices, "Building a Better −48 VDC Power Supply for 5G and Next Generation Telecom" (the grid/diesel/ATS/rectifier/battery chain, redundant rectifiers trickle-charging the batteries while supporting the critical load, the plant working as a large UPS, and −48 V remaining the standard because it is perceived to cause less metal corrosion) — https://www.analog.com/media/en/analog-dialogue/volume-57/number-3/building-a-better--48-vdc-power-supply-for-5g-and-next-generation-telecom.pdf ; Yarchive central-office battery notes (float about 53.5 V, equalize up to 56 V, load cutoff about 42 V, and the 24 V bus variant with DC-DC converters) — https://www.yarchive.net/phone/co_battery.html ; an Indian-style telecom SMPS specification (float regulated at 51.5 ± 0.5 V, the corrosion and single-pole-switching and crosstalk reasons for earthing the positive pole, and the battery under-voltage disconnect switch in the distribution shelf) — https://www.scribd.com/document/251528097/SMPS ; a telecom power-plant paper with the rectifier/battery/UVD/breaker block layout — https://arvc.umh.es/documentos/articulos/01295948.pdf ; and a telecomhall practitioner thread for the rectifier sizing example of a 400 Ah battery set with 50 A load plus 40 A charging needing 100 A — https://www.telecomhall.net/t/how-rectifier-module-works/15376 . The earthing resistance targets, MTBF/MTTR availability formula, power factor and THD notes, and the Bangladesh off-grid solar hybrid context are standard knowledge.*
