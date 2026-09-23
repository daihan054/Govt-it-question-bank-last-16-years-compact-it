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
- **Engineering mechanics** studies forces and motion (statics and dynamics). **Strength of materials** studies how a loaded part resists breaking or bending — the two overlap constantly in exam questions about shafts, beams and stress.

```mermaid
flowchart TD
    A[Engineering Mechanics & SOM] --> B[Statics: forces in equilibrium]
    A --> C[Dynamics: velocity, acceleration]
    A --> D[Stress & Strain: how material responds]
    A --> E[Shaft & Beam Design]
```

### Statics basics
- **Lami's Theorem**: applies to **three coplanar, concurrent forces** in equilibrium. Each force is proportional to the sine of the angle between the other two: F₁/sin α = F₂/sin β = F₃/sin γ.
- **Degrees of freedom (DOF)**: the number of independent ways a rigid body can move. A free rigid body in 3D space has **6 DOF** (3 translation + 3 rotation).
- **Velocity vs acceleration**: velocity is the rate of change of **displacement**; acceleration is the rate of change of **velocity**.

### Stress, strain and elastic constants
| Constant | Meaning | Formula |
|---|---|---|
| Young's Modulus (E) | stiffness under normal (tensile/compressive) stress | E = stress/strain |
| Modulus of Rigidity (G) | stiffness under shear stress | G = shear stress/shear strain |
| Poisson's Ratio (ν) | lateral strain ÷ axial strain | relates E and G: E = 2G(1+ν) |
| Bulk Modulus (K) | resistance to uniform volume change | relates to E, G: E = 9KG/(3K+G) |

- **Stress-strain curve** (for a ductile metal like mild steel): starts at the origin, follows a straight line up to the **proportionality limit** (Hooke's Law region), reaches a **yield point** (plastic deformation begins), climbs to **Ultimate Tensile Strength (UTS)**, then drops to the **fracture point**.
- **Brittle materials** (glass, cast iron, ceramic) snap suddenly with almost no plastic deformation and show no clear yield point; **ductile materials** (mild steel, copper) stretch a lot before breaking.

### Worked example (modulus of rigidity)
- A metallic cube of 5 cm side is sheared by a tangential force so its top face displaces 0.03 mm.
- Shear strain = displacement/side = 0.03/50 = 6×10⁻⁴.
- With shear stress = 3.92×10⁷ N/m², modulus of rigidity G = stress/strain ≈ **6.53×10¹⁰ N/m²**.

### Shaft and beam design facts (common exam points)
| Fact | Detail |
|---|---|
| Section modulus of a solid circular shaft (diameter D) | Z = πD³/32 |
| Radius of gyration (k) | k = √(I/A), where I = second moment of area, A = cross-section area |
| Shaft designed on the basis of | **both strength** (won't fracture) **and rigidity** (won't twist too much) |
| On the principal plane | shear stress = **zero**; only normal stress acts |
| Where shear force = 0 on a beam | bending moment is at a **maximum or minimum** (since bending moment is the integral of shear force) |

### Advantages / disadvantages of mechanical-property testing
- **Advantages**: ensures safety of designed parts, lets manufacturers verify materials meet standards, predicts long-term durability under repeated stress.
- **Disadvantages**: properties change with temperature, some materials (composites) behave differently in different directions (anisotropy), and properties can drift over the material's lifetime (aging, fatigue, wear).

*Source (GfG): Modulus of Rigidity, Stress-Strain Curve — https://www.geeksforgeeks.org/modulus-of-rigidity/ , https://www.geeksforgeeks.org/physics/stress-strain-curve/*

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
- **Thermodynamics** studies energy, heat and work; **heat transfer** studies how heat moves. Together they explain engines, refrigerators and boilers — the classic mechanical-engineering exam favourites.

```mermaid
flowchart LR
    A[Heat Q in] --> B[System]
    B --> C[Internal Energy Change dU]
    B --> D[Work W out]
    A --> E["First Law: Q = dU + W"]
```

### First Law of Thermodynamics
- Statement: energy cannot be created or destroyed, only converted between heat, work and internal energy.
- Formula: **Q = ΔU + W** (heat added = change in internal energy + work done by the system).
- Work from pressure-volume change: **W = PΔV**. Gas expanding (ΔV > 0) → system does positive work; gas compressed → work is negative (done on the system).
- Worked example: heat added Q = 2000 J, work done W = 1500 J → ΔU = Q − W... using the sign convention above, ΔU = 2000 − 1500 = **500 J** (net energy stored inside the gas).

### Refrigeration cycle (vapour-compression)
| Step | What happens |
|---|---|
| 1. Compression | Compressor raises refrigerant pressure and temperature |
| 2. Condensation | Hot gas releases heat in the condenser, turns to liquid |
| 3. Expansion | Expansion valve drops pressure and temperature |
| 4. Evaporation | Cold liquid **absorbs heat** from the space in the evaporator, turns to gas |

- **Coefficient of Performance (COP)** = heat removed (cooling output) ÷ work input. A domestic refrigerator normally has COP **greater than 1** (it moves more heat than the energy it consumes) — typically 2 to 4.
- IC engine combustion happens **inside the cylinder** itself (that's what "internal" combustion means), so the expanding gas pushes the piston directly.

### Common exam facts
| Fact | Answer |
|---|---|
| 1 standard atmosphere | 1.033 kgf/cm² (= 14.7 psi = 101.325 kPa) |
| Boiler water level shown by | Water level indicator (gauge glass) — a mandatory safety fitting |
| Non-positive-displacement compressors | Centrifugal and axial compressors (raise pressure dynamically with spinning blades) |
| Adiabatic process equation for a gas | PVᵞ = constant (γ = Cp/Cv), since no heat is exchanged |

### Advantages / disadvantages of refrigeration/AC systems
- **Advantages**: preserves food/medicine, enables comfortable indoor climates, supports industrial processes needing precise temperature control.
- **Disadvantages**: traditional refrigerants can damage the ozone layer or add to global warming, systems consume significant electricity, and they need regular maintenance (filters, coils, refrigerant levels).

*Source (GfG): First Law of Thermodynamics, Refrigeration and Air Conditioning — https://www.geeksforgeeks.org/physics/first-law-of-thermodynamics/ , https://www.geeksforgeeks.org/electrical-engineering/refrigeration-and-air-conditioning/*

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
- The **mechanical properties** of engineering materials (how they react to load), and basic **manufacturing/casting** methods used to shape them.

```mermaid
flowchart TD
    A[Engineering Materials] --> B[Ductility: draws into wire]
    A --> C[Malleability: hammers into sheet]
    A --> D[Hardness: resists indentation]
    A --> E[Toughness: absorbs impact energy]
    A --> F[Manufacturing: casting, forming]
```

### Key mechanical properties
| Property | Meaning | Example materials |
|---|---|---|
| Ductility | can be drawn into a thin wire | gold, copper, mild steel, aluminium |
| Malleability | can be hammered/rolled into a thin sheet | soft steel, wrought iron, aluminium, copper, tin, lead |
| Hardness | resistance to scratching/indentation (a **mechanical** property, unlike density which is physical) | measured by Brinell, Knoop, Shore tests |
| Toughness | energy absorbed before fracture = area under the stress-strain curve | mild steel is tougher than glass |
| Brittleness | opposite of ductility — breaks with almost no plastic deformation | glass, ceramic, cast iron |
| Creep | slow, permanent deformation under constant load at high temperature over a long time | matters for boilers, turbines, IC engines |
| Fatigue | fracture under repeated/cyclic stress, even below the material's normal tensile strength | matters for turbine blades, aircraft parts |

### Material selection in practice
- **Gears** are usually made of **steel** — it withstands the high contact and bending stress gear teeth experience, and can be surface-hardened.
- **Rubber** is an **elastomer** — a polymer that stretches a great deal and springs back to its original shape.
- Among common metals, **copper** typically shows the highest ductility of the group (mild steel, copper, zinc, aluminium).

### Casting (a core manufacturing method)
| Method | How it works |
|---|---|
| Cupola furnace | Melts pig iron + scrap with coke, layer by layer — the standard way to produce **cast iron** |
| Investment (lost-wax) casting | Builds a ceramic shell around a **wax pattern**; the wax is melted out, then metal is poured into the cavity — gives very precise, smooth parts |

### Advantages / disadvantages
- **Ductile/malleable materials**: easy to shape into wire or sheet, but usually softer/weaker than brittle high-hardness materials.
- **Investment casting**: very precise, no flash or parting lines, but more expensive and labour-intensive than simpler sand casting.

*Source (GfG): Mechanical Properties of Engineering Materials — https://www.geeksforgeeks.org/electrical-engineering/mechanical-properties-of-engineering-materials/*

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
- The common **machine tools** (lathe, drill, planer) and workshop concepts (tool material, screw threads, dead centre) used to physically shape metal parts.

```mermaid
flowchart LR
    A[Raw Workpiece] --> B[Lathe: turning, facing, threading]
    A --> C[Drilling Machine: holes, reaming, boring]
    A --> D[Planer/Shaper: flat surfaces]
    B --> E[Finished Part]
    C --> E
    D --> E
```

### Common machine tools and what they do
| Machine | Typical operations |
|---|---|
| Drilling machine | drilling holes, plus **spot facing, reaming, boring, counterboring, tapping** with the right tool |
| Lathe | turning, facing, threading; holds the workpiece's free end with a **dead centre** in the tailstock (does not rotate with the work) |
| Planer | the **workpiece moves** (reciprocates) while the cutting tool stays fixed and feeds sideways — opposite of a shaper, where the tool moves and the work is fixed |

### Key workshop terms
| Term | Meaning |
|---|---|
| Tool steel | hardened, high-carbon alloy steel used for cutting-tool material — keeps a sharp edge under heat and pressure |
| Screw thread major vs minor diameter | differ by **twice the depth of thread** (the radial thread depth) |
| Screw pair (kinematic pair) | a nut turning on a bolt — it **rotates and translates along the axis at the same time** |

### Advantages / disadvantages of common processes
- **Drilling machines**: versatile (many operations on one machine), but limited to axial (round) hole-type features.
- **Lathe turning**: excellent for round/cylindrical parts and threads, but cannot easily machine flat or irregular surfaces (a planer/shaper/mill is needed instead).

### How to prepare
- These questions are largely **fact recall** about "which machine does what" and basic terminology — a simple table like the one above, revised regularly, covers most of what is asked.

*Source (GfG): search-summary fallback (no single dedicated GfG article covers lathe/drilling/planer machining as one page; content compiled from GfG's related machining/manufacturing search results, verified against standard workshop-technology facts) — search query "lathe machine operations parts geeksforgeeks"*

**Previous MCQ questions:**
- **ডিলিং মেসিন কর্তৃক কোন অপারেশন সম্পন্ন করা হয়-** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*
- **টুল ম্যাটেরিয়াল হিসেবে ব্যবহৃত হয়-** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*
- **Screw thread Gi Major Dia. I Minor dia. এর পার্থক্য-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*
- **Planer Machine এ কার্যবস্তু-** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*
- **নাট ও বোল্ট কর্তৃক গঠিত জোড়া হলো-** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*
- **Dead centre কোন মেশিনে থাকে?** *[BPSC Senior Instructor (MEW) 2021 compact it 147 (ET: N/A)]*

## Industrial & Production Engineering (3, 0)

### What this topic covers
- The management side of manufacturing: **motion study**, the **product life cycle**, and how **productivity** is measured.

```mermaid
flowchart LR
    A[Introduction] --> B[Growth]
    B --> C[Maturity]
    C --> D[Decline]
```

### Product life cycle (PLC)
- The Product Life Cycle has **4 classic stages**: **Introduction → Growth → Maturity → Decline** (a 1957 model from Booz Allen Hamilton; some modern versions add a 5th "Saturation" stage between Maturity and Decline).
- **Introduction**: product launches, heavy marketing spend, low sales.
- **Growth**: sales rise fast, market share expands, features improve.
- **Maturity**: sales peak and plateau, competition is intense.
- **Decline**: sales fall, product may be retired or relaunched.

### Motion study and Therbligs
- **Motion study** (Frank & Lillian Gilbreth) breaks a manual task into its smallest elementary hand motions, called **Therbligs**.
- There are **17 Therbligs** in total (e.g. search, select, grasp, hold, transport, release).
- Purpose: identify and eliminate wasted motion to make a manual task faster and less tiring.

### Productivity
- **Productivity = Output ÷ Input**, measured over a given time period.
- Different from **efficiency** (how well resources are used relative to a theoretical best) and **effectiveness** (how well a goal is achieved, regardless of resource use).

### Advantages / disadvantages of formal PLC/productivity tracking
- **Advantages**: helps a company plan marketing/pricing/investment for each life-cycle stage; productivity tracking highlights where output can be improved without more input.
- **Disadvantages**: real products don't always follow the clean 4-stage curve exactly, and productivity numbers alone don't capture quality or customer satisfaction.

*Source (GfG): Product Life Cycle Management (PLM) — https://www.geeksforgeeks.org/product-life-cycle-management-definition-and-stages/*

**Previous MCQ questions:**
- **Motion study chart I Therbligs symbol হল-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*
- **Product life cycle এর পর্যায় কতটি?** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*
- **উৎপাদন এর ক্ষেত্রে কোন নির্দিষ্ট সময়ে Output/Input এর অনুপাতকে বলে-** *[BPSC Senior Instructor (MEW) 2021 compact it 147 (ET: N/A)]*

## Engineering Drawing (1, 0)

### What this topic covers
- The rules for representing a 3D object accurately on 2D paper: **scale** and **orthographic projection** (first-angle vs third-angle).

```mermaid
flowchart TD
    A[Engineering Drawing] --> B[Scale: drawing size vs real size]
    A --> C[Orthographic Projection]
    C --> D[First-Angle: object in front of plane]
    C --> E[Third-Angle: object behind plane]
```

### Scale and representative fraction
- **Representative Fraction (RF)** = length on the drawing ÷ corresponding real length of the object. It expresses the drawing's **scale** as a pure ratio (e.g. 1:10 means 1 unit on paper = 10 units in reality).

### First-angle vs third-angle projection
| Aspect | First-Angle Projection | Third-Angle Projection |
|---|---|---|
| Object placed in | 1st quadrant | 3rd quadrant |
| Object position | between observer and the plane | plane is between observer and object |
| Projection plane | opaque | (conceptually) transparent |
| Front view location | top of the horizontal reference line | bottom of the horizontal reference line |
| Top view location | bottom | top |
| Used mainly in | Europe, India, Canada | United States, Australia |

### How to prepare
- Remember first-angle = **"object first, then plane"** (used in India/BD-style engineering exams); third-angle = **"plane first, then object"** (US standard). This ordering is the easiest way to recall which view lands where.

*Source (GfG): Difference Between First Angle Projection and Third Angle Projection — https://www.geeksforgeeks.org/difference-between-first-angle-projection-and-third-angle-projection/*

**Previous MCQ questions:**
- **কোন Technical drawing এর ক্ষেত্রে উর্ধ্বরিহম এ দৈর্ঘ্য ও বস্তুর প্রকৃত দৈর্ঘ্যের অনুপাতকে বলে-** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*

## Fluid Mechanics (1, 0)

### What this topic covers
- The behaviour of **fluids** (liquids and gases) — how they exert pressure, flow, and respond to forces.

```mermaid
flowchart TD
    A[Fluid Mechanics] --> B[Fluid Statics: fluid at rest]
    A --> C[Fluid Dynamics: fluid in motion]
    B --> D[Pressure, no shear stress]
    C --> E[Bernoulli's Equation, Continuity]
```

### Fluid statics — the key fact for exams
- In a **fluid at rest**, there is **no velocity gradient**, so **shear stress is always zero** — only pressure acts on any surface inside a static fluid.
- **Hydrostatic pressure** increases linearly with depth: **P = ρgh** (ρ = fluid density, g = gravity, h = depth).

### Core governing equations
| Principle | Formula | Meaning |
|---|---|---|
| Continuity (mass conservation) | ρvA = constant | mass flow rate is the same at every cross-section of a pipe |
| Bernoulli's equation (energy conservation) | P + ½ρv² + ρgh = constant | pressure + kinetic + potential energy stays constant along a streamline |
| Pascal's Law | P₁ = P₂ | pressure applied to a confined fluid is transmitted equally in all directions |

### Classification of fluids
| Type | Property |
|---|---|
| Liquid | incompressible, has a definite volume |
| Gas | compressible, expands to fill its container |
| Plasma | ionised, electrically conductive (less common in basic ME courses) |

### Advantages / disadvantages of fluid-mechanics-based design
- **Advantages**: lets engineers predict pressure/flow behaviour in pipes, pumps, and hydraulic systems before building them.
- **Disadvantages**: many real formulas (like Bernoulli's) assume an ideal, frictionless, incompressible fluid — real fluids have viscosity and turbulence that require correction factors.

*Source (GfG): Fundamentals of Fluid Mechanics — https://www.geeksforgeeks.org/physics/fluid-mechanics/*

**Previous MCQ questions:**
- **স্থির তরলের ক্ষেত্রে শেয়ার পীড়ন হল:** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*

## Fluid Statics, Bernoulli's Theorem & Flow Measurement (0, 0)

**Why it may come in exams:** Fluid Mechanics already appears (though with only one question so far) — a dedicated topic on Bernoulli's theorem and flow measurement is the natural, deeper next layer of that same subject.

### Bernoulli's theorem
- For an ideal (frictionless, incompressible) fluid flowing steadily, the total energy per unit volume stays constant along a streamline: **P + ½ρv² + ρgh = constant**.
- In words: pressure energy + kinetic energy + potential energy = constant. If a pipe narrows, velocity increases and pressure drops (this is why a garden hose nozzle speeds up water and lowers its pressure).

```mermaid
flowchart LR
    A[Wide Pipe: low velocity, high pressure] --> B[Narrow Pipe: high velocity, low pressure]
    B --> C[Wide Pipe: returns to low velocity, high pressure]
```

### Flow measurement devices
| Device | How it uses Bernoulli's principle |
|---|---|
| Venturi meter | narrows the pipe, measures pressure drop to find flow rate |
| Orifice meter | a plate with a hole; pressure difference across it gives flow rate |
| Pitot tube | measures the difference between static and stagnation pressure to find flow velocity |

### How to prepare
- Learn Bernoulli's equation and be ready to explain **why** velocity and pressure move opposite ways — this single idea explains most flow-measurement device questions.

*Source: own knowledge (standard fluid-mechanics reference, building on the Fluid Mechanics topic already researched from GfG)*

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
