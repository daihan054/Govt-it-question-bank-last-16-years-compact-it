# Database Management Systems (DBMS) — Short Suggestion Hand-Note

> **Petrobangla Short Suggestion & AD (ICT) Course Fast Revision Note**

### Course Outline Coverage:
- **Lec-01:** Keys, ER Diagram
- **Lec-02:** Normalization, ACID Properties, RAID
- **Lec-03:** SQL Queries, Relational Algebra

---

## Table of Contents

- [Keys in DBMS (Candidate, Super, Primary, Foreign, Composite, Unique) (Source: `database.md`)](#keys-in-dbms-candidate-super-primary-foreign-composite-unique)
- [ER Diagram & Database Design (Entities, Attributes, Relationships, Weak Entity) (Source: `database.md`)](#er-diagram-database-design-entities-attributes-relationships-weak-entity)
- [Normalization (1NF, 2NF, 3NF, BCNF) & Functional Dependency (Source: `database.md`)](#normalization-1nf-2nf-3nf-bcnf-functional-dependency)
- [Transactions, ACID Properties, States & Concurrency Control (Source: `database.md`)](#transactions-acid-properties-states-concurrency-control)
- [Relational Model & Relational Algebra (Source: `database.md`)](#relational-model-relational-algebra)
- [SQL SELECT Queries (Aggregate Functions, Subqueries, GROUP BY/HAVING, LIKE) (Source: `database.md`)](#sql-select-queries-aggregate-functions-subqueries-group-byhaving-like)
- [SQL Commands: DDL, DML, DCL, TCL, Views & Data Types (Source: `database.md`)](#sql-commands-ddl-dml-dcl-tcl-views-data-types)
- [SQL Joins (Inner, Outer, Self, Natural) (Source: `database.md`)](#sql-joins-inner-outer-self-natural)
- [RAID Architecture & Storage (Source: `microprocessor-and-computer-architecture.md`)](#raid-architecture-storage)

---

## Keys in DBMS (Candidate, Super, Primary, Foreign, Composite, Unique)

### Why keys matter
- **Keys** are attributes (or sets of attributes) that make each row **uniquely identifiable**, keep data consistent, and let tables **link together**.
- GfG lists four jobs of keys: **uniqueness**, **data integrity** (no duplicates), **efficient retrieval** (fast lookups and joins), **manageability** of large data.
- **Real-life analogy:** in a class, many students may share the name "Rahim", but every student has a different **roll number**. The roll number is the key.

![Three nested ellipses showing the relationship between key types: the outermost is Super Key, inside it is Candidate Key, and innermost is Primary Key](../images/dbms-keys-relation.jpg)

*The nesting *is* the definition, so read it outward-in. A **super key** is **any** set of attributes that uniquely identifies a row — it may contain extra, useless attributes. A **candidate key** is a **minimal** super key: remove any attribute and it stops being unique. The **primary key** is simply **the one candidate key the designer chose**; the candidate keys not chosen are called **alternate keys**. Hence every primary key is a candidate key, and every candidate key is a super key, but not the reverse. Two more to keep separate: a **foreign key** is an attribute in one table that refers to the primary key of another (this is what enforces **referential integrity**), and a **composite key** is simply a key made of more than one attribute. (Diagram: GeeksforGeeks, "Types of Keys in Relational Model".)*
Every primary key is a candidate key, and every candidate key is a super key — but not the other way round.

### Types of keys
| Key | Meaning |
|---|---|
| **Super Key** | Any set of attributes that uniquely identifies a row — may include extra, unnecessary attributes |
| **Candidate Key** | A **minimal** super key — no attribute in it can be removed without losing uniqueness |
| **Primary Key** | The **one** candidate key chosen to identify rows; **cannot be NULL**; a table has only one |
| **Alternate/Secondary Key** | A candidate key that was **not** chosen as primary key |
| **Foreign Key** | An attribute in one table that refers to the **primary key of another table**; can repeat and can be NULL |
| **Composite Key** | A key made of **more than one** attribute together (no single column is unique alone) |
| **Unique Key** | Like a primary key (values must be unique) but **allows one NULL** and a table can have several |
| **Surrogate Key** | An artificial, system-generated key (like an auto-increment ID) with no real-world meaning, used when no natural key is convenient |
- Relationship: **Primary key ⊂ Candidate key ⊂ Super key** (every smaller set is also a member of the larger idea).

#### Each key with the GfG STUDENT example
Tables: `STUDENT(STUD_NO, SNAME, ADDRESS, PHONE, EMAIL)` and `STUDENT_COURSE(STUD_NO, COURSE_NO, GRADE)`.

| Key | Example | Note |
|---|---|---|
| Super key | {STUD_NO}, {STUD_NO, PHONE}, {STUD_NO, SNAME} | Extra attributes allowed |
| Candidate key | {STUD_NO}, {PHONE} (if every phone is unique) | Minimal; at least one per table |
| Primary key | STUD_NO | Chosen by the designer, NOT NULL |
| Alternate key | PHONE | Candidate key that lost the election |
| Foreign key | STUD_NO in STUDENT_COURSE → STUDENT.STUD_NO | Can repeat, can be NULL |
| Composite key | {STUD_NO, COURSE_NO} in STUDENT_COURSE | Neither column is unique alone |
| Partial key | Discriminator of a weak entity (e.g. dependent's name) | Unique only together with owner's key |
| Secondary (search) key | SNAME | Used for searching/indexing, not unique |
| Unique key | EMAIL | Unique, one NULL allowed |
| Surrogate key | auto-increment `ID` | No real-world meaning |

- **"Subset of a super key is a candidate key when"** → **no proper subset of it is a super key** (it is minimal).
- **Primary key is selected from** the **candidate keys**.
- The **key used to represent a relationship between tables** = **foreign key**.

### SQL: declaring keys
```sql
CREATE TABLE Department (
    dept_id   INT PRIMARY KEY,                 -- primary key
    dept_name VARCHAR(50) UNIQUE NOT NULL      -- unique key (alternate key)
);

CREATE TABLE Employee (
    emp_id   INT AUTO_INCREMENT,               -- surrogate key
    nid      CHAR(17) UNIQUE,                  -- unique key, one NULL allowed
    name     VARCHAR(100) NOT NULL,
    dept_id  INT,
    PRIMARY KEY (emp_id),
    FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
        ON DELETE SET NULL ON UPDATE CASCADE   -- referential action
);

CREATE TABLE Enroll (
    stud_no   INT,
    course_no VARCHAR(10),
    grade     CHAR(2),
    PRIMARY KEY (stud_no, course_no)           -- composite key
);
```
- `PRIMARY KEY` = `UNIQUE` + `NOT NULL`. `FOREIGN KEY … REFERENCES` creates the link.
- Inserting `Employee(dept_id = 99)` when department 99 does not exist → **error** (referential integrity violated).

### Primary key vs foreign key vs candidate key
| Aspect | Primary Key | Foreign Key | Candidate Key |
|---|---|---|---|
| Uniqueness | Must be unique | Can repeat | Must be unique |
| NULL allowed | Never | Yes | Never |
| Role | Identifies rows in **its own** table | Links to **another** table | Could have been the primary key |
| Count per table | Exactly one | Can be several | Can be several |

### Primary key vs unique key (GfG)
| Aspect | Primary Key | Unique Key |
|---|---|---|
| Purpose | Main row identifier | Prevents duplicates in other columns |
| NULL | Not allowed | One NULL allowed |
| Per table | Only one | Many |
| Default index | Clustered | Non-clustered |
| Auto-increment | Supported | Not supported |
| Referenced by FK | Usually yes | Possible, less common |

- The constraint that prevents **duplicate entries** in a column is the **UNIQUE** constraint (primary key also prevents them, plus forbids NULL).

### Super key vs candidate key vs primary key
| Super key | Candidate key | Primary key |
|---|---|---|
| Any set that uniquely identifies rows | Minimal super key | One chosen candidate key |
| May have extra attributes | No extra attribute | No extra attribute |
| Many per table | One or more | Exactly one |
| {ID, Name} is a super key | {ID} is a candidate key | ID chosen as PK |

**Super key vs unique key:** a super key is a *theoretical* idea (any identifying set, maybe with extra attributes, never NULL); a unique key is an *SQL constraint* put on one column/set, which allows one NULL.

### Counting super keys (formula)
- Formula: **number of super keys = 2^(n − k)** where **n** = number of attributes in the relation and **k** = number of attributes in the candidate key.
- Why: the candidate key's k attributes must be present; each of the other n − k attributes can be "in" or "out" → 2^(n−k) ways.
- **Maximum** super keys when every attribute alone is a key = **2^n − 1** (all non-empty subsets).
- More than one candidate key → use **inclusion–exclusion**: |A ∪ B| = |A| + |B| − |A ∩ B|.

#### Worked example 1 — one key
R(E, F, G, H) with E as the key → n = 4, k = 1 → 2^(4−1) = **8** super keys: {E}, {E,F}, {E,G}, {E,H}, {E,F,G}, {E,F,H}, {E,G,H}, {E,F,G,H}.

#### Worked example 2 — composite key
R(A, B, C, D, E) with candidate key {A, B} → 2^(5−2) = **8** super keys.

#### Worked example 3 — two candidate keys
R(A, B, C, D) with candidate keys {A} and {B}:
- From A: 2^3 = 8. From B: 2^3 = 8. Containing both A and B: 2^2 = 4.
- Total = 8 + 8 − 4 = **12**.

#### Worked example 4 — exam question (PGCB 2024)
`Employee(NID, Company_ID, Name, Mobile)`; NID, Company_ID and Mobile are each unique.
- **Candidate keys**: {NID}, {Company_ID}, {Mobile} → **3** (two examples: {NID}, {Mobile}).
- Super keys by inclusion–exclusion with n = 4: 3·2^3 − 3·2^2 + 2^1 = 24 − 12 + 2 = **14**.
- Check another way: 2^4 = 16 subsets; only {} and {Name} do not contain a key → 16 − 2 = 14. ✔
- **Super keys** (listing): {NID}, {Company_ID}, {Mobile}, {NID, Name}, {NID, Company_ID}, ... (any set containing a unique attribute).
- **Primary key**: whichever one the designer picks, commonly {NID}.

#### Worked example 5 — candidate key from functional dependencies
R(A, B, C, D), FDs: A → B, B → C, C → D.
1. Find attributes never on the right side: **A** → A must be in every key.
2. Closure A⁺ = {A, B, C, D} = all attributes → **A is a candidate key**.
3. No other attribute can reach A → A is the **only** candidate key; super keys = 2^(4−1) = 8.
- Rule: compute the **closure X⁺**; if X⁺ contains all attributes, X is a super key; if no proper subset of X does that, X is a candidate key.

### Referential integrity
- **Referential integrity** means a foreign key value must either be **NULL** or match an existing primary-key value in the referenced table — you cannot point to a row that does not exist.
- **Deleting a referenced row**: if other rows still point to it via a foreign key, the database either **blocks** the delete (`RESTRICT`), **deletes the children too** (`CASCADE`), or **sets the foreign key to NULL** (`SET NULL`), depending on the constraint defined.
- **Integrity rules** overall: **entity integrity** (primary key cannot be NULL/duplicate) and **referential integrity** (foreign key must match a real row or be NULL).

#### Worked example 6 — delete with referential integrity
Department(10 'IT'), Employee(1, 'Rafi', dept_id 10).
- `DELETE FROM Department WHERE dept_id = 10;`
  - `ON DELETE RESTRICT / NO ACTION` (default) → **error**, delete refused.
  - `ON DELETE CASCADE` → Department 10 **and** Rafi's row are deleted.
  - `ON DELETE SET NULL` → Department deleted; Rafi's `dept_id` becomes NULL.
- **How to impose it in design:** declare `FOREIGN KEY (dept_id) REFERENCES Department(dept_id)` and choose the ON DELETE / ON UPDATE action.

#### All integrity constraints
| Constraint | Rule | SQL |
|---|---|---|
| Domain | Value must be of the column's type/range | data type, `CHECK (age >= 18)` |
| Not null | Value must be present | `NOT NULL` |
| Unique | No duplicates | `UNIQUE` |
| Entity integrity | PK unique and not NULL | `PRIMARY KEY` |
| Referential integrity | FK matches a PK or is NULL | `FOREIGN KEY … REFERENCES` |
| Key constraint | No two tuples share a key value | `PRIMARY KEY` / `UNIQUE` |
| Check / assertion | Any custom predicate | `CHECK`, `CREATE ASSERTION` |
- "Positive" is **not** an SQL integrity constraint keyword.
- Referential integrity is a form of **referential constraint** (enforced through foreign keys).
- After normalization there are more tables and more foreign keys, so **checking referential integrity is a disadvantage (overhead) of normalization**.

### Purpose / use of a foreign key
- Links two tables (one-to-many, many-to-many through a junction table).
- Stops "orphan" rows — an order cannot refer to a non-existent customer.
- Lets you JOIN tables: `SELECT e.name, d.dept_name FROM Employee e JOIN Department d ON e.dept_id = d.dept_id;`
- Used whenever a column must take its value **only from another table's key**.

### Related DDL comparisons (asked with keys)
| | DELETE | TRUNCATE | DROP |
|---|---|---|---|
| Type | DML | DDL | DDL |
| Removes | Selected rows (`WHERE`) | All rows | Whole table (structure + data) |
| Rollback | Yes | Usually no (auto-commit) | No |
| Triggers fire | Yes | No | No |
- **DROP vs PURGE (Oracle):** `DROP TABLE t` moves it to the **recycle bin** (can `FLASHBACK`); `DROP TABLE t PURGE` deletes it **permanently** (*not from GfG*).

### Minimum cardinality fact
- Each side of a relationship has a minimum cardinality of **0 (optional) or 1 (mandatory)** → 2 × 2 = **4 possible sets**.

### Common exam traps & quick MCQ facts
- Primary key = **unique + NOT NULL**; only **one** per table, but it may be composite.
- Primary key is chosen **from candidate keys**; leftovers are **alternate keys**.
- Candidate key = **minimal super key** (no proper subset is a super key).
- Foreign key **can be NULL and can repeat**.
- Unique key allows **one NULL** (SQL Server; Oracle/MySQL allow many NULLs — *not from GfG*) and many unique keys per table.
- Super keys with one single-attribute key among n attributes = **2^(n−1)**; max = **2^n − 1**.
- Key that links tables = **foreign key**; group of attributes uniquely identifying a row = **super key** (minimal one = candidate key).
- Uniqueness in a table is ensured by **primary key / UNIQUE constraint**.
- Integrity rules = **entity integrity + referential integrity** (+ domain).
- `Student(ID, name, dept_name, tot_credit)` → primary key is **ID**.
- Surrogate key = system-generated, meaningless ID.

### How to answer the previous questions
- **Define / differentiate primary, foreign, candidate, super, unique, composite keys** → definition table + the matching comparison table + one SQL example each.
- **Primary key vs super key / super key vs candidate key** → the 3-column super/candidate/primary table; add "{ID, Name} is super, {ID} is candidate".
- **Primary key vs unique key** → GfG PK vs UK table.
- **Purpose of PK and FK with example / when FK is used** → Department–Employee SQL example and the "Purpose of FK" bullets.
- **Find super keys / candidate keys from a table or FDs; count super keys** → formula 2^(n−k), inclusion–exclusion, worked examples 1–5.
- **Referential integrity: what, how to impose, what happens on delete** → Worked example 6 (RESTRICT / CASCADE / SET NULL).
- **Integrity rules** → entity + referential (+ domain) and the constraint table.
- **Primary key selected from / must be / property** → candidate keys / unique / must be unique, not NULL.
- **Which is not an integrity constraint** → "Positive".
- **Constraint preventing duplicates** → UNIQUE.
- **Minimum cardinality sets** → four.
- **Delete vs Truncate, Drop vs Purge** → the DDL comparison table.
- **Weak entity (asked with keys)** → entity without its own primary key, identified by owner's key + partial key (see ER topic).
- **Horizontal scaling (asked with keys)** → adding more servers/machines instead of a bigger machine (*not from GfG*).

*Source (GfG): Keys in Relational Model (candidate, super, primary, alternate, foreign) — https://www.geeksforgeeks.org/dbms/types-of-keys-in-relational-model-candidate-super-primary-alternate-and-foreign/ , https://www.geeksforgeeks.org/sql/difference-between-primary-key-and-unique-key/ , https://www.geeksforgeeks.org/dbms/number-of-possible-superkeys-in-dbms/*

**Previous MCQ questions:**
- **কোনটি দিয়ে Database Table এ uniqueness নিশ্চিত করা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*
- **The primary key is selected from the ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*
- **Which of the following is not an integrity constraint?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Student(ID, name, dept name, tot_credit). In this query which attributes form the primary key?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **In relational databases, what does a foreign key represent?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Key to represent the relationship between tables is called:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **The key selected from the sets of candidate keys by database design is called ______ key:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*
- **Which of the following types of table constraints prevents the entry of duplicate rows?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 58 (ET: N/A)]*
- **Referential integrity in a DBMS is a form of-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*
- **Needing to assess the validity of assumed referential integrity constraints on foreign keys is a(n) _________ of normalization.** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*
- **The maximum number of super keys for the relation schema R (E, F, G, H) with E as the key is-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*
- **Which of the following is a group of one or more attributes that uniquely identifies a row?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*
- **For every relationship, how many possible sets of minimum cardinalities are there?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*
- **A primary key must also be-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*
- **The subset of super key is a candidate key under what condition?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*
- **Which of the following is a primary key property in DBMS? [ DBMS-এ প্রাইমারি কী (Primary Key)-এর বৈশিষ্ট্য কী? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 350]]*

**Previous Written questions:**
- **Difference Between Primary Key, Foreign Key, Candidate Key.** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*
- **(a) Define RDBMS. Explain the different key and primary key, candidate key, super key, and foreign key DBMS.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1445 (ET: N/A)]*
- **Difference between primary key, foreign key? What is trigger?** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 502 (ET: N/A)]*
- **Define primary key, super key, and Candidate key.** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 507 (ET: N/A)]*
- **What is primary key and foreign key with example?** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 499 (ET: N/A)]*
- **Explain Primary key, Candidate key, and Foreign key.** *[Teletalk Assistant Manager (IT) 2023 compact it 468 (ET: N/A)]*
- **(খ) Primary key এবং Super key এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 625 (ET: N/A)]*
- **Super key and Candidate key finding from table.** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 648 (ET: BUET)]*
- **From Functional Dependency for determine candidate key.** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 661 (ET: N/A)]*
- **Relation to find primary key, candidate key, super key.** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 663 (ET: N/A)]*
- **(a) Differentiate among foreign key, candidate key, and primary key.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 694 (ET: N/A)]*
- **Explain the primary key and composite key with respect to database.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 745 (ET: N/A)]*
- **(খ) Relational Database Design এ Primary Key ও Foreign Key বলতে কি বুঝায়? উদাহরণসহ লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 769 (ET: N/A)]*
- **(b) What are purpose of using foreign key in a database? Give suitable example.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 802 (ET: N/A)]*
- **What is primary key?** *[BCC CA Monitoring System Project 2021 compact it 829 (ET: N/A)]*
- **What is Primary key, Unique key and Forgein key.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 874 (ET: N/A)]*
- **Database Management System (DBMS) বলতে কী বোঝেন? Relational database -এ Primary key এবং Foreign key -এর ভূমিকা উদাহরণসহ সংক্ষেপে বর্ণনা করুন?** *[41th BCS 2021 compact it 882 (ET: N/A)]*
- **(b) Explain the different type of database keys with examples.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 887 (ET: N/A)]*
- **What is the Primary key, Candidate key and Super key?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 921 (ET: N/A)]*
- **Difference between Primary key and Unique Key, Drop and Purge, Delete and Truncate.** *[RAKUB Assistant Database Administrator 2020 compact it 1013-1014 (ET: E-Zone)]*
- **Example Foreign key in RDBMS.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1035 (ET: BUET)]*
- **What is the difference between primary key and candidate key? Explain the foreign key with an example.** *[Bangladesh Competition Commission Programmer 2019 compact it 1061-1062 (ET: DU)]*
- **(খ) Candidate key and Composite key কাকে বলে?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1069 (ET: N/A)]*
- **(b) What happens when someone tries to delete an entry of a table that has referential integrity constraint? Explain with example.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1136-1138 (ET: N/A)]*
- **What is foreign key? When foreign key used?** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1152 (ET: KUET)]*
- **Difference between primary key, foreign key and candidate key.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162 (ET: N/A)]*
- **Define weak Entity? What are the difference between primary key and super key?** *[Palli Sanchay Bank Programmer 2018 compact it 1171 (ET: N/A)]*
- **Difference between Super Key and UNIQUE key?** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1174 (ET: N/A)]*
- **Define Super key and Primary key.** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1211 (ET: N/A)]*
- **What are the difference among Candidate key, Primary key and Foreign key?** *[Investment Corporation Bangladesh Assistant Programmer 2017 compact it 1216 (ET: N/A)]*
- **Explain with examples: Candidate key, foreign key and horizontal scaling.** *[Agrani Bank Ltd. Senior Officer (IT) 2017 compact it 1223 (ET: N/A)]*
- **Write down the differences between super key and candidate key with example.** *[Agrani Bank Ltd. Officer (ICT) 2017 compact it 1225 (ET: N/A)]*
- **What do you mean by primary key and foreign key?** *[Multiple Ministry Assistant Programmer 2017 compact it 1230 (ET: N/A)]*
- **Define ‘integrity rules’ of database systems. Write a SQL query to get the second highest salary from Employee table.** *[Bangladesh Bank Assistant Programmer 2016 compact it 1265 (ET: N/A)]*
- **(a) What is referential integrity? How do you impose in your database design?** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 795 (ET: N/A)]*
- **(a) Write down Integrity rules in database.** *[National University Assistant Programmer 2020 compact it 976 (ET: DU)]*
- **Employee table( NID, Company_ID, Name, Mobile Number). Assume every record has a unique Mobile number. Find the number of super key, candidate key. And give example of two candidate key.** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 399 (ET: BUET)]*
- **(d) What are the purpose of Primary Key and Foreign Key in context with ‘Relational Database’? Write in short with examples. [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 334-335]]*

---

## ER Diagram & Database Design (Entities, Attributes, Relationships, Weak Entity)

### What is the ER Model?
- The **Entity-Relationship (ER) Model** is a **conceptual** design used to plan a database before building it, showing entities, their properties, and how they connect.
- Drawn as an **ER Diagram (ERD)**: rectangles = entities, ovals = attributes, diamonds = relationships.
- Proposed by **Peter Chen (1976)** (*not from GfG*).
- **Why use an ER diagram?** It is a picture of the data that both users and developers can understand; it finds entities, keys and relationships early; it converts almost mechanically into tables; it reduces design mistakes and redundancy.
- **Real-life analogy:** an ER diagram is the **architect's drawing** of a building; the tables are the building itself.

![Table of ER diagram symbols: Rectangle represents entities, Ellipse represents attributes, Diamond represents relationships among entities, Line connects attributes to entities and entity sets to relationship types, Double Ellipse represents multi-valued attributes, and Double Rectangle represents a weak entity](../images/er-symbols.webp)

*Six shapes, and questions are usually just "which shape means what". **Rectangle = entity**, **ellipse = attribute**, **diamond = relationship**, **line = the connection between them**. The doubled shapes are the ones students lose marks on: a **double ellipse is a multi-valued attribute** (a student with several phone numbers) and a **double rectangle is a weak entity** — one that cannot be identified by its own attributes alone and depends on an owner entity, joined through a **double diamond** identifying relationship. Two more worth adding: a **dashed ellipse is a derived attribute** (age, computed from date of birth) and an **underlined attribute is the key attribute**. (Diagram: GeeksforGeeks, "Introduction of ER Model".)*
An entity (Student) links to another entity (Course) through a relationship (Enrolls), and each entity carries its own attributes.

### Core building blocks
| Term | Meaning | Symbol |
|---|---|---|
| **Entity** | A real-world object (Student, Course) | Rectangle |
| **Entity Set** | The collection of all entities of one type | — |
| **Attribute** | A property describing an entity | Oval |
| **Relationship** | An association between entities | Diamond |
| **Relationship Set** | Collection of relationships of one type | — |
- The **three core components** of an ER model: **entity, attribute, relationship**.

#### Full symbol list
| Symbol | Meaning |
|---|---|
| Rectangle | Strong entity |
| Double rectangle | Weak entity |
| Diamond | Relationship |
| Double diamond | Identifying relationship (weak entity's link to owner) |
| Oval | Attribute |
| Underlined oval | Key attribute |
| Dashed-underlined oval | Partial key (discriminator) of weak entity |
| Double oval | Multivalued attribute |
| Dashed oval | Derived attribute |
| Oval with sub-ovals | Composite attribute |
| Single line | Partial participation |
| Double line | Total participation |
| Triangle (ISA) | Generalization / specialization |
| Arrow / "1", "N", "M" labels | Cardinality |

### Types of attributes
| Type | Meaning | Symbol |
|---|---|---|
| Key attribute | Uniquely identifies the entity | Underlined oval |
| Composite | Made of smaller parts (Address = Street+City) | Nested ovals |
| Multivalued | Can hold more than one value (Phone numbers) | Double oval |
| Derived | Calculated from another attribute (Age from DOB) | Dashed oval |
- **Simple (atomic)** attribute cannot be divided (Roll, Gender). **Single-valued** has one value (DOB).
- **CGPA calculated from course GPAs is a derived attribute.** Age from DOB is derived.
- **Descriptive attribute**: an attribute of a **relationship** (e.g. `Start_Date`, `Num_Days` on *Assignment*; `grade` on *Enrolls*).

### Strong vs weak entity
| | Strong Entity | Weak Entity |
|---|---|---|
| Own primary key? | Yes | **No** — cannot stand alone |
| Depends on | Nothing | A related **strong (owner) entity** |
| Identified by | Its own key | Owner's key + its own **partial key** |
| Symbol | Single rectangle | **Double** rectangle |
- Example: a `Dependent` of an employee cannot exist in the database without that `Employee` — so `Dependent` is a **weak entity**, and `Employee` is its owner.
- The weak entity always has **total participation** in its **identifying relationship** (double diamond).
- **Primary key of a weak entity set = primary key of owner (strong) entity + partial key (discriminator) of the weak entity.** Example: `Dependent(E_Id, D_Name, age)` → PK = (E_Id, D_Name).
- More examples: `Loan` (strong) – `Payment` (weak, partial key payment_no); `Book` (strong) – `Copy` (weak, partial key copy_no); `Building` – `Room` (room_no).
- **School database (BCC 2021):** Student, Teacher, Course each have their own ID → all are **strong**. A weak entity would be, for example, `Guardian(guardian_name)` depending on Student, or `Section(section_no)` depending on Course (*example not from GfG*).

### Degree of a relationship
- **Unary/recursive** (one entity set relates to itself, e.g. Employee manages Employee), **binary** (two entity sets — most common), **ternary** (three entity sets), **n-ary** (many).

| Degree | Entity sets | Example |
|---|---|---|
| Unary (recursive) | 1 | Employee *supervises* Employee; Person *marries* Person |
| Binary | 2 | Student *enrolls* Course |
| Ternary | 3 | Supplier *supplies* Part to Project |
| N-ary | n | Doctor, Patient, Medicine, Hospital in *Prescribes* |

### Cardinality (how many on each side)
| Cardinality | Meaning | Example |
|---|---|---|
| One-to-One (1:1) | Each side links to exactly one | Person – Passport |
| One-to-Many (1:M) | One on left, many on right | Department – Employees |
| Many-to-One (M:1) | Many on left, one on right | Employees – Department |
| Many-to-Many (M:N) | Many on both sides | Student – Course |
- GfG definition: cardinality = the **maximum** number of times an entity of an entity set takes part in a relationship.
- **Modality (ordinality)** = the **minimum** number (0 = optional, 1 = mandatory). So: **cardinality = max, modality = min**. Each side can be 0 or 1 → **4 sets of minimum cardinalities**.
- Crow's-foot notation (used in modern tools): `||` exactly one, `o|` zero or one, `}|` one or many, `}o` zero or many.

### Participation constraint
- **Total participation** (double line): every entity **must** take part in the relationship.
- **Partial participation** (single line): entities **may or may not** take part.
- Example: every *Loan* must belong to a *Customer* (Loan → total); a Customer may have no loan (Customer → partial).
- **MCQ logic:** R is many-to-one from E1 to E2 and both participate totally → **every entity in E1 is associated with exactly one entity in E2** (and |E1| ≥ |E2|).

### Generalization, Specialization, Aggregation
| Concept | Direction | Idea |
|---|---|---|
| **Generalization** | Bottom-up | Combine common attributes of several entities into one higher entity (Student + Faculty → Person) |
| **Specialization** | Top-down | Split one entity into sub-entities by distinguishing feature (Employee → Developer, Tester) |
| **Aggregation** | — | Treats a **relationship** (with its entities) as a single higher-level entity, so it can itself take part in another relationship |
- **Inheritance** lets a specialised sub-entity reuse the parent entity's attributes and relationships.
- In an ER diagram, generalization/specialization is drawn with a **triangle labelled "ISA"**.
- GfG inheritance types: **attribute inheritance, relationship inheritance, overriding inheritance, participation inheritance**.
- **Aggregation example (GfG):** EMPLOYEE *works_for* PROJECT; this whole relationship is boxed as one entity, which then *requires* MACHINERY.
- Constraints on specialization (*not from GfG*): **disjoint** (an entity belongs to at most one subclass) vs **overlapping**; **total** (every superclass entity must be in some subclass) vs **partial**.

### Steps to draw an ER diagram
1. Identify entities → draw rectangles. 2. Identify relationships → draw diamonds. 3. Attach attributes with ovals. 4. Underline the primary key. 5. Remove redundant entities/relationships. 6. Review for clarity.
- Story-to-ER trick: **nouns → entities/attributes**, **verbs → relationships**, phrases like "each", "only one", "many", "at least one" → **cardinality and participation**.

### Converting an ER diagram into relational tables (mapping rules)

An ER diagram is only a **conceptual** design — it must be converted into actual tables before it can be built in a real RDBMS. The conversion rule depends entirely on the relationship's **cardinality**:

```
1:1 (One-to-One)  : the foreign key can go on EITHER side (whichever side
                    has total/mandatory participation is the safer choice)
                    -> sometimes the two entities can even be merged into
                    ONE table
1:M (One-to-Many)   : the foreign key goes on the "MANY" side, pointing
                    back to the "one" side's primary key
                    -> no separate relationship table is needed
M:N (Many-to-Many)    : a relational table CANNOT store M:N directly, so
                    a brand-new JUNCTION table (also called a bridge or
                    associative table) is created
```

**Why M:N specifically needs a junction table:** a normal table's foreign-key column can only point to **one** row on the other side. But in an M:N relationship, one row on each side must connect to **many** rows on the other side — a single FK column cannot express that in either direction, so the relationship itself is pulled out into its own table.

```
Junction table's primary key = the TWO foreign keys TOGETHER (a composite
key), one pointing to each of the two original entities' primary keys.
It may also carry attributes that describe the relationship itself
(e.g. issue_date, quantity, grade).
```

**Worked example — Student and Course (M:N):**
```
STUDENT (student_id PK, name)
COURSE  (course_id  PK, title)
ENROLLMENT (student_id FK, course_id FK, grade,
            PRIMARY KEY (student_id, course_id))
```
One M:N relationship becomes **two** 1:M relationships once the junction table exists: Student → Enrollment is 1:M, and Course → Enrollment is 1:M.

- This is exactly why the minimum number of tables needed for an ER diagram with just 2 entities and 1 M:N relationship between them is **3** (the two entity tables plus the junction table) — while a 1:M relationship between the same two entities would need only **2** tables.

![ER model components: Entity splits into strong entity and weak entity; Attribute splits into key, composite, multivalued and derived attributes; Relationship splits into one-to-one, one-to-many, many-to-one and many-to-many](../images/er-model-gfg.webp)
A junction table sits in the middle and is on the "many" (foreign-key) side of two separate 1:M relationships — one to each original entity — which together recreate the original M:N relationship.

#### Minimum tables — GfG cases
| Case | Minimum tables | Result |
|---|---|---|
| 1:1, at least one side **total** participation | **1** | Merge everything: Person(Per_Id, …, Pass_No) |
| 1:1, **both partial** | **2** | Male(M_Id, …, F_Id), Female(F_Id, …) |
| 1:N or N:1 | **2** | FK on the many side: Student(S_Id, …, E_Id), Elective_Course(E_Id, …) |
| M:N | **3** | Student, Enrolls(S_Id, C_Id), Course |
| Weak entity + identifying relationship | **2** | Employee(E_Id, …), Dependent(D_Name, E_Id, …) |
- 2 entities + 1 relationship, both **partial**: **min 2, max 3** tables (3 if you keep the relationship as its own table).
- **Other attribute rules:** composite attribute → store only its simple parts (street, city); multivalued attribute → a **separate table** (EmpPhone(emp_id, phone)); derived attribute → usually **not stored** (compute it).
- Mapping of model to implementation: **relation → table, tuple → row, attribute → column, domain → data type**.

#### Worked example — table count MCQ
E1 and E2 with R1 (1:M) and R2 (M:N), no attributes on relationships:
- E1 table, E2 table (R1 folded as FK into the many side), R2 junction table → **3 tables**.

### Worked ER designs (exam style)
#### (a) BSCPL job portal — Applicant applies for one Job; a Job gets many applicants
```
   +----------------------------+              +------------------------------+
   |            JOB             |              |          APPLICANT           |
   +----------------------------+              +------------------------------+
   | PK  job_id          int    |1            *| PK  applicant_id      int    |
   |     job_title       string |--------------|     name              string |
   |     starting_salary decimal|  receives    |     dob               date   |
   |     job_description string |  application |     joining_date      date   |
   +----------------------------+              |     contact           string |
                                               | FK  job_id            int    |
                                               +------------------------------+

   Cardinality:  one JOB  ---- receives application ----  ZERO OR MORE APPLICANTs
                 (1 : M)    so the FK goes on the MANY side, i.e. in APPLICANT
```

**The rule this diagram demonstrates, and the one marks are given for: in a one-to-many
relationship the foreign key always goes on the “many” side.** `APPLICANT` carries
`job_id` as an **FK** pointing at `JOB.job_id`. Putting it the other way round would
force one JOB row to hold many applicant ids, which a relational column cannot do.

The **`o{` notation** in the original means **zero or more** — a job may be advertised
before anyone applies — whereas `|{` would mean **one or more**. **PK** marks the primary
key (unique, not null, one per table) and **FK** the foreign key, which enforces
**referential integrity**: no applicant may reference a job_id that does not exist.
- Cardinality **1:N** (Job : Applicant). Participation: Applicant **total** (must apply to one job), Job **partial** (a job may get no applicant yet).
- Tables: `Job(job_id PK, …)`, `Applicant(applicant_id PK, …, job_id FK)` → 2 tables.

#### (b) Library — library has many books; each book has many copies
```
   +--------------------+
   |      LIBRARY       |
   | PK library_id  int |
   |    name     string |
   +---------+----------+
             |1
             | has
             |1..*
   +---------+----------+         +---------------------------+
   |        BOOK        |1    1..*|        BOOK_COPY          |
   | PK isbn     string |---------| PK isbn      string  (FK) |
   |    title    string | has     | PK copy_no   int          |
   |    author   string | copies  |    status    string       |
   +--------------------+         +-------------+-------------+
                                                |1
                                                | is borrowed in
   +--------------------+                       |0..*
   |       MEMBER       |1          0..*  +-----+-------------+
   | PK member_id   int |-----------------|        LOAN       |
   |    name     string |     makes       | PK loan_id    int |
   +--------------------+                 |    issue_date date|
                                          |    due_date   date|
                                          +-------------------+
```

**The design point is the split between BOOK and BOOK_COPY**, and it is what the question
is really testing. `BOOK` describes the *title* — one row per ISBN, holding the title and
author. `BOOK_COPY` describes the *physical objects* — a library owning five copies of
one book has **one BOOK row and five BOOK_COPY rows**. Without this split you could not
record that copy 3 is on loan while copy 4 is on the shelf.

Note the **composite primary key** on `BOOK_COPY`: **(isbn, copy_no)** — copy number 1
is only meaningful alongside its ISBN, and `isbn` is simultaneously a **foreign key** to
`BOOK`. A **LOAN** then references a **BOOK_COPY**, never a BOOK, because you borrow a
physical object, not a title.
- `BOOK_COPY` is a **weak entity**: PK = (isbn, copy_no). Member–Copy is effectively M:N over time, so `LOAN` is the junction.

#### (c) Gas company (BGDCL) — generalization + derived attribute
- `Customer(customer_id PK, name, DOB, age*)` — `age` derived (dashed oval).
- ISA triangle → `General_Customer` and `Industrial_Customer(tax_no)`; industrial inherits all customer attributes.
- `Meter(meter_id PK, model, producer)`; Customer **has** Meter = **1:1**, total on Customer → FK `meter_id` in Customer (or merge).

#### (d) Employee–Equipment hire (BAPEX) — M:N + query
- `employee(id, name, salary)` M:N `equipment(id, name, price)` through `hire(employee_id, equipment_id)`.
```sql
SELECT e.name, COUNT(*) AS total_borrowed
FROM employee e JOIN hire h ON h.employee_id = e.id
GROUP BY e.id, e.name
ORDER BY total_borrowed DESC
LIMIT 1;           -- employee who borrowed the maximum equipment
```

#### (e) Worker–Building assignment (NTRCA)
- Worker(Worker_ID, Worker_Name, Hour_Rate, Skill_Type) **M:N** Building(Building_ID, Address, Building_Type) via relationship **Assignment** with descriptive attributes Start_Date, Num_Days.

#### (f) Football (Team, Player, Match, Referee, Stadium) → tables
- Team 1:N Player → `Player(player_id, name, position, team_id FK)`.
- Match M:N Team (home/away) → `Match(match_id, match_date, result, home_team_id FK, away_team_id FK, referee_id FK, stadium_id FK)`.
- Referee 1:N Match, Stadium 1:N Match → FKs in Match.

### Types of relationships in a relational database (with examples)
| Type | Implemented by | Example |
|---|---|---|
| One-to-one | FK + UNIQUE on one side (or merge) | Person – Passport, Customer – Meter |
| One-to-many | FK in the "many" table | Department – Employee, Customer – Orders |
| Many-to-many | Junction table with composite PK | Student – Course via Enrollment |
| Self-referencing | FK to the same table | Employee.manager_id → Employee.emp_id |

### Common exam traps & quick MCQ facts
- Core ER components: **entity, attribute, relationship**.
- Weak entity = **double rectangle**; identifying relationship = **double diamond**; multivalued = **double oval**; derived = **dashed oval**; key = **underlined**; generalization = **triangle (ISA)**.
- CGPA from course GPAs = **derived** attribute.
- M:N relationship → becomes a **table** (junction) in the real database.
- Minimum tables: 1:1 total → 1; 1:1 partial → 2; 1:N → 2; M:N → 3; weak entity → 2.
- Weak entity PK = **owner's PK + partial key**.
- Generalization = **bottom-up**; specialization = **top-down**; aggregation = relationship treated as entity.
- Cardinality = **maximum**, modality = **minimum** participation.
- Total participation = **double line**.
- Degree of relationship = **number of entity sets** taking part (unary, binary, ternary, n-ary).
- Relation ↔ table, tuple ↔ row, attribute ↔ column.

### How to answer the previous questions
- **Define ER model / why use ER diagram / ER with example** → definition + "why" bullets + Student–Course diagram + symbol table.
- **Draw ER for a story (job portal, library, hospital, bank, gas company, railway, Daraz, online exam, football, order processing)** → follow the 6 steps; list entities with PK, relationships with cardinality (1:N / M:N) and participation; turn M:N into a junction table; see worked designs (a)–(f). For Daraz: ShippedItem(item_no PK, weight, dimensions, insurance, destination, delivery_date) N:1 RetailCenter(id PK, type, address); ShippedItem M:N TransportationEvent(schedule_no PK, type, route) via *ShippedVia*.
- **Convert ER to tables / how is M:N converted** → mapping rules + junction table with composite key.
- **How many tables (min/max) MCQs** → GfG minimum-tables table; many-to-one advisor → 2 tables.
- **Weak vs strong entity, examples, how weak PK is formed, find weak entity in school DB** → strong vs weak table + PK rule + examples.
- **Relationship degree and types** → degree table.
- **One-to-one and one-to-many with examples / types of relationships** → cardinality table + relational-implementation table.
- **Cardinality and modality** → max vs min participation.
- **Generalization symbol / generalization vs specialization** → triangle; bottom-up vs top-down.
- **Attribute type of CGPA** → derived.
- **Total participation + many-to-one MCQ** → every E1 entity links to exactly one E2 entity.
- **Relational model ↔ database mapping** → relation is mapped to a table.
- **ERD + "who borrowed maximum equipment" SQL** → worked design (d).

*Source (GfG): Introduction of ER Model, Mapping from ER Model to Relational Model, Generalization, Specialization and Aggregation in ER Model — https://www.geeksforgeeks.org/dbms/introduction-of-er-model/, https://www.geeksforgeeks.org/dbms/mapping-from-er-model-to-relational-model/, https://www.geeksforgeeks.org/dbms/generalization-specialization-and-aggregation-in-er-model/ , https://www.geeksforgeeks.org/dbms/minimization-of-er-diagrams/*

**Previous MCQ questions:**
- **Assume that in a table named “student” the cgpa is calculated using the all course’s gpa. What kind of attribute cgpa is?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*
- **The core components of an ER model are:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **In E-R diagram generalisation is represented by:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Let E1 and E2 be two entities in an E/R diagram with simple single-valued attributes. R1 and R2 are two relationships between E1 and E2, where R1 is one-to-many and R2 is many-to-many. R1 and R2 do not have any attributes of their own. What is the minimum number of tables required to represent this situation in the relational model?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*
- **Which of the following is an appropriate description of the mapping between the relational model and relational database as its implementations?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*
- **What is the min and max number of tables required to convert an ER diagram with 2 entities and 1 relationship between them with partial participation constraints of both entities?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*
- **Consider an Entity-relationship from entity set E1 to entity set E2. If E1 and E2 participate totally in R and cardinality of E1 is greater that the cardinality of E2. Which of the following is true about R?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*
- **A relationship is given below in an ER diagram How many tables can be created (preferred) from below diagram?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
- **A relationship is given below in an ER diagram. How many tables can be created (preferred) from below diagram?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*
- **Consider an Entity-relationship (ER) model where R is defined as a many-to-one relationship from entity set E1 to entity set E2. If E1 and E2 participate totally in R and cardinality of E1 is greater than the cardinality of E2, which of the following is true about R?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*
- **A relationship is given below in an ER diagram. How many tables can be created (preferred) from below diagram?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)]*
- **In an Entity-Relationship diagram many-to-many relationship corresponds to a -- in actual database.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)]*

**Previous Written questions:**
- **BSCPL regularly publishes multiple job vacancies, where each Job is identified by a unique Job ID and contains information such as Job Title, Starting Salary, Job Description, and other relevant attributes. An Applicant is identified by a unique Applicant ID and has attributes such as Name, Date of Birth, Starting/Joining Date, Contact Information, and other details. An applicant can apply for only one job, while a particular job can receive applications from many applicants. Design the ER diagram for this system, showing the entities, attributes, primary keys, relationship, cardinalities, and participation constraints.** *[BSCCPL AME 21-08-2026 (BUET)]*
- **(a) Design an ER diagram for a library management systems where- (i) A library has multiple books. (ii) Each book can have multiple copies.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1349 (ET: N/A)]*
- **(খ) নিচের ডেটাবেস অনুযায়ী ER ডায়াগ্রাম তৈরি করুন: Worker(Worker ID, Worker Name, Hour Rate, Skill Type), Assignment(Worker ID, Building ID, Start Date, Num Days), Building(Building ID, Address, Building Type)** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 415 (ET: N/A)]*
- **Consider the Schema employee(id, name, salary), equipment(id, name, price), hire(employee_id, equipment_id). (i) Draw the ERD digram for the relation (ii) Write the SQL query to show the name of employee who borrow the maximum equipment?** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 462 (ET: BUET)]*
- **Develop an entity relationship diagram that describes data objects, relationships and attributes of the following system: A web based order processing system for a computer store.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 639 (ET: N/A)]*
- **Draw a ER diagram for BPL.** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 662 (ET: N/A)]*
- **How can you define the ER model in DBMS?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*
- **Draw an entity diagram Student database management system from following statement: Student (data); Course (data); Report (data); Registration; Staff (data)** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 759 (ET: N/A)]*
- **(ক) Entity-Relationship (ER) Diagram কেন ব্যবহার করা হয়? একটি উদাহরণের মাধ্যমে ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 768 (ET: N/A)]*
- **(a) While converting E-R diagram into Tables, how is a Many-to-many relationship set between entities A and B is converted into database tables?** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 804 (ET: N/A)]*
- **Draw ER diagram for Titas Gas Transmission and Distribution Company limited. Relation between customer and meter. (full question টা পাওয়া যায়নি।)** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 824 (ET: BUET)]*
- **Draw ER diagram from a story.** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 837 (ET: N/A)]*
- **Draw E-R diagram of hospital management system. Hospital name "SKY Hospital Ltd.".** *[RAKUB Programmer (PO) 12.10.2021 compact it 853 (ET: N/A)]*
- **Draw E-R diagram of Banking Management system. Bank name "SKY Bank Ltd.".** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 857 (ET: N/A)]*
- **Draw ER diagram for details of gas company data described. Bakharbad gas distribution Company has two types of customers i.e General and Industrial. General customer has customer ID, name, DOB, age (calculated from DOB). Industrial customer has all attributes of general customer with TAX number additionally. Meter has model and producer name. Every customer has one meter.** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 877 (ET: BUET)]*
- **Draw the ER diagram where their relation named TEAM, PLAYER, MATCH** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 880 (ET: BUET)]*
- **Railway Service system ER diagram.** *[Sonali Bank Ltd. Officer IT 2021 compact it 910 (ET: N/A)]*
- **(i) Draw ER diagram: Given a scenario about football Game (Game_no, game_time, game_name), Team (team-id, coach_id, team-name), Referee (Referee-id, Referee-name) Player (player-id, palyername, player-position), Stadium information (stadium-id, stadium-name, stadium-loc) Match (match_id, match_date, match_result). (ii) Convert the ER diagram to relations (Table)** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 928-929 (ET: CTI)], [Janata Bank Assistant System Administrator 2021 compact it 939 (ET: N/A)]*
- **Draw ER diagram (Self test)** *[Combined 4 Banks Assistant Programmer 2020 compact it 1009 (ET: DU)]*
- **E-R Diagram কী? উদাহরণসহ লিখুন?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019-1020 (ET: N/A)]*
- **Draw an ER diagram of a Library Management System.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1036-1037 (ET: BUET)]*
- **(ক) Database এর ক্ষেত্রে E-R Diagram বলতে কী বোঝায়? একটি উদাহরণের মাধ্যমে ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1094 (ET: N/A)]*
- **Explain E-R diagram with example?** *[BINA Assistant Programmer 2019 compact it 1155 (ET: IBA)]*
- **Daraz is proud of having up-to-date information on the processing and current location of each shipped item. Daraz relies on a company-wide information system. Shipped items are the heart of the Daraz product tracking information system. Shipped items can be characterized by item number, weight, dimensions, insurance amount, destination and final delivery date. Shipped items are received into the Daraz system at a single retail center. Retail center are characterized by their type, ID and address. Shipped items make their way to their destination via one or more standard Daraz transportation events (flights, truck deliveries). These transportation events are characterized by a schedule number, a type (e.g. flight, truck), and a delivery route. Please create an entity relationship diagram that captures this information about the Daraz system. Be certain to indicate identifiers and cardinality constraints.** *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 compact it 1166 (ET: N/A)]*
- **Design ER diagram for Online MCQ examination portal. Your design must contain separate entities for student, examination, question, solution and submission. Ensure that normalization is ful-fill in your design and identify the primary and foreign key.** *[Combined 3 Banks Assistant Programmer 2018 compact it 1196-1197 (ET: N/A)]*
- **(a) Draw an E-R diagram of a Library Management System. Where** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 74]]*
- **What are the different types of relationships in a relational database? Explain each with examples.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **(খ) One-to-one এবং One-to-many রিলেশন উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 614 (ET: N/A)]*
- **Weak Entity and strong entity difference with relation.** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 660 (ET: N/A)]*
- **(b) Give example of week and strong entity sets.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 694 (ET: N/A)]*
- **What is a weak entity for data modeling using the entity relationship model find out any weak entity and its identify relationship for the school database? Which of the following table? Student(student_id, student_name, admission_year) Teacher(teacher_id, teacher_name, teacher_joindate) Course(course_id, subject_name, credit)** *[BCC Assistant Programmer 12.02.2021 compact it 814 (ET: BUET)]*
- **(c) What is a weak entity set? How the primary key is generated for weak entity set?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 896 (ET: N/A)]*
- **(ক) Relationship degree কাকে বলে? উহা কত প্রকার ও কি কি? সংক্ষেপে লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1068 (ET: N/A)]*
- **What is cardinality and modality?** *[Bangladesh Bank Assistant Programmer 2016 compact it 1265-1266 (ET: N/A)]*

---

## Normalization (1NF, 2NF, 3NF, BCNF) & Functional Dependency

### Why normalize?
- **Normalization** organises a database into smaller, well-structured tables to **reduce redundancy** and **prevent anomalies** (insertion, update and deletion problems) caused by repeated data.
- GfG calls normal forms "a set of progressive rules (design checkpoints)". Each higher form is stricter, and a higher form automatically satisfies all the lower ones.
- It is based on **functional dependency**: `X → Y` means knowing the value of `X` tells you the value of `Y`.
- **Real-life analogy:** a messy notebook where you write a friend's phone number on every page you mention them. If the number changes, you must fix every page — miss one and the notebook "lies". Normalization keeps the number in **one** place (a contacts page) and only refers to it elsewhere.

![Hierarchy of database normal forms drawn as nested circles: 1NF is the outermost, with 2NF inside it, then 3NF, then BCNF, then 4NF and 5NF innermost, showing that each form satisfies all the ones outside it](../images/normalization-hierarchy.webp)

*The nesting means **each normal form includes the ones outside it** — a table in 3NF is automatically in 2NF and 1NF. Working inward, each step removes a specific kind of redundancy. **1NF:** every value is **atomic**, no repeating groups or multi-valued cells. **2NF:** 1NF plus **no partial dependency** — no non-key attribute depends on only *part* of a composite primary key (so a table with a single-attribute key is already in 2NF). **3NF:** 2NF plus **no transitive dependency** — a non-key attribute must not depend on another non-key attribute. **BCNF:** a stricter 3NF where **every determinant must be a candidate key**. **4NF:** removes **multivalued dependencies**; **5NF** removes join dependencies. Moving inward **reduces redundancy and update anomalies but increases the number of joins** needed at query time, which is exactly why data warehouses deliberately **denormalise**. (Diagram: GeeksforGeeks, "Normal Forms in DBMS".)*
Each normal form is **stricter** than the one before it — a table in 3NF is automatically in 2NF and 1NF too.

### The three anomalies (the "why" behind normalization)
Take one un-normalized table `StudentCourse(StudentID, StudentName, CourseID, CourseName, Instructor)`:

| Anomaly | What goes wrong | Example |
|---|---|---|
| **Insertion anomaly** | You cannot insert some data without other unrelated data | Cannot add a new course until at least one student enrols |
| **Update anomaly** | Same fact stored many times; updating one copy leaves the others wrong (inconsistency) | Instructor of CSE101 changes; 50 rows must be updated |
| **Deletion anomaly** | Deleting one fact accidentally deletes another | Last student of a course leaves → course info is lost too |

- "Repeated data" (redundancy) lives in an **un-normalized / poorly normalized** table; redundancy is the root cause of all three anomalies.

### Functional dependency
- `X → Y`: **X is the determinant, Y is the dependent.** Two rows with the same X value must have the same Y value.
- Example table `Students(StudentID, StudentName, StudentAge)`: `StudentID → StudentName` and `StudentID → StudentAge` hold, but `StudentName → StudentAge` does **not** (two students can share a name but have different ages).

| StudentID | StudentName | StudentAge |
|---|---|---|
| 101 | Rahul | 23 |
| 102 | Ankit | 22 |
| 105 | Ankit | 23 |
- "Ankit" appears with ages 22 and 23 → `StudentName → StudentAge` fails.

#### Types of functional dependency
| Type | Meaning | Example |
|---|---|---|
| **Trivial** | Y is a subset of X, so it always holds | `{E-ID, E-NAME} → E-ID` |
| **Non-trivial** | Y is not a subset of X | `E-ID → E-NAME` |
| **Full (fully functional)** | Y depends on the whole of X, not on any proper part | `(StudentID, CourseID) → Grade` |
| **Partial** | A non-key attribute depends on only **part** of a composite key | `(StudentID, CourseID)` key, but `StudentID → StudentName` |
| **Transitive** | `A → B` and `B → C`, so indirectly `A → C`, where B is not a key | `EmpID → DeptID → DeptName` |
| **Multivalued** | `X →→ Y`: one X gives a *set* of Y values independent of other columns | `Student →→ Hobby` (used in 4NF) |

#### Armstrong's axioms (inference rules)
Used to derive new FDs from given ones. They are **sound** (never produce a wrong FD) and **complete** (can produce every implied FD, i.e. the closure F⁺).

| Rule | Statement |
|---|---|
| Reflexivity | If `Y ⊆ X` then `X → Y` (trivial FD) |
| Augmentation | If `X → Y` then `XZ → YZ` |
| Transitivity | If `X → Y` and `Y → Z` then `X → Z` |
| Union (derived) | If `X → Y` and `X → Z` then `X → YZ` |
| Decomposition (derived) | If `X → YZ` then `X → Y` and `X → Z` |
| Pseudo-transitivity (derived) | If `X → Y` and `YZ → W` then `XZ → W` |
| Composition (derived) | If `A → B` and `X → Y` then `AX → BY` |

- So "If A determines both B and C" → `A → BC` (union), and also `A → B`, `A → C` (decomposition).
- **Not** valid: from `AB → C` you can **not** conclude `A → C` or `B → C`. (Left side cannot be split — a classic "which is not true" option.)

#### Attribute closure X⁺ (to test an FD or find keys)
Steps:
1. Start with `S = X`.
2. For every FD `L → R`, if all of L is inside S, add R to S.
3. Repeat until nothing new is added. The final S is `X⁺`.
- `X → Y` is implied **iff** `Y ⊆ X⁺`.
- X is a **super key** iff `X⁺` = all attributes; a **minimal** such X is a **candidate key**.

**Worked example 1 (GfG):** R(A,B,C,D,E), F = {AB→C, B→D, C→E, D→A}. Find B⁺.

| Closure so far | FD used |
|---|---|
| {B} | start |
| {B, D} | B → D |
| {B, D, A} | D → A |
| {B, D, A, C} | AB → C |
| {A, B, C, D, E} | C → E |
- B⁺ = all attributes → **B is a candidate key**.

**Worked example 2 (exam question):** R(A,B,C,D,E), F = {A→B, A→C, CD→E, B→D, E→A}. Which FD is **not** implied?
- `CD⁺` = {C,D} → E → A → B ⇒ {A,B,C,D,E} so `CD → AC` is implied.
- `BC⁺` = {B,C} → D → (CD) E → A ⇒ all, so `BC → CD` is implied.
- `AC⁺` = all (A gives B, C; B gives D; CD gives E), so `AC → BC` is implied.
- `BD⁺` = {B, D} only (no FD starts with B or D alone except B→D) → C is missing, so **`BD → CD` is NOT implied**.

### The normal forms
| Form | Rule | Fixes |
|---|---|---|
| **1NF** | Every column holds a single, **atomic** (indivisible) value; no repeating groups; rows unique; column names distinct | Multi-valued cells, e.g. one "Phone Numbers" cell with several numbers; **composite attribute split into individual attributes** |
| **2NF** | 1NF + every non-key attribute depends on the **whole** primary key, not part of it | Partial dependency (only relevant when the key is composite) |
| **3NF** | 2NF + no non-key attribute depends on **another non-key** attribute | Transitive dependency |
| **BCNF** | For every non-trivial functional dependency `X → Y`, **X must be a super key** | Stricter version of 3NF; fixes cases 3NF misses |
| **4NF** | BCNF + no multivalued dependency | Independent multi-valued facts in one table |
| **5NF** | 4NF + no join dependency | Table can't be split further without losing information |
- **BCNF is stricter than 3NF**: every relation in BCNF is in 3NF, but a relation can satisfy 3NF and still break BCNF when a determinant is not a candidate key.
- Formal 3NF test (not from GfG page, standard textbook): for every FD `X → A`, either X is a super key **or** A is a **prime attribute** (part of some candidate key). BCNF removes the "or A is prime" escape.
- In practice **3NF** (sometimes BCNF) is considered **adequate** for normal relational database design.

### Worked example — step-by-step normalization
**Start (un-normalized):**

| StudentID | StudentName | CourseID | Instructor | Phones |
|---|---|---|---|---|
| 1 | Rina | C1 | Karim | 017.., 018.. |
| 1 | Rina | C2 | Hasan | 017.., 018.. |
| 2 | Tamim | C1 | Karim | 019.. |

**Step 1 → 1NF:** the `Phones` cell has two values. Move phones to `StudentPhone(StudentID, Phone)` (one phone per row). Now every cell is atomic.

**Step 2 → 2NF:** key of `StudentCourse(StudentID, CourseID, StudentName, Instructor)` is `(StudentID, CourseID)`.
- `StudentID → StudentName` is a **partial** dependency (StudentName depends on only part of the key) → violates 2NF.
- Fix: split into `Student(StudentID, StudentName)` and `Enrollment(StudentID, CourseID, Instructor)`.

**Step 3 → 3NF:** if `CourseID → Instructor` (Instructor depends on Course, not on the whole enrollment) — move it to its own `Course(CourseID, Instructor)` table. The same idea applies to a classic transitive chain like `Employee(EmpID, DeptID, DeptName)`: `EmpID → DeptID → DeptName` → split into `Employee(EmpID, DeptID)` + `Department(DeptID, DeptName)`.

**Final tables:** `Student(StudentID, StudentName)`, `StudentPhone(StudentID, Phone)`, `Course(CourseID, Instructor)`, `Enrollment(StudentID, CourseID)`.

### "BCNF is stricter than 3NF" — classic example
`Teaching(Student, Subject, Teacher)` with FDs: `(Student, Subject) → Teacher` and `Teacher → Subject` (each teacher teaches one subject).
- Candidate keys: `(Student, Subject)` and `(Student, Teacher)`. So Student, Subject and Teacher are all **prime**.
- `Teacher → Subject`: Teacher is not a super key, but Subject is prime → **3NF holds**.
- BCNF needs Teacher to be a super key → **BCNF fails**.
- Fix: decompose into `(Teacher, Subject)` and `(Student, Teacher)`. (Example: not from GfG.)

### 2NF vs 3NF vs BCNF
| Point | 2NF | 3NF | BCNF |
|---|---|---|---|
| Removes | Partial dependency | Transitive dependency | Any FD whose left side is not a super key |
| Needs composite key to matter? | Yes | No | No |
| Prerequisite | 1NF | 2NF | 3NF |
| Always dependency-preserving? | Yes | Yes | Not always |

### Normalization vs denormalization
| Normalization | Denormalization |
|---|---|
| Splits tables, removes redundancy | Merges tables, adds controlled redundancy |
| Best for OLTP (banking, transactions) | Best for read-heavy reporting / data warehouses |
| More JOINs, more integrity | Fewer JOINs, faster reads |

### Advantages and disadvantages of normalization
| Advantages | Disadvantages |
|---|---|
| Less redundant data, less storage | More tables → more `JOIN`s needed |
| Prevents insert/update/delete anomalies | Complex queries can run slower |
| Easier, safer updates (change data in one place only) | Over-normalizing can hurt performance on read-heavy systems |
| Better consistency and integrity; easier schema change | Harder to manage very large schemas |
- **Normalization** suits transactional systems (banking); **denormalization** (deliberately allowing some redundancy) suits read-heavy reporting/data-warehouse systems for speed.

### Common exam traps & quick MCQ facts
- Order: **1NF → 2NF → 3NF → BCNF → 4NF → 5NF**; BCNF is also called **3.5NF**.
- Partial dependency removed by **2NF**; transitive dependency removed by **3NF**; multivalued by **4NF**; join dependency by **5NF**.
- "All determinants are candidate keys" = **BCNF**.
- Composite / multi-valued attribute broken into atomic values = **1NF**.
- 3NF is "based on" **transitive dependency**; 2NF on **full functional dependency**.
- A table with a **single-column primary key** that is in 1NF is automatically in **2NF**.
- Normalization is based on **functional dependency** (used in 2NF, 3NF and BCNF).
- `AB → C` does **not** imply `A → C`; but `A → BC` **does** imply `A → B` and `A → C`.
- Trivial FD: right side ⊆ left side.
- Armstrong's axioms: reflexivity, augmentation, transitivity — sound and complete.
- 3NF decomposition is always lossless **and** dependency-preserving; BCNF is lossless but may lose dependencies.
- Logical database design output = the **logical schema** (relations/tables); normalization is applied at the logical design step.
- Normalization reduces redundancy; it does **not** speed up every query (more joins).

### How to answer the previous questions
- **"What is normalization / why needed / purpose?"** → definition + three anomalies table + benefits list; mention 1NF–BCNF briefly.
- **"Types of normalization"** → list 1NF, 2NF, 3NF, BCNF, 4NF, 5NF with one-line rule each (normal forms table).
- **"Explain 1NF and 2NF / 2NF vs 3NF with examples"** → use the StudentCourse step-by-step example; give the 2NF vs 3NF table.
- **"Write shortly about 3NF"** → 2NF + no transitive dependency; Employee/Department example.
- **"BCNF is stricter than 3NF"** → definitions + Teaching(Student, Subject, Teacher) example.
- **Which NF removes partial / transitive dependency? determinants are candidate keys?** → 2NF / 3NF / BCNF.
- **"A determines B and C, then…"** → `A → BC`, `A → B`, `A → C` (union/decomposition).
- **"Which FD is not implied?" / "Write Yes or No for each FD" on R(A,B,C,D,E)** → compute the left side's closure for each option; if right side ⊆ closure → Yes, else No (see worked example 2).
- **"Table violates which NF?"** → check atomic values (1NF), partial dependency on composite key (2NF), non-key → non-key (3NF), non-super-key determinant (BCNF).
- **"Repeated data exist at…"** → un-normalized / poorly normalized tables; redundancy causes anomalies.
- **"Remove inconsistency / partial dependency — which technique?"** → normalization (2NF for partial dependency).
- **"Explain composite key with normalization"** → composite key = key of 2+ columns, e.g. (StudentID, CourseID); 2NF is about partial dependency on such a key.
- **Bank schema / ER + normalize** → identify FDs, find candidate keys with closure, decompose to 3NF, then draw tables/ER.

*Source (GfG): Normal Forms in DBMS, Functional Dependency in DBMS, Armstrong's Axioms in Functional Dependency, Finding Attribute Closure and Candidate Keys — https://www.geeksforgeeks.org/dbms/normal-forms-in-dbms/ , https://www.geeksforgeeks.org/dbms/what-is-functional-dependency-in-dbms/ , https://www.geeksforgeeks.org/dbms/armstrongs-axioms-in-functional-dependency-in-dbms/ , https://www.geeksforgeeks.org/dbms/finding-attribute-closure-and-candidate-keys-using-functional-dependencies/*

**Previous MCQ questions:**
- **Which statement is not true for functional dependency?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Which normal form removes transitive dependency?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Which normal form is considered adequate for normal relational database design?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*
- **Which one is correct in case of normalization-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*
- **If attribute A determines both attributes B and C then, it is also true that—** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*
- **If a table is normalized so that all its determinants are candidate keys then, the tableis in-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **Functional dependency use in which normalizations?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **"There must not be any partial dependency "Which of the following Normal Forms holds this condition?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)]*
- **To remove partial dependency from a database, which technique you will use?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*
- **In a schema with attributes A, B, C, D and F following set of functional dependencies are given A => B, A=>C, CD=> E, B=>D, E=>A. Which of the following functional dependencies is not implied by the above set?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*
- **Third normal form is based on the concept of ______.** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*
- **If you are told to remove the inconsistency from the course table which normalization technique you will use-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
- **If you are assigned to remove partial dependency from a database, which technique you will use?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*
- **The table in below violates the Normal Form(s). Which normal form it violates?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*
- **Why do we need to normalize a database?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*
- **In the ________ normal form, a composite attribute is converted to individual attributes.** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*
- **Repeated data exist at—** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)]*
- **What is normalization?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)]*
- **Which one is in case of normalization—[ নরম্যালাইজেশন (Normalization)-এর ক্ষেত্রে কোনটি সঠিক— ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 508]]*

**Previous Written questions:**
- **What is Normalization? How do 1NF and 2NF work in a database? Give examples.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **Why normalization is required in Database? Write shortly about 3NF?** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1350 (ET: N/A)]*
- **Explain the differences between Second Normal Form (2NF) and Third Normal Form (3NF) with examples.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1340 (ET: N/A)]*
- **What is Logical design database is called?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **A Bank schema is given below:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1322 (ET: DU)]*
- **What is Normalize a database? Used containers if needed, draw an ER Diagram.** **[See WZPGCL, Assistant Engineer (CSE), Exam: 27.05.2023]** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 315 (ET: N/A)]*
- **(ক) Normalization কী? কত প্রকার ও কী কী? ব্যাখ্যা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 415 (ET: N/A)]*
- **What is database Normalization? Write down the types of database Normalization.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 504 (ET: N/A)]*
- **Which normalization is related to functional dependency?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **Functional dependency use in which normalizations?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **What in First and Second Normal form is DBMS?** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 498 (ET: N/A)]*
- **অথবা, (ক) “BCNF is stricter than 3NF” এই উক্তিটি উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 626 (ET: N/A)]*
- **Why Normalization is used in database? Explain 1^{\text{st}} Normal form using an example.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 665 (ET: N/A)]*
- **Why do you need database Normalization?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*
- **Let a relational function is R(A, B, C, D, E), Write Yes or No based on those are the follow n functional dependency.** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 822 (ET: BUET)]*
- **What is DBMS? Write down the purpose of normalization in DBMS.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 874 (ET: N/A)]*
- **(b) What is normalization? Why is it needed?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 895 (ET: N/A)]*
- **(i) DBMS কী? একটি Database কে normalize করার পদ্ধতিগুলো বর্ণনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 953-954 (ET: N/A)]*
- **What is normalization? Explain composite key with example.** *[Bangladesh Television Assistant Programmer 2019 compact it 1063 (ET: N/A)]*
- **(a) What do you mean by Normalization in RDBMS? Explain with an example.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1143 (ET: N/A)]*
- **What do you mean by Database properties using Normalization?** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1174 (ET: N/A)]*
- **(c) Why normalization is required in Database? Write shortly about 3NF.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 75]]*

---

## Transactions, ACID Properties, States & Concurrency Control

### What is a transaction?
- A **transaction** is a group of database operations treated as **one single unit of work** — either **all** of them succeed, or **none** of them take effect.
- Classic example: transferring money — deduct from Account A, add to Account B — both steps must happen together.
- **Analogy:** buying from a shop — you pay **and** you get the item. If the shop takes your money but gives no item, the deal is broken. A transaction makes sure the "deal" is complete or cancelled.
- Basic operations inside a transaction: **Read(X)** (bring X from disk to memory buffer), **Write(X)** (write the changed X back), then **Commit** or **Rollback (Abort)**.

**Example — transfer 100 Tk from A to B:**
```
T1:
1. Read(A)          -- A = 500
2. A := A - 100     -- A = 400
3. Write(A)
4. Read(B)          -- B = 200
5. B := B + 100     -- B = 300
6. Write(B)
7. Commit
```
- Total before = 500 + 200 = 700; total after = 400 + 300 = 700 → consistent.
- If power fails after step 3, A has lost 100 but B never got it → atomicity says **roll back** step 3.

### Transaction states
![ACID properties diagram showing the four guarantees of a database transaction: Atomicity, Consistency, Isolation and Durability](../images/acid-properties.webp)

*The four guarantees every transaction must give, and you should be able to state each in one line. **Atomicity — all or nothing**: the transaction either completes fully or leaves no trace; a half-done money transfer is impossible. **Consistency**: the database moves from one valid state to another, with every constraint still satisfied. **Isolation**: concurrent transactions do not see each other's partial work, so the result equals some serial order. **Durability**: once committed, the change survives a crash or power failure, which is what the write-ahead log and checkpoints are for. A transaction passes through the states **Active -> Partially Committed -> Committed**, or **Active -> Failed -> Aborted** if something goes wrong. (Diagram: GeeksforGeeks, "ACID Properties in DBMS".)*

| State | Meaning |
|---|---|
| **Active** | First state; executing; reads/writes happen, kept in a memory buffer |
| **Partially Committed** | All operations done (last statement executed), but changes still only in main memory, not yet permanently saved |
| **Committed** | All operations + Commit succeeded; saved to the database **permanently** |
| **Failed** | An error stopped normal execution; recovery system steps in |
| **Aborted** | Rolled back to its state before it began; then either **restarted** or **killed** |
| **Terminated** | The final state — either committed or aborted, nothing more to do |
- "A transaction that completes its execution successfully is said to be **committed**."
- "How many states/process?" → **6 states** in GfG's list (Active, Partially Committed, Committed, Failed, Aborted, Terminated). Many textbooks list 5 (without Terminated).

### ACID properties
| Property | Meaning | Who is responsible (GfG) |
|---|---|---|
| **Atomicity** | All-or-nothing — if any step fails, everything already done is rolled back | Transaction Manager |
| **Consistency** | The database moves from one **valid** state to another valid state; all constraints (keys, etc.) still hold | Application programmer |
| **Isolation** | Concurrent transactions do not see each other's **unfinished** work; result is as if they ran one by one | Concurrency Control Manager |
| **Durability** | Once **committed**, changes survive even a crash right afterwards (stored in non-volatile memory) | Recovery Manager |

Explanation with the bank example:
- **Atomicity** — "A transferred but B never received" is exactly what atomicity prevents (rollback the debit).
- **Consistency** — sum of A + B stays 700; a rule like "balance ≥ 0" or a foreign key must never be broken.
- **Isolation** — while T moves 50 Tk from X (500→450) to Y (500→550), another transaction T'' reading X + Y must not see 450 + 500 = 950 (a half-done value).
- **Durability** — after the "Transfer successful" message, a crash must not undo it; the log is used to redo it.

Isolation problems it prevents: **dirty read** (reading uncommitted data), **non-repeatable read** (data changes between two reads in the same transaction), **phantom read** (new rows appear during the transaction).

### Concurrency problems (what goes wrong without control)
| Problem | What happens |
|---|---|
| **Lost update** | T1 and T2 both read X = 100; T1 writes 150, T2 writes 80 — T1's update is overwritten (lost) |
| **Dirty read / temporary update** | T2 reads a value written by T1, then T1 fails and rolls back — T2 used a value that never "existed" |
| **Incorrect summary** | One transaction sums many rows while another is updating them — the total is wrong |
| **Unrepeatable read** | T1 reads X twice and gets different values because T2 updated X in between |
| **Phantom read** | T1 runs the same query twice and new rows (inserted by T2) appear |

### Isolation levels (SQL standard)
| Isolation level | Dirty read | Non-repeatable read | Phantom read |
|---|---|---|---|
| Read Uncommitted | Allowed | Allowed | Allowed |
| Read Committed | Prevented | Allowed | Allowed |
| Repeatable Read | Prevented | Prevented | Allowed |
| Serializable | Prevented | Prevented | Prevented |
- Higher level = more consistency but less concurrency (slower). Serializable = as if each transaction ran alone.
- In Oracle, `SET TRANSACTION` is used at the start of a transaction to set it **READ ONLY** or **READ WRITE**, set its **isolation level** (`SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;`), or assign a rollback segment (not from GfG).

### Ending a transaction: COMMIT, ROLLBACK, SAVEPOINT, roll forward
```sql
START TRANSACTION;               -- or BEGIN; Oracle starts one implicitly
UPDATE account SET bal = bal - 100 WHERE id = 'A';
SAVEPOINT s1;                    -- a bookmark inside the transaction
UPDATE account SET bal = bal + 100 WHERE id = 'B';
ROLLBACK TO s1;                  -- undo only the work after s1
COMMIT;                          -- make the remaining work permanent
```
| Statement | Function |
|---|---|
| **COMMIT** | Ends the transaction and saves all its changes **permanently** |
| **ROLLBACK** | Ends the transaction and **undoes** all its changes → database goes back to the **last committed state** |
| **SAVEPOINT name** | Marks a point so you can do a partial `ROLLBACK TO name` (does not end the transaction) |
- **COMMIT** and **ROLLBACK** are the two SQL statements that end a transaction (TCL commands).
- **Roll back** = undo (use the "before" images in the log). **Roll forward** = redo: after a crash, the recovery system **re-applies** the logged changes of transactions that had already committed, so durability is kept.
- A **committed** transaction can **not** be rolled back with ROLLBACK. To reverse it you run a new **compensating transaction** (or use features such as Oracle Flashback) (not from GfG).
- In Oracle Forms, the packaged procedure that makes form data permanent in the database is **COMMIT_FORM** (not from GfG).

### Types of failure (why recovery is needed)
| Failure | Example |
|---|---|
| Transaction failure | Logical error (divide by zero, constraint violation) or system error (deadlock victim) |
| System crash | Power cut, OS crash — main memory lost, disk safe |
| Disk (media) failure | Head crash, disk corruption — data on disk lost; needs backup |

### Concurrency control & locking
- Multiple transactions running **at the same time** can conflict; **concurrency control** (handled by the **concurrency control manager / lock manager**) stops that from corrupting data and keeps the schedule **serializable**.
- **Shared lock (S)** — read-only lock, several transactions can hold it together. **Exclusive lock (X)** — read+write lock, only one transaction may hold it, and **no other lock** (shared or exclusive) can coexist with it. So the lock that "locks the item from access of any type" is the **exclusive lock**.

| Requested | Shared held | Exclusive held |
|---|---|---|
| Shared | OK | Wait |
| Exclusive | Wait | Wait |

#### Lock-based protocols
| Protocol | Idea |
|---|---|
| Simplistic | Lock before each operation, unlock after; does not stop deadlocks |
| Pre-claiming | Ask for **all** locks before starting; if all granted run, else wait — avoids deadlock, lowers concurrency |
| **Two-Phase Locking (2PL)** | **Growing phase** (only acquire locks, never release) then **Shrinking phase** (only release, never acquire) — guarantees **conflict-serializable** schedules |
| **Strict 2PL** | 2PL + all **exclusive** locks held until the transaction **commits/aborts** → avoids **cascading rollbacks** |
| **Rigorous 2PL** | 2PL + **all** locks (S and X) held until commit |
| Conservative 2PL | Like pre-claiming: take all locks at the start → deadlock-free |
- Problems of locking: **deadlock** (circular wait) and **starvation** (a transaction waiting for an X-lock keeps losing to new S-lock requests).
- Other techniques: **timestamp ordering**, **optimistic (validation)**, **multiversion (MVCC)** — see the Group B deadlock/timestamp topic.

### Deadlock (brief)
- A **deadlock** happens when transactions wait for each other's locks in a **cycle**, e.g. T1 holds X and wants Y, while T2 holds Y and wants X — both wait forever. (See the Group B "Deadlock" topic for detection/prevention.)
- Prevention in a database: lock all items in a fixed order; pre-claim locks; use **wait-die / wound-wait** timestamps; use lock **timeouts**; keep transactions short. Detection: build a **wait-for graph**; a cycle = deadlock → abort a **victim** and roll it back.

### Common exam traps & quick MCQ facts
- ACID = **Atomicity, Consistency, Isolation, Durability**. "Concurrency", "Deadlock", "Integrity" are **not** ACID letters.
- **D** in ACID = **Durability** — committed changes persist after system failure.
- "Guaranteed to complete or never started" = **Atomicity**.
- "A to B transfer but not received by B" = violation of **Atomicity**.
- What makes transactions processed reliably = **ACID properties**.
- **ROLLBACK** restores the database to the **last committed state**; it undoes changes of the **current (uncommitted) transaction**.
- Exclusive lock = **write lock**, blocks all other access; shared lock = **read lock**, allows only reads.
- Strict 2PL: exclusive locks released **only after commit/abort**.
- 2PL guarantees serializability but **not** freedom from deadlock.
- Read Uncommitted is the only level that allows **dirty reads**; Serializable is the **highest** level.
- Consistency is the job of the **programmer**; atomicity → transaction manager; isolation → concurrency-control manager; durability → recovery manager.
- Locking = the technology used to **prevent logical contradictions** when many transactions update the same data.

### How to answer the previous questions
- **"Explain / describe ACID properties" (most frequent)** → define each with the bank-transfer example, plus the responsibility table; end with "together they ensure reliability and integrity".
- **"ACID-based case study"** → map each failure in the case to the property it breaks (half transfer → atomicity, negative balance → consistency, two tellers see half values → isolation, lost after crash → durability).
- **"What is a transaction? / how many processes or states?"** → definition + Read/Write/Commit + state diagram with 6 states.
- **"Rollback and roll forward"** → rollback = undo uncommitted work using before-images; roll forward = redo committed work from log after crash.
- **"SQL statements that end a transaction"** → COMMIT and ROLLBACK with functions (+ SAVEPOINT as helper).
- **MCQs on lock types / 2PL / strict 2PL / shared lock** → use the lock table and protocol table.
- **"Which component controls simultaneous transactions?"** → concurrency control manager (lock manager).
- **"Can you rollback a committed transaction?"** → no; only by a compensating transaction or flashback/backup restore.
- **"Failure to a system"** → transaction failure, system crash, disk failure.
- **"When does deadlock occur and how to prevent it?"** → circular wait on locks; prevention list above.

*Source (GfG): ACID Properties in DBMS, Transaction States in DBMS, Lock Based Concurrency Control Protocol in DBMS, Transaction Isolation Levels in DBMS, Concurrency problems in DBMS Transactions — https://www.geeksforgeeks.org/dbms/acid-properties-in-dbms/ , https://www.geeksforgeeks.org/dbms/transaction-states-in-dbms/ , https://www.geeksforgeeks.org/dbms/lock-based-concurrency-control-protocol-in-dbms/ , https://www.geeksforgeeks.org/dbms/transaction-isolation-levels-dbms/ , https://www.geeksforgeeks.org/dbms/concurrency-problems-in-dbms-transactions/*

**Previous MCQ questions:**
- **A transaction for which all committed changes are permanent is called ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*
- **Which of the following locks the item from access of any type?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*
- **Which of the following ensures that transactions are processed reliably?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Deadlock in a database occurs when:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **A to B transfer balance but not sent to B? Which property in ACID is responsible?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*
- **Which one of these is not included in acid property of database?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **A transaction completes its execution is said to be-** *[NPCBL Executive Trainee (Software) 2023 compact it 41 (ET: N/A)]*
- **What is the D in ACID property in database?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **Which one of the following commands is used to restore the database to the last committed state?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*
- **Which one is not Database Transaction property?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **Which one of the following is a failure to a system?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*
- **How can your rollback a committed transaction in any DBMS?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*
- **The packaged procedure that makes data in form permanent in the Database is-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*
- **ROLLBACK command is used to undo the changes made by-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*
- **Why is set transaction used in an oracle DBMS?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*
- **After a transaction completes successfully, the changes it has made to the database persist, even if there are system failures. This property of transaction is known as-** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*
- **It is a necessary requirement that the transaction is guaranteed to complete or the transaction is never started, so that an inconsistent state would not be visible except during the execution of the transaction. Such a property of transaction is known as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 154 (ET: DU)]*
- **Which of the following is not a factor in determining the concurrency control behavior of SQL Server?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*
- **In a DBMS, when multiple transaction programs update the same database simultaneously, which of the following is a technology that is used to prevent logical contradictions?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*
- **Which of the below is responsible for controlling the interaction among simultaneous transaction?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*
- **In strict two phase locking protocol-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*
- **A shared lock allows which of the following type of transaction to occur?** *[Combined Bank Maintenance Engineer 2018 compact it 224 (ET: N/A)]*

**Previous Written questions:**
- **Explain the concept of ACID properties in a database transaction. Describe how each property—Atomicity, Consistency, Isolation, and Durability—ensures the reliability and integrity of a database system.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1425 (ET: E-Zone)]*
- **How many process of Transaction complete?** *[BREB Assistant Programmer (AP) 21.02.2025 compact it 1336 (ET: N/A)]*
- **ACID এর প্রোপার্টি কি?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1450 (ET: N/A)]*
- **(খ) Transaction কী? Transaction Management এর ACID properties সমূহ বর্ণনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 415 (ET: N/A)]*
- **Case Study type Database-related problem (Solve: ACID)** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 321 (ET: N/A)]*
- **What are the ACID properties of transaction to ensure data reliability and integrity?** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 472 (ET: N/A)]*
- **(a) What is ACID mean in database system?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 492 (ET: N/A)]*
- **(গ) ডাটাবেস ট্রানজেকশনের ACID Properties সম্পর্কে লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 626 (ET: N/A)]*
- **What do you mean by Rollback and Roll forward?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 682 (ET: N/A)]*
- **Describe ACID properties of DBMS.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 860 (ET: N/A)]*
- **A transaction consists of a sequence of query and/or update statements. SQL statement must be required to end the transaction. List the SQL statements, required to end the transaction and also write their functions.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 984-985 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **Describe Database ACID properties.** *[RAKUB Assistant Database Administrator 2020 compact it 1012 (ET: E-Zone)]*
- **Describe the ACID properties in a database. When does a deadlock occur and how do you prevent it, in a database?** *[Combined Bank Senior Officer (IT/ICT) 2019 compact it 1116 (ET: DU)]*
- **Describe the ACID properties of database.** *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1219 (ET: N/A)]*
- **Explain ACID properties in the context of database transactions.** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 221-222]]*

---

## Relational Model & Relational Algebra

### The relational model
- Proposed by **E. F. Codd (1970)**. Data is organised into **relations** (tables): rows = **tuples**, columns = **attributes**.
- A **relation schema** names the relation and lists its attributes, e.g. `STUDENT(ROLL_NO, NAME, AGE)`.
- It is based on **set theory** and **predicate logic** — a relation is a *set* of tuples, so (in theory) there are no duplicate rows and row order does not matter.
- **Analogy:** an Excel sheet with strict rules — every column has a fixed type, every cell has one value, and one column (the key) never repeats.

![Relational model illustration showing a STUDENT relation laid out as a table with the attributes ROLL_NO, NAME, ADDRESS, PHONE and AGE as columns and student records as rows](../images/relational-model.webp)

*The relational model stores everything in **tables (relations)**, and the vocabulary is examined precisely. A **relation** is the table; a **tuple** is one row; an **attribute** is one column; the **degree** is the number of attributes and the **cardinality** is the number of tuples. The **domain** is the set of permitted values for an attribute. Keep two terms apart: the **relation schema** is the *structure* — the table name plus its attribute names and types, for example STUDENT(ROLL_NO, NAME, ADDRESS, PHONE, AGE) — and it rarely changes; the **relation instance** is the *actual set of rows present right now*, and it changes with every insert or delete. The model's rules are the **integrity constraints**: **domain** (values must come from the right domain), **entity integrity** (the primary key can never be NULL) and **referential integrity** (a foreign key must match some existing primary key, or be NULL). (Diagram: GeeksforGeeks, "Relational Model in DBMS".)*

### Key terminology
| Term | Meaning |
|---|---|
| **Relation** | A table |
| **Tuple** | A single row — one record (represents one entity instance) |
| **Attribute / field** | A column — one property of the entity |
| **Domain** | The set of legal (atomic) values an attribute may take, e.g. Age ∈ 0–150 |
| **Degree (arity)** | Number of **attributes (columns)** in a relation |
| **Cardinality** | Number of **tuples (rows)** in a relation |
| **Relation Schema** | Name + attribute list (the design; changes rarely) |
| **Relation Instance** | The actual data in the table **right now** — changes over time |
| **NULL** | An unknown or unavailable value |

Example `STUDENT`:

| ROLL_NO | NAME | ADDRESS | AGE |
|---|---|---|---|
| 1 | Ram | Delhi | 18 |
| 2 | Ramesh | Gurgaon | 18 |
| 3 | Sujit | Rohtak | 20 |
- Degree = **4**, cardinality = **3**. `(1, Ram, Delhi, 18)` is one tuple.

#### Properties of a relation (true for every tuple/table)
- Each cell holds one **atomic** value.
- Each tuple is **unique** (no two rows fully identical).
- Order of rows and order of columns does **not** matter.
- Each attribute has a distinct name; all values in a column come from the same domain.

### Constraints
- **Domain constraint**: every attribute value must be atomic and come from its defined domain/type (INT, CHAR, DATE, MONEY…). E.g. an attribute `interest NUMBER(5,2)` can hold at most 5 digits with 2 after the decimal point (999.99) (not from GfG).
- **Key/entity integrity**: the primary key must be **unique** and **never NULL**.
- **Referential integrity**: a foreign key must match an existing primary key value (or be NULL).
- Keys used: primary, candidate, super, foreign, composite (see the Keys topic).
- If attribute A has distinct values **but contains NULL**, A can **not** be the primary key (PK forbids NULL). Also, from one instance alone you can never prove a key — keys come from the schema's rules, not from sample data.

### Codd's rules (selected)
- Rule 1 (information rule): all information is stored as values in **tables**.
- Rule 2 (guaranteed access): every value is reachable by **table name + primary key + column name**.
- Rule 5: the RDBMS must have a comprehensive language (SQL) for all queries.
- Codd gave **12 rules (13 counting Rule 0)** in total (not from GfG).

### Relational algebra — the six basic operators
Relational algebra is a **procedural** query language: a set of operations that take **one or two relations as input and return a relation as output** (closure property). SQL is built on it.

| Operator | Symbol | Unary / Binary | Job |
|---|---|---|---|
| Selection | σ (sigma) | Unary | Pick **rows** matching a condition |
| Projection | π (pi) | Unary | Pick **columns**; removes duplicate rows by default |
| Rename | ρ (rho) | Unary | Give a relation or attribute a new name |
| Union | ∪ | Binary | Combine rows of two **union-compatible** relations (same columns/types) |
| Set Difference | − | Binary | Rows in the first relation but **not** in the second |
| Cartesian Product | × | Binary | Pair **every** row of one relation with **every** row of the other |
- **Unary** = works on one relation (σ, π, ρ). Everything else (∪, −, ×, ∩, ⋈, ÷) is **binary** — so "which is not unary?" → Union / Join / Product / Difference.
- **Union-compatible** means both relations have the same number of columns with matching types (domains).
- **Cartesian product** of an m-row and an n-row relation gives **m × n rows**, and degree = degree(R) + degree(S). 3-row × 4-row = **12 rows**; R(A,B) × S(C,D) has 4 columns.
- Union, intersection and difference come from **set theory** — "SET concept is used in relational algebra (and SQL)".

### Derived operators
- **Intersection (∩)**: rows common to both relations. `R ∩ S = R − (R − S)`.
- **Join (⋈)**: combines related rows from two relations based on a matching condition — includes **conditional (theta) join**, **equi-join** (equality match), **natural join** (auto-matches same-named columns, keeps the shared column once), and the outer joins (left/right/full, unmatched side filled with NULL). Join = σ applied on ×.
- **Division (÷)**: used for "for all" style queries — e.g. find students enrolled in **every** course in a given course list.

### Worked examples
**1. Selection & Projection.** Given `R(A,B,C)` with rows (1,2,4),(2,2,3),(3,2,3),(4,3,4):
- `σ(C>3)(R)` keeps only rows where C>3 → (1,2,4) and (4,3,4).
- `π(B,C)(R)` keeps only columns B,C, dropping duplicates → (2,4),(2,3),(3,4). (Row (2,3) appeared twice but is kept once.)

**2. Set operations.** FRENCH = {Ram, Mohan, Vivek, Geeta}, GERMAN = {Vivek, Geeta, Shyam, Rohan}:

| Expression | Result |
|---|---|
| FRENCH ∪ GERMAN | Ram, Mohan, Vivek, Geeta, Shyam, Rohan |
| FRENCH − GERMAN | Ram, Mohan |
| FRENCH ∩ GERMAN | Vivek, Geeta |

**3. Cartesian product.** A has 3 rows (Ram, Sona, Kim), B has 2 rows (1-DS, 2-DBMS) → A × B has 3 × 2 = **6 rows** and all 5 columns (Name, Age, Sex, ID, Course).

**4. Division.** Student_Course = {(101,C1),(101,C2),(102,C1),(103,C1),(103,C2)}, Course = {C1, C2} → Student_Course ÷ Course = **{101, 103}** (they took all courses).

**5. Rename.** `ρ(D/B)(R)` renames column B to D.

**6. Writing a query.** "Names of students older than 18": `π NAME (σ AGE > 18 (STUDENT))` → SQL `SELECT DISTINCT NAME FROM STUDENT WHERE AGE > 18;` → Sujit.

### Relational algebra vs relational calculus
| Relational algebra | Relational calculus |
|---|---|
| **Procedural** — says **how** (sequence of operations) | **Non-procedural** — says **what** result is wanted |
| Operators σ, π, ∪, −, ×, ρ | Formulas with variables and ∃, ∀ |
| Basis of query execution plans | Basis of SQL's declarative style |
- Two forms of calculus: **Tuple Relational Calculus (TRC)** — variables range over tuples, e.g. `{t | t ∈ STUDENT ∧ t.AGE > 18}`; **Domain Relational Calculus (DRC)** — variables range over attribute values.
- Both are **relationally complete** — equal power to relational algebra (not from GfG).

### Types of relations / relationships (written question)
- **Relationship types between tables:** one-to-one (1:1, Person–Passport), one-to-many (1:N, Department–Employee), many-to-many (M:N, Student–Course, needs a junction table).
- **Kinds of relations (tables):** base relation (stored table), **view** (virtual/derived relation), temporary/intermediate result relation, snapshot (materialized view) (not from GfG).

### Relational model vs other data models
| Model | Structure | Note |
|---|---|---|
| Flat file | One single table/file | Simple; useful for small, single-table data like a contact list |
| Hierarchical | Tree (parent–child) | Only 1:N; e.g. IBM IMS |
| Network | Graph of records (owner–member sets) | Supports M:N, but complex pointers |
| **Relational** | Tables + keys | Simple, flexible, SQL, data independence |

### Advantages and disadvantages of the relational model
| Advantages | Disadvantages |
|---|---|
| Simple, user-friendly tabular design | Performance degrades on very large databases |
| Flexible structure; easy to add tables/columns | Struggles with hierarchical/complex nested data |
| Data integrity through keys and constraints | Normalization creates many tables and complex joins |
| Logical and physical data independence | Needs powerful hardware for big workloads |
| Powerful standard query language (SQL), secure | Object/multimedia data fits poorly (not from GfG) |

### Common exam traps & quick MCQ facts
- **Tuple = row**, **attribute = column = field**, **relation = table**, **domain = set of possible values**.
- **Degree = number of columns**; **cardinality = number of rows**.
- `−` (set difference) finds tuples in one relation but not the other.
- Union needs **union-compatible** ("similarly structured") relations.
- Cartesian product produces a relation having attributes of **both** R1 and R2; rows = m × n.
- Relational algebra = **procedural** language; relational calculus = **non-procedural**.
- Unary operators: **σ, π, ρ** only.
- Projection removes **duplicates**; selection never changes the number of columns.
- Primary key cannot be NULL; a foreign key may be NULL.
- Relational model was proposed by **E. F. Codd** at IBM in 1970.
- An **entity** is a real-world object (student, customer, bank account) — not an attribute (name, age).

### How to answer the previous questions
- **Definition MCQs (tuple, field, row, domain, degree, entity)** → use the terminology table.
- **Operator MCQs (difference, union, product, "set of operations returning a relation", SET concept)** → relational algebra table; "operations that take relations and return a relation" = **relational algebra**.
- **Cartesian product row count** → m × n (3 × 4 = 12).
- **"Which is not unary?"** → anything other than σ, π, ρ (e.g. Union, Join).
- **NULL in distinct A** → A cannot be primary key; keys can't be concluded from an instance.
- **"What is the degree of relation?"** → number of attributes, with STUDENT example (degree 4).
- **"Types of relations"** → 1:1, 1:N, M:N with examples (+ base table vs view).
- **"Relational model — advantages/disadvantages compared to others"** → definition + comparison table with hierarchical/network/flat file + pros/cons table.
- **"Flat file DB most useful for"** → small, simple, single-table data.

*Source (GfG): Relational Model in DBMS, Introduction to Relational Algebra in DBMS — https://www.geeksforgeeks.org/dbms/relational-model-in-dbms/ , https://www.geeksforgeeks.org/dbms/introduction-of-relational-algebra-in-dbms/*

**Previous MCQ questions:**
- **The ________ operation, denoted by -, allows us to find tuples that are in one relation but are not in another.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*
- **What is a tuple?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*
- **The ______ operation performs a set union of two 'similarly structured' tables.** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **The ______ provides a set of operations that take one or more relations as input and return a relation as an output.** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **What is the Cartesian product of two relations R(A,B) with 3 rows and S(C,D) with 4 rows?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **SET concept is used in:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Relational Algebra is:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **______ produces the relation that has attributes of R1 and R2.** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **A set of possible data values is called:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **An instance of relational schema R(A,B,C) has distinct values of A, including NULL values. Which one of the following is true?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **What represents a row in a relational database?** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*
- **What is the degree of relation?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **Which one of the following is true for a tuple in a database?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*
- **In a table an attribute named interest is defined as follows,** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
- **Which one is not unary operator in relational algebra?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)]*
- **Which one is an entity?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)]*
- **Flat file database is most useful for ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)]*
- **In database, a field is ________** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)]*

**Previous Written questions:**
- **Discuss about different types of relations in DBMS.** *[Combined Bank Assistant Programmer 09.02.2024 compact it 297 (ET: BIBM)]*
- **What is the degree of relation in dbms?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **(খ) Relational Database Model কী? অন্যান্য মডেলের তুলনায় এর সুবিধা ও অসুবিধা গুলো লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1094-1095 (ET: N/A)]*

---

## SQL SELECT Queries (Aggregate Functions, Subqueries, GROUP BY/HAVING, LIKE)

### The SELECT statement
- **SELECT** retrieves data from one or more tables and shows it as rows and columns.
- Basic form: `SELECT column1, column2 FROM table_name WHERE condition;`
- `SELECT *` gets every column; naming columns gets only those columns.
- The **result of a SELECT is itself a table** (a relation / "result set"). That is why a SELECT can be put inside another SELECT (a subquery) or inside `FROM` (a derived table).
- SELECT is a **DML** command (some books call it **DQL – Data Query Language**). It only **reads** data; it never changes the table.
- **Real-life analogy:** a table is a big register book. `SELECT` is you asking a clerk: "From the *Employee* register (FROM), only look at Dhaka people (WHERE), make piles by department (GROUP BY), keep only piles bigger than 5 (HAVING), read out name and salary (SELECT), sorted by salary (ORDER BY)."

![Query processing block diagram: SQL QUERY feeds into PARSER/TRANSLATOR, which feeds the OPTIMIZER; the OPTIMIZER also reads the DATABASE CATALOG; its output goes to the EXECUTION ENGINE, which reads DATA](../images/query-processing.webp)

*Three stages, and the two side boxes explain how the middle one works. **Parser/Translator** checks the SQL is syntactically valid and that the tables and columns actually exist, then converts it into **relational algebra**. The **Optimizer** generates several equivalent execution plans and picks the cheapest — and it can only do that because it consults the **database catalog**, which holds the statistics (table sizes, index availability, value distributions). That is why **stale statistics cause bad query plans**. The **Execution Engine** then runs the chosen plan against the **data** and returns the result. The practical lesson: **SQL is declarative — you state what you want, the optimizer decides how**, which is why the same query can be fast on one day and slow on another. (Diagram: GeeksforGeeks, "SQL Query Processing".)*
This is the **logical order** a SELECT query is worked out in — not the order it is typed in.

#### Written order vs execution order
| Step | Order you **write** | Order SQL **executes** (logical) |
|---|---|---|
| 1 | `SELECT` | `FROM` (and `JOIN … ON`) |
| 2 | `FROM` | `WHERE` |
| 3 | `WHERE` | `GROUP BY` |
| 4 | `GROUP BY` | `HAVING` |
| 5 | `HAVING` | `SELECT` (+ `DISTINCT`) |
| 6 | `ORDER BY` | `ORDER BY` |
| 7 | `LIMIT` / `TOP` | `LIMIT` / `TOP` |

- So the clause **executed first** is `FROM`. The clause that **must be present** to get data is `SELECT … FROM`.
- Because `WHERE` runs before `SELECT`, a column alias made in `SELECT` cannot be used in `WHERE` — but it can be used in `ORDER BY`.

### Main clauses
| Clause | Job |
|---|---|
| `FROM` | Which table(s) to read (compulsory) |
| `WHERE` | Filter **rows** before grouping |
| `GROUP BY` | Put rows with the same value into one group |
| `HAVING` | Filter **groups** after aggregation — the `WHERE` for groups |
| `ORDER BY` | Sort the final result, `ASC`/`DESC` |
| `DISTINCT` | Remove duplicate rows from the result |
| `LIMIT` | Restrict the number of rows returned |

- `ORDER BY` default is **ASC** (ascending). `ORDER BY salary DESC, name ASC` sorts by salary first, then by name for ties.
- `LIMIT 3` (MySQL/PostgreSQL) = `TOP 3` (SQL Server) = `FETCH FIRST 3 ROWS ONLY` / `ROWNUM <= 3` (Oracle).
- `DISTINCT` is the **qualifier/modifier/keyword** that removes duplicate rows from the output. `SELECT DISTINCT country FROM customers;`

#### GfG examples of each clause
```sql
SELECT first_name, last_name FROM customers;          -- specific columns
SELECT * FROM customers;                              -- all columns
SELECT first_name FROM customers WHERE age = 21;      -- filter rows
SELECT country, COUNT(*) AS customer_count
FROM customers GROUP BY country;                      -- group + aggregate
SELECT DISTINCT country FROM customers;               -- unique values
SELECT country, COUNT(*) AS customer_count
FROM customers GROUP BY country HAVING COUNT(*) >= 2; -- filter groups
SELECT * FROM customers ORDER BY age DESC;            -- sort
SELECT * FROM customers LIMIT 3;                      -- first 3 rows
```

### Operators used in WHERE
| Kind | Operators | Example |
|---|---|---|
| Comparison | `=`, `<>` / `!=`, `>`, `<`, `>=`, `<=` | `salary >= 30000` |
| Logical connectives | `AND`, `OR`, `NOT` | `city='Dhaka' AND salary>20000` |
| Range | `BETWEEN a AND b` (both ends **included**) | `salary BETWEEN 25000 AND 50000` |
| List | `IN (...)`, `NOT IN (...)` | `dept IN ('IT','HR')` |
| Pattern | `LIKE`, `NOT LIKE` | `name LIKE 'A%'` |
| NULL test | `IS NULL`, `IS NOT NULL` | `commission_pct IS NULL` |
| Subquery | `EXISTS`, `ANY`/`SOME`, `ALL` | `salary > ALL (SELECT ...)` |

- SQL logical connectives are only **AND, OR, NOT**. `XOR`/`NAND`/`IF` are **not** standard SQL connectives (MySQL has `XOR` as an extension, *not from GfG*).
- When three or more `OR` conditions test the **same column**, use `IN` — it is shorter and easier: `WHERE dept='IT' OR dept='HR' OR dept='Admin'` = `WHERE dept IN ('IT','HR','Admin')`.
- **NULL trap:** `WHERE salary = NULL` is **syntactically valid** but always returns **no rows**, because any comparison with NULL gives UNKNOWN. Always write `salary IS NULL`.
- `SELECT NULL FROM EMPLOYEE;` is also valid — it prints one NULL per row.

### Aggregate functions
- Aggregate functions take **many rows** and return **one value**. They ignore `NULL`s (except `COUNT(*)`).

| Function | Meaning |
|---|---|
| `COUNT(*)` | Count all rows, `NULL`s included |
| `COUNT(col)` | Count non-NULL values in `col` |
| `COUNT(DISTINCT col)` | Count unique non-NULL values |
| `SUM(col)` | Total of non-NULL values |
| `AVG(col)` | Average of non-NULL values |
| `MIN(col)` / `MAX(col)` | Smallest / largest value |

- Example: `SELECT department, AVG(salary) FROM Employee GROUP BY department HAVING AVG(salary) > 30000;` — average salary **per department**, keeping only departments whose average is above 30000.
- The **five built-in aggregate functions** of SQL: **COUNT, SUM, AVG, MIN, MAX**. `SUM`, `AVG`, `MAX` are all members (subset) of **aggregate** functions.
- Functions like `UPPER`, `LOWER`, `ROUND`, `SUBSTR`, `LENGTH`, `NOW` are **scalar (single-row) functions**, *not* aggregate. Typical "which is NOT an aggregate function?" answer: `UPPER()`, `ROUND()`, `MID()`, `TOTAL()`.
- **Where can aggregates go?** In the `SELECT` list and in the `HAVING` clause (and `ORDER BY`). They **cannot** be used in the `WHERE` clause.
- `AVG(col) = SUM(col) / COUNT(col)` — NULL rows are left out of both the top and the bottom.
- `SUM(DISTINCT col)` and `AVG(DISTINCT col)` add/average only the unique values.

#### Worked example 1 — aggregates with NULL
Table `Employee`:

| id | name | salary |
|---|---|---|
| 1 | Rafi | 20000 |
| 2 | Mina | 30000 |
| 3 | Joy | NULL |
| 4 | Tuli | 30000 |

| Query | Result | Why |
|---|---|---|
| `COUNT(*)` | 4 | all rows |
| `COUNT(salary)` | 3 | NULL skipped |
| `COUNT(DISTINCT salary)` | 2 | 20000, 30000 |
| `SUM(salary)` | 80000 | 20000+30000+30000 |
| `AVG(salary)` | 26666.67 | 80000 / 3 (not / 4) |
| `MAX(salary)` / `MIN(salary)` | 30000 / 20000 | NULL ignored |

### GROUP BY and HAVING
- `GROUP BY col` puts all rows with the same value of `col` into one group. Every column in `SELECT` must be **either in GROUP BY or inside an aggregate**.
- `HAVING` filters **groups**; `WHERE` filters **rows**.

| Aspect | WHERE | HAVING |
|---|---|---|
| Timing | Before grouping/aggregation | After aggregation |
| GROUP BY needed? | No | Normally used with GROUP BY |
| Works on | Individual rows | Groups (aggregated values) |
| Aggregate functions | Cannot contain | Can contain |
| Statements | SELECT, UPDATE, DELETE | SELECT only |
| Function type | Single-row (UPPER, LOWER) | Multi-row (SUM, COUNT) |

#### Worked example 2 — department summary (most asked written question)
`Employee(EmpID, Name, Department, Salary)` — show each department, number of employees and average salary.
```sql
SELECT Department,
       COUNT(*)     AS Total_Employees,
       AVG(Salary)  AS Avg_Salary
FROM   Employee
GROUP  BY Department;
```
- Line 1–3: the output columns; `AS` gives a nice column name.
- `GROUP BY Department` → one output row per department.
- Data: IT(40000, 60000), HR(30000) → output: `IT | 2 | 50000`, `HR | 1 | 30000`.
- Add `HAVING AVG(Salary) > 42000` → only `IT` remains.

#### Worked example 3 — WHERE + GROUP BY + HAVING together
Sales(sales_id, salesman, region, sales_amount): regions with at least 5 sales and average sale above 50000, showing the biggest sale.
```sql
SELECT region, MAX(sales_amount) AS max_sale
FROM   Sales
WHERE  sales_amount > 0          -- row filter (runs first)
GROUP  BY region
HAVING COUNT(*) >= 5 AND AVG(sales_amount) > 50000;   -- group filter
```

### Filtering with LIKE and wildcards
- `WHERE name LIKE 'A%'` — starts with A. `'%A'` — ends with A. `'%A%'` — contains A. `_` matches exactly one character.
- `LIKE` is for **pattern matching text**; `=` is for an **exact match**. Use `IN (...)` instead of many `OR`s: `WHERE dept IN ('IT','HR')`.

| Wildcard | Meaning |
|---|---|
| `%` | zero or more characters |
| `_` | exactly one character |
| `[abc]` | any one character inside the brackets (SQL Server) |
| `[a-f]` | any one character in the range (hyphen inside brackets) |

| Pattern | Matches |
|---|---|
| `'a%'` | starts with a |
| `'%a'` | ends with a |
| `'a%t'` | starts with a and ends with t |
| `'%wow%'` | contains wow anywhere |
| `'_a%'` | a in the **second** position |
| `'a__%'` | starts with a and has at least 3 characters |

```sql
SELECT * FROM student  WHERE name LIKE 'r%';      -- name starts with r
SELECT * FROM Employee WHERE name LIKE 'A%Y';     -- starts with A and ends with Y
SELECT * FROM Employee WHERE name LIKE '_a%';     -- 2nd letter is a
SELECT * FROM supplier WHERE name NOT LIKE '%Co%';-- does not contain Co
```
- Case sensitivity of LIKE depends on the DBMS (MySQL is case-insensitive by default with normal collation; PostgreSQL `LIKE` is case-sensitive and `ILIKE` is not).

**`=` vs `LIKE`**

| `=` | `LIKE` |
|---|---|
| Exact match of the whole value | Pattern match with `%` and `_` |
| `name = 'Rahim'` | `name LIKE 'Ra%'` |
| Wildcards have no special meaning | `%` and `_` are wildcards |
| Can use an index fully; faster | Leading `%` usually prevents index use |

### Subqueries
- A **subquery** is a query written **inside** another query, in the `WHERE`, `FROM` or `HAVING` clause.

| Type | Returns | Used with |
|---|---|---|
| Single-row | Exactly one value | `=`, `>`, `<` |
| Multi-row | Many values | `IN`, `ANY`, `ALL` |
| Correlated | Depends on the outer query's current row; runs once per outer row | `EXISTS`, comparisons |

- **Second-highest salary** (classic exam query, subquery style): `SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);`
- **Employees earning more than their department's average** (correlated subquery): `SELECT * FROM Employee e WHERE salary > (SELECT AVG(salary) FROM Employee WHERE department = e.department);`
- A subquery in the `FROM` clause acts like a small temporary table (also called a **derived table**).
- **How a subquery runs (non-correlated):** 1) inner query runs once, 2) its result is plugged into the outer query, 3) outer query runs. **Correlated:** inner query re-runs for every outer row (slower on big tables).
- Subqueries also work inside `UPDATE`, `DELETE` and `INSERT`.

| Operator | Meaning | Example |
|---|---|---|
| `IN` | equal to any value in the list | `dept_id IN (SELECT dept_id FROM Dept WHERE city='Dhaka')` |
| `> ANY` / `> SOME` | greater than **at least one** value (> the minimum) | salary greater than *some* CSE instructor |
| `> ALL` | greater than **every** value (> the maximum) | salary greater than all CSE instructors |
| `EXISTS` | true if the subquery returns at least one row | customers who have an order |

#### Nth highest value — four methods
```sql
-- (a) 2nd highest, subquery
SELECT MAX(salary) FROM Employee
WHERE salary < (SELECT MAX(salary) FROM Employee);

-- (b) Nth highest, LIMIT/OFFSET (MySQL): skip N-1, take 1
SELECT DISTINCT salary FROM Employee
ORDER BY salary DESC LIMIT 1 OFFSET 1;      -- N = 2

-- (c) Nth highest, correlated COUNT(DISTINCT)
SELECT DISTINCT salary FROM Employee e1
WHERE 2-1 = (SELECT COUNT(DISTINCT salary)
             FROM Employee e2 WHERE e2.salary > e1.salary);

-- (d) Nth highest, DENSE_RANK
SELECT * FROM (SELECT name, salary,
        DENSE_RANK() OVER (ORDER BY salary DESC) AS r
        FROM Employee) t
WHERE r = 2;
```
- Data salaries 9000, 7000, 7000, 5000 → 2nd highest = **7000** by all four methods (DISTINCT / DENSE_RANK handle the tie).

### Finding duplicates
- `SELECT name, COUNT(*) FROM Employee GROUP BY name HAVING COUNT(*) > 1;` — names that appear more than once.
- `SELECT DISTINCT name FROM Employee;` removes duplicate rows from the **output**, but does not delete them from the table.
- **Delete duplicates but keep one copy** (keep the smallest id):
```sql
DELETE FROM Employee
WHERE id NOT IN (SELECT MIN(id) FROM Employee GROUP BY name);
```
(MySQL needs the subquery wrapped in a derived table: `SELECT * FROM (SELECT MIN(id) ...) t` — *not from GfG*.)

### Common exam query patterns in this bank
- Second/Nth highest value, duplicate rows, department-wise average/max, top 10%/N% rows, employees earning more than their manager, common values between two tables — all built from `SELECT` + `WHERE`/`HAVING` + a subquery or `GROUP BY`.

| Question asks | Query skeleton |
|---|---|
| Employees earning more than average | `WHERE salary > (SELECT AVG(salary) FROM Employee)` |
| Highest salary in each department | `SELECT dept_id, name, salary FROM Employee e WHERE salary = (SELECT MAX(salary) FROM Employee WHERE dept_id = e.dept_id)` |
| Dept name + average salary (2 tables) | `SELECT d.dept_name, AVG(e.salary) FROM Employee e JOIN Department d ON e.dept_id=d.dept_id GROUP BY d.dept_name` |
| Salary greater than manager | `SELECT e.name FROM Employee e JOIN Employee m ON e.manager_id=m.emp_id WHERE e.salary > m.salary` (self join) |
| Same salary, different job | `SELECT a.name FROM Emp a JOIN Emp b ON a.salary=b.salary AND a.job<>b.job` |
| Even ids | `WHERE MOD(id,2)=0` (or `id % 2 = 0`) |
| Top 10% rows | `SELECT TOP 10 PERCENT * FROM grade ORDER BY gpa DESC` (SQL Server) |
| Uncommon names of two tables | `(SELECT name FROM A EXCEPT SELECT name FROM B) UNION (SELECT name FROM B EXCEPT SELECT name FROM A)` |
| Company payroll < 100000 | `SELECT cname FROM Works GROUP BY cname HAVING SUM(salary) < 100000` |
| Give 10% raise | `UPDATE Works SET salary = salary*1.10 WHERE cname='First Century Bank'` |
| Joined between two years | `WHERE hire_date BETWEEN '2002-01-01' AND '2005-12-31'` |
| Round salary to thousands | `ROUND(salary, -3)` |
| First letter capital | `INITCAP(first_name)` (Oracle) |

#### Worked example 4 — customer total over 5000 (3 tables)
`Customer(customerID, name)`, `Accounts(accountID, customerID)`, `Orders(orderID, accountID, orderAmount)`
```sql
SELECT c.customerID, c.name, SUM(o.orderAmount) AS total_amount
FROM   Customer c
JOIN   Accounts a ON a.customerID = c.customerID
JOIN   Orders   o ON o.accountID  = a.accountID
GROUP  BY c.customerID, c.name
HAVING SUM(o.orderAmount) > 5000;
```
- Joins connect customer → account → order. `GROUP BY` makes one row per customer. `HAVING` keeps totals above 5000 (cannot use `WHERE` because it is an aggregate).

#### Worked example 5 — CASE inside UPDATE
```sql
UPDATE Employee
SET salary = CASE WHEN dept='IT' THEN salary*1.10
                  WHEN dept='HR' THEN salary*1.05
                  ELSE salary END;
```
- Advantage of `CASE` in update: **different rows get different new values in a single statement / single table scan**, instead of writing many separate UPDATE statements.

### SQL query processing steps
![Query processing block diagram: SQL QUERY feeds into PARSER/TRANSLATOR, which feeds the OPTIMIZER; the OPTIMIZER also reads the DATABASE CATALOG; its output goes to the EXECUTION ENGINE, which reads DATA](../images/query-processing.webp)

*Three stages, and the two side boxes explain how the middle one works. **Parser/Translator** checks the SQL is syntactically valid and that the tables and columns actually exist, then converts it into **relational algebra**. The **Optimizer** generates several equivalent execution plans and picks the cheapest — and it can only do that because it consults the **database catalog**, which holds the statistics (table sizes, index availability, value distributions). That is why **stale statistics cause bad query plans**. The **Execution Engine** then runs the chosen plan against the **data** and returns the result. The practical lesson: **SQL is declarative — you state what you want, the optimizer decides how**, which is why the same query can be fast on one day and slow on another. (Diagram: GeeksforGeeks, "SQL Query Processing".)*
- Steps: **parsing & translation → optimization → evaluation (execution plan run)**. Things like "compilation to machine code" or "normalization" are **not** steps of query processing.

### Common exam traps & quick MCQ facts
- Clause executed **first**: `FROM`. Clause executed last: `ORDER BY` (then LIMIT).
- Clause required to get data: `SELECT` (with `FROM`).
- Sorting rows: `ORDER BY` (default ASC). Grouping rows: `GROUP BY`.
- Remove duplicate rows from output: `DISTINCT`.
- Five built-in aggregate functions: `COUNT, SUM, AVG, MIN, MAX`.
- Aggregates allowed in `SELECT` list and `HAVING`; **not allowed in `WHERE`**.
- `COUNT(*)` counts NULLs; `COUNT(col)` does not.
- `= NULL` is valid syntax but useless — use `IS NULL`.
- `BETWEEN 10 AND 20` includes 10 and 20.
- Result of a SELECT is a **table (relation)**.
- Many ORs on one column → use `IN`.
- `%` = any number of characters, `_` = exactly one.
- Logical connectives in SQL: AND, OR, NOT only.
- DML = query + insert + delete + update tuples. Insert a value: `INSERT INTO Persons (LastName) VALUES ('Olsen');`
- `> ANY` = greater than the minimum; `> ALL` = greater than the maximum.

### How to answer the previous questions
- **Which clause runs first / is required / sorts / groups / removes duplicates?** → FROM / SELECT…FROM / ORDER BY / GROUP BY / DISTINCT.
- **Ability to query, insert, delete, modify tuples** → DML (Data Manipulation Language).
- **Second / Nth highest mark or salary** → `MAX(...) WHERE x < (SELECT MAX(x) ...)` or `LIMIT 1 OFFSET N-1` or `DENSE_RANK()`; show one method and mention the tie case.
- **Many AND/OR conditions** → use `IN` (and `BETWEEN` for ranges).
- **Names starting with 'r' / starting A ending Y / 2nd letter a** → `LIKE 'r%'`, `LIKE 'A%Y'`, `LIKE '_a%'`.
- **Five built-in functions / which is NOT aggregate / SUM-AVG-MAX belong to?** → COUNT, SUM, AVG, MIN, MAX; scalar functions are not aggregate; they are aggregate functions.
- **Aggregates usable in ___ but not in ___** → SELECT list / HAVING; not WHERE.
- **Which statements are syntactically valid (= NULL etc.)** → all five are valid syntax; `= NULL` just returns no rows.
- **Comparison operator / database comparison** → `=, <>, >, <, >=, <=` (and `BETWEEN`, `LIKE`, `IN`).
- **Advantage of CASE in UPDATE** → many conditional changes in one statement.
- **Department-wise count/avg/max, dept name with avg (2 tables)** → `JOIN` + `GROUP BY` (Worked example 2 and the pattern table).
- **Total > 5000 / avg > 2000 / payroll < 100000 / at least 5 leaves** → `GROUP BY` + `HAVING` (Worked examples 3, 4).
- **Duplicates: show / remove** → `GROUP BY name HAVING COUNT(*) > 1`; delete with `NOT IN (SELECT MIN(id) … GROUP BY name)`; `DISTINCT` only hides them.
- **More than average / highest in each department / lower than overall average dept** → single-row subquery or correlated subquery.
- **Salary greater than manager / manager's region same / report to manager 'abc'** → self join `Employee e JOIN Employee m ON e.manager_id = m.emp_id`.
- **Salary > some/all CSE instructor** → `> ANY` / `> ALL` subquery.
- **Top 10% / even numbers / uncommon names / round / initcap / between years** → see the pattern table.
- **Copy parent table to child table splitting one column into 3** → `INSERT INTO Child(c1,c2,c3) SELECT SUBSTR(col,1,3), SUBSTR(col,4,3), SUBSTR(col,7) FROM Parent;` (`INSERT … SELECT` pattern).
- **`=` vs `LIKE` for string matching** → use the `=` vs `LIKE` table with one example each.
- **Full form of SQL** → Structured Query Language.
- **Steps of query processing (which is not)** → parsing, optimization, evaluation; anything else is the wrong option.

*Source (GfG): SQL SELECT Query, SQL Aggregate functions, SQL Subquery — https://www.geeksforgeeks.org/sql/sql-select-query/ , https://www.geeksforgeeks.org/sql/aggregate-functions-in-sql/ , https://www.geeksforgeeks.org/sql/sql-subquery/ , https://www.geeksforgeeks.org/sql/difference-between-where-and-having-clause-in-sql/ , https://www.geeksforgeeks.org/sql/sql-like/ , https://www.geeksforgeeks.org/sql/find-nth-highest-salary-table/*

**Previous MCQ questions:**
- **Which clause is executed first in an SQL query?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*
- **Which clause is required in an SQL query for getting information from a database?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **Which one of the followings sorts rows in SQL?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
- **Which of the following provides the ability to query information from the database and insert tuples into, delete tuples from, and modify tuples in the database?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*
- **Which one is the correct SQL statement to find the second highest mark from STUDENT database contains the marks of all students?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*
- **When three or more AND & OR conditions are combined, it is easier to use the SQL keyword(s):** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*
- **How to select all data from student table starting the name from letter 'r'?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*
- **Which of the following are the five built-in functions provided by SQL?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*
- **Which is not the steps of SQL Query processing?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 163 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*
- **Consider the following “staff” table** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*
- **What is wrong statements for SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*
- **What is the advantage of using ‘case’ while doing the update operation?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*
- **উল্লেখিত কোনটি Database aggregate এর function?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*
- **নিচের কোনটি Database তুলনা করার কাজে ব্যবহার হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*
- **The SQL statement that requires or reads data from the table is-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*
- **Which of the following logical connectives is not included in SQL?** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*
- **The result of a SQL SELECT statement is a ----** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*
- **To remove the duplicate rows from the result of an SQL Select statement, the---- qualifier specified include.** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*
- **The ________ clause is used to list the attributes desired in the result of a query.** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*
- **In SQL, aggregate functions can be used in the select list or the ________ clause of a select statement or subquery. They cannot be used in a ________ clause.** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*
- **You run a SELECT statement and multiple duplicate values are retrieved. What keyword can you use to retrieve only the non-duplicate data?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*
- **Which SQL clause is used to group rows that have the same values in specified columns?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Which of the following is NOT a valid SQL aggregate function?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Which of the following statements are syntactically valid SQL expressions? (1) SELECT NAME FROM EMPLOYEE; (2) SELECT * FROM EMPLOYEE WHERE SALARY = NULL; (3) SELECT * FROM EMPLOYEE WHERE NAME LIKE 'A%'; (4) SELECT * FROM EMPLOYEE WHERE SALARY BETWEEN 30000 AND 50000; (5) SELECT NULL FROM EMPLOYEE;** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Which of the following is a comparison operator in SQL?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Which SQL keyword is used to short the result set?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*
- **With SQL how can you insert "Olsen" as the "LastName" in the "Persons" table?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*
- **(b) Consider the following tables: Customer(customerID, name), Accounts(accountID, customerID), Orders (orderID, accountID, orderAmount). Write an SQL query to display customerID, name, and total order amount of all customers whose total order amount is greater than 5000.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 232]]*
- **See the following relation and answer the following question. Servers (ID, DaysRunning, OsName, RamCapacity);** *[Financial Reporting Council Bangladesh Assistant Programmer; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 400-401]]*
- **Write the following queries** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 441]]*
- **একটি ডাটাবেসে Employee টেবিল থেকে ঐ সমস্ত Employee খুঁজে বের করার SQL Command লিখুন যাদের নামের শুরুতে A এবং শেষে Y রয়েছে?** *[Petro bangla (Bangladesh Oil, Gas & Mineral Corporation) Post: Sub Assistant Enginner; Date: 07 June, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 476]]*

**Previous Written questions:**
- **Consider the following relation: **Employee(EmpID, Name, Department, Salary)**. Write an SQL query to retrieve the **Department**, the **total number of employees**, and the **average salary** for each department. The output should display one record for each department.** [SO IT 25-07-2026]
- **Consider a STUDENTS table with the following attributes: StudentID, Name, Department, Marks (10 Marks)**
- **SQL Query: Find department name and Average salary form 2 table Department and Employee.......** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1334 (ET: BUET)]*
- **Consider the following database schema, find out the employees whose manager's region is same as the employee working under him.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1363 (ET: BUET)]*
- **Database Query related problem.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **From an Employee table. Write SQL statement according to the following question:**
- **Write down the Query for the following table?** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1361 (ET: BUET)]*
- **Consider the following relation:**
- **Given two tables:**
- **Consider the following database schema-** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1350 (ET: N/A)]*
- **Given a Patient table in a hospital database below.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1340 (ET: N/A)]*
- **SQL OUTPUT Problem: Find Employee salary from a table where salary more than 5000.** *[BCIC Assistant Programmer 14.02.2025 compact it 1328 (ET: BUET)]*
- **Write SQL code to get duplicate names from employee table.** *[BCC Assistant Programmer 18.10.2025 compact it 1442 (ET: BCC)]*
- **Write an SQL query to find duplicate names in the employee table.** *[BBA Assistant Programmer 12.07.2025 compact it 1433 (ET: BUET)]*
- **SUM, Avg, Max these function are subnet of __________ function.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*
- **SQL Query.....** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 592 (ET: BUET)], [RAKUB Assistant Network System Engineer 03.11.2023 compact it 553 (ET: BIBM)], [BREB Assistant Programmer (AP) 21.02.2025 compact it 1335 (ET: N/A)], [Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)]*
- **Find sname who supplies pname=“wheel” with minimum price:** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 418 (ET: BUET)]*
- **Let a database has two tables, Customers and Orders. The following figure shows the partial data of these two tables. Based on this partial data, explain Inner, Left, Right and Full join. Show the result set of each join operation.**
- **Database query:**
- **Consider that you are given a database of a 'Pet Society' with the following relations.**
- **Query's: Employee & department table given-**
- **EMPLOYEES (Emp_ID, Emp_Name, Manager_ID, Dept_ID);**
- **Given Four table:**
- **6.4 Consider the following relation: Employee(EmpID, Name, Department, Salary). Write an SQL query to retrieve the Department, the total number of employees, and the average salary for each department. The output should display one record for each department.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **Employee Salary sql query a. Sum b. Avg. C. Employee_Name all 2nd letter 'a'......** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 508 (ET: N/A)]*
- **SQL query for employee table. (Approximate)** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 476 (ET: N/A)]*
- **Suppose we have a relational database with five tables. table key Attributes S(sid, A) Sid T(tid, B) Tid U(uid, C) Uid R(sid, tid, D) sid, tid Q(tid, uid, E) tid, uid Here R implements a many-to-many relationship between the entities implemented with tables S and T, and Q implements a many-to-many relationship between the entities implemented with tables T and U.**
- **Write following EMPLOYEE database table write an SQL query to find employee who work is a department where the average salary is lower then the average salary all the department......** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 452 (ET: BUET)]*
- **Consider the two schema employees (id, first_name, last_name, designation, oining_date, salary, dept_id) and department (dept_id, dept_name). Where detp_id is forgeign key. Find the first_name and department name whose salary is maximum.** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 459 (ET: BUET)]*
- **Suppose that we have a relational database with the following table. Underlined one represent primary key**
- **অথবা, নিম্নোক্ত টেবিলগুলো হতে (ক), (খ) এবং (গ) এর উত্তর দিন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 627 (ET: N/A)]*
- **SQL query from a given table.** *[BICIC Assistant Programmer 2022 compact it 634 (ET: BUET)]*
- **Employee table হতে Employee_id, Employee কে খোঁজে বের করার SQL Command লিখ যাদের গড় salary 2000 উপরে।** *[BTCL Junior Assistant Manager 2022 compact it 641 (ET: BUET)]*
- **Employee Table টেবিল হতে যে সকল কর্মচারীদের বেতন 30000 টাকার বেশি তাদের নাম পদবী আলাদা করার SQLCommand লিখুন।** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 699 (ET: DPI)]*
- **There are two tables like Employees (Employee_ID, First_name, Last_name, Email, Phone_number, Hire_date, Job_Id) and Departments (Department_Id, Department_name, Manager_Id, Location_Id). Now, write a query to find the name (first_name, last_name), Department Id and name of all the employees.** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 718 (ET: N/A)]*
- **For employee table: (a) Write a SQL query to find those employees who earn more than the average salary. Return employee ID, first name, last name. (b) Write a SQL query to find those employees who earn the highest salary in a department. Return department ID, employee name, and salary.** *[CAAB Programmer 2022 compact it 722 (ET: N/A)]*
- **Write down the SQL command into the following two: (a) Find out the all information of employees from emp_info table. Where employee's salary is more than 20,000 and city is Dhaka. (b) Update employee name ‘Mr.X’ in emp_info, whose epm_id is 2.** *[NWPGCL Junior Assistant Manager (IT) 2022 compact it 730 (ET: N/A)]*
- **Write down the equivalent SQL from following relational algebra. [full question not collected]** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 760 (ET: N/A)]*
- **Write a SQL query to find same salary but job not same?** *[BIWTA; Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)]*
- **(c) In a SQL query, while performing string matching when do we use operator and when we use LIKE operator? Give examples.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 803 (ET: N/A)]*
- **Write SQL command from the following tables. Employee (ename, street, city) Works (ename, cname, salary, joindate) Company (cname, city) Manages (ename, mname) (a) Find name, street, city who work for First Corporation Bank and earn more than 30000 (b) Find name of all employees, who live in the same city and company for which they work. (c) Give all employees of First Century Bank 10 percent salary raise (d) Find the company with payroll less than 100000.** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 835-836 (ET: N/A)]*
- **DB schema: book (book_id, book_title, book_type, publication_name) author (book_name, author_name) publicher (publication_name, publication_address, est_year) copies (book_id, branch_name, no_of-copies) [database query লিখতে আসছিল]** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 857 (ET: N/A)]*
- **Given Table: Project (Project_id, Project_name, Manager_name) Location (location_id, Location_name, project_id) Employee (Employee_id, Employee_Name, Location_id, Joning date, Salary) Write a query to show project_name, Location_name, Total_salary of each projects employee who joined before ‘January 2021’.** *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 compact it 868 (ET: BUET)]*
- **(i) SQL Query for finding Dept names for departments Find out the employees whose salaries are greater than the salaries of their managers.** *[NESCO Assistant Manager (ICT) 2021 compact it 907 (ET: BUET)]*
- **Two SQL query from given table (date and join related).** *[Sonali Bank Ltd. Officer IT 2021 compact it 910 (ET: N/A)]*
- **emp [e_id, e_name, dept_id, salary, DOB], dept [dept_id, city, dept_name]; প্রত্যেকটি Department এর নাম এবং ঐ Department এর employee দের গড় Salary দেখার SQL Query লিখ।** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 911 (ET: BUET)]*
- **Below tables are given, Employee (employee_id, name, salary, department) Leave (employee_id, date, reason, no_leaves) Holiday (Date, description) (i) Write mapping cardinality between 'Employee' and 'Holiday' table. (ii) Write query to show all employee's leave count. (iii) Write query to show employees who are in 'HR' department and have taken at least 5 leaves.** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 928 (ET: CTI)]*
- **Find the Query for the Instructor table a. Find the average salary of instructors in each department. b. Find the names and average salaries of all departments whose average salary is greater than 42000. c. Find names of instructors with salary greater than that of some (at least one) instructor in the CSE department.** *[NRCC Assistant Programmer 2021 compact it 930 (ET: N/A)]*
- **Consider the following relational database schema consisting of the four relation schemas: passenger (pid, ppname, pgender, pcity) agency (aid, aname, acity) flight (fid, fdate, time, src, dest) booking (pid, aid, fid, fdate) a) Get the complete details of all flights to New Delhi b) Get the details about all flights from Chennai to New Delhi.** *[SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)]*
- **৫. সম্পূর্ণ টেবিলের ডেটা প্রদর্শন এর জন্য কোনটি ব্যবহার করা হয়?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **Write a SQL query to find those employees who report that manager whose first name is ‘abc’. Return first name, last name, employee ID and salary.** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 947 (ET: BUET)]*
- **Given a database schema and worker table with fully code: Now writes SQL Query from the following questions.** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 975 (ET: BUET)]*
- **(b) SQL Query: commission greater than 10%** *[National University Assistant Programmer 2020 compact it 976 (ET: DU)]*
- **(c) Remove duplicate data from table** *[National University Assistant Programmer 2020 compact it 976 (ET: DU)]*
- **What is the full meaning of SQL? List of the aggregate function. Write SQL Query of a table and its output.** *[Combined 4 Banks Assistant Programmer 2020 compact it 1002-1003 (ET: DU)]*
- **Query to find out even number from given table.** *[RAKUB Assistant Database Administrator 2020 compact it 1014 (ET: E-Zone)]*
- **How to copy from Parent table to Child Table with 1 column dividing into 3 different columns?** *[RAKUB Assistant Database Administrator 2020 compact it 1014-1015 (ET: E-Zone)]*
- **Design and Queries from HR schema. (i) Display details of jobs where the minimum salary is greater than 10000. (ii) Display the first name and join date of the employees who joined between 2002 and 2005. (iii) Display first name and join date of the employees who is either IT Programmer or Sales Man. (iv) Display first name, salary, commission pct, and hire date for employees with salary less than 10000. (v) Display job Title, the difference between minimum and maximum salaries for jobs with max salary in the range 10000 to 20000. (vi) Display first name, salary, and round the salary to thousands. (vii) Display employees where the first name or last name starts with S. (viii) Display details of the employees where commission percentage is null and salary in the range 5000 to 10000 and department is 30. (ix) Display first name and date of first salary of the employees. (x) Display first name and last name after converting the first letter of each name to upper case and the rest to lower case.** *[RAKUB Assistant Database Administrator 2020 compact it 1016-1017 (ET: E-Zone)]*
- **Query for retrieving UNCOMMON Name from Name column of two given tables.** *[RAKUB Assistant Database Administrator 2020 compact it 1017 (ET: E-Zone)]*
- **Employee টেবিল থেকে যেসকল Employee এর Salary 25000 থেকে 50000 এর মধ্যে এবং Designation হচ্ছে officer এবং City হচ্ছে Dhaka তাদের দেখার জন্য SQL টেবিল দেখান।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1042 (ET: DPI)]*
- **Design a database of student with the gpa of a university. Find the top 10% gpa holder from the different department of the university.** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1055 (ET: AUST)]*
- **(খ) SQL ব্যবহার করে Student নামে একটি টেবিল তৈরি করুন। টেবিলে Std-id, Std-name, Std-address এবং GPA নামে চারটি field থাকবে। Student টেবিল হতে যে সকল ছাত্রের ফলাফল GPA-5 তাদের সকল রেকর্ড দেখানোর জন্য SQL Query লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1097 (ET: N/A)]*
- **There is a student table: Student (s_id, name, gender, age, phone, department, cgpa) find a query to get each department maximum CGPA of student. Which student gets highest cgpa in maximum of each department?** *[DESCO Assistant Engineer (CSE) 2019 compact it 1118 (ET: BUET)]*
- **Given two tables are employee (id, name, salary, dept_id) and department (dept_id, dept_name), write SQL to find MAX salary and average salay of specific department.** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1121 (ET: BUET)]*
- **একটি Branch Employee Table; Employee (ID, name, salary); এখন নতুন sub branch তৈরি করার যুক্তিক command লিখুন যার branch name একই হবে এবং Employee এর min ও avg salary বের করুন।** *[NPCBL Junior Technical Engineer 2019 compact it 1148 (ET: BUET)]*
- **Write an SQL Query for 2nd highest score for the table T.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1152 (ET: KUET)]*
- **Write the SQL from employee table where average salary of all employee is greater than the salary of each department. Employee (emp_Id, emp_name, salary, city, dept_name).** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1161 (ET: BUET)]*
- **Write a query to select top 10% row from grade table.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162 (ET: N/A)]*
- **Three table are given: Customer (cust_id, Name, Address, Sales_id), Order (Order_id, cust_id, Date, sales_id), Salesman (Sales_id, commission)** *[Palli Sanchay Bank Assistant Database Administrator 2018 compact it 1170 (ET: N/A)]*
- **Suppose you've two table (Employee, Department) in a Database and Employee table three cell (emp_name, dept_id, salary) also Department table two cell (dept_id, dept_name), now update the salary 10% increase value from Department table. Give the appropriate example.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1175 (ET: N/A)]*
- **What is the SQL query for showing only the duplicate lists in student (id, name, gpa) table?** *[Agrani Bank Ltd. Officer (ICT) 2017 compact it 1223 (ET: N/A)]*
- **Given a database table with some column** *[BTCL Assistant Manager (Technical) 2017 compact it 1256 (ET: N/A)]*
- **Probably a SQL query** *[BTCL Assistant Manager (Technical) 2017 compact it 1256 (ET: N/A)]*
- **Write a SQL query to get second highest salary from Employee table.** *[BCC Assistant Programmer 2017 compact it 1257 (ET: N/A)]*
- **Which modifier should be used to remove duplicate rows in SQL query?** *[DESCO Assistant Engineer (CSE) 2016 compact it 1266 (ET: N/A)]*
- **(b) Consider the following database schema** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 74]]*
- **SQL to find duplicate names from employee Table.** *[Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15 [bitbox it book 91]]*
- **Given a table Sales (sales_id, salesman, region, sales_amount, sales_date), Write an SQL query to: Display sales_id, region, and MAX(sales_amount), Where the average sales_amount > 50000 and each region has at least 5 sales.** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 226]]*
- **Write an SQL query to get duplicate names from the employee table.** *[Bangladesh Computer Council (BCC) Post: AP/TW Mark: 4*10=40; Date: 18 Oct 2025 [bitbox it book 242]]*
- **Consider the following schema:** *[North-West Power Generation Company Limited Assistant Manager (ICT); Date: 24 Feburary, 2024 Exam taker: BUET; GK:60, Written:40 [bitbox it book 371-372]]*
- **Answer the following Questions** *[National Skills Development Authority – NSDA Post: Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:90 GK:60, T:30 [bitbox it book 376]]*
- **There are Given 4 tables, Customer, Products, Order, Order Details of Ecommerce company. From the relation find out the following queries.** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5*8=40 [bitbox it book 387]]*

---

## SQL Commands: DDL, DML, DCL, TCL, Views & Data Types

### What is SQL?
- **SQL = Structured Query Language.** It is the standard language to create, read, change and control data in a **relational** database (MySQL, Oracle, SQL Server, PostgreSQL).
- SQL is **declarative / non-procedural**: you say **what** you want, not **how** to get it. The DBMS optimizer decides the "how".
- SQL is **not case-sensitive** for keywords (`select` = `SELECT`), but string data may be.
- Statements end with `;`.
- **CRUD** = **Create, Read, Update, Delete** — the four basic data operations. In SQL: **INSERT, SELECT, UPDATE, DELETE**. Every application (bank, shop, hospital) is built on CRUD.

### Five SQL command families
| Family | Full name | Job | Commands |
|---|---|---|---|
| **DDL** | Data Definition Language | Define/change database **structure** | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` |
| **DQL** | Data Query Language | Read data | `SELECT` (the only DQL command) |
| **DML** | Data Manipulation Language | Change the **data** inside tables | `INSERT`, `UPDATE`, `DELETE` |
| **DCL** | Data Control Language | Manage **permissions** | `GRANT`, `REVOKE` |
| **TCL** | Transaction Control Language | Manage **transactions** | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |

![SQL commands classification diagram showing the categories DDL, DML, DCL, TCL and DQL with the statements that belong to each](../images/sql-command-types.webp)

*Five families, and the trick is matching each command to the right one. **DDL (Data Definition Language)** defines **structure**: CREATE, ALTER, DROP, TRUNCATE, RENAME — these are **auto-committed**, so you cannot roll them back. **DML (Data Manipulation Language)** changes **data**: INSERT, UPDATE, DELETE. **DQL (Data Query Language)** is just SELECT. **DCL (Data Control Language)** handles **permissions**: GRANT, REVOKE. **TCL (Transaction Control Language)** handles **transactions**: COMMIT, ROLLBACK, SAVEPOINT. Two exam favourites live here: **DELETE is DML and can be rolled back, while TRUNCATE is DDL and cannot**; and **DROP removes the table itself, TRUNCATE empties it but keeps the structure**. (Diagram: GeeksforGeeks, "SQL DDL, DML, DCL and TCL Commands".)*
- GfG also lists `COMMENT` as DDL, `MERGE` as DML, and `BEGIN TRANSACTION` as TCL.
- Many textbooks put `SELECT` under **DML** (no separate DQL). If an MCQ has no DQL option, choose DML for SELECT.

### DDL commands
- `CREATE TABLE Employee (id INT PRIMARY KEY, name VARCHAR(50));` — makes a new table.
- `ALTER TABLE Employee ADD COLUMN email VARCHAR(50);` — changes an existing table's structure.
- `DROP TABLE Employee;` — deletes the **table and its structure** completely.
- `TRUNCATE TABLE Employee;` — removes **all rows** but **keeps the table structure** (faster than `DELETE`, cannot be filtered with `WHERE`).
- **DROP vs TRUNCATE vs DELETE**: `DROP` removes the table itself; `TRUNCATE` empties the table but keeps its structure; `DELETE` (a DML command) removes rows one at a time and **can** use `WHERE`.
- DDL statements are **auto-committed** in Oracle/MySQL — they cannot be rolled back (*not from GfG*).

#### More ALTER / RENAME examples
```sql
ALTER TABLE Employee ADD salary DECIMAL(10,2);           -- add column
ALTER TABLE Employee MODIFY name VARCHAR(100);           -- change type (MySQL/Oracle)
ALTER TABLE Employee DROP COLUMN email;                  -- remove column
ALTER TABLE Employee ADD CONSTRAINT chk_sal CHECK (salary > 0);  -- add a domain rule
ALTER TABLE Employee RENAME TO Staff;                    -- rename table
RENAME TABLE Staff TO Employee;                          -- MySQL style
COMMENT ON TABLE Employee IS 'All staff';                -- Oracle/PostgreSQL
```

#### DELETE vs TRUNCATE vs DROP
| | DELETE | TRUNCATE | DROP |
|---|---|---|---|
| Family | DML | DDL | DDL |
| Removes | Chosen rows (`WHERE`) or all rows | All rows | Table structure + data + indexes |
| `WHERE` allowed | Yes | No | No |
| Structure kept | Yes | Yes | **No** |
| Rollback | Yes (before COMMIT) | Usually no | No (Oracle: recycle bin / FLASHBACK) |
| Speed | Slow (row by row, logged) | Fast | Fast |
| Triggers fire | Yes | No | No |
- "Remove all rows but keep structure" → `TRUNCATE`. "Remove a relational table" → `DROP TABLE`. "Delete only the structure" → `DROP TABLE` (it removes structure and data together; to keep structure and remove data use TRUNCATE).
- `DELETE FROM t` vs `DROP TABLE t`: the first empties rows but the table still exists (`SELECT * FROM t` returns 0 rows); after the second, `SELECT * FROM t` gives "table does not exist".

### DML commands
- `INSERT INTO Employee (id, name) VALUES (1, 'Karim');`
- `UPDATE Employee SET salary = 50000 WHERE id = 1;`
- `DELETE FROM Employee WHERE id = 1;`

#### Worked example 1 — CREATE, INSERT, SELECT (most common written question)
```sql
CREATE TABLE student_info (
    std_id        INT          PRIMARY KEY,
    name          VARCHAR(50)  NOT NULL,
    department    VARCHAR(20),
    phone_number  VARCHAR(15)  UNIQUE
);

INSERT INTO student_info VALUES (1, 'Rahim', 'CSE', '01711000001');
INSERT INTO student_info (std_id, name, department, phone_number)
VALUES (2, 'Karima', 'EEE', '01811000002');

SELECT name FROM student_info WHERE department = 'CSE';
```
- Line 1–6: table with a primary key, a NOT NULL and a UNIQUE column.
- First INSERT gives values for all columns in order; second names the columns (safer).
- Output of SELECT: `Rahim`.
- Insert several rows at once (MySQL/PostgreSQL): `INSERT INTO t VALUES (1,'A'),(2,'B'),(3,'C');`

#### Worked example 2 — Emp table + department-wise salary
```sql
CREATE TABLE Emp (id INT PRIMARY KEY, name VARCHAR(50), designation VARCHAR(30),
                  dept_name VARCHAR(30), salary DECIMAL(10,2));
INSERT INTO Emp VALUES (1,'Rafi','Officer','IT',40000),(2,'Mina','Manager','IT',60000),
                       (3,'Joy','Officer','HR',30000);
SELECT dept_name, SUM(salary) AS total_salary FROM Emp GROUP BY dept_name;
-- IT 100000 | HR 30000
UPDATE Emp SET name = 'Mr.X' WHERE id = 2;     -- update one row
```

### DCL commands
- `GRANT SELECT, UPDATE ON Employee TO user_name;` — gives permission.
- `REVOKE UPDATE ON Employee FROM user_name;` — takes permission away.
- Revoke everything: `REVOKE ALL PRIVILEGES ON Employee FROM user_name;`
- `GRANT … WITH GRANT OPTION` lets the receiver pass the privilege on to others.
- Privileges: `SELECT, INSERT, UPDATE, DELETE, REFERENCES, ALL`.

### TCL commands
- `COMMIT;` saves all changes made since the last commit **permanently**.
- `ROLLBACK;` undoes all changes since the last commit.
- `SAVEPOINT sp1;` marks a point to which a **partial** rollback can later return, without undoing the whole transaction.
```sql
BEGIN TRANSACTION;
UPDATE Account SET bal = bal - 500 WHERE id = 1;
SAVEPOINT after_debit;
UPDATE Account SET bal = bal + 500 WHERE id = 2;
ROLLBACK TO after_debit;   -- undo only the credit
COMMIT;                    -- debit is now permanent
```

### DDL vs DML vs DCL
| | DDL | DML | DCL |
|---|---|---|---|
| Works on | Schema / structure | Rows (data) | Permissions |
| Commands | CREATE, ALTER, DROP, TRUNCATE, RENAME | INSERT, UPDATE, DELETE (SELECT) | GRANT, REVOKE |
| `WHERE` used? | No | Yes | No |
| Rollback | No (auto-commit) | Yes | No (mostly) |
| Who uses | DBA / designer | Users / programs | DBA / security admin |
| Example | `CREATE TABLE t(...)` | `UPDATE t SET ...` | `GRANT SELECT ON t TO u` |

### Constraints
- A **constraint** is a rule on a column/table that stops wrong data from entering — it keeps **accuracy, consistency, integrity**.
- Six common constraints (GfG): **NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, DEFAULT**.

| Constraint | Rule | Example |
|---|---|---|
| NOT NULL | Value required | `name VARCHAR(50) NOT NULL` |
| UNIQUE | No duplicates | `email VARCHAR(80) UNIQUE` |
| PRIMARY KEY | Unique + not null | `id INT PRIMARY KEY` |
| FOREIGN KEY | Must match parent key | `FOREIGN KEY (dept_id) REFERENCES Dept(dept_id)` |
| CHECK | Condition must be true | `CHECK (age >= 18)` |
| DEFAULT | Value when none given | `city VARCHAR(20) DEFAULT 'Dhaka'` |

**Column-level vs table-level constraint**

| Column-level | Table-level |
|---|---|
| Written right after the column definition | Written after all columns, as a separate line |
| Applies to **one** column | Can cover **several** columns |
| `id INT PRIMARY KEY` | `PRIMARY KEY (stud_no, course_no)` |
| NOT NULL can **only** be column-level | Composite keys and multi-column CHECK must be table-level |

### Views
- A **view** is a **virtual table** built from a stored `SELECT` query — it does **not** store data itself; it re-runs the query each time it is used.
```sql
CREATE VIEW expensive_products AS
SELECT product_id, product_name, price FROM products WHERE price > 100;
```
- Uses: simplify a complex/repeated query, and **restrict** what columns or rows a user is allowed to see (security).
- A view built from **only one table** can usually be updated (`INSERT`/`UPDATE` through it); a view joining **multiple tables** usually cannot.
- A view **is visible to users** and behaves like a table in queries, but it belongs to the **external level**, not the logical (conceptual) model.

#### Create, use, update and drop a view
```sql
-- create (GfG join example)
CREATE VIEW emp_dept AS
SELECT e.emp_id, e.name, d.dept_name
FROM Employee e INNER JOIN Department d ON e.dept_id = d.dept_id;

SELECT * FROM emp_dept WHERE dept_name = 'IT';   -- use like a table

-- change the definition
CREATE OR REPLACE VIEW emp_dept AS
SELECT e.emp_id, e.name, e.salary, d.dept_name
FROM Employee e JOIN Department d ON e.dept_id = d.dept_id;

-- update data through a single-table view
CREATE VIEW it_emp AS SELECT emp_id, name, salary FROM Employee WHERE dept_id = 10
WITH CHECK OPTION;          -- rows changed through the view must still satisfy WHERE
UPDATE it_emp SET salary = salary * 1.1 WHERE emp_id = 5;

ALTER VIEW it_emp COMPILE;  -- Oracle: recompile a view
DROP VIEW emp_dept;         -- remove the view (base tables untouched)
```
(`CREATE OR REPLACE`, `WITH CHECK OPTION`, `ALTER VIEW … COMPILE`, `DROP VIEW` details are *not from GfG*.)

#### Worked example 3 — view of employees with max, min or average salary
```sql
CREATE VIEW salary_extremes AS
SELECT * FROM Employee
WHERE salary = (SELECT MAX(salary) FROM Employee)
   OR salary = (SELECT MIN(salary) FROM Employee)
   OR salary = (SELECT AVG(salary) FROM Employee);
```

### Common data types
| Type | Stores |
|---|---|
| `INT` | Whole numbers |
| `CHAR(n)` | Fixed-length text, padded with spaces |
| `VARCHAR(n)` | Variable-length text, up to `n` characters |
| `DATE` / `DATETIME` | Calendar date / date+time |
| `DECIMAL`/`FLOAT` | Numbers with decimals |
- **CHAR vs VARCHAR**: `CHAR(10)` always uses 10 characters of storage (padding short values with spaces); `VARCHAR(10)` uses only as much space as the actual text needs (plus a little overhead) — `VARCHAR` is normally better for text of varying length.
- The **domain** of a column is the set of legal values it may hold (e.g. `Age INT CHECK (Age > 0)`); `ALTER TABLE` can add such constraints later.

| | CHAR(n) | VARCHAR(n) |
|---|---|---|
| Length | Fixed | Variable |
| Storage for 'Hi' in (10) | 10 bytes | 2 bytes + 1–2 length bytes |
| Padding | Right-padded with spaces | No padding |
| Speed | Slightly faster for fixed data | Saves space |
| Best for | Codes: gender 'M', country 'BD', NID of fixed length | Names, emails, addresses |
| Max (MySQL) | 255 | 65,535 bytes (row limit) |
- Other valid SQL types: `CHARACTER`, `NUMERIC`, `FLOAT`, `REAL`, `SMALLINT`, `BIGINT`, `BOOLEAN`, `TEXT`, `BLOB`, `TIMESTAMP`, `TIME`.
- Oracle uses `VARCHAR2` (max 4000 bytes, or 32767 with extended size) and `NUMBER(p,s)` (*not from GfG*).

#### Worked example 4 — choose data types (STUDENT table)
```sql
CREATE TABLE STUDENT (
    roll_number    INT           PRIMARY KEY,   -- unique, never NULL, short number
    name           VARCHAR(100)  NOT NULL,      -- names vary in length
    department     VARCHAR(30),
    email          VARCHAR(100)  UNIQUE,        -- unique but may change
    admission_date DATE
);
```
- **Roll Number is the primary key** — it is unique for each student, never empty, short and stable. Email is unique too but can change or be missing, so it is better as a UNIQUE (alternate) key.

#### Worked example 5 — domain with ALTER TABLE
- **Domain** = set of allowed values of an attribute. Example: domain of `cgpa` = real numbers 0.00–4.00.
```sql
ALTER TABLE Student ADD CONSTRAINT chk_cgpa CHECK (cgpa BETWEEN 0 AND 4);
-- standard SQL also has: CREATE DOMAIN cgpa_dom AS DECIMAL(3,2) CHECK (VALUE BETWEEN 0 AND 4);
```

### Relational algebra for the power company question (written)
- (i) Customers with yearly bill > 5000: π name (σ yearly_bill > 5000 (Customer ⋈ Customer_usage_profile ⋈ Powerplant)), where yearly_bill = monthly_demand × unit_price summed over 12 months (aggregation γ).
- (ii) Nuclear in December with bill < 500: π name (σ type='nuclear' ∧ month_name='December' ∧ monthly_demand × unit_price < 500 (Customer ⋈ Customer_usage_profile ⋈ Powerplant)).

### Common exam traps & quick MCQ facts
- DDL: CREATE, ALTER, DROP, TRUNCATE, RENAME, COMMENT. **UPDATE and SELECT are not DDL.**
- DML: INSERT, UPDATE, DELETE (MERGE). DQL: SELECT. DCL: **GRANT, REVOKE**. TCL: COMMIT, ROLLBACK, SAVEPOINT.
- `CREATE TABLE employee (name VARCHAR, id INTEGER)` is a **DDL** statement.
- Create database structure → **DDL**.
- Remove a table → `DROP TABLE`; remove all rows, keep structure → `TRUNCATE`.
- DELETE can be rolled back; TRUNCATE/DROP generally cannot.
- Recompile a view → `ALTER VIEW` (Oracle `ALTER VIEW v COMPILE`).
- A view is a **virtual table**, visible to users, updatable in simple cases, not part of the logical model.
- Max VARCHAR length in MySQL ≈ **65,535** bytes.
- CHAR is fixed length, VARCHAR is variable length.
- NOT NULL can only be declared at column level.
- CRUD = Create, Read, Update, Delete.

### How to answer the previous questions
- **Which is DML / DDL / DCL; which is not DDL; create structure** → family table; UPDATE/SELECT are not DDL; GRANT is DCL.
- **Examples of DDL, DML, DCL / differences** → family table + DDL vs DML vs DCL table + one SQL line each.
- **What is SQL; CRUD** → "What is SQL?" section.
- **Remove table / delete only structure / remove all rows keeping structure / delete from vs drop table** → DELETE vs TRUNCATE vs DROP table.
- **Create table + insert rows + select (student_info, Employee, Customer with PK)** → Worked examples 1, 2, 4.
- **Revoke permissions** → `REVOKE privilege ON table FROM user;`
- **View: what, uses, create/update/drop, view with max/min/avg** → Views section + worked example 3.
- **Recompile view / correct option about view** → ALTER VIEW; view is virtual, not part of the logical model.
- **CHAR vs VARCHAR / max varchar / valid SQL type** → CHAR vs VARCHAR table; 65535; all of CHARACTER, NUMERIC, FLOAT.
- **Domain + ALTER TABLE** → worked example 5.
- **Constraints, why, column vs table level** → constraints section.
- **Choose data types + PK justification** → worked example 4.
- **Find duplicate data** → `GROUP BY col HAVING COUNT(*) > 1` (see SELECT topic).
- **Relational algebra for power company queries** → selection σ, projection π and join ⋈ expressions above.

*Source (GfG): SQL Commands: DDL, DQL, DML, DCL and TCL With Examples, SQL CREATE VIEW Statement — https://www.geeksforgeeks.org/sql/sql-ddl-dql-dml-dcl-tcl-commands/ , https://www.geeksforgeeks.org/sql/sql-create-view-statement/ , https://www.geeksforgeeks.org/sql/sql-constraints/ , https://www.geeksforgeeks.org/sql/difference-between-primary-key-and-unique-key/*

**Previous MCQ questions:**
- **Which of the following is a DML (Data Manipulation Language) command?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*
- **Which of the following is a command of Data Definition Language (DDL)?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)]*
- **Which statements are used to create the database structure?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **Which of the following is not a DDL statement?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **CREATE TABLE employee (name VARCHAR, id INTEGER). What type of statement is this?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*
- **To remove a relational table from SQL database, we use ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*
- **Which of the following command is a type of Data Definition language command?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*
- **Which of the following is not a DDL command?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*
- **Which one is the Data Control Language (DCL) in SQL?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
- **We can create a “View” of a relation using the “create view_name” command in SQL analyze the following information about view and find which option is correct-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
- **What is the maximum length of the “varchar” in the database?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
- **In SQL, the ________ command is used to recompile a view.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*
- **In SQL, the ________ command is used to recompile a view.** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **In SQL, which command is used to remove all rows from a table but keep its structure?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Which of the following is a valid SQL type?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*

**Previous Written questions:**
- **Write SQL Query For create, insert of a table Emp (id, name, designation, Dept_name, Salary). Write SQL Query that show department wise salary of Employee.** *[BKSP Assistant Programmer 13.07.2024 compact it 1459 (ET: N/A)]*
- **Consider the employee tables: Create a SQL view that shows the details of Employee information who have the salary equivalent to the maximum, minimum and average salary of employee.** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 473 (ET: N/A)]*
- **(গ) ডাটাবেস সিস্টেমে view কী? এটি কী কী কাজে লাগে?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 627 (ET: N/A)]*
- **Consider the Electrical Powr company database which has the following tables: Powerplant(Powerplant_ID, location, type, capacity.unit_price) Customer(Customer_ID, name, address, DoB, monthly_demand) Customer_usage_profile(ID, month_name, Customer_ID, Powrplant_ID) The powerplant relation has attributes powerplan_ID, loation, Type{Thrmal power, hydro power, nuclear power, nuclear power, capacity, and unit_price of power generated by the powerplant. The customer relation has attributes Customer_ID, name, address, date of birth(DoB) and monthly_demand of electrical power. The customer_usesge_profile relation stores the user profile of a customer. A customer more usage hydropower during the rainy season and thermal or nuclear power during the dry season. Write the relational algebra expressions for the following queries: (i) List the customers with a yearly bill of more than taka 5,000. (ii) List the customers who uses nuclear power during December and has a monthly bill less then 500 in December.** *[BPDB Assistant Engineer (CSE) 2021 compact it 818 (ET: BUET)]*
- **What do you understand by database view? Write a simple example to create, update and drop a view.** *[Financial Reporting Council Bangladesh Assistant Programmer; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 401]]*
- **Example Query of DDL, DML, DCL.** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*
- **What is SQL?** *[BBA Assistant Programmer 12.07.2025 compact it 1433 (ET: BUET)]*
- **ডাটাবেজ এ টেবিলের শুধু গঠন ডিলিট করার SQL কমান্ড কি?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **(খ) SQL এ DDL এবং DML এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 627 (ET: N/A)], [17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 611 (ET: N/A)]*
- **SQL query to insert data into table. (A table was given with 3 row)** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 657 (ET: N/A)]*
- **How can you Revoke permissions from a database table? Give SQL command for it.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 666 (ET: N/A)]*
- **What is DDL and DML?** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*
- **(i) নিচের Table টি তৈরি করার SQL কমান্ড লিখুন। student_info (std_id, name, department, phone_number) (a) Table তে ২টি record (insert) প্রবেশ করার SQL কমান্ড লিখুন। (b) Table টি থেকে CSE বিভাগের ছাত্র/ছাত্রীদের নামের তালিকা বের করার SQL command লিখুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 785 (ET: N/A)]*
- **Write the create table command for the ‘Employee’ table with the following column: Emp_ID, Emp_Name, Date_of_Birth.** *[BCC CA Monitoring System Project 2021 compact it 829 (ET: N/A)]*
- **৪. ডাটাবেইজে টেবিল ডিলেট করার কমান্ড লিখ?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **ডাটাবেইজ ম্যানেজমেন্ট সিস্টেমের মধ্যে CRUD এর কাজ কি?** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 947 (ET: BUET)]*
- **Main components of SQL are DDL (Data definition Language), DML (Data Manipulation Language) and DCL (Data Control Language). Give some examples of DDL, DML and DCL commands.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 988-989 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **How to find duplicate data in database? Explain DDL and DML.** *[RAKUB Assistant Database Administrator 2020 compact it 1017-1018 (ET: E-Zone)]*
- **(a) How can you revoke permissions from a database table? Give SQL command for it.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1136-1138 (ET: N/A)]*
- **(c) Differentiate between “delete from” and “drop table” SQL statement.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1136-1138 (ET: N/A)]*
- **Write an SQL query to insert a tuple in the table: Employee (ID, Name, Designation, and Salary).** *[NESCO Assistant Manager (MIS & ICT) 2018 compact it 1177 (ET: N/A)]*
- **Construct a database table “Customer”, Where CustomerID is primary key of the table.** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1211 (ET: N/A)]*
- **What are the difference among DDL, DML and DCL?** *[NWPGCL Assistant Engineer (CSE) 2018 compact it 1213 (ET: N/A)]*
- **What is constraints? Why use constraint? Difference between table level Cosntraint and column level Cosntraint.** *[RAKUB Assistant Database Administrator 2020 compact it 1015 (ET: E-Zone)]*
- **An institute wants to create a database table named STUDENT to store student information. The table should include the columns Roll Number, Name, Department, Email, and Admission Date. Specify the most appropriate SQL data type for each column and identify which column should be defined as the Primary Key, giving a brief justification for your choice.** *[Officer (IT) 31 Jul 2026 bscs 03 (ET: N/A)]*
- **(c) Describe the difference between CHAR and VARCHAR data type.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 795 (ET: N/A)]*
- **What is the domain in a relational database? Explain with an example. Show how you would use Alter table SQL command to add a domain on a database table.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 916 (ET: N/A)]*

---

## SQL Joins (Inner, Outer, Self, Natural)

### Why joins exist
- A **join** combines rows from **two or more tables** using a related column (usually a foreign key matching a primary key), so data split across tables can be queried together.
- **Why needed:** normalization splits data (students in one table, courses in another) to avoid redundancy. A join puts the pieces back together **only when you read** the data.
- **Analogy:** two class lists — one with roll and name, one with roll and subject. To know "which name takes which subject", you match the roll numbers on both lists. That matching is a join.
- "A data manipulation command that combines the records from one or more tables" = **JOIN**.

![Venn diagram for INNER JOIN with only the overlapping middle region shaded](../images/sql-join-inner.webp)

![Venn diagram for LEFT JOIN with the whole left circle and the overlap shaded](../images/sql-join-left.webp)

![Venn diagram for RIGHT JOIN with the whole right circle and the overlap shaded](../images/sql-join-right.webp)

![Venn diagram for FULL JOIN with both circles entirely shaded](../images/sql-join-full.webp)

*The shaded area is exactly the rows you get back. **INNER JOIN** — only rows that match in **both** tables; an employee with no department disappears. **LEFT JOIN** — every row of the **left** table, plus matches from the right, with **NULLs** where there is no match; this is how you find "employees with no department". **RIGHT JOIN** — the mirror image. **FULL OUTER JOIN** — everything from both sides, NULL-padded wherever a match is missing. Two more to know: a **CROSS JOIN** has no condition at all and returns the **Cartesian product** (m x n rows), and a **SELF JOIN** joins a table to itself, which is how you link an employee to their manager in the same table. (Diagrams: GeeksforGeeks, "SQL JOIN - Inner, Left, Right and Full Joins".)*

### Sample tables used below
**Student**

| roll_no | name | age |
|---|---|---|
| 1 | Rahim | 20 |
| 2 | Karim | 21 |
| 3 | Sumi | 20 |
| 4 | Nila | 22 |

**StudentCourse**

| course_id | roll_no |
|---|---|
| C1 | 1 |
| C2 | 2 |
| C1 | 2 |
| C3 | 5 |
- Roll 3 and 4 have no course; roll 5 in StudentCourse has no student row.

### Types of joins
| Join | Returns |
|---|---|
| **INNER JOIN** | Only rows with a match in **both** tables (`JOIN` alone means `INNER JOIN`) |
| **LEFT (OUTER) JOIN** | All rows from the **left** table, plus matches from the right; unmatched right columns become `NULL` |
| **RIGHT (OUTER) JOIN** | All rows from the **right** table, plus matches from the left; unmatched left columns become `NULL` |
| **FULL (OUTER) JOIN** | All rows from **both** tables; unmatched side filled with `NULL` (MySQL has no native `FULL JOIN` — simulate with `LEFT JOIN UNION RIGHT JOIN`) |
| **NATURAL JOIN** | Auto-joins on columns with the **same name and type** in both tables; common column shown once |
| **SELF JOIN** | A table joined with **itself**, using two aliases, to compare its own rows |
| **CROSS JOIN** | Every row of one table paired with every row of the other (Cartesian product) — no matching condition |
| **Equi join / theta join** | Join with `=` condition / with any comparison (`<`, `>`, `<>`) |

### Each join, with output
#### 1. INNER JOIN
```sql
SELECT s.name, sc.course_id
FROM Student s
INNER JOIN StudentCourse sc ON s.roll_no = sc.roll_no;
```
| name | course_id |
|---|---|
| Rahim | C1 |
| Karim | C2 |
| Karim | C1 |
- **3 rows** — only rolls present in both tables (1 and 2; Karim twice because he has 2 courses).

#### 2. LEFT OUTER JOIN
```sql
SELECT s.name, sc.course_id
FROM Student s
LEFT JOIN StudentCourse sc ON s.roll_no = sc.roll_no;
```
| name | course_id |
|---|---|
| Rahim | C1 |
| Karim | C2 |
| Karim | C1 |
| Sumi | NULL |
| Nila | NULL |
- **5 rows** — every student; Sumi and Nila padded with NULL.

#### 3. RIGHT OUTER JOIN
Same query with `RIGHT JOIN` → the 3 matched rows + `(NULL, C3)` for roll 5 → **4 rows**.

#### 4. FULL OUTER JOIN
Matched 3 + left-only 2 (Sumi, Nila) + right-only 1 (C3) → **6 rows**.
```sql
-- MySQL workaround
SELECT s.name, sc.course_id FROM Student s LEFT JOIN StudentCourse sc ON s.roll_no = sc.roll_no
UNION
SELECT s.name, sc.course_id FROM Student s RIGHT JOIN StudentCourse sc ON s.roll_no = sc.roll_no;
```

#### 5. NATURAL JOIN
```sql
SELECT name, course_id, age FROM Student NATURAL JOIN StudentCourse;
```
- Joins automatically on `roll_no` (the only same-named column) → same 3 rows as inner join, but `roll_no` appears **once**.
- In relational algebra: natural join = **Cartesian product → selection (equal common columns) → projection (remove duplicate column)**.

#### 6. CROSS JOIN
`SELECT * FROM Student CROSS JOIN StudentCourse;` → 4 × 4 = **16 rows**.

#### 7. SELF JOIN
```sql
SELECT e.employee_name AS employee, m.employee_name AS manager
FROM Employees e
JOIN Employees m ON e.manager_id = m.employee_id;
```
This finds each employee's manager **from within the same table**, by treating it as two separate copies (`e` and `m`) via aliases. GfG: a self join is **not a new join type** — it is any join of a table with itself using aliases.

| employee_id | employee_name | manager_id |
|---|---|---|
| 1 | Zaman | NULL |
| 2 | Lima | 1 |
| 3 | Rony | 1 |
Output: (Lima, Zaman), (Rony, Zaman). Use `LEFT JOIN` to also show Zaman with a NULL manager.
- Uses: hierarchies (org chart, category–subcategory), comparing rows of the same table, finding duplicates.

### Row-count summary for the example
| Join | Rows |
|---|---|
| Inner | 3 |
| Left outer | 5 |
| Right outer | 4 |
| Full outer | 6 |
| Cross | 16 |

### Inner join vs outer join
| Aspect | Inner join | Outer join |
|---|---|---|
| Returns | Matching rows only | Matching + unmatched rows (NULL-padded) |
| Types | One | Three (left, right, full) |
| Data loss risk | High (non-matches dropped) | Low |
| Speed | Faster | Slower on large data |

### Natural join vs inner join
| Natural join | Inner join |
|---|---|
| Condition chosen automatically (same column name + type) | Condition written explicitly in `ON` |
| Common column appears once | Common column appears twice (`s.roll_no`, `sc.roll_no`) |
| Risky if unrelated columns share a name | Full control |

### Syntax
```sql
SELECT e.name, d.dept_name
FROM Employee e
INNER JOIN Department d ON e.dept_id = d.dept_id;

-- older (implicit) syntax, same result
SELECT e.name, d.dept_name
FROM Employee e, Department d
WHERE e.dept_id = d.dept_id;
```

### When to use which join
- Want **only matching rows**? → `INNER JOIN`.
- Want everything from one side even without a match (e.g. "list all employees, even ones with no assigned department")? → `LEFT JOIN` (or `RIGHT JOIN`, same idea reversed).
- Want **all records from both** sides including non-matching → `FULL OUTER JOIN`.
- Want a table compared with **itself** (employee–manager, category–subcategory)? → `SELF JOIN`.
- **"No match between two tables"**, i.e. rows that exist on one side only → an **outer join** filtered with `WHERE other_table.key IS NULL`:
```sql
SELECT s.name FROM Student s
LEFT JOIN StudentCourse sc ON s.roll_no = sc.roll_no
WHERE sc.roll_no IS NULL;          -- Sumi, Nila
```

### Relationship cardinality (asked together with joins)
| Type | Meaning | Example | How tables are linked |
|---|---|---|---|
| One-to-one (1:1) | One row ↔ one row | Person ↔ Passport | FK with UNIQUE constraint |
| **One-to-many (1:N)** | One row in A ↔ many rows in B | Department → Employees | FK on the "many" side |
| **Many-to-many (M:N)** | Many ↔ many | Students ↔ Courses | A third **junction table** (StudentCourse) with two FKs |
- StudentCourse above is exactly the junction table of the Student–Course M:N relationship.

### Common exam traps & quick MCQ facts
- `JOIN` with no keyword = **INNER JOIN**.
- Table joined with itself = **self join** (needs aliases).
- Join that keeps rows without matching values = **outer join** (left/right/full).
- Natural join = Cartesian product + selection + projection; common column once.
- Cross join rows = m × n.
- MySQL lacks FULL OUTER JOIN → LEFT UNION RIGHT.
- Left join rows ≥ rows of the left table (if keys unique on the right, exactly equal).
- Unmatched columns in outer joins show **NULL**.
- M:N relationships need a junction (bridge) table.

### How to answer the previous questions
- **"Different types of join in SQL"** → types table + one-line example each.
- **"What is inner join? syntax and example" / "JOIN and INNER JOIN procedure"** → definition, syntax, Student example with output; procedure: take each left row, compare with each right row on the condition, keep matches.
- **"Left joining and inner joining"** → show both outputs side by side (3 vs 5 rows).
- **"Define left/right/full outer join, one-to-many, many-to-many"** → join outputs + cardinality table.
- **"Which join to include non-matching records / when no match between tables"** → outer join (full outer for both sides), `IS NULL` filter for only-unmatched rows.
- **MCQ "natural join is equal to"** → Cartesian product + selection + projection.
- **MCQ "table joined with itself"** → self join.

*Source (GfG): SQL Joins (Inner, Left, Right and Full Join), SQL Self Join, Inner Join vs Outer Join, Difference between Natural join and Inner Join — https://www.geeksforgeeks.org/sql/sql-join-set-1-inner-left-right-and-full-joins/ , https://www.geeksforgeeks.org/sql/sql-self-join/ , https://www.geeksforgeeks.org/dbms/inner-join-vs-outer-join/ , https://www.geeksforgeeks.org/sql/difference-between-natural-join-and-inner-join-in-sql/*

**Previous MCQ questions:**
- **The natural join is equal to:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **A data manipulation command that combines the records from one or more tables is called:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **A table joined with itself is called:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **What type of join in needed when you wish to include rows that do not have matching values?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
- **Which type of JOIN operation in SQL command is used to returns that do not have matching values?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*

**Previous Written questions:**
- **What are the different types of join in SQL?** *[DESCO Assistant Engineer 20.05.2023 compact it 580 (ET: DESCO)]*
- **Left joning and inner joining of a table.** *[BTCL Assistant Manager (Technical) 2023 compact it 594 (ET: BUET)]*
- **Which join is used for including not matching all records with output?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **What is inner join? Explain with syntax and example.** *[Bangladesh Television Assistant Programmer 2019 compact it 1065 (ET: N/A)]*
- **(b) Explain JOIN and INNER-JOIN procedure.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1143 (ET: N/A)]*
- **Define: (i) Left outer join (ii) Right outer join (iii) Full outer join (iv) One to many and (v) Many to many** *[Dutch Bangla Bank Ltd. Probationary Officer (Software) 2018 compact it 1199 (ET: N/A)]*
- **What join should use when there is no match between two tables?** *[DESCO Assistant Engineer (CSE) 2016 compact it 1266 (ET: N/A)]*

---

## RAID Architecture & Storage

**RAID (Redundant Array of Independent Disks)** combines several physical disks into one logical unit, to boost speed, add fault tolerance, or both. Data is spread across the disks instead of sitting on just one, so drives can work in parallel and, in most levels, survive a drive failure.

**Simple definition (GfG):** RAID is a technique that combines multiple hard drives or SSDs into a single system to improve **performance**, **data safety**, or both. (Older name: Redundant Array of **Inexpensive** Disks.)

**Analogy:** if one person copies a 300-page book, it takes long. If three people each copy 100 pages at the same time, it is 3× faster (**striping**). If two people each copy the whole book, you still have one copy if someone loses theirs (**mirroring**). If you keep a "checksum page" that can rebuild any lost page, you get safety with less extra paper (**parity**).

### Why RAID? (purpose)

- **Performance:** many disks read/write in parallel → higher throughput (MB/s, IOPS).
- **Fault tolerance / availability:** a failed disk does not stop the system; it can be replaced (often **hot-swapped**) and rebuilt.
- **Capacity:** many small disks appear as one big volume.
- **Server / data centre importance:** servers run 24×7; disk failures are common at scale; RAID keeps services (banking, email, databases) up while a disk is replaced.

### The three building blocks

| Technique | What happens | Gives |
|---|---|---|
| **Striping** | Data split into blocks (stripes) written across disks in parallel | Speed |
| **Mirroring** | Exact copy of data on another disk | Redundancy |
| **Parity** | XOR of data blocks stored so a lost block can be recomputed | Redundancy with less wasted space |

### The main RAID levels

| Level | Technique | Min. disks | Fault tolerance | Usable capacity | Notes |
|---|---|---|---|---|---|
| RAID 0 | Striping | 2 | None | 100% (N×B) | Fastest, but one failed disk loses everything |
| RAID 1 | Mirroring | 2 | 1 disk (per pair) | 50% | Exact duplicate on each disk |
| RAID 2 | Bit striping + Hamming code | 3+ | 1 disk | (N−p)×B | Rare in practice |
| RAID 3 | Byte striping + dedicated parity | 3+ | 1 disk | (N−1)×B | Good for large sequential transfers |
| RAID 4 | Block striping + dedicated parity | 3+ | 1 disk | (N−1)×B | Parity disk is a bottleneck |
| RAID 5 | Block striping + distributed parity | 3 | 1 disk | (N−1)×B | Most common; parity spread over all disks |
| RAID 6 | Block striping + double distributed parity | 4 | 2 disks | (N−2)×B | Extra safety margin |
| RAID 10 | Mirror + stripe | 4 | 1 per mirrored pair | 50% | Fastest with redundancy; costly |
| RAID 50 | Stripe over RAID-5 groups | 6 | 1 per group | N − (no. of groups) disks | Faster than one RAID 5 |
| RAID 60 | Stripe over RAID-6 groups | 8 | 2 per group | N − 2×(no. of groups) disks | Enterprise, very safe |

(N = number of disks, B = size of one disk.)

### How the key ones work

```
RAID 0 (Striping)        RAID 1 (Mirroring)        RAID 5 (Distributed parity)

Disk A: A1 A3 A5          Disk A: A1 A2 A3           Disk A: A1 A2 P3
Disk B: A2 A4 A6          Disk B: A1 A2 A3           Disk B: A4 P2 A5
                          (identical copies)         Disk C: P1 A3 A6
                                                      (parity rotates across disks)
```

- **RAID 0** splits data into blocks spread across all disks — highest speed and full capacity, but **zero redundancy**: one disk failure loses everything.
- **RAID 1** writes the same data to two (or more) disks — an exact mirror, so one disk can fail with no data loss, at the cost of half the raw capacity.
- **RAID 2** stripes at the **bit** level and uses **Hamming code** disks for error correction — complex, rarely used.
- **RAID 3** stripes at the **byte** level with **one dedicated parity disk** — good for big sequential files, poor for small random I/O.
- **RAID 4** stripes **blocks** with one dedicated parity disk — every write must update that one parity disk, so it becomes a **bottleneck**.
- **RAID 5** stripes data and calculates a **parity block (using XOR)** for each stripe, rotating which disk holds the parity so no single disk becomes a bottleneck. Any one lost disk can be rebuilt from the rest.
- **RAID 6** is RAID 5 with a *second* parity block, so it survives *two* simultaneous disk failures.
- **RAID 10** first mirrors pairs of disks (RAID 1), then stripes across those mirrored pairs (RAID 0) — very fast and safe, but half the capacity is lost to mirroring.

```
RAID 10 (1+0), 4 disks
          RAID 0 stripe
        /               \
   Mirror pair 1     Mirror pair 2
   D0: A1 A3         D2: A2 A4
   D1: A1 A3         D3: A2 A4
```

### Parity with XOR — worked example

XOR rule: 0⊕0 = 0, 1⊕1 = 0, 0⊕1 = 1. Parity P = D1 ⊕ D2 ⊕ D3.

```
D1 = 1010
D2 = 0110
D3 = 1100
P  = 1010 xor 0110 xor 1100 = 0000 xor ... step by step:
     1010 xor 0110 = 1100
     1100 xor 1100 = 0000   -> P = 0000

Disk 2 fails (D2 lost). Rebuild:
D2 = D1 xor D3 xor P = 1010 xor 1100 xor 0000 = 0110   (correct!)
```

GfG example: XOR(0,0,0,1) = 1; XOR(0,1,1,0) = 0.

### Worked capacity examples

1. **RAID 5 with 4 × 2 TB:** usable = (4 − 1) × 2 = **6 TB**; survives 1 failure.
2. **RAID 6 with 6 × 4 TB:** usable = (6 − 2) × 4 = **16 TB**; survives 2 failures.
3. **RAID 10 with 8 × 1 TB:** usable = 8/2 × 1 = **4 TB**.
4. **RAID 1 with 2 × 500 GB:** usable = **500 GB**.
5. **RAID 0 with 3 × 1 TB:** usable = **3 TB**, no protection.

**MRA question (highest capacity 500 GB, two system backups of 30 GB, RAID 1):** total data = 2 × 30 = 60 GB, which fits on one 500 GB disk. RAID 1 needs every block on **two** disks, so **2 storage devices of 500 GB** are enough (usable 500 GB, mirrored). If each backup must sit on its own mirrored set, you would need 2 pairs = 4 disks — state your assumption.

### How to solve a drive failure in RAID (rebuild steps)

1. The controller marks the array **degraded** and raises an alert (LED, email, SNMP).
2. The system keeps running using the mirror copy or parity (except RAID 0).
3. Replace the failed disk — often **hot-swap** (while running) or a pre-installed **hot spare** takes over automatically.
4. The controller **rebuilds** the new disk: copy from the mirror (RAID 1/10) or recompute with XOR parity (RAID 5/6).
5. Monitor until rebuild completes; a second failure during rebuild loses data in RAID 5 → use RAID 6/10 for big arrays.
6. Keep separate **backups** — RAID is not a backup.

### RAID controllers

```
Hardware-based : a dedicated RAID card does the work — fast, independent of the CPU
Software-based : the OS/CPU manages the array — cheaper, but slower
Firmware-based : built into the motherboard BIOS — a middle ground ("fake RAID")
```

### Evaluation metrics (GfG)

- **Reliability** — how many disk faults it tolerates.
- **Availability** — fraction of time the system is usable.
- **Performance** — response time and throughput; parity calculations slow writes.
- **Capacity** — usable space after redundancy.

### RAID 1 vs RAID 5 (very common written question)

| Point | RAID 1 | RAID 5 |
|---|---|---|
| Technique | Mirroring | Block striping + distributed parity |
| Minimum disks | 2 | 3 |
| Usable capacity | 50% | (N−1)/N (e.g., 67% with 3, 75% with 4) |
| Fault tolerance | 1 disk (per pair) | 1 disk |
| Read speed | Good (read from either copy) | Very good (parallel) |
| Write speed | Good (no parity) | Slower (read-modify-write parity) |
| Rebuild | Simple copy, fast | XOR from all disks, slow |
| Cost per usable GB | High | Lower |
| Best for | OS disks, small critical data | File servers, general storage |

**Which one to prefer?** For a small critical system with 2 disks → RAID 1. For larger storage where cost matters → RAID 5. For a busy bank database → **RAID 10** (speed + safety), or RAID 6 for very large arrays.

### Which RAID level is "best"?

There is no single best; it depends on the need:

| Need | Best choice | Why |
|---|---|---|
| Max speed, data not important (temp, video editing scratch) | RAID 0 | Full capacity, fastest |
| Simple safety, 2 disks | RAID 1 | Exact mirror |
| Balanced cost/speed/safety | RAID 5 | One-disk parity |
| Large arrays, high safety | RAID 6 | Two-disk tolerance |
| Databases, high transaction (OLTP, core banking) | **RAID 10** | Fast random write + redundancy, quick rebuild |

**Organization with huge data processing:** choose **RAID 10** if write performance is critical (databases), or **RAID 6 / RAID 60** if capacity and two-disk safety matter more than write speed. Justify with performance + fault tolerance + rebuild time.

### RAID in databases

- **Relevance:** databases need high IOPS and must never lose committed data.
- **Uses:** data files on RAID 10 / RAID 5; transaction logs on RAID 1 or RAID 10 (sequential writes, must be safe); backups on RAID 5/6.
- **Is it possible?** Yes — DBMS just sees one logical disk; the RAID controller or OS handles striping and redundancy.
- Improves **performance** (parallel access) and **protection** (mirroring/parity).

### Advantages and disadvantages of RAID

- **Advantages:** higher performance, fault tolerance, high availability (hot swap), large single volume, data protection without downtime.
- **Disadvantages:** extra disks cost money, parity writes are slower, complex setup, rebuilds stress disks, **not a backup** (does not protect against deletion, virus, ransomware, fire).

RAID is used in database and server storage mainly to **improve performance** (parallel disk access) and to **protect data** (mirroring or parity let a failed disk be replaced without losing anything) — not as a substitute for backups, since it does not protect against accidental deletion or a whole-array disaster.

![RAID striping: strips 1, 2 and 3 are read in parallel from three separate RAID disks through a RAID controller and presented to the I/O subsystem as a single large-capacity disk](../images/raid-parallel-gfg.png)
The controller decides, level by level, whether to chase speed, safety, or a balance of both.

### Common exam traps & quick MCQ facts

- RAID = Redundant Array of **Independent** (originally Inexpensive) Disks.
- Mirror of all disks: **RAID 1**.
- Fastest read/write and most efficient storage (100% capacity): **RAID 0** — but no fault tolerance.
- Striping with (distributed) parity: **RAID 5**; dedicated parity: RAID 3/4.
- Double parity: **RAID 6** (min 4 disks, survives 2 failures).
- RAID 2 uses **Hamming code**; RAID 3 = byte-level; RAID 4/5 = block-level.
- RAID 10 = mirror then stripe; min **4** disks; 50% capacity.
- RAID 0 is not truly "redundant".
- Parity is computed with **XOR**.
- RAID protects data via **mirroring or parity (redundancy)**.
- RAID is **not a backup**.
- Minimum disks: RAID 0 = 2, RAID 1 = 2, RAID 5 = 3, RAID 6 = 4, RAID 10 = 4.

### How to answer the previous questions

- **Mirror of all disks:** RAID 1.
- **Fastest / most efficient storage:** RAID 0.
- **How RAID protects data:** redundancy — mirroring or parity lets lost data be rebuilt.
- **Why RAID in database storage:** performance (parallel I/O) + fault tolerance/availability.
- **Name the RAID from a picture:** identical disks = RAID 1; blocks alternating with no parity = RAID 0; rotating "P" blocks = RAID 5; two P/Q per stripe = RAID 6; mirrored pairs striped = RAID 10.
- **Which RAID is best and why / huge data organization:** use the "best" table; usually RAID 10 for DB, RAID 5/6 for bulk.
- **Striping with parity:** RAID 5 (distributed); RAID 3/4 (dedicated).
- **Concept, relevance and use in database:** definition + RAID in databases section.
- **Drive failure:** degraded mode → replace/hot-spare → rebuild → monitor.
- **Purpose / importance in data-centre server / advantages:** "Why RAID" list + advantages.
- **Define RAID and types/levels, RAID 0/1/5:** level table + diagrams.
- **RAID 1 vs RAID 5 with illustration:** comparison table + ASCII diagrams.
- **RAID 1 storage count (500 GB, 2×30 GB):** 2 disks (show working and assumption).

*Source (GfG): RAID (Redundant Arrays of Independent Disks) — https://www.geeksforgeeks.org/dbms/raid-redundant-arrays-of-independent-disks/ (rebuild steps, hot spare and "best level by need" guidance: not from GfG)*

**Previous MCQ questions:**
- **Which RAID level creates a mirror of all disks for storing data?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*
- **The fastest read/write time and most efficient data storage of any disk array type is:** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*
- **How does RAID provide data protection?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*
- **Why RAID is used in database storage?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*
- **What is the name of below RAID?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*

**Previous Written questions:**
- **Which RAID level is best and why?** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 319 (ET: N/A)], [BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*
- **Striping with parity is done in which level of RAID.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*
- **Concept of RAID, Relevance in Database, Uses in Database, is it possible?** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 319 (ET: N/A)]*
- **How to solve drive failure in RAID?** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1454 (ET: BUET)]*
- **Explain the purpose of RAID.** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 564 (ET: N/A)]*
- **What do you mean by RAID? Write the difference types of RAID level.** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 595 (ET: N/A)]*
- **What is RAID technology? Why it's important Server in data center?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 555 (ET: BIBM)]*
- **(a) Compare RAID 1 and RAID 5 levels. Which one you prefer? Why?** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 compact it 691 (ET: N/A)]*
- **What is RAID?** *[BKSP Assistant Programmer 03.12.2022 compact it 730 (ET: N/A)]*
- **What is RAID? What is the classification of RAIDs? Difference between RAID 1 and RAID 5 using illustration.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 755 (ET: N/A)]*
- **What is RAID technology? Describe about the advantages of RAID technology.** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 820 (ET: BUET)]*
- **Why necessary to use RAID? If you choose a RAID level for an organization with huge data process. Justify your answer?** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 854 (ET: N/A)]*
- **Your office need some storage device. Highest capacity 500GB. Two system backup of 30GB. Using RAID 1, Explain how many storage devices will need?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1032 (ET: BUET)]*
- **What is RAID level? Write down of RAID level 0, level 1 and level 5?** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1159 (ET: BUET)]*
- **Describe RAID level.** *[Dutch Bangla Bank Ltd. Probationary Officer (Software) 2018 compact it 1199 (ET: N/A)]*
