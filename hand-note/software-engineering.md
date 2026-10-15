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

![The four levels of software testing stacked bottom to top with arrows pointing upward: Unit Testing at the bottom, then Integration Testing, then System Testing, then Acceptance Testing at the top](images/testing-levels.webp)

*Read it bottom to top — that is the order in which testing actually happens, and each level tests something bigger than the one below. **Unit testing**: one function, method or class in isolation, normally written by the **developer**, often with stubs and drivers standing in for missing neighbours. **Integration testing**: whether modules talk to each other correctly (approaches: **big bang, top-down using stubs, bottom-up using drivers, sandwich**). **System testing**: the complete integrated product against the requirements, including non-functional checks like performance and security. **Acceptance testing**: the **customer or end user** confirms it meets the business need — this is where **alpha** (at the developer's site) and **beta** (at the user's site) testing sit. Do not confuse these **levels** (when you test) with testing **types** such as regression, smoke or security testing (what you test for). (Diagram: GeeksforGeeks, "Levels of Software Testing".)*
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

![Spiral model diagram: a spiral crossing four quadrants labelled 1. Objectives determination and identify alternative solutions, 2. Identify and resolve Risks, 3. Develop next version of the Product, and 4. Review and plan for the next Phase](images/spiral-model.webp)

*The spiral is the point of the picture: **each loop is one complete pass through all four quadrants, and the loop gets bigger every time** as the product grows. Going clockwise from the top left: **set objectives**, **identify and resolve risks** (usually by building a prototype), **develop and test this version**, then **review with the customer and plan the next loop**. What makes the spiral model distinctive is **quadrant 2 — it is the only classical model with risk analysis built into every cycle**, which is why it suits large, expensive, high-risk projects. The cost of that is heavy effort in planning and the need for genuine risk-assessment expertise, so it is overkill for small projects. (Diagram: GeeksforGeeks, "Software Engineering - Spiral Model".)*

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

![Software Development Life Cycle diagram showing the phases in order: planning and requirement analysis, defining requirements, design, development or coding, testing, and deployment and maintenance](images/sdlc-phases.webp)

*The **SDLC** is the backbone every process model rearranges. The phases run **requirements -> design -> implementation (coding) -> testing -> deployment -> maintenance**. What separates the models is *how* they traverse these phases: the **Waterfall** model goes through them once, strictly in order, with no going back — simple and easy to manage, but a requirement discovered late is very expensive. **Iterative and Incremental** models repeat the cycle, delivering a working slice each time. The **Spiral** adds risk analysis to every loop. **Agile** runs very short cycles with constant customer feedback. One figure worth remembering: **maintenance typically consumes the largest share of a system's total lifetime cost**, which is why design quality matters far more than coding speed. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*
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

## Software Architecture & Design Patterns (MVC) (3, 14)

A **design pattern** is a proven, reusable, general solution to a commonly occurring design problem — not finished code, but a template for structuring a solution.

GfG: "Design patterns are **reusable solutions to common software design problems** that help developers build cleaner and more maintainable systems." They are **blueprints**, not ready code. The famous catalogue of **23 patterns** comes from the "**Gang of Four (GoF)**" book *Design Patterns* (1994) by Gamma, Helm, Johnson and Vlissides (not from GfG).

**Analogy:** a house plan for a "2-bedroom flat" is not a house, but any builder can reuse it and adapt it. A design pattern is the same for code.

### Software architecture vs design pattern

| Point | Software architecture (architectural pattern) | Design pattern |
|---|---|---|
| Level | Whole system (big picture) | Inside one part of the code (classes/objects) |
| Decides | Main components, how they talk, deployment | How a few classes are arranged to solve one problem |
| Examples | Layered, client-server, MVC, microservices, event-driven | Singleton, Factory, Observer, Facade |
| Changed by | Hard to change later | Easier to change |

**Name a few architectures (GfG list of 10 architecture patterns):**

| Architecture | Idea in one line | Example |
|---|---|---|
| **Layered (n-tier)** | Layers stacked: presentation → business → persistence → database; each layer only talks to the one below | E-commerce site |
| **Client–server** | Clients request, server responds (2-tier, 3-tier) | Email, web |
| **Event-driven** | Components react to events asynchronously | Notification system |
| **Microkernel (plug-in)** | Small core + plug-ins | IDE like Eclipse, browsers |
| **Microservices** | Many small independent services, each with its own data | Netflix, Daraz |
| **Space-based** | Data kept in shared in-memory grid to avoid DB bottleneck | High-traffic bidding |
| **Master–slave** | Master gives work, slaves do it and return results | Database replication |
| **Pipe–filter** | Data flows through a chain of filters | Compiler phases, Unix pipes |
| **Broker** | A broker routes requests between clients and servers | Message brokers (RabbitMQ) |
| **Peer-to-peer** | Every node is both client and server | BitTorrent |
| **MVC** | Model, View, Controller separation | Web frameworks (Laravel, Django, Spring MVC) |

### Why use design patterns — advantages (GfG)

- **Reusability:** apply the same solution in many projects.
- **Standard vocabulary:** saying "use a Singleton" explains a whole design in one word.
- **Proven, tested solution** → fewer design mistakes.
- **Faster development** — no need to solve the same problem again.
- **Flexible and maintainable** code (low coupling, high cohesion).

**Disadvantages (not from GfG):** can add extra classes and complexity; misuse ("pattern for everything") over-engineers small programs; needs experience to choose the right pattern.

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

Fuller GfG list with use cases:

| Category | Pattern | One-line idea | Typical use |
|---|---|---|---|
| Creational | **Singleton** | Only one instance + global access | Logger, DB connection, config |
| Creational | **Factory Method** | Subclass decides which object to create | UI element factory |
| Creational | **Abstract Factory** | Creates **families** of related objects | Cross-platform UI themes |
| Creational | **Builder** | Build complex object step by step | `StringBuilder`, config objects |
| Creational | **Prototype** | Create new object by **cloning** | Game objects |
| Creational | Object Pool | Reuse expensive objects | Connection pool, thread pool |
| Structural | **Adapter** | Convert one interface to another | Legacy system, 3-pin to 2-pin plug |
| Structural | **Decorator** | Add behaviour at run time | `BufferedReader` around `FileReader` |
| Structural | **Facade** | Simple interface to complex subsystem | Library API wrapper |
| Structural | **Composite** | Tree of objects, treat leaf and group the same | **File system, org chart, menus** |
| Structural | **Proxy** | Placeholder controlling access | Lazy loading, caching, security |
| Structural | **Bridge** | Separate abstraction from implementation | Device drivers |
| Structural | **Flyweight** | Share common data to save memory | Characters in a text editor |
| Behavioral | **Observer** | One-to-many notification | Events, MVC, notifications |
| Behavioral | **Strategy** | Swap algorithms at run time | Payment by card / bKash / cash |
| Behavioral | **Command** | Request as an object | Undo/redo |
| Behavioral | **Chain of Responsibility** | Pass request along handlers | Loan approval workflow |
| Behavioral | **Template Method** | Skeleton in base class, steps in subclasses | Frameworks, data pipelines |
| Behavioral | **Iterator** | Traverse without exposing structure | Collections |
| Behavioral | **State** | Behaviour changes with internal state | ATM states, vending machine |
| Behavioral | **Mediator** | Central object handles communication | Chat room, air-traffic control |
| Behavioral | **Memento** | Save and restore state | Undo, rollback |
| Behavioral | **Visitor** | Add new operation without changing classes | Compilers (AST) |

GoF count: **5 creational + 7 structural + 11 behavioral = 23** (not from GfG).

"**Design pattern for hierarchical structure**" → **Composite pattern** (tree / part-whole hierarchy).

### Singleton pattern (with code)

GfG: "The Singleton Design Pattern ensures that a class has **only one instance** and provides a **global access point** to it."

**Three key parts:**

1. **Private static member** that holds the one instance.
2. **Private constructor** so no one outside can call `new`.
3. **Public static `getInstance()`** method that creates the object the first time and returns the same object afterwards.

```java
class Singleton {
    private static Singleton instance;      // 1. holds the single object
    private Singleton() {}                  // 2. blocks "new Singleton()" outside
    public static Singleton getInstance() { // 3. global access point
        if (instance == null)               //    first call: create it
            instance = new Singleton();
        return instance;                    //    later calls: same object
    }
}
// Singleton a = Singleton.getInstance();
// Singleton b = Singleton.getInstance();
// System.out.println(a == b);   // prints: true
```

**Thread-safe variants (GfG):**

| Variant | Idea |
|---|---|
| `synchronized getInstance()` | Simple, but slow (locks every call) |
| **Eager initialization** | `private static Singleton instance = new Singleton();` — created at class load |
| **Double-checked locking** | Check `null`, lock, check again — efficient (field should be `volatile`) |
| **Static inner class** (Bill Pugh) | Inner class holds `INSTANCE`; lazy and thread-safe — best plain-Java way |
| **Enum singleton** | `enum Singleton { INSTANCE; }` — safe against serialization and reflection |

```java
public static Singleton getInstance() {        // double-checked locking
    if (instance == null) {
        synchronized (Singleton.class) {
            if (instance == null)
                instance = new Singleton();
        }
    }
    return instance;
}
```

- **Use cases:** logger, configuration manager, database connection, thread pool, printer spooler.
- **Advantages:** one consistent instance, saves memory, easy global access.
- **Disadvantages:** tight coupling, hard to unit test (global state), unsafe in multithreading if written carelessly.

### Factory Method — basic example

```java
interface Payment { void pay(int amt); }
class Card  implements Payment { public void pay(int a){ System.out.println("Card " + a); } }
class Bkash implements Payment { public void pay(int a){ System.out.println("bKash " + a); } }

class PaymentFactory {
    static Payment create(String type) {      // client never writes "new Card()"
        if (type.equals("card")) return new Card();
        return new Bkash();
    }
}
// PaymentFactory.create("card").pay(500);   -> Card 500
```

### Observer — basic example

```java
interface Observer { void update(String news); }
class Subject {
    private java.util.List<Observer> list = new java.util.ArrayList<>();
    void attach(Observer o) { list.add(o); }
    void notifyAll(String n) { for (Observer o : list) o.update(n); }  // one-to-many
}
```

### Template Method pattern — the "same calling sequence, different implementation" scenario

**Scenario (BPSC 2022):** new child classes are added often from one base class; every child calls the steps in the **same order**, but each step's **implementation differs**. → Use the **Template Method pattern**.

GfG: Template Method "defines the **skeleton of an algorithm** in a superclass and leaves the details to be implemented by the child classes." Parts: an **abstract class**, a **template method** (often `final`) that calls the steps in fixed order, and **abstract / hook methods** that subclasses fill in.

```java
abstract class ReportGenerator {
    public final void generate() {   // template method: order is fixed
        readData();
        process();
        print();
    }
    abstract void readData();        // steps differ per child
    abstract void process();
    void print() { System.out.println("Printing report"); }  // common step (hook)
}
class PdfReport extends ReportGenerator {
    void readData() { System.out.println("Read from DB"); }
    void process()  { System.out.println("Format as PDF"); }
}
class ExcelReport extends ReportGenerator {
    void readData() { System.out.println("Read from CSV"); }
    void process()  { System.out.println("Format as Excel"); }
}
// new PdfReport().generate();  -> Read from DB / Format as PDF / Printing report
```

**Reasons:** (1) calling order is written once in the base class and cannot be broken; (2) a new child class only overrides the varying steps — open for extension, closed for modification; (3) common code is not duplicated. (Strategy would be chosen if the whole algorithm must be swapped at run time using composition instead of inheritance.)

### Composite pattern (UML)

GfG: composes objects into **tree structures** for **part-whole hierarchies**, and lets clients treat single objects and groups **uniformly**. Parts: **Component** (common interface), **Leaf** (e.g. File, no children), **Composite** (e.g. Directory, holds children).

```
          +----------------------+
          |   <<interface>>      |
          |     Component        |<-----------------+
          | + operation()        |                  |
          +----------------------+                  |  children
               ^            ^                       |  0..*
               |            |                       |
     +---------+---+   +----+------------------+    |
     |    Leaf     |   |      Composite        |<>--+
     | operation() |   | - children: List      |
     +-------------+   | + add(Component)      |
                       | + remove(Component)   |
                       | + operation()  // calls operation() of each child
                       +-----------------------+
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

**GfG details:**

- **Model:** data and business rules; answers requests for information.
- **View:** shows data; it is "**passive** and does not directly interact with the Model" (in the strict version).
- **Controller:** the middleman — receives input, does **validation and data transformation**, updates the Model and chooses the View.

**GfG communication flow (7 steps):**

1. User interacts with the View (click, type).
2. View forwards the input to the Controller.
3. Controller processes it and updates the Model.
4. Model notifies that data changed.
5. View gets the updated data.
6. Controller updates the View.
7. View renders the new screen.

**GfG e-commerce example:** Model = products, accounts, orders; View = product page, cart page, order details; Controller = login, checkout, request handling.

**GfG code (Python, student management):**

```python
class Student:                         # MODEL: data only
    def __init__(self):
        self.__rollNo = ""
        self.__name = ""
    def getName(self): return self.__name
    def setName(self, n): self.__name = n
    def getRollNo(self): return self.__rollNo
    def setRollNo(self, r): self.__rollNo = r

class StudentView:                     # VIEW: display only
    def printStudentDetails(self, name, roll):
        print('Student:'); print('Name:' + name); print('Roll No:' + roll)

class StudentController:               # CONTROLLER: links the two
    def __init__(self, model, view):
        self.model, self.view = model, view
    def setStudentName(self, n): self.model.setName(n)
    def updateView(self):
        self.view.printStudentDetails(self.model.getName(), self.model.getRollNo())

s = Student(); s.setName('Lokesh Sharma'); s.setRollNo('15UCS157')
c = StudentController(s, StudentView())
c.updateView()                         # prints Lokesh Sharma
c.setStudentName('Vikram Sharma')
c.updateView()                         # prints Vikram Sharma, same roll
```

Output:

```
Student:
Name:Lokesh Sharma
Roll No:15UCS157
Student:
Name:Vikram Sharma
Roll No:15UCS157
```

**MVC advantages (GfG):** separation of concerns, parallel development, **testability** (business logic tested alone), scalability, components changed independently.
**MVC limitations (GfG):** extra complexity for small apps, needs upfront planning, learning curve, more files and classes.
**When to use:** larger, team-based apps that change often. Frameworks: Laravel (PHP), Django (MTV variant), Spring MVC, ASP.NET MVC, Ruby on Rails.

**Why proper MVC structure is essential in web apps (QA view):** each layer can be tested alone (unit-test Models, UI-test Views); a UI redesign does not break business rules; security checks sit in one place (Controller/Model), not scattered in pages; several developers work without conflicts; bugs are easy to locate; the same Model can serve web, mobile and API views.

#### Login system communication in MVC

```
   User         LoginView      LoginController     UserModel        Database
    |            (VIEW)         (CONTROLLER)        (MODEL)             |
    |--username+-->|                 |                |                |
    |  password    |--submit(u,p)--->|                |                |
    |              |     [validate input: not empty, format]  (self)    |
    |              |                 |--authenticate->|                |
    |              |                 |                |--SELECT hash-->|
    |              |                 |                |<--stored hash--|
    |              |                 |<--true/false---|                |
    |   == alt: VALID ============================================     |
    |              |<--redirect to   |                |                |
    |              |   DashboardView |                |                |
    |   == alt: INVALID ==========================================     |
    |              |<--show "Invalid |                |                |
    |              |   credentials"  |                |                |
```

| Component | Responsibility | What it must NOT do |
|---|---|---|
| **View** | **display** the form and the result; collect input | no business logic, no database access |
| **Controller** | **receive input, validate format, decide what happens next**, pick the view | hold data or persistence rules |
| **Model** | **data and business rules** — authenticate against the store | know anything about the UI |

**Notice the View never speaks to the Model or the Database directly** — every arrow from
the View goes to the Controller first. That is the discipline MVC enforces, and it is why
the same Model can serve a web page, a mobile app and an API unchanged.

**Input validation sits in the Controller** (is the field empty, is the format sensible),
while the **credential check sits in the Model** (is this actually the right password) — a
split examiners like to probe. Related patterns: **MVP** replaces the controller with a
presenter that updates the view directly, and **MVVM** adds two-way data binding.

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

Full demo class asked in the BPDB question (adds a `Rectangle`):

```java
class Rectangle implements Shape { public void draw() { System.out.println("Rectangle::draw()"); } }

public class FacadePatternDemo {
    public static void main(String[] args) {
        ShapeMaker shapeMaker = new ShapeMaker();
        shapeMaker.drawCircle();     // delegates to Circle.draw()
        shapeMaker.drawSquare();     // delegates to Square.draw()
    }
}
```

Output: `Circle` then `Square`. **Point to write:** the facade hides the subsystem classes; the client depends on one simple class, so coupling is low.

### Structure chart

A design tool showing a program broken down into a **hierarchy** of modules — which module calls which — used to plan a system's top-down structure before coding begins.

- Boxes = modules; lines = calls (top module calls lower ones).
- Small arrows show data passed: **open circle arrow = data couple**, **filled circle arrow = control flag**.
- A diamond = conditional call; a curved arrow = loop (repeated call).

**ATM software structure (structure chart):**

```
                       +------------------+
                       |   ATM Main       |
                       +------------------+
        +----------+-----------+-----------+------------+
        |          |           |           |            |
  +-----------+ +--------+ +-----------+ +---------+ +-----------+
  |Read Card  | |Verify  | |Select     | |Dispense | |Print      |
  |           | |PIN     | |Transaction| |Cash     | |Receipt    |
  +-----------+ +--------+ +-----------+ +---------+ +-----------+
                                |
             +---------+--------+--------+----------+
             |         |                 |          |
        +--------+ +---------+    +----------+ +---------+
        |Withdraw| |Balance  |    |Transfer  | |Change   |
        |        | |Enquiry  |    |          | |PIN      |
        +--------+ +---------+    +----------+ +---------+
```

![MVC architecture diagram: the End User sends a Request to the Controller and gets a Response back; the Controller fetches data from the Model and fetches presentation from the View; the Model handles data logic and interacts with the Database, the View handles data presentation and is dynamically rendered, and the Controller handles request flow but never handles data logic](images/mvc-architecture.webp)

*Read the labels inside each box — they are the exam answer. **Model: handles the data logic and talks to the database.** **View: handles presentation only, and is rendered dynamically.** **Controller: handles the request flow and never handles data logic.** Follow one request: the user hits the **Controller**, which asks the **Model** for data and the **View** for presentation, then returns the response. The payoff is **separation of concerns** — you can redesign the whole user interface without touching the business logic, and swap the database without touching the screens. Note the user never reaches the Model directly; everything goes through the Controller. (Diagram: GeeksforGeeks, "MVC Architecture - System Design".)*
The Controller is the only part that talks to both the Model and the View directly, keeping the data logic and the display logic from ever depending on each other.

### Related design principles (GfG "advanced" list)

- **SOLID:** Single responsibility, Open/closed, Liskov substitution, Interface segregation, Dependency inversion.
- **DRY** (Don't Repeat Yourself), **KISS** (Keep It Simple), **YAGNI** (You Aren't Gonna Need It).
- **Favour composition over inheritance**; **Dependency Injection**; **Repository pattern**; MVVM (Model-View-ViewModel) as an MVC variant.

### Common exam traps & quick MCQ facts

- Hierarchical / tree / part-whole structure → **Composite**.
- Only one object of a class → **Singleton** (private constructor + static `getInstance()`).
- Incompatible interfaces → **Adapter**; simplified interface to a subsystem → **Facade**.
- Add features at run time without subclassing → **Decorator**.
- One-to-many notification → **Observer** (used inside MVC between Model and View).
- Same steps order, different implementations in subclasses → **Template Method**.
- Swap whole algorithm at run time → **Strategy**.
- Create by cloning → **Prototype**; families of objects → **Abstract Factory**.
- GoF = 23 patterns in 3 groups: creational (5), structural (7), behavioral (11).
- MVC: Model = data/logic, View = UI, Controller = input handling; MVC itself is an **architectural** pattern.
- In an MCQ "which is a design pattern?" → pick Singleton / Factory / Observer / MVC — not "Waterfall", "Agile", or "Bubble sort".
- Structure chart = hierarchy of modules; DFD = flow of data (do not confuse).

### How to answer the previous questions

- **Design pattern for hierarchical structure:** Composite.
- **Which is a design pattern? (MCQ):** choose the GoF name (Singleton, Factory, Observer, Adapter…) or MVC.
- **Why maintain proper MVC structure in web apps:** separation, testability, security in one place, parallel work, easy maintenance (list above).
- **What is MVC / write the MVC pattern / explain MVC with figure / MVC framework and advantages:** 3 components, 7-step flow, mermaid figure, advantages and limitations, example framework.
- **Name a few architectures:** layered, client-server, MVC, microservices, event-driven, pipe-filter, broker, P2P, microkernel, master-slave.
- **What is a design pattern + advantages:** GfG definition + advantages list.
- **Define design pattern + singleton:** definition + 3 parts + Java code + uses.
- **Facade ShapeMaker scenario:** write Shape, Circle, Square/Rectangle, ShapeMaker and FacadePatternDemo code + output.
- **Same calling sequence, different implementation:** Template Method — code and 3 reasons.
- **ATM software structure:** draw the structure chart above.
- **Login communication in MVC:** the sequence diagram above.
- **List basic design patterns with example codes:** the 3-category table + Singleton, Factory and Observer code.
- **UML of composite pattern** (asked under UML too): Component/Leaf/Composite diagram above.

*Source (GfG): Design Patterns Tutorial, MVC Design Pattern, Singleton Method Design Pattern, Template Method Design Pattern, Types of Software Architecture Patterns — https://www.geeksforgeeks.org/system-design/software-design-patterns/, https://www.geeksforgeeks.org/system-design/mvc-design-pattern/, https://www.geeksforgeeks.org/system-design/singleton-design-pattern/, https://www.geeksforgeeks.org/system-design/template-method-design-pattern/, https://www.geeksforgeeks.org/software-engineering/types-of-software-architecture-patterns/*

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

![UML class notation: a box for the class Car divided into three compartments — the Name compartment at the top, an Attributes compartment listing -make: String, -model: String and -year: int, and an Operations compartment listing +start(): void, +stop(): void and +drive(in speed: int): void, with arrows pointing out the visibility notation](images/uml-class-notation.webp)

*Every UML class box has the **same three compartments: Name, Attributes, Operations**, and that structure alone answers most class-diagram questions. The symbols in front of each member are the **visibility notation**: **`-` private**, **`+` public**, **`#` protected** and **`~` package**. Attributes are written **name : type** and operations **name(parameters) : returnType**. Note the `in` keyword in `drive(in speed: int)` — that is parameter directionality (`in`, `out`, `inout`). A **static** member is shown underlined, and an **abstract** class or method is shown in italics. (Diagram: GeeksforGeeks, "Unified Modeling Language (UML) Class Diagrams".)*

- **Association:** Customer places Orders (1 to many); Order contains Products.
- **Inheritance:** CreditCardPayment, MobileBankingPayment and CashPayment are kinds of Payment.

#### (c) Library management class diagram

![UML class diagram example showing an Animal superclass with subclasses connected by inheritance arrows, each class box divided into name, attributes and operations compartments](images/uml-class-example.webp)

*A worked class diagram. Each box carries the three compartments (**name, attributes, operations**) and the lines between boxes state the relationship. Reading one of these is a standard exam task, so practise naming three things at once: **the classes**, **the multiplicity on each association** (`1`, `0..1`, `1..*`, `*`), and **the relationship type** from the arrowhead — a **hollow triangle for inheritance**, a **hollow diamond for aggregation**, a **filled diamond for composition**. The class diagram is the most used UML diagram because it maps almost directly onto code: classes become classes, attributes become fields, operations become methods. (Diagram: GeeksforGeeks, "UML Class Diagrams".)*

#### (d) Token-ring LAN (Bangladesh Bank 2023)

Nouns → Node (name, next), Workstation, Server, Printer, Packet (originator, destination, content), LAN. "Workstations originate; servers and printers receive" → generalization from Node. "Refers to its next node" → self-association on Node. "LAN is a circular configuration of nodes" → LAN aggregates Nodes.

![UML class diagram relationships chart showing the notation for association, aggregation, composition, inheritance or generalisation, realisation and dependency, each drawn with its distinctive line and arrowhead](images/uml-class-relationships.webp)

*The lines between classes carry as much meaning as the boxes, and exams test the arrowheads. **Association** — a plain line, meaning the two classes simply know each other. **Aggregation** — a **hollow diamond**, a "has-a" where the part can outlive the whole (a Department has Employees; delete the department and the employees still exist). **Composition** — a **filled diamond**, a stronger "owns-a" where the part dies with the whole (a House has Rooms). **Inheritance / Generalisation** — a **hollow triangle arrow** pointing at the parent, an "is-a". **Realisation** — a dashed line with a hollow triangle, a class implementing an interface. **Dependency** — a dashed arrow, a temporary "uses" relationship. The one to get right is **hollow diamond = aggregation, filled diamond = composition**. (Diagram: GeeksforGeeks, "UML Class Diagrams".)*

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

![UML sequence diagram example for an emotion-based music player, with lifelines for the user, the device or app, the webcam and the database; solid arrows carry synchronous calls, dashed arrows carry replies, and one self-message shows the device performing face detection internally](images/uml-sequence-example.webp)

*A sequence diagram answers **"in what order do the objects talk?"**. The vertical dashed line under each box is a **lifeline** (time runs downward); the narrow rectangle on it is an **activation bar**, showing when that object is busy. The arrow styles are examined: a **solid arrowhead is a synchronous call** (the sender waits for the reply), an **open arrowhead is asynchronous** (the sender carries on), and a **dashed arrow is the return message**. An arrow that loops back to its own lifeline is a **self message** — here the device runs face detection on itself. Conditions are written in square brackets as **guards**. (Diagram: GeeksforGeeks, "UML Sequence Diagrams".)*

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

```
              +---------------------------+
              |  <<interface>> Component  |
              |  + operation()            |
              +-------------+-------------+
                           /_\
              +-------------+-------------+
              |                           |
     +-----------------+        +---------------------------+
     |      Leaf       |        |       Composite           |
     | + operation()   |        | - children : Component[]  |
     +-----------------+        | + add(Component c)        |
      a single object           | + remove(Component c)     |
      with no children          | + operation()  <-- calls  |
                                |     operation() on each   |
                                |     child, recursively    |
                                +-------------+-------------+
                                              |  0..*
                                              +------> Component  (back to the top)
```

**This is the Composite pattern**, and the loop at the bottom is its whole idea: a
**Composite holds a collection of Components — which may themselves be Composites** — so
the structure nests to any depth.

**Why it matters: the client treats a single object and a whole tree identically.** Calling
`operation()` on a Leaf does one thing; calling it on a Composite quietly recurses through
every child. The caller never needs to ask "is this one item or a group?", which removes
whole branches of conditional code.

The everyday examples are **files and folders** (a folder's `size()` is the sum of its
contents), **UI containers holding widgets**, and **menus containing sub-menus**. It is a
**structural** pattern — the three GoF families being **creational** (Singleton, Factory,
Builder), **structural** (Composite, Adapter, Decorator, Facade) and **behavioural**
(Observer, Strategy, Command).

The Composite holds a list of Components (aggregation) and is itself a Component, so trees of any depth can be built (e.g. Folder contains Files and Folders).

![UML diagram classification tree: UML Diagrams split into Behavioral and Structural; Behavioral branches to Use Case, Activity, State and Interaction, where Interaction further branches to Sequence, Communication, Interaction and Timing; Structural branches to Implementation (Component, Deployment) and to Package, Class, Object and Composite](images/uml-diagram-types.webp)

*Learn this split first, because the usual exam question is simply "which category does X belong to?". **Structural diagrams show what the system IS** — the static parts and how they are arranged: **Class, Object, Component, Deployment, Package, Composite Structure**. **Behavioural diagrams show what the system DOES** — how it behaves over time: **Use Case, Activity, State Machine**, plus the **Interaction** family (**Sequence, Communication, Timing, Interaction Overview**). Note that **Sequence and Communication are both interaction diagrams showing the same information differently** — sequence emphasises time order down the page, communication emphasises the links between objects. (Diagram: GeeksforGeeks, "Unified Modeling Language (UML) - Introduction".)*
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

## Software Requirements Engineering (1, 10)

**Requirements engineering** is the process of discovering, documenting and managing exactly what a software system must do, before (and while) it is built.

In GfG's words, requirements engineering is "the process of identifying, eliciting, analyzing, specifying, validating, and managing the needs and expectations of stakeholders for a software system".

**Real-life analogy:** before a builder makes a house, the owner and the architect agree on how many rooms, where the kitchen goes and the budget. If this step is skipped, the house is built "wrong" and fixing it later is very costly. Requirements engineering is that agreement step for software.

### What is a requirement? (IEEE 729 definition)

According to IEEE standard 729, a requirement is:
- a condition or capability needed by a user to solve a problem or achieve an objective;
- a condition or capability that a system must meet to satisfy a contract, standard, specification or other formal document;
- a documented representation of either of the above.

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

### Types (classification) of software requirements

GfG lists **three main types**:

| Type | What it says | Example |
|---|---|---|
| **Functional** | What the software must do: inputs, operations, outputs. Also called *functional specifications*. Directly visible in the product. | Login with username/password; search products by name or category; generate a sales report for a date range |
| **Non-functional** | How well the system does it: quality attributes and constraints | 1,000 transactions per second; 99.9% uptime; data encrypted in transit and storage; user-friendly UI |
| **Domain** | Rules that come from the industry/domain (can be functional or non-functional) | Healthcare: HIPAA rules for patient data; Finance: GAAP reporting rules; E-commerce: support PayPal, Stripe, cards |

**Non-functional attributes** to remember: portability, security, maintainability, reliability, scalability, performance, reusability, flexibility.

Non-functional requirements are split into two groups:
- **Execution qualities** — seen while the system runs (security, usability).
- **Evolution qualities** — inside the static structure (testability, maintainability, extensibility, scalability).

Constraint categories: interface, performance (response time, storage, security), operating, life-cycle (maintainability, portability) and economic constraints.

**Other classifications** organisations use:
- **User requirements** — what end users want, in plain language (from interviews/surveys).
- **System requirements** — technical detail: architecture, hardware, software components, interfaces.
- **Business requirements** — goals like revenue, market share, customer satisfaction.
- **Regulatory requirements** — legal/compliance: privacy, security, accessibility.
- **Interface requirements** — interaction with external systems, databases, web services.
- **Design requirements** — architecture, data structures, algorithms.

### Requirement types, by stakeholder view

```
Stakeholder requirements  : what the various people/groups involved
                             actually want, before it is formalised
Deployment requirements     : what environment/infrastructure the system
                             must run in
```

### The requirements engineering process — 5 stages

1. **Feasibility study** — is the project worth doing and possible at all?
2. **Requirements elicitation** — gather the needs from stakeholders.
3. **Requirements specification** — write them formally (the SRS), using models such as ER diagrams, DFDs, function decomposition diagrams (FDDs) and data dictionaries.
4. **Requirements verification and validation (V&V)** — check the requirements are right.
5. **Requirements management** — handle changes for the whole life of the project.

![Requirements engineering process diagram showing the stages: feasibility study, requirements elicitation and analysis, requirements specification, requirements validation and requirements management](images/requirements-engineering-process.webp)

*Five stages, and the order matters. **Feasibility study** — is this worth building at all, technically, economically and operationally? **Elicitation and analysis** — gather needs from stakeholders through interviews, questionnaires, observation and prototypes, and resolve the conflicts between them. **Specification** — write it down formally, producing the **SRS (Software Requirements Specification)**. **Validation** — check the written requirements are correct, complete, consistent and testable *before* coding starts. **Management** — control the inevitable changes afterwards. Keep the two kinds apart: **functional requirements** say what the system must do, **non-functional requirements** say how well (performance, security, usability). The reason this phase gets so much attention is simple: **a requirements error found after release costs many times more to fix than one found here**. (Diagram: GeeksforGeeks, "Requirements Engineering Process".)*

### Feasibility analysis

Carried out before requirements are finalised, to check the project is realistic:
```
Technical    : can it be built with available technology?
Economic      : is the benefit worth the cost?
Operational    : will the organisation actually be able to use it?
Schedule        : can it be done in the time available?
```

GfG lists **eight** feasibility types in total:

| Feasibility type | Key question |
|---|---|
| Technical | Do we have the hardware, software, technology and skilled team? Can it be maintained and upgraded? |
| Operational | Will users accept it and can it be operated/maintained after deployment? |
| Economic | Do benefits exceed costs (hardware, software, design, development, operation)? (cost–benefit analysis) |
| Legal | Any legal barriers — data protection, licensing, copyright, patents, contracts? |
| Schedule | Can it be finished before the deadline? |
| Cultural and political | How will the organisation's culture and internal politics react? Any opposition? |
| Market | Is the market willing and able to accept it? Competitors? |
| Resource | Enough money, technology and trained people? |

**Feasibility study process (4 steps):** information assessment → information collection → report writing → general information (summary of findings).

**Why a feasibility study is needed:**
- decides whether to **proceed, modify or abandon** the project before money is spent;
- identifies **risk factors** early and allows risk mitigation planning;
- checks the system meets organisational objectives, can be built with current technology and can integrate with existing systems;
- narrows business alternatives and raises the chance of success.

### Requirements elicitation techniques

Elicitation is "the first step in the requirements engineering process" — finding out what the problem really is.
- **Interviews** — one-to-one conversation with a stakeholder.
- **Surveys / questionnaires** — written questions sent to many people.
- **Focus groups** — small group discussion.
- **Observation** — watch users in their real workplace.
- **Prototyping** — build a working model and collect feedback.
- Other tools: use cases, user stories, requirement workshops, mind mapping, role-playing.

### The Software Requirements Specification (SRS)

The formal document that lays out every functional and non-functional requirement of the system. It is prepared in the **requirements analysis / specification phase** of the SDLC — after the feasibility study and elicitation, and **before design** starts. It acts as the contract between customer and developer.

Typical contents of an SRS: introduction (purpose, scope, definitions), overall description, functional requirements, non-functional requirements, interface requirements, constraints, and acceptance criteria. (Exact section list: not from GfG.)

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

GfG lists **12 characteristics** of a good SRS: correctness, completeness, consistency, unambiguousness, ranking for importance and stability, modifiability, verifiability, traceability, **design independence**, testability, customer understandability, right level of abstraction.

**What should NOT be in an SRS:**
- **Implementation / design details** (which algorithm, which database table, which language) — the SRS says *what*, not *how*.
- Vague, unverifiable statements such as "the system should be user-friendly".
- Unnecessary or irrelevant information.

### Verification vs Validation of requirements

| Point | Verification | Validation |
|---|---|---|
| Question | "Are we building the product right?" | "Are we building the right product?" |
| Checks | Requirements are consistent, complete, achievable | Requirements truly match what the customer needs |
| Methods | Consistency/completeness checks | Reviews, buddy checks, prototypes, writing test cases |

**Requirement validation** = checking that the documented requirements actually define the system the customer wants. Common techniques: requirement reviews, prototyping, test-case generation (if you cannot write a test for it, it is not a good requirement).

### Requirements management

Handles change throughout the life cycle: tracking and controlling changes (assess impact, approve/reject), version control of the documents, traceability (requirement ↔ design ↔ test), communication with stakeholders, monitoring and reporting. Good requirements management **prevents scope creep**.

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

Fuller answer for the same question:

| Item | Answer |
|---|---|
| Stakeholders | Mr. X (CEO), customers, sales/marketing staff, warehouse and delivery staff, admin, payment gateway provider, developers/testers |
| Functional | Register/login; search and browse products; add to cart; checkout and online payment; order tracking; admin adds/edits products; invoice generation |
| Non-functional | Page loads in under 2 s; 99.9% uptime; HTTPS and encrypted passwords; supports 5,000 concurrent users; mobile-friendly UI |
| Deployment | Cloud web server + database server, HTTPS certificate, payment gateway integration, backup server, supported browsers |

| Point | Functional | Non-functional |
|---|---|---|
| Describes | Features/behaviour | Quality/constraints |
| Example | "Users can reset their password" | "Password reset email arrives within 30 seconds" |
| Tested by | Functional testing | Performance/security/usability testing |

![Types of software requirements chart showing functional requirements, non-functional requirements and domain requirements, with non-functional broken down into qualities such as performance, security, usability and reliability](images/requirement-types.webp)

*Requirements come in three kinds and exams test the distinction constantly. **Functional requirements** state **what the system must do** — "the system shall let a user withdraw cash". **Non-functional requirements** state **how well** it must do it — performance, security, usability, reliability, portability, scalability; these are the ones that are hardest to test and most often missed, yet a system that meets every functional requirement can still be unusable if these fail. **Domain requirements** come from the application area itself, such as a banking regulation that constrains the design. Requirements are gathered through **interviews, questionnaires, observation, document study, brainstorming and prototyping**, then written into the **SRS** and validated before coding. (Diagram: GeeksforGeeks, "Classification of Software Requirements".)*
Requirements engineering is really this cycle repeated until the SRS accurately reflects what every stakeholder actually needs — not just what they first said.

### Advantages and disadvantages of requirements engineering

| Advantages | Disadvantages |
|---|---|
| Software meets stakeholder needs | Time-consuming and costly if poorly managed |
| Problems found early, cheap to fix | Hard to capture every stakeholder's needs |
| Better team–stakeholder communication | Changing requirements cause delays and extra cost |
| Clear, unambiguous requirements; conflicts found before coding | Stakeholders may have conflicting priorities |
| Helps deliver on time and on budget | Complex requirements need many resources |

### Common exam traps & quick MCQ facts

- Requirement checked by a cost-effective process → SRS is **verifiable**.
- Only one interpretation → **unambiguous**; no conflicts → **consistent**; nothing missing → **complete**.
- Each requirement linked to source, design, code and test → **traceable**.
- SRS should **not** contain design/implementation details (design independence).
- SRS is made in the **requirements analysis/specification** phase, before design.
- SRS = **Software Requirements Specification**; IEEE requirement definition = **IEEE 729** (SRS template standard IEEE 830 — not from GfG).
- Security, performance, reliability, usability → **non-functional**.
- "System shall generate a monthly report" → **functional**.
- HIPAA/GAAP style rules → **domain** requirements.
- Elicitation is the **first** step of gathering requirements; feasibility study comes before it in the full process.
- Economic feasibility = **cost–benefit analysis**.
- Verification = built right; Validation = right product.
- Requirements management controls change and prevents **scope creep**.

### How to answer the previous questions

- **SRS verifiable (MCQ):** answer "verifiable".
- **Functional vs non-functional + requirement validation:** give the comparison table with an example each; define validation as checking that requirements reflect the customer's real needs, via reviews, prototyping and test-case generation.
- **Which is not needed in SRS:** design/implementation details (or vague/irrelevant content).
- **Contents to consider when setting up a new system:** feasibility (technical, economic, operational, legal, schedule), stakeholders, functional and non-functional requirements, hardware/software/deployment environment, budget, data migration, training and maintenance.
- **Customer too busy to meet:** do not skip elicitation. Ask for a short meeting at his convenience or a nominated representative/key user; send a questionnaire/survey; observe the current work process; show a prototype for quick feedback; study existing documents; explain that wrong requirements cost much more later.
- **কত প্রকার requirements (with examples):** functional, non-functional, domain (plus user/system/business if asked) — use the types table above.
- **SRS কী / কোন ধাপে তৈরি হয়:** definition + good-SRS qualities; prepared in the requirements analysis/specification phase, after feasibility and elicitation, before design.
- **XYZ e-commerce stakeholder/functional/non-functional/deployment:** use the fuller worked-example table.
- **Feasibility Test কী ও প্রয়োজনীয়তা:** definition + "why needed" bullets (proceed/modify/abandon, risk, cost–benefit).
- **Feasibility analysis-এর ধাপ:** the four-step process (assessment, collection, report writing, summary) and the types (technical, economic, operational, legal, schedule, etc.).

*Source (GfG): Functional and Non Functional Requirements, Parts of a SRS document - Software Engineering, Requirements Engineering Process in Software Engineering, Classification of Software Requirements, Types of Feasibility Study in Software Project Development, Quality Characteristics of a good SRS — https://www.geeksforgeeks.org/software-engineering/functional-vs-non-functional-requirements/, https://www.geeksforgeeks.org/software-engineering-parts-of-a-srs-document/, https://www.geeksforgeeks.org/software-engineering/software-engineering-requirements-engineering-process/, https://www.geeksforgeeks.org/software-engineering/software-engineering-classification-of-software-requirements/, https://www.geeksforgeeks.org/software-engineering/types-of-feasibility-study-in-software-project-development/, https://www.geeksforgeeks.org/software-engineering/software-engineering-quality-characteristics-of-a-good-srs/*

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

GfG defines project management as "the discipline of planning, executing, and overseeing projects to achieve specific goals within defined constraints, such as time, budget, and resources".

**Real-life analogy:** a wedding planner. The planner does not cook or decorate, but fixes the date, the budget, who does what and in what order, and handles problems on the day. A software project manager does the same for a software team.

### The project management life cycle (5 phases)

1. **Initiation** — business case (why do it, expected ROI), feasibility study, **project charter** (goals and objectives); ends with a kickoff meeting.
2. **Planning** — schedule, budget, scope management plan, risk management plan, resource plan, stakeholder plan. Common tool: **Gantt chart**.
3. **Execution** — do the planned work; reallocate resources, solve issues, manage change.
4. **Monitoring and control** — runs alongside execution: track progress against schedule and budget, quality assurance, status reports.
5. **Closure** — hand over deliverables, release resources, finalise documents, get sign-off.

A shorter 4-stage view from GfG: feasibility study → project planning → project execution → project termination.

| Phase | What happens | Key output |
|---|---|---|
| **1. Initiation** | define the problem, scope and feasibility; identify stakeholders | **project charter** |
| **2. Planning** | schedule, budget, resources, risks, quality plan | **project plan**, WBS, Gantt chart |
| **3. Execution** | build the product; coordinate the team | the deliverables |
| **4. Monitoring & control** | **runs alongside planning and execution**, not after them | status reports, change requests |
| **5. Closure** | hand over, final documentation, **lessons learned** | signed-off product |

**Monitoring and control is drawn as a dashed feedback loop rather than a step in the line,
and that is the examinable point:** it happens **continuously and in parallel**, feeding
corrections back into planning and execution. A project is not monitored once at the end.

**The triple constraint (iron triangle)** governs all of it: **scope, time and cost**, with
**quality** in the middle. Change any one and at least one other must move — add features
without adding time or money and quality is what gives way. **Scope creep** is the name for
uncontrolled growth of requirements.

**Tools:** a **WBS** breaks the work into manageable packages, a **Gantt chart** shows the
schedule, and **PERT/CPM** find the **critical path** — the longest chain of dependent
tasks, which is therefore the **shortest possible project duration**, and where any delay
delays the whole project.

### Areas (knowledge areas) of project management

| Area | What it manages |
|---|---|
| Scope | Boundaries and deliverables (what is in / out) |
| Time | Schedule and deadlines |
| Cost | Budget estimation and expense tracking |
| Quality | Meeting standards and expectations |
| Risk | Identifying and handling possible problems |
| Communication | Information flow to stakeholders |
| Human resource | Team hiring, coordination, conflict resolution |
| Procurement | Buying goods and services |

**Triple constraint:** time, budget (cost) and resources/scope. Changing one affects the others — e.g. cutting the deadline needs more money or less scope.

### Project management approaches (methodologies)

| Approach | Idea in one line | Best for |
|---|---|---|
| **Waterfall** | Linear, sequential; collect all requirements at start, then phase by phase | Fixed, clear requirements |
| **Agile** | Iterative short sprints, continuous feedback | Changing requirements |
| **Scrum** | Agile framework with roles (Product Owner, Scrum Master, team) and ceremonies | Software/product development |
| **Kanban** | Visual board with cards (To do / Doing / Done), smooth flow | Continuous work, support teams |
| **Lean** | From manufacturing; remove waste, release a basic product (MVP) and improve | Efficiency-driven teams |
| **Hybrid** | Mix of traditional and agile practices | Large organisations |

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

GfG describes **five** team organisations in more detail:

1. **Hierarchical** — tree of levels. People at the bottom know the detailed parts; people at the top see the whole project.
   - Pros: limits communication paths, scales to large projects, suits hierarchical products.
   - Cons: information gets distorted as it goes up; promoting good programmers into managers can lose good programmers and create poor managers.
2. **Chief-programmer** — a small team built around one expert.
   - Roles: **chief programmer** (plans, specifies, designs, ideally codes), **project assistant** (main technical helper), **project secretary** (administration), **specialists** (language, tools, components).
   - Pros: central decisions, short communication lines, high productivity in small teams.
   - Cons: whole project depends on one person; others may feel undervalued; only suits small teams.
3. **Matrix** — people grouped by specialty (developers, testers, designers); managers coordinate tasks across projects.
4. **Egoless** — programmers separate themselves from their product; goals decided by group consensus; leadership rotates by task; all work is openly reviewed. Risk: inexperienced members.
5. **Democratic** — like egoless, but with one leader who coordinates and makes the final decision when consensus fails.
   - Pros: everyone participates, peer learning, job satisfaction.
   - Cons: high communication overhead, needs compatible personalities, weaker individual accountability.

```
Number of communication paths in a fully connected team of n people
   = n(n - 1) / 2            (not from GfG)
   n = 5  -> 10 paths,   n = 10 -> 45 paths
This is why democratic/egoless teams are kept small.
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

Other formal roles GfG lists: project sponsor, project coordinator, project analyst, project director, project officer.

### Project scheduling techniques

```
PERT (Program Evaluation Review Technique) : models tasks and their
     dependencies as a network, useful when task DURATIONS are uncertain
CPM (Critical Path Method)                    : finds the CRITICAL PATH —
     the longest chain of dependent tasks, which sets the SHORTEST
     possible project completion time
```
- Both are network-based scheduling methods, often used together in practice.
- GfG expands PERT as **Project Evaluation and Review Technique** (many books say Program Evaluation and Review Technique — both mean the same).

| Aspect | PERT | CPM |
|---|---|---|
| Full name | Project/Program Evaluation and Review Technique | Critical Path Method |
| Activity time | Uncertain (unknown) | Certain (known) |
| Orientation | Event-oriented | Activity-oriented |
| Model | Probabilistic | Deterministic |
| Focus | Meeting time targets | Time–cost trade-off |
| Job nature | Non-repetitive | Repetitive |
| Crashing | Not possible | Possible |
| Dummy activities | Not used | Used |
| Best for | Research and development | Construction |

**PERT uses three time estimates** per task: optimistic (o), most likely (m), pessimistic (p). Expected time te = (o + 4m + p) / 6 (formula: not from GfG).
- Example: o = 2, m = 4, p = 12 days → te = (2 + 16 + 12)/6 = 30/6 = **5 days**.

**CPM formulas:** EF = ES + duration; LS = LF − duration; **Float (slack) = LS − ES = LF − EF**. Zero float ⇒ critical activity.

**Worked CPM example (from GfG):**

| Activity | Duration (weeks) | Depends on | ES | EF | LS | LF | Float |
|---|---|---|---|---|---|---|---|
| A | 6 | – | 0 | 6 | 2 | 8 | 2 |
| B | 4 | – | 0 | 4 | 3 | 7 | 3 |
| C | 3 | A | 6 | 9 | 8 | 11 | 2 |
| D | 4 | B | 4 | 8 | 7 | 11 | 3 |
| E | 3 | B | 4 | 7 | 7 | 10 | 3 |
| F | 10 | – | 0 | 10 | 0 | 10 | **0** |
| G | 3 | E, F | 10 | 13 | 10 | 13 | **0** |
| H | 2 | C, D | 9 | 11 | 11 | 13 | 2 |

Steps: forward pass (take the **max** EF of predecessors as ES) → backward pass (take the **min** LS of successors as LF) → float. Critical path = **Start → F → G → End**, project length = **13 weeks**.

**Gantt chart vs PERT chart:** Gantt = horizontal bars against a calendar (simple, shows duration); PERT = network diagram (shows dependencies, three time estimates).

### Agile roles and artifacts

```
User story    : a short, plain-language description of a feature from
               the user's point of view ("As a customer, I want to...")
Product backlog : the full, prioritised LIST of everything that might be
               built, maintained by the Product Owner
Sprint backlog   : the subset of the product backlog picked for the
               CURRENT sprint
```

User story template: "As a **<type of user>**, I want **<goal>** so that **<reason>**." Example: "As a bank customer, I want to download my statement as PDF so that I can submit it for a visa." (not from GfG)

### Choosing a team structure — a worked example

```
Task: build a system similar to one built before, but larger and more
      complex, with clearly documented requirements.

Best fit: a HIERARCHICAL team with an experienced lead, since the
domain is already understood (less need for democratic debate) and clear
requirements mean fast, decisive execution matters more than creative
exploration.
```

Why not democratic: the problem is not new, so the long group discussions are not needed, and a larger team makes the n(n−1)/2 communication paths too many. Why not a pure chief-programmer team: it suits only small teams, and this project is larger.

| Point | Hierarchical | Democratic |
|---|---|---|
| Decision speed | Fast | Slower |
| Code quality/morale | Can suffer | Usually higher |
| Best for | Well-understood, time-critical projects | Novel, creative, exploratory projects |

| Structure | How it works | Suits |
|---|---|---|
| **Hierarchical / functional** | a **project manager** directs specialists — developer, tester, designer | large, stable, well-understood projects |
| **Chief programmer team** | one senior developer makes the technical decisions, supported by a small team | small teams needing consistency |
| **Democratic / egalitarian** | decisions by **consensus**, no fixed leader | research and innovative work; poor at scale |
| **Agile / Scrum** | a **self-organising cross-functional team** — no manager assigning tasks | changing requirements |

**The Scrum roles**, which is what the second half of the diagram showed:

| Role | Owns |
|---|---|
| **Product Owner** | the **Product Backlog** — decides **what** is built and in what priority |
| **Scrum Master** | the **process** — removes impediments; **not a manager**, and does not assign work |
| **Development Team** | **how** the work is done; **self-organising**, typically 5-9 people |

**The backlog flow is the part examiners ask about:** the **Product Backlog** is the
prioritised list of everything wanted; at **sprint planning** the team pulls the top items
into the **Sprint Backlog**, which is **frozen for the sprint** — that stability is what
lets a team actually finish something. A sprint is usually **2-4 weeks** and ends in a
**potentially shippable increment**.

The ceremonies are **sprint planning, the daily stand-up** (15 minutes: what I did, what I
will do, what blocks me), the **sprint review** (demo to stakeholders) and the **sprint
retrospective** (how the **team** can improve). **Velocity** measures how much the team
completes per sprint, and a **burndown chart** tracks work remaining.
Whatever the team's shape, someone must own the schedule and risk (the Project Manager) and someone must own *what* gets built and in what order (the Product Owner) — these are always separate concerns.

### Qualities of a good team leader

GfG's 10 qualities of a good leader:

| Quality | Meaning |
|---|---|
| Knowledge | Knows the subject, principles and procedures of the field |
| Integrity | Honest, high moral standards, a role model |
| Vision | Sees the big picture — where the team is going |
| Initiative | Grabs opportunities, brings new ideas |
| Communication | Explains ideas and decisions clearly |
| Motivation | Understands people's needs and motivates them |
| Self-confidence | Boosts team morale |
| Decisiveness | Takes the right decision at the right time |
| Social skills | Friendly, helps with problems, wins loyalty |
| Physical fitness / personality | Energy and presence |

Extra for a software team lead (not from GfG): strong technical skill, code review ability, delegation, conflict handling, mentoring juniors.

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

### Project management tools

Jira, Trello, Asana, Microsoft Project, monday.com, ClickUp, Zoho Projects, Smartsheet, Wrike.

### Common exam traps & quick MCQ facts

- Project scheduling methods for software: **PERT, CPM, Gantt chart** (MCQ answer is usually PERT/CPM).
- Critical path = **longest** path in the network = **shortest** possible project duration.
- Critical activities have **zero float/slack**.
- PERT = **probabilistic**, event-oriented, three time estimates; CPM = **deterministic**, activity-oriented.
- Crashing (adding resources to shorten time) is done in **CPM**.
- Gantt chart = bar chart against time; it does not show dependencies well.
- Chief-programmer team = centralised, small teams, single point of failure.
- Egoless/democratic = decentralised, consensus, good for new/creative problems.
- Matrix = staff report to two managers (functional + project).
- Product backlog is owned by the **Product Owner**; Scrum Master is a facilitator, not a boss.
- Triple constraint = time, cost, scope/resources.
- Project charter is created in the **initiation** phase.

### How to answer the previous questions

- **Project scheduling method (MCQ):** PERT / CPM (Gantt also).
- **সংগঠনিক নির্দেশক (organisational indicators/structure):** describe how a project team is organised — hierarchical, chief-programmer, matrix, egoless, democratic — and the indicators used to judge a project: schedule, cost/budget, quality, scope and risk status (indicator list: not from GfG).
- **Real-life project, problems and solutions:** name one project and your role, then 2–3 rows from the problems table (scope creep → change control, deadline → re-planning, communication → stand-ups).
- **Project management approaches:** list waterfall, agile, scrum, kanban, lean, hybrid with one line each; add the 5 life-cycle phases.
- **User story and product backlog:** definitions + user-story template + example.
- **Larger, similar project with clear requirements — team structure:** hierarchical (controlled/centralised) team, with the reasons given in the worked example.
- **Qualification of a good team leader:** the 10-quality table + technical/mentoring skills.
- **Pros and cons of a qualified candidate:** treat it as "strengths vs weaknesses of a candidate": pros — knowledge, experience, communication, leadership, decisiveness; cons — possible high salary demand, over-qualification leading to quick job change, rigid habits (not from GfG).

*Source (GfG): Software Project Team Organization, Software Development Team Structure, What Is Scope Creep in Project Management?, What Causes Project Delay & How to Avoid Them?, 12 Project Management Challenges and How To Solve Them?, Common Types of Risk in Project Management, What is Project Management?, Difference Between PERT and CPM, Project Evaluation and Review Technique (PERT), Critical Path Method for Project Management, 10 Qualities of a Good Leader — https://www.geeksforgeeks.org/software-engineering/software-project-team-organization/, https://www.geeksforgeeks.org/software-engineering/software-development-team-structure/, https://www.geeksforgeeks.org/business-studies/what-is-scope-creep-in-project-management/, https://www.geeksforgeeks.org/software-engineering/what-causes-project-delay-how-to-avoid-them/, https://www.geeksforgeeks.org/software-engineering/12-project-management-challenges-and-how-to-solve-them/, https://www.geeksforgeeks.org/software-engineering/common-types-of-risk-in-project-management/, https://www.geeksforgeeks.org/software-engineering/what-is-project-management/, https://www.geeksforgeeks.org/software-engineering/difference-between-pert-and-cpm/, https://www.geeksforgeeks.org/project-evaluation-and-review-technique-pert/, https://www.geeksforgeeks.org/project-mgmt/software-engineering-critical-path-method/, https://www.geeksforgeeks.org/10-qualities-of-a-good-leader/. The closing advice about naming a real project, the PERT expected-time formula and the communication-path formula are (not from GfG).*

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

![Cohesion diagram: elements E1, E2 and E3 drawn inside a single module circle with lines joining them, captioned that cohesion refers to the degree to which elements within a module work together to fulfil a single, well-defined purpose](images/cohesion.webp)

![Coupling diagram showing the degree of interdependence between separate modules](images/coupling.webp)

*These are two different measurements and students constantly swap them. **Cohesion looks INSIDE one module** — do its parts all serve one clear purpose? **Coupling looks BETWEEN modules** — how much does one depend on another? The design goal is **high cohesion and low coupling**, because a highly cohesive module is easy to understand and reuse, while loose coupling means you can change one module without breaking the rest. Learn the two ladders in order. **Coupling, worst to best: content > common > external > control > stamp > data.** **Cohesion, best to worst: functional > sequential > communicational > procedural > temporal > logical > coincidental.** Note they move together — **low coupling usually accompanies high cohesion**. (Diagrams: GeeksforGeeks, "Coupling and Cohesion - Software Engineering".)*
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

## Software Cost Estimation & Build vs Buy Decisions (1, 4)

Before committing resources, an organisation must estimate **how much** a software project will cost, and decide **how** to obtain the software.

GfG: "Software Cost Estimation is a systematic process used to forecast the amount of effort (person-hours or person-months), duration (calendar time), and financial cost required to develop, deploy, and maintain a software product."

**Real-life analogy:** before building a house you get a quotation — how many bricks, how many workers, how many months. Software cost estimation is the quotation for software, and "build vs buy" is the choice between building your own house or buying a ready flat.

### Why estimate cost?

- **Resource planning** — how many developers, tools, servers.
- **Feasibility** — can it be done within time and budget?
- **Budget planning** for stakeholders.
- **Risk minimisation** — spot cost risks early.
- **Scheduling** — realistic timelines.
- Basis for **contract negotiation** with the client.

### What drives the cost (key components)

| Component | Effect on cost |
|---|---|
| Project size | Measured in **LOC/KLOC** or **Function Points**; bigger = costlier |
| Complexity | More complex = more time and expertise |
| Technology and tools | Licences, platforms, special hardware |
| Risk and uncertainty | Unclear requirements, new technology, new team |
| Duration | Total time for design, coding, testing, deployment |
| Team size and skill | Labour cost; skilled people are faster but cost more |

### Estimation techniques

| Technique | How it works |
|---|---|
| Expert judgment | Experienced people give an estimate from intuition |
| Analogous estimation | Use data from a similar past project |
| Top-down | Estimate the total, then split among components |
| Bottom-up | Estimate each module, then add them up |
| COCOMO | Mathematical model from KLOC |
| Function Point Analysis | Size from delivered user functionality |

Estimation process (GfG): initial assessment → risk and trade-off analysis → start cost modelling → develop the estimate → justify and document it.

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

| Aspect | Custom (build) | Off-the-shelf (buy) | Open-source modification (not from GfG) |
|---|---|---|---|
| Fit | Exactly your process | Generic, for many users | Good after customising |
| Up-front cost | High | Low (licence) | Low licence, medium development |
| Time to deploy | Long | Quick | Medium |
| Control | Full | Vendor controls roadmap | Full source access |
| Maintenance | Your team | Vendor updates | Your team / community |
| Security | Tailored | Standard | Depends on your review |
| Risk | Project may fail/overrun | Vendor lock-in, recurring fees | Needs skilled staff; licence terms (e.g. GPL) |

**When to choose (GfG):** custom — unique workflows, complex needs, competitive advantage. Off-the-shelf — standard business functions, urgent need, tight budget.

### The make/buy decision tree (expected cost)

When there are several options with uncertain outcomes, draw a **decision tree**: each option branches into possible outcomes with a **probability** and a **cost**. Then:

```
Expected cost (option) = Σ (path probability × estimated path cost)
Choose the option with the LOWEST expected cost (other factors equal).
```

Classic textbook example (Pressman; numbers not from GfG):

| Option | Outcomes (probability → cost) | Expected cost |
|---|---|---|
| **Build** | simple 0.30 → $380K; difficult 0.70 → $450K | 0.3×380 + 0.7×450 = **$429K** |
| **Reuse** | minor changes 0.40 → $275K; major changes 0.60 → (simple 0.20 → $310K, complex 0.80 → $490K) | 0.4×275 + 0.6×(0.2×310 + 0.8×490) = 110 + 272.4 = **$382.4K** |
| **Buy** | minor changes 0.70 → $210K; major changes 0.30 → $400K | 0.7×210 + 0.3×400 = **$267K** |
| **Contract** | no changes 0.60 → $350K; with changes 0.40 → $500K | 0.6×350 + 0.4×500 = **$410K** |

Lowest expected cost = **Buy ($267K)**. But also weigh delivery date, support, licence, and how well the product fits.

**A decision-tree analysis.** Each branch has a cost and a probability, and the rule is to
compute the **expected value** of each option and pick the cheapest:

> **Expected cost = Σ (probability × cost of that outcome)**

| Option | Outcomes | Expected cost |
|---|---|---|
| **Build** | simple **0.3 × 380K** + difficult **0.7 × 450K** | 114K + 315K = **429K** |
| **Buy and modify** | minor **0.7 × 210K** + major **0.3 × 400K** | 147K + 120K = **267K** |
| **Reuse** | existing components adapted | usually lowest, if a fit exists |
| **Contract out** | a third party builds it | fixed price, but least control |

**On these numbers “buy and modify” wins at 267K against 429K to build**, and that is how
the question is marked — show the multiplication for every branch, then compare.

**What the numbers do not capture, and a good answer mentions:** expected value assumes the
probabilities are honest and ignores everything unquantified — **vendor lock-in**, whether
the bought product actually fits the business process, **long-term maintenance and licence
renewals**, data migration, and whether the capability is **strategic enough to want
in-house**. A core banking engine is usually built or heavily customised for exactly that
reason, even when buying is cheaper on paper.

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

The five counts fall into two groups (GfG):
- **Transactional functions:** External Input (EI — data coming in), External Output (EO — data/reports going out), External Inquiry (EQ — input-output pair for retrieval).
- **Data functions:** Internal Logical File (ILF — data kept inside the application), External Interface File (EIF — data kept by another system).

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

**The 14 value adjustment factors (general system characteristics)** — full list (not from GfG): data communications, distributed data processing, performance, heavily used configuration, transaction rate, online data entry, end-user efficiency, online update, complex processing, reusability, installation ease, operational ease, multiple sites, facilitate change.

Rating scale for each factor: 0 = no influence, 1 = incidental, 2 = moderate, 3 = average, 4 = significant, 5 = essential (not from GfG).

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

**Worked example 2 (GfG's counts):** EI = 32, EO = 60, EQ = 24, ILF = 8, EIF = 2, average weights.
```
32x4 = 128,  60x5 = 300,  24x4 = 96,  8x10 = 80,  2x7 = 14
Count total = 618
If all 14 factors are average: FP = 618 x 1.07 = 661.26
If Σfi = 0 (no influence)     : FP = 618 x 0.65 = 401.7
If Σfi = 70 (all essential)   : FP = 618 x 1.35 = 834.3
```

**FPA advantages:** technology-independent, better effort estimates, common language for technical and non-technical people, finds scope changes early. **Disadvantages:** subjective (depends on the analyst), needs detailed requirements, needs training, takes time.

### COCOMO — Constructive Cost Model

Estimates **effort** (in person-months) from the project's size, measured in **KLOC** (thousands of lines of code). Proposed by **Barry Boehm** (1981) (not from GfG).
```
Basic COCOMO :  Effort = a x (KLOC)^b     (a, b depend on project type:
                                            organic, semi-detached, embedded)
```
```
Organic       : small, familiar, simple projects
Semi-detached  : medium size/complexity, mixed team experience
Embedded        : complex, tightly constrained (hardware, tight deadlines)
```

| Aspect | Organic | Semi-detached | Embedded |
|---|---|---|---|
| Size (GfG) | 2–50 KLOC | 50–300 KLOC | 300+ KLOC |
| Complexity | Low | Medium | High |
| Example | Payroll system | System interfacing | Flight control software |

**Basic COCOMO formulas and constants:**
```
Effort  E    = a x (KLOC)^b        person-months
Time    Tdev = c x (E)^d           months
Persons      = E / Tdev
```

| Type | a | b | c | d |
|---|---|---|---|---|
| Organic | 2.4 | 1.05 | 2.5 | 0.38 |
| Semi-detached | 3.0 | 1.12 | 2.5 | 0.35 |
| Embedded | 3.6 | 1.20 | 2.5 | 0.32 |

**Example (GfG, 400 KLOC):** organic ≈ 1,295 PM, semi-detached ≈ 2,462 PM, embedded ≈ 4,772 PM; development time ≈ 38 months in each case. Organic: persons ≈ 1295 / 38 ≈ 34.

**Example 2 (32 KLOC, organic):** E = 2.4 × 32^1.05 ≈ 2.4 × 38.06 ≈ **91.3 PM**; Tdev = 2.5 × 91.3^0.38 ≈ 2.5 × 5.56 ≈ **13.9 months**; persons ≈ 91.3 / 13.9 ≈ **6.6 ≈ 7 people**.

**Intermediate COCOMO:** E = a × (KLOC)^b × **EAF**, where EAF (Effort Adjustment Factor) comes from **15 cost drivers** in four groups — product (reliability, database size, complexity), hardware (run-time performance, memory, VM volatility, turnaround time), personnel (analyst capability, SE capability, application experience, VM experience, language experience), project (tools, methods, schedule). Constants a = 3.2 / 3.0 / 2.8 for organic / semi-detached / embedded.

**Detailed COCOMO:** splits the software into modules and applies cost drivers phase by phase for higher accuracy.

COCOMO limitation: assumes size is the main driver of cost and ignores individual productivity differences.

### Software pricing factors

```
Development cost (effort, tools, infrastructure)
Market factors (competitor pricing, target audience's willingness to pay)
Licensing model (one-time purchase vs subscription)
Support and maintenance costs
Risk and complexity of the project
```

GfG pricing factors also include: **customer perception** of value (quality, brand), **market demand**, **distribution channel** (direct sale vs reseller mark-up), and **maintenance effort** (larger, more complex, frequently changing systems cost more to maintain). Sommerville's textbook list adds market opportunity, cost-estimate uncertainty, contractual terms, requirements volatility and financial health of the company (not from GfG).

| | **Build (in-house)** | **Buy (COTS)** | **Modify (customise a package)** |
|---|---|---|---|
| Time to deliver | **slowest** | **fastest** | middle |
| Initial cost | **highest** | **lowest** | middle |
| Fit to requirements | **exact** | **may not fit** — you adapt the process to the software | good |
| Control & IP | **full** | **none** — dependent on the vendor | partial |
| Maintenance | **yours**, forever | **vendor's**, but you pay licences | shared, and **upgrades get harder** |
| Competitive advantage | **possible** — nobody else has it | **none** — competitors can buy the same | limited |

**The deciding question is whether the software is a core differentiator or a commodity.**
**Build** what makes you distinctive; **buy** what everybody needs in the same form —
payroll, email, accounting. Nobody gains an advantage from a bespoke payroll system.

**The hidden trap in "Modify"** is worth stating: every customisation must be **re-applied
and re-tested at every vendor upgrade**, so a heavily modified package can end up costing
more over its life than building would have. Keeping customisation shallow — configuration
rather than code changes — is the standard advice.
The same decision — build, buy or modify — trades control and fit against speed and cost, and the right answer depends entirely on how unique the organisation's actual needs really are.

### Common exam traps & quick MCQ facts

- FP is **language-independent**; LOC is language-dependent.
- FP formula: **FP = UFP × [0.65 + 0.01 × Σfi]**; 14 factors, each 0–5.
- CAF range **0.65 – 1.35**; all average → **1.07**.
- Average weights: EI 4, EO 5, EQ 4, ILF 10, EIF 7.
- Value adjustment factors include data communications, distributed processing, performance, transaction rate, reusability, installation ease, multiple sites, facilitate change.
- COCOMO = **Constructive Cost Model**, by Barry Boehm; input = **KLOC**; output = person-months.
- Basic COCOMO organic: a = 2.4, b = 1.05; embedded b = 1.20 (largest exponent).
- Intermediate COCOMO uses **15 cost drivers** → EAF.
- Payroll = organic; flight control = embedded.
- Decision tree → choose the **lowest expected cost**.
- Bottom-up = estimate parts then add; top-down = total then split.

### How to answer the previous questions

- **Value adjustment factors (MCQ):** pick the options from the 14-factor list (data communications, performance, reusability, etc.).
- **CEO choosing ERP — buy, build, or open-source modification:** compare the three in the table (fit, cost, time, control, maintenance, risk), then recommend: buy a proven ERP if processes are standard and time is short; build if processes are unique and budget allows; open-source modification (e.g. Odoo/ERPNext) if in-house skill exists and licence cost must be low. Justify with time, budget, skills, security.
- **Compute FP with average weights and CAF:** multiply counts by average weights, add for UFP, multiply by 1.07 (as in worked example 1).
- **Build / reuse / buy-and-modify decision tree:** draw the tree, put probability × cost on each path, compute expected cost per option, pick the lowest (as in the Pressman table).
- **Software pricing factors:** development cost, market opportunity/demand, competitor prices, licensing model, support and maintenance, risk/uncertainty, contractual terms, requirements volatility, customer perception.

*Source (GfG): Functional Point (FP) Analysis - Software Engineering, COCOMO Model - Software Engineering, Software Cost Estimation, What is Custom Software Development?, What is Product Pricing? Objectives, Types, and Factors, Cost and efforts of software maintenance — https://www.geeksforgeeks.org/software-engineering/software-engineering-functional-point-fp-analysis/, https://www.geeksforgeeks.org/software-engineering/software-engineering-cocomo-model/, https://www.geeksforgeeks.org/software-engineering/software-cost-estimation/, https://www.geeksforgeeks.org/software-engineering/what-is-custom-software-development/, https://www.geeksforgeeks.org/software-engineering/what-is-product-pricing-objectives-types-and-factors/, https://www.geeksforgeeks.org/software-engineering/cost-and-efforts-of-software-maintenance/. The decision-tree numbers, the full 14-factor list, the rating scale and Sommerville's pricing list are (not from GfG).*

**Previous MCQ questions:**
- **In software development, value adjustment factors include the following among others:** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*

**Previous Written questions:**
- **If you are CEO of a software company. You need to develop an ERP software from following three options (i) Buy (ii) Build (iii) Open Source Modification** *[NWPGCL Assistant Manager (ICT) 12.01.2024 compact it 292 (ET: BUET)]*
- **Given the following values, compute function point when all complexity adjustment factor (CAF) and weighting factors are average.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 492 (ET: N/A)]*
- **Your company earn a contract to develop a system for a government agency. The project team is considering whether to build the system from scratch, or reuse existing partial-experience components, or buy an available software product and modify it to meet the requirement. As analyst you have made a decision tree as a figure.** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 459 (ET: BUET)]*
- **Which factors are to be consider as software pricing?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 678 (ET: N/A)]*

## IT Governance, Audit & Risk Management (0, 4)

**IT governance** ensures technology decisions support the organisation's goals; **risk management** identifies and controls what could go wrong along the way.

**Simple picture:** IT governance is the "rule book and steering wheel" of IT in a bank; risk management is the "seat belt and airbag"; an IT audit is the "fitness check" done by an independent person to see whether the rules and safety devices actually work.

### Key definitions

- **IT governance** — the leadership, structures and processes that make sure IT supports business goals, uses resources responsibly and manages risk (definition: not from GfG).
- **IT audit** — GfG: "the process of assessing a company's IT systems, infrastructure, and procedures to ensure they are reliable, secure, and in compliance with all applicable laws and standards."
  - **Internal audit** — done by the company's own staff.
  - **External audit** — done by an independent firm.
- **Risk** — GfG says a risk has two features: **uncertainty** (it may or may not happen) and **loss** (damage if it happens).
- **Risk management** — "a systematic process of recognizing, evaluating, and handling threats or risks that have an effect on the finances, capital and overall operations of an organization."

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

| Point | Policy | Standard (not from GfG) | Guideline | Procedure |
|---|---|---|---|---|
| Level | Highest, strategic | Tactical | Advisory | Operational |
| Mandatory? | Yes | Yes | No (recommended) | Yes |
| Answers | What and why | Which specific rule/technology | Best way (suggested) | How, step by step |
| Approved by | Senior management/board | IT management | IT/security team | Department |
| Changes | Rarely | Sometimes | Often | Often |

GfG's related distinctions: policies are general and flexible statements that guide thinking; **rules** are rigid "must / must not" statements; **procedures** are the routine sequence of steps; a **method** is narrower — one step of a procedure.

### Why an auditor focuses on control as a system

An auditor examines **controls** — the checks and safeguards built into a process — because a single strong control can fail, but a well-designed *system* of controls (multiple, overlapping checks) still catches problems even if one control fails.

More reasons (not from GfG):
- An auditor cannot check every transaction; if the **control system** is reliable, the output it produces can be trusted (testing controls is cheaper than testing all data).
- Controls work together — e.g. access control + segregation of duties + logging + review. Judging one alone gives a wrong picture.
- Weak links (a missing review step) are found only when the whole chain is examined.

**Types of internal controls (not from GfG):**

| Control type | Purpose | Example |
|---|---|---|
| Preventive | Stop a problem before it happens | Password, firewall, maker-checker approval |
| Detective | Find a problem after it happens | Audit log review, IDS, reconciliation |
| Corrective | Fix the problem and its cause | Backup restore, patching, incident response |

GfG also stresses **IT General Controls (ITGCs)** — controls over system development, change management, access control and IT operations — and **segregation of duties** (no single person can both make and approve a transaction).

### Types of risk an auditor faces

```
Strategic risk     : the wrong technology/business decision was made
Operational risk      : day-to-day processes fail (system downtime, a
                       failed deployment)
Compliance risk         : the organisation breaks a law or regulation
Financial risk            : a decision leads to direct monetary loss
```

**Audit risk model** — the classic exam answer for "risks an auditor faces" (not from GfG):

| Audit risk | Meaning |
|---|---|
| **Inherent risk** | Risk of a material error that exists naturally, before any control (e.g. complex cash transactions) |
| **Control risk** | Risk that the organisation's internal controls fail to prevent or detect the error |
| **Detection risk** | Risk that the **auditor's own** procedures fail to detect the error |
| **Business / engagement risk** | Risk to the auditor's reputation or of loss from the engagement itself |

Audit Risk = Inherent risk × Control risk × Detection risk (not from GfG). The auditor controls only detection risk — by doing more testing when inherent and control risks are high.

### Types of software risk (GfG)

| Risk type | Description | Example |
|---|---|---|
| **Project risks** | Budget, schedule, staff, resources, customer | Schedule slippage, key developer leaves |
| **Technical risks** | Design, implementation, testing, maintenance | Ambiguous specification, new technology fails |
| **Business risks** | Product or market problems | Building a product no one wants, losing budget/commitment |

Other ways to classify (common in exams): known, predictable and unpredictable risks; schedule, budget, operational and technical risks (GfG "Common Types of Risk in Project Management").

### The risk management process

```
1. Risk identification   : list what COULD go wrong
2. Risk analysis           : estimate likelihood and impact of each risk
3. Risk prioritisation       : rank risks (e.g. probability x impact)
4. Risk mitigation planning    : decide how to reduce/avoid/transfer/
                                accept each risk
5. Risk monitoring                : track risks throughout the project
```

GfG's own version has four steps: **identification → analysis → planning (prevention, mitigation, contingency) → monitoring**.

**Risk exposure (not from GfG):** RE = P × C, where P = probability of the risk and C = cost (loss) if it occurs.
- Example 1: P = 0.6, C = $50,000 → RE = **$30,000**.
- Example 2: risk A (0.2 × $100K = $20K) vs risk B (0.7 × $40K = $28K) → handle **B first**.

**Risk response strategies (not from GfG):** avoid (change plan), mitigate/reduce (lower P or C), transfer (insurance, outsourcing, contract), accept (keep a contingency reserve). **RMMM** = Risk Mitigation, Monitoring and Management plan.

### Risk analysis diagram (risk matrix)

```
                 IMPACT  ->
              Low        Medium      High
P   High  | Medium   |  High      | Critical |
R   Med   | Low      |  Medium    | High     |
O   Low   | Low      |  Low       | Medium   |
B
Plot every risk in a cell; handle Critical/High ones first.  (not from GfG)
```

### IT audit frameworks

```
COBIT (Control Objectives for Information and Related Technologies)
     : aligns IT with business goals, defines controls and maturity levels
ISO 31000  : general principles/framework for enterprise risk management
COSO ERM    : a five-component framework for enterprise risk management
```

| Framework | Extra facts (GfG) |
|---|---|
| COSO ERM | 2004 (updated 2017); 20 principles in 5 components: governance and culture, strategy and objective-setting, performance, review and revision, information/communication and reporting |
| ISO 31000 | 2009, revised 2018; principles for enterprise risk management; senior management involvement |
| BS 31100 | British standard for applying ISO 31000 principles |
| COBIT | Commonly used IT governance/audit framework (by ISACA — not from GfG) |

### Scenario — auditing a bank's two payment gateways

Possible scenarios/threats the auditor will check (GfG payment-gateway testing and e-commerce threat pages):
- **Data security:** card data not encrypted, HTTP instead of HTTPS, weak tokenisation.
- **Attacks:** SQL injection, brute-force login, phishing/spear-phishing of customers and staff.
- **Fraud:** no fraud detection, missing OTP/2FA, duplicate or fake transactions.
- **Availability:** one gateway down — is there failover to the other? Timeouts causing double debit.
- **Reconciliation:** bank records vs gateway settlement reports do not match.
- **Third-party risk:** gateway providers' SLA, certifications (e.g. PCI DSS — not from GfG), access rights given to vendor staff.
- **Compliance:** central-bank rules, data-privacy laws, audit logs kept.

### Advantages and limits of risk management (GfG)

| Benefits | Limitations |
|---|---|
| Protects against loss; fewer unexpected costs | Too much focus can miss opportunities |
| Better decisions | Can be costly and resource-intensive |
| Regulatory compliance | Models may be too complex |
| Resilience and reputation protection | False sense of security; depends on human judgment; some risks cannot be predicted |

![Risk management process lifecycle diagram showing the repeating stages of risk identification, risk analysis or assessment, risk planning and risk monitoring](images/risk-management-lifecycle.webp)

*Four stages, and it is a **loop, not a line** — new risks appear throughout a project. **Identification:** list what could go wrong (people leaving, requirements changing, technology not working, schedule slipping). **Analysis:** score each on **likelihood x impact**, which is what a **risk matrix or heat map** plots, so you can rank them instead of worrying about everything equally. **Planning:** decide a response for the top risks — **avoid** it (change the plan so it cannot happen), **reduce/mitigate** it (lower the probability or the damage), **transfer** it (insurance, a third party) or **accept** it with a contingency reserve. **Monitoring:** track the known risks and watch for new ones. The classic distinction: a **risk** is something that *might* happen, an **issue** is a risk that already has. (Diagram: GeeksforGeeks, "Steps of Risk Management Process".)*
Risk management is a cycle, not a one-time task — new risks appear and old ones change throughout a project's life, so monitoring feeds straight back into identifying risks again.

### Common exam traps & quick MCQ facts

- Policy = what (mandatory); procedure = how (step by step); guideline = recommended, not mandatory.
- Risk has two characteristics: **uncertainty** and **loss**.
- Software risk types (GfG): **project, technical, business**.
- Risk exposure = **probability × loss**.
- Audit risk components: **inherent, control, detection**; auditor controls only detection risk.
- Preventive control stops, detective control finds, corrective control fixes.
- **COBIT** = Control Objectives for Information and Related Technologies (IT governance).
- **COSO ERM** has 5 components and 20 principles; **ISO 31000** = risk management standard.
- Segregation of duties prevents one person from doing and approving the same transaction.
- RMMM = Risk Mitigation, Monitoring and Management.

### How to answer the previous questions

- **Policy vs guideline vs procedure + control as a system + four risks:** give the comparison table with examples, the "control as a system" reasons, and four risks — either inherent/control/detection/business (audit-risk view) or strategic/operational/compliance/financial — each with one line and an example.
- **Auditing two payment gateways — scenarios:** list the scenario bullets (security, attacks, fraud, availability/failover, reconciliation, third-party, compliance).
- **Software risk কত প্রকার ও risk management process চিত্রসহ:** project, technical, business risks (+ known/predictable/unpredictable) and the cycle diagram identify → analyse → prioritise → mitigate → monitor.
- **Draw risk analysis diagram:** draw the probability × impact risk matrix and/or the process cycle; mention RE = P × C.

*Source (GfG): Risk Management - Software Engineering, How to Become an IT Auditor?, IT Auditor Interview Questions and Answers, Common Types of Risk in Project Management, Difference between Policies and Rules, Difference between Procedures and Rules, Difference between Procedures and Methods, Payment Gateway Testing with Example Test Cases, Different Types of Threat to E-Commerce — https://www.geeksforgeeks.org/software-engineering/risk-management-software-engineering/, https://www.geeksforgeeks.org/gfg-academy/how-to-become-an-it-auditor/, https://www.geeksforgeeks.org/interview-experiences/it-auditor-interview-questions-and-answers/, https://www.geeksforgeeks.org/software-engineering/common-types-of-risk-in-project-management/, https://www.geeksforgeeks.org/difference-between-policies-and-rules/, https://www.geeksforgeeks.org/business-studies/difference-between-procedures-and-rules/, https://www.geeksforgeeks.org/difference-between-procedures-and-methods/, https://www.geeksforgeeks.org/software-testing-payment-gateway-testing-with-example-test-cases/, https://geeksforgeeks.org/different-types-of-threat-to-e-commerce/. Audit-risk model, internal control types, risk exposure, response strategies, the risk matrix and the "Standard" column are (not from GfG).*

**Previous Written questions:**
- **Difference between: Policy, Guideline, Procedure; why auditor must focus on control as a system? Explain four types of risks auditor faces, Explain each of theme.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 310 (ET: BIBM)]*
- **A bank has association with two different service providers as their payment gateways. The bank hires Mr. X to audit the payment gateway based on risk and threat detection. Which possible scenarios Mr. X will face?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 443 (ET: BIBM)]*
- **(ক) Software risk কত প্রকার ও কী কী? Risk management process চিত্রের মাধ্যমে বুঝিয়ে লিখুন।** *[Software Assistant Programmer 13.10.2022 compact it 709 (ET: N/A)]*
- **Draw risk analysis digram.** *[NESCO Manager (Software) 2018 compact it 1210 (ET: N/A)]*

## Version Control & Software Maintenance (1, 2)

**Version control** tracks changes to source code over time; **software maintenance** is the work done on a system after it is first released.

GfG: a Version Control System (VCS) is a tool that "track[s] and record[s] changes to the codebase, maintaining a structured project history". It lets many developers work together without overwriting each other's work.

**Real-life analogy:** version control is like "Track changes + Save as version 1, 2, 3" in a Word file, but for a whole team. Software maintenance is like servicing a car after you buy it — fixing faults, fitting it for new roads, adding features and preventing future breakdowns.

### Core VCS terms

- **Repository** — storage holding all files, the full change history and metadata.
- **Revision** — one saved version, identified by a unique ID (hash in Git, number in SVN).
- **Commit** — a snapshot of changes at one point in time, with a message.
- **Branch** — a separate copy/line of development for a feature or bug fix.
- **Merge** — combining changes of one branch into another.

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

GfG lists **three types** of VCS:

| Type | How it works | Pros | Cons | Examples |
|---|---|---|---|---|
| **Local VCS** | All versions on one computer | No server/internet needed | Only one user; disk failure loses all | RCS (not from GfG) |
| **Centralized VCS** | One central server; checkout → change → commit directly to server | Team collaboration, visibility, access control | **Single point of failure**; server down = no collaboration | SVN, CVS |
| **Distributed VCS** | Every developer has a full repository; commit locally, then push/pull | Works offline; every clone is a backup; fast | More concepts to learn | Git, Mercurial, Bazaar |

**Popular tools (GfG):**
- **Git** — distributed, created by **Linus Torvalds in 2005**; hosted on GitHub, GitLab, Bitbucket.
- **Subversion (SVN)** — centralized.
- **Mercurial** — distributed, simple and scalable.
- **CVS (Concurrent Versions System)** — early centralized system (1990s).
- **Bazaar** — distributed, by Canonical.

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

### Basic Git workflow (commands)

```bash
git clone https://github.com/team/app.git   # copy the remote repo to your PC
git checkout -b feature-login               # create and switch to a new branch
git add login.c                              # stage the changed file
git commit -m "Add login form"               # save snapshot locally
git pull                                     # fetch + merge others' changes
git push origin feature-login               # upload your commits
git merge feature-login                      # (on main) combine the branch
```
- `clone` = copy repo; `add` = put changes in the staging area; `commit` = local snapshot; `pull` = download and merge; `push` = upload; `merge` = join branches.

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

**Worked example:**
```bash
$ git merge feature-x
Auto-merging app.c
CONFLICT (content): Merge conflict in app.c
Automatic merge failed; fix conflicts and then commit the result.

# open app.c, keep the right code, delete <<<<<<< ======= >>>>>>> lines
$ git add app.c
$ git commit -m "Resolve conflict in app.c"
$ git push
```
- To cancel instead: `git merge --abort` restores the state before the merge (GfG).
- Avoid conflicts: pull often, keep branches short-lived, communicate who edits which file (not from GfG).

### Software maintenance

GfG: "Software Maintenance is the process of updating and modifying software after it has been delivered to users."

Main maintenance activities: bug fixing, enhancements, performance optimisation, porting/migration to new platforms, re-engineering, documentation.

### Software maintenance types (recap, applied)

```
Corrective    : fix a reported BUG
Adaptive        : change the software because the ENVIRONMENT changed
                (e.g. a new OS version, a hardware upgrade)
Perfective       : improve performance or add a requested new feature
Preventive         : restructure code now to reduce FUTURE maintenance cost
```

| Type | Trigger | Example | Reactive or proactive |
|---|---|---|---|
| **Corrective** | A fault/bug found during use | Interest calculation gives wrong value; fix it | Reactive |
| **Adaptive** | Environment changes — hardware, OS, third-party API, **government policy, business rules** | New VAT rule; move app to a new OS version | Reactive to environment |
| **Perfective** | User feedback, new needs | Add a dark mode, speed up reports | Proactive improvement |
| **Preventive** | Future problems | Refactor messy code, update documentation, add backups | Proactive |

- Perfective maintenance usually takes the **largest share** of maintenance effort (about 50%), corrective the smallest share in many studies (not from GfG).

**Why maintenance is needed (GfG):** correct faults, improve design, add enhancements, interface with other systems, support hardware/software/communication changes, migrate legacy software.

**Challenges:** structure degrades with frequent changes, poor documentation, legacy code needs experts, complexity, changing requirements, low test coverage, staff shortage, high cost.

**Advantages:** better quality, security patches, longer lifespan, less downtime, scalability. **Disadvantages:** costly and time-consuming, risk of new bugs (do regression testing), compatibility issues, technical debt builds up.

### Patch vs Upgrade

```
Patch    : a SMALL fix, usually for a specific bug or security hole,
           applied on top of the existing version
Upgrade    : moving to a NEWER, more substantial VERSION of the software,
           which may add features, change behaviour, or need more testing
```

| Point | Patch | Update | Upgrade |
|---|---|---|---|
| Meaning (GfG) | Code written to fix and update an application or file | Enhances parts of the same version (e.g. security updates, plug-in support) | Moves to a **newer version** with new/advanced features |
| Size of change | Small, targeted | Minor | Major |
| Version number | Same (maybe minor build) | Same | Changes (e.g. 10 → 11) |
| Disk space | Small | Less | More |
| Risk / testing | Low | Low–medium | High — more testing needed |
| Cost | Usually free | Usually free | May be paid |

**Patch types (GfG):** GDR — General Distribution Release (verified bug fixes); SDR — Security-only Distribution Release.
**Patch management process:** identify vulnerabilities → plan → test compatibility → deploy with minimal disruption.

**Semantic versioning (MAJOR.MINOR.PATCH, e.g. 2.4.1):** MAJOR = incompatible changes (upgrade), MINOR = new backward-compatible features, PATCH = bug fixes (GfG "Introduction to Semantic Versioning").

![GitFlow branching diagram showing the main and develop branches running in parallel, with feature branches created from develop and merged back, plus release and hotfix branches](images/git-branching-gitflow.webp)

*A **branch is just a movable pointer to a commit**, which is why creating one is instant and cheap. The workflow shown is **GitFlow**: a permanent **main** branch holding only released code, a permanent **develop** branch for integration, and short-lived **feature**, **release** and **hotfix** branches that are created, worked on, then **merged** back. Alternatives you should be able to name: **GitHub Flow** (just main plus short feature branches, deploy from main — simpler, suits continuous delivery), **GitLab Flow** (adds environment branches) and **Trunk Based Development** (everyone commits to one trunk behind feature flags). Two operations to keep apart: **merge** preserves the branch history and creates a merge commit, while **rebase** replays your commits on top of another branch to give a straight-line history. (Diagram: GeeksforGeeks, "Branching Strategies in Git".)*
A branch lets a developer experiment freely without touching the main line of history, until they're ready to merge their finished work back in.

### Common exam traps & quick MCQ facts

- Modify system to cope with **environment** change (OS, hardware, rules) → **adaptive** maintenance.
- Bug fix → corrective; new feature/performance → perfective; avoid future problems → preventive.
- Git is **distributed**; SVN and CVS are **centralized**.
- Git creator: **Linus Torvalds, 2005**.
- Centralized VCS weakness: **single point of failure**.
- `commit` is local; `push` sends to remote; `pull` = fetch + merge.
- Conflict markers: `<<<<<<<`, `=======`, `>>>>>>>`.
- `git merge --abort` cancels a conflicting merge.
- Upgrade changes the version; update/patch keeps it.
- In semantic versioning the last number is the **patch** number.

### How to answer the previous questions

- **Maintenance to cope with changes in the software environment (MCQ):** **adaptive maintenance**.
- **What is conflict in git and how to resolve it:** define conflict (same lines changed differently in two branches) → show markers → edit and keep correct code → `git add` → `git commit` → `git push`; mention `git merge --abort`.
- **Difference between patch and upgrade:** use the patch/update/upgrade table (size, version change, risk, purpose) with examples (security patch vs Windows 10 → 11).

*Source (GfG): What Is Git Version Control?, Version Control Systems, Difference Between "git commit" and "git push", Software Maintenance - Software Engineering, Handling Merge Conflicts in Git, Difference between Update and Upgrade, What is Patch Management?, Introduction to Semantic Versioning, Adaptive maintenance, Perfective Maintenance — https://www.geeksforgeeks.org/git/what-is-git-version-control/, https://www.geeksforgeeks.org/git/version-control-systems/, https://www.geeksforgeeks.org/git/difference-between-git-commit-and-git-push/, https://www.geeksforgeeks.org/software-engineering/software-engineering-software-maintenance/, https://www.geeksforgeeks.org/git/merge-conflicts-and-how-to-handle-them/, https://www.geeksforgeeks.org/operating-systems/difference-between-update-and-upgrade/, https://www.geeksforgeeks.org/ethical-hacking/what-is-patch-management/, https://www.geeksforgeeks.org/software-engineering/introduction-semantic-versioning/, https://www.geeksforgeeks.org/software-engineering/adaptive-maintenance-am-software-engineering/, https://www.geeksforgeeks.org/software-engineering/perfective-maintenance-software-engineering/. Maintenance share percentages, RCS example and conflict-avoidance tips are (not from GfG).*

**Previous MCQ questions:**
- **Which of the following is an appropriate category of system maintenance performed for the purpose of modifying the system to cope with changes in the software environment?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*

**Previous Written questions:**
- **a) What is conflict in git? How to resolve it?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1032 (ET: BUET)]*
- **b) Write down the difference between Patch and Upgrade.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1032 (ET: BUET)]*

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

```
   [Customer] --filled form--> ( 1.0 Receive Application )
    external                            |
     entity                             | form
                                        v
   [Manager] --signature-----> ( 2.0 Manager Approval )
                                        |
                                        | approved form
                                        v
                              ( 3.0 Open Account ) --new record--> || D1 Account Database ||

   [Customer] --deposit money-> ( 4.0 Process Deposit ) --update--> || D1 Account Database ||

   SYMBOLS:  [ ] external entity      ( ) process      || || data store      --> data flow
```

**The four DFD symbols are the marks**, and the shapes are fixed by convention:

| Symbol | Means | Example here |
|---|---|---|
| **Rectangle** | **external entity** — a source or sink **outside** the system | Customer, Manager |
| **Circle / rounded box** | **process** — something the system **does**, numbered 1.0, 2.0… | Receive Application |
| **Open rectangle / parallel lines** | **data store** | D1 Account Database |
| **Arrow** | **data flow**, labelled with **what data** moves | "approved form" |

**The rules that get tested.** A DFD shows **data flow, never control flow** — there are
**no decisions, loops or timing** in it; it answers *what data moves where*, not *in what
order*. Every process must have **both an input and an output** (a process with only inputs
is a "black hole", one with only outputs a "miracle"). **Data cannot flow directly from one
store to another, or from one external entity to another** — a process must sit in between.

**Levels:** a **Level 0 (context) diagram** shows the **entire system as one process** with
its external entities; **Level 1** explodes that into the major processes shown above;
deeper levels refine further. The data itself is defined in a **data dictionary**.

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

![Data Flow Diagram methods and symbols chart: four rows for External Entry, Process, Store and Flow, each shown in four different notations — Yourdon and De Marco, Gane and Sarson, SSADM and Unified](images/dfd-symbols.webp)

*A DFD has only **four symbols**, and this chart shows how each is drawn in the competing notations — which is why textbooks disagree about the shapes. In the common **Yourdon and De Marco** style: an **external entity** is a rectangle (a source or sink outside the system), a **process** is a circle or bubble (something that transforms data), a **data store** is a pair of open horizontal lines, and a **data flow** is an arrow. **Gane and Sarson** uses a rounded rectangle for the process instead. Two rules to remember: a DFD shows **data movement, never control flow or timing** (that is what separates it from a flowchart), and every level must be **balanced** — the flows entering and leaving a parent process must reappear in its child diagram. **Level 0** is the single-bubble context diagram; **Level 1** breaks that into major processes, and so on. (Diagram: GeeksforGeeks, "Types and Components of Data Flow Diagram (DFD)".)*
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

## Code Smells & Refactoring (0, 2)

A **code smell** is a surface-level sign in source code that hints at a deeper design problem — the code still *works*, but the smell suggests it will cause bugs or slow development later.

**Simple definition:** a code smell is "bad-looking" code. It runs fine today, but it is hard to read, hard to change and easy to break tomorrow.

**Technical definition (GfG):** code smells are patterns in software that suggest underlying **design weaknesses**, though they do not stop the program from working. They are **indicators that refactoring may improve code quality** and reduce future bug risk.

- The term **"code smell"** was first introduced by **Kent Beck** (American software engineer, creator of **Extreme Programming, XP**) (GfG).
- It was made popular by **Martin Fowler** in his book *Refactoring* — Fowler's list of smells is used to find code that needs refactoring (GfG).

**Real-life analogy:** a strange smell in your kitchen. The kitchen still works, but the smell tells you something (rotten food, a gas leak) needs attention before it becomes a real problem.

### What a code smell is (and isn't)

```
Code smell IS  : a signal the design could be BETTER — a hint to look closer
Code smell is NOT : a bug — the program can run perfectly correctly while
                    still smelling badly designed
```

| Point | Code smell | Bug |
|---|---|---|
| Program output | Correct | Wrong / crash |
| Found by | Code review, static analysis tools | Testing, users |
| Fix | Refactoring (structure changes, behaviour same) | Debugging (behaviour changes to correct) |
| Urgency | Medium — technical debt | High |

### Two main categories of code smells (GfG)

```
1. Within Classes   : problems INSIDE one class/method
                      (long method, long parameter list, large class,
                       duplicate code, dead code, comments)
2. Between Classes  : problems in how classes RELATE to each other
                      (data class, data clumps, refused bequest, lazy class,
                       shotgun surgery, feature envy, alternative classes
                       with different interfaces)
```

### Code smells within classes — with examples and fixes

| Smell | What it means (simple) | Example | Fix (refactoring) |
|---|---|---|---|
| **Comments** | Too many comments explain confusing code. GfG: "The best comment is the name of a class or method." | `// calculate tax for salary above 5 lakh ...` 10 lines of comments over messy code | Extract the logic into a well-named method `calculateHighSalaryTax()` |
| **Long Method** | One method doing far too much; GfG: over **25 lines** is worth questioning | `processOrder()` that validates, calculates, saves, emails, prints — 200 lines | **Extract Method**, break big expressions into sub-expressions |
| **Long Parameter List** | Too many parameters; ideal **3–4 maximum** (GfG) | `createUser(name, age, phone, email, city, zip, country, role)` | **Introduce Parameter Object** (`createUser(UserInfo u)`), pass a whole object |
| **Large Class** ("God class") | One class with too many fields/methods/lines | `BankSystem` class handling login, loans, reports, SMS | **Extract Class, Extract Subclass, Extract Interface**, Extract observed data |
| **Duplicate Code** | Same code appears 2+ times | Same VAT formula copy-pasted in 5 files | **Extract Method**, Pull-up field, Pull-up constructor body, Form template method, Substitute algorithm |
| **Dead Code** | Unused functions, unreachable conditions, unused parameters/variables | `if (false) {...}`, a method nobody calls | Simply **delete** it |

### Code smells between classes — with examples and fixes

| Smell | What it means | Example | Fix |
|---|---|---|---|
| **Data Class** | Class has only data (fields + getters/setters), no behaviour | `Customer` with only `name`, `id`; all logic lives elsewhere | Encapsulate public data; **Move Method** into the class |
| **Data Clumps** | Same group of variables always travels together | `(street, city, zip)` passed to 10 methods | **Extract Class** `Address`, introduce parameter object, preserve whole object |
| **Alternative Classes with Different Interfaces** | Two classes do the same job with different method names | `PdfPrinter.printDoc()` vs `WordPrinter.output()` | Rename method, move, add parameter, give them a common interface |
| **Refused Bequest** | Subclass inherits from a parent but does not use (refuses) its methods | `Penguin extends Bird` but `fly()` is useless | **Replace inheritance with delegation**, Extract superclass |
| **Lazy Class** | Class does too little to justify its existence | `TaxHelper` with one 2-line method | **Inline Class**, Collapse hierarchy |
| **Shotgun Surgery** | One small change forces edits in many classes | Changing currency format needs edits in 12 classes | **Move Method / Move Field** to bring the logic together |
| **Feature Envy** (not from GfG list) | A method uses another class's data more than its own | `Order.calcDiscount()` reads 6 fields of `Customer` | Move the method to the class it envies |

### Refactoring

**GfG definition:** "Refactoring or Code Refactoring is defined as systematic process of improving existing computer code, **without adding new functionality or changing external behaviour** of the code."

```
Before: messy, duplicated, hard-to-follow code, but it WORKS
Refactor: restructure it -> cleaner, more maintainable code, STILL WORKS
          THE SAME WAY
```

#### When to refactor (GfG)

1. **Before adding a new feature** — make sure the current design is sound first.
2. **During bug fixing** — clean the area you are touching.
3. **In peer reviews / code reviews** — reviewers point out smells.

#### Steps of a safe refactoring (approach, not from GfG)

1. Find the smell (by reading code or a tool like SonarQube).
2. Make sure automated tests exist and pass (they prove behaviour).
3. Apply one small refactoring (e.g., Extract Method).
4. Run the tests again — they must still pass.
5. Repeat in small steps; commit often.

#### Common refactoring techniques (GfG)

| # | Technique | What it does |
|---|---|---|
| 1 | **Extract Method** | Group related lines into a separate, well-named method |
| 2 | **Replace Temp with Query** | Turn a temporary variable into a method call |
| 3 | **Encapsulate Field** | Use getter/setter instead of direct public field access |
| 4 | **Inline Method** | Remove a method whose body is clearer than its name |
| 5 | **Move Method** | Move a method to the class that uses it most |
| 6 | **Replace Conditional with Polymorphism** | Use inheritance + overriding instead of `if/switch` on type |
| – | Rename, Extract Class | Clearer names; split an overloaded class into two focused ones |

#### Worked example — Extract Method (Java)

Before (one method doing calculation and printing):

```java
void printInvoice(Order o) {
    double total = 0;
    for (Item i : o.items) total += i.price * i.qty;   // calculate total
    total = total + total * 0.15;                       // add 15% VAT
    System.out.println("Customer: " + o.customer);
    System.out.println("Total: " + total);
}
```

After (each job in its own method):

```java
void printInvoice(Order o) {
    double total = totalWithVat(o);          // line 1: call clear helper
    printDetails(o.customer, total);          // line 2: printing separated
}
double totalWithVat(Order o) {
    double sum = 0;
    for (Item i : o.items) sum += i.price * i.qty;
    return sum * 1.15;                        // same VAT result as before
}
void printDetails(String c, double t) {
    System.out.println("Customer: " + c);
    System.out.println("Total: " + t);
}
```

- **Output is exactly the same** for the same order — that is the rule of refactoring.
- The code is now shorter per method, readable and reusable.

#### Worked example — Replace Conditional with Polymorphism

```java
// Before
double area(Shape s) {
    if (s.type == CIRCLE) return 3.14 * s.r * s.r;
    else return s.a * s.a;            // SQUARE
}
// After
abstract class Shape { abstract double area(); }
class Circle extends Shape { double r; double area() { return 3.14 * r * r; } }
class Square extends Shape { double a; double area() { return a * a; } }
```

Adding a new shape now needs a new class, not editing a big `if` chain (Open/Closed principle).

### Why refactoring matters (benefits — GfG)

```
Reduces code size; simpler, more readable structure
Improves maintainability and extensibility
Improves software design; makes code easier to understand
Helps find bugs; speeds up future development
Makes the codebase easier for NEW developers to understand
Often done as a routine part of Agile/Extreme Programming workflows
```

**Disadvantages / risks (not from GfG):** takes time with no new visible feature; can introduce bugs if no tests exist; hard to justify to management.

| Point | Refactoring | Adding a feature |
|---|---|---|
| Changes external behaviour? | No | Yes |
| Goal | Improve internal structure | Add new capability |
| When done | Continuously, as needed | Per requirement/sprint |

### Tools to detect code smells (GfG)

| Tool | Use |
|---|---|
| **SonarQube** | Monitors bugs, vulnerabilities and code smells |
| **PMD** | Finds empty catch blocks, unused variables, etc. |
| **Checkstyle** | Enforces coding standards |
| **IntelliJ IDEA / VS Code** | Built-in real-time inspections |

### Prevention practices (GfG)

1. Follow **SOLID principles**.
2. Use **self-documenting names** (less need for comments).
3. Keep methods **short**, one task each.
4. **Refactor frequently** — do not let smells pile up.
5. Prefer **composition over inheritance**.

**Refactoring is changing the internal structure of code without changing what it does.**
That definition is the whole point: the behaviour is **identical before and after** — which
is why a solid test suite is a precondition, since the tests must pass unchanged.

| Code smell | What it looks like | Typical refactoring |
|---|---|---|
| **Long method** | a function doing several jobs | **Extract Method** |
| **Large class (God object)** | one class knowing everything | **Extract Class** |
| **Duplicate code** | the same logic in several places | **Extract Method**, pull up to a superclass |
| **Long parameter list** | six parameters to one call | **Introduce Parameter Object** |
| **Feature envy** | a method using another class's data more than its own | **Move Method** |
| **Switch statements** on type | repeated type checks | **replace with polymorphism** |
| **Magic numbers** | unexplained literals | **named constants** |

**A smell is not a bug** — the code works. It is a **symptom suggesting a deeper design
problem** that will make future change expensive, which is why smells are the trigger for
refactoring rather than something to fix in a panic.

**The discipline:** refactor in **small steps, running the tests after each one**, and
**never mix refactoring with adding a feature** in the same commit — if something breaks
you need to know which of the two caused it. This is exactly why refactoring and **TDD**
belong together: the **red-green-refactor** cycle makes the third step safe.

### Reverse engineering, forward engineering and re-engineering

These terms belong to **software maintenance**, close to refactoring.

**Forward engineering (GfG):** creating a new application from **given requirements** → design → code → test. It follows the normal **top-down** SDLC, moving from **high-level abstraction to low-level implementation**.

**Reverse engineering (GfG):** also called **backward engineering** — "the process of forward engineering in reverse". We examine an **existing** software system (its code or binary) to **extract its design, requirements and functionality**. It moves from **low-level code to high-level abstraction** (UML, DFD, flowchart, SRS).

**Re-engineering (not from GfG):** reverse engineering + restructuring + forward engineering — understand an old system, then rebuild it in a better form.

![Reverse engineering process diagram: Raw Source Code flows down through Refine Code to Clear Source Code, then into Extraction which branches out to processing, Interface and Database, producing an Initial Specification which is then refined and simplified into a Final Specification](images/reverse-engineering.webp)

*The two directions are opposites and the exam wants both. **Forward engineering** is the normal path — **requirements -> design -> code**, moving from abstract to concrete. **Reverse engineering**, drawn here, runs **upward**: start from existing **source code** and recover the design and specification that were never written down or have gone stale. Notice what the **Extraction** step pulls out: the **processing logic, the interface and the database structure** — the three views you need to understand a legacy system. The output is a specification, not a new program. When you then *use* that recovered design to rebuild the system in a better form, that is **re-engineering**, and improving the internal structure without changing behaviour is **refactoring**. (Diagram: GeeksforGeeks, "Software Engineering - Reverse Engineering".)*

#### Objectives of reverse engineering (GfG)

1. Understand system complexity (architecture, design patterns, relationships).
2. **Recover lost information** — rebuild logic when documentation/source is missing.
3. **Security analysis** — study malware, find vulnerabilities.
4. **Maintenance and debugging** of legacy systems.
5. **Integration and reuse** of components.
6. **Optimization** — find reusable patterns.

#### Eight-step reverse engineering process (GfG)

1. **Collection** of information (source, design documents).
2. **Examination** of the information.
3. **Structure extraction** (structure charts).
4. **Functionality recording** (structured language).
5. **Data flow recording** (DFDs).
6. **Control flow recording**.
7. **Design review** (check consistency and correctness).
8. **Documentation generation** (SRS, design documents, history).

Abstraction levels analysed: system, program, component, pattern, statement level. Tools: CIAO/CIA, Rigi, Bunch, GEN++, PBS; also decompilers and disassemblers.

#### Forward vs Reverse engineering (GfG table)

| Aspect | Forward Engineering | Reverse Engineering |
|---|---|---|
| Process | Build application from given requirements | Collect information from an existing application |
| Skill | High proficiency | Lower proficiency |
| Time | More time | Less time |
| Nature | **Prescriptive** | **Adaptive** |
| Starts with | Requirements | Existing product |
| Steps | Requirements → design → implementation → testing | Code analysis → understanding → design recovery → documentation |
| Abstraction | High-level → detailed implementation | Low-level implementation → high-level abstraction |
| Tools | IDEs, code generators, testing frameworks | Decompilers, disassemblers, code analyzers |
| Output | New software system | Documentation (UML, flowchart, specification) |
| Cost | Generally more | Generally less |
| SDLC stage | Initial stages | **Maintenance stage** |
| Example | Building a DC motor / electronic kit | Researching how an instrument works |

| Point | Refactoring | Reverse engineering |
|---|---|---|
| Input | Our own source code | Existing code/binary (maybe no docs) |
| Output | Cleaner code, same behaviour | Design/documentation |
| Changes code? | Yes (structure only) | No (only analyses) |

### Common exam traps & quick MCQ facts

- "Code smell" term introduced by **Kent Beck**; popularised by **Martin Fowler** (*Refactoring* book).
- A code smell is **not a bug** — the program still works.
- Refactoring = improve internal structure, **no change in external behaviour**, no new functionality.
- Long Method rule of thumb: **> 25 lines**; Long Parameter List: more than **3–4 parameters**.
- Duplicate Code fix = **Extract Method**; Large Class fix = **Extract Class**.
- **Refused Bequest** = subclass does not use inherited methods → replace inheritance with delegation.
- **Shotgun Surgery** = one change needs edits in many classes.
- **Data Clumps** = same variables always grouped → make a class.
- **Dead Code** = never executed → delete.
- Smell-detection tools: SonarQube, PMD, Checkstyle.
- Reverse engineering = **backward engineering**; output is documentation (UML, DFD, SRS).
- Forward engineering is **prescriptive**, reverse is **adaptive**.
- Reverse engineering happens mainly in the **maintenance** stage.
- Re-engineering = reverse engineering + restructuring + forward engineering.

### How to answer the previous questions

- **"Give examples of the following code smells" (e.g., long method, duplicate code, large class, long parameter list, dead code, feature envy, data clumps, refused bequest, shotgun surgery):** for each one write a one-line meaning + a tiny example from the tables above + its refactoring fix. Mention that a smell is not a bug and that Kent Beck coined the term.
- **"What is reverse engineering and forward engineering?":** give both definitions (requirements → code vs code → design/documentation), draw the mermaid arrow diagram, list the eight steps of reverse engineering briefly, and finish with 5–6 rows of the Forward vs Reverse table (prescriptive vs adaptive, initial vs maintenance stage, tools, output).
- **If asked "What is refactoring / when to refactor":** GfG definition + the three "when" points + 3–4 techniques with the Extract Method example.

*Source (GfG): Code Smells: A General Introduction and Their Types, Refactoring - Introduction and Its Techniques, Reverse Engineering - Software Engineering, Difference between Forward Engineering and Reverse Engineering — https://www.geeksforgeeks.org/blogs/code-smell-a-general-introduction-and-its-type/, https://www.geeksforgeeks.org/software-engineering/refactoring-introduction-and-its-techniques/, https://www.geeksforgeeks.org/software-engineering/software-engineering-reverse-engineering/, https://www.geeksforgeeks.org/software-engineering/difference-between-forward-engineering-and-reverse-engineering/. Feature Envy row, refactoring risks, safe-refactoring steps and re-engineering definition are (not from GfG).*

**Previous Written questions:**
- **Give examples of the following code smells:** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1366 (ET: BUET)]*
- **What is reverse engineering and forward engineering?** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 860-861 (ET: N/A)]*

## Open Source Software & Licensing (0, 2)

**Open-source software** makes its source code publicly available; **proprietary (closed-source) software** keeps the source code private, controlled by the owning company.

**Simple definition:** with open source you get the "recipe" (source code) and can cook it your own way. With proprietary software you only get the "cooked dish" (the program) and may not look at or change the recipe.

**GfG definition:**
- Open-source software is "computer software whose **source code is available openly on the internet**", and programmers can enhance it without cost. It is developed through **open collaboration** and managed by an open-source developer community.
- Proprietary software is computer software "where the **source codes are publicly not available**", and **only the organization that created it can modify it**. It needs a valid, authenticated **licence** (usually paid).

**Real-life analogy:** a community library cookbook that anyone can copy and improve (open source) vs a secret restaurant recipe protected by the owner (proprietary).

### Core differences

```
Open source     : source code is PUBLICLY visible; anyone can view,
                  modify and often redistribute it; developed through
                  OPEN, community collaboration; usually free to use
Proprietary       : source code is PRIVATE; only the owning company can
                  modify it; developed and tested internally; usually
                  requires a paid LICENCE
```

### Freedoms given by open-source software (GfG)

1. **Use** the program for **any purpose** without restriction.
2. **Study** how the program works (read the code).
3. **Modify / improve** the program.
4. **Redistribute** copies — original or modified — without limitation.

### Restrictions usually found in a proprietary licence (GfG)

1. Limit on the **number of installations** (e.g., 1 PC per licence).
2. Ban on **sharing / copying** the software illegally.
3. **Time period** of use (subscription, trial expiry).
4. Limit on **features** (basic vs pro edition).

### Comparison table — Open Source vs Proprietary (GfG + existing)

| Aspect | Open Source | Proprietary |
|---|---|---|
| Source code access | Public, openly available | Protected, not public |
| Development | Open collaboration with community | Only the owner individual/organization |
| Installation | Can install on any computer | Needs a valid licence |
| Licensing | Optional, not authenticated | Mandatory and authenticated |
| Management | Community of developers | Closed development team |
| Cost | Usually free | Usually paid licence |
| Customisation / flexibility | High — anyone can modify; encourages innovation | Limited to what the vendor allows |
| Bug fixes | Community-driven, often faster | Vendor is responsible |
| Support | Community (forums) + sometimes commercial | Official vendor support |
| Intellectual property | Limited protection | Full protection |
| Typical owner | Non-profit foundations / communities | For-profit companies |
| Examples | Linux, Ubuntu, Android, Firefox, OpenOffice/LibreOffice, MySQL, Apache | Microsoft Windows, macOS, MS Office, Adobe Photoshop, Oracle Database, Google Earth, Internet Explorer |

### Advantages and disadvantages of open-source software

| Advantages | Disadvantages |
|---|---|
| **Free** to use, modify and distribute | Support is **not guaranteed** / not official |
| Fully **customisable** (code is available) | Possible **compatibility** problems with other software/hardware |
| Large **community** finds and fixes bugs fast | Public code may help attackers find **security** holes |
| **Transparent** — you can verify exactly what it does | Can be **complex** for non-technical users |
| **No vendor lock-in** | **Documentation** is sometimes weak |
| Works across many platforms | Quality varies between projects; may need in-house experts |

**Example answer:** "Linux is open source: a bank can download it free, change the kernel settings and run it on 100 servers without paying licence fees. But if a problem occurs, there is no official helpline unless they buy paid support (e.g., Red Hat)."

### Advantages and disadvantages of proprietary software (not from GfG, derived from the table)

| Advantages | Disadvantages |
|---|---|
| Official, guaranteed support and updates | Costly licences |
| Usually polished and user-friendly | No access to source code; cannot customise |
| Clear accountability (vendor responsible) | Vendor lock-in |
| Strong IP protection for the company | Users must trust the vendor about security/privacy |

### Free software vs open-source software — a subtle distinction (GfG)

"Free software" is about **liberty, not price** — "free as in free speech, not free beer" (not from GfG phrase). It gives the freedom "to run, copy, distribute, study, change, and improve the software".

| Aspect | Free Software | Open Source Software |
|---|---|---|
| Origin | **Free Software Foundation (FSF)**, 1980s (Richard Stallman, GNU — not from GfG) | Late **1990s** (Open Source Initiative), a practical response |
| Focus | User **freedom** as an ethical/social value | **Practical** benefit: better code through collaboration |
| Relationship | **All free software is open source** | **Not all open source is free software** |
| Licences | Copyleft style, no restrictive licence issues | Many licences with different restrictions |
| Examples | Linux kernel, GNU Compiler Collection (GCC), BSD, MySQL | Apache HTTP Server, Firefox, Chromium, LibreOffice |

Also note: **Freeware** (e.g., Adobe Reader, Skype) is free of cost but **closed source** — so freeware is NOT open source (not from GfG).

### Software licensing — open-source licence types (GfG)

A **software licence** is a legal document that tells users what they can and cannot do with the software. Copyright law alone is not enough to define usage rights, so licences are used.

Two families:

```
Permissive licences : very few conditions; you may even close your
                      modified version or relicense it (MIT, BSD, Apache 2.0)
Copyleft licences   : modified/extended versions MUST stay free/open under
                      the SAME licence (GPL, MPL-2.0)
```

| Licence | Made by | Key rules |
|---|---|---|
| **GPL** (General Public License) | GNU / FSF | **First copyleft licence**; modified code must keep the **same licence**; licence header needed in source |
| **MIT License** | Massachusetts Institute of Technology | Very few restrictions, great compatibility, protects author from liability, modified version can use a different licence |
| **BSD License** | Berkeley Software Distribution | Minimal restrictions; free use, redistribution and relicensing |
| **Apache 2.0** | Apache Software Foundation | Keep copyright notice + disclaimer; include a copy of the licence; document modifications; no royalty |

| | **Permissive** (MIT, BSD, Apache 2.0) | **Copyleft** (GPL, MPL, AGPL) |
|---|---|---|
| Use in a closed-source product? | **yes** | **no** — for GPL, your work must also be GPL |
| Must you publish your changes? | **no** | **yes**, under the same licence |
| Obligation | keep the **copyright notice** | **"viral"** — the licence propagates to derived work |
| Used by | React, .NET Core, Kubernetes (Apache 2.0) | **Linux kernel**, GCC, WordPress (GPL) |

**The copyleft rule is the one that matters commercially**, and it is the usual exam
question: **link GPL code into your product and your product must be released under the GPL
too**, source included. That is why companies audit their dependencies carefully and often
prefer **MIT or Apache 2.0**. **Apache 2.0** additionally grants an explicit **patent**
licence, which MIT does not — the reason large companies favour it.

**LGPL** is the middle ground: you may **link** to the library from closed source, but
changes **to the library itself** must be published. **AGPL** closes the "software as a
service" gap — running modified AGPL code on a server counts as distribution, so the source
must be offered to users.

**"Free software" means free as in freedom, not price** — the four freedoms being to **run,
study, redistribute and improve**. Open source can absolutely be sold; what cannot be done
is restricting those freedoms downstream.

Other licensing terms (not from GfG): **Shareware** (try free, pay later), **Freeware** (free, closed), **Public domain** (no copyright at all), **EULA** (End User License Agreement, the proprietary licence you click "I agree" on).

### A worked comparison — operating systems

| Point | Open-source OS | Proprietary OS |
|---|---|---|
| Example | **Linux** (Ubuntu, Fedora, Debian), Android | **Microsoft Windows**, macOS |
| Price | Free | Paid licence (Windows) / bundled with hardware (macOS) |
| Source code | Available (kernel on the internet) | Hidden |
| Customisation | Can change kernel, desktop | Only settings the vendor allows |

| | **Open source** | **Proprietary / closed source** |
|---|---|---|
| Source code | **public, readable, modifiable** | **secret** |
| Cost | usually **free**; you may pay for support | **licence fee** |
| Fixes and features | **community-driven** — anyone may contribute | **vendor only** |
| Support | forums, community, or paid third parties | **official vendor support and SLA** |
| Security | **"many eyes"** can audit it — but only if people actually look | security by the vendor; **flaws stay hidden** |
| Vendor lock-in | **low** — you hold the code | **high** |
| Accountability | **no single party responsible** | **a contract and someone to sue** |
| Examples | Linux, Apache, MySQL, Python, Firefox | Windows, Oracle, MS Office, Photoshop |

**The argument cuts both ways on security, and a good answer says so.** Open source lets
**anyone** audit the code — but Heartbleed sat unnoticed in OpenSSL for years, so "many
eyes" only helps when someone is actually looking. Closed source hides flaws from attackers
**and** from defenders.

**Why organisations still pay for proprietary software** is usually the accountability row:
a government or bank often needs **a contract, a guaranteed SLA and someone legally
responsible** — which is also why companies such as **Red Hat** profit by selling **support
for free software**. The common real-world answer is a **mix**: Linux servers running a
proprietary core banking application.

The core trade-off is transparency and community power versus guaranteed, official support — neither model is universally "better," and many organisations use a mix of both.

### Common exam traps & quick MCQ facts

- Open source = source code **public**; proprietary = **closed** source, owner only modifies.
- Android is **open source** (AOSP); Windows, macOS, MS Office are proprietary.
- **GPL** = General Public License = **first copyleft** licence.
- **MIT** licence is **permissive**; created by Massachusetts Institute of Technology.
- **BSD** = Berkeley Software Distribution.
- Apache 2.0 is from the **Apache Software Foundation**.
- Copyleft = derivatives must use the **same** licence; permissive = can relicense.
- "Free software" means **freedom**, not zero price; started by **FSF** in the 1980s.
- **All free software is open source, but not all open source is free software** (GfG).
- Freeware ≠ open source (free price, closed code).
- Open source licensing is optional/not authenticated; proprietary licence is mandatory and authenticated.
- Main open-source drawback in exams: **no official support**.

### How to answer the previous questions

- **"Advantages and disadvantages of open source software with example":** 1-line definition + the advantages/disadvantages table (5–6 each) + examples Linux, Firefox, MySQL, Apache, Android; add the bank-Linux example sentence.
- **"Difference between open source and proprietary software; give one open source and one proprietary OS":** draw the comparison table (source code, cost, licence, support, customisation, management, examples) and answer **Linux (Ubuntu)** = open source OS, **Microsoft Windows** = proprietary OS.
- **If asked about licences / free vs open source:** use the licence table (GPL, MIT, BSD, Apache) with permissive vs copyleft, and the Free vs Open Source table.

*Source (GfG): Difference between Open source Software and Proprietary Software, Licenses of Softwares, Difference between Free Software and Open Source Software — https://www.geeksforgeeks.org/software-engineering/difference-between-open-source-software-and-proprietary-software/, https://www.geeksforgeeks.org/software-engineering/licenses-of-softwares/, https://www.geeksforgeeks.org/software-engineering/difference-between-free-software-and-open-source-software/. Proprietary pros/cons table, freeware/shareware/EULA/public domain, Stallman/GNU and OSI names are (not from GfG).*

**Previous Written questions:**
- **Write down the advantages and disadvantages of Open source software with example.** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 549 (ET: BIBM)]*
- **Open source এবং Proprietary Software -এর মধ্যে পার্থক্য লিখুন। একটি Open source এবং একটি Proprietary Operating system এর উদাহরণ দিন।** *[41th BCS 2021 compact it 881-882 (ET: N/A)]*

## UI/UX Design (0, 2)

**UI (User Interface)** design is about how a product **looks**; **UX (User Experience)** design is about how it **works and feels** to actually use.

**GfG definitions:**
- **UI Design** "refers to the interface through which users interact with a website or digital product" — it works with "colors, fonts, buttons, layouts, and other visual elements to make applications attractive and interactive."
- **UX Design** is a **user-centered** method that makes sure a product is easy to navigate, meets user expectations and achieves business goals; it focuses on "user satisfaction, navigation, accessibility, and ease of use."

**Real-life analogy:** think of a car. The **UI** is the dashboard, steering wheel, seat colour and buttons — what you see and touch. The **UX** is how comfortable and easy the whole drive feels — whether you can find the horn fast, whether the seat hurts your back after an hour.

### UI vs UX

```
UI Design    : colours, fonts, buttons, layout, visual style — the
              screens and controls the user directly SEES and touches
UX Design      : the overall journey — navigation, ease of use,
              satisfaction, accessibility — how the user FEELS using the
              whole product
```
```
UI WITHOUT good UX  : a beautiful screen that's confusing to actually use
UX WITHOUT good UI    : a perfectly logical flow presented in an ugly,
                     unpolished interface
```
- The two work together: good UX design decides *what* should happen and *when*; good UI design decides *how that looks* on screen.

#### Comparison table (GfG)

| Aspect | UX Design | UI Design |
|---|---|---|
| Primary focus | Smooth, meaningful user experience | Visual appearance and interactive elements |
| Concentration | **How the product works** | **How the product looks** |
| Methods / deliverables | Wireframes, prototypes, user flows, research findings | Mockups, colours, fonts, layouts, style guides, icons |
| Emphasis | Usability, accessibility, user satisfaction | Visual appeal, consistency, responsiveness |
| Approach | User research, testing, problem-solving | Implementing visual elements, interface styling |
| Strategy | User-centred | Interface-centred (aesthetics) |
| Goal | Easy navigation, efficient interaction | Visually engaging, interactive screens |
| Components | User journey mapping, information architecture | Typography, icons, spacing, animations |
| Tools | Figma, Adobe XD, Balsamiq | Figma, Sketch, Adobe Photoshop |

### Why UI and UX matter (GfG)

| UI importance | UX benefits |
|---|---|
| **User experience** — smooth navigation | More user engagement and repeat use |
| **Engagement** — good design brings repeat visits | Better navigation and usability |
| **Branding** — visual appeal builds recognition and trust | Better brand image |
| **Efficiency** — less effort for the user | Competitive advantage |
| | **Lower development cost** — problems found early (before coding) |

### Core principles (GfG)

| UI principles | UX principles |
|---|---|
| **Simplicity** — remove anything unnecessary | **Clarity** — the user always knows what to do next |
| **User-centred design** | **Accessibility** — usable by people with disabilities |
| **Visibility** — important controls easy to see | **Usability** — easy to learn and use |
| **Consistency** — same action looks/behaves the same everywhere | **Efficiency** — tasks done in few steps |
| **Feedback** — confirm what just happened | **Delight** — a positive emotional response |

#### Seven key areas of good UX (GfG — the "UX honeycomb" idea)

1. **Useful** — solves a real user need.
2. **Desirable** — attractive visuals balanced with function.
3. **Accessible** — works for everyone, including disabled users.
4. **Credible** — professional, transparent, trustworthy.
5. **Findable** — logical content structure, good navigation.
6. **Usable** — intuitive, clear instructions.
7. **Valuable (value-impact)** — gives real benefit, simplifies tasks.

### UX/UI design process — step by step (not from GfG in this exact form; GfG says research must come before wireframing)

1. **User research** — interviews, surveys, find user needs (GfG: beginners often skip this — a mistake).
2. **Define** user personas and user journeys.
3. **Information architecture** — organise content and navigation.
4. **Wireframe** — rough black-and-white layout (UX).
5. **Prototype** — clickable model, test with users (UX).
6. **Visual design / mockup** — colours, fonts, icons (UI).
7. **Usability testing** and **feedback**, then iterate (GfG: keep iterating after production too).

| Stage | What you produce | Fidelity |
|---|---|---|
| **1. User research** | personas, user needs, competitor analysis | — |
| **2. Wireframe** | **layout and structure only** — boxes and labels, **no colour or images** | **low** |
| **3. Prototype** | a **clickable** model you can walk through | medium |
| **4. Visual UI design** | colours, typography, icons, spacing | **high** |
| **5. Usability testing** | real users attempting real tasks | — |
| **→ iterate** | findings feed **back to the wireframe** | |

**The loop is the method, not a decoration.** Design is deliberately iterative because
**fixing a problem in a wireframe costs minutes, while fixing it after release costs weeks**
— which is exactly why wireframes are kept deliberately crude: nobody argues about a
colour when the drawing is plainly a sketch, so the discussion stays on **structure**.

**Usability testing with real users** is the step most often skipped and most often asked
about. **Five users typically reveal most usability problems**, and the designer's own
opinion is not evidence — watching someone fail to find a button is.

**Nielsen's heuristics** worth naming: visibility of system status, match with the real
world, **user control and freedom (undo)**, consistency, **error prevention**, recognition
rather than recall, flexibility, minimalist design, **good error messages**, and help.
Accessibility (**WCAG**) belongs here too — contrast, keyboard access, alt text.

### Best practices for UI/UX in web design (GfG)

1. **Know your audience** — analyse what users demand, their preferences and needs.
2. **Navigation design** — simple, intuitive menus (top/bottom horizontal, left/right sidebar, drop-down for many pages).
3. **Simple layouts** — not too much text or images; use **whitespace** and **grid systems**.
4. **Mobile responsiveness** — layout adapts to desktop, tablet and phone.
5. **Visual hierarchy** — size, colour and placement guide attention to the most important content.
6. **Better loading experience** — animations/progress indicators reduce perceived waiting.
7. **Take feedback** — surveys, then improve.

### Common UI design mistakes

| # | Mistake | Simple explanation | Fix |
|---|---|---|---|
| 1 | **Ignoring user demands** (GfG) | Designing for yourself, not for the users | Do user research first |
| 2 | **Information overload / cluttered screens** (GfG) | Too many elements, no whitespace | Prioritise content, use whitespace |
| 3 | **Ineffective CTAs** (GfG) | "Call-to-Action" buttons unclear ("Click here") | Clear action words: "Apply for Loan" |
| 4 | **Poor mobile support** (GfG) | Site breaks on small screens | Responsive design |
| 5 | **Outdated design** (GfG) | Old look, old tools | Keep learning current trends |
| 6 | **Skipping user research** (GfG) | Jumping straight to wireframes | Research → wireframe → prototype |
| 7 | **Feature overload** (GfG) | More features ≠ better UX; causes cognitive overload | Keep only valuable features |
| 8 | **Inconsistent design** | Buttons/colours/fonts look or behave differently across screens | Use a style guide / design system |
| 9 | **Poor visual hierarchy** | Everything looks equally important | Bigger/bolder for key items |
| 10 | **Ignoring feedback** | No confirmation after an action (form submitted?) | Show message, spinner, success tick |
| 11 | **Not designing for accessibility** | Bad colour contrast, no screen-reader labels, mouse-only | Contrast, alt text, keyboard navigation |
| 12 | **Unclear error messages** (not from GfG) | "Error 0x45" | "Password must be at least 8 characters" |

**Worked example — a bank login screen:**
- Bad UI: grey text on grey background, tiny "Login" link, no message after wrong password, page does not fit on mobile.
- Good UI/UX: high-contrast fields, big "Login" button (clear CTA), "Wrong password — 2 tries left" message (feedback), responsive layout, "Forgot password?" link visible (findable).

| | **UX — User Experience** | **UI — User Interface** |
|---|---|---|
| Concerned with | **how it feels and works** | **how it looks** |
| Asks | *Can the user achieve their goal easily?* | *Is it clear, consistent and attractive?* |
| Deliverables | research, personas, user flows, **wireframes**, information architecture | colours, typography, icons, spacing, components |
| Skills | research, psychology, analysis | visual and graphic design |
| Comes | **first** — structure before surface | **after** the structure is settled |

**The standard analogy: UX is the layout of the house — where the rooms go and whether you
can reach the kitchen from the dining room; UI is the paint, the furniture and the light
fittings.**

**Why both are needed, and why the order matters:** a **beautiful interface over a confusing
flow is still unusable**, and a well-structured flow that looks amateurish loses user trust.
But doing UI first means decorating a layout that may have to be torn up — which is the
reason wireframes are intentionally grey and plain.

The term covering both is **product design**, and the measures of success are different:
**UX is judged by task completion rate, time on task and error rate**, while **UI is judged
by clarity, consistency and visual appeal**.
UX decides the *shape* of the experience before UI paints the final visual layer on top of it — skipping either step produces a product that is either ugly or confusing.

### Related terms (not from GfG)

| Term | Meaning |
|---|---|
| **Wireframe** | Low-fidelity skeleton layout (boxes and lines) |
| **Mockup** | High-fidelity static visual (real colours/fonts) |
| **Prototype** | Interactive, clickable model for testing |
| **GUI** | Graphical User Interface — windows, icons, menus, pointer (WIMP) |
| **CLI** | Command Line Interface — typed commands |
| **HCI** | Human–Computer Interaction — the academic field behind UI/UX |

### Common exam traps & quick MCQ facts

- UI = **User Interface** (look); UX = **User Experience** (feel/how it works).
- UX deliverables = **wireframes, prototypes, user flows**; UI deliverables = **mockups, style guides, icons**.
- UX starts with **user research**; skipping it is a classic mistake.
- **Consistency** and **feedback** are core UI principles.
- **Accessibility** = usable by people with disabilities (contrast, screen readers, keyboard).
- CTA = **Call To Action** button.
- **Responsive design** = layout adapts to screen size.
- **Visual hierarchy** = using size, colour, position to show importance.
- Popular tools: **Figma**, Adobe XD, Sketch, Balsamiq.
- More features does **not** mean better UX (cognitive overload).
- Good UX finds problems early → **reduces development cost**.

### How to answer the previous questions

- **"What is the common mistake of UI design?":** define UI in one line, then list 6–8 mistakes from the table (ignoring users, clutter, weak CTA, no mobile support, inconsistency, poor hierarchy, no feedback, no accessibility) with one-line fix each; end with the bank login example.
- **"What is UI/UX? What is the difference between them?":** both definitions + car analogy, then the 6–8 row comparison table (looks vs works, mockup vs wireframe, tools), and one sentence that UX plans and UI paints.

*Source (GfG): Principles of UI/UX Design, Difference between UI & UX Design, Best UI/UX Practices for Web Design — https://www.geeksforgeeks.org/techtips/principles-of-ui-ux-design/, https://www.geeksforgeeks.org/blogs/difference-between-ui-and-ux-design/, https://www.geeksforgeeks.org/best-ui-ux-practices-for-web-design/. Design-process ordering, related-terms table, mistakes 8–12 and the bank login example are (not from GfG).*

**Previous Written questions:**
- **What is the common mistake of UI design?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1036 (ET: BUET)]*
- **What is UI/UX? What is the difference between them?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 1123-1124 (ET: BREB)]*

## CI/CD & DevOps Methodologies (0, 1)

**CI/CD** automates how code moves from a developer's machine to production, and is central to modern **DevOps** practice (merging Development and Operations into one collaborative workflow).

**Full form:** CI/CD = **Continuous Integration and Continuous Delivery / Continuous Deployment**. GfG: CI/CD automates the **building, testing and releasing** of applications, and plays a foundational role in DevOps.

**Simple definition:** every time a developer saves (commits) code, a robot automatically builds it, tests it and — if everything is fine — gets it ready to go live (or even puts it live).

**Real-life analogy:** a car factory assembly line. Each part (code change) is checked by machines as soon as it arrives, instead of waiting until the whole car is built to discover that the doors do not fit.

> Note: some question papers write "**CI/DI**". It means the same idea — Continuous Integration / Continuous Delivery (or Deployment). Answer it as CI/CD and mention this.

### Life before and after CI/CD (GfG)

| Before CI/CD | After CI/CD |
|---|---|
| Code merged rarely → big **integration conflicts** ("integration hell") | Developers commit **frequently** to a shared repository |
| **Manual testing** → bugs found late | **Automated build and test** on every commit |
| Long deployments, changes released in **large risky batches** | **Small, frequent** updates |
| Dev and Ops teams separate | Better transparency and **collaboration** |

### Continuous Integration (CI)

Developers merge their code changes into a **shared repository frequently** (often several times a day), and each merge automatically triggers a **build and test run**, catching integration problems early instead of at the end. If the build fails, the developer is **notified immediately** (GfG).

#### CI workflow — step by step (GfG)

1. Developer writes/changes code and **commits** it.
2. The **CI tool** (e.g., Jenkins) automatically builds the code and runs automated tests.
3. **Issues detected** — failed build/test is reported to the developer.
4. Developer **fixes** and recommits.
5. **Validation success** — build and tests pass.
6. Validated code is **merged into the main branch**.
7. Application is **ready** for the next environment (staging).

### Continuous Delivery vs Continuous Deployment (both called "CD")

```
Continuous Delivery    : every change that passes automated tests is
                         READY to release (deployed to STAGING), but a
                         human still gives MANUAL approval before it
                         actually goes to production
Continuous Deployment    : goes a step further — every passing change is
                         released to production AUTOMATICALLY, with no
                         manual approval step (needs very strong automated
                         testing and monitoring)
```

### A typical CI/CD pipeline

Short version:

```
1. Checkout : pull the latest code from the repository
2. Build      : compile/package the application
3. Test         : run automated tests (unit, integration)
4. Deploy         : release to staging, then (with approval, or
                    automatically) to production
```

Full pipeline components (GfG):

| # | Stage | What happens |
|---|---|---|
| 1 | Commit change | Code change saved in version control (Git) |
| 2 | Build trigger | System detects the commit and starts the pipeline |
| 3 | Build | Code compiled and packaged into a deployable **artifact** |
| 4 | Build outcome notification | Success/failure sent to developers |
| 5 | Test execution | Automated tests check functionality and quality |
| 6 | Test outcome notification | Results shared with the team |
| 7 | Deliver build to staging | Deployed to a production-like environment for final checks |
| 8 | Deploy to production | Released to end users |

![Continuous Integration and Continuous Delivery process diagram: developers commit code to a shared repository, which triggers an automated build, then automated testing, then staging, and finally release to production](images/cicd-pipeline.png)

*The pipeline runs **commit -> build -> test -> release**, and every step after the commit is automated. Keep the three terms apart, because the distinction is the usual exam question. **Continuous Integration (CI):** developers merge into the shared repository frequently, and each merge automatically triggers a build and the test suite, so integration bugs surface within minutes instead of at the end. **Continuous Delivery (CD):** every build that passes is automatically prepared and kept **ready to release**, but a human still presses the button. **Continuous Deployment:** that last manual approval is removed too, and every passing build goes straight to production. The payoff is small, frequent, low-risk releases and fast feedback; the cost is that you must have a trustworthy automated test suite. (Diagram: GeeksforGeeks, "CI/CD - Continuous Integration and Continuous Delivery".)*

#### Example pipeline file (GitHub Actions, simplified — not from GfG)

```yaml
name: CI
on: [push]                     # run on every push (commit)
jobs:
  build-test:
    runs-on: ubuntu-latest      # fresh Linux machine
    steps:
      - uses: actions/checkout@v4   # 1. checkout code
      - run: mvn package            # 2. build (Java/Maven)
      - run: mvn test               # 3. run unit tests
```

- Every `git push` starts this job automatically.
- If `mvn test` fails, the job turns **red** and the developer gets a notification.

| Point | CI | Continuous Delivery | Continuous Deployment |
|---|---|---|---|
| Focus | Merging + auto build/test | Always release-ready | Fully automatic release |
| Human approval needed | N/A | Yes, before production | No |
| Ends at | Tested build / main branch | Staging (prod with a click) | Production |
| Goal | Catch integration bugs early | Reduce release risk | Fastest possible delivery |

### DevOps — the culture around CI/CD

**GfG definition:** DevOps is "a modern approach to software development that brings **development and operations** teams together to deliver applications faster and more reliably."

Core principles (GfG): collaboration between Dev and Ops; **automation** of build, test, deploy; faster, more frequent releases; better reliability and **monitoring**.

#### DevOps lifecycle — 8 phases (GfG)

| # | Phase | What happens | Common tools (GfG) |
|---|---|---|---|
| 1 | **Plan** | Requirements, backlog, sprint planning, user stories | Jira, Confluence, Trello, Azure Boards |
| 2 | **Code** | Write code, code review, branches | Git, GitHub, GitLab, Bitbucket |
| 3 | **Build** | Compile and package into artifacts | Jenkins, Maven, Gradle, Docker |
| 4 | **Test** | Automated unit, integration, security, performance tests | Selenium, JUnit, TestNG, SonarQube, JMeter |
| 5 | **Release** | Versioning, approval, release scheduling | Git tags, Jenkins, ArgoCD |
| 6 | **Deploy** | Push to production; blue-green, canary, rolling updates | Kubernetes, Helm, Ansible, Terraform |
| 7 | **Operate** | Day-to-day running, uptime, reliability | Kubernetes, cloud consoles |
| 8 | **Monitor** | Logs, metrics, alerts; feedback goes back to Plan | Prometheus, Grafana, ELK Stack, Datadog, New Relic |

![DevOps lifecycle chart showing seven stages arranged around the centre: Continuous Development, Continuous Integration, Continuous Testing, Continuous Deployment, Continuous Monitoring, Continuous Feedback and Continuous Operations](images/devops-lifecycle.webp)

*These are the **7 Cs of DevOps**, and the word that matters is **Continuous** in front of every one. The cycle never ends — it is usually drawn as an **infinity loop** precisely because **Dev** (plan, code, build, test) and **Ops** (release, deploy, operate, monitor) feed each other forever. **Continuous Monitoring and Continuous Feedback** are what close the loop, sending what production actually does back into the next round of development. DevOps is a **culture plus a toolchain**, not a tool: it exists to break the wall between developers who want change and operations who want stability. The practices that implement it are **CI/CD**, **Infrastructure as Code**, containers and automated monitoring. (Diagram: GeeksforGeeks, "DevOps Lifecycle".)*

(The DevOps symbol is an **infinity loop** — Dev on the left half, Ops on the right half; not from GfG.)

#### Deployment strategies (GfG names them)

- **Blue-green:** two identical environments; switch traffic from old (blue) to new (green) at once; easy rollback.
- **Canary:** release to a small % of users first, then everyone (not from GfG detail).
- **Rolling update:** replace servers/instances one by one (not from GfG detail).

| Point | Traditional (Waterfall) | Agile | DevOps (not from GfG) |
|---|---|---|---|
| Teams | Separate dev, test, ops | Dev + business together | Dev + Ops (+ QA) together |
| Release | Once, at the end | Every sprint | Continuously, many times a day |
| Automation | Low | Medium | Very high (CI/CD) |

### Common CI/CD tools (GfG)

| Tool | Note |
|---|---|
| **Jenkins** | Open-source automation server — the most famous CI tool |
| **GitHub Actions** | CI/CD built into GitHub |
| **GitLab CI/CD** | Built into GitLab |
| Concourse, GoCD, Spinnaker, Screwdriver | Other pipeline / CD tools (Spinnaker = multi-cloud CD) |
| Docker, Kubernetes | Containers and orchestration used in build/deploy |

### Best practices (GfG)

1. Keep application code **and pipeline configuration** in version control.
2. Add code-quality and **security checks** in the pipeline.
3. Monitor performance; fix **flaky tests** quickly.
4. Use **caching** to speed up builds.
5. Keep logs and reports accessible.
6. Use **deployment approvals** or **automatic rollback** for production safety.

### Why it matters (advantages)

```
Catches bugs EARLY, when they are cheap to fix, instead of late
Removes slow, error-prone MANUAL deployment steps
Enables much FASTER, more frequent releases (smaller, less risky)
Improves collaboration between developers and operations teams (DevOps)
```

**Disadvantages / challenges (not from GfG):** setup cost and learning curve; needs good automated tests (bad tests = false confidence); pipeline maintenance; culture change is hard.

### Common exam traps & quick MCQ facts

- CI = **Continuous Integration**; CD = **Continuous Delivery** or **Continuous Deployment**.
- Continuous **Delivery** = manual approval before production; Continuous **Deployment** = no manual step.
- CI triggers a build + test on **every commit** to a shared repository.
- **Jenkins** = open-source CI server (most asked tool).
- DevOps = **Dev**elopment + **Op**eration**s**.
- DevOps lifecycle: Plan → Code → Build → Test → Release → Deploy → Operate → Monitor.
- Monitoring tools: Prometheus, Grafana; containers: Docker; orchestration: Kubernetes; IaC: Terraform, Ansible.
- **Blue-green deployment** = two identical environments, switch traffic.
- **Staging** = production-like environment for final testing.
- CI/CD replaces large risky releases with **small frequent** ones.

### How to answer the previous questions

- **"What is CI/DI (CI/CD) development model?":** expand the full form (say CI/DI = CI/CD), define CI, Continuous Delivery and Continuous Deployment, draw the pipeline (commit → build → test → staging → production), give the CI vs Delivery vs Deployment table, name tools (Jenkins, GitHub Actions, GitLab CI) and 3–4 benefits. Mention it is the core practice of DevOps.

*Source (GfG): Introduction to CI/CD, Introduction to DevOps, DevOps Lifecycle — https://www.geeksforgeeks.org/devops/what-is-ci-cd/, https://www.geeksforgeeks.org/devops/introduction-to-devops/, https://www.geeksforgeeks.org/devops/devops-lifecycle/ (lifecycle phases taken from search summary of this page). GitHub Actions YAML, canary/rolling detail, infinity symbol, Waterfall/Agile/DevOps table and disadvantages are (not from GfG).*

**Previous Written questions:**
- **What is CI/DI development model?** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1333 (ET: BUET)]*

## CMMI & Software Quality Standards (0, 0)

Since this bank already asks about ISO 9126 quality characteristics as part of design metrics, CMMI — the standard framework for judging an *organisation's* process maturity — is a plausible, closely related next topic.

### What CMM and CMMI are

**Capability Maturity Model Integration (CMMI)** rates how mature and disciplined an organisation's software development *process* is — not the software itself, but how consistently and reliably the organisation builds it.

- **CMM (Capability Maturity Model)** was developed by the **SEI — Software Engineering Institute** (Carnegie Mellon University, USA). GfG: "CMM specifies an increasing series of levels of a software development organization." It is called **SEI-CMM**.
- **CMMI** is the **successor of CMM**. GfG: because "CMM is a reference model of matured practices in a **specific discipline**, it becomes difficult to integrate these disciplines." CMMI **integrates** software engineering, systems engineering and people management into one framework.

**Simple definition:** CMMI is a "grade card" for a software company's working style. Level 1 = chaos; Level 5 = a company that keeps measuring and improving how it works.

**Real-life analogy:** a kitchen. Level 1 cooks by instinct; Level 3 every cook follows the same written recipe; Level 5 the recipe itself is measured (taste scores, cooking time) and improved every month.

### Objectives of CMMI (GfG)

1. Meet customer needs and expectations.
2. Create value for investors.
3. Increase market growth.
4. Improve product and service quality.
5. Build industry reputation.

### Two representations of CMMI (GfG)

| Point | Staged representation | Continuous representation |
|---|---|---|
| Idea | Fixed sequence of improvements; each stage is the foundation for the next | Organisation **chooses** specific process areas to improve |
| Measures | **Maturity levels** (1–5) of the whole organisation | **Capability levels** (0–5) of individual processes |
| Benefit | Easy **comparison between organisations** | Focus on processes that matter most / highest risk |

### The five maturity levels (staged)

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

GfG detail per level:
- **Level 1 Initial:** no management control, "unpredictable outcomes", **no KPAs**.
- **Level 2 Managed:** requirements are managed, processes follow documented plans, projects become **predictable**, less risk.
- **Level 3 Defined:** "Processes are well characterized and described using **standards**, proper procedures, and methods."
- **Level 4 Quantitatively Managed:** quantitative (number-based) objectives; **statistical analysis** guides improvement.
- **Level 5 Optimizing:** "continuous improvement in processes and their performance" — incremental and innovative.

### Capability levels (continuous) — 0 to 5 (GfG)

| Level | Name | Meaning |
|---|---|---|
| 0 | **Incomplete** | Process partly or not performed |
| 1 | **Performed** | Process is done, but not stable; no schedule/quality guarantee |
| 2 | **Managed** | Planned, monitored and controlled |
| 3 | **Defined** | Standardised as per organisational guidelines |
| 4 | **Quantitatively Managed** | Controlled with statistics and metrics |
| 5 | **Optimizing** | Continuous performance improvement |

Trap: capability levels start at **0**; maturity levels start at **1**.

### Original SEI-CMM levels with Key Process Areas (KPAs) (GfG)

Note: in the **old CMM**, Level 2 is called **Repeatable** and Level 4 is called **Managed**.

| CMM Level | Name | Key Process Areas (KPAs) |
|---|---|---|
| 1 | Initial | None |
| 2 | **Repeatable** | Project planning, configuration management, requirements management, subcontract management, software quality assurance |
| 3 | Defined | Peer reviews, intergroup coordination, organisation process definition, organisation process focus, training programs |
| 4 | **Managed** | Software quality management, quantitative management |
| 5 | Optimizing | Process change management, technology change management, **defect prevention** |

| Level | Name | Characteristic |
|---|---|---|
| **1** | **Initial** | **chaotic and ad hoc**; success depends on individual heroics and is **not repeatable** |
| **2** | **Managed / Repeatable** | basic project management exists; **successes can be repeated on similar projects** |
| **3** | **Defined** | processes are **documented and standardised across the organisation**, not just per project |
| **4** | **Quantitatively Managed** | processes are **measured and controlled with statistics** |
| **5** | **Optimizing** | focus on **continuous process improvement** from the measurements |

**CMMI — Capability Maturity Model Integration**, from the **SEI at Carnegie Mellon** —
rates **how mature and repeatable an organisation's processes are**, not how good a single
product is. That distinction is the usual exam point: a level-1 organisation can still ship
excellent software, but **only by luck and individual effort**, and it cannot promise to do
it again.

**The progression to remember: ad hoc → repeatable → standardised → measured →
improving.** Note that **measurement does not appear until level 4** — you cannot control
statistically what you have not yet standardised, which is why the levels must be climbed
in order.

**Against ISO 9001:** CMMI is a **maturity model with five graded levels**, specific to
software and systems engineering; **ISO 9001** is a **pass/fail certification** of a quality
management system, applicable to any industry. **Six Sigma** targets defect reduction
(**3.4 per million**) through DMAIC.
Each level builds on the one before it — an organisation cannot skip straight to "continuously optimising" a process it has not even standardised yet.

| Level | Focus | Analogy |
|---|---|---|
| 1 | Chaos, individual effort | No recipe, just cooking on instinct |
| 2 | Project-level discipline | Each cook keeps their own recipe notebook |
| 3 | Standard, documented process | Everyone uses the same recipe |
| 4 | Measured with numbers | Cooking time and taste are measured |
| 5 | Continuous improvement | The recipe itself keeps getting refined |

### Why it matters in practice

```
Many government and large enterprise contracts REQUIRE a minimum CMMI
level before a vendor is even considered
Higher CMMI level generally correlates with fewer defects, more
predictable schedules and costs
```

### Shortcomings of CMM (GfG)

- Companies may chase the **level badge** instead of real improvement.
- Emphasises **documentation** over outcomes.
- Lacks formal theory and enough empirical validation; improvement hard to measure.
- Not suitable for **small teams**; less agile for fast-changing technology/business.

| Aspect | CMM | CMMI |
|---|---|---|
| Scope | Software engineering only | Many disciplines (software, systems, hardware, people) |
| Flexibility | Rigid, predefined practices | Can be tailored; staged or continuous |
| Adoption | Software industry | Broader, cross-industry |

### Software quality standards — ISO 9000 and ISO 9126

**ISO 9000 (GfG):** "a set of International Standards on quality management and quality assurance developed to help companies effectively document the quality system elements needed to an efficient quality system." **ISO 9000-3** gives guidelines for applying it to the creation, supply, installation and maintenance of **software**. (ISO 9001 is the certifiable standard — not from GfG.)

| Aspect | ISO 9000 | SEI-CMM |
|---|---|---|
| Purpose | Document the quality system | Define maturity levels of a software organisation |
| Focus | Customer–supplier relationship; reduce customer's risk in choosing a vendor | Help the supplier improve its **internal** processes |
| Origin | Hard-goods **manufacturing** | **Software** industry |
| Acceptance | Most countries | Mainly USA |
| Levels | **One** acceptance level (pass/fail) | **Five** levels |
| Validity | **3 years** | No expiry |
| Sector | Multi-sector | IT/ITES |
| Strategy | Repeatable standards | Continuous improvement |
| Assessment | **Audit**-based | **Appraisal**-based |

**ISO/IEC 9126** (product quality model, already used in this bank's design-metrics topic) lists six characteristics: **Functionality, Reliability, Usability, Efficiency, Maintainability, Portability** (memory trick "FRUEMP"). It was replaced by **ISO/IEC 25010** (not from GfG).

| Standard | Judges | Type |
|---|---|---|
| CMM / CMMI | Organisation's **process maturity** | Process model (levels) |
| ISO 9000 / 9001 | Organisation's **quality management system** | Certification (audit) |
| ISO/IEC 9126 / 25010 | The **software product** quality | Product quality model |

### Common exam traps & quick MCQ facts

- CMM developed by **SEI** (Software Engineering Institute), Carnegie Mellon University.
- CMMI = Capability Maturity Model **Integration**; successor of CMM.
- 5 maturity levels: **Initial, Managed (Repeatable), Defined, Quantitatively Managed (Managed), Optimizing**.
- Level 1 has **no KPA**.
- **Defect prevention** is a KPA of Level **5**.
- **Peer reviews** and **training** are Level **3** KPAs; **configuration management** and **SQA** are Level **2**.
- Capability levels: **0–5** (start at Incomplete); maturity levels: **1–5**.
- Staged → maturity levels; Continuous → capability levels.
- ISO 9000 has **one** level, valid **3 years**, audit-based; CMM has **five** levels, appraisal-based.
- ISO 9126 six attributes: Functionality, Reliability, Usability, Efficiency, Maintainability, Portability.

### How to answer the previous questions

No previous questions yet. Likely patterns:
- **"What is CMMI? Describe its maturity levels":** definition + SEI origin + 5-level list with one line each + mermaid ladder.
- **"Staged vs continuous / maturity vs capability levels":** use the two tables above.
- **"ISO 9000 vs SEI-CMM":** draw the 6–8 row comparison table.
- **MCQ "Which level has defect prevention / peer reviews?":** use the KPA table.

*Source (GfG): Capability Maturity Model Integration (CMMI), Capability Maturity Model (CMM), Difference between ISO9000 and SEI-CMM — https://www.geeksforgeeks.org/software-engineering/capability-maturity-model-integration-cmmi/, https://www.geeksforgeeks.org/software-engineering-capability-maturity-model-cmm/, https://www.geeksforgeeks.org/difference-between-iso9000-and-sei-cmm/. ISO 9001, ISO 25010, FRUEMP mnemonic and the three-standard table are (not from GfG).*

## COCOMO Model & Effort Estimation (0, 0)

Since Function Point Analysis is already covered in this bank's Cost Estimation topic, COCOMO — the other classic effort-estimation model — is a very plausible, closely related next question.

### What COCOMO is

The **Constructive Cost Model (COCOMO)**, proposed by **Barry Boehm in 1981**, estimates a project's **effort** (in person-months), **cost** and **schedule** from its estimated **size**, measured in **KLOC** (thousands of lines of code).

GfG: "COCOMO Model is a **procedural cost estimate model** for software projects", used to predict size, effort, cost, time and quality.

**Simple idea:** "Tell me how big the program will be (in thousand lines), and what kind of project it is — I will tell you how many person-months and how many calendar months it needs."

**Key terms:**
- **KLOC** = Kilo (thousand) Lines Of Code. 32,000 lines = 32 KLOC.
- **Effort (E or PM)** = total work in **person-months** (1 person working 1 month = 1 PM).
- **Development time (Tdev)** = calendar months from start to finish.
- **Staff (persons required)** = Effort / Time.

### The three project types (modes) (GfG)

| Aspect | Organic | Semi-detached | Embedded |
|---|---|---|---|
| Size | **2–50 KLOC** | **50–300 KLOC** | **300+ KLOC** |
| Complexity | Low | Medium | High |
| Team | Small, highly experienced, familiar | Mixed experience | Experts required |
| Environment / constraints | Flexible, familiar | Moderate | Strict (hardware, deadlines, regulations) |
| Example | Simple payroll / inventory system | System that interfaces with existing systems, e.g. a new DBMS | Flight control / ATM / air-traffic software |

### The three COCOMO levels of detail

```
Basic COCOMO         : a rough, early estimate from KLOC alone
Intermediate COCOMO     : adds 15 "cost drivers" (attributes like required
                        reliability, team experience, tool use) to refine
                        the basic estimate via an EAF multiplier
Detailed COCOMO           : applies cost drivers to EACH PHASE of the
                        project separately, for the most precise estimate
```

### 1. Basic COCOMO — formulas

```
Effort (person-months)     E    = a x (KLOC)^b
Development Time (months)  Tdev = c x (E)^d
Persons required           P    = E / Tdev
```

Symbols: `a, b, c, d` = constants that depend on the project type; `KLOC` = estimated size.

| Project type | a | b | c | d |
|---|---|---|---|---|
| Organic | **2.4** | **1.05** | 2.5 | **0.38** |
| Semi-detached | **3.0** | **1.12** | 2.5 | **0.35** |
| Embedded | **3.6** | **1.20** | 2.5 | **0.32** |

Note: `b > 1` means effort grows **faster than size** (diseconomy of scale): double the code → more than double the effort. `c` is always 2.5.

#### Worked example 1 — 4 KLOC, organic (GfG code output)

1. E = 2.4 × 4^1.05 = 2.4 × 4.287 = **10.29 PM**
2. Tdev = 2.5 × 10.29^0.38 = 2.5 × 2.425 = **6.06 months**
3. Staff = 10.29 / 6.06 = 1.7 ≈ **2 persons**

#### Worked example 2 — 400 KLOC in all three modes (GfG)

| Mode | Effort E | Tdev |
|---|---|---|
| Organic: 2.4 × 400^1.05 | ≈ **1295 PM** | 2.5 × 1295^0.38 ≈ **38 months** |
| Semi-detached: 3.0 × 400^1.12 | ≈ **2462 PM** | 2.5 × 2462^0.35 ≈ **38 months** |
| Embedded: 3.6 × 400^1.20 | ≈ **4772 PM** | 2.5 × 4772^0.32 ≈ **38 months** |

Lesson: same size, but embedded needs about **3.7×** the effort of organic. Time stays almost the same — more people are added instead.

#### Worked example 3 — 32 KLOC, semi-detached (computed, not from GfG)

1. 32^1.12 = e^(1.12 × ln 32) = e^(1.12 × 3.466) = e^3.882 ≈ 48.5
2. E = 3.0 × 48.5 ≈ **145.5 PM**
3. 145.5^0.35 = e^(0.35 × 4.980) = e^1.743 ≈ 5.71 → Tdev = 2.5 × 5.71 ≈ **14.3 months**
4. Staff = 145.5 / 14.3 ≈ **10 persons**
5. If one person-month costs Tk 1,00,000 → cost ≈ 145.5 × 1,00,000 = **Tk 1.455 crore**.

**Exam tip for calculating powers by hand:** x^y = e^(y × ln x). Keep ln 2 = 0.693, ln 10 = 2.303.

### 2. Intermediate COCOMO — cost drivers and EAF

Basic COCOMO uses size alone. Intermediate COCOMO multiplies by an **Effort Adjustment Factor (EAF)** built from **15 cost drivers**, each rated Very Low … Extra High and given a multiplier (nominal = 1.00). EAF = product of all 15 multipliers.

| Category | Cost drivers (GfG) |
|---|---|
| **Product** attributes | Required software reliability, size of application database, product complexity |
| **Hardware** attributes | Run-time performance constraints, memory constraints, volatility of virtual machine environment, required turnaround time |
| **Personnel** attributes | Analyst capability, software engineering capability, applications experience, virtual machine experience, programming language experience |
| **Project** attributes | Use of software tools, application of software engineering methods, required development schedule |

```
PM   = a x (KLOC)^b x EAF
Tdev = c x (PM)^d
```

| Project type | a | b | c | d |
|---|---|---|---|---|
| Organic | **3.2** | 1.05 | 2.5 | 0.38 |
| Semi-detached | 3.0 | 1.12 | 2.5 | 0.35 |
| Embedded | **2.8** | 1.20 | 2.5 | 0.32 |

(Only `a` changes for organic and embedded compared with Basic.)

#### Worked example 4 — 32 KLOC organic, high reliability (EAF = 1.15) (computed, not from GfG)

1. 32^1.05 = e^(1.05 × 3.466) = e^3.639 ≈ 38.05
2. PM = 3.2 × 38.05 × 1.15 ≈ 121.8 × 1.15 ≈ **140 PM**
3. Tdev = 2.5 × 140^0.38 = 2.5 × e^(0.38 × 4.942) = 2.5 × 6.54 ≈ **16.3 months**
4. Staff ≈ 140 / 16.3 ≈ **8.6 → 9 persons**

A driver rated **above nominal** that makes work harder (high reliability) has a multiplier > 1; good team capability gives a multiplier < 1.

### 3. Detailed COCOMO

GfG: Detailed COCOMO "goes beyond Basic and Intermediate COCOMO by diving deeper into project-specific factors". It applies the cost drivers **phase by phase**. The six phases (GfG):

1. Planning and requirements
2. System design
3. Detailed design
4. Coding and unit testing
5. Integration and testing
6. Maintenance (cost of maintenance)

### Code — Basic COCOMO in C (based on GfG program)

```c
#include <stdio.h>
#include <math.h>
int main() {
    double table[3][4] = {{2.4,1.05,2.5,0.38},   /* organic       */
                          {3.0,1.12,2.5,0.35},   /* semi-detached */
                          {3.6,1.20,2.5,0.32}};  /* embedded      */
    const char *mode[] = {"Organic","Semi-Detached","Embedded"};
    double kloc = 4;
    int m = (kloc <= 50) ? 0 : (kloc <= 300) ? 1 : 2;      /* choose mode by size */
    double E = table[m][0] * pow(kloc, table[m][1]);      /* effort  */
    double T = table[m][2] * pow(E, table[m][3]);         /* time    */
    printf("The mode is %s\n", mode[m]);
    printf("Effort = %g Person-Month\n", E);
    printf("Development Time = %g Months\n", T);
    printf("Average Staff Required = %.0f Persons\n", E / T);
    return 0;
}
```

Expected output (GfG):

```
The mode is Organic
Effort = 10.289 Person-Month
Development Time = 6.06237 Months
Average Staff Required = 2 Persons
```

![Types of COCOMO model diagram showing the three project classes — Organic, Semi-Detached and Embedded — with their differing size, team experience and complexity characteristics](images/cocomo-types.webp)

*COCOMO estimates effort from size, and the **first decision is which of these three classes the project falls into**, because that choice sets the constants. **Organic** — small team, familiar problem, relaxed requirements (effort = 2.4 x KLOC^1.05). **Semi-Detached** — medium size, mixed experience, a blend of rigid and flexible requirements (3.0 x KLOC^1.12). **Embedded** — large, complex, tight hardware and regulatory constraints (3.6 x KLOC^1.20). Notice the **exponent is greater than 1 in every case**: doubling the code size more than doubles the effort, which is the mathematical statement of why big projects go wrong. Development time follows as **Tdev = c x Effort^d**. The three flavours of the model are **Basic** (size only), **Intermediate** (adds 15 cost drivers) and **Detailed** (cost drivers applied phase by phase). (Diagram: GeeksforGeeks, "Software Engineering - COCOMO Model".)*
Everything else in a COCOMO estimate flows from that one starting number — how big, in lines of code, the finished project is expected to be.

### COCOMO II

An updated version (1995/2000, not from GfG) accounting for modern practices (object-oriented development, reuse, rapid prototyping) that the original 1981 model did not anticipate. Its sub-models: **Application Composition**, **Early Design**, **Post-Architecture** (not from GfG); it can use object points / function points as size.

### Advantages and disadvantages (GfG)

| Advantages | Disadvantages |
|---|---|
| Systematic, transparent cost estimation | Assumes **size** is the main cost factor |
| Estimates cost at different development stages | Ignores some team-specific characteristics |
| Identifies factors that affect cost and effort | Needs size (KLOC) early — hard to guess |
| Helps judge project feasibility | Based on assumptions; may be inaccurate |

| Point | COCOMO | Function Point Analysis |
|---|---|---|
| Size measured in | KLOC (lines of code) | Function points (features/complexity) |
| Language-dependent? | Yes — lines of code varies by language | No |
| Best used | Once code size can be estimated | Very early, before code exists |

### Common exam traps & quick MCQ facts

- COCOMO = **Constructive Cost Model**, by **Barry Boehm, 1981**.
- It is an **algorithmic / empirical** estimation model; size unit = **KLOC**.
- Three modes: **organic, semi-detached, embedded**; three levels: **basic, intermediate, detailed**.
- Basic organic constants: a = 2.4, b = 1.05, c = 2.5, d = 0.38.
- Embedded has the largest b (**1.20**) → effort grows fastest.
- `c = 2.5` for all modes.
- Intermediate COCOMO has **15 cost drivers** in **4** groups (product, hardware, personnel, project).
- Intermediate organic a = **3.2**; embedded a = **2.8**.
- EAF = product of cost-driver multipliers; nominal = 1.0.
- Staff = Effort / Time; effort unit = **person-month**.
- Organic 2–50 KLOC, semi-detached 50–300, embedded 300+ (GfG).

### How to answer the previous questions

No previous questions yet. Likely patterns:
- **"What is COCOMO? Explain its types":** definition + three modes table + three levels.
- **Numeric "Estimate effort and time for an X KLOC organic project":** write formulas, pick constants, show x^y = e^(y ln x) steps exactly as in examples 1–3, give E, Tdev and staff.
- **"Intermediate COCOMO / cost drivers":** list 4 groups with drivers and show PM = a·KLOC^b·EAF (example 4).
- **"COCOMO vs Function Point":** use the comparison table.

*Source (GfG): COCOMO Model - Software Engineering — https://www.geeksforgeeks.org/software-engineering/software-engineering-cocomo-model/. Worked examples 3–4, cost in Taka, COCOMO II sub-models/years and the ln trick are (not from GfG).*

## Software Configuration Management (0, 0)

Since Version Control (Git) is already covered in this bank, Software Configuration Management — the broader discipline Git is just one tool for — is a plausible, closely related next topic.

### What SCM is

**Software Configuration Management (SCM)** is the umbrella activity of identifying, controlling and tracking every version of a software product's components (code, documentation, tools) throughout its whole life.

- GfG: "SCM is just like an **umbrella activity** which is to be applied throughout software process. It manages and tracks emerging product and its versions."
- GfG (formal): SCM is a set of activities that **controls change** by identifying the items for change, setting up relationships between them, defining mechanisms for managing different versions, controlling changes, and **auditing and reporting** on the changes made.

**Simple definition:** SCM answers four questions at any moment: *What* is in our product? *Which version* of each piece? *Who changed what and when*? *Was the change approved*?

**Real-life analogy:** a building project's drawing office. Every drawing has a number and revision letter (A, B, C). Nobody may change an approved drawing without a signed change order from the chief engineer, and a register lists every revision.

### Key terms

| Term | Meaning |
|---|---|
| **Software Configuration Item (SCI / CI)** | Any item put under SCM control — source file, SRS, design document, test case, executable, compiler/tool version |
| **Baseline** (GfG) | "A set of mutually consistent configuration items, which has been **formally reviewed and agreed upon**, and serves as the basis of further development." A milestone/reference point; after it, changes need **formal change control** |
| **Version** | One instance of an item at a point in time (1.0, 1.1, 2.0) |
| **Variant / branch** | A parallel version, e.g., Windows build vs Linux build |
| **Release** | A version delivered to customers |
| **CR** | Change Request |
| **CCB** | **Change Control Board** — person/group that approves or rejects changes |
| **ECR / ECO** | Engineering Change Request / Order — documents an approved change |
| **Check-out / check-in** | Take an item out of the project database to edit; put it back as a new version |

### The core SCM activities (process steps)

```
Configuration identification  : decide WHAT counts as a trackable item
     ("configuration item") — source files, documents, test cases, tools;
     group them into BASELINES
Version control                 : track every CHANGE to each item over time
Change control                    : a formal process for REVIEWING and
     APPROVING proposed changes before they're made (CR -> CCB)
Configuration auditing               : verify the delivered product
     actually matches what was approved/recorded
Status accounting / reporting           : keep records of every item's
     history, available for reporting
```

#### 1. Identification and establishment (GfG)
Identify configuration items, form **baselines** at specific points (e.g., after SRS approval = requirements baseline), set relationships between items.

#### 2. Version control (GfG)
Create different iterations of products. Numbering pattern: minor update → decimal increment (**1.1 → 1.1.1**), major change → next whole number (**2.0**), evolutionary paths → **branches**.

#### 3. Change control — step by step (GfG)

1. A **Change Request (CR)** is submitted.
2. It is **evaluated**: technical merit, side effects, impact on other items, **cost**.
3. Results go into a **change report**.
4. The **CCB** decides: approve/reject, status and priority.
5. If approved → an **ECR** is written.
6. The object is **checked out** of the project database.
7. The change is made and the object is **tested again** (SQA).
8. The object is **checked in** and version control creates the **next version**.

![Change control process diagram: a change request is submitted and evaluated, a change control board decides its status and priority, an engineering change request is generated for approved changes, the object is checked out, modified, retested and checked back in as a new version](images/scm-change-control.jpg)

*The gate in the middle is the point of the whole process: **nobody edits a baselined item directly**. A **change request** is raised, its **merit, impact and cost** are evaluated, and a **CCB (Change Control Board)** makes the final call on status and priority. Only then is an **ECR (Engineering Change Request)** issued, the item **checked out**, changed, **retested**, and **checked back in**, producing the next version. The check-out/check-in pair is what prevents two engineers overwriting each other. This is what separates a controlled project from chaos: without it, nobody can say which version of which component is in the released product. (Diagram: GeeksforGeeks, "System Configuration Management".)*

#### 4. Configuration auditing (GfG)
"A software configuration audit complements the formal technical review." It checks **completeness, correctness and consistency** — was the approved change made properly? Are all related items updated? Action items are tracked to closure.

#### 5. Status reporting (status accounting) (GfG)
Distribute accurate status: what changed, who did it, when, what else is affected. Outputs include admin guides, **release notes**, installation guides, FAQs.

### Why SCM is necessary — problems it solves (GfG)

1. **Inconsistency from object duplication** — team members keep personal copies; interface changes are not shared → integration fails.
2. **Concurrent access** — two engineers edit the same module at once and **overwrite** each other's work.
3. **Unstable development environment** — the manager "**freezes** objects to a baseline", so developers work against a fixed reference.
4. **System accounting** — records **who** changed **what** and **when**.
5. **Variant handling** — a bug found in one version must be fixed in **all** variants.

Also especially important in **outsourced / geographically distributed** teams (GfG).

```
Makes builds REPEATABLE  : exact versions of code/libraries are recorded,
     so the same build can be recreated reliably later
Enables PARALLEL development : several developers/teams can work on
     different branches of the same project at once, safely
Reduces risk of critical bugs  : changes are reviewed and tracked, so
     problems are caught and traced back to their source easily
```

### Importance / benefits (GfG table)

| Benefit | Description |
|---|---|
| Bug tracking | Links code changes to reported issues |
| Continuous deployment | Automation for reliable, timely delivery |
| Risk management | Problems detected and corrected early |
| Large project support | Orderly code management |
| Reproducibility | Exact versions recorded → repeatable builds |
| Parallel development | Many developers on different branches |

**Objectives (GfG):** control evolution of the system; enable team coordination; provide version control; allow replication and distribution; improve quality and reduce error risk.

GfG's "objectives" article also lists **operational** goals of a standard configuration: remote system administration, reduced user downtime (interchangeable machines), reliable data backups (standard user-data directories), easy workstation setup, multi-user support, and remote software installation.

### Advantages and disadvantages (GfG)

| Advantages | Disadvantages |
|---|---|
| Higher productivity — less time spent managing changes | Adds **complexity** for large systems |
| Fewer errors through testing/validation of every change | Hard to manage dependencies and integrations |
| Better communication through a central repository | Possible conflicts and **delays** in big teams (approval overhead) |
| More stable software through controlled modifications | Needs tools and training (not from GfG) |

### SCM tools (not from GfG list)

| Purpose | Tools |
|---|---|
| Version control | **Git**, SVN (Subversion), Mercurial, CVS |
| Repository hosting | GitHub, GitLab, Bitbucket |
| Build / release | Jenkins, Maven, Gradle |
| Configuration automation (infrastructure) | Ansible, Puppet, Chef |
| Issue / change tracking | Jira, Bugzilla |

| Point | Version Control (e.g. Git) | Full SCM |
|---|---|---|
| Scope | Tracks source code changes | Tracks code, docs, tests, builds, tools — everything |
| Includes | Commits, branches, merges | Change approval (CCB), baselines, audits, status reports |
| Relationship | One PART of SCM | The whole discipline |

![Version numbering diagram for a configuration object: an evolution path running 1.0 to 1.1, branching to 1.1.1 and 1.1.2 for minor fixes, continuing to 1.2, 1.3 and 1.4, and a significant change starting a new evolutionary path at 2.0](images/scm-version-control.png)

*Version control gives every configuration item an identity over time, and the numbering carries meaning. A **minor change** bumps the second digit (1.1 -> 1.2); a **patch or fix** adds a third (1.1 -> 1.1.1); a **major, incompatible change** starts a whole new evolutionary path (**2.0**). Note the branching — several variants can live at once, which is exactly why you need the tool: it answers *which exact set of item versions went into the release we shipped?* That frozen, approved set is called a **baseline**, and the five SCM activities around it are **identification, version control, change control, configuration auditing and status reporting**. (Diagram: GeeksforGeeks, "System Configuration Management".)*
Version control (Git) answers "what changed and when"; the rest of SCM answers the bigger question of "was this change actually approved, and does the final product match what we recorded."

### Common exam traps & quick MCQ facts

- SCM is an **umbrella activity** applied throughout the whole software process.
- **Baseline** = formally reviewed and agreed set of configuration items; changes after it need formal change control.
- **CCB** = Change Control Board — final authority on a change request.
- SCM tasks: identification, version control, change control, configuration audit, status reporting (accounting).
- Configuration audit checks **completeness, correctness, consistency**.
- Version control is **only one part** of SCM.
- Check-out → change → test → check-in = new version.
- SCM supports **reproducible builds** and **parallel development**.
- Git, SVN, CVS, Mercurial are version-control tools used in SCM.
- Same idea in project management = "configuration management and change control".

### How to answer the previous questions

No previous questions yet. Likely patterns:
- **"What is SCM? Why is it necessary?":** umbrella-activity definition + the five problems it solves (duplication, concurrent access, baseline, accounting, variants).
- **"Describe the SCM process / change control process":** list the five activities and draw the change-control flowchart (CR → evaluate → CCB → ECR → check-out → change/test → check-in).
- **"What is a baseline / configuration item?":** use the key-terms table.
- **"Version control vs SCM":** use the last table.

*Source (GfG): Objectives of Software Configuration Management, System configuration management - Software Engineering, Why SCM is necessary — https://www.geeksforgeeks.org/software-engineering/objectives-of-software-configuration-management/, https://www.geeksforgeeks.org/software-engineering/software-engineering-system-configuration-management/, https://www.geeksforgeeks.org/software-engineering/why-scm-is-necessary/. Tools table, variant/release definitions and the drawing-office analogy are (not from GfG).*

## Requirements Elicitation Techniques (0, 0)

Since this bank's Requirements Engineering topic already touches on gathering requirements from a busy customer, a dedicated question on the specific *techniques* used to elicit requirements is a plausible, closely related next step.

### What elicitation is

**Requirements elicitation** is the process of actively *gathering* requirements from stakeholders — widely considered the most difficult and error-prone part of requirements engineering, since it depends on effective communication between people who think very differently (business users vs. developers).

**Simple definition:** "elicit" means "to draw out". Requirements elicitation = drawing out from customers and users what the software must do (functional requirements) and how well it must do it (non-functional requirements).

**Where it sits:** Requirements engineering = Feasibility study → **Elicitation (and analysis)** → Specification (SRS) → Validation → Management. Elicitation is the second step and feeds the SRS.

**Real-life analogy:** a tailor taking measurements. If the measurements are wrong, no amount of good stitching (coding) will make the shirt fit.

**Stakeholder** = anyone affected by or interested in the system: customers, end users, managers, regulators (e.g., Bangladesh Bank for a bank system), developers, testers.

### Steps of requirements elicitation (GfG)

1. **Identify stakeholders** — everyone who participates in or is affected by the project.
2. **Gather requirements** — functional and non-functional, via interviews, surveys, discussions, etc.
3. **Prioritize requirements** — using **MoSCoW**: **M**ust-have, **S**hould-have, **C**ould-have, **W**on't-have (this time).
4. **Assess feasibility** — classify each requirement as **Achievable, Deferred, or Impossible**.

![Steps of requirement elicitation shown in sequence: identifying stakeholders, gathering requirements, documenting them, prioritising and then validating](images/elicitation-steps.webp)

*Elicitation is not one conversation, it is a **process with an order**. **Identify the stakeholders first** — miss one group and you will discover their requirements only after release. **Gather** the requirements using the techniques above. **Document** them so they can be reviewed. **Prioritise**, because no project can build everything (the common scheme is **MoSCoW — Must have, Should have, Could have, Won't have**). Finally **validate** with the stakeholders that what you wrote is what they meant. The reason this is genuinely hard is captured by GfG's own article title *"Why requirement elicitation is difficult"*: **users often cannot state what they want, different stakeholders want contradictory things, and requirements change while you are collecting them**. (Diagram: GeeksforGeeks, "Requirements Elicitation".)*

### The main techniques

#### 1. Interviews (GfG)

One-on-one (or small group) conversation with a stakeholder to dig into needs in depth.

| Type | Meaning (GfG) | When |
|---|---|---|
| **Open-ended (unstructured)** | "No pre-set agenda. Context-free questions may be asked to understand the problem" | Early, problem still unclear |
| **Structured** | "An agenda of fairly open questions is prepared. Sometimes a proper questionnaire is designed" | Specific details needed, limited time |

Example context-free questions: "Who will use this system? What problem does it solve? What would a successful outcome look like?"

#### 2. Brainstorming sessions (GfG)

- Group technique to "generate lots of new ideas", giving a platform to share views.
- A **trained facilitator** controls the group, avoids conflicts.
- **Every idea is documented** (no criticism during the session).
- At the end, ideas are **prioritised** into a requirements list.

#### 3. FAST — Facilitated Application Specification Technique (GfG)

- Purpose: bridge the **expectation gap** — what developers think vs what customers expect.
- Customers and developers work **together as one team** in structured meetings with a facilitator.
- Each participant prepares lists of:
  1. objects in the **environment** around the system,
  2. **outputs** produced by the system,
  3. **inputs** to the system (plus services/operations and constraints — not from GfG).
- Lists are combined, duplicates removed, then turned into **mini-specifications** and a draft specification.

#### 4. QFD — Quality Function Deployment (GfG)

Focus on **customer satisfaction**. Requirements are classified into three types (based on the Kano idea — not from GfG):

| Type | Meaning | Example (student result system, GfG) |
|---|---|---|
| **Normal** | Basic, stated objectives | Entering marks, calculating results |
| **Expected** | So obvious the customer does not even state them | Protection against unauthorized access |
| **Exciting** | Beyond expectation; delights the user | SMS alert to parents when results are published (not from GfG) |

#### 5. Use case approach (GfG)

- Combines **text and pictures** to describe **functional** requirements.
- **Actor** = "the external agent that lies outside the system but interacts with it" — **primary** (starts the use case) or **secondary** (helps).
- **Use case** = one interaction/goal (e.g., "Withdraw Cash").
- **Use case diagram** = stick figures (actors), ovals (use cases), lines (associations).

#### 6. Other common techniques (existing note + not from GfG detail)

```
Surveys/Questionnaires : distributed to MANY stakeholders at once, good
                   for gathering breadth of opinion quickly
Focus Groups        : small groups discuss needs together, surfacing
                   ideas one person alone might miss
Observation (ethnography) : watching stakeholders actually DO their current
                   work, to catch needs they wouldn't think to mention
Prototyping               : build a rough working MODEL early, to get
                   concrete feedback rather than abstract descriptions
Document analysis           : study existing forms, reports, manuals,
                   old system screens
JAD (Joint Application   : intensive workshops of users + developers,
   Development)             similar idea to FAST
```

### Comparison of techniques

| Technique | Best when | Strength | Weakness |
|---|---|---|---|
| Interview | Deep understanding of one stakeholder | Rich detail | Time-consuming, one person's view |
| Survey/Questionnaire | Many stakeholders, limited time each | Cheap, wide coverage | Shallow; low response |
| Brainstorming | Problem unclear, need new ideas | Many ideas fast | Needs good facilitator |
| FAST / JAD | Customer and developer must agree | Shared understanding quickly | Hard to bring everyone together |
| QFD | Customer satisfaction is the priority | Separates normal/expected/exciting | Needs analysis effort |
| Use case | Functional behaviour must be clear | Visual, easy to validate | Weak on non-functional needs |
| Observation | Users can't clearly describe their workflow | Finds hidden needs | Users may act differently when watched |
| Prototyping | Requirements vague or hard to describe | Concrete feedback | Users may think prototype = final product |

### Why it's hard (challenges)

```
Stakeholders often don't know exactly what they want until they SEE
     something concrete (which is why prototyping helps so much)
Different stakeholders WANT different, sometimes conflicting, things
Business users and developers speak different "languages" — technical
     vs domain terminology
Requirements change as the business itself changes, even mid-project
```

GfG adds: organizational/political influence, dependence on stakeholder commitment, conflicting priorities.

### Choosing the right technique — a worked scenario

```
"A customer says they're too busy to meet."

Solutions: send a short, focused SURVEY instead of requesting a long
meeting; offer OBSERVATION of their existing workflow (less of their
time than an interview); or ask for just 15 minutes for a highly
structured, prepared interview instead of an open-ended one; show a
quick PROTOTYPE and ask only for yes/no feedback.
```

**Worked scenario 2 — a bank wants a new mobile banking app:**
1. Stakeholders: customers, branch staff, IT security, Bangladesh Bank regulations.
2. Survey 2,000 customers on the features they want (breadth).
3. Structured interviews with 5 branch managers (depth).
4. Observe tellers handling fund transfers (hidden steps).
5. FAST workshop with business + IT to merge the lists.
6. QFD: Normal = balance check, transfer; Expected = secure login/OTP; Exciting = instant QR payment.
7. MoSCoW prioritise; feasibility check; write SRS.

### Features, advantages and disadvantages (GfG)

| Advantages | Disadvantages |
|---|---|
| Clarifies customer requirements | Time-consuming and expensive |
| Better stakeholder communication | Needs skilled/expert analysts |
| Higher chance of meeting needs | Requirements may keep changing |
| Prevents misunderstandings | Political/organizational influence |
| Finds risks early | Depends on stakeholder commitment |
| Supports project planning; builds confidence | Conflicting priorities; may still be incomplete |

Key features (GfG): stakeholder engagement, prioritisation, clear documentation, validation with stakeholders, **iterative** refinement, flexibility.

![Requirements Elicitation Techniques shown as five linked icons along a wave: Interviews, Brainstorming Sessions, Facilitated Application Specification Technique, Quality Function Deployment and Use Case Approach](images/elicitation-techniques.webp)

*Five named techniques, and the two with long names are the ones students forget. **Interviews** — open-ended (no fixed agenda, good for exploring) or structured (a prepared set of questions, sometimes a formal questionnaire). **Brainstorming** — a group generates ideas freely first and judges them afterwards. **FAST (Facilitated Application Specification Technique)** — a facilitated workshop where customers and developers sit together and build a combined list on the spot, which resolves conflicts in the room. **QFD (Quality Function Deployment)** — ranks requirements by what the customer actually values, sorting them into **normal, expected and exciting** requirements. **Use Case Approach** — describe the system as the sequence of interactions a user has with it. Add to these: **questionnaires** (cheap, reaches many people), **observation**, **document analysis** and **prototyping** (best when the customer cannot articulate what they want until they see something). (Diagram: GeeksforGeeks, "Requirements Elicitation".)*
Different techniques suit different situations — a skilled requirements engineer picks (or combines) the technique that fits the stakeholder's availability and how clearly they can already articulate what they need.

### Common exam traps & quick MCQ facts

- Elicitation = **gathering/discovering** requirements; it comes **after feasibility** and before specification (SRS).
- FAST = **Facilitated Application Specification Technique**.
- QFD = **Quality Function Deployment**; requirement types: **normal, expected, exciting**.
- "Expected" requirements are so obvious the customer does **not state** them.
- Interview types: **open-ended (unstructured)** and **structured**.
- In brainstorming, **all ideas are recorded**, no criticism; a facilitator leads.
- Actor = external entity outside the system; primary vs secondary.
- **MoSCoW** = Must, Should, Could, Won't.
- Feasibility categories: Achievable, Deferred, Impossible.
- Prototyping is best when requirements are **unclear**.
- Observation is also called **ethnography** (not from GfG).

### How to answer the previous questions

No previous questions on this exact topic yet. Likely patterns:
- **"What is requirement elicitation? Describe its techniques":** definition + steps + 5 GfG techniques (interview, brainstorming, FAST, QFD, use case) with 2 lines each.
- **"How will you gather requirements from a busy customer?":** use the worked scenario (survey, observation, short structured interview, prototype).
- **"Normal vs expected vs exciting requirements":** QFD table with examples.

*Source (GfG): Requirements Elicitation - Software Engineering — https://www.geeksforgeeks.org/software-engineering/software-engineering-requirements-elicitation/. Surveys/focus groups/observation/document analysis/JAD details, Kano link, the comparison table and the mobile-banking scenario are (not from GfG).*

## Test-Driven Development (TDD) & BDD (0, 0)

Since this bank already tests unit and integration testing heavily, TDD and BDD — modern development approaches built directly around writing tests — are a very plausible, closely related next topic.

### Test-Driven Development (TDD)

**GfG definition:** "Test-Driven Development (TDD) is a software development method in which you write **automation tests before the actual development** process starts, which is coding."

**Simple idea:** first write the exam question with its correct answer (the test), then study (write code) only enough to pass that exam — then tidy up.

**History (GfG):** TDD grew out of the **test-first programming** idea of **Extreme Programming (XP)**, from about **1999**. Kent Beck is known as the person who popularised it (not from GfG).

Write the **test before** the code — development is driven by a repeating **Red-Green-Refactor** cycle.
```
1. RED       : write a test for a feature that doesn't exist yet -> run it -> it FAILS
2. GREEN        : write the MINIMUM code needed to make that test PASS
3. REFACTOR       : clean up the code (remove duplication, improve structure),
                    keeping all tests still passing
   (repeat for the next small piece of functionality)
```

#### TDD process — 6 steps (GfG)

1. **Add a test case** that defines the expected functionality (it fails at first).
2. **Run the test** — confirm it fails (proves the test really checks something).
3. **Write code** — the minimum to pass.
4. **Run all tests again** — new code must not break old features.
5. **Refactor** — improve structure without changing behaviour.
6. **Repeat** for the next feature.

![Test Driven Development cycle diagram showing the three repeating phases: Red, write a failing test; Green, write just enough code to make it pass; and Refactor, improve the code structure while keeping the tests passing](images/tdd-cycle.webp)

*TDD inverts the usual order — **the test is written before the code exists**. **Red:** write a test for behaviour that is not built yet; it must compile but **fail**, which proves the test can actually detect the absence. **Green:** write the **minimum** code to make it pass, nothing extra. **Refactor:** clean up the internal structure while the tests stand guard, so behaviour cannot change silently. Then repeat for the next small piece. The benefits are a test suite that grows with the code, a design pushed toward small testable units, and documentation that cannot go stale. Related terms: **BDD** writes the same cycle in business language (Given-When-Then) and **ATDD** starts from acceptance criteria. (Diagram: GeeksforGeeks, "What is Test Driven Development (TDD)?".)*
The TDD cycle never lets code exist without a test proving it works — the test always comes first, even if it starts out red.

#### Worked example — TDD in Java with JUnit (not from GfG)

**Step 1 — RED:** we want a function that says whether a year is a leap year.

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class LeapYearTest {
    @Test void divisibleBy4IsLeap()      { assertTrue(LeapYear.isLeap(2024)); }
    @Test void centuryIsNotLeap()         { assertFalse(LeapYear.isLeap(1900)); }
    @Test void divisibleBy400IsLeap()    { assertTrue(LeapYear.isLeap(2000)); }
}
```
Running now → **compile error / fail** (class `LeapYear` does not exist). Red.

**Step 2 — GREEN:** write just enough code.

```java
class LeapYear {
    static boolean isLeap(int y) {
        return (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0);
    }
}
```
Run → all **3 tests pass**. Green.

**Step 3 — REFACTOR:** e.g., rename variable `y` to `year`, add a comment. Run tests again → still green.

Expected test runner output:
```
LeapYearTest > divisibleBy4IsLeap()   PASSED
LeapYearTest > centuryIsNotLeap()      PASSED
LeapYearTest > divisibleBy400IsLeap() PASSED
3 tests completed, 0 failed
```

#### Two schools of TDD (GfG)

| Point | Inside-Out (Detroit / Classicist) | Outside-In (London / Mockist) |
|---|---|---|
| Starts from | Smallest units first | User-facing layer, works inward |
| Mocks | Few | Heavy use of mocks and stubs |
| Design | Architecture **emerges** naturally | Aligned with business requirements from the start |
| Learning | Beginner-friendly, avoids over-engineering | Steeper learning curve |

#### TDD vs traditional testing (GfG)

| Aspect | TDD | Traditional testing |
|---|---|---|
| Order | Tests **before** code | Code before tests |
| Scope | Individual units | Whole system |
| Method | Small iterative steps | One big testing phase |
| Bug detection | **Early** | After development |
| Documentation | Tests act as documentation | Separate system-test documents |

#### Advantages and disadvantages of TDD (GfG)

| Advantages | Disadvantages |
|---|---|
| Continuous feedback on functionality | More code (test code enlarges codebase) |
| Better design and maintainability | **False sense of security** — passing tests ≠ bug-free |
| "Acts as a **safety net** against bugs" | Maintenance overhead — tests must be updated |
| Ensures requirements are met | Time-consuming to write tests |
| Short development cycle; early bug detection | Test environment setup needed |

### Behavior-Driven Development (BDD)

**GfG definition:** BDD "focuses on defining the **behavior of an application from the user's perspective**" and "promotes **collaboration** between developers, testers, and business stakeholders."

A **refinement of TDD** that shifts the focus from "does this code work" to "does the system behave the way stakeholders expect" — written so both technical and non-technical people can read it. BDD was introduced by **Dan North** around 2006 (not from GfG).

```
Given <some initial context>
When  <an event/action occurs>
Then  <an expected outcome should happen>
```
```
Example (Gherkin syntax):
Feature: Login
  Scenario: Successful login
    Given a user is on the login page
    When they enter valid credentials and click "Log in"
    Then they should be redirected to their dashboard
```

```
Example 2 — ATM withdrawal (not from GfG):
  Scenario: Withdraw with enough balance
    Given my account balance is 5000 Taka
    When I withdraw 2000 Taka
    Then I should receive 2000 Taka
    And my balance should be 3000 Taka
```

Each Given/When/Then line is linked to a small piece of code ("step definition") by a tool such as **Cucumber**, so the plain-English scenario becomes an **executable specification**.

#### BDD process (GfG)

1. **Define behaviour** in simple, user-centred language (scenarios).
2. **Write test scripts** (automate the scenarios).
3. **Develop functional code** to satisfy the behaviour.
4. **Execute and validate** the tests.
5. **Refactor** the code.
6. **Repeat** for new features.

### TDD vs BDD

| Aspect | TDD | BDD |
|---|---|---|
| Focus | Does the CODE work correctly? (implementation through tests) | Does the SYSTEM behave as users expect? |
| Stakeholders | Primarily **developers** | Developers, testers **and** business stakeholders |
| Specification | Test cases written before code | **Executable specifications** from behaviour |
| Level / scope | Usually **unit-level** | Feature / system behaviour level |
| Language | Programming-language test code (e.g. JUnit) | **Natural language** — Given-When-Then / **Gherkin** |
| Method | Developer-driven | Collaborative team approach |
| Tools | **JUnit, TestNG, NUnit** | **Cucumber, SpecFlow, JBehave** |

Both are **test-first**. BDD bridges business and development; TDD guards code quality at unit level (GfG).

| Point | TDD | BDD | ATDD (not from GfG) |
|---|---|---|---|
| Test written by | Developer | Whole team | Customer + team |
| Answers | "Is the code right?" | "Is the behaviour right?" | "Is the feature acceptable?" |

### Why they're used

```
Tests are written FIRST, so every piece of code has a test from the start
     (rather than tests being an afterthought added later, or skipped)
Forces clearer thinking about REQUIREMENTS before writing implementation
Gives a safety net -- changing code later is safer, since existing tests
     immediately reveal if something broke (regression)
BDD specifically improves communication between developers and business
     stakeholders, since everyone can read the same Given-When-Then scenario
```

Both fit naturally into **Agile/XP** and **CI/CD** pipelines (tests run automatically on every commit).

### Common exam traps & quick MCQ facts

- TDD = **Test-Driven Development**; tests are written **before** code.
- TDD cycle = **Red → Green → Refactor**.
- In the Green step, write the **minimum** code to pass.
- Refactoring step must **not change behaviour**.
- TDD came from **Extreme Programming (XP)** test-first idea (~1999).
- BDD = **Behavior-Driven Development**; format **Given–When–Then**; language **Gherkin**.
- BDD tool = **Cucumber** (also SpecFlow, JBehave); TDD tools = **JUnit**, TestNG, NUnit.
- TDD is developer-focused, unit level; BDD is collaborative, behaviour level.
- Detroit (inside-out) school uses few mocks; London (outside-in) school uses many mocks.
- Main TDD drawback: more code and a **false sense of security**.

### How to answer the previous questions

No previous questions yet. Likely patterns:
- **"What is TDD? Explain its cycle":** definition + Red-Green-Refactor diagram + the leap-year example + 3 advantages, 3 disadvantages.
- **"What is BDD? Give an example":** definition + Given-When-Then login/ATM scenario + tool Cucumber.
- **"TDD vs BDD" or "TDD vs traditional testing":** use the comparison tables.

*Source (GfG): What is Test Driven Development (TDD)?, Difference between BDD Vs TDD in Software Engineering — https://www.geeksforgeeks.org/software-engineering/test-driven-development-tdd/, https://www.geeksforgeeks.org/software-engineering/difference-between-bdd-vs-tdd-in-software-engineering/. Leap-year JUnit example, ATM scenario, Kent Beck/Dan North credits and the ATDD row are (not from GfG).*

## Microservices Architecture (0, 0)

Since this bank's Architecture & Design Patterns topic already covers MVC, microservices — the dominant modern architectural style for large systems — is a very plausible, increasingly common next topic.

### What microservices architecture is

**Simple definition:** instead of building one big program, you build many **small programs (services)**, each doing one job, and they talk to each other over the network.

**GfG definition:** "Microservices is an architecture where an application is divided into small, independent services that communicate over a network." Each service handles one specific **business capability**, and it can be developed and deployed separately, even in a **different programming language or framework**.

**Real-life analogy:** a big restaurant. A monolith is one cook who takes orders, cooks, makes dessert, washes dishes and handles the bill. Microservices is a team: order counter, grill cook, dessert cook, dishwasher, cashier. If the dessert cook is sick, people can still eat the main course. If the grill is too busy, you hire one more grill cook only — not a whole new restaurant.

```
Monolithic architecture   : the WHOLE application is ONE single,
     tightly-connected codebase, deployed as one unit
     (UI + business logic + data access layer all together)
Microservices architecture  : the application is SPLIT into many small
     services, each independently developed, deployed and scaled
```

### Key characteristics

```
Loosely coupled    : each service can be changed without forcing changes
                     on the others
Highly cohesive      : everything inside ONE service is about ONE
                     business capability (e.g. only payments)
Independently deployable : one service can be updated/redeployed WITHOUT
                     redeploying the whole application
Own data store          : each service often manages its OWN database,
                     rather than sharing one giant database
Polyglot                  : different services can use DIFFERENT
                     languages/frameworks, whichever fits that service best
API Gateway                 : a single entry point that routes incoming
                     requests to the correct microservice
Communicate over network      : via APIs (HTTP/REST, gRPC) or messages
                     (message broker / queue)
```

### How microservices work — step by step

1. The **client** (web browser or mobile app) sends a request, e.g. "place my order".
2. The request first reaches the **API Gateway** — the single entry point. It checks **authentication** (who are you?) and **authorization** (are you allowed?).
3. The gateway asks the **Service Registry / Discovery** where the "Order Service" is currently running (IP address + port), because instances start and stop all the time.
4. A **Load Balancer** picks one of the running Order Service instances.
5. The Order Service does its job using **its own database**.
6. If it needs another service (e.g. Payment), it calls it through an API (**synchronous**, wait for reply) or sends a message through a **message broker** (**asynchronous**, don't wait).
7. The response goes back through the gateway to the client.

### Core components (GfG list)

| Component | What it does |
|---|---|
| Microservice | Small, focused service handling one business capability |
| API Gateway | Single entry point; routing, authentication, logging, rate limiting |
| Service Registry & Discovery | Keeps the list of live service instances (IP, port) |
| Load Balancer | Spreads traffic over many instances of a service |
| Deployment infrastructure | **Docker** containers + **Kubernetes** orchestration |
| Message Broker | Asynchronous communication between services (e.g. Kafka, RabbitMQ — not from GfG) |
| Database per Microservice | Each service owns its own data store |
| Caching | Faster storage layer that reduces database load |
| Fault tolerance & resilience | Circuit breakers, retries, timeouts, fallbacks |

### Worked example — an e-commerce platform (Amazon-like)

```
Product Catalog Service  --\
User Authentication Service --\
Shopping Cart Service          --->  API Gateway  <---  Client app
Payment Service              --/
Order Management Service   --/

Each service has its OWN database and can be deployed/scaled independently.
```

GfG's fuller Amazon-like list: User, Search, Catalog, Cart, Wishlist, Order Taking, Order Processing, Payment, Logistics, Warehouse, Notification and Recommendation services.

**What happens on a sale day (Eid / Black Friday)?** Only the Cart, Order and Payment services get heavy traffic. In microservices you run, say, 10 copies of Payment Service and still 1 copy of Wishlist Service. In a monolith you must copy the **whole** application 10 times — wasting memory on parts nobody is using.

Real users (GfG): **Amazon** (moved from monolith to services), **Uber**, banking/FinTech (accounts, transactions, payments, risk as separate services), healthcare (records, scheduling, billing).

### Important microservices patterns

| Pattern | Problem it solves | Idea in one line |
|---|---|---|
| **API Gateway** | Client should not know 50 service addresses | One front door that routes, authenticates and logs |
| **Service Registry & Discovery** | Services start/stop, IPs change | Services register themselves; others look them up |
| **Circuit Breaker** | One failing service makes callers hang and fail too (cascading failure) | After repeated failures, stop calling it, return a fallback; retry after a timeout |
| **Saga** | A transaction spans many services and databases | Split into local transactions; on failure run **compensating actions** to undo earlier steps |
| **Database per Service** | Shared DB couples services tightly | Each service owns its private DB |
| **CQRS** | Reads and writes have different loads | Separate the **Command** (write) model from the **Query** (read) model |
| **Sidecar** | Logging, monitoring, security repeated in every service | Attach a helper process next to each service |
| **Serverless (FaaS)** | Don't want to manage servers | Stateless functions triggered by events, scaled by the cloud provider |
| **Strangler** | Moving from monolith safely | Replace the monolith piece by piece |

#### Circuit breaker states (not from GfG — standard pattern detail)

```
CLOSED     : normal; calls go through, failures are counted
   | failures cross a threshold
   v
OPEN       : calls are blocked immediately, fallback response returned
   | after a timeout
   v
HALF-OPEN  : a few test calls are allowed
   -> success : back to CLOSED
   -> failure : back to OPEN
```

Analogy: the electrical circuit breaker in your house trips to stop a short circuit from burning the whole wiring.

#### Saga worked example

Order Service creates order → Payment Service charges card → Inventory Service reserves item. If **Inventory fails** (out of stock), the saga runs compensations in reverse: **refund** the payment, then **cancel** the order. There is no single big ACID transaction across services.

### Communication styles

| Style | How | Example | Pro / Con |
|---|---|---|---|
| Synchronous | Request–response, caller waits | REST over HTTP, gRPC | Simple; but caller blocks, tight runtime coupling |
| Asynchronous | Message/event, caller does not wait | Message broker, event queue | Decoupled, resilient; but harder to trace and debug |

### Migrating from a monolith (GfG 9 steps)

1. **Assess** the monolith — find good candidates to pull out.
2. **Define services** — identify business capabilities and boundaries.
3. **Migrate gradually** — use the **Strangler Pattern**.
4. **Define APIs** — clear contracts between services.
5. **Set up CI/CD** — automate testing and deployment.
6. **Service discovery** — dynamic service-to-service calls.
7. **Logging & monitoring** — track performance and failures.
8. **Manage security** — consistent authentication/authorization.
9. **Improve iteratively** — refine with feedback.

### Monolithic vs Microservices

| Point | Monolithic | Microservices |
|---|---|---|
| Structure | Single codebase | Distributed services |
| Coupling | Tightly coupled | Loosely coupled |
| Deployment | One unit, all at once | Each service independently |
| Scaling | Scale the WHOLE app; hard horizontally | Scale just the busy service; easy horizontally |
| Technology | One stack for everything | Different stacks per service, if wanted |
| Complexity | Simpler to start with | More complex — needs network communication, monitoring |
| Communication speed | Fast in-process function calls | Slower network calls |
| Fault isolation | One crash can bring down everything | One service failing doesn't necessarily crash the rest |
| Maintenance | Simpler initially, harder as it grows | Needs more oversight (many moving parts) |
| Best for | Small team, small/early product | Large, complex, fast-growing systems |

#### Microservices vs SOA (not from GfG)

| Point | SOA | Microservices |
|---|---|---|
| Service size | Larger, enterprise-wide | Small, one capability |
| Communication | Often a central **ESB** (Enterprise Service Bus) | Lightweight APIs / simple brokers |
| Data | Often shared database | Database per service |

![Microservice architecture example: one application split into separate independently deployable services, each owning its own database, communicating over the network](images/microservices-architecture.jpg)

*Compare this with a **monolith**, where every module lives in one deployable unit and shares one database. Here each service is **small, independently deployable, and owns its own data**, which is what allows separate teams, separate scaling and separate technology choices. The supporting pieces you should be able to name: an **API gateway** as the single entry point that routes client requests, a **service registry and discovery** so services can find each other, a **load balancer**, and **fault tolerance** mechanisms such as the **circuit breaker** so one failing service does not cascade. The cost is real: more moving parts to operate, network latency between calls, and distributed transactions are hard. The standard migration route from a monolith is the **Strangler Pattern** — grow the new services around the old system and retire it piece by piece. (Diagram: GeeksforGeeks, "Microservice Architecture".)*
Microservices trade the simplicity of one codebase for the flexibility of independently scaling and deploying each piece — a trade-off that pays off mainly at large scale.

### Advantages and disadvantages

| Advantages | Disadvantages / challenges (GfG) |
|---|---|
| Independent deployment — faster, smaller releases | **Distributed communication** — network latency, failures, timeouts |
| Scale only the busy service — saves cost | **Data consistency** across many databases is hard (needs Saga) |
| Fault isolation | **Operational complexity** — many services to deploy and monitor |
| Technology freedom (polyglot) | **Testing & debugging** — tracing a failure across services is hard |
| Small teams own small services | Network calls slower than in-process calls |
| Fits CI/CD, DevOps, containers, cloud | Overkill for a small application |

### Common exam traps & quick MCQ facts

- Microservices = **loosely coupled, highly cohesive**, independently deployable services.
- Single entry point for clients = **API Gateway**.
- Pattern that stops cascading failures = **Circuit Breaker** (states: Closed, Open, Half-Open).
- Pattern for distributed transactions with undo steps = **Saga** (compensating transactions).
- Pattern that separates read and write models = **CQRS** (Command Query Responsibility Segregation).
- Recommended data approach = **Database per service** (not one shared DB).
- Gradual monolith-to-microservices migration = **Strangler Pattern**.
- Typical tools: **Docker** (containers), **Kubernetes** (orchestration).
- Monolith scales **vertically / as a whole**; microservices scale **horizontally per service**.
- In a monolith one bug can crash the whole app; microservices give **fault isolation**.
- "Polyglot" = each service may use a different language/database.
- Monolith is *not* always bad — it is simpler and faster for small apps.
- Microservices communication: synchronous (REST/HTTP, gRPC) or asynchronous (message broker).

### How to answer the previous questions

No previous questions yet. Likely patterns:
- **"What is microservices architecture?"**: GfG definition + 4-5 characteristics + the e-commerce diagram.
- **"Monolithic vs Microservices"**: use the 10-row comparison table; end with "monolith for small apps, microservices for large scalable systems".
- **"What is an API Gateway / Circuit Breaker / Saga?"**: one-line idea from the patterns table + the states diagram or the order-refund saga example.
- **"Advantages and challenges of microservices"**: the advantages/disadvantages table.
- **"How to migrate a monolith?"**: GfG 9 steps, stressing the Strangler Pattern.

*Source (GfG): Microservices - GeeksforGeeks, Monolithic Vs Microservices Architecture, Top 10 Microservices Patterns That Every Developer Should Know — https://www.geeksforgeeks.org/system-design/microservices/, https://www.geeksforgeeks.org/software-engineering/monolithic-vs-microservices-architecture/, https://www.geeksforgeeks.org/blogs/top-microservices-patterns/. Restaurant analogy, circuit-breaker state detail, Kafka/RabbitMQ examples and the SOA table are (not from GfG).*

## Software Reliability & Fault Tolerance (0, 0)

Since IT Governance & Risk Management is already covered in this bank, software reliability and fault tolerance — how a system keeps working despite failures — is a plausible, closely related next topic.

### Software reliability

**Simple definition:** how much you can **trust** the software to keep working without breaking.

**Technical definition:** the probability that software will work **correctly, without failure**, for a specified period under specified conditions.

**Analogy:** a reliable bus service is one that rarely breaks down on the road. A bus that breaks down often is unreliable, even if it is repaired quickly.

**Reliability attributes** (GfG) are the measures of reliability; they should be written into the **SRS** (Software Requirements Specification) as non-functional requirements.

### Fault, error and failure (not from GfG — standard terms)

| Term | Meaning | Example |
|---|---|---|
| **Fault (bug/defect)** | A mistake in the code or design | `if (x > 10)` written instead of `x >= 10` |
| **Error** | Wrong internal state caused when the fault is executed | A variable holds a wrong value |
| **Failure** | The user-visible wrong behaviour | The bill shows the wrong total |

Chain: **Fault → Error → Failure**. A fault that is never executed never causes a failure — which is why reliability depends on **how** the software is used.

### Reliability metrics (formulas)

| Metric | Full form | Meaning | Formula |
|---|---|---|---|
| **ROCOF** | Rate of Occurrence of Failure | How often failures happen | failures / time |
| **MTTF** | Mean Time To Failure | Average running time before a failure | average of the time gaps between successive failures |
| **MTTR** | Mean Time To Repair | Average time to find and fix a failure | total repair time / number of repairs |
| **MTBF** | Mean Time Between Failures | Full cycle: run until failure + repair | **MTBF = MTTF + MTTR** |
| **POFOD** | Probability of Failure on Demand | Chance a single request fails (no time involved) | failed requests / total requests |
| **Availability** | — | Fraction of time the system is usable | **A = MTTF / (MTTF + MTTR) = MTTF / MTBF** |

Symbols: MTTF = average up-time; MTTR = average down-time; MTBF = up-time + down-time of one cycle.

**Higher MTTF/MTBF = more reliable. Lower MTTR = faster recovery = more available.**

#### Worked example 1 — ROCOF and POFOD (GfG)
- 5 failures in 1000 hours → **ROCOF = 5/1000 = 0.005 failures/hour**.
- POFOD = 0.001 → **1 out of every 1000** requests fails.

#### Worked example 2 — MTTF, MTTR, MTBF, Availability (GfG numbers)
- MTTF = 70 hours, repairs took 2, 3 and 4 hours → **MTTR = 9/3 = 3 hours**.
- **MTBF = 70 + 3 = 73 hours**.
- **Availability = 70 / 73 ≈ 0.959 = 95.9%**.

#### Worked example 3 — MTTF from failure times
Failures at hour 10, 50, 100, 150. Gaps = 40, 50, 50. **MTTF = (40+50+50)/3 ≈ 46.7 hours** (average of the 3 gaps). (GfG's page divides the same sum by 2 and gets 70; the plain average of 3 gaps is 46.7 — read the question carefully for which convention is wanted.)

#### Worked example 4 — "What is the availability?" style
A server runs 1000 hours on average before failing and needs 10 hours to repair.
A = 1000 / (1000 + 10) = 1000/1010 ≈ **99.0%**.

| Availability | Nickname | Max downtime per year (approx., not from GfG) |
|---|---|---|
| 99% | "two nines" | ~3.65 days |
| 99.9% | "three nines" | ~8.76 hours |
| 99.99% | "four nines" | ~52.6 minutes |
| 99.999% | "five nines" | ~5.26 minutes |

### Factors affecting software reliability (GfG)
1. **Complexity** — more complex software is less reliable.
2. **Environmental changes** — working software can break when the OS, hardware or libraries change.
3. **Software failures** — errors, oversights, poor testing, misuse.
4. **Model limitations** — no single reliability model captures everything.

Note (not from GfG): unlike hardware, software does **not wear out**; its failure rate drops as bugs are fixed, but can jump up again when new changes add new bugs.

### Fault tolerance

**Definition (GfG):** "Fault tolerance is a property of software systems that allows them to continue functioning even in the event of failures or errors." Backup components take over automatically when the primary fails.

**Analogy:** a plane with two engines can still land if one engine fails.

### Four ways to deal with faults (not from GfG grouping)

```
Fault avoidance / prevention : stop faults from being introduced
Fault removal                : find and fix faults (testing, review)
Fault tolerance              : keep working even if a fault occurs
Fault forecasting            : predict likely faults and their effect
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

### Nine core fault-tolerance techniques (GfG)

| Technique | Idea |
|---|---|
| Redundancy | Duplicate critical components |
| Checkpointing | Save the system state periodically to restore later |
| Error detection & correction | Catch errors before they spread |
| Failure prediction | Algorithms anticipate failure for preventive action |
| Load balancing | Spread the work so nothing is overloaded |
| Autonomous systems | Self-diagnose and self-repair |
| Isolation & containment | Stop an error spreading to other parts |
| Replication | Many distributed copies of a service |
| Dynamic reconfiguration | Adapt in real time to faults |

**Recovery types (GfG):**
- **Forward error recovery** — detect the error and **correct the current state**, continue forward.
- **Backward error recovery** — **roll back** to an earlier saved (pre-fault) state, e.g. checkpoint.
- **Fault masking** — hide the error so it never affects output (e.g. voting).

### Key fault-tolerance schemes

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
Checkpointing & Rollback               : save state regularly; on failure
     go back to the last good checkpoint
```

#### Recovery Block structure (GfG)

```
ensure  T          <- T = acceptance test
   by   P          <- P = primary module (runs first)
   else by Q1      <- alternate 1 (runs only if P fails test T)
   else by Q2      <- alternate 2
   else error      <- all failed
```

Step by step: run P → check its result with T → if accepted, done → else restore state and run Q1 → check with T → … → if all fail, report error.

#### N-Version Programming (GfG)
- N ≥ 2 functionally equivalent programs (**versions**) built **independently** from the **same specification**.
- All versions run **in parallel**; a **voter (decision algorithm)** picks the result.
- Worked example: 3 versions compute a value → outputs 42, 42, 41 → voter returns **42** (majority).

#### Recovery Block vs N-Version Programming

| Aspect | Recovery Block | N-Version Programming |
|---|---|---|
| Execution | **Sequential** (one after another) | **Parallel** (all at once) |
| Checking | Acceptance test | Voting / decision algorithm |
| Time cost on failure | Extra time to run alternates | No extra wait — all already ran |
| Real-time suitability | Generally unsuitable | Better for critical real-time systems |
| Resource cost | Lower (alternates run only when needed) | Higher (N versions always run) |

![N-version programming diagram: a single Input feeds Version 1, Version 2 and Version n in parallel; all three outputs go into a Voter, which produces the final Output](images/nversion-programming.png)

*The idea is **design diversity**: the same specification is implemented **n separate times by independent teams**, and at runtime all versions run on the same input. The **Voter** compares their results and takes the **majority**, so a bug in any one version is outvoted and never reaches the output. This defends against **design faults**, which plain hardware duplication cannot — copying the same buggy program three times just gives you the same bug three times. With three versions this is **TMR (Triple Modular Redundancy)**, which survives one faulty version. The alternative technique on the same page is the **recovery block**: run the primary, test the result with an **acceptance test**, and if it fails, roll back and try an alternate implementation — that one is sequential, while N-version is parallel. The cost of both is obvious: several times the development effort. (Diagram: GeeksforGeeks, "Basic Fault Tolerant Software Techniques".)*
Triple Modular Redundancy accepts that any one copy might occasionally be wrong, and simply outvotes it — the system stays correct as long as at least two of the three copies agree.

### Reliability vs Availability vs Robustness

| Term | Question it answers |
|---|---|
| Reliability | How **rarely** does it fail? |
| Availability | How much of the time is it **usable** (fails rarely AND recovers fast)? |
| Robustness | Does it behave correctly even with **invalid input**? |
| Fault tolerance | Does it **keep working** when a component fails? |
| Resilience | Can it **adapt and continue** under disturbance? |
| Recoverability | How **fast/well** does it recover? |

### Advantages and disadvantages of fault tolerance (GfG)

| Advantages | Disadvantages |
|---|---|
| Improved reliability | Increased complexity (harder to build and test) |
| Increased availability | Increased cost (extra hardware/software/expertise) |
| Reduced downtime | Reduced performance (resources spent on checking) |
| Better performance through load sharing | Overhead of detection and recovery |
| | False alarms can cause unnecessary downtime |

### Common exam traps & quick MCQ facts

- **MTBF = MTTF + MTTR**.
- **Availability = MTTF / (MTTF + MTTR)**.
- Higher MTTF = more reliable; lower MTTR = faster repair.
- POFOD has **no time unit** — it is per request (on demand).
- ROCOF unit = failures per unit time.
- Correct operation despite **invalid input** = **Robustness** (GfG practice question), not reliability.
- TMR uses **3** copies + a **majority voter**.
- N-version programming: versions run in **parallel**; Recovery block: alternates run **sequentially** with an **acceptance test**.
- Rolling back to a checkpoint = **backward** error recovery; fixing the current state = **forward** recovery.
- Fault → Error → Failure (in that order).
- Software does not wear out like hardware.
- "Five nines" = 99.999% availability.

### How to answer the previous questions

No previous questions yet. Likely patterns:
- **"Define reliability / fault tolerance"**: one-line definition + analogy + the metrics or techniques table.
- **Numerical (MTBF / availability)**: write the formula, plug in numbers, give % (worked examples 2 and 4).
- **"Explain recovery block / N-version programming / TMR"**: structure diagram + step list + RB vs NVP table.
- **"Fault avoidance vs fault tolerance"** or **"reliability vs availability"**: use the comparison tables.
- **MCQ "invalid input" wording**: answer **Robustness**.

*Source (GfG): Basic Fault Tolerant Software Techniques, Reliability Attributes in Software Development — https://www.geeksforgeeks.org/software-engineering/basic-fault-tolerant-software-techniques/, https://www.geeksforgeeks.org/reliability-attributes-in-software-development/. Fault/error/failure table, the four-ways grouping, "nines" downtime table, worked example 4 and the wear-out note are (not from GfG).*

## DevSecOps & Security in the SDLC (0, 0)

Since CI/CD & DevOps is already covered in this bank, DevSecOps — building security directly into that same automated pipeline — is a very plausible, closely related next topic.

### What DevSecOps is

**Simple definition:** DevSecOps = **Dev**elopment + **Sec**urity + **Op**eration**s**. Security is checked at every step while building software, not only at the end.

**Technical definition:** DevSecOps extends **DevOps** (Development + Operations working together) by making **security everyone's responsibility**, built into every stage of the SDLC, instead of being a separate check done only at the very end. GfG: "DevSecOps is DevOps with an additional cultural code, a security culture."

**Analogy:** building a house. The old way: build the whole house, then a safety inspector visits at the end and finds the wiring is unsafe — you must break walls to fix it. DevSecOps: an inspector checks the foundation, then the wiring, then the plumbing as each is built. Problems are cheap to fix when found early.

### Why it exists

- DevOps made releases **very fast** (many per day). A slow manual security review at the end became a bottleneck — or got skipped.
- Fixing a flaw after release is far costlier than fixing it in design or code.
- Attacks on software and its third-party libraries (supply chain) keep increasing, so security cannot wait.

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

### Key principles (GfG)

| Principle | Meaning |
|---|---|
| **Shift-Left Security** | Move security checks to the **beginning** (left side) of the SDLC timeline |
| **Automation** | Security tests run automatically inside the CI/CD pipeline |
| **Collaboration** | Dev, Ops and Security teams work together |
| **Continuous Monitoring** | Keep watching for threats after deployment |
| **Compliance as Code** | Compliance rules written as scripts and checked automatically |

"Shift left": imagine the SDLC drawn left (plan) to right (operate). Moving security "left" means doing it earlier.

### Where security fits into the pipeline — step by step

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

1. **Plan/Design** — write security requirements; do threat modelling.
2. **Code** — developer commits; SAST tool scans the code automatically.
3. **Build** — dependency scanning (SCA, not from GfG name) checks libraries for known vulnerabilities.
4. **Test** — DAST attacks the running test version from outside; security tests run alongside functional tests.
5. **Deploy** — Infrastructure-as-Code and container images are scanned; misconfigurations block release.
6. **Operate/Monitor** — continuous monitoring, logging, alerting; findings feed back to step 1.

### SAST vs DAST (exam favourite)

| Aspect | SAST | DAST |
|---|---|---|
| Full form | Static Application Security Testing | Dynamic Application Security Testing |
| Box type | **White-box** | **Black-box** |
| Direction | Inside-out | Outside-in |
| Needs source code? | **Yes** | **No** |
| Needs running app? | **No** | **Yes** |
| SDLC timing | **Early** | **Late** (end / pre-production) |
| Finds | Code-level flaws (e.g. SQL injection pattern in code) | Runtime/config issues |
| Fix cost | Lower | Higher |
| Main weakness | Many **false positives**; misses runtime issues | Limited coverage; **false negatives** |
| Viewpoint | Developer | Attacker simulation |

They are **complementary** — good pipelines use both.

### Benefits (GfG)

1. **Risk reduction** — vulnerabilities caught early at every level.
2. **Faster delivery** — automated checks don't slow releases.
3. **Cost effectiveness** — early fixes cost much less.
4. **Better collaboration** — shared responsibility.

### Implementation steps (GfG)

1. Embed security from project start.
2. Automate security testing throughout development.
3. Train the whole team.
4. Set up continuous monitoring.
5. Encourage cross-team collaboration.
6. Use DevSecOps tools.

### Tool categories (GfG)

| Category | Example tools |
|---|---|
| CI/CD pipeline | Jenkins, GitLab, CircleCI |
| Code analysis (SAST) | SonarQube, Checkmarx, Veracode |
| Infrastructure as Code | Terraform, Ansible, CloudFormation |
| Vulnerability management | Qualys, Rapid7 InsightVM, Tenable.io |
| Container security | Twistlock, Aqua Security, Docker Bench |
| Cloud security | Cloud Armor, AWS WAF, Azure Firewall |
| SOAR platforms | Palo Alto Cortex XSOAR, IBM QRadar |
| Cloud-native runtime | Falco, Sysdig, Kubescape |

### DevSecOps in Agile (GfG)
- Security-focused **user stories** ("As a user, my password must be stored hashed").
- Security testing in parallel with functional testing in each sprint.
- Routine security code reviews; security demo at sprint end.

### Why it matters

```
Fixing a security flaw found in DESIGN costs far less than fixing the
     SAME flaw found after the product has shipped
Automation means security checks don't slow down frequent CI/CD releases
Shared responsibility means developers, not just a separate security
     team, are watching for vulnerabilities constantly
```

### DevOps vs DevSecOps

| Point | DevOps | DevSecOps |
|---|---|---|
| Focus | Speed and collaboration (Dev + Ops) | Speed, collaboration AND security |
| Security checked | Often late, separately | Continuously, automated, throughout |
| Security approach | Added later | Proactive from the start |
| Testing | Manual/occasional security tests | Automated/continuous security tests |
| Responsibility | Dev + Ops | Dev + Ops + Security, shared by all |
| Culture | Less security emphasis | Strong security culture |

![DevSecOps infinity loop with six numbered stages and the security activity at each: 1 Plan (pre-production) threat modeling and change impact analysis, 2 Build (pre-production) pre-commit hooks, software composition analysis, SAST, code review, container security, vulnerability scanning and DAST, 3 Test (pre-production) DAST, 4 Monitor (production) SIEM, vulnerability monitoring and access control, 5 Operate (production) log collection, RASP, patching and WAF, 6 Deploy (production) access and configuration management, chaos engineering and pen testing](images/devsecops.png)

*DevSecOps means **"shift security left"** — stop treating security as a gate at the end and build it into every stage instead. Read the labels around the loop: threat modelling during **Plan**, **SAST** (static analysis, scanning source code) and dependency scanning during **Build**, **DAST** (dynamic analysis, attacking the running application) during **Test**, pen testing at **Deploy**, then **WAF** and **RASP** protecting the live system while **SIEM** watches during **Operate** and **Monitor**. The left lobe is **pre-production**, the right lobe is **production**, and the loop never closes. The economic argument is the same one behind early testing: **a vulnerability caught in the Plan or Build stage costs a fraction of one found after release**. (Diagram: GeeksforGeeks, "DevSecOps".)*
The defining idea of DevSecOps is that dotted line: a security check attached to *every* stage, not one big check bolted on at the very end.

### Challenges (not from GfG)
- Culture change: developers must learn security basics.
- Tool noise: too many false positives (especially SAST) can annoy teams.
- Initial setup cost of tools and training.

### Common exam traps & quick MCQ facts

- DevSecOps = Development + Security + Operations.
- "Shift-left" = do security (and testing) **earlier** in the SDLC.
- SAST = **white-box**, static, needs source code, early.
- DAST = **black-box**, dynamic, needs running app, late.
- SAST weakness = false **positives**; DAST weakness = false **negatives** / limited coverage.
- SonarQube, Checkmarx, Veracode = code-analysis (SAST) tools.
- Terraform, Ansible, CloudFormation = Infrastructure-as-Code tools.
- Jenkins, GitLab CI, CircleCI = CI/CD tools.
- "Compliance as Code" = compliance rules automated as scripts.
- In DevSecOps security is **everyone's** responsibility, not only the security team's.
- Threat modelling happens in the **design** stage.

### How to answer the previous questions

No previous questions yet. Likely patterns:
- **"What is DevSecOps? Why is it needed?"**: definition + house analogy + traditional-vs-DevSecOps block + 4 benefits.
- **"DevOps vs DevSecOps"**: the 6-row comparison table.
- **"What is shift-left security?"**: the principle + timeline explanation + cost argument.
- **"SAST vs DAST"**: the 10-row table, end with "they are complementary".
- **"Explain security in each SDLC phase"**: the 6-step pipeline list + mermaid diagram.

*Source (GfG): What Is DevSecOps?, Difference between SAST and DAST — https://www.geeksforgeeks.org/devops/devsecops/, https://www.geeksforgeeks.org/software-engineering/difference-between-sast-and-dast/. House analogy, the "SCA" name and the challenges list are (not from GfG).*

## Kanban & Extreme Programming (XP) (0, 0)

Since this bank's SDLC topic already covers Agile and Scrum in depth, the other major Agile frameworks — Kanban and Extreme Programming — are a very plausible, closely related next topic.

### Where these fit

Agile is the umbrella philosophy (Agile Manifesto: working software, customer collaboration, responding to change). **Scrum**, **Kanban** and **XP** are concrete frameworks under that umbrella:

```
Agile (philosophy)
  |-- Scrum   : roles + fixed sprints + ceremonies
  |-- Kanban  : visual board + WIP limits + continuous flow
  |-- XP      : engineering practices (TDD, pair programming, CI)
  |-- Lean    : eliminate waste, value stream
```

---

### Kanban

**Simple definition:** a **visual** to-do board where each task is a card that moves from left to right as work progresses.

**GfG definition:** Kanban is "a visualization tool to interpret the Project Execution activities at different phases". It manages workflow using a board of columns (e.g. "To Do," "In Progress," "Done") and **limits how much work can be in progress at once**.

**Origin (not from GfG):** "Kanban" is Japanese for "signboard / visual card"; it came from **Toyota's** manufacturing system (just-in-time production) and was later adapted to software.

**Analogy:** a restaurant kitchen ticket rail. A new order ticket is only picked up when a cook is free; there is room for only so many tickets on the grill at once.

```
Pull system    : new work is only PULLED IN when there's capacity for it
                (unlike Scrum's fixed-length sprints, Kanban has NO fixed
                iterations — work flows continuously)
WIP limits        : each column has a MAXIMUM number of items allowed,
                forcing the team to finish work before starting more
```

#### How Kanban works — step by step
1. Draw a board with columns for each workflow stage: **To Do → In Progress → Testing → Done**.
2. Write each task on a **card** (owner, priority).
3. Set a **WIP limit** per column, e.g. In Progress = 3.
4. A team member **pulls** a card from To Do into In Progress **only if** that column is below its limit.
5. When finished, the card moves right. This frees a slot, so new work can be pulled.
6. Track **cycle time** (how long a card takes from start to Done) and improve the process continuously.

#### Worked WIP example
In Progress limit = 3 and it already holds 3 cards. A developer finishes coding but Testing is also full (limit 2, holding 2). The developer **cannot start new work** — instead, they help the testers clear a card. This exposes the **bottleneck** (testing) and makes the team fix it, instead of piling up half-done work.

#### Kanban features (GfG)
| Feature | Benefit |
|---|---|
| WIP limits | Prevents overload |
| Cycle time tracking | Measure how long each task takes; optimise |
| Priority visualisation | Critical tasks are clearly visible |
| Transparency | Everyone sees progress; better communication |

#### Five differentiators of Kanban (GfG)
1. **Pull system** (others often push work into a sprint).
2. **Continuous delivery** — no pre-planned releases or fixed iterations.
3. **No predefined roles** — no Scrum Master / Product Owner required.
4. **No time-boxes** — no 2–4 week sprints.
5. **Continuous evaluation** — progress is updated all the time, not only at sprint end.

**Advantages:** continuous workflow; works on top of existing roles/structure (minimal setup change); fast visual progress updates (stand-ups optional); earlier delivery.
**Challenges:** frequent board updates are tedious; resource planning is harder; focus on speed may hurt quality.

---

### Extreme Programming (XP)

**Simple definition:** an Agile method that takes good programming habits (testing, code review, integration) and turns them up "to the extreme" — doing them all the time.

**GfG definition:** a popular Agile methodology emphasizing rapid, quality software delivery, with collaboration among developers, testers and customers in short iterative cycles. Focused specifically on **engineering practices** that improve code quality and enable very frequent releases. Created by **Kent Beck** in the late 1990s (not from GfG).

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

#### Five XP values (GfG)
| Value | Meaning |
|---|---|
| **Communication** | Open, frequent talk among team members |
| **Simplicity** | Simplest design and code that works |
| **Feedback** | From tests and customer, early and often |
| **Courage** | Willing to change, refactor, throw away code |
| **Respect** | Value every team member's contribution |

Memory trick: **"C-S-F-C-R"** — *Can Simple Feedback Create Respect?*

#### Key XP practices (GfG list)
- **Pair programming** — driver types, navigator reviews; roles swap often.
- **TDD** — tests before code (Red → Green → Refactor).
- **Continuous integration** — merge and test many times a day.
- **Refactoring** — improve structure without changing behaviour.
- **Collective code ownership** — anyone can change any code.
- **Planning game** — customer prioritises user stories; developers estimate.
- **On-site customer** — a real customer sits with the team.
- **Small releases**, **simple design**; also coding standards and a sustainable 40-hour week (not from GfG).

#### XP workflow / lifecycle (GfG)
1. **Planning** — customer writes **user stories**; team estimates; release planned by priority.
2. **Design** — only as much design as needed now; keep it simple.
3. **Coding** — pair programming, TDD, frequent integration.
4. **Testing** — unit tests for every feature + **acceptance tests** for customer requirements.
5. **Listening** — continuous customer feedback refines the next cycle.

**When to use XP (GfG):** small teams, new technology, changing requirements, tight deadlines, close customer contact, quality-critical work.
**Advantages:** timely delivery, better requirement understanding, lower risk, strong collaboration, low cost of change, flexible to late changes, higher quality.
**Disadvantages (not from GfG):** needs an always-available customer; pair programming doubles people per task; weak documentation; hard for large or distributed teams.

---

### Kanban vs Scrum vs XP

| Point | Kanban | Scrum | XP |
|---|---|---|---|
| Core idea | Visual flow + WIP limit | Roles + sprints + ceremonies | Engineering practices |
| Iterations | None — continuous flow | Fixed-length sprints (2–4 weeks) | Short, frequent releases (1–2 weeks, not from GfG) |
| Roles | No specific roles | Product Owner, Scrum Master, Dev Team | Collective ownership, on-site customer, coach |
| Work system | **Pull** | Sprint backlog committed per sprint | Planning game per iteration |
| Changes mid-cycle | Allowed anytime | Avoided during a sprint | Allowed (swap stories of equal size) |
| Key metric | Cycle time / lead time | Velocity, burndown | Passing tests, velocity |
| Focus | Visualising & limiting work-in-progress | Project management framework | Code quality |
| Best for | Steady, ongoing work (support, maintenance) | New product development with regular check-ins | Teams wanting strong technical discipline |

![Example of a Kanban board laid out in columns such as Backlog, Ready for Development, In Progress, Code Review and Done, with work item cards moving left to right across the columns](images/kanban-board.webp)

*A Kanban board makes work **visible**: every task is a card, every column is a stage, and cards move left to right. The feature that does the real work is the **WIP (Work In Progress) limit** — a cap on how many cards a column may hold. When a column is full nobody may start anything new, so the team is forced to **finish before starting**, and the bottleneck becomes obvious as cards pile up in front of it. Contrast with **Scrum**: Scrum works in **fixed time-boxed sprints** with a committed scope and defined roles, while **Kanban has no iterations at all** — work flows continuously and priorities can change any time. Kanban measures **lead time and cycle time** rather than velocity. (Diagram: GeeksforGeeks, "What is Kanban Board?".)*
Kanban's whole discipline comes from that one WIP limit — a team physically cannot start new work until something already in progress is finished and moves on.

![Life Cycle of Extreme Programming (XP) listed as five steps: Step 01 Planning, Step 02 Design, Step 03 Coding, Step 04 Testing and Step 05 Listening](images/xp-lifecycle.webp)

*XP is an **agile method built on very short cycles and constant customer contact**, and the fifth step is the one people forget. **Planning** — the customer writes **user stories** and the team estimates them in the **planning game**. **Design** — keep it simple, no speculative structure (the **YAGNI** principle). **Coding** — the trademark practices live here: **pair programming**, **collective code ownership**, **continuous integration**, **coding standards** and a **sustainable pace** (no heroics). **Testing** — **test-driven development**, writing the test first, plus automated acceptance tests. **Listening** — talk to the customer continuously, because requirements will change and XP treats that as normal rather than as failure. XP's values are **communication, simplicity, feedback, courage and respect**. (Diagram: GeeksforGeeks, "Extreme Programming (XP)".)*

### Common exam traps & quick MCQ facts

- Kanban came from **Toyota** manufacturing; "Kanban" = signboard/card.
- Kanban uses a **pull system** and **WIP limits**; it has **no sprints and no fixed roles**.
- Kanban measures **cycle time / lead time**; Scrum measures **velocity**.
- XP founder = **Kent Beck**.
- **Pair programming** = two programmers, one computer (driver + navigator) — an **XP** practice.
- XP's five values: Communication, Simplicity, Feedback, Courage, Respect.
- **TDD, refactoring, CI, small releases, on-site customer, planning game** = XP practices.
- "Collective code ownership" = any developer may change any part of code (XP).
- Scrum roles = Product Owner, Scrum Master, Development Team — Kanban has none required.
- Which method is best for support/maintenance work with unpredictable arrivals? **Kanban**.
- Which method focuses most on code quality/engineering? **XP**.

### How to answer the previous questions

No previous questions yet. Likely patterns:
- **"What is Kanban? Explain WIP limits"**: definition + board steps + worked WIP example + mermaid board.
- **"What is XP? List its values/practices"**: definition + 5 values table + practices list + lifecycle.
- **"What is pair programming?"**: driver/navigator, real-time review, part of XP; benefit = fewer bugs, cost = two people.
- **"Kanban vs Scrum" / "Scrum vs XP"**: use the 8-row comparison table.

*Source (GfG): Extreme Programming (XP), How Kanban Differ from Other Agile Methodologies? — https://www.geeksforgeeks.org/software-engineering/software-engineering-extreme-programming-xp/, https://www.geeksforgeeks.org/software-engineering/how-kanban-differ-from-other-agile-methodologies/. Toyota origin, Kent Beck credit, XP iteration length, 40-hour week and XP disadvantages are (not from GfG).*

## Legacy System Migration & Modernization (0, 0)

Since Software Maintenance is already covered in this bank, what happens when a system becomes too old to simply maintain — legacy migration — is a plausible, closely related next topic.

### What legacy software is

**Simple definition:** old software that a company still depends on every day, even though it was built long ago with old technology.

**GfG definition:** legacy software comprises "older programs which are developed decades ago that are still in use by performing modifications in order to meet the business requirements." It performs **business-critical functions** — too risky or expensive to simply switch off, but increasingly hard to maintain.

**Examples (not from GfG):** a bank's core banking system written in **COBOL** on a mainframe; a government payroll system in FoxPro; an airline reservation system from the 1970s.

**Analogy:** an old family house. People still live in it every day, so you cannot demolish it overnight. But the wiring is old, nobody has the original plans, and adding a modern kitchen is very hard.

### Characteristics of legacy systems (GfG)

1. **Long-lived and business-critical** — core operations depend on them.
2. **Often poor quality**:
   - inextensible (hard-to-extend) architecture,
   - convoluted (tangled) code,
   - test cases not archived,
   - changes not documented,
   - little vendor/developer support,
   - sparse or missing documentation.

### Why organisations migrate away from legacy systems

```
The original technology/platform is no longer supported or maintained
Hard to find developers who still know the old technology
Cannot easily integrate with modern systems (cloud, mobile, APIs)
Slower to add new features, due to outdated, tangled code
```

GfG's five drivers for evolution:
| Driver | Meaning |
|---|---|
| Emerging technology | Users expect modern, personalised features |
| Compatibility issues | New hardware/OS may not run the old program |
| Network integration | System must be re-architected for networked/online use |
| Security threats | New vulnerabilities found daily; old systems may get no patches |
| Industry-wide demand | Education, health, retail, transport all need better software |

### Options for a legacy system (decision view, not from GfG)

| Business value | Technical quality | Typical decision |
|---|---|---|
| Low | Low | **Scrap / retire** it |
| Low | High | Keep with normal maintenance |
| High | Low | **Re-engineer** or replace |
| High | High | Continue maintaining |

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

Other common names (not from GfG): **Retain** (keep as is for now) and **Retire** (switch off) — together these are often called the **"6 R's" / "7 R's"** of cloud migration.

**Worked example:** a bank's COBOL loan system.
- Rehost → move the same COBOL program to a cloud mainframe emulator (fast, same problems).
- Refactor → split into Loan, Customer and Payment microservices in Java.
- Repurchase → buy a commercial core-banking package.
- Strangler → first move "loan application form" to a new service, then "EMI calculation", then "repayment", until the COBOL system is empty.

### Software re-engineering (GfG)

**Definition:** "Software Re-Engineering is the examination and alteration of a system to reconstitute it in a new form." It improves maintainability by redesigning architecture and rewriting code — **without** throwing everything away.

#### Re-engineering process steps (GfG)
1. **Selection** — choose which part (whole system or modules) to re-engineer.
2. **Analysis** — **reverse engineering** to understand what it does now.
3. **Code restructuring** — e.g. convert procedural code to object-oriented.
4. **Data restructuring** — reorganise the data architecture.
5. **Implementation** — **forward engineering** to build the improved system.

#### Six re-engineering activities (GfG)
| Activity | What happens |
|---|---|
| Inventory analysis | List all applications (often a spreadsheet); sort by criticality, age, maintainability to pick candidates |
| Document reconstruction | Re-create documentation, especially for business-critical systems |
| Reverse engineering | **Design recovery** — extract data, architecture and procedural design from code using tools |
| Code restructuring | Fix structured-programming violations; review and test so no new bugs enter |
| Data restructuring | Analyse current data, define data models, identify objects and attributes |
| Forward engineering | Also called **renovation / reclamation** — use recovered design to rebuild a better system |

```
Re-engineering = Reverse engineering + Restructuring + Forward engineering
```

#### Reverse vs Forward engineering

| Point | Reverse engineering | Forward engineering |
|---|---|---|
| Direction | Code → design → requirements (backward) | Requirements → design → code (forward) |
| Purpose | Understand / recover lost design | Build the new or improved system |
| Input | Existing program | Specification / recovered design |
| Typical use | No documentation, lost source, security analysis | New development, renovation |

**Benefits of re-engineering (GfG):** better performance, business continuity, lower risk than writing from scratch, less time/resources, reduced complexity, team skill growth.
**Cost factors (GfG):** quality of the existing software, tool support, data conversion needed, availability of expert staff.

### The Strangler Pattern — a safer migration approach

Instead of a risky "big bang" rewrite, functionality is moved to the new system **incrementally**, piece by piece, while the old system keeps running the rest — until eventually nothing is left running on the old system, and it can be safely switched off (like a strangler fig vine "strangling" a tree, growing around it gradually).

**Three features (GfG):** gradual migration, **coexistence** of old and new, progressive "strangling" of legacy parts.

#### Steps (GfG e-commerce example: order management)
1. Identify the order-management functions inside the monolith.
2. Build a new Order microservice.
3. Configure the **API gateway / routing façade** to send order requests to the new service.
4. Move remaining order functions from the monolith to the service.
5. Repeat for the next feature until the monolith is fully replaced.

Real users (GfG): **Amazon**, **Netflix** (step-by-step move to cloud microservices without interrupting millions of users).

**Advantages:** low risk, independent modernisation, no downtime.
**Disadvantages:** extra complexity while both systems coexist, data synchronisation is hard, extra network calls add latency.

### Big-bang rewrite vs incremental migration

| Point | Big-bang rewrite | Incremental (Strangler) |
|---|---|---|
| Switch-over | All at once on one date | Feature by feature |
| Risk | Very high — if new system fails, everything fails | Low — small steps, easy rollback |
| Value delivered | Only at the end | Continuously |
| Complexity | One system at a time | Two systems coexist for a while |

| Strategy | Risk | Speed | Fixes design problems? |
|---|---|---|---|
| Rehost | Low | Fast | No |
| Replatform | Low–medium | Fast–medium | A little |
| Refactor | Medium | Medium | Partially |
| Rebuild | High | Slow | Fully |
| Repurchase | Medium | Medium | Replaced by vendor product |
| Strangler Pattern | Low (incremental) | Gradual | Yes, over time |

![Strangler pattern in action: client requests arrive at a facade or API gateway which routes some calls to the remaining legacy monolith and others to the new microservices that have already replaced parts of it, with the monolith shrinking as more features are migrated](images/strangler-pattern.png)

*Named after the strangler fig, which grows around a tree until the tree is gone. The trick is the **facade (API gateway) sitting in front**: clients always call the same address, and the facade decides whether each request goes to the **old monolith** or to a **new service**. You migrate **one feature at a time** — move it, flip the routing, verify, repeat — until nothing is left behind the facade and the monolith can be switched off. Why it is preferred over a rewrite: **a big-bang rewrite is high risk and delivers nothing until the end**, while this delivers continuously and every step is individually reversible. The related **Transform and Eliminate** pattern does the same for data stores. (Diagram: GeeksforGeeks, "Strangler Pattern in Microservices".)*
The Strangler Pattern deliberately trades a single risky rewrite for many small, safe steps — the legacy system keeps running the whole time, shrinking piece by piece until nothing is left.

### Common exam traps & quick MCQ facts

- Legacy system = old but still **business-critical** software.
- Re-engineering = **reverse engineering + restructuring + forward engineering**.
- Reverse engineering = recovering **design/specification from code** (design recovery).
- Forward engineering in re-engineering is also called **renovation / reclamation**.
- First step of re-engineering = **inventory analysis** (choosing candidates).
- Converting procedural code to OO without changing behaviour = **code restructuring**.
- "Lift and shift" = **Rehost**.
- Strangler pattern = **incremental** replacement; old and new **coexist**.
- Strangler pattern is named after the **strangler fig** plant.
- Big-bang rewrite = highest risk.
- Common legacy language in banks = **COBOL** (not from GfG).

### How to answer the previous questions

No previous questions yet. Likely patterns:
- **"What is a legacy system? Why modernise it?"**: GfG definition + characteristics + 5 drivers table.
- **"What is software re-engineering? Explain its process"**: definition + 5 steps (or 6 activities) + formula line.
- **"Reverse vs forward engineering"**: comparison table.
- **"Migration strategies" / "What is the Strangler pattern?"**: strategy list + worked bank example + Strangler steps and mermaid.

*Source (GfG): What is Legacy Software?, Strangler Pattern in Micro-services, Software Re-Engineering — https://www.geeksforgeeks.org/software-engineering/what-is-legacy-software/, https://www.geeksforgeeks.org/system-design/strangler-pattern-in-micro-services-system-design/, https://www.geeksforgeeks.org/software-engineering/software-re-engineering/. COBOL examples, the value/quality decision table, the 6/7 R's naming and the big-bang table are (not from GfG).*

## Technical Debt Management (0, 0)

Since Code Smells & Refactoring is already covered in this bank, Technical Debt — the broader concept that motivates refactoring in the first place — is a very plausible, closely related next topic.

### What technical debt is

**Simple definition:** when you take a shortcut in code today to finish faster, you "borrow" time. Later you must "pay it back" by cleaning up the code — and the longer you wait, the more it costs.

**GfG definition:** technical debt is "a concept of skipping or postponing particular work to finish and deliver the project on time." It means choosing **speed over code quality**, knowing that the skipped work must be done eventually.

The implied future cost of choosing a **quick, easy** solution now instead of a **better, slower** one — like a financial debt, it has to be "paid back" eventually (usually through refactoring), and it accumulates "interest" (extra difficulty) the longer it's left unpaid.

**Who coined it (not from GfG):** **Ward Cunningham** (1992), using the money metaphor to explain refactoring to business people.

**Analogy:** you don't wash dishes after dinner to save 10 minutes. Next day, you need extra time to scrub dried food, and you can't cook until the sink is cleared. Leave it a week and the kitchen is unusable.

### Financial debt vs technical debt

| Point | Financial debt | Technical debt |
|---|---|---|
| Taken on for | Immediate cash/goods | Immediate speed |
| Principal | The borrowed money | The cost to fix the shortcut properly |
| "Interest" | Money owed over time | Extra effort every time you touch the messy code |
| Repayment | Paying back the loan | Refactoring, writing tests, documenting |
| Reasonable if | Managed and planned | Deliberate, tracked and eventually paid down |
| Bankruptcy | Cannot pay any more | Code so fragile it must be rewritten |

### Types of technical debt

By **intent** (classic grouping):
```
Planned (deliberate) debt    : the team KNOWINGLY takes a shortcut, aware
     of the cost, usually to hit an urgent deadline — a conscious trade-off
Unintentional debt              : arises from POOR practices — bad coding,
     inconsistent design, lack of code review, unclear requirements,
     miscommunication — not a deliberate choice
Unavoidable / Environmental (bit rot) debt : code that was FINE when written
     becomes outdated as the surrounding environment changes — new
     frameworks, libraries, hardware or market demands make the old
     approach obsolete
```

By **where it lives** (GfG):
| Type | What it is | Example |
|---|---|---|
| **Code debt** | Quality sacrificed for speed | Duplicate code, bad variable names, huge functions |
| **Design debt** | Short-term architecture choices | Tight coupling, no modularity, hard to scale |
| **Testing debt** | Not enough tests or coverage | No regression tests → hidden bugs grow |
| **Documentation debt** | Missing/outdated docs | No API docs, no comments |
| **Knowledge debt** | Knowledge held by one or two people | Only one developer understands the payroll module (single point of failure) |

GfG examples:
- **Planned:** an e-commerce site launches core features on time and postpones non-critical ones.
- **Unintentional:** bugs caused by miscommunication and poor development technique.
- **Unavoidable:** a new feature added right before release because the market demands it.

#### Technical debt quadrant (not from GfG — Martin Fowler)

| | Deliberate | Inadvertent |
|---|---|---|
| **Reckless** | "We don't have time for design." | "What's layering?" (didn't know better) |
| **Prudent** | "Ship now, fix it next sprint." | "Now we know how we should have done it." |

Only **prudent + deliberate** debt is a healthy business decision.

### Causes of technical debt (summary)
- Tight deadlines and business pressure.
- Unclear or changing requirements.
- Lack of skills, coding standards or code reviews.
- Skipping tests and documentation.
- Over-engineering (building unneeded features) — GfG names this as something to avoid.
- Old libraries/frameworks never upgraded.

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

GfG: too much debt causes **low morale**, **low productivity** and a hard-to-escape cycle.

**Is technical debt good or bad? (GfG)**
- **Good** when delivery speed matters more than perfect design — e.g. a **beta version** of an app (GfG cites Instagram's beta) reaches the market fast, accepting some crashes.
- **Bad** when developers spend time on interesting but non-essential work while critical quality work is skipped, and the debt is never repaid.

### Worked example — the cost of interest

A team hard-codes the tax rate (15%) in 20 places to ship a billing app one week early.
- **Principal:** writing one `TAX_RATE` constant and a tax function would take ~2 hours.
- **Interest:** when the rate changes to 7.5%, a developer must find and change 20 places, misses 2, and customers get wrong bills. Fixing bugs + support takes ~2 days.
- **Lesson:** pay small debts early — 2 hours then vs 2 days later.

```c
/* Debt: magic number repeated everywhere */
total = price + price * 0.15;

/* Repaid: one named constant, one place to change */
#define TAX_RATE 0.15
total = price + price * TAX_RATE;
```
Line 2 repeats `0.15` (a "magic number" code smell). After refactoring, the value lives in one place (`TAX_RATE`), so a rate change is a one-line edit.

### Handling technical debt (GfG)

**1. Assess (find it)**
- **Code reviews** — spot poor design, duplicate or outdated code.
- **Static code analysis** — tools measure complexity and maintainability (e.g. SonarQube reports debt in time units — not from GfG).
- **Automated testing** — measure test-coverage gaps.

**2. Prioritise (decide what to repay first)**
- **Business impact** — debt that hurts user value or goals.
- **Risk** — debt most likely to cause failures or delays.
- **Cost of delay** — compare fixing now vs the growing cost later.

**3. Repay / prevent**
1. **Regular refactoring** — small, continuous clean-ups; split big functions.
2. **Comprehensive testing** — automated unit, integration, regression tests.
3. **Avoid over-engineering** — keep it simple.
4. **Address debt immediately** — track it, and reserve refactoring time **every iteration** (e.g. 10–20% of sprint capacity — not from GfG).
5. **Empower developers** — time, training and resources.

Also:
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

### Technical debt vs code smell vs bug

| Term | Meaning |
|---|---|
| Bug | Software gives a **wrong result** |
| Code smell | A **symptom** in code that hints at deeper design problems (code still works) |
| Technical debt | The **overall accumulated cost** of shortcuts — smells are often evidence of it |
| Refactoring | The main way to **repay** technical debt, without changing behaviour |

```
   shortcut taken now  -->  TECHNICAL DEBT
   (skip the tests,              |
    copy-paste,         +--------+--------+
    hard-code it)       |                 |
                     UNPAID            REPAID
                   (interest)        (refactoring)
                        |                 |
                        v                 v
            every change gets        clean, maintainable
            slower and riskier       code; velocity holds
                        |
                        v
            low morale, falling productivity,
            eventually a rewrite
```

**The metaphor is financial and it is exact: you borrow time now and pay interest later.**
The "interest" is that **every future change in that area takes longer and carries more
risk** — and like financial interest, it **compounds**.

| Kind of debt | Example |
|---|---|
| **Deliberate and prudent** | “ship now for the deadline, refactor next sprint” — **a legitimate engineering decision**, if it is recorded and repaid |
| **Deliberate and reckless** | “we have no time for design” |
| **Inadvertent and prudent** | “now that it works, we see how it should have been done” |
| **Inadvertent and reckless** | the team did not know better |

**Taking on debt is not automatically wrong** — that is the nuance worth stating. Shipping
early can be the right business call. What makes it damaging is **borrowing without ever
repaying**: debt that is never refactored eventually makes the system so slow to change
that a **rewrite** looks cheaper than another fix.

**Managing it:** keep a **visible register** of known debt, allocate a **fixed share of each
sprint** (commonly ~20%) to repaying it, follow the **boy-scout rule** (leave the code
cleaner than you found it), and track it with **static analysis** tools such as SonarQube.
Like financial debt, a little technical debt taken on deliberately and repaid promptly is manageable — the danger is debt that accumulates silently and is never repaid.

### Common exam traps & quick MCQ facts

- Term "technical debt" coined by **Ward Cunningham** (not from GfG).
- Main repayment method = **refactoring** (behaviour stays the same).
- "Interest" = the extra effort caused each time you work on messy code.
- Deliberate/planned debt can be a **valid** business decision; unmanaged debt is the danger.
- Bit rot / environmental debt = code ages as the environment changes, even if nobody touched it.
- Knowledge debt = only a few people understand a part (single point of failure).
- Testing debt = missing tests; documentation debt = missing docs.
- Tools to measure debt: **static code analysis** (e.g. SonarQube).
- Prioritise by business impact, risk and cost of delay.
- Over-engineering also creates debt (more code to maintain).
- Technical debt is not the same as a bug — code with debt may work perfectly today.

### How to answer the previous questions

No previous questions yet. Likely patterns:
- **"What is technical debt?"**: GfG definition + money metaphor table + dishes analogy.
- **"Types of technical debt"**: planned/unintentional/unavoidable + code/design/testing/documentation/knowledge table with examples.
- **"How do you manage/reduce technical debt?"**: assess → prioritise → repay steps.
- **"Is technical debt always bad?"**: no — beta-release example vs unmanaged debt spiral.
- **"Technical debt vs code smell / refactoring"**: use the last comparison table.

*Source (GfG): Understanding Technical Debt in Software Engineering — https://www.geeksforgeeks.org/understanding-technical-debt-in-software-engineering/. Ward Cunningham credit, Fowler quadrant, tax-rate worked example, SonarQube debt units and the 10–20% sprint guideline are (not from GfG).*
