<!-- TOC START -->
**Table of Contents** — 15 subtopics · 159 questions

- [SDLC Phases & Models (48)](#sdlc-phases--models-48)
- [Software Testing & Evaluation (42)](#software-testing--evaluation-42)
- [UML Diagrams (Class, Use Case, Sequence) (14)](#uml-diagrams-class-use-case-sequence-14)
- [Software Architecture & Design Patterns (MVC) (13)](#software-architecture--design-patterns-mvc-13)
- [Software Requirements Engineering (10)](#software-requirements-engineering-10)
- [Software Project Management & Organization (10)](#software-project-management--organization-10)
  - [Project Management & Team Leadership (7)](#project-management--team-leadership-7)
  - [Version Control & Software Maintenance (3)](#version-control--software-maintenance-3)
- [Software Design Principles (Coupling & Cohesion) (5)](#software-design-principles-coupling--cohesion-5)
  - [Software Design Principles (4)](#software-design-principles-4)
  - [UI Design Mistakes (1)](#ui-design-mistakes-1)
- [Software Cost Estimation & Build vs Buy Decisions (4)](#software-cost-estimation--build-vs-buy-decisions-4)
- [IT Governance, Audit & Risk Management (4)](#it-governance-audit--risk-management-4)
- [Data Flow Diagrams (DFD) (2)](#data-flow-diagrams-dfd-2)
- [Code Smells & Refactoring (2)](#code-smells--refactoring-2)
- [Open Source Software & Licensing (2)](#open-source-software--licensing-2)
- [CI/CD & DevOps Methodologies (1)](#cicd--devops-methodologies-1)
- [UI/UX Design (1)](#uiux-design-1)
- [Software Design, Architecture & Patterns (1)](#software-design-architecture--patterns-1)

<!-- TOC END -->

---

## SDLC Phases & Models (48)

1. **A software company has been hired to develop an Online Library Management System for a university. The librarian wants the system to be delivered in phases so that feedback from users can be incorporated after each release. As a software developer, identify the most suitable Software Development Life Cycle (SDLC) model for this project. Justify your choice by mentioning two advantages of the selected model.** *[Officer (IT) 31 Jul 2026 bscs 03 (ET: N/A)]*

Answer: Recommended model: the `Incremental model`, delivered in phases (`Agile/Scrum` is equally acceptable, with the same justification).

   Why it fits: the requirement explicitly asks for delivery "in phases" with "feedback incorporated after each release" — that is incremental delivery with a customer feedback loop. Waterfall delivers only once, at the very end, so feedback would arrive too late to act on.

   How the project would be phased
   ```
      Increment 1 : book catalogue - add , search , view
      Increment 2 : member management , issue and return
      Increment 3 : fine calculation , reservations
      Increment 4 : reports , notifications , admin dashboard
   ```
   ```
   Increment 1            Increment 2              Increment 3
   Book catalogue  --->   Issue / Return    --->   Fine calculation
        |                      |                        |
     delivered              delivered                delivered
        |                      |                        |
     feedback  -------------> feedback  ------------> feedback
   ```

   *Each increment is a small, complete, working slice of the library system. The catalogue goes live first, so the librarians can already search books while the issue/return module is still being built.*
   Each increment is fully analysed, designed, coded, tested and delivered as working software; the librarian's feedback on one increment shapes the next.

   Two advantages of the chosen model
   1. `Early, usable delivery` — the librarian gets a working catalogue after increment 1 and can correct a wrong screen in increment 2, while it is still cheap to fix. In Waterfall the same error surfaces only at final acceptance testing.
   2. `Requirements can change without wrecking the plan` — a new fine policy or member category is absorbed in the next increment. Waterfall freezes requirements after analysis, so any change needs a costly formal amendment.

   (Also worth a line each: risk is reduced, since a problem shows up in one small increment rather than one huge delivery; and the library gets a return on the investment earlier.)

   - Condition to state: the `core architecture` — database schema and module boundaries — must be designed well in increment 1, or later increments force expensive rework.

2. **What are the main phases of the Software Development Life Cycle (SDLC)? Explain each phase briefly.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

Answer: The `Software Development Life Cycle (SDLC)` is the structured process a software product goes through, from the first idea to final retirement. It splits the work into ordered phases so that quality and cost stay under control.

   The phases
   ![The six phases of the software development life cycle drawn as a chain: planning, requirement analysis, design, implementation, testing and deployment, each feeding into the next](images/sdlc-phases.webp)

   *Read it top to bottom. Each phase takes the finished output of the phase above it as its own input, which is why a mistake caught late is so expensive to fix. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*

   1. Planning and feasibility study — decide `what` to build and `whether it is worth building`; fix scope, budget, schedule, team. Checks `technical`, `economic`, `operational` and `legal` feasibility. Output: project plan, feasibility report.

   2. Requirement analysis — collect what users need through interviews, questionnaires, observation. Separate `functional` requirements (what it must do) from `non-functional` ones (speed, security, availability). Output: `SRS`, signed off by the client.

   3. Design — decide `how` it will be built. `High-level design` fixes architecture, modules, database schema; `low-level design` fixes each module's algorithms, interfaces and screens. Output: design document, ER/DFD/UML diagrams.

   4. Implementation — coding — programmers write the code module by module, following the design and coding standards; usually the longest phase in effort. Output: source code, unit-tested modules.

   5. Testing — find defects before the user does. `Unit` testing checks each module, `integration` checks modules together, `system` testing checks the whole product against the SRS, `acceptance` testing is done by the customer. Output: test reports, a defect-free build.

   6. Deployment — install in the real environment, migrate data, train users, go live. Release may be `direct`, `parallel`, `pilot` or `phased`. Output: the live system.

   7. Maintenance — keep the system working after release:
   ```
      CORRECTIVE  - fix defects found in use
      ADAPTIVE    - adjust to a new OS , database or law
      PERFECTIVE  - add features , improve performance
      PREVENTIVE  - restructure the code to avoid future trouble
   ```
   Typically consumes `60 to 80 per cent` of the total lifetime cost, far more than development.

   - Key fact: the `cost of fixing a defect rises sharply with the phase in which it is found` — almost nothing in requirements, up to a hundred times more after deployment. This is the whole justification for a disciplined life cycle.

3. **Critically analyze the limitations of the Waterfall model and explain how Agile methodologies address those limitations.** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*

Answer: Limitations of the Waterfall model

   1. `Requirements frozen at the start` — assumes the customer can state everything before design begins, but users really discover what they want only when they `see` something working.
   2. `No working software until very late` — the customer sees nothing until testing, by when months of work are already spent.
   3. `Change is very expensive`
   ```
      Phase in which an error is found     relative cost to fix
      ------------------------------------------------------
      Requirements                                1
      Design                                      5
      Coding                                     10
      Testing                                    50
      After release                             100+
   ```
   4. `No going back` — each phase is signed off before the next begins, so a mistake in analysis is carried through the whole project.
   5. `Risk discovered late` — an integration failure or missed performance target surfaces only in testing.
   6. `Poor for long or unclear projects` — the longer the project, the more the business changes underneath it.
   7. `Testing is one phase at the end` — defects accumulate and arrive in one crushing batch.

   How Agile addresses each limitation

   | Waterfall limitation | Agile answer |
   |---|---|
   | Requirements frozen early | Requirements are a `living backlog`, re-prioritised every sprint |
   | Nothing working until the end | `Working software` every 1–4 week sprint |
   | Change is expensive | "`Responding to change` over following a plan" — change is expected |
   | No going back | Every sprint repeats analysis, design, code and test |
   | Risk found late | A sprint review every few weeks exposes risk early |
   | Customer sees the product once | The customer is `present throughout` and reviews each increment |
   | Testing only at the end | `Continuous testing`, TDD and CI on every commit |

   How Agile works
   ![The Scrum cycle: the product backlog feeds sprint planning, which fills the sprint backlog; the sprint runs for one to four weeks with a daily stand-up and ends in a potentially shippable increment, a sprint review and a retrospective](images/scrum-cycle-gfg.webp)

   *The loop never stops. Whatever is not finished in this sprint simply goes back to the product backlog and is re-prioritised for the next one. (Diagram: GeeksforGeeks, "Scrum (software development)".)*
   ```
      The four Agile values :
        Individuals and interactions  over  processes and tools
        Working software              over  comprehensive documentation
        Customer collaboration        over  contract negotiation
        Responding to change          over  following a plan

      The right-hand items have value ; the left-hand ones have MORE.
   ```

   Waterfall is still the better choice when requirements are genuinely fixed (a payroll system on a published rule), a contract/regulator demands full upfront documentation, the work is safety-critical, or the project is small.

   - Conclusion: Agile solves Waterfall's `late feedback` problem, but it needs a `committed customer`, a skilled team and tolerance for `light documentation` — without those, it fails in its own way.

4. **What is SDLC, Steps of SDLC, in which Step user acceptance assured?** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

Answer: What SDLC is
   - `SDLC` stands for `Software Development Life Cycle`. It is the structured process a software product passes through from the first idea to final retirement, divided into ordered phases so that cost, time and quality stay under control.

   Steps of SDLC
   ![The six phases of the software development life cycle drawn as a chain: planning, requirement analysis, design, implementation, testing and deployment](images/sdlc-phases.webp)

   *Every phase produces a document that the next phase depends on — the SRS from analysis, the design document from design, the code from implementation. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*
   ```
      1. PLANNING AND FEASIBILITY
           Fix the scope, budget, schedule and team. Check technical,
           economic, operational and legal feasibility.
           Output : project plan , feasibility report.

      2. REQUIREMENT ANALYSIS
           Gather what users need, through interviews, questionnaires
           and observation. Separate FUNCTIONAL from NON-FUNCTIONAL
           requirements.
           Output : SRS - Software Requirements Specification.

      3. DESIGN
           Decide HOW it will be built. High-level design fixes the
           architecture, modules and database ; low-level design fixes
           algorithms, interfaces and screens.
           Output : design document , ER diagram , DFD , UML.

      4. IMPLEMENTATION / CODING
           Write the code module by module, following the design and
           the coding standards.
           Output : source code , unit-tested modules.

      5. TESTING
           Unit -> integration -> system -> ACCEPTANCE testing.
           Output : test reports , a stable build.

      6. DEPLOYMENT
           Install in the live environment, migrate data, train users,
           go live.
           Output : the running system.

      7. MAINTENANCE
           Corrective , adaptive , perfective and preventive changes
           after release. Consumes 60-80 per cent of lifetime cost.
   ```

   In which step is user acceptance assured?
   ```
      USER ACCEPTANCE TESTING (UAT) - part of the TESTING phase, and
      the LAST level of testing before deployment.
   ```
   - Why it is UAT: earlier levels are run by `developers` and check the software works as `built`; UAT is run by `actual users` and checks it does what the `business needs` — the customer's formal sign-off that authorises deployment.
   ```
      The four levels of testing, in order :

        UNIT         each module        by developers
        INTEGRATION  modules together   by developers
        SYSTEM       whole product      by the QA team
        ACCEPTANCE   business fitness   by the CUSTOMER   <- sign-off
   ```
   - Related forms: `alpha testing` (users, at the developer's site) and `beta testing` (real users, their own environment, before release). Note the acceptance criteria come from the `SRS`, so a wrong SRS makes UAT fail however good the code is.

5. **What is SDLC? Describe the steps of SDLC.** *[IFIC Bank Officer IT 2025 compact it 1448 (ET: IFIC)], [NPCBL Executive Trainee (Software) 26.05.2023 compact it 500 (ET: IBA)]*

Answer: `SDLC` — the `Software Development Life Cycle` — is the structured process a software product goes through from the first idea to final retirement, split into ordered phases so that cost, schedule and quality remain controllable.

   The steps
   ![The six phases of the software development life cycle drawn as a chain: planning and feasibility, requirement analysis, design, coding, testing and deployment](images/sdlc-phases.webp)

   *The order matters: nothing is coded before the design is agreed, and nothing is designed before the requirements are signed off. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*
   1. `Planning and feasibility` — fix scope, budget, schedule, team; check technical, economic, operational, schedule and legal feasibility. Output: project plan, feasibility report.
   2. `Requirement analysis` — gather user needs (interviews, questionnaires, observation); separate `functional` from `non-functional` requirements. Output: `SRS`, signed off by the customer.
   3. `Design` — high-level design fixes architecture, modules, database schema; low-level design fixes algorithms, interfaces, screens. Output: design document, ER/DFD/UML diagrams.
   4. `Coding` — write code module by module against the design, with version control and code review. Output: source code, unit-tested modules.
   5. `Testing`
   ```
      UNIT         each module alone         by developers
      INTEGRATION  modules working together  by developers
      SYSTEM       whole product vs the SRS  by the QA team
      ACCEPTANCE   business fitness          by the CUSTOMER
   ```
   6. `Deployment` — install live, migrate data, train users, go live (`direct`/`parallel`/`pilot`/`phased`).
   7. `Maintenance` — `corrective`, `adaptive`, `perfective`, `preventive` changes; takes `60 to 80 per cent` of total lifetime cost.

   - Different models arrange these phases differently: `Waterfall` runs them once in order; `Incremental` repeats them per release; `Spiral` adds risk analysis each round; `Agile` compresses the cycle into a 1–4 week sprint, repeated continuously.

6. **Why agile model is better than waterfall model?** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*

Answer: Agile is better than Waterfall in the situations that dominate modern software work — changing requirements and a customer who cannot state everything in advance.

   | Point | Waterfall | Agile |
   |---|---|---|
   | Requirements | `Frozen` after analysis | `Evolve` every sprint |
   | Delivery | `Once`, at the end | Every `1–4 weeks` |
   | Customer contact | Start and end only | `Continuous` |
   | Testing | One phase at the end | `Every sprint` |
   | Cost of change | `Very high` | `Low` |
   | Documentation | Heavy | Light, just enough |

   - `Early, continuous delivery` — working software every sprint, used and reacted to while change is still cheap; Waterfall shows the customer nothing until testing.
   - `Change is welcomed` — the backlog is re-prioritised every sprint, instead of needing a costly formal amendment.
   - `Errors are found cheap` — Agile tests continuously inside every sprint; Waterfall tests once, at the most expensive point.
   - `Risk exposed early` — a sprint review every few weeks reveals risk while there is still time to act.
   - `Customer involved throughout` — a `Product Owner` sits with the team, unlike Waterfall's sign-off-then-silence pattern.
   - `Better visibility` — stand-ups and retrospectives show real progress, not just documents produced.

   Waterfall is still the right choice when requirements are genuinely fixed (a payroll system on a published rule), a contract/regulator demands full documentation up front, the work is safety-critical, or the project is small.

   - Honest answer: Agile is better `for most modern projects`, not all — it needs a committed customer, a skilled team and tolerance for light documentation. Without those, Agile fails in its own way.

   Why agile usually wins
   ![Agile development as a repeating cycle of short iterations, each delivering a working increment of the product](images/agile-model-gfg.webp)

   *Three reasons: **feedback arrives early**, because working software ships every sprint; **change is cheap**, because only the current sprint is planned in detail; and **risk is spread**, because integration and testing happen continuously instead of once at the end. Waterfall still wins where requirements genuinely cannot change — contracts, safety-critical and regulated systems. (Diagram: GeeksforGeeks, "Agile Development Models".)*

7. **a) What are the advantages and disadvantages of the Agile Model compared to the Waterfall Model in software development?** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1345 (ET: N/A)]*

Answer: Advantages of Agile over Waterfall

   | Point | Waterfall | Agile |
   |---|---|---|
   | Requirements | `Frozen` after analysis | `Evolve` every sprint |
   | First working software | Only at the `end` | Every `1–4 weeks` |
   | Cost of change | `Very high` | `Low` |
   | Customer involvement | Start and end only | `Continuous` |
   | Testing | One phase at the end | `Inside every sprint` |
   | Risk discovery | `Late` | `Early` |
   | Documentation | Heavy and formal | Light, "just enough" |
   | Team structure | Specialised, hierarchical | `Cross-functional`, self-organising |

   - `Early delivery` — the customer sees usable software within weeks, while change is still cheap.
   - `Change is welcomed` — the backlog is re-prioritised each sprint.
   - `Defects found early` — continuous testing catches them at the cheap end (1 unit in requirements vs 100+ after release).
   - `Lower risk` — a sprint review every few weeks exposes risk in time to react.
   - `Higher customer satisfaction` and `better visibility` — a Product Owner sits with the team, and stand-ups/reviews show real progress.

   Disadvantages of Agile compared with Waterfall
   - `Weak documentation` — hurts when the team changes or the system is maintained years later.
   - `Cost/schedule hard to fix in advance` — a genuine problem for `government tenders` and fixed-price contracts, unlike Waterfall's fixed-scope quotation.
   - `Scope creep` — welcoming change can mean never finishing, without a disciplined Product Owner.
   - `Needs a committed customer` and a `skilled, co-located team` — many organisations cannot supply either.
   - `Poor fit for safety-critical or heavily regulated work`, and `less predictable for large systems` needing the architecture right from the start.

   - The middle path used in practice is a `hybrid`: Waterfall-style planning and architecture up front to satisfy the contract, then Agile sprints for the build — how large organisations, including banks, usually work.

   The iterative loop
   ![The agile model shown as a series of short iterations, each containing planning, design, development, testing and review](images/agile-model-gfg.webp)

   *Advantages: fast delivery, continuous customer involvement, easy change, early defect detection, high morale. Disadvantages: hard to predict total cost and time, light documentation, needs experienced and co-located people, and it can drift without strong discipline. (Diagram: GeeksforGeeks, "Agile Development Models".)*

8. **Write down the differences between Agile model and Waterfall model in Software development. What is white box testing?** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1340 (ET: N/A)]*

Answer: Differences between the Agile model and the Waterfall model

   | Point | Waterfall | Agile |
   |---|---|---|
   | Approach | `Sequential` — one phase after another | `Iterative` and incremental |
   | Requirements | `Frozen` after the analysis phase | `Evolve` — a living backlog |
   | Delivery | `Once`, at the very end | Working software every `1–4 weeks` |
   | Customer involvement | Start and end only | `Continuous` — a Product Owner in the team |
   | Testing | A single phase `at the end` | `Inside every sprint`, continuously |
   | Cost of change | `Very high` | `Low` |
   | Documentation | Heavy and formal | Light, "just enough" |
   | Team | Specialised, hierarchical | `Cross-functional`, self-organising |
   | Risk discovery | `Late` — in testing | `Early` — at each sprint review |
   | Best suited to | Fixed, well-understood requirements | Unclear or changing requirements |

   ```
   WATERFALL - one pass, no going back          AGILE - many short loops
   ------------------------------------         -------------------------------
   Requirements                                  Backlog
        |                                           |
     Design                                   +-> Sprint (1-4 weeks)
        |                                     |     |
      Code                                    |  Increment shipped
        |                                     |     |
      Test                                    +-- Feedback
        |                                           |
     Deploy                                      (repeat)

   customer sees the product ONCE, at the end  customer sees it EVERY sprint
   ```

   What is white box testing
   - `White box testing` tests a program with `full knowledge of its internal code and logic`. The tester reads the source and designs cases to exercise its statements, branches and paths. It is also called `structural`, `glass box` or `clear box` testing, and it is normally done by `developers`.
   ```
      The tester can SEE INSIDE the box :

           +------------------------+
           |  if (a > b)            |   the tester writes cases to
           |      x = a;            |   force BOTH branches, not just
           |  else                  |   the one the user happens to hit
           |      x = b;            |
           +------------------------+
   ```

   Coverage criteria — what "tested" means
   ```
      STATEMENT COVERAGE  every line executed at least once
      BRANCH   COVERAGE   every if takes both the true and false path
      PATH     COVERAGE   every possible route through the code
      CONDITION COVERAGE  every sub-condition of a compound test is
                          evaluated both ways
      LOOP     COVERAGE   the loop runs 0 times , once , and many times
   ```

   - Finds: dead code, uncovered branches, wrong loop boundaries, logic errors, security holes. Misses: `missing requirements` — if a feature was never coded, there is no code to cover.
   - Contrast: `black box` testing looks only at inputs/outputs from the `SRS`, ignoring the code; `white box` works from the code; `grey box` combines both. Complements, not alternatives.

   The two models side by side
   ![The agile development model drawn as repeated short iterations, each one carrying requirements, design, coding, testing and release before the next begins](images/agile-model-gfg.webp)

   *Agile replaces one long pass with many short ones. Each iteration (sprint) is a complete miniature project ending in working software, so the customer sees something real every two to four weeks and can change direction cheaply. (Diagram: GeeksforGeeks, "Agile Development Models".)*

   ![The waterfall model as a fixed downward sequence of phases — requirements, design, implementation, testing, deployment and maintenance — where each phase must finish before the next begins](images/waterfall-model-gfg.webp)

   *Waterfall fixes everything up front and tests only at the end, so a requirement that was wrong in month one is discovered in month nine. That single property is the whole argument between the two models. (Diagram: GeeksforGeeks, "Waterfall Model".)*

9. **You are asked to lead a team of software engineers to develop an application software system for your company and deploy it as fast as possible. You need to gather user requirements, design, develop, test and then deploy the system. Between Waterfall Approach and Incremental Approach, which software development approach will you take for your software project? Explain your answer.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 338 (ET: BIBM)]*

Answer: Chosen approach: the `Incremental approach` — the requirement is to "deploy as fast as possible". Waterfall delivers only once, at the very end; Incremental deploys a working first increment early, and the rest follows.

   How the project would run
   ```
      Increment 1 : core feature - gather requirements , design , code ,
                    test , DEPLOY.  The company starts using it.
      Increment 2 : the next most valuable feature , on the same cycle.
      Increment 3 : and so on.
   ```
   ![The incremental model: requirement analysis, design, coding and testing are repeated for each increment, and every increment adds working features on top of the previous delivery](images/incremental-model-gfg.webp)

   *The first increment is a small but complete and usable system. Each later increment repeats the same four phases and adds the next slice of functionality. (Diagram: GeeksforGeeks, "Incremental Process Model".)*

   | Point | Waterfall | Incremental |
   |---|---|---|
   | First deployment | At the `very end` | After `increment 1` |
   | Requirements needed up front | `All` of them | Only for the current increment |
   | Cost of change | `Very high` | Low |
   | Risk | Concentrated at the end | Spread across increments |
   | Customer feedback | Once, too late | After `every` increment |

   - `Fastest route to a usable system` and `feedback while it still matters` — increment 1 shapes increment 2, before a mistake is built into everything.
   - `Requirements need not be complete on day one` — only increment 1 must be understood now; Waterfall would stall until everything was signed off.
   - `Lower risk and cheap change` — a problem or a new business need is absorbed in one small increment, not a frozen, formal specification.

   Waterfall would still be the right answer if requirements were fixed and fully known (a payroll system on a published rule), a contract/regulator demanded a complete specification up front, or the system were safety-critical.

   - Precaution: the `core architecture` — database schema and module boundaries — must be got right in increment 1, or later increments force rework.

10. **(খ) Spiral Model চিত্রসহ ব্যাখ্যা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 408 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) What the Spiral model is
    - The `Spiral model`, proposed by Barry Boehm in 1986, combines the ordered phases of the Waterfall model with the repetition of iterative development, and adds one thing neither of them has: `explicit risk analysis in every cycle`. The project spirals outward, each loop producing a more complete product.

    Diagram
    ```
            cost / progress increases OUTWARD ->

                  +---------------------------+
                  |   Quadrant 1  |  Quadrant 2|
                  |  OBJECTIVES   |    RISK    |
                  |               |  ANALYSIS  |
                  +---------------+------------+
                  |   Quadrant 4  |  Quadrant 3|
                  |     PLAN      | DEVELOP &  |
                  |  next cycle   |    TEST    |
                  +---------------------------+

       Loop 1 : concept          -> prototype 1
       Loop 2 : requirements     -> prototype 2
       Loop 3 : design           -> prototype 3
       Loop 4 : build and test   -> the release
    ```
    ![The spiral model drawn as a spiral through four quadrants: determine objectives and alternatives, identify and resolve risks by building a prototype, develop and verify the next level product, and plan the next iteration](images/spiral-model.webp)

    *The spiral grows outward: each loop costs more than the last but also removes more risk, and the project only continues to the next loop if the risk analysis says it should. (Diagram: GeeksforGeeks, "Software Engineering — Spiral Model".)*

    The four quadrants of every loop
    - `Determine objectives` — fix goals, alternatives and constraints for this cycle (cost, schedule, interfaces).
    - `Identify and resolve risks` — the defining step. List risks (unclear requirements, unproven technology, a performance target); build a prototype or benchmark to settle each. A risk that cannot be resolved can stop the project here, before more money is spent.
    - `Develop and verify` — build and test this level: a prototype in early loops, real code later.
    - `Plan the next iteration` — the customer reviews the result and the next cycle is planned.

    Advantages
    - `Risk is handled explicitly` — the only classical model that does; suited to large, expensive, uncertain projects.
    - Requirements can be `refined at every loop`; the customer reviews after every cycle; a doomed project can be `stopped early`, before full expenditure.

    Disadvantages
    - `Expensive` and `complex to manage`, so unsuitable for small projects; depends on `expert risk assessors`; the number of loops is not fixed, so cost/schedule are hard to predict.

    - Distinguishing feature: Spiral is `risk-driven` (Waterfall is document-driven, Agile is customer-driven) — it decides what to do next by asking `which risk is largest`. Used for large, high-cost systems — defence, aerospace, core banking.

11. **Write down the step of SDLC?** *[EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)], [BRiCM Assistant Maintenance Engineer 24.02.2024 compact it 404 (ET: N/A)]*

Answer: The steps of `SDLC` — the Software Development Life Cycle.
    ![The six phases of the software development life cycle: planning and feasibility, requirement analysis, design, coding, testing and deployment](images/sdlc-phases.webp)

    *Each phase hands a finished deliverable to the next one, so the life cycle is a chain and not a loop. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*

    1. Planning and feasibility study
    - Fix the scope, budget, schedule and team. Check `technical`, `economic`, `operational`, `schedule` and `legal` feasibility.
    - Output: project plan, feasibility report.

    2. Requirement analysis
    - Collect what the users need — interviews, questionnaires, observation, study of existing documents. Separate `functional` from `non-functional` requirements.
    - Output: `SRS`, signed off by the customer.

    3. Design
    - Decide how it will be built. `High-level design` fixes the architecture, modules and database schema; `low-level design` fixes algorithms, interfaces and screens.
    - Output: design document, ER diagram, DFD, UML diagrams.

    4. Coding — implementation
    - Write the code module by module against the design, following coding standards, under version control.
    - Output: source code, unit-tested modules.

    5. Testing
    ```
       UNIT         each module alone         by developers
       INTEGRATION  modules working together  by developers
       SYSTEM       whole product vs the SRS  by the QA team
       ACCEPTANCE   business fitness          by the CUSTOMER
    ```
    - Output: test reports and a stable build.

    6. Deployment
    - Install in the live environment, migrate data, train users, go live. The release may be `direct`, `parallel`, `pilot` or `phased`.
    - Output: the running system.

    7. Maintenance
    ```
       CORRECTIVE  fix defects found in use
       ADAPTIVE    adjust to a new OS , database or law
       PERFECTIVE  add features , improve performance
       PREVENTIVE  restructure to avoid future trouble
    ```
    - Maintenance takes `60 to 80 per cent` of the total lifetime cost.

    - Two facts worth adding. The `number of phases` quoted varies between books — 5, 6 or 7 — because planning and feasibility are sometimes merged, and deployment is sometimes folded into maintenance. And the same phases are arranged differently by different `models`: Waterfall runs them once in strict order, Incremental repeats them per release, Spiral adds risk analysis each loop, and Agile compresses the whole cycle into a 1–4 week sprint.

12. **Which SDLC do you prefer between Agile and waterfall model explain with example.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 522 (ET: MIST)]*

Answer: Preferred model: `Agile`, for most modern projects — with the exception noted at the end. It delivers working software every 1-4 weeks instead of once at the end, treats requirements as a backlog that can change instead of freezing them, finds defects early when they are cheap, keeps the customer present throughout, and surfaces risk at each sprint review.

    Example — an online food-delivery application

    Under Waterfall
    ```
       Month 1-2   gather every requirement , freeze the SRS
       Month 3-4   design the whole system
       Month 5-8   code everything
       Month 9     test everything
       Month 10    deliver

       Now the customer says : "customers want LIVE TRACKING of the
       rider, and we must add bKash payment."

       Neither was in the frozen SRS. Adding them means reopening the
       design, so it is a formal change request costing months. And the
       customer sees the product for the FIRST TIME in month 10.
    ```

    Under Agile
    ```
       Sprint 1 (2 wks) : browse restaurants and menu      -> DELIVERED
       Sprint 2         : cart and order placement         -> DELIVERED
       Sprint 3         : payment - and bKash is added here, because
                          by now the need is known
       Sprint 4         : live rider tracking - added to the backlog
                          the moment the customer asks
       Sprint 5         : ratings and reviews

       The customer uses the app from week 2 and steers the product.
       The two new requirements cost ONE SPRINT EACH, not a contract
       amendment.
    ```

    Comparison

    | Point | Waterfall | Agile |
    |---|---|---|
    | Delivery | Once, at the end | Every `1–4 weeks` |
    | Requirements | `Frozen` | Evolve each sprint |
    | Cost of change | `Very high` | Low |
    | Customer contact | Start and end | `Continuous` |
    | Testing | One phase at the end | Every sprint |
    | Documentation | Heavy | Light |

    Where I would choose Waterfall instead
    ```
       A GOVERNMENT PAYROLL SYSTEM implementing a published pay scale :

         the rules are FIXED and published in a gazette
         the tender demands a complete specification and a firm price
         full documentation is required for audit
         the requirement will not change during the project

       Here Waterfall is genuinely BETTER - Agile's evolving scope
       cannot be priced in a fixed-price public tender.
    ```
    - The practical middle path most large organisations use is a `hybrid`: Waterfall-style planning, architecture and contract up front, then Agile sprints for the build. Banks and government projects in Bangladesh usually work this way rather than adopting either model in its pure form.

   The choice, drawn
   ![The agile model as repeated short iterations delivering working software each time](images/agile-model-gfg.webp)

   *Choose **agile** when requirements are unclear or likely to change, the customer is available, and the team is small and skilled — a startup product, an internal web application. Choose **waterfall** when requirements are fixed and documented, the contract is milestone-based, or the domain is regulated — a tender-based government system. (Diagram: GeeksforGeeks, "Agile Development Models".)*

13. **Define SDLC? Write the steps of SDLC?** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 507 (ET: N/A)]*

Answer: Definition
    - `SDLC` — the `Software Development Life Cycle` — is the structured process a software product goes through from the first idea to final retirement. The work is divided into ordered phases, each with a defined input, output and review, so that cost, schedule and quality stay controllable.
    - Why it is defined at all: without a life cycle, requirements are missed and defects surface late, when they cost the most.
    ```
       Cost of fixing an error, by the phase where it is FOUND :

         Requirements   1        Testing        50
         Design         5        After release  100+
         Coding        10
    ```

    The steps
    ![The six phases of the software development life cycle: planning and feasibility, requirement analysis, design, coding, testing and deployment](images/sdlc-phases.webp)

    *The life cycle gives every project the same checkpoints, so progress can be measured and reviewed at the end of each phase. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*
    ```
       1. PLANNING AND FEASIBILITY
            Scope, budget, schedule, team. Technical, economic,
            operational, schedule and legal feasibility are checked.
            Output : project plan , feasibility report.

       2. REQUIREMENT ANALYSIS
            Interviews, questionnaires, observation. FUNCTIONAL
            requirements (what it must do) are separated from
            NON-FUNCTIONAL ones (speed, security, availability).
            Output : SRS , signed off by the customer.

       3. DESIGN
            HIGH-LEVEL : architecture, modules, database schema.
            LOW-LEVEL  : algorithms, interfaces, screen layouts.
            Output : design document , ER diagram , DFD , UML.

       4. CODING
            Modules written against the design, following coding
            standards, under version control, with code review.
            Output : source code , unit-tested modules.

       5. TESTING
            UNIT -> INTEGRATION -> SYSTEM -> ACCEPTANCE.
            Acceptance testing is done by the CUSTOMER and is the
            formal sign-off before release.
            Output : test reports , a stable build.

       6. DEPLOYMENT
            Install, migrate data, train users, go live. Release may be
            DIRECT , PARALLEL , PILOT or PHASED.
            Output : the running system.

       7. MAINTENANCE
            CORRECTIVE (fix defects) , ADAPTIVE (new OS or law) ,
            PERFECTIVE (new features) , PREVENTIVE (restructure).
            Takes 60-80 per cent of total lifetime cost.
    ```
    - The same seven phases are arranged differently by different `models`: `Waterfall` runs them once in strict sequence, `Incremental` repeats them per release, `Spiral` adds risk analysis to each loop, and `Agile` compresses the whole cycle into a 1–4 week sprint that repeats continuously.

14. **What is SDLC? Write the name of 7 phase of SDLC?** *[DESCO Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)]*

Answer: What SDLC is
    - `SDLC` stands for `Software Development Life Cycle`. It is the structured process a software product follows from the first idea to final retirement, divided into ordered phases so that cost, schedule and quality stay under control.

    The 7 phases
    ```
       1. PLANNING and feasibility study
       2. REQUIREMENT ANALYSIS
       3. DESIGN
       4. IMPLEMENTATION  (coding)
       5. TESTING
       6. DEPLOYMENT
       7. MAINTENANCE
    ```
    ![The six phases of the software development life cycle: planning, requirement analysis, design, implementation, testing and deployment](images/sdlc-phases.webp)

    *Maintenance follows deployment and is usually the longest and most expensive phase of all, because the software keeps living long after it is released. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*

    One line on each
    ```
       PLANNING       fix scope, budget, schedule, team ; check
                      technical, economic, operational and legal
                      feasibility.
       ANALYSIS       gather user needs ; produce the SRS.
       DESIGN         decide HOW - architecture, modules, database,
                      screens.
       IMPLEMENTATION write the code, module by module.
       TESTING        unit -> integration -> system -> acceptance.
       DEPLOYMENT     install, migrate data, train users, go live.
       MAINTENANCE    corrective, adaptive, perfective, preventive
                      changes after release.
    ```
    - Note that the phase count differs between books — some show `5` or `6` phases by merging planning with feasibility, or folding deployment into maintenance. The `7-phase` list above is the one usually expected when the question asks for seven.
    - Also worth one line: `maintenance` is the longest and costliest phase, taking `60 to 80 per cent` of the product's total lifetime cost — more than all six earlier phases together.

15. **(a) What do you understand by Agile? Mention its four values.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 486 (ET: N/A)]*

Answer: What Agile is
    - `Agile` is an approach to software development in which the product is built in short, repeated cycles called `iterations` or `sprints`, each producing `working software`, with the customer involved throughout. It is not a single method but a `philosophy`, set out in the `Agile Manifesto` of 2001 by 17 practitioners.
    ```
       Instead of one long sequence :

            Backlog -> Sprint (1-4 weeks) -> Working increment
                 ^                                  |
                 +--- review + retrospective -------+

       Every sprint contains ANALYSIS, DESIGN, CODING and TESTING - a
       complete mini life cycle.
    ```

    Its four values
    ```
       1. INDIVIDUALS AND INTERACTIONS  over  processes and tools
            A motivated team that talks to each other beats a rigid
            process. A five-minute conversation settles what a week of
            emails would not.

       2. WORKING SOFTWARE  over  comprehensive documentation
            Progress is measured by software that runs, not by the
            number of documents produced. Document what is genuinely
            needed, no more.

       3. CUSTOMER COLLABORATION  over  contract negotiation
            Work WITH the customer continuously rather than arguing
            about what the signed contract says. A Product Owner sits
            with the team.

       4. RESPONDING TO CHANGE  over  following a plan
            A changed requirement is useful information, not a failure
            of planning. The backlog is re-prioritised each sprint.
    ```
    ```
       THE CRUCIAL QUALIFICATION, and the one candidates miss :

       "That is, while there is value in the items on the RIGHT, we
        value the items on the LEFT MORE."

       Agile does NOT say documentation, plans, tools or contracts are
       worthless. It says that when the two conflict, the left-hand
       item wins.
    ```

    - Frameworks that implement Agile: `Scrum`, `Kanban`, `Extreme Programming` and `SAFe` (for large organisations). Agile is the philosophy; these are the methods that put it into practice.

   Agile at a glance
   ![Agile development drawn as repeated short cycles, each producing a working increment](images/agile-model-gfg.webp)

   *The four values of the Agile Manifesto: **individuals and interactions** over processes and tools; **working software** over comprehensive documentation; **customer collaboration** over contract negotiation; **responding to change** over following a plan. The right-hand items still have value — the left-hand ones have more. (Diagram: GeeksforGeeks, "Agile Development Models".)*

16. **(a) Write down the steps of Waterfall model.** *[BARC Programmer 04.08.2023 compact it 598 (ET: N/A)]*

Answer: The `Waterfall model` is the classical `linear sequential` model of software development. Each phase must be finished and approved before the next begins, and the output of one phase is the input to the next — so progress flows steadily downward, like a waterfall.

    The steps
    ![The waterfall model: requirement gathering and analysis, system design, implementation, integration and testing, deployment and maintenance, flowing downward like a waterfall with no return path](images/waterfall-model-gfg.webp)

    *The arrows only point downward — that is the whole idea of the waterfall, and also its biggest weakness. (Diagram: GeeksforGeeks, "Waterfall Model — Software Engineering".)*
    1. `Requirement gathering and analysis` — collect every requirement from the customer; the `SRS` is produced and formally signed off, then frozen.
    2. `System design` — `high-level design` fixes the architecture, modules and database schema; `low-level design` fixes each module's algorithms, interfaces and screens.
    3. `Implementation` — coding — the design is translated into code, module by module, each unit tested by its developer.
    4. `Integration and testing` — modules are combined and tested against the SRS — integration, system, then acceptance testing by the customer.
    5. `Deployment` — installed in the customer's environment, data migrated, users trained.
    6. `Maintenance` — defects found in use are corrected, and the system is adapted or enhanced over its working life.

    - Works best when requirements are `fixed and fully understood` (simple to manage, well documented, easy to cost); its weakness is that requirements are `frozen` early and the customer sees nothing until testing, so risk and change surface too late.

17. **(খ) Software Engineering এর ক্ষেত্রে Waterfall Model বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 603 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) What the Waterfall model is
    - The `Waterfall model` is the classical `linear sequential` model of software development, proposed by Winston Royce in 1970. Each phase must be completed and approved before the next begins, and the output of one phase becomes the input to the next — progress flows downward like a waterfall, with no formal way back.

    The phases
    ![The waterfall model: requirement analysis, system design, implementation, testing, deployment and maintenance arranged as a one-way cascade](images/waterfall-model-gfg.webp)

    *A phase begins only when the one above it is completely finished and signed off, which is why the model needs stable requirements. (Diagram: GeeksforGeeks, "Waterfall Model — Software Engineering".)*
    1. `Requirement gathering and analysis` — every requirement is collected and recorded; the SRS is signed off and then frozen.
    2. `System design` — high-level: architecture, modules, database schema; low-level: algorithms, interfaces, screen layouts.
    3. `Implementation` — the design is turned into code, module by module, each unit tested by its developer.
    4. `Integration and testing` — modules combined and tested against the SRS: integration, system, then acceptance testing by the customer.
    5. `Deployment` — installed at the customer's site, data migrated, users trained.
    6. `Maintenance` — defects corrected, and the system adapted or enhanced over its working life.

    Advantages: `simple to understand and manage`, `thoroughly documented` (suits contracts and audits), `easy to estimate and cost`, and works well when requirements are `fixed and completely understood`.

    Limitations: requirements must be `frozen` after analysis, though real customers only discover what they want once they see something working; `no working software until the end`; `change is extremely expensive` with no path back to an earlier phase; and `risk surfaces late`, in testing, when it is most costly to fix.

    - Where it is still correct to use: fixed, published rules such as a government pay scale; tenders demanding a complete specification and a firm price; safety-critical systems; and small, short projects. Elsewhere, `Incremental`, `Spiral` or `Agile` address Waterfall's central weakness — `feedback that arrives too late to act on`.

18. **(খ) Software maintenance এর সাথে কী কী বিষয় জড়িত, তা আলোচনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 603 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) What software maintenance is
    - `Software maintenance` is all the work done on a software product `after it has been delivered` — correcting faults, adapting it to a changed environment, improving it, and keeping it fit to run. It is not an afterthought: it consumes `60 to 80 per cent` of a product's total lifetime cost, more than all the development phases combined.

    What maintenance involves — the four types
    ```
       1. CORRECTIVE MAINTENANCE   (about 20 %)
            Fixing defects found once the system is in use - a wrong
            calculation, a crash, a report that prints the wrong total.
            REACTIVE : it responds to a reported fault.

       2. ADAPTIVE MAINTENANCE     (about 25 %)
            Changing the software because its ENVIRONMENT changed, not
            because it is faulty :
              a new operating system or browser version
              a database upgrade
              a change in tax law or a new VAT rate
              a new hardware platform

       3. PERFECTIVE MAINTENANCE   (about 50 %)
            Adding features and improving performance or usability at
            the users' request. THE LARGEST SHARE - because a system in
            use keeps attracting new demands.

       4. PREVENTIVE MAINTENANCE   (about  5 %)
            Restructuring the code to stop future problems -
            refactoring, removing duplication, updating documentation,
            replacing an obsolete library. It fixes nothing visible
            today ; it lowers tomorrow's cost.
    ```

    The activities involved
    ```
       - understanding the existing code, often written by others
       - impact analysis - what else breaks if this is changed
       - modifying the code and the design ; REGRESSION TESTING to
         prove nothing else broke
       - updating the SRS, design document and user manual
       - a CHANGE CONTROL process : request -> analyse -> approve ->
         implement -> test -> release
    ```

    Why it is difficult and costly: the original developers have usually `left` with the knowledge; documentation is often out of date; years of patches degrade the structure (`software ageing`); a change in one module can break another unpredictably.

    Cost is reduced by building `high cohesion, low coupling` and an automated test suite during development, and by `refactoring` regularly and using version control and a formal change process during maintenance. Related terms: `re-engineering` (rebuilding an old system's structure while keeping its function) and `reverse engineering` (recovering the design from code when documentation is lost).

   রক্ষণাবেক্ষণের ধরনগুলো
   ![The categories of software maintenance — corrective, adaptive, perfective and preventive — with their relative share of maintenance effort](images/software-maintenance-gfg.webp)

   *চার ধরনের maintenance — **Corrective** (ত্রুটি সারানো), **Adaptive** (নতুন OS, হার্ডওয়্যার বা আইনের সঙ্গে খাপ খাওয়ানো), **Perfective** (কার্যক্ষমতা ও নতুন সুবিধা যোগ করা), **Preventive** (ভবিষ্যতের সমস্যা ঠেকাতে কোড পরিষ্কার করা)। লক্ষ্য করার বিষয় — মোট খরচের বড় অংশই perfective ও adaptive, নিছক বাগ সারানো নয়। (Diagram: GeeksforGeeks, "Software Maintenance".)*

19. **(ক) Waterfall model বিস্তারিত বর্ণনা করুন। এই model এর সুবিধা এবং সীমাবদ্ধতাগুলো উল্লেখ করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 620 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The Waterfall model in detail
    - The `Waterfall model` is the classical `linear sequential` model, proposed by Winston Royce in 1970. Every phase is completed and formally approved before the next begins, and the output of one phase is the input to the next. Progress flows downward only — hence the name.

    The phases
    ![The waterfall model: requirement gathering and analysis, system design, implementation, integration and testing, deployment and maintenance, in a strict one-way sequence](images/waterfall-model-gfg.webp)

    *Working software appears only near the very end, so a misunderstood requirement stays hidden for months. (Diagram: GeeksforGeeks, "Waterfall Model — Software Engineering".)*
    1. `Requirement gathering and analysis` — requirements collected via interviews, questionnaires and existing documents; `functional` separated from `non-functional`. Output: SRS, signed off and then frozen.
    2. `System design` — high-level (architecture, modules, database, technology) and low-level (algorithms, data structures, interfaces, screens). Output: design document, ER/DFD/UML diagrams.
    3. `Implementation` — code translated module by module, each unit tested by its developer.
    4. `Integration and testing` — modules combined, then integration, system and acceptance testing (by the customer).
    5. `Deployment` — installed at the customer's site, data migrated, users trained, goes live.
    6. `Maintenance` — corrective, adaptive, perfective and preventive changes over the system's working life.

    Advantages: `simple to understand and manage` (clear deliverables, a review gate at each boundary); `well documented`, suiting contracts and audits; `easy to estimate and price`, since scope is fixed at the start — why public tenders often demand it; and it works well when requirements are `fixed and completely understood`.

    Limitations: requirements must be `frozen` after analysis, though customers only discover what they want once they see something working; `no working software until very late`; `change is extremely expensive`, with no route back to a finished phase; `risk surfaces late`, in testing, the most expensive point to find an error; and it is `unsuitable for long projects`, where the business changes while the project runs.

    - Where it remains the right choice: fixed, published rules such as a gazetted pay scale; contracts or regulators demanding a complete specification and firm price; safety-critical systems; and small, short projects. Elsewhere, `Incremental`, `Spiral` and `Agile` exist precisely to fix Waterfall's central defect — `feedback that arrives too late to act on`.

20. **How does agile methodology used in software development differ from that of waterfall methodology? Explain in brief.** *[BICIC Assistant Programmer 2022 compact it 632 (ET: BUET)]*

Answer: How Agile differs from Waterfall

    | Point | Waterfall | Agile |
    |---|---|---|
    | Approach | `Sequential` — one phase after another | `Iterative` and incremental |
    | Requirements | `Frozen` after analysis | A `living backlog`, re-prioritised each sprint |
    | Delivery | `Once`, at the very end | Working software every `1–4 weeks` |
    | Customer involvement | Start and end only | `Continuous` — a Product Owner in the team |
    | Testing | A single phase `at the end` | `Inside every sprint` |
    | Cost of change | `Very high` | `Low` |
    | Documentation | Heavy and formal | Light — "just enough" |
    | Team | Specialised, hierarchical | `Cross-functional`, self-organising |
    | Risk discovery | `Late`, in testing | `Early`, at each sprint review |
    | Progress measured by | Documents and phases completed | `Working software` |

    The structural difference
    ```
    WATERFALL                                    AGILE
    ---------------------------------            ---------------------------------
    Requirements -> Design -> Code ->            Backlog
    Test -> Deploy    (one pass)                    |
                                                 +-> Sprint (1-4 weeks)
    requirements frozen at the start             |     |
    customer sees it once, at the end            |  working increment
    change is expensive                          |     |
    heavy documentation                          +-- review + feedback
                                                       (repeat)
                                                 requirements may change
                                                 customer sees it every sprint
                                                 change is welcomed
                                                 working software over documents
    ```
    ```
       WATERFALL does each phase ONCE, for the WHOLE product.
       AGILE does ALL the phases EVERY SPRINT, for a SMALL SLICE of
       the product.

       That single structural change is the source of every other
       difference between them.
    ```

    Why it matters in practice
    ```
       Cost of fixing an error, by the phase where it is FOUND :

         Requirements   1        Testing        50
         Design         5        After release  100+
         Coding        10

       Waterfall tests ONCE, at the end - the most expensive point.
       Agile tests CONTINUOUSLY, so errors are caught while cheap.
    ```

    The Agile values that drive it
    ```
       Individuals and interactions  over  processes and tools
       Working software              over  comprehensive documentation
       Customer collaboration        over  contract negotiation
       Responding to change          over  following a plan

       The right-hand items still have value ; the left-hand ones have
       MORE. Agile does not discard documentation or planning.
    ```

    - Where each one wins: `Waterfall` for fixed, published requirements, fixed-price tenders, and safety-critical or heavily regulated systems. `Agile` where requirements are unclear or changing, the customer can stay involved, and early delivery matters. Large organisations usually run a `hybrid` — Waterfall planning and contract up front, Agile sprints for the build.

   How the two differ
   ![Short repeated agile iterations, each one a complete cycle of plan, build and test](images/agile-model-gfg.webp)

   ***Agile** — iterative, incremental, welcomes change, continuous testing, working software every sprint, customer involved throughout. **Waterfall** — sequential, phase-gated, change is expensive, testing only after implementation, software delivered once at the end, customer involved mainly at the start. (Diagram: GeeksforGeeks, "Agile Development Models".)*

21. **Software engineering এ ফিজিবিলিটি স্ট্যাড্যির ৭টি ধাপ বর্ণনা কর।** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) A `feasibility study` decides whether a proposed software project is `worth doing` before any money is committed to it. It is carried out in the planning phase and ends in a recommendation: proceed, revise the scope, or abandon.

    The seven steps
    ```
    1. Information assessment   - what does the existing system do, what is wanted
             |
    2. Information collection   - interviews, documents, observation, site visits
             |
    3. Preliminary report       - first rough picture of the problem and the options
             |
    4. Formulate alternatives   - two or three different ways of solving it
             |
    5. Feasibility analysis     - TELOS: Technical, Economic, Legal,
             |                           Operational, Schedule
    6. Final report             - the recommended option, with cost and benefit
    ```
    1. `Information assessment` — understand the problem: what is wrong with the present system, what the new one should do, and the constraints of budget, time and law.
    2. `Information collection` — gather facts through interviews, questionnaires, observation, and study of existing documents and similar systems.
    3. `Preliminary report` — write down the problem statement, objectives, scope and alternatives being considered.
    4. `Proposal formulation` — draw up two or three alternatives (build in-house, buy, outsource, upgrade), each with technology, cost and timeline.
    5. `Feasibility analysis` — test each alternative against five kinds of feasibility: `technical`, `economic` (cost-benefit, ROI), `operational`, `schedule` and `legal`.
    6. `Evaluation and comparison` — score alternatives against these criteria and choose the best one.
    7. `Final report and recommendation` — the feasibility report, with a clear `go` / `revise` / `no go` recommendation.

    - Why it matters: this is the cheapest point at which a bad project can be stopped — cancelling here costs weeks; discovering the same problem after deployment costs the whole project budget. (Textbooks vary on the count — five to eight steps — but the five kinds of feasibility are standard.)

   কোথায় ফিজিবিলিটি স্টাডি বসে
   ![The SDLC phases in order, beginning with planning and feasibility study before requirement analysis](images/sdlc-phases.webp)

   *ফিজিবিলিটি স্টাডি SDLC-র **একেবারে শুরুতে**, planning পর্যায়ে হয় — প্রকল্পটি আদৌ করা সম্ভব কি না, লাভজনক কি না, তা নির্ধারণ করে। পাঁচটি সাধারণ দিক — **technical, economic, legal, operational, schedule** feasibility। (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*

22. **Explain software development life cycle (SDLC).** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 678 (ET: N/A)]*

Answer: The `Software Development Life Cycle (SDLC)` is the structured process a software product follows from the first idea to final retirement. The work is divided into ordered phases, each with a defined input, output and review, so that cost, schedule and quality remain controllable.

    Why it exists
    ```
       Cost of fixing an error, by the phase where it is FOUND :

         Requirements   1        Testing        50
         Design         5        After release  100+
         Coding        10

       A defined life cycle catches errors at the CHEAP end. That is
       its entire justification.
    ```

    The phases
    ![The six phases of the software development life cycle: planning and feasibility, requirement analysis, design, coding, testing and deployment](images/sdlc-phases.webp)

    *The feasibility study sits inside the first phase: it answers "should we build this at all?" before any money is spent on design. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*
    1. `Planning and feasibility` — scope, budget, schedule, team; technical/economic/operational/schedule/legal feasibility tested; project can still be stopped here, cheaply.
    2. `Requirement analysis` — functional vs non-functional requirements gathered; output the `SRS`, signed off by the customer.
    3. `Design` — high-level (architecture, modules, database) and low-level (algorithms, interfaces, screens).
    4. `Coding` — modules written against the design, under version control and code review.
    5. `Testing` — unit -> integration -> system -> acceptance (by the customer, the formal sign-off).
    6. `Deployment` — install, migrate data, train users, go live (`direct`/`parallel`/`pilot`/`phased`).
    7. `Maintenance` — corrective, adaptive, perfective, preventive changes; `60-80%` of total lifetime cost.

    - The same phases are arranged differently by different models: `Waterfall` runs them once, in order; `Iterative/Incremental` repeats the cycle per release; `Spiral` adds risk analysis each loop; `Prototype` builds a throwaway model first; `V-Model` pairs each phase with a test level; `Agile` compresses the cycle into a 1-4 week sprint. The choice depends on `how well requirements are known`: fixed — Waterfall; unclear/changing — Agile/Incremental; large and risky — Spiral.

23. **(b) What is SDLC? Define the activities of the design phase in SDLC.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 690 (ET: N/A)]*

Answer: What SDLC is
    - `SDLC` — the `Software Development Life Cycle` — is the structured process a software product follows from the first idea to final retirement, divided into ordered phases so that cost, schedule and quality stay under control.
    ```
       Planning -> Requirement analysis -> DESIGN -> Coding -> Testing
                -> Deployment -> Maintenance
    ```

    Activities of the design phase
    - The design phase answers `how` the system will be built, using the `SRS` from the analysis phase as its input. It is split into two levels.

    (a) High-level design — architectural design
    ```
       - choose the overall ARCHITECTURE : layered , client-server ,
         MVC , microservices
       - decompose the system into MODULES and fix what each one does
       - define the INTERFACES between modules, and design the DATABASE
         (entities, relationships, keys -> ER DIAGRAM) and data flow
         (-> DFD)
       - choose the technology stack, and decide how NON-FUNCTIONAL
         requirements are met - performance, security, availability
    ```

    (b) Low-level design — detailed design
    ```
       - design the ALGORITHM and logic inside each module, and the
         DATA STRUCTURES and exact function signatures
       - design the SCREENS/reports and INPUT VALIDATION/error handling
    ```

    Also part of the phase: a `design review` with the team/customer, a `traceability matrix` linking SRS requirements to design elements, and the `SDD` (Software Design Document) as output.

    The design must follow: `modularity` (independent pieces), `abstraction` (hide detail behind an interface), `high cohesion` (one job per module), `low coupling` (minimal inter-module dependence), `information hiding` and `reusability`.
    ```
    SRS (from the analysis phase)
             |
    HIGH-LEVEL DESIGN (HLD)         "what are the pieces?"
      - overall architecture
      - list of modules and how they talk to each other
      - database tables and relationships
      - technology choices
             |
    LOW-LEVEL DESIGN (LLD)          "how does each piece work?"
      - algorithm and logic inside each module
      - interface of each function
      - screen layouts and report formats
             |
    Software Design Document (SDD)  -> handed to the coding phase
    ```
    - Why this phase carries such weight: a design error is `five times` costlier to fix than a requirement error and `ten times` costlier once coded. `Low coupling and high cohesion`, decided here, determine how expensive the system will be to maintain for life.

   The life cycle in full
   ![The phases of the software development life cycle — planning, requirement analysis, design, implementation, testing, deployment and maintenance — shown in order as a cycle](images/sdlc-phases.webp)

   *SDLC is the structured path every software project follows from idea to retirement. The **design phase** turns the SRS into a blueprint: **architectural design** (the modules and how they connect), **interface design** (screens and APIs), **data design** (the database schema), and **detailed design** (the logic inside each module). Its output is the design document the coders build from. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*

24. **(ক) Software development এর Agile পদ্ধতির মূলনীতিগুলো লিখুন।** *[Software Assistant Programmer 13.10.2022 compact it 706 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The `Agile Manifesto` (2001) states four `values` and twelve `principles`. The principles are the working rules that follow from the values.

    The four values
    ```
       Individuals and interactions  over  processes and tools
       Working software              over  comprehensive documentation
       Customer collaboration        over  contract negotiation
       Responding to change          over  following a plan

       The right-hand items still have value ; the left-hand ones have
       MORE. Agile does not discard documentation, plans or contracts.
    ```

    The twelve principles
    ```
        1. Satisfy the customer through EARLY, CONTINUOUS DELIVERY.
        2. WELCOME CHANGING REQUIREMENTS, even late.
        3. DELIVER WORKING SOFTWARE FREQUENTLY (weeks, not months).
        4. Business people and developers WORK TOGETHER DAILY.
        5. Build around MOTIVATED INDIVIDUALS ; TRUST them.
        6. FACE-TO-FACE CONVERSATION is most efficient.
        7. WORKING SOFTWARE is the primary measure of progress.
        8. SUSTAINABLE DEVELOPMENT - a pace the team can keep up forever.
        9. Continuous attention to TECHNICAL EXCELLENCE and good design.
       10. SIMPLICITY - maximise the work NOT done.
       11. Best designs emerge from SELF-ORGANISING TEAMS.
       12. The team REFLECTS and ADJUSTS regularly - the RETROSPECTIVE.
    ```
    ![The Scrum cycle: product backlog, sprint planning, sprint backlog, a one to four week sprint with daily stand-ups, a shippable increment, sprint review and retrospective, looping back to the backlog](images/scrum-cycle-gfg.webp)

    *The sprint length is fixed. If the work does not fit, the work is cut — never the sprint. (Diagram: GeeksforGeeks, "Scrum (software development)".)*
    - These are put into practice by frameworks such as `Scrum`, `Kanban` and `Extreme Programming`.

25. **(খ) Software development এর Waterfall model এর অসুবিধাগুলো কী কী?** *[Software Assistant Programmer 13.10.2022 compact it 706 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Disadvantages of the Waterfall model
    1. `Requirements frozen at the start` — customers really discover what they want only once they `see` something working.
    2. `No working software until very late` — the customer sees nothing until testing, often months later.
    3. `Change is extremely expensive`
    ```
       Cost of fixing an error, by the phase where it is FOUND :

         Requirements   1        Testing        50
         Design         5        After release  100+
         Coding        10
    ```
    4. `No way back to an earlier phase` — an error in analysis is carried through the entire project.
    5. `Risk discovered late` — an integration failure or missed performance target surfaces only in testing.
    6. `Testing happens only at the end` — defects accumulate and arrive in one crushing batch.
    7. `Poor for long projects` — the business changes underneath a long project.
    8. `Customer idle in the middle` — no involvement between SRS sign-off and acceptance testing.
    9. `Progress measured by documents` — can look healthy while the product is in trouble.
    10. `Not suited to unclear or research-type work` — the first phase cannot complete if requirements are not known.

    Waterfall is still correct for requirements fixed and published (a gazetted pay scale), a tender demanding a full specification, safety-critical systems, or small/short projects.
    - `Incremental`/`Agile` deliver working software early so feedback is cheap; `Spiral` adds risk analysis each loop; the `V-model` pairs each phase with its test level from the start.

   Where waterfall breaks
   ![The waterfall model as a strict top-down sequence of phases, each completed before the next starts](images/waterfall-model-gfg.webp)

   *অসুবিধাগুলো সবই এই একমুখী কাঠামো থেকে আসে — পেছনে ফেরা কঠিন, requirement শুরুতেই চূড়ান্ত করতে হয়, কার্যকর সফটওয়্যার দেখা যায় একেবারে শেষে, testing দেরিতে হওয়ায় ত্রুটি ধরা পড়ে দেরিতে এবং সারানো ব্যয়বহুল হয়, আর বড় ও দীর্ঘমেয়াদি প্রকল্পে ঝুঁকি বেশি। (Diagram: GeeksforGeeks, "Waterfall Model".)*

26. **(খ) System/Model Prototype বলতে কী বুঝায়? Product ও Process এর মধ্যে সম্পর্ক কী?** *[Software Assistant Programmer 13.10.2022 compact it 710 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) What a prototype is
    - A `prototype` is a working but incomplete model of a system, built quickly so users can `see and use` it before the real system is developed. Its purpose is to settle unclear requirements — users can rarely describe what they want, but they can always react to something in front of them.
    ![The prototyping model: requirement gathering, quick design, build prototype, customer evaluation and refinement looping until the customer is satisfied, then engineer the final product](images/prototyping-model-gfg.webp)

    *The loop between "build prototype" and "customer evaluates" is the heart of the model — it is repeated until the customer finally says "yes, this is what I meant". (Diagram: GeeksforGeeks, "Software Engineering — Prototyping Model".)*
    ```
       The cycle : build -> show -> get feedback -> refine -> repeat
       until the requirements are clear, THEN build the real product.
    ```

    Types of prototype
    ```
       THROWAWAY (rapid) prototype
            Built only to clarify requirements, then DISCARDED. The
            real system is built properly from scratch.

       EVOLUTIONARY prototype
            Refined again and again until it BECOMES the final product.

       INCREMENTAL prototype
            Separate prototypes for separate modules, later combined.

       EXTREME prototype - for web work : a static UI first, then the
            services behind it, then the real logic.
    ```
    - Advantages: misunderstandings are caught `early`, the user is involved from the start, and missing requirements are discovered before coding begins.
    - Disadvantages: users may mistake the prototype for a finished product; the quick-and-dirty code invites poor structure if it is kept; and the cycle can run on indefinitely if nobody stops it.

    The relation between product and process
    ```
       PROCESS  =  HOW the software is built - the activities, their
                   order and standards (SDLC, Waterfall, Agile, reviews).
       PRODUCT  =  WHAT is produced - the software plus its SRS, design
                   docs, source code, test reports and user manual.

       PROCESS  ------ produces ------>  PRODUCT
          ^                                 |
          +------- feedback improves -------+
    ```
    - `Product quality depends on process quality` — a disciplined process (reviews, standards, testing) produces a better product than a chaotic one, however skilled the individuals.
    - `The product measures the process` — defect density, rework and delay are the evidence used to judge it.
    - `Feedback runs both ways` — defects found lead to process improvement, exactly what an Agile `retrospective` does.
    - `The process must suit the product` — a safety-critical product needs a heavy, formal process; a small web app does not.
    - This is the idea behind `CMM`/`CMMI`, rating process maturity level 1 (chaotic) to 5 (continuously improving) — a mature process makes a good product `likely`, not certain.

27. **What is full meaning of SDLC?** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*


    Answer: **`SDLC` stands for `Software Development Life Cycle`.**

    What it means
    - It is the **structured process a software product follows from the first idea to its final retirement**, divided into ordered phases with a defined deliverable at the end of each one.
    - The purpose of dividing the work this way is control: cost, schedule and quality can be measured at each phase boundary instead of only at the end.
    - Some books expand it as **System Development Life Cycle** — the same idea applied to a whole information system (hardware, people and procedures as well as software) rather than to software alone.

    The phases
    ```
       1. Planning and feasibility study   - should we build it at all? scope, cost, risk
       2. Requirement analysis             - what exactly must it do?   -> SRS
       3. Design                           - how will it be built?      -> HLD + LLD
       4. Implementation (coding)          - write the code
       5. Testing                          - does it meet the SRS?
       6. Deployment                       - release it to real users
       7. Maintenance                      - fix, adapt and improve it in service
    ```

| Phase | Main deliverable |
|---|---|
| Planning and feasibility | feasibility report, project plan |
| Requirement analysis | **SRS** (Software Requirement Specification) |
| Design | design document (HLD and LLD), database schema |
| Implementation | source code, unit-tested modules |
| Testing | test reports, defect log |
| Deployment | the running system, user manuals, training |
| Maintenance | patches, upgrades, change requests |

    Points to note
    - The SDLC is the **skeleton**; Waterfall, Spiral, Incremental and Agile are different ways of **walking through** it. The phases are the same; what changes is how many times you repeat them and in what order.
    - **Maintenance is the longest and most expensive phase**, usually taking more than half of the total lifetime cost — a fact most students underestimate.
    - The cost of fixing a defect rises sharply with each phase it survives.

   The seven phases
   ![The SDLC phases in sequence: planning, requirement analysis, design, coding, testing, deployment and maintenance](images/sdlc-phases.webp)

   ***SDLC = Software Development Life Cycle.*** It is the agreed sequence of phases a project passes through, so that work is planned, reviewed and documented instead of improvised. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*

28. **Difference between Waterfall Model and Spiral Model.** *[BDCCL Assistant Engineer (Network) 2022 compact it 741 (ET: N/A)]*

Answer: Difference between the Waterfall model and the Spiral model

    | Point | Waterfall model | Spiral model |
    |---|---|---|
    | Approach | `Linear sequential` — each phase once | `Iterative` — the cycle repeats in loops |
    | Risk handling | `None` explicitly | `Risk analysis in every loop` — its defining feature |
    | Requirements | `Frozen` after analysis | Refined at each loop |
    | Customer involvement | Start and end only | `After every loop`, at the review |
    | Prototypes | Not used | `Built in each loop` to resolve risk |
    | Cost | `Low` overhead | `High` — repeated analysis and prototyping |
    | Suited to | Small projects, fixed requirements | `Large, costly, high-risk` projects |
    | Documentation | Heavy and formal | Heavy, plus risk reports |
    | Change | Very expensive | Absorbed in the next loop |
    | Number of phases | Fixed | `Not fixed` — loops continue until done |
    | Proposed by | Winston Royce, 1970 | Barry Boehm, 1986 |

    Waterfall
    ![The waterfall model: requirements, design, coding, testing, deployment and maintenance arranged as a one-way cascade](images/waterfall-model-gfg.webp)

    *Six phases, each one finished and signed off before the next begins. (Diagram: GeeksforGeeks, "Waterfall Model — Software Engineering".)*

    Spiral — four quadrants per loop
    ```
       +---------------+------------------+
       |  1. DETERMINE |  2. IDENTIFY AND |
       |   OBJECTIVES  |   RESOLVE RISKS  |
       |               |   (prototype)    |
       +---------------+------------------+
       |  4. PLAN the  |  3. DEVELOP AND  |
       |  next loop    |     VERIFY       |
       +---------------+------------------+

       cost and progress increase OUTWARD with each loop :
         loop 1 concept -> loop 2 requirements -> loop 3 design
         -> loop 4 build and test
    ```

    - Essential difference: `Waterfall` is `document-driven` — the next phase begins when the previous document is approved, so risk is not addressed and appears in testing, the most expensive place. `Spiral` is `risk-driven` — what to do next is decided by asking which risk is largest, and a doomed project can be stopped at a loop review.
    - Where each is used: `Waterfall` for small projects with fixed, published requirements and a fixed-price contract; `Spiral` for large, long, expensive systems where the risk of failure is itself the main problem — defence, aerospace, core banking.

29. **What is the principles of agile method?** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 757 (ET: N/A)]*

Answer: The `Agile Manifesto` (2001) lists twelve principles, which follow from its four values.

    The twelve principles
    ```
       1. Satisfy the customer through EARLY and CONTINUOUS DELIVERY of
          valuable software.

       2. WELCOME CHANGING REQUIREMENTS, even late in development.
          Change is a competitive advantage, not a planning failure.

       3. DELIVER WORKING SOFTWARE FREQUENTLY - every couple of weeks
          to a couple of months, preferring the shorter interval.

       4. Business people and developers must WORK TOGETHER DAILY.

       5. Build projects around MOTIVATED INDIVIDUALS. Give them the
          environment and support they need, and TRUST them.

       6. FACE-TO-FACE CONVERSATION is the most efficient way to convey
          information within a team.

       7. WORKING SOFTWARE is the primary measure of progress - not
          documents written or phases completed.

       8. Promote SUSTAINABLE DEVELOPMENT - a pace the team can keep up
          indefinitely. No crunch, no burnout.

       9. Continuous attention to TECHNICAL EXCELLENCE and good design
          enhances agility. Poor code slows every future sprint.

      10. SIMPLICITY - maximising the work NOT done - is essential.

      11. The best architectures, requirements and designs emerge from
          SELF-ORGANISING TEAMS.

      12. At regular intervals the team REFLECTS on how to become more
          effective and ADJUSTS accordingly - the RETROSPECTIVE.
    ```

    The four values they rest on
    ```
       Individuals and interactions  over  processes and tools
       Working software              over  comprehensive documentation
       Customer collaboration        over  contract negotiation
       Responding to change          over  following a plan

       The right-hand items still have value ; the left-hand ones have
       MORE.
    ```

    How they appear in practice
    ![The Scrum cycle: product backlog feeding sprint planning, a one to four week sprint, a working increment, then review and retrospective looping back](images/scrum-cycle-gfg.webp)

    *Scrum delivers a potentially shippable increment at the end of every sprint, not only at the end of the project. (Diagram: GeeksforGeeks, "Scrum (software development)".)*
    ```
       Principles 1 and 3 -> an increment delivered every sprint
       Principle  2       -> the backlog is re-prioritised each sprint
       Principles 4 and 6 -> the daily stand-up ; a Product Owner
                             sitting with the team
       Principle  7       -> the sprint review demonstrates RUNNING
                             SOFTWARE, not slides
       Principle  9       -> TDD , code review , continuous integration
       Principle 12       -> the retrospective at the end of each sprint
    ```
    - The frameworks that implement these principles are `Scrum`, `Kanban`, `Extreme Programming (XP)` and `SAFe`. Agile is the philosophy; those are the methods.

30. **From the diagram write down the process of prototype development.** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 758 (ET: N/A)]*

Answer: The question refers to a diagram that was not captured with it, so the standard `prototype model` process is described. Any diagram of this model shows the same cycle.

    The process
    ![The prototyping model: requirement gathering, quick design, build the prototype, customer evaluation, refine, and finally engineer and maintain the product](images/prototyping-model-gfg.webp)

    *Use it when the customer cannot describe what they want but will recognise it when they see it. (Diagram: GeeksforGeeks, "Software Engineering — Prototyping Model".)*
    1. `Requirement gathering` (rough) — agree broad objectives; details are deliberately left open.
    2. `Quick design` — a fast design covering only what the user will `see`; internal structure is ignored.
    3. `Build the prototype` — a working but incomplete model, built rapidly, not necessarily efficient.
    4. `Customer evaluation` — users actually use it and say what is wrong, missing or unnecessary.
    5. `Refine` — feedback sharpens the requirements; steps 2-5 repeat until satisfied.
    6. `Engineer the product` — once requirements are clear, the real system is built properly.
    7. `Test and deliver` — unit, integration, system, acceptance testing, then deployment.
    8. `Maintenance` — corrective, adaptive, perfective, preventive changes.

    Types: `throwaway` (discarded once requirements are clear), `evolutionary` (refined into the final product), `incremental` (separate prototypes per module) and `extreme` (for web: UI, then services, then logic).

    - Advantages: misunderstandings caught early, the user involved from the start, missing requirements found before coding. Disadvantages: the customer may mistake it for the finished product; quick-and-dirty code, if kept, gives a poorly structured system; the cycle can run on indefinitely.
    - Use it when requirements are unclear or the UI is heavily interactive; avoid it when requirements are already fixed, or the project is too small to justify the extra work.

31. **From the diagram write down the software evolution.** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 760 (ET: N/A)]*

Answer: The question refers to a diagram that was not captured with it, so the standard `software evolution` process is described. Any textbook diagram of software evolution shows the same cycle.

    What software evolution is
    - `Software evolution` is the continual process of developing a software product and then `changing it repeatedly` over its working life to keep it useful. A useful system is never finished — it must change or it becomes obsolete.

    The process
    ```
    Existing system in use
             |
    Change requests          (bug reports, new rules, new hardware)
             |
    Impact analysis          which modules are affected, how much will it cost
             |
    Release planning         group the changes into one planned release
             |
    Implement the changes    code, review, regression-test
             |
    Release the new version  -> and the cycle starts again
    ```
    1. `Change requests` arrive from users, management, changed law, or defects found in operation.
    2. `Impact analysis` — what modules are affected, what it will cost, what it might break; poor-value requests are rejected here.
    3. `Release planning` — accepted requests are grouped into a release and prioritised against the budget.
    4. `System implementation` — changes are designed, coded, and `regression tested` to prove nothing else broke.
    5. `Release` — deployed, documentation updated, users informed — then the cycle begins again.

    Types of change: `corrective` (~20%, fix defects), `adaptive` (~25%, new OS/law), `perfective` (~50%, the largest share — new features/performance), `preventive` (~5%, restructuring).

    Lehman's laws: `continuing change` — a program in real use must change or become less useful; `increasing complexity` — its structure degrades unless deliberately maintained; `conservation of familiarity` — the amount of change per release stays roughly constant.

    Stages of a system's life: `development` (initial build) -> `evolution` (regular releases, team still understands it) -> `servicing` (only essential fixes, understanding fading) -> `phase-out` (run until replaced). `Low coupling/high cohesion`, a maintained test suite and regular `refactoring` keep a system in `evolution` longer; neglecting them makes `re-engineering` eventually cheaper than continued patching.

32. **(খ) SDLC diagram সহ বর্ণনা করুন। SDLC এর মেজর phases গুলি কী?** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 779 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) What SDLC is
    - `SDLC` — the `Software Development Life Cycle` — is the structured process a software product follows from the first idea to final retirement, divided into ordered phases so that cost, schedule and quality remain controllable.

    Diagram
    ![The six phases of the software development life cycle: planning and feasibility, requirement analysis, design, coding, testing and deployment](images/sdlc-phases.webp)

    *The same six phases appear in every model; what changes between models is how many times you go round them. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*
    The major phases
    1. `Planning and feasibility` — fix scope, budget, schedule, team; test technical/economic/operational/schedule/legal feasibility.
    2. `Requirement analysis` — gather user needs; separate `functional` from `non-functional`. Output: `SRS`, signed off by the customer.
    3. `Design` — high-level (architecture, modules, database) and low-level (algorithms, interfaces, screens). Output: SDD, ER/DFD/UML diagrams.
    4. `Coding` — design turned into source code, module by module, under version control.
    5. `Testing` — unit -> integration -> system -> acceptance (by the customer, the formal sign-off).
    6. `Deployment` — install live, migrate data, train users (`direct`/`parallel`/`pilot`/`phased`).
    7. `Maintenance` — corrective, adaptive, perfective, preventive change; `60-80%` of total lifetime cost.

    - Why the order matters: the cost of correcting an error rises steeply with the phase where it is found — `1` in requirements, `10` in coding, `100+` after release. A defined life cycle exists to catch errors at the cheap end.

33. **(ii) Software development এর Agile Method সম্পর্কে আলোচনা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 784 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) What the Agile method is
    - `Agile` is an approach in which software is built in short, repeated cycles called `sprints`, each producing `working software`, with the customer involved throughout. It was set out in the `Agile Manifesto` of 2001. It is a philosophy rather than a single method.
    ![The Scrum cycle: product backlog, sprint planning, a one to four week sprint, a working increment, review and retrospective, looping back to the backlog](images/scrum-cycle-gfg.webp)

    *Everything the team will ever build sits in one ordered list, the product backlog; a sprint simply takes the top few items. (Diagram: GeeksforGeeks, "Scrum (software development)".)*
    ```
       Every sprint contains ANALYSIS, DESIGN, CODING and TESTING - a
       complete mini life cycle, for a small slice of the product.
       That single structural change is what separates Agile from
       Waterfall.
    ```

    Its four values
    ```
       Individuals and interactions  over  processes and tools
       Working software              over  comprehensive documentation
       Customer collaboration        over  contract negotiation
       Responding to change          over  following a plan

       The right-hand items still have value ; the left-hand ones have
       MORE. Agile does not discard documentation or planning.
    ```

    How a sprint runs — Scrum, the commonest framework
    - Roles: `Product Owner` (owns/prioritises the backlog), `Scrum Master` (removes obstacles), `Development Team` (self-organising).
    - Events: `sprint planning`, `daily stand-up`, `sprint review` (demo working software), `retrospective`.
    - Artefacts: `product backlog`, `sprint backlog`, the `increment`, and a `burndown chart`.

    Advantages: working software every `1-4 weeks`; change is welcomed via backlog re-prioritisation; defects found early and cheap; risk surfaces at each sprint review; high customer satisfaction.

    Disadvantages: `light documentation` hurts later maintenance; `cost/scope cannot be fixed in advance` — a problem for fixed-price tenders; `scope creep` without a disciplined Product Owner; needs a continuously available customer and a skilled team.

    - Frameworks built on Agile: `Scrum`, `Kanban`, `Extreme Programming`, `SAFe`. Large institutions typically run a `hybrid` — Waterfall planning up front, Agile sprints for the build.

34. **(a) What is Agile? Mentionits four values.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 796 (ET: N/A)]*

Answer: What Agile is
    - `Agile` is an approach to software development in which the product is built in short, repeated cycles called `sprints`, each producing `working software`, with the customer involved throughout. It was defined in the `Agile Manifesto` of 2001 by 17 practitioners. It is a philosophy, not a single method.
    ![The Scrum cycle: product backlog, a one to four week sprint, a working increment, then review and retrospective feeding back into the backlog](images/scrum-cycle-gfg.webp)

    *The retrospective is about the team's own way of working — it is what makes the next sprint better than this one. (Diagram: GeeksforGeeks, "Scrum (software development)".)*
    ```
       Every sprint contains ANALYSIS, DESIGN, CODING and TESTING for a
       small slice of the product - a complete mini life cycle.
    ```

    Its four values
    ```
       1. INDIVIDUALS AND INTERACTIONS  over  processes and tools
            A motivated team that talks to each other beats a rigid
            process. A five-minute conversation settles what a week of
            emails will not.

       2. WORKING SOFTWARE  over  comprehensive documentation
            Progress is measured by software that RUNS, not by the
            number of documents produced. Document what is genuinely
            needed, no more.

       3. CUSTOMER COLLABORATION  over  contract negotiation
            Work WITH the customer continuously rather than arguing
            about what the signed contract says. A Product Owner sits
            with the team.

       4. RESPONDING TO CHANGE  over  following a plan
            A changed requirement is useful information, not a failure
            of planning. The backlog is re-prioritised every sprint.
    ```
    ```
       THE QUALIFICATION THAT IS OFTEN MISSED :

       "While there is value in the items on the RIGHT, we value the
        items on the LEFT MORE."

       Agile does NOT say documentation, tools, contracts or plans are
       worthless. It says that when the two conflict, the left-hand
       item wins.
    ```

    - The twelve principles that follow from these values include: satisfy the customer through `early and continuous delivery`; `welcome changing requirements` even late; deliver `frequently`; business and developers work together `daily`; `working software` is the primary measure of progress; maintain a `sustainable pace`; and the team `reflects and adjusts` at regular intervals.
    - The frameworks that implement Agile: `Scrum` (sprints, Product Owner, Scrum Master, daily stand-up), `Kanban` (visualise the work, limit work in progress), `Extreme Programming` (pair programming, TDD, continuous integration) and `SAFe` for large organisations.

35. **What is SDLC? List the stages involed in the SDLC process. Which stages ensures the user acceptance of the system?** *[BTRC Sub-Assistant Director (Technical) 2021 compact it 811 (ET: IBA)]*

Answer: What SDLC is
    - `SDLC` stands for `Software Development Life Cycle`. It is the structured process a software product goes through from the first idea to final retirement, divided into ordered phases so that cost, schedule and quality remain controllable.

    The stages
    ![The six phases of the software development life cycle: planning and feasibility, requirement analysis, design, coding, testing and deployment](images/sdlc-phases.webp)

    *Each phase has a clear entry condition and a clear deliverable, which is what makes progress measurable. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*
    1. `Planning and feasibility` — scope, budget, schedule, team; technical/economic/operational/schedule/legal feasibility tested.
    2. `Requirement analysis` — functional and non-functional requirements gathered. Output: `SRS`, signed off by the customer.
    3. `Design` — high-level (architecture, modules, database) and low-level (algorithms, interfaces, screens).
    4. `Coding` — the design turned into source code, module by module.
    5. `Testing` — unit -> integration -> system -> acceptance.
    6. `Deployment` — install, migrate data, train users, go live.
    7. `Maintenance` — corrective, adaptive, perfective and preventive change.

    Which stage ensures user acceptance? The `testing` stage — specifically `User Acceptance Testing (UAT)`, the last level before deployment.
    ```
       UNIT         each module           by developers
       INTEGRATION  modules together      by developers
       SYSTEM       whole product vs SRS  by the QA team
       ACCEPTANCE   business fitness      by the CUSTOMER  <- sign-off
    ```
    - Earlier levels prove the software works `as built`; UAT is run by `actual users`, with real business data, proving it does what the `business needs` — the customer's formal sign-off that authorises deployment. Related forms: `alpha testing` (users, at the developer's site) and `beta testing` (real users, their own environment). Note the acceptance criteria come from the `SRS`, so a wrong SRS makes UAT fail however good the code is.

36. **(ii) Software development এর ধাপসমূহ সংক্ষেপে বর্ণনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 960 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The steps of software development — the `SDLC`.
    ![The six phases of the software development life cycle: planning and feasibility, requirement analysis, design, coding, testing and deployment](images/sdlc-phases.webp)

    *Cost of fixing a defect rises sharply the further down this chain it is found — a requirement error caught in testing can cost a hundred times more than one caught in analysis. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*

    1. Planning and feasibility study
    - Fix the scope, budget, schedule and team. Check `technical`, `economic`, `operational`, `schedule` and `legal` feasibility. A doomed project can still be stopped here, cheaply.
    - Output: project plan, feasibility report.

    2. Requirement analysis
    - Gather what users actually need — interviews, questionnaires, observation, study of existing documents. Separate `functional` requirements (what it must do) from `non-functional` ones (speed, security, availability).
    - Output: `SRS`, signed off by the customer.

    3. Design
    - Decide `how` it will be built. `High-level design` fixes the architecture, modules and database schema; `low-level design` fixes algorithms, interfaces and screens.
    - Output: design document, ER diagram, DFD, UML diagrams.

    4. Coding — implementation
    - Write the code module by module against the design, following coding standards, under version control, with code review.
    - Output: source code, unit-tested modules.

    5. Testing
    ```
       UNIT         each module alone         by developers
       INTEGRATION  modules working together  by developers
       SYSTEM       whole product vs the SRS  by the QA team
       ACCEPTANCE   business fitness          by the CUSTOMER
    ```
    - Output: test reports and a stable build.

    6. Deployment
    - Install in the live environment, migrate the data, train the users and go live. The release may be `direct`, `parallel`, `pilot` or `phased`.
    - Output: the running system.

    7. Maintenance
    ```
       CORRECTIVE  fix defects found in use
       ADAPTIVE    adjust to a new OS , database or law
       PERFECTIVE  add features , improve performance
       PREVENTIVE  restructure to avoid future trouble
    ```
    - Maintenance takes `60 to 80 per cent` of the total lifetime cost.

    - Why the sequence matters: the cost of fixing an error rises steeply with the phase in which it is found — `1` in requirements, `10` in coding, `100 or more` after release. Catching problems early is the whole purpose of a defined life cycle.

37. **What is Agile Methodology? Difference between Agile Model and Waterfall Model.** *[Combined 4 Banks Assistant Programmer 2020 compact it 1003-1004 (ET: DU)]*

Answer: What Agile methodology is
    - `Agile` is an approach in which software is built in short, repeated cycles called `sprints`, each producing `working software`, with the customer involved throughout. It was set out in the `Agile Manifesto` of 2001.
    ![The Scrum cycle: product backlog, a one to four week sprint, a working increment, then review and retrospective looping back to the backlog](images/scrum-cycle-gfg.webp)

    *A sprint is time-boxed: it ends on its date whether or not everything planned is finished. (Diagram: GeeksforGeeks, "Scrum (software development)".)*
    Every sprint contains analysis, design, coding and testing for a small slice of the product — a complete mini life cycle. Its four values: `individuals and interactions` over processes and tools, `working software` over comprehensive documentation, `customer collaboration` over contract negotiation, `responding to change` over following a plan.

    Difference between the Agile model and the Waterfall model

    | Point | Waterfall | Agile |
    |---|---|---|
    | Approach | `Sequential` — one phase after another | `Iterative` and incremental |
    | Requirements | `Frozen` after analysis | A `living backlog`, re-prioritised each sprint |
    | Delivery | `Once`, at the very end | Working software every `1–4 weeks` |
    | Customer involvement | Start and end only | `Continuous` — a Product Owner in the team |
    | Testing | One phase `at the end` | `Inside every sprint` |
    | Cost of change | `Very high` | `Low` |
    | Documentation | Heavy and formal | Light — "just enough" |
    | Team | Specialised, hierarchical | `Cross-functional`, self-organising |
    | Risk discovery | `Late`, in testing | `Early`, at each review |
    | Progress measured by | Documents and phases completed | `Working software` |
    | Best for | Fixed, well-understood requirements | Unclear or changing requirements |

    The structural difference
    ```
    WATERFALL                                    AGILE
    ---------------------------------            ---------------------------------
    Requirements                                 Backlog
         |                                          |
       Design                                  +-> Sprint (1-4 weeks)
         |                                      |     |
        Code                                    |  working increment
         |                                      |     |
        Test                                    +-- review + feedback
         |                                            (repeat)
       Deploy

    one long pass, fixed scope                   many short loops, flexible scope
    customer sees it at the end                  customer sees it every sprint
    ```
    - The structural difference above (Waterfall runs each phase once for the whole product, Agile runs all phases every sprint for a small slice) explains why Agile finds errors while cheap and Waterfall finds them late, in testing, the expensive point.
    - Where each wins: `Waterfall` for fixed, published requirements, fixed-price tenders and safety-critical systems; `Agile` where requirements are unclear or changing and early delivery matters. Most large organisations run a `hybrid` — Waterfall planning up front, Agile sprints for the build.

38. **What is SDLC? Write down the step of SDLC.** *[Bangladesh Television Assistant Programmer 2019 compact it 1066 (ET: N/A)]*

Answer: What SDLC is
    - `SDLC` stands for `Software Development Life Cycle`. It is the structured process a software product follows from the first idea to final retirement, divided into ordered phases so that cost, schedule and quality remain controllable.

    The steps
    ![The six phases of the software development life cycle: planning and feasibility, requirement analysis, design, coding, testing and deployment](images/sdlc-phases.webp)

    *The life cycle is the common skeleton; waterfall, spiral and agile are just different ways of walking through it. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*
    ```
       1. PLANNING AND FEASIBILITY
            Fix the scope, budget, schedule and team. Test technical,
            economic, operational, schedule and legal feasibility.
            Output : project plan , feasibility report.

       2. REQUIREMENT ANALYSIS
            Gather user needs through interviews, questionnaires and
            observation. Separate FUNCTIONAL requirements from
            NON-FUNCTIONAL ones - speed, security, availability.
            Output : SRS , signed off by the customer.

       3. DESIGN
            HIGH-LEVEL : architecture, modules, database schema.
            LOW-LEVEL  : algorithms, interfaces, screen layouts.
            Output : SDD , ER diagram , DFD , UML diagrams.

       4. CODING (IMPLEMENTATION)
            The design is turned into source code, module by module,
            following coding standards, under version control.
            Output : source code , unit-tested modules.

       5. TESTING
            UNIT -> INTEGRATION -> SYSTEM -> ACCEPTANCE.
            Acceptance testing is done by the CUSTOMER and is the
            formal sign-off before release.
            Output : test reports , a stable build.

       6. DEPLOYMENT
            Install in the live environment, migrate the data, train
            the users, go live. Release may be DIRECT , PARALLEL ,
            PILOT or PHASED.
            Output : the running system.

       7. MAINTENANCE
            CORRECTIVE (fix defects) , ADAPTIVE (new OS or law) ,
            PERFECTIVE (new features) , PREVENTIVE (restructure).
            Takes 60-80 per cent of total lifetime cost.
    ```
    - The models that arrange these steps differently: `Waterfall` runs them once in strict order; `Incremental` repeats them per release; `Spiral` adds explicit risk analysis to each loop; `V-model` pairs each development phase with its test level; and `Agile` compresses the whole cycle into a 1–4 week sprint repeated continuously.
    - Why the order matters: an error costs about `1` unit to fix in requirements, `10` in coding and `100 or more` after release. Catching problems early is the entire purpose of a defined life cycle.

39. **(ক) Software Development Life Cycle (SDLC) এর বিভিন্ন ধাপগুলো উল্লেখ করুন ও সংক্ষেপে বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1086 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The phases of the `Software Development Life Cycle (SDLC)`.
    ![The six phases of the software development life cycle: planning and feasibility, requirement analysis, design, coding, testing and deployment](images/sdlc-phases.webp)

    *Deployment is not the end — maintenance follows and usually consumes more than half of the total lifetime cost. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*

    1. `Planning and feasibility` — fix scope, budget, schedule, team; test `technical`, `economic`, `operational`, `schedule` and `legal` feasibility. Output: project plan, feasibility report.
    2. `Requirement analysis` — gather user needs; separate `functional` from `non-functional`. Output: `SRS`, signed off by the customer.
    3. `Design` — high-level (architecture, modules, database schema) and low-level (algorithms, interfaces, screens). Output: SDD, ER/DFD/UML diagrams.
    4. `Coding` — design turned into source code, module by module, under version control, each module unit tested.
    5. `Testing`
    ```
       UNIT         each module alone         by developers
       INTEGRATION  modules working together  by developers
       SYSTEM       whole product vs the SRS  by the QA team
       ACCEPTANCE   business fitness          by the CUSTOMER
    ```
    6. `Deployment` — install, migrate data, train users, go live (`direct`/`parallel`/`pilot`/`phased`).
    7. `Maintenance` — `corrective`, `adaptive`, `perfective`, `preventive` change; `60-80%` of total lifetime cost.

    - Why the sequence matters: the cost of correcting an error rises steeply with the phase where it is found — `1` unit in requirements, `10` in coding, `100+` after release. Catching problems early is the whole purpose of a defined life cycle.

40. **(খ) Software Development এর ক্ষেত্রে Agile মডেল সম্পর্কে লিখুন। অন্যান্য মডেলের তুলনায় এ মডেলের সুবিধা কি?** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1086 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The Agile model
    - `Agile` is an approach in which software is built in short, repeated cycles called `sprints`, each producing `working software`, with the customer involved throughout. It was defined in the `Agile Manifesto` of 2001.
    ![The Scrum cycle: product backlog, sprint planning, a one to four week sprint, a working increment, review and retrospective, returning to the backlog](images/scrum-cycle-gfg.webp)

    *Three roles keep the loop turning: the Product Owner orders the backlog, the Scrum Master removes obstacles, and the Development Team builds the increment. (Diagram: GeeksforGeeks, "Scrum (software development)".)*
    ```
       Every sprint contains ANALYSIS, DESIGN, CODING and TESTING for
       a small slice of the product - a complete mini life cycle.

       THE FOUR VALUES
         Individuals and interactions over processes and tools
         Working software            over comprehensive documentation
         Customer collaboration      over contract negotiation
         Responding to change        over following a plan
    ```
    - Scrum (the commonest framework): roles `Product Owner`/`Scrum Master`/`Development Team`; events `sprint planning`/`daily stand-up`/`sprint review`/`retrospective`; artefacts `product backlog`/`sprint backlog`/`increment`.

    Advantages over the other models
    - `Working software arrives early` — every `1-4 weeks`, unlike Waterfall/Spiral/V-model which deliver only near the end.
    - `Change is welcomed` — the backlog is re-prioritised each sprint, instead of a costly formal amendment.
    - `Defects are caught while cheap` — tested every sprint, instead of once at the end (cost: 1 in requirements vs 100+ after release).
    - `Risk is exposed early`, at each sprint review — Spiral also handles risk, but at far higher cost.
    - `The customer steers the product` — a Product Owner sits with the team.
    - `Real progress is visible`, measured by working software rather than documents delivered.
    - `The team improves itself` — the retrospective at the end of every sprint, a built-in improvement loop no other classical model has.

    - Fair qualification: these advantages come with costs — light documentation, scope that cannot be fixed in advance, and a need for a committed customer and skilled team. For a fixed-price tender or safety-critical system, `Waterfall` remains better, and large organisations commonly use a `hybrid`.

41. **What is the SCRUM method in software development?** *[DESCO Assistant Engineer (CSE) 2019 compact it 1116 (ET: BUET)]*

Answer: What Scrum is
    - `Scrum` is the most widely used `Agile` framework. Work is done in fixed-length cycles called `sprints`, usually 2 to 4 weeks long, each one producing a `potentially shippable increment` of working software.
    ![The Scrum cycle: the product backlog feeds sprint planning, which fills the sprint backlog; a two to four week sprint with a daily stand-up produces an increment, followed by a sprint review and a retrospective](images/scrum-cycle-gfg.webp)

    *Note the two backlogs: the product backlog holds everything that might ever be built, and the sprint backlog holds only what this sprint has committed to. (Diagram: GeeksforGeeks, "Scrum (software development)".)*

    The three roles
    ```
       PRODUCT OWNER
            Owns the PRODUCT BACKLOG and decides its priority.
            Represents the customer and the business. Says WHAT is
            built and in what order - never HOW.

       SCRUM MASTER
            Protects the process and REMOVES OBSTACLES for the team.
            A facilitator and coach, NOT a manager.

       DEVELOPMENT TEAM
            5 to 9 people, CROSS-FUNCTIONAL and SELF-ORGANISING - it
            decides HOW the work is done.
    ```

    The five events: `sprint` (the fixed 2-4 week cycle itself); `sprint planning` (pull items from the backlog into the sprint backlog, agree a goal); `daily scrum` (15-minute stand-up — done, doing, blocked); `sprint review` (demonstrate working software to stakeholders); `sprint retrospective` (agree improvements for next sprint).

    The three artefacts: `product backlog` (prioritised user stories); `sprint backlog` (items chosen for this sprint); `increment` (the working software produced, meeting the `Definition of Done`).
    ```
       BURNDOWN CHART - work remaining against days left ; if the
       actual line stays above the ideal line, the sprint is in trouble.
    ```
    - Key rules often broken in practice: `sprint scope is not changed` once begun, `sprint length is fixed`, and the Scrum Master is a facilitator, `not a project manager`.

42. **Show the structure model in software engineering. Phase of water fall life cycle.** *[Probashi Kallyan Bank Programmer 2019 compact it 1157 (ET: AUST)]*

Answer: Structured model in software engineering
    - `Structured analysis and design` is the classical top-down approach: the system is broken into smaller and smaller functional modules until each one is simple enough to code. It is `process-oriented` — it asks what the system `does`, not what objects it is made of.
    ```
       TOP-DOWN DECOMPOSITION - the STRUCTURE CHART

                      +---------------------+
                      |   Payroll System    |
                      +---------------------+
                         /       |        \
                +--------+  +---------+  +----------+
                | Input  |  | Process |  |  Output  |
                | data   |  | salary  |  |  report  |
                +--------+  +---------+  +----------+
                     |          /   \          |
                +--------+ +------+ +------+ +--------+
                |Validate| |Basic | |Deduct| | Print  |
                +--------+ +------+ +------+ +--------+

       Each box is a MODULE. An arrow shows a CALL, and the data
       passed between modules is labelled on it.
    ```
    - Its other tools: `DFD` (data flow between processes, stores and external entities), `ER diagram` (entities and relationships), `data dictionary` (definition of every data item), and `decision tables/trees` for complex business rules.
    - Design goal: `high cohesion` (each module does one job) and `low coupling` (minimal inter-module dependence), since these decide how expensive the system is to change later.

    Phases of the Waterfall life cycle
    ![The waterfall model: requirement gathering and analysis, system design, implementation, integration and testing, deployment and maintenance, in a strict downward sequence](images/waterfall-model-gfg.webp)

    *Because each phase is signed off before the next starts, the model produces a thorough paper trail — useful where the law or a regulator demands it. (Diagram: GeeksforGeeks, "Waterfall Model — Software Engineering".)*
    1. `Requirement gathering and analysis` — collected, recorded; the SRS is signed off and frozen.
    2. `System design` — high-level (architecture, modules, database) and low-level (algorithms, interfaces, screens).
    3. `Implementation` — code written module by module, each unit tested.
    4. `Integration and testing` — combined and tested against the SRS: integration, system, acceptance.
    5. `Deployment` — installed at the customer's site, data migrated, users trained.
    6. `Maintenance` — corrective, adaptive, perfective and preventive change.

    - The two fit together: `structured analysis and design` is the technique used inside the requirement/design phases of a Waterfall project — both are top-down and document-driven. The modern alternative is `object-oriented analysis and design` with `UML`, modelling the system as interacting objects rather than a hierarchy of functions.

43. **Write the agile method components for Software development.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1174 (ET: N/A)]*

Answer: The components of the Agile method for software development.

    1. The four values — the foundation
    ```
       Individuals and interactions  over  processes and tools
       Working software              over  comprehensive documentation
       Customer collaboration        over  contract negotiation
       Responding to change          over  following a plan

       The right-hand items have value ; the left-hand ones have MORE.
    ```

    2. The twelve principles
    - Early and continuous delivery; welcome changing requirements; deliver frequently; business and developers work together daily; build around motivated individuals; face-to-face conversation; working software is the measure of progress; a sustainable pace; technical excellence; simplicity; self-organising teams; and regular reflection.

    3. The roles: `Product Owner` (owns/prioritises the backlog, decides `what`), `Scrum Master` (facilitator, removes obstacles, not a manager), `Development Team` (5-9 people, cross-functional, self-organising, decides `how`), `stakeholders` (give feedback at each review).

    4. The artefacts: `product backlog` (prioritised user stories), `sprint backlog` (items chosen for this sprint), `increment` (working software meeting the `Definition of Done`), `burndown chart` (work remaining vs days left).

    5. The events — the sprint cycle
    ![The Scrum cycle: product backlog, sprint planning, a one to four week sprint with a daily stand-up, an increment, a sprint review and a retrospective looping back](images/scrum-cycle-gfg.webp)

    *The daily stand-up is 15 minutes and answers only three questions: what I did, what I will do, and what is blocking me. (Diagram: GeeksforGeeks, "Scrum (software development)".)*

    6. The engineering practices: `TDD` (test before code), `continuous integration` (build several times a day), `refactoring`, `pair programming`, `collective code ownership`, `automated testing`.

    7. Estimation/tracking: `story points` (relative size), `planning poker`, `velocity` (points per sprint, for forecasting), `Definition of Done`.

    - Frameworks that package these: `Scrum` (roles/events/artefacts), `Kanban` (visualise work, limit WIP, no fixed sprints), `Extreme Programming` (the engineering practices), `SAFe` for large organisations.

44. **Explain extreme programming.** *[NESCO Manager (Software) 2018 compact it 1208 (ET: N/A)]*

Answer: What Extreme Programming is
    - `Extreme Programming (XP)` is an Agile method created by Kent Beck in the late 1990s. Its idea is to take the practices known to be good — code review, testing, design, integration — and apply them at an `extreme` level, continuously rather than occasionally.
    ```
       Code review is good      -> review ALL the time (PAIR PROGRAMMING)
       Testing is good          -> test BEFORE writing code (TDD)
       Integration is good      -> integrate SEVERAL TIMES A DAY (CI)
       Short iterations are good-> make them 1-2 WEEKS
       Simple design is good    -> design only for TODAY
    ```

    The five values: `communication` (face to face, daily), `simplicity` (build the simplest thing that works), `feedback` (from tests in seconds, the pair in minutes, the customer in days), `courage` (throw away bad code, tell the customer the truth), `respect`.

    The core practices
    ```
       PAIR PROGRAMMING     two developers, one keyboard - continuous
                            code review
       TDD                  failing test first, then code, then
                            refactor - RED -> GREEN -> REFACTOR
       CONTINUOUS INTEGRATION   build several times a day
       REFACTORING          improve structure without changing behaviour
       SIMPLE DESIGN        for the requirement in hand ; YAGNI
       COLLECTIVE OWNERSHIP anyone may change any code
       ON-SITE CUSTOMER     a representative sits WITH the team full time
       SMALL RELEASES       a working version every 1-2 weeks
       CODING STANDARDS     one agreed style
       SUSTAINABLE PACE     40-hour week, no systematic overtime
       PLANNING GAME        customer writes user stories and sets
                            priority ; developers estimate
    ```
    ![The Extreme Programming life cycle: user stories lead to a planning game and release planning, then short iterations of test-first development, pair programming, refactoring and continuous integration, ending in small frequent releases](images/xp-lifecycle.webp)

    *XP's loops are the shortest of all the agile methods — an iteration can be a single week, and integration happens many times a day. (Diagram: GeeksforGeeks, "Extreme Programming (XP)".)*

    - Strengths: very high code quality (TDD plus continuous review), defects found while cheap, a design that stays clean, a customer who gets what they actually want.
    - Weaknesses: pair programming looks expensive and needs compatible developers; needs an on-site customer, which many organisations cannot supply; little documentation; needs a co-located, disciplined team.
    - The practices are `a system, not a menu`: simple design is safe only because refactoring is constant, refactoring is safe only because TDD gives a regression suite. Adopting one or two in isolation usually gets the cost without the benefit.

45. **Define software engineering according to IEEE. What is SDLC? Describe any two SDLC.** *[ICT Ministry Assistant Programmer 2017 compact it 1242 (ET: N/A)]*

**What methodology would you use for software engineering?** *[BRiCM Assistant Maintenance Engineer; Date: 24 Feburary, 2025 Exam Taker: BRiCM; Exam Type: Written [bitbox it book 41]]*

Answer: Software engineering according to IEEE
    ```
       IEEE Standard 610.12-1990 defines software engineering as :

       "The application of a SYSTEMATIC, DISCIPLINED, QUANTIFIABLE
        approach to the development, operation and maintenance of
        software ; that is, the application of ENGINEERING to
        software."
    ```
    - The three words carry the definition: `systematic` — a defined process, not ad-hoc coding; `disciplined` — standards, reviews and documentation are followed; `quantifiable` — progress and quality are measured, not guessed. And note that it covers `operation and maintenance`, not development alone.

    What SDLC is
    - `SDLC` — the `Software Development Life Cycle` — is the structured process a software product follows from the first idea to final retirement, split into ordered phases so that cost, schedule and quality stay controllable.
    ```
       1. Planning and feasibility    5. Testing
       2. Requirement analysis        6. Deployment
       3. Design                      7. Maintenance
       4. Coding
    ```

    Two SDLC models described

    1. The Waterfall model
    ![The waterfall model: requirements, design, coding, testing, deployment and maintenance flowing downward with no return path](images/waterfall-model-gfg.webp)

    *The classic sequential model — simple to plan and to measure, but unable to absorb a change of mind. (Diagram: GeeksforGeeks, "Waterfall Model — Software Engineering".)*
    - A `linear sequential` model, proposed by Winston Royce in 1970. Each phase is completed and formally approved before the next begins, and the output of one phase is the input to the next. There is no formal route back.
    ```
       ADVANTAGES
         simple to understand and manage ; clear deliverables
         heavily documented - suits contracts and audits
         easy to estimate and price, since the scope is fixed
         works well when requirements are FIXED and understood

       DISADVANTAGES
         requirements must be FROZEN after analysis
         NO working software until very late
         change is extremely expensive - no way back
         risk surfaces only in testing, the costliest point
         poor for long projects, where the business changes
    ```

    2. The Agile model
    ![The Scrum cycle: the product backlog feeds a one to four week sprint that produces a working increment, which is reviewed and feeds back into the backlog](images/scrum-cycle-gfg.webp)

    *The same loop runs again and again until the product owner decides there is enough value to stop. (Diagram: GeeksforGeeks, "Scrum (software development)".)*
    - An `iterative and incremental` model set out in the Agile Manifesto of 2001. The product is built in short sprints, each producing working software, with the customer present throughout.
    ```
       FOUR VALUES
         Individuals and interactions over processes and tools
         Working software            over comprehensive documentation
         Customer collaboration      over contract negotiation
         Responding to change        over following a plan

       ADVANTAGES
         working software every 1-4 weeks
         requirements may change without wrecking the plan
         defects found early, where they are cheap
         the customer steers the product continuously

       DISADVANTAGES
         light documentation hurts long-term maintenance
         cost and scope cannot be fixed in advance - a problem for
           fixed-price tenders
         needs a committed customer and a skilled, co-located team
    ```

    - Other models worth naming in one line: `Spiral` adds explicit `risk analysis` to every loop, for large/costly/uncertain systems; the `V-model` pairs each development phase with its test level; `Prototype` builds a throwaway model first to settle unclear requirements.

46. **What is SDLC? Write down the Phases of SDLC?** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 317-318]]*


    Answer:

    What SDLC is
    - The **Software Development Life Cycle (SDLC)** is a structured framework that sets out the sequence of phases a software project passes through — from the first idea, through building and testing, to release and long-term support.
    - Each phase has a **defined input, a defined output and an exit criterion**, which is what makes cost, schedule and quality measurable instead of guessed.

    ![The six core phases of the software development life cycle: planning, requirement analysis, design, implementation, testing and deployment, each feeding into the next](images/sdlc-phases.webp)

    *Each phase takes the finished deliverable of the one before it as its own input, which is why a mistake caught late is so much more expensive to fix. (Diagram: GeeksforGeeks, "Software Development Life Cycle (SDLC)".)*

    The phases of SDLC

| # | Phase | What happens | Deliverable |
|---|---|---|---|
| 1 | **Planning and feasibility study** | define the scope, budget and business objectives; check technical, economic, legal, operational and schedule feasibility | feasibility report, project plan |
| 2 | **Requirement analysis** | elicit and document the functional and non-functional requirements from the stakeholders, and validate them | **SRS** |
| 3 | **System and architectural design** | high-level design (architecture, modules, database/ER schema) and low-level design (algorithms, interfaces, UI wireframes) | design document (HLD + LLD) |
| 4 | **Implementation / coding** | developers translate the design into working source code, following the coding standards; each module is unit-tested | source code, unit test results |
| 5 | **Testing** | integration, system and acceptance testing against the SRS; defects logged, fixed and re-tested | test reports, defect log |
| 6 | **Deployment** | release into the production environment, usually through a CI/CD pipeline; data migration, user training | the live system, user manuals |
| 7 | **Maintenance and support** | monitor in production; corrective, adaptive, perfective and preventive maintenance | patches, upgrades, new releases |

    Points to note
    - The four kinds of maintenance are worth naming: **corrective** (fix faults), **adaptive** (keep up with a new OS or law), **perfective** (improve features), **preventive** (restructure before trouble starts).
    - **Maintenance is the longest phase** and often costs more than all the earlier phases together.
    - The SDLC is the common skeleton; **Waterfall, Spiral, Incremental and Agile** are different routes through these same phases.

47. **(d) Compare Agile model and Waterfall model of software development. [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 337]]*


    Answer: Both are SDLC models, but they take opposite positions on one question: **can the requirements be fixed before work starts?** Waterfall assumes yes; Agile assumes no.

| Feature | Waterfall Model | Agile Model |
|---|---|---|
| **Approach** | linear and sequential — one pass through fixed phases | iterative and incremental — many short sprint cycles |
| **Requirements** | must be frozen up front; a change is costly and formally controlled | expected to change; change is welcomed even late in development |
| **Customer involvement** | only at the start (requirements) and the end (acceptance) | continuous — the customer reviews a working increment every sprint |
| **Delivery** | one single delivery at the very end | a working increment every 2–4 weeks |
| **Testing** | a separate phase, only after all coding is finished | continuous, inside every sprint |
| **Working software seen** | late | early and often |
| **Documentation** | heavy and formal; the contract rests on it | light; working software is preferred over documents |
| **Team structure** | hierarchical, specialised roles, a project manager directs | small, cross-functional, self-organising |
| **Risk of a late defect** | very high — a requirement error found in testing is extremely expensive | low — a problem is caught in the current iteration |
| **Progress measured by** | phases completed, documents signed off | working features delivered |
| **Cost and scope** | fixed scope; time and cost estimated against it | fixed time and cost; scope flexes |
| **Best when** | requirements are stable and well understood; regulated or safety-critical work | requirements are unclear or changing; the market moves fast |
| **Worst when** | the customer cannot specify everything in advance | the contract demands a fixed scope and full documentation up front |

    The underlying trade-off
    ```
    WATERFALL : plan everything -> build once -> deliver once
                predictable and auditable, but blind until the end

    AGILE     : plan a little -> build a little -> show it -> repeat
                adaptable and visible, but harder to fix a price in advance
    ```

    Points to note
    - Agile is not "no planning" and Waterfall is not "no feedback". The real difference is **how often** the plan is revised.
    - Most large organisations use a **hybrid**: a Waterfall-style contract and phase gates on the outside, with agile sprints inside each phase.
    - One-line answer: **Waterfall is one long pass with the scope fixed; Agile is many short loops with the scope flexible.**

   The comparison, drawn
   ![Agile development as a repeating cycle of short delivery iterations](images/agile-model-gfg.webp)

   *Compare them on five axes: **flexibility**, **delivery** (continuous vs one-time), **customer involvement**, **documentation**, and **when testing happens**. Those five cover almost every mark this question carries. (Diagram: GeeksforGeeks, "Agile Development Models".)*

48. **Which software development model is more suitable when a company has only a few months to complete a project: Agile or Waterfall? Justify your answer.** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 437]]*


    Answer: With only a few months to deliver, **Agile (Scrum) is the more suitable model**.

    Justification

    1. **Something usable is delivered early.** Agile builds the highest-priority features first, so a working **Minimum Viable Product (MVP)** exists after the first sprint or two. Waterfall produces no running software until the testing phase near the very end — which, on a few-month project, may be after the deadline.

    2. **A slip does not destroy the whole project.** In Waterfall the phases are a chain: a delay in design pushes coding, which pushes testing, which pushes release. In Agile each sprint is time-boxed, so a delay means **one sprint's scope is reduced**, not that the release date moves. The team can ship the most valuable subset on time.

    3. **Feedback arrives in weeks, not months.** A sprint review every two weeks lets the client correct the direction immediately. On a short project there is no time to discover at the end that the wrong thing was built — and in Waterfall that is exactly when it is discovered.

    4. **Testing happens alongside coding.** Defects are found and fixed within the sprint, so there is no large bug backlog waiting at the end. Waterfall concentrates all testing into one phase at the end, which is the phase that always overruns.

    5. **Scope can flex while the date stays fixed.** This is the decisive point. A fixed deadline needs a model where **scope is the variable**. Agile fixes time and cost and flexes scope; Waterfall fixes scope and flexes time and cost — the wrong way round for a deadline-driven project.

    6. **Priorities stay visible.** The product backlog is ordered by value, so if time runs out, what is missing is the least important work, not a randomly unfinished part.

    When Waterfall would still be the right answer
    - If the requirements are **completely fixed, fully documented and well understood**, the project is small, and the contract or regulator demands formal sign-off at each phase, Waterfall can be faster because it carries no sprint overhead and no re-planning.
    - Agile also needs a **customer who is available** throughout. If the client cannot give regular feedback, much of its advantage disappears.

    Points to note
    - The one-line reason: **with a fixed deadline you need a model where the scope can flex, and that is Agile.**
    - Say explicitly that Agile delivers an **MVP** early and that **testing runs inside each sprint** — those two points are what examiners look for.

   For a short deadline
   ![The agile model with its short, repeated iterations each delivering a usable increment](images/agile-model-gfg.webp)

   *With only a few months and shifting requirements, pick **Agile (Scrum)**: it delivers a usable increment each sprint, so even if the deadline arrives early you ship something working rather than a half-finished waterfall. The alternatives — RAD or the incremental model — share the same property. (Diagram: GeeksforGeeks, "Agile Development Models".)*

## Software Testing & Evaluation (42)

1. **Explain the difference between Unit Testing and Integration Testing.** [SO IT 25-07-2026]

Answer: Difference between unit testing and integration testing

   | Point | Unit testing | Integration testing |
   |---|---|---|
   | What is tested | `One module` or function alone | `Two or more modules working together` |
   | Purpose | Does this piece work `by itself`? | Do the pieces work `together`? |
   | Who does it | `Developers` | Developers or the testing team |
   | Testing type | `White box` — the code is visible | Black box or `grey box` |
   | Isolation | Dependencies replaced by `stubs` and `drivers` | Real modules are used |
   | Faults found | Logic errors, wrong calculation, bad boundary | `Interface` errors, wrong data format, mismatched parameters |
   | When | `First`, as soon as a module is coded | `After` unit testing passes |
   | Scope | Very small | Larger, and grows with each build |
   | Cost of a defect | Lowest | Higher |

   The stubs and drivers point
   ```
      A module rarely stands alone, so unit testing fakes its
      neighbours :

           DRIVER - a dummy CALLER that invokes the module and passes
                    test data. Needed to test a lower-level module.
           STUB   - a dummy CALLED module that returns a fixed value.
                    Needed to test an upper-level module.

           +--------+        +----------+        +-------+
           | DRIVER | -----> | MODULE   | -----> | STUB  |
           | (fake  |        | UNDER    |        |(fake  |
           | caller)|        | TEST     |        | callee)|
           +--------+        +----------+        +-------+
   ```

   Integration approaches: `big bang` (all at once — simple, but hard to isolate faults), `top-down` (needs stubs, finds control flaws early), `bottom-up` (needs drivers, low-level utilities proved first), `sandwich` (both directions, meeting in the middle).

   Example (banking app): `unit test` — `calculateInterest()` alone (principal 1000, rate 5, time 1 -> expect 50, plus boundary cases). `Integration test` — the same function called by `AccountModule` writing to `DatabaseModule`: does the amount arrive in the right format and currency field?

   - The reason both are needed: `every unit can pass its own tests and the system can still fail`. Unit tests prove each module is right alone; integration tests prove the assumptions modules make about each other are right — interface mismatches are the commonest defect in large systems, and unit testing cannot detect them by definition.

   The four levels of testing
   ![The levels of software testing stacked in order — unit testing, integration testing, system testing and acceptance testing — each covering a wider part of the system than the one below](images/testing-levels.webp)

   ***Unit testing** checks one function or class alone, with its neighbours replaced by stubs; it is written by the developer and runs in milliseconds. **Integration testing** checks that two or more already-working units talk to each other correctly — the defects it finds live in the interfaces, not inside the units. Unit first, integration second: there is no point testing a conversation between modules that do not work individually. (Diagram: GeeksforGeeks, "Levels of Software Testing".)*

2. **ফরম্যাটিভ মূল্যায়ন (Formative Evaluation) বলতে কী বুঝায়?** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) What formative evaluation is
   - `Formative evaluation` is assessment carried out `while` a product or a process is still being developed, so that its findings can be used to `improve` it. It is done `during` the work, not after it.
   ```
      FORMATIVE  : evaluation TO IMPROVE  - done DURING development
      SUMMATIVE  : evaluation TO JUDGE    - done AT THE END
   ```
   - The distinction in one line: `formative evaluation shapes; summative evaluation grades`.

   In software engineering
   ```
      FORMATIVE evaluation                SUMMATIVE evaluation
      -----------------------------       -----------------------------
      code review , walkthrough           final acceptance testing
      unit and integration testing        system testing against the SRS
      prototype user testing              a released-product audit
      sprint review , retrospective       post-project review
      usability testing on a mock-up      the final usability report
   ```
   - Examples: a `code review` finds defects while the code is still being written, so the author can fix them cheaply. A `sprint review` in Agile shows working software to the customer every two weeks precisely so the next sprint can be corrected. A `usability test on a paper prototype` changes the design before it is built.

   Characteristics
   ```
      PURPOSE    to improve, not to grade
      TIMING     ongoing, during development
      FEEDBACK   immediate and specific, so it can be acted on
      RESULT     changes to the product or the process
      RISK       low - problems are found while they are cheap
   ```

   Why it matters
   ```
      Cost of fixing a defect, by the phase where it is FOUND :

        Requirements   1        Testing        50
        Design         5        After release  100+
        Coding        10

      FORMATIVE evaluation acts at the LEFT of this table ;
      SUMMATIVE evaluation only confirms what is already built.
   ```
   - In education, from where the term comes, `formative` assessment is the class test or assignment used to guide teaching, while `summative` assessment is the final examination that awards the grade. The software-engineering meaning is the same idea applied to a product.
   - The practical conclusion: both are needed. Formative evaluation improves the work while change is still cheap; summative evaluation is what finally certifies that the product is fit to release.

3. **Explain Verification and Validation in Software Engineering. Discuss black-box testing and white-box testing with examples.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1426 (ET: E-Zone)]*

Answer: Verification and validation
   ```
      VERIFICATION : "Are we building the product RIGHT ?"
           Does the work product match its SPECIFICATION ?

      VALIDATION   : "Are we building the RIGHT product ?"
           Does the finished product meet the USER'S ACTUAL NEED ?
   ```

   | Point | Verification | Validation |
   |---|---|---|
   | Question asked | Building the product `right`? | Building the `right` product? |
   | Compared against | The `specification` — SRS, design | The `user's real need` |
   | When | `Throughout` development, at every phase | Mainly at the `end`, after the product runs |
   | Method | Reviews, walkthroughs, inspections, static analysis | Actual `testing` — the code is executed |
   | Code executed? | `No` — static | `Yes` — dynamic |
   | Who does it | The QA team and peers | The testing team and the `customer` |
   | Finds | Defects in documents and code structure | Defects in behaviour and fitness for purpose |
   | Cost of a defect found | Low | High |

   - Why both are needed: a product can pass verification completely and still fail validation. If the SRS captured the wrong requirement, the code will match the specification perfectly and still be useless. `Verification checks conformance; validation checks usefulness.`

   Black box testing
   - Tests the software `only through its inputs and outputs`, with no knowledge of the internal code, from the `SRS`. Techniques: `equivalence partitioning` (test one value per input class), `boundary value analysis` (test at the edges), `decision tables`, `state transition`, `error guessing`.
   - Example: a password field accepting 8-16 characters. Classes: `<8` (invalid), `8-16` (valid), `>16` (invalid); boundary values `7, 8, 9, 15, 16, 17`.

   White box testing
   - Tests with `full knowledge of the internal code`, by `developers`, designing cases to exercise statements, branches and paths. Coverage criteria: `statement`, `branch`, `path`, `condition`, `loop` (0/1/many iterations).
   - Example: `if (a>0 && b>0) x=1; else x=2;` — statement coverage needs 1 test (a=1,b=1); branch coverage needs 2 ((1,1) and (1,-1)).

   - `Black box` tests `what` the software does (from the SRS); `white box` tests `how` (from the code); `grey box` is in between. They are complements: white box cannot find a missing requirement (no code to cover); black box cannot find dead code.

   Verification against validation
   ![The V-model with the development phases descending on the left and the matching test levels ascending on the right, each test level verifying its paired development phase](images/v-model-gfg.webp)

   *The V-model is the clearest picture of the difference. Going **down** the left side is **verification** — "are we building the product right?", checking each document against the one before it by review and inspection, with no code running. Coming **up** the right side is **validation** — "are we building the right product?", running the software against real requirements. (Diagram: GeeksforGeeks, "SDLC V-Model".)*

   ![Black-box testing, where the tester supplies inputs and checks outputs without any view of the internal code](images/black-box-testing-gfg.webp)

   ***Black-box** testing checks behaviour only — the tester sees inputs and outputs, not the code, and designs cases from the requirements (equivalence partitioning, boundary value analysis). **White-box** testing uses knowledge of the code to exercise its paths, branches and conditions (statement, branch and path coverage). (Diagram: GeeksforGeeks, "Black Box Testing".)*

4. **Difference between Alpha tests, Beta test, gamma test in software development.** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 399 (ET: BUET)]*

Answer: Alpha, beta and gamma testing are the three stages of `acceptance testing`, in that order.

   | Point | Alpha testing | Beta testing | Gamma testing |
   |---|---|---|---|
   | Where | At the `developer's` site | At the `user's` own site | At the user's site |
   | Who tests | Internal staff, QA, sometimes selected users | `Real external users` | Real users |
   | Environment | Controlled, in a lab | `Real`, uncontrolled | Real |
   | Developer present? | `Yes`, watching | `No` | No |
   | Stage | `First` — before beta | After alpha | `Last` — just before release |
   | Testing type | White box + black box | `Black box` only | Black box only |
   | Purpose | Find defects before outsiders see it | Find defects in real use, gather feedback | Final check that the product is ready to ship |
   | Changes made | Many | Some | `None`, except critical fixes |
   | Also called | In-house acceptance testing | Field testing, pre-release testing | Release-candidate testing |

   - `Alpha testing` — at the developer's site, in a controlled lab, by internal QA (sometimes selected users), with developers watching; both white and black box techniques are used, typically in two cycles.
   - `Beta testing` — at the user's site, by real users, in the real environment, no developer present, black box only. This is where a product meets conditions developers cannot reproduce: slow networks, old browsers, unexpected data.
   - `Gamma testing` — the final stage, on the release candidate, confirming readiness to ship; only critical fixes are made. (Not standard ISTQB vocabulary — many books stop at alpha/beta.)

   The sequence
   ```
   System testing done
          |
       ALPHA  - at the developer's site, by the in-house QA team
          |     controlled environment, looks for major functional bugs
       BETA   - at the user's site, by real outside users
          |     real conditions, looks for usability and real-world problems
       GAMMA  - final release-candidate check, no new features added
          |
       RELEASE
   ```
   - The key contrast to state: `alpha testing is controlled and observed; beta testing is uncontrolled and unobserved`. That is exactly why both are needed — alpha finds the defects that careful testing reveals, and beta finds the ones only real users in real conditions can produce.

   Who tests, and where
   ![The alpha testing process, carried out by the developing organisation's own testers in a controlled in-house environment before release to customers](images/alpha-testing-process-gfg.webp)

   ***Alpha** — in-house, by the company's own testers, in a controlled environment, before release; both white and black box. **Beta** — outside, by real users in their own environment, on a near-final build; feedback comes back as reports. **Gamma** — the final check on a product already considered ready to ship, where only the essential requirements are verified and no new features are added. (Diagram: GeeksforGeeks, "Alpha Testing".)*

5. **What do you understand about software quality assurance (SQA)? While purchasing a software system for your company, as a SQA team leader what aspects will you look into for a quality software.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 330 (ET: BIBM)]*

Answer: What SQA is
   - `Software Quality Assurance (SQA)` is the set of planned and systematic activities that ensure a software product and the process that builds it meet the required standards. It is `process-oriented` and `preventive` — it aims to stop defects being introduced, not merely to find them afterwards.
   ```
      SQA  vs  QC  vs  TESTING

      SQA      PROCESS oriented , PREVENTIVE. Standards, audits,
               reviews, training, process improvement.
      QC       PRODUCT oriented , DETECTIVE. Inspects the finished
               work to find defects.
      TESTING  a SUBSET of QC - executing the software to find
               failures.
   ```
   - Its activities: define standards and procedures, review the SRS and the design, run audits, verify that the process is being followed, collect defect metrics, and drive process improvement (`CMMI`, `ISO 9001`, `Six Sigma`).

   What to look for when buying software, as SQA team leader
   1. `Functional fitness` — map every SRS requirement against the product's features and record gaps; demand a demo with `our own data`.
   2. `Reliability/availability` — failure rate, `MTBF`, recovery time, vendor's uptime record and references.
   3. `Performance/scalability` — response time under our load and at peak; ask for benchmarks and run a `load test`.
   4. `Security` — authentication, role-based authorisation, encryption, audit trail, certification — decisive for a bank.
   5. `Usability` — how fast an ordinary clerk learns it; screens, error messages, language support.
   6. `Maintainability/support` — defect-fix SLA, source-code escrow, upgrade frequency and cost.
   7. `Interoperability/portability` — integration with our core banking system/database, an API, platform fit.
   8. `Documentation and training` — user/admin manuals, API docs, a training plan.
   9. `Compliance` — Bangladesh Bank regulations, data-protection law, licence terms.
   10. `Vendor evaluation` — financial stability, support team size, process maturity (`CMMI`, `ISO 9001`).
   11. `Total cost of ownership` — not just licence price: implementation, migration, training, maintenance over 5 years.

   In practice: weight the requirements, score each candidate, run a `pilot with our own data`, check references, compare 5-year TCO, and read the contract (SLA, escrow, exit clause). The most common mistake is buying on `licence price and a vendor-prepared demonstration` — insist on a pilot with our own data and users before signing.

6. **Match the table:** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 396 (ET: BUET)]*

| Testing method | Topic |
|---|---|
| (i) Unit Testing | (a) the process where you test the smallest functional unit of code. |
| (ii) Integration Testing | (b) is a type of software testing in which the different units, modules or components of a software application are tested as a combined entity. |
| (iii) System Testing | (c) examines every component of an application to make sure that they work as a complete and unified whole. |
| (iv) Acceptance Testing | (d) software testing that evaluates whether a system meets its business and user requirements |
| (v) Performance Testing | (e) a testing measure that evaluates the speed, responsiveness and stability of a computer, network, software program or device under a workload. |
| (vi) Security Testing | (f) identifying and addressing security vulnerabilities in a software application. |
| (vii) Usability Testing | (g) a method of testing the functionality of a website, app, or other digital product by observing real users as they attempt to complete tasks on it. |

   Answer: The question is `incomplete` — the table to be matched was not captured, so the exact pairing cannot be given. The material such a question is normally set on is below, in the form a matching question uses.

   Testing terms and their definitions
   ```
      UNIT TESTING          test one module or function in isolation
      INTEGRATION TESTING   test two or more modules working together
      SYSTEM TESTING        test the complete product against the SRS
      ACCEPTANCE TESTING    the customer confirms business fitness
      REGRESSION TESTING    re-run old tests to prove a change broke
                            nothing
      SMOKE TESTING         a quick check that the build is stable
                            enough to test at all
      SANITY TESTING        a narrow check that one specific fix works
      ALPHA TESTING         at the developer's site, internal users
      BETA TESTING          at the user's site, real users
      STRESS TESTING        push beyond the limit until it breaks
      LOAD TESTING          behaviour under the expected load
      PERFORMANCE TESTING   speed and response time
      SECURITY TESTING      resistance to attack
      USABILITY TESTING     how easily users can use it
   ```

   Testing techniques
   ```
      BLACK BOX  test from inputs and outputs only ; from the SRS
      WHITE BOX  test with full knowledge of the code ; from the code
      GREY BOX   partial knowledge of the internals

      EQUIVALENCE PARTITIONING  divide input into classes, test one
                                value from each
      BOUNDARY VALUE ANALYSIS   test at and around the edges
      STATEMENT COVERAGE        every line executed once
      BRANCH COVERAGE           every if takes both paths
   ```

   SDLC phases and their outputs
   ```
      Planning            ->  project plan , feasibility report
      Requirement analysis->  SRS
      Design              ->  SDD , ER diagram , DFD , UML
      Coding              ->  source code
      Testing             ->  test reports
      Deployment          ->  the live system
      Maintenance         ->  updated versions
   ```

   SDLC models and their defining feature
   ```
      WATERFALL   linear sequential ; requirements frozen
      INCREMENTAL delivered in parts ; feedback after each release
      SPIRAL      RISK ANALYSIS in every loop
      PROTOTYPE   a model built first to clarify requirements
      V-MODEL     each development phase paired with its test level
      AGILE       short sprints ; the customer present throughout
   ```

   Verification and validation
   ```
      VERIFICATION  "building the product RIGHT ?"  - reviews , static
      VALIDATION    "building the RIGHT product ?"  - testing , dynamic
   ```
   - If the actual table is available, the method is the same in every case: read each item on the left, identify its `defining property`, and find the description on the right that names that property. Items that look similar — `smoke` against `sanity`, `load` against `stress`, `verification` against `validation` — are where matching questions place their traps, so those pairs are worth learning as pairs.

7. **Given scenario of software engineering (Unit test, Regression Test, Smoke Test, Integration testing, Load Testing). Write the name of the testing and whether it is functional? Non-functional or both.** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1456 (ET: BUET)]*

Answer: The five named tests, with their classification.

   | Test | What it does | Functional / non-functional |
   |---|---|---|
   | Unit test | Tests one module or function in isolation | `Functional` |
   | Regression test | Re-runs old tests after a change to prove nothing else broke | `Both` |
   | Smoke test | A quick check that the build is stable enough to test at all | `Functional` |
   | Integration test | Tests two or more modules working together | `Functional` |
   | Load test | Behaviour under the expected number of users or transactions | `Non-functional` |

   The reasoning
   ```
      FUNCTIONAL testing asks  : does it do the RIGHT THING ?
           It checks BEHAVIOUR against the requirements.

      NON-FUNCTIONAL testing asks : does it do it WELL ENOUGH ?
           It checks QUALITY ATTRIBUTES - speed, load, security,
           usability, reliability.
   ```
   ```
      UNIT TEST         checks that one function returns the correct
           result. Purely behavioural.        -> FUNCTIONAL

      SMOKE TEST        runs the few critical paths - can the
           application start, can a user log in, does the main screen
           open. It checks BEHAVIOUR, only shallowly.
                                              -> FUNCTIONAL
           Also called a "build verification test". If it fails, the
           build is REJECTED and no further testing is attempted.

      INTEGRATION TEST  checks that data passes correctly across the
           interface between modules. Behavioural.
                                              -> FUNCTIONAL

      LOAD TEST         checks RESPONSE TIME and THROUGHPUT with,
           say, 1000 concurrent users. It says nothing about whether
           the answers are correct - only whether the system keeps
           up.                                -> NON-FUNCTIONAL

      REGRESSION TEST   is not a KIND of test but a REASON for
           re-running tests. The suite re-run may contain functional
           tests (does the calculation still give the right answer)
           AND non-functional ones (is the response time still under
           2 seconds).                        -> BOTH
   ```

   Related distinctions worth keeping straight
   ```
      SMOKE vs SANITY
           SMOKE  - WIDE and SHALLOW. Does the whole build work at
                    all ? Run on EVERY new build.
           SANITY - NARROW and DEEP. Does this ONE fixed defect
                    actually work now ? Run after a small change.

      LOAD vs STRESS
           LOAD   - the EXPECTED load. Does it meet the target ?
           STRESS - BEYOND the limit, until it breaks. Does it fail
                    GRACEFULLY, and does it recover ?
           Both are NON-FUNCTIONAL.
   ```
   - The rule to apply to any test named in such a question: if it checks `what the system does`, it is functional; if it checks `how well the system does it`, it is non-functional. Regression is the exception, because it describes `when` tests are run rather than what they check.

   Matching the scenario to the level
   ![The levels of software testing — unit, integration, system, acceptance — with each level's scope](images/testing-levels.webp)

   *Quick mapping: one function → **unit**; two modules talking → **integration**; "did my change break anything else?" → **regression**; "is this build stable enough to test?" → **smoke**; "does it hold up under heavy traffic?" → **load**. (Diagram: GeeksforGeeks, "Levels of Software Testing".)*

8. **(ক) Software Quality Assurance বলতে কী বোঝায়? উহার Attribute গুলো আলোচনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 408 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) What Software Quality Assurance is
   - `Software Quality Assurance (SQA)` is the set of planned and systematic activities that ensure the software product and the process that builds it meet the required standards. It is `process-oriented` and `preventive` — its aim is to stop defects being introduced, not merely to find them later.
   ```
      SQA      PROCESS oriented , PREVENTIVE - standards, reviews,
               audits, training, process improvement.
      QC       PRODUCT oriented , DETECTIVE - inspects the finished
               work to find defects.
      TESTING  a SUBSET of QC - executing the software to find
               failures.
   ```
   - SQA activities: defining standards and procedures, reviewing the SRS and design, auditing that the process is followed, collecting defect metrics, and driving process improvement through `CMMI`, `ISO 9001` or `Six Sigma`.

   The quality attributes

   McCall's model groups eleven factors into three categories.
   ```
      PRODUCT OPERATION - how well it runs now
        CORRECTNESS   does it do exactly what the requirements say ?
        RELIABILITY   does it perform without failure, consistently ?
        EFFICIENCY    how much CPU, memory and storage does it need ?
        INTEGRITY     can it protect itself from unauthorised access ?
        USABILITY     how much effort does a user need to learn and
                      operate it ?

      PRODUCT REVISION - how easily it can be changed
        MAINTAINABILITY  how easily can a defect be located and fixed ?
        FLEXIBILITY      how easily can a new feature be added ?
        TESTABILITY      how easily can it be tested ?

      PRODUCT TRANSITION - how well it moves to a new environment
        PORTABILITY      can it be moved to another platform ?
        REUSABILITY      can its components be used in another system ?
        INTEROPERABILITY can it work with other systems ?
   ```

   The `ISO 9126` model, now superseded by `ISO 25010`, lists six characteristics:
   ```
      FUNCTIONALITY    does it provide the required functions,
                       accurately and securely ?
      RELIABILITY      maturity , fault tolerance , recoverability
      USABILITY        understandability , learnability , operability
      EFFICIENCY       time behaviour and resource use
      MAINTAINABILITY  analysability , changeability , stability ,
                       testability
      PORTABILITY      adaptability , installability , replaceability
   ```

   - The difference between the two models: `McCall` includes internal qualities that only developers see, while `ISO 9126` emphasises characteristics `visible to the user`. Both are used, and an examiner will accept either list.
   - The practical point: these attributes often `conflict`. Making a system faster (efficiency) may make it harder to read (maintainability); adding security checks (integrity) slows it down. Quality is therefore a matter of `deliberate trade-offs agreed with the customer`, not of maximising every attribute at once.

9. **6.5 Explain the difference between Unit Testing and Integration Testing.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

Answer: Difference between unit testing and integration testing

   | Point | Unit testing | Integration testing |
   |---|---|---|
   | What is tested | `One module` or function alone | `Two or more modules together` |
   | Question asked | Does this piece work `by itself`? | Do the pieces work `together`? |
   | Who does it | `Developers` | Developers or the testing team |
   | Technique | `White box` — the code is visible | Black box or `grey box` |
   | Isolation | Dependencies faked by `stubs` and `drivers` | Real modules are used |
   | Faults found | Logic errors, wrong calculations, bad boundaries | `Interface` errors, wrong data format, parameter mismatch |
   | When | `First`, as soon as a module is coded | `After` unit testing passes |
   | Cost of a defect | Lowest | Higher |

   Stubs and drivers
   ```
      A module rarely stands alone, so unit testing fakes its
      neighbours :

           DRIVER - a dummy CALLER that invokes the module with test
                    data. Needed to test a LOWER-level module.
           STUB   - a dummy CALLEE that returns a fixed value.
                    Needed to test an UPPER-level module.

           +--------+        +----------+        +--------+
           | DRIVER | -----> |  MODULE  | -----> |  STUB  |
           +--------+        |UNDER TEST|        +--------+
                             +----------+
   ```

   Integration approaches
   ```
      BIG BANG   everything combined at once. Simple, but when it
           fails nobody knows which interface caused it.
      TOP-DOWN   start at the top, add lower modules gradually.
           Needs STUBS. Control-flow flaws are found early.
      BOTTOM-UP  start at the lowest modules and build upward.
           Needs DRIVERS. Utilities proved first, design tested last.
      SANDWICH   both directions at once, meeting in the middle.
   ```

   Example
   ```
      Banking application.

      UNIT TEST        calculateInterest() alone :
                       principal 1000 , rate 5 , time 1 -> expect 50
                       plus rate = 0 , negative principal , boundaries.

      INTEGRATION TEST calculateInterest() called by AccountModule,
                       which writes to DatabaseModule. Does the amount
                       arrive with the right number of DECIMAL PLACES,
                       in the right CURRENCY field, in the right FORMAT?
   ```
   - The reason both are required: `every unit can pass its own tests and the system can still fail`. Unit tests prove each module is correct alone; integration tests prove the assumptions modules make about each other are correct. Interface mismatches are the commonest defect in large systems, and unit testing cannot detect them by definition.

   Where each level sits
   ![Unit, integration, system and acceptance testing drawn as widening levels of software testing](images/testing-levels.webp)

   ***Unit** — smallest piece, by the developer, white box, stubs and drivers. **Integration** — the connections between units, by developers or testers, grey box, done top-down, bottom-up, sandwich or big-bang. The scope grows at every level above them. (Diagram: GeeksforGeeks, "Levels of Software Testing".)*

10. **What is Software testing? Difference between Black box testing and White box testing.** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 507 (ET: N/A)]*

Answer: What software testing is
    - `Software testing` is the process of running a program with the intention of `finding defects` — proving that what the software actually does differs from what it should do. It also measures quality and gives the confidence needed to release.
    ```
       Two facts that define the discipline :

       1. Testing can show the PRESENCE of defects, never their
          ABSENCE  (Dijkstra).
       2. EXHAUSTIVE testing is IMPOSSIBLE. A program with 10 inputs of
          32 bits each has more input combinations than there are atoms
          in the observable universe.

       So testing is about choosing the FEW cases most likely to find
       defects - which is exactly what the techniques below do.
    ```

    Difference between black box and white box testing

    | Point | Black box testing | White box testing |
    |---|---|---|
    | Knowledge of code | `None` — the box is closed | `Full` — the source is read |
    | Based on | The `SRS` / requirements | The `code` structure |
    | Also called | Functional, behavioural, closed box | `Structural`, glass box, clear box |
    | Who does it | `Testers` | `Developers` |
    | Level applied | System, acceptance | `Unit`, integration |
    | Finds | Wrong or missing functionality | Logic errors, dead code, untested branches |
    | Cannot find | Untested internal paths, dead code | `Missing requirements` |
    | Programming knowledge | Not needed | `Required` |
    | Test design | Equivalence partitioning, boundary value analysis | Statement, branch, path coverage |

    Black box techniques
    ```
            input ---->  [ ??? ]  ----> output
                       the box is CLOSED

       EQUIVALENCE PARTITIONING  divide the input into classes that
            should behave alike ; test ONE value from each.
       BOUNDARY VALUE ANALYSIS   test at and around the edges, where
            most defects live.
       DECISION TABLE            all combinations of business rules.
       STATE TRANSITION          legal and illegal state changes.
       ERROR GUESSING            experience-based guesses.

       Example : a password field accepting 8 to 16 characters.
            CLASSES  : <8 invalid , 8-16 valid , >16 invalid
            BOUNDARY : 7 , 8 , 9 , 15 , 16 , 17
    ```

    White box techniques
    ```
       STATEMENT COVERAGE  every line executed at least once
       BRANCH COVERAGE     every if takes both the true and false path
       PATH COVERAGE       every route through the code
       CONDITION COVERAGE  every sub-condition evaluated both ways
       LOOP COVERAGE       0 iterations , 1 , and many

       Example :  if (a > 0 && b > 0)  x = 1;  else  x = 2;
            STATEMENT : 1 test  (a=1 , b=1)
            BRANCH    : 2 tests (1,1) and (1,-1)
    ```

    - Why both are needed, stated plainly: `white box testing cannot find a missing requirement` — if a required feature was never coded, there is no code to cover, so no amount of coverage will reveal its absence. `Black box testing cannot find dead code` or an untested branch. The two are complements, and `grey box` testing, with partial knowledge of the internals, sits between them and is used heavily in security work.

   Testing from outside and from inside
   ![Black-box testing: the tester feeds inputs to the system and checks the outputs without seeing the internal structure](images/black-box-testing-gfg.webp)

   ***Black box** — the internal code is invisible; cases come from the requirements; done by testers; finds missing or wrong functionality. **White box** — the code is visible; cases come from the control flow; done by developers; finds dead code, wrong logic and untested branches. **Grey box** sits between the two: partial knowledge of the internals, used mainly for integration and security testing. (Diagram: GeeksforGeeks, "Black Box Testing".)*

11. **Define test plan and Test case.** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 567 (ET: N/A)]*

Answer: Test plan
    - A `test plan` is the document that describes the `whole testing effort` for a project — its scope, approach, resources and schedule. It answers `what will be tested, how, by whom and when`. It is written before testing begins, usually by the test manager.
    ```
       IEEE 829 contents of a test plan :

         1. Test plan identifier
         2. Introduction and objectives
         3. Test items - what software and which version
         4. FEATURES TO BE TESTED
         5. FEATURES NOT TO BE TESTED , and why
         6. APPROACH - the strategy : levels, techniques, tools
         7. Item PASS / FAIL criteria
         8. SUSPENSION criteria and resumption requirements
         9. Test DELIVERABLES - cases, scripts, reports
        10. Testing TASKS
        11. ENVIRONMENT - hardware, software, data, network
        12. Responsibilities - who does what
        13. Staffing and TRAINING needs
        14. SCHEDULE and milestones
        15. RISKS and contingencies
        16. Approvals
    ```

    Test case
    - A `test case` is a single, specific check: one set of inputs, the steps to perform, and the `expected result`. It answers `exactly what to do and what should happen`.
    ```
       Fields of a test case :

         Test case ID          TC_LOGIN_002
         Module / feature      Login
         Test case title       Login with a wrong password
         PRECONDITION          The user account exists and is active
         TEST DATA             username : rahim
                               password : wrongpass123
         STEPS                 1. Open the login page
                               2. Enter the username
                               3. Enter the wrong password
                               4. Click Login
         EXPECTED RESULT       Error message "Invalid credentials" is
                               shown ; the user stays on the login page
         ACTUAL RESULT         (filled in during execution)
         STATUS                Pass / Fail
         Priority              High
         Written by / date
    ```

    The difference

    | Point | Test plan | Test case |
    |---|---|---|
    | Scope | The `whole project` | `One specific check` |
    | Level | Strategic — what and how | Operational — exact steps |
    | Written by | `Test manager` / lead | `Test engineer` |
    | Quantity | `One` per project | `Hundreds or thousands` |
    | Written when | Before testing starts | During test design |
    | Answers | Scope, approach, schedule, resources | Input, steps, `expected result` |
    ```
       ONE test plan  ->  many TEST SUITES  ->  many TEST CASES
    ```
    - The single most important field of a test case is the `expected result`, and it must be written `before` the test is run. A test case without a pre-stated expected result is not a test — the tester will simply accept whatever the software produces.
    - Related term: a `test scenario` is a broader statement of what to verify ("verify the login functionality"), from which several concrete `test cases` are derived — valid login, wrong password, blank field, locked account.

12. **(d) What is the main difference between black box and white box testing?** *[BARC Programmer 04.08.2023 compact it 598 (ET: N/A)], [Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 718 (ET: N/A)], [BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019 (ET: N/A)], [Teletalk Assistant Manager (IT) 2023 compact it 466 (ET: N/A)], [SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)]*

Answer: The main difference is `knowledge of the internal code`.
    ```
       BLACK BOX  the tester CANNOT see the code. Testing is done
            purely through INPUTS and OUTPUTS, working from the SRS.
            It asks : does it do the RIGHT THING ?

       WHITE BOX  the tester CAN see the code. Test cases are designed
            to exercise the program's statements, branches and paths.
            It asks : does it do it the RIGHT WAY ?
    ```

    | Point | Black box | White box |
    |---|---|---|
    | Knowledge of code | `None` | `Full` |
    | Based on | The `SRS` / requirements | The `source code` |
    | Also called | Functional, behavioural, closed box | `Structural`, glass box, clear box |
    | Who does it | `Testers` | `Developers` |
    | Applied at | System, acceptance testing | `Unit`, integration testing |
    | Programming skill | Not needed | `Required` |
    | Finds | Wrong or missing functionality | Logic errors, dead code, untested branches |
    | Cannot find | Untested paths, dead code | `Missing requirements` |
    | Test design | Equivalence partitioning, boundary values | Statement, branch, path coverage |

    Black box
    ```
            input ---->  [ ??? ]  ----> output
                       the box is CLOSED

       Techniques : equivalence partitioning , boundary value
            analysis , decision tables , state transition , error
            guessing.

       Example : a password field accepting 8 to 16 characters
            CLASSES  : < 8 invalid , 8-16 valid , > 16 invalid
            BOUNDARY : 7 , 8 , 9 , 15 , 16 , 17
    ```

    White box
    ```
       The tester READS the code :

            if (a > 0 && b > 0)  x = 1;
            else                 x = 2;

       STATEMENT coverage : 1 test  (a=1 , b=1)
       BRANCH    coverage : 2 tests (1,1) and (1,-1)
       CONDITION coverage : cases making a>0 both T and F, and b>0
                            both T and F
    ```
    - The point that decides most exam answers: `white box testing cannot detect a missing requirement`. A feature that was never coded has no code to cover, so 100 per cent coverage proves nothing about it. `Black box testing cannot detect dead code` or an untested branch. The two are complements, and `grey box` testing — partial knowledge of the internals — sits between them and is used heavily in security testing.

   The one-line difference
   ![A black-box test treating the program as a closed box with only inputs and outputs visible](images/black-box-testing-gfg.webp)

   *The main difference is **visibility of the code**. Black box tests *what* the software does; white box tests *how* it does it. Everything else — who performs it, where the cases come from, what defects it finds — follows from that one fact. (Diagram: GeeksforGeeks, "Black Box Testing".)*

13. **Verification and validation are two process areas at CMMI level 3. For both of these areas (a) provide a definition (b) a description of how you can fulfill these areas in your software testing activities.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 444 (ET: BIBM)]*

Answer: (a) Definitions

    Verification (VER)
    ```
       CMMI : "to ensure that selected WORK PRODUCTS meet their
               SPECIFIED REQUIREMENTS."

       In plain terms : "Are we building the product RIGHT ?"
       It compares the work product against its SPECIFICATION.
    ```

    Validation (VAL)
    ```
       CMMI : "to demonstrate that a product or product component
               FULFILS ITS INTENDED USE when placed in its INTENDED
               ENVIRONMENT."

       In plain terms : "Are we building the RIGHT product ?"
       It compares the product against the USER'S ACTUAL NEED.
    ```

    | Point | Verification | Validation |
    |---|---|---|
    | Question | Building the product `right`? | Building the `right` product? |
    | Compared with | The `specification` — SRS, design | The `user's real need` |
    | When | `Throughout` development | Mainly at the `end`, in the real environment |
    | Method | Reviews, walkthroughs, `peer reviews`, static analysis | Actual `execution` — testing, demonstration, pilot |
    | Code executed? | `No` — static | `Yes` — dynamic |
    | Performed by | Peers and the QA team | Testers and the `customer` |

    (b) How each is fulfilled in software testing activities

    Verification — the three CMMI specific goals
    ```
       SG 1  PREPARE FOR VERIFICATION
            - select the work products to verify : SRS , design
              document , source code , test cases themselves
            - establish the verification ENVIRONMENT
            - define the verification PROCEDURES and CRITERIA -
              checklists, entry and exit criteria

       SG 2  PERFORM PEER REVIEWS
            - prepare and schedule the reviews
            - conduct INSPECTIONS and WALKTHROUGHS of the SRS, design
              and code
            - record and ANALYSE the defect data - defect density,
              where defects originate, which review type finds most

       SG 3  VERIFY SELECTED WORK PRODUCTS
            - execute the procedures , record results
            - identify CORRECTIVE ACTION and track it to closure
    ```
    ```
       In practice, our verification activities are :

         REQUIREMENT REVIEW  - is the SRS complete, consistent,
              testable, unambiguous ?
         DESIGN REVIEW       - does the design cover every SRS item ?
         CODE REVIEW and STATIC ANALYSIS - does the code follow the
              design and the coding standards ?
         TRACEABILITY MATRIX - every requirement maps to a design
              element, to code, and to at least one test case.
         UNIT and INTEGRATION TESTING - the code behaves as the
              design specifies.
    ```

    Validation — the two CMMI specific goals
    ```
       SG 1  PREPARE FOR VALIDATION
            - select the products to validate and the METHODS -
              user acceptance testing, demonstration, pilot run
            - establish the validation ENVIRONMENT : it must
              RESEMBLE PRODUCTION - real data volumes, real network,
              real hardware
            - define the validation procedures and ACCEPTANCE
              CRITERIA, agreed with the customer

       SG 2  VALIDATE PRODUCT OR PRODUCT COMPONENTS
            - perform validation and ANALYSE the results
            - record issues and feed them back
    ```
    ```
       In practice, our validation activities are :

         USER ACCEPTANCE TESTING (UAT) - real users, real business
              scenarios, real data ; the customer signs off.
         ALPHA TESTING - at our site, with internal users watching.
         BETA TESTING  - at the customer's site, real environment, no
              developer present.
         PILOT RUN     - one branch or department goes live first.
         PROTOTYPE DEMONSTRATIONS during development, so mismatches
              are found before the whole product is built.
         NON-FUNCTIONAL validation - load, performance and security
              testing under production-like conditions.
    ```

    - Why both are needed, and why CMMI treats them as separate process areas: a product can pass `verification` completely and fail `validation`. If the SRS captured the wrong requirement, the code will match the specification perfectly and still be useless to the user. Verification checks `conformance`; validation checks `usefulness`. At CMMI maturity level 3 both must be defined, planned and measured — not left to whatever the testers happen to do.

   Where each sits
   ![The V-model pairing each development phase on the left with its corresponding test level on the right](images/v-model-gfg.webp)

   *The V-model makes the CMMI pairing visible: requirements ↔ acceptance testing, system design ↔ system testing, architectural design ↔ integration testing, module design ↔ unit testing. Each right-hand level validates the left-hand document opposite it. (Diagram: GeeksforGeeks, "SDLC V-Model".)*

14. **অথবা, (ক) Software testing কী? উহার গুরুত্ব আলোচনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 603 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) What software testing is
    - `Software testing` is the process of running a program with the intention of `finding defects` — proving that what the software actually does differs from what it should do. It also measures quality and provides the confidence needed to release.
    ```
       Two facts that define the discipline :

       1. Testing can show the PRESENCE of defects, never their
          ABSENCE (Dijkstra).
       2. EXHAUSTIVE testing is IMPOSSIBLE - the input space of even a
          small program is astronomically large.

       So testing is the art of choosing the FEW cases most likely to
       expose defects.
    ```

    Its importance

    1. Defects are cheapest to fix when found early
    ```
       Cost of fixing a defect, by the phase where it is FOUND :

         Requirements   1        Testing        50
         Design         5        After release  100+
         Coding        10

       Testing at every level, not only at the end, keeps the cost at
       the left of this table.
    ```

    2. It protects money and reputation
    - A defect in a banking system can post a wrong balance, duplicate a transaction or expose customer data. The financial and legal cost of one such failure dwarfs the entire testing budget.

    3. It protects safety
    - In medical, aviation and industrial control software, an untested path can cost lives. This is why such systems are tested to `branch` or even `path` coverage, not merely to statement coverage.

    4. It verifies that the requirements are actually met
    - `Acceptance testing` is the customer's formal confirmation that the product does what the contract said. Without it there is no objective basis for accepting delivery.

    5. It gives confidence to release
    - A passing regression suite is the evidence on which a release decision is made. Without it, every release is a guess.

    6. It enables change
    - With an automated test suite, a developer can `refactor` freely, because a broken assumption shows up in minutes. Without one, every change is risky, and the system ossifies.

    7. It improves the product and the process
    - Defect data shows `where` defects arise — which module, which phase, which type — and that feeds process improvement. This is one of the main inputs to `SQA`.

    8. It is required for compliance
    - Standards such as `ISO 9001`, `CMMI` and banking regulations require documented testing with recorded results.

    The levels at which it is done
    ```
       UNIT         each module alone         by developers
       INTEGRATION  modules working together  by developers
       SYSTEM       the whole product vs SRS  by the QA team
       ACCEPTANCE   business fitness          by the CUSTOMER
    ```
    - The conclusion to state plainly: testing does not `create` quality — quality comes from good requirements, good design and good coding. Testing `measures` quality and prevents defective work from reaching the user. That is why `SQA` (preventive, process-oriented) and `testing` (detective, product-oriented) are both needed, and neither replaces the other.

   টেস্টিং-এর বিস্তার
   ![The main categories of software testing, functional and non-functional, with their sub-types](images/testing-types-gfg.webp)

   *Software testing হলো সফটওয়্যার চালিয়ে বা পরীক্ষা করে যাচাই করা যে তা চাহিদা অনুযায়ী কাজ করছে এবং ত্রুটিমুক্ত। গুরুত্ব — ত্রুটি আগে ধরা পড়লে সারাতে খরচ কম, ব্যবহারকারীর আস্থা বাড়ে, নিরাপত্তা ও মান নিশ্চিত হয়, এবং রক্ষণাবেক্ষণ সহজ হয়। (Diagram: GeeksforGeeks, "Types of Software Testing".)*

15. **অথবা, (ক) Black-box এবং White-box testing এর মধ্যে পার্থক্যগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 621 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Differences between black-box and white-box testing

    | Point | Black box testing | White box testing |
    |---|---|---|
    | Knowledge of code | `None` — the box is closed | `Full` — the source is read |
    | Based on | The `SRS` / requirements | The `code` structure |
    | Also called | Functional, behavioural, closed box | `Structural`, glass box, clear box |
    | Who does it | `Testers` | `Developers` |
    | Applied at | System and acceptance testing | `Unit` and integration testing |
    | Programming skill | Not needed | `Required` |
    | Finds | Wrong or missing functionality | Logic errors, dead code, untested branches |
    | Cannot find | Untested internal paths, dead code | `Missing requirements` |
    | Test design | Equivalence partitioning, boundary values | Statement, branch, path coverage |
    | Time to design | Less | More — the code must be studied |
    | Automation | UI and API test tools | Coverage tools and unit-test frameworks |

    Black box
    ```
            input ---->  [ ??? ]  ----> output
                       the box is CLOSED

       TECHNIQUES
         EQUIVALENCE PARTITIONING  divide input into classes that
              behave alike ; test ONE value from each
         BOUNDARY VALUE ANALYSIS   test at and around the edges
         DECISION TABLE            all combinations of business rules
         STATE TRANSITION          legal and illegal state changes
         ERROR GUESSING            experience-based

       Example : a password field accepting 8 to 16 characters
            CLASSES  : < 8 invalid , 8-16 valid , > 16 invalid
            BOUNDARY : 7 , 8 , 9 , 15 , 16 , 17
    ```

    White box
    ```
       The tester READS the code and designs cases to cover it :

            if (a > 0 && b > 0)  x = 1;
            else                 x = 2;

       STATEMENT coverage : 1 test  (a=1 , b=1)
       BRANCH    coverage : 2 tests (1,1) and (1,-1)
       CONDITION coverage : cases making a>0 both T and F, and b>0
                            both T and F

       COVERAGE CRITERIA
         STATEMENT  every line executed once
         BRANCH     every if takes both paths
         PATH       every route through the code
         LOOP       0 iterations , 1 , and many
    ```

    - The point that settles most answers: `white box testing cannot detect a missing requirement`, because a feature that was never coded has no code to cover — 100 per cent coverage proves nothing about it. `Black box testing cannot detect dead code` or an untested branch. They are complements, not alternatives, and `grey box` testing — with partial knowledge of the internals — sits between them and is used heavily in security testing.

   দুই ধরনের টেস্টিং
   ![Black-box testing, where inputs go in and outputs are checked with no view of the code inside](images/black-box-testing-gfg.webp)

   ***Black-box** — ভেতরের কোড দেখা যায় না, requirement থেকে টেস্ট কেস তৈরি হয়, টেস্টার করেন, functional ত্রুটি ধরা পড়ে। **White-box** — কোড দেখে টেস্ট কেস তৈরি হয়, ডেভেলপার করেন, logic ও branch-এর ত্রুটি ধরা পড়ে, এবং coverage মাপা যায়। (Diagram: GeeksforGeeks, "Black Box Testing".)*

16. **What is software testing? Discuss effective and exhaustive testing.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 637 (ET: N/A)]*

Answer: What software testing is
    - `Software testing` is the process of running a program with the intention of `finding defects` — proving that what the software actually does differs from what it should do. It also measures quality and gives the confidence needed to release.
    ```
       Dijkstra's principle :
       "Testing can show the PRESENCE of defects, but never their
        ABSENCE."
    ```

    Exhaustive testing
    - `Exhaustive testing` means testing `every possible input and every possible path` through the program. It would prove the program correct — and it is `impossible` in practice.
    ```
       WHY IT IS IMPOSSIBLE

       Input space :
            a single 32-bit integer input has 2^32 = 4,294,967,296
            possible values.
            TWO such inputs give 2^64 = 1.8 * 10^19 combinations.
            At a million tests per second, that takes over
            500,000 YEARS.

       Path space :
            a loop that may run 1 to 20 times, containing a 5-way
            branch, has about 5^20 = 10^14 paths.
            At 1 ms per path : about 3,170 YEARS.

       And even exhaustive INPUT testing would not cover every
       internal STATE, timing and concurrency combination.
    ```
    - The consequence: testing must always be a `sample`. The entire craft lies in choosing the sample that is most likely to find defects.

    Effective testing
    - `Effective testing` means finding the `most defects with the fewest test cases`, by choosing cases intelligently rather than exhaustively.
    ```
       HOW EFFECTIVENESS IS ACHIEVED

       EQUIVALENCE PARTITIONING
            Inputs that should behave the same are grouped ; ONE value
            from each class is tested. Testing 5 and 6 adds nothing if
            both fall in the same class.

       BOUNDARY VALUE ANALYSIS
            Most defects live at the EDGES - off-by-one errors, wrong
            <= versus <. For a valid range 1 to 100, test
            0 , 1 , 2 , 99 , 100 , 101.

       RISK-BASED PRIORITY
            Test the modules that are most COMPLEX, most CHANGED, most
            USED, or most COSTLY to fail. In a bank, the interest
            calculation is tested harder than the help screen.

       DEFECT CLUSTERING (the PARETO principle)
            About 80 per cent of defects are found in about 20 per
            cent of the modules. Concentrate effort there.

       CODE COVERAGE as a check
            Measure statement and branch coverage to find what has NOT
            been exercised - but note that coverage is a MINIMUM, not
            a proof of correctness.

       REGRESSION AUTOMATION
            Automate the repeated checks so human effort goes into
            designing NEW tests rather than re-running old ones.
    ```

    Comparison
    ```
       +---------------+---------------------+---------------------+
       |               | EXHAUSTIVE          | EFFECTIVE           |
       +---------------+---------------------+---------------------+
       | Coverage      | every input, every  | selected classes    |
       |               | path               | and boundaries      |
       | Test cases    | astronomically many | manageable          |
       | Time and cost | infinite            | affordable          |
       | Feasible ?    | NO                  | YES                 |
       | Result        | proof of            | high confidence,    |
       |               | correctness         | not proof           |
       +---------------+---------------------+---------------------+
    ```
    - The conclusion to state: since exhaustive testing is impossible, the aim is never "test everything" but "`test the right things`". `Equivalence partitioning` reduces the number of cases; `boundary value analysis` chooses the ones most likely to fail; and `risk-based prioritisation` decides where to spend the remaining effort.

   What can and cannot be tested
   ![The categories of software testing, functional and non-functional, and their sub-types](images/testing-types-gfg.webp)

   ***Exhaustive testing** means running every possible input and path — and it is impossible in practice: even a program with two 32-bit integer inputs has about 1.8 × 10¹⁹ combinations. **Effective testing** accepts that and spends the limited time where defects are most likely: boundaries, equivalence classes, risky modules, and paths the users actually take. (Diagram: GeeksforGeeks, "Types of Software Testing".)*

17. **How alpha testing is performed in software development?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 670 (ET: N/A)]*

Answer: What alpha testing is
    - `Alpha testing` is the first stage of `acceptance testing`. It is carried out at the `developer's own site`, in a controlled environment, by internal staff and sometimes by selected customers, with the developers `present and watching`.

    How it is performed
    ```
       1. ENTRY CRITERIA
            System testing is complete, the build is stable, and the
            product is FEATURE COMPLETE. A smoke test passes.

       2. PLAN THE ALPHA TEST
            Decide the scope, the environment, the participants and
            the exit criteria. Prepare REAL BUSINESS SCENARIOS, not
            just isolated function checks.

       3. SET UP THE ENVIRONMENT
            Configure a test environment at the developer's site that
            resembles production - similar hardware, similar data
            volumes, realistic test data.

       4. SELECT THE TESTERS
            The internal QA team, plus people from other departments
            who did NOT build the product, and sometimes a few
            friendly customers invited in.

       5. EXECUTE IN TWO CYCLES - the usual practice
            CYCLE 1 : the in-house QA team runs the full scenarios,
                 using BOTH white box and black box techniques,
                 because the code is available to them.
            Defects are logged, prioritised and FIXED.
            CYCLE 2 : after the fixes, the product is tested again,
                 this time with more emphasis on business users
                 exercising it as they actually would.

       6. LOG AND TRIAGE DEFECTS
            Every defect is recorded with severity and priority. The
            DEVELOPERS ARE PRESENT, so many are diagnosed and fixed
            immediately - this is the main advantage of alpha testing.

       7. NON-FUNCTIONAL CHECKS
            Performance, load, security and usability are exercised
            under production-like conditions.

       8. EXIT CRITERIA
            No open critical or high-severity defects ; all planned
            scenarios executed ; the product is judged fit to expose
            to outside users.

       9. SIGN OFF and move to BETA testing.
    ```

    ![The alpha testing process: the build enters alpha after system testing, an internal QA cycle finds and fixes defects, a second cycle is run with business users, and the build exits alpha only when the exit criteria are met](images/alpha-testing-process-gfg.webp)

    *Alpha testing normally runs in two cycles — first the QA team, then internal business users — and the product moves to beta only after the alpha exit criteria are met. (Diagram: GeeksforGeeks, "Alpha Testing — Software Testing".)*

    Alpha against beta
    ```
       ALPHA                          BETA
       -----------------------        -----------------------
       at the DEVELOPER'S site        at the USER'S site
       internal staff and invited     REAL external users
            customers
       CONTROLLED environment         REAL, uncontrolled
       developers PRESENT             developers ABSENT
       white box + black box          black box only
       many defects fixed on the      feedback collected and fixed
            spot                           in a later release
    ```
    - What alpha testing is `for`: to catch the defects that would embarrass the organisation if an outsider found them, while fixing is still cheap and the developers are on hand. What it `cannot` do is reproduce the conditions of real use — slow networks, unusual data, users behaving unexpectedly. That is exactly why `beta testing` follows it.

18. **(b) Explain block box testing and white box testing.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 692 (ET: N/A)]*

Answer: Black box testing
    - `Black box testing` examines the software `only through its inputs and outputs`, with no knowledge of the internal code. The tester works from the `SRS` and asks whether the system does the right thing.
    ```
            input ---->  [ ??? ]  ----> output
                       the box is CLOSED

       Also called FUNCTIONAL , BEHAVIOURAL or CLOSED BOX testing.
       Done by TESTERS , at SYSTEM and ACCEPTANCE level.
       No programming knowledge is needed.
    ```
    ```
       TECHNIQUES

       EQUIVALENCE PARTITIONING
            Divide the input into classes that should behave alike,
            and test ONE value from each. Testing 5 and 6 adds nothing
            if both fall in the same class.

       BOUNDARY VALUE ANALYSIS
            Test at and around the edges, where off-by-one errors and
            wrong < versus <= live.

       DECISION TABLE   all combinations of business rules
       STATE TRANSITION legal and illegal state changes
       ERROR GUESSING   experience-based cases : empty input, zero,
                        a very long string, special characters
    ```
    ```
       Example : a field accepting an age between 18 and 60

         CLASSES  : < 18 invalid , 18-60 valid , > 60 invalid ,
                    non-numeric invalid
         BOUNDARY : 17 , 18 , 19 , 59 , 60 , 61
    ```
    - Strength: it finds `wrong or missing functionality`, and it tests the product the way a user experiences it. Weakness: it cannot tell which parts of the code were never exercised, so `dead code` and untested branches go unnoticed.

    White box testing
    - `White box testing` tests with `full knowledge of the internal code and logic`. The tester reads the source and designs cases to exercise its statements, branches and paths. It is done by `developers`, at `unit` and `integration` level. Also called `structural`, `glass box` or `clear box` testing.
    ```
       COVERAGE CRITERIA

         STATEMENT  every line executed at least once
         BRANCH     every if takes both the true and false path
         PATH       every route through the code
         CONDITION  every sub-condition evaluated both ways
         LOOP       0 iterations , 1 iteration , many
    ```
    ```
       Example :  if (a > 0 && b > 0)  x = 1;  else  x = 2;

         STATEMENT coverage : 1 test  (a=1 , b=1)
         BRANCH    coverage : 2 tests (1,1) and (1,-1)
         CONDITION coverage : cases making a>0 both T and F, and
                              b>0 both T and F
    ```
    - Strength: it finds `logic errors`, dead code, wrong loop boundaries and untested branches, and it can be measured objectively by a coverage tool. Weakness: it `cannot find a missing requirement` — a feature that was never coded has no code to cover, so 100 per cent coverage proves nothing about it.

    Comparison

    | Point | Black box | White box |
    |---|---|---|
    | Knowledge of code | `None` | `Full` |
    | Based on | `SRS` | `Source code` |
    | Done by | Testers | `Developers` |
    | Level | System, acceptance | `Unit`, integration |
    | Finds | Missing or wrong function | Logic errors, dead code |
    | Cannot find | Untested paths | `Missing requirements` |

    - They are complements, not alternatives. `Grey box` testing, with partial knowledge of the internals, sits between them and is used heavily in security testing.

   Both, drawn
   ![Black-box testing with the internal structure hidden, inputs supplied and outputs verified](images/black-box-testing-gfg.webp)

   *Black box techniques: equivalence partitioning, boundary value analysis, decision tables, state transition testing. White box techniques: statement coverage, branch coverage, path coverage, condition coverage. (Diagram: GeeksforGeeks, "Black Box Testing".)*

19. **(a) Explain software validation, Verification and Modularity.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 696 (ET: N/A)]*

Answer: Verification
    ```
       "Are we building the product RIGHT ?"

       Verification checks that a WORK PRODUCT matches its
       SPECIFICATION. It is STATIC - the code need not be executed.

       Methods : reviews , walkthroughs , inspections , peer review ,
                 static analysis , desk checking.
       Applied  : at EVERY phase - the SRS is verified against the
                 user's stated needs, the design against the SRS, the
                 code against the design.
       Done by  : peers and the QA team.
       Finds    : defects in documents and code structure, at the
                 LOWEST cost.
    ```

    Validation
    ```
       "Are we building the RIGHT product ?"

       Validation checks that the finished product meets the USER'S
       ACTUAL NEED, in the real environment. It is DYNAMIC - the code
       is EXECUTED.

       Methods : black box testing , system testing , user acceptance
                 testing , alpha and beta testing , pilot runs.
       Applied  : mainly at the END, once the product runs.
       Done by  : the testing team and the CUSTOMER.
       Finds    : defects in behaviour and in fitness for purpose.
    ```

    | Point | Verification | Validation |
    |---|---|---|
    | Question | Building the product `right`? | Building the `right` product? |
    | Compared with | The `specification` | The `user's real need` |
    | Code executed? | `No` — static | `Yes` — dynamic |
    | When | Throughout development | At the end |
    | By whom | Peers, QA | Testers, `customer` |

    - Why both are needed: a product can pass verification completely and still fail validation. If the SRS captured the wrong requirement, the code matches the specification perfectly and is still useless. `Verification checks conformance; validation checks usefulness.`

    Modularity
    - `Modularity` is the design principle of dividing a system into `separate, independent modules`, each with a single well-defined job and a clear interface. Each can be developed, tested and changed on its own.
    ```
                      +---------------------+
                      |   Banking System    |
                      +---------------------+
                         /       |        \
                +--------+  +---------+  +----------+
                |Account |  |Transact-|  | Report   |
                |Module  |  |ion Mod. |  | Module   |
                +--------+  +---------+  +----------+

       Each module hides its internal working and exposes only an
       INTERFACE. Another module needs to know WHAT it does, not HOW.
    ```

    The two measures of good modularity
    ```
       COHESION - HIGH is good
            How closely the things INSIDE one module belong together.
            A module that only validates a PIN has high cohesion. A
            "utility" module that validates PINs, prints reports and
            sends email has LOW cohesion.

       COUPLING - LOW is good
            How much one module depends on another. Modules that talk
            only through a small, well-defined interface are loosely
            coupled ; modules that share global variables are tightly
            coupled.

       THE RULE : HIGH COHESION , LOW COUPLING.
    ```

    Why modularity matters
    - `Maintainability` — a change stays inside one module instead of rippling through the system.
    - `Testability` — each module can be unit tested alone, with stubs and drivers standing in for its neighbours.
    - `Parallel development` — different people can build different modules at the same time.
    - `Reusability` — a well-defined module can be used in another system.
    - `Comprehensibility` — a person can understand one module without holding the whole system in mind.

    - How the three connect: `modularity` makes `verification` practical, because a small module can actually be reviewed and unit tested. And `validation` remains necessary however good the modules are, because correct modules assembled to the wrong specification still give the wrong product.

   The V-model answer
   ![The V-model showing verification activities down the left arm and validation activities up the right arm](images/v-model-gfg.webp)

   ***Verification** — static checks that each stage's output matches its input document: reviews, walkthroughs, inspections. **Validation** — dynamic checks that the finished software does what the user actually needs: unit, integration, system and acceptance testing. **Modularity** — dividing the system into independent modules with high cohesion and low coupling, so each can be built, tested and changed on its own. (Diagram: GeeksforGeeks, "SDLC V-Model".)*

20. **(b) Explain the diference between black-box and White-box testing.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 696 (ET: N/A)]*

Answer: Difference between black-box and white-box testing

    | Point | Black box testing | White box testing |
    |---|---|---|
    | Knowledge of code | `None` — the box is closed | `Full` — the source is read |
    | Based on | The `SRS` / requirements | The `code` structure |
    | Also called | Functional, behavioural, closed box | `Structural`, glass box, clear box |
    | Who does it | `Testers` | `Developers` |
    | Applied at | System, acceptance testing | `Unit`, integration testing |
    | Programming skill | Not needed | `Required` |
    | Finds | Wrong or missing functionality | Logic errors, dead code, untested branches |
    | Cannot find | Untested internal paths, dead code | `Missing requirements` |
    | Test design | Equivalence partitioning, boundary values | Statement, branch, path coverage |
    | Effort to design | Lower | Higher — the code must be studied |
    | Basis of "done" | All requirements exercised | A `coverage` percentage |

    Black box
    ```
            input ---->  [ ??? ]  ----> output
                       the box is CLOSED

       TECHNIQUES
         EQUIVALENCE PARTITIONING - divide the input into classes
              that behave alike ; test ONE value from each
         BOUNDARY VALUE ANALYSIS  - test at and around the edges
         DECISION TABLE   - all combinations of business rules
         STATE TRANSITION - legal and illegal state changes
         ERROR GUESSING   - experience-based cases

       Example : a field accepting an age between 18 and 60
         CLASSES  : < 18 invalid , 18-60 valid , > 60 invalid
         BOUNDARY : 17 , 18 , 19 , 59 , 60 , 61
    ```

    White box
    ```
       The tester READS the code :

            if (a > 0 && b > 0)  x = 1;
            else                 x = 2;

       STATEMENT coverage : 1 test  (a=1 , b=1)
       BRANCH    coverage : 2 tests (1,1) and (1,-1)
       CONDITION coverage : cases making a>0 both T and F, and
                            b>0 both T and F

       COVERAGE CRITERIA
         STATEMENT  every line executed once
         BRANCH     every if takes both paths
         PATH       every route through the code
         LOOP       0 iterations , 1 iteration , many
    ```

    - The decisive point: `white box testing cannot detect a missing requirement`, because a feature that was never coded has no code to cover — even 100 per cent coverage proves nothing about it. `Black box testing cannot detect dead code` or an untested branch. The two are complements; `grey box` testing, with partial knowledge of the internals, sits between them and is used heavily in security testing.

   The difference in one picture
   ![A program tested as a black box: only its inputs and outputs are visible to the tester](images/black-box-testing-gfg.webp)

   *Remember the pairing: black box ↔ requirements ↔ tester ↔ behaviour; white box ↔ code ↔ developer ↔ structure. (Diagram: GeeksforGeeks, "Black Box Testing".)*

21. **Software testing কত প্রকার ও কী কী? Testing এর ক্ষেত্রে Boundary Value Analysis (BVA) এবং Equivalence Partitioning কীভাবে কাজ করে?** *[Software Assistant Programmer 13.10.2022 compact it 708 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Types of software testing

    By technique
    ```
       BLACK BOX  - no knowledge of the code ; tested through inputs
                    and outputs, from the SRS
       WHITE BOX  - full knowledge of the code ; statements, branches
                    and paths are exercised
       GREY BOX   - partial knowledge ; used heavily in security work
    ```

    By level
    ```
       UNIT         one module alone            by developers
       INTEGRATION  modules working together    by developers
       SYSTEM       the whole product vs SRS    by the QA team
       ACCEPTANCE   business fitness            by the CUSTOMER
                    (alpha , beta)
    ```

    By execution
    ```
       STATIC   - the code is NOT run : reviews, walkthroughs,
                  inspections, static analysis
       DYNAMIC  - the code IS run : all the levels above
    ```

    By purpose
    ```
       FUNCTIONAL      does it do the RIGHT THING ?
            smoke , sanity , regression , unit , integration , system ,
            acceptance

       NON-FUNCTIONAL  does it do it WELL ENOUGH ?
            performance , LOAD (expected load) , STRESS (beyond the
            limit) , security , usability , compatibility ,
            reliability , recovery , scalability

       MAINTENANCE
            regression testing after a change ; confirmation testing
            that a specific fix works
    ```

    By method
    ```
       MANUAL     - a human executes the cases
       AUTOMATED  - a tool executes them ; essential for regression
    ```

    Boundary Value Analysis
    - `Boundary Value Analysis (BVA)` tests at and just around the `edges` of an input range, because that is where most defects live — off-by-one errors, and `<` written where `<=` was meant.
    ```
       For a valid range  MIN  to  MAX , test :

            MIN - 1     just below      (invalid)
            MIN         the boundary    (valid)
            MIN + 1     just inside     (valid)
            MAX - 1     just inside     (valid)
            MAX         the boundary    (valid)
            MAX + 1     just above      (invalid)
    ```
    ```
       Example : a field accepting an age of 18 to 60

            17  18  19  ............  59  60  61
             ^   ^   ^                 ^   ^   ^
          invalid valid              valid   invalid

       6 test cases replace 44 - and they are the 6 most likely to
       fail.
    ```

    Equivalence Partitioning
    - `Equivalence Partitioning` divides the input into `classes whose members should all behave the same way`, and tests only `one value` from each class. If one member of a class works, the others are assumed to work too.
    ```
       Example : the same age field, 18 to 60

            CLASS 1 : age < 18          INVALID   -> test 10
            CLASS 2 : 18 <= age <= 60   VALID     -> test 35
            CLASS 3 : age > 60          INVALID   -> test 75
            CLASS 4 : non-numeric       INVALID   -> test "abc"
            CLASS 5 : empty             INVALID   -> test ""

       5 test cases instead of thousands.
    ```

    How they work together
    ```
       EQUIVALENCE PARTITIONING reduces the NUMBER of cases by
            grouping inputs that behave alike.
       BOUNDARY VALUE ANALYSIS chooses WHICH values to take - the
            ones at the edges of those classes, where defects
            concentrate.

       Used together they give small, high-yield test suites :

            Classes  : <18 , 18-60 , >60
            Boundaries : 17 , 18 , 19 , 59 , 60 , 61
            Plus one typical value from the middle : 35
    ```
    - The reason both exist: `exhaustive testing is impossible`, so the whole craft is choosing a small sample most likely to expose defects. Equivalence partitioning cuts the sample size; boundary value analysis makes the remaining cases the most productive ones.

   কত প্রকার টেস্টিং
   ![The types of software testing, divided into functional and non-functional testing with their sub-types](images/testing-types-gfg.webp)

   *বড় ভাগ দুটি — **Functional** (unit, integration, system, acceptance, regression, smoke) এবং **Non-functional** (performance, load, stress, usability, security, compatibility)। **BVA** সীমানার ঠিক আগে, ঠিক পরে ও সীমানার উপরের মানগুলো পরীক্ষা করে; **Equivalence Partitioning** ইনপুটকে এমন শ্রেণিতে ভাগ করে যেখানে একটি মান পাস করলে বাকিগুলোও করবে — দুটি একসঙ্গে ব্যবহার করলে কম টেস্ট কেসে বেশি ত্রুটি ধরা পড়ে। (Diagram: GeeksforGeeks, "Types of Software Testing".)*

22. **(খ) Quality Control কাকে বলে? Quality review process কীভাবে কাজ করে?** *[Software Assistant Programmer 13.10.2022 compact it 710 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) What Quality Control is
    - `Quality Control (QC)` is the set of activities that `inspect and test the finished work product` to find defects and confirm that it meets the required standards. It is `product-oriented` and `detective` — it finds defects that already exist.
    ```
       SQA      PROCESS oriented , PREVENTIVE
                standards, audits, training, process improvement.
                Aim : stop defects being INTRODUCED.

       QC       PRODUCT oriented , DETECTIVE
                inspection, review, testing of the work product.
                Aim : FIND defects that are already there.

       TESTING  a SUBSET of QC - executing the software to find
                failures.
    ```
    - QC activities: code review and inspection, walkthroughs, all levels of testing (unit, integration, system, acceptance), defect logging and tracking, and checking documents against standards.

    How the quality review process works
    ```
    1. PLANNING        pick the document, choose the reviewers, set the entry criteria
            |
    2. PREPARATION     each reviewer reads the document alone and lists defects
            |
    3. REVIEW MEETING  the team walks the document, the recorder logs every defect
            |          (defects are only LOGGED here, never fixed here)
    4. REWORK          the author fixes every logged defect
            |
    5. FOLLOW-UP       the moderator checks every fix
            |
        exit criteria met?  --- no ---> back to step 2
            |
           yes -> document approved
    ```
    ```
       1. PLANNING
            Choose the work product - SRS , design document , code ,
            test cases. Appoint the roles :
                 MODERATOR - runs the review, keeps it on track
                 AUTHOR    - wrote the work product ; does NOT defend it
                 REVIEWERS - the peers who examine it
                 SCRIBE    - records every defect found
            Fix the entry criteria, the checklist and the schedule.

       2. KICK-OFF
            Distribute the document and the checklist ; explain the
            objectives.

       3. INDIVIDUAL PREPARATION
            Each reviewer studies the document ALONE and lists the
            defects found. THIS IS WHERE MOST DEFECTS ARE ACTUALLY
            FOUND - not in the meeting.

       4. REVIEW MEETING
            The findings are pooled, discussed and logged.
            THE GOLDEN RULE : the meeting FINDS defects, it does NOT
            FIX them, and it examines the PRODUCT, never the PERSON.
            A meeting that drifts into solving problems, or into
            criticising the author, has failed.

       5. REWORK
            The AUTHOR corrects the defects.

       6. FOLLOW-UP
            The moderator verifies that every logged defect has been
            addressed. If the exit criteria are not met, the review is
            repeated.
    ```

    Types of review
    ```
       INFORMAL REVIEW  a colleague reads it. Cheap, undocumented.
       WALKTHROUGH      the AUTHOR leads and explains the document to
                        the reviewers. Good for education and for
                        getting a shared understanding.
       TECHNICAL REVIEW peers with technical expertise assess it,
                        often for a design decision.
       INSPECTION       the MOST FORMAL. A trained moderator, defined
                        roles, entry and exit criteria, checklists and
                        METRICS. It finds the most defects, and is the
                        most expensive.
    ```

    Why reviews matter
    ```
       Cost of fixing a defect, by the phase where it is FOUND :

         Requirements   1        Testing        50
         Design         5        After release  100+
         Coding        10

       A review of the SRS acts at the FAR LEFT of this table. This is
       why reviewing a requirements document is the single most
       cost-effective quality activity available.
    ```
    - The metrics collected from reviews — defects found per page, defects per hour of preparation, and where in the life cycle each defect originated — feed back into `SQA` and drive process improvement. That is the link between `QC` (finding this defect) and `SQA` (stopping the next one).

23. **What is black box testing? Consider a program which computes the square root of an input integer between 0 and 5000. Determine the equivalence class test cases. Determine the test cases using boundary value analysis also.** *[Petrobangla Assistant Manager (IT) 16.09.2022 compact it 713 (ET: BUET)]*

Answer: What black box testing is
    - `Black box testing` examines the software `only through its inputs and outputs`, with no knowledge of the internal code. The tester works from the `SRS` and asks whether the system does the right thing.
    ```
            input ---->  [ ??? ]  ----> output
                       the box is CLOSED

       Also called FUNCTIONAL , BEHAVIOURAL or CLOSED BOX testing.
       Done by TESTERS ; no programming knowledge needed.
       Techniques : equivalence partitioning , boundary value
            analysis , decision tables , state transition , error
            guessing.
    ```

    The program
    ```
       Computes the SQUARE ROOT of an input INTEGER between 0 and 5000.

            VALID input range :  0 <= n <= 5000
    ```

    Equivalence class test cases
    ```
       The input is divided into classes whose members should all
       behave the same way. ONE value is tested from each class.

       +-------+---------------------------+----------+-------------+
       | Class | Description               | Valid?   | Test value  |
       +-------+---------------------------+----------+-------------+
       |  EC1  | n < 0                     | INVALID  |   -25       |
       |  EC2  | 0 <= n <= 5000            | VALID    |  2500       |
       |  EC3  | n > 5000                  | INVALID  |  6000       |
       |  EC4  | non-integer (real number) | INVALID  |    12.7     |
       |  EC5  | non-numeric / character   | INVALID  |  "abc"      |
       |  EC6  | empty input               | INVALID  |   ""        |
       +-------+---------------------------+----------+-------------+
    ```
    ```
       EXPECTED RESULTS

         n = -25   -> error : "input must not be negative"
         n = 2500  -> 50           (sqrt of 2500)
         n = 6000  -> error : "input must not exceed 5000"
         n = 12.7  -> error : "input must be an integer"
         n = "abc" -> error : "input must be numeric"
         n = ""    -> error : "input required"

       6 test cases replace 5001 valid inputs plus every invalid one.
    ```

    Boundary value test cases
    ```
       Test at and just around the edges of the valid range, because
       that is where off-by-one errors and wrong < versus <= live.

       Valid range : MIN = 0 , MAX = 5000

       +--------+---------------+----------+---------------------+
       | Value  | Position      | Valid?   | Expected result     |
       +--------+---------------+----------+---------------------+
       |   -1   | MIN - 1       | INVALID  | error message       |
       |    0   | MIN           | VALID    | 0                   |
       |    1   | MIN + 1       | VALID    | 1                   |
       | 2500   | typical value | VALID    | 50                  |
       | 4999   | MAX - 1       | VALID    | 70.7036...          |
       | 5000   | MAX           | VALID    | 70.7107...          |
       | 5001   | MAX + 1       | INVALID  | error message       |
       +--------+---------------+----------+---------------------+
    ```
    ```
       VERIFICATION of the expected values :

            sqrt(0)    = 0
            sqrt(1)    = 1
            sqrt(2500) = 50            since 50 * 50 = 2500
            sqrt(4999) = 70.70360...
            sqrt(5000) = 70.71068...   since 70.71068^2 = 5000.0
    ```

    The two together
    ```
       EQUIVALENCE PARTITIONING reduces the NUMBER of cases by
            grouping inputs that behave alike.
       BOUNDARY VALUE ANALYSIS chooses WHICH values to use - the ones
            at the edges, where defects concentrate.

       COMBINED MINIMUM SUITE :
            -1 , 0 , 1 , 2500 , 4999 , 5000 , 5001 , 12.7 , "abc" , ""
            -> 10 test cases for a program with 5001 valid inputs.
    ```
    - The defect these cases are hunting: a programmer who wrote `if (n < 5000)` instead of `if (n <= 5000)`. The value `5000` — and only that value — exposes it. That single example is the whole argument for boundary value analysis.

24. **Definition of Gray-box testing and Unit testing.** *[EGCB Assistant Engineer (CSE) 2022 compact it 715 (ET: BUET)]*

Answer: Grey-box testing
    - `Grey-box testing` is testing with `partial knowledge` of the internal structure. The tester knows the architecture, the database schema and the interfaces, but not the full source code. It sits between black box and white box.
    ```
       BLACK BOX : sees NOTHING inside      - tests from the SRS
       GREY BOX  : sees SOME of the inside  - architecture, database
                   schema, API contracts
       WHITE BOX : sees EVERYTHING          - tests from the code
    ```
    ```
       Example : testing a web login.

         BLACK BOX - type a wrong password , check the error message.
         GREY BOX  - knowing the users table has a "failed_attempts"
                     column, type a wrong password THREE times, then
                     CHECK THE DATABASE that the counter incremented
                     and the account locked.
         WHITE BOX - read the authentication function and design cases
                     to cover every branch in it.
    ```
    - Where it is used: `integration testing`, `API testing`, `database testing`, `web application testing` and above all `security testing` — a penetration tester who has been given the architecture but not the source is doing grey-box work.
    - Advantages: it combines the user's viewpoint with enough inside knowledge to design far sharper cases, and it verifies effects the user cannot see, such as database state. Disadvantage: with only partial visibility, full path coverage is impossible, so some internal paths still go untested.

    Unit testing
    - `Unit testing` tests the `smallest testable piece` of software — one function, method or class — `in isolation`, to prove it works by itself.
    ```
       Who   : the DEVELOPER who wrote it
       When  : as soon as the unit is coded, BEFORE integration
       Type  : WHITE BOX - the code is visible
       Aim   : find logic errors, wrong calculations and bad boundary
               handling at the cheapest possible point
    ```
    ```
       A unit rarely stands alone, so its neighbours are FAKED :

            DRIVER - a dummy CALLER that invokes the unit with test
                     data. Needed to test a LOWER-level unit.
            STUB   - a dummy CALLEE returning a fixed value. Needed to
                     test an UPPER-level unit.

            +--------+        +----------+        +--------+
            | DRIVER | -----> |   UNIT   | -----> |  STUB  |
            +--------+        |UNDER TEST|        +--------+
                              +----------+
    ```
    ```
       Example : calculateInterest(principal, rate, time)

            (1000 , 5 , 1)  -> expect 50
            (1000 , 0 , 1)  -> expect 0          zero rate
            (0 , 5 , 1)     -> expect 0          zero principal
            (-1000 , 5 , 1) -> expect an error   negative principal
    ```
    - Frameworks: `JUnit` for Java, `NUnit` for .NET, `pytest` for Python, `Google Test` for C++. These make the tests automatic, so the whole suite is re-run on every build as a `regression` check.
    - Why it matters most: a defect found in unit testing costs about a tenth of what the same defect costs in system testing, and a hundredth of what it costs after release. A maintained unit-test suite is also what makes `refactoring` safe — without it, developers stop improving the code and the system ossifies.

   The level this belongs to
   ![The four levels of software testing from unit through integration and system to acceptance](images/testing-levels.webp)

   ***Grey-box testing** mixes the two views: the tester knows some of the internal structure — the database schema, the API contract — but tests through the external interface. It is the natural fit for integration and security testing. **Unit testing** sits at the bottom level: one module, in isolation, by the developer who wrote it. (Diagram: GeeksforGeeks, "Levels of Software Testing".)*

25. **Integration testing of pharmaceutical automation software?** *[BIWTA; Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)]*

Answer: What integration testing is
    - `Integration testing` checks that two or more modules `work together correctly` after each has passed its own unit tests. It finds `interface` defects — wrong data format, mismatched parameters, wrong units, bad timing — which unit testing cannot detect by definition.

    Pharmaceutical automation software — what the modules are
    ```
       +----------------+   +------------------+   +----------------+
       | Recipe / Batch |-->| Process Control  |-->|  PLC / Device  |
       | Management     |   | (weighing,mixing)|   |  Interface     |
       +----------------+   +------------------+   +----------------+
               |                     |                     |
               v                     v                     v
       +----------------+   +------------------+   +----------------+
       | Inventory      |   | Quality Control  |   | Audit Trail /  |
       | Management     |   | (QC) Module      |   | Reporting      |
       +----------------+   +------------------+   +----------------+
    ```

    The integration test cases that matter
    ```
       1. RECIPE -> PROCESS CONTROL
            Does a recipe of 250.00 mg per tablet reach the control
            module as 250.00 mg and NOT 250 g or 0.25 g ?
            UNIT MISMATCH is the classic interface defect, and in a
            pharmaceutical plant it is a patient-safety defect.

       2. PROCESS CONTROL -> PLC / DEVICE
            Is the mixing time, temperature and speed transmitted
            correctly ? Does the device ACKNOWLEDGE ? What happens if
            the acknowledgement never arrives ?

       3. SENSOR -> CONTROL MODULE
            Are temperature and weight readings received at the right
            frequency, with the right precision and the right sign ?
            Does an out-of-range reading raise an ALARM and stop the
            batch ?

       4. PROCESS -> INVENTORY
            Is raw material deducted exactly ONCE per batch ? A double
            deduction or a missed one corrupts stock records.

       5. QC MODULE -> BATCH RELEASE
            A batch that FAILS quality control must be BLOCKED from
            release. Test the negative path explicitly.

       6. ALL MODULES -> AUDIT TRAIL
            Every action must be logged with user, timestamp and old
            and new values. This is a REGULATORY requirement, not a
            convenience.

       7. ERROR AND RECOVERY PATHS
            Power failure mid-batch , network loss to the PLC ,
            database unavailable. Does the system fail SAFE - stop the
            equipment, preserve the batch record, and recover to a
            consistent state ?
    ```

    The approach
    ```
       BOTTOM-UP is usually chosen for plant automation :

            Test device drivers and the PLC interface FIRST, with
            DRIVERS standing in for the callers, because these are the
            components that touch real equipment and carry the
            greatest risk.
            Then integrate the control layer, then the management
            layer.

       Alternatives :
         TOP-DOWN  - start at recipe management, use STUBS for the
              devices. Finds control-flow flaws early.
         SANDWICH  - both at once ; used on large systems.
         BIG BANG  - unsuitable here : when it fails, nobody can tell
              which interface caused it, and the cost of a wrong
              command reaching real equipment is unacceptable.

       SIMULATORS are essential - the PLC and the equipment are
       replaced by a simulator so that a wrong command cannot damage
       machinery or waste material during testing.
    ```

    The regulatory dimension
    ```
       Pharmaceutical software falls under GxP and 21 CFR Part 11.
       Integration testing must therefore be part of a documented
       VALIDATION exercise :

            IQ - Installation Qualification : installed correctly
            OQ - Operational Qualification  : operates per
                 specification, in the intended range
            PQ - Performance Qualification  : performs consistently in
                 actual production

       Every test case, its expected result, its actual result and
       its approval must be RECORDED and RETAINED. An undocumented
       test does not exist as far as an auditor is concerned.
    ```
    - The point that distinguishes this domain: in ordinary business software an integration defect produces a wrong report; here it can produce a wrong `dose`. So the test design concentrates on `units of measurement`, `alarm and interlock paths`, `audit trail completeness` and `safe failure`, and every one of those is tested with negative cases, not merely happy paths.

   The level being asked about
   ![Unit, integration, system and acceptance testing shown as successive levels](images/testing-levels.webp)

   *In pharmaceutical automation the integration points are exactly where the risk lives — the dosing module talking to the sensor driver, the batch record writing to the database, the label printer receiving the right batch number. Integration testing exercises those interfaces with both valid and invalid data, and in a regulated domain each run must be documented for audit. (Diagram: GeeksforGeeks, "Levels of Software Testing".)*

26. **(ক) Software এর \alpha-version ও \beta-version কি?** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 767 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Alpha version
    - The `alpha version` is the first reasonably complete build of the software, tested `inside the developer's own organisation`. It is feature-complete but still contains many known defects.
    ```
       Where    : at the DEVELOPER'S site , controlled environment
       Who      : internal QA staff, other departments, sometimes a
                  few invited customers
       Present  : the DEVELOPERS watch and fix defects on the spot
       Testing  : BOTH white box and black box, since the code is
                  available
       State    : unstable ; crashes and missing pieces are expected
       Purpose  : catch the defects that would embarrass the company
                  if an outsider found them
    ```

    Beta version
    - The `beta version` is the near-final build released to a limited number of `real users outside the organisation`, who use it in their own environment and report problems back.
    ```
       Where    : at the USER'S site , the REAL environment
       Who      : REAL external users - a public or closed beta
       Present  : NO developer is present
       Testing  : BLACK BOX only - users cannot see the code
       State    : fairly stable ; most major defects already fixed
       Purpose  : find the defects that only real conditions produce,
                  and gather feedback before general release
    ```

    Comparison

    | Point | Alpha version | Beta version |
    |---|---|---|
    | Where tested | `Developer's` site | `User's` own site |
    | Who tests | Internal staff, invited customers | `Real external users` |
    | Environment | Controlled, lab-like | `Real`, uncontrolled |
    | Developer present | `Yes` | `No` |
    | Stability | Unstable, many defects | Fairly stable |
    | Testing type | White box + black box | `Black box` only |
    | Order | `First` | After alpha |
    | Defect fixing | Immediate, on the spot | Collected, fixed in a later build |
    | Also called | In-house acceptance testing | Field testing, pre-release |

    The sequence
    ```
    System testing finished
            |
    ALPHA version  - internal: developers, QA and in-house staff
            |        at the developer's site, controlled environment
      fix the defects found
            |
    BETA version   - external: a selected group of real users
            |        at their own sites, real data and real conditions
      fix and finalise
            |
    FINAL RELEASE
    ```
    - The essential contrast: `alpha testing is controlled and observed; beta testing is uncontrolled and unobserved`. That is exactly why both are needed. Alpha finds what careful testing reveals; beta finds what only real users on real networks with real data can produce — slow connections, old browsers, unexpected input, and people using the product in ways nobody anticipated.
    - Some organisations add a `gamma version` — a final release-candidate check in which no new features are added and only critical defects are fixed.

   দুই সংস্করণের অর্থ
   ![In-house alpha testing performed before the software goes out for beta testing](images/alpha-testing-process-gfg.webp)

   ***Alpha-version** — প্রতিষ্ঠানের ভেতরে নিজেদের টেস্টারদের দিয়ে পরীক্ষিত প্রাথমিক সংস্করণ; অনেক ত্রুটি থাকতে পারে। **Beta-version** — প্রায়-চূড়ান্ত সংস্করণ, সীমিত সংখ্যক প্রকৃত ব্যবহারকারীর কাছে পাঠানো হয় যাতে বাস্তব পরিবেশে অবশিষ্ট ত্রুটি ধরা পড়ে। (Diagram: GeeksforGeeks, "Alpha Testing".)*

27. **(গ) Unit testing, Integration testing এবং Beta testing বলতে কি বুঝায়?** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 768 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Unit testing
    - `Unit testing` tests the `smallest testable piece` of software — one function, method or class — `in isolation`, to prove it works on its own.
    ```
       Who   : the DEVELOPER who wrote it
       When  : as soon as the unit is coded, BEFORE integration
       Type  : WHITE BOX - the code is visible
       Aim   : find logic errors, wrong calculations and bad boundary
               handling at the cheapest possible point
    ```
    ```
       Neighbours are FAKED so the unit stands alone :
            DRIVER - a dummy CALLER that invokes the unit
            STUB   - a dummy CALLEE returning a fixed value

       Example : calculateInterest(principal, rate, time)
            (1000 , 5 , 1)  -> expect 50
            (1000 , 0 , 1)  -> expect 0
            (-1000 , 5 , 1) -> expect an error
    ```
    - Frameworks: `JUnit`, `NUnit`, `pytest`, `Google Test`. Automated unit tests become the `regression suite` re-run on every build.

    Integration testing
    - `Integration testing` checks that two or more modules `work together correctly` after each has passed its own unit tests. It finds `interface` defects — wrong data format, mismatched parameters, wrong units — which unit testing cannot detect by definition.
    ```
       APPROACHES
         BIG BANG   everything at once. Simple, but a failure gives no
              clue which interface caused it.
         TOP-DOWN   start at the top module, add lower ones ; needs
              STUBS. Control-flow flaws found early.
         BOTTOM-UP  start at the lowest modules ; needs DRIVERS.
              Utilities proved first.
         SANDWICH   both directions at once, meeting in the middle.
    ```
    ```
       Example : calculateInterest() is called by AccountModule, which
       writes to DatabaseModule. Does the amount arrive with the right
       number of DECIMAL PLACES, in the right CURRENCY field, in the
       right FORMAT ?
    ```

    Beta testing
    - `Beta testing` is the second stage of acceptance testing. A near-final build is given to a limited number of `real users outside the organisation`, who use it in their `own environment` with `no developer present` and report problems back.
    ```
       Where   : at the USER'S site , the REAL environment
       Who     : REAL external users - a public or closed beta
       Type    : BLACK BOX only - users cannot see the code
       Purpose : find the defects that only real conditions produce -
                 slow networks, old browsers, unusual data, and users
                 behaving in ways nobody anticipated
       Follows : ALPHA testing, which is done at the developer's site
                 with the developers watching
    ```

    Where they sit in the sequence
    ![The four levels of software testing shown as a stack: unit testing of one module, integration testing of modules together, system testing of the whole product against the SRS, and acceptance testing by the customer](images/testing-levels.webp)

    *Testing moves from the smallest piece to the whole product and finally to the customer's own judgement. A defect is cheapest to fix at the level where it is introduced. (Diagram: GeeksforGeeks, "Levels of Software Testing".)*
    - The reason all three are needed: unit testing proves each module is right `alone`; integration testing proves the assumptions modules make about `each other` are right; and beta testing proves the finished product survives `the real world`, which no controlled test environment can reproduce.

28. **(i) Black Box testing and White Box testing এর মধ্যে পার্থক্য লিখুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 784 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) Difference between Black Box testing and White Box testing

    | Point | Black box testing | White box testing |
    |---|---|---|
    | Knowledge of code | `None` — the box is closed | `Full` — the source is read |
    | Based on | The `SRS` / requirements | The `code` structure |
    | Also called | Functional, behavioural, closed box | `Structural`, glass box, clear box |
    | Who does it | `Testers` | `Developers` |
    | Applied at | System, acceptance testing | `Unit`, integration testing |
    | Programming skill | Not needed | `Required` |
    | Finds | Wrong or missing functionality | Logic errors, dead code, untested branches |
    | Cannot find | Untested internal paths, dead code | `Missing requirements` |
    | Test design | Equivalence partitioning, boundary values | Statement, branch, path coverage |
    | Design effort | Lower | Higher — the code must be studied |
    | "Done" measured by | All requirements exercised | A `coverage` percentage |

    Black box
    ```
            input ---->  [ ??? ]  ----> output
                       the box is CLOSED

       TECHNIQUES
         EQUIVALENCE PARTITIONING - group inputs that behave alike ;
              test ONE value from each class
         BOUNDARY VALUE ANALYSIS  - test at and around the edges
         DECISION TABLE   - all combinations of business rules
         STATE TRANSITION - legal and illegal state changes
         ERROR GUESSING   - experience-based cases

       Example : a field accepting an age of 18 to 60
            CLASSES  : < 18 invalid , 18-60 valid , > 60 invalid
            BOUNDARY : 17 , 18 , 19 , 59 , 60 , 61
    ```

    White box
    ```
       The tester READS the code :

            if (a > 0 && b > 0)  x = 1;
            else                 x = 2;

       STATEMENT coverage : 1 test  (a=1 , b=1)
       BRANCH    coverage : 2 tests (1,1) and (1,-1)
       CONDITION coverage : cases making a>0 both T and F, and
                            b>0 both T and F

       COVERAGE CRITERIA
         STATEMENT  every line executed once
         BRANCH     every if takes both paths
         PATH       every route through the code
         LOOP       0 iterations , 1 , and many
    ```

    - The decisive point: `white box testing cannot detect a missing requirement` — a feature never coded has no code to cover, so even 100 per cent coverage says nothing about it. `Black box testing cannot detect dead code` or an unexercised branch. They are complements; `grey box` testing, with partial knowledge of the internals, sits between them and is used heavily in security testing.

   পার্থক্যটি এক নজরে
   ![Black-box testing, where the program's internals are hidden and only input and output matter](images/black-box-testing-gfg.webp)

   *মূল পার্থক্য — **কোড দেখা যায় কি না**। Black box আচরণ পরীক্ষা করে, White box গঠন পরীক্ষা করে। বাকি সব পার্থক্য এই একটি কারণ থেকেই আসে। (Diagram: GeeksforGeeks, "Black Box Testing".)*

29. **(a) Distinguish between black box and white box testing. Give examples of both type of testing** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 804 (ET: N/A)]*

Answer: Distinction between black box and white box testing

    | Point | Black box testing | White box testing |
    |---|---|---|
    | Knowledge of code | `None` | `Full` |
    | Based on | The `SRS` / requirements | The `source code` |
    | Also called | Functional, behavioural, closed box | `Structural`, glass box, clear box |
    | Who does it | `Testers` | `Developers` |
    | Applied at | System, acceptance | `Unit`, integration |
    | Programming skill | Not needed | `Required` |
    | Finds | Wrong or missing functionality | Logic errors, dead code, untested branches |
    | Cannot find | Untested paths, dead code | `Missing requirements` |
    | Basis of "done" | All requirements exercised | A `coverage` percentage |

    Examples of black box testing
    ```
       1. LOGIN FORM
            Enter a valid username and password  -> expect the home
                 page.
            Enter a valid username and a wrong password -> expect
                 "Invalid credentials".
            Leave both blank -> expect "Field required".
            The tester never looks at the authentication code.

       2. AGE FIELD accepting 18 to 60 - EQUIVALENCE PARTITIONING
            CLASS 1 : age < 18        invalid  -> test 10
            CLASS 2 : 18 to 60        valid    -> test 35
            CLASS 3 : age > 60        invalid  -> test 75
            CLASS 4 : non-numeric     invalid  -> test "abc"

       3. THE SAME FIELD - BOUNDARY VALUE ANALYSIS
            17 , 18 , 19 , 59 , 60 , 61
            The value 18 exposes  if (age > 18)  written where
            if (age >= 18)  was meant.

       4. ATM WITHDRAWAL
            Withdraw 500 from a balance of 1000 -> expect success,
                 balance 500.
            Withdraw 2000 from 1000 -> expect "Insufficient balance".
            Withdraw 0 , withdraw a negative amount , withdraw an
                 amount that is not a multiple of 500.
    ```

    Examples of white box testing
    ```
       1. STATEMENT AND BRANCH COVERAGE

            int grade(int m) {
                if (m >= 80)      return 1;   // A
                else if (m >= 60) return 2;   // B
                else              return 3;   // C
            }

            STATEMENT coverage needs 3 tests : m = 90 , 70 , 40
            BRANCH    coverage needs the same 3 - every if takes both
                 its true and false path across those cases.

       2. CONDITION COVERAGE

            if (a > 0 && b > 0)  x = 1;  else  x = 2;

            Cases must make  a > 0  both TRUE and FALSE, and
                             b > 0  both TRUE and FALSE :
                 (1 , 1)   (1 , -1)   (-1 , 1)

       3. LOOP COVERAGE

            for (i = 0; i < n; i++)  sum += a[i];

            Test n = 0 (loop never runs) , n = 1 (runs once) ,
                 n = 100 (runs many times).
            n = 0 is the case that exposes an uninitialised sum.

       4. DEAD CODE DETECTION
            A coverage tool reports that the else branch of a
            particular if was NEVER executed by any test - either the
            test suite is incomplete, or that branch is unreachable
            and should be deleted.
    ```

    - Why both are required: white box testing `cannot find a missing requirement`, because a feature that was never coded has no code to cover. Black box testing `cannot find dead code` or an untested branch. `Grey box` testing sits between them — partial knowledge of the architecture and database, used heavily in security and API testing.

   The distinction, with examples
   ![The black-box view of a program: inputs in, outputs checked, internals invisible](images/black-box-testing-gfg.webp)

   *Black box example: entering an invalid email in a signup form and checking the error message. White box example: writing unit tests that force every branch of a discount-calculation function to execute at least once. (Diagram: GeeksforGeeks, "Black Box Testing".)*

30. **Software development এ Black Box Testing বলতে কি বুঝায়?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 866 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) What black box testing is
    - `Black box testing` examines the software `only through its inputs and outputs`, with no knowledge of the internal code. The tester works from the `SRS` and asks one question: does the system do the `right thing`?
    ```
            input ---->  [ ??? ]  ----> output
                       the box is CLOSED

       Also called FUNCTIONAL , BEHAVIOURAL or CLOSED BOX testing.
       Done by TESTERS , at SYSTEM and ACCEPTANCE level.
       No programming knowledge is needed.
    ```

    Techniques
    ```
       EQUIVALENCE PARTITIONING
            Divide the input into classes that should behave alike ;
            test ONE value from each. Testing 5 and 6 adds nothing if
            both fall in the same class.

       BOUNDARY VALUE ANALYSIS
            Test at and around the edges, where off-by-one errors and
            wrong < versus <= live.

       DECISION TABLE      all combinations of business rules
       STATE TRANSITION    legal and illegal state changes
       ERROR GUESSING      experience-based : empty input, zero, a
                           very long string, special characters
       USE CASE TESTING    end-to-end business scenarios
    ```

    Example
    ```
       A field accepting an age between 18 and 60.

       EQUIVALENCE CLASSES
            < 18        invalid  -> test 10
            18 to 60    valid    -> test 35
            > 60        invalid  -> test 75
            non-numeric invalid  -> test "abc"
            empty       invalid  -> test ""

       BOUNDARY VALUES
            17 , 18 , 19 , 59 , 60 , 61

       The value 18 is what exposes  if (age > 18)  written where
       if (age >= 18)  was intended.
    ```

    Advantages
    - The tester needs `no programming knowledge`, so business users can take part.
    - It tests the product `as the user experiences it`.
    - It is independent of the implementation, so tests survive a rewrite of the code.
    - It can be designed as soon as the `SRS` exists, in parallel with coding.
    - It finds `wrong or missing functionality` — which white box testing cannot.

    Disadvantages
    - It cannot tell which parts of the code were `never exercised`, so dead code and untested branches go unnoticed.
    - Without visibility, some cases are `redundant` while others are missed.
    - `Exhaustive` input testing is impossible, so the choice of cases decides how effective it is.
    - It cannot locate the cause of a failure, only its symptom.

    - The contrast to state: `white box` testing works from the code and measures `coverage`, finding logic errors and dead code but never a missing requirement. `Grey box` testing sits between the two, with partial knowledge of the architecture and database, and is used heavily in security and API testing. Black box and white box are complements, not alternatives.

   ব্ল্যাক বক্স টেস্টিং
   ![Black-box testing: the tester supplies input and checks output without seeing the code](images/black-box-testing-gfg.webp)

   *ব্ল্যাক বক্স টেস্টিং-এ সফটওয়্যারের ভেতরের কোড বা গঠন সম্পর্কে কিছু না জেনেই কেবল **ইনপুট দিয়ে আউটপুট মিলিয়ে** দেখা হয়। টেস্ট কেস তৈরি হয় requirement থেকে। কৌশল — equivalence partitioning, boundary value analysis, decision table। (Diagram: GeeksforGeeks, "Black Box Testing".)*

31. **Briefly describe Unit testing, Smoke testing and Stress testing in software engineering.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 914 (ET: N/A)]*

Answer: Unit testing
    - `Unit testing` tests the `smallest testable piece` of software — one function, method or class — `in isolation`.
    ```
       Who   : the DEVELOPER who wrote it
       When  : as soon as the unit is coded, BEFORE integration
       Type  : WHITE BOX - the code is visible
       Aim   : find logic errors, wrong calculations and bad boundary
               handling at the cheapest possible point
    ```
    ```
       Neighbours are FAKED so the unit stands alone :
            DRIVER - a dummy CALLER that invokes the unit
            STUB   - a dummy CALLEE returning a fixed value

       Example : calculateInterest(1000 , 5 , 1) -> expect 50
                 calculateInterest(1000 , 0 , 1) -> expect 0
                 calculateInterest(-1000 , 5 , 1) -> expect an error
    ```
    - Frameworks: `JUnit`, `NUnit`, `pytest`, `Google Test`. The automated suite becomes the `regression` check re-run on every build, and it is what makes `refactoring` safe.

    Smoke testing
    - `Smoke testing` is a quick, shallow check that a new build is `stable enough to be worth testing at all`. It runs only the few most critical paths.
    ```
       Also called BUILD VERIFICATION TESTING.

       Characteristics : WIDE but SHALLOW - it touches many features,
            each only superficially. It takes minutes, not hours.
       Run on          : EVERY new build, before detailed testing.
       If it FAILS     : the build is REJECTED and sent back to the
            developers. No further testing is attempted, because
            detailed testing of a broken build wastes the whole team's
            day.

       Example, for a banking application :
            does the application start ?
            can a user log in ?
            does the account list load ?
            can one transaction be posted ?
    ```
    ```
       SMOKE vs SANITY - the pair examiners test

         SMOKE  : WIDE and SHALLOW. Does the whole build work at all ?
                  Run on EVERY build.
         SANITY : NARROW and DEEP. Does this ONE fixed defect actually
                  work now ? Run after a small change.
    ```
    - The name comes from hardware: switch the board on and see whether smoke comes out. If it does, there is no point measuring anything else.

    Stress testing
    - `Stress testing` pushes the system `beyond its specified limits` to find its breaking point and to check that it fails `safely` and `recovers`.
    ```
       It answers three questions :
            WHERE does it break ?
            HOW does it break - gracefully, or with data corruption ?
            Does it RECOVER when the load is removed ?

       Methods : far more concurrent users than specified ; huge data
            volumes ; starving it of memory or disk ; cutting the
            network or the database mid-transaction.

       Example : a system specified for 1000 concurrent users is
            driven to 2000 , 5000 , 10000. The findings wanted are
            that it degrades gradually, shows a clear error rather
            than corrupting data, and returns to normal once the load
            drops.
    ```
    ```
       LOAD vs STRESS - the other pair examiners test

         LOAD   : the EXPECTED load. Does it MEET the target ?
         STRESS : BEYOND the limit. Does it FAIL GRACEFULLY ?

       Both are NON-FUNCTIONAL tests.
    ```
    - How the three relate in a project's flow: `unit tests` run on every commit, a `smoke test` gates every build, and `stress testing` is done once the system is functionally stable — there is no value in stress testing a build that cannot pass its smoke test.

   Placing the three
   ![The levels of software testing: unit, integration, system and acceptance](images/testing-levels.webp)

   ***Unit testing** — one module alone, white box, by the developer. **Smoke testing** — a quick, shallow run of the main functions on a new build to decide whether it is worth testing at all ("build verification"). **Stress testing** — pushing the system past its stated limits to see how it fails and whether it recovers. (Diagram: GeeksforGeeks, "Levels of Software Testing".)*

32. **Write different between Alpha and Beta testing.** *[BREB Assistant General Manager (IT) 2021 compact it 933-934 (ET: N/A)]*

Answer: Difference between alpha and beta testing

    | Point | Alpha testing | Beta testing |
    |---|---|---|
    | Where | At the `developer's` site | At the `user's` own site |
    | Who tests | Internal QA staff, other departments, a few invited customers | `Real external users` |
    | Environment | `Controlled`, lab-like | `Real`, uncontrolled |
    | Developer present | `Yes`, watching | `No` |
    | Order | `First` | `After` alpha |
    | Testing type | White box + black box | `Black box` only |
    | Stability of the build | Unstable, many known defects | Fairly stable |
    | Defect fixing | Often `immediate`, on the spot | Collected and fixed in a later build |
    | Purpose | Catch defects before outsiders see the product | Find defects that only `real use` produces |
    | Reliability and usability | Not the main focus | `Checked in depth` |
    | Duration | Longer, several cycles | A few weeks of real use |
    | Also called | In-house acceptance testing | Field testing, pre-release testing |

    Alpha testing
    ```
       Done at the DEVELOPER'S site, in a controlled environment, by
       internal staff and sometimes selected customers. The developers
       WATCH, so a defect can be diagnosed and fixed at once.

       BOTH white box and black box techniques are used, because the
       testers have access to the code.

       Usually run in TWO CYCLES :
            cycle 1 - the QA team runs the full scenarios
            cycle 2 - after fixes, business users exercise it as they
                 actually would
    ```

    Beta testing
    ```
       Done at the USER'S site, by REAL users, in the REAL
       environment, with NO developer present. Users report problems
       back through a feedback channel.

       Only BLACK BOX testing is possible.

       This is where the product meets conditions the developers could
       never reproduce : slow networks, old browsers, unusual data,
       and users who do things nobody anticipated.
    ```

    The sequence
    ```
    System testing finished
            |
    ALPHA  - developer's site, internal testers, controlled environment
            |   goal: catch the major functional and stability bugs
      fix the defects
            |
    BETA   - user's site, real external users, real conditions
            |   goal: usability, compatibility and real-world feedback
      fix and finalise
            |
    RELEASE
    ```
    - The essential contrast: `alpha testing is controlled and observed; beta testing is uncontrolled and unobserved`. That is precisely why both are needed — alpha finds the defects that careful, systematic testing reveals, and beta finds the ones that only real users in real conditions can produce.
    - Both are forms of `acceptance testing`, the last level before release. Some organisations add a `gamma` stage — a final check on the release candidate in which no new features are added and only critical defects are fixed.

   Inside or outside
   ![Alpha testing performed in-house by the developing organisation before the software is released to users](images/alpha-testing-process-gfg.webp)

   ***Alpha** — developer's site, controlled, by internal testers, defects fixed directly. **Beta** — user's site, uncontrolled, by real customers, defects reported back and fixed in a later release. (Diagram: GeeksforGeeks, "Alpha Testing".)*

33. **Testing is an activity that is performed to verify correct behavior of a program. Testing should be conducted in all the stages of program development. Describe different types of tests conducted in the implementation stage.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 980 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

Answer: The `implementation stage` is where code is written, so the tests conducted there are the ones a developer runs on code as it is produced — before the system as a whole exists.

    The tests conducted in the implementation stage

    1. Unit testing
    ```
       Tests the smallest testable piece - one function, method or
       class - IN ISOLATION.

       Who  : the DEVELOPER who wrote it
       Type : WHITE BOX - the code is visible
       Aim  : logic errors, wrong calculations, bad boundaries

       Neighbours are FAKED :
            DRIVER - a dummy CALLER that invokes the unit
            STUB   - a dummy CALLEE returning a fixed value

       Example : calculateInterest(1000 , 5 , 1) -> expect 50
                 also rate = 0 , negative principal , boundary values
    ```

    2. Static testing — reviews and inspections
    ```
       The code is NOT executed ; it is READ.

         DESK CHECKING   the author re-reads their own code
         PEER REVIEW     a colleague reads it
         WALKTHROUGH     the author explains it to reviewers
         INSPECTION      the most formal - moderator, checklist,
                         recorded defects and metrics
         STATIC ANALYSIS a tool detects uninitialised variables,
                         unreachable code, type mismatches, memory
                         leaks

       Reviews find defects at the LOWEST cost of any technique,
       because nothing has to be built or run first.
    ```

    3. Integration testing
    ```
       Once several modules are coded, they are combined and the
       INTERFACES between them are tested - wrong data format,
       mismatched parameters, wrong units.

       APPROACHES
         BIG BANG   everything at once ; a failure gives no clue where
         TOP-DOWN   start at the top ; needs STUBS
         BOTTOM-UP  start at the bottom ; needs DRIVERS
         SANDWICH   both directions at once
    ```

    4. Regression testing
    ```
       Every time a module is changed or a defect fixed, the EXISTING
       tests are re-run to prove nothing else broke. This is the test
       that makes continuous change safe, and it is the reason unit
       tests are automated.
    ```

    5. Smoke testing
    ```
       A quick, shallow check that each new build is stable enough to
       be worth testing at all - WIDE but SHALLOW. If it fails the
       build is rejected and no detailed testing is attempted.
    ```

    6. Debugging — the related activity
    ```
       TESTING finds that a failure exists.
       DEBUGGING locates its CAUSE in the code and corrects it.
       They are different activities : testing is planned and
       systematic, debugging is investigative.
    ```

    Where these sit relative to the later stages
    ![The levels of software testing: unit testing during implementation, then integration, then system testing of the whole product against the SRS, then acceptance testing including alpha and beta](images/testing-levels.webp)

    *The lower levels are done by developers and testers; the top level is done by, or on behalf of, the customer. (Diagram: GeeksforGeeks, "Levels of Software Testing".)*
    ```
       IMPLEMENTATION stage : UNIT , STATIC , INTEGRATION , REGRESSION ,
            SMOKE - all by DEVELOPERS, all WHITE or GREY box.
       TESTING stage        : SYSTEM and NON-FUNCTIONAL testing - by
            the QA team, BLACK box.
       ACCEPTANCE stage     : ALPHA , BETA , UAT - by the CUSTOMER.
    ```
    - Why the implementation stage carries so much of the testing burden: a defect found by a unit test costs about a tenth of what the same defect costs in system testing and a hundredth of what it costs after release. Testing at the point of writing is not an extra activity — it is the cheapest place the work can possibly be done.

34. **How would you test an ATM in a banking system?** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1052 (ET: BUET)]*
   a) Withdrawing money less than the account balance
   b) Withdrawing money greater than the account balance
   c) Withdrawing money equal to the account balance
   d) Withdrawing money from an ATM and from the internet at the same time
   e) Withdrawing money when the connection to the bank's network is lost
   f) Withdrawing money from multiple ATMs simultaneously
   g) Check the balance available
   h) Verify the error message by entering an incorrect PIN
   i) Try to enter invalid pin more than 3 times and see if the account gets locked.
   j) Verify how much time the system takes to log out.

    Answer: Testing an ATM in a banking system covers `functional`, `non-functional`, `hardware` and `security` aspects. The approach below is organised by test level.

    1. Unit testing
    ```
       Each module tested alone :
            PIN validation , amount validation , balance calculation ,
            denomination breakdown , receipt formatting.

       Example : withdraw(balance=1000 , amount=500) -> new balance 500
                 withdraw(balance=1000 , amount=2000) -> error
    ```

    2. Integration testing
    ```
       ATM  <->  card reader , keypad , cash dispenser , printer
       ATM  <->  bank SWITCH  <->  CORE BANKING SYSTEM
       ATM  <->  receipt printer and journal log

       The critical case : is the amount debited from the account
       EXACTLY ONCE for one dispense ? A double debit or a dispense
       without a debit is the worst possible defect.
    ```

    3. Functional testing — the main scenarios
    ```
       CARD HANDLING
         valid card , expired card , blocked card , damaged magnetic
         stripe , foreign bank card , card inserted the wrong way,
         card left in the machine (retain after timeout)

       PIN
         correct PIN -> proceed
         wrong PIN once , twice , THREE times -> card BLOCKED
         PIN entry timeout
         PIN change function

       WITHDRAWAL
         amount within balance          -> success
         amount above balance           -> "Insufficient balance"
         amount above the DAILY LIMIT   -> rejected
         amount not a multiple of 500   -> rejected
         amount = 0 or negative         -> rejected
         ATM has insufficient CASH      -> clear message, no debit
         exact-denomination cases : 500 , 1000 , 4500 , 20000

       OTHER TRANSACTIONS
         balance enquiry , mini statement , fund transfer , deposit ,
         bill payment , PIN change , cancel at every step
    ```

    4. Boundary value and equivalence testing
    ```
       Daily limit 50,000 ; per-transaction limit 20,000 ;
       multiples of 500.

         BOUNDARY : 499 , 500 , 501 , 19,999 , 20,000 , 20,001
                    49,500 , 50,000 , 50,500
         CLASSES  : below minimum , valid , above per-transaction
                    limit , above daily limit , non-multiple
    ```

    5. Negative and interruption testing — where ATMs actually fail
    ```
       POWER FAILURE mid-transaction, after debit but before dispense
            -> the transaction must be REVERSED automatically.
       NETWORK LOSS to the core banking system mid-transaction
            -> no debit without a dispense.
       CASH JAM in the dispenser
            -> the amount must be re-credited.
       USER WALKS AWAY leaving cash or card
            -> retract and log.
       Two withdrawals from the same account at two ATMs at the SAME
            MOMENT
            -> a CONCURRENCY test ; the balance must not go negative.
    ```
    - These are the cases that matter most, and they are all `negative` paths. An ATM that handles the happy path perfectly and mishandles a power cut is worse than useless.

    6. Non-functional testing
    ```
       PERFORMANCE  response time per transaction under 5 seconds
       LOAD         many ATMs hitting the switch at once - salary day
       STRESS       beyond the specified transaction rate
       RECOVERY     restart after power loss ; is the journal intact ?
       USABILITY    screen readability, clear prompts, Bangla and
                    English, accessibility for blind users
       COMPATIBILITY  cards from other banks, VISA and Mastercard
                    networks
    ```

    7. Security testing
    ```
       PIN must be ENCRYPTED end to end and never appear in a log or
            on the receipt
       the receipt must show a MASKED card number
       physical security : card skimmer detection , camera , tamper
            alarm
       test for brute-force PIN attempts , card cloning , man-in-the-
            middle on the network link
       AUDIT TRAIL : every transaction logged with time, ATM ID, card
            number and amount
    ```

    8. Acceptance and regression testing
    ```
       UAT   : bank staff run real business scenarios on a live-like
               ATM before rollout.
       PILOT : one branch first, then the network.
       REGRESSION : the full suite re-run after every software update,
               because an ATM update that breaks reversal handling
               costs real money.
    ```
    - The single principle worth stating: for an ATM, the test design concentrates on `what happens when something goes wrong halfway through`. Money and card are physical objects — an interrupted transaction must leave the account, the cash drawer and the journal in a `consistent` state, and proving that is the heart of ATM testing.

35. **Write code to test a sorting algorithm of array?** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1056 (ET: AUST)]*

Answer: The test program below drives a sorting function and checks `two properties` on every case: the output is in order, and it is a permutation of the input. Checking only the order is not enough — a function that returns all zeros is "sorted" but wrong.

    ```c
    #include <stdio.h>
    #include <stdlib.h>
    #include <string.h>

    /* the function under test */
    void bubbleSort(int a[], int n) {
        for (int i = 0; i < n - 1; i++)
            for (int j = 0; j < n - 1 - i; j++)
                if (a[j] > a[j + 1]) {
                    int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                }
    }

    /* check 1 : is the array in non-decreasing order ? */
    int isSorted(int a[], int n) {
        for (int i = 0; i < n - 1; i++)
            if (a[i] > a[i + 1]) return 0;
        return 1;
    }

    int cmp(const void *x, const void *y) {
        int a = *(int *)x, b = *(int *)y;
        return (a > b) - (a < b);        /* no subtraction : avoids overflow */
    }

    /* check 2 : are the same elements still present ? */
    int isPermutation(int a[], int b[], int n) {
        int *p = malloc(n * sizeof(int)), *q = malloc(n * sizeof(int));
        memcpy(p, a, n * sizeof(int));
        memcpy(q, b, n * sizeof(int));
        qsort(p, n, sizeof(int), cmp);
        qsort(q, n, sizeof(int), cmp);
        int ok = memcmp(p, q, n * sizeof(int)) == 0;
        free(p); free(q);
        return ok;
    }

    int runTest(char *name, int in[], int n) {
        int *copy = malloc(n * sizeof(int) + 1);
        memcpy(copy, in, n * sizeof(int));
        bubbleSort(copy, n);
        int pass = isSorted(copy, n) && isPermutation(in, copy, n);
        printf("%-22s : %s\n", name, pass ? "PASS" : "FAIL");
        free(copy);
        return pass;
    }

    int main(void) {
        int t1[] = {5, 2, 9, 1, 7};
        int t2[] = {1, 2, 3, 4, 5};
        int t3[] = {5, 4, 3, 2, 1};
        int t4[] = {4, 4, 4, 4};
        int t5[] = {42};
        int t6[] = {-3, 0, -7, 5};
        int t7[] = {2147483647, -2147483648, 0};
        int total = 0, pass = 0;

        pass += runTest("random order",      t1, 5); total++;
        pass += runTest("already sorted",    t2, 5); total++;
        pass += runTest("reverse sorted",    t3, 5); total++;
        pass += runTest("all duplicates",    t4, 4); total++;
        pass += runTest("single element",    t5, 1); total++;
        pass += runTest("negative numbers",  t6, 4); total++;
        pass += runTest("INT_MIN / INT_MAX", t7, 3); total++;
        pass += runTest("empty array",       t1, 0); total++;

        printf("\n%d of %d tests passed\n", pass, total);
        return pass == total ? 0 : 1;
    }
    ```

    Output when run
    ```
       random order           : PASS
       already sorted         : PASS
       reverse sorted         : PASS
       all duplicates         : PASS
       single element         : PASS
       negative numbers       : PASS
       INT_MIN / INT_MAX      : PASS
       empty array            : PASS

       8 of 8 tests passed
    ```

    Why these particular test cases
    ```
       random order      the ordinary case
       already sorted    a badly written loop can UNDO a sorted array ;
                         it is also the best case for detecting an
                         infinite loop
       reverse sorted    the WORST case - every element must move
       all duplicates    exposes  a[j] >= a[j+1]  written where
                         a[j] > a[j+1]  was meant (breaks stability,
                         and can loop forever)
       single element    n = 1 : the loop must not run at all
       empty array       n = 0 : the commonest crash, because
                         n - 1 becomes -1
       negative numbers  exposes code that assumes non-negative values
       INT_MIN / INT_MAX exposes any comparator written as  a - b ,
                         which OVERFLOWS
    ```
    - The two properties checked are what make this a real test rather than an eyeball check. `isSorted` alone would pass a function that returns `{0,0,0,0,0}`; `isPermutation` alone would pass a function that does nothing. Both together are necessary and sufficient.
    - One further check worth adding for a `stable` sort: sort an array of records by one key and verify that records with equal keys keep their original relative order. Bubble sort with a strict `>` comparison is stable; changing it to `>=` silently breaks that, and only such a test would catch it.

36. **How would you test an ATM in a distributed system?** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1058 (ET: AUST)]*

Answer: A distributed ATM system has one extra problem an isolated ATM does not: `many ATMs, one shared account balance, across an unreliable network`. So the testing has all the layers of ordinary ATM testing plus a set of distributed-system concerns.

    The architecture being tested
    ```
       +--------+  +--------+  +--------+
       | ATM 1  |  | ATM 2  |  | ATM 3  |   (different branches / cities)
       +--------+  +--------+  +--------+
            \          |           /
             \         |          /
              +---- NETWORK -----+
                      |
              +----------------+
              |  BANK SWITCH   |   (routes, and talks to VISA / NPSB)
              +----------------+
                      |
              +----------------+
              | CORE BANKING   |   (the authoritative balance)
              |   DATABASE     |
              +----------------+
    ```

    1. Standard ATM functional testing
    ```
       Card handling : valid , expired , blocked , damaged stripe ,
            foreign bank card
       PIN           : correct , wrong three times -> BLOCKED , timeout
       Withdrawal    : within balance , above balance , above daily
            limit , not a multiple of 500 , zero , negative , ATM out
            of cash
       Others        : balance enquiry , mini statement , transfer ,
            deposit , PIN change , cancel at every step
       BOUNDARY      : 499 / 500 / 501 , 19,999 / 20,000 / 20,001 ,
            49,500 / 50,000 / 50,500
    ```

    2. Concurrency — the central distributed test
    ```
       THE CRITICAL CASE

       Balance 1000. Two withdrawals of 800 each, from TWO DIFFERENT
       ATMs, at the SAME INSTANT.

         WRONG behaviour : both read 1000 , both succeed , balance
              becomes -600. The bank has lost 600.
         CORRECT behaviour : the core banking database SERIALISES
              them - one succeeds, the other gets "Insufficient
              balance".

       This must be tested with a script that fires both requests
       simultaneously, not one after the other. It is a RACE
       CONDITION, and it is exactly what row-level LOCKING and ACID
       TRANSACTIONS exist to prevent.
    ```
    - Related cases: the same card used at two ATMs at once; a withdrawal at one ATM while a transfer from the same account is in flight; and the `daily limit` enforced correctly when withdrawals happen at several ATMs on the same day.

    3. Network failure and partition testing
    ```
       NETWORK LOST after the debit but BEFORE the dispense
            -> the transaction must be REVERSED automatically. Test
               that the reversal actually arrives and is applied ONCE.

       NETWORK LOST after the dispense but before the confirmation
            -> the debit must NOT be reversed. Money left the machine.

       TIMEOUT of the switch response
            -> the ATM must not guess. It must either wait for a
               definite answer or fail closed.

       DUPLICATE MESSAGE - the switch retries a request the core
            already processed
            -> IDEMPOTENCY test. The same transaction reference must
               debit the account ONCE, however many times it arrives.

       NETWORK PARTITION - a branch is cut off from the core
            -> does the ATM go OFFLINE and refuse service, or does it
               serve from stale local data ? Serving from stale data
               is how double-spending happens.
    ```
    - These reversal, idempotency and partition cases are the ones that distinguish distributed ATM testing from single-ATM testing, and they are where real money is lost.

    4. Consistency and reconciliation
    ```
       END-OF-DAY RECONCILIATION
            cash dispensed by the machine = sum of debits in the core
            banking database = the ATM journal total.
            Any mismatch is a defect, however small.

       Test with deliberately injected failures - power cuts, jams,
       network drops - and then verify the three totals still agree.
    ```

    5. Non-functional testing
    ```
       LOAD        many ATMs hitting the switch at once - salary day,
                   Eid, month end
       STRESS      beyond the specified transaction rate
       FAILOVER    kill the primary switch or database - does the
                   standby take over, and is any transaction lost ?
       LATENCY     response under 5 seconds even from a remote branch
                   on a slow link
       RECOVERY    restart after power loss ; is the journal intact ?
       SCALABILITY add more ATMs - does throughput scale ?
    ```

    6. Security testing
    ```
       PIN ENCRYPTED end to end ; never in a log, never on the receipt
       card number MASKED on the receipt
       the ATM-to-switch link ENCRYPTED - test for a man-in-the-middle
       brute-force PIN attempts blocked
       card skimming and cloning detection
       AUDIT TRAIL : every transaction logged with time, ATM ID,
            masked card number and amount
    ```

    7. Test environment
    ```
       ATM SIMULATORS are essential. Real ATMs cannot be used to test
       1000 concurrent withdrawals, and cannot safely be power-cut
       repeatedly. Simulators reproduce the card reader, dispenser and
       network so the failure cases can be driven deliberately.

       A LIVE-LIKE test core banking database with realistic data
       volumes is equally necessary - concurrency defects do not
       appear on a database with ten rows.
    ```
    - The principle that governs all of it: in a distributed system the interesting question is never "does a withdrawal work" but "`what state is everything left in when the network fails halfway through`". Every important test case therefore injects a failure at a specific point and then verifies that the account, the cash drawer and the journal still agree.

37. **What is Alpha and Beta testing?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 1123 (ET: BREB)]*

Answer: Alpha testing
    - `Alpha testing` is the first stage of `acceptance testing`, carried out at the `developer's own site` by internal staff and sometimes a few invited customers, with the developers `present and watching`.
    ```
       Where   : at the DEVELOPER'S site , a controlled environment
       Who     : internal QA staff, other departments, selected
                 customers
       Present : the DEVELOPERS watch and can fix defects on the spot
       Type    : BOTH white box and black box, since the code is
                 available
       State   : the build is feature-complete but still unstable
       Purpose : catch the defects that would embarrass the company if
                 an outsider found them
    ```
    - It is usually run in `two cycles`: the QA team tests the build, defects are fixed, and then business users exercise it as they actually would.

    Beta testing
    - `Beta testing` is the second stage. A near-final build is released to a limited number of `real users outside the organisation`, who use it in their `own environment` with `no developer present`.
    ```
       Where   : at the USER'S site , the REAL environment
       Who     : REAL external users - a public or closed beta
       Present : NO developer
       Type    : BLACK BOX only - users cannot see the code
       State   : fairly stable ; most major defects already fixed
       Purpose : find the defects that only real conditions produce,
                 and collect feedback before general release
    ```

    Comparison

    | Point | Alpha testing | Beta testing |
    |---|---|---|
    | Where | `Developer's` site | `User's` own site |
    | Who tests | Internal staff, invited customers | `Real external users` |
    | Environment | `Controlled` | `Real`, uncontrolled |
    | Developer present | `Yes` | `No` |
    | Order | `First` | After alpha |
    | Testing type | White box + black box | `Black box` only |
    | Defect fixing | Often immediate | In a later build |
    | Also called | In-house acceptance testing | Field testing, pre-release |

    The sequence
    ```
    System testing finished
            |
    ALPHA  - internal, at the developer's site
            |   simulated or controlled environment
      fix the defects
            |
    BETA   - real users, at their own site
            |   live environment, real data
      fix and finalise
            |
    RELEASE
    ```
    - The essential contrast: `alpha testing is controlled and observed; beta testing is uncontrolled and unobserved`. That is why both are needed — alpha finds what systematic testing reveals, and beta finds what only real users, on real networks, with real data, and behaving unpredictably, can produce.

   The last two stages before release
   ![The alpha testing process carried out in-house before beta release](images/alpha-testing-process-gfg.webp)

   *Alpha testing happens **inside** the company, near the end of development; beta testing happens **outside**, with a limited group of real users, just before general release. (Diagram: GeeksforGeeks, "Alpha Testing".)*

38. **A program sorts an array of integer. Write down the code that tests the sorting algorithm of written in a program.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1163-1164 (ET: N/A)]*

Answer: The test program below drives the sorting function and checks `two properties` on every case: the output is in order, and it contains exactly the same elements as the input. Checking the order alone is not enough — a function returning all zeros is "sorted" but wrong.

    ```c
    #include <stdio.h>
    #include <stdlib.h>
    #include <string.h>

    /* the function under test */
    void sortArray(int a[], int n) {
        for (int i = 0; i < n - 1; i++)
            for (int j = 0; j < n - 1 - i; j++)
                if (a[j] > a[j + 1]) {
                    int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                }
    }

    /* property 1 : non-decreasing order */
    int isSorted(int a[], int n) {
        for (int i = 0; i < n - 1; i++)
            if (a[i] > a[i + 1]) return 0;
        return 1;
    }

    int cmp(const void *x, const void *y) {
        int a = *(int *)x, b = *(int *)y;
        return (a > b) - (a < b);      /* not a - b : that overflows */
    }

    /* property 2 : same elements, same multiplicities */
    int isPermutation(int in[], int out[], int n) {
        int *p = malloc(n * sizeof(int)), *q = malloc(n * sizeof(int));
        memcpy(p, in,  n * sizeof(int));
        memcpy(q, out, n * sizeof(int));
        qsort(p, n, sizeof(int), cmp);
        qsort(q, n, sizeof(int), cmp);
        int ok = memcmp(p, q, n * sizeof(int)) == 0;
        free(p); free(q);
        return ok;
    }

    int runTest(char *name, int in[], int n) {
        int *copy = malloc(n * sizeof(int) + 1);
        memcpy(copy, in, n * sizeof(int));
        sortArray(copy, n);
        int pass = isSorted(copy, n) && isPermutation(in, copy, n);
        printf("%-22s : %s\n", name, pass ? "PASS" : "FAIL");
        free(copy);
        return pass;
    }

    int main(void) {
        int t1[] = {8, 3, 5, 1, 9, 2};
        int t2[] = {1, 2, 3, 4, 5};
        int t3[] = {9, 7, 5, 3, 1};
        int t4[] = {6, 6, 6, 6};
        int t5[] = {42};
        int t6[] = {-4, 0, -9, 3};
        int t7[] = {2147483647, -2147483648, 0};
        int total = 0, pass = 0;

        pass += runTest("random order",      t1, 6); total++;
        pass += runTest("already sorted",    t2, 5); total++;
        pass += runTest("reverse sorted",    t3, 5); total++;
        pass += runTest("all duplicates",    t4, 4); total++;
        pass += runTest("single element",    t5, 1); total++;
        pass += runTest("negative numbers",  t6, 4); total++;
        pass += runTest("INT_MIN / INT_MAX", t7, 3); total++;
        pass += runTest("empty array",       t1, 0); total++;

        printf("\n%d of %d tests passed\n", pass, total);
        return pass == total ? 0 : 1;
    }
    ```

    Output when run
    ```
       random order           : PASS
       already sorted         : PASS
       reverse sorted         : PASS
       all duplicates         : PASS
       single element         : PASS
       negative numbers       : PASS
       INT_MIN / INT_MAX      : PASS
       empty array            : PASS

       8 of 8 tests passed
    ```

    Why each test case is there
    ```
       random order      the ordinary case
       already sorted    a badly written loop can UNDO a sorted array
       reverse sorted    the WORST case - every element must move
       all duplicates    exposes  >=  written where  >  was meant
       single element    n = 1 : the loop must not execute
       empty array       n = 0 : the commonest crash, because n-1 = -1
       negative numbers  exposes code assuming non-negative values
       INT_MIN / INT_MAX exposes a comparator written as  a - b
    ```
    - Both properties are needed and together they are sufficient: `isSorted` alone would accept a function that returns all zeros, and `isPermutation` alone would accept a function that does nothing. Neither check on its own is a test.
    - For a `stable` sort, add one more case: sort records by a single key and verify that records with equal keys keep their original relative order. Changing the comparison from `>` to `>=` silently breaks stability, and only such a test detects it.

39. **Difference between black box and white box testing.** *[Palli Sanchay Bank Programmer 2018 compact it 1172 (ET: N/A)]*, *[Investment Corporation Bangladesh Assistant Programmer 2017 compact it 1216 (ET: N/A)]*

Answer: Difference between black box and white box testing

    | Point | Black box testing | White box testing |
    |---|---|---|
    | Knowledge of code | `None` — the box is closed | `Full` — the source is read |
    | Based on | The `SRS` / requirements | The `code` structure |
    | Also called | Functional, behavioural, closed box | `Structural`, glass box, clear box |
    | Who does it | `Testers` | `Developers` |
    | Applied at | System, acceptance testing | `Unit`, integration testing |
    | Programming skill | Not needed | `Required` |
    | Finds | Wrong or missing functionality | Logic errors, dead code, untested branches |
    | Cannot find | Untested internal paths, dead code | `Missing requirements` |
    | Test design | Equivalence partitioning, boundary values | Statement, branch, path coverage |
    | Design effort | Lower | Higher — the code must be studied |
    | "Done" measured by | All requirements exercised | A `coverage` percentage |

    Black box
    ```
            input ---->  [ ??? ]  ----> output
                       the box is CLOSED

       TECHNIQUES
         EQUIVALENCE PARTITIONING - group inputs that behave alike ;
              test ONE value from each class
         BOUNDARY VALUE ANALYSIS  - test at and around the edges
         DECISION TABLE   - all combinations of business rules
         STATE TRANSITION - legal and illegal state changes
         ERROR GUESSING   - experience-based cases

       Example : a field accepting an age of 18 to 60
            CLASSES  : < 18 invalid , 18-60 valid , > 60 invalid
            BOUNDARY : 17 , 18 , 19 , 59 , 60 , 61
    ```

    White box
    ```
       The tester READS the code :

            if (a > 0 && b > 0)  x = 1;
            else                 x = 2;

       STATEMENT coverage : 1 test  (a=1 , b=1)
       BRANCH    coverage : 2 tests (1,1) and (1,-1)
       CONDITION coverage : cases making a>0 both T and F, and
                            b>0 both T and F

       COVERAGE CRITERIA
         STATEMENT  every line executed once
         BRANCH     every if takes both paths
         PATH       every route through the code
         LOOP       0 iterations , 1 , and many
    ```

    - The decisive point: `white box testing cannot detect a missing requirement` — a feature never coded has no code to cover, so even full coverage says nothing about it. `Black box testing cannot detect dead code` or an unexercised branch. They are complements, not alternatives; `grey box` testing, with partial knowledge of the architecture and database, sits between them and is used heavily in security and API testing.

   Visible code or not
   ![A program under black-box test, its internal structure hidden from the tester](images/black-box-testing-gfg.webp)

   *One table answers this: **basis of test cases**, **knowledge of code**, **who performs it**, **level it applies to**, and **type of defect found**. (Diagram: GeeksforGeeks, "Black Box Testing".)*

40. **A program sorts an array of integer. Write down the code that tests the sorting algorithm of written** *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1219 (ET: N/A)]*

Answer: The test program below drives the sorting function and checks `two properties` on every case: the result is in order, and it contains exactly the same elements as the input. Order alone is not enough — a function that returns all zeros is "sorted" but wrong.

    ```c
    #include <stdio.h>
    #include <stdlib.h>
    #include <string.h>

    /* the function under test */
    void sortArray(int a[], int n) {
        for (int i = 0; i < n - 1; i++)
            for (int j = 0; j < n - 1 - i; j++)
                if (a[j] > a[j + 1]) {
                    int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                }
    }

    /* property 1 : non-decreasing order */
    int isSorted(int a[], int n) {
        for (int i = 0; i < n - 1; i++)
            if (a[i] > a[i + 1]) return 0;
        return 1;
    }

    int cmp(const void *x, const void *y) {
        int a = *(int *)x, b = *(int *)y;
        return (a > b) - (a < b);      /* not a - b : that overflows */
    }

    /* property 2 : same elements, same multiplicities */
    int isPermutation(int in[], int out[], int n) {
        int *p = malloc(n * sizeof(int)), *q = malloc(n * sizeof(int));
        memcpy(p, in,  n * sizeof(int));
        memcpy(q, out, n * sizeof(int));
        qsort(p, n, sizeof(int), cmp);
        qsort(q, n, sizeof(int), cmp);
        int ok = memcmp(p, q, n * sizeof(int)) == 0;
        free(p); free(q);
        return ok;
    }

    int runTest(char *name, int in[], int n) {
        int *copy = malloc(n * sizeof(int) + 1);
        memcpy(copy, in, n * sizeof(int));
        sortArray(copy, n);
        int pass = isSorted(copy, n) && isPermutation(in, copy, n);
        printf("%-22s : %s\n", name, pass ? "PASS" : "FAIL");
        free(copy);
        return pass;
    }

    int main(void) {
        int t1[] = {7, 2, 8, 1, 4};
        int t2[] = {1, 2, 3, 4, 5};
        int t3[] = {5, 4, 3, 2, 1};
        int t4[] = {3, 3, 3, 3};
        int t5[] = {99};
        int t6[] = {-5, 0, -1, 8};
        int t7[] = {2147483647, -2147483648, 0};
        int total = 0, pass = 0;

        pass += runTest("random order",      t1, 5); total++;
        pass += runTest("already sorted",    t2, 5); total++;
        pass += runTest("reverse sorted",    t3, 5); total++;
        pass += runTest("all duplicates",    t4, 4); total++;
        pass += runTest("single element",    t5, 1); total++;
        pass += runTest("negative numbers",  t6, 4); total++;
        pass += runTest("INT_MIN / INT_MAX", t7, 3); total++;
        pass += runTest("empty array",       t1, 0); total++;

        printf("\n%d of %d tests passed\n", pass, total);
        return pass == total ? 0 : 1;
    }
    ```

    Output when run
    ```
       random order           : PASS
       already sorted         : PASS
       reverse sorted         : PASS
       all duplicates         : PASS
       single element         : PASS
       negative numbers       : PASS
       INT_MIN / INT_MAX      : PASS
       empty array            : PASS

       8 of 8 tests passed
    ```

    Why these test cases
    ```
       random order      the ordinary case
       already sorted    a badly written loop can UNDO a sorted array
       reverse sorted    the WORST case - every element must move
       all duplicates    exposes  >=  written where  >  was meant
       single element    n = 1 : the loop must not execute
       empty array       n = 0 : the commonest crash, since n-1 = -1
       negative numbers  exposes code assuming non-negative values
       INT_MIN / INT_MAX exposes a comparator written as  a - b
    ```
    - The two checks are jointly necessary: `isSorted` alone accepts a function returning all zeros, and `isPermutation` alone accepts a function that does nothing. Either one on its own is not a test.
    - The boundary cases `n = 0` and `n = 1` are the ones that actually find defects in real sorting code, because `n - 1` in the loop bound becomes `-1` when `n` is zero. Any test suite for a sorting routine that omits the empty array is incomplete.

41. **(a) What is penetration testing for a network service? [2 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 332]]*


    Answer:

    Definition
    - **Penetration testing** (pen testing, or ethical hacking) of a network service is an **authorised, simulated cyber-attack** carried out against an organisation's network devices, servers and open service ports, in order to **find, safely exploit and report real security weaknesses before a genuine attacker does**.
    - The word that matters is **authorised**: the same actions without written permission are a crime. A pen test always begins with a signed scope and rules of engagement.
    - It goes one step further than a **vulnerability scan**. A scanner only reports that a weakness might exist; a penetration test actually **exploits** it to prove the weakness is real and to show how far an attacker could get.

    What is tested in a network service test
    - Open ports and the services listening on them.
    - Outdated or unpatched software versions with known vulnerabilities.
    - Misconfigurations — default credentials, anonymous access, weak permissions.
    - Weak or obsolete protocols and cipher suites (Telnet, FTP, SMBv1, SSLv3).
    - Firewall and router rule sets, and whether segmentation actually holds.
    - DNS, mail and VPN service configuration.

    The phases

| # | Phase | What the tester does |
|---|---|---|
| 1 | **Reconnaissance** | gather public information about the target — domains, IP ranges, technologies |
| 2 | **Scanning** | port scan the live hosts, identify the services and versions behind each open port |
| 3 | **Gaining access** | exploit a found weakness to get in |
| 4 | **Maintaining access** | see whether a foothold can be kept, and how far it can be extended |
| 5 | **Analysis and reporting** | document every finding with its severity, the evidence, and a recommended fix |

    Types, by how much the tester is told
    - **Black box** — no prior knowledge; simulates an outside attacker.
    - **White box** — full knowledge of the architecture, configuration and source; finds the most, fastest.
    - **Grey box** — partial knowledge; simulates an attacker who has already gained a normal user's access.

    Points to note
    - The deliverable is the **report**, not the break-in: each finding with its severity, its business impact, and the fix.
    - Common tools: `nmap` (port and service scanning), `Nessus`/`OpenVAS` (vulnerability scanning), `Metasploit` (exploitation), `Wireshark` (traffic analysis).
    - A pen test is a **point-in-time** check. It must be repeated after major changes, because a network that was clean last quarter may not be clean today.

42. **Match each testing scenario in the following table with the appropriate testing type from the options given below. (A) Unit Testing (B) Integration Testing (C) Acceptance Testing (D) System Testing (E) Regression Testing** *[BPDB Assistant Engineer (CSE) 09.10.2026 (ET: N/A)]*

    | Scenario Description | Type |
    |---|---|
    | Testing individual components or modules independently. | |
    | Testing the software with real-world scenarios to verify whether it satisfies end-user needs before final release. | |
    | Re-testing modified software to ensure that existing functionality remains unaffected. | |
    | Validating whether the complete system meets user requirements. | |
    | Verifying interactions between integrated components or modules. | |

    Answer: Matching

    | Scenario Description | Type |
    |---|---|
    | Testing individual components or modules independently. | (A) Unit Testing |
    | Testing the software with real-world scenarios to verify whether it satisfies end-user needs before final release. | (C) Acceptance Testing |
    | Re-testing modified software to ensure that existing functionality remains unaffected. | (E) Regression Testing |
    | Validating whether the complete system meets user requirements. | (D) System Testing |
    | Verifying interactions between integrated components or modules. | (B) Integration Testing |

    Reason, one line each
    - Unit testing: the smallest testable part (a function or a class) is tested alone by the developer, using stubs and drivers.
    - Integration testing: modules that already passed unit testing are joined and the interfaces between them are checked.
    - System testing: the complete integrated product is tested as a whole against the specified requirements, in an environment close to production.
    - Acceptance testing: the customer or end user runs real business scenarios (UAT) and decides whether the software can be released.
    - Regression testing: after any change or bug fix, the old test cases are run again to confirm that nothing which used to work has broken.

    Order of execution
    ```
       Unit -> Integration -> System -> Acceptance
       (Regression runs again after every change, at any level)
    ```

## UML Diagrams (Class, Use Case, Sequence) (14)

1. **An e-commerce platform has Customers, Orders, and Payment methods (Credit Card, Mobile Banking). Draw a Class Diagram showing attributes, methods, and relationships (inheritance, association). [SO IT 25-07-2026]**


Answer:

   ```
   +----------------------+          +----------------------+
   |       Customer       |  1    *  |        Order         |
   +----------------------+--------->+----------------------+
   | +customerId : int    |  places  | +orderId : int       |
   | +name : String       |          | +totalAmount : float |
   +----------------------+          +----------------------+
   | +placeOrder()        |          | +calculateTotal()    |
   +----------------------+          +----------------------+
                                                | 1
                                       paid by  | 1
                                                v
                                     +----------------------+
                                     |   Payment  {abstract}|
                                     +----------------------+
                                     | +amount : float      |
                                     +----------------------+
                                     | +pay()               |
                                     +----------------------+
                                                ^
                                                | (inheritance)
                                   +------------+------------+
                                   |                         |
                     +----------------------+   +-------------------------+
                     |     CreditCard       |   |     MobileBanking       |
                     +----------------------+   +-------------------------+
                     | +cardNumber : String |   | +walletNumber : String  |
                     +----------------------+   +-------------------------+
                     | +pay()               |   | +pay()                  |
                     +----------------------+   +-------------------------+
   ```

   *Reading the notation: `+` means public; the hollow triangle `^` points from the child to the parent, which is inheritance; the plain arrow with `1 ... *` is an association with its multiplicity.*

   The classes

| Class | Attributes | Methods |
|---|---|---|
| `Customer` | `customerId : int`, `name : String`, `email : String` | `placeOrder()`, `viewOrders()` |
| `Order` | `orderId : int`, `orderDate : Date`, `totalAmount : float` | `calculateTotal()`, `cancel()` |
| `Payment` *(abstract)* | `paymentId : int`, `amount : float`, `date : Date` | `pay()` *(abstract)* |
| `CreditCard` | `cardNumber : String`, `expiryDate : Date`, `cvv : int` | `pay()` *(overridden)* |
| `MobileBanking` | `walletNumber : String`, `provider : String` | `pay()` *(overridden)* |

   The relationships asked for

| Relationship | Between | Notation | Meaning |
|---|---|---|---|
| **Association** | Customer → Order | plain line, `1 … *` | one customer **places** many orders; each order belongs to one customer |
| **Association** | Order → Payment | plain line, `1 … 1` | each order is **paid by** exactly one payment |
| **Inheritance (generalisation)** | CreditCard → Payment | solid line, **hollow triangle** pointing at the parent | a credit card **is a** payment method |
| **Inheritance (generalisation)** | MobileBanking → Payment | same | mobile banking **is a** payment method |

   Why `Payment` is abstract
   - Nobody ever makes a plain "Payment" — every payment is *some* concrete kind. `Payment` therefore declares `pay()` but gives no body, and each subclass supplies its own version. The order object simply calls `payment.pay()` and the right version runs. That is **polymorphism**, and it is why adding a new method such as `BankTransfer` needs **no change** to `Order`.

   Points to note
   - Multiplicity must be written on both ends: `1 … *` reads "one customer, many orders".
   - A common mistake is drawing `CreditCard` as an *attribute* of `Order`. It must be a **class** inheriting from `Payment`, otherwise the inheritance the question asks for is not shown.

2. **Draw a Use Case Diagram for an Online Banking System with two actors: Customer and Bank Admin.**


Answer:

   ```
                   ONLINE BANKING SYSTEM
        +--------------------------------------------+
        |                                            |
        |         (        Login        )            |
   O    |                                            |    O
  /|\---+-------> (   View Balance   )               |   /|\
  / \   |                                            +----+----
 Customer        (  Transfer Funds  )                |   / \
        |                                            | Bank Admin
        |         ( Manage Accounts ) <--------------+
        |                                            |
        +--------------------------------------------+

   Customer    -> Login, View Balance, Transfer Funds
   Bank Admin  -> Login, Manage Accounts
   ```

   *The stick figures are actors (outside the system), the ovals are use cases (what the system does for them), and the rectangle is the system boundary.*

   The four parts of any use case diagram

| Element | Drawn as | Meaning here |
|---|---|---|
| **Actor** | stick figure, **outside** the boundary | `Customer`, `Bank Admin` |
| **Use case** | oval, **inside** the boundary | Login, View Balance, Transfer Funds, Manage Accounts |
| **System boundary** | a rectangle around the use cases | the online banking system itself |
| **Association** | a solid line from an actor to a use case | who can trigger what |

   Who does what

| Use case | Customer | Bank Admin | What it does |
|---|---|---|---|
| Login | ✔ | ✔ | authenticate with user ID and password/OTP |
| View Balance | ✔ | | show the current balance and recent transactions |
| Transfer Funds | ✔ | | move money to another account |
| Manage Accounts | | ✔ | open, block, unblock and close customer accounts |

   Relationships that can be added
   - **`<<include>>`** — a use case that is *always* performed as part of another. "Transfer Funds" and "View Balance" both `<<include>>` "Login". Drawn as a **dashed arrow** pointing at the included use case.
   - **`<<extend>>`** — optional behaviour that happens only in certain cases, for example "Print Receipt" extends "Transfer Funds". Dashed arrow pointing at the **base** use case.
   - **Generalisation** — one actor is a special kind of another, for example a `Premium Customer` generalises `Customer`.

   Points to note
   - Actors are always **outside** the system boundary; use cases are always **inside** it.
   - A use case is named with a **verb phrase** describing a goal the actor achieves ("Transfer Funds"), never with a screen name or a database operation.
   - A use case diagram shows **what** the system does for whom. It shows no order, no decisions and no data — those belong in activity, sequence and class diagrams.

   The notation a use case diagram uses
   ![Use case diagram notation: actors drawn as stick figures outside the system boundary, use cases as ovals inside it, joined by association lines, with include and extend relationships shown as dashed arrows](images/use-case-notations-gfg.webp)

   *Four symbols and nothing more: a **stick figure** for each actor, an **oval** for each use case, a **rectangle** for the system boundary, and **lines** joining actors to the use cases they take part in. `<<include>>` marks behaviour that always happens as part of another use case; `<<extend>>` marks behaviour that happens only sometimes. (Diagram: GeeksforGeeks, "Use Case Diagram".)*

3. **Draw a class diagram for an E-commerce website where customer can view different products, can pay either by card or cash.** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 401 (ET: BUET)]*


Answer:

   ```
   +---------------------+   views   +---------------------+
   |      Customer       |---------->|       Product       |
   +---------------------+           +---------------------+
   | +name : String      |           | +name : String      |
   +---------------------+           | +price : float      |
   | +viewProduct()      |           +---------------------+
   | +makePayment()      |
   +---------------------+
              |  makes
              v
   +---------------------+
   |  Payment {abstract} |
   +---------------------+
   | +pay()              |
   +---------------------+
              ^
              | (inheritance)
      +-------+-------+
      |               |
   +--------------+ +--------------+
   | CardPayment  | | CashPayment  |
   +--------------+ +--------------+
   | +pay()       | | +pay()       |
   +--------------+ +--------------+
   ```

   *`Payment` is abstract: it declares `pay()` but does not implement it. `CardPayment` and `CashPayment` each give their own version — this is polymorphism.*

   The classes

| Class | Attributes | Methods |
|---|---|---|
| `Customer` | `customerId : int`, `name : String`, `email : String` | `viewProduct()`, `makePayment()` |
| `Product` | `productId : int`, `name : String`, `price : float`, `stock : int` | `getDetails()` |
| `Payment` *(abstract)* | `amount : float`, `date : Date` | `pay()` *(abstract)* |
| `CardPayment` | `cardNumber : String`, `expiry : Date` | `pay()` *(overridden)* |
| `CashPayment` | `receivedBy : String` | `pay()` *(overridden)* |

   The relationships

| Relationship | Between | Multiplicity | Meaning |
|---|---|---|---|
| **Association** (`views`) | Customer → Product | `1 … *` | one customer views many products |
| **Association** (`makes`) | Customer → Payment | `1 … *` | a customer makes payments |
| **Generalisation** | CardPayment → Payment | — | card payment **is a** payment |
| **Generalisation** | CashPayment → Payment | — | cash payment **is a** payment |

   Why the inheritance matters here
   - The question says the customer "can pay **either** by card **or** cash". That "either/or over a common idea" is exactly what inheritance models: one abstract `Payment` with two concrete children.
   - `Customer` holds a reference of type `Payment` and calls `pay()`. At run time the correct `pay()` runs — card or cash. Adding `MobileBanking` later means adding **one class** and changing nothing else.

   Points to note
   - `{abstract}` (or an italic class name) marks a class that can never be instantiated on its own.
   - If `Order` were also required, it would sit between `Customer` and `Product` with `Customer 1 — * Order` and `Order * — * Product`.

4. **Consider the following buy a product description. Customer browses catalog, selects items to buy and then goes to check out. Customer fills in shipping information (address, receive time). System presents full pricing information and customer fills in credit card information. System authorizes purchase, confirms sale and sends confirming email to customer. Draw a use case diagram for the above system.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 424 (ET: BIBM)]*


Answer:

   ```
                      ONLINE SHOPPING SYSTEM
        +-------------------------------------------------+
        |                                                 |
        |   ( Browse Catalog )                            |
   O    |                                                 |
  /|\---+-> (   Check Out   )                             |
  / \   |          :                                      |
 Customer |        : <<include>>                          |
        |          +--> ( Enter Shipping Info )           |
        |          +--> ( View Pricing )                  |
        |          +--> ( Enter Payment Info )            |
        |                        |                        |
        |                        v                        |
        |              ( Authorize Purchase )             |
        +-------------------------------------------------+
   ```

   *`<<include>>` means the base use case **always** runs the included one — checking out is not possible without shipping details, pricing and payment details. A dotted arrow is used for include and extend; a solid line joins an actor to a use case.*

   How the description maps onto the diagram

| Sentence in the question | Element |
|---|---|
| "Customer browses catalog, selects items to buy" | use case **Browse Catalog** |
| "then goes to check out" | use case **Check Out** — the main one |
| "fills in shipping information (address, receive time)" | **Enter Shipping Info**, `<<include>>`d by Check Out |
| "System presents full pricing information" | **View Pricing**, `<<include>>`d by Check Out |
| "customer fills in credit card information" | **Enter Payment Info**, `<<include>>`d by Check Out |
| "System authorizes purchase, confirms sale and sends confirming email" | **Authorize Purchase**, which follows payment entry |

   The actors
   - **Customer** — the primary actor; everything is done for them.
   - **Payment gateway / bank** — a **secondary actor**, because "System authorizes purchase" needs an outside authorisation. It is drawn on the right of the boundary.
   - The confirming email is a system response inside **Authorize Purchase**, not a separate use case the customer triggers.

   `<<include>>` versus `<<extend>>`

| | `<<include>>` | `<<extend>>` |
|---|---|---|
| When it runs | **always**, every time the base case runs | **only sometimes**, under a condition |
| Arrow points at | the **included** use case | the **base** use case |
| Example here | Check Out `<<include>>` Enter Shipping Info | Check Out `<<extend>>` Apply Discount Coupon |

   Points to note
   - Shipping, pricing and payment are modelled as `<<include>>` because **checkout cannot complete without them** — that is the test for include.
   - Do not turn every sentence into a use case. "Selects items to buy" is a step inside Browse Catalog, not a separate goal.
   - A use case diagram shows no sequence. The order of steps belongs in an **activity** or **sequence** diagram.

5. **Library management class diagram:** *[BGDCL Assistant Manager (CSE) 15.03.2024 compact it 380 (ET: BUET)]*


Answer:

   ```
   +----------------------+   1    *  +----------------------+
   |       Member         |---------->|        Loan          |
   +----------------------+   has     +----------------------+
   | +memberId : int      |           | +issueDate : Date    |
   | +name : String       |           | +dueDate : Date      |
   +----------------------+           +----------------------+
   | +borrowBook()        |                 |  *       ^
   +----------------------+          for    |  1       | manages
                                            v          |
                               +----------------------+ |  +--------------------+
                               |        Book          | +--|     Librarian      |
                               +----------------------+    +--------------------+
                               | +title : String      |    | +issueBook()       |
                               | +isbn : String       |    | +returnBook()      |
                               | +isAvailable : bool  |    +--------------------+
                               +----------------------+
   ```

   *`Loan` is an association class: it exists only because a member borrowed a book, and it carries the data that belongs to the relationship itself — the issue date and the due date.*

   The classes

| Class | Attributes | Methods |
|---|---|---|
| `Member` | `memberId : int`, `name : String`, `address : String`, `membershipDate : Date` | `borrowBook()`, `returnBook()`, `searchBook()` |
| `Book` | `isbn : String`, `title : String`, `author : String`, `isAvailable : boolean` | `getDetails()`, `markIssued()` |
| `Loan` | `loanId : int`, `issueDate : Date`, `dueDate : Date`, `returnDate : Date` | `calculateFine()`, `isOverdue()` |
| `Librarian` | `staffId : int`, `name : String` | `issueBook()`, `returnBook()`, `addBook()`, `removeBook()` |

   The relationships

| Relationship | Between | Multiplicity | Meaning |
|---|---|---|---|
| Association (`has`) | Member → Loan | `1 … *` | a member can have many loans over time |
| Association (`for`) | Loan → Book | `* … 1` | each loan is for exactly one book |
| Association (`manages`) | Librarian → Loan | `1 … *` | a librarian issues and receives loans |

   Why `Loan` exists as a separate class
   - A member borrows many books, and a book is borrowed by many members over time — a **many-to-many** relationship. The issue date, due date and fine belong to **neither** `Member` nor `Book`; they belong to the **act of borrowing**.
   - So the many-to-many is broken into two one-to-many relationships through `Loan`, which carries exactly that data. This is the same idea as a junction table in database design.

   Points to note
   - `calculateFine()` belongs in `Loan`, because the fine depends on the due date and the return date — both of which live there. Putting it in `Member` would be **feature envy**.
   - A fuller model would add `BookCopy` (several physical copies of one `Book` title), with the loan pointing at a copy rather than at the title.

   How a class box is drawn
   ![UML class notation: a rectangle divided into three compartments holding the class name, its attributes and its operations, with visibility markers plus, minus and hash](images/uml-class-notation.webp)

   *Every class is a three-part box: **name**, **attributes**, **operations**. Visibility is marked `+` public, `-` private, `#` protected. Multiplicity (`1`, `0..*`, `1..*`) is written at the ends of the association line. Get the notation right and any class-diagram question becomes a matter of listing the right classes. (Diagram: GeeksforGeeks, "Class Diagram".)*

6. **Draw A class diagram. A token-ring based local area network (LAN) is a network consisting of nodes in which network packets are sent around. Every node has a unique name within the network, and refers to its next node. Different kinds of nodes exist: Workstations are originators of messages; servers and printers are network nodes that can receive messages. Packets contain an originator a destination and content, and are sent around on a network. A LAN is a circular configuration of nodes.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 438 (ET: BIBM)]*


Answer:

   ```
                        +------------------------+
                        |          LAN           |
                        +------------------------+
                        | +nodes : List<Node>    |
                        +------------------------+
                                   | 1
                          contains |
                                   v *
                        +------------------------+
                        |          Node          |<--+
                        +------------------------+   | next
                        | +name : String         |---+  (a node points to
                        | +nextNode : Node       |       the next node, which
                        +------------------------+       forms the ring)
                                   ^
                                   | (inheritance)
            +----------------------+----------------------+
            |                      |                      |
   +-----------------+   +-----------------+   +-----------------+
   |   Workstation   |   |     Server      |   |     Printer     |
   +-----------------+   +-----------------+   +-----------------+
   | +sendPacket()   |   | +receivePacket()|   | +receivePacket()|
   +-----------------+   +-----------------+   +-----------------+
            | originates
            v
   +---------------------------+
   |          Packet           |
   +---------------------------+
   | +originator : String      |
   | +destination : String     |
   | +content : String         |
   +---------------------------+
   ```

   *The `nextNode` self-association is what makes it a **ring**: every node holds a reference to exactly one next node, and following them around returns you to the start.*

   How each sentence of the question becomes part of the diagram

| Sentence | Modelled as |
|---|---|
| "a network consisting of nodes" | `LAN` **1 — \*** `Node`, an aggregation |
| "every node has a unique name" | attribute `name : String` in `Node`, marked `{unique}` |
| "and refers to its next node" | **self-association** `Node → Node`, role `next`, multiplicity 1 |
| "different kinds of nodes exist" | **generalisation**: `Workstation`, `Server`, `Printer` inherit from `Node` |
| "workstations are originators of messages" | `Workstation.sendPacket()`; association `Workstation → Packet` |
| "servers and printers can receive messages" | `receivePacket()` in `Server` and `Printer` |
| "packets contain an originator, a destination and content" | class `Packet` with those three attributes |
| "a LAN is a circular configuration of nodes" | the `next` self-association closes the ring |

   The classes

| Class | Attributes | Methods |
|---|---|---|
| `LAN` | `nodes : List<Node>` | `addNode()`, `removeNode()` |
| `Node` *(abstract)* | `name : String {unique}`, `nextNode : Node` | `forward(Packet)` |
| `Workstation` | — | `sendPacket(Packet)` |
| `Server` | — | `receivePacket(Packet)` |
| `Printer` | — | `receivePacket(Packet)` |
| `Packet` | `originator : String`, `destination : String`, `content : String` | — |

   Points to note
   - The **self-association on `Node`** is the heart of this question. Without it the diagram shows a bag of nodes, not a **ring**.
   - `Node` should be **abstract**: no plain "node" is ever created; every node is a workstation, a server or a printer.
   - `name` carries a `{unique}` constraint, because the question says every node has a unique name within the network.

7. **(খ) একটি লাইব্রেরি ব্যবস্থাপনা সিস্টেম এর জন্যে Use Case Diagram অঙ্কন করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 621 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.)

   ```
                  LIBRARY MANAGEMENT SYSTEM
        +---------------------------------------------+
        |                                             |
        |        (   Search Book   )                  |
   O    |                                             |    O
  /|\---+------> (   Borrow Book  ) <-----------------+---/|\
  / \   |                                             |   / \
 Member |        (   Return Book  )                   | Librarian
        |                                             |
        |        ( Add / Remove Book ) <--------------+
        |                                             |
        +---------------------------------------------+

   Member     -> Search Book, Borrow Book, Return Book
   Librarian  -> Borrow Book (issues it), Add / Remove Book
   ```

   *Both actors are joined to "Borrow Book" because the member requests it and the librarian performs it — one use case may have more than one actor.*

   The actors and their use cases

| Actor | Use cases |
|---|---|
| **Member** | Search Book, Borrow Book, Return Book, Reserve Book, View Account / Fine |
| **Librarian** | Add Book, Remove Book, Issue Book, Receive Return, Collect Fine, Register Member, Generate Report |
| **System / Administrator** (optional secondary actor) | send overdue reminder, calculate fine automatically |

   What each use case does

| Use case | Description |
|---|---|
| Search Book | find a book by title, author or ISBN and see whether a copy is available |
| Borrow Book | a member requests a book; the librarian issues it; the system records the loan and the due date |
| Return Book | the book comes back; the system closes the loan and computes any fine |
| Reserve Book | a member reserves a title that is currently out |
| Add / Remove Book | the librarian maintains the catalogue |
| Collect Fine | the librarian takes payment for an overdue return |
| Register Member | the librarian enrols a new member |

   Relationships that can be shown
   - **`<<include>>`** — Borrow Book, Return Book and Reserve Book all `<<include>>` **Login**, because none of them is possible without authentication.
   - **`<<extend>>`** — **Collect Fine** `<<extend>>`s Return Book: it happens only when the book is overdue.
   - **Generalisation** — a `Student Member` and a `Teacher Member` can both generalise `Member` if their borrowing limits differ.

   Points to note
   - Both actors are attached to **Borrow Book**, because one requests it and the other performs it. A use case may have more than one actor.
   - Actors go **outside** the system boundary, use cases **inside** it.
   - Name every use case with a **verb phrase** that is a goal — "Borrow Book", not "Loan Table".

   ইউজ কেস ডায়াগ্রামের চিহ্নগুলো
   ![Use case diagram notation with actors as stick figures, use cases as ovals, the system boundary as a rectangle, and include and extend relationships](images/use-case-notations-gfg.webp)

   *চারটি উপাদান — **Actor** (কাঠি-মানুষ), **Use case** (ডিম্বাকৃতি), **System boundary** (আয়তক্ষেত্র) এবং **সংযোগ রেখা**। `<<include>>` মানে সবসময় ঘটে, `<<extend>>` মানে শর্তসাপেক্ষে ঘটে। (Diagram: GeeksforGeeks, "Use Case Diagram".)*

8. **How do you model the following situation with a UML class diagram the car fleet of a car rental contains multiple cars, one car belongs to exactly one car fleet.** *[BIWTA; Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)]*


Answer:

   ```
   +----------------------+  1        many  +----------------------+
   |       CarFleet       |<>--------------->|         Car          |
   +----------------------+    contains      +----------------------+
   | +fleetName : String  |                  | +plateNumber : String|
   +----------------------+                  +----------------------+

   multiplicity:  CarFleet  1  ------  many  Car
                  Car       1  ------  1     CarFleet
   ```

   *The filled diamond `<>` on the CarFleet side means **composition**: a car belongs to exactly one fleet, and it has no independent existence outside a fleet. A hollow diamond would mean aggregation, where the part can exist on its own.*

   Reading the question sentence by sentence

| Sentence | What it fixes in the model |
|---|---|
| "the car fleet … **contains multiple cars**" | multiplicity **many (`*`)** on the `Car` end |
| "**one car belongs to exactly one** car fleet" | multiplicity **1** on the `CarFleet` end |
| "contains" / "belongs to" | a **whole–part** relationship, so a diamond, not a plain line |

   Which diamond — composition or aggregation?

| | Aggregation (hollow ◇) | Composition (filled ◆) |
|---|---|---|
| Meaning | "has-a", the part **can** exist on its own | "owns-a", the part **cannot** exist without the whole |
| Lifetime | independent | the part dies with the whole |
| Part shared? | may belong to several wholes | belongs to exactly **one** whole |
| Example | a Department has Professors | a House has Rooms |

   - The decisive words are "**belongs to exactly one** car fleet". A part that can belong to only one whole, with no independent existence in this model, is **composition** — the filled diamond, drawn on the `CarFleet` (whole) side.
   - If the business rule were "a car may be moved between fleets, or exist unassigned", the correct answer would be **aggregation** with a hollow diamond. Stating that distinction is what earns the marks.

   Fuller model
   ```
   +--------------------------+ 1        0..* +------------------------+
   |        CarFleet          |◆--------------|          Car           |
   +--------------------------+   contains    +------------------------+
   | -fleetId : int           |               | -plateNumber : String  |
   | -fleetName : String      |               | -model : String        |
   | -location : String       |               | -isAvailable : boolean |
   +--------------------------+               +------------------------+
   | +addCar(Car)             |               | +rent()                |
   | +removeCar(Car)          |               | +returnCar()           |
   +--------------------------+               +------------------------+
   ```

   Points to note
   - The diamond always sits on the **whole** side, never on the part side.
   - Write both multiplicities. `1` beside `CarFleet` and `*` (or `0..*`) beside `Car` is exactly what the question's two sentences say.

9. **(ক) Typical web-based login system এর জন্য sequence diagram আঁকুন।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 compact it 778 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.)

   ```
   User        Browser          Server         Database
    |             |                |               |
    |-- username  |                |               |
    |   password ->|               |               |
    |             |-- POST /login ->|              |
    |             |                |-- check ----->|
    |             |                |   credentials |
    |             |                |<-- valid / ---|
    |             |                |    invalid    |
    |             |                |               |
    |          [ valid ]           |               |
    |             |<-- 200 OK + ---|               |
    |             |    session     |               |
    |<-- home ----|    token       |               |
    |    page     |                |               |
    |             |                |               |
    |        [ invalid ]           |               |
    |             |<-- 401 "Login -|               |
    |<-- error ---|    failed"     |               |
    |   message   |                |               |
   ```

   *Time runs downward. Each vertical line is an object's lifeline, each horizontal arrow is a message, and the two bracketed blocks are the alternative paths of the `alt` fragment.*

   The participants

| Participant | Role |
|---|---|
| **User** | the actor, drawn as a stick figure |
| **Browser** | the client that renders the form and sends the request |
| **Server** | the web application that handles `/login` |
| **Database** | stores the user records and the hashed passwords |

   The messages in order

| # | From → To | Message | Notes |
|---|---|---|---|
| 1 | User → Browser | enters username and password | |
| 2 | Browser → Server | `POST /login` over HTTPS | a **synchronous** call — solid arrowhead |
| 3 | Server → Database | `SELECT user WHERE username = ?` | a parameterised query, to prevent SQL injection |
| 4 | Database → Server | the user row, or nothing | **return** message — dashed arrow |
| 5 | Server → Server | compare the **hash** of the entered password | a self-call, drawn as a small loop on the lifeline |
| 6a | Server → Browser | `200 OK` + session cookie *(valid)* | inside the `alt` fragment |
| 6b | Server → Browser | `401 Unauthorized` *(invalid)* | the other branch of the `alt` |
| 7 | Browser → User | dashboard page, or the form with an error | |

   Sequence-diagram notation used here

| Notation | Meaning |
|---|---|
| vertical dashed line | **lifeline** — the participant's existence through time |
| thin vertical bar on a lifeline | **activation** — the participant is busy doing something |
| solid line, filled arrowhead | synchronous call (the caller waits) |
| dashed line, open arrowhead | **return** message |
| box labelled `alt` | **alternative** paths, one per condition |
| box labelled `loop` | a repeated interaction, e.g. "retry up to 3 times" |

   Points to note
   - **Time runs downward**, and the horizontal order of lifelines carries no meaning at all. This is the single most important rule of a sequence diagram.
   - The password is checked as a **hash**; the plain password is never stored and never logged.
   - Give the **same error message** for a wrong username and a wrong password — a different message tells an attacker which usernames exist.
   - A real design would add a `loop` fragment for failed-attempt counting and account lockout.

   How a sequence diagram is laid out
   ![A UML sequence diagram with objects across the top, vertical dashed lifelines beneath them, activation bars showing when each object is active, and horizontal arrows for the messages passing between them in time order](images/uml-sequence-example.webp)

   *A sequence diagram reads **downwards in time**. Objects sit across the top; each has a dashed **lifeline** below it; a thin rectangle on a lifeline is an **activation**, the period the object is doing something; solid arrows are calls and dashed arrows are returns. For a login: `User → UI: enter credentials`, `UI → Controller: validate()`, `Controller → Database: query user`, `Database → Controller: record`, `Controller → UI: success/failure`, `UI → User: show page or error`. (Diagram: GeeksforGeeks, "Sequence Diagram".)*

10. **(c) Explain different type of relationships that are used in a UML diagram.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1134-1136 (ET: N/A)]*


    Answer: A UML class diagram shows classes **and the links between them**. UML defines six kinds of link, and the exam question is almost always about telling them apart.

| # | Relationship | Notation | Meaning | Example |
|---|---|---|---|---|
| 1 | **Association** | plain **solid line** (an arrowhead if one-directional) | a general structural "uses" or "has" link between two classes | a `Student` is associated with a `Course` |
| 2 | **Aggregation** | solid line with a **hollow diamond** at the whole | "has-a", where the **part can exist without the whole** | a `Department` has `Professor`s; a professor still exists if the department closes |
| 3 | **Composition** | solid line with a **filled diamond** at the whole | a stronger "has-a": the **part cannot exist without the whole**, and dies with it | a `House` has `Room`s; destroy the house and the rooms are gone |
| 4 | **Generalisation / Inheritance** | solid line with a **hollow triangle** pointing at the parent | "is-a" | a `Car` **is a** `Vehicle` |
| 5 | **Realisation / Implementation** | **dashed** line with a **hollow triangle** pointing at the interface | a class implements an interface | `ArrayList` realises `List` |
| 6 | **Dependency** | **dashed line with an open arrow** | a weak, temporary "uses" — usually a method parameter, a local variable or a return type | `OrderService` depends on `EmailSender` because one method takes it as a parameter |

   How to remember the notation
   ```
   Association   A --------- B          plain line
   Aggregation   A <>------- B          hollow diamond at the WHOLE (A)
   Composition   A <#>------ B          filled diamond at the WHOLE (A)
   Inheritance   A ------|>  B          hollow triangle pointing at the PARENT (B)
   Realisation   A - - -|>  <<I>>       dashed + hollow triangle at the INTERFACE
   Dependency    A - - - ->  B          dashed line, open arrow
   ```
   - **Triangle = is-a. Diamond = has-a. Dashed = weak or an interface.** Those three rules cover all six.

   Aggregation versus composition — the pair most often confused

| | Aggregation (hollow ◇) | Composition (filled ◆) |
|---|---|---|
| Lifetime | independent | the part dies with the whole |
| Can the part be shared? | yes, by several wholes | no, exactly one owner |
| Strength | weak "has-a" | strong "owns-a" |
| Example | Library ◇— Book (the book survives the library) | Order ◆— OrderLine (a line has no meaning without its order) |

   Multiplicity — written at each end of an association

| Notation | Meaning |
|---|---|
| `1` | exactly one |
| `0..1` | optional, at most one |
| `*` or `0..*` | zero or many |
| `1..*` | at least one |
| `2..5` | between two and five |

   Points to note
   - Order of strength: **dependency < association < aggregation < composition**. Pick the weakest one that is still true — a weaker relationship means looser coupling.
   - Generalisation and realisation both use a triangle; the difference is the **line**: solid for class inheritance, dashed for implementing an interface.

   The relationships, drawn
   ![The relationships used in a UML class diagram — association, aggregation, composition, generalisation (inheritance) and dependency — each with the arrowhead and line style that denotes it](images/uml-class-relationships.webp)

   *Learn them by their notation. **Association** — a plain line, "a Customer places an Order". **Aggregation** — a hollow diamond at the whole, a weak "has-a": a Department has Teachers, but the Teachers survive the Department. **Composition** — a filled diamond, a strong "has-a": an Order has OrderLines that die with it. **Generalisation** — a hollow triangle pointing at the parent, "is-a". **Dependency** — a dashed arrow, "uses temporarily". (Diagram: GeeksforGeeks, "Relationships in UML Class Diagram".)*

   ![The main UML diagram types, split into structural diagrams such as class and component, and behavioural diagrams such as use case, sequence and activity](images/uml-diagram-types.webp)

   *UML's fourteen diagram types fall into two families: **structural** (class, object, component, deployment, package) and **behavioural** (use case, sequence, activity, state, communication). (Diagram: GeeksforGeeks, "Unified Modeling Language (UML) Diagrams".)*

11. **Write down the use case diagram for ATM.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162-1163 (ET: N/A)]*


    Answer:

    ```
                          ATM SYSTEM
         +---------------------------------------------+
         |                                             |
         |   ( Insert Card & Enter PIN )               |
    O    |                                             |
   /|\---+-> (    Withdraw Cash    ) -----------+      |
   / \   |                                      |      |
 Customer|   (    Check Balance    ) -----------+----> [ Bank System ]
         |                                      |      |
         |   (    Deposit Cash     ) -----------+      |
         |                                             |
         |   (  Print Mini Statement )                 |
         +---------------------------------------------+

    Customer    -> all five use cases
    Bank System -> Withdraw Cash, Check Balance, Deposit Cash
                   (a secondary actor: it must authorise the money movement)
    ```

    *The Bank System is drawn on the right because it is a **secondary actor** — the ATM calls it, not the other way round. "Insert Card & Enter PIN" is usually `<<include>>`d by every other transaction.*

    The actors

| Actor | Type | Why |
|---|---|---|
| **Customer** | primary | the person the system exists to serve |
| **Bank System** | secondary | the ATM calls it to authenticate and to move money; it never starts anything |
| **Bank technician** | primary (optional) | refills cash, collects deposits, runs diagnostics |

    The use cases

| Use case | What happens |
|---|---|
| **Insert Card & Enter PIN** | read the card, take the PIN, send both to the bank for authentication |
| **Withdraw Cash** | choose an amount, check balance and daily limit, dispense notes, debit the account |
| **Check Balance** | display or print the current balance |
| **Deposit Cash** | accept notes or an envelope, credit the account after verification |
| **Print Mini Statement** | print the last few transactions |
| **Change PIN** | set a new PIN after verifying the old one |
| **Transfer Funds** | move money to another account in the same bank |

    Relationships worth drawing
    - **`<<include>>`** — Withdraw Cash, Check Balance, Deposit Cash and Print Mini Statement all `<<include>>` **Authenticate (Insert Card & Enter PIN)**. None of them can run without it, which is the test for *include*.
    - **`<<extend>>`** — **Print Receipt** `<<extend>>`s Withdraw Cash: it happens only if the customer asks for one.
    - Every money use case is associated with the **Bank System**, because the ATM cannot authorise a debit on its own.

    Points to note
    - Drawing **Authenticate** as a separate `<<include>>`d use case instead of repeating it in every transaction is exactly the kind of reuse the notation is for.
    - Actors stay **outside** the boundary rectangle; use cases stay **inside**.
    - Exception paths — wrong PIN three times, insufficient balance, machine out of cash — belong in the **written** use case description, not as extra ovals.

   The symbols to use
   ![Use case diagram notation — actors, use cases, system boundary, and include and extend relationships](images/use-case-notations-gfg.webp)

   *For an ATM the actors are the **Customer** and the **Bank**; the use cases are Insert Card, Enter PIN, Withdraw Cash, Deposit, Check Balance, Print Receipt. "Enter PIN" is `<<include>>`d by every transaction; "Print Receipt" is an `<<extend>>` because the customer may decline it. (Diagram: GeeksforGeeks, "Use Case Diagram".)*

12. **Draw UML diagram of composite design pattern.** *[BPDB Assistant Engineer (CSE) 2018 compact it 1215 (ET: N/A)]*


    Answer: The **Composite** pattern is a **structural** design pattern that lets a client treat a **single object** and a **group of objects** in exactly the same way.

    ```
                  +-------------------------------+
                  |   Component   <<interface>>   |<---------+
                  +-------------------------------+          |
                  | +operation()                  |          |
                  +-------------------------------+          |
                              ^                              |
                              | (implements)                 | children
             +----------------+-----------------+            | (aggregation)
             |                                  |            |
    +------------------+          +-------------------------+|
    |      Leaf        |          |       Composite         |+
    +------------------+          +-------------------------+
    | +operation()     |          | +children : List<Component>
    +------------------+          | +operation()            |
                                  | +add(Component)         |
                                  | +remove(Component)      |
                                  +-------------------------+
    ```

    *The point of the pattern: `Composite` both **implements** `Component` and **holds** a list of `Component`s. So a composite can contain leaves or other composites, and the client calls `operation()` on all of them in exactly the same way — a file and a folder are treated alike.*

    The participants

| Participant | Role |
|---|---|
| **Component** | the common interface (or abstract class) declaring `operation()`; both leaves and composites implement it |
| **Leaf** | an object with **no children** — the end of the tree. It does the real work in `operation()` |
| **Composite** | an object that **holds a list of Components** and implements `operation()` by calling `operation()` on each child |
| **Client** | talks only to `Component`, and never needs to know which kind it is holding |

    The two relationships to notice
    - `Leaf` and `Composite` both **realise** `Component` — dashed line with a hollow triangle.
    - `Composite` **aggregates** `Component` — a hollow diamond, because the children are themselves `Component`s. **This loop back to the interface is what creates the tree.**

    Code sketch
    ```java
    interface Component { void operation(); }

    class Leaf implements Component {
        private String name;
        Leaf(String name) { this.name = name; }
        public void operation() { System.out.println("Leaf: " + name); }
    }

    class Composite implements Component {
        private List<Component> children = new ArrayList<>();
        public void add(Component c)    { children.add(c); }
        public void remove(Component c) { children.remove(c); }
        public void operation() {
            for (Component c : children) c.operation();   // same call on every child
        }
    }
    ```

    The classic example — a file system
    - `File` is the **Leaf**, `Folder` is the **Composite**, and `getSize()` is the `operation()`. Asking a folder for its size makes it ask each child for its size; a child that is a file answers directly, a child that is a folder recurses. The client writes **one** line of code for both.

    Points to note
    - The whole benefit is **uniformity**: the client has no `if (isFolder)` test anywhere.
    - Other real uses: GUI containers holding widgets and other containers, and an organisation chart of managers and employees.
    - `add()` and `remove()` can be declared in `Component` for full transparency (but then `Leaf` must refuse them), or only in `Composite` for full type safety. Both designs appear in textbooks.

13. **Write the use cases of withdrawing money for ATM card.** *[Agrani Bank Ltd. Officer (ICT) 2017 compact it 1223-1224 (ET: N/A)]*


    Answer: A **use case** describes one complete goal an actor achieves with the system, written as a main success path plus its alternatives. Here is the full written use case for withdrawing money with an ATM card.

| Field | Value |
|---|---|
| **Use case name** | Withdraw Cash |
| **Primary actor** | Customer (card holder) |
| **Secondary actor** | Bank System |
| **Goal** | the customer receives cash and the account is debited correctly |
| **Pre-condition** | the ATM is in service and loaded with cash; the customer holds a valid card |
| **Post-condition (success)** | cash dispensed, account debited by the same amount, transaction recorded, card returned |
| **Trigger** | the customer inserts the card |

    Main success scenario
    ```
    1. The customer inserts the ATM card.
    2. The system reads the card and asks for the PIN.
    3. The customer enters the PIN.
    4. The system sends card and PIN to the Bank System, which authenticates them.
    5. The system displays the transaction menu.
    6. The customer selects "Withdraw Cash".
    7. The system asks for the amount.
    8. The customer enters the amount.
    9. The system checks the amount against the account balance, the daily
       withdrawal limit, and the cash available in the machine.
   10. The Bank System authorises the debit.
   11. The system dispenses the cash and debits the account.
   12. The system asks whether a receipt is wanted, and prints it if so.
   13. The system ejects the card and returns to the idle screen.
    ```

    Alternative and exception flows

| # | Condition | What the system does |
|---|---|---|
| 3a | Wrong PIN entered | show an error and allow a retry; after **3 failed attempts** the card is retained or blocked, and the transaction ends |
| 8a | Amount is not a multiple of the note denomination | reject and ask again |
| 9a | Insufficient balance | show "insufficient funds", offer another amount or cancel |
| 9b | Daily withdrawal limit exceeded | show the limit and reject the amount |
| 9c | Machine out of cash | show "service unavailable", return the card, end the transaction |
| 10a | Bank System unreachable | cancel the transaction, return the card, **debit nothing** |
| 11a | Cash jams during dispensing | reverse the debit automatically and log the incident |
| — | Customer presses Cancel at any step | return the card and end the transaction with no debit |
| — | Customer does not take the cash or the card | the machine retracts it after a timeout and logs it |

    Related use cases
    - `<<include>>` **Authenticate Card and PIN** — every ATM transaction needs it.
    - `<<extend>>` **Print Receipt** — optional, only if the customer asks.

    Points to note
    - The rule that matters most: **debit and dispense must be one atomic transaction.** If either half fails, the other must be reversed — step 11a above.
    - A use case must cover its **exception paths**. Listing only the happy path (steps 1–13) loses most of the marks.
    - The use case describes **what** the system does, never how the screens or database tables are built.

14. **Draw a high level use case diagram: Use case diagram for a visitor who want to login a page by using username password.** *[DESCO Assistant Engineer (CSE) 2016 compact it 1268 (ET: N/A)]*


    Answer:

    ```
                        LOGIN SYSTEM
         +------------------------------------------------+
         |                                                |
    O    |   ( Enter Username & Password )                |
   /|\---+------------> |                                 |
   / \   |              v                                 |
 Visitor |   (    Validate Credentials    )               |
         |         /              \                       |
         |   valid/                \invalid               |
         |       v                  v                     |
         |  ( Access Granted )  ( Access Denied )         |
         |                                                |
         +------------------------------------------------+
    ```

    *At a "high level" the diagram shows only what the visitor can do and the two possible outcomes — no screens, no database tables and no error codes.*

    The elements

| Element | In this diagram |
|---|---|
| **Actor** | `Visitor` — outside the system boundary |
| **System boundary** | the rectangle labelled "Login System" |
| **Use cases** | Enter Username & Password, Validate Credentials, Access Granted, Access Denied |
| **Association** | the solid line from Visitor to "Enter Username & Password" |

    What "high level" means here
    - A **high-level** use case diagram shows only the actor, the system boundary and the main goals. It deliberately leaves out screens, field names, database tables, error codes and the order of steps.
    - So the whole login is **one goal** — "log in" — with two possible outcomes. Showing session tokens, password hashing or a lockout counter would be a **low-level** diagram and would be wrong for this question.

    The flow in words
    - The visitor enters a username and password → the system validates them against the stored (hashed) credentials → **valid**: access is granted and the visitor reaches the protected page; **invalid**: access is denied and the visitor is asked to try again.

    Extensions a fuller diagram would add
    - `<<extend>>` **Forgot Password** — only when the visitor clicks that link.
    - `<<extend>>` **Lock Account** — only after a set number of failed attempts.
    - `<<include>>` **Log the attempt** — performed on every login, successful or not.

    Points to note
    - Keep actors **outside** the boundary and use cases **inside**.
    - A use case diagram shows **no sequence and no decision logic**. The valid/invalid split above is a readability aid; strictly, the two outcomes belong in the written use case description or in an **activity diagram**.
    - Name each use case with a **verb phrase** stating a goal.

## Software Architecture & Design Patterns (MVC) (13)

1. **Why is it essential to maintain proper MVC structure in web applications?** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1333 (ET: BUET)]*


Answer: Keeping a proper MVC structure matters because it is what keeps a web application **changeable**. Without it, the data access, the business rules and the HTML end up in one file, and every change risks breaking something unrelated.

   The reasons, in order of importance

   1. **Separation of concerns.** Each part has exactly one job — the `Model` holds the data and the business rules, the `View` only displays, the `Controller` only decides what to do with an input. Because of this, a change in one part rarely forces a change in the others. Redesigning the page does not touch the tax calculation.

   2. **Parallel development.** A front-end developer can build the View while a back-end developer builds the Model, at the same time, without conflicting edits in the same file. On a team this alone is worth the structure.

   3. **Testability.** Business logic that lives in the Model can be **unit-tested without a browser**. Logic mixed into a page can only be tested by clicking through the UI, which is slow, fragile and usually skipped.

   4. **Reusability — one Model, many Views.** The same Model can serve a web page, a mobile app and a public JSON API. If the rules were written inside the HTML, each client would need its own copy, and the copies would drift apart.

   5. **Maintainability and onboarding.** The structure is predictable: anyone joining the project knows where to look for a validation rule or a page template. Bug-fixing becomes a search in one known place instead of the whole codebase.

   6. **Security.** Input validation and authorisation sit in one layer (Controller/Model) instead of being scattered through the views, so a check cannot be forgotten on one page.

   7. **Framework support.** Laravel, Django, Rails, Spring MVC and ASP.NET MVC all assume this layout. Following it means routing, validation, ORM and templating work as designed; fighting it means losing those features.

   What happens without it
   - Database queries inside HTML pages, business rules duplicated in several pages, no way to unit test, and a redesign that forces the logic to be rewritten. This is the "big ball of mud" that MVC exists to prevent.

   Points to note
   - The rule that matters most in practice: **the View must never talk to the Model directly, and the Model must never know a View exists.** Every message goes through the Controller.
   - Keep controllers thin. A controller that grows business logic has quietly become the Model, and the benefits are lost.

   The three parts and why they stay apart
   ![The MVC architecture: the model holding data and business rules, the view displaying it to the user, and the controller receiving user input and updating the model and view](images/mvc-architecture.webp)

   ***Model** = data and business rules, **View** = what the user sees, **Controller** = the part that takes input and decides what happens. Keeping them apart pays off in four ways: a designer can change the View without touching logic; the same Model can serve a web page and a mobile API; each part can be unit-tested alone; and several developers can work in parallel without colliding. Mix them and every change touches every file. (Diagram: GeeksforGeeks, "MVC Design Pattern".)*

2. **What is MVC? Write down the MVC design pattern.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 502 (ET: N/A)]*


Answer: **MVC (Model-View-Controller)** is an architectural pattern that splits an application into **three** connected parts, each with one clear responsibility, so that each can be changed without disturbing the others.

   ![The Model-View-Controller pattern: the user's input goes to the controller, the controller updates the model, the model notifies the view, and the view renders the result back to the user](images/mvc-architecture.webp)

   *Each part has exactly one job: the **Model** holds the data and the business rules, the **View** only displays, and the **Controller** only decides what to do with an input. (Diagram: GeeksforGeeks, "MVC Design Pattern".)*

   The three components

| Component | Responsibility | What it must NOT do | Example in a shop site |
|---|---|---|---|
| **Model** | holds the data and the business rules; talks to the database; answers requests for information | know anything about HTML or about which View exists | `Product`, `Order`, `Customer`; "discount is 10% above 5000 Tk" |
| **View** | displays the Model's data to the user; passes user input to the Controller. It is **passive** | change data, or contain business rules | the product page, the cart page, the invoice template |
| **Controller** | receives the input, interprets it, updates the Model, chooses which View to render | format output, or hold business rules | `checkout()`, `login()`, `addToCart()` |

   The flow of one request
   ```
   1. The user acts on the VIEW          (clicks "Place order")
   2. The View passes the input to the CONTROLLER
   3. The Controller interprets it and updates the MODEL
   4. The Model notifies the View that the data changed
   5. The View asks the Model for the data it needs
   6. The View renders the new page back to the user
   ```

   Advantages
   - Clear separation of concerns, so the code stays maintainable.
   - UI and business logic can be developed **in parallel** by different people.
   - Easier **unit testing**, because the Model can be tested with no UI at all.
   - **One Model can serve several Views** — web, mobile and API.

   Disadvantages
   - Extra structure is overkill for a very small application.
   - Needs more design and planning up front.
   - Harder for beginners to learn than putting everything in one file.

   Points to note
   - Frameworks that use it: Laravel and CodeIgniter (PHP), Django (Python, which calls it MVT), Spring MVC (Java), ASP.NET MVC, Ruby on Rails.
   - Related patterns: **MVP** (a Presenter sits between, and the View is fully passive) and **MVVM** (a ViewModel with two-way data binding, used in Angular and WPF).

3. **Name of few architecture in design pattern.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 503 (ET: N/A)]*


Answer: The question asks for **architectural patterns** — the large-scale patterns that decide how a whole system is organised, as opposed to the small object-level design patterns such as Singleton or Observer.

   Common architectural patterns

| # | Pattern | Idea in one line | Typical use |
|---|---|---|---|
| 1 | **MVC** (Model-View-Controller) | split into data, display and input handling | web applications — Laravel, Django, Spring MVC |
| 2 | **MVP** (Model-View-Presenter) | like MVC but the View is fully passive; the Presenter does all the talking | older Android apps, desktop apps |
| 3 | **MVVM** (Model-View-ViewModel) | a ViewModel with two-way data binding to the View | Angular, WPF, modern Android |
| 4 | **Layered / N-tier** | stacked layers (presentation → business → data), each talking only to the one below | enterprise and banking systems |
| 5 | **Client–Server** | a central server provides a service, many clients consume it | email, databases, the web itself |
| 6 | **Microservices** | many small, independently deployable services, each owning its own data | large systems needing independent scaling |
| 7 | **Event-driven** | components communicate by publishing and subscribing to events | real-time systems, notification pipelines |
| 8 | **Repository** | one central store that all components read from and write to | compilers, IDEs, data warehouses |
| 9 | **Pipe and filter** | data passes through a chain of independent processing steps | Unix shell pipelines, ETL, compilers |
| 10 | **Broker / Service-Oriented (SOA)** | a broker routes requests to the right service | distributed enterprise systems |
| 11 | **Peer-to-peer** | every node is both client and server | BitTorrent, blockchain |
| 12 | **Monolithic** | the whole application built and deployed as one unit | small and medium applications |

   The short answer if only a few names are wanted
   - **MVC, MVVM, Layered (N-tier), Client–Server, Microservices, Event-driven.**

   Points to note
   - Do not mix the two levels. **Architectural patterns** shape the whole system (MVC, layered, microservices); **design patterns** shape a few classes (Singleton, Factory, Observer, Strategy).
   - One system usually uses several at once: a microservice can be internally layered, and each service can use MVC.

4. **What is software design pattern? What are the advantages?** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 471 (ET: N/A)]*


Answer:

   What a software design pattern is
   - A **design pattern** is a **reusable, proven, general solution to a problem that keeps coming up** in software design.
   - It is **not finished code** and not a library you can import. It is a **template** — a description of the problem, the solution's structure, and the trade-offs — that you adapt to your own situation.
   - Patterns came out of the observation that experienced designers kept solving the same problems the same way. The 1994 "Gang of Four" book collected 23 of them and gave each a name.

   The three categories

| Category | What it deals with | Examples |
|---|---|---|
| **Creational** | how objects are created | Singleton, Factory Method, Abstract Factory, Builder, Prototype |
| **Structural** | how classes and objects are composed into larger structures | Adapter, Decorator, Facade, Composite, Proxy, Bridge, Flyweight |
| **Behavioural** | how objects communicate and share responsibility | Observer, Strategy, Command, Template Method, Iterator, State, Chain of Responsibility |

   Advantages
   - **Proven solutions, not guesses.** The pattern has already been tried in many systems, so its failure modes are known.
   - **Saves time.** You do not re-solve a standard problem from first principles.
   - **A shared vocabulary.** Saying "use an Observer here" conveys a whole design in two words. This is the single biggest practical benefit on a team.
   - **More flexible and maintainable code.** Most patterns exist precisely to isolate the part that is likely to change.
   - **Easier to understand and hand over.** A new developer who knows the patterns recognises the structure immediately.
   - **Better reusability** of both the design and the classes built from it.
   - **Supports good design principles** — patterns are concrete ways of achieving loose coupling and high cohesion.

   Disadvantages worth one line
   - Applying a pattern where it is not needed adds classes and indirection for nothing. A pattern is a tool for a specific problem, not a mark of quality.

   Points to note
   - Exam-ready definition: *a reusable template solution to a recurring design problem, describing the problem, the solution and the consequences.*
   - Know the three categories and two or three examples from each — that is what most questions ask for.

5. **Define design pattern. Write about singleton pattern.** *[BREB Assistant Programmer 18.02.2023 compact it 469 (ET: N/A)]*


Answer:

   What a design pattern is
   - A **design pattern** is a reusable, proven **template solution** to a design problem that occurs again and again. It is a description of a structure to adapt, not code to copy. Patterns fall into three groups: **creational**, **structural** and **behavioural**.

   The Singleton pattern
   - **Category:** creational.
   - **Intent:** make sure a class has **exactly one instance** in the whole application, and give one global point of access to it.
   - **How it works, in three rules:**
     1. the constructor is made **private**, so nobody outside can write `new`;
     2. the class keeps **one private static reference** to its own single instance;
     3. a **public static method** (`getInstance()`) returns that instance, creating it the first time only.

   ```java
   class DatabaseConnection {
       private static DatabaseConnection instance;   // the single instance

       private DatabaseConnection() { }              // nobody else can create one

       public static DatabaseConnection getInstance() {
           if (instance == null) {                   // created on first use only
               instance = new DatabaseConnection();
           }
           return instance;
       }
   }

   // usage - both variables point to the SAME object
   DatabaseConnection a = DatabaseConnection.getInstance();
   DatabaseConnection b = DatabaseConnection.getInstance();
   // a == b  is true
   ```

   Thread safety — the part that is usually missed
   - The version above is **lazy** and **not thread-safe**: two threads can both find `instance == null` and create two objects. The common fixes:

| Approach | How | Note |
|---|---|---|
| Synchronized method | `public static synchronized getInstance()` | safe, but every call pays the lock cost |
| Eager initialisation | `private static final X instance = new X();` | safe via class loading, but created even if never used |
| Double-checked locking | check null, lock, check again | fast; the field **must** be `volatile` |
| Static inner holder class | the JVM loads the holder only on first use | lazy **and** thread-safe, no locking |
| `enum` singleton | `enum X { INSTANCE; }` | simplest; also safe against serialisation and reflection |

   Where it is used
   - Database connection or connection pool, configuration manager, logger, cache, thread pool, device driver handle — anything where **two copies would be wrong or wasteful**.

   Drawbacks
   - It is **global state**, so it creates tight coupling: many classes come to depend on it.
   - It makes **unit testing hard**, because the single instance carries state between tests and cannot easily be replaced by a fake.
   - Careless implementations break under **multithreading**.

   Points to note
   - "One instance" is the whole point — if two objects would be harmless, you do not need a Singleton.
   - In modern code, **dependency injection** is often preferred: you still have one instance, but the container supplies it, so it can be replaced in tests.

6. **We are going to create a Shape interface and concrete classes implementing the Shape interface. A facade class ShapeMaker is defined as a next step. ShapeMaker class uses the concrete classes to delegate user calls to these classes. FacadePatternDemo, our demo class, will use ShapeMaker class to show the results.** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 450 (ET: BUET)]*


Answer: What is described is the **Facade design pattern** — a **structural** pattern that puts **one simplified interface in front of a complicated subsystem**.

   ```
                 +-------------------------+
                 |  Shape   <<interface>>  |
                 +-------------------------+
                 | +draw()                 |
                 +-------------------------+
                             ^
                             | (implements)
                  +----------+----------+
                  |                     |
           +--------------+      +--------------+
           |    Circle    |      |    Square    |
           +--------------+      +--------------+
           | +draw()      |      | +draw()      |
           +--------------+      +--------------+
                  ^                     ^
                  |                     |
                  +----------+----------+
                             | uses
                 +-------------------------+
                 |       ShapeMaker        |   <- the FACADE
                 +-------------------------+
                 | +drawCircle()           |
                 | +drawSquare()           |
                 +-------------------------+
                             ^
                             | calls only this
                        +---------+
                        | Client  |
                        +---------+
   ```

   *The facade's whole purpose: the client talks **only** to `ShapeMaker` and never has to know that `Circle` and `Square` exist. One simple door in front of a complicated room.*

   The parts in this question

| Part | Role in the pattern |
|---|---|
| `Shape` | the **subsystem interface** — declares `draw()` |
| `Circle`, `Square` | the **concrete subsystem classes** that do the real work |
| `ShapeMaker` | the **Facade** — one simple class the client talks to |
| `FacadePatternDemo` | the **Client** — uses only `ShapeMaker` |

   Code
   ```java
   interface Shape { void draw(); }

   class Circle implements Shape {
       public void draw() { System.out.println("Circle::draw()"); }
   }
   class Square implements Shape {
       public void draw() { System.out.println("Square::draw()"); }
   }

   class ShapeMaker {                       // THE FACADE
       private Shape circle = new Circle();
       private Shape square = new Square();

       public void drawCircle() { circle.draw(); }
       public void drawSquare() { square.draw(); }
   }

   public class FacadePatternDemo {         // THE CLIENT
       public static void main(String[] args) {
           ShapeMaker shapeMaker = new ShapeMaker();
           shapeMaker.drawCircle();
           shapeMaker.drawSquare();
       }
   }
   ```

   Output
   ```
   Circle::draw()
   Square::draw()
   ```

   Why the pattern is useful here
   - The client never writes `new Circle()` and never imports `Shape`. It knows **one** class.
   - A new shape can be added, or an existing one replaced, by changing **only** `ShapeMaker`. No client code changes.
   - It reduces coupling between the client and the subsystem — which is exactly what the pattern is for.

   Points to note
   - A facade **does not hide** the subsystem; a client that needs the full power can still use `Circle` directly. It only offers an easier door.
   - Do not confuse it with **Adapter** (changes an interface so two incompatible things fit) or **Proxy** (same interface, but controls access). Facade **simplifies**; Adapter **converts**; Proxy **guards**.

7. **Imagine a scenario where new child classes are introduced frequently from a basic class. The method calling sequences for every child class are the same but the implementation is different among the child classes. Here which design pattern would you like to apply? Explain the reasons with examples to support your answer.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 639 (ET: N/A)]*


Answer: The **Template Method pattern** fits this scenario.

   Why it fits — read the clues in the question
   - *"The method calling sequence for every child class is the same"* → the **algorithm's skeleton is fixed**.
   - *"the implementation is different among the child classes"* → the **individual steps vary**.
   - *"new child classes are introduced frequently"* → adding a new variation must not require editing existing code.
   - A pattern that fixes the order once in a base class and leaves the steps to subclasses is exactly the Template Method.

   How it works
   - A **base class** defines a method — the *template method* — that calls the steps in a fixed order. The template method is usually `final`, so no subclass can change the order.
   - Each step is an abstract (or default) method. **Subclasses override the steps**, never the order.

   ```java
   abstract class ReportGenerator {

       // THE TEMPLATE METHOD - the fixed sequence, final so it cannot be changed
       public final void generate() {
           fetchData();
           formatData();
           exportReport();
       }

       protected void fetchData() {                  // a common default step
           System.out.println("Fetching data from the database...");
       }

       protected abstract void formatData();         // varies per subclass
       protected abstract void exportReport();       // varies per subclass
   }

   class PDFReport extends ReportGenerator {
       protected void formatData()   { System.out.println("Formatting as PDF tables"); }
       protected void exportReport() { System.out.println("Writing report.pdf"); }
   }

   class ExcelReport extends ReportGenerator {
       protected void formatData()   { System.out.println("Formatting as Excel sheets"); }
       protected void exportReport() { System.out.println("Writing report.xlsx"); }
   }
   ```

   Using it
   ```java
   ReportGenerator r = new PDFReport();
   r.generate();
   ```
   ```
   Fetching data from the database...
   Formatting as PDF tables
   Writing report.pdf
   ```
   - Adding a `CSVReport` means writing one new class. **No existing class is touched** — this is the Open/Closed Principle in action.

   Why not the alternatives

| Pattern | Why it does not fit here |
|---|---|
| **Strategy** | it swaps a *whole* algorithm at runtime through composition. Here the algorithm's **order is fixed and shared** — only the steps differ — so inheritance with a fixed skeleton is the better match. |
| **Factory Method** | it decides *which object to create*, not how a fixed sequence of steps runs. |
| **Abstract Factory** | it creates families of related objects; there is no family of objects here. |
| **Decorator** | it adds behaviour around an object at runtime; here the behaviour is chosen by subclass, not wrapped. |

   Points to note
   - The two patterns are often confused. One line to separate them: **Template Method fixes the order and varies the steps (inheritance); Strategy varies the whole algorithm (composition).**
   - Mark the template method `final`. If a subclass can reorder the steps, the pattern's guarantee is gone.
   - It is a **behavioural** pattern, and the classic real example is a framework calling your code — `onCreate()`, `onStart()`, `onResume()` in Android.

8. **(ক) 'ATM machine' এর Software Structure আঁকুন।** *[Software Assistant Programmer 13.10.2022 compact it 710 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.) An ATM's software is built as a **layered structure**: each layer talks only to the layer directly below it.

   ```
   +----------------------------------------------------+
   |            USER INTERFACE LAYER                    |
   |   screen, keypad, menus, receipts                  |
   +----------------------------------------------------+
                          |
                          v
   +----------------------------------------------------+
   |          TRANSACTION CONTROLLER                    |
   |   decides what happens next, enforces the rules    |
   +----------------------------------------------------+
        |                  |                    |
        v                  v                    v
   +-------------+  +----------------+  +--------------------+
   |   AUTH      |  |  TRANSACTION   |  |   HARDWARE LAYER   |
   |  MODULE     |  |    MODULE      |  |  card reader,      |
   | card + PIN  |  | withdraw,      |  |  cash dispenser,   |
   |             |  | deposit,       |  |  printer           |
   +-------------+  | balance        |  +--------------------+
                    +----------------+
                          |
                          v
                  +--------------------+
                  |   BANK DATABASE    |
                  |  (over a secure    |
                  |   network link)    |
                  +--------------------+
   ```

   *Layered structure: each layer talks only to the layer directly below it, so the screen design can change without touching the transaction rules, and the hardware can be replaced without touching either.*

   What each layer does

| Layer | Responsibility | Typical components |
|---|---|---|
| **User interface** | show menus, read the keypad, print receipts. It holds **no business rules** | screen manager, keypad handler, receipt formatter, language selection |
| **Transaction controller** | the brain: decides what happens next, enforces the rules, keeps the session state | session manager, menu logic, timeout handling, transaction sequencing |
| **Authentication module** | verify card and PIN, count failed attempts, retain or block a card | card validator, PIN encryption, attempt counter |
| **Transaction module** | carry out withdraw, deposit, balance enquiry, transfer, mini statement | each transaction type as its own component; limit and balance checks |
| **Hardware abstraction layer** | drive the physical devices through a uniform interface | card reader driver, cash dispenser driver, note counter, printer driver, camera |
| **Communication / security layer** | talk to the bank host over an encrypted link | message formatting (ISO 8583), encryption, timeout and retry |
| **Bank database** | the real accounts — **outside the ATM**, reached over the network | account balances, transaction log |

   Why it is built in layers
   - **The screen design can change** — new language, new layout — without touching any transaction rule.
   - **The hardware can be replaced** — a new dispenser or printer — by changing only its driver in the hardware layer.
   - **Security is concentrated.** PIN handling and encryption live in one place, where they can be audited, instead of being spread through the code.
   - **Each layer can be tested on its own**, with the layer below replaced by a simulator. This matters because a real ATM cannot be used as a test rig.

   Points to note
   - The **account data is not inside the ATM**. The ATM holds only the session; every balance and every debit comes from the bank host over an encrypted link.
   - The most important rule in the whole design: **dispensing cash and debiting the account must be one atomic transaction.** If the dispenser jams after the debit, the debit must be reversed automatically.
   - A real ATM also runs a **journal/audit log** and an **error and recovery module** alongside these layers.

9. **(ii) Design the communication for the user login system for an MVC pattern framework.** *[NESCO Assistant Manager (ICT) 2021 compact it 907 (ET: BUET)]*


Answer: (Answered in English, as required for IT topics.)

   ```
   User            View          Controller         Model
    |               |                |                |
    |-- username ->|                 |                |
    |   password    |                |                |
    |               |-- submitLogin ->|               |
    |               |   (credentials) |               |
    |               |                 |-- validate -->|
    |               |                 |    User()     |
    |               |                 |<-- valid / ---|
    |               |                 |    invalid    |
    |               |<-- show result -|                |
    |<-- success or |                 |                |
    |   error page  |                 |                |
   ```

   *Notice what never happens: the **View never talks to the Model directly**, and the Model never knows a View exists. Every message passes through the Controller, which is what keeps the three parts replaceable.*

   The communication, step by step

| # | From → To | Message | What happens |
|---|---|---|---|
| 1 | User → **View** | types username and password, clicks Login | the login form collects the input |
| 2 | View → **Controller** | `submitLogin(username, password)` | the View only forwards; it makes no decision |
| 3 | Controller → Controller | basic input checks | empty fields, length, format, CSRF token |
| 4 | Controller → **Model** | `validateUser(username, password)` | the Controller asks; it does not query the database itself |
| 5 | Model → database | look up the user, compare the **hashed** password | all business rules live here: is the account locked, expired, verified? |
| 6 | Model → **Controller** | `valid` + the user object, or `invalid` | a plain result, with no HTML in it |
| 7 | Controller → **View** | choose the View and pass the data | on success: create the session, redirect to the dashboard. On failure: increment the failed-attempt count, pass an error message |
| 8 | View → **User** | renders the dashboard, or the form with an error | the View only formats; it changes nothing |

   Who is responsible for what

| Component | In this login system |
|---|---|
| **Model** | `User` entity; `validateUser()`; password hashing and comparison; account-lock rules; database access |
| **View** | `login.blade.php` / `login.html`; the form; the error message area; the dashboard page |
| **Controller** | `AuthController`: `showLoginForm()`, `login()`, `logout()`; input validation; session creation; redirect decisions |

   Design rules this communication follows
   - The **View never queries the Model directly** — otherwise business rules leak into the pages.
   - The **Model never knows which View exists** — so the same login logic serves the web page and a mobile API.
   - The **Controller holds no business rules** — it only routes, validates input and chooses a View. A controller that starts checking account-lock rules has become the Model.

   Points to note
   - Never return a different error message for "wrong user" and "wrong password" — that tells an attacker which usernames exist.
   - The password is compared as a **hash**; the plain password is never stored and never logged.
   - On success, regenerate the session ID to prevent session fixation.

   The flow to design
   ![MVC showing the controller receiving input, the model holding data and the view presenting results](images/mvc-architecture.webp)

   *A login in MVC: the **View** shows the form; the **Controller** receives the posted username and password; the **Controller** asks the **Model** to check them against the user table; the Model returns true or false; the Controller either starts a session and redirects to the dashboard View, or returns the login View with an error message. No SQL in the View, no HTML in the Model. (Diagram: GeeksforGeeks, "MVC Design Pattern".)*

10. **(i) MVC framework কী? এর সুবিধাগুলো লিখুন।** *[BPSC Assistant Network Engineer 2020 compact it 960 (ET: N/A)]*


    Answer: (Answered in English, as required for IT topics.)

    What the MVC framework is
    - **MVC (Model-View-Controller)** is an architectural pattern — and the base of many web frameworks — that divides an application into **three** parts, each with one responsibility:
      - **Model** — the data and the business rules; it talks to the database and answers questions about the data. It knows nothing about the screen.
      - **View** — the presentation layer; it only displays what it is given. It holds no business rules.
      - **Controller** — receives the user's input, decides what to do, asks the Model to act, and chooses which View to render.

    The flow of one request
    ```
    User -> VIEW -> CONTROLLER -> MODEL -> (database)
                         |          |
                         |          +-- returns data
                         +-- picks the VIEW and passes the data -> rendered page -> User
    ```

    Advantages

| # | Advantage | Why it follows from the structure |
|---|---|---|
| 1 | **Separation of concerns** | each part has one job, so a change in one rarely touches the others |
| 2 | **Easier maintenance** | a bug has a predictable home — a rule is in the Model, a layout problem is in the View |
| 3 | **Parallel development** | the UI team and the logic team work at the same time without editing the same files |
| 4 | **Testability** | the Model can be unit-tested with no browser and no UI |
| 5 | **Reusability** | one Model can serve a web page, a mobile app and a JSON API |
| 6 | **Multiple views of the same data** | a table, a chart and a PDF can all read the same Model |
| 7 | **Faster development with a framework** | routing, validation, ORM and templating come ready-made |
| 8 | **Better security** | validation and authorisation live in one layer instead of being scattered |
| 9 | **Easier onboarding** | the folder structure is standard, so a new developer knows where to look |
| 10 | **SEO-friendly URLs** | MVC frameworks route clean URLs by default |

    Disadvantages, in one line
    - Too heavy for a very small application, needs planning up front, and has a learning curve.

    Points to note
    - Frameworks built on it: **Laravel, CodeIgniter** (PHP), **Django** (Python, called MVT), **Spring MVC** (Java), **ASP.NET MVC**, **Ruby on Rails**.
    - The rule that holds it together: the **View never talks to the Model directly**.

   MVC কাঠামো
   ![The MVC pattern with model, view and controller and the flow of a request between them](images/mvc-architecture.webp)

   *সুবিধা — কাজ ভাগ হয়ে যায় (separation of concerns), একই Model একাধিক View-তে ব্যবহার করা যায়, আলাদা আলাদা অংশ আলাদাভাবে পরীক্ষা করা যায়, দল সমান্তরালে কাজ করতে পারে, এবং পরিবর্তন করলে তার প্রভাব এক জায়গাতেই সীমাবদ্ধ থাকে। (Diagram: GeeksforGeeks, "MVC Design Pattern".)*

11. **MVC framework কী? MVC Framework এর সুবিধাসমূহ লিখুন?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1021 (ET: N/A)]*


    Answer: (Answered in English, as required for IT topics.)

    What the MVC framework is
    - **MVC** stands for **Model-View-Controller**. It is a design pattern — and the foundation of most web frameworks — that divides an application into **three** parts so that the data, the display and the control logic can each be changed on their own.

| Part | Holds | Example in a bank application |
|---|---|---|
| **Model** | the data and all business rules; database access | `Account`, `Transaction`; "a withdrawal cannot exceed the balance" |
| **View** | the user interface; display only | the balance page, the transfer form, the statement template |
| **Controller** | receives input, decides what to do, picks the View | `transfer()`, `login()`, `showStatement()` |

    How one request travels
    ```
    1. user acts on the VIEW
    2. the VIEW hands the input to the CONTROLLER
    3. the CONTROLLER updates or queries the MODEL
    4. the MODEL applies the business rules and returns the result
    5. the CONTROLLER chooses a VIEW and gives it the data
    6. the VIEW renders the page back to the user
    ```

    Advantages
    - **Separation of concerns** — the single biggest benefit. Each part has one job, so a change to the page design does not touch the interest calculation.
    - **Cleaner, more maintainable code**, with a predictable place for everything.
    - **Faster parallel development** — the UI team and the logic team work at the same time.
    - **Reusability** — the same Model can drive a web page, a mobile app and a public API.
    - **Easier testing** — the business logic in the Model is unit-testable without any UI.
    - **Multiple views of one Model** — table, chart and PDF from the same data.
    - **Better security** — input validation and authorisation sit in one layer, so a check cannot be forgotten on one page.
    - **Framework support** — routing, ORM, validation and templating all come ready-made.
    - **Easier onboarding**, because the structure is a standard one every developer recognises.

    Disadvantages, briefly
    - Unnecessary complexity for a very small site; more files to navigate; a learning curve for beginners.

    Points to note
    - Examples of MVC frameworks: **Laravel, CodeIgniter, Django, Spring MVC, ASP.NET MVC, Ruby on Rails**.
    - Keep the controller **thin**. Once a controller starts holding business rules, the separation is already broken.

   কাঠামোটি দেখে নিন
   ![Model, view and controller with the request flowing from the user through the controller to the model and back out through the view](images/mvc-architecture.webp)

   *MVC একটি architectural pattern যা অ্যাপ্লিকেশনকে তিনটি দায়িত্বে ভাগ করে — তথ্য (Model), উপস্থাপন (View) এবং নিয়ন্ত্রণ (Controller)। Laravel, Django, ASP.NET MVC, Spring MVC — সবই এই কাঠামোর উপর দাঁড়ানো। (Diagram: GeeksforGeeks, "MVC Design Pattern".)*

12. **What is MVC? Write down the MVC design pattern.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1175-1176 (ET: N/A)]*


    Answer: **MVC (Model-View-Controller)** is an architectural pattern that separates an application's **data**, its **user interface** and its **control logic** into three components, each able to change without forcing changes in the other two.

    ![The Model-View-Controller pattern: user input goes to the controller, the controller updates the model, the model notifies the view, and the view renders back to the user](images/mvc-architecture.webp)

    *MVC separates **what the data is** (Model) from **how it looks** (View) and **what to do about an input** (Controller), so a change to one rarely forces a change to the others. (Diagram: GeeksforGeeks, "MVC Design Pattern".)*

    The three components

| Component | Responsibility | Must not |
|---|---|---|
| **Model** | manages the data and the business rules; reads and writes the database; answers requests for information | contain any HTML, or know which View exists |
| **View** | displays the Model's data and passes the user's input onward; it is **passive** | change data or hold business rules |
| **Controller** | interprets the input, updates the Model, selects the View to render | hold business rules or format output |

    The pattern, step by step
    ```
    1. the user acts on the VIEW
    2. the VIEW sends the input to the CONTROLLER
    3. the CONTROLLER updates the MODEL
    4. the MODEL notifies the VIEW that the data changed
    5. the VIEW asks the MODEL for the data it needs
    6. the VIEW renders the updated page to the user
    ```

    Why it is used
    - **Separation of concerns** → maintainable code.
    - **Parallel development** → UI and logic teams work at the same time.
    - **Testability** → the Model is unit-testable without a UI.
    - **Reusability** → one Model serves a web page, a mobile app and an API.

    Limitations
    - Too much structure for a tiny application; needs design effort up front; a learning curve.

    Points to note
    - Used by **Laravel, CodeIgniter, Django, Spring MVC, ASP.NET MVC** and **Ruby on Rails**.
    - Related patterns: **MVP**, where a Presenter does all the work and the View is completely passive, and **MVVM**, which adds two-way data binding through a ViewModel.

13. **Explain desin pattern MVC with appropriate figure.** *[NESCO Manager (Software) 2018 compact it 1209 (ET: N/A)]*


    Answer: **MVC (Model-View-Controller)** is an architectural design pattern that divides an application into three parts — the **Model** (data and business rules), the **View** (what the user sees) and the **Controller** (what to do with the user's input) — so that each one can be changed independently.

    ```
                       (1) request
         User  ------------------------>  CONTROLLER
           ^                                  |
           |                                  | (2) update
           |                                  v
           |                               MODEL
           |                                  |
           |                                  | (3) notify "data changed"
           |                                  v
           |     (5) display               VIEW
           +--------------------------------  |
                                              | (4) fetch the data it needs
                                              +----> MODEL
    ```

    *The five numbered steps are one full round trip. The controller never formats anything and the view never changes anything — that separation is the whole value of the pattern.*

    The figure explained, step by step
    - **Step 1 — request.** The user clicks a button or submits a form. The action is routed to the **Controller**, not to the Model and not to a page.
    - **Step 2 — update.** The Controller interprets the request, validates the input, and asks the **Model** to do the work — save a record, run a calculation, fetch a list.
    - **Step 3 — notify.** The Model applies the business rules, updates the database, and announces that its data has changed. It does **not** know which View will show the result.
    - **Step 4 — fetch.** The **View** pulls exactly the data it needs from the Model. (In the "push" variant the Controller hands the data to the View instead — both are accepted.)
    - **Step 5 — display.** The View renders the page and the user sees the result. The View only formats; it changes nothing.

    What each part may and may not do

| Component | Holds | Never holds |
|---|---|---|
| **Model** | data, validation rules, business logic, database access | HTML, knowledge of any View |
| **View** | templates, layout, formatting | business rules, database queries |
| **Controller** | routing, input validation, session handling, choosing a View | business rules, output formatting |

    Why this separation is valuable
    - A redesign of the page touches only the **View**.
    - A change to a business rule touches only the **Model**.
    - The Model can be **unit-tested** with no browser.
    - **One Model, many Views** — web, mobile and API share the same rules.
    - UI and logic developers can work **in parallel**.

    Points to note
    - The invariant that makes it work: **the View never changes the Model, and the Model never knows the View.**
    - Implemented by **Laravel, Django, Spring MVC, ASP.NET MVC** and **Ruby on Rails**.

   MVC with its figure
   ![MVC with the controller handling user requests, the model managing data, and the view rendering the response](images/mvc-architecture.webp)

   *Follow one request through: the user clicks → the **Controller** receives it → the Controller asks the **Model** for data → the Model queries the database and returns objects → the Controller hands them to the **View** → the View renders HTML → the user sees the page. The View never talks to the database, and the Model never produces HTML. (Diagram: GeeksforGeeks, "MVC Design Pattern".)*

## Software Requirements Engineering (10)

1. **What is the difference between functional and non-functional requirements? What is requirement validation?** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*


Answer: The question has two parts — the comparison, then requirement validation.

   Part 1 — functional vs non-functional requirements
   - A **functional requirement** says **what the system must do** — a feature or a behaviour.
   - A **non-functional requirement** says **how well it must do it** — a quality or a constraint.
   - A simple test: if you can write a pass/fail test case for *a feature*, it is functional. If the requirement needs a *number or a standard* to judge it (seconds, percent, users), it is non-functional.

   | Point | Functional requirement | Non-functional requirement |
   |---|---|---|
   | Core question | What should the system do? | How well should it operate? |
   | Focus | Features and behaviour | Quality attributes and constraints |
   | Example | "A user can log in with email and password" | "Login must respond within 2 seconds" |
   | Example | "The system shall generate a monthly sales report" | "The system shall be available 99.9% of the time" |
   | How it is checked | Functional testing — does the feature work? | Performance, security and usability testing — measured against a target |
   | Effect on design | Decides which modules exist | Strongly shapes the architecture and the technology choice |
   | Written as | Use cases, user stories, workflows | Service-level targets, quality goals, constraints |
   | If it is missing | The system cannot do its job | The system works but is slow, unsafe or unusable |

   Common kinds of non-functional requirement
   - **Performance** — response time, throughput
   - **Scalability** — growth in users, data or requests
   - **Availability** — uptime percentage
   - **Reliability** — correct working and recovery after a failure
   - **Security** — authentication, authorisation, encryption
   - **Usability** — ease of use and accessibility
   - **Maintainability** — how easily it can be changed and tested
   - **Portability** — which platforms and environments it must run on

   Part 2 — what is requirement validation
   - **Requirement validation** is the step that checks the documented requirements really describe **what the customer actually wants**, before design begins.
   - Note the difference from verification: *verification* asks "are we building the product right?", *validation* asks "are we building the right product?"

   What is checked

| Check | Question asked |
|---|---|
| Completeness | Is every needed function included? |
| Consistency | Do any two requirements contradict each other? |
| Unambiguity | Can this sentence be read in only one way? |
| Verifiability | Can we write a test that proves it is met? |
| Feasibility | Can it be built with the available technology, budget and time? |
| Traceability | Can each requirement be traced back to a real business need? |

   - How it is done: requirement **reviews and walkthroughs** with the customer, **prototyping**, **test-case generation** (if you cannot write a test for it, the requirement is not clear enough), and **checklists**.

   Points to note
   - Validation happens **before** design, because a requirement error found during testing can cost a hundred times more to fix than one found here.
   - Non-functional requirements are the ones most often forgotten, and they are the ones that usually force an architecture to be rewritten.

   The two kinds of requirement
   ![Software requirements divided into functional requirements, non-functional requirements and domain requirements, with examples of each](images/requirement-types.webp)

   *A **functional** requirement says what the system must **do** — "the system shall email a receipt after payment". A **non-functional** requirement says how well it must do it — speed, security, availability, usability, portability. Functional requirements fail visibly; non-functional ones fail as complaints. **Requirement validation** is the check, before design starts, that each written requirement is correct, complete, consistent, unambiguous, realistic and testable — done through reviews, prototyping and test-case generation. (Diagram: GeeksforGeeks, "Types of Software Requirements".)*

   ![The requirements engineering process: elicitation, specification, analysis and negotiation, validation, and management, drawn as a cycle](images/requirements-engineering-process.webp)

   *Validation is the fourth step of that cycle — it comes after the SRS is written and before the design work begins. (Diagram: GeeksforGeeks, "Requirements Engineering Process".)*

2. **Which of the following are not needed in software Requirement Specifications (SRS)?** *[BCIC Assistant Programmer 14.02.2025 compact it 1330 (ET: BUET)]*
   * (a) Functional Requirments
   * (b) Non- Functional Requirments
   * (c) Testing Requirments
   * (d) Interface Requirments


Answer: **(c) Testing Requirements.**

   Why
   - An SRS records **what the system must do and the constraints on it** — not how it will be checked. Detailed test plans, test strategy and test cases are written **later**, in a separate **Test Plan** document, using the SRS as their input.
   - So (a) functional, (b) non-functional and (d) interface requirements all belong in the SRS; (c) does not.

   What a standard SRS does contain

| Section | What goes in it |
|---|---|
| Introduction | purpose, scope, definitions, references, overview |
| General description | who the users are, the product's environment, assumptions |
| **Functional requirements** | every feature, its inputs, processing and outputs, by priority |
| **Interface requirements** | user interface, software interfaces (APIs), hardware interfaces |
| Performance requirements | response time, memory, number of concurrent users |
| Design constraints | standards to follow, mandated hardware or algorithms |
| **Non-functional attributes** | security, reliability, portability, scalability |
| Preliminary schedule and budget | rough plan and cost |
| Appendices | glossary, acronyms, references |

   Points to note
   - A clean one-line reason: *an SRS describes the product; a test plan describes how the product will be checked. They are two different documents written by two different teams at two different times.*
   - The SRS is still the **source** of the test cases — testers read it to write them — but the test cases themselves live outside it.
   - A good requirement must be **verifiable**, so an SRS does say *how well* something must perform ("within 2 seconds"). That is a requirement, not a test case.

3. **(b) Which contents shoud be consider when you setup a new system?** *[BARC Programmer 04.08.2023 compact it 598 (ET: N/A)]*


Answer: Setting up a new system means more than buying hardware. The contents below are the standard checklist, grouped so that nothing important is missed.

   1. Business side
   - The **objectives**: what business problem the new system solves, and how success will be measured.
   - The **scope**: which departments, processes and locations are covered, and which are not.
   - **Stakeholders**: who approves it, who uses it, who maintains it.
   - **Feasibility**: is it technically, economically, operationally, legally and schedule-wise possible?

   2. Requirements
   - **Functional requirements** — the features the system must provide.
   - **Non-functional requirements** — performance, availability, security, usability.
   - **Interface requirements** — which existing systems it must exchange data with.

   3. Technical resources
   - **Hardware**: servers, storage, network, client machines, UPS, and room for growth.
   - **Software**: operating system, database, application software and all licences.
   - **Network**: bandwidth, cabling, firewalls, internet link, remote access.

   4. Data
   - What data must be stored, where it comes from, and in what format.
   - **Data migration** from the old system: how it will be extracted, cleaned and loaded.
   - **Backup and recovery**: how often, where stored, and how long to restore.

   5. Security and compliance
   - Authentication and **role-based access control** — who may see and change what.
   - Encryption of sensitive data, audit logging, and any legal or regulatory rules that apply.

   6. People and process
   - **User training** and user manuals.
   - **Change management** — how staff will be moved from the old way of working to the new.
   - **Support plan** — who fixes problems after go-live, and how quickly.

   7. Project control
   - **Budget** — one-time cost plus the yearly running cost, and the expected return.
   - **Timeline** with milestones.
   - **Risks** and what will be done about each one.
   - **Changeover strategy**: direct, parallel, pilot or phased.

   Points to note
   - The item most often forgotten is **data migration** from the old system — it is usually harder and slower than building the new system itself.
   - Decide the **changeover strategy** early: running old and new in parallel is safest but costs the most; a direct switch is cheapest but has no way back.

4. **You have been given a responsibility to elicit requirements from a customer, who tells you that he is too busy to meet with you. What should you do?** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 639 (ET: N/A)]*


Answer: A busy customer is a normal situation in requirements elicitation, not a dead end. The goal is to get good requirements while using **as little of the customer's time as possible**, and to make every minute you do get count.

   What to do, in order

   1. **Do the homework first, so you arrive with questions, not blanks.**
   - Read whatever already exists: the old system's manuals, screens and reports, blank and filled-in forms, standard operating procedures, legal rules, past complaint logs.
   - From these, draft a first set of requirements yourself. It is far quicker for a customer to **correct a draft** than to produce one.

   2. **Ask for a short, scheduled slot instead of an open meeting.**
   - "Fifteen minutes on Tuesday at 10" is accepted far more often than "when can we meet?"
   - Send the agenda and the questions **beforehand**, so the customer can think first and the meeting is only for answers.

   3. **Use techniques that do not need the customer in the room.**
   - A short, focused **questionnaire** they can answer when free.
   - **Observation** — watch the real work being done, which also reveals things people forget to mention.
   - **Document analysis** — forms and reports are themselves a specification of the data needed.

   4. **Find a delegate who can speak for the customer.**
   - A supervisor, senior operator or domain expert who does the work daily usually knows the process better than the busy executive does.
   - Get this person formally named, so their answers count as decisions.

   5. **Show something instead of asking something.**
   - Build a quick **prototype** or draw the screens, and ask the customer only to react: "is this right?" Reacting takes seconds; describing takes an hour.

   6. **Confirm everything in writing.**
   - After every contact, send a short written summary and ask only for a yes/no. This creates the agreed record and costs the customer almost nothing.

   7. **Escalate politely if it still fails.**
   - Explain, in writing and without blame, that unclear requirements will cause rework, delay and extra cost, and ask the project sponsor to either free up time or appoint a delegate. Record the risk in the project risk register.

   What **not** to do
   - Do not guess the requirements and start building. Assumed requirements are the single biggest cause of failed projects.
   - Do not wait silently for the customer to become free — the schedule keeps running.

   Points to note
   - The underlying principle: **reduce the cost of participation**. Draft, prototype and summarise so the customer only ever has to confirm or correct.
   - Keep a written **assumptions list** for anything still unanswered, and send it with every status report — it protects both sides later.

   Where elicitation sits
   ![The requirements engineering process — elicitation, specification, analysis, validation, management — drawn as a repeating cycle](images/requirements-engineering-process.webp)

   *When the customer cannot say what he wants, elicitation techniques do the work for him: **interviews**, **observing the existing manual process**, **studying the current documents and forms**, **prototyping** (show a mock screen and let him react), **brainstorming workshops**, and **questionnaires** for a large user base. Prototyping is the strongest of these — people recognise what they want far more easily than they can describe it. (Diagram: GeeksforGeeks, "Requirements Engineering Process".)*

5. **(ক) Software development এর ক্ষেত্রে কত প্রকার requirements পাওয়া যায়। উদাহরণসহ requirements সমূহ লিখুন।** *[Software Assistant Programmer 13.10.2022 compact it 707 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.) Requirements are divided into **two main types**, and each of these is divided further.

   1. Functional requirements — **what the system must do**
   - They describe the features, the behaviour, and the system's response to an input or an event.
   - Examples:
     - "The system shall allow a user to search for a book by title, author or ISBN."
     - "The system shall send an email receipt after every successful payment."
     - "Only a librarian shall be able to add or remove a book record."

   2. Non-functional requirements — **how well the system must do it**
   - They describe quality attributes and constraints. They do not add features, but they decide the architecture.

| Type | What it fixes | Example |
|---|---|---|
| Performance | speed, response time, throughput | "A search shall return results within 2 seconds." |
| Scalability | growth | "The system shall support 1000 concurrent users." |
| Availability | uptime | "The system shall be available 99.9% of the time." |
| Reliability | correct working, recovery | "No committed transaction shall be lost on a power failure." |
| Security | protection of data | "All passwords shall be stored hashed, never in plain text." |
| Usability | ease of use | "A new user shall complete a booking in under 3 minutes." |
| Portability | where it runs | "The system shall run on Windows, Linux and Android browsers." |
| Maintainability | ease of change | "Any module shall be replaceable without changing the others." |

   Some books add a third group
   - **Domain requirements** — rules that come from the business area itself rather than from any user, for example "interest shall be calculated using the Bangladesh Bank published rate" or "a student must have 75% attendance to sit the exam." Breaking one of these makes the system unusable in that domain even if every feature works.

   Points to note
   - Functional requirements are usually written as **use cases or user stories**; non-functional ones as **measurable targets**.
   - A non-functional requirement with no number in it is useless. "The system should be fast" cannot be tested; "within 2 seconds under 500 concurrent users" can.
   - Both types go into the **SRS**, written during the requirement analysis phase.

   কত প্রকার requirement
   ![Software requirements split into functional, non-functional and domain requirements with examples](images/requirement-types.webp)

   *তিন ভাগে — **Functional** (সিস্টেম কী করবে: "ব্যবহারকারী লগইন করতে পারবেন"), **Non-functional** (কতটা ভালোভাবে করবে: গতি, নিরাপত্তা, নির্ভরযোগ্যতা, ব্যবহারযোগ্যতা), এবং **Domain requirement** (ঐ ব্যবসা-ক্ষেত্রের নিজস্ব নিয়ম: ব্যাংকের সুদ গণনার নিয়ম)। (Diagram: GeeksforGeeks, "Types of Software Requirements".)*

6. **(খ) Software Requirement Specification (SRS) বলতে কি বুঝায়? Software Development এর কোন ধাপে SRS তৈরি করা হয়?** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 768 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.)

   What an SRS is
   - A **Software Requirement Specification (SRS)** is the formal document that describes **completely and precisely what the software must do**, what quality it must meet, and what constraints it must respect.
   - It is written in a way both sides can understand, and once signed it acts as the **agreement (contract) between the customer and the development team**: the customer agrees "this is what I asked for", and the team agrees "this is what we will build".
   - Everything after it depends on it — the design is built from it, the test cases are written from it, and the final acceptance is judged against it.

   What it contains

| Section | Contents |
|---|---|
| Introduction | purpose, scope, definitions, references |
| General description | users, operating environment, assumptions, dependencies |
| Functional requirements | every feature with its inputs, processing and outputs, by priority |
| Interface requirements | user interface, software (API) interfaces, hardware interfaces |
| Performance requirements | response time, memory, number of users |
| Design constraints | standards, mandated hardware or algorithms, security policy |
| Non-functional attributes | security, reliability, portability, scalability |
| Schedule and budget | preliminary plan and cost |
| Appendices | glossary, acronyms, references |

   Which phase it is made in
   - The SRS is produced in the **Requirement Analysis** phase of the SDLC — **after** the planning and feasibility study, and **before** the design phase begins.
   ```
   Planning & feasibility  ->  REQUIREMENT ANALYSIS  ->  Design  ->  Coding  ->  Testing  ->  Deployment
                                        |
                                    SRS written here
   ```

   Qualities of a good SRS
   - **Correct, complete, unambiguous, consistent, verifiable, modifiable and traceable.** If a requirement cannot be tested, it is not verifiable and does not belong in an SRS.

   Points to note
   - The SRS says **what**, never **how**. The moment it starts naming classes and algorithms it has become a design document.
   - A test plan is **not** part of the SRS, although the test cases are derived from it.

   SRS কোথায় তৈরি হয়
   ![The requirements engineering process as a cycle of elicitation, specification, analysis, validation and management](images/requirements-engineering-process.webp)

   ***SRS (Software Requirement Specification)** হলো সেই দলিল যেখানে সিস্টেমের সব functional ও non-functional requirement লিখিতভাবে থাকে — গ্রাহক ও ডেভেলপার দুই পক্ষের মধ্যে চুক্তির মতো কাজ করে। এটি তৈরি হয় SDLC-র **requirement analysis** ধাপে, অর্থাৎ design শুরুর ঠিক আগে। (Diagram: GeeksforGeeks, "Requirements Engineering Process".)*

7. **Assume that you are going to implement an ecommerce site of "XYZ" company. The CEO of the company is Mr. X. You have to identify the following: (i) Stakeholder (ii) Functional requirements (iii) Non-functional requirements (iv) Deployment requirements** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 796 (ET: N/A)]*


Answer: An e-commerce site for "XYZ", with Mr. X as CEO.

   (i) Stakeholders — everyone affected by, or able to affect, the system

| Stakeholder | Interest in the system |
|---|---|
| **Mr. X, CEO** (sponsor) | approves budget and scope; wants sales and return on investment |
| **Customers** (end users) | browse, order and pay easily and safely |
| **Product / inventory manager** | add products, prices and stock; see what is selling |
| **Order and delivery staff** | pick, pack and dispatch; update order status |
| **Payment gateway provider** | integration and compliance with its rules |
| **Courier / logistics partner** | receives shipment data, returns tracking data |
| **IT support and developers** | deploy, monitor and maintain the system |
| **Marketing team** | offers, discounts, campaign tracking |
| **Regulators / bank** | data protection and payment compliance |

   (ii) Functional requirements — what the system must do
   - Customer can **register, log in** and manage a profile and address book.
   - **Browse and search** products by category, name, price and brand, with filters.
   - **Add to cart**, change quantity, remove items, save for later.
   - **Checkout**: enter shipping address, choose delivery option, see the total.
   - **Pay** by card, mobile banking (bKash/Nagad) or cash on delivery.
   - Receive an **order confirmation** by email or SMS and **track the order**.
   - Cancel an order and request a **return or refund**.
   - Write a product **review and rating**.
   - Admin: **manage products, prices, stock, discounts and orders**; view sales reports.

   (iii) Non-functional requirements — how well it must do it

| Type | Requirement |
|---|---|
| Performance | any page loads within 3 seconds under normal load |
| Scalability | handles 10× normal traffic during a sale without failing |
| Availability | 99.9% uptime; planned maintenance only at night |
| Security | HTTPS everywhere, hashed passwords, PCI-DSS compliant payment handling, no card data stored on our servers |
| Usability | responsive on mobile, tablet and desktop; checkout in 3 steps or fewer |
| Reliability | no paid order is ever lost; payment and order creation are one atomic transaction |
| Maintainability | modular code so a payment provider can be added without touching the catalogue |
| Localisation | Bangla and English; prices in BDT |

   (iv) Deployment requirements — what is needed to run it live
   - **Hosting**: cloud servers (for example AWS or Azure) with auto-scaling, behind a **load balancer**.
   - **Database server** with replication and automated daily backups, kept off-site.
   - **SSL/TLS certificate** on the domain, with HTTPS forced.
   - **CDN** for images and static files, so pages load fast across the country.
   - **Separate environments**: development, staging and production, with a **CI/CD pipeline** that deploys only after tests pass.
   - **Monitoring and alerting** (uptime, error rate, response time) plus centralised logs.
   - **Payment gateway and SMS gateway** accounts configured with production keys.
   - A **rollback plan** and a disaster-recovery procedure with a stated recovery time.

   Points to note
   - Stakeholders are not only users. Forgetting the courier partner or the payment provider is a classic mistake, and both impose real requirements.
   - Part (iv) is about **running** the system, not building it — hosting, certificates, environments, monitoring and backup, never features.

8. **Software Requirement Specification (SRS) বলতে কী বোঝেন? Software development -এর কোন স্তরে SRS প্রস্তুত করা হয়?** *[41th BCS 2021 compact it 881 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.)

   What an SRS is
   - A **Software Requirement Specification (SRS)** is the formal document that captures **everything the software must do** (functional requirements), the **quality it must meet** (non-functional requirements), and the **interfaces and constraints** it must respect.
   - It is the **agreed reference point** for the whole project: the customer signs it to say "this is what I want", the designers build from it, the testers write their test cases from it, and final acceptance is judged against it.
   - It describes **what**, never **how**. Choosing the database or the algorithm belongs to design, not to the SRS.

   Which stage it is prepared in
   - The SRS is prepared in the **Requirement Analysis** stage of the SDLC — after the initial **planning and feasibility study**, and before **design** starts.
   ```
   Planning / feasibility
            |
   REQUIREMENT ANALYSIS   <- the SRS is written and signed here
            |
        Design
            |
        Coding
            |
        Testing          <- test cases trace back to the SRS
            |
      Deployment and maintenance
   ```

   Main contents

| Section | Contents |
|---|---|
| Introduction | purpose, scope, definitions, references, overview |
| General description | users, environment, assumptions, dependencies |
| Functional requirements | each feature with inputs, processing, outputs, priority |
| Interface requirements | user, software (API) and hardware interfaces |
| Performance requirements | response time, memory, concurrent users |
| Design constraints | standards, mandated hardware, security policy |
| Non-functional attributes | security, reliability, portability, scalability |
| Schedule and budget | preliminary plan and cost |
| Appendices | glossary, acronyms, references |

   Qualities of a good SRS
   - **Complete** — nothing needed is missing.
   - **Consistent** — no two requirements contradict each other.
   - **Unambiguous** — each sentence has exactly one meaning.
   - **Verifiable** — a test can prove whether it is met.
   - **Modifiable** — organised so a change can be made cleanly.
   - **Traceable** — each requirement links back to a business need and forward to a design element and a test case.

   Points to note
   - A requirement error that escapes this stage is the most expensive kind of all — fixing it after release can cost a hundred times more than fixing it here.
   - The SRS is not a test plan. Test cases are derived from the SRS but written separately.

   প্রক্রিয়াটির কোন ধাপে
   ![Elicitation, specification, analysis, validation and management shown as the requirements engineering cycle](images/requirements-engineering-process.webp)

   *SRS একটি সম্পূর্ণ দলিল — ভূমিকা, সামগ্রিক বর্ণনা, নির্দিষ্ট requirement, বাহ্যিক interface, এবং non-functional শর্তাবলি। ভালো SRS-এর গুণ — সম্পূর্ণ, সঙ্গতিপূর্ণ, দ্ব্যর্থহীন, যাচাইযোগ্য ও পরিবর্তনযোগ্য। (Diagram: GeeksforGeeks, "Requirements Engineering Process".)*

9. **(ক) Feasibility Test কী? সফটওয়্যার উন্নয়নে উহার প্রয়োজনীয়তা বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1087 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.)

   What a feasibility study is
   - A **feasibility study** (feasibility test) is an early investigation carried out **before serious money and effort are committed**, to answer one question: *should this project be attempted at all?*
   - It takes place in the very first phase of the SDLC, alongside planning, and ends in a **feasibility report** that recommends one of three things: **go ahead**, **go ahead with a changed scope**, or **drop the project**.

   The types of feasibility checked

| Type | The question it answers |
|---|---|
| **Technical** | Do the technology, tools, hardware and skills exist to build and maintain it? |
| **Economic** | Do the benefits outweigh the development and running cost? (cost–benefit analysis) |
| **Operational** | Will the organisation's people and processes actually use and support it? |
| **Legal** | Does it comply with the law, licences, copyright and data-protection rules? |
| **Schedule** | Can it realistically be finished in the time available? |
| (also seen) Market / cultural | Will the market accept it; will staff resist the change? |

   Why it is needed in software development
   - **It stops money being wasted on a doomed project.** Cancelling at the study stage costs days; cancelling after a year of development costs a year.
   - **It exposes the big risks while they are still cheap to handle** — a missing skill, an unavailable interface, an impossible deadline.
   - **It gives management a basis for the decision.** Without it, "should we build this?" is answered by opinion rather than by evidence.
   - **It fixes a realistic scope, cost and schedule**, which the whole project plan is then built on.
   - **It compares alternatives** — build, buy, or modify an existing product — before one is locked in.
   - **It checks the project supports the organisation's actual objectives**, not just one department's wish.
   - **It creates a written record** that every stakeholder has agreed to, which prevents arguments later.

   Points to note
   - A feasibility study is **not** requirement analysis. It asks *whether* to build; requirement analysis asks *what* to build.
   - "Economically feasible" is the one most often decided wrongly, because the **running cost** after go-live — hosting, support, licences, training — is forgotten.

10. **(খ) Feasibility Analysis এর বিভিন্ন ধাপসমূহের সংক্ষিপ্ত বিবরণ দিন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1087 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.) "Feasibility analysis" is asked about in two ways. Both are given below, because exam questions use "ধাপ" for either.

   A. The types of feasibility studied — the five standard areas

| # | Type | What it examines |
|---|---|---|
| 1 | **Technical feasibility** | Is the required technology available and mature? Do we have the hardware, software and skills to build **and maintain** it? Can it integrate with the existing systems? |
| 2 | **Economic feasibility** | A full **cost–benefit analysis**: development cost, hardware and licence cost, training, plus the yearly running cost, against the expected savings and income. Usually the deciding factor. |
| 3 | **Operational feasibility** | Will the staff actually use it? Does it fit the way the organisation really works? Who will support it after go-live? Will there be resistance to the change? |
| 4 | **Legal feasibility** | Data-protection law, licences, copyright, contracts, industry regulations, and any ethical constraint. Often the least considered — and the most damaging when missed. |
| 5 | **Schedule feasibility** | Can it be finished in the time available? A system delivered after the deadline it was built for has no value. |

   - Some texts add **market feasibility** (will customers accept the product) and **cultural/political feasibility** (will the change be resisted inside the organisation).
   - Memory aid for the five core areas: **TELOS** — Technical, Economic, Legal, Operational, Schedule.

   B. The steps of carrying out the study

   ```
   1. Information assessment
        review the project idea; fix its goals, objectives and boundaries
                |
   2. Information collection
        interviews, documents, site visits, vendor quotations, cost figures
                |
   3. Analysis of alternatives
        two or three ways of solving it, each checked against all five areas
                |
   4. Report writing
        the detailed feasibility report: findings, costs, risks, recommendation
                |
   5. Summary and decision
        management reads the summary and decides: go / revise scope / cancel
   ```

   Points to note
   - The output is a **feasibility report**, and its most important line is the **recommendation**, not the analysis.
   - A common mistake is studying only technical feasibility. A system that *can* be built is useless if nobody will use it or if it costs more than it saves.

## Software Project Management & Organization (10)

### Project Management & Team Leadership (7)

1. **সংগঠনিক নির্দেশকগুলো কী?** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.) "সাংগঠনিক নির্দেশক" is read here as **organisational directives** — the standing rules, standards and policies that an organisation's management lays down, which **every project inside that organisation must follow**. They are given to the project; the project does not choose them.

   Why they exist
   - They keep every project consistent, so that staff can move between projects, code can be reviewed by anyone, and audits always find the same things in the same places.

   The usual directives

| Area | Typical directive |
|---|---|
| **Process / methodology** | which SDLC model to use (Waterfall, Scrum, hybrid) and which phase gates must be passed |
| **Documentation standards** | which documents are mandatory (SRS, design document, test plan) and in which template |
| **Coding standards** | naming conventions, indentation, comment rules, the approved languages and frameworks |
| **Quality standards** | code-review rules, minimum test coverage, defect-severity definitions, ISO/CMMI level to maintain |
| **Security policy** | access control, password rules, encryption, how data is classified and handled |
| **Configuration management** | which version control system, branching strategy, release numbering |
| **Procurement** | approved vendors, licence policy, which open-source licences are allowed |
| **Reporting and governance** | who reports to whom, how often status is reported, who may approve a change |
| **HR and resourcing** | working hours, roles and designations, training requirements |
| **Legal and regulatory** | data-protection law, industry regulation, record-retention rules |

   How they affect a project
   - They **constrain planning**: the methodology, the documents and the review gates are already decided.
   - They **constrain design and coding**: approved technologies, security rules and coding standards are not negotiable.
   - They are an **input to the project plan**, listed alongside the requirements — and a project that quietly ignores them usually fails its first audit.

   Points to note
   - Directives are organisation-wide and long-lived; **project plans** are project-specific and change often. Do not confuse the two.
   - In the PMBOK vocabulary these are **Organisational Process Assets** and **Enterprise Environmental Factors** — the same idea under a different name.

2. **Which you build about real life software project? What problems you faced during that time and how to solve this?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 299 (ET: BIBM)]*


Answer: This is an open, experience-based question. The examiner is not checking the project — they are checking whether you can **name a real problem, say what you did about it, and say what the result was**. Keep to one project, three problems, and a clear fix for each.

   A model answer

   The project
   - A small **inventory and sales management system** for a retail shop: product catalogue, stock in/out, invoice printing and a daily sales report. Built by a team of three over about four months, using PHP/Laravel with MySQL.

   Problem 1 — the requirements kept changing
   - *What happened:* the owner kept asking for new fields and new reports after the design had been frozen. Each change forced rework of screens that were already finished.
   - *What was done:* we stopped working in one long Waterfall pass and moved to **two-week iterations**. At the end of each iteration the owner saw working software and gave feedback, so a change was absorbed in the next iteration instead of breaking a finished design. We also kept a **written change log** so every request was visible, with its cost.
   - *Result:* rework dropped sharply and the owner stopped feeling the need to "get everything in now".

   Problem 2 — the requirements were vague in the first place
   - *What happened:* "manage stock" meant very different things to the owner and to us. We discovered this only when the module was demonstrated.
   - *What was done:* before building any module we held a **short requirement-review meeting**, wrote the rules down in plain Bangla, and had the owner confirm them. For screens we drew a **paper prototype** first — reacting to a picture is far easier for a non-technical customer than describing a process.
   - *Result:* misunderstandings were caught in minutes instead of weeks.

   Problem 3 — the parts did not fit together near the deadline
   - *What happened:* three developers worked on separate modules and integrated them only at the end. Function signatures and data formats did not match, and the last week was spent firefighting.
   - *What was done:* we set up **version control with a shared branch and daily merges**, plus an automated build that ran the tests on every push (**continuous integration**). Integration then happened every day in small pieces instead of once in a big one.
   - *Result:* integration stopped being an event and became routine.

   What I would do differently next time
   - Write the **acceptance criteria** for each feature before coding it.
   - Add **automated tests** from the first week, not the last.
   - Agree a **change-control rule** with the customer at the start: every new request is welcome, but it is scheduled and costed, not inserted silently.

   Points to note
   - Answer the three parts in order: the project, the problems, the solutions. Do not spend the whole answer describing the project.
   - Give **concrete, technical** fixes — iterations, prototypes, version control, CI — not vague ones like "we communicated better".

3. **Project management related question (what are the approaches)** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 520 (ET: MIST)]*


Answer: "Approach" here means the way a software project is planned, scheduled and controlled. The main approaches are below.

   1. Predictive (plan-driven) approaches
   - **Waterfall** — plan the whole project at the start and execute fixed sequential phases. Scope, cost and schedule are agreed up front and change is controlled tightly. Suits stable, well-understood requirements and projects where documentation or regulation demands it.
   - **V-model** — Waterfall with each development phase paired to a test level (requirements ↔ acceptance test, design ↔ integration test, code ↔ unit test). Suits safety-critical work.
   - **Incremental** — build and deliver the system in slices, each slice complete and usable.

   2. Iterative / adaptive (agile) approaches
   - **Scrum** — fixed-length sprints of 1–4 weeks, a prioritised product backlog, three roles (Product Owner, Scrum Master, Development Team), and a review and retrospective at the end of each sprint.
   - **Kanban** — no sprints; a visual board with **work-in-progress limits**, pulling one item at a time. Suits support and maintenance work, where requests arrive unpredictably.
   - **Extreme Programming (XP)** — very short iterations with engineering practices built in: test-first development, pair programming, continuous integration, refactoring.
   - Suits changing requirements and projects where the customer is available and early delivery matters.

   3. Hybrid
   - A Waterfall-style **overall plan and phase gates** for contracts and budget, with **agile execution inside** each phase. This is what most large organisations actually do.

   4. Schedule-and-risk techniques used inside any of the above
   - **WBS (Work Breakdown Structure)** — split the work into small, estimable tasks.
   - **CPM (Critical Path Method)** — map task dependencies, find the longest chain; any delay on it delays the whole project.
   - **PERT** — like CPM but uses optimistic, most likely and pessimistic estimates to handle uncertainty.
   - **Gantt chart** — tasks against a calendar, showing overlap and progress.
   - **Earned Value Management** — compares planned value, earned value and actual cost to show whether the project is behind or over budget.

   Choosing between them

| Situation | Best approach |
|---|---|
| Requirements clear and stable, regulated industry | Waterfall / V-model |
| Requirements likely to change, customer available | Scrum or XP |
| Continuous stream of unplanned requests (support) | Kanban |
| Large programme needing both a contract and flexibility | Hybrid |
| Very large and high-risk, needs repeated risk review | Spiral |

   Points to note
   - The honest one-line answer: **plan-driven when you know what you are building; adaptive when you do not.**
   - CPM, PERT and Gantt are **techniques**, not methodologies — they are used inside whichever approach is chosen.

4. **(খ) User story ও Product backlog কী?** *[Software Assistant Programmer 13.10.2022 compact it 707 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.) Both come from Scrum. One is a single item of work; the other is the ordered list those items live in.

   User story
   - A **user story** is a short, plain-language description of one feature, written **from the end user's point of view** rather than the system's.
   - The standard form:
   ```
   As a   <type of user>
   I want <some goal>
   So that <some reason / benefit>
   ```
   - Example: *"As a customer, I want to reset my password, so that I can regain access to my account."*
   - It deliberately stays short. The story is a **promise to have a conversation**, not a specification — the detail is agreed with the team when the story is picked up.
   - Each story carries **acceptance criteria** — the conditions that must be true for it to count as done. For the example above: an email with a reset link is sent; the link expires after 30 minutes; the old password stops working.
   - A good story is judged by **INVEST**: Independent, Negotiable, Valuable, Estimable, Small, Testable.

   Product backlog
   - The **product backlog** is the **single, ordered list of everything that might ever be built** for the product — user stories, features, bug fixes, technical work.
   - It is owned by one person, the **Product Owner**, who decides the order.
   - It is **ordered by value**: the most valuable and best-understood items sit at the top, ready to be pulled into the next sprint; vague, far-off items sit at the bottom and may never be built.
   - It is **living**. Items are added, removed, split and re-ordered continuously, in a meeting called **backlog refinement (grooming)**.
   - Items near the top are small and estimated; items near the bottom may be a single line.

   How the two fit together
   ```
   PRODUCT BACKLOG (everything, ordered by value)
        |  sprint planning pulls the top items
        v
   SPRINT BACKLOG (what this sprint has committed to)
        |  the sprint runs 1-4 weeks
        v
   INCREMENT (working software)
        |  whatever is not finished goes back to the product backlog
        +---------------------------------------------------------+
   ```

   Points to note
   - Keep the two backlogs apart: the **product backlog** holds everything that might be built; the **sprint backlog** holds only what this sprint committed to.
   - A user story is **not** a task. "Reset password" is a story; "create the email template" and "write the token table" are tasks under it.

5. **Assume you are a project manager and your job is to develop an application which is similar to what you have developed is past only larger and complex. The customer has documented the requirements clearly. What team structure would you choose in this case and why?** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 759 (ET: N/A)]*


Answer: A **Chief Programmer Team** — a centralised, hierarchical structure — is the right choice here.

   What that structure looks like
   ```
                    CHIEF PROGRAMMER
             (senior; makes all key design decisions,
              writes the critical parts himself)
                           |
          +----------------+----------------+
          |                |                |
    BACKUP PROGRAMMER   LIBRARIAN      PROGRAMMERS / SPECIALISTS
    (second-in-command,  (documents,   (code the modules assigned
     can take over)       version       to them; report upward)
                          control,
                          test data)
   ```
   - Communication is **vertical**: members talk to the chief, not freely to each other. For n members the number of channels stays about n, instead of n(n−1)/2 in a fully connected team.

   Why it fits **this** project
   - **The requirements are clearly documented.** There is nothing to explore, so the team does not need the wide debate that a democratic structure is good at. What it needs is fast, consistent decisions.
   - **It is similar to past work.** The organisation already knows the right design. One experienced lead can reuse that design directly instead of the team rediscovering it.
   - **It is larger and more complex.** Size is the real risk here, and size is a **coordination** problem. In a democratic team of n people the communication channels grow as n(n−1)/2 and the team drowns in meetings; a hierarchy keeps the channels linear.
   - **One architect keeps the design coherent.** Across many modules, a single decision-maker prevents the inconsistent interfaces that appear when each sub-team invents its own conventions.
   - **Progress is easy to track and report**, which matters on a large project with a fixed scope and a deadline.

   Why not the alternative
   - A **democratic / egoless team** (everyone equal, decisions by consensus) is better when the problem is **new, unclear or research-like**, because it explores alternatives and raises morale. None of that is needed here, and on a large team it slows decisions badly.
   - A **mixed control team** (small democratic groups, each with a leader reporting upward) is a reasonable compromise if the project is very large — it keeps the hierarchy between groups and the discussion inside them.

   | | Chief programmer (hierarchical) | Democratic (egoless) |
   |---|---|---|
   | Best when | requirements clear, work familiar, team large | requirements unclear, problem novel, team small |
   | Decisions | fast, by one person | slower, by consensus |
   | Design consistency | high | can drift |
   | Communication cost | low (linear) | high (quadratic) |
   | Morale and learning | lower for juniors | higher |
   | Key risk | the chief is a single point of failure | slow decisions, no clear owner |

   Points to note
   - Name the **backup programmer** explicitly — the one real weakness of this structure is that it depends on one person, and the backup role exists precisely to cover that.
   - The reasoning the examiner wants: *clear requirements + familiar problem + large size → coordination matters more than exploration → centralised team.*

6. **Qualification of a good team leader.** *[NESCO Manager (Software) 2018 compact it 1208-1209 (ET: N/A)]*


Answer: A team leader in software is judged on three things together — technical credibility, people skills, and delivery.

   1. Technical qualifications
   - **Solid technical knowledge** of the domain and the technology, deep enough to review designs and code and to be respected by the team.
   - **Good judgement in design decisions** — able to choose between options and explain *why*, not just *what*.
   - **Hands-on credibility** — can still do the work when needed; a leader who cannot read the code cannot lead the people who write it.

   2. People and communication qualifications
   - **Clear communication** — explains goals, priorities and decisions so there is no ambiguity, and listens as much as speaks.
   - **Able to give feedback constructively**, correcting the work without attacking the person.
   - **Conflict resolution** — handles disagreements early, before they become factions.
   - **Motivation and empathy** — knows what each member wants to learn, and keeps morale up during difficult phases.
   - **Delegation and trust** — assigns real responsibility instead of doing everything personally, and mentors juniors so the team grows.
   - **Fairness** — credit is shared, blame is not shifted downward.

   3. Management and delivery qualifications
   - **Planning and estimation** — can break work down, estimate it honestly and build a realistic schedule.
   - **Prioritisation under pressure** — decides what gets cut when time runs short.
   - **Risk awareness** — spots problems early and escalates them instead of hoping.
   - **Accountability** — owns the team's outcome. A good leader shields the team from outside noise and takes responsibility for failures publicly.
   - **Decisiveness** — makes a call with incomplete information rather than letting the team stall.
   - **Customer and stakeholder handling** — translates between business language and technical language in both directions.

   4. Personal qualities
   - Integrity and honesty about status — never reports a project as green when it is red.
   - Adaptability when requirements or technology change.
   - Continuous learning, and willingness to admit being wrong.

   Points to note
   - The single most important quality on a software team is **honest status reporting**. Almost every late project was reported as "on track" until very near the end.
   - Technical skill alone is not leadership. A brilliant programmer who cannot delegate or communicate usually makes a poor team leader.

7. **Write down pros and cons over qualification candidate.** *[NESCO Manager (Software) 2018 compact it 1210-1211 (ET: N/A)]*


Answer: Read as: **the advantages and disadvantages of selecting candidates on the basis of formal qualifications** (degrees and certificates).

   Pros of hiring on formal qualifications
   - **Fast, cheap screening.** When 2,000 applications arrive for 10 posts, a degree requirement is an objective filter that can be applied immediately.
   - **A baseline of theory is assured.** A CSE graduate has met data structures, algorithms, databases, operating systems and networking. Self-taught candidates often have practical gaps exactly there.
   - **Objective and defensible.** For government and bank recruitment the criterion must be documented and challengeable in an audit; "degree and CGPA" is defensible, "he seemed smart" is not.
   - **Evidence of persistence.** Finishing a four-year degree shows the candidate can work steadily at something difficult for a long time.
   - **Easier to compare candidates** from different backgrounds on a common scale.
   - **Required by some roles** — professional engineering, regulated and accredited work, and many foreign-funded projects require a recognised degree.

   Cons of hiring on formal qualifications
   - **A degree does not measure skill.** It says nothing about whether the person can actually write, debug and maintain working code.
   - **Capable self-taught candidates are filtered out** before anyone sees their work, which in software is a real and common loss.
   - **Curricula lag behind practice.** Cloud, DevOps, modern frameworks and security practice are often learned outside the classroom.
   - **It encourages credential-chasing** rather than problem-solving ability, and rewards exam technique.
   - **CGPA correlates weakly with job performance** in software, far more weakly than a work sample does.
   - **It narrows diversity** of background and experience, which narrows the team's thinking.
   - **It is easy to game** — certificates can be bought, and some are worth very little.

   The balanced position

| Stage | What it should test |
|---|---|
| Screening | formal qualification — fast, objective, defensible |
| Technical test | a **work sample**: write or debug real code |
| Technical interview | reasoning: design a small system, explain trade-offs |
| Portfolio / projects | what the candidate has actually built |
| Final interview | communication, teamwork, attitude |

   - Use the qualification as a **filter**, never as the decision. The decision should rest on demonstrated ability.

   Points to note
   - Keep the structure: pros, cons, then a balanced recommendation. An answer that only attacks degrees, or only defends them, loses marks.
   - For public-sector recruitment in Bangladesh the qualification requirement is usually **fixed by the recruitment rules**, so the practical advice is to add a work-sample test *after* the qualification filter, not to replace it.

### Version Control & Software Maintenance (3)

1. **a) What is conflict in git? How to resolve it?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1032 (ET: BUET)]*


Answer:

   What a conflict is
   - A **merge conflict** happens when Git **cannot decide by itself** how to combine two sets of changes. Git merges automatically whenever the two branches touched *different* parts of a file; it stops and asks you only when they touched **the same lines of the same file in different ways**.
   - It also happens when one branch **deletes or renames** a file that the other branch edited.
   - A conflict is normal and is not an error — it is Git refusing to guess.

   What it looks like
   ```
   <<<<<<< HEAD
   price = total * 1.15;          <- your version (the branch you are on)
   =======
   price = total * 1.10;          <- their version (the branch being merged in)
   >>>>>>> feature-tax
   ```
   - `<<<<<<< HEAD` opens your side, `=======` separates, `>>>>>>> branch` closes their side.

   How to resolve it — the steps

   ```
   1. git status                 - lists every file marked "both modified"
   2. open each conflicted file  - find every <<<<<<< block
   3. decide what the code should be:
         keep yours, keep theirs, or write a combination of the two
   4. DELETE the three marker lines  <<<<<<<   =======   >>>>>>>
   5. git add <file>             - marks that file as resolved
   6. repeat 2-5 for every conflicted file
   7. git commit                 - completes the merge (a merge commit)
   8. git push
   ```

   Useful commands

| Command | What it does |
|---|---|
| `git status` | shows which files are still conflicted |
| `git diff` | shows the conflicting hunks |
| `git merge --abort` | cancels the whole merge and returns to the state before it |
| `git checkout --ours <file>` | takes your side of that file wholesale |
| `git checkout --theirs <file>` | takes their side wholesale |
| `git mergetool` | opens a three-way visual merge tool |
| `git log --merge` | shows the commits that caused the conflict |

   How to reduce conflicts
   - **Pull often.** The longer a branch lives apart, the worse the conflict will be.
   - **Keep branches short-lived and focused** on one change.
   - **Commit your own work before merging** — uncommitted changes block the merge; `git stash` sets them aside if needed.
   - **Agree on formatting** (indentation, line endings) so that reformatting does not create false conflicts.
   - **Split large files**: two people editing one 5,000-line file will always collide.

   Points to note
   - Always **build and run the tests** after resolving. A conflict resolved so that it compiles can still be logically wrong.
   - Never commit a file that still contains `<<<<<<<` — it is the single most common accident, and it breaks the build immediately.
   - If the merge becomes a mess, `git merge --abort` is completely safe: it puts everything back the way it was.

2. **b) Write down the difference between Patch and Upgrade.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1032 (ET: BUET)]*


Answer:

   Definitions
   - A **patch** is a small, targeted change released to **fix something that is wrong** — a bug, a crash, or a security hole — in a version that is already installed. The product's behaviour and features stay the same.
   - An **upgrade** is a move to a **newer version** of the product that brings **new features and changes**, usually a major version step.

   | Point | Patch | Upgrade |
   |---|---|---|
   | Purpose | fixes a specific defect or security hole | adds new features, new capability, a new generation |
   | Size | small — often a few files | large — often the whole product |
   | Version number | changes the last digit: 2.4.1 → 2.4.2 | changes the major digit: 2.4 → 3.0 |
   | Frequency | often, and urgently when it is a security fix | occasionally, on a planned release cycle |
   | Behaviour change | none intended | expected; menus, APIs and formats may change |
   | Downtime | short | longer; may need a migration window |
   | Risk | low, because the change is small and targeted | higher — old features may be removed or behave differently |
   | Cost | usually free within the support period | often paid, or needs a new licence |
   | Testing needed | regression test the affected area | full regression test, plus data and integration testing |
   | Reversible? | easy to roll back | harder — data may already be migrated |
   | Example | a Windows security update; `2.4.1 → 2.4.2` | Windows 10 → Windows 11; `2.x → 3.0` |

   Where each one sits in software maintenance
   - A patch is normally **corrective maintenance** (fixing faults) or **preventive maintenance** (closing a hole before it is exploited).
   - An upgrade is normally **perfective maintenance** (new and improved features) or **adaptive maintenance** (keeping up with a new OS, browser or law).

   Points to note
   - A **hotfix** is a patch released immediately, outside the normal schedule, usually for a production-stopping or security problem.
   - A **service pack** sits between the two: a bundle of many patches, sometimes with small feature additions, but not a new version.
   - Practical rule: **apply security patches at once; plan upgrades.** A patch is low risk and high urgency; an upgrade is the opposite.

3. **What is Software Maintenance? Discuss its four major types: Corrective, Adaptive, Perfective, and Preventive Maintenance with appropriate examples.** *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

   Answer: `Software Maintenance` is the process of updating, fixing, and improving software after it has been delivered to users. Its goal is to keep the system bug-free, compatible with new environments, and useful as business needs change.

   ![Diagram showing the four types of software maintenance: Corrective, Adaptive, Perfective, and Preventive](images/software-maintenance-gfg.webp)

   *The four categories of software maintenance. (Diagram: GeeksforGeeks, "Software Maintenance".)*

   Four Major Types of Software Maintenance
   - **1. Corrective Maintenance:** Fixing bugs, errors, or crashes discovered after the software goes live.
     - *Example:* Fixing a bug in a banking app that miscalculates interest or crashes when submitting a fund transfer.
   - **2. Adaptive Maintenance:** Updating software so it keeps working when the external environment changes (new OS, hardware, database, or government rules).
     - *Example:* Updating a mobile banking app to support a new Android/iOS version or new Bangladesh Bank tax rules.
   - **3. Perfective Maintenance:** Adding new features or improving speed, usability, and UI based on user feedback.
     - *Example:* Adding QR-code payment support or speeding up slow account-statement queries.
   - **4. Preventive Maintenance:** Cleaning up code and fixing hidden weaknesses *before* they cause future failures.
     - *Example:* Refactoring messy legacy code, updating outdated libraries, and improving documentation so future changes are safer.

## Software Design Principles (Coupling & Cohesion) (5)

### Software Design Principles (4)

1. **Write concepts of Coupling and Cohesion with Example?** *[Bangladesh Satellite Company Limited Assistant Engineer (CSE) 23.08.2025 compact it 1431 (ET: BUET)]*


Answer: Coupling and cohesion are the two measures used to judge whether a design is modular. They are always discussed together, because a good design needs them to move in opposite directions.

   Coupling — the links **between** modules
   - **Coupling** is how much one module depends on another. **Low (loose) coupling is good**, because a change inside one module should not force a change in another.
   - Types, from worst to best:

| # | Type | What it means | Example |
|---|---|---|---|
| 1 | **Content** (worst) | one module reaches into another's internals or jumps into its code | module A directly changes a private variable of module B |
| 2 | **Common** | several modules share the same global data | many modules read and write one global `config` structure |
| 3 | **External** | modules depend on an outside format, device or protocol | two modules both hard-code the same file layout |
| 4 | **Control** | one module passes a flag that steers what the other does | `process(data, 1)` where 1 secretly means "sort descending" |
| 5 | **Stamp** | a whole record is passed when only one field is needed | passing the full `Student` object just to read `name` |
| 6 | **Data** (best) | only the exact values needed are passed as parameters | `calculateTax(amount, rate)` |

   - Example: a `PaymentService` that talks to the gateway **only through a defined interface** is loosely coupled — the gateway can be swapped without touching the service. If it read the gateway's internal variables directly, it would be tightly coupled and the swap would break it.

   Cohesion — how well one module **holds together inside**
   - **Cohesion** is how strongly the things inside one module belong together. **High cohesion is good** — a module should do **one** well-defined job.
   - Types, from worst to best:

| # | Type | Elements are grouped because… | Example |
|---|---|---|---|
| 1 | **Coincidental** (worst) | no reason at all | a `Utils` class holding "print a line" and "reverse a string" |
| 2 | **Logical** | they are the same *kind* of activity | one module that reads input from tape, disk and network |
| 3 | **Temporal** | they happen at the same *time* | a startup routine that initialises everything |
| 4 | **Procedural** | they run one after another | compute GPA, print the record, compute cumulative GPA |
| 5 | **Communicational** | they use the **same data** | update a record and then print that same record |
| 6 | **Sequential** | one's **output** is the next's **input** | a data-cleaning pipeline |
| 7 | **Functional** (best) | they all contribute to **one single task** | a `calculateInterest()` module that does only that |

   - Example: a `MathUtils` class containing only mathematical functions has **high (functional) cohesion**. A class mixing maths, file I/O and networking has **low (coincidental) cohesion**.

   The goal of good design
   ```
   LOW COUPLING  +  HIGH COHESION
        |                |
   modules barely    each module does
   depend on         exactly one thing,
   each other        and does it fully
   ```
   - Why it matters: low coupling limits how far a change ripples; high cohesion makes each module easy to understand, test and reuse. Together they are what make a system maintainable.

   Points to note
   - They pull in the same direction in practice: if you split responsibilities properly, cohesion rises **and** coupling falls.
   - Quick test for cohesion: describe the module in one sentence. If the sentence needs an "and", cohesion is probably too low.
   - Quick test for coupling: if changing module A forces you to open module B, they are too tightly coupled.

2. **Software design table matching.......** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 418 (ET: BUET)]*

   Answer: The original question was a **matching exercise** and the two columns were not captured when this paper was collected — only the heading "Software design table matching" survives. The table below gives the matches that these papers ask for, so the question can still be revised from it.

   Software design terms and their meanings

| Term | Matches with |
|---|---|
| **Coupling** | the degree of interdependence **between** two modules — **low** is good |
| **Cohesion** | how strongly the elements **inside** one module belong together — **high** is good |
| **Modularization** | dividing a system into separate, self-contained modules |
| **Abstraction** | showing only the essential features and hiding the detail |
| **Information hiding** | keeping a module's internal data and implementation private |
| **Encapsulation** | binding data and the operations on that data into one unit |
| **Refinement** | expanding a high-level statement step by step into more detail |
| **Architectural design** | deciding the overall structure: the major modules and how they connect |
| **High-level design (HLD)** | architecture, module list, database schema, technology choice |
| **Low-level design (LLD)** | the algorithm, logic and interface inside each module |
| **Interface** | the agreed boundary across which two components exchange data |
| **SRS** | the document produced by requirement analysis, the input to design |
| **DFD** | shows how **data** moves through the system |
| **ER diagram** | shows **entities** and the relationships between them |
| **Structure chart** | shows the **hierarchy of modules** and the calls between them |
| **Class diagram** | shows classes, attributes, methods and their relationships |

   Design principles and what they mean

| Principle | Meaning |
|---|---|
| **Single Responsibility** | a class should have exactly one reason to change |
| **Open/Closed** | open for extension, closed for modification |
| **Liskov Substitution** | a subclass must be usable anywhere its parent is used |
| **Interface Segregation** | many small interfaces beat one large one |
| **Dependency Inversion** | depend on abstractions, not on concrete classes |
| **DRY** | every piece of knowledge has one single home |
| **KISS** | keep the design as simple as the problem allows |
| **YAGNI** | do not build what is not needed yet |

   Coupling types, worst to best
   - Content → Common → External → Control → Stamp → **Data (best)**

   Cohesion types, worst to best
   - Coincidental → Logical → Temporal → Procedural → Communicational → Sequential → **Functional (best)**

   Points to note
   - The one match that is asked most often: **low coupling and high cohesion** together are the definition of a good modular design.
   - Watch the two pairs that are easy to swap: **coupling is between modules, cohesion is inside one module**; and **HLD is architecture, LLD is the logic inside a module**.

3. **(ক) Modularization কী? উহার সুবিধা সম্পর্কে লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 602 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.)

   What modularization is
   - **Modularization** is the design technique of dividing a software system into **separate, self-contained parts called modules**, where each module handles **one specific piece of functionality** and talks to the others only through a **well-defined interface**.
   - The inside of a module is hidden from everything else — this is **information hiding**. Another module knows *what* it does, never *how* it does it.
   - The aim is **low coupling** between modules and **high cohesion** inside each one.
   ```
   One large program                Modularised
   +----------------------+         +---------+  +---------+  +---------+
   |                      |         |  Login  |  | Billing |  | Report  |
   |  everything mixed    |   ->    +---------+  +---------+  +---------+
   |  together, 8000 lines|              \           |           /
   |                      |               \          |          /
   +----------------------+                +---- defined interfaces ----+
   ```

   Advantages
   - **Easier to understand.** A reader can learn one 200-line module at a time instead of one 8,000-line program.
   - **Independent development.** Different modules can be built by different people **in parallel**, which shortens the schedule.
   - **Easier testing.** Each module can be unit-tested on its own, before the whole system exists.
   - **Easier maintenance.** A fix is contained inside one module, so it is much less likely to break something far away.
   - **Reusability.** A well-made module (login, PDF export, SMS sending) can be dropped into the next project unchanged.
   - **Easier debugging.** A failure is localised: if billing is wrong, you open the billing module.
   - **Replaceability.** A module can be rewritten or swapped — a new payment gateway, a new report engine — without touching the rest, as long as the interface stays the same.
   - **Better teamwork and clearer ownership**, because each module has an owner.
   - **Scalability.** Modules can be deployed and scaled separately, which is the whole idea behind microservices.
   - **Controlled complexity.** The effort to build a system grows faster than its size; splitting it into modules keeps each piece small enough to manage.

   Disadvantages worth one line
   - More interfaces to design and document, some performance cost in crossing them, and poor module boundaries can make things worse rather than better.

   Points to note
   - Modularization is only as good as the **boundaries**. Splitting a program into ten modules that all share global data gives none of the benefits above.
   - The measure of a good split is the pair **low coupling, high cohesion**.

   মডিউলারাইজেশনের লক্ষ্য
   ![Cohesion — how well the parts inside one module belong together](images/cohesion.webp)

   ***Modularization** হলো বড় সিস্টেমকে ছোট ছোট স্বাধীন মডিউলে ভাগ করা, যেখানে প্রতিটি মডিউল একটি নির্দিষ্ট কাজ করে। সুবিধা — আলাদাভাবে তৈরি ও পরীক্ষা করা যায়, পুনঃব্যবহার করা যায়, রক্ষণাবেক্ষণ সহজ হয়, একাধিক ডেভেলপার সমান্তরালে কাজ করতে পারেন, এবং একটি মডিউলের পরিবর্তন অন্যটিকে ভাঙে না। ভালো মডিউলারাইজেশনের মাপকাঠি — **উচ্চ cohesion, নিম্ন coupling**। (Diagram: GeeksforGeeks, "Coupling and Cohesion".)*

4. **(খ) Software interface কত প্রকার ও কী কী? Interfacing এর ক্ষেত্রে কী কী error পাওয়া যেতে পারে?** *[Software Assistant Programmer 13.10.2022 compact it 710 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.)

   Part 1 — types of software interface
   - An **interface** is the agreed boundary across which two parties exchange data or control. There are **three** main types.

| # | Type | Between | Examples |
|---|---|---|---|
| 1 | **User interface (UI)** | the software and a **human** | screens, forms, menus, buttons, command line, voice, touch |
| 2 | **Software interface** | one software component and **another** | an API, a library call, a web service (REST/SOAP), a database driver, a message queue |
| 3 | **Hardware interface** | the software and a **device** | device drivers, printer and scanner interfaces, sensor and port protocols (USB, serial) |

   - Some texts add a fourth, the **communication (network) interface** — the protocols by which two machines exchange data, such as HTTP or TCP sockets.
   - All three are documented in the **Interface Requirements** section of the SRS.

   Part 2 — errors that occur in interfacing
   - These are **integration-time** errors: each module works perfectly on its own, and the fault appears only when they are joined. That is exactly why **integration testing** exists.

| Error | What goes wrong | Example |
|---|---|---|
| **Interface misuse** | the caller uses the interface incorrectly | parameters passed in the wrong order, wrong number of arguments, wrong units (metres given where centimetres expected) |
| **Interface misunderstanding** | the caller makes a wrong assumption about what the other side does | assuming a search returns a sorted list when it does not; assuming null is never returned |
| **Timing errors** | the two sides run at different speeds | the consumer reads the buffer before the producer has filled it; a race condition on shared data |
| **Format / data type mismatch** | the two sides encode the same thing differently | one sends a date as `dd-mm-yyyy`, the other expects `yyyy-mm-dd`; one uses UTF-8, the other ASCII |
| **Protocol / sequence error** | the agreed order of calls is broken | calling `read()` before `open()`; not sending the expected acknowledgement |
| **Error-handling mismatch** | failures are reported in a way the caller does not handle | one side returns an error code, the caller expects an exception — so the failure passes silently |
| **Version mismatch** | the interface changed on one side only | a parameter was added to the API, but the old client still calls the old signature |

   How these errors are reduced
   - Write a **precise interface specification** — every parameter, its type, its unit, its valid range, and what happens on error.
   - Do **integration testing**, and use **contract tests** or interface stubs.
   - Use **strong typing** and compile-time checks where the language allows.
   - **Version the interface** so old and new clients can coexist.

   Points to note
   - Remember the key distinction: a **protocol** is the rule between the *same* layer on two different machines; an **interface** is the rule between *adjacent* layers or components.
   - The most dangerous error in the table is **error-handling mismatch**, because the system keeps running and gives wrong answers instead of failing visibly.

### UI Design Mistakes (1)

1. **What is the common mistake of UI design?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1036 (ET: BUET)]*


Answer: The mistakes below are the ones that appear again and again in real interfaces. The thread running through all of them is the same: the interface was designed around the **system** or the **developer**, not around the **user's task**.

   1. Showing too much at once
   - **Cluttered screens** with every field, button and option visible together. The user cannot find the one thing they came for.
   - **No visual hierarchy** — everything the same size and colour, so nothing stands out as the important action.
   - Fix: show the common case, hide the rare one behind "Advanced"; make the primary action visually dominant; use white space.

   2. Inconsistency
   - Different layouts, colours, button positions or wording on different screens of the same product. "Delete", "Remove" and "Erase" used for the same operation.
   - The user has to re-learn every screen instead of carrying one mental model.
   - Fix: a style guide and shared components; one word for one concept.

   3. Poor feedback
   - The user clicks and **nothing visibly happens**, so they click again and the order is placed twice.
   - No loading indicator, no confirmation after a save, no sign of what is selected.
   - Fix: every action gets an immediate visible response; show progress for anything slow.

   4. Unhelpful error messages
   - `Error 0x80070057` or "Invalid input" tells the user nothing.
   - Errors shown **after** submission instead of beside the field; the form clears what was typed.
   - Fix: say what went wrong, which field, and what to do about it, in plain language; validate as the user types; never discard their input.

   5. Ignoring accessibility
   - Text too small, grey text on a light background, colour as the **only** way of showing meaning, no keyboard navigation, images without alternative text.
   - Fix: adequate contrast, resizable text, full keyboard access, labels on every field, and never colour alone to convey information.

   6. Designing for the developer, not the user
   - The screens mirror the **database tables** rather than the user's workflow, so one simple task needs five screens.
   - Technical jargon, internal codes and raw error text leaked onto the screen.
   - Fix: design around the task the user is trying to finish, in the user's own vocabulary.

   7. No forgiveness
   - Destructive actions with **no confirmation and no undo**; losing a long form because the session timed out.
   - Fix: confirm destructive actions, offer undo, auto-save drafts.

   8. Ignoring the device and the context
   - A desktop layout forced onto a phone, touch targets too small for a finger, pages too heavy for a slow connection.
   - Fix: responsive design, finger-sized targets, test on real devices and real network speeds.

   9. Not testing with real users
   - The deepest mistake, and the cause of most of the others. Designers know where everything is; first-time users do not.
   - Fix: watch five real users attempt a real task. It exposes more problems than any internal review.

   Points to note
   - A one-line summary for the exam: **clutter, inconsistency, missing feedback, unclear errors, poor accessibility, and a design that follows the database instead of the user's workflow.**
   - The cheapest fix in all of user-interface work is **usability testing with five users**, done early.

   The two measures, drawn
   ![Coupling: the degree of interdependence between separate software modules, shown as the connections running between them](images/coupling.webp)

   ***Coupling** measures how much one module depends on another — how many connections run **between** modules. Low coupling is good: a change inside one module then does not force changes elsewhere. Worst to best: content, common, external, control, stamp, data coupling. (Diagram: GeeksforGeeks, "Coupling and Cohesion".)*

   ![Cohesion: how closely the elements inside a single module belong together and serve one purpose](images/cohesion.webp)

   ***Cohesion** measures how strongly the pieces **inside** one module belong together. High cohesion is good: the module does one job and does it completely. Worst to best: coincidental, logical, temporal, procedural, communicational, sequential, functional cohesion. The design rule is one line — **high cohesion, low coupling**. (Diagram: GeeksforGeeks, "Coupling and Cohesion".)*

## Software Cost Estimation & Build vs Buy Decisions (4)

1. **If you are CEO of a software company. You need to develop an ERP software from following three options (i) Buy (ii) Build (iii) Open Source Modification** *[NWPGCL Assistant Manager (ICT) 12.01.2024 compact it 292 (ET: BUET)]*


Answer: This is a **decision-tree / expected-cost** problem. The rule is simple: for each option work out the **expected cost** = Σ (probability × cost), then choose the lowest.

   A note on the data: **the cost-and-probability table printed with this question was not captured** when the paper was collected — only the three option names survived. The figures used below are the ones that appear with this question in the standard collections; if your paper shows different numbers, keep the method and substitute them.

   Assumed given data

| Option | Outcome | Probability | Cost |
|---|---|---|---|
| **Buy** | fixed price, no uncertainty | 1.00 | 50 lac |
| **Build** | development turns out easy | 0.30 | 40 lac |
| | development turns out hard | 0.70 | 50 lac |
| **Open-source modification** | the change needed is small | 0.20 | 30 lac |
| | the change needed is large | 0.80 | 50 lac |

   The decision tree
   ```
                        +--> BUY ------------------------- 50 lac  (certain)
                        |
   ERP software --------+--> BUILD ---+-- 0.30 --> 40 lac
                        |             +-- 0.70 --> 50 lac
                        |
                        +--> OPEN SOURCE ---+-- 0.20 --> 30 lac
                                            +-- 0.80 --> 50 lac
   ```

   Step 1 — expected cost of each branch
   $$E(\text{Buy}) = 50 \text{ lac}$$
   $$E(\text{Build}) = (0.30 \times 40) + (0.70 \times 50) = 12 + 35 = 47 \text{ lac}$$
   $$E(\text{Open source}) = (0.20 \times 30) + (0.80 \times 50) = 6 + 40 = 46 \text{ lac}$$

   Step 2 — compare

| Option | Expected cost | Best case | Worst case | Certainty |
|---|---|---|---|---|
| Buy | **50 lac** | 50 | 50 | fully certain |
| Build | **47 lac** | 40 | 50 | uncertain |
| **Open-source modification** | **46 lac** | 30 | 50 | uncertain |

   Decision
   - On expected cost alone, choose **Open-source modification (46 lac)** — the lowest of the three, slightly better than Build (47 lac) and clearly better than Buy (50 lac).

   What a CEO would weigh beyond the arithmetic
   - **Risk appetite.** All three options have the same **worst case of 50 lac**, so open-source modification has the better expected value with no extra downside. That makes it the clear choice here. If its worst case had been *above* 50, a risk-averse CEO working to a fixed government budget could reasonably prefer **Buy** for its certainty.
   - **Time to deliver.** Buy is fastest, build is slowest. An ERP needed this financial year may be worth paying extra for.
   - **Control and fit.** Build gives an exact fit; buy gives the vendor's design; open-source modification sits in between and avoids licence fees.
   - **Maintenance and lock-in.** A bought ERP depends on the vendor's roadmap and renewal pricing; open source keeps the source in your hands but needs in-house skill.
   - **Total cost of ownership**, not the purchase price: licences, support, training, data migration and future changes.

   Points to note
   - A certain outcome is written with probability 1, so its expected cost is just its cost. Do not multiply it by anything.
   - The probabilities on each branch must add up to 1. Check that before calculating — it is the quickest way to catch a misread table.
   - Expected cost is the right criterion only when the decision is repeated or the amounts are survivable. For a one-off decision that could bankrupt the company, the **worst case** matters more than the average.

2. **Given the following values, compute function point when all complexity adjustment factor (CAF) and weighting factors are average.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 492 (ET: N/A)]*


Answer: **Function Point (FP)** analysis measures the size of software from the **functionality the user sees**, so it is independent of the programming language and of how the code is written.

   The method has three steps: count the components → weight them → adjust for complexity.

   Given
   ```
   User Inputs  (EI)  = 50
   User Outputs (EO)  = 40
   User Inquiries(EQ) = 35
   User Files   (ILF) =  6
   External Interfaces(EIF) = 4
   All weighting factors and all complexity adjustment factors are AVERAGE.
   ```

   Step 1 — the standard weight table (the average column is used here)

| Component | Low | **Average** | High |
|---|---|---|---|
| External Input (EI) | 3 | **4** | 6 |
| External Output (EO) | 4 | **5** | 7 |
| External Inquiry (EQ) | 3 | **4** | 6 |
| Internal Logical File (ILF) | 7 | **10** | 15 |
| External Interface File (EIF) | 5 | **7** | 10 |

   Step 2 — Unadjusted Function Points (UFP)

| Component | Count | × Average weight | Subtotal |
|---|---|---|---|
| External Input | 50 | 4 | 200 |
| External Output | 40 | 5 | 200 |
| External Inquiry | 35 | 4 | 140 |
| Internal Logical File | 6 | 10 | 60 |
| External Interface File | 4 | 7 | 28 |
| **UFP (Count-Total)** | | | **628** |

   $$\text{UFP} = (50 \times 4) + (40 \times 5) + (35 \times 4) + (6 \times 10) + (4 \times 7) = 628$$

   Step 3 — the Complexity Adjustment Factor (CAF)
   - There are **14** general system characteristics (backup and recovery, data communication, performance, reusability, installation ease and so on). Each is rated **0 to 5**, where **3 = average**.
   $$\text{CAF} = 0.65 + 0.01 \times \sum f_i$$
   - All 14 factors average → $\sum f_i = 14 \times 3 = 42$
   $$\text{CAF} = 0.65 + 0.01 \times 42 = 0.65 + 0.42 = 1.07$$

   Step 4 — the adjusted Function Points
   $$\text{FP} = \text{UFP} \times \text{CAF} = 628 \times 1.07 = \mathbf{671.96 \approx 672}$$

   **Answer: UFP = 628, CAF = 1.07, FP ≈ 672.**

   A note on the other reading
   - Some textbooks and some exam keys read "all complexity adjustment factors are average" as meaning **CAF = 1**, giving FP = 628. Both appear in papers. The **standard formula** gives 1.07, so show the formula and the arithmetic — then either marking scheme can follow your working.
   - Sanity check on the range: CAF can only lie between **0.65** (all factors 0) and **1.35** (all factors 5), so 1.07 is correctly in the middle.

   Points to note
   - Remember the average weights: **4, 5, 4, 10, 7** for EI, EO, EQ, ILF, EIF. They are the most asked numbers in this topic.
   - From FP you can estimate effort: $\text{effort} = \text{FP} \div \text{productivity}$ (FP per person-month), and lines of code: $\text{LOC} = \text{FP} \times$ the language factor (about 53 for Java, 128 for C).
   - FP is measured from the **requirements**, so it can be computed long before any code exists — which is exactly why it is used for early estimation.

3. **Your company earn a contract to develop a system for a government agency. The project team is considering whether to build the system from scratch, or reuse existing partial-experience components, or buy an available software product and modify it to meet the requirement. As analyst you have made a decision tree as a figure.** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 459 (ET: BUET)]*


Answer: The decision has three branches — **build**, **reuse** or **buy and modify** — and the analyst's job is to put a cost, a time and a risk on each one and pick the branch with the best expected outcome.

   The decision tree
   ```
                                  +--> BUILD FROM SCRATCH
                                  |      highest cost, longest time, full control
                                  |
   Development decision ----------+--> REUSE EXISTING COMPONENTS
                                  |      medium cost and time, integration risk
                                  |
                                  +--> BUY AND MODIFY A PRODUCT
                                         lowest cost, shortest time, least control
   ```

   Comparing the three options

| Option | Cost | Time to deliver | Control / customisation | Main risk |
|---|---|---|---|---|
| **Build from scratch** | highest | longest | full — it is exactly what you specified | schedule and budget overrun; every defect is yours to find and fix |
| **Reuse existing components** | medium | medium | good — you write only the glue and the gaps | integration risk; the components may not fit together cleanly |
| **Buy and modify a product** | lowest | shortest | least — you live with the vendor's design | vendor lock-in; a required change may simply be impossible |

   How the tree is actually evaluated
   - Each branch is given an **estimated cost** and a **probability** for each outcome (for example "completes on budget" and "overruns"), and the **expected cost** of the branch is the sum of (probability × cost) over its outcomes.
   - The branch with the **lowest expected cost that still meets the requirements** is chosen.
   ```
   Example arithmetic for one branch:
     Build:  0.6 chance of costing 380 units  +  0.4 chance of costing 450 units
             expected cost = (0.6 x 380) + (0.4 x 450) = 228 + 180 = 408 units
   ```

   Factors that decide it in this particular case — a **government agency** contract
   - **Fit to requirements.** Government rules, reporting formats and approval workflows are often unique. If no product fits, "buy" is not really an option.
   - **Security and data residency.** Public data may be legally required to stay on government servers; many commercial products cannot satisfy that.
   - **Long-term maintenance.** Who maintains it in ten years? A bought product depends on the vendor still existing.
   - **Source-code ownership.** Government contracts often demand the source code and full intellectual property — which rules out most commercial products.
   - **Procurement rules.** A purchase may need an open tender, which can take longer than building.
   - **Our own experience.** The question says the team has **partial experience** with existing components, which raises the value of the reuse branch.

   The usual recommendation
   - Choose **reuse** when the components genuinely cover the stable, common parts (authentication, reporting, payment) — and build only the agency-specific logic. It gives most of the speed of buying with most of the control of building.
   - Choose **build** only when the requirements are genuinely unique or when the law demands full ownership and control.
   - Choose **buy and modify** when a product already fits closely and the deadline is short.

   Points to note
   - Compare **total cost of ownership**, not purchase price: licences, support, training, migration and the cost of future changes.
   - "Cheapest" is not the criterion. The criterion is the **lowest expected cost among the options that actually meet the requirement**.

   Estimating before deciding
   ![COCOMO's organic, semi-detached and embedded project classes with their effort equations](images/cocomo-types.webp)

   *A build-versus-buy decision needs a number on the "build" side, and that number comes from an estimation model: **COCOMO** from estimated size, or **function points** from the counted inputs, outputs, enquiries, files and interfaces. Compare that against the licence plus customisation plus annual maintenance cost of buying. (Diagram: GeeksforGeeks, "COCOMO Model".)*

4. **Which factors are to be consider as software pricing?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 678 (ET: N/A)]*


Answer: An important idea first: **price is not the same as cost.** Cost is what it takes us to build the software; price is what we choose to charge. Price = cost + profit, **adjusted** by a number of business factors.

   1. Cost-based factors
   - **Development effort and cost** — the base figure, estimated with **COCOMO**, **Function Point** analysis or expert judgement: salaries, hardware, software licences, tools, office overhead.
   - **Maintenance and support cost after delivery** — bug fixes, upgrades, a help desk, hosting. On a long-lived system this often exceeds the development cost and must be priced in.
   - **Training, documentation and deployment cost** — user training, manuals, data migration, installation.
   - **Overheads and profit margin** — the organisation's running cost plus the profit it needs.

   2. Risk and uncertainty factors
   - **Uncertainty in the estimate.** When the organisation is unsure of its own estimate it adds a **contingency** on top of its normal profit. The less certain the estimate, the larger the contingency.
   - **Requirements volatility.** If the customer is likely to keep changing the requirements, the price is raised — or the contract is written to charge for changes separately.
   - **Technical risk.** Unproven technology, a hard integration or a very tight schedule all raise the price.

   3. Market and business factors
   - **Market opportunity.** A developer may deliberately quote a **low price to enter a new market segment**, accepting a small profit now for larger contracts later.
   - **Competition.** A tender against several bidders forces the price down; being the only capable supplier allows it to be higher.
   - **The customer's budget and willingness to pay** — including the return on investment the customer expects to get.
   - **"Pricing to win"** — quoting whatever the customer has budgeted rather than what the work costs, then fitting the scope to that price. Common, and dangerous if the scope is not controlled.

   4. Contractual and legal factors
   - **Contract type.** Fixed-price contracts carry the risk on the supplier, so they are priced higher; time-and-materials contracts move the risk to the customer and are priced lower.
   - **Who owns the source code and the intellectual property.** If the customer takes full ownership, the supplier cannot resell the work and must charge more.
   - **Licensing model** — one-time purchase, annual subscription, per-user, per-device, or usage-based.
   - **Penalty and SLA clauses** — late-delivery penalties and uptime guarantees carry a cost and raise the price.

   5. Product and organisational factors
   - **Financial health of the developer.** A company short of cash may cut the price to win immediate work.
   - **Number of expected customers.** A product sold to thousands can carry a low unit price; a one-off bespoke system carries the whole cost alone.
   - **Expected product lifetime and upgrade path.**

   Points to note
   - The one-line answer: **price = estimated cost + profit, adjusted for risk, market opportunity, competition and contract terms.**
   - The two factors examiners most want named are **market opportunity** (price low now to enter a market) and **cost-estimate uncertainty** (add a contingency).
   - A **fixed-price** contract on volatile requirements is the classic way to lose money — either price the risk in, or control changes formally.

   Where the cost model fits
   ![The three COCOMO project types — organic, semi-detached and embedded — with the effort and duration formula for each](images/cocomo-types.webp)

   *Pricing is driven by **size** (lines of code or function points), **project type** (COCOMO's organic, semi-detached or embedded), **team experience and productivity**, **schedule pressure** (a compressed deadline costs more, not less), **required reliability and security**, **tools and platform**, plus the market factors — competition, the customer's budget, the value of winning the contract, and the risk of change. (Diagram: GeeksforGeeks, "COCOMO Model".)*

## IT Governance, Audit & Risk Management (4)

1. **Difference between: Policy, Guideline, Procedure; why auditor must focus on control as a system? Explain four types of risks auditor faces, Explain each of theme.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 310 (ET: BIBM)]*

Answer:
   | Term | Meaning |
   |---|---|
   | Policy | A high-level statement of intent, e.g. "All passwords must be changed every 90 days" |
   | Guideline | A recommended, non-mandatory way to follow a policy |
   | Procedure | Step-by-step instructions to carry out a policy, e.g. exact steps to reset a password |

   Why an auditor must focus on control as a `system`: individual controls can each look fine on their own but still fail to prevent a fraud or error if they do not work together consistently — the auditor must check that controls interact correctly across the whole process, not just that each one exists.

   Four types of audit risk:
   - Inherent Risk: the risk that exists in a process before any controls are applied (e.g. cash handling is naturally high-risk).
   - Control Risk: the risk that an existing control fails to prevent or detect an error.
   - Detection Risk: the risk that the auditor's own testing fails to catch a material misstatement.
   - Business Risk: the overall risk to the organization's objectives, from external factors like market or regulatory change.

2. **A bank has association with two different service providers as their payment gateways. The bank hires Mr. X to audit the payment gateway based on risk and threat detection. Which possible scenarios Mr. X will face?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 443 (ET: BIBM)]*


Answer: Mr. X is auditing **two different payment gateways used by one bank**. The fact that there are *two* providers is the heart of the question: every risk below comes either from one provider alone or from the **seam between them**.

   1. Inconsistent security standards between the two providers
   - One may enforce TLS 1.3, strong tokenisation and full **PCI-DSS** compliance while the other still allows an older protocol or weaker encryption.
   - The bank's real security is that of the **weaker** gateway — an attacker simply routes through the weak link. Mr. X must compare the two against the same checklist, not audit them separately.

   2. Compliance gaps
   - One provider may hold a current PCI-DSS certificate and the other an expired one, or may not meet **Bangladesh Bank's** ICT security guideline.
   - Cross-border data residency is a second trap: a provider processing or storing card data abroad may breach local regulation.

   3. Failover and availability
   - If one gateway goes down, does traffic switch to the other **automatically**, and is the switch tested? An untested failover is the same as no failover.
   - A half-completed switch during an outage can produce **duplicate charges** or lost transactions.

   4. Reconciliation mismatches
   - Two gateways mean two settlement files, two formats, two cut-off times and possibly two currencies.
   - Mr. X will meet transactions that are **successful at the gateway but missing in the core banking system**, refunds recorded once in one place and twice in another, and end-of-day totals that do not agree.

   5. Unclear SLA and responsibility
   - When a payment fails **between** the two systems, which provider owns the incident? Who refunds the customer, and within how many days?
   - Overlapping or vague SLAs are a classic audit finding, and so is the absence of any agreed incident-response time.

   6. Access control and key management
   - Two sets of API keys, merchant IDs and certificates, often held by different teams, with no single owner.
   - Typical findings: keys never rotated, production keys sitting in source code or in a shared spreadsheet, and former employees still holding access.

   7. Logging, monitoring and audit trail
   - Two different log formats and two retention periods make it hard to reconstruct one customer's journey end to end.
   - Without a correlated audit trail, fraud detection and dispute handling both break down.

   8. Vendor and concentration risk
   - **Lock-in**: a proprietary integration that cannot be moved quickly if the provider fails or raises its price.
   - **Fourth-party risk**: each provider may itself depend on sub-processors the bank has never assessed.
   - Financial instability of a provider is a direct risk to the bank's service.

   9. Transaction integrity and fraud
   - **Double posting** when a response is retried; **orphan transactions** debited at the gateway but never credited to the merchant.
   - Different fraud-scoring rules at the two gateways let an attacker test cards on the weaker one.

   What Mr. X should produce
   - One **common control checklist** applied identically to both providers, a **risk register** with each finding rated by likelihood and impact, the **gap analysis** against PCI-DSS and Bangladesh Bank guidelines, and a prioritised remediation plan with owners and dates.

   Points to note
   - The single most valuable audit point here is this: **using two providers improves availability but doubles the attack surface**, and the bank's security level is set by the weaker of the two.
   - Reconciliation between two gateways is the finding that appears most often in practice, and it is also the one that costs real money.

3. **(ক) Software risk কত প্রকার ও কী কী? Risk management process চিত্রের মাধ্যমে বুঝিয়ে লিখুন।** *[Software Assistant Programmer 13.10.2022 compact it 709 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.)

   What a software risk is
   - A **risk** is a **possible** future problem — not a problem that has already happened. It has two defining features: **uncertainty** (it may or may not occur) and **loss** (if it occurs, something is damaged).

   Types of software risk — **three** main kinds

| # | Type | Threatens | Typical examples |
|---|---|---|---|
| 1 | **Project risk** | the **project plan** — budget, schedule, resources | schedule slippage, cost overrun, a key developer resigning, the customer not being available, unrealistic deadlines |
| 2 | **Technical risk** | the **quality and correctness** of the product | ambiguous or changing specification, unproven technology, difficult integration, poor design, testing difficulties, technology becoming obsolete |
| 3 | **Business risk** | the **viability** of the product | building a product nobody wants, losing management support, losing the budget, a competitor releasing first, the product not fitting the company's strategy |

   - Schedule slippage is treated as the most serious project risk in software, because software is **intangible** — there is nothing physical to look at, so a project can be far behind before anyone notices.
   - Technical risks usually come from the team's **limited knowledge** of the problem or the technology.

   Risk management process

   ![The risk management process as a closed loop: identify the risks, analyse them, prioritise them, plan the mitigation, and monitor, feeding back to identification](images/risk-management-process-gfg.webp)

   *It is a loop, not a list. New risks appear as the project moves on, and old risks change their probability, so the whole cycle is repeated at every milestone. (Diagram: GeeksforGeeks, "Risk Management in Software Engineering".)*

| Step | What is done | Output |
|---|---|---|
| **1. Risk identification** | systematically list what could go wrong, using checklists, brainstorming and past project data | a **risk register** |
| **2. Risk analysis** | estimate each risk's **probability** and its **impact** | each risk scored |
| **3. Risk prioritisation** | rank by **risk exposure = probability × impact (cost)**, so attention goes where it matters | an ordered list |
| **4. Risk mitigation planning** | decide what to do: **avoid**, **reduce**, **transfer** (insure or outsource) or **accept**; write a contingency plan for the top risks | a mitigation plan |
| **5. Risk monitoring** | track whether each risk is growing or shrinking, check whether the mitigation is working, and watch for **new** risks | updated register, fed back to step 1 |

   - Example of risk exposure: a risk with a 40% chance of costing 500,000 Tk has an exposure of 0.4 × 500,000 = **200,000 Tk**. That number is what lets two very different risks be compared and ranked.
   - This whole cycle is often called the **RMMM plan** — Risk Mitigation, Monitoring and Management.

   Points to note
   - It is a **loop, not a checklist.** The register is reviewed at every milestone, because risks change and new ones appear.
   - "Risk" is not the same as "problem". Once it has happened it is no longer a risk — it is an issue, and it is handled by the contingency plan, not by the risk process.

4. **Draw risk analysis digram.** *[NESCO Manager (Software) 2018 compact it 1210 (ET: N/A)]*


Answer: **Risk analysis** is the second step of risk management: every identified risk is given a **probability** and an **impact**, and the two together decide its priority.

   ![The risk management process as a closed loop: identify the risk, estimate its probability and impact, prioritise, plan the mitigation, then monitor and review and start again](images/risk-management-process-gfg.webp)

   *Risk analysis is the middle part of this loop: each identified risk is given a probability and an impact, and the two multiplied together give the **risk exposure** used to rank them. (Diagram: GeeksforGeeks, "Risk Management in Software Engineering".)*

   The steps shown in the diagram

| Step | What happens |
|---|---|
| **1. Identify the risk** | list everything that could go wrong — from checklists, brainstorming and past projects |
| **2. Estimate probability and impact** | how likely is it (0 to 1, or low/medium/high) and how much would it cost if it happened |
| **3. Prioritise** | rank by **risk exposure = probability × impact** |
| **4. Plan the mitigation** | decide: avoid, reduce, transfer or accept; write a contingency plan for the top risks |
| **5. Monitor and review** | has the probability changed? is the mitigation working? have new risks appeared? |
| → | the loop returns to step 1 at every milestone |

   The risk-exposure calculation
   ```
   Risk exposure (RE) = probability of the risk x cost if it happens

   Risk A : 40% chance of costing 500,000 Tk  ->  RE = 0.4 x 500,000 = 200,000 Tk
   Risk B : 90% chance of costing 100,000 Tk  ->  RE =  0.9 x 100,000 =  90,000 Tk

   Risk A is ranked ABOVE Risk B, even though B is far more likely.
   ```

   The risk matrix — the other common way to draw this

```
   IMPACT
     High  |  Medium  |  High    |  Critical |
   Medium  |  Low     |  Medium  |  High     |
      Low  |  Low     |  Low     |  Medium   |
           +----------+----------+-----------+
              Low        Medium      High
                      PROBABILITY
```
   - Risks in the **Critical** and **High** cells get a written mitigation plan and a named owner; the rest are simply monitored.

   The four responses to a risk

| Response | Meaning | Example |
|---|---|---|
| **Avoid** | change the plan so the risk cannot occur | drop the unproven technology |
| **Reduce (mitigate)** | lower its probability or its impact | train the team; build a prototype first |
| **Transfer** | move it to someone else | insurance, or a fixed-price contract with a supplier |
| **Accept** | live with it, but prepare a contingency | keep a reserve budget and a fallback plan |

   Points to note
   - The output of risk analysis is a **prioritised risk register**, not just a list. Priority comes from **probability × impact**, and that product is the single most asked formula in this topic.
   - A low-probability, catastrophic risk (total data loss) can outrank a high-probability, trivial one — which is exactly why the two factors are multiplied rather than judged separately.

## Data Flow Diagrams (DFD) (2)

1. **(ক) Data Flow diagram (DFD) কী? DFD- তে কী কী Symbols ব্যবহার করা হয়?** *[Software Assistant Programmer 13.10.2022 compact it 707 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.)

   What a DFD is
   - A **Data Flow Diagram (DFD)** is a graphical tool that shows **how data moves through a system** — where it comes from, which processes transform it, where it is stored, and where it finally goes.
   - It answers *what data goes where*, in a picture that a non-technical user can read and check. It is one of the main tools of structured analysis.
   - A DFD shows **data flow only**. It deliberately shows **no decisions, no loops, no timing and no order** — that is the job of a flowchart, not a DFD.

   The four standard symbols

| Symbol | Name | Drawn as | Meaning | Example |
|---|---|---|---|---|
| ○ | **Process** | circle (Yourdon) or rounded rectangle (Gane–Sarson) | a function that **transforms** input data into output data; labelled with a verb phrase and a number | `1.0 Validate Order` |
| ▭ | **External entity** | rectangle (square) | a source or destination of data that lies **outside** the system boundary; labelled with a noun | `Customer`, `Bank`, `Supplier` |
| ▤ | **Data store** | open-ended rectangle, or two parallel lines | a place where data **rests** between processes; labelled `D1`, `D2` … | `D1 Order Database` |
| → | **Data flow** | a labelled arrow | the **path and content** of data moving between the three symbols above | `Filled order form` |

   ```
   +------------+   order form   +---------------------+   valid order   ==================
   |  Customer  |--------------->|  1.0 Validate Order |---------------> D1 | Order Database
   +------------+                +---------------------+                ==================
        ^                                                                       |
        |                        +---------------------+                        |
        +------------------------|  2.0 Send Receipt   |<-----------------------+
             receipt             +---------------------+       order record
   ```

   Rules that must be followed
   - A data flow must **touch at least one process**. Entity → entity, store → store, or entity → store directly is illegal.
   - Every process must have **at least one input and at least one output**. A process with only inputs is a "black hole"; one with only outputs is a "miracle".
   - Every arrow is **labelled with the data it carries**, never with a verb.
   - Processes are **numbered** so they can be exploded into the next level.

   Levels of DFD
   - **Level 0 (Context diagram)** — the whole system as **one** process, with all the external entities around it. No data stores.
   - **Level 1** — that single process broken into its main processes (1.0, 2.0, 3.0 …), now showing the data stores.
   - **Level 2 and below** — each level-1 process exploded further (2.1, 2.2 …) until the detail is enough.
   - The input and output flows of a process must **balance** with those of the diagram that explodes it.

   Points to note
   - **DFD ≠ flowchart.** A DFD shows data movement; a flowchart shows control flow with decisions and loops. Writing a diamond decision box in a DFD is the most common mistake.
   - Two notations exist — **Yourdon–DeMarco** (circles) and **Gane–Sarson** (rounded rectangles). Either is accepted; just stay consistent.

   DFD-র চিহ্নগুলো
   ![The symbols used in a data flow diagram — the external entity, the process, the data store and the data flow arrow — in both Yourdon and Gane–Sarson notation](images/dfd-symbols.webp)

   *চারটি চিহ্ন — **External entity** (বর্গক্ষেত্র: সিস্টেমের বাইরের উৎস বা গন্তব্য), **Process** (বৃত্ত বা গোলাকার আয়তক্ষেত্র: যে কাজটি তথ্য রূপান্তর করে), **Data store** (দুই রেখার মাঝে নাম: যেখানে তথ্য জমা থাকে), এবং **Data flow** (তীর: তথ্য কোন দিকে যাচ্ছে)। **Level 0 (context diagram)**-এ পুরো সিস্টেম একটিই process, আর নিচের লেভেলগুলোতে সেটি ভেঙে বিস্তারিত দেখানো হয়। (Diagram: GeeksforGeeks, "Data Flow Diagrams".)*

2. **১ জন ব্যক্তি ১টি Bank Account খোলার জন্য একটি form fillup করেন। এরপর তাতে Manager স্বাক্ষর করেন। এবার উক্ত Account-এ ঐ ব্যক্তি কিছু টাকা Deposit করলে Account সচল হয়। এই Process টি DFD এর মাধ্যমে প্রকাশ করুন।** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 913 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.)
   ```
   +------------+  filled form   +------------------+  verified form  +-----------+
   |  Customer  |--------------->|  1.0 Verify Form |---------------->|  Manager  |
   | (external  |                +------------------+                 | (external |
   |   entity)  |                                                     |  entity)  |
   +------------+                                                     +-----------+
         |                                                                  |
         |                       +----------------------+   signature       |
         |                       | 2.0 Approve Account  |<------------------+
         |                       +----------------------+
         |                                  | account record
         |                                  v
         |                       ==========================
         |                        D1 |   Account  Database
         |                       ==========================
         |                            ^                |
         | deposit amount             | updated        | current
         |                            | balance        | balance
         v                            |                v
   +--------------------------------------------------------+
   |              3.0  Activate Account                     |
   +--------------------------------------------------------+
                            | active account
                            v
                      +------------+
                      |  Customer  |
                      +------------+

   Notation:  [ rectangle ] = external entity   ( or [n.0 ...] ) = process
              == open box ==  = data store      ---->  = data flow
   ```

   *This is a level-1 DFD: it shows the three processes inside the "open an account" function, the one data store they share, and the two external entities. A DFD shows **what data moves where** — never the order in which things happen, and never any decision or loop.*
   - The customer fills a form, which Process 1.0 verifies; the Manager's signature drives Process 2.0, which stores the account in the Account DB; the customer's deposit then drives Process 3.0, which updates the balance and activates the account.

## Code Smells & Refactoring (2)

1. **Give examples of the following code smells:** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1366 (ET: BUET)]*


Answer: A **code smell** is not a bug — the program runs correctly. It is a **surface sign in the code that something deeper in the design is wrong**, and that it will make future change painful. Each smell has a standard refactoring that removes it.

   (a) Feature envy
   - **What it is:** a method is more interested in **another class's data** than in its own. It spends most of its body calling getters on some other object.
   - **Example:**
   ```java
   class Invoice {
       double computeDiscount(Customer c) {
           if (c.getMembershipYears() > 5 && c.getTotalPurchases() > 100000
               && c.getRegion().equals("Dhaka")) {
               return 0.15;
           }
           return 0.05;
       }   // every line reads Customer, nothing reads Invoice
   }
   ```
   - **Why it is bad:** the discount rule really belongs to `Customer`. As written, any change to `Customer`'s data breaks `Invoice`, which is unnecessary coupling.
   - **Refactoring:** **Move Method** — move `computeDiscount()` into `Customer`, so `Invoice` just calls `customer.discountRate()`.

   (b) Dead code
   - **What it is:** code that is never executed — a method nobody calls, a variable nobody reads, a branch whose condition can never be true, or code left behind a permanently false feature flag.
   - **Example:**
   ```java
   // replaced by calculateTaxV2() in 2021, still sitting in the file
   private double oldCalculateTax(double amount) {
       return amount * 0.10;
   }
   ```
   - **Why it is bad:** every reader has to work out whether it matters, it still has to compile and be maintained, and it makes the class look bigger than it is.
   - **Refactoring:** **delete it.** Version control already keeps the history, so nothing is lost. Remove it in small pieces and re-run the tests after each removal.

   (c) Duplicate code
   - **What it is:** the same block appearing in more than one place. It is the most common smell of all.
   - **Example:** the same twelve lines of phone-number validation copy-pasted into `RegistrationController`, `ProfileController` and `OrderController`.
   - **Why it is bad:** a fix must be made in every copy, and one copy is always missed. The copies then drift apart and the system behaves differently on different screens.
   - **Refactoring:** **Extract Method** when the copies are in one class; **Pull Up Method** or a shared `Validator` class when they are in several. This is the **DRY** principle — every piece of knowledge should have one single home.

   (d) Shotgun surgery
   - **What it is:** one small change in the requirements forces **small edits in many different files**.
   - **Example:** the VAT rate changes from 15% to 7.5%, and you must edit ten files because the number and the calculation are written out separately in each.
   - **Why it is bad:** it is slow and it is dangerous — one of the ten places is always forgotten, and the bug appears months later.
   - **Refactoring:** **Move Method / Move Field** to pull the scattered pieces into one class (for example a `TaxPolicy` class), so that the change has one single home.

   Summary

| Smell | The sign | The fix |
|---|---|---|
| Feature envy | a method uses another class's data more than its own | Move Method |
| Dead code | nothing calls it, nothing reads it | delete it |
| Duplicate code | the same block in several places | Extract Method / Pull Up Method |
| Shotgun surgery | one change forces edits in many files | Move Method / Move Field into one class |

   Points to note
   - Feature envy and shotgun surgery are **opposites**: feature envy is one method reaching into one other class; shotgun surgery is one responsibility spread across many classes.
   - Never refactor without tests. The whole point of refactoring is to change the structure **without changing the behaviour**, and only tests can prove that.

2. **What is reverse engineering and forward engineering?** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 860-861 (ET: N/A)]*


Answer:

   Forward engineering
   - **Forward engineering** is the normal, forward direction of development: start from **requirements**, produce a **design**, and from the design produce **working source code**.
   ```
   Requirements  ->  Design  ->  Code  ->  Running system
   ```
   - It is what every new project does. The abstraction level goes **down** at each step: from an idea, to a model, to concrete code.
   - Example: writing an SRS, drawing the class and ER diagrams, then writing the Java and SQL from them.

   Reverse engineering
   - **Reverse engineering** is the opposite direction: start from an **existing system** — its source code, or even a compiled binary — and work **backwards** to recover its **design, structure and requirements**.
   ```
   Running system / code  ->  Design  ->  Requirements (recovered)
   ```
   - The abstraction level goes **up**: from code, to a model, to an understanding of what it was meant to do.
   - **Why it is done:** the documentation was lost or never written; the original developers have left; a legacy system must be understood before it can be changed or replaced; a defect must be traced; a competitor's file format or protocol must be understood for interoperability; or malware must be analysed by a security team.
   - **Typical steps:** collect the code and whatever documents exist → extract the program structure (call graphs, module dependencies) → recover the data structures and the control flow → draw the design models (class diagram, ER diagram, DFD) → write the recovered documentation.
   - **Tools:** class-diagram generators from source, call-graph and dependency analysers, database schema extractors, decompilers and disassemblers.
   - **Important:** reverse engineering **only recovers understanding; it does not change the system.**

   Re-engineering — how the two meet
   - **Re-engineering (software re-engineering)** is reverse engineering **plus** forward engineering: understand the old system, restructure it, then build an improved version from that understanding, keeping the same business function.
   ```
   Old system --reverse engineering--> recovered design --restructure-->
                improved design --forward engineering--> New system
   ```
   - Example: a 20-year-old COBOL system on flat files is analysed, its data model recovered, redesigned onto a relational database, and rebuilt as a web application with the same business rules.

   Comparison

| Point | Forward engineering | Reverse engineering |
|---|---|---|
| Direction | requirements → code | code → design → requirements |
| Abstraction | goes **down** (high to low) | goes **up** (low to high) |
| Input | SRS and design documents | existing source code or binary |
| Output | new working software | recovered design and documentation |
| Purpose | build something new | understand something that exists |
| Typical use | a new project | legacy systems, maintenance, security analysis |

   Points to note
   - Reverse engineering is legitimate and routine in maintenance, but the **legal position depends on the purpose**: understanding a system you own or are licensed to maintain, or achieving interoperability, is normally fine, while copying a competitor's protected design or breaking a licence agreement is not.
   - Remember the one-line distinction: **forward engineering creates; reverse engineering understands; re-engineering does both to rebuild.**

## Open Source Software & Licensing (2)

1. **Write down the advantages and disadvantages of Open source software with example.** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 549 (ET: BIBM)]*


Answer: **Open source software (OSS)** is software whose **source code is published**, so that anyone may read it, run it, modify it and redistribute it, under the terms of its licence.

   Advantages
   - **Free to acquire.** No licence fee, which matters enormously for schools, government offices and startups. Examples: **Linux**, **MySQL**, **PostgreSQL**, **Apache**, **Firefox**, **LibreOffice**, **Python**.
   - **The source code is available.** You can read exactly what it does, fix a bug yourself, and are never blocked waiting for a vendor.
   - **Full customisation.** The software can be adapted to a local need — Bangla language support, a local payment method, a government reporting format — which closed software rarely allows.
   - **No vendor lock-in.** The vendor cannot raise the price, drop the product or force an upgrade. If the project is abandoned, the code can be forked and continued.
   - **Fast fixes and large-scale review.** A big community finds and reports defects quickly, and many eyes on the code means security holes are often found and patched faster.
   - **Transparency and trust.** Anyone can verify there is no hidden tracking or backdoor — one reason governments prefer OSS for sensitive systems.
   - **Open standards and interoperability.** OSS usually uses open file formats, so data is not trapped.
   - **Learning value.** Students can read production-quality code, which is impossible with proprietary software.

   Disadvantages
   - **No guaranteed support or warranty.** Help comes from forums and mailing lists. There is nobody contractually obliged to fix your problem by Monday. (Paid support can be bought — Red Hat for Linux — but then it is no longer free.)
   - **Documentation is often incomplete** or out of date, and inconsistent between versions.
   - **Uneven quality.** Contributions come from many people; some projects are excellent, others are abandoned half-finished.
   - **Needs in-house skill.** The ability to modify the code is only useful if you have developers who can. Many organisations do not.
   - **Compatibility problems.** Hardware drivers and file formats from proprietary vendors may be missing or imperfect.
   - **Hidden costs.** Installation, integration, training and migration can cost more than the licence that was saved.
   - **Licence obligations.** The **GPL** is "copyleft": if you distribute a modified version, you must publish your source too. Mixing licences carelessly creates real legal risk.
   - **Security cuts both ways.** Open code is reviewed by defenders, but also read by attackers, and an unmaintained project may keep a known hole open for years.

   Comparison with proprietary software

| Point | Open source | Proprietary |
|---|---|---|
| Source code | public and modifiable | closed, owned by the vendor |
| Cost | usually free | licence fee |
| Support | community (paid support optional) | official vendor support |
| Customisation | unlimited | only what the vendor allows |
| Example OS | **Linux** | **Windows**, **macOS** |

   Points to note
   - "Open source" is not the same as "free of cost". It means **freedom to use, study, modify and share**; some open-source products are sold commercially.
   - Common licences: **GPL** (copyleft — derivatives must also be open), **MIT** and **Apache 2.0** (permissive — derivatives may be closed).

2. **Open source এবং Proprietary Software -এর মধ্যে পার্থক্য লিখুন। একটি Open source এবং একটি Proprietary Operating system এর উদাহরণ দিন।** *[41th BCS 2021 compact it 881-882 (ET: N/A)]*


Answer: (Answered in English, as required for IT topics.)

   Definitions
   - **Open source software** — the source code is published, and the licence lets anyone **use, study, modify and redistribute** it.
   - **Proprietary (closed source) software** — the source code is kept secret by the owner, and the user receives only the compiled program under a licence that limits what may be done with it.

   | Point | Open Source | Proprietary |
   |---|---|---|
   | Source code | published; anyone may read and modify it | closed; owned and kept secret by the vendor |
   | Ownership | the community / the project, under an open licence | one company or individual |
   | Cost | usually free of charge | usually a paid licence, per user or per device |
   | Licence terms | permits use, modification and redistribution (GPL, MIT, Apache) | restricts copying, modifying and reselling (EULA) |
   | Customisation | unlimited — you may change the code yourself | only what the vendor allows |
   | Support | community forums, mailing lists; paid support optional | official vendor support, with a contract and an SLA |
   | Updates | from the community, often rapid | from the vendor, on its own schedule |
   | Security model | transparent — anyone can audit the code | "security through obscurity"; you trust the vendor |
   | Vendor lock-in | none; the code can be forked | high; you depend on the vendor's pricing and plans |
   | Documentation | varies, sometimes incomplete | usually professional and complete |
   | Accountability | no warranty, no legal guarantee | contractual warranty and liability |
   | Example OS | **Linux** (Ubuntu, Fedora, Debian) | **Windows** (also macOS) |
   | Other examples | MySQL, Apache, Firefox, LibreOffice, Python | Oracle Database, MS Office, Adobe Photoshop |

   The examples asked for
   - **Open source operating system: `Linux`** (for example Ubuntu, Fedora, Debian, or Android, whose core is Linux).
   - **Proprietary operating system: `Windows`** (macOS and iOS are also proprietary).

   Points to note
   - Open source does **not** mean free of cost, and proprietary does **not** mean paid. The real difference is **what the licence permits**, not the price. Red Hat Enterprise Linux is open source and sold commercially; Internet Explorer was proprietary and free.
   - Choose open source when customisation, cost and avoiding lock-in matter and you have the in-house skill; choose proprietary when guaranteed support, accountability and a polished product matter more.

## CI/CD & DevOps Methodologies (1)

1. **What is CI/DI development model?** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1333 (ET: BUET)]*


Answer: **CI/CD** stands for **Continuous Integration / Continuous Delivery (or Continuous Deployment)**. It is the DevOps practice of **automating the build, test and release of software**, so that a change can go from a developer's machine to production safely and often — many times a day instead of once every few months.

   Continuous Integration (CI)
   - Developers **merge their work into the shared main branch frequently** — ideally several times a day, never letting a branch live for weeks.
   - **Every merge automatically triggers a build and the full test suite.** If the build or any test fails, the team is told within minutes and fixing it is the top priority.
   - The problem it solves: **integration hell**. When everyone integrates once at the end, hundreds of conflicts and interface mismatches surface together, at the worst possible moment. Integrating in small pieces every day makes each conflict tiny.

   Continuous Delivery (CD)
   - Every change that passes CI is **automatically packaged and deployed to a staging environment**, so that a release-ready build always exists.
   - The final push to production is a **business decision made by a human**, usually one click.

   Continuous Deployment (also CD)
   - The stricter version: a change that passes every automated check goes **straight to production with no human step at all**.
   - It requires very high confidence in the automated tests, plus monitoring and an automatic rollback.

   The pipeline
   ```
   Developer commits
          |
   [ CI ] automated build
          |
   [ CI ] unit tests, static analysis, security scan
          |
   [ CI ] integration tests, artifact built
          |
   [ CD ] deploy to STAGING  --  this is Continuous DELIVERY
          |
       approval?   ---- human click ----> PRODUCTION   (Continuous Delivery)
          |
          +-------- no human step -------> PRODUCTION   (Continuous Deployment)
   ```

   ![The DevOps life cycle as a continuous loop: plan, code, build, test, release, deploy, operate and monitor, with monitoring feeding back into planning](images/devops-lifecycle.webp)

   *CI/CD is the automated part of this loop. Continuous Integration covers code → build → test on every commit; Continuous Delivery keeps the tested build always ready to ship; Continuous Deployment pushes it to production automatically. (Diagram: GeeksforGeeks, "DevOps Lifecycle".)*

   Delivery vs Deployment — the one difference

| | Continuous Delivery | Continuous Deployment |
|---|---|---|
| Automated up to | staging; production is one click | production, fully automatic |
| Human approval | yes, before production | none |
| Needed when | releases must be timed, or regulated | tests and monitoring are strong enough |

   Benefits
   - Bugs are found **minutes** after they are written, when they are cheapest to fix.
   - Releases become small, frequent and low-risk instead of large and frightening.
   - Manual, repetitive and error-prone release steps disappear.
   - Faster feedback from real users, and a much shorter time to market.
   - Rollback is easy, because each change is small and each build is versioned.

   Common tools
   - **Jenkins, GitLab CI, GitHub Actions, CircleCI, Travis CI, Azure DevOps** for the pipeline; **Docker** and **Kubernetes** for packaging and deployment; **Ansible** and **Terraform** for infrastructure.

   Points to note
   - "CI/DI" in the question is a typo for **CI/CD**.
   - The one-line distinction worth memorising: **CI merges and tests every change; CD keeps every tested change ready to release (Delivery) or releases it automatically (Deployment).**
   - CI without a good automated test suite is pointless — the pipeline would simply deliver untested code faster.

## UI/UX Design (1)

1. **What is UI/UX? What is the difference between them?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 1123-1124 (ET: BREB)]*


Answer:

   What they are
   - **UI (User Interface)** is **what the user sees and touches** — the screens, buttons, colours, typography, icons, spacing and layout. It is the visual and interactive surface of the product.
   - **UX (User Experience)** is **how it feels to use the product** — whether the user can finish their task easily, quickly and without frustration. It covers the whole journey, from first discovery to support, not just the screen.
   - A simple way to hold them apart: **UX decides what the flow should be; UI decides what that flow looks like.** UX is the plan of the house; UI is the paint, furniture and door handles.

   | Point | UI (User Interface) | UX (User Experience) |
   |---|---|---|
   | Focus | look and feel | overall usability and satisfaction |
   | Deals with | visual elements: colour, font, icons, buttons, layout | the user journey, the task flow, research and structure |
   | Question it answers | "Does it look right and respond well?" | "Can the user actually get the job done?" |
   | Goal | make it attractive, clear and consistent | make it useful, usable and efficient |
   | Typical activities | style guides, mockups, design systems, prototypes, animation | user research, personas, user journeys, information architecture, wireframes, usability testing |
   | Typical deliverables | high-fidelity screens, component library | wireframes, flow diagrams, research findings, test reports |
   | Tools | Figma, Adobe XD, Sketch, Illustrator | surveys, interviews, analytics, A/B tests, card sorting |
   | Measured by | consistency, visual clarity, accessibility contrast | task success rate, time on task, error rate, satisfaction score |
   | Comes | **after** the UX structure is decided | **first** |
   | Skills | visual design, typography, colour theory | psychology, research, analysis, information architecture |

   How they work together
   ```
   UX research  ->  user flow  ->  wireframe  ->  UI design  ->  prototype  ->  usability test
     (UX)            (UX)           (UX)            (UI)          (both)         (UX)
   ```
   - **Good UI, bad UX:** a beautiful app in which nobody can find the checkout button.
   - **Good UX, bad UI:** an app that works perfectly but looks so crude that users do not trust it.
   - Both are needed. They are different skills and are often different people, but they must be designed together.

   Points to note
   - One-line answer for the exam: **UI is how it looks; UX is how it works and how it feels to use.**
   - UX is decided **before** UI. Choosing colours before knowing the user's task is designing backwards.

## Software Design, Architecture & Patterns (1)

1. **(b) What is design pattern? List the basic design patterns with example codes. [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 336]]*


    Answer:

    What a design pattern is
    - A **software design pattern** is a **reusable, proven template solution** to a problem that occurs over and over again in object-oriented design.
    - It is **not code you can import**. It is a description of the problem, the structure that solves it, and the trade-offs — which you adapt to your own situation.
    - The 1994 "Gang of Four" book collected 23 such patterns and grouped them into **three** categories.

    1. Creational patterns — *how objects are created*
    - Singleton, Factory Method, Abstract Factory, Builder, Prototype.
    - **Singleton** — guarantees a class has only **one** instance and gives one global point of access to it.
      ```java
      class DatabaseConnection {
          private static DatabaseConnection instance;
          private DatabaseConnection() { }              // private: nobody else can create one
          public static DatabaseConnection getInstance() {
              if (instance == null) instance = new DatabaseConnection();
              return instance;
          }
      }
      ```
    - **Factory Method** — lets a method decide which class to instantiate, so the caller does not have to.
      ```java
      interface Shape { void draw(); }
      class Circle implements Shape { public void draw() { System.out.println("Circle"); } }
      class Square implements Shape { public void draw() { System.out.println("Square"); } }

      class ShapeFactory {
          public Shape getShape(String type) {
              if (type.equalsIgnoreCase("CIRCLE")) return new Circle();
              if (type.equalsIgnoreCase("SQUARE")) return new Square();
              return null;
          }
      }
      // the caller never writes "new Circle()"
      ```

    2. Structural patterns — *how classes and objects are composed*
    - Adapter, Decorator, Facade, Composite, Proxy, Bridge, Flyweight.
    - **Adapter** — makes two incompatible interfaces work together by wrapping one of them.
      ```java
      interface NewPayment { void pay(double amount); }

      class OldGateway {                        // the class we cannot change
          void makePayment(String amountInTaka) { System.out.println("Paid " + amountInTaka); }
      }

      class PaymentAdapter implements NewPayment {
          private OldGateway old = new OldGateway();
          public void pay(double amount) {      // converts the call
              old.makePayment(String.valueOf(amount));
          }
      }
      ```
    - **Decorator** — adds responsibility to one object at runtime, without changing its class or affecting other objects of the same class.

    3. Behavioural patterns — *how objects communicate*
    - Observer, Strategy, Command, Template Method, Iterator, State, Chain of Responsibility.
    - **Observer** — defines a one-to-many dependency: when one subject changes state, every registered observer is notified automatically.
      ```java
      interface Observer { void update(String news); }

      class Subscriber implements Observer {
          private String name;
          Subscriber(String name) { this.name = name; }
          public void update(String news) { System.out.println(name + " got: " + news); }
      }

      class NewsChannel {
          private List<Observer> observers = new ArrayList<>();
          public void subscribe(Observer o) { observers.add(o); }
          public void publish(String news) {
              for (Observer o : observers) o.update(news);   // notify everyone
          }
      }
      ```
    - **Strategy** — puts each interchangeable algorithm in its own class so it can be swapped at runtime (for example, several sorting or payment strategies behind one interface).

    Summary

| Category | Deals with | Examples |
|---|---|---|
| **Creational** | object creation | Singleton, Factory Method, Abstract Factory, Builder, Prototype |
| **Structural** | composition of classes and objects | Adapter, Decorator, Facade, Composite, Proxy |
| **Behavioural** | communication between objects | Observer, Strategy, Command, Template Method, Iterator |

    Points to note
    - Advantages of using patterns: proven solutions, a **shared vocabulary** across the team, faster development, and code that is easier to extend and maintain.
    - A pattern used where it is not needed only adds classes and indirection. Use one when the problem it solves is actually present.
