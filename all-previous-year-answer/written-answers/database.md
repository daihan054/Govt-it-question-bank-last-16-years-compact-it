<!-- TOC START -->
**Table of Contents** — 20 subtopics · 315 questions

- [SQL Queries (99)](#sql-queries-99)
  - [SQL Query Writing Practice (85)](#sql-query-writing-practice-85)
  - [SQL Output Analysis & Query Tracing (8)](#sql-output-analysis--query-tracing-8)
  - [Views, DDL & Relational Algebra Concepts (6)](#views-ddl--relational-algebra-concepts-6)
- [Keys in DBMS (34)](#keys-in-dbms-34)
- [DBMS Architecture & Features (26)](#dbms-architecture--features-26)
  - [DBMS Fundamentals & Advantages (13)](#dbms-fundamentals--advantages-13)
  - [Database Administrator Roles & Responsibilities (6)](#database-administrator-roles--responsibilities-6)
  - [DBMS Architecture (3-Tier, Client-Server, Data Independence, Schema) (4)](#dbms-architecture-3-tier-client-server-data-independence-schema-4)
  - [Table vs View & Materialized View (3)](#table-vs-view--materialized-view-3)
- [ER Diagram & Database Design (26)](#er-diagram--database-design-26)
- [Normalization & Database Design (23)](#normalization--database-design-23)
  - [Normalization Concepts (1NF/2NF/3NF/BCNF, Functional Dependency) (22)](#normalization-concepts-1nf2nf3nfbcnf-functional-dependency-22)
  - [Off-topic / Misplaced (duplicate ER-diagram question) (1)](#off-topic--misplaced-duplicate-er-diagram-question-1)
- [SQL Commands (DDL, DML, DCL, TCL) (19)](#sql-commands-ddl-dml-dcl-tcl-19)
- [Transaction Management & ACID Properties (17)](#transaction-management--acid-properties-17)
- [Relational Data Model & ER Relationships (14)](#relational-data-model--er-relationships-14)
- [Indexing & Query Optimization (B-Tree, B+ Tree) (10)](#indexing--query-optimization-b-tree-b-tree-10)
- [Data Warehousing, Data Mining & Business Intelligence (9)](#data-warehousing-data-mining--business-intelligence-9)
- [Database Backup & Disaster Recovery (9)](#database-backup--disaster-recovery-9)
- [PL/SQL & Database Triggers (7)](#plsql--database-triggers-7)
- [SQL Joins & Operations (7)](#sql-joins--operations-7)
- [Distributed & Parallel Databases (5)](#distributed--parallel-databases-5)
- [Database Design & Data Types (3)](#database-design--data-types-3)
- [NoSQL, NewSQL & Modern Databases (2)](#nosql-newsql--modern-databases-2)
- [Database Connectivity (JDBC) (2)](#database-connectivity-jdbc-2)
- [Relational Keys (Candidate, Super, Primary, Foreign Key) (1)](#relational-keys-candidate-super-primary-foreign-key-1)
- [Indexing in DBMS (1)](#indexing-in-dbms-1)
- [Keys, Constraints & Database Objects (1)](#keys-constraints--database-objects-1)

<!-- TOC END -->

---

## SQL Queries (99)


### SQL Query Writing Practice (85)

1. **Consider the following relation: **Employee(EmpID, Name, Department, Salary)**. Write an SQL query to retrieve the **Department**, the **total number of employees**, and the **average salary** for each department. The output should display one record for each department.** [SO IT 25-07-2026]

Answer: The requirement is one row per department, so `GROUP BY Department` with the aggregate functions `COUNT` and `AVG`.

   Query
   ```sql
   SELECT  Department,
           COUNT(*)     AS Total_Employees,
           AVG(Salary)  AS Average_Salary
   FROM    Employee
   GROUP BY Department;
   ```

   Explanation
   - `GROUP BY Department` collapses all rows of one department into a single group, which is what produces "one record for each department".
   - `COUNT(*)` counts the rows in each group, giving the number of employees.
   - `AVG(Salary)` averages the salary within each group.
   - Every column in the SELECT list must either be in the GROUP BY clause or be inside an aggregate function — Department satisfies the first rule, and the other two satisfy the second.

   Sample data and output
   ```
   Employee
   +-------+--------+------------+--------+
   | EmpID | Name   | Department | Salary |
   +-------+--------+------------+--------+
   |  1    | Karim  | IT         |  50000 |
   |  2    | Rahim  | IT         |  60000 |
   |  3    | Sumi   | HR         |  40000 |
   |  4    | Nabil  | HR         |  45000 |
   |  5    | Jamil  | Accounts   |  55000 |
   +-------+--------+------------+--------+

   Result
   +------------+-----------------+----------------+
   | Department | Total_Employees | Average_Salary |
   +------------+-----------------+----------------+
   | IT         |        2        |     55000      |
   | HR         |        2        |     42500      |
   | Accounts   |        1        |     55000      |
   +------------+-----------------+----------------+
   ```

   Useful variations
   ```sql
   -- rounded average and sorted by department
   SELECT Department,
          COUNT(*)              AS Total_Employees,
          ROUND(AVG(Salary), 2) AS Average_Salary
   FROM   Employee
   GROUP  BY Department
   ORDER  BY Department;

   -- only departments with more than 2 employees
   SELECT Department, COUNT(*), AVG(Salary)
   FROM   Employee
   GROUP  BY Department
   HAVING COUNT(*) > 2;
   ```
   - Note the distinction: `WHERE` filters individual rows `before` grouping; `HAVING` filters groups `after` aggregation.
   - `COUNT(*)` counts every row, while `COUNT(Salary)` would ignore rows where Salary is NULL. AVG also ignores NULLs, so a department where every salary is NULL would return NULL rather than 0.

2. **Consider a STUDENTS table with the following attributes: StudentID, Name, Department, Marks (10 Marks)**
   * **I.** Write an SQL query to display only StudentID, Name, and Marks for students scoring more than 80 marks.
   * **II.** Write an SQL query to count how many students scored more than 80 marks in each Department. *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

   Answer:

   Table: `STUDENTS(StudentID, Name, Department, Marks)`

   (I) Display StudentID, Name and Marks for students scoring more than 80
   ```sql
   SELECT  StudentID,
           Name,
           Marks
   FROM    STUDENTS
   WHERE   Marks > 80;
   ```
   - `WHERE` filters individual rows before anything else happens.
   - Only the three requested columns are listed, so `SELECT *` would be wrong here.

   Sample output
   ```
   +-----------+--------+-------+
   | StudentID | Name   | Marks |
   +-----------+--------+-------+
   |     2     | Rahim  |  92   |
   |     5     | Sumi   |  85   |
   |     7     | Nabil  |  88   |
   +-----------+--------+-------+
   ```

   (II) Count how many students scored more than 80 in each Department
   ```sql
   SELECT  Department,
           COUNT(*) AS Students_Above_80
   FROM    STUDENTS
   WHERE   Marks > 80
   GROUP BY Department;
   ```
   - `WHERE Marks > 80` removes the low-scoring rows `first`.
   - `GROUP BY Department` then collapses what remains into one row per department.
   - `COUNT(*)` counts the rows in each group.

   Sample output
   ```
   +------------+-------------------+
   | Department | Students_Above_80 |
   +------------+-------------------+
   | CSE        |         3         |
   | EEE        |         1         |
   | BBA        |         2         |
   +------------+-------------------+
   ```

   The key point in part II
   - The filter must be in `WHERE`, not `HAVING`, because it applies to individual students before grouping.
   - `HAVING` would be used only to filter the groups themselves, for example:
   ```sql
   -- departments where MORE THAN 5 students scored above 80
   SELECT Department, COUNT(*) AS Students_Above_80
   FROM   STUDENTS
   WHERE  Marks > 80          -- filters rows
   GROUP  BY Department
   HAVING COUNT(*) > 5;       -- filters groups
   ```
   - Order of execution in SQL: `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY`. Remembering this order settles almost every WHERE-versus-HAVING question.

3. **SQL Query: Find department name and Average salary form 2 table Department and Employee.......** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1334 (ET: BUET)]*
   Department table
   Department (dept_id, dept_name)
   Employee table
   Employee (emp_id, emp_name, salary, dept_id)

   Answer: Two tables are involved, so a `JOIN` is needed, then `GROUP BY` to produce one row per department.

   Schema
   ```
   Department (dept_id, dept_name)
   Employee   (emp_id, emp_name, salary, dept_id)
   ```

   Query
   ```sql
   SELECT  d.dept_name,
           AVG(e.salary) AS average_salary
   FROM    Department d
   JOIN    Employee   e ON d.dept_id = e.dept_id
   GROUP BY d.dept_id, d.dept_name;
   ```

   Explanation
   - `JOIN ... ON d.dept_id = e.dept_id` matches each employee to their department through the foreign key.
   - `GROUP BY d.dept_name` produces one row per department; grouping by `d.dept_id` as well is safer, in case two departments share a name.
   - `AVG(e.salary)` averages the salaries within each group.

   Sample data and result
   ```
   Department                    Employee
   +---------+-----------+       +--------+----------+--------+---------+
   | dept_id | dept_name |       | emp_id | emp_name | salary | dept_id |
   +---------+-----------+       +--------+----------+--------+---------+
   |   10    | IT        |       |   1    | Karim    | 50000  |   10    |
   |   20    | HR        |       |   2    | Rahim    | 60000  |   10    |
   |   30    | Accounts  |       |   3    | Sumi     | 40000  |   20    |
   +---------+-----------+       |   4    | Nabil    | 44000  |   20    |
                                 +--------+----------+--------+---------+

   Result
   +-----------+----------------+
   | dept_name | average_salary |
   +-----------+----------------+
   | IT        |     55000      |
   | HR        |     42000      |
   +-----------+----------------+
   ```
   - Note that `Accounts` does not appear, because an inner join drops departments with no employees.

   To include departments that have no employees
   ```sql
   SELECT  d.dept_name,
           AVG(e.salary) AS average_salary
   FROM    Department d
   LEFT JOIN Employee e ON d.dept_id = e.dept_id
   GROUP BY d.dept_id, d.dept_name;
   ```
   - `Accounts` now appears with `NULL` as its average.

   Refinements often asked for
   ```sql
   -- rounded, sorted, and only departments averaging above 45000
   SELECT d.dept_name, ROUND(AVG(e.salary), 2) AS average_salary
   FROM   Department d
   JOIN   Employee e ON d.dept_id = e.dept_id
   GROUP  BY d.dept_id, d.dept_name
   HAVING AVG(e.salary) > 45000
   ORDER  BY average_salary DESC;
   ```

4. **Consider the following database schema, find out the employees whose manager's region is same as the employee working under him.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1363 (ET: BUET)]*
```sql
REGIONS (REGION_ID, REGION_NAME)
COUNTRIES (COUNTRY_ID, COUNTRY_NAME, REGION_ID)
LOCATIONS (LOCATION_ID, STREET_ADDRESS, POSTAL_CODE, CITY, STATE_PROVINCE, COUNTRY_ID)
DEPARTMENTS (DEPARTMENT_ID, DEPARTMENT_NAME, MANAGER_ID, LOCATION_ID)
EMPLOYEES (EMPLOYEE_ID, FIRST_NAME, LAST_NAME, EMAIL, PHONE_NUMBER, HIRE_DATE, JOB_ID, SALARY, COMMISSION_PCT, MANAGER_ID, DEPARTMENT_ID)
JOB_HISTORY (EMPLOYEE_ID, START_DATE, END_DATE, JOB_ID, DEPARTMENT_ID)
JOBS (JOB_ID, JOB_TITLE, MIN_SALARY, MAX_SALARY)
```

   Answer: An employee's region and their manager's region must be compared, so the EMPLOYEES table has to be joined to `itself` (a self join), and each side then traced through DEPARTMENTS, LOCATIONS and COUNTRIES to reach REGIONS.

   The chain of joins needed
   ```
   EMPLOYEES -> DEPARTMENTS -> LOCATIONS -> COUNTRIES -> REGIONS
   ```
   - Each employee reaches a region through this chain, and the manager reaches their own region through the same chain a second time.

   Query
   ```sql
   SELECT  e.EMPLOYEE_ID,
           e.FIRST_NAME || ' ' || e.LAST_NAME AS Employee_Name,
           m.EMPLOYEE_ID                      AS Manager_ID,
           m.FIRST_NAME || ' ' || m.LAST_NAME AS Manager_Name,
           r1.REGION_NAME                     AS Region
   FROM    EMPLOYEES   e
   JOIN    DEPARTMENTS d1 ON e.DEPARTMENT_ID = d1.DEPARTMENT_ID
   JOIN    LOCATIONS   l1 ON d1.LOCATION_ID  = l1.LOCATION_ID
   JOIN    COUNTRIES   c1 ON l1.COUNTRY_ID   = c1.COUNTRY_ID
   JOIN    REGIONS     r1 ON c1.REGION_ID    = r1.REGION_ID

   JOIN    EMPLOYEES   m  ON e.MANAGER_ID    = m.EMPLOYEE_ID     -- self join
   JOIN    DEPARTMENTS d2 ON m.DEPARTMENT_ID = d2.DEPARTMENT_ID
   JOIN    LOCATIONS   l2 ON d2.LOCATION_ID  = l2.LOCATION_ID
   JOIN    COUNTRIES   c2 ON l2.COUNTRY_ID   = c2.COUNTRY_ID
   JOIN    REGIONS     r2 ON c2.REGION_ID    = r2.REGION_ID

   WHERE   r1.REGION_ID = r2.REGION_ID;
   ```

   How it works
   - Alias `e` is the employee and alias `m` is the manager. `e.MANAGER_ID = m.EMPLOYEE_ID` is the `self join` that links them — the same table appearing twice with two different aliases.
   - The first chain (d1, l1, c1, r1) finds the employee's region; the second chain (d2, l2, c2, r2) finds the manager's region.
   - `WHERE r1.REGION_ID = r2.REGION_ID` keeps only the pairs whose regions match. Comparing the IDs rather than the names is safer.

   Shorter equivalent, comparing region IDs only
   ```sql
   SELECT e.EMPLOYEE_ID, e.FIRST_NAME, e.LAST_NAME
   FROM   EMPLOYEES e
   JOIN   DEPARTMENTS d1 ON e.DEPARTMENT_ID = d1.DEPARTMENT_ID
   JOIN   LOCATIONS   l1 ON d1.LOCATION_ID  = l1.LOCATION_ID
   JOIN   COUNTRIES   c1 ON l1.COUNTRY_ID   = c1.COUNTRY_ID
   WHERE  c1.REGION_ID = (
            SELECT c2.REGION_ID
            FROM   EMPLOYEES   m
            JOIN   DEPARTMENTS d2 ON m.DEPARTMENT_ID = d2.DEPARTMENT_ID
            JOIN   LOCATIONS   l2 ON d2.LOCATION_ID  = l2.LOCATION_ID
            JOIN   COUNTRIES   c2 ON l2.COUNTRY_ID   = c2.COUNTRY_ID
            WHERE  m.EMPLOYEE_ID = e.MANAGER_ID
          );
   ```
   - This uses a `correlated subquery` instead of the second join chain. It is easier to read but usually slower.

   Points to note
   - `MANAGER_ID` is a foreign key pointing back into EMPLOYEES, which is what makes the self join necessary.
   - Employees with a `NULL MANAGER_ID` (the top of the hierarchy) are excluded by the inner join; a LEFT JOIN would keep them.
   - The concatenation operator `||` is Oracle and PostgreSQL syntax; MySQL uses `CONCAT(first, ' ', last)` and SQL Server uses `+`.

5. **Database Query related problem.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*

Answer: The specific problem was not printed, so the standard database-query patterns that appear in these examinations are worked through, with the schema used throughout being:
   ```
   Employee   (emp_id, emp_name, salary, dept_id, hire_date, manager_id)
   Department (dept_id, dept_name, location)
   ```

   1. Aggregation with GROUP BY
   ```sql
   -- number of employees and average salary per department
   SELECT d.dept_name, COUNT(*) AS total, AVG(e.salary) AS avg_salary
   FROM   Employee e JOIN Department d ON e.dept_id = d.dept_id
   GROUP  BY d.dept_id, d.dept_name;
   ```

   2. Filtering groups with HAVING
   ```sql
   -- departments whose average salary exceeds 50000
   SELECT d.dept_name, AVG(e.salary) AS avg_salary
   FROM   Employee e JOIN Department d ON e.dept_id = d.dept_id
   GROUP  BY d.dept_id, d.dept_name
   HAVING AVG(e.salary) > 50000;
   ```
   - `WHERE` filters rows before grouping; `HAVING` filters groups afterwards.

   3. Subquery comparing against an aggregate
   ```sql
   -- employees earning more than the overall average
   SELECT emp_name, salary
   FROM   Employee
   WHERE  salary > (SELECT AVG(salary) FROM Employee);
   ```

   4. Correlated subquery
   ```sql
   -- employees earning more than their own department's average
   SELECT e.emp_name, e.salary
   FROM   Employee e
   WHERE  e.salary > (SELECT AVG(e2.salary)
                      FROM   Employee e2
                      WHERE  e2.dept_id = e.dept_id);
   ```

   5. Nth highest value
   ```sql
   -- second highest salary
   SELECT MAX(salary) FROM Employee
   WHERE  salary < (SELECT MAX(salary) FROM Employee);

   -- general Nth highest, using a window function
   SELECT DISTINCT salary FROM (
      SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
      FROM Employee) t
   WHERE rnk = 2;
   ```

   6. Finding duplicates
   ```sql
   SELECT emp_name, COUNT(*) FROM Employee
   GROUP  BY emp_name HAVING COUNT(*) > 1;
   ```

   7. Self join
   ```sql
   -- employees earning more than their manager
   SELECT e.emp_name, m.emp_name AS manager
   FROM   Employee e JOIN Employee m ON e.manager_id = m.emp_id
   WHERE  e.salary > m.salary;
   ```

   8. Outer join to find non-matching rows
   ```sql
   -- departments with no employees
   SELECT d.dept_name
   FROM   Department d LEFT JOIN Employee e ON d.dept_id = e.dept_id
   WHERE  e.emp_id IS NULL;
   ```

   9. Update and delete
   ```sql
   UPDATE Employee SET salary = salary * 1.10 WHERE dept_id = 10;
   DELETE FROM Employee WHERE hire_date < '2010-01-01';
   ```

   10. Ranking within groups
   ```sql
   -- highest-paid employee in each department
   SELECT dept_id, emp_name, salary FROM (
      SELECT dept_id, emp_name, salary,
             RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS r
      FROM Employee) t
   WHERE r = 1;
   ```
   - Order of evaluation to remember: `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY`. Almost every SQL question is settled by knowing this sequence. <!-- verify -->

6. **From an Employee table. Write SQL statement according to the following question:**
   **(a) Find out the employees who join the same date:** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1438 (ET: BUET)]*
   **(b) Find those employees whose salary greater than 8,000 and Less than 25,000** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1439 (ET: BUET)]*

   Answer:

   (a) Employees who joined on the same date
   - The requirement is to find join dates that occur more than once, then list the employees holding them.

   ```sql
   SELECT  e.emp_id, e.emp_name, e.join_date
   FROM    Employee e
   WHERE   e.join_date IN (
               SELECT join_date
               FROM   Employee
               GROUP  BY join_date
               HAVING COUNT(*) > 1
           )
   ORDER BY e.join_date, e.emp_name;
   ```
   - The inner query finds every date shared by two or more employees; the outer query then returns the employees on those dates.

   Alternative using a self join
   ```sql
   SELECT DISTINCT e1.emp_id, e1.emp_name, e1.join_date
   FROM   Employee e1
   JOIN   Employee e2
          ON e1.join_date = e2.join_date
         AND e1.emp_id   <> e2.emp_id;
   ```
   - `e1.emp_id <> e2.emp_id` prevents a row from matching itself; `DISTINCT` removes the duplicates the join creates.

   Just the dates and how many joined
   ```sql
   SELECT join_date, COUNT(*) AS how_many
   FROM   Employee
   GROUP  BY join_date
   HAVING COUNT(*) > 1;
   ```

   (b) Employees whose salary is greater than 8,000 and less than 25,000
   ```sql
   SELECT  emp_id, emp_name, salary
   FROM    Employee
   WHERE   salary > 8000
     AND   salary < 25000;
   ```

   - If the boundaries are to be `included`, use BETWEEN, which is inclusive at both ends:
   ```sql
   SELECT emp_id, emp_name, salary
   FROM   Employee
   WHERE  salary BETWEEN 8000 AND 25000;
   ```
   - The question says "greater than 8,000 and less than 25,000", so the strict `>` and `<` form above is the exact answer. `BETWEEN 8000 AND 25000` is equivalent to `>= 8000 AND <= 25000`, which is subtly different — a common trap.

   Sample output
   ```
   +--------+----------+--------+
   | emp_id | emp_name | salary |
   +--------+----------+--------+
   |   3    | Sumi     | 12000  |
   |   5    | Nabil    | 18500  |
   |   8    | Jamil    | 24000  |
   +--------+----------+--------+
   ```

7. **Write down the Query for the following table?** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1361 (ET: BUET)]*

| StudentID | StudentName | Age | Department |
|---|---|---|---|
| 1 | Alice | 20 | CSE |
| 2 | Bob | 22 | EEE |
| 3 | Charlie | 21 | CSE |
| 4 | David | 23 | BBA |

* **(i) Shows only students in the CSE department.**
* **(ii) Shows all students sorted by age (highest first).**
* **(iii) Shows how many students are in each department.**

   Answer:

   Table used
   ```
   +-----------+-------------+-----+------------+
   | StudentID | StudentName | Age | Department |
   +-----------+-------------+-----+------------+
   |     1     | Alice       | 20  | CSE        |
   |     2     | Bob         | 22  | EEE        |
   |     3     | Charlie     | 21  | CSE        |
   |     4     | David       | 23  | BBA        |
   +-----------+-------------+-----+------------+
   ```

   (i) Show only students in the CSE department
   ```sql
   SELECT *
   FROM   Student
   WHERE  Department = 'CSE';
   ```
   Output
   ```
   +-----------+-------------+-----+------------+
   | StudentID | StudentName | Age | Department |
   +-----------+-------------+-----+------------+
   |     1     | Alice       | 20  | CSE        |
   |     3     | Charlie     | 21  | CSE        |
   +-----------+-------------+-----+------------+
   ```

   (ii) Show all students sorted by age, highest first
   ```sql
   SELECT *
   FROM   Student
   ORDER BY Age DESC;
   ```
   Output
   ```
   +-----------+-------------+-----+------------+
   | StudentID | StudentName | Age | Department |
   +-----------+-------------+-----+------------+
   |     4     | David       | 23  | BBA        |
   |     2     | Bob         | 22  | EEE        |
   |     3     | Charlie     | 21  | CSE        |
   |     1     | Alice       | 20  | CSE        |
   +-----------+-------------+-----+------------+
   ```
   - `DESC` gives descending order. The default is `ASC`, so omitting DESC would sort lowest first.

   (iii) Show how many students are in each department
   ```sql
   SELECT   Department,
            COUNT(*) AS Total_Students
   FROM     Student
   GROUP BY Department;
   ```
   Output
   ```
   +------------+----------------+
   | Department | Total_Students |
   +------------+----------------+
   | CSE        |       2        |
   | EEE        |       1        |
   | BBA        |       1        |
   +------------+----------------+
   ```
   - `GROUP BY Department` creates one group per distinct department, and `COUNT(*)` counts the rows in each.

   Useful additions
   ```sql
   -- sorted by the count, largest department first
   SELECT Department, COUNT(*) AS Total_Students
   FROM   Student
   GROUP  BY Department
   ORDER  BY Total_Students DESC;

   -- only departments with more than one student
   SELECT Department, COUNT(*) AS Total_Students
   FROM   Student
   GROUP  BY Department
   HAVING COUNT(*) > 1;
   ```

8. **Consider the following relation:**

**Write an SQL query to display the region, average sale amount, and total number of sales for each region where: The average sale amount exceeds BDT 50,000 and the total number of sales in that region is at least 5.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1425 (ET: E-Zone)]*

   Answer: Two conditions must be applied to the `groups`, not to individual rows, so both belong in the `HAVING` clause.

   Assumed relation
   ```
   Sales (SaleID, Region, SaleAmount, SaleDate)
   ```

   Query
   ```sql
   SELECT   Region,
            AVG(SaleAmount) AS Average_Sale_Amount,
            COUNT(*)        AS Total_Sales
   FROM     Sales
   GROUP BY Region
   HAVING   AVG(SaleAmount) > 50000
      AND   COUNT(*) >= 5;
   ```

   Explanation
   - `GROUP BY Region` produces one row per region.
   - `AVG(SaleAmount)` and `COUNT(*)` compute the two required figures for each region.
   - `HAVING` filters the resulting groups. Both conditions test aggregate values, so neither can go in `WHERE` — `WHERE` runs before grouping and aggregates do not yet exist at that point. Writing `WHERE AVG(SaleAmount) > 50000` is a syntax error, and it is the classic mistake this question is testing.
   - The two conditions are combined with `AND`, so a region must satisfy both.

   Sample data and output
   ```
   Sales
   +--------+-----------+------------+
   | SaleID | Region    | SaleAmount |
   +--------+-----------+------------+
   | ...    | Dhaka     | (7 sales, avg 62000)  |
   | ...    | Chattogram| (6 sales, avg 48000)  |
   | ...    | Khulna    | (3 sales, avg 71000)  |
   | ...    | Sylhet    | (9 sales, avg 55000)  |
   +--------+-----------+------------+

   Result
   +-----------+---------------------+-------------+
   | Region    | Average_Sale_Amount | Total_Sales |
   +-----------+---------------------+-------------+
   | Dhaka     |        62000        |      7      |
   | Sylhet    |        55000        |      9      |
   +-----------+---------------------+-------------+
   ```
   - `Chattogram` fails the average test (48000 is not above 50000).
   - `Khulna` passes the average test but fails the count test (only 3 sales, not at least 5).

   Refinements
   ```sql
   -- restrict to one year first, then apply the group conditions
   SELECT   Region, ROUND(AVG(SaleAmount), 2) AS Average_Sale_Amount, COUNT(*) AS Total_Sales
   FROM     Sales
   WHERE    SaleDate >= '2025-01-01' AND SaleDate < '2026-01-01'   -- filters ROWS
   GROUP BY Region
   HAVING   AVG(SaleAmount) > 50000 AND COUNT(*) >= 5              -- filters GROUPS
   ORDER BY Average_Sale_Amount DESC;
   ```
   - This shows the division of labour clearly: `WHERE` narrows the rows that enter the grouping, `HAVING` discards whole groups afterwards.

9. **Given two tables:**

**a) Write an SQL query to retrieve all student names, their courses, and grades.**
**b) Write an SQL query to retrieve names of students who obtained grade 'A'.** *[BUET Assistant Programmer 21.06.2025 compact it 1434 (ET: BUET)]*

   Answer:

   Assumed schema
   ```
   Students (StudentID, StudentName, ...)
   Courses  (CourseID, CourseName, StudentID, Grade)
   ```
   - Or, in the more usual three-table form, `Enrollment(StudentID, CourseID, Grade)` linking `Students` and `Courses`. Both versions are given.

   (a) All student names, their courses and grades
   ```sql
   SELECT  s.StudentName,
           c.CourseName,
           e.Grade
   FROM    Students   s
   JOIN    Enrollment e ON s.StudentID = e.StudentID
   JOIN    Courses    c ON e.CourseID  = c.CourseID;
   ```
   - Two joins are needed because the enrolment table sits between students and courses.

   Two-table version, if Grade is stored directly with the course
   ```sql
   SELECT s.StudentName, c.CourseName, c.Grade
   FROM   Students s
   JOIN   Courses  c ON s.StudentID = c.StudentID;
   ```

   To include students who are not enrolled in anything
   ```sql
   SELECT s.StudentName, c.CourseName, e.Grade
   FROM   Students s
   LEFT JOIN Enrollment e ON s.StudentID = e.StudentID
   LEFT JOIN Courses    c ON e.CourseID  = c.CourseID;
   ```
   - Those students appear with NULL in the course and grade columns.

   (b) Names of students who obtained grade 'A'
   ```sql
   SELECT DISTINCT s.StudentName
   FROM   Students   s
   JOIN   Enrollment e ON s.StudentID = e.StudentID
   WHERE  e.Grade = 'A';
   ```
   - `DISTINCT` is important: a student with an A in three subjects would otherwise appear three times.

   Sample output
   ```
   (a)
   +-------------+--------------+-------+
   | StudentName | CourseName   | Grade |
   +-------------+--------------+-------+
   | Alice       | Database     |   A   |
   | Alice       | Networking   |   B   |
   | Bob         | Database     |   A   |
   | Charlie     | Programming  |   C   |
   +-------------+--------------+-------+

   (b)
   +-------------+
   | StudentName |
   +-------------+
   | Alice       |
   | Bob         |
   +-------------+
   ```

   Useful variations
   ```sql
   -- students with an A, and how many A grades each has
   SELECT s.StudentName, COUNT(*) AS A_count
   FROM   Students s JOIN Enrollment e ON s.StudentID = e.StudentID
   WHERE  e.Grade = 'A'
   GROUP  BY s.StudentID, s.StudentName;

   -- students whose grades are ALL A
   SELECT s.StudentName
   FROM   Students s JOIN Enrollment e ON s.StudentID = e.StudentID
   GROUP  BY s.StudentID, s.StudentName
   HAVING MIN(e.Grade) = 'A' AND MAX(e.Grade) = 'A';
   ```

10. **Consider the following database schema-** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1350 (ET: N/A)]*
```sql
employee (employee_name, street, city)
works (employee_name, company_name, salary)
company (employee_name, city)
```
**Write the SQL commands to perform the following operations:**
 * **(i) Find the names of all employees who live in the city 'Dhaka'.**
 * **(ii) Find the names of all employees whose salary in greater than BDT 1,00,000.**

    Answer:

    Schema
    ```
    employee (employee_name, street, city)
    works    (employee_name, company_name, salary)
    company  (company_name, city)
    ```
    - Note: the question prints `company (employee_name, city)`, which is clearly a typographical error — the company relation must be keyed on `company_name`, since that is what `works` refers to.

    (i) Names of all employees who live in the city 'Dhaka'
    ```sql
    SELECT  employee_name
    FROM    employee
    WHERE   city = 'Dhaka';
    ```
    - Only the `employee` relation is needed, because both the name and the city live there. No join is required.

    (ii) Names of all employees whose salary is greater than BDT 1,00,000
    ```sql
    SELECT  employee_name
    FROM    works
    WHERE   salary > 100000;
    ```
    - Salary is stored in `works`, so that is the only table needed.
    - If the requirement is names without duplicates (an employee could work for more than one company):
    ```sql
    SELECT DISTINCT employee_name
    FROM   works
    WHERE  salary > 100000;
    ```

    Both conditions together, which is the usual follow-up
    ```sql
    SELECT  e.employee_name, e.city, w.salary
    FROM    employee e
    JOIN    works    w ON e.employee_name = w.employee_name
    WHERE   e.city = 'Dhaka'
      AND   w.salary > 100000;
    ```

    Other standard queries on this classic schema
    ```sql
    -- employees who live in the same city as the company they work for
    SELECT e.employee_name
    FROM   employee e
    JOIN   works   w ON e.employee_name = w.employee_name
    JOIN   company c ON w.company_name  = c.company_name
    WHERE  e.city = c.city;

    -- give every employee of 'First Bank' a 10 percent raise
    UPDATE works
    SET    salary = salary * 1.10
    WHERE  company_name = 'First Bank';

    -- the company with the largest payroll
    SELECT company_name, SUM(salary) AS payroll
    FROM   works
    GROUP  BY company_name
    ORDER  BY payroll DESC
    LIMIT  1;

    -- employees who do NOT work for 'First Bank'
    SELECT employee_name FROM employee
    WHERE  employee_name NOT IN (SELECT employee_name FROM works
                                 WHERE company_name = 'First Bank');
    ```

11. **Given a Patient table in a hospital database below.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1340 (ET: N/A)]*

| Patient_ID | Disease_Name |
|---|---|
| 1 | Covid-19 |
| 2 | Dialysis |
| 3 | Covid-19 |
| 4 | Dengue |

Write down an SQL query to display the total number of patients under each disease category.

    Answer: The requirement is a count per disease category, which is a `GROUP BY` with `COUNT`.

    The data
    ```
    Patient
    +------------+--------------+
    | Patient_ID | Disease_Name |
    +------------+--------------+
    |     1      | Covid-19     |
    |     2      | Dialysis     |
    |     3      | Covid-19     |
    |     4      | Dengue       |
    +------------+--------------+
    ```

    Query
    ```sql
    SELECT   Disease_Name,
             COUNT(*) AS Total_Patients
    FROM     Patient
    GROUP BY Disease_Name;
    ```

    Output
    ```
    +--------------+----------------+
    | Disease_Name | Total_Patients |
    +--------------+----------------+
    | Covid-19     |       2        |
    | Dialysis     |       1        |
    | Dengue       |       1        |
    +--------------+----------------+
    ```

    Explanation
    - `GROUP BY Disease_Name` gathers all rows with the same disease into one group — here Covid-19 has two rows, the others one each.
    - `COUNT(*)` counts the rows within each group.
    - `Disease_Name` may appear in the SELECT list because it is the grouping column; any other plain column would be an error.

    Useful variations
    ```sql
    -- sorted with the most common disease first
    SELECT Disease_Name, COUNT(*) AS Total_Patients
    FROM   Patient
    GROUP  BY Disease_Name
    ORDER  BY Total_Patients DESC;

    -- only diseases with more than one patient
    SELECT Disease_Name, COUNT(*) AS Total_Patients
    FROM   Patient
    GROUP  BY Disease_Name
    HAVING COUNT(*) > 1;

    -- the single most common disease
    SELECT Disease_Name, COUNT(*) AS Total_Patients
    FROM   Patient
    GROUP  BY Disease_Name
    ORDER  BY Total_Patients DESC
    LIMIT  1;
    ```
    - `COUNT(*)` counts every row including those with NULLs elsewhere; `COUNT(Disease_Name)` would skip rows where the disease is NULL. Here the two give the same result, but the distinction matters when NULLs are present.

12. **SQL OUTPUT Problem: Find Employee salary from a table where salary more than 5000.** *[BCIC Assistant Programmer 14.02.2025 compact it 1328 (ET: BUET)]*

Answer:

    Query
    ```sql
    SELECT  emp_id, emp_name, salary
    FROM    Employee
    WHERE   salary > 5000;
    ```
    - `WHERE salary > 5000` keeps only the rows whose salary exceeds 5000. The comparison is strict, so a salary of exactly 5000 is excluded.

    Sample input and output
    ```
    Employee
    +--------+----------+--------+
    | emp_id | emp_name | salary |
    +--------+----------+--------+
    |   1    | Karim    |  4500  |
    |   2    | Rahim    |  8000  |
    |   3    | Sumi     |  5000  |
    |   4    | Nabil    | 12000  |
    |   5    | Jamil    |  6500  |
    +--------+----------+--------+

    Result
    +--------+----------+--------+
    | emp_id | emp_name | salary |
    +--------+----------+--------+
    |   2    | Rahim    |  8000  |
    |   4    | Nabil    | 12000  |
    |   5    | Jamil    |  6500  |
    +--------+----------+--------+
    ```
    - Karim (4500) is excluded because his salary is below the limit, and Sumi (5000) because the operator is `>` rather than `>=`.

    Related variations
    ```sql
    -- all columns
    SELECT * FROM Employee WHERE salary > 5000;

    -- 5000 included
    SELECT * FROM Employee WHERE salary >= 5000;

    -- a range (BETWEEN is inclusive at both ends)
    SELECT * FROM Employee WHERE salary BETWEEN 5000 AND 20000;

    -- sorted, highest first
    SELECT * FROM Employee WHERE salary > 5000 ORDER BY salary DESC;

    -- with a second condition
    SELECT * FROM Employee WHERE salary > 5000 AND dept_id = 10;

    -- how many, and what they cost
    SELECT COUNT(*) AS how_many, SUM(salary) AS total
    FROM   Employee WHERE salary > 5000;
    ```
    - A point worth remembering: a row where `salary` is `NULL` is `not` returned by `salary > 5000`, because any comparison with NULL yields UNKNOWN rather than TRUE. To include such rows the condition must be written `salary > 5000 OR salary IS NULL`.

13. **Write SQL code to get duplicate names from employee table.** *[BCC Assistant Programmer 18.10.2025 compact it 1442 (ET: BCC)]*

Answer: A name is a duplicate when it appears more than once, so the rows are grouped by name and the groups with a count above one are kept.

    Query — list the duplicate names and how often each occurs
    ```sql
    SELECT   emp_name,
             COUNT(*) AS occurrences
    FROM     Employee
    GROUP BY emp_name
    HAVING   COUNT(*) > 1;
    ```

    Explanation
    - `GROUP BY emp_name` puts all rows sharing a name into one group.
    - `COUNT(*)` counts the rows in each group.
    - `HAVING COUNT(*) > 1` keeps only the groups containing more than one row — that is, the duplicated names. `WHERE` cannot be used here, because it runs before grouping and the count does not yet exist.

    Sample data and output
    ```
    Employee
    +--------+----------+--------+
    | emp_id | emp_name | salary |
    +--------+----------+--------+
    |   1    | Karim    | 40000  |
    |   2    | Rahim    | 50000  |
    |   3    | Karim    | 45000  |
    |   4    | Sumi     | 38000  |
    |   5    | Rahim    | 52000  |
    |   6    | Karim    | 41000  |
    +--------+----------+--------+

    Result
    +----------+-------------+
    | emp_name | occurrences |
    +----------+-------------+
    | Karim    |      3      |
    | Rahim    |      2      |
    +----------+-------------+
    ```

    To see the full rows of the duplicated employees
    ```sql
    SELECT *
    FROM   Employee
    WHERE  emp_name IN (SELECT emp_name FROM Employee
                        GROUP BY emp_name HAVING COUNT(*) > 1)
    ORDER  BY emp_name;
    ```

    Duplicates on more than one column
    ```sql
    SELECT emp_name, dept_id, COUNT(*)
    FROM   Employee
    GROUP  BY emp_name, dept_id
    HAVING COUNT(*) > 1;
    ```

    Deleting the duplicates, keeping the lowest emp_id
    ```sql
    DELETE FROM Employee
    WHERE  emp_id NOT IN (SELECT MIN(emp_id) FROM Employee GROUP BY emp_name);
    ```
    - MySQL requires this to be wrapped in a derived table, because it will not read from the same table it is deleting from:
    ```sql
    DELETE FROM Employee
    WHERE  emp_id NOT IN (SELECT keep FROM
            (SELECT MIN(emp_id) AS keep FROM Employee GROUP BY emp_name) AS t);
    ```

    Window-function alternative
    ```sql
    SELECT * FROM (
       SELECT e.*, COUNT(*) OVER (PARTITION BY emp_name) AS cnt
       FROM Employee e) t
    WHERE cnt > 1;
    ```

14. **Write an SQL query to find duplicate names in the employee table.** *[BBA Assistant Programmer 12.07.2025 compact it 1433 (ET: BUET)]*

Answer: A duplicate name is one that appears in more than one row, so the table is grouped by name and only groups with a count above one are kept.

    Query
    ```sql
    SELECT   emp_name,
             COUNT(*) AS occurrences
    FROM     Employee
    GROUP BY emp_name
    HAVING   COUNT(*) > 1;
    ```

    Why HAVING and not WHERE
    - SQL executes in the order `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY`. At the time `WHERE` runs, the rows have not yet been grouped, so `COUNT(*)` does not exist. Conditions on an aggregate must therefore go in `HAVING`.

    Sample data and output
    ```
    Employee
    +--------+----------+
    | emp_id | emp_name |
    +--------+----------+
    |   1    | Karim    |
    |   2    | Rahim    |
    |   3    | Karim    |
    |   4    | Sumi     |
    |   5    | Rahim    |
    |   6    | Karim    |
    +--------+----------+

    Result
    +----------+-------------+
    | emp_name | occurrences |
    +----------+-------------+
    | Karim    |      3      |
    | Rahim    |      2      |
    +----------+-------------+
    ```

    Just the names, without the count
    ```sql
    SELECT emp_name
    FROM   Employee
    GROUP  BY emp_name
    HAVING COUNT(*) > 1;
    ```

    Full details of every duplicated employee
    ```sql
    SELECT e.*
    FROM   Employee e
    JOIN  (SELECT emp_name FROM Employee
           GROUP BY emp_name HAVING COUNT(*) > 1) d
       ON e.emp_name = d.emp_name
    ORDER BY e.emp_name;
    ```

    Self-join alternative
    ```sql
    SELECT DISTINCT e1.emp_name
    FROM   Employee e1
    JOIN   Employee e2 ON e1.emp_name = e2.emp_name
                      AND e1.emp_id  <> e2.emp_id;
    ```

    Window-function alternative
    ```sql
    SELECT emp_id, emp_name FROM (
       SELECT emp_id, emp_name,
              ROW_NUMBER() OVER (PARTITION BY emp_name ORDER BY emp_id) AS rn
       FROM Employee) t
    WHERE rn > 1;
    ```
    - This form returns only the `extra` copies, keeping the first of each name — which is exactly what is wanted before deleting duplicates.

15. **SUM, Avg, Max these function are subnet of __________ function.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*

Answer: SUM, AVG and MAX are a subset of `AGGREGATE` functions.

    - An aggregate function takes many rows as input and returns a `single` summary value. That is what distinguishes them from scalar functions, which return one value per row.

    The five standard aggregate functions

    | Function | Purpose | NULL handling |
    |---|---|---|
    | `COUNT()` | Number of rows or non-null values | COUNT(*) counts all rows; COUNT(col) skips NULLs |
    | `SUM()` | Total of a numeric column | NULLs ignored |
    | `AVG()` | Arithmetic mean | NULLs ignored — so the divisor is the count of non-null values |
    | `MAX()` | Largest value | NULLs ignored |
    | `MIN()` | Smallest value | NULLs ignored |

    Example
    ```sql
    SELECT COUNT(*)    AS total_employees,
           SUM(salary) AS total_salary,
           AVG(salary) AS average_salary,
           MAX(salary) AS highest_salary,
           MIN(salary) AS lowest_salary
    FROM   Employee;
    ```

    Used with GROUP BY, they summarise each group instead of the whole table
    ```sql
    SELECT   dept_id,
             COUNT(*)    AS employees,
             AVG(salary) AS avg_salary
    FROM     Employee
    GROUP BY dept_id
    HAVING   AVG(salary) > 50000;
    ```

    Rules to remember
    - Aggregate functions cannot appear in a `WHERE` clause, because WHERE runs before grouping. Conditions on aggregates go in `HAVING`.
    - Every non-aggregated column in the SELECT list must appear in the `GROUP BY` clause.
    - `AVG` ignoring NULLs is a frequent source of error: with values 10, 20 and NULL, `AVG` returns 15, not 10. Use `AVG(COALESCE(col, 0))` if NULLs should count as zero.
    - Other functions in the family: `STDDEV`, `VARIANCE`, `GROUP_CONCAT` (MySQL) or `STRING_AGG` (PostgreSQL, SQL Server).

16. **SQL Query.....** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 592 (ET: BUET)], [RAKUB Assistant Network System Engineer 03.11.2023 compact it 553 (ET: BIBM)], [BREB Assistant Programmer (AP) 21.02.2025 compact it 1335 (ET: N/A)], [Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)]*

Answer: The specific query was not printed, so the SQL query patterns that these examinations set repeatedly are given, with a common schema:
    ```
    Employee   (emp_id, emp_name, salary, dept_id, hire_date, manager_id, job)
    Department (dept_id, dept_name, location)
    ```

    1. Filtering
    ```sql
    SELECT * FROM Employee WHERE salary > 30000 AND dept_id = 10;
    SELECT * FROM Employee WHERE salary BETWEEN 20000 AND 50000;
    SELECT * FROM Employee WHERE emp_name LIKE 'A%';        -- starts with A
    SELECT * FROM Employee WHERE dept_id IN (10, 20, 30);
    SELECT * FROM Employee WHERE manager_id IS NULL;
    ```

    2. Aggregation per group
    ```sql
    SELECT d.dept_name, COUNT(*) AS staff, AVG(e.salary) AS avg_salary
    FROM   Employee e JOIN Department d ON e.dept_id = d.dept_id
    GROUP  BY d.dept_id, d.dept_name
    HAVING COUNT(*) > 3
    ORDER  BY avg_salary DESC;
    ```

    3. Subqueries
    ```sql
    -- above the overall average
    SELECT emp_name FROM Employee
    WHERE  salary > (SELECT AVG(salary) FROM Employee);

    -- above their OWN department's average (correlated)
    SELECT e.emp_name FROM Employee e
    WHERE  e.salary > (SELECT AVG(x.salary) FROM Employee x WHERE x.dept_id = e.dept_id);
    ```

    4. Second highest salary
    ```sql
    SELECT MAX(salary) FROM Employee
    WHERE  salary < (SELECT MAX(salary) FROM Employee);
    ```

    5. Duplicates
    ```sql
    SELECT emp_name, COUNT(*) FROM Employee
    GROUP  BY emp_name HAVING COUNT(*) > 1;
    ```

    6. Joins
    ```sql
    SELECT e.emp_name, d.dept_name FROM Employee e
    JOIN   Department d ON e.dept_id = d.dept_id;          -- matching rows only

    SELECT d.dept_name FROM Department d
    LEFT JOIN Employee e ON d.dept_id = e.dept_id
    WHERE  e.emp_id IS NULL;                                -- departments with no staff
    ```

    7. Self join
    ```sql
    SELECT e.emp_name AS employee, m.emp_name AS manager
    FROM   Employee e JOIN Employee m ON e.manager_id = m.emp_id
    WHERE  e.salary > m.salary;
    ```

    8. Modifying data
    ```sql
    INSERT INTO Employee VALUES (101, 'Karim', 45000, 10, '2024-01-15', 5, 'Analyst');
    UPDATE Employee SET salary = salary * 1.10 WHERE dept_id = 10;
    DELETE FROM Employee WHERE hire_date < '2010-01-01';
    ```

    9. Creating a table and a view
    ```sql
    CREATE TABLE Employee (
        emp_id   INT PRIMARY KEY,
        emp_name VARCHAR(50) NOT NULL,
        salary   DECIMAL(10,2) CHECK (salary > 0),
        dept_id  INT REFERENCES Department(dept_id)
    );

    CREATE VIEW HighEarners AS
    SELECT emp_name, salary FROM Employee WHERE salary > 50000;
    ```

    10. Ranking with a window function
    ```sql
    SELECT dept_id, emp_name, salary FROM (
       SELECT dept_id, emp_name, salary,
              RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS r
       FROM Employee) t
    WHERE r = 1;
    ```
    - The one rule that resolves most exam questions: SQL evaluates `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY`. `WHERE` filters rows, `HAVING` filters groups. <!-- verify -->

17. **Find sname who supplies pname=“wheel” with minimum price:** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 418 (ET: BUET)]*
    * **Catalog** (sid, pid, price)
    * **Supplier** (sid, sname, address)
    * **Product** (pid, pname, etc)

    Answer:

    Schema
    ```
    Catalog  (sid, pid, price)
    Supplier (sid, sname, address)
    Product  (pid, pname, ...)
    ```

    Query
    ```sql
    SELECT  s.sname
    FROM    Supplier s
    JOIN    Catalog  c ON s.sid = c.sid
    JOIN    Product  p ON c.pid = p.pid
    WHERE   p.pname = 'wheel'
      AND   c.price = (
                SELECT MIN(c2.price)
                FROM   Catalog c2
                JOIN   Product p2 ON c2.pid = p2.pid
                WHERE  p2.pname = 'wheel'
            );
    ```

    How it works
    - The three tables are joined so that a supplier can be connected to a product name through the catalogue.
    - `WHERE p.pname = 'wheel'` restricts attention to wheels.
    - The subquery computes the `minimum price at which any supplier offers a wheel`, and the outer query keeps only the supplier or suppliers charging exactly that price.
    - Using `= MIN(...)` rather than `ORDER BY price LIMIT 1` correctly returns `all` suppliers if several tie at the lowest price.

    Sample data and result
    ```
    Catalog                     Supplier                 Product
    +-----+-----+-------+       +-----+---------+        +-----+-------+
    | sid | pid | price |       | sid | sname   |        | pid | pname |
    +-----+-----+-------+       +-----+---------+        +-----+-------+
    |  1  | 10  |  500  |       |  1  | Alpha   |        | 10  | wheel |
    |  2  | 10  |  350  |       |  2  | Beta    |        | 11  | tyre  |
    |  3  | 10  |  350  |       |  3  | Gamma   |        +-----+-------+
    |  1  | 11  |  200  |       |  4  | Delta   |
    +-----+-----+-------+       +-----+---------+

    Minimum wheel price = 350

    Result
    +-------+
    | sname |
    +-------+
    | Beta  |
    | Gamma |
    +-------+
    ```

    Alternative using ORDER BY and LIMIT
    ```sql
    SELECT s.sname, c.price
    FROM   Supplier s
    JOIN   Catalog  c ON s.sid = c.sid
    JOIN   Product  p ON c.pid = p.pid
    WHERE  p.pname = 'wheel'
    ORDER  BY c.price ASC
    LIMIT  1;
    ```
    - Simpler, but it returns only `one` supplier even when several share the lowest price. The subquery version is the correct answer to the question as asked.

    If `pid` for the wheel is known directly
    ```sql
    SELECT s.sname
    FROM   Supplier s JOIN Catalog c ON s.sid = c.sid
    WHERE  c.pid = 10
      AND  c.price = (SELECT MIN(price) FROM Catalog WHERE pid = 10);
    ```

18. **Let a database has two tables, Customers and Orders. The following figure shows the partial data of these two tables. Based on this partial data, explain Inner, Left, Right and Full join. Show the result set of each join operation.**

**Table: Customers**
| ID | First name |
|---|---|
| 1 | Rahim |
| 2 | Karim |
| 3 | Belal |
| 4 | Rony |
| 5 | Helal |

**Table: Orders**
| Order id | Amount | Customer id |
|---|---|---|
| 1 | 200 | 10 |
| 2 | 500 | 3 |
| 3 | 300 | 6 |
| 4 | 800 | 5 |
| 5 | 150 | 8 |

*[Combined Bank Senior Officer (IT) 17.05.2024 compact it 335 (ET: BIBM)]*

    Answer: The two tables share almost nothing, which makes the differences between the four joins very clear.

    The data
    ```
    Customers                        Orders
    +----+------------+              +----------+--------+-------------+
    | ID | First name |              | Order id | Amount | Customer id |
    +----+------------+              +----------+--------+-------------+
    | 1  | Rahim      |              |    1     |  200   |     10      |
    | 2  | Karim      |              |    2     |  500   |      3      |
    | 3  | Belal      |              |    3     |  300   |      6      |
    | 4  | Rony       |              |    4     |  800   |      5      |
    | 5  | Helal      |              |    5     |  150   |      8      |
    +----+------------+              +----------+--------+-------------+
    ```
    - Matching pairs: `Customer 3 (Belal) with Order 2`, and `Customer 5 (Helal) with Order 4`. Nothing else matches.

    1. INNER JOIN — only the matching rows
    ```sql
    SELECT c.ID, c.First_name, o.Order_id, o.Amount
    FROM   Customers c
    INNER JOIN Orders o ON c.ID = o.Customer_id;
    ```
    ```
    +----+------------+----------+--------+
    | ID | First name | Order id | Amount |
    +----+------------+----------+--------+
    | 3  | Belal      |    2     |  500   |
    | 5  | Helal      |    4     |  800   |
    +----+------------+----------+--------+
    2 rows
    ```

    2. LEFT (OUTER) JOIN — all customers, matched orders where they exist
    ```sql
    SELECT c.ID, c.First_name, o.Order_id, o.Amount
    FROM   Customers c
    LEFT JOIN Orders o ON c.ID = o.Customer_id;
    ```
    ```
    +----+------------+----------+--------+
    | ID | First name | Order id | Amount |
    +----+------------+----------+--------+
    | 1  | Rahim      |   NULL   |  NULL  |
    | 2  | Karim      |   NULL   |  NULL  |
    | 3  | Belal      |    2     |  500   |
    | 4  | Rony       |   NULL   |  NULL  |
    | 5  | Helal      |    4     |  800   |
    +----+------------+----------+--------+
    5 rows
    ```

    3. RIGHT (OUTER) JOIN — all orders, matched customers where they exist
    ```sql
    SELECT c.ID, c.First_name, o.Order_id, o.Amount
    FROM   Customers c
    RIGHT JOIN Orders o ON c.ID = o.Customer_id;
    ```
    ```
    +------+------------+----------+--------+
    | ID   | First name | Order id | Amount |
    +------+------------+----------+--------+
    | NULL | NULL       |    1     |  200   |
    |  3   | Belal      |    2     |  500   |
    | NULL | NULL       |    3     |  300   |
    |  5   | Helal      |    4     |  800   |
    | NULL | NULL       |    5     |  150   |
    +------+------------+----------+--------+
    5 rows
    ```

    4. FULL OUTER JOIN — everything from both sides
    ```sql
    SELECT c.ID, c.First_name, o.Order_id, o.Amount
    FROM   Customers c
    FULL OUTER JOIN Orders o ON c.ID = o.Customer_id;
    ```
    ```
    +------+------------+----------+--------+
    | ID   | First name | Order id | Amount |
    +------+------------+----------+--------+
    |  1   | Rahim      |   NULL   |  NULL  |
    |  2   | Karim      |   NULL   |  NULL  |
    |  3   | Belal      |    2     |  500   |
    |  4   | Rony       |   NULL   |  NULL  |
    |  5   | Helal      |    4     |  800   |
    | NULL | NULL       |    1     |  200   |
    | NULL | NULL       |    3     |  300   |
    | NULL | NULL       |    5     |  150   |
    +------+------------+----------+--------+
    8 rows
    ```
    - Count check: 2 matched + 3 unmatched customers + 3 unmatched orders = `8`.

    Summary

    | Join | Rows returned | Which rows are kept |
    |---|---|---|
    | INNER | 2 | Only where the condition matches |
    | LEFT | 5 | All customers, plus matches |
    | RIGHT | 5 | All orders, plus matches |
    | FULL OUTER | 8 | Everything from both tables |

    - Note for MySQL: it has no `FULL OUTER JOIN`. The usual workaround is
    ```sql
    SELECT ... FROM Customers c LEFT JOIN Orders o ON c.ID = o.Customer_id
    UNION
    SELECT ... FROM Customers c RIGHT JOIN Orders o ON c.ID = o.Customer_id;
    ```

19. **Database query:**
   * **(i) Group by**
   * **(ii) Average Salary** *[Combined Bank Assistant Programmer 09.02.2024 compact it 299 (ET: BIBM)]*

    Answer:

    (i) GROUP BY
    - `GROUP BY` collapses rows that share the same value in one or more columns into a single summary row, so that an aggregate function can be applied to each group instead of to the whole table.

    ```sql
    SELECT   dept_id,
             COUNT(*)    AS employees,
             SUM(salary) AS total_salary
    FROM     Employee
    GROUP BY dept_id;
    ```
    ```
    Employee                              Result
    +--------+---------+--------+         +---------+-----------+--------------+
    | emp_id | dept_id | salary |         | dept_id | employees | total_salary |
    +--------+---------+--------+         +---------+-----------+--------------+
    |   1    |   10    | 50000  |   ->    |   10    |     2     |   110000     |
    |   2    |   10    | 60000  |         |   20    |     2     |    85000     |
    |   3    |   20    | 40000  |         +---------+-----------+--------------+
    |   4    |   20    | 45000  |
    +--------+---------+--------+
    ```

    Rules
    - Every column in the SELECT list must either appear in the `GROUP BY` clause or be inside an aggregate function.
    - `WHERE` filters individual rows `before` grouping; `HAVING` filters whole groups `after` aggregation. Aggregate functions can never appear in a WHERE clause.
    - Grouping by several columns creates one group per distinct combination.
    ```sql
    SELECT dept_id, job, COUNT(*)
    FROM   Employee
    GROUP  BY dept_id, job;
    ```
    - SQL's order of evaluation is `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY`, which explains all of these rules.

    (ii) Average salary
    ```sql
    -- overall average
    SELECT AVG(salary) AS average_salary FROM Employee;

    -- average per department
    SELECT   dept_id, AVG(salary) AS average_salary
    FROM     Employee
    GROUP BY dept_id;

    -- with the department name, rounded and sorted
    SELECT   d.dept_name, ROUND(AVG(e.salary), 2) AS average_salary
    FROM     Employee e
    JOIN     Department d ON e.dept_id = d.dept_id
    GROUP BY d.dept_id, d.dept_name
    ORDER BY average_salary DESC;

    -- only departments averaging above 50000
    SELECT   dept_id, AVG(salary) AS average_salary
    FROM     Employee
    GROUP BY dept_id
    HAVING   AVG(salary) > 50000;

    -- employees earning more than the overall average
    SELECT emp_name, salary FROM Employee
    WHERE  salary > (SELECT AVG(salary) FROM Employee);
    ```

    Caution with NULLs
    - `AVG(salary)` ignores rows where salary is NULL, so the divisor is the count of `non-null` salaries, not the row count. With values 10, 20 and NULL, AVG returns 15, not 10.
    - To treat NULL as zero: `AVG(COALESCE(salary, 0))`.

20. **Consider that you are given a database of a 'Pet Society' with the following relations.**
   * **Animals(*ID*: integer, *Name*: string, *PrevOwner*: string, *DateAdmitted*: date, *Type*: string)**
   * **Adopter(*PSIN*: integer, *Name*: string, *Address*: string, *OtherAnimals*: integer)**
   * **Adoption(*AnimalID*: integer, *PSIN*: integer, *AdoptDate*: date, *chipNo*: integer)**
   **Give a sql query that list total number of adoptions on June 30, 2024 for each animal type.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 429 (ET: BIBM)]*

    Answer:

    Schema
    ```
    Animals  (ID, Name, PrevOwner, DateAdmitted, Type)
    Adopter  (PSIN, Name, Address, OtherAnimals)
    Adoption (AnimalID, PSIN, AdoptDate, chipNo)
    ```

    Query — total adoptions on 30 June 2024 for each animal type
    ```sql
    SELECT   a.Type,
             COUNT(*) AS Total_Adoptions
    FROM     Adoption ad
    JOIN     Animals  a ON ad.AnimalID = a.ID
    WHERE    ad.AdoptDate = '2024-06-30'
    GROUP BY a.Type;
    ```

    Explanation
    - `Adoption` records the event but stores only the animal's ID, so it must be joined to `Animals` to obtain the `Type`.
    - `WHERE ad.AdoptDate = '2024-06-30'` filters the rows to that single day, before grouping.
    - `GROUP BY a.Type` produces one row per animal type, and `COUNT(*)` counts the adoptions in each.

    Sample output
    ```
    +--------+-----------------+
    | Type   | Total_Adoptions |
    +--------+-----------------+
    | Cat    |        5        |
    | Dog    |        3        |
    | Rabbit |        1        |
    +--------+-----------------+
    ```

    If AdoptDate stores a date and time
    - A plain equality would then match only midnight exactly. The reliable form is a half-open range, which also allows an index on AdoptDate to be used:
    ```sql
    WHERE ad.AdoptDate >= '2024-06-30'
      AND ad.AdoptDate <  '2024-07-01'
    ```
    - Avoid `WHERE DATE(ad.AdoptDate) = '2024-06-30'`, because wrapping the column in a function prevents the index from being used.

    To show types with zero adoptions as well
    ```sql
    SELECT   a.Type, COUNT(ad.AnimalID) AS Total_Adoptions
    FROM     Animals a
    LEFT JOIN Adoption ad ON a.ID = ad.AnimalID
                         AND ad.AdoptDate = '2024-06-30'
    GROUP BY a.Type;
    ```
    - The date condition must be in the `ON` clause, not in `WHERE`. Placing it in WHERE would discard the NULL rows and turn the outer join back into an inner join — a very common mistake.

    Related queries on this schema
    ```sql
    -- adopters who have adopted more than one animal
    SELECT ad2.Name, COUNT(*) FROM Adoption a JOIN Adopter ad2 ON a.PSIN = ad2.PSIN
    GROUP BY ad2.PSIN, ad2.Name HAVING COUNT(*) > 1;

    -- animals still waiting for adoption
    SELECT a.Name, a.Type FROM Animals a
    LEFT JOIN Adoption ad ON a.ID = ad.AnimalID
    WHERE ad.AnimalID IS NULL;
    ```

21. **Query's: Employee & department table given-**
   * **(i) Write the employee name who got same salary named Rahim but not same job of Rahim.**
   * **(ii) Write the employee's name who's average salary is more than company's average salary** *[BGDCL Assistant Manager (CSE) 15.03.2024 compact it 380 (ET: BUET)]*

    Answer:

    (i) Employees on the same salary as Rahim, but with a different job
    ```sql
    SELECT  e.emp_name, e.job, e.salary
    FROM    Employee e
    WHERE   e.salary = (SELECT salary FROM Employee WHERE emp_name = 'Rahim')
      AND   e.job   <> (SELECT job    FROM Employee WHERE emp_name = 'Rahim')
      AND   e.emp_name <> 'Rahim';
    ```
    - The first subquery fetches Rahim's salary and the second his job.
    - `<>` on the job excludes anyone doing the same work.
    - The last condition removes Rahim himself, who would otherwise fail only the job test and not appear anyway — but it is included for clarity and safety if names are duplicated.

    Self-join alternative, usually faster
    ```sql
    SELECT  e.emp_name, e.job, e.salary
    FROM    Employee e
    JOIN    Employee r ON r.emp_name = 'Rahim'
    WHERE   e.salary = r.salary
      AND   e.job   <> r.job;
    ```

    Sample output
    ```
    Employee
    +----------+-----------+--------+
    | emp_name | job       | salary |
    +----------+-----------+--------+
    | Rahim    | Developer | 50000  |
    | Karim    | Analyst   | 50000  |   <- same salary, different job  ✓
    | Sumi     | Developer | 50000  |   <- same salary, SAME job       ✗
    | Nabil    | Analyst   | 60000  |   <- different salary            ✗
    +----------+-----------+--------+

    Result
    +----------+---------+--------+
    | emp_name | job     | salary |
    +----------+---------+--------+
    | Karim    | Analyst | 50000  |
    +----------+---------+--------+
    ```

    (ii) Employees whose department's average salary exceeds the company average

    - Reading the question as "employees working in a department whose average salary is above the company-wide average":
    ```sql
    SELECT  e.emp_name, e.salary, d.dept_name
    FROM    Employee e
    JOIN    Department d ON e.dept_id = d.dept_id
    WHERE   e.dept_id IN (
                SELECT dept_id
                FROM   Employee
                GROUP  BY dept_id
                HAVING AVG(salary) > (SELECT AVG(salary) FROM Employee)
            );
    ```
    - The innermost query gives the company average; the middle query lists the departments beating it; the outer query lists the employees in those departments.

    - Reading it instead as "employees whose own salary exceeds the company average":
    ```sql
    SELECT emp_name, salary
    FROM   Employee
    WHERE  salary > (SELECT AVG(salary) FROM Employee);
    ```

    To list the qualifying departments themselves
    ```sql
    SELECT   d.dept_name, AVG(e.salary) AS dept_avg
    FROM     Employee e JOIN Department d ON e.dept_id = d.dept_id
    GROUP BY d.dept_id, d.dept_name
    HAVING   AVG(e.salary) > (SELECT AVG(salary) FROM Employee);
    ```

22. **EMPLOYEES (Emp_ID, Emp_Name, Manager_ID, Dept_ID);**
   **DEPARTMENTS (Dept ID, Salary, Dept Name, Emp_ID);**
   * **(a) Find out the names of the manager for each employee:**
   * **(b) Sort the employees total salary of each department based on salary in descending order.** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 431 (ET: BUET)]*

    Answer:

    Schema
    ```
    EMPLOYEES   (Emp_ID, Emp_Name, Manager_ID, Dept_ID)
    DEPARTMENTS (Dept_ID, Salary, Dept_Name, Emp_ID)
    ```

    (a) The name of the manager for each employee

    - `Manager_ID` points back into EMPLOYEES, so the table must be joined to `itself` — a self join.
    ```sql
    SELECT  e.Emp_ID,
            e.Emp_Name             AS Employee_Name,
            m.Emp_Name             AS Manager_Name
    FROM    EMPLOYEES e
    LEFT JOIN EMPLOYEES m ON e.Manager_ID = m.Emp_ID
    ORDER BY e.Emp_ID;
    ```
    - `LEFT JOIN` rather than `JOIN`, so that the topmost employee — whose `Manager_ID` is NULL — is still listed, with NULL as the manager. An inner join would silently drop them.

    Sample output
    ```
    EMPLOYEES
    +--------+----------+------------+
    | Emp_ID | Emp_Name | Manager_ID |
    +--------+----------+------------+
    |  101   | Karim    |    NULL    |     <- the CEO
    |  102   | Rahim    |    101     |
    |  103   | Sumi     |    101     |
    |  104   | Nabil    |    102     |
    +--------+----------+------------+

    Result
    +--------+---------------+--------------+
    | Emp_ID | Employee_Name | Manager_Name |
    +--------+---------------+--------------+
    |  101   | Karim         |     NULL     |
    |  102   | Rahim         |    Karim     |
    |  103   | Sumi          |    Karim     |
    |  104   | Nabil         |    Rahim     |
    +--------+---------------+--------------+
    ```
    - To show a label instead of NULL:
    ```sql
    SELECT e.Emp_Name, COALESCE(m.Emp_Name, 'No Manager') AS Manager_Name
    FROM   EMPLOYEES e LEFT JOIN EMPLOYEES m ON e.Manager_ID = m.Emp_ID;
    ```

    (b) Total salary of each department, sorted in descending order

    - Taking the salary from the DEPARTMENTS relation as the schema states:
    ```sql
    SELECT   Dept_Name,
             SUM(Salary) AS Total_Salary
    FROM     DEPARTMENTS
    GROUP BY Dept_ID, Dept_Name
    ORDER BY Total_Salary DESC;
    ```

    - If salary is in fact an employee attribute, which is the normal design, the join form is:
    ```sql
    SELECT   d.Dept_Name,
             SUM(e.Salary) AS Total_Salary
    FROM     EMPLOYEES   e
    JOIN     DEPARTMENTS d ON e.Dept_ID = d.Dept_ID
    GROUP BY d.Dept_ID, d.Dept_Name
    ORDER BY Total_Salary DESC;
    ```

    Sample output
    ```
    +-----------+--------------+
    | Dept_Name | Total_Salary |
    +-----------+--------------+
    | IT        |    250000    |
    | Sales     |    180000    |
    | HR        |     95000    |
    +-----------+--------------+
    ```
    - Note a design flaw worth mentioning: the schema places `Salary` in DEPARTMENTS and `Emp_ID` in DEPARTMENTS as well, which duplicates the relationship already expressed by `EMPLOYEES.Dept_ID`. A normalised design would keep salary with the employee and keep only `Manager_Emp_ID` in the department table.

23. **Given Four table:**
   * **Employee (empno(PK), empname, monthlysalary, deptno, mqrnd(FK))**
   * **Department(deptno, deptname, deptlocation)**
   * **Course(erscode(pk) erd dese, ers category, ers duration)**
   * **Offering (of begingate, erscode fk, offeringlocation, empno fk)**
   **Write query for:**
   * **(a) Find Departments with Average Monthly Salary Greater than 1000.**
   * **(b) Find Courses with More Than 2 Offerings.** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1456 (ET: BUET)]*

    Answer:

    Schema (as given, with the obvious typographical errors corrected)
    ```
    Employee   (empno PK, empname, monthlysalary, deptno, mgrno FK)
    Department (deptno PK, deptname, deptlocation)
    Course     (crscode PK, crsdesc, crscategory, crsduration)
    Offering   (ofbegindate, crscode FK, offeringlocation, empno FK)
    ```

    (a) Departments with an average monthly salary greater than 1000
    ```sql
    SELECT   d.deptno,
             d.deptname,
             AVG(e.monthlysalary) AS avg_salary
    FROM     Employee   e
    JOIN     Department d ON e.deptno = d.deptno
    GROUP BY d.deptno, d.deptname
    HAVING   AVG(e.monthlysalary) > 1000;
    ```
    - `GROUP BY` produces one row per department.
    - The condition tests an `aggregate`, so it must be in `HAVING`, not `WHERE`. Writing `WHERE AVG(...) > 1000` is a syntax error, because WHERE is evaluated before the rows are grouped.

    Sample output
    ```
    +--------+-----------+------------+
    | deptno | deptname  | avg_salary |
    +--------+-----------+------------+
    |   10   | IT        |   1450.00  |
    |   20   | Sales     |   1200.00  |
    +--------+-----------+------------+
    ```
    - A department averaging 950 would be excluded.

    Without the department name, if only Employee is available
    ```sql
    SELECT   deptno, AVG(monthlysalary) AS avg_salary
    FROM     Employee
    GROUP BY deptno
    HAVING   AVG(monthlysalary) > 1000;
    ```

    (b) Courses with more than 2 offerings
    ```sql
    SELECT   c.crscode,
             c.crsdesc,
             COUNT(*) AS number_of_offerings
    FROM     Course   c
    JOIN     Offering o ON c.crscode = o.crscode
    GROUP BY c.crscode, c.crsdesc
    HAVING   COUNT(*) > 2;
    ```
    - Each row of `Offering` is one occasion on which the course was run, so counting the rows per course gives the number of offerings.

    Sample output
    ```
    +---------+------------------+---------------------+
    | crscode | crsdesc          | number_of_offerings |
    +---------+------------------+---------------------+
    | DB101   | Database Systems |          4          |
    | NW202   | Networking       |          3          |
    +---------+------------------+---------------------+
    ```

    Including courses that have never been offered
    ```sql
    SELECT   c.crscode, c.crsdesc, COUNT(o.crscode) AS number_of_offerings
    FROM     Course c
    LEFT JOIN Offering o ON c.crscode = o.crscode
    GROUP BY c.crscode, c.crsdesc;
    ```
    - `COUNT(o.crscode)` rather than `COUNT(*)` is essential here: it counts non-null values and therefore correctly reports 0 for a course with no offerings, whereas `COUNT(*)` would report 1.

24. **6.4 Consider the following relation: Employee(EmpID, Name, Department, Salary). Write an SQL query to retrieve the Department, the total number of employees, and the average salary for each department. The output should display one record for each department.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

Answer: One row per department is required, which means `GROUP BY Department` together with the aggregates `COUNT` and `AVG`.

    Query
    ```sql
    SELECT   Department,
             COUNT(*)    AS Total_Employees,
             AVG(Salary) AS Average_Salary
    FROM     Employee
    GROUP BY Department;
    ```

    Explanation
    - `GROUP BY Department` gathers all employees of a department into one group, which produces exactly one output row per department.
    - `COUNT(*)` counts the rows in each group — the number of employees.
    - `AVG(Salary)` averages the salaries within the group.
    - Every column in the SELECT list is either the grouping column or inside an aggregate, which is the rule SQL enforces.

    Sample data and result
    ```
    Employee
    +-------+--------+------------+--------+
    | EmpID | Name   | Department | Salary |
    +-------+--------+------------+--------+
    |   1   | Karim  | IT         | 50000  |
    |   2   | Rahim  | IT         | 60000  |
    |   3   | Sumi   | HR         | 40000  |
    |   4   | Nabil  | HR         | 45000  |
    |   5   | Jamil  | Accounts   | 55000  |
    +-------+--------+------------+--------+

    Result
    +------------+-----------------+----------------+
    | Department | Total_Employees | Average_Salary |
    +------------+-----------------+----------------+
    | IT         |        2        |     55000      |
    | HR         |        2        |     42500      |
    | Accounts   |        1        |     55000      |
    +------------+-----------------+----------------+
    ```

    Polished version
    ```sql
    SELECT   Department,
             COUNT(*)              AS Total_Employees,
             ROUND(AVG(Salary), 2) AS Average_Salary
    FROM     Employee
    GROUP BY Department
    ORDER BY Average_Salary DESC;
    ```

    Points examiners look for
    - `COUNT(*)` counts all rows; `COUNT(Salary)` would skip rows where Salary is NULL.
    - `AVG` also ignores NULLs, so its divisor is the number of non-null salaries.
    - To filter the departments themselves, use `HAVING`, never `WHERE`:
    ```sql
    HAVING COUNT(*) > 2 AND AVG(Salary) > 45000
    ```

25. **Employee Salary sql query a. Sum b. Avg. C. Employee_Name all 2nd letter 'a'......** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 508 (ET: N/A)]*

Answer: Assuming the table `Employee(emp_id, Employee_Name, Salary, dept_id)`.

    (a) Sum of salaries
    ```sql
    -- total salary of the whole organisation
    SELECT SUM(Salary) AS Total_Salary FROM Employee;

    -- total salary per department
    SELECT   dept_id, SUM(Salary) AS Total_Salary
    FROM     Employee
    GROUP BY dept_id;
    ```

    (b) Average salary
    ```sql
    -- overall average
    SELECT AVG(Salary) AS Average_Salary FROM Employee;

    -- average per department, rounded
    SELECT   dept_id, ROUND(AVG(Salary), 2) AS Average_Salary
    FROM     Employee
    GROUP BY dept_id;

    -- employees earning above the overall average
    SELECT Employee_Name, Salary FROM Employee
    WHERE  Salary > (SELECT AVG(Salary) FROM Employee);
    ```

    (c) Employees whose name has 'a' as the second letter
    ```sql
    SELECT  Employee_Name
    FROM    Employee
    WHERE   Employee_Name LIKE '_a%';
    ```
    - The pattern `_a%` reads as: `_` matches exactly one character, `a` is the literal second character, `%` matches any number of remaining characters.

    Sample data and output
    ```
    Employee_Name
    +---------------+
    | Karim         |   ->  K a rim   -> 2nd letter is 'a'  ✓
    | Rahim         |   ->  R a him   ->                    ✓
    | Sumi          |   ->  S u mi    ->                    ✗
    | Nabil         |   ->  N a bil   ->                    ✓
    | Jamil         |   ->  J a mil   ->                    ✓
    +---------------+

    Result: Karim, Rahim, Nabil, Jamil
    ```

    The LIKE wildcards
    ```
    %  any sequence of characters, including none
    _  exactly one character
    ```

    | Pattern | Matches |
    |---|---|
    | `'a%'` | Starts with a |
    | `'%a'` | Ends with a |
    | `'%a%'` | Contains a anywhere |
    | `'_a%'` | Second letter is a |
    | `'__a%'` | Third letter is a |
    | `'a_%_%'` | Starts with a and is at least 3 characters long |

    - Case sensitivity depends on the collation. MySQL's default collation is case-insensitive, so `'_a%'` would also match `KArim`. To force a case-sensitive match use `LIKE BINARY '_a%'` in MySQL, or `WHERE SUBSTRING(Employee_Name, 2, 1) = 'a'` portably.
    - Equivalent without LIKE:
    ```sql
    SELECT Employee_Name FROM Employee
    WHERE  SUBSTRING(Employee_Name, 2, 1) = 'a';
    ```

26. **SQL query for employee table. (Approximate)** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 476 (ET: N/A)]*

Answer: The exact query was not printed, so the employee-table queries that appear repeatedly in these examinations are worked through, using
    ```
    Employee (emp_id, emp_name, salary, dept_id, job, hire_date, manager_id, city)
    ```

    Basic retrieval
    ```sql
    SELECT * FROM Employee;
    SELECT emp_name, salary FROM Employee WHERE salary > 30000;
    SELECT * FROM Employee WHERE salary BETWEEN 20000 AND 50000;
    SELECT * FROM Employee WHERE city = 'Dhaka' AND job = 'Officer';
    SELECT * FROM Employee WHERE emp_name LIKE 'A%';
    SELECT * FROM Employee WHERE dept_id IN (10, 20);
    SELECT * FROM Employee WHERE manager_id IS NULL;
    SELECT * FROM Employee ORDER BY salary DESC;
    SELECT DISTINCT job FROM Employee;
    ```

    Aggregates
    ```sql
    SELECT COUNT(*), SUM(salary), AVG(salary), MAX(salary), MIN(salary) FROM Employee;

    SELECT   dept_id, COUNT(*) AS staff, AVG(salary) AS avg_salary
    FROM     Employee
    GROUP BY dept_id
    HAVING   COUNT(*) > 2
    ORDER BY avg_salary DESC;
    ```

    Subqueries
    ```sql
    -- above the overall average
    SELECT emp_name, salary FROM Employee
    WHERE  salary > (SELECT AVG(salary) FROM Employee);

    -- above their own department's average
    SELECT e.emp_name FROM Employee e
    WHERE  e.salary > (SELECT AVG(x.salary) FROM Employee x WHERE x.dept_id = e.dept_id);

    -- second highest salary
    SELECT MAX(salary) FROM Employee
    WHERE  salary < (SELECT MAX(salary) FROM Employee);

    -- highest paid in each department
    SELECT dept_id, emp_name, salary FROM Employee e
    WHERE  salary = (SELECT MAX(salary) FROM Employee WHERE dept_id = e.dept_id);
    ```

    Self join
    ```sql
    SELECT e.emp_name AS employee, m.emp_name AS manager
    FROM   Employee e LEFT JOIN Employee m ON e.manager_id = m.emp_id;

    SELECT e.emp_name FROM Employee e JOIN Employee m ON e.manager_id = m.emp_id
    WHERE  e.salary > m.salary;              -- earning more than their manager
    ```

    Duplicates
    ```sql
    SELECT emp_name, COUNT(*) FROM Employee
    GROUP  BY emp_name HAVING COUNT(*) > 1;
    ```

    Date queries
    ```sql
    SELECT * FROM Employee WHERE hire_date >= '2020-01-01';
    SELECT * FROM Employee WHERE YEAR(hire_date) = 2023;
    SELECT emp_name, DATEDIFF(CURDATE(), hire_date)/365 AS years_of_service FROM Employee;
    ```

    Modification
    ```sql
    INSERT INTO Employee VALUES (101,'Karim',45000,10,'Analyst','2024-01-15',5,'Dhaka');
    UPDATE Employee SET salary = salary * 1.10 WHERE dept_id = 10;
    DELETE FROM Employee WHERE hire_date < '2010-01-01';
    ```

    String functions
    ```sql
    SELECT UPPER(emp_name), LENGTH(emp_name), SUBSTRING(emp_name, 1, 3) FROM Employee;
    SELECT CONCAT(emp_name, ' - ', job) AS label FROM Employee;
    ```
    - The single rule that resolves most of these: SQL evaluates `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY`, so `WHERE` filters rows and `HAVING` filters groups. <!-- verify -->

27. **Suppose we have a relational database with five tables. table key Attributes S(sid, A) Sid T(tid, B) Tid U(uid, C) Uid R(sid, tid, D) sid, tid Q(tid, uid, E) tid, uid Here R implements a many-to-many relationship between the entities implemented with tables S and T, and Q implements a many-to-many relationship between the entities implemented with tables T and U.**
   **(A) Write an SQL query that returns all records of the form sid, uid where sid is the key of an S- record and uid is the key of a U-record and these two records are related through the relations R and Q. Use SELECT and not SELECT DISTINCT in your query.**
   **(B) Write an SQL query that returns records of the form A, C where the A-value is from an S- record and the C-value is from a U-record and these two records are related through the relations R and Q. Use SELECT and not SELECT DISTINCT in your query.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 496 (ET: N/A)]*

    Answer:

    Schema
    ```
    S(sid, A)          key: sid
    T(tid, B)          key: tid
    U(uid, C)          key: uid
    R(sid, tid, D)     key: (sid, tid)   -- many-to-many between S and T
    Q(tid, uid, E)     key: (tid, uid)   -- many-to-many between T and U
    ```
    - An S-record and a U-record are related when there is a `tid` that appears both in an R row with that sid and in a Q row with that uid. R and Q therefore have to be joined through `T`.

    (A) All sid, uid pairs related through R and Q
    ```sql
    SELECT  R.sid, Q.uid
    FROM    R, Q
    WHERE   R.tid = Q.tid;
    ```
    Equivalent explicit-join form
    ```sql
    SELECT  R.sid, Q.uid
    FROM    R
    JOIN    Q ON R.tid = Q.tid;
    ```
    - Tables S, T and U are not needed at all: `sid` is already in R, `uid` is already in Q, and the join is over `tid`, which both contain. Adding the other tables would only slow the query down.
    - `SELECT` rather than `SELECT DISTINCT` is used as the question requires, so a pair appears once for every distinct `tid` connecting them. If S1 and U1 are linked through two different T-records, the pair (S1, U1) appears twice.

    (B) All A, C pairs related through R and Q
    ```sql
    SELECT  S.A, U.C
    FROM    S, R, Q, U
    WHERE   S.sid = R.sid
      AND   R.tid = Q.tid
      AND   Q.uid = U.uid;
    ```
    Equivalent explicit-join form
    ```sql
    SELECT  S.A, U.C
    FROM    S
    JOIN    R ON S.sid = R.sid
    JOIN    Q ON R.tid = Q.tid
    JOIN    U ON Q.uid = U.uid;
    ```
    - Here S and U `are` required, because the attributes A and C live in them, not in R or Q. The full four-table chain is therefore necessary.
    - Again `SELECT` rather than `SELECT DISTINCT`, so duplicates arising from multiple connecting tids are retained.

    The join path, drawn
    ```
       S ---(sid)--- R ---(tid)--- Q ---(uid)--- U
       A                                          C
    ```

    Why DISTINCT would change the answer
    - Suppose S1 relates to both T1 and T2, and both T1 and T2 relate to U1. Then:
    ```
    R: (S1, T1), (S1, T2)
    Q: (T1, U1), (T2, U1)

    Join on tid gives:  (S1, U1) twice
    ```
    - With `SELECT` the pair appears twice; with `SELECT DISTINCT` it would appear once. The question deliberately asks for the former, so the multiplicity is preserved.

28. **Write following EMPLOYEE database table write an SQL query to find employee who work is a department where the average salary is lower then the average salary all the department......** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 452 (ET: BUET)]*

Answer: The requirement is to find employees working in a department whose `average salary is lower than the overall average of all departments`. Two subqueries are needed, one nested inside the other.

    Query
    ```sql
    SELECT  e.emp_id,
            e.emp_name,
            e.salary,
            e.dept_id
    FROM    Employee e
    WHERE   e.dept_id IN (
                SELECT   dept_id
                FROM     Employee
                GROUP BY dept_id
                HAVING   AVG(salary) < (
                           SELECT AVG(dept_avg)
                           FROM ( SELECT AVG(salary) AS dept_avg
                                  FROM   Employee
                                  GROUP  BY dept_id ) AS t
                         )
            );
    ```

    How it works, from the inside out
    - The innermost derived table computes `each department's average salary`.
    - `AVG(dept_avg)` over those values gives the `average of the department averages`.
    - The middle query lists the departments whose own average falls below that figure.
    - The outer query returns the employees working in those departments.

    The important distinction
    - "The average salary of all the departments" can mean two different things, and they are not the same number:
      - `AVG(salary) over all employees` — every employee counts equally.
      - `AVG of the department averages` — every department counts equally, regardless of size.
    - The wording "lower than the average salary of all the departments" points at the second reading, which is what the query above implements.

    The simpler reading — compared with the company-wide employee average
    ```sql
    SELECT e.emp_id, e.emp_name, e.salary, e.dept_id
    FROM   Employee e
    WHERE  e.dept_id IN (
              SELECT   dept_id
              FROM     Employee
              GROUP BY dept_id
              HAVING   AVG(salary) < (SELECT AVG(salary) FROM Employee)
           );
    ```

    Worked example
    ```
    Employee
    +--------+----------+--------+---------+
    | emp_id | emp_name | salary | dept_id |
    +--------+----------+--------+---------+
    |   1    | Karim    | 80000  |   10    |
    |   2    | Rahim    | 70000  |   10    |
    |   3    | Sumi     | 40000  |   20    |
    |   4    | Nabil    | 30000  |   20    |
    |   5    | Jamil    | 50000  |   30    |
    +--------+----------+--------+---------+

    Department averages: 10 -> 75000 ; 20 -> 35000 ; 30 -> 50000
    Average of those averages = (75000 + 35000 + 50000) / 3 = 53333
    Company-wide employee average = 270000 / 5 = 54000

    Departments below the average of averages: 20 (35000), 30 (50000)

    Result
    +--------+----------+--------+---------+
    | emp_id | emp_name | salary | dept_id |
    +--------+----------+--------+---------+
    |   3    | Sumi     | 40000  |   20    |
    |   4    | Nabil    | 30000  |   20    |
    |   5    | Jamil    | 50000  |   30    |
    +--------+----------+--------+---------+
    ```

    Just the departments, without the employees
    ```sql
    SELECT   dept_id, AVG(salary) AS dept_avg
    FROM     Employee
    GROUP BY dept_id
    HAVING   AVG(salary) < (SELECT AVG(salary) FROM Employee);
    ```

29. **Consider the two schema employees (id, first_name, last_name, designation, oining_date, salary, dept_id) and department (dept_id, dept_name). Where detp_id is forgeign key. Find the first_name and department name whose salary is maximum.** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 459 (ET: BUET)]*

Answer:

    Schema
    ```
    employees  (id, first_name, last_name, designation, joining_date, salary, dept_id)
    department (dept_id, dept_name)
    ```

    Query
    ```sql
    SELECT  e.first_name,
            d.dept_name,
            e.salary
    FROM    employees  e
    JOIN    department d ON e.dept_id = d.dept_id
    WHERE   e.salary = (SELECT MAX(salary) FROM employees);
    ```

    How it works
    - The subquery `(SELECT MAX(salary) FROM employees)` returns the single highest salary in the whole company.
    - The outer query joins each employee to their department and keeps only those earning exactly that amount.
    - Using `= MAX(...)` rather than `ORDER BY salary DESC LIMIT 1` correctly returns `all` employees if several share the top salary — which is the point examiners usually check.

    Sample data and result
    ```
    employees                                 department
    +----+------------+--------+---------+    +---------+-----------+
    | id | first_name | salary | dept_id |    | dept_id | dept_name |
    +----+------------+--------+---------+    +---------+-----------+
    | 1  | Karim      | 90000  |   10    |    |   10    | IT        |
    | 2  | Rahim      | 75000  |   10    |    |   20    | HR        |
    | 3  | Sumi       | 60000  |   20    |    +---------+-----------+
    | 4  | Nabil      | 90000  |   20    |
    +----+------------+--------+---------+

    Highest salary = 90000

    Result
    +------------+-----------+--------+
    | first_name | dept_name | salary |
    +------------+-----------+--------+
    | Karim      | IT        | 90000  |
    | Nabil      | HR        | 90000  |
    +------------+-----------+--------+
    ```

    Alternative with ORDER BY and LIMIT
    ```sql
    SELECT e.first_name, d.dept_name, e.salary
    FROM   employees e JOIN department d ON e.dept_id = d.dept_id
    ORDER  BY e.salary DESC
    LIMIT  1;
    ```
    - Shorter, but returns only `one` row even when there is a tie, so it is not equivalent.

    Related variation — highest paid `in each` department
    ```sql
    SELECT  e.first_name, d.dept_name, e.salary
    FROM    employees e
    JOIN    department d ON e.dept_id = d.dept_id
    WHERE   e.salary = (SELECT MAX(x.salary) FROM employees x WHERE x.dept_id = e.dept_id);
    ```
    - The subquery is now `correlated` — it recomputes the maximum for each employee's own department.

    Window-function version, which reads more clearly and runs in one pass
    ```sql
    SELECT first_name, dept_name, salary FROM (
        SELECT e.first_name, d.dept_name, e.salary,
               RANK() OVER (PARTITION BY e.dept_id ORDER BY e.salary DESC) AS rnk
        FROM   employees e JOIN department d ON e.dept_id = d.dept_id
    ) t
    WHERE rnk = 1;
    ```

30. **Suppose that we have a relational database with the following table. Underlined one represent primary key**
   **Movies (\underline{\text{mid}}, title, year)**
   **People (\underline{\text{pid}}, name)**
   **Genres (\underline{\text{gid}}, genre)**
   **HasRole (\underline{\text{pid}, \text{mid}}, role)**
   **Has Genre (\underline{\text{gid}, \text{mid}})**
   **Write a SQL query to return the number of movies that are romantic comedies.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 436 (ET: BIBM)]*

    Answer:

    Schema
    ```
    Movies   (mid, title, year)
    People   (pid, name)
    Genres   (gid, genre)
    HasRole  (pid, mid, role)
    HasGenre (gid, mid)
    ```
    - A "romantic comedy" is a film that has `both` the genre `Romance` and the genre `Comedy`. This is the crucial point: it is not one genre but two, and a film qualifies only when both are present.

    Query — count movies having both genres
    ```sql
    SELECT COUNT(*) AS romantic_comedies
    FROM (
        SELECT   hg.mid
        FROM     HasGenre hg
        JOIN     Genres   g ON hg.gid = g.gid
        WHERE    g.genre IN ('Romance', 'Comedy')
        GROUP BY hg.mid
        HAVING   COUNT(DISTINCT g.genre) = 2
    ) AS t;
    ```

    How it works
    - `WHERE g.genre IN ('Romance', 'Comedy')` keeps only the genre rows of interest.
    - `GROUP BY hg.mid` gathers those rows per movie.
    - `HAVING COUNT(DISTINCT g.genre) = 2` keeps only the movies for which `both` genres are present. `DISTINCT` guards against a duplicate row listing the same genre twice.
    - The outer `COUNT(*)` then counts the qualifying movies.

    Alternative using INTERSECT
    ```sql
    SELECT COUNT(*) FROM (
        SELECT hg.mid FROM HasGenre hg JOIN Genres g ON hg.gid = g.gid
        WHERE  g.genre = 'Romance'
        INTERSECT
        SELECT hg.mid FROM HasGenre hg JOIN Genres g ON hg.gid = g.gid
        WHERE  g.genre = 'Comedy'
    ) AS t;
    ```
    - Reads very directly: movies in the Romance set `and` in the Comedy set. Not supported by MySQL, which lacks INTERSECT.

    Alternative by joining HasGenre to itself
    ```sql
    SELECT COUNT(DISTINCT h1.mid) AS romantic_comedies
    FROM   HasGenre h1
    JOIN   Genres   g1 ON h1.gid = g1.gid AND g1.genre = 'Romance'
    JOIN   HasGenre h2 ON h1.mid = h2.mid
    JOIN   Genres   g2 ON h2.gid = g2.gid AND g2.genre = 'Comedy';
    ```
    - Each movie is matched once through its Romance row and once through its Comedy row; `COUNT(DISTINCT h1.mid)` prevents double counting.

    The wrong answer to avoid
    ```sql
    -- WRONG: this counts movies that are Romance OR Comedy, not both
    SELECT COUNT(DISTINCT hg.mid)
    FROM   HasGenre hg JOIN Genres g ON hg.gid = g.gid
    WHERE  g.genre IN ('Romance', 'Comedy');
    ```
    - A single row cannot have `genre = 'Romance' AND genre = 'Comedy'` at the same time, so writing `AND` in the WHERE clause returns zero rows. The condition has to apply across `several rows` of the same movie, which is exactly what `GROUP BY ... HAVING` is for.

    Listing the titles instead of counting them
    ```sql
    SELECT   m.title, m.year
    FROM     Movies m
    JOIN     HasGenre hg ON m.mid = hg.mid
    JOIN     Genres   g  ON hg.gid = g.gid
    WHERE    g.genre IN ('Romance', 'Comedy')
    GROUP BY m.mid, m.title, m.year
    HAVING   COUNT(DISTINCT g.genre) = 2;
    ```

31. **অথবা, নিম্নোক্ত টেবিলগুলো হতে (ক), (খ) এবং (গ) এর উত্তর দিন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 627 (ET: N/A)]*
   Restaurant (rid, rname, rcity, phone, seat-capacity)
   Dishes (did, dname, dtype)
   Customer (cid, cname, ccity)
   Serves (rid, did)

   **(ক) যে যে রেস্টুরেন্টগুলো ‘Burger’ পরিবেশন করে সেগুলোর নাম খুঁজে বের করার জন্য SQL Query লিখুন। (খ) ‘Ziman’ নামক একজন Customer যে যে খাবারগুলো অ্যালার্জি সংক্রান্ত সমস্যা এড়িয়ে খেতে পারেন তার তালিকা তৈরি করুন। (গ) যে যে খাবারগুলো ঢাকার সকল রেস্টুরেন্টে পাওয়া যায় তার তালিকা তৈরি করুন।**

    Answer: (Answered in English, as required for IT topics.)

    Schema
    ```
    Restaurant (rid, rname, rcity, phone, seat-capacity)
    Dishes     (did, dname, dtype)
    Customer   (cid, cname, ccity)
    Serves     (rid, did)
    ```

    (ক) Names of the restaurants that serve 'Burger'
    ```sql
    SELECT DISTINCT r.rname
    FROM   Restaurant r
    JOIN   Serves     s ON r.rid = s.rid
    JOIN   Dishes     d ON s.did = d.did
    WHERE  d.dname = 'Burger';
    ```
    - `Serves` is the many-to-many bridge between restaurants and dishes, so both joins are required.
    - `DISTINCT` guards against a restaurant appearing twice if it somehow lists the dish more than once.

    (খ) Dishes a customer named 'Ziman' can eat, avoiding allergy problems
    - The schema as given has `no allergy relation`, so this part cannot be answered exactly as printed. Assuming an additional table `Allergy(cid, dtype)` recording which dish types a customer is allergic to:
    ```sql
    SELECT d.dname, d.dtype
    FROM   Dishes d
    WHERE  d.dtype NOT IN (
              SELECT a.dtype
              FROM   Allergy  a
              JOIN   Customer c ON a.cid = c.cid
              WHERE  c.cname = 'Ziman'
           );
    ```
    - The subquery lists the dish types Ziman is allergic to; `NOT IN` keeps every dish that is not of one of those types.
    - `NOT EXISTS` is safer if the subquery could return NULL, because `NOT IN` returns no rows at all when a NULL is present:
    ```sql
    SELECT d.dname FROM Dishes d
    WHERE  NOT EXISTS (SELECT 1 FROM Allergy a JOIN Customer c ON a.cid = c.cid
                       WHERE c.cname = 'Ziman' AND a.dtype = d.dtype);
    ```

    (গ) Dishes available in `every` restaurant in Dhaka
    - This is a `relational division` problem: find dishes for which no Dhaka restaurant fails to serve them.

    Using NOT EXISTS — the standard division idiom
    ```sql
    SELECT d.dname
    FROM   Dishes d
    WHERE  NOT EXISTS (
              SELECT 1
              FROM   Restaurant r
              WHERE  r.rcity = 'Dhaka'
                AND  NOT EXISTS (
                        SELECT 1 FROM Serves s
                        WHERE  s.rid = r.rid AND s.did = d.did
                     )
           );
    ```
    - Read it as: "there is no Dhaka restaurant that does not serve this dish."

    Using GROUP BY and COUNT — often easier to follow
    ```sql
    SELECT   d.dname
    FROM     Dishes     d
    JOIN     Serves     s ON d.did = s.did
    JOIN     Restaurant r ON s.rid = r.rid
    WHERE    r.rcity = 'Dhaka'
    GROUP BY d.did, d.dname
    HAVING   COUNT(DISTINCT r.rid) = (SELECT COUNT(*) FROM Restaurant WHERE rcity = 'Dhaka');
    ```
    - A dish qualifies when the number of distinct Dhaka restaurants serving it equals the total number of Dhaka restaurants.
    - `COUNT(DISTINCT r.rid)` rather than `COUNT(*)` is important, in case Serves contains duplicate rows.

32. **SQL query from a given table.** *[BICIC Assistant Programmer 2022 compact it 634 (ET: BUET)]*

Answer: The table was not printed, so the query forms these examinations set on a single table are worked through, using
    ```
    Employee (emp_id, emp_name, salary, dept_id, job, city, hire_date)
    ```

    Selection and filtering
    ```sql
    SELECT * FROM Employee;                                     -- everything
    SELECT emp_name, salary FROM Employee;                      -- chosen columns
    SELECT * FROM Employee WHERE salary > 30000;
    SELECT * FROM Employee WHERE city = 'Dhaka' AND job = 'Officer';
    SELECT * FROM Employee WHERE salary BETWEEN 20000 AND 50000;
    SELECT * FROM Employee WHERE dept_id IN (10, 20, 30);
    SELECT * FROM Employee WHERE emp_name LIKE 'S%';            -- starts with S
    SELECT * FROM Employee WHERE emp_name LIKE '_a%';           -- second letter a
    SELECT * FROM Employee WHERE manager_id IS NULL;
    SELECT DISTINCT job FROM Employee;
    ```

    Sorting and limiting
    ```sql
    SELECT * FROM Employee ORDER BY salary DESC;
    SELECT * FROM Employee ORDER BY dept_id ASC, salary DESC;
    SELECT * FROM Employee ORDER BY salary DESC LIMIT 5;        -- top 5 earners
    ```

    Aggregation
    ```sql
    SELECT COUNT(*), SUM(salary), AVG(salary), MAX(salary), MIN(salary) FROM Employee;

    SELECT   dept_id, COUNT(*) AS staff, AVG(salary) AS avg_salary
    FROM     Employee
    GROUP BY dept_id
    HAVING   COUNT(*) > 2
    ORDER BY avg_salary DESC;
    ```

    Subqueries
    ```sql
    SELECT emp_name FROM Employee WHERE salary > (SELECT AVG(salary) FROM Employee);

    SELECT MAX(salary) FROM Employee                            -- second highest
    WHERE  salary < (SELECT MAX(salary) FROM Employee);

    SELECT emp_name, COUNT(*) FROM Employee                     -- duplicates
    GROUP  BY emp_name HAVING COUNT(*) > 1;
    ```

    Data modification
    ```sql
    INSERT INTO Employee VALUES (101,'Karim',45000,10,'Analyst','Dhaka','2024-01-15');
    UPDATE Employee SET salary = salary * 1.10 WHERE dept_id = 10;
    DELETE FROM Employee WHERE hire_date < '2010-01-01';
    ```

    Table definition
    ```sql
    CREATE TABLE Employee (
        emp_id   INT PRIMARY KEY,
        emp_name VARCHAR(50) NOT NULL,
        salary   DECIMAL(10,2) CHECK (salary > 0),
        dept_id  INT REFERENCES Department(dept_id)
    );
    ALTER TABLE Employee ADD COLUMN email VARCHAR(100);
    ```
    - The rule that answers most of these: SQL evaluates `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY`. That is why `WHERE` cannot contain an aggregate and `HAVING` can. <!-- verify -->

33. **Employee table হতে Employee_id, Employee কে খোঁজে বের করার SQL Command লিখ যাদের গড় salary 2000 উপরে।** *[BTCL Junior Assistant Manager 2022 compact it 641 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.) The requirement is employees whose average salary is above 2000. Since an individual has one salary, "average salary above 2000" is read at the `department` level — the standard interpretation of this question.

    Reading 1 — departments whose average salary exceeds 2000, with their employees
    ```sql
    SELECT  e.employee_id, e.employee_name, e.salary, e.dept_id
    FROM    Employee e
    WHERE   e.dept_id IN (
                SELECT   dept_id
                FROM     Employee
                GROUP BY dept_id
                HAVING   AVG(salary) > 2000
            );
    ```

    Reading 2 — the groups themselves, with their averages
    ```sql
    SELECT   dept_id,
             COUNT(*)    AS employees,
             AVG(salary) AS average_salary
    FROM     Employee
    GROUP BY dept_id
    HAVING   AVG(salary) > 2000;
    ```
    - The condition tests an aggregate, so it must go in `HAVING`. `WHERE AVG(salary) > 2000` is a syntax error, because WHERE runs before the rows are grouped.

    Reading 3 — the simplest reading, individual salary above 2000
    ```sql
    SELECT employee_id, employee_name, salary
    FROM   Employee
    WHERE  salary > 2000;
    ```
    - Here `WHERE` is correct, because the test applies to each row separately.

    Sample data and results
    ```
    Employee
    +-------------+---------------+--------+---------+
    | employee_id | employee_name | salary | dept_id |
    +-------------+---------------+--------+---------+
    |     1       | Karim         |  3000  |   10    |
    |     2       | Rahim         |  2500  |   10    |
    |     3       | Sumi          |  1500  |   20    |
    |     4       | Nabil         |  1800  |   20    |
    +-------------+---------------+--------+---------+

    Department averages: 10 -> 2750 ; 20 -> 1650

    Reading 1 result: Karim and Rahim (both in dept 10)
    Reading 2 result: dept 10, average 2750
    Reading 3 result: Karim, Rahim, and nobody from dept 20
    ```

    The point being tested
    - `WHERE` filters `rows` before grouping; `HAVING` filters `groups` after aggregation. Any condition containing SUM, AVG, COUNT, MAX or MIN belongs in HAVING.
    - SQL's order of evaluation, `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY`, is the reason.

34. **Employee Table টেবিল হতে যে সকল কর্মচারীদের বেতন 30000 টাকার বেশি তাদের নাম পদবী আলাদা করার SQLCommand লিখুন।** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 compact it 699 (ET: DPI)]*

Answer: (Answered in English, as required for IT topics.) The requirement is the name and designation of employees earning more than 30,000, with the two columns shown separately.

    Query
    ```sql
    SELECT  emp_name,
            designation
    FROM    Employee
    WHERE   salary > 30000;
    ```
    - Only the two requested columns are listed, so `SELECT *` would be wrong.
    - `WHERE salary > 30000` is a strict comparison, so a salary of exactly 30,000 is excluded.

    Sample data and output
    ```
    Employee
    +--------+----------+-------------+--------+
    | emp_id | emp_name | designation | salary |
    +--------+----------+-------------+--------+
    |   1    | Karim    | Manager     | 45000  |
    |   2    | Rahim    | Officer     | 28000  |
    |   3    | Sumi     | Analyst     | 30000  |
    |   4    | Nabil    | Developer   | 52000  |
    |   5    | Jamil    | Officer     | 35000  |
    +--------+----------+-------------+--------+

    Result
    +----------+-------------+
    | emp_name | designation |
    +----------+-------------+
    | Karim    | Manager     |
    | Nabil    | Developer   |
    | Jamil    | Officer     |
    +----------+-------------+
    ```
    - Rahim is excluded (28,000 is below the limit) and Sumi too (exactly 30,000 fails a strict `>`).

    Variations
    ```sql
    -- include 30000 itself
    SELECT emp_name, designation FROM Employee WHERE salary >= 30000;

    -- sorted, highest paid first
    SELECT emp_name, designation, salary FROM Employee
    WHERE  salary > 30000 ORDER BY salary DESC;

    -- unique designations only
    SELECT DISTINCT designation FROM Employee WHERE salary > 30000;

    -- how many such employees per designation
    SELECT designation, COUNT(*) FROM Employee
    WHERE  salary > 30000 GROUP BY designation;

    -- name and designation joined into one column
    SELECT CONCAT(emp_name, ' - ', designation) AS staff FROM Employee
    WHERE  salary > 30000;
    ```
    - A point worth remembering: if `salary` can be NULL, those rows are `not` returned, because any comparison with NULL evaluates to UNKNOWN rather than TRUE.

35. **There are two tables like Employees (Employee_ID, First_name, Last_name, Email, Phone_number, Hire_date, Job_Id) and Departments (Department_Id, Department_name, Manager_Id, Location_Id). Now, write a query to find the name (first_name, last_name), Department Id and name of all the employees.** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 718 (ET: N/A)]*

Answer:

    Schema
    ```
    Employees   (Employee_ID, First_name, Last_name, Email, Phone_number, Hire_date, Job_Id)
    Departments (Department_Id, Department_name, Manager_Id, Location_Id)
    ```
    - Note that the `Employees` table as printed has `no Department_Id column`, so a direct join is not possible. In the standard HR schema, `Employees` does contain `Department_Id`, and that is assumed below.

    Query
    ```sql
    SELECT  e.First_name,
            e.Last_name,
            d.Department_Id,
            d.Department_name
    FROM    Employees   e
    JOIN    Departments d ON e.Department_Id = d.Department_Id;
    ```

    To include employees who are not yet assigned to a department
    ```sql
    SELECT  e.First_name,
            e.Last_name,
            d.Department_Id,
            d.Department_name
    FROM    Employees   e
    LEFT JOIN Departments d ON e.Department_Id = d.Department_Id;
    ```
    - Those employees appear with NULL in the two department columns. An inner join would drop them silently, which is a common oversight.

    Sample output
    ```
    +------------+-----------+---------------+-----------------+
    | First_name | Last_name | Department_Id | Department_name |
    +------------+-----------+---------------+-----------------+
    | Karim      | Ahmed     |      10       | IT              |
    | Rahim      | Uddin     |      10       | IT              |
    | Sumi       | Akter     |      20       | HR              |
    | Nabil      | Hasan     |     NULL      | NULL            |
    +------------+-----------+---------------+-----------------+
    ```

    If the relationship really is only through the manager
    - If `Employees` genuinely has no Department_Id, the only link in the given schema is `Departments.Manager_Id`, which points at an employee. That relates each department to its `manager`, not to all its staff:
    ```sql
    SELECT e.First_name, e.Last_name, d.Department_Id, d.Department_name
    FROM   Departments d
    JOIN   Employees   e ON d.Manager_Id = e.Employee_ID;
    ```
    - This returns one row per department — the manager of that department — which is a different question and worth pointing out.

    Useful related queries
    ```sql
    -- full name in a single column
    SELECT CONCAT(e.First_name, ' ', e.Last_name) AS Employee_Name,
           d.Department_name
    FROM   Employees e JOIN Departments d ON e.Department_Id = d.Department_Id;

    -- number of employees in each department
    SELECT d.Department_name, COUNT(e.Employee_ID) AS staff
    FROM   Departments d LEFT JOIN Employees e ON d.Department_Id = e.Department_Id
    GROUP  BY d.Department_Id, d.Department_name;

    -- departments with no employees
    SELECT d.Department_name FROM Departments d
    LEFT JOIN Employees e ON d.Department_Id = e.Department_Id
    WHERE  e.Employee_ID IS NULL;
    ```

36. **For employee table: (a) Write a SQL query to find those employees who earn more than the average salary. Return employee ID, first name, last name. (b) Write a SQL query to find those employees who earn the highest salary in a department. Return department ID, employee name, and salary.** *[CAAB Programmer 2022 compact it 722 (ET: N/A)]*

Answer:

    (a) Employees earning more than the average salary
    ```sql
    SELECT  employee_id,
            first_name,
            last_name
    FROM    employees
    WHERE   salary > (SELECT AVG(salary) FROM employees);
    ```
    - The subquery returns a single number, the company-wide average, and every employee is compared against it.
    - It is `not correlated` — it is evaluated once, not per row, so it is efficient.
    - Note that the subquery must be written as a subquery: `WHERE salary > AVG(salary)` is a syntax error, because an aggregate cannot appear in a WHERE clause.

    Sample output
    ```
    salaries: 30000, 45000, 50000, 60000, 90000 -> average = 55000

    +-------------+------------+-----------+
    | employee_id | first_name | last_name |
    +-------------+------------+-----------+
    |      4      | Nabil      | Hasan     |
    |      5      | Karim      | Ahmed     |
    +-------------+------------+-----------+
    ```

    (b) Employees earning the highest salary in their department
    ```sql
    SELECT  e.department_id,
            e.first_name,
            e.last_name,
            e.salary
    FROM    employees e
    WHERE   e.salary = (SELECT MAX(x.salary)
                        FROM   employees x
                        WHERE  x.department_id = e.department_id);
    ```
    - This subquery `is` correlated: it refers to `e.department_id` from the outer query, so it is recomputed for each employee, returning that employee's own department's maximum.
    - Using `= MAX(...)` returns `all` employees who tie for the top salary in a department, which `ORDER BY ... LIMIT 1` would not.

    Equivalent using a derived table
    ```sql
    SELECT e.department_id, e.first_name, e.last_name, e.salary
    FROM   employees e
    JOIN  (SELECT department_id, MAX(salary) AS max_sal
           FROM   employees GROUP BY department_id) m
      ON   e.department_id = m.department_id AND e.salary = m.max_sal;
    ```
    - Usually faster than the correlated form, because the maximums are computed once rather than per row.

    Window-function version
    ```sql
    SELECT department_id, first_name, last_name, salary FROM (
        SELECT department_id, first_name, last_name, salary,
               RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rnk
        FROM   employees
    ) t
    WHERE rnk = 1;
    ```
    - `RANK()` gives ties the same rank, so all top earners are returned. `ROW_NUMBER()` would arbitrarily pick just one, and `DENSE_RANK()` behaves like RANK here.

    Sample output for (b)
    ```
    +---------------+------------+-----------+--------+
    | department_id | first_name | last_name | salary |
    +---------------+------------+-----------+--------+
    |      10       | Karim      | Ahmed     | 90000  |
    |      20       | Sumi       | Akter     | 65000  |
    |      30       | Jamil      | Khan      | 55000  |
    +---------------+------------+-----------+--------+
    ```

37. **Write down the SQL command into the following two: (a) Find out the all information of employees from emp_info table. Where employee's salary is more than 20,000 and city is Dhaka. (b) Update employee name ‘Mr.X’ in emp_info, whose epm_id is 2.** *[NWPGCL Junior Assistant Manager (IT) 2022 compact it 730 (ET: N/A)]*

Answer:

    (a) All information about employees earning more than 20,000 in Dhaka
    ```sql
    SELECT  *
    FROM    emp_info
    WHERE   salary > 20000
      AND   city = 'Dhaka';
    ```
    - `SELECT *` is correct here, because the question asks for "all information".
    - `AND` requires both conditions to be true. Using `OR` instead would be wrong — it would return every high earner anywhere plus everyone in Dhaka.

    Sample output
    ```
    emp_info
    +--------+----------+--------+------------+
    | emp_id | emp_name | salary | city       |
    +--------+----------+--------+------------+
    |   1    | Karim    | 25000  | Dhaka      |
    |   2    | Rahim    | 18000  | Dhaka      |
    |   3    | Sumi     | 30000  | Chattogram |
    |   4    | Nabil    | 45000  | Dhaka      |
    +--------+----------+--------+------------+

    Result
    +--------+----------+--------+-------+
    | emp_id | emp_name | salary | city  |
    +--------+----------+--------+-------+
    |   1    | Karim    | 25000  | Dhaka |
    |   4    | Nabil    | 45000  | Dhaka |
    +--------+----------+--------+-------+
    ```

    (b) Update the employee name to 'Mr. X' where emp_id is 2
    ```sql
    UPDATE  emp_info
    SET     emp_name = 'Mr.X'
    WHERE   emp_id = 2;
    ```

    - The `WHERE` clause is critical. Omitting it would rename `every employee in the table`:
    ```sql
    UPDATE emp_info SET emp_name = 'Mr.X';     -- DANGEROUS: updates all rows
    ```
    - Safe practice is to run the equivalent SELECT first, confirm it returns exactly the intended rows, and only then run the UPDATE:
    ```sql
    SELECT * FROM emp_info WHERE emp_id = 2;   -- check first
    UPDATE emp_info SET emp_name = 'Mr.X' WHERE emp_id = 2;
    ```
    - Inside a transaction, the change can be undone if something is wrong:
    ```sql
    BEGIN;
    UPDATE emp_info SET emp_name = 'Mr.X' WHERE emp_id = 2;
    SELECT * FROM emp_info WHERE emp_id = 2;   -- verify
    COMMIT;                                     -- or ROLLBACK
    ```

    Updating several columns at once
    ```sql
    UPDATE emp_info
    SET    emp_name = 'Mr.X', salary = 35000, city = 'Dhaka'
    WHERE  emp_id = 2;
    ```
    - All assignments go in one `SET` clause separated by commas; repeating the keyword SET is a syntax error.

38. **Write down the equivalent SQL from following relational algebra. [full question not collected]** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 760 (ET: N/A)]*

Answer: The relational algebra expression was not printed, so the systematic translation from relational algebra to SQL is given, with a worked example for each operator.

    The correspondence

    | Relational algebra | Meaning | SQL equivalent |
    |---|---|---|
    | σ (sigma) — selection | Choose rows | `WHERE` |
    | π (pi) — projection | Choose columns | `SELECT` (with DISTINCT) |
    | ⋈ — natural join | Join on common attributes | `NATURAL JOIN`, or `JOIN ... ON` |
    | ⋈θ — theta join | Join on a condition | `JOIN ... ON <condition>` |
    | × — Cartesian product | All combinations | `CROSS JOIN`, or `FROM A, B` |
    | ∪ — union | Rows in either | `UNION` |
    | ∩ — intersection | Rows in both | `INTERSECT` |
    | − — set difference | Rows in A but not B | `EXCEPT` / `MINUS` |
    | ρ — rename | Rename a relation | `AS` |
    | ÷ — division | "for all" queries | `NOT EXISTS` twice, or GROUP BY with COUNT |
    | G — aggregation | Grouped summary | `GROUP BY` with aggregate functions |

    Worked translations, using `Employee(eid, ename, salary, dept)` and `Department(dept, location)`

    `Selection`
    ```
    σ salary > 50000 (Employee)
    ```
    ```sql
    SELECT * FROM Employee WHERE salary > 50000;
    ```

    `Projection`
    ```
    π ename, salary (Employee)
    ```
    ```sql
    SELECT DISTINCT ename, salary FROM Employee;
    ```
    - `DISTINCT` matters: relational algebra works on sets and removes duplicates automatically, whereas SQL keeps them by default. This is the single most common mistake in this translation.

    `Selection combined with projection`
    ```
    π ename (σ salary > 50000 (Employee))
    ```
    ```sql
    SELECT DISTINCT ename FROM Employee WHERE salary > 50000;
    ```

    `Natural join`
    ```
    Employee ⋈ Department
    ```
    ```sql
    SELECT * FROM Employee NATURAL JOIN Department;
    -- or, safer and explicit:
    SELECT * FROM Employee e JOIN Department d ON e.dept = d.dept;
    ```

    `Theta join`
    ```
    Employee ⋈ (Employee.salary > 50000) Department
    ```
    ```sql
    SELECT * FROM Employee e JOIN Department d ON e.dept = d.dept AND e.salary > 50000;
    ```

    `Cartesian product`
    ```
    Employee × Department
    ```
    ```sql
    SELECT * FROM Employee CROSS JOIN Department;
    ```

    `Set operations`
    ```
    π ename (σ dept='IT' (Employee))  ∪  π ename (σ dept='HR' (Employee))
    ```
    ```sql
    SELECT ename FROM Employee WHERE dept = 'IT'
    UNION
    SELECT ename FROM Employee WHERE dept = 'HR';
    ```
    - `UNION` removes duplicates, matching relational algebra; `UNION ALL` keeps them.

    `Difference`
    ```
    π ename (Employee)  −  π ename (σ dept='IT' (Employee))
    ```
    ```sql
    SELECT ename FROM Employee
    EXCEPT
    SELECT ename FROM Employee WHERE dept = 'IT';
    ```
    - MySQL has no `EXCEPT` or `INTERSECT`; `NOT IN` or `LEFT JOIN ... IS NULL` is used instead.

    `Aggregation`
    ```
    dept G AVG(salary) (Employee)
    ```
    ```sql
    SELECT dept, AVG(salary) FROM Employee GROUP BY dept;
    ```
    - General method: read the expression from the innermost operator outwards. Selections become WHERE conditions, projections become the SELECT list, joins become JOIN clauses, and aggregation becomes GROUP BY. <!-- verify -->

39. **Write a SQL query to find same salary but job not same?** *[BIWTA; Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)]*

Answer: The requirement is pairs of employees who earn the `same salary` but hold `different jobs`. A self join is the natural tool.

    Query — list the matching pairs
    ```sql
    SELECT  e1.emp_name AS employee_1, e1.job AS job_1,
            e2.emp_name AS employee_2, e2.job AS job_2,
            e1.salary
    FROM    Employee e1
    JOIN    Employee e2
            ON  e1.salary = e2.salary       -- same salary
            AND e1.job   <> e2.job          -- different job
            AND e1.emp_id <  e2.emp_id;     -- each pair listed once
    ```
    - `e1.emp_id < e2.emp_id` is the important detail. Without it the join would return each pair twice, once in each order, and would also let a row match itself.

    Sample data and output
    ```
    Employee
    +--------+----------+-----------+--------+
    | emp_id | emp_name | job       | salary |
    +--------+----------+-----------+--------+
    |   1    | Karim    | Developer | 50000  |
    |   2    | Rahim    | Analyst   | 50000  |
    |   3    | Sumi     | Developer | 50000  |
    |   4    | Nabil    | Manager   | 70000  |
    |   5    | Jamil    | Analyst   | 70000  |
    +--------+----------+-----------+--------+

    Result
    +------------+-----------+------------+-----------+--------+
    | employee_1 | job_1     | employee_2 | job_2     | salary |
    +------------+-----------+------------+-----------+--------+
    | Karim      | Developer | Rahim      | Analyst   | 50000  |
    | Rahim      | Analyst   | Sumi       | Developer | 50000  |
    | Nabil      | Manager   | Jamil      | Analyst   | 70000  |
    +------------+-----------+------------+-----------+--------+
    ```
    - Karim and Sumi do not appear together, because they share both the salary and the job.

    Just the employees, not the pairs
    ```sql
    SELECT DISTINCT e1.emp_name, e1.job, e1.salary
    FROM   Employee e1
    JOIN   Employee e2 ON e1.salary = e2.salary AND e1.job <> e2.job;
    ```

    Relative to one named person, say Rahim
    ```sql
    SELECT e.emp_name, e.job, e.salary
    FROM   Employee e
    WHERE  e.salary = (SELECT salary FROM Employee WHERE emp_name = 'Rahim')
      AND  e.job   <> (SELECT job    FROM Employee WHERE emp_name = 'Rahim');
    ```

    Salaries that are shared across different jobs
    ```sql
    SELECT   salary, COUNT(DISTINCT job) AS different_jobs
    FROM     Employee
    GROUP BY salary
    HAVING   COUNT(DISTINCT job) > 1;
    ```
    - A neat alternative: it finds the salary levels at which more than one distinct job exists, without listing the individual pairs.

40. **(c) In a SQL query, while performing string matching when do we use operator and when we use LIKE operator? Give examples.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 803 (ET: N/A)]*

Answer:

    The `=` operator
    - Used for an `exact` match of the whole value. The comparison succeeds only if the two strings are identical.
    ```sql
    SELECT * FROM Employee WHERE emp_name = 'Karim';
    ```
    - Matches `Karim` only. It does not match `Karim Ahmed`, `karim` in a case-sensitive collation, or `Karima`.
    - It is faster than LIKE, and it can use an index directly.

    The `LIKE` operator
    - Used for `pattern` matching, when only part of the value is known, with two wildcards:
    ```
    %   any sequence of characters, including none
    _   exactly one character
    ```
    ```sql
    SELECT * FROM Employee WHERE emp_name LIKE 'Kar%';
    ```
    - Matches `Karim`, `Karima`, `Karman` — anything beginning with Kar.

    When to use which

    | Situation | Operator | Example |
    |---|---|---|
    | The exact value is known | `=` | `WHERE city = 'Dhaka'` |
    | Only a prefix is known | `LIKE` | `WHERE name LIKE 'A%'` |
    | Only a suffix is known | `LIKE` | `WHERE email LIKE '%.gov.bd'` |
    | A substring anywhere | `LIKE` | `WHERE address LIKE '%Road%'` |
    | A specific character position | `LIKE` | `WHERE name LIKE '_a%'` (second letter a) |
    | A fixed length | `LIKE` | `WHERE code LIKE '____'` (exactly 4 characters) |
    | Comparing numbers or dates | `=` | `WHERE salary = 50000` |

    Worked examples
    ```sql
    -- exact
    SELECT * FROM Employee WHERE designation = 'Manager';

    -- names starting with S
    SELECT * FROM Employee WHERE emp_name LIKE 'S%';

    -- names ending with 'im'
    SELECT * FROM Employee WHERE emp_name LIKE '%im';

    -- names containing 'ah' anywhere
    SELECT * FROM Employee WHERE emp_name LIKE '%ah%';

    -- second letter is 'a'
    SELECT * FROM Employee WHERE emp_name LIKE '_a%';

    -- exactly five characters long
    SELECT * FROM Employee WHERE emp_name LIKE '_____';

    -- does NOT match the pattern
    SELECT * FROM Employee WHERE emp_name NOT LIKE 'A%';
    ```

    Points worth remembering
    - `LIKE 'Karim'` with no wildcard behaves exactly like `= 'Karim'`, so the wildcards are what give LIKE its purpose.
    - `Performance`: a leading wildcard, as in `LIKE '%im'`, prevents the use of an index and forces a full table scan. `LIKE 'Kar%'` can still use an index, because the prefix is fixed. For frequent substring searches a full-text index is the right tool.
    - To search for a literal `%` or `_`, escape it: `WHERE code LIKE '50\%%' ESCAPE '\'`.
    - Case sensitivity depends on the column's collation, not on the operator. MySQL's default collation is case-insensitive for both `=` and `LIKE`; PostgreSQL is case-sensitive and offers `ILIKE` for a case-insensitive match.

41. **Write SQL command from the following tables. Employee (ename, street, city) Works (ename, cname, salary, joindate) Company (cname, city) Manages (ename, mname) (a) Find name, street, city who work for First Corporation Bank and earn more than 30000 (b) Find name of all employees, who live in the same city and company for which they work. (c) Give all employees of First Century Bank 10 percent salary raise (d) Find the company with payroll less than 100000.** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 835-836 (ET: N/A)]*

Answer:

    Schema
    ```
    Employee (ename, street, city)
    Works    (ename, cname, salary, joindate)
    Company  (cname, city)
    Manages  (ename, mname)
    ```

    (a) Name, street and city of those who work for First Corporation Bank and earn more than 30000
    ```sql
    SELECT  e.ename, e.street, e.city
    FROM    Employee e
    JOIN    Works    w ON e.ename = w.ename
    WHERE   w.cname  = 'First Corporation Bank'
      AND   w.salary > 30000;
    ```
    - `Employee` holds the address, `Works` holds the company and the salary, so both are needed.

    (b) Employees who live in the same city as the company they work for
    ```sql
    SELECT  e.ename
    FROM    Employee e
    JOIN    Works    w ON e.ename = w.ename
    JOIN    Company  c ON w.cname = c.cname
    WHERE   e.city = c.city;
    ```
    - Three tables are required: the employee's city comes from `Employee`, the company's city from `Company`, and `Works` is the link between them.
    - The classic textbook version of this question also requires the street to match; here only the city is asked for.

    (c) Give all employees of First Century Bank a 10 percent salary raise
    ```sql
    UPDATE  Works
    SET     salary = salary * 1.10
    WHERE   cname = 'First Century Bank';
    ```
    - The salary lives in `Works`, so that is the table updated.
    - The `WHERE` clause is essential — without it every employee of every company would receive the raise.
    - `salary * 1.10` adds 10 percent; `salary + salary * 0.10` is equivalent but longer.

    (d) Companies with a payroll of less than 100000
    ```sql
    SELECT   cname, SUM(salary) AS payroll
    FROM     Works
    GROUP BY cname
    HAVING   SUM(salary) < 100000;
    ```
    - Payroll is the total of all salaries paid by a company, so the rows are grouped by company and summed.
    - The condition tests an aggregate and must therefore be in `HAVING`, not `WHERE`.

    Other standard queries on this well-known schema
    ```sql
    -- the company with the largest payroll
    SELECT cname, SUM(salary) AS payroll FROM Works
    GROUP  BY cname ORDER BY payroll DESC LIMIT 1;

    -- employees who earn more than every employee of Small Bank
    SELECT ename FROM Works
    WHERE  salary > ALL (SELECT salary FROM Works WHERE cname = 'Small Bank');

    -- employees who do NOT work for First Bank
    SELECT ename FROM Employee
    WHERE  ename NOT IN (SELECT ename FROM Works WHERE cname = 'First Bank');

    -- each manager and how many people report to them
    SELECT mname, COUNT(*) AS reports FROM Manages GROUP BY mname;

    -- employees earning more than their manager
    SELECT w1.ename FROM Manages m
    JOIN   Works w1 ON m.ename = w1.ename
    JOIN   Works w2 ON m.mname = w2.ename
    WHERE  w1.salary > w2.salary;
    ```

42. **DB schema: book (book_id, book_title, book_type, publication_name) author (book_name, author_name) publicher (publication_name, publication_address, est_year) copies (book_id, branch_name, no_of-copies) [database query লিখতে আসছিল]** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 857 (ET: N/A)]*

Answer: The specific query was not printed, so the standard queries on this library schema are given.

    Schema (with the obvious typographical corrections)
    ```
    book      (book_id, book_title, book_type, publication_name)
    author    (book_id, author_name)              -- book_name in the question is clearly book_id
    publisher (publication_name, publication_address, est_year)
    copies    (book_id, branch_name, no_of_copies)
    ```

    Basic retrieval
    ```sql
    -- all books of a given type
    SELECT book_title FROM book WHERE book_type = 'Science';

    -- books with their authors
    SELECT b.book_title, a.author_name
    FROM   book b JOIN author a ON b.book_id = a.book_id;

    -- books with their publisher's address
    SELECT b.book_title, p.publication_name, p.publication_address
    FROM   book b JOIN publisher p ON b.publication_name = p.publication_name;
    ```

    Aggregation
    ```sql
    -- total copies of each book across all branches
    SELECT   b.book_title, SUM(c.no_of_copies) AS total_copies
    FROM     book b JOIN copies c ON b.book_id = c.book_id
    GROUP BY b.book_id, b.book_title;

    -- number of books each publisher has published
    SELECT   publication_name, COUNT(*) AS titles
    FROM     book
    GROUP BY publication_name
    ORDER BY titles DESC;

    -- branches holding more than 100 books in total
    SELECT   branch_name, SUM(no_of_copies) AS total
    FROM     copies
    GROUP BY branch_name
    HAVING   SUM(no_of_copies) > 100;
    ```

    Multi-table joins
    ```sql
    -- full detail of every book
    SELECT b.book_title, b.book_type, a.author_name,
           p.publication_name, p.publication_address, c.branch_name, c.no_of_copies
    FROM   book b
    JOIN   author    a ON b.book_id = a.book_id
    JOIN   publisher p ON b.publication_name = p.publication_name
    JOIN   copies    c ON b.book_id = c.book_id;

    -- books available at the 'Dhaka' branch
    SELECT b.book_title, c.no_of_copies
    FROM   book b JOIN copies c ON b.book_id = c.book_id
    WHERE  c.branch_name = 'Dhaka' AND c.no_of_copies > 0;
    ```

    Subqueries and outer joins
    ```sql
    -- books written by more than one author
    SELECT b.book_title FROM book b
    WHERE  (SELECT COUNT(*) FROM author a WHERE a.book_id = b.book_id) > 1;

    -- books published by houses established before 1990
    SELECT b.book_title FROM book b
    WHERE  b.publication_name IN (SELECT publication_name FROM publisher WHERE est_year < 1990);

    -- books not held at any branch
    SELECT b.book_title FROM book b
    LEFT JOIN copies c ON b.book_id = c.book_id
    WHERE  c.book_id IS NULL;

    -- the book with the most copies overall
    SELECT b.book_title, SUM(c.no_of_copies) AS total
    FROM   book b JOIN copies c ON b.book_id = c.book_id
    GROUP  BY b.book_id, b.book_title
    ORDER  BY total DESC LIMIT 1;
    ```

    Modification
    ```sql
    INSERT INTO book VALUES (101, 'Database Systems', 'Computer', 'Pearson');
    UPDATE copies SET no_of_copies = no_of_copies + 5
    WHERE  book_id = 101 AND branch_name = 'Dhaka';
    DELETE FROM copies WHERE no_of_copies = 0;
    ```
    - Design note: storing `publication_name` as the foreign key in `book` works but is fragile — a surrogate `publisher_id` would be better, since a publisher's name can change. <!-- verify -->

43. **Given Table: Project (Project_id, Project_name, Manager_name) Location (location_id, Location_name, project_id) Employee (Employee_id, Employee_Name, Location_id, Joning date, Salary) Write a query to show project_name, Location_name, Total_salary of each projects employee who joined before ‘January 2021’.** *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 compact it 868 (ET: BUET)]*

Answer:

    Schema
    ```
    Project  (Project_id, Project_name, Manager_name)
    Location (location_id, Location_name, project_id)
    Employee (Employee_id, Employee_Name, Location_id, Joining_date, Salary)
    ```
    - The chain of relationships is `Project -> Location -> Employee`, so both joins are needed to link an employee to a project.

    Query
    ```sql
    SELECT   p.Project_name,
             l.Location_name,
             SUM(e.Salary) AS Total_Salary
    FROM     Project  p
    JOIN     Location l ON p.Project_id  = l.project_id
    JOIN     Employee e ON l.location_id = e.Location_id
    WHERE    e.Joining_date < '2021-01-01'
    GROUP BY p.Project_id, p.Project_name, l.location_id, l.Location_name;
    ```

    How it works
    - The two joins connect each employee to their location and each location to its project.
    - `WHERE e.Joining_date < '2021-01-01'` keeps only employees who joined `before` January 2021. This filter must be in `WHERE`, because it applies to individual employees before any grouping.
    - `GROUP BY` on the project and location produces one total per project–location pair, and `SUM(e.Salary)` adds up the salaries within each.
    - Grouping by the id columns as well as the names is safer, in case two projects or locations share a name.

    Sample output
    ```
    +--------------+---------------+--------------+
    | Project_name | Location_name | Total_Salary |
    +--------------+---------------+--------------+
    | Metro Rail   | Dhaka         |    450000    |
    | Metro Rail   | Gazipur       |    280000    |
    | Power Grid   | Chattogram    |    320000    |
    +--------------+---------------+--------------+
    ```

    If the total is wanted per `project` only, not per location
    ```sql
    SELECT   p.Project_name, SUM(e.Salary) AS Total_Salary
    FROM     Project  p
    JOIN     Location l ON p.Project_id  = l.project_id
    JOIN     Employee e ON l.location_id = e.Location_id
    WHERE    e.Joining_date < '2021-01-01'
    GROUP BY p.Project_id, p.Project_name;
    ```

    To include projects and locations with no qualifying employees
    ```sql
    SELECT   p.Project_name, l.Location_name,
             COALESCE(SUM(e.Salary), 0) AS Total_Salary
    FROM     Project  p
    JOIN     Location l ON p.Project_id  = l.project_id
    LEFT JOIN Employee e ON l.location_id = e.Location_id
                        AND e.Joining_date < '2021-01-01'
    GROUP BY p.Project_id, p.Project_name, l.location_id, l.Location_name;
    ```
    - Note that the date condition moves into the `ON` clause. Leaving it in `WHERE` would eliminate the NULL rows produced by the outer join and turn it back into an inner join — the single most common mistake with outer joins.

44. **(i) SQL Query for finding Dept names for departments Find out the employees whose salaries are greater than the salaries of their managers.** *[NESCO Assistant Manager (ICT) 2021 compact it 907 (ET: BUET)]*

Answer: Employees and their managers are both rows of the same table, linked by `manager_id`, so a `self join` is required.

    Query — employees earning more than their manager
    ```sql
    SELECT  e.emp_id,
            e.emp_name       AS employee,
            e.salary         AS employee_salary,
            m.emp_name       AS manager,
            m.salary         AS manager_salary,
            d.dept_name
    FROM    Employee   e
    JOIN    Employee   m ON e.manager_id = m.emp_id
    JOIN    Department d ON e.dept_id    = d.dept_id
    WHERE   e.salary > m.salary;
    ```

    How the self join works
    - The same table appears twice with two different aliases: `e` for the employee and `m` for the manager.
    - `e.manager_id = m.emp_id` is the join condition that pairs each employee with their own manager.
    - `WHERE e.salary > m.salary` then keeps only the pairs where the subordinate earns more.
    - Employees with a NULL `manager_id` — the top of the hierarchy — are excluded automatically by the inner join, which is correct here since they have no manager to compare against.

    Sample data and result
    ```
    Employee
    +--------+----------+--------+------------+---------+
    | emp_id | emp_name | salary | manager_id | dept_id |
    +--------+----------+--------+------------+---------+
    |  101   | Karim    | 90000  |    NULL    |   10    |
    |  102   | Rahim    | 95000  |    101     |   10    |   <- earns more than Karim  ✓
    |  103   | Sumi     | 60000  |    101     |   20    |
    |  104   | Nabil    | 70000  |    102     |   10    |
    +--------+----------+--------+------------+---------+

    Result
    +--------+----------+-----------------+---------+----------------+
    | emp_id | employee | employee_salary | manager | manager_salary |
    +--------+----------+-----------------+---------+----------------+
    |  102   | Rahim    |     95000       | Karim   |     90000      |
    +--------+----------+-----------------+---------+----------------+
    ```

    Just the department names, as the first part of the question asks
    ```sql
    SELECT DISTINCT d.dept_name
    FROM   Employee   e
    JOIN   Employee   m ON e.manager_id = m.emp_id
    JOIN   Department d ON e.dept_id    = d.dept_id
    WHERE  e.salary > m.salary;
    ```

    Correlated-subquery alternative
    ```sql
    SELECT e.emp_name, e.salary
    FROM   Employee e
    WHERE  e.salary > (SELECT m.salary FROM Employee m WHERE m.emp_id = e.manager_id);
    ```
    - Equivalent in result but usually slower, since the subquery is evaluated once per row.

    Related self-join queries
    ```sql
    -- every employee with their manager's name, including those with no manager
    SELECT e.emp_name, COALESCE(m.emp_name, 'No Manager') AS manager
    FROM   Employee e LEFT JOIN Employee m ON e.manager_id = m.emp_id;

    -- how many people report to each manager
    SELECT m.emp_name, COUNT(*) AS reports
    FROM   Employee e JOIN Employee m ON e.manager_id = m.emp_id
    GROUP  BY m.emp_id, m.emp_name;

    -- employees who manage nobody
    SELECT e.emp_name FROM Employee e
    WHERE  e.emp_id NOT IN (SELECT manager_id FROM Employee WHERE manager_id IS NOT NULL);
    ```

45. **Two SQL query from given table (date and join related).** *[Sonali Bank Ltd. Officer IT 2021 compact it 910 (ET: N/A)]*

Answer: The tables were not printed, so the two categories the question names — `date-related` and `join-related` queries — are covered with worked examples, using
    ```
    Employee   (emp_id, emp_name, salary, dept_id, hire_date, manager_id)
    Department (dept_id, dept_name)
    ```

    Date-related queries
    ```sql
    -- employees hired in a given year
    SELECT emp_name, hire_date FROM Employee
    WHERE  hire_date >= '2023-01-01' AND hire_date < '2024-01-01';

    -- employees hired between two dates (BETWEEN is inclusive)
    SELECT * FROM Employee WHERE hire_date BETWEEN '2020-01-01' AND '2022-12-31';

    -- years of service
    SELECT emp_name,
           TIMESTAMPDIFF(YEAR, hire_date, CURDATE()) AS years_of_service
    FROM   Employee;

    -- employees with more than 10 years of service
    SELECT emp_name FROM Employee
    WHERE  hire_date < DATE_SUB(CURDATE(), INTERVAL 10 YEAR);

    -- hires per year
    SELECT   YEAR(hire_date) AS yr, COUNT(*) AS hires
    FROM     Employee
    GROUP BY YEAR(hire_date)
    ORDER BY yr;

    -- employees whose work anniversary falls this month
    SELECT emp_name FROM Employee WHERE MONTH(hire_date) = MONTH(CURDATE());

    -- formatting a date for display
    SELECT emp_name, DATE_FORMAT(hire_date, '%d-%m-%Y') AS joined FROM Employee;
    ```

    An important performance point
    - `WHERE YEAR(hire_date) = 2023` works, but wrapping the column in a function prevents an index on `hire_date` from being used, forcing a full table scan.
    - The range form `hire_date >= '2023-01-01' AND hire_date < '2024-01-01'` returns the same rows and `can` use the index. This is the preferred style.

    Join-related queries
    ```sql
    -- inner join: employees with their department
    SELECT e.emp_name, d.dept_name
    FROM   Employee e JOIN Department d ON e.dept_id = d.dept_id;

    -- left join: keep employees with no department
    SELECT e.emp_name, COALESCE(d.dept_name, 'Unassigned') AS dept
    FROM   Employee e LEFT JOIN Department d ON e.dept_id = d.dept_id;

    -- departments with no employees
    SELECT d.dept_name FROM Department d
    LEFT JOIN Employee e ON d.dept_id = e.dept_id
    WHERE  e.emp_id IS NULL;

    -- self join: employee and manager
    SELECT e.emp_name AS employee, m.emp_name AS manager
    FROM   Employee e LEFT JOIN Employee m ON e.manager_id = m.emp_id;

    -- join with aggregation
    SELECT   d.dept_name, COUNT(*) AS staff, AVG(e.salary) AS avg_salary
    FROM     Employee e JOIN Department d ON e.dept_id = d.dept_id
    GROUP BY d.dept_id, d.dept_name;

    -- join combined with a date filter
    SELECT   d.dept_name, COUNT(*) AS recent_hires
    FROM     Employee e JOIN Department d ON e.dept_id = d.dept_id
    WHERE    e.hire_date >= '2023-01-01'
    GROUP BY d.dept_id, d.dept_name;
    ```

    Date function equivalents across systems

    | Task | MySQL | Oracle | SQL Server | PostgreSQL |
    |---|---|---|---|---|
    | Today | `CURDATE()` | `SYSDATE` | `GETDATE()` | `CURRENT_DATE` |
    | Extract year | `YEAR(d)` | `EXTRACT(YEAR FROM d)` | `YEAR(d)` | `EXTRACT(YEAR FROM d)` |
    | Difference | `DATEDIFF(a,b)` | `a - b` | `DATEDIFF(day,b,a)` | `a - b` |
    | Add an interval | `DATE_ADD(d, INTERVAL 1 YEAR)` | `ADD_MONTHS(d,12)` | `DATEADD(year,1,d)` | `d + INTERVAL '1 year'` | <!-- verify -->

46. **emp [e_id, e_name, dept_id, salary, DOB], dept [dept_id, city, dept_name]; প্রত্যেকটি Department এর নাম এবং ঐ Department এর employee দের গড় Salary দেখার SQL Query লিখ।** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 911 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.)

    Schema
    ```
    emp  (e_id, e_name, dept_id, salary, DOB)
    dept (dept_id, city, dept_name)
    ```

    Query
    ```sql
    SELECT   d.dept_name,
             AVG(e.salary) AS average_salary
    FROM     dept d
    JOIN     emp  e ON d.dept_id = e.dept_id
    GROUP BY d.dept_id, d.dept_name;
    ```

    Explanation
    - The two tables are joined on `dept_id`, the foreign key that links an employee to a department.
    - `GROUP BY` on the department produces exactly one output row per department.
    - `AVG(e.salary)` averages the salaries within each group.
    - Grouping by `d.dept_id` as well as the name protects against two departments sharing a name.

    Sample data and output
    ```
    dept                          emp
    +---------+-----------+       +------+--------+---------+--------+
    | dept_id | dept_name |       | e_id | e_name | dept_id | salary |
    +---------+-----------+       +------+--------+---------+--------+
    |   10    | IT        |       |  1   | Karim  |   10    | 50000  |
    |   20    | HR        |       |  2   | Rahim  |   10    | 60000  |
    |   30    | Accounts  |       |  3   | Sumi   |   20    | 40000  |
    +---------+-----------+       |  4   | Nabil  |   20    | 44000  |
                                  +------+--------+---------+--------+

    Result
    +-----------+----------------+
    | dept_name | average_salary |
    +-----------+----------------+
    | IT        |     55000      |
    | HR        |     42000      |
    +-----------+----------------+
    ```
    - `Accounts` does not appear, because an inner join drops departments that have no employees.

    To show every department, including empty ones
    ```sql
    SELECT   d.dept_name,
             COALESCE(AVG(e.salary), 0) AS average_salary
    FROM     dept d
    LEFT JOIN emp e ON d.dept_id = e.dept_id
    GROUP BY d.dept_id, d.dept_name;
    ```
    - `Accounts` now appears with 0 (or with NULL if `COALESCE` is omitted).

    Refinements
    ```sql
    -- rounded and sorted, highest average first
    SELECT   d.dept_name, ROUND(AVG(e.salary), 2) AS average_salary
    FROM     dept d JOIN emp e ON d.dept_id = e.dept_id
    GROUP BY d.dept_id, d.dept_name
    ORDER BY average_salary DESC;

    -- with the staff count and the city as well
    SELECT   d.dept_name, d.city, COUNT(*) AS staff, AVG(e.salary) AS average_salary
    FROM     dept d JOIN emp e ON d.dept_id = e.dept_id
    GROUP BY d.dept_id, d.dept_name, d.city;

    -- only departments averaging above 45000
    SELECT   d.dept_name, AVG(e.salary) AS average_salary
    FROM     dept d JOIN emp e ON d.dept_id = e.dept_id
    GROUP BY d.dept_id, d.dept_name
    HAVING   AVG(e.salary) > 45000;
    ```

47. **Below tables are given, Employee (employee_id, name, salary, department) Leave (employee_id, date, reason, no_leaves) Holiday (Date, description) (i) Write mapping cardinality between 'Employee' and 'Holiday' table. (ii) Write query to show all employee's leave count. (iii) Write query to show employees who are in 'HR' department and have taken at least 5 leaves.** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 928 (ET: CTI)]*

Answer:

    Schema
    ```
    Employee (employee_id, name, salary, department)
    Leave    (employee_id, date, reason, no_leaves)
    Holiday  (Date, description)
    ```

    (i) Mapping cardinality between Employee and Holiday
    - The cardinality is `many-to-many (M:N)` — but only in a conceptual sense, and in the schema as given there is in fact `no relationship at all`.
    - Reasoning: a holiday applies to every employee, and every employee observes every holiday, which conceptually is M:N. However, the two tables share no attribute — `Holiday` has only `Date` and `description`, and `Employee` has no date column — so no join is possible and no foreign key exists between them.
    - The only indirect connection is through `Leave.date`, which could coincide with `Holiday.Date`. If that is the intended link, the relationship is:
    ```
    Employee (1) ----< Leave >---- (M) Holiday
    ```
    - That is, `Leave` is the associative entity implementing an M:N relationship between employees and dates.

    (ii) Leave count for every employee
    ```sql
    SELECT   e.employee_id,
             e.name,
             COALESCE(SUM(l.no_leaves), 0) AS total_leaves
    FROM     Employee e
    LEFT JOIN Leave  l ON e.employee_id = l.employee_id
    GROUP BY e.employee_id, e.name;
    ```
    - `LEFT JOIN` is important so that employees who have taken no leave still appear, and `COALESCE(..., 0)` shows 0 rather than NULL for them.
    - `SUM(l.no_leaves)` totals the days; if the question means the number of leave `applications` rather than days, use `COUNT(l.employee_id)` instead.

    Sample output
    ```
    +-------------+-------+--------------+
    | employee_id | name  | total_leaves |
    +-------------+-------+--------------+
    |     101     | Karim |      12      |
    |     102     | Rahim |       5      |
    |     103     | Sumi  |       0      |
    +-------------+-------+--------------+
    ```

    (iii) HR employees who have taken at least 5 leaves
    ```sql
    SELECT   e.employee_id,
             e.name,
             SUM(l.no_leaves) AS total_leaves
    FROM     Employee e
    JOIN     Leave    l ON e.employee_id = l.employee_id
    WHERE    e.department = 'HR'
    GROUP BY e.employee_id, e.name
    HAVING   SUM(l.no_leaves) >= 5;
    ```
    - `WHERE e.department = 'HR'` filters `rows` before grouping — it applies to each employee individually.
    - `HAVING SUM(l.no_leaves) >= 5` filters `groups` after aggregation — it applies to the total. The two clauses do different jobs, and this query shows both in the same statement, which is exactly what examiners look for.

    Sample output
    ```
    +-------------+-------+--------------+
    | employee_id | name  | total_leaves |
    +-------------+-------+--------------+
    |     101     | Karim |      12      |
    |     105     | Nabil |       7      |
    +-------------+-------+--------------+
    ```

48. **Find the Query for the Instructor table a. Find the average salary of instructors in each department. b. Find the names and average salaries of all departments whose average salary is greater than 42000. c. Find names of instructors with salary greater than that of some (at least one) instructor in the CSE department.** *[NRCC Assistant Programmer 2021 compact it 930 (ET: N/A)]*

Answer:

    Assumed schema
    ```
    Instructor (id, name, dept_name, salary)
    ```

    (a) Average salary of instructors in each department
    ```sql
    SELECT   dept_name,
             AVG(salary) AS average_salary
    FROM     Instructor
    GROUP BY dept_name;
    ```
    - `GROUP BY dept_name` produces one row per department, and `AVG(salary)` averages within each group.

    (b) Departments whose average salary is greater than 42000
    ```sql
    SELECT   dept_name,
             AVG(salary) AS average_salary
    FROM     Instructor
    GROUP BY dept_name
    HAVING   AVG(salary) > 42000;
    ```
    - The condition tests an aggregate, so it belongs in `HAVING`, not `WHERE`. Writing `WHERE AVG(salary) > 42000` is a syntax error, because WHERE is evaluated before grouping takes place.

    Sample output
    ```
    Department averages: Physics 91000, CSE 77333, History 61000, Finance 85000, Biology 72000

    +-----------+----------------+
    | dept_name | average_salary |
    +-----------+----------------+
    | Physics   |     91000      |
    | CSE       |     77333      |
    | History   |     61000      |
    | Finance   |     85000      |
    | Biology   |     72000      |
    +-----------+----------------+
    ```

    (c) Instructors earning more than `some` (at least one) instructor in the CSE department
    ```sql
    SELECT  name, salary
    FROM    Instructor
    WHERE   salary > SOME (SELECT salary FROM Instructor WHERE dept_name = 'CSE');
    ```
    - `> SOME` (equivalently `> ANY`) is true when the value exceeds `at least one` member of the set. It is therefore equivalent to being greater than the `minimum` of that set.

    Equivalent forms
    ```sql
    SELECT name, salary FROM Instructor
    WHERE  salary > ANY (SELECT salary FROM Instructor WHERE dept_name = 'CSE');

    SELECT name, salary FROM Instructor
    WHERE  salary > (SELECT MIN(salary) FROM Instructor WHERE dept_name = 'CSE');
    ```

    The contrast with ALL — the distinction being examined
    ```sql
    -- more than SOME/ANY  =  more than the MINIMUM (at least one)
    WHERE salary > SOME (SELECT salary FROM Instructor WHERE dept_name = 'CSE')

    -- more than ALL       =  more than the MAXIMUM (every one)
    WHERE salary > ALL  (SELECT salary FROM Instructor WHERE dept_name = 'CSE')
    ```

    | Operator | Meaning | Equivalent |
    |---|---|---|
    | `> SOME` / `> ANY` | Greater than at least one | `> MIN(...)` |
    | `> ALL` | Greater than every one | `> MAX(...)` |
    | `< SOME` / `< ANY` | Less than at least one | `< MAX(...)` |
    | `< ALL` | Less than every one | `< MIN(...)` |
    | `= ANY` | Equal to at least one | `IN (...)` |
    | `<> ALL` | Not equal to any | `NOT IN (...)` |

49. **Consider the following relational database schema consisting of the four relation schemas: passenger (pid, ppname, pgender, pcity) agency (aid, aname, acity) flight (fid, fdate, time, src, dest) booking (pid, aid, fid, fdate) a) Get the complete details of all flights to New Delhi b) Get the details about all flights from Chennai to New Delhi.** *[SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)]*

Answer:

    Schema
    ```
    passenger (pid, ppname, pgender, pcity)
    agency    (aid, aname, acity)
    flight    (fid, fdate, time, src, dest)
    booking   (pid, aid, fid, fdate)
    ```

    (a) Complete details of all flights to New Delhi
    ```sql
    SELECT  *
    FROM    flight
    WHERE   dest = 'New Delhi';
    ```
    - Only the `flight` relation is needed — the destination is an attribute of the flight itself, so no join is required.
    - `SELECT *` is correct because the question asks for "complete details".

    Sample output
    ```
    +-----+------------+-------+-----------+-----------+
    | fid | fdate      | time  | src       | dest      |
    +-----+------------+-------+-----------+-----------+
    | F01 | 2025-06-10 | 09:30 | Chennai   | New Delhi |
    | F05 | 2025-06-10 | 14:00 | Mumbai    | New Delhi |
    | F09 | 2025-06-11 | 18:45 | Chennai   | New Delhi |
    +-----+------------+-------+-----------+-----------+
    ```

    (b) Details of all flights from Chennai to New Delhi
    ```sql
    SELECT  *
    FROM    flight
    WHERE   src  = 'Chennai'
      AND   dest = 'New Delhi';
    ```
    - Both conditions must hold, so they are joined with `AND`. Using `OR` would return every flight leaving Chennai plus every flight arriving in New Delhi — a common slip.

    Sample output
    ```
    +-----+------------+-------+---------+-----------+
    | fid | fdate      | time  | src     | dest      |
    +-----+------------+-------+---------+-----------+
    | F01 | 2025-06-10 | 09:30 | Chennai | New Delhi |
    | F09 | 2025-06-11 | 18:45 | Chennai | New Delhi |
    +-----+------------+-------+---------+-----------+
    ```

    Other standard queries on this well-known schema
    ```sql
    -- passengers who booked a flight to New Delhi
    SELECT DISTINCT p.ppname
    FROM   passenger p
    JOIN   booking   b ON p.pid = b.pid
    JOIN   flight    f ON b.fid = f.fid
    WHERE  f.dest = 'New Delhi';

    -- number of bookings handled by each agency
    SELECT   a.aname, COUNT(*) AS bookings
    FROM     agency  a JOIN booking b ON a.aid = b.aid
    GROUP BY a.aid, a.aname;

    -- agencies located in the same city as the passenger they booked for
    SELECT DISTINCT a.aname
    FROM   agency a JOIN booking b ON a.aid = b.aid
    JOIN   passenger p ON b.pid = p.pid
    WHERE  a.acity = p.pcity;

    -- passengers who have never made a booking
    SELECT p.ppname FROM passenger p
    LEFT JOIN booking b ON p.pid = b.pid
    WHERE  b.pid IS NULL;

    -- the busiest route
    SELECT   src, dest, COUNT(*) AS flights
    FROM     flight
    GROUP BY src, dest
    ORDER BY flights DESC LIMIT 1;
    ```

50. **৫. সম্পূর্ণ টেবিলের ডেটা প্রদর্শন এর জন্য কোনটি ব্যবহার করা হয়?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) To display all the data of a complete table, the statement used is:

    ```sql
    SELECT * FROM table_name;
    ```

    - The `asterisk (*)` is the wildcard meaning "all columns", and omitting the `WHERE` clause means "all rows". Together they return the entire table.

    Example
    ```sql
    SELECT * FROM Student;
    ```
    ```
    +-----------+-------------+-----+------------+
    | StudentID | StudentName | Age | Department |
    +-----------+-------------+-----+------------+
    |     1     | Alice       | 20  | CSE        |
    |     2     | Bob         | 22  | EEE        |
    |     3     | Charlie     | 21  | CSE        |
    +-----------+-------------+-----+------------+
    ```

    Related statements often confused with it

    | Statement | What it shows |
    |---|---|
    | `SELECT * FROM table_name;` | `All the data` in the table |
    | `DESCRIBE table_name;` or `DESC table_name;` | The `structure` — column names, data types, keys — not the data |
    | `SHOW TABLES;` | The list of tables in the current database |
    | `SHOW DATABASES;` | The list of databases |
    | `SELECT COUNT(*) FROM table_name;` | How many rows the table holds |

    Useful refinements
    ```sql
    -- chosen columns only
    SELECT StudentName, Age FROM Student;

    -- sorted
    SELECT * FROM Student ORDER BY Age DESC;

    -- first 10 rows only
    SELECT * FROM Student LIMIT 10;

    -- distinct values of one column
    SELECT DISTINCT Department FROM Student;
    ```

    A practical caution
    - `SELECT *` is convenient in an exam but is discouraged in production code. It returns columns the application may not need, breaks if the table's column order changes, and prevents the database from using a covering index. Naming the required columns explicitly is the better habit.

51. **Write a SQL query to find those employees who report that manager whose first name is ‘abc’. Return first name, last name, employee ID and salary.** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 947 (ET: BUET)]*

Answer: The employee and the manager are both rows of the same table, so a `self join` is required.

    Query
    ```sql
    SELECT  e.first_name,
            e.last_name,
            e.employee_id,
            e.salary
    FROM    employees e
    JOIN    employees m ON e.manager_id = m.employee_id
    WHERE   m.first_name = 'abc';
    ```

    How it works
    - The table appears twice: alias `e` is the reporting employee and alias `m` is the manager.
    - `e.manager_id = m.employee_id` is the join condition linking each employee to their own manager.
    - `WHERE m.first_name = 'abc'` restricts the result to the subordinates of that particular manager.

    Sample data and result
    ```
    employees
    +-------------+------------+-----------+--------+------------+
    | employee_id | first_name | last_name | salary | manager_id |
    +-------------+------------+-----------+--------+------------+
    |     100     | abc        | Rahman    | 90000  |    NULL    |
    |     101     | Karim      | Ahmed     | 60000  |    100     |
    |     102     | Rahim      | Uddin     | 55000  |    100     |
    |     103     | Sumi       | Akter     | 50000  |    102     |
    +-------------+------------+-----------+--------+------------+

    Result
    +------------+-----------+-------------+--------+
    | first_name | last_name | employee_id | salary |
    +------------+-----------+-------------+--------+
    | Karim      | Ahmed     |     101     | 60000  |
    | Rahim      | Uddin     |     102     | 55000  |
    +------------+-----------+-------------+--------+
    ```
    - Sumi reports to Rahim, not to abc, so she is excluded. This is a direct-reports query, not a whole-hierarchy query.

    Subquery alternative
    ```sql
    SELECT first_name, last_name, employee_id, salary
    FROM   employees
    WHERE  manager_id = (SELECT employee_id FROM employees WHERE first_name = 'abc');
    ```
    - Simpler to read, but it fails with an error if more than one manager is named 'abc'. Using `IN` instead of `=` handles that:
    ```sql
    WHERE manager_id IN (SELECT employee_id FROM employees WHERE first_name = 'abc');
    ```

    If the whole reporting chain is wanted, not just direct reports
    ```sql
    WITH RECURSIVE subordinates AS (
        SELECT employee_id, first_name, last_name, salary, manager_id
        FROM   employees WHERE first_name = 'abc'
        UNION ALL
        SELECT e.employee_id, e.first_name, e.last_name, e.salary, e.manager_id
        FROM   employees e JOIN subordinates s ON e.manager_id = s.employee_id
    )
    SELECT first_name, last_name, employee_id, salary FROM subordinates
    WHERE  first_name <> 'abc';
    ```
    - A `recursive CTE` walks down the hierarchy level by level, so Sumi would also appear. This is the standard technique for organisation charts and bill-of-materials queries.

52. **Given a database schema and worker table with fully code: Now writes SQL Query from the following questions.** *[DPDC ( Technical part) JAM (ICT) 2020 compact it 975 (ET: BUET)]*

Answer: The specific schema was not printed, so a `Worker` table in the standard form used by this question is assumed, together with the queries usually set on it.

    Schema
    ```sql
    CREATE TABLE Worker (
        WORKER_ID    INT PRIMARY KEY AUTO_INCREMENT,
        FIRST_NAME   VARCHAR(25),
        LAST_NAME    VARCHAR(25),
        SALARY       INT,
        JOINING_DATE DATETIME,
        DEPARTMENT   VARCHAR(25)
    );

    INSERT INTO Worker VALUES
     (001,'Monika','Arora',100000,'2014-02-20 09:00:00','HR'),
     (002,'Niharika','Verma',80000,'2014-06-11 09:00:00','Admin'),
     (003,'Vishal','Singhal',300000,'2014-02-20 09:00:00','HR'),
     (004,'Amitabh','Singh',500000,'2014-02-20 09:00:00','Admin'),
     (005,'Vivek','Bhati',500000,'2014-06-11 09:00:00','Admin'),
     (006,'Vipul','Diwan',200000,'2014-06-11 09:00:00','Account'),
     (007,'Satish','Kumar',75000,'2014-01-20 09:00:00','Account'),
     (008,'Geetika','Chauhan',90000,'2014-04-11 09:00:00','Admin');
    ```

    Standard queries

    ```sql
    -- 1. all workers
    SELECT * FROM Worker;

    -- 2. first names in upper case
    SELECT UPPER(FIRST_NAME) AS FIRST_NAME FROM Worker;

    -- 3. distinct departments
    SELECT DISTINCT DEPARTMENT FROM Worker;

    -- 4. first three characters of each first name
    SELECT SUBSTRING(FIRST_NAME, 1, 3) FROM Worker;

    -- 5. full name in one column
    SELECT CONCAT(FIRST_NAME, ' ', LAST_NAME) AS FULL_NAME FROM Worker;

    -- 6. sorted by first name ascending, department descending
    SELECT * FROM Worker ORDER BY FIRST_NAME ASC, DEPARTMENT DESC;

    -- 7. workers in Admin
    SELECT * FROM Worker WHERE DEPARTMENT = 'Admin';

    -- 8. names containing 'a'
    SELECT * FROM Worker WHERE FIRST_NAME LIKE '%a%';

    -- 9. names ending with 'h' and exactly six characters long
    SELECT * FROM Worker WHERE FIRST_NAME LIKE '_____h';

    -- 10. salary between 100000 and 500000
    SELECT * FROM Worker WHERE SALARY BETWEEN 100000 AND 500000;

    -- 11. joined in February 2014
    SELECT * FROM Worker
    WHERE  JOINING_DATE >= '2014-02-01' AND JOINING_DATE < '2014-03-01';

    -- 12. number of workers in Admin
    SELECT COUNT(*) FROM Worker WHERE DEPARTMENT = 'Admin';

    -- 13. workers earning more than 50000, name and salary, highest first
    SELECT CONCAT(FIRST_NAME,' ',LAST_NAME) AS NAME, SALARY
    FROM   Worker WHERE SALARY > 50000 ORDER BY SALARY DESC;

    -- 14. department-wise count, largest first
    SELECT   DEPARTMENT, COUNT(*) AS WORKERS
    FROM     Worker GROUP BY DEPARTMENT ORDER BY WORKERS DESC;

    -- 15. departments with fewer than four workers
    SELECT   DEPARTMENT, COUNT(*) FROM Worker
    GROUP BY DEPARTMENT HAVING COUNT(*) < 4;

    -- 16. highest salary
    SELECT MAX(SALARY) FROM Worker;

    -- 17. second highest salary
    SELECT MAX(SALARY) FROM Worker WHERE SALARY < (SELECT MAX(SALARY) FROM Worker);

    -- 18. workers with the same salary as another worker
    SELECT * FROM Worker
    WHERE  SALARY IN (SELECT SALARY FROM Worker GROUP BY SALARY HAVING COUNT(*) > 1);

    -- 19. department with the highest total salary
    SELECT   DEPARTMENT, SUM(SALARY) AS TOTAL FROM Worker
    GROUP BY DEPARTMENT ORDER BY TOTAL DESC LIMIT 1;

    -- 20. top 5 earners
    SELECT * FROM Worker ORDER BY SALARY DESC LIMIT 5;

    -- 21. the 5th highest salary
    SELECT DISTINCT SALARY FROM Worker ORDER BY SALARY DESC LIMIT 1 OFFSET 4;

    -- 22. duplicate first names
    SELECT FIRST_NAME, COUNT(*) FROM Worker
    GROUP  BY FIRST_NAME HAVING COUNT(*) > 1;

    -- 23. give everyone in HR a 10 percent raise
    UPDATE Worker SET SALARY = SALARY * 1.10 WHERE DEPARTMENT = 'HR';
    ```
    - The rule that answers most of these: SQL evaluates `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT`. <!-- verify -->

53. **(b) SQL Query: commission greater than 10%** *[National University Assistant Programmer 2020 compact it 976 (ET: DU)]*

Answer: "Commission greater than 10 percent" depends on how the commission is stored, and both forms appear in real schemas.

    If commission is stored as a `fraction` (0.10 means 10 percent)
    ```sql
    SELECT  employee_id,
            first_name,
            last_name,
            salary,
            commission_pct
    FROM    employees
    WHERE   commission_pct > 0.10;
    ```
    - This is the Oracle HR schema convention, where `commission_pct` holds values such as 0.15 and 0.25.

    If commission is stored as a `percentage number` (10 means 10 percent)
    ```sql
    SELECT employee_id, first_name, last_name, salary, commission
    FROM   employees
    WHERE  commission > 10;
    ```

    If the commission is an `amount` and the 10 percent is of salary
    ```sql
    SELECT employee_id, first_name, last_name, salary, commission
    FROM   employees
    WHERE  commission > salary * 0.10;
    ```

    Sample output for the first form
    ```
    employees
    +-------------+------------+--------+----------------+
    | employee_id | first_name | salary | commission_pct |
    +-------------+------------+--------+----------------+
    |    101      | Karim      | 60000  |     0.05       |
    |    102      | Rahim      | 55000  |     0.15       |
    |    103      | Sumi       | 70000  |     0.25       |
    |    104      | Nabil      | 45000  |     NULL       |
    +-------------+------------+--------+----------------+

    Result
    +-------------+------------+--------+----------------+
    | employee_id | first_name | salary | commission_pct |
    +-------------+------------+--------+----------------+
    |    102      | Rahim      | 55000  |     0.15       |
    |    103      | Sumi       | 70000  |     0.25       |
    +-------------+------------+--------+----------------+
    ```

    The NULL trap worth noting
    - Nabil has `NULL` commission and is `not` returned, because any comparison with NULL yields UNKNOWN, never TRUE. This is correct here — a NULL commission is not greater than 10 percent — but it must be understood, not stumbled upon.
    - To treat NULL as zero explicitly:
    ```sql
    WHERE COALESCE(commission_pct, 0) > 0.10
    ```
    - To find those with no commission at all:
    ```sql
    SELECT * FROM employees WHERE commission_pct IS NULL;
    ```
    - Note that `WHERE commission_pct = NULL` never matches anything; `IS NULL` is the only correct test.

    Related useful queries
    ```sql
    -- total earnings including commission, NULLs treated as zero
    SELECT first_name, salary,
           salary + (salary * COALESCE(commission_pct, 0)) AS total_earning
    FROM   employees;

    -- highest commission percentage in each department
    SELECT   department_id, MAX(commission_pct) FROM employees
    GROUP BY department_id;
    ```

54. **(c) Remove duplicate data from table** *[National University Assistant Programmer 2020 compact it 976 (ET: DU)]*

Answer: Duplicates are removed by keeping one row of each group — usually the one with the lowest primary key — and deleting the rest.

    Method 1 — DELETE using a subquery on the minimum id
    ```sql
    DELETE FROM Employee
    WHERE  emp_id NOT IN (
              SELECT MIN(emp_id)
              FROM   Employee
              GROUP  BY emp_name, salary, dept_id      -- the columns that define a duplicate
           );
    ```
    - The subquery lists one surviving id per distinct combination; everything else is deleted.
    - `MySQL` refuses to read from the same table it is deleting from, so the subquery must be wrapped in a derived table:
    ```sql
    DELETE FROM Employee
    WHERE  emp_id NOT IN (
              SELECT keep FROM (
                  SELECT MIN(emp_id) AS keep FROM Employee
                  GROUP BY emp_name, salary, dept_id
              ) AS t
           );
    ```

    Method 2 — a self join, which is the fastest form in MySQL
    ```sql
    DELETE e1 FROM Employee e1
    JOIN   Employee e2
      ON   e1.emp_name = e2.emp_name
     AND   e1.salary   = e2.salary
     AND   e1.emp_id   > e2.emp_id;
    ```
    - Every row that has an identical twin with a smaller id is deleted, so exactly one copy survives.

    Method 3 — a window function, the modern approach
    ```sql
    DELETE FROM Employee
    WHERE  emp_id IN (
        SELECT emp_id FROM (
            SELECT emp_id,
                   ROW_NUMBER() OVER (PARTITION BY emp_name, salary, dept_id
                                      ORDER BY emp_id) AS rn
            FROM   Employee
        ) t
        WHERE rn > 1
    );
    ```
    - `ROW_NUMBER()` numbers the copies within each duplicate group; everything numbered above 1 is removed.

    Method 4 — rebuild the table, safest for very large tables
    ```sql
    CREATE TABLE Employee_clean AS SELECT DISTINCT * FROM Employee;
    DROP  TABLE Employee;
    RENAME TABLE Employee_clean TO Employee;
    ```
    - Faster than a large DELETE, but indexes, constraints and permissions must be recreated afterwards.

    Before deleting anything — always check first
    ```sql
    -- see which rows are duplicated, and how many copies exist
    SELECT emp_name, salary, dept_id, COUNT(*) AS copies
    FROM   Employee
    GROUP  BY emp_name, salary, dept_id
    HAVING COUNT(*) > 1;
    ```

    Preventing the problem in the first place
    ```sql
    ALTER TABLE Employee ADD CONSTRAINT uq_emp UNIQUE (emp_name, dept_id);
    ```
    - A `UNIQUE` constraint makes duplicates impossible, which is far better than cleaning them up repeatedly. Deletion is a cure; the constraint is the prevention.
    - Run any of the deletes inside a transaction, so it can be rolled back if the result is not what was expected.

55. **What is the full meaning of SQL? List of the aggregate function. Write SQL Query of a table and its output.** *[Combined 4 Banks Assistant Programmer 2020 compact it 1002-1003 (ET: DU)]*

Answer:

    Full form of SQL
    - `SQL` stands for `Structured Query Language`. It is the standard language for defining, manipulating and querying data in a relational database, standardised by ANSI in 1986 and ISO in 1987.
    - Pronounced either "S-Q-L" or "sequel"; its predecessor at IBM was called SEQUEL.

    The aggregate functions

    | Function | Purpose | NULL handling |
    |---|---|---|
    | `COUNT()` | Number of rows or of non-null values | `COUNT(*)` counts all rows; `COUNT(col)` skips NULLs |
    | `SUM()` | Total of a numeric column | Ignores NULLs |
    | `AVG()` | Arithmetic mean | Ignores NULLs, so the divisor is the non-null count |
    | `MAX()` | Largest value | Ignores NULLs |
    | `MIN()` | Smallest value | Ignores NULLs |

    - Others available in most systems: `STDDEV`, `VARIANCE`, and `GROUP_CONCAT` (MySQL) or `STRING_AGG` (PostgreSQL, SQL Server).
    - Key rule: an aggregate function may not appear in a `WHERE` clause, because WHERE is evaluated before grouping. Conditions on aggregates belong in `HAVING`.

    A worked query with its output
    ```sql
    CREATE TABLE Employee (
        emp_id   INT PRIMARY KEY,
        emp_name VARCHAR(50),
        dept     VARCHAR(30),
        salary   DECIMAL(10,2)
    );

    INSERT INTO Employee VALUES
     (1,'Karim','IT',50000), (2,'Rahim','IT',60000),
     (3,'Sumi','HR',40000),  (4,'Nabil','HR',45000),
     (5,'Jamil','IT',70000);
    ```

    Query
    ```sql
    SELECT   dept,
             COUNT(*)    AS employees,
             SUM(salary) AS total_salary,
             AVG(salary) AS average_salary,
             MAX(salary) AS highest,
             MIN(salary) AS lowest
    FROM     Employee
    GROUP BY dept
    HAVING   COUNT(*) > 1
    ORDER BY average_salary DESC;
    ```

    Output
    ```
    +------+-----------+--------------+----------------+---------+--------+
    | dept | employees | total_salary | average_salary | highest | lowest |
    +------+-----------+--------------+----------------+---------+--------+
    | IT   |     3     |    180000    |    60000.00    |  70000  | 50000  |
    | HR   |     2     |     85000    |    42500.00    |  45000  | 40000  |
    +------+-----------+--------------+----------------+---------+--------+
    ```

    Whole-table aggregates, with no GROUP BY
    ```sql
    SELECT COUNT(*), SUM(salary), AVG(salary), MAX(salary), MIN(salary) FROM Employee;
    ```
    ```
    +----------+--------+----------+--------+--------+
    | COUNT(*) | SUM    | AVG      | MAX    | MIN    |
    +----------+--------+----------+--------+--------+
    |    5     | 265000 | 53000.00 | 70000  | 40000  |
    +----------+--------+----------+--------+--------+
    ```
    - Without `GROUP BY`, the whole table is treated as a single group and exactly one row is returned.

56. **Query to find out even number from given table.** *[RAKUB Assistant Database Administrator 2020 compact it 1014 (ET: E-Zone)]*

Answer: A number is even when it leaves no remainder on division by 2, so the `modulo` operator is used.

    Query
    ```sql
    SELECT  *
    FROM    Numbers
    WHERE   num % 2 = 0;
    ```

    Sample data and output
    ```
    Numbers
    +----+-----+
    | id | num |
    +----+-----+
    | 1  | 10  |
    | 2  |  7  |
    | 3  | 24  |
    | 4  |  3  |
    | 5  | 18  |
    +----+-----+

    Result
    +----+-----+
    | id | num |
    +----+-----+
    | 1  | 10  |
    | 3  | 24  |
    | 5  | 18  |
    +----+-----+
    ```

    Odd numbers, for contrast
    ```sql
    SELECT * FROM Numbers WHERE num % 2 <> 0;
    -- or
    SELECT * FROM Numbers WHERE num % 2 = 1;
    ```
    - The `<> 0` form is safer for negative numbers: in some systems `-3 % 2` yields `-1`, not `1`, so `= 1` would miss it.

    Equivalents in different database systems
    ```sql
    -- MySQL, PostgreSQL, SQL Server
    WHERE num % 2 = 0

    -- Oracle and standard SQL
    WHERE MOD(num, 2) = 0

    -- bitwise test, works in MySQL and SQL Server
    WHERE num & 1 = 0
    ```

    Selecting rows at even `positions` rather than even values
    - If the intent is every second row, a window function is needed:
    ```sql
    SELECT * FROM (
        SELECT t.*, ROW_NUMBER() OVER (ORDER BY id) AS rn
        FROM   Numbers t
    ) x
    WHERE rn % 2 = 0;
    ```
    - In MySQL 5.x, which has no window functions, a user variable is used instead:
    ```sql
    SET @row = 0;
    SELECT * FROM (SELECT *, (@row := @row + 1) AS rn FROM Numbers ORDER BY id) x
    WHERE  rn % 2 = 0;
    ```

    Related examples
    ```sql
    -- even ids
    SELECT * FROM Employee WHERE emp_id % 2 = 0;

    -- count how many are even and how many odd
    SELECT SUM(CASE WHEN num % 2 = 0 THEN 1 ELSE 0 END) AS evens,
           SUM(CASE WHEN num % 2 <> 0 THEN 1 ELSE 0 END) AS odds
    FROM   Numbers;

    -- label each row
    SELECT num, CASE WHEN num % 2 = 0 THEN 'Even' ELSE 'Odd' END AS parity
    FROM   Numbers;
    ```
    - Performance note: `WHERE num % 2 = 0` applies a function to the column, so an index on `num` cannot be used and the whole table is scanned. For a large table where this query is frequent, a computed column or a filtered index would be the remedy.

57. **How to copy from Parent table to Child Table with 1 column dividing into 3 different columns?** *[RAKUB Assistant Database Administrator 2020 compact it 1014-1015 (ET: E-Zone)]*

Answer: The requirement is to copy rows from a parent table into a child table while `splitting one column into three`. The tool for this is `INSERT ... SELECT` with string functions.

    The situation
    ```
    Parent                                  Child (target)
    +----+---------------------+            +----+-------+--------+------+
    | id | full_address        |            | id | house | road   | city |
    +----+---------------------+            +----+-------+--------+------+
    | 1  | 12,Green Road,Dhaka |    ->      | 1  | 12    | Green  | Dhaka|
    | 2  | 45,Blue Lane,Khulna |            | 2  | 45    | Blue   |Khulna|
    +----+---------------------+            +----+-------+--------+------+
    ```

    MySQL — splitting on a delimiter with SUBSTRING_INDEX
    ```sql
    INSERT INTO Child (id, house, road, city)
    SELECT  id,
            SUBSTRING_INDEX(full_address, ',', 1)                       AS house,
            SUBSTRING_INDEX(SUBSTRING_INDEX(full_address, ',', 2), ',', -1) AS road,
            SUBSTRING_INDEX(full_address, ',', -1)                      AS city
    FROM    Parent;
    ```
    - `SUBSTRING_INDEX(str, ',', 1)` takes everything before the first comma.
    - `SUBSTRING_INDEX(str, ',', -1)` takes everything after the last comma.
    - The nested form extracts the middle piece: take the first two fields, then the last of those.

    PostgreSQL — SPLIT_PART, which is the clearest
    ```sql
    INSERT INTO Child (id, house, road, city)
    SELECT id,
           SPLIT_PART(full_address, ',', 1),
           SPLIT_PART(full_address, ',', 2),
           SPLIT_PART(full_address, ',', 3)
    FROM   Parent;
    ```

    SQL Server — using CHARINDEX and SUBSTRING
    ```sql
    INSERT INTO Child (id, house, road, city)
    SELECT id,
           LEFT(full_address, CHARINDEX(',', full_address) - 1),
           SUBSTRING(full_address,
                     CHARINDEX(',', full_address) + 1,
                     CHARINDEX(',', full_address, CHARINDEX(',', full_address) + 1)
                     - CHARINDEX(',', full_address) - 1),
           RIGHT(full_address,
                 LEN(full_address) - CHARINDEX(',', full_address,
                                     CHARINDEX(',', full_address) + 1))
    FROM   Parent;
    ```

    Splitting by `fixed width` instead of a delimiter
    ```sql
    -- e.g. a 12-character code: 4 for branch, 4 for account type, 4 for serial
    INSERT INTO Child (id, branch, acc_type, serial)
    SELECT id,
           SUBSTRING(code, 1, 4),
           SUBSTRING(code, 5, 4),
           SUBSTRING(code, 9, 4)
    FROM   Parent;
    ```

    Splitting a full name into first, middle and last
    ```sql
    INSERT INTO Child (id, first_name, middle_name, last_name)
    SELECT id,
           SUBSTRING_INDEX(full_name, ' ', 1),
           SUBSTRING_INDEX(SUBSTRING_INDEX(full_name, ' ', 2), ' ', -1),
           SUBSTRING_INDEX(full_name, ' ', -1)
    FROM   Parent;
    ```

    Practical cautions
    - Always run the `SELECT` part on its own first and inspect the output before wrapping it in an INSERT.
    - Rows with a different number of delimiters will split wrongly; filter or handle them separately.
    - `TRIM()` the results, since a space usually follows each comma.
    - Wrap the whole operation in a transaction so it can be rolled back:
    ```sql
    BEGIN;
    INSERT INTO Child (...) SELECT ... FROM Parent;
    SELECT * FROM Child LIMIT 20;      -- verify
    COMMIT;                             -- or ROLLBACK
    ```
    - Design note: storing three separate values in one column violates `first normal form`. Splitting them, as this question does, is exactly the normalisation step that fixes it.

58. **Design and Queries from HR schema. (i) Display details of jobs where the minimum salary is greater than 10000. (ii) Display the first name and join date of the employees who joined between 2002 and 2005. (iii) Display first name and join date of the employees who is either IT Programmer or Sales Man. (iv) Display first name, salary, commission pct, and hire date for employees with salary less than 10000. (v) Display job Title, the difference between minimum and maximum salaries for jobs with max salary in the range 10000 to 20000. (vi) Display first name, salary, and round the salary to thousands. (vii) Display employees where the first name or last name starts with S. (viii) Display details of the employees where commission percentage is null and salary in the range 5000 to 10000 and department is 30. (ix) Display first name and date of first salary of the employees. (x) Display first name and last name after converting the first letter of each name to upper case and the rest to lower case.** *[RAKUB Assistant Database Administrator 2020 compact it 1016-1017 (ET: E-Zone)]*

Answer: The Oracle `HR` schema is assumed: `employees(employee_id, first_name, last_name, salary, commission_pct, hire_date, job_id, department_id)` and `jobs(job_id, job_title, min_salary, max_salary)`.

    (i) Jobs where the minimum salary is greater than 10000
    ```sql
    SELECT * FROM jobs WHERE min_salary > 10000;
    ```

    (ii) First name and join date of employees who joined between 2002 and 2005
    ```sql
    SELECT first_name, hire_date
    FROM   employees
    WHERE  hire_date >= '2002-01-01' AND hire_date < '2006-01-01';
    ```
    - The range form is preferred over `YEAR(hire_date) BETWEEN 2002 AND 2005`, because wrapping the column in a function prevents an index from being used.

    (iii) First name and join date of IT Programmers or Sales Men
    ```sql
    SELECT first_name, hire_date
    FROM   employees
    WHERE  job_id IN ('IT_PROG', 'SA_MAN');
    ```

    (iv) First name, salary, commission_pct and hire date for employees earning less than 10000
    ```sql
    SELECT first_name, salary, commission_pct, hire_date
    FROM   employees
    WHERE  salary < 10000;
    ```

    (v) Job title and the salary spread, for jobs with a maximum salary between 10000 and 20000
    ```sql
    SELECT job_title,
           (max_salary - min_salary) AS salary_difference
    FROM   jobs
    WHERE  max_salary BETWEEN 10000 AND 20000;
    ```

    (vi) First name, salary, and the salary rounded to thousands
    ```sql
    SELECT first_name, salary, ROUND(salary, -3) AS rounded_salary
    FROM   employees;
    ```
    - A `negative` second argument to ROUND rounds to the left of the decimal point: −3 rounds to the nearest thousand, so 17,499 becomes 17,000 and 17,500 becomes 18,000.

    (vii) Employees whose first name or last name starts with S
    ```sql
    SELECT first_name, last_name
    FROM   employees
    WHERE  first_name LIKE 'S%' OR last_name LIKE 'S%';
    ```

    (viii) Commission percentage NULL, salary between 5000 and 10000, department 30
    ```sql
    SELECT *
    FROM   employees
    WHERE  commission_pct IS NULL
      AND  salary BETWEEN 5000 AND 10000
      AND  department_id = 30;
    ```
    - `IS NULL` is essential; `= NULL` never matches anything, because a comparison with NULL yields UNKNOWN.

    (ix) First name and the date of the first salary
    ```sql
    SELECT first_name,
           LAST_DAY(hire_date) + 1 AS first_salary_date
    FROM   employees;
    ```
    - Interpreting "date of first salary" as the first day of the month following the hire date, which is the usual convention. `LAST_DAY` returns the last day of the hire month, and adding one day gives the first of the next.

    (x) First and last name with the first letter capitalised and the rest lower case
    ```sql
    SELECT INITCAP(first_name) AS first_name,
           INITCAP(last_name)  AS last_name
    FROM   employees;
    ```
    - `INITCAP` is Oracle and PostgreSQL. In MySQL there is no such function, so it is built manually:
    ```sql
    SELECT CONCAT(UPPER(SUBSTRING(first_name,1,1)), LOWER(SUBSTRING(first_name,2))) AS first_name,
           CONCAT(UPPER(SUBSTRING(last_name ,1,1)), LOWER(SUBSTRING(last_name ,2))) AS last_name
    FROM   employees;
    ```

59. **Query for retrieving UNCOMMON Name from Name column of two given tables.** *[RAKUB Assistant Database Administrator 2020 compact it 1017 (ET: E-Zone)]*

Answer: "Uncommon" names are those appearing in one table but not the other — the `symmetric difference` of the two sets.

    The two tables
    ```
    TableA              TableB
    +-------+           +-------+
    | Name  |           | Name  |
    +-------+           +-------+
    | Karim |           | Rahim |
    | Rahim |           | Sumi  |
    | Nabil |           | Karim |
    +-------+           +-------+

    Common      : Karim, Rahim
    Uncommon    : Nabil (only in A), Sumi (only in B)
    ```

    Method 1 — using EXCEPT twice with UNION
    ```sql
    SELECT Name FROM TableA
    EXCEPT
    SELECT Name FROM TableB

    UNION

    SELECT Name FROM TableB
    EXCEPT
    SELECT Name FROM TableA;
    ```
    - Clear and direct, but `EXCEPT` is not available in MySQL. Oracle calls it `MINUS`.

    Method 2 — FULL OUTER JOIN, the standard portable approach
    ```sql
    SELECT COALESCE(a.Name, b.Name) AS uncommon_name
    FROM   TableA a
    FULL OUTER JOIN TableB b ON a.Name = b.Name
    WHERE  a.Name IS NULL OR b.Name IS NULL;
    ```
    - The full outer join keeps every row from both sides; the WHERE clause keeps only the rows where one side failed to match.

    Method 3 — NOT IN, which works everywhere including MySQL
    ```sql
    SELECT Name FROM TableA
    WHERE  Name NOT IN (SELECT Name FROM TableB)

    UNION

    SELECT Name FROM TableB
    WHERE  Name NOT IN (SELECT Name FROM TableA);
    ```
    - Caution: `NOT IN` returns `no rows at all` if the subquery contains a NULL, because the comparison becomes UNKNOWN. Guard against it:
    ```sql
    WHERE Name NOT IN (SELECT Name FROM TableB WHERE Name IS NOT NULL)
    ```

    Method 4 — NOT EXISTS, which is NULL-safe and usually the fastest
    ```sql
    SELECT a.Name FROM TableA a
    WHERE  NOT EXISTS (SELECT 1 FROM TableB b WHERE b.Name = a.Name)

    UNION

    SELECT b.Name FROM TableB b
    WHERE  NOT EXISTS (SELECT 1 FROM TableA a WHERE a.Name = b.Name);
    ```

    Method 5 — UNION ALL with a count, a neat trick
    ```sql
    SELECT Name FROM (
        SELECT Name FROM TableA
        UNION ALL
        SELECT Name FROM TableB
    ) t
    GROUP BY Name
    HAVING COUNT(*) = 1;
    ```
    - A name appearing in both tables occurs twice in the combined list; an uncommon name occurs once. This assumes no duplicates within either table.

    Result in every case
    ```
    +---------------+
    | uncommon_name |
    +---------------+
    | Nabil         |
    | Sumi          |
    +---------------+
    ```

    For contrast — the `common` names
    ```sql
    SELECT Name FROM TableA INTERSECT SELECT Name FROM TableB;
    -- or, portably:
    SELECT a.Name FROM TableA a JOIN TableB b ON a.Name = b.Name;
    ```

60. **Employee টেবিল থেকে যেসকল Employee এর Salary 25000 থেকে 50000 এর মধ্যে এবং Designation হচ্ছে officer এবং City হচ্ছে Dhaka তাদের দেখার জন্য SQL টেবিল দেখান।** *[NWPGCL Assistant Manager(ICT) 2020 compact it 1042 (ET: DPI)]*

Answer: (Answered in English, as required for IT topics.) Three conditions must all hold, so they are combined with `AND`.

    Query
    ```sql
    SELECT  *
    FROM    Employee
    WHERE   Salary BETWEEN 25000 AND 50000
      AND   Designation = 'Officer'
      AND   City = 'Dhaka';
    ```

    - `BETWEEN 25000 AND 50000` is inclusive at both ends, so 25000 and 50000 themselves qualify. It is equivalent to `Salary >= 25000 AND Salary <= 50000`.
    - All three conditions are joined with `AND`, so an employee must satisfy every one. Using `OR` would return anyone in the salary range, plus every Officer anywhere, plus everyone in Dhaka — a very different and much larger result.

    Sample data and output
    ```
    Employee
    +--------+----------+--------+-------------+------------+
    | emp_id | emp_name | Salary | Designation | City       |
    +--------+----------+--------+-------------+------------+
    |   1    | Karim    | 30000  | Officer     | Dhaka      |   ✓
    |   2    | Rahim    | 60000  | Officer     | Dhaka      |   ✗ salary too high
    |   3    | Sumi     | 35000  | Manager     | Dhaka      |   ✗ wrong designation
    |   4    | Nabil    | 40000  | Officer     | Chattogram |   ✗ wrong city
    |   5    | Jamil    | 25000  | Officer     | Dhaka      |   ✓ boundary included
    +--------+----------+--------+-------------+------------+

    Result
    +--------+----------+--------+-------------+-------+
    | emp_id | emp_name | Salary | Designation | City  |
    +--------+----------+--------+-------------+-------+
    |   1    | Karim    | 30000  | Officer     | Dhaka |
    |   5    | Jamil    | 25000  | Officer     | Dhaka |
    +--------+----------+--------+-------------+-------+
    ```

    If the boundaries should be `excluded`
    ```sql
    SELECT * FROM Employee
    WHERE  Salary > 25000 AND Salary < 50000
      AND  Designation = 'Officer' AND City = 'Dhaka';
    ```
    - This is the distinction the question hinges on: "between 25000 and 50000" is normally read as inclusive, which `BETWEEN` gives.

    Useful refinements
    ```sql
    -- selected columns, sorted by salary
    SELECT emp_name, Designation, Salary FROM Employee
    WHERE  Salary BETWEEN 25000 AND 50000 AND Designation = 'Officer' AND City = 'Dhaka'
    ORDER  BY Salary DESC;

    -- how many such employees there are
    SELECT COUNT(*) FROM Employee
    WHERE  Salary BETWEEN 25000 AND 50000 AND Designation = 'Officer' AND City = 'Dhaka';

    -- several designations accepted
    SELECT * FROM Employee
    WHERE  Salary BETWEEN 25000 AND 50000
      AND  Designation IN ('Officer', 'Senior Officer')
      AND  City = 'Dhaka';
    ```

61. **Design a database of student with the gpa of a university. Find the top 10% gpa holder from the different department of the university.** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1055 (ET: AUST)]*

Answer:

    Part 1 — designing the database
    ```sql
    CREATE TABLE Department (
        dept_id   INT PRIMARY KEY,
        dept_name VARCHAR(50) NOT NULL UNIQUE
    );

    CREATE TABLE Student (
        student_id INT PRIMARY KEY,
        name       VARCHAR(100) NOT NULL,
        dept_id    INT NOT NULL,
        gpa        DECIMAL(3,2) CHECK (gpa BETWEEN 0.00 AND 4.00),
        session    VARCHAR(20),
        FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
    );
    ```
    - `dept_id` is a foreign key, which enforces referential integrity — a student cannot belong to a department that does not exist.
    - `CHECK (gpa BETWEEN 0 AND 4)` prevents an impossible GPA from ever being stored.
    - `DECIMAL(3,2)` is right for a GPA; `FLOAT` should be avoided because binary floating point cannot represent decimal values exactly.

    Part 2 — the top 10 percent GPA holders in each department

    Modern SQL, using a window function — the clean solution
    ```sql
    SELECT   dept_name, name, gpa
    FROM (
        SELECT   d.dept_name,
                 s.name,
                 s.gpa,
                 PERCENT_RANK() OVER (PARTITION BY s.dept_id ORDER BY s.gpa DESC) AS pr
        FROM     Student s
        JOIN     Department d ON s.dept_id = d.dept_id
    ) t
    WHERE    pr <= 0.10
    ORDER BY dept_name, gpa DESC;
    ```
    - `PARTITION BY s.dept_id` restarts the ranking for each department, which is what "from the different departments" requires.
    - `PERCENT_RANK()` returns a value from 0 to 1 giving each student's relative position, so `<= 0.10` selects the top tenth.

    Alternative using NTILE, which divides each department into ten equal bands
    ```sql
    SELECT dept_name, name, gpa FROM (
        SELECT d.dept_name, s.name, s.gpa,
               NTILE(10) OVER (PARTITION BY s.dept_id ORDER BY s.gpa DESC) AS band
        FROM   Student s JOIN Department d ON s.dept_id = d.dept_id
    ) t
    WHERE band = 1;
    ```

    Without window functions — a correlated subquery counting how many are better
    ```sql
    SELECT d.dept_name, s.name, s.gpa
    FROM   Student s
    JOIN   Department d ON s.dept_id = d.dept_id
    WHERE  (SELECT COUNT(*) FROM Student x
            WHERE  x.dept_id = s.dept_id AND x.gpa > s.gpa)
           < (SELECT COUNT(*) * 0.10 FROM Student y WHERE y.dept_id = s.dept_id)
    ORDER  BY d.dept_name, s.gpa DESC;
    ```
    - Reads as: a student is in the top 10 percent when fewer than 10 percent of their department's students have a higher GPA.

    The whole university, ignoring departments
    ```sql
    SELECT name, gpa FROM Student
    ORDER  BY gpa DESC
    LIMIT (SELECT CEIL(COUNT(*) * 0.10) FROM Student);
    ```

    Points worth stating
    - `LIMIT 10` is `not` the same as "top 10 percent" — the number of students differs from department to department, so a percentage must be computed per department.
    - Ties matter: `PERCENT_RANK()` gives tied GPAs the same value, so a tie at the boundary correctly includes all of them. `ROW_NUMBER()` would arbitrarily cut between equal students.

62. **(খ) SQL ব্যবহার করে Student নামে একটি টেবিল তৈরি করুন। টেবিলে Std-id, Std-name, Std-address এবং GPA নামে চারটি field থাকবে। Student টেবিল হতে যে সকল ছাত্রের ফলাফল GPA-5 তাদের সকল রেকর্ড দেখানোর জন্য SQL Query লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1097 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

    Part 1 — creating the Student table
    ```sql
    CREATE TABLE Student (
        Std_id      INT PRIMARY KEY,
        Std_name    VARCHAR(100) NOT NULL,
        Std_address VARCHAR(200),
        GPA         DECIMAL(3,2) CHECK (GPA BETWEEN 0.00 AND 5.00)
    );
    ```
    - `PRIMARY KEY` on `Std_id` makes it unique and not null, so no two students can share an id.
    - `NOT NULL` on the name forbids a nameless record.
    - `DECIMAL(3,2)` holds values such as 5.00 and 4.75 exactly; `FLOAT` should be avoided for grades because binary floating point is inexact.
    - `CHECK` restricts the GPA to the valid Bangladeshi range of 0.00 to 5.00.

    Inserting some data
    ```sql
    INSERT INTO Student (Std_id, Std_name, Std_address, GPA) VALUES
     (1, 'Karim Ahmed',  'Dhanmondi, Dhaka',   5.00),
     (2, 'Rahim Uddin',  'Uttara, Dhaka',      4.50),
     (3, 'Sumi Akter',   'Agrabad, Chattogram',5.00),
     (4, 'Nabil Hasan',  'Zindabazar, Sylhet', 4.25);
    ```

    Part 2 — students who achieved GPA 5
    ```sql
    SELECT  *
    FROM    Student
    WHERE   GPA = 5.00;
    ```

    Output
    ```
    +--------+-------------+---------------------+------+
    | Std_id | Std_name    | Std_address         | GPA  |
    +--------+-------------+---------------------+------+
    |   1    | Karim Ahmed | Dhanmondi, Dhaka    | 5.00 |
    |   3    | Sumi Akter  | Agrabad, Chattogram | 5.00 |
    +--------+-------------+---------------------+------+
    ```

    Related variations
    ```sql
    -- names only
    SELECT Std_name FROM Student WHERE GPA = 5.00;

    -- GPA of 4.5 or above, best first
    SELECT * FROM Student WHERE GPA >= 4.50 ORDER BY GPA DESC;

    -- how many students achieved GPA 5
    SELECT COUNT(*) AS gpa5_holders FROM Student WHERE GPA = 5.00;

    -- average GPA of all students
    SELECT AVG(GPA) AS average_gpa FROM Student;

    -- the highest GPA in the table
    SELECT MAX(GPA) FROM Student;

    -- students with the highest GPA, whatever it happens to be
    SELECT * FROM Student WHERE GPA = (SELECT MAX(GPA) FROM Student);
    ```

    A note on comparing decimals
    - `WHERE GPA = 5.00` is safe here because the column is `DECIMAL`, which stores the value exactly. Had the column been `FLOAT`, an exact equality test could fail because 5.00 might be stored as 4.999999. This is the practical reason for choosing DECIMAL for grades and money.

63. **There is a student table: Student (s_id, name, gender, age, phone, department, cgpa) find a query to get each department maximum CGPA of student. Which student gets highest cgpa in maximum of each department?** *[DESCO Assistant Engineer (CSE) 2019 compact it 1118 (ET: BUET)]*

Answer:

    Schema
    ```
    Student (s_id, name, gender, age, phone, department, cgpa)
    ```

    Part 1 — the maximum CGPA in each department
    ```sql
    SELECT   department,
             MAX(cgpa) AS highest_cgpa
    FROM     Student
    GROUP BY department;
    ```
    ```
    +------------+--------------+
    | department | highest_cgpa |
    +------------+--------------+
    | CSE        |     3.95     |
    | EEE        |     3.88     |
    | BBA        |     3.75     |
    +------------+--------------+
    ```
    - This gives the value but not the student's name, because a plain column cannot be mixed with an aggregate.

    Part 2 — which student holds the highest CGPA in each department
    ```sql
    SELECT  s.department,
            s.name,
            s.cgpa
    FROM    Student s
    WHERE   s.cgpa = (SELECT MAX(x.cgpa)
                      FROM   Student x
                      WHERE  x.department = s.department)
    ORDER BY s.department;
    ```
    - The subquery is `correlated`: for each student it computes the maximum CGPA of that student's own department, and the row is kept only if it matches.
    - Using `= MAX(...)` returns `all` students who tie for the top place in a department, which is the correct behaviour.

    ```
    +------------+-------+------+
    | department | name  | cgpa |
    +------------+-------+------+
    | CSE        | Karim | 3.95 |
    | EEE        | Sumi  | 3.88 |
    | BBA        | Nabil | 3.75 |
    +------------+-------+------+
    ```

    Derived-table alternative, usually faster
    ```sql
    SELECT s.department, s.name, s.cgpa
    FROM   Student s
    JOIN  (SELECT department, MAX(cgpa) AS max_cgpa
           FROM   Student GROUP BY department) m
      ON   s.department = m.department AND s.cgpa = m.max_cgpa;
    ```
    - The maximums are computed once rather than once per row.

    Window-function version
    ```sql
    SELECT department, name, cgpa FROM (
        SELECT department, name, cgpa,
               RANK() OVER (PARTITION BY department ORDER BY cgpa DESC) AS rnk
        FROM   Student
    ) t
    WHERE rnk = 1;
    ```
    - `RANK()` gives ties the same rank, so every joint topper is returned. `ROW_NUMBER()` would arbitrarily pick one of them, which would be wrong here.

    The mistake to avoid
    ```sql
    -- WRONG: name is not in GROUP BY and is not aggregated
    SELECT department, name, MAX(cgpa) FROM Student GROUP BY department;
    ```
    - Strict SQL rejects this. MySQL in its default mode may accept it and return an `arbitrary` name that need not belong to the top student — which is worse than an error, because the answer looks plausible but is wrong.

64. **Given two tables are employee (id, name, salary, dept_id) and department (dept_id, dept_name), write SQL to find MAX salary and average salay of specific department.** *[DESCO Sub-Assistant Engineer (CSE) 2019 compact it 1121 (ET: BUET)]*

Answer:

    Schema
    ```
    employee   (id, name, salary, dept_id)
    department (dept_id, dept_name)
    ```

    Maximum and average salary of one specific department
    ```sql
    SELECT  d.dept_name,
            MAX(e.salary) AS max_salary,
            AVG(e.salary) AS avg_salary
    FROM    employee   e
    JOIN    department d ON e.dept_id = d.dept_id
    WHERE   d.dept_name = 'IT'
    GROUP BY d.dept_id, d.dept_name;
    ```
    ```
    +-----------+------------+------------+
    | dept_name | max_salary | avg_salary |
    +-----------+------------+------------+
    | IT        |   90000    |  62500.00  |
    +-----------+------------+------------+
    ```
    - `WHERE` restricts the rows to that department `before` the aggregates are computed, which is exactly right here.

    For every department at once
    ```sql
    SELECT   d.dept_name,
             MAX(e.salary)         AS max_salary,
             ROUND(AVG(e.salary),2) AS avg_salary,
             COUNT(*)              AS employees
    FROM     employee   e
    JOIN     department d ON e.dept_id = d.dept_id
    GROUP BY d.dept_id, d.dept_name
    ORDER BY avg_salary DESC;
    ```
    ```
    +-----------+------------+------------+-----------+
    | dept_name | max_salary | avg_salary | employees |
    +-----------+------------+------------+-----------+
    | IT        |   90000    |  62500.00  |     4     |
    | Accounts  |   70000    |  55000.00  |     2     |
    | HR        |   50000    |  44000.00  |     3     |
    +-----------+------------+------------+-----------+
    ```

    Without the department name, using the id directly
    ```sql
    SELECT MAX(salary) AS max_salary, AVG(salary) AS avg_salary
    FROM   employee
    WHERE  dept_id = 10;
    ```

    Including departments that have no employees
    ```sql
    SELECT   d.dept_name,
             COALESCE(MAX(e.salary), 0) AS max_salary,
             COALESCE(AVG(e.salary), 0) AS avg_salary
    FROM     department d
    LEFT JOIN employee e ON d.dept_id = e.dept_id
    GROUP BY d.dept_id, d.dept_name;
    ```

    Related queries
    ```sql
    -- who actually earns the maximum in the IT department
    SELECT e.name, e.salary
    FROM   employee e JOIN department d ON e.dept_id = d.dept_id
    WHERE  d.dept_name = 'IT'
      AND  e.salary = (SELECT MAX(x.salary) FROM employee x WHERE x.dept_id = e.dept_id);

    -- departments whose average exceeds the company average
    SELECT   d.dept_name, AVG(e.salary) AS avg_salary
    FROM     employee e JOIN department d ON e.dept_id = d.dept_id
    GROUP BY d.dept_id, d.dept_name
    HAVING   AVG(e.salary) > (SELECT AVG(salary) FROM employee);
    ```
    - Note that `AVG` ignores NULL salaries, so the divisor is the count of non-null values rather than the number of employees.

65. **একটি Branch Employee Table; Employee (ID, name, salary); এখন নতুন sub branch তৈরি করার যুক্তিক command লিখুন যার branch name একই হবে এবং Employee এর min ও avg salary বের করুন।** *[NPCBL Junior Technical Engineer 2019 compact it 1148 (ET: BUET)]*

Answer: (Answered in English, as required for IT topics.)

    Part 1 — creating the new sub-branch table with the same structure

    The cleanest way — copy the structure only, without the data
    ```sql
    CREATE TABLE Sub_Branch_Employee LIKE Employee;
    ```
    - MySQL syntax. It copies the columns, data types, indexes and constraints, but no rows.

    Copying structure and data together
    ```sql
    CREATE TABLE Sub_Branch_Employee AS
    SELECT * FROM Employee;
    ```
    - Works in MySQL, PostgreSQL and Oracle. It copies the rows as well, but `not` the primary key, indexes or constraints — those must be added afterwards.

    Standard SQL, portable everywhere
    ```sql
    CREATE TABLE Sub_Branch_Employee (
        ID     INT PRIMARY KEY,
        name   VARCHAR(100) NOT NULL,
        salary DECIMAL(10,2) CHECK (salary > 0)
    );
    ```

    Copying only some rows into the new branch
    ```sql
    INSERT INTO Sub_Branch_Employee (ID, name, salary)
    SELECT ID, name, salary FROM Employee WHERE salary < 50000;
    ```

    Part 2 — minimum and average salary
    ```sql
    SELECT  MIN(salary)          AS minimum_salary,
            ROUND(AVG(salary),2) AS average_salary
    FROM    Employee;
    ```

    Output
    ```
    Employee
    +----+-------+--------+
    | ID | name  | salary |
    +----+-------+--------+
    | 1  | Karim | 45000  |
    | 2  | Rahim | 60000  |
    | 3  | Sumi  | 38000  |
    | 4  | Nabil | 52000  |
    +----+-------+--------+

    +----------------+----------------+
    | minimum_salary | average_salary |
    +----------------+----------------+
    |     38000      |    48750.00    |
    +----------------+----------------+
    ```

    For both branches together
    ```sql
    SELECT 'Main Branch' AS branch, MIN(salary), AVG(salary) FROM Employee
    UNION ALL
    SELECT 'Sub Branch',            MIN(salary), AVG(salary) FROM Sub_Branch_Employee;
    ```

    A better design than two separate tables
    - Creating a second table with the same columns duplicates the schema and forces every query to be written twice with `UNION`. The normalised alternative is one table with a `branch` column:
    ```sql
    ALTER TABLE Employee ADD COLUMN branch VARCHAR(50) DEFAULT 'Main';

    SELECT   branch, MIN(salary) AS minimum, AVG(salary) AS average, COUNT(*) AS staff
    FROM     Employee
    GROUP BY branch;
    ```
    - One table, one query, and adding a third branch requires no schema change at all. This is the answer an examiner is looking for when the question mentions "same branch name".

    Related aggregates
    ```sql
    SELECT MIN(salary), MAX(salary), AVG(salary), SUM(salary), COUNT(*) FROM Employee;

    -- the employee who actually earns the minimum
    SELECT * FROM Employee WHERE salary = (SELECT MIN(salary) FROM Employee);
    ```

66. **Write an SQL Query for 2nd highest score for the table T.** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1152 (ET: KUET)]*

Answer: The second highest value is the maximum of everything below the maximum.

    Method 1 — nested MAX, the classic answer
    ```sql
    SELECT MAX(score) AS second_highest
    FROM   T
    WHERE  score < (SELECT MAX(score) FROM T);
    ```
    - The subquery finds the highest score; the outer query then finds the highest score strictly below it.
    - Duplicates cause no problem: if three students share the top score, they are all excluded by `<`, and the genuine second distinct value is returned.
    - If there is no second value, it returns `NULL` rather than an error, which is usually the desired behaviour.

    Method 2 — LIMIT with OFFSET
    ```sql
    SELECT DISTINCT score
    FROM   T
    ORDER  BY score DESC
    LIMIT  1 OFFSET 1;
    ```
    - `DISTINCT` is essential. Without it, a tie for first place would make the second row still be the top score.
    - `LIMIT 1 OFFSET 1` skips the first row and takes the next. Oracle uses `OFFSET 1 ROWS FETCH NEXT 1 ROWS ONLY`; SQL Server uses `OFFSET 1 ROWS FETCH NEXT 1 ROWS ONLY` as well.

    Method 3 — DENSE_RANK, the general solution for the Nth highest
    ```sql
    SELECT DISTINCT score FROM (
        SELECT score, DENSE_RANK() OVER (ORDER BY score DESC) AS rnk
        FROM   T
    ) t
    WHERE rnk = 2;
    ```
    - Changing `rnk = 2` to `rnk = N` gives the Nth highest, which is why this is the version worth remembering.
    - `DENSE_RANK` is correct here rather than `RANK`: with scores 95, 95, 90, RANK assigns 1, 1, 3 and no row has rank 2 at all, whereas DENSE_RANK assigns 1, 1, 2 and correctly returns 90.

    Method 4 — correlated subquery counting how many are higher
    ```sql
    SELECT score FROM T t1
    WHERE  1 = (SELECT COUNT(DISTINCT t2.score) FROM T t2 WHERE t2.score > t1.score);
    ```
    - Reads as: exactly one distinct score is higher than this one.

    Worked example
    ```
    T
    +----+-------+
    | id | score |
    +----+-------+
    | 1  |  95   |
    | 2  |  95   |
    | 3  |  88   |
    | 4  |  76   |
    +----+-------+

    Highest        = 95
    Second highest = 88     (not 95, because the duplicate must not count)
    ```

    Comparison

    | Method | Handles ties | Portable | Extends to Nth |
    |---|---|---|---|
    | Nested MAX | Yes | Everywhere | Awkward |
    | LIMIT / OFFSET with DISTINCT | Yes | Syntax differs by system | Easily, change the OFFSET |
    | DENSE_RANK | Yes | Modern systems only | `Best` — change one number |
    | Correlated COUNT | Yes | Everywhere | Change the count |

67. **Write the SQL from employee table where average salary of all employee is greater than the salary of each department. Employee (emp_Id, emp_name, salary, city, dept_name).** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1161 (ET: BUET)]*

Answer: The wording is ambiguous, so both readings are given. The natural database reading is: find the departments whose average salary is `below` the overall average of all employees.

    Reading 1 — departments below the company average, with their employees
    ```sql
    SELECT  e.emp_Id, e.emp_name, e.salary, e.dept_name
    FROM    Employee e
    WHERE   e.dept_name IN (
                SELECT   dept_name
                FROM     Employee
                GROUP BY dept_name
                HAVING   AVG(salary) < (SELECT AVG(salary) FROM Employee)
            );
    ```

    Reading 2 — just the departments and their averages
    ```sql
    SELECT   dept_name,
             AVG(salary) AS dept_average
    FROM     Employee
    GROUP BY dept_name
    HAVING   AVG(salary) < (SELECT AVG(salary) FROM Employee);
    ```

    Worked example
    ```
    Employee
    +--------+----------+--------+-----------+
    | emp_Id | emp_name | salary | dept_name |
    +--------+----------+--------+-----------+
    |   1    | Karim    | 80000  | IT        |
    |   2    | Rahim    | 70000  | IT        |
    |   3    | Sumi     | 40000  | HR        |
    |   4    | Nabil    | 30000  | HR        |
    |   5    | Jamil    | 50000  | Accounts  |
    +--------+----------+--------+-----------+

    Company average = 270000 / 5 = 54000
    Department averages: IT 75000 ; HR 35000 ; Accounts 50000

    Departments below 54000: HR (35000), Accounts (50000)

    Result (reading 1)
    +--------+----------+--------+-----------+
    | emp_Id | emp_name | salary | dept_name |
    +--------+----------+--------+-----------+
    |   3    | Sumi     | 40000  | HR        |
    |   4    | Nabil    | 30000  | HR        |
    |   5    | Jamil    | 50000  | Accounts  |
    +--------+----------+--------+-----------+
    ```

    Reading 3 — individual employees earning less than the company average
    ```sql
    SELECT emp_Id, emp_name, salary, dept_name
    FROM   Employee
    WHERE  salary < (SELECT AVG(salary) FROM Employee);
    ```

    Reading 4 — comparing against the average of the department averages
    - If "the average salary of all employees" is meant as the mean of the departmental means, every department counts equally regardless of size:
    ```sql
    SELECT   dept_name, AVG(salary) AS dept_average
    FROM     Employee
    GROUP BY dept_name
    HAVING   AVG(salary) < (
                SELECT AVG(d_avg) FROM (
                    SELECT AVG(salary) AS d_avg FROM Employee GROUP BY dept_name
                ) t
             );
    ```
    - The two figures differ whenever departments are of different sizes: here the employee average is 54000 but the average of the three department averages is (75000 + 35000 + 50000)/3 = 53333.

    The technical point being tested
    - A condition on an aggregate must go in `HAVING`, never in `WHERE`, because SQL evaluates `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT`. At the time WHERE runs, the groups and their averages do not yet exist.

68. **Write a query to select top 10% row from grade table.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162 (ET: N/A)]*

Answer: "Top 10 percent" means a fraction of the row count, which varies with the size of the table, so the number cannot simply be hard-coded.

    Method 1 — LIMIT with a computed count (MySQL 8, PostgreSQL)
    ```sql
    SELECT *
    FROM   grade
    ORDER  BY marks DESC
    LIMIT  (SELECT CEIL(COUNT(*) * 0.10) FROM grade);
    ```
    - `CEIL` rounds up, so a table of 45 rows yields 5 rows rather than 4.

    Method 2 — PERCENT_RANK, the cleanest modern form
    ```sql
    SELECT * FROM (
        SELECT g.*, PERCENT_RANK() OVER (ORDER BY marks DESC) AS pr
        FROM   grade g
    ) t
    WHERE pr <= 0.10;
    ```
    - `PERCENT_RANK()` returns a value between 0 and 1 giving each row's relative position, so `<= 0.10` is exactly the top tenth. Ties are handled correctly, because equal marks receive the same value.

    Method 3 — NTILE, dividing the table into ten equal bands
    ```sql
    SELECT * FROM (
        SELECT g.*, NTILE(10) OVER (ORDER BY marks DESC) AS band
        FROM   grade g
    ) t
    WHERE band = 1;
    ```

    Method 4 — SQL Server's built-in syntax
    ```sql
    SELECT TOP 10 PERCENT *
    FROM   grade
    ORDER  BY marks DESC;
    ```
    - Add `WITH TIES` to include every row that ties with the last one.

    Method 5 — Oracle
    ```sql
    SELECT * FROM (
        SELECT g.*, ROW_NUMBER() OVER (ORDER BY marks DESC) AS rn,
                    COUNT(*) OVER () AS total
        FROM   grade g
    )
    WHERE rn <= CEIL(total * 0.10);
    ```

    Method 6 — portable, without window functions
    ```sql
    SELECT g.*
    FROM   grade g
    WHERE  (SELECT COUNT(*) FROM grade x WHERE x.marks > g.marks)
           < (SELECT COUNT(*) * 0.10 FROM grade);
    ```
    - Reads as: a row is in the top 10 percent when fewer than 10 percent of all rows score higher.

    Top 10 percent `within each department`
    ```sql
    SELECT * FROM (
        SELECT g.*,
               PERCENT_RANK() OVER (PARTITION BY department ORDER BY marks DESC) AS pr
        FROM   grade g
    ) t
    WHERE pr <= 0.10
    ORDER BY department, marks DESC;
    ```

    Points to be careful about
    - `LIMIT 10` is not the same as "top 10 percent" — the first is a fixed count, the second a proportion.
    - Ties at the cut-off must be decided deliberately. `PERCENT_RANK` and `RANK` keep all tied rows; `ROW_NUMBER` cuts arbitrarily between equal scores.
    - Rounding matters: `CEIL` includes the partial row, `FLOOR` excludes it. `CEIL` is the usual choice so that a small table still returns at least one row.

69. **Three table are given: Customer (cust_id, Name, Address, Sales_id), Order (Order_id, cust_id, Date, sales_id), Salesman (Sales_id, commission)** *[Palli Sanchay Bank Assistant Database Administrator 2018 compact it 1170 (ET: N/A)]*
   (i) Find the customer details for those salesman get commission greater than 12% commission.
   (ii) Count the salesman by their order_id and date.

    Answer:

    Schema
    ```
    Customer (cust_id, Name, Address, Sales_id)
    Order    (Order_id, cust_id, Date, sales_id)
    Salesman (Sales_id, commission)
    ```
    - Note that `Order` is a reserved word in SQL, so it must be quoted — backticks in MySQL, double quotes in standard SQL — or the table renamed to `Orders`.

    (i) Customer details where the salesman's commission exceeds 12 percent
    ```sql
    SELECT  c.cust_id,
            c.Name,
            c.Address,
            s.Sales_id,
            s.commission
    FROM    Customer c
    JOIN    Salesman s ON c.Sales_id = s.Sales_id
    WHERE   s.commission > 0.12;
    ```
    - The threshold depends on how commission is stored. If it is a fraction, `> 0.12` is correct; if it is a whole-number percentage, use `> 12`:
    ```sql
    WHERE s.commission > 12;
    ```
    - This ambiguity is worth stating explicitly, since both conventions occur.

    Sample output
    ```
    +---------+-------+----------+----------+------------+
    | cust_id | Name  | Address  | Sales_id | commission |
    +---------+-------+----------+----------+------------+
    |  1001   | Karim | Dhaka    |   S01    |    0.15    |
    |  1003   | Sumi  | Khulna   |   S03    |    0.20    |
    +---------+-------+----------+----------+------------+
    ```

    (ii) Count the salesmen by their order id and date
    ```sql
    SELECT   o.sales_id,
             o.Date,
             COUNT(o.Order_id) AS total_orders
    FROM     `Order` o
    GROUP BY o.sales_id, o.Date
    ORDER BY o.sales_id, o.Date;
    ```
    - Grouping by both columns produces one row per salesman per day, with the number of orders taken.

    Sample output
    ```
    +----------+------------+--------------+
    | sales_id | Date       | total_orders |
    +----------+------------+--------------+
    |   S01    | 2018-03-01 |      3       |
    |   S01    | 2018-03-02 |      1       |
    |   S02    | 2018-03-01 |      2       |
    +----------+------------+--------------+
    ```

    If the intent is the number of `distinct salesmen` per date
    ```sql
    SELECT   o.Date, COUNT(DISTINCT o.sales_id) AS salesmen
    FROM     `Order` o
    GROUP BY o.Date;
    ```

    Related useful queries
    ```sql
    -- orders per salesman, with the commission rate
    SELECT   s.Sales_id, s.commission, COUNT(o.Order_id) AS orders
    FROM     Salesman s
    LEFT JOIN `Order` o ON s.Sales_id = o.sales_id
    GROUP BY s.Sales_id, s.commission;

    -- customers who have never placed an order
    SELECT c.Name FROM Customer c
    LEFT JOIN `Order` o ON c.cust_id = o.cust_id
    WHERE  o.Order_id IS NULL;

    -- the salesman handling the most customers
    SELECT   Sales_id, COUNT(*) AS customers FROM Customer
    GROUP BY Sales_id ORDER BY customers DESC LIMIT 1;
    ```
    - Design note: `sales_id` appears in both `Customer` and `Order`, which duplicates the relationship and risks the two disagreeing. A normalised design would keep it in only one place.

70. **Suppose you've two table (Employee, Department) in a Database and Employee table three cell (emp_name, dept_id, salary) also Department table two cell (dept_id, dept_name), now update the salary 10% increase value from Department table. Give the appropriate example.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1175 (ET: N/A)]*

Answer: The salary lives in `Employee`, but the department must be identified through `Department`, so a join is needed inside the UPDATE.

    MySQL — UPDATE with a JOIN
    ```sql
    UPDATE  Employee e
    JOIN    Department d ON e.dept_id = d.dept_id
    SET     e.salary = e.salary * 1.10
    WHERE   d.dept_name = 'IT';
    ```

    Standard SQL — UPDATE with a subquery, portable to Oracle and others
    ```sql
    UPDATE  Employee
    SET     salary = salary * 1.10
    WHERE   dept_id IN (
                SELECT dept_id FROM Department WHERE dept_name = 'IT'
            );
    ```

    PostgreSQL — UPDATE ... FROM
    ```sql
    UPDATE Employee e
    SET    salary = e.salary * 1.10
    FROM   Department d
    WHERE  e.dept_id = d.dept_id
      AND  d.dept_name = 'IT';
    ```

    SQL Server
    ```sql
    UPDATE e
    SET    e.salary = e.salary * 1.10
    FROM   Employee e
    JOIN   Department d ON e.dept_id = d.dept_id
    WHERE  d.dept_name = 'IT';
    ```

    Worked example
    ```
    Before
    +----------+---------+--------+          Department
    | emp_name | dept_id | salary |          +---------+-----------+
    +----------+---------+--------+          | dept_id | dept_name |
    | Karim    |   10    | 50000  |          +---------+-----------+
    | Rahim    |   10    | 60000  |          |   10    | IT        |
    | Sumi     |   20    | 40000  |          |   20    | HR        |
    +----------+---------+--------+          +---------+-----------+

    After the 10 percent raise for IT
    +----------+---------+--------+
    | emp_name | dept_id | salary |
    +----------+---------+--------+
    | Karim    |   10    | 55000  |    <- 50000 × 1.10
    | Rahim    |   10    | 66000  |    <- 60000 × 1.10
    | Sumi     |   20    | 40000  |    <- unchanged
    +----------+---------+--------+
    ```

    Raising every department by 10 percent
    ```sql
    UPDATE Employee SET salary = salary * 1.10;
    ```

    Different raises for different departments, using CASE
    ```sql
    UPDATE Employee e
    JOIN   Department d ON e.dept_id = d.dept_id
    SET    e.salary = e.salary * CASE d.dept_name
                                    WHEN 'IT' THEN 1.10
                                    WHEN 'HR' THEN 1.05
                                    ELSE 1.00
                                 END;
    ```

    Safe practice
    ```sql
    -- 1. check which rows will be affected
    SELECT e.emp_name, e.salary, e.salary * 1.10 AS new_salary
    FROM   Employee e JOIN Department d ON e.dept_id = d.dept_id
    WHERE  d.dept_name = 'IT';

    -- 2. run inside a transaction so it can be undone
    BEGIN;
    UPDATE Employee e JOIN Department d ON e.dept_id = d.dept_id
    SET    e.salary = e.salary * 1.10 WHERE d.dept_name = 'IT';
    SELECT * FROM Employee;          -- verify
    COMMIT;                          -- or ROLLBACK
    ```
    - The `WHERE` clause is the critical part. Omitting it would give every employee in the company the raise, and without a transaction there would be no way back.
    - `salary * 1.10` is preferred to `salary + salary * 0.10` — shorter and less error-prone, though both are correct.

71. **What is the SQL query for showing only the duplicate lists in student (id, name, gpa) table?** *[Agrani Bank Ltd. Officer (ICT) 2017 compact it 1223 (ET: N/A)]*

Answer: Duplicate rows are found by grouping on the columns that define a duplicate and keeping only the groups with a count above one.

    Duplicates by name
    ```sql
    SELECT   name,
             COUNT(*) AS occurrences
    FROM     student
    GROUP BY name
    HAVING   COUNT(*) > 1;
    ```

    Duplicates on both name and GPA
    ```sql
    SELECT   name, gpa, COUNT(*) AS occurrences
    FROM     student
    GROUP BY name, gpa
    HAVING   COUNT(*) > 1;
    ```
    - The columns in `GROUP BY` define what counts as a duplicate. `id` must be excluded, since it is unique by definition and would make every group size 1.

    Showing the full rows of every duplicated student
    ```sql
    SELECT *
    FROM   student
    WHERE  name IN (SELECT name FROM student GROUP BY name HAVING COUNT(*) > 1)
    ORDER  BY name, id;
    ```

    Sample data and output
    ```
    student
    +----+-------+------+
    | id | name  | gpa  |
    +----+-------+------+
    | 1  | Karim | 3.50 |
    | 2  | Rahim | 3.75 |
    | 3  | Karim | 3.50 |
    | 4  | Sumi  | 3.20 |
    | 5  | Rahim | 3.90 |
    | 6  | Karim | 3.50 |
    +----+-------+------+

    Grouped by name
    +-------+-------------+
    | name  | occurrences |
    +-------+-------------+
    | Karim |      3      |
    | Rahim |      2      |
    +-------+-------------+

    Grouped by name and gpa
    +-------+------+-------------+
    | name  | gpa  | occurrences |
    +-------+------+-------------+
    | Karim | 3.50 |      3      |
    +-------+------+-------------+
    ```
    - Rahim appears in the first result but not the second, because his two rows have different GPAs. This shows why the choice of grouping columns matters.

    Self-join alternative
    ```sql
    SELECT DISTINCT s1.*
    FROM   student s1
    JOIN   student s2 ON s1.name = s2.name AND s1.id <> s2.id;
    ```

    Window-function alternative, which also identifies the extra copies
    ```sql
    SELECT * FROM (
        SELECT s.*, COUNT(*) OVER (PARTITION BY name, gpa) AS cnt,
                    ROW_NUMBER() OVER (PARTITION BY name, gpa ORDER BY id) AS rn
        FROM   student s
    ) t
    WHERE cnt > 1;
    ```
    - Rows with `rn > 1` are precisely the ones to delete if the duplicates are to be cleaned up.

    Deleting the duplicates, keeping the lowest id
    ```sql
    DELETE FROM student
    WHERE  id NOT IN (SELECT keep FROM
            (SELECT MIN(id) AS keep FROM student GROUP BY name, gpa) AS t);
    ```
    - Preventing the problem is better than curing it:
    ```sql
    ALTER TABLE student ADD CONSTRAINT uq_student UNIQUE (name, gpa);
    ```

72. **Given a database table with some column** *[BTCL Assistant Manager (Technical) 2017 compact it 1256 (ET: N/A)]*
   a. find out the min salary from table
   b. find out a matched string

    Answer: The table was not printed, so a standard `Employee(emp_id, emp_name, salary, city, designation)` is assumed.

    (a) Minimum salary from the table
    ```sql
    SELECT MIN(salary) AS minimum_salary
    FROM   Employee;
    ```
    - `MIN()` is an aggregate function that returns the smallest value of a column. It ignores NULLs, and without a `GROUP BY` it treats the whole table as one group, so exactly one row is returned.

    To see `who` earns that minimum, the value must be found first and then matched
    ```sql
    SELECT *
    FROM   Employee
    WHERE  salary = (SELECT MIN(salary) FROM Employee);
    ```
    - Using `= (SELECT MIN(...))` returns `all` employees who tie at the lowest salary, which `ORDER BY salary LIMIT 1` would not.

    Minimum per department
    ```sql
    SELECT   dept_name, MIN(salary) AS minimum_salary
    FROM     Employee
    GROUP BY dept_name;
    ```

    The mistake to avoid
    ```sql
    -- WRONG: emp_name is neither grouped nor aggregated
    SELECT emp_name, MIN(salary) FROM Employee;
    ```
    - Strict SQL rejects this. MySQL in its default mode may accept it and return an `arbitrary` name that need not belong to the lowest-paid employee — worse than an error, because the result looks plausible.

    (b) Finding a matched string
    - Exact match, when the whole value is known:
    ```sql
    SELECT * FROM Employee WHERE emp_name = 'Karim';
    ```
    - Pattern match, when only part is known, using `LIKE` with its two wildcards (`%` any sequence, `_` exactly one character):
    ```sql
    SELECT * FROM Employee WHERE emp_name LIKE 'Kar%';   -- starts with Kar
    SELECT * FROM Employee WHERE emp_name LIKE '%im';    -- ends with im
    SELECT * FROM Employee WHERE emp_name LIKE '%ah%';   -- contains ah
    SELECT * FROM Employee WHERE emp_name LIKE '_a%';    -- second letter is a
    SELECT * FROM Employee WHERE emp_name LIKE '_____';  -- exactly 5 characters
    SELECT * FROM Employee WHERE emp_name NOT LIKE 'A%'; -- does not start with A
    ```

    | Pattern | Matches |
    |---|---|
    | `'a%'` | Starts with a |
    | `'%a'` | Ends with a |
    | `'%a%'` | Contains a anywhere |
    | `'_a%'` | Second character is a |
    | `'a_c'` | Three characters, a then anything then c |

    Points worth remembering
    - A `leading` wildcard, as in `LIKE '%im'`, prevents an index on the column from being used and forces a full table scan. `LIKE 'Kar%'` can still use an index because the prefix is fixed.
    - Case sensitivity depends on the column's collation, not on the operator. MySQL's default collation is case-insensitive; PostgreSQL is case-sensitive and provides `ILIKE`.
    - To search for a literal `%` or `_`, escape it: `WHERE code LIKE '50\%%' ESCAPE '\'`.

73. **Probably a SQL query** *[BTCL Assistant Manager (Technical) 2017 compact it 1256 (ET: N/A)]*
   (a) Show the branch name with the minimum balance
   (b) Select all dept_name, roll from Student

    Answer:

    (a) Branch name with the minimum balance
    ```sql
    SELECT  branch_name, balance
    FROM    Account
    WHERE   balance = (SELECT MIN(balance) FROM Account);
    ```
    - The subquery finds the smallest balance in the table; the outer query returns the branch or branches holding it.
    - Using `= (SELECT MIN(...))` correctly returns `all` branches if several tie at the lowest balance.

    Shorter alternative
    ```sql
    SELECT branch_name, balance
    FROM   Account
    ORDER  BY balance ASC
    LIMIT  1;
    ```
    - Simpler, but returns only `one` row even when there is a tie, so it is not strictly equivalent.

    If the balance is a total held per branch
    ```sql
    SELECT   branch_name, SUM(balance) AS total_balance
    FROM     Account
    GROUP BY branch_name
    ORDER BY total_balance ASC
    LIMIT 1;
    ```
    - Here the branch with the smallest total deposits is wanted, so the balances must be summed per branch first.

    Sample output
    ```
    Account
    +---------+-------------+---------+
    | acc_no  | branch_name | balance |
    +---------+-------------+---------+
    |  A101   | Dhanmondi   |  50000  |
    |  A102   | Uttara      |  12000  |
    |  A103   | Gulshan     |  75000  |
    |  A104   | Uttara      |  30000  |
    +---------+-------------+---------+

    (a) minimum single balance -> Uttara, 12000
    per-branch totals: Dhanmondi 50000, Uttara 42000, Gulshan 75000
        -> smallest total is Uttara, 42000
    ```

    (b) All dept_name and roll from Student
    ```sql
    SELECT  dept_name, roll
    FROM    Student;
    ```
    - Only the two requested columns are listed, so `SELECT *` would be wrong.

    Common refinements
    ```sql
    -- unique department and roll combinations
    SELECT DISTINCT dept_name, roll FROM Student;

    -- just the list of departments
    SELECT DISTINCT dept_name FROM Student;

    -- sorted by department, then by roll
    SELECT dept_name, roll FROM Student ORDER BY dept_name, roll;

    -- one department only
    SELECT dept_name, roll FROM Student WHERE dept_name = 'CSE';

    -- how many students in each department
    SELECT   dept_name, COUNT(roll) AS students
    FROM     Student
    GROUP BY dept_name;
    ```
    - Note that `DISTINCT` applies to the whole selected row, not to a single column: `SELECT DISTINCT dept_name, roll` removes duplicate `pairs`, which for a unique roll number removes nothing at all.

74. **Write a SQL query to get second highest salary from Employee table.** *[BCC Assistant Programmer 2017 compact it 1257 (ET: N/A)]*

Answer: The second highest salary is the maximum of everything strictly below the maximum.

    Method 1 — nested MAX, the classic answer
    ```sql
    SELECT MAX(salary) AS second_highest_salary
    FROM   Employee
    WHERE  salary < (SELECT MAX(salary) FROM Employee);
    ```
    - The subquery finds the highest salary; the outer query finds the highest value below it.
    - Duplicates cause no problem: if three employees share the top salary, `<` excludes all of them and the genuine second distinct salary is returned.
    - If no second salary exists, it returns `NULL` rather than raising an error.

    Method 2 — LIMIT with OFFSET
    ```sql
    SELECT DISTINCT salary
    FROM   Employee
    ORDER  BY salary DESC
    LIMIT  1 OFFSET 1;
    ```
    - `DISTINCT` is essential. Without it, a tie for first place would leave the second row still holding the top salary.
    - Oracle and SQL Server use `OFFSET 1 ROWS FETCH NEXT 1 ROWS ONLY`.

    Method 3 — DENSE_RANK, the general Nth-highest solution
    ```sql
    SELECT DISTINCT salary FROM (
        SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
        FROM   Employee
    ) t
    WHERE rnk = 2;
    ```
    - Changing `rnk = 2` to `rnk = N` gives the Nth highest, which is why this version is worth memorising.
    - `DENSE_RANK` rather than `RANK`: with salaries 95000, 95000, 90000, RANK assigns 1, 1, 3 and no row has rank 2 at all, whereas DENSE_RANK assigns 1, 1, 2 and correctly returns 90000.

    Method 4 — correlated subquery
    ```sql
    SELECT salary FROM Employee e1
    WHERE  1 = (SELECT COUNT(DISTINCT e2.salary) FROM Employee e2 WHERE e2.salary > e1.salary);
    ```
    - Reads as: exactly one distinct salary is higher than this one.

    To return the employee as well as the amount
    ```sql
    SELECT emp_name, salary
    FROM   Employee
    WHERE  salary = (SELECT MAX(salary) FROM Employee
                     WHERE salary < (SELECT MAX(salary) FROM Employee));
    ```

    Worked example
    ```
    Employee salaries: 90000, 90000, 75000, 60000

    Highest        = 90000
    Second highest = 75000   (not 90000 — the duplicate must not count)
    ```

    Comparison

    | Method | Handles ties | Portable | Extends to Nth |
    |---|---|---|---|
    | Nested MAX | Yes | Everywhere | Awkward |
    | DISTINCT with LIMIT/OFFSET | Yes | Syntax varies | Easily |
    | `DENSE_RANK` | Yes | Modern systems | `Best` |
    | Correlated COUNT | Yes | Everywhere | Change the count |

75. **Which modifier should be used to remove duplicate rows in SQL query?** *[DESCO Assistant Engineer (CSE) 2016 compact it 1266 (ET: N/A)]*

Answer: The modifier used to remove duplicate rows is `DISTINCT`.

    - It is placed immediately after `SELECT` and eliminates duplicate rows from the result set, returning only unique combinations of the selected columns.

    ```sql
    SELECT DISTINCT department FROM Employee;
    ```

    Example
    ```
    Employee
    +--------+----------+------------+
    | emp_id | emp_name | department |
    +--------+----------+------------+
    |   1    | Karim    | IT         |
    |   2    | Rahim    | HR         |
    |   3    | Sumi     | IT         |
    |   4    | Nabil    | Accounts   |
    |   5    | Jamil    | HR         |
    +--------+----------+------------+

    SELECT department FROM Employee;            SELECT DISTINCT department FROM Employee;
    +------------+                              +------------+
    | IT         |                              | IT         |
    | HR         |                              | HR         |
    | IT         |                              | Accounts   |
    | Accounts   |                              +------------+
    | HR         |                                  3 rows
    +------------+
        5 rows
    ```

    The important rule about several columns
    ```sql
    SELECT DISTINCT department, designation FROM Employee;
    ```
    - `DISTINCT` applies to the `entire selected row`, not to one column. This returns unique `combinations` of department and designation, so IT/Manager and IT/Developer are both kept.
    - Writing `SELECT DISTINCT(department), designation` does not change this — the parentheses are cosmetic and the DISTINCT still covers both columns. That is a frequent misunderstanding.

    Related uses
    ```sql
    -- count the distinct values
    SELECT COUNT(DISTINCT department) FROM Employee;

    -- distinct values inside an aggregate
    SELECT SUM(DISTINCT salary) FROM Employee;

    -- UNION removes duplicates automatically; UNION ALL keeps them
    SELECT name FROM TableA UNION     SELECT name FROM TableB;   -- de-duplicated
    SELECT name FROM TableA UNION ALL SELECT name FROM TableB;   -- duplicates kept
    ```

    Points worth knowing
    - The opposite of `DISTINCT` is `ALL`, which is the default and need not be written: `SELECT ALL department` is identical to `SELECT department`.
    - `DISTINCT` treats all NULLs as equal to one another, so a column containing several NULLs yields a single NULL row.
    - It has a performance cost, because the database must sort or hash the result to detect duplicates. If duplicates arise from a badly written join, fixing the join is better than masking the problem with DISTINCT.
    - `GROUP BY department` produces the same rows as `SELECT DISTINCT department`, but GROUP BY is intended for aggregation and DISTINCT for de-duplication.

76. **(b) Consider the following database schema** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 74]]*
employee (employee_name, street, city) works (employee_name, company_name, salary) company (employee_name, city) Write the SQL commands to perform the following operations: (i) Find the names of all employees who live in the city 'Dhaka'. (ii) Find the names of all employees whose salary in greater than BDT 1,00,000. (iii) Find the names of all employees who live in 'Dhaka' and whose salary in less than 1,00,000.

   Answer: All three parts query the same two tables, so the first step is to notice which table holds which column.
   ```
      employee(employee_name, street, city)     <- city lives here
      works(employee_name, company_name, salary) <- salary lives here
   ```
   Parts (i) and (ii) need only one table each. Part (iii) needs **both**, so it needs a join.

   **(i) Employees who live in 'Dhaka'**
   ```sql
   SELECT employee_name
   FROM employee
   WHERE city = 'Dhaka';
   ```
   `city` is in `employee`, so no join is needed.

   **(ii) Employees whose salary is greater than BDT 1,00,000**
   ```sql
   SELECT employee_name
   FROM works
   WHERE salary > 100000;
   ```
   `salary` is in `works`, so again one table is enough.

   **(iii) Employees who live in 'Dhaka' AND earn less than 1,00,000**
   ```sql
   SELECT e.employee_name
   FROM employee e
   JOIN works w ON e.employee_name = w.employee_name
   WHERE e.city = 'Dhaka'
     AND w.salary < 100000;
   ```
   Here the condition spans two tables — `city` from `employee`, `salary` from `works` — so they must be joined on the common column `employee_name`.

   Dry run of part (iii)
   ```
      employee                       works
      employee_name | city           employee_name | salary
      --------------+--------        --------------+--------
      Karim         | Dhaka          Karim         |  80000
      Rahim         | Dhaka          Rahim         | 150000
      Jolil         | Khulna         Jolil         |  60000

      After JOIN    : Karim/80000, Rahim/150000, Jolil/60000
      city='Dhaka'  : Karim, Rahim
      salary<100000 : Karim

      Result : Karim
   ```

   The same query written with a sub-query instead of a join
   ```sql
   SELECT employee_name
   FROM employee
   WHERE city = 'Dhaka'
     AND employee_name IN (
         SELECT employee_name FROM works WHERE salary < 100000
     );
   ```

   Points to note
   - Use table aliases (`e`, `w`) once two tables are involved. They shorten the query and become **required** when the same column name exists in both tables, as `employee_name` does here.
   - Write the number as `100000`, not `1,00,000` — SQL does not accept commas inside a numeric literal.

77. **SQL to find duplicate names from employee Table.** *[Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15 [bitbox it book 91]]*

   Answer: Duplicates are found by **grouping** on the column that should be unique, then keeping only the groups that appear more than once.

   ```sql
   SELECT name, COUNT(*) AS duplicate_count
   FROM employee
   GROUP BY name
   HAVING COUNT(*) > 1;
   ```

   How it works, step by step
   ```
      1. GROUP BY name  : collect all rows sharing the same name
                          into one group
      2. COUNT(*)       : count how many rows are in each group
      3. HAVING > 1     : keep only the groups with more than one row
                          - those are the duplicates
   ```
   `HAVING` is used rather than `WHERE`, because `WHERE` filters individual rows **before** grouping, and `COUNT(*)` does not exist at that stage. SQL evaluates `FROM → WHERE → GROUP BY → HAVING → SELECT`.

   Dry run
   ```
      employee                        Result
      emp_id | name                   name  | duplicate_count
      -------+-------                 ------+----------------
        1    | Karim                  Karim |       2
        2    | Rahim
        3    | Karim   <- duplicate
        4    | Jolil
   ```

   Showing the full duplicate rows, not just the names
   ```sql
   SELECT * FROM employee
   WHERE name IN (
       SELECT name FROM employee GROUP BY name HAVING COUNT(*) > 1
   );
   ```

   Duplicates across several columns
   ```sql
   SELECT name, dept_id, COUNT(*)
   FROM employee
   GROUP BY name, dept_id
   HAVING COUNT(*) > 1;
   ```

   Deleting the duplicates, keeping the row with the lowest id
   ```sql
   DELETE FROM employee
   WHERE emp_id NOT IN (
       SELECT MIN(emp_id) FROM (SELECT * FROM employee) AS t
       GROUP BY name
   );
   ```
   The inner `SELECT * FROM employee AS t` wrapper is needed in MySQL, which does not allow a `DELETE` to read directly from the table being deleted from.

   Points to note
   - The best cure is prevention: if `name` should never repeat, declare it `UNIQUE` so the duplicate can never be inserted in the first place.

78. **Given a table Sales (sales_id, salesman, region, sales_amount, sales_date), Write an SQL query to: Display sales_id, region, and MAX(sales_amount), Where the average sales_amount > 50000 and each region has at least 5 sales.** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 226]]*

   Answer: The question asks for two different conditions, and they go in **different clauses** — one before grouping and one after.

   ```sql
   SELECT region,
          MAX(sales_amount) AS max_sales
   FROM Sales
   GROUP BY region
   HAVING AVG(sales_amount) > 50000
      AND COUNT(*) >= 5;
   ```

   Why the query is written this way
   ```
      "each region has at least 5 sales"  -> COUNT(*) >= 5   -> HAVING
      "the average sales_amount > 50000"  -> AVG(...) > 50000 -> HAVING

      Both are conditions on an AGGREGATE of the group, so BOTH
      belong in HAVING, not WHERE. WHERE runs before grouping,
      when AVG and COUNT do not yet exist.
   ```
   SQL evaluates its clauses in this order:
   ```
      FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY
   ```

   A note on `sales_id`
   The question asks to display `sales_id`, but the query groups by `region`. A group holds **many** `sales_id` values, so a single one cannot be shown — this is the classic "column not in GROUP BY" error. There are two correct readings:

   **Reading A — show the region's maximum only** (the query above). This is what the aggregate conditions imply.

   **Reading B — also show *which* sale was the maximum.** Then a window function is needed:
   ```sql
   SELECT sales_id, region, sales_amount AS max_sales
   FROM (
       SELECT s.*,
              RANK()  OVER (PARTITION BY region ORDER BY sales_amount DESC) AS rnk,
              AVG(sales_amount) OVER (PARTITION BY region) AS avg_amt,
              COUNT(*)          OVER (PARTITION BY region) AS cnt
       FROM Sales s
   ) t
   WHERE rnk = 1 AND avg_amt > 50000 AND cnt >= 5;
   ```

   Dry run of the main query
   ```
      Sales
      region | sales_amount          region | count | avg    | max
      -------+-------------          -------+-------+--------+-------
      North  |  60000                North  |   5   | 62000  | 80000  KEEP
      North  |  80000  (5 rows)      South  |   3   | 70000  | 90000  drop - only 3
      South  |  90000  (3 rows)      East   |   6   | 30000  | 40000  drop - avg too low
      East   |  40000  (6 rows)

      Result : North | 80000
   ```

   Points to note
   - Put a condition in `WHERE` whenever it is about a **single row**, and in `HAVING` only when it is about an **aggregate of the group**. Filtering early in `WHERE` is faster, because fewer rows reach the grouping stage.

79. **Write an SQL query to get duplicate names from the employee table.** *[Bangladesh Computer Council (BCC) Post: AP/TW Mark: 4*10=40; Date: 18 Oct 2025 [bitbox it book 242]]*

   Answer: Duplicates are found by **grouping** on the column that should be unique, then keeping only the groups that occur more than once.

   ```sql
   SELECT employee_name, COUNT(*) AS occurrence_count
   FROM employee
   GROUP BY employee_name
   HAVING COUNT(*) > 1;
   ```

   How it works
   ```
      1. GROUP BY employee_name : rows with the same name form one group
      2. COUNT(*)               : how many rows in each group
      3. HAVING COUNT(*) > 1    : keep only groups with more than one row
   ```
   `HAVING` is required instead of `WHERE`, because `WHERE` filters individual rows **before** grouping, when `COUNT(*)` does not yet exist. The clause order is `FROM → WHERE → GROUP BY → HAVING → SELECT`.

   Dry run
   ```
      employee                         Result
      emp_id | employee_name           employee_name | occurrence_count
      -------+---------------          --------------+-----------------
        1    | Karim                   Karim         |        3
        2    | Rahim                   Rahim         |        2
        3    | Karim
        4    | Jolil
        5    | Karim
        6    | Rahim
   ```

   Variations worth knowing
   ```sql
   -- show the full duplicate rows, not just the names
   SELECT * FROM employee
   WHERE employee_name IN (
       SELECT employee_name FROM employee
       GROUP BY employee_name HAVING COUNT(*) > 1
   );

   -- duplicates on a combination of columns
   SELECT employee_name, dept_id, COUNT(*)
   FROM employee
   GROUP BY employee_name, dept_id
   HAVING COUNT(*) > 1;

   -- just count how many names are duplicated
   SELECT COUNT(*) FROM (
       SELECT employee_name FROM employee
       GROUP BY employee_name HAVING COUNT(*) > 1
   ) t;
   ```

   Points to note
   - This `GROUP BY ... HAVING COUNT(*) > 1` pattern is the standard way to find duplicates on **any** column in **any** table. It is worth memorising as a shape, not as one query.
   - If the column should genuinely never repeat, declare it `UNIQUE` so the duplicate can never be stored at all.

80. **Consider the following schema:** *[North-West Power Generation Company Limited Assistant Manager (ICT); Date: 24 Feburary, 2024 Exam taker: BUET; GK:60, Written:40 [bitbox it book 371-372]]*
Product(pid, name, price, category, maker_cid) Purchase(buyer-ssn, seller-ssn, store, pid) Company(cid, name, stock_price, country) Person(ssn, name, phone_number, city) In purchase: buyer-ssn, seller-ssn are foreign keys in person, pid is foreign key in Product; In Product maker-cid is a foreign key in Company. Write the following queries in SQL: (a) Find names of people who bought American Products. (b) Find total numbers and sum of products that are sold in the city where they are manufactured.

Answer:

    (a) Names of people who bought American products:
    ```sql
    SELECT DISTINCT pe.name
    FROM Person pe
    JOIN Purchase pu ON pe.ssn = pu.buyer_ssn
    JOIN Product pr ON pu.pid = pr.pid
    JOIN Company c ON pr.maker_cid = c.cid
    WHERE c.country = 'USA';
    ```

    (b) Total quantity and total price of products sold in the same city where manufactured:
    ```sql
    SELECT COUNT(pu.pid) AS total_products_sold, 
           SUM(pr.price) AS total_sales_value
    FROM Purchase pu
    JOIN Product pr ON pu.pid = pr.pid
    JOIN Company c ON pr.maker_cid = c.cid
    JOIN Person seller ON pu.seller_ssn = seller.ssn
    WHERE seller.city = c.city;
    ```

81. **Answer the following Questions** *[National Skills Development Authority – NSDA Post: Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:90 GK:60, T:30 [bitbox it book 376]]*
a) Write a SQL Query to find the duplicate phone number of employee table. b) Write a SQL query to find the Second largest salary from Employee table.

   Answer: **a) Find the duplicate phone numbers in the employee table**

   Duplicates are found by grouping on the column that should be unique, then keeping only the groups occurring more than once.
   ```sql
   SELECT phone, COUNT(*) AS duplicate_count
   FROM employee
   GROUP BY phone
   HAVING COUNT(*) > 1;
   ```
   ```
      employee                       Result
      emp_id | name  | phone         phone      | duplicate_count
      -------+-------+-----------    -----------+----------------
        1    | Karim | 01711111111   01711111111|       2
        2    | Rahim | 01722222222
        3    | Jolil | 01711111111   <- duplicate
   ```
   `HAVING` is used instead of `WHERE` because `WHERE` filters rows **before** grouping, when `COUNT(*)` does not yet exist.

   To see the full rows rather than just the numbers:
   ```sql
   SELECT * FROM employee
   WHERE phone IN (
       SELECT phone FROM employee GROUP BY phone HAVING COUNT(*) > 1
   );
   ```

   **b) Find the second largest salary from the employee table**

   Method 1 — the sub-query method (works everywhere)
   ```sql
   SELECT MAX(salary) AS second_highest
   FROM employee
   WHERE salary < (SELECT MAX(salary) FROM employee);
   ```
   The inner query finds the highest salary; the outer finds the highest salary still **below** that — which is the second highest.

   Method 2 — `LIMIT` with `OFFSET` (MySQL, PostgreSQL)
   ```sql
   SELECT DISTINCT salary FROM employee
   ORDER BY salary DESC
   LIMIT 1 OFFSET 1;
   ```
   `DISTINCT` matters here: without it, two employees on the top salary would make the second row still the *highest* salary.

   Method 3 — a window function (all modern databases)
   ```sql
   SELECT salary FROM (
       SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
       FROM employee
   ) t WHERE rnk = 2;
   ```

   Dry run
   ```
      salary : 90000, 85000, 85000, 70000, 50000

      inner query  : MAX(salary)                = 90000
      outer query  : MAX(salary) WHERE < 90000  = 85000

      Result : 85000     (correct - duplicates handled properly)
   ```

   Points to note
   - Use `DENSE_RANK`, not `ROW_NUMBER`, when two employees sharing a salary should share the same rank.
   - If every employee earns the same salary, all three methods correctly return `NULL` or no row, because no second-highest value exists.

82. **There are Given 4 tables, Customer, Products, Order, Order Details of Ecommerce company. From the relation find out the following queries.** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5*8=40 [bitbox it book 387]]*
i) Find first name of all customer whose order type is as ‘B’ on March 15, 2024. ii) Find total sum of monetary money of order between March 01, 2024 and march 15, 2024.

   Answer: Both parts need a join, because the filter and the answer live in different tables.

   The assumed schema (the standard e-commerce shape)
   ```
      Customer(customer_id, first_name, last_name, email, city)
      Products(product_id, product_name, unit_price)
      Order(order_id, customer_id, order_date, order_type)
      Order_Details(order_id, product_id, quantity, unit_price)
   ```

   **(i) First names of customers whose order type is 'B' on 15 March 2024**
   ```sql
   SELECT DISTINCT c.first_name
   FROM Customer c
   JOIN `Order` o ON c.customer_id = o.customer_id
   WHERE o.order_type = 'B'
     AND o.order_date = '2024-03-15';
   ```
   - `first_name` is in `Customer`, but `order_type` and `order_date` are in `Order`, so the two must be joined on `customer_id`.
   - `DISTINCT` is needed because one customer may have placed several type-'B' orders that day, and the name should appear once.

   If `order_date` is stored as a `DATETIME` rather than a `DATE`, compare a range instead, so the time part does not exclude rows:
   ```sql
   WHERE o.order_date >= '2024-03-15' AND o.order_date < '2024-03-16'
   ```

   **(ii) Total monetary value of orders between 1 and 15 March 2024**
   ```sql
   SELECT SUM(od.quantity * od.unit_price) AS total_amount
   FROM `Order` o
   JOIN Order_Details od ON o.order_id = od.order_id
   WHERE o.order_date BETWEEN '2024-03-01' AND '2024-03-15';
   ```
   - The money is **not** stored directly — it is `quantity × unit_price` for each line, summed across all lines.
   - `Order` holds the date; `Order_Details` holds the amounts, so they must be joined on `order_id`.
   - `BETWEEN` is inclusive of both end dates.

   Dry run of part (ii)
   ```
      Order                          Order_Details
      order_id | order_date          order_id | quantity | unit_price
      ---------+------------         ---------+----------+-----------
        5001   | 2024-03-05            5001   |    2     |   1500
        5002   | 2024-03-12            5001   |    1     |    800
        5003   | 2024-03-20            5002   |    3     |   1000

      In range (01-15 March) : orders 5001 and 5002
      5001 : 2x1500 + 1x800 = 3800
      5002 : 3x1000         = 3000
                              ------
      total_amount          = 6800     (order 5003 excluded - out of range)
   ```

   A useful extension — the total per order
   ```sql
   SELECT o.order_id, SUM(od.quantity * od.unit_price) AS order_total
   FROM `Order` o
   JOIN Order_Details od ON o.order_id = od.order_id
   WHERE o.order_date BETWEEN '2024-03-01' AND '2024-03-15'
   GROUP BY o.order_id;
   ```

   Points to note
   - `Order` is a **reserved word** in SQL (from `ORDER BY`), so it must be quoted — backticks in MySQL, double quotes in PostgreSQL — or the table should be named `Orders`.
   - `unit_price` is deliberately stored in `Order_Details` as well as in `Products`, because the product's price may change later and an old invoice must keep the price actually charged that day.

83. **Given the Student and Course tables:** *[ICB Securities Trading Company Limited Assistant Programmer 27.06.2026 debug it (ET: N/A)]*
a. Find student information. b. Find the courses and the number of students where enrollment is less than or equal to 30.

   Answer: The exact column names were not printed, so the standard shape is assumed:
   ```
      Student(student_id, name, dept, enrollment_date, course_id)
      Course(course_id, course_name, credit)
   ```

   **a) Find student information**

   To show every column of every student:
   ```sql
   SELECT * FROM Student;
   ```
   To show chosen columns, which is better practice:
   ```sql
   SELECT student_id, name, dept
   FROM Student
   ORDER BY student_id;
   ```
   To show each student together with the course they are enrolled in, the two tables must be joined:
   ```sql
   SELECT s.student_id, s.name, s.dept, c.course_name
   FROM Student s
   JOIN Course c ON s.course_id = c.course_id;
   ```

   **b) Courses and the number of students, where enrolment is 30 or fewer**
   ```sql
   SELECT c.course_name,
          COUNT(s.student_id) AS enrolled_students
   FROM Course c
   JOIN Student s ON c.course_id = s.course_id
   GROUP BY c.course_id, c.course_name
   HAVING COUNT(s.student_id) <= 30;
   ```

   Why it is written this way
   ```
      "the number of students"        -> COUNT(...)  with GROUP BY course
      "where enrollment <= 30"        -> a condition on the COUNT
                                      -> so it belongs in HAVING, not WHERE

      WHERE runs BEFORE grouping, when COUNT does not yet exist.
      Clause order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT
   ```

   Dry run
   ```
      Course                  Student (count per course)
      course_id | course_name    CSE101 -> 25 students
      ----------+------------    CSE102 -> 45 students
      CSE101    | DBMS           CSE103 -> 12 students
      CSE102    | OS
      CSE103    | Networking

      After GROUP BY : DBMS 25, OS 45, Networking 12
      After HAVING   : DBMS 25, Networking 12     (OS dropped, 45 > 30)
   ```

   Including courses with **zero** students
   The `JOIN` above silently drops any course nobody enrolled in. A `LEFT JOIN` keeps them:
   ```sql
   SELECT c.course_name, COUNT(s.student_id) AS enrolled_students
   FROM Course c
   LEFT JOIN Student s ON c.course_id = s.course_id
   GROUP BY c.course_id, c.course_name
   HAVING COUNT(s.student_id) <= 30;
   ```
   Note `COUNT(s.student_id)` rather than `COUNT(*)`: with a `LEFT JOIN`, `COUNT(*)` would count the padded `NULL` row and report 1 instead of 0.

   Points to note
   - `GROUP BY c.course_id, c.course_name` includes the id because two courses could share a name — grouping on the name alone would merge them wrongly.
   - In reality a student takes many courses, so a junction table `Enrollment(student_id, course_id)` would sit between the two, and the join would go through it.

84. **Consider a database table named Student with the following attributes: student_name (name of the student), gender (gender, M or F), class_code (class identifier) and test_score (marks obtained in the test).** *[BPDB Assistant Engineer (CSE) 09.10.2026 (ET: N/A)]*
(i) Retrieve all details of male students who were absent from the test. (ii) Retrieve the names and marks of all students who passed the examination, considering that a student passes if test_score > 40. (iii) Display the minimum, average and maximum test scores for each class.

    ```
       Student (student_name, gender, class_code, test_score)
    ```

    Answer (i): A student who was absent has no mark recorded, so test_score is NULL. A NULL must be tested with IS NULL, never with = NULL.
    ```sql
    SELECT *
    FROM   Student
    WHERE  gender = 'M'
      AND  test_score IS NULL;
    ```

    Answer (ii): Passed means test_score > 40. Rows holding NULL drop out automatically, because any comparison with NULL is unknown.
    ```sql
    SELECT student_name, test_score
    FROM   Student
    WHERE  test_score > 40;
    ```

    Answer (iii): For each class means GROUP BY class_code, with the aggregate functions applied inside every group.
    ```sql
    SELECT class_code,
           MIN(test_score) AS Minimum_Score,
           AVG(test_score) AS Average_Score,
           MAX(test_score) AS Maximum_Score
    FROM   Student
    GROUP  BY class_code;
    ```

    - In query (iii) every column of the SELECT list is either in the GROUP BY clause or inside an aggregate function, which is the rule for a valid grouped query.
    - MIN, AVG and MAX skip NULL values, so absent students do not pull the class average down.


85. **Write an SQL query to retrieve employees whose salary is greater than the average salary of their respective department from an employees table (Columns: employee_id, name, salary, department).** *[Combined Bank Assistant Network Engineer 16-10-2026]*

   Answer: The tricky part is that the comparison value — the department average — is **different for every row**. So a plain `WHERE salary > AVG(salary)` cannot work; the average must be computed **per department**.

   Method 1 — correlated sub-query (works in every database)
   ```sql
   SELECT employee_id, name, salary, department
   FROM employees e
   WHERE salary > (
       SELECT AVG(salary)
       FROM employees
       WHERE department = e.department
   );
   ```
   - The inner query is `correlated`: it refers to `e.department` from the outer row, so it is re-evaluated for **each** employee, giving that employee's own department average.

   Method 2 — join against a grouped sub-query (usually faster)
   ```sql
   SELECT e.employee_id, e.name, e.salary, e.department
   FROM employees e
   JOIN (
       SELECT department, AVG(salary) AS dept_avg
       FROM employees
       GROUP BY department
   ) d ON e.department = d.department
   WHERE e.salary > d.dept_avg;
   ```
   Here the averages are computed **once** per department, then joined — rather than recomputed for every row.

   Method 3 — a window function (all modern databases)
   ```sql
   SELECT employee_id, name, salary, department
   FROM (
       SELECT e.*,
              AVG(salary) OVER (PARTITION BY department) AS dept_avg
       FROM employees e
   ) t
   WHERE salary > dept_avg;
   ```
   `AVG(...) OVER (PARTITION BY department)` attaches each department's average to every row of that department, without collapsing the rows.

   Dry run
   ```
      employees
      employee_id | name  | salary | department
      ------------+-------+--------+-----------
          1       | Karim |  60000 | IT
          2       | Rahim |  40000 | IT
          3       | Jolil |  80000 | HR
          4       | Salma |  60000 | HR

      Department averages :  IT = (60000+40000)/2 = 50000
                             HR = (80000+60000)/2 = 70000

      Karim 60000 > 50000  -> KEEP
      Rahim 40000 > 50000  -> drop
      Jolil 80000 > 70000  -> KEEP
      Salma 60000 > 70000  -> drop

      Result : Karim (IT), Jolil (HR)
   ```

   Points to note
   - A common wrong answer is `WHERE salary > AVG(salary)`. That fails for two reasons: an aggregate cannot appear in `WHERE` at all, and it would compare against the **company-wide** average rather than each department's.
   - Of the three, Method 3 is usually the clearest and Method 2 the fastest on a large table; Method 1 is the most portable to older databases.

### SQL Output Analysis & Query Tracing (8)

1. **Given the following two tables (Students and Marks) in a database, write down the output of the given SQL queries and write down the SQL queries for the outputs:** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1344 (ET: N/A)]*

| Students |  |
|---|---|
| StudentId | StudentName |
| 1 | Mr. A |
| 2 | Mr. B |
| 3 | Mr. C |
| 4 | Mr. D |

| Marks |  |  |
|---|---|---|
| StudentId | Subject | Mark |
| 1 | Math | 70 |
| 2 | Math | 90 |
| 3 | Math | 30 |
| 1 | Bangali | 50 |
| 2 | Bangali | 60 |
| 3 | Bangali | 70 |
| 1 | Physics | 80 |
| 2 | Physics | 70 |
| 3 | Physics | 60 |

 * **(i) SELECT Count (*) FROM Students S LEFT JOIN Marks M;**
 * **(ii) SELECT StudentName From Students S JOIN Marks M**
**ON S.StudentId=M.StudentId GROUP BY S.StudentId, S.StudentName HAVING SUM (Mark)>=200;**
 * **(iii) List all the students name and number of subjects they have completed.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1345 (ET: N/A)]*
 * **(iv) List all the students who have not completed any subject.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1345 (ET: N/A)]*
 * **(v) List all the subject names.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1345 (ET: N/A)]*

    Answer:

    The data
    ```
    Students                    Marks
    +-----------+-------------+ +-----------+---------+------+
    | StudentId | StudentName | | StudentId | Subject | Mark |
    +-----------+-------------+ +-----------+---------+------+
    |     1     | Mr. A       | |     1     | Math    |  70  |
    |     2     | Mr. B       | |     2     | Math    |  90  |
    |     3     | Mr. C       | |     3     | Math    |  30  |
    |     4     | Mr. D       | |     1     | Bangali |  50  |
    +-----------+-------------+ |     2     | Bangali |  60  |
                                |     3     | Bangali |  70  |
       4 rows                   |     1     | Physics |  80  |
                                |     2     | Physics |  70  |
                                |     3     | Physics |  60  |
                                +-----------+---------+------+
                                      9 rows
    ```

    (i) `SELECT Count(*) FROM Students S LEFT JOIN Marks M;`

    - Strictly, this statement is `invalid` in most database systems: a `LEFT JOIN` requires an `ON` or `USING` clause. MySQL, PostgreSQL, Oracle and SQL Server all raise a syntax error.
    - If it is read as the intended `cross join` (every row of one table paired with every row of the other), the count is:
    ```
    4 × 9 = 36
    ```
    - `Answer: 36` (as a cross join), and a syntax error if executed literally as written.

    (ii)
    ```sql
    SELECT StudentName FROM Students S JOIN Marks M
    ON S.StudentId = M.StudentId
    GROUP BY S.StudentId, S.StudentName
    HAVING SUM(Mark) >= 200;
    ```
    Working out each student's total
    ```
    Mr. A : 70 + 50 + 80 = 200   -> 200 >= 200  ✓
    Mr. B : 90 + 60 + 70 = 220   -> 220 >= 200  ✓
    Mr. C : 30 + 70 + 60 = 160   -> 160 >= 200  ✗
    Mr. D : no rows in Marks, so an inner join drops him entirely
    ```
    Output
    ```
    +-------------+
    | StudentName |
    +-------------+
    | Mr. A       |
    | Mr. B       |
    +-------------+
    ```

    (iii) All student names and the number of subjects completed
    ```sql
    SELECT   S.StudentName,
             COUNT(M.Subject) AS Subjects_Completed
    FROM     Students S
    LEFT JOIN Marks  M ON S.StudentId = M.StudentId
    GROUP BY S.StudentId, S.StudentName;
    ```
    - A `LEFT JOIN` is essential so that Mr. D still appears. `COUNT(M.Subject)` counts non-NULL values, so it correctly returns 0 for him — whereas `COUNT(*)` would wrongly return 1.
    ```
    +-------------+--------------------+
    | StudentName | Subjects_Completed |
    +-------------+--------------------+
    | Mr. A       |         3          |
    | Mr. B       |         3          |
    | Mr. C       |         3          |
    | Mr. D       |         0          |
    +-------------+--------------------+
    ```

    (iv) Students who have not completed any subject
    ```sql
    SELECT   S.StudentName
    FROM     Students S
    LEFT JOIN Marks  M ON S.StudentId = M.StudentId
    WHERE    M.StudentId IS NULL;
    ```
    - The `LEFT JOIN ... WHERE ... IS NULL` pattern is the standard way to find rows in one table with no match in another.
    ```
    +-------------+
    | StudentName |
    +-------------+
    | Mr. D       |
    +-------------+
    ```
    Equivalent forms
    ```sql
    SELECT StudentName FROM Students
    WHERE  StudentId NOT IN (SELECT StudentId FROM Marks);

    SELECT StudentName FROM Students S
    WHERE  NOT EXISTS (SELECT 1 FROM Marks M WHERE M.StudentId = S.StudentId);
    ```

    (v) All the subject names
    ```sql
    SELECT DISTINCT Subject FROM Marks;
    ```
    ```
    +---------+
    | Subject |
    +---------+
    | Math    |
    | Bangali |
    | Physics |
    +---------+
    ```
    - `DISTINCT` is necessary, since each subject appears three times in the Marks table.

2. **How many row will return when we do i) Inner Join ii) Left Outer Join iii) Right Outer join and v) Full Outer join.** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 392 (ET: BUET)]*

Answer: The number of rows each join returns depends entirely on how many rows match. Using the two tables from the accompanying question:

    The data
    ```
    Customers (5 rows)              Orders (5 rows)
    +----+------------+             +----------+--------+-------------+
    | ID | First name |             | Order id | Amount | Customer id |
    +----+------------+             +----------+--------+-------------+
    | 1  | Rahim      |             |    1     |  200   |     10      |
    | 2  | Karim      |             |    2     |  500   |      3      |
    | 3  | Belal      |             |    3     |  300   |      6      |
    | 4  | Rony       |             |    4     |  800   |      5      |
    | 5  | Helal      |             |    5     |  150   |      8      |
    +----+------------+             +----------+--------+-------------+

    Matching pairs: customer 3 with order 2, and customer 5 with order 4  -> 2 matches
    Unmatched customers: 1, 2, 4                                          -> 3 rows
    Unmatched orders   : 1, 3, 5 (customer ids 10, 6, 8)                   -> 3 rows
    ```

    Results

    | # | Join type | Rows | Reason |
    |---|---|---|---|
    | i | `INNER JOIN` | `2` | Only the matching pairs |
    | ii | `LEFT OUTER JOIN` | `5` | 2 matched + 3 unmatched customers |
    | iii | `RIGHT OUTER JOIN` | `5` | 2 matched + 3 unmatched orders |
    | iv | `FULL OUTER JOIN` | `8` | 2 matched + 3 unmatched customers + 3 unmatched orders |

    The general rules

    ```
    INNER JOIN  = M                         (M = number of matching pairs)
    LEFT JOIN   = M + (unmatched left rows)
    RIGHT JOIN  = M + (unmatched right rows)
    FULL JOIN   = M + (unmatched left) + (unmatched right)
    CROSS JOIN  = rows(left) × rows(right)   -- here 5 × 5 = 25
    ```

    - A useful check: `LEFT JOIN` always returns at least as many rows as the left table has, and `INNER JOIN` returns at most as many as a `CROSS JOIN`.

    The one-to-many complication
    - If a single customer had `three` orders, the inner join would return three rows for that customer, not one. So the count is the number of `matching pairs`, not the number of matching customers.
    ```
    Customer 3 with 3 orders -> INNER JOIN returns 3 rows for customer 3
    ```

    Diagrams
    ```
    INNER            LEFT             RIGHT            FULL
      (A∩B)          (A + A∩B)        (A∩B + B)        (A + A∩B + B)
       ###             ####             ####            #######
      #   #           #    #           #    #          #       #
    ```
    - Note for MySQL: `FULL OUTER JOIN` is not supported; the standard workaround is `LEFT JOIN ... UNION ... RIGHT JOIN`.

3. **Analize the following code:**
```sql
SELECT department_name, AVG(salary) as average_salary
FROM employees
JOIN department d ON e.department_id = d.department_id
WHERE salary > (SELECT AVG(salary) FROM employees )
GROUP BY department_name
HAVING COUNT(*) > 2
ORDER BY average_salary desc
```
*[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 521 (ET: MIST)]*

    Answer: The query is intended to list departments whose average salary is high, but as written it `will not run`, and its logic is also questionable.

    The code
    ```sql
    SELECT department_name, AVG(salary) as average_salary
    FROM employees
    JOIN department d ON e.department_id = d.department_id
    WHERE salary > (SELECT AVG(salary) FROM employees )
    GROUP BY department_name
    HAVING COUNT(*) > 2
    ORDER BY average_salary desc
    ```

    Errors

    1. `Missing table alias` — the fatal one
    - `FROM employees` declares no alias, yet the ON clause refers to `e.department_id`. The identifier `e` is undefined, so the statement fails with "unknown alias e".
    - Fix: `FROM employees e`.

    2. `Inconsistent table name`
    - The table is called `department` (singular) here but is usually `departments`. Whichever is correct, it must match the schema.

    3. `Ambiguous column references`
    - `salary` and `department_name` are unqualified. If both tables happened to contain a column of that name the query would be ambiguous. Qualifying every column (`e.salary`, `d.department_name`) is good practice.

    Corrected version
    ```sql
    SELECT   d.department_name,
             AVG(e.salary) AS average_salary
    FROM     employees   e
    JOIN     departments d ON e.department_id = d.department_id
    WHERE    e.salary > (SELECT AVG(salary) FROM employees)
    GROUP BY d.department_name
    HAVING   COUNT(*) > 2
    ORDER BY average_salary DESC;
    ```

    What the corrected query actually does, clause by clause
    - `FROM ... JOIN` — pairs each employee with their department.
    - `WHERE e.salary > (SELECT AVG(salary) FROM employees)` — keeps only employees earning more than the `company-wide` average. This subquery is `not correlated`: it is computed once, and returns a single number for the whole query.
    - `GROUP BY d.department_name` — groups the surviving rows by department.
    - `HAVING COUNT(*) > 2` — keeps only departments in which `more than two` of those above-average earners remain.
    - `AVG(e.salary)` — note carefully that this is the average `of the filtered rows only`, not of the whole department. It is the average salary of the department's above-average earners.
    - `ORDER BY average_salary DESC` — highest first.

    The logical subtlety worth stating
    - Because `WHERE` runs before `GROUP BY`, the average reported is `not` the department's true average. A department where three people earn well above the company average and twenty earn below it would report a very high figure.
    - If the department's genuine average is wanted, the filter must be moved into `HAVING`:
    ```sql
    SELECT   d.department_name, AVG(e.salary) AS average_salary
    FROM     employees e JOIN departments d ON e.department_id = d.department_id
    GROUP BY d.department_name
    HAVING   COUNT(*) > 2
         AND AVG(e.salary) > (SELECT AVG(salary) FROM employees)
    ORDER BY average_salary DESC;
    ```
    - Summary: the query has one fatal syntax error (the missing alias) and one conceptual trap (WHERE filtering rows before the average is computed).

4. **Analyze the output of the following SQL :** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 543 (ET: MIST)]*
```sql
SELECT department_name, AVG(salary) AS average_salary
FROM employees e
JOIN departments d ON e.department_id=d.department_id
WHERE salary> (SELECT AVG(salary) FROM employees WHERE department_id=d.department_id)
GROUP BY department_name
HAVING COUNT(*)>2
ORDER BY average_salary DESC;
```

    Answer: This version is `syntactically correct`, unlike the similar query with the missing alias, but it contains a subtle logical point that is the whole purpose of the question.

    The query
    ```sql
    SELECT department_name, AVG(salary) AS average_salary
    FROM employees e
    JOIN departments d ON e.department_id = d.department_id
    WHERE salary > (SELECT AVG(salary) FROM employees WHERE department_id = d.department_id)
    GROUP BY department_name
    HAVING COUNT(*) > 2
    ORDER BY average_salary DESC;
    ```

    Clause-by-clause analysis

    - `FROM employees e JOIN departments d ON e.department_id = d.department_id`
      - Pairs each employee with their department. Employees with a NULL department_id are dropped, as are departments with no employees.

    - `WHERE salary > (SELECT AVG(salary) FROM employees WHERE department_id = d.department_id)`
      - This is a `correlated subquery`: it refers to `d.department_id` from the outer query, so it is re-evaluated `for every row`.
      - For each employee it computes the average salary of `that employee's own department`, and keeps the employee only if they earn more than it.
      - This is the crucial difference from the non-correlated version `(SELECT AVG(salary) FROM employees)`, which compares against the `company-wide` average instead.

    - `GROUP BY department_name`
      - Groups the surviving rows — the above-department-average earners — by department.

    - `HAVING COUNT(*) > 2`
      - Keeps only departments in which `more than two` employees beat their own department's average.

    - `AVG(salary)`
      - Averages `only the filtered rows`. So the figure reported is the average salary of the department's above-average earners, `not` the department's true average. It will always be higher than the department average.

    - `ORDER BY average_salary DESC`
      - Highest first.

    What the query returns, in one sentence
    > For every department in which more than two employees earn more than that department's own average salary, the department name and the average salary of just those high earners, listed highest first.

    Worked example
    ```
    employees
    +------+---------------+--------+
    | name | department_id | salary |
    +------+---------------+--------+
    | A    |      10       | 90000  |
    | B    |      10       | 85000  |
    | C    |      10       | 80000  |
    | D    |      10       | 40000  |
    | E    |      10       | 35000  |
    | F    |      20       | 70000  |
    | G    |      20       | 30000  |
    +------+---------------+--------+

    Dept 10 average = (90+85+80+40+35)/5 = 66000
      Above it: A, B, C  -> 3 employees, COUNT(*) = 3 > 2  ✓
      AVG of those three = (90000+85000+80000)/3 = 85000

    Dept 20 average = (70000+30000)/2 = 50000
      Above it: F only   -> COUNT(*) = 1, not > 2          ✗

    Result
    +-----------------+----------------+
    | department_name | average_salary |
    +-----------------+----------------+
    | IT (dept 10)    |     85000      |
    +-----------------+----------------+
    ```

    Performance note
    - A correlated subquery is re-executed once per row, so on a large table this is slow. A window function does the same work in a single pass:
    ```sql
    SELECT department_name, AVG(salary) AS average_salary
    FROM (
        SELECT d.department_name, e.salary,
               AVG(e.salary) OVER (PARTITION BY e.department_id) AS dept_avg
        FROM   employees e JOIN departments d ON e.department_id = d.department_id
    ) t
    WHERE  salary > dept_avg
    GROUP  BY department_name
    HAVING COUNT(*) > 2
    ORDER  BY average_salary DESC;
    ```

5. **This returns the names of the staff where timestampdiff is greater than 25 so it returns total 3 rows.** *[Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 compact it 763 (ET: N/A)]*

Answer: The statement describes the `result` of a query rather than asking for one, so the query it refers to is reconstructed and explained.

    What `TIMESTAMPDIFF` does
    - It is a MySQL function that returns the difference between two dates or times, expressed in a stated unit.
    ```sql
    TIMESTAMPDIFF(unit, start_datetime, end_datetime)
    ```
    - Units: `YEAR`, `QUARTER`, `MONTH`, `WEEK`, `DAY`, `HOUR`, `MINUTE`, `SECOND`.

    The query being described — staff whose service exceeds 25 years
    ```sql
    SELECT  staff_name,
            joining_date,
            TIMESTAMPDIFF(YEAR, joining_date, CURDATE()) AS years_of_service
    FROM    Staff
    WHERE   TIMESTAMPDIFF(YEAR, joining_date, CURDATE()) > 25;
    ```

    Sample data and result
    ```
    Staff
    +----+------------+--------------+
    | id | staff_name | joining_date |
    +----+------------+--------------+
    | 1  | Karim      | 1995-03-10   |   -> 30 years  ✓
    | 2  | Rahim      | 2005-07-22   |   -> 20 years  ✗
    | 3  | Sumi       | 1998-01-05   |   -> 27 years  ✓
    | 4  | Nabil      | 2015-11-30   |   -> 9 years   ✗
    | 5  | Jamil      | 1990-06-18   |   -> 34 years  ✓
    +----+------------+--------------+

    Result: Karim, Sumi, Jamil  -> 3 rows, as the statement says
    ```

    Equivalents in other systems
    ```sql
    -- MySQL
    WHERE TIMESTAMPDIFF(YEAR, joining_date, CURDATE()) > 25

    -- Oracle
    WHERE MONTHS_BETWEEN(SYSDATE, joining_date) / 12 > 25

    -- SQL Server
    WHERE DATEDIFF(YEAR, joining_date, GETDATE()) > 25

    -- PostgreSQL
    WHERE AGE(CURRENT_DATE, joining_date) > INTERVAL '25 years'

    -- Portable and index-friendly
    WHERE joining_date < CURRENT_DATE - INTERVAL '25' YEAR
    ```

    An important performance point
    - Wrapping the column in a function, as in `TIMESTAMPDIFF(YEAR, joining_date, CURDATE()) > 25`, prevents the database from using an index on `joining_date`, so the whole table must be scanned.
    - Rewriting the condition so the column stands alone allows the index to be used:
    ```sql
    WHERE joining_date < DATE_SUB(CURDATE(), INTERVAL 25 YEAR);
    ```
    - This is the general rule: keep the column on one side of the comparison, unmodified.

    A subtlety with TIMESTAMPDIFF(YEAR, ...)
    - It counts `complete` years. Someone who joined on 1 January 2000 reaches 25 years only on 1 January 2025, not at any point during 2024. `DATEDIFF(YEAR, ...)` in SQL Server behaves differently — it counts year boundaries crossed — so the two are not interchangeable.

6. **What will be the output after running all the following queries?** *[BCC Assistant Programmer 12.02.2021 compact it 813 (ET: BUET)]*
```sql
CREATE Table t(
val INT
);
INSERT INTO t(val)
values (1), (2), (3), (null), (null), (4), (5);
SELECT count (*) val_count
From t;
SELECT count(Distinct val) val_count
From t;
```

    Answer:

    The statements
    ```sql
    CREATE TABLE t (val INT);
    INSERT INTO t(val) VALUES (1), (2), (3), (null), (null), (4), (5);

    SELECT COUNT(*)            AS val_count FROM t;
    SELECT COUNT(DISTINCT val) AS val_count FROM t;
    ```

    The table after the INSERT
    ```
    t
    +------+
    | val  |
    +------+
    |  1   |
    |  2   |
    |  3   |
    | NULL |
    | NULL |
    |  4   |
    |  5   |
    +------+
    7 rows
    ```

    First query — `SELECT COUNT(*) FROM t`
    ```
    val_count = 7
    ```
    - `COUNT(*)` counts `rows`, not values. It does not look at the contents at all, so the two NULL rows are counted like any others.

    Second query — `SELECT COUNT(DISTINCT val) FROM t`
    ```
    val_count = 5
    ```
    - Two rules combine here:
      - `COUNT(column)` ignores NULLs — so the two NULL rows are excluded, leaving 1, 2, 3, 4, 5.
      - `DISTINCT` removes duplicates — here there are none among the non-null values.
    - The distinct non-null values are 1, 2, 3, 4 and 5, giving `5`.

    Summary

    | Query | Result | Reason |
    |---|---|---|
    | `COUNT(*)` | `7` | Counts every row, including NULLs |
    | `COUNT(val)` | `5` | Counts non-null values only |
    | `COUNT(DISTINCT val)` | `5` | Non-null values, duplicates removed |

    The rule to remember
    - `COUNT(*)` counts rows. `COUNT(expression)` counts rows where the expression is `not NULL`. Every other aggregate — SUM, AVG, MAX, MIN — also ignores NULLs.
    - This matters most for `AVG`: over the values 10, 20 and NULL, `AVG` returns 15, not 10, because the divisor is 2 rather than 3.

    A further illustration
    ```sql
    INSERT INTO t(val) VALUES (3), (3);       -- two more 3s, now 9 rows

    SELECT COUNT(*)            FROM t;   -- 9
    SELECT COUNT(val)          FROM t;   -- 7   (NULLs excluded)
    SELECT COUNT(DISTINCT val) FROM t;   -- 5   (1,2,3,4,5)
    SELECT SUM(val)            FROM t;   -- 21  (1+2+3+4+5+3+3)
    SELECT AVG(val)            FROM t;   -- 3.0 (21 / 7, not 21 / 9)
    ```

7. **Database table by name Loan Records is given below: What is the output of the following SQL query?** *[BAUST Assistant Programmer 2021 compact it 919-920 (ET: N/A)]*
```sql
SELECT count (*) FROM (
(SELECT Borrower, Bank_Manager, FROM Loan_Records) AS S NATURAL JOIN
(SELECT Bank_Manager, Loan_Amount FROM Loan_Records) AS T);
```

    Answer: This is the well-known GATE question on `NATURAL JOIN`, and the point it tests is that the join produces more rows than either input.

    The query
    ```sql
    SELECT count(*) FROM (
       (SELECT Borrower, Bank_Manager FROM Loan_Records) AS S
       NATURAL JOIN
       (SELECT Bank_Manager, Loan_Amount FROM Loan_Records) AS T
    );
    ```

    The standard table
    ```
    Loan_Records
    +----------+--------------+-------------+
    | Borrower | Bank_Manager | Loan_Amount |
    +----------+--------------+-------------+
    | Ramesh   | Sunderajan   |    10000    |
    | Suresh   | Ramgopal     |     5000    |
    | Mahesh   | Sunderajan   |     7000    |
    +----------+--------------+-------------+
    ```

    Step 1 — the two derived tables
    ```
    S (Borrower, Bank_Manager)          T (Bank_Manager, Loan_Amount)
    +----------+--------------+         +--------------+-------------+
    | Ramesh   | Sunderajan   |         | Sunderajan   |    10000    |
    | Suresh   | Ramgopal     |         | Ramgopal     |     5000    |
    | Mahesh   | Sunderajan   |         | Sunderajan   |     7000    |
    +----------+--------------+         +--------------+-------------+
         3 rows                                3 rows
    ```

    Step 2 — the NATURAL JOIN
    - A natural join matches on `all columns the two relations share`. Here the only common column is `Bank_Manager`, so the join condition is `S.Bank_Manager = T.Bank_Manager`.

    ```
    Ramesh / Sunderajan  matches Sunderajan/10000 and Sunderajan/7000  -> 2 rows
    Suresh / Ramgopal    matches Ramgopal/5000                          -> 1 row
    Mahesh / Sunderajan  matches Sunderajan/10000 and Sunderajan/7000  -> 2 rows
    ```

    Result of the join
    ```
    +----------+--------------+-------------+
    | Borrower | Bank_Manager | Loan_Amount |
    +----------+--------------+-------------+
    | Ramesh   | Sunderajan   |    10000    |
    | Ramesh   | Sunderajan   |     7000    |
    | Suresh   | Ramgopal     |     5000    |
    | Mahesh   | Sunderajan   |    10000    |
    | Mahesh   | Sunderajan   |     7000    |
    +----------+--------------+-------------+
    ```

    Step 3 — the count
    ```
    Output = 5
    ```

    Why the answer is not 3
    - The intuitive but wrong answer is 3, on the assumption that splitting a table and rejoining it must restore the original.
    - It does not, because `Bank_Manager` is `not a key` of Loan_Records — Sunderajan appears twice. Joining on a non-key column multiplies the matching rows, producing `spurious tuples`.
    - The general count is the sum, over each distinct value of the join column, of (rows in S) × (rows in T):
    ```
    Sunderajan : 2 × 2 = 4
    Ramgopal   : 1 × 1 = 1
    Total      = 5
    ```

    The database-theory lesson
    - A decomposition is `lossless` only when the common attribute of the two fragments is a `superkey` of at least one of them. Here it is not, so the decomposition is `lossy` — rejoining produces extra, incorrect rows.
    - Note also the syntax error in the printed query: `SELECT Borrower, Bank_Manager, FROM` has a stray comma before FROM. Removing it gives the working statement.

8. **What dose following query do?** *[DESCO Assistant Engineer (CSE) 2016 compact it 1267 (ET: N/A)]*
```sql
SELECT *FROM students ORDER BY ID, NAME DESC
```

    Answer:

    The query
    ```sql
    SELECT * FROM students ORDER BY ID, NAME DESC;
    ```

    What it does
    - It retrieves `every column and every row` from the `students` table, and sorts the result by `ID ascending` first, and then by `NAME descending` within each equal ID.

    The critical detail
    - `DESC` applies only to the column immediately before it. Since no keyword follows `ID`, that column uses the default, which is `ASC`.
    ```sql
    ORDER BY ID, NAME DESC        is identical to        ORDER BY ID ASC, NAME DESC
    ```
    - To sort both columns descending, `DESC` must be repeated:
    ```sql
    ORDER BY ID DESC, NAME DESC
    ```
    - This is the single point the question is testing, and the most common mistake is to assume `DESC` applies to the whole list.

    How multi-column sorting works
    - The rows are ordered by the first column. Only where two rows share the same value in that column does the second column decide the order between them.

    Worked example
    ```
    students
    +----+---------+-------+
    | ID | NAME    | Marks |
    +----+---------+-------+
    | 2  | Zara    |  80   |
    | 1  | Karim   |  75   |
    | 2  | Amina   |  90   |
    | 1  | Sumi    |  85   |
    | 3  | Nabil   |  70   |
    +----+---------+-------+

    Result of  ORDER BY ID, NAME DESC
    +----+---------+-------+
    | ID | NAME    | Marks |
    +----+---------+-------+
    | 1  | Sumi    |  85   |    <- ID 1 group, NAME descending: Sumi before Karim
    | 1  | Karim   |  75   |
    | 2  | Zara    |  80   |    <- ID 2 group, NAME descending: Zara before Amina
    | 2  | Amina   |  90   |
    | 3  | Nabil   |  70   |
    +----+---------+-------+
    ```
    - The IDs run 1, 2, 3 in ascending order, while the names inside each ID group run in reverse alphabetical order.

    Related points
    - Since `ID` is normally a primary key, it is unique, so in a real table the `NAME DESC` part would never actually take effect — a detail worth noting when the question uses an id column.
    - `ORDER BY` is the `last` clause evaluated, after `SELECT`, which is why a column alias defined in the SELECT list may be used in it.
    - Sorting by column position is also legal but discouraged: `ORDER BY 1, 2 DESC` means the first and second selected columns.
    - NULL ordering differs by system: MySQL and PostgreSQL place NULLs first in ascending order by default, Oracle places them last. `NULLS FIRST` or `NULLS LAST` makes it explicit where supported.

### Views, DDL & Relational Algebra Concepts (6)

1. **Write SQL Query For create, insert of a table Emp (id, name, designation, Dept_name, Salary). Write SQL Query that show department wise salary of Employee.** *[BKSP Assistant Programmer 13.07.2024 compact it 1459 (ET: N/A)]*

Answer:

    Part 1 — create the table
    ```sql
    CREATE TABLE Emp (
        id          INT PRIMARY KEY,
        name        VARCHAR(50)   NOT NULL,
        designation VARCHAR(50),
        Dept_name   VARCHAR(50),
        Salary      DECIMAL(10,2) CHECK (Salary > 0)
    );
    ```
    - `PRIMARY KEY` on id makes it unique and not null.
    - `NOT NULL` on name forbids a nameless record.
    - `CHECK (Salary > 0)` rejects a negative or zero salary.
    - `DECIMAL(10,2)` is the correct type for money — `FLOAT` should be avoided, because binary floating point cannot represent decimal amounts exactly.

    Part 2 — insert rows
    ```sql
    INSERT INTO Emp (id, name, designation, Dept_name, Salary) VALUES
      (1, 'Karim',  'Manager',   'IT',       75000),
      (2, 'Rahim',  'Developer', 'IT',       55000),
      (3, 'Sumi',   'Analyst',   'HR',       48000),
      (4, 'Nabil',  'Officer',   'HR',       42000),
      (5, 'Jamil',  'Accountant','Accounts', 50000),
      (6, 'Farida', 'Developer', 'IT',       60000);
    ```
    - A single INSERT with several value lists is faster than six separate statements, because it is one transaction and one round trip.

    Part 3 — department-wise salary
    ```sql
    SELECT   Dept_name,
             COUNT(*)    AS Total_Employees,
             SUM(Salary) AS Total_Salary,
             AVG(Salary) AS Average_Salary
    FROM     Emp
    GROUP BY Dept_name;
    ```

    Output
    ```
    +-----------+-----------------+--------------+----------------+
    | Dept_name | Total_Employees | Total_Salary | Average_Salary |
    +-----------+-----------------+--------------+----------------+
    | IT        |        3        |    190000    |    63333.33    |
    | HR        |        2        |     90000    |    45000.00    |
    | Accounts  |        1        |     50000    |    50000.00    |
    +-----------+-----------------+--------------+----------------+
    ```

    If only the total per department is wanted
    ```sql
    SELECT   Dept_name, SUM(Salary) AS Total_Salary
    FROM     Emp
    GROUP BY Dept_name
    ORDER BY Total_Salary DESC;
    ```

    Useful extensions
    ```sql
    -- only departments spending more than 100000
    SELECT Dept_name, SUM(Salary) FROM Emp
    GROUP  BY Dept_name HAVING SUM(Salary) > 100000;

    -- department-wise breakdown by designation as well
    SELECT Dept_name, designation, COUNT(*), SUM(Salary)
    FROM   Emp GROUP BY Dept_name, designation;
    ```
    - Design note: storing `Dept_name` as text in the Emp table repeats the department name in every row, which is a normalisation problem. A properly designed schema would hold `dept_id` here and a separate `Department(dept_id, dept_name)` table.

2. **Consider the employee tables: Create a SQL view that shows the details of Employee information who have the salary equivalent to the maximum, minimum and average salary of employee.** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 473 (ET: N/A)]*

Answer:

    Query
    ```sql
    CREATE VIEW Salary_Extremes AS
    SELECT  e.emp_id,
            e.emp_name,
            e.salary,
            e.dept_id,
            CASE
                WHEN e.salary = (SELECT MAX(salary) FROM Employee) THEN 'Maximum'
                WHEN e.salary = (SELECT MIN(salary) FROM Employee) THEN 'Minimum'
                ELSE 'Average'
            END AS Salary_Category
    FROM    Employee e
    WHERE   e.salary IN (
                SELECT MAX(salary) FROM Employee
                UNION
                SELECT MIN(salary) FROM Employee
                UNION
                SELECT AVG(salary) FROM Employee
            );
    ```

    How it works
    - The three subqueries produce the maximum, the minimum and the average salary; `UNION` combines them into one list of three values.
    - `WHERE e.salary IN (...)` keeps only employees whose salary equals one of those three figures.
    - The `CASE` expression labels each row, so the output shows which of the three it matched.

    Simpler version without the label
    ```sql
    CREATE VIEW Salary_Extremes AS
    SELECT *
    FROM   Employee
    WHERE  salary = (SELECT MAX(salary) FROM Employee)
       OR  salary = (SELECT MIN(salary) FROM Employee)
       OR  salary = (SELECT AVG(salary) FROM Employee);
    ```

    Using the view
    ```sql
    SELECT * FROM Salary_Extremes;
    SELECT * FROM Salary_Extremes WHERE Salary_Category = 'Maximum';
    DROP VIEW Salary_Extremes;
    ```

    Sample output
    ```
    Employee salaries: 30000, 45000, 50000, 60000, 90000
    MAX = 90000 ; MIN = 30000 ; AVG = 55000

    +--------+----------+--------+-----------------+
    | emp_id | emp_name | salary | Salary_Category |
    +--------+----------+--------+-----------------+
    |   1    | Karim    | 90000  | Maximum         |
    |   5    | Jamil    | 30000  | Minimum         |
    +--------+----------+--------+-----------------+
    ```
    - No employee earns exactly 55000, so no row matches the average. That is normal, and it is worth stating: an exact match on `AVG` is rare because the average is usually a fractional value that no individual salary equals.

    A more useful variant — the employee nearest to the average
    ```sql
    CREATE VIEW Salary_Summary AS
    SELECT emp_id, emp_name, salary, 'Maximum' AS category FROM Employee
    WHERE  salary = (SELECT MAX(salary) FROM Employee)
    UNION ALL
    SELECT emp_id, emp_name, salary, 'Minimum' FROM Employee
    WHERE  salary = (SELECT MIN(salary) FROM Employee)
    UNION ALL
    SELECT emp_id, emp_name, salary, 'Closest to Average' FROM Employee
    ORDER  BY ABS(salary - (SELECT AVG(salary) FROM Employee))
    LIMIT  1;
    ```

    What a view is, and why it is used here
    - A `view` is a stored query that behaves like a virtual table. It holds no data of its own; the underlying SELECT runs each time the view is queried.
    - Benefits: it hides complexity behind a simple name, restricts which columns and rows a user can see (a security mechanism), presents the data in a consistent form, and lets the underlying tables change without breaking applications.

3. **(গ) ডাটাবেস সিস্টেমে view কী? এটি কী কী কাজে লাগে?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 627 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

    What is a view
    - A `view` is a virtual table defined by a stored `SELECT` statement. It has a name and columns like a real table, but it holds `no data of its own` — the underlying query is executed each time the view is used.
    - The tables the view is built on are called the `base tables`.

    ```sql
    CREATE VIEW HighEarners AS
    SELECT emp_id, emp_name, salary, dept_id
    FROM   Employee
    WHERE  salary > 50000;

    -- used exactly like a table
    SELECT * FROM HighEarners WHERE dept_id = 10;

    DROP VIEW HighEarners;
    ```

    What views are used for

    - `Simplifying complex queries.` A join across five tables can be written once and then queried by name. Users work with a simple virtual table instead of repeating the join.
    ```sql
    CREATE VIEW EmployeeDetails AS
    SELECT e.emp_name, d.dept_name, l.city
    FROM   Employee e
    JOIN   Department d ON e.dept_id = d.dept_id
    JOIN   Location   l ON d.loc_id  = l.loc_id;
    ```

    - `Security and access control.` This is the most important use. A view can expose only some columns and only some rows, and permission can be granted on the view while the base table stays inaccessible. Salary and national ID can be hidden from ordinary staff, and a branch manager can be restricted to their own branch's rows.
    ```sql
    CREATE VIEW PublicStaff AS SELECT emp_name, designation FROM Employee;
    GRANT SELECT ON PublicStaff TO clerk;      -- no access to Employee itself
    ```

    - `Logical data independence.` If a base table is restructured, the view can be redefined to present the same columns, so existing applications and reports continue to work unchanged.

    - `Presenting derived and summarised data.` Computed columns and aggregates can be stored as a view, so every user gets the same definition of a business figure.
    ```sql
    CREATE VIEW DeptSummary AS
    SELECT dept_id, COUNT(*) AS staff, AVG(salary) AS avg_salary
    FROM   Employee GROUP BY dept_id;
    ```

    - `Consistency and reuse.` A calculation written once in a view cannot be got wrong differently by different developers.

    - `Restricting rows for different users` — the same base table can support many views, one per role or region.

    Limitations
    - A view is `not always updatable`. INSERT, UPDATE and DELETE through a view are only allowed when the view maps unambiguously to one base table — no aggregates, no GROUP BY, no DISTINCT, no joins in most systems.
    - Performance can suffer, since the underlying query runs every time. A `materialised view` (Oracle, PostgreSQL) actually stores the result and is refreshed periodically, trading freshness for speed.
    - Views cannot be indexed directly in most systems, though SQL Server's indexed views and Oracle's materialised views are exceptions.

4. **Consider the Electrical Powr company database which has the following tables: Powerplant(Powerplant_ID, location, type, capacity.unit_price) Customer(Customer_ID, name, address, DoB, monthly_demand) Customer_usage_profile(ID, month_name, Customer_ID, Powrplant_ID) The powerplant relation has attributes powerplan_ID, loation, Type{Thrmal power, hydro power, nuclear power, nuclear power, capacity, and unit_price of power generated by the powerplant. The customer relation has attributes Customer_ID, name, address, date of birth(DoB) and monthly_demand of electrical power. The customer_usesge_profile relation stores the user profile of a customer. A customer more usage hydropower during the rainy season and thermal or nuclear power during the dry season. Write the relational algebra expressions for the following queries: (i) List the customers with a yearly bill of more than taka 5,000. (ii) List the customers who uses nuclear power during December and has a monthly bill less then 500 in December.** *[BPDB Assistant Engineer (CSE) 2021 compact it 818 (ET: BUET)]*

Answer:

    Schema
    ```
    Powerplant             (Powerplant_ID, location, type, capacity, unit_price)
    Customer               (Customer_ID, name, address, DoB, monthly_demand)
    Customer_usage_profile (ID, month_name, Customer_ID, Powerplant_ID)
    ```
    - A customer's bill for a month is `monthly_demand × unit_price` of the plant used in that month, so the three relations must be joined.

    (i) Customers with a yearly bill of more than 5,000 taka

    Relational algebra
    ```
    π name (
        σ yearly_bill > 5000 (
            Customer_ID G SUM(monthly_demand × unit_price) AS yearly_bill (
                Customer ⋈ Customer_usage_profile ⋈ Powerplant
            )
        )
    )
    ```
    - Step by step:
      - Join the three relations on `Customer_ID` and `Powerplant_ID`.
      - Group by `Customer_ID` and sum `monthly_demand × unit_price` over the twelve months.
      - Select the groups whose total exceeds 5000.
      - Project the customer name.

    Equivalent SQL
    ```sql
    SELECT   c.name, SUM(c.monthly_demand * p.unit_price) AS yearly_bill
    FROM     Customer c
    JOIN     Customer_usage_profile u ON c.Customer_ID   = u.Customer_ID
    JOIN     Powerplant             p ON u.Powerplant_ID = p.Powerplant_ID
    GROUP BY c.Customer_ID, c.name
    HAVING   SUM(c.monthly_demand * p.unit_price) > 5000;
    ```

    (ii) Customers who use nuclear power in December with a monthly bill under 500

    Relational algebra
    ```
    π name (
        σ (type = 'nuclear power')
          ∧ (month_name = 'December')
          ∧ (monthly_demand × unit_price < 500)
          ( Customer ⋈ Customer_usage_profile ⋈ Powerplant )
    )
    ```
    - Here no aggregation is needed, because the condition applies to a single month's row. All three conditions are ordinary selections on the joined relation.

    Equivalent SQL
    ```sql
    SELECT DISTINCT c.name
    FROM   Customer               c
    JOIN   Customer_usage_profile u ON c.Customer_ID   = u.Customer_ID
    JOIN   Powerplant             p ON u.Powerplant_ID = p.Powerplant_ID
    WHERE  p.type       = 'nuclear power'
      AND  u.month_name = 'December'
      AND  c.monthly_demand * p.unit_price < 500;
    ```

    The algebra operators used, for reference

    | Symbol | Name | Purpose |
    |---|---|---|
    | σ | Selection | Choose rows meeting a condition |
    | π | Projection | Choose columns |
    | ⋈ | Natural join | Combine relations on common attributes |
    | G | Aggregation | Group and summarise |
    | ρ | Rename | Give a relation or attribute a new name |

    - The general translation rule: `σ` becomes `WHERE`, `π` becomes the `SELECT` list, `⋈` becomes `JOIN`, and `G` becomes `GROUP BY` with an aggregate. Aggregate conditions become `HAVING`, as in part (i). <!-- verify -->

5. **What do you understand by database view? Write a simple example to create, update and drop a view.** *[Financial Reporting Council Bangladesh Assistant Programmer; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 401]]*

   Answer: A `view` is a **virtual table created from the result of a `SELECT` query**. It does not store data itself — it displays data from the underlying base tables, and the rows are produced freshly every time the view is queried.

   Why views are used
   - **Simplicity** — a complex query (a five-table join) can be saved under one short name.
   - **Security** — expose only selected columns or rows, hiding the rest of the base table.
   - **Presentation** — show data in a cleaner, customised format.
   - **Stability** — if a base table is restructured, the view can be rewritten so existing reports keep working.

   **Create a view**
   ```sql
   CREATE VIEW DetailsView AS
   SELECT NAME, ADDRESS
   FROM StudentDetails
   WHERE S_ID < 5;
   ```
   Querying it then behaves exactly like querying a table:
   ```sql
   SELECT * FROM DetailsView;
   ```
   ```
      StudentDetails (base table)         DetailsView (the view)
      S_ID|NAME |ADDRESS|MARKS            NAME |ADDRESS
      ----+-----+-------+-----            -----+-------
       1  |Karim|Dhaka  | 85              Karim|Dhaka
       2  |Rahim|Khulna | 78              Rahim|Khulna
       7  |Jolil|Sylhet | 90

      The view stores NO rows. S_ID 7 is excluded by the WHERE,
      and MARKS is hidden entirely - which is the security use.
   ```

   A view can also join several tables:
   ```sql
   CREATE VIEW MarksView AS
   SELECT sd.NAME, sd.ADDRESS, sm.MARKS
   FROM StudentDetails sd
   JOIN StudentMarks sm ON sd.NAME = sm.NAME;
   ```

   **Update a view**

   Two different things are meant by "update a view":

   *(a) Change the view's definition* — use `CREATE OR REPLACE`, which redefines it without touching the underlying data:
   ```sql
   CREATE OR REPLACE VIEW DetailsView AS
   SELECT NAME, ADDRESS, MARKS
   FROM StudentDetails
   WHERE S_ID < 10;
   ```

   *(b) Change the data through the view* — this writes to the **base table**:
   ```sql
   UPDATE DetailsView SET ADDRESS = 'Rajshahi' WHERE NAME = 'Karim';
   -- StudentDetails is what actually changes
   ```
   A view is **updatable only if all** of these hold:
   ```
      1. The SELECT has no GROUP BY or ORDER BY
      2. It does not use DISTINCT
      3. It has no NULLs in the required columns
      4. It is not built from nested or complex queries
      5. It is built from a SINGLE table
   ```
   Break any one and the view is non-updatable, because the database cannot work out which base row to change.

   `WITH CHECK OPTION` forces `INSERT` and `UPDATE` through the view to obey the view's own `WHERE` condition; rows that violate it are rejected with an error:
   ```sql
   CREATE VIEW SampleView AS
   SELECT S_ID, NAME FROM StudentDetails
   WHERE NAME IS NOT NULL
   WITH CHECK OPTION;
   ```

   **Drop a view**
   ```sql
   DROP VIEW DetailsView;
   ```
   This removes only the saved query — the base table and its data are untouched.

   Listing the views in a database
   ```sql
   SELECT table_name FROM information_schema.views
   WHERE table_schema = 'database_name';
   ```

   Points to note
   - Deleting a row through a view removes it from the **base table**, and the change then shows in the view. A view is a window onto the data, not a copy of it.
   - A `materialized view` is the exception: it physically stores its result and must be refreshed. Oracle and PostgreSQL support it; MySQL does not.

6. **$\Pi_{\text{s.name, s.id}}(\sigma_{\text{d.name='ECE'}}(\text{Student } s \bowtie_{\text{s.dept\_id=d.dept\_id}} \text{Department } d))$ Write the equivalent SQL query for the given relational algebra expression.** *[BUET Msc 03.10.2026 compact it 1465 (ET: BUET)]*

   Answer: Read a relational algebra expression **from the inside outwards** — the innermost operation runs first.

   Breaking the expression down
   ```
      Π                  (project)   -> the SELECT list
       s.name, s.id

      σ                  (select)    -> the WHERE condition
       d.name = 'ECE'

      ⋈                  (join)      -> the JOIN ... ON clause
       s.dept_id = d.dept_id

      Student s , Department d       -> the FROM clause
   ```
   So the expression says: *join Student with Department on dept_id, keep only the rows where the department name is 'ECE', then show just the student's name and id.*

   The equivalent SQL
   ```sql
   SELECT s.name, s.id
   FROM Student s
   JOIN Department d ON s.dept_id = d.dept_id
   WHERE d.name = 'ECE';
   ```

   Mapping the symbols to SQL

   | Relational algebra | Meaning | SQL clause |
   |---|---|---|
   | `Π` (pi) | Projection — choose **columns** | the `SELECT` list |
   | `σ` (sigma) | Selection — choose **rows** | `WHERE` |
   | `⋈` (bowtie) | Join | `JOIN ... ON` |
   | `×` | Cartesian product | `CROSS JOIN` |
   | `∪` | Union | `UNION` |
   | `−` | Set difference | `EXCEPT` / `MINUS` |
   | `ρ` (rho) | Rename | `AS` |
   | `G` | Grouping with an aggregate | `GROUP BY` |

   An easy way to remember the two Greek letters
   ```
      Π  (Pi)     -> P for PROJECT -> picks COLUMNS  -> SELECT list
      σ  (sigma)  -> S for SELECT  -> picks ROWS     -> WHERE clause
   ```
   The names are the opposite way round from what SQL's keyword suggests, which is exactly where students lose the mark: **relational algebra's "select" (σ) is SQL's `WHERE`, not SQL's `SELECT`.**

   Dry run
   ```
      Student                        Department
      id  | name  | dept_id          dept_id | name
      ----+-------+--------          --------+------
      101 | Karim |   10             10      | CSE
      102 | Rahim |   20             20      | ECE
      103 | Jolil |   20

      After JOIN on dept_id : Karim/CSE, Rahim/ECE, Jolil/ECE
      After σ d.name='ECE'  : Rahim/ECE, Jolil/ECE
      After Π name, id      : (Rahim,102), (Jolil,103)

      Result :
         name  | id
         ------+----
         Rahim | 102
         Jolil | 103
   ```

   The same query written the older way
   ```sql
   SELECT s.name, s.id
   FROM Student s, Department d
   WHERE s.dept_id = d.dept_id
     AND d.name = 'ECE';
   ```
   This comma form is the literal translation of `σ(Student × Department)` — a Cartesian product filtered by a condition. Modern SQL prefers the explicit `JOIN ... ON` form because the join condition and the filter condition stay separate and readable.

   Points to note
   - The general translation rule: `σ` becomes `WHERE`, `Π` becomes the `SELECT` list, `⋈` becomes `JOIN`, and an aggregate `G` becomes `GROUP BY` — with any condition on the aggregate going into `HAVING`.

## Keys in DBMS (34)

1. **Difference Between Primary Key, Foreign Key, Candidate Key.** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

   Answer: All three are keys, but they do different jobs. A `candidate key` is any column set that **could** identify a row, the `primary key` is the one actually **chosen** to do it, and a `foreign key` does not identify rows at all — it **links** one table to another.

   ![Three nested ellipses showing the relationship between key types: the outermost is Super Key, inside it is Candidate Key, and innermost is Primary Key](images/dbms-keys-relation.jpg)

   *Every primary key is a candidate key, and every candidate key is a super key. (Diagram: GeeksforGeeks, "Types of Keys in Relational Model".)*

   | Key | Definition |
   |---|---|
   | Candidate key | A **minimal** super key — no redundant attribute. A table can have several, and each must be unique |
   | Primary key | The candidate key **chosen** to identify rows. Cannot be NULL. May be single-column or composite |
   | Foreign key | An attribute in one table that **references the primary key of another**. Unlike a primary key it can repeat and can be NULL |

   Example with real tables
   ```
      STUDENT(STUD_NO, SNAME, ADDRESS, PHONE)
         STUD_NO and PHONE are both unique -> both CANDIDATE keys
         STUD_NO is chosen                 -> PRIMARY key
         PHONE is left over                -> ALTERNATE key

      STUDENT_COURSE(STUD_NO, COURSE_NO, COURSE_NAME)
         STUD_NO here is a FOREIGN key -> it points back to STUDENT
   ```
   ```
      STUDENT                       STUDENT_COURSE
      STUD_NO | SNAME | PHONE       STUD_NO | COURSE_NO
      --------+-------+--------     --------+----------
         1    | Karim | 017...         1    |  CSE101
         2    | Rahim | 018...         1    |  CSE102   <- STUD_NO repeats
         3    | Jolil | 019...         2    |  CSE101

      STUD_NO never repeats in STUDENT (primary key there)
      but repeats freely in STUDENT_COURSE (foreign key there).
   ```

   | Point | Candidate key | Primary key | Foreign key |
   |---|---|---|---|
   | How many per table | Several possible | Exactly one | Several possible |
   | NULL allowed | Usually no | **Never** | Yes |
   | Duplicate values | No | No | **Yes** |
   | Purpose | A possible identifier | The official identifier | Links two tables |

   Points to note
   - Every primary key is a candidate key, but not every candidate key becomes the primary key — the unchosen ones are `alternate keys`.
   - The foreign key is the only one of the three allowed to repeat. Many students take the same course, so `COURSE_NO` repeats freely.

2. **(a) Define RDBMS. Explain the different key and primary key, candidate key, super key, and foreign key DBMS.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 compact it 1445 (ET: N/A)]*

   Answer: An `RDBMS` (Relational Database Management System) stores data in **tables** of rows and columns, and uses common key values to relate one table to another. Oracle, MySQL, PostgreSQL, SQL Server and SQLite are all RDBMSs. The idea comes from E. F. Codd's relational model (1970): data is kept as simple tables, and relationships are expressed by **matching values** rather than by physical pointers.

   ![Three nested ellipses showing the relationship between key types: the outermost is Super Key, inside it is Candidate Key, and innermost is Primary Key](images/dbms-keys-relation.jpg)

   *Super key ⊇ Candidate key ⊇ Primary key. (Diagram: GeeksforGeeks, "Types of Keys in Relational Model".)*

   The different keys
   - `Super key` — any set of one or more attributes that uniquely identifies a row. It **may include extra attributes** that are not needed.
   - `Candidate key` — a **minimal** super key, with no redundant attribute. Remove any attribute and it stops being unique.
   - `Primary key` — the candidate key **chosen** to identify rows. It can never be `NULL`, and may be a single column or composite.
   - `Alternate key` — any candidate key that was **not** chosen as the primary key.
   - `Foreign key` — an attribute in one table that references the primary key of another table. It **can repeat and can be NULL**.
   - `Composite key` — a key made of **two or more** attributes together.
   - `Surrogate key` — a system-generated artificial identifier, usually auto-increment, with no real-world meaning.

   Worked example
   ```
      STUDENT(STUD_NO, SNAME, ADDRESS, PHONE)
      STUD_NO is unique, PHONE is unique

      Super keys     : {STUD_NO}, {PHONE}, {STUD_NO, SNAME},
                       {PHONE, ADDRESS}, {STUD_NO, SNAME, ADDRESS, PHONE} ...
      Candidate keys : {STUD_NO}, {PHONE}      <- the minimal ones only
      Primary key    : STUD_NO                 <- the designer picks one
      Alternate key  : PHONE

      STUDENT_COURSE(STUD_NO, COURSE_NO, COURSE_NAME)
      Composite candidate key : {STUD_NO, COURSE_NO}
      Foreign key             : STUD_NO -> STUDENT(STUD_NO)
   ```
   Note that `{STUD_NO, SNAME}` is a super key but **not** a candidate key — `SNAME` adds nothing, since `STUD_NO` alone is already unique.

   Points to note
   - The nesting is always `Super key ⊇ Candidate key ⊇ Primary key`. Draw it as three circles and the whole topic becomes easy to remember.
   - A `secondary key` is a column used for searching that is **not** unique, such as `STUD_NAME` — names repeat, so it cannot be a key on its own.

3. **Difference between primary key, foreign key? What is trigger?** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 502 (ET: N/A)]*

   Answer: **Primary key vs foreign key**

   A primary key identifies a row *inside its own table*; a foreign key points *outward* to a row in another table.

   | Aspect | Primary Key | Foreign Key |
   |---|---|---|
   | Purpose | Guarantees that the column values are unique | Links data between two tables |
   | Identification | Uniquely identifies each record | Points to a field that is the primary key of another table |
   | Number per table | Only **one** allowed | **More than one** allowed |
   | Constraints | Combines `UNIQUE` and `NOT NULL` | Can contain duplicate values |
   | NULL values | Not allowed | Allowed |
   | Deletion | A value cannot be deleted from the parent table while it is referenced | A value can be deleted from the child table freely |

   ```
      STUDENT (parent)              STUDENT_COURSE (child)
      STUD_NO | SNAME               STUD_NO | COURSE_NO
      --------+-------              --------+----------
         1    | Karim                  1    |  CSE101
         2    | Rahim                  1    |  CSE102   <- repeats, allowed
         3    | Jolil                  2    |  CSE101
          ^                               ^
      PRIMARY KEY  <-------------------  FOREIGN KEY
   ```
   `STUD_NO = 9` could never be inserted into `STUDENT_COURSE`, because no such student exists. That is `referential integrity`.

   **What is a trigger?**

   A `trigger` is a stored block of code that the database runs **automatically** when a specified event (`INSERT`, `UPDATE`, `DELETE`) happens on a table. Nobody calls it — unlike a stored procedure, which must be called.
   ```sql
   CREATE TRIGGER trg_salary_audit
   AFTER UPDATE ON Employee
   FOR EACH ROW
   BEGIN
       INSERT INTO Employee_Audit(emp_id, old_salary, new_salary, changed_at)
       VALUES (OLD.emp_id, OLD.salary, NEW.salary, NOW());
   END;
   ```
   - `BEFORE` triggers are used to validate or change a value before it is stored; `AFTER` triggers for logging or updating another table.
   - `OLD.col` is the value before the change, `NEW.col` the value after.
   - Uses: audit logging, enforcing complex business rules, and keeping related tables in step automatically.

4. **Define primary key, super key, and Candidate key.** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 507 (ET: N/A)]*

   Answer: These three keys form a hierarchy — each one is a narrower version of the one before it.

   ![Three nested ellipses showing the relationship between key types: the outermost is Super Key, inside it is Candidate Key, and innermost is Primary Key](images/dbms-keys-relation.jpg)

   *Super key ⊇ Candidate key ⊇ Primary key. (Diagram: GeeksforGeeks, "Types of Keys in Relational Model".)*

   - `Super key` — any set of one or more attributes that uniquely identifies a row. It **may include extra attributes** beyond what identification needs.
   - `Candidate key` — a **minimal** super key: it loses its uniqueness if any attribute is removed.
   - `Primary key` — the **one** candidate key chosen to identify rows. It can never be `NULL`.

   Worked example
   ```
      STUDENT(STUD_NO, SNAME, ADDRESS, PHONE)
      STUD_NO is unique; PHONE is unique; SNAME and ADDRESS are not.

      SUPER KEYS (many):
         {STUD_NO}
         {PHONE}
         {STUD_NO, SNAME}              <- works, but SNAME is useless
         {PHONE, ADDRESS}              <- works, but ADDRESS is useless
         {STUD_NO, SNAME, ADDRESS, PHONE}

      CANDIDATE KEYS (the minimal ones only):
         {STUD_NO}
         {PHONE}

      PRIMARY KEY (one is chosen):
         STUD_NO                       <- short, stable, never changes
      ALTERNATE KEY:
         PHONE
   ```

   How to tell them apart quickly
   ```
      "Does it identify a row uniquely?"          yes -> SUPER KEY
      "Can I drop any attribute and stay unique?"  no -> also CANDIDATE KEY
      "Did the designer officially choose it?"    yes -> PRIMARY KEY
   ```

   Points to note
   - A good primary key is short, never changes, and is never `NULL`. That is why `STUD_NO` is preferred over `PHONE` — a student may change their phone number, but their roll number stays fixed.

5. **What is primary key and foreign key with example?** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 499 (ET: N/A)]*

   Answer:
   - `Primary key` — a column (or set of columns) that uniquely identifies each row. It combines `UNIQUE` and `NOT NULL`, so it can never repeat and never be empty. Example: `emp_id` in `Employee(emp_id, name, dept_id)`.
   - `Foreign key` — a column that references another table's primary key, linking the two. It **can repeat and can be NULL**. Example: `dept_id` in `Employee` references `Department(dept_id)`.

   Full worked example
   ```sql
   CREATE TABLE Department (
       dept_id   INT PRIMARY KEY,          -- primary key of Department
       dept_name VARCHAR(50)
   );

   CREATE TABLE Employee (
       emp_id  INT PRIMARY KEY,            -- primary key of Employee
       name    VARCHAR(50),
       dept_id INT,
       FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
   );
   ```
   ```
      Department                      Employee
      dept_id | dept_name             emp_id | name  | dept_id
      --------+----------             -------+-------+--------
         10   | IT                     101   | Karim |   10
         20   | HR                     102   | Rahim |   10    <- repeats
                                       103   | Jolil |   20
   ```

   What each one prevents
   ```
      INSERT INTO Employee VALUES (101, 'Nadia', 10);
          -> REJECTED: emp_id 101 already exists (primary key must be unique)

      INSERT INTO Employee VALUES (104, 'Nadia', NULL);
          -> ACCEPTED: a foreign key MAY be null (not yet assigned)

      INSERT INTO Employee VALUES (105, 'Nadia', 99);
          -> REJECTED: department 99 does not exist (foreign key violation)
   ```

   Key differences to remember
   - The primary key value must be **unique**; the foreign key value may **repeat** — employees 101 and 102 both sit in department 10.
   - The primary key can never be `NULL`; a foreign key may be, meaning "not linked to any department yet".
   - A table has **exactly one** primary key but may have **several** foreign keys.

6. **Explain Primary key, Candidate key, and Foreign key.** *[Teletalk Assistant Manager (IT) 2023 compact it 468 (ET: N/A)]*

   Answer:
   - `Candidate key` — a **minimal** super key with no redundant attribute. A table may have several, and each one must be unique.
   - `Primary key` — the candidate key **chosen** to identify rows. The DBMS enforces it as `UNIQUE` and `NOT NULL`.
   - `Foreign key` — an attribute in one table that **references the primary key of another** table. It can repeat and can be NULL.

   One example showing all three
   ```
      STUDENT(STUD_NO, SNAME, ADDRESS, PHONE)
         STUD_NO unique -> candidate key
         PHONE   unique -> candidate key
         choose STUD_NO -> PRIMARY KEY
         PHONE left over -> alternate key

      STUDENT_COURSE(STUD_NO, COURSE_NO, COURSE_NAME)
         STUD_NO -> FOREIGN KEY referencing STUDENT(STUD_NO)
         {STUD_NO, COURSE_NO} -> composite candidate key
   ```
   ```sql
   CREATE TABLE Student (
       STUD_NO INT PRIMARY KEY,
       SNAME   VARCHAR(50),
       ADDRESS VARCHAR(80),
       PHONE   VARCHAR(15) UNIQUE        -- the alternate candidate key
   );

   CREATE TABLE Student_Course (
       STUD_NO   INT,
       COURSE_NO VARCHAR(10),
       PRIMARY KEY (STUD_NO, COURSE_NO),                -- composite key
       FOREIGN KEY (STUD_NO) REFERENCES Student(STUD_NO) -- foreign key
   );
   ```

   | Point | Candidate key | Primary key | Foreign key |
   |---|---|---|---|
   | Count per table | Several possible | Exactly one | Several possible |
   | NULL | Usually not allowed | Never | Allowed |
   | Repeats | Never | Never | Yes |
   | Works | Inside its own table | Inside its own table | Across two tables |

   Points to note
   - Notice `Student_Course` needs a **composite** primary key `(STUD_NO, COURSE_NO)` — neither column alone is unique, because one student takes many courses and one course has many students.

7. **(খ) Primary key এবং Super key এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 625 (ET: N/A)]*

   Answer: মূল পার্থক্য হলো `minimality` — super key-তে অপ্রয়োজনীয় বাড়তি attribute থাকতে পারে, কিন্তু primary key সবসময় minimal এবং একটিই হয়।

   | Point | Primary key | Super key |
   |---|---|---|
   | Minimality | Minimal — কোনো বাড়তি attribute নেই | বাড়তি, অপ্রয়োজনীয় attribute থাকতে পারে |
   | Count per table | ঠিক একটি | অনেকগুলো থাকতে পারে |
   | NULL | কখনোই নয় | এর ভেতরের attribute-এর উপর নির্ভর করে |
   | Chosen by | ডিজাইনার বেছে নেন | কেউ বেছে নেয় না — এটি শুধু data-র একটি ধর্ম |
   | DBMS enforce করে? | হ্যাঁ, constraint হিসেবে | না, এটি তাত্ত্বিক ধারণা |

   উদাহরণ
   ```
      STUDENT(STUD_NO, SNAME, ADDRESS, PHONE)
      STUD_NO unique, PHONE unique

      Super keys : {STUD_NO}, {PHONE}, {STUD_NO, SNAME},
                   {STUD_NO, PHONE}, {STUD_NO, SNAME, ADDRESS} ...  (অনেক)

      {STUD_NO, SNAME}-ও একটি super key, কারণ এটি row আলাদা করতে পারে।
      কিন্তু SNAME বাদ দিলেও {STUD_NO} একাই কাজ করে — তাই এটি minimal নয়।

      Primary key : STUD_NO     <- একটিমাত্র, minimal, NOT NULL
   ```

   Points to note
   - প্রতিটি primary key-ই একটি super key, কিন্তু প্রতিটি super key primary key নয়।
   - সম্পর্কটি মনে রাখুন: `Super key ⊇ Candidate key ⊇ Primary key`.
   - একটি table-এ super key অনেক থাকতে পারে, candidate key একাধিক থাকতে পারে, কিন্তু primary key **একটিই**।

8. **Super key and Candidate key finding from table.** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 648 (ET: BUET)]*

   Answer: The exact table was not printed with the question, so the general method is shown below with a worked example.

   The method
   ```
      Step 1 - For each attribute set, use the functional dependencies to
               work out which attributes it determines.
      Step 2 - If it determines ALL attributes of the relation
               -> it is a SUPER KEY.
      Step 3 - If it is a super key AND no proper subset of it is also a
               super key -> it is a CANDIDATE KEY.
   ```

   Worked example from a table
   ```
      STUDENT(STUD_NO, SNAME, ADDRESS, PHONE)

      STUD_NO | SNAME | ADDRESS | PHONE
      --------+-------+---------+--------
         1    | Karim | Dhaka   | 0171...
         2    | Rahim | Khulna  | 0172...
         3    | Karim | Dhaka   | 0173...     <- SNAME and ADDRESS repeat

      Check each column for uniqueness:
         STUD_NO -> 1, 2, 3        all different  -> unique
         PHONE   -> all different                 -> unique
         SNAME   -> "Karim" twice                 -> NOT unique
         ADDRESS -> "Dhaka" twice                 -> NOT unique

      CANDIDATE KEYS : {STUD_NO}, {PHONE}

      SUPER KEYS     : every set containing STUD_NO or PHONE -
                       {STUD_NO}, {PHONE}, {STUD_NO,SNAME},
                       {STUD_NO,ADDRESS}, {PHONE,SNAME},
                       {STUD_NO,PHONE,SNAME,ADDRESS} ...
   ```

   A counting shortcut
   - If a relation has `n` attributes and `{A}` is a candidate key, every subset of the other `n−1` attributes can be added to it. That gives `2^(n-1)` super keys containing A.
   - Above, n = 4 and `{STUD_NO}` is a candidate key, so **2³ = 8** super keys contain STUD_NO.

   Points to note
   - Uniqueness must hold for **all possible data**, not only the rows you can see. `SNAME` might look unique in a small sample, but two students can share a name, so it is never a key.
   - Every candidate key is a super key; the reverse is true only when the super key cannot be reduced further.

9. **From Functional Dependency for determine candidate key.** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 661 (ET: N/A)]*

   Answer: A candidate key is found from a set of `functional dependencies` (FDs) by finding the **smallest attribute set that determines every attribute of the relation**.

   The procedure
   ```
      Step 1 - For each attribute set, use the FDs to work out which
               attributes it determines (its CLOSURE, written X+).
      Step 2 - If X+ = all attributes of the relation -> X is a SUPER KEY.
      Step 3 - If X is a super key and no proper subset of X is also a
               super key -> X is a CANDIDATE KEY.
   ```

   Worked example — R(A, B, C, D, E, F)
   ```
      Functional dependencies:  AB -> CDEF ,  CD -> ABEF

      | Set | Determines          | Super key? |
      |-----|---------------------|------------|
      | AB  | C, D, E, F  -> ALL  | YES        |
      | CD  | A, B, E, F  -> ALL  | YES        |
      | CB  | only D and F        | No (cannot get A or E) |
      | D   | only B and C        | No (cannot get A, E or F) |

      AB and CD are super keys.
      Neither A alone nor B alone is a super key; the same for C and D.
      So BOTH {A,B} and {C,D} are CANDIDATE KEYS.
   ```

   A simpler example
   ```
      R(A, B, C)     FDs:  A -> B ,  B -> C

      {A}+ : start {A}
             A -> B , add B      -> {A,B}
             B -> C , add C      -> {A,B,C}   = all attributes
             {A} is a super key, and cannot be made smaller
             -> {A} is a CANDIDATE KEY

      {B}+ : {B,C}   (A missing)  -> not a key
      {C}+ : {C}                  -> not a key
   ```

   A shortcut that saves time in the exam
   - An attribute that appears **only on the left side** of every FD can never be determined by anything else, so it **must** be part of every candidate key. Start your trial sets with those attributes.
   - An attribute appearing **only on the right side** is never part of any candidate key.
   - An attribute appearing on **neither** side must be in every candidate key too.

   Points to note
   - A relation can have more than one candidate key, as the R(A..F) example shows. The designer then picks one of them as the primary key, and the rest become alternate keys.

10. **Relation to find primary key, candidate key, super key.** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 663 (ET: N/A)]*

    Answer: The exact relation was not printed with the question, so the general procedure is given, followed by a worked example.

    The procedure
    - **Candidate key(s)**: find the minimal attribute set(s) whose closure (using the functional dependencies) covers every attribute of the relation.
    - **Primary key**: choose one candidate key — usually the shortest, simplest and most stable one.
    - **Super keys**: every set that **contains** a candidate key, plus any extra attributes.

    Worked example
    ```
       STUDENT(STUD_NO, SNAME, ADDRESS, PHONE)
       STUD_NO is unique, PHONE is unique

       Step 1 - CANDIDATE KEYS
          {STUD_NO}+ = all attributes, cannot be reduced  -> candidate key
          {PHONE}+   = all attributes, cannot be reduced  -> candidate key
          {SNAME}    is not unique  -> not a key

       Step 2 - PRIMARY KEY
          choose {STUD_NO}   (short, numeric, never changes)
          {PHONE} becomes an ALTERNATE key

       Step 3 - SUPER KEYS
          every set containing STUD_NO or PHONE:
          {STUD_NO}, {PHONE}, {STUD_NO, SNAME}, {STUD_NO, ADDRESS},
          {PHONE, SNAME}, {STUD_NO, PHONE}, {STUD_NO, SNAME, ADDRESS} ...
    ```

    How to choose which candidate key becomes the primary key
    - **Short and simple** — a single numeric column beats a long text column, because it is copied into every table that references it.
    - **Stable** — it must never change. A phone number or email can change; a roll number cannot.
    - **Never NULL** — a primary key column must always have a value.
    - **Meaningless is safer** — a `surrogate key` such as an auto-increment id carries no business meaning, so a change in business rules cannot break it.

    Points to note
    - The relationship is always `Super key ⊇ Candidate key ⊇ Primary key`. A table can have many super keys, several candidate keys, and exactly one primary key.

11. **(a) Differentiate among foreign key, candidate key, and primary key.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 694 (ET: N/A)]*

    Answer: The simplest way to separate these three: a `candidate key` is a **possible** identifier, the `primary key` is the **chosen** identifier, and a `foreign key` is not an identifier at all — it is a **link** to another table.

    | Point | Candidate key | Primary key | Foreign key |
    |---|---|---|---|
    | Where it works | Inside its own table | Inside its own table | Across two tables |
    | Count per table | Several possible | Exactly one | Several possible |
    | NULL allowed | Usually not | **Never** | Yes |
    | Duplicates | Never | Never | **Allowed** |
    | Purpose | A potential unique identifier | The official identifier | Enforces a relationship between tables |
    | Integrity enforced | — | Entity integrity | Referential integrity |

    One example showing all three
    ```
       STUDENT(STUD_NO, SNAME, PHONE)
          STUD_NO, PHONE both unique -> both CANDIDATE keys
          STUD_NO chosen             -> PRIMARY key
          PHONE left over            -> alternate key

       STUDENT_COURSE(STUD_NO, COURSE_NO)
          STUD_NO -> FOREIGN key referencing STUDENT(STUD_NO)

       STUDENT                       STUDENT_COURSE
       STUD_NO | SNAME | PHONE       STUD_NO | COURSE_NO
       --------+-------+-------      --------+----------
          1    | Karim | 017..          1    |  CSE101
          2    | Rahim | 018..          1    |  CSE102   <- repeats here
                                        2    |  CSE101
    ```
    The same column `STUD_NO` is a primary key in `STUDENT` (never repeats) and a foreign key in `STUDENT_COURSE` (repeats freely). **The role depends on which table it sits in.**

    Points to note
    - Entity integrity = the primary key is unique and not `NULL`. Referential integrity = a foreign key value must either be `NULL` or match an existing primary key value in the parent table.

12. **Explain the primary key and composite key with respect to database.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 745 (ET: N/A)]*

    Answer:
    - `Primary key` — the column (or set of columns) chosen to uniquely identify every row. It combines `UNIQUE` and `NOT NULL`.
    - `Composite key` — a key made of **two or more attributes together**. It is used when no single column is unique on its own, and it can serve as the primary key when the table has no single-column candidate.

    Why a composite key is needed
    ```
       STUDENT_COURSE(STUD_NO, COURSE_NO, COURSE_NAME)

       STUD_NO | COURSE_NO | COURSE_NAME
       --------+-----------+------------
          1    |  CSE101   | DBMS
          1    |  CSE102   | OS           <- STUD_NO repeats
          2    |  CSE101   | DBMS         <- COURSE_NO repeats
          2    |  CSE102   | OS

       STUD_NO   alone -> repeats, not unique
       COURSE_NO alone -> repeats, not unique
       (STUD_NO, COURSE_NO) together -> unique!   <- COMPOSITE KEY
    ```
    One student enrols in many courses, and one course holds many students. Only the **pair** identifies a single row.

    ```sql
    CREATE TABLE Student_Course (
        STUD_NO     INT,
        COURSE_NO   VARCHAR(10),
        COURSE_NAME VARCHAR(50),
        PRIMARY KEY (STUD_NO, COURSE_NO)     -- composite primary key
    );
    ```

    | Point | Simple primary key | Composite key |
    |---|---|---|
    | Columns used | One | Two or more |
    | When used | A naturally unique column exists | No single column is unique |
    | Typical case | `emp_id` in Employee | `(STUD_NO, COURSE_NO)` in Student_Course |
    | Referenced by a foreign key | Easy, one column | Harder — all columns must be referenced |

    Points to note
    - A composite key is still **one** primary key; it just happens to be built from several columns. A table never has two primary keys.
    - Composite keys appear naturally in the junction table of a many-to-many relationship, which is exactly what `Student_Course` is.
    - When a composite key becomes awkward to reference, a `surrogate key` (an auto-increment id with no business meaning) is often added instead.

13. **(খ) Relational Database Design এ Primary Key ও Foreign Key বলতে কি বুঝায়? উদাহরণসহ লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 769 (ET: N/A)]*

    Answer:
    - `Primary key` — যে column প্রতিটি row-কে স্বতন্ত্রভাবে চিহ্নিত করে। এটি `UNIQUE` ও `NOT NULL` দুটোই, তাই কখনো পুনরাবৃত্তি হয় না এবং কখনো ফাঁকা থাকে না। উদাহরণ: `student_id` in `Student(student_id, name)`.
    - `Foreign key` — যে column অন্য table-এর primary key-কে reference করে, ফলে দুটি table যুক্ত হয়। এটি **পুনরাবৃত্তি হতে পারে এবং `NULL`-ও হতে পারে**। উদাহরণ: `student_id` in `Enrollment(student_id, course_id)` references `Student(student_id)`.

    উদাহরণসহ ব্যাখ্যা
    ```
       Student (parent)                 Enrollment (child)
       student_id | name                student_id | course_id
       -----------+-------              -----------+----------
           101    | Karim                   101    |  CSE101
           102    | Rahim                   101    |  CSE102
           103    | Jolil                   102    |  CSE101
              ^                                ^
         PRIMARY KEY                      FOREIGN KEY
         (কখনো পুনরাবৃত্তি হয় না)          (বারবার আসতে পারে)
    ```

    ```sql
    CREATE TABLE Student (
        student_id INT PRIMARY KEY,
        name       VARCHAR(50)
    );

    CREATE TABLE Enrollment (
        student_id INT,
        course_id  VARCHAR(10),
        PRIMARY KEY (student_id, course_id),
        FOREIGN KEY (student_id) REFERENCES Student(student_id)
    );
    ```

    Relational Database Design-এ এদের ভূমিকা
    - Primary key `entity integrity` নিশ্চিত করে — প্রতিটি row আলাদাভাবে চিহ্নিত করা যায়, কোনো duplicate বা `NULL` থাকে না।
    - Foreign key `referential integrity` নিশ্চিত করে — যে student নেই, তার নামে enrollment ঢোকানো যাবে না।
    - দুটি মিলে আলাদা table-এর সম্পর্কিত data সঠিকভাবে `JOIN` করা সম্ভব হয়:
    ```sql
    SELECT s.name, e.course_id
    FROM Student s JOIN Enrollment e ON s.student_id = e.student_id;
    ```

    Points to note
    - একটি table-এ primary key **একটিই** হয়, কিন্তু foreign key **একাধিক** থাকতে পারে।
    - Foreign key `NULL` হতে পারে, যার অর্থ "এখনো কোনো parent row-এর সাথে যুক্ত নয়"।

14. **(b) What are purpose of using foreign key in a database? Give suitable example.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 802 (ET: N/A)]*

    Answer: A foreign key's purpose is to **link data between two tables** and to enforce `referential integrity` — making sure a value in one table always points to a row that genuinely exists in the referenced table.

    The purposes, one by one
    - **Links two tables** — it is the mechanism that makes a database *relational*. The foreign key points to a field that is the primary key of another table.
    - **Enforces referential integrity** — the database itself refuses any value that does not exist in the parent table, so the rule holds even if an application forgets to check.
    - **Expresses the real relationship** in the schema, so the design documents itself. Reading it tells you that an order belongs to a customer.
    - **Prevents orphan records** — rows referencing a parent that no longer exists.
    - **Controls deletion and update** through `ON DELETE` / `ON UPDATE` rules (`RESTRICT`, `CASCADE`, `SET NULL`).
    - **Avoids duplicating data** — the customer's name and address are stored once in `Customer`, not repeated in every order row.
    - **Makes correct JOINs possible**, because the linking column is explicit and guaranteed valid.

    Example
    ```sql
    CREATE TABLE Customer (
        customer_id INT PRIMARY KEY,
        name        VARCHAR(50)
    );

    CREATE TABLE Orders (
        order_id    INT PRIMARY KEY,
        customer_id INT,
        amount      DECIMAL(10,2),
        FOREIGN KEY (customer_id) REFERENCES Customer(customer_id)
    );
    ```
    ```
       Customer                   Orders
       customer_id | name         order_id | customer_id | amount
       ------------+------        ---------+-------------+-------
           1       | Karim           5001  |      1      | 2500
           2       | Rahim           5002  |      1      | 1800   <- repeats
                                     5003  |      2      | 3200

       INSERT INTO Orders VALUES (5004, 9, 500);
          -> REJECTED. Customer 9 does not exist.
             An order can never exist without a real customer.
    ```

    Points to note
    - A foreign key must reference a `PRIMARY KEY` or a `UNIQUE` column of the parent table — it cannot point at an ordinary column.
    - A foreign key value may be `NULL`, which means "not linked to any parent yet".
    - The cost is a small performance overhead on every insert, update and delete, because the database checks the parent table each time. The safety is almost always worth it.

15. **What is primary key?** *[BCC CA Monitoring System Project 2021 compact it 829 (ET: N/A)]*

    Answer: A `primary key` is a column (or set of columns) used to ensure that the data in that column is **unique**. It uniquely identifies every row of a table, and it can never hold a `NULL` value.

    The three rules a primary key must obey
    - **Unique** — no two rows may share the same value.
    - **Not NULL** — every row must have a value. A missing identifier would make the row impossible to identify.
    - **Only one per table** — a table has exactly one primary key, though that key may be built from several columns (a composite key).

    It can be an existing column, or one the database generates automatically from a defined sequence (a `surrogate key`).

    Example
    ```sql
    CREATE TABLE Student (
        STUD_NO INT PRIMARY KEY,       -- unique + not null, automatically
        SNAME   VARCHAR(50),
        ADDRESS VARCHAR(80)
    );
    ```
    ```
       STUD_NO | SNAME | ADDRESS
       --------+-------+--------
          1    | Karim | Dhaka
          2    | Rahim | Khulna
          3    | Jolil | Sylhet

       INSERT INTO Student VALUES (1, 'Nadia', 'Rajshahi');
           -> REJECTED: STUD_NO 1 already exists

       INSERT INTO Student VALUES (NULL, 'Nadia', 'Rajshahi');
           -> REJECTED: primary key cannot be NULL
    ```

    What makes a **good** primary key
    - **Short and simple** — preferably one numeric column, because its value is copied into every table that references it.
    - **Stable** — it must never change. Use a roll number, not an email or phone number, which people do change.
    - **Meaningless** — a surrogate auto-increment `id` carries no business meaning, so a change in business rules cannot break it.

    Points to note
    - The DBMS automatically creates an `index` on the primary key, which is why lookups by primary key are very fast.
    - A primary key enforces `entity integrity`, one of the integrity rules of the relational model.
    - A value in a primary key column cannot be deleted while another table's foreign key still references it.

16. **What is Primary key, Unique key and Forgein key.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 874 (ET: N/A)]*

    Answer: All three enforce rules on columns, but they differ in uniqueness, `NULL` handling and purpose.

    - `Primary key` — uniquely identifies each row. **Exactly one** per table. It combines `UNIQUE` and `NOT NULL`, so it can never be empty.
    - `Unique key` — also prevents duplicate values in a column, but a table can have **several** unique keys, and in most databases a unique column may contain one `NULL`.
    - `Foreign key` — a column referencing another table's primary key, which links the two tables. Its values **may repeat and may be NULL**.

    | Point | Primary key | Unique key | Foreign key |
    |---|---|---|---|
    | Purpose | Identify each row | Prevent duplicate values | Link two tables |
    | Count per table | Exactly one | Many allowed | Many allowed |
    | NULL allowed | **Never** | Usually one NULL | Yes |
    | Duplicate values | Never | Never | **Yes, freely** |
    | Index created | Clustered (usually) | Non-clustered | None automatically |
    | Integrity type | Entity integrity | Uniqueness | Referential integrity |

    Example using all three
    ```sql
    CREATE TABLE Employee (
        emp_id  INT PRIMARY KEY,                 -- primary key
        email   VARCHAR(80) UNIQUE,              -- unique key
        nid     VARCHAR(20) UNIQUE,              -- another unique key
        dept_id INT,
        FOREIGN KEY (dept_id) REFERENCES Department(dept_id)   -- foreign key
    );
    ```
    ```
       emp_id | email      | nid    | dept_id
       -------+------------+--------+--------
        101   | a@x.com    | 123456 |   10
        102   | b@x.com    | 789012 |   10     <- dept_id repeats: fine
        103   | NULL       | 345678 |   20     <- NULL email: allowed
        104   | a@x.com    | 901234 |   20     <- REJECTED, email repeats
    ```

    Points to note
    - The one-line exam answer: *a primary key is a unique key that additionally cannot be NULL, and there can only be one of it.*
    - A table may have no unique key and no foreign key, but a well-designed table always has a primary key.

17. **Database Management System (DBMS) বলতে কী বোঝেন? Relational database -এ Primary key এবং Foreign key -এর ভূমিকা উদাহরণসহ সংক্ষেপে বর্ণনা করুন?** *[41th BCS 2021 compact it 882 (ET: N/A)]*

    Answer: A `DBMS` (Database Management System) হলো এমন software যা ব্যবহারকারীকে ডাটাবেজ তৈরি, সংরক্ষণ, query ও পরিচালনা করতে দেয় — দক্ষতার সাথে এবং নিরাপদে। এটি ব্যবহারকারী/application এবং প্রকৃত data file-এর মাঝখানে একটি স্তর হিসেবে কাজ করে, যাতে data কীভাবে disk-এ রাখা আছে তা জানতে না হয়। উদাহরণ: MySQL, Oracle, PostgreSQL, SQL Server, MongoDB.

    DBMS-এর প্রধান কাজ
    - Data সংরক্ষণ, পরিবর্তন ও অনুসন্ধান (`INSERT`, `UPDATE`, `DELETE`, `SELECT`)
    - Data redundancy কমানো এবং consistency রক্ষা করা
    - Security ও access control — কে কোন data দেখতে পাবে তা নিয়ন্ত্রণ
    - Backup ও recovery, এবং একসাথে অনেক ব্যবহারকারীর জন্য concurrency control
    - Integrity constraint প্রয়োগ করা

    Primary key ও Foreign key-এর ভূমিকা
    - `Primary key` নিজের table-এর প্রতিটি row-কে স্বতন্ত্রভাবে চিহ্নিত করে, যেমন `dept_id` in `Department`। এটি `UNIQUE` ও `NOT NULL` — অর্থাৎ `entity integrity` নিশ্চিত করে।
    - `Foreign key` এক table-এর row-কে অন্য table-এর primary key reference করে যুক্ত করে, যেমন `dept_id` in `Employee` referencing `Department(dept_id)`। এটি `referential integrity` নিশ্চিত করে। Foreign key পুনরাবৃত্তি হতে পারে এবং `NULL`-ও হতে পারে।

    উদাহরণ
    ```
       Department                      Employee
       dept_id | dept_name             emp_id | name  | dept_id
       --------+----------             -------+-------+--------
          10   | IT                     101   | Karim |   10
          20   | HR                     102   | Rahim |   10   <- পুনরাবৃত্তি
                                        103   | Jolil |   20
           ^                                              ^
       PRIMARY KEY  <-------------------------------  FOREIGN KEY
    ```
    ```sql
    -- এই দুটি key থাকার কারণেই table দুটি সঠিকভাবে যুক্ত করা যায়
    SELECT e.name, d.dept_name
    FROM Employee e JOIN Department d ON e.dept_id = d.dept_id;
    ```
    - `dept_id = 99` দিয়ে কোনো employee ঢোকানো যাবে না, কারণ সেই department-ই নেই। এভাবেই relational table গুলো connected এবং consistent থাকে।

    Points to note
    - `Database` আর `DBMS` এক নয়। Database হলো সংরক্ষিত তথ্যের সংগ্রহ; DBMS হলো সেই তথ্য পরিচালনার software — পরীক্ষায় এই পার্থক্যটি প্রায়ই জানতে চাওয়া হয়।

18. **(b) Explain the different type of database keys with examples.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 887 (ET: N/A)]*

    Answer: A `key` is an attribute, or set of attributes, used to identify rows or to link tables. The relational model defines several kinds, each with its own job.

    ![Three nested ellipses showing the relationship between key types: the outermost is Super Key, inside it is Candidate Key, and innermost is Primary Key](images/dbms-keys-relation.jpg)

    *The containment relationship between the three main key types. (Diagram: GeeksforGeeks, "Types of Keys in Relational Model".)*

    | Key type | Meaning | Example |
    |---|---|---|
    | Super key | Any attribute set that uniquely identifies a row; may hold extra attributes | `{STUD_NO, SNAME}` in STUDENT |
    | Candidate key | A **minimal** super key — no redundant attribute | `{STUD_NO}` |
    | Primary key | The chosen candidate key; `UNIQUE` + `NOT NULL` | `STUD_NO` |
    | Alternate key | A candidate key **not** chosen as primary | `PHONE` |
    | Composite key | A key made of two or more attributes | `{STUD_NO, COURSE_NO}` |
    | Foreign key | References another table's primary key; may repeat, may be NULL | `STUD_NO` in STUDENT_COURSE |
    | Secondary key | A non-unique column used for searching | `STUD_NAME` — names repeat |
    | Surrogate key | A system-generated artificial id, usually auto-increment, with no real-world meaning | `STUDENT_ID` |

    Worked example on one schema
    ```
       STUDENT(STUD_NO, SNAME, ADDRESS, PHONE)
          STUD_NO unique, PHONE unique

          Super keys     : {STUD_NO}, {PHONE}, {STUD_NO,SNAME},
                           {PHONE,ADDRESS}, {STUD_NO,SNAME,ADDRESS,PHONE} ...
          Candidate keys : {STUD_NO}, {PHONE}         <- minimal only
          Primary key    : STUD_NO
          Alternate key  : PHONE
          Secondary key  : SNAME  (useful for searching, but repeats)

       STUDENT_COURSE(STUD_NO, COURSE_NO, COURSE_NAME)
          Composite candidate key : (STUD_NO, COURSE_NO)
          Foreign key             : STUD_NO -> STUDENT(STUD_NO)
    ```

    ```sql
    CREATE TABLE Student (
        STUD_NO INT PRIMARY KEY,                -- primary (and candidate) key
        SNAME   VARCHAR(50),
        ADDRESS VARCHAR(80),
        PHONE   VARCHAR(15) UNIQUE              -- alternate / unique key
    );

    CREATE TABLE Student_Course (
        STUD_NO   INT,
        COURSE_NO VARCHAR(10),
        PRIMARY KEY (STUD_NO, COURSE_NO),       -- composite key
        FOREIGN KEY (STUD_NO) REFERENCES Student(STUD_NO)
    );
    ```

    Points to note
    - A `surrogate key` is preferred in practice when no natural column is both short and permanently stable — an auto-increment id can never be broken by a change in business rules.
    - The hierarchy `Super ⊇ Candidate ⊇ Primary` is the single most-asked point from this topic.

19. **What is the Primary key, Candidate key and Super key?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 921 (ET: N/A)]*

    Answer: These three form a hierarchy, each narrower than the one before.

    - `Super key` — any set of one or more attributes that uniquely identifies a row. It **may include extra attributes** beyond what is needed.
    - `Candidate key` — a **minimal** super key: remove any attribute and it loses its uniqueness.
    - `Primary key` — the **one** candidate key chosen to identify rows. It is `UNIQUE` and `NOT NULL`.

    ```
       +---------------------------------------+
       |              SUPER KEY                |   many per table
       |   +-------------------------------+   |
       |   |       CANDIDATE KEY           |   |   minimal ones only
       |   |   +-----------------------+   |   |
       |   |   |     PRIMARY KEY       |   |   |   exactly ONE
       |   |   +-----------------------+   |   |
       |   +-------------------------------+   |
       +---------------------------------------+
    ```

    Worked example
    ```
       STUDENT(STUD_NO, SNAME, PHONE)
       STUD_NO unique, PHONE unique, SNAME not unique

       SUPER KEYS     : {STUD_NO}, {PHONE}, {STUD_NO,SNAME},
                        {PHONE,SNAME}, {STUD_NO,PHONE}, {STUD_NO,PHONE,SNAME}

       CANDIDATE KEYS : {STUD_NO}, {PHONE}
           Why not {STUD_NO, SNAME}?  Because SNAME can be dropped and
           {STUD_NO} alone is still unique -> it is not minimal.

       PRIMARY KEY    : STUD_NO      (chosen by the designer)
       ALTERNATE KEY  : PHONE
    ```

    | Point | Super key | Candidate key | Primary key |
    |---|---|---|---|
    | Minimal | Not necessarily | Always | Always |
    | Count per table | Many | One or more | Exactly one |
    | NULL allowed | Depends | Usually not | Never |
    | Chosen by designer | No | No | Yes |
    | Enforced by DBMS | No | Only if declared `UNIQUE` | Yes |

    Points to note
    - Test for a candidate key in two steps: first check it is unique, then check that no attribute can be removed while it stays unique.

20. **Difference between Primary key and Unique Key, Drop and Purge, Delete and Truncate.** *[RAKUB Assistant Database Administrator 2020 compact it 1013-1014 (ET: E-Zone)]*

    Answer: Three separate comparisons are asked. Each is below.

    **(a) Primary key vs Unique key**

    | Point | Primary key | Unique key |
    |---|---|---|
    | Count per table | Exactly one | Can be several |
    | NULL allowed | **Never** | Usually one NULL allowed |
    | Purpose | Identifies the row | Only prevents duplicate values |
    | Index type | Clustered index (usually) | Non-clustered index |
    - In one line: a primary key is a unique key that **additionally cannot be NULL**, and there can only be one.

    **(b) DROP vs PURGE**

    | Point | DROP | PURGE |
    |---|---|---|
    | Effect | Removes the table; in Oracle it goes to the recycle bin | Permanently removes it, bypassing the recycle bin |
    | Recoverable | Yes, via `FLASHBACK` (Oracle) | No |
    | Space released | Not immediately | Immediately |
    ```sql
    DROP TABLE Employee;             -- goes to recycle bin, recoverable
    DROP TABLE Employee PURGE;       -- gone forever, no recovery
    PURGE RECYCLEBIN;                -- empties the whole recycle bin
    ```

    **(c) DELETE vs TRUNCATE**

    | Aspect | DELETE | TRUNCATE |
    |---|---|---|
    | What it removes | Chosen rows | All rows |
    | Command type | **DML** | **DDL** |
    | `WHERE` clause | Supported | Not supported |
    | Table structure | Kept | Kept |
    | Speed | Slower for large deletions | Faster for clearing all rows |
    | Rollback | Possible before commit | Usually not |
    ```sql
    DELETE FROM employee WHERE employee_id = 5;   -- removes one row
    DELETE FROM employee;                         -- removes all rows, slowly
    TRUNCATE TABLE employee;                      -- empties the table, fast
    ```

    The whole family in one picture
    ```
       DELETE FROM  -> removes chosen rows   (table stays, undoable, filterable)
       TRUNCATE     -> empties the table     (table stays, fast, not undoable)
       DROP TABLE   -> removes the table     (structure gone too)
       PURGE        -> makes the removal permanent, no recycle bin
    ```

    Points to note
    - `TRUNCATE` is a DDL command even though it removes rows, because it deallocates whole data pages instead of deleting rows one by one. That is exactly why it is faster and cannot normally be rolled back.

21. **Example Foreign key in RDBMS.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1035 (ET: BUET)]*

    Answer: A `foreign key` is a column in one table that references the primary key of another table, so every value in it must already exist in the parent table. It links data between two tables.

    ```sql
    CREATE TABLE Department (
        dept_id   INT PRIMARY KEY,
        dept_name VARCHAR(50)
    );

    CREATE TABLE Employee (
        emp_id  INT PRIMARY KEY,
        name    VARCHAR(50),
        dept_id INT,
        FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
    );
    ```
    Here `dept_id` in `Employee` is a foreign key referencing `Department`'s primary key, so every employee must belong to a department that actually exists.

    What it enforces
    ```
       Department (parent)             Employee (child)
       dept_id | dept_name             emp_id | name  | dept_id
       --------+----------             -------+-------+--------
          10   | IT                     101   | Karim |   10
          20   | HR                     102   | Rahim |   10   <- repeats, allowed
                                        103   | Jolil |   20

       INSERT INTO Employee VALUES (104, 'Nadia', 99);
           -> ERROR: foreign key constraint fails
              (department 99 does not exist)

       DELETE FROM Department WHERE dept_id = 10;
           -> ERROR: employees 101 and 102 still reference it
    ```

    Adding a foreign key to an existing table
    ```sql
    ALTER TABLE Employee
    ADD CONSTRAINT fk_emp_dept
    FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
    ON DELETE SET NULL
    ON UPDATE CASCADE;
    ```

    A second common example — the many-to-many case
    ```sql
    CREATE TABLE Student_Course (
        STUD_NO   INT,
        COURSE_NO VARCHAR(10),
        PRIMARY KEY (STUD_NO, COURSE_NO),
        FOREIGN KEY (STUD_NO)   REFERENCES Student(STUD_NO),
        FOREIGN KEY (COURSE_NO) REFERENCES Course(COURSE_NO)
    );
    ```
    This table has **two** foreign keys — a table may have many, unlike a primary key.

    Points to note
    - Give the constraint a name (`fk_emp_dept`) so it can be dropped or reported on clearly later.
    - `ON DELETE SET NULL` requires the foreign key column to be nullable. If it is declared `NOT NULL` the action fails, because the database cannot write the NULL.

22. **What is the difference between primary key and candidate key? Explain the foreign key with an example.** *[Bangladesh Competition Commission Programmer 2019 compact it 1061-1062 (ET: DU)]*

    Answer: **Primary key vs candidate key**

    A `candidate key` is any minimal unique identifier a table has; a `primary key` is the one candidate key actually **chosen** to be the official identifier. So a primary key is always a candidate key, but a table may have other candidate keys — the `alternate keys` — that were not chosen.

    | Point | Candidate key | Primary key |
    |---|---|---|
    | Count per table | Several possible | Exactly one |
    | Chosen by designer | No — it is a property of the data | Yes — a deliberate decision |
    | NULL | Usually not allowed | **Never** allowed |
    | Enforced by DBMS | Only if declared `UNIQUE` | Always, automatically |

    ```
       STUDENT(STUD_NO, SNAME, PHONE)
          STUD_NO unique -> candidate key
          PHONE   unique -> candidate key
          choose STUD_NO -> PRIMARY KEY
          PHONE          -> alternate key
    ```

    **Foreign key, with an example**

    A foreign key is a column that references another table's primary key, guaranteeing the referenced row exists. It may repeat and may be `NULL`.
    ```sql
    CREATE TABLE Customer (
        customer_id INT PRIMARY KEY,
        name        VARCHAR(50)
    );

    CREATE TABLE Loan (
        loan_id     INT PRIMARY KEY,
        customer_id INT,
        amount      DECIMAL(12,2),
        FOREIGN KEY (customer_id) REFERENCES Customer(customer_id)
    );
    ```
    ```
       Customer                    Loan
       customer_id | name          loan_id | customer_id | amount
       ------------+------         --------+-------------+--------
           1       | Karim           9001  |      1      | 500000
           2       | Rahim           9002  |      1      | 200000  <- repeats
                                     9003  |      2      | 750000

       A loan for customer_id = 7 would be REJECTED,
       because no such customer exists.
    ```
    This guarantees every loan belongs to a customer who genuinely exists — the bank can never hold a loan with nobody responsible for it.

23. **(খ) Candidate key and Composite key কাকে বলে?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1069 (ET: N/A)]*

    Answer:
    - `Candidate key` — একটি **minimal super key**, অর্থাৎ এমন সবচেয়ে ছোট attribute set যা প্রতিটি row-কে স্বতন্ত্রভাবে চিহ্নিত করতে পারে। এর কোনো attribute বাদ দিলেই uniqueness নষ্ট হয়ে যায়। একটি table-এ একাধিক candidate key থাকতে পারে।
    - `Composite key` — **দুই বা ততোধিক attribute** মিলে তৈরি একটি key। যখন কোনো একক column একা unique হয় না, তখন এটি দরকার হয়, এবং এটি primary key হিসেবেও কাজ করতে পারে।

    Candidate key উদাহরণ
    ```
       STUDENT(STUD_NO, SNAME, PHONE)
          STUD_NO সবসময় আলাদা -> candidate key
          PHONE   সবসময় আলাদা -> candidate key
          SNAME   পুনরাবৃত্তি হতে পারে -> key নয়

       {STUD_NO, SNAME} unique হলেও candidate key নয়,
       কারণ SNAME বাদ দিলেও {STUD_NO} একাই যথেষ্ট — এটি minimal নয়।
    ```

    Composite key উদাহরণ
    ```
       STUDENT_COURSE(STUD_NO, COURSE_NO, COURSE_NAME)

       STUD_NO | COURSE_NO | COURSE_NAME
       --------+-----------+------------
          1    |  CSE101   | DBMS
          1    |  CSE102   | OS          <- STUD_NO পুনরাবৃত্তি
          2    |  CSE101   | DBMS        <- COURSE_NO পুনরাবৃত্তি

       STUD_NO   একা unique নয়
       COURSE_NO একা unique নয়
       (STUD_NO, COURSE_NO) একসাথে unique  -> COMPOSITE KEY
    ```
    ```sql
    CREATE TABLE Student_Course (
        STUD_NO     INT,
        COURSE_NO   VARCHAR(10),
        COURSE_NAME VARCHAR(50),
        PRIMARY KEY (STUD_NO, COURSE_NO)   -- composite primary key
    );
    ```

    Points to note
    - Composite key মূলত many-to-many সম্পর্কের junction table-এ স্বাভাবিকভাবে আসে — এক ছাত্র অনেক কোর্সে, এক কোর্সে অনেক ছাত্র।
    - Composite key থাকলেও primary key **একটিই** — এটি শুধু একাধিক column নিয়ে গঠিত।

24. **(b) What happens when someone tries to delete an entry of a table that has referential integrity constraint? Explain with example.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1136-1138 (ET: N/A)]*

    Answer: If the row is referenced by a foreign key in another table, deleting it would create a `referential integrity` violation — a child row pointing at a parent that no longer exists. What actually happens depends on the `ON DELETE` rule defined for that foreign key.

    The three possible actions

    | Rule | What happens when the parent row is deleted |
    |---|---|
    | `RESTRICT` / `NO ACTION` (default) | The delete is **rejected** with a foreign key constraint error |
    | `ON DELETE CASCADE` | The parent row **and all dependent child rows** are deleted together |
    | `ON DELETE SET NULL` (or SET DEFAULT) | The parent row is deleted; the children's foreign key becomes `NULL` (or a default value) |

    Worked example
    ```
       Department (parent)             Employee (child)
       dept_id | dept_name             emp_id | name  | dept_id
       --------+----------             -------+-------+--------
          10   | IT                     101   | Karim |   10
          20   | HR                     102   | Rahim |   10
                                        103   | Jolil |   20

       Command:  DELETE FROM Department WHERE dept_id = 10;
    ```
    ```
       Case 1 - RESTRICT (the default)
          ERROR 1451: Cannot delete or update a parent row:
                      a foreign key constraint fails
          Nothing changes. Employees 101 and 102 still reference dept 10.

       Case 2 - ON DELETE CASCADE
          Department 10 is deleted,
          AND employees 101 and 102 are deleted automatically.
          Remaining Employee: 103 Jolil, dept 20.

       Case 3 - ON DELETE SET NULL
          Department 10 is deleted.
          Employees 101 and 102 remain, but their dept_id becomes NULL.
          emp_id | name  | dept_id
          -------+-------+--------
           101   | Karim |  NULL
           102   | Rahim |  NULL
    ```

    How the rule is declared
    ```sql
    CREATE TABLE Employee (
        emp_id  INT PRIMARY KEY,
        name    VARCHAR(50),
        dept_id INT,
        FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
            ON DELETE CASCADE          -- or SET NULL, or RESTRICT
    );
    ```

    Points to note
    - The whole purpose of this behaviour is `referential integrity` — the database refuses to leave `orphan` rows behind.
    - `CASCADE` is powerful but dangerous: deleting one department can silently wipe out hundreds of employee records. Many organisations prefer `RESTRICT` plus a deliberate two-step delete, or a `soft delete` (an `is_active` flag) instead.
    - `ON DELETE SET NULL` fails if the foreign key column is also declared `NOT NULL`, because the database then cannot write the NULL.

25. **What is foreign key? When foreign key used?** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1152 (ET: KUET)]*

    Answer: A `foreign key` is a column (or group of columns) that **links data between two tables** by referencing a column — usually the primary key — of another table. The table holding the foreign key is the `child`; the table being referenced is the `parent`.

    When a foreign key is used
    - Whenever two tables need to be **related** — connecting each `Order` to the `Customer` who placed it, or each `Employee` to their `Department`.
    - To model a **one-to-many** relationship: the foreign key goes in the "many" table. One department has many employees, so `dept_id` sits in `Employee`.
    - To model a **many-to-many** relationship through a junction table holding **two** foreign keys, such as `Student_Course(STUD_NO, COURSE_NO)`.
    - To **avoid duplicating data** — the department name is stored once in `Department`, not repeated in every employee row.
    - To **protect referential integrity**, so a row can never reference a parent record that does not exist.

    Example
    ```sql
    CREATE TABLE Employee (
        emp_id  INT PRIMARY KEY,
        name    VARCHAR(50),
        dept_id INT,
        FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
    );
    ```
    ```
       Department (parent)             Employee (child)
       dept_id | dept_name             emp_id | name  | dept_id
       --------+----------             -------+-------+--------
          10   | IT                     101   | Karim |   10
          20   | HR                     102   | Rahim |   10
                                        103   | Jolil |   20

       One department  ->  many employees   (one-to-many)
       The foreign key always sits on the MANY side.
    ```

    Points to note
    - A foreign key **may be NULL**, which means "not linked to any parent yet" — an employee not yet assigned to a department. This is a key difference from a primary key, which can never be NULL.
    - A foreign key **may repeat**, and a table may hold **several** foreign keys.
    - A foreign key may reference the **same** table, called a `self-referencing` foreign key. The classic case is `Employee(emp_id, manager_id)` where `manager_id` references `Employee(emp_id)`.

26. **Difference between primary key, foreign key and candidate key.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162 (ET: N/A)]*

    Answer: The three keys differ in **where they work** and **how many a table may have**.

    | Point | Primary key | Foreign key | Candidate key |
    |---|---|---|---|
    | Role | Uniquely identifies rows in its own table | Links to another table's primary key | Any minimal unique identifier, one of which becomes primary |
    | Count per table | Exactly one | Can be several | Can be several |
    | Duplicates | Never | **Allowed** | Never |
    | NULL | Never | **Allowed** | Usually not |
    | Scope | Within its own table | Across two tables | Within its own table |
    | Enforced by DBMS | Always | Always, once declared | Only if declared `UNIQUE` |
    | Integrity type | Entity integrity | Referential integrity | — |

    One example covering all three
    ```
       STUDENT(STUD_NO, SNAME, PHONE)
          STUD_NO, PHONE both unique -> both CANDIDATE keys
          STUD_NO chosen             -> PRIMARY key
          PHONE left over            -> alternate key

       STUDENT_COURSE(STUD_NO, COURSE_NO)
          STUD_NO -> FOREIGN key referencing STUDENT(STUD_NO)

       STUDENT                       STUDENT_COURSE
       STUD_NO | SNAME | PHONE       STUD_NO | COURSE_NO
       --------+-------+-------      --------+----------
          1    | Karim | 017..          1    |  CSE101
          2    | Rahim | 018..          1    |  CSE102   <- repeats here
                                        2    |  CSE101
    ```
    The same column `STUD_NO` is a primary key in `STUDENT` (never repeats) and a foreign key in `STUDENT_COURSE` (repeats freely). **The role depends on the table it sits in.**

    Points to note
    - Order of reasoning: candidate keys exist because of the **data**; the primary key exists because of a **designer's choice**; the foreign key exists because of a **relationship between tables**.

27. **Define weak Entity? What are the difference between primary key and super key?** *[Palli Sanchay Bank Programmer 2018 compact it 1171 (ET: N/A)]*

    Answer: **Weak entity**

    A `weak entity` is an entity that **cannot exist on its own** — it depends on a `strong entity` for its existence. It has no primary key of its own; instead it has a `partial key` (also called a **discriminator**), which must be combined with the strong entity's primary key to identify a row.

    How it is drawn in an ER diagram
    - A **strong entity** is a single rectangle; a **weak entity** is a `double rectangle`.
    - A relationship between two strong entities is a single diamond; the `identifying relationship` joining a weak entity to its owner is a `double diamond`.
    - The partial key attribute is shown with a **dotted underline**.
    - The weak entity's participation is **total**, drawn as a double line.

    ```
       +------------+      //            \\      +==============+
       |    LOAN    |-----<<  LOAN PAYMENT  >>===||   PAYMENT    ||
       +------------+      \\            //      +==============+
        ( )loan_no          identifying            (payment_no)
         underlined         relationship            dotted = partial key
         = primary key      (double diamond)       ( )payment_date
                                                   ( )amount
    ```
    - `PAYMENT` cannot exist without a `LOAN`. `payment_no` alone is not unique — every loan has its own payment 1, 2, 3. The full key is **(loan_no, payment_no)**.
    - Other examples: a `Dependent` of an employee, a `Room` in a hotel, an order line inside an order.

    | Point | Strong entity | Weak entity |
    |---|---|---|
    | Primary key | Has its own | Has none — only a partial key |
    | Existence | Independent | Depends on the owner entity |
    | Symbol | Single rectangle | Double rectangle |
    | Relationship symbol | Single diamond | Double diamond (identifying) |
    | Participation | May be partial | Always total |

    **Primary key vs super key**

    | Point | Primary key | Super key |
    |---|---|---|
    | Minimality | Minimal — nothing can be removed | May hold extra, unnecessary attributes |
    | Count per table | Exactly one | Can be many |
    | NULL | Never | Depends on its attributes |
    | Chosen | Yes, by the designer | No — just a property of the data |

    - A super key is any attribute set that uniquely identifies a row, possibly with extra unneeded attributes.
    - A primary key is the minimal super key (a candidate key) chosen as the official identifier. Every primary key is a super key, but not every super key is minimal enough to be one. For `STUDENT(STUD_NO, SNAME, PHONE)`, `{STUD_NO, SNAME}` is a super key but not a primary key, because `SNAME` is unnecessary.

28. **Difference between Super Key and UNIQUE key?** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1174 (ET: N/A)]*

    Answer: The key difference is that a `super key` is a **theoretical idea** about the data, while a `unique key` is a **real constraint** the DBMS enforces.

    | Point | Super key | Unique key |
    |---|---|---|
    | Concept | A logical notion — any attribute set that uniquely identifies rows | An actual database constraint |
    | Minimality | May contain unnecessary extra attributes | Declared explicitly on specific column(s) |
    | NULL | Not directly relevant | Usually allows one NULL value |
    | Enforcement | Not enforced; it is just a property | Enforced automatically on every insert and update |
    | Exists in | ER/relational theory, during design | The physical database, after `CREATE TABLE` |
    | Count | Many per relation | As many as the designer declares |

    Example showing the difference
    ```
       STUDENT(STUD_NO, SNAME, PHONE)

       SUPER KEYS (theory) : {STUD_NO}, {PHONE}, {STUD_NO,SNAME},
                             {PHONE,SNAME}, {STUD_NO,PHONE,SNAME} ...
                             Nobody declares these. They simply ARE
                             super keys because the data is unique.

       UNIQUE KEYS (reality) : only what you actually write:
    ```
    ```sql
    CREATE TABLE Student (
        STUD_NO INT PRIMARY KEY,
        SNAME   VARCHAR(50),
        PHONE   VARCHAR(15) UNIQUE     -- THIS is a unique key
    );
    ```
    Here `{STUD_NO, SNAME}` is still a super key in theory, but the database enforces nothing on that pair. Only `STUD_NO` and `PHONE` are actually protected.

    Points to note
    - Super keys are **discovered** during design, from the functional dependencies. Unique keys are **declared** during implementation, in DDL.
    - A unique key is always a super key, because enforcing uniqueness on a column makes that column identify rows uniquely. The reverse is not true — most super keys are never declared.

29. **Define Super key and Primary key.** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1211 (ET: N/A)]*

    Answer:
    - `Super key` — any set of one or more attributes that, taken together, uniquely identify a row in a relation. It **may contain extra attributes** that are not actually needed for identification.
    - `Primary key` — the candidate (minimal) super key selected to be the table's main, permanent identifier. It is `UNIQUE` and can never be `NULL`.

    Worked example
    ```
       STUDENT(STUD_NO, SNAME, ADDRESS, PHONE)
       STUD_NO unique, PHONE unique

       SUPER KEYS      : {STUD_NO}
                         {PHONE}
                         {STUD_NO, SNAME}          <- SNAME unnecessary
                         {STUD_NO, ADDRESS}
                         {PHONE, SNAME}
                         {STUD_NO, SNAME, ADDRESS, PHONE}
                         ... any set containing STUD_NO or PHONE

       MINIMAL ones    : {STUD_NO}, {PHONE}        <- candidate keys

       PRIMARY KEY     : STUD_NO                   <- one is chosen
    ```

    | Point | Super key | Primary key |
    |---|---|---|
    | Minimal | Not necessarily | Always |
    | Count per table | Many | Exactly one |
    | NULL allowed | Depends | Never |
    | Declared in SQL | No | Yes, with `PRIMARY KEY` |
    | Enforced by DBMS | No | Yes |

    Points to note
    - The route from one to the other: take all super keys → keep only the minimal ones (candidate keys) → choose one of those (primary key).
    - A good primary key is short, stable and never `NULL` — which is why `STUD_NO` is chosen over `PHONE`, since a phone number can change.

30. **What are the difference among Candidate key, Primary key and Foreign key?** *[Investment Corporation Bangladesh Assistant Programmer 2017 compact it 1216 (ET: N/A)]*

    Answer: The three differ in whether they identify a row at all, and whether they work inside one table or across two.

    | Point | Candidate key | Primary key | Foreign key |
    |---|---|---|---|
    | Definition | A minimal unique identifier | The chosen candidate key | References another table's primary key |
    | Count per table | Several possible | Exactly one | Several possible |
    | Purpose | A potential row identifier | The actual row identifier | Establishes an inter-table relationship |
    | Duplicates allowed | No | No | **Yes** |
    | NULL allowed | Usually no | **Never** | **Yes** |
    | Scope | Its own table | Its own table | Two tables |
    | Integrity enforced | — | Entity integrity | Referential integrity |

    One schema showing all three
    ```
       STUDENT(STUD_NO, SNAME, PHONE)
          STUD_NO unique  -> CANDIDATE key
          PHONE   unique  -> CANDIDATE key
          STUD_NO chosen  -> PRIMARY key
          PHONE           -> alternate key

       STUDENT_COURSE(STUD_NO, COURSE_NO, MARKS)
          STUD_NO -> FOREIGN key referencing STUDENT(STUD_NO)
    ```
    ```sql
    CREATE TABLE Student (
        STUD_NO INT PRIMARY KEY,
        SNAME   VARCHAR(50),
        PHONE   VARCHAR(15) UNIQUE
    );

    CREATE TABLE Student_Course (
        STUD_NO   INT,
        COURSE_NO VARCHAR(10),
        MARKS     INT,
        PRIMARY KEY (STUD_NO, COURSE_NO),
        FOREIGN KEY (STUD_NO) REFERENCES Student(STUD_NO)
    );
    ```

    Points to note
    - Candidate keys come from the **data** (which columns happen to be unique); the primary key comes from a **decision**; the foreign key comes from a **relationship**.
    - Every primary key is a candidate key. A foreign key is neither — it does not identify rows at all.

31. **Explain with examples: Candidate key, foreign key and horizontal scaling.** *[Agrani Bank Ltd. Senior Officer (IT) 2017 compact it 1223 (ET: N/A)]*

    Answer: Three unrelated terms are asked; each is explained with an example below.

    **(a) Candidate key**

    A **minimal** super key — the smallest attribute set that can uniquely identify each row. A table may have several.
    ```
       STUDENT(STUD_NO, SNAME, PHONE)
          STUD_NO unique -> candidate key
          PHONE   unique -> candidate key
          SNAME   repeats -> not a key

       {STUD_NO, SNAME} is unique too, but NOT a candidate key,
       because dropping SNAME still leaves {STUD_NO} unique
       -> it is not minimal.
    ```
    One candidate key becomes the `primary key`; the rest become `alternate keys`.

    **(b) Foreign key**

    A column referencing another table's primary key, which guarantees the referenced row exists. It may repeat and may be `NULL`.
    ```sql
    CREATE TABLE Employee (
        emp_id  INT PRIMARY KEY,
        name    VARCHAR(50),
        dept_id INT,
        FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
    );
    ```
    ```
       Department              Employee
       dept_id | name          emp_id | name  | dept_id
       --------+------         -------+-------+--------
          10   | IT             101   | Karim |   10
          20   | HR             102   | Rahim |   20

       dept_id = 99 would be rejected - no such department exists.
    ```

    **(c) Horizontal scaling**

    `Horizontal scaling` (scale **out**) means adding **new servers** to the existing pool of machines. It is used when adding more resources to a single machine can no longer meet the demand. The opposite, `vertical scaling` (scale **up**), adds more power — CPU or RAM — to the existing machine.
    ```
       Vertical scaling (scale UP)      Horizontal scaling (scale OUT)

          +-----------+                   +----+  +----+  +----+
          |  1 server |                   | S1 |  | S2 |  | S3 |
          |  4 -> 32  |                   +----+  +----+  +----+
          |  CPU core |                   add more machines
          +-----------+
    ```

    | Aspect | Vertical scaling | Horizontal scaling |
    |---|---|---|
    | Direction of growth | Expands the existing machine | Expands the number of machines |
    | Upgrade ease | Harder, may cause downtime | Easier |
    | Implementation | Easy | Difficult |
    | Cost | Cheaper | Costlier — whole server racks are added |
    | Time required | Less | More |
    | Resilience | Single point of failure | High resilience and fault tolerance |
    | Example databases | MySQL, Amazon RDS | Cassandra, MongoDB, Google Cloud Spanner |

    - In short: vertical scaling is simpler and cheaper but has a hardware ceiling and one point of failure; horizontal scaling is complex and costly but far more resilient.

32. **Write down the differences between super key and candidate key with example.** *[Agrani Bank Ltd. Officer (ICT) 2017 compact it 1225 (ET: N/A)]*

    Answer: The only real difference is `minimality` — a super key may carry extra attributes that are not needed, while a candidate key carries none.

    | Aspect | Super key | Candidate key |
    |---|---|---|
    | Minimality | May contain redundant attributes | Contains only the attributes needed |
    | Relation to the other | Every candidate key **is** a super key | Not every super key is a candidate key |
    | Count per relation | More | Fewer; one of them is chosen as primary key |
    | Reducible | Yes, often | No — removing anything breaks uniqueness |

    Worked example
    ```
       STUDENT(STUD_NO, SNAME, ADDRESS, PHONE)
       STUD_NO unique, PHONE unique

       SUPER KEYS :
          {STUD_NO}                     <- also minimal
          {PHONE}                       <- also minimal
          {STUD_NO, SNAME}              <- SNAME unnecessary
          {STUD_NO, ADDRESS}            <- ADDRESS unnecessary
          {PHONE, SNAME}                <- SNAME unnecessary
          {STUD_NO, SNAME, ADDRESS, PHONE}

       CANDIDATE KEYS (the minimal ones only):
          {STUD_NO}
          {PHONE}
    ```

    The test for minimality
    ```
       Take  {STUD_NO, SNAME}
          remove SNAME -> {STUD_NO}  still unique?  YES
          -> so it was NOT minimal -> not a candidate key

       Take  {STUD_NO}
          remove STUD_NO -> {}       still unique?  NO
          -> nothing can be removed -> IS a candidate key
    ```

    How to find them from functional dependencies
    ```
       1. For an attribute set, work out which attributes it determines
       2. If it determines ALL attributes -> it is a SUPER KEY
       3. If no proper subset of it is also a super key
          -> it is a CANDIDATE KEY
    ```

    Points to note
    - Counting shortcut: if a relation has `n` attributes and `{A}` is a candidate key, then `2^(n-1)` super keys contain `A`, because any subset of the remaining attributes can be added to it.

33. **What do you mean by primary key and foreign key?** *[Multiple Ministry Assistant Programmer 2017 compact it 1230 (ET: N/A)]*

    Answer:
    - `Primary key` — the column (or columns) chosen to uniquely identify every row of a table. It combines `UNIQUE` and `NOT NULL`, so it can never repeat and never be empty.
    - `Foreign key` — a column in one table that references the primary key of another table, creating a link between the two and enforcing that the referenced value must actually exist. It **may repeat and may be NULL**.

    Example
    ```sql
    CREATE TABLE Department (
        dept_id   INT PRIMARY KEY,
        dept_name VARCHAR(50)
    );

    CREATE TABLE Employee (
        emp_id  INT PRIMARY KEY,
        name    VARCHAR(50),
        dept_id INT,
        FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
    );
    ```
    ```
       Department                      Employee
       dept_id | dept_name             emp_id | name  | dept_id
       --------+----------             -------+-------+--------
          10   | IT                     101   | Karim |   10
          20   | HR                     102   | Rahim |   10   <- repeats
                                        103   | Jolil |   20
    ```

    | Point | Primary key | Foreign key |
    |---|---|---|
    | Identifies | A row in its own table | Nothing — it links to another table |
    | Unique | Must be | Need not be |
    | NULL | Never | Allowed |
    | Count per table | Exactly one | Can be several |
    | Integrity | Entity integrity | Referential integrity |

    What each one blocks
    ```
       INSERT INTO Employee VALUES (101, 'Nadia', 20);
           -> REJECTED: emp_id 101 already exists

       INSERT INTO Employee VALUES (104, 'Nadia', 99);
           -> REJECTED: department 99 does not exist
    ```

    Points to note
    - The two together are what make a database **relational**: the primary key gives each row an identity, and the foreign key uses that identity to connect tables, so data is stored once and joined when needed.

34. **Define ‘integrity rules’ of database systems. Write a SQL query to get the second highest salary from Employee table.** *[Bangladesh Bank Assistant Programmer 2016 compact it 1265 (ET: N/A)]*

    Answer: **Integrity rules of database systems**

    `Integrity rules` are constraints that keep the data correct, consistent and meaningful at all times. The relational model defines three main ones.

    - `Entity integrity` — the primary key of a table must be **unique** and can never be `NULL`. Without it a row could not be identified at all.
    - `Referential integrity` — a foreign key value must either be `NULL` or match an existing primary key value in the referenced table. This prevents `orphan` rows. When a delete would break it, the options are `restrict`, `cascade`, or `set NULL / set default`.
    - `Domain integrity` — every column's value must come from its declared data type and allowed range. For example, `age` must be a positive integer.

    Two more that are often added
    - `Key integrity` — every table should have a primary key, and `UNIQUE` constraints must hold.
    - `User-defined (business) integrity` — rules specific to the organisation, such as "salary cannot exceed 500000", enforced with `CHECK` constraints or triggers.

    ```sql
    CREATE TABLE Employee (
        emp_id  INT PRIMARY KEY,                         -- entity integrity
        name    VARCHAR(50) NOT NULL,
        age     INT CHECK (age >= 18),                   -- domain integrity
        salary  DECIMAL(10,2) CHECK (salary > 0),        -- business rule
        dept_id INT,
        FOREIGN KEY (dept_id) REFERENCES Department(dept_id)  -- referential
    );
    ```

    **SQL query — second highest salary**
    ```sql
    SELECT MAX(salary) AS second_highest
    FROM Employee
    WHERE salary < (SELECT MAX(salary) FROM Employee);
    ```
    The inner query finds the overall highest salary; the outer query then finds the highest salary that is still **less than** that — which is the second highest overall.

    Dry run
    ```
       salary : 90000, 85000, 85000, 70000, 50000

       inner query  : MAX(salary)                = 90000
       outer query  : MAX(salary) WHERE < 90000  = 85000

       Result : 85000
    ```
    Note it handles duplicates correctly: two employees earning 85000 still give one answer, 85000.

    Other ways to write it
    ```sql
    -- using LIMIT / OFFSET (MySQL, PostgreSQL)
    SELECT DISTINCT salary FROM Employee
    ORDER BY salary DESC LIMIT 1 OFFSET 1;

    -- using a window function (works in all modern databases)
    SELECT salary FROM (
        SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
        FROM Employee
    ) t WHERE rnk = 2;
    ```
    - Use `DENSE_RANK`, not `ROW_NUMBER`, when duplicate salaries should share the same rank.
    - If every employee earns the same salary, all three queries correctly return `NULL` or no row, because no second-highest value exists.

## DBMS Architecture & Features (26)


### DBMS Fundamentals & Advantages (13)

1. **(a) DBMS এর মূল বৈশিষ্ট্য লিখুন। (b) HTTP ও HTTPS প্রোটোকলের মধ্যে সুরক্ষার দিক থেকে পার্থক্য ব্যাখ্যা করুন।** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

   Answer:

   **(a) Main features of DBMS**

   A `DBMS` (Database Management System) is software for managing data in a database. It sits **between the database and its users or applications**, keeping the data organised, accessible and secure. Its main features are:

   - `Data independence` — the physical storage details are hidden from applications. Changing how data is stored on disk does not force a rewrite of the programs that use it.
   - `Efficient data access` — indexing and query optimisation find one row in a million-row table in milliseconds.
   - `Reduced data redundancy` — data is stored once centrally instead of being duplicated across separate files.
   - `Data integrity and consistency` — constraints (`PRIMARY KEY`, `FOREIGN KEY`, `CHECK`) block impossible data, and normalization keeps it consistent.
   - `Security and access control` — user accounts and `GRANT`/`REVOKE` decide who may see or change what.
   - `Concurrency control` — many users can read and write at the same time without corrupting each other's work.
   - `Backup and recovery` — built-in tools restore the database to a consistent state after a crash.
   - `Transaction support (ACID)` — a group of operations either all succeed or all fail together.
   - `Data abstraction` — internal storage details stay hidden behind simple tables.
   - `A data dictionary` holding metadata about every table, column and constraint.

   **(b) HTTP vs HTTPS (from the security point of view)**

   - `HTTP` (HyperText Transfer Protocol) is the application-layer protocol browsers use to request web pages, images and video. It uses **plain text**, so it offers no encryption and no authentication.
   - `HTTPS` (HyperText Transfer Protocol Secure) is HTTP wrapped inside `SSL/TLS`. It encrypts the traffic and verifies the server's identity.

   | Aspect | HTTP | HTTPS |
   |---|---|---|
   | URL prefix | `http://` | `https://` |
   | Default port | **80** | **443** |
   | Security | Low — data can be intercepted and read | High — data is protected in transit |
   | Encryption | None | Encrypted using SSL/TLS |
   | Certificate | Not used | Server presents an SSL/TLS certificate |
   | Speed | Faster | Slightly slower — keys and certificates are exchanged first |

   How HTTPS works
   ```
      1. The client starts a secure connection
      2. The server presents its SSL/TLS certificate
      3. The client verifies that certificate with a trusted authority
      4. An encrypted session is established
      5. All HTTP data then travels inside this encrypted channel
   ```

   Why HTTPS is secure — three things at once
   - **Encryption** — the data cannot be read by anyone listening on the path.
   - **Identity verification** — the digital certificate proves the server really is who it claims.
   - **Interception protection** — it blocks `man-in-the-middle` attacks.

   Points to note
   - A password typed on an HTTP page can be read by anyone on the same public Wi-Fi. HTTPS is therefore compulsory for any page handling login or payment, and browsers now mark plain HTTP as "Not secure".

2. **ODBC এর পূর্ণ রূপ কি?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

   Answer: `ODBC` stands for **Open Database Connectivity**.

   - It is a standard API that lets an application connect to **any** database — MySQL, SQL Server, Oracle, PostgreSQL — using the same code, through a database-specific `ODBC driver`.
   - The driver does the translation, so the application never needs to know which database it is actually talking to.

   How it works
   ```
      Application
          |  standard ODBC calls
          v
      ODBC Driver Manager
          |  picks the right driver
          v
      ODBC Driver   (MySQL driver / Oracle driver / SQL Server driver)
          |
          v
      The actual Database
   ```
   To move from MySQL to Oracle you change the driver and the connection string — the application code stays the same. This is exactly the kind of connection a `2-tier` client-server architecture uses, where the client application talks to the database server directly through ODBC or JDBC.

   Points to note
   - `JDBC` (Java Database Connectivity) is the equivalent standard for Java programs. ODBC is language-independent and was originally Windows-centred; JDBC is Java-specific.
   - A `DSN` (Data Source Name) is the saved configuration holding the driver name, server address, database name and credentials for an ODBC connection.
   - Letting clients connect straight to the database through ODBC is convenient but is also a known security weakness of 2-tier designs, which is one reason 3-tier architecture puts an application server in between.

3. **Data about data is Called __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

   Answer: **Metadata.**

   - `Metadata` means "data about data". It does not hold the actual values; it **describes their structure** — table names, column names, data types, sizes, relationships and constraints.
   - A relational database stores and gives access not only to the data but also to this metadata, in a structure called the `data dictionary` or `system catalog`. The DBMS maintains it automatically.

   Example
   ```
      ACTUAL DATA (in the Student table)
         roll | name  | dept
         -----+-------+------
          101 | Karim | CSE

      METADATA (in the data dictionary)
         table name  : Student
         column 1    : roll, INT, PRIMARY KEY, NOT NULL
         column 2    : name, VARCHAR(50), NOT NULL
         column 3    : dept, VARCHAR(20), nullable
         created on  : 2024-01-15
         row count   : 1
   ```
   "Karim" is data. "The column `name` holds up to 50 characters and cannot be empty" is metadata.

   Types of metadata
   - `Technical metadata` — the database system name, table names and sizes, data types, values and attributes, plus keys and indexes.
   - `Business metadata` — what the data means to the business: definitions, ownership, rules.
   - `Operational metadata` — how and when the data was loaded, processed or last updated. These three are the usual split in data warehousing.

   Reading metadata in SQL
   ```sql
   DESCRIBE Student;
   SHOW COLUMNS FROM Student;
   SELECT column_name, data_type FROM INFORMATION_SCHEMA.COLUMNS
   WHERE table_name = 'Student';
   ```

   Points to note
   - Metadata is what lets the DBMS check your query before running it — it already knows which columns exist and what their types are.
   - Everyday examples outside databases: a photo's date, camera model and GPS tag; a book's title, author and ISBN.

4. **Difference between MSAccess and MS FoxPro in SQL.** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 317 (ET: N/A)]*

   Answer: Both are older Microsoft desktop database products, but MS Access is a GUI-driven relational database while FoxPro grew out of the xBase programming tradition.

   | Point | MS Access | MS FoxPro |
   |---|---|---|
   | Type | A true RDBMS with its own query engine (Jet/ACE) | Originally a file-based xBase system, relational features added later |
   | SQL support | Full SQL through the query designer and SQL view | Supports SQL, but historically leaned on its own xBase command language |
   | GUI tools | Strong built-in forms, reports and query designer | More programming-oriented, less GUI-focused |
   | Primary user | Office users building small applications without coding | Developers writing procedural data applications |
   | Storage | One `.accdb` / `.mdb` file holds everything | Separate `.dbf` files per table, plus index files |
   | Scale | Small to medium desktop applications | Also desktop-oriented |
   | Current status | Still shipped as part of Microsoft Office | **Discontinued** by Microsoft (last version 2007) |

   In terms of SQL specifically
   ```sql
   -- both accept standard SQL for ordinary work
   SELECT name, dept FROM Student WHERE dept = 'CSE';
   ```
   ```
      -- but FoxPro also had its own xBase-style record-at-a-time commands
      USE Student
      LOCATE FOR dept = 'CSE'
      DISPLAY
   ```
   Access leaned on SQL from the start; FoxPro offered SQL **alongside** its own command language, and that is the main practical difference.

   Points to note
   - Neither is suitable for a modern multi-user or web application. Access struggles beyond a handful of concurrent users, and FoxPro is no longer supported at all. For that work a server-based RDBMS such as MySQL, PostgreSQL, Oracle or SQL Server is used.

5. **(খ) DBMS কী? দুটি সুবিধা লিখুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

   Answer: `DBMS` (Database Management System) হলো এমন software যা ডাটাবেজের data পরিচালনা করে। এটি ডাটাবেজ এবং তার ব্যবহারকারী বা application-এর **মাঝখানে** একটি স্তর হিসেবে কাজ করে, যাতে data সুসংগঠিত, সহজলভ্য ও নিরাপদ থাকে। এটি দিয়ে data তৈরি, পরিবর্তন ও উদ্ধার করা যায়। উদাহরণ: MySQL, Oracle, PostgreSQL, Microsoft SQL Server, MongoDB.

   দুটি সুবিধা
   - **Data redundancy কমায়** — data একবার কেন্দ্রীয়ভাবে সংরক্ষিত হয়, অনেক আলাদা ফাইলে বারবার লেখা হয় না। ফলে জায়গা বাঁচে এবং তথ্যের অসামঞ্জস্য (inconsistency) এড়ানো যায়। ছাত্রের ঠিকানা একবার বদলালেই সব জায়গায় বদলে যায়।
   - **Data integrity ও security নিশ্চিত করে** — constraint (primary key, foreign key, check) দিয়ে ভুল data ঢোকা আটকানো যায়, আর user permission দিয়ে কে কোন data দেখতে বা বদলাতে পারবে তা নিয়ন্ত্রণ করা যায়।

   আরও কিছু সুবিধা (জানা থাকলে ভালো)
   - একসাথে অনেক ব্যবহারকারী নিরাপদে কাজ করতে পারে (`concurrency control`)।
   - `Backup ও recovery` সুবিধা, তাই crash হলেও data ফেরানো যায়।
   - `SQL` দিয়ে দ্রুত ও নমনীয় query করা যায়।
   - `Data independence` — storage পদ্ধতি বদলালেও application বদলাতে হয় না।
   - `Transaction (ACID)` সমর্থন — একগুচ্ছ কাজ হয় সবটাই হবে, নয়তো কিছুই হবে না।

   Points to note
   - `Database` আর `DBMS` এক নয়। **Database** হলো সংরক্ষিত সম্পর্কিত তথ্যের সংগ্রহ; **DBMS** হলো সেই তথ্য পরিচালনার software. পরীক্ষায় এই পার্থক্যটি প্রায়ই জানতে চাওয়া হয়।
   - DBMS-এর অসুবিধাও আছে — software ব্যয়বহুল, বেশি hardware লাগে, এবং জটিলতা বেশি।

6. **What is Database?** *[EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)]*

   Answer: A `database` is an organised collection of related data, stored so that it can be efficiently accessed, managed and updated — normally through a `DBMS`.

   Breaking the definition into parts
   - **Organised** — the data follows a defined structure (tables of rows and columns in a relational database), not a random heap.
   - **Persistent** — it survives after the program closes and the computer is switched off, unlike data held only in memory.
   - **Related** — all of it describes one subject area, such as a college or a bank.
   - **Efficiently accessed** — indexes and query optimisation keep retrieval fast even over millions of rows.

   Example
   ```
      A College database contains several related tables:

      Student(roll, name, dept_id)
      Department(dept_id, dept_name)
      Course(course_id, title, credit)
      Enrollment(roll, course_id, marks)

      Together they describe one subject area, and the keys connect
      them so any question can be answered:
      "which CSE students scored above 80 in CSE101?"
   ```

   The data hierarchy
   ```
      bit -> character -> field -> record -> file/table -> DATABASE
   ```

   Types by data model
   - `Relational` — data in tables, linked by keys. MySQL, Oracle, PostgreSQL, SQL Server.
   - `NoSQL` — data as key-value pairs, documents, columns or graphs. MongoDB, Cassandra, DynamoDB, Redis.
   - Older models: `hierarchical` (a tree) and `network` (a graph).

   Points to note
   - A database is the **data**; a `DBMS` is the **software** that manages it. The two words are often used loosely, but an exam may ask for the distinction.

7. **What is data about data?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*

   Answer: **Metadata** — data that describes other data.

   - It does not hold the actual values; it describes their **structure**: a column's name, its data type, its size, and the constraints placed on it.
   - It is kept in the database's `data dictionary` (also called the `system catalog`), which the DBMS maintains automatically whenever a table is created or altered. A relational database stores and gives access not only to data but also to this metadata.

   Example
   ```
      ACTUAL DATA (Student table)              METADATA (data dictionary)
      roll | name  | dept                      table   : Student
      -----+-------+------                     roll    : INT, PRIMARY KEY
       101 | Karim | CSE                       name    : VARCHAR(50), NOT NULL
       102 | Rahim | EEE                       dept    : VARCHAR(20), nullable
                                               rows    : 2
   ```
   "Karim" is data. "The column `name` holds up to 50 characters and cannot be empty" is metadata.

   Types of metadata
   - `Technical metadata` — system name, table names and sizes, data types, attributes, keys and indexes.
   - `Business metadata` — what the data means to the organisation: definitions, ownership, business rules.
   - `Operational metadata` — when and how the data was loaded, processed or last updated.

   Reading it in SQL
   ```sql
   DESCRIBE Student;
   SELECT column_name, data_type FROM INFORMATION_SCHEMA.COLUMNS
   WHERE table_name = 'Student';
   ```

   Points to note
   - Metadata is what allows the DBMS to validate a query before running it — it already knows which columns exist and what type each one is.
   - Everyday examples: a photo's date, camera and GPS tag; a book's title, author and ISBN; a file's size and creation date.

8. **(ক) সাধারণ ফাইলভিত্তিক সিস্টেমের চেয়ে DBMS এর সুবিধা কী কী?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 627 (ET: N/A)]*

    Answer: ফাইলভিত্তিক সিস্টেমে প্রতিটি application-এর নিজস্ব আলাদা ফাইল থাকে, তাই একই তথ্য বারবার লেখা হয় এবং কোনো কেন্দ্রীয় নিয়ন্ত্রণ থাকে না। DBMS এই সমস্যাগুলোর সমাধান দেয়।

    তুলনা

    | Aspect | File System | DBMS |
    |---|---|---|
    | গঠন | শুধু storage-এ ফাইল সাজায় | ডাটাবেজ পরিচালনার software |
    | Data redundancy | একই data বারবার থাকতে পারে | redundancy এড়ানো হয় |
    | Consistency | কম | বেশি, normalization-এর সাহায্যে |
    | Backup ও recovery | কোনো built-in ব্যবস্থা নেই | built-in tool আছে |
    | Query processing | অদক্ষ | দক্ষ |
    | Security | দুর্বল | অনেক বেশি নিরাপত্তা ব্যবস্থা |
    | একসাথে ব্যবহারকারী | একজন | অনেকজন |
    | Data independence | নেই | logical ও physical — দুটোই আছে |
    | Data abstraction | ভেতরের গঠন দেখা যায় | ভেতরের বিবরণ লুকানো থাকে |
    | Integrity constraint | বাস্তবায়ন কঠিন | সহজ |
    | Sharing | ফাইল ছড়ানো থাকে, শেয়ার কঠিন | কেন্দ্রীয়, তাই শেয়ার সহজ |
    | খরচ | কম | বেশি |
    | জটিলতা | সরল | জটিল |

    DBMS-এর সুবিধাসমূহ
    - **Redundancy কম** — অপ্রয়োজনীয় পুনরাবৃত্তি ছাড়াই data সংরক্ষিত হয়।
    - **Consistency ও integrity শক্তিশালী** — normalization ও integrity constraint data-কে সঠিক রাখে এবং নিয়ম প্রয়োগ সহজ করে।
    - **Built-in recovery** — backup ও recovery tool দিয়ে data হারালেও ফেরানো যায়।
    - **দ্রুত query** — query processing দক্ষ, তাই তথ্য দ্রুত পাওয়া যায়।
    - **উন্নত security** — অননুমোদিত প্রবেশ ঠেকাতে অনেক ব্যবস্থা আছে।
    - **Multi-user access** — অনেকে একসাথে নিরাপদে কাজ করতে পারে।
    - **সহজ sharing** — কেন্দ্রীয়ভাবে রাখা থাকায় শেয়ার করা সহজ।
    - **Data independence ও abstraction** — storage বা গঠন বদলালেও application-এ প্রভাব কম পড়ে।

    Points to note
    - File system-এর সুবিধা কেবল দুটি: **খরচ কম ও জটিলতা কম**। খুব ছোট, একক ব্যবহারকারীর সরল কাজে ফাইলই যথেষ্ট হতে পারে।

   File system against DBMS
   ![A three-tier DBMS architecture separating the external user views, the conceptual logical schema and the internal physical storage level](images/dbms-3tier.webp)

   *A file system gives you bytes; a DBMS gives you **data independence**. Its advantages over flat files: controlled **redundancy**, enforced **integrity constraints**, **concurrent access** by many users, **security** and access control, **backup and recovery**, and a query language instead of hand-written file code. (Diagram: GeeksforGeeks, "DBMS Three Level Architecture".)*

9. **Describe the advantages and disadvantages of DBMS-provided and application provided security.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 684 (ET: N/A)]*

    Answer: Security can be enforced **inside the database** (by the DBMS) or **inside the program** (by the application). Both are used in practice, usually together.

    DBMS-provided security
    - Enforced by the database itself through user accounts, roles, and `GRANT`/`REVOKE` privileges on tables, columns and views.
    - **Advantages:** applied consistently for every application and every user who reaches the database; managed centrally in one place; **cannot be bypassed** by a careless or buggy application; still works when someone connects with a SQL client instead of the app.
    - **Disadvantages:** less flexible for complex business-specific rules. A DBMS can say "this user may read the Loan table" but struggles with "a manager may approve a loan only up to their branch limit during office hours". It can also be harder to customise per application.

    Application-provided security
    - Enforced by the program's own code before any query reaches the database.
    - **Advantages:** can express rich business logic (*"only the branch manager may approve a loan above Tk 10 lakh"*); gives a tailored user experience by hiding options a user may not use; easier to change without touching database permissions.
    - **Disadvantages:** effective only if **every** application implements it correctly; a user connecting directly with a SQL client bypasses it completely; the logic is duplicated across applications and drifts out of step.

    | Point | DBMS-provided | Application-provided |
    |---|---|---|
    | Where enforced | Inside the database engine | Inside the program code |
    | Can be bypassed | **No** | **Yes**, by connecting directly |
    | Rule complexity | Simple — who may read/write what | Any business rule |
    | Consistency across apps | Guaranteed | Only if every app implements it |
    | Maintenance | One central place | Repeated in each application |

    Points to note
    - The practical answer is `defence in depth`: use DBMS security as the **hard floor** nobody can go below, and application security for the **detailed business rules** on top. Relying on application security alone is the common and dangerous mistake.

10. **Database এর সর্বনিম্ন Unit কোনটি?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*

    Answer: উত্তরটি নির্ভর করে "unit" বলতে কী বোঝানো হচ্ছে তার উপর, তাই পূর্ণ hierarchy-টি জানা থাকলে প্রশ্ন যেভাবেই আসুক উত্তর দেওয়া যাবে।

    Data hierarchy (ছোট থেকে বড়)
    ```
       Bit        ->  0 বা 1 — সংরক্ষণের ক্ষুদ্রতম একক
       Character  ->  ৮ bit = ১ byte = একটি অক্ষর, যেমন 'K'
       Field      ->  একটি অর্থবহ তথ্য, যেমন name = "Karim"
       Record     ->  একটি সম্পূর্ণ সারি, যেমন (101, Karim, CSE)
       File/Table ->  একই ধরনের অনেক record
       Database   ->  সম্পর্কিত অনেক table
    ```

    তাই উত্তর
    - **সংরক্ষণের (storage) দিক থেকে ক্ষুদ্রতম একক — `Bit`** (0 বা 1)।
    - **Database-এর যৌক্তিক (logical) গঠনে ক্ষুদ্রতম অর্থবহ একক — `Field` বা `Attribute`**, অর্থাৎ একটি row-এর একটি column-এর মান।
    - MCQ-তে অপশনে bit, byte, field, record থাকলে: প্রশ্নে "data storage" বলা থাকলে `bit`; "database structure" বলা থাকলে `field`।

    উদাহরণ
    ```
       Student table
       roll | name  | dept
       -----+-------+------
        101 | Karim | CSE     <- পুরো সারিটি একটি RECORD

       "Karim"    -> একটি FIELD (ক্ষুদ্রতম অর্থবহ একক)
       'K'        -> একটি CHARACTER
       01001011   -> সেই 'K' এর BIT গুলো
    ```

    Points to note
    - `Field`-কে আর ছোট করে ভাঙলে অর্থ থাকে না — "Kar" দিয়ে কিছু বোঝা যায় না। এজন্যই একে database-এর ক্ষুদ্রতম **অর্থবহ** একক বলা হয়।

11. **DBMS বলতে কী বোঝানো হয়? DBMS শ্রেণিভিন্যাস বর্ণনা করুন।** *[40th BCS 2020 compact it 971-972 (ET: BPSC)]*

    Answer: `DBMS` (Database Management System) হলো এমন software যা ডাটাবেজের data পরিচালনা করে। এটি ডাটাবেজ এবং তার ব্যবহারকারী বা application-এর মাঝখানে বসে, যাতে data সুসংগঠিত, সহজলভ্য ও নিরাপদ থাকে — ব্যবহারকারীকে data কীভাবে disk-এ রাখা আছে তা জানতে হয় না।

    DBMS-এর শ্রেণিবিন্যাস

    **(ক) Data model অনুসারে**
    - `Hierarchical DBMS` — data গাছের (tree) মতো parent-child কাঠামোয় থাকে। এক parent-এর অনেক child, কিন্তু এক child-এর এক parent. উদাহরণ: IBM IMS.
    - `Network DBMS` — hierarchical-এর উন্নত রূপ; এক child-এর একাধিক parent থাকতে পারে, গঠনটি graph-এর মতো। উদাহরণ: IDMS.
    - `Relational DBMS (RDBMS)` — data সরল **table** (row ও column) আকারে থাকে, সম্পর্ক প্রকাশ পায় key-এর মাধ্যমে। আজকের সবচেয়ে প্রচলিত ধরন। উদাহরণ: MySQL, Oracle, Microsoft SQL Server, PostgreSQL, Snowflake.
    - `Object-oriented DBMS` — data object আকারে সংরক্ষিত হয়, তাই OOP ভাষার সাথে সরাসরি মেলে। উদাহরণ: db4o, ObjectDB.
    - `NoSQL DBMS` — নির্দিষ্ট schema ছাড়াই বিপুল ও অসংগঠিত data রাখে; সাধারণত **key-value pair** আকারে। উপধরন: document (MongoDB), key-value (Redis, DynamoDB), column (Cassandra), graph (Neo4j).

    **(খ) ব্যবহারকারীর সংখ্যা অনুসারে**
    - `Single-user` — একসাথে একজনই ব্যবহার করতে পারে।
    - `Multi-user` — একসাথে বহু ব্যবহারকারী (Oracle, MySQL)।

    **(গ) অবস্থান অনুসারে**
    - `Centralized` — পুরো ডাটাবেজ একটি কম্পিউটারে।
    - `Distributed` — একাধিক সাইটে ছড়ানো, কিন্তু ব্যবহারকারীর কাছে একটিই মনে হয়। উপধরন `homogeneous` (সব সাইটে একই DBMS) ও `heterogeneous` (ভিন্ন DBMS)।

    **(ঘ) উদ্দেশ্য অনুসারে**
    - `General-purpose` — যেকোনো কাজে (MySQL, Oracle)।
    - `Special-purpose` — একটিমাত্র নির্দিষ্ট কাজের জন্য, যেমন এয়ারলাইন রিজার্ভেশন সিস্টেম।

    Points to note
    - আধুনিক প্রায় সব ব্যবসায়িক সিস্টেম `RDBMS` ব্যবহার করে; আর খুব বড় ও দ্রুত বর্ধনশীল data-র জন্য `NoSQL` বেছে নেওয়া হয়।

12. **What is RDBMS? Why data are stored in database system instead of file?** *[ICT Ministry Assistant Programmer 2017 compact it 1236 (ET: N/A)]*

    Answer: **RDBMS**

    A `Relational Database Management System` stores data in **tables** (relations) of rows and columns, expresses relationships through common key values, and provides `SQL` to query and manage that data. The model comes from E. F. Codd (1970). Examples: MySQL, Oracle, Microsoft SQL Server, PostgreSQL.

    ![Relational model illustration showing a STUDENT relation laid out as a table with the attributes ROLL_NO, NAME, ADDRESS, PHONE and AGE as columns and student records as rows](images/relational-model.webp)

    *Data in an RDBMS is simply a table of rows and columns. (Diagram: GeeksforGeeks, "Relational Model in DBMS".)*

    - A `row` is a record (tuple); a `column` is an attribute; a `table` is a relation.
    - Tables are linked by `primary key` / `foreign key` pairs rather than by physical pointers.

    **Why a database instead of plain files**

    | Aspect | File System | DBMS |
    |---|---|---|
    | Data redundancy | Duplicate data can exist | Redundancy is avoided |
    | Consistency | Lower | Higher, supported by normalization |
    | Backup and recovery | No built-in mechanism | Built-in tools |
    | Query processing | Not efficient | Efficient |
    | Security | Weaker | Stronger mechanisms |
    | Concurrent users | One at a time | Many at once |
    | Data independence | None | Logical and physical |
    | Integrity constraints | Difficult to implement | Easier |
    | Cost | Cheaper | More expensive |

    - **Less redundancy** — flat files duplicate the same data across many files; a database stores it once and shares it.
    - **Stronger consistency and integrity** — normalization and constraints keep the data accurate, which plain files cannot enforce at all.
    - **Built-in recovery** — backup and recovery tools protect the data if something is lost.
    - **Faster queries** — one SQL statement replaces a custom program written for each new question.
    - **Better security** — access can be controlled per user and per table.
    - **Multi-user access** — many users work safely at once, whereas two people editing one file can corrupt it.
    - **Transactions (ACID)** — a bank transfer completes both sides or neither. A file system offers nothing like this.

    Points to note
    - The file system's only real advantages are **lower cost and lower complexity**, which suit simple storage needs.

   Why a database and not a file
   ![The external, conceptual and internal levels of DBMS architecture, with the mappings that give logical and physical data independence](images/dbms-3tier.webp)

   *An **RDBMS** stores data in related tables governed by the relational model, with keys and constraints enforcing the relationships. The three-level architecture is what lets the physical storage change without rewriting a single application — the property flat files can never offer. (Diagram: GeeksforGeeks, "DBMS Three Level Architecture".)*

13. **a) What is a database? Discuss the importance of database.** *[Ministry of Finance Programmer 2013 compact it 1272 (ET: N/A)]*

    Answer: A `database` is an organised collection of related data, stored so that it can be efficiently accessed, managed and updated — normally through a `DBMS`.

    - **Organised** — the data follows a defined structure, not a random heap.
    - **Persistent** — it survives after the program closes and the machine is switched off.
    - **Related** — all of it describes one subject area, such as a bank or a college.

    Importance of a database
    - **Centralises data**, removing duplication and the inconsistency duplication causes. A customer's address is stored once, so correcting it corrects it everywhere.
    - **Gives fast, structured access** through queries instead of manual searching. Finding one account among ten million takes milliseconds with an index.
    - **Enforces integrity and security** through constraints and access control, so impossible data — a negative salary, an order for a non-existent customer — can never be stored.
    - **Supports many users safely at once**, using locking and transactions so two tellers updating the same account cannot corrupt the balance.
    - **Guarantees reliability** through transactions and recovery — after a power failure the database returns to its last consistent state instead of being left half-updated.
    - **Enables analysis and decision making** — the stored history can be queried and mined for trends, which is the basis of reporting, data warehousing and business intelligence.
    - **Provides data independence** — storage can be changed without rewriting applications.
    - **Forms the backbone of nearly every modern application** — banking, mobile financial services, e-commerce, healthcare records, airline booking, national ID and land records.

    Why it matters, shown simply
    ```
       Without a database (separate files per department):
          Accounts dept file  : Karim, Dhaka, 01711111111
          Loans dept file     : Karim, Khulna, 01711111111   <- stale address
          -> which one is correct? Nobody can tell.

       With a database:
          Customer table      : Karim, Dhaka, 01711111111
          -> stored once, so every department sees the same current value.
    ```

    Points to note
    - A database is the **data**; a `DBMS` is the **software** that manages it. Exams often ask for this distinction alongside the definition.

   The structure a DBMS provides
   ![A three-level DBMS architecture with user views above, the conceptual schema in the middle and physical storage below](images/dbms-3tier.webp)

   *A database is an organised, shared collection of related data. Its importance lies in what the DBMS adds around it: no uncontrolled duplication, enforced integrity, safe concurrent access, recovery after failure, and independence between how data is stored and how programs use it. (Diagram: GeeksforGeeks, "DBMS Three Level Architecture".)*

### Database Administrator Roles & Responsibilities (6)

1. **(ক) একজন ডাটাবেস এডমিন এর কাজ কী? কিছু ডাটাবেস সিস্টেম অ্যাপ্লিকেশনের নাম লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 625 (ET: N/A)]*

   Answer:

   **একজন Database Administrator (DBA)-এর কাজ**

   `DBA` হলেন সেই ব্যক্তি যিনি একটি ডাটাবেজ ম্যানেজমেন্ট সিস্টেম **নিয়ন্ত্রণ, রক্ষণাবেক্ষণ, সমন্বয় ও পরিচালনা** করার দায়িত্বে থাকেন। সংক্ষেপে, ডাটাবেজ যেন সবসময় চালু থাকে, দ্রুত চলে, নিরাপদ থাকে এবং কোনো data না হারায় — সেটি নিশ্চিত করা তাঁর কাজ।

   তাঁর প্রধান দায়িত্বসমূহ
   - **সম্পূর্ণ schema ডিজাইন করা** — কোন কোন table থাকবে, তাতে কী কী field থাকবে, সম্পর্ক ও constraint কেমন হবে।
   - **ডাটাবেজ software ও hardware নির্বাচন করে install করা**, এবং নিয়মিত upgrade ও patch দেওয়া।
   - **Access method ও data storage ঠিক করা** — কীভাবে data সংরক্ষিত হবে এবং কত দ্রুত পড়া যাবে।
   - **নিয়মিত backup নেওয়া** — এর মাধ্যমেই DBA data হারানোর ঝুঁকি কমান। crash হলে restore করে ডাটাবেজ ফিরিয়ে আনা তাঁরই দায়িত্ব।
   - **Performance নিয়মিত পর্যবেক্ষণ ও tuning** — ধীরগতির query খুঁজে বের করা, index তৈরি করা।
   - **ডাটাবেজ সচল রাখা ও সমস্যা সমাধান করা** (availability ও troubleshooting)।
   - **Security ব্যবস্থাপনা** — user অ্যাকাউন্ট তৈরি, role দেওয়া, `GRANT`/`REVOKE` দিয়ে অনুমতি নিয়ন্ত্রণ।
   - **Capacity planning** — ভবিষ্যতে কত storage ও hardware লাগবে তার হিসাব।

   তিনটি মূল ক্ষেত্রে ভাগ করলে
   ```
      1. ডাটাবেজ ডিজাইন ও রক্ষণাবেক্ষণ
      2. performance নিয়মিত পর্যবেক্ষণ
      3. ডাটাবেজ সচল রাখা ও সমস্যার সমাধান
   ```

   **কিছু ডাটাবেজ সিস্টেম অ্যাপ্লিকেশনের নাম**

   | ধরন | নাম |
   |---|---|
   | Commercial RDBMS | Oracle, Microsoft SQL Server, IBM Db2 |
   | Open-source RDBMS | MySQL, PostgreSQL, MariaDB, SQLite |
   | Cloud data warehouse | Snowflake |
   | NoSQL | MongoDB, Cassandra, DynamoDB, Redis, Neo4j |
   | Desktop | MS Access |

   Points to note
   - ছোট প্রতিষ্ঠানে একজন DBA সব কাজ করেন; বড় প্রতিষ্ঠানে ভাগ হয়ে যায় — `System DBA` (software ও server), `Application DBA` (schema ও query), `Database Architect` (নকশা), `Performance Analyst` (tuning) এবং `Data Warehouse Administrator`।

2. **What is Database administrator role?** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 662 (ET: N/A)]*

    Answer: The `Database Administrator (DBA)` is the person responsible for **controlling, maintaining, coordinating and operating** a database management system. In short, the DBA makes sure the database is always up, always fast, always safe, and never loses data.

    Main responsibilities
    - **Designing the overall database schema** — which tables exist, what fields they hold, and how they relate.
    - **Selecting and installing the database software and hardware**, and keeping both patched and upgraded.
    - **Deciding on access methods and data storage** — how the data is physically kept and how quickly it can be read.
    - **Taking regular backups.** The DBA is the one who reduces the risk of data loss, by backing up at regular intervals and actually testing that a restore works.
    - **Monitoring database performance regularly** — finding slow queries, adding or removing indexes, watching CPU, memory and disk use.
    - **Ensuring database availability and troubleshooting performance issues** when they arise.
    - **Managing security** — creating users and roles, and applying least privilege through `GRANT` and `REVOKE`.
    - **Capacity planning** — forecasting future storage and hardware needs.

    The three core areas
    ```
       1. Designing and maintaining the database
       2. Monitoring database performance regularly
       3. Ensuring availability and troubleshooting problems
    ```

    A DBA's typical day
    ```
       morning  : check overnight backup logs, check alerts
       daytime  : review the slow-query report, add an index,
                  create an account for a new employee
       evening  : apply a security patch in the maintenance window
       always   : respond to incidents - a blocked transaction,
                  a disk filling up, a failed replica
    ```

    Points to note
    - Large organisations split the role: `System DBA` (installation, servers, upgrades), `Application DBA` (schema design and query tuning), `Database Architect`, `Performance Analyst`, and `Data Warehouse Administrator`.
    - Among all these duties, **backup and recovery is the most critical**. A slow database costs time; a lost database can end the business.

3. **Explain difference between Data Administrator and Database Administrator.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 681 (ET: N/A)]*

    Answer: The names sound similar, but a `Data Administrator` works on **policy** and a `Database Administrator` works on **technology**.

    | Point | Data Administrator (DA) | Database Administrator (DBA) |
    |---|---|---|
    | Focus | Managing data as an organisational asset — policy, standards, data quality | Controlling, maintaining and operating the database system itself |
    | Level | Strategic / managerial | Technical / operational |
    | Tasks | Defines naming standards, data ownership, governance policy | Installs the DBMS, designs the schema, tunes performance, manages backups, security and users |
    | Tools | Data dictionaries, governance frameworks | SQL, DBMS admin consoles, monitoring tools |
    | Skills needed | Business understanding, policy, communication | Deep technical DBMS knowledge |
    | Concerned with | *What* data the organisation keeps and *why* | *How* the data is stored and served |
    | Reports to | The business / management side | IT operations |

    A concrete example
    ```
       Question: "should we store the customer's National ID number?"

       DATA ADMINISTRATOR decides:
          - yes, but only for account holders
          - it is classified as sensitive personal data
          - it must be kept for 7 years, then destroyed
          - the standard field name is customer_nid

       DATABASE ADMINISTRATOR then implements:
          - adds the column customer_nid VARCHAR(17)
          - encrypts it at rest
          - grants SELECT on it to the compliance role only
          - includes it in the nightly backup
    ```
    The DA sets the rule; the DBA makes the database obey it.

    Points to note
    - In a small organisation one person does both jobs. The separation matters in large banks and government bodies, where data governance is a legal requirement.
    - A simple exam line: *the DA is concerned with data policy and standards; the DBA is concerned with the database software, its performance and its safety.*

4. **What are the roles of Database Engineer?** *[RAKUB Assistant Database Administrator 2020 compact it 1014 (ET: E-Zone)]*

    Answer: A `Database Engineer` designs, builds and optimises the systems that store and move data. The focus is more on **architecture and data pipelines** than on day-to-day administration.

    Main roles
    - **Designs the database schema and data models** for new applications — choosing the right tables, keys, data types and level of normalisation.
    - **Builds and optimises ETL pipelines** (Extract, Transform, Load) that move and transform data between systems, for example from the live transaction database into a reporting warehouse.
    - **Tunes queries and indexing strategy**, reading execution plans and rewriting slow SQL.
    - **Works with DevOps on scaling, replication and high availability** — read replicas, sharding, failover, and automated deployment of schema changes.
    - **Chooses the right storage technology** for each job: a relational database for transactions, a document store for flexible records, a cache for hot data, a warehouse for analytics.
    - **Collaborates with application developers** so the database design actually fits how the application will query it.
    - **Automates** schema migrations, monitoring and data-quality checks.

    How it differs from a DBA
    ```
       DATABASE ENGINEER  -> BUILDS the system
                             schema design, pipelines, scaling architecture,
                             choosing technology, writing migration code

       DBA                -> RUNS the system
                             backups, user accounts, patching, monitoring,
                             incident response, day-to-day tuning
    ```
    The two overlap heavily, and in smaller organisations one person does both.

    Points to note
    - A Database Engineer is closer to a software engineer: the work is mostly writing code (SQL, Python, pipeline definitions) and designing systems, not operating admin consoles.
    - The related title `Data Engineer` leans further towards pipelines and big-data tools (Spark, Kafka, Airflow) rather than transactional databases.

5. **A company needs key person for DBMS. What is his/her duty as key person?** *[Bangladesh Bank Assistant Programmer 2019 compact it 1155 (ET: DU)]*

    Answer: That key person is the `Database Administrator (DBA)` — the one responsible for **controlling, maintaining, coordinating and operating** the company's database system.

    Duties of the DBA
    - **Designing the overall database schema** — the tables, their fields, relationships and constraints.
    - **Selecting and installing the database software and hardware**, then keeping both patched and upgraded.
    - **Deciding access methods and data storage**, so data is both safe and fast to reach.
    - **Taking regular backups and handling recovery.** The DBA is the person who reduces the risk of data loss, by backing up at regular intervals and testing that a restore actually works.
    - **Monitoring and tuning performance** — finding slow queries, adding indexes, watching CPU, memory and disk before they become a problem.
    - **Ensuring availability and troubleshooting** whatever goes wrong.
    - **Managing security** — creating users and roles, and giving each person only the access their job needs through `GRANT` and `REVOKE`.
    - **Capacity planning** — forecasting how much storage and hardware will be needed.

    Why the company needs this one key person
    ```
       Without a DBA:
          - nobody owns the backups    -> a crash loses months of data
          - nobody manages permissions -> every developer has full access
          - nobody tunes performance   -> the system slows as data grows
          - nobody plans capacity      -> the disk fills up without warning
    ```
    The data is usually the single most valuable asset a company holds, and it is the only asset that cannot be re-purchased if it is lost.

    Points to note
    - Among all these duties, **backup and recovery is the most critical**.
    - In a large company the role splits into `System DBA`, `Application DBA`, `Database Architect` and `Performance Analyst`.

6. **b) Specify the functions of the database administration.** *[Ministry of Finance Programmer 2013 compact it 1272 (ET: N/A)]*

    Answer: `Database administration` is the function of controlling, maintaining, coordinating and operating the database so that it stays correct, secure, fast and available. Its main functions are below.

    - **Schema design and maintenance** — defining the tables and their fields, keys and constraints, and altering them safely as requirements change.
    - **Software and hardware selection and installation** — choosing the DBMS, installing it, and keeping it patched and upgraded.
    - **Deciding access methods and data storage** — how data is physically organised and how quickly it can be retrieved.
    - **Backup scheduling and recovery** — deciding backup type and frequency, storing copies offsite, and testing restores so recovery works when it is actually needed.
    - **Performance monitoring and tuning** — finding slow queries, creating and removing indexes, reading execution plans, watching resource usage.
    - **Ensuring availability and troubleshooting** — keeping the service up and fixing whatever stops it.
    - **Security administration** — user accounts, roles, permissions, encryption and auditing.
    - **Capacity planning and storage management** — forecasting growth and allocating space before it runs out.
    - **Concurrency and transaction management** — configuring isolation levels and resolving locking or deadlock problems.
    - **Documentation** — keeping the data dictionary, schema diagrams and recovery procedures up to date.

    Grouping the functions
    ```
       DESIGN       : schema, data model, constraints
       SECURITY     : users, roles, permissions, encryption, auditing
       PERFORMANCE  : indexing, query tuning, resource monitoring
       AVAILABILITY : backup, recovery, replication, failover
       MAINTENANCE  : patching, upgrades, capacity planning, documentation
    ```

    Points to note
    - These functions are carried out by the `Database Administrator (DBA)`. In large organisations the role splits into System DBA, Application DBA, Database Architect and Performance Analyst.

### DBMS Architecture (3-Tier, Client-Server, Data Independence, Schema) (4)

1. **(খ) Centralized System ও Client Server System সম্পর্কে সচিত্র বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 612 (ET: N/A)]*

   Answer: দুটি ব্যবস্থার মূল পার্থক্য হলো **processing কোথায় হয়**।

   **Centralized System**

   সব data ও সব processing একটি কেন্দ্রীয় কম্পিউটারে থাকে। Terminal গুলো শুধু input/output করে — এদের নিজস্ব কোনো processing ক্ষমতা নেই, তাই এদের `dumb terminal` বলা হয়। DBMS-এর ভাষায় এটি `1-tier architecture`-এর কাছাকাছি, যেখানে client, server ও database একই জায়গায়।
   ```
                    +---------------------------+
                    |   CENTRAL COMPUTER        |
                    |   (processing + database) |
                    +---------------------------+
                       ^          ^          ^
                       |          |          |
                  +--------+ +--------+ +--------+
                  |Terminal| |Terminal| |Terminal|
                  |  (I/O) | |  (I/O) | |  (I/O) |
                  +--------+ +--------+ +--------+
                  কোনো processing ক্ষমতা নেই
   ```

   **Client-Server System (2-tier)**

   ![Client-server model diagram showing clients sending requests to a central server and the server returning responses](images/client-server-model.png)

   *Client-server: প্রতিটি client নিজের কাজ করে, server শুধু query-র উত্তর দেয়। (Diagram: GeeksforGeeks, "Client-Server Model".)*

   Client application `ODBC` বা `JDBC`-এর মতো API দিয়ে সরাসরি database server-এর সাথে যুক্ত হয়। Server query processing ও transaction management সামলায়, আর প্রতিটি client নিজের application logic চালায়।
   ```
                    +---------------------------+
                    |     DATABASE SERVER       |
                    |   (query + transaction)   |
                    +---------------------------+
                       ^          ^          ^
                 query |    query |    query |   (নেটওয়ার্কে শুধু
                 result|   result |   result |    query ও result যায়)
                  +--------+ +--------+ +--------+
                  |Client 1| |Client 2| |Client 3|
                  | নিজস্ব  | | নিজস্ব  | | নিজস্ব  |
                  | CPU +  | | CPU +  | | CPU +  |
                  | app    | | app    | | app    |
                  +--------+ +--------+ +--------+
   ```

   | Point | Centralized System | Client-Server System |
   |---|---|---|
   | Processing | সবটাই কেন্দ্রীয় কম্পিউটারে | server ও client-এর মধ্যে ভাগ |
   | Terminal/Client | Dumb terminal, processing নেই | নিজস্ব CPU ও application আছে |
   | Scalability | কম — কেন্দ্রীয় মেশিনই সীমা | বেশি — client যোগ করা সহজ |
   | Network load | বেশি | কম (শুধু query ও result) |
   | খরচ | একটি ব্যয়বহুল মেশিন | অনেক সস্তা মেশিন |
   | নিরাপত্তা | মেশিনে ঢুকতে পারলেই সব | client সরাসরি database-এ যুক্ত হয় বলে ঝুঁকি থাকে |
   | উদাহরণ | পুরোনো মেইনফ্রেম সিস্টেম | ছোট প্রতিষ্ঠানের লাইব্রেরি সিস্টেম |

   Points to note
   - Client-server-এর পরের ধাপ হলো `3-tier architecture` — client ও database-এর মাঝে একটি `application server` বসে। Client কখনো সরাসরি database-এ যায় না, ফলে নিরাপত্তা ও scalability দুটোই বাড়ে। আধুনিক ওয়েব অ্যাপ্লিকেশন এভাবেই তৈরি হয়।

2. **(খ) ডাটাবেস ব্যবস্থাপনা সিস্টেমের তিন স্তরবিশিষ্ট আর্কিটেকচার ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 626 (ET: N/A)]*

    Answer: DBMS-এর architecture কত স্তরে ভাগ করা আছে তার উপর ভিত্তি করে `1-tier`, `2-tier` ও `3-tier` — তিন ধরনের হয়। প্রশ্নে তিন স্তরের কথা বলা হয়েছে, তাই `3-tier architecture` বিস্তারিত দেওয়া হলো, সাথে তুলনার জন্য বাকি দুটিও।

    ![Three-tier client server architecture: a laptop labelled Presentation (web server) reached over the Internet, connected to an Application tier, connected to a Data tier](images/three-tier-gfg.webp)

    *তিন স্তর — client, application server এবং database. (Diagram: GeeksforGeeks, "DBMS Architecture 2-level, 3-level".)*

    **3-Tier Architecture**

    Client ও database-এর মাঝখানে একটি `application layer` বসে। **Client কখনো সরাসরি database-এর সাথে কথা বলে না** — সে application server-এর সাথে কথা বলে, আর application server database-এর সাথে যোগাযোগ করে এবং query processing ও transaction management করে।
    ```
       +------------------+      +---------------------+      +----------------+
       |   CLIENT LAYER   | <--> | APPLICATION SERVER  | <--> | DATABASE LAYER |
       |  (user interface)|      |   (middle layer)    |      |   (storage)    |
       +------------------+      +---------------------+      +----------------+
             browser /             business logic,              tables, indexes
             mobile app            validation, security
    ```
    - মাঝের স্তরটি অন্য দুই স্তরের মধ্যে আংশিকভাবে প্রক্রিয়াজাত data আদান-প্রদান করে।
    - **উদাহরণ — একটি অনলাইন দোকান:** application layer স্টক আছে কিনা দেখে, মোট দাম হিসাব করে ও ছাড় প্রয়োগ করে; database layer পণ্য, কার্ট ও অর্ডারের ইতিহাস রাখে।
    - **সুবিধা:** application server আলাদা করে বাড়ানো যায় বলে `scalability` ভালো; মাঝের স্তর ভুল data আটকাতে পারে বলে `data integrity` ভালো; client সরাসরি database-এ পৌঁছাতে পারে না বলে `security` ভালো।
    - **অসুবিধা:** বেশি জটিল, যোগাযোগের একটি বাড়তি ধাপ থাকায় উত্তর কিছুটা ধীর হতে পারে, এবং বাড়তি hardware, software ও দক্ষ লোকবল লাগে বলে খরচ বেশি।
    - **কোথায় ব্যবহার হয়:** বড় ওয়েব অ্যাপ্লিকেশন।

    বাকি দুটি, তুলনার জন্য

    | Aspect | 1-Tier | 2-Tier | 3-Tier |
    |---|---|---|---|
    | গঠন | client, server, database — সব একই মেশিনে | client সরাসরি database server-এ যুক্ত | মাঝে application server |
    | যোগাযোগ | নেই | ODBC / JDBC দিয়ে সরাসরি | client → app server → database |
    | উদাহরণ | MS Access | ছোট লাইব্রেরি সিস্টেম | অনলাইন দোকান |
    | সুবিধা | একটিমাত্র মেশিন, সহজ | দ্রুত, কম খরচ, সরল | scalable, নিরাপদ, integrity ভালো |
    | অসুবিধা | একজন ব্যবহারকারী, দুর্বল নিরাপত্তা, backup কঠিন | ব্যবহারকারী বাড়লে server-এ চাপ; নিরাপত্তা ঝুঁকি; client ও database শক্তভাবে যুক্ত | জটিল, কিছুটা ধীর, ব্যয়বহুল |
    | ব্যবহার | ব্যক্তিগত অ্যাপ্লিকেশন | ছোট সরল সিস্টেম | বড় ওয়েব অ্যাপ্লিকেশন |

    Points to note
    - `2-tier`-এ client সরাসরি database-এ যুক্ত হয় বলে নিরাপত্তা ঝুঁকি থাকে, আর database-এর গঠন বদলালে প্রতিটি client update করতে হয়। `3-tier` ঠিক এই দুটি সমস্যারই সমাধান।

3. **(a) What is database schema? What are dangling tuple and descriptive attribute?** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 693 (ET: N/A)]*

    Answer:

    **Database schema**

    The `schema` is the overall **logical structure or design** of the database — the tables, their columns, data types and constraints — independent of the actual data stored in it at any moment.
    - The schema is the **design**; the data present at a given moment is the `instance` (or database state).
    - The schema rarely changes; the instance changes with every `INSERT`, `UPDATE` and `DELETE`.
    ```
       SCHEMA (the design, stable)
          Student(roll INT PK, name VARCHAR(50), dept VARCHAR(20))

       INSTANCE (the data right now, always changing)
          roll | name  | dept
          -----+-------+------
           101 | Karim | CSE
           102 | Rahim | EEE
    ```
    A useful comparison: the schema is the empty form printed with labelled boxes; the instance is one filled-in copy of that form.

    **Dangling tuple**

    A `dangling tuple` is a row that references a value — usually through a foreign key — which **does not exist** in the related table, breaking `referential integrity`.
    ```
       Department                 Employee
       dept_id | name             emp_id | name  | dept_id
       --------+------            -------+-------+--------
          20   | HR                101   | Karim |   10   <- DANGLING
                                   102   | Rahim |   20       dept 10 was
                                                              deleted
    ```
    - It also arises in an `outer join`, where a row from one table has no match in the other and is padded with `NULL`s. Those padded rows are called dangling tuples too.
    - A properly declared foreign key constraint prevents the first kind from ever occurring.

    **Descriptive attribute**

    A `descriptive attribute` is an attribute attached to a **relationship**, not to an entity. It describes a property of that relationship itself.
    ```
       Student -----< ENROLLS IN >----- Course
                           |
                      enroll_date
                      grade
                           ^
                 descriptive attributes - they belong to the
                 enrolment, not to the student and not to the course
    ```
    - `grade` cannot sit on `Student` (one student has different grades in different courses) and cannot sit on `Course` (one course gives different grades to different students). It belongs to the **pairing** of the two.
    - When the ER diagram becomes tables, descriptive attributes turn into ordinary columns of the junction table: `Enrollment(roll, course_id, enroll_date, grade)`.

4. **What is data Independence? How many types of data independence?** *[BDCCL Assistant Engineer (Network) 2022 compact it 742 (ET: N/A)]*

    Answer: `Data independence` is the ability to change the database's schema at one level **without** having to change the schema or the programs at the level above it. It is the main benefit of the three-level schema architecture.

    ![Data independence in DBMS: the External level sits above the Conceptual level, separated by logical data independence, and the Conceptual level sits above the Internal level, separated by physical data independence](images/three-schema-gfg.webp)

    *The three levels and the two kinds of data independence between them. (Diagram: GeeksforGeeks, "Introduction of 3-Tier Architecture in DBMS".)*

    The three levels
    ```
       +--------------------------------------------------+
       |  VIEW / EXTERNAL LEVEL                            |
       |  individual user views - a cashier, a manager     |
       +--------------------------------------------------+
                  ^  LOGICAL data independence
       +--------------------------------------------------+
       |  LOGICAL / CONCEPTUAL LEVEL                       |
       |  all tables, columns, relationships, constraints  |
       +--------------------------------------------------+
                  ^  PHYSICAL data independence
       +--------------------------------------------------+
       |  PHYSICAL / INTERNAL LEVEL                        |
       |  files, pages, indexes, compression on disk       |
       +--------------------------------------------------+
    ```
    (GeeksforGeeks names these **physical, logical and view**; textbooks call the same three **internal, conceptual and external**.)

    **There are two types.**

    `Physical data independence`
    - The ability to change the **lowest (physical) level** without affecting the schemas above it. It is achieved by modifying the physical-to-logical mapping.
    - Examples: adding an index, changing the file organisation, enabling compression, moving the data to a faster disk.
    ```
       An index is created on Employee(salary), and the table is moved
       from a hard disk to an SSD.
       Every SQL query and every application works exactly as before -
       only faster.
    ```

    `Logical data independence`
    - The ability to change the **middle (logical) level** without affecting the highest-level schema or the application programs.
    - Examples: adding a new table, adding a new column, splitting one table into two.
    ```
       A new column 'email' is added to Employee.
       The payroll program, which only reads emp_id, name and salary,
       keeps working without a single line changed.
    ```

    | Point | Logical data independence | Physical data independence |
    |---|---|---|
    | Between which levels | View and Logical | Logical and Physical |
    | What can change | Tables, columns, constraints | Indexes, file organisation, storage device |
    | Who is shielded | Application programs and user views | The logical schema and all SQL |
    | Difficulty | **Harder** to achieve | **Easier** to achieve |

    Points to note
    - **Physical data independence is easier to achieve**, because a storage change is invisible to SQL. A logical change is more likely to affect what applications expect to see — dropping a column *will* break any program that reads it.
    - Without data independence, adding one index would mean rewriting every program that touches the table. That was exactly the problem file-based systems had, and the reason the DBMS was invented.

### Table vs View & Materialized View (3)

1. **(ii) Database এর Table and View এর মধ্যে পার্থক্য লিখুন। E-R diagram এর প্রয়োজনীয়তা লিখুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 785 (ET: N/A)]*

    Answer:

    **Table vs View**

    একটি `table` প্রকৃত data **ভৌতভাবে সংরক্ষণ** করে। একটি `view` হলো একটি `SELECT` query-র ফলাফল থেকে তৈরি **virtual table** — এটি নিজে কোনো data রাখে না, শুধু underlying table-এর data দেখায়।

    | Aspect | Table | View |
    |---|---|---|
    | Data storage | data ভৌতভাবে সংরক্ষণ করে | কোনো data রাখে না; query-র ফল দেখায় |
    | Data | নিজস্ব স্বাধীন data | underlying table থেকে live আসে |
    | Changes | সরাসরি বদলানো যায় | view-তে পরিবর্তন করলে তা **base table**-এ গিয়ে লাগে |
    | Disk space | জায়গা নেয় | নেয় না |
    | Existence | স্বাধীন | base table মুছে গেলে ভেঙে যায় |
    | Purpose | মূল data সংরক্ষণ | জটিল query সহজ করা, নির্দিষ্ট column/row-তে access সীমিত করা |

    ```sql
    -- একটি প্রকৃত table
    CREATE TABLE StudentDetails (
        S_ID    INT PRIMARY KEY,
        NAME    VARCHAR(50),
        ADDRESS VARCHAR(80),
        MARKS   INT
    );

    -- একটি view : নিজের কোনো data নেই, শুধু সংরক্ষিত query
    CREATE VIEW DetailsView AS
    SELECT NAME, ADDRESS
    FROM StudentDetails
    WHERE S_ID < 5;

    SELECT * FROM DetailsView;     -- query করলে table-এর মতোই আচরণ করে
    ```
    লক্ষ করুন view-তে `MARKS` নেই — তাই যাকে শুধু এই view-এর অনুমতি দেওয়া হবে, সে কখনো নম্বর দেখতে পাবে না। এভাবেই view নিরাপত্তার কাজেও ব্যবহৃত হয়।

    View ব্যবহারের কারণ
    - **Simplicity** — জটিল query একটি নামের নিচে সংরক্ষণ করা যায়।
    - **Security** — শুধু নির্বাচিত column ও row দেখানো যায়, বাকিটা লুকানো থাকে।
    - **Presentation** — data-কে প্রয়োজনমতো সাজিয়ে দেখানো যায়।

    **E-R diagram-এর প্রয়োজনীয়তা**

    - **বাস্তবায়নের আগে পরিকল্পনা** — entity, attribute ও সম্পর্ক ছবির মাধ্যমে আগেই ঠিক করা যায়।
    - **ভুল আগেভাগে ধরা পড়ে** — কাগজে একটি রেখা বদলানো সহজ, কিন্তু চালু ডাটাবেজে টেবিল বদলানো ব্যয়বহুল ও ঝুঁকিপূর্ণ।
    - **যোগাযোগের মাধ্যম** — অ-কারিগরি stakeholder-ও ছবিটি বোঝেন, তাই প্রয়োজন যাচাই সহজ হয়।
    - **Relational schema-তে রূপান্তর** — নির্দিষ্ট নিয়ম মেনে সরাসরি table, primary key ও foreign key তৈরি করা যায়।
    - **Normalization-এর ভিত্তি** — সঠিক ER ডিজাইন থাকলে redundancy এমনিতেই অনেক কমে।
    - **Documentation** — ভবিষ্যতে নতুন ডেভেলপার দ্রুত পুরো গঠন বুঝতে পারেন।

2. **(a) Distinguish between table and view in database management system.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 802 (ET: N/A)]*

    Answer: A `table` is a real structure that stores data physically on disk. A `view` is a **virtual table created from the result of a `SELECT` query** — it does not store data itself, it displays data from the underlying tables.

    | Aspect | Table | View |
    |---|---|---|
    | Nature | A real, physical structure holding data | A virtual table defined by a stored `SELECT` |
    | Data storage | Stores data physically | Stores no data; shows the result of a query |
    | Disk space | Occupies its own space | Occupies none |
    | Changes | Changed directly | Changes through a view act on the **base table** |
    | Independence | Exists on its own | Depends on the base table(s); breaks if they are dropped |
    | Data freshness | Is the data | Always reflects the current base-table data |
    | Indexes | Can have its own | Cannot (a materialized view can) |
    | Use case | Storing raw data | Simplifying a complex query, hiding sensitive columns |

    Example
    ```sql
    CREATE TABLE StudentDetails (
        S_ID    INT PRIMARY KEY,
        NAME    VARCHAR(50),
        ADDRESS VARCHAR(80),
        MARKS   INT
    );

    CREATE VIEW DetailsView AS
    SELECT NAME, ADDRESS
    FROM StudentDetails
    WHERE S_ID < 5;
    ```
    ```
       StudentDetails (table)              DetailsView (view)
       S_ID|NAME |ADDRESS|MARKS            NAME |ADDRESS
       ----+-----+-------+-----            -----+-------
        1  |Karim|Dhaka  | 85              Karim|Dhaka
        2  |Rahim|Khulna | 78              Rahim|Khulna
        7  |Jolil|Sylhet | 90

       The view stores NO rows. Querying it runs the saved SELECT
       against StudentDetails at that moment. S_ID 7 is excluded by
       the WHERE, and MARKS is hidden entirely.
    ```

    Why views are used
    - **Simplicity** — save a complex query under one short name.
    - **Security** — expose only selected columns or rows and hide the rest.
    - **Presentation** — show data in a customised format.
    - **Stability** — if a base table is restructured, the view can be rewritten so existing reports keep working.

    When a view can be updated
    A view is updatable only if **all** of these hold:
    ```
       1. The SELECT has no GROUP BY or ORDER BY
       2. It does not use DISTINCT
       3. It has no NULLs in the required columns
       4. It is not built from nested or complex queries
       5. It is built from a SINGLE table
    ```
    Break any one and the view is non-updatable, because the database cannot work out which base row to change.

    Points to note
    - `WITH CHECK OPTION` forces `INSERT` and `UPDATE` through the view to obey the view's own `WHERE` condition; rows that violate it are rejected with an error.
    - Useful commands: `DROP VIEW view_name;` removes it, and `CREATE OR REPLACE VIEW` redefines it without touching the underlying data.

3. **Define View, Materialized View. Difference between View and Materialized View and Usage of two.** *[RAKUB Assistant Database Administrator 2020 compact it 1012-1013 (ET: E-Zone)]*

    Answer:
    - `View` — a **virtual table** created from the result of a `SELECT` query. It stores no data of its own and is **re-computed from the base tables every time** it is queried.
    - `Materialized View` — a view whose result is actually computed once and **physically stored**, then refreshed on a schedule or on demand, instead of being recomputed on every query.

    ```
       VIEW                            MATERIALIZED VIEW
       +-------------------+           +-------------------+
       | just a saved      |           | saved SELECT  +   |
       | SELECT statement  |           | a stored COPY of  |
       | (no data)         |           | the result rows   |
       +-------------------+           +-------------------+
              |                                 |
       query -> runs the SELECT          query -> reads the stored
                on the base tables                rows directly
                every single time                 (no base-table work)
              |                                 |
       always current                    may be STALE until refreshed
       slow for heavy queries            very fast
    ```

    | Point | View | Materialized View |
    |---|---|---|
    | Storage | None — just the query | Stores the actual result data |
    | Freshness | Always live and up to date | Can be stale until refreshed |
    | Query speed | Same cost as the underlying query, every time | Fast — reads pre-computed data |
    | Disk space | None | Consumes space like a table |
    | Indexes | Cannot have its own | Can be indexed |
    | Maintenance | None needed | Must be refreshed |
    | Usage | Simplifying queries, restricting access to columns | Speeding up expensive aggregate reports and dashboards |

    ```sql
    -- VIEW : recomputed on every query
    CREATE VIEW branch_totals AS
    SELECT branch_id, SUM(amount) AS total
    FROM Transactions GROUP BY branch_id;

    -- MATERIALIZED VIEW : result stored once, refreshed when asked
    CREATE MATERIALIZED VIEW branch_totals_mv AS
    SELECT branch_id, SUM(amount) AS total
    FROM Transactions GROUP BY branch_id;

    REFRESH MATERIALIZED VIEW branch_totals_mv;   -- bring it up to date
    ```

    When to use which
    - Use a **view** when the data must always be current, the underlying query is cheap, or the aim is security (hiding columns) and simplicity.
    - Use a **materialized view** when the query is expensive — large joins or aggregations over millions of rows — it is run often, and slightly out-of-date numbers are acceptable. A nightly sales dashboard is the classic case.

    Points to note
    - The trade-off is always the same: a view gives **freshness** at the cost of speed; a materialized view gives **speed** at the cost of freshness, plus disk space and a refresh job.
    - Oracle and PostgreSQL support materialized views directly. MySQL does not, so the usual workaround is a real summary table refreshed by a scheduled job or a trigger.
    - Note that a plain view containing `GROUP BY`, as `branch_totals` does, is **non-updatable** — you cannot `INSERT` or `UPDATE` through it.

## ER Diagram & Database Design (26)

1. **BSCPL regularly publishes multiple job vacancies, where each Job is identified by a unique Job ID and contains information such as Job Title, Starting Salary, Job Description, and other relevant attributes. An Applicant is identified by a unique Applicant ID and has attributes such as Name, Date of Birth, Starting/Joining Date, Contact Information, and other details. An applicant can apply for only one job, while a particular job can receive applications from many applicants. Design the ER diagram for this system, showing the entities, attributes, primary keys, relationship, cardinalities, and participation constraints.** *[BSCCPL AME 21-08-2026 (BUET)]*

   Answer: There are two entity sets — `JOB` and `APPLICANT` — joined by one relationship, *applies for*. The question says an applicant applies for **only one** job while a job receives applications from **many** applicants, so the cardinality is `1 : N` from JOB to APPLICANT.

   ER diagram
   ```
      +------------------------+                 +--------------------------+
      |          JOB           |                 |        APPLICANT         |
      +------------------------+ 1             N +--------------------------+
      | Job_ID            (PK) |o===============<| Applicant_ID        (PK) |
      | Job_Title              |    applies for  | Name                     |
      | Starting_Salary        |                 | DOB                      |
      | Job_Description        |                 | Joining_Date             |
      +------------------------+                 | Contact_Info             |
       partial participation                     | Job_ID              (FK) |
       (single line)                             +--------------------------+
       a job may have 0 applicants                total participation
                                                  (double line) - every
                                                  applicant must apply
   ```

   The same thing in Chen notation
   ```
      ( )Job_ID   ( )Job_Title              ( )Applicant_ID   ( )Name
       underlined = key                      underlined = key
            \       /                              \        /
         +--------+        /         \        +-----------+
         |  JOB   |-------<  APPLIES   >======| APPLICANT |
         +--------+   1    \   FOR    /   N   +-----------+
                              \     /
                                \ /
      single line = partial              double line = total participation
   ```

   Entities, attributes and primary keys

   | Entity | Attributes | Primary key |
   |---|---|---|
   | JOB | Job_ID, Job_Title, Starting_Salary, Job_Description | `Job_ID` |
   | APPLICANT | Applicant_ID, Name, DOB, Joining_Date, Contact_Info | `Applicant_ID` |

   - **Cardinality** — `1 : N`. One JOB receives many APPLICANT rows. Because an applicant applies for only one job, the job's key is placed **on the applicant side** as a foreign key.
   - **Participation** — `APPLICANT`'s participation is **total**: an applicant record exists only because they applied for a job, so `Job_ID` is `NOT NULL`. `JOB`'s participation is **partial**: a newly posted job can exist with zero applicants so far.

   Converting to tables
   ```sql
   CREATE TABLE Job (
       Job_ID          VARCHAR(10) PRIMARY KEY,
       Job_Title       VARCHAR(60),
       Starting_Salary DECIMAL(10,2),
       Job_Description TEXT
   );

   CREATE TABLE Applicant (
       Applicant_ID VARCHAR(10) PRIMARY KEY,
       Name         VARCHAR(60),
       DOB          DATE,
       Joining_Date DATE,
       Contact_Info VARCHAR(100),
       Job_ID       VARCHAR(10) NOT NULL,          -- total participation
       FOREIGN KEY (Job_ID) REFERENCES Job(Job_ID)
   );
   ```

   Points to note
   - The mapping rule for `1 : N` is fixed: **the "many" side keeps the key**, so the foreign key goes there. Putting `Applicant_ID` inside `Job` would be wrong, since one job would then need many applicant values in one column.
   - If the rule changed so an applicant could apply for several jobs, this becomes `M : N` and needs a third table, `Application(Job_ID, Applicant_ID, apply_date)`.

2. **(a) Design an ER diagram for a library management systems where- (i) A library has multiple books. (ii) Each book can have multiple copies.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1349 (ET: N/A)]*

   Answer: Three entity sets form a chain — a `LIBRARY` holds many `BOOK` titles, and each `BOOK` title has many physical `COPY` rows. Both relationships are `1 : N`.

   ER diagram
   ```
      +---------------------+        +---------------------+        +--------------------+
      |       LIBRARY       |        |        BOOK         |        |        COPY        |
      +---------------------+ 1    N +---------------------+ 1    N +--------------------+
      | Library_ID     (PK) |o------<| Book_ID        (PK) |o------<| Copy_ID       (PK) |
      | Library_Name        |   has  | Library_ID     (FK) |   has  | Book_ID       (FK) |
      | Address             |        | Title               |        | Status             |
      +---------------------+        | Author              |        | Shelf_No           |
                                     | ISBN                |        +--------------------+
                                     +---------------------+
   ```

   Why `COPY` must be its own entity
   ```
      BOOK (the title)                 COPY (the physical object)
      Book_ID | Title                  Copy_ID | Book_ID | Status
      --------+-------------           --------+---------+----------
       B-01   | Data Structures         C-101  |  B-01   | available
       B-02   | Operating Systems       C-102  |  B-01   | issued
                                        C-103  |  B-01   | available
                                        C-104  |  B-02   | issued
   ```
   The library owns **three copies** of *Data Structures*. One is issued and two are on the shelf. If `Status` sat on `BOOK`, the library could only record "this title is issued", not *which* copy or *how many* remain. That is why the physical copy needs its own entity and its own key.

   Entities, keys and cardinality

   | Entity | Primary key | Foreign key | Relationship |
   |---|---|---|---|
   | LIBRARY | `Library_ID` | — | 1 library : N books |
   | BOOK | `Book_ID` | `Library_ID` | 1 book : N copies |
   | COPY | `Copy_ID` | `Book_ID` | — |

   - `COPY`'s participation is **total** — a copy cannot exist without a book title. `BOOK`'s participation in "has copies" is partial, since a newly catalogued title may have no physical copy yet.

   Converting to tables (the `1 : N` rule — foreign key on the many side)
   ```sql
   CREATE TABLE Library (
       Library_ID   VARCHAR(10) PRIMARY KEY,
       Library_Name VARCHAR(60)
   );

   CREATE TABLE Book (
       Book_ID    VARCHAR(10) PRIMARY KEY,
       Library_ID VARCHAR(10),
       Title      VARCHAR(100),
       Author     VARCHAR(60),
       FOREIGN KEY (Library_ID) REFERENCES Library(Library_ID)
   );

   CREATE TABLE Copy (
       Copy_ID VARCHAR(10) PRIMARY KEY,
       Book_ID VARCHAR(10) NOT NULL,
       Status  VARCHAR(15),
       FOREIGN KEY (Book_ID) REFERENCES Book(Book_ID)
   );
   ```

   Points to note
   - A full library system adds `MEMBER` and `LOAN`, where `LOAN` references a **`Copy_ID`**, never a `Book_ID` — you borrow a particular physical copy, not the title.

3. **(খ) নিচের ডেটাবেস অনুযায়ী ER ডায়াগ্রাম তৈরি করুন: Worker(Worker ID, Worker Name, Hour Rate, Skill Type), Assignment(Worker ID, Building ID, Start Date, Num Days), Building(Building ID, Address, Building Type)** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 415 (ET: N/A)]*

   Answer: `ASSIGNMENT` is not an ordinary entity — it is the junction table that resolves a **many-to-many** relationship between `WORKER` and `BUILDING`. One worker can be assigned to many buildings, and one building can have many workers.

   ER diagram
   ```
      +----------------------+                              +----------------------+
      |        WORKER        |                              |       BUILDING       |
      +----------------------+                              +----------------------+
      | Worker_ID       (PK) |                              | Building_ID     (PK) |
      | Worker_Name          |                              | Address              |
      | Hour_Rate            |                              | Building_Type        |
      | Skill_Type           |                              +----------------------+
      +----------------------+                                         |
                 | 1                                                 1 |
                 |          +-------------------------------+          |
                 +---------<|          ASSIGNMENT           |>---------+
                        N   +-------------------------------+   N
                            | Worker_ID        (PK, FK)     |
                            | Building_ID      (PK, FK)     |
                            | Start_Date                    |
                            | Num_Days                      |
                            +-------------------------------+
                             composite PK = (Worker_ID, Building_ID)
   ```

   In Chen notation it is one diamond with two descriptive attributes
   ```
      +--------+        /        \        +----------+
      | WORKER |------<  ASSIGNED  >------| BUILDING |
      +--------+   M    \   TO    /   N   +----------+
                          \     /
                            \ /
                             |
                  ( )Start_Date   ( )Num_Days
                  descriptive attributes of the RELATIONSHIP
   ```

   Why `Start_Date` and `Num_Days` live in `ASSIGNMENT`
   - They describe **the assignment**, not the worker and not the building. The same worker assigned to two buildings has two different start dates, so the attribute cannot sit on `WORKER`. This is what a `descriptive attribute` of a relationship means.

   Mapping rule for `M : N`
   > Create a **separate table** for the relationship. Its primary key is the combination of both participating keys, and it cannot be merged into either entity's table.

   | Relation | Primary key | Foreign keys |
   |---|---|---|
   | Worker | `Worker_ID` | — |
   | Building | `Building_ID` | — |
   | Assignment | `(Worker_ID, Building_ID)` composite | `Worker_ID`, `Building_ID` |

   ```sql
   CREATE TABLE Assignment (
       Worker_ID   VARCHAR(10),
       Building_ID VARCHAR(10),
       Start_Date  DATE,
       Num_Days    INT,
       PRIMARY KEY (Worker_ID, Building_ID),
       FOREIGN KEY (Worker_ID)   REFERENCES Worker(Worker_ID),
       FOREIGN KEY (Building_ID) REFERENCES Building(Building_ID)
   );
   ```

   Points to note
   - If one worker could be assigned to the **same** building more than once on different dates, `(Worker_ID, Building_ID)` would no longer be unique and `Start_Date` would have to join the primary key.

4. **Consider the Schema employee(id, name, salary), equipment(id, name, price), hire(employee_id, equipment_id). (i) Draw the ERD digram for the relation (ii) Write the SQL query to show the name of employee who borrow the maximum equipment?** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 462 (ET: BUET)]*

   Answer: **(i) ER diagram**

   `HIRE` is a junction table resolving the many-to-many relationship between `EMPLOYEE` and `EQUIPMENT` — one employee can hire many items, and one item can be hired by many employees.
   ```
      +---------------------+                          +---------------------+
      |      EMPLOYEE       |                          |      EQUIPMENT      |
      +---------------------+                          +---------------------+
      | id             (PK) |                          | id             (PK) |
      | name                |                          | name                |
      | salary              |                          | price               |
      +---------------------+                          +---------------------+
                 | 1                                              1 |
                 |            +-------------------------+           |
                 +-----------<|          HIRE           |>----------+
                         N    +-------------------------+    N
                              | employee_id   (PK, FK)  |
                              | equipment_id  (PK, FK)  |
                              +-------------------------+
   ```

   | Relation | Primary key | Foreign keys |
   |---|---|---|
   | employee | `id` | — |
   | equipment | `id` | — |
   | hire | `(employee_id, equipment_id)` | both columns |

   **(ii) SQL query — the employee who borrowed the most equipment**
   ```sql
   SELECT e.name, COUNT(h.equipment_id) AS equipment_count
   FROM employee e
   JOIN hire h ON e.id = h.employee_id
   GROUP BY e.id, e.name
   ORDER BY equipment_count DESC
   LIMIT 1;
   ```

   How it works, step by step
   ```
      1. JOIN      : pair each hire row with its employee
      2. GROUP BY  : collect all hire rows of one employee together
      3. COUNT     : how many equipment rows in each group
      4. ORDER BY  : largest count first
      5. LIMIT 1   : keep only the top row
   ```

   Dry run
   ```
      hire                        after GROUP BY + COUNT
      employee_id | equipment_id   name  | equipment_count
      ------------+-------------   ------+----------------
          1       |     10         Karim |       3        <- highest
          1       |     11         Rahim |       1
          1       |     12
          2       |     10

      ORDER BY ... DESC LIMIT 1  ->  Karim, 3
   ```

   Handling a tie
   `LIMIT 1` silently drops a tied second employee. To show both:
   ```sql
   SELECT e.name, COUNT(*) AS equipment_count
   FROM employee e JOIN hire h ON e.id = h.employee_id
   GROUP BY e.id, e.name
   HAVING COUNT(*) = (
       SELECT MAX(c) FROM (
           SELECT COUNT(*) AS c FROM hire GROUP BY employee_id
       ) t
   );
   ```

   Points to note
   - `GROUP BY e.id, e.name` includes `e.id` because two employees might share a name — grouping on the name alone would merge them wrongly.

5. **Develop an entity relationship diagram that describes data objects, relationships and attributes of the following system: A web based order processing system for a computer store.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 639 (ET: N/A)]*

   Answer: A web-based order processing system for a computer store needs four entity sets. The key design point is that `ORDER` and `PRODUCT` are many-to-many, so a junction entity `ORDER_ITEM` is required.

   ER diagram
   ```
      +---------------------+
      |      CUSTOMER       |
      +---------------------+
      | cust_id        (PK) |
      | name                |
      | address             |
      | phone               |
      +---------------------+
                 | 1
                 | places
                 | N
      +---------------------+                       +---------------------+
      |        ORDER        |                       |       PRODUCT       |
      +---------------------+                       +---------------------+
      | order_id       (PK) |                       | product_id     (PK) |
      | cust_id        (FK) |                       | name                |
      | order_date          |                       | price               |
      | status              |                       | stock_qty           |
      +---------------------+                       +---------------------+
                 | 1                                           1 |
                 |          +------------------------+           |
                 +---------<|       ORDER_ITEM       |>----------+
                       N    +------------------------+    N
                            | order_id     (PK, FK)  |
                            | product_id   (PK, FK)  |
                            | quantity               |
                            | unit_price             |
                            +------------------------+
   ```

   Why `ORDER_ITEM` is needed
   ```
      One order of 3 items:
      ORDER 5001
         -> ORDER_ITEM (5001, P-10, qty 2)   laptop
         -> ORDER_ITEM (5001, P-11, qty 1)   mouse
         -> ORDER_ITEM (5001, P-12, qty 3)   USB cable

      Without ORDER_ITEM the ORDER table would need
      product_1, product_2, product_3 ... columns - which breaks
      1NF and caps how many products an order may hold.
   ```

   | Entity | Primary key | Foreign keys | Relationship |
   |---|---|---|---|
   | CUSTOMER | `cust_id` | — | 1 : N with ORDER |
   | ORDER | `order_id` | `cust_id` | 1 : N with ORDER_ITEM |
   | PRODUCT | `product_id` | — | 1 : N with ORDER_ITEM |
   | ORDER_ITEM | `(order_id, product_id)` | both | junction |

   - `ORDER`'s participation in "places" is **total** (an order must belong to a customer); `CUSTOMER`'s is partial (a registered customer may have ordered nothing yet).

   Points to note
   - `unit_price` is stored **inside** `ORDER_ITEM`, not read from `PRODUCT`, because the product's price may change later. An old invoice must keep the price actually charged that day.
   - A fuller system adds `PAYMENT` and `SHIPMENT`, each linked `1:1` or `1:N` to `ORDER`.

6. **Draw a ER diagram for BPL.** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 662 (ET: N/A)]*

   Answer: The exact requirements for "BPL" were not printed with the question, so a Bangladesh Premier League-style cricket database is used to show the method.

   ER diagram
   ```
      +--------------------+                        +--------------------+
      |       TEAM         |                        |       MATCH        |
      +--------------------+                        +--------------------+
      | team_id       (PK) |                        | match_id      (PK) |
      | team_name          |                        | match_date         |
      | city               |                        | venue              |
      | coach              |                        | winner_team_id(FK) |
      +--------------------+                        +--------------------+
            | 1                                              | 1
            | has                                            |
            | N                                              |
      +--------------------+                                 |
      |      PLAYER        |                                 |
      +--------------------+                                 |
      | player_id     (PK) |                                 |
      | team_id       (FK) |                                 |
      | player_name        |                                 |
      | role               |                                 |
      +--------------------+                                 |
            | 1                                              |
            |         +---------------------------+          |
            +--------<|       PERFORMANCE         |>---------+
                 N    +---------------------------+    N
                      | player_id       (PK, FK)  |
                      | match_id        (PK, FK)  |
                      | runs                      |
                      | wickets                   |
                      | catches                   |
                      +---------------------------+
   ```

   Reading the design
   - `TEAM` to `PLAYER` is `1 : N` — a team has many players, and each player belongs to one team in a season. The foreign key goes on the many side.
   - `PLAYER` to `MATCH` is `M : N` — a player plays many matches and a match involves many players. `PERFORMANCE` is the junction entity that resolves it, with the composite key `(player_id, match_id)`.
   - `runs`, `wickets` and `catches` are `descriptive attributes` of the relationship: they belong to *this player in this match*, so they can sit nowhere else.

   | Entity | Primary key | Foreign keys |
   |---|---|---|
   | TEAM | `team_id` | — |
   | PLAYER | `player_id` | `team_id` |
   | MATCH | `match_id` | `winner_team_id` |
   | PERFORMANCE | `(player_id, match_id)` | both |

   Points to note
   - A match is played by exactly **two** teams. The cleanest way to model that is a junction table `Match_Team(match_id, team_id, is_home)` rather than two columns `team1_id` and `team2_id`, because the two-column form makes "find all matches of team X" awkward (`WHERE team1_id = X OR team2_id = X`).

7. **How can you define the ER model in DBMS?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*

   Answer: The `Entity-Relationship (ER) model` is a **conceptual model for database design**. It describes the logical structure of a database in terms of `entities`, their `attributes`, and the `relationships` between them. Its graphical form is the `ER diagram (ERD)`. It is drawn after gathering requirements and **before** physical design such as indexing.

   ![ER model components: Entity splits into strong entity and weak entity; Attribute splits into key, composite, multivalued and derived attributes; Relationship splits into one-to-one, one-to-many, many-to-one and many-to-many](images/er-model-gfg.webp)

   *The building blocks of the ER model. (Diagram: GeeksforGeeks, "Introduction of ER Model".)*

   Key components

   **1 — Entity**
   - A real-world object, concept or thing that data is stored about: a Student, a Course, a Car. Entities become **tables** in the relational database.
   - An `entity set` is the collection of all entities of one type — all students form the "Student" entity set. An ER diagram shows **entity sets**, not individual rows.
   - `Strong entity` — has a key attribute of its own; drawn as a rectangle. `Weak entity` — cannot be identified by its own attributes and depends on an identifying strong entity; drawn as a double rectangle.

   **2 — Attribute**
   - The properties describing an entity type, drawn as ovals.
   - `Simple` — cannot be divided further (Roll_No). `Key` — uniquely identifies the entity, drawn **underlined**. `Composite` — made of smaller parts, such as Address (Street, City, State). `Multivalued` — can hold several values, such as Phone_No, drawn as a **double oval**. `Derived` — calculated from others, such as Age from DOB, drawn as a **dashed oval**.

   **3 — Relationship**
   - An association between entity types, such as Student *enrolled in* Course. Drawn as a diamond joined to the entities by lines.
   - `Degree` = how many entity sets take part: `unary` (one, such as a person married to another person), `binary` (two — the usual case), `ternary` (three), `n-ary`.
   - `Cardinality` = the maximum times an entity can take part: `1:1` (one person, one passport), `1:M` (one department, many doctors), `M:1` (many surgeries, one surgeon), `M:N` (employees work on many projects, projects have many employees).
   - `Participation`: **total** means every entity must take part, drawn as a **double line**; **partial** means it may or may not.

   ER diagram symbols

   ![Table of ER diagram symbols: Rectangle represents entities, Ellipse represents attributes, Diamond represents relationships among entities, Line connects attributes to entities and entities to relationships](images/er-symbols.webp)

   *The standard ER symbols. (Diagram: GeeksforGeeks, "Introduction of ER Model".)*

   | Symbol | Meaning |
   |---|---|
   | Rectangle | Entity (strong entity) |
   | Double rectangle | Weak entity |
   | Oval | Attribute |
   | Underlined oval | Key attribute |
   | Oval made of ovals | Composite attribute |
   | Double oval | Multivalued attribute |
   | Dashed oval | Derived attribute |
   | Diamond | Relationship |
   | Double diamond | Identifying relationship (weak to strong) |
   | Line | Connects entities to relationships and attributes |
   | Double line | Total participation |

   Purpose
   - It lets designers plan the structure in an easy-to-understand way **before writing any SQL**, so mistakes are corrected on paper instead of in a live system. The finished diagram is then converted to a relational schema by a fixed set of mapping rules.

8. **Draw an entity diagram Student database management system from following statement: Student (data); Course (data); Report (data); Registration; Staff (data)** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 759 (ET: N/A)]*

   Answer: Five entity sets are given. The central idea is that `REGISTRATION` resolves the many-to-many link between `STUDENT` and `COURSE`, while `REPORT` links a student to the staff member who prepared it.

   ER diagram
   ```
      +--------------------+                         +--------------------+
      |      STUDENT       |                         |       COURSE       |
      +--------------------+                         +--------------------+
      | student_id    (PK) |                         | course_id     (PK) |
      | name               |                         | course_name        |
      | dept               |                         | credit             |
      +--------------------+                         +--------------------+
          |  1       | 1                                       | 1
          |          |        +-------------------------+      |
          |          +-------<|      REGISTRATION       |>-----+
          |              N    +-------------------------+   N
          |                   | student_id    (PK, FK)  |
          |                   | course_id     (PK, FK)  |
          |                   | reg_date                |
          |                   +-------------------------+
          | 1
          | receives
          | N
      +--------------------+                         +--------------------+
      |       REPORT       |                         |       STAFF        |
      +--------------------+ N                     1 +--------------------+
      | report_id     (PK) |>------------------------| staff_id      (PK) |
      | student_id    (FK) |        prepares         | name               |
      | staff_id      (FK) |                         | designation        |
      | grade              |                         +--------------------+
      | issue_date         |
      +--------------------+
   ```

   Reading the relationships

   | Relationship | Between | Cardinality | How it is implemented |
   |---|---|---|---|
   | registers for | STUDENT – COURSE | M : N | junction table `REGISTRATION` |
   | receives | STUDENT – REPORT | 1 : N | `student_id` FK in REPORT |
   | prepares | STAFF – REPORT | 1 : N | `staff_id` FK in REPORT |

   Converting to tables
   ```sql
   CREATE TABLE Registration (
       student_id VARCHAR(10),
       course_id  VARCHAR(10),
       reg_date   DATE,
       PRIMARY KEY (student_id, course_id),
       FOREIGN KEY (student_id) REFERENCES Student(student_id),
       FOREIGN KEY (course_id)  REFERENCES Course(course_id)
   );

   CREATE TABLE Report (
       report_id  VARCHAR(10) PRIMARY KEY,
       student_id VARCHAR(10),
       staff_id   VARCHAR(10),
       grade      VARCHAR(5),
       FOREIGN KEY (student_id) REFERENCES Student(student_id),
       FOREIGN KEY (staff_id)   REFERENCES Staff(staff_id)
   );
   ```

   Points to note
   - `REGISTRATION` needs a composite key because neither column alone is unique in it — one student registers for many courses, one course has many students. This follows the `M : N` mapping rule: a separate table keyed by both participating keys.
   - `reg_date` is a descriptive attribute of the registration relationship, so it belongs in the junction table, not in `STUDENT` or `COURSE`.

9. **(ক) Entity-Relationship (ER) Diagram কেন ব্যবহার করা হয়? একটি উদাহরণের মাধ্যমে ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 768 (ET: N/A)]*

   Answer: একটি `ER diagram` ব্যবহার করা হয় ডাটাবেজের গঠন — entity, attribute ও সম্পর্ক — **টেবিল তৈরি করার আগেই** ছবির মাধ্যমে পরিকল্পনা করার জন্য। এটি আঁকা হয় requirement সংগ্রহের পরে এবং indexing-এর মতো physical design-এর আগে।

   ![Table of ER diagram symbols: Rectangle represents entities, Ellipse represents attributes, Diamond represents relationships among entities, Line connects attributes to entities and entities to relationships](images/er-symbols.webp)

   *ER diagram-এর আদর্শ প্রতীকসমূহ। (Diagram: GeeksforGeeks, "Introduction of ER Model".)*

   কেন ব্যবহার করা হয়
   - **পুরো সিস্টেমের যৌক্তিক গঠন** এক নজরে বোঝা যায় — কোন entity থাকবে, কী attribute থাকবে, কারা কীভাবে সম্পর্কিত।
   - **Primary key, foreign key ও cardinality** বাস্তবায়নের আগেই নির্ধারণ করা যায়।
   - **ভুল আগেভাগে ধরা পড়ে** — কাগজে একটি রেখা বদলানো সহজ, চালু ডাটাবেজে টেবিল বদলানো ব্যয়বহুল ও ঝুঁকিপূর্ণ।
   - **যোগাযোগের মাধ্যম** — ডিজাইনার, ডেভেলপার ও ক্লায়েন্ট একই ছবি দেখে একমত হতে পারেন।
   - **Relational schema-তে রূপান্তর** নির্দিষ্ট নিয়ম মেনে সরাসরি করা যায়।
   - **Documentation** হিসেবে থেকে যায়।

   উদাহরণ — `STUDENT` "enrolls in" `COURSE`
   ```
      ( )roll    ( )name                     ( )course_id   ( )title
       underlined = key                       underlined = key
          \       /                               \         /
       +-----------+       /         \       +-----------+
       |  STUDENT  |------<   ENROLS   >-----|  COURSE   |
       +-----------+   M   \         /   N   +-----------+
                              \     /
                                \ /
                                 |
                            ( )enroll_date
                       (সম্পর্কের descriptive attribute)
   ```
   - ছবিটি এক নজরেই দেখায় এটি `M : N` সম্পর্ক।
   - তাই ডিজাইনার সাথে সাথেই বোঝেন একটি junction table দরকার:
   ```sql
   Student(roll PK, name)
   Course(course_id PK, title)
   Enrollment(roll FK, course_id FK, enroll_date, PRIMARY KEY(roll, course_id))
   ```
   - `enroll_date` কোথায় বসবে তাও ছবিটিই বলে দেয় — এটি সম্পর্কের attribute, তাই junction table-এ।

   Points to note
   - ER diagram না আঁকলে অনেক সময় `M : N` সম্পর্ক ভুলভাবে foreign key দিয়ে বানানোর চেষ্টা করা হয়, যা কখনোই কাজ করে না — ছবিটি এই ভুলটি শুরুতেই আটকে দেয়।

10. **(a) While converting E-R diagram into Tables, how is a Many-to-many relationship set between entities A and B is converted into database tables?** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 804 (ET: N/A)]*

    Answer: A many-to-many relationship **cannot** be stored as a foreign key on either side. The mapping rule is fixed:

    > **Create a separate table for the relationship.** Its primary key is the **combination of both participating keys**, and it cannot be merged into either entity's table.

    Why a foreign key does not work
    ```
       Suppose a Student takes many Courses, and a Course has many Students.

       Attempt 1 : put course_id inside Student
          roll | name  | course_id
          -----+-------+----------
           101 | Karim |  CSE101, CSE102   <- two values in one cell
                                              breaks 1NF. NOT ALLOWED.

       Attempt 2 : put roll inside Course
          course_id | title | roll
          ----------+-------+------
           CSE101   | DBMS  | 101, 102, 103  <- same problem

       Neither side can hold many values in one column,
       so a THIRD table is required.
    ```

    The conversion, step by step
    - Create a new table for the relationship, for example `A_B`.
    - Give it two foreign key columns, one referencing `A`'s primary key and one referencing `B`'s.
    - Make its primary key the **combination** of both, `(A_id, B_id)`.
    - Put any `descriptive attributes` of the relationship — a date, a grade, a quantity — in this junction table, not in A or B.

    ```
       +-----------+         +--------------------+         +----------+
       |     A     | 1     N |        A_B         | N     1 |    B     |
       +-----------+o-------<|  A_id  (PK, FK)    |>-------o+----------+
       | A_id (PK) |         |  B_id  (PK, FK)    |         | B_id (PK)|
       +-----------+         |  descriptive attrs |         +----------+
                             +--------------------+

       one M:N relationship  ->  becomes TWO 1:N relationships
    ```

    ```sql
    CREATE TABLE Enrollment (
        student_id  INT,
        course_id   INT,
        enroll_date DATE,
        PRIMARY KEY (student_id, course_id),
        FOREIGN KEY (student_id) REFERENCES Student(student_id),
        FOREIGN KEY (course_id)  REFERENCES Course(course_id)
    );
    ```
    ```
       Result:
       student_id | course_id | enroll_date
       -----------+-----------+------------
          101     |  CSE101   | 2024-01-10
          101     |  CSE102   | 2024-01-10     <- one student, many courses
          102     |  CSE101   | 2024-01-11     <- one course, many students
    ```

    Compare with the other cases
    ```
       1 : N  -> the "many" side keeps the key; the relationship table
                 MERGES into the many-side table as a foreign key
       M : N  -> a separate table is REQUIRED; it cannot merge
    ```

    Points to note
    - The composite key `(student_id, course_id)` also enforces a useful rule for free: the same student cannot be enrolled in the same course twice.
    - If that pair *can* legitimately repeat — a student retaking a course in a later semester — add `semester` to the key, or use a surrogate `enrollment_id`.

11. **Draw ER diagram for Titas Gas Transmission and Distribution Company limited. Relation between customer and meter. (full question টা পাওয়া যায়নি।)** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 824 (ET: BUET)]*

    Answer: The full question text was not printed, so the customer–meter relationship is modelled as a gas utility normally holds it.

    ER diagram
    ```
       +--------------------------+                 +--------------------------+
       |        CUSTOMER          |                 |          METER           |
       +--------------------------+ 1             1 +--------------------------+
       | customer_id         (PK) |o===============o| meter_id            (PK) |
       | name                     |      owns       | customer_id         (FK) |
       | address                  |                 | meter_type               |
       | connection_date          |                 | installation_date        |
       | customer_type            |                 | last_reading             |
       +--------------------------+                 +--------------------------+
          partial participation                      total participation
          (a new customer may not                    (a meter always belongs
           yet have a meter)                          to some customer)
    ```

    In Chen notation
    ```
       +----------+        /       \        +--------+
       | CUSTOMER |-------<   OWNS   >======| METER  |
       +----------+   1    \       /    1   +--------+

       ( )customer_id  ( )name            ( )meter_id  ( )model
        underlined = key                   underlined = key
    ```

    Why it is `1 : 1`, and where the foreign key goes
    - A residential gas customer typically has **exactly one** meter, and one meter serves exactly one connection.
    - The mapping rule for a `1 : 1` relationship where **one side has total participation**: use a single foreign key, placed **on the totally participating side**, because that column is then never `NULL`.
    - Here `METER`'s participation is total, so `customer_id` sits in `METER` and is `NOT NULL`. Putting `meter_id` in `CUSTOMER` would leave it `NULL` for every customer awaiting installation.
    - If **both** sides were partial, the standard mapping keeps two separate tables rather than merging them.

    ```sql
    CREATE TABLE Meter (
        meter_id      VARCHAR(15) PRIMARY KEY,
        customer_id   VARCHAR(15) UNIQUE NOT NULL,   -- UNIQUE enforces 1:1
        meter_type    VARCHAR(20),
        last_reading  DECIMAL(10,2),
        FOREIGN KEY (customer_id) REFERENCES Customer(customer_id)
    );
    ```

    If the rule were different
    ```
       Industrial customer with several connections:
          CUSTOMER ||-----< METER         1 : N
          -> customer_id stays as FK in METER, but drops the UNIQUE

       Reading history also needed:
          METER ||-----< READING          1 : N
          READING(reading_id PK, meter_id FK, reading_date, units)
    ```

    Points to note
    - The `UNIQUE` on the foreign key is what actually turns a `1 : N` design into a `1 : 1` design. Without it the database would happily allow two meters for one customer.

12. **Draw ER diagram from a story.** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 837 (ET: N/A)]*

    Answer: The specific story was not printed with the question, so a generic bank customer-account story is used. The **method** matters more than the particular story.

    How to turn a story into an ER diagram
    ```
       Step 1 : underline every NOUN           -> candidate ENTITIES
       Step 2 : underline every VERB           -> candidate RELATIONSHIPS
       Step 3 : the describing words           -> ATTRIBUTES
       Step 4 : look for "one / many / each"   -> CARDINALITY
       Step 5 : look for "must / always / every"-> TOTAL PARTICIPATION
       Step 6 : resolve every M:N with a junction entity
    ```

    The story
    > *"Each customer of the bank may open one or more accounts. Every account belongs to exactly one customer. Each account has many transactions over time."*
    ```
       nouns : customer, account, transaction      -> entities
       verbs : opens, has                          -> relationships
       "one or more"  -> 1 : N
       "exactly one"  -> total participation on the account side
    ```

    ER diagram
    ```
       +------------------------+
       |       CUSTOMER         |
       +------------------------+
       | customer_id       (PK) |
       | name                   |
       | nid                    |
       | address                |
       +------------------------+
                  | 1
                  | owns
                  | N
       +------------------------+
       |        ACCOUNT         |
       +------------------------+
       | account_no        (PK) |
       | customer_id       (FK) |
       | account_type           |
       | balance                |
       | open_date              |
       +------------------------+
                  | 1
                  | has
                  | N
       +------------------------+
       |      TRANSACTION       |
       +------------------------+
       | txn_id            (PK) |
       | account_no        (FK) |
       | txn_date               |
       | txn_type               |
       | amount                 |
       +------------------------+
    ```

    | Relationship | Cardinality | Implementation |
    |---|---|---|
    | CUSTOMER owns ACCOUNT | 1 : N | `customer_id` FK in ACCOUNT |
    | ACCOUNT has TRANSACTION | 1 : N | `account_no` FK in TRANSACTION |

    Points to note
    - If the story said *"an account may be jointly held by several customers"*, the first relationship becomes `M : N` and needs a junction table `Account_Holder(customer_id, account_no)`.
    - `balance` is arguably a `derived attribute` — it can be computed by summing the transactions, and a derived attribute is drawn with a dashed oval and normally not stored. Banks still store it for speed, keeping it correct inside the transaction logic.

13. **Draw E-R diagram of hospital management system. Hospital name "SKY Hospital Ltd.".** *[RAKUB Programmer (PO) 12.10.2021 compact it 853 (ET: N/A)]*

    Answer: A hospital management system for *SKY Hospital Ltd.* centres on the `APPOINTMENT` entity, which links a patient to a doctor on a particular date.

    ER diagram
    ```
       +------------------------+                 +------------------------+
       |        PATIENT         |                 |         DOCTOR         |
       +------------------------+                 +------------------------+
       | patient_id        (PK) |                 | doctor_id         (PK) |
       | name                   |                 | name                   |
       | dob                    |                 | specialty              |
       | gender                 |                 | phone                  |
       | phone                  |                 | department             |
       +------------------------+                 +------------------------+
                  | 1                                         | 1
                  | books                                     | attends
                  | N                                         | N
                  |     +-----------------------------+       |
                  +----<|         APPOINTMENT         |>------+
                        +-----------------------------+
                        | appt_id                (PK) |
                        | patient_id             (FK) |
                        | doctor_id              (FK) |
                        | appt_date                   |
                        | appt_time                   |
                        | status                      |
                        +-----------------------------+
                                     | 1
                                     | results in
                                     | 0..1
                        +-----------------------------+
                        |        PRESCRIPTION         |
                        +-----------------------------+
                        | prescription_id        (PK) |
                        | appt_id                (FK) |
                        | medicine                    |
                        | dosage                      |
                        | advice                      |
                        +-----------------------------+
    ```

    Reading the design

    | Relationship | Cardinality | Why |
    |---|---|---|
    | PATIENT books APPOINTMENT | 1 : N | one patient books many appointments over time |
    | DOCTOR attends APPOINTMENT | 1 : N | one doctor attends many appointments |
    | APPOINTMENT results in PRESCRIPTION | 1 : 0..1 | each visit produces at most one prescription |

    - `APPOINTMENT` is effectively the junction entity between `PATIENT` and `DOCTOR`, who are otherwise many-to-many. Giving it its own key `appt_id` instead of the composite `(patient_id, doctor_id)` is deliberate: the same patient can see the same doctor again on another date.
    - `PRESCRIPTION`'s participation is **partial** — a consultation may end without any medicine being prescribed.

    Entities a fuller system would add
    ```
       WARD(ward_id PK, ward_name, capacity)
       ADMISSION(admission_id PK, patient_id FK, ward_id FK, admit_date, discharge_date)
       BILL(bill_id PK, patient_id FK, amount, paid_status)
       STAFF(staff_id PK, name, role)
       TEST(test_id PK, appt_id FK, test_name, result)
    ```

    Points to note
    - `age` must **not** be stored as a column. It is a `derived attribute`, calculated from `dob` and drawn with a dashed oval in ER notation. Storing it would make the record wrong on the patient's next birthday.

14. **Draw E-R diagram of Banking Management system. Bank name "SKY Bank Ltd.".** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 857 (ET: N/A)]*

    Answer: A banking system for *SKY Bank Ltd.* centres on `ACCOUNT`, which belongs to one customer and is managed by one branch.

    ER diagram
    ```
       +------------------------+                 +------------------------+
       |        CUSTOMER        |                 |         BRANCH         |
       +------------------------+                 +------------------------+
       | customer_id       (PK) |                 | branch_id         (PK) |
       | name                   |                 | branch_name            |
       | nid                    |                 | address                |
       | address                |                 | city                   |
       | phone                  |                 +------------------------+
       +------------------------+                            | 1
                  | 1                                        | manages
                  | holds                                    | N
                  | N                                        |
       +------------------------+<---------------------------+
       |        ACCOUNT         |
       +------------------------+
       | account_no        (PK) |
       | customer_id       (FK) |
       | branch_id         (FK) |
       | account_type           |
       | balance                |
       | open_date              |
       +------------------------+
                  | 1
                  | has
                  | N
       +------------------------+                 +------------------------+
       |      TRANSACTION       |                 |          LOAN          |
       +------------------------+                 +------------------------+
       | txn_id            (PK) |                 | loan_id           (PK) |
       | account_no        (FK) |                 | customer_id       (FK) |
       | txn_date               |                 | branch_id         (FK) |
       | txn_type               |                 | amount                 |
       | amount                 |                 | interest_rate          |
       +------------------------+                 +------------------------+
    ```

    Reading the design

    | Relationship | Cardinality | Implementation |
    |---|---|---|
    | CUSTOMER holds ACCOUNT | 1 : N | `customer_id` FK in ACCOUNT |
    | BRANCH manages ACCOUNT | 1 : N | `branch_id` FK in ACCOUNT |
    | ACCOUNT has TRANSACTION | 1 : N | `account_no` FK in TRANSACTION |
    | CUSTOMER takes LOAN | 1 : N | `customer_id` FK in LOAN |

    - `ACCOUNT` carries **two** foreign keys because it sits on the "many" side of two different `1 : N` relationships. This follows the standard rule: for `1 : N`, the many side keeps the key.
    - `TRANSACTION`'s participation is **total** — a transaction cannot exist without an account, so `account_no` is `NOT NULL`.

    Converting to tables
    ```sql
    CREATE TABLE Account (
        account_no   VARCHAR(20) PRIMARY KEY,
        customer_id  VARCHAR(15) NOT NULL,
        branch_id    VARCHAR(10) NOT NULL,
        account_type VARCHAR(20),
        balance      DECIMAL(15,2) DEFAULT 0 CHECK (balance >= 0),
        FOREIGN KEY (customer_id) REFERENCES Customer(customer_id),
        FOREIGN KEY (branch_id)   REFERENCES Branch(branch_id)
    );
    ```

    Points to note
    - If the bank allows `joint accounts`, the CUSTOMER–ACCOUNT relationship becomes `M : N` and needs a junction table `Account_Holder(customer_id, account_no)`.
    - `balance` is strictly a derived value (the sum of all transactions), but every real bank stores it for speed and keeps it correct inside the transaction logic.

15. **Draw ER diagram for details of gas company data described. Bakharbad gas distribution Company has two types of customers i.e General and Industrial. General customer has customer ID, name, DOB, age (calculated from DOB). Industrial customer has all attributes of general customer with TAX number additionally. Meter has model and producer name. Every customer has one meter.** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 compact it 877 (ET: BUET)]*

    Answer: This is a classic case for `EER` (Enhanced ER) **specialisation / generalisation**, since `Industrial Customer` is a specialised sub-type of `Customer` carrying one extra attribute.

    ER diagram
    ```
       +--------------------------------+                +-----------------------+
       |           CUSTOMER             |                |        METER          |
       +--------------------------------+ 1            1 +-----------------------+
       | customer_id               (PK) |o==============o| meter_id         (PK) |
       | name                           |      has       | customer_id      (FK) |
       | dob                            |                | model                 |
       | ( age ) ...derived from dob    |                | producer_name         |
       +--------------------------------+                +-----------------------+
                       |
                      / \   ISA   (disjoint, total)
                     /___\
                       |
          +------------+------------+
          |                         |
   +--------------------+   +-----------------------------+
   |  GENERAL CUSTOMER  |   |    INDUSTRIAL CUSTOMER      |
   +--------------------+   +-----------------------------+
   | customer_id (PK,FK)|   | customer_id        (PK, FK) |
   | (no extra attrs)   |   | tax_number                  |
   +--------------------+   +-----------------------------+
    ```

    Reading the design
    - The `ISA` triangle means *"an Industrial Customer **is a** Customer"*. The sub-type inherits every attribute of the super-type and adds its own.
    - `customer_id` in `INDUSTRIAL_CUSTOMER` is both the primary key **and** a foreign key to `CUSTOMER` — that is what links the two halves of one real person.
    - `age` is a `derived attribute`, calculated from `dob`. In ER notation it is drawn with a **dashed oval**, and it is **not stored** as a column. Storing it would make the record wrong on the customer's next birthday.
    - `CUSTOMER` to `METER` is `1 : 1`, because the question says every customer has one meter. `METER`'s participation is total, so the foreign key goes there.

    Three ways to implement specialisation
    ```
       Option 1 - separate sub-type tables (shown above, usually best)
          Customer(customer_id PK, name, dob)
          Industrial_Customer(customer_id PK FK, tax_number)

       Option 2 - one big table with a type flag
          Customer(customer_id PK, name, dob, customer_type, tax_number)
          -> tax_number is NULL for every general customer

       Option 3 - two completely separate tables, no super-type
          -> duplicates name and dob; the meter FK becomes awkward
    ```

    ```sql
    CREATE TABLE Customer (
        customer_id VARCHAR(15) PRIMARY KEY,
        name        VARCHAR(60),
        dob         DATE
    );

    CREATE TABLE Industrial_Customer (
        customer_id VARCHAR(15) PRIMARY KEY,
        tax_number  VARCHAR(20) NOT NULL,
        FOREIGN KEY (customer_id) REFERENCES Customer(customer_id)
    );

    CREATE TABLE Meter (
        meter_id      VARCHAR(15) PRIMARY KEY,
        customer_id   VARCHAR(15) UNIQUE NOT NULL,   -- UNIQUE makes it 1:1
        model         VARCHAR(40),
        producer_name VARCHAR(40),
        FOREIGN KEY (customer_id) REFERENCES Customer(customer_id)
    );
    ```

    Points to note
    - To compute age when it is needed: `SELECT TIMESTAMPDIFF(YEAR, dob, CURDATE()) AS age FROM Customer;`
    - The constraint is `disjoint` (a customer is general **or** industrial, never both) and `total` (every customer is one of the two).

16. **Draw the ER diagram where their relation named TEAM, PLAYER, MATCH** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 880 (ET: BUET)]*

    Answer: Three entity sets are given. `TEAM` to `PLAYER` is a straightforward `1 : N`, but `TEAM` to `MATCH` needs care — a match is played by **two** teams, not one.

    ER diagram
    ```
       +-----------------------+
       |         TEAM          |
       +-----------------------+
       | team_id          (PK) |
       | team_name             |
       | coach                 |
       | city                  |
       +-----------------------+
            | 1                    | 1
            | has                  | plays in
            | N                    | N
       +-----------------------+   |   +-------------------------+
       |        PLAYER         |   |   |         MATCH           |
       +-----------------------+   |   +-------------------------+
       | player_id        (PK) |   |   | match_id           (PK) |
       | team_id          (FK) |   |   | match_date              |
       | player_name           |   |   | venue                   |
       | player_position       |   |   | result                  |
       +-----------------------+   |   +-------------------------+
                                   |                | 1
                                   |                |
                                   |   +-------------------------+
                                   +--<|       MATCH_TEAM        |
                                    N  +-------------------------+
                                       | match_id      (PK, FK)  |
                                       | team_id       (PK, FK)  |
                                       | is_home                 |
                                       | score                   |
                                       +-------------------------+
    ```

    Why `MATCH_TEAM` is the better design
    ```
       Simple approach : MATCH(match_id, team1_id FK, team2_id FK, date)
          - works, but "find all matches of team X" becomes awkward:
            WHERE team1_id = X OR team2_id = X
          - and it cannot store each team's own score cleanly

       Junction approach : MATCH_TEAM(match_id, team_id, is_home, score)
          - "find all matches of team X" is a simple WHERE team_id = X
          - each team's score sits on its own row
          - follows the standard M:N mapping rule
    ```

    | Relationship | Cardinality | Implementation |
    |---|---|---|
    | TEAM has PLAYER | 1 : N | `team_id` FK in PLAYER (many side keeps the key) |
    | TEAM plays MATCH | M : N | separate junction table `MATCH_TEAM` |

    ```sql
    CREATE TABLE Player (
        player_id       VARCHAR(10) PRIMARY KEY,
        team_id         VARCHAR(10),
        player_name     VARCHAR(60),
        player_position VARCHAR(30),
        FOREIGN KEY (team_id) REFERENCES Team(team_id)
    );

    CREATE TABLE Match_Team (
        match_id VARCHAR(10),
        team_id  VARCHAR(10),
        is_home  BOOLEAN,
        score    INT,
        PRIMARY KEY (match_id, team_id),
        FOREIGN KEY (match_id) REFERENCES `Match`(match_id),
        FOREIGN KEY (team_id)  REFERENCES Team(team_id)
    );
    ```

    Points to note
    - If the exam expects the simpler form, `MATCH(match_id, team1_id, team2_id, date, result)` is acceptable — but mention the junction alternative and why it is cleaner. That is usually what earns the extra mark.

17. **Railway Service system ER diagram.** *[Sonali Bank Ltd. Officer IT 2021 compact it 910 (ET: N/A)]*

    Answer: A railway reservation system has four entity sets. The key points are that `TICKET` links a passenger to a train, and `SCHEDULE` is a junction entity between `TRAIN` and `STATION`.

    ER diagram
    ```
       +------------------------+                  +------------------------+
       |       PASSENGER        |                  |         TRAIN          |
       +------------------------+                  +------------------------+
       | passenger_id      (PK) |                  | train_id          (PK) |
       | name                   |                  | train_name             |
       | nid                    |                  | train_type             |
       | phone                  |                  | total_seats            |
       +------------------------+                  +------------------------+
                  | 1                                  | 1            | 1
                  | books                              | is booked    | has
                  | N                                  | N            | N
       +------------------------+                      |              |
       |        TICKET          |<---------------------+              |
       +------------------------+                                     |
       | ticket_id         (PK) |                                     |
       | passenger_id      (FK) |                                     |
       | train_id          (FK) |                                     |
       | travel_date            |          +--------------------------+
       | seat_no                |          |
       | fare                   |   +------------------------------+
       +------------------------+   |          SCHEDULE            |
                                    +------------------------------+
       +------------------------+   | train_id          (PK, FK)   |
       |        STATION         |   | station_id        (PK, FK)   |
       +------------------------+ 1 | arrival_time                 |
       | station_id        (PK) |o-<| departure_time               |
       | station_name           | N | stop_number                  |
       | location               |   +------------------------------+
       +------------------------+       stops at
    ```

    Reading the design

    | Relationship | Cardinality | Implementation |
    |---|---|---|
    | PASSENGER books TICKET | 1 : N | `passenger_id` FK in TICKET |
    | TRAIN is booked for TICKET | 1 : N | `train_id` FK in TICKET |
    | TRAIN stops at STATION | M : N | junction table `SCHEDULE` |

    - `SCHEDULE` is `M : N` because one train stops at many stations and one station is served by many trains. Its descriptive attributes — `arrival_time`, `departure_time`, `stop_number` — describe *this train at this station*, so they can live nowhere else.
    - `stop_number` records the order of stops along the route, which is what lets the system decide whether a journey from station A to station B is valid on that train.

    ```sql
    CREATE TABLE Schedule (
        train_id       VARCHAR(10),
        station_id     VARCHAR(10),
        arrival_time   TIME,
        departure_time TIME,
        stop_number    INT,
        PRIMARY KEY (train_id, station_id),
        FOREIGN KEY (train_id)   REFERENCES Train(train_id),
        FOREIGN KEY (station_id) REFERENCES Station(station_id)
    );
    ```

    Points to note
    - A fuller system adds `COACH`, `SEAT`, `PAYMENT` and a `ROUTE` entity, and stores `from_station` and `to_station` on `TICKET` so a passenger can book part of a route.

18. **(i) Draw ER diagram: Given a scenario about football Game (Game_no, game_time, game_name), Team (team-id, coach_id, team-name), Referee (Referee-id, Referee-name) Player (player-id, palyername, player-position), Stadium information (stadium-id, stadium-name, stadium-loc) Match (match_id, match_date, match_result). (ii) Convert the ER diagram to relations (Table)** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 compact it 928-929 (ET: CTI)], [Janata Bank Assistant System Administrator 2021 compact it 939 (ET: N/A)]*

    Answer: **(i) ER diagram**

    Six entity sets are given. `MATCH` is the centre of the design: it is played between two teams, officiated by a referee and hosted in a stadium.
    ```
       +----------------------+          +----------------------+
       |        TEAM          |          |       REFEREE        |
       +----------------------+          +----------------------+
       | team_id         (PK) |          | referee_id      (PK) |
       | coach_id             |          | referee_name         |
       | team_name            |          +----------------------+
       +----------------------+                     | 1
             | 1        | 1                         | officiates
             | has      | plays                     | N
             | N        | N                         |
       +----------------------+          +-------------------------------+
       |       PLAYER         |          |            MATCH              |
       +----------------------+          +-------------------------------+
       | player_id       (PK) |          | match_id                 (PK) |
       | team_id         (FK) |          | team1_id                 (FK) |
       | player_name          |          | team2_id                 (FK) |
       | player_position      |          | referee_id               (FK) |
       +----------------------+          | stadium_id               (FK) |
                                         | match_date                    |
       +----------------------+          | match_result                  |
       |       STADIUM        | 1        +-------------------------------+
       +----------------------+o------------------^  N
       | stadium_id      (PK) |      hosts
       | stadium_name         |
       | stadium_loc          |          +----------------------+
       +----------------------+          |        GAME          |
                                         +----------------------+
                                         | game_no         (PK) |
                                         | game_time            |
                                         | game_name            |
                                         +----------------------+
    ```

    **(ii) Converting the ER diagram to relations (tables)**

    The mapping rules are fixed and mechanical:
    ```
       Rule 1 : every strong ENTITY -> its own table, keyed by its primary key
       Rule 2 : every 1:N relation  -> the MANY side keeps the key; the
                                       relationship merges in as a foreign key
       Rule 3 : every M:N relation  -> a SEPARATE table, keyed by both keys
       Rule 4 : a weak entity       -> table keyed by owner's key + partial key
       Rule 5 : derived attribute   -> not stored at all
    ```

    Applying them:
    - `Game(game_no PK, game_time, game_name)`
    - `Team(team_id PK, coach_id, team_name)`
    - `Player(player_id PK, team_id FK, player_name, player_position)`
    - `Referee(referee_id PK, referee_name)`
    - `Stadium(stadium_id PK, stadium_name, stadium_loc)`
    - `Match(match_id PK, team1_id FK, team2_id FK, referee_id FK, stadium_id FK, match_date, match_result)`

    ```sql
    CREATE TABLE `Match` (
        match_id     VARCHAR(10) PRIMARY KEY,
        team1_id     VARCHAR(10) NOT NULL,
        team2_id     VARCHAR(10) NOT NULL,
        referee_id   VARCHAR(10),
        stadium_id   VARCHAR(10),
        match_date   DATE,
        match_result VARCHAR(40),
        FOREIGN KEY (team1_id)   REFERENCES Team(team_id),
        FOREIGN KEY (team2_id)   REFERENCES Team(team_id),
        FOREIGN KEY (referee_id) REFERENCES Referee(referee_id),
        FOREIGN KEY (stadium_id) REFERENCES Stadium(stadium_id),
        CHECK (team1_id <> team2_id)
    );
    ```
    Every entity became its own table with its primary key, and every `1 : N` relationship became a foreign key on the "many" side — exactly as the rules require.

    Points to note
    - `team1_id` and `team2_id` are two foreign keys pointing at the **same** table. That is allowed and common, but each needs its own constraint, and a `CHECK` should stop a team playing itself.
    - A cleaner alternative is the junction table `Match_Team(match_id, team_id, is_home, score)`, which makes "all matches of team X" a simple query instead of `WHERE team1_id = X OR team2_id = X`.

19. **Draw ER diagram (Self test)** *[Combined 4 Banks Assistant Programmer 2020 compact it 1009 (ET: DU)]*

    Answer: The specific scenario was not printed with the question, so a generic library ER diagram is shown as the standard self-test example, together with the method for drawing any ER diagram from a description.

    The method
    ```
       Step 1 : list the NOUNS           -> entity sets
       Step 2 : list the VERBS           -> relationships
       Step 3 : describing words         -> attributes
       Step 4 : "one / many / each"      -> cardinality
       Step 5 : "must / always / every"  -> total participation
       Step 6 : resolve every M:N        -> a junction entity
    ```

    ER diagram — a library loan system
    ```
       +------------------------+                 +------------------------+
       |        MEMBER          |                 |          BOOK          |
       +------------------------+                 +------------------------+
       | member_id         (PK) |                 | book_id           (PK) |
       | name                   |                 | title                  |
       | address                |                 | author                 |
       | join_date              |                 | isbn                   |
       +------------------------+                 +------------------------+
                  | 1                                         | 1
                  | makes                                     | is borrowed in
                  | N                                         | N
                  |      +-----------------------------+      |
                  +-----<|           LOAN              |>-----+
                         +-----------------------------+
                         | loan_id                (PK) |
                         | member_id              (FK) |
                         | book_id                (FK) |
                         | issue_date                  |
                         | due_date                    |
                         | return_date                 |
                         +-----------------------------+
    ```

    Reading the design
    - `MEMBER` and `BOOK` are many-to-many (a member borrows many books over time, a book is borrowed by many members), and `LOAN` is the junction entity resolving it.
    - `LOAN` is given its own key `loan_id` rather than the composite `(member_id, book_id)`, because the **same** member can borrow the **same** book again later. A composite key would block the second loan.
    - `issue_date`, `due_date` and `return_date` are descriptive attributes of the loan relationship, so they belong here and nowhere else.
    - `return_date` stays `NULL` while the book is still out — which makes finding overdue books easy:
    ```sql
    SELECT m.name, b.title, l.due_date
    FROM Loan l
    JOIN Member m ON l.member_id = m.member_id
    JOIN Book   b ON l.book_id   = b.book_id
    WHERE l.return_date IS NULL AND l.due_date < CURDATE();
    ```

    Points to note
    - A real library adds a `COPY` entity between `BOOK` and `LOAN`, because the library owns several physical copies of one title and must know *which* copy went out.

20. **E-R Diagram কী? উদাহরণসহ লিখুন?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1019-1020 (ET: N/A)]*

    Answer: একটি `E-R (Entity-Relationship) diagram` হলো ER model-এর চিত্ররূপ — এটি ডাটাবেজের **যৌক্তিক গঠন** দেখায়: কোন entity আছে, তাদের কী কী attribute আছে, এবং তারা একে অপরের সাথে কীভাবে সম্পর্কিত। Requirement সংগ্রহের পর এবং physical design-এর আগে এটি আঁকা হয়।

    ![Table of ER diagram symbols: Rectangle represents entities, Ellipse represents attributes, Diamond represents relationships among entities, Line connects attributes to entities and entities to relationships](images/er-symbols.webp)

    *ER diagram-এর আদর্শ প্রতীকসমূহ। (Diagram: GeeksforGeeks, "Introduction of ER Model".)*

    প্রতীকসমূহ

    | প্রতীক | অর্থ |
    |---|---|
    | আয়তক্ষেত্র | Entity (strong entity) |
    | দ্বৈত আয়তক্ষেত্র | Weak entity |
    | উপবৃত্ত | Attribute |
    | নিচে দাগ দেওয়া উপবৃত্ত | Key attribute |
    | উপবৃত্তের ভেতরে উপবৃত্ত | Composite attribute |
    | দ্বৈত উপবৃত্ত | Multivalued attribute |
    | ডটেড উপবৃত্ত | Derived attribute |
    | হীরক (Diamond) | Relationship |
    | দ্বৈত হীরক | Identifying relationship (weak entity-র সাথে) |
    | রেখা | entity, attribute ও relationship যুক্ত করে |
    | দ্বৈত রেখা | Total participation |

    উদাহরণ — `STUDENT` ও `COURSE`
    ```
       ( )student_id   ( )name              ( )course_id   ( )course_name
        underlined = key                     underlined = key
            \           /                        \          /
         +-----------+       /         \      +-----------+
         |  STUDENT  |------<  ENROLS   >-----|  COURSE   |
         +-----------+   M   \         /   N  +-----------+
                                \     /
                                  \ /
                                   |
                             ( )enroll_date
    ```

    একই জিনিস junction entity সহ, crow's-foot notation-এ
    ```
       +--------------------+                        +--------------------+
       |      STUDENT       |                        |       COURSE       |
       +--------------------+                        +--------------------+
       | student_id    (PK) |                        | course_id     (PK) |
       | name               |                        | course_name        |
       +--------------------+                        +--------------------+
                 | 1                                           1 |
                 |        +--------------------------+           |
                 +-------<|       ENROLLMENT         |>----------+
                      N   +--------------------------+   N
                          | student_id     (PK, FK)  |
                          | course_id      (PK, FK)  |
                          | enroll_date              |
                          +--------------------------+
    ```
    - ছবিটি এক নজরেই দেখায় এটি `M : N` সম্পর্ক, যা `ENROLLMENT` junction entity দিয়ে সমাধান করা হয়েছে।

    Points to note
    - ER diagram থেকে টেবিলে রূপান্তরের নিয়ম: প্রতিটি entity → একটি টেবিল; `1:N` সম্পর্ক → "many" পাশে foreign key; `M:N` সম্পর্ক → নতুন junction টেবিল, যার key দুটি key মিলে।

21. **Draw an ER diagram of a Library Management System.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1036-1037 (ET: BUET)]*

    Answer: A library management system needs four entity sets. The important design decision is separating `BOOK` (the title) from `COPY` (the physical object on the shelf).

    ER diagram
    ```
       +------------------------+                 +------------------------+
       |        MEMBER          |                 |          BOOK          |
       +------------------------+                 +------------------------+
       | member_id         (PK) |                 | book_id           (PK) |
       | name                   |                 | title                  |
       | address                |                 | author                 |
       | phone                  |                 | isbn                   |
       | join_date              |                 | publisher              |
       +------------------------+                 +------------------------+
                  | 1                                         | 1
                  | makes                                     | has
                  | N                                         | N
                  |                                +------------------------+
                  |                                |         COPY           |
                  |                                +------------------------+
                  |                                | copy_id           (PK) |
                  |                                | book_id           (FK) |
                  |                                | status                 |
                  |                                | shelf_no               |
                  |                                +------------------------+
                  |                                           | 1
                  |     +-----------------------------+       |
                  +----<|            LOAN             |>------+
                     N  +-----------------------------+   N
                        | loan_id                (PK) |
                        | member_id              (FK) |
                        | copy_id                (FK) |
                        | issue_date                  |
                        | due_date                    |
                        | return_date                 |
                        | fine                        |
                        +-----------------------------+
    ```

    Why `LOAN` references `COPY`, not `BOOK`
    ```
       BOOK  B-01  "Data Structures"
          COPY C-101  available
          COPY C-102  issued to member 55
          COPY C-103  available

       A member borrows a PARTICULAR physical copy. If LOAN pointed at
       BOOK, the library could not tell which copy is out, could not
       count how many remain, and could not trace a damaged copy.
    ```

    | Relationship | Cardinality | Implementation |
    |---|---|---|
    | BOOK has COPY | 1 : N | `book_id` FK in COPY |
    | MEMBER makes LOAN | 1 : N | `member_id` FK in LOAN |
    | COPY is borrowed in LOAN | 1 : N | `copy_id` FK in LOAN |

    A useful query the design supports
    ```sql
    -- how many copies of each title are on the shelf right now
    SELECT b.title, COUNT(*) AS available
    FROM Copy c JOIN Book b ON c.book_id = b.book_id
    WHERE c.status = 'available'
    GROUP BY b.book_id, b.title;
    ```

    Points to note
    - `COPY`'s participation is **total** — a copy cannot exist without a book title.
    - `return_date` stays `NULL` while a book is out, which makes overdue detection simple: `WHERE return_date IS NULL AND due_date < CURDATE()`.
    - A fuller system adds `RESERVATION`, `FINE`, `STAFF` and a `CATEGORY` entity.

22. **(ক) Database এর ক্ষেত্রে E-R Diagram বলতে কী বোঝায়? একটি উদাহরণের মাধ্যমে ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1094 (ET: N/A)]*

    Answer: ডাটাবেজ ডিজাইনে একটি `E-R Diagram` হলো সেই ধারণাগত নকশা যা দেখায় — কোন কোন entity থাকবে, প্রতিটি entity কী কী attribute ধারণ করবে, এবং entity গুলো একে অপরের সাথে কীভাবে সম্পর্কিত — এবং এসবই প্রকৃত টেবিল তৈরি করার **আগে**।

    ![Table of ER diagram symbols: Rectangle represents entities, Ellipse represents attributes, Diamond represents relationships among entities, Line connects attributes to entities and entities to relationships](images/er-symbols.webp)

    *ER diagram-এর প্রতীকসমূহ। (Diagram: GeeksforGeeks, "Introduction of ER Model".)*

    তিনটি মূল উপাদান
    - `Entity` — বাস্তব কোনো বস্তু বা ধারণা যার তথ্য রাখা হবে (DOCTOR, PATIENT)। আয়তক্ষেত্র দিয়ে আঁকা হয়, এবং relational database-এ এটি একটি **table** হয়ে যায়।
    - `Attribute` — entity-র বৈশিষ্ট্য (Doctor_ID, Name, Specialty)। উপবৃত্ত দিয়ে আঁকা; key attribute-এর নিচে দাগ দেওয়া হয়, derived attribute ডটেড উপবৃত্তে।
    - `Relationship` — entity গুলোর মধ্যকার সংযোগ (একজন DOCTOR একজন PATIENT-কে "treats")। হীরক দিয়ে আঁকা হয়।

    উদাহরণ — `DOCTOR` "treats" `PATIENT`
    ```
       ( )Doctor_ID  ( )Name                 ( )Patient_ID  ( )Name
        underlined = key                      underlined = key
            \          /                          \          /
         +----------+       /        \       +-----------+
         |  DOCTOR  |------<  TREATS   >-----|  PATIENT  |
         +----------+   1   \        /   N   +-----------+
                               \    /
                                 \/
                                  |
                           ( )treatment_date
    ```

    একই জিনিস crow's-foot notation-এ
    ```
       +------------------------+                 +------------------------+
       |        DOCTOR          |                 |        PATIENT         |
       +------------------------+ 1             N +------------------------+
       | Doctor_ID         (PK) |o---------------<| Patient_ID        (PK) |
       | Name                   |      treats     | Name                   |
       | Specialty              |                 | Doctor_ID         (FK) |
       +------------------------+                 | DOB                    |
                                                  +------------------------+
    ```
    - Cardinality `1 : N` — একজন ডাক্তার অনেক রোগী দেখেন, কিন্তু এখানে প্রতিটি রোগীর একজন নির্ধারিত ডাক্তার আছে।
    - মানচিত্রায়নের নিয়ম অনুযায়ী `1:N`-এ **"many" পাশ key রাখে**, তাই `Doctor_ID` foreign key হিসেবে `PATIENT` টেবিলে বসে।

    ```sql
    CREATE TABLE Patient (
        Patient_ID VARCHAR(10) PRIMARY KEY,
        Name       VARCHAR(60),
        DOB        DATE,
        Doctor_ID  VARCHAR(10),
        FOREIGN KEY (Doctor_ID) REFERENCES Doctor(Doctor_ID)
    );
    ```

    Points to note
    - বাস্তবে একজন রোগী অনেক ডাক্তার দেখান, তাই সম্পর্কটি `M : N` হয়ে যায় এবং তখন `APPOINTMENT(doctor_id, patient_id, date)` নামে একটি junction table লাগে।

23. **Explain E-R diagram with example?** *[BINA Assistant Programmer 2019 compact it 1155 (ET: IBA)]*

    Answer: An `E-R diagram` is the graphical form of the ER model. It shows a database's **entities, attributes and relationships**, so the logical structure can be understood and checked **before** any table is created. It is the bridge between the client's description in words and the actual `CREATE TABLE` statements.

    The three building blocks
    - `Entity` — a real-world object or concept that data is stored about, drawn as a **rectangle**. Entities become tables.
    - `Attribute` — a property of that entity, drawn as an **oval**. A key attribute is **underlined**, a derived one is **dashed**, a multivalued one is a **double oval**.
    - `Relationship` — an association between entities, drawn as a **diamond**.

    Example — a simple order system
    ```
       +------------------------+                 +------------------------+
       |       CUSTOMER         |                 |         ORDER          |
       +------------------------+ 1             N +------------------------+
       | customer_id       (PK) |o---------------<| order_id          (PK) |
       | name                   |      places     | customer_id       (FK) |
       | address                |                 | order_date             |
       | phone                  |                 | total_amount           |
       +------------------------+                 +------------------------+
          exactly one                               zero or many
    ```

    Reading the crow's-foot notation
    ```
       ||   exactly one        o|   zero or one
       }|   one or many        o{   zero or many

       ||--o{  means  "exactly one" on the left,
                      "zero or many" on the right
    ```
    So one `CUSTOMER` can place many `ORDER`s, and every order belongs to exactly one customer.

    Converting it to tables
    ```sql
    CREATE TABLE Customer (
        customer_id VARCHAR(10) PRIMARY KEY,
        name        VARCHAR(60),
        address     VARCHAR(100)
    );

    CREATE TABLE `Order` (
        order_id     VARCHAR(10) PRIMARY KEY,
        customer_id  VARCHAR(10) NOT NULL,
        order_date   DATE,
        total_amount DECIMAL(10,2),
        FOREIGN KEY (customer_id) REFERENCES Customer(customer_id)
    );
    ```
    `customer_id` becomes a foreign key **inside ORDER**, following the `1 : N` rule that the many side keeps the key.

    Points to note
    - The three mapping rules worth memorising: every entity becomes a table; every `1 : N` relationship becomes a foreign key on the many side; every `M : N` relationship becomes a new junction table keyed by both keys.

24. **Daraz is proud of having up-to-date information on the processing and current location of each shipped item. Daraz relies on a company-wide information system. Shipped items are the heart of the Daraz product tracking information system. Shipped items can be characterized by item number, weight, dimensions, insurance amount, destination and final delivery date. Shipped items are received into the Daraz system at a single retail center. Retail center are characterized by their type, ID and address. Shipped items make their way to their destination via one or more standard Daraz transportation events (flights, truck deliveries). These transportation events are characterized by a schedule number, a type (e.g. flight, truck), and a delivery route. Please create an entity relationship diagram that captures this information about the Daraz system. Be certain to indicate identifiers and cardinality constraints.** *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 compact it 1166 (ET: N/A)]*

    Answer: Reading the description, three entity sets appear: `RETAIL_CENTER`, `SHIPPED_ITEM` and `TRANSPORT_EVENT`.

    ER diagram
    ```
       +-------------------------------+
       |        RETAIL_CENTER          |
       +-------------------------------+
       | center_id                (PK) |
       | type                          |
       | address                       |
       +-------------------------------+
                     | 1
                     | receives
                     | N
       +-------------------------------+
       |         SHIPPED_ITEM          |
       +-------------------------------+
       | item_number              (PK) |
       | center_id                (FK) |
       | weight                        |
       | dimensions                    |
       | insurance_amount              |
       | destination                   |
       | final_delivery_date           |
       +-------------------------------+
                     | 1
                     |            +---------------------------------+
                     +-----------<|         ITEM_TRANSPORT          |
                              N   +---------------------------------+
                                  | item_number         (PK, FK)    |
                                  | schedule_number     (PK, FK)    |
                                  | sequence_no                     |
                                  | loaded_time                     |
                                  +---------------------------------+
                                                 | N
                                                 |
                                                 | 1
       +---------------------------------------------------+
       |                TRANSPORT_EVENT                    |
       +---------------------------------------------------+
       | schedule_number                              (PK) |
       | type           (flight / truck)                   |
       | delivery_route                                    |
       +---------------------------------------------------+
    ```

    Identifiers (primary keys)

    | Entity | Identifier |
    |---|---|
    | RETAIL_CENTER | `center_id` |
    | SHIPPED_ITEM | `item_number` |
    | TRANSPORT_EVENT | `schedule_number` |
    | ITEM_TRANSPORT (junction) | `(item_number, schedule_number)` |

    Cardinality and participation constraints
    - `RETAIL_CENTER` to `SHIPPED_ITEM` is **1 : N** — the text says items "are received into the system at a **single** retail center", so each item has exactly one center, while a center receives many items. `SHIPPED_ITEM`'s participation is **total**; `RETAIL_CENTER`'s is partial (a new center may hold no items yet).
    - `SHIPPED_ITEM` to `TRANSPORT_EVENT` is **M : N** — an item travels "via **one or more**" transport events, and one flight or truck carries many items. `SHIPPED_ITEM`'s participation is **total** (one or more, never zero); `TRANSPORT_EVENT`'s is partial (a scheduled flight may be carrying nothing yet).
    - Because it is `M : N`, the mapping rule requires a **separate table** keyed by both participating keys — `ITEM_TRANSPORT`.

    ```sql
    CREATE TABLE Item_Transport (
        item_number     VARCHAR(20),
        schedule_number VARCHAR(20),
        sequence_no     INT,                 -- which leg of the journey
        PRIMARY KEY (item_number, schedule_number),
        FOREIGN KEY (item_number)     REFERENCES Shipped_Item(item_number),
        FOREIGN KEY (schedule_number) REFERENCES Transport_Event(schedule_number)
    );
    ```

    Points to note
    - `sequence_no` is what makes the tracking feature work — it records the **order** of the legs, so the system can report "item is on leg 2 of 3, currently on flight BG-147".
    - The phrase "one or more" in a requirement always signals **total participation**; "a single" or "exactly one" signals the `1` side of a `1 : N`.

25. **Design ER diagram for Online MCQ examination portal. Your design must contain separate entities for student, examination, question, solution and submission. Ensure that normalization is ful-fill in your design and identify the primary and foreign key.** *[Combined 3 Banks Assistant Programmer 2018 compact it 1196-1197 (ET: N/A)]*

    Answer: Five entity sets are required, as the question specifies. The design keeps each fact in exactly one place so that 2NF and 3NF hold.

    ER diagram
    ```
       +------------------------+                 +------------------------+
       |       STUDENT          |                 |      EXAMINATION       |
       +------------------------+                 +------------------------+
       | student_id        (PK) |                 | exam_id           (PK) |
       | name                   |                 | exam_name              |
       | email                  |                 | exam_date              |
       +------------------------+                 | duration               |
                  | 1                             +------------------------+
                  | makes                            | 1            | 1
                  | N                                | has          | contains
                  |                                  | N            | N
       +-----------------------------+               |     +------------------------+
       |         SUBMISSION          |<--------------+     |       QUESTION         |
       +-----------------------------+                     +------------------------+
       | submission_id          (PK) |                     | question_id       (PK) |
       | student_id             (FK) |                     | exam_id           (FK) |
       | exam_id                (FK) |                     | question_text          |
       | question_id            (FK) |                     | marks                  |
       | selected_option             |                     +------------------------+
       | submit_time                 |                                | 1
       +-----------------------------+                                | has
                                                                      | 1
                                                        +------------------------+
                                                        |        SOLUTION        |
                                                        +------------------------+
                                                        | question_id    (PK,FK) |
                                                        | correct_option         |
                                                        | explanation            |
                                                        +------------------------+
    ```

    Primary and foreign keys

    | Entity | Primary key | Foreign keys |
    |---|---|---|
    | STUDENT | `student_id` | — |
    | EXAMINATION | `exam_id` | — |
    | QUESTION | `question_id` | `exam_id` → EXAMINATION |
    | SOLUTION | `question_id` | `question_id` → QUESTION |
    | SUBMISSION | `submission_id` | `student_id`, `exam_id`, `question_id` |

    How normalization is satisfied
    - **1NF** — every column holds a single atomic value; no repeating groups such as `option1, option2, option3` crammed into one cell.
    - **2NF** — no partial dependency. `SUBMISSION` uses a single-column key `submission_id`, so every non-key attribute depends on the whole key.
    - **3NF** — no transitive dependency. `correct_option` depends on `question_id` alone, so it lives in `SOLUTION` and is **never repeated inside every SUBMISSION row**. Likewise `exam_name` lives only in `EXAMINATION`.

    Why `SOLUTION` is a separate entity
    ```
       If correct_option were stored inside SUBMISSION:
          - it would repeat on every student's row for that question
          - correcting a wrong answer key would mean updating thousands
            of rows, and missing one creates inconsistency
          - the answer key would be readable by anyone who can read a
            student's own submission

       Keeping it in SOLUTION (1:1 with QUESTION) stores it ONCE.
    ```
    Note that `SOLUTION`'s participation is total, and it uses `question_id` as both primary and foreign key — the standard mapping for a `1 : 1` relationship where one side is totally participating.

    Scoring query the design supports
    ```sql
    SELECT s.student_id, COUNT(*) AS correct_answers
    FROM Submission s
    JOIN Solution sol ON s.question_id = sol.question_id
    WHERE s.selected_option = sol.correct_option
      AND s.exam_id = 'EX-01'
    GROUP BY s.student_id;
    ```

    Points to note
    - A fuller design adds an `OPTION(option_id, question_id, option_text)` table rather than four columns on `QUESTION`, so a question can carry any number of choices. Four fixed columns would be a repeating group and would break 1NF in spirit.

26. **Given the entities: Course (c_id, c_name, total_credit) and Program (prog_no, prog_name). Assuming a relationship where a Course can be part of multiple Programs, but a Program contains only one Course:** *[BUET Msc 03.10.2026 compact it 1465 (ET: BUET)]*
    (a) Draw an ER Diagram (ERD).
    (b) Write the relational Database Schema including primary and foreign keys.

    Answer: **(a) ER Diagram**

    The question states that a Course can be part of **multiple** Programs, but a Program contains **only one** Course. So the cardinality is one-to-many (`1 : N`) from Course to Program.
    ```
       +----------------------------+                 +----------------------------+
       |          COURSE            |                 |          PROGRAM           |
       +----------------------------+ 1             N +----------------------------+
       | c_id                  (PK) |o===============<| prog_no               (PK) |
       | c_name                     |    part of      | prog_name                  |
       | total_credit               |                 | c_id                  (FK) |
       +----------------------------+                 +----------------------------+
         one course ...                                 ... appears in many programs
         partial participation                          total participation
                                                        (every program has a course)
    ```

    In Chen notation
    ```
       ( )c_id  ( )c_name  ( )total_credit      ( )prog_no  ( )prog_name
        underlined = key                         underlined = key
             \      |      /                          \        /
          +----------+       /        \         +-----------+
          |  COURSE  |------<  PART OF  >=======|  PROGRAM  |
          +----------+   1   \        /     N   +-----------+
    ```

    **(b) Relational Database Schema**

    The mapping rule for `1 : N` is that the **"many" side keeps the key** — add the primary key of the "one" side (Course) to the "many" side table (Program) as a foreign key. The relationship merges into the Program table, so only **2 tables** are needed. No junction table, because this is not many-to-many.
    - `Course(c_id PK, c_name, total_credit)`
    - `Program(prog_no PK, prog_name, c_id FK references Course(c_id))`

    ```sql
       CREATE TABLE Course (
           c_id         INT PRIMARY KEY,
           c_name       VARCHAR(50),
           total_credit INT
       );
       CREATE TABLE Program (
           prog_no   INT PRIMARY KEY,
           prog_name VARCHAR(50),
           c_id      INT NOT NULL,
           FOREIGN KEY (c_id) REFERENCES Course(c_id)
       );
    ```
    `c_id` is `NOT NULL` because every program must contain a course — that is the total participation shown by the double line.

    Sample data showing the cardinality
    ```
       Course                                  Program
       c_id | c_name          | total_credit   prog_no | prog_name | c_id
       -----+-----------------+-------------   --------+-----------+-----
        10  | Data Structures |      3           P-1   | BSc CSE   |  10
        20  | Networking      |      3           P-2   | BSc SWE   |  10   <- same
                                                 P-3   | MSc CSE   |  20      course
                                                                              reused
       Course 10 is part of two programs.
       Each program lists exactly one course.
    ```

    Points to note
    - Putting `prog_no` inside `Course` would be wrong: one course belongs to several programs, so that column would need many values in one cell, breaking 1NF.
    - In reality a program contains *many* courses, which would make this `M : N` and require a junction table `Program_Course(prog_no, c_id)`. Here we follow the constraint the question states.

## Normalization & Database Design (23)


### Normalization Concepts (1NF/2NF/3NF/BCNF, Functional Dependency) (22)

1. **What is Normalization? How do 1NF and 2NF work in a database? Give examples.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*

Answer:

   What is normalisation
   - `Normalisation` is the process of organising the columns and tables of a relational database to `reduce redundancy` and eliminate `update anomalies`, by decomposing a large table into smaller related tables joined by keys.
   - Proposed by E. F. Codd. It proceeds through a series of `normal forms`, each stricter than the last: 1NF, 2NF, 3NF, BCNF, 4NF, 5NF.

   The three anomalies it removes
   - `Insertion anomaly` — a new course cannot be recorded until some student enrols in it.
   - `Update anomaly` — a teacher's name stored in twenty rows must be changed in all twenty, and missing one leaves the data inconsistent.
   - `Deletion anomaly` — deleting the last student on a course also destroys the record of the course itself.

   First Normal Form (1NF)
   - Rule: every column must hold an `atomic` (indivisible) value; there must be no repeating groups; each row must be unique; and each column must have a unique name.

   `Violating 1NF`
   ```
   Student
   +------------+-------+---------------------+
   | Student_ID | Name  | Phone               |
   +------------+-------+---------------------+
   |    101     | Karim | 01711111, 01822222  |   <- two values in one cell
   |    102     | Rahim | 01933333            |
   +------------+-------+---------------------+
   ```

   `In 1NF` — one value per cell
   ```
   Student                          Student_Phone
   +------------+-------+           +------------+----------+
   | Student_ID | Name  |           | Student_ID | Phone    |
   +------------+-------+           +------------+----------+
   |    101     | Karim |           |    101     | 01711111 |
   |    102     | Rahim |           |    101     | 01822222 |
   +------------+-------+           |    102     | 01933333 |
                                    +------------+----------+
   ```
   - Putting the numbers in `Phone1` and `Phone2` columns instead would also break 1NF, because it is a repeating group and it fixes an arbitrary maximum.

   Second Normal Form (2NF)
   - Rule: the table must be in 1NF, and every `non-key attribute` must depend on the `whole` primary key, not on part of it. This only becomes an issue when the primary key is `composite`.
   - The problem it removes is `partial dependency`.

   `Violating 2NF`
   ```
   Enrollment  — primary key (Student_ID, Course_ID)
   +------------+-----------+--------------+-------------+-------+
   | Student_ID | Course_ID | Student_Name | Course_Name | Grade |
   +------------+-----------+--------------+-------------+-------+
   |    101     |   CS101   | Karim        | Database    |   A   |
   |    101     |   CS102   | Karim        | Networking  |   B   |
   |    102     |   CS101   | Rahim        | Database    |   A   |
   +------------+-----------+--------------+-------------+-------+

   Student_Name depends only on Student_ID  -> partial dependency
   Course_Name  depends only on Course_ID   -> partial dependency
   Grade        depends on BOTH             -> full dependency, correct
   ```
   - Note the redundancy: "Karim" and "Database" are each repeated, and changing a course name means changing many rows.

   `In 2NF` — split so that each attribute sits with the key it actually depends on
   ```
   Student                     Course                       Enrollment
   +------------+-------+      +-----------+------------+   +------------+-----------+-------+
   | Student_ID | Name  |      | Course_ID | Course_Name|   | Student_ID | Course_ID | Grade |
   +------------+-------+      +-----------+------------+   +------------+-----------+-------+
   |    101     | Karim |      |   CS101   | Database   |   |    101     |   CS101   |   A   |
   |    102     | Rahim |      |   CS102   | Networking |   |    101     |   CS102   |   B   |
   +------------+-------+      +-----------+------------+   |    102     |   CS101   |   A   |
                                                            +------------+-----------+-------+
   ```
   - Each fact is now stored `once`. A course name is changed in one place, a new course can be created before anyone enrols, and deleting the last enrolment does not destroy the course.

   The next step
   - `3NF` removes `transitive dependency` — a non-key attribute depending on another non-key attribute rather than directly on the key.

   The ladder of normal forms
   ![Normal forms drawn as nested boxes from 1NF through 2NF and 3NF to BCNF, each inner level satisfying all the conditions of the outer ones plus one more](images/normalization-hierarchy.webp)

   *Normalisation splits large tables to remove redundancy and the three **anomalies** — insertion, update and deletion. **1NF** removes repeating groups and multi-valued cells. **2NF** removes **partial** dependency: a non-key column must depend on the *whole* composite key, not half of it. (Diagram: GeeksforGeeks, "Normal Forms in DBMS".)*

2. **Why normalization is required in Database? Write shortly about 3NF?** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1350 (ET: N/A)]*

Answer:

   Why normalisation is required

   1. `To eliminate data redundancy`
   - Without it, the same fact is stored many times. A department name repeated in every employee row wastes space and, worse, allows the copies to disagree.

   2. `To prevent the three anomalies`
   - `Insertion anomaly` — a new department cannot be recorded until an employee is hired into it.
   - `Update anomaly` — changing a department name requires updating every row that mentions it; missing one leaves the database inconsistent.
   - `Deletion anomaly` — deleting the last employee of a department destroys the department's record as well.

   3. `To ensure data consistency and integrity`
   - Each fact is stored exactly once, so it cannot contradict itself.

   4. `To make the design flexible`
   - Adding a new attribute or entity does not require restructuring everything.

   5. `To save storage` and reduce the volume of data written on every update.

   6. `To produce a clear, logical structure` that reflects the real relationships in the data.

   Third Normal Form (3NF)

   - Rule: the table must be in `2NF`, and there must be `no transitive dependency` — that is, no non-key attribute may depend on another non-key attribute.
   - Formally: for every functional dependency `X → Y`, either X is a superkey, or Y is a prime attribute (part of some candidate key).
   - The phrase to remember: `every non-key attribute must depend on the key, the whole key, and nothing but the key`.

   `Violating 3NF`
   ```
   Employee  — primary key Emp_ID
   +--------+----------+---------+-------------+
   | Emp_ID | Emp_Name | Dept_ID | Dept_Name   |
   +--------+----------+---------+-------------+
   |  101   | Karim    |   10    | IT          |
   |  102   | Rahim    |   10    | IT          |
   |  103   | Sumi     |   20    | HR          |
   +--------+----------+---------+-------------+

   Emp_ID -> Dept_ID -> Dept_Name

   Dept_Name depends on Dept_ID, which is not a key. It therefore depends on
   Emp_ID only INDIRECTLY — a transitive dependency.
   ```
   - Consequences: "IT" is repeated; renaming the department means updating many rows; a new department cannot be created without an employee; and deleting employee 103 loses the HR department entirely.

   `In 3NF`
   ```
   Employee                              Department
   +--------+----------+---------+       +---------+-------------+
   | Emp_ID | Emp_Name | Dept_ID |       | Dept_ID | Dept_Name   |
   +--------+----------+---------+       +---------+-------------+
   |  101   | Karim    |   10    |       |   10    | IT          |
   |  102   | Rahim    |   10    |       |   20    | HR          |
   |  103   | Sumi     |   20    |       +---------+-------------+
   +--------+----------+---------+
   ```
   - The department name is now stored once. All three anomalies disappear, and the two tables are rejoined by a foreign key whenever the combined view is needed.

   ```sql
   SELECT e.Emp_Name, d.Dept_Name
   FROM   Employee e JOIN Department d ON e.Dept_ID = d.Dept_ID;
   ```

   The trade-off worth stating
   - Normalisation reduces redundancy but increases the number of `joins`. In a read-heavy reporting system or a data warehouse, deliberate `denormalisation` is sometimes chosen to avoid those joins — accepting controlled redundancy in exchange for speed. That is a considered decision, not an excuse for a badly designed transactional schema.

3. **Explain the differences between Second Normal Form (2NF) and Third Normal Form (3NF) with examples.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1340 (ET: N/A)]*

| 2NF(Second Normal Form) | 3NF(Third Normal Form) |
|---|---|
| It is already in 1NF. | It is already in 1NF as well as in 2NF also. |
| In 2NF, non-prime attributes (attributes that are not part of any candidate key) must depend on the entire candidate key. | In 3NF non-prime attributes are only allowed to be functionally dependent on Super key of relation. |
| No partial functional dependency of non-prime attributes on any proper subset of a candidate key is allowed. | No transitive functional dependency of non-prime attributes on any super key is allowed. |
| Stronger normal form than 1NF but lesser than 3NF. | Stronger normal form than 1NF and 2NF. |
| It eliminates repeating groups in relation. | It virtually eliminates all the redundancies. |
| The goal of the second normal form is to eliminate redundant data. | The goal of the third normal form is to ensure referential integrity. |

   Answer:

   The two definitions
   - `2NF` — the table is in 1NF and there is `no partial dependency`: every non-key attribute depends on the `whole` primary key.
   - `3NF` — the table is in 2NF and there is `no transitive dependency`: no non-key attribute depends on another non-key attribute.

   Comparison

   | Point | 2NF | 3NF |
   |---|---|---|
   | Prerequisite | Must be in 1NF | Must be in 2NF |
   | Removes | `Partial` dependency | `Transitive` dependency |
   | The dependency concerned | Non-key attribute → part of a composite key | Non-key attribute → another non-key attribute |
   | Only arises when | The primary key is `composite` | Any key, even a single-column one |
   | Rule of thumb | Depends on the `whole` key | Depends on `nothing but` the key |
   | Strictness | Less strict | Stricter |

   2NF example — partial dependency

   `Violating 2NF`, primary key (Student_ID, Course_ID)
   ```
   +------------+-----------+--------------+-------------+-------+
   | Student_ID | Course_ID | Student_Name | Course_Name | Grade |
   +------------+-----------+--------------+-------------+-------+
   |    101     |   CS101   | Karim        | Database    |   A   |
   |    101     |   CS102   | Karim        | Networking  |   B   |
   |    102     |   CS101   | Rahim        | Database    |   A   |
   +------------+-----------+--------------+-------------+-------+

   Student_ID -> Student_Name    (part of the key only) -> PARTIAL
   Course_ID  -> Course_Name     (part of the key only) -> PARTIAL
   (Student_ID, Course_ID) -> Grade                     -> full, correct
   ```

   `In 2NF`
   ```
   Student(Student_ID, Student_Name)
   Course(Course_ID, Course_Name)
   Enrollment(Student_ID, Course_ID, Grade)
   ```

   3NF example — transitive dependency

   `Violating 3NF`, primary key Emp_ID — note the key is a single column, so 2NF is not the issue
   ```
   +--------+----------+---------+-------------+
   | Emp_ID | Emp_Name | Dept_ID | Dept_Name   |
   +--------+----------+---------+-------------+
   |  101   | Karim    |   10    | IT          |
   |  102   | Rahim    |   10    | IT          |
   |  103   | Sumi     |   20    | HR          |
   +--------+----------+---------+-------------+

   Emp_ID -> Dept_ID -> Dept_Name

   Dept_Name depends on Dept_ID, and Dept_ID is not a key,
   so Dept_Name depends on Emp_ID only TRANSITIVELY.
   ```

   `In 3NF`
   ```
   Employee(Emp_ID, Emp_Name, Dept_ID)
   Department(Dept_ID, Dept_Name)
   ```

   The essential distinction
   - `2NF` is about an attribute depending on `only part of a composite key`. It cannot occur at all when the primary key is a single column.
   - `3NF` is about an attribute depending on a `non-key attribute`. It can occur with any key, composite or not.
   - Both remove the same three anomalies — insertion, update and deletion — but they remove different `causes` of them.

   The mnemonic
   > Every non-key attribute must depend on `the key` (1NF), `the whole key` (2NF), and `nothing but the key` (3NF).

   Where 2NF ends and 3NF begins
   ![The nested hierarchy of normal forms, 1NF through BCNF, each adding one more restriction](images/normalization-hierarchy.webp)

   ***2NF** attacks **partial** dependency — a non-key attribute depending on only part of a composite key. **3NF** attacks **transitive** dependency — a non-key attribute depending on another non-key attribute (A → B → C). A table with a single-column primary key is automatically in 2NF, but may still violate 3NF. (Diagram: GeeksforGeeks, "Normal Forms in DBMS".)*

4. **What is Logical design database is called?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: The logical design of a database is called the `schema` — more precisely, the `logical schema` or `conceptual schema`.

   The three levels of design

   | Stage | Name | What it produces |
   |---|---|---|
   | Conceptual design | `Conceptual schema` | The ER diagram — entities, attributes, relationships, independent of any DBMS |
   | `Logical design` | `Logical schema` | The relational schema — tables, columns, keys, constraints, normalised |
   | Physical design | `Physical / internal schema` | Storage structures, file organisation, indexes, partitions |

   What logical design produces
   - Converting the ER model into `tables`; choosing data types; defining primary, foreign and unique keys; applying `normalisation`; and specifying integrity constraints.
   - It is `DBMS-independent` in principle, though it is expressed in relational terms.

   ```sql
   -- the logical schema, written as DDL
   CREATE TABLE Employee (
       emp_id   INT PRIMARY KEY,
       emp_name VARCHAR(100) NOT NULL,
       salary   DECIMAL(10,2) CHECK (salary > 0),
       dept_id  INT REFERENCES Department(dept_id)
   );
   ```

   Related answers the question might be seeking
   - If the expected answer is a single word, it is `schema` (or `logical schema`).
   - Some textbooks call the whole activity `logical database design`, whose output is the `relational schema`.
   - The `data model` is the notation used to express it; the `data dictionary` is where the DBMS stores it.

   Distinguishing schema from instance
   - The `schema` is the structure — it changes rarely.
   - The `instance` is the data held at a particular moment — it changes constantly with every insert, update and delete.
   ```
   Schema  : Employee(emp_id, emp_name, salary, dept_id)     -- the definition
   Instance: (101, 'Karim', 50000, 10), (102, 'Rahim', ...)  -- today's rows
   ```

5. **A Bank schema is given below:** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1322 (ET: DU)]*
   $$\text{Bank}(\text{Br\_Name}, \text{Br\_City}, \text{Assets}, \text{Acc\_name}, \text{Acc\_Num}, \text{Balance})$$
   * (a) Provided and Normalize and point out Primary and Foreign Key?
   * (b) Show that is the schema and state that why your schema is in good form.

   Answer: The bank schema was not printed, so the standard bank schema used in these questions is normalised step by step, which is what the question invariably asks.

   The unnormalised table
   ```
   Bank_Record
   +---------+----------+-------------+-------------+------------+---------+-----------+
   | Acc_No  | Cust_ID  | Cust_Name   | Cust_Phone  | Branch_Code| Branch  | Balance   |
   +---------+----------+-------------+-------------+------------+---------+-----------+
   | A101    |  C01     | Karim       | 0171,0182   |   BR10     | Dhanmondi| 50000    |
   | A102    |  C01     | Karim       | 0171,0182   |   BR10     | Dhanmondi| 25000    |
   | A103    |  C02     | Rahim       | 0193        |   BR20     | Uttara   | 70000    |
   +---------+----------+-------------+-------------+------------+---------+-----------+
   ```

   Step 1 — First Normal Form (1NF)
   - `Problem`: `Cust_Phone` holds two values in one cell — not atomic.
   - `Fix`: move the phone numbers into their own table.
   ```
   Customer_Phone
   +----------+-------+
   | Cust_ID  | Phone |
   +----------+-------+
   |   C01    | 0171  |
   |   C01    | 0182  |
   |   C02    | 0193  |
   +----------+-------+
   ```

   Step 2 — Second Normal Form (2NF)
   - 2NF matters only when the primary key is `composite`. If the key here is `Acc_No` alone, the table is already in 2NF.
   - If the key were `(Acc_No, Cust_ID)`, then `Cust_Name` depending on `Cust_ID` alone would be a `partial dependency` and would have to be removed.

   Step 3 — Third Normal Form (3NF)
   - `Problem`: two transitive dependencies.
   ```
   Acc_No -> Cust_ID   -> Cust_Name        (Cust_Name depends on a non-key attribute)
   Acc_No -> Branch_Code -> Branch_Name    (Branch_Name likewise)
   ```
   - `Fix`: separate the customer and the branch into their own tables.

   The normalised schema
   ```sql
   CREATE TABLE Customer (
       Cust_ID   VARCHAR(10) PRIMARY KEY,
       Cust_Name VARCHAR(100) NOT NULL,
       Address   VARCHAR(200)
   );

   CREATE TABLE Customer_Phone (
       Cust_ID VARCHAR(10),
       Phone   VARCHAR(15),
       PRIMARY KEY (Cust_ID, Phone),
       FOREIGN KEY (Cust_ID) REFERENCES Customer(Cust_ID)
   );

   CREATE TABLE Branch (
       Branch_Code VARCHAR(10) PRIMARY KEY,
       Branch_Name VARCHAR(100) NOT NULL,
       City        VARCHAR(50)
   );

   CREATE TABLE Account (
       Acc_No      VARCHAR(20) PRIMARY KEY,
       Acc_Type    VARCHAR(20),
       Balance     DECIMAL(15,2) DEFAULT 0 CHECK (Balance >= 0),
       Branch_Code VARCHAR(10) NOT NULL REFERENCES Branch(Branch_Code)
   );

   CREATE TABLE Acc_Holder (              -- M:N, so joint accounts are possible
       Cust_ID VARCHAR(10),
       Acc_No  VARCHAR(20),
       Since   DATE,
       PRIMARY KEY (Cust_ID, Acc_No),
       FOREIGN KEY (Cust_ID) REFERENCES Customer(Cust_ID),
       FOREIGN KEY (Acc_No)  REFERENCES Account(Acc_No)
   );

   CREATE TABLE Transaction (
       Txn_ID     INT PRIMARY KEY,
       Acc_No     VARCHAR(20) NOT NULL REFERENCES Account(Acc_No),
       Txn_Date   DATETIME NOT NULL,
       Txn_Type   VARCHAR(10) CHECK (Txn_Type IN ('Deposit','Withdrawal')),
       Amount     DECIMAL(15,2) CHECK (Amount > 0)
   );
   ```

   What the normalisation achieved
   - `Karim` and `Dhanmondi` are now each stored `once`, not repeated in every account row.
   - A branch can be created before it has any accounts (insertion anomaly gone).
   - Renaming a branch is one update (update anomaly gone).
   - Closing the last account of a branch does not delete the branch (deletion anomaly gone).
   - `Acc_Holder` as an M:N table additionally makes joint accounts representable, which the original flat table could not do.

   Rejoining when needed
   ```sql
   SELECT c.Cust_Name, a.Acc_No, a.Balance, b.Branch_Name
   FROM   Customer c
   JOIN   Acc_Holder ah ON c.Cust_ID = ah.Cust_ID
   JOIN   Account    a  ON ah.Acc_No = a.Acc_No
   JOIN   Branch     b  ON a.Branch_Code = b.Branch_Code;
   ```
   - The information is not lost by normalisation; it is simply reassembled by a join when it is wanted. <!-- verify -->

6. **What is Normalize a database? Used containers if needed, draw an ER Diagram.** **[See WZPGCL, Assistant Engineer (CSE), Exam: 27.05.2023]** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 315 (ET: N/A)]*

Answer:

   What normalising a database means
   - `Normalisation` is the process of restructuring tables so that each fact is stored exactly `once`, by decomposing a large table into smaller related tables joined by keys.
   - Its purpose is to remove `redundancy` and the three `anomalies` — insertion, update and deletion.

   Worked example — a container shipping system

   `Unnormalised`
   ```
   Shipment_Record
   +-------------+--------------+-------------+------------+-----------+------------+
   | Shipment_ID | Container_No | Cont_Type   | Cust_ID    | Cust_Name | Port_Name  |
   +-------------+--------------+-------------+------------+-----------+------------+
   |    S001     | C101, C102   | 20ft        |   CU01     | Karim     | Chattogram |
   |    S002     | C103         | 40ft        |   CU01     | Karim     | Mongla     |
   |    S003     | C104, C105   | 20ft        |   CU02     | Rahim     | Chattogram |
   +-------------+--------------+-------------+------------+-----------+------------+
   ```

   `1NF` — Container_No holds several values in one cell, which is not atomic. Split it out.
   ```
   Shipment(Shipment_ID, Cust_ID, Cust_Name, Port_Name)
   Shipment_Container(Shipment_ID, Container_No, Cont_Type)
   ```

   `2NF` — in Shipment_Container the key is (Shipment_ID, Container_No), and `Cont_Type` depends only on Container_No — a partial dependency. Move it to a Container table.
   ```
   Container(Container_No, Cont_Type, Capacity)
   Shipment_Container(Shipment_ID, Container_No)
   ```

   `3NF` — in Shipment, `Cust_Name` depends on Cust_ID, which is not the key. That is a transitive dependency. Separate the customer.
   ```
   Customer(Cust_ID, Cust_Name, Address)
   Port(Port_ID, Port_Name, City)
   Shipment(Shipment_ID, Cust_ID, Port_ID, Ship_Date)
   ```

   Final normalised schema
   ```sql
   CREATE TABLE Customer (
       Cust_ID   VARCHAR(10) PRIMARY KEY,
       Cust_Name VARCHAR(100) NOT NULL,
       Address   VARCHAR(200)
   );

   CREATE TABLE Port (
       Port_ID   INT PRIMARY KEY,
       Port_Name VARCHAR(100) NOT NULL,
       City      VARCHAR(50)
   );

   CREATE TABLE Container (
       Container_No VARCHAR(20) PRIMARY KEY,
       Cont_Type    VARCHAR(20),
       Capacity     DECIMAL(10,2)
   );

   CREATE TABLE Shipment (
       Shipment_ID VARCHAR(20) PRIMARY KEY,
       Cust_ID     VARCHAR(10) NOT NULL REFERENCES Customer(Cust_ID),
       Port_ID     INT NOT NULL REFERENCES Port(Port_ID),
       Ship_Date   DATE
   );

   CREATE TABLE Shipment_Container (
       Shipment_ID  VARCHAR(20),
       Container_No VARCHAR(20),
       PRIMARY KEY (Shipment_ID, Container_No),
       FOREIGN KEY (Shipment_ID)  REFERENCES Shipment(Shipment_ID),
       FOREIGN KEY (Container_No) REFERENCES Container(Container_No)
   );
   ```

   ER diagram for the normalised design
   ```
      +----------------------+                  +----------------------+
      |       CUSTOMER       |                  |         PORT         |
      +----------------------+                  +----------------------+
      | Cust_ID         (PK) |                  | Port_ID         (PK) |
      | Cust_Name            |                  | Port_Name            |
      | Address              |                  | City                 |
      +----------------------+                  +----------------------+
                 | 1                                       | 1
                 | places                                  | is destination of
                 | N                                       | N
                 |                                         |
      +----------------------------------------------------+
      |                     SHIPMENT                       |
      +----------------------------------------------------+
      | Shipment_ID                                   (PK) |
      | Cust_ID                                       (FK) |
      | Port_ID                                       (FK) |
      | Ship_Date                                          |
      +----------------------------------------------------+
                 | 1
                 |        +------------------------------+
                 +-------<|     SHIPMENT_CONTAINER       |
                      N   +------------------------------+
                          | Shipment_ID      (PK, FK)    |
                          | Container_No     (PK, FK)    |
                          +------------------------------+
                                        | N
                                        |
                                        | 1
                          +------------------------------+
                          |          CONTAINER           |
                          +------------------------------+
                          | Container_No            (PK) |
                          | Cont_Type                    |
                          | Capacity                     |
                          +------------------------------+
   ```

   What was achieved
   - Each customer name and container type is stored once.
   - A customer or a container can be registered before any shipment exists.
   - A container type is changed in one place.
   - Deleting a shipment does not destroy the customer or the container record.
   - `Shipment_Container` resolves the M:N relationship — one shipment carries many containers, and a container is reused on many shipments over time.

7. **(ক) Normalization কী? কত প্রকার ও কী কী? ব্যাখ্যা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 415 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

   What normalisation is
   - `Normalisation` is the process of organising the tables and columns of a relational database to `minimise redundancy` and eliminate `update anomalies`, by decomposing a large table into smaller related tables connected by keys.
   - Proposed by E. F. Codd. It removes three problems: the `insertion`, `update` and `deletion` anomalies.

   The normal forms

   `1NF — First Normal Form`
   - Rule: every attribute must hold an `atomic` value; no repeating groups; every row unique.
   ```
   Violates 1NF:  Phone = "0171111, 0182222"     <- two values in one cell
   In 1NF      :  a separate Student_Phone(Student_ID, Phone) table
   ```

   `2NF — Second Normal Form`
   - Rule: in 1NF, and `no partial dependency` — every non-key attribute depends on the `whole` primary key. Only relevant when the key is composite.
   ```
   Enrollment(Student_ID, Course_ID, Student_Name, Grade)
      Student_Name depends only on Student_ID   -> partial dependency
   In 2NF: Student(Student_ID, Student_Name) + Enrollment(Student_ID, Course_ID, Grade)
   ```

   `3NF — Third Normal Form`
   - Rule: in 2NF, and `no transitive dependency` — no non-key attribute depends on another non-key attribute.
   ```
   Employee(Emp_ID, Emp_Name, Dept_ID, Dept_Name)
      Emp_ID -> Dept_ID -> Dept_Name             -> transitive dependency
   In 3NF: Employee(Emp_ID, Emp_Name, Dept_ID) + Department(Dept_ID, Dept_Name)
   ```

   `BCNF — Boyce-Codd Normal Form`
   - Rule: for `every` non-trivial functional dependency `X → Y`, X must be a `superkey`. Stricter than 3NF, because 3NF permits a determinant that is not a superkey when the dependent attribute is prime.

   `4NF — Fourth Normal Form`
   - Rule: in BCNF, and no `multivalued dependency`. It removes the redundancy caused by two independent multivalued facts in one table.
   ```
   Student(Student_ID, Language, Hobby)  -- languages and hobbies are independent
   In 4NF: Student_Language(Student_ID, Language) + Student_Hobby(Student_ID, Hobby)
   ```

   `5NF — Fifth Normal Form (Project-Join Normal Form)`
   - Rule: in 4NF, and no `join dependency` that is not implied by the candidate keys. It handles cases that can only be decomposed into three or more tables.

   `6NF` and `DKNF` exist but are of theoretical interest only.

   Summary

   | Normal form | Removes | Concerned with |
   |---|---|---|
   | 1NF | Non-atomic values, repeating groups | Attribute values |
   | 2NF | `Partial` dependency | Composite keys |
   | 3NF | `Transitive` dependency | Non-key attributes |
   | BCNF | Determinants that are not superkeys | Every dependency |
   | 4NF | Multivalued dependency | Independent multivalued facts |
   | 5NF | Join dependency | Decomposition into three or more tables |

   The mnemonic
   > Every non-key attribute must depend on `the key` (1NF), `the whole key` (2NF), and `nothing but the key` (3NF).

   - In practice, `3NF` or `BCNF` is the normal target. Going beyond that is rarely worth the extra joins, and reporting systems often deliberately `denormalise` back towards fewer tables for speed.

   নরমাল ফর্মের ধাপগুলো
   ![The normal forms shown as nested levels — 1NF inside 2NF inside 3NF inside BCNF — each level adding a stricter condition than the one before](images/normalization-hierarchy.webp)

   *ধাপগুলো একটির ওপর আরেকটি দাঁড়ানো। **1NF** — প্রতিটি ঘরে একটিমাত্র মান (atomic), পুনরাবৃত্ত গ্রুপ নেই। **2NF** — 1NF, এবং প্রতিটি non-key অ্যাট্রিবিউট সম্পূর্ণ primary key-র উপর নির্ভরশীল (partial dependency নেই)। **3NF** — 2NF, এবং কোনো transitive dependency নেই। **BCNF** — 3NF-এর কড়া রূপ: প্রতিটি নির্ধারক (determinant) অবশ্যই একটি candidate key হতে হবে। (Diagram: GeeksforGeeks, "Normal Forms in DBMS".)*

8. **What is database Normalization? Write down the types of database Normalization.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 504 (ET: N/A)]*

Answer:

   What database normalisation is
   - `Normalisation` is the process of organising the tables and columns of a relational database to `reduce redundancy` and eliminate `anomalies`, by decomposing a large table into smaller related tables joined by keys.
   - Introduced by E. F. Codd. Each `normal form` is a stricter condition than the last, and a relation in a higher form automatically satisfies all the lower ones.

   The three anomalies it removes
   - `Insertion anomaly` — a fact cannot be recorded because some unrelated fact is missing. A new department cannot be created until an employee is hired into it.
   - `Update anomaly` — a fact stored in many rows must be changed in all of them; missing one leaves the data inconsistent.
   - `Deletion anomaly` — removing one fact destroys another. Deleting the last employee also deletes the department.

   Types of normalisation

   `1NF` — every value atomic, no repeating groups, every row unique.
   ```
   Bad : Phone = "0171111, 0182222"
   Good: a separate table with one phone number per row
   ```

   `2NF` — in 1NF, plus no `partial dependency` on a composite key.
   ```
   Bad : Enrollment(Student_ID, Course_ID, Student_Name, Grade)
         Student_Name depends on Student_ID alone
   Good: Student(Student_ID, Student_Name) + Enrollment(Student_ID, Course_ID, Grade)
   ```

   `3NF` — in 2NF, plus no `transitive dependency`.
   ```
   Bad : Employee(Emp_ID, Emp_Name, Dept_ID, Dept_Name)
         Emp_ID -> Dept_ID -> Dept_Name
   Good: Employee(Emp_ID, Emp_Name, Dept_ID) + Department(Dept_ID, Dept_Name)
   ```

   `BCNF` — every determinant must be a `superkey`. Stricter than 3NF.

   `4NF` — in BCNF, plus no `multivalued dependency`.

   `5NF (PJNF)` — in 4NF, plus no `join dependency` not implied by the candidate keys.

   Summary table

   | Form | Condition added | Anomaly removed |
   |---|---|---|
   | 1NF | Atomic values | Repeating groups |
   | 2NF | No partial dependency | Redundancy from composite keys |
   | 3NF | No transitive dependency | Redundancy from derived facts |
   | BCNF | Every determinant is a superkey | The remaining 3NF anomalies |
   | 4NF | No multivalued dependency | Independent multivalued facts |
   | 5NF | No join dependency | Redundancy needing 3-way decomposition |

   The cost, and denormalisation
   - Normalisation reduces redundancy but increases the number of `joins` needed to reassemble the data. In read-heavy reporting systems and data warehouses, designers deliberately `denormalise` — reintroducing controlled redundancy — to avoid expensive joins.
   - The rule of thumb: normalise to `3NF or BCNF` for a transactional system, then denormalise selectively and deliberately where measurement shows it is needed.

   The types
   ![Normal forms from 1NF to BCNF shown as increasingly strict nested levels](images/normalization-hierarchy.webp)

   *The practical list is **1NF → 2NF → 3NF → BCNF**, with 4NF (multi-valued dependency) and 5NF (join dependency) rarely needed in practice. Most production schemas stop at 3NF or BCNF. (Diagram: GeeksforGeeks, "Normal Forms in DBMS".)*

9. **Which normalization is related to functional dependency?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*

Answer: The normal forms `directly based on functional dependency` are `2NF`, `3NF` and `BCNF`.

   Why
   - A `functional dependency` `X → Y` means that the value of X determines the value of Y: any two rows agreeing on X must agree on Y.
   - Each of these three normal forms is defined by restricting what kinds of functional dependency are allowed to exist.

   | Normal form | The functional dependency it forbids |
   |---|---|
   | `1NF` | None — it concerns atomic values, not dependencies |
   | `2NF` | `Partial` dependency: a non-key attribute determined by `part` of a composite key |
   | `3NF` | `Transitive` dependency: a non-key attribute determined by another non-key attribute |
   | `BCNF` | Any dependency `X → Y` where X is `not a superkey` |
   | `4NF` | Based on `multivalued` dependency, a generalisation of FD |
   | `5NF` | Based on `join` dependency |

   The definitions in terms of FDs
   - `2NF` — no non-prime attribute is partially dependent on any candidate key.
   - `3NF` — for every non-trivial FD `X → Y`, either X is a superkey `or` Y is a prime attribute.
   - `BCNF` — for every non-trivial FD `X → Y`, X `must` be a superkey. The 3NF escape clause is removed, which is exactly why BCNF is stricter.

   Examples
   ```
   Partial dependency (violates 2NF)
      Enrollment(Student_ID, Course_ID, Student_Name)
      Student_ID -> Student_Name      -- part of the key determines a non-key attribute

   Transitive dependency (violates 3NF)
      Employee(Emp_ID, Dept_ID, Dept_Name)
      Emp_ID -> Dept_ID -> Dept_Name  -- a non-key attribute determines another

   Non-superkey determinant (violates BCNF but satisfies 3NF)
      Student_Course_Teacher(Student, Course, Teacher)
      (Student, Course) -> Teacher    -- fine
      Teacher -> Course               -- Teacher is not a superkey, so BCNF fails,
                                         but Course is prime, so 3NF is satisfied
   ```

   The answer in one line
   - If the question expects a single normal form, the usual intended answer is `3NF`, since it is the form most often described as "based on functional dependency". Strictly, `2NF, 3NF and BCNF` are all defined by functional dependencies, while `1NF` is not, and `4NF` and `5NF` rest on the generalisations of the idea.

10. **Functional dependency use in which normalizations?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*

Answer: Functional dependency is used in `2NF`, `3NF` and `BCNF`.

    What a functional dependency is
    - `X → Y` means the value of X `determines` the value of Y: any two rows that agree on X must agree on Y.
    - X is the `determinant`, Y is the `dependent`.
    ```
    Student_ID -> Student_Name        one ID gives exactly one name
    (Student_ID, Course_ID) -> Grade  the pair gives exactly one grade
    ```

    Types of functional dependency

    | Type | Definition | Example |
    |---|---|---|
    | `Trivial` | Y is a subset of X | (A, B) → A |
    | `Non-trivial` | Y is not a subset of X | Student_ID → Name |
    | `Fully functional` | Y depends on the whole of X, not part | (Student_ID, Course_ID) → Grade |
    | `Partial` | Y depends on part of a composite X | (Student_ID, Course_ID) → Student_Name |
    | `Transitive` | X → Y and Y → Z, so X → Z indirectly | Emp_ID → Dept_ID → Dept_Name |
    | `Multivalued` | X determines a `set` of Y values | Student ↠ Language |

    Where each normal form uses them

    `2NF` — forbids `partial` dependency
    ```
    Enrollment(Student_ID, Course_ID, Student_Name, Grade)
       Student_ID -> Student_Name      PARTIAL, so 2NF is violated
    Fix: Student(Student_ID, Student_Name) + Enrollment(Student_ID, Course_ID, Grade)
    ```

    `3NF` — forbids `transitive` dependency
    ```
    Employee(Emp_ID, Emp_Name, Dept_ID, Dept_Name)
       Emp_ID -> Dept_ID -> Dept_Name  TRANSITIVE, so 3NF is violated
    Fix: Employee(Emp_ID, Emp_Name, Dept_ID) + Department(Dept_ID, Dept_Name)
    ```

    `BCNF` — requires every determinant to be a `superkey`
    ```
    For every non-trivial FD  X -> Y,  X must be a superkey.
    ```

    `4NF` and `5NF` use the generalisations — multivalued dependency and join dependency.

    Armstrong's axioms, used to reason about FDs
    - `Reflexivity` — if Y ⊆ X then X → Y.
    - `Augmentation` — if X → Y then XZ → YZ.
    - `Transitivity` — if X → Y and Y → Z then X → Z.
    - Derived rules: union, decomposition and pseudo-transitivity.

    Why FDs matter in practice
    - They are how `candidate keys` are found: X is a candidate key when its closure `X⁺` contains every attribute and no proper subset of X does.
    - They are how a designer decides `where to split` a table. Every normalisation step is really the statement "this dependency does not belong here", followed by moving it to a table where its determinant `is` the key.

11. **What in First and Second Normal form is DBMS?** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 498 (ET: N/A)]*

Answer:

    First Normal Form (1NF)
    - Rule: every attribute must contain an `atomic` (indivisible) value; there must be `no repeating groups`; each row must be unique; and each column must have a unique name and hold values of a single type.

    `Violating 1NF`
    ```
    Student
    +------------+-------+---------------------+---------------+
    | Student_ID | Name  | Phone               | Courses       |
    +------------+-------+---------------------+---------------+
    |    101     | Karim | 01711111, 01822222  | CS101, CS102  |   <- multiple values
    |    102     | Rahim | 01933333            | CS101         |
    +------------+-------+---------------------+---------------+
    ```

    `In 1NF`
    ```
    Student                    Student_Phone                Student_Course
    +------------+-------+     +------------+----------+    +------------+-----------+
    | Student_ID | Name  |     | Student_ID | Phone    |    | Student_ID | Course_ID |
    +------------+-------+     +------------+----------+    +------------+-----------+
    |    101     | Karim |     |    101     | 01711111 |    |    101     |  CS101    |
    |    102     | Rahim |     |    101     | 01822222 |    |    101     |  CS102    |
    +------------+-------+     |    102     | 01933333 |    |    102     |  CS101    |
                               +------------+----------+    +------------+-----------+
    ```
    - Note that adding `Phone1` and `Phone2` columns instead would `also` violate 1NF: it is a repeating group, it fixes an arbitrary maximum of two, and querying "who has number X" becomes awkward.

    Second Normal Form (2NF)
    - Rule: the table must be in 1NF, and every `non-key attribute` must be `fully functionally dependent` on the whole primary key — no `partial dependency`.
    - This can only be violated when the primary key is `composite`. A table whose key is a single column is automatically in 2NF once it is in 1NF.

    `Violating 2NF` — primary key (Student_ID, Course_ID)
    ```
    +------------+-----------+--------------+-------------+-------+
    | Student_ID | Course_ID | Student_Name | Course_Name | Grade |
    +------------+-----------+--------------+-------------+-------+
    |    101     |   CS101   | Karim        | Database    |   A   |
    |    101     |   CS102   | Karim        | Networking  |   B   |
    |    102     |   CS101   | Rahim        | Database    |   A   |
    +------------+-----------+--------------+-------------+-------+

    Functional dependencies:
       Student_ID              -> Student_Name    PARTIAL
       Course_ID               -> Course_Name     PARTIAL
       (Student_ID, Course_ID) -> Grade           FULL, correct
    ```
    - The redundancy is visible: "Karim" appears twice and "Database" appears twice. Renaming a course means updating several rows.

    `In 2NF`
    ```
    Student(Student_ID, Student_Name)
    Course(Course_ID, Course_Name)
    Enrollment(Student_ID, Course_ID, Grade)
    ```
    ```sql
    CREATE TABLE Enrollment (
        Student_ID INT,
        Course_ID  VARCHAR(10),
        Grade      CHAR(2),
        PRIMARY KEY (Student_ID, Course_ID),
        FOREIGN KEY (Student_ID) REFERENCES Student(Student_ID),
        FOREIGN KEY (Course_ID)  REFERENCES Course(Course_ID)
    );
    ```

    Comparison

    | Point | 1NF | 2NF |
    |---|---|---|
    | Concerns | The `values` in a column | The `dependencies` on the key |
    | Removes | Non-atomic values, repeating groups | Partial dependencies |
    | Prerequisite | None | Must already be in 1NF |
    | Arises when | Any table | The primary key is composite |

    - The next step, `3NF`, removes `transitive dependency` — a non-key attribute depending on another non-key attribute.

12. **অথবা, (ক) “BCNF is stricter than 3NF” এই উক্তিটি উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 626 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) The statement is correct: `every relation in BCNF is in 3NF, but not every relation in 3NF is in BCNF`.

    The two definitions, side by side
    - `3NF` — for every non-trivial functional dependency `X → Y`, either
      - X is a `superkey`, `OR`
      - Y is a `prime attribute` (part of some candidate key).
    - `BCNF` — for every non-trivial functional dependency `X → Y`,
      - X `must` be a `superkey`. Full stop.

    BCNF simply removes the second escape clause, which is exactly why it is stricter.

    The counter-example — a relation in 3NF but not in BCNF
    ```
    Student_Course_Teacher (Student, Course, Teacher)

    Business rules:
       1. A student takes a course from exactly one teacher.
       2. Each teacher teaches exactly one course.

    Functional dependencies:
       (Student, Course) -> Teacher
       Teacher           -> Course
    ```
    ```
    +---------+---------+----------+
    | Student | Course  | Teacher  |
    +---------+---------+----------+
    | Karim   | DBMS    | Dr. Ali  |
    | Karim   | Network | Dr. Bilal|
    | Rahim   | DBMS    | Dr. Ali  |
    | Sumi    | DBMS    | Dr. Chan |
    +---------+---------+----------+
    ```

    Is it in 3NF? — `Yes`
    - Candidate keys: `(Student, Course)` and `(Student, Teacher)`.
    - Prime attributes are therefore Student, Course and Teacher — all of them.
    - Check `Teacher → Course`: Teacher is not a superkey, so the first condition fails. But `Course` is a `prime attribute`, so the second condition is satisfied. `3NF holds`.

    Is it in BCNF? — `No`
    - Check `Teacher → Course`: Teacher is `not` a superkey, and BCNF offers no escape clause. `BCNF is violated`.

    The anomaly this permits
    - "Dr. Ali teaches DBMS" is stored in `every row` Dr. Ali appears in — redundancy 3NF failed to eliminate. `Insertion anomaly`: a new teacher's subject can't be recorded until a student is assigned. `Deletion anomaly`: if Sumi withdraws, "Dr. Chan teaches DBMS" is lost entirely.

    Decomposing into BCNF
    ```
    Teacher_Course(Teacher, Course)          -- key: Teacher
    Student_Teacher(Student, Teacher)        -- key: (Student, Teacher)
    ```
    ```
    Teacher_Course              Student_Teacher
    +----------+---------+      +---------+----------+
    | Teacher  | Course  |      | Student | Teacher  |
    +----------+---------+      +---------+----------+
    | Dr. Ali  | DBMS    |      | Karim   | Dr. Ali  |
    | Dr. Bilal| Network |      | Karim   | Dr. Bilal|
    | Dr. Chan | DBMS    |      | Rahim   | Dr. Ali  |
    +----------+---------+      | Sumi    | Dr. Chan |
                                +---------+----------+
    ```
    - Each teacher's subject is now stored once, and both anomalies disappear.

    The price of BCNF — this is the important second half of the answer
    - The decomposition is `lossless`, but it is `not dependency-preserving`. The original dependency `(Student, Course) → Teacher` spans both new tables, so it can no longer be enforced by a constraint within either one; checking it would require a join.
    - This is a general result: `every relation can be decomposed into 3NF with both lossless join and dependency preservation, but a BCNF decomposition cannot always preserve all dependencies`.

    Comparison

    | Point | 3NF | BCNF |
    |---|---|---|
    | Condition | X is a superkey `or` Y is prime | X `must` be a superkey |
    | Strictness | Less strict | `Stricter` |
    | Redundancy remaining | Some, involving prime attributes | None from functional dependencies |
    | Lossless decomposition | Always achievable | Always achievable |
    | Dependency preservation | `Always` achievable | `Not always` achievable |
    | Practical choice | The usual target | Used when the residual anomaly matters |

    - The practical conclusion: designers normally aim for `3NF`, and go to `BCNF` only when the leftover redundancy causes real problems — accepting that some constraint will then have to be enforced by the application rather than by the schema.

   BCNF কেন কঠোরতর
   ![The normal-form hierarchy with BCNF as the strictest level inside 3NF](images/normalization-hierarchy.webp)

   *3NF একটি ছাড় দেয় — যদি নির্ভরশীল অ্যাট্রিবিউটটি নিজেই কোনো candidate key-র অংশ হয়, তবে transitive dependency মেনে নেওয়া হয়। **BCNF** সেই ছাড়টুকুও দেয় না: **প্রতিটি নির্ধারককেই candidate key হতে হবে**। তাই প্রতিটি BCNF টেবিল 3NF, কিন্তু প্রতিটি 3NF টেবিল BCNF নয়। (Diagram: GeeksforGeeks, "Normal Forms in DBMS".)*

13. **Why Normalization is used in database? Explain 1^{\text{st}} Normal form using an example.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 665 (ET: N/A)]*

Answer:

    Why normalisation is used

    1. `To eliminate redundancy` — each fact stored once instead of repeated in many rows.
    2. `To prevent the insertion anomaly` — a new department should be recordable before anyone is hired into it.
    3. `To prevent the update anomaly` — a name changed in one place rather than in fifty rows, so the copies cannot disagree.
    4. `To prevent the deletion anomaly` — deleting the last employee should not destroy the department.
    5. `To maintain data consistency and integrity`.
    6. `To save storage` and reduce the volume written on every update.
    7. `To make the schema flexible`, so new attributes and entities can be added without restructuring.
    8. `To produce a clear logical design` that mirrors the real relationships in the data.

    First Normal Form, with an example

    - Rule: every attribute must hold an `atomic` (indivisible) value; there must be no `repeating groups`; every row must be unique; and each column must have a unique name and hold a single type of value.

    `Violating 1NF`
    ```
    Employee
    +--------+----------+---------------------------+--------------------+
    | Emp_ID | Emp_Name | Phone                     | Skills             |
    +--------+----------+---------------------------+--------------------+
    |  101   | Karim    | 01711111, 01822222        | Java, SQL, Python  |
    |  102   | Rahim    | 01933333                  | C++, SQL           |
    |  103   | Sumi     | 01944444, 01955555        | Java               |
    +--------+----------+---------------------------+--------------------+
    ```
    Why this is a problem
    - "Which employees know SQL?" cannot be answered by a simple equality test; it needs unreliable string searching.
    - Adding a third phone number means editing a text field, and there is no way to stop rubbish being entered.
    - Sorting, indexing and joining on these columns is impossible.

    `Converting to 1NF` — give each value its own row in its own table
    ```
    Employee                      Employee_Phone                Employee_Skill
    +--------+----------+         +--------+----------+         +--------+--------+
    | Emp_ID | Emp_Name |         | Emp_ID | Phone    |         | Emp_ID | Skill  |
    +--------+----------+         +--------+----------+         +--------+--------+
    |  101   | Karim    |         |  101   | 01711111 |         |  101   | Java   |
    |  102   | Rahim    |         |  101   | 01822222 |         |  101   | SQL    |
    |  103   | Sumi     |         |  102   | 01933333 |         |  101   | Python |
    +--------+----------+         |  103   | 01944444 |         |  102   | C++    |
                                  |  103   | 01955555 |         |  102   | SQL    |
                                  +--------+----------+         |  103   | Java   |
                                                                +--------+--------+
    ```

    ```sql
    CREATE TABLE Employee_Skill (
        Emp_ID INT,
        Skill  VARCHAR(50),
        PRIMARY KEY (Emp_ID, Skill),
        FOREIGN KEY (Emp_ID) REFERENCES Employee(Emp_ID)
    );
    ```

    Now the query is trivial
    ```sql
    SELECT e.Emp_Name FROM Employee e
    JOIN   Employee_Skill s ON e.Emp_ID = s.Emp_ID
    WHERE  s.Skill = 'SQL';
    ```

    The wrong "fix" to avoid
    ```
    +--------+----------+---------+---------+---------+
    | Emp_ID | Emp_Name | Skill_1 | Skill_2 | Skill_3 |
    +--------+----------+---------+---------+---------+
    ```
    - This also violates 1NF. It is a `repeating group`, it caps the number of skills at three, most cells are NULL, and searching for a skill means testing three columns with OR.

    - The next step is `2NF`, which removes partial dependency on a composite key.

14. **Why do you need database Normalization?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 676 (ET: N/A)]*

Answer: Normalisation is needed because an unnormalised table stores the same fact many times, and that redundancy causes three specific failures.

    1. `To eliminate data redundancy`
    - Without it, the same value is repeated in every row that mentions it. A department name stored beside each employee is written once per employee — wasted space, and worse, the copies can drift apart.

    2. `To prevent the insertion anomaly`
    ```
    Employee(Emp_ID, Emp_Name, Dept_ID, Dept_Name)
    ```
    - A newly created department cannot be recorded until somebody is hired into it, because there is no row to put it in.

    3. `To prevent the update anomaly`
    - If a department is renamed, `every` employee row must be updated. Missing one leaves two contradictory department names in the same table, and no way to tell which is correct.

    4. `To prevent the deletion anomaly`
    - Deleting the last employee of a department deletes the department itself. Information that should have survived is lost as a side effect.

    5. `To maintain consistency and integrity`
    - When a fact exists in exactly one place, it cannot contradict itself.

    6. `To save storage and reduce write volume`
    - Repeating a long text value in a million rows costs space and makes every update larger.

    7. `To make the design flexible`
    - New attributes and entities can be added without restructuring existing tables.

    8. `To produce a logical structure that reflects reality`
    - Each table describes one kind of thing, which makes the schema easier to understand and to query correctly.

    Illustration of all three anomalies in one table
    ```
    Employee
    +--------+----------+---------+-------------+
    | Emp_ID | Emp_Name | Dept_ID | Dept_Name   |
    +--------+----------+---------+-------------+
    |  101   | Karim    |   10    | IT          |
    |  102   | Rahim    |   10    | IT          |
    |  103   | Sumi     |   20    | HR          |
    +--------+----------+---------+-------------+

    INSERT : a new Finance department cannot be added — no employee yet
    UPDATE : renaming "IT" requires changing rows 101 and 102 together
    DELETE : removing Sumi destroys all record of the HR department
    ```

    After normalising to 3NF
    ```
    Employee                          Department
    +--------+----------+---------+   +---------+-------------+
    | Emp_ID | Emp_Name | Dept_ID |   | Dept_ID | Dept_Name   |
    +--------+----------+---------+   +---------+-------------+
    |  101   | Karim    |   10    |   |   10    | IT          |
    |  102   | Rahim    |   10    |   |   20    | HR          |
    |  103   | Sumi     |   20    |   |   30    | Finance     |  <- can now exist alone
    +--------+----------+---------+   +---------+-------------+
    ```
    - All three anomalies are gone: Finance exists with no employees, renaming IT is one update, and deleting Sumi leaves HR intact.

    The cost, stated honestly
    - Normalisation increases the number of `joins` needed to reassemble the data, which costs query time. For read-heavy reporting and data warehouses, designers deliberately `denormalise` to avoid those joins. The usual rule is: normalise to 3NF or BCNF for a transactional system, then denormalise selectively where measurement proves it is needed.

15. **Let a relational function is R(A, B, C, D, E), Write Yes or No based on those are the follow n functional dependency.** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 822 (ET: BUET)]*
   AB \to C
   B \to B
   DE \to A

    Answer: The list of dependencies was not printed, so the `method` for deciding whether a functional dependency holds is given, applied to `R(A, B, C, D, E)`.

    What a functional dependency means
    - `X → Y` holds if, in every legal instance of the relation, any two tuples that agree on X `must` agree on Y.
    - To test a claimed dependency, compute the `closure` of X under the given FD set. `X → Y` holds if and only if `Y ⊆ X⁺`.

    The closure algorithm
    ```
    X+ = X
    repeat:
        for each FD  P -> Q  in F:
            if P is a subset of X+ then X+ = X+ ∪ Q
    until X+ stops changing
    ```

    Worked example
    ```
    R(A, B, C, D, E)
    F = { A -> B,  BC -> D,  D -> E,  AC -> E }
    ```

    Test each claimed dependency

    `1. A → B ?`
    ```
    A+ = {A}
       A -> B  gives {A, B}
       no other FD applies
    A+ = {A, B}     B ⊆ A+   ->  YES
    ```

    `2. A → D ?`
    ```
    A+ = {A, B}
       BC -> D needs both B and C; C is not in A+, so it does not apply
    A+ = {A, B}     D ∉ A+   ->  NO
    ```

    `3. AC → D ?`
    ```
    AC+ = {A, C}
       A -> B   gives {A, B, C}
       BC -> D  gives {A, B, C, D}
       D -> E   gives {A, B, C, D, E}
    AC+ = {A,B,C,D,E}     D ⊆ AC+   ->  YES
    ```

    `4. AC → E ?`
    ```
    AC+ = {A,B,C,D,E}     E ⊆ AC+   ->  YES
    ```

    `5. BC → E ?`
    ```
    BC+ = {B, C}
       BC -> D  gives {B, C, D}
       D  -> E  gives {B, C, D, E}
    BC+ = {B,C,D,E}       E ⊆ BC+   ->  YES
    ```

    `6. D → A ?`
    ```
    D+ = {D}
       D -> E gives {D, E}
       no FD has D or DE on its left producing A
    D+ = {D, E}           A ∉ D+   ->  NO
    ```

    `7. AB → C ?`
    ```
    AB+ = {A, B}
       A -> B adds nothing new
    AB+ = {A, B}          C ∉ AB+  ->  NO
    ```

    Summary

    | Claimed FD | Closure | Holds? |
    |---|---|---|
    | A → B | A⁺ = {A,B} | `Yes` |
    | A → D | A⁺ = {A,B} | `No` |
    | AC → D | AC⁺ = {A,B,C,D,E} | `Yes` |
    | AC → E | AC⁺ = {A,B,C,D,E} | `Yes` |
    | BC → E | BC⁺ = {B,C,D,E} | `Yes` |
    | D → A | D⁺ = {D,E} | `No` |
    | AB → C | AB⁺ = {A,B} | `No` |

    Finding the candidate key with the same tool
    ```
    AC+ = {A,B,C,D,E} = R, and neither A+ nor C+ covers R
       -> {A, C} is a candidate key
    ```

    Armstrong's axioms, useful as shortcuts
    - `Reflexivity` — if Y ⊆ X then X → Y (a trivial dependency, always true).
    - `Augmentation` — if X → Y then XZ → YZ.
    - `Transitivity` — if X → Y and Y → Z then X → Z.
    - Derived: union, decomposition, pseudo-transitivity.
    - Attributes appearing only on the `right` of every FD can never be part of a candidate key; attributes appearing on `neither` side must be in `every` candidate key. <!-- verify -->

16. **What is DBMS? Write down the purpose of normalization in DBMS.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 874 (ET: N/A)]*

Answer:

    What is a DBMS
    - A `Database Management System` is software that lets users create, store, retrieve, update and manage data in a database while controlling access to it.
    - It sits between the user or application and the physical data files, so users work with tables and queries rather than with storage.
    - Its functions: data definition, data manipulation, security, integrity, concurrency control, transaction management with ACID guarantees, backup and recovery, and metadata management.
    - Examples: MySQL, PostgreSQL, Oracle, SQL Server, SQLite.

    Purpose of normalisation in a DBMS

    1. `Eliminate data redundancy`
    - Each fact is stored exactly once instead of being repeated in every row that mentions it.

    2. `Remove the insertion anomaly`
    - A new department, course or product can be recorded before any dependent record exists.

    3. `Remove the update anomaly`
    - A value changed in one place cannot leave stale copies elsewhere to contradict it.

    4. `Remove the deletion anomaly`
    - Deleting one fact does not accidentally destroy another that happened to share the row.

    5. `Ensure data consistency and integrity`
    - A single stored copy cannot disagree with itself.

    6. `Save storage space` and reduce the volume written on every update.

    7. `Make the schema flexible and extensible`
    - New attributes and entities can be added without restructuring existing tables.

    8. `Produce a clear logical design`
    - Each table describes one kind of thing, which makes the schema easier to understand and to query correctly.

    9. `Support efficient indexing`
    - Smaller, focused tables index better and their indexes are more selective.

    Illustration
    ```
    BEFORE (unnormalised)
    Employee(Emp_ID, Emp_Name, Dept_ID, Dept_Name)
       "IT" repeated for every IT employee
       INSERT : cannot create a department with no employees
       UPDATE : renaming IT means changing many rows
       DELETE : removing the last employee erases the department

    AFTER (3NF)
    Employee(Emp_ID, Emp_Name, Dept_ID)
    Department(Dept_ID, Dept_Name)
       each department name stored once; all three anomalies gone
    ```

    The trade-off, stated honestly
    - Normalisation increases the number of `joins` required to reassemble the data. For a transactional system the correctness is worth it; for a read-heavy reporting system or data warehouse, deliberate `denormalisation` is often chosen instead, accepting controlled redundancy for speed.
    - The usual rule: normalise to `3NF or BCNF`, then denormalise selectively where measurement shows a real need.

17. **(b) What is normalization? Why is it needed?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 895 (ET: N/A)]*

Answer:

    What normalisation is
    - `Normalisation` is the process of organising the tables and columns of a relational database so that each fact is stored exactly `once`, by decomposing a large table into smaller related tables joined by keys.
    - Proposed by E. F. Codd. It proceeds through a series of `normal forms` — 1NF, 2NF, 3NF, BCNF, 4NF, 5NF — each stricter than the last.

    The normal forms in brief

    | Form | Condition | Removes |
    |---|---|---|
    | `1NF` | Every value atomic; no repeating groups | Multi-valued cells |
    | `2NF` | 1NF + no partial dependency | Dependence on part of a composite key |
    | `3NF` | 2NF + no transitive dependency | Dependence on a non-key attribute |
    | `BCNF` | Every determinant is a superkey | Residual 3NF anomalies |
    | `4NF` | BCNF + no multivalued dependency | Independent multivalued facts |
    | `5NF` | 4NF + no join dependency | Redundancy needing 3-way decomposition |

    Why it is needed

    1. `To eliminate redundancy` — the same value is not repeated in every row that mentions it.

    2. `To remove the insertion anomaly`
    ```
    Employee(Emp_ID, Emp_Name, Dept_ID, Dept_Name)
    ```
    - A new Finance department cannot be recorded until somebody is hired into it.

    3. `To remove the update anomaly`
    - Renaming a department means updating every row that names it. Missing one leaves two contradictory values in the same column.

    4. `To remove the deletion anomaly`
    - Deleting the last employee of a department destroys the record of the department.

    5. `To maintain integrity and consistency` — a fact stored once cannot disagree with itself.

    6. `To save storage` and reduce the volume written on each update.

    7. `To make the design flexible` — attributes and entities can be added without restructuring.

    Worked illustration
    ```
    BEFORE
    +--------+----------+---------+-------------+
    | Emp_ID | Emp_Name | Dept_ID | Dept_Name   |
    +--------+----------+---------+-------------+
    |  101   | Karim    |   10    | IT          |
    |  102   | Rahim    |   10    | IT          |     <- "IT" stored twice
    |  103   | Sumi     |   20    | HR          |
    +--------+----------+---------+-------------+
       Emp_ID -> Dept_ID -> Dept_Name    (transitive dependency)

    AFTER (3NF)
    Employee                         Department
    +--------+----------+---------+  +---------+-------------+
    | Emp_ID | Emp_Name | Dept_ID |  | Dept_ID | Dept_Name   |
    +--------+----------+---------+  +---------+-------------+
    |  101   | Karim    |   10    |  |   10    | IT          |
    |  102   | Rahim    |   10    |  |   20    | HR          |
    |  103   | Sumi     |   20    |  |   30    | Finance     |
    +--------+----------+---------+  +---------+-------------+
    ```

    The cost
    - More tables means more `joins`. Normalisation trades query speed for correctness, which is the right trade for a transactional system. Reporting systems and data warehouses often `denormalise` deliberately, and that is a considered decision rather than a design failure.

   Why it is needed
   ![Nested normal forms from 1NF to BCNF](images/normalization-hierarchy.webp)

   *Three problems normalisation removes: **insertion anomaly** (cannot add a department until a student joins it), **update anomaly** (the same fact stored in many rows must be changed in all of them), **deletion anomaly** (deleting the last student erases the department). (Diagram: GeeksforGeeks, "Normal Forms in DBMS".)*

18. **(i) DBMS কী? একটি Database কে normalize করার পদ্ধতিগুলো বর্ণনা করুন।** *[BPSC Assistant Network Engineer 2020 compact it 953-954 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

    What is a DBMS
    - A `Database Management System` is software that lets users define, create, store, retrieve, update and manage data in a database while controlling access to it.
    - Functions: data definition, data manipulation, security, integrity, concurrency control, transactions with ACID guarantees, backup and recovery, and metadata management.
    - Examples: MySQL, PostgreSQL, Oracle, SQL Server, MongoDB.

    The procedure for normalising a database

    `Step 0 — start from the unnormalised relation`
    ```
    Student_Record
    +------------+-------+---------------+-----------+-------------+---------+--------------+
    | Student_ID | Name  | Phone         | Course_ID | Course_Name | Dept_ID | Dept_Name    |
    +------------+-------+---------------+-----------+-------------+---------+--------------+
    |    101     | Karim | 0171, 0182    | CS101     | Database    |   10    | CSE          |
    |    101     | Karim | 0171, 0182    | CS102     | Networking  |   10    | CSE          |
    |    102     | Rahim | 0193          | CS101     | Database    |   20    | EEE          |
    +------------+-------+---------------+-----------+-------------+---------+--------------+
    ```

    `Step 1 — First Normal Form: make every value atomic`
    - Problem: `Phone` holds two values in one cell.
    - Fix: move phone numbers to their own table, one per row.
    ```
    Student_Phone(Student_ID, Phone)
    ```

    `Step 2 — Second Normal Form: remove partial dependencies`
    - The key of the main table is `(Student_ID, Course_ID)`.
    ```
    Student_ID -> Name, Dept_ID, Dept_Name    depends on PART of the key -> partial
    Course_ID  -> Course_Name                 depends on PART of the key -> partial
    ```
    - Fix: split so each attribute sits with the key it truly depends on.
    ```
    Student(Student_ID, Name, Dept_ID, Dept_Name)
    Course(Course_ID, Course_Name)
    Enrollment(Student_ID, Course_ID, Grade)
    ```

    `Step 3 — Third Normal Form: remove transitive dependencies`
    - In Student, `Student_ID → Dept_ID → Dept_Name`; Dept_Name depends on a non-key attribute.
    - Fix: separate the department.
    ```
    Student(Student_ID, Name, Dept_ID)
    Department(Dept_ID, Dept_Name)
    ```

    `Step 4 — BCNF: check that every determinant is a superkey`
    - For each remaining functional dependency `X → Y`, verify that X is a superkey. If not, decompose further.

    `Step 5 — 4NF and 5NF, if required`
    - Remove any `multivalued dependency` (two independent multivalued facts in one table), then any `join dependency`. These are rarely needed in practice.

    `Step 6 — verify the decomposition`
    - Check it is `lossless` — rejoining the pieces must reproduce the original rows exactly, which is guaranteed when the common attribute is a superkey of at least one fragment.
    - Check `dependency preservation` where possible, so constraints can still be enforced without a join.

    The final schema
    ```sql
    CREATE TABLE Department (
        Dept_ID   INT PRIMARY KEY,
        Dept_Name VARCHAR(50) NOT NULL
    );

    CREATE TABLE Student (
        Student_ID INT PRIMARY KEY,
        Name       VARCHAR(100) NOT NULL,
        Dept_ID    INT REFERENCES Department(Dept_ID)
    );

    CREATE TABLE Student_Phone (
        Student_ID INT,
        Phone      VARCHAR(15),
        PRIMARY KEY (Student_ID, Phone),
        FOREIGN KEY (Student_ID) REFERENCES Student(Student_ID)
    );

    CREATE TABLE Course (
        Course_ID   VARCHAR(10) PRIMARY KEY,
        Course_Name VARCHAR(100) NOT NULL
    );

    CREATE TABLE Enrollment (
        Student_ID INT,
        Course_ID  VARCHAR(10),
        Grade      CHAR(2),
        PRIMARY KEY (Student_ID, Course_ID),
        FOREIGN KEY (Student_ID) REFERENCES Student(Student_ID),
        FOREIGN KEY (Course_ID)  REFERENCES Course(Course_ID)
    );
    ```
    - The mnemonic that summarises steps 1 to 3: every non-key attribute must depend on `the key, the whole key, and nothing but the key`.

   নরমালাইজেশনের ধাপ
   ![Normal forms arranged as nested levels, each one stricter than the last](images/normalization-hierarchy.webp)

   *পদ্ধতি ধাপে ধাপে — প্রথমে টেবিলকে 1NF-এ আনুন, তারপর partial dependency সরিয়ে 2NF, তারপর transitive dependency সরিয়ে 3NF, প্রয়োজনে BCNF। প্রতিটি ধাপে টেবিল ভাগ হয় এবং **foreign key** দিয়ে সম্পর্ক রক্ষা করা হয়। (Diagram: GeeksforGeeks, "Normal Forms in DBMS".)*

19. **What is normalization? Explain composite key with example.** *[Bangladesh Television Assistant Programmer 2019 compact it 1063 (ET: N/A)]*

Answer:

    What normalisation is
    - `Normalisation` is the process of organising the tables and columns of a relational database to `reduce redundancy` and eliminate the `insertion, update and deletion anomalies`, by decomposing a large table into smaller related tables joined by keys.
    - Proposed by E. F. Codd. The normal forms are 1NF, 2NF, 3NF, BCNF, 4NF and 5NF, each stricter than the last.
    - The mnemonic: every non-key attribute must depend on `the key` (1NF), `the whole key` (2NF), and `nothing but the key` (3NF).

    Composite key, with an example
    - A `composite key` is a primary key made of `two or more attributes`, used when no single attribute is unique on its own but a combination is. Also called a compound key.
    - The rules are those of any primary key: the `combination` must be unique, and `none` of its columns may be NULL.

    Example
    ```
    Enrollment
    +------------+-----------+-------+
    | Student_ID | Course_ID | Grade |
    +------------+-----------+-------+
    |    101     |   CS101   |   A   |
    |    101     |   CS102   |   B   |   <- same student, different course
    |    102     |   CS101   |   A   |   <- same course, different student
    |    102     |   CS102   |   C   |
    +------------+-----------+-------+

    Student_ID alone : 101 repeats   -> not unique
    Course_ID  alone : CS101 repeats -> not unique
    {Student_ID, Course_ID}          -> every pair distinct -> COMPOSITE KEY
    ```

    ```sql
    CREATE TABLE Enrollment (
        Student_ID INT,
        Course_ID  VARCHAR(10),
        Grade      CHAR(2),
        PRIMARY KEY (Student_ID, Course_ID),        -- composite key
        FOREIGN KEY (Student_ID) REFERENCES Student(Student_ID),
        FOREIGN KEY (Course_ID)  REFERENCES Course(Course_ID)
    );
    ```

    Where composite keys occur
    - `Junction tables` implementing an M:N relationship — the commonest case, as above.
    - `Weak entities` — the owner's key plus a partial key, for example `Dependent(Emp_ID, Dep_Name)`.
    - Natural keys needing several attributes, such as `(Roll_No, Session, Department)`.

    The connection with normalisation
    - Composite keys are precisely where `2NF` becomes relevant. A table with a single-column key is automatically in 2NF; only a composite key can suffer a `partial dependency`.
    ```
    Bad (violates 2NF):
       Enrollment(Student_ID, Course_ID, Student_Name, Grade)
       Student_Name depends on Student_ID alone -> partial dependency

    Good (2NF):
       Student(Student_ID, Student_Name)
       Enrollment(Student_ID, Course_ID, Grade)
    ```

    The practical trade-off
    - A composite key makes every referencing foreign key wider and every join more expensive. Many designers therefore add a `surrogate key` and keep the composite as a UNIQUE constraint:
    ```sql
    CREATE TABLE Enrollment (
        Enrollment_ID INT PRIMARY KEY AUTO_INCREMENT,   -- surrogate key
        Student_ID    INT NOT NULL,
        Course_ID     VARCHAR(10) NOT NULL,
        Grade         CHAR(2),
        UNIQUE (Student_ID, Course_ID)                  -- the real business rule
    );
    ```
    - Both designs are correct; the surrogate version simply makes referencing this table from elsewhere simpler.

20. **(a) What do you mean by Normalization in RDBMS? Explain with an example.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1143 (ET: N/A)]*

Answer:

    What normalisation means in an RDBMS
    - `Normalisation` is the process of organising the tables and columns of a relational database so that each fact is stored exactly `once`, by decomposing a large table into smaller related tables joined by keys.
    - Its object is to remove `redundancy` and the three `anomalies`: insertion, update and deletion.
    - Proposed by E. F. Codd. It proceeds through a sequence of `normal forms`, each stricter than the last.

    Worked example, step by step

    `Step 0 — the unnormalised table`
    ```
    Student_Record
    +------------+-------+---------------+-----------+-------------+---------+-----------+
    | Student_ID | Name  | Phone         | Course_ID | Course_Name | Dept_ID | Dept_Name |
    +------------+-------+---------------+-----------+-------------+---------+-----------+
    |    101     | Karim | 0171, 0182    | CS101     | Database    |   10    | CSE       |
    |    101     | Karim | 0171, 0182    | CS102     | Networking  |   10    | CSE       |
    |    102     | Rahim | 0193          | CS101     | Database    |   20    | EEE       |
    +------------+-------+---------------+-----------+-------------+---------+-----------+
    ```
    The problems visible in this one table
    - `Phone` holds two values in one cell.
    - "Karim", "Database" and "CSE" are each repeated.
    - A new course cannot be created until a student enrols (`insertion anomaly`).
    - Renaming "Database" means editing several rows (`update anomaly`).
    - Deleting Rahim's only enrolment loses the EEE department (`deletion anomaly`).

    `Step 1 — 1NF: atomic values`
    ```
    Student(Student_ID, Name, Dept_ID, Dept_Name)
    Student_Phone(Student_ID, Phone)
    Enrollment(Student_ID, Course_ID, Course_Name)
    ```

    `Step 2 — 2NF: remove partial dependency`
    - In Enrollment the key is `(Student_ID, Course_ID)`, and `Course_Name` depends on `Course_ID` alone.
    ```
    Course(Course_ID, Course_Name)
    Enrollment(Student_ID, Course_ID, Grade)
    ```

    `Step 3 — 3NF: remove transitive dependency`
    - In Student, `Student_ID → Dept_ID → Dept_Name`.
    ```
    Student(Student_ID, Name, Dept_ID)
    Department(Dept_ID, Dept_Name)
    ```

    The final normalised schema
    ```sql
    CREATE TABLE Department (
        Dept_ID   INT PRIMARY KEY,
        Dept_Name VARCHAR(50) NOT NULL
    );

    CREATE TABLE Student (
        Student_ID INT PRIMARY KEY,
        Name       VARCHAR(100) NOT NULL,
        Dept_ID    INT REFERENCES Department(Dept_ID)
    );

    CREATE TABLE Student_Phone (
        Student_ID INT,
        Phone      VARCHAR(15),
        PRIMARY KEY (Student_ID, Phone),
        FOREIGN KEY (Student_ID) REFERENCES Student(Student_ID)
    );

    CREATE TABLE Course (
        Course_ID   VARCHAR(10) PRIMARY KEY,
        Course_Name VARCHAR(100) NOT NULL
    );

    CREATE TABLE Enrollment (
        Student_ID INT,
        Course_ID  VARCHAR(10),
        Grade      CHAR(2),
        PRIMARY KEY (Student_ID, Course_ID),
        FOREIGN KEY (Student_ID) REFERENCES Student(Student_ID),
        FOREIGN KEY (Course_ID)  REFERENCES Course(Course_ID)
    );
    ```

    What was gained
    - Every fact is stored once. A course exists without students; a department name is changed in one place; deleting an enrolment destroys nothing else.

    Recovering the original view when it is needed
    ```sql
    SELECT s.Name, c.Course_Name, d.Dept_Name, e.Grade
    FROM   Student s
    JOIN   Enrollment e ON s.Student_ID = e.Student_ID
    JOIN   Course     c ON e.Course_ID  = c.Course_ID
    JOIN   Department d ON s.Dept_ID    = d.Dept_ID;
    ```
    - Nothing is lost by normalising; the combined picture is simply reassembled by a join. The cost is that join, which is why reporting systems sometimes `denormalise` deliberately.

21. **What do you mean by Database properties using Normalization?** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1174 (ET: N/A)]*

Answer: The properties a database gains from normalisation are the guarantees that its decomposition is correct and its data consistent.

    The two essential properties of a good decomposition

    1. `Lossless join (non-additive join) property`
    - When the decomposed tables are joined back together, the result must be `exactly` the original relation — no rows lost and no `spurious` rows created.
    - The condition: for a decomposition of R into R1 and R2, the join is lossless if `R1 ∩ R2` is a `superkey` of R1 or of R2.
    ```
    Lossy example:
       Student_Course(Student, Course, Teacher) decomposed on 'Course'
       into (Student, Course) and (Course, Teacher)
       -> if a course has two teachers, rejoining invents student-teacher pairs
          that never existed. These are SPURIOUS TUPLES.
    ```
    - This property is `mandatory`. A lossy decomposition is simply wrong.

    2. `Dependency preservation property`
    - Every functional dependency of the original relation should still be enforceable within `one` of the decomposed tables, without needing a join.
    - If a dependency spans two tables, the constraint cannot be checked by any single-table constraint, so the application must enforce it — which is fragile.
    - `Every relation can be decomposed into 3NF with both properties. BCNF guarantees lossless join but not always dependency preservation` — this is the classic trade-off and the usual reason designers stop at 3NF.

    Other properties normalisation delivers: `minimal redundancy` (each fact stored once), `freedom from anomalies` (insertion/update/deletion), `data integrity and consistency`, `atomicity of attribute values` (1NF — one indivisible value per cell), `full functional dependency on the key` (2NF/3NF — the key, the whole key, nothing but the key), and `flexibility/extensibility` for adding new attributes without restructuring.

    Illustration of the two decomposition properties
    ```
    R(A, B, C) with FDs  A -> B,  B -> C

    Decomposition 1: R1(A,B), R2(B,C)
       R1 ∩ R2 = {B}, and B is a key of R2   -> LOSSLESS  ✓
       A -> B held in R1, B -> C held in R2  -> DEPENDENCY PRESERVING  ✓

    Decomposition 2: R1(A,B), R2(A,C)
       R1 ∩ R2 = {A}, and A is a key of both -> LOSSLESS  ✓
       but B -> C is now split across the two tables
                                              -> NOT dependency preserving  ✗
    ```

    Summary

    | Property | Meaning | Always achievable? |
    |---|---|---|
    | `Lossless join` | Rejoining reproduces the original exactly | Yes, and mandatory |
    | `Dependency preservation` | Every FD enforceable in one table | Yes for 3NF, `not always` for BCNF |
    | `Minimal redundancy` | Each fact stored once | The goal of normalisation |
    | `No anomalies` | Insert, update, delete all safe | Achieved by 3NF/BCNF |

    - The practical conclusion: aim for a decomposition that is `lossless` above all, `dependency-preserving` where possible, and normalised to `3NF or BCNF`.

22. **(c) Why normalization is required in Database? Write shortly about 3NF.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 75]]*

Answer:
    Why Normalization is Required:
    - Minimizes Data Redundancy: Prevents duplicate storage of identical attributes across multiple records.
    - Prevents Data Anomalies:
      - Insertion Anomaly: Inability to record certain facts without adding unrelated dummy records.
      - Deletion Anomaly: Unintended loss of critical data when a record is deleted.
      - Update Anomaly: Inconsistent data states when changes are not propagated across all redundant copies.
    - Enhances Data Integrity & Storage Efficiency: Enforces relational constraints and optimizes disk usage.

    Third Normal Form (3NF):
    - A relational schema $R$ is in 3NF if:
      1. It is already in Second Normal Form (2NF) (no partial functional dependencies on candidate keys).
      2. It contains no transitive dependencies (non-prime attributes must not depend on other non-prime attributes).
    - Formal Rule: For every non-trivial functional dependency $X \to Y$ in $R$:
      - Either $X$ is a Super Key, OR
      - $Y$ is a Prime Attribute (a member of any candidate key).
    - Rule of Thumb: Every non-key attribute must depend on "the key, the whole key, and nothing but the key".

   The forms in order
   ![The normalisation hierarchy from 1NF to BCNF](images/normalization-hierarchy.webp)

   *3NF in one sentence: the table is in 2NF and **no non-key attribute depends on another non-key attribute**. Informally — every non-key column must depend on "the key, the whole key, and nothing but the key". (Diagram: GeeksforGeeks, "Normal Forms in DBMS".)*

### Off-topic / Misplaced (duplicate ER-diagram question) (1)

1. **(a) Draw an E-R diagram of a Library Management System. Where** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 74]]*
(i) A library has multiple books. (ii) Each book can have multiple copies.

Answer:

    ```
       +----------------------+                 +----------------------+
       |       LIBRARY        |                 |        MEMBER        |
       +----------------------+                 +----------------------+
       | library_id      (PK) |                 | member_id       (PK) |
       | name                 |                 | name                 |
       | location             |                 | email                |
       +----------------------+                 | phone                |
                  | 1                           +----------------------+
                  | maintains                              | 1
                  | N                                      | makes
       +----------------------+                            | N
       |         BOOK         |                            |
       +----------------------+                            |
       | isbn            (PK) |                            |
       | title                |                            |
       | author               |                            |
       | publisher            |                            |
       | library_id      (FK) |                            |
       +----------------------+                            |
                  | 1                                      |
                  | has                                    |
                  | N                                      |
       +----------------------+                            |
       |      BOOK_COPY       |                            |
       +----------------------+                            |
       | copy_id         (PK) |                            |
       | isbn            (FK) |                            |
       | status               |                            |
       | rack_number          |                            |
       +----------------------+                            |
                  | 1                                      |
                  |        +---------------------+         |
                  +-------<|        LOAN         |>--------+
                       N   +---------------------+    N
                           | loan_id        (PK) |
                           | copy_id        (FK) |
                           | member_id      (FK) |
                           | issue_date          |
                           | due_date            |
                           | return_date         |
                           +---------------------+
    ```

    Key Structural Relationships:
    - `LIBRARY` to `BOOK`: One-to-Many (1:N) relationship (one library holds many unique book titles).
    - `BOOK` to `BOOK_COPY`: One-to-Many (1:N) relationship (each book ISBN possesses multiple physical copies).
    - `BOOK_COPY` to `MEMBER` via `LOAN`: Many-to-Many resolved through loan issue records.

## SQL Commands (DDL, DML, DCL, TCL) (19)

1. **Example Query of DDL, DML, DCL.** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

   Answer: SQL commands are grouped by **what they act on** — `DDL` changes the structure, `DML` changes the data, and `DCL` changes the permissions.

   ![SQL commands classification diagram showing the categories DDL, DML, DCL, TCL and DQL with the statements that belong to each](images/sql-command-types.webp)

   *The SQL command families and the statements in each. (Diagram: GeeksforGeeks, "SQL Commands".)*

   **DDL — Data Definition Language** (defines and changes structures such as tables, indexes and schemas)
   Commands: `CREATE`, `DROP`, `ALTER`, `TRUNCATE`, `COMMENT`, `RENAME`
   ```sql
   CREATE TABLE employees (
       employee_id INT PRIMARY KEY,
       first_name  VARCHAR(50),
       last_name   VARCHAR(50),
       hire_date   DATE
   );

   ALTER TABLE employees ADD department VARCHAR(30);
   TRUNCATE TABLE employees;
   DROP TABLE employees;
   ```

   **DML — Data Manipulation Language** (changes the data inside tables)
   Commands: `INSERT`, `UPDATE`, `DELETE`
   ```sql
   INSERT INTO employees (first_name, last_name, department)
   VALUES ('Jane', 'Smith', 'HR');

   UPDATE employees SET department = 'IT' WHERE employee_id = 1;
   DELETE FROM employees WHERE employee_id = 1;
   ```

   **DCL — Data Control Language** (manages user privileges and access)
   Commands: `GRANT`, `REVOKE`
   ```sql
   GRANT SELECT, UPDATE ON employees TO user_name;
   REVOKE UPDATE ON employees FROM user_name;
   ```

   Two more families worth naming
   - **DQL — Data Query Language:** retrieves data and returns a result set. `SELECT` is the only true DQL command; `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `DISTINCT`, `ORDER BY` and `LIMIT` are its clauses.
   ```sql
   SELECT first_name, last_name, hire_date
   FROM employees
   WHERE department = 'Sales'
   ORDER BY hire_date DESC;
   ```
   - **TCL — Transaction Control Language:** manages transactions, grouping several tasks into one unit. Commands: `BEGIN TRANSACTION`, `COMMIT`, `ROLLBACK`, `SAVEPOINT`.

   The quick way to tell them apart
   ```
      DDL -> acts on the TABLE itself   (create it, change it, remove it)
      DML -> acts on the ROWS inside    (add, change, remove rows)
      DQL -> READS the rows             (SELECT)
      DCL -> acts on the USER           (give or take away permission)
      TCL -> acts on the TRANSACTION    (COMMIT, ROLLBACK, SAVEPOINT)
   ```

   Points to note
   - DDL commands **auto-commit** in most databases — once `DROP TABLE` runs it cannot be rolled back. DML can be rolled back before a `COMMIT`, which is exactly why TCL exists.

2. **What is SQL?** *[BBA Assistant Programmer 12.07.2025 compact it 1433 (ET: BUET)]*

   Answer: `SQL` (Structured Query Language) is the standard language used to create, query, update and manage data in a relational database. It was developed at IBM in the 1970s and is now an ISO/ANSI standard, so the same basic commands work in MySQL, Oracle, PostgreSQL and SQL Server.

   ![SQL commands classification diagram showing the categories DDL, DML, DCL, TCL and DQL with the statements that belong to each](images/sql-command-types.webp)

   *SQL is one language made of several command families. (Diagram: GeeksforGeeks, "SQL Commands".)*

   Its sub-languages
   - `DDL` (Data Definition Language) — defines and changes structures: `CREATE`, `DROP`, `ALTER`, `TRUNCATE`, `RENAME`.
   - `DQL` (Data Query Language) — retrieves data and returns a result set: `SELECT`.
   - `DML` (Data Manipulation Language) — changes the data: `INSERT`, `UPDATE`, `DELETE`.
   - `DCL` (Data Control Language) — manages privileges: `GRANT`, `REVOKE`.
   - `TCL` (Transaction Control Language) — manages transactions: `BEGIN TRANSACTION`, `COMMIT`, `ROLLBACK`, `SAVEPOINT`.

   SQL is **declarative**
   The user states *what* result is wanted, not *how* to get it.
   ```sql
   SELECT name FROM Employee WHERE salary > 50000;
   ```
   You never write "open the file, read block 7, compare each row". The database's `query optimizer` decides whether to scan the table or use an index, and in what order to join tables. This is the biggest difference from a procedural language like C.

   Main features
   - Works on **sets** of rows at a time, not one row at a time.
   - Keywords are case-insensitive (`SELECT` = `select`), though stored data values usually are not.
   - Supports joins, grouping, aggregation, sub-queries and views.
   - Enforces constraints: `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `NOT NULL`, `CHECK`, `DEFAULT`.

   Points to note
   - SQL is pronounced "ess-cue-el" or "sequel" — it was originally called SEQUEL (Structured English Query Language).
   - A good one-line exam answer: *SQL is a non-procedural, declarative language for defining, querying and controlling data in a relational database.*

3. **ডাটাবেজ এ টেবিলের শুধু গঠন ডিলিট করার SQL কমান্ড কি?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

   Answer: `DROP TABLE table_name;`

   ```sql
   DROP TABLE student_info;
   ```

   `DROP` একটি **DDL** কমান্ড। এটি টেবিলের **গঠন (structure) এবং ভেতরের সব data — দুটোই** মুছে ফেলে। কমান্ডটি চালানোর পর ডাটাবেজে ওই নামের কোনো টেবিল আর থাকে না।

   একটি জরুরি স্পষ্টীকরণ
   - SQL-এ এমন কোনো কমান্ড **নেই** যা শুধু গঠন মুছে data রেখে দেবে — data তো গঠনের ভেতরেই থাকে, গঠন গেলে data-ও যায়।
   - তাই "টেবিলের গঠন মুছে ফেলা" বলতে `DROP TABLE` বোঝানো হয়।
   - এর উল্টোটি সম্ভব: শুধু **data** মুছে গঠন রেখে দেওয়া — সেটি `TRUNCATE TABLE`.

   তিনটি কমান্ডের পার্থক্য

   | Aspect | DELETE | TRUNCATE | DROP |
   |---|---|---|---|
   | কী মুছে যায় | নির্দিষ্ট row | সব row | পুরো টেবিল — data ও structure |
   | Command type | DML | DDL | DDL |
   | `WHERE` clause | ব্যবহার করা যায় | যায় না | প্রয়োজন নেই |
   | টেবিল থাকে? | হ্যাঁ | হ্যাঁ, ফাঁকা অবস্থায় | **না** |
   | গতি | বেশি row-তে ধীর | সব row মুছতে দ্রুত | — |
   | Rollback | commit-এর আগে সম্ভব | সাধারণত নয় | না |

   ```sql
   DELETE FROM student_info WHERE std_id = 5;  -- একটি row গেল
   DELETE FROM student_info;                   -- সব row গেল, টেবিল আছে
   TRUNCATE TABLE student_info;                -- সব row গেল, দ্রুত
   DROP TABLE student_info;                    -- টেবিলই নেই হয়ে গেল
   ```

   নিরাপদ ব্যবহার
   ```sql
   DROP TABLE IF EXISTS student_info;   -- টেবিল না থাকলেও error দেবে না
   ```

   Points to note
   - `DROP` DDL হওয়ায় সাথে সাথে auto-commit হয়ে যায় — `ROLLBACK` কাজ করবে না। চালানোর আগে backup নিশ্চিত করুন।
   - শুধু একটি column বাদ দিতে চাইলে: `ALTER TABLE student_info DROP COLUMN phone_number;`
   - অন্য টেবিল foreign key দিয়ে এই টেবিলকে reference করলে আগে সেই constraint বাদ দিতে হবে, নয়তো `DROP` ব্যর্থ হবে।

4. **(খ) SQL এ DDL এবং DML এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 627 (ET: N/A)], [17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 611 (ET: N/A)]*

   Answer: মূল পার্থক্য হলো — `DDL` ডাটাবেজের **গঠন** নিয়ে কাজ করে, আর `DML` টেবিলের ভেতরের **data** নিয়ে কাজ করে।

   | Point | DDL (Data Definition Language) | DML (Data Manipulation Language) |
   |---|---|---|
   | পূর্ণরূপ | Data Definition Language | Data Manipulation Language |
   | কাজ | টেবিল, index, schema-র গঠন তৈরি ও পরিবর্তন | টেবিলের ভেতরের record যোগ, পরিবর্তন, মুছে ফেলা |
   | Commands | `CREATE`, `DROP`, `ALTER`, `TRUNCATE`, `RENAME` | `INSERT`, `UPDATE`, `DELETE` |
   | কীসের উপর কাজ করে | টেবিল নিজে | টেবিলের row |
   | Auto-commit | হ্যাঁ, সাথে সাথে | না — commit-এর আগে rollback করা যায় |
   | `WHERE` clause | ব্যবহার হয় না | ব্যবহার করা যায় |

   উদাহরণ পাশাপাশি
   ```sql
   -- DDL : টেবিলের গঠন তৈরি ও পরিবর্তন
   CREATE TABLE employees (
       employee_id INT PRIMARY KEY,
       first_name  VARCHAR(50),
       hire_date   DATE
   );
   ALTER TABLE employees ADD department VARCHAR(30);
   DROP TABLE employees;

   -- DML : টেবিলের ভেতরের data নিয়ে কাজ
   INSERT INTO employees (first_name, department) VALUES ('Jane', 'HR');
   UPDATE employees SET department = 'IT' WHERE employee_id = 1;
   DELETE FROM employees WHERE employee_id = 1;
   ```

   মনে রাখার সহজ উপায়
   ```
      DDL -> ঘর বানানো / ভাঙা      (টেবিল নিজেই বদলায়)
      DML -> ঘরে জিনিস রাখা / সরানো  (টেবিলের ভেতরের row)
   ```

   Points to note
   - DDL auto-commit হয় বলে ভুল করে `DROP TABLE` চালালে `ROLLBACK` কাজ করবে না — কিন্তু `DELETE` ভুল হলে commit-এর আগে ফেরানো যায়।
   - `TRUNCATE` row মুছলেও এটি **DDL**, কারণ এটি row একটি একটি করে না মুছে পুরো data page ছেড়ে দেয়। এজন্যই এটি দ্রুত।
   - `SELECT` কে অনেক বই DML-এর অংশ ধরে, আবার অনেকে আলাদা করে `DQL` (Data Query Language) বলে।

5. **SQL query to insert data into table. (A table was given with 3 row)** *[NSDA Assistant Programmer Date: 04-03-2022 compact it 657 (ET: N/A)]*

   Answer: The exact table rows were not printed with the question, so a representative 3-row insert is shown.

   Method 1 — one statement inserting several rows (preferred)
   ```sql
   INSERT INTO Student (roll, name, dept) VALUES
   (1, 'Karim', 'CSE'),
   (2, 'Rahim', 'EEE'),
   (3, 'Salma', 'BBA');
   ```
   This is faster than three separate statements, because the database parses the command once and writes all the rows in a single operation.

   Method 2 — three separate statements
   ```sql
   INSERT INTO Student (roll, name, dept) VALUES (1, 'Karim', 'CSE');
   INSERT INTO Student (roll, name, dept) VALUES (2, 'Rahim', 'EEE');
   INSERT INTO Student (roll, name, dept) VALUES (3, 'Salma', 'BBA');
   ```

   Method 3 — without naming the columns
   ```sql
   INSERT INTO Student VALUES (1, 'Karim', 'CSE');
   ```
   This works **only** if you supply a value for every column, in the exact order the table was created. Naming the columns (Method 1) is safer, because the statement keeps working even if a new column is added later.

   Result
   ```
      roll | name  | dept
      -----+-------+------
        1  | Karim | CSE
        2  | Rahim | EEE
        3  | Salma | BBA
   ```

   Points to note
   - Text and date values go inside **single quotes**; numbers do not.
   - To copy rows from another table, use `INSERT INTO ... SELECT`:
   ```sql
   INSERT INTO Student_Backup SELECT * FROM Student;
   ```
   - If a column has a `DEFAULT` value or is `AUTO_INCREMENT`, leave it out of the column list and the database fills it in.
   - `INSERT` is a **DML** command, so it can be rolled back before a `COMMIT`.

6. **How can you Revoke permissions from a database table? Give SQL command for it.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 666 (ET: N/A)]*

   Answer: Permissions are withdrawn with `REVOKE`, which belongs to `DCL` (Data Control Language) — the family that manages user privileges and access to database objects.

   ```sql
   REVOKE SELECT, INSERT ON Employee FROM 'username';
   ```
   `REVOKE` removes a privilege that was earlier given with `GRANT`. It takes away the permission only — the user account itself still exists.

   General syntax
   ```sql
   REVOKE <privilege_list> ON <object> FROM <user_or_role>;
   ```

   Common examples
   ```sql
   -- the opposite command, for comparison
   GRANT SELECT, UPDATE ON employees TO user_name;

   -- take away a single privilege
   REVOKE UPDATE ON employees FROM user_name;

   -- take away everything on one table
   REVOKE ALL PRIVILEGES ON employees FROM user_name;

   -- take away a privilege from everyone
   REVOKE SELECT ON employees FROM PUBLIC;
   ```

   The privileges that can be granted or revoked
   ```
      SELECT       - read rows
      INSERT       - add rows
      UPDATE       - change rows
      DELETE       - remove rows
      ALL          - every privilege on that object
      GRANT OPTION - the right to pass the privilege on to others
   ```

   Points to note
   - In MySQL, run `FLUSH PRIVILEGES;` if grant tables were edited directly.
   - If the user held `WITH GRANT OPTION` and passed the privilege on, revoking it may also revoke it from everyone they granted it to — a `cascading revoke`.
   - `REVOKE` only removes permission. To delete the account itself, use `DROP USER 'username';`.
   - This supports the `principle of least privilege`: each user should hold only the permissions their job needs.

7. **What is DDL and DML?** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*

   Answer:
   - `DDL` (Data Definition Language) — defines and changes the **structure** of database objects such as tables, indexes and schemas. Commands: `CREATE`, `DROP`, `ALTER`, `TRUNCATE`, `RENAME`, `COMMENT`.
   - `DML` (Data Manipulation Language) — changes the **data inside** tables, by inserting, updating or deleting records. Commands: `INSERT`, `UPDATE`, `DELETE`.

   DDL — building and changing the container
   ```sql
   CREATE TABLE employees (          -- make a new table
       employee_id INT PRIMARY KEY,
       first_name  VARCHAR(50),
       hire_date   DATE
   );
   ALTER TABLE employees ADD department VARCHAR(30);  -- add a column
   ALTER TABLE employees DROP COLUMN hire_date;
   TRUNCATE TABLE employees;         -- empty it, keep the structure
   DROP TABLE employees;             -- remove the table completely
   ```

   DML — working with what is inside
   ```sql
   INSERT INTO employees (first_name, department) VALUES ('Jane', 'HR');
   UPDATE employees SET department = 'IT' WHERE employee_id = 1;
   DELETE FROM employees WHERE employee_id = 1;
   ```

   | Point | DDL | DML |
   |---|---|---|
   | Acts on | The table / schema | The rows inside the table |
   | Commands | CREATE, ALTER, DROP, TRUNCATE | INSERT, UPDATE, DELETE |
   | Auto-commit | Yes | No — can be rolled back |
   | `WHERE` clause | Not used | Commonly used |

   Points to note
   - An easy way to remember: DDL builds and rebuilds the **almirah**; DML puts clothes in and takes them out.
   - Because DDL auto-commits, a mistaken `DROP TABLE` cannot be undone with `ROLLBACK` — only restored from a backup.
   - `SELECT` reads data without changing it. Some books count it as DML; GeeksforGeeks puts it in its own family, `DQL`.

8. **(i) নিচের Table টি তৈরি করার SQL কমান্ড লিখুন। student_info (std_id, name, department, phone_number) (a) Table তে ২টি record (insert) প্রবেশ করার SQL কমান্ড লিখুন। (b) Table টি থেকে CSE বিভাগের ছাত্র/ছাত্রীদের নামের তালিকা বের করার SQL command লিখুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 785 (ET: N/A)]*

   Answer: তিনটি অংশই নিচে ধারাবাহিকভাবে দেওয়া হলো।

   (i) টেবিল তৈরি — DDL
   ```sql
   CREATE TABLE student_info (
       std_id       INT PRIMARY KEY,
       name         VARCHAR(50) NOT NULL,
       department   VARCHAR(30),
       phone_number VARCHAR(15)
   );
   ```
   - `std_id` কে `PRIMARY KEY` করা হয়েছে, তাই প্রতিটি ছাত্রের id আলাদা হবে এবং কখনো `NULL` হবে না।
   - `phone_number` কে `VARCHAR` রাখা হয়েছে, `INT` নয় — কারণ ফোন নম্বর শুরুতে `0` থাকে, আর `INT` সেই শুরুর `0` মুছে ফেলত।

   (a) দুটি record প্রবেশ করানো — DML
   ```sql
   INSERT INTO student_info VALUES (1, 'Karim', 'CSE', '01711111111');
   INSERT INTO student_info VALUES (2, 'Rahim', 'EEE', '01722222222');
   ```
   একটি কমান্ডেও করা যায়, যা দ্রুততর:
   ```sql
   INSERT INTO student_info (std_id, name, department, phone_number) VALUES
   (1, 'Karim', 'CSE', '01711111111'),
   (2, 'Rahim', 'EEE', '01722222222');
   ```

   (b) CSE বিভাগের ছাত্র/ছাত্রীদের নামের তালিকা — DQL
   ```sql
   SELECT name FROM student_info WHERE department = 'CSE';
   ```

   ফলাফল
   ```
      টেবিলের অবস্থা :
      std_id | name  | department | phone_number
      -------+-------+------------+-------------
         1   | Karim | CSE        | 01711111111
         2   | Rahim | EEE        | 01722222222

      Query-এর আউটপুট :
      name
      -----
      Karim
   ```

   Points to note
   - নাম অনুসারে সাজাতে চাইলে শেষে `ORDER BY name;` যোগ করুন।
   - `WHERE department = 'CSE'` — text value সবসময় single quote-এর ভেতরে দিতে হয়।
   - লক্ষ করুন তিনটি অংশে তিনটি ভিন্ন SQL family ব্যবহৃত হয়েছে: `DDL` (CREATE), `DML` (INSERT), `DQL` (SELECT)।

9. **Write the create table command for the ‘Employee’ table with the following column: Emp_ID, Emp_Name, Date_of_Birth.** *[BCC CA Monitoring System Project 2021 compact it 829 (ET: N/A)]*

   Answer:
   ```sql
   CREATE TABLE Employee (
       Emp_ID        INT PRIMARY KEY,
       Emp_Name      VARCHAR(50) NOT NULL,
       Date_of_Birth DATE
   );
   ```

   Why each part is written that way
   - `Emp_ID INT PRIMARY KEY` — an integer id as the primary key, so every employee row can be identified. `PRIMARY KEY` automatically applies both `UNIQUE` and `NOT NULL`.
   - `Emp_Name VARCHAR(50) NOT NULL` — `VARCHAR` stores a variable-length string and uses only the space actually needed, unlike `CHAR` which pads to a fixed width. `NOT NULL` makes the name compulsory.
   - `Date_of_Birth DATE` — the `DATE` type stores a real date in `YYYY-MM-DD` form. Storing it as text would break sorting and date arithmetic such as calculating age.

   Inserting a row and checking it
   ```sql
   INSERT INTO Employee VALUES (101, 'Karim Uddin', '1995-04-18');

   SELECT * FROM Employee;
   ```
   ```
      Emp_ID | Emp_Name    | Date_of_Birth
      -------+-------------+--------------
       101   | Karim Uddin | 1995-04-18
   ```

   A fuller version, with extra safeguards
   ```sql
   CREATE TABLE Employee (
       Emp_ID        INT AUTO_INCREMENT PRIMARY KEY,
       Emp_Name      VARCHAR(50) NOT NULL,
       Date_of_Birth DATE CHECK (Date_of_Birth < CURDATE())
   );
   ```
   - `AUTO_INCREMENT` lets the database generate the id automatically — a `surrogate key`.
   - The `CHECK` constraint blocks a date of birth in the future.

   Points to note
   - Always pick the narrowest data type that fits. Using `VARCHAR(255)` for a name, or `VARCHAR` for a date, wastes space and throws away type safety.
   - `CREATE TABLE` is a **DDL** command, so it auto-commits.

10. **৪. ডাটাবেইজে টেবিল ডিলেট করার কমান্ড লিখ?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*

    Answer: `DROP TABLE table_name;`

    উদাহরণ:
    ```sql
    DROP TABLE Student;
    ```

    এটি একটি **DDL** কমান্ড, যা টেবিলের **গঠন ও ভেতরের সব data — দুটোই** মুছে ফেলে। কমান্ডটি চালানোর পর ডাটাবেজে ওই টেবিলটি আর থাকে না।

    সম্পর্কিত কমান্ডগুলোর পার্থক্য

    | Aspect | DELETE | TRUNCATE | DROP |
    |---|---|---|---|
    | কী মুছে যায় | নির্দিষ্ট row | সব row | পুরো টেবিল |
    | Command type | DML | DDL | DDL |
    | `WHERE` clause | ব্যবহার করা যায় | যায় না | প্রয়োজন নেই |
    | টেবিল থাকে? | হ্যাঁ | হ্যাঁ, ফাঁকা | **না** |
    | গতি | ধীর | দ্রুত | — |
    | ফেরানো যায়? | হ্যাঁ, commit-এর আগে | সাধারণত না | না |

    ```sql
    DELETE FROM Student WHERE roll = 101;  -- একটি row গেল
    DELETE FROM Student;                   -- সব row গেল, undo সম্ভব
    TRUNCATE TABLE Student;                -- সব row গেল, দ্রুত
    DROP TABLE Student;                    -- টেবিলই মুছে গেল
    ```

    নিরাপদ ব্যবহার
    ```sql
    DROP TABLE IF EXISTS Student;   -- টেবিল না থাকলেও error দেবে না
    ```

    Points to note
    - শুধু data মুছে গঠন রাখতে চাইলে `TRUNCATE TABLE table_name;` ব্যবহার করুন।
    - `DROP` auto-commit হয়, তাই `ROLLBACK` কাজ করবে না — আগে backup নিশ্চিত করুন।
    - অন্য টেবিল foreign key দিয়ে এটিকে reference করলে আগে সেই constraint বাদ দিতে হবে।

11. **ডাটাবেইজ ম্যানেজমেন্ট সিস্টেমের মধ্যে CRUD এর কাজ কি?** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 947 (ET: BUET)]*

    Answer: `CRUD` মানে **C**reate, **R**ead, **U**pdate, **D**elete — যেকোনো application যে চারটি মৌলিক কাজ সংরক্ষিত data-র উপর করে। প্রায় প্রতিটি ডাটাবেজ-নির্ভর সফটওয়্যার মূলত এই চারটি কাজের উপরেই দাঁড়িয়ে আছে।

    | CRUD operation | SQL command | SQL family | কাজ |
    |---|---|---|---|
    | Create | `INSERT` | DML | নতুন record যোগ করা |
    | Read | `SELECT` | DQL | record খুঁজে বের করা / দেখা |
    | Update | `UPDATE` | DML | বিদ্যমান record পরিবর্তন করা |
    | Delete | `DELETE` | DML | record মুছে ফেলা |

    একটি Student টেবিলে চারটি কাজ
    ```sql
    -- CREATE : নতুন ছাত্র যোগ
    INSERT INTO Student (roll, name, dept) VALUES (101, 'Karim', 'CSE');

    -- READ   : তথ্য দেখা
    SELECT * FROM Student WHERE dept = 'CSE';

    -- UPDATE : বিভাগ পরিবর্তন
    UPDATE Student SET dept = 'EEE' WHERE roll = 101;

    -- DELETE : ছাত্র বাদ দেওয়া
    DELETE FROM Student WHERE roll = 101;
    ```

    বাস্তব উদাহরণ — একটি ব্যাংকিং অ্যাপ
    ```
       Create : নতুন অ্যাকাউন্ট খোলা
       Read   : ব্যালেন্স দেখা, স্টেটমেন্ট বের করা
       Update : ঠিকানা বা মোবাইল নম্বর পরিবর্তন
       Delete : অ্যাকাউন্ট বন্ধ করা
    ```

    Points to note
    - ওয়েব API-তে CRUD সাধারণত HTTP method-এর সাথে মেলে: `POST` = Create, `GET` = Read, `PUT`/`PATCH` = Update, `DELETE` = Delete.
    - বাস্তব সিস্টেমে প্রকৃত `DELETE` প্রায়ই এড়িয়ে চলা হয়; বদলে `is_active = 0` সেট করা হয় — একে `soft delete` বলে, যাতে পুরোনো রেকর্ড নিরীক্ষার জন্য থেকে যায়।
    - `UPDATE` ও `DELETE`-এ `WHERE` দিতে ভুলে গেলে **পুরো টেবিলের সব row** বদলে বা মুছে যায় — এটি সবচেয়ে সাধারণ ও ভয়ংকর ভুল।

12. **Main components of SQL are DDL (Data definition Language), DML (Data Manipulation Language) and DCL (Data Control Language). Give some examples of DDL, DML and DCL commands.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 988-989 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

    Answer: SQL-এর কমান্ডগুলো কাজের ধরন অনুযায়ী কয়েকটি পরিবারে ভাগ করা হয়।

    ![SQL commands classification diagram showing the categories DDL, DML, DCL, TCL and DQL with the statements that belong to each](images/sql-command-types.webp)

    *SQL command families and the statements in each. (Diagram: GeeksforGeeks, "SQL Commands".)*

    | Category | Full form | Purpose | Example commands |
    |---|---|---|---|
    | DDL | Data Definition Language | Defines and changes structures | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` |
    | DML | Data Manipulation Language | Changes the data inside tables | `INSERT`, `UPDATE`, `DELETE` |
    | DQL | Data Query Language | Retrieves data | `SELECT` |
    | DCL | Data Control Language | Manages user privileges | `GRANT`, `REVOKE` |
    | TCL | Transaction Control Language | Manages transactions | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |

    Examples of each
    ```sql
    -- DDL : structure
    CREATE TABLE employees (
        employee_id INT PRIMARY KEY,
        first_name  VARCHAR(50),
        hire_date   DATE
    );
    ALTER TABLE employees ADD department VARCHAR(30);
    DROP TABLE employees;

    -- DML : data
    INSERT INTO employees (first_name, department) VALUES ('Jane', 'HR');
    UPDATE employees SET department = 'IT' WHERE employee_id = 1;
    DELETE FROM employees WHERE employee_id = 1;

    -- DQL : reading
    SELECT first_name, hire_date FROM employees
    WHERE department = 'Sales' ORDER BY hire_date DESC;

    -- DCL : permissions
    GRANT SELECT, UPDATE ON employees TO user_name;
    REVOKE UPDATE ON employees FROM user_name;
    ```

    TCL — why it exists
    ```sql
    BEGIN TRANSACTION;
        UPDATE employees SET department = 'Marketing' WHERE department = 'Sales';
        SAVEPOINT before_update;
        UPDATE employees SET department = 'IT' WHERE department = 'HR';
        ROLLBACK TO SAVEPOINT before_update;   -- undo only the second update
    COMMIT;
    ```
    A transaction groups several tasks into one unit: it begins with a task and ends only when every task in the group has completed successfully.

    Points to note
    - DDL and DCL **auto-commit**; DML does not — which is exactly why TCL exists. A money transfer must either complete both updates or neither.
    - `SAVEPOINT` lets you undo part of a transaction without throwing away all of it.

13. **How to find duplicate data in database? Explain DDL and DML.** *[RAKUB Assistant Database Administrator 2020 compact it 1017-1018 (ET: E-Zone)]*

    Answer: **Finding duplicate data**

    Duplicates are found by grouping rows on the column that should be unique, then keeping only the groups that appear more than once.
    ```sql
    SELECT name, COUNT(*) AS cnt
    FROM Employee
    GROUP BY name
    HAVING COUNT(*) > 1;
    ```
    - `GROUP BY` collects rows with the same value into one group, and `HAVING COUNT(*) > 1` keeps only the groups appearing more than once — the duplicates.
    - `HAVING` is used rather than `WHERE`, because `WHERE` filters individual rows **before** grouping, and `COUNT(*)` does not exist at that stage.

    Dry run
    ```
       Employee                    Result
       emp_id | name               name  | cnt
       -------+-------             ------+----
         1    | Karim              Karim |  2
         2    | Rahim
         3    | Karim      <- duplicate
         4    | Jolil
    ```

    Duplicates across several columns
    ```sql
    SELECT name, dept_id, COUNT(*)
    FROM Employee
    GROUP BY name, dept_id
    HAVING COUNT(*) > 1;
    ```

    Deleting duplicates, keeping the lowest id
    ```sql
    DELETE FROM Employee
    WHERE emp_id NOT IN (
        SELECT MIN(emp_id) FROM (SELECT * FROM Employee) AS t
        GROUP BY name
    );
    ```

    **DDL and DML**

    | Point | DDL | DML |
    |---|---|---|
    | Full form | Data Definition Language | Data Manipulation Language |
    | Acts on | The structure of database objects | The data rows inside tables |
    | Commands | `CREATE`, `ALTER`, `DROP`, `TRUNCATE` | `INSERT`, `UPDATE`, `DELETE` |
    | Auto-commit | Yes, immediately | No — can be rolled back |
    | `WHERE` clause | Not used | Commonly used |

    ```sql
    CREATE TABLE Employee (emp_id INT PRIMARY KEY, name VARCHAR(50));  -- DDL
    INSERT INTO Employee VALUES (1, 'Karim');                          -- DML
    ```

14. **(a) How can you revoke permissions from a database table? Give SQL command for it.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1136-1138 (ET: N/A)]*

    Answer: Permissions are withdrawn with `REVOKE`, the `DCL` (Data Control Language) command that is the opposite of `GRANT`. DCL is the SQL family that manages user privileges and access to database objects.

    ```sql
    REVOKE UPDATE, DELETE ON Employee FROM 'username';
    ```
    `REVOKE` withdraws a specific privilege that was earlier granted, without deleting the user account itself.

    General syntax
    ```sql
    REVOKE <privilege_list> ON <object> FROM <user_or_role>;
    ```

    Worked sequence
    ```sql
    -- 1. the privilege is given
    GRANT SELECT, INSERT, UPDATE, DELETE ON Employee TO 'clerk_user';

    -- 2. later, write access is taken back; read access stays
    REVOKE INSERT, UPDATE, DELETE ON Employee FROM 'clerk_user';

    -- 'clerk_user' can now only run SELECT on Employee.

    -- 3. remove everything on that table
    REVOKE ALL PRIVILEGES ON Employee FROM 'clerk_user';
    ```

    Privileges that can be granted or revoked
    ```
       SELECT       - read rows
       INSERT       - add rows
       UPDATE       - change rows
       DELETE       - remove rows
       ALL          - every privilege on that object
       GRANT OPTION - the right to pass the privilege on to others
    ```

    Points to note
    - `REVOKE` only removes permission. To delete the account entirely use `DROP USER 'username';`.
    - If the user held `WITH GRANT OPTION` and passed the privilege to others, revoking it may also revoke it from them — a `cascading revoke`.
    - This supports the `principle of least privilege`: every user should hold only the permissions their job actually requires, and nothing more.

15. **(c) Differentiate between “delete from” and “drop table” SQL statement.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1136-1138 (ET: N/A)]*

    Answer: The difference is scale — `DELETE FROM` removes **rows**, while `DROP TABLE` removes the **whole table** including its structure.

    | Aspect | DELETE FROM | DROP TABLE |
    |---|---|---|
    | What it removes | Chosen rows | The whole table, data and structure |
    | Command type | **DML** | **DDL** |
    | `WHERE` clause | Supported | Not needed |
    | Table structure | **Kept** | **Removed** |
    | Rollback | Possible before commit | Auto-commits; cannot be rolled back |
    | Speed | Generally slower for large deletions | — |
    | Indexes & constraints | Kept | Removed with the table |

    Side by side
    ```sql
    DELETE FROM employee WHERE employee_id = 5;
        -- only employee 5 is removed
        -- the employee table still exists with its other rows

    DELETE FROM employee;
        -- every row removed, table still exists but is empty
        -- can be undone with ROLLBACK before COMMIT

    DROP TABLE employee;
        -- the employee table itself is gone
        -- SELECT * FROM employee;  -> ERROR: table does not exist
    ```

    Where `TRUNCATE` fits in
    ```
       DELETE FROM  -> removes chosen rows  (table stays, undoable, filterable)
       TRUNCATE     -> empties the table    (table stays, fast, not undoable)
       DROP TABLE   -> removes the table    (structure gone too)
    ```

    Points to note
    - A `DROP TABLE` fails if another table references it through a foreign key, unless that constraint is removed first.
    - Use `DROP TABLE IF EXISTS employee;` in scripts, so the command does not raise an error when the table is already absent.

16. **Write an SQL query to insert a tuple in the table: Employee (ID, Name, Designation, and Salary).** *[NESCO Assistant Manager (MIS & ICT) 2018 compact it 1177 (ET: N/A)]*

    Answer: A `tuple` is the relational-model word for a row, so this asks for an `INSERT` statement — a `DML` command.

    ```sql
    INSERT INTO Employee (ID, Name, Designation, Salary)
    VALUES (101, 'Karim', 'Officer', 45000);
    ```

    How the statement is built
    ```
       INSERT INTO  Employee                          <- which table
                    (ID, Name, Designation, Salary)   <- which columns
       VALUES       (101, 'Karim', 'Officer', 45000); <- matching values
                     ^      ^                  ^
                   number  text in quotes    number, no quotes
    ```
    The column list and the value list must line up one-to-one, in the same order.

    Result
    ```
       ID  | Name  | Designation | Salary
       ----+-------+-------------+-------
       101 | Karim | Officer     | 45000
    ```

    Other valid forms
    ```sql
    -- without the column list: a value for EVERY column, in table order
    INSERT INTO Employee VALUES (101, 'Karim', 'Officer', 45000);

    -- several tuples in one statement
    INSERT INTO Employee (ID, Name, Designation, Salary) VALUES
    (101, 'Karim', 'Officer', 45000),
    (102, 'Rahim', 'Senior Officer', 60000),
    (103, 'Salma', 'Manager', 85000);

    -- copy tuples from another table
    INSERT INTO Employee_Backup SELECT * FROM Employee;
    ```

    Points to note
    - Naming the columns explicitly is the safer habit: the statement keeps working even if someone later adds a new column.
    - Text and date values need **single quotes**; numeric values do not.
    - The insert fails if `ID = 101` already exists, because the primary key must stay unique.

17. **Construct a database table “Customer”, Where CustomerID is primary key of the table.** *[Jiban Bima Corporation Assistant Programmer 2018 compact it 1211 (ET: N/A)]*
   | CustomerID | CustomerName | Address | PostCode |
   |---|---|---|---|
   | 1 | Sakib | Khulna | 1212 |
   | 2 | Tamim | Barisal | 2100 |
   | 3 | Musfiq | Dhaka | 1205 |

    Answer:
    ```sql
    CREATE TABLE Customer (
        CustomerID   INT PRIMARY KEY,
        CustomerName VARCHAR(50) NOT NULL,
        Address      VARCHAR(50),
        PostCode     VARCHAR(10)
    );

    INSERT INTO Customer VALUES (1, 'Sakib', 'Khulna', '1212');
    INSERT INTO Customer VALUES (2, 'Tamim', 'Barisal', '2100');
    INSERT INTO Customer VALUES (3, 'Musfiq', 'Dhaka', '1205');
    ```

    Why each column is declared that way
    - `CustomerID INT PRIMARY KEY` — as the question requires. `PRIMARY KEY` automatically makes it `UNIQUE` and `NOT NULL`, so no two customers share an id and none is left blank.
    - `CustomerName VARCHAR(50) NOT NULL` — a variable-length string; `NOT NULL` makes the name compulsory.
    - `Address VARCHAR(50)` — optional, so `NULL` is allowed.
    - `PostCode VARCHAR(10)` — stored as **text**, not `INT`. A post code is an identifier, not a quantity: we never add post codes together, and a leading zero such as `0512` would be lost if it were numeric.

    Checking the result
    ```sql
    SELECT * FROM Customer;
    ```
    ```
       CustomerID | CustomerName | Address | PostCode
       -----------+--------------+---------+---------
            1     | Sakib        | Khulna  | 1212
            2     | Tamim        | Barisal | 2100
            3     | Musfiq       | Dhaka   | 1205
    ```

    What the primary key prevents
    ```sql
    INSERT INTO Customer VALUES (1, 'Mashrafe', 'Narail', '7500');
        -> ERROR: Duplicate entry '1' for key 'PRIMARY'

    INSERT INTO Customer VALUES (NULL, 'Mashrafe', 'Narail', '7500');
        -> ERROR: Column 'CustomerID' cannot be null
    ```

    Points to note
    - All three rows can be inserted in a single `INSERT ... VALUES (...),(...),(...)` statement, which is faster than three separate ones.

18. **What are the difference among DDL, DML and DCL?** *[NWPGCL Assistant Engineer (CSE) 2018 compact it 1213 (ET: N/A)]*

    Answer: The three differ in **what they act on**: DDL acts on the structure, DML on the data, and DCL on the users.

    ![SQL commands classification diagram showing the categories DDL, DML, DCL, TCL and DQL with the statements that belong to each](images/sql-command-types.webp)

    *The SQL command families. (Diagram: GeeksforGeeks, "SQL Commands".)*

    | Point | DDL | DML | DCL |
    |---|---|---|---|
    | Full form | Data Definition Language | Data Manipulation Language | Data Control Language |
    | Purpose | Defines and changes structures | Changes the data inside tables | Manages user privileges and access |
    | Commands | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` | `INSERT`, `UPDATE`, `DELETE` | `GRANT`, `REVOKE` |
    | Acts on | Tables, views, indexes | Rows inside tables | Users and roles |
    | Auto-commit | Yes, immediately | No — can be rolled back | Yes |
    | `WHERE` clause | Not used | Commonly used | Not used |
    | Used by | Database designer / DBA | Application and end users | DBA |

    Examples side by side
    ```sql
    -- DDL : build the structure
    CREATE TABLE employees (
        employee_id INT PRIMARY KEY,
        first_name  VARCHAR(50),
        hire_date   DATE
    );
    ALTER TABLE employees ADD department VARCHAR(30);
    DROP TABLE employees;

    -- DML : work with the data
    INSERT INTO employees (first_name, department) VALUES ('Jane', 'HR');
    UPDATE employees SET department = 'IT' WHERE employee_id = 1;
    DELETE FROM employees WHERE employee_id = 1;

    -- DCL : control who may do the above
    GRANT SELECT, UPDATE ON employees TO user_name;
    REVOKE UPDATE ON employees FROM user_name;
    ```

    Points to note
    - Two more families complete the picture: `DQL` (`SELECT`, for reading data) and `TCL` (`COMMIT`, `ROLLBACK`, `SAVEPOINT`, for transactions).
    - TCL exists precisely because DML is **not** auto-committed — a bank transfer must either finish both updates or neither.
    - Easy way to remember: DDL = the **container**, DML = the **contents**, DCL = the **keys to the door**.

19. **Explain the distinct filtering behaviors of a WHERE clause versus a HAVING clause within a SQL statement containing an aggregate execution layout.** *[RAKUB Assistant Network Engineer 05-06-2026]*

    Answer: `WHERE` filters individual **rows before** any grouping or aggregation takes place, whereas `HAVING` filters summary **groups after** aggregation and the `GROUP BY` clause have been evaluated.

    | Feature | WHERE Clause | HAVING Clause |
    |---|---|---|
    | Execution order | Evaluated **before** `GROUP BY` and aggregate functions | Evaluated **after** `GROUP BY` and aggregate functions |
    | Filtering target | Filters individual table rows (records) | Filters aggregated groups of rows |
    | Aggregate functions | **Cannot** contain them (`SUM`, `AVG`, `COUNT` are invalid here) | **Can** and typically does (`HAVING COUNT(*) > 5`) |
    | Usage with GROUP BY | Can be used with or without it | Usually used only together with it |
    | Index usage | Can use indexes to speed up row retrieval | Cannot use row indexes; works on already computed aggregates |

    The order SQL actually executes its clauses
    ```
       1. FROM      - pick the tables
       2. WHERE     - throw away rows            <- individual rows
       3. GROUP BY  - bundle the survivors into groups
       4. HAVING    - throw away whole groups    <- groups
       5. SELECT    - choose the columns
       6. ORDER BY  - sort the result
       7. LIMIT     - cut the result short
    ```
    This order explains everything: `WHERE` runs at step 2, when groups do not yet exist, which is exactly why `COUNT(*)` cannot appear in it.

    Example
    ```sql
    SELECT department, COUNT(*) AS emp_count
    FROM employees
    WHERE salary > 30000          -- filters individual rows BEFORE grouping
    GROUP BY department
    HAVING COUNT(*) > 5;          -- filters groups AFTER aggregation
    ```

    Dry run
    ```
       employees
       name  | department | salary
       ------+------------+-------
       Karim |  IT        | 45000
       Rahim |  IT        | 25000   <- removed by WHERE (salary too low)
       Jolil |  IT        | 50000
       Salma |  HR        | 60000

       After WHERE    : Karim(IT), Jolil(IT), Salma(HR)
       After GROUP BY : IT -> 2 rows ,  HR -> 1 row
       After HAVING   : both groups removed, neither has more than 5
    ```

    Points to note
    - Put a condition in `WHERE` whenever you can. It removes rows early, so fewer rows reach the grouping stage and the query runs faster. Only a condition on an **aggregate value** belongs in `HAVING`.
    - `WHERE salary > 30000` and `HAVING AVG(salary) > 30000` answer completely different questions: the first is about each employee, the second about each department's average.

## Transaction Management & ACID Properties (17)

1. **Explain the concept of ACID properties in a database transaction. Describe how each property—Atomicity, Consistency, Isolation, and Durability—ensures the reliability and integrity of a database system.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1425 (ET: E-Zone)]*

Answer: A `transaction` is a single logical unit of work made up of one or more SQL statements, which must either complete entirely or have no effect at all. The `ACID` properties are the four guarantees a DBMS gives about every transaction.

   The standard example used throughout
   ```sql
   BEGIN;
   UPDATE Account SET balance = balance - 5000 WHERE acc_no = 'A101';   -- debit
   UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A102';   -- credit
   COMMIT;
   ```

   `A — Atomicity` (all or nothing)
   - A transaction is `indivisible` — either every statement takes effect, or none does. A crash after the debit but before the credit is `undone` during recovery, so money is never destroyed by a failure.
   - Implemented via the `transaction log` and `undo` mechanism: `COMMIT` makes the unit permanent, `ROLLBACK` reverses all of it.

   `C — Consistency` (valid state to valid state)
   - A transaction moves the database from one `consistent` state to another — every constraint (PK, FK, CHECK, NOT NULL) and business rule holds before and after. If `CHECK (balance >= 0)` would be violated, the whole transaction is rejected. Enforced jointly by the DBMS's constraints and by correctly written transactions.

   `I — Isolation` (concurrent transactions do not interfere)
   - Transactions running at the same time must produce the same result as if they had run `one after another` — a property called `serializability`.
   - Without it, three classic problems occur:
     - `Dirty read` — reading data another transaction wrote but has not committed.
     - `Non-repeatable read` — reading the same row twice and getting different values.
     - `Phantom read` — re-running a query and finding new rows that were not there before.
   - Implemented by `locking` (two-phase locking) or by `MVCC` (multi-version concurrency control).

   The four SQL isolation levels

   | Level | Dirty read | Non-repeatable read | Phantom read |
   |---|---|---|---|
   | Read Uncommitted | Possible | Possible | Possible |
   | Read Committed | Prevented | Possible | Possible |
   | Repeatable Read | Prevented | Prevented | Possible |
   | `Serializable` | Prevented | Prevented | Prevented |

   - Higher isolation costs concurrency. Most systems default to `Read Committed`; MySQL InnoDB uses `Repeatable Read`.

   `D — Durability` (committed means permanent)
   - Once a transaction has committed, its changes `survive` any subsequent failure — power loss, crash, or disk error.
   - Implemented by `write-ahead logging`: the log record is forced to stable storage `before` the data page is written, so recovery can `redo` any committed change that had not yet reached the data files.
   - Supported further by checkpoints, backups and replication.

   How the four fit together
   ```
   Atomicity   : all or nothing            -> protects against FAILURE mid-transaction
   Consistency : valid state to valid state -> protects the RULES of the data
   Isolation   : as if run one at a time    -> protects against CONCURRENCY
   Durability  : committed is permanent     -> protects against CRASH after commit
   ```

   - Trade-off: strict isolation costs concurrency, which is why NoSQL systems often relax these guarantees to `BASE` (Basically Available, Soft state, Eventual consistency) for scale.

   The four guarantees
   ![The four ACID properties of a database transaction — atomicity, consistency, isolation and durability — each illustrated with what it guarantees about the transaction](images/acid-properties.webp)

   ***A — Atomicity:** all of the transaction happens or none of it does. **C — Consistency:** the database moves from one valid state to another, with every constraint still satisfied. **I — Isolation:** concurrent transactions do not see each other's half-finished work. **D — Durability:** once committed, the change survives a crash. The classic bank transfer needs all four: debit and credit must happen together, the total must not change, a second transfer must not read the gap between them, and the result must survive a power cut. (Diagram: GeeksforGeeks, "ACID Properties in DBMS".)*

2. **How many process of Transaction complete?** *[BREB Assistant Programmer (AP) 21.02.2025 compact it 1336 (ET: N/A)]*

Answer: A transaction passes through `five` states, from the moment it begins to the moment it ends.

   The state diagram

   ASCII form, as drawn in an examination
   ```
                       +-----------+
         BEGIN ------->|  ACTIVE   |
                       +-----+-----+
                       /           \
          last statement            error
                     /                 \
          +----------v--------+     +---v------+
          | PARTIALLY         |     |  FAILED  |
          | COMMITTED         |     +----+-----+
          +----------+--------+          |
                     |                   | rollback
          written to disk                |
                     |             +-----v-----+
          +----------v--------+    |  ABORTED  |
          |    COMMITTED      |    +-----------+
          +-------------------+
   ```

   The five states

   1. `Active`
   - The transaction is executing. This is the initial state, and it remains active while its statements run. All changes so far are held in buffers and are not yet permanent.

   2. `Partially Committed`
   - The `final statement` has executed, but the changes are still in memory and have not been written to disk. The transaction is not yet safe: a crash at this moment still loses it.

   3. `Committed`
   - The changes have been written permanently to stable storage. The transaction is complete and `cannot be rolled back`. This is where `durability` takes effect.

   4. `Failed`
   - An error has made normal execution impossible — a constraint violation, a deadlock, a system crash, or an explicit abort.

   5. `Aborted (Terminated)`
   - The rollback has finished and the database has been restored to the state it was in before the transaction started. The transaction may then be `restarted` (if the failure was transient, such as a deadlock) or `killed` (if it was a logic error).

   The SQL statements that move between the states
   ```sql
   BEGIN;                    -- enters the Active state
   UPDATE Account SET balance = balance - 5000 WHERE acc_no = 'A101';
   UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A102';
   SAVEPOINT after_transfer;  -- an intermediate marker
   COMMIT;                    -- Partially Committed -> Committed
   -- or
   ROLLBACK;                  -- Failed -> Aborted
   ROLLBACK TO after_transfer;-- undo part of the work, stay Active
   ```

   The point worth stating
   - The distinction between `Partially Committed` and `Committed` is where the whole recovery mechanism lives. Until the log record reaches stable storage, the transaction can still be lost; after it does, the DBMS is obliged to reproduce it even after a crash. That transition is what `write-ahead logging` exists to make safe.
   - Note that a transaction can `only` reach Committed from Partially Committed, and once Committed it can never move again — which is precisely what durability means.

3. **ACID এর প্রোপার্টি কি?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1450 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) `ACID` stands for `Atomicity, Consistency, Isolation, Durability` — the four properties that every database transaction must guarantee.

   Example used throughout — a bank transfer
   ```sql
   BEGIN;
   UPDATE Account SET balance = balance - 5000 WHERE acc_no = 'A101';
   UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A102';
   COMMIT;
   ```

   `A — Atomicity`
   - All or nothing. Either every statement in the transaction takes effect, or none does.
   - If the system fails after the debit but before the credit, the debit is `undone`. Money is never lost to a crash.
   - Implemented by the transaction log's `undo` records, with `COMMIT` and `ROLLBACK` as the controls.

   `C — Consistency`
   - The database moves from one `valid` state to another. Every constraint — primary key, foreign key, CHECK, NOT NULL — and every business rule holds before and after.
   - Here, the total money across the two accounts must be unchanged. A `CHECK (balance >= 0)` violation causes the whole transaction to be rejected.

   `I — Isolation`
   - Concurrent transactions must produce the same result as if they had run `one after another`.
   - Without it: `dirty read` (reading uncommitted data), `non-repeatable read` (the same row changing between two reads) and `phantom read` (new rows appearing).
   - Implemented by locking or MVCC, and controlled by the four isolation levels: Read Uncommitted, Read Committed, Repeatable Read and Serializable.

   `D — Durability`
   - Once committed, the changes `survive` any later failure — power loss, crash or disk error.
   - Implemented by `write-ahead logging`: the log record reaches stable storage before the data page does, so recovery can redo any committed change.

   Summary

   | Property | Guarantee | Protects against | Implemented by |
   |---|---|---|---|
   | `Atomicity` | All or nothing | Failure mid-transaction | Log, undo, ROLLBACK |
   | `Consistency` | Valid state to valid state | Invalid data | Constraints and correct application logic |
   | `Isolation` | As if run one at a time | Concurrency problems | Locking, MVCC |
   | `Durability` | Committed is permanent | Crash after commit | Write-ahead log, checkpoints |

   - The four are needed `together`. A bank transfer without atomicity loses money, without consistency produces invalid balances, without isolation lets another transaction read a half-finished transfer, and without durability loses a committed deposit in a power cut.

   ACID-এর চারটি ধর্ম
   ![The ACID properties — atomicity, consistency, isolation and durability — shown with what each one guarantees](images/acid-properties.webp)

   ***Atomicity** — সব হবে, নয়তো কিছুই হবে না। **Consistency** — লেনদেনের আগে ও পরে ডাটাবেস বৈধ অবস্থায় থাকবে। **Isolation** — একসঙ্গে চলা লেনদেনগুলো একে অপরের অসম্পূর্ণ কাজ দেখবে না। **Durability** — কমিট হয়ে গেলে বিদ্যুৎ চলে গেলেও তথ্য থাকবে। (Diagram: GeeksforGeeks, "ACID Properties in DBMS".)*

4. **(খ) Transaction কী? Transaction Management এর ACID properties সমূহ বর্ণনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 415 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.)

   What a transaction is
   - A `transaction` is a single logical unit of work consisting of one or more SQL statements, which must either complete `entirely` or have `no effect at all`.
   - It is the unit at which the database guarantees correctness. The classic example is a bank transfer, in which a debit and a credit must succeed or fail together.
   ```sql
   BEGIN;
   UPDATE Account SET balance = balance - 5000 WHERE acc_no = 'A101';
   UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A102';
   COMMIT;
   ```
   - A transaction passes through five states: `Active` → `Partially Committed` → `Committed`, or `Active` → `Failed` → `Aborted`.

   The ACID properties

   `Atomicity`
   - The transaction is `indivisible` — all of it happens or none of it does.
   - If the system crashes between the debit and the credit, the debit is undone during recovery, so money is never destroyed.
   - Implemented by the transaction log's undo records; controlled by `COMMIT` and `ROLLBACK`.

   `Consistency`
   - The database moves from one `valid` state to another. Every integrity constraint and business rule holds before and after the transaction.
   - In the transfer, the total across both accounts must be unchanged. A violation of `CHECK (balance >= 0)` aborts the whole transaction.
   - Enforced jointly by the DBMS constraints and by correctly written application logic.

   `Isolation`
   - Concurrent transactions must behave as though they ran `one after another` — the property called `serializability`.
   - Without it, three problems appear: `dirty read`, `non-repeatable read` and `phantom read`.
   - Implemented by two-phase locking or by MVCC. The SQL standard defines four isolation levels:

   | Level | Dirty read | Non-repeatable read | Phantom |
   |---|---|---|---|
   | Read Uncommitted | Possible | Possible | Possible |
   | Read Committed | No | Possible | Possible |
   | Repeatable Read | No | No | Possible |
   | Serializable | No | No | No |

   `Durability`
   - Once `COMMIT` returns, the changes are permanent and survive any later crash.
   - Implemented by `write-ahead logging` — the log record reaches stable storage before the data page — together with checkpoints, backups and replication.

   How they work together
   ```
   Atomicity   -> protects against a failure in the middle
   Consistency -> protects the rules of the data
   Isolation   -> protects against interference from other transactions
   Durability  -> protects against a crash after commit
   ```

   The trade-off worth stating
   - Strict isolation costs concurrency (locks make transactions wait), which is why many distributed/NoSQL systems relax ACID to `BASE` (Basically Available, Soft state, Eventual consistency) for scale — a trade banks cannot accept for financial data.

   প্রতিটি ধর্ম কী নিশ্চিত করে
   ![Atomicity, consistency, isolation and durability illustrated as the four guarantees a DBMS makes about a transaction](images/acid-properties.webp)

   *Transaction হলো একগুচ্ছ কাজের এমন একটি একক, যা ডাটাবেসের দৃষ্টিতে **অবিভাজ্য**। ACID সেই এককের চারটি প্রতিশ্রুতি। (Diagram: GeeksforGeeks, "ACID Properties in DBMS".)*

5. **Case Study type Database-related problem (Solve: ACID)** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 321 (ET: N/A)]*

Answer: The case study was not printed, so the standard ACID case study — a bank transfer — is worked through in full, which is what these questions invariably present.

   The scenario
   > Karim transfers 5,000 taka from account A101 to account A102. A101 holds 20,000 and A102 holds 8,000. Explain how the DBMS guarantees correctness.

   The transaction
   ```sql
   BEGIN;
   UPDATE Account SET balance = balance - 5000 WHERE acc_no = 'A101';   -- step 1
   UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A102';   -- step 2
   COMMIT;
   ```

   `Problem 1 — the system crashes after step 1`
   ```
   A101 = 15000   (debited)
   A102 =  8000   (not yet credited)
   Total = 23000, but it was 28000 -> 5000 taka has vanished
   ```
   - `Atomicity` solves it. The transaction never committed, so during recovery the DBMS reads the undo log and reverses step 1. A101 returns to 20,000 and the customer simply retries.

   `Problem 2 — the account would go negative`
   ```
   Karim tries to transfer 25000 from an account holding 20000
   ```
   - `Consistency` solves it. The constraint `CHECK (balance >= 0)` is violated by step 1, so the DBMS aborts the entire transaction. The database is never left in an invalid state.
   ```sql
   ALTER TABLE Account ADD CONSTRAINT chk_bal CHECK (balance >= 0);
   ```

   `Problem 3 — another transaction reads the half-finished transfer`
   ```
   T1: debit A101 (15000)  ...
   T2: reads A101 = 15000 and A102 = 8000, reports a total of 23000
   T1: credit A102, COMMIT
   ```
   - T2 saw money that momentarily existed nowhere. This is a `dirty read` if T1 had not committed.
   - `Isolation` solves it. At `Read Committed` or above, T2 cannot see T1's uncommitted changes; at `Serializable`, the two behave exactly as though they had run one after the other.

   `Problem 4 — power failure immediately after COMMIT`
   ```
   COMMIT returns to the user, then the server loses power
   ```
   - `Durability` solves it. `Write-ahead logging` forced the log record to disk `before` COMMIT returned, so on restart the DBMS `redoes` the change from the log. The customer's receipt is honoured.

   The complete solution
   ```sql
   BEGIN;

   UPDATE Account SET balance = balance - 5000 WHERE acc_no = 'A101';
   -- constraint CHECK (balance >= 0) fires here if funds are insufficient

   UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A102';

   INSERT INTO Transaction_Log (acc_no, txn_type, amount, txn_time)
   VALUES ('A101', 'Transfer Out', 5000, NOW()),
          ('A102', 'Transfer In',  5000, NOW());

   COMMIT;
   ```

   Which property answers which failure

   | What goes wrong | Property that prevents it | Mechanism |
   |---|---|---|
   | Crash between the two updates | `Atomicity` | Undo log, ROLLBACK |
   | Balance would go negative | `Consistency` | CHECK constraint |
   | Another user reads a half-done transfer | `Isolation` | Locking or MVCC |
   | Power cut just after COMMIT | `Durability` | Write-ahead log, redo |

   - The lesson the case study is designed to teach: all four are needed `simultaneously`. Removing any one of them makes the system unusable for money.

6. **What are the ACID properties of transaction to ensure data reliability and integrity?** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 472 (ET: N/A)]*

Answer: The `ACID` properties are the four guarantees a DBMS gives about every transaction, and together they are what make a database trustworthy for data such as money and medical records.

   `Atomicity` — all or nothing
   - A transaction is `indivisible`: either every one of its statements takes effect, or none does.
   - Reliability role: a failure in the middle can never leave the data half-changed.
   ```sql
   BEGIN;
   UPDATE Account SET balance = balance - 5000 WHERE acc_no = 'A101';
   -- crash here
   UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A102';
   COMMIT;
   ```
   - Recovery reads the undo log and reverses the debit, so the 5,000 taka is not lost.

   `Consistency` — valid state to valid state
   - Every integrity constraint and business rule holds before the transaction starts and after it finishes.
   - Reliability role: the data can never become invalid, whatever the application does.
   ```sql
   CHECK (balance >= 0)          -- an overdraft is rejected, aborting the transaction
   FOREIGN KEY (dept_id) ...     -- an order cannot reference a customer who does not exist
   ```

   `Isolation` — as if run one at a time
   - Concurrent transactions produce the same result as some serial order of them.
   - Reliability role: one user's half-finished work is never visible to another.
   - The three problems it prevents:
   ```
   Dirty read          : T2 reads data T1 wrote but has not committed
   Non-repeatable read : T2 reads the same row twice and gets different values
   Phantom read        : T2 repeats a query and finds new rows
   ```
   - Implemented by two-phase locking or MVCC, and tuned through the four isolation levels.

   `Durability` — committed means permanent
   - Once `COMMIT` returns, the changes survive any subsequent crash, power failure or disk error.
   - Reliability role: a customer holding a receipt can rely on the transaction having happened.
   - Implemented by `write-ahead logging`: the log record is forced to stable storage before COMMIT returns, so recovery can `redo` the change.

   Summary

   | Property | Guarantee | Failure it prevents | Mechanism |
   |---|---|---|---|
   | Atomicity | All or nothing | Partial update after a crash | Undo log, ROLLBACK |
   | Consistency | Valid to valid | Invalid or corrupt data | Constraints, triggers |
   | Isolation | As if serial | Interference between users | Locking, MVCC |
   | Durability | Permanent once committed | Losing committed work | Write-ahead log, redo |

   Why all four are needed together
   - Drop `atomicity` and money disappears in a crash; drop `consistency` and balances go negative; drop `isolation` and two ATMs withdraw the same funds twice; drop `durability` and a committed deposit is lost in a power cut. No three are sufficient.
   - The cost is performance (mainly from isolation), which is why some distributed systems adopt `BASE` instead — eventual rather than immediate consistency, for availability and scale.

   What keeps the data reliable
   ![The four ACID properties of transactions with their guarantees](images/acid-properties.webp)

   *Atomicity is enforced by the **log and rollback**, consistency by **constraints and triggers**, isolation by **locking or MVCC**, and durability by **write-ahead logging and flushing to disk at commit**. Each letter has a concrete mechanism behind it. (Diagram: GeeksforGeeks, "ACID Properties in DBMS".)*

7. **(a) What is ACID mean in database system?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 492 (ET: N/A)]*

Answer: `ACID` is the set of four properties that a database transaction must satisfy: `Atomicity, Consistency, Isolation and Durability`.

   A `transaction` is a single logical unit of work made of one or more SQL statements, which must either complete entirely or have no effect at all.

   `A — Atomicity`
   - All or nothing. The transaction is indivisible.
   - If a bank transfer debits one account and the system crashes before crediting the other, the debit is undone during recovery.
   - Implemented by the transaction log's `undo` records; controlled by `COMMIT` and `ROLLBACK`.

   `C — Consistency`
   - The database moves from one `valid` state to another. All integrity constraints and business rules hold both before and after.
   - In a transfer, the total money must be unchanged; a `CHECK (balance >= 0)` violation aborts the whole transaction.

   `I — Isolation`
   - Concurrent transactions behave as though they had run `one after another`.
   - Prevents `dirty reads`, `non-repeatable reads` and `phantom reads`.
   - Implemented by locking or MVCC; tuned by the four isolation levels — Read Uncommitted, Read Committed, Repeatable Read, Serializable.

   `D — Durability`
   - Once committed, the changes survive any later crash or power failure.
   - Implemented by `write-ahead logging`, where the log record reaches stable storage before COMMIT returns.

   Illustration
   ```sql
   BEGIN;
   UPDATE Account SET balance = balance - 5000 WHERE acc_no = 'A101';
   UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A102';
   COMMIT;
   ```
   ```
   Atomicity   : both updates happen, or neither does
   Consistency : total money before = total money after
   Isolation   : no other transaction sees the intermediate state
   Durability  : after COMMIT, a power cut cannot undo it
   ```

   Summary

   | Letter | Property | Guarantee |
   |---|---|---|
   | A | Atomicity | All or nothing |
   | C | Consistency | Valid state to valid state |
   | I | Isolation | As if executed serially |
   | D | Durability | Permanent once committed |

   - The term was coined by Theo Härder and Andreas Reuter in 1983, building on Jim Gray's earlier work on transactions.
   - The contrast worth knowing: many NoSQL systems adopt `BASE` — Basically Available, Soft state, Eventual consistency — trading strict ACID guarantees for availability and horizontal scale. That trade is acceptable for a social media feed and unacceptable for a bank ledger.

8. **(গ) ডাটাবেস ট্রানজেকশনের ACID Properties সম্পর্কে লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 626 (ET: N/A)]*

Answer: (Answered in English, as required for IT topics.) A `transaction` is a single logical unit of work that must complete entirely or have no effect at all. The `ACID` properties are the four guarantees the DBMS makes about it.

   `Atomicity` — all or nothing
   - The transaction is indivisible. Either all its statements take effect or none do.
   ```sql
   BEGIN;
   UPDATE Account SET balance = balance - 5000 WHERE acc_no = 'A101';
   -- crash here
   UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A102';
   COMMIT;
   ```
   - Recovery reads the `undo log` and reverses the debit, so no money is lost.

   `Consistency` — valid state to valid state
   - Every integrity constraint and business rule holds before and after the transaction.
   - The total money in the two accounts must be unchanged. A `CHECK (balance >= 0)` violation aborts the whole transaction.

   `Isolation` — as if executed one at a time
   - Concurrent transactions must yield the same result as some serial order of them.
   - Prevents three problems:
   ```
   Dirty read          : reading data another transaction has not committed
   Non-repeatable read : the same row gives different values when read twice
   Phantom read        : a repeated query returns rows that were not there before
   ```
   - Implemented by `two-phase locking` or `MVCC`, and controlled by four isolation levels:

   | Level | Dirty | Non-repeatable | Phantom |
   |---|---|---|---|
   | Read Uncommitted | Yes | Yes | Yes |
   | Read Committed | No | Yes | Yes |
   | Repeatable Read | No | No | Yes |
   | Serializable | No | No | No |

   `Durability` — permanent once committed
   - After `COMMIT` returns, the changes survive any crash or power failure.
   - Implemented by `write-ahead logging`: the log record is forced to disk before COMMIT returns, so recovery can `redo` the change.

   Summary

   | Property | Guarantee | Prevents | Mechanism |
   |---|---|---|---|
   | Atomicity | All or nothing | Half-completed work | Undo log, ROLLBACK |
   | Consistency | Valid to valid | Invalid data | Constraints |
   | Isolation | As if serial | Interference | Locks, MVCC |
   | Durability | Permanent | Losing committed work | Write-ahead log, redo |

   - All four are required together. Removing any one makes the database unusable for financial data, which is why relational systems retain ACID while many NoSQL systems relax it to `BASE` for scale.

9. **What do you mean by Rollback and Roll forward?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 682 (ET: N/A)]*

Answer: `Rollback` and `roll forward` are the two recovery operations a DBMS performs after a failure, using the `transaction log`.

   Rollback (UNDO)
   - Reversing the changes made by a transaction, restoring the database to the state it was in before the transaction began.
   - Applied to transactions that were `active but not committed` when the failure occurred, and to any transaction the user explicitly aborts.
   - Uses the `undo` (before-image) records in the log: for each change, the old value is written back.

   ```sql
   BEGIN;
   UPDATE Account SET balance = balance - 5000 WHERE acc_no = 'A101';
   -- an error occurs, or the user changes their mind
   ROLLBACK;                     -- the debit is reversed
   ```

   - Partial rollback with a savepoint
   ```sql
   BEGIN;
   UPDATE Account SET balance = balance - 5000 WHERE acc_no = 'A101';
   SAVEPOINT after_debit;
   UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A999';   -- wrong account
   ROLLBACK TO after_debit;      -- undo only the second statement
   UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A102';   -- correct it
   COMMIT;
   ```

   Roll forward (REDO)
   - Reapplying the changes of transactions that `had committed` before the failure but whose data pages had not yet reached disk.
   - Uses the `redo` (after-image) records in the log: for each change, the new value is written again.
   - This is what makes `durability` real: `COMMIT` only guarantees that the log record is safe, not that the data page was written.

   ```
   Recovery after a crash:
      1. Read the log from the last checkpoint
      2. REDO   every committed transaction   -> roll forward
      3. UNDO   every uncommitted transaction -> rollback
      4. The database is now consistent
   ```

   Comparison

   | Point | Rollback (UNDO) | Roll forward (REDO) |
   |---|---|---|
   | Direction | Backward in time | Forward in time |
   | Applied to | Uncommitted transactions | Committed transactions |
   | Log record used | Before-image (old value) | After-image (new value) |
   | Purpose | Preserve `atomicity` | Preserve `durability` |
   | Triggered by | Error, user abort, deadlock, crash recovery | Crash recovery, restoring from backup |
   | Result | The change never happened | The change is reapplied |

   Roll forward in backup and recovery
   - The other common use: restore last night's full backup, then `roll forward` through the archived logs to bring the database up to the moment just before the failure. This is `point-in-time recovery`.
   ```
   Full backup (Sunday) ---> apply logs Mon, Tue, Wed ---> state at Wednesday 14:32
   ```

   The illustration that ties them together
   ```
   Log:  T1 begin ... T1 commit ... T2 begin ... [CRASH]

   Recovery:
      T1 committed but its pages may not be on disk  -> ROLL FORWARD (redo T1)
      T2 was still active                             -> ROLL BACK (undo T2)
   ```
   - In short: `roll forward makes committed work permanent, rollback makes uncommitted work disappear`. Together they restore the database to a state that satisfies both atomicity and durability.

10. **Describe ACID properties of DBMS.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 860 (ET: N/A)]*

Answer: The `ACID` properties are the four guarantees a DBMS makes about every transaction — a transaction being a single logical unit of work that must complete entirely or not at all.

    `Atomicity`
    - All or nothing. Either every statement of the transaction takes effect or none does.
    - If a bank transfer debits one account and the system crashes before crediting the other, recovery reads the `undo log` and reverses the debit. Money is never destroyed by a failure.
    - Controlled by `COMMIT` and `ROLLBACK`.

    `Consistency`
    - The database moves from one `valid` state to another. Every constraint — primary key, foreign key, CHECK, NOT NULL — and every business rule holds before and after.
    - In a transfer, the total across both accounts must be unchanged. A `CHECK (balance >= 0)` violation aborts the entire transaction.
    - Enforced jointly by the DBMS's constraints and by correctly written application logic.

    `Isolation`
    - Concurrent transactions behave as though they had run `one after another` — the property called `serializability`.
    - Without it three problems arise:
    ```
    Dirty read          : T2 reads what T1 wrote but has not committed
    Non-repeatable read : T2 reads a row twice and gets different values
    Phantom read        : T2 repeats a query and new rows have appeared
    ```
    - Implemented by `two-phase locking` (a growing phase acquiring locks, a shrinking phase releasing them) or by `MVCC`, which gives each transaction a consistent snapshot instead of blocking readers.

    `Durability`
    - Once `COMMIT` returns, the changes are permanent and survive any subsequent crash, power failure or disk error.
    - Implemented by `write-ahead logging`: the log record is forced to stable storage `before` the data page is written and before COMMIT returns, so recovery can `redo` the change.
    - Supported further by checkpoints, backups and replication.

    Worked illustration
    ```sql
    BEGIN;
    UPDATE Account SET balance = balance - 5000 WHERE acc_no = 'A101';
    UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A102';
    COMMIT;
    ```
    ```
    Atomicity   : both updates, or neither
    Consistency : 28000 total before, 28000 total after
    Isolation   : no other session sees the intermediate 23000
    Durability  : a power cut after COMMIT cannot undo it
    ```

    Summary

    | Property | Guarantee | Mechanism |
    |---|---|---|
    | Atomicity | All or nothing | Undo log, ROLLBACK |
    | Consistency | Valid state to valid state | Constraints, triggers |
    | Isolation | As if serial | 2PL or MVCC |
    | Durability | Permanent once committed | Write-ahead log, redo, checkpoints |

    - The cost is concurrency: strict isolation makes transactions wait for locks. That is why many distributed systems relax ACID to `BASE` — Basically Available, Soft state, Eventual consistency — which is acceptable for a social feed but not for a bank ledger.

   The properties in one picture
   ![ACID properties shown as four guarantees a transaction makes](images/acid-properties.webp)

   *Remember them by the bank-transfer story — it demonstrates all four in one example. (Diagram: GeeksforGeeks, "ACID Properties in DBMS".)*

11. **A transaction consists of a sequence of query and/or update statements. SQL statement must be required to end the transaction. List the SQL statements, required to end the transaction and also write their functions.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 984-985 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

Answer: The SQL statements that end a transaction are `COMMIT` and `ROLLBACK`. `SAVEPOINT` and `SET TRANSACTION` are used within one.

    `COMMIT`
    ```sql
    COMMIT;
    COMMIT WORK;        -- the full standard form
    ```
    - Function: makes all the changes of the current transaction `permanent` and visible to other users.
    - It ends the transaction successfully. Once it returns, the changes are `durable` — they survive any subsequent crash, because the log record was forced to stable storage first.
    - All locks held by the transaction are released, and the changes can no longer be rolled back.

    `ROLLBACK`
    ```sql
    ROLLBACK;
    ROLLBACK WORK;
    ```
    - Function: `undoes` every change made by the current transaction, restoring the database to the state it was in when the transaction began.
    - It ends the transaction unsuccessfully, releases all its locks, and preserves `atomicity` by ensuring the partial work leaves no trace.
    - The DBMS also issues an implicit rollback automatically on a deadlock, a constraint violation, or a system crash.

    `SAVEPOINT` — a partial marker within a transaction
    ```sql
    SAVEPOINT savepoint_name;
    ROLLBACK TO savepoint_name;
    RELEASE SAVEPOINT savepoint_name;
    ```
    - Function: marks an intermediate point so that part of a transaction can be undone without abandoning all of it. `ROLLBACK TO` does not end the transaction — it remains active.

    `SET TRANSACTION` — sets the properties of the transaction
    ```sql
    SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
    SET TRANSACTION READ ONLY;
    ```

    A worked example using all of them
    ```sql
    BEGIN;                                       -- or START TRANSACTION

    UPDATE Account SET balance = balance - 5000 WHERE acc_no = 'A101';

    SAVEPOINT after_debit;                        -- intermediate marker

    UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A999';   -- wrong account

    ROLLBACK TO after_debit;                      -- undo only the second update
                                                  -- the transaction is still ACTIVE

    UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A102';   -- correct it

    COMMIT;                                       -- ENDS the transaction, permanently
    ```

    Summary

    | Statement | Function | Ends the transaction? |
    |---|---|---|
    | `COMMIT` | Makes all changes permanent | `Yes`, successfully |
    | `ROLLBACK` | Undoes all changes | `Yes`, unsuccessfully |
    | `ROLLBACK TO savepoint` | Undoes changes made after the savepoint | No — still active |
    | `SAVEPOINT` | Marks a point to return to | No |
    | `SET TRANSACTION` | Sets isolation level or read-only mode | No |

    Points worth remembering
    - `DDL statements auto-commit`. Running `CREATE TABLE` in the middle of a transaction silently commits everything before it, which is a frequent and painful surprise.
    - Many client tools run in `autocommit` mode, where every statement is its own transaction. Explicit `BEGIN` turns that off for the duration.
    - After `COMMIT` there is no way back, which is why an important change should be verified with a `SELECT` while the transaction is still open.

12. **Describe Database ACID properties.** *[RAKUB Assistant Database Administrator 2020 compact it 1012 (ET: E-Zone)]*

Answer: A `transaction` is one logical unit of work — a group of SQL statements that must succeed or fail together. `ACID` is the set of four properties the DBMS guarantees for every transaction.

    `A — Atomicity`
    - All or nothing. Either every statement of the transaction takes effect, or none of them does.
    - A transfer debits one account and credits another. If the system crashes between the two, recovery reads the `undo log` and reverses the debit, so money is never lost or created.
    - Statements: `COMMIT` makes the work permanent, `ROLLBACK` erases it.

    `C — Consistency`
    - The database moves from one `valid` state to another. Every constraint — primary key, foreign key, `CHECK`, `NOT NULL` — and every business rule holds before and after.
    - In a transfer the sum of the two balances must be unchanged. A `CHECK (balance >= 0)` violation aborts the whole transaction.

    `I — Isolation`
    - Concurrent transactions must produce the same result as if they had run `one after another`. This is called `serializability`.
    - Without it three anomalies occur:
    ```
    Dirty read          : reading data another transaction has not committed
    Non-repeatable read : the same row gives a different value when read again
    Phantom read        : a repeated query returns rows that were not there before
    ```
    - Enforced by `two-phase locking` — a growing phase that only acquires locks and a shrinking phase that only releases them — or by `MVCC`, which gives each transaction a snapshot so readers never block writers.
    - Four standard levels trade safety for speed:

    | Level | Dirty | Non-repeatable | Phantom |
    |---|---|---|---|
    | Read Uncommitted | Yes | Yes | Yes |
    | Read Committed | No | Yes | Yes |
    | Repeatable Read | No | No | Yes |
    | Serializable | No | No | No |

    `D — Durability`
    - Once `COMMIT` returns, the changes are permanent and survive a crash, a power cut or a disk failure.
    - Implemented by `write-ahead logging`: the log record reaches stable storage before the data page is written and before COMMIT returns, so recovery can `redo` the change.

    Worked example
    ```sql
    BEGIN;
    UPDATE Account SET balance = balance - 5000 WHERE acc_no = 'A101';
    UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A102';
    COMMIT;
    ```
    ```
    Atomicity   : both updates or neither
    Consistency : total across the two accounts stays the same
    Isolation   : no other session sees the money "in the air"
    Durability  : a power failure after COMMIT cannot undo it
    ```
    - The price of ACID is concurrency, since strict isolation makes transactions wait for locks. That is why many distributed NoSQL systems relax it to `BASE` — Basically Available, Soft state, Eventual consistency — acceptable for a news feed but not for a bank ledger.

   ACID described
   ![The four ACID guarantees of a database transaction](images/acid-properties.webp)

   *Without **A** you get half-finished transfers; without **C** you get negative balances; without **I** you get lost updates and dirty reads; without **D** a crash erases committed work. (Diagram: GeeksforGeeks, "ACID Properties in DBMS".)*

13. **Describe the ACID properties in a database. When does a deadlock occur and how do you prevent it, in a database?** *[Combined Bank Senior Officer (IT/ICT) 2019 compact it 1116 (ET: DU)]*

Answer: Part 1 — the ACID properties

    `Atomicity` — all or nothing. Either every statement of the transaction takes effect or none does. If a transfer debits one account and the system crashes before the credit, recovery uses the `undo log` to reverse the debit.

    `Consistency` — the database goes from one valid state to another. All constraints and business rules hold before and after, so the total money across the two accounts never changes.

    `Isolation` — concurrent transactions behave as if run one at a time (`serializability`). It prevents dirty reads, non-repeatable reads and phantom reads, and is enforced by `two-phase locking` or `MVCC`.

    `Durability` — once `COMMIT` returns, the changes survive any crash. Implemented by `write-ahead logging`: the log record is forced to disk before COMMIT returns.

    Part 2 — when a deadlock occurs

    A `deadlock` is when two or more transactions each hold a lock the other one needs, so all of them wait forever and none can finish.

    ```
    T1                                T2
    LOCK Account   (granted)          LOCK Loan      (granted)
    request LOCK Loan  ---- waits for T2
                                      request LOCK Account ---- waits for T1
            both wait forever = DEADLOCK
    ```


    Four conditions must all hold at once (Coffman conditions):
    - `Mutual exclusion` — a lock is held by only one transaction at a time.
    - `Hold and wait` — a transaction keeps its locks while asking for more.
    - `No preemption` — a lock cannot be taken away by force.
    - `Circular wait` — a closed chain of transactions, each waiting on the next.

    Part 3 — how to prevent it

    Timestamp-based prevention — every transaction gets a timestamp, and older means higher priority. Breaking the circular wait is what makes deadlock impossible.

    | Scheme | T1 (older) needs a lock held by T2 (younger) | T2 (younger) needs a lock held by T1 (older) |
    |---|---|---|
    | `Wait-Die` (non-preemptive) | T1 waits | T2 dies — aborts and restarts with its old timestamp |
    | `Wound-Wait` (preemptive) | T1 wounds T2 — T2 is aborted | T2 waits |

    Other practical methods: `lock ordering` (every transaction acquires locks in the same fixed order, e.g. Account then Loan — simplest fix in application code), `acquire all locks at once` (removes hold-and-wait), `lock timeout` (auto-rollback after a wait limit, though it can abort non-deadlocked transactions), and `keep transactions short` to shrink the conflict window.

    Detection instead of prevention
    - Most real systems (Oracle, SQL Server, PostgreSQL, MySQL InnoDB) let deadlocks happen and detect them via a `wait-for graph` (node per transaction, edge Ti→Tj when Ti waits on Tj) — a `cycle` means deadlock.
    - The system picks a `victim` (usually least work done), rolls it back and lets others proceed; the application should catch the error and retry.

   ACID, and what happens when transactions collide
   ![The four ACID properties of a transaction](images/acid-properties.webp)

   *Isolation is the property that concurrency threatens — and the mechanism that enforces it, locking, is what creates deadlock. (Diagram: GeeksforGeeks, "ACID Properties in DBMS".)*

   ![A deadlock in a DBMS, where two transactions each hold a lock the other needs and both wait forever, shown as a cycle in the wait-for graph](images/deadlock-dbms.png)

   *A **deadlock** occurs when transaction T1 holds a lock on A and wants B, while T2 holds B and wants A — a cycle in the **wait-for graph**, and neither can proceed. Handling it: **prevention** (wait-die / wound-wait ordering), **avoidance** (timestamps), or **detection and recovery** — build the wait-for graph, find the cycle, and abort the cheapest victim. (Diagram: GeeksforGeeks, "Deadlock in DBMS".)*

14. **Describe the ACID properties of database.** *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1219 (ET: N/A)]*

Answer: A `transaction` is one logical unit of work whose statements must all succeed or all fail. `ACID` is the four guarantees a DBMS gives every transaction, proposed by Härder and Reuter in 1983.

    `Atomicity` — all or nothing
    - Either every statement of the transaction takes effect or none of them does. There is no half-done transaction.
    - A crash in the middle of a bank transfer is undone from the `undo log`, so the debit without the matching credit never survives.
    - Under the control of `COMMIT` and `ROLLBACK`.

    `Consistency` — valid state to valid state
    - Every integrity constraint and business rule holds both before and after the transaction: primary key, foreign key, `CHECK`, `NOT NULL`, triggers.
    - The total of the two account balances must be the same after the transfer as before it.

    `Isolation` — as if run one at a time
    - Transactions running at the same time give the same result as some serial order of them, a property called `serializability`.
    - It stops three anomalies:
    ```
    Dirty read          : T2 reads a value T1 wrote but never committed
    Non-repeatable read : T2 reads a row twice and gets two different values
    Phantom read        : T2 repeats a query and finds new rows have appeared
    ```
    - Enforced by `two-phase locking` (locks are only acquired in a growing phase, only released in a shrinking phase) or by `MVCC`, which shows each transaction a consistent snapshot.

    `Durability` — permanent once committed
    - After `COMMIT` returns, the changes survive a crash, a power failure or a restart.
    - Implemented by `write-ahead logging`: the log record is forced to stable storage before COMMIT returns, so recovery can `redo` the change even if the data page never reached disk. Checkpoints and backups support this.

    Example
    ```sql
    BEGIN;
    UPDATE Account SET balance = balance - 5000 WHERE acc_no = 'A101';
    UPDATE Account SET balance = balance + 5000 WHERE acc_no = 'A102';
    COMMIT;
    ```

    | Property | What it guarantees here | Mechanism |
    |---|---|---|
    | Atomicity | Both updates or neither | Undo log, ROLLBACK |
    | Consistency | Total balance unchanged | Constraints |
    | Isolation | Nobody sees the money mid-flight | 2PL or MVCC |
    | Durability | A power cut after COMMIT cannot undo it | Write-ahead log, redo |

    - ACID is what makes a relational database trustworthy for banking, ticketing and accounting. Systems that need extreme scale often relax it to `BASE` — Basically Available, Soft state, Eventual consistency.

15. **Explain ACID properties in the context of database transactions.** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 221-222]]*

Answer:
    A Transaction is a logical unit of database processing that includes one or more database access operations. To guarantee database integrity and reliability, every DBMS enforces the ACID properties:

    - 1. Atomicity ("All or Nothing"):
      - A transaction is treated as an indivisible atomic unit. Either all of its operations are successfully executed and committed, or in case of any failure, the entire transaction is rolled back and the database is restored to its prior state.
      - Managed by: Recovery Manager (using transaction rollback logs and undo/redo mechanisms).

    - 2. Consistency (Preserving Correctness):
      - A transaction must transform the database from one valid, consistent state to another valid state, satisfying all declared integrity constraints, cascade rules, and domain assertions (e.g., account balance must not drop below zero).
      - Managed by: Application logic and DBMS integrity constraint enforcement subsystems.

    - 3. Isolation (Independent Concurrent Execution):
      - Multiple transactions executing concurrently must execute independently without interfering with one another. Intermediate, uncommitted changes made by one transaction are invisible to other transactions.
      - Managed by: Concurrency Control Manager (using Two-Phase Locking [2PL], Timestamp Ordering, or Multi-Version Concurrency Control [MVCC]).

    - 4. Durability (Survivability of Committed Data):
      - Once a transaction successfully commits, its changes are permanently written to non-volatile secondary storage and will survive subsequent power outages, hardware failures, or system crashes.
      - Managed by: Recovery Manager using write-ahead logging (WAL) and checkpointing.

   ACID in context
   ![The four ACID properties guaranteeing reliable database transactions](images/acid-properties.webp)

   *ACID is what distinguishes a database from a file. A file system will happily leave you with half a write; a transactional database will not. (Diagram: GeeksforGeeks, "ACID Properties in DBMS".)*

16. **Explain the ACID properties of database transactions.** *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

   Answer: `ACID` stands for **Atomicity, Consistency, Isolation, and Durability**. These four properties guarantee that database transactions stay reliable and accurate even when errors, concurrent access, or power failures occur.

   ![The four ACID properties: Atomicity, Consistency, Isolation, and Durability with short meanings](images/acid-properties.webp)

   *The four ACID properties that protect database transactions. (Diagram: GeeksforGeeks, "ACID Properties in DBMS".)*

   The Four Properties
   - **1. Atomicity ("All or Nothing"):** A transaction is one indivisible unit of work. Either every step in it succeeds, or none of them take effect. If a step fails midway, the DBMS uses a `rollback` to undo all partial changes. *Example:* In a bank transfer of Tk 1,000 from A to B, both debiting A and crediting B must succeed together.
   - **2. Consistency:** A transaction must take the database from one valid state to another valid state. All rules and constraints—such as `primary keys`, `foreign keys`, and `CHECK` constraints—must remain true before and after the transaction. If a rule is violated, the transaction aborts.
   - **3. Isolation:** Multiple transactions running at the same time must not interfere with each other. Intermediate, uncommitted changes made by one transaction stay hidden from others until it commits. This prevents problems like `dirty reads` and `lost updates`.
   - **4. Durability:** Once a transaction commits, its changes are saved permanently to non-volatile storage (disk). Even if the server crashes or loses power one second later, the committed data is not lost—the DBMS recovers it using `Write-Ahead Logging (WAL)`.

   | Property | Core Idea | Main Mechanism |
   |---|---|---|
   | Atomicity | All steps succeed or all undo | Undo logs / Rollback |
   | Consistency | Rules and constraints stay valid | Integrity constraints |
   | Isolation | Concurrent transactions do not clash | Locks / Timestamps |
   | Durability | Committed data survives crashes | Transaction logs (WAL) |

17. **A banking transaction debits money from one account but fails to credit it to the recipient's account. Which ACID property is violated, and how can the database system handle this situation to ensure transaction consistency?** *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

   Answer: The **Atomicity** property is violated (which in turn breaks **Consistency** if left unfixed). A database handles this by wrapping both steps in one transaction and running a **ROLLBACK** as soon as the credit step fails.

   ![The four ACID properties: Atomicity, Consistency, Isolation, and Durability](images/acid-properties.webp)

   *ACID properties keep multi-step financial transactions safe. (Diagram: GeeksforGeeks, "ACID Properties in DBMS".)*

   Why Atomicity Is Violated
   - **Atomicity ("All or Nothing")** requires that every operation inside a transaction succeeds together, or none of them take effect.
   - Debiting Account A without crediting Account B leaves the transaction half-done, causing money to vanish and breaking the bank's total balance (`Consistency`).

   How the Database System Handles It
   - **1. Group Operations in One Transaction:** Start with `BEGIN TRANSACTION`, run the `UPDATE` to debit Account A, and then run the `UPDATE` to credit Account B. Only run `COMMIT` if *both* succeed.
   - **2. Automatic Rollback Using Undo Logs:** Before changing Account A's balance, the DBMS writes the old value to an `undo log` (`Write-Ahead Logging`). When the credit step fails (due to an error, constraint check, or power loss), the DBMS runs `ROLLBACK` and restores Account A's original balance.
   - **3. Crash Recovery:** If the server crashes mid-transaction before `COMMIT`, the DBMS recovery manager reads the transaction log on restart and rolls back the incomplete debit automatically.

## Relational Data Model & ER Relationships (14)

1. **What are the different types of relationships in a relational database? Explain each with examples.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

   Answer: In a relational database a `relationship` is an association between two tables, created with a `foreign key`. There are three kinds, decided by the `cardinality` — the maximum number of times an entity can take part.

   **1 — One-to-One (1 : 1)**
   Each row in the first table relates to **at most one** row in the second, and the other way round.
   ```
      PERSON                        PASSPORT
      person_id | name              passport_no | person_id | issue_date
      ----------+------             ------------+-----------+-----------
         1      | Karim                BP-101   |     1     | 2023-05-01
         2      | Rahim                BP-102   |     2     | 2024-02-11

      One person holds one passport; each passport belongs to one person.
   ```
   - **How to implement:** put the foreign key on **either** side and mark it `UNIQUE`. The `UNIQUE` is what stops it becoming 1:N. If one side has total participation, put the key there, because that column is then never `NULL`.

   **2 — One-to-Many (1 : N)** — the most common kind
   One row in the first table relates to **many** rows in the second, but each row in the second relates to only one in the first.
   ```
      DEPARTMENT                    EMPLOYEE
      dept_id | dept_name           emp_id | name  | dept_id
      --------+----------           -------+-------+--------
         10   | IT                   101   | Karim |   10
         20   | HR                   102   | Rahim |   10   <- repeats
                                     103   | Jolil |   20

      One department has many employees; each employee has one department.
   ```
   - **How to implement:** the **"many" side keeps the key** — put the foreign key in `EMPLOYEE`. Putting `emp_id` in `DEPARTMENT` would need many values in one cell, which breaks 1NF.
   - `Many-to-One (M : 1)` is the same relationship read from the other end — many surgeries performed by one surgeon.

   **3 — Many-to-Many (M : N)**
   Rows on **both** sides can relate to many rows on the other side.
   ```
      STUDENT        ENROLLMENT (junction)        COURSE
      roll | name    roll | course_id             course_id | title
      -----+-----    -----+----------             ----------+------
       101 |Karim     101 |  CSE101                CSE101   | DBMS
       102 |Rahim     101 |  CSE102                CSE102   | OS
                      102 |  CSE101

      One student takes many courses; one course has many students.
   ```
   - **How to implement:** a foreign key **cannot** work on either side. You must create a third `junction table` whose primary key is the combination of both keys.
   ```sql
   CREATE TABLE Enrollment (
       roll      INT,
       course_id VARCHAR(10),
       PRIMARY KEY (roll, course_id),
       FOREIGN KEY (roll)      REFERENCES Student(roll),
       FOREIGN KEY (course_id) REFERENCES Course(course_id)
   );
   ```

   Points to note
   - A fourth case is the `self-referencing` relationship, where a table points at itself — `Employee(emp_id, manager_id)` with `manager_id` referencing `Employee(emp_id)`.
   - `Participation` is a separate idea from cardinality: **total** participation means every row must take part (drawn as a double line, implemented as `NOT NULL`), **partial** means it may or may not.

2. **Discuss about different types of relations in DBMS.** *[Combined Bank Assistant Programmer 09.02.2024 compact it 297 (ET: BIBM)]*

   Answer: The word "relation" has two different meanings in DBMS, and the question can be read either way, so both are covered.

   **Meaning 1 — a `relation` is a table**

   In the relational model, a `relation` **is** a table: a set of rows and columns.
   - `Tuple` — a row of the relation.
   - `Attribute` — a column.
   - `Degree` — the number of **attributes** (columns).
   - `Cardinality` — the number of **tuples** (rows).
   - `Relation schema` — the name plus its attributes, such as `STUDENT(ROLL_NO, NAME, ADDRESS, PHONE, AGE)`.
   - `Relation instance` — the set of tuples in the relation at a particular moment. It changes with every insert and delete; the schema does not.
   ```
      STUDENT  relation schema : STUDENT(ROLL_NO, NAME, ADDRESS, PHONE, AGE)
      degree = 5 attributes      cardinality = 4 tuples

      ROLL_NO | NAME   | ADDRESS | PHONE      | AGE
      --------+--------+---------+------------+----
         1    | RAM    | DELHI   | 9455123451 | 18
         2    | RAMESH | GURGAON | 9652431543 | 18
         3    | SUJIT  | ROHTAK  | 9156253131 | 20
         4    | SURESH | DELHI   | NULL       | 18
   ```

   **Meaning 2 — types of `relationship` between tables**

   | Type | Meaning | Example | Implementation |
   |---|---|---|---|
   | One-to-One (1:1) | One row relates to at most one row | Person – Passport | FK on either side, marked `UNIQUE` |
   | One-to-Many (1:N) | One row relates to many rows | Department – Employee | FK on the **many** side |
   | Many-to-One (M:1) | The same as 1:N, read from the other end | Surgery – Surgeon | FK on the many side |
   | Many-to-Many (M:N) | Both sides relate to many | Student – Course | A separate **junction table** |

   Points to note
   - Keep the two meanings apart. **Degree of a relation** = number of columns. **Degree of a relationship** = number of entity sets taking part (unary, binary, ternary). Examiners deliberately mix these up.
   - A `NULL` is a value that is not known or not available, as `PHONE` shows for ROLL_NO 4.

3. **What is the degree of relation in dbms?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*

   Answer: The `degree of a relation` is the **number of attributes (columns)** in that relation.

   ```
      STUDENT(ROLL_NO, NAME, ADDRESS, PHONE, AGE)

      ROLL_NO | NAME   | ADDRESS | PHONE      | AGE
      --------+--------+---------+------------+----
         1    | RAM    | DELHI   | 9455123451 | 18
         2    | RAMESH | GURGAON | 9652431543 | 18
         3    | SUJIT  | ROHTAK  | 9156253131 | 20
         4    | SURESH | DELHI   | NULL       | 18

      DEGREE      = 5     (five columns: ROLL_NO, NAME, ADDRESS, PHONE, AGE)
      CARDINALITY = 4     (four rows)
   ```

   Two terms that are easy to swap
   - `Degree` — how many **columns** (attributes).
   - `Cardinality` — how many **rows** (tuples).
   - Both change meaning only if the table changes: adding a column changes the degree; adding a row changes the cardinality.

   The other "degree" — be careful
   There is a **second** use of the word in DBMS, and examiners exploit the confusion:

   | Term | Means | Measured in |
   |---|---|---|
   | Degree of a **relation** | Number of attributes | Columns |
   | Degree of a **relationship** | Number of entity sets taking part | Entities |

   - `Degree of a relationship` is `unary` (one entity set, such as a person married to another person), `binary` (two — the usual case, Student enrols in Course), `ternary` (three), or `n-ary`.

   Points to note
   - Read the question wording carefully. "Degree of **relation**" → count the columns. "Degree of **relationship**" → count the entity sets joined by the diamond.
   - A relation of degree 1 is called `unary`, degree 2 `binary`, degree 3 `ternary` — the same words, which is exactly why the two ideas get mixed up.

4. **(খ) One-to-one এবং One-to-many রিলেশন উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 614 (ET: N/A)]*

   Answer: এই দুটি হলো টেবিলের মধ্যকার `cardinality` — অর্থাৎ একটি সারি অন্য টেবিলের কতগুলো সারির সাথে যুক্ত হতে পারে।

   **One-to-One (1 : 1)**

   প্রথম টেবিলের একটি সারি দ্বিতীয় টেবিলের **সর্বোচ্চ একটি** সারির সাথে যুক্ত, এবং উল্টোটাও সত্য।
   ```
      PERSON                        PASSPORT
      person_id | name              passport_no | person_id
      ----------+------             ------------+----------
         1      | Karim                BP-101   |     1
         2      | Rahim                BP-102   |     2

      একজন ব্যক্তির একটি পাসপোর্ট; প্রতিটি পাসপোর্ট একজনেরই।
   ```
   - বাস্তবায়ন: foreign key যেকোনো এক পাশে বসিয়ে তাকে `UNIQUE` করতে হয়। এই `UNIQUE`-টাই এটিকে `1:N` হয়ে যাওয়া থেকে আটকায়।
   ```sql
   CREATE TABLE Passport (
       passport_no VARCHAR(15) PRIMARY KEY,
       person_id   INT UNIQUE NOT NULL,      -- UNIQUE makes it 1:1
       FOREIGN KEY (person_id) REFERENCES Person(person_id)
   );
   ```
   - অন্যান্য উদাহরণ: নাগরিক ও জাতীয় পরিচয়পত্র, কর্মচারী ও তার লকার।

   **One-to-Many (1 : N)**

   প্রথম টেবিলের একটি সারি দ্বিতীয় টেবিলের **অনেক** সারির সাথে যুক্ত, কিন্তু দ্বিতীয় টেবিলের প্রতিটি সারি প্রথম টেবিলের একটিমাত্র সারির সাথে যুক্ত।
   ```
      DEPARTMENT                    EMPLOYEE
      dept_id | dept_name           emp_id | name  | dept_id
      --------+----------           -------+-------+--------
         10   | IT                   101   | Karim |   10
         20   | HR                   102   | Rahim |   10   <- পুনরাবৃত্তি
                                     103   | Jolil |   20

      একটি বিভাগে অনেক কর্মচারী; প্রতিটি কর্মচারীর একটি বিভাগ।
   ```
   - বাস্তবায়ন: **"many" পাশ key রাখে** — foreign key `EMPLOYEE` টেবিলে বসে। `DEPARTMENT`-এ `emp_id` রাখলে এক ঘরে অনেক মান লাগত, যা `1NF` ভাঙে।
   ```sql
   CREATE TABLE Employee (
       emp_id  INT PRIMARY KEY,
       name    VARCHAR(50),
       dept_id INT,
       FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
   );
   ```
   - অন্যান্য উদাহরণ: একজন গ্রাহকের অনেক অর্ডার, একটি বই-এর অনেক কপি।

   পার্থক্য এক নজরে

   | Point | One-to-One | One-to-Many |
   |---|---|---|
   | সম্পর্ক | ১ ↔ ১ | ১ → অনেক |
   | Foreign key কোথায় | যেকোনো পাশে | সবসময় "many" পাশে |
   | `UNIQUE` দরকার? | **হ্যাঁ**, এটাই 1:1 বানায় | না |
   | উদাহরণ | ব্যক্তি – পাসপোর্ট | বিভাগ – কর্মচারী |
   | কত সাধারণ | কম | সবচেয়ে বেশি |

   Points to note
   - তৃতীয় ধরন `Many-to-Many (M:N)` — যেমন ছাত্র ও কোর্স। এটি foreign key দিয়ে করা যায় না; তৃতীয় একটি junction table লাগে।

5. **Weak Entity and strong entity difference with relation.** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 660 (ET: N/A)]*

   Answer: The difference is whether the entity can be **identified by its own attributes**.

   - `Strong entity` — has a **key attribute** of its own that uniquely identifies each instance. It does not depend on any other entity for identification. Drawn as a **single rectangle**.
   - `Weak entity` — **cannot** be identified by its own attributes. It depends on an identifying strong entity (its owner). Drawn as a **double rectangle**, joined to the owner by a **double diamond** (the identifying relationship), with **total participation** (a double line).

   | Point | Strong entity | Weak entity |
   |---|---|---|
   | Primary key | Has its own | Has none — only a `partial key` (discriminator) |
   | Identification | By its own attributes | Owner's primary key **+** its partial key |
   | Existence | Independent | Depends on the owner entity |
   | Symbol | Single rectangle | **Double** rectangle |
   | Relationship symbol | Single diamond | **Double** diamond (identifying relationship) |
   | Participation | May be partial | Always **total** |
   | Partial key shown as | — | Dotted underline |

   Example — an employee and their dependents
   ```
      +==============+        //              \\      +================+
      ||  EMPLOYEE  ||-------<<  HAS DEPENDENT  >>====||   DEPENDENT   ||
      +==============+        \\              //      +================+
       (single rect in         identifying              (double rect)
        real notation)         relationship
       ( )E-Id underlined                               (D-Name) dotted
       ( )Name                                          ( )Relation

      E-Id | Name   |   |  E-Id | D-Name | Relation
      -----+--------+   |  -----+--------+---------
       101 | Karim  |   |   101 | Rahim  | son
       102 | Jolil  |   |   101 | Nadia  | daughter
                        |   102 | Rahim  | son      <- same name, other employee

      D-Name alone is NOT unique. The full key is (E-Id, D-Name).
   ```
   A dependent cannot exist without the employee — that is why its participation is total.

   Mapping a weak entity to a table
   > The weak entity's table is keyed by the **owner's key combined with its partial key**, and the identifying relationship merges into that table.
   ```sql
   CREATE TABLE Dependent (
       E_Id     INT,
       D_Name   VARCHAR(50),
       Relation VARCHAR(20),
       PRIMARY KEY (E_Id, D_Name),
       FOREIGN KEY (E_Id) REFERENCES Employee(E_Id) ON DELETE CASCADE
   );
   ```

   Points to note
   - `ON DELETE CASCADE` fits a weak entity naturally: if the employee record goes, the dependents have no meaning and should go too.
   - Other common weak entities: a `Payment` of a `Loan` (identified by loan_no + payment_no), a `Room` in a `Hotel`, an order line inside an order.

6. **(b) Give example of week and strong entity sets.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 694 (ET: N/A)]*

   Answer:
   - A `strong entity set` has its own **key attribute** that uniquely identifies each member, and exists independently.
   - A `weak entity set` has **no key of its own**. It depends on an identifying strong entity, and is identified by the owner's key combined with its own `partial key` (discriminator).

   **Example 1 — Employee and Dependent**
   ```
      STRONG : EMPLOYEE(E-Id, Name, Salary)        key = E-Id
      WEAK   : DEPENDENT(D-Name, Relation, DOB)    partial key = D-Name

      E-Id | Name   |      E-Id | D-Name | Relation
      -----+--------+      -----+--------+---------
       101 | Karim  |       101 | Rahim  | son
       102 | Jolil  |       101 | Nadia  | daughter
                            102 | Rahim  | son     <- D-Name repeats!

      "Rahim" alone cannot identify a dependent.
      Full key = (E-Id, D-Name)
   ```
   A dependent has no meaning without the employee — delete the employee and the dependent record is meaningless. Its participation is **total**.

   **Example 2 — Loan and Payment**
   ```
      STRONG : LOAN(loan_no, amount)               key = loan_no
      WEAK   : PAYMENT(payment_no, date, amount)   partial key = payment_no

      Every loan has its own payment 1, 2, 3 ...
      so payment_no alone is not unique.
      Full key = (loan_no, payment_no)
   ```

   **Example 3 — Hotel and Room**
   ```
      STRONG : HOTEL(hotel_id, name)
      WEAK   : ROOM(room_no, type)
      Room 101 exists in every hotel -> full key = (hotel_id, room_no)
   ```

   How they are drawn
   ```
      +------------+        /        \        +==========+
      |  EMPLOYEE  |-------<   HAS     >======|| DEPENDENT||
      +------------+        \        /        +==========+
      single rectangle    double diamond      double rectangle
      = strong entity     = identifying       = weak entity
                            relationship
                                              double line = total participation
   ```

   Points to note
   - The quick test: **ask whether the entity has a key of its own.** If it needs another entity's key to be identified, it is weak.
   - When mapped to tables, a weak entity's primary key is always `(owner's key, partial key)` composite, and the foreign key usually carries `ON DELETE CASCADE`.

7. **(a) What is referential integrity? How do you impose in your database design?** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 795 (ET: N/A)]*

   Answer: `Referential integrity` is the rule that a `foreign key` value must either be `NULL` or **match an existing primary key value** in the referenced table. It stops a row from pointing at a parent that does not exist — an `orphan` row.

   ```
      Department (referenced / parent)   Employee (referencing / child)
      dept_id | dept_name                emp_id | name  | dept_id
      --------+----------                -------+-------+--------
         10   | IT                        101   | Karim |   10    OK
         20   | HR                        102   | Rahim |   20    OK
                                          103   | Jolil |   99    VIOLATION
                                                                  no dept 99
   ```

   Where violations appear
   - In the **referencing** relation — an `insertion anomaly`: inserting a row whose foreign key has no matching parent.
   - In the **referenced** relation — a `deletion` or `update anomaly`: deleting or changing a parent row that a child still points to.

   **How to impose it in a database design**

   **1 — Declare the foreign key**
   ```sql
   CREATE TABLE Employee (
       emp_id  INT PRIMARY KEY,
       name    VARCHAR(50),
       dept_id INT,
       FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
   );
   ```
   Or add it to an existing table:
   ```sql
   ALTER TABLE Employee
   ADD CONSTRAINT fk_emp_dept
   FOREIGN KEY (dept_id) REFERENCES Department(dept_id);
   ```

   **2 — Choose what happens on delete and update**

   | Rule | Effect when the parent row is deleted |
   |---|---|
   | `RESTRICT` / `NO ACTION` (default) | The delete is **rejected** with an error |
   | `ON DELETE CASCADE` | The parent **and all its child rows** are deleted |
   | `ON DELETE SET NULL` | The parent is deleted; children's foreign key becomes `NULL` |
   | `ON DELETE SET DEFAULT` | Children's foreign key takes its default value |

   ```sql
   FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
       ON DELETE SET NULL
       ON UPDATE CASCADE
   ```

   **3 — Supporting requirements**
   - The referenced column must be a `PRIMARY KEY` or `UNIQUE` — a foreign key cannot point at an ordinary column.
   - Make the foreign key `NOT NULL` when participation is total (every employee must have a department).
   - Note that `ON DELETE SET NULL` **fails** if the column is also `NOT NULL`, because the database cannot then write the NULL.

   Points to note
   - `CASCADE` is powerful but dangerous — deleting one department can silently remove hundreds of employee rows. Many organisations prefer `RESTRICT` plus a deliberate two-step delete, or a `soft delete` using an `is_active` flag.
   - Referential integrity is one of the three integrity rules of the relational model, alongside `entity integrity` (primary key unique and not NULL) and `domain integrity` (values come from the declared domain).

8. **What is a weak entity for data modeling using the entity relationship model find out any weak entity and its identify relationship for the school database? Which of the following table? Student(student_id, student_name, admission_year) Teacher(teacher_id, teacher_name, teacher_joindate) Course(course_id, subject_name, credit)** *[BCC Assistant Programmer 12.02.2021 compact it 814 (ET: BUET)]*

   Answer: A `weak entity` is an entity that **cannot be identified by its own attributes**. It depends on an identifying strong entity, and is identified by that owner's primary key combined with its own `partial key` (also called a discriminator).

   How to recognise one
   ```
      Ask: "does this entity have a key of its own?"
         No, it needs another entity's key  -> WEAK entity
         Yes, it stands alone               -> STRONG entity
   ```

   **A weak entity in a school database**

   The clearest case is a student's **guardian** (or dependent).
   ```
      STRONG : STUDENT(student_id, name, class)       key = student_id
      WEAK   : GUARDIAN(guardian_name, relation,      partial key =
                        phone)                         guardian_name

      student_id | guardian_name | relation
      -----------+---------------+---------
         101     | Abdul Karim   | father
         101     | Rokeya Begum  | mother
         102     | Abdul Karim   | father    <- same name, other student!

      "Abdul Karim" alone cannot identify a guardian row.
      Full key = (student_id, guardian_name)
   ```

   The identifying relationship
   ```
      +-----------+        //           \\      +=============+
      |  STUDENT  |-------<<  HAS GUARDIAN >>===||  GUARDIAN  ||
      +-----------+        \\           //      +=============+
       single rect          double diamond       double rectangle
       ( )student_id        = identifying        (guardian_name) dotted
         underlined           relationship       = partial key

       double line = TOTAL participation: a guardian record exists
       only because a student exists.
   ```
   The relationship *HAS GUARDIAN* is the `identifying relationship` — it is what supplies the missing part of the key.

   Converting it to a table
   ```sql
   CREATE TABLE Guardian (
       student_id    INT,
       guardian_name VARCHAR(60),
       relation      VARCHAR(20),
       phone         VARCHAR(15),
       PRIMARY KEY (student_id, guardian_name),
       FOREIGN KEY (student_id) REFERENCES Student(student_id)
           ON DELETE CASCADE
   );
   ```

   Other weak entities in a school database
   - `EXAM_MARK(student_id, subject_code, marks)` — a mark means nothing without the student and the subject.
   - `FEE_INSTALMENT(student_id, instalment_no, amount)` — instalment 1, 2, 3 repeats for every student.

   Points to note
   - A weak entity always has **total participation** and an **identifying relationship**, and `ON DELETE CASCADE` suits it naturally — the child has no meaning once the owner is gone.

9. **(c) What is a weak entity set? How the primary key is generated for weak entity set?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 896 (ET: N/A)]*

   Answer: A `weak entity set` is a set of entities that **have no primary key of their own**. Each member is identified only by combining the owner (strong) entity's primary key with the weak entity's `partial key`.

   Its three identifying marks
   - It depends on a strong entity for its existence.
   - It has a `partial key` (discriminator), not a full key.
   - It is joined to its owner by an `identifying relationship`, and its participation is **total**.

   Drawn in an ER diagram
   ```
      +------------+        //            \\      +============+
      |    LOAN    |-------<<  LOAN PAYMENT  >>===||  PAYMENT  ||
      +------------+        \\            //      +============+
       single rectangle      double diamond        double rectangle
       ( )loan_no            = identifying         (payment_no) dotted
        underlined             relationship        = PARTIAL KEY
        = primary key                              ( )payment_date
                                                   ( )amount
       double line = total participation
   ```

   **How the primary key is generated**

   > The weak entity's primary key = **owner entity's primary key + the weak entity's partial key**.

   ```
      LOAN                        PAYMENT
      loan_no | amount            loan_no | payment_no | date       | amount
      --------+--------           --------+------------+------------+-------
       L-100  | 500000             L-100  |     1      | 2024-01-10 | 10000
       L-100  | 500000             L-100  |     2      | 2024-02-10 | 10000
       L-200  | 300000             L-200  |     1      | 2024-01-15 |  7000

      payment_no alone is NOT unique - every loan has its own 1, 2, 3.
      Full primary key = (loan_no, payment_no)
   ```

   In SQL
   ```sql
   CREATE TABLE Payment (
       loan_no    VARCHAR(10),
       payment_no INT,
       pay_date   DATE,
       amount     DECIMAL(10,2),
       PRIMARY KEY (loan_no, payment_no),          -- owner key + partial key
       FOREIGN KEY (loan_no) REFERENCES Loan(loan_no)
           ON DELETE CASCADE
   );
   ```
   The foreign key column `loan_no` is **part of** the primary key — that is the signature of a weak entity in a relational schema.

   Points to note
   - The mapping rule stated formally: *a weak entity becomes a table whose key combines the owner's key with its partial key, and the identifying relationship merges into that table* — no separate table is needed for the relationship.
   - `ON DELETE CASCADE` fits naturally: once the loan is gone, its payments have no meaning.

10. **(a) Write down Integrity rules in database.** *[National University Assistant Programmer 2020 compact it 976 (ET: DU)]*

    Answer: `Integrity rules` (integrity constraints) are the rules a database enforces so that the data stays **correct, consistent and meaningful** at all times. The relational model defines three main ones.

    **1 — Domain integrity**
    Every value of an attribute must be **atomic** and must come from that attribute's declared `domain` — its data type and allowed range.
    ```sql
    age INT CHECK (age BETWEEN 18 AND 65)       -- cannot be 200 or -5
    gender CHAR(1) CHECK (gender IN ('M','F'))
    ```

    **2 — Entity integrity (key integrity)**
    Every relation must have at least one set of attributes that identifies a tuple uniquely. The **primary key must be unique and can never be `NULL`**, because a row with no identifier could not be referred to at all.
    ```sql
    emp_id INT PRIMARY KEY        -- automatically UNIQUE + NOT NULL
    ```

    **3 — Referential integrity**
    An attribute in the **referencing** relation may only take values that already exist in the **referenced** relation. A foreign key must either be `NULL` or match an existing primary key value.
    - Violations show up as an `insertion anomaly` in the referencing relation, and as `deletion` or `update anomalies` in the referenced relation.
    ```sql
    FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
        ON DELETE SET NULL
    ```

    **Two more that are usually added**
    - `Null integrity` — a `NOT NULL` column must always hold a value.
    - `User-defined (business) integrity` — rules specific to the organisation, such as "salary cannot exceed 500000" or "an account balance cannot go below zero", enforced by `CHECK` constraints or triggers.

    All of them in one table
    ```sql
    CREATE TABLE Employee (
        emp_id  INT PRIMARY KEY,                          -- entity integrity
        name    VARCHAR(50) NOT NULL,                     -- null integrity
        age     INT CHECK (age BETWEEN 18 AND 65),        -- domain integrity
        salary  DECIMAL(10,2) CHECK (salary > 0),         -- business rule
        dept_id INT,
        FOREIGN KEY (dept_id) REFERENCES Department(dept_id)  -- referential
    );
    ```
    ```
       INSERT INTO Employee VALUES (NULL,'Karim',30,45000,10);
           -> rejected: entity integrity (primary key cannot be NULL)

       INSERT INTO Employee VALUES (101,'Karim',200,45000,10);
           -> rejected: domain integrity (age out of range)

       INSERT INTO Employee VALUES (102,'Rahim',30,45000,99);
           -> rejected: referential integrity (no department 99)
    ```

    Points to note
    - Integrity rules live **inside the database**, so they apply to every application, script and manual query. An application-level check can be bypassed by connecting with a SQL client; a constraint cannot.

11. **What is constraints? Why use constraint? Difference between table level Cosntraint and column level Cosntraint.** *[RAKUB Assistant Database Administrator 2020 compact it 1015 (ET: E-Zone)]*

    Answer: **What is a constraint?**

    A `constraint` is a rule applied to a column or a table that the DBMS enforces on every insert and update. Any row breaking the rule is rejected.

    The six standard SQL constraints

    | Constraint | What it enforces | Example |
    |---|---|---|
    | `NOT NULL` | The column cannot be empty | every employee must have a name |
    | `UNIQUE` | No two rows share a value | each employee's email |
    | `PRIMARY KEY` | Uniquely identifies the row; `UNIQUE` + `NOT NULL` | `employee_id` |
    | `FOREIGN KEY` | The value must exist in another table | `employee.department_id` → `department.department_id` |
    | `CHECK` | The value must satisfy a condition | `age >= 18` |
    | `DEFAULT` | Supplies a value when none is given | `department` defaults to 'HR' |

    **Why constraints are used**
    - **Data integrity** — impossible data (a negative salary, an order for a non-existent customer) can never be stored.
    - **Enforced for everyone** — the rule lives in the database, so it applies to every application, script and manual query. An application-level check can be bypassed by connecting with a SQL client; a constraint cannot.
    - **Self-documenting** — reading the schema tells you the business rules.
    - **Consistency** — related tables stay in step.
    - **Error caught early**, at insert time, rather than being discovered months later in a report.

    **Column-level vs table-level constraints**

    | Point | Column-level | Table-level |
    |---|---|---|
    | Where written | Right after the column definition | After all columns, as a separate line |
    | Columns covered | **One** column only | **One or more** columns |
    | Composite keys | Cannot express them | **Required** for them |
    | Naming | Usually auto-named by the DBMS | Can be given a clear name with `CONSTRAINT` |

    ```sql
    -- COLUMN-LEVEL : written with the column
    CREATE TABLE Employee (
        emp_id  INT PRIMARY KEY,
        email   VARCHAR(80) UNIQUE,
        age     INT CHECK (age >= 18),
        dept_id INT REFERENCES Department(dept_id)
    );

    -- TABLE-LEVEL : written separately, and NAMED
    CREATE TABLE Enrollment (
        student_id INT,
        course_id  VARCHAR(10),
        marks      INT,
        CONSTRAINT pk_enrollment PRIMARY KEY (student_id, course_id),
        CONSTRAINT fk_enr_student FOREIGN KEY (student_id)
                   REFERENCES Student(student_id),
        CONSTRAINT chk_marks CHECK (marks BETWEEN 0 AND 100)
    );
    ```

    Points to note
    - A **composite** key spanning two columns **must** be written table-level — there is no way to express it beside a single column.
    - `NOT NULL` is the one constraint that can only be written column-level.
    - Naming constraints (`CONSTRAINT fk_enr_student ...`) makes error messages readable and lets you drop one later by name.

12. **(ক) Relationship degree কাকে বলে? উহা কত প্রকার ও কি কি? সংক্ষেপে লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1068 (ET: N/A)]*

    Answer: `Relationship degree` (সম্পর্কের মাত্রা) হলো একটি relationship-এ **কতগুলো entity set অংশগ্রহণ করছে** তার সংখ্যা।

    প্রকারভেদ — মোট চার প্রকার

    **১। Unary (Degree 1) — recursive relationship**
    একটিমাত্র entity set অংশ নেয়; অর্থাৎ entity টি নিজের সাথেই সম্পর্কিত।
    ```
       +----------+
       | EMPLOYEE |------+
       +----------+      |
            |            | manages
            +------------+

       একজন কর্মচারী আরেকজন কর্মচারীকে তত্ত্বাবধান করেন।
       বাস্তবায়ন : Employee(emp_id PK, name, manager_id FK -> Employee)
    ```
    অন্য উদাহরণ: একজন ব্যক্তি আরেকজন ব্যক্তিকে বিয়ে করেন।

    **২। Binary (Degree 2) — সবচেয়ে সাধারণ**
    দুটি entity set অংশ নেয়।
    ```
       +-----------+       /        \       +----------+
       |  STUDENT  |------<  ENROLS   >-----|  COURSE  |
       +-----------+       \        /       +----------+
    ```

    **৩। Ternary (Degree 3)**
    তিনটি entity set একসাথে অংশ নেয়।
    ```
       +----------+      /         \      +-----------+
       |  DOCTOR  |-----<  PRESCRIBES >---|  PATIENT  |
       +----------+     \         /       +-----------+
                            |
                        +---------+
                        | MEDICINE|
                        +---------+

       কোন ডাক্তার, কোন রোগীকে, কোন ওষুধ দিয়েছেন — তিনটি একসাথে না থাকলে
       তথ্যটি অসম্পূর্ণ।
    ```

    **৪। N-ary (Degree n)**
    `n` সংখ্যক entity set অংশ নেয়। বাস্তবে খুব কমই দেখা যায়।

    একটি সতর্কতা — দুটি আলাদা "degree"

    | শব্দ | অর্থ | কী গোনা হয় |
    |---|---|---|
    | Degree of a **relation** | attribute সংখ্যা | Column |
    | Degree of a **relationship** | অংশগ্রহণকারী entity set সংখ্যা | Entity |

    Points to note
    - `Degree` আর `Cardinality` এক নয়। **Degree** বলে কতগুলো entity যুক্ত; **cardinality** বলে প্রতিটি entity সর্বোচ্চ কতবার অংশ নিতে পারে (1:1, 1:N, M:N)।
    - পরীক্ষায় প্রশ্নের শব্দ ভালো করে পড়ুন — "relation" না "relationship", সেটিই উত্তর বদলে দেয়।

13. **(খ) Relational Database Model কী? অন্যান্য মডেলের তুলনায় এর সুবিধা ও অসুবিধা গুলো লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1094-1095 (ET: N/A)]*

    Answer: `Relational Database Model` হলো E. F. Codd (১৯৭০) প্রবর্তিত সেই মডেল যেখানে data **table (relation)** আকারে সাজানো থাকে — সারি (row) ও কলাম (column) দিয়ে। টেবিলগুলোর মধ্যে সম্পর্ক প্রকাশ পায় **অভিন্ন key-এর মান** দিয়ে, কোনো physical pointer দিয়ে নয়।

    ![Relational model illustration showing a STUDENT relation laid out as a table with the attributes ROLL_NO, NAME, ADDRESS, PHONE and AGE as columns and student records as rows](images/relational-model.webp)

    *Relational model-এ data মানেই সারি ও কলামের টেবিল। (Diagram: GeeksforGeeks, "Relational Model in DBMS".)*

    মূল পরিভাষা
    - `Relation` — একটি টেবিল। `Tuple` — একটি সারি। `Attribute` — একটি কলাম।
    - `Degree` — attribute সংখ্যা। `Cardinality` — tuple সংখ্যা।
    - `Domain` — একটি attribute যে মানগুলো নিতে পারে তার সেট।
    - `NULL` — যে মান জানা নেই বা পাওয়া যায়নি।

    সুবিধাসমূহ
    - **সরলতা** — টেবিল সবাই বোঝে; গঠন শেখা সহজ।
    - **Data independence** — storage বদলালেও application বদলাতে হয় না।
    - **শক্তিশালী query ভাষা** — `SQL` দিয়ে এক লাইনে জটিল প্রশ্নের উত্তর মেলে; hierarchical/network মডেলে প্রতিটি নতুন প্রশ্নের জন্য নতুন program লিখতে হতো।
    - **Integrity constraint** — entity, referential ও domain integrity ডাটাবেজ নিজেই প্রয়োগ করে।
    - **নমনীয়তা** — নতুন table বা column যোগ করা সহজ, পুরোনো কিছু ভাঙে না।
    - **Redundancy কম** — normalization দিয়ে পুনরাবৃত্তি কমানো যায়।
    - **ACID transaction** — নির্ভরযোগ্যতা নিশ্চিত হয়।

    অন্যান্য মডেলের তুলনায়

    | Point | Hierarchical | Network | **Relational** |
    |---|---|---|---|
    | গঠন | গাছ (tree) | graph | **table** |
    | এক child-এর parent | একটি | একাধিক | key দিয়ে যেকোনো সম্পর্ক |
    | Query | program লিখতে হয় | program লিখতে হয় | **SQL** |
    | নমনীয়তা | কম | মাঝারি | **বেশি** |
    | শেখা | কঠিন | কঠিন | **সহজ** |

    অসুবিধাসমূহ
    - **Performance** — খুব বড় data ও জটিল join-এ ধীর হতে পারে; hierarchical মডেল নির্দিষ্ট কাজে দ্রুততর ছিল।
    - **Hardware খরচ** — বেশি memory ও processing শক্তি লাগে।
    - **Horizontal scaling কঠিন** — অনেক server-এ ছড়িয়ে দেওয়া সহজ নয়, যা `NoSQL`-এর জন্ম দিয়েছে।
    - **অসংগঠিত data-র জন্য অনুপযুক্ত** — ছবি, ভিডিও, নমনীয় document-এর জন্য ভালো নয়।
    - **জটিল ডিজাইন** — বড় সিস্টেমে অনেক টেবিল ও join সামলাতে হয়।

    Points to note
    - এসব সীমাবদ্ধতার কারণেই `NoSQL` (MongoDB, Cassandra, Redis) এসেছে — বিপুল, অসংগঠিত ও দ্রুত বর্ধনশীল data-র জন্য। তবু আজও অধিকাংশ ব্যবসায়িক ও ব্যাংকিং সিস্টেম relational model-ই ব্যবহার করে, কারণ ACID নিশ্চয়তা সেখানে অপরিহার্য।

14. **What is cardinality and modality?** *[Bangladesh Bank Assistant Programmer 2016 compact it 1265-1266 (ET: N/A)]*

    Answer: Both describe how two entities connect, but they answer different questions: **cardinality asks "how many?"**, **modality asks "is it compulsory?"**

    **Cardinality**

    `Cardinality` is the **maximum** number of times an entity can take part in a relationship.

    | Type | Meaning | Example |
    |---|---|---|
    | One-to-one (1:1) | Each entity takes part at most once on both sides | one person holds one passport |
    | One-to-many (1:M) | One entity on the left relates to many on the right | one department has many doctors |
    | Many-to-one (M:1) | Many relate to one | many surgeries performed by one surgeon |
    | Many-to-many (M:N) | Both sides can take part many times | employees work on many projects |

    *(Note: in the relational model the same word also means the **number of tuples (rows)** in a relation. Read the question wording to see which is meant.)*

    **Modality** (also called `participation` or `optionality`)

    `Modality` is the **minimum** number of times an entity must take part — in practice, whether participation is compulsory or optional.

    | Modality | Also called | Meaning | Shown as | Implemented as |
    |---|---|---|---|---|
    | 1 | **Total** participation | Every entity **must** take part | double line | `NOT NULL` foreign key |
    | 0 | **Partial** participation | An entity **may or may not** take part | single line | nullable foreign key |

    The two together
    ```
       EMPLOYEE  ------  works in  ------  DEPARTMENT

       modality 1 on the employee side  -> every employee MUST have
                                           a department  -> dept_id NOT NULL
       modality 0 on the department side-> a department MAY have
                                           no employee yet
       cardinality                      -> 1 department : N employees
    ```
    ```
       Crow's-foot notation combines both in one symbol:

          ||   exactly one        (modality 1, cardinality 1)
          o|   zero or one        (modality 0, cardinality 1)
          }|   one or many        (modality 1, cardinality many)
          o{   zero or many       (modality 0, cardinality many)

       The INNER symbol shows cardinality, the OUTER symbol shows modality.
    ```

    Points to note
    - A simple way to remember: **cardinality is the maximum, modality is the minimum.**
    - Modality decides whether the foreign key column is `NOT NULL`. That single decision is where modality actually shows up in the finished database.

## Indexing & Query Optimization (B-Tree, B+ Tree) (10)

1. **How indexing improve query performance?** *[Bangladesh Satellite Company Limited Assistant Engineer (CSE) 23.08.2025 compact it 1431 (ET: BUET)]*

   Answer: An `index` is a data structure that speeds up data retrieval by **reducing the number of disk accesses** needed to find a record. Without one the database must scan the whole table.

   How it works
   - The index stores a copy of the values from one chosen column, called the `search key`, together with a **pointer** to the matching row in the main table.
   - The index is kept **sorted**, so the database can jump straight to the value instead of reading every row.
   ```
      WITHOUT an index - full table scan
         read row 1, 2, 3, ... 1,000,000  until emp_id = 758423 is found
         -> up to a million disk reads

      WITH an index on emp_id
         search the sorted index (a B+ tree, 3-4 levels deep)
         -> about 4 disk reads, then 1 more to fetch the row
   ```

   Why the gain is so large
   - A disk read is thousands of times slower than a memory operation, so performance is judged by **how many disk blocks are touched**, not by comparisons.
   - A `B+ tree` index holds many keys per node, so the tree stays shallow — usually 3 or 4 levels even for millions of rows. Every lookup therefore costs a fixed, small number of reads.
   - The leaves of a B+ tree are **linked together**, so a range query (`WHERE salary BETWEEN 40000 AND 60000`) can be answered by walking along the leaves instead of searching again for every value.

   What indexing improves
   - **Faster lookups** for a specific value (`WHERE emp_id = 758423`).
   - **Less disk I/O**, so frequently used data can stay in memory.
   - **Faster sorting** on an indexed column, since the index is already in order.
   - **Steady speed as data grows** — a B+ tree lookup grows only logarithmically.
   - **Faster joins**, because the matching column can be looked up instead of scanned.
   - A `UNIQUE` index also **enforces data integrity** by preventing duplicates.

   The cost side
   - **Extra storage** — the index is a separate structure and can be large.
   - **Slower inserts, updates and deletes**, because every index must be maintained as well as the table.
   - **Maintenance overhead**, and choosing the right index needs an understanding of the actual query patterns.

   Points to note
   - An index helps only if the query actually uses the indexed column in its `WHERE`, `JOIN` or `ORDER BY`. Writing `WHERE UPPER(name) = 'KARIM'` usually prevents the index on `name` from being used at all.
   - Indexing a column with very few distinct values (such as gender) rarely helps, because the database still ends up reading most of the table.

   Why an index is fast
   ![A B-tree index structure in which each node holds several sorted keys and pointers to child nodes, keeping every leaf at the same depth so any key is found in a few disk reads](images/btree-structure.png)

   *Without an index the engine performs a **full table scan** — every row read from disk. With a B+ tree index the keys are sorted and the tree is shallow and wide, so even a million-row table is reached in three or four node reads. The cost is extra storage and slower **writes**, because every insert, update and delete must maintain the index too. (Diagram: GeeksforGeeks, "Introduction of B-Tree".)*

2. **Briefly describe primary key, foreign key and indexing in relational database and their relationship. Do you think database indexing always makes applications faster? Explain your answer.**

   Answer: These three work together but do different jobs: keys are about **correctness**, indexing is about **speed**.

   **Primary key**
   - A column (or set of columns) that uniquely identifies every row. It combines `UNIQUE` and `NOT NULL`, and a table has exactly one.
   - Enforces `entity integrity` — no duplicate and no missing identifier.

   **Foreign key**
   - A column in one table that references the primary key of another, linking the two. It **may repeat and may be NULL**, and a table may have several.
   - Enforces `referential integrity` — a value must either be `NULL` or match an existing parent row.

   **Indexing**
   - A data structure holding the `search key` values plus pointers to the matching rows, kept sorted so the database can find a value without scanning the table. It reduces the number of disk accesses.

   **How they relate**
   ```
      PRIMARY KEY  --(automatically creates)-->  a UNIQUE INDEX
                                                 (usually clustered)

      FOREIGN KEY  --(does NOT create)-------->  any index
                      but one is usually added by hand
   ```
   - The DBMS **automatically indexes the primary key**, because it has to check uniqueness on every insert — and an index is the only efficient way to do that. This is why lookups by primary key are always fast.
   - A **foreign key is not indexed automatically** in most databases. Without an index on it, every `JOIN` on that column and every parent-row delete forces a full scan of the child table.

   **"Do you think a foreign key column should be indexed?" — Yes.**
   ```sql
   CREATE INDEX idx_emp_dept ON Employee(dept_id);
   ```
   Three concrete reasons:
   - **Joins get much faster.** `Employee JOIN Department ON dept_id` is the most common query shape in any relational database.
   - **Parent deletes get faster.** Deleting a department makes the DBMS check every employee row for a reference. Without an index that is a full table scan every time.
   - **Filtering gets faster** — `WHERE dept_id = 10` is a very common query.

   The counter-argument, for balance
   - Every index slows down `INSERT`, `UPDATE` and `DELETE`, and takes extra storage. On a small lookup table, or a column almost never queried, the index may not be worth it.

   Points to note
   - Rule of thumb: **index every foreign key unless you have a measured reason not to.** It is one of the most common and most costly omissions in database design.

3. **অথবা, (ক) Indexing এবং Hashing এর পদ্ধতিগুলো বর্ণনা করুন** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 612 (ET: N/A)]*

   Answer: দুটিই দ্রুত data খুঁজে বের করার পদ্ধতি, কিন্তু কাজ করে ভিন্নভাবে — `Indexing` মান **সাজিয়ে** রাখে, আর `Hashing` মান থেকে **ঠিকানা হিসাব** করে।

   **Indexing (Ordered / Sequential organization)**

   Index entry গুলো `search key`-এর মান অনুসারে সাজানো থাকে, সাথে মূল টেবিলের row-এর pointer। দুই ধরনের হয়:
   - `Dense index` — ডাটা ফাইলের **প্রতিটি** search key মানের জন্য একটি entry থাকে।
   - `Sparse index` — শুধু **কিছু** record-এর জন্য entry থাকে; প্রতিটি entry একটি block-কে দেখায়। খুঁজতে হলে target-এর চেয়ে ছোট বা সমান সবচেয়ে বড় key-টি বের করে সেখান থেকে ধারাবাহিকভাবে এগোতে হয়।
   ```
      Sparse index-এর access cost = log2(n) + 1
      এখানে n = index file-এর block সংখ্যা

      উদাহরণ : n = 16 হলে  ->  log2(16) + 1 = 4 + 1 = 5 block access
   ```

   Indexing-এর প্রকারভেদ
   - `Primary indexing` — sorted ফাইলের primary key-এর উপর। প্রতিটি entry একটি block cover করে, block-এর প্রথম record-এর key ও তার pointer রাখে।
   - `Clustered indexing` — সম্পর্কিত record গুলো **ভৌতভাবে একসাথে** সাজিয়ে রাখা হয়। খোঁজা ও join দ্রুত হয়। key unique না হলে একাধিক column মিলিয়ে unique করা যায়।
   - `Secondary (non-clustered) indexing` — index শুধু pointer রাখে, data index-এর ক্রমে সাজানো থাকে না। বাড়তি একটি pointer অনুসরণ করতে হয় বলে কিছুটা ধীর। data sorted না থাকায় এখানে শুধু **dense** index সম্ভব। বইয়ের সূচিপত্রের মতো — পাতার নম্বর দেখায়, কিন্তু পাতা সাজায় না।
   - `Multilevel indexing` — index নিজেই memory-তে না আঁটলে তাকে ছোট ছোট block-এ ভেঙে স্তরে সাজানো হয়। বাইরের স্তর ভেতরের স্তরকে, ভেতরের স্তর data block-কে দেখায়।
   - `B-tree ও B+ tree indexing` — বাস্তবে সবচেয়ে বেশি ব্যবহৃত, কারণ গাছ অগভীর থাকে ও disk read কম লাগে।

   **Hashing (Hash organization)**

   একটি `hash function` key-কে সরাসরি একটি bucket (ঠিকানা)-এ পাঠায়। সাজানোর দরকার নেই, খোঁজারও দরকার নেই — হিসাব করলেই ঠিকানা পাওয়া যায়।
   ```
      h(emp_id) = emp_id mod 10

      emp_id 758423  ->  758423 mod 10 = 3  ->  সরাসরি bucket 3
      গড়ে O(1) — মাত্র একটি disk access
   ```
   - **সুবিধা:** exact-match query-তে (`WHERE emp_id = 758423`) অত্যন্ত দ্রুত।
   - **অসুবিধা:** `range query`-র জন্য **অনুপযুক্ত**। `WHERE salary BETWEEN 40000 AND 60000` — hash মান গুলো ছড়িয়ে ছিটিয়ে থাকে, ক্রম থাকে না, তাই পুরো ফাইল পড়তে হয়।
   - `Collision` — দুটি ভিন্ন key একই bucket-এ পড়লে তা সামলাতে chaining বা open addressing লাগে।

   তুলনা

   | Point | Indexing (ordered) | Hashing |
   |---|---|---|
   | গঠন | sorted index, B/B+ tree | hash function + bucket |
   | Exact match | log(n) | **O(1)** — সবচেয়ে দ্রুত |
   | Range query | **ভালো** (sorted, leaf linked) | অনুপযুক্ত |
   | ক্রম রক্ষা | হ্যাঁ | না |
   | ব্যবহার | সাধারণ purpose index | শুধু equality lookup |

   Points to note
   - Index-এর গুণ বিচার করা হয় পাঁচটি দিক দিয়ে: `access type` (কী ধরনের খোঁজা সমর্থন করে), `access time`, `insertion time`, `deletion time` এবং `space overhead`।

   ইনডেক্সিং ও হ্যাশিং
   ![A B-tree index with sorted keys spread across balanced nodes](images/btree-structure.png)

   ***Indexing (B+ tree)** — কী-গুলো সাজানো থাকে, তাই সমান (`=`) ও পরিসর (`BETWEEN`, `>`) দুই ধরনের অনুসন্ধানেই কাজ করে; খরচ O(log n)। (Diagram: GeeksforGeeks, "Introduction of B-Tree".)*

   ![Query processing stages from parsing through optimisation to evaluation](images/query-processing.webp)

   ***Hashing** — হ্যাশ ফাংশন সরাসরি ঠিকানা দেয়, তাই সমান (`=`) খোঁজায় গড়ে **O(1)**; কিন্তু সাজানো নয় বলে পরিসর অনুসন্ধানে একেবারেই কাজে লাগে না। তাই primary key lookup-এ hashing, আর range query-তে B+ tree। (Diagram: GeeksforGeeks, "Query Processing in DBMS".)*

4. **How does index tuning help in improving query performance?** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 747 (ET: N/A)]*

   Answer: `Index tuning` means reviewing which indexes a database actually has, and adjusting them so the real workload runs faster. An index is not free — it speeds up reads but slows down writes — so tuning is about finding the right balance for the queries that actually run.

   What index tuning involves
   - **Adding missing indexes** on columns used in `WHERE`, `JOIN` and `ORDER BY`. The most common omission is a foreign key column, which makes every join scan the whole child table.
   - **Removing unused or duplicate indexes.** Every extra index slows down `INSERT`, `UPDATE` and `DELETE`, because the index must be maintained too, and it consumes storage.
   - **Choosing the right columns and the right order** for a composite index. An index on `(dept_id, salary)` helps `WHERE dept_id = 10 AND salary > 50000`, but an index on `(salary, dept_id)` helps far less for that query.
   - **Choosing the index type** — clustered for a column often used for range scans, non-clustered for lookups, hash for pure equality matching.
   - **Covering indexes** — including the selected columns in the index itself, so the query is answered from the index alone without touching the table.
   - **Rebuilding fragmented indexes**, and keeping the optimizer's statistics up to date so it chooses the right plan.

   How it improves query performance
   ```
      Before tuning
         SELECT * FROM Employee WHERE dept_id = 10;
         -> no index on dept_id
         -> full table scan: 1,000,000 row reads

      After adding  CREATE INDEX idx_emp_dept ON Employee(dept_id);
         -> B+ tree lookup, about 4 block reads, then fetch matches
         -> hundreds of times faster
   ```
   - It reduces **disk I/O**, which is the real cost in a database. Fewer blocks read means more of the working data stays in memory.
   - It keeps query speed **steady as the table grows**, because a B+ tree lookup grows only logarithmically.

   The measurement step
   - Read the `execution plan` (`EXPLAIN`). If it reports a full table scan on a large table for a common query, an index is probably missing.
   - Check the slow-query log to find which queries actually matter. Tuning an index for a query nobody runs is wasted work.

   Points to note
   - **More indexes is not better.** A table with ten indexes may read quickly but write very slowly, and on a transaction-heavy system that is the wrong trade.
   - An index is ignored if the query hides the column inside a function — `WHERE YEAR(join_date) = 2024` usually cannot use an index on `join_date`, while `WHERE join_date >= '2024-01-01' AND join_date < '2025-01-01'` can.

   What tuning actually changes
   ![A balanced B-tree index with keys distributed across its nodes](images/btree-structure.png)

   *Index tuning means matching the indexes to the real workload: adding a **composite index** in the same column order the query filters, removing indexes nobody uses (each one taxes every write), and using **covering indexes** so the query is answered from the index alone without touching the table. (Diagram: GeeksforGeeks, "Introduction of B-Tree".)*

   ![The stages of query processing: parsing and translation, optimisation into an execution plan, and evaluation against the stored data](images/query-processing.webp)

   *The optimiser is what chooses between an index scan and a full scan — tuning works by giving it better options and better statistics. (Diagram: GeeksforGeeks, "Query Processing in DBMS".)*

5. **Construct a B+ tree index structure on emp_id for the given relation employee as shown below with n=4.** *[Titas Gas Assistant Engineer (CSE) 2021 compact it 824 (ET: BUET)]*

   Answer: The relation was not printed with the question, so the method is shown with a worked example for `n = 4`.

   What `n = 4` means
   - `n` is the **order** of the B+ tree. Each node can hold at most `n − 1 = 3` keys and have at most `n = 4` child pointers.
   - Each non-root internal node must stay at least half full: at least `⌈n/2⌉ = 2` children.
   - In a `B+ tree`, **all actual records live in the leaf nodes**; internal nodes hold only keys used to guide the search. The leaves are **linked together**, so range scans are fast.

   Worked example — building the index on `emp_id`
   ```
      Insert, in order : 10, 20, 30, 40, 50, 60, 70

      Step 1 - insert 10, 20, 30   (max 3 keys fit in a leaf)
         [ 10 | 20 | 30 ]

      Step 2 - insert 40 -> the leaf overflows, so SPLIT
         The middle key is COPIED up (not moved - this is B+ tree)

                    [ 30 ]
                   /      \
          [10|20]          [30|40]
             |----------------|      leaves are linked

      Step 3 - insert 50, 60
                    [ 30 ]
                   /      \
          [10|20]          [30|40|50|60]  -> overflow again, split

                 [ 30 | 50 ]
                /     |     \
         [10|20]  [30|40]  [50|60]
            |--------|--------|     linked leaves

      Step 4 - insert 70
                 [ 30 | 50 ]
                /     |     \
         [10|20]  [30|40]  [50|60|70]
            |--------|--------|
   ```

   Reading the finished structure
   - The root `[30 | 50]` holds only **separator keys**, no records.
   - Every `emp_id` appears in a leaf, and the leaves are chained left to right.
   - To find `emp_id = 40`: at the root, 40 is between 30 and 50, so follow the middle pointer, then read the leaf `[30|40]`. Two levels, two block reads.
   - A range query such as `emp_id BETWEEN 20 AND 60` finds 20 in the first leaf and then simply **walks the leaf links** — no need to go back up the tree.

   Why B+ trees are used for database indexing
   - Internal nodes carry only keys, so each node fits **more entries**, the tree is **shorter**, and fewer disk reads are needed per lookup.
   - **Every record is reached at the leaf level**, so fetching any record costs the same, predictable number of disk accesses.
   - Linked leaves make **range queries** efficient — this is the main reason B+ trees beat B-trees for databases.

   Points to note
   - The key difference from a B-tree: in a **B-tree** the middle key is **moved** up and records can live in internal nodes; in a **B+ tree** it is **copied** up and all records stay in the leaves.

6. **What is Indexing? Write down the usages of Indexing.** *[RAKUB Assistant Database Administrator 2020 compact it 1015 (ET: E-Zone)]*

   Answer: `Indexing` is a technique that speeds up data retrieval by **reducing the number of disk accesses** needed to find a record, so the database does not have to scan the whole table.

   How it is built
   - An index stores copies of the values from one chosen column, called the `search key`, along with **pointers** to the matching rows in the main table.
   - It is kept sorted (or hashed), so the required value can be located directly.
   ```
      Index on emp_id              Employee table
      key     | pointer            emp_id | name  | salary
      --------+--------            -------+-------+-------
      101     |  -----------> row   101   | Karim | 45000
      102     |  -----------> row   102   | Rahim | 60000
      103     |  -----------> row   103   | Jolil | 50000
   ```

   Usages of indexing
   - **Faster queries for a specific value** — `WHERE emp_id = 103` becomes a few block reads instead of a full scan.
   - **Less disk I/O**, so frequently used data can remain in memory.
   - **Faster sorting** on the indexed column, because the index is already in order.
   - **Query speed stays steady as the data grows**, since a B+ tree lookup grows only logarithmically.
   - **Faster joins**, because the join column can be looked up rather than scanned.
   - **Enforcing data integrity** — a `UNIQUE` index prevents duplicate values.
   - **Efficient range queries** — in a B+ tree the leaves are linked, so a range can be read by walking along them.

   Types of index
   - `Primary index` — on the primary key of a sorted file; one entry per block.
   - `Clustered index` — related records are stored physically together in key order, which speeds up retrieval and joins.
   - `Secondary (non-clustered) index` — holds pointers only; the data is not in index order, so an extra pointer must be followed. Only a **dense** index is possible here.
   - `Dense index` — one entry for every search-key value. `Sparse index` — entries for only some records, each pointing to a block.
   - `Multilevel index` — when the index itself is too big for memory, it is split into levels.

   The costs
   - **Extra storage**, which can be significant.
   - **Slower inserts and updates**, because every index must be maintained too.
   - Choosing the right index strategy is difficult and depends on understanding the real query patterns.

   Points to note
   - Index quality is judged on five measures: `access types` supported, `access time`, `insertion time`, `deletion time` and `space overhead`.

   What an index is
   ![A B-tree with multiple keys per node and all leaves at the same level](images/btree-structure.png)

   *An index is a separate, ordered structure mapping key values to row locations — the book's index rather than the book. Use it on columns that appear in **WHERE**, **JOIN** and **ORDER BY**; avoid it on columns with very few distinct values, and on tables that are written far more often than read. (Diagram: GeeksforGeeks, "Introduction of B-Tree".)*

7. **(খ) Database এর ক্ষেত্রে Indexing এর কার্যকারিতা বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1096 (ET: N/A)]*

   Answer: `Indexing` হলো এমন একটি কৌশল যা **disk access-এর সংখ্যা কমিয়ে** data খুঁজে বের করা দ্রুততর করে, যাতে পুরো টেবিল scan করতে না হয়।

   কীভাবে কাজ করে
   - Index-এ একটি নির্বাচিত column-এর (যাকে `search key` বলে) মানগুলোর কপি থাকে, সাথে মূল টেবিলের সংশ্লিষ্ট row-এর **pointer**।
   - Index সাজানো (sorted) থাকে, তাই সরাসরি কাঙ্ক্ষিত মানে পৌঁছানো যায়।
   ```
      Index ছাড়া - full table scan
         ১, ২, ৩ ... ১০,০০,০০০ row পড়তে হবে
         -> দশ লক্ষ পর্যন্ত disk read

      emp_id-এর উপর index থাকলে
         sorted index (B+ tree, ৩-৪ স্তর) খুঁজে
         -> প্রায় ৪টি disk read, তারপর row আনতে আরও ১টি
   ```

   Indexing-এর কার্যকারিতা
   - **নির্দিষ্ট মান খোঁজা দ্রুত হয়** — `WHERE emp_id = 103` কয়েকটি block read-এ শেষ।
   - **Disk I/O কমে**, ফলে বেশি ব্যবহৃত data memory-তে থাকতে পারে।
   - **Sorting দ্রুত হয়**, কারণ index আগে থেকেই সাজানো।
   - **Data বাড়লেও গতি স্থির থাকে** — B+ tree-তে খোঁজার খরচ শুধু logarithmic হারে বাড়ে।
   - **Join দ্রুত হয়**, কারণ মিলানোর column scan না করে lookup করা যায়।
   - **Data integrity রক্ষা করে** — `UNIQUE` index duplicate ঢুকতে দেয় না।
   - **Range query দক্ষ হয়** — B+ tree-তে leaf গুলো পরস্পর যুক্ত থাকে।

   প্রকারভেদ

   | ধরন | বৈশিষ্ট্য |
   |---|---|
   | `Primary index` | sorted ফাইলের primary key-এর উপর; প্রতি block-এ একটি entry |
   | `Clustered index` | সম্পর্কিত record ভৌতভাবে একসাথে সাজানো; retrieval ও join দ্রুত |
   | `Secondary (non-clustered)` | শুধু pointer রাখে; data index-এর ক্রমে নয়, তাই একটু ধীর |
   | `Dense index` | প্রতিটি search key মানের জন্য একটি entry |
   | `Sparse index` | কিছু record-এর জন্য entry; প্রতিটি একটি block দেখায় |
   | `Multilevel index` | index নিজেই বড় হলে স্তরে স্তরে ভাগ করা হয় |

   খরচের দিক
   - **বাড়তি storage** লাগে, যা উল্লেখযোগ্য হতে পারে।
   - **Insert ও update ধীর হয়**, কারণ প্রতিটি index-ও হালনাগাদ করতে হয়।
   - সঠিক index কৌশল বাছাই কঠিন — বাস্তবে কোন query গুলো চলে তা বুঝতে হয়।

   Points to note
   - Index তখনই কাজে লাগে যখন query আসলেই ওই column-টি `WHERE`, `JOIN` বা `ORDER BY`-তে ব্যবহার করে। `WHERE UPPER(name) = 'KARIM'` লিখলে `name`-এর index সাধারণত ব্যবহৃতই হয় না।

8. **(ক) Sorting and Indexing-এর মধ্যে পার্থক্য লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1096 (ET: N/A)]*

   Answer: দুটিই data-কে ক্রমে সাজানোর সাথে জড়িত, কিন্তু উদ্দেশ্য ও ফলাফল সম্পূর্ণ আলাদা — `Sorting` প্রকৃত data সরিয়ে সাজায়, `Indexing` আলাদা একটি কাঠামো বানায়।

   | Point | Sorting | Indexing |
   |---|---|---|
   | কী করে | প্রকৃত record গুলোকে ক্রমে সাজিয়ে রাখে | key ও pointer নিয়ে আলাদা একটি কাঠামো বানায় |
   | মূল data | **সরে যায়**, নতুন ক্রমে বসে | **অপরিবর্তিত থাকে** |
   | বাড়তি জায়গা | লাগে না (in-place হলে) | **লাগে** — index আলাদা জায়গা নেয় |
   | কয়টি সম্ভব | টেবিল একবারে **একটিমাত্র** ক্রমে থাকতে পারে | একই টেবিলে **অনেকগুলো** index থাকতে পারে |
   | খরচ | একবারে পুরো ফাইল পুনর্বিন্যাস — ব্যয়বহুল | প্রতিটি insert/update-এ সামান্য রক্ষণাবেক্ষণ |
   | খোঁজার গতি | binary search সম্ভব, কিন্তু একটিমাত্র column-এ | যে কোনো indexed column-এ দ্রুত |
   | উদ্দেশ্য | ফলাফল নির্দিষ্ট ক্রমে দেখানো | খোঁজা দ্রুত করা |

   উদাহরণ দিয়ে পার্থক্য
   ```
      Employee টেবিল (ডিস্কে যেভাবে আছে)
      emp_id | name  | salary
      -------+-------+-------
       103   | Jolil | 50000
       101   | Karim | 45000
       102   | Rahim | 60000

      SORTING (salary অনুসারে) - প্রকৃত row গুলো সরে যায়
       101   | Karim | 45000
       103   | Jolil | 50000
       102   | Rahim | 60000
       -> এখন emp_id অনুসারে আর সাজানো নেই

      INDEXING (salary-র উপর) - মূল টেবিল অপরিবর্তিত, আলাদা কাঠামো
       salary | pointer                 মূল টেবিল আগের মতোই আছে
       -------+--------                 103 | Jolil | 50000
        45000 | -> row 2                101 | Karim | 45000
        50000 | -> row 1                102 | Rahim | 60000
        60000 | -> row 3
       -> emp_id-এর উপরেও আলাদা আরেকটি index রাখা যায়
   ```

   সম্পর্কটি
   - `Clustered index` দুটির মাঝামাঝি — এটি সম্পর্কিত record গুলোকে **ভৌতভাবে একসাথে ক্রমে** সাজিয়ে রাখে। তাই একটি টেবিলে clustered index **একটিই** হতে পারে, ঠিক যেমন sorting একটিই।
   - `Secondary index` প্রকৃত ক্রম বদলায় না, তাই একই টেবিলে অনেকগুলো থাকতে পারে।

   Points to note
   - মনে রাখার সহজ উপায়: **sorting মানে বইয়ের পাতাগুলো নতুন করে সাজানো; indexing মানে বইয়ের পেছনে একটি সূচিপত্র বানানো।** সূচিপত্র বানালে বইয়ের পাতা সরাতে হয় না, আর একই বইয়ে বিষয়ভিত্তিক ও লেখকভিত্তিক — একাধিক সূচিপত্র রাখা যায়।

9. **What is the purpose of index in database?** *[DESCO Assistant Engineer (CSE) 2016 compact it 1267 (ET: N/A)]*

   Answer: The purpose of an `index` in a database is to **speed up data retrieval by reducing the number of disk accesses** needed to find a record, so the database does not have to scan the entire table.

   The core purposes
   - **Fast lookup of a specific value.** `WHERE emp_id = 103` becomes a few block reads instead of reading a million rows.
   - **Less disk I/O**, which is the real bottleneck in a database. Fewer blocks read means more of the working data stays in memory.
   - **Faster sorting** on the indexed column, because the index already holds the values in order.
   - **Faster joins**, since the matching column can be looked up rather than scanned.
   - **Efficient range queries** — in a B+ tree the leaves are linked, so `BETWEEN` can be answered by walking along them.
   - **Steady performance as the table grows**, because a B+ tree lookup cost grows only logarithmically.
   - **Enforcing uniqueness** — a `UNIQUE` index prevents duplicate values, which is why the DBMS automatically creates one for every primary key.

   How it achieves this
   ```
      An index stores the SEARCH KEY values plus POINTERS to the rows.
      It is kept sorted, so the database can jump straight to the value.

         index on emp_id                 Employee table
         key  | pointer                  emp_id | name  | salary
         -----+--------                  -------+-------+-------
         101  | --------------> row       101   | Karim | 45000
         102  | --------------> row       102   | Rahim | 60000
         103  | --------------> row       103   | Jolil | 50000
   ```

   ```sql
   CREATE INDEX idx_emp_salary ON Employee(salary);
   CREATE UNIQUE INDEX idx_emp_email ON Employee(email);
   DROP INDEX idx_emp_salary ON Employee;
   ```

   The price paid
   - Extra storage for the index structure.
   - Slower `INSERT`, `UPDATE` and `DELETE`, because every index must be updated too.
   - Choosing which indexes to create requires understanding the real query patterns.

   Points to note
   - The book analogy is exact: an index is the **contents page**, pointing to where things are without reordering the pages themselves.
   - An index on a column with very few distinct values (such as gender) usually does not help, because the database still ends up reading most of the table.

   The purpose
   ![A B-tree index keeping keys sorted across shallow, wide nodes](images/btree-structure.png)

   *In a **B+ tree** — the form databases actually use — all the data pointers live in the **leaves**, and the leaves are chained together. That is what makes range queries (`BETWEEN`, `>`, `ORDER BY`) efficient: find the start, then walk the leaf chain. (Diagram: GeeksforGeeks, "Introduction of B-Tree".)*

10. **How hashtable is used in database?** *[DESCO Assistant Engineer (CSE) 2016 compact it 1267 (ET: N/A)]*

    Answer: A `hash table` is used in a database as a **hashing-based file organisation and index**. A `hash function` maps a search key directly to a `bucket` — a storage address — so the record can be reached by **calculation** instead of searching.

    How it works
    ```
       h(key) = key mod 10          (a simple hash function)

       emp_id 758423  ->  758423 mod 10 = 3   ->  go straight to bucket 3
       emp_id 100205  ->  100205 mod 10 = 5   ->  go straight to bucket 5

       Average cost: O(1) - about ONE disk access.
       No searching, no tree to walk down.
    ```
    ```
       Buckets on disk
       +----------+----------+----------+----------+
       | bucket 0 | bucket 1 | bucket 2 | bucket 3 |  ...
       +----------+----------+----------+----------+
                                             |
                                     emp_id 758423 lives here
    ```

    Where it is used in a database
    - **Hash index** — for pure equality lookups, `WHERE emp_id = 758423`.
    - **Hash file organisation** — records themselves are placed in buckets by their key.
    - **Hash joins** — the database builds an in-memory hash table on the smaller table's join column, then scans the larger table and probes the hash table. This is often the fastest way to join two large tables.
    - **Grouping and duplicate removal** — `GROUP BY` and `DISTINCT` are frequently implemented with a hash table.
    - **Partitioning** — hash partitioning spreads rows evenly across partitions or servers.

    **The major limitation**
    ```
       Hashing is UNSUITABLE for range queries.

       WHERE salary BETWEEN 40000 AND 60000
          -> hash values are deliberately scattered, so consecutive
             salaries land in unrelated buckets. There is no order
             to walk along, so the whole file must be read.

       A B+ tree handles this easily, because its leaves are LINKED.
    ```

    `Collision` — two different keys hashing to the same bucket
    - Handled by `chaining` (a linked list of overflow records in that bucket) or `open addressing` (placing the record in the next free bucket).
    - Too many collisions destroy the O(1) advantage, so the hash function and the number of buckets must be chosen carefully.
    - `Dynamic hashing` (extendible or linear hashing) grows the bucket count as data grows, avoiding the need to rehash everything at once.

    Hashing vs ordered indexing

    | Point | Hashing | B+ tree indexing |
    |---|---|---|
    | Exact match | **O(1)** — fastest | O(log n) |
    | Range query | **Unsuitable** | Efficient — linked leaves |
    | Order preserved | No | Yes |
    | `ORDER BY` support | No | Yes |
    | Best for | Equality lookups only | General-purpose |

    Points to note
    - This is why most database indexes default to a **B+ tree**, not a hash: a B+ tree is almost as fast for equality and far better for everything else. Hash indexes are used only where the workload is known to be pure equality lookup.

## Data Warehousing, Data Mining & Business Intelligence (9)

1. **Differentiate among Database, Data Warehouse and Data Mining with real world example.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 517 (ET: MIST)]*

   Answer: The three belong to different stages of the same journey — a `database` **runs** the business, a `data warehouse` **stores its history**, and `data mining` **finds patterns** in that history.

   | Point | Database | Data Warehouse | Data Mining |
   |---|---|---|---|
   | What it is | Software storing current operational data | A central repository integrating data from many sources | A **process** that discovers patterns in large datasets |
   | Purpose | Run day-to-day transactions | Support reporting and analysis | Support prediction and discovery |
   | Data held | Current, detailed | Current **and historical**, cleaned and integrated | Uses the warehouse as input |
   | Optimised for | Fast `INSERT`, `UPDATE`, `DELETE` | Complex read queries | Algorithms, not storage |
   | Typical operation | `SELECT balance WHERE acc_no = 123` | "total deposits per branch per quarter, last 5 years" | "which customers are likely to default?" |
   | Is it a thing or an activity? | A **system** | A **system** | An **activity** |

   A real-world example — one bank
   ```
      DATABASE (the core banking system)
         Rahim withdraws Tk 5,000 from his account right now.
         The balance drops from 50,000 to 45,000.
         -> only the CURRENT value matters; speed is everything.

      DATA WAREHOUSE
         Every transaction from all 200 branches, for the last 10 years,
         is extracted, cleaned and loaded in each night.
         -> "show deposits per branch per quarter since 2015"
            is answerable in seconds. No single database could do
            this without slowing down the live system.

      DATA MINING
         Algorithms run over that warehouse and find:
         "customers who reduce their average balance for three
          consecutive months and stop using the card are 7 times
          more likely to close the account."
         -> the bank now phones those customers before they leave.
   ```

   How they connect
   ```
      Operational Databases  ---ETL--->  Data Warehouse  ---mining--->  Patterns
      (what is happening now)            (what happened)               (what will happen)
   ```

   Points to note
   - The key distinction in one line: a database and a warehouse are **places where data sits**; data mining is **something you do to data**.
   - The warehouse exists because running heavy analytical queries on the live transaction database would slow down real customers. Separating them is the whole point.

2. **Discuss different tools and techniques to develop a Business Intelligence Dashboard for a bank. How can data be captured and aggregated from various sources within the bank to monitor the business performance?** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 519 (ET: MIST)]*

   Answer:

   Tools and techniques for a BI dashboard
   - ETL tools (Informatica, Talend, SSIS) extract data from core banking, CRM and loan systems, transform it into a common format, and load it into a data warehouse.
   - A data warehouse or data mart (Oracle, SQL Server, Snowflake) stores the integrated, historical data used for reporting.
   - OLAP cubes summarise data along dimensions such as branch, product and time, so users can drill down or roll up quickly.
   - Visualisation tools (Power BI, Tableau, QlikView) turn the summarised data into charts, KPIs and dashboards for management.

   Capturing and aggregating data across the bank
   - Each source system (core banking, ATM network, mobile banking, CRM) exports data on a schedule.
   - An ETL pipeline extracts this data, cleans and standardises it (currency, date formats, account IDs), and loads it into the central warehouse.
   - Fact tables (transactions, loans disbursed) are linked to dimension tables (branch, customer, time, product) so the dashboard can aggregate metrics like total deposits by branch by month.
   - The dashboard refreshes on a schedule (daily/hourly) and presents KPIs such as NPL ratio, deposit growth and branch profitability to management in near real time.

3. **Software scenario question- Business Intelligence Model** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 521 (ET: MIST)]*

   Answer: A `Business Intelligence (BI) model` is the design that turns raw operational data into information managers can act on. The scenario in such a question is always the same shape: data sits in several unconnected systems, and management needs one reliable picture.

   The standard BI architecture
   ```
      OPERATIONAL SOURCES        ETL           WAREHOUSE        PRESENTATION
      +-----------------+                   +-------------+
      | Core banking DB |---+               |             |   +---------------+
      | Card system     |---+--> Extract -->|  DATA       |-->| OLAP / BI     |
      | Loan system     |---+    Transform  |  WAREHOUSE  |   | tools         |
      | External feeds  |---+    Load       |             |   +---------------+
      +-----------------+                   +-------------+          |
                                                   |                 v
                                                   +--> Data Marts   Dashboards
                                                        (per dept)   & Reports
   ```

   The layers, one by one
   - **Data sources** — the operational systems, databases and external feeds that supply the raw data.
   - **ETL process** — `Extract` the data from each source, `Transform` it into a common, clean format (fixing formats, removing duplicates, resolving conflicting codes), and `Load` it into the warehouse. This is where most of the real work lies.
   - **Data warehouse** — the central store of cleaned, transformed data, usually organised multidimensionally so analytical queries are fast.
   - **Metadata** — describes the structure, source and usage of the warehouse data, so analysts know what each figure actually means.
   - **Data marts** — smaller, focused repositories derived from the warehouse, one per business area (retail banking, cards, loans).
   - **OLAP tools** — enable multidimensional analysis and complex queries: slicing by branch, by product, by quarter.
   - **End-user access tools** — dashboards and BI tools that let business users query and generate reports without writing SQL.

   A worked scenario — a bank
   ```
      Problem  : the MD asks "which branches are losing deposits?"
                 Nobody can answer - the figures live in four systems
                 that disagree with each other.

      Model    : nightly ETL pulls from core banking, cards and loans
                 -> warehouse keeps 10 years of daily balances
                 -> a Retail data mart holds branch-level summaries
                 -> an OLAP cube lets the MD slice by branch x quarter
                 -> the dashboard shows a red arrow on falling branches

      Result   : one number, one source of truth, answered in seconds.
   ```

   Points to note
   - The hardest part of any BI model is **not the dashboard, it is the ETL**. If two systems define "active customer" differently, the dashboard will be confidently wrong.
   - Separating the warehouse from the operational database is essential: heavy analytical queries on the live system would slow down real customers at the counter.

4. **(খ) Big data বলতে কি বুঝায়? Big data এর বৈশিষ্ট্যগুলো লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 766 (ET: N/A)]*

   Answer: `Big Data` বলতে এমন বিশাল ও জটিল dataset বোঝায় যা প্রচলিত tool দিয়ে দক্ষভাবে প্রক্রিয়া করা যায় না। এই data আসে ডিজিটাল ডিভাইস, সেন্সর, অ্যাপ্লিকেশন ও অনলাইন প্ল্যাটফর্ম থেকে।

   **Big Data-এর বৈশিষ্ট্য — 5 V's**

   | V | অর্থ | ব্যাখ্যা |
   |---|---|---|
   | `Volume` | পরিমাণ | data-র আকার বিশাল — terabyte থেকে petabyte |
   | `Velocity` | গতি | data অত্যন্ত দ্রুত তৈরি ও আসতে থাকে, প্রায়ই real-time-এ |
   | `Variety` | বৈচিত্র্য | নানা রকম রূপ — টেবিল, ছবি, ভিডিও, লেখা, log |
   | `Veracity` | নির্ভরযোগ্যতা | data কতটা সঠিক ও বিশ্বাসযোগ্য; অনেক data অসম্পূর্ণ বা ভুল থাকে |
   | `Value` | উপযোগিতা | এত data থেকে আসলে কাজের তথ্য বের করা যায় কিনা — এটাই মূল উদ্দেশ্য |

   **Big Data-এর প্রকারভেদ**
   - `Structured` — সারি ও কলামে সাজানো, সাধারণত relational database-এ। উদাহরণ: গ্রাহকের রেকর্ড, বিক্রয় লেনদেন, কর্মচারীর তথ্য।
   - `Semi-structured` — নির্দিষ্ট টেবিল আকারে নয়, কিন্তু tag, key বা metadata আছে। উদাহরণ: `JSON`, `XML`, ইমেইল।
   - `Unstructured` — কোনো পূর্বনির্ধারিত কাঠামো নেই। উদাহরণ: ছবি, ভিডিও, অডিও, সোশ্যাল মিডিয়া পোস্ট, ডকুমেন্ট।

   **প্রযুক্তি**
   - `Hadoop` — বিশাল dataset-এর জন্য distributed storage ও batch processing।
   - `Apache Spark` — দ্রুত distributed processing ও analytics, প্রায়ই in-memory হিসাব করে।
   - `NoSQL database` — scalable ও নমনীয় সংরক্ষণ। উদাহরণ: MongoDB, Cassandra।
   - অন্যান্য: `Apache Kafka` (real-time streaming), `Hive` ও `Pig` (Hadoop-এ query), এবং `data lake` (কাঁচা data রাখার জায়গা)।

   **প্রয়োগক্ষেত্র**
   - **খুচরা ব্যবসা:** Amazon ও Daraz কেনাকাটা ও ব্রাউজিং-এর ইতিহাস বিশ্লেষণ করে পণ্যের সুপারিশ দেয়।
   - **অর্থ ও ব্যাংকিং:** লেনদেন বিশ্লেষণ করে সম্ভাব্য প্রতারণা শনাক্ত করা হয়।
   - **স্বাস্থ্যসেবা:** রোগীর রেকর্ড বিশ্লেষণ করে স্বাস্থ্য প্রবণতা ও চিকিৎসার সিদ্ধান্তে সহায়তা।
   - **পরিবহন:** Uber ও Pathao GPS ও ট্রাফিক data দিয়ে রুট ও সময় নির্ধারণ করে।

   Points to note
   - প্রচলিত relational database এই data সামলাতে পারে না মূলত দুটি কারণে — আকার একটি মেশিনে আঁটে না, আর unstructured data টেবিলে বসানো যায় না। এজন্যই `NoSQL` ও `Hadoop`-এর মতো horizontally scalable প্রযুক্তি দরকার হয়।

5. **Write down different stage of data mining?** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1055 (ET: AUST)]*
   a) Data Purification
   b) Data Integration
   c) Data Selection
   d) Data Transformation
   e) Data Mining (The Final Stage)
   f) Pattern Evaluation
   g) Knowledge Representation

   Answer: The stages given in the question form the standard Knowledge Discovery in Databases (KDD) pipeline.

   - a) Data Cleaning/Purification — removes noise, missing values and inconsistent data.
   - b) Data Integration — combines data coming from multiple heterogeneous sources into one consistent store.
   - c) Data Selection — retrieves only the data relevant to the analysis task from the integrated store.
   - d) Data Transformation — converts data into a form suitable for mining, e.g., normalisation or aggregation.
   - e) Data Mining — applies algorithms (clustering, classification, association rules) to extract patterns.
   - f) Pattern Evaluation — identifies the genuinely interesting, useful patterns among everything the mining step produced.
   - g) Knowledge Representation — presents the discovered knowledge to the user through visualisation, reports or dashboards.

6. **Database tuning and database mining বলতে কী বোঝেন?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1077 (ET: N/A)]*

   Answer: দুটি সম্পূর্ণ আলাদা কাজ — `Database tuning` ডাটাবেজকে **দ্রুত** করে, আর `Data mining` ডাটাবেজ থেকে **জ্ঞান** বের করে।

   **Database Tuning**

   ডাটাবেজের কর্মক্ষমতা (performance) বাড়ানোর প্রক্রিয়া — অর্থাৎ query যেন দ্রুত চলে এবং resource যেন কম লাগে।

   কী কী করা হয়
   - `Index tuning` — প্রয়োজনীয় column-এ index যোগ করা, অপ্রয়োজনীয় index বাদ দেওয়া। সবচেয়ে বড় প্রভাব এখানেই।
   - `Query tuning` — ধীরগতির query খুঁজে বের করে নতুন করে লেখা; `EXPLAIN` দিয়ে execution plan পড়া।
   - `Schema tuning` — প্রয়োজনে denormalization করে join কমানো, সঠিক data type বাছাই করা।
   - `Hardware ও configuration tuning` — memory buffer, cache size, disk বিন্যাস ঠিক করা।
   - `Statistics হালনাগাদ রাখা`, যাতে query optimizer সঠিক পরিকল্পনা বেছে নিতে পারে।
   ```
      Tuning-এর আগে : SELECT * FROM Employee WHERE dept_id = 10;
                      index নেই -> full table scan, ১০ লক্ষ row পড়া

      Tuning-এর পরে : CREATE INDEX idx_emp_dept ON Employee(dept_id);
                      -> B+ tree lookup, প্রায় ৪টি block read
   ```

   **Data Mining**

   বিশাল dataset থেকে আগে অজানা, কাজে লাগার মতো **প্যাটার্ন, নিয়ম ও সম্পর্ক** আবিষ্কারের প্রক্রিয়া, যাতে ব্যবসায়িক সিদ্ধান্ত নেওয়া যায়।

   প্রধান কৌশলগুলো
   - `Classification` — কোন শ্রেণিতে পড়বে তা পূর্বাভাস দেওয়া (ঋণ ফেরত দেবে কি দেবে না)। Bayes, rule-based, KNN।
   - `Clustering` — মিল থাকা জিনিস দলবদ্ধ করা (গ্রাহক segmentation)। k-means, hierarchical।
   - `Regression` — সংখ্যামান পূর্বাভাস (আগামী মাসের বিক্রয়)।
   - `Association rule mining` — কোন জিনিসের সাথে কোনটি কেনা হয় (market basket analysis)। Apriori, FP-Growth।

   পার্থক্য এক নজরে

   | Point | Database Tuning | Data Mining |
   |---|---|---|
   | উদ্দেশ্য | গতি ও কর্মক্ষমতা বাড়ানো | লুকানো প্যাটার্ন খুঁজে বের করা |
   | কাজ করে | ডাটাবেজ **সিস্টেমের** উপর | ডাটাবেজের **data**-র উপর |
   | কে করে | DBA | ডেটা বিশ্লেষক / ডেটা সায়েন্টিস্ট |
   | ফলাফল | একই উত্তর, কিন্তু দ্রুত | সম্পূর্ণ নতুন তথ্য |
   | উদাহরণ | query ২ মিনিট থেকে ২ সেকেন্ডে নামানো | "এই গ্রাহকেরা অ্যাকাউন্ট বন্ধ করে দিতে পারেন" |

   Points to note
   - নাম দুটিতে "database" থাকলেও সম্পর্ক নেই। মনে রাখার সহজ উপায়: **tuning ইঞ্জিন ঠিক করে, mining সোনা খোঁজে।**

7. **(ক) Data Mining and Data Warehousing বলতে কী বোঝায়? এদের মধ্যে সম্পর্ক কী? এদের উপকারিতা কী?** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1095-1096 (ET: N/A)]*

   Answer: **Data Warehousing কী**

   `Data Warehouse` হলো একটি কেন্দ্রীয় ভাণ্ডার, যা একাধিক উৎস থেকে data সংগ্রহ করে একত্র করে। এটি প্রতিষ্ঠানকে বিপুল পরিমাণ **বর্তমান ও ঐতিহাসিক** data সংরক্ষণ ও বিশ্লেষণ করতে দেয়, query ও reporting-এর জন্য। এর মূল উদ্দেশ্য — পরিষ্কার, সামঞ্জস্যপূর্ণ ও সময়োপযোগী data দিয়ে **সিদ্ধান্ত গ্রহণে সহায়তা করা**।

   এর গঠন
   - `Data sources` — operational সিস্টেম, ডাটাবেজ ও বাইরের feed যা কাঁচা data দেয়।
   - `ETL process` — উৎস থেকে data বের করে (Extract), উপযুক্ত রূপে বদলে (Transform), warehouse-এ ঢোকায় (Load)।
   - `Data warehouse database` — পরিষ্কার ও রূপান্তরিত data-র কেন্দ্রীয় ভাণ্ডার, সাধারণত multidimensional ভাবে সাজানো।
   - `Metadata` — warehouse-এর data-র গঠন, উৎস ও ব্যবহার বর্ণনা করে।
   - `Data marts` — warehouse থেকে তৈরি ছোট, নির্দিষ্ট বিভাগভিত্তিক ভাণ্ডার।
   - `OLAP tools` — multidimensional বিশ্লেষণ ও জটিল query চালায়।
   - `End-user access tools` — dashboard ও BI tool, যা দিয়ে ব্যবসায়িক ব্যবহারকারী নিজেই রিপোর্ট বের করেন।

   **Data Mining কী**

   বিশাল dataset থেকে আগে অজানা, অর্থবহ **প্যাটার্ন ও সম্পর্ক** আবিষ্কারের প্রক্রিয়া। প্রধান কৌশল: `classification` ও `prediction`, `regression analysis`, `clustering`, এবং `association rule mining` (market basket analysis, Apriori, FP-Growth)।

   **এদের মধ্যে সম্পর্ক**
   ```
      Operational DB  --ETL-->  DATA WAREHOUSE  --mining-->  প্যাটার্ন ও জ্ঞান
      (যা এখন ঘটছে)              (যা ঘটেছে)                  (যা ঘটতে পারে)
   ```
   - Data warehouse হলো **জায়গা**, data mining হলো **কাজ**। Warehouse গুদাম, mining সেই গুদামে খোঁজাখুঁজি।
   - Mining-এর জন্য পরিষ্কার, একত্রিত ও ঐতিহাসিক data দরকার — warehouse ঠিক সেটিই সরবরাহ করে। Warehouse ছাড়া mining চালাতে হলে প্রতিবার আলাদা আলাদা সিস্টেম থেকে data জোড়া লাগাতে হতো।
   - অর্থাৎ warehouse mining-কে **সম্ভব ও নির্ভরযোগ্য** করে তোলে।

   **উপকারিতা**

   Data warehouse-এর উপকারিতা
   - কেন্দ্রীভূত data থেকে দ্রুত ও উন্নত সিদ্ধান্ত।
   - শক্তিশালী business intelligence ও পরিচালন অন্তর্দৃষ্টি।
   - উচ্চ data গুণমান ও সামঞ্জস্য।
   - বিশাল ও বর্ধনশীল dataset সামলানোর ক্ষমতা (scalability)।

   Data mining-এর উপকারিতা
   - গ্রাহক আচরণ বোঝা ও segmentation।
   - প্রতারণা শনাক্তকরণ ও ঝুঁকি নিরূপণ।
   - বিক্রয় ও চাহিদার পূর্বাভাস।
   - পণ্যের সুপারিশ ও লক্ষ্যভিত্তিক বিপণন।

   Points to note
   - Warehouse-এর অসুবিধাও আছে — খরচ বেশি, দক্ষ লোকবল লাগে, তৈরি হতে সময় লাগে এবং বিভিন্ন উৎস যুক্ত করা কঠিন।

8. **What is Data warehouse? Why We Need Data Warehouse? Advantages of Data warehousing.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162 (ET: N/A)]*

   Answer: A `data warehouse` is a **central repository that collects and integrates data from multiple sources**. It lets an organisation store and analyse large volumes of current **and historical** data for querying and reporting. Its main goal is to support decision-making with clean, consistent and timely data.

   **Why we need a data warehouse**

   The problem it solves
   ```
      Without a warehouse - a bank with four systems:
         Core banking DB : current balances
         Card system     : card transactions
         Loan system     : loan records
         Branch files    : local spreadsheets

      The MD asks "which branches are losing deposits?"
         - the four systems disagree on what a "customer" is
         - none of them keeps data older than 2 years
         - running the query on the live system slows down the counter
         -> nobody can answer.
   ```
   - **Operational databases are built for transactions, not analysis.** They are optimised for fast `INSERT` and `UPDATE` on current data, and they keep little history.
   - **Running heavy analytical queries on the live database slows down real customers.** Separating the two is the main practical reason warehouses exist.
   - **Data is scattered and inconsistent** across systems. The warehouse gives a single, unified view.
   - **History is needed for trend analysis.** The warehouse keeps years of data that the operational system has long since archived.

   How it is built
   ```
      Operational sources ---> ETL ---> DATA WAREHOUSE ---> OLAP / BI tools
                            Extract           |            Dashboards, reports
                            Transform         +--> Data marts (per department)
                            Load
   ```
   - `ETL` extracts data from each source, transforms it into a common clean format, and loads it into the warehouse.
   - `Metadata` describes the structure, source and usage of the data.
   - `Data marts` are smaller, focused subsets for one business area.

   **Advantages of data warehousing**
   - **Better, faster decisions**, because all the data sits in one place.
   - **Strong business intelligence** and operational insight.
   - **High data quality and consistency** — the ETL step cleans and reconciles conflicting values.
   - **Scalability** for large and growing datasets.
   - **Historical analysis** — trends over years become visible.
   - **The live system stays fast**, because analysts query the warehouse instead.

   The costs, for balance
   - High cost, the need for skilled staff, long setup time, and real difficulty integrating different source systems.

   Points to note
   - A one-line distinction worth remembering: a **database** holds what is happening *now* and is optimised for writing; a **data warehouse** holds what has happened *over years* and is optimised for reading.

9. **Explain data warehouse with figure. Describe fact table and dimension table with example.** *[ICT Ministry Assistant Programmer 2017 compact it 1243-1244 (ET: N/A)]*

   Answer:

   ![Data warehouse architecture diagram showing operational source systems feeding an ETL layer, which loads the central data warehouse, with data marts and OLAP tools above it serving end-user reporting](images/data-warehouse-architecture.webp)

   *Source systems feed ETL, which loads the warehouse; OLAP and BI tools read from it. (Diagram: GeeksforGeeks, "Data Warehousing".)*

   ```
      Operational Source 1 ---+
      Operational Source 2 ---+--->  ETL  --->  [ DATA WAREHOUSE ]
      External Data        ---+    Extract            |
                                   Transform          +--> Data Marts
                                   Load               |
                                                      +--> OLAP / BI Tools
                                                              |
                                                              v
                                                     Dashboards & Reports
   ```

   Fact table
   - Holds the measurable, numeric business facts — the "what happened" — such as `sale_amount`, `quantity_sold`. It also stores foreign keys pointing to the related dimension tables.
   - Example: `Sales_Fact(product_id, store_id, date_id, quantity_sold, sale_amount)`.

   Dimension table
   - Holds the descriptive context around a fact — the "who, what, where, when" — such as product name, store location or calendar date.
   - Example: `Product_Dim(product_id, product_name, category, brand)`, `Store_Dim(store_id, city, region)`, `Date_Dim(date_id, day, month, year)`.

   - Together they form a star schema: one central fact table surrounded by its dimension tables, which is the standard layout for a data warehouse.

## Database Backup & Disaster Recovery (9)

1. **Difference between incremental backup and differential backup. Which is more suitable for the banking system?** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 319 (ET: N/A)]*

   Answer:

   | Point | Incremental backup | Differential backup |
   |---|---|---|
   | What it backs up | Only data changed since the last backup (full or incremental) | Only data changed since the last full backup |
   | Backup size | Smallest, fastest to take | Grows larger each day until the next full backup |
   | Restore process | Restore the last full backup, then every incremental in order | Restore the last full backup, then only the latest differential |
   | Restore speed | Slower (many small backups to apply) | Faster (only two backups needed) |
   | Storage use | Lowest | Higher than incremental |

   Which is more suitable for banking
   - A differential backup is generally preferred for core banking systems, because restore speed matters most when recovering from a failure — banking cannot tolerate a long, error-prone chain of many incremental restores. Many banks combine both: frequent incrementals through the day plus a differential/full backup at day end. <!-- verify -->

2. **Database Data Loss based case study type question......**

    Answer: A data-loss case study always has the same shape: something destroyed or corrupted the data, and the question is **what should have been in place beforehand**, and **what to do now**.

    The common causes of data loss
    - **Hardware failure** — a disk crash, a controller fault, a power surge.
    - **Human error** — a `DELETE` or `UPDATE` run without a `WHERE` clause, or a `DROP TABLE` on the wrong server. This is the most frequent cause in practice.
    - **Software failure** — a DBMS bug or a crash that leaves the files inconsistent.
    - **Malicious action** — ransomware encrypting the database, or a disgruntled insider.
    - **Natural disaster or site loss** — fire, flood, building damage.

    What should have been in place — the prevention side

    | Control | What it protects against |
    |---|---|
    | Regular **backups**, stored **offsite** | Disk failure, site loss, ransomware |
    | **Tested restores** | A backup that silently never worked |
    | **Transaction logs** kept separately | Recovering to a point in time, not just to last night |
    | `RAID` on the data disks | A single disk failing |
    | **Replication** to a standby server | The whole primary server failing |
    | `GRANT`/`REVOKE` least privilege | A junior staff member dropping a table |
    | A **soft delete** flag instead of real deletes | Accidental deletion of business records |

    What to do now — the recovery steps
    ```
       1. STOP further writes to the affected database at once.
          Every new write makes recovery harder.
       2. Identify WHAT was lost and WHEN - check the logs to find
          the exact statement and timestamp.
       3. Restore the most recent FULL backup to a SEPARATE server.
          Never restore straight over the live database.
       4. Apply the transaction logs forward, stopping just BEFORE
          the damaging statement. This is point-in-time recovery.
       5. Verify the recovered data with the business users.
       6. Switch over, then write an incident report and fix the
          gap that allowed it.
    ```

    Two numbers every plan must state
    - `RPO` (Recovery Point Objective) — **how much data you can afford to lose**, measured in time. An RPO of 15 minutes means backups or log shipping must run at least every 15 minutes.
    - `RTO` (Recovery Time Objective) — **how long you can afford to be down** before service returns.

    Points to note
    - **A backup that has never been restored is not a backup.** The most common and most costly discovery during a real incident is that the nightly job had been failing silently for months.
    - Backups must be stored **offline or immutable**. Ransomware deliberately encrypts the backup drive if it can reach it.

3. **What do you understand about the IT disaster recovery plan? Describe your approach to disaster recovery and business continuity planning for the data centre of your office.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 333 (ET: BIBM)]*

    Answer: An `IT disaster recovery (DR) plan` is a documented, tested set of procedures for restoring IT systems and data after a serious disruption — a fire, a flood, a cyber-attack, a hardware failure or a major human error.

    The two numbers the whole plan is built around
    ```
       RPO - Recovery Point Objective
             How much data can we afford to LOSE?
             RPO = 15 minutes  ->  backups/log shipping every 15 minutes

       RTO - Recovery Time Objective
             How long can we afford to be DOWN?
             RTO = 1 hour      ->  a warm standby is needed; restoring
                                   from tape would take far too long
    ```
    Every other decision — backup frequency, replication type, standby site — follows from these two.

    My approach, step by step

    **1 — Business impact analysis**
    List every system, decide how critical each is, and agree the RPO and RTO **with the business**, not with IT alone. Core banking may need RPO ≈ 0; an internal notice board may tolerate a day.

    **2 — Backup strategy**
    - `Full` backup — a complete copy. Slower to take, but recovery is consistent and fast.
    - `Differential` — everything changed since the last **full** backup. Restore needs only the full plus the **latest** differential.
    - `Incremental` — everything changed since the last backup **of any type**. Saves the most space, but restore needs the full plus **every** incremental since.
    - `Hot (online)` backup is taken while the database is running — the least disruptive. `Cold (offline)` backup is taken with the database shut down, so the files are certainly consistent.
    - Keep copies **offsite** and **immutable**, so ransomware cannot reach them.

    **3 — Redundancy**
    `RAID` for disk failure, **replication** to a standby server, and clustering with automatic failover for the most critical systems.

    **4 — A documented recovery procedure**
    Written steps, in order, with named owners and phone numbers. It must be usable by whoever is on duty at 3 a.m., not only by the person who wrote it.

    **5 — Regular testing**
    Restore drills on a schedule. This is the step most organisations skip, and it is the one that decides whether the plan actually works.

    **6 — Review after every incident and every major change.**

    A simple recovery sequence
    ```
       Detect  ->  Declare the disaster  ->  Switch to standby site
               ->  Restore from backup + apply transaction logs
               ->  Verify data with business users
               ->  Resume service  ->  Write the incident report
    ```

    Points to note
    - `Disaster recovery` is the technical restoration of systems; `business continuity` is the wider plan for keeping the organisation running meanwhile (alternate premises, manual procedures, customer communication). An exam often asks for this distinction.
    - **An untested DR plan is a document, not a plan.** The only proof is a completed restore drill.

4. **একটি MySQL database এর ডাটা ব্যাক আপ ও ব্যাক আপ করা ডাটা রিস্টোর করার কমান্ড লিখ।** *[BTCL - JAM ( Technical) 05.04.2024 compact it 382 (ET: BUET)]*

    Answer: MySQL-এ backup ও restore করা হয় `mysqldump` ও `mysql` কমান্ড দিয়ে। দুটিই terminal থেকে চালাতে হয়, MySQL prompt-এর ভেতরে নয়।

    **ব্যাক আপ নেওয়া — `mysqldump`**
    ```bash
    # একটি ডাটাবেজের ব্যাক আপ
    mysqldump -u root -p mydb > mydb_backup.sql

    # একটি নির্দিষ্ট টেবিলের ব্যাক আপ
    mysqldump -u root -p mydb employee > employee_backup.sql

    # একাধিক ডাটাবেজ
    mysqldump -u root -p --databases db1 db2 > multi_backup.sql

    # সার্ভারের সব ডাটাবেজ
    mysqldump -u root -p --all-databases > all_backup.sql
    ```
    - `-u root` — ব্যবহারকারীর নাম। `-p` — পাসওয়ার্ড চাইবে (নিরাপত্তার জন্য কমান্ডে লেখা হয় না)।
    - `>` চিহ্নটি আউটপুটকে `.sql` ফাইলে পাঠায়। ফাইলটিতে থাকে `CREATE TABLE` ও `INSERT` স্টেটমেন্ট — অর্থাৎ এটি একটি `logical backup`।

    **রিস্টোর করা — `mysql`**
    ```bash
    # আগে ডাটাবেজটি তৈরি করে নিতে হয় (না থাকলে)
    mysql -u root -p -e "CREATE DATABASE mydb;"

    # তারপর ব্যাক আপ ফাইল থেকে রিস্টোর
    mysql -u root -p mydb < mydb_backup.sql
    ```
    - এবার `<` চিহ্ন — ফাইল থেকে কমান্ডগুলো পড়ে MySQL-এ চালানো হয়।

    MySQL prompt-এর ভেতর থেকেও রিস্টোর করা যায়:
    ```sql
    CREATE DATABASE mydb;
    USE mydb;
    SOURCE /home/user/mydb_backup.sql;
    ```

    কাজের কিছু বাড়তি option
    ```bash
    # ব্যাক আপ নিয়ে সাথে সাথে compress করা
    mysqldump -u root -p mydb | gzip > mydb_backup.sql.gz

    # compressed ফাইল থেকে রিস্টোর
    gunzip < mydb_backup.sql.gz | mysql -u root -p mydb

    # শুধু গঠন, কোনো data ছাড়া
    mysqldump -u root -p --no-data mydb > schema_only.sql

    # ব্যাক আপ চলাকালে টেবিল lock না করা (InnoDB-র জন্য)
    mysqldump -u root -p --single-transaction mydb > mydb_backup.sql
    ```

    Points to note
    - `--single-transaction` ব্যবহার করলে ব্যাক আপ নেওয়ার সময় ডাটাবেজ চালু থাকতে পারে — একে `hot backup` বলে। এটি ছাড়া বড় ডাটাবেজে টেবিল lock হয়ে ব্যবহারকারীরা আটকে যেতে পারেন।
    - ব্যাক আপ ফাইলটি **অন্য একটি মেশিনে** রাখুন। একই ডিস্কে রাখলে ডিস্ক নষ্ট হলে ব্যাক আপও যাবে।
    - **যে ব্যাক আপ কখনো restore করে দেখা হয়নি, সেটি ব্যাক আপ নয়।** নিয়মিত restore পরীক্ষা করুন।

5. **In the context of data management, what are the primary differences between data recovery and data backup? Provide real-world examples of when each is employed effectively.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 539 (ET: MIST)]*

    Answer: The two are opposite halves of the same safety system: **backup is what you do before**, **recovery is what you do after**.

    | Point | Data Backup | Data Recovery |
    |---|---|---|
    | What it is | Making and keeping extra copies of data | Bringing data back after loss or corruption |
    | When it happens | **Before** anything goes wrong — routinely | **After** something has gone wrong |
    | Nature | Preventive | Corrective |
    | Frequency | Scheduled — daily, hourly, continuous | Only when an incident occurs |
    | Output | A backup file or replica | A working, consistent database |
    | Depends on | Nothing | **The backup existing and being valid** |
    | Who does it | Usually automated | A DBA, under pressure |
    | Measured by | How often it runs (RPO) | How long it takes (RTO) |

    How they fit together
    ```
       Normal operation
          ---> take backups on schedule, keep them offsite
               verify them by test-restoring

       Incident (disk crash / wrong DELETE / ransomware)
          ---> RECOVERY begins
               restore the latest full backup
               apply transaction logs forward
               stop just before the damaging statement
               verify, then resume service
    ```
    Recovery can never be better than the backup it is built from. That is why the two are always discussed together.

    Types of backup worth naming
    - `Full` — a complete copy. Slower to take, but recovery is consistent and fast.
    - `Differential` — changes since the last **full** backup. Restore needs the full plus the **latest** differential only.
    - `Incremental` — changes since the last backup **of any type**. Smallest and fastest to take, but restore needs the full plus **every** incremental since.
    - `Hot (online)` — taken while the database runs; the least disruptive. `Cold (offline)` — taken with the database shut down, so the files are certainly consistent.

    Recovery techniques worth naming
    - `Restore from backup` — the basic case.
    - `Point-in-time recovery` — restore a full backup, then replay the transaction log up to a chosen moment. This is what undoes an accidental `DELETE` without losing the rest of the day's work.
    - `Rollback / rollforward` using the DBMS log, which is how the database recovers itself after a crash.
    - `Failover` to a replica, when the whole server is gone.

    Points to note
    - Two numbers connect them: `RPO` (how much data you can afford to lose) drives the **backup** schedule; `RTO` (how long you can afford to be down) drives the **recovery** method.
    - **A backup that has never been restored is not a backup.** The only proof is a completed test restore.

6. **To achieve a '0-bit data loss' for its 24 x 7 x 365 banking operation, what steps or technology should an online bank employ to safeguard its data against any potential threats of data loss?** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 518 (ET: MIST)]*

    Answer: "Zero data loss" means an `RPO` (Recovery Point Objective) of **zero** — not a single committed transaction may be lost, even if the primary site is destroyed. For 24×7×365 banking this is achievable, but only by combining several technologies.

    **1 — Synchronous replication (the core requirement)**
    ```
       ASYNCHRONOUS                      SYNCHRONOUS
       commit on primary                 commit on primary
            |                                 |
            v  (sends later)                  v  waits for standby to
       standby lags by seconds           confirm the write, THEN
            |                            confirms to the application
       PRIMARY DIES -> those                  |
       seconds are LOST                  PRIMARY DIES -> standby already
                                         has every committed transaction
                                         -> ZERO data loss
    ```
    - The cost is latency: every commit waits for the standby to acknowledge. The two sites must therefore be close enough on the network for this to be acceptable.

    **2 — Database clustering with automatic failover**
    Oracle Data Guard in maximum-protection mode, SQL Server Always On availability groups, or MySQL InnoDB Cluster. If the primary fails, the standby is promoted automatically within seconds, so the `RTO` stays small too.

    **3 — Disk-level redundancy**
    `RAID 1` or `RAID 10` on every data volume, redundant controllers and dual power supplies, so a single disk or component failure never even reaches the database layer.

    **4 — Continuous transaction-log shipping (archive logging)**
    Every change is written to the log **before** it is applied, and the logs are shipped continuously. This is what makes `point-in-time recovery` possible — essential for the *other* kind of data loss, a wrong `DELETE`, which replication would faithfully copy to the standby.

    **5 — A geographically separate DR site**
    A second data centre far enough away that one flood or fire cannot take both. Usually synchronous to a nearby site plus asynchronous to a distant one.

    **6 — Regular, tested backups kept offline and immutable**
    Replication protects against hardware failure but **not** against ransomware or human error, because both are replicated instantly. Only an immutable offline backup protects against those.

    **7 — Operational controls**
    Least-privilege access, change control on production, and restore drills on a schedule.

    Putting it together
    ```
       Hardware failure   -> RAID + clustering, failover in seconds
       Server failure     -> synchronous standby, zero data loss
       Site failure       -> remote DR site
       Human error        -> transaction logs, point-in-time recovery
       Ransomware         -> immutable offline backups
    ```

    Points to note
    - Zero data loss is about **committed** transactions. A transaction still in flight when the server dies was never committed, so losing it is correct behaviour — that is `atomicity` doing its job.
    - Replication alone is **not** a backup. It copies mistakes as faithfully as it copies good data.

7. **MySQL database এর ক্ষেত্রে Backup and Restore করার কমান্ড লিখ?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 865 (ET: BUET)]*

    Answer: MySQL-এ backup ও restore-এর জন্য দুটি কমান্ড ব্যবহার হয় — `mysqldump` (ব্যাক আপ নিতে) এবং `mysql` (ফিরিয়ে আনতে)। দুটিই terminal থেকে চালাতে হয়।

    **Backup**
    ```bash
    mysqldump -u root -p database_name > backup_file.sql
    ```
    উদাহরণ:
    ```bash
    mysqldump -u root -p bankdb > bankdb_backup.sql
    ```
    - `-u root` ব্যবহারকারীর নাম, `-p` দিলে পাসওয়ার্ড চাইবে।
    - `>` চিহ্ন আউটপুটকে ফাইলে পাঠায়। ফাইলটিতে `CREATE TABLE` ও `INSERT` স্টেটমেন্ট থাকে।

    **Restore**
    ```bash
    mysql -u root -p database_name < backup_file.sql
    ```
    উদাহরণ:
    ```bash
    mysql -u root -p -e "CREATE DATABASE bankdb;"     # আগে ডাটাবেজ বানান
    mysql -u root -p bankdb < bankdb_backup.sql       # তারপর restore
    ```
    - এবার `<` চিহ্ন — ফাইল থেকে কমান্ড পড়ে চালানো হয়।

    MySQL prompt-এর ভেতর থেকে restore
    ```sql
    CREATE DATABASE bankdb;
    USE bankdb;
    SOURCE /home/user/bankdb_backup.sql;
    ```

    কাজের বাড়তি কিছু option
    ```bash
    mysqldump -u root -p --all-databases > all.sql        # সব ডাটাবেজ
    mysqldump -u root -p bankdb employee > emp.sql        # একটি টেবিল
    mysqldump -u root -p --no-data bankdb > schema.sql    # শুধু গঠন
    mysqldump -u root -p bankdb | gzip > bankdb.sql.gz    # compress করে
    mysqldump -u root -p --single-transaction bankdb > bankdb.sql  # hot backup
    ```

    Points to note
    - `--single-transaction` দিলে ব্যাক আপ চলাকালে ডাটাবেজ চালু রাখা যায় (`hot backup`), টেবিল lock হয় না। চালু ব্যাংকিং সিস্টেমে এটি জরুরি।
    - ব্যাক আপ ফাইল **অন্য মেশিনে বা offsite** রাখুন — একই ডিস্কে রাখলে ডিস্ক নষ্ট হলে ব্যাক আপও হারাবে।
    - নিয়মিত **restore করে পরীক্ষা করুন**। যে ব্যাক আপ কখনো restore করা হয়নি, সেটি ব্যাক আপ নয়।

8. **Describe what are the ways for no data loss?** *[RAKUB Assistant Database Administrator 2020 compact it 1015-1016 (ET: E-Zone)]*

    Answer: "No data loss" means an `RPO` (Recovery Point Objective) of zero — not one committed transaction is lost. No single technique achieves it; it takes several layers, because the different causes of loss need different defences.

    **1 — Synchronous replication to a standby server**
    The primary waits for the standby to confirm each write **before** telling the application the commit succeeded. If the primary dies, the standby already holds every committed transaction.
    ```
       Asynchronous : standby lags by seconds -> those seconds are LOST
       Synchronous  : standby confirmed first -> ZERO loss
    ```
    The price is latency on every commit, so the two sites must be close on the network.

    **2 — Clustering with automatic failover**
    Oracle Data Guard, SQL Server Always On, or MySQL InnoDB Cluster. The standby is promoted within seconds, so downtime (`RTO`) stays small as well.

    **3 — Disk redundancy — RAID 1 or RAID 10**
    Plus redundant controllers and power supplies, so a single disk failure never reaches the database at all.

    **4 — Continuous transaction logging and log shipping**
    Every change is written to the log **before** being applied, and logs are shipped continuously. This is what enables `point-in-time recovery` — restore the last full backup, then replay the log up to the moment just before the damage.

    **5 — Regular backups, offsite and immutable**
    - `Full` backup — a complete copy; consistent and fast to restore.
    - `Differential` — changes since the last full backup; restore needs full + latest differential.
    - `Incremental` — changes since the last backup of any type; smallest, but restore needs full + every incremental.
    - Keep copies **offline or immutable**, because ransomware deliberately attacks reachable backup drives.

    **6 — Operational controls**
    Least-privilege access so a junior user cannot `DROP` a table, change control on production, and `soft delete` (an `is_active` flag) instead of real deletes for business records.

    **7 — Tested restore drills**
    The only proof that any of the above works.

    Why one technique is never enough
    ```
       Disk fails        -> RAID handles it
       Server fails      -> synchronous standby handles it
       Site burns down   -> remote DR site handles it
       Someone runs a wrong DELETE
                         -> replication COPIES the mistake instantly.
                            Only transaction logs + point-in-time
                            recovery can undo it.
       Ransomware        -> replication copies the encryption too.
                            Only an immutable offline backup survives.
    ```

    Points to note
    - **Replication is not a backup.** It protects against hardware and site failure, but it faithfully copies human error and malware. Both layers are required.
    - A transaction still in flight when the server dies was never committed, so losing it is correct — that is `atomicity` working as designed. Zero data loss refers only to **committed** transactions.

9. **Differentiate between full, incremental, and differential backups, and recommend a backup strategy for a bank that needs to minimize data loss and recovery time.** *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

   Answer: A `backup` is a copy of database or system files kept safe so data can be restored after a crash, hardware failure, or cyberattack. **Full**, **Incremental**, and **Differential** backups differ in how much data they copy, how fast they run, and how quickly they restore.

   Comparison of Backup Types

   | Feature | Full Backup | Incremental Backup | Differential Backup |
   |---|---|---|---|
   | What it copies | All selected data every time | Only changes since the **last backup** (any type) | All changes since the **last full backup** |
   | Backup Speed | Slowest | Fastest | Moderate (slower as days pass) |
   | Storage Needed | Highest | Lowest | Moderate (grows until next full) |
   | Restore Speed | Fastest (1 backup set) | Slowest (needs Full + every Incremental in order) | Fast (needs Full + latest Differential only) |
   | Failure Risk | Low | Higher (if one incremental breaks, later ones fail) | Low |

   Recommended Backup Strategy for a Bank
   A bank must minimize both **data loss (RPO)** and **recovery time (RTO)**, so relying on a single backup type is not enough. A practical, industry-standard strategy is:
   - **Weekly Full Backup:** Take a complete full backup every weekend (during low-traffic hours).
   - **Daily Differential Backup:** Take a differential backup every night so recovery only needs the last full backup plus one differential file—much faster and safer than chaining many incremental backups.
   - **Continuous Transaction Log Backups:** Back up database transaction logs every few minutes (or use synchronous replication to a standby site). This allows `Point-in-Time Recovery (PITR)` so almost zero transactions are lost if a crash happens mid-day.
   - **3-2-1 Rule:** Keep 3 copies of data, on 2 different media types, with at least 1 copy off-site (or in an immutable cloud vault) to protect against fire or ransomware.

## PL/SQL & Database Triggers (7)

1. **Explain Database Trigger with example.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*

   Answer: A `trigger` is a stored procedure that runs **automatically** when an `INSERT`, `UPDATE` or `DELETE` occurs on a table. It is used to automate actions and to help keep data consistent. Nobody calls it — the database fires it by itself, and that is the difference from an ordinary stored procedure, which must be called.

   The syntax names the trigger, sets the **timing** (`BEFORE` or `AFTER`), sets the **event**, names the **target table**, and runs its body `FOR EACH ROW`.
   ```
      CREATE TRIGGER <name>
      {BEFORE | AFTER} {INSERT | UPDATE | DELETE} ON <table>
      FOR EACH ROW
      BEGIN
          ... the action ...
      END;
   ```
   - `BEFORE` triggers suit **validation or changing a value** before it is stored.
   - `AFTER` triggers suit **logging, or updating another table**, once the row is already written.
   - Inside the body, `OLD.column` is the value before the change and `NEW.column` the value after.

   Types of trigger
   - `DML triggers` — fire on INSERT, UPDATE, DELETE. These are the common ones.
   - `DDL triggers` — fire on CREATE, ALTER, DROP, used to protect the schema.
   - `Logon triggers` — fire when a user connects, used for session auditing.

   **Example 1 — stamp the update time automatically (BEFORE UPDATE)**
   ```sql
   CREATE TRIGGER update_timestamp
   BEFORE UPDATE ON users
   FOR EACH ROW
   BEGIN
       SET NEW.updated_at = CURRENT_TIMESTAMP;
   END;
   ```
   The application never sets `updated_at`; the trigger fills it on every update.

   **Example 2 — keep an audit history (AFTER UPDATE)**
   ```sql
   CREATE TRIGGER trg_employee_audit
   AFTER UPDATE ON Employee
   FOR EACH ROW
   BEGIN
       INSERT INTO Employee_Audit(emp_id, old_salary, new_salary, changed_at)
       VALUES (OLD.emp_id, OLD.salary, NEW.salary, NOW());
   END;
   ```
   ```
      Employee before :  emp_id = 7,  salary = 50000

      Command         :  UPDATE Employee SET salary = 60000 WHERE emp_id = 7;

      Employee after  :  emp_id = 7,  salary = 60000
      Employee_Audit  :  emp_id = 7, old_salary = 50000,
                         new_salary = 60000, changed_at = 2025-01-01 10:30
   ```
   The user wrote **one** UPDATE, yet **two** tables changed. The second change was the trigger's work.

   **Example 3 — reject invalid data (BEFORE INSERT, Oracle style)**
   ```sql
   CREATE TRIGGER validate_grade
   BEFORE INSERT ON student_grades
   FOR EACH ROW
   BEGIN
      IF :new.grade < 0 OR :new.grade > 100 THEN
         RAISE_APPLICATION_ERROR(-20001, 'Invalid grade value.');
      END IF;
   END;
   ```

   Points to note
   - **The dialects differ.** MySQL writes `NEW.col` and `SET`; Oracle writes `:new.col` and raises errors with `RAISE_APPLICATION_ERROR`; SQL Server uses `RAISERROR` with `INSERTED`/`DELETED` tables. Always say which database you are writing for.
   - **Never let a trigger update the same table it fires on.** An `AFTER INSERT ON Student` that runs `UPDATE Student` causes recursion, and MySQL rejects it outright. Use a `BEFORE` trigger with `SET NEW.col` instead.
   - Triggers are invisible to anyone reading only the application code, so document every one. List them with `SHOW TRIGGERS;` (MySQL) or by querying `sys.triggers` (SQL Server).

2. **Database program with base and high- level language (SQL) to find out the interest rate from the given database table.** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 321 (ET: N/A)]*

   Answer: The question asks for the same job done two ways — directly in `SQL` (the high-level, declarative language) and inside a `PL/SQL` block (the procedural language built on top of it).

   The table
   ```sql
   CREATE TABLE InterestRate (
       account_type VARCHAR(20) PRIMARY KEY,
       rate         DECIMAL(5,2)
   );

   INSERT INTO InterestRate VALUES ('Savings', 4.50);
   INSERT INTO InterestRate VALUES ('Fixed',   7.25);
   INSERT INTO InterestRate VALUES ('Current', 0.00);
   ```

   Method 1 — plain SQL (high-level, declarative)
   ```sql
   SELECT rate FROM InterestRate WHERE account_type = 'Savings';
   ```
   ```
      rate
      ----
      4.50
   ```
   You state *what* you want; the database decides how to find it. Perfect for a one-off lookup, but it cannot hold a variable, take a decision, or loop.

   Method 2 — PL/SQL procedure (procedural)
   ```sql
   CREATE OR REPLACE PROCEDURE GetInterestRate(
       p_type IN  VARCHAR2,
       p_rate OUT NUMBER
   ) AS
   BEGIN
       SELECT rate INTO p_rate
       FROM InterestRate
       WHERE account_type = p_type;
   EXCEPTION
       WHEN NO_DATA_FOUND THEN
           p_rate := 0;
           DBMS_OUTPUT.PUT_LINE('No such account type: ' || p_type);
   END;
   ```
   Calling it:
   ```sql
   DECLARE
       v_rate NUMBER;
   BEGIN
       GetInterestRate('Savings', v_rate);
       DBMS_OUTPUT.PUT_LINE('Interest rate = ' || v_rate || '%');
   END;
   ```

   Method 3 — using the rate to compute actual interest
   ```sql
   SELECT a.account_no,
          a.balance,
          i.rate,
          a.balance * i.rate / 100 AS yearly_interest
   FROM Account a
   JOIN InterestRate i ON a.account_type = i.account_type;
   ```

   Why both exist

   | Point | Plain SQL | PL/SQL |
   |---|---|---|
   | Style | Declarative — says *what* | Procedural — says *how* |
   | Variables | No | Yes (`DECLARE`) |
   | IF / LOOP | No | Yes |
   | Error handling | No | Yes (`EXCEPTION`) |
   | Reusable | Only as a saved query | Yes, as a named procedure |
   | Network trips | One per statement | One call runs the whole block |

   Points to note
   - `SELECT ... INTO` is the PL/SQL way of putting a query result into a variable. It raises `NO_DATA_FOUND` if nothing matches and `TOO_MANY_ROWS` if more than one row matches — which is exactly why the `EXCEPTION` block matters.

3. **(c) Define dynamic SQL and trigger with examples.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 693 (ET: N/A)]*

   Answer: **Dynamic SQL**

   `Dynamic SQL` is SQL whose statement text is **built as a string while the program is running**, then executed — instead of being fixed when the program is written. It is needed when the table name, column list or conditions are not known in advance.
   ```sql
   -- Oracle / PL/SQL
   DECLARE
       v_table VARCHAR2(30) := 'Employee';
       v_count NUMBER;
   BEGIN
       EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM ' || v_table INTO v_count;
       DBMS_OUTPUT.PUT_LINE('Rows: ' || v_count);
   END;
   ```
   ```sql
   -- MySQL
   SET @sql = CONCAT('SELECT * FROM ', 'Employee', ' WHERE salary > ?');
   PREPARE stmt FROM @sql;
   SET @s = 30000;
   EXECUTE stmt USING @s;
   DEALLOCATE PREPARE stmt;
   ```

   | Point | Static SQL | Dynamic SQL |
   |---|---|---|
   | Statement fixed at | Compile time | Run time |
   | Speed | Faster — parsed and planned once | Slower — parsed on every execution |
   | Flexibility | Low | High |
   | Risk | Safe | **SQL injection**, if user input is concatenated |

   - **The danger:** building a statement by joining strings is exactly how `SQL injection` happens. Always pass user values as bind parameters (`USING`, `?`), never by string concatenation.

   **Trigger**

   A `trigger` is a stored procedure that runs **automatically** when an `INSERT`, `UPDATE` or `DELETE` occurs on a table. A procedure must be called; a trigger fires by itself.
   ```sql
   CREATE TRIGGER trg_employee_audit
   AFTER UPDATE ON Employee
   FOR EACH ROW
   BEGIN
       INSERT INTO Employee_Audit(emp_id, old_salary, new_salary, changed_at)
       VALUES (OLD.emp_id, OLD.salary, NEW.salary, NOW());
   END;
   ```
   - `BEFORE` triggers are used to validate or change a value before it is stored; `AFTER` triggers for logging or updating a related table.
   - `OLD.col` is the value before the change, `NEW.col` the value after.
   - The types are `DML triggers` (INSERT/UPDATE/DELETE), `DDL triggers` (CREATE/ALTER/DROP) and `logon triggers`.

   How the two differ

   | Point | Dynamic SQL | Trigger |
   |---|---|---|
   | What it is | A statement built at run time | Code that fires on an event |
   | Who runs it | The program, explicitly | The DBMS, automatically |
   | Purpose | Flexibility when the query is unknown in advance | Enforce rules, audit, synchronise tables |

4. **(b) Describe the application of trigger in database.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 795 (ET: N/A)]*

   Answer: A `trigger` runs automatically on `INSERT`, `UPDATE` or `DELETE`, which makes it the right tool whenever a rule must hold **no matter which application touches the data**.

   Applications of triggers in a database

   **1 — Audit logging**
   Keeping a permanent history of who changed what and when, without trusting every application to remember.
   ```sql
   CREATE TRIGGER trg_salary_audit
   AFTER UPDATE ON Employee
   FOR EACH ROW
   BEGIN
       INSERT INTO Salary_Audit(emp_id, old_salary, new_salary, changed_by, changed_at)
       VALUES (OLD.emp_id, OLD.salary, NEW.salary, CURRENT_USER(), NOW());
   END;
   ```

   **2 — Enforcing complex business rules** that a `CHECK` constraint cannot express, such as "a new salary may not exceed double the old one".

   **3 — Validating and correcting data before it is stored** (a `BEFORE` trigger)
   ```sql
   CREATE TRIGGER trg_upper_name
   BEFORE INSERT ON Customer
   FOR EACH ROW
   BEGIN
       SET NEW.name = UPPER(TRIM(NEW.name));
   END;
   ```

   **4 — Maintaining derived or summary data** — reducing `stock_quantity` whenever a sale row is inserted, or keeping a running account balance correct.
   ```sql
   CREATE TRIGGER trg_reduce_stock
   AFTER INSERT ON Sale
   FOR EACH ROW
   BEGIN
       UPDATE Product SET stock_qty = stock_qty - NEW.quantity
       WHERE product_id = NEW.product_id;
   END;
   ```

   **5 — Automatic timestamps**
   ```sql
   CREATE TRIGGER update_timestamp
   BEFORE UPDATE ON users
   FOR EACH ROW
   BEGIN
       SET NEW.updated_at = CURRENT_TIMESTAMP;
   END;
   ```

   **6 — Preventing invalid or unauthorised operations** — a `BEFORE DELETE` trigger can block the removal of a record that must be kept for audit.

   **7 — Protecting the schema (DDL triggers)** — blocking `DROP TABLE` on production, or recording every schema change.

   **8 — Session auditing (logon triggers)** — recording who connected and when.

   Points to note
   - The big advantage: the rule lives **in the database**, so it applies to every application, every script and every manual query. An application-level check can be bypassed by connecting with a SQL client; a trigger cannot.
   - The costs: triggers are invisible to anyone reading only the application code, they slow down every DML statement on that table, and a chain where trigger A fires trigger B which fires A again causes infinite recursion. Document them and keep them short.

5. **Suppose, ‘Employee’ table (emp_id, emp_name, dept_id, salary) and ‘Department’ table (dept_id, dept_name, increment_dept). Create a tigger to increment the salary of the employee by 10% whose salary is above 30000.** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 862 (ET: BUET)]*

   Answer: The rule is "increase salary by 10% for employees already earning above 30,000". The cleanest way is a `BEFORE UPDATE` row-level trigger, so the increased value is written directly instead of firing a second update on the same table.

   ```sql
   CREATE TRIGGER trg_salary_increment
   BEFORE UPDATE ON Employee
   FOR EACH ROW
   WHEN (NEW.salary > 30000)
   BEGIN
       SET NEW.salary = NEW.salary * 1.10;
   END;
   ```

   Dry run
   ```
      Employee before
      emp_id | emp_name | dept_id | salary
      -------+----------+---------+-------
       101   | Karim    |   10    | 45000
       102   | Rahim    |   10    | 25000
       103   | Jolil    |   20    | 60000

      Command : UPDATE Employee SET salary = salary;   -- triggers the rule

      Employee after
      emp_id | emp_name | dept_id | salary
      -------+----------+---------+--------
       101   | Karim    |   10    | 49500   <- 45000 x 1.10
       102   | Rahim    |   10    | 25000   <- unchanged, below 30000
       103   | Jolil    |   20    | 66000   <- 60000 x 1.10
   ```

   MySQL version — MySQL has no `WHEN` clause, so the test goes inside the body
   ```sql
   DELIMITER //
   CREATE TRIGGER trg_salary_increment
   BEFORE UPDATE ON Employee
   FOR EACH ROW
   BEGIN
       IF NEW.salary > 30000 THEN
           SET NEW.salary = NEW.salary * 1.10;
       END IF;
   END //
   DELIMITER ;
   ```

   Oracle version
   ```sql
   CREATE OR REPLACE TRIGGER trg_salary_increment
   BEFORE UPDATE ON Employee
   FOR EACH ROW
   WHEN (NEW.salary > 30000)
   BEGIN
       :NEW.salary := :NEW.salary * 1.10;
   END;
   ```

   If no trigger is wanted, the same job in one statement
   ```sql
   UPDATE Employee SET salary = salary * 1.10 WHERE salary > 30000;
   ```

   Points to note
   - `WHEN (NEW.salary > 30000)` restricts the increment to employees already earning above 30,000, and is evaluated before the body runs — cheaper than an `IF` inside.
   - Writing this as `AFTER UPDATE` with `UPDATE Employee SET ...` inside would be **wrong**: a trigger that updates the table it fires on causes recursion, and MySQL rejects it with "Can't update table ... in stored function/trigger".
   - The `Department.increment_dept` column suggests a variant where each department has its own rate. The trigger would then read it first: `SELECT increment_dept INTO v_rate FROM Department WHERE dept_id = NEW.dept_id;` and multiply by that.

6. **(a) What is the purpose of database trigger? Explain with an example.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 887 (ET: N/A)]*

   Answer: The `purpose` of a database trigger is to make the database **react automatically** to a data change, so that a rule is enforced no matter which application, script or user caused it. Triggers are used to automate actions and to help keep data consistent.

   The purposes, one by one
   - **Enforce complex business rules** that a simple `CHECK` constraint cannot express.
   - **Audit logging** — record who changed what and when, automatically.
   - **Validate or clean data before storing** it (a `BEFORE` trigger can correct the value).
   - **Maintain derived or summary data** in a related table.
   - **Block invalid operations** by raising an error, which aborts the statement.
   - **Guarantee the rule cannot be bypassed**, because it lives inside the database rather than in one application.

   Example — an audit trail on salary changes
   ```sql
   CREATE TABLE Salary_Audit (
       audit_id   INT AUTO_INCREMENT PRIMARY KEY,
       emp_id     INT,
       old_salary DECIMAL(10,2),
       new_salary DECIMAL(10,2),
       changed_by VARCHAR(50),
       changed_at DATETIME
   );

   CREATE TRIGGER trg_salary_audit
   AFTER UPDATE ON Employee
   FOR EACH ROW
   BEGIN
       INSERT INTO Salary_Audit(emp_id, old_salary, new_salary, changed_by, changed_at)
       VALUES (OLD.emp_id, OLD.salary, NEW.salary, CURRENT_USER(), NOW());
   END;
   ```
   ```
      Command executed by user 'hr_clerk':
         UPDATE Employee SET salary = 60000 WHERE emp_id = 101;

      Employee     : emp_id 101, salary 50000 -> 60000
      Salary_Audit : 101 | 50000 | 60000 | hr_clerk | 2025-01-01 10:30

      One UPDATE was written. Two tables changed.
      The audit row was written by the trigger, automatically.
   ```

   A second example — blocking an invalid value
   ```sql
   CREATE TRIGGER trg_check_salary
   BEFORE INSERT ON Employee
   FOR EACH ROW
   BEGIN
       IF NEW.salary < 0 THEN
           SIGNAL SQLSTATE '45000'
           SET MESSAGE_TEXT = 'Salary cannot be negative';
       END IF;
   END;
   ```

   Points to note
   - The key word in the purpose is **automatic**. A stored procedure does the same work but must be called; if a developer forgets to call it, the rule silently does not apply. A trigger cannot be forgotten.
   - The trade-off is that triggers are hidden from anyone reading only the application code, which makes bugs hard to trace. Document every trigger.

7. **Write a program in pl/SQL to find the heighest paid employees from employee table and store the data in HighestPaidEmp table.** *[Dutch Bangla Bank Ltd. Probationary Officer (Software) 2018 compact it 1199 (ET: N/A)]*

   Answer: `PL/SQL` (Procedural Language extensions to SQL) adds variables, `IF`, loops and exception handling to SQL, so the whole job can be done in one block inside the database.

   ![PL/SQL structure: PL/SQL comprises the PL/SQL Block, the PL/SQL Engine and the Database Server, and the block itself consists of DECLARE, BEGIN, EXCEPTION and END sections](images/plsql-block-gfg.webp)

   *The structure of a PL/SQL block. (Diagram: GeeksforGeeks, "PL/SQL Introduction".)*

   The tables
   ```sql
   -- source table
   CREATE TABLE Employee (
       emp_id   NUMBER PRIMARY KEY,
       emp_name VARCHAR2(50),
       dept_id  NUMBER,
       salary   NUMBER(10,2)
   );

   -- destination table
   CREATE TABLE HighestPaidEmp (
       emp_id   NUMBER,
       emp_name VARCHAR2(50),
       salary   NUMBER(10,2)
   );
   ```

   Method 1 — simplest, a single `INSERT ... SELECT`
   ```sql
   INSERT INTO HighestPaidEmp (emp_id, emp_name, salary)
   SELECT emp_id, emp_name, salary
   FROM Employee
   WHERE salary = (SELECT MAX(salary) FROM Employee);
   ```
   Using `=` with `MAX` rather than `ORDER BY ... LIMIT 1` means **all** employees tied at the top salary are stored, not just one.

   Method 2 — a PL/SQL block with a cursor loop
   ```sql
   DECLARE
       v_max_salary Employee.salary%TYPE;

       CURSOR c_top IS
           SELECT emp_id, emp_name, salary
           FROM Employee
           WHERE salary = v_max_salary;
   BEGIN
       -- find the highest salary
       SELECT MAX(salary) INTO v_max_salary FROM Employee;

       -- copy every employee earning it
       FOR rec IN c_top LOOP
           INSERT INTO HighestPaidEmp (emp_id, emp_name, salary)
           VALUES (rec.emp_id, rec.emp_name, rec.salary);
           DBMS_OUTPUT.PUT_LINE('Stored: ' || rec.emp_name || ' - ' || rec.salary);
       END LOOP;

       COMMIT;
   EXCEPTION
       WHEN NO_DATA_FOUND THEN
           DBMS_OUTPUT.PUT_LINE('Employee table is empty.');
       WHEN OTHERS THEN
           ROLLBACK;
           DBMS_OUTPUT.PUT_LINE('Error: ' || SQLERRM);
   END;
   /
   ```

   Dry run
   ```
      Employee
      emp_id | emp_name | salary
      -------+----------+-------
       101   | Karim    | 45000
       102   | Rahim    | 90000   <- highest
       103   | Jolil    | 90000   <- tied highest
       104   | Salma    | 60000

      v_max_salary = 90000

      HighestPaidEmp after the block
      emp_id | emp_name | salary
      -------+----------+-------
       102   | Rahim    | 90000
       103   | Jolil    | 90000

      Output:
         Stored: Rahim - 90000
         Stored: Jolil - 90000
   ```

   Structure of a PL/SQL block
   ```
      DECLARE     -- variables, cursors        (optional)
      BEGIN       -- the executable statements (required)
      EXCEPTION   -- error handling            (optional)
      END;
   ```

   Points to note
   - `Employee.salary%TYPE` makes the variable take the column's exact data type. If the column is later widened, the code still compiles — a habit worth keeping.
   - For a large table, Method 1 is far faster: one SQL statement instead of a row-by-row loop. The PL/SQL version is shown because the question asks for a *program*, and because it demonstrates cursors and exception handling.

## SQL Joins & Operations (7)

1. **What are the different types of join in SQL?** *[DESCO Assistant Engineer 20.05.2023 compact it 580 (ET: DESCO)]*

   Answer: A `JOIN` combines data from two or more tables based on a **related column** between them. Because normalization splits data across tables to avoid redundancy, a join is what puts the pieces back together for a query.

   The sample tables used below share the column `roll_no`
   ```
      student                         student_course
      roll_no | name  | age           roll_no | course_id
      --------+-------+----           --------+----------
         1    | Karim | 20               1    |  CSE101
         2    | Rahim | 21               1    |  CSE102
         3    | Jolil | 20               2    |  CSE101
         4    | Salma | 22               9    |  CSE103   <- no such student

      Jolil and Salma took no course. Row 9 has no matching student.
   ```

   **1 — INNER JOIN** (the keyword `JOIN` alone means the same)

   ![Venn diagram for INNER JOIN with only the overlapping middle region shaded](images/sql-join-inner.webp)

   *Only the matching rows from both sides. (Diagram: GeeksforGeeks, "SQL Join".)*

   Returns **only** rows that have matching values in both tables.
   ```sql
   SELECT student_course.course_id, student.name, student.age
   FROM student
   INNER JOIN student_course
   ON student.roll_no = student_course.roll_no;
   ```
   ```
      course_id | name  | age
      ----------+-------+----
       CSE101   | Karim | 20
       CSE102   | Karim | 20
       CSE101   | Rahim | 21
      (Jolil and Salma dropped; row 9 dropped)
   ```

   **2 — LEFT JOIN** (`LEFT OUTER JOIN` is equivalent)

   ![Venn diagram for LEFT JOIN with the whole left circle and the overlap shaded](images/sql-join-left.webp)

   *(Diagram: GeeksforGeeks, "SQL Join".)*

   Returns **all** rows from the left table and the matching rows from the right, with `NULL` where no match exists.
   ```sql
   SELECT student.name, student_course.course_id
   FROM student
   LEFT JOIN student_course
   ON student_course.roll_no = student.roll_no;
   ```
   ```
      Karim | CSE101
      Karim | CSE102
      Rahim | CSE101
      Jolil | NULL      <- kept, with NULL
      Salma | NULL
   ```

   **3 — RIGHT JOIN** (`RIGHT OUTER JOIN` is equivalent)

   ![Venn diagram for RIGHT JOIN with the whole right circle and the overlap shaded](images/sql-join-right.webp)

   *(Diagram: GeeksforGeeks, "SQL Join".)*

   The mirror image — all rows from the right table, `NULL` where the left has no match.

   **4 — FULL JOIN**

   ![Venn diagram for FULL JOIN with both circles entirely shaded](images/sql-join-full.webp)

   *(Diagram: GeeksforGeeks, "SQL Join".)*

   Combines the results of LEFT and RIGHT JOIN — all rows from both tables, with `NULL` filling the gaps.
   - **MySQL does not support `FULL OUTER JOIN`.** Simulate it with a `UNION` of a LEFT JOIN and a RIGHT JOIN.

   **5 — NATURAL JOIN**

   Joins the tables **automatically** on columns that have the same name and compatible data types, returning only rows where those values match. The common column appears **once** in the result, and no `ON` clause is written.
   ```sql
   SELECT student.name, student_course.course_id, age
   FROM student NATURAL JOIN student_course;
   ```

   **6 — CROSS JOIN** — every row of the first table paired with every row of the second (the Cartesian product). Rarely wanted on purpose; usually the result of forgetting the `ON` clause.

   **7 — SELF JOIN** — a table joined to itself using aliases, for hierarchies:
   ```sql
   SELECT e.name AS employee, m.name AS manager
   FROM Employee e JOIN Employee m ON e.manager_id = m.emp_id;
   ```

   Points to note
   - `INNER JOIN` loses unmatched rows on **both** sides. When a question says "include records that do not match", an **outer** join is required.

2. **Left joning and inner joining of a table.** *[BTCL Assistant Manager (Technical) 2023 compact it 594 (ET: BUET)]*

   Answer: The two differ in one thing: whether rows **without a match** are kept or thrown away.

   The sample tables
   ```
      student                         student_course
      roll_no | name  | age           roll_no | course_id
      --------+-------+----           --------+----------
         1    | Karim | 20               1    |  CSE101
         2    | Rahim | 21               1    |  CSE102
         3    | Jolil | 20               2    |  CSE101
         4    | Salma | 22

      Jolil and Salma took no course.
   ```

   **INNER JOIN — only the matches**

   ![Venn diagram for INNER JOIN with only the overlapping middle region shaded](images/sql-join-inner.webp)

   *(Diagram: GeeksforGeeks, "SQL Join".)*
   ```sql
   SELECT s.name, sc.course_id
   FROM student s
   INNER JOIN student_course sc ON s.roll_no = sc.roll_no;
   ```
   ```
      name  | course_id
      ------+----------
      Karim |  CSE101
      Karim |  CSE102
      Rahim |  CSE101

      3 rows. Jolil and Salma vanish entirely.
   ```

   **LEFT JOIN — everything on the left, matched or not**

   ![Venn diagram for LEFT JOIN with the whole left circle and the overlap shaded](images/sql-join-left.webp)

   *(Diagram: GeeksforGeeks, "SQL Join".)*
   ```sql
   SELECT s.name, sc.course_id
   FROM student s
   LEFT JOIN student_course sc ON s.roll_no = sc.roll_no;
   ```
   ```
      name  | course_id
      ------+----------
      Karim |  CSE101
      Karim |  CSE102
      Rahim |  CSE101
      Jolil |  NULL       <- kept with NULL
      Salma |  NULL       <- kept with NULL

      5 rows. Every student appears, course or no course.
   ```

   | Point | INNER JOIN | LEFT JOIN |
   |---|---|---|
   | Unmatched left rows | Dropped | **Kept**, right columns become `NULL` |
   | Unmatched right rows | Dropped | Dropped |
   | Row count | ≤ either table | ≥ number of left-table rows |
   | Answers | "which students took a course?" | "all students, and their courses if any" |

   The most useful trick — find rows with **no** match
   ```sql
   SELECT s.name
   FROM student s
   LEFT JOIN student_course sc ON s.roll_no = sc.roll_no
   WHERE sc.roll_no IS NULL;        -- -> Jolil, Salma
   ```
   This "LEFT JOIN + IS NULL" pattern is how you list customers who never ordered, or employees with no department.

   Points to note
   - `LEFT JOIN` and `LEFT OUTER JOIN` mean exactly the same thing; `OUTER` is optional.
   - Putting a condition on the right table in `WHERE` instead of `ON` silently turns a LEFT JOIN back into an INNER JOIN, because `NULL` fails the test. Keep right-table conditions in the `ON` clause.

3. **Which join is used for including not matching all records with output?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*

   Answer: An `OUTER JOIN` — and if **all** non-matching records from **both** tables must appear, specifically a `FULL JOIN` (FULL OUTER JOIN).

   ![Venn diagram for FULL JOIN with both circles entirely shaded](images/sql-join-full.webp)

   *FULL JOIN combines the results of LEFT and RIGHT JOIN. (Diagram: GeeksforGeeks, "SQL Join".)*

   Which join keeps which unmatched rows

   | Join | Unmatched left rows | Unmatched right rows |
   |---|---|---|
   | INNER JOIN | Dropped | Dropped |
   | LEFT JOIN | **Kept** | Dropped |
   | RIGHT JOIN | Dropped | **Kept** |
   | FULL JOIN | **Kept** | **Kept** |

   Example
   ```
      student                   student_course
      roll_no | name            roll_no | course_id
      --------+------           --------+----------
         1    | Karim              1    |  CSE101
         2    | Rahim              9    |  CSE103   <- no such student
         3    | Jolil

      Rahim and Jolil have no course row. Row 9 has no student row.
   ```
   ```sql
   SELECT student.name, student_course.course_id
   FROM student
   FULL JOIN student_course
   ON student.roll_no = student_course.roll_no;
   ```
   ```
      name  | course_id
      ------+----------
      Karim |  CSE101
      Rahim |  NULL       <- unmatched LEFT row kept
      Jolil |  NULL       <- unmatched LEFT row kept
      NULL  |  CSE103     <- unmatched RIGHT row kept
   ```

   In MySQL, which has no FULL OUTER JOIN
   ```sql
   SELECT s.name, sc.course_id
   FROM student s LEFT JOIN student_course sc ON s.roll_no = sc.roll_no
   UNION
   SELECT s.name, sc.course_id
   FROM student s RIGHT JOIN student_course sc ON s.roll_no = sc.roll_no;
   ```

   Points to note
   - If the question says "include all non-matching records" without naming a side, the answer is **FULL OUTER JOIN**. If it says "all records from the left table", it is **LEFT OUTER JOIN**.
   - PostgreSQL, Oracle and SQL Server support `FULL JOIN` directly; **MySQL does not**, so the `UNION` form above is the standard workaround.

4. **What is inner join? Explain with syntax and example.** *[Bangladesh Television Assistant Programmer 2019 compact it 1065 (ET: N/A)]*

   Answer: An `INNER JOIN` returns only the rows that have **matching values in both tables**. Rows with no match on either side are dropped completely. The keyword `JOIN` on its own means exactly the same thing.

   ![Venn diagram for INNER JOIN with only the overlapping middle region shaded](images/sql-join-inner.webp)

   *Only the overlap is returned. (Diagram: GeeksforGeeks, "SQL Join".)*

   Syntax
   ```sql
   SELECT A.column1, A.column2, B.column1, ...
   FROM tableA AS A
   INNER JOIN tableB AS B
   ON A.matching_column = B.matching_column;
   ```

   Example — the `student` and `student_course` tables share `roll_no`
   ```
      student                         student_course
      roll_no | name  | age           roll_no | course_id
      --------+-------+----           --------+----------
         1    | Karim | 20               1    |  CSE101
         2    | Rahim | 21               1    |  CSE102
         3    | Jolil | 20               2    |  CSE101
         4    | Salma | 22               9    |  CSE103
   ```
   ```sql
   SELECT student_course.course_id, student.name, student.age
   FROM student
   INNER JOIN student_course
   ON student.roll_no = student_course.roll_no;
   ```
   ```
      course_id | name  | age
      ----------+-------+----
       CSE101   | Karim | 20
       CSE102   | Karim | 20
       CSE101   | Rahim | 21

      Jolil and Salma are dropped - they took no course.
      Row 9 is dropped - no student with roll_no 9 exists.
   ```

   How the database builds this
   ```
      For each row of student:
          look for rows in student_course with the same roll_no
          if found -> output one combined row for EACH match
          if none  -> output nothing for that student
   ```
   Karim appears **twice** because he matched two course rows. This is normal — an inner join can return more rows than either input table.

   Older comma syntax (same meaning, not recommended)
   ```sql
   SELECT sc.course_id, s.name
   FROM student s, student_course sc
   WHERE s.roll_no = sc.roll_no;
   ```

   Points to note
   - Forgetting the `ON` clause produces a `CROSS JOIN` — every row paired with every row. With 1,000 and 1,000 rows that is a million rows, which is the classic cause of a query that never finishes.
   - Use table aliases (`s`, `sc`). They shorten the query and become **required** when a column name exists in both tables.

5. **(b) Explain JOIN and INNER-JOIN procedure.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1143 (ET: N/A)]*

   Answer: **JOIN**

   A `JOIN` combines data from two or more tables based on a **related column** between them. Because normalization splits data across tables, a join is how the pieces are put back together for a query.

   The main kinds

   | Join | What it returns |
   |---|---|
   | `INNER JOIN` | Only rows matching in both tables |
   | `LEFT OUTER JOIN` | All left rows + matches from right, `NULL` where none |
   | `RIGHT OUTER JOIN` | All right rows + matches from left, `NULL` where none |
   | `FULL JOIN` | Everything from both sides |
   | `NATURAL JOIN` | Joins automatically on same-named columns; common column shown once |
   | `CROSS JOIN` | Cartesian product — every row with every row |
   | `SELF JOIN` | A table joined to itself using aliases |

   **INNER JOIN — the procedure**

   ![Venn diagram for INNER JOIN with only the overlapping middle region shaded](images/sql-join-inner.webp)

   *(Diagram: GeeksforGeeks, "SQL Join".)*

   ```sql
   SELECT A.column1, A.column2, B.column1, ...
   FROM tableA AS A
   INNER JOIN tableB AS B
   ON A.matching_column = B.matching_column;
   ```

   Step by step, this is what the database does:
   ```
      1. FROM        : take the first table
      2. JOIN ... ON : for each row, find rows in the second table
                       where the ON condition is true
      3. match found -> emit one combined row per match
         no match    -> emit nothing (this is what makes it INNER)
      4. WHERE       : filter the combined rows
      5. SELECT      : keep the requested columns
   ```

   Worked example
   ```
      student                         student_course
      roll_no | name  | age           roll_no | course_id
      --------+-------+----           --------+----------
         1    | Karim | 20               1    |  CSE101
         2    | Rahim | 21               1    |  CSE102
         3    | Jolil | 20               2    |  CSE101
   ```
   ```sql
   SELECT s.name, s.age, sc.course_id
   FROM student s
   INNER JOIN student_course sc ON s.roll_no = sc.roll_no;
   ```
   ```
      name  | age | course_id
      ------+-----+----------
      Karim |  20 |  CSE101
      Karim |  20 |  CSE102     <- Karim matched twice
      Rahim |  21 |  CSE101
      (Jolil dropped - no matching course row)
   ```

   Points to note
   - `JOIN` written alone **is** an `INNER JOIN` — the word `INNER` is optional.
   - Joining three tables simply chains the operation: `FROM A JOIN B ON ... JOIN C ON ...`.
   - For speed, the columns used in the `ON` condition should be indexed. A join on an unindexed column forces the database to scan the whole table for every row.

6. **Define: (i) Left outer join (ii) Right outer join (iii) Full outer join (iv) One to many and (v) Many to many** *[Dutch Bangla Bank Ltd. Probationary Officer (Software) 2018 compact it 1199 (ET: N/A)]*

   Answer: The first three are join types; the last two are relationship cardinalities.

   **(i) Left outer join**

   ![Venn diagram for LEFT JOIN with the whole left circle and the overlap shaded](images/sql-join-left.webp)

   *(Diagram: GeeksforGeeks, "SQL Join".)*

   Returns **all rows from the left table**, plus the matching rows from the right table. Where there is no match, the right-hand columns are filled with `NULL`. `LEFT JOIN` is equivalent.
   ```sql
   SELECT s.name, sc.course_id
   FROM student s LEFT JOIN student_course sc ON s.roll_no = sc.roll_no;
   ```
   ```
      Karim | CSE101
      Rahim | CSE101
      Jolil | NULL      <- no course, still listed
   ```

   **(ii) Right outer join**

   ![Venn diagram for RIGHT JOIN with the whole right circle and the overlap shaded](images/sql-join-right.webp)

   *(Diagram: GeeksforGeeks, "SQL Join".)*

   The mirror image: **all rows from the right table**, plus matches from the left, with `NULL` where the left has none.
   ```
      Karim | CSE101
      Rahim | CSE101
      NULL  | CSE103    <- course row with no matching student
   ```

   **(iii) Full outer join**

   ![Venn diagram for FULL JOIN with both circles entirely shaded](images/sql-join-full.webp)

   *(Diagram: GeeksforGeeks, "SQL Join".)*

   Combines the results of LEFT and RIGHT JOIN — **every row from both tables**, matched or not, padded with `NULL` on whichever side is missing.
   - MySQL does not support it; use `LEFT JOIN ... UNION ... RIGHT JOIN` instead.

   **(iv) One-to-many (1 : N)**

   One row in table A relates to many rows in table B, but each B row relates to only one A row.
   ```
      Department                Employee
      dept_id | name            emp_id | name  | dept_id
      --------+------           -------+-------+--------
         10   | IT               101   | Karim |   10
         20   | HR               102   | Rahim |   10
                                 103   | Jolil |   20
   ```
   - **Implementation:** put the "one" side's primary key into the "many" side table as a `foreign key`. Here `dept_id` sits in `Employee`.

   **(v) Many-to-many (M : N)**

   Many rows in A relate to many rows in B. One student takes many courses, and one course has many students.
   - It **cannot** be implemented with a foreign key on either side — a column cannot hold many values. It needs a third `junction table`:
   ```sql
   CREATE TABLE Enrollment (
       roll_no   INT,
       course_id VARCHAR(10),
       PRIMARY KEY (roll_no, course_id),
       FOREIGN KEY (roll_no)   REFERENCES student(roll_no),
       FOREIGN KEY (course_id) REFERENCES course(course_id)
   );
   ```

   Points to note
   - The link between the two halves of this question: a `1 : N` relationship is queried with a **single** join on the foreign key, while an `M : N` relationship needs **two** joins — one into the junction table and one out of it.

7. **What join should use when there is no match between two tables?** *[DESCO Assistant Engineer (CSE) 2016 compact it 1266 (ET: N/A)]*

   Answer: An `OUTER JOIN`. Which one depends on **whose** non-matching rows must be kept:

   | Requirement | Join to use |
   |---|---|
   | Keep unmatched rows of the **left** table | `LEFT OUTER JOIN` |
   | Keep unmatched rows of the **right** table | `RIGHT OUTER JOIN` |
   | Keep unmatched rows of **both** tables | `FULL OUTER JOIN` |
   | Keep only matched rows | `INNER JOIN` |

   If the question simply says there is no match between the two tables and everything must still appear, the answer is `FULL OUTER JOIN`.

   ![Venn diagram for FULL JOIN with both circles entirely shaded](images/sql-join-full.webp)

   *FULL JOIN is the only join that keeps unmatched rows from both sides. (Diagram: GeeksforGeeks, "SQL Join".)*

   Example
   ```
      student                   student_course
      roll_no | name            roll_no | course_id
      --------+------           --------+----------
         1    | Karim              1    |  CSE101
         2    | Rahim              9    |  CSE103

      Rahim has no course. Course row 9 has no student.
   ```
   ```sql
   SELECT student.name, student_course.course_id
   FROM student
   FULL JOIN student_course
   ON student.roll_no = student_course.roll_no;
   ```
   ```
      name  | course_id
      ------+----------
      Karim |  CSE101     <- matched
      Rahim |  NULL       <- unmatched left row
      NULL  |  CSE103     <- unmatched right row
   ```
   An `INNER JOIN` on the same data would return only the Karim row.

   Listing exactly the non-matching rows
   ```sql
   -- students with no course
   SELECT s.name FROM student s
   LEFT JOIN student_course sc ON s.roll_no = sc.roll_no
   WHERE sc.roll_no IS NULL;

   -- rows that match on neither side
   SELECT s.name, sc.course_id FROM student s
   FULL JOIN student_course sc ON s.roll_no = sc.roll_no
   WHERE s.roll_no IS NULL OR sc.roll_no IS NULL;
   ```

   Points to note
   - MySQL has no `FULL OUTER JOIN`. Simulate it with `LEFT JOIN ... UNION ... RIGHT JOIN`.
   - The `OUTER` keyword is optional everywhere: `LEFT JOIN` = `LEFT OUTER JOIN`.

## Distributed & Parallel Databases (5)

1. **(খ) Speedup এবং Scaleup চিত্রসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 613 (ET: N/A)]*

   Answer: Speedup and scaleup are the two standard measures used to judge how well a parallel or distributed database performs as resources are added.

   Speedup
   - Fixed problem size, increasing the number of processors. Ideal (linear) speedup means doubling the processors halves the execution time.
   - `Speedup = Time on 1 processor / Time on N processors`
   ```
   Time
    |\
    | \
    |  \___
    |      \______
    +------------------ Number of processors
   ```
   - In practice speedup flattens out (sub-linear) because of coordination and communication overhead between nodes.

   Scaleup
   - The problem size grows in proportion to the number of processors added, and the goal is to keep the response time constant.
   - `Scaleup = Time on 1 processor for size S / Time on N processors for size N*S`
   ```
   Time
    |______________
    |
    +------------------ Number of processors (and proportional data size)
   ```
   - A flat line means perfect (linear) scaleup: the system handles N times the data in the same time using N times the processors.

2. **(ক) Data Fragmentation কী? ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 613 (ET: N/A)]*

    Answer: `Data fragmentation` হলো একটি relation-কে ছোট ছোট অংশে ভাগ করা, যাতে প্রতিটি অংশ সেই site-এ রাখা যায় যেখানে সেটির দরকার বেশি। Distributed database-এ এটি একটি মূল কৌশল।

    একটি গুরুত্বপূর্ণ শর্ত
    > ভাগ করা অংশগুলো থেকে **মূল relation-টি আবার হুবহু ফিরে পাওয়া যেতে হবে**, কোনো data না হারিয়ে (lossless)।
    - Fragment গুলো কিন্তু **কপি নয়** — একই data দুই জায়গায় থাকে না। তাই এখানে consistency-র সমস্যা হয় না (সেটি `replication`-এর সমস্যা)।

    **প্রকারভেদ**

    **১। Horizontal fragmentation — সারি (row) ধরে ভাগ**
    Tuple গুলোকে দলবদ্ধ করে ভাগ করা হয়; প্রতিটি tuple অন্তত একটি fragment-এ থাকে।
    ```
       মূল : Customer(cust_id, name, city, balance)

       Fragment 1 (ঢাকা শাখায় রাখা)  : WHERE city = 'Dhaka'
       Fragment 2 (খুলনা শাখায় রাখা) : WHERE city = 'Khulna'

       cust_id | name  | city   | balance
       --------+-------+--------+--------
          1    | Karim | Dhaka  |  50000   -> Fragment 1
          2    | Rahim | Khulna |  30000   -> Fragment 2
          3    | Jolil | Dhaka  |  70000   -> Fragment 1

       পুনরুদ্ধার : Fragment 1 UNION Fragment 2
    ```

    **২। Vertical fragmentation — কলাম (column) ধরে ভাগ**
    Schema-কে ভাগ করা হয়। প্রতিটি fragment-এ **একটি অভিন্ন candidate key** রাখতেই হবে, নইলে join করে মূল relation ফেরানো যাবে না (lossless join)।
    ```
       মূল : Employee(emp_id, name, address, salary, grade)

       Fragment 1 (HR বিভাগে)      : (emp_id, name, address)
       Fragment 2 (Accounts বিভাগে): (emp_id, salary, grade)
                                       ^
                               emp_id দুটিতেই আছে - এটাই শর্ত

       পুনরুদ্ধার : Fragment 1 JOIN Fragment 2 ON emp_id
    ```

    **৩। Mixed / Hybrid fragmentation**
    দুটি একসাথে — প্রথমে horizontal, তারপর প্রতিটি অংশে vertical (বা উল্টোটা)।

    কেন করা হয়
    - **স্থানীয় ব্যবহার দ্রুত হয়** — ঢাকার শাখা ঢাকার গ্রাহকের data স্থানীয়ভাবেই পায়, নেটওয়ার্কে যেতে হয় না।
    - **নেটওয়ার্কের চাপ কমে**, কারণ পুরো টেবিল পাঠাতে হয় না।
    - **নিরাপত্তা বাড়ে** — Accounts বিভাগের fragment-এ ঠিকানা নেই, HR-এর fragment-এ বেতন নেই।
    - **সমান্তরাল প্রক্রিয়াকরণ** সম্ভব হয়।

    Fragmentation বনাম Replication

    | Point | Fragmentation | Replication |
    |---|---|---|
    | কী করে | ভাগ করে রাখে | কপি করে রাখে |
    | একই data একাধিক জায়গায়? | না | হ্যাঁ |
    | Consistency সমস্যা | নেই | আছে — সব কপি হালনাগাদ রাখতে হয় |
    | উদ্দেশ্য | স্থানীয় দক্ষতা | availability ও গতি |

    Points to note
    - বাস্তবে দুটি একসাথে ব্যবহার করা হয় — একে `hybrid` বলা হয়। যেমন Customer টেবিল শহর অনুসারে fragment করা, আর প্রতিটি fragment-এর একটি কপি প্রধান কার্যালয়ে রাখা।

   Fragmentation across sites
   ![A database divided into fragments stored at different sites of a distributed system](images/distributed-db.webp)

   *Three kinds: **horizontal** fragmentation splits by **rows** (all Dhaka customers at the Dhaka site); **vertical** splits by **columns** (payroll columns in one place, contact columns in another); **mixed** combines both. The rule is that the original relation must be reconstructable — by UNION for horizontal, by JOIN on the key for vertical. (Diagram: GeeksforGeeks, "Distributed Database System".)*

3. **What is distributed database?** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 compact it 660 (ET: N/A)]*

    Answer: A `distributed database system (DDBS)` is a collection of databases spread across **different physical locations** and connected by a network. The data is stored at multiple sites but **appears to users as a single database**.

    ```
       +----------+        +----------+        +----------+
       | Site A   |        | Site B   |        | Site C   |
       | Dhaka    |<------>| Khulna   |<------>| Sylhet   |
       | (DB part)|        | (DB part)|        | (DB part)|
       +----------+        +----------+        +----------+
             \                  |                  /
              \                 |                 /
               +--- users see ONE single database ---+
    ```
    - Local access improves response time, and multiple operations can run at the same time.

    Types
    - `Homogeneous` — every site uses the **same** operating system, DBMS and data structures. Example: a bank whose branches all run Oracle. This gives a unified query interface, low integration complexity and efficient synchronisation.
    - `Heterogeneous` — different sites may use **different** DBMSs, schemas or data models. Query processing and transactions become harder, so translation middleware is needed. This suits mergers or collaborations between organisations.
    - Other forms listed are `client-server`, `peer-to-peer` and `cloud-based`.

    Two techniques it relies on
    - `Fragmentation` — a relation is divided into smaller parts, stored at the sites that need them. The fragments must allow the original relation to be rebuilt without loss. `Horizontal` splits by rows, `vertical` splits by columns (each fragment keeping a common candidate key).
    - `Replication` — copies of the same data are held at two or more sites. **Full replication** means every site holds the whole database. It raises availability and allows parallel query processing, but every copy must be updated or the data becomes inconsistent.

    Advantages
    - Fast processing, since several sites share the request handling.
    - High reliability and availability — one site failing does not stop everything.
    - Reduced operating cost.
    - Easy expansion by adding more sites (`modular growth`).
    - Better sharing and local autonomy.

    Disadvantages
    - Complex to manage and control.
    - Security must be handled carefully across many sites.
    - Deadlock handling is required during transaction processing.
    - Without proper handling the whole system can become inconsistent.
    - Standardisation is needed for processing.

    Points to note
    - The defining property is `transparency`: the user writes an ordinary SQL query and does not know, or need to know, which site actually holds the rows.

   A database spread across sites
   ![A distributed database in which the data is split across several sites connected by a network, each site running its own DBMS while the whole appears to the user as one database](images/distributed-db.webp)

   *A distributed database stores data on **several machines**, often in different locations, while presenting a **single logical database** to the user. Benefits: data sits near the users who need it, a failed site does not take the system down, and capacity grows by adding sites. Costs: much harder concurrency control, distributed commit, and keeping replicas consistent. (Diagram: GeeksforGeeks, "Distributed Database System".)*

4. **Which of the following distributed database system over centralized database system? (a) Software cost (b) Software complexity (c) Slow response (d) Modular growth** *[BCC Assistant Programmer 12.02.2021 compact it 812 (ET: BUET)]*

    Answer: **(d) Modular growth.**

    `Modular growth` means the system can be expanded simply by **adding another site** — a new branch office gets its own server and joins the network, without redesigning or replacing the central machine. This is a genuine advantage of a distributed database over a centralized one.

    Why the other three are **not** advantages
    ```
       (a) Software cost      -> HIGHER in a distributed system.
                                 More licences, more complex software.

       (b) Software complexity-> HIGHER. Distributed query processing,
                                 distributed transactions, deadlock
                                 handling across sites, replication
                                 control - all extra complexity.

       (c) Slow response      -> This is a DISADVANTAGE, and in fact a
                                 distributed system usually gives FASTER
                                 response for local data, because a
                                 branch reads its own site instead of
                                 crossing the network.
   ```
    So (a), (b) and (c) are costs or drawbacks. Only (d) is a benefit.

    The real advantages of a distributed database
    - **Fast processing** — several sites share the handling of requests.
    - **High reliability and availability** — if one site fails, the others keep working. A centralized system has a single point of failure.
    - **Reduced operating cost.**
    - **Modular growth** — capacity is added by adding sites, which is easy.
    - **Better sharing and local autonomy** — each branch controls its own data while still being part of one logical database.

    The matching disadvantages
    - Complex to manage and control; higher software cost and complexity.
    - Security must be managed across many sites.
    - Deadlock handling is needed during transaction processing.
    - Without proper handling the whole system can become inconsistent.
    - Standardisation is required for processing.

    Points to note
    - A reliable way to answer this kind of MCQ: distributed systems trade **more complexity and cost** for **better availability, local speed and easy growth**. Any option naming complexity or cost is a disadvantage; any option naming growth, availability or local speed is an advantage.

5. **Explain the concept distributed DBMS. What are the features of DBMS?** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1054 (ET: BUET)]*

   Answer: A Distributed DBMS (DDBMS) manages a database that is spread across multiple sites while giving users a single, unified view of the data, handling the fragmentation, replication and network communication transparently.

   Concept
   - Data is fragmented and/or replicated across sites connected by a network.
   - A global schema describes the whole database; each site also has its own local schema.
   - The DDBMS translates a global query into sub-queries that run at the relevant local sites, then merges the results.

   Features of a (D)DBMS
   - Data independence — the physical location and storage details are hidden from the user.
   - Concurrent access control and transaction management across sites.
   - Query processing and optimisation that considers network cost, not just local cost.
   - Fault tolerance — the system can keep working even if one site goes down, especially when data is replicated.
   - Security and access control enforced consistently across all sites.

   The distributed model
   ![Data fragments distributed across multiple networked sites, each with its own local DBMS, presented as one database](images/distributed-db.webp)

   *Transparency is the goal: the user should not need to know **where** data lives (location transparency), **how** it is split (fragmentation transparency) or **how many copies** exist (replication transparency). (Diagram: GeeksforGeeks, "Distributed Database System".)*

## Database Design & Data Types (3)

1. **An institute wants to create a database table named STUDENT to store student information. The table should include the columns Roll Number, Name, Department, Email, and Admission Date. Specify the most appropriate SQL data type for each column and identify which column should be defined as the Primary Key, giving a brief justification for your choice.** *[Officer (IT) 31 Jul 2026 bscs 03 (ET: N/A)]*

    Answer: Choosing the right data type matters: it saves storage, blocks impossible values, and keeps sorting and arithmetic correct.

    ```sql
    CREATE TABLE STUDENT (
        Roll_Number    INT PRIMARY KEY,
        Name           VARCHAR(100) NOT NULL,
        Department     VARCHAR(50),
        Email          VARCHAR(100) UNIQUE,
        Admission_Date DATE
    );
    ```

    Why each type was chosen

    | Column | Data type | Reason |
    |---|---|---|
    | `Roll_Number` | `INT` | A whole number, used as the identifier. `INT` is small, fast and indexes well. Made the `PRIMARY KEY`, so it is automatically `UNIQUE` and `NOT NULL`. |
    | `Name` | `VARCHAR(100)` | Names vary in length. `VARCHAR` stores only the characters actually used, unlike `CHAR` which is stored at its full defined length. |
    | `Department` | `VARCHAR(50)` | Also variable length — "CSE" and "Electrical and Electronic Engineering" both fit. |
    | `Email` | `VARCHAR(100)` | Variable length; marked `UNIQUE` so no two students share an address. |
    | `Admission_Date` | `DATE` | A real date type in `YYYY-MM-DD` form. Storing it as text would break sorting and date arithmetic. |

    Inserting and checking
    ```sql
    INSERT INTO STUDENT VALUES
    (101, 'Karim Uddin', 'CSE', 'karim@univ.edu', '2024-01-15'),
    (102, 'Rahim Mia',   'EEE', 'rahim@univ.edu', '2024-01-16');

    SELECT * FROM STUDENT;
    ```
    ```
       Roll_Number | Name        | Department | Email          | Admission_Date
       ------------+-------------+------------+----------------+---------------
          101      | Karim Uddin | CSE        | karim@univ.edu | 2024-01-15
          102      | Rahim Mia   | EEE        | rahim@univ.edu | 2024-01-16
    ```

    What the right types give you
    ```sql
    -- DATE makes this possible; text would not sort correctly
    SELECT * FROM STUDENT WHERE Admission_Date >= '2024-01-01'
    ORDER BY Admission_Date;

    -- INT makes arithmetic and range checks natural
    SELECT * FROM STUDENT WHERE Roll_Number BETWEEN 100 AND 200;
    ```

    A fuller version with more safeguards
    ```sql
    CREATE TABLE STUDENT (
        Roll_Number    INT PRIMARY KEY,
        Name           VARCHAR(100) NOT NULL,
        Department     VARCHAR(50)  NOT NULL,
        Email          VARCHAR(100) UNIQUE,
        Admission_Date DATE DEFAULT (CURRENT_DATE),
        CHECK (Email LIKE '%@%')
    );
    ```

    Points to note
    - A **phone number** would be `VARCHAR`, not `INT`, because it can begin with `0` and `INT` would strip that leading zero. The same reasoning applies to post codes and national ID numbers.
    - Always pick the **narrowest type that fits**. `VARCHAR(255)` for a department name wastes space and throws away the type safety you were trying to gain.

2. **(c) Describe the difference between CHAR and VARCHAR data type.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 795 (ET: N/A)]*

    Answer: Both store text, but one is **fixed length** and the other is **variable length**.

    - `CHAR(n)` stores character strings of **fixed length**. Values are stored at the length you defined when creating the column.
    - `VARCHAR(n)` stores strings of **variable length**, where `n` is only a **maximum**. Each value is stored at its actual length.

    | Aspect | CHAR | VARCHAR |
    |---|---|---|
    | Length behaviour | Fixed at the defined length | Up to the defined maximum |
    | Storage basis | The **defined** length and the character set | The **actual** value length, plus some length information |
    | Best fit | Data of consistent length | Data whose length varies |
    | Storage efficiency | Good when lengths are consistent | Often more efficient when lengths vary |

    How the storage differs
    ```
       CHAR(10) storing "CSE"
          +---+---+---+---+---+---+---+---+---+---+
          | C | S | E |   |   |   |   |   |   |   |   <- padded to 10
          +---+---+---+---+---+---+---+---+---+---+
          always takes the full defined length

       VARCHAR(10) storing "CSE"
          +---+---+---+---+
          | 3 | C | S | E |    <- 3 characters + a small length marker
          +---+---+---+---+
          takes only what the value needs
    ```

    When to use which
    ```sql
    CREATE TABLE Student (
        roll       INT PRIMARY KEY,
        name       VARCHAR(100),   -- names vary a lot -> VARCHAR
        gender     CHAR(1),        -- always exactly 'M' or 'F' -> CHAR
        country    CHAR(2),        -- ISO code: 'BD', 'IN' -> CHAR
        nid        CHAR(17),       -- always 17 digits -> CHAR
        address    VARCHAR(200)    -- varies wildly -> VARCHAR
    );
    ```
    - Use `CHAR` when **every value really is the same length** — a one-letter code, a two-letter country code, a fixed-format id.
    - Use `VARCHAR` for anything that varies — names, addresses, emails, descriptions.

    Points to note
    - Using `CHAR(100)` for a name would reserve 100 characters for every row even when the name is 8 characters long. Over a million rows that is a very large waste.
    - Using `VARCHAR(1)` for a gender flag adds a length marker to every single value for no benefit. That is where `CHAR` wins.
    - A common mistake is choosing `CHAR` "because it is faster". The real deciding question is simply: **is the length of this data always the same?**

3. **What is the domain in a relational database? Explain with an example. Show how you would use Alter table SQL command to add a domain on a database table.** *[BPSC Assistant Programmer (Ministry of Health) 2021 compact it 916 (ET: N/A)]*

    Answer: A `domain` in a relational database is the **set of valid values that an attribute is allowed to take**. Domains are defined by the data type associated with the attribute — together with any extra restriction placed on it.

    `Domain integrity` is the rule that every value in a tuple must be **atomic** and must come from that attribute's domain.

    Example
    ```
       STUDENT(ROLL_NO, NAME, AGE, GENDER, EMAIL)

       Attribute | Domain
       ----------+--------------------------------------------
       ROLL_NO   | positive integers
       NAME      | character strings up to 50 characters
       AGE       | integers between 18 and 60
       GENDER    | exactly one of { 'M', 'F' }
       EMAIL     | strings containing '@'

       AGE = 200      -> OUTSIDE the domain -> rejected
       GENDER = 'X'   -> OUTSIDE the domain -> rejected
       AGE = 25       -> inside the domain  -> accepted
    ```
    The common data types that define domains are numeric, character, boolean, and date/time/money types.

    How a domain is enforced in SQL
    The data type gives the broad domain; a `CHECK` constraint narrows it to the exact allowed set.
    ```sql
    CREATE TABLE Student (
        roll_no INT PRIMARY KEY,
        name    VARCHAR(50) NOT NULL,
        age     INT CHECK (age BETWEEN 18 AND 60),
        gender  CHAR(1) CHECK (gender IN ('M','F')),
        email   VARCHAR(100) CHECK (email LIKE '%@%')
    );
    ```

    **Adding a domain to an existing table with `ALTER TABLE`**
    ```sql
    -- add a CHECK constraint to restrict the domain of an existing column
    ALTER TABLE Student
    ADD CONSTRAINT chk_age CHECK (age BETWEEN 18 AND 60);

    -- restrict gender to two values
    ALTER TABLE Student
    ADD CONSTRAINT chk_gender CHECK (gender IN ('M','F'));

    -- add a new column together with its domain
    ALTER TABLE Student
    ADD COLUMN cgpa DECIMAL(3,2) CHECK (cgpa BETWEEN 0.00 AND 4.00);

    -- remove a domain restriction later
    ALTER TABLE Student DROP CONSTRAINT chk_age;
    ```

    Testing it
    ```
       INSERT INTO Student VALUES (101,'Karim',25,'M','karim@univ.edu');
           -> ACCEPTED, every value is inside its domain

       INSERT INTO Student VALUES (102,'Rahim',200,'M','rahim@univ.edu');
           -> REJECTED: CHECK constraint 'chk_age' violated

       INSERT INTO Student VALUES (103,'Jolil',22,'X','jolil@univ.edu');
           -> REJECTED: CHECK constraint 'chk_gender' violated
    ```

    Points to note
    - Some databases (PostgreSQL, standard SQL) support a true `CREATE DOMAIN` statement, which defines a named reusable domain:
    ```sql
    CREATE DOMAIN age_domain AS INT CHECK (VALUE BETWEEN 18 AND 60);
    ALTER TABLE Student ALTER COLUMN age TYPE age_domain;
    ```
    MySQL does not support `CREATE DOMAIN`, so a `CHECK` constraint on the column is the usual way there.
    - Name your constraints (`chk_age`). It makes the error message readable and lets you drop the constraint by name later.

## NoSQL, NewSQL & Modern Databases (2)

1. **What are the limitations of DBMS and how to related newsql with SQL and No-SQL.** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1332 (ET: BUET)]*

   Answer: **Limitations of a traditional DBMS (relational)**

   A relational DBMS is excellent at keeping data correct, but it has real limits:
   - **Hard to scale horizontally.** A relational DBMS is designed to `scale up` — put it on a bigger machine. Spreading one database across many servers is difficult, because maintaining `ACID` transactions across machines is complex and slows everything down.
   - **Fixed schema.** The structure must be defined before data is stored. Changing it on a huge live table is slow and risky.
   - **Poor fit for unstructured data** — images, video, free text, flexible documents do not sit naturally in rows and columns.
   - **Joins get expensive** as tables and data volumes grow.
   - **Cost** — licences, hardware and skilled staff.
   - **Not built for Big Data velocity** — millions of writes per second from sensors or social media.

   **How NoSQL answered those limits — and what it gave up**
   - NoSQL stores data as documents, key-value pairs, graphs or column families, with a **flexible schema**, and it `scales out` horizontally by adding more servers. That is its biggest strength.
   - But the trade was real: **NoSQL generally gives up ACID** and settles for `BASE` (Basically Available, Soft state, Eventually consistent). It also usually avoids joins.
   - For a bank, "eventually consistent" is unusable — two people must never both withdraw the last Tk 1,000.

   **Where NewSQL fits**

   `NewSQL` is a modern relational database whose goal is to **combine the ACID guarantees of SQL with the scalability and high performance of NoSQL**. It is the bridge between the two.
   ```
      SQL     : ACID  YES    horizontal scaling  NO
      NoSQL   : ACID  NO     horizontal scaling  YES
      NewSQL  : ACID  YES    horizontal scaling  YES
   ```

   How it manages both
   - A **distributed, shared-nothing architecture** — each node owns its own storage, so nodes can simply be added to scale out.
   - `MVCC` (multi-version concurrency control) and **in-memory processing** to keep latency low while still enforcing transactions.
   - It keeps the familiar **SQL interface and relational model**, so existing applications and existing staff skills still work.

   | Aspect | SQL | NoSQL | NewSQL |
   |---|---|---|---|
   | Data model | Relational, tables | Document, key-value, graph, column | Relational, tables |
   | Schema | Fixed | Flexible | Fixed |
   | Transactions | **ACID** | Usually **BASE** | **ACID** |
   | Scaling | Vertical | Horizontal | **Horizontal** |
   | Query language | SQL | Varies per product | SQL |
   | Best for | Banking, ERP, CRM | Social media, Big Data, IoT | High-volume systems that still need ACID |
   | Examples | MySQL, PostgreSQL, Oracle | MongoDB, Cassandra, Redis | Google Spanner, CockroachDB, VoltDB, NuoDB |

   Points to note
   - NewSQL is not free of cost: it carries **more operational complexity** than a traditional single-server SQL database, and some SQL features may be limited or behave differently in a distributed setting.
   - The simplest way to state the relationship in an exam: **NoSQL dropped ACID to gain scale; NewSQL went back for ACID while keeping the scale.**

   What NewSQL is trying to do
   ![The CAP theorem's three guarantees — consistency, availability and partition tolerance — of which any distributed system can satisfy only two](images/cap-theorem.webp)

   *Relational databases scale **vertically** and struggle with very large distributed workloads; NoSQL scales out but gives up joins and strong consistency. **NewSQL** aims at both — the horizontal scalability of NoSQL with the ACID guarantees and SQL interface of a relational system (Google Spanner, CockroachDB, VoltDB). (Diagram: GeeksforGeeks, "CAP Theorem".)*

2. **Write difference between relational database and NoSQL database.** *[Sonali Bank Ltd. Officer IT 2021 compact it 909 (ET: N/A)]*

    Answer: The two families are built on different assumptions. `SQL` (relational) databases put **consistency and structure** first; `NoSQL` databases put **scale and flexibility** first.

    | Aspect | SQL (Relational) | NoSQL |
    |---|---|---|
    | Storage format | Tables of rows and columns | Documents, key-value pairs, graphs or columns |
    | Data model | Relational | Non-relational |
    | Schema | **Fixed** — defined before data is stored | **Flexible** — can vary per record |
    | Joins | Supports complex joins between tables | Generally avoids joins |
    | Transactions | **ACID** | Usually **BASE** |
    | Scaling | **Vertical** — add capacity to one server | **Horizontal** — add more servers |
    | Data fit | Structured data | Structured, semi-structured or unstructured |
    | Typical uses | Banking, ERP, CRM | Social media, Big Data, IoT |
    | Examples | MySQL, PostgreSQL, Oracle, SQL Server | MongoDB, Cassandra, Redis, Neo4j |

    The four types of NoSQL database
    - `Document` — stores records as JSON-like documents. MongoDB.
    - `Key-value` — the simplest: a key maps to a value. Redis, DynamoDB.
    - `Column-family` — stores data by column rather than by row, good for huge analytical scans. Cassandra.
    - `Graph` — stores nodes and the relationships between them. Neo4j.

    ACID vs BASE
    ```
       ACID (SQL)              BASE (NoSQL)
       Atomicity               Basically Available
       Consistency             Soft state
       Isolation               Eventually consistent
       Durability

       ACID : the data is ALWAYS correct, even if that costs speed.
       BASE : the data becomes correct SOON, which allows huge scale.
    ```

    When to choose each
    - **Choose SQL when** data consistency is critical, the application needs complex joins and transactions, the data structure is well defined, or you are building banking, ERP or inventory systems.
    - **Choose NoSQL when** you need high scalability, the data is unstructured or semi-structured, you need real-time processing, or you expect the schema to change often.

    Points to note
    - A bank cannot use "eventually consistent" for account balances — two people must never both withdraw the last Tk 1,000. That single requirement is why core banking stays relational.
    - Many large systems use **both**: a relational database for transactions, and a NoSQL store for the session cache, logs or recommendation data.

   Where each model gives way
   ![The CAP theorem triangle showing consistency, availability and partition tolerance, with the rule that a distributed system can guarantee only two of the three](images/cap-theorem.webp)

   *The **CAP theorem** is why the two families differ. A relational database chooses **consistency** and gives ACID, fixed schemas, SQL and joins — ideal for banking. A NoSQL store usually chooses **availability** and gives BASE semantics, flexible or schema-less documents, horizontal scaling and no joins — ideal for huge, fast-changing, loosely structured data. Neither is better; they sit on different corners of the triangle. (Diagram: GeeksforGeeks, "CAP Theorem".)*

## Database Connectivity (JDBC) (2)

1. **What is JDBC? Explain the steps required to connect a Java application to a MySQL database.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*

   Answer: `JDBC` stands for **Java Database Connectivity**. It is a standard Java API for connecting Java applications to relational databases. It lets a program run SQL queries and read results, and supports inserts, updates and deletes. It works with MySQL, Oracle, PostgreSQL, SQL Server and others.

   ![JDBC architecture diagram: an Application such as a Java servlet or applet calls the JDBC API, which calls the JDBC Driver Manager, which in turn routes to the database-specific JDBC driver and on to the database](images/jdbc-architecture.webp)

   *The JDBC API defines the interfaces; a database-specific driver does the actual talking. (Diagram: GeeksforGeeks, "Introduction to JDBC".)*

   JDBC components

   | Component | Role |
   |---|---|
   | `Application` | The Java program or servlet that needs data |
   | `DriverManager` | Uses the registered drivers to establish connections |
   | `Driver` | Interface implemented by each database-specific driver |
   | `Connection` | Represents a session with one database |
   | `Statement` | Executes static SQL; `PreparedStatement` handles parameterised SQL |
   | `ResultSet` | Holds the query results and lets you move through the rows |
   | `JDBC driver` | Converts Java requests into a protocol the DBMS understands |

   Types of JDBC driver
   - `Type-1` — JDBC-ODBC bridge. **Deprecated** and removed from modern Java.
   - `Type-2` — Native-API driver, partly written in Java.
   - `Type-3` — Network Protocol driver, fully Java.
   - `Type-4` — **Thin driver**, fully Java and the most widely used today.

   **Steps to connect a Java application to MySQL**
   ```
      1. Add the MySQL JDBC driver (MySQL Connector/J) to the project
      2. Define the connection URL, username and password
      3. Open a Connection with DriverManager.getConnection(...)
      4. Create a PreparedStatement for the SQL
      5. Execute it and process the ResultSet
      6. Commit or roll back, if managing transactions yourself
      7. Close the resources (try-with-resources does this for you)
      8. Handle SQLException
   ```

   ```java
   import java.sql.*;

   public class MySQLConnect {
       public static void main(String[] args) {
           String url      = "jdbc:mysql://localhost:3306/yourdb";
           String user     = "root";
           String password = "yourpassword";

           try (Connection con = DriverManager.getConnection(url, user, password);
                PreparedStatement ps = con.prepareStatement(
                        "SELECT * FROM employee WHERE id = ?")) {

               ps.setInt(1, 101);

               try (ResultSet rs = ps.executeQuery()) {
                   while (rs.next()) {
                       System.out.println(rs.getString("name"));
                   }
               }
           } catch (SQLException e) {
               e.printStackTrace();
           }
       }
   }
   ```

   Reading the connection URL
   ```
      jdbc:mysql://localhost:3306/yourdb
      |    |       |         |    |
      |    |       |         |    +-- database name
      |    |       |         +------- port (MySQL default 3306)
      |    |       +----------------- host
      |    +------------------------- sub-protocol (which database)
      +------------------------------ protocol
   ```

   Points to note
   - Always use `PreparedStatement` with `?` placeholders rather than building SQL by joining strings. That is what prevents `SQL injection`.
   - `try-with-resources` closes the `Connection`, `Statement` and `ResultSet` automatically. Leaking connections is the most common JDBC bug in real applications.
   - JDBC supports two models: `two-tier` (the client talks straight to the database) and `three-tier` (the client talks to an application server, which talks to the database).

2. **(b) Explain embedded SQL with an appropriate example.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 693 (ET: N/A)]*

    Answer: `Embedded SQL` means writing SQL statements **directly inside the source code of a host programming language** such as C, C++, COBOL or Java. It lets a program combine SQL's data power with the host language's loops, conditions and calculations.

    Why it is used
    - Plain SQL cannot loop, branch or do complex calculation; a host language cannot talk to a database on its own. Embedding joins the two.
    - The SQL is **checked at compile time**, so errors are caught before the program runs.

    How it is written
    - Every SQL statement is marked with the prefix `EXEC SQL` and ends with a terminator, so the preprocessor can find it among the ordinary code.
    - `Host variables` are normal program variables used inside SQL. They are declared between `EXEC SQL BEGIN DECLARE SECTION;` and `EXEC SQL END DECLARE SECTION;`.
    - Inside an SQL statement a host variable is written with a **colon prefix** — `:emp_id`. The colon tells the preprocessor this is a program variable, **not** a table or column name.

    The preprocessor step
    ```
       source.pc  (C + embedded SQL)
            |
            v   PRECOMPILER  - finds every EXEC SQL block and
            |                  replaces it with ordinary function
            |                  calls to the database library
       source.c   (pure C)
            |
            v   normal C compiler + link with the DB library
       executable
    ```
    This extra step before compilation is what distinguishes embedded SQL from a call-level API such as JDBC or ODBC, where no precompiler is involved.

    Worked example — C with embedded SQL
    ```c
    #include <stdio.h>

    EXEC SQL BEGIN DECLARE SECTION;
        int   emp_id;
        char  emp_name[50];
        float salary;
    EXEC SQL END DECLARE SECTION;

    EXEC SQL INCLUDE SQLCA;          /* status / error area */

    int main(void) {
        EXEC SQL CONNECT TO company USER 'root' USING 'password';

        printf("Enter employee id: ");
        scanf("%d", &emp_id);

        /* single-row query: SELECT ... INTO host variables */
        EXEC SQL SELECT name, salary
                 INTO  :emp_name, :salary
                 FROM  Employee
                 WHERE emp_id = :emp_id;

        if (sqlca.sqlcode == 0)
            printf("Name: %s   Salary: %.2f\n", emp_name, salary);
        else
            printf("No employee found with id %d\n", emp_id);

        EXEC SQL COMMIT;
        EXEC SQL DISCONNECT;
        return 0;
    }
    ```
    - `SELECT ... INTO :host_variable` copies the result straight into the C variables.
    - `sqlca.sqlcode` reports the outcome: `0` means success, `100` means no row found, a negative value means an error.

    Handling many rows — a cursor
    `SELECT ... INTO` works only when the query returns **one** row. For many rows a `cursor` is needed:
    ```c
    EXEC SQL DECLARE emp_cur CURSOR FOR
             SELECT emp_id, name FROM Employee WHERE dept_id = :dept;

    EXEC SQL OPEN emp_cur;
    while (1) {
        EXEC SQL FETCH emp_cur INTO :emp_id, :emp_name;
        if (sqlca.sqlcode != 0) break;        /* no more rows */
        printf("%d  %s\n", emp_id, emp_name);
    }
    EXEC SQL CLOSE emp_cur;
    ```

    Static vs dynamic embedded SQL

    | Point | Static embedded SQL | Dynamic embedded SQL |
    |---|---|---|
    | Statement known at | Compile time | Run time |
    | Speed | Faster — parsed and planned once | Slower — parsed each execution |
    | Flexibility | Low | High |
    | Example | The `SELECT` above | `EXEC SQL EXECUTE IMMEDIATE :sql_string;` |

    Points to note
    - Embedded SQL is largely historical now — modern applications use call-level APIs such as `JDBC` and `ODBC`, which need no precompiler and work with any database through a driver. Oracle's `Pro*C` and PostgreSQL's `ECPG` are the surviving examples.
    - In dynamic embedded SQL, never build the statement by joining strings with user input — that is exactly how `SQL injection` happens.

## Relational Keys (Candidate, Super, Primary, Foreign Key) (1)

1. **Employee table( NID, Company_ID, Name, Mobile Number). Assume every record has a unique Mobile number. Find the number of super key, candidate key. And give example of two candidate key.** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 399 (ET: BUET)]*

   Answer: NID (National ID) and Mobile Number are each guaranteed unique per person, so both qualify as minimal unique identifiers.

   Candidate keys (2)
   - `{NID}`
   - `{Mobile Number}`
   - Neither Company_ID nor Name is stated to be unique, so they cannot be candidate keys on their own.

   Counting the super keys
   - A super key is any attribute set that still identifies a row uniquely, so it is any set that contains at least one candidate key.
   - Sets containing NID: `NID` combined with every subset of the other 3 attributes (Company_ID, Name, Mobile Number) = `2^3 = 8` sets.
   - Sets containing Mobile Number: likewise `2^3 = 8` sets.
   - Sets containing both NID and Mobile Number are counted twice above, so subtract them once: `2^2 = 4` sets.
   - Total super keys = `8 + 8 - 4 = 12`. <!-- verify -->

   - Out of these 12, only the 2 minimal ones (`{NID}` and `{Mobile Number}`) are candidate keys; the rest are super keys but not candidate keys because they carry extra, unnecessary attributes.

## Indexing in DBMS (1)

1. **সূচকের ধরন কি? এখানে প্রশ্নের উত্তর বিষয়ভিত্তিক প্রকার লেখ।** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

   Answer: An index is a data structure that speeds up row lookup on a table, at the cost of extra storage and slower writes.

   Types of index
   - Primary index - built on the primary key of a file sorted by that key; typically sparse, one entry per block.
   - Clustering index - built on a non-key field that decides the physical ordering of the records; also sparse.
   - Secondary index - built on a field that does not order the file; must be dense, since a data block can no longer be located from just one entry.
   - Dense index - carries one index entry for every distinct search-key value in the file.
   - Sparse index - carries an entry for only some search-key values, usually one per data block, and relies on sequential access to reach the rest.
   - Multilevel index - an index built on top of another index, used when the first-level index itself grows too large for memory; a B+ tree is the standard multilevel structure used in real databases.

## Keys, Constraints & Database Objects (1)

1. **(d) What are the purpose of Primary Key and Foreign Key in context with ‘Relational Database’? Write in short with examples. [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 334-335]]*

    Answer: Both are keys, but they do opposite jobs: a `primary key` identifies a row **inside its own table**, while a `foreign key` **links** that table to another one.

    **Primary key — purpose**
    - Uniquely identifies every row of a table.
    - Combines `UNIQUE` and `NOT NULL`, so no duplicate and no missing identifier is possible.
    - Enforces `entity integrity` — every row can always be referred to.
    - A table has **exactly one** primary key, and the DBMS automatically indexes it, which is why lookups by primary key are fast.

    **Foreign key — purpose**
    - Links data between two tables by referencing the primary key of another table.
    - Enforces `referential integrity` — a value must either be `NULL` or match an existing parent row, so no `orphan` rows can exist.
    - Expresses the real relationship in the schema, so the design documents itself.
    - Avoids duplicating data — the department name is stored once, not repeated in every employee row.
    - It **may repeat and may be NULL**, and a table may have **several** foreign keys.

    Example
    ```sql
    CREATE TABLE Department (
        dept_id   INT PRIMARY KEY,
        dept_name VARCHAR(50)
    );

    CREATE TABLE Employee (
        emp_id  INT PRIMARY KEY,                -- primary key
        name    VARCHAR(50),
        dept_id INT,
        FOREIGN KEY (dept_id) REFERENCES Department(dept_id)   -- foreign key
    );
    ```
    ```
       Department (parent)             Employee (child)
       dept_id | dept_name             emp_id | name  | dept_id
       --------+----------             -------+-------+--------
          10   | IT                     101   | Karim |   10
          20   | HR                     102   | Rahim |   10   <- repeats
                                        103   | Jolil |   20
           ^                                              ^
       PRIMARY KEY  <-------------------------------  FOREIGN KEY
    ```

    What each one blocks
    ```
       INSERT INTO Employee VALUES (101, 'Nadia', 20);
           -> REJECTED: emp_id 101 already exists (primary key must be unique)

       INSERT INTO Employee VALUES (NULL, 'Nadia', 20);
           -> REJECTED: primary key cannot be NULL

       INSERT INTO Employee VALUES (104, 'Nadia', 99);
           -> REJECTED: department 99 does not exist (referential integrity)

       DELETE FROM Department WHERE dept_id = 10;
           -> REJECTED: employees 101 and 102 still reference it
    ```

    Comparison

    | Point | Primary key | Foreign key |
    |---|---|---|
    | Identifies | A row in its own table | Nothing — it links to another table |
    | Unique | Must be | Need not be |
    | NULL | Never | Allowed |
    | Count per table | Exactly one | Can be several |
    | Integrity enforced | Entity integrity | Referential integrity |

    Points to note
    - Together these two are what make a database **relational**: the primary key gives each row an identity, and the foreign key uses that identity to connect tables — so data is stored once and joined when needed.
