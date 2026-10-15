# Object-Oriented Programming (OOP) — Short Suggestion Hand-Note

> **Petrobangla Short Suggestion & AD (ICT) Course Fast Revision Note**

### Course Outline Coverage:
- **Lec-02:** Object, Class, OOP Features, MVC

---

## Table of Contents

- [OOP Fundamentals & Four Pillars (Source: `oop.md`)](#oop-fundamentals-four-pillars)
- [Class Design & Object-Oriented Modeling (Source: `oop.md`)](#class-design-object-oriented-modeling)
- [Polymorphism (Method Overloading & Overriding) (Source: `oop.md`)](#polymorphism-method-overloading-overriding)
- [Inheritance (Types & Diamond Problem) (Source: `oop.md`)](#inheritance-types-diamond-problem)
- [Encapsulation & Access Modifiers (Source: `oop.md`)](#encapsulation-access-modifiers)
- [Constructors & Destructors (Source: `oop.md`)](#constructors-destructors)

---

## OOP Fundamentals & Four Pillars

**Object-Oriented Programming (OOP)** organises a program around **objects** — bundles of data (attributes) and the methods that act on that data — instead of around separate functions and logic. A **class** is the blueprint; an **object** is an instance made from it.

- **Simple idea:** model the program like the real world. A bank system has `Account`, `Customer`, `Loan` objects; each object knows its own data and can do its own jobs.
- **Why it exists:** procedural programs with many global variables and functions become hard to change as they grow. OOP groups related data and code, hides details, and lets you reuse code — so big programs stay manageable.
- **Analogy:** a *class* is the architect's house plan; each *object* is a real house built from that plan. Many houses, one plan.

### Class and object — the two basic building blocks

| Term | Meaning | Example |
|---|---|---|
| **Class** | Blueprint/template that defines data (fields) and behaviour (methods). Takes no object memory until objects are made. | `class Car { String color; void drive(){} }` |
| **Object** | Real instance of a class, created at run time, occupies memory. | `Car c = new Car();` |
| **State** | Values of an object's fields | `c.color = "red"` |
| **Behaviour** | What the object can do (methods) | `c.drive()` |
| **Identity** | A unique address/reference that separates it from other objects | two red cars are still two objects |

```java
class Student {
    String name;                       // attribute (state)
    void study() {                     // method (behaviour)
        System.out.println(name + " is studying");
    }
}
public class Main {
    public static void main(String[] args) {
        Student s = new Student();     // object created
        s.name = "Rahim";
        s.study();                     // Output: Rahim is studying
    }
}
```
- A **property (field)** is accessed from an **object** using the dot operator (`s.name`) — or from inside the class's own methods — subject to its access modifier.

### The four pillars

```
1. Encapsulation  : binding data and methods together, HIDING internal state
                     behind private fields with controlled public access
2. Abstraction     : showing only ESSENTIAL features, hiding implementation
3. Inheritance     : a new class acquires the members of an existing one
4. Polymorphism    : one method name, many forms/behaviours
```
Some sources add **message passing** (objects communicate by calling each other's methods) and **dynamic binding** (the method to run is chosen at run time).

**Each pillar with a tiny example:**

**1. Encapsulation — data hiding (GfG):** wrap data + methods in one unit and block direct access to the data; outside code uses getters/setters.
```java
class Employee {
    private double salary;                       // hidden
    public void setSalary(double s) {
        if (s >= 0) salary = s;                  // validation
    }
    public double getSalary() { return salary; }
}
```
- Encapsulation ensures **data hiding / data security** — the object's data cannot be corrupted from outside.

**2. Abstraction — hide the "how", show the "what":**
```java
abstract class Shape {
    abstract double area();                      // WHAT, not HOW
}
class Circle extends Shape {
    double r = 2;
    double area() { return 3.14 * r * r; }       // HOW
}
```
- Achieved through **abstract classes** (partial, 0–100%) and **interfaces** (full abstraction). Analogy: you press the car's brake without knowing the hydraulics.

**3. Inheritance — reuse with "is-a":**
```java
class Animal { void sound() { System.out.println("Animal makes a sound"); } }
class Dog extends Animal { void bark() { System.out.println("Dog barks"); } }
// Dog d = new Dog(); d.sound(); d.bark();
// Output: Animal makes a sound
//         Dog barks
```
- Types: single, multilevel, hierarchical, multiple (via interfaces in Java), hybrid.

**4. Polymorphism — one interface, many forms:**
```java
Animal[] list = { new Dog(), new Cat() };
for (Animal a : list) a.speak();   // Dog barks / Cat meows
```
- Compile-time (overloading) and run-time (overriding).

**Other OOP features (often listed in "features of OOP" answers):**

| Feature | Meaning |
|---|---|
| Class & Object | Blueprint and its instance |
| Message passing | Objects talk by calling each other's methods (`order.pay()`) |
| Dynamic binding | Code to run is decided at run time |
| Constructor | Special method that initialises a new object (default, parameterised, copy, private) |
| Association | Relationship between classes — **aggregation** (weak has-a, parts live independently) and **composition** (strong, part dies with whole) |
| Reusability | Through inheritance and composition |

| Pillar | What it means | How it is done | What it buys you |
|---|---|---|---|
| **Encapsulation** | **bundle data and the methods on it into one class, and control access to the data** | `private` fields + `public` getters/setters | the object can **protect its own validity**; internals can change without breaking callers |
| **Abstraction** | **show only the essential interface, hide the complexity** | `abstract` classes, interfaces | you can drive a car without knowing how the engine works |
| **Inheritance** | a class **acquires the fields and methods of another** | `extends`, `implements` | **code reuse**, and the **is-a** hierarchy |
| **Polymorphism** | **one name, many behaviours** | overloading (compile-time), overriding (runtime) | one piece of code works with many types |

**Encapsulation vs abstraction** is the comparison examiners press on, because both are
described as "hiding". Keep them apart like this: **abstraction hides complexity and is a
design-level decision about *what* to expose; encapsulation hides data and is an
implementation-level mechanism controlling *how* it is reached.** Abstraction is achieved
with abstract classes and interfaces, encapsulation with access modifiers.

**Why OOP at all**, versus procedural programming: procedural code organises around
**functions operating on shared data**, which scales badly because any function can corrupt
any data. OOP organises around **objects that own their data**, giving modularity, reuse,
easier maintenance and a structure that mirrors the real-world problem. The cost is more
up-front design and some runtime overhead. Some lists add a fifth item, **message passing**
(objects communicating by calling each other's methods).
These four pillars work together: encapsulation protects an object's data, abstraction simplifies what the user needs to know, inheritance shares behaviour, and polymorphism lets one interface serve many implementations.

### Encapsulation vs Abstraction (frequently confused)

| Point | Encapsulation | Abstraction |
|---|---|---|
| Focus | **How** data is protected | **What** is shown to the user |
| Hides | Data (state) | Implementation complexity |
| Achieved by | `private` fields + getters/setters, access modifiers | Abstract classes, interfaces |
| Level | Implementation level | Design level |
| Analogy | Medicine inside a capsule | Driving a car without knowing the engine |

### Why OOP over structured (procedural) programming

| Point | Structured programming | OOP |
|---|---|---|
| Organised around | Functions | Objects |
| Data access | Global, open to all functions | Private, controlled by methods |
| Reuse | Copy or call functions | Inheritance and composition |
| Extending | Often edits existing code | Add a new class |
| Real-world mapping | Weak | Strong |
| Suited to | Small/medium programs | Large, evolving systems |
| Examples | C, Pascal, FORTRAN | Java, C++, C#, Python |

**Extra rows from GfG's Procedural vs OOP table:**

| Aspect | Procedural | Object-Oriented |
|---|---|---|
| Approach | **Top-down** | **Bottom-up** |
| Access specifiers | None | `private`, `public`, `protected` |
| Security | Less (no data hiding) | More (data hiding) |
| Overloading | Not possible | Possible |
| Inheritance | No | Yes |
| Priority | Functions more important | Data more important |
| Abstraction type | Procedure abstraction | Data abstraction |
| Languages | FORTRAN, ALGOL, COBOL, BASIC, Pascal, C | Java, C++, C#, Python, PHP, Ruby, Swift, Scala |

- `Data security` — data is private, reachable only through validating methods, unlike open global variables.
- `Extensibility (open-closed principle)` — a new subclass can be added without touching existing code, unlike a `switch` statement that must be edited for every new case.
- `Polymorphism removes long conditional chains` — `shape.area()` replaces `if (type==circle) ... else if (type==rect) ...`.
- Structured programming is still better for small scripts, tight-memory embedded code, and pure numeric/signal-processing loops, where the overhead of objects is not worth paying.

### Advantages and limitations of OOP (GfG)

| Advantages | Limitations |
|---|---|
| **Modularity** — program split into independent classes | Learning curve (inheritance, polymorphism are hard at first) |
| **Easy maintenance** — change in one class affects little else | Overhead for very simple programs |
| **Reusability** — inheritance, composition | Class hierarchy design needs careful planning |
| **Data security** — encapsulation | More memory used by many objects |
| **Scalability** and faster development | Programs can be slower than tight procedural code |
| **Easy testing** — test each class alone | |
| **Real-world modelling** | |

**How encapsulation and inheritance help (written-question angle):**
- Encapsulation: protects data from invalid changes, lets you change the internal code without breaking users, makes classes easy to test, increases security.
- Inheritance: code reuse (write once in parent), less duplication, easy extension (add a subclass), supports polymorphism, gives a natural hierarchy (`Vehicle → Car → SportsCar`).

### OOP languages

```
Java    : purely object-oriented (except its primitive types); platform
          independent through the JVM
C++     : multi-paradigm - both procedural and object-oriented, with
          operator overloading and multiple inheritance
Python  : object-oriented and dynamically typed; everything is an object
Others  : C#, Ruby, Kotlin, Swift, PHP, Smalltalk (coined the term
          "object-oriented")
```
- **Pure object-oriented languages** (everything is an object, no primitives): **Smalltalk**, Ruby, Eiffel (not from GfG). Java is *not 100% pure* because of primitive types (`int`, `char`) and static members.

### What is NOT a feature of OOP — a common exam trap

```
Recursion            : a general programming TECHNIQUE, not an OOP pillar
Exception handling    : a separate LANGUAGE FEATURE, not one of the 4 pillars
Loops                 : basic control flow, present in every paradigm
```
- Other usual "not an OOP feature" options: **top-down approach**, **procedures/functions as main unit**, **goto**, **pointers**, **structured programming**, **global data**.
- **Composition** ("has-a", one class holding an object of another as a member) is a related but distinct idea from inheritance ("is-a"), and is what lets a programmer use one class's object inside another.
- C++ method modifiers that exist: `virtual`, `static`, `const`, `inline`, `friend` (for non-members). Java-only words like **`abstract`**, `final` (as a method modifier before C++11), `synchronized` cannot be applied to a C++ method (not from GfG; verify option list).

### Common exam traps & quick MCQ facts

- 4 pillars: **Encapsulation, Abstraction, Inheritance, Polymorphism** (A-PIE).
- Encapsulation → ensures **data hiding / security**.
- Using an object of one class inside another class → **composition** (has-a / containership).
- A class is a **logical** entity (no memory for data); an object is a **physical** entity (occupies memory).
- OOP is **bottom-up**; procedural is **top-down**.
- Smalltalk is the classic **pure** OOP language; Alan Kay coined "object-oriented"; Simula 67 was the first OOP language (not from GfG).
- C++ is **not** pure OOP (you can write a program without any class); Java is "almost pure".
- Recursion, loops, goto, exception handling are **not** OOP pillars.
- Abstraction via abstract class (partial) and interface (full).
- Access modifiers (`private`, `protected`, `public`) exist in OOP, not in procedural C.
- Objects communicate by **message passing** (calling methods).

### How to answer the previous questions

- **What is OOP / why needed / basic concepts (NTRCA, Senior Officer):** definition + analogy + 4 pillars (with one-line examples) + extra features table; for "why" use the advantages table.
- **Principles / features / properties of OOP (many exams):** list class & object, encapsulation, abstraction, inheritance, polymorphism, message passing, dynamic binding — 1–2 lines each, code for each if marks allow (BPSC 5 marks).
- **OOP vs structured/procedural (+2 examples each):** use both comparison tables; examples: C, Pascal vs Java, C++.
- **Advantages of OOP over structured:** modularity, reuse, data security, extensibility, real-world modelling, easy maintenance.
- **Encapsulation & inheritance advantages:** use the bullet block above.
- **Abstraction and polymorphism with example:** `Shape`/`Circle` and `Dog`/`Cat` codes.
- **Inheritance, polymorphism, encapsulation explained / with code:** copy the three pillar snippets.
- **Name 3 OOP languages:** Java, C++, Python (also C#, Ruby).
- **"Overloading vs overriding" part:** see the Polymorphism topic table.
- **MCQ "not a property/feature of OOP":** choose recursion/loops/top-down/goto/procedure.
- **MCQ "Encapsulation ensures":** data hiding/security. **"Object inside another class":** composition. **"Pure OOP language":** Smalltalk. **"Core property":** encapsulation/abstraction-based class & object model (pick the pillar in the options). **"Property accessed from":** through an object of the class (dot operator) / its member methods.

*Source (GfG): Four Main Object Oriented Programming Concepts of Java, Introduction of Object Oriented Programming — https://www.geeksforgeeks.org/java/four-main-object-oriented-programming-concepts-of-java/, https://www.geeksforgeeks.org/dsa/introduction-of-object-oriented-programming/, https://www.geeksforgeeks.org/software-engineering/differences-between-procedural-and-object-oriented-programming/*

**Previous MCQ questions:**
- **Which of the following is not property of the Object Oriented Programming Concept?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*
- **Which of the following modifiers cannot be applied to a method in C++?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*
- **Which is not the feature of JAVA OOP?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*
- **Object Oriented programming এর বৈশিষ্ট্য কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
- **Encapsulation এর মাধ্যমে object oriented programming এর কোন বৈশিষ্ট্যটি নিশ্চিত হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 189 (ET: N/A)]*
- **Which of the following provides a programmer with the facility of using object of a class inside other classes?** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*
- **Which one is pure object-oriented language?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*
- **Which is not feature of object-oriented programming?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*
- **Which is not a feature of object-oriented programming?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*
- **Which one of the following is the core property of Object-Oriented Programming?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*
- **In object Oriented Programming, a property can be accessed from ________** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*

**Previous Written questions:**
- **What is Object-Oriented Programming (OOP)? What are the main principles of OOP? What is the difference between Method Overloading and Method Overriding?** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **Explain OOP Feature.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **Explain how encapsulation and inheritance are advantageous in object oriented programming.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 420 (ET: BIBM)]*
- **Write down the advantages of OOP over traditional structured programming language** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 527 (ET: MIST)]*
- **Write down the Principle of OOP. What is Polymorphism? Write the name of 3 OOP language.** *[DESCO Sub-Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)]*
- **What is Abstraction and Polymorphism expalin with example?** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 497 (ET: N/A)]*
- **(খ) কী কী ধারণার উপর ভিত্তি করে OOP প্রতিষ্ঠিত? ধারণাগুলো ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 601 (ET: N/A)]*
- **(ক) অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং কী? এটা কেন দরকার? অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং এর মৌলিক ধারণাগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 619 (ET: N/A)]*
- **Write down the principle of OOP?** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)], [BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*
- **Write down the properties/function of OOP?** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 718 (ET: N/A)]*
- **Write down the main feature of Object Oriented Programming (OOP).** *[BKSP Assistant Programmer 03.12.2022 compact it 730 (ET: N/A)]*
- **(ক) Procedural Oriented ও Object Oriented Programming Languages মধ্যে পার্থক্য কি? উভয় Language এর ২টি করে উদাহরণ দিন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 767 (ET: N/A)]*
- **(i) Object Oriented Programming এর যেকোন দুটি বৈশিষ্ট্য উদাহরণসহ ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 781 (ET: N/A)]*
- **Write the definition of Inheritance, Polymorphism with coding example.** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 835 (ET: N/A)]*
- **Object Oriented Programming (OOP) language -এর প্রধান বৈশিষ্ট্য গুলো কী কী? দুটি OOP language -এর নাম লিখুন।** *[41th BCS 2021 compact it 881 (ET: N/A)]*
- **৮. অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং এর বৈশিষ্ট্য লিখ?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **Object Oriented Programming এর চারটি গুরুত্বপূর্ণ বৈশিষ্ট্য লিখুন?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1020-1021 (ET: N/A)]*
- **What are the difference between Structure Programming and Objest Oriented Progrmamming?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1023 (ET: N/A)]*
- **Inheritance, Polymorphism and Encapsulation ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1078 (ET: N/A)]*
- **Explain feature of OOP.** *[Palli Sanchay Bank Programmer 2018 compact it 1170-1171 (ET: N/A)]*
- **What do you mean by Polymorphism and Inheritance in Object Oriented Programming (OOP)? Give appropriate example.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1173 (ET: N/A)]*
- **(a) What are the basic features of object-oriented concepts? Give example code for each of them. [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 337]]*
These four pillars work together: encapsulation protects an object's data, abstraction simplifies what the user needs to know, inheritance shares behaviour, and polymorphism lets one interface serve many implementations.

### Encapsulation vs Abstraction (frequently confused)

| Point | Encapsulation | Abstraction |
|---|---|---|
| Focus | **How** data is protected | **What** is shown to the user |
| Hides | Data (state) | Implementation complexity |
| Achieved by | `private` fields + getters/setters, access modifiers | Abstract classes, interfaces |
| Level | Implementation level | Design level |
| Analogy | Medicine inside a capsule | Driving a car without knowing the engine |

### Why OOP over structured (procedural) programming

| Point | Structured programming | OOP |
|---|---|---|
| Organised around | Functions | Objects |
| Data access | Global, open to all functions | Private, controlled by methods |
| Reuse | Copy or call functions | Inheritance and composition |
| Extending | Often edits existing code | Add a new class |
| Real-world mapping | Weak | Strong |
| Suited to | Small/medium programs | Large, evolving systems |
| Examples | C, Pascal, FORTRAN | Java, C++, C#, Python |

**Extra rows from GfG's Procedural vs OOP table:**

| Aspect | Procedural | Object-Oriented |
|---|---|---|
| Approach | **Top-down** | **Bottom-up** |
| Access specifiers | None | `private`, `public`, `protected` |
| Security | Less (no data hiding) | More (data hiding) |
| Overloading | Not possible | Possible |
| Inheritance | No | Yes |
| Priority | Functions more important | Data more important |
| Abstraction type | Procedure abstraction | Data abstraction |
| Languages | FORTRAN, ALGOL, COBOL, BASIC, Pascal, C | Java, C++, C#, Python, PHP, Ruby, Swift, Scala |

- `Data security` — data is private, reachable only through validating methods, unlike open global variables.
- `Extensibility (open-closed principle)` — a new subclass can be added without touching existing code, unlike a `switch` statement that must be edited for every new case.
- `Polymorphism removes long conditional chains` — `shape.area()` replaces `if (type==circle) ... else if (type==rect) ...`.
- Structured programming is still better for small scripts, tight-memory embedded code, and pure numeric/signal-processing loops, where the overhead of objects is not worth paying.

### Advantages and limitations of OOP (GfG)

| Advantages | Limitations |
|---|---|
| **Modularity** — program split into independent classes | Learning curve (inheritance, polymorphism are hard at first) |
| **Easy maintenance** — change in one class affects little else | Overhead for very simple programs |
| **Reusability** — inheritance, composition | Class hierarchy design needs careful planning |
| **Data security** — encapsulation | More memory used by many objects |
| **Scalability** and faster development | Programs can be slower than tight procedural code |
| **Easy testing** — test each class alone | |
| **Real-world modelling** | |

**How encapsulation and inheritance help (written-question angle):**
- Encapsulation: protects data from invalid changes, lets you change the internal code without breaking users, makes classes easy to test, increases security.
- Inheritance: code reuse (write once in parent), less duplication, easy extension (add a subclass), supports polymorphism, gives a natural hierarchy (`Vehicle → Car → SportsCar`).

### OOP languages

```
Java    : purely object-oriented (except its primitive types); platform
          independent through the JVM
C++     : multi-paradigm - both procedural and object-oriented, with
          operator overloading and multiple inheritance
Python  : object-oriented and dynamically typed; everything is an object
Others  : C#, Ruby, Kotlin, Swift, PHP, Smalltalk (coined the term
          "object-oriented")
```
- **Pure object-oriented languages** (everything is an object, no primitives): **Smalltalk**, Ruby, Eiffel (not from GfG). Java is *not 100% pure* because of primitive types (`int`, `char`) and static members.

### What is NOT a feature of OOP — a common exam trap

```
Recursion            : a general programming TECHNIQUE, not an OOP pillar
Exception handling    : a separate LANGUAGE FEATURE, not one of the 4 pillars
Loops                 : basic control flow, present in every paradigm
```
- Other usual "not an OOP feature" options: **top-down approach**, **procedures/functions as main unit**, **goto**, **pointers**, **structured programming**, **global data**.
- **Composition** ("has-a", one class holding an object of another as a member) is a related but distinct idea from inheritance ("is-a"), and is what lets a programmer use one class's object inside another.
- C++ method modifiers that exist: `virtual`, `static`, `const`, `inline`, `friend` (for non-members). Java-only words like **`abstract`**, `final` (as a method modifier before C++11), `synchronized` cannot be applied to a C++ method (not from GfG; verify option list).

### Common exam traps & quick MCQ facts

- 4 pillars: **Encapsulation, Abstraction, Inheritance, Polymorphism** (A-PIE).
- Encapsulation → ensures **data hiding / security**.
- Using an object of one class inside another class → **composition** (has-a / containership).
- A class is a **logical** entity (no memory for data); an object is a **physical** entity (occupies memory).
- OOP is **bottom-up**; procedural is **top-down**.
- Smalltalk is the classic **pure** OOP language; Alan Kay coined "object-oriented"; Simula 67 was the first OOP language (not from GfG).
- C++ is **not** pure OOP (you can write a program without any class); Java is "almost pure".
- Recursion, loops, goto, exception handling are **not** OOP pillars.
- Abstraction via abstract class (partial) and interface (full).
- Access modifiers (`private`, `protected`, `public`) exist in OOP, not in procedural C.
- Objects communicate by **message passing** (calling methods).

### How to answer the previous questions

- **What is OOP / why needed / basic concepts (NTRCA, Senior Officer):** definition + analogy + 4 pillars (with one-line examples) + extra features table; for "why" use the advantages table.
- **Principles / features / properties of OOP (many exams):** list class & object, encapsulation, abstraction, inheritance, polymorphism, message passing, dynamic binding — 1–2 lines each, code for each if marks allow (BPSC 5 marks).
- **OOP vs structured/procedural (+2 examples each):** use both comparison tables; examples: C, Pascal vs Java, C++.
- **Advantages of OOP over structured:** modularity, reuse, data security, extensibility, real-world modelling, easy maintenance.
- **Encapsulation & inheritance advantages:** use the bullet block above.
- **Abstraction and polymorphism with example:** `Shape`/`Circle` and `Dog`/`Cat` codes.
- **Inheritance, polymorphism, encapsulation explained / with code:** copy the three pillar snippets.
- **Name 3 OOP languages:** Java, C++, Python (also C#, Ruby).
- **"Overloading vs overriding" part:** see the Polymorphism topic table.
- **MCQ "not a property/feature of OOP":** choose recursion/loops/top-down/goto/procedure.
- **MCQ "Encapsulation ensures":** data hiding/security. **"Object inside another class":** composition. **"Pure OOP language":** Smalltalk. **"Core property":** encapsulation/abstraction-based class & object model (pick the pillar in the options). **"Property accessed from":** through an object of the class (dot operator) / its member methods.

*Source (GfG): Four Main Object Oriented Programming Concepts of Java, Introduction of Object Oriented Programming — https://www.geeksforgeeks.org/java/four-main-object-oriented-programming-concepts-of-java/, https://www.geeksforgeeks.org/dsa/introduction-of-object-oriented-programming/, https://www.geeksforgeeks.org/software-engineering/differences-between-procedural-and-object-oriented-programming/*

**Previous MCQ questions:**
- **Which of the following is not property of the Object Oriented Programming Concept?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*
- **Which of the following modifiers cannot be applied to a method in C++?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*
- **Which is not the feature of JAVA OOP?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*
- **Object Oriented programming এর বৈশিষ্ট্য কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
- **Encapsulation এর মাধ্যমে object oriented programming এর কোন বৈশিষ্ট্যটি নিশ্চিত হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 189 (ET: N/A)]*
- **Which of the following provides a programmer with the facility of using object of a class inside other classes?** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*
- **Which one is pure object-oriented language?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*
- **Which is not feature of object-oriented programming?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*
- **Which is not a feature of object-oriented programming?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*
- **Which one of the following is the core property of Object-Oriented Programming?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*
- **In object Oriented Programming, a property can be accessed from ________** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*

**Previous Written questions:**
- **What is Object-Oriented Programming (OOP)? What are the main principles of OOP? What is the difference between Method Overloading and Method Overriding?** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **Explain OOP Feature.** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **Explain how encapsulation and inheritance are advantageous in object oriented programming.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 420 (ET: BIBM)]*
- **Write down the advantages of OOP over traditional structured programming language** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 527 (ET: MIST)]*
- **Write down the Principle of OOP. What is Polymorphism? Write the name of 3 OOP language.** *[DESCO Sub-Assistant Engineer 20.05.2023 compact it 581 (ET: DESCO)]*
- **What is Abstraction and Polymorphism expalin with example?** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 compact it 497 (ET: N/A)]*
- **(খ) কী কী ধারণার উপর ভিত্তি করে OOP প্রতিষ্ঠিত? ধারণাগুলো ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 601 (ET: N/A)]*
- **(ক) অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং কী? এটা কেন দরকার? অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং এর মৌলিক ধারণাগুলো লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 619 (ET: N/A)]*
- **Write down the principle of OOP?** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)], [BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*
- **Write down the properties/function of OOP?** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 718 (ET: N/A)]*
- **Write down the main feature of Object Oriented Programming (OOP).** *[BKSP Assistant Programmer 03.12.2022 compact it 730 (ET: N/A)]*
- **(ক) Procedural Oriented ও Object Oriented Programming Languages মধ্যে পার্থক্য কি? উভয় Language এর ২টি করে উদাহরণ দিন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 767 (ET: N/A)]*
- **(i) Object Oriented Programming এর যেকোন দুটি বৈশিষ্ট্য উদাহরণসহ ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 781 (ET: N/A)]*
- **Write the definition of Inheritance, Polymorphism with coding example.** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 835 (ET: N/A)]*
- **Object Oriented Programming (OOP) language -এর প্রধান বৈশিষ্ট্য গুলো কী কী? দুটি OOP language -এর নাম লিখুন।** *[41th BCS 2021 compact it 881 (ET: N/A)]*
- **৮. অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং এর বৈশিষ্ট্য লিখ?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **Object Oriented Programming এর চারটি গুরুত্বপূর্ণ বৈশিষ্ট্য লিখুন?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1020-1021 (ET: N/A)]*
- **What are the difference between Structure Programming and Objest Oriented Progrmamming?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1023 (ET: N/A)]*
- **Inheritance, Polymorphism and Encapsulation ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1078 (ET: N/A)]*
- **Explain feature of OOP.** *[Palli Sanchay Bank Programmer 2018 compact it 1170-1171 (ET: N/A)]*
- **What do you mean by Polymorphism and Inheritance in Object Oriented Programming (OOP)? Give appropriate example.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1173 (ET: N/A)]*
- **(a) What are the basic features of object-oriented concepts? Give example code for each of them. [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 337]]*

---

## Class Design & Object-Oriented Modeling

Designing a class means deciding what **data** (attributes/fields) an object needs to hold, and what **behaviour** (methods) it needs to offer — the core skill exam questions test by asking students to "write a class for X."

- **Simple idea (GfG):** `Dog` is a class; `Tommy` is an object of that class. The class says "every dog has a name, breed, age and can bark"; Tommy is one real dog with real values.
- A class is a **user-defined data type** that groups related data and behaviour. It can contain fields, methods, constructors, nested classes and interfaces.

### Class and Object

```
Class   : the BLUEPRINT - defines fields and methods, but uses no memory
          of its own until an object is made from it
Object   : an INSTANCE of the class - created with `new`, occupies real
          memory, and has its own State (field values), Behaviour
          (methods) and Identity (distinguishes it from other objects)
```
```java
class Student {
    String name;  int roll;         // attributes (state)
    void display() { ... }          // method (behaviour)
}
Student s1 = new Student();         // s1 is an OBJECT (an instance)
```
Creating an object is called **instantiation**: `new` allocates memory and then calls the class's constructor.

**Class vs Object — comparison table (NTRCA favourite):**

| Point | Class | Object |
|---|---|---|
| What it is | Blueprint / template | Instance of the class |
| Entity type | **Logical** | **Physical** (real) |
| Memory | No memory for fields when declared | Gets memory (heap) when created |
| Created by | `class` keyword | `new` keyword (Java/C++ heap) or declaration (C++ stack) |
| How many | Declared **once** | Many objects from one class |
| Example | `class Car { }` | `Car c1 = new Car();` |
| Real-life | House plan | Actual houses |

**Object creation in two steps (GfG):**
```java
Dog tuffy;                                       // 1. declaration: reference = null, no object yet
tuffy = new Dog("Tuffy", "Papillon", 5, "White");// 2. new allocates memory + calls constructor
```
- The object lives on the **heap**; the reference variable `tuffy` lives on the **stack**.

**Four ways to create an object in Java (GfG):** (1) `new` keyword, (2) reflection — `Class.forName("Student").getDeclaredConstructor().newInstance()`, (3) `clone()` (class implements `Cloneable`), (4) deserialization (`ObjectInputStream.readObject()`). An **anonymous object** is created without a reference: `new Dog("Tommy").bark();`.

**Class and object in C++:**
```cpp
#include <iostream>
using namespace std;
class Student {
private:
    int id;
public:
    void setId(int i) { id = i; }
    void display() { cout << id; }
};
int main() {
    Student s;          // object on the stack
    s.setId(101);
    s.display();        // Output: 101
    Student *p = new Student();   // object on the heap
    p->setId(5); p->display();    // Output: 5
    delete p;
}
```

### Structure vs Class

**C++ struct vs class (GfG):**

| Aspect | Class | Structure |
|---|---|---|
| Keyword | `class` | `struct` |
| Default member access | **private** | **public** |
| Default inheritance | private | public |
| Main use | OOP — data + behaviour with hiding | Grouping related data |
| Member functions / constructors | Yes | Yes (C++), **No** in C |

**C structure vs C++/Java class (not from GfG):**

| C `struct` | Class |
|---|---|
| Only data members | Data + member functions |
| No access control | private/protected/public |
| No inheritance, no polymorphism | Supports inheritance and polymorphism |
| No constructors/destructors | Has constructors/destructors |
| Value type, usually on stack | Objects (Java) on heap, reference type |

```cpp
struct Test { int x; };
Test t; t.x = 20; cout << t.x;     // 20 - public by default, works
class T2 { int x; };
T2 u;   // u.x = 20;  -> ERROR: x is private by default
```

### Steps in the OOP design process

```
1. Identify the objects/classes the problem needs
2. Identify each class's attributes (data)
3. Identify each class's operations (methods)
4. Define the relationships between classes (is-a, has-a)
5. Implement, then test each class in isolation
```
**Common activities in OO design (Pubali Bank):**
1. **Requirement understanding** — read the problem; mark nouns (classes/fields) and verbs (methods).
2. **Identify classes and objects.**
3. **Define attributes and operations** of each class.
4. **Define relationships** — inheritance (is-a), association/aggregation/composition (has-a), dependency.
5. **Design interfaces** — what is public, what is private (encapsulation).
6. **Draw models** — UML class diagram, sequence diagram, use-case diagram.
7. **Refine** — apply design principles (SOLID, low coupling, high cohesion), then implement and test.

### A worked design example

```java
class Circle {
    private double x, y;             // the circle's centre (data)
    private double radius;

    Circle(double x, double y, double radius) { ... }   // constructor

    void translate(double dx, double dy) {               // behaviour
        x += dx; y += dy;
    }
    double perimeter() { return 2 * Math.PI * radius; }
    double area()      { return Math.PI * radius * radius; }
}
```
- The design process: identify the **nouns** in the problem statement as candidate classes/fields, and the **verbs** as candidate methods — here, "circle," "origin" and "radius" are data, while "translate," "perimeter" and "area" are behaviour.

**Data and method requirements (answer format):**

| Data (private) | Methods (public) |
|---|---|
| `x`, `y` — centre coordinates | `Circle(x, y, r)` — constructor |
| `radius` | `translate(dx, dy)` — move the centre |
| | `perimeter()` = 2πr |
| | `area()` = πr² |
| | getters: `getX()`, `getY()`, `getRadius()` |

**Data flow of the translation method:**
```java
class Circle {
    private double x, y, radius;          // STATE - private, so only this class may change it

    void translate(double dx, double dy) {  // BEHAVIOUR - moves the circle
        this.x = this.x + dx;               // reads the current state, writes the new state
        this.y = this.y + dy;               // radius is NOT touched - moving is not resizing
    }
}
```

| | |
|---|---|
| **Input** | the parameters `dx, dy` — how far to move |
| **Current state** | the object's own `x, y` — read through **`this`** |
| **Operation** | `x = x + dx`, `y = y + dy` |
| **New state** | stored **back into the same object**; `radius` is deliberately **unchanged** |

**What this method really demonstrates:** a method **operates on the state of the object
it was called on**. `c1.translate(2,3)` moves `c1` and leaves every other circle alone,
because each object has **its own copy of the instance fields** — `this` is the hidden
parameter telling the method which object it is working for.

The fields are **`private`**, so the only way to move a circle is through this method —
which is what lets the class **guarantee that `radius` is never corrupted by a move**.
Note also that `translate` **mutates** the object rather than returning a new one; the
alternative **immutable** design (returning a brand-new `Circle`) is safer in concurrent
code, which is why `String` in Java is immutable.
- Worked numbers: circle at (2, 3), r = 1. `translate(4, -1)` → centre becomes (6, 2). Perimeter = 2 × 3.1416 × 1 = 6.283; area = 3.1416 — translation never changes perimeter or area.

### Getters, setters and constructors together

```java
class Bicycle {
    private int speed, gear, cost;

    Bicycle(int speed, int gear, int cost) {   // constructor: initialise
        this.speed = speed; this.gear = gear; this.cost = cost;
    }
    int getSpeed() { return speed; }            // getter
    void setSpeed(int s) { if (s >= 0) speed = s; }  // setter, validated
}
```
- A well-designed class keeps its fields `private` and exposes only the getters/setters/methods that callers genuinely need — resisting the temptation to write a public setter for every field "just in case."

**MountBike that inherits Bicycle (DESCO):**
```java
class MountBike extends Bicycle {
    private int speedcost;
    MountBike(int speed, int gear, int cost, int speedcost) {
        super(speed, gear, cost);      // initialise parent part first
        this.speedcost = speedcost;    // then the extra field
    }
}
```

### More solved class-design programs

**Electricity bill using class and object:**
```java
class ElectricBill {
    private String name; private int units;
    ElectricBill(String name, int units) { this.name = name; this.units = units; }
    double calculate() {
        if (units <= 100) return units * 4.0;
        if (units <= 200) return 400 + (units - 100) * 5.5;
        return 400 + 550 + (units - 200) * 6.0;
    }
}
public class Main {
    public static void main(String[] args) {
        ElectricBill b = new ElectricBill("Rahim", 150);
        System.out.println(b.calculate());   // 400 + 50*5.5 = 675.0
    }
}
```

**Transaction with `totalAmount` (Pubali):**
```java
class Transaction {
    String transactionName, transactionType;  // type: "credit" or "debit"
    double amount;
    Transaction(String n, String t, double a) { transactionName = n; transactionType = t; amount = a; }
}
class Account {
    private double balance;
    Account(double opening) { balance = opening; }
    double totalAmount(Transaction t) {
        if (t.transactionType.equalsIgnoreCase("credit")) balance += t.amount;
        else if (t.transactionType.equalsIgnoreCase("debit") && t.amount <= balance) balance -= t.amount;
        return balance;
    }
}
// Account a = new Account(1000);
// a.totalAmount(new Transaction("Salary", "credit", 500));   -> 1500.0
// a.totalAmount(new Transaction("Rent", "debit", 700));      -> 800.0
```

**Batsman average (RAKUB):**
```java
class Batsman {
    String name; int runs, innings, notOuts;
    Batsman(String n, int r, int i, int no) { name = n; runs = r; innings = i; notOuts = no; }
    double average() {
        int outs = innings - notOuts;
        return outs == 0 ? runs : (double) runs / outs;
    }
}
// new Batsman("Tamim", 450, 12, 2).average()  -> 450 / 10 = 45.0
```

**Overdraft (OD) account, safe for multithreading (Bangladesh Bank):**
```java
class ODAccount {
    private double balance;              // can go negative down to -limit
    private final double limit;          // approved loan limit, e.g. 100000
    ODAccount(double limit) { this.limit = limit; }
    public synchronized void deposit(double amt) {
        if (amt > 0) balance += amt;
    }
    public synchronized boolean withdraw(double amt) {
        if (amt > 0 && balance - amt >= -limit) {   // stay within loan limit
            balance -= amt;
            return true;
        }
        return false;                    // would cross the limit
    }
    public synchronized double getBalance() { return balance; }
}
```
- `synchronized` makes deposit/withdraw **atomic**: two counters cannot both read the old balance and overdraw together (a race condition). Example: limit 100000, balance 20000 → withdraw 110000 allowed (balance −90000); another withdraw 20000 refused (would be −110000).

### Built-in (inbuilt) classes

Classes already provided by the language library: `Object` (root of all Java classes), `String`, `StringBuilder`, `Math`, `System`, `Integer`/`Double` (wrappers), `Scanner`, `ArrayList`, `HashMap`, `Thread`, `Exception`. `java.lang` classes are imported automatically.

![One class named Car at the top with arrows down to three objects named BMW, Mercedes and Audi, labelled Class and Objects respectively](../images/oop-class-object-gfg.webp)

***A class is the blueprint; an object is a thing built from it.** `Car` defines what every car *has* (brand, colour, speed) and what it *can do* (start, accelerate, brake) — but **a class occupies no memory for its data until you instantiate it**. `new` creates an object, and **BMW, Mercedes and Audi each get their own copy of the instance fields**, which is why changing one's colour leaves the others untouched. That is the whole difference, and it is the most common definition question in the chapter. When designing from a problem statement the rule of thumb is: **nouns become classes and fields, verbs become methods** — "a *student* *enrols* in a *course*" suggests `Student` and `Course` classes with an `enrol()` method. Terms that belong with this: **instantiation** is creating the object; `new` allocates it on the **heap** and returns a **reference**; the **constructor** initialises it; **`this`** refers to the current object; and an object has **state** (its field values), **behaviour** (its methods) and **identity** (it is distinct from every other object even if its values are identical — which is exactly why **`==` compares references while `equals()` compares content**). (Diagram: GeeksforGeeks, "OOPs Concepts in Java".)*
The same class blueprint produces many independent objects, each with its own copy of the instance data but sharing the same method definitions.

### Common exam traps & quick MCQ facts

- Class = logical entity, no memory for data; object = physical entity with memory.
- `new` allocates memory **and** calls the constructor.
- Every Java class has at least one constructor; if you write none, Java adds a default no-arg one.
- All Java classes inherit from `java.lang.Object` (methods: `toString()`, `equals()`, `hashCode()`, `getClass()`, `clone()`, `finalize()`, `wait()`, `notify()`).
- C++ `struct` default access = public; `class` = private.
- Objects on heap, references on stack (Java).
- Nouns → classes/attributes; verbs → methods.
- `this` refers to the current object; used when a parameter has the same name as a field.

### How to answer the previous questions

- **Structure vs class (BCIC):** give both tables + the struct/class C++ snippet.
- **Class vs object / define with example (NTRCA, BKSP):** comparison table + Java or C++ Student example; "how to create an object" → declaration + `new` + 4 ways.
- **Complete the Java program / class with constructor, setter, getter (BCC, BPDB):** follow the Bicycle pattern — private fields, constructor with `this`, getter/setter.
- **Electricity bill using class:** `ElectricBill` program.
- **totalAmount with three properties:** `Transaction` + `Account.totalAmount` program.
- **Circle class design + data flow:** data/method table + translate flow diagram + numeric example.
- **Built-in classes:** list from the section above.
- **OOP design activities:** 7-step list.
- **Batsman average:** `Batsman` program (runs ÷ times out).
- **OD account multithreading:** `ODAccount` with `synchronized` and limit check.
- **Bicycle + MountBike:** both classes with `super(...)`.

*Source (GfG): Classes and Objects in Java, Object Class in Java — https://www.geeksforgeeks.org/java/classes-objects-java/, https://www.geeksforgeeks.org/java/object-class-in-java/, https://www.geeksforgeeks.org/cpp/structure-vs-class-in-cpp/*

**Previous Written questions:**
- **Write down the difference between Structure and Class.** *[BCIC Assistant Programmer 14.02.2025 compact it 1324 (ET: BUET)]*
- **Complete the following java program.** *[BCC Assistant Programmer 12.02.2021 compact it 814 (ET: BUET)]*
- **Write java program for calculate electricity bill using class and object.** *[Sundharban Gas Assistant Programmer 2020 compact it 1047-1048 (ET: N/A)]*
- **Suppose you've a method name “totalAmount” and there three properties (transactionName, transactionType, amount). Write down the full code using JAVA where totalAmount method return total balance after debit or credited.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1174 (ET: N/A)]*
- **Suppose we want to develop software for a graphic package and we are given the task to implement circle class. The circle class has to be translatable from its origin. And it should also be able to give perimeter and area of the circle. Identify the data and method requirements for the class and give the data flow of translation method.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 compact it 425 (ET: BIBM)]*
- **What are the built in classes?** *[BCC Assistant Programmer 11.11.2023 compact it 546 (ET: N/A)]*
- **অথবা, (ক) উদাহরণসহ Class এবং Object এর মধ্যে পার্থক্য ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 602 (ET: N/A)]*
- **(খ) উদাহরণসহ ক্লাস এবং অবজেক্ট এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 619 (ET: N/A)]*
- **Define Class and Object in C++ with example.** *[BKSP Assistant Programmer 03.12.2022 compact it 730 (ET: N/A)]*
- **What are the common activities on OOP design process?** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 756 (ET: N/A)]*
- **Write a programme to create an object of type batsman and calculate the average runs scored by the player.** *[RAKUB Programmer (PO) 12.10.2021 compact it 846-847 (ET: N/A)]*
- **(ক) Object কী? কীভাবে Object তৈরি করতে হয় উদাহরণসহ ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1085 (ET: N/A)]*
- **Suppose, you are implementing “Overdraft Account (OD)” class using java for a banking app. An OD type account is opened with an approved loan limit (ex. 100000/-). The account holder can deposit any amount of money in the OD account at any time. S/he can draw an amount of money from the account (acn) until sufficient acn balance. S/he allowed to draw money beyond his/her acn balance if the total over-drawing amount remains within the loan limit. A java sketch for OD acn is given bellow & code is expected to run in multi-threading mode. (same code with run by different counter in the Bank)** *[Bangladesh Bank Assistant Programmer 2019 compact it 1157 (ET: DU)]*
- **There was a java program where you have to create a class, constructor, setter function, getter function.** *[BPDB Assistant Engineer (CSE) 2018 compact it 1214-1215 (ET: N/A)]*
- **In java language: write a class named Bicycle having 3 integer variables (speed, gear, cost) and a constructor to initialize the variables. Also write a class named MountBike that inherits Bicycle class, having an extra variable speedcost and a constructor to initialize the variable.** *[DESCO Assistant Engineer (CSE) 2016 compact it 1269 (ET: N/A)]*

---

## Polymorphism (Method Overloading & Overriding)

**Polymorphism** means "many forms" — the same method name behaves differently depending on the object it acts on, or the arguments it is given. It comes in two kinds, based on **when** the decision is made.

- **Simple idea:** one name, many behaviours. GfG's example: a person is a *father* at home, an *employee* at the office and a *customer* in a shop — same person, different role depending on the situation.
- **Exam wording to recognise:** "same message sent to objects of different classes, each responds in its own way", "same operation carried out differently depending on the object", "a routine uses variables of different types at different times", "a function having more than one distinct meaning" — all of these = **polymorphism**.
- Polymorphism is one of the **four pillars** of OOP (with encapsulation, inheritance, abstraction).

![Polymorphism splits into compile-time polymorphism, achieved by method overloading, and runtime polymorphism, achieved by method overriding](../images/polymorphism-gfg.webp)

***Polymorphism means "many forms" — one name, several behaviours** — and it comes in exactly two kinds, decided at two different moments. **Compile-time (static, early binding):** the **compiler** picks the method by looking at the **number, types and order of the arguments**. This is **method overloading** — several methods with the same name but **different parameter lists** in the same class. The rule that gets asked: **the return type alone cannot distinguish overloads**; changing only the return type is a compile error. C++ adds **operator overloading** to this category. **Run-time (dynamic, late binding):** the **JVM** picks the method **while the program is running**, based on the **actual object** the reference points at, not the reference's declared type. This is **method overriding** — a subclass redefining a method it inherited, with the **same name, same parameters and a compatible return type**. It **requires inheritance**, which overloading does not. The classic illustration: `Animal a = new Dog(); a.sound();` calls **Dog's** version, because the decision waits until run time. Note what **cannot** be overridden: **`static`, `final` and `private`** methods — a static method redefined in a subclass is **hidden, not overridden**, and resolves by reference type. (Diagram: GeeksforGeeks, "Polymorphism in Java".)*

### Compile-time (static) polymorphism — Overloading

Several methods in the **same class** share a name but have **different parameter lists** (different number, type, or order). The **compiler** picks the right version by matching the arguments.
```java
class Calculator {
    int    add(int a, int b)       { return a + b; }
    double add(double a, double b) { return a + b; }
    int    add(int a, int b, int c){ return a + b + c; }
}
c.add(5, 3);        // 8   -> int version
c.add(5.5, 3.2);    // 8.7 -> double version
```
- Return type **alone** cannot distinguish two overloads — the compiler has no way to choose, since the return value might just be discarded.

**Three legal ways to overload (GfG):**

| Way | Example |
|---|---|
| Different **number** of parameters | `show(int a)` and `show(int a, int b)` |
| Different **type** of parameters | `Multiply(int, int)` and `Multiply(double, double)` |
| Different **order** of parameter types | `f(int, String)` and `f(String, int)` |

**Full GfG example with output:**
```java
class Helper {
    static int    Multiply(int a, int b)       { return a * b; }
    static double Multiply(double a, double b) { return a * b; }
}
class Geeks {
    public static void main(String[] args) {
        System.out.println(Helper.Multiply(2, 4));      // 8
        System.out.println(Helper.Multiply(5.5, 6.3));  // 34.65
    }
}
```
- Line-by-line: `Multiply(2, 4)` — both arguments are `int`, so the compiler binds to the int version. `Multiply(5.5, 6.3)` — both are `double`, so the double version is chosen. The choice is fixed **before** the program runs.
- **Function overloading in C++** works the same way:
```cpp
int    area(int s)            { return s * s; }        // square
int    area(int l, int b)     { return l * b; }        // rectangle
double area(double r)         { return 3.14 * r * r; } // circle
// area(4) -> 16, area(4, 5) -> 20, area(1.0) -> 3.14
```

### Runtime (dynamic) polymorphism — Overriding

A **subclass** supplies its own version of a method it inherited, with the **exact same signature**. The **JVM** decides which version to run, based on the object's *actual* type — not the reference's declared type.
```java
class Animal { void sound() { System.out.println("Some sound"); } }
class Dog extends Animal { @Override void sound() { System.out.println("Bhow"); } }

Animal a = new Dog();
a.sound();          // "Bhow" - decided at RUNTIME by the real object
```
- This is called **dynamic method dispatch**. It requires **inheritance**; overloading does not.
- The most common use of polymorphism is exactly this: **a parent-class reference refers to a child-class object** (`Animal a = new Dog();`). This is also called **upcasting**.

**Complete program demonstrating overriding (GfG):**
```java
class Parent {
    void Print() { System.out.println("parent class"); }
}
class Subclass1 extends Parent {
    void Print() { System.out.println("subclass1"); }
}
class Subclass2 extends Parent {
    void Print() { System.out.println("subclass2"); }
}
class Geeks {
    public static void main(String[] args) {
        Parent a;              // one reference of parent type
        a = new Subclass1();
        a.Print();             // subclass1
        a = new Subclass2();
        a.Print();             // subclass2
    }
}
```
Output:
```
subclass1
subclass2
```
- The same line `a.Print()` produced two different outputs — that is polymorphism.

**Rules of overriding (Java):**
1. Same method name and **same parameter list**.
2. Return type same, or a **subtype** (covariant return).
3. Access cannot be **more restrictive** (a `public` method cannot be overridden as `protected`).
4. `final`, `static` and `private` methods **cannot** be overridden.
5. Constructors are **not** inherited, so they cannot be overridden.
6. Use `super.method()` to call the parent's version from inside the override.
7. The `@Override` annotation is optional but makes the compiler check the signature.

### Comparison

| Point | Overloading | Overriding |
|---|---|---|
| Where | Same class | Superclass and subclass |
| Parameters | Must `differ` | Must be `identical` |
| Return type | May differ | Same or covariant |
| Inheritance needed | No | `Yes` |
| Resolved | Compile time | Run time |
| Also called | Static / early binding | Dynamic / late binding |
| `static`/`private`/`final` | Can be overloaded | Cannot be overridden |
| Purpose | Convenience — one name, related work | Specialisation — change inherited behaviour |

- Memory aid: **overloading changes the parameters; overriding changes the body.**

**Compile-time vs runtime polymorphism (GfG table):**

| Feature | Compile-time | Runtime |
|---|---|---|
| Also called | Static polymorphism | Dynamic polymorphism |
| Achieved by | Method / operator overloading | Method overriding (virtual functions) |
| Method selected at | Compile time | Run time |
| Inheritance required | No | Yes |
| Speed | Faster (decided early) | Slightly slower (lookup at run time) |
| Flexibility | Less | More |
| Example | `add(int,int)` and `add(double,double)` | `Dog.sound()` overriding `Animal.sound()` |

### Static binding vs dynamic binding

- **Binding** = linking a method call to the method body.
- **Static (early) binding:** done by the compiler. Used for overloaded, `static`, `private` and `final` methods (and non-virtual C++ functions). Faster.
- **Dynamic (late) binding:** done at run time by looking at the real object. Used for overridden methods (Java) and `virtual` functions (C++).

```java
class A { static void s() { System.out.println("A.s"); }  void d() { System.out.println("A.d"); } }
class B extends A { static void s() { System.out.println("B.s"); } void d() { System.out.println("B.d"); } }
A obj = new B();
obj.s();   // A.s  -> static method: static binding, reference type decides
obj.d();   // B.d  -> instance method: dynamic binding, object type decides
```

### Overload vs override vs hide (static methods)

When a subclass declares a method with the same **name** as an inherited method, exactly one of three things happens. Decide by comparing the **parameter list** first, then whether the methods are `static`:

```
Same name, DIFFERENT parameter list        -> OVERLOAD  (a new, extra method;
                                              neither hides nor overrides)
Same name, SAME parameters, both instance    -> OVERRIDE  (run-time polymorphism)
Same name, SAME parameters, both static        -> HIDE      (no polymorphism;
                                              the reference type decides at
                                              compile time)
Same signature, one static and one instance       -> COMPILE ERROR
                                              (an instance method cannot override
                                              a static one; a static method
                                              cannot hide an instance one)
```
- **Static methods cannot be overridden.** Re-declaring a static method with the same signature is called **method hiding**, because there is no run-time polymorphism. For a hidden static method the method that runs depends on the **reference type**; for an overridden instance method it depends on the **actual object**.
- Static methods **can** be overloaded like any other method.
- A subclass may overload an inherited method (even changing static to instance or the reverse) as long as the parameter list differs.

```java
class A {
    public void m1() {}            // instance, no parameter
    public void m2(int i) {}       // instance
    public void m3(int i) {}       // instance
    public static void m4(int i) {}// static
}
class B extends A {
    public static void m1(int i) {} // different parameters      -> OVERLOAD
    public void m2(int i) {}        // same signature, instance  -> OVERRIDE
    public void m3(String s) {}     // different parameter type  -> OVERLOAD
    public static void m4(int i) {} // same signature, static    -> HIDE
}
```

| Method in B | Compared with A | Result |
|---|---|---|
| `m1(int)` (static) | `m1()` has no parameter | **Overload** |
| `m2(int)` | `m2(int)` identical, both instance | **Override** |
| `m3(String)` | `m3(int)` has a different parameter type | **Overload** |
| `m4(int)` (static) | `m4(int)` identical, both static | **Hide** |

Only `m2` overrides and only `m4` hides. The remaining methods, `m1` and `m3`, overload. (GfG rule: an overloaded method in a subclass is a new method of its own, so it neither hides nor overrides the superclass method.)

### Virtual functions (C++) — what makes overriding work

In C++, a base-class method must be declared `virtual` for a call through a base pointer to be resolved at run time; without it, the base version runs even for a derived object. Java makes every non-static, non-final method virtual automatically.
```cpp
class Shape { public: virtual void draw() { cout << "Shape"; } };
class Circle : public Shape { public: void draw() override { cout << "Circle"; } };
Shape* p = new Circle();
p->draw();     // "Circle" - only because draw() is virtual
```

**Full GfG example:**
```cpp
#include <iostream>
using namespace std;
class Animal {
public:
    virtual void sound() { cout << "Animal makes a sound" << endl; }
};
class Dog : public Animal {
public:
    void sound() override { cout << "Dog barks" << endl; }
};
int main() {
    Animal* a = new Dog();
    a->sound();      // Output: Dog barks
    delete a;
    return 0;
}
```
- If `virtual` is removed, the output becomes `Animal makes a sound` (early binding on the pointer type).

**How it works — vtable and vptr (GfG):**
1. For every class that has virtual functions, the compiler builds a **vtable** — a table of addresses of that class's virtual functions.
2. Every object of such a class carries a hidden pointer, the **vptr**, pointing to its class's vtable.
3. On `a->sound()`, the program follows `a`'s vptr → finds the vtable of `Dog` → calls `Dog::sound`.

**Rules for virtual functions (GfG):**
- Declared in the base class with `virtual`; overridden in the derived class with the same prototype.
- Called through a **base pointer or reference** to get run-time behaviour.
- **Cannot be static**; can be a friend of another class.
- **Destructors can be virtual** (and should be in a base class); **constructors can never be virtual**.
- **Pure virtual function:** `virtual void display() = 0;` — makes the class **abstract** (no objects can be created; number of instances of an abstract class = **0**). A derived class must override every pure virtual function to become concrete.
- Cost: slightly slower call and extra memory for the vptr.

### Operator overloading (C++ only)

An existing operator is given a new meaning for a user-defined type — another form of compile-time polymorphism. Java has no user-defined operator overloading (only `+` for String concatenation is built in).

Syntax: `return_type operator symbol (parameters) { ... }`
```cpp
class Number {
    int value;
public:
    Number(int v) : value(v) {}
    Number operator+(const Number& n) { return Number(value + n.value); }
    void display() { cout << value; }
};
int main() {
    Number n1(5), n2(10);
    Number n3 = n1 + n2;   // calls n1.operator+(n2)
    n3.display();          // Output: 15
}
```

| Can be overloaded | Cannot be overloaded |
|---|---|
| `+ - * / %`, `== != < > <= >=`, `&& \|\| !`, `& \| ^ ~ << >>`, `= += -=`, `++ --`, `[] () -> ->*`, `new delete` | `::` (scope resolution), `.` (member access), `.*` (pointer-to-member), `?:` (ternary), `sizeof`, `typeid` |

- **Must be member functions (cannot be global):** `=` (assignment), `[]` (subscript), `()` (function call), `->` (member access through pointer).
- **Preferred as global (friend) functions:** `<<` and `>>` for streams, because the left operand is `ostream`/`istream`, not your class. The function that overloads `>>` is `operator>>()`, e.g. `friend istream& operator>>(istream& in, Point& p);`.
- Rules: at least one operand must be user-defined; you cannot invent new operators; you cannot change precedence, associativity or the number of operands.

### Why runtime polymorphism matters most

It lets code written *today* work correctly with subclasses written *tomorrow* — the **open-closed principle**: a loop over a `Shape[]` array calling `area()` needs no change at all when a new `Triangle` subclass is added later.

| | **Overloading** (compile-time) | **Overriding** (runtime) |
|---|---|---|
| Who decides which method runs | the **compiler** | the **JVM**, at run time |
| Based on | the **argument list** at the call site | the **actual object type** |
| Binding | **static / early** | **dynamic / late** |
| Where the methods live | **the same class** (or a subclass) | **superclass and subclass** |
| Inheritance needed? | **no** | **yes** |
| Parameters | **must differ** in number, type or order | **must be identical** |
| Return type | may differ, but **cannot differ alone** | must be the same or a **covariant** subtype |
| Access modifier | anything | **cannot be more restrictive** than the parent's |
| `static` / `private` / `final` methods | can be overloaded | **cannot be overridden** |

**The one-line test:** *same class, different parameters* → **overloading**;
*parent and child, same signature* → **overriding**.

**The classic trap:** `Animal a = new Dog();` — the **reference type is Animal** but the
**object is a Dog**. Calling `a.sound()` runs **Dog's** version, because overriding is
resolved by the object at run time. But if `sound()` were `static`, it would run
**Animal's**, because static methods are **hidden, not overridden**, and resolve by the
**reference** type instead. The same reference rule explains why `a.fetch()` will not
compile at all when `fetch()` exists only in `Dog` — the compiler only sees `Animal`.
The compiler resolves overloading purely from what it sees in the source code; overriding is only resolved once the program is actually running and the real object is known.

### Advantages and disadvantages (GfG)

| Advantages | Disadvantages |
|---|---|
| Flexible, reusable code | Code can be harder to understand |
| Better readability (one name for related work) | Debugging run-time polymorphism is harder |
| Easy to add new classes without changing old code | Needs more classes and methods |
| Supports abstraction and loose coupling | Small run-time overhead for dynamic dispatch |

### Common exam traps & quick MCQ facts

- Polymorphism = "many forms"; Greek *poly* (many) + *morph* (form).
- Overloading = compile-time = static = early binding; overriding = runtime = dynamic = late binding.
- Return type alone **cannot** overload a method.
- Static methods are **hidden**, not overridden; `final` and `private` methods cannot be overridden.
- Parent reference → child object is the most common use of polymorphism.
- Operators that **cannot** be overloaded: `::`, `.`, `.*`, `?:`, `sizeof`, `typeid`.
- Must be member: `=`, `[]`, `()`, `->`. Prefer global/friend: `<<`, `>>`.
- Destructor of class `Vehicle` is **`~Vehicle()`** — no return type, no parameters, cannot be overloaded.
- An abstract class can have **0** instances (only references/pointers).
- Constructors cannot be virtual; destructors can.
- Overloaded functions = **functions with the same name but different parameter lists** (resolved at compile time).
- Java does **not** support user-defined operator overloading.

### How to answer the previous questions

- **Define polymorphism / explain with example:** "many forms"; give overloading (`add`) and overriding (`Animal`/`Dog`) examples; mention both types.
- **Types of polymorphism / compile-time vs runtime:** draw the tree diagram and copy the GfG comparison table.
- **Overloading vs overriding (difference):** use the 8-row comparison table + memory aid.
- **Java program demonstrating overriding:** use the `Parent`/`Subclass1`/`Subclass2` program with output.
- **Function overloading with example (C++ or Java):** `area()` or `Multiply()` example.
- **Operator overloading with example:** `Number operator+` example, plus the "cannot overload" list.
- **Virtual function with example:** Animal/Dog C++ code + vtable/vptr explanation + effect of removing `virtual`.
- **Static vs dynamic binding:** the binding section and `obj.s()` / `obj.d()` example.
- **MCQ "same message, different response" / "routine uses different types" / "more than one meaning":** polymorphism.
- **Operator MCQs:** use the can/cannot and member/global lists.
- **Destructor of Vehicle:** `~Vehicle()`.
- **Instances of abstract class:** zero.
- **Same name, different parameters in same class:** method overloading.
- **"Consider the following code" (overriding/hiding trace):** first classify each method with the overload/override/hide rules, then decide output by object type (override) or reference type (hide/static).

*Source (GfG): Overloading vs Overriding in Java, Polymorphism in Java, Can we Overload or Override static methods in java?, Method Hiding in Java — https://www.geeksforgeeks.org/java/difference-between-method-overloading-and-method-overriding-in-java/, https://www.geeksforgeeks.org/java/polymorphism-in-java/, https://www.geeksforgeeks.org/java/can-we-overload-or-override-static-methods-in-java/, https://www.geeksforgeeks.org/java/method-hiding-in-java/, https://www.geeksforgeeks.org/cpp/operator-overloading-cpp/, https://www.geeksforgeeks.org/cpp/virtual-function-cpp/. The m1–m4 classification table is my own working (not from GfG).*

**Previous MCQ questions:**
- **Which of the following operators should be preferred to overload as a global function rather than a member method?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*
- **Which of the following operators cannot be overloaded in C/C++ ?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*
- **A feature of Object oriented programming languages that allows a specific routine to use variables of different types at different times, is called OOP?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **A function having more than one distinct meaning is called ______ function** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*
- **The feature in object-oriented programming that allows the same operation to be carried out differently, depending on the object, is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)]*
- **The most common use of ________ in OOP occurs when a parent class reference is used to refer to a child class object.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 174 (ET: N/A)]*
- **Which of the following is the destructor of class Vehicle?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*
- **The operator that cannot be overloaded is ________.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*
- **Which functions overloads the ">>" operator?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*
- **Which of the following operator functions cannot be global i.e. must be a member function?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*
- **Which of the following is the destructor for class “vehicle”?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*
- **Which operator that can be overloaded is?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*
- **How many instances of an abstract can be created?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*
- **If same message is passed to objects of several different classes and all of those can respond in a different way, what is this feature called?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*
- **What is the process of defining two or more methods within the same class that have same name but different parameters declaration?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*
- **Overloaded functions are ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*

**Previous Written questions:**
- **Explain the concepts of Inheritance and Polymorphism in Java. Write a Java program to demonstrate method overriding.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*
- **What is runtime polymorphism and compile time polymorphism? Explain it's with example.** *[IFIC Bank Officer IT 2025 compact it 1448 (ET: IFIC)]*
- **What is polymorphism?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **b) What is polymorphism in the context of an object-oriented paradigm? Explain the method of overloading and method of overriding with suitable examples.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1344 (ET: N/A)]*
- **Explain the concept of polymorphism in Object-oriented Programming with example?** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1336 (ET: N/A)]*
- **What is Polymorphism? Discuss about different types of Polymorphism with example?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 296 (ET: BIBM)]*
- **(খ) Function Overloading উদাহরণসহ ব্যাখ্যা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 408 (ET: N/A)]*
- **(a) Define function overloading and function overriding with examples.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 492 (ET: N/A)]*
- **What is virtual function with example?** *[BITAC Assistant Programmer 27.10.2023 compact it 560 (ET: BUTEX)], [Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 506 (ET: N/A)]*
- **(গ) Overloading এবং overriding এর মধ্যে পার্থক্য কী?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 619 (ET: N/A)]*
- **What is Polymorphism? Java language এর আলোকে ব্যাখ্যা কর।** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*
- **(a) What is Polymorphism? Distinguish between compile time and runtime polymorphisms.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 694 (ET: N/A)]*
- **Write a Java code with a case where you have to mentioned functionalities with override method.** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 757 (ET: N/A)]*
- **(i) Object Oriented Programming এ Static binding and Dynamic binding কি? ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 789 (ET: N/A)]*
- **Explain method overloading and Method overriding with example.** *[RAKUB Programmer (PO) 12.10.2021 compact it 850-851 (ET: N/A)]*
- **(b) What is function overloading and operator overloading. Give example.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 892 (ET: N/A)]*
- **Object Oriented Programming এ Method Overloading and Method Overriding এর মধ্যে পার্থক্য কী?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1023 (ET: N/A)]*
- **Function overloading and Operator overloading বলতে কী বুঝেন? উদাহরণ দিন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1082 (ET: N/A)]*
- **(a) What is method overloading?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1139 (ET: N/A)]*
- **(b) Explain Polymorphism concept of OOP language.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1140 (ET: N/A)]*
- **Difference between method overloading and overriding in java.** *[Agrani Bank Ltd. Senior Officer (IT) 2017 compact it 1220 (ET: N/A)]*
- **What is polymorphism? What is the difference between method overriding and method overloading?** *[Bangladesh Bank Assistant Programmer 2016 compact it 1265 (ET: N/A)]*
- **Consider the following code:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 436 (ET: BIBM)]*
- **What is polymorphism? Differences in types of polymorphism. Define.** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 353-354]]*
- **What is polymorphism in the context of OOP? Explain with example.** *[Financial Reporting Council Bangladesh Assistant Programmer; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 400]]*
The compiler resolves overloading purely from what it sees in the source code; overriding is only resolved once the program is actually running and the real object is known.

### Advantages and disadvantages (GfG)

| Advantages | Disadvantages |
|---|---|
| Flexible, reusable code | Code can be harder to understand |
| Better readability (one name for related work) | Debugging run-time polymorphism is harder |
| Easy to add new classes without changing old code | Needs more classes and methods |
| Supports abstraction and loose coupling | Small run-time overhead for dynamic dispatch |

### Common exam traps & quick MCQ facts

- Polymorphism = "many forms"; Greek *poly* (many) + *morph* (form).
- Overloading = compile-time = static = early binding; overriding = runtime = dynamic = late binding.
- Return type alone **cannot** overload a method.
- Static methods are **hidden**, not overridden; `final` and `private` methods cannot be overridden.
- Parent reference → child object is the most common use of polymorphism.
- Operators that **cannot** be overloaded: `::`, `.`, `.*`, `?:`, `sizeof`, `typeid`.
- Must be member: `=`, `[]`, `()`, `->`. Prefer global/friend: `<<`, `>>`.
- Destructor of class `Vehicle` is **`~Vehicle()`** — no return type, no parameters, cannot be overloaded.
- An abstract class can have **0** instances (only references/pointers).
- Constructors cannot be virtual; destructors can.
- Overloaded functions = **functions with the same name but different parameter lists** (resolved at compile time).
- Java does **not** support user-defined operator overloading.

### How to answer the previous questions

- **Define polymorphism / explain with example:** "many forms"; give overloading (`add`) and overriding (`Animal`/`Dog`) examples; mention both types.
- **Types of polymorphism / compile-time vs runtime:** draw the tree diagram and copy the GfG comparison table.
- **Overloading vs overriding (difference):** use the 8-row comparison table + memory aid.
- **Java program demonstrating overriding:** use the `Parent`/`Subclass1`/`Subclass2` program with output.
- **Function overloading with example (C++ or Java):** `area()` or `Multiply()` example.
- **Operator overloading with example:** `Number operator+` example, plus the "cannot overload" list.
- **Virtual function with example:** Animal/Dog C++ code + vtable/vptr explanation + effect of removing `virtual`.
- **Static vs dynamic binding:** the binding section and `obj.s()` / `obj.d()` example.
- **MCQ "same message, different response" / "routine uses different types" / "more than one meaning":** polymorphism.
- **Operator MCQs:** use the can/cannot and member/global lists.
- **Destructor of Vehicle:** `~Vehicle()`.
- **Instances of abstract class:** zero.
- **Same name, different parameters in same class:** method overloading.
- **"Consider the following code" (overriding/hiding trace):** first classify each method with the overload/override/hide rules, then decide output by object type (override) or reference type (hide/static).

*Source (GfG): Overloading vs Overriding in Java, Polymorphism in Java, Can we Overload or Override static methods in java?, Method Hiding in Java — https://www.geeksforgeeks.org/java/difference-between-method-overloading-and-method-overriding-in-java/, https://www.geeksforgeeks.org/java/polymorphism-in-java/, https://www.geeksforgeeks.org/java/can-we-overload-or-override-static-methods-in-java/, https://www.geeksforgeeks.org/java/method-hiding-in-java/, https://www.geeksforgeeks.org/cpp/operator-overloading-cpp/, https://www.geeksforgeeks.org/cpp/virtual-function-cpp/. The m1–m4 classification table is my own working (not from GfG).*

**Previous MCQ questions:**
- **Which of the following operators should be preferred to overload as a global function rather than a member method?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*
- **Which of the following operators cannot be overloaded in C/C++ ?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*
- **A feature of Object oriented programming languages that allows a specific routine to use variables of different types at different times, is called OOP?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **A function having more than one distinct meaning is called ______ function** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*
- **The feature in object-oriented programming that allows the same operation to be carried out differently, depending on the object, is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)]*
- **The most common use of ________ in OOP occurs when a parent class reference is used to refer to a child class object.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 174 (ET: N/A)]*
- **Which of the following is the destructor of class Vehicle?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*
- **The operator that cannot be overloaded is ________.** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*
- **Which functions overloads the ">>" operator?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*
- **Which of the following operator functions cannot be global i.e. must be a member function?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*
- **Which of the following is the destructor for class “vehicle”?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*
- **Which operator that can be overloaded is?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*
- **How many instances of an abstract can be created?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*
- **If same message is passed to objects of several different classes and all of those can respond in a different way, what is this feature called?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*
- **What is the process of defining two or more methods within the same class that have same name but different parameters declaration?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*
- **Overloaded functions are ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 271 (ET: N/A)]*

**Previous Written questions:**
- **Explain the concepts of Inheritance and Polymorphism in Java. Write a Java program to demonstrate method overriding.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*
- **What is runtime polymorphism and compile time polymorphism? Explain it's with example.** *[IFIC Bank Officer IT 2025 compact it 1448 (ET: IFIC)]*
- **What is polymorphism?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **b) What is polymorphism in the context of an object-oriented paradigm? Explain the method of overloading and method of overriding with suitable examples.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1344 (ET: N/A)]*
- **Explain the concept of polymorphism in Object-oriented Programming with example?** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1336 (ET: N/A)]*
- **What is Polymorphism? Discuss about different types of Polymorphism with example?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 296 (ET: BIBM)]*
- **(খ) Function Overloading উদাহরণসহ ব্যাখ্যা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 408 (ET: N/A)]*
- **(a) Define function overloading and function overriding with examples.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 492 (ET: N/A)]*
- **What is virtual function with example?** *[BITAC Assistant Programmer 27.10.2023 compact it 560 (ET: BUTEX)], [Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 506 (ET: N/A)]*
- **(গ) Overloading এবং overriding এর মধ্যে পার্থক্য কী?** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 619 (ET: N/A)]*
- **What is Polymorphism? Java language এর আলোকে ব্যাখ্যা কর।** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*
- **(a) What is Polymorphism? Distinguish between compile time and runtime polymorphisms.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 694 (ET: N/A)]*
- **Write a Java code with a case where you have to mentioned functionalities with override method.** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 757 (ET: N/A)]*
- **(i) Object Oriented Programming এ Static binding and Dynamic binding কি? ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 789 (ET: N/A)]*
- **Explain method overloading and Method overriding with example.** *[RAKUB Programmer (PO) 12.10.2021 compact it 850-851 (ET: N/A)]*
- **(b) What is function overloading and operator overloading. Give example.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 892 (ET: N/A)]*
- **Object Oriented Programming এ Method Overloading and Method Overriding এর মধ্যে পার্থক্য কী?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1023 (ET: N/A)]*
- **Function overloading and Operator overloading বলতে কী বুঝেন? উদাহরণ দিন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1082 (ET: N/A)]*
- **(a) What is method overloading?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1139 (ET: N/A)]*
- **(b) Explain Polymorphism concept of OOP language.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1140 (ET: N/A)]*
- **Difference between method overloading and overriding in java.** *[Agrani Bank Ltd. Senior Officer (IT) 2017 compact it 1220 (ET: N/A)]*
- **What is polymorphism? What is the difference between method overriding and method overloading?** *[Bangladesh Bank Assistant Programmer 2016 compact it 1265 (ET: N/A)]*
- **Consider the following code:** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 436 (ET: BIBM)]*
- **What is polymorphism? Differences in types of polymorphism. Define.** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 353-354]]*
- **What is polymorphism in the context of OOP? Explain with example.** *[Financial Reporting Council Bangladesh Assistant Programmer; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 400]]*

---

## Inheritance (Types & Diamond Problem)

**Inheritance** lets a new class (the **subclass**/child) acquire the fields and methods of an existing class (the **superclass**/parent), expressing an **"is-a"** relationship and enabling code reuse.
```java
class Animal { void eat() { ... } }
class Dog extends Animal { void bark() { ... } }   // Dog IS-A Animal
```

- **Simple idea:** a child gets the properties of its parents and can add its own. A `Car` *is a* `Vehicle`, so it gets wheels and an engine "for free" and adds air-conditioning.
- **Why it exists:** write common code **once** in the parent; every child reuses it. Fix a bug in the parent and all children are fixed.

### Key terminology

| Term | Other names | Meaning |
|---|---|---|
| Superclass | Base class, parent class | Class whose members are inherited |
| Subclass | **Derived class, child class, extended class** | Class that inherits |
| `extends` (Java) | `:` (C++), `(Parent)` (Python) | Keyword/syntax for inheriting a class |
| `implements` (Java) | — | Inheriting an interface |
| `super` (Java) | `Base::` (C++), `super()` (Python) | Refers to the parent's members/constructor |

- A **derived class inherits attributes from a base class** (also called superclass/parent).
- Another name for **sub-class**: **derived class** (or child class).

### Syntax in three languages

```java
// Java
class Child extends Parent { }
```
```cpp
// C++
class Child : public Parent { };
```
```python
# Python
class Child(Parent):
    pass
```

### Types of inheritance

```
1. Single        : A -> B                        (2 classes)
2. Multilevel    : A -> B -> C                   (3 classes)
3. Hierarchical  : A -> B ,  A -> C               (3 classes, one parent)
4. Multiple      : two parents -> one child        (needs interfaces in Java)
5. Hybrid        : any combination of the above     (4+ classes)
```
- **Java and C# allow only single inheritance of classes** (`extends` accepts one class). Multiple inheritance is allowed only **of interfaces** (`implements` accepts many), which avoids the ambiguity below.
- When one class serves as the base for **many** derived classes, the situation is **hierarchical inheritance**.
- **Hybrid inheritance** combines two or more types; it needs at least **4 classes** in the classic diamond form (A, B, C, D) — there is no fixed upper limit; any number of classes (≥ 3 combining two kinds) can be used.

**Each type with a GfG example and output:**

**1. Single** — one child, one parent.
```java
class Vehicle { Vehicle() { System.out.println("This is a Vehicle"); } }
class Car extends Vehicle { Car() { System.out.println("This Vehicle is Car"); } }
// new Car();
// Output:
// This is a Vehicle
// This Vehicle is Car
```
- Notice: the **parent constructor runs first** (Java inserts `super()` automatically).

**2. Multilevel** — a chain: grandparent → parent → child.
```java
class Vehicle { Vehicle() { System.out.println("This is a Vehicle"); } }
class FourWheeler extends Vehicle { FourWheeler() { System.out.println("4 Wheeler Vehicles"); } }
class Car extends FourWheeler { Car() { System.out.println("This 4 Wheeler Vehicle is a Car"); } }
// new Car();  -> This is a Vehicle / 4 Wheeler Vehicles / This 4 Wheeler Vehicle is a Car
```

**3. Hierarchical** — one parent, many children.
```java
class Car extends Vehicle { ... }
class Bus extends Vehicle { ... }
// new Car(); new Bus();
// This is a Vehicle / This Vehicle is Car / This is a Vehicle / This Vehicle is Bus
```

**4. Multiple** — one child, many parents. Java: only through interfaces.
```java
interface LandVehicle  { default void landInfo()  { System.out.println("This is a LandVehicle"); } }
interface WaterVehicle { default void waterInfo() { System.out.println("This is a WaterVehicle"); } }
class AmphibiousVehicle implements LandVehicle, WaterVehicle { }
// obj.waterInfo(); obj.landInfo();  -> This is a WaterVehicle / This is a LandVehicle
```
C++ allows it directly: `class AmphibiousVehicle : public LandVehicle, public WaterVehicle { };`

**5. Hybrid** — mix, e.g. `Car` and `Bus` extend `Vehicle` (hierarchical) and `Bus` also implements `Fare` (multiple).

![Class Car extends class Vehicle and class Bus also extends Vehicle, while class Bus additionally implements the interface Fare](../images/inheritance-types-gfg.webp)

*Three relationships in one picture. **Car extends Vehicle** and **Bus extends Vehicle** — one parent with several children is **hierarchical inheritance**, and each child on its own is **single inheritance**. **Bus implements Fare** — an **interface**, which is a different relationship: `extends` inherits **implementation**, `implements` promises **behaviour**. Add `SportsCar extends Car` and you have **multilevel** (a chain of three), while a class inheriting from two parents at once would be **multiple inheritance**. The exam point: **Java does not allow multiple inheritance of classes**, precisely to avoid the **diamond problem** — if B and C both extend A and both override `show()`, then a class D extending both has **no way to decide which `show()` it inherits**. **C++ does allow it**, and solves the ambiguity with **virtual inheritance** or explicit scope resolution (`B::show()`). Java's answer is this picture: **one superclass, but as many interfaces as you like** — and since Java 8 interfaces may carry **default methods**, so if two interfaces supply the same default the class **must override it** to break the tie. Inheritance expresses an **is-a** relationship and exists for **code reuse**; the keyword **`super`** reaches the parent's constructor or an overridden method, and a **`final` class cannot be inherited from at all**. (Diagram: GeeksforGeeks, "Inheritance in Java".)*

**Language support table:**

| Type | Java (classes) | Java (interfaces) | C++ | Python | C# |
|---|---|---|---|---|---|
| Single | Yes | Yes | Yes | Yes | Yes |
| Multilevel | Yes | Yes | Yes | Yes | Yes |
| Hierarchical | Yes | Yes | Yes | Yes | Yes |
| Multiple | **No** | Yes | Yes | Yes | No (interfaces only) |
| Hybrid | Only with interfaces | Yes | Yes | Yes | Interfaces only |

- So the answer to "which language does not support all (four/five) types of inheritance" is usually **Java** (or C#) — no multiple inheritance of classes.

### The diamond problem

Arises in languages with multiple inheritance of *implementation*, when a class inherits from two classes that share a common base class.
```
        A
       / \
      B   C        B and C both inherit from A
       \ /
        D          D inherits from BOTH B and C -> gets TWO copies of A
```
```cpp
class A { public: void show() { ... } };
class B : public A { };
class C : public A { };
class D : public B, public C { };
D obj;  obj.show();   // ERROR: ambiguous - which copy of A?
```
- **C++ fix — virtual inheritance**: `class B : virtual public A { };` makes B and C **share one copy** of A, removing the ambiguity (at the cost of an extra pointer and a small speed penalty).
- **Java's fix**: no multiple inheritance of classes at all, so the diamond cannot arise with classes. Java 8+ default methods in interfaces reintroduced a *mild* version, resolved explicitly: `B.super.show();`.

**Fixed C++ version:**
```cpp
#include <iostream>
using namespace std;
class A { public: void show() { cout << "A::show" << endl; } };
class B : virtual public A { };
class C : virtual public A { };
class D : public B, public C { };
int main() {
    D obj;
    obj.show();          // Output: A::show   (only one shared A)
}
```
- Another C++ fix without virtual inheritance: qualify the path — `obj.B::show();`.

### Access and inheritance

```
private members    : NEVER accessible from a derived class
protected members   : accessible from a derived class, even in another
                       package (Java) or file (C++)
Default C++ inheritance level (no keyword) : PRIVATE
Default struct inheritance level : PUBLIC
```

**C++ modes of inheritance — what happens to base members (not from GfG):**

| Base member is → | `public` inheritance | `protected` inheritance | `private` inheritance |
|---|---|---|---|
| public | public | protected | private |
| protected | protected | protected | private |
| private | not accessible | not accessible | not accessible |

- `class D : B {}` → private inheritance (default for `class`); `struct D : B {}` → public inheritance.

### Calling the parent's version (super / scope resolution)

- **Java:** `super.method()` calls the overridden method of the parent; `super(args)` calls the parent constructor (must be the first statement).
```java
class Animal { void sound() { System.out.println("Animal makes a sound"); } }
class Dog extends Animal {
    void sound() {
        super.sound();                     // parent version first
        System.out.println("Dog barks");
    }
}
// new Dog().sound();  -> Animal makes a sound / Dog barks
```
- **C++:** use the **scope resolution operator**: `Base::show();` inside the derived class, or `obj.Base::show();` outside.

**What a subclass can do (GfG):** use inherited fields/methods directly, declare new fields and methods, override instance methods, hide static methods, and call the superclass constructor with `super`.

### Worked written example — Account hierarchy (C++)

```cpp
#include <iostream>
using namespace std;
class Account {
protected:
    int accNo; double balance;
public:
    Account(int n, double b) : accNo(n), balance(b) {}
    void deposit(double a) { balance += a; }
    virtual void withdraw(double a) { if (a <= balance) balance -= a; }
    void show() { cout << accNo << " : " << balance << endl; }
};
class SavingsAccount : public Account {
    double rate;
public:
    SavingsAccount(int n, double b, double r) : Account(n, b), rate(r) {}
    void addInterest() { balance += balance * rate / 100; }
};
class CurrentAccount : public Account {
    double overdraft;
public:
    CurrentAccount(int n, double b, double od) : Account(n, b), overdraft(od) {}
    void withdraw(double a) override { if (a <= balance + overdraft) balance -= a; }
};
int main() {
    SavingsAccount s(101, 1000, 5);  s.addInterest();  s.show();   // 101 : 1050
    CurrentAccount c(201, 500, 1000); c.withdraw(1200); c.show();  // 201 : -700
}
```
- `Account` is the base; `SavingsAccount` and `CurrentAccount` show **hierarchical** inheritance; `protected` lets children use `balance`.

### Worked written example — Shape and Rectangle (C++)

```cpp
class Shape {
protected:
    double width, height;
public:
    void setValues(double w, double h) { width = w; height = h; }
};
class Rectangle : public Shape {
public:
    double area() { return width * height; }
};
int main() {
    Rectangle r;
    r.setValues(5, 4);
    cout << "Area: " << r.area();   // Area: 20
}
```

### Advantages and limitations (GfG)

| Advantages | Limitations |
|---|---|
| Code reusability — less duplication | Deep hierarchies are hard to read and maintain |
| Natural class hierarchy (real-world modelling) | **Tight coupling** — parent changes can break children |
| Supports abstraction (abstract base classes) | Multiple inheritance causes ambiguity (diamond) |
| Enables runtime polymorphism (overriding) | Slight overhead from virtual functions |
| Easier maintenance and extension | Misuse where "has-a" fits better (prefer composition) |

### Common exam traps & quick MCQ facts

- Subclass = derived class = child class; superclass = base class = parent class.
- Java keyword to inherit a class: **`extends`**; interface: **`implements`**.
- One base, many derived = **hierarchical**; chain = **multilevel**; many bases = **multiple**.
- Java/C# do **not** support multiple inheritance of classes → use interfaces.
- **Private** members are never accessible in a derived class (they exist in the object but are hidden).
- Default C++ inheritance for `class` is **private**; for `struct` it is **public**.
- Access an overridden base method: Java `super.method()`, C++ `Base::method()`.
- Constructors are **not inherited**; the parent constructor runs **first**, destructors run in reverse order (child first).
- Diamond problem fix in C++: **virtual base class** (`virtual public A`).
- `instanceof` checks an is-a relationship: `m instanceof SolarSystem` → `true` if Mars extends SolarSystem.

### How to answer the previous questions

- **What is inheritance with example (NTRCA, FRCB):** definition + is-a + Vehicle/Car code with output + list of types.
- **Explain types of inheritance (Sonali/Janata, BB):** the 5-type ASCII list + one code each + language support table + "main advantage is reuse".
- **Diamond problem in C++:** draw the diamond, show ambiguous code, then the `virtual public` fix with output.
- **How many classes in hybrid inheritance:** a combination of ≥ 2 types; classic diamond uses 4 classes (no fixed maximum).
- **Account/Savings/Current hierarchy program:** use the C++ Account example.
- **Shape → Rectangle code:** use the Shape example.
- **Other name of subclass:** derived class / child class.
- **MCQs:** hierarchical (one base, many derived); Java (not all types); private members; private (default C++ level); base class; `super` / scope resolution `::`.

*Source (GfG): Diamond Problem in Java, Why Java doesn't support Multiple Inheritance? — https://www.geeksforgeeks.org/java/diamond-problem-in-java/, https://www.geeksforgeeks.org/java/why-java-doesnt-support-multiple-inheritance/, https://www.geeksforgeeks.org/java/inheritance-in-java/, https://www.geeksforgeeks.org/cpp/inheritance-in-c/, https://www.geeksforgeeks.org/cpp/access-modifiers-in-c/*

**Previous MCQ questions:**
- **When a class serves as base class for many derived classes, the situation is called-** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*
- **Which language is not support OOP four Inheritance feature?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*
- **Which type of members can't accessed in derived classes of a base class?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **What is default level of inheritance has to be specified in C++?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*
- **A derived class inherits attributes from a-** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*
- **How to access the overridden method of base class from the derived class?** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*

**Previous Written questions:**
- **(b) What is the diamond problem of multiple inheritance in C++?** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 compact it 487 (ET: N/A)]*
- **How many classes can be used in Hybrid Inheritance?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **(গ) Inheritance কী? উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 602 (ET: N/A)]*
- **Write a C/C++ Program that has a Class Account, Subclass Savings Account, Current Account etc with related hierarchy way.** *[6 Banks & Financial Institutions Assistant Programmer 2021 compact it 834 (ET: N/A)]*
- **OOP problem (Inheritance related) [হুবহু প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 857 (ET: N/A)]*
- **১. সাব-ক্লাস এর অপর নাম কি?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 941 (ET: N/A)]*
- **Inheritance is one of important issues for any object oriented programming language. The main advantage of Inheritance is the ability to reuse the code. Explain in brief different types of Inheritance.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 981 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **Consider a base class Shape and its derived class Rectangle. Design a code inheritance code using C++.** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1193 (ET: N/A)]*
- **Write down the concept about inheritance with example.** *[Financial Reporting Council Bangladesh Post: Junior IT Manager; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 403]]*

---

## Encapsulation & Access Modifiers

**Encapsulation** bundles an object's data (fields) and the methods that operate on it into a single unit — a class — and restricts direct access to that data, exposing only a controlled public interface.

- **Simple idea:** a medicine **capsule** keeps the powder inside; you swallow the capsule, you don't touch the powder. A class keeps its data inside; you use its methods, you don't touch the data directly.
- **Why it exists:** if anybody can change `balance` directly, a bug anywhere can set it to −50,000. Encapsulation forces every change through one checked door.
- **Exam phrasing:** "binding data and methods to work as a unit" = **encapsulation**; "hiding internal implementation details" = **encapsulation / data hiding** (often also called **abstraction** when the question says "hiding *how* something is implemented" — see the trap below).

### How encapsulation is achieved (GfG rules)

1. Declare the data members **`private`** (hide them).
2. Provide **public getter and setter** methods for controlled read/write.
3. Put **validation** inside the setters.
4. Keep the internal implementation hidden from outside code.

### The four access modifiers (Java)

```
private              : accessible ONLY inside the SAME class
default (no keyword)  : accessible within the same PACKAGE only
protected            : accessible in the same package, AND by subclasses
                        even in a different package
public               : accessible from ANYWHERE
```

| Modifier | Same class | Same package | Subclass (other package) | Everywhere |
|---|---|---|---|---|
| private | Yes | No | No | No |
| default | Yes | Yes | No | No |
| protected | Yes | Yes | Yes | No |
| public | Yes | Yes | Yes | Yes |

- Order from most to least restrictive: **private → default → protected → public**.
- A **top-level class** can only be `public` or default — it can never be `private` or `protected` (GfG: "private" means visible only within an enclosing class).
- Best practice (GfG): data `private`; package helpers default; inheritance hooks `protected`; APIs `public`.

**Y/N grid for "which specifier works in which mode" (PetroBangla style):**

| Accessed from | public | protected | private |
|---|---|---|---|
| Same class | Y | Y | Y |
| Same package, non-subclass | Y | Y | N |
| Subclass, same package | Y | Y | N |
| Subclass, other package | Y | Y | N |
| Non-subclass, other package | Y | N | N |

### Access specifiers in C++

C++ has **three** access specifiers: **`public`, `private`, `protected`** (no "default/package" level).

| Specifier | Inside class | Derived class | Outside (via object) |
|---|---|---|---|
| public | Yes | Yes | Yes |
| protected | Yes | Yes | No |
| private | Yes | No | No |

- **Default access in a C++ `class` is `private`**; in a `struct` it is `public` (GfG).
- `friend` functions/classes can still reach private members (a controlled exception).

```cpp
#include <iostream>
using namespace std;
class Employee {
private:
    double salary;            // only Employee can use
protected:
    int empID;                // Employee + derived classes
public:
    string name;              // anyone
    Employee(string n, double s, int id) { name = n; salary = s; empID = id; }
};
class Manager : public Employee {
public:
    Manager(string n, double s, int id) : Employee(n, s, id) {}
    void showDetails() {
        cout << "Manager Name: " << name << endl;   // public  -> OK
        cout << "Manager ID: " << empID << endl;    // protected -> OK
        // cout << salary;  // ERROR: private member of Employee
    }
};
int main() {
    Manager m("Rohit", 70000, 102);
    m.showDetails();
    // cout << m.empID;     // ERROR: protected, not accessible outside
}
```
Output:
```
Manager Name: Rohit
Manager ID: 102
```
- So the members of a base class that a derived class **cannot** access are its **private** members.

### How encapsulation is actually done

```java
class Account {
    private double balance;                       // HIDDEN from outside

    public void deposit(double amt) {              // controlled, VALIDATING
        if (amt > 0) balance += amt;                // entry point
    }
    public double getBalance() { return balance; }  // read-only view, if
                                                     // no setter is given
}
```
- `acc.balance = -50000;` is **illegal** from outside the class — the only way in is through methods that check the input first.

**GfG getter/setter example:**
```java
class Programmer {
    private String name;
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }   // 'this' = current object's field
}
public class Geeks {
    public static void main(String[] args) {
        Programmer p = new Programmer();
        p.setName("Geek");
        System.out.println("Name=> " + p.getName());   // Name=> Geek
    }
}
```

**Read-only and write-only classes:**
- Only getters, no setters → **read-only** class (e.g. `getBalance()` only).
- Only setters, no getters → **write-only** class.

### Full written program — Bank Account (Java)

```java
class BankAccount {
    private String accountNo;
    private String holder;
    private double balance;

    public BankAccount(String accNo, String holder, double opening) {
        this.accountNo = accNo;
        this.holder = holder;
        this.balance = opening > 0 ? opening : 0;
    }
    public void deposit(double amt) {
        if (amt <= 0) { System.out.println("Invalid amount"); return; }
        balance += amt;
    }
    public void withdraw(double amt) {
        if (amt <= 0 || amt > balance) { System.out.println("Insufficient balance"); return; }
        balance -= amt;
    }
    public double getBalance() { return balance; }
    public void display() {
        System.out.println(accountNo + " | " + holder + " | " + balance);
    }
}
public class Bank {
    public static void main(String[] args) {
        BankAccount a = new BankAccount("1001", "Karim", 5000);
        a.deposit(2000);
        a.withdraw(10000);          // Insufficient balance
        a.withdraw(1500);
        a.display();                // 1001 | Karim | 5500.0
    }
}
```
Line by line: fields are private → only methods touch them; the constructor sets the opening values; `deposit`/`withdraw` validate; `display` prints. 5000 + 2000 − 1500 = **5500**.

### Advantages

```
Data security           : an invalid state (e.g. negative balance) cannot be
                          set from outside the class
Validation in one place  : every deposit passes through the same check
Reduced coupling          : the internal storage can change later (e.g. move
                          to a database) without breaking any caller, since
                          other code depends only on the class's INTERFACE
Easier debugging          : if balance is wrong, only Account's own methods
                          could be the cause, so the search is small
```
**Limitations (GfG):** more code (many getters/setters); extra complexity for tiny classes; needs careful design of what to expose; too many getters/setters can leak internal state anyway.

### Encapsulation vs Abstraction — a common exam confusion

```
Encapsulation : HOW it is hidden - the mechanism (private fields + public
                methods) that bundles data with its behaviour
Abstraction    : WHAT is hidden - the design idea of showing only essential
                features to the user
```
Encapsulation is the implementation tool; abstraction is achieved *through* encapsulation (and through abstract classes/interfaces).

| Point | Abstraction | Encapsulation |
|---|---|---|
| Solves problem at | Design level | Implementation level |
| Hides | Unnecessary details / complexity | Data (state) |
| Achieved by | Abstract class, interface | `private` + getters/setters, access modifiers |
| Focus | What the object does | How the data is protected |
| Example | `Shape.area()` declared, body hidden | `private double balance` |

### Data hiding vs encapsulation (GfG)

| Aspect | Data hiding | Encapsulation |
|---|---|---|
| Meaning | Restrict direct access to internal data | Bundle data + methods into a class |
| Focus | Controlling access | Organising data and behaviour together |
| Achieved by | `private` | Classes, access control, methods |
| Scope | Narrower | Broader (includes data hiding) |
| Example | `private int balance;` | `class Account { private int balance; void deposit(){} }` |

### A frequent trap: what breaks encapsulation

```
A GLOBAL variable breaks encapsulation completely - it is reachable from
ANYWHERE in the program, with no controlling class and no validation at all.
```
- Other things that do **not** achieve encapsulation: making fields `public`, using global/static public variables, exposing a mutable internal array by returning it directly.

![Encapsulation drawn as a single capsule containing two halves labelled Methods and Data, with the whole capsule labelled Class](../images/encapsulation-gfg.webp)

***Encapsulation is wrapping the data and the methods that operate on it into one unit — the class** — and then **controlling access to that data**. The practical recipe is always the same: **make the fields `private`** so no outside code can touch them, and **expose `public` getters and setters**. The payoff is in the setter: `setAge(int a)` can **reject a negative age**, where a public field could be assigned anything at all — so encapsulation is what makes an object able to **protect its own invariants**. It also means you can **change the internal representation later without breaking any caller**, because they only ever went through the methods. Two distinctions that are examined. **Encapsulation vs abstraction:** encapsulation **hides the data** (an implementation concern, done with access modifiers), abstraction **hides the complexity and shows only the essential interface** (a design concern, done with abstract classes and interfaces) — encapsulation is *how*, abstraction is *what*. And **encapsulation vs data hiding:** data hiding is the *result*, encapsulation is the *bundling* that achieves it. The four access modifiers, narrowest to widest: **`private` (same class only) → default/package-private (same package) → `protected` (same package **plus** subclasses anywhere) → `public` (everywhere)**. (Diagram: GeeksforGeeks, "Encapsulation in Java".)*
The private field is walled off; the public method is the only door in, and that door can check every value before letting it through.

### Common exam traps & quick MCQ facts

- Binding data + methods as one unit = **encapsulation**.
- Encapsulation ensures **data hiding / security**.
- "Hiding the details of **how** something is implemented" (C++ MCQ) = **abstraction** in many books (some keys say **encapsulation/information hiding**) — pick "data abstraction" if present, else encapsulation.
- Variable that violates encapsulation = **global variable** (also public field).
- Java has **4** access levels (3 keywords + default); C++ has **3** specifiers.
- Default in Java = package-private; default in C++ class = private, struct = public.
- Private members of a base class are **not accessible** in derived classes.
- `protected` = same package + subclasses (Java); class + derived classes (C++).
- Top-level Java class cannot be `private`/`protected`.

### How to answer the previous questions

- **Bank Account program (encapsulation):** use the `BankAccount` program — private fields, constructor, validated deposit/withdraw, getter, display.
- **Y/N table for public/private/protected (PetroBangla):** copy the Y/N grid.
- **Types of access specifiers (DESCO, BPSC C++):** Java 4-row table or C++ 3-row table + Employee/Manager example.
- **How many specifiers in C++:** three — public, private, protected.
- **Variable violating encapsulation:** global variable.
- **Base members not accessible in derived class:** private.
- **Abstraction vs encapsulation (Competition Commission):** both comparison tables.
- **MCQ "does NOT achieve encapsulation":** public fields / global variables (not private + getter/setter).
- **MCQ "technique for hiding internal implementation":** encapsulation (data hiding); **"binding data and methods":** encapsulation.

*Source (GfG): Encapsulation in Java, Access Modifiers in Java — https://www.geeksforgeeks.org/java/encapsulation-in-java/, https://www.geeksforgeeks.org/java/access-modifiers-java/, https://www.geeksforgeeks.org/cpp/access-modifiers-in-c/*

**Previous MCQ questions:**
- **Which of the following does NOT achieve encapsulation?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*
- **Which variable violates the principle of ecvapsulation?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **Which of the following is a technique for hiding the internal implementation details of an object?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*
- **What is the characteristic of OOP programming that allows binding data and methods to work as a unit?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*
- **Encapsulation এর মাধ্যমে object oriented programming এর কোন বৈশিষ্ট্যটি নিশ্চিত হয়?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*
- **In C++, the idea to hiding the details of how something is implemented is known as** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*
- **In C++, the idea to hiding the details of how something is implemented is known as-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*

**Previous Written questions:**
- **Write a program using any object-oriented language (e.g., C++ / Java / Python) to represent a Bank Account. Your program should include:**
- **You have three access specifiers in java object oriented language. You have to find which access specifiers are worked with Public, Private and Protected Mode. If yes you have to right Y and if No you have to write N.** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1456 (ET: BUET)]*
- **Explain the various types of access specifiers.** *[DESCO Assistant Engineer 20.05.2023 compact it 579 (ET: DESCO)]*
- **Which type of variable violates encapsulation rules?** *[BCC Assistant Programmer 11.11.2023 compact it 544 (ET: N/A)], [BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **Which members of base class cannot access to derived class?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **What are the various Access Specification in C++? Explain their purpose with are example.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 673 (ET: N/A)]*
- **How many specifiers are used in C++ programing?** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*
- **Briefly Describe Abstraction, Encapsulation.** *[Bangladesh Competition Commission Programmer 2019 compact it 1059-1060 (ET: DU)]*

---

## Constructors & Destructors

A **constructor** is a special member function, automatically called the moment an object is created, used to initialise that object's fields. Its name is always the same as the class name, and it has **no return type at all**, not even `void`.
```java
class Student {
    String name;  int roll;
    Student(String name, int roll) {           // constructor
        this.name = name; this.roll = roll;
    }
}
Student s = new Student("Rahim", 5);            // constructor runs automatically
```

- **Simple idea:** when a new phone is switched on for the first time, a "setup wizard" runs automatically — language, time, Wi-Fi. A constructor is the object's setup wizard. A **destructor** is the "factory reset / shutdown" step that cleans up when the object dies.
- **Why it exists:** without a constructor, every object would start with garbage or default values, and the programmer could forget to initialise it. The constructor guarantees a valid starting state.
- **MCQ answer:** a constructor is a special type of **member function (method)**; the part of a class invoked when an object is initialised is the **constructor**.

### Properties (characteristics) of a constructor

1. Same name as the class.
2. **No return type**, not even `void` (if you add `void`, it becomes an ordinary method).
3. Called **automatically** when the object is created (`new` in Java).
4. Can take parameters and can be **overloaded**.
5. **Not inherited**; a child calls the parent's constructor with `super(...)` (Java) or the initialiser list (C++).
6. Cannot be `static`, `final`, `abstract` (Java) or `virtual` (C++).
7. Can be `private` — used in the Singleton pattern and utility classes.
8. If you write **no** constructor, the compiler supplies a **default** one; once you write any constructor, the default is **not** supplied anymore.

### Constructor rules and types

```
Default constructor    : provided by the compiler if none is written, sets
                          fields to their default values (0, null, false)
Parameterised           : takes arguments, to initialise with real values
Copy constructor (C++)  : builds a new object as a copy of an existing one;
                          the parameter MUST be passed BY REFERENCE (passing
                          by value would itself trigger another copy-
                          constructor call — infinite recursion)
Constructor overloading  : several constructors, different parameter lists,
                          same rules as ordinary method overloading
Never inherited          : a subclass does not inherit its parent's
                          constructor, though it can CALL it with super(...)
Cannot be final, static, or abstract; cannot be virtual (C++)
```

**Four types in Java (GfG):**

| Type | What it does | Example output (GfG) |
|---|---|---|
| Default (no-arg) | Gives default values | `null` / `0` |
| Parameterised | Initialises with given values | `GeekName: Sweta and GeekId: 68` |
| Copy | Takes another object, copies its data (Java has no built-in one — you write it) | same values in the second object |
| Private | Cannot be called from outside; used for Singleton/utility classes | `Hello from GFG class!` |

**Constructor overloading example (Java):**
```java
class Geek {
    Geek(String name)             { System.out.println("One arg - String: " + name); }
    Geek(String name, int age)    { System.out.println("Two args: " + name + " " + age); }
    Geek(long id)                 { System.out.println("One arg - Long: " + id); }
}
public class Main {
    public static void main(String[] args) {
        new Geek("Sweta");        // One arg - String: Sweta
        new Geek("Amiya", 28);    // Two args: Amiya 28
        new Geek(325614567L);     // One arg - Long: 325614567
    }
}
```
- Overloaded constructors differ only by **parameter list**. Constructors have **no return type**, so "different return types" can never be the basis of constructor overloading.
- Resolved at **compile time** (static polymorphism).

**Constructor chaining:** calling one constructor from another — `this(...)` for the same class, `super(...)` for the parent; it must be the **first statement**.
```java
class Box {
    int w, h;
    Box()             { this(1, 1); }        // calls Box(int,int)
    Box(int w, int h) { this.w = w; this.h = h; }
}
```

### Copy constructor (C++)

A copy constructor creates a new object as a copy of an existing object of the same class.

Syntax: `ClassName(const ClassName& obj) { ... }`

**When it is called (GfG):**
1. `MyClass obj2 = obj1;` (initialisation from another object)
2. Object passed **by value** to a function
3. Object returned **by value** from a function
4. Compiler creates a temporary object

**Why the object is passed by reference:** if it were passed by value, making that value-copy would itself call the copy constructor, which would again need a copy… → **infinite recursion**. `const` stops the source being changed.

**Shallow vs deep copy:**

| Shallow copy (default copy constructor) | Deep copy (user-defined) |
|---|---|
| Member-wise copy; copies **pointer addresses** | Allocates **new memory** and copies the data |
| Two objects share the same memory | Each object owns its memory |
| Risk: dangling pointer, double `delete` | Safe |
| Fine for primitive-only classes | Needed for classes with `new`/files/sockets |

```cpp
#include <iostream>
#include <cstring>
using namespace std;
class String {
    char *s; int size;
public:
    String(const char *str) { size = strlen(str); s = new char[size + 1]; strcpy(s, str); }
    String(const String &old) {                 // deep-copy constructor
        size = old.size; s = new char[size + 1]; strcpy(s, old.s);
    }
    ~String() { delete[] s; }
    void change(const char *str) { delete[] s; size = strlen(str); s = new char[size + 1]; strcpy(s, str); }
    void print() { cout << s << endl; }
};
int main() {
    String str1("GeeksQuiz");
    String str2 = str1;            // copy constructor called
    str1.print(); str2.print();
    str2.change("GeeksforGeeks");
    str1.print(); str2.print();
}
```
Output:
```
GeeksQuiz
GeeksQuiz
GeeksQuiz
GeeksforGeeks
```
- Changing `str2` did not change `str1` because of the deep copy.

### A destructor

A special function automatically called when an object is **destroyed** (goes out of scope, or is `delete`d), used to release resources it was holding.
```cpp
class Student {
public:
    Student()  { cout << "Constructor called"; }
    ~Student() { cout << "Destructor called"; }    // ~ + class name
};
```
- **Java has no explicit destructor** at all — the garbage collector reclaims memory automatically. The old `finalize()` method is deprecated; modern Java uses `try-with-resources` and `AutoCloseable` for cleanup instead.
- In C++, if several objects are destroyed together, destructors run in the **reverse** order of their construction.
- The destructor is declared with the **tilde operator `~`**.

**Destructor rules (GfG):**
- No parameters, no return value.
- Only **one** destructor per class — **cannot be overloaded**.
- Cannot be `static` or `const`.
- Can be **virtual** (recommended in a base class, so deleting a derived object through a base pointer also runs the derived destructor) (not from GfG).
- Can be called explicitly as `obj.~ClassName()` (rarely needed).

**When a destructor is called (GfG):** when a function ends, when the program ends, when a block with local objects ends, and when `delete` is used.

**Order of destruction — worked example (GfG):**
```cpp
int Count = 0;
class Test {
public:
    Test()  { Count++; cout << "No. of Object created: " << Count << endl; }
    ~Test() { cout << "No. of Object destroyed: " << Count << endl; Count--; }
};
int main() { Test t, t1, t2, t3; return 0; }
```
Output:
```
No. of Object created: 1
No. of Object created: 2
No. of Object created: 3
No. of Object created: 4
No. of Object destroyed: 4
No. of Object destroyed: 3
No. of Object destroyed: 2
No. of Object destroyed: 1
```

**Destructor that frees memory (GfG):**
```cpp
class MyClass {
    int* data;
public:
    MyClass(int v) { data = new int; *data = v; cout << *data << endl; }
    ~MyClass()     { delete data; cout << "Destructor: Memory deallocated"; }
};
// MyClass obj1(10);  -> prints 10, then at end: Destructor: Memory deallocated
```

**Order with inheritance:** constructors run **parent → child**; destructors run **child → parent**.

### Why constructors and destructors are used

| Constructor is used to… | Destructor is used to… |
|---|---|
| Initialise fields to valid values | Free dynamic memory (`delete`) |
| Allocate memory / open files / connect to DB | Close files and network/DB connections |
| Enforce required data (e.g. account must have a number) | Release locks and other resources |
| Count objects (static counter++) | Update counters (counter--) |

### Constructor vs Destructor

| Point | Constructor | Destructor |
|---|---|---|
| Called when | Object is created | Object is destroyed |
| Name | Same as class | `~` + same as class |
| Can be overloaded | Yes | `No` — only one per class |
| Parameters | Can take any | Takes `none` |
| Return type | None | None |
| In Java | Yes | `Not applicable` (GC handles it) |

### Constructor vs ordinary method

| Constructor | Method |
|---|---|
| Name = class name | Any name |
| No return type | Must have a return type (or `void`) |
| Called automatically by `new` | Called explicitly |
| Not inherited | Inherited |
| Compiler supplies a default | No default supplied |

![Constructors in Java divided into default constructor, parameterized constructor, private constructor and copy constructor](../images/constructor-gfg.webp)

*A **constructor** is the method that runs **automatically when an object is created**, to put it into a valid initial state. Its rules are rigid and heavily examined: it has **the same name as the class**, it has **no return type at all — not even `void`** (write one and it silently becomes an ordinary method), it **cannot be `static`, `final` or `abstract`**, and it is **not inherited**. The four kinds shown: **default** — supplied by the compiler **only if you write no constructor at all**, and it zero-initialises every field; **parameterized** — takes arguments so each object starts with different values; **private** — blocks outside instantiation, which is how the **Singleton** pattern forces everyone through `getInstance()`; **copy** — builds a new object from an existing one (in Java usually written by hand, as C++ supplies one automatically). **Constructor overloading** is just method overloading applied here, and **`this()`** calls another constructor of the same class while **`super()`** calls the parent's — **either must be the first statement**, and if you write neither, the compiler inserts `super()` for you, so **the parent is always constructed before the child**. On the other end, **Java has no destructors**: the **garbage collector** reclaims unreachable objects automatically, `finalize()` is deprecated and unreliable, and resources should be released with **try-with-resources**. **C++ does have destructors** — `~ClassName()`, called automatically when the object goes out of scope, and essential there because memory is freed by hand. (Diagram: GeeksforGeeks, "Constructors in Java".)*
The constructor is the object's "setup" step and the destructor is its "cleanup" step — C++ gives the programmer both; Java automates the cleanup half through garbage collection.

### Common exam traps & quick MCQ facts

- Constructor = special **member function**; same name as class; **no return type**.
- Constructor is invoked when an object is **created/initialised** (by `new`).
- Destructor operator in C++ = **`~` (tilde)**.
- Object passed to a copy constructor is passed **by reference** (`const ClassName&`).
- Constructor overloading uses different **parameters**, never different return types.
- Constructors cannot be virtual; destructors can.
- A class can have many constructors but only **one** destructor.
- Java: no destructor; GC + `try-with-resources`; `finalize()` deprecated.
- Default constructor disappears once you define any constructor yourself.
- Destruction order = reverse of construction.

### How to answer the previous questions

- **What is a constructor / properties (WZPGCL, CAAB, WZPDCL):** definition + the 8-point property list + Student example.
- **When is the constructor invoked:** automatically at object creation (`new`), before the object can be used.
- **Why constructors and destructors are used + example (BPSC):** "Why" table + Test (constructor/destructor) C++ example.
- **Constructor vs destructor with example (Palli Sanchay):** comparison table + count-of-objects example with output.
- **Copy constructor + static/dynamic binding:** copy constructor syntax + String deep-copy example; binding: static = compile time (overloading), dynamic = run time (virtual/overriding).
- **MCQs:** true statement → "no return type, same name as class"; special type of member function; constructor; `~`; by reference; no (return type is not part of overloading).

*Source (GfG): Difference Between Constructor and Destructor in C++, Destructors in C++ — https://www.geeksforgeeks.org/cpp/difference-between-constructor-and-destructor-in-c/, https://www.geeksforgeeks.org/cpp/destructors-c/, https://www.geeksforgeeks.org/java/constructors-in-java/, https://www.geeksforgeeks.org/cpp/copy-constructor-in-cpp/*

**Previous MCQ questions:**
- **Which of the following is true regarding a constructor in Object Oriented Programming?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*
- **A constructor is a special type of-** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*
- **Which part of a class is invoked when an object is initialized in java?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*
- **Which operator is used to declare the destructor in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*
- **Object being passed to a copy constructor-** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*
- **Does constructor overloading include different return types for constructors to be overloaded?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*

**Previous Written questions:**
- **What is constructor function? Write the properties of it.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 505 (ET: N/A)]*
- **Define copy constructor. What Static binding and Dynamic binding?** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 compact it 507 (ET: N/A)]*
- **What is the constructor invoked in OOP?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 677 (ET: N/A)]*
- **What is constructor?** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*
- **(b) Why are constructor and destructor functions used in object oriented programming? Give examples of each function in C++ or java language.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 804 (ET: N/A)]*
- **What is Constructor function? Write an example of Constructor function?** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1150 (ET: KUET)]*
- **Differentiate constructor and destructor with example.** *[Palli Sanchay Bank Assistant Programmer 2018 compact it 1167-1168 (ET: N/A)]*
- **What is main difference Destructor and constructor with example?** *[Palli Sanchay Bank Programmer 2018 compact it 1171 (ET: N/A)]*
