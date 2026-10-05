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

```mermaid
flowchart TD
    A["Engineering Mechanics & SOM"] --> B["Statics: forces in equilibrium"]
    A --> C["Dynamics: velocity, acceleration"]
    A --> D["Stress & Strain: how material responds"]
    A --> E["Shaft & Beam Design"]
    B --> F["Lami's theorem, free body diagram"]
    D --> G["E, G, K, Poisson's ratio"]
    E --> H["Shear force, bending moment, section modulus"]
```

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

```mermaid
flowchart LR
    A["Heat Q in"] --> B["System"]
    B --> C["Internal Energy Change dU"]
    B --> D["Work W out"]
    A --> E["First Law: Q = dU + W"]
```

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

```mermaid
flowchart TD
    A["Engineering Materials"] --> B["Ductility: draws into wire"]
    A --> C["Malleability: hammers into sheet"]
    A --> D["Hardness: resists indentation"]
    A --> E["Toughness: absorbs impact energy"]
    A --> F["Manufacturing: casting, forming"]
    A --> G["Families: metals, polymers, ceramics, composites"]
```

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

```mermaid
flowchart LR
    A["Raw Workpiece"] --> B["Lathe: turning, facing, threading"]
    A --> C["Drilling Machine: holes, reaming, boring"]
    A --> D["Planer or Shaper: flat surfaces"]
    A --> G["Milling: slots, gears, flats"]
    B --> E["Finished Part"]
    C --> E
    D --> E
    G --> E
```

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

```mermaid
flowchart LR
    A["Introduction"] --> B["Growth"]
    B --> C["Maturity"]
    C --> D["Decline"]
```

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

```mermaid
flowchart TD
    A["Engineering Drawing"] --> B["Scale: drawing size vs real size"]
    A --> C["Orthographic Projection"]
    C --> D["First-Angle: object in front of plane"]
    C --> E["Third-Angle: plane in front of object"]
    A --> F["Lines, dimensions, sections"]
```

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

```mermaid
flowchart TD
    A["Fluid Mechanics"] --> B["Fluid Statics: fluid at rest"]
    A --> C["Fluid Dynamics: fluid in motion"]
    B --> D["Pressure acts, no shear stress"]
    C --> E["Bernoulli's Equation, Continuity"]
    A --> F["Fluid properties: density, viscosity, surface tension"]
```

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

```mermaid
flowchart LR
    A["Wide Pipe: low velocity, high pressure"] --> B["Narrow Pipe: high velocity, low pressure"]
    B --> C["Wide Pipe: returns to low velocity, high pressure"]
```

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

**Why it may come in exams:** the Thermodynamics topic already covers IC engine combustion location briefly — the actual thermodynamic cycles (Otto for petrol, Diesel for diesel engines) are the natural next-level exam topic.

### Otto cycle (petrol/spark-ignition engines)
1. Isentropic compression of air-fuel mixture (no heat exchange).
2. Constant-volume heat addition — spark plug ignites the mixture.
3. Isentropic expansion — hot gas pushes the piston, producing work.
4. Constant-volume heat rejection — exhaust released.

```mermaid
flowchart LR
    A[Compression] --> B[Spark Ignition: constant volume]
    B --> C[Power Expansion Stroke]
    C --> D[Exhaust: constant volume]
```

### Diesel cycle (diesel/compression-ignition engines)
1. Intake stroke — air only drawn in.
2. Compression stroke — air alone compressed to a very high ratio, heating it enough to self-ignite fuel later (**no spark plug needed**).
3. Combustion/power stroke — fuel injected, ignites from the heat, pushes the piston.
4. Exhaust stroke — burnt gases removed.

### Otto vs Diesel — quick comparison
| Aspect | Otto (petrol) | Diesel |
|---|---|---|
| Ignition | Spark plug | Compression heat (self-ignition) |
| Compression ratio | Lower | Higher |
| Efficiency | Lower | Higher (generally) |
| Common use | Cars, motorcycles | Trucks, buses, heavy vehicles |

### How to prepare
- Memorise the **4-step sequence** for each cycle and the one key difference (spark vs. compression ignition) — most MCQs test exactly this distinction.

*Source (GfG): What are Thermodynamic Cycles? Carnot, Rankine, Otto, and Diesel — https://www.geeksforgeeks.org/thermodynamic-cycles/*

## Power Plant Engineering (Rankine & Brayton Cycles) (0, 0)

**Why it may come in exams:** thermodynamic cycles for engines (Otto/Diesel) naturally pair with the cycles behind large-scale power generation (steam and gas turbines) — a common companion exam topic.

### Rankine cycle (steam power plants)
1. Isentropic compression — pump raises water to high pressure.
2. Heat addition — boiler turns high-pressure water into steam.
3. Isentropic expansion — steam expands through the turbine, producing work.
4. Condensation — steam cools back into water in the condenser.

```mermaid
flowchart LR
    A[Pump: raise pressure] --> B[Boiler: heat to steam]
    B --> C[Turbine: expand, produce work]
    C --> D[Condenser: cool to water]
    D --> A
```

### Brayton cycle (gas turbines & jet engines)
1. Isentropic compression of air.
2. Constant-pressure heat addition — fuel burns.
3. Isentropic expansion through the turbine — produces work.
4. Constant-pressure heat rejection.

### Real-world efficiency
- Real Rankine-cycle steam power plants typically achieve **30–40%** efficiency; supercritical, reheat, and regenerative variants push this higher.

### How to prepare
- Rankine = **steam** power plants (water is the working fluid, changes phase). Brayton = **gas turbine/jet** engines (air/gas stays gaseous throughout) — this single distinction answers most basic questions.

*Source (GfG): What are Thermodynamic Cycles? Carnot, Rankine, Otto, and Diesel — https://www.geeksforgeeks.org/thermodynamic-cycles/*

## Machine Design (Gears, Bearings, Springs & Fasteners) (0, 0)

**Why it may come in exams:** Engineering Mechanics & SOM already tests shaft design and section modulus — machine design (the components built onto those shafts) is a natural, currently-light next topic.

### Core machine elements
| Element | Purpose |
|---|---|
| Gear | transmits rotational motion/torque between shafts, can change speed or direction |
| Bearing | supports a rotating shaft and reduces friction (ball, roller, or plain/sleeve types) |
| Spring | stores and releases mechanical energy, absorbs shock (torsional, compression, tension types) |
| Fastener | joins parts together (bolts, nuts, screws, rivets) |

```mermaid
flowchart LR
    A[Machine Design Elements] --> B[Gears: transmit motion]
    A --> C[Bearings: support & reduce friction]
    A --> D[Springs: store/release energy]
    A --> E[Fasteners: join parts]
```

### Bearing basics
- A **ball bearing** has a stationary inner/outer ring arrangement (one ring fixed, one rotates) with balls reducing sliding friction to rolling friction — used in motors, fans, and wheels.
- Bearing quality and lubrication directly affect how much friction (and heat/wear) a rotating machine part experiences.

### How to prepare
- Learn each element by its **one core job** (gear = transmit motion, bearing = reduce friction & support load, spring = store energy, fastener = join) — most basic MCQs test exactly this functional identification.

*Source: own knowledge (standard machine-design reference; no single dedicated GfG article covers all four elements together — compiled from GfG's related mechanical-systems search results)*

## CNC Machines & Computer-Aided Manufacturing (CAM) (0, 0)

**Why it may come in exams:** Machining & Workshop Practice already covers manual machines (lathe, drilling) — CNC/CAM is the modern, computer-controlled evolution of the same subject, a very natural exam progression.

### NC vs CNC
| Aspect | NC (Numerical Control) | CNC (Computer Numerical Control) |
|---|---|---|
| Control | Hardwired, punch-card instructions | Microcomputer built into the machine |
| Flexibility | Low — changing a program means changing the punch card | High — program is edited directly in software |
| Computation | Limited | Much greater |
| Operation | Cannot run continuously for long | Can run continuously (up to 24 hours) |

```mermaid
flowchart LR
    A[CAD Model] --> B[CAM Software: generates toolpath/G-code]
    B --> C[CNC Machine: executes the code]
    C --> D[Finished Part]
```

### Computer-Aided Manufacturing (CAM)
- **CAM** software converts a CAD (Computer-Aided Design) model into **G-code** toolpaths that tell a CNC machine exactly how to cut/shape the material.
- Benefits: higher precision, repeatability, and the ability to make complex shapes that would be very hard to cut by hand.

### How to prepare
- Remember: **NC** is older/hardwired, **CNC** adds a computer for flexible, reprogrammable control; **CAM** is the software layer that turns a design into machine instructions.

*Source (GfG): Numeric Control (NC) and Computer Numeric Control (CNC) — https://www.geeksforgeeks.org/software-engineering/numeric-control-nc-and-computer-numeric-control-cnc/*

## Robotics & Mechatronics (0, 0)

**Why it may come in exams:** modern mechanical-engineering exams increasingly blend in automation/robotics content, and CNC/manufacturing topics already tested here are a natural stepping stone toward this currently-untested area.

### What is mechatronics?
- **Mechatronics** combines mechanical, electrical, computer and control engineering into one integrated system design approach — the discipline behind most modern robots and automated machines.

```mermaid
flowchart TD
    A[Mechatronics] --> B[Mechanical: structure, motion]
    A --> C[Electrical/Electronic: sensors, motors]
    A --> D[Computer: control software]
    A --> E[Control Engineering: feedback loops]
```

### Basic robot components
| Component | Role |
|---|---|
| Sensor | gathers information from the environment (e.g. distance, light, touch) |
| Actuator | produces motion (motors, pumps, pneumatic/hydraulic cylinders) |
| Controller/Program | decides what the robot does and when, based on sensor input |

### How to prepare
- Learn the **sense → decide → act** loop (sensor → controller → actuator) that underlies every robot — most basic exam questions test recognition of this structure and its components.

*Source: own knowledge (standard robotics/mechatronics reference; no single dedicated GfG "fundamentals" article — compiled from GfG's robotics-engineering-career and related search results)*

## Renewable Energy Systems (Solar & Wind) (0, 0)

**Why it may come in exams:** power-related content (thermodynamics, power plants) is already tested — renewable energy is the modern, increasingly common extension of power-generation topics in engineering exams.

### Solar energy
- **Photovoltaic (PV) panels** convert sunlight directly into electricity using the photoelectric effect in semiconductor cells.
- **Concentrated Solar Power (CSP)** uses mirrors/lenses to focus sunlight, heating a fluid to produce steam that drives a turbine — this is a Rankine-cycle-style system.

```mermaid
flowchart LR
    A[Sunlight] --> B[PV Panel: direct electricity]
    A --> C[CSP Mirrors: heat fluid to steam]
    C --> D[Turbine: generates electricity]
    E[Wind] --> F[Turbine Blades rotate]
    F --> G[Generator: electricity]
```

### Wind energy
- A wind turbine has three main parts: the **tower**, the **rotor blades**, and the **nacelle** (houses the gearbox and generator).
- Wind's kinetic energy turns the blades, which drive a generator through a gearbox to produce electricity.

### Advantages / disadvantages
- **Advantages**: renewable sources never run out, and they greatly cut carbon emissions compared with fossil fuels.
- **Disadvantages**: output depends on weather/sunlight/wind availability (intermittent), and upfront installation cost is high.

### How to prepare
- Learn each system's **energy conversion chain** (sunlight → PV → electricity; wind → blades → generator → electricity) — questions often test one link in this chain.

*Source (GfG): Renewable Energy, Wind Turbine — How it Works? — https://www.geeksforgeeks.org/physics/renewable-energy/ , https://www.geeksforgeeks.org/social-science/how-wind-turbine-works/*

## Welding & Joining Processes (0, 0)

**Why it may come in exams:** Engineering Materials & Manufacturing already covers casting as a shaping method — welding is the natural companion joining process, commonly tested alongside casting/manufacturing topics.

### Electric arc welding
- Uses a high-intensity electric **arc** (up to ~3700–4500°C) between an electrode and the workpiece to melt and fuse metal — electrical energy converts to heat energy.

```mermaid
flowchart LR
    A[Electrode] -->|Electric Arc, high heat| B[Workpiece]
    B --> C[Metal Melts & Fuses]
    C --> D[Welded Joint]
```

### Common arc welding types
| Type | Key feature |
|---|---|
| Shielded Metal Arc Welding (SMAW) | consumable electrode, simple, widely used |
| MIG (Metal Inert Gas) | bare wire electrode, shielded by inert gas, fast |
| TIG (Tungsten Inert Gas) | non-consumable tungsten electrode, very precise, used for thin/exotic metals |
| Submerged Arc Welding (SAW) | electrode submerged in granular flux, used for thick plates |

### Advantages / disadvantages
- **Advantages**: works at high speed on thick and thin metals, usable in any position, relatively inexpensive equipment.
- **Disadvantages**: not ideal for reactive metals (aluminium, titanium) without extra shielding, needs a skilled operator, and produces fumes/spatter requiring safety precautions.

### How to prepare
- Learn the **electrode type** for each welding process (consumable vs non-consumable) and its **shielding method** (gas, flux, none) — this is the fastest way to tell the types apart in an MCQ.

*Source (GfG): Electric Arc Welding — https://www.geeksforgeeks.org/electrical-engineering/electric-arc-welding/*

## Quality Control & Total Quality Management (TQM) (0, 0)

**Why it may come in exams:** Industrial & Production Engineering already covers productivity and the product life cycle — quality management is the natural companion topic in industrial/production-engineering exam sections.

### What is TQM?
- **Total Quality Management (TQM)** is a management philosophy focused on continuous improvement, customer satisfaction, and getting every employee involved in quality.

```mermaid
flowchart TD
    A[TQM] --> B[Customer Focus]
    A --> C[Continuous Improvement]
    A --> D[Employee Involvement]
    A --> E[Quality Control: detect & fix defects]
```

### Core TQM principles
| Principle | Meaning |
|---|---|
| Customer focus | understand and meet customer needs through feedback and market research |
| Continuous improvement | constantly look for small ways to reduce waste and improve quality |
| Employee involvement | every worker takes responsibility for quality, not just a separate QC department |

### Quality control vs TQM
- **Quality control (QC)** is the narrower task of **detecting defective items** and finding their cause.
- **TQM** is the broader philosophy that continuously improves the *whole* process so fewer defects happen in the first place.

### How to prepare
- Remember TQM = **philosophy/culture** (prevent defects), QC = **inspection activity** (catch defects) — exams often test this exact distinction.

*Source (GfG): Total Quality Management (TQM), Just in Time (JIT) & KANBAN — https://www.geeksforgeeks.org/business-studies/what-is-total-quality-management-tqm-and-just-in-time-jit-kanban/*

## HVAC (Heating, Ventilation & Air Conditioning) Systems (0, 0)

**Why it may come in exams:** Thermodynamics & Heat Transfer already covers the refrigeration cycle and COP — HVAC (building-scale climate control) is the direct, currently-light practical application of that same cycle.

### The three HVAC functions
| Function | Purpose |
|---|---|
| Heating | raises indoor temperature |
| Ventilation | brings in fresh air, removes stale/contaminated air |
| Air Conditioning | cools and dehumidifies indoor air |

```mermaid
flowchart LR
    A[HVAC System] --> B[Heating]
    A --> C[Ventilation: fresh air exchange]
    A --> D[Air Conditioning: cooling + dehumidify]
```

### Types of AC systems
| Type | Layout |
|---|---|
| Window AC | all components (compressor, condenser, evaporator) in a single housing |
| Split AC | indoor unit (evaporator) separate from outdoor unit (compressor + condenser), connected by tubing |
| Central AC | one large outdoor unit cools air distributed to many rooms via ductwork |

### How to prepare
- HVAC reuses the **same vapour-compression cycle** as a refrigerator (compressor → condenser → expansion valve → evaporator) — learning that cycle once (already covered under Thermodynamics) answers most HVAC questions too.

*Source (GfG): Refrigeration and Air Conditioning — https://www.geeksforgeeks.org/electrical-engineering/refrigeration-and-air-conditioning/*
