# Software Engineering — Short Suggestion (Bangladesh Bank AD)

Extracted from `hand-note/software-engineering.md` — only the topics from Sir's short suggestion list. Counts are written as **(MCQ count, Written count)**.

## Topics

1. SDLC Phases & Models (11, 48)
2. Software Testing & Evaluation (23, 41)
3. Software Design Principles (Coupling & Cohesion) (4, 4)
4. UML Diagrams (Class, Use Case, Sequence) (0, 14)
5. Data Flow Diagrams (DFD) (1, 2)

---

## SDLC Phases & Models (11, 48)

The **Software Development Life Cycle (SDLC)** is the structured sequence of stages a software project goes through, from the first idea to final retirement.

GfG definition: "The Software Development Life Cycle (SDLC) is a structured process used to **plan, design, develop, test, deploy, and maintain** software." Full form: **S**oftware **D**evelopment **L**ife **C**ycle.

**Software engineering (IEEE definition):** "the application of a **systematic, disciplined, quantifiable approach** to the development, operation, and maintenance of software; that is, the application of engineering to software" (IEEE 610.12, not from GfG).

**Why SDLC exists (GfG benefits):**

- Gives an organised framework for every phase, so nothing is forgotten.
- Finds defects early, which cuts cost and time.
- Delivers good-quality software that meets user expectations.

**Analogy:** building a house — first decide if you can afford it (feasibility), list rooms you need (requirements), draw the plan (design), build (coding), inspect (testing), move in (deployment), repair over the years (maintenance).

### The standard phases

```
1. Requirement Analysis   : gather and understand WHAT the system must do
2. Design                  : plan HOW it will be built (architecture, data,
                            interfaces)
3. Implementation (Coding)   : actually WRITE the code
4. Testing                    : verify it works correctly
5. Deployment                  : release it to real users
6. Maintenance                   : fix bugs and adapt it after release
```

### The 7 stages of SDLC (GfG version — use for "name the 7 phases")

| # | Stage | Main activities | Output | Who |
|---|---|---|---|---|
| 1 | **Planning & Feasibility analysis** | Feasibility, cost estimate, schedule, resource plan | Project plan, feasibility report | Project manager, senior engineers |
| 2 | **Requirement specification** | Gather, validate, document functional + non-functional needs | **SRS** (Software Requirement Specification) | Business analysts, product owner |
| 3 | **System design** | HLD (architecture, tech stack, database, modules) + LLD (logic, APIs, data structures) | **DDS** (Design Document Specification) | Architects |
| 4 | **Development (coding)** | Coding, code review, unit testing, version control | Source code, executable | Developers |
| 5 | **Testing** | Unit, integration, system, **UAT** | Test cases, defect reports | Testers, QA |
| 6 | **Deployment** | Production setup, release, smoke testing, CI/CD | Live application | DevOps, release manager |
| 7 | **Maintenance** | Bug fixes, tuning, updates, enhancements | Patches, new versions | Support engineers |

- **Which stage ensures user acceptance?** The **testing stage — User Acceptance Testing (UAT)**, done by the user/client before final deployment. In older textbooks this is called the "acceptance / implementation" stage.
- **Which phase takes the most time (and cost)?** **Maintenance** — often 60–70% of total life-cycle cost (not from GfG, standard textbook figure).

**GfG banking example:** planning (accounts, fund transfer, security) → design (UI, architecture, database) → development (frontend, backend, APIs) → testing (functional, performance, security) → deployment and maintenance (monitor, fix, enhance).

### Activities of the design phase

- **High-Level Design (HLD):** overall architecture, modules and how they connect, technology stack, database design, interfaces with other systems.
- **Low-Level Design (LLD):** logic of each module, class diagrams, algorithms, pseudocode, data structures, API definitions.
- Other activities: UI design (screens, menus), input/output design, security design, choosing hardware/network.
- Programmers "**rough out the logic**" in the **design (program design)** stage — usually with **pseudocode** or flowcharts.
- **Pseudocode** = natural-language statements that look like programming code (used to plan logic).
- **Porting** = making object code from one system run on another type of system.

### Feasibility study

Carried out **before** development starts, to decide whether the project is worth doing at all.
```
Technical feasibility     : can it be built with available technology/skills?
Economic feasibility        : is it worth the cost (cost-benefit analysis)?
Operational feasibility       : will it actually be usable/accepted by the
                              organisation?
Schedule feasibility            : can it be finished in the time available?
Legal feasibility                 : does it comply with laws/regulations?
```

**7 steps of a feasibility study** (not from GfG, standard textbook list):

1. Form a project team and appoint a leader.
2. Prepare system flowcharts / study the present system.
3. Enumerate (list) possible candidate systems.
4. Describe and identify characteristics of each candidate.
5. Determine and evaluate performance and cost-effectiveness of each candidate.
6. Weigh the system performance and cost data.
7. Select the best candidate system and prepare the final feasibility report.

### The Waterfall model

A strictly **sequential** model: each phase must fully finish before the next begins, with no going back.
```
Requirements -> Design -> Implementation -> Testing -> Deployment -> Maintenance
```
- Advantages: simple to understand, heavy documentation at every stage, works well when requirements are stable and well understood from the start.
- Disadvantages: **inflexible** — a late requirement change means re-doing already-finished phases; the customer sees a working product only at the very end.

GfG phase table:

| Phase | What happens |
|---|---|
| **Requirements** | Stakeholders give specifications; team analyses scope (SRS) |
| **Design** | Detailed architecture and component documents — "system design … helps in specifying hardware/system requirements and defining overall system architecture" |
| **Development** | Code plus unit testing |
| **Testing** | Whole software checked against requirements |
| **Deployment** | Release to production |
| **Maintenance** | Bug fixes and updates after release |

- **How many steps?** Most books: **6 phases** (as above). Some MCQ keys say **5** (Requirements, Design, Implementation, Verification, Maintenance — Royce/Wikipedia version). Read the options; if "6" is there, prefer 6 for the GfG list; if only "5" fits, use the Royce version.
- **Classical waterfall (GfG older article)** phases: feasibility study → requirements analysis & specification → design → coding & unit testing → integration & system testing → maintenance.

**GfG advantages:** simple linear flow; full documentation; good for stable requirements; predictable time and deliverables.

**GfG disadvantages (the "major drawback" MCQ):**

- **Difficult to go back** and change once a phase is complete — no feedback path.
- **Testing happens late**, so defects are found late and cost more.
- **Little client involvement** after the requirement phase; the client sees working software only at the end.
- **No prototyping**; real projects rarely have fully known requirements at the start.

**When to use Waterfall:** well-defined, unchanging requirements; small/medium projects; documentation-heavy or safety-critical systems.

### The Agile model

**Iterative and incremental**: the product is built in short cycles ("sprints"), each delivering a small working piece, with continuous customer feedback.
```
Sprint 1 -> working increment -> feedback -> Sprint 2 -> ... -> release
```
```
The Agile Manifesto's four core values:
    Individuals and interactions OVER processes and tools
    Working software OVER comprehensive documentation
    Customer collaboration OVER contract negotiation
    Responding to change OVER following a plan
```

GfG: "Agile model is a combination of **iterative and incremental** models." The manifesto was written in **2001** by 17 developers (Snowbird, Utah — not from GfG).

**12 principles of Agile (GfG):**

1. **Customer satisfaction** through early and continuous delivery of valuable software.
2. **Welcome changing requirements**, even late in development.
3. **Deliver working software frequently** (weeks rather than months).
4. Business people and developers **work together daily**.
5. Build projects around **motivated individuals** and trust them.
6. **Face-to-face conversation** is the most effective communication.
7. **Working software is the primary measure of progress.**
8. **Sustainable pace** that can continue indefinitely.
9. Continuous attention to **technical excellence** and good design.
10. **Simplicity** — maximise the work not done.
11. Best designs emerge from **self-organising teams**.
12. At regular intervals the team **reflects and improves** (retrospective).

**GfG advantages of Agile:** quick adaptation to change; continuous customer involvement; regular deliveries show real progress; early bug detection.

**Disadvantages of Agile (not from GfG):** less documentation; hard to predict total cost and time at the start; needs an experienced, committed team and an available customer; scope can keep growing.

### Scrum (most popular Agile framework)

| Part | Items |
|---|---|
| **3 roles** | **Product Owner** (maximises value, owns the Product Backlog), **Scrum Master** (coach, removes blockers, makes sure Scrum is followed), **Developers** (build the increment) |
| **3 artifacts** | **Product Backlog** (prioritised list of all features), **Sprint Backlog** (items chosen for this sprint), **Increment** (usable, potentially releasable product at sprint end) |
| **Events** | **Sprint** (1–4 weeks, fixed length), Sprint Planning, **Daily Scrum / stand-up** (15 min), Sprint Review (demo to stakeholders), Sprint Retrospective (improve the process) |

**Agile method components (for "write the agile components"):** user stories, product backlog, sprints/iterations, daily stand-up, sprint review & retrospective, continuous integration, test-driven development, pair programming, self-organising cross-functional team, burndown chart.

### Extreme Programming (XP) — short

XP is an Agile method by **Kent Beck** that takes good practices to the "extreme": **pair programming**, **test-driven development (TDD)**, **continuous integration**, **small frequent releases**, **refactoring**, **simple design**, **collective code ownership**, on-site customer, coding standards, 40-hour week. XP values: communication, simplicity, feedback, courage, respect (not from GfG; XP is covered more in its own topic).

### Agile vs Waterfall

| Point | Waterfall | Agile |
|---|---|---|
| Approach | Sequential, one pass | Iterative, many short cycles |
| Requirement changes | Very costly, late | Expected and welcomed |
| Customer feedback | Only at the end | After every sprint |
| Documentation | Heavy, upfront | Lighter, "just enough" |
| Best for | Stable, well-understood requirements | Changing/unclear requirements |
| Delivery | One final release | Frequent incremental releases |

GfG adds: Agile's life cycle is "continuous iteration for development and testing"; Waterfall's is "linear sequential". Agile is divided into **sprints**, Waterfall into **phases**. Agile is "flexible to make changes at any point of time"; Waterfall changes are difficult and costly.

**How Agile fixes Waterfall's limitations:**

| Waterfall limitation | Agile answer |
|---|---|
| Requirements frozen at start | Backlog re-prioritised every sprint |
| Testing only at the end | Testing in every sprint, continuous integration |
| Customer sees product at the end | Demo at every sprint review |
| One big risky release | Small frequent releases reduce risk |
| Heavy paperwork | Working software is the measure of progress |

**Which do you prefer? (answer pattern):** "I prefer Agile when requirements may change, e.g. a mobile banking app where the bank keeps adding features (bKash-style). I prefer Waterfall when requirements are fixed and regulated, e.g. a payroll system following a fixed government rule." For **only a few months** → **Agile**, because working features ship every 2–4 weeks and the most important features come first.

### Other models worth knowing

```
Incremental model  : build and deliver the system in successive PIECES
                     ("increments"), each adding more functionality —
                     good when phased delivery with feedback is wanted
Spiral model         : combines iterative development with explicit RISK
                     ANALYSIS at every loop of the spiral — best for
                     large, high-risk projects
Prototype model        : build a quick, rough working MODEL first to
                     clarify unclear requirements with the customer,
                     then discard or evolve it into the real system
V-Model                  : each development phase is paired with a
                     matching TESTING phase, planned at the same time
Scrum                     : a popular Agile framework — work is organised
                     into fixed-length SPRINTS, with defined roles
                     (Product Owner, Scrum Master, Team) and ceremonies
                     (daily stand-up, sprint review, retrospective)
```

#### Spiral model (Barry Boehm, 1986) — with diagram

GfG: a **risk-driven** model, also called a **meta-model** because it combines Waterfall, Iterative and Prototyping ideas. Each loop of the spiral is one phase and has **4 quadrants**:

1. **Objective setting (planning):** goals, requirements, possible solutions.
2. **Risk analysis:** find cost/schedule/performance/technology risks, pick the best solution, **build a prototype** to reduce risk.
3. **Development and testing:** design, code and test the next version.
4. **Review and planning:** customer evaluates; plan the next loop.

```
              Planning  |  Risk Analysis
                  (1)   |   (2)  prototype
        <-------------- + -------------->   each loop = one phase,
              Review    |  Engineering       radius = cost so far,
                  (4)   |   (3) develop+test angle = progress
```

```mermaid
flowchart LR
    P[1 Objective setting] --> R[2 Risk analysis and prototype]
    R --> E[3 Develop and test]
    E --> V[4 Customer review and plan next loop]
    V --> P
```

- **Advantages (GfG):** best risk handling; good for large projects; flexible requirements; early customer feedback; high quality.
- **Disadvantages (GfG):** complex; costly — not for small projects; depends heavily on expert risk analysis; hard to estimate time.

| Waterfall vs Spiral | Waterfall | Spiral |
|---|---|---|
| Flow | Linear, one pass | Iterative loops |
| Risk analysis | None explicit | In every loop |
| Changes | Hard | Allowed |
| Prototype | No | Yes |
| Cost | Low | High |
| Best for | Small, clear projects | Large, high-risk projects |
| Customer involvement | Start and end | Every loop |

#### Prototype model — process from the diagram

GfG 6 steps: **(1) requirements gathering → (2) quick design → (3) build prototype → (4) initial user evaluation → (5) refine prototype (repeat 3–5 until the customer accepts) → (6) implement and maintain** the real product.

- Types: **rapid throwaway**, **evolutionary**, **incremental**, **extreme** (web: static pages → simulated data → real services).
- Use when requirements are unclear or unstable, or for UI-heavy systems.
- Drawbacks: time and cost of repeated loops, poor documentation, customer may demand the prototype as the final product.
- **"In which model can a prototype be developed?"** → **Prototyping model** (also Spiral, which builds prototypes in its risk quadrant).

**System prototype:** an early working model of a system used to test ideas. **Product vs process:** the **process** is the set of activities (SDLC) used to build the software; the **product** is the result (code, documents, executable). A good process tends to produce a good product, and product quality is used to judge the process.

#### V-Model

Each left-side phase has a matching right-side test: requirements ↔ acceptance test; system design ↔ system test; architecture ↔ integration test; module design ↔ unit test. Also called the **Verification and Validation model**. Good for stable requirements; rigid like Waterfall.

#### Incremental model — and the "fast deployment" scenario

GfG: work is divided into **increments**; each increment is designed, built and tested and gives working functionality; new increments join earlier ones; different teams can work in parallel.

**Library system delivered in phases (Officer IT 2026):** choose **Incremental (or Agile) model**. Release 1: book search and catalogue; Release 2: issue/return; Release 3: fines and reports. Two advantages: (1) users get working software early and give feedback after each release; (2) changes are easy to add in the next increment, and risk is smaller per increment.

**Waterfall vs Incremental for "deploy as fast as possible":** choose **Incremental** — the most important features go live first, feedback comes early, and errors are found in small pieces.

#### RAD and DevOps (GfG)

- **RAD (Rapid Application Development):** very short cycles, heavy user involvement, quick prototypes, reusable components.
- **DevOps:** developers + operations work together, automation, CI/CD, Infrastructure as Code.

#### GfG comparison of models

| Aspect | Waterfall | Iterative | Spiral | Agile | V-Model | Incremental |
|---|---|---|---|---|---|---|
| Approach | Sequential | Iterative | Iterative, risk-driven | Iterative + incremental | Sequential + parallel test planning | Incremental |
| Flexibility | Low | High | High | High | Low | High |
| Risk handling | Late | Proactive | Continuous | Continuous | Phase-aligned | Per increment |
| User involvement | Limited | Continuous | Periodic | Continuous | Periodic | Continuous |
| Testing | After coding | Every iteration | Every spiral | Continuous | Planned in parallel | Each increment |

**Model selection (GfG):** stable requirements → Waterfall / V-Model; unclear requirements → Agile / Iterative; high risk → Spiral; fast with heavy user input → RAD / Agile.

### Software maintenance types

```
Corrective    : fixing BUGS found after release
Adaptive        : changing the software to cope with a CHANGED ENVIRONMENT
                (new OS, new hardware)
Perfective       : improving PERFORMANCE or adding requested enhancements
Preventive        : restructuring code now to prevent future problems
```

**What is involved in software maintenance:** understanding existing code, analysing the change request, impact analysis, modifying code and documents, regression testing, configuration and version control, re-release. Maintenance consumes the **largest share of life-cycle effort**.

**Software evolution (Lehman's laws, not from GfG):** software that is used in the real world **must keep changing** or it becomes less useful (continuing change); as it changes, its **complexity grows** unless work is done to reduce it (increasing complexity). Evolution process from a diagram: change request → impact analysis → release planning (fault repair / platform adaptation / system enhancement) → change implementation → system release → new change requests.

```mermaid
flowchart LR
    R[Requirements] --> D[Design]
    D --> I[Implementation]
    I --> T[Testing]
    T --> Dep[Deployment]
    Dep --> M[Maintenance]
```
Waterfall walks this exact chain once, start to finish; Agile repeats a small version of this same chain over and over, one sprint at a time.

### Common exam traps & quick MCQ facts

- SDLC = Software Development Life Cycle; GfG lists **7 stages** (planning → requirements → design → coding → testing → deployment → maintenance).
- Major drawback of Waterfall: **cannot go back / no flexibility for changing requirements**; working software only at the end.
- Waterfall phase where system design defines **hardware/system requirements and overall architecture** = **System Design** phase.
- Programmers rough out logic in the **design** stage; **pseudocode** = natural-language statements that look like code.
- Making object code of one system run on another type = **porting**.
- **Maintenance** takes the most time and cost in SDLC.
- Program background, program functions and computing requirements are part of the **program documentation / specification** (verify the option wording).
- "Not an SDLC phase" → anything like *marketing*, *sales*, *advertising* or *mass production*.
- Prototype is developed in the **Prototyping model** (and Spiral's risk quadrant).
- Spiral = **Boehm**, risk-driven, meta-model, 4 quadrants, for large high-risk projects.
- V-Model = Verification & Validation model.
- Agile = iterative + incremental; manifesto 2001; **4 values, 12 principles**.
- Scrum: 3 roles (PO, Scrum Master, Developers), 3 artifacts, sprint 1–4 weeks, daily stand-up 15 min.
- User acceptance is assured in the **testing (UAT)** stage.
- Feasibility types: technical, economic, operational, schedule, legal (TELOS).

### How to answer the previous questions

- **Major drawback of Waterfall / steps of Waterfall / describe Waterfall with pros and cons:** phase table + "no going back, late testing, late customer view"; give 6 phases (mention 5-phase Royce version if the MCQ needs it).
- **Logic roughed out in which stage / pseudocode / porting / most time / method used to write and design a program:** design stage; pseudocode; porting; maintenance; programming methodology (structured / algorithm design — pick the option that names a design method).
- **Program background, functions, computing requirements:** program documentation (specification part).
- **Waterfall phase defining overall architecture:** system design.
- **Not an SDLC phase / prototype model:** pick the non-engineering activity; prototyping model.
- **Library system in phases (2026):** Incremental/Agile + two advantages (early feedback, easy change).
- **Main phases / steps / 7 phases / SDLC with diagram / full meaning:** 7-stage table + mermaid chain; SDLC = Software Development Life Cycle.
- **Limitations of Waterfall and how Agile solves them / why Agile is better / pros and cons / differences / preference with example / few months:** use the limitation→Agile-answer table, the Agile vs Waterfall tables, and the bKash vs payroll example.
- **Which step assures user acceptance:** testing stage (UAT).
- **Waterfall vs Incremental for fast deploy:** Incremental, with reasons.
- **Spiral model with diagram / Waterfall vs Spiral:** 4 quadrants + diagram + comparison table.
- **Agile and its four values / principles / components / Agile method:** 4 values box, 12 principles, components list.
- **Feasibility study 7 steps:** the 7-step list + 5 feasibility types.
- **Design phase activities:** HLD + LLD + UI/IO/security design.
- **Prototype / product vs process / prototype process from diagram:** 6-step GfG process, product vs process definitions.
- **Software maintenance / software evolution from diagram:** 4 maintenance types + Lehman's laws + evolution steps.
- **SCRUM:** roles, artifacts, events table. **Extreme programming:** XP practices list.
- **IEEE definition + any two SDLC models:** IEEE quote + Waterfall and Spiral (or Agile).
- **Structure model / phases of waterfall life cycle:** draw the waterfall chain with phase table.

*Source (GfG): A Complete Guide to SDLC Models, Waterfall vs Agile Development, Software Development Life Cycle (SDLC), Spiral Model, Prototyping Model, Manifesto for Agile Software Development, Scrum Framework — https://www.geeksforgeeks.org/software-engineering/sdlc-models-types-phases-use/, https://www.geeksforgeeks.org/software-engineering/waterfall-vs-agile-software-development-model/, https://www.geeksforgeeks.org/software-engineering/software-development-life-cycle-sdlc/, https://www.geeksforgeeks.org/software-engineering/software-engineering-spiral-model/, https://www.geeksforgeeks.org/software-engineering/software-engineering-prototyping-model/, https://www.geeksforgeeks.org/software-engineering/agile-manifesto-for-software-development/, https://www.geeksforgeeks.org/software-engineering/what-is-scrum/*

**Previous MCQ questions:**
- **What is the major drawback of waterfall Model?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)]*
- **How many steps in waterfall model?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 22 (ET: BIBM)]*
- **Programmers being roughly out the logic they will use in the ________ stage of software SDLC.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*
- **The process of making object code form one system work on another type of system is called ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 162 (ET: N/A)]*
- **________ is natural language statements that look like programming code.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)]*
- **Which of the following requires the most time in SDLC?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*
- **Program background, program functions and computing requirements are part of-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)]*
- **Waterfall model phase in which system design is prepared and this system design helps is specifying system requirements and define overall system architecture is-** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)]*
- **Which of the following is not a Software Development Life Cycle Phase?** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)]*
- **Method used in writing and design of a program is termed as-** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*
- **In which model prototype can be developed?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*

**Previous Written questions:**
- **A software company has been hired to develop an Online Library Management System for a university. The librarian wants the system to be delivered in phases so that feedback from users can be incorporated after each release. As a software developer, identify the most suitable Software Development Life Cycle (SDLC) model for this project. Justify your choice by mentioning two advantages of the selected model.** *[Officer (IT) 31 Jul 2026 bscs 03 (ET: N/A)]*
- **What are the main phases of the Software Development Life Cycle (SDLC)? Explain each phase briefly.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **Critically analyze the limitations of the Waterfall model and explain how Agile methodologies address those limitations.** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*
- **What is SDLC, Steps of SDLC, in which Step user acceptance assured?** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*
- **What is SDLC? Describe the steps of SDLC.** *[IFIC Bank Officer IT 2025 compact it 1448 (ET: IFIC)], [NPCBL Executive Trainee (Software) 26.05.2023 compact it 500 (ET: IBA)]*
- **Why agile model is better than waterfall model?** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **a) What are the advantages and disadvantages of the Agile Model compared to the Waterfall Model in software development?** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1345 (ET: N/A)]*
- **Write down the differences between Agile model and Waterfall model in Software development. What is white box testing?** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1340 (ET: N/A)]*
- **You are asked to lead a team of software engineers to develop an application software system for your company and deploy it as fast as possible. You need to gather user requirements, design, develop, test and then deploy the system. Between Waterfall Approach and Incremental Approach, which software development approach will you take for your software project? Explain your answer.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 338 (ET: BIBM)]*
- **(খ) Spiral Model চিত্রসহ ব্যাখ্যা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 408 (ET: N/A)]*
- **Write down the step of SDLC?** *[EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)], [BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 404 (ET: N/A)]*
- **Which SDLC do you prefer between Agile and waterfall model explain with example.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 522 (ET: MIST)]*
- **Define SDLC? Write the steps of SDLC?** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 507 (ET: N/A)]*
- **What is SDLC? Write the name of 7 phase of SDLC?** *[DESCO Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)]*
- **(a) What do you understand by Agile? Mention its four values.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 486 (ET: N/A)]*
- **(a) Write down the steps of Waterfall model.** *[BARC Programmer 04.08.2023 compact it 598 (ET: N/A)]*
- **(খ) Software Engineering এর ক্ষেত্রে Waterfall Model বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 603 (ET: N/A)]*
- **(খ) Software maintenance এর সাথে কী কী বিষয় জড়িত, তা আলোচনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 603 (ET: N/A)]*
- **(ক) Waterfall model বিস্তারিত বর্ণনা করুন। এই model এর সুবিধা এবং সীমাবদ্ধতাগুলো উল্লেখ করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 620 (ET: N/A)]*
- **How does agile methodology used in software development differ from that of waterfall methodology? Explain in brief.** *[BICIC Assistant Programmer 2022 compact it 632 (ET: BUET)]*
- **Software engineering এ ফিজিবিলিটি স্ট্যাড্যির ৭টি ধাপ বর্ণনা কর।** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*
- **Explain software development life cycle (SDLC).** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 678 (ET: N/A)]*
- **(b) What is SDLC? Define the activities of the design phase in SDLC.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 690 (ET: N/A)]*
- **(ক) Software development এর Agile পদ্ধতির মূলনীতিগুলো লিখুন।** *[Software Assistant Programmer 13.10.2022 compact it 706 (ET: N/A)]*
- **(খ) Software development এর Waterfall model এর অসুবিধাগুলো কী কী?** *[Software Assistant Programmer 13.10.2022 compact it 706 (ET: N/A)]*
- **(খ) System/Model Prototype বলতে কী বুঝায়? Product ও Process এর মধ্যে সম্পর্ক কী?** *[Software Assistant Programmer 13.10.2022 compact it 710 (ET: N/A)]*
- **What is full meaning of SDLC?** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*
- **Difference between Waterfall Model and Spiral Model.** *[BDCCL Assistant Engineer (Network) 2022 compact it 741 (ET: N/A)]*
- **What is the principles of agile method?** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 757 (ET: N/A)]*
- **From the diagram write down the process of prototype development.** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 758 (ET: N/A)]*
- **From the diagram write down the software evolution.** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 760 (ET: N/A)]*
- **(খ) SDLC diagram সহ বর্ণনা করুন। SDLC এর মেজর phases গুলি কী?** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 779 (ET: N/A)]*
- **(ii) Software development এর Agile Method সম্পর্কে আলোচনা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 784 (ET: N/A)]*
- **(a) What is Agile? Mentionits four values.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 796 (ET: N/A)]*
- **What is SDLC? List the stages involed in the SDLC process. Which stages ensures the user acceptance of the system?** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 811 (ET: IBA)]*
- **(ii) Software development এর ধাপসমূহ সংক্ষেপে বর্ণনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 960 (ET: N/A)]*
- **What is Agile Methodology? Difference between Agile Model and Waterfall Model.** *[Combined 4 Banks Assistant Programmer 2020 compact it 1003-1004 (ET: DU)]*
- **What is SDLC? Write down the step of SDLC.** *[Bangladesh Television Assistant Programmer 2019 compact it 1066 (ET: N/A)]*
- **(ক) Software Development Life Cycle (SDLC) এর বিভিন্ন ধাপগুলো উল্লেখ করুন ও সংক্ষেপে বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1086 (ET: N/A)]*
- **(খ) Software Development এর ক্ষেত্রে Agile মডেল সম্পর্কে লিখুন। অন্যান্য মডেলের তুলনায় এ মডেলের সুবিধা কি?** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1086 (ET: N/A)]*
- **What is the SCRUM method in software development?** *[DESCO Assistant Engineer (CSE) 2019 compact it 1116 (ET: BUET)]*
- **Show the structure model in software engineering. Phase of water fall life cycle.** *[Probashi Kallyan Bank Programmer 2019 compact it 1157 (ET: AUST)]*
- **Write the agile method components for Software development.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1174 (ET: N/A)]*
- **Explain extreme programming.** *[NESCO Manager (Software) 2018 compact it 1208 (ET: N/A)]*
- **Define software engineering according to IEEE. What is SDLC? Describe any two SDLC.** *[ICT Ministry Assistant Programmer 2017 compact it 1242 (ET: N/A)]*
- **What is SDLC? Write down the Phases of SDLC?** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 317-318]]*
- **(d) Compare Agile model and Waterfall model of software development. [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 337]]*
- **Which software development model is more suitable when a company has only a few months to complete a project: Agile or Waterfall? Justify your answer.** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 437]]*

## Software Testing & Evaluation (23, 41)

**Software testing** is the process of running a program to find defects, and to check that it does what it is supposed to do. It is one of the biggest single topics in this bank.

GfG calls testing "a critical phase of the Software Development Life Cycle (SDLC) that ensures a software application works correctly and meets user requirements." It gives three core benefits:

- It **confirms** the application works as expected.
- It **detects bugs early**, when they are cheap to fix.
- It **improves reliability and security**.

**Real-life analogy:** before a new bus goes on the road, the company checks the brakes (unit), checks that brakes + wheels work together (integration), drives the full bus on a test track (system), and finally lets real passengers ride it (acceptance).

### Key words: error, fault (bug), failure

| Term | Meaning (simple) | Example |
|---|---|---|
| **Error (mistake)** | A human action that gives a wrong result | Programmer types `<` instead of `<=` |
| **Fault / Defect / Bug** | The wrong code that sits inside the program because of the error | The line `if (i < n)` in the source |
| **Failure** | What the user sees when the faulty code runs: the program does not do what is expected | Last item of a list is never printed |

- **Correct definition of BUG:** a bug is a fault/defect in the program — a deviation of the actual result from the expected result (the software does not behave as the specification says).
- Chain: **Error → Fault (Bug) → Failure** (not from GfG — standard ISTQB wording).

### Why testing is important

- Ensures the software meets the stated requirements.
- Finds and fixes issues **before the cost grows** — a bug found after release costs far more than one found during coding.
- Raises reliability and quality, and gives the user a better experience.
- Protects money and data — very important in banking software (ATM, core banking).

**Limitations (GfG):** testing takes time and money, **cannot prove that there are no defects**, and testing every possible input is impractical. Real-world use may still reveal hidden bugs.

### Effective vs exhaustive testing

- **Exhaustive testing** = testing **every** possible input and every path. For a function that takes one 32-bit integer there are about 4.3 billion inputs; with loops the number of paths can be practically infinite. So exhaustive testing is **impossible** in practice.
- **Effective testing** = choosing a **small, smart set** of test cases that has the highest chance of finding bugs (using equivalence partitioning, boundary values, branch coverage, risk-based priority).
- Exam line: "Exhaustive testing is not possible, so we do effective testing."

### Classification of testing (GfG framework)

| Classification basis | Types |
|---|---|
| **Execution method** | Manual testing, Automation testing |
| **Testing technique** | White box, Black box, Gray box |
| **Testing level** | Unit, Integration, System, Acceptance |
| **Testing purpose** | Functional, Non-functional |

- **Manual testing:** testers run test cases by hand, no scripts. Good for UI/UX and layout problems; easy to adapt when the app changes.
- **Automation testing:** scripts and tools (e.g. Selenium, JUnit) run the tests. Saves time on repeated tests and handles large numbers of test cases.

### Black box vs white box vs gray box

```
Black-box testing   : tests the software WITHOUT looking at the internal
                       code — only inputs and expected outputs matter.
                       Based purely on the SPECIFICATION.
White-box testing     : examines the INTERNAL structure, logic and source
                       code — usually done by developers. Checks that every
                       path/branch/line actually gets exercised.
Gray-box testing       : a MIX — the tester has partial knowledge of the
                       internals while still testing from the outside.
```

| Point | Black-box | White-box |
|---|---|---|
| Knowledge needed | Specification only | Source code/internal structure |
| Done by | Testers, QA | Developers |
| Finds | Missing/incorrect functionality | Logic errors, dead code, untested paths |
| Techniques | Boundary value analysis, equivalence partitioning | Path testing, branch coverage, loop testing |

GfG's full three-way comparison:

| Aspect | Black Box | White Box | Gray Box |
|---|---|---|---|
| Other names | Behavioural / functional / closed-box | Glass box / clear box / structural / open box | Translucent box |
| Knowledge required | No programming knowledge | Strong programming knowledge | Basic code understanding |
| Focus | Inputs and outputs | Internal logic and code paths | Both |
| Test design | From requirements / specification | From code structure | Hybrid |
| Testing level | System, Acceptance | Unit, Integration | Integration, System |
| Techniques | Equivalence partitioning, BVA, decision table, error guessing | Statement, branch, condition, path coverage, loop testing | Combined |
| Code access | None | Full | Partial |
| Main goal | Validate functionality | Ensure code correctness | Better coverage with limited access |

**Examples to write in an exam:**
- **Black box:** testing a login page — type a correct and a wrong password and check the messages. You never look at the code.
- **White box:** a developer reads the `withdraw()` function and writes tests so that both branches of `if (balance >= amount)` run.
- **Gray box:** a tester who knows the database tables enters an order in the web page, then checks the `orders` table directly with SQL.

"Which testing checks whether input–output is correct?" (কোন Testing দিয়ে Input-Output ঠিক আছে কিনা বুঝা যায়?) → **Black-box testing**.

### White-box techniques (GfG)

| Technique | Purpose |
|---|---|
| **Statement coverage** | Every statement runs at least once |
| **Branch (decision) coverage** | Every decision takes both TRUE and FALSE at least once |
| **Condition coverage** | Each individual condition is tested TRUE and FALSE |
| **Multiple condition coverage** | All combinations of conditions |
| **Basis path testing** | Test each independent path; number of paths = cyclomatic complexity |
| **Loop testing** | Run loops 0 times, 1 time, and maximum times |
| Mutation testing | Change code slightly to check if the tests catch the change |

**Coverage strength:** statement < branch < condition/decision < multiple condition < path. Full branch coverage always gives full statement coverage, but not the reverse.

#### Worked example — branch (decision) coverage

```c
void f(int A, int B) {
    if (A > 0 && B > 0)     // decision D1
        x = 1;
    else
        x = 2;
}
```

- Branch coverage needs D1 to be TRUE once and FALSE once.
- Test set {(A=1, B=1), (A=0, B=1)} → first gives TRUE, second gives FALSE. **2 test cases are enough.**
- Condition coverage needs each of `A>0` and `B>0` to be both true and false: e.g. {(1,0), (0,1)}. Note this set makes D1 FALSE both times, so it does **not** give branch coverage — a classic MCQ trap. **Decision/condition coverage** needs both: e.g. {(1,1), (0,0)}.
- In an MCQ "appropriate set of test cases (A, B) for decision condition coverage": choose the option where the whole decision becomes both TRUE and FALSE **and** each simple condition becomes both TRUE and FALSE.

### Cyclomatic complexity (McCabe)

- Created by **Thomas McCabe (1976)**. It is a **white-box testing** metric (used in **basis path testing**).
- It is "the quantitative measure of the number of **linearly independent paths**" in the code.
- The value is the **minimum number of test cases** needed to cover every independent path (an upper bound for branch coverage). So "number of independent paths = **minimum** set of test data required".

**Formulas (every symbol):**

| Formula | Symbols |
|---|---|
| **V(G) = E − N + 2P** | E = edges, N = nodes, P = connected components (P = 1 for one program) |
| **V(G) = E − N + 2** | For a single function |
| **V(G) = P + 1** | P = number of predicate (decision) nodes, e.g. `if`, `while` |
| **V(G) = number of regions** | Closed regions of the flow graph + 1 outer region |

**Worked example 1 (GfG):**

```
A = 10
IF B > C THEN
   A = B
ELSE
   A = C
ENDIF
Print A, B, C
```

7 nodes, 7 edges → V(G) = 7 − 7 + 2 = **2**. Check: one decision (`IF`) → 1 + 1 = 2. So 2 test cases: one with B > C, one with B ≤ C.

**Worked example 2:** a function has one `if` and one `while` loop. Predicates = 2 → V(G) = 2 + 1 = **3** independent paths → at least 3 test cases.

**Worked example 3:** flow graph with E = 9, N = 7 → V(G) = 9 − 7 + 2 = **4**.

| V(G) | Risk (common guideline, not from GfG) |
|---|---|
| 1–10 | Simple, low risk |
| 11–20 | Moderate |
| 21–50 | Complex, high risk |
| > 50 | Untestable |

### Boundary Value Analysis & Equivalence Partitioning

```
Equivalence Partitioning : split all possible inputs into GROUPS
     ("partitions") that should behave the same way; test only ONE value
     from each group instead of every possible value
Boundary Value Analysis    : bugs cluster at the EDGES of valid ranges,
     so specifically test values AT, just BELOW, and just ABOVE each boundary
```
```
Example: a program accepts an integer from 0 to 5000
    Equivalence classes: valid [0-5000], invalid-below (<0), invalid-above (>5000)
    Boundary values to test: -1, 0, 1, 4999, 5000, 5001
```

Both are **black-box** techniques. GfG: "software is most likely to fail at upper and lower limits of input data values."

**BVA test values:** min−1, min, min+1, nominal, max−1, max, max+1.

**Worked example (GfG) — age field valid 20–50:**

| Invalid | Valid | Invalid |
|---|---|---|
| 19 (min−1) | 20, 21, 30, 49, 50 | 51 (max+1) |

**Worked example (GfG) — password length 8–12:**

| Invalid class | Valid class | Invalid class |
|---|---|---|
| < 8 → "1234" (4) | 8–12 → "567890234" (9) | > 12 → "4536278654329" (13) |

**Full answer — square root of an integer 0..5000 (Petrobangla question):**

- Equivalence classes: (1) valid 0 ≤ x ≤ 5000 → pick 2500; (2) invalid x < 0 → pick −50; (3) invalid x > 5000 → pick 6000. (A non-integer input like "abc" can be a 4th invalid class.)
- Test cases: {2500 → 50, −50 → error, 6000 → error}.
- BVA test cases: {−1, 0, 1, 2500, 4999, 5000, 5001}. Expected: −1 → error, 0 → 0, 1 → 1, 5000 → 70.71, 5001 → error.

| Aspect | BVA | EP |
|---|---|---|
| Focus | Boundaries between partitions | Dividing input into equivalent classes |
| Test data | min±1, min, nominal, max±1, max | One value from each valid/invalid class |
| Finds bugs | At the edges | Inside the ranges |
| Use | Stress and negative testing | Any stage, e.g. unit testing |

GfG: the two are used **together** — one finds bugs at the boundaries, the other finds bugs inside the range.

### Alpha, Beta, Gamma testing (acceptance testing)

```
Alpha testing  : done IN-HOUSE, by the organisation's own staff, in a
                 SIMULATED environment, before release
Beta testing    : done by REAL, EXTERNAL users, with REAL data, in their
                 OWN live environment — the final stage before release,
                 also called ACCEPTANCE testing
Gamma testing    : a rarely-used third stage, after beta, right before
                 general release, with minimal further changes expected
```

GfG: "Alpha Testing is a type of acceptance testing performed by internal teams at the **developer's site** before releasing" the software.

**How alpha testing is performed (GfG process):**

1. **Requirement review** — read design documents and functional requirements.
2. **Test planning** — prepare test cases and the test environment.
3. **Test execution** — run the test cases to find defects.
4. **Defect logging** — record bugs for the developers.
5. **Retesting and validation** — re-test the fixes, then move to beta.

It has two phases: **Phase 1 developer testing** (debugging tools, major crashes) and **Phase 2 QA testing** (white-box + black-box). Entry criteria include "smoke/sanity testing passed"; exit criteria include "all critical and major defects resolved".

| Aspect | Alpha | Beta | Gamma (not from GfG) |
|---|---|---|---|
| Performed by | Internal team (developers & QA) | External users / customers | Selected users, final check |
| Place | Developer's site, controlled / simulated | User's site, real world, live data | Real world |
| Purpose | Find and fix major bugs | Usability and real-world feedback | Confirm readiness, almost no changes |
| Stage | Before beta | After alpha, final stage before release | After beta, just before general release |
| Techniques | White box + black box | Mostly black box | Black box |
| Version name | α-version | β-version | — |

- **α-version of software:** the first internal, often unstable build, tested in-house.
- **β-version:** a near-complete build released to a limited group of real users for feedback (e.g. "Beta" apps on Play Store).
- **Pilot testing / field testing** (not from GfG): a new system run under normal operating conditions at a branch office or one location for some months before full rollout — this is the answer for the "branch office … for several months" MCQ.

### Testing levels, in order

```
Unit testing         : tests the SMALLEST piece (one function/method) in isolation
Integration testing    : tests the INTERFACE between two or more already-
                        unit-tested modules once combined
System testing          : tests the WHOLE, complete, integrated system
Acceptance testing        : confirms the system meets the CUSTOMER's needs
                          (this is where alpha/beta testing sit)
```

#### Unit testing vs integration testing (frequent written question)

| Point | Unit testing | Integration testing |
|---|---|---|
| What is tested | One function / method / class alone | Interfaces and data flow between combined modules |
| Goal | Each unit works correctly | Units work correctly **together** |
| Objective / finds | Logic errors inside a unit | **Interface errors** (wrong parameters, data format, call order) |
| Done by | Developers | Developers / testers |
| Technique | Mostly white box | White + black box |
| Needs | Stubs/mocks for missing parts | Stubs and drivers |
| Order | First level | After unit testing |
| Example | Test `calculateInterest()` alone | Test that "Loan" module correctly passes data to "Interest" module |

**Integration approaches (GfG):**

- **Big Bang:** all modules are joined at once and tested together. Simple, but hard to find which module is at fault.
- **Top-down:** high-level modules first; missing lower modules are replaced by **stubs**.
- **Bottom-up:** lowest (fundamental) modules first; **drivers** call them. → answer to "which strategy starts with testing the fundamental components first?"
- **Sandwich (hybrid):** top-down + bottom-up together.

| Helper | Used in | Role |
|---|---|---|
| **Stub** | Top-down | Dummy **called** module (a fake lower module) |
| **Driver** | Bottom-up | Dummy **calling** module (a fake upper module) |

**Example — integration testing of pharmaceutical automation software:** modules could be Inventory, Prescription, Billing and Supplier. Unit-test each first. Then test interfaces: a prescription should reduce stock in Inventory; Billing should read the correct price; an expired batch should be blocked when Prescription calls Inventory; a low stock level should trigger a Supplier order. Use bottom-up (Inventory first) with drivers, or top-down with stubs.

### Functional vs non-functional testing

| Functional (WHAT the system does) | Non-functional (HOW WELL it does it) |
|---|---|
| Unit, integration, system, acceptance | Performance, load, stress, spike, volume, endurance (soak) |
| Smoke, sanity, regression, retesting | Security, usability, reliability, compatibility |
| API, interface testing | Scalability, accessibility, localization |

GfG performance variants:

- **Load testing:** expected user load (e.g. 10,000 users at month-end salary day).
- **Stress testing:** **beyond** normal limits to find the breaking point.
- **Spike testing:** sudden jump/drop in load.
- **Endurance (soak):** normal load for a long time (memory leaks).
- **Volume testing:** a large amount of data.

**Usability testing** (non-functional) checks how easily a real user understands and uses the interface → answer for "how well the user will understand and interact" and "UI easy to use and understand".

### Other named testing types often asked

```
Regression testing  : re-runs EXISTING tests after a change, to confirm
                       nothing that used to work has broken
Smoke testing         : a quick, shallow test that the CORE functions still
                       work after a new build — a "does it even turn on" check
Stress testing          : pushes the system BEYOND normal limits to see
                       where/how it breaks
Usability testing         : checks how easily a REAL USER can understand
                       and operate the interface
Regression vs Smoke     : smoke testing checks the build is stable ENOUGH
                       to test further; regression testing checks nothing
                       broke because of a specific CHANGE
```

- **Sanity testing:** narrow check that one specific change or bug fix works.
- **Retesting:** run the failed test again to confirm the defect is fixed (regression checks the *rest* still works).
- **Smoke testing as integration approach (Pressman, not from GfG):** "an integration testing approach commonly used when software products are being developed … designed as a **pacing mechanism for time-critical projects**, allowing the team to assess the project on a frequent basis." The build is integrated and smoke-tested every day.
- **Exploratory / ad hoc testing:** no pre-written test cases.
- **Penetration testing:** a simulated attack on a network service or application to find security holes before real attackers do (security, non-functional). Steps: plan & scope → reconnaissance → scanning (e.g. Nmap) → exploitation → report.

#### Scenario table (Petrobangla-style "name the testing and functional/non-functional")

| Scenario | Testing | Type |
|---|---|---|
| Developer checks one function `add()` alone | Unit test | Functional |
| After a bug fix, run old test suite again | Regression test | Functional |
| New build: does app open, login, main menu work? | Smoke test | Functional |
| Login module + account module tested together | Integration test | Functional |
| 5,000 users log in at once to check response time | Load test | Non-functional |

### Test plan and test case

```
Test plan  : the overall STRATEGY document — scope, approach, resources,
             schedule for testing the whole system
Test case   : one SPECIFIC scenario — input, execution steps, and the
             expected output for a single situation
```

| Test plan | Test case |
|---|---|
| Whole project, high level | One scenario, low level |
| Written by test manager / QA lead | Written by **testers / QA engineers** |
| Has scope, objectives, schedule, resources, risks, entry/exit criteria | Has ID, precondition, steps, input data, expected result, actual result, pass/fail |

Sample test case:

| ID | Steps | Input | Expected | Result |
|---|---|---|---|---|
| TC_01 | Open login, enter data, click Login | user=abc, pwd=correct | Dashboard opens | Pass |
| TC_02 | Same | user=abc, pwd=wrong | "Invalid password" | Pass |

### Writing code to test a sorting algorithm

```c
#include <stdio.h>

void sort(int a[], int n);   /* the function under test */

int isSorted(int a[], int n) {          /* checks ascending order */
    for (int i = 0; i < n - 1; i++)
        if (a[i] > a[i + 1]) return 0;
    return 1;
}

void test(int a[], int n, const char *name) {
    sort(a, n);
    printf("%s: %s\n", name, isSorted(a, n) ? "PASS" : "FAIL");
}

int main() {
    int t1[] = {5, 3, 8, 1, 2};      test(t1, 5, "random");
    int t2[] = {1, 2, 3, 4};         test(t2, 4, "already sorted");
    int t3[] = {9, 7, 5, 3};         test(t3, 4, "reverse sorted");
    int t4[] = {4, 4, 2, 2};         test(t4, 4, "duplicates");
    int t5[] = {-3, 0, -1, 7};       test(t5, 4, "negatives");
    int t6[] = {42};                 test(t6, 1, "single element");
    int t7[1];                       test(t7, 0, "empty");
    return 0;
}
```

- `isSorted` checks every neighbour pair; one wrong pair → FAIL.
- The cases cover equivalence classes (random, sorted, reverse, duplicates, negatives) and boundaries (n = 0, n = 1).
- A stronger test also checks the output is a **permutation** of the input (same elements, same counts).
- Expected output if `sort` is correct: seven lines ending in `PASS`.

### How to test an ATM (banking / distributed)

- **Functional:** valid card + correct PIN → menu; wrong PIN 3 times → card blocked; withdraw ≤ balance → cash + debit; withdraw > balance → "insufficient funds"; amount not a multiple of 100/500 → reject; daily limit; balance enquiry; mini statement; receipt printing.
- **Boundary values:** withdraw exactly the daily limit, limit + 1, minimum note value.
- **Non-functional:** response time under load, security (PIN encrypted, skimming), usability (language, blind-user audio), reliability (power cut in the middle of a transaction).
- **Distributed system concerns:** network failure after cash is dispensed but before the debit is recorded → transaction must roll back or reconcile (atomicity); two ATMs withdrawing from the same account at the same time (concurrency); bank server timeout; message integrity between ATM ↔ switch ↔ core banking.
- Levels: unit (card reader driver) → integration (ATM ↔ bank server) → system → acceptance (pilot at one branch).

### Verification vs Validation

```
Verification  : "Are we building the product RIGHT?" — checking the
                product matches its SPECIFICATION, at every stage
Validation      : "Are we building the RIGHT product?" — checking the
                final product meets the actual USER's needs
```

| Point | Verification | Validation |
|---|---|---|
| Question | Building the product right? | Building the right product? |
| Type | **Static** (no code run) | **Dynamic** (code is run) |
| Methods | Reviews, walkthroughs, inspections, desk-checking | Testing: unit, integration, system, acceptance |
| When | During each phase | After a build / at the end |
| Target | Documents, design, code | Actual working product |
| Done by | QA team | Testing team, users |

**CMMI level 3** has both **Verification (VER)** and **Validation (VAL)** as process areas. To fulfil them in testing: VER — peer reviews of requirements, design and code, plus checklists and traceability; VAL — run system and acceptance tests in a user-like environment with real scenarios and get customer sign-off.

**Modularity:** dividing software into separate, independent modules with high cohesion and low coupling, so each can be built and tested alone.

### SQA, QC and quality review

| SQA (Quality Assurance) | QC (Quality Control) |
|---|---|
| **Process**-oriented — prevents defects | **Product**-oriented — finds defects |
| Proactive | Reactive |
| Audits, standards, process definition | Testing, inspection, reviews of the product |
| Whole team responsible | Testing team |

**Software Quality Assurance (SQA)** = planned activities that make sure the development process and its products meet quality standards. **Quality attributes** (ISO 9126 / ISO 25010): functionality, reliability, usability, efficiency (performance), maintainability, portability; also security and compatibility.

**As SQA leader while purchasing software**, check: requirement fit, reliability record, security (encryption, access control, audit trail), performance under load, usability, vendor support and SLA, documentation, compliance (e.g. Bangladesh Bank guidelines), integration with existing systems, licence cost and total cost of ownership, upgrade path, references from other banks, source-code escrow.

**Quality review process:** a team reviews a work product (document or code) → a review plan is made → copies are given out → reviewers study it and note problems → a review meeting discusses each problem → actions are recorded → the author fixes them → the chair checks the fixes and signs off.

### Formative vs summative evaluation

- **Formative evaluation (ফরম্যাটিভ মূল্যায়ন):** evaluation done **during** development (or during learning) to give feedback and improve the product while it is still being made — e.g. usability tests on prototypes (not from GfG).
- **Summative evaluation:** done **at the end** to judge the final result — e.g. acceptance test, final exam.

```mermaid
flowchart LR
    U[Unit Testing] --> I[Integration Testing]
    I --> S[System Testing]
    S --> A["Acceptance Testing (Alpha then Beta)"]
```
Testing climbs a ladder from the smallest isolated piece up to the whole system being judged by real users — each level only makes sense once the level below it has already passed.

### Common exam traps & quick MCQ facts

- Integration testing tests the **interface** between modules; its objective is to find **interface errors**.
- BVA and EP are **black-box** techniques; cyclomatic complexity is a **white-box** metric.
- Cyclomatic complexity = number of independent paths = **minimum** number of test cases for basis path testing; V(G) = E − N + 2.
- Alpha = in-house, **simulated / controlled** environment; Beta = real users, **real data, live environment, user's site**.
- Beta testing is the **final stage** before release and is also called **acceptance (user acceptance) testing**.
- **Usability** testing is non-functional; it checks ease of understanding and use.
- Regression = existing features not broken by new changes. Smoke = build stable enough to test.
- Smoke testing is the Pressman "pacing mechanism for time-critical projects" integration approach.
- Bottom-up integration starts with the fundamental (lowest) components and uses **drivers**; top-down uses **stubs**.
- Test cases are written by **testers / QA engineers**.
- Load, stress, performance, security, usability = **non-functional**.
- Verification = static, "product right"; Validation = dynamic, "right product".
- Testing can show the presence of bugs, never their absence (Dijkstra).
- Glass box = clear box = white box; behavioural = black box.
- Branch coverage ⇒ statement coverage (not the reverse).

### How to answer the previous questions

- **Integration testing tests ___ / objective ___:** the interface between modules; to find interface (communication) errors.
- **BVA related to which strategy?** Black-box testing.
- **In-house group, simulated environment / errors studied in simulated user environment:** Alpha testing.
- **How well the user understands and interacts / UI easy to use:** Usability testing (non-functional).
- **Actual data in real environment / user's site / live environment / final stage / also called acceptance:** Beta testing.
- **Which is non-functional?** Pick load / stress / performance / security / usability.
- **Correct definition of bug:** a fault in the program that makes the actual result differ from the expected result.
- **Branch/decision condition coverage test set (A, B):** choose values that make the whole decision both TRUE and FALSE (and each condition both values) — see worked example.
- **Pacing mechanism for time-critical project:** Smoke testing.
- **Input-output check:** Black-box testing.
- **Existing features not affected by new changes:** Regression testing.
- **Starts with fundamental components first:** Bottom-up integration testing.
- **Test case written by:** Testers / QA team.
- **Branch office, several months, normal conditions:** Pilot (field) testing.
- **Cyclomatic complexity used in ___ / paths equal ___ test data:** white-box (basis path) testing; minimum set.
- **Unit vs integration (written):** use the comparison table + one example each.
- **Black box vs white box (very frequent):** definition of both, the comparison table, one example each (login page vs `if` branch test), mention gray box for extra marks.
- **Verification & validation / CMMI L3:** definitions, static vs dynamic table, how to fulfil (reviews vs tests).
- **Alpha vs beta vs gamma / α and β version / how alpha is performed:** comparison table + 5-step alpha process.
- **SQA, its attributes, purchase checklist, QC and quality review:** SQA vs QC table, ISO quality attributes, purchase checklist, review steps.
- **Types of testing + BVA/EP / square root 0–5000:** classification table, then the worked EP and BVA cases above.
- **Effective vs exhaustive / importance of testing:** use the "effective vs exhaustive" section and the benefits list.
- **Unit, smoke, stress, gray-box, beta definitions / scenario table:** one-line definitions + functional/non-functional table.
- **Testing in implementation stage:** unit, integration, regression, smoke, code review, static analysis.
- **Test an ATM / distributed ATM:** functional, boundary, non-functional and distributed-failure cases above.
- **Code to test a sorting algorithm:** write the `isSorted` + test-case program above.
- **Integration testing of pharmaceutical software:** modules + interface checks example above.
- **Formative evaluation:** feedback during development vs summative at the end.
- **Penetration testing:** simulated attack to find security holes; list its steps.
- **Test plan vs test case:** the comparison table + a sample test case.

*Source (GfG): Types of Software Testing, White box Testing - Software Engineering, Cyclomatic Complexity, Boundary Value Analysis vs Equivalence Partitioning, Alpha Testing — https://www.geeksforgeeks.org/software-testing/types-software-testing/, https://www.geeksforgeeks.org/software-testing/software-engineering-white-box-testing/, https://www.geeksforgeeks.org/software-engineering/cyclomatic-complexity/, https://www.geeksforgeeks.org/software-testing/software-testing-boundary-value-analysis-vs-equivalence-partitioning/, https://www.geeksforgeeks.org/software-testing/alpha-testing-software-testing/*

**Previous MCQ questions:**
- **Integration testing is the process of testing the _____ between two software units or modules.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*
- **Which of the following testing strategy is related to the boundary value analysis?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*
- **Objective of integration testing is to find _____** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*
- **______ is a type of software testing where a group of individuals, usually from within the organization, use the software in a simulated or controlled environment to uncover defects.** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 42 (ET: N/A)]*
- **Which of the following testing techniques includes how well the user will understand and interact with the system?** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 42 (ET: N/A)]*
- **______ testing is a testing technique where the actual data verified in the real environment.** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 42 (ET: N/A)]*
- **Which of the below testing is related to Non-functional testing?** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 42 (ET: N/A)]*
- **Which of the following testing is also called Acceptance testing?** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 42 (ET: N/A)]*
- **Which is the correct definition of BUG?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*
- **Which of the following is the appropriate set of test cases, (A, B) when the part of a program shown is tested by decision condition coverage (branch coverage)?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)]*
- **________ is the final stage of the testing process conducted before software release. This is referred as:** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 180 (ET: N/A)]*
- **Software goes through a phase in which errors are verified and studied on simulated user environments. This is referred as-** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*
- **Modified software goes through a phase where it is tested in the user’s site or live environment. This is referred as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)]*
- **________ is an integration testing that is commonly used when software products are being developed. It is designed as a pacing mechanism for time-critical project, allowing the software team to assess its project on a frequent basis.** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 151 (ET: DU)]*
- **কোন Testing দিয়ে Input-Output ঠিক আছে কিনা বুঝা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
- **Testing of software with actual data and in actual environment is known as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)]*
- **A Non-Functional Software testing is done to check if the user interface is easy to use and understand-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)]*
- **The name of the testing which is done to make sure the existing features are not affected by new changes** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)]*
- **Which kind of software testing strategy starts with testing the fundamental components first?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*
- **Test case is written by-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*
- **A branch office, location or other data processing centers, where a newly developed system is used under normal operating conditions for several months, to test it, is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*
- **Cyclomatic complexity is a software metric used in _____** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*
- **Assuming the existence of a start and end nodes for a program graph (PG), the total number of Paths is equivalent to _______ set of test data required to test software.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*

**Previous Written questions:**
- **Explain the difference between Unit Testing and Integration Testing.** [SO IT 25-07-2026]
- **ফরম্যাটিভ মূল্যায়ন (Formative Evaluation) বলতে কী বুঝায়?** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **Explain Verification and Validation in Software Engineering. Discuss black-box testing and white-box testing with examples.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1426 (ET: E-Zone)]*
- **Difference between Alpha tests, Beta test, gamma test in software development.** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 399 (ET: BUET)]*
- **What do you understand about software quality assurance (SQA)? While purchasing a software system for your company, as a SQA team leader what aspects will you look into for a quality software.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 330 (ET: BIBM)]*
- **Match the table:** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 396 (ET: BUET)]*
- **Given scenario of software engineering (Unit test, Regression Test, Smoke Test, Integration testing, Load Testing). Write the name of the testing and whether it is functional? Non-functional or both.** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1456 (ET: BUET)]*
- **(ক) Software Quality Assurance বলতে কী বোঝায়? উহার Attribute গুলো আলোচনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 408 (ET: N/A)]*
- **6.5 Explain the difference between Unit Testing and Integration Testing.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **What is Software testing? Difference between Black box testing and White box testing.** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 507 (ET: N/A)]*
- **Define test plan and Test case.** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 567 (ET: N/A)]*
- **(d) What is the main difference between black box and white box testing?** *[BARC Programmer 04.08.2023 compact it 598 (ET: N/A)], [Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 718 (ET: N/A)], [BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)], [Teletalk Assistant Manager (IT) 2023 compact it 466 (ET: N/A)], [SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)]*
- **Verification and validation are two process areas at CMMI level 3. For both of these areas (a) provide a definition (b) a description of how you can fulfill these areas in your software testing activities.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 444 (ET: BIBM)]*
- **অথবা, (ক) Software testing কী? উহার গুরুত্ব আলোচনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 603 (ET: N/A)]*
- **অথবা, (ক) Black-box এবং White-box testing এর মধ্যে পার্থক্যগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 621 (ET: N/A)]*
- **What is software testing? Discuss effective and exhaustive testing.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 637 (ET: N/A)]*
- **How alpha testing is performed in software development?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 670 (ET: N/A)]*
- **(b) Explain block box testing and white box testing.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 692 (ET: N/A)]*
- **(a) Explain software validation, Verification and Modularity.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 696 (ET: N/A)]*
- **(b) Explain the diference between black-box and White-box testing.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 696 (ET: N/A)]*
- **Software testing কত প্রকার ও কী কী? Testing এর ক্ষেত্রে Boundary Value Analysis (BVA) এবং Equivalence Partitioning কীভাবে কাজ করে?** *[Software Assistant Programmer 13.10.2022 compact it 708 (ET: N/A)]*
- **(খ) Quality Control কাকে বলে? Quality review process কীভাবে কাজ করে?** *[Software Assistant Programmer 13.10.2022 compact it 710 (ET: N/A)]*
- **What is black box testing? Consider a program which computes the square root of an input integer between 0 and 5000. Determine the equivalence class test cases. Determine the test cases using boundary value analysis also.** *[Petrobangla Assistant Manager (IT) 16.09.2022 compact it 713 (ET: BUET)]*
- **Definition of Gray-box testing and Unit testing.** *[EGCB Assistant Engineer (CSE) 2022 compact it 715 (ET: BUET)]*
- **Integration testing of pharmaceutical automation software?** *[BIWTA; Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)]*
- **(ক) Software এর \alpha-version ও \beta-version কি?** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 767 (ET: N/A)]*
- **(গ) Unit testing, Integration testing এবং Beta testing বলতে কি বুঝায়?** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 768 (ET: N/A)]*
- **(i) Black Box testing and White Box testing এর মধ্যে পার্থক্য লিখুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 784 (ET: N/A)]*
- **(a) Distinguish between black box and white box testing. Give examples of both type of testing** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 804 (ET: N/A)]*
- **Software development এ Black Box Testing বলতে কি বুঝায়?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 866 (ET: BUET)]*
- **Briefly describe Unit testing, Smoke testing and Stress testing in software engineering.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 914 (ET: N/A)]*
- **Write different between Alpha and Beta testing.** *[BREB Assistant General Manager (IT) 2021 compact it 933-934 (ET: N/A)]*
- **Testing is an activity that is performed to verify correct behavior of a program. Testing should be conducted in all the stages of program development. Describe different types of tests conducted in the implementation stage.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 980 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **How would you test an ATM in a banking system?** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1052 (ET: BUET)]*
- **Write code to test a sorting algorithm of array?** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1056 (ET: AUST)]*
- **How would you test an ATM in a distributed system?** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1058 (ET: AUST)]*
- **What is Alpha and Beta testing?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 1123 (ET: BREB)]*
- **A program sorts an array of integer. Write down the code that tests the sorting algorithm of written in a program.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1163-1164 (ET: N/A)]*
- **Difference between black box and white box testing.** *[Palli Sanchay Bank Programmer 2018 compact it 1172 (ET: N/A)]*, *[Investment Corporation Bangladesh Assistant Programmer 2017 compact it 1216 (ET: N/A)]*
- **A program sorts an array of integer. Write down the code that tests the sorting algorithm of written** *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1219 (ET: N/A)]*
- **(a) What is penetration testing for a network service? [2 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 332]]*

## Software Design Principles (Coupling & Cohesion) (4, 4)

**Coupling** and **cohesion** are the two core measures of how well a software system is divided into modules — and one of the most consistently tested pairs of terms in this bank.

GfG: "Coupling and Cohesion are two key concepts in software engineering that are used to measure the quality of a software system's design."

**Real-life analogy:** think of a kitchen. *Cohesion* — every drawer holds one kind of thing (all spoons in one drawer = high cohesion; spoons, batteries and socks in one drawer = low cohesion). *Coupling* — how much one cook needs another cook to do his job. If every cook keeps grabbing the other's knife, they are tightly coupled.

### Coupling — between modules

The degree of **interdependence** between two different modules.
```
LOW coupling   : modules are largely INDEPENDENT — changing one rarely
                 breaks another (GOOD)
HIGH coupling    : modules are tightly tangled together — a change in one
                 often breaks others (BAD)
```

Classic textbook phrasing (exam MCQ): coupling is a **qualitative measure** of the **number of connections between a "calling" and a "called" module** and the complexity of those connections. "Degree of interaction between two modules" = **coupling**.

### Types of coupling (best → worst)

| # | Type | What is shared | Example |
|---|---|---|---|
| 1 | **Data coupling** (best) | Only the needed data items, as parameters | `calcBill(units, rate)` |
| 2 | **Stamp coupling** | A whole data structure/record, even if only part is used | Passing the whole `Student` record to print only the name |
| 3 | **Control coupling** | A control flag that decides what the other module does | `process(data, flag)` where `flag` selects the logic; a sort function given a comparison function |
| 4 | **External coupling** | An external format, protocol or device | Two modules both depend on a printer protocol or file format |
| 5 | **Common coupling** | Shared **global** data | Many modules read/write the same global variable |
| 6 | **Content coupling** (worst) | One module changes another's internal data or jumps into its code | Module A modifies a local variable of module B directly |

GfG also lists newer kinds: temporal coupling (must run in a certain order/time), sequential coupling (output of one is input to next), communicational coupling (shared queue/database), functional, data-structured, interaction (methods of one class call another class) and component coupling (a class holds an instance variable of another class).

```
Memory trick for coupling (best -> worst):  D S C E C C
   Data, Stamp, Control, External, Common, Content
   "Don't Send Cats Every Cold Christmas"   (not from GfG)
```

### Cohesion — within a module

How closely the responsibilities **inside one module** are related to each other.
```
HIGH cohesion   : everything in the module works toward ONE single,
                  focused purpose (GOOD)
LOW cohesion      : the module does several unrelated things at once (BAD)
```
- The design goal is always: **low coupling, high cohesion.**

### Types of cohesion (best → worst)

| # | Type | Elements are grouped because... | Example |
|---|---|---|---|
| 1 | **Functional** (best) | They all do one single well-defined task | `computeSquareRoot()` |
| 2 | **Sequential** | Output of one element is input to the next | read → validate → format |
| 3 | **Communicational** | They work on the same input/output data | Update a database record and print the same record |
| 4 | **Procedural** | They follow a fixed order of execution | Calculate GPA, print record, calculate cumulative GPA |
| 5 | **Temporal** | They run at the same time | System initialisation code |
| 6 | **Logical** | Logically similar, but different jobs | Read input from tape, disk and network in one module |
| 7 | **Coincidental** (worst) | No relation at all, just placed together | Print a line and reverse a string in the same module |

GfG also mentions *informational* cohesion (grouped around one data structure) and *layer* cohesion (grouped by abstraction level).

```
Memory trick for cohesion (best -> worst):  F S C P T L C
   Functional, Sequential, Communicational, Procedural,
   Temporal, Logical, Coincidental          (not from GfG)
```

| Point | Coupling | Cohesion |
|---|---|---|
| Measures | Dependency BETWEEN modules | Focus WITHIN one module |
| Ideal | Low | High |
| High value means | Fragile, hard to change | (n/a — high is bad here) |
| Low value means | (n/a — low is bad here) | Unfocused, doing too much |

### Code example — high vs low coupling (Java-like, not from GfG)

```java
// HIGH (common) coupling: both classes use a global variable
class Globals { static double rate; }
class Billing { double bill(int units) { return units * Globals.rate; } }

// LOW (data) coupling: only the needed values are passed
class Billing2 { double bill(int units, double rate) { return units * rate; } }
```
- In the first version, if any module changes `Globals.rate`, `Billing` silently changes too.
- In the second version, `Billing2` depends only on its parameters, so it is easy to test: `bill(10, 5.0)` returns `50.0`.

### Worked example — maximum cohesion calculation

```
A class has 10 methods. For MAXIMUM cohesion, every method should be
connected to every other method:

Connections = n(n-1)/2 = 10 x 9 / 2 = 45
```

Second example: a class with 6 methods → 6 × 5 / 2 = **15** connections for maximum cohesion.

### Advantages of low coupling and high cohesion

| Low coupling gives | High cohesion gives |
|---|---|
| Better maintainability (change one module without breaking others) | Better readability (one clear purpose) |
| More modularity and reuse; modules tested in isolation | Better error isolation |
| Better scalability (add/remove modules easily) | Higher reliability |

**Disadvantages of high coupling:** more complexity, less flexibility, less modularity and reuse.
**Disadvantages of low cohesion:** code duplication, modules with no clear purpose, hard to understand.

### Modularization

Breaking a system into separate, independent **modules**, each handling one well-defined responsibility.
```
Benefits: easier to understand, easier to test in isolation, easier to
reuse, allows PARALLEL development by different people/teams
```

GfG's advantages of modularization in more detail:
1. **Understandability and maintainability** — each module is small and clear.
2. **Reduced complexity** — a big problem becomes small sub-problems solved independently.
3. **Independent development and testing** — errors do not spread from one module to the whole system.
4. **Easy debugging** — look at one module instead of millions of lines.
5. **Reusability** — reuse a module in another program.
6. **Team collaboration** — fewer collisions when many people work in parallel.
7. **Scalability** — add a feature by adding a new module.

Good modular design = **low coupling + high cohesion + clear interfaces**.

### Software interfaces and interface errors

A module talks to another module through its **interface**. Common interface types (Sommerville classification, not from GfG):

| Interface type | How modules communicate |
|---|---|
| Parameter interface | Data or function references are passed as parameters |
| Shared-memory interface | A block of memory is shared by modules |
| Procedural interface | A module offers a set of procedures that others call (e.g. an API, object methods) |
| Message-passing interface | One module sends a message and receives a reply (client–server, OOP) |

Interface error classes (not from GfG):
- **Interface misuse** — calling a module wrongly, e.g. wrong parameter type or order, wrong number of parameters.
- **Interface misunderstanding** — the caller assumes wrong behaviour, e.g. calling binary search on an unsorted array.
- **Timing errors** — producer and consumer run at different speeds in shared-memory or message-passing systems, so out-of-date data is used.

GfG notes that interface defects also appear as mismatches with databases, APIs or the operating system, and that **interface testing** checks that components communicate and exchange data correctly.

### Software quality metrics — ISO 9126

A widely referenced standard listing six software quality characteristics:
```
Functionality      : does it do what it's supposed to?
Reliability          : does it keep working without failing?
Usability              : is it easy to learn and use?
Efficiency                : does it use resources (time, memory) well?
Maintainability             : how easy is it to fix or change?
Portability                   : how easily can it move to another environment?
```

| Characteristic | Sub-characteristics (GfG) |
|---|---|
| Functionality | Suitability, accuracy, interoperability, security, compliance |
| Reliability | Maturity, fault tolerance, recoverability |
| Usability | Understandability, learnability, operability, attractiveness |
| Efficiency | Time behaviour, resource utilisation |
| Maintainability | Analysability, changeability, stability, testability |
| Portability | Adaptability, installability, co-existence, replaceability |

- ISO 9126 has four parts: quality model, external metrics, internal metrics, quality-in-use metrics.
- Quality-in-use: effectiveness, productivity, safety, satisfaction.
- It was replaced by **ISO/IEC 25010:2011**, which adds security and compatibility as main characteristics.
- Memory trick: **FRUEMP** (Functionality, Reliability, Usability, Efficiency, Maintainability, Portability) (not from GfG).

### Cyclomatic complexity

A **white-box testing metric** counting the number of independent paths through a program's code — a higher number means more paths to test, and usually a harder-to-maintain function.

- Formula (McCabe): **V(G) = E − N + 2P** (E = edges, N = nodes, P = connected components), or **V(G) = number of decision points + 1** (not from GfG).
- Example: a function with 2 `if` statements → V(G) = 3 independent paths.

```mermaid
flowchart LR
    subgraph good ["High Cohesion, Low Coupling (GOOD)"]
    M1["Module A - one clear job"] -.->|"loose"| M2["Module B - one clear job"]
    end
```
Good design keeps every module focused on doing one thing well internally, while keeping the connections between different modules as thin and simple as possible.

### Common exam traps & quick MCQ facts

- Good design = **low coupling, high cohesion** (never the reverse).
- Degree of interaction/interdependence **between** modules = coupling; strength **within** a module = cohesion.
- "Number of connections between calling and called module" = **coupling**.
- Best coupling = **data**; worst = **content**.
- Best cohesion = **functional**; worst = **coincidental**.
- Shared global variable = **common** coupling; passing a flag = **control** coupling; passing a whole record = **stamp** coupling.
- Things done at start-up together = **temporal** cohesion.
- Max connections among n methods = **n(n−1)/2** (10 methods → 45).
- ISO 9126 has **6** characteristics: functionality, reliability, usability, efficiency, maintainability, portability.
- Fault tolerance and recoverability belong to **reliability**; testability belongs to **maintainability**.
- ISO 9126 → replaced by **ISO/IEC 25010**.
- Cyclomatic complexity is a **white-box** metric.

### How to answer the previous questions

- **10 methods, maximal cohesion:** 10 × 9 / 2 = **45** connections.
- **Degree of interaction between two modules:** **coupling**.
- **Qualitative measure of connections between calling and called module:** **coupling**.
- **ISO 9126 quality factors:** functionality, reliability, usability, efficiency, maintainability, portability.
- **Concepts of coupling and cohesion with example:** definitions + the two type tables + the Java code example + "low coupling, high cohesion" goal.
- **Software design table matching:** match each term with its one-line meaning from the coupling/cohesion type tables (e.g. global data ↔ common coupling, flag ↔ control coupling, single task ↔ functional cohesion).
- **Modularization কী ও সুবিধা:** definition + the 7 advantages list.
- **Software interface কত প্রকার ও interfacing error:** four interface types (parameter, shared memory, procedural, message passing) and three error classes (misuse, misunderstanding, timing).

*Source (GfG): Coupling and Cohesion - Software Engineering, Module Coupling and Its Types, Modularity and its Properties, ISO/IEC 9126 in Software Engineering, Types of Software Testing — https://www.geeksforgeeks.org/software-engineering/software-engineering-coupling-and-cohesion/, https://www.geeksforgeeks.org/module-coupling-and-its-types/, https://www.geeksforgeeks.org/software-engineering/modularity-and-its-properties/, https://www.geeksforgeeks.org/software-engineering/iso-iec-9126-in-software-engineering/, https://www.geeksforgeeks.org/software-testing/types-software-testing/. Interface types/error classes, memory tricks, the Java example and the cyclomatic formula are (not from GfG).*

**Previous MCQ questions:**
- **In a class definition with 10 methods, to make the class maximally cohesive number ofconnections required among the methods are-** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*
- **The degree of interaction between two modules is known as-** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
- **________ is qualitative measure that refers to the number of connections between a ‘calling’ and a ‘called’ module and the complexity of these connections.** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)]*
- **ISO 9126 quality factors consist of –** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)]*

**Previous Written questions:**
- **Write concepts of Coupling and Cohesion with Example?** *[Bangladesh Satellite Company Limited Assistant Engineer (CSE) 23.08.2025 compact it 1431 (ET: BUET)]*
- **Software design table matching.......** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 418 (ET: BUET)]*
- **(ক) Modularization কী? উহার সুবিধা সম্পর্কে লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 602 (ET: N/A)]*
- **(খ) Software interface কত প্রকার ও কী কী? Interfacing এর ক্ষেত্রে কী কী error পাওয়া যেতে পারে?** *[Software Assistant Programmer 13.10.2022 compact it 710 (ET: N/A)]*

## UML Diagrams (Class, Use Case, Sequence) (0, 14)

**UML (Unified Modeling Language)** diagrams are the standard visual notation for planning a software system's structure and behaviour before (or while) coding it.

GfG: "UML is a **standardized visual modeling language** used to visualize, design, and communicate the structure and behavior of a software system." It is **not a programming language**. It was created by the "three amigos" **Grady Booch, James Rumbaugh and Ivar Jacobson** (1990s, not from GfG), adopted by the **OMG** in 1997 and approved by **ISO in 2005**.

**Why UML (GfG):** simplifies complex systems, improves communication between developers and stakeholders, supports planning before coding, gives documentation for maintenance.

**Analogy:** UML is to software what a building plan is to a house — everyone (owner, engineer, mason) reads the same symbols.

### The 14 UML diagrams (two families)

Original UML had **9** diagrams; UML 2.x has **13**, and UML 2.5 lists **14** (7 structural + 7 behavioral).

| Structural (STATIC — what the system *is*) | Behavioral (DYNAMIC — what the system *does*) |
|---|---|
| **Class diagram** — classes, attributes, methods, relationships (most used) | **Use case diagram** — actors and system functions |
| **Object diagram** — instances at one moment | **Sequence diagram** — messages in time order |
| **Component diagram** — replaceable parts and dependencies | **Activity diagram** — workflow, like a flowchart, supports parallel flow |
| **Deployment diagram** — hardware nodes and where software runs | **State machine diagram** — states and transitions of one object |
| **Package diagram** — groups of elements | **Communication diagram** — messages, free layout, numbered |
| **Composite structure diagram** — internal parts of a class | **Interaction overview diagram** — high-level flow of interactions |
| Profile diagram (UML 2.5) | **Timing diagram** — state changes on a time axis |

Sequence, communication, interaction-overview and timing diagrams are together called **interaction diagrams**.

### Class diagram

Shows the system's **classes**, their **attributes**, **methods**, and the **relationships** between them.
```
+-------------------+
|     Customer       |
+-------------------+
| - name: String      |
| - email: String      |
+-------------------+
| + placeOrder(): void  |
+-------------------+
```

**Class box (GfG):** 3 compartments — **name** (top, bold, centred), **attributes** (middle), **methods/operations** (bottom). An abstract class name is written in *italics* or with `<<abstract>>`; an interface uses `<<interface>>`.

**Visibility symbols:**

| Symbol | Meaning | Who can access |
|---|---|---|
| `+` | Public | Everyone |
| `-` | Private | Only the class itself |
| `#` | Protected | The class and its subclasses |
| `~` | Package (default) | Classes in the same package |

Attribute format: `visibility name : type = default` e.g. `- balance : double = 0`. Method format: `visibility name(param : type) : returnType` e.g. `+ withdraw(amount : double) : boolean`. Static members are **underlined**.

**Multiplicity** (how many objects take part):

| Notation | Meaning |
|---|---|
| `1` | Exactly one |
| `0..1` | Zero or one |
| `*` or `0..*` | Zero or many |
| `1..*` | One or many |
| `2..5` | Between 2 and 5 |

```
Association   : a general connection (a solid line) between two classes
Inheritance    : "is-a" — a hollow-triangle arrow pointing to the parent
Aggregation     : "has-a", parts CAN exist independently (hollow diamond)
Composition      : "has-a", parts CANNOT exist without the whole (filled diamond)
```

### Types of relationships in UML (written favourite)

| Relationship | Symbol | Meaning | Example |
|---|---|---|---|
| **Association** | Solid line `———` | Objects know / use each other | Teacher — Student |
| **Directed association** | Solid line with open arrow `——>` | One-way navigation | Order → Customer |
| **Aggregation** | Hollow diamond at the whole `<>——` | Weak "has-a"; part can live alone | Department ◇— Teacher |
| **Composition** | Filled diamond at the whole `<#>——` | Strong "has-a"; part dies with the whole | House ◆— Room |
| **Generalization (inheritance)** | Solid line + hollow triangle to parent `——▷` | "is-a" | SavingsAccount ▷ Account |
| **Realization** | **Dashed** line + hollow triangle `- - ▷` | Class implements an interface | CardPayment ⇢ Payable |
| **Dependency** | **Dashed** line + open arrow `- - >` | Temporary "uses" (parameter, local variable) | ReportPrinter ⇢ Printer |

**Aggregation vs composition — test question:** "If the whole is deleted, do the parts die too?" Yes → composition (filled). No → aggregation (hollow).

**Use-case diagram relationships** (also "relationships used in UML"): association, **`<<include>>`**, **`<<extend>>`**, generalization (see below).

#### How to draw a class diagram (steps)

1. Read the story and underline **nouns** → candidate classes and attributes.
2. Underline **verbs** → methods and associations.
3. Find "is a kind of" → generalization; "consists of / has" → aggregation or composition.
4. Add multiplicities from words like "one", "many", "exactly one".
5. Add visibility (`-` attributes, `+` methods).

### Worked class diagrams from previous questions

#### (a) Car fleet — "multiple cars, one car belongs to exactly one fleet"

```
"A car fleet contains multiple cars; each car belongs to exactly one fleet."

CarFleet "1" o-- "many" Car        (a COMPOSITION/aggregation relationship,
                                     with multiplicities 1-to-many)
```

```
+-----------+ 1          1..* +---------+
| CarFleet  |<>---------------|   Car   |
+-----------+                 +---------+
| - name    |                 | - regNo |
+-----------+                 | - model |
| + addCar()|                 +---------+
+-----------+
```

Exact answer: **aggregation** (hollow diamond on CarFleet) with multiplicity **1** on the fleet side and **1..\*** (or \*) on the car side — a car can exist without the fleet (it can be sold). If the question insists the car cannot exist outside a fleet, draw composition.

#### (b) E-commerce: Customer, Order, Payment (Credit Card, Mobile Banking / card or cash)

```mermaid
classDiagram
    class Customer {
        -int customerId
        -String name
        -String email
        +browseProducts()
        +placeOrder() Order
    }
    class Product {
        -int productId
        -String name
        -double price
        +getDetails()
    }
    class Order {
        -int orderId
        -Date date
        -double total
        +addItem(Product p)
        +calculateTotal() double
    }
    class Payment {
        <<abstract>>
        -double amount
        +pay()* boolean
    }
    class CreditCardPayment {
        -String cardNo
        -String expiry
        +pay() boolean
    }
    class MobileBankingPayment {
        -String walletNo
        -String provider
        +pay() boolean
    }
    class CashPayment {
        +pay() boolean
    }
    Customer "1" --> "0..*" Order : places
    Order "1" --> "1..*" Product : contains
    Order "1" --> "1" Payment : paid by
    Payment <|-- CreditCardPayment
    Payment <|-- MobileBankingPayment
    Payment <|-- CashPayment
```

- **Association:** Customer places Orders (1 to many); Order contains Products.
- **Inheritance:** CreditCardPayment, MobileBankingPayment and CashPayment are kinds of Payment.

#### (c) Library management class diagram

```mermaid
classDiagram
    class Library {
        -String name
        +addBook()
        +searchBook()
    }
    class Book {
        -String isbn
        -String title
        -String author
        -bool available
    }
    class Member {
        -int memberId
        -String name
        +borrow()
        +returnBook()
    }
    class Student
    class Teacher
    class Librarian {
        -int staffId
        +issueBook()
        +collectFine()
    }
    class Loan {
        -Date issueDate
        -Date dueDate
        -double fine
        +calcFine()
    }
    Library "1" o-- "*" Book
    Library "1" o-- "*" Member
    Member <|-- Student
    Member <|-- Teacher
    Member "1" -- "0..*" Loan
    Loan "*" --> "1" Book
    Librarian "1" -- "*" Loan : manages
```

#### (d) Token-ring LAN (Bangladesh Bank 2023)

Nouns → Node (name, next), Workstation, Server, Printer, Packet (originator, destination, content), LAN. "Workstations originate; servers and printers receive" → generalization from Node. "Refers to its next node" → self-association on Node. "LAN is a circular configuration of nodes" → LAN aggregates Nodes.

```mermaid
classDiagram
    class LAN {
        +sendPacket(Packet p)
    }
    class Node {
        -String name
        +accept(Packet p)
        +send(Packet p)
    }
    class Workstation {
        +originate(Packet p)
    }
    class Server {
        +receive(Packet p)
    }
    class Printer {
        +print(Packet p)
    }
    class Packet {
        -Workstation originator
        -Node destination
        -String content
    }
    LAN "1" o-- "2..*" Node : circular
    Node "1" --> "1" Node : nextNode
    Node <|-- Workstation
    Node <|-- Server
    Node <|-- Printer
    Workstation "1" --> "*" Packet : originates
    Packet "*" --> "1" Node : destination
```

### Use case diagram

Shows how **actors** (users or external systems) interact with the system's **functions** (use cases) — a high-level view of *what* the system does, not *how*.
```
   (Customer) ---- ( Place Order )
   (Customer) ---- ( Track Order )
   (Bank Admin) ---- ( Approve Refund )
```
- An **actor** can be a person, another system, or a device — anything *outside* the system that interacts with it.

**Notation (GfG):**

| Element | Drawn as | Meaning |
|---|---|---|
| **Actor** | Stick figure, outside the box | External user/system/device; **primary** actor (left) starts the use case, **secondary** actor (right, e.g. Bank server) helps |
| **Use case** | **Oval (ellipse)** with a verb phrase | One function, e.g. "Withdraw Cash" |
| **System boundary** | Rectangle around the use cases | Scope of the system |
| **Association** | Solid line actor — use case | Actor takes part |
| **`<<include>>`** | Dashed arrow from base **to** included case | **Always** performed (mandatory), e.g. Withdraw includes Verify PIN |
| **`<<extend>>`** | Dashed arrow from extending case **to** base | **Optional / conditional**, e.g. Print Receipt extends Withdraw |
| **Generalization** | Solid line + hollow triangle | Specialised actor / use case, e.g. Pay by Card is a Make Payment |

**Include vs extend:** include = "always, reuse a common step"; extend = "sometimes, under a condition". Arrow direction: include points to the **included** case; extend points to the **base** case.

**Steps to draw:** identify actors → list goals of each actor as use cases → draw boundary → connect with associations → factor out common steps with include and optional ones with extend.

#### (e) ATM use case diagram (+ withdraw-money use cases)

```
                +-------------------- ATM System --------------------+
                |                                                    |
   Customer ----|---- (Insert Card)                                  |
     O          |---- (Withdraw Cash) ---<<include>>--> (Verify PIN) |
    /|\  -------|---- (Check Balance) ---<<include>>--> (Verify PIN) |---- Bank Server
    / \         |---- (Transfer Funds) --<<include>>--> (Verify PIN) |       O
                |---- (Change PIN)                                   |      /|\
                |    (Print Receipt) --<<extend>>--> (Withdraw Cash) |      / \
   Technician --|---- (Refill Cash)                                  |
                |---- (Maintenance)                                  |
                +----------------------------------------------------+
```

**Use cases of "withdraw money with ATM card"** (written as a numbered flow):

1. Customer inserts card; system reads card.
2. System asks for PIN; customer enters PIN (**include: Verify PIN**; 3 wrong tries → card retained).
3. Customer chooses "Withdraw" and enters the amount.
4. System checks balance and daily limit with the bank server (**include: Check Balance**).
5. System debits the account and dispenses cash.
6. Optionally prints a receipt (**extend: Print Receipt**).
7. System returns card; transaction ends.
Alternate flows: insufficient balance, ATM out of cash, network failure (roll back).

#### (f) Online banking — two actors: Customer and Bank Admin

```
              +---------------- Online Banking System ----------------+
  Customer ---|-- (Login) <------<<include>>------ (View Balance)     |
              |-- (View Balance)                                      |
              |-- (Transfer Funds) --<<include>>--> (Login)           |
              |      (Verify OTP) --<<extend>>--> (Transfer Funds)    |
              |-- (Pay Bills)                                         |
              |-- (Download Statement)                                |
  Bank Admin -|-- (Manage Customer Accounts)                          |
              |-- (Approve / Block Account)                           |
              |-- (Generate Reports)                                  |
              |-- (Login)                                             |
              +-------------------------------------------------------+
```

#### (g) Buy a product (Combined Bank 2024)

Actors: **Customer** (primary), **Credit-card / Payment Gateway** (secondary), **Email system** (secondary).

```
              +----------------- Online Shop -----------------+
  Customer ---|-- (Browse Catalog)                            |
              |-- (Select Items / Add to Cart)                |
              |-- (Checkout) --<<include>>--> (Fill Shipping Info)
              |        |---<<include>>--> (View Full Pricing) |
              |        |---<<include>>--> (Enter Credit Card Info) ---- Payment Gateway
              |        |---<<include>>--> (Authorize Purchase)|
              |        |---<<include>>--> (Confirm Sale)      |
              |        '---<<include>>--> (Send Confirmation Email) --- Email System
              +-----------------------------------------------+
```

#### (h) Library use case (লাইব্রেরি ব্যবস্থাপনা)

Actors: Member/Student, Librarian, (secondary) Email/SMS system. Use cases: Search Book, Reserve Book, Borrow Book (include Check Availability), Return Book (extend Pay Fine if late), Renew Book, Add/Remove Book (Librarian), Register Member (Librarian), Issue Book (Librarian), Send Due Reminder (system).

#### (i) Visitor login with username/password (high level)

```
   Visitor ---- (Login) ---<<include>>--> (Validate Username & Password)
                   ^
                   '---<<extend>>--- (Forgot Password / Reset)
                   '---<<extend>>--- (Show Error Message)   [invalid credentials]
```

### Sequence diagram

Shows how objects **communicate over time**, focused on the exact **order** of messages exchanged to complete one task.
```
Customer -> LoginPage : enter credentials
LoginPage -> AuthService : verify(username, password)
AuthService -> Database : check credentials
Database --> AuthService : result
AuthService --> LoginPage : success/failure
LoginPage --> Customer : show result
```
- Read top to bottom (time flows downward) and left to right (each object gets its own vertical "lifeline").

**Notation (GfG):**

| Element | Drawn as |
|---|---|
| **Actor** | Stick figure |
| **Lifeline** | Box with name at top + vertical **dashed** line |
| **Activation bar** | Thin rectangle on the lifeline while the object is busy |
| **Synchronous message** | Solid line, **filled** arrowhead — sender waits |
| **Asynchronous message** | Solid line, **open** arrowhead — sender does not wait |
| **Reply / return** | **Dotted** line, open arrowhead |
| **Self message** | U-shaped arrow back to the same lifeline |
| **Create message** | Dotted arrow labelled `<<create>>` to a new object |
| **Delete message** | Arrow ending in an **X** on the lifeline |
| **Found / lost message** | From an unknown source / to an unknown receiver |
| **Guard** | `[condition]`, e.g. `[balance > 0]` before withdraw |
| **Fragments** | `alt` (if-else), `opt` (if), `loop` (repeat), `par` (parallel) — not from GfG |

#### (j) Typical web-based login sequence diagram

```mermaid
sequenceDiagram
    actor U as User
    participant B as Browser (LoginPage)
    participant S as Web Server / Controller
    participant A as AuthService
    participant D as Database
    U->>B: enter username + password, click Login
    B->>S: POST /login (username, password)
    S->>A: authenticate(username, password)
    A->>D: SELECT password_hash WHERE username = ?
    D-->>A: hash (or no row)
    A->>A: compare hash
    alt credentials valid
        A-->>S: success
        S->>S: create session / token
        S-->>B: 302 redirect to /dashboard + session cookie
        B-->>U: show dashboard
    else invalid
        A-->>S: failure
        S-->>B: 401 "Invalid username or password"
        B-->>U: show error
    end
```

### Activity and state diagrams (short — often asked as "other UML diagrams")

- **Activity diagram:** like a flowchart — start (filled circle), actions (rounded boxes), decisions (diamond), **fork/join bars** for parallel actions, end (bull's-eye). Use for business workflows.
- **State machine diagram:** states of **one object** and the events that move it, e.g. ATM: Idle → CardInserted → PINVerified → Transaction → Idle.

| Diagram | Shows | Best for |
|---|---|---|
| Class | Static structure — classes, attributes, relationships | System design |
| Use Case | What the system does, from the user's view | Requirements/scope |
| Sequence | The order objects exchange messages | Detailed interaction logic |
| Activity | Flow of activities, parallel work | Business process |
| State | Life of one object | Reactive objects (ATM, order status) |
| Deployment | Hardware nodes, where software runs | Infrastructure |

**Sequence vs communication diagram:** both show messages; sequence stresses **time order** (vertical), communication stresses **links between objects** (messages numbered 1, 1.1, 2…).

### UML of the composite design pattern

```mermaid
classDiagram
    class Component {
        <<interface>>
        +operation()
    }
    class Leaf {
        +operation()
    }
    class Composite {
        -List~Component~ children
        +add(Component c)
        +remove(Component c)
        +operation()
    }
    Component <|.. Leaf
    Component <|.. Composite
    Composite o-- "0..*" Component : children
```

The Composite holds a list of Components (aggregation) and is itself a Component, so trees of any depth can be built (e.g. Folder contains Files and Folders).

```mermaid
flowchart LR
    A[Class Diagram - structure] --> B[Use Case Diagram - scope]
    B --> C[Sequence Diagram - detailed behaviour]
```
A typical design flow moves from the big picture (what the system must do) down to the fine detail (exactly how objects talk to each other to do it).

### Advantages of UML

- Common language for developers, analysts and clients.
- Finds design errors before coding (cheaper).
- Good documentation for maintenance.
- Tool support (StarUML, Visual Paradigm, Lucidchart, draw.io) and code generation.
**Limitations:** diagrams get large and go out of date; too much detail wastes time (not from GfG).

### Common exam traps & quick MCQ facts

- UML = **Unified Modeling Language**; a **modelling**, not programming, language; managed by **OMG**.
- Creators: Booch, Rumbaugh, Jacobson ("three amigos").
- UML 2.5: **14 diagrams** — 7 structural + 7 behavioral (older counts: 9, then 13).
- Use case diagram is **behavioral**; class, object, component, deployment, package are **structural**.
- Use case = **oval**; actor = **stick figure**; boundary = rectangle.
- `<<include>>` = mandatory; `<<extend>>` = optional/conditional.
- Inheritance = solid line + **hollow triangle**; realization = **dashed** line + hollow triangle.
- Aggregation = **hollow** diamond (weak); composition = **filled** diamond (strong, lifetime bound).
- Dependency = dashed arrow.
- Visibility: `+` public, `-` private, `#` protected, `~` package.
- Sequence diagram: time flows **down**; synchronous = filled arrowhead, reply = dashed line.
- Diagram showing hardware nodes → **deployment**; diagram showing states of an object → **state machine**.

### How to answer the previous questions

- **E-commerce class diagram with inheritance + association / card or cash:** diagram (b) — Customer, Order, Product, abstract Payment with CreditCard / MobileBanking / Cash subclasses; label associations and multiplicities.
- **Online banking use case with Customer and Bank Admin:** diagram (f).
- **Buy-a-product description → use case:** diagram (g); mark include for the mandatory checkout steps.
- **Library management class diagram / use case:** diagrams (c) and (h).
- **Token-ring LAN class diagram:** diagram (d) — Node generalization, self-association "next", Packet with originator/destination.
- **Car fleet:** diagram (a) — aggregation, 1 to 1..\*.
- **Web login sequence diagram:** diagram (j) with alt for valid/invalid.
- **Types of relationships in UML:** the 7-row relationship table + include/extend.
- **Use case diagram for ATM / use cases of withdrawing money:** diagram (e) and the 7-step flow with alternate flows.
- **UML of composite pattern:** Component/Leaf/Composite diagram above.
- **Visitor login use case:** diagram (i).

*Source (GfG): Use Case Diagram - Unified Modeling Language (UML), Sequence Diagrams - Unified Modeling Language (UML), UML Class Diagram, Unified Modeling Language (UML) Introduction — https://www.geeksforgeeks.org/system-design/use-case-diagram/, https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-sequence-diagrams/, https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-class-diagrams/, https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-introduction/*

**Previous Written questions:**
- **An e-commerce platform has Customers, Orders, and Payment methods (Credit Card, Mobile Banking). Draw a Class Diagram showing attributes, methods, and relationships (inheritance, association). [SO IT 25-07-2026]**
- **Draw a Use Case Diagram for an Online Banking System with two actors: Customer and Bank Admin.**
- **Draw a class diagram for an E-commerce website where customer can view different products, can pay either by card or cash.** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 401 (ET: BUET)]*
- **Consider the following buy a product description. Customer browses catalog, selects items to buy and then goes to check out. Customer fills in shipping information (address, receive time). System presents full pricing information and customer fills in credit card information. System authorizes purchase, confirms sale and sends confirming email to customer. Draw a use case diagram for the above system.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 424 (ET: BIBM)]*
- **Library management class diagram:** *[BGDCL Assistant Manager (CSE) 15.03.2024 compact it 380 (ET: BUET)]*
- **Draw A class diagram. A token-ring based local area network (LAN) is a network consisting of nodes in which network packets are sent around. Every node has a unique name within the network, and refers to its next node. Different kinds of nodes exist: Workstations are originators of messages; servers and printers are network nodes that can receive messages. Packets contain an originator a destination and content, and are sent around on a network. A LAN is a circular configuration of nodes.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 438 (ET: BIBM)]*
- **(খ) একটি লাইব্রেরি ব্যবস্থাপনা সিস্টেম এর জন্যে Use Case Diagram অঙ্কন করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 621 (ET: N/A)]*
- **How do you model the following situation with a UML class diagram the car fleet of a car rental contains multiple cars, one car belongs to exactly one car fleet.** *[BIWTA; Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)]*
- **(ক) Typical web-based login system এর জন্য sequence diagram আঁকুন।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 778 (ET: N/A)]*
- **(c) Explain different type of relationships that are used in a UML diagram.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1134-1136 (ET: N/A)]*
- **Write down the use case diagram for ATM.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162-1163 (ET: N/A)]*
- **Draw UML diagram of composite design pattern.** *[BPDB Assistant Engineer (CSE) 2018 compact it 1215 (ET: N/A)]*
- **Write the use cases of withdrawing money for ATM card.** *[Agrani Bank Ltd. Officer (ICT) 2017 compact it 1223-1224 (ET: N/A)]*
- **Draw a high level use case diagram: Use case diagram for a visitor who want to login a page by using username password.** *[DESCO Assistant Engineer (CSE) 2016 compact it 1268 (ET: N/A)]*

## Data Flow Diagrams (DFD) (1, 2)

A **Data Flow Diagram (DFD)** shows how data **moves** through a system — between external sources, internal processes, and storage — without describing the exact timing or control logic.

GfG: "A Data Flow Diagram (DFD) is a graphical tool used to represent how data moves through a system." It shows inputs, outputs, data stores and the processes that transform data, and it is easy for both technical and non-technical people to read. A DFD focuses on **what** the system does with data, not **how** it is implemented.

**Real-life analogy:** a map of a post office — letters (data) come in from customers (external entities), are sorted (processes), kept in bins (data stores) and delivered out. The map does not say at what time each step happens; it only shows where letters go.

**Full form:** DFD = **Data Flow Diagram**. It is a tool of **structured analysis** (introduced by Larry Constantine / Yourdon and DeMarco — not from GfG).

### DFD symbols

```
[ External Entity ]   : rectangle — a source or destination of data
                        OUTSIDE the system (a person, another system)

( Process )              : circle/rounded rectangle — TRANSFORMS incoming
                        data into outgoing data

  ----->                   : arrow — the DIRECTION data FLOWS

=====                       : two parallel lines — a DATA STORE (a file,
                            a database table, a folder of documents)
```

| Component | Yourdon–DeMarco symbol | Gane–Sarson symbol (not from GfG) | Purpose | Naming rule |
|---|---|---|---|---|
| Process | Circle (bubble) | Rounded rectangle | Turns input data into output data | Verb phrase: "Verify Login" |
| Data flow | Arrow | Arrow | Moves data between elements | Noun: "Deposit slip" |
| Data store | Two parallel lines | Open-ended rectangle | Keeps data for later use | Noun: "Account DB" |
| External entity (terminator) | Rectangle | Shaded square | Outside source/sink | Noun: "Customer" |

### Rules of drawing a DFD

**Allowed flows (GfG):** entity → process, process → entity, process ↔ data store, process → process.

**Not allowed:**
- entity → entity directly (it is outside the system),
- entity → data store directly (data must pass through a process),
- data store → data store directly.

Other rules (not from GfG):
- Every process must have at least one input **and** one output (no "black hole" with only inputs, no "miracle" with only outputs).
- Each process gets a number (1, 2, 3 … then 1.1, 1.2 at the next level).
- **Balancing:** the inputs/outputs of a child diagram must match the parent process.

### DFD levels — increasing detail

```
Level 0 (Context Diagram) : the WHOLE system shown as ONE single process,
     with only its external entities and the data flowing in/out — the
     highest possible overview
Level 1                     : breaks that one process into its main
     SUB-PROCESSES
Level 2 and deeper             : breaks each Level-1 process down further,
     as much detail as needed
```

GfG example — payment system:
- **Level 0:** "Payment System" as one bubble, customer and bank outside.
- **Level 1:** payment processing, invoice generation, confirmation.
- **Level 2:** payment processing → payment verification, funds deduction, transaction completion.
- **Level 3:** the most detailed, with input/output of each step — used only for very complex systems.

Another GfG example — railway reservation: Level 0 = whole system; Level 1 = Search Train, Book Ticket; Level 2 = Verify Availability, Calculate Fare.

### Types of DFD

| Type | Shows | Example |
|---|---|---|
| **Logical DFD** | Business processes and data movement, no technology | "Check balance", "Record deposit" |
| **Physical DFD** | Actual implementation — hardware, software, files, databases, people | "Teller enters slip in CBS terminal; saved in Oracle table" |

### Worked example — opening a bank account

```
[Applicant] --form--> (Fill Application) --form--> (Manager Approves)
     --approved form--> (Open Account) --record--> ===Account Database===

[Applicant] --deposit--> (Process Deposit) --update--> ===Account Database===
     --activation--> (Activate Account)
```
This traces exactly how data (the form, the approval, the deposit) flows between the applicant, the processes, and the stored account record.

**Level 0 (context) for the same system:**
```
              application form, deposit
[Customer] ----------------------------->  ( 0  Bank Account System )
[Customer] <-----------------------------    account number, receipt
[Manager ] ---- signature/approval ----->  ( 0  Bank Account System )
```

**Level 1 as a mermaid diagram:**

```mermaid
flowchart LR
    C["Customer"] -->|"filled form"| P1(("1.0 Receive Application"))
    P1 -->|"form"| P2(("2.0 Manager Approval"))
    M["Manager"] -->|"signature"| P2
    P2 -->|"approved form"| P3(("3.0 Open Account"))
    P3 -->|"new record"| D1[("D1 Account Database")]
    C -->|"deposit money"| P4(("4.0 Process Deposit"))
    P4 -->|"update balance"| D1
    P4 -->|"activation"| P5(("5.0 Activate Account"))
    P5 -->|"account active notice"| C
```

| Point | DFD | Flowchart |
|---|---|---|
| Shows | Data movement | Control flow / sequence of steps |
| Focus | WHAT data goes WHERE | The ORDER operations happen in |
| Timing/branching shown | No | Yes |

| Point | DFD | ER diagram (not from GfG) |
|---|---|---|
| Models | Movement of data through processes | Structure of stored data and relationships |
| Used in | Process/function modelling | Database design |
| Key symbols | Process, flow, store, entity | Entity, attribute, relationship |

```mermaid
flowchart LR
    E["External Entity"] -->|"data"| P(("Process"))
    P -->|"data"| D[("Data Store")]
    P -->|"result"| E2["External Entity"]
```
A DFD deliberately leaves out timing and decision logic — it answers only "where does this piece of data come from, and where does it go next."

### Advantages and disadvantages (GfG)

| Advantages | Disadvantages |
|---|---|
| Clear picture of how data flows | Takes long to draw for big systems |
| Easy for all stakeholders to understand | Does not show control flow, timing or UI |
| Breaks the system down step by step | Must be updated often; can become outdated |
| Helps analysis, design, documentation and testing | Needs some diagramming skill |

### Common exam traps & quick MCQ facts

- DFD = **Data Flow Diagram**.
- Level 0 DFD = **context diagram** — the whole system as **one** process.
- Data store symbol = **two parallel lines** (open rectangle in Gane–Sarson).
- Process = circle/bubble; external entity = rectangle (also called source/sink or terminator).
- A DFD shows **no control flow, loops or timing** — that is a flowchart.
- Data cannot flow directly between two data stores, two external entities, or entity ↔ store.
- Balancing = child level keeps the same inputs/outputs as the parent.
- Logical DFD = what the business does; physical DFD = how it is implemented.
- Process names are verbs; flow/store/entity names are nouns.

### How to answer the previous questions

- **DFD stands for (MCQ):** Data Flow Diagram.
- **DFD কী ও কী কী symbol:** definition + the four-symbol table (process, data flow, data store, external entity), mention levels.
- **Bank account opening process as DFD:** draw Level 0 (customer, manager, "Bank Account System") and then the Level 1 diagram above: Receive Application → Manager Approval → Open Account → Account Database; Deposit → Activate Account → notice to customer. Label every arrow with the data.

*Source (GfG): What is DFD (Data Flow Diagram), Levels in Data Flow Diagrams (DFD) — https://www.geeksforgeeks.org/software-engineering/what-is-dfddata-flow-diagram/, https://www.geeksforgeeks.org/software-engineering/levels-in-data-flow-diagrams-dfd/. Gane–Sarson symbols, black-hole/miracle and balancing rules, originators, and the DFD vs ER table are (not from GfG).*

**Previous MCQ questions:**
- **DFD stands for-** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*

**Previous Written questions:**
- **(ক) Data Flow diagram (DFD) কী? DFD- তে কী কী Symbols ব্যবহার করা হয়?** *[Software Assistant Programmer 13.10.2022 compact it 707 (ET: N/A)]*
- **১ জন ব্যক্তি ১টি Bank Account খোলার জন্য একটি form fillup করেন। এরপর তাতে Manager স্বাক্ষর করেন। এবার উক্ত Account-এ ঐ ব্যক্তি কিছু টাকা Deposit করলে Account সচল হয়। এই Process টি DFD এর মাধ্যমে প্রকাশ করুন।** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 913 (ET: BUET)]*
