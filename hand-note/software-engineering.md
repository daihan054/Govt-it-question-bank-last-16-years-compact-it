# Software Engineering — Hand Note

Source: `all-previous-year-answer/written-answers/software-engineering.md` and `all-previous-year-answer/mcq-answers/software-engineering.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Software Testing & Evaluation (23, 41)](#software-testing--evaluation-23-41)
2. [SDLC Phases & Models (11, 48)](#sdlc-phases--models-11-48)
3. [Software Architecture & Design Patterns (MVC) (3, 14)](#software-architecture--design-patterns-mvc-3-14)
4. [UML Diagrams (Class, Use Case, Sequence) (0, 14)](#uml-diagrams-class-use-case-sequence-0-14)
5. [Software Requirements Engineering (1, 10)](#software-requirements-engineering-1-10)
6. [Software Project Management & Team Organization (1, 7)](#software-project-management--team-organization-1-7)
7. [Software Design Principles (Coupling & Cohesion) (4, 4)](#software-design-principles-coupling--cohesion-4-4)
8. [Software Cost Estimation & Build vs Buy Decisions (1, 4)](#software-cost-estimation--build-vs-buy-decisions-1-4)
9. [IT Governance, Audit & Risk Management (0, 4)](#it-governance-audit--risk-management-0-4)
10. [Version Control & Software Maintenance (1, 2)](#version-control--software-maintenance-1-2)
11. [Data Flow Diagrams (DFD) (1, 2)](#data-flow-diagrams-dfd-1-2)
12. [Code Smells & Refactoring (0, 2)](#code-smells--refactoring-0-2)
13. [Open Source Software & Licensing (0, 2)](#open-source-software--licensing-0-2)
14. [UI/UX Design (0, 2)](#uiux-design-0-2)
15. [CI/CD & DevOps Methodologies (0, 1)](#cicd--devops-methodologies-0-1)

# TOPIC which may come in future exam

1. [CMMI & Software Quality Standards](#cmmi--software-quality-standards-0-0)
2. [COCOMO Model & Effort Estimation](#cocomo-model--effort-estimation-0-0)
3. [Software Configuration Management](#software-configuration-management-0-0)
4. [Requirements Elicitation Techniques](#requirements-elicitation-techniques-0-0)
5. [Test-Driven Development (TDD) & BDD](#test-driven-development-tdd--bdd-0-0)
6. [Microservices Architecture](#microservices-architecture-0-0)
7. [Software Reliability & Fault Tolerance](#software-reliability--fault-tolerance-0-0)
8. [DevSecOps & Security in the SDLC](#devsecops--security-in-the-sdlc-0-0)
9. [Kanban & Extreme Programming (XP)](#kanban--extreme-programming-xp-0-0)
10. [Legacy System Migration & Modernization](#legacy-system-migration--modernization-0-0)
11. [Technical Debt Management](#technical-debt-management-0-0)

---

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

## Software Architecture & Design Patterns (MVC) (3, 14)

A **design pattern** is a proven, reusable, general solution to a commonly occurring design problem — not finished code, but a template for structuring a solution.

### The three pattern categories

```
Creational Patterns  (object CREATION)
     Singleton   : ensures a class has only ONE instance, with one global
                   access point (e.g. a single shared database connection)
     Factory      : creates objects WITHOUT the caller naming the exact class
     Builder       : constructs a complex object STEP BY STEP

Structural Patterns  (how classes/objects COMBINE)
     Adapter      : lets incompatible interfaces work together, by
                   WRAPPING one in a new interface
     Facade        : provides a SIMPLE, unified interface to a complex
                   subsystem of classes
     Decorator      : attaches new responsibilities to an object DYNAMICALLY

Behavioral Patterns  (how objects COMMUNICATE)
     Observer      : one-to-MANY — when a subject's state changes, all
                    registered observers are notified automatically
     Strategy       : encapsulates interchangeable ALGORITHMS in separate
                    classes, swappable at runtime
```

### The MVC (Model-View-Controller) pattern

Divides an application into three separated parts:
```
Model       : the DATA and business logic
View          : the USER INTERFACE — how data is displayed
Controller      : handles USER INPUT, and coordinates between Model and View
```
```
User action -> Controller -> updates Model -> Model notifies View -> View
   re-renders with the new data
```
- Why it matters: separating these concerns means the same Model can have several different Views, the UI can be redesigned without touching business logic, and different developers can work on each part independently.

| Point | Benefit of MVC |
|---|---|
| Separation of concerns | UI, data and control logic don't tangle together |
| Reusability | Same Model can serve multiple Views |
| Parallel development | Front-end and back-end teams can work independently |
| Maintainability | A bug in the View doesn't require touching the Model |

### A worked example — the Facade pattern

```java
interface Shape { void draw(); }
class Circle implements Shape { public void draw() { System.out.println("Circle"); } }
class Square implements Shape { public void draw() { System.out.println("Square"); } }

class ShapeMaker {                  // the FACADE
    private Shape circle = new Circle();
    private Shape square = new Square();
    void drawCircle() { circle.draw(); }
    void drawSquare() { square.draw(); }
}
// The client only ever talks to ShapeMaker, never to Circle/Square directly
```

### Structure chart

A design tool showing a program broken down into a **hierarchy** of modules — which module calls which — used to plan a system's top-down structure before coding begins.

```mermaid
flowchart TD
    U[User] --> C[Controller]
    C --> M[Model - data & logic]
    M --> C
    C --> V[View - UI]
```
The Controller is the only part that talks to both the Model and the View directly, keeping the data logic and the display logic from ever depending on each other.

*Source (GfG): Design Patterns Tutorial, MVC Design Pattern — https://www.geeksforgeeks.org/system-design/software-design-patterns/, https://www.geeksforgeeks.org/system-design/mvc-design-pattern/*

**Previous MCQ questions:**
- **Design pattern for hierarchical structure is ______** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*
- **Which of the following is a design pattern?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*
- **Which of the following is a design pattern?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*

**Previous Written questions:**
- **Why is it essential to maintain proper MVC structure in web applications?** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1333 (ET: BUET)]*
- **What is MVC? Write down the MVC design pattern.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 502 (ET: N/A)]*
- **Name of few architecture in design pattern.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 503 (ET: N/A)]*
- **What is software design pattern? What are the advantages?** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 471 (ET: N/A)]*
- **Define design pattern. Write about singleton pattern.** *[BREB Assistant Programmer 18.02.2023 compact it 469 (ET: N/A)]*
- **We are going to create a Shape interface and concrete classes implementing the Shape interface. A facade class ShapeMaker is defined as a next step. ShapeMaker class uses the concrete classes to delegate user calls to these classes. FacadePatternDemo, our demo class, will use ShapeMaker class to show the results.** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 450 (ET: BUET)]*
- **Imagine a scenario where new child classes are introduced frequently from a basic class. The method calling sequences for every child class are the same but the implementation is different among the child classes. Here which design pattern would you like to apply? Explain the reasons with examples to support your answer.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 639 (ET: N/A)]*
- **(ক) 'ATM machine' এর Software Structure আঁকুন।** *[Software Assistant Programmer 13.10.2022 compact it 710 (ET: N/A)]*
- **(ii) Design the communication for the user login system for an MVC pattern framework.** *[NESCO Assistant Manager (ICT) 2021 compact it 907 (ET: BUET)]*
- **(i) MVC framework কী? এর সুবিধাগুলো লিখুন।** *[BPSC Assistant Network Engineer 2020 compact it 960 (ET: N/A)]*
- **MVC framework কী? MVC Framework এর সুবিধাসমূহ লিখুন?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1021 (ET: N/A)]*
- **What is MVC? Write down the MVC design pattern.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1175-1176 (ET: N/A)]*
- **Explain desin pattern MVC with appropriate figure.** *[NESCO Manager (Software) 2018 compact it 1209 (ET: N/A)]*
- **(b) What is design pattern? List the basic design patterns with example codes. [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 336]]*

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

## Software Requirements Engineering (1, 10)

**Requirements engineering** is the process of discovering, documenting and managing exactly what a software system must do, before (and while) it is built.

### Functional vs Non-functional requirements

```
Functional requirements     : WHAT the system must DO — its features and
     operations
         e.g. "the user shall be able to log in with a username and password"

Non-functional requirements   : HOW WELL the system must perform — its
     quality attributes and constraints
         e.g. "the login page must load within 2 seconds", "the system
         must support 10,000 concurrent users", security, usability,
         scalability, reliability
```

### The Software Requirements Specification (SRS)

The formal document that lays out every functional and non-functional requirement of the system.

```
Qualities of a GOOD SRS:
    Complete       : covers every requirement, nothing missing
    Consistent      : no requirement contradicts another
    Unambiguous       : only one possible interpretation
    Verifiable          : each requirement can be CHECKED by a cost-
                        effective process (a test, an inspection)
    Traceable             : each requirement can be traced to its source
                        and to the code/test that implements it
    Modifiable               : can be updated cleanly as things change
```

### Requirement types, by stakeholder view

```
Stakeholder requirements  : what the various people/groups involved
                             actually want, before it is formalised
Deployment requirements     : what environment/infrastructure the system
                             must run in
```

### Feasibility analysis

Carried out before requirements are finalised, to check the project is realistic:
```
Technical    : can it be built with available technology?
Economic      : is the benefit worth the cost?
Operational    : will the organisation actually be able to use it?
Schedule        : can it be done in the time available?
```

### A worked example — requirement identification

```
Building an e-commerce site for company "XYZ":

Stakeholders           : customers, the CEO, warehouse staff, payment
                          gateway provider
Functional requirement   : "customer can browse products and add to cart"
Non-functional req.        : "the site must handle 5,000 simultaneous users"
Deployment requirement       : "must run on the company's existing AWS
                              cloud infrastructure"
```

| Point | Functional | Non-functional |
|---|---|---|
| Describes | Features/behaviour | Quality/constraints |
| Example | "Users can reset their password" | "Password reset email arrives within 30 seconds" |
| Tested by | Functional testing | Performance/security/usability testing |

```mermaid
flowchart LR
    S[Stakeholders] --> E[Elicit requirements]
    E --> D["Document as SRS"]
    D --> V[Validate with stakeholders]
```
Requirements engineering is really this cycle repeated until the SRS accurately reflects what every stakeholder actually needs — not just what they first said.

*Source (GfG): Functional and Non Functional Requirements, Parts of a SRS document - Software Engineering — https://www.geeksforgeeks.org/software-engineering/functional-vs-non-functional-requirements/, https://www.geeksforgeeks.org/software-engineering-parts-of-a-srs-document/*

**Previous MCQ questions:**
- **If every requirement can be checked by a cost-effective process, then software requirement specification (SRS) is called-** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*

**Previous Written questions:**
- **What is the difference between functional and non-functional requirements? What is requirement validation?** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*
- **Which of the following are not needed in software Requirement Specifications (SRS)?** *[BCIC Assistant Programmer 14.02.2025 compact it 1330 (ET: BUET)]*
- **(b) Which contents shoud be consider when you setup a new system?** *[BARC Programmer 04.08.2023 compact it 598 (ET: N/A)]*
- **You have been given a responsibility to elicit requirements from a customer, who tells you that he is too busy to meet with you. What should you do?** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 639 (ET: N/A)]*
- **(ক) Software development এর ক্ষেত্রে কত প্রকার requirements পাওয়া যায়। উদাহরণসহ requirements সমূহ লিখুন।** *[Software Assistant Programmer 13.10.2022 compact it 707 (ET: N/A)]*
- **(খ) Software Requirement Specification (SRS) বলতে কি বুঝায়? Software Development এর কোন ধাপে SRS তৈরি করা হয়?** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 768 (ET: N/A)]*
- **Assume that you are going to implement an ecommerce site of "XYZ" company. The CEO of the company is Mr. X. You have to identify the following: (i) Stakeholder (ii) Functional requirements (iii) Non-functional requirements (iv) Deployment requirements** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 796 (ET: N/A)]*
- **Software Requirement Specification (SRS) বলতে কী বোঝেন? Software development -এর কোন স্তরে SRS প্রস্তুত করা হয়?** *[41th BCS 2021 compact it 881 (ET: N/A)]*
- **(ক) Feasibility Test কী? সফটওয়্যার উন্নয়নে উহার প্রয়োজনীয়তা বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1087 (ET: N/A)]*
- **(খ) Feasibility Analysis এর বিভিন্ন ধাপসমূহের সংক্ষিপ্ত বিবরণ দিন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1087 (ET: N/A)]*

## Software Project Management & Team Organization (1, 7)

**Software project management** covers planning, organising and leading a team to deliver a software project on time and within budget.

### Team structure types

```
Hierarchical (chief-programmer) team  : one senior lead makes the key
     decisions, others report to them — fast decisions, but a
     single point of failure
Democratic (egoless) team               : decisions are made collectively,
     work is reviewed by peers — better morale and code quality, but
     slower decisions
Matrix team                               : members report to BOTH a
     project manager AND a functional/department manager
```
```
Project format    : one team stays with a project from start to finish
Functional format    : specialists move between projects as needed, then
                      move to the next one
```

### Key roles

```
Project Manager   : plans, executes and closes the project; manages
                     schedule, budget, risk and the team
Product Owner       : represents the customer's vision, prioritises what
                     gets built
Scrum Master (Agile) : removes obstacles for the team, facilitates
                     ceremonies, is NOT the same as a traditional manager
```

### Project scheduling techniques

```
PERT (Program Evaluation Review Technique) : models tasks and their
     dependencies as a network, useful when task DURATIONS are uncertain
CPM (Critical Path Method)                    : finds the CRITICAL PATH —
     the longest chain of dependent tasks, which sets the SHORTEST
     possible project completion time
```
- Both are network-based scheduling methods, often used together in practice.

### Agile roles and artifacts

```
User story    : a short, plain-language description of a feature from
               the user's point of view ("As a customer, I want to...")
Product backlog : the full, prioritised LIST of everything that might be
               built, maintained by the Product Owner
Sprint backlog   : the subset of the product backlog picked for the
               CURRENT sprint
```

### Choosing a team structure — a worked example

```
Task: build a system similar to one built before, but larger and more
      complex, with clearly documented requirements.

Best fit: a HIERARCHICAL team with an experienced lead, since the
domain is already understood (less need for democratic debate) and clear
requirements mean fast, decisive execution matters more than creative
exploration.
```

| Point | Hierarchical | Democratic |
|---|---|---|
| Decision speed | Fast | Slower |
| Code quality/morale | Can suffer | Usually higher |
| Best for | Well-understood, time-critical projects | Novel, creative, exploratory projects |

```mermaid
flowchart TD
    PM[Project Manager] --> T1[Developer]
    PM --> T2[Tester]
    PM --> T3[Designer]
    PO[Product Owner] --> B[Product Backlog]
    B --> Sp[Sprint Backlog]
```
Whatever the team's shape, someone must own the schedule and risk (the Project Manager) and someone must own *what* gets built and in what order (the Product Owner) — these are always separate concerns.

### Common problems in a real software project, and how to solve them

Interview-style questions such as "which system did you build, what problems did you face, and how did you solve them?" are answered by naming the project honestly and then giving **problem → cause → fix** pairs. The problems below are the ones GfG lists as the usual causes of project trouble:

| Problem | Why it happens | Usual fix |
|---|---|---|
| **Scope creep** | Requirements keep growing without a matching change in budget or schedule | Write the scope and objectives down at the start; put every change through a formal **change-control** process that stakeholders approve |
| **Missed deadlines** | Poor time estimates, unrealistic deadlines, scope creep, resource shortage | Do a feasibility and budget study first, negotiate deadlines, track progress with project-management software, and adjust the plan early |
| **Poor communication** | Team members misunderstand each other or the client | Regular stand-ups and status updates, shared documentation, open channels to all stakeholders |
| **Resource constraints** | Not enough people, tools or equipment | Prioritise features, plan resources early, reduce scope if needed |
| **Risks (schedule, budget, technical, operational)** | Bad estimation, complex technology, unclear requirements | Identify and rank risks early, keep a risk log, prepare a fallback plan |

An honest answer names one real project you worked on (for example a library management system, an inventory system or a student result system), states your own role, and gives two or three of these problems with the fix you actually used.

*Source (GfG): Software Project Team Organization, Software Development Team Structure, What Is Scope Creep in Project Management?, What Causes Project Delay & How to Avoid Them?, 12 Project Management Challenges and How To Solve Them?, Common Types of Risk in Project Management — https://www.geeksforgeeks.org/software-engineering/software-project-team-organization/, https://www.geeksforgeeks.org/software-engineering/software-development-team-structure/, https://www.geeksforgeeks.org/business-studies/what-is-scope-creep-in-project-management/, https://www.geeksforgeeks.org/software-engineering/what-causes-project-delay-how-to-avoid-them/, https://www.geeksforgeeks.org/software-engineering/12-project-management-challenges-and-how-to-solve-them/, https://www.geeksforgeeks.org/software-engineering/common-types-of-risk-in-project-management/. The closing advice about naming a real project is (not from GfG).*

**Previous MCQ questions:**
- **Which of the following is a project scheduling method that can be applied to software development?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*

**Previous Written questions:**
- **সংগঠনিক নির্দেশকগুলো কী?** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **Which you build about real life software project? What problems you faced during that time and how to solve this?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 299 (ET: BIBM)]*
- **Project management related question (what are the approaches)** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 520 (ET: MIST)]*
- **(খ) User story ও Product backlog কী?** *[Software Assistant Programmer 13.10.2022 compact it 707 (ET: N/A)]*
- **Assume you are a project manager and your job is to develop an application which is similar to what you have developed is past only larger and complex. The customer has documented the requirements clearly. What team structure would you choose in this case and why?** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 759 (ET: N/A)]*
- **Qualification of a good team leader.** *[NESCO Manager (Software) 2018 compact it 1208-1209 (ET: N/A)]*
- **Write down pros and cons over qualification candidate.** *[NESCO Manager (Software) 2018 compact it 1210-1211 (ET: N/A)]*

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

## Software Cost Estimation & Build vs Buy Decisions (1, 4)

Before committing resources, an organisation must estimate **how much** a software project will cost, and decide **how** to obtain the software.

### Build vs Buy vs Modify

```
Build (from scratch)  : full control, exactly fits requirements, but
                        slowest and most expensive
Buy (off-the-shelf)      : fast, often cheaper up-front, but may not
                        perfectly fit the organisation's needs
Modify existing/Open      : reuse an existing (often open-source) system
   Source Modification      and adapt it — a middle ground on cost, speed
                           and fit
```
```
Decision factors : time available, budget, how UNIQUE the requirements
     are, in-house technical skill, long-term maintenance cost, security/
     compliance needs
```

### Function Point Analysis (FPA)

Estimates a system's **size and complexity** by counting its functional building blocks — independent of which programming language will be used.
```
Count: External Inputs, External Outputs, External Inquiries,
       Internal logical files, External interface files

Unadjusted Function Points (UFP) = sum of (count x weight) for each type

Function Points = UFP x Complexity Adjustment Factor (CAF)
```
- Advantage: **language/technology independent**, so it can be estimated early and compared fairly across different tech stacks.
- Disadvantage: time-consuming and requires skill to apply consistently.

**Weighting factors** — each of the five counts is multiplied by a weight that depends on how complex those items are (low / average / high):

| Measurement parameter | Low | Average | High |
|---|---|---|---|
| External Inputs (EI) — user input | 3 | 4 | 6 |
| External Outputs (EO) — user output | 4 | 5 | 7 |
| External Inquiries (EQ) — user inquiry | 3 | 4 | 6 |
| Internal Logical Files (ILF) — user files | 7 | 10 | 15 |
| External Interface Files (EIF) — external interface | 5 | 7 | 10 |

**Complexity Adjustment Factor (CAF)** — 14 general system characteristics (data communication, performance, reusability, ease of installation, and so on) are each rated from **0 to 5**. Let `Σfi` be the sum of the 14 ratings, so `Σfi` ranges from 0 to 70.
```
CAF = 0.65 + 0.01 x Σfi            (CAF therefore ranges from 0.65 to 1.35)
FP  = UFP x CAF
```
"All factors average" means every rating is the middle value 3, so `Σfi = 14 x 3 = 42` and `CAF = 0.65 + 0.01 x 42 = 1.07`.

**Worked example (exam question) — average weights, all factors average:**
User Input = 50, User Output = 40, User Inquiries = 35, User Files = 6, External Interface = 4.
```
EI  : 50 x 4  = 200
EO  : 40 x 5  = 200
EQ  : 35 x 4  = 140
ILF :  6 x 10 =  60
EIF :  4 x 7  =  28
UFP (count total)     = 628
CAF                   = 0.65 + 0.01 x 42 = 1.07
FP  = 628 x 1.07      = 671.96  ≈ 672 function points
```
(The weight table, the CAF formula and the method are from GfG. The arithmetic for this particular question is my own working.)

### COCOMO — Constructive Cost Model

Estimates **effort** (in person-months) from the project's size, measured in **KLOC** (thousands of lines of code).
```
Basic COCOMO :  Effort = a x (KLOC)^b     (a, b depend on project type:
                                            organic, semi-detached, embedded)
```
```
Organic       : small, familiar, simple projects
Semi-detached  : medium size/complexity, mixed team experience
Embedded        : complex, tightly constrained (hardware, tight deadlines)
```

### Software pricing factors

```
Development cost (effort, tools, infrastructure)
Market factors (competitor pricing, target audience's willingness to pay)
Licensing model (one-time purchase vs subscription)
Support and maintenance costs
Risk and complexity of the project
```

```mermaid
flowchart LR
    D{Build, Buy, or Modify?} --> B1[Build: full control, slow, costly]
    D --> B2[Buy: fast, may not fit]
    D --> B3[Modify: middle ground]
```
The same decision — build, buy or modify — trades control and fit against speed and cost, and the right answer depends entirely on how unique the organisation's actual needs really are.

*Source (GfG): Functional Point (FP) Analysis - Software Engineering, COCOMO Model - Software Engineering — https://www.geeksforgeeks.org/software-engineering/software-engineering-functional-point-fp-analysis/, https://www.geeksforgeeks.org/software-engineering/software-engineering-cocomo-model/*

**Previous MCQ questions:**
- **In software development, value adjustment factors include the following among others:** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*

**Previous Written questions:**
- **If you are CEO of a software company. You need to develop an ERP software from following three options (i) Buy (ii) Build (iii) Open Source Modification** *[NWPGCL Assistant Manager (ICT) 12.01.2024 compact it 292 (ET: BUET)]*
- **Given the following values, compute function point when all complexity adjustment factor (CAF) and weighting factors are average.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 492 (ET: N/A)]*
- **Your company earn a contract to develop a system for a government agency. The project team is considering whether to build the system from scratch, or reuse existing partial-experience components, or buy an available software product and modify it to meet the requirement. As analyst you have made a decision tree as a figure.** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 459 (ET: BUET)]*
- **Which factors are to be consider as software pricing?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 678 (ET: N/A)]*

## IT Governance, Audit & Risk Management (0, 4)

**IT governance** ensures technology decisions support the organisation's goals; **risk management** identifies and controls what could go wrong along the way.

### Policy, Guideline, Procedure — a common confusion

```
Policy      : a HIGH-LEVEL rule stating WHAT must be done (mandatory)
             e.g. "All customer data must be encrypted at rest"
Guideline     : RECOMMENDED best practice, not strictly mandatory
             e.g. "Use AES-256 where practical"
Procedure      : the exact, STEP-BY-STEP instructions to comply with a
             policy
             e.g. "To encrypt a new database: 1) ... 2) ... 3) ..."
```

### Why an auditor focuses on control as a system

An auditor examines **controls** — the checks and safeguards built into a process — because a single strong control can fail, but a well-designed *system* of controls (multiple, overlapping checks) still catches problems even if one control fails.

### Types of risk an auditor faces

```
Strategic risk     : the wrong technology/business decision was made
Operational risk      : day-to-day processes fail (system downtime, a
                       failed deployment)
Compliance risk         : the organisation breaks a law or regulation
Financial risk            : a decision leads to direct monetary loss
```

### The risk management process

```
1. Risk identification   : list what COULD go wrong
2. Risk analysis           : estimate likelihood and impact of each risk
3. Risk prioritisation       : rank risks (e.g. probability x impact)
4. Risk mitigation planning    : decide how to reduce/avoid/transfer/
                                accept each risk
5. Risk monitoring                : track risks throughout the project
```

### IT audit frameworks

```
COBIT (Control Objectives for Information and Related Technologies)
     : aligns IT with business goals, defines controls and maturity levels
ISO 31000  : general principles/framework for enterprise risk management
COSO ERM    : a five-component framework for enterprise risk management
```

```mermaid
flowchart LR
    I[Identify risks] --> A[Analyse likelihood & impact]
    A --> P[Prioritise]
    P --> M[Mitigate]
    M --> Mo[Monitor continuously]
```
Risk management is a cycle, not a one-time task — new risks appear and old ones change throughout a project's life, so monitoring feeds straight back into identifying risks again.

*Source (GfG): Risk Management - Software Engineering, How to Become an IT Auditor? — https://www.geeksforgeeks.org/software-engineering/risk-management-software-engineering/, https://www.geeksforgeeks.org/gfg-academy/how-to-become-an-it-auditor/*

**Previous Written questions:**
- **Difference between: Policy, Guideline, Procedure; why auditor must focus on control as a system? Explain four types of risks auditor faces, Explain each of theme.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 310 (ET: BIBM)]*
- **A bank has association with two different service providers as their payment gateways. The bank hires Mr. X to audit the payment gateway based on risk and threat detection. Which possible scenarios Mr. X will face?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 443 (ET: BIBM)]*
- **(ক) Software risk কত প্রকার ও কী কী? Risk management process চিত্রের মাধ্যমে বুঝিয়ে লিখুন।** *[Software Assistant Programmer 13.10.2022 compact it 709 (ET: N/A)]*
- **Draw risk analysis digram.** *[NESCO Manager (Software) 2018 compact it 1210 (ET: N/A)]*

## Version Control & Software Maintenance (1, 2)

**Version control** tracks changes to source code over time; **software maintenance** is the work done on a system after it is first released.

### Version control systems

```
Centralized (CVCS)   : ONE central repository holds all the code;
                       everyone connects to it directly (e.g. SVN)
Distributed (DVCS)     : EVERY developer has a full local copy of the
                       entire project, including its whole history, and
                       can work OFFLINE (e.g. Git)
```
```
Repository    : where the project's files and their full history live
Commit          : a saved snapshot of changes, with a message describing them
Branch            : an independent line of development, for working on a
                    feature without disturbing the main code
Merge               : combining changes from one branch back into another
Push                  : uploads LOCAL commits to a REMOTE repository, so
                    other people can see and pull them
```

### Committing vs Pushing

`git commit` saves a checkpoint **only inside your own local repository** — no internet connection is needed, and no one else can see it yet. `git push` then **uploads** those local commits to a shared remote repository (like GitHub), making them visible to the rest of the team.
```
Working Directory --add--> Staging --commit--> Local Repo --push--> Remote Repo
```

| Point | git commit | git push |
|---|---|---|
| Lands in | Local repository (your machine) | Remote repository (shared server) |
| Internet needed? | No | Yes |
| Who sees the change? | Only you | The whole team |
- A developer can `commit` many times **offline** to build up a history, but none of those commits reach the team until a `push` is run — **every push sends commits, but a commit by itself does nothing for the team until it is pushed.**

### Resolving a conflict in Git

A **conflict** happens when Git cannot automatically combine two changes to the *same* part of a file (e.g. two people edited the same line differently).
```
1. Git marks the conflicting section in the file with markers:
       <<<<<<< HEAD
       your version
       =======
       their version
       >>>>>>> branch-name
2. The developer manually decides which version (or a combination) to keep
3. Remove the conflict markers, save the file
4. Stage the resolved file and complete the merge with a new commit
```

### Software maintenance types (recap, applied)

```
Corrective    : fix a reported BUG
Adaptive        : change the software because the ENVIRONMENT changed
                (e.g. a new OS version, a hardware upgrade)
Perfective       : improve performance or add a requested new feature
Preventive         : restructure code now to reduce FUTURE maintenance cost
```

### Patch vs Upgrade

```
Patch    : a SMALL fix, usually for a specific bug or security hole,
           applied on top of the existing version
Upgrade    : moving to a NEWER, more substantial VERSION of the software,
           which may add features, change behaviour, or need more testing
```

| Point | Patch | Upgrade |
|---|---|---|
| Scope | Small, targeted fix | Larger version change |
| Risk | Lower | Higher — more testing needed |
| Usually addresses | A bug or security hole | New features, major changes |

```mermaid
flowchart LR
    C1[Commit 1] --> C2[Commit 2]
    C2 --> B[Branch - feature work]
    B -->|merge| C3[Commit 3 - combined]
```
A branch lets a developer experiment freely without touching the main line of history, until they're ready to merge their finished work back in.

*Source (GfG): What Is Git Version Control?, Version Control Systems, Difference Between "git commit" and "git push" — https://www.geeksforgeeks.org/git/what-is-git-version-control/, https://www.geeksforgeeks.org/git/version-control-systems/, https://www.geeksforgeeks.org/git/difference-between-git-commit-and-git-push/*

**Previous MCQ questions:**
- **Which of the following is an appropriate category of system maintenance performed for the purpose of modifying the system to cope with changes in the software environment?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*

**Previous Written questions:**
- **a) What is conflict in git? How to resolve it?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1032 (ET: BUET)]*
- **b) Write down the difference between Patch and Upgrade.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1032 (ET: BUET)]*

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

## Code Smells & Refactoring (0, 2)

A **code smell** is a surface-level sign in source code that hints at a deeper design problem — the code still *works*, but the smell suggests it will cause bugs or slow development later.

### What a code smell is (and isn't)

```
Code smell IS  : a signal the design could be BETTER — a hint to look closer
Code smell is NOT : a bug — the program can run perfectly correctly while
                    still smelling badly designed
```

### Common code smells

```
Long Method      : a function doing FAR too much (commonly cited: over ~25
                   lines is worth questioning)
Duplicate Code     : the same logic copy-pasted in two or more places
                   instead of being extracted into one shared function
Large Class          : a class trying to do too many unrelated things
                   (low cohesion)
Dead Code               : code that is never actually called or reached —
                   safe to delete
Feature Envy               : a method that uses another class's data far
                   more than its own — a sign it belongs in that other class
```

### Refactoring

The **systematic process** of improving a program's internal structure **without changing its external behaviour** — the code does exactly the same thing afterward, just more cleanly.
```
Before: messy, duplicated, hard-to-follow code, but it WORKS
Refactor: restructure it -> cleaner, more maintainable code, STILL WORKS
          THE SAME WAY
```
```
Common techniques:
    Extract Method   : pull a chunk of a long method out into its own,
                       well-named method
    Rename            : give a variable/method/class a clearer name
    Extract Class       : split an overloaded class into two focused ones
```

### Why refactoring matters

```
Improves readability and maintainability for future changes
Reduces the risk of bugs hiding in tangled, duplicated code
Makes the codebase easier for NEW developers to understand
Often done as a routine part of Agile/Extreme Programming workflows
```

| Point | Refactoring | Adding a feature |
|---|---|---|
| Changes external behaviour? | No | Yes |
| Goal | Improve internal structure | Add new capability |
| When done | Continuously, as needed | Per requirement/sprint |

```mermaid
flowchart LR
    S[Code smell spotted] --> R[Refactor - restructure internally]
    R --> B["Same behaviour, cleaner code"]
```
Refactoring is a promise: the program's outward behaviour never changes, even though everything about its internal shape might.

*Source (GfG): Code Smells: A General Introduction and Their Types, Refactoring - Introduction and Its Techniques — https://www.geeksforgeeks.org/blogs/code-smell-a-general-introduction-and-its-type/, https://www.geeksforgeeks.org/software-engineering/refactoring-introduction-and-its-techniques/*

**Previous Written questions:**
- **Give examples of the following code smells:** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1366 (ET: BUET)]*
- **What is reverse engineering and forward engineering?** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 860-861 (ET: N/A)]*

## Open Source Software & Licensing (0, 2)

**Open-source software** makes its source code publicly available; **proprietary (closed-source) software** keeps the source code private, controlled by the owning company.

### Core differences

```
Open source     : source code is PUBLICLY visible; anyone can view,
                  modify and often redistribute it; developed through
                  OPEN, community collaboration; usually free to use
Proprietary       : source code is PRIVATE; only the owning company can
                  modify it; developed and tested internally; usually
                  requires a paid LICENCE
```

| Point | Open Source | Proprietary |
|---|---|---|
| Source code access | Public | Private |
| Cost | Usually free | Usually licensed/paid |
| Customisation | High — anyone can modify it | Limited to what the vendor allows |
| Support | Community-driven (forums, contributors) | Official vendor support |
| Development model | Open collaboration | Closed, internal team |
| Examples | Linux, Firefox, MySQL, Apache | Microsoft Windows, Adobe Photoshop, Oracle Database |

### Advantages and disadvantages of open source

```
Advantages     : free to use; fully customisable; large community finds
                and fixes bugs fast; no vendor lock-in; transparent (you
                can verify exactly what it does)
Disadvantages    : support isn't guaranteed/official; quality can vary
                between projects; may need in-house expertise to
                customise or maintain; documentation is sometimes weaker
```

### Free software vs open-source software — a subtle distinction

```
Free software      : emphasises the user's FREEDOM (to run, study, modify,
                     share) as a philosophical/ethical stance
Open-source software : emphasises the PRACTICAL development benefits
                     (better code through collaboration) — the same
                     licences often qualify as both
```

### A worked comparison

```
Open-source OS example  : Linux
Proprietary OS example    : Microsoft Windows
```

```mermaid
flowchart LR
    O[Open Source] --> P1[Free, public code]
    O --> P2[Community-driven fixes]
    C[Proprietary/Closed] --> P3[Paid licence]
    C --> P4[Official vendor support]
```
The core trade-off is transparency and community power versus guaranteed, official support — neither model is universally "better," and many organisations use a mix of both.

*Source (GfG): Difference between Open source Software and Proprietary Software — https://www.geeksforgeeks.org/software-engineering/difference-between-open-source-software-and-proprietary-software/*

**Previous Written questions:**
- **Write down the advantages and disadvantages of Open source software with example.** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 549 (ET: BIBM)]*
- **Open source এবং Proprietary Software -এর মধ্যে পার্থক্য লিখুন। একটি Open source এবং একটি Proprietary Operating system এর উদাহরণ দিন।** *[41th BCS 2021 compact it 881-882 (ET: N/A)]*

## UI/UX Design (0, 2)

**UI (User Interface)** design is about how a product **looks**; **UX (User Experience)** design is about how it **works and feels** to actually use.

### UI vs UX

```
UI Design    : colours, fonts, buttons, layout, visual style — the
              screens and controls the user directly SEES and touches
UX Design      : the overall journey — navigation, ease of use,
              satisfaction, accessibility — how the user FEELS using the
              whole product
```
```
UI is WITHOUT UX  : a beautiful screen that's confusing to actually use
UX is WITHOUT UI    : a perfectly logical flow presented in an ugly,
                     unpolished interface
```
- The two work together: good UX design decides *what* should happen and *when*; good UI design decides *how that looks* on screen.

| Point | UI | UX |
|---|---|---|
| Focus | Visual, interactive elements | Overall usability and satisfaction |
| Key principles | Feedback, consistency, visual hierarchy | Clarity, accessibility, ease of navigation |
| Deliverables | Mockups, style guides, icons | User flows, wireframes, research findings |

### Common UI design mistakes

```
Inconsistent design    : buttons/colours/fonts that behave or look
                         differently across different screens, confusing users
Poor visual hierarchy     : nothing draws the eye to what matters MOST —
                         everything looks equally important (or unimportant)
Ignoring feedback           : the interface doesn't confirm an action
                         happened (no confirmation message after a form submits)
Cluttered screens              : too many elements competing for attention
                         at once, overwhelming the user
Not designing for accessibility  : ignoring colour-blind users, screen-
                         reader compatibility, or keyboard-only navigation
```

### Core principles

```
Feedback       : the interface confirms what just happened (a message, a
                 sound, an animation)
Consistency      : the same action always looks and behaves the same way,
                 everywhere in the product
Accessibility       : usable by people with disabilities too (colour
                 contrast, screen readers, keyboard navigation)
Clarity                : the user always knows what to do next
```

```mermaid
flowchart LR
    UX[UX - plans the experience] --> UI[UI - designs the visuals]
    UI --> P[The finished product]
```
UX decides the *shape* of the experience before UI paints the final visual layer on top of it — skipping either step produces a product that is either ugly or confusing.

*Source (GfG): Principles of UI/UX Design, Difference between UI & UX Design — https://www.geeksforgeeks.org/techtips/principles-of-ui-ux-design/, https://www.geeksforgeeks.org/blogs/difference-between-ui-and-ux-design/*

**Previous Written questions:**
- **What is the common mistake of UI design?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1036 (ET: BUET)]*
- **What is UI/UX? What is the difference between them?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 1123-1124 (ET: BREB)]*

## CI/CD & DevOps Methodologies (0, 1)

**CI/CD** automates how code moves from a developer's machine to production, and is central to modern **DevOps** practice (merging Development and Operations into one collaborative workflow).

### Continuous Integration (CI)

Developers merge their code changes into a **shared repository frequently** (often several times a day), and each merge automatically triggers a **build and test run**, catching integration problems early instead of at the end.

### Continuous Delivery vs Continuous Deployment (both called "CD")

```
Continuous Delivery    : every change that passes automated tests is
                         READY to release, but a human still gives
                         MANUAL approval before it actually goes to production
Continuous Deployment    : goes a step further — every passing change is
                         released to production AUTOMATICALLY, with no
                         manual approval step
```

### A typical CI/CD pipeline

```
1. Checkout : pull the latest code from the repository
2. Build      : compile/package the application
3. Test         : run automated tests (unit, integration)
4. Deploy         : release to staging, then (with approval, or
                    automatically) to production
```

| Point | CI | Continuous Delivery | Continuous Deployment |
|---|---|---|---|
| Focus | Merging + auto build/test | Always release-ready | Fully automatic release |
| Human approval needed | N/A | Yes, before production | No |
| Goal | Catch integration bugs early | Reduce release risk | Fastest possible delivery |

### Why it matters

```
Catches bugs EARLY, when they are cheap to fix, instead of late
Removes slow, error-prone MANUAL deployment steps
Enables much FASTER, more frequent releases
Improves collaboration between developers and operations teams (DevOps)
```

```mermaid
flowchart LR
    C[Code committed] --> B[Automated Build]
    B --> T[Automated Test]
    T --> D[Deploy to staging/production]
```
CI/CD's whole purpose is to make this chain run automatically, every single time code changes, instead of it being a slow, manual, once-in-a-while event.

*Source (GfG): Introduction to CI/CD — https://www.geeksforgeeks.org/devops/what-is-ci-cd/*

**Previous Written questions:**
- **What is CI/DI development model?** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1333 (ET: BUET)]*

## CMMI & Software Quality Standards (0, 0)

Since this bank already asks about ISO 9126 quality characteristics as part of design metrics, CMMI — the standard framework for judging an *organisation's* process maturity — is a plausible, closely related next topic.

### What CMMI is

**Capability Maturity Model Integration (CMMI)** rates how mature and disciplined an organisation's software development *process* is — not the software itself, but how consistently and reliably the organisation builds it.

### The five maturity levels

```
Level 1 - Initial     : processes are AD HOC, unpredictable, depend on
                        individual heroics, not documented
Level 2 - Managed        : basic project management exists — planning,
                        tracking, requirements management per project
Level 3 - Defined          : processes are STANDARDISED and documented
                        across the WHOLE organisation, not just per project
Level 4 - Quantitatively    : the process is measured and controlled using
           Managed             precise statistics/metrics
Level 5 - Optimizing           : the organisation continuously improves its
                        process using quantitative feedback and new
                        techniques
```

### Why it matters in practice

```
Many government and large enterprise contracts REQUIRE a minimum CMMI
level before a vendor is even considered
Higher CMMI level generally correlates with fewer defects, more
predictable schedules and costs
```

| Level | Focus | Analogy |
|---|---|---|
| 1 | Chaos, individual effort | No recipe, just cooking on instinct |
| 3 | Standard, documented process | Everyone uses the same recipe |
| 5 | Continuous improvement | The recipe itself keeps getting refined |

```mermaid
flowchart LR
    L1[1 Initial] --> L2[2 Managed]
    L2 --> L3[3 Defined]
    L3 --> L4[4 Quantitatively Managed]
    L4 --> L5[5 Optimizing]
```
Each level builds on the one before it — an organisation cannot skip straight to "continuously optimising" a process it has not even standardised yet.

*Source (GfG): Capability Maturity Model Integration (CMMI) — https://www.geeksforgeeks.org/software-engineering/capability-maturity-model-integration-cmmi/*

## COCOMO Model & Effort Estimation (0, 0)

Since Function Point Analysis is already covered in this bank's Cost Estimation topic, COCOMO — the other classic effort-estimation model — is a very plausible, closely related next question.

### What COCOMO is

The **Constructive Cost Model (COCOMO)**, proposed by Barry Boehm in 1981, estimates a project's **effort** (in person-months), **cost** and **schedule** from its estimated **size**, measured in KLOC (thousands of lines of code).

### Basic COCOMO formula

```
Effort (person-months) = a x (KLOC)^b
Development Time (months) = c x (Effort)^d

Project types (each with its own a, b, c, d constants):
    Organic       : small, simple, familiar team, flexible requirements
    Semi-detached   : medium size and complexity, mixed team experience
    Embedded          : complex, tightly constrained by hardware/deadlines
```

### The three COCOMO levels of detail

```
Basic COCOMO         : a rough, early estimate from KLOC alone
Intermediate COCOMO     : adds "cost drivers" (attributes like required
                        reliability, team experience, tool use) to refine
                        the basic estimate
Detailed COCOMO           : applies cost drivers to EACH PHASE of the
                        project separately, for the most precise estimate
```

### COCOMO II

An updated version accounting for modern practices (object-oriented development, reuse, rapid prototyping) that the original 1981 model did not anticipate.

| Point | COCOMO | Function Point Analysis |
|---|---|---|
| Size measured in | KLOC (lines of code) | Function points (features/complexity) |
| Language-dependent? | Yes — lines of code varies by language | No |
| Best used | Once code size can be estimated | Very early, before code exists |

```mermaid
flowchart LR
    K[Estimated KLOC] --> F["Effort = a × KLOC^b"]
    F --> T["Time = c × Effort^d"]
```
Everything else in a COCOMO estimate flows from that one starting number — how big, in lines of code, the finished project is expected to be.

*Source (GfG): COCOMO Model - Software Engineering — https://www.geeksforgeeks.org/software-engineering/software-engineering-cocomo-model/*

## Software Configuration Management (0, 0)

Since Version Control (Git) is already covered in this bank, Software Configuration Management — the broader discipline Git is just one tool for — is a plausible, closely related next topic.

### What SCM is

**Software Configuration Management (SCM)** is the umbrella activity of identifying, controlling and tracking every version of a software product's components (code, documentation, tools) throughout its whole life.

### The core SCM activities

```
Configuration identification  : decide WHAT counts as a trackable item
     ("configuration item") — source files, documents, test cases, tools
Version control                 : track every CHANGE to each item over time
Change control                    : a formal process for REVIEWING and
     APPROVING proposed changes before they're made
Configuration auditing               : verify the delivered product
     actually matches what was approved/recorded
Status accounting                       : keep records of every item's
     history, available for reporting
```

### Why SCM is necessary

```
Makes builds REPEATABLE  : exact versions of code/libraries are recorded,
     so the same build can be recreated reliably later
Enables PARALLEL development : several developers/teams can work on
     different branches of the same project at once, safely
Reduces risk of critical bugs  : changes are reviewed and tracked, so
     problems are caught and traced back to their source easily
```

| Point | Version Control (e.g. Git) | Full SCM |
|---|---|---|
| Scope | Tracks source code changes | Tracks code, docs, tests, builds, tools — everything |
| Includes | Commits, branches, merges | Change approval process, audits, status reports |
| Relationship | One PART of SCM | The whole discipline |

```mermaid
flowchart LR
    I[Identify configuration items] --> V[Version control]
    V --> C[Change control - review & approve]
    C --> A[Audit - verify it matches records]
```
Version control (Git) answers "what changed and when"; the rest of SCM answers the bigger question of "was this change actually approved, and does the final product match what we recorded."

*Source (GfG): Objectives of Software Configuration Management — https://www.geeksforgeeks.org/software-engineering/objectives-of-software-configuration-management/*

## Requirements Elicitation Techniques (0, 0)

Since this bank's Requirements Engineering topic already touches on gathering requirements from a busy customer, a dedicated question on the specific *techniques* used to elicit requirements is a plausible, closely related next step.

### What elicitation is

**Requirements elicitation** is the process of actively *gathering* requirements from stakeholders — widely considered the most difficult and error-prone part of requirements engineering, since it depends on effective communication between people who think very differently (business users vs. developers).

### The main techniques

```
Interviews       : one-on-one conversations with a stakeholder, to dig
                   into their specific needs in depth
Surveys/Questionnaires : distributed to MANY stakeholders at once, good
                   for gathering breadth of opinion quickly
Focus Groups        : small groups discuss needs together, surfacing
                   ideas one person alone might miss
Observation            : watching stakeholders actually DO their current
                   work, to catch needs they wouldn't think to mention
Prototyping               : build a rough working MODEL early, to get
                   concrete feedback rather than abstract descriptions
Brainstorming                : open group idea generation, useful early
                   when the problem itself isn't fully understood yet
FAST (Facilitated Application : customers and developers work TOGETHER as
   Specification Technique)     one team in structured meetings
```

### Why it's hard

```
Stakeholders often don't know exactly what they want until they SEE
     something concrete (which is why prototyping helps so much)
Different stakeholders WANT different, sometimes conflicting, things
Business users and developers speak different "languages" — technical
     vs domain terminology
Requirements change as the business itself changes, even mid-project
```

### Choosing the right technique — a worked scenario

```
"A customer says they're too busy to meet."

Solutions: send a short, focused SURVEY instead of requesting a long
meeting; offer OBSERVATION of their existing workflow (less of their
time than an interview); or ask for just 15 minutes for a highly
structured, prepared interview instead of an open-ended one.
```

| Technique | Best when |
|---|---|
| Interview | Deep understanding of one stakeholder's needs is needed |
| Survey | Many stakeholders, limited time each |
| Observation | Users can't clearly articulate their own workflow |
| Prototyping | Requirements are vague or hard to describe in words |

```mermaid
flowchart LR
    S[Stakeholders] --> T{Elicitation technique}
    T --> I[Interviews]
    T --> P[Prototyping]
    T --> O[Observation]
    I --> R[Documented requirements]
    P --> R
    O --> R
```
Different techniques suit different situations — a skilled requirements engineer picks (or combines) the technique that fits the stakeholder's availability and how clearly they can already articulate what they need.

*Source (GfG): Requirements Elicitation - Software Engineering — https://www.geeksforgeeks.org/software-engineering/software-engineering-requirements-elicitation/*

## Test-Driven Development (TDD) & BDD (0, 0)

Since this bank already tests unit and integration testing heavily, TDD and BDD — modern development approaches built directly around writing tests — are a very plausible, closely related next topic.

### Test-Driven Development (TDD)

Write the **test before** the code — development is driven by a repeating **Red-Green-Refactor** cycle.
```
1. RED       : write a test for a feature that doesn't exist yet -> it FAILS
2. GREEN        : write the MINIMUM code needed to make that test PASS
3. REFACTOR       : clean up the code, keeping all tests still passing
   (repeat for the next small piece of functionality)
```

### Behavior-Driven Development (BDD)

A **refinement of TDD** that shifts the focus from "does this code work" to "does the system behave the way stakeholders expect" — written so both technical and non-technical people can read it.
```
Given <some initial context>
When  <an event/action occurs>
Then  <an expected outcome should happen>
```
```
Example (Gherkin syntax):
    Given a user is on the login page
    When they enter valid credentials and click "Log in"
    Then they should be redirected to their dashboard
```

### TDD vs BDD

| Point | TDD | BDD |
|---|---|---|
| Focus | Does the CODE work correctly? | Does the SYSTEM behave as expected? |
| Written by/for | Developers | Developers AND non-technical stakeholders |
| Language | Regular test code (e.g. JUnit) | Given-When-Then / Gherkin, human-readable |
| Level | Usually unit-level | Usually feature/behaviour-level |

### Why they're used

```
Tests are written FIRST, so every piece of code has a test from the start
     (rather than tests being an afterthought added later, or skipped)
Forces clearer thinking about REQUIREMENTS before writing implementation
Gives a safety net -- changing code later is safer, since existing tests
     immediately reveal if something broke
BDD specifically improves communication between developers and business
     stakeholders, since everyone can read the same Given-When-Then scenario
```

```mermaid
flowchart LR
    R[Red - write a failing test] --> G[Green - write minimum code to pass]
    G --> Ref[Refactor - clean up, tests still pass]
    Ref --> R
```
The TDD cycle never lets code exist without a test proving it works — the test always comes first, even if it starts out red.

*Source (GfG): What is Test Driven Development (TDD)?, Difference between BDD Vs TDD in Software Engineering — https://www.geeksforgeeks.org/software-engineering/test-driven-development-tdd/, https://www.geeksforgeeks.org/software-engineering/difference-between-bdd-vs-tdd-in-software-engineering/*

## Microservices Architecture (0, 0)

Since this bank's Architecture & Design Patterns topic already covers MVC, microservices — the dominant modern architectural style for large systems — is a very plausible, increasingly common next topic.

### What microservices architecture is

An application is split into many **small, independent services**, each handling one specific business capability, communicating with each other over a network (usually via APIs).

```
Monolithic architecture   : the WHOLE application is ONE single,
     tightly-connected codebase, deployed as one unit
Microservices architecture  : the application is SPLIT into many small
     services, each independently developed, deployed and scaled
```

### Key characteristics

```
Loosely coupled    : each service can be changed without forcing changes
                     on the others
Independently deployable : one service can be updated/redeployed WITHOUT
                     redeploying the whole application
Own data store          : each service often manages its OWN database,
                     rather than sharing one giant database
Polyglot                  : different services can use DIFFERENT
                     languages/frameworks, whichever fits that service best
API Gateway                 : a single entry point that routes incoming
                     requests to the correct microservice
```

### Worked example — an e-commerce platform

```
Product Catalog Service  --\
User Authentication Service --\
Shopping Cart Service          --->  API Gateway  <---  Client app
Payment Service              --/
Order Management Service   --/

Each service has its OWN database and can be deployed/scaled independently.
```

### Monolithic vs Microservices

| Point | Monolithic | Microservices |
|---|---|---|
| Deployment | One unit, all at once | Each service independently |
| Scaling | Scale the WHOLE app | Scale just the busy service |
| Technology | One stack for everything | Different stacks per service, if wanted |
| Complexity | Simpler to start with | More complex — needs network communication, monitoring |
| Fault isolation | One crash can bring down everything | One service failing doesn't necessarily crash the rest |

```mermaid
flowchart TD
    C[Client] --> G[API Gateway]
    G --> S1[Auth Service]
    G --> S2[Catalog Service]
    G --> S3[Payment Service]
```
Microservices trade the simplicity of one codebase for the flexibility of independently scaling and deploying each piece — a trade-off that pays off mainly at large scale.

*Source (GfG): Microservices - GeeksforGeeks, Monolithic Vs Microservices Architecture — https://www.geeksforgeeks.org/system-design/microservices/, https://www.geeksforgeeks.org/software-engineering/monolithic-vs-microservices-architecture/*

## Software Reliability & Fault Tolerance (0, 0)

Since IT Governance & Risk Management is already covered in this bank, software reliability and fault tolerance — how a system keeps working despite failures — is a plausible, closely related next topic.

### Software reliability

The probability that software will work **correctly, without failure**, for a specified period under specified conditions.

### Fault tolerance

The ability of a system to **keep functioning correctly** even when one or more of its components fail.

### Key fault-tolerance techniques

```
TMR (Triple Modular Redundancy) : THREE independent copies of a critical
     component run the SAME calculation simultaneously; a VOTING
     mechanism picks the majority answer, catching a single faulty copy
N-version Programming              : N different teams independently write
     N different implementations of the SAME function; if they disagree,
     the majority result is trusted (catches DESIGN bugs, not just
     hardware faults, since the implementations are genuinely different)
Recovery Blocks                      : a PRIMARY algorithm runs first; if
     it fails an acceptance test, a DIFFERENT backup algorithm takes over
```

### Fault avoidance vs Fault tolerance

```
Fault avoidance   : PREVENT faults from ever being introduced (careful
                    design, code review, formal verification)
Fault tolerance     : ACCEPT that faults will happen anyway, and design
                    the system to keep working despite them
```

| Point | Fault Avoidance | Fault Tolerance |
|---|---|---|
| Strategy | Prevent the fault | Survive the fault |
| Example | Rigorous code review, formal methods | TMR, redundant servers, backup algorithms |
| Cost | Lower runtime cost | Extra hardware/software redundancy needed |

```mermaid
flowchart LR
    C1[Copy 1 of component] --> V{Voter}
    C2[Copy 2 of component] --> V
    C3[Copy 3 of component] --> V
    V --> R[Majority result used]
```
Triple Modular Redundancy accepts that any one copy might occasionally be wrong, and simply outvotes it — the system stays correct as long as at least two of the three copies agree.

*Source (GfG): Basic Fault Tolerant Software Techniques — https://www.geeksforgeeks.org/software-engineering/basic-fault-tolerant-software-techniques/*

## DevSecOps & Security in the SDLC (0, 0)

Since CI/CD & DevOps is already covered in this bank, DevSecOps — building security directly into that same automated pipeline — is a very plausible, closely related next topic.

### What DevSecOps is

Extends **DevOps** (Development + Operations working together) by making **security everyone's responsibility**, built into every stage of the SDLC, instead of being a separate check done only at the very end.

### Traditional security vs DevSecOps

```
Traditional approach    : security testing happens LATE, often just
                          before release — bugs found here are expensive
                          and slow to fix, and can delay the whole launch
DevSecOps approach         : security checks are AUTOMATED and run
                          continuously, at every stage — design, code,
                          build, test, deploy — catching problems EARLY
                          when they're cheap to fix
```

### Where security fits into the pipeline

```
Design       : threat modelling — think about how the system could be attacked
Code           : static analysis (SAST) scans source code for known
              vulnerability patterns, automatically, on every commit
Build            : scan third-party dependencies/libraries for known
              vulnerabilities before they're included
Test               : dynamic analysis (DAST) tests the RUNNING application
              for vulnerabilities, and dedicated security/penetration testing
Deploy               : automated checks on infrastructure configuration
              before release
Operate                 : continuous monitoring for new threats in production
```

### Why it matters

```
Fixing a security flaw found in DESIGN costs far less than fixing the
     SAME flaw found after the product has shipped
Automation means security checks don't slow down frequent CI/CD releases
Shared responsibility means developers, not just a separate security
     team, are watching for vulnerabilities constantly
```

| Point | DevOps | DevSecOps |
|---|---|---|
| Focus | Speed and collaboration (Dev + Ops) | Speed, collaboration AND security |
| Security checked | Often late, separately | Continuously, automated, throughout |
| Responsibility | Dev + Ops | Dev + Ops + Security, shared by all |

```mermaid
flowchart LR
    D[Design] --> C[Code]
    C --> B[Build]
    B --> T[Test]
    T --> Dep[Deploy]
    D -.security check.-> C
    C -.security check.-> B
    B -.security check.-> T
    T -.security check.-> Dep
```
The defining idea of DevSecOps is that dotted line: a security check attached to *every* stage, not one big check bolted on at the very end.

*Source (GfG): What Is DevSecOps? — https://www.geeksforgeeks.org/devops/devsecops/*

## Kanban & Extreme Programming (XP) (0, 0)

Since this bank's SDLC topic already covers Agile and Scrum in depth, the other major Agile frameworks — Kanban and Extreme Programming — are a very plausible, closely related next topic.

### Kanban

A **visual** Agile method that manages workflow using a board of columns (e.g. "To Do," "In Progress," "Done") and limits how much work can be in progress at once.
```
Pull system    : new work is only PULLED IN when there's capacity for it
                (unlike Scrum's fixed-length sprints, Kanban has NO fixed
                iterations — work flows continuously)
WIP limits        : each column has a MAXIMUM number of items allowed,
                forcing the team to finish work before starting more
```

### Extreme Programming (XP)

An Agile methodology focused specifically on **engineering practices** that improve code quality and enable very frequent releases.
```
Test-Driven Development   : write the test before the code
Pair Programming             : two developers work together at ONE
                            workstation — one writes code, the other
                            reviews it in real time
Continuous Integration          : merge and test code changes constantly,
                            multiple times a day
Frequent, small releases           : ship working software very often,
                            in small increments
Simple design                         : always build the simplest thing
                            that could possibly work, avoiding speculative
                            over-engineering
```

### Kanban vs Scrum vs XP

| Point | Kanban | Scrum | XP |
|---|---|---|---|
| Iterations | None — continuous flow | Fixed-length sprints | Short, frequent releases |
| Focus | Visualising & limiting work-in-progress | Roles, ceremonies, sprint planning | Engineering practices, code quality |
| Best for | Steady, ongoing work (support, maintenance) | New product development with regular check-ins | Teams wanting strong technical discipline |

```mermaid
flowchart LR
    Todo["To Do"] --> Prog["In Progress (WIP limit: 3)"]
    Prog --> Done["Done"]
```
Kanban's whole discipline comes from that one WIP limit — a team physically cannot start new work until something already in progress is finished and moves on.

*Source (GfG): Extreme Programming (XP), How Kanban Differ from Other Agile Methodologies? — https://www.geeksforgeeks.org/software-engineering/software-engineering-extreme-programming-xp/, https://www.geeksforgeeks.org/software-engineering/how-kanban-differ-from-other-agile-methodologies/*

## Legacy System Migration & Modernization (0, 0)

Since Software Maintenance is already covered in this bank, what happens when a system becomes too old to simply maintain — legacy migration — is a plausible, closely related next topic.

### What legacy software is

Older software, often built with outdated technology, that is still in active use because it performs **business-critical functions** — too risky or expensive to simply switch off, but increasingly hard to maintain.

### Why organisations migrate away from legacy systems

```
The original technology/platform is no longer supported or maintained
Hard to find developers who still know the old technology
Cannot easily integrate with modern systems (cloud, mobile, APIs)
Slower to add new features, due to outdated, tangled code
```

### Migration strategies

```
Rehost ("lift and shift")  : move the SAME application, largely unchanged,
     onto new infrastructure (e.g. into the cloud) — fastest, least risky,
     but doesn't fix underlying design problems
Replatform                    : make SMALL changes to take advantage of a
     new platform, without a full rewrite
Refactor/Re-architect            : restructure the code significantly,
     often breaking a monolith into microservices, while preserving
     behaviour
Rebuild/Rewrite                     : write a NEW system from scratch,
     highest risk and cost, but removes ALL legacy baggage
Repurchase                            : replace the legacy system entirely
     with an off-the-shelf or SaaS product
```

### The Strangler Pattern — a safer migration approach

Instead of a risky "big bang" rewrite, functionality is moved to the new system **incrementally**, piece by piece, while the old system keeps running the rest — until eventually nothing is left running on the old system, and it can be safely switched off (like a vine "strangling" a tree, growing around it gradually).

| Strategy | Risk | Speed | Fixes design problems? |
|---|---|---|---|
| Rehost | Low | Fast | No |
| Refactor | Medium | Medium | Partially |
| Rebuild | High | Slow | Fully |
| Strangler Pattern | Low (incremental) | Gradual | Yes, over time |

```mermaid
flowchart LR
    L[Legacy System] -->|piece 1| N[New System]
    L -->|piece 2| N
    L -->|piece 3| N
    L -.shrinking.-> X[Eventually retired]
```
The Strangler Pattern deliberately trades a single risky rewrite for many small, safe steps — the legacy system keeps running the whole time, shrinking piece by piece until nothing is left.

*Source (GfG): What is Legacy Software?, Strangler Pattern in Micro-services — https://www.geeksforgeeks.org/software-engineering/what-is-legacy-software/, https://www.geeksforgeeks.org/system-design/strangler-pattern-in-micro-services-system-design/*

## Technical Debt Management (0, 0)

Since Code Smells & Refactoring is already covered in this bank, Technical Debt — the broader concept that motivates refactoring in the first place — is a very plausible, closely related next topic.

### What technical debt is

The implied future cost of choosing a **quick, easy** solution now instead of a **better, slower** one — like a financial debt, it has to be "paid back" eventually (usually through refactoring), and it accumulates "interest" (extra difficulty) the longer it's left unpaid.

### Types of technical debt

```
Planned (deliberate) debt    : the team KNOWINGLY takes a shortcut, aware
     of the cost, usually to hit an urgent deadline — a conscious trade-off
Unintentional debt              : arises from POOR practices — bad coding,
     inconsistent design, lack of code review — not a deliberate choice
Environmental (bit rot) debt      : code that was FINE when written
     becomes outdated as the surrounding environment changes — new
     frameworks, libraries or hardware make the old approach obsolete
```

### Why it matters

```
Deliberately taking on SOME debt to hit a deadline can be a reasonable
     business decision — as long as it's tracked and repaid later
Left unmanaged, debt compounds: each new feature built on top of messy
     code gets HARDER and SLOWER to add
Eventually, unmanaged debt can make a codebase so fragile that almost
     all effort goes into fighting old problems instead of building new
     features
```

### Managing technical debt

```
Track it explicitly    : keep a visible backlog of known shortcuts/debt
                         items, don't let them become invisible
Refactor continuously     : pay down debt in small, regular increments,
                         rather than letting it pile up for a rare "big
                         cleanup" that never happens
Maintain documentation      : a knowledge base helps future developers
                         understand WHY a shortcut was taken, making it
                         safer to fix later
```

| Point | Financial debt | Technical debt |
|---|---|---|
| Taken on for | Immediate cash/goods | Immediate speed |
| "Interest" | Money owed over time | Code gets harder to change over time |
| Repayment | Paying back the loan | Refactoring |
| Reasonable if | Managed and planned | Deliberate, tracked and eventually paid down |

```mermaid
flowchart LR
    S[Shortcut taken now] --> D[Technical debt accrued]
    D -->|unpaid, compounds| H[Harder & slower future changes]
    D -->|refactored, repaid| C[Clean, maintainable code]
```
Like financial debt, a little technical debt taken on deliberately and repaid promptly is manageable — the danger is debt that accumulates silently and is never repaid.

*Source (GfG): Understanding Technical Debt in Software Engineering — https://www.geeksforgeeks.org/understanding-technical-debt-in-software-engineering/*
