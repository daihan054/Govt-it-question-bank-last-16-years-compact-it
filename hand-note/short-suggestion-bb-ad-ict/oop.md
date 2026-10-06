# OOP — Short Suggestion (Bangladesh Bank AD)

Extracted from `hand-note/oop.md` — only the topics from Sir's short suggestion list. Counts are written as **(MCQ count, Written count)**.

## Topics

1. OOP Fundamentals & Four Pillars (11, 22)

---

## OOP Fundamentals & Four Pillars (11, 22)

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

```mermaid
flowchart TD
    OOP["Object-Oriented Programming"] --> E["Encapsulation"]
    OOP --> A["Abstraction"]
    OOP --> I["Inheritance"]
    OOP --> P["Polymorphism"]
    E --> E1["Data hiding: private + getters/setters"]
    A --> A1["Abstract class, interface"]
    I --> I1["extends, is-a, reuse"]
    P --> P1["Overloading, overriding"]
```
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
