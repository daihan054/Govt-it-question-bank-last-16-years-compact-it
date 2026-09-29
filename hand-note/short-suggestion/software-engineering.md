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

### The Waterfall model

A strictly **sequential** model: each phase must fully finish before the next begins, with no going back.
```
Requirements -> Design -> Implementation -> Testing -> Deployment -> Maintenance
```
- Advantages: simple to understand, heavy documentation at every stage, works well when requirements are stable and well understood from the start.
- Disadvantages: **inflexible** — a late requirement change means re-doing already-finished phases; the customer sees a working product only at the very end.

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

### Agile vs Waterfall

| Point | Waterfall | Agile |
|---|---|---|
| Approach | Sequential, one pass | Iterative, many short cycles |
| Requirement changes | Very costly, late | Expected and welcomed |
| Customer feedback | Only at the end | After every sprint |
| Documentation | Heavy, upfront | Lighter, "just enough" |
| Best for | Stable, well-understood requirements | Changing/unclear requirements |
| Delivery | One final release | Frequent incremental releases |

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

### Software maintenance types

```
Corrective    : fixing BUGS found after release
Adaptive        : changing the software to cope with a CHANGED ENVIRONMENT
                (new OS, new hardware)
Perfective       : improving PERFORMANCE or adding requested enhancements
Preventive        : restructuring code now to prevent future problems
```

```mermaid
flowchart LR
    R[Requirements] --> D[Design]
    D --> I[Implementation]
    I --> T[Testing]
    T --> Dep[Deployment]
    Dep --> M[Maintenance]
```
Waterfall walks this exact chain once, start to finish; Agile repeats a small version of this same chain over and over, one sprint at a time.

*Source (GfG): A Complete Guide to SDLC Models, Waterfall vs Agile Development — https://www.geeksforgeeks.org/software-engineering/sdlc-models-types-phases-use/, https://www.geeksforgeeks.org/software-engineering/waterfall-vs-agile-software-development-model/*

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

### Testing levels, in order

```
Unit testing         : tests the SMALLEST piece (one function/method) in isolation
Integration testing    : tests the INTERFACE between two or more already-
                        unit-tested modules once combined
System testing          : tests the WHOLE, complete, integrated system
Acceptance testing        : confirms the system meets the CUSTOMER's needs
                          (this is where alpha/beta testing sit)
```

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

### Test plan and test case

```
Test plan  : the overall STRATEGY document — scope, approach, resources,
             schedule for testing the whole system
Test case   : one SPECIFIC scenario — input, execution steps, and the
             expected output for a single situation
```

### Verification vs Validation

```
Verification  : "Are we building the product RIGHT?" — checking the
                product matches its SPECIFICATION, at every stage
Validation      : "Are we building the RIGHT product?" — checking the
                final product meets the actual USER's needs
```

```mermaid
flowchart LR
    U[Unit Testing] --> I[Integration Testing]
    I --> S[System Testing]
    S --> A["Acceptance Testing (Alpha then Beta)"]
```
Testing climbs a ladder from the smallest isolated piece up to the whole system being judged by real users — each level only makes sense once the level below it has already passed.

*Source (GfG): Types of Software Testing, White box Testing - Software Engineering — https://www.geeksforgeeks.org/software-testing/types-software-testing/, https://www.geeksforgeeks.org/software-testing/software-engineering-white-box-testing/*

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

### Coupling — between modules

The degree of **interdependence** between two different modules.
```
LOW coupling   : modules are largely INDEPENDENT — changing one rarely
                 breaks another (GOOD)
HIGH coupling    : modules are tightly tangled together — a change in one
                 often breaks others (BAD)
```

### Cohesion — within a module

How closely the responsibilities **inside one module** are related to each other.
```
HIGH cohesion   : everything in the module works toward ONE single,
                  focused purpose (GOOD)
LOW cohesion      : the module does several unrelated things at once (BAD)
```
- The design goal is always: **low coupling, high cohesion.**

| Point | Coupling | Cohesion |
|---|---|---|
| Measures | Dependency BETWEEN modules | Focus WITHIN one module |
| Ideal | Low | High |
| High value means | Fragile, hard to change | (n/a — high is bad here) |
| Low value means | (n/a — low is bad here) | Unfocused, doing too much |

### Worked example — maximum cohesion calculation

```
A class has 10 methods. For MAXIMUM cohesion, every method should be
connected to every other method:

Connections = n(n-1)/2 = 10 x 9 / 2 = 45
```

### Modularization

Breaking a system into separate, independent **modules**, each handling one well-defined responsibility.
```
Benefits: easier to understand, easier to test in isolation, easier to
reuse, allows PARALLEL development by different people/teams
```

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

### Cyclomatic complexity

A **white-box testing metric** counting the number of independent paths through a program's code — a higher number means more paths to test, and usually a harder-to-maintain function.

```mermaid
flowchart TD
    subgraph "High Cohesion, Low Coupling (GOOD)"
    M1[Module A - one clear job] -.loose.-> M2[Module B - one clear job]
    end
```
Good design keeps every module focused on doing one thing well internally, while keeping the connections between different modules as thin and simple as possible.

*Source (GfG): Coupling and Cohesion - Software Engineering, Module Coupling and Its Types — https://www.geeksforgeeks.org/software-engineering/software-engineering-coupling-and-cohesion/, https://www.geeksforgeeks.org/module-coupling-and-its-types/*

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
```
Association   : a general connection (a solid line) between two classes
Inheritance    : "is-a" — a hollow-triangle arrow pointing to the parent
Aggregation     : "has-a", parts CAN exist independently (hollow diamond)
Composition      : "has-a", parts CANNOT exist without the whole (filled diamond)
```

### Use case diagram

Shows how **actors** (users or external systems) interact with the system's **functions** (use cases) — a high-level view of *what* the system does, not *how*.
```
   (Customer) ---- ( Place Order )
   (Customer) ---- ( Track Order )
   (Bank Admin) ---- ( Approve Refund )
```
- An **actor** can be a person, another system, or a device — anything *outside* the system that interacts with it.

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

### Worked example — modelling a car rental

```
"A car fleet contains multiple cars; each car belongs to exactly one fleet."

CarFleet "1" o-- "many" Car        (a COMPOSITION/aggregation relationship,
                                     with multiplicities 1-to-many)
```

| Diagram | Shows | Best for |
|---|---|---|
| Class | Static structure — classes, attributes, relationships | System design |
| Use Case | What the system does, from the user's view | Requirements/scope |
| Sequence | The order objects exchange messages | Detailed interaction logic |

```mermaid
flowchart LR
    A[Class Diagram - structure] --> B[Use Case Diagram - scope]
    B --> C[Sequence Diagram - detailed behaviour]
```
A typical design flow moves from the big picture (what the system must do) down to the fine detail (exactly how objects talk to each other to do it).

*Source (GfG): Use Case Diagram - Unified Modeling Language (UML), Sequence Diagrams - Unified Modeling Language (UML) — https://www.geeksforgeeks.org/system-design/use-case-diagram/, https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-sequence-diagrams/*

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

### Worked example — opening a bank account

```
[Applicant] --form--> (Fill Application) --form--> (Manager Approves)
     --approved form--> (Open Account) --record--> ===Account Database===

[Applicant] --deposit--> (Process Deposit) --update--> ===Account Database===
     --activation--> (Activate Account)
```
This traces exactly how data (the form, the approval, the deposit) flows between the applicant, the processes, and the stored account record.

| Point | DFD | Flowchart |
|---|---|---|
| Shows | Data movement | Control flow / sequence of steps |
| Focus | WHAT data goes WHERE | The ORDER operations happen in |
| Timing/branching shown | No | Yes |

```mermaid
flowchart LR
    E[External Entity] -->|data| P((Process))
    P -->|data| D[(Data Store)]
    P -->|result| E2[External Entity]
```
A DFD deliberately leaves out timing and decision logic — it answers only "where does this piece of data come from, and where does it go next."

*Source (GfG): What is DFD (Data Flow Diagram), Levels in Data Flow Diagrams (DFD) — https://www.geeksforgeeks.org/software-engineering/what-is-dfddata-flow-diagram/, https://www.geeksforgeeks.org/software-engineering/levels-in-data-flow-diagrams-dfd/*

**Previous MCQ questions:**
- **DFD stands for-** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*

**Previous Written questions:**
- **(ক) Data Flow diagram (DFD) কী? DFD- তে কী কী Symbols ব্যবহার করা হয়?** *[Software Assistant Programmer 13.10.2022 compact it 707 (ET: N/A)]*
- **১ জন ব্যক্তি ১টি Bank Account খোলার জন্য একটি form fillup করেন। এরপর তাতে Manager স্বাক্ষর করেন। এবার উক্ত Account-এ ঐ ব্যক্তি কিছু টাকা Deposit করলে Account সচল হয়। এই Process টি DFD এর মাধ্যমে প্রকাশ করুন।** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 913 (ET: BUET)]*
