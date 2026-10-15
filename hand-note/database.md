# Database — Hand Note

Source: `all-previous-year-answer/written-answers/database.md` and `all-previous-year-answer/mcq-answers/database.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [SQL SELECT Queries (Aggregate Functions, Subqueries, GROUP BY/HAVING, LIKE) (31, 82)](#sql-select-queries-aggregate-functions-subqueries-group-byhaving-like-31-82)
2. [DBMS Fundamentals, Architecture & Data Independence (46, 26)](#dbms-fundamentals-architecture--data-independence-46-26)
3. [Keys in DBMS (Candidate, Super, Primary, Foreign, Composite, Unique) (16, 38)](#keys-in-dbms-candidate-super-primary-foreign-composite-unique-16-38)
4. [ER Diagram & Database Design (Entities, Attributes, Relationships, Weak Entity) (12, 34)](#er-diagram--database-design-entities-attributes-relationships-weak-entity-12-34)
5. [SQL Commands: DDL, DML, DCL, TCL, Views & Data Types (15, 27)](#sql-commands-ddl-dml-dcl-tcl-views--data-types-15-27)
6. [Normalization (1NF, 2NF, 3NF, BCNF) & Functional Dependency (19, 22)](#normalization-1nf-2nf-3nf-bcnf--functional-dependency-19-22)
7. [Transactions, ACID Properties, States & Concurrency Control (22, 15)](#transactions-acid-properties-states--concurrency-control-22-15)
8. [Relational Model & Relational Algebra (18, 3)](#relational-model--relational-algebra-18-3)
9. [Indexing & Query Optimization (B-Tree, B+ Tree) (7, 11)](#indexing--query-optimization-b-tree-b-tree-7-11)
10. [Data Warehousing, OLAP vs OLTP & Data Mining (9, 9)](#data-warehousing-olap-vs-oltp--data-mining-9-9)
11. [SQL Query Output Tracing & Analysis (9, 8)](#sql-query-output-tracing--analysis-9-8)
12. [PL/SQL & Database Triggers (7, 7)](#plsql--database-triggers-7-7)
13. [SQL Joins (Inner, Outer, Self, Natural) (5, 7)](#sql-joins-inner-outer-self-natural-5-7)
14. [Database Backup Types & Disaster Recovery (0, 8)](#database-backup-types--disaster-recovery-0-8)
15. [Database Connectivity (JDBC, ODBC, Embedded SQL) (6, 2)](#database-connectivity-jdbc-odbc-embedded-sql-6-2)
16. [Distributed & Parallel Databases (Fragmentation, Replication) (0, 5)](#distributed--parallel-databases-fragmentation-replication-0-5)
17. [NoSQL, NewSQL & Modern Databases (1, 2)](#nosql-newsql--modern-databases-1-2)

# TOPIC which may come in future exam

1. [Database Security, Access Control & SQL Injection](#database-security-access-control--sql-injection-0-0)
2. [Object-Oriented & Object-Relational Database Models (OODBMS, ORDBMS)](#object-oriented--object-relational-database-models-oodbms-ordbms-0-0)
3. [Query Processing & Query Optimization (Execution Plans)](#query-processing--query-optimization-execution-plans-0-0)
4. [Database Recovery Techniques (Log-Based Recovery, Checkpoints)](#database-recovery-techniques-log-based-recovery-checkpoints-0-0)
5. [Deadlock Detection, Prevention & Timestamp-Based Protocols](#deadlock-detection-prevention--timestamp-based-protocols-0-0)
6. [Data Dictionary & Database Design Phases](#data-dictionary--database-design-phases-0-0)
7. [NoSQL Data Models & CAP Theorem](#nosql-data-models--cap-theorem-0-0)
8. [4NF, 5NF & Multivalued Dependency (Beyond BCNF)](#4nf-5nf--multivalued-dependency-beyond-bcnf-0-0)
9. [SQL Window Functions & Advanced Query Techniques](#sql-window-functions--advanced-query-techniques-0-0)
10. [Cloud Databases & Database-as-a-Service (DBaaS)](#cloud-databases--database-as-a-service-dbaas-0-0)

---

## SQL SELECT Queries (Aggregate Functions, Subqueries, GROUP BY/HAVING, LIKE) (31, 82)

### The SELECT statement
- **SELECT** retrieves data from one or more tables and shows it as rows and columns.
- Basic form: `SELECT column1, column2 FROM table_name WHERE condition;`
- `SELECT *` gets every column; naming columns gets only those columns.
- The **result of a SELECT is itself a table** (a relation / "result set"). That is why a SELECT can be put inside another SELECT (a subquery) or inside `FROM` (a derived table).
- SELECT is a **DML** command (some books call it **DQL – Data Query Language**). It only **reads** data; it never changes the table.
- **Real-life analogy:** a table is a big register book. `SELECT` is you asking a clerk: "From the *Employee* register (FROM), only look at Dhaka people (WHERE), make piles by department (GROUP BY), keep only piles bigger than 5 (HAVING), read out name and salary (SELECT), sorted by salary (ORDER BY)."

| Order **written** | Order **executed** | What it does |
|---|---|---|
| 1. `SELECT` | **5** | pick the columns — **runs almost last** |
| 2. `FROM` / `JOIN` | **1** | read and combine the rows |
| 3. `WHERE` | **2** | filter **individual rows**, **before** any grouping |
| 4. `GROUP BY` | **3** | collapse rows into groups |
| 5. `HAVING` | **4** | filter the **groups** |
| 6. `ORDER BY` | **6** | sort the result |
| 7. `LIMIT` | **7** | take the first n |

**SQL is written in one order and executed in another**, and nearly every exam question on
this topic falls out of that mismatch:

- **`WHERE` vs `HAVING`** — `WHERE` filters **rows before grouping** and therefore **cannot
  contain an aggregate**; `HAVING` filters **groups after** and is the only place
  `COUNT(*) > 5` may appear.
- **A column alias defined in `SELECT` cannot be used in `WHERE`**, because `WHERE` runs
  first and the alias does not exist yet — but it **can** be used in `ORDER BY`, which runs
  after.
- Every column in `SELECT` must either be **in the `GROUP BY`** or **inside an aggregate**.

**Aggregates:** `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`. The one that is always asked:
**`COUNT(*)` counts every row including NULLs, while `COUNT(column)` skips NULLs** — and
`SUM` and `AVG` ignore NULLs too, so `AVG` divides by the non-null count, not the row count.

**`LIKE` wildcards:** **`%`** matches any number of characters, **`_`** matches exactly one.
So `'A%'` is "starts with A", `'%a%'` is "contains a", and `'_a%'` is "second letter is a".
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
![Query processing block diagram: SQL QUERY feeds into PARSER/TRANSLATOR, which feeds the OPTIMIZER; the OPTIMIZER also reads the DATABASE CATALOG; its output goes to the EXECUTION ENGINE, which reads DATA](images/query-processing.webp)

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

## DBMS Fundamentals, Architecture & Data Independence (46, 26)

### What is a database and a DBMS?
- A **database** is an organised collection of related data, stored so that it can be found, updated and shared easily. Example: a bank's customer, account and transaction records.
- A **DBMS (Database Management System)** is software that stores, manages and retrieves data in an organised way, sitting between the raw database and the users/applications.
- It replaces older **file-based systems**, which suffered from data redundancy, inconsistency, poor security, no multi-user support and no proper backup/recovery.
- **Database + DBMS software = database system.**
- **Real-life analogy:** the database is the library's books; the DBMS is the librarian who knows where every book is, who may borrow it, and keeps a record of every change.
- Examples of DBMS: **MySQL, Oracle, PostgreSQL, SQL Server, MS Access, IBM DB2, SQLite, MongoDB (NoSQL)**. MS Word / Excel / Windows are **not** DBMS.
- **MS Access is an RDBMS** (desktop, 1-tier). **FoxPro** is an older xBase-family DBMS from Microsoft that uses `.dbf` files and its own procedural language; Access uses the Jet/ACE engine, a GUI, forms/reports and SQL (*comparison not from GfG*).

![Data independence in DBMS: the External level sits above the Conceptual level, separated by logical data independence, and the Conceptual level sits above the Physical level, separated by physical data independence, with the physical level resting on the stored database](images/three-schema-gfg.webp)

*The **three-schema (ANSI/SPARC) architecture**, and the two labels between the boxes are the whole reason it exists. **External level** — what each user or application sees; there are **many external schemas**, one per user group, each showing only the relevant part and hiding the rest. **Conceptual (logical) level** — **one** schema describing *all* the data, its tables, relationships and constraints, with no mention of how it is stored. **Internal (physical) level** — **one** schema describing *how* it is actually stored: files, indexes, compression, block layout. Now the arrows: **logical data independence** means you can change the **conceptual** schema — add a table, add a column — **without rewriting the external views**, and **physical data independence** means you can change the **storage** — add an index, move to a new disk, repartition — **without touching the conceptual schema**. Keep the exam point straight: **physical data independence is easier to achieve than logical**, because changes to the logical structure often genuinely alter what the views must show. The mapping between each pair of levels is what the DBMS maintains to make this possible. (Diagram: GeeksforGeeks, "Data Abstraction and Data Independence".)*
The DBMS sits between people and the physical data, offering three separated "views" of it.

### Key capabilities / characteristics of a DBMS
- Create, update and query databases efficiently (through SQL).
- Keep **data integrity** (accuracy and correctness) and **consistency** with constraints.
- **Security**: users get only the access rights they need (authorization, GRANT/REVOKE).
- **Reduce data redundancy** through central control (redundancy is a problem, **not** a characteristic).
- **Concurrent multi-user access** with transaction management (ACID).
- **Backup and recovery** after crashes.
- **Data independence** — programs keep working when storage or structure changes.
- Stores **metadata** (data about data) in a **data dictionary / system catalog**.

### File system vs DBMS (why store data in a DBMS?)
| Problem in file system | Impact | How DBMS solves it |
|---|---|---|
| Data redundancy | Same data copied in many files | Central storage, normalization |
| Inconsistency | Copies disagree after an update | One copy + constraints |
| Difficult access | Need a new program for each new query | SQL ad-hoc queries |
| Poor security | No fine-grained access control | Users, roles, privileges |
| No multi-user support | Two users overwrite each other | Concurrency control, locking |
| No backup/recovery | Data lost after a crash | Logs, backup, recovery manager |
| Integrity problems | Rules hidden in program code | Constraints (PK, FK, CHECK) |
| Data isolation | Data scattered in different formats | One uniform model (tables) |

- **Data integrity problems are mainly caused by data redundancy** — the same fact stored in many places gets updated in one place but not the others.

### Disadvantages of DBMS
- High cost of software, hardware and trained staff.
- Complex to design and manage; needs a DBA.
- Central failure point — if the DB server fails, every application stops (unless replicated).
- For a tiny, single-user job a plain file may be simpler and faster.

### Six parts of a DBMS-based system
| Part | Role |
|---|---|
| Hardware | Servers, disks, I/O devices |
| Software | The DBMS itself (MySQL, Oracle...) plus OS and tools |
| Data | The actual data plus metadata (data about data) |
| Procedures | Rules for setup, backup, access control |
| Database access language | DDL (CREATE/ALTER/DROP), DML (INSERT/UPDATE/DELETE) |
| People | DBA, developers, end users |

- **Internal software components** of a DBMS engine: **query processor** (parser, optimizer), **storage manager** (buffer manager, file manager, transaction manager), **database engine**, **indexing engine**, **data dictionary**. A **database table** is data, **not** a DBMS component.

### Database languages
| Language | Purpose | Commands |
|---|---|---|
| DDL – Data Definition | Define/change structure (schema) | CREATE, ALTER, DROP, TRUNCATE |
| DML – Data Manipulation | Insert/change/delete data | INSERT, UPDATE, DELETE, MERGE |
| DQL – Data Query | Read data | SELECT |
| DCL – Data Control | Access rights | GRANT, REVOKE |
| TCL – Transaction Control | Manage transactions | COMMIT, ROLLBACK, SAVEPOINT |
- "Which one is a database language?" → **DDL and DML (both)**. SQL itself is the standard database language.

### Schema vs instance, data model, metadata
| Term | Meaning | Analogy |
|---|---|---|
| **Schema** | The overall **design/structure** of the database (table names, columns, types, constraints). Changes rarely. | Blueprint of a house |
| **Instance (state / snapshot)** | The **data stored at a particular moment**. Changes often. | People living in the house today |
| **Data model** | A collection of conceptual tools to describe data, relationships, semantics and constraints (relational, ER, object, hierarchical, network). | The drawing method |
| **Metadata** | Data about data — e.g. column `salary` is `DECIMAL(10,2)`, NOT NULL. | Labels on folders |
| **Data dictionary / system catalog** | Special file/tables that store the metadata. | Index card cabinet |

- **Dangling tuple:** a tuple in one relation that has no matching tuple in a related relation (e.g. an `Orders` row whose `customer_id` is not in `Customer`), so it "hangs" and is lost in a natural join (*not from GfG*).
- **Descriptive attribute:** an attribute that belongs to a **relationship**, not to an entity — e.g. `grade` on the *Enrolls* relationship between Student and Course (*not from GfG*).
- **Smallest unit of a database:** a **field (data item / attribute value)**; fields → record → table/file → database (bit/byte are the smallest units of storage, not of a database).

### The Three-Schema (ANSI-SPARC) Architecture
| Level | Also called | What it shows |
|---|---|---|
| **External** | View level | What **one user** sees — a tailored view |
| **Conceptual** | Logical level | The **whole community view** — tables, relationships, all logical structure |
| **Internal** | Physical level | How data is **actually stored** on disk — files, indexes |
- Goal: separate **what** users see from **how** it is stored, so each level can change without breaking the others.
- The level of abstraction that specifies **what data are stored and the relationships among them** is the **logical (conceptual) level**.
- Mappings: **external/conceptual mapping** gives logical data independence; **conceptual/internal mapping** gives physical data independence.

```
  User 1 view   User 2 view   User 3 view      <- External level (many)
        \            |            /
         ---- external/conceptual mapping ----
                     |
          Conceptual schema (one)               <- Conceptual level
                     |
         ---- conceptual/internal mapping ----
                     |
          Internal schema (one)                 <- Internal level
                     |
               Stored database (disk)
```

### Data independence
- **Data independence** = changing the schema at one level does **not** force a change at another level.

| Type | Change made | Does the level above notice? |
|---|---|---|
| **Physical** | Move files, add an index, change hardware (internal level) | No — conceptual/external stay the same (easier to achieve) |
| **Logical** | Add/remove a table column (conceptual level) | No — external views/applications stay the same (harder to achieve) |

- Physical examples (GfG): relocating data files, creating indexes, switching storage media, compressing files.
- Logical examples (GfG): adding a column, adding a new relationship, merging tables into a view.
- **Why important:** less maintenance (apps need no rewrite), more flexibility, long-term scalability.
- **Logical independence is harder** because application programs depend much more on the logical structure than on storage.

### DBMS architecture: 1-tier, 2-tier, 3-tier
![DBMS 3-tier architecture diagram with a presentation tier of client machines at the top, an application or business logic tier in the middle, and a database tier at the bottom](images/dbms-3tier.webp)

*The tiers count **how many layers separate the user from the data**. **1-tier:** user, application and database all on one machine — a developer's local setup, no network. **2-tier:** the client application talks **directly** to the database server over a connection such as ODBC/JDBC; simple and fast, but every client holds database credentials and the design scales badly. **3-tier:** a **middle application tier** is inserted, so the client never touches the database at all — it talks to the application server, which talks to the database. That middle layer is what gives **security** (credentials live in one place), **scalability** (add more application servers) and **maintainability** (business logic changes in one place). This is the standard shape of every web application. (Diagram: GeeksforGeeks, "DBMS Architecture - 2-Level and 3-Level".)*
| | 1-tier | 2-tier (client/server) | 3-tier |
|---|---|---|---|
| Layout | Client, server, DB on the same machine | Client app talks **directly** to DB server | Client → **application server** → DB server |
| Example | MS Access, Excel | Library management system | E-commerce site / web apps |
| Advantages | Simple, cheap, easy | Fast access, low cost, easy deployment | Scalable, secure, data integrity |
| Disadvantages | Single user, poor security, no sharing | Poor scalability, security risk, tight coupling | Complex, slower, costlier |

- In **2-tier**, the **client (host) side** runs the user interface **and** the application program; the server only manages data.
- The three **application logic components** are **presentation logic, processing (business) logic and data storage logic** — in 3-tier each gets its own tier.
- **Centralized system:** one computer holds the DB and does all processing; users connect via dumb terminals. **Client–server system:** clients send requests over a network to a server that runs the DBMS and returns results.

### Database Administrator (DBA)
- The **DBA** manages the whole database: creates/maintains schemas, controls access and security, tunes performance, plans backup/recovery, and coordinates with developers.
- **Data Administrator** vs **Database Administrator**: the data administrator manages the organisation's **data as a resource/policy** (what data means, who owns it); the DBA manages the **technical DBMS system** running it.

| DBA duty | Example task |
|---|---|
| Schema definition | Create tables, constraints (`CREATE TABLE`) |
| Storage structure & access method | Tablespaces, indexes |
| Schema & physical modification | `ALTER TABLE`, reorganize storage |
| Granting authorization | `GRANT SELECT ON emp TO user1` |
| Routine maintenance | Backups, monitoring disk/swap space, patching |
| Performance tuning | Index tuning, query plans, memory |
| Recovery | Restore after crash |
| User coordination / liaison | Help developers and end users |

- **Not a DBA function:** query processing (the DBMS engine does it automatically), writing end-user forms.
- **Database engineer** roles: design schemas, write optimized SQL/stored procedures, build ETL pipelines, tune and scale databases (*not from GfG*).
- Linux command to see **swap space**: `swapon -s` (also `free -m`) (*not from GfG*).

### DBMS-provided vs application-provided security
| | DBMS-provided | Application-provided |
|---|---|---|
| Where | Inside DBMS (users, roles, GRANT, views, encryption) | Inside the program code |
| Advantage | Central, applies to every app and ad-hoc query; hard to bypass | Very fine-grained, business-specific rules |
| Disadvantage | Coarse (table/column level), cannot know app context | Each app must repeat it; bypassed by direct DB access |
(*not from GfG*)

### Oracle architecture (asked in DBA exams)
- **Oracle instance = memory structures (SGA) + background processes.** Database = the physical files.
- **SGA (System Global Area)** — shared memory: database buffer cache, redo log buffer, shared pool, large pool, Java pool.
- Background processes:

| Process | Job |
|---|---|
| **DBWR** (Database Writer) | Writes data blocks from buffer cache to **data files** |
| **LGWR** (Log Writer) | Writes redo entries from redo log buffer to **redo log files** |
| **CKPT** (Checkpoint) | Updates checkpoint info in data files and control files |
| **SMON** (System Monitor) | Instance recovery, maintenance |
| **PMON** (Process Monitor) | Watches and cleans up other processes |
- Files: **data files**, **redo log files**, **control files** (+ parameter and password files).
- `DB_BLOCK_SIZE` is fixed when the DB is created → to change it you must **re-create the database**.

### Table vs View vs Materialized View
| | Table | View | Materialized View |
|---|---|---|---|
| Stores data? | Yes, physically | No — a saved `SELECT` query | Yes — stores the query's **result** physically |
| Always up to date? | N/A | Yes, always live | No — needs a **refresh** |
| Speed for big queries | Normal | Can be slow (re-runs the query) | Fast (pre-computed) |
- A **view** simplifies a complex query, and can restrict which columns/rows a user is allowed to see.
- Extra storage: view none; materialized view needs extra storage and refresh (maintenance) cost.
- Use a **view** for security/simplicity with always-fresh data; use a **materialized view (Oracle "snapshot")** for reports, data warehouses and **data replication** to remote sites.
```sql
CREATE VIEW dhaka_emp AS
  SELECT emp_id, name FROM Employee WHERE city = 'Dhaka';      -- virtual

CREATE MATERIALIZED VIEW dept_total AS
  SELECT dept_id, SUM(salary) AS total FROM Employee GROUP BY dept_id;  -- stored
REFRESH MATERIALIZED VIEW dept_total;   -- PostgreSQL syntax
```

### DBMS types (quick reference)
- **RDBMS** (tables — MySQL, Oracle), **NoSQL** (flexible structures — MongoDB), **Hierarchical** (tree, one parent), **Network** (graph, many parents), **Object-Oriented** (objects), **Cloud-based** (hosted — Amazon RDS).

| Type | Structure | Example |
|---|---|---|
| Hierarchical | Tree, one parent, many children | IBM IMS |
| Network | Graph, many-to-many via records and sets | IDS, TurboIMAGE |
| Relational (RDBMS) | Tables with keys, SQL | MySQL, Oracle, PostgreSQL, MS Access |
| Object-oriented | Objects with complex types | ObjectDB, db4o |
| NoSQL | Key-value, document, graph, column | MongoDB, Cassandra, DynamoDB |
| Cloud | Hosted, on-demand | Amazon RDS, MongoDB Atlas, BigQuery |
- Other classifications: by users (**single-user vs multi-user** — a multi-user DBMS supports many users concurrently), by location (**centralized vs distributed** — distributed gives modular growth, reliability), by use (OLTP vs OLAP).
- **RDBMS** = DBMS based on Codd's relational model: data in tables, relationships by primary/foreign keys, SQL, integrity constraints.
- Applications: banking, e-commerce, healthcare, education, social media, data science.

### Old file-processing terms (asked in Probashi Kallyan Bank)
| Term | Meaning |
|---|---|
| Master file | Permanent main data (e.g. customer balance) |
| Transaction file | Day's changes used to **update** the master file |
| Merging | Interleaving records of two files into one |
| Range check | Checking values lie within allowed limits |
| Encoding | Converting data into a form ready for processing |
| Load file | Copying all records from permanent store to main store |
- If master and transaction files are sorted in the **same key order**, updating takes **less time** (one sequential pass).
- Parallel DB terms: **speedup** = same task in less time by adding parallelism; **scaleup** = bigger task in same time.

### Common exam traps & quick MCQ facts
- Data about data = **metadata**; stored in the **data dictionary / catalog**.
- Data at one moment = **instance / snapshot**; overall design = **schema**.
- Accuracy and correctness of data = **data integrity**.
- Data integrity problems come from **data redundancy**.
- Conceptual tools to describe data = **data model**.
- **MS Access = RDBMS**; MS Word/Excel are not DBMS.
- Physical independence is **easier** than logical independence.
- Three ANSI-SPARC levels: **external (view), conceptual (logical), internal (physical)**.
- Data confidentiality → **managing user access rights**.
- Materialized view / snapshot → **data replication**, faster reports.
- LGWR is a **background process** writing to **redo log files**.
- Oracle instance = **SGA + background processes**.
- Query processing is **not** a DBA job; creating forms is **not** a DBMS function.
- Supports many users at once = **multi-user DBMS**.
- Hypermedia database stores information bits as **nodes** (linked by links).

### How to answer the previous questions
- **What is a database / DBMS / RDBMS; importance; two advantages** → definition + 3–4 bullets from "Key capabilities"; RDBMS = tables + keys + SQL.
- **DBMS characteristics / not a characteristic / not true / not a component** → use the capability list; redundancy, "weak security" and "database table" are the wrong ones.
- **Advantages over file system / why database instead of file** → the file system vs DBMS table.
- **Data about data / data dictionary / data directory** → metadata, stored in data dictionary.
- **Level that specifies data and relationships; three-level architecture** → conceptual/logical level; draw the ASCII three-schema diagram.
- **Data independence and its types** → definition + physical vs logical table + examples.
- **DBA role / key person duties / functions of database administration / not a DBA function** → DBA duty table; query processing is not.
- **Data Administrator vs DBA** → policy/business owner vs technical manager.
- **Two-tier who controls UI and application; three application logic components; centralized vs client-server** → host (client) side; presentation, processing, storage; tier table + diagram.
- **Oracle questions (LGWR, instance, DB_BLOCK_SIZE, snapshots)** → Oracle architecture section.
- **Table vs view; view vs materialized view; usage** → the comparison table + SQL example.
- **Schema, dangling tuple, descriptive attribute; smallest unit** → schema vs instance table; field.
- **DBMS classification / examples / MS Access / NoSQL example** → DBMS types table.
- **DBMS vs application security** → the security table.
- **Speedup / parallelism, distributed DB advantage** → speedup; modular growth.
- **File processing MCQs (master, transaction, merging, range check, encoding, load file)** → the file-processing terms table.
- **Linux swap space command** → `swapon -s` (or `free`).
- **ODBC full form** → Open Database Connectivity.

*Source (GfG): Introduction of DBMS, The Three-Level ANSI-SPARC Architecture, What is Data Independence in DBMS — https://www.geeksforgeeks.org/dbms/introduction-of-dbms-database-management-system-set-1/ , https://www.geeksforgeeks.org/dbms/the-three-level-ansi-sparc-architecture/ , https://www.geeksforgeeks.org/dbms/what-is-data-independence-in-dbms/ , https://www.geeksforgeeks.org/dbms/dbms-architecture-2-level-3-level/ , https://www.geeksforgeeks.org/dbms/oracle-architecture/ , https://www.geeksforgeeks.org/dbms/differences-between-views-and-materialized-views-in-sql/*

**Previous MCQ questions:**
- **Which one is database language?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*
- **Microsoft Access is a ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*
- **What is the primary function of a Database Management System (DBMS)?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Which of the following is NOT a characteristic of a DBMS?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Which of the following is NOT a component of DBMS?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Which one is not true for DBMS?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **______ is a database management system which supports multiple users concurrently.** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **In which of the following formats data is stored in the database management system?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Which of the following is a component of the DBMS?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Which one is not a true statement?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Which statement is true?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Which of the following is not an example of DBMS?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **A data dictionary is a special file that contains:** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Data about data is called-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **Which level of abstraction specifies the data and relationships between data?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **Which of the following is not a function of a database administrator?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)]*
- **Assume that you want to improve database performance and willing to see the amount of swap space. Which command you can use in LINUX OS environment?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*
- **In oracle to change the DB_Block_size parameter, you need to-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*
- **Which of the following controls the execution of application program and UI in two tier client/server architecture?** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*
- **LGWR process writes information into-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 112 (ET: N/A)]*
- **Data integrity problems in a DBMS is caused due to-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*
- **A collection of conceptual tools for describing data, data relationships, data semantics, and consistency constraints, is known as-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*
- **Which is the oracle component that contains the memory structures and background process?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*
- **The three different application logic components are which of the following?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*
- **Of the functions provided by a DBMS. Which of the following is a means for achieving protection for data confidentiality?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*
- **Oracle materialized views or SNAPSHOTS is used-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*
- **A distributed database has which of the following advantages over a centralized database?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*
- **In Oracle DBMS, LGWR process is a-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*
- **Which one of the following is a No-SQL Database?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)]*
- **Which one of the following statements is true with respect to a Database Management System?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*
- **The collection of information stored in the database at a particular moment is called-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*
- **Running the given task in less time by increasing the degree of parallelism in DBMS is called ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 174 (ET: N/A)]*
- **Which of the following term refers to the degree to which data in a database system are accurate and correct?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 217 (ET: AUST)]*
- **Which one is an example of DBMS?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*
- **In the hypermedia database, information bits are stored in the form of:** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*
- **Data directory contains detail of-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **Which of the following terms refers to the degree to which data in a database system are accurate and correct?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **The following are functions of a DBMS except ________** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*
- **In user facilities, copying of all records onto a main store from permanent store is considered as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*
- **If master and transaction file have keys in same order, then it takes____** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*
- **File used to update information in computer's master file is classified as** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)]*
- **Interleaving of records to form one file containing all records is classified as ____.** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)]*
- **Set of numbers used to check all groups record within limits of data is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)]*
- **Process of converting data or information in the form of which is readily available for processing is called-** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)]*
- **The ________ format is usually used to store data.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*
- **From where the data is captured in the SQL Server Database?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*

**Previous Written questions:**
- **(a) DBMS এর মূল বৈশিষ্ট্য লিখুন। (b) HTTP ও HTTPS প্রোটোকলের মধ্যে সুরক্ষার দিক থেকে পার্থক্য ব্যাখ্যা করুন।** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **ODBC এর পূর্ণ রূপ কি?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Data about data is Called __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **Difference between MSAccess and MS FoxPro in SQL.** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 317 (ET: N/A)]*
- **(খ) DBMS কী? দুটি সুবিধা লিখুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **What is Database?** *[EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)]*
- **What is data about data?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **(ক) সাধারণ ফাইলভিত্তিক সিস্টেমের চেয়ে DBMS এর সুবিধা কী কী?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 627 (ET: N/A)]*
- **Describe the advantages and disadvantages of DBMS-provided and application provided security.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 684 (ET: N/A)]*
- **Database এর সর্বনিম্ন Unit কোনটি?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*
- **DBMS বলতে কী বোঝানো হয়? DBMS শ্রেণিভিন্যাস বর্ণনা করুন।** *[40th BCS 2020 compact it 971-972 (ET: BPSC)]*
- **What is RDBMS? Why data are stored in database system instead of file?** *[ICT Ministry Assistant Programmer 2017 compact it 1236 (ET: N/A)]*
- **a) What is a database? Discuss the importance of database.** *[Ministry of Finance Programmer 2013 compact it 1272 (ET: N/A)]*
- **(ক) একজন ডাটাবেস এডমিন এর কাজ কী? কিছু ডাটাবেস সিস্টেম অ্যাপ্লিকেশনের নাম লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 625 (ET: N/A)]*
- **What is Database administrator role?** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 662 (ET: N/A)]*
- **Explain difference between Data Administrator and Database Administrator.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 681 (ET: N/A)]*
- **What are the roles of Database Engineer?** *[RAKUB Assistant Database Administrator 2020 compact it 1014 (ET: E-Zone)]*
- **A company needs key person for DBMS. What is his/her duty as key person?** *[Bangladesh Bank Assistant Programmer 2019 compact it 1155 (ET: DU)]*
- **b) Specify the functions of the database administration.** *[Ministry of Finance Programmer 2013 compact it 1272 (ET: N/A)]*
- **(খ) Centralized System ও Client Server System সম্পর্কে সচিত্র বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 612 (ET: N/A)]*
- **(খ) ডাটাবেস ব্যবস্থাপনা সিস্টেমের তিন স্তরবিশিষ্ট আর্কিটেকচার ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 626 (ET: N/A)]*
- **(a) What is database schema? What are dangling tuple and descriptive attribute?** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 693 (ET: N/A)]*
- **What is data Independence? How many types of data independence?** *[BDCCL Assistant Engineer (Network) 2022 compact it 742 (ET: N/A)]*
- **(ii) Database এর Table and View এর মধ্যে পার্থক্য লিখুন। E-R diagram এর প্রয়োজনীয়তা লিখুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 785 (ET: N/A)]*
- **(a) Distinguish between table and view in database management system.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 802 (ET: N/A)]*
- **Define View, Materialized View. Difference between View and Materialized View and Usage of two.** *[RAKUB Assistant Database Administrator 2020 compact it 1012-1013 (ET: E-Zone)]*

## Keys in DBMS (Candidate, Super, Primary, Foreign, Composite, Unique) (16, 38)

### Why keys matter
- **Keys** are attributes (or sets of attributes) that make each row **uniquely identifiable**, keep data consistent, and let tables **link together**.
- GfG lists four jobs of keys: **uniqueness**, **data integrity** (no duplicates), **efficient retrieval** (fast lookups and joins), **manageability** of large data.
- **Real-life analogy:** in a class, many students may share the name "Rahim", but every student has a different **roll number**. The roll number is the key.

![Three nested ellipses showing the relationship between key types: the outermost is Super Key, inside it is Candidate Key, and innermost is Primary Key](images/dbms-keys-relation.jpg)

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

## ER Diagram & Database Design (Entities, Attributes, Relationships, Weak Entity) (12, 34)

### What is the ER Model?
- The **Entity-Relationship (ER) Model** is a **conceptual** design used to plan a database before building it, showing entities, their properties, and how they connect.
- Drawn as an **ER Diagram (ERD)**: rectangles = entities, ovals = attributes, diamonds = relationships.
- Proposed by **Peter Chen (1976)** (*not from GfG*).
- **Why use an ER diagram?** It is a picture of the data that both users and developers can understand; it finds entities, keys and relationships early; it converts almost mechanically into tables; it reduces design mistakes and redundancy.
- **Real-life analogy:** an ER diagram is the **architect's drawing** of a building; the tables are the building itself.

![Table of ER diagram symbols: Rectangle represents entities, Ellipse represents attributes, Diamond represents relationships among entities, Line connects attributes to entities and entity sets to relationship types, Double Ellipse represents multi-valued attributes, and Double Rectangle represents a weak entity](images/er-symbols.webp)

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

![ER model components: Entity splits into strong entity and weak entity; Attribute splits into key, composite, multivalued and derived attributes; Relationship splits into one-to-one, one-to-many, many-to-one and many-to-many](images/er-model-gfg.webp)

*The vocabulary of ER modelling, and the symbols that go with it: an **entity** is a **rectangle** (a **weak entity**, which has no key of its own and depends on an owner, is a **double rectangle**), an **attribute** is an **ellipse**, and a **relationship** is a **diamond**. The attribute types each have their own notation — a **key attribute is underlined**, a **composite attribute** branches into sub-ellipses (Name → First, Last), a **multivalued attribute** is a **double ellipse** (one person, several phone numbers) and a **derived attribute** is a **dashed ellipse** (age, computed from date of birth). **Cardinality** is the ratio on the relationship: **1:1, 1:M, M:1, M:N**.

**Converting to tables is where the marks are**, and the rule differs by cardinality. **1:1** — put the foreign key on either side. **1:M** — put the **foreign key on the M side** (each `Employee` row carries its `dept_id`). **M:N — you cannot represent it with foreign keys at all; it must be broken into a third table.** `Student` and `Course` become three tables: `Student`, `Course`, and a **junction (bridge) table** `Enrollment` holding `student_id` and `course_id` as foreign keys, whose **composite primary key is the pair**. That turns one M:N into **two 1:M relationships**, which is the standard answer. A **multivalued attribute** also becomes its own table, and a **weak entity** becomes a table whose primary key is **its own partial key plus the owner's key**. (Diagram: GeeksforGeeks, "Introduction of ER Model".)*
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
   +---------------------------+              +----------------------------+
   |           JOB             |              |         APPLICANT          |
   +---------------------------+              +----------------------------+
   | job_id          PK        |1            *| applicant_id    PK         |
   | job_title                 |--------------| name                       |
   | starting_salary           |  receives    | dob                        |
   | job_description           |  application | joining_date               |
   +---------------------------+              | contact                    |
                                              | job_id          FK  ------>|
                                              +----------------------------+

   Cardinality:  one JOB  receives  many APPLICANTs      (1 : M)
```

*The answer to that question. The relationship is **1:M — one job receives many
applicants** — so by the conversion rule the **foreign key goes on the "many" side**:
`APPLICANT.job_id` references `JOB.job_id`. No third table is needed, because only an
**M:N** relationship requires one.*

*Two details worth stating in an answer. `job_id` in APPLICANT is a **foreign key, not part
of its primary key** — `applicant_id` alone identifies an applicant, which makes APPLICANT a
**strong entity**, not a weak one. And `joining_date` would be **NULL until the applicant is
actually hired**, which is exactly the kind of column a strict design would move into a
separate `APPOINTMENT` table to avoid storing nulls for every rejected candidate.*
- Cardinality **1:N** (Job : Applicant). Participation: Applicant **total** (must apply to one job), Job **partial** (a job may get no applicant yet).
- Tables: `Job(job_id PK, …)`, `Applicant(applicant_id PK, …, job_id FK)` → 2 tables.

#### (b) Library — library has many books; each book has many copies
```
   +------------------+
   |     LIBRARY      |
   | library_id   PK  |
   | name             |
   +--------+---------+
            |1
            | has
            |*
   +--------+---------+                      +--------------------+
   |       BOOK       |                      |       MEMBER       |
   | isbn         PK  |                      | member_id      PK  |
   | title            |                      | name               |
   | author           |                      +----------+---------+
   +--------+---------+                                 |1
            |1                                          | makes
            | has copies                                 |*
            |*                                 +---------+----------+
   +--------+------------------+      1      *|        LOAN         |
   |        BOOK_COPY          |--------------| loan_id         PK  |
   | isbn         PK, FK ----->|  is borrowed | issue_date          |
   | copy_no      PK           |      in      | due_date            |
   | status                    |              | isbn, copy_no   FK  |
   +---------------------------+              | member_id       FK  |
                                              +---------------------+

   BOOK_COPY is a WEAK ENTITY:  PK = (isbn, copy_no)  <- owner's key + partial key
```

*The library schema, and the piece that earns the marks is **BOOK_COPY**. A library owns
**several physical copies of the same title**, so `BOOK` (the title, identified by **ISBN**)
and `BOOK_COPY` (one shelf item) must be separate — a single table could not record that
copy 2 is on loan while copy 3 is available.*

*`BOOK_COPY` is a **weak entity**: `copy_no` is only a **partial key** (every book has a copy
1), so it cannot identify a row by itself. Its primary key is therefore the **owner's key
plus the partial key — (isbn, copy_no)** — which is the standard weak-entity conversion rule.
In ER notation a weak entity is drawn as a **double rectangle** with a **double diamond**
identifying relationship, and its existence depends on the owner: delete the BOOK and its
copies must go too.*

*Note also that **LOAN borrows a BOOK_COPY, not a BOOK** — you issue a physical item, not a
title — so its foreign key is the **composite (isbn, copy_no)**. A real system would add
`return_date` and keep historical loans rather than deleting them.*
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

## SQL Commands: DDL, DML, DCL, TCL, Views & Data Types (15, 27)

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

![SQL commands classification diagram showing the categories DDL, DML, DCL, TCL and DQL with the statements that belong to each](images/sql-command-types.webp)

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

## Normalization (1NF, 2NF, 3NF, BCNF) & Functional Dependency (19, 22)

### Why normalize?
- **Normalization** organises a database into smaller, well-structured tables to **reduce redundancy** and **prevent anomalies** (insertion, update and deletion problems) caused by repeated data.
- GfG calls normal forms "a set of progressive rules (design checkpoints)". Each higher form is stricter, and a higher form automatically satisfies all the lower ones.
- It is based on **functional dependency**: `X → Y` means knowing the value of `X` tells you the value of `Y`.
- **Real-life analogy:** a messy notebook where you write a friend's phone number on every page you mention them. If the number changes, you must fix every page — miss one and the notebook "lies". Normalization keeps the number in **one** place (a contacts page) and only refers to it elsewhere.

![Hierarchy of database normal forms drawn as nested circles: 1NF is the outermost, with 2NF inside it, then 3NF, then BCNF, then 4NF and 5NF innermost, showing that each form satisfies all the ones outside it](images/normalization-hierarchy.webp)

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

## Transactions, ACID Properties, States & Concurrency Control (22, 15)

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
![ACID properties diagram showing the four guarantees of a database transaction: Atomicity, Consistency, Isolation and Durability](images/acid-properties.webp)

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

## Relational Model & Relational Algebra (18, 3)

### The relational model
- Proposed by **E. F. Codd (1970)**. Data is organised into **relations** (tables): rows = **tuples**, columns = **attributes**.
- A **relation schema** names the relation and lists its attributes, e.g. `STUDENT(ROLL_NO, NAME, AGE)`.
- It is based on **set theory** and **predicate logic** — a relation is a *set* of tuples, so (in theory) there are no duplicate rows and row order does not matter.
- **Analogy:** an Excel sheet with strict rules — every column has a fixed type, every cell has one value, and one column (the key) never repeats.

![Relational model illustration showing a STUDENT relation laid out as a table with the attributes ROLL_NO, NAME, ADDRESS, PHONE and AGE as columns and student records as rows](images/relational-model.webp)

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

## Indexing & Query Optimization (B-Tree, B+ Tree) (7, 11)

### What is an index?
- An **index** is a data structure that speeds up finding rows, the same way a book's index helps find a topic without reading every page — without it, the DBMS must scan the whole table (a **full table scan**).
- An index stores **copies of the search-key column values** plus **pointers** to the actual rows (record or block address).

| Search key | Data reference (pointer) |
|---|---|
| 101 | block 7, row 2 |
| 102 | block 3, row 5 |
- Cost: an index **speeds up reads** (`SELECT`, `WHERE`, `JOIN`, `ORDER BY`), but **slows down writes** slightly (the index itself must be updated too) and uses extra storage.

![Example of a B-Tree of order 5, showing a root node, internal nodes and leaf nodes, each holding several keys in sorted order with child pointers between them](images/btree-structure.png)

*This is why database indexes are **shallow and wide** rather than deep. Each node holds **many keys**, so a tree holding millions of rows is only three or four levels tall — and since each level is one disk read, a lookup costs a handful of I/Os. A B-tree of order **m** keeps all leaves at the **same depth** (it is always balanced), and every node except the root is at least **half full**, which is what the split and merge operations maintain. The variant databases actually use for indexes is the **B+ tree**, and the difference is examinable: in a **B+ tree all the actual data pointers live in the leaves only**, the internal nodes hold **keys for navigation only**, and the **leaves are linked together in a chain** — which is what makes **range queries and ORDER BY** fast, since you find the start and then walk sideways. (Diagram: GeeksforGeeks, "Introduction of B-Tree".)*
B+ Trees keep all actual data in the **leaves**, which are linked together for fast range scans.

### How an index improves query performance
1. Without an index: `SELECT * FROM emp WHERE emp_id = 5000;` on 1,000,000 rows → read every block (≈ n comparisons).
2. With a B+ tree index: start at the **root**, compare keys, go down 3–4 levels to the **leaf**, follow the pointer → only a few disk reads (≈ log n).
3. Fewer **disk I/Os** = faster query. Sorted index also helps `ORDER BY`, `GROUP BY`, `MIN/MAX` and **joins** (the inner table is probed by index).
- **Index tuning** = choosing the right indexes for the real workload: add indexes on columns used in `WHERE`/`JOIN`/`ORDER BY`, use composite (multi-column) or covering indexes, drop unused/duplicate indexes, rebuild fragmented ones, and check the execution plan (not from GfG).

### Types of index
| Type | Description |
|---|---|
| **Dense index** | One index entry for **every** search-key value (every record) — fast, more space |
| **Sparse index** | Entries for only **some** records (e.g. first record of each block); find the block, then scan sequentially — less space |
| **Primary index** | Built on the **primary key** of a file that is physically sorted on that key; one entry per block (usually sparse) |
| **Clustered (clustering) index** | Data rows are **physically stored in the order** of the index key (often a non-primary key); only **one** per table |
| **Secondary / non-clustered index** | Separate structure pointing to rows; table is **not** reordered; many per table; usually dense |
| **Multilevel index** | Index on the index — the large index is split into smaller blocks so the outer level fits in main memory (B+ tree is a dynamic multilevel index) |
| **Unique index** | No duplicate key values; DBMS creates one **automatically** for a PRIMARY KEY / UNIQUE constraint |
| **Hash index** | Uses a hash function to map a key to a bucket |

#### Index attributes (how to judge an index)
Access types (exact value or range), access time, insertion time, deletion time, and **space overhead**.

### SQL commands
```sql
CREATE INDEX idx_emp_name ON employee (name);           -- normal (non-unique) index
CREATE UNIQUE INDEX idx_emp_email ON employee (email);  -- no duplicates allowed
CREATE INDEX idx_emp_dept_sal ON employee (dept_id, salary);  -- composite index
DROP INDEX idx_emp_name;                                -- syntax varies by DBMS
```
- `CREATE INDEX` builds an index on one or more columns of an **existing table**; it does not change the table's data. A table can have many indexes.
- When you declare `PRIMARY KEY`, the database server **automatically creates a unique index** on it.

### B-Tree vs B+ Tree
| Aspect | B-Tree | B+ Tree |
|---|---|---|
| Where is data stored? | Any node (internal or leaf) | **Only leaf** nodes |
| Internal nodes | Hold keys **and** data | Hold **only keys**, for navigation |
| Leaf nodes linked? | No | **Yes** — a linked list, great for range queries |
| Duplicate keys | Usually not allowed | Allowed in leaves (keys repeat in internal nodes) |
| Fan-out / order | Lower | Higher (more keys per node → shorter tree) |
| Best for | General in-memory structures | Database indexes, file systems |
- Because B+ Tree leaves are linked, a **range query** (`WHERE age BETWEEN 20 AND 30`) can jump to the first matching leaf and then just walk the linked list — no need to revisit internal nodes.

#### B+ tree node rules (order n)
- Internal node: `<P1, K1, P2, K2, …, Pc-1, Kc-1, Pc>` — at most **n pointers**, so at most **n − 1 keys**; at least ⌈n/2⌉ pointers (root at least 2).
- Leaf node: `<K1,D1>, …, <Kc-1,Dc-1>, Pnext` — at most **n − 1** keys, at least ⌈(n−1)/2⌉; all leaves at the **same level** (balanced).

### How indexing works (B+ tree operations)
1. Search starts at the **root**. 2. Compare the search key with keys in the node to choose the right child. 3. Repeat down to a **leaf**. 4. The leaf holds the key plus a **pointer to the actual row** on disk (or "record not found").
- **Insertion**: find the correct leaf, insert in sorted order; if the node overflows, **split** it and push the middle key up (for a leaf the key is **copied** up; for an internal node it is **moved** up).
- **Deletion**: remove the key from its leaf; if underfull, **borrow** from a sibling or **merge** nodes.

#### Worked example — build a B+ tree on emp_id with n = 4
n = 4 → max 4 pointers, **max 3 keys** per node. Insert emp_id: 10, 20, 30, 40, 50, 60, 70, 80.

| Step | Action | Tree after step |
|---|---|---|
| 10, 20, 30 | Fit in one leaf | `[10 20 30]` |
| 40 | Leaf overflows (4 keys) → split into `[10 20]` and `[30 40]`, copy 30 up | root `[30]`; leaves `[10 20] → [30 40]` |
| 50 | Goes to right leaf | leaves `[10 20] → [30 40 50]` |
| 60 | Overflow → `[30 40]` `[50 60]`, copy 50 up | root `[30 50]` |
| 70 | Right leaf | `[50 60 70]` |
| 80 | Overflow → `[50 60]` `[70 80]`, copy 70 up | root `[30 50 70]` |

```
                 [ 30 | 50 | 70 ]
         /          |        |         \
   [10 20] -> [30 40] -> [50 60] -> [70 80]   (leaves linked; each key points to its employee row)
```
- Search 60: root → 60 ≥ 50 and < 70 → third leaf → found. Range 25–55: go to leaf `[30 40]`, then walk right to `[50 60]`.
- (Example built using GfG insertion rules; the key list is our own.)

### Indexing vs hashing
| | Indexing (B+ Tree) | Hashing |
|---|---|---|
| Good for | Range queries (`>`, `<`, `BETWEEN`), sorted output | Exact-match lookups (`=`) |
| Order preserved? | Yes | No |
| Structure | Balanced tree | Hash table with buckets |
| Lookup cost | O(log n) | O(1) on average |

#### Hashing methods (how a hash table is used in a database)
- **Hash function** `h(key)` (e.g. `key mod number_of_buckets`) gives the **bucket** address where the record is stored; to find the record, compute `h(key)` again and go straight there.
- **Static hashing** — fixed number of buckets; good when the record count is stable; degrades as data grows.
- **Dynamic / extendible hashing** — buckets split and a directory (with global depth) grows on demand.
- **Collision (overflow) handling:** **chaining** / open hashing (linked list of records in the bucket); **open addressing** / closed hashing — linear probing, quadratic probing, double hashing.
- Example: 4 buckets, h(k) = k mod 4. Keys 13, 22, 17 → 13 mod 4 = 1, 22 mod 4 = 2, 17 mod 4 = 1 → collision with 13 → chain 17 after 13 in bucket 1.

### File organization (related MCQ)
- **Cluster file organization**: related records of **different relations** (e.g. a department and its employees) are stored in the **same block** to make joins fast (not from GfG pages fetched here).
- Other organizations: heap (unordered), sequential (sorted), hash.

### Sorting vs indexing
| Sorting | Indexing |
|---|---|
| Physically rearranges the rows in order | Keeps a separate structure pointing to rows |
| Only **one** order at a time | **Several** indexes on different columns at once |
| Expensive to redo after every insert | Index updated incrementally |
| No extra structure | Extra storage needed |

### Advantages and disadvantages
| Advantages | Disadvantages |
|---|---|
| Much faster searches and range queries; fewer disk I/Os | Extra disk space used |
| Faster `JOIN`s, sorting and `ORDER BY` | Slower `INSERT`/`UPDATE`/`DELETE` (index must update too) |
| Enforces uniqueness (unique index) | Needs maintenance (rebuild, statistics) |
| Speed stays good as the table grows | Too many indexes can hurt write-heavy workloads |
- **Does indexing always help?** No — on a **small table**, or on a column with very **few distinct values** (like a gender column), on queries that read most of the table, or on write-heavy tables, an index adds overhead without much benefit, and the optimizer may ignore it anyway.

### Primary key, foreign key and index — relationship
- **Primary key** uniquely identifies a row → the DBMS automatically builds a **unique index** on it.
- **Foreign key** references another table's primary key → indexing the FK column speeds up joins and parent-row deletes.
- So keys define **correctness rules**; indexes provide **speed**; PK = constraint + automatic index.

### Common exam traps & quick MCQ facts
- Index speeds up **data retrieval (SELECT / search)**, not insertion.
- Only **one clustered index** per table; many non-clustered.
- Dense = entry per record; sparse = entry per block.
- B+ tree: data only in leaves; leaves linked → best for **range queries**.
- Hashing is best for **equality** search; poor for range search.
- PRIMARY KEY / UNIQUE constraint → **unique index created automatically**.
- Cluster file organization stores related records of different tables in the **same block**.
- B+ tree of order n: max n pointers, n − 1 keys per node.
- Multilevel index exists because a big single-level index doesn't fit in memory.
- Indexes add storage and maintenance overhead — never "always faster".

### How to answer the previous questions
- **"What is indexing / purpose / usages / functionality?"** → definition + book analogy + how-it-improves steps + advantages.
- **"How indexing improves query performance / index tuning"** → full scan vs log n tree search, fewer disk I/Os; tuning list.
- **"Types of index" (Bangla too)** → types table: dense, sparse, primary, clustered, secondary, multilevel.
- **"Indexing and hashing methods"** → index types + hashing methods (static, dynamic, chaining, probing) + comparison table.
- **"How hashtable is used in database?"** → hash function → bucket; mod example; collision handling.
- **"Construct a B+ tree with n=4"** → state max 3 keys/node, insert keys in order, split and copy middle key up; draw final tree like the worked example.
- **"Sorting vs indexing"** → comparison table.
- **"PK, FK and indexing relationship; does indexing always make apps faster?"** → relationship section + "no" with reasons.
- **MCQs (CREATE INDEX, auto-created index, cluster organization, index speeds up)** → SQL section and traps list.

*Source (GfG): Introduction of B+ Tree, Indexing in Databases, Hashing in DBMS — https://www.geeksforgeeks.org/dbms/introduction-of-b-tree/ , https://www.geeksforgeeks.org/dbms/indexing-in-databases-set-1/ , https://www.geeksforgeeks.org/dbms/hashing-in-dbms/*

**Previous MCQ questions:**
- **Which of the following statements about indexes is TRUE?** *[Coaching Exam: BB AD (ICT) EXAM TWO]*
- **Which one make data access from a database faster?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*
- **Related records of the different relations can be stored on the same block using which file organization technique?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*
- **Which of the following is correct for the Create index command?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*
- **Database index speeds up-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*
- **Which of the following index is automatically created by the database server when an object is created?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*
- **Related records of the different relations can be stored on the same block using which file organization technique?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*

**Previous Written questions:**
- **How indexing improve query performance?** *[Bangladesh Satellite Company Limited Assistant Engineer (CSE) 23.08.2025 compact it 1431 (ET: BUET)]*
- **Briefly describe primary key, foreign key and indexing in relational database and their relationship. Do you think database indexing always makes applications faster? Explain your answer.**
- **অথবা, (ক) Indexing এবং Hashing এর পদ্ধতিগুলো বর্ণনা করুন** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 612 (ET: N/A)]*
- **How does index tuning help in improving query performance?** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 747 (ET: N/A)]*
- **Construct a B+ tree index structure on emp_id for the given relation employee as shown below with n=4.** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 824 (ET: BUET)]*
- **What is Indexing? Write down the usages of Indexing.** *[RAKUB Assistant Database Administrator 2020 compact it 1015 (ET: E-Zone)]*
- **(খ) Database এর ক্ষেত্রে Indexing এর কার্যকারিতা বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1096 (ET: N/A)]*
- **(ক) Sorting and Indexing-এর মধ্যে পার্থক্য লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1096 (ET: N/A)]*
- **What is the purpose of index in database?** *[DESCO Assistant Engineer (CSE) 2016 compact it 1267 (ET: N/A)]*
- **How hashtable is used in database?** *[DESCO Assistant Engineer (CSE) 2016 compact it 1267 (ET: N/A)]*
- **সূচকের ধরন কি? এখানে প্রশ্নের উত্তর বিষয়ভিত্তিক প্রকার লেখ।** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

## Data Warehousing, OLAP vs OLTP & Data Mining (9, 9)

### Big picture in one line
- **Database (OLTP)** records what happens every second → **data warehouse** collects and cleans the history from many databases → **OLAP** slices it for reports → **data mining** digs out hidden patterns → **BI dashboards** show it to managers.

### Database vs Data Warehouse vs Data Mining
| | Database (OLTP) | Data Warehouse (OLAP) | Data Mining |
|---|---|---|---|
| What it is | Store for current operational data | Central repository of integrated, historical data | A **process / technique** of finding patterns |
| Purpose | Run day-to-day operations | Support analysis & decisions | Find hidden **patterns** in data |
| Data | Current, detailed | Historical, summarised, from many sources | Large historical/warehouse data |
| Operations | Insert, update, delete, read | Mostly read (load in batches) | Classification, clustering, association |
| Example | ATM withdrawal record | Yearly sales trend report | "Customers who buy X also buy Y" |
| Real bank example | Core banking system posting today's deposits | 10 years of deposits from all branches, ATM and mobile banking | Detecting fraud patterns or which customers are likely to take a loan |

![Data warehouse architecture diagram showing operational source systems feeding an ETL layer, which loads the central data warehouse, with data marts and OLAP analysis and reporting tools on top](images/data-warehouse-architecture.webp)

*Follow the arrows left to right. **Operational (OLTP) systems** are the day-to-day databases. **ETL — Extract, Transform, Load** pulls data out of them, cleans and conforms it (fixing formats, removing duplicates, resolving conflicting codes), and loads it into the **warehouse**. **Data marts** are subject-specific slices for one department, and **OLAP** tools sit on top for analysis. The distinction that gets examined: **OLTP is for running the business** — many small, short, write-heavy transactions, highly **normalised**; **OLAP is for understanding the business** — few, large, read-heavy analytical queries over historical data, deliberately **denormalised** into **star or snowflake schemas** so that fewer joins are needed. A warehouse is **subject-oriented, integrated, time-variant and non-volatile** (Inmon's four properties). (Diagram: GeeksforGeeks, "Data Warehousing".)*

### Data warehouse
- **Definition (GfG):** collecting, integrating, storing and managing data from **multiple sources** in a **central repository** to give clean, consistent, timely data for decision-making. Term popularised by **Bill Inmon** (not from GfG).
- **Why we need it:** operational databases are busy with transactions and hold only current data in many separate systems; managers need one place with **history** to see trends, without slowing down the live system.

#### Four characteristics (Inmon's definition)
| Characteristic | Meaning |
|---|---|
| **Subject-oriented** | Organised around business subjects (customer, sales, loans), not applications |
| **Integrated** | Data from many sources converted to one consistent format (e.g. "M/F" vs "1/0") |
| **Time-variant** | Keeps historical data (5–10 years) for trend analysis |
| **Non-volatile** | Data is loaded and read, not updated/deleted in day-to-day work |

#### Components / architecture
1. **Data sources** — operational databases, files, external feeds.
2. **ETL (Extract, Transform, Load)** — extract from sources, clean and transform into a common format, load into the warehouse. **Data cleaning** happens here.
3. **Warehouse database** — the central store (often star schema).
4. **Metadata** — "data about data": source, structure, meaning, refresh time.
5. **Data marts** — **small logical units / subsets** of the warehouse for one department (e.g. a loan data mart).
6. **OLAP tools** — multidimensional analysis.
7. **End-user tools** — reporting, dashboards, BI tools.
- Classic **three-tier architecture**: bottom tier = warehouse database server; middle tier = OLAP server; top tier = front-end query/report/mining tools (not from GfG page).

```
 Sources (core banking, ATM, cards, HR) --ETL--> [ Data Warehouse ] --> Data marts (Loans, Cards)
                                                         |
                                       OLAP server (middle tier)
                                                         |
                                Reports / dashboards / data mining (top tier)
```

#### Types of data warehouse
Enterprise Data Warehouse (EDW), Operational Data Store (ODS), Data Mart, Cloud, Big Data, Virtual, Hybrid, Real-time.

#### Advantages and disadvantages
| Advantages | Disadvantages |
|---|---|
| Faster, smarter decision-making | High upfront cost |
| One consistent, high-quality version of data | Needs skilled staff |
| Historical trend analysis and forecasting | Long setup and integration time |
| Takes analytical load off live OLTP systems; scalable | Complex data integration; data may be slightly out of date |

### Data warehouse structure: fact table & dimension table
- A **fact table** holds the measurable numbers (sales amount, quantity) plus foreign keys to dimension tables. It is large and grows fast.
- **Dimension tables** hold the descriptive context (product, time, customer, location). They are smaller.
- This layout is called a **star schema**: one fact table in the middle, dimension tables around it like points of a star. Relationship **dimension → fact is one-to-many** (one product appears in many sales rows).
- **Snowflake schema**: dimension tables are further normalized into sub-tables. **Fact constellation (galaxy)**: several fact tables share dimensions (not from GfG page).

**Example — bank star schema:**
```
            Dim_Time(time_id, day, month, quarter, year)
                          |
Dim_Branch(branch_id,  -- Fact_Transaction(time_id, branch_id, customer_id,
 name, district)          product_id, amount, txn_count)  -- Dim_Customer(customer_id, name, segment)
                          |
            Dim_Product(product_id, type: savings/loan/card)
```
- Query example: "total deposit per district per quarter in 2025" = SUM(amount) from the fact table grouped by Dim_Branch.district and Dim_Time.quarter.

### OLTP vs OLAP
| Aspect | OLTP | OLAP |
|---|---|---|
| Full name | Online Transaction Processing | Online Analytical Processing |
| Transactions | Many, short (INSERT/UPDATE/DELETE) | Few, complex (aggregations) |
| Data | Current | Historical |
| Normalization | Highly normalized (3NF, entity model) | Often **de-normalized** (star schema) |
| Speed | Fast for single-record operations | Slower, but built for big aggregate queries |
| Database size | Smaller (GB) | Bigger (TB) |
| Users | Clerks, bank tellers, clients | Managers, analysts |
- **Example (OLTP)**: an online ticket booking system processing many small seat-reservation transactions.
- **Example (OLAP)**: comparing this month's sales to last month's, across all branches.

#### OLAP operations on a data cube
| Operation | What it does | Example |
|---|---|---|
| **Roll-up** | Summarise to a higher level | Month → Quarter, City → Country |
| **Drill-down** | Go to more detail (opposite of roll-up) | 2024 → Q1 → January |
| **Slice** | Fix **one** dimension to one value | Time = "Q1" |
| **Dice** | Filter on **two or more** dimensions → sub-cube | Location ∈ {Dhaka, Ctg}, Time ∈ {Q1, Q2} |
| **Pivot (rotate)** | Swap axes to see the data another way | Rows = product, columns = branch → reversed |
- OLAP types: **ROLAP** (relational tables), **MOLAP** (multidimensional cube storage), **HOLAP** (hybrid).

### Data mining
- **Data mining** = the essential step where **intelligent methods** are applied to find useful **patterns** hidden in large amounts of data (also called knowledge discovery).
- **Data cleaning** removes errors, noise, duplicates and missing/inconsistent values **before** mining, so results are trustworthy.

#### Stages of data mining (KDD process)
1. **Data cleaning** — remove noise and inconsistent data.
2. **Data integration** — combine multiple sources.
3. **Data selection** — pick the data relevant to the task.
4. **Data transformation** — normalize, aggregate, reduce into mining-ready form.
5. **Data mining** — apply algorithms to extract patterns.
6. **Pattern evaluation** — keep only interesting, useful patterns.
7. **Knowledge presentation** — visualise/report the knowledge.
(GfG's KDD page groups these into 5 stages: selection → cleaning/preprocessing → transformation/reduction → mining → evaluation/interpretation.)
- **KDD vs data mining:** KDD is the whole discovery process; data mining is one step inside it.

#### Data mining techniques
| Technique | Example |
|---|---|
| Classification | Approve / reject a loan application |
| Clustering | Group customers into segments |
| Association rules | "Bread → butter" market-basket |
| Regression / prediction | Forecast next month's deposits |
| Anomaly (outlier) detection | Spot a fraudulent card transaction |

### Database tuning (Bangla written question)
- **Database tuning** = adjusting the database design, indexes, queries, memory/buffer settings and hardware so the database runs **faster and more efficiently** (e.g. adding an index, rewriting a slow query, partitioning a big table) (not from GfG).
- **Database mining** = data mining applied to data stored in a database/warehouse to discover patterns.

### Big Data
- **Big Data** = data so large, fast or varied that normal databases and tools cannot store/process it efficiently.
- Characteristics (the "V"s): **Volume** (huge amount), **Velocity** (fast-arriving), **Variety** (structured, semi-structured, unstructured — text, video, logs), plus commonly **Veracity** (trustworthiness) and **Value** (usefulness).
- Tools: **Hadoop** (HDFS storage + MapReduce processing; written mainly in **Java**), Spark, NoSQL databases.
- **Dark data** = data an organisation collects and stores but **never uses** for analysis or decisions (e.g. old logs, unused CCTV footage) (not from GfG).

### Business Intelligence (BI)
- **BI** uses dashboards, reports and OLAP tools built on the warehouse to help managers make decisions — combining data from multiple source systems (sales, HR, finance) into one place.
- BI reporting analyses are performed using **OLAP tools / reporting tools on a data warehouse**.

#### Building a BI dashboard for a bank (written question)
1. **Sources:** core banking (CBS), ATM/POS switch, mobile/internet banking, card system, loan system, HR, call-center CRM.
2. **Capture & aggregate:** ETL jobs (nightly batch) or change-data-capture / streaming for near real-time → staging area → cleaning (fix codes, remove duplicates) → load into warehouse / branch-wise data marts.
3. **Model:** star schema with fact tables (transactions, loans, deposits) and dimensions (time, branch, customer, product).
4. **Analyse:** OLAP cubes, KPIs — deposit growth, NPL (non-performing loan) ratio, CASA ratio, ATM uptime, branch profitability.
5. **Visualise:** tools like Power BI, Tableau, Oracle BI, Qlik (not from GfG); role-based dashboards with drill-down from head office → division → branch.
6. **Govern:** metadata, data-quality checks, access control.

### Common exam traps & quick MCQ facts
- Data warehouse = **subject-oriented, integrated, time-variant, non-volatile**.
- Data warehousing is used for **decision support / analysis (BI)**, not daily transactions.
- Small departmental subsets of a warehouse = **data marts**.
- ETL = **Extract, Transform, Load**; cleaning happens in the Transform stage.
- Finding useful patterns in data = **data mining** (KDD).
- Star schema: **fact table in centre**; dimension-to-fact is **one-to-many**.
- OLTP → normalized, many short transactions; OLAP → de-normalized, few complex queries.
- Roll-up ↔ drill-down are opposites; slice = 1 dimension, dice = 2+ dimensions.
- Hadoop is written in **Java**.
- Dark data = collected but unused data.
- Metadata = data about data.

### How to answer the previous questions
- **"Differentiate database, data warehouse, data mining with real example"** → 3-column table + bank example row.
- **"What is a data warehouse? why needed? advantages"** → definition, 4 characteristics, why-needed paragraph, advantages table.
- **"Explain data warehouse with figure; fact and dimension tables with example"** → architecture ASCII figure + star schema example.
- **"Data mining and data warehousing — relation and benefits"** → warehouse supplies clean integrated data, mining extracts patterns from it; benefits of both.
- **"Stages of data mining"** → 7 KDD steps.
- **"Big data and its characteristics"** → definition + 5 Vs + Hadoop.
- **"Database tuning and database mining"** → the two short definitions.
- **"BI dashboard for a bank / BI model scenario"** → 6-step bank BI pipeline.
- **MCQs** → use the traps list (data cleaning, data marts, Hadoop, star schema 1:N, dark data, BI uses OLAP).

*Source (GfG): Data Warehousing, Online Transaction Processing (OLTP) and Online Analytic Processing (OLAP), OLAP Operations in DBMS, KDD Process in Data Mining — https://www.geeksforgeeks.org/dbms/data-warehousing/ , https://www.geeksforgeeks.org/dbms/online-transaction-processing-oltp-and-online-analytic-processing-olap/ , https://www.geeksforgeeks.org/dbms/olap-operations-in-dbms/ , https://www.geeksforgeeks.org/dbms/kdd-process-in-data-mining/*

**Previous MCQ questions:**
- **Where is data warehousing used?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 22 (ET: BIBM)]*
- **What is the use of data cleaning?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*
- **Small logical units where data warehouse hold large amounts of data is known as ______.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*
- **Which of the following is an essential process in which the intelligent methods are applied to extract data patterns?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*
- **Hadoop written in which language?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*
- **Business Intelligence (BI) reporting analyses can be performed using** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*
- **A star schema has what type of relationship between a dimension and fact table?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*
- **Finding useful pattern from the data in a database is known as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)]*
- **Dark data represents ________.** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*

**Previous Written questions:**
- **Differentiate among Database, Data Warehouse and Data Mining with real world example.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 517 (ET: MIST)]*
- **Discuss different tools and techniques to develop a Business Intelligence Dashboard for a bank. How can data be captured and aggregated from various sources within the bank to monitor the business performance?** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 519 (ET: MIST)]*
- **Software scenario question- Business Intelligence Model** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 521 (ET: MIST)]*
- **(খ) Big data বলতে কি বুঝায়? Big data এর বৈশিষ্ট্যগুলো লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 766 (ET: N/A)]*
- **Write down different stage of data mining?** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1055 (ET: AUST)]*
- **Database tuning and database mining বলতে কী বোঝেন?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1077 (ET: N/A)]*
- **(ক) Data Mining and Data Warehousing বলতে কী বোঝায়? এদের মধ্যে সম্পর্ক কী? এদের উপকারিতা কী?** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1095-1096 (ET: N/A)]*
- **What is Data warehouse? Why We Need Data Warehouse? Advantages of Data warehousing.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162 (ET: N/A)]*
- **Explain data warehouse with figure. Describe fact table and dimension table with example.** *[ICT Ministry Assistant Programmer 2017 compact it 1243-1244 (ET: N/A)]*

## SQL Query Output Tracing & Analysis (9, 8)

### What this topic tests
- These questions give a table and one or more SQL statements, and ask **what result set comes out** — testing whether a student can mentally "run" a query step by step, in the same logical order it is actually evaluated: `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT`.
- GfG note: this is the **logical** order. The real execution plan is chosen by the **query optimizer**, but the result is always the same as if this order were followed.

**Trace any query by walking these seven stages in this order, writing down the intermediate
result each time:**

| # | Stage | What leaves this stage |
|---|---|---|
| 1 | **FROM / JOIN** | the combined row set — work out the join result **first** |
| 2 | **WHERE** | fewer **rows** (no aggregates allowed here) |
| 3 | **GROUP BY** | one row **per group** |
| 4 | **HAVING** | fewer **groups** (aggregates allowed) |
| 5 | **SELECT** | the chosen columns; aggregates are computed here |
| 6 | **DISTINCT** | duplicate rows removed |
| 7 | **ORDER BY → LIMIT** | sorted, then truncated — **sorting happens before limiting** |

**The join behaviour you must know cold**, because step 1 decides everything after it:

| Join | Keeps |
|---|---|
| **INNER JOIN** | only rows that **match in both** tables |
| **LEFT JOIN** | **all left rows**; unmatched right columns come back **NULL** |
| **RIGHT JOIN** | all right rows, unmatched left columns NULL |
| **FULL OUTER JOIN** | all rows from both sides |
| **CROSS JOIN** | every combination — **m × n rows** |

**The traps that produce wrong traced output.** A **`WHERE` condition on the right table of
a LEFT JOIN silently turns it into an INNER JOIN**, because NULL fails the comparison — put
that condition in the `ON` clause instead. **NULL is not equal to anything, not even NULL**,
so you must use `IS NULL` / `IS NOT NULL`, and any arithmetic involving NULL yields NULL.
**`COUNT(*)` counts NULL rows but `COUNT(col)` does not.** And a **subquery in `WHERE` runs
first** — a correlated subquery, which references the outer query, re-runs **once per outer
row**, which is both the slow case and the one that is easiest to trace wrongly.

### How to trace a query by hand
1. Start from the table(s) in `FROM`.
2. Apply any `JOIN` — decide how many rows come out (inner join drops non-matches; outer joins keep them with `NULL`).
3. Apply `WHERE` — remove rows that fail the condition. (Aggregates are **not** allowed here.)
4. If `GROUP BY` is present, bundle rows sharing the same group value; then apply aggregate functions per group.
5. Apply `HAVING` to remove whole groups that fail its condition.
6. Only now pick the final columns listed in `SELECT` (column aliases are created here, so `WHERE` cannot use them, but `ORDER BY` can).
7. Apply `DISTINCT`/`ORDER BY`/`LIMIT` last.
- **Tip:** write the intermediate table on paper after every step. Most mistakes come from skipping a step in your head.

### Sample table used below — `Employee`
| id | name | dept | salary | bonus |
|---|---|---|---|---|
| 1 | Asif | IT | 50000 | 5000 |
| 2 | Bina | HR | 40000 | NULL |
| 3 | Chitra | IT | 60000 | 2000 |
| 4 | Dipu | Sales | 35000 | NULL |
| 5 | Eva | HR | 45000 | 3000 |

### Worked example 1 — WHERE + GROUP BY + HAVING + ORDER BY
```sql
SELECT dept, COUNT(*) AS n, AVG(salary) AS avg_sal
FROM Employee
WHERE salary > 36000
GROUP BY dept
HAVING COUNT(*) >= 2
ORDER BY avg_sal DESC;
```
1. WHERE removes Dipu (35000) → 4 rows left.
2. GROUP BY dept → IT {50000, 60000}, HR {40000, 45000}.
3. HAVING COUNT(*) ≥ 2 → both groups stay.
4. SELECT → IT: n = 2, avg = 55000; HR: n = 2, avg = 42500.
5. ORDER BY avg DESC → **IT (2, 55000)** first, then **HR (2, 42500)**.

### Worked example 2 — NULL and COUNT (the "largest value" type)
| Query | Result | Why |
|---|---|---|
| `SELECT COUNT(*) FROM Employee;` | 5 | Counts rows, NULLs included |
| `SELECT COUNT(bonus) FROM Employee;` | 3 | Ignores NULL bonuses |
| `SELECT COUNT(DISTINCT dept) FROM Employee;` | 3 | IT, HR, Sales |
| `SELECT SUM(bonus) FROM Employee;` | 10000 | NULLs skipped |
| `SELECT AVG(bonus) FROM Employee;` | 3333.33 | 10000 / **3**, not / 5 |
| `SELECT MAX(salary) FROM Employee;` | 60000 | |
- To find "which statement gives the largest value", compute every option this way — remember `COUNT(*)` ≥ `COUNT(col)` ≥ `COUNT(DISTINCT col)`, and aggregates ignore NULL.

### Worked example 3 — ANY / ALL on a UNIQUE, non-NULL column (classic MCQ)
Table `Employee` has **10 rows** and a non-NULL, **UNIQUE** `salary` column.
```sql
SELECT * FROM Employee WHERE salary > ANY (SELECT salary FROM Employee);
```
- `> ANY` means "greater than **at least one**" = greater than the **minimum**. Every row except the lowest salary qualifies → **9 rows**.
- `salary > ALL (SELECT salary …)` = greater than the **maximum** (including itself) → **0 rows**.
- `salary >= ALL (…)` → only the maximum → **1 row**. `salary < ANY (…)` → everyone except the maximum → 9 rows.
- `WHERE salary = <value>` on a UNIQUE column returns **at most one** row.

### Worked example 4 — functions
| Expression | Output | Rule |
|---|---|---|
| `ROUND(232.420, -2)` | **200** (SQL Server shows 200.000) | Negative position rounds to the **left** of the decimal point: nearest hundred |
| `ROUND(13.134, -1)` | 10 | Nearest ten (GfG example) |
| `ROUND(232.420, 1)` | 232.4 | One decimal place |
| `ROUND(250, -3)` | 0 | Nearest thousand → 0 (250 < 500) |
| `UPPER('dbms')` / `LENGTH('bank')` | DBMS / 4 | String functions |
| `TIMESTAMPDIFF(YEAR, '1995-05-01', '2022-11-25')` | 27 | MySQL: whole years between two dates |
- Example of a date-based trace: `SELECT name FROM Staff WHERE TIMESTAMPDIFF(YEAR, dob, CURDATE()) > 25;` → names of staff older than 25; count how many birth dates satisfy it (e.g. "returns total 3 rows").

### Worked example 5 — subquery and LIKE
```sql
SELECT name FROM Employee
WHERE salary > (SELECT AVG(salary) FROM Employee)   -- avg = 46000
  AND name LIKE '%a';
```
- Inner query first: AVG = (50000+40000+60000+35000+45000)/5 = 46000.
- Salary > 46000 → Asif, Chitra. Name ends with "a" → **Chitra**.

### Row-count questions (JOIN types)
- For two tables with `m` and `n` rows: **Inner Join** returns only the matching pairs. **Left Outer Join** returns at least `m` rows (every left row, matched or padded with NULL). **Right Outer Join** returns at least `n` rows. **Full Outer Join** returns every row from both sides, matched where possible.
- A **Cartesian Product / CROSS JOIN** with no matching condition returns `m × n` rows.

**Worked example 6.** `A(id)` = {1, 2, 3, 4}, `B(id)` = {3, 4, 5, 6, 7}; join on `A.id = B.id` (keys unique):

| Join | Rows | Detail |
|---|---|---|
| Inner | **2** | 3, 4 |
| Left outer | **4** | 3, 4 matched + 1, 2 with NULL |
| Right outer | **5** | 3, 4 matched + 5, 6, 7 with NULL |
| Full outer | **7** | 2 matched + 2 left-only + 3 right-only |
| Cross | **20** | 4 × 5 |
- Formula when keys are unique: Inner = k (matches); Left = m; Right = n; Full = m + n − k.
- If keys **repeat**, each match multiplies: a key appearing 2 times in A and 3 times in B gives **6** joined rows.

### Worked example 7 — "write the query for this output" (reverse direction)
Tables `Students(roll, name)` and `Marks(roll, subject, mark)`.
- "Names of students with total mark above 150":
```sql
SELECT s.name, SUM(m.mark) AS total
FROM Students s JOIN Marks m ON s.roll = m.roll
GROUP BY s.name
HAVING SUM(m.mark) > 150;
```
- "Students who have no marks entered": `SELECT s.name FROM Students s LEFT JOIN Marks m ON s.roll = m.roll WHERE m.roll IS NULL;`
- Approach: look at the output columns (→ SELECT), the rows kept (→ WHERE/HAVING), and whether numbers are per group (→ GROUP BY).

### Worked example 8 — a sequence of statements ("output after all queries")
```sql
CREATE TABLE t (x INT);
INSERT INTO t VALUES (1), (2), (3);
UPDATE t SET x = x * 10 WHERE x > 1;   -- rows: 1, 20, 30
DELETE FROM t WHERE x = 20;            -- rows: 1, 30
SELECT SUM(x) FROM t;                  -- 31
```
- Apply each statement to the table in order; keep a running copy of the table.
- If a transaction is involved: changes after the last `COMMIT` that are followed by `ROLLBACK` disappear.

### Common exam gotchas in output tracing
- `SELECT ROUND(232.420, -2)` — a **negative** rounding position rounds to the left of the decimal point (to the nearest hundred), not the right.
- `WHERE column = value` on a **UNIQUE, non-NULL** column returns **at most one** row.
- Comparing to `NULL` with `=` never matches — `WHERE col = NULL` returns **nothing**; the correct test is `IS NULL`.
- Any arithmetic with NULL gives NULL: `salary + bonus` is NULL for Bina and Dipu (use `COALESCE(bonus, 0)`).
- A `GROUP BY` query's `SELECT` list may only contain columns that are either **grouped on** or wrapped in an **aggregate function** — anything else is undefined/invalid in strict SQL.
- `WHERE` cannot contain aggregates — `WHERE COUNT(*) > 2` is an error; use `HAVING`.
- `NOT IN (subquery)` returns **no rows** if the subquery contains a NULL.
- `DISTINCT` applies to the whole selected row, not just the first column.
- `ORDER BY` without `ASC/DESC` sorts **ascending**; NULLs sort first or last depending on the DBMS.
- `LIKE 'a%'` = starts with a; `'%a'` = ends with a; `'_a%'` = second letter a.
- Read the query for what it **actually says**, not what it seems to intend — e.g. `SELECT * FROM t WHERE a > b > c` does not mean "a>b and b>c" the way it might in maths; each `SELECT`/`WHERE` still follows normal SQL evaluation rules for the DBMS in question.

### Common exam traps & quick MCQ facts
- Logical order: FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.
- `> ANY` = greater than the minimum; `> ALL` = greater than the maximum.
- COUNT(*) counts NULL rows; COUNT(col) does not.
- AVG ignores NULLs in both numerator and denominator.
- ROUND(x, −n) rounds to tens/hundreds; result 0 if n exceeds the digits.
- Cross join rows = m × n; full outer (unique keys) = m + n − matches.
- A query that "does" something: describe it in plain English (e.g. "lists departments with more than 2 employees").

### How to answer the previous questions
- **"Table Employee has 10 records… UNIQUE salary… the SQL statement returns how many rows?"** → identify ANY/ALL/=; use worked example 3.
- **"What does this query do?" / "Analyze the code"** → trace in logical order and write a one-sentence English meaning.
- **ROUND(232.420, −2)** → 200 (200.000).
- **"Find the output for the SQL statement on table Employee"** → write intermediate tables step by step (examples 1, 5).
- **"Which SQL statement gives the largest value?"** → compute every aggregate; remember NULL rules (example 2).
- **"How many rows for inner / left / right / full outer join?"** → count matches; use the table and formula in example 6.
- **"Write the output of given queries and the queries for given outputs"** → examples 1–7 (forward and reverse).
- **"Output after running all the following queries"** → apply statements one by one (example 8).
- **"Loan Records… output" / timestampdiff staff question** → filter rows by the condition, then count/aggregate.

*Source (GfG): Order of Execution of SQL Queries, Inner Join vs Outer Join, SQL Server ROUND() Function; built on the same SELECT/aggregate/subquery mechanics as the SQL Queries topic — https://www.geeksforgeeks.org/sql/order-of-execution-of-sql-queries/ , https://www.geeksforgeeks.org/dbms/inner-join-vs-outer-join/ , https://www.geeksforgeeks.org/sql/round-function-in-sql-2/ , https://www.geeksforgeeks.org/sql/sql-select-query/ , https://www.geeksforgeeks.org/sql/aggregate-functions-in-sql/. ANY/ALL row-count and NOT IN-with-NULL rules are standard SQL exam facts (not from GfG pages fetched here).*

**Previous MCQ questions:**
- **Table employee has 10 records. It has a non-NULL SALARY column which is also UNIQUE. The SQL statement:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
- **The SQL statement** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 111 (ET: N/A)]*
- **What does this query do?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*
- **What will be the output of the following SQL "Select Round (232.420, -2) AS Round Value"?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)]*
- **Consider the following relational data table, Employee. Now, find the output for the following SQL Statement?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*
- **Table Employee has 10 records. It has a non-NULL SALARY column which is also UNIQUE. The SQL statement** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*
- **Following table shows the delivery record of an online shop. Which of the SQL statements results in the largest value?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 91 (ET: N/A)]*
- **Consider the following Employee Table and the SQL query given:** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)]*
- **Following table shows the delivery record of an online shop. Which of the SQL statements results in the largest value?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)]*

**Previous Written questions:**
- **Given the following two tables (Students and Marks) in a database, write down the output of the given SQL queries and write down the SQL queries for the outputs:** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1344 (ET: N/A)]*
- **How many row will return when we do i) Inner Join ii) Left Outer Join iii) Right Outer join and v) Full Outer join.** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 392 (ET: BUET)]*
- **Analize the following code:**
- **Analyze the output of the following SQL :** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 543 (ET: MIST)]*
- **This returns the names of the staff where timestampdiff is greater than 25 so it returns total 3 rows.** *[Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)]*
- **What will be the output after running all the following queries?** *[BCC Assistant Programmer 12.02.2021 compact it 813 (ET: BUET)]*
- **Database table by name Loan Records is given below: What is the output of the following SQL query?** *[BAUST Assistant Programmer 2021 compact it 919-920 (ET: N/A)]*
- **What dose following query do?** *[DESCO Assistant Engineer (CSE) 2016 compact it 1267 (ET: N/A)]*

## PL/SQL & Database Triggers (7, 7)

### What is PL/SQL?
- **PL/SQL** (Procedural Language/SQL) is Oracle's extension of SQL that adds **procedural** features: variables, loops, conditions, and error handling, letting many SQL statements run together as one program block.
- **Why it exists:** plain SQL can say *what* data you want, but it cannot say "for each customer, if balance > 1 lakh then add 5% interest, else add 3%". PL/SQL adds that programming logic **inside the database**.
- The **PL/SQL engine runs inside the Oracle database engine**; a whole block is sent in **one request**, so network traffic is reduced.

#### Features
- Block structure; procedures, functions, **packages** (groups of related procedures/functions), triggers, cursors.
- Variables, constants, `IF`, `CASE`, `LOOP`, `WHILE`, `FOR`.
- **Exception handling** for run-time errors.
- Reusable stored code → better performance and security.

![PL/SQL structure: PL/SQL comprises the PL/SQL Block, the PL/SQL Engine and the Database Server, and the block itself consists of DECLARE, BEGIN, EXCEPTION and END sections](images/plsql-block-gfg.webp)

***PL/SQL is procedural SQL** — Oracle's extension adding variables, `IF`, loops, cursors and exception handling to a language that otherwise has none. Its unit is the **block**, with four sections in a fixed order: **`DECLARE`** (variables and cursors — **optional**), **`BEGIN`** (the executable logic — **the only required part**), **`EXCEPTION`** (error handling — **optional**) and **`END;`**. A block with no name is **anonymous** and runs once; give it a name and it becomes a **procedure** (performs an action) or a **function** (**must return a value**).

**Why use it at all** is the examined point: plain SQL sends **one statement at a time** across the network, while a PL/SQL block sends **the whole procedure at once** and the **PL/SQL engine** executes it inside the server — far fewer round trips, and the logic lives with the data where every application shares it.

A **trigger** is a block that **fires automatically** when a specified event happens on a table, and its definition carries three choices: the **event** (`INSERT`, `UPDATE`, `DELETE`), the **timing** (`BEFORE` or `AFTER`), and the **level** (`FOR EACH ROW` — a **row-level** trigger firing once per affected row, versus a **statement-level** trigger firing once for the whole statement). Inside a row trigger, **`:NEW` and `:OLD`** hold the incoming and previous values — `:NEW` is meaningless on DELETE and `:OLD` on INSERT. Triggers are used for auditing, enforcing complex rules and maintaining derived columns; the caution is that they run **invisibly**, so excessive triggers make behaviour hard to trace and can cascade. (Diagram: GeeksforGeeks, "PL/SQL Introduction".)*

### PL/SQL block structure
```
DECLARE
   -- variables, constants, cursors (optional)
BEGIN
   -- SQL + procedural statements (required)
EXCEPTION
   -- error handling (optional)
END;
/
```
- `DBMS_OUTPUT.PUT_LINE(var);` prints output/**debug messages** (turn on with `SET SERVEROUTPUT ON`). This is how you "generate debugging output from PL/SQL".
- Comments: `-- single line` or `/* multi line */`.
- `/` on its own line runs the block in SQL*Plus.

#### Example 1 — sum of two numbers (GfG)
```sql
SET SERVEROUTPUT ON;
DECLARE
    a INTEGER := &a;      -- & asks the user for a value
    b INTEGER := &b;
    c INTEGER;
BEGIN
    c := a + b;           -- := is assignment
    DBMS_OUTPUT.PUT_LINE('Sum of ' || a || ' and ' || b || ' is = ' || c);   -- || joins strings
END;
/
```
Output for a = 2, b = 3: `Sum of 2 and 3 is = 5` then `PL/SQL procedure successfully completed.`

#### Example 2 — highest paid employees into another table (written question)
```sql
CREATE TABLE HighestPaidEmp AS SELECT * FROM employee WHERE 1 = 0;  -- empty copy

DECLARE
    v_max employee.salary%TYPE;          -- same type as the salary column
BEGIN
    SELECT MAX(salary) INTO v_max FROM employee;           -- 1. find top salary
    INSERT INTO HighestPaidEmp
        SELECT * FROM employee WHERE salary = v_max;       -- 2. copy all who earn it
    DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' employee(s) stored');  -- 3. implicit cursor count
    COMMIT;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        DBMS_OUTPUT.PUT_LINE('Employee table is empty');
END;
/
```
- `%TYPE` copies a column's data type; `SELECT … INTO` puts a single value into a variable; `SQL%ROWCOUNT` = rows affected by the last statement. (Program written for this note, not from GfG.)

#### Example 3 — interest from a table (written question)
`Account(acc_no, balance, rate)` — compute interest for each account:
```sql
-- pure SQL (high-level, set-based)
SELECT acc_no, balance, rate, balance * rate / 100 AS interest FROM Account;

-- PL/SQL with an explicit cursor (row by row)
DECLARE
    CURSOR c_acc IS SELECT acc_no, balance, rate FROM Account;
    v_int NUMBER(12,2);
BEGIN
    FOR r IN c_acc LOOP                       -- cursor FOR loop opens, fetches, closes
        v_int := r.balance * r.rate / 100;
        DBMS_OUTPUT.PUT_LINE(r.acc_no || ' interest = ' || v_int);
    END LOOP;
END;
/
```
For balance 10000 at 5% → `interest = 500`. (Not from GfG.)

### SQL vs PL/SQL
| Aspect | SQL | PL/SQL |
|---|---|---|
| Type | Declarative (says **what** you want) | Procedural (says **how**, step by step) |
| Runs | One statement at a time | A whole block of statements together |
| Control flow | No loops/conditions/variables | Has loops, `IF`, variables, exception handling |
| Error handling | Limited | Full exception handling |
| Network traffic | One round trip per statement | One round trip per block |
| Use | Querying/updating data | Building complete stored programs |

### Triggers
- A **trigger** is a block of code the database runs **automatically** when a specified event happens — the programmer never calls it directly. ("A statement executed automatically by the system as a side effect of a modification" = **trigger**.)
- Events (GfG): **DML** (`INSERT`, `UPDATE`, `DELETE`), **DDL** (`CREATE`, `ALTER`, `DROP`), or database events (`LOGON`, `LOGOFF`, `STARTUP`, `SHUTDOWN`).
- Timing: **BEFORE** (runs before the change is applied — good for validating/adjusting data), **AFTER** (runs once the change is done — good for logging/auditing), or **INSTEAD OF** (used on **views**, runs in place of the DML).
- `FOR EACH ROW` makes it a **row-level** trigger (once per affected row); without it, it is a **statement-level** trigger (once per statement, no matter how many rows).

#### Full syntax
```sql
CREATE OR REPLACE TRIGGER trigger_name
{BEFORE | AFTER | INSTEAD OF}
{INSERT | UPDATE [OF column] | DELETE}
ON table_name
[FOR EACH ROW]
[WHEN (condition)]
DECLARE
   -- declarations
BEGIN
   -- action
EXCEPTION
   -- handlers
END;
/
```

#### Example 1 — copy each new row into an audit table (GfG)
```sql
CREATE OR REPLACE TRIGGER before_insert
BEFORE INSERT ON Geeks
FOR EACH ROW
BEGIN
   INSERT INTO Affect(Id, Name, Score) VALUES (:NEW.Id, :NEW.Name, :NEW.Score);
END;
/
INSERT INTO Geeks VALUES (6, 'Arjun', 500);   -- Affect also gets (6, 'Arjun', 500)
```
- `:NEW` refers to the row's value **after** the change; `:OLD` refers to it **before** the change.

| Event | :OLD available? | :NEW available? |
|---|---|---|
| INSERT | No (NULL) | Yes |
| UPDATE | Yes | Yes |
| DELETE | Yes | No (NULL) |
- GfG also shows BEFORE DELETE / BEFORE UPDATE triggers saving `:OLD` values (keep a copy of deleted/old data) and AFTER UPDATE saving `:NEW` values.

#### Example 2 — raise salary by 10% if salary > 30000 (PGCB question)
```sql
CREATE OR REPLACE TRIGGER trg_salary_increment
BEFORE INSERT OR UPDATE OF salary ON Employee
FOR EACH ROW
WHEN (NEW.salary > 30000)          -- no colon inside WHEN
BEGIN
   :NEW.salary := :NEW.salary * 1.10;   -- change the value before it is saved
END;
/
INSERT INTO Employee VALUES (101, 'Rafi', 10, 40000);   -- stored salary = 44000
INSERT INTO Employee VALUES (102, 'Mita', 10, 25000);   -- stored salary = 25000
```
- Line by line: fires **before** the row is written, once **per row**, only when the new salary is above 30000, and modifies `:NEW.salary` so the stored value is 10% higher.
- Why BEFORE + `:NEW` and not an `UPDATE Employee` inside the trigger? Updating the same table from its own row trigger causes the Oracle **mutating table** error (not from GfG).

#### Applications / why use triggers
- **Automation**: react to an event without extra application code.
- **Data integrity**: enforce business rules (e.g. block a salary update that goes below zero) and referential integrity.
- **Auditing**: log who changed what and when, automatically.
- **Derived values**: keep a total/stock column up to date; generate keys.
- **Security**: block DML outside office hours.
- A trigger can be **enabled** or **disabled** (`ALTER TRIGGER t DISABLE;`); it is enabled by default when created.
- Limitation (GfG): triggers act on **new** data only; they don't change existing rows. Too many triggers make debugging hard and slow down DML.

### Stored procedures and functions
- A **procedure** is a named PL/SQL block that performs a task and may or may not return a value (via OUT parameters); a **function** always returns exactly one value and can be used inside an expression or a SELECT.
```sql
CREATE OR REPLACE FUNCTION get_interest(p_bal NUMBER, p_rate NUMBER)
RETURN NUMBER IS
BEGIN
   RETURN p_bal * p_rate / 100;
END;
/
SELECT acc_no, get_interest(balance, rate) FROM Account;
```

| Procedure | Function | Trigger |
|---|---|---|
| Called explicitly (`EXEC proc`) | Called in expressions/SELECT | Fired automatically by an event |
| Returns 0 or more values via OUT params | Returns exactly one value | Returns nothing |
| Can take parameters | Can take parameters | No parameters |

### Cursors
- A **cursor** is a pointer to a query's result set that lets a program process it **one row at a time**.
- **Implicit cursor** — created automatically by Oracle for every DML and single-row SELECT; check it with `SQL%FOUND`, `SQL%NOTFOUND`, `SQL%ROWCOUNT`, `SQL%ISOPEN`.
- **Explicit cursor** — declared by the programmer for a SELECT that returns many rows. Four steps: **DECLARE → OPEN → FETCH → CLOSE**.
```sql
DECLARE
   CURSOR c IS SELECT name, salary FROM employee;
   v_name employee.name%TYPE;  v_sal employee.salary%TYPE;
BEGIN
   OPEN c;
   LOOP
      FETCH c INTO v_name, v_sal;
      EXIT WHEN c%NOTFOUND;
      DBMS_OUTPUT.PUT_LINE(v_name || ' ' || v_sal);
   END LOOP;
   CLOSE c;
END;
/
```
- **COMMIT and cursors:** in standard SQL a COMMIT **closes open cursors** (unless declared `WITH HOLD`); in Oracle, a COMMIT releases the locks of a `FOR UPDATE` cursor, so further fetches from it fail (not from GfG).

### Dynamic SQL
- **Static (embedded) SQL**: statement text is fixed when the program is written — faster, checked at compile time.
- **Dynamic SQL**: the SQL text is **built and executed at run time** (table/column names or filters not known in advance). Oracle: `EXECUTE IMMEDIATE`; SQL Server: `EXEC` / `sp_executesql`.
```sql
DECLARE
   v_tab VARCHAR2(30) := 'EMPLOYEE';
   v_cnt NUMBER;
BEGIN
   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM ' || v_tab INTO v_cnt;
   DBMS_OUTPUT.PUT_LINE(v_cnt);
END;
/
```
- Risk: building SQL from user input can cause **SQL injection** — use bind parameters.

### Oracle utility packages (MCQ area, not from GfG)
- **UTL_FILE** lets PL/SQL read/write OS text files: `FOPEN`, `IS_OPEN`, `GET_LINE`, `PUT`, `PUT_LINE`, `NEW_LINE`, `PUTF`, `FFLUSH`, `FCLOSE`, `FCLOSE_ALL`.
- **DBMS_OUTPUT**: `PUT_LINE`, `ENABLE`, `GET_LINE`.
- **GET_BLOCK_PROPERTY** (Oracle Forms built-in) returns information about a specified **block** property, e.g. current record, status, number of records.

### Common exam traps & quick MCQ facts
- PL/SQL block sections: **DECLARE (optional), BEGIN (mandatory), EXCEPTION (optional), END**.
- Debug output: **DBMS_OUTPUT.PUT_LINE** (with SERVEROUTPUT ON).
- Trigger events: **INSERT, UPDATE, DELETE** (+ DDL and LOGON/STARTUP events).
- Trigger timing: **BEFORE, AFTER, INSTEAD OF** (INSTEAD OF for views).
- Row-level = `FOR EACH ROW`; default = statement-level.
- `:NEW` / `:OLD` pseudo-records; `:OLD` is NULL for INSERT.
- A function must **RETURN** a value; a procedure need not.
- Explicit cursor steps: declare, open, fetch, close; attributes %FOUND, %NOTFOUND, %ROWCOUNT, %ISOPEN.
- `:=` is assignment, `||` is concatenation, `%TYPE` copies a column type.
- Dynamic SQL in Oracle = `EXECUTE IMMEDIATE`.

### How to answer the previous questions
- **"Explain database trigger with example" / "purpose" / "application"** → definition, events, BEFORE/AFTER, row vs statement, syntax + Example 1, applications list.
- **"Create a trigger to increment salary by 10% if > 30000"** → Example 2 with line-by-line explanation.
- **"Define dynamic SQL and trigger with examples"** → dynamic SQL section + trigger example.
- **"PL/SQL program for highest paid employees"** → Program Example 2.
- **"Program with base and high-level language (SQL) to find interest rate"** → Example 3 (SQL query + PL/SQL cursor loop).
- **MCQs on events, debugging output, automatic statement** → traps list.
- **COMMIT on a cursor / GET_BLOCK / UTL_FILE** → cursor section and Oracle utility list.

*Source (GfG): PL/SQL Introduction, PL/SQL Triggers, Cursors in PL/SQL, Dynamic SQL / Static vs Dynamic SQL — https://www.geeksforgeeks.org/plsql/plsql-introduction/ , https://www.geeksforgeeks.org/plsql/plsql-triggers/ , https://www.geeksforgeeks.org/sql/cursors-in-pl-sql/ , https://www.geeksforgeeks.org/sql/dynamic-sql/ , https://www.geeksforgeeks.org/sql/difference-static-dynamic-sql/*

**Previous MCQ questions:**
- **What are the different events in Triggers?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*
- **How can you generate debugging output from PL/SQL?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*
- **What is GET_BLOCK property?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*
- **Which is not the UTL_FILE function-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*
- **Which of the following protocol is an SQL trigger support by oracle?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*
- **________ is a statement that is executed automatically by the system.** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*
- **What does a COMMIT statement do to a CURSOR?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*

**Previous Written questions:**
- **Explain Database Trigger with example.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **Database program with base and high- level language (SQL) to find out the interest rate from the given database table.** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 321 (ET: N/A)]*
- **(c) Define dynamic SQL and trigger with examples.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 693 (ET: N/A)]*
- **(b) Describe the application of trigger in database.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 795 (ET: N/A)]*
- **Suppose, ‘Employee’ table (emp_id, emp_name, dept_id, salary) and ‘Department’ table (dept_id, dept_name, increment_dept). Create a tigger to increment the salary of the employee by 10% whose salary is above 30000.** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 862 (ET: BUET)]*
- **(a) What is the purpose of database trigger? Explain with an example.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 887 (ET: N/A)]*
- **Write a program in pl/SQL to find the heighest paid employees from employee table and store the data in HighestPaidEmp table.** *[Dutch Bangla Bank Ltd. Probationary Officer (Software) 2018 compact it 1199 (ET: N/A)]*

## SQL Joins (Inner, Outer, Self, Natural) (5, 7)

### Why joins exist
- A **join** combines rows from **two or more tables** using a related column (usually a foreign key matching a primary key), so data split across tables can be queried together.
- **Why needed:** normalization splits data (students in one table, courses in another) to avoid redundancy. A join puts the pieces back together **only when you read** the data.
- **Analogy:** two class lists — one with roll and name, one with roll and subject. To know "which name takes which subject", you match the roll numbers on both lists. That matching is a join.
- "A data manipulation command that combines the records from one or more tables" = **JOIN**.

![Venn diagram for INNER JOIN with only the overlapping middle region shaded](images/sql-join-inner.webp)

![Venn diagram for LEFT JOIN with the whole left circle and the overlap shaded](images/sql-join-left.webp)

![Venn diagram for RIGHT JOIN with the whole right circle and the overlap shaded](images/sql-join-right.webp)

![Venn diagram for FULL JOIN with both circles entirely shaded](images/sql-join-full.webp)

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

## Database Backup Types & Disaster Recovery (0, 8)

### What is backup?
- A **backup** is a copy of data kept so it can be **restored** after loss, corruption, deletion, hardware failure, cyberattack, or disaster.
- GfG definition: backup is "the process of creating duplicate copies of data to ensure availability and integrity" so that the data can go back to its original or a previous state.
- **Real-life analogy:** a photocopy of your certificates kept at home. If the originals are lost on the bus, you still have the copy. If the house burns, a second copy kept at a relative's house (offsite) still survives.

| Type | What it copies | Backup time | Restore time | Restore needs |
|---|---|---|---|---|
| **Full** | **everything**, every time | **slowest** | **fastest** | just the one full backup |
| **Incremental** | only what changed **since the last backup of any kind** | **fastest**, smallest | **slowest** | the **full + every incremental in order** |
| **Differential** | everything changed **since the last FULL backup** | middle, and grows each day | middle | the **full + the latest differential only** |

**Worked example — full on Sunday, then daily backups, and the disk dies on Thursday:**

- **Incremental:** Mon holds Sun→Mon, Tue holds Mon→Tue, Wed holds Tue→Wed. To restore you
  need **Sunday + Mon + Tue + Wed, applied in order** — and **if any one of them is corrupt,
  the chain breaks** and everything after it is lost.
- **Differential:** Wednesday's backup already contains **every change since Sunday**, so you
  need **Sunday + Wednesday only** — two files, no chain.

**That is the whole trade-off: incremental is cheapest to take and riskiest to restore;
differential costs more storage each day but restores from just two files.**

The related terms: a **hot backup** is taken while the database is running, a **cold backup**
with it shut down; **RPO (Recovery Point Objective)** is how much data you can afford to
lose, **RTO (Recovery Time Objective)** is how long you can afford to be down; and the
**3-2-1 rule** is **3 copies, on 2 different media, with 1 off-site**. A backup that has
never been **test-restored** should not be counted as a backup.

### Why databases need backups
- **Hardware failure** — a disk crashes.
- **Human error** — someone runs `DELETE FROM Account;` without `WHERE`.
- **Software bug / corruption** — a bad update corrupts tables.
- **Cyberattack** — ransomware encrypts the data files.
- **Disaster** — fire, flood, earthquake destroys the data centre.
- **Legal / regulatory need** — banks must keep records for years (Bangladesh Bank ICT guideline also asks for backup and DR site).

### Backup types
| Type | Backs up | Speed | Storage | Restore |
|---|---|---|---|---|
| **Full** | Everything, every time | Slow | High | Fast, simple (one set) |
| **Incremental** | Only what changed since the **last backup (full or incremental)** | Fastest | Lowest | Slowest — needs the full backup **plus every** incremental since |
| **Differential** | Everything changed since the **last full** backup | Medium | Medium | Faster than incremental — needs only the full **plus the latest** differential |

- **Incremental vs Differential** — the key exam distinction: incremental only looks back to the **previous backup** (of any type); differential always looks back to the **last full backup**. This is why differential backups grow larger over time between full backups, while incrementals stay small.
- **Which suits 24×7 banking?** A **differential** (or continuous/online) approach is usually favoured over pure incremental, because it needs **fewer backup sets** to restore quickly — restore speed matters more than backup speed for critical banking uptime.

### Worked example 1 — a week of backups
Full backup on **Sunday**. Each day 1 GB of new/changed data. Database fails on **Thursday morning** (after Wednesday's backup).

| Day | Incremental backup size | Differential backup size |
|---|---|---|
| Sunday (full) | 10 GB (full) | 10 GB (full) |
| Monday | 1 GB (Mon changes) | 1 GB (Mon) |
| Tuesday | 1 GB (Tue changes) | 2 GB (Mon + Tue) |
| Wednesday | 1 GB (Wed changes) | 3 GB (Mon + Tue + Wed) |
| **Total stored** | **13 GB** | **16 GB** |
| **Sets needed to restore** | Full + Mon + Tue + Wed = **4 sets** | Full + Wed differential = **2 sets** |

- Incremental: less storage, faster daily backup, but **4 sets must all be intact** — if Tuesday's set is corrupt, Wednesday's changes cannot be safely applied.
- Differential: more storage, but only **2 sets** — faster and lower-risk restore.

### Worked example 2 — "which backup set do I need?"
- Full on Friday, incrementals Sat–Thu, crash on Thursday afternoon → restore Friday full + Sat, Sun, Mon, Tue, Wed, Thu incrementals **in order** (7 sets).
- Same schedule with differentials → restore Friday full + Thursday differential only (2 sets).

### GfG comparison: Incremental vs Differential
| Aspect | Incremental | Differential |
|---|---|---|
| Creation speed | Faster (only changes from last backup) | Slower (all changes since full) |
| Recovery speed | Slower (all backups must be restored) | Faster (last full + last differential) |
| Storage usage | Less | More (changes accumulate) |
| Bandwidth | Lower | Higher |
| Risk level | Higher (every set must be intact) | Lower (fewer sets) |
| File retrieval | More complex (data spread across sets) | Easier |

### Full vs Incremental vs Differential (GfG table)
| Aspect | Full | Incremental | Differential |
|---|---|---|---|
| Backup speed | Slow | Fastest | Medium/fast |
| Duplicate files | Large amount | None | Some |
| Storage space | High | Low | Medium |
| Restoration speed | Very fast | Slowest | Fast |

### Other backup types (brief)
- **Mirror backup**: an exact live copy — risky, since a deleted/corrupted source file is also removed from the mirror.
- **Full PC backup (image)**: copies the whole hard drive — OS, drivers, programs, settings — so the PC can be restored to the exact same state.
- **Local backup**: stored near the source (external drive, NAS) — fast restore, but vulnerable to the same fire/theft as the source.
- **Offsite backup**: stored in a **different geographic location** (GfG: "the next room" is not offsite) — protects against fire, flood, theft.
- **Online backup**: continuous backup to storage always connected via network/Internet; no manual work.
- **Remote backup**: offsite backup you can manage/restore without being physically there.
- **Cloud backup**: backup to Internet storage (AWS S3, Azure, Google Cloud); restorable from any PC with login.
- **FTP backup**: backup sent through File Transfer Protocol to an FTP server in another data centre.

### Logical vs physical database backup
| | Logical backup | Physical backup |
|---|---|---|
| What it copies | SQL statements (`CREATE TABLE`, `INSERT`) that rebuild the data | The raw data files / disk blocks |
| Tool example | `mysqldump`, phpMyAdmin Export, MySQL Workbench Data Export | File-system / LVM snapshot, copying data directory, Oracle RMAN (not from GfG) |
| Speed | Slower for big DBs | Faster for big DBs |
| Portability | Works across versions/machines | Same DBMS version/platform usually |

### MySQL backup and restore commands (exam favourite)
**Backup one database** (GfG):
```bash
mysqldump -u root -p bankdb > bankdb_backup.sql
```
- `mysqldump` — MySQL's logical backup utility.
- `-u root` — MySQL user name.
- `-p` — ask for the password.
- `bankdb` — database to back up.
- `> bankdb_backup.sql` — save output into this file (it contains `CREATE`/`INSERT` statements).

**Backup all databases** (GfG):
```bash
mysqldump --all-databases --user=root --password > all_db_backup.sql
```

**Backup only some tables** (not from GfG):
```bash
mysqldump -u root -p bankdb account customer > two_tables.sql
```

**Restore** (GfG):
```bash
mysql -u root -p bankdb < bankdb_backup.sql
```
- Note the arrow direction: backup uses `>` (write out), restore uses `<` (read in).
- The target database must exist first: `mysql -u root -p -e "CREATE DATABASE bankdb;"` (not from GfG).
- Inside the mysql prompt you can also run: `USE bankdb;` then `SOURCE /path/bankdb_backup.sql;` (not from GfG).

**GUI options (GfG):** phpMyAdmin → select database → **Export** tab (Quick/Custom) to back up; **Import** tab → choose file → Go to restore. MySQL Workbench → Server → **Data Export / Data Import**.

**Physical snapshot (GfG):**
```bash
lvcreate --size 1G --snapshot --name db_snap /dev/vg0/mysql_lv
```
- Optionally stop MySQL, take an LVM snapshot, restart — captures a consistent state of large databases quickly.

**SQL Server style** (shown on GfG for SQL Server; not valid in MySQL):
```sql
BACKUP DATABASE bankdb TO DISK = 'D:\backup\bankdb.bak';
RESTORE DATABASE bankdb FROM DISK = 'D:\backup\bankdb.bak';
```

### Backup vs Recovery
- **Backup** = making the copy **before** anything goes wrong. **Recovery** = using that copy (or transaction logs) to **restore** the database **after** something goes wrong.

| | Data backup | Data recovery |
|---|---|---|
| When | Before failure (preventive, scheduled) | After failure (corrective) |
| Goal | Keep a safe copy | Bring data/system back to a working state |
| Input | Live data | Backup copies + transaction logs |
| Example | Bank runs a full backup every Friday night and log backup every 15 min | A clerk deletes 500 accounts by mistake; DBA restores last full + logs up to 1 minute before the mistake (point-in-time recovery) |
| Example 2 | Office files synced to cloud nightly | Laptop stolen → files downloaded to a new laptop from cloud |

### RPO and RTO (key DR metrics)
- **RPO (Recovery Point Objective)** — maximum acceptable **data loss**, measured in time. RPO 15 min → back up/replicate at least every 15 min.
- **RTO (Recovery Time Objective)** — maximum acceptable **downtime** after failure. RTO 30 min → system must be online again within 30 min.
- Memory trick: RP**O** = "**P**oint" in data (how much data lost); RT**O** = "**T**ime" to come back (how long down).

| Aspect | RTO | RPO |
|---|---|---|
| Measures | Downtime tolerance | Data-loss tolerance |
| Focus | Speed of restoring service | Amount of data protected |
| Lower value needs | Faster failover, redundant servers | More frequent backup/replication, more storage |
| GfG example | Shopping site, 2-hour RTO | Banking, 15-minute RPO |

- **"0-bit data loss" = RPO = 0.** Only **synchronous replication** can give RPO = 0 (a transaction commits only after it is written at both sites).

### Disaster recovery plan (DR)
- A **DR plan** describes how an organisation keeps running (or restarts quickly) after a major failure: regular backups, an **offsite** copy, a recovery time target, and a tested restore procedure.
- **Business continuity (BC)** is wider: keeping the *whole business* running (people, branches, communication); DR is the IT part of BC.

**Steps of a DR / BCP plan for a data centre (GfG roadmap + standard practice):**
1. **Risk assessment & business impact analysis** — list threats (fire, flood, power, ransomware) and critical systems (core banking, ATM switch).
2. **Classify data** — Tier 1 mission-critical, Tier 2 essential, Tier 3 non-essential.
3. **Set RPO and RTO** for each tier.
4. **Choose backup strategy** — full + incremental/differential + transaction-log backups; **3-2-1 rule**.
5. **Build a DR site** — a second data centre in a different seismic/flood zone (DC–DR).
6. **Secure the backups** — encryption (AES-256 at rest, TLS in transit), **immutable** backups against ransomware.
7. **Define failover and failback** — failover switches to DR site; failback returns to main site after repair.
8. **Assign roles & communication plan** — who declares a disaster, call tree.
9. **Test regularly** — restoration drills in a sandbox; DR drills.
10. **Review and update** the plan when systems change.

**3-2-1 rule:** keep **3** copies of data, on **2** different media types, with **1** copy offsite.

### DR strategies (GfG, AWS terms)
| Strategy | Idea | Typical RTO | Typical RPO |
|---|---|---|---|
| Backup & Restore | Restore from daily snapshots | 12–24 hours | ~24 hours |
| Pilot Light | Core DB always replicated, other servers started on disaster | 1–10 hours | Seconds–minutes |
| Warm Standby | Scaled-down full copy always running | < 1 hour | Seconds–minutes |
| Multi-site (Active-Active) | Two live sites, multi-master replication | Near zero | Near zero |

| Tier | Distance | Replication | RPO (data loss) | Protects against |
|---|---|---|---|---|
| **Primary data centre** | — | — | — | — |
| **Near DR site** | tens of km | **synchronous** — the commit waits for the copy | **zero** | a building or hardware failure |
| **Far DR site** | hundreds of km | **asynchronous** — the commit returns immediately | seconds to minutes | a regional disaster: flood, cyclone, grid failure |
| **Offsite / cloud backup** | anywhere | nightly full + periodic log backups | hours | **ransomware, corruption and human error** — the replicas would faithfully copy all three |

**The reason the near site is synchronous and the far site is not** is physics: a synchronous
commit must wait for the remote acknowledgement, and **light takes about 1 ms per 200 km
round trip** — so replicating synchronously over hundreds of kilometres would slow every
single transaction. Hence **near = zero data loss, far = survives a regional disaster**, and
serious institutions keep both.

**Why backups remain essential even with two replicas** is the line most answers miss:
**replication copies corruption just as faithfully as it copies good data.** A `DROP TABLE`,
a bad deployment or ransomware encryption reaches every replica within seconds. Only a
**point-in-time backup** can go back to before the damage.

In Bangladesh this matters directly: **Bangladesh Bank requires scheduled banks to maintain a
DR site**, and the usual pattern is a primary data centre in Dhaka with DR in **Chattogram or
another district**. The complementary term is **High Availability** — HA handles a *component*
failing within one site (clustering, failover); **DR** handles the *whole site* being lost.

### "0-bit data loss" for a 24×7×365 bank — what to use
- **"0-bit data loss" target** (used by 24×7 banks) needs: continuous/near-real-time replication to a secondary site, transaction log shipping, and automatic failover — not just periodic backups.
- **Synchronous replication** to a near DR site (RPO = 0) — e.g. Oracle Data Guard maximum protection, SQL Server Always On synchronous commit (not from GfG).
- **Asynchronous replication** to a far DR site for regional disasters.
- **RAID** (mirroring) on storage so one disk failure loses nothing (not from GfG).
- **Transaction log (WAL) backups** every few minutes + **point-in-time recovery**.
- **Clustering / automatic failover** — standby takes over immediately (low RTO).
- **UPS + generator** for power; redundant network links.
- **Immutable, encrypted, offsite** backups against ransomware; **access control** and monitoring.
- **Regular DR drills** to prove that restore actually works.

### Ways for "no data loss" (short list)
Regular full + incremental/differential backups · transaction log backups · RAID · replication (sync/async) · DR site · cloud/offsite copies · checksums/validation · deduplication & compression to keep backups affordable · testing restores.

### Advantages and disadvantages of backups
| Advantages | Disadvantages |
|---|---|
| Protects against hardware failure, attacks, mistakes | Costs money (storage, infrastructure) |
| Keeps the business running (continuity) | Complex to set up/manage at scale |
| Meets legal/regulatory requirements | Storage overhead grows with more copies |
| Flexibility — restore old versions, single files, or migrate to new hardware | Keeping copies consistent is hard when data changes often |

### Common exam traps & quick MCQ facts
- Incremental = changes since **last backup of any type**; differential = changes since **last full**.
- Fastest backup = incremental; fastest restore = full (then differential).
- Least storage = incremental; most storage = full.
- Restore from incremental needs full + **all** incrementals in order.
- Restore from differential needs full + **only the latest** differential.
- Differential backup size **grows** every day until the next full backup.
- Mirror backup also mirrors **deletions** — not a safe history.
- Backup in "the next room" is **not** offsite.
- `mysqldump ... > file.sql` = backup; `mysql ... < file.sql` = restore.
- `mysqldump` makes a **logical** backup; LVM snapshot = **physical** backup.
- RPO = how much data you can lose; RTO = how long you can be down.
- RPO = 0 requires **synchronous** replication.
- 3-2-1 rule: 3 copies, 2 media, 1 offsite.
- Failover = switch to backup site; failback = return to original site.

### How to answer the previous questions
- **"Incremental vs differential; which suits banking?"** → definition of both + GfG comparison table + week example; answer: differential (fewer sets, faster, lower-risk restore), combined with log backups/replication.
- **"Database data loss case study"** → identify cause (human/hardware/attack), state RPO/RTO, restore last full + differential/incremental + transaction logs (point-in-time), then list prevention (replication, DR site, access control).
- **"IT disaster recovery plan; your approach to DR & BCP for data centre"** → define DR vs BC, then write the 10-step plan above + RPO/RTO + DC–DR diagram + 3-2-1 rule + testing.
- **"MySQL backup & restore command" (Bangla questions)** → `mysqldump -u root -p dbname > backup.sql` and `mysql -u root -p dbname < backup.sql`, with one-line meaning of each option.
- **"Data recovery vs data backup with real examples"** → backup vs recovery table with the bank/clerk example.
- **"0-bit data loss for 24×7×365 bank"** → RPO = 0 → synchronous replication to near-DR, async to far-DR, RAID, log shipping, clustering/auto-failover, immutable encrypted backups, DR drills.
- **"Ways for no data loss"** → the short list above, each with one line.

*Source (GfG): Difference between incremental backup and differential backup, Various types of Backup, Database Backup from MySQL, How to Restore a Dump File in SQL, RTO vs RPO in System Design, What is Data Backup and Disaster Recovery, AWS Disaster Recovery Strategies — https://www.geeksforgeeks.org/dbms/difference-between-incremental-backup-and-differential-backup/ , https://www.geeksforgeeks.org/dbms/various-types-of-backup/ , https://www.geeksforgeeks.org/sql/database-backup-from-mysql/ , https://www.geeksforgeeks.org/sql/how-to-restore-a-dump-file-in-sql/ , https://www.geeksforgeeks.org/system-design/recovery-time-objective-rto-vs-recovery-point-objective-rpo-in-system-design/ , https://www.geeksforgeeks.org/what-is-data-backup-and-disaster-recovery/ , https://www.geeksforgeeks.org/devops/aws-disaster-recovery-strategies/*

**Previous Written questions:**
- **Difference between incremental backup and differential backup. Which is more suitable for the banking system?** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 319 (ET: N/A)]*
- **Database Data Loss based case study type question......**
- **What do you understand about the IT disaster recovery plan? Describe your approach to disaster recovery and business continuity planning for the data centre of your office.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 333 (ET: BIBM)]*
- **একটি MySQL database এর ডাটা ব্যাক আপ ও ব্যাক আপ করা ডাটা রিস্টোর করার কমান্ড লিখ।** *[BTCL - JAM ( Technical) 05.04.2024 compact it 382 (ET: BUET)]*
- **In the context of data management, what are the primary differences between data recovery and data backup? Provide real-world examples of when each is employed effectively.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 539 (ET: MIST)]*
- **To achieve a '0-bit data loss' for its 24 x 7 x 365 banking operation, what steps or technology should an online bank employ to safeguard its data against any potential threats of data loss?** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 518 (ET: MIST)]*
- **MySQL database এর ক্ষেত্রে Backup and Restore করার কমান্ড লিখ?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 865 (ET: BUET)]*
- **Describe what are the ways for no data loss?** *[RAKUB Assistant Database Administrator 2020 compact it 1015-1016 (ET: E-Zone)]*

## Database Connectivity (JDBC, ODBC, Embedded SQL) (6, 2)

### Why database connectivity is needed
- SQL is great for **querying data**, but it cannot build a full application (user screens, loops, business rules, network code).
- General-purpose languages (Java, C, PHP, Python) can build applications but cannot store/query data by themselves.
- So we need a **bridge**: the program sends SQL to the DBMS and gets the result rows back. Three common bridges:
  1. **Embedded SQL** — SQL written directly inside the host program, translated by a precompiler.
  2. **ODBC** — a language-independent C-style API (Microsoft, 1992).
  3. **JDBC** — Java's own object-oriented API (Sun Microsystems, 1997).
  4. (Web) **PHP MySQLi / PDO** — PHP's connectors to MySQL.
- **Analogy:** a Bangladeshi tourist (Java program) talking to a Japanese shopkeeper (Oracle DB) needs an interpreter (the driver) who knows both languages.

### What is JDBC?
- **JDBC (Java Database Connectivity)** is a standard Java API that lets a Java program connect to, and run SQL against, a relational database (MySQL, Oracle, PostgreSQL, SQL Server...).
- It lives in the `java.sql` package (plus `javax.sql`).

![JDBC architecture diagram: an Application such as a Java servlet or applet calls the JDBC API, which calls the JDBC Driver Manager, which in turn routes through JDBC Drivers to SQL Server, Oracle or another data source](images/jdbc-architecture.webp)

*The point of this layering is **database independence**. The application only ever programs against the **JDBC API**; the **DriverManager** picks the right **driver** at runtime based on the connection URL, and the driver translates JDBC calls into whatever that particular database speaks. Swap Oracle for PostgreSQL and the application code does not change — only the driver and the URL do. The four driver types are examinable: **Type 1** JDBC-ODBC bridge (obsolete), **Type 2** native-API (needs native libraries on the client), **Type 3** network protocol (goes through a middleware server), **Type 4** **thin driver** — pure Java, talks the database's wire protocol directly, and is the one used in practice. The usual call sequence is **DriverManager.getConnection() -> createStatement() or prepareStatement() -> executeQuery() -> ResultSet -> close()**, and **PreparedStatement** is preferred because it is precompiled and prevents SQL injection. (Diagram: GeeksforGeeks, "JDBC Drivers".)*

### JDBC architecture
| Part | Role |
|---|---|
| Application | The Java program wanting to use the database |
| JDBC API | Interfaces like `Connection`, `Statement`, `ResultSet` |
| DriverManager | Picks the correct driver and opens the connection |
| JDBC Driver | Translates Java calls into the specific database's own protocol |

### JDBC driver types (GfG)
| Type | Name | How it works | Pure Java? | Notes |
|---|---|---|---|---|
| **Type 1** | JDBC-ODBC bridge | JDBC calls → ODBC calls → DB | No | Needs ODBC on every client; **removed from JDK 8**; class `sun.jdbc.odbc.JdbcOdbcDriver` |
| **Type 2** | Native-API (partly Java) | JDBC calls → vendor's native C library | No | Faster than Type 1, but client library must be installed |
| **Type 3** | Network protocol (middleware) | JDBC → middleware server → DB | Yes | Good for many databases; middleware adds cost |
| **Type 4** | Thin driver | JDBC → DB's own network protocol directly | Yes | Most used in production (e.g. MySQL Connector/J) |

- GfG selection rule: Type 4 for one database, Type 3 for many databases, Type 2 if 3/4 not available, Type 1 only for testing.

### Steps to connect (standard flow)
1. Import the `java.sql` package. 2. Load/register the driver. 3. `DriverManager.getConnection(url, user, password)` opens the connection. 4. Create a `Statement`/`PreparedStatement`. 5. Execute the SQL and get a `ResultSet`. 6. Process (loop through) the `ResultSet`. 7. Close the connection.
- GfG version: add driver dependency → connect → create statement → execute → process ResultSet → **commit or rollback** → close resources.

### Full example — Java + MySQL
```java
import java.sql.*;                                      // 1. import

public class BankDemo {
    public static void main(String[] args) {
        String url  = "jdbc:mysql://localhost:3306/bankdb"; // protocol:subprotocol://host:port/db
        String user = "root", pass = "1234";
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");  // 2. load driver (optional in JDBC 4+)
            Connection con = DriverManager.getConnection(url, user, pass); // 3. connect
            Statement st = con.createStatement();       // 4. statement
            ResultSet rs = st.executeQuery("SELECT id, name FROM customer"); // 5. execute
            while (rs.next()) {                         // 6. process rows
                System.out.println(rs.getInt("id") + " " + rs.getString("name"));
            }
            con.close();                                // 7. close
        } catch (Exception e) {
            System.out.println(e);
        }
    }
}
```
- `rs.next()` moves the cursor to the next row; returns `false` when no rows remain.
- Expected output (if table has 2 rows): `1 Rahim` / `2 Karim`.
- GfG's modern style uses **try-with-resources** so `Connection`, `PreparedStatement`, `ResultSet` close automatically:
```java
try (Connection con = DriverManager.getConnection(url, user, password);
     PreparedStatement ps = con.prepareStatement("SELECT * FROM employee WHERE id = ?")) {
    ps.setInt(1, 101);                     // fill the first ? with 101
    try (ResultSet rs = ps.executeQuery()) {
        while (rs.next()) System.out.println(rs.getString("name"));
    }
}
```

### Key interfaces
| Interface | Job |
|---|---|
| `DriverManager` (class) | Manages drivers and opens connections |
| `Connection` | Represents one database session |
| `Statement` | Runs a fixed SQL string |
| `PreparedStatement` | A **precompiled**, parameterised statement — faster for repeated queries and safer against SQL injection |
| `CallableStatement` | Calls a **stored procedure** |
| `ResultSet` | Holds the rows returned by a query, navigated row by row |
| `SQLException` | Error class for database errors |

**Which execute method?**
| Method | Use for | Returns |
|---|---|---|
| `executeQuery(sql)` | `SELECT` | `ResultSet` |
| `executeUpdate(sql)` | `INSERT`, `UPDATE`, `DELETE`, DDL | `int` (rows affected) |
| `execute(sql)` | Any SQL | `boolean` (true if a ResultSet came back) |

- **"Once a connection is set up, the program sends SQL commands using a `Statement` object"** (created by `con.createStatement()`).
- Transactions: `con.setAutoCommit(false); ... con.commit();` or `con.rollback();`.

### JDBC-ODBC bridge code (old exam question)
```java
Class.forName("sun.jdbc.odbc.JdbcOdbcDriver");                 // load Type-1 driver
Connection con = DriverManager.getConnection("jdbc:odbc:myDSN", "user", "pwd");
```
- `myDSN` = an ODBC **Data Source Name** created in Windows ODBC administrator.
- Works only up to **Java 7**; removed from JDK 8.

### Two-tier vs Three-tier
| | Two-tier | Three-tier |
|---|---|---|
| Structure | Client app ↔ Database directly | Client ↔ Application server ↔ Database |
| Who provides the interface | The client program itself, via JDBC | The middle **application server** layer |
| Example | Desktop Java app using JDBC to a DB | Browser → web/app server (servlet) → DB |
| Scalability / security | Lower | Higher (business logic hidden in middle tier) |
- In a **two-tier client/server architecture**, the client application itself provides/controls the application logic and UI directly against the database; the client talks to the DB server through **API standards such as ODBC and JDBC**.

### ODBC
- **ODBC (Open Database Connectivity)** is a similar, language-independent standard (mainly used from C/C++ and other non-Java languages) for connecting to databases.
- The old **JDBC-ODBC bridge driver** let Java use an existing ODBC driver — it is now deprecated/removed from modern Java.

| | ODBC | JDBC |
|---|---|---|
| Introduced by | Microsoft, 1992 | Sun Microsystems, 1997 |
| Language | Any (C, C++, Python, VB...) | Java only |
| Platform | Mainly Windows | Any platform |
| Style | Procedural | Object-oriented |
| For Java apps | Not recommended (slow conversion, platform-dependent) | Recommended |

### Embedded SQL
- **Embedded SQL** means writing SQL statements **directly inside** a general-purpose language's source code (e.g. C, COBOL, Java/SQLJ), rather than sending SQL as separate text at run time.
- The host language = the general-purpose language (C, COBOL...). The SQL inside is marked with `EXEC SQL ... ;` (C) or `EXEC SQL ... END-EXEC` (COBOL).
- A **precompiler (preprocessor)** reads the program first, replaces each `EXEC SQL` with library calls, then the normal compiler compiles it.
- **Host variables** (program variables used in SQL) are written with a **colon** prefix: `:salary`.
- **SQLCA / SQLCODE** reports success (0) or error after each statement.
- **Cursors** handle many rows one at a time: `DECLARE`, `OPEN`, `FETCH`, `CLOSE`.
- **Mismatch problem (impedance mismatch):** SQL works on **whole sets of rows**, but the host language works on **one variable/record at a time**; data types also differ. This mismatch in the way the two languages **manipulate data** is why cursors and interfaces like JDBC/ODBC exist.

**Embedded SQL example in C:**
```c
EXEC SQL BEGIN DECLARE SECTION;
    int  v_id;
    char v_name[30];
    float v_sal;
EXEC SQL END DECLARE SECTION;

EXEC SQL CONNECT TO bankdb USER scott;

v_id = 101;
EXEC SQL SELECT name, salary INTO :v_name, :v_sal
         FROM employee WHERE id = :v_id;      /* one row into host variables */

printf("%s earns %.2f\n", v_name, v_sal);

EXEC SQL DECLARE c1 CURSOR FOR                /* many rows -> cursor */
         SELECT name FROM employee WHERE dept = 'IT';
EXEC SQL OPEN c1;
EXEC SQL FETCH c1 INTO :v_name;               /* repeat in a loop */
EXEC SQL CLOSE c1;
```
- Output example: `Rahim earns 50000.00`.

### Static (embedded) SQL vs Dynamic SQL (GfG)
| | Static / Embedded SQL | Dynamic SQL |
|---|---|---|
| SQL text known | At compile time (hard-coded) | Built at run time |
| Access plan | Made at compile time → faster | Made at run time → slower |
| Flexibility | Less | More (query can depend on user input) |
| Security | Safer | Needs care (SQL injection risk), needs more permissions |
| Example | `EXEC SQL SELECT ... WHERE id = :v_id` | `EXECUTE IMMEDIATE :sql_string` |

### PHP + MySQL connection (GfG)
PHP 5+ has two ways: **MySQLi** (MySQL only; procedural or object-oriented) and **PDO** (works with 12 databases; object-oriented).

**MySQLi procedural:**
```php
<?php
$servername = "localhost";
$username   = "root";
$password   = "";
$dbname     = "bankdb";

$conn = mysqli_connect($servername, $username, $password, $dbname);   // open
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());              // stop on error
}
echo "Connected successfully";

$result = mysqli_query($conn, "SELECT id, name FROM customer");       // run SQL
while ($row = mysqli_fetch_assoc($result)) {                           // read rows
    echo $row["id"] . " " . $row["name"] . "<br>";
}
mysqli_close($conn);                                                   // close
?>
```

**MySQLi object-oriented:**
```php
<?php
$conn = new mysqli("localhost", "root", "", "bankdb");
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
echo "Connected successfully";
$conn->close();
?>
```

**PDO:**
```php
<?php
try {
    $conn = new PDO("mysql:host=localhost;dbname=bankdb", "root", "");
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "Connected successfully";
} catch (PDOException $e) {
    echo "Connection failed: " . $e->getMessage();
}
?>
```
| | MySQLi | PDO |
|---|---|---|
| Databases | MySQL only | 12 different DBs |
| API style | Procedural + OOP | OOP only |
| Prepared statements | Yes | Yes (named parameters too) |
| Switching DB later | Rewrite code | Change only connection string/queries |

### Advantages and limitations of JDBC (GfG)
| Advantages | Limitations |
|---|---|
| Standard API, works with many DBs via drivers | Needs the right driver for each DB |
| Run SQL directly; transaction support | Developer writes SQL and closes resources manually |
| `PreparedStatement` for safe parameterised queries | Must handle `SQLException` |
| Platform-independent (Type 4) | Big apps need connection pooling / ORM (JPA, Hibernate) on top |

### Common exam traps & quick MCQ facts
- JDBC = **Java** Database Connectivity; ODBC = **Open** Database Connectivity.
- ODBC by **Microsoft (1992)**; JDBC by **Sun (1997)**.
- Type 1 = JDBC-ODBC bridge (`sun.jdbc.odbc.JdbcOdbcDriver`), removed from **JDK 8**.
- Type 4 = **thin**, pure-Java driver — most used.
- SQL is sent using a **Statement** object; `SELECT` → `executeQuery()`, DML → `executeUpdate()`.
- `PreparedStatement` = precompiled + prevents SQL injection; `CallableStatement` = stored procedures.
- `ResultSet.next()` returns `false` after the last row.
- Embedded SQL needs a **precompiler**; host variables use a **colon** (`:var`).
- Embedded SQL = **static** SQL; access plan made at compile time.
- Impedance mismatch = set-at-a-time SQL vs record-at-a-time host language (way of manipulating data, data types).
- Two-tier: client app talks to DB directly via ODBC/JDBC API.
- PHP: `mysqli_connect()` / `new mysqli()` / `new PDO("mysql:host=...;dbname=...")`.
- MySQL default port **3306**; JDBC URL format `jdbc:mysql://host:3306/db`.

### How to answer the previous questions
- **"PHP code to connect MySQL"** → the MySQLi procedural block (connect, check error, echo success, close); mention PDO as alternative.
- **"Embedded SQL is which of the following?"** → SQL statements placed inside a host-language program (static SQL), processed by a precompiler.
- **"API in two-tier architecture is provided by"** → the client side application through API standards like ODBC/JDBC (client talks to DB server directly).
- **"Major challenge in mixing SQL with general-purpose language is mismatch in…"** → the way the languages manipulate data (sets vs one record at a time; different data types).
- **"Once connection is set up, program sends SQL using"** → a `Statement` object (`createStatement()` then `executeQuery`/`executeUpdate`).
- **"Code for JDBC-ODBC bridge driver"** → `Class.forName("sun.jdbc.odbc.JdbcOdbcDriver");` + `getConnection("jdbc:odbc:DSN")`.
- **"What is JDBC? Steps to connect Java to MySQL"** → definition + architecture table + 7 steps + full Java example.
- **"Explain embedded SQL with example"** → definition, precompiler, host variables, cursor, the C example, static vs dynamic table.

*Source (GfG): JDBC (Java Database Connectivity), JDBC Drivers, Difference between ODBC and JDBC, Connect PHP to MySQL, Difference between Static and Dynamic SQL, Database Interface in COBOL — https://www.geeksforgeeks.org/java/introduction-to-jdbc/ , https://www.geeksforgeeks.org/java/jdbc-drivers/ , https://www.geeksforgeeks.org/java/difference-odbc-jdbc/ , https://www.geeksforgeeks.org/mysql/connect-php-to-mysql/ , https://www.geeksforgeeks.org/sql/difference-static-dynamic-sql/ , https://www.geeksforgeeks.org/cobol/database-interface-in-cobol/ . The two-tier "API by client via ODBC/JDBC", impedance-mismatch wording and the C embedded-SQL example are standard textbook (Korth) facts (not from GfG).*

**Previous MCQ questions:**
- **b) MySql এর সাথে Database Connection করার জন্য PHP তে কোড লিখুন।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 450]]*
- **Embedded SQL is which of the following?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*
- **The Application program interface in a two-tier architecture DBMS is provided by-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 117 (ET: N/A)]*
- **A major challenge in mixing SQL with a general-purpose language is mismatching in the** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*
- **Once connection is set up, program can send SQL commands to database by using** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)]*
- **In your program you want to use the JDBC-ODBC bridge drive. What code do you use?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*

**Previous Written questions:**
- **What is JDBC? Explain the steps required to connect a Java application to a MySQL database.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*
- **(b) Explain embedded SQL with an appropriate example.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 693 (ET: N/A)]*

## Distributed & Parallel Databases (Fragmentation, Replication) (0, 5)

### What is a distributed database?
- A **Distributed Database System (DDBS)** stores data across **multiple physical sites** connected by a network, but it **looks like one single database** to the user.
- GfG: "a collection of multiple databases spread across different physical locations, connected via a network."
- **DDBMS** = the software that manages the distributed database and hides the distribution from users.
- **Analogy:** a bank keeps Dhaka customers' data in the Dhaka server and Chattogram customers' data in the Chattogram server, but a teller anywhere can query "all customers" as if it were one table.

![Distributed database diagram showing clients connecting over a network to several database sites, each holding part of the overall data](images/distributed-db.webp)

*A distributed database stores data across **several sites connected by a network**, yet presents itself to the user as **one logical database** — that illusion is called **transparency**, and it comes in three kinds: **location** (you need not know which site holds the data), **fragmentation** (you need not know it was split) and **replication** (you need not know how many copies exist). The two ways of splitting data are **fragmentation** — **horizontal** (rows split by some condition, for example by region) or **vertical** (columns split) — and **replication**, keeping copies at several sites for speed and fault tolerance, at the cost of keeping them consistent. Committing a transaction that touches several sites needs the **two-phase commit (2PC)** protocol: a coordinator first asks everyone to **prepare**, and only if all agree does it tell everyone to **commit**. (Diagram: GeeksforGeeks, "Distributed Database System".)*

### Centralized vs Distributed database
| Aspect | Centralized | Distributed |
|---|---|---|
| Data location | One site | Many sites, linked by network |
| Failure | Single point of failure | One site down → others keep working |
| Growth | Buy a bigger server | **Modular growth** — just add a new site |
| Response time | Slower for far users | Faster (data kept near the users) |
| Software cost & complexity | Lower | **Higher** (cost and complexity are disadvantages) |
| Security / control | Easier | Harder |
- MCQ: among *software cost, software complexity, slow response, modular growth*, the **advantage** of distributed over centralized is **modular growth**. The other three are disadvantages (or not true).

### Features of a DDBMS (what "features" questions want)
- **Location transparency** — user does not need to know where data is stored.
- **Fragmentation transparency** — user queries the whole table, not fragments.
- **Replication transparency** — user doesn't know how many copies exist.
- **Local autonomy** — each site manages its own data and can work alone.
- **Distributed query processing** — one query can use data from many sites.
- **Distributed transaction management** — a global transaction across sites is still ACID (e.g. using two-phase commit, 2PC — not from GfG).
- **Concurrency control & deadlock handling** across sites (locking, timestamps).
- **Reliability / availability** through replication.

### Types of distributed databases (GfG)
| Type | Idea | Example |
|---|---|---|
| **Homogeneous** | Same DBMS, OS and schema everywhere | A bank using Oracle at every branch |
| **Heterogeneous** | Different DBMS/schemas/data models | Logistics firm: MySQL inventory + MongoDB tracking + PostgreSQL billing |
| Client-server | Central server stores data; clients send queries | E-commerce front-ends querying a PostgreSQL server |
| Peer-to-peer | All nodes equal; each stores + processes | Blockchain (Ethereum) |
| Cloud-based | Spread across cloud regions | Google Cloud Spanner, Amazon DynamoDB, Azure Cosmos DB |

### Homogeneous vs Heterogeneous
| | Homogeneous | Heterogeneous |
|---|---|---|
| DBMS at each site | Same everywhere | Different DBMS/schemas at different sites |
| Complexity | Lower | Higher — needs translation between systems |
| Example | A bank using Oracle at every branch | A company mixing MySQL, MongoDB, PostgreSQL |
- **Semantic heterogeneity**: same label, different meaning/unit — e.g. `salary` in dollars at one site and taka at another.

### How data is stored: fragmentation and replication
Two techniques (often used together):
1. **Fragmentation** — split the table, store pieces at different sites (no duplicates).
2. **Replication** — keep copies of the same data at several sites.

### Fragmentation
- **Fragmentation** splits a table into smaller pieces stored at different sites; each fragment is an independent unit, and the original table can always be **rebuilt without loss**.

| Type | Splits by | Relational algebra | Rebuilt using |
|---|---|---|---|
| **Horizontal** | Rows (e.g. by Department) | σ condition (T) | `UNION` of all fragments |
| **Vertical** | Columns | π columns (T) — must keep key/tuple-id | `JOIN` of fragments on a common key/tuple-id |
| **Hybrid (mixed)** | Both rows and columns | π(σ(T)) or σ(π(T)) | A combination of `UNION` and `JOIN` |

**Worked example.** EMPLOYEE table:

| Eno | Ename | Design | Salary | Dep |
|---|---|---|---|---|
| 101 | Rahim | Officer | 40000 | 1 |
| 102 | Karim | Manager | 70000 | 2 |
| 103 | Sumi | Officer | 42000 | 1 |
| 104 | Joy | Clerk | 25000 | 2 |

- **Horizontal:** EMP1 = σ Dep=1 (EMPLOYEE) → rows 101, 103 at Site 1; EMP2 = σ Dep=2 (EMPLOYEE) → rows 102, 104 at Site 2. Rebuild: EMPLOYEE = EMP1 ∪ EMP2.
- **Vertical:** F1 = π Eno, Ename, Design (EMPLOYEE); F2 = π Eno, Salary, Dep (EMPLOYEE). Both keep `Eno`. Rebuild: F1 ⋈ F2.
- **Mixed:** π Ename, Design (σ Eno<104 (EMPLOYEE)) → names and designations of 101, 102, 103 only.

```sql
-- horizontal fragment as SQL
CREATE TABLE emp_dep1 AS SELECT * FROM employee WHERE dep = 1;
-- vertical fragment as SQL
CREATE TABLE emp_pay  AS SELECT eno, salary, dep FROM employee;
-- rebuild horizontal
SELECT * FROM emp_dep1 UNION SELECT * FROM emp_dep2;
```

**Correctness rules of fragmentation (GfG):**
| Rule | Meaning |
|---|---|
| **Completeness** | Every row/column of the original is in some fragment — nothing lost |
| **Reconstruction** | Original can be rebuilt by UNION / JOIN |
| **Disjointness** | Fragments do not overlap (except the key repeated in vertical fragments) |

**Fragmentation advantages:** data kept where it is used (efficiency), local query optimization, better security/privacy. **Disadvantages:** queries needing many fragments are slow; recursive fragmentation is expensive.

### Replication
- **Replication** keeps **copies** of the same data at multiple sites (unlike fragmentation, which keeps no duplicate copies).
- **Full replication**: every site has the whole database — very available, but every update must be applied everywhere.
- **Partial replication**: only some fragments are copied (frequently read ones). **No replication**: each fragment at exactly one site.
- Trade-off: replication improves **availability** and read speed but makes keeping all copies **consistent** harder.


| Replication mode | How | Pros | Cons |
|---|---|---|---|
| **Synchronous** | Commit only after replica confirms | Strong consistency, no data loss | Slower writes |
| **Asynchronous** | Primary commits first, replicas updated later | Fast writes | Replica may lag; data loss if primary dies |
| **Semi-synchronous** | At least one replica confirms | Balance | Some complexity |
- Topologies: single-leader (master-slave), multi-leader (master-master), peer-to-peer.

### Parallel databases
- A **parallel database** runs on **many processors/disks at one location** and executes operations **simultaneously** to get speed.
- Architectures:

| Architecture | What is shared | Notes |
|---|---|---|
| **Shared memory** (SMP) | Processors share one memory and disks | Fast communication; limited to few CPUs |
| **Shared disk** | Each CPU has its own memory, all share disks | Good fault tolerance (clusters) |
| **Shared nothing** (MPP) | Each node has own CPU, memory, disk | Best scalability; communication cost higher |
| Hierarchical (not from GfG detail) | Mix of the above | Used in big systems |

### Speedup and scaleup (parallel databases)
- **Speedup**: doing the **same** amount of work **faster** by adding more processing resources.
- **Scaleup**: keeping the time roughly the same while handling a **proportionally larger** workload, by adding resources in proportion to the extra data/work.

**Formulas (GfG):**
- Speedup = T_original / T_parallel — T_original = time on 1 processor (small system), T_parallel = time on n processors (large system), **same task**.
- Scaleup = V_parallel / V_original — volume of work done in the **same time** by n processors vs 1 processor. (Korth form: Scaleup = T_small / T_large where the large system does N times bigger work.)
- **Linear speedup**: N times resources → N times faster. **Sublinear**: less than N.
- **Linear scaleup**: scaleup = 1 (time stays same when work and resources both grow N times). **Sublinear**: < 1.

**Worked example 1 (speedup):** a query takes 3 min on 1 CPU and 1 min on 3 CPUs → speedup = 3/1 = **3** → linear (3 CPUs, 3 times faster). If it took 1.5 min on 3 CPUs → speedup = 2 → sublinear.

**Worked example 2 (scaleup):** 1 CPU serves 20 users in a given time. With 2 CPUs the system serves 40 users in the same time → scaleup = 40/20 = 2 per 2× resources → linear. If 2 CPUs only manage 30 users → sublinear.

**Figure (ASCII):**
```
Speedup                                Scaleup
speed |        / linear                 T_small/T_large
      |      /                          1.0 |------------- linear
      |    /  .-- sublinear                 |  \
      |  / .-'                              |    \__ sublinear
      |/.-'                                 |
      +---------------> resources           +----------------> problem size & resources
```
- Speedup = same job, more hardware → less time. Scaleup = bigger job + proportionally more hardware → same time.
- Factors that stop linear speedup/scaleup: **startup cost**, **interference** (fighting for shared resources), **skew** (one processor gets more work).

### Parallel vs Distributed databases (GfG)
| Aspect | Parallel | Distributed |
|---|---|---|
| Coupling | Tightly coupled | Loosely coupled |
| Data location | One place | Geographically spread |
| Goal | Speed | Reliability, availability, local access |
| Architecture | Shared memory / disk / nothing | Mostly shared nothing |
| Transactions | Single system | Local and global transactions |

### Advantages and disadvantages
| Advantages | Disadvantages |
|---|---|
| Local data access = faster response | Much more complex to manage |
| Reliability — one site failing doesn't stop everything | Harder security across sites |
| Easy to expand by adding sites (**modular growth**) | Deadlock/consistency handling across the network is harder |
| Supports parallel query processing | Needs standardisation across sites |
| Data sharing with local autonomy | Higher software cost and control overhead |

### Common exam traps & quick MCQ facts
- Horizontal fragmentation = **selection σ** (rows); rebuild by **UNION**.
- Vertical fragmentation = **projection π** (columns); must keep the **primary key/tuple-id**; rebuild by **JOIN**.
- Mixed fragmentation = σ + π.
- Fragmentation correctness: completeness, reconstruction, disjointness.
- Replication = duplicate copies; fragmentation = no duplicates.
- Advantage of distributed over centralized = **modular growth**, reliability, local access.
- Disadvantages of distributed = software cost, complexity, security.
- Speedup = T_old / T_new (same work). Scaleup keeps time same for bigger work.
- Linear speedup with N processors = N.
- Shared-nothing = MPP; shared-memory = SMP.
- Synchronous replication = strong consistency; asynchronous = faster but may lose data.
- Homogeneous = same DBMS everywhere; heterogeneous = different DBMS.

### How to answer the previous questions
- **"Speedup and scaleup with figure" (Bangla)** → definitions, formulas, linear vs sublinear, the two worked examples and the ASCII graphs; mention startup cost, interference, skew.
- **"What is data fragmentation?"** → definition + three types table + EMPLOYEE example + correctness rules.
- **"What is distributed database?"** → definition, diagram, homogeneous/heterogeneous, fragmentation/replication, pros/cons.
- **"Advantage of distributed DB over centralized" MCQ** → **(d) Modular growth**.
- **"Explain distributed DBMS concept; features of DBMS"** → DDBMS definition + transparency/autonomy features list + advantages table.

*Source (GfG): Fragmentation in Distributed DBMS, Distributed Database System, Introduction of Parallel Database, Difference between Parallel and Distributed databases, Types of Database Replication, Shared Nothing Architecture — https://www.geeksforgeeks.org/dbms/fragmentation-in-distributed-dbms/ , https://www.geeksforgeeks.org/dbms/distributed-database-system/ , https://www.geeksforgeeks.org/dbms/introduction-of-parallel-database/ , https://www.geeksforgeeks.org/dbms/difference-between-parallel-and-distributed-databases/ , https://www.geeksforgeeks.org/system-design/types-of-database-replication-system-design/ , https://www.geeksforgeeks.org/shared-nothing-architecture/ . Linear/sublinear curves, startup/interference/skew and 2PC are standard Korth textbook facts (not from GfG).*

**Previous Written questions:**
- **(খ) Speedup এবং Scaleup চিত্রসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 613 (ET: N/A)]*
- **(ক) Data Fragmentation কী? ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 613 (ET: N/A)]*
- **What is distributed database?** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 660 (ET: N/A)]*
- **Which of the following distributed database system over centralized database system? (a) Software cost (b) Software complexity (c) Slow response (d) Modular growth** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*
- **Explain the concept distributed DBMS. What are the features of DBMS?** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1054 (ET: BUET)]*

## NoSQL, NewSQL & Modern Databases (1, 2)

### Big picture: three families of databases
- **SQL (relational) database** — data in **tables** (rows and columns) with a **fixed schema**; queried with SQL; follows **ACID**. Examples: MySQL, PostgreSQL, Oracle, SQL Server.
- **NoSQL database** ("Not only SQL") — GfG: "stores data using non-relational data models instead of traditional tables"; handles **structured, semi-structured and unstructured** data; **flexible schema**; usually **BASE** / eventual consistency; scales **horizontally**. Examples: MongoDB, Redis, Cassandra, Neo4j, DynamoDB, Bigtable.
- **NewSQL database** — keeps the **relational model + SQL + ACID** but adds the **horizontal scalability and speed** of NoSQL. Examples: VoltDB, CockroachDB, NuoDB, MemSQL (SingleStore), SAP HANA, Google Spanner.
- **Analogy:** SQL = a government office file cabinet with fixed printed forms; NoSQL = a big box where each folder can hold any kind of paper; NewSQL = many identical file cabinets in different buildings that still follow the strict printed-form rules.

| | **SQL (relational)** | **NoSQL** | **NewSQL** |
|---|---|---|---|
| Schema | **fixed**, defined up front | **flexible / schema-less** | fixed |
| Guarantees | **ACID** | **BASE** (eventually consistent) | **ACID** |
| Scaling | **vertical** — a bigger server | **horizontal** — more cheap nodes | **horizontal** |
| Query language | **SQL** | varies per product | **SQL** |
| Best for | transactions, reporting, anything needing correctness | huge volume, varied or rapidly changing data | both at once |
| Examples | MySQL, PostgreSQL, Oracle, SQL Server | MongoDB, Cassandra, Redis, Neo4j | **Google Spanner, CockroachDB, VoltDB** |

**NewSQL exists because the first two forced a choice nobody wanted to make:** classic RDBMS
give **ACID but scale only vertically**, NoSQL **scales horizontally but gives up strong
consistency**. NewSQL keeps the **relational model, SQL and ACID** while distributing across
nodes like NoSQL — which is what a bank needs when it outgrows one machine.

**ACID vs BASE** is the pairing to have ready. **ACID** — **Atomicity** (all of a transaction
or none), **Consistency** (it moves the database from one valid state to another),
**Isolation** (concurrent transactions do not see each other's partial work), **Durability**
(once committed, it survives a crash). **BASE** — **Basically Available**, **Soft state**,
**Eventually consistent**: the system stays up and the copies converge *afterwards*.

The deciding question in an exam answer: **if the data is money, inventory or anything where
a temporarily wrong read is unacceptable, you need ACID.** If it is a social feed, a product
catalogue or sensor telemetry, eventual consistency is a fair price for scale.

### Structured vs semi-structured vs unstructured data
| Kind | Meaning | Example | Best store |
|---|---|---|---|
| Structured | Fixed rows/columns | Bank account table | SQL |
| Semi-structured | Has tags/keys but flexible shape | JSON, XML, email headers | NoSQL document DB, SQL JSON column |
| Unstructured | No fixed model | Images, video, audio, PDF, free text | NoSQL / object storage / **BLOB/CLOB** columns |

### Storing unstructured data inside a relational DB — LOB data types (GfG)
| Type | Full form | Stores |
|---|---|---|
| **BLOB** | Binary Large Object | Raw binary: images, audio, video clips |
| **CLOB** | Character Large Object | Large text in DB character set (documents) |
| **NCLOB** | National Character Large Object | Large Unicode/national-charset text |
| **BFILE** | External Binary File | Pointer to a read-only OS file outside the DB (no commit/rollback) |
- So for the MCQ "______ data type can store unstructured data" → **BLOB** (Binary Large Object) (CLOB for large unstructured text).
```sql
CREATE TABLE customer_doc (
    id     INT PRIMARY KEY,
    photo  BLOB,        -- passport photo (binary)
    note   CLOB         -- long free text (Oracle); MySQL uses LONGTEXT
);
```

### SQL vs NoSQL (GfG)
| Aspect | SQL (Relational) | NoSQL |
|---|---|---|
| Data structure | Fixed tables, rows/columns | Flexible: documents, key-value, column, graph |
| Data model | Relational | Non-relational |
| Schema | Fixed, defined in advance | Flexible/dynamic |
| Scaling | **Vertical** — bigger single server | **Horizontal** — add more servers |
| Consistency model | **ACID** | Usually **BASE** (eventual consistency) |
| Joins | Full support | Generally avoided |
| Data types | Structured | Structured, semi-structured, unstructured |
| Query language | Standard SQL | API / own query language (e.g. MongoDB query, CQL) |
| Best for | Banking, ERP, CRM — strict consistency, complex joins | Social media, Big Data, IoT, real-time apps, changing data shapes |
| Examples | MySQL, PostgreSQL, Oracle | MongoDB (document), Redis (key-value), Cassandra (column), Neo4j (graph) |

### Same data in SQL and NoSQL (worked example)
E-commerce: a phone has `ram`, `camera`; a shirt has `size`, `colour`.
- **SQL:** one `product` table needs columns for every attribute → many **NULLs**, or many extra tables + joins.

| id | name | ram | camera | size | colour |
|---|---|---|---|---|---|
| 1 | Phone X | 8GB | 50MP | NULL | NULL |
| 2 | T-shirt | NULL | NULL | L | Blue |

- **NoSQL (MongoDB document):** each product stores only its own fields.
```json
{ "_id": 1, "name": "Phone X", "ram": "8GB", "camera": "50MP" }
{ "_id": 2, "name": "T-shirt", "size": "L", "colour": "Blue" }
```
```javascript
db.products.find({ size: "L" })      // MongoDB query = SQL: SELECT * FROM product WHERE size='L'
```

### Types of NoSQL databases (short; details in "NoSQL Data Models & CAP Theorem")
| Type | Stores | Example |
|---|---|---|
| Key-value | key → value pairs | Redis, DynamoDB |
| Document | JSON/BSON documents | MongoDB, CouchDB |
| Column-family (wide-column) | rows with dynamic column groups | Cassandra, HBase, Bigtable |
| Graph | nodes + edges | Neo4j |

### ACID vs BASE
| ACID (SQL) | BASE (NoSQL) |
|---|---|
| **A**tomicity, **C**onsistency, **I**solation, **D**urability | **B**asically **A**vailable, **S**oft state, **E**ventual consistency |
| Strong consistency after every transaction | Copies may differ for a short time, become consistent later |
| Good for money transfer | Good for likes/comments, feeds, sensor data |

### When to choose which
- Choose **SQL** when data consistency is critical, the structure is well known in advance, and queries need complex joins (banking, ERP, inventory).
- Choose **NoSQL** when the application needs to scale out fast, data is semi-structured/unstructured, real-time processing is needed, or the schema changes often.
- Choose **NewSQL** when you need **both** — SQL + ACID for financial transactions **and** huge, horizontally scaled throughput (online payment gateway, mobile financial service, global e-commerce orders).

### Limitations of traditional DBMS / RDBMS (why NoSQL and NewSQL came)
1. **Hard to scale horizontally** — designed for one big server; adding servers is difficult; vertical scaling is costly and has a ceiling.
2. **Rigid schema** — changing table structure (ALTER on millions of rows) is slow and costly.
3. **Poor fit for unstructured/semi-structured data** (images, logs, JSON, social posts).
4. **Performance bottlenecks** in very high-volume transaction processing (millions of writes/second).
5. **Distributed data** across many nodes/data centres is handled inefficiently.
6. General DBMS costs: expensive licences/hardware, complexity, need for skilled DBA, single point of failure in centralized setup.

**Limitations of NoSQL (GfG):** weak/eventual consistency, limited query flexibility (few joins), no standard query language, complex application development, distributed management complexity.

### NewSQL — how it relates to SQL and NoSQL
- **NewSQL** tries to combine the **best of both**: it keeps the relational model and SQL (and often ACID guarantees) like traditional SQL databases, but adds the **horizontal scalability** that NoSQL systems are known for — aimed at high-volume transactional workloads that also need strict consistency.
- Limitations of traditional DBMS that NewSQL/NoSQL respond to: difficulty scaling **horizontally**, rigid schemas that are costly to change, and performance limits under massive, fast-changing data.
- **From SQL it takes:** relational tables, SQL language, ACID transactions.
- **From NoSQL it takes:** shared-nothing clusters, automatic sharding, replication across nodes/data centres, in-memory speed, high throughput / low latency.
- **NewSQL features (GfG):** native clustering across nodes and data centres, strong ACID guarantees, real-time streaming analysis, high-throughput low-latency processing.
- **Examples (GfG):** SAP HANA, Microsoft Hekaton (in-memory SQL Server), NuoDB ("first cluster based SQL database"), MemSQL, VoltDB; also CockroachDB, Google Spanner (not from GfG list).

### SQL vs NoSQL vs NewSQL (GfG + standard)
| Feature | SQL | NoSQL | NewSQL |
|---|---|---|---|
| Data model | Relational | Non-relational | Relational |
| Schema | Fixed | Schema-free | Fixed (some allow flexible) |
| Properties | ACID | CAP / BASE | ACID |
| Query language | SQL | Own APIs (GfG calls it "UQL") | SQL with improvements |
| Scaling | Vertical | Horizontal (note: one GfG table wrongly says "vertical only") | Vertical **and** horizontal |
| Distributed | Mostly single server | Distributed | Distributed |
| OLTP support | Yes | Not fully | Yes, high-volume |
| Examples | MySQL, Oracle | MongoDB, Cassandra, CouchDB | VoltDB, CockroachDB |

**NewSQL advantages:** simpler apps with strong consistency, standard SQL tooling, SQL-based extensions, traditional data model on NoSQL-style clusters.
**NewSQL disadvantages:** less general than classic SQL systems, in-memory architectures inefficient for many terabytes, limited access to the rich old SQL tool ecosystem.

### Other "modern databases" (one line each, not from GfG)
- **In-memory DB** — keeps data in RAM (Redis, SAP HANA) → microsecond reads.
- **Time-series DB** — optimized for timestamped data (InfluxDB) → IoT, monitoring.
- **Graph DB** — relationships first (Neo4j) → fraud rings, social networks.
- **Cloud DBaaS** — managed DB on cloud (Amazon RDS, Aurora, Cosmos DB).

### Common exam traps & quick MCQ facts
- NoSQL = "**Not only SQL**", not "no SQL at all".
- Unstructured binary data in RDBMS → **BLOB**; large text → **CLOB**; outside file → **BFILE**.
- SQL scales **vertically**; NoSQL scales **horizontally**; NewSQL scales **both**.
- SQL → **ACID**; NoSQL → **BASE**; NewSQL → **ACID**.
- MongoDB = document; Redis = key-value; Cassandra/HBase = column-family; Neo4j = graph.
- MongoDB stores **BSON** (binary JSON) documents.
- NewSQL keeps the **relational model and SQL**.
- VoltDB, NuoDB, CockroachDB, Spanner = NewSQL.
- Banking core system → usually SQL/NewSQL (strict consistency), not plain NoSQL.
- NoSQL avoids **joins**; denormalized data is normal there.

### How to answer the previous questions
- **"______ data type can store unstructured data"** → **BLOB** (Binary Large Object); mention CLOB/NCLOB/BFILE table.
- **"Limitations of DBMS and how NewSQL relates to SQL and NoSQL"** → list 5–6 limitations above, then the "from SQL it takes / from NoSQL it takes" bullets + 3-way comparison table + examples.
- **"Difference between relational database and NoSQL database"** → SQL vs NoSQL table (8–10 rows) + the phone/T-shirt example + when to choose which.

*Source (GfG): SQL vs. NoSQL, SQL vs NoSQL vs NewSQL, Introduction of NewSQL, Introduction to NoSQL, Types of Large Objects (LOBs) — https://www.geeksforgeeks.org/sql/difference-between-sql-and-nosql/ , https://www.geeksforgeeks.org/dbms/sql-vs-no-sql-vs-new-sql/ , https://www.geeksforgeeks.org/sql/introduction-of-newsql-set-2/ , https://www.geeksforgeeks.org/dbms/introduction-to-nosql/ , https://www.geeksforgeeks.org/dbms/types-of-large-objectslobs/*

**Previous MCQ questions:**
- **______ data type can store unstructured data.** *[Coaching Exam: BB AD (ICT) EXAM TWO]*

**Previous Written questions:**
- **What are the limitations of DBMS and how to related newsql with SQL and No-SQL.** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1332 (ET: BUET)]*
- **Write difference between relational database and NoSQL database.** *[Sonali Bank Ltd. Officer IT 2021 compact it 909 (ET: N/A)]*

## Database Security, Access Control & SQL Injection (0, 0)

**Why it may come:** DCL (`GRANT`/`REVOKE`) already appears in this bank's SQL-commands questions, and security is a very common bank-IT-exam theme — a dedicated question on SQL injection or access control is a natural next step.

### What is database security?
- GfG: "Database security refers to the collective measures used to protect a database management system from malicious threats and unauthorized access."
- It protects **the data**, **the DBMS software**, **the server/OS** it runs on, and **the network/applications** that reach it.
- **Analogy:** a bank vault. A guard checks your ID (authentication), the manager decides which locker you may open (authorization/access control), CCTV records everything (auditing), and valuables are kept in locked boxes (encryption).

### CIA triad for databases
- **Confidentiality** (stop data leaks), **Integrity** (stop tampering), **Availability** (stop downtime) — the three goals every database security control serves.

| Goal | Threat example | Control example |
|---|---|---|
| Confidentiality | Hacker reads customer card numbers | Encryption, access control |
| Integrity | Insider changes account balance | Constraints, audit trail, least privilege |
| Availability | DDoS / ransomware makes DB unusable | Backups, replication, firewall |

### Common threats (GfG)
| Threat | What happens |
|---|---|
| **SQL injection** | Malicious SQL put into input fields changes the query — "the number one threat to web databases" |
| **Weak authentication / brute force** | Default or weak passwords guessed by repeated tries; no account lockout |
| **Privilege abuse (insider)** | Legitimate user with too many rights exports customer data |
| **Misconfiguration** | Default settings, open ports, no encryption, cloud DB open to the Internet |
| Malware / ransomware (not from GfG) | Encrypts or steals data files |
| Unpatched DBMS (not from GfG) | Known vulnerabilities exploited |
| Backup theft (not from GfG) | Unencrypted backup tapes/files stolen |

### Layers of security controls
| Stage | Question it answers | In SQL |
|---|---|---|
| **Authentication** | **who are you?** | login, password, certificate, OS/LDAP authentication |
| **Authorization** | **what are you allowed to do?** | **`GRANT`** and **`REVOKE`** on tables, columns and views |
| **Audit** | **what did you actually do?** | audit tables, triggers, server audit logs |

**Keep the first two apart** — the commonest definition question in the topic.
Authentication **proves identity**; authorization **grants permission**, and only after
authentication has succeeded. Being refused a table after a successful login is
**authorization** failing, not authentication.

**The privilege mechanics:** `GRANT SELECT, INSERT ON employees TO rahim;` and
`REVOKE INSERT ON employees FROM rahim;`. **`WITH GRANT OPTION`** lets the grantee pass the
privilege on to others. **Roles** group privileges so they can be granted as a unit, which is
**RBAC**. The guiding rule is **least privilege** — an application account should never
connect as **DBA**. A **view** is the standard way to give **column- and row-level** access:
grant `SELECT` on a view exposing only the non-sensitive columns, not on the base table.

**SQL injection is the attack this chain is defended against**, and the fix is not in this
diagram at all — it is in the application. Input concatenated into a query lets
`' OR '1'='1` turn a login check into "always true". The defences, in order of importance:
**parameterized queries / prepared statements** (the only real fix — the input can never be
parsed as SQL), then **input validation**, **stored procedures**, a **least-privilege database
account** so a successful injection can do little, and **error messages that do not leak
schema details**. Encryption completes the picture: **TLS for data in transit, TDE for data
at rest**, and sensitive columns **hashed with a salt** rather than encrypted.
1. **Authentication** — prove identity: strong passwords with rotation, **MFA**, account lockout.
2. **Authorization / access control** — decide permissions (DAC, MAC, RBAC, `GRANT`/`REVOKE`, views).
3. **Encryption** — data **at rest** (TDE, encrypted backups) and **in transit** (TLS/SSL); secure key rotation.
4. **Auditing & monitoring** — log every login and sensitive query; anomaly detection.
5. **Database firewall** — inspects and blocks suspicious SQL.
6. **Patching & hardening** — update DBMS, disable unused features/accounts, change defaults.
7. **Network security** — firewall, private subnet/VPC, no public IP for the DB.
8. **Backups** — regular, tested, encrypted.

### Core security practices
- Strong authentication (passwords, MFA), the **principle of least privilege** (give each user only the permissions they need), encryption of data **at rest** and **in transit**, regular patched software, and **tested** backups.
- Access control is enforced in SQL through **DCL**: `GRANT SELECT, UPDATE ON Employee TO user;` and `REVOKE UPDATE ON Employee FROM user;`.

### Access control models
| Model | Who decides | How | Typical use |
|---|---|---|---|
| **DAC** (Discretionary) | The **owner** of the object | Owner grants/revokes rights, and can pass them on (`WITH GRANT OPTION`) | Commercial DBMS, everyday systems |
| **MAC** (Mandatory) | The **system / central authority** | Labels: Top Secret > Secret > Confidential > Unclassified; access only if user's clearance ≥ object's classification | Military, government |
| **RBAC** (Role-based) | Admin defines **roles** | Permissions given to roles, users get roles | Banks, companies |

**DAC vs MAC (GfG):**
| Aspect | DAC | MAC |
|---|---|---|
| Control | Owner decides | System/admin decides |
| Passing rights | Users can share | Users cannot change |
| Flexibility | Flexible | Rigid |
| Security | Lower | Higher |
| Cost | Simple, cheap | Complex |
| Where | Commercial | Military, government |
- GfG analogy: tagging someone on an Instagram story so they can repost = DAC (you decide); "Close Friends" that nobody can repost = MAC (Instagram's rule).
- MAC rules (Bell–LaPadula, not from GfG): **no read up** (cannot read higher level), **no write down** (cannot write to lower level).

**RBAC components (GfG):** users, roles, permissions, role assignments. Steps: define roles → assign permissions → assign users → enforce → modify roles → audit.

### Access control in SQL (worked example)
```sql
-- 1. create users (MySQL syntax)
CREATE USER 'teller1'@'localhost' IDENTIFIED BY 'Str0ng#Pass';

-- 2. RBAC: create a role and give it rights
CREATE ROLE teller_role;
GRANT SELECT, INSERT ON bankdb.transactions TO teller_role;
GRANT SELECT ON bankdb.account TO teller_role;
GRANT teller_role TO 'teller1'@'localhost';

-- 3. DAC: owner lets a manager pass the right on
GRANT SELECT ON bankdb.account TO 'manager1'@'localhost' WITH GRANT OPTION;

-- 4. take away a right
REVOKE INSERT ON bankdb.transactions FROM teller_role;

-- 5. hide sensitive columns with a VIEW
CREATE VIEW account_public AS SELECT acc_no, branch FROM account;   -- no balance, no NID
GRANT SELECT ON account_public TO 'intern1'@'localhost';
```
- Line 3: `WITH GRANT OPTION` lets manager1 grant SELECT to others (DAC).
- Line 5: a **view** is a security tool — users see only allowed columns/rows.
- `REVOKE ... CASCADE` (in some DBMS) also removes rights that the user had passed on.

### SQL Injection (SQLi)
- **SQL Injection** happens when untrusted user input is inserted directly into a SQL query, letting an attacker change the query's meaning.
- Classic example: a login form builds `SELECT * FROM users WHERE user='$id'`; entering `' OR '1'='1` as input turns the condition permanently true, bypassing the login check.

**How it works — step by step:**
1. App takes input from a form/URL (e.g. `id`).
2. App glues the input straight into an SQL string.
3. Attacker types SQL symbols (`'`, `OR`, `--`, `UNION`).
4. DBMS runs the changed query → leaks, changes or deletes data.

**Vulnerable PHP (GfG):**
```php
$id = $_GET['id'];
$query = "SELECT first_name, last_name FROM users WHERE user_id = '$id';";
```
| Input typed | Query becomes | Result |
|---|---|---|
| `5` | `... WHERE user_id = '5'` | Normal: one user |
| `'` | `... WHERE user_id = '''` | Syntax error → reveals DB info |
| `1' OR '1'='1` | `... WHERE user_id = '1' OR '1'='1'` | Always true → **all users** |
| `1' UNION SELECT user, password FROM users -- ` | Adds a second query | **Passwords** leaked |
| `admin' -- ` (login) | `WHERE user='admin' -- ' AND pass='...'` | Password check commented out → login bypass |
- GfG note: `addslashes()` alone is weak — numeric input like `1 OR 1=1` still works.

**Types (GfG):**
| Type | Idea |
|---|---|
| **Error-based** | Break the syntax on purpose; read DB type, version, table names from error messages |
| **Union-based** | Add `UNION SELECT` (same number/type of columns); find column count with `ORDER BY 1, 2, 3...` until error |
| **Blind – Boolean** | No output shown; compare page for `AND 1=1` (true) vs `AND 1=2` (false) to extract data bit by bit |
| **Blind – Time-based** | Use `SLEEP(5)`; slow response = condition true |

**Impact:** stolen personal/financial data, modified or deleted data, login bypass and privilege escalation, server overload, loss of reputation.

### Prevention
| Method | How it helps |
|---|---|
| **Prepared/Parameterised statements** | Separates the SQL code from the data — user input is never treated as executable SQL |
| **Stored procedures** | Predefined queries reduce ad-hoc string building |
| **Input validation (whitelist)** | Reject unexpected characters/formats (allow only digits for an ID, etc.) |
| **ORM frameworks** | Hibernate etc. generate safe queries automatically |
| **Least privilege DB accounts** | Limits the damage even if an injection succeeds (app user cannot DROP) |
| **Generic error messages** | Hides database structure from attackers; log details privately |
| Web Application Firewall (not from GfG) | Blocks known attack patterns |

**Safe code (GfG):**
```php
$stmt = $conn->prepare("SELECT * FROM users WHERE username = ? AND password = ?");
$stmt->bind_param("ss", $username, $password);   // "ss" = two strings
$stmt->execute();
```
```java
PreparedStatement ps = con.prepareStatement("SELECT * FROM users WHERE id = ?");
ps.setInt(1, userId);          // input sent separately as data, never as SQL
ResultSet rs = ps.executeQuery();
```
- With `?` placeholders, even `1' OR '1'='1` is searched as a literal string → no match → attack fails.

### Other security tools in a DBMS (not from GfG unless marked)
- **Views** — show subsets of data.
- **Encryption**: TDE (transparent data encryption) for files; column encryption for card/NID numbers; hashing (bcrypt/SHA-256 + salt) for passwords.
- **Data masking** — show `XXXX-XXXX-1234` to support staff.
- **Audit trail** — who did what and when (needed by regulators).
- **Statistical database security** — allow only aggregate queries (AVG, COUNT) and block queries that could reveal one person's data.
- **Cloud (GfG)**: shared-responsibility model — provider secures infrastructure; you secure data, identities, configuration; use IAM, private endpoints, secrets vaults, point-in-time backups.

### Authentication vs Authorization
| | Authentication | Authorization |
|---|---|---|
| Question | Who are you? | What are you allowed to do? |
| Comes | First | After authentication |
| Example | Password, OTP, fingerprint | `GRANT SELECT`, role permissions |

### Common exam traps & quick MCQ facts
- CIA = Confidentiality, Integrity, Availability.
- DCL commands = `GRANT`, `REVOKE`.
- `WITH GRANT OPTION` → receiver can pass the privilege on (DAC).
- DAC = owner decides; MAC = system/labels decide; RBAC = permissions via roles.
- MAC is used in **military/government**; Bell–LaPadula: no read up, no write down.
- Best defence against SQL injection = **prepared (parameterised) statements**.
- `' OR '1'='1` makes WHERE always true; `--` comments out the rest of the query.
- Union-based SQLi needs the **same number of columns**.
- Blind SQLi: Boolean-based and Time-based (`SLEEP`).
- A **view** can hide columns/rows → used for security.
- Least privilege = give the minimum rights needed.
- Authentication comes **before** authorization.

### How to answer the previous questions
- No previous question yet in this bank. Likely patterns and approach:
  - **"What is SQL injection? How to prevent it?"** → definition, step-by-step how it works, the input/result table, types table, prepared-statement code, prevention table.
  - **"Explain database security threats and controls"** → CIA triad, threats table, layered controls list.
  - **"DAC vs MAC vs RBAC"** → the three tables + SQL GRANT example.
  - **"Write SQL to give/take permission"** → `GRANT ... TO`, `REVOKE ... FROM`, `WITH GRANT OPTION`, role example.

*Source (GfG): Database Security, What is SQL Injection?, Difference Between DAC and MAC, Role-Based Access Control (RBAC) — https://www.geeksforgeeks.org/dbms/database-security/ , https://www.geeksforgeeks.org/sql/sql-injection/ , https://www.geeksforgeeks.org/computer-networks/difference-between-dac-and-mac/ , https://www.geeksforgeeks.org/ethical-hacking/role-based-access-control-1/*

## Object-Oriented & Object-Relational Database Models (OODBMS, ORDBMS) (0, 0)

**Why it may come:** DBMS-type classification questions ("which is an example of DBMS") already appear; a question testing OODBMS/ORDBMS as a distinct database category is a natural follow-up, especially since this bank's DBMS-types list already names RDBMS and NoSQL.

### Why object databases were invented
- The relational model stores **simple, flat values** (one number/string per cell). Real-world data is often **complex**:
  - nested records (an address = house + road + city),
  - multi-valued attributes (a person has many phone numbers),
  - inheritance (a Student **is a** Person),
  - large media (CAD drawings, maps, images).
- GfG: relational systems had a **limited type system** and a **language-integration problem** — the types inside C++/Java objects do not match table rows, so programmers kept converting between them (the **impedance mismatch**).
- Applications that pushed this: **CAD/CAM** (computer-aided design), **GIS** (geographic information systems), multimedia, scientific and engineering data.
- **GfG's two solutions:**
  1. **Object-oriented databases (OODBMS)** — store programming-language objects directly.
  2. **Object-relational** approach — extend SQL/relational DB with object features (**ORDBMS**), or use **ORM** tools to map objects to tables automatically.
- **Analogy:** an RDBMS is an Excel sheet — every cell holds one plain value. An OODBMS is a cupboard of complete toy models — each model keeps all its parts and even its "instructions" (methods) together.

### Object-Oriented Data Model
- Combines **object-oriented programming** with a database: data and behaviour live together as **objects** (like in OOP), not as plain rows.
- `Object Oriented Data Model = Object Oriented Programming + Relational Database Model` (informally).
- GfG: real-world problems are represented as **objects with different attributes**; objects **encapsulate data and code into a single unit**.

| | **RDBMS** | **OODBMS** | **ORDBMS** |
|---|---|---|---|
| Stores | **rows in tables** | **objects**, with attributes **and methods** | tables **plus** user-defined types and objects |
| Identity | by **primary key value** | by a system-generated **OID (object identifier)** |  both |
| Complex data | must be flattened across tables | **stored directly** | supported through user-defined types |
| Language | **SQL** | the host language (C++, Java) | **SQL with object extensions (SQL:1999)** |
| Examples | MySQL, Oracle | ObjectDB, db4o, Versant | **Oracle, PostgreSQL** |

**The problem OODBMS set out to solve is the "impedance mismatch"**: application code thinks
in **objects with inheritance and methods**, while an RDBMS thinks in **flat rows**, so every
program spends effort converting between the two. An OODBMS stores the object as it is —
**data and behaviour together** — so there is nothing to translate, which suits CAD, GIS,
multimedia and engineering data where one "record" is a deeply nested structure.

**Why it did not replace the RDBMS** is the honest second half of the answer: relational
databases have **a mathematical foundation, a standard query language, decades of tuning and
a huge supply of trained staff**, and OODBMS products had none of those. What won instead was
the compromise — **ORDBMS**, which keeps tables and SQL but adds **user-defined types,
inheritance, arrays and methods**, which is why **Oracle and PostgreSQL are object-relational
rather than purely relational**. In application code the mismatch is handled by an **ORM**
(Hibernate, JPA, Django ORM) instead. The vocabulary carries over intact: a **class** is the
blueprint, an **object** is an instance of it with its own attribute values, and the methods
are shared by all instances.

### Key OOP concepts inside a database
| Concept | Meaning | Database example |
|---|---|---|
| **Object** | An instance holding data (attributes) and behaviour (methods) | Student S1 (roll 101, CSE) |
| **Attribute** | Property of an object | `roll_no`, `branch` |
| **Method** | Behaviour / real-world action | `update_marks()` |
| **Class** | A blueprint — a collection of similar objects sharing structure | `Student` |
| **Inheritance** | A new class reuses attributes/methods of a base class | `Student`, `Doctor`, `Engineer` inherit from `Person` |
| **Encapsulation** | Data and the operations on it are bundled together | Balance changed only through `deposit()` |
| **Polymorphism** | The same operation behaves differently depending on the object | `area()` for Circle vs Rectangle |
| **Object identity (OID)** | Every object has a unique, system-made ID that never changes, even if its values change | Unlike a primary key chosen by the user |
| **Reference (pointer)** | One object points to another by OID | Student → Department object |

**GfG class example:**
```
class student {
    char Name[20];
    int  roll_no;
  public:
    void search();
    void update();
}
```
- `Name`, `roll_no` = attributes; `search()`, `update()` = methods. Every stored student object carries both.

**Inheritance diagram:**
```
                      PERSON  (superclass)
                   name, address, dob
                            |
            +---------------+---------------+
            |               |               |
        STUDENT          DOCTOR         ENGINEER     (subclasses)
        roll_no         speciality         field

   Each subclass INHERITS name, address, dob and adds its own attributes.
```

This is **generalization / specialization** — the ER model's version of inheritance, drawn
with a **triangle** pointing at the superclass and known as an **ISA relationship**.
**Specialization** is top-down (start with PERSON, split out the kinds); **generalization** is
bottom-up (notice STUDENT, DOCTOR and ENGINEER share attributes, factor out PERSON).

**The two constraints that get asked:**

- **Disjoint vs overlapping** — *disjoint* means an entity belongs to **at most one**
  subclass; *overlapping* allows several (someone could be both a Doctor and an Engineer).
- **Total vs partial** — *total* means **every** PERSON must belong to some subclass (drawn
  as a double line); *partial* means some need not.

**Mapping it to tables gives three options**, and naming them is usually the question:

| Approach | Tables created | Trade-off |
|---|---|---|
| **One table per hierarchy** | **one** wide PERSON table with a `type` column | simple, **no joins** — but many **NULLs** |
| **One table per subclass** | STUDENT, DOCTOR, ENGINEER, each repeating name/address | no nulls — but the shared columns are **duplicated**, and querying all persons needs a UNION |
| **One table per class** | PERSON **plus** one table per subclass holding only its extra columns, sharing the PK | **normalized, no nulls, no duplication** — but every subclass query needs a **join** |

### OODBMS
- **OODBMS (Object-Oriented DBMS)**: GfG — an extension of object-oriented programming that "includes object-oriented concepts with the database system itself", adding **persistent objects**, integrity constraints and **transaction management**.
- Languages: **ODL** (Object Definition Language) to define classes and **OQL** (Object Query Language) to query them — standardized by ODMG (not from GfG).
- **Persistent object** = an object that survives after the program ends (stored in DB) vs a **transient** object that disappears.
- Examples (GfG): **ObjectStore, Objectivity/DB, GemStone, db4o, GigaBase, Zope Object Database (ZODB)**.

**OQL example (not from GfG):**
```sql
SELECT s.name
FROM   Students s
WHERE  s.department.name = 'CSE';   -- follow the reference with a dot, no JOIN needed
```

### ORDBMS
- **ORDBMS (Object-Relational DBMS)**: GfG — "an enhancement of the basic relational database system which provides object-oriented characteristics as well as maintains relational characteristics." It gives "all the facilities of RDBMS with the additional support of object oriented concepts."
- Still uses **tables and SQL** (object extensions came in **SQL:1999**, not from GfG).
- Features (GfG): user-defined (structured) types, **collections** (arrays, lists, sets), **inheritance and polymorphism**, classes and objects inside tables.
- Examples (GfG): **Oracle, IBM DB2, Informix, PostgreSQL**.

**ORDBMS SQL example — PostgreSQL / SQL:1999 style (not from GfG):**
```sql
-- 1. user-defined structured type
CREATE TYPE address_t AS (house VARCHAR(10), road VARCHAR(30), city VARCHAR(20));

-- 2. table using the type + an array (multi-valued attribute)
CREATE TABLE person (
    id      INT PRIMARY KEY,
    name    VARCHAR(40),
    addr    address_t,          -- nested record in ONE column
    phones  VARCHAR(15)[]       -- many phone numbers in ONE column
);

-- 3. table inheritance (PostgreSQL)
CREATE TABLE student (roll_no INT) INHERITS (person);

INSERT INTO student VALUES (1, 'Rahim', ROW('12','Mirpur Rd','Dhaka'), ARRAY['017..','018..'], 101);
SELECT name, (addr).city, phones[1] FROM student;
```
- Expected output: `Rahim | Dhaka | 017..`.
- `INHERITS (person)` means `student` gets all `person` columns plus `roll_no` — inheritance inside a relational DB.

### RDBMS vs ORDBMS (GfG)
| Aspect | RDBMS | ORDBMS |
|---|---|---|
| Foundation | Relational model | Relational + object-oriented |
| Data handled | Simple data only | Simple **and** complex data types |
| Extensibility | Not extensible | New (user-defined) data types |
| OOP support | Poor | Inheritance, polymorphism |
| Maturity | Mature (since 1970) | Newer, still developing |
| Examples | MS SQL Server, MySQL, SQLite, MariaDB | PostgreSQL, Oracle, DB2 |
- Note: one GfG table writes "OQL" as ORDBMS's query language, but the main GfG OODBMS-vs-ORDBMS page (and textbooks) say ORDBMS uses **SQL with object extensions**; OQL belongs to OODBMS. Use the second in exams.

### OODBMS vs ORDBMS
| Aspect | OODBMS | ORDBMS |
|---|---|---|
| Base | Object-oriented programming, extended with persistence | A **relational** DBMS, extended with object features |
| Data representation | Objects and classes | Tables **and** objects |
| Query language | ODL/OQL (object-style) | **SQL**, with object-oriented extensions |
| SQL support | Weak/none | Full |
| Query efficiency (GfG) | Low | High |
| Constraints | Depends on product | Keys, entity integrity, referential integrity |
| Standardization | Lacking | Well established |
| Examples | ObjectStore, db4o, GemStone | Oracle, PostgreSQL, DB2 |
| Best for | Complex, deeply nested, object-shaped data | Projects needing both relational strength and some object features |

### RDBMS vs OODBMS vs ORDBMS — one-glance table
| | RDBMS | OODBMS | ORDBMS |
|---|---|---|---|
| Unit of data | Row in a table | Object | Row that can hold objects |
| Identity | Primary key (user chosen) | OID (system made) | Primary key + optional object refs |
| Relationships | Foreign keys + JOIN | Direct references/pointers | Both |
| Complex types | No | Yes | Yes |
| Language | SQL | OQL / host language | SQL:1999+ |

### ORM — the third option (GfG)
- **Object-Relational Mapping (ORM)** is a programming technique (not a DBMS) that "acts as a translator" between objects and relational tables.
- Class → table, property → column, object → row, object links → foreign keys; CRUD calls become SQL automatically.
- Example: **Hibernate** (Java, uses HQL), also JPA, Django ORM, Entity Framework (not from GfG).
- Advantages: abstraction from SQL, portability across DBs, code reuse, maintainability.

### Advantages and disadvantages
| | Advantages | Disadvantages |
|---|---|---|
| OODBMS | Models complex data naturally, direct match to program objects (less impedance mismatch), reusable via inheritance | Weak/no SQL support, no real standardisation, steeper learning curve, more complex |
| ORDBMS | Keeps full SQL power, scales like RDBMS, easy migration from RDBMS | More complex to implement, some overhead from mixing two paradigms |
- GfG general weaknesses of object-based databases: limited adoption, no universal standard, **no view support**, performance overhead, weaker security mechanisms.

### Applications
- CAD/CAM and engineering design, GIS/maps, multimedia libraries, telecom network models, scientific data — places where objects are deep and nested (OODBMS/ORDBMS).
- Everyday business apps with some complex columns (JSON, arrays, geometry) → ORDBMS such as PostgreSQL/Oracle.

### Common exam traps & quick MCQ facts
- OODBMS = Object-**Oriented** DBMS; ORDBMS = Object-**Relational** DBMS.
- OODBMS query language = **OQL**; definition language = **ODL**.
- ORDBMS keeps **SQL** (object extensions in **SQL:1999**).
- PostgreSQL, Oracle, DB2, Informix = ORDBMS examples.
- ObjectStore, db4o, GemStone, Objectivity = OODBMS examples.
- **OID** is system-generated and never changes; primary key is user-chosen.
- Persistent object = survives program end; transient object = lives only in memory.
- Object databases arose from **complex data** + **impedance mismatch**.
- ORM (Hibernate) is a **technique/tool**, not a DBMS.
- RDBMS cannot store multi-valued/nested attributes directly (1NF); ORDBMS can (arrays, structured types).

### How to answer the previous questions
- No previous question yet in this bank. Likely patterns and approach:
  - **"What is object-oriented data model? Explain its components."** → definition, the concept table, the `student` class example, inheritance diagram.
  - **"Difference between OODBMS and ORDBMS"** → the comparison table + examples + one line each of pros/cons.
  - **"RDBMS vs ORDBMS"** → GfG table + SQL `CREATE TYPE` / `INHERITS` example.
  - **MCQ "Which is an ORDBMS / which language does OODBMS use?"** → PostgreSQL/Oracle; OQL.

*Source (GfG): Basic Object Oriented Data Model, Difference Between OODBMS and ORDBMS, Difference between RDBMS and ORDBMS, Object-Based Databases, Object-Relational Mapping (ORM) in DBMS — https://www.geeksforgeeks.org/dbms/basic-object-oriented-data-model/ , https://www.geeksforgeeks.org/dbms/difference-between-oodbms-and-ordbms/ , https://www.geeksforgeeks.org/dbms/difference-between-rdbms-and-ordbms/ , https://www.geeksforgeeks.org/computer-science-fundamentals/object-based-databases/ , https://www.geeksforgeeks.org/dbms/what-is-object-relational-mapping-orm-in-dbms/*

## Query Processing & Query Optimization (Execution Plans) (0, 0)

**Why it may come:** Indexing (which exists to speed up queries) is already a real topic here; the natural next question is **how the DBMS itself decides** the fastest way to run a query.

### What is query processing? (simple first)
- You write SQL in a **high-level** way: you say **what** you want, not **how** to get it.
- The DBMS must turn that request into **low-level steps** that read blocks from the disk, filter rows, join tables and return the result.
- **Query processing** = the whole journey of a query: **translate** the SQL → **optimize** it → **execute** it at the physical file-system level (GfG).
- **Query optimization** = the middle step: "A single query can be executed in many ways. Query optimization helps choose the most efficient plan by comparing different execution methods to find the one with the lowest cost" (GfG).
- **Real-life analogy:** you tell a taxi driver "take me to the airport" (SQL). The driver (optimizer) picks the route — highway or side roads — using knowledge of traffic (statistics). You get the same destination either way, but one route is much faster.

### Query processing pipeline
1. **Parsing/translation** — the SQL query is converted into an internal form (close to relational algebra).
2. **Optimization** — the optimizer compares several possible **execution plans** and picks the cheapest one.
3. **Execution** — the chosen plan actually runs and returns results.

![Query processing block diagram: SQL QUERY feeds into PARSER/TRANSLATOR, which feeds the OPTIMIZER; the OPTIMIZER also reads the DATABASE CATALOG; its output goes to the EXECUTION ENGINE, which reads DATA](images/query-processing.webp)

*The same pipeline seen from the optimizer's side. After parsing, the query becomes a **relational algebra expression**, and the optimizer rewrites it into cheaper but equivalent forms. The classic rewrites are worth naming: **push selections down** (filter rows as early as possible, so fewer rows travel up the tree), **push projections down** (drop unneeded columns early), and **choose the join order and join algorithm** — nested loop, sort-merge or hash join — based on the catalog statistics. Cost is estimated mainly in **disk I/O**, since that dominates. This is also why an **index** changes everything: it gives the optimizer a cheaper access path than a full table scan. (Diagram: GeeksforGeeks, "SQL Query Processing".)*

### Step 1 in detail — Parsing (GfG)
| Check | What it does | Example of failure |
|---|---|---|
| **Lexical analysis** | Breaks the query text into **tokens** (keywords, names, operators) | — |
| **Syntax check** | Is the SQL grammatically correct? Builds a **parse tree** | `SELECT * FORM employee` (FORM misspelt) |
| **Semantic check** | Do the tables/columns really exist? Are the types sensible? | `SELECT age FROM employee` when there is no `age` column |
| **Shared pool check** (Oracle style) | Has the same query (same hash) been run before? If yes, reuse the old plan and skip optimization ("soft parse") | — |
- The **translator** then converts the checked parse tree into a **relational algebra expression** (the internal representation).

### Step 2 in detail — Optimization
- The optimizer has three parts (GfG, Advanced Query Optimization):
| Part | Job |
|---|---|
| **Transformer** | Rewrites the query into an equivalent but cheaper form (e.g. a subquery into a join) |
| **Estimator** | Estimates **selectivity** (fraction of rows that pass a filter), **cardinality** (number of rows each step returns) and **cost** (CPU + memory + disk I/O) |
| **Plan generator** | Tries different **access paths**, **join methods** and **join orders** and keeps the lowest-cost plan |
- **Row source generation**: the best plan is turned into an executable, iterative program for the SQL engine.
- Optimization applies to **DML** (SELECT/INSERT/UPDATE/DELETE), normally not to DDL (unless the DDL contains a subquery).

### Step 3 — Evaluation / Execution
- The **query execution engine** runs the plan step by step and returns the rows to the user.

### Query Evaluation / Execution Plan
- A **Query Evaluation Plan** (also called an **access plan**) is the program the optimizer builds, made of **annotated relational algebra steps** ("evaluation primitives"), showing exactly how the DBMS will fetch and combine the data — which index to use, which join order, and so on.
- Tools like `EXPLAIN` show this plan so a developer can see why a query is slow.

```sql
EXPLAIN SELECT name FROM Employee WHERE dept_id = 10;
```
- Line by line: `EXPLAIN` asks the DBMS "do not run it, just tell me your plan". The output shows things like **access type** (full table scan vs index lookup), **index used**, and **estimated rows**.
- If the output says "full table scan" on a big table, adding an index on `dept_id` usually fixes it.

### Two families of optimization
| | Heuristic (rule-based) optimization | Cost-based optimization |
|---|---|---|
| Idea | Apply fixed rules that are "almost always" good | Generate many equivalent plans, estimate the cost of each, pick the lowest |
| Uses statistics? | No | Yes (row counts, distinct values, indexes) |
| Typical rules | Push selection down, push projection down, do the most selective join first | Cost formula = disk I/O + CPU + memory |
| Speed of optimizing | Very fast | Slower (search space can be huge) |
| Quality of plan | Good but not always best | Usually best |
- **Adaptive query optimization** (GfG): the plan can be changed **during run time** when the real row counts differ from the estimates.

### Equivalence rules used by the optimizer (GfG — 12 rules, key ones)
| # | Rule | Meaning in plain words |
|---|---|---|
| 1 | σ<sub>c1 ∧ c2</sub>(E) = σ<sub>c1</sub>(σ<sub>c2</sub>(E)) | A selection with AND can be split into two selections (**cascade of σ**) |
| 2 | σ<sub>c1</sub>(σ<sub>c2</sub>(E)) = σ<sub>c2</sub>(σ<sub>c1</sub>(E)) | Selections are **commutative** — apply the most filtering one first |
| 3 | π<sub>L1</sub>(π<sub>L2</sub>(E)) = π<sub>L1</sub>(E) | Only the **outermost projection** matters (cascade of π) |
| 4 | σ<sub>c</sub>(E1 × E2) = E1 ⋈<sub>c</sub> E2 | Cartesian product + selection = **theta join** (avoid huge cross products) |
| 5 | E1 ⋈ E2 = E2 ⋈ E1 | Joins are **commutative** |
| 6 | (E1 ⋈ E2) ⋈ E3 = E1 ⋈ (E2 ⋈ E3) | Joins are **associative** — choose the order giving smaller intermediate results |
| 7 | σ<sub>c</sub>(E1 ⋈ E2) = σ<sub>c</sub>(E1) ⋈ E2 (if c uses only E1's attributes) | **Push selection down** before the join |
| 8 | π distributes over ⋈ | **Push projection down** — drop unneeded columns early |
| 9-10 | ∪ and ∩ are commutative and associative | Set operations can be regrouped |
| 11 | σ distributes over set difference | Filter before subtracting |
| 12 | π distributes over ∪ | Project each side before union |
- GfG: "A set of equivalence rules is said to be **minimal** if no rule can be derived from any combination of the others."

### Worked example 1 — pushing selection down (GfG style)
Query: *Find names of Music-department instructors and the titles of the courses they teach.*
- **Unoptimized:** π<sub>name, title</sub>(σ<sub>dept_name='Music'</sub>(instructor ⋈ (teaches ⋈ course)))
- **Optimized:** π<sub>name, title</sub>((σ<sub>dept_name='Music'</sub>(instructor)) ⋈ (teaches ⋈ course))
- Why better: `dept_name` exists only in `instructor`, so filter it **first**. Suppose instructor has 1,000 rows and only 20 are in Music → the join now starts with 20 rows, not 1,000 (50 times smaller input).

### Worked example 2 — numbers on join order
Tables: `Student` 10,000 rows, `Dept` 50 rows, `Result` 100,000 rows. Query asks only for students of dept 'CSE' (say 1 dept, 200 students).
| Plan | Intermediate size | Comment |
|---|---|---|
| (Student × Result) first, then filter | 10,000 × 100,000 = **10<sup>9</sup>** rows | Disaster |
| Student ⋈ Result, then filter by dept | about 100,000 rows | Still big |
| σ<sub>dept='CSE'</sub>(Student) = 200 rows, then ⋈ Result | about 200 × 10 results = **2,000** rows | Best — filter first, then join |

### Join algorithms the optimizer chooses from (GfG)
| Algorithm | How it works | Best when | Cost idea (b = disk blocks) |
|---|---|---|---|
| **Nested loop join** | For every row of outer table, scan the whole inner table | Small tables, any join condition (=, >, <) | n<sub>r</sub> × b<sub>s</sub> + b<sub>r</sub> (row-by-row) (not from GfG) |
| **Block nested loop** | Same but block-by-block, using buffer | Medium tables | ⌈b<sub>outer</sub> / buffer⌉ × b<sub>inner</sub> |
| **Index nested loop** | Uses an index on the inner table instead of full scan | Index exists on join column | Much cheaper than plain nested loop (not from GfG) |
| **Sort-merge join** | Sort both tables on the join column, then merge | Large tables, already sorted | Sort cost + b<sub>r</sub> + b<sub>s</sub> |
| **Hash join** | Build hash table on smaller table, probe with the other | Large tables, equality joins only | about 3 × (b<sub>r</sub> + b<sub>s</sub>) |
- GfG: nested loop is "simple to implement with minimal memory overhead" but its time complexity "is usually greater than that of hash and sort-merge joins."

```c
/* Nested loop join — pseudocode */
for each row r in Outer          /* outer loop: once per outer row   */
    for each row s in Inner      /* inner loop: full scan every time */
        if (r.id == s.id)        /* join condition                   */
            output (r, s);       /* add matching pair to result      */
```
- Outer table with 100 rows and inner with 1,000 rows → 100 × 1,000 = **100,000** comparisons.

### Worked example 3 — block nested loop cost
- Outer R = 400 blocks, inner S = 1,000 blocks, buffer gives 100 blocks for the outer.
- Cost = ⌈400 / 100⌉ × 1,000 = 4 × 1,000 = **4,000 block reads** (+ 400 to read R once = 4,400).
- If we swap (S outer): ⌈1,000/100⌉ × 400 = 4,000 too, plus 1,000 = 5,000 → putting the **smaller table outside** is cheaper.

### Cost factors an optimizer weighs
- Number of rows in each table, whether a useful **index** exists, the size of intermediate results, and the cost of disk I/O versus in-memory operations.
- **Disk I/O (block transfers + seeks)** is usually the most important cost, because disk is far slower than CPU.
- Statistics stored in the **data dictionary / catalog**: number of tuples (n<sub>r</sub>), number of blocks (b<sub>r</sub>), number of distinct values V(A, r), index height.

### Why optimization matters
- The **same** logical query can be executed in many different physical ways (different join orders, with or without an index) — each with a very different **cost** in time, memory and disk I/O.
- **Query optimization** automatically compares these plans and picks the one with the **lowest estimated cost**, without the user needing to write the query differently.

### Advantages of query optimization (GfG)
- **Faster user experience** — responses come quicker.
- **Higher throughput** — more queries per second.
- **Less hardware strain** — lower CPU and disk usage.

### Practical tuning techniques (GfG, Advanced Query Optimization)
- Use `EXPLAIN` (query explainer), create suitable **indexes**, use **bitmap indexes** for low-cardinality columns (e.g. gender), **batch** many queries together, **cache** frequent results in memory, and **denormalize** read-heavy tables to avoid joins.
- Write `SELECT col1, col2` instead of `SELECT *`; avoid functions on indexed columns in `WHERE` (e.g. `WHERE YEAR(d)=2024` cannot use an index on `d`) (not from GfG).

### Common exam traps & quick MCQ facts
- Three steps of query processing: **Parsing & translation → Optimization → Evaluation/Execution**.
- Parser does **syntax** check; semantic check verifies tables/columns exist.
- SQL is converted into **relational algebra** internally.
- A plan made of annotated relational algebra operations = **query evaluation plan / execution plan / access plan**.
- `EXPLAIN` (MySQL/PostgreSQL) or `EXPLAIN PLAN` (Oracle) shows the plan.
- **Heuristic** = rule-based; **cost-based** = uses statistics.
- Most important heuristic: **perform selection (σ) as early as possible**, then projection (π).
- Avoid **Cartesian product**; convert it to a join.
- Optimizer parts: **transformer, estimator, plan generator**.
- **Selectivity** = fraction of rows passing a condition; **cardinality** = number of rows.
- Biggest cost component = **disk I/O**.
- **Hash join** works only for equality (equi-join); nested loop works for any condition.
- Join is commutative and associative → optimizer can reorder joins.
- The user does **not** need to rewrite SQL — the DBMS optimizes automatically.

### How to answer the previous questions
- No previous question yet in this bank. Likely patterns and approach:
  - **"Describe the steps of query processing."** → three steps with the pipeline diagram + parsing table.
  - **"What is query optimization? Why is it needed?"** → definition + taxi analogy + worked example 2 (10<sup>9</sup> vs 2,000 rows) + advantages.
  - **"Heuristic vs cost-based optimization"** → the comparison table.
  - **"Give equivalence rules / optimize this relational algebra expression"** → rules table; push σ down as in worked example 1.
  - **"Explain nested loop / hash / sort-merge join"** → join algorithm table + pseudocode + worked example 3.
  - **MCQ "Which shows the execution plan?"** → `EXPLAIN`.

*Source (GfG): Query Evaluation Plan in SQL, Query Optimization in Relational Algebra, Query Processing in SQL, Advanced Query Optimization in DBMS, Nested Loop Join in DBMS — https://www.geeksforgeeks.org/dbms/query-evaluation-plan-in-sql/ , https://www.geeksforgeeks.org/dbms/query-optimization-in-relational-algebra/ , https://www.geeksforgeeks.org/sql-query-processing/ , https://www.geeksforgeeks.org/dbms/advanced-query-optimization-in-dbms/ , https://www.geeksforgeeks.org/dbms/nested-loop-join-in-dbms/*

## Database Recovery Techniques (Log-Based Recovery, Checkpoints) (0, 0)

**Why it may come:** Backup & Disaster Recovery is already a real topic in this bank (backup **copies**); the natural, deeper follow-up is how a DBMS recovers using its own **transaction logs**, which is a distinct classic DBMS-course topic.

### What is database recovery? (simple first)
- **Recovery** = bringing the database back to a **correct (consistent) state** after something goes wrong — power cut, OS crash, software bug or disk damage.
- It protects two ACID properties (GfG):
  - **Atomicity** — a transaction is done fully or not at all (so half-done work must be **undone**).
  - **Durability** — once committed, a change must survive any crash (so lost committed work must be **redone**).
- **Analogy:** a shopkeeper writes every sale in a **diary first** and then changes the cash box. If a power cut confuses him, he opens the diary and fixes the cash box from it. The diary = **log**.

### Why failures happen — failure classification (GfG)
| Failure type | Cause | What is lost | Recovered by |
|---|---|---|---|
| **Transaction failure** | *Logical error* (bad input, code error, divide by zero) or *system error* (DBMS kills it because of **deadlock** or no resources) | Only that transaction's work | Undo that transaction (rollback) |
| **System crash** ("soft failure") | Power cut, OS error, hardware/software bug, main-memory crash | Contents of **volatile memory** (RAM buffers); disk is OK | Log-based recovery (undo + redo) |
| **Disk failure** ("media / hard failure") | Head crash, read/write error | Part of the **non-volatile disk** itself | Restore from **backup** + replay archived log |

### Storage types used in recovery (not from GfG)
| Storage | Survives crash? | Example |
|---|---|---|
| **Volatile** | No | RAM, cache |
| **Non-volatile** | Survives crash, but disk can fail | Hard disk, SSD |
| **Stable** | Assumed to never lose data (built by keeping copies on several disks/sites) | RAID mirrors, remote copies — the log is kept here |

### Logs: the foundation of recovery
- The DBMS keeps a **log** — a record of every operation — **before** applying it to the actual database, so a crash can always be undone or redone from the log.

| Log entry | Format | Meaning |
|---|---|---|
| Start | `<Tn, Start>` | Transaction Tn began |
| Update | `<Tn, Attribute, Old, New>` | Changed a value from Old to New |
| Commit | `<Tn, Commit>` | Transaction Tn finished successfully |
| Abort | `<Tn, Abort>` | Transaction Tn was rolled back (not from GfG) |
- GfG example of an update record: `<T1, City, 'Gorakhpur', 'Noida'>` — T1 changed City from Gorakhpur to Noida.

| Found in the log | Action | Why |
|---|---|---|
| `<T, start>` **and** `<T, commit>` | **REDO** T | it was committed, so **durability** demands its effects survive — even if they were still only in the buffer |
| `<T, start>` but **no** `<T, commit>` | **UNDO** T | it never committed, so **atomicity** demands none of its effects remain |

**The log is written before the data — that is the whole mechanism.** Under **WAL
(Write-Ahead Logging)**, the log record reaches stable storage **before** the corresponding
data page does, so after a crash the log always knows at least as much as the database files.
Each record holds **(transaction id, data item, old value, new value)**, which is exactly what
UNDO and REDO need.

**A checkpoint is what stops recovery taking forever.** Periodically the DBMS flushes the
buffers and writes a `<checkpoint>` record listing the transactions active at that moment.
On restart, **recovery need only scan backwards to the last checkpoint** rather than reading
the entire log from the beginning — anything committed before it is already safely on disk.

**Deferred vs immediate update** is the related comparison: under **deferred** update,
changes are written to the database **only after commit**, so recovery **never needs UNDO**;
under **immediate** update, changes may reach the database **before** commit, so recovery
needs **both UNDO and REDO**. Real systems use immediate update with WAL.

The failures this protects against are **transaction failure** (an error or deadlock —
roll back one transaction), **system crash** (power or software — log-based recovery as
above) and **media failure** (the disk itself — log replay cannot help, you need the
**backup** plus the archived logs).

### Write-Ahead Logging (WAL) rule
- **WAL**: the log record of a change must reach **stable storage before** the changed data page is written to disk (GfG, ARIES).
- A transaction counts as **committed only after its commit record is on disk**.
- Log records first collect in a memory buffer called the **log tail**, which is flushed to disk when full or at commit.
- Why: if the data page reached disk but the log did not, the DBMS would have no "old value" to undo with.

### Undo and Redo
- **Undo**: reverses an **uncommitted** transaction's changes (using the log's "old value") — needed because its dirty data might already have reached disk.
- **Redo**: re-applies a **committed** transaction's changes (using the log's "new value") — needed because a committed transaction's data might **not** yet have reached disk when the crash happened.
- GfG examples:
  - **Undo:** T1 changes balance 500 → 600, then fails before commit → recovery puts balance back to **500**.
  - **Redo:** T2 commits balance 300 → 400, but crash comes before the page is written → recovery writes **400** again.
- Undo and redo are **idempotent** — doing them twice gives the same result, so a crash during recovery is safe (not from GfG).

### Immediate vs Deferred database modification
| | Immediate | Deferred |
|---|---|---|
| When changes are written to the DB | **During** the transaction, before commit | **Only after** commit |
| Needs Undo? | Yes | No — nothing was written early |
| Needs Redo? | Yes | Yes |
| Other name | **Undo/Redo** algorithm | **No-Undo/Redo** algorithm |
| Log must hold | Old **and** new value | Only new value is really needed |

### Worked example 1 — which to undo, which to redo (no checkpoint)
Log at crash time:
```
<T1, Start>
<T1, A, 1000, 950>
<T2, Start>
<T1, B, 2000, 2050>
<T1, Commit>
<T2, C, 700, 600>
<T3, Start>
<T3, D, 50, 80>
<T3, Commit>
---- crash ----
```
- T1: has Start **and** Commit → **REDO** (A = 950, B = 2050).
- T2: Start but **no** Commit → **UNDO** (C back to 700).
- T3: Start and Commit → **REDO** (D = 80).
- Order: undo is done scanning the log **backward**; redo is done scanning **forward**.
- With **deferred** modification: T2 never wrote anything to the DB, so simply **ignore** T2; redo T1 and T3.

### Checkpoints
- A **checkpoint** is a saved snapshot: "everything before this point is safely on disk." It lets recovery **skip** scanning the whole log — only the log **after** the last checkpoint needs checking.
- Steps: write a `begin_checkpoint` record → flush data to stable storage → write an `end_checkpoint` record.
- GfG (Database Recovery Techniques) lists the work done at a checkpoint as:
  1. Force all log records in memory to stable storage.
  2. Force all modified (dirty) buffer pages to disk ("hardening").
  3. Write a `<checkpoint L>` record, where **L** = list of transactions active at that moment.
- **Recovery with a checkpoint**: find the most recent checkpoint → **redo** every transaction that committed after it → **undo** every transaction that was still active (no commit) at the crash.
- Transactions that **committed before** the checkpoint need **no action**.

### Worked example 2 — checkpoint (GfG style)
```
T1: Start .......................... (no commit)      crash
T2: Start ....... Commit
T3:        Start ............ Commit
T4:                    Start ......... (no commit)    crash
        ^ checkpoint                                  ^ failure
```
- **Redo list** = transactions with a Commit record after the checkpoint: **T2, T3**.
- **Undo list** = transactions with Start but no Commit/Abort: **T1, T4**.
- A transaction that started and committed fully before the checkpoint would be ignored.

### Types of checkpoints (GfG)
| Type | Who triggers | Used in |
|---|---|---|
| **Automatic** | DBMS at fixed intervals (e.g. SQL Server background process) | Large, busy databases |
| **Manual** | DBA explicitly | Small databases, before maintenance/upgrade |
- **Trade-off:** frequent checkpoints → faster recovery but more disk writes during normal work.

### Shadow paging (no log needed)
- Keeps **two page tables** (GfG):
  - **Shadow page table** — points to the original pages; never changed during the transaction.
  - **Current page table** — points to new copies of the pages the transaction modifies.
- **Commit** → the current page table becomes the new shadow (one atomic pointer switch).
- **Failure** → throw away current table, keep the shadow → **no undo, no redo** needed.

![Shadow paging diagram: on the left the Current Page Table after updating pages 3 and 5, on the right the Shadow Page Table which is not updated, and in the middle the database disk blocks containing Page 3 (Old), Page 4, Page 1, Page 5 (Old), Page 2, Page 6, Page 3 (New) and Page 5 (New), with free blocks below](images/shadow-paging.png)

*Shadow paging gives atomicity and durability **without a log**. Two page tables exist: the **shadow page table is frozen** at the state when the transaction began, and the **current page table** is the one being updated. Crucially, **a modified page is never overwritten in place** — the new version is written to a **free block** (see Page 3 New and Page 5 New) and only the *current* table's pointer is moved, while the shadow table still points at the old block. So **to abort, you simply discard the current table** and the old pages are still intact; **to commit, you make the current table the new shadow table** in one atomic write. The trade-off: recovery is instant and no undo is needed, but the database gets **fragmented** (pages scatter as they move), **garbage collection** is required for the orphaned old pages, and it does not handle **concurrent transactions** well — which is why real systems use **log-based recovery** instead. (Diagram: GeeksforGeeks, "Introduction of Shadow Paging".)*
| Shadow paging advantages | Shadow paging disadvantages |
|---|---|
| No log overhead, no undo/redo | Data **fragmentation** (pages scattered) |
| Recovery is almost instant | Copying page tables is costly for big DBs |
| Simple idea | Needs **garbage collection** of old pages; hard with concurrent transactions |

### ARIES (Algorithm for Recovery and Isolation Exploiting Semantics)
- A real-world recovery algorithm built on **WAL** (used in IBM DB2, SQL Server).
- Every log record has a unique, increasing **LSN** (Log Sequence Number); each page stores **pageLSN** = LSN of the last update applied to it.
- Checkpoint stores the **Transaction Table** and the **Dirty Page Table**.
- Three phases on restart:
  1. **Analysis** — from the last checkpoint, rebuild which transactions were active and which pages were dirty.
  2. **Redo** — replay history forward from the smallest dirty-page LSN ("repeat history").
  3. **Undo** — scan backward and roll back the **loser** (uncommitted) transactions.

### Log-based vs shadow paging
| | Log-based recovery | Shadow paging |
|---|---|---|
| Uses a log | Yes | No |
| Undo/redo | Needed | Not needed |
| Concurrency support | Good | Poor |
| Overhead | Writing log records | Copying pages and page tables |
| Used in practice | Almost all real DBMS | Rare (some simple/embedded systems) |

### Advantages and disadvantages of log-based recovery
| Advantages | Disadvantages |
|---|---|
| No committed transaction is ever lost | Extra overhead — every change is logged first |
| Checkpoints make recovery much faster | Large transaction volumes make big log files |
| Works even with many concurrent transactions | Replaying a very long log after a crash still takes time |
| Supports incremental backup and point-in-time restore | Needs careful management to stay consistent |

### Common exam traps & quick MCQ facts
- Recovery guarantees **Atomicity** and **Durability**.
- Undo uses **old value**; redo uses **new value**.
- Uncommitted → **undo**; committed → **redo**.
- Deferred update = **no-undo/redo**; immediate update = **undo/redo**.
- **WAL**: log first, data later.
- Checkpoint reduces **recovery time** and **log size**.
- Transactions finished **before** the checkpoint → **no action**.
- Shadow paging needs **no log** and **no undo/redo**.
- ARIES phases in order: **Analysis → Redo → Undo**.
- **LSN** = Log Sequence Number.
- System crash = **soft failure** (RAM lost); disk failure = **hard/media failure** (needs backup).
- Deadlock-killed transaction = **transaction failure (system error)**.
- The log itself is kept on **stable storage**.

### How to answer the previous questions
- No previous question yet in this bank. Likely patterns and approach:
  - **"What is log-based recovery? Explain undo and redo."** → log record table + undo/redo definitions with the 500/600 and 300/400 examples.
  - **"Given this log, which transactions are undone/redone?"** → worked examples 1 and 2 (commit → redo, no commit → undo, before checkpoint → ignore).
  - **"What is a checkpoint? Why is it used?"** → definition + 3 steps + types + trade-off.
  - **"Immediate vs deferred modification"** → comparison table.
  - **"What is shadow paging? Compare with log-based recovery"** → diagram + the two tables.
  - **"Classify database failures"** → failure classification table.
  - **MCQ "ARIES phases / WAL rule"** → Analysis, Redo, Undo; log before data.

*Source (GfG): Log based Recovery in DBMS, Checkpoints in DBMS, Database Recovery Techniques in DBMS, Algorithm for Recovery and Isolation Exploiting Semantics (ARIES), Failure Classification in DBMS — https://www.geeksforgeeks.org/dbms/log-based-recovery-in-dbms/ , https://www.geeksforgeeks.org/dbms/checkpoints-in-dbms/ , https://www.geeksforgeeks.org/dbms/database-recovery-techniques-in-dbms/ , https://www.geeksforgeeks.org/dbms/algorithm-for-recovery-and-isolation-exploiting-semantics-aries/ , https://www.geeksforgeeks.org/dbms/failure-classification-in-dbms/ (failure page summarised from search result)*

## Deadlock Detection, Prevention & Timestamp-Based Protocols (0, 0)

**Why it may come:** deadlock is already mentioned in passing inside this bank's Transaction/ACID questions ("when does a deadlock occur and how do you prevent it"); a dedicated topic on the actual detection/prevention **algorithms** is the natural next-level question.

### What is a deadlock?
- A **deadlock** happens when two or more transactions each hold a resource the other needs, and each **waits forever** for the other to release it — a circular wait with no way out on its own.
- **Analogy:** two cars meet on a one-lane bridge from opposite sides. Neither can move forward, neither will reverse → both stuck forever.
- GfG example: T1 locks the **Student** table and needs **Grade**; T2 locks **Grade** and needs **Student**. Both wait forever.

![Deadlock in DBMS: Transaction T1 holds the Student resource and requests Grade, while Transaction T2 holds Grade and requests Student, so the two hold and request arrows cross](images/deadlock-dbms.png)

*The crossing arrows are the deadlock. **T1 holds Student and wants Grade; T2 holds Grade and wants Student** — neither will release what it has until it gets what it wants, so both wait forever. A deadlock needs **all four Coffman conditions at once**: **mutual exclusion**, **hold and wait**, **no preemption** and **circular wait**; break any one and deadlock becomes impossible. Databases handle it three ways: **prevention** (ordering resources, or timestamp schemes such as **wait-die** and **wound-wait**), **avoidance** (banker's algorithm), or — what real DBMSs actually do — **detection and recovery**: let it happen, find the cycle, then **abort one transaction as the victim** and roll it back. (Diagram: GeeksforGeeks, "Deadlock in DBMS".)*

### Four conditions needed for deadlock (all must hold together)
1. **Mutual exclusion** — a resource can be held by only one transaction at a time.
2. **Hold and wait** — a transaction holds one resource while waiting for another.
3. **No preemption** — a resource cannot be forcibly taken away.
4. **Circular wait** — a cycle of transactions each waiting on the next.
- Break **any one** of the four → no deadlock is possible. This is the idea behind every prevention method.

### Problems caused by deadlocks (GfG)
- Transactions stuck forever, **throughput drops**, locked resources sit idle, users see the application "hang".

### Three ways to handle deadlock
| Strategy | Idea | Example technique |
|---|---|---|
| **Avoidance** | Arrange work so a deadlock can never form | Always lock tables in the **same order** (e.g. Student before Grade); row-level locks with READ COMMITTED isolation |
| **Prevention** | Use rules that make one of the 4 conditions impossible | **Wait-Die**, **Wound-Wait**, No-Wait, Cautious Waiting, lock all items at start |
| **Detection & recovery** | Let deadlocks happen, find them, then break them | **Wait-for graph** + abort a victim |

### Detecting a deadlock: Wait-for Graph (WFG)
- Each transaction is a **node**; an edge `Ti → Tj` means Ti is waiting for a resource Tj holds. A **cycle** in this graph means a deadlock exists, and the DBMS breaks it by **aborting** one transaction in the cycle.
- GfG: "T1 → T2 → T3 → T1 → Deadlock detected." Suitable for small-to-medium databases.

#### Worked example 1 — build the wait-for graph
| Transaction | Holds | Waiting for |
|---|---|---|
| T1 | A | B |
| T2 | B | C |
| T3 | C | — |
- Edges: T1 → T2 (B held by T2), T2 → T3 (C held by T3). **No cycle** → no deadlock; T3 finishes, then T2, then T1.
- Now suppose T3 also asks for **A** → new edge T3 → T1 → cycle T1 → T2 → T3 → T1 → **deadlock**.

![Wait-for graph showing a deadlock situation: node T1 has an arrow to T2 labelled Wait for Lock (R1), and T2 has an arrow back to T1 labelled Wait for Lock (R2), forming a cycle](images/wait-for-graph.png)

*This is the **wait-for graph**, the structure a DBMS actually uses to *detect* deadlock. It is a simplification of the resource picture: **each node is a transaction**, and an edge **T1 -> T2** simply means "T1 is waiting for a lock that T2 holds". The rule is then purely graph-theoretic — **a cycle in the wait-for graph means deadlock**, and no cycle means no deadlock. The DBMS runs a cycle-detection pass periodically; when it finds one it picks a **victim** (usually the transaction with the least work done or the fewest locks held), **rolls it back** to break the cycle, and lets the others continue. A longer cycle works the same way: **T1 -> T2 -> T3 -> T1** is just as deadlocked as a two-node loop. (Diagram: GeeksforGeeks, "Deadlock in DBMS".)*
- **Victim selection** (not from GfG): abort the transaction that is cheapest to roll back — e.g. the youngest, the one with fewest locks or least work done. Avoid always picking the same one (starvation).

### Timestamps — the base of prevention schemes
- A **timestamp TS(T)** is a unique number given to a transaction when it **starts**. Smaller TS = **older** transaction (GfG).
- Generated by a **counter** (TS = TS + 1) or the **system clock**.
- Once given, a transaction keeps its **original** timestamp even after restart — so it gets older and eventually wins (prevents starvation).

### Preventing a deadlock with timestamps
- Every transaction gets a unique **timestamp** when it starts (older = smaller timestamp). Two classic schemes decide what happens when a transaction requests a resource held by another:

| Scheme | Rule | Who gets aborted |
|---|---|---|
| **Wait-Die** (non-preemptive) | Older transaction may **wait** for a younger one; a younger transaction requesting an older one's resource is **aborted** ("dies") | The younger, requesting transaction |
| **Wound-Wait** (preemptive) | Older transaction **forces** ("wounds") a younger one to abort and take the resource; a younger transaction may wait for an older one | The younger transaction (but pre-emptively, by the older one) |
- Both schemes only ever abort the **younger** transaction, so no cycle of waits can form — this is what guarantees no deadlock.

#### Worked example 2 — GfG numbers (T1 TS = 10 older, T2 TS = 20 younger)
| Situation | Wait-Die | Wound-Wait |
|---|---|---|
| T1 (older) requests item held by T2 | T1 **waits** | T1 **wounds** T2 → T2 aborted, T1 gets item |
| T2 (younger) requests item held by T1 | T2 **dies** (aborted, restarted later with TS 20) | T2 **waits** |
- Memory trick: in **Wait-Die**, the requester either *waits* (if old) or *dies* (if young). In **Wound-Wait**, the requester either *wounds* (if old) or *waits* (if young).

#### Wait-Die vs Wound-Wait (GfG table)
| Feature | Wait-Die | Wound-Wait |
|---|---|---|
| Technique | Non-preemptive | Preemptive |
| Who waits? | Older waits for younger | Younger waits for older |
| Who aborts? | Younger | Younger |
| Older transactions | May wait | **Never wait** |
| Abort/rollback frequency | Higher (young may die many times) | Lower |

### Other prevention approaches
- **No-Wait**: if a lock cannot be obtained immediately, abort and restart right away — simple, but causes many unnecessary restarts.
- **Cautious Waiting**: allow a transaction to wait only if the transaction it is waiting for is **not itself waiting** on something else — cuts down needless aborts compared to No-Wait.
- **Lock everything at start (conservative 2PL)** — breaks hold-and-wait, but lowers concurrency (not from GfG).
- **Timeout** — if a transaction waits longer than a limit, assume deadlock and abort it (not from GfG).

### Timestamp-Ordering (TO) protocol — concurrency control without locks
- Because no locks are used, **no deadlock can ever happen** (GfG: "deadlock-free").
- Every data item X keeps two values:
  - **R_TS(X)** — largest timestamp of any transaction that **read** X.
  - **W_TS(X)** — largest timestamp of any transaction that **wrote** X.

| Operation by T | Reject (abort T) if | Otherwise |
|---|---|---|
| **Read(X)** | W_TS(X) > TS(T) — a younger txn already wrote X | Read; R_TS(X) = max(R_TS(X), TS(T)) |
| **Write(X)** | R_TS(X) > TS(T) **or** W_TS(X) > TS(T) | Write; W_TS(X) = TS(T) |

#### Worked example 3 — basic TO
- TS(T1) = 5, TS(T2) = 10. Initially R_TS(X) = W_TS(X) = 0.
  1. T2 reads X → W_TS(X)=0 ≤ 10 → allowed; R_TS(X) = 10.
  2. T1 writes X → R_TS(X)=10 > 5 → **T1 aborted** (a younger transaction already read the old value).
- **Thomas Write Rule** (extension): if W_TS(X) > TS(T) (a younger txn already wrote X), the old write is simply **ignored** instead of aborting T — fewer rollbacks; gives **view** serializability. If R_TS(X) > TS(T) it still aborts.
- **Strict TO** delays reads/writes until the earlier writer commits → avoids **cascading rollbacks**.

| TO advantages | TO disadvantages |
|---|---|
| Conflict-serializable | Cascading rollback possible (basic TO) |
| Deadlock-free | Starvation possible |
| No lock management | Overhead of updating timestamps |

### Starvation
- **Starvation** happens when a transaction keeps getting aborted/restarted and never gets a turn to finish, even without a true deadlock. **First-Come-First-Served (FCFS)** priority is a simple fix, guaranteeing fairness.
- Deadlock vs starvation (not from GfG):
| | Deadlock | Starvation |
|---|---|---|
| Meaning | Circular wait, nobody progresses | One transaction waits indefinitely while others progress |
| Cause | Four conditions together | Unfair priority / repeated victim choice |
| Fix | Prevention / detection | Aging, FCFS, keep old timestamp |

### Common exam traps & quick MCQ facts
- Four conditions: **mutual exclusion, hold and wait, no preemption, circular wait** — all needed together.
- Deadlock detection uses a **wait-for graph**; **cycle = deadlock**.
- Smaller timestamp = **older** transaction.
- **Wait-Die = non-preemptive**; **Wound-Wait = preemptive**.
- In both schemes, only the **younger** transaction is aborted.
- In Wound-Wait, an older transaction **never waits**.
- A restarted transaction keeps its **original timestamp**.
- Timestamp-ordering protocol is **deadlock-free** (no locks), but can cause **starvation**/cascading rollback.
- Thomas Write Rule **ignores obsolete writes** → fewer aborts.
- Two-phase locking (2PL) guarantees serializability but **does not** prevent deadlock.
- Starvation fix = **FCFS / aging**.
- Locking items in a **fixed global order** prevents circular wait.

### How to answer the previous questions
- The bank's ACID-topic question "when does deadlock occur and how to prevent it" maps here. Likely patterns and approach:
  - **"What is deadlock? State its necessary conditions."** → definition + bridge analogy + four conditions.
  - **"How is deadlock detected?"** → wait-for graph + worked example 1 + victim selection.
  - **"Explain wait-die and wound-wait"** → rule table + worked example 2 + comparison table.
  - **"Explain timestamp-ordering protocol / Thomas write rule"** → R_TS/W_TS table + worked example 3.
  - **"Deadlock vs starvation"** → the comparison table.

*Source (GfG): Deadlock in DBMS, Introduction to TimeStamp and Deadlock Prevention Schemes in DBMS, Timestamp based Concurrency Control, Thomas Write Rule in DBMS — https://www.geeksforgeeks.org/dbms/deadlock-in-dbms/ , https://www.geeksforgeeks.org/dbms/introduction-to-timestamp-and-deadlock-prevention-schemes-in-dbms/ , https://www.geeksforgeeks.org/dbms/timestamp-based-concurrency-control/ , https://www.geeksforgeeks.org/dbms/thomas-write-rule-in-dbms/ (Thomas rule summarised from search result)*

## Data Dictionary & Database Design Phases (0, 0)

**Why it may come:** this bank already asks "what is DBA" and general DBMS-concept questions; the data dictionary (the DBMS's own internal metadata store) and the formal design-phase vocabulary are a natural, commonly-tested extension.

### What is a data dictionary?
- A **data dictionary** is the DBMS's own "dictionary about the database" — it stores metadata: table names, column names/types, constraints, indexes, and relationships.
- GfG definition: "a component that stores a collection of names, definitions, and attributes for data elements used in the database."
- **Metadata** = "data about data". The row `Rahim, 25000` is data; the fact "column `salary` is DECIMAL(10,2) and NOT NULL" is metadata.
- Other names: **system catalog**, **metadata repository** (system catalog naming not from GfG).
- **Analogy:** a library's **catalogue card box** does not hold the books — it describes each book (title, shelf, author). The data dictionary describes each table and column the same way.

**A data dictionary is "data about the data" — the database's own catalogue of itself**,
and the DBMS keeps it automatically.

| It records | Examples |
|---|---|
| **Tables** | name, owner, row count, storage location |
| **Columns** | name, **data type**, length, nullable, default |
| **Constraints** | primary keys, foreign keys, unique, check |
| **Indexes** | which columns, which type, whether unique |
| **Views, procedures, triggers** | their definitions |
| **Users and privileges** | who exists, what each may do |
| **Statistics** | row counts and value distributions — used by the **query optimizer** |

**Where to find it:** in Oracle through views such as `USER_TABLES`, `ALL_TAB_COLUMNS` and
`DBA_USERS`; in MySQL, SQL Server and PostgreSQL through the SQL-standard
**`INFORMATION_SCHEMA`**.

**Two points that get examined.** It is **maintained by the DBMS, not by users** — it updates
itself whenever you run a `CREATE`, `ALTER` or `GRANT`, and it is **read-only** to ordinary
users; writing to it directly would corrupt the database. And it is **not optional plumbing**:
the **query optimizer reads its statistics to choose an execution plan**, which is why a
table whose statistics are stale can suddenly produce slow queries until they are regathered.

The related distinction is **active vs passive**: an **active** data dictionary is the one
the DBMS itself maintains and consults (every modern database), while a **passive** one is a
separate document kept by hand, which goes out of date the moment someone forgets to update
it. The **metadata** it holds is also what lets a tool reverse-engineer an ER diagram from
an existing database.

### What it contains (GfG)
| Component | Stored information |
|---|---|
| **Data elements** | Name, data type, storage format, validation rules |
| **Tables** | Creator, number of rows/columns, creation date |
| **Indexes** | Index name, indexed attributes, location, properties, creation date |
| **Programs** | Applications, reports, SQL queries and screens that use the data |
| **Relationships** | Mandatory/optional links between data elements |
| **Users** | Administrators and end users, their access rights |

### Worked example 1 — data dictionary entry for an `Employee` table (GfG)
| Column Name | Data Type | Description |
|---|---|---|
| EmployeeID | INT | Unique identifier for each employee |
| FirstName | VARCHAR | Employee's first name |
| LastName | VARCHAR | Employee's last name |
| DepartmentID | INT | Foreign key to Department table |
| Salary | DECIMAL | Employee's salary value |
| JoinDate | DATE | Employment start date |
- Constraints: **Primary key** = EmployeeID; **Foreign key** = DepartmentID → Department.

### Reading the data dictionary with SQL (not from GfG)
```sql
-- MySQL / PostgreSQL / SQL Server (standard INFORMATION_SCHEMA)
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'Employee';

-- Oracle
SELECT table_name FROM user_tables;          -- tables owned by me
SELECT column_name, data_type FROM user_tab_columns WHERE table_name = 'EMPLOYEE';

-- MySQL shortcut
DESCRIBE Employee;
```
- Line 1-4: asks the dictionary (not the Employee data) for each column's name, type and whether NULL is allowed.
- Oracle uses **USER_**, **ALL_** and **DBA_** dictionary views (my objects / objects I can access / all objects).
- Expected output of `DESCRIBE Employee;` — one row per column: Field, Type, Null, Key (PRI/MUL), Default.

### Types of data dictionary
| Type | Updated |
|---|---|
| **Active / Integrated** | **Automatically** by the DBMS whenever the schema changes |
| **Passive / Integrated** | Manually, by an administrator, after a change |
| **Stand-alone** | Kept and managed separately, giving the DBA more flexible control |
- **Integrated** dictionaries are built into the DBMS (MySQL, SQL Server, Oracle).
- **Stand-alone** dictionaries can even be an Excel template; no standard format required (GfG).
- **Active vs passive in one line:** active = always current (DBMS updates it); passive = may go out of date (people update it).

### Data dictionary notation (used in system analysis — GfG)
| Symbol | Meaning | Example |
|---|---|---|
| `=` | is composed of | `Name = First_name + Last_name` |
| `+` | AND (sequence) | `Address = House + Road + City` |
| `[ \| ]` | OR (selection) | `Gender = [Male \| Female]` |
| `{ }ⁿ` | repetition n times | `Order = {Item}ⁿ` |
| `( )` | optional | `Middle_name` in `( )` |
| `* … *` | comment | `*customer's legal name*` |

### Why it matters / advantages and disadvantages
| Advantages (GfG) | Disadvantages (GfG) |
|---|---|
| Gives entity, relationship and attribute information in one place | Limited functional detail |
| Reduces redundancy by giving **one** authoritative description of every data element | Hard for non-technical users |
| Enforces naming standards and conventions | Relationship diagrams usually not visible |
| Supports structured analysis and design; helps new developers/DBAs understand the schema quickly | |
- The DBMS itself reads the dictionary on **every query** — the parser checks that the tables/columns exist, and the optimizer reads statistics from it.

### Database design — what and why
- **Database design** = "the process of creating a detailed data model of a database" (GfG). Goals: **reduce redundancy, keep integrity/consistency, fast retrieval (indexing), security**.

### Phases of database design (lifecycle)
| # | Phase | What is produced | Depends on the DBMS? |
|---|---|---|---|
| 1 | **Requirement analysis** | what data must be stored, who uses it, what questions it must answer | no |
| 2 | **Conceptual design** | the **ER diagram** — entities, attributes, relationships | **no** — deliberately product-independent |
| 3 | **Logical design** | **tables, keys, normalized to 3NF/BCNF** | partly — relational model, but not a specific product |
| 4 | **Physical design** | **indexes, storage, partitioning, tablespaces, denormalization for speed** | **yes** — tuned to Oracle, MySQL, etc. |
| 5 | **Implementation and testing** | the real database, loaded data, tested queries | yes |

**The ordering is the lesson: understand the data before choosing the product.** Phases 1-3
are about **what is true of the business**, and phase 4 is the first point at which the
specific DBMS matters — which is why an ER diagram drawn in phase 2 remains valid if the
organisation later switches from Oracle to PostgreSQL.

**Where normalization sits** is a standard question: **logical design, phase 3** — after the
ER diagram has been converted into tables. And **denormalization**, if it is needed at all,
belongs in **phase 4**, as a deliberate, measured trade of redundancy for read speed — never
as an excuse for a design that was never normalized in the first place.

The discipline the whole list enforces is that **a design mistake caught in phase 2 costs
minutes, while the same mistake found in phase 5 — after data has been loaded and
applications written against the schema — costs weeks**, since every dependent query and
report must change with it.
1. **Requirement analysis** — interviews, surveys, reading existing documents to learn what data is needed and how it is used.
2. **Conceptual design** — DBMS-independent ER model of entities, attributes, relationships.
3. **Logical design** — converts the ER model into a relational schema (tables, PK/FK); **normalization** happens here.
4. **Physical design** — chooses DBMS-specific storage: indexes, file organization, partitioning, security.
5. **Implementation & testing** — create tables, insert data, test constraints, then connect the application (GfG: "data insertion and testing").

### Three phases of database design
| Phase | Focus | Output |
|---|---|---|
| **Conceptual** | Abstract, technology-free planning of entities/relationships (an ER diagram) | ER model |
| **Logical** | Adds attributes, primary/foreign keys and data types to the conceptual design; **normalization** happens here | Relational schema |
| **Physical** | Implements the logical design in a specific DBMS: indexing, storage layout, security, performance tuning | Actual database |
- Moving conceptual → logical → physical is a **progressive narrowing** from "what the business needs" to "what is actually built on disk."

### Conceptual vs logical vs physical data model
| | Conceptual | Logical | Physical |
|---|---|---|---|
| Audience | Business users, stakeholders | Designers, analysts | DBAs, developers |
| Detail | Entities + relationships only | + attributes, keys, normalized tables | + data types, indexes, partitions, files |
| DBMS-specific? | No | No | **Yes** |
| Tool | ER diagram | Relational schema | `CREATE TABLE`, index, storage settings |

### Worked example 2 — library system through all phases (GfG)
- **Requirements:** store books, authors, members and loans.
- **Conceptual:** entities Book, Author, Member, Loan; a book can have many authors; a member can borrow many books.
- **Logical:**
| Table | Primary Key | Foreign Keys |
|---|---|---|
| Book | ISBN | — |
| Author | AuthorID | — |
| Member | MemberID | — |
| Loan | LoanID | MemberID, ISBN |
| BookAuthor | (BookID, AuthorID) | BookID, AuthorID |
- `BookAuthor` exists because Book–Author is **many-to-many**.
- **Physical:** indexes on ISBN, AuthorID, MemberID; SSD storage; partition `Loan` by year.

```sql
CREATE TABLE Loan (
  LoanID   INT PRIMARY KEY,
  MemberID INT REFERENCES Member(MemberID),
  ISBN     VARCHAR(13) REFERENCES Book(ISBN),
  LoanDate DATE NOT NULL,
  DueDate  DATE
);
CREATE INDEX idx_loan_member ON Loan(MemberID);
```
- `CREATE TABLE` = logical design made real; `CREATE INDEX` = a physical-design decision. Both are recorded automatically in the data dictionary.

### Common exam traps & quick MCQ facts
- Data dictionary stores **metadata** ("data about data"), not the actual records.
- Also called **system catalog**.
- Active dictionary = updated **automatically** by the DBMS; passive = updated **manually**.
- Integrated dictionary is part of the DBMS; stand-alone is separate.
- The DBMS uses the dictionary during **query parsing** and **optimization**.
- `DESCRIBE table` / `INFORMATION_SCHEMA` read the dictionary.
- Design order: **Requirements → Conceptual → Logical → Physical → Implementation**.
- ER diagram belongs to **conceptual** design.
- **Normalization** belongs to **logical** design.
- Indexes, partitioning, file organization belong to **physical** design.
- Only the **physical** model depends on a specific DBMS.
- Many-to-many relationship → a separate **junction/bridge table** in logical design.

### How to answer the previous questions
- No previous question yet in this bank. Likely patterns and approach:
  - **"What is a data dictionary? What does it contain?"** → definition + metadata line + components table + Employee example.
  - **"Active vs passive data dictionary"** → types table + one-line contrast.
  - **"Describe the phases of database design"** → lifecycle diagram + 5 steps + library example.
  - **"Conceptual vs logical vs physical model"** → three-column comparison table.
  - **MCQ "Data about data is called…"** → metadata; **"Normalization is done in which phase?"** → logical.

*Source (GfG): What is Data Dictionary?, Database Design in DBMS, Database Design Fundamentals, Data Modeling — https://www.geeksforgeeks.org/dbms/what-is-data-dictionary/ , https://www.geeksforgeeks.org/dbms/database-design-in-dbms/ , https://www.geeksforgeeks.org/dbms/database-design-fundamentals/ , https://www.geeksforgeeks.org/data-analysis/data-modeling-a-comprehensive-guide-for-analysts/ (data-modeling page summarised from search result)*

## NoSQL Data Models & CAP Theorem (0, 0)

**Why it may come:** this bank's basic "SQL vs NoSQL" question already exists; the natural next step is asking about the **specific NoSQL data models** and the theoretical **CAP theorem** behind why NoSQL databases trade off consistency for scale.

### What is NoSQL? (quick recap)
- **NoSQL** = "Not only SQL": databases that do **not** use the fixed table-row-column relational model.
- They use **flexible schemas** and are built to **scale horizontally** (add more cheap servers) for big data, real-time and cloud apps (GfG).
- **Analogy:** a relational DB is a printed form with fixed boxes; a document NoSQL DB is a folder where each page can have different fields.

### CAP Theorem
- A distributed database can only truly guarantee **two out of three** of: **C**onsistency (every read gets the latest write), **A**vailability (every request gets a response), **P**artition tolerance (the system keeps working despite network failures between nodes).
- Proposed by **Eric Brewer** (so also called **Brewer's theorem**); later proved by **Seth Gilbert and Nancy Lynch** (GfG).
- Since network partitions **will** eventually happen in any real distributed system, the real-world choice is usually between **CP** (consistent but may refuse some requests) and **AP** (always responds, but might serve slightly stale data).

![CAP Theorem diagram with a central box labelled CAP Theorem and arrows pointing to its three properties: Consistency, Availability and Partition](images/cap-theorem.webp)

*The theorem says a distributed database can guarantee **at most two of these three at once**. **Consistency** — every read sees the most recent write, so all nodes agree. **Availability** — every request gets a response, even if it is not the newest data. **Partition tolerance** — the system keeps working when the network between nodes breaks. The practical point students miss: **partitions will happen in any real distributed system, so P is not optional** — the real choice is between **CP** (refuse to answer rather than give stale data, as in HBase or MongoDB's default) and **AP** (always answer, accept temporary disagreement, as in Cassandra or DynamoDB). A single-node relational database is **CA** only because it has no partitions to tolerate. This is also why many NoSQL systems offer **BASE** (Basically Available, Soft state, Eventual consistency) instead of strict **ACID**. (Diagram: GeeksforGeeks, "CAP Theorem".)*

### The three properties in simple words (GfG)
| Letter | Property | Simple meaning | If missing |
|---|---|---|---|
| **C** | Consistency | All nodes show the **same, latest** data at the same time | Some users may read **old (stale)** data |
| **A** | Availability | Every non-failing node **answers** every read/write in bounded time, even if other nodes are down | Some requests get an **error/timeout** |
| **P** | Partition tolerance | System keeps working when the **network between nodes breaks** or messages are lost | One network cut stops the whole system |
- Note: the **C in CAP ≠ C in ACID**. CAP-C = all replicas agree; ACID-C = data obeys integrity rules (not from GfG).

### Worked example 1 — why you cannot have all three (GfG)
1. Two servers **S1** and **S2** hold copies of the same data.
2. The network link between them breaks (**partition**).
3. A client **writes** X = 10 on S1. S1 cannot tell S2.
4. Another client **reads** X from S2. S2 still has the old value X = 5.
5. S2 must choose:
   - **Refuse / block** the read until it can sync → stays **Consistent**, loses **Availability** → **CP**.
   - **Answer X = 5** → stays **Available**, loses **Consistency** → **AP**.
- There is no third option while the partition lasts → at most two of C, A, P.

### CA, CP and AP systems (GfG)
| Type | Gives up | Behaviour during a partition | Examples | Real use |
|---|---|---|---|---|
| **CA** | Partition tolerance | Not really distributed — fails on partition | Traditional RDBMS in **one data centre** (MySQL, PostgreSQL single server) | Small/single-site systems |
| **CP** | Availability | Blocks some requests so all nodes stay equal | **MongoDB** (default replica set), **HBase**, Redis cluster (not from GfG) | **Banking**, payments |
| **AP** | Consistency (only immediate) | Keeps answering; may return stale data; syncs later | **Cassandra**, **DynamoDB**, CouchDB (not from GfG) | **Social media feeds**, shopping cart |
- GfG hybrid example: an e-commerce site uses **AP** for "add to cart" but **CP** for "checkout and payment".

### ACID vs BASE (not from GfG)
- NoSQL systems that choose availability usually follow **BASE** instead of ACID:
  - **B**asically **A**vailable — the system answers even during failures.
  - **S**oft state — data may change over time even without new input (while replicas sync).
  - **E**ventual consistency — if no new writes come, all replicas **eventually** become the same.
| | ACID | BASE |
|---|---|---|
| Used by | RDBMS (SQL) | Many NoSQL (AP) systems |
| Consistency | Strong, immediate | Eventual |
| Priority | Correctness | Availability and speed |
| Scaling | Mostly vertical | Horizontal |
| Example need | Bank transfer | Likes counter, news feed |

### Four types of NoSQL databases
| Type | Stores data as | Example | Good for |
|---|---|---|---|
| **Key-Value** | Simple key → value pairs | Redis, DynamoDB | Caching, sessions, fast lookups |
| **Document** | JSON/BSON/XML "documents" | MongoDB, CouchDB | Flexible, app-object-shaped data |
| **Column(-family)** | Data grouped by columns, not rows | Cassandra, HBase | Analytics, big/time-series data |
| **Graph** | Nodes and relationships/edges | Neo4j, Amazon Neptune | Social networks, recommendations, fraud detection |

#### 1. Key-value store
- Each **key uniquely identifies a value**; the DB does not look inside the value. No schema, no SQL-like query — but extremely fast `get/put` (GfG).
- Examples (GfG): **Redis** (caching, leaderboards, sessions), **Memcached** (in-memory cache), **Amazon DynamoDB** (cloud apps).
```
SET session:1001 "user=rahim;cart=3"
GET session:1001        -> "user=rahim;cart=3"
```
- Line 1 stores a value under key `session:1001`; line 2 fetches it in O(1) time (Redis-style commands, not from GfG).

#### 2. Document store
- Stores **documents** (JSON/BSON/XML) grouped into **collections**; each document can have different fields. "Closely matches application data objects, reducing data translation" (GfG).
- Examples: **MongoDB** (catalogs, profiles), **CouchDB** (offline/mobile sync), **Firebase Firestore** (real-time chat).
```json
{ "_id": 1, "name": "Rahim", "skills": ["SQL", "Java"],
  "address": { "city": "Dhaka", "zip": "1207" } }
```
- One document holds an **array** and a **nested object** — impossible in a single 1NF relational row.
- MongoDB query (not from GfG): `db.students.find({ "address.city": "Dhaka" })` → returns all students living in Dhaka.

#### 3. Column-family (wide-column) store
- Stores data **by columns** rather than rows → reading one column of millions of rows is fast; good for analytics and huge distributed data (GfG).
- Examples: **Apache Cassandra** (IoT, real-time analytics), **Google Bigtable** (time-series, ML), **HBase** (Hadoop ecosystem).
| Row key | Column family "profile" | Column family "stats" |
|---|---|---|
| user1 | name=Rahim, city=Dhaka | posts=120 |
| user2 | name=Karim | posts=5, likes=900 |
- Each row may have **different columns** inside a family.

#### 4. Graph database
- Stores **nodes** (entities), **edges** (relationships) and **properties**; best when **relationships matter most** (GfG).
- Examples: **Neo4j** (fraud detection, social networks), **Amazon Neptune** (knowledge graphs), **ArangoDB** (multi-model).
![The CAP theorem drawn as three overlapping circles labelled Consistency, Availability and Partition Tolerance, with the pairwise overlaps labelled CP, CA and AP](images/cap-theorem-gfg.webp)

***The CAP theorem: a distributed data store can guarantee at most two of the three.** **Consistency** — every read returns the most recent write, so all nodes agree. **Availability** — every request gets a response, even if it is not the newest data. **Partition tolerance** — the system keeps working when the network between nodes breaks.

**The point most answers miss: in a real distributed system, P is not optional.** Networks do fail, so partition tolerance must be designed in — which means the genuine choice is only ever **CP or AP**. **CP** systems (MongoDB, HBase, Redis) **refuse requests** during a partition rather than serve stale data — right for banking and inventory. **AP** systems (Cassandra, DynamoDB, CouchDB) **keep answering** and reconcile later — right for social feeds and shopping carts. **CA** only exists in a **single-node or non-distributed** system, which is where traditional RDBMS sit.

That trade-off is why NoSQL stores swapped **ACID for BASE** — **Basically Available, Soft state, Eventually consistent**. The four NoSQL families: **key-value** (Redis, DynamoDB — fastest, simplest), **document** (MongoDB, CouchDB — JSON-like documents, flexible schema), **column-family** (Cassandra, HBase — huge sparse tables, fast column scans) and **graph** (Neo4j — **nodes and edges**, where the relationship itself carries data, so "friends of Rahim's friends who like Post 42" is a cheap traversal instead of the many self-joins an RDBMS would need). (Diagram: GeeksforGeeks, "The CAP Theorem in DBMS".)*
- Query "friends of friends of Rahim" is a short graph walk, while in SQL it needs several self-joins.

### Why these models exist
- Each model gives up something the relational model guarantees (fixed schema, joins, strict consistency) in exchange for **flexibility** or **horizontal scalability** suited to a particular kind of data or access pattern.

### SQL vs NoSQL (GfG)
| Aspect | SQL | NoSQL |
|---|---|---|
| Data model | Relational tables | Document, key-value, wide-column, graph |
| Schema | Fixed, predefined | Flexible, evolving |
| Transactions | ACID | Varies (often BASE) |
| Query | SQL | Database-specific APIs |
| Scaling | Mainly **vertical** (bigger server) | **Horizontal** (more servers) |
| Relationships | Keys, joins, constraints | Depends on model |
| Choose when | Complex queries, banking, strong integrity | Changing data shape, big distributed, real-time low latency |

### Advantages and disadvantages of NoSQL
| Advantages | Disadvantages |
|---|---|
| Flexible schema — easy to change structure | Weak/no joins; complex queries harder |
| Horizontal scaling on cheap servers | Often only **eventual** consistency |
| High speed for big data & real-time apps | No single standard query language |
| Fits JSON-shaped app data naturally | Less mature tooling for reporting |

### Common exam traps & quick MCQ facts
- CAP = **Consistency, Availability, Partition tolerance**; pick **any two**.
- CAP theorem is also called **Brewer's theorem**.
- In real distributed systems P is unavoidable → choose **CP or AP**.
- **MongoDB, HBase = CP**; **Cassandra, DynamoDB = AP**; single-node RDBMS = **CA**.
- BASE = **Basically Available, Soft state, Eventual consistency**.
- **Redis** = key-value (in-memory); **MongoDB** = document (BSON); **Cassandra/HBase** = column-family; **Neo4j** = graph.
- MongoDB stores data internally as **BSON** (binary JSON).
- NoSQL scales **horizontally** (scale-out); RDBMS typically scales **vertically** (scale-up).
- Graph DB is best for **social networks / fraud detection / recommendations**.
- Key-value DB is best for **caching and sessions**.
- CAP "C" is about replicas agreeing, not ACID integrity constraints.

### How to answer the previous questions
- The bank's "SQL vs NoSQL" question is answered with the SQL vs NoSQL table + one example per type. Likely new patterns and approach:
  - **"State and explain the CAP theorem."** → definition + three-property table + worked example 1 (S1/S2 partition) + CP/AP table.
  - **"Name the types of NoSQL databases with examples."** → four-type table + one short example (command/JSON/graph) each.
  - **"ACID vs BASE"** → the comparison table.
  - **MCQ "Which is a graph / column / document database?"** → Neo4j / Cassandra / MongoDB; **"Cassandra is CP or AP?"** → AP.

*Source (GfG): Types of NoSQL Databases, The CAP Theorem in DBMS, CAP Theorem in System Design, SQL Vs NoSQL Databases in System Design — https://www.geeksforgeeks.org/nosql/types-of-nosql-databases/ , https://www.geeksforgeeks.org/the-cap-theorem-in-dbms/ , https://www.geeksforgeeks.org/system-design/cap-theorem-in-system-design/ , https://www.geeksforgeeks.org/system-design/which-database-to-choose-while-designing-a-system-sql-or-nosql/ (CAP-in-DBMS page summarised from search result)*

## 4NF, 5NF & Multivalued Dependency (Beyond BCNF) (0, 0)

**Why it may come:** this bank's Normalization questions stop at 3NF/BCNF; exams that already test "why BCNF is stricter than 3NF" quite plausibly push one level further into 4NF/5NF next.

### The ladder of normal forms (quick recap)
| Normal form | Removes | Rule in one line |
|---|---|---|
| **1NF** | Repeating groups, multi-valued cells | Every cell holds one atomic value |
| **2NF** | **Partial** dependency | 1NF + no non-key attribute depends on part of a composite key |
| **3NF** | **Transitive** dependency | 2NF + no non-key → non-key dependency |
| **BCNF** | Remaining FD anomalies | For every FD X → Y, X is a **super key** |
| **4NF** | **Multivalued** dependency | BCNF + no non-trivial MVD (except on a candidate key) |
| **5NF / PJNF** | **Join** dependency | 4NF + no join dependency that is not implied by candidate keys |
- Each higher form **includes** all the lower ones: every 5NF table is also in 4NF, BCNF, 3NF, 2NF, 1NF.

### Multivalued dependency (MVD)
- Written `A →→ B`: attribute A determines **several independent values** of B, with **no** relationship to a third attribute C in the same row.
- Needs **at least three** attributes to exist meaningfully.
- GfG: "A Multivalued Dependency (MVD) occurs when one attribute determines multiple independent values of another attribute."
- **FD vs MVD:** FD `A → B` = one A gives **exactly one** B. MVD `A →→ B` = one A gives a **set** of B values, and that set does not depend on C.
- Every FD is also an MVD (if A → B then A →→ B), but not the other way round (not from GfG).
- **Trivial MVD:** A →→ B is trivial if B ⊆ A, or A ∪ B = all attributes of R (not from GfG).
- **Complementation rule:** if A →→ B holds in R(A, B, C), then A →→ C also holds (not from GfG; GfG examples show both Course →→ Instructor and Course →→ TextBook_Author).

**A multivalued dependency (MVD) arises when one attribute determines a *set* of values
independently of another such set** — written **A ↠↠ B**.

```
   COURSE          INSTRUCTOR        TEXTBOOK
   ------------------------------------------
   Database        Rahim             Korth
   Database        Rahim             Navathe
   Database        Karim             Korth
   Database        Karim             Navathe      <- 2 instructors x 2 books = 4 rows
```

The instructors who teach Database have **nothing to do with** which textbooks it uses — yet
the table is forced to store **every combination**. Add a third instructor and you must add
**two more rows**, or the table becomes inconsistent. That redundancy is what **4NF** removes.

| Normal form | Requires | Removes |
|---|---|---|
| **1NF** | atomic values, no repeating groups | multivalued cells |
| **2NF** | 1NF + **no partial dependency** on part of a composite key | partial dependencies |
| **3NF** | 2NF + **no transitive dependency** (non-key → non-key) | transitive dependencies |
| **BCNF** | every determinant is a **candidate key** | the remaining anomalies 3NF allows |
| **4NF** | BCNF + **no non-trivial multivalued dependency** | **MVDs** |
| **5NF (PJNF)** | 4NF + no **join dependency** not implied by the candidate keys | join dependencies |

**The fix for the table above is to split it in two** — `(Course, Instructor)` and
`(Course, Textbook)` — after which adding an instructor costs **one row**, not two, and
joining the two tables reproduces the original exactly. The memory hook for the sequence:
**1NF atomic → 2NF partial → 3NF transitive → BCNF determinant → 4NF multivalued → 5NF join**.

### Formal test for an MVD (GfG)
For A →→ B in R(A, B, C): whenever two tuples t1 and t2 have the **same A**, there must also exist tuples t3 and t4 with:
- t1[A] = t2[A] = t3[A] = t4[A]
- t3[B] = t1[B] and t4[B] = t2[B]
- t3[C] = t2[C] and t4[C] = t1[C]
- In plain words: **swap the C values** of any two rows with the same A, and the swapped rows must also be in the table. That is the "every combination" property.

#### Worked example 1 — checking an MVD (GfG student data)
| Student_ID | Project | Hobby |
|---|---|---|
| 1 | MS | Reading |
| 1 | Oracle | Music |
| 1 | MS | Music |
| 1 | Oracle | Reading |
- Take t1 = (1, MS, Reading) and t2 = (1, Oracle, Music). Swapping hobbies gives (1, MS, Music) and (1, Oracle, Reading) — **both present** → Student_ID →→ Project holds, and so does Student_ID →→ Hobby.
- If the row (1, Oracle, Reading) were missing, the MVD would **not** hold.

### Worked example 2 — 4NF violation and fix
`Course_Teaching(Course, Instructor, TextBook_Author)`:
| Course | Instructor | TextBook_Author |
|---|---|---|
| Management | X | Churchill |
| Management | Y | Peters |
| Management | Z | Peters |
| Finance | A | Weston |
| Finance | A | Gilbert |
- Instructors and textbook authors for a course are **independent** of each other, but the table forces every combination to be repeated (a "Cartesian product" effect) — that repetition is exactly what 4NF removes.
- GfG: 3 instructors × 2 authors = **6 rows** would be needed to store Management fully.
- Key of this table = all three columns → the table is already in **BCNF** (no non-trivial FD), yet still redundant. That is why 4NF is needed **beyond** BCNF.

### Fourth Normal Form (4NF)
- A relation is in 4NF if it is already in **BCNF** **and** has **no non-trivial multivalued dependency** (other than on a candidate key — GfG).
- Fix: split into two tables — `Course_Instructor(Course, Instructor)` and `Course_Author(Course, TextBook_Author)` — each with exactly one independent multivalued fact.
| Course | Instructor |
|---|---|
| Management | X |
| Management | Y |
| Management | Z |
| Finance | A |

| Course | TextBook_Author |
|---|---|
| Management | Churchill |
| Management | Peters |
| Finance | Weston |
| Finance | Gilbert |
- Benefits (GfG): no redundant combinations (3 + 2 rows instead of 3 × 2), **one fact per table**, no anomalies:
  - **Insertion** — add a new instructor without inventing a textbook.
  - **Deletion** — remove a textbook without losing instructors.
  - **Update** — change happens in one place only.
- **Rule of thumb:** a 4NF decomposition of R(A, B, C) with A →→ B is R1(A, B) and R2(A, C) — always **lossless**.

### Join dependency (JD)
- R has a join dependency `*(R1, R2, …, Rn)` if R = R1 ⋈ R2 ⋈ … ⋈ Rn — i.e. R can be split into those projections and rebuilt **exactly** by natural join (GfG).
- An MVD is a special JD with **two** parts; a JD can need **three or more** parts.
- **Spurious tuple** = an extra, wrong row that appears after joining a bad decomposition (GfG).

### Fifth Normal Form (5NF) / Project-Join Normal Form
- 5NF goes further: it removes **join dependencies** — cases where a table must be split into **three or more** smaller tables to avoid redundancy, and combining them back with a natural join recreates the original **without** producing extra, incorrect rows.
- GfG conditions: (1) already in **4NF**; (2) every decomposition is **lossless** — "there should be no join dependency left that can cause redundancy."

#### Worked example 3 — 5NF (GfG Subject/Class/Teacher)
Original R:
| Subject | Class | Teacher |
|---|---|---|
| math | class 10 | kartik |
| math | class 9 | yash |
| math | class 10 | yash |
| science | class 10 | yash |
- **Try two tables** R1(Subject, Class) and R2(Class, Teacher). Joining them back gives 5 rows including **(science, class 10, kartik)** — a **spurious tuple** (kartik never taught science). Two-way split is **lossy**.
- **Three tables** R1(Subject, Class), R2(Class, Teacher), R3(Subject, Teacher):
| R3: Subject | Teacher |
|---|---|
| math | yash |
| math | kartik |
| science | yash |
- R1 ⋈ R2 ⋈ R3 → exactly the 4 original rows; (science, kartik) is removed because R3 has no such pair → **lossless**, so the table is decomposed into 5NF.

```
        R (Subject, Class, Teacher)
                   |
        +----------+----------+
        |          |          |
   R1(Subject,  R2(Class,  R3(Subject,
       Class)     Teacher)    Teacher)
        |          |          |
        +----------+----------+
                   |
        R1 |><| R2 |><| R3  ==  R exactly
          (no spurious rows, nothing lost)
```

**5NF (Project-Join Normal Form) deals with a join dependency: a table that cannot be
losslessly split into two, but can be split into three.** That is the distinguishing feature —
**if decomposing into any two tables loses information or creates spurious rows, but
decomposing into three reproduces the original exactly, the table was in 4NF but not 5NF.**

The condition for 5NF is that **every join dependency in the table is implied by its
candidate keys**. Decomposing R into R1, R2 and R3 above is **lossless** — joining all three
back gives exactly R, with no row invented and none lost.

**Why you will rarely meet it in practice:** genuine join dependencies that are not already
implied by the keys are **uncommon in real schemas**, and the decomposition costs a
**three-way join** on every query. Most production databases stop at **3NF or BCNF**, and
deliberately denormalize from there for read performance. 4NF and 5NF are mainly theoretical
completeness — which is exactly why exams ask for the definition rather than the application.

The two properties any decomposition must have, and which this one does: it must be
**lossless-join** (the natural join restores the original) and ideally
**dependency-preserving** (every original functional dependency can still be enforced without
joining tables back together).

### 4NF vs 5NF
- **4NF vs 5NF**: 4NF removes multivalued dependencies; 5NF removes **join** dependencies (a different, subtler kind of redundancy that only shows up when 3+ tables are involved together).
| | 4NF | 5NF (PJNF) |
|---|---|---|
| Prerequisite | BCNF | 4NF |
| Removes | Multivalued dependency (MVD) | Join dependency (JD) |
| Typical split | Into **2** tables | Into **3 or more** tables |
| Problem sign | Every combination of two independent lists repeated | Two-way split gives spurious tuples, but three-way does not |
| How common | Sometimes needed | Rare in practice |

### Why it matters (and why it's rarely fully applied)
- Going to 4NF/5NF gives the **cleanest**, most redundancy-free design, at the cost of **more tables and more joins** — in practice, most real systems stop at 3NF/BCNF unless a specific multivalued/join-dependency problem is found.
| Advantages (GfG) | Disadvantages (GfG) |
|---|---|
| Removes redundancy, saves storage | More tables → more complex schema |
| No insert/update/delete anomalies | More **joins** → slower reads |
| Lossless — integrity kept | Hard to spot MVDs/JDs |
| Clear "one fact per table" design | Higher implementation cost |

### Common exam traps & quick MCQ facts
- MVD symbol is **→→** (double arrow); needs **at least 3 attributes**.
- 4NF = **BCNF + no non-trivial MVD**.
- 5NF = **4NF + no join dependency**; also called **PJNF (Project-Join Normal Form)**.
- 4NF deals with **MVD**; 5NF deals with **JD**.
- A table whose key is **all its columns** can be in BCNF but still violate 4NF.
- Every FD is an MVD; not every MVD is an FD.
- **Spurious tuples** = wrong extra rows after a lossy join.
- A 4NF fix splits into **two** tables; a 5NF fix often needs **three**.
- Higher normal form → less redundancy but **more joins**.
- Most practical databases stop at **3NF/BCNF**.
- 5NF is the **highest** normal form usually taught (6NF exists for temporal data — not from GfG).

### How to answer the previous questions
- No previous question yet in this bank. Likely patterns and approach:
  - **"What is multivalued dependency? Give an example."** → definition + symbol + worked example 1 (swap test).
  - **"Define 4NF. Convert this table to 4NF."** → definition + worked example 2 (split into Course_Instructor and Course_Author).
  - **"What is join dependency / 5NF?"** → JD definition + worked example 3 showing the spurious tuple and the 3-way lossless split.
  - **"Difference between 4NF and 5NF / BCNF and 4NF"** → 4NF vs 5NF table + the "key = all columns" BCNF trap.
  - **MCQ "PJNF is another name for…"** → 5NF.

*Source (GfG): 4th Normal Form in DBMS, Multivalued Dependency (MVD) in DBMS, Fifth Normal Form (5NF) in DBMS, Difference between 4NF and 5NF — https://www.geeksforgeeks.org/dbms/introduction-of-4th-and-5th-normal-form-in-dbms/ , https://www.geeksforgeeks.org/dbms/multivalued-dependency-mvd-in-dbms/ , https://www.geeksforgeeks.org/dbms/what-is-fifth-normal-form-5nf-in-dbms/ , https://geeksforgeeks.org/difference-between-4nf-and-5nf (last one summarised from search result)*

## SQL Window Functions & Advanced Query Techniques (0, 0)

**Why it may come:** this bank already asks heavily for "2nd highest salary", "top 10%", and department-wise ranking-style queries using subqueries — window functions are the **modern, more powerful** SQL tool for exactly these problems, and a very plausible next-generation question.

### What is a window function?
- A **window function** performs a calculation **across a set of related rows** (a "window") **without collapsing them** into a single row the way `GROUP BY` does — every original row is kept, with an extra calculated column added.
- GfG: "SQL window functions allow performing calculations across a set of rows that are related to the current row, without collapsing the result into a single value."
- **Analogy:** a class result sheet. `GROUP BY` gives you only "class average = 65". A window function keeps every student's row and writes the class average (or the student's merit position) **next to each name**.

```sql
SELECT name, dept, salary,
       RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rank_in_dept
FROM employees;
```

| Clause | What it does |
|---|---|
| **`OVER()`** | marks this as a **window function** |
| **`PARTITION BY`** | splits the rows into groups — the function restarts in each |
| **`ORDER BY`** | orders the rows **within** each partition |
| **frame** (`ROWS BETWEEN ...`) | narrows the window further, e.g. a running total |

**The one thing to understand: a window function does NOT collapse rows.** `GROUP BY` turns
ten employees into one row per department; a window function **keeps all ten rows and adds a
column** computed over each row's partition. That is why you can show every employee **next
to** their department's average — something `GROUP BY` alone cannot do.

| Function | Returns |
|---|---|
| **`ROW_NUMBER()`** | 1, 2, 3, 4 — **always unique**, ties broken arbitrarily |
| **`RANK()`** | 1, 2, **2, 4** — ties share a rank and the next rank **skips** |
| **`DENSE_RANK()`** | 1, 2, **2, 3** — ties share a rank and **no gap** follows |
| **`NTILE(n)`** | splits the partition into n buckets (quartiles, deciles) |
| **`LAG()` / `LEAD()`** | the value from the **previous / next** row — for month-on-month change |
| **`SUM() OVER (ORDER BY ...)`** | a **running total** |

**ROW_NUMBER vs RANK vs DENSE_RANK on tied values is the standard exam question** — memorise
the three sequences above. The other recurring one: because window functions are evaluated
**after `WHERE` and `GROUP BY` but before `ORDER BY`**, you **cannot filter on one in the
`WHERE` clause** — wrap the query in a subquery or CTE and filter outside it. "Top 3 per
department" is exactly that pattern.

### Syntax
```sql
SELECT column_name1,
       window_function(column_name2)
       OVER ([PARTITION BY column_name3] [ORDER BY column_name4]) AS new_column
FROM table_name;
```
- `OVER(...)` is **mandatory** — it is what makes a function a window function (GfG: omitting OVER gives an error for LAG/LEAD).
- `PARTITION BY` splits the rows into groups (like a "soft" `GROUP BY` that doesn't merge rows). **Without PARTITION BY, the whole table is one group** (GfG).
- `ORDER BY` inside `OVER(...)` decides the order the function is applied in (e.g. for ranking or running totals).

### Sample table used below (GfG)
| name | age | department | salary |
|---|---|---|---|
| Andrew | 28 | Finance | 50,000 |
| Brian | 32 | Finance | 50,000 |
| Charles | 35 | Finance | 20,000 |
| Daniel | 29 | Sales | 30,000 |
| Ethan | 31 | Sales | 20,000 |

### Two families of window functions
| Family | Functions | Purpose |
|---|---|---|
| **Aggregate** | `SUM()`, `AVG()`, `COUNT()`, `MAX()`, `MIN()` with `OVER` | Group totals/averages or running totals kept on every row |
| **Ranking** | `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `PERCENT_RANK()`, `NTILE(n)` | Positions / merit lists |
| **Value / offset** | `LAG()`, `LEAD()`, `FIRST_VALUE()`, `LAST_VALUE()` | Look at previous/next row |

### Worked example 1 — aggregate window function (GfG)
```sql
SELECT name, age, department, salary,
       AVG(salary) OVER (PARTITION BY department) AS avg_salary
FROM employee;
```
| name | department | salary | avg_salary |
|---|---|---|---|
| Andrew | Finance | 50,000 | 40,000 |
| Brian | Finance | 50,000 | 40,000 |
| Charles | Finance | 20,000 | 40,000 |
| Daniel | Sales | 30,000 | 25,000 |
| Ethan | Sales | 20,000 | 25,000 |
- Finance: (50,000 + 50,000 + 20,000) ÷ 3 = **40,000**; Sales: (30,000 + 20,000) ÷ 2 = **25,000**.
- All 5 rows remain. With `GROUP BY department` you would get only **2** rows.

### Worked example 2 — ROW_NUMBER vs RANK vs DENSE_RANK (GfG)
```sql
SELECT name, department, salary,
       ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn,
       RANK()       OVER (PARTITION BY department ORDER BY salary DESC) AS rnk,
       DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS drnk
FROM employee;
```
| name | department | salary | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|---|---|
| Andrew | Finance | 50,000 | 1 | 1 | 1 |
| Brian | Finance | 50,000 | 2 | 1 | 1 |
| Charles | Finance | 20,000 | 3 | **3** | **2** |
| Daniel | Sales | 30,000 | 1 | 1 | 1 |
| Ethan | Sales | 20,000 | 2 | 2 | 2 |
- **ROW_NUMBER** — always unique 1, 2, 3 (ties broken arbitrarily).
- **RANK** — ties share a rank and the next rank is **skipped** (1, 1, 3).
- **DENSE_RANK** — ties share a rank, **no gap** (1, 1, 2).

### Common window functions
| Function | Behaviour |
|---|---|
| `ROW_NUMBER()` | Gives every row a unique number, 1, 2, 3... even for ties |
| `RANK()` | Same rank for ties, but **skips** the next rank number afterwards |
| `DENSE_RANK()` | Same rank for ties, but does **not** skip the next number |
| `PERCENT_RANK()` | (RANK − 1) / (rows in partition − 1), value 0 to 1 |
| `NTILE(n)` | Splits ordered rows into n nearly equal buckets (quartiles if n = 4) (not from GfG) |
| `LAG(col, n, default)` | Value from n rows **before** the current row (default n = 1, default value NULL) |
| `LEAD(col, n, default)` | Value from n rows **after** the current row |
| `SUM()`/`AVG()`/`COUNT()` `OVER(...)` | A running or per-group aggregate, kept alongside each row |

### Worked example 3 — PERCENT_RANK formula
- Formula (GfG): **PERCENT_RANK = (RANK − 1) / (total rows in partition − 1)**.
- Finance has 3 rows. Charles has RANK 3 → (3 − 1)/(3 − 1) = **1.00**. Andrew RANK 1 → (1 − 1)/2 = **0.00**.
- Sales has 2 rows. Ethan RANK 2 → (2 − 1)/(2 − 1) = **1.00**.

### Worked example 4 — running total and LAG/LEAD
```sql
SELECT sale_date, amount,
       SUM(amount) OVER (ORDER BY sale_date) AS running_total,
       LAG(amount)  OVER (ORDER BY sale_date) AS prev_amount,
       LEAD(amount) OVER (ORDER BY sale_date) AS next_amount
FROM sales;
```
| sale_date | amount | running_total | prev_amount | next_amount |
|---|---|---|---|---|
| 01-Jan | 100 | 100 | NULL | 200 |
| 02-Jan | 200 | 300 | 100 | 50 |
| 03-Jan | 50 | 350 | 200 | NULL |
- `SUM ... OVER (ORDER BY …)` adds up all rows **up to the current row** → running total (not from GfG; standard default frame).
- `LAG` looks one row back, `LEAD` one row forward; first/last rows get **NULL**.
- GfG: LAG/LEAD "eliminate the need for self-joins when comparing sequential data" (e.g. gap between consecutive contests with `DATEDIFF(start_date, LAG(end_date) OVER (ORDER BY start_date))`).

### Common Table Expression (CTE) — the WITH clause
- A **CTE** is a **temporary, named result set** defined with `WITH`, used only inside one query; it improves readability and reuse (GfG).
- The CTE subquery is executed first; the main query then uses it like a table.
```sql
WITH avg_salary_cte (average_salary) AS (
    SELECT AVG(salary) FROM employees
)
SELECT employee_id, name, salary
FROM employees
WHERE salary > (SELECT average_salary FROM avg_salary_cte);
```
- Line 1-3: build a one-value temporary table holding the average salary.
- Line 4-6: list employees earning more than that average.
- **Important rule:** a window function **cannot be used directly in WHERE** (WHERE runs before window functions are computed). Wrap it in a subquery or CTE, then filter.

### Why this is a natural upgrade from this bank's existing queries
- "Second highest salary" (currently solved with a nested `MAX` subquery) becomes one clean query: `SELECT * FROM (SELECT *, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM Employee) t WHERE rnk = 2;`
- "Top N per department" (already asked as "max salary per department") becomes a single `RANK() OVER (PARTITION BY department ...)` instead of a correlated subquery.

#### Worked example 5 — top earner of every department with CTE + RANK (GfG chained WITH)
```sql
WITH ranked AS (
    SELECT name, department, salary,
           RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS r
    FROM employee
)
SELECT name, department, salary FROM ranked WHERE r = 1;
```
- Output on the sample table: Andrew (Finance, 50,000), Brian (Finance, 50,000), Daniel (Sales, 30,000). Both Finance toppers appear because they **tie** — use `ROW_NUMBER()` if exactly one per department is wanted.
- "Top 10% earners" → `NTILE(10) OVER (ORDER BY salary DESC) = 1` or `PERCENT_RANK() <= 0.1`.

### Window function vs GROUP BY
| | GROUP BY + aggregate | Window function |
|---|---|---|
| Rows in output | One per group | **Same as input** |
| Can show detail + total together | No (needs join/subquery) | Yes |
| Keyword | `GROUP BY` | `OVER (PARTITION BY …)` |
| Filtering result | `HAVING` | Outer query / CTE `WHERE` |
| Ranking possible | No | Yes (`RANK`, `ROW_NUMBER` …) |

### Advantages and disadvantages
| Advantages | Disadvantages |
|---|---|
| Replaces complex self-joins and correlated subqueries | Can be slow on very large tables (GfG: add indexes) |
| Detail and summary in one result | Not in very old DBMS versions (MySQL added them in 8.0) |
| Easy rankings, running totals, moving averages | Cannot be used directly in `WHERE`/`GROUP BY` |
| More readable with CTEs | Tie behaviour (RANK vs DENSE_RANK) must be chosen carefully |

### Common exam traps & quick MCQ facts
- Window functions need the **OVER()** clause.
- Window functions do **not** reduce the number of rows; GROUP BY does.
- RANK on 100, 100, 90 → **1, 1, 3**; DENSE_RANK → **1, 1, 2**; ROW_NUMBER → **1, 2, 3**.
- No `PARTITION BY` → whole table is **one window**.
- `LAG` = previous row, `LEAD` = next row; missing row → **NULL** (or given default).
- PERCENT_RANK = **(rank − 1)/(n − 1)**, range **0 to 1**.
- Window functions are evaluated **after WHERE/GROUP BY/HAVING**, before final ORDER BY → cannot filter them in WHERE directly.
- CTE keyword = **WITH**; a CTE exists only for that one query.
- For "Nth highest salary" with duplicates use **DENSE_RANK**.
- MySQL supports window functions from version **8.0**.

### How to answer the previous questions
- Bank questions like "find the 2nd highest salary", "max salary in each department", "top 10% employees" can all be answered with window functions as a modern alternative:
  - **Nth highest salary** → `DENSE_RANK() OVER (ORDER BY salary DESC)` in a subquery, filter `= N`.
  - **Highest/top N per department** → worked example 5 (RANK + PARTITION BY + CTE).
  - **Top 10%** → `NTILE(10)` or `PERCENT_RANK`.
  - **"Difference between RANK and DENSE_RANK / ROW_NUMBER"** → worked example 2 table.
  - **"Window function vs GROUP BY"** → comparison table + worked example 1.
  - **"What is a CTE?"** → definition + avg-salary example.

*Source (GfG): Window Functions in SQL, MySQL LEAD and LAG Function, SQL WITH Clause — https://www.geeksforgeeks.org/sql/window-functions-in-sql/ , https://www.geeksforgeeks.org/sql/mysql-lead-and-lag-function/ , https://www.geeksforgeeks.org/sql/sql-with-clause/*

## Cloud Databases & Database-as-a-Service (DBaaS) (0, 0)

**Why it may come:** this bank already touches distributed databases and cloud-adjacent topics like NoSQL; cloud-hosted, fully-managed databases (DBaaS) are an increasingly common real-world and exam topic for modern IT-officer roles.

### What is a cloud database? (simple first)
- A **cloud database** is a database that runs on a **cloud provider's servers** (AWS, Azure, Google Cloud) and is used over the **internet**, instead of on the organisation's own server room (not from GfG).
- Two ways to run one:
  - **Self-managed** — rent a virtual machine (e.g. AWS **EC2**) and install/maintain the DBMS yourself.
  - **Managed (DBaaS)** — the provider runs the DBMS for you (e.g. **Amazon RDS**).
- **Analogy:** self-managed = renting an empty flat and buying/maintaining all furniture; DBaaS = a **hotel room** — everything is set up, cleaned and repaired by the hotel; you only pay for the nights you stay.

### What is DBaaS?
- **Database-as-a-Service (DBaaS)** is a cloud model where a provider **hosts and manages** the database (setup, patching, backups, scaling) so the user only worries about their data and queries, paid **pay-per-use**.
- GfG: DBaaS is "also known as **Managed Database Service**" — a cloud computing service that lets users access databases **without purchasing infrastructure**.
- DBaaS is usually treated as a specialised form of **PaaS** (not from GfG).

| | **On-premise database** | **DBaaS (managed cloud database)** |
|---|---|---|
| Hardware | **you buy, house, power and cool it** | the provider's |
| Patching, backups, upgrades | **your DBA does them** | **automatic** |
| Scaling | buy a bigger server, weeks of lead time | **change a setting**, minutes |
| High availability | you design and build it | **built in**, multi-AZ |
| Cost model | **large up-front capital (CapEx)** | **pay-as-you-go (OpEx)** |
| Control | **total** — OS, version, tuning, physical location | limited to what the provider exposes |

**Examples:** Amazon **RDS** and **Aurora**, Azure **SQL Database**, Google **Cloud SQL** and
**Spanner**, MongoDB **Atlas**.

**What you are really buying is the removal of routine DBA work** — patching, backup
scheduling, replica setup and failover testing — so a small team can run a database that
would otherwise need dedicated staff.

**What you give up, and why it matters here:** **control and portability**. You cannot always
choose the exact version or install arbitrary extensions, deep OS-level tuning is
unavailable, costs grow with usage rather than stopping once hardware is paid for, and
**vendor lock-in** is real, since a proprietary engine like Aurora or Spanner is not trivially
moved elsewhere. The decisive constraint for Bangladeshi banks and government bodies is
**data residency** — regulations may require data to remain **inside the country**, which
rules out a provider with no local region and is why **private or hybrid cloud** is the
common answer in that sector.

### How DBaaS works (step by step)
1. User signs up and chooses a **database engine** (MySQL, PostgreSQL, MongoDB …), size and region through a **web console or API** (GfG).
2. The provider **provisions** the server, storage, network and installs the DBMS automatically.
3. The user gets a **connection endpoint** (host name, port, user, password) and connects the application, exactly like a normal database.
4. In the background the provider does **monitoring, alerts, patching, backups, geo-replication and failover**.
5. The bill is calculated on **actual usage** — compute hours, storage GB, I/O, data transfer.

### Who manages what — shared responsibility (not from GfG)
| Task | On-premises | Self-managed on cloud VM (IaaS) | DBaaS |
|---|---|---|---|
| Hardware, power, cooling | You | Provider | Provider |
| OS install & patching | You | You | Provider |
| DBMS install, upgrade, patch | You | You | Provider |
| Backup & replication setup | You | You | Provider (automatic) |
| Schema, queries, indexes, data | You | You | **You** |
| User access & data security | You | You | **You** (with provider tools) |

### Key features
| Feature | Benefit |
|---|---|
| **Scalability** | Resources grow/shrink automatically with demand, no downtime |
| **High availability** | Data replicated across servers/regions |
| **Automated failover** | Minimal disruption if a server fails |
| **Caching** | Frequently used data kept in memory for faster replies |
| **Managed patching/updates** | The provider, not the user, keeps the software current |
| **Shared (multi-tenant) infrastructure** | Many customers share hardware → lower cost |
| **Multiple engines** | MySQL, PostgreSQL, MongoDB, SQL Server, etc. |
| **Pay-as-you-go** | Cost matches actual usage |

### Amazon RDS — the classic example (GfG)
- **Amazon RDS** (Relational Database Service) is a fully managed **relational** DB service supporting **MySQL, PostgreSQL, MariaDB, Oracle, SQL Server and Amazon Aurora**.
- **Multi-AZ deployment** — **synchronous** replication to a standby copy in another **Availability Zone**; automatic failover if the primary fails.
- **Read replicas** — extra read-only copies to spread read load (horizontal read scaling).
- **Automated backups + point-in-time recovery** — restore to any second inside the retention period.
- **Encryption** at rest and in transit built in.

| Node | Replication | Purpose | Can the app read from it? |
|---|---|---|---|
| **Primary (AZ-1)** | — | takes **all writes** and most reads | yes, reads and writes |
| **Standby (AZ-2)** | **synchronous** — the commit waits for it | **high availability**: automatic failover if the primary dies | **no** — it sits idle until promoted |
| **Read replica** | **asynchronous** — the commit does not wait | **scaling reads**: reports and dashboards | **read-only** |

**The two are solving different problems, and that is the examined point.** The **standby is
for availability** — it is a hot spare in a **different Availability Zone**, kept in exact
step by synchronous replication so a failover loses **no data (RPO = 0)**; you cannot query
it, and it earns its cost only on the day the primary fails. The **read replica is for
performance** — it moves heavy read traffic off the primary so reporting cannot slow down
transactions.

**The catch with read replicas is replication lag.** Because the copy is **asynchronous**,
a replica can be **seconds behind**, so an application that writes a row and immediately
reads it back **from the replica may not find it**. Anything needing read-your-own-writes
must go to the primary.

**Why a different AZ:** an Availability Zone is a separate physical data centre, so putting
the standby in AZ-2 means a **power, cooling or network failure in AZ-1 does not take both
copies out**. The same reasoning scales up to **cross-region** replicas for regional
disasters. And the familiar caution still applies: **replication is not a backup** — a
`DROP TABLE` replicates faithfully to the standby and every replica within seconds.

### RDS (DBaaS) vs EC2 (self-managed) — GfG
| Feature | EC2 (self-managed) | RDS (DBaaS) |
|---|---|---|
| Control | Full OS and server control | Limited, managed settings |
| DB install/config | Manual | Automatic |
| Scaling | Manual instance resize | Read replicas, easy resize |
| Maintenance | You patch OS and DBMS | AWS patches automatically |
| High availability | You build it | Multi-AZ built in |
| Backups | You configure snapshots | Automated, point-in-time |
| Engines | Any (incl. unsupported/NoSQL) | Supported relational engines only |
| Choose when | Need full control / custom engine | Want minimal administration |

### DBaaS vs IaaS vs PaaS
| | DBaaS | IaaS | PaaS |
|---|---|---|---|
| What's managed for you | The whole database | Just the raw infrastructure | The whole app platform |
| User's job | Use the database | Install/secure everything above hardware | Build/deploy the application |
| Scalability (GfG) | Automatic | Manual | Automatic |
| Setup complexity (GfG) | Low | High | Medium |
| Example | Amazon RDS, MongoDB Atlas, Azure SQL | AWS EC2, Google Compute Engine | Heroku, AWS Lambda |

### Examples
- **Amazon RDS** (MySQL, PostgreSQL, Oracle, SQL Server), **Google Cloud SQL**, **MongoDB Atlas** (NoSQL), **Azure SQL Database**.
- GfG also lists **Oracle Autonomous Database** (self-managing, for warehousing and transactions).
- Other well-known cloud databases (not from GfG): **Amazon Aurora**, **Amazon DynamoDB** (NoSQL key-value), **Google Cloud Spanner**, **Azure Cosmos DB**.

### Who uses DBaaS (GfG)
- SaaS companies with multi-tenant apps, data analysts/scientists, **startups** with little IT staff, **SMEs**, and large enterprises with complex workloads.

### Worked example — cost thinking (illustrative numbers, not from GfG)
- On-premises: buy a server Tk 8,00,000 + DBA salary + power + backup tape — paid **up front**, even when idle.
- DBaaS: suppose Tk 15 per hour for the instance + Tk 10 per GB-month storage.
  - 24 h × 30 days × 15 = **Tk 10,800** compute per month.
  - 100 GB × 10 = **Tk 1,000** storage.
  - Total ≈ **Tk 11,800 per month**, no hardware purchase; scale down at night to save more.
- Lesson: DBaaS changes **CapEx** (capital expense) into **OpEx** (operating expense).

### How to choose a DBaaS provider (GfG)
- Database type needed (relational vs NoSQL), performance (latency, throughput), **SLA** uptime guarantee, security (encryption, access control), cost structure, documentation and support.

### Advantages and disadvantages
| Advantages | Disadvantages |
|---|---|
| No hardware to buy/maintain | Less control over fine-tuned customisation |
| Automatic backup & disaster recovery | Shared infrastructure can cause variable performance |
| Easy to scale | Hidden/extra costs for storage and premium features |
| Good for startups/SMEs with limited IT staff | Migrating huge datasets in/out can be slow and complex |
| Built-in redundancy and failover | **Vendor lock-in** / data portability problems |
| Pay only for use | Data stored with a third party — privacy/legal (data location) concerns (not from GfG) |

### Common exam traps & quick MCQ facts
- DBaaS = **Database as a Service** = managed database service.
- DBaaS billing = **pay-per-use / pay-as-you-go**.
- **Amazon RDS** = managed **relational** DB; **DynamoDB** = managed **NoSQL**.
- **MongoDB Atlas** = DBaaS for MongoDB (NoSQL).
- **Multi-AZ** = high availability/failover; **read replica** = read scaling.
- Running MySQL yourself on **EC2** is **IaaS**, not DBaaS.
- In DBaaS the provider patches the DBMS, but **you** still own your schema, queries and data access.
- DBaaS is generally a sub-type of **PaaS**.
- Main risks: **vendor lock-in**, variable performance, hidden costs.
- **SLA** = Service Level Agreement (uptime promise, e.g. 99.99%).

### How to answer the previous questions
- No previous question yet in this bank. Likely patterns and approach:
  - **"What is DBaaS? Write its features/advantages."** → definition + hotel analogy + features table + advantages/disadvantages.
  - **"How does DBaaS work?"** → 5-step list + shared-responsibility table.
  - **"DBaaS vs IaaS vs PaaS" / "RDS vs EC2"** → the two comparison tables.
  - **MCQ "Amazon RDS is an example of…"** → DBaaS (managed relational database); **"Which is NoSQL DBaaS?"** → MongoDB Atlas / DynamoDB.

*Source (GfG): Overview of Database as a Service, RDS Vs EC2: Which is Better?, Amazon RDS - Introduction — https://www.geeksforgeeks.org/software-engineering/overview-of-database-as-a-service/ , https://www.geeksforgeeks.org/cloud-computing/rds-vs-ec2-which-is-better/ , https://www.geeksforgeeks.org/amazon-rds-introduction-to-amazon-relational-database-system/ (RDS intro summarised from search result)*
