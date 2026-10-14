# Mechanical Engineering — Hand Note

Source: `all-previous-year-answer/mcq-answers/mechanical-engineering.md` (no all-previous-year-answer/written-answers file exists for this chapter — all Written counts are 0). Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Engineering Mechanics & Strength of Materials (10, 0)](#engineering-mechanics--strength-of-materials-10-0)
2. [Thermodynamics & Heat Transfer (8, 0)](#thermodynamics--heat-transfer-8-0)
3. [Engineering Materials & Manufacturing (7, 0)](#engineering-materials--manufacturing-7-0)
4. [Machining & Workshop Practice (6, 0)](#machining--workshop-practice-6-0)
5. [Industrial & Production Engineering (3, 0)](#industrial--production-engineering-3-0)
6. [Engineering Drawing (1, 0)](#engineering-drawing-1-0)
7. [Fluid Mechanics (1, 0)](#fluid-mechanics-1-0)

# TOPIC which may come in future exam

1. [Fluid Statics, Bernoulli's Theorem & Flow Measurement](#fluid-statics-bernoullis-theorem--flow-measurement-0-0)
2. [IC Engines & Automobile Fundamentals (Otto & Diesel Cycles)](#ic-engines--automobile-fundamentals-otto--diesel-cycles-0-0)
3. [Power Plant Engineering (Rankine & Brayton Cycles)](#power-plant-engineering-rankine--brayton-cycles-0-0)
4. [Machine Design (Gears, Bearings, Springs & Fasteners)](#machine-design-gears-bearings-springs--fasteners-0-0)
5. [CNC Machines & Computer-Aided Manufacturing (CAM)](#cnc-machines--computer-aided-manufacturing-cam-0-0)
6. [Robotics & Mechatronics](#robotics--mechatronics-0-0)
7. [Renewable Energy Systems (Solar & Wind)](#renewable-energy-systems-solar--wind-0-0)
8. [Welding & Joining Processes](#welding--joining-processes-0-0)
9. [Quality Control & Total Quality Management (TQM)](#quality-control--total-quality-management-tqm-0-0)
10. [HVAC (Heating, Ventilation & Air Conditioning) Systems](#hvac-heating-ventilation--air-conditioning-systems-0-0)

---

## Engineering Mechanics & Strength of Materials (10, 0)

### What this topic covers
- **Engineering mechanics** studies forces and motion. It has two halves: **statics** (bodies at rest, forces balanced) and **dynamics** (bodies moving: kinematics = motion only, kinetics = motion + forces).
- **Strength of materials (SOM)** studies how a loaded part (rod, shaft, beam) resists breaking, stretching, twisting or bending.
- Real-life picture: a bridge cable, a car axle (shaft) and a shelf (beam) all need SOM. The cable is in tension, the axle is twisted, the shelf is bent.

| Branch | Studies | Key tools |
|---|---|---|
| **Statics** | bodies **at rest** — forces in equilibrium | **ΣF = 0 and ΣM = 0**, free-body diagrams, **Lami's theorem** (three concurrent forces: F₁/sinα = F₂/sinβ = F₃/sinγ) |
| **Dynamics** | bodies **in motion** | kinematics (v, a), kinetics (**F = ma**) |
| **Strength of materials** | how a material **deforms and fails** under load | stress, strain, elastic constants |
| **Shaft & beam design** | sizing real members | shear force and bending moment diagrams, **section modulus** |

**The definitions that carry most marks:**
- **Stress σ = Force / Area** (N/m² = Pa) · **Strain ε = change in length / original length** (dimensionless)
- **Hooke's law: σ = Eε** — valid only up to the **proportional limit**
- **E** = Young's modulus (tension) · **G** = modulus of rigidity (shear) · **K** = bulk modulus (volume)
- **Poisson's ratio ν = lateral strain / longitudinal strain**, about **0.25-0.35** for metals, max **0.5**
- **E = 2G(1 + ν) = 3K(1 − 2ν)**

**The stress-strain curve** in order: **proportional limit → elastic limit → yield point →
ultimate tensile strength → breaking point**. Up to the **elastic limit** the deformation
**fully recovers**; past it, permanent **plastic** deformation remains — that boundary is the
single most asked feature of the curve. Note that the **UTS is the highest point**, yet
fracture happens later at a *lower* stress, because **necking** reduces the cross-section.

**Factor of safety = ultimate stress / working (allowable) stress** — always greater than 1,
to cover overloads, material variation and unknowns.

**For beams:** bending stress **σ = M·y / I**, and the **section modulus Z = I/y**, so
**σ = M/Z** — which is why an **I-section** is so efficient: it puts material far from the
neutral axis where y is largest. **Bending moment is maximum where shear force crosses
zero**, which is how the two diagrams are linked.

### 1. Statics basics
**Force and equilibrium**
- A force has magnitude, direction and point of application (a vector).
- A body is in **equilibrium** when the sum of all forces = 0 and the sum of all moments = 0.
- **Concurrent forces** = lines of action meet at one point. **Coplanar** = all in one plane.

**Lami's Theorem**
- It applies to **three coplanar, concurrent, non-parallel forces** that keep a body in equilibrium.
- Statement: each force is proportional to the sine of the angle between the other two.
- Formula: **F1 / sin(alpha) = F2 / sin(beta) = F3 / sin(gamma)**, where alpha is the angle between F2 and F3, beta between F1 and F3, gamma between F1 and F2.
- It comes from the sine rule on the closed force triangle.
- Limits: exactly 3 forces; no moments or couples; rigid body; static case only.

*Worked example (GfG style):* three cables meet at a point. The angles opposite the three forces are 60, 90 and 30 degrees, and one tension is 800 N. If 800 N is opposite the 90-degree angle: 800 / sin 90 = 800. Then T2 = 800 x sin 60 = 692.8 N and T3 = 800 x sin 30 = 400 N. The three forces satisfy the theorem.

**Degrees of freedom (DOF)**
- DOF = number of independent motions a body can have.
- A **free rigid body in 3D = 6 DOF**: 3 translations (x, y, z) + 3 rotations (about x, y, z).
- A free rigid body in a **plane = 3 DOF** (2 translations + 1 rotation).
- A fixed support removes DOF. A hinge/pin removes 2 in a plane; a roller removes 1.
- For linkages, the Grubler/Kutzbach idea counts DOF from links and joints: planar F = 3(n - 1) - 2j (n = links including the fixed one, j = lower pairs).

**Kinematics words**
- **Distance/displacement** = how far an object moved. **Velocity** = rate of change of displacement. **Acceleration** = rate of change of velocity. **Speed** = rate of change of distance (scalar).
- So "rate of change of distance of a body" (a previous question) = **speed/velocity**.

### 2. Moment of inertia and radius of gyration
| Term | Meaning | Formula | SI unit |
|---|---|---|---|
| Mass moment of inertia (I) | resistance to angular acceleration | I = sum(m r^2) | **kg m^2** |
| Area (second) moment of inertia (I) | resistance of a cross-section to bending | I = integral(y^2 dA) | **m^4** |
| Polar moment of inertia (J) | resistance of a cross-section to twisting | J = Ix + Iy; solid circle J = pi D^4 / 32 | m^4 |
| Radius of gyration (k) | distance at which all area/mass could be concentrated to give the same I | **k = sqrt(I / A)** (area) or sqrt(I / m) (mass) | m |

- Rectangle (b wide, d deep) about the centroid axis: I = b d^3 / 12. Circle (diameter D): I = pi D^4 / 64.
- Parallel axis theorem: I = I_G + A h^2. Perpendicular axis theorem: Iz = Ix + Iy (flat plates).

### 3. Stress and strain
- **Stress** = force / area (N/m^2 = Pa). Types: tensile, compressive, shear.
- **Strain** = change in dimension / original dimension. It is a **ratio, so it has no unit**.
  - Linear strain = dL / L. Shear strain = angle of twist (radians) = displacement / height. Volumetric strain = dV / V.
- **Hooke's law**: within the elastic (proportional) limit, stress is proportional to strain.

**Elastic constants**
| Constant | Meaning | Formula | Typical value |
|---|---|---|---|
| Young's modulus E | stiffness under normal stress | E = stress / strain = F L / (A dL) | steel about 200-210 GPa |
| **Modulus of rigidity G** (shear modulus) | stiffness under shear stress | **G = shear stress / shear strain** | steel about 79 GPa |
| Bulk modulus K | resistance to uniform volume change | K = -dP / (dV / V) | |
| Poisson's ratio v | lateral strain / axial strain (magnitude) | v = - lateral / longitudinal | 0 to 0.5 (rubber 0.49, cork 0) |

**Relations (very common in MCQ)**
- **E = 2G (1 + v)**
- **E = 3K (1 - 2v)**
- **E = 9KG / (3K + G)**
- G = 3K(1 - 2v) / [2(1 + v)]
- Poisson's ratio is dimensionless. v = 0.5 means perfectly incompressible. Volumetric strain under tension = longitudinal strain x (1 - 2v).

### 4. Stress-strain curve (ductile metal, e.g. mild steel)
```
 stress
   |            UTS .--.
   |        Y   .-''     '.   fracture
   |   P  .--'' (yield)     'x
   | .-'
   |/  proportional limit (Hooke's law straight line)
   +-------------------------------- strain
```
1. **Proportional limit (A)**: straight line, Hooke's law valid.
2. **Elastic limit**: on unloading, the body returns fully to its original shape. Slope of the elastic region = **Young's modulus**.
3. **Yield point**: plastic (permanent) deformation starts. Yield strength is often taken at 0.2 percent offset strain.
4. **Plastic region / strain hardening**: material gets stronger as it is deformed.
5. **Ultimate tensile strength (UTS)**: maximum stress the material can carry.
6. **Necking, then fracture point**: the bar thins locally and breaks.

| | Ductile | Brittle |
|---|---|---|
| Examples | mild steel, copper, aluminium, gold | glass, cast iron, concrete, ceramic |
| Yield point | clear | none |
| Plastic deformation before failure | large | almost none |
| Warning before failure | yes (necking) | no, sudden |
| Strong in | tension and compression | compression (weak in tension) |

### 5. Worked examples
**Example A: modulus of rigidity.** A 5 cm metal cube; tangential force 10^4 kgf; top face moves 0.03 mm.
- Area = 25 x 10^-4 m^2. Shear stress = (10^4 x 9.8) / (25 x 10^-4) = 3.92 x 10^7 N/m^2.
- Shear strain = 0.03 mm / 50 mm = 6 x 10^-4.
- G = 3.92 x 10^7 / 6 x 10^-4 = **6.53 x 10^10 N/m^2**.

**Example B: E from G.** G = 30 GPa, v = 0.25. E = 2G(1 + v) = 2 x 30 x 1.25 = **75 GPa**.

**Example C: wire under load.** Steel wire L = 3 m, A = 2 x 10^-6 m^2, load 600 N, Y = 2 x 10^11 N/m^2.
- Stress = 600 / 2 x 10^-6 = 3 x 10^8 Pa. Strain = 3 x 10^8 / 2 x 10^11 = 1.5 x 10^-3. Extension = 1.5 x 10^-3 x 3 = **4.5 mm**.

**Example D: Poisson's ratio.** Longitudinal strain 0.02, v = 0.6 gives lateral strain = 0.6 x 0.02 = **0.012**.

**Example E: shear on a cube.** Side 0.1 m, force 200 N, top moves 0.001 m, area 0.01 m^2. Shear strain 0.01; shear stress 2 x 10^4 Pa; G = 2 x 10^6 Pa.

### 6. Beams: shear force and bending moment
- **Shear force (SF)** = algebraic sum of vertical forces on one side of a section. **Bending moment (BM)** = algebraic sum of moments of the forces on one side of the section.
- Relations: **dM/dx = V** (slope of the BM diagram = shear force) and **dV/dx = -w** (load intensity).
- **Where SF = 0 (or changes sign), BM is maximum or minimum.** This is a favourite MCQ.
- Simply supported beam, central point load W, span L: max BM = WL/4 at centre. UDL w over span L: max BM = wL^2/8 at centre.
- Cantilever, end load W: max BM = WL at the fixed end. Cantilever with UDL: wL^2/2.
- **Bending equation:** M / I = sigma / y = E / R. So sigma = M y / I, and with Z = I / y_max, **sigma_max = M / Z**.
- **Section modulus Z = I / y_max**: rectangle b d^2 / 6; **solid circle pi D^3 / 32**; hollow circle pi (D^4 - d^4) / (32 D).

### 7. Shafts and torsion
- Torsion equation: **T / J = tau / r = G theta / L**.
- Solid shaft: J = pi D^4 / 32; polar section modulus Zp = pi D^3 / 16; T = (pi / 16) tau D^3.
- Power transmitted: **P = 2 pi N T / 60** (N in rpm, T in N m, P in watts).
- A shaft is designed on **both strength (shear stress limit) and rigidity (angle of twist limit)**; the larger diameter from the two checks is chosen.
- Hollow shafts give more strength per unit weight than solid shafts of the same material.

### 8. Principal planes and stresses
- A **principal plane** is a plane that carries **zero shear stress**. The normal stress on it is a **principal stress** (max and min normal stress).
- Principal planes are 90 degrees apart. Maximum shear stress acts on planes 45 degrees to the principal planes: tau_max = (sigma1 - sigma2) / 2.
- Mohr's circle is the graphical way to find these.

### Advantages / limitations of mechanical-property testing
- **Advantages:** ensures safety, verifies material standards, predicts durability under repeated load.
- **Limitations:** properties change with temperature, composites are anisotropic, and properties drift with fatigue, aging and wear.

### Common exam traps & quick MCQ facts
- Lami's theorem needs **three coplanar concurrent** forces (not parallel, not 4 forces).
- A free rigid body in space has **6 DOF**; in a plane **3 DOF**.
- Shear stress / shear strain = **modulus of rigidity (G)**; normal stress / normal strain = Young's modulus.
- E = 2G(1 + v); Poisson's ratio has **no unit**; theoretical range -1 to 0.5, usual 0 to 0.5.
- Strain has no unit. Stress unit = Pa = N/m^2.
- Radius of gyration **k = sqrt(I / A)**.
- Section modulus of a solid shaft of diameter D = **pi D^3 / 32** (bending); polar modulus = pi D^3 / 16 (torsion).
- Shear stress on a **principal plane = 0**.
- When shear force = 0, **bending moment is max/min**.
- Shafts are designed for **strength and rigidity** together.
- Toughness = area under the stress-strain curve; yield strength uses 0.2 percent offset.
- Brittle materials show no yield point; ductile ones neck.
- Mass moment of inertia unit = kg m^2; area moment = m^4.

### How to answer the previous questions
- **Unit of moment of inertia:** kg m^2 for mass (m^4 for area moment). Pick the option with kg-m^2 if mass is meant.
- **Ratio of shear stress to shear strain:** modulus of rigidity (shear modulus, G).
- **Degree of freedom:** a free rigid body in 3D has 6 (3 translation + 3 rotation); in 2D it has 3.
- **Lami's theorem applies to:** three coplanar, concurrent (non-parallel) forces in equilibrium.
- **Radius of gyration:** k = sqrt(I / A).
- **Section modulus of a solid shaft, dia D:** pi D^3 / 32 (Z = I / y = (pi D^4 / 64) / (D / 2)).
- **Shaft design basis:** strength and rigidity (both).
- **Shear stress on a principal plane:** zero.
- **Rate of change of distance:** speed / velocity (acceleration is rate of change of velocity).
- **Shear force zero, bending moment:** maximum (or minimum) - because dM/dx = V.

*Source (GfG): Modulus of Rigidity, Stress-Strain Curve, Lami's Theorem, Poisson's Ratio, Modulus of Elasticity — https://www.geeksforgeeks.org/modulus-of-rigidity/ , https://www.geeksforgeeks.org/physics/stress-strain-curve/ , https://www.geeksforgeeks.org/physics/lamis-theorem/ , https://www.geeksforgeeks.org/physics/poissons-ratio/ , https://www.geeksforgeeks.org/physics/modulus-of-elasticity/ . Beam, torsion, principal-plane and DOF formulas are standard textbook facts (not from GfG pages fetched; DOF/Grubler from a general web search).*

**Previous MCQ questions:**
- **Moment of Inertia এর একক হলো-** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*
- **শিয়ার পীড়ন ও শিয়ার বিকৃতি এর অনুপাত হলো–** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*
- **Degree of freedom কতটি?** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*
- **Lami's Theorem কি ধরনের বলের ক্ষেত্রে প্রযোজ্য?** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*
- **রেডিয়াস অফ জাইরেশন (k) হলো-** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*
- **D ব্যাস বিশিষ্ট একটি সলিড শ্যাফটের সেকশন মডুলাস হল-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*
- **কিসের ভিত্তিতে শ্যাফট ডিজাইন করা হয়?** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*
- **প্রধান তলে শিয়ার স্ট্রেস হল-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*
- **একটি বস্তুর দূরত্ব পরিবর্তন হারকে বলা হয়-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*
- **একটি সেকশনের যখন শেয়ার ফোর্স শূন্য তখন বেন্ডিং মোমেন্ট।** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*

## Thermodynamics & Heat Transfer (8, 0)

### What this topic covers
- **Thermodynamics** studies energy, heat and work and how they convert into each other. **Heat transfer** studies how heat moves (conduction, convection, radiation).
- Together they explain engines, refrigerators, boilers, compressors and AC. These are classic mechanical-engineering exam favourites.
- Analogy: a car engine turns fuel heat into motion (First Law); a fridge pumps heat from inside to outside using electricity.

```
              Q in                                  W out
        ------------->  [  SYSTEM   ]  ------------->
         heat added      dU = change      work done
                        in internal       by the system
                           energy

                    Q  =  dU  +  W          <-- FIRST LAW
              (energy in = energy stored + energy out)
```

| Law | Statement | What it really says |
|---|---|---|
| **Zeroth** | if A is in thermal equilibrium with C, and B with C, then **A and B are in equilibrium with each other** | this is what makes a **thermometer** possible |
| **First** | **Q = ΔU + W** | **energy is conserved** — a machine cannot create energy, so a **100%-efficient perpetual motion machine of the first kind is impossible** |
| **Second** | heat cannot flow **by itself** from a colder to a hotter body (Clausius); **no engine can convert all heat into work** (Kelvin-Planck) | **entropy of the universe always increases**; efficiency < 100% always |
| **Third** | entropy approaches a constant as temperature → **absolute zero** | absolute zero is unreachable |

**Sign convention that trips people up:** **heat added to** the system is **positive**, and
**work done by** the system is **positive**.

**Carnot efficiency — the ceiling no real engine can beat:**
> **η = 1 − T_cold / T_hot**, with temperatures in **kelvin**

**The three modes of heat transfer:**

| Mode | Needs a medium? | Mechanism | Law |
|---|---|---|---|
| **Conduction** | **yes**, solids mainly | molecule-to-molecule, no bulk movement | **Fourier: Q = −kA(dT/dx)** |
| **Convection** | **yes**, fluids | the **fluid itself moves**, carrying heat | **Newton: Q = hAΔT** |
| **Radiation** | **no** — works through vacuum | electromagnetic waves | **Stefan-Boltzmann: Q = σεAT⁴** |

That middle column is the usual question: **only radiation needs no medium**, which is how
the sun's heat reaches the earth.

### 1. Basic terms
| Term | Meaning |
|---|---|
| System | the part of the universe we study |
| Surroundings | everything outside the system |
| Open system | exchanges energy and matter (boiling pot, turbine) |
| Closed system | exchanges energy only (sealed bottle, piston-cylinder) |
| Isolated system | exchanges neither (thermos flask) |
| State function | depends only on start and end (internal energy, enthalpy, entropy). Heat and work are **path functions** |
| Atmospheric pressure | **1 atm = 1.033 kgf/cm^2 = 760 mm Hg = 101.325 kPa = 14.7 psi** |

### 2. The laws of thermodynamics
- **Zeroth law:** if A and B are each in thermal equilibrium with C, then A and B are in equilibrium with each other. This is the basis of temperature measurement.
- **First law:** energy cannot be created or destroyed, only changed in form. **Q = dU + W**.
- **Second law:** heat does not flow by itself from cold to hot; no heat engine can convert all heat into work (Kelvin-Planck); a refrigerator needs work input (Clausius). It also gives the direction of processes and the maximum possible efficiency.
- **Third law:** entropy of a perfect crystal is zero at absolute zero.

### 3. First law in detail
- **Q = dU + W**. Q = heat added to the system, dU = change of internal energy, W = work done **by** the system.
- Pressure-volume work at constant pressure: **W = P dV**. Expansion (dV > 0) gives positive W (system does work). Compression gives negative W (work done on the system).
- Sign convention used here: heat added = +, work done by system = +. (Some books write dU = Q + W with W done *on* the system. Always check the convention in the question.)
- Internal energy is a state function. Heat gained raises U; work done by the system lowers U.
- Limitation: the first law does not say which direction a process goes and does not give maximum engine efficiency. A "perpetual motion machine of the first kind" (work without energy input) is impossible.

**Worked examples**
1. Q = 2000 J added, system does W = 1500 J. dU = 2000 - 1500 = **500 J**.
2. Constant volume, Q = 30 J. W = P dV = 0, so dU = **30 J** (all heat raises internal energy).
3. A gas absorbs 20 J and pushes a lid with force 4 N through 3 m. W = 4 x 3 = 12 J. dU = 20 - 12 = **8 J**.
4. Heat lost = 45 J (Q = -45) and 450 J of work is done on the gas. With dU = Q + W(on) = -45 + 450 = **405 J**.

### 4. Thermodynamic processes
| Process | What is constant | Key relation | Work | First law result |
|---|---|---|---|---|
| Isothermal | T | PV = constant (Boyle) | W = Q | dU = 0 |
| **Adiabatic** | no heat exchange (Q = 0) | **P V^gamma = constant**, gamma = Cp / Cv | W = -dU | dU = -W |
| Isochoric | V | P / T = constant | W = 0 | dU = Q |
| Isobaric | P | V / T = constant | W = P (V2 - V1) | Q = dU + W |
| Cyclic | returns to start | closed loop on P-V diagram | net W = net Q | dU = 0 |

- Adiabatic: also T V^(gamma-1) = constant and T^gamma / P^(gamma-1) = constant. On a P-V graph the adiabatic curve is **steeper** than the isothermal one.
- Cp - Cv = R. Cp is always bigger than Cv because at constant pressure the heat also does expansion work. For air gamma is about 1.4.
- **Adiabatic expansion of a gas follows P V^gamma = C** (the answer to the previous question). Adiabatic compression heats the gas (used in diesel engines).

### 5. Entropy (short)
- Entropy S measures disorder; dS = dQ / T for a reversible process. In an isolated system entropy never decreases (dS >= 0).
- Carnot efficiency (best possible engine between T_hot and T_cold in kelvin) = **1 - T_cold / T_hot**.

### 6. Vapour-compression refrigeration cycle
```
   Evaporator  --(low-pressure vapour)-->  Compressor
      ^                                       |
 (cold liquid+vapour)                    (hot high-pressure vapour)
      |                                       v
 Expansion valve  <--(high-pressure liquid)-- Condenser
```
| Step | Component | What happens |
|---|---|---|
| 1 | **Compressor** | raises refrigerant pressure and temperature (needs work input) |
| 2 | **Condenser** | hot gas rejects heat to the surroundings and becomes liquid |
| 3 | **Expansion valve** | pressure and temperature fall suddenly (throttling) |
| 4 | **Evaporator** | cold refrigerant **absorbs heat** from the space and turns to vapour (this makes the cooling effect) |

- So the refrigerant absorbs heat in the **evaporator** (during evaporation).
- **COP = refrigerating effect / work input = Q_L / W**. For a heat pump COP = Q_H / W. COP can be greater than 1 because the machine only moves heat; it does not make it.
- Domestic refrigerator COP is **greater than 1** (typically 2 to 4).
- Ideal (Carnot) refrigerator COP = T_L / (T_H - T_L).
- Refrigerants: CFC (ozone-depleting, phased out), HCFC (being phased out), HFC (no ozone damage but high global warming), hydrocarbons such as R-290 propane and R-600a isobutane (low impact but flammable), ammonia (industrial, toxic). Good refrigerants have zero ODP and low GWP.

**COP example:** a fridge removes 600 J from the cold space using 200 J of work. COP = 600 / 200 = **3**. Heat rejected in the condenser = 600 + 200 = 800 J.

### 7. IC engine and compressors (exam facts)
- In an **internal combustion (IC) engine the fuel burns inside the cylinder**, and the hot expanding gases push the piston directly. In an external-combustion engine (steam engine) fuel burns outside.
- Compressor types:
  - **Positive displacement:** reciprocating (piston), rotary vane, screw, lobe. They trap a fixed volume of gas and squeeze it.
  - **Non-positive displacement (dynamic):** **centrifugal and axial** compressors. They raise pressure by giving the gas velocity with spinning blades.

### 8. Boilers (short)
- A boiler turns water into steam at high pressure. Mandatory fittings: **water level indicator (gauge glass)**, pressure gauge, safety valve, fusible plug, feed check valve, blow-off cock, stop valve.
- The **water level indicator** shows the correct water level at any moment (answer to the previous question).
- Low water level overheats the shell and can cause explosion.

### 9. Heat transfer
| Mode | How heat moves | Law / formula | Example |
|---|---|---|---|
| **Conduction** | through solids by molecule contact, no bulk motion | **Fourier's law: Q = -k A dT/dx** | heat along a metal rod |
| **Convection** | by moving fluid | **Newton's law of cooling: Q = h A (Tw - Tf)** | hot air rising from a heater |
| **Radiation** | by electromagnetic waves, no medium needed | **Stefan-Boltzmann: Q = sigma e A T^4** | sunlight reaching earth |

- Plane wall: **Q = k A (T1 - T2) / x**. Thermal resistance R = x / (k A), so Q = (T1 - T2) / R (like Ohm's law).
- k in W/(m K). Metals have high k; air and insulators have low k.

**Worked examples**
1. Plane wall x = 0.15 m, A = 4.5 m^2, k = 9.5 W/mK, T1 = 125 C, T2 = 35 C: Q = 9.5 x 4.5 x 90 / 0.15 = **25 650 W**.
2. Oven wall x = 0.36 m, k = 0.6, A = 2 m^2: R = 0.36 / (0.6 x 2) = 0.3 K/W. With 700 C inside and 180 C outside, Q = 520 / 0.3 = **1733 W**.
3. Convection: h = 18 W/m^2K, A = 1.6 m^2, plate 280 C, air 15 C: Q = 18 x 1.6 x 265 = **7632 W**.

### Advantages / disadvantages of refrigeration and AC
- **Advantages:** preserve food and medicine, comfortable rooms, precise temperature control for industry and data centres.
- **Disadvantages:** some refrigerants harm ozone or add to global warming, high electricity use, need regular maintenance, high first cost.

### Common exam traps & quick MCQ facts
- First law: **Q = dU + W**; it is energy conservation.
- 1 atm = **1.033 kgf/cm^2** = 101.325 kPa = 14.7 psi.
- Adiabatic = **no heat exchange**; law **P V^gamma = C**, gamma = Cp / Cv.
- Isothermal: dU = 0. Isochoric: W = 0. Isobaric: constant P.
- Refrigerant absorbs heat in the **evaporator**; rejects it in the **condenser**.
- COP of a domestic refrigerator is **> 1**.
- Centrifugal and axial compressors are **non-positive displacement**.
- IC engine: combustion **inside the cylinder**.
- Boiler water level is read on the **water level indicator**.
- Heat and work are path functions; internal energy is a state function.
- Carnot efficiency uses **absolute temperature (kelvin)**.
- Radiation needs no medium; conduction needs a solid contact.

### How to answer the previous questions
- **Where does the refrigerant absorb heat:** in the evaporator.
- **One atmosphere equals:** 1.033 kgf/cm^2 (or 101.325 kPa, 760 mm Hg, 14.7 psi).
- **Where does fuel burn in an IC engine:** inside the engine cylinder.
- **Which instrument shows correct boiler water level:** water level indicator (gauge glass).
- **COP of a domestic refrigerator:** greater than 1.
- **Non-positive displacement compressor:** centrifugal (or axial).
- **First law is expressed by:** Q = dU + W (dQ = dU + dW).
- **Adiabatic expansion law:** P V^gamma = constant.

*Source (GfG): First Law of Thermodynamics, Thermodynamic Processes, Heat Conduction Formula, Refrigeration and Air Conditioning — https://www.geeksforgeeks.org/physics/first-law-of-thermodynamics/ , https://www.geeksforgeeks.org/thermodynamic-processes/ , https://www.geeksforgeeks.org/heat-conduction-formula/ , https://www.geeksforgeeks.org/electrical-engineering/refrigeration-and-air-conditioning/ . Boiler fittings, compressor classes, COP formulas, Carnot and radiation formulas are standard textbook facts (not from the fetched GfG pages).*

**Previous MCQ questions:**
- **একটি হিমায়ন চক্রের হিমায়ক কর্তৃক তাপ শোষিত হয়** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*
- **এক বায়ুমন্ডলীয় চাপ সমান-** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*
- **IC ইঞ্জিনের জ্বালানী দহন ঘটে-** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*
- **যে কোন মুহূর্তে বয়লারের পানির সঠিক লেভেল জানা যায় যে যন্ত্রের সাহায্যে সেটি হল-** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*
- **ডোমেস্টিক রেফ্রিজারেটরের কো-এফিসিয়েন্ট অফ পারফরমেন্স (COP) হলো-** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*
- **কোনটি নন-পজিটিভ ডিসপ্লেসমেন্ট কম্প্রেসর** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*
- **থার্মোডাইনামিক্স এর প্রথম সূত্রটি কোন সমীকরণ দ্বারা প্রকাশ করা হয়।** *[BPSC Senior Instructor (MEW) 2021 compact it 146 (ET: N/A)]*
- **একটি গ্যাসের রুদ্ধতাপীয় প্রসারণ কোন সূত্র দ্বারা প্রকাশ করা হয়-** *[BPSC Senior Instructor (MEW) 2021 compact it 147 (ET: N/A)]*

## Engineering Materials & Manufacturing (7, 0)

### What this topic covers
- The **mechanical properties** of engineering materials (how a material reacts to force), the **families of materials** (metals, polymers, ceramics, composites) and basic **manufacturing / casting** methods used to shape them.
- Analogy: choosing a material is like choosing a shoe. Rubber stretches, glass cracks, steel carries load. You pick the property you need.

| Property | Definition | Test / example |
|---|---|---|
| **Ductility** | can be drawn into a **wire** (large plastic deformation in **tension**) | copper, aluminium |
| **Malleability** | can be hammered into **sheets** (plastic deformation in **compression**) | gold, lead |
| **Hardness** | resists **indentation, scratching and wear** | **Brinell, Rockwell, Vickers** |
| **Toughness** | absorbs **energy** before fracturing — strength **and** ductility together | **Izod, Charpy** impact tests |
| **Brittleness** | fractures with **little or no** plastic deformation — the opposite of ductility | cast iron, glass |
| **Elasticity** | returns to its original shape when unloaded | rubber, spring steel |
| **Plasticity** | retains the deformed shape permanently | clay, hot metal |
| **Stiffness** | resists elastic deformation — measured by **Young's modulus E** | steel is stiffer than aluminium |
| **Fatigue** | fails under **repeated cyclic loading** well below the static strength | rotating shafts |
| **Creep** | slowly deforms under a **constant load at high temperature** | turbine blades |

**The pairs examiners deliberately confuse:** **ductility is tension, malleability is
compression** — lead is very malleable but not very ductile. **Hardness is resistance to a
surface dent; toughness is energy absorbed before breaking** — and they often oppose each
other, since a very hard material (glass, hardened steel) is usually **brittle**. **Strength
is the stress it can carry; stiffness is how little it stretches.**

| Family | Bonding | Character | Examples |
|---|---|---|---|
| **Metals** | metallic | **ductile, tough, conductive** | steel, aluminium, copper |
| **Polymers** | covalent chains | light, corrosion-proof, **low strength and melting point** | plastics, rubber |
| **Ceramics** | ionic/covalent | **very hard, heat-resistant, brittle** | glass, brick, alumina |
| **Composites** | two or more combined | **best of both** — high strength-to-weight | **FRP**, concrete, carbon fibre |

**Steel is iron + carbon**, and the carbon content decides everything: **low carbon
(<0.3%)** is soft and weldable, **medium (0.3-0.6%)** is stronger, **high (0.6-1.5%)** is
hard but brittle, and above about **2% it is cast iron** — hard, brittle and good in
compression. **Heat treatments:** **annealing** softens and relieves stress, **hardening**
(quenching) makes it hard and brittle, **tempering** after hardening restores some toughness,
and **normalising** refines the grain.

### 1. Mechanical vs physical properties
- **Mechanical properties** describe response to load: strength, hardness, ductility, malleability, toughness, brittleness, stiffness, resilience, creep, fatigue, wear resistance.
- **Physical properties** do not need a load: density, melting point, thermal and electrical conductivity, colour.
- So **hardness is a mechanical property**; density is not.

### 2. Key mechanical properties (14 listed by GfG)
| Property | Meaning | Example / note |
|---|---|---|
| Yield strength | stress at which permanent deformation starts | |
| Tensile strength (UTS) | maximum stress before breaking in tension | |
| **Ductility** | can be drawn into a thin **wire** under tension | gold, silver, copper, mild steel, aluminium |
| **Malleability** | can be hammered / rolled into thin **sheet** | gold, lead, tin, aluminium, copper, soft steel, wrought iron |
| Brittleness | breaks with almost no plastic deformation | glass, ceramic, cast iron |
| Hardness | resistance to scratching, indentation, wear | tests: Brinell, Rockwell, Vickers, Knoop, Shore (rubber) |
| Toughness | energy absorbed before fracture (area under stress-strain curve, impact) | mild steel is tougher than glass |
| Resilience | energy stored in the elastic range (area up to the elastic limit) | springs |
| Stiffness | resistance to elastic deformation (high Young's modulus) | steel is stiffer than rubber |
| Creep | slow, permanent deformation under constant load at high temperature | turbine blades, boilers |
| Fatigue | failure under repeated (cyclic) load, even below yield strength | aircraft parts, shafts |
| Wear resistance | resistance to surface material loss by rubbing | gears, bearings |
| Thermal expansion | size change with temperature | rail gaps |
| Poisson's ratio | lateral strain / axial strain | 0 to 0.5 |

- Property pairs: ductile vs brittle; malleable vs brittle; tough vs brittle; hard vs soft; elastic vs plastic.
- Testing: **tensile test** (stress-strain curve), **hardness test** (indenter), **impact test** (Charpy / Izod, gives toughness), **fatigue test** (cyclic load).
- Factors that change properties: composition, crystal structure, heat treatment, processing, temperature, loading rate.

### 3. Families of engineering materials
| Family | Examples | General behaviour |
|---|---|---|
| Ferrous metals | cast iron, wrought iron, steels | strong, cheap, rust unless protected |
| Non-ferrous metals | copper, aluminium, zinc, brass, bronze | light or conductive, corrosion resistant |
| **Polymers** | plastics, **rubber** | light, insulating, low strength |
| Ceramics | glass, porcelain, concrete | hard, brittle, heat resistant |
| Composites | fibre glass, carbon fibre, reinforced concrete | combine properties, often anisotropic |

- **Rubber is an elastomer**: a polymer that can stretch a lot and spring back. Poisson's ratio of rubber is about 0.49.
- **Carbon content** decides the steel/iron class: wrought iron (almost no carbon, below about 0.1 percent), mild steel (about 0.1-0.3 percent), medium and high carbon steel (up to about 1.5 percent), **cast iron (about 2 to 4 percent)** (not from GfG).
- **Gears** are normally made of **steel** (also cast iron and bronze for some uses): good strength and fatigue resistance, and the surface can be hardened.
- Among common metals, **copper** has the highest ductility of mild steel, copper, zinc and aluminium in typical exam options (gold and silver are higher still if listed).

### 4. Cast iron types (not from GfG)
| Type | Carbon form | Note |
|---|---|---|
| Grey cast iron | graphite flakes | brittle in tension, good machinability and vibration damping |
| White cast iron | cementite (iron carbide) | very hard, brittle |
| Malleable cast iron | temper carbon nodules, made by heat-treating white iron | more ductile |
| Ductile (nodular, SG) iron | round graphite spheroids | strong and ductile |

### 5. Casting: the core manufacturing method
**Casting** = pour molten metal into a mould cavity, let it solidify, take out the part.

**Basic steps:** make the **pattern** -> make the mould (sand around the pattern) -> melt metal -> pour -> cool and solidify -> remove, clean, finish.

| Method | How it works | Notes |
|---|---|---|
| **Sand casting** | sand mould around a (reusable) pattern | cheap, any size, rough surface |
| **Cupola furnace** | vertical shaft furnace; **pig iron + scrap + coke + limestone flux** charged in layers, air blast from the bottom | the standard furnace for **cast iron** |
| **Investment (lost-wax) casting** | **wax pattern** is dipped in ceramic slurry to build a shell; wax is melted out; molten metal fills the cavity | very precise, smooth, no parting line, good for turbine blades and jewellery; costly |
| Die casting | molten metal forced into a steel die under pressure | good accuracy, for low-melting alloys |
| Centrifugal casting | metal poured into a spinning mould | pipes, rings |

- **Pattern used in investment casting = wax (expendable, "lost") pattern.** It is destroyed in each cast, so a new wax pattern is made every time. Wax or plastic patterns are made by injecting into a metal die.
- Other pattern types in sand casting: solid, split, match-plate, loose-piece, gated, skeleton and sweep patterns (not from GfG). Patterns are made slightly larger than the part (shrinkage allowance) and tapered (draft allowance).

```
 Wax pattern -> dip in ceramic slurry -> dry shell -> melt out wax
        -> fire shell -> pour molten metal -> break shell -> finished part
```

### 6. Worked examples
- **Toughness vs strength:** two bars have the same UTS. Bar A has a long plastic region; bar B breaks right after yield. Area under the curve is larger for A, so A is **tougher**.
- **Choosing material:** a part must be drawn into wire - pick a ductile metal (copper). A part must be rolled into sheet - pick a malleable metal (aluminium).
- **Choosing a casting method:** thousands of precise turbine blades need an investment casting; a rough large pipe fitting is fine with sand casting.

### Advantages / disadvantages
- **Ductile / malleable materials:** easy to draw and roll, but often lower hardness than brittle high-hardness materials.
- **Casting (general):** complex shapes, internal cavities, one-piece large parts, cheap for medium to large quantity. But patterns and moulds take time and money, and handling molten metal is hazardous.
- **Investment casting:** very precise, no flash or parting line, but costly and labour-heavy.

### Common exam traps & quick MCQ facts
- Ductility = wire; malleability = sheet. Do not mix them.
- **Hardness is a mechanical property**; density, melting point are physical.
- **Cupola furnace -> cast iron.** Blast furnace -> pig iron. Crucible and electric arc furnaces -> steel and non-ferrous (not from GfG).
- **Investment casting -> wax pattern.**
- **Rubber = elastomer.**
- Gears -> steel.
- Toughness = energy to fracture (impact test); resilience = elastic energy only.
- Creep = slow deformation at high temperature; fatigue = cyclic loads.
- Brittle materials: glass, cast iron, ceramic - no yield point.
- Cast iron carbon is about 2 to 4 percent (not from GfG).
- Hardness tests: Brinell, Rockwell, Vickers.
- Poisson's ratio of rubber is about 0.49.

### How to answer the previous questions
- **What is generally used to make gears:** steel (strong, wear and fatigue resistant, can be case hardened).
- **Property that lets metal be hammered into sheet:** malleability.
- **Furnace used for cast iron:** cupola furnace.
- **Pattern used in investment casting:** wax (expendable, lost wax) pattern.
- **Another name for rubber:** elastomer (a polymer).
- **Metal with highest ductility:** choose copper among mild steel, copper, zinc, aluminium (gold if offered).
- **Which is a mechanical property:** the option from strength, hardness, toughness, ductility, malleability, creep, fatigue (not density or colour).

*Source (GfG): Mechanical Properties of Engineering Materials — https://www.geeksforgeeks.org/electrical-engineering/mechanical-properties-of-engineering-materials/ . No GfG page was found for cupola furnace, cast iron types, pattern types or investment casting (searches returned non-GfG results), so those parts are (not from GfG): standard workshop-technology facts supported by a general web search.*

**Previous MCQ questions:**
- **গিয়ার তৈরিতে সাধারণত ব্যবহৃত হয়-** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*
- **ধাতুর যে ধর্মের কারনে পিটিয়ে পাত (sheet) এ পরিণত করা যায় তা হল-** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*
- **Cast Iron তৈরিতে ব্যবহৃত ফার্নেস হল-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*
- **Investment casting ব্যবহৃত হয় কোন Pattern?** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*
- **Rubber এর অপর নাম-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*
- **কান ধাতুর Duetility সর্বোচ্চ?** *[BPSC Senior Instructor (MEW) 2021 compact it 146 (ET: N/A)]*
- **কোনটি Mechanical Property?** *[BPSC Senior Instructor (MEW) 2021 compact it 146 (ET: N/A)]*

## Machining & Workshop Practice (6, 0)

### What this topic covers
- The common **machine tools** (lathe, drilling machine, shaper, planer, milling, grinding) and **workshop concepts** (tool material, screw threads, centres, kinematic pairs) used to physically shape metal parts by removing chips.
- Analogy: a lathe is like a potter's wheel for metal. The work spins and a fixed tool shaves it. A planer is like a carpenter's plane fixed in place while the wood slides under it.

| Machine | What moves | Operations | Produces |
|---|---|---|---|
| **Lathe** | the **workpiece rotates**, the tool is fed | **turning, facing, threading, knurling, parting, taper turning** | **cylindrical** parts |
| **Drilling machine** | the **tool rotates** | **drilling, reaming** (finishing a hole), **boring** (enlarging), **counterboring, tapping** | holes |
| **Milling machine** | the **multi-point cutter rotates**, the table feeds | slots, flats, **gears**, keyways | flat and formed surfaces |
| **Shaper** | the **tool reciprocates** | flat surfaces | **small** flat work |
| **Planer** | the **workpiece reciprocates** | flat surfaces | **large** flat work |
| **Grinding machine** | abrasive wheel rotates | finishing | **very smooth, accurate** surfaces |

**Lathe vs drilling is the classic one-liner: on a lathe the *job* rotates and the tool is
stationary; on a drill the *tool* rotates and the job is clamped still.** And **shaper vs
planer: in a shaper the tool reciprocates (small jobs), in a planer the table reciprocates
(large jobs)** — which is the other pair reliably asked.

**Single-point vs multi-point cutting:** a lathe and a shaper use a **single-point** tool;
milling, drilling and grinding use **multi-point** cutters, which remove material faster.

**The main parts of a lathe** — often asked directly: **bed, headstock** (holds the spindle
and drive), **tailstock** (supports the far end, holds drills), **carriage** (carries the
tool and feeds it), and the **lead screw** (drives the carriage for threading). Work is held
in a **3-jaw self-centring chuck** (round work) or a **4-jaw independent chuck** (irregular
work).

**Cutting speed V = πDN/1000 m/min**, where D is in mm and N in rpm. **Coolant** is used to
remove heat, reduce friction and extend tool life; **tool materials** in order of capability
are **HSS → carbide → ceramic → diamond**.

### 1. Basic idea of machining
- **Machining** removes extra material (chips) with a harder cutting tool to get the final size and finish.
- Every machine has a **primary (cutting) motion** and a **feed motion**.

| Machine | Work | Tool | Cutting motion |
|---|---|---|---|
| Lathe | rotates | single-point, fixed (feeds along/across) | work rotation |
| Drilling machine | fixed | drill rotates and feeds down | tool rotation |
| Shaper | fixed (small, table feeds sideways) | **reciprocates** | tool stroke |
| **Planer** | **reciprocates (moves back and forth)** | **fixed** (feeds sideways) | work stroke |
| Milling | feeds | multi-tooth cutter rotates | tool rotation |
| Grinding | feeds | abrasive wheel rotates | wheel rotation |

### 2. The lathe
- Main parts: **bed**, **headstock** (spindle, gears, holds chuck), **tailstock**, **carriage** (saddle, cross-slide, compound rest, apron), **tool post**, **lead screw** (for threading), **feed rod**.
- Operations: **turning, facing, taper turning, knurling, drilling, boring, threading, parting off, grooving, chamfering**.
- Work holding: 3-jaw chuck (round stock, self-centring), 4-jaw chuck (irregular, independent jaws), face plate, collet, **between centres**.
- **Centres:**
  - **Live centre**: has bearings and **rotates with the work**. Used in the tailstock for high speed.
  - **Dead centre**: a plain hardened cone that **does not rotate**; the work rotates on it. Needs lubrication. A dead centre is fitted in the **tailstock** of a **lathe** (the headstock end has the live centre).
- Cutting speed V = pi D N / 1000 m/min (D in mm, N in rpm).

### 3. The drilling machine
- Used mainly to **make round holes**. The tool (twist drill) rotates and moves along its axis; the work is clamped on the table.
- **Operations** (a drilling machine can do all of these with the right tool):
| Operation | Meaning |
|---|---|
| Drilling | make a new hole |
| **Reaming** | finish an existing hole to exact size and smoothness |
| **Boring** | enlarge an existing hole accurately using a single-point tool |
| **Counterboring** | enlarge the top of a hole with a flat bottom for a bolt head |
| Countersinking | cone-shaped enlargement for a flat-head screw |
| **Spot facing** | machine a small flat seat around the hole |
| **Tapping** | cut internal threads using a tap |
| Centering | make a small starting dimple for accuracy |
- Types: portable, sensitive (bench), upright, radial, gang, multi-spindle, deep-hole drilling machines.
- Drill speed: N = 1000 V / (pi D). Bigger drill -> lower speed.

### 4. Shaper vs planer
| Point | Shaper | **Planer** |
|---|---|---|
| Moving part | **tool reciprocates** | **work (table) reciprocates** |
| Fixed part | work (table feeds sideways) | **tool (feeds sideways)** |
| Work size | small | **large and heavy** |
| Machine | lighter, cheaper | heavy, rigid, costly |
| Cutting | on forward stroke | on forward stroke, quick return |
- On a planer the **workpiece is moved** and the cutting tool stays fixed. This is the answer to the previous question.
- Both give flat (plane) surfaces, slots and grooves. Quick-return mechanism saves time on the idle stroke.

### 5. Tool materials
- A cutting tool must be harder than the work, keep hardness at high temperature (hot hardness), resist wear and be tough.
- **Tool steel** is high-carbon alloy steel hardened and tempered, used for cutting tools.
| Material | Note |
|---|---|
| High carbon steel | cheap, loses hardness at about 250 C |
| **High speed steel (HSS)** | tool steel with W, Cr, V; works up to about 600 C |
| Cemented carbide | very hard, high speed cutting |
| Ceramics, CBN, diamond | very hard finishing and hard materials |
- Tool material used for cutting = tool steel (HSS, carbide, etc.).

### 6. Screw threads and kinematic pairs
```
        crest
   /\    /\    /\
  /  \  /  \  /  \     <- thread depth h
 /    \/    \/    \
 root          major dia (d)  vs  minor/root dia (d1)
```
| Term | Meaning |
|---|---|
| Major diameter (d) | largest (outside) diameter of the thread |
| Minor (root / core) diameter (d1) | smallest diameter of the thread |
| Pitch | distance between corresponding points of adjacent threads |
| Lead | distance moved in one turn (= pitch for single start; = n x pitch for n starts) |
| Depth of thread | radial distance between crest and root |
- **Major diameter - minor diameter = 2 x depth of thread** (the answer to the previous question).
- Examples: for a metric thread the depth is about 0.6134 x pitch (not from GfG), so d - d1 = about 1.227 x pitch.
- **Kinematic pairs:**
  - **Lower pair:** surface contact (revolute/turning, prismatic/sliding, screw, cylindrical, spherical, planar).
  - **Higher pair:** point or line contact (cam and follower, gears).
  - **Screw pair (nut and bolt):** a **helical pair** with one DOF; the nut **rotates and slides along the axis at the same time**. A nut and bolt form a **screw pair**.

### 7. Worked examples
1. **Cutting speed.** Work diameter 50 mm turned at 400 rpm: V = 3.1416 x 50 x 400 / 1000 = **62.8 m/min**.
2. **Drill rpm.** HSS drill 10 mm, V = 25 m/min: N = 1000 x 25 / (3.1416 x 10) = **796 rpm**.
3. **Thread diameter.** Major diameter 20 mm and thread depth 1.2 mm: minor diameter = 20 - 2 x 1.2 = **17.6 mm**.
4. **Shaper vs planer.** A 3 m long heavy casting needs a flat face -> **planer** (small blocks -> shaper).

### Advantages / disadvantages
- **Drilling machines:** one machine does many hole operations; limited to hole-type (axial) features.
- **Lathe:** great for round parts and threads; cannot easily make flat or irregular surfaces (use shaper, planer, milling).
- **Planer:** large work, rigid, accurate flats; slow, big and costly, idle return stroke.

### Common exam traps & quick MCQ facts
- **Planer: work moves, tool fixed.** **Shaper: tool moves, work fixed.**
- **Dead centre -> lathe tailstock;** it does not rotate.
- Drilling machine can also do reaming, boring, counterboring, spot facing, tapping, countersinking.
- **Major dia - minor dia = 2 x thread depth.**
- Nut and bolt = **screw pair** (turning + sliding).
- **Tool steel / HSS** is the standard cutting-tool material.
- Lathe makes cylindrical surfaces; milling makes flats, slots and gears.
- 3-jaw chuck is self-centring; 4-jaw is independent.
- Lead = pitch x number of starts.
- Hole finishing to exact size = reaming; hole enlarging = boring.

### How to answer the previous questions
- **Which operation does a drilling machine do:** drilling plus reaming, boring, counterboring, spot facing, tapping.
- **Tool material:** tool steel (high-speed steel, carbide).
- **Difference of major and minor dia of thread:** twice the depth of thread.
- **On a planer the work:** reciprocates (moves back and forth) while the tool stays fixed.
- **Pair formed by nut and bolt:** screw pair (helical pair).
- **Which machine has a dead centre:** the lathe (in the tailstock).

*Source: no GfG page covers lathe, drilling, planer, tool materials or thread terms. Direct GfG URL tries (lathe-machine, drilling-machine, shaper-planer) returned 404 and domain-filtered searches returned unrelated pages, so this topic is from top web results and standard workshop-technology facts (not from GfG): https://testbook.com/mechanical-engineering/difference-between-shaper-and-planer-machine , https://en.wikipedia.org/wiki/Lathe_center , https://www.boltscience.com/pages/screw3.htm . The previous GfG-style summary in the old note was kept in meaning.*

**Previous MCQ questions:**
- **ডিলিং মেসিন কর্তৃক কোন অপারেশন সম্পন্ন করা হয়-** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*
- **টুল ম্যাটেরিয়াল হিসেবে ব্যবহৃত হয়-** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*
- **Screw thread Gi Major Dia. I Minor dia. এর পার্থক্য-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*
- **Planer Machine এ কার্যবস্তু-** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*
- **নাট ও বোল্ট কর্তৃক গঠিত জোড়া হলো-** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*
- **Dead centre কোন মেশিনে থাকে?** *[BPSC Senior Instructor (MEW) 2021 compact it 147 (ET: N/A)]*

## Industrial & Production Engineering (3, 0)

### What this topic covers
- The **management side of manufacturing**: how a product moves from idea to retirement (**product life cycle**), how work is studied and improved (**method study, motion study, time study, Therbligs**), and how **productivity** is measured.
- Analogy: a factory is a kitchen. Production engineering decides the recipe order (process), who stands where (layout), how fast each step is (time study) and whether you waste moves (motion study).

| Stage | Sales | Profit | Strategy |
|---|---|---|---|
| **Introduction** | low, growing slowly | **negative** — development and launch costs | build awareness; heavy promotion |
| **Growth** | **rising fast** | rising | expand capacity and distribution; competitors appear |
| **Maturity** | **peak, then flat** | **highest, then falling** | defend share, cut cost, differentiate |
| **Decline** | **falling** | falling | harvest, or **withdraw** the product |

**That is the Product Life Cycle**, and the examinable point is that **profit peaks before
sales do** — in maturity, competition forces prices down even while volume is still at its
highest.

**The other production-engineering terms in this section:**

| Term | Meaning |
|---|---|
| **EOQ** (Economic Order Quantity) | the order size that **minimises total cost** — **EOQ = √(2DS/H)**, where D is annual demand, S the ordering cost and H the holding cost per unit |
| **JIT** (Just In Time) | materials arrive **exactly when needed**, so inventory is near zero — Toyota's system; efficient but **vulnerable to supply disruption** |
| **Break-even point** | **fixed cost ÷ (selling price − variable cost)** — the output at which **profit is zero** |
| **Productivity** | **output ÷ input** |
| **PERT / CPM** | project network scheduling — **CPM** is deterministic (known durations), **PERT** probabilistic (three time estimates); the **critical path** is the longest path and so the **shortest possible project duration**, with **zero float** |
| **Value engineering** | achieving the same function at **lower cost** |

**Plant layout types:** **product (line) layout** — machines in the sequence of operations,
best for **mass production**; **process (functional) layout** — similar machines grouped
together, best for **job/batch work**; **fixed-position layout** — the product stays put and
resources come to it (**shipbuilding, aircraft, construction**); and **cellular layout**,
a hybrid.

### 1. Product life cycle (PLC)
- The PLC shows the sales and profit of a product from launch to withdrawal.
- **Classic 4 stages: Introduction -> Growth -> Maturity -> Decline.**
- GfG (Product Life Cycle Management page) mentions the 1957 Booz Allen Hamilton model as **five** stages: Introduction, Growth, Maturity, **Saturation**, Decline. In most exam answers the PLC has **4 stages**; if the options include 5, check whether Saturation is listed.

| Stage | Sales | Profit | Marketing focus |
|---|---|---|---|
| Introduction | low, slow | negative or very low (high launch cost) | awareness, trial |
| Growth | rising fast | rising | build brand, add features, widen distribution |
| Maturity | peak, flat | highest, then flat | defend share, differentiate, cut cost |
| (Saturation) | stops growing | falls | |
| Decline | falling | falling | harvest, relaunch or retire |

```
sales
  |          Maturity
  |        .-''''''-.
  |      /            \     Decline
  |    / Growth         \
  |  /                    ''--.
  |/ Intro
  +------------------------------ time
```

**PLM (Product Life Cycle Management)** is the end-to-end management of a product from idea to retirement. GfG lists **six PLM stages**: Ideation and Concept; Concept Validation and Design; Development and Testing; Production and Launch; Sales and Support; Retirement and Renewal. Do not confuse the 4-stage PLC (market sales curve) with the 6-stage PLM (engineering management).

| | PLM | Project life cycle |
|---|---|---|
| Focus | the product, idea to retirement | one project, start to finish |
| Duration | long-term | short-term |
| Goal | maximise product value | deliver on time and budget |

### 2. Work study (method study + work measurement)
| Part | Aim | Tools |
|---|---|---|
| **Method study** | find the best way to do a job | process charts, flow diagrams, **motion study**, micro-motion study |
| **Work measurement (time study)** | find the time a trained worker needs | stopwatch study, work sampling, standard data |

- **Standard time** = normal time + allowances (rest, fatigue, delay). Normal time = observed time x performance rating.
- **Motion study** (Frank and Lillian Gilbreth) divides a manual task into its smallest elementary hand motions and removes wasted ones.

### 3. Therbligs
- A **Therblig** is one of the basic elements of motion. The word is **"Gilbreth" spelled backwards** (with th transposed).
- There are **17 Therbligs** (some sources list 18, because "Find" is sometimes added).
- Examples: **Search, Select, Grasp, Transport empty, Transport loaded, Hold, Release load, Position, Pre-position, Inspect, Assemble, Disassemble, Use, Unavoidable delay, Avoidable delay, Plan, Rest**.
- Each has a **symbol** (a small shape and colour). A **motion study chart** lists the Therblig symbols in sequence for a job.
- Effective Therbligs (add value): reach, grasp, move, use, assemble, release. Ineffective ones (waste): search, select, hold, plan, avoidable delay, rest; these are to be removed or reduced.
- Famous example: Gilbreth cut a bricklayer's motions from 18 to 4 and raised output from about 1000 to 2700 bricks per day.
- **Principles of motion economy:** use both hands, keep tools near, avoid zigzag motion, reduce the number of body parts used.

### 4. Productivity
- **Productivity = Output / Input** over a stated time period (the answer to the previous question).
- Types: **partial productivity** (output / one input such as labour hours), **multi-factor**, **total productivity** (total output / total input).
- Ways to raise it: raise output with the same input, or keep output with less input, or both.
- **Efficiency** = actual output / standard (or theoretical best) output, how well resources are used. **Effectiveness** = how well the goal is achieved. **Utilisation** = time used / time available.

**Worked examples**
1. A factory makes 600 units in 8 hours with 10 workers. Labour productivity = 600 / (8 x 10) = **7.5 units per worker-hour**.
2. Output rises to 720 units with the same labour. New productivity = 9; increase = (9 - 7.5) / 7.5 = **20 percent**.
3. Standard output 400 units, actual 340: efficiency = 340 / 400 = **85 percent**.
4. Observed time 2.0 min, rating 110 percent, allowance 10 percent of normal time: normal time = 2.2 min; standard time = 2.2 x 1.10 = **2.42 min**.

### 5. Other production-engineering basics (short, not from GfG)
- **Plant layout types:** product (line), process (functional), fixed-position, cellular (group technology).
- **Production types:** job (one-off), batch, mass (flow), continuous.
- **Inventory:** EOQ = sqrt(2 D S / H) (D = demand, S = ordering cost, H = holding cost).
- **Scheduling tools:** Gantt chart (bar chart of time), PERT and CPM (network diagrams, critical path = longest path).
- **Break-even point** = fixed cost / (selling price - variable cost per unit).
- **Forecasting:** moving average, exponential smoothing.

### Advantages / disadvantages of formal PLC and productivity tracking
- **Advantages:** helps plan marketing, pricing and investment for each stage; productivity numbers show where output can rise without more input; PLM improves collaboration, quality and time to market.
- **Disadvantages:** real products do not always follow the neat curve; productivity alone ignores quality and customer satisfaction; PLM projects can fail from unclear goals, weak leadership, integration problems and staff resistance.

### Common exam traps & quick MCQ facts
- PLC classic stages = **4** (Introduction, Growth, Maturity, Decline); GfG's 1957 model adds Saturation (5).
- Therbligs = **17** basic motions; word = Gilbreth reversed.
- Motion study is by **Frank and Lillian Gilbreth**; time study by **F. W. Taylor** (scientific management); Gantt chart by **Henry Gantt**.
- **Productivity = Output / Input.**
- Standard time = normal time + allowances.
- Introduction stage has high cost and low sales; Maturity has the highest sales.
- PERT = probabilistic (three time estimates); CPM = deterministic.
- Method study asks "how"; work measurement asks "how long".
- Efficiency compares actual to standard; productivity compares output to input.
- PLM has 6 stages (GfG) - do not mix with the 4-stage PLC.

### How to answer the previous questions
- **Therblig / motion study chart symbol:** Therbligs are the elemental motions (17) with fixed symbols from Gilbreth's motion study; pick the option mentioning Gilbreth's basic motion elements.
- **Number of stages in PLC:** 4 (Introduction, Growth, Maturity, Decline). If a 5-option list shows 5 with Saturation, check what the other options are.
- **Ratio of output to input in a given time:** productivity.

*Source (GfG): Product Life Cycle Management (PLM) — https://www.geeksforgeeks.org/product-life-cycle-management-definition-and-stages/ . A GfG-domain search for work study and productivity returned nothing relevant, so method study, work measurement, productivity types, layouts and EOQ are standard facts (not from GfG); Therblig facts are from a general web search (https://en.wikipedia.org/wiki/Therblig).*

**Previous MCQ questions:**
- **Motion study chart I Therbligs symbol হল-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*
- **Product life cycle এর পর্যায় কতটি?** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*
- **উৎপাদন এর ক্ষেত্রে কোন নির্দিষ্ট সময়ে Output/Input এর অনুপাতকে বলে-** *[BPSC Senior Instructor (MEW) 2021 compact it 147 (ET: N/A)]*

## Engineering Drawing (1, 0)

### What this topic covers
- Engineering drawing is the **language of engineers**: it shows a 3D object accurately on 2D paper so that anyone can make it.
- Main exam ideas: **scale and representative fraction (RF)**, **orthographic projection** (first-angle vs third-angle), views, line types, dimensioning and sections.

| | **First-angle projection** | **Third-angle projection** |
|---|---|---|
| Order | **object between observer and plane** | **plane between observer and object** |
| Right-side view is placed | **on the LEFT** of the front view | **on the RIGHT** |
| Top view is placed | **BELOW** the front view | **ABOVE** |
| Used in | **Europe, India, Bangladesh (ISO)** | **USA, Canada, Japan** |
| Symbol | truncated cone with the **small circle on the right** | small circle on the **left** |

**The memory hook: in first angle the views fall "away" from the observer (right view goes
left, top view goes down); in third angle each view sits on the side it was seen from.**
Mixing the two is the classic drawing error, which is why every sheet must carry the
projection symbol in its title block.

**Scale** is written as **drawing : object** — so **1:2 is half size (reduction)**, **2:1 is
twice size (enlargement)**, and **1:1 is full size**.

| Line type | Used for |
|---|---|
| **Continuous thick** | **visible outlines** and edges |
| **Continuous thin** | dimension, extension, leader and **hatching** lines |
| **Short dashes** | **hidden** edges |
| **Long chain (dash-dot), thin** | **centre lines**, axes of symmetry |
| **Long chain, thick at ends** | **cutting plane** for a section |
| **Continuous thin wavy / zig-zag** | a **short break** in a long part |

**Sectional views** cut the object open to reveal internal detail, with the cut material
shown by **hatching at 45°**; adjacent parts are hatched in **opposite directions**, and
**ribs, webs, shafts, bolts and nuts are never hatched** even when the cutting plane passes
through them. The three principal orthographic views are **front, top and side**; an
**isometric** view shows all three axes at **120°** in one pictorial drawing.

### 1. Scale and Representative Fraction
- Large objects (a ship, a building) cannot be drawn full size, and tiny ones (a watch gear) are too small. So we draw them **to scale**.
- **Scale = ratio of the linear dimension of the element on the drawing to the actual linear dimension of the object.**
- **Representative Fraction (RF) = length of the drawing / actual length of the object** (both in the same unit). It has **no unit**.

| Type | RF | Meaning | Example |
|---|---|---|---|
| **Full size** | 1 : 1 | drawing = real size | |
| **Reducing** | less than 1 (e.g. 1 : 10) | drawing smaller than object | buildings, machines |
| **Enlarging** | greater than 1 (e.g. 5 : 1) | drawing larger than object | watch parts, small screws |

- A GfG-style example: doubling a map from 1:50,000 to 1:25,000 means the same map length now stands for half the ground length (scale factor equal to 1 means no change in size).
- Common preferred scales (ISO): reducing 1:2, 1:5, 1:10, 1:20, 1:50, 1:100; enlarging 2:1, 5:1, 10:1.
- Types of drawing scales: plain scale, diagonal scale (reads three units), vernier scale, comparative scale, scale of chords (not from GfG).

**Worked examples**
1. A 5 m wall is drawn 25 cm long. RF = 25 cm / 500 cm = **1/20** (scale 1:20, reducing).
2. A 2 mm part is drawn 10 mm long. RF = 10 / 2 = **5** (scale 5:1, enlarging).
3. RF = 1/50 and a drawn line is 8 cm. Actual length = 8 x 50 = **400 cm = 4 m**.
4. A 1:100 drawing shows a room 6 cm x 4 cm. Real room = 6 m x 4 m.

### 2. Orthographic projection
- **Orthographic projection** uses **parallel projectors perpendicular to the plane** to show an object. Common views: **front view (elevation)**, **top view (plan)** and **side view (profile)**. Six views are possible (front, back, top, bottom, left, right).
- The two reference planes are the **Vertical Plane (VP)** and **Horizontal Plane (HP)**. They divide space into **four quadrants** (1st to 4th). Only the 1st and 3rd quadrants are used, because the 2nd and 4th cause views to overlap.
- A third plane, the **profile plane (PP)**, gives the side view.

### 3. First-angle vs third-angle projection
| Aspect | First-Angle | Third-Angle |
|---|---|---|
| Object placed in | **1st quadrant** | **3rd quadrant** |
| Order | Observer -> **Object -> Plane** | Observer -> **Plane -> Object** |
| Object position | in front of VP and above HP | behind VP and below HP |
| Projection plane | **opaque** | **transparent** |
| Front view location | **above** the XY line | **below** the XY line |
| Top view location | **below** the XY line | **above** the XY line |
| Right-side view appears | on the **left** of the front view | on the **right** of the front view |
| Left-side view appears | on the right | on the left |
| Used mainly in | **Europe, India, Canada, Bangladesh-style courses** | **USA, Australia** |
| Symbol | truncated cone with the circle view on the right | truncated cone with the circle view on the left |

```
 FIRST ANGLE                     THIRD ANGLE
   [Front view]                    [Top view]
   -----XY-----                    [Front view]   [Right view]
   [Top view]                      
 [Right view on left of front]
```
- Memory trick: **first angle = Object First, then plane** (plane behind object). **Third angle = Plane first (between you and the object)** like looking through a glass box. In first angle the **top view goes under** the front view; in third angle the **top view goes over** the front view.
- Drawing sheets show the **projection symbol** in the title block.

### 4. Other drawing basics (short, not from GfG)
| Topic | Key point |
|---|---|
| Line types | continuous thick = visible outline; **dashed = hidden edge**; chain thin = centre line; thin continuous = dimension, extension, hatching |
| Dimensioning | dimension line with arrowheads, extension lines, leader lines, notes; unit mm by default |
| Sections | cutting plane shows inside; hatching at 45 degrees |
| Sheet sizes (ISO A series) | A0 = 841 x 1189 mm (1 m^2); each next size is half (A1, A2, A3, A4 = 210 x 297 mm) |
| Isometric view | pictorial view; the three axes are 120 degrees apart; uses an isometric scale (0.816 factor) |
| Lettering | single-stroke, uniform height, usually slanted 75 degrees or vertical |
| Tools | T-square, set squares (30-60 and 45), compass, divider, scale, drawing sheet, pencils HB, H, 2H |

### Advantages / disadvantages
- **Scale drawings:** let huge or tiny objects fit on paper in correct proportion; but measured on paper, they can introduce reading error, and paper shrinkage affects accuracy.
- **Orthographic views:** exact, show true shape and size of faces; but need practice to visualise the 3D object from several 2D views (isometric views help).

### Common exam traps & quick MCQ facts
- **RF = drawing length / actual length;** it is unitless.
- **Scale = ratio of drawing length to object length.**
- 1:1 = full size, less than 1 = reducing, more than 1 = enlarging.
- **First angle: object in 1st quadrant, plane is opaque; front view above XY, top below.**
- **Third angle: object in 3rd quadrant, plane transparent; front view below, top above.**
- First angle is used in **India/Europe**; third angle in **USA/Australia**.
- Only the 1st and 3rd quadrants are used (the 2nd and 4th cause overlapping views).
- Hidden edges are **dashed**; centre lines are **chain** lines.
- A4 = 210 x 297 mm.
- In first angle the right-side view goes on the **left** of the front view.
- Isometric axes make **120 degrees** with each other.

### How to answer the previous questions
- **Ratio of the length on a drawing to the actual length of the object:** scale (the representative fraction, RF). If the options are "scale", "RF", "sheet size", pick scale/RF.
- Be ready for neighbouring questions: first vs third angle, which quadrant, and where the front and top view appear.

*Source (GfG): Difference Between First Angle Projection and Third Angle Projection — https://www.geeksforgeeks.org/difference-between-first-angle-projection-and-third-angle-projection/ . GfG has no engineering-drawing scale page (search returned map-scale and graphics scaling pages: https://www.geeksforgeeks.org/maths/scale-factor/ was only used for the general idea of reducing, enlarging and full scale). Line types, sheet sizes and isometric facts are standard drafting facts (not from GfG).*

**Previous MCQ questions:**
- **কোন Technical drawing এর ক্ষেত্রে উর্ধ্বরিহম এ দৈর্ঘ্য ও বস্তুর প্রকৃত দৈর্ঘ্যের অনুপাতকে বলে-** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*

## Fluid Mechanics (1, 0)

### What this topic covers
- **Fluid mechanics** is the science of **fluids** (liquids, gases) at rest and in motion: pressure, flow, forces, viscosity.
- A **fluid** is a substance that **flows and takes the shape of its container**. Key exam fact: a fluid at rest cannot carry shear stress.
- Analogy: pour honey and water. Both flow, but honey resists more (higher viscosity).

| Branch | Studies | Governing ideas |
|---|---|---|
| **Fluid statics** | fluid **at rest** | **pressure acts equally in all directions and there is no shear stress**; **P = ρgh**; **Pascal's law**; **Archimedes' principle** |
| **Fluid kinematics** | motion **without** considering forces | streamlines, flow types |
| **Fluid dynamics** | motion **with** forces | **continuity**, **Bernoulli**, momentum |

**The defining property of a fluid** is in that first row: a fluid **cannot resist shear at
rest** — apply any shear stress, however small, and it keeps deforming. That is exactly what
separates it from a solid.

| Property | Meaning | Note |
|---|---|---|
| **Density ρ** | mass per unit volume (kg/m³) | **water = 1000 kg/m³** |
| **Specific weight w** | weight per unit volume = **ρg** | water ≈ 9810 N/m³ |
| **Specific gravity** | density **relative to water** | **dimensionless** |
| **Dynamic viscosity μ** | resistance to shear — **Newton's law: τ = μ(du/dy)** | Pa·s |
| **Kinematic viscosity ν** | **μ/ρ** | m²/s (stokes) |
| **Surface tension** | the "skin" from cohesion at a free surface | lets a needle float |
| **Capillarity** | rise or fall in a narrow tube | water **rises**, mercury **falls** |

**Viscosity with temperature behaves oppositely in the two phases** — a favourite question:
for a **liquid, viscosity falls as temperature rises** (cohesion weakens), but for a **gas it
rises** (molecular collisions increase). A **Newtonian** fluid has constant μ (water, air);
a **non-Newtonian** one does not (blood, paint, ketchup). An **ideal fluid** is
incompressible with **zero viscosity** — a useful fiction, since every real fluid has some.

**Reynolds number Re = ρVD/μ** classifies the flow: in a pipe, **Re < 2000 is laminar**,
**2000-4000 transitional**, and **> 4000 turbulent**.

### 1. What is a fluid? (classification)
| Type | Property | Examples |
|---|---|---|
| **Liquid** | fixed volume, nearly **incompressible** | water, oil, mercury |
| **Gas** | no fixed volume, **compressible**, fills the container | air, oxygen, nitrogen |
| Plasma | ionised gas, conducts electricity | solar wind, ionosphere |
| Two-phase | mixture of vapour and liquid | steam and water |

- **Ideal fluid:** incompressible and with no viscosity (a model used to simplify problems).
- **Real fluid:** has viscosity; may be compressible.
- **Newtonian fluid:** shear stress is proportional to velocity gradient (water, air). **Non-Newtonian:** not proportional (blood, paint, ketchup).

### 2. Main fluid properties
| Property | Meaning | Formula / unit |
|---|---|---|
| **Density (rho)** | mass per unit volume | rho = m / V, kg/m^3 (water 1000) |
| Specific weight (w) | weight per unit volume | w = rho g, N/m^3 |
| Specific gravity | density of fluid / density of water at 4 C | no unit |
| **Viscosity** | internal friction, resistance to flow | Newton's law: **tau = mu x (du/dy)**; mu in Pa s (poise) |
| Kinematic viscosity | mu / rho | m^2/s (stoke) |
| Surface tension | liquid surface acts like a stretched film | N/m |
| Compressibility | volume change per pressure change (bulk modulus K) | liquids low, gases high |
| Vapour pressure | pressure at which liquid boils at that temperature | cavitation if pressure falls below it |

- Temperature effect: **viscosity of liquids falls as temperature rises; viscosity of gases rises** with temperature.

### 3. Fluid statics (fluid at rest) - the key exam fact
- In a fluid **at rest** there is **no relative motion between layers**, so there is **no velocity gradient**, so **shear stress is zero** (tau = mu du/dy = 0). **Only normal pressure acts.**
- This is why a static fluid takes the shape of its container: any shear would make it flow.
- Pressure at a point acts **equally in all directions**.
- **Hydrostatic pressure: P = rho g h** (rho = density, g = gravity, h = depth). It increases linearly with depth. Absolute pressure = gauge pressure + atmospheric pressure.
- **Pascal's law:** pressure applied to an enclosed fluid is transmitted equally in all directions (hydraulic press, brakes, jack).
- **Archimedes' principle:** buoyant force = weight of fluid displaced.

**Worked examples**
1. Pressure at 10 m depth in water: P = 1000 x 9.81 x 10 = **98 100 Pa** (about 0.98 bar gauge).
2. Hydraulic lift: small piston area 0.02 m^2, large piston 0.2 m^2, load 12 000 N. By Pascal, F / 0.02 = 12 000 / 0.2, so **F = 1200 N**.
3. Shear stress in a still lake = **0**, whatever the depth.

### 4. Fluid dynamics (fluid in motion) - core equations
| Principle | Formula | Meaning |
|---|---|---|
| **Continuity** (mass conservation) | rho A v = constant; for incompressible flow **A1 v1 = A2 v2** | narrower pipe -> faster flow |
| **Bernoulli** (energy conservation) | **P + 1/2 rho v^2 + rho g h = constant** | pressure + kinetic + potential energy per unit volume is constant along a streamline |
| Pascal's law | P1 = P2 | pressure in a confined fluid transmits equally |
| Momentum | force = rate of change of momentum | pipe bends, jets |

- Bernoulli's assumptions: **steady flow, incompressible, no viscosity (ideal), along a streamline, no heat or work added**.
- **Flow types:** laminar (smooth layers) vs turbulent (chaotic). **Reynolds number Re = rho v D / mu**: Re below about 2000 in a pipe is laminar; above about 4000 turbulent (not from GfG).
- **Steady vs unsteady, uniform vs non-uniform, rotational vs irrotational** describe how velocity changes in time and space.

**Worked example (continuity + Bernoulli).** Water (1000 kg/m^3) flows at 2 m/s in a 1 m dia pipe at 80 kPa. The pipe narrows to 0.5 m dia (same height).
- Area ratio 4, so v2 = 8 m/s. 
- P2 = 80 000 + 0.5 x 1000 x (2^2 - 8^2) = 80 000 - 30 000 = **50 kPa**.
(GfG's own version of this example uses different numbers and gets 76.2 kPa; always substitute your own values.)

### 5. Applications
- Aerospace (wing lift), civil (wind load on buildings, dams), chemical (mixing, separation), environmental (rivers), hydraulic machines (pumps, turbines), carburettors and sprayers (Venturi effect).

### Advantages / disadvantages of fluid-mechanics-based design
- **Advantages:** predicts pressure and flow in pipes, pumps and hydraulic systems before building them.
- **Disadvantages:** formulas like Bernoulli's assume an ideal fluid. Real fluids have viscosity and turbulence, so correction factors (friction loss, discharge coefficient) are needed.

### Common exam traps & quick MCQ facts
- **Shear stress in a static (at rest) fluid is ZERO.**
- Hydrostatic pressure P = rho g h; depends on **depth, density, g**, not on container shape.
- Continuity: A1 v1 = A2 v2 (incompressible).
- Bernoulli's constant: P + 1/2 rho v^2 + rho g h.
- Pascal's law -> hydraulic press, brakes.
- Liquids are incompressible (approx), gases compressible.
- Viscosity: liquids decrease with temperature; gases increase.
- Ideal fluid = zero viscosity + incompressible.
- Newtonian fluid: water, air.
- Re < 2000 laminar; Re > 4000 turbulent (pipe).
- Buoyant force = weight of displaced fluid.

### How to answer the previous questions
- **In a static (still) fluid, shear stress is:** zero. Reason: no velocity gradient between layers (tau = mu du/dy and du/dy = 0). Only pressure acts.
- Related patterns to be ready for: "which law explains hydraulic press" (Pascal), "what does pressure depend on" (depth, density), "which fluid is compressible" (gas).

*Source (GfG): Fundamentals of Fluid Mechanics, Bernoulli's Principle — https://www.geeksforgeeks.org/physics/fluid-mechanics/ , https://www.geeksforgeeks.org/physics/bernoullis-principle/ . Viscosity, Newtonian fluids and Reynolds number thresholds are standard fluid-mechanics facts (a GfG search for viscosity returned no GfG page), marked (not from GfG).*

**Previous MCQ questions:**
- **স্থির তরলের ক্ষেত্রে শেয়ার পীড়ন হল:** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*

## Fluid Statics, Bernoulli's Theorem & Flow Measurement (0, 0)

**Why it may come in exams:** Fluid Mechanics already appears (one question so far). A dedicated topic on Bernoulli's theorem and flow measurement is the natural, deeper next layer of that same subject.

### 1. Fluid statics in brief
- **Hydrostatic pressure P = rho g h.** Pressure rises with depth, acts equally in all directions and is the same at the same depth in the same fluid.
- **Pascal's law:** pressure applied to a confined fluid is transmitted undiminished. Hydraulic jack: F1 / A1 = F2 / A2.
- **Manometers** measure pressure using a liquid column: simple U-tube, differential, inclined and micro-manometer. **Barometer** measures atmospheric pressure (mercury 760 mm = 1 atm).
- Absolute pressure = gauge + atmospheric. Vacuum (negative gauge) pressure = atmospheric - absolute.
- **Buoyancy (Archimedes):** upthrust = rho_fluid g V_displaced. A body floats if its average density is less than the fluid's.

### 2. Continuity equation
- For an incompressible fluid in steady flow, the mass flow rate is constant in every cross-section: **A1 v1 = A2 v2** (Q = A v is the volume flow rate, m^3/s).
- Narrow section -> higher velocity; wide section -> lower velocity.

### 3. Bernoulli's theorem
- For an **ideal fluid** (frictionless, incompressible) in **steady, irrotational flow along a streamline**, the total energy per unit volume stays constant:

**P + 1/2 rho v^2 + rho g h = constant**

| Term | Name | Meaning |
|---|---|---|
| P | pressure energy (static pressure) | work done by pressure |
| 1/2 rho v^2 | kinetic energy (dynamic pressure) | energy of motion |
| rho g h | potential energy (elevation) | energy of height |

- **Head form** (divide by rho g): P / (rho g) + v^2 / 2g + z = constant (pressure head + velocity head + datum head, all in metres).
- Two-point form: P1 + 1/2 rho v1^2 + rho g h1 = P2 + 1/2 rho v2^2 + rho g h2.
- **Same height (h1 = h2):** higher velocity means lower pressure. This is the whole idea behind Venturi meters, sprays and wing lift.
- **Static fluid (v = 0):** reduces to P1 + rho g h1 = P2 + rho g h2 (hydrostatic).
- Derivation idea: work done by pressure forces = change of kinetic + potential energy (conservation of energy).
- **Assumptions:** steady, incompressible, non-viscous, irrotational, along a streamline, no energy added or removed (no pump or turbine).

```
   ==========+                        +==========
    A1, V1    \                      /    A3, V3
    LOW  V     \      A2, V2        /     LOW  V
    HIGH P      +==================+      HIGH P
                     HIGH V
                     LOW  P        <-- venturi throat
                +==================+
               /                    \
   ==========+                        +==========

   CONTINUITY:  A1 V1  =  A2 V2      (narrower => faster)
   BERNOULLI :  P/ρg + V²/2g + z  =  constant   (faster => lower pressure)
```

**Two equations, read together, explain the whole picture.** The **continuity equation
(A₁V₁ = A₂V₂)** says the same mass must pass every section each second, so **squeezing the
area forces the velocity up**. **Bernoulli's equation** says the total head is constant, so
if the **velocity head (V²/2g) rises, the pressure head (P/ρg) must fall** to compensate.
Hence the counter-intuitive result: **the pressure is lowest where the pipe is narrowest and
the fluid is fastest**.

**Bernoulli's three heads:** **pressure head P/ρg + velocity head V²/2g + datum head z =
constant**, each with units of **metres**. Its assumptions are the examinable part: the flow
must be **steady, incompressible, non-viscous (frictionless) and along a single streamline**.

**Everyday consequences**, often asked: an **aeroplane wing** (faster flow over the curved
upper surface → lower pressure → lift), a **carburettor and a spray gun**, the **swing of a
cricket ball**, and two ships moving side by side being drawn together.

| Flow-measuring device | How it works |
|---|---|
| **Venturimeter** | the shape above — measures the **pressure drop at a throat**; **low head loss**, accurate, costly |
| **Orifice meter** | a plate with a hole — **cheap and compact**, but **high head loss** |
| **Pitot tube** | measures **stagnation minus static pressure** to give velocity — used for aircraft airspeed |
| **Rotameter** | a float in a tapered tube — direct visual reading |
| **Weir / notch** | measures flow in an **open channel** |

**Worked examples**
1. **Pipe narrowing.** Water 1000 kg/m^3, 2 m/s in a 1 m pipe at 80 kPa narrows to 0.5 m. v2 = 2 x (1/0.5)^2 = 8 m/s. P2 = 80 000 + 500 x (4 - 64) = **50 000 Pa**.
2. **Torricelli (tank hole).** Tank water surface 48 m above the hole, both open to the atmosphere. Bernoulli gives v = sqrt(2 g h) = sqrt(2 x 9.8 x 48) = **30.7 m/s** (GfG example).
3. **Speed up.** A 2 cm hose carrying 4 m/s of water narrows to 1 cm: area ratio 4, so new speed = **16 m/s**.
4. **Hydraulic lift.** 12 000 N car on a 0.2 m^2 piston, small piston 0.02 m^2: F = 12 000 x (0.02 / 0.2) = **1200 N**.

### 4. Flow measurement devices
| Device | What it measures | How it uses Bernoulli |
|---|---|---|
| **Venturi meter** | flow rate in a pipe | pipe narrows to a throat; pressure drops there; the pressure difference gives flow. Very little head loss. Q = Cd A2 sqrt(2 dP / rho) / sqrt(1 - (A2/A1)^2). Velocity (GfG): v1 = sqrt(2 g h / ((A1/A2)^2 - 1)) |
| **Orifice meter** | flow rate | a thin plate with a hole; pressure difference across it gives flow. Cheap and simple, but **higher head loss** than a Venturi |
| **Pitot tube** | velocity of flow (e.g. aircraft speed) | measures **stagnation (total) pressure**; compared with static pressure, v = sqrt(2 (P0 - P) / rho) |
| Rotameter | flow rate | float rises in a tapered tube (variable-area meter) (not from GfG) |
| Notch / weir | flow in open channels | head over a notch gives discharge (not from GfG) |

- **Venturi vs orifice:** Venturi = accurate, costly, low loss, long; orifice = cheap, compact, high loss.
- **Coefficient of discharge Cd** (actual flow / theoretical flow) is below 1 (Venturi about 0.97-0.99; orifice about 0.6) (not from GfG).

### 5. Other applications of Bernoulli's principle
- **Aircraft wing lift:** air is faster over the curved upper surface, so pressure is lower there than below; a net upward force results.
- **Venturi effect:** carburettors, aspirators, atomisers, paint sprayers.
- **Hydraulic machines:** pumps and turbines convert between pressure and velocity energy.
- **Sports:** curveballs in baseball and bending shots in football.
- **Civil:** wind pressure on bridges and buildings; river speed changes in narrow and wide sections.

### Advantages / disadvantages
- **Advantages:** one simple equation links pressure, speed and height; basis of most flow meters.
- **Disadvantages:** works only for ideal flow. Real flow has friction (head loss), turbulence, and may be compressible, so corrections like Cd and loss terms are added.

### Common exam traps & quick MCQ facts
- **Bernoulli: P + 1/2 rho v^2 + rho g h = constant** (energy conservation).
- Continuity: A1 v1 = A2 v2 (mass conservation).
- At the same height, **higher speed -> lower pressure**.
- **Venturi meter and orifice meter** measure flow rate; **Pitot tube measures velocity**.
- Venturi has the lowest loss; orifice the highest of the two.
- Torricelli: v = sqrt(2 g h).
- Pitot tube senses **stagnation pressure**.
- Bernoulli needs no viscosity, steady, incompressible, along a streamline.
- Pascal's law: hydraulic press.
- Pressure head = P / (rho g).

### How to answer likely questions
- **Write Bernoulli's equation and state its assumptions:** write the equation, name the three terms, list the assumptions above.
- **Why does pressure fall when the pipe narrows:** continuity makes speed rise; energy must be conserved, so pressure energy falls.
- **Name flow-measurement devices and their principle:** Venturi (pressure drop in throat), orifice (pressure drop across plate), Pitot (stagnation minus static pressure).
- **Numerical:** use continuity first (find v2), then Bernoulli (find P2), keep SI units.

*Source (GfG): Bernoulli's Principle, Application of Bernoulli's Theorem, Fluid Mechanics — https://www.geeksforgeeks.org/physics/bernoullis-principle/ , https://www.geeksforgeeks.org/physics/application-of-bernoullis-theorem/ , https://www.geeksforgeeks.org/physics/fluid-mechanics/ . Orifice-meter loss comparison, Cd values, rotameter, weir and manometer notes are standard textbook facts (not from GfG).*

## IC Engines & Automobile Fundamentals (Otto & Diesel Cycles) (0, 0)

**Why it may come in exams:** the Thermodynamics topic already covers IC engine combustion location briefly — the actual thermodynamic cycles (Otto for petrol, Diesel for diesel engines) are the natural next-level exam topic. Questions are usually "which cycle is used in ...", "which engine has higher compression ratio", "what are the four processes", "which has a spark plug", or a small numeric on efficiency.

### 1. Basic ideas first
- A **thermodynamic cycle** is a series of processes in which a system returns to its initial state after changes in temperature, pressure and volume. (GfG)
- A **heat engine** takes heat from a hot source, converts part of it into work, and rejects the rest to a cold sink. Work = Q_in - Q_out. Efficiency = Work / Q_in.
- An **internal combustion (IC) engine** burns fuel *inside* the cylinder. Two main families:
  - **Spark-Ignition (SI) engine** — petrol/gasoline, works on the **Otto cycle**.
  - **Compression-Ignition (CI) engine** — diesel, works on the **Diesel cycle**.
- Real-life analogy: a bicycle pump gets warm when you compress air quickly. A diesel engine uses exactly this heating to light the fuel, with no spark.

**Key terms**
| Term | Meaning |
|---|---|
| TDC / BDC | Top / Bottom Dead Centre — highest / lowest piston positions |
| Stroke | Piston travel from TDC to BDC (or back) |
| Compression ratio (r) | Volume at start of compression / volume at end of compression |
| Cut-off ratio (r_c) | Diesel only: volume after heat addition / volume before = V3 / V2 |
| Isentropic | Reversible adiabatic (no heat exchange, no friction) |
| gamma | Ratio of specific heats Cp / Cv (about 1.4 for air) |

### 2. Otto cycle (petrol / spark-ignition engines)
Named after Nikolaus August Otto (1876). Four ideal processes:
1. **1-2 Isentropic compression** of the air-fuel mixture (no heat exchange).
2. **2-3 Constant-volume heat addition** — the spark plug ignites the mixture; combustion is so fast the piston has no time to move.
3. **3-4 Isentropic expansion** — hot gas pushes the piston down; this is where work is produced.
4. **4-1 Constant-volume heat rejection** — exhaust gas is released.

```
   P ^
     |        3
     |        |\                     1-2  isentropic COMPRESSION
     |        | \                    2-3  heat IN at CONSTANT VOLUME (spark)
     |        |  \                   3-4  isentropic EXPANSION  (power stroke)
     |        2   \ 4                4-1  heat OUT at CONSTANT VOLUME (exhaust)
     |         \   |
     |          \  |
     |           \ |
     |            \|
     |             1
     +--------------------> V
```

**The Otto cycle — the petrol (spark-ignition) engine.** Both heat addition **and** heat
rejection happen at **constant volume**, which is the signature of the cycle: the two
vertical lines in the P-V diagram.

> **Efficiency η = 1 − 1/r^(γ−1)**, where **r is the compression ratio** and **γ ≈ 1.4** for air

So efficiency depends **only on the compression ratio** — raise r and efficiency rises. The
limit is **knocking (pre-ignition)**: compress a petrol-air mixture too far and it
self-ignites before the spark, which caps petrol engines at about **r = 8-11**.

**The four strokes** of a practical engine are **suction → compression → power → exhaust**,
and in a **four-stroke** engine that takes **two crankshaft revolutions** with **one power
stroke**; a **two-stroke** gets one power stroke **every** revolution — more power per litre,
but poorer efficiency and higher emissions.

**Efficiency (standard air-cycle result, not from GfG):**

**eta_Otto = 1 - 1 / r^(gamma - 1)**

- r = compression ratio, gamma = 1.4 for air.
- Efficiency depends **only on the compression ratio** (and gamma). A higher r gives a higher efficiency (GfG says the same in words).
- Why can't r be raised forever in a petrol engine? The fuel-air mixture would self-ignite too early (**knocking / detonation**). Typical petrol r is about 6-12 (not from GfG).

### 3. Diesel cycle (compression-ignition engines)
Used in trucks, buses and other heavy vehicles. A four-stroke diesel engine goes through:
1. **Intake stroke** — only **air** is drawn into the cylinder (no fuel yet).
2. **Compression stroke** — air is compressed to a very high ratio; its temperature and pressure rise high enough to ignite diesel fuel (**no spark plug**).
3. **Combustion (power) stroke** — fuel is injected, burns on contact with the hot air, and pushes the piston down.
4. **Exhaust stroke** — burnt gases are pushed out.

In the *ideal* Diesel cycle the heat addition is at **constant pressure** (Otto: constant volume), and heat rejection is at constant volume (not from GfG).

```
   P ^
     |      2______3                 1-2  isentropic COMPRESSION of AIR ONLY
     |      |      \                 2-3  heat IN at CONSTANT PRESSURE (fuel injected)
     |      |       \                3-4  isentropic EXPANSION (power stroke)
     |      |        \ 4             4-1  heat OUT at CONSTANT VOLUME
     |      |        |
     |       \       |
     |        \      |
     |         \     |
     |          1----+
     +--------------------> V
```

**The Diesel cycle — the compression-ignition engine.** The flat top (2-3) is the
difference: **heat is added at constant pressure**, not constant volume.

| | **Otto (petrol)** | **Diesel** |
|---|---|---|
| What is compressed | **air + fuel mixture** | **air only** |
| Ignition | **spark plug** | **heat of compression** alone — fuel is **injected** at the end |
| Heat added at | **constant volume** | **constant pressure** |
| Compression ratio | **8-11** (limited by knocking) | **14-25** |
| Efficiency | lower | **higher**, because r is higher |
| Weight / cost | lighter, cheaper | heavier, costlier, noisier |

> **η_Diesel = 1 − (1/r^(γ−1)) × [(ρ^γ − 1) / (γ(ρ − 1))]**, where ρ is the cut-off ratio

**The comparison examiners want stated carefully:** **at the same compression ratio the Otto
cycle is more efficient** — but a real diesel engine **is** more efficient, because
compressing air alone lets it run at a **far higher compression ratio** without any risk of
knocking. The **dual (mixed) cycle**, with heat added partly at constant volume and partly
at constant pressure, is the closest model of a real engine.

**Efficiency (not from GfG):**

**eta_Diesel = 1 - (1 / r^(gamma - 1)) x [ (r_c^gamma - 1) / (gamma (r_c - 1)) ]**

- r_c = cut-off ratio (V3 / V2). The bracket is always greater than 1, so at the **same compression ratio, Otto is more efficient than Diesel**.
- But Diesel engines run at a **much higher compression ratio (about 14-22)**, so in practice they are **more efficient overall** — GfG: "more efficient than the Otto cycle due to its higher compression ratio and self-ignition process (no spark plug)".
- As r_c tends to 1, Diesel efficiency tends to the Otto formula.

### 4. Otto vs Diesel — quick comparison
| Aspect | Otto (petrol / SI) | Diesel (CI) |
|---|---|---|
| Ignition | Spark plug | Self-ignition by compression heat |
| Content during compression | Air + fuel mixture | Air only |
| Heat addition | Constant volume | Constant pressure |
| Heat rejection | Constant volume | Constant volume |
| Compression ratio | Lower (about 6-12) | Higher (about 14-22) |
| Efficiency (real engine) | Lower | Higher (generally) |
| Fuel supply | Carburettor / injection into intake | Injector directly into cylinder |
| Typical use | Cars, motorcycles | Trucks, buses, tractors, generators |
| Weight / noise | Lighter, smoother | Heavier, noisier |
| Risk at high r | Knocking | None — high r is needed |

### 5. Worked examples
**Example 1 — Otto efficiency.** r = 8, gamma = 1.4.
- 8^0.4 = 2.297.
- eta = 1 - 1/2.297 = 1 - 0.435 = **0.565 = 56.5%**.

**Example 2 — Effect of raising r.** Same engine, r = 10.
- 10^0.4 = 2.512; eta = 1 - 0.398 = **60.2%**. Going from r = 8 to 10 gives about +3.7 percentage points.

**Example 3 — Diesel efficiency.** r = 18, r_c = 2, gamma = 1.4.
- 18^0.4 = 3.18.
- bracket = (2^1.4 - 1) / (1.4 x 1) = (2.639 - 1) / 1.4 = 1.171.
- eta = 1 - (1/3.18) x 1.171 = 1 - 0.368 = **0.632 = 63.2%**.

**Example 4 — From heat values (GfG style).** Engine absorbs 1500 J and produces 450 J work: eta = 450 / 1500 = **30%**. Heat rejected = 1500 - 450 = **1050 J**.

**Example 5 — Carnot limit (GfG).** Hot 600 K, cold 300 K: eta = 1 - 300/600 = **50%**. No engine can beat this between the same two temperatures.

### 6. Advantages and disadvantages (not from GfG)
- **Petrol (Otto):** light, smooth, cheap to build, good for small vehicles; lower efficiency, knocking limit.
- **Diesel:** high efficiency, good torque, no ignition system; heavier, noisier, more NOx and soot emissions.

### Common exam traps & quick MCQ facts
- Otto cycle = **petrol / spark-ignition** engine. Diesel cycle = **diesel / compression-ignition** engine.
- Otto heat addition = **constant volume**; Diesel heat addition = **constant pressure**; both reject heat at **constant volume**.
- Diesel engine has **no spark plug** — fuel self-ignites from hot compressed air.
- In the intake stroke of a diesel engine only **air** enters.
- Otto efficiency depends on **compression ratio** only; Diesel also depends on **cut-off ratio**.
- At the same compression ratio Otto > Diesel; at real working ratios Diesel > Otto.
- Higher compression ratio -> higher efficiency (both cycles).
- Four strokes: **suction (intake), compression, power (expansion), exhaust**.
- Four-stroke engine: one power stroke per **two crankshaft revolutions**; two-stroke: one per revolution.
- Carnot cycle gives the **maximum possible** efficiency: 1 - Tc/Th (temperatures in Kelvin).
- Diesel engines are used in **trucks and buses**; petrol in **cars and motorcycles**.
- Knocking is a problem of **petrol** engines.
- Efficiency is always less than 100%; Q_out can never be zero (second law).

### How to answer the previous questions
There are no previous questions listed for this topic yet, so prepare for these likely patterns:
- **"Which cycle is used in petrol / diesel engine?"** — Otto / Diesel.
- **"Name the four processes of the Otto cycle."** — isentropic compression, constant-volume heat addition, isentropic expansion, constant-volume heat rejection.
- **"Why does a diesel engine not need a spark plug?"** — compressed air becomes hot enough to ignite the injected fuel.
- **"Compare Otto and Diesel."** — reproduce the comparison table.
- **"Which has the higher compression ratio / efficiency?"** — Diesel.
- **Numeric:** use eta = 1 - 1/r^(gamma-1) with gamma = 1.4; or eta = W / Q_in and W = Q_in - Q_out.

*Source (GfG): What are Thermodynamic Cycles? Carnot, Rankine, Otto, and Diesel — https://www.geeksforgeeks.org/thermodynamic-cycles/ . Efficiency formulas with gamma and cut-off ratio, typical compression ratios, knocking and 4-stroke/2-stroke notes are standard engineering facts (not from GfG; a GfG search returned no dedicated page).*

## Power Plant Engineering (Rankine & Brayton Cycles) (0, 0)

**Why it may come in exams:** thermodynamic cycles for engines (Otto/Diesel) naturally pair with the cycles behind large-scale power generation (steam and gas turbines) — a common companion exam topic. Typical questions: "which cycle is used in a steam power plant", "name the components", "which cycle for jet engines", "efficiency of a steam plant", "how to improve Rankine efficiency".

### 1. Big picture
- A **power plant** converts a fuel's energy (coal, gas, nuclear, solar heat) into electricity: fuel energy -> heat -> mechanical work (turbine) -> electrical energy (generator).
- Two ideal cycles describe the heat-to-work part:
  - **Rankine cycle** — steam power plants (working fluid is **water**, which changes phase: liquid <-> vapour).
  - **Brayton cycle** — gas turbines and jet engines (working fluid is **air/gas**, always gaseous).
- Analogy: Rankine is like a kettle that keeps being refilled — water boils to steam, the steam spins a wheel, then condenses back to water. Brayton is like a jet engine — air in, squeezed, heated, blown out through a turbine.

### 2. Rankine cycle (steam power plants)
Explains how steam turbines convert heat energy into mechanical work. Four steps (GfG):
1. **1-2 Isentropic compression** — the **pump** raises water to high pressure (no heat exchange).
2. **2-3 Heat addition** — in the **boiler**, high-pressure water is heated and turned into steam (a superheater can raise its temperature further).
3. **3-4 Isentropic expansion** — steam expands in the **turbine**, producing mechanical work (the generator turns this into electricity).
4. **4-1 Condensation** — the **condenser** cools steam back into water, which returns to the pump.

```
            +---------------[ BOILER ]---------------+
            |              heat IN (fuel)            |
            |                                        v
       [ PUMP ]                                 [ TURBINE ] ---> WORK OUT
       work IN                                       |
       (small)                                       v
            ^                                        |
            +--------------[ CONDENSER ]<------------+
                           heat OUT (cooling water)

   1-2 pump: compress water      2-3 boiler: heat at constant pressure -> steam
   3-4 turbine: expand (work)    4-1 condenser: reject heat -> back to water
```

**The Rankine cycle — every steam/thermal power station.** The working fluid is **water,
which changes phase**: liquid through the pump, steam through the turbine.

**Why water is condensed back to liquid before pumping** is the key question: **compressing a
liquid takes far less work than compressing a vapour**, so the pump consumes only a tiny
fraction of what the turbine produces. That is the whole reason the condenser is there.

**Improving the efficiency:** **superheating** (heat the steam beyond saturation — more work
and less moisture damaging the turbine blades), **reheating** (expand partly, reheat, expand
again), **regeneration** (bleed steam to preheat the feedwater) and **raising boiler
pressure** or **lowering condenser pressure**.

**Main components**
| Component | Job | Process |
|---|---|---|
| Feed pump | raises liquid water pressure (needs very little work) | isentropic compression |
| Boiler (and superheater) | adds heat from fuel | constant-pressure heat addition |
| Turbine | steam expands, shaft work is produced | isentropic expansion |
| Condenser | rejects heat to cooling water/air, makes liquid | constant-pressure heat rejection |

- Used in **all steam power plants** — coal, gas-fired steam, nuclear, and also solar thermal and geothermal plants (GfG).
- **Efficiency:** W_net = W_turbine - W_pump; eta = W_net / Q_in (heat added in boiler) (not from GfG). Pump work is tiny because liquid is nearly incompressible, so most turbine work is net work.
- **Real efficiency:** "In real systems, losses like friction and heat transfer reduce efficiency to about 30-40%." (GfG)
- A modern coal-fired station with turbine inlet about 565 degrees C and condenser about 30 degrees C reaches around 42% (not from GfG).

**How to raise Rankine efficiency (GfG lists the three variants)**
| Method | Idea |
|---|---|
| Supercritical cycle | operate above the critical pressure/temperature of water, so heat is added at a higher average temperature |
| Reheat cycle | steam is sent back to the boiler for re-heating between turbine stages (also keeps steam dry) |
| Regenerative cycle | steam is bled from the turbine to pre-heat the feed water, reducing heat rejection |
| Also (not from GfG) | higher boiler pressure/temperature, lower condenser pressure |

### 3. Brayton cycle (gas turbines and jet engines)
Four processes (GfG):
1. **1-2 Isentropic compression** — the **compressor** raises air pressure and temperature.
2. **2-3 Constant-pressure heat addition** — fuel burns in the **combustion chamber**; temperature rises further.
3. **3-4 Isentropic expansion** — hot gas expands through the **turbine**, producing work (part of it drives the compressor).
4. **4-1 Constant-pressure heat rejection** — heat is released through a heat exchanger (or the exhaust leaves to the atmosphere in an open cycle).

```
     air in                                              exhaust out
        |                                                     ^
        v                                                     |
   [ COMPRESSOR ]====shaft====[ TURBINE ] ---> NET WORK OUT   |
        |          (turbine drives          |                 |
        v           the compressor)         |                 |
   [ COMBUSTION CHAMBER ] -----------------+------------------+
        ^  fuel in, burns at CONSTANT PRESSURE

   1-2 compress   2-3 heat in at constant P   3-4 expand   4-1 heat out
```

**The Brayton cycle — the gas turbine and the jet engine.** The working fluid is **air,
which stays a gas throughout** — that is the structural difference from Rankine.

> **η = 1 − 1/r_p^((γ−1)/γ)**, where **r_p is the pressure ratio**

**The feature to note is the shaft linking turbine and compressor:** a large share of the
turbine's output is consumed driving the compressor, so the **net** work is what is left —
the **back-work ratio** is high, much higher than in a steam plant where pumping a liquid is
nearly free.

| | **Rankine** | **Brayton** |
|---|---|---|
| Working fluid | **water/steam — changes phase** | **air — gas throughout** |
| Compression device | **pump** (liquid, cheap) | **compressor** (gas, expensive) |
| Heat rejection | in a **condenser** (closed loop) | usually **exhausted to atmosphere** (open) |
| Used in | **thermal power stations** | **gas turbines, jet aircraft** |
| Start-up | slow (hours) | **fast (minutes)** |

**A combined-cycle plant** uses the hot Brayton **exhaust to raise steam for a Rankine
cycle**, pushing overall efficiency to about **55-60%** — far above either cycle alone,
and the reason most modern gas-fired stations in Bangladesh are combined-cycle.

- **Applications (GfG):** jet engines, gas turbines, turbochargers, air compressors and spacecraft power systems.
- **Limitation (GfG):** efficiency is limited by the **maximum temperature the turbine materials can tolerate**, and real compressors/turbines have friction losses.
- **Ideal efficiency (not from GfG):** eta_Brayton = 1 - 1 / r_p^((gamma-1)/gamma), where r_p = pressure ratio P2/P1. Higher pressure ratio -> higher efficiency.
- Back work ratio (compressor work / turbine work) is **large** in a gas turbine (often 40-60%), but tiny in a steam plant (not from GfG).
- **Combined cycle:** the hot gas-turbine exhaust makes steam for a Rankine cycle -> higher overall efficiency (not from GfG).

### 4. Rankine vs Brayton
| Aspect | Rankine | Brayton |
|---|---|---|
| Used in | Steam power plants | Gas turbines, jet engines |
| Working fluid | Water / steam (phase change) | Air / gas (no phase change) |
| Compression device | Pump (liquid) | Compressor (gas) |
| Heat addition | Boiler (constant pressure) | Combustor (constant pressure) |
| Expansion device | Steam turbine | Gas turbine |
| Heat rejection | Condenser | Exhaust / heat exchanger |
| Compression work | Very small | Large |
| Real efficiency | about 30-40% | about 30-40% simple cycle (not from GfG) |

### 5. Carnot cycle — the benchmark (GfG)
- Four reversible processes: isothermal expansion, adiabatic expansion, isothermal compression, adiabatic compression.
- **eta = 1 - Tc / Th** (Kelvin). It is the **maximum** efficiency any engine can reach between two temperatures.

### 6. Worked examples
**Example 1 — Carnot limit.** Th = 600 K, Tc = 300 K: eta = 1 - 0.5 = **50%** (GfG). Real Rankine plants (30-40%) stay below it.

**Example 2 — Work and heat rejected.** Plant absorbs 1200 J and rejects 700 J: W = 1200 - 700 = **500 J**; eta = 500/1200 = **41.7%**.

**Example 3 — Heat rejected from efficiency.** eta = 40%, Q_in = 2000 J. W = 0.4 x 2000 = 800 J; Q_out = 2000 - 800 = **1200 J** (GfG).

**Example 4 — Brayton efficiency.** Pressure ratio 10, gamma = 1.4: exponent 0.4/1.4 = 0.2857; 10^0.2857 = 1.93; eta = 1 - 1/1.93 = **48.2%** (ideal; real engines are lower).

**Example 5 — Rankine net work.** Turbine gives 800 kJ/kg, pump takes 8 kJ/kg, boiler adds 2400 kJ/kg: W_net = 792; eta = 792/2400 = **33%**.

### Common exam traps & quick MCQ facts
- **Rankine = steam power plant; Brayton = gas turbine / jet engine.**
- Rankine order: **pump -> boiler -> turbine -> condenser**.
- Brayton order: **compressor -> combustion chamber -> turbine -> exhaust**.
- Rankine heat addition and rejection happen at **constant pressure**; Brayton too (both **isobaric**).
- Compression and expansion in the ideal cycles are **isentropic**.
- Real Rankine efficiency is about **30-40%**.
- Improvements: **supercritical, reheat, regenerative**.
- Rankine working fluid changes phase; Brayton fluid does **not**.
- Brayton efficiency is limited by **turbine material temperature**.
- Carnot efficiency uses **Kelvin**; it is the upper limit.
- Condenser lowers exhaust pressure -> more turbine work.
- Brayton uses: jet engines, turbochargers, gas turbines, spacecraft power.
- Otto/Diesel (reciprocating engines) vs Rankine/Brayton (turbine plants) — don't mix.
- Pump work in Rankine is very small compared with turbine work.

### How to answer the previous questions
There are no previous questions listed yet. Likely patterns:
- **"Which cycle is used in steam power plant / jet engine?"** — Rankine / Brayton.
- **"Draw / describe the Rankine cycle."** — give the 4 steps with components (pump, boiler, turbine, condenser) and the flow diagram above.
- **"How can Rankine efficiency be improved?"** — supercritical, reheat, regenerative (plus higher boiler T/P, lower condenser pressure).
- **"Limitation of Brayton cycle?"** — material temperature limit and friction losses.
- **"Compare Rankine and Brayton."** — use the comparison table.
- **Numeric:** eta = W/Q_in, W = Q_in - Q_out; Carnot eta = 1 - Tc/Th in Kelvin.

*Source (GfG): What are Thermodynamic Cycles? Carnot, Rankine, Otto, and Diesel — https://www.geeksforgeeks.org/thermodynamic-cycles/ . Brayton pressure-ratio formula, back work ratio, combined cycle, plant efficiency figures (about 42% coal) and component details are standard facts (not from GfG).*

## Machine Design (Gears, Bearings, Springs & Fasteners) (0, 0)

**Why it may come in exams:** Engineering Mechanics & SOM already tests shaft design and section modulus — machine design (the components built onto those shafts) is a natural, currently-light next topic. Typical questions: "which element transmits motion between shafts", "which gear for right-angle drive / large speed reduction", "difference between bolt and screw", "type of bearing", "spring rate", "gear ratio calculation".

**Note on sources:** GfG has no dedicated article for these machine elements (searches returned unrelated pages and two guessed URLs gave 404). Content below comes from top web results (Fictiv fasteners guide, igus/Machine Design/KHK gear articles, Roy Mech / spring-design pages) and standard textbook facts — all **(not from GfG)**.

### 1. What is machine design?
- **Machine design** = choosing the shape, size and material of machine parts so they carry loads safely, last long, and cost little.
- A machine is built from **machine elements**: shafts, gears, bearings, springs, fasteners, couplings, clutches, brakes, belts, chains.
- Basic design check: **working stress <= allowable stress = (yield or ultimate strength) / factor of safety (FOS)**. FOS = strength / working stress; FOS is always greater than 1.

| Element | Function | Types |
|---|---|---|
| **Gears** | transmit **motion and torque** with **no slip** | **spur** (parallel shafts, straight teeth), **helical** (angled teeth — quieter, stronger), **bevel** (intersecting shafts), **worm** (perpendicular, **very high reduction, self-locking**), **rack and pinion** (rotary → linear) |
| **Bearings** | support a shaft and **reduce friction** | **ball, roller** (rolling contact — low friction, high speed), **journal/sleeve** (sliding contact — heavy loads, quiet), **thrust** (axial loads) |
| **Springs** | **store and release energy**, absorb shock | **helical** (compression, tension), **leaf** (vehicle suspension), **torsion**, **spiral** (clocks) |
| **Fasteners** | join parts | **temporary — bolts, screws, keys, pins, cotters**; **permanent — welding, riveting, brazing** |

**Gear relations**, which is where the numericals come from:
> **Gear ratio = N₁/N₂ = T₂/T₁** (speed is inverse to tooth count)
> **Module m = D/T**, and **circular pitch = πD/T = πm**

**Two gears mesh only if they have the same module.** A **larger driven gear turns slower but
with more torque** — speed and torque always trade against each other, since power is
conserved.

**Why a worm gear is special:** it gives a **very large reduction in one stage** and is
usually **self-locking** — the worm can drive the wheel, but the wheel cannot drive the worm
back, which is why it is used in hoists and lifts where a load must not run away.

**Belt vs gear drive** is the standard comparison: a **belt** is cheap, quiet, absorbs shock
and tolerates **long centre distances**, but it **slips** so the ratio is not exact; a **gear**
gives an **exact ratio** and handles high torque, but needs precise alignment and
lubrication. **Spring stiffness k = F/x**, and energy stored **= ½kx²**.

| Element | Purpose |
|---|---|
| Gear | transmits rotational motion/torque between shafts, can change speed or direction |
| Bearing | supports a rotating shaft and reduces friction (ball, roller, or plain/sleeve types) |
| Spring | stores and releases mechanical energy, absorbs shock (torsional, compression, tension types) |
| Fastener | joins parts together (bolts, nuts, screws, rivets) |

### 2. Gears
A **gear** is a toothed wheel that meshes with another to transmit motion and torque without slipping.

**Key terms**
| Term | Meaning |
|---|---|
| Pinion | the smaller gear of a pair |
| Pitch circle | imaginary circle where gears effectively roll on each other; diameter D |
| Module (m) | m = D / T (pitch diameter in mm divided by number of teeth T); two gears must have the **same module** to mesh |
| Circular pitch | distance between corresponding points of adjacent teeth = pi x m |
| Pressure angle | angle of tooth force line; standard 20 degrees (14.5 degrees older) |
| Gear ratio (speed ratio) | N_driver / N_driven = T_driven / T_driver |

**Types of gears**
| Gear | Shaft arrangement | Features | Typical ratio |
|---|---|---|---|
| **Spur** | parallel | straight teeth, simplest, cheap, noisy at speed, no axial thrust | 1:1 to 6:1 |
| **Helical** | parallel (or crossed) | angled teeth engage gradually, smooth, quiet, strong; produces **axial thrust** | 3:2 to 10:1 |
| **Double helical (herringbone)** | parallel | two opposite helices cancel axial thrust | high |
| **Bevel** | intersecting (usually 90 degrees) | conical shape, changes direction | 3:2 to 5:1 |
| **Worm and worm wheel** | non-intersecting, perpendicular | large speed reduction, **self-locking**, low efficiency, heat | 5:1 to 300:1 |
| **Rack and pinion** | rotary <-> linear | converts rotation to straight-line motion (steering, lathe carriage) | - |
| **Planetary (epicyclic)** | co-axial | compact, high ratio, used in automatic transmissions | - |

**Gear ratio rules**
- **Speed ratio = N1 / N2 = T2 / T1** (N = rpm, T = teeth). Bigger driven gear -> slower, **more torque**.
- Gear ratio > 1 (driver faster) = speed **increase**; < 1 = speed **reduction**. Torque changes inversely: T_out = T_in x (T_driven / T_driver) (ideal, no loss).
- **Compound train:** overall ratio = product of stage ratios.
- Idler gear changes only the **direction**, not the ratio.

### 3. Bearings
A **bearing** supports a rotating (or sliding) part, keeps its position, and **reduces friction and wear**.

**Classification**
| Type | How it works | Examples / use |
|---|---|---|
| **Sliding (plain / journal / sleeve)** | shaft slides in a lubricated bush; oil film separates surfaces | engine crankshaft, large heavy shafts, quiet running |
| **Rolling-element (anti-friction)** | balls or rollers roll between an inner and outer ring (race) -> rolling friction instead of sliding | motors, fans, wheels, gearboxes |

**Rolling-element types**
- **Ball bearing** — balls between races. The **deep-groove ball bearing** is the most common; handles radial and some axial load.
- **Cylindrical roller bearing** — larger contact area, **high radial load**, poor axial load.
- **Tapered roller bearing** — conical rollers, handles **combined radial + axial** load (car wheel hubs, heavy machinery).
- **Needle roller bearing** — thin long rollers, compact, high radial load.
- **Thrust bearing** — takes mainly **axial** load.
- A ball bearing has one ring fixed and one rotating; the balls turn sliding friction into rolling friction.

**Bearing basics**
- Lubrication (oil/grease) reduces friction, heat and wear. Poor lubrication is the commonest bearing failure.
- Bearing life: L10 life = (C / P)^3 million revolutions for ball bearings (C = dynamic load rating, P = equivalent load); exponent is 10/3 for roller bearings.
- Ball bearings: lower friction, higher speed; roller bearings: higher load capacity.

### 4. Springs
A **spring** is an elastic element that deflects under load and returns to shape, so it **stores energy**, absorbs shock and vibration, and provides force.

| Spring | Description | Use |
|---|---|---|
| **Helical compression** | coil, resists axial push | vehicle suspension, pens, valves |
| **Helical extension (tension)** | coil with end hooks | trampolines, garage doors |
| **Torsion** | coil loaded by a twisting moment | clothes pegs, door hinges |
| **Leaf (laminated)** | stack of flat curved plates | truck and rail-wagon suspension |
| **Belleville (disc)** | conical disc | very high load in small space |
| **Spiral / flat** | flat strip wound as spiral | clocks, watches |

**Key formulas (helical compression spring)**
- **Stiffness (spring rate) k = G d^4 / (8 D^3 n)**, where G = shear modulus of wire, d = wire diameter, D = mean coil diameter, n = number of active coils.
- **Deflection delta = F / k = 8 F D^3 n / (G d^4)**.
- **Spring index C = D / d** (usually 4-12).
- Energy stored = 1/2 F delta = 1/2 k delta^2.
- Springs in **parallel**: k = k1 + k2 (stiffer). Springs in **series**: 1/k = 1/k1 + 1/k2 (softer).
- Torsion spring (wire in bending) uses Young's modulus E, not G: k = E d^4 / (64 D n) per radian.

### 5. Fasteners
**Fasteners** join parts. They may be **permanent** (rivets, welds), **semi-permanent** (dowel pins, threaded inserts) or **removable/non-permanent** (bolts, nuts, screws).

| Fastener | Notes | Removable? |
|---|---|---|
| **Bolt + nut** | passes through both parts, tightened by a nut; high tensile strength, needs access to both sides | Yes |
| **Screw** | threads cut into one part (tapped hole); tightened by head | Yes |
| **Stud** | threaded at both ends, one end fixed in a part | Yes |
| **Rivet** | headed pin deformed to form a second head; light, fatigue-resistant, aircraft and boilers | **No (permanent)** |
| **Washer** | spreads load, protects surface, locking washers resist vibration | - |
| **Dowel pin / key / cotter** | alignment, shear resistance, transmit torque (key on shaft) | Semi |
| **Snap fit / clip** | fast assembly in plastics, low strength | Limited |

- **Threads:** metric (60 degrees, ISO) and Whitworth (55 degrees); square/ACME/buttress for **power transmission** (screw jack, lead screw).
- **Preload:** a good target is 65-80% of the bolt's proof load; e.g. an M6 steel bolt needs about 7-8 N.m torque.
- **Thread engagement:** about 1 x diameter in steel, 1.5 x in aluminium, 2 x in plastic.
- **Spacing:** hole spacing >= 2 x diameter; edge distance >= 1.5 x diameter.
- **Preventing loosening:** lock nuts (nylon-insert), lock washers, split pins, threadlocker adhesive.
- **Rivet failure modes:** shearing of rivet, crushing of rivet or plate, tearing of plate between holes and at edge.
- Mechanical fastening vs welding: fastening is reworkable and good for dissimilar materials; welding gives a stronger, leak-proof but permanent joint.

### 6. Worked examples
**Example 1 — Gear ratio and torque.** Pinion 20 teeth at 1200 rpm drives gear of 60 teeth.
- Ratio = 60 / 20 = **3:1**. Output speed = 1200 / 3 = **400 rpm**.
- If input torque is 10 N.m, output torque (ideal) = 10 x 3 = **30 N.m**.

**Example 2 — Module and pitch diameter.** Gear has 40 teeth, module 3 mm: D = m x T = 3 x 40 = **120 mm**. Two meshing gears (T1 = 20, T2 = 40, m = 3): centre distance = m (T1 + T2) / 2 = 3 x 60 / 2 = **90 mm**.

**Example 3 — Compound gear train.** Stage 1 ratio 4:1, stage 2 ratio 3:1 -> overall 12:1. Input 1800 rpm -> output **150 rpm**.

**Example 4 — Spring rate.** d = 4 mm, D = 32 mm, n = 8, G = 80 GPa (steel).
- k = G d^4 / (8 D^3 n) = (80 000 N/mm^2 x 256) / (8 x 32768 x 8) = 20 480 000 / 2 097 152 = **9.77 N/mm**.
- A 100 N load compresses it 100 / 9.77 = **10.2 mm**.

**Example 5 — Springs in series/parallel.** k1 = 10, k2 = 20 N/mm. Parallel: **30 N/mm**. Series: 1/k = 1/10 + 1/20 = 0.15 -> **6.67 N/mm**.

**Example 6 — Factor of safety.** Yield strength 250 MPa, allowable working stress 100 MPa: FOS = 250 / 100 = **2.5**.

### Common exam traps & quick MCQ facts
- Gear = transmits motion/torque; bearing = supports shaft and **reduces friction**; spring = **stores energy**; fastener = joins.
- **Worm gear** gives the highest speed reduction in one stage and can be **self-locking**.
- **Bevel gear** — shafts meeting at an angle (usually 90 degrees).
- **Spur gear** — parallel shafts, straight teeth; **helical** — smoother and quieter, but produces **axial thrust**.
- **Herringbone** gear cancels axial thrust.
- **Rack and pinion** converts rotary to linear motion.
- Gears meshing must have the **same module** (and pressure angle).
- Speed ratio = T_driven / T_driver; higher ratio -> lower output speed, higher torque.
- Idler gear: direction only, not speed ratio.
- **Ball bearing** = rolling friction; **sleeve bearing** = sliding with oil film.
- **Tapered roller bearing** carries both radial and axial loads.
- Spring in **parallel adds** stiffness; in **series** reduces it.
- **Rivet** is a permanent fastener; **bolt/nut/screw** are removable.
- **Square / ACME threads** transmit power; **V (metric) threads** are for fastening.
- FOS is based on yield strength for ductile material and ultimate strength for brittle material.

### How to answer the previous questions
There are no previous questions listed for this topic yet; prepare for these patterns:
- **"Function of a gear / bearing / spring / fastener?"** — one-line job from the table in section 1.
- **"Which gear for right-angle shafts / large reduction / parallel shafts?"** — bevel / worm / spur or helical.
- **"Types of bearings; difference between ball and roller bearing."** — rolling vs sliding; ball = lower friction and higher speed; roller = heavier radial load.
- **Gear numeric:** ratio = T2/T1; N2 = N1 x T1/T2; torque scales inversely.
- **Spring numeric:** k = G d^4 / (8 D^3 n); series/parallel formulas.
- **"Permanent vs removable fastener?"** — rivet/weld vs bolt/screw.

*Source: own knowledge and non-GfG web sources — Fictiv "Mechanical Fasteners: A Complete Hardware Guide" https://www.fictiv.com/articles/mechanical-fasteners-guide ; igus gear types https://toolbox.igus.com/motion-plastics-blog/types-of-gears/ ; Machine Design "Spur, Helical, Bevel, and Worm Gears" https://www.machinedesign.com/learning-resources/whats-the-difference-between/article/21832142/whats-the-difference-between-spur-helical-bevel-and-worm-gears ; Roy Mech helical springs https://roymech.org/Useful_Tables/Springs/Springs_helical . No GfG article found for these machine elements (not from GfG).*

## CNC Machines & Computer-Aided Manufacturing (CAM) (0, 0)

**Why it may come in exams:** Machining & Workshop Practice already covers manual machines (lathe, drilling) — CNC/CAM is the modern, computer-controlled evolution of the same subject, a very natural exam progression. Typical questions: "full form of NC/CNC/CAD/CAM", "NC vs CNC", "what does CAM produce", "what is G-code", "which is used to make drawings".

### 1. Basic idea
- Old (conventional) machines are run by a skilled operator turning handwheels. **Numerical-control machines** are run by **coded instructions** (numbers, letters, symbols) that tell the tool where to go, how fast, and how deep.
- Analogy: manual machine = driving a car yourself; CNC = a self-driving car following a stored route (the program).
- Evolution: **Manual -> NC (punch card) -> CNC (computer inside) -> DNC / networked -> CAD/CAM integrated factory**.

### 2. NC (Numerical Control) — GfG
- A conventional automation method for machine tools that works through **numbers, letters and symbols** following programmed instructions.
- Instructions are given with **punch cards** (hardwired logic).
- Changing a program means changing the punch-card data — **low flexibility**.
- Limited computational capability; cannot run continuously for long periods.
- **Non-programmable / hardwired**; economical, low maintenance; high accuracy.

### 3. CNC (Computer Numerical Control) — GfG
- An improved control system with a **microcomputer built into the machine**, programmed in **alphanumeric code**.
- Instructions go in through the **keyboard** attached to the computer; program changes are made **directly on the computer**.
- Much greater computational capability and flexibility; can **run continuously up to 24 hours**.
- **Programmable / softwired**; costly with higher maintenance. Programs are produced with the help of **CAD**.
- GfG's comparison table lists CNC accuracy as lower than NC — this is how the GfG page puts it; do not argue in an MCQ, but note that in industry CNC is regarded as highly accurate (not from GfG).

### 4. NC vs CNC (exam favourite)
| Aspect | NC (Numerical Control) | CNC (Computer Numerical Control) |
|---|---|---|
| Control | Hardwired, punch-card instructions | Microcomputer built into the machine |
| Instruction input | Punch cards | Keyboard / computer (CAD generated) |
| Flexibility | Low — changing a program means changing the punch card | High — program is edited directly in software |
| Programmability | Non-programmable (hardwired) | Programmable (softwired) |
| Computation | Limited | Much greater |
| Operation | Cannot run continuously for long | Can run continuously (up to 24 hours) |
| Cost / maintenance | Low | Higher |
| Examples (GfG) | 3D printers, boring tools | Lasers, mills |

### 5. How a CNC machine works (not from GfG)
1. Part is designed in CAD.
2. A part program (**G-code**) is written or generated.
3. Machine control unit (MCU) reads the program line by line.
4. MCU sends signals to **servo motors / stepper motors** that move each axis.
5. **Feedback devices** (encoders, resolvers) report the real position (closed-loop) so error is corrected.
6. The tool cuts the workpiece; coolant and tool changer work automatically.

**Parts of a CNC system:** input device, MCU (the "brain"), drive system (motors + lead screws), machine tool (bed, spindle), feedback system.

**Programming codes**
| Code | Meaning | Examples |
|---|---|---|
| **G-code** | geometric / preparatory moves | G00 rapid move, G01 linear cutting move, G02/G03 circular arc CW/CCW |
| **M-code** | miscellaneous machine functions | M03 spindle on (CW), M05 spindle stop, M08 coolant on, M30 program end |
| N, T, S, F | block number, tool, spindle speed, feed rate | S1200 = 1200 rpm, F100 = feed 100 |

**Axes:** X (left-right), Y (front-back), Z (up-down, along spindle). 3-axis mill = X, Y, Z. **Multi-axis (4-/5-axis)** machining adds rotation and makes complex shapes (GfG mentions multi-axis machining).
**Open-loop** uses stepper motor without feedback (cheaper); **closed-loop** uses feedback (accurate).

### 6. CAD (Computer-Aided Design) — GfG
- Use of computers to **design** models of physical products: creating, modifying and analysing designs; makes **2D drawings and 3D models**.
- Examples: **AutoCAD, Autodesk Inventor, CATIA, SolidWorks**.
- Features: 2D/3D modelling, visualisation, simulation, collaboration.
- Applications: solid modelling, drafting, surface modelling, animation, assembly.

### 7. CAM (Computer-Aided Manufacturing) — GfG
- Software that **automates manufacturing** by converting a CAD model into machine-readable instructions (**G-code**) that control CNC machines.
- Examples: Work NC, Siemens NX, Power MILL, SolidCAM.
- **Key functions:** toolpath optimisation, multi-axis machining, simulation and validation (catching collisions before cutting), CAD integration.
- **Applications:** laser cutting, metal working, 3D milling, metal spinning, wood turning, glass working; automotive parts, medical implants, electronics, tool and die making.

| Step | What happens | Tool |
|---|---|---|
| **1. CAD** | the part is **designed as a 3-D model** | AutoCAD, SolidWorks, CATIA, Fusion 360 |
| **2. CAM** | the model is converted into a **toolpath**, then **post-processed into G-code** | Mastercam, Fusion CAM |
| **3. CNC** | the machine's controller **executes the G-code**, driving the axes by servo motors | CNC lathe, CNC mill, machining centre |
| **4. Part** | finished to within tolerance, **repeatably** | |

**CNC = Computer Numerical Control** — a machine tool whose movements are directed by a
stored program rather than by a human turning handwheels.

| Code | Meaning | Examples |
|---|---|---|
| **G-code** | **geometry / motion** | **G00** rapid move · **G01** linear feed · **G02/G03** circular CW/CCW · **G20/G21** inch/mm · **G90/G91** absolute/incremental |
| **M-code** | **miscellaneous / machine functions** | **M03/M04** spindle on CW/CCW · **M05** spindle stop · **M06** tool change · **M08** coolant on · **M30** program end |

**That G versus M distinction is the standard question: G-codes control *movement*, M-codes
control *machine functions*.** The other pair is **G90 absolute** (every coordinate measured
from one fixed origin) versus **G91 incremental** (each measured from the previous point).

**Why CNC over manual machining:** **high accuracy and repeatability**, **complex shapes** a
human could not cut, **less labour and less skill per part**, and continuous operation — at
the cost of **high initial investment** and the need for programming skill. It only pays
for **medium to large batches**; a single simple part is still faster on a manual machine.
Related terms: **CIM** (Computer Integrated Manufacturing — the whole plant integrated),
**FMS** (Flexible Manufacturing System) and **additive manufacturing (3-D printing)**, which
**adds** material instead of cutting it away.

**CAD-to-CAM workflow (GfG, 10 steps):** CAD design -> export file (STL, STEP) -> import into CAM -> CAM programming (tools, feeds, speeds) -> simulation -> **G-code generation** -> machine setup -> manufacturing -> quality control -> iterative improvement.

**Terms (GfG):** **Toolpath** = pre-planned route of the cutting tool; **Post-processor** = converts toolpath data into G-code for a specific CNC controller.

### 8. CAD vs CAM
| Aspect | CAD | CAM |
|---|---|---|
| Full form | Computer-Aided Design | Computer-Aided Manufacturing |
| Purpose | Make 2D drawings and 3D models | Plan the machining process using the model |
| Output | Digital model / drawing | Machine-readable G-code |
| Main users | Design engineers | Trained machinists / programmers |
| Focus | Creativity, shape | Efficiency, precision |
| Equipment | Computer + CAD software | Computer + CAM software + machine |

Together they form **CAD/CAM**.

### 9. Advantages and disadvantages
**Advantages of CAM / CNC (GfG):** accuracy, complex geometry, efficiency and productivity, cost saving, safety, consistent batches.
**Disadvantages (GfG):** high initial investment, complexity and training, technology dependency, limited flexibility mid-production, maintenance cost, compatibility issues between vendors.
Also (not from GfG): skilled programmers still needed; not cost-effective for one-off simple parts.

### 10. Worked examples
**Example 1 — Spindle speed.** Cut a 50 mm diameter job at cutting speed 30 m/min: N = 1000 V / (pi D) = 1000 x 30 / (3.1416 x 50) = **191 rpm** -> program `S191 M03`.

**Example 2 — Feed time.** Length of cut 120 mm, feed 0.2 mm/rev, N = 400 rpm: feed rate = 0.2 x 400 = 80 mm/min; time = 120 / 80 = **1.5 min**.

**Example 3 — Reading a G-code block.** `G01 X50 Y20 F100` = move in a straight line cutting to X = 50, Y = 20 at feed 100 mm/min. `G00 Z5` = rapid move up to Z = 5. `M30` = end of program.

**Example 4 — Choose NC or CNC.** A shop must change its part program every day and run 24 hours -> **CNC** (flexible, softwired, continuous).

### Common exam traps & quick MCQ facts
- **NC** = Numerical Control; **CNC** = Computer Numerical Control; **DNC** = Direct/Distributed Numerical Control.
- NC uses **punch cards**; CNC uses a **built-in microcomputer** and keyboard.
- NC is **hardwired**; CNC is **softwired / programmable**.
- CNC can run **continuously up to 24 hours** (GfG).
- **CAD** designs; **CAM** manufactures. CAM output = **G-code**.
- **G-code** = geometry/motion; **M-code** = machine functions (spindle, coolant).
- **G00** = rapid traverse, **G01** = linear interpolation, **G02/G03** = circular interpolation CW/CCW.
- **Toolpath** = route of the cutting tool; **post-processor** adapts it to a specific controller.
- Common CAD files: **STL, STEP**.
- Examples: AutoCAD, SolidWorks, CATIA (CAD); Siemens NX, Power MILL, SolidCAM (CAM).
- 3 basic axes: **X, Y, Z**; 5-axis machines make complex surfaces.
- CNC feedback: **encoder** gives position; closed-loop is more accurate than open-loop.
- Main CAM disadvantage: **high initial cost**.

### How to answer the previous questions
No previous questions are listed for this topic yet; expect these patterns:
- **"Full form of CNC / CAD / CAM / G-code use?"** — as above.
- **"Differentiate NC and CNC."** — use the NC vs CNC table (punch card vs computer, hardwired vs softwired, flexibility, 24-hour operation).
- **"Role of CAM?"** — converts CAD model to toolpath and G-code for the CNC.
- **"Advantages of CNC?"** — accuracy, repeatability, complex shapes, productivity, safety, consistency.
- **Numeric:** N = 1000 V / (pi D); time = length / (feed x rpm).

*Source (GfG): Numeric Control (NC) and Computer Numeric Control (CNC) — https://www.geeksforgeeks.org/software-engineering/numeric-control-nc-and-computer-numeric-control-cnc/ , What is CAM — https://www.geeksforgeeks.org/software-engineering/what-is-cam-computer-aided-manufacturing/ , Difference between CAD and CAM — https://www.geeksforgeeks.org/difference-between-cad-and-cam/ . G-code/M-code lists, working of the MCU/feedback, axes and the spindle-speed numerics are standard facts (not from GfG).*

## Robotics & Mechatronics (0, 0)

**Why it may come in exams:** modern mechanical-engineering exams increasingly blend in automation/robotics content, and CNC/manufacturing topics already tested here are a natural stepping stone toward this currently-untested area. Typical questions: "what is mechatronics", "components of a robot", "degrees of freedom of an industrial robot", "types of industrial robots", "function of a sensor / actuator / end effector", "three laws of robotics".

### 1. What is mechatronics?
- **Mechatronics** = **Mecha**nical + Elec**tronics** engineering, combined with computer/software and control engineering, to design **smart, integrated** products. Term first used in Japan (1969, Yaskawa) (not from GfG).
- A normal machine only moves; a mechatronic machine **senses, thinks, and acts** (e.g. washing machine, ABS brakes, CNC machine, drone, robot, 3D printer).

**Mechatronics is the deliberate integration of four disciplines into one design:**

| Discipline | Contributes |
|---|---|
| **Mechanical** | structure, linkages, transmission, motion |
| **Electrical / electronic** | **sensors**, **actuators**, motors, power circuits |
| **Computer** | the **control software** and embedded processing |
| **Control engineering** | **feedback loops**, stability, PID tuning |

The point is that these are **designed together rather than bolted together** — a modern
camera, washing machine, antilock braking system, CNC machine, drone or robot cannot be
designed well by treating the mechanism, the electronics and the software as separate
projects.

**Robotics terminology** that goes with it:

| Term | Meaning |
|---|---|
| **Degrees of freedom (DOF)** | the number of **independent movements** the robot can make — an industrial arm typically has **6** |
| **End effector** | the tool at the wrist — gripper, welding torch, spray head |
| **Manipulator** | the arm itself: links joined by joints |
| **Payload** | the maximum weight it can carry |
| **Repeatability** | how closely it **returns to the same point** — usually better than its absolute accuracy |
| **Work envelope** | the volume of space it can reach |

**Robot configurations:** **cartesian** (three linear axes), **cylindrical**, **spherical**,
**SCARA** (fast, for assembly and pick-and-place) and **articulated** (the jointed arm, most
flexible). The classic industrial applications are the **3 Ds — dull, dirty and dangerous**:
welding, painting, material handling, assembly and inspection.

**Four building blocks of a mechatronic system (not from GfG):** sensors, actuators, controllers, and mechanical components.

### 2. What is a robot?
- A **robot** is a programmable machine that can carry out a series of actions automatically. **Industrial robots** are programmed mechanical devices that replace humans in dangerous, repetitive tasks with higher accuracy and no fatigue (GfG).
- **Robotics** = the branch combining mechanical, electrical and computer engineering to design, build and use robots.
- The word "robot" came from Karel Capek's 1920 play (Czech *robota* = forced labour). Isaac Asimov's **Three Laws of Robotics**: (1) do not harm a human; (2) obey humans unless this breaks law 1; (3) protect itself unless this breaks laws 1-2 (not from GfG).

### 3. Basic robot components
| Component | Role | Examples |
|---|---|---|
| **Sensor** | gathers information from the environment or the robot itself (the "eyes and ears") | proximity, ultrasonic, infrared, light, touch, force, encoder, camera |
| **Actuator** | produces motion (the "muscles") | electric motors (DC, servo, stepper), hydraulic and pneumatic cylinders |
| **Controller / Program** | decides what the robot does and when, based on sensor input (the "brain") | microcontroller, PLC, computer |
| **End effector** | the "hand" that does the work | gripper, welding torch, spray gun, suction cup |
| **Manipulator (arm)** | jointed links that move the end effector | arm + wrist |
| **Power supply** | energy source | battery, mains, hydraulic pump, compressed air |
| **Structure / frame** | mechanical body | links, base, joints |

**Sense -> decide -> act loop**

```
        +----------------------------------------------------+
        |                                                    |
        v                                                    |
   [ SENSOR ] --> [ CONTROLLER ] --> [ ACTUATOR ] --> [ ENVIRONMENT ]
    measures         compares with      moves,           changes,
    the state        the set point      heats,           and is measured
                     and decides        switches         again  ...
        ^                                                    |
        +--------------------- FEEDBACK ---------------------+
```

**This closed loop is the core of every automated system.** The sensor measures, the
controller **compares the measurement with the desired set point** and computes the
**error**, the actuator acts to reduce that error, the environment changes, and the sensor
measures again — continuously.

| | **Open loop** | **Closed loop (feedback)** |
|---|---|---|
| Checks the output? | **no** | **yes** |
| Corrects disturbances? | **no** | **yes** |
| Accuracy | depends entirely on calibration | **self-correcting** |
| Complexity / cost | **simple, cheap** | more complex |
| Stability | always stable | **can oscillate or go unstable** if badly tuned |
| Example | a toaster on a timer; a washing machine running a fixed cycle | a thermostat; **cruise control**; a servo motor |

**The PID controller** is the standard industrial answer, and each term does a distinct job:
**P (proportional)** reacts to the **present** error — bigger error, bigger correction;
**I (integral)** accumulates **past** error and so removes the residual **steady-state
offset** that P alone leaves; **D (derivative)** reacts to the **rate of change**, damping
overshoot and oscillation. Tuning is the trade-off between a **fast response** and
**stability**.

- **Open-loop** control: no feedback (a stepper motor executes steps blindly). **Closed-loop** control: sensor feedback corrects error (servo motor with encoder) — more accurate.
- **Controller types (not from GfG):** P, PI, PID (PID = proportional + integral + derivative action).

### 4. Industrial robots (GfG)
- An industrial robot arm needs **six joints (six degrees of freedom / axes)** to put a tool at **any position and any angle**. Each joint gets signals from the controller; sensors give feedback.
- **Degrees of freedom (DOF)** = number of independent motions. Three give position (x, y, z), three give orientation (roll, pitch, yaw). A **joint** may be **revolute (rotary)** or **prismatic (linear)**.

**Classification by control method (GfG)**
| Type | How it moves |
|---|---|
| **Pick and place** | mechanical end stops fix two stopping positions per axis; moves between adjustable stops |
| **Point to point** | servo position control; moves through programmed points, each with all joint angles defined |
| **Continuous path** | smooth paths of any shape, speed varies continuously (e.g. painting, arc welding) |

**Classification by programming (teaching) method (GfG)**
- **Pick-and-place programming:** set mechanical stops, program the sequence.
- **Walk-through / lead-through teaching:** operator physically moves the arm (or a handheld device) and the path is recorded.
- **Off-line programming:** program written on a computer in a robot language ("move axis A through distance D").

**Classification by arm geometry (GfG)**
| Type | Characteristics |
|---|---|
| **Cartesian / rectilinear / gantry** | three linear joints (x, y, z) |
| **SCARA** | cylindrical arm with two parallel rotary joints; common in **assembly** |
| **Articulated arm** | rotary joints, 2 to 10+ joints on a rotating base; most flexible |
| **Polar / spherical** | twisting base + 2 rotary and 1 linear joint |
| Cylindrical (not from GfG) | one rotary base + 2 linear (height and reach) |

**Industrial applications (GfG):** die casting, spot and arc welding, injection moulding, foundry work, machine tool loading, heat treatment, brick and glass manufacturing, forging.

### 5. Mobile robots (GfG)
- Machines controlled by software that use **sensors** (and AI) to move around and decide in their environment.
- **By environment:** aerial (**UAV**, drones), land (**UGV**), underwater (**AUV**).
- **By locomotion:** wheeled (AIV), humanoid, legged (e.g. hexapod).
- **Features:** wireless communication, locomotion-control software, hierarchical control.
- **Applications:** education and research, handling explosives, military, firefighting and rescue, mining, construction, photography, planetary exploration.
- Other types (not from GfG): **cobots** (collaborative robots that work safely beside humans), service robots, medical robots.

### 6. Advantages and disadvantages of robots (not from GfG)
- **Advantages:** repeatability and accuracy, work in hazardous places, no fatigue, 24 hours a day, consistent quality.
- **Disadvantages:** high initial cost, needs programming/maintenance skills, limited adaptability to unexpected situations, can displace manual jobs.

### 7. Worked examples
**Example 1 — Degrees of freedom.** A robot arm with 6 revolute joints has **6 DOF**; it can reach any point in space with any orientation. A SCARA with 4 axes has 4 DOF — enough for pick-and-place assembly but not for arbitrary tilting.

**Example 2 — Identify the loop.** A line-following robot reads an infrared sensor, the microcontroller compares it with the line position, and motors steer. Sensor = IR, controller = microcontroller, actuator = motors; feedback present -> **closed-loop**.

**Example 3 — Choose the robot type.** Painting a car body needs a smooth path of any shape -> **continuous path**, articulated arm. Moving boxes between two conveyors using two fixed positions -> **pick and place**.

**Example 4 — Servo speed from gear.** Motor 3000 rpm with a 50:1 reduction gearbox -> joint speed = 3000 / 50 = **60 rpm**; joint torque rises about 50 times (ideal) — links back to Machine Design.

### Common exam traps & quick MCQ facts
- **Mechatronics = mechanical + electronics + computer + control.**
- Every robot: **sense -> decide -> act** (sensor -> controller -> actuator).
- Sensor = senses; **actuator = produces motion**; controller = brain; **end effector = hand/tool**.
- Industrial arm needs **six joints (6 DOF)** for any position + orientation.
- Joint types: **revolute (rotary)** and **prismatic (linear)**.
- Cartesian robot = **3 linear axes**; SCARA = assembly work; articulated = rotary joints, most flexible.
- **Pick and place** = two end stops per axis; **point to point** = servo through programmed points; **continuous path** = smooth curves.
- Teaching methods: **lead-through, walk-through, off-line programming**.
- **UAV** = aerial, **UGV** = ground, **AUV** = underwater.
- Actuator power sources: **electric, hydraulic, pneumatic**.
- **Cobot** = robot designed to work safely with humans.
- Closed-loop control uses **feedback**; open-loop does not.
- Typical uses of industrial robots: **welding, painting, assembly, material handling, machine loading**.

### How to answer the previous questions
No previous questions are listed for this topic yet; expect these patterns:
- **"What is mechatronics?"** — mechanical + electronic + computer + control integration; give one example.
- **"Components of a robot?"** — sensor, actuator, controller, end effector, power, structure with roles.
- **"Types of industrial robots / classification?"** — arm geometry table or control-method table.
- **"What is DOF? How many for an industrial arm?"** — independent motions; six.
- **"Applications of robots?"** — welding, assembly, painting, loading, hazardous work, exploration.
- **"Open vs closed loop?"** — feedback or not.

*Source (GfG): Industrial Robots — https://www.geeksforgeeks.org/industrial-robots/ , Mobile Robots — https://www.geeksforgeeks.org/artificial-intelligence/mobile-robots/ . Mechatronics definition and building blocks, sensor/actuator example lists, control-loop theory, Asimov's laws, cobots and advantages/disadvantages are standard facts (not from GfG; no GfG mechatronics-fundamentals page found).*

## Renewable Energy Systems (Solar & Wind) (0, 0)

**Why it may come in exams:** power-related content (thermodynamics, power plants) is already tested — renewable energy is the modern, increasingly common extension of power-generation topics in engineering exams. Typical questions: "which is a renewable source", "how does a PV cell work", "parts of a wind turbine", "types of solar cell and efficiency", "advantages/disadvantages of solar", "HAWT vs VAWT".

### 1. What is renewable energy? (GfG)
- Energy from natural resources that are **constantly replenished**: sunlight, wind, rain, tides, waves, geothermal heat. It is sustainable and emits minimal greenhouse gases compared with fossil fuels.
- Analogy: fossil fuel is a bank deposit being spent; renewable energy is a salary that arrives again every month.

| Source | How it works (GfG) |
|---|---|
| **Solar** | photovoltaic panels or concentrated solar power turn sunlight into electricity |
| **Wind** | turbine blades turn wind kinetic energy into electrical power |
| **Hydroelectric** | flowing water through dams drives turbines connected to generators |
| **Geothermal** | taps Earth's subsurface heat (volcanic/active regions) for electricity and heating/cooling |
| **Biomass** | wood, crop residues, waste burned for heat or converted to biofuel |
| **Wave and tidal** | energy from ocean waves and tides |

**Renewable vs non-renewable (GfG)**
| Aspect | Renewable | Non-renewable |
|---|---|---|
| Sources | Wind, solar, water | Coal, petroleum |
| Availability | Unlimited / reusable | Limited, finite |
| Sustainability | Long-term | Not sustainable |
| Cost | Lower running cost | Higher (extraction costs) |

**Key advantages:** inexhaustible, carbon-free generation, low maintenance, improving affordability, job creation.

### 2. Solar energy
Solar energy is renewable power from the sun's radiant energy.

| Route | How it works | Output |
|---|---|---|
| **Solar PV** | the **photovoltaic effect** in a PN junction turns photons **directly into electricity** | **DC**, needing an inverter |
| **Solar thermal / CSP** | **mirrors concentrate sunlight** to heat a fluid → steam → **Rankine cycle** | AC, via a turbine |
| **Wind** | moving air turns the **blades** → gearbox → **generator** | AC |

**PV converts light straight to electricity with no moving parts; CSP and wind both end in a
spinning generator.** That is the structural distinction worth stating.

**Wind power formula — the one that is calculated:**
> **P = ½ × ρ × A × V³ × Cp**

Power depends on the **cube of the wind speed**, so **doubling the wind speed gives eight
times the power** — which is why site selection dominates wind economics. **Cp** is the power
coefficient, and the **Betz limit caps it at 59.3%** — no turbine can extract more, because
the air must retain enough energy to keep moving out of the way.

| | **Renewable** | **Non-renewable** |
|---|---|---|
| Examples | solar, wind, hydro, biomass, geothermal, tidal | coal, oil, **natural gas**, nuclear |
| Replenishes | **naturally, continuously** | finite |
| Emissions | very low in operation | high (except nuclear) |
| Drawback | **intermittent** — needs storage or backup; low energy density; high initial cost | pollution, depletion |

**In Bangladesh:** **natural gas** dominates generation; the renewable share is small and is
led by **Solar Home Systems (SHS)**, one of the largest off-grid programmes in the world,
plus the **Kaptai hydro** plant (~230 MW) and the **Rooppur nuclear** project. **Wind
potential is limited** to the coastal belt, because average inland wind speeds are low — and
the V³ relationship above is exactly why that matters so much.

**Five types of solar energy (GfG)**
| Type | Idea |
|---|---|
| **Photovoltaic (PV)** | semiconductor panels absorb photons and release electrons -> electric current; modular, scalable, no emissions |
| **Solar thermal** | collectors capture radiation as heat, mainly for water heating |
| **Concentrated Solar Power (CSP)** | mirrors/lenses focus sunlight on a receiver, heating a fluid -> steam -> turbine (a Rankine-cycle-style plant); can store heat |
| **Passive solar** | building design (big windows, thermal mass, shading) uses sunlight without machines |
| **BIPV** | PV integrated into roofs, walls, windows |

**Photovoltaic effect — 3 steps (GfG)**
1. **Absorption** of photons by semiconductor (usually crystalline silicon).
2. **Electron-hole pairs** created: photon energy frees electrons, leaving holes.
3. **Current** — electrons move; metal plates collect it for an external load.

**Solar cell (PV cell)**
- A solar cell is a **p-n junction diode**: p-type silicon + n-type silicon. Light creates electron-hole pairs; electrons move to the n side, holes to the p side; this charge separation creates **photovoltage** (like a battery). Output is **DC**.
- Construction (GfG): anti-reflective cover glass, metallic grid strips, thin p-layer, p-n junction, thicker n-layer, collecting electrode, rear metal electrode, reflective layer.
- Terms: **solar cell -> solar panel (module) -> solar array**.

| Aspect | Monocrystalline | Polycrystalline | Thin film |
|---|---|---|---|
| Made from | single silicon crystal | melted silicon cast in square moulds | CdTe or CIGS |
| Efficiency (GfG) | 14-18% | 12-14% | 5-6% |
| Colour | black | bluish | - |
| Lifetime | 25-30 years | 20-25 years | 15-20 years |
| Merit | highest efficiency, good in low light | cheaper, less waste | light, flexible |
| Demerit | costly | needs more space | lowest efficiency, shorter life |

**Solar system block diagram (GfG)**
- **Solar panels** -> **charge controller** (stops overcharging; off-grid) -> **battery bank** (stores energy) -> **inverter** (DC to AC) -> **load**. Grid-connected systems add transformer, substation, power lines.

**Applications (GfG):** solar electricity (irrigation, commercial grid), solar distillation, solar water heating, solar furnaces, solar greenhouses, street lights, calculators.

### 3. Wind energy
- A wind turbine converts the **kinetic energy of wind** into mechanical energy, then into electricity.
- **Three main parts (GfG):** **tower**, **rotor blades**, **nacelle** (houses the gearbox and generator).
- **Origin of wind (GfG):** uneven heating of the atmosphere by the sun, irregular earth surface, and Earth's rotation.
- **Working:** wind flows over the blades -> pressure difference creates **lift and drag**; lift is larger than drag, so the rotor turns -> shaft (via gearbox) drives the generator.

**Types (GfG)**
| Type | Note |
|---|---|
| **HAWT** (horizontal axis) | most common, blades spin on a horizontal shaft facing the wind (yaw control needed) |
| **VAWT** (vertical axis) | shaft vertical, accepts wind from any direction (not from GfG detail) |
| **Hybrid** | combination |
By installation: **land-based, offshore, distributed**.

**Windmill vs wind turbine (GfG)**
| Aspect | Windmill | Wind turbine |
|---|---|---|
| Function | wind -> rotational mechanical energy | wind -> electricity |
| Blades | massive circular blade set | two or three blades |
| Principle | pressure differences | lift and drag |
| Use | water pumping, grain grinding | residential/commercial electricity |

**Power in the wind (not from GfG):** P = 1/2 x rho x A x v^3 (rho = air density about 1.2 kg/m^3, A = swept area, v = wind speed). Power rises with the **cube** of speed. **Betz limit:** a turbine can extract at most **59.3%** of this power.

### 4. Advantages and disadvantages
- **Advantages:** renewable and never run out; greatly cut carbon emissions; low operating cost (no fuel); decentralised generation; job creation, energy security.
- **Disadvantages:** **intermittent** (weather, night, calm wind); **high initial cost**; storage challenge; land/space need; wind turbines cause some environmental concerns (noise, birds) (GfG mentions environmental concerns).

### 5. Worked examples
**Example 1 — Solar cell output (not from GfG).** Panel area 1.6 m^2, irradiance 1000 W/m^2, efficiency 18%: P = 1000 x 1.6 x 0.18 = **288 W**.

**Example 2 — Daily energy.** The 288 W panel gets 5 peak sun hours: E = 288 x 5 = 1440 Wh = **1.44 kWh/day**.

**Example 3 — Wind power.** Rotor radius 20 m (A = pi r^2 = 1257 m^2), v = 10 m/s, rho = 1.2: P = 0.5 x 1.2 x 1257 x 1000 = **754 kW** available; Betz limit max = 0.593 x 754 = **447 kW**.

**Example 4 — Speed doubling.** If v doubles, P rises 2^3 = **8 times**.

**Example 5 — Choose a cell.** Roof space limited, best efficiency wanted -> **monocrystalline**; low budget with large area -> **polycrystalline**; flexible/lightweight -> **thin film**.

### Common exam traps & quick MCQ facts
- Renewable examples: solar, wind, hydro, geothermal, biomass, tidal. **Coal, petroleum, natural gas are non-renewable.**
- PV cell works on the **photovoltaic effect** and is a **p-n junction**; it gives **DC**.
- **Inverter** converts DC to AC; **charge controller** protects the battery from overcharging.
- Monocrystalline = highest efficiency (14-18%, GfG); thin film = lowest (5-6%).
- **CSP** uses mirrors/lenses and a steam turbine (thermal route); **PV** is a direct electrical route.
- Wind turbine parts: **tower, rotor blades, nacelle (gearbox + generator)**.
- Wind turbine works by **lift and drag** forces; lift > drag.
- Windmill = mechanical work (pumping, grinding); wind turbine = electricity.
- **HAWT** is the common type; wind power proportional to **v^3**.
- Betz limit = **59.3%**.
- Main drawbacks: **intermittency and high initial cost**.
- Solar material: **silicon**; thin films: **CdTe, CIGS**.
- Hydroelectric uses a dam and turbine-generator; geothermal uses Earth's internal heat.

### How to answer the previous questions
No previous questions are listed for this topic yet; expect these patterns:
- **"Define renewable energy and give examples."** — natural replenishing source; the six sources table.
- **"How does a solar cell produce electricity?"** — photovoltaic effect in 3 steps with p-n junction.
- **"Types of solar cell / compare."** — mono, poly, thin film table.
- **"Parts and working of a wind turbine."** — tower, blades, nacelle; lift and drag spin the rotor, gearbox, generator.
- **"Advantages / disadvantages."** — carbon-free and inexhaustible vs intermittent and costly.
- **Numeric:** P = irradiance x area x efficiency; wind P = 1/2 rho A v^3.

*Source (GfG): Renewable Energy, Wind Turbine — How it Works?, Solar Energy, Solar Cell — https://www.geeksforgeeks.org/physics/renewable-energy/ , https://www.geeksforgeeks.org/social-science/how-wind-turbine-works/ , https://www.geeksforgeeks.org/electrical-engineering/solar-energy/ , https://www.geeksforgeeks.org/electrical-engineering/solar-cell/ . Wind power formula, Betz limit, VAWT detail and numeric examples are standard facts (not from GfG).*

## Welding & Joining Processes (0, 0)

**Why it may come in exams:** Engineering Materials & Manufacturing already covers casting as a shaping method — welding is the natural companion joining process, commonly tested alongside casting/manufacturing topics. Typical questions: "arc temperature", "which welding uses a tungsten electrode", "which gas is used in MIG", "oxy-acetylene flame types", "welding defects", "welding vs riveting".

### 1. What is welding?
- **Welding** is a **permanent joining** process in which two or more parts are joined by heat (with or without pressure and filler metal) so that they become one continuous piece.
- Analogy: like melting two candles' ends together so they set as one.
- **Classification (not from GfG):**
  | Group | Idea | Examples |
  |---|---|---|
  | **Fusion welding** | base metal is melted (filler optional), no pressure | arc welding, gas welding, laser, electron beam |
  | **Pressure (solid-state) welding** | heat + pressure, little or no melting | resistance (spot, seam), forge, friction, ultrasonic |
  | **Brazing / soldering** | only filler melts, base metal does not | brazing above 450 degrees C, soldering below 450 degrees C |

### 2. Electric arc welding (GfG)
- Two metals are welded with the help of a very hot **arc**; electrical energy converts to heat energy.
- Works with **AC or DC** supply. AC can be used directly (no fixed polarity); DC has fixed polarity so connections matter.

**Working principle**
1. Current flows; the **gases in the air gap** between electrode and work **ionize**.
2. Oppositely charged particles collide at high speed, producing intense heat (the arc).
3. Arc melts both the electrode tip and the base metal; they fuse and solidify into the joint.
4. **Air gap (arc length) about 3-6 mm**; arc temperature **about 3700-4500 degrees C (~4000 degrees C)** (GfG; the same page also quotes about 5600 degrees C in its intro — exam answer is usually 3500-4000 degrees C range).
- **Short arc:** length less than electrode diameter. **Long arc:** length greater than electrode diameter (GfG).

| Process | Heat source | Filler | Notes |
|---|---|---|---|
| **SMAW / arc (stick)** | electric arc | **flux-coated electrode** | cheapest and most portable; **slag must be chipped off** |
| **MIG / GMAW** | arc | **continuous wire** + shielding gas | **fast**, easy to learn, good for production |
| **TIG / GTAW** | arc from a **non-consumable tungsten** electrode | separate rod, inert gas | **highest quality**, slowest, used for thin and non-ferrous work |
| **Gas (oxy-acetylene)** | a **flame** (~3200 °C) | rod | also used for cutting; portable, no electricity |
| **Resistance (spot)** | **I²R heating** at the joint | none | sheet metal, **car bodies** |
| **Soldering** | below **450 °C** | solder | **base metal does NOT melt**; weak joint, used in electronics |
| **Brazing** | above **450 °C** | filler | **base metal does NOT melt**; stronger than soldering |
| **Welding** | high | optional | **the base metal DOES melt and fuse** — strongest joint |

**That last group of three rows is the examiner's favourite comparison, and the dividing
line is simple: in welding the parent metal melts; in brazing and soldering it does not** —
only the filler does, and the joint is held by adhesion. **Brazing above 450 °C, soldering
below** is the standard temperature boundary.

**Why shielding is needed at all:** molten metal reacts eagerly with **oxygen and nitrogen**
in the air, producing a porous, brittle joint. The **flux coating** (in stick welding) or an
**inert gas** such as argon or CO₂ (in MIG/TIG) blankets the weld pool and keeps the
atmosphere out.

**Weld defects** worth naming: **porosity** (trapped gas), **undercut** (a groove melted into
the parent metal), **slag inclusion**, **incomplete penetration**, **cracks** and
**distortion** from uneven heating. **Non-destructive testing** methods are **visual, dye
penetrant, magnetic particle, ultrasonic and radiographic (X-ray)** — all of which check the
joint **without damaging it**.

**Equipment (not from GfG):** power source (AC transformer or DC generator/rectifier), electrode holder, earth clamp, cables, helmet with filter glass, gloves, chipping hammer, wire brush.

### 3. Types of electric arc welding (GfG list)
| Type | Key feature |
|---|---|
| **Shielded Metal Arc Welding (SMAW / stick)** | consumable coated electrode; flux coating gives shielding gas and slag; simple, widely used |
| **MIG (Metal Inert Gas, GMAW)** | bare consumable wire electrode, shielded by **inert gas** (argon/helium), prevents oxidation, fast |
| **TIG (Tungsten Inert Gas, GTAW)** | **non-consumable tungsten** electrode in inert gas; filler rod optional; precise, clean, thin/exotic metals |
| **Carbon arc welding** | non-consumable carbon electrode makes the heat |
| **Plasma arc welding** | hot ionised gas (plasma) gives extreme heat and a narrow arc |
| **Submerged arc welding (SAW)** | continuously fed electrode **submerged in granular flux**; deep penetration, thick plates, no visible arc |
| **AC arc welding** | transformer-based, cheaper, coated electrodes |
| **DC metallic arc welding** | generator/motor based, higher initial cost, accepts any electrode type |
| **Atomic hydrogen welding** | arc between two non-consumable electrodes in a hydrogen atmosphere |

**MIG vs TIG (quick)**
| Aspect | MIG | TIG |
|---|---|---|
| Electrode | consumable wire (also filler) | non-consumable tungsten |
| Speed | fast | slow |
| Precision / finish | less precise | very precise, high quality |
| Skill needed | lower | higher |
| Use | production, thick steel, aluminium | thin sheets, stainless, exotic metals |

### 4. Other common processes (not from GfG)
- **Gas welding (oxy-acetylene):** acetylene + oxygen flame about **3200 degrees C**.
  - **Neutral flame** (equal gases) — most steels.
  - **Carburising (reducing)** flame (excess acetylene) — hard-facing, high-carbon.
  - **Oxidising flame** (excess oxygen) — brass/bronze.
- **Resistance welding:** heat from I^2 R; **spot welding** (car body sheets), seam, projection. Heat H = I^2 R t.
- **Brazing / soldering:** filler only melts; soldering below 450 degrees C (tin-lead / lead-free), brazing above.
- **Flux:** cleans oxide and protects the weld pool.

### 5. Applications (GfG)
Repair of broken machine parts, bridge construction, shipbuilding, robotics automation and mass production, artistic work, building construction, sculptures, pipelines and tanks.

### 6. Advantages and disadvantages (GfG)
- **Advantages:** high speed; welds thick and thin metals; high-intensity heat; no specific welding angle needed; works with AC and DC; relatively inexpensive equipment.
- **Disadvantages:** produces more waste than some methods; cannot weld **reactive metals (aluminium, titanium)** without special shielding; needs a highly skilled operator; needs extensive safety equipment; harmful gases and spatter.

**Arc vs spark (GfG)**
| Feature | Arc | Spark |
|---|---|---|
| Nature | continuous electric discharge | momentary discharge |
| Duration | long | brief |
| Energy | high | low |
| Light | bright | dimmer |

### 7. Weld joints and defects (not from GfG)
- **Joint types:** butt, lap, T, corner, edge.
- **Common defects:** porosity (gas holes), slag inclusion, **undercut**, incomplete penetration, lack of fusion, cracks, spatter, distortion.
- **Safety:** use a welding helmet (UV/IR protection), gloves, ventilation for fumes.

### 8. Worked examples
**Example 1 — Heat input.** Arc welding at 25 V, 200 A, travel speed 5 mm/s: heat input = V x I / speed = 5000 W / 5 mm/s = **1000 J/mm** (ideal, before efficiency).

**Example 2 — Resistance spot weld.** I = 8000 A, R = 100 micro-ohm, t = 0.2 s: H = I^2 R t = 64 x 10^6 x 100 x 10^-6 x 0.2 = **1280 J**.

**Example 3 — Choose the process.** Thin stainless-steel sheet needing a clean precise weld -> **TIG**. Thick structural plates, high deposition -> **SAW**. Field repair with simple equipment -> **SMAW**. Aluminium production welding -> **MIG**.

**Example 4 — Arc length class.** Electrode diameter 4 mm: arc 3 mm = short arc; arc 6 mm = long arc.

### Common exam traps & quick MCQ facts
- Arc welding converts **electrical energy to heat**; arc temperature about **3700-4500 degrees C**; air gap **3-6 mm** (GfG).
- **TIG** = **non-consumable tungsten** electrode + inert gas; **MIG** = **consumable bare wire** + inert gas.
- **SMAW** electrode is **flux coated**; **SAW** electrode is covered by **granular flux** (arc invisible).
- Inert shielding gases: **argon, helium**.
- Reactive metals (**aluminium, titanium**) are hard for plain arc welding (GfG).
- Arc welding works on **AC or DC**.
- Short arc < electrode diameter; long arc > electrode diameter.
- Oxy-acetylene flame ~ **3200 degrees C**; neutral flame for mild steel.
- **Spot welding** = resistance welding for sheets.
- Welding is a **permanent** joint; bolts are not.
- **Fusion welding** melts the base metal; **brazing/soldering** do not.
- Flux protects the molten pool from oxidation.
- Disadvantage list: fumes, spatter, skill, safety gear.

### How to answer the previous questions
No previous questions are listed yet; expect these patterns:
- **"What is arc welding / how does it work?"** — ionised gap, arc heat, melt and fuse; 3-6 mm gap, ~4000 degrees C.
- **"Name types of arc welding."** — SMAW, MIG, TIG, carbon, plasma, SAW, AC, DC, atomic hydrogen.
- **"Difference between MIG and TIG / consumable vs non-consumable electrode."** — table above.
- **"Advantages / disadvantages."** — use section 6.
- **"Gas welding flames?"** — neutral, carburising, oxidising.
- **"Welding vs casting / riveting."** — welding = permanent, strong, leak-proof, no holes weakening the plate; riveting needs holes.

*Source (GfG): Electric Arc Welding — https://www.geeksforgeeks.org/electrical-engineering/electric-arc-welding/ . Classification of welding, gas-welding flames, resistance-welding formula, defects, joint types and heat-input examples are standard facts (not from GfG; GfG search for gas/resistance welding found no dedicated page).*

## Quality Control & Total Quality Management (TQM) (0, 0)

**Why it may come in exams:** Industrial & Production Engineering already covers productivity and the product life cycle — quality management is the natural companion topic in industrial/production-engineering exam sections. Typical questions: "full form of TQM/JIT/SPC", "principles of TQM", "TQM vs QC", "who is the father of quality / PDCA", "what is Kaizen / Kanban / Six Sigma", "types of control chart".

### 1. Basic ideas
- **Quality** = how well a product or service meets customer needs ("fitness for use").
- **Quality Control (QC)** = the operational activity of **inspecting and testing** products to **detect defective items** and find their cause.
- **Quality Assurance (QA)** = planned activity to **prevent** defects in the process (not from GfG).
- **Total Quality Management (TQM)** = "a management approach that focuses on continuous improvement, customer satisfaction, and employee participation" (GfG). It improves products, services and work processes by understanding customer needs and keeping quality standards.
- Analogy: QC is the teacher who marks wrong answers at the end; TQM is the whole school culture that helps students avoid mistakes in the first place.

| Principle | What it means |
|---|---|
| **Customer focus** | quality is defined by the **customer**, not by the factory |
| **Continuous improvement** | **Kaizen** — many small ongoing improvements, never a one-off fix |
| **Total employee involvement** | **everyone** is responsible for quality, not just an inspection department |
| **Process-centred** | improve the **process**, and good output follows |
| **Fact-based decisions** | measure, chart and decide from **data** |

| | **Quality Control (QC)** | **Quality Assurance (QA)** | **TQM** |
|---|---|---|---|
| Focus | the **product** | the **process** | the whole **organisation** |
| Timing | **after** production — detect defects | **during** — prevent defects | continuous, company-wide |
| Approach | **detection** | **prevention** | **culture** |

**QC detects, QA prevents** — that is the one-line answer, and TQM extends prevention into a
company-wide culture.

**The seven QC tools** are a standard list: **check sheet, histogram, Pareto chart,
cause-and-effect (Ishikawa/fishbone) diagram, scatter diagram, control chart and
stratification/flow chart**. The **Pareto principle (80/20)** says roughly **80% of problems
come from 20% of causes**, so fixing the vital few gives most of the benefit.

**Six Sigma** aims at no more than **3.4 defects per million opportunities**, following the
**DMAIC** cycle — Define, Measure, Analyze, Improve, Control. **ISO 9001** is the
international standard for a **quality management system**, and the **5S** workplace method
is **Sort, Set in order, Shine, Standardize, Sustain**.

### 2. Seven core principles of TQM (GfG)
| Principle | Meaning |
|---|---|
| **1. Customer focus** | understand and meet customer needs through feedback and market analysis |
| **2. Continuous improvement** | culture of constant small gains; all staff spot chances, cut waste |
| **3. Employee involvement** | every worker takes responsibility for quality, shares ideas, joins decisions |
| **4. Process-oriented approach** | manage and improve whole workflows (document, analyse, perfect) not isolated tasks |
| **5. Data-driven decision making** | use facts and data to find improvements and track progress |
| **6. Supplier relationships** | cooperate with suppliers for good materials and value chain |
| **7. Leadership commitment** | managers champion quality, set standards, provide resources |

### 3. Quality control vs TQM
| Aspect | Quality Control (QC) | TQM |
|---|---|---|
| Nature | inspection activity | management philosophy / culture |
| Focus | **detect** defects after/while making | **prevent** defects, improve everything |
| Scope | production floor, product | whole organisation, all employees, suppliers, customers |
| Responsibility | QC department | everyone |
| Time view | short-term | continuous, long-term |

### 4. Tools and ideas of quality management (not from GfG unless marked)
**PDCA / Deming cycle:** **Plan -> Do -> Check -> Act**, repeated for continuous improvement (Shewhart/Deming).

```
            +-------> [ PLAN ] -------+
            |      identify problem,  |
            |      set the target     v
       [ ACT ]                    [ DO ]
   standardise it,            try it on a
   or try again               small scale
            ^                        |
            |      [ CHECK ] <-------+
            +----  measure the  -----+
                   actual result
```

| Stage | What you do |
|---|---|
| **Plan** | identify the problem, analyse the cause, and **plan a change with a measurable target** |
| **Do** | **implement it on a small scale** — a trial, not a full rollout |
| **Check** | **measure the actual result** against the target — did it work? |
| **Act** | if it worked, **standardise and roll it out**; if not, **go round again** with what you learned |

**This is the PDCA cycle — also called the Deming cycle or the Shewhart cycle** — and it is
the engine of **continuous improvement (Kaizen)** in TQM, ISO 9001 and lean manufacturing.

**Why it is drawn as a circle, which is the point of the question:** improvement is **never
finished**. Each completed turn raises the standard, and the next turn starts from that new
level — so the cycle is often pictured as a wheel rolling **uphill**, with standardisation
acting as the chock that stops it rolling back.

**The two habits it is designed to prevent** are worth stating: acting without planning
(changing things on a hunch), and **planning without checking** — rolling out a change
company-wide without ever measuring whether it actually helped.

**Seven basic QC tools:** check sheet, histogram, Pareto chart (80/20 rule: few causes give most defects), cause-and-effect (fishbone/Ishikawa) diagram, scatter diagram, control chart, flow chart.

**Statistical Process Control (SPC) and control charts:**
- SPC monitors process variability. Control charts were proposed by **Walter Shewhart in 1924**.
- A chart has a **centre line (mean)**, **UCL** and **LCL** (usually mean +/- 3 sigma). A point outside the limits = special (assignable) cause.
- **Variable charts:** X-bar chart (mean) and R chart (range). **Attribute charts:** p chart (fraction defective), np, c chart (number of defects), u chart.
- **Common cause** variation = random, built into the process; **special cause** = identifiable, must be fixed.

**Six Sigma:** target of **3.4 defects per million opportunities (DPMO)**; improvement method **DMAIC** = Define, Measure, Analyse, Improve, Control.

**Acceptance sampling:** inspecting a sample from a lot to accept or reject the whole lot (producer's and consumer's risk).

**Quality gurus:** Deming (PDCA, 14 points), Juran (quality trilogy), Crosby ("zero defects", quality is free), Ishikawa (fishbone, quality circles), Taguchi (loss function, robust design), Shewhart (control chart).

**ISO 9000 family:** international quality management system standards.

**Cost of quality:** prevention cost + appraisal cost + failure cost (internal + external).

### 5. Just in Time (JIT) — GfG
- "A production and inventory management method that focuses on reducing waste and improving efficiency by producing goods **only when they are needed**."
- **Five techniques:** demand-driven production, **lean manufacturing** (value stream mapping), **quick changeover (SMED — Single-Minute Exchange of Die)**, continuous improvement (**Kaizen** = small steady improvement; **Poka-Yoke** = mistake-proofing), supplier coordination.
- Benefit: low stock, low cost, fewer delays. Originated in Toyota (not from GfG).

### 6. Kanban — GfG
- "A visual scheduling system that supports JIT production", using cards or signals to manage flow of work and materials.
- **Four techniques:** visual boards, **pull system** (work moves based on actual demand; downstream signals upstream), **limited work in progress (WIP)**, continuous flow.
- The word Kanban means "signboard / card" in Japanese (not from GfG).

### 7. Benefits and difficulties of TQM (not from GfG)
- **Benefits:** higher customer satisfaction, fewer defects and rework, lower cost, better employee morale, competitive advantage.
- **Difficulties:** needs long-term top-management commitment, training cost, resistance to change, slow results.

### 8. Worked examples
**Example 1 — Control limits.** Process mean = 50 mm, sigma = 0.3 mm: UCL = 50 + 3 x 0.3 = **50.9**, LCL = 50 - 0.9 = **49.1**. A part at 51.0 mm is out of control -> look for a special cause.

**Example 2 — Fraction defective.** 500 items inspected, 20 defective: p = 20 / 500 = **0.04 = 4%**.

**Example 3 — Six Sigma.** 1,000,000 opportunities, 3.4 defects = Six Sigma level; 34 defects would be about 5 sigma.

**Example 4 — Pareto idea.** Defects: A 60, B 25, C 10, D 5. Cumulative: A = 60%, A+B = 85% -> fix A and B first (vital few).

**Example 5 — TQM or QC?** A worker suggests a jig to stop a repeating error -> **TQM / continuous improvement**. An inspector rejects 3 bad parts at the end of the line -> **QC**.

### Common exam traps & quick MCQ facts
- **TQM = Total Quality Management** (philosophy); **QC = inspection to detect defects**.
- TQM pillars: **customer focus, continuous improvement, employee involvement** (+ process approach, data decisions, suppliers, leadership = 7 principles, GfG).
- **PDCA = Plan, Do, Check, Act** (Deming/Shewhart cycle).
- **Control chart** by **Shewhart (1924)**; limits are mean +/- 3 sigma.
- **Pareto chart** = 80/20; **fishbone** = cause and effect (Ishikawa).
- **Six Sigma = 3.4 DPMO; DMAIC**.
- **JIT** = produce only when needed; reduces inventory waste.
- **Kanban** = visual card system, **pull** system; **Kaizen** = continuous improvement; **Poka-Yoke** = mistake-proofing; **SMED** = quick changeover.
- Kaizen and Kanban are **Japanese** terms.
- **Zero defects** — Crosby; **Quality trilogy** — Juran; **14 points** — Deming.
- **ISO 9001** — quality management system standard.
- Prevention cost is cheaper than failure cost.
- **p chart** attributes; **X-bar/R chart** variables.

### How to answer the previous questions
No previous questions are listed yet; expect these patterns:
- **"What is TQM? List its principles."** — GfG definition + seven principles table.
- **"Difference between QC and TQM."** — detect vs prevent; inspection vs philosophy; department vs everyone.
- **"What is JIT / Kanban / Kaizen?"** — one-line definitions above.
- **"Describe control chart / SPC."** — centre line, UCL, LCL, special cause.
- **"What is PDCA?"** — four steps in a loop.
- **Numeric:** UCL/LCL = mean +/- 3 sigma; p = defective / inspected.

*Source (GfG): Total Quality Management (TQM), Just in Time (JIT) & KANBAN — https://www.geeksforgeeks.org/business-studies/what-is-total-quality-management-tqm-and-just-in-time-jit-kanban/ . PDCA, SPC/control charts (Shewhart 1924), Six Sigma/DMAIC, gurus, ISO 9000 and the numeric examples are standard facts (not from GfG; a GfG search for them returned no dedicated page).*

## HVAC (Heating, Ventilation & Air Conditioning) Systems (0, 0)

**Why it may come in exams:** Thermodynamics & Heat Transfer already covers the refrigeration cycle and COP — HVAC (building-scale climate control) is the direct, currently-light practical application of that same cycle. Typical questions: "full form of HVAC", "parts of a refrigeration cycle in order", "split vs window AC", "which refrigerant is toxic / flammable", "COP calculation", "dew point / humidity".

### 1. What is HVAC?
- **HVAC = Heating, Ventilation and Air Conditioning.** It controls the **temperature, humidity, air quality and air movement** of a building.
- Analogy: it is the "breathing and weather system" of a building.

| Function | Purpose |
|---|---|
| Heating | raises indoor temperature (furnace, boiler, heat pump, heater) |
| Ventilation | brings in fresh air, removes stale/contaminated air (fans, ducts, vents) |
| Air Conditioning | cools and dehumidifies indoor air |

| Letter | Function | Purpose |
|---|---|---|
| **H — Heating** | raises air temperature | furnace, boiler, heat pump, radiator |
| **V — Ventilation** | **exchanges stale indoor air for fresh outdoor air** | removes CO₂, odours, moisture and pollutants; supplies oxygen |
| **AC — Air Conditioning** | **cools *and* dehumidifies**, and filters | comfort and equipment protection |

**Air conditioning is not merely cooling** — that is the definition point. A proper system
controls **four things at once: temperature, humidity, air purity (filtration) and air
movement/distribution**. Removing moisture matters as much as removing heat, because comfort
depends on humidity and because condensation damages equipment.

**Why ventilation cannot be skipped:** a sealed, air-conditioned room recirculating the same
air accumulates **CO₂ and volatile pollutants**, producing "**sick building syndrome**".
Standards therefore specify a minimum fresh-air change rate per person.

**Units and terms:** cooling capacity is measured in **tons of refrigeration (TR)**, where
**1 TR = 3.517 kW = 12,000 BTU/hr** — originally the rate of cooling given by melting one
ton of ice in 24 hours. Efficiency is quoted as **COP (Coefficient of Performance) =
cooling effect ÷ work input**, or as **EER/SEER**; a COP **above 1 is normal and not a
violation of energy conservation**, because the machine **moves** heat rather than creating
it. A **psychrometric chart** relates dry-bulb temperature, wet-bulb temperature, humidity
and dew point, and is the main design tool.

GfG: air conditioning "creates survivable environments through monitoring temperature, humidity and quality of the air" and uses refrigeration principles to cool and dehumidify indoor spaces.

### 2. Refrigeration basics (GfG)
- **Refrigeration** = removing heat from a space, substance or system to cool it, through evaporation and condensation cycles.
- Heat flows from the cold space to the hot surroundings only if work is supplied (second law — Clausius statement).

**Five main parts**
| Part | Job |
|---|---|
| **Compressor** | raises refrigerant gas pressure and temperature (the only part that uses work) |
| **Condenser** | high-pressure gas turns to liquid, **releasing heat** to surroundings |
| **Expansion valve** | drops refrigerant pressure and temperature (throttling) |
| **Evaporator** | low-pressure liquid **absorbs heat** from the space and vaporises (cooling effect) |
| **Refrigerant** | working fluid circulating continuously |

**Vapour-compression cycle (four stages, GfG)**
1. **Compression** — gas pressurised and heated.
2. **Condensation** — hot gas cools and becomes liquid.
3. **Expansion** — pressure and temperature fall.
4. **Evaporation** — low-pressure liquid absorbs heat, turns to gas.

```
            HEAT OUT (to outside air)
                   ^
                   |
          [ CONDENSER ]  high pressure, hot gas -> liquid
            ^            |
            |            v
   [ COMPRESSOR ]   [ EXPANSION VALVE ]   pressure drops sharply
    work IN  ^            |
             |            v
          [ EVAPORATOR ]  low pressure, cold liquid -> gas
                   ^
                   |
            HEAT IN (from the room)   <-- this is the cooling effect
```

| Component | What happens to the refrigerant | Pressure | Heat |
|---|---|---|---|
| **Compressor** | low-pressure gas → **high-pressure, high-temperature gas** | **raised** | work **in** |
| **Condenser** (outdoor coil) | hot gas **condenses to liquid** | high | **heat rejected outside** |
| **Expansion valve / capillary** | liquid passes a restriction and **flashes cold** | **dropped sharply** | — |
| **Evaporator** (indoor coil) | cold liquid **evaporates to gas** | low | **heat absorbed from the room** |

**This is the vapour-compression refrigeration cycle, and the thing to understand is that a
refrigerator does not create cold — it *moves* heat** from inside to outside, using the
**latent heat of evaporation**. The refrigerant absorbs a large amount of heat in the
evaporator simply by changing from liquid to gas at low temperature, and releases it again
in the condenser by changing back.

**Why the expansion valve is essential:** without that sudden pressure drop the refrigerant
could not reach a temperature **below room temperature**, and no heat would flow into it.

**Refrigerants:** **CFCs (R-12) are banned** for destroying the ozone layer, **HCFCs (R-22)**
are being phased out, and **HFCs (R-134a, R-410a)** are ozone-safe but have **high global
warming potential**, so natural refrigerants (R-290, CO₂, ammonia) are replacing them.
The agreements to name are the **Montreal Protocol** (ozone) and the **Kigali Amendment**
(HFC phase-down).

**Coefficient of Performance (not from GfG)**
- **COP (refrigerator) = Q_L / W** = heat removed from the cold space / work input.
- **COP (heat pump) = Q_H / W** = COP_ref + 1.
- Carnot (maximum) COP_ref = T_L / (T_H - T_L), temperatures in Kelvin.
- COP can be greater than 1 (it is not an efficiency). Typical air conditioner COP is about 3 (not from GfG).
- **1 ton of refrigeration** = 3.5 kW (12 000 BTU/h) (not from GfG).

### 3. Refrigerants (GfG)
| Type | Characteristics |
|---|---|
| **CFCs** | effective but harm the ozone layer; largely phased out |
| **HCFCs** | lower ozone impact than CFCs; still add to global warming |
| **HFCs** | common modern choice; minimal ozone depletion but high global warming potential |
| **Hydrocarbons (HCs)** | natural, low environmental impact but **flammable** (propane R-290, isobutane R-600a) |
| **Ammonia (NH3)** | natural, zero ozone depletion, used in industry, but **toxic** |

- **Properties:** good thermodynamic properties, chemical stability, low **ODP** (Ozone Depletion Potential), low **GWP** (Global Warming Potential, relative to CO2), and safety (flammability, toxicity).
- Water as a refrigerant number is R-718 and CO2 is R-744 (not from GfG).

### 4. Types of air-conditioning systems (GfG)
| Type | Layout | Notes |
|---|---|---|
| **Window AC** | all components (compressor, condenser, evaporator) in **one housing** in window/wall | warm room air passes over evaporator coils; cheaper, noisier |
| **Split AC** | indoor unit (evaporator coils + air handler) separate from outdoor unit (compressor + condenser), joined by copper tubing and wiring | **more efficient and quieter** than window |
| **Central AC** | one large cooling unit, cold air distributed by **ductwork**, warm air returns through return vents | for large spaces / whole buildings |

Also (not from GfG): VRF/VRV systems, chillers with air-handling units (AHU) for big buildings, evaporative coolers (work well in dry climates).

### 5. Heat exchangers (GfG)
- Transfer heat between two fluids **without mixing**: two fluids flow on separate paths, heat moves through a metal surface from hot to cold until equilibrium or design criteria are met. The condenser and evaporator are heat exchangers.

### 6. Psychrometrics — humidity basics (not from GfG)
- **Dry-bulb temperature** = ordinary air temperature; **wet-bulb temperature** = reading of a wetted thermometer (lower than dry bulb unless air is saturated).
- **Relative humidity (RH)** = actual vapour pressure / saturation vapour pressure at the same temperature.
- **Dew point** = temperature at which air becomes saturated (condensation starts). Cooling air below its dew point **removes moisture** — this is how an AC dehumidifies.
- **Sensible heat** changes temperature; **latent heat** changes moisture content. Total load = sensible + latent.
- Comfort zone: roughly 22-26 degrees C and 40-60% RH.
- Ventilation: fresh-air exchange (air changes per hour) removes CO2, odours, pollutants.

### 7. Refrigeration vs air conditioning (GfG)
| Aspect | Refrigeration | Air conditioning |
|---|---|---|
| Purpose | cooling specific spaces/storage | cooling and dehumidifying buildings for comfort |
| Applications | refrigerators, freezers, cold rooms | homes, offices, industries |
| Humidity control | application-dependent | normally includes dehumidification |
| Components | compressor, condenser, expansion valve, evaporator | same core components |

### 8. Applications, advantages, disadvantages (GfG)
- **Applications:** food preservation and storage; building HVAC; medical (vaccine) storage; data-centre cooling; industrial processes (petrochemical reactors, moulding, heat treatment).
- **Advantages:** comfortable environment, perishable goods preserved, industrial temperature control, energy-efficient modern systems (variable-speed compressors), reliable data centres.
- **Disadvantages:** environmental impact of old refrigerants (ozone depletion, global warming), high energy use, maintenance (filters, coils, recharge), high initial cost, noise and outdoor-unit appearance.

### 9. Worked examples
**Example 1 — COP.** A refrigerator removes 900 J from the cold space using 300 J of work: COP = 900 / 300 = **3**. Heat rejected at condenser = 900 + 300 = **1200 J**.

**Example 2 — Heat pump COP.** Same cycle as a heat pump: COP_HP = Q_H / W = 1200 / 300 = **4** (= 3 + 1).

**Example 3 — Carnot limit.** Cold space 270 K, surroundings 300 K: COP_max = 270 / (300 - 270) = **9**. Real systems stay below it.

**Example 4 — Tons.** An AC removes 10.5 kW of heat: tons = 10.5 / 3.5 = **3 tons**. If COP = 3, electric input = 10.5 / 3 = **3.5 kW**.

**Example 5 — Order the cycle.** Compressor -> condenser -> expansion valve -> evaporator -> back to compressor. Where does cooling happen? **Evaporator**. Where is heat rejected? **Condenser**.

### Common exam traps & quick MCQ facts
- **HVAC = Heating, Ventilation, Air Conditioning.**
- Cycle order: **compressor -> condenser -> expansion valve -> evaporator**.
- **Cooling effect is produced in the evaporator**; heat is rejected in the condenser.
- The **compressor** needs the work input; expansion valve (throttling) is **isenthalpic** (not from GfG).
- **Window AC** = one unit; **split AC** = indoor + outdoor units (quieter, more efficient); **central AC** = ducted.
- In a split AC, the **compressor and condenser are outdoors**; the evaporator is indoors.
- **CFCs** damage the ozone layer; **HFCs** have high GWP; **ammonia** is toxic but ozone-friendly; **R-290 / R-600a** are flammable hydrocarbons.
- COP = refrigeration effect / work; **COP_HP = COP_ref + 1**.
- 1 ton of refrigeration = **3.5 kW**.
- AC both **cools and dehumidifies**.
- Cooling below dew point removes moisture.
- Ventilation = fresh air supply and stale-air removal.
- HVAC reuses the same cycle as a refrigerator (also a heat pump when run in reverse).

### How to answer the previous questions
No previous questions are listed yet; expect these patterns:
- **"Full form / functions of HVAC?"** — heating, ventilation, air conditioning; table in section 1.
- **"Explain the vapour-compression cycle / name the parts."** — five parts and four stages, with flow diagram.
- **"Types of AC; difference between window and split AC."** — layout table (one box vs indoor/outdoor).
- **"Refrigerants and their problems?"** — CFC ozone, HFC GWP, HC flammable, ammonia toxic.
- **"COP numeric."** — COP = Q_L / W; Carnot COP = T_L / (T_H - T_L).
- **"Refrigeration vs air conditioning."** — GfG comparison table.

*Source (GfG): Refrigeration and Air Conditioning — https://www.geeksforgeeks.org/electrical-engineering/refrigeration-and-air-conditioning/ . COP formulas, ton of refrigeration, psychrometric terms, comfort range, VRF/AHU and numeric examples are standard facts (not from GfG; a GfG search for HVAC psychrometrics found no dedicated page).*
