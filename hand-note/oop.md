# OOP — Hand Note

Source: `all-previous-year-answer/written-answers/oop.md` and `all-previous-year-answer/mcq-answers/oop.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Java Programming Language (Syntax, Platform & Output Tracing) (48, 28)](#java-programming-language-syntax-platform--output-tracing-48-28)
2. [Polymorphism (Method Overloading & Overriding) (16, 25)](#polymorphism-method-overloading--overriding-16-25)
3. [OOP Fundamentals & Four Pillars (11, 22)](#oop-fundamentals--four-pillars-11-22)
4. [Inheritance (Types & Diamond Problem) (6, 9)](#inheritance-types--diamond-problem-6-9)
5. [Encapsulation & Access Modifiers (7, 8)](#encapsulation--access-modifiers-7-8)
6. [Class Design & Object-Oriented Modeling (0, 15)](#class-design--object-oriented-modeling-0-15)
7. [Constructors & Destructors (6, 8)](#constructors--destructors-6-8)
8. [Exception Handling (6, 4)](#exception-handling-6-4)
9. [Friend Functions (C++) (0, 4)](#friend-functions-c-0-4)
10. [Interfaces & Abstract Classes (0, 2)](#interfaces--abstract-classes-0-2)

# TOPIC which may come in future exam

1. [Composition vs Inheritance (Has-A vs Is-A)](#composition-vs-inheritance-has-a-vs-is-a-0-0)
2. [Design Patterns (Singleton, Factory, Observer)](#design-patterns-singleton-factory-observer-0-0)
3. [SOLID Principles](#solid-principles-0-0)
4. [Generics in Java](#generics-in-java-0-0)
5. [Java Collections Framework](#java-collections-framework-0-0)
6. [Multithreading & Concurrency in Java](#multithreading--concurrency-in-java-0-0)
7. [Lambda Expressions & Functional Interfaces](#lambda-expressions--functional-interfaces-0-0)
8. [Static vs Instance Members](#static-vs-instance-members-0-0)
9. [Operator Overloading in C++](#operator-overloading-in-c-0-0)
10. [UML Class Diagrams & OOAD](#uml-class-diagrams--ooad-0-0)
11. [Python OOP Basics](#python-oop-basics-0-0)

---

## Java Programming Language (Syntax, Platform & Output Tracing) (48, 28)

**Java** is a general-purpose, object-oriented, platform-independent language. Programs are compiled once by `javac` into **bytecode**, and any machine with a JVM can run that same bytecode — "write once, run anywhere."

### JDK, JRE and JVM

```
JDK (Java Development Kit) : the full toolkit for DEVELOPERS — compiler
                              (javac), debugger, and everything in the JRE
JRE (Java Runtime Env.)    : what END USERS need to RUN a Java program —
                              libraries + the JVM, but no compiler
JVM (Java Virtual Machine)  : the engine that actually EXECUTES bytecode,
                              making the program platform-independent
```
```
JDK  ⊃  JRE  ⊃  JVM
(each one contains the next)
```
- Why Java is "platform independent": `javac` compiles source into bytecode once; every operating system just needs its own JVM to run that same bytecode, so the same `.class` file runs unmodified on Windows, Linux or macOS.
- The JVM's job: loads and verifies bytecode, manages the **heap** (object memory) and runs **garbage collection**, and JIT-compiles hot code paths to native machine code for speed.

### Key language rules often tested

```
Local variables    : MUST be assigned before use, or the code will not
                     COMPILE (unlike instance fields, which get a default
                     value automatically: 0 for int, null for objects)

static members       : belong to the CLASS, called as ClassName.method(),
                     and can only directly touch other static members

Object creation      : the `new` operator allocates memory AND calls the
                     constructor — Test t = new Test();

Boxing               : converting a primitive (int) into its wrapper object
                     (Integer) — AUTOBOXING is when the compiler inserts
                     this conversion automatically

Interfaces           : are IMPLEMENTED by a class (not extended); a class
                     may implement any NUMBER of interfaces
```

### Worked example — output tracing

Output-tracing questions are common: read the code carefully, and track each variable's value line by line.
```java
class Test {
    int i;                              // NOT explicitly initialised
}
public class Main {
    public static void main(String[] args) {
        Test t = new Test();            // object created, i defaults to 0
        System.out.println(t.i);        // prints 0
    }
}
```
- If `Test t;` had been written WITHOUT `new Test()`, the code would not even **compile** — Java refuses to let you read an object reference that was never assigned.

### Recursion

A method that calls **itself**, with a **base case** to stop it, is used for problems that break down into smaller versions of themselves (factorial, Fibonacci, tree traversal).
```java
static int fib(int n) {
    if (n <= 1) return n;               // base case - stops the recursion
    return fib(n-1) + fib(n-2);         // recursive case
}
```
- Every recursive call pushes a new frame onto the **call stack**; too many calls without reaching the base case cause a `StackOverflowError`.

### Threads, exceptions and packages, in brief

```
Thread class   : implements Runnable; start() launches a NEW thread
                 (which then calls run()); calling run() directly does NOT
                 start a new thread, it just runs like an ordinary method call
Packages        : map directly onto DIRECTORY structure on disk, so renaming
                 a package means renaming its folder too
```

```mermaid
flowchart LR
    S[Java source .java] -->|javac| B[Bytecode .class]
    B -->|any JVM| R1[Runs on Windows]
    B -->|any JVM| R2[Runs on Linux]
    B -->|any JVM| R3[Runs on macOS]
```
Compiling once to bytecode and letting each platform's own JVM run it is exactly what makes Java "write once, run anywhere."

*Source (GfG): Differences Between JDK, JRE and JVM, How JVM Works – JVM Architecture — https://www.geeksforgeeks.org/java/differences-jdk-jre-jvm/, https://www.geeksforgeeks.org/jvm-works-jvm-architecture/*

**Previous MCQ questions:**
- **Which of the following statements about abstract classes and interfaces in Java is correct?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*
- **Which of the following correctly describes the meaning of "Class", "&&", and "&" in Java?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*
- **What is Java's machine code?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*
- **What type of variable should be used to store data that is important throughout an object's lifespan?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*
- **A collection of objects that use common structure and a common behavior is knownas-** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*
- **The following method, which is intended to find the maximum element of the parameter array, is incorrect.** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
- **Read the following statement in a Java program that compiles and executes-** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*
- **What is the output of this Java program?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Combined 4 Bank Assistant Programmer (AP) 2020 compact it 154 (ET: DU)]*
- **Interfaces in Java are meant to be-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*
- **What is the result of compiling and running the following code?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*
- **What are the inbuit classes?** *[BCC Assistant Programmer 11.11.2023 compact it 35 (ET: N/A)]*
- **What is syntax for call static method in class?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **What does runFinalize() do?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **Find the correct output: System.out.print('D' + 'E'+ 'F');** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*
- **Find the output of the following code:** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*
- **Java Virtual Machine is-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*
- **Which of the following is not a method of the Thread class?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*
- **Which of the following statements is correct regarding abstract classes?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*
- **What is the output of this Java program?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)]*
- **Converting a primitive type data into its corresponding wrapper class object instance is called-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)]*
- **Which information is not correct for any constructor of a java class?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*
- **What is the output of this Java program?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
- **Which of the following statements is/are true about Inheritance in Java?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*
- **Which of the followings can be used in a Java Server Page (JSP) page?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*
- **Which of the following statements is not true for Java Language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*
- **Find the output of following Java code line: System.out.println (math.floor (-7.4)** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*
- **Which of the following is not an operator in Java?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*
- **In Java, which operator is used to create an object?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*
- **Which of the following produce an answer that is closest in value to a double, d, while not being greater than d?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)], [Combined Bank Maintenance Engineer 2018 compact it 229 (ET: N/A)]*
- **Which keyword must be used to inherit class in java?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*
- **A class that is inherited in java is called a ________.** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*
- **Which one of these interfaces is implemented by thread class?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*
- **In java, which operator is used to create an object?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*
- **In java, which one will be used for comprising whether the two String object str1 and str2 are same?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*
- **Which of these data types is used by operating system to manage the Recursion in Java?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*
- **Which of the following is an incorrect statement about packages?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*
- **Multiple inheritances in Java can be implemented using which of the following?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*
- **Which component is used to compile, debug and execute in Java program?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*
- **int C=10; System.out.println(C--); gives a output of-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*
- **In java, which operator is used to create an object?** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*
- **Which of the keywords can be used in a subclass to call the constructor of superclass?** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*
- **Which of the following is a valid declaration of an object of class Box?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*
- **In Java, which operator is used to create an object-** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*
- **A class that is inherited in java is called a ________.** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*
- **In Java, which operator is used to create an object?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*
- **Java source code is compiled into ________** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)]*
- **Which one of these lists contains only Java programming language keywords?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*
- **Which method must be defined by a class implementing java.lang.Runnable interface?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*

**Previous Written questions:**
- **Write a Java Code which return a value.** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1334 (ET: BUET)]*
- **Write a Java Code....** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1334 (ET: BUET)]*
- **অথবা, (ক) ‘Static’ কীওয়ার্ডটি ব্যাখ্যা করার জন্যে Static Variable এবং Static Method ব্যবহার করে একটি প্রোগ্রাম লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 620 (ET: N/A)]*
- **Write a java program to counting the vowel and consonant into a given strings.** *[BOF Assistant Programmer 2022 compact it 735 (ET: MIST)]*
- **In Java program. Write the method in given box for the Electric bill calculation if unit is less then 100 then unit rate 4.0 take and after 100-unit rate is 5.50 and reaming unit rate is 6.00. [Bill rate 4.0 if unit<=100, Bill rate 5.50 if (unit>100 && unit<=200), Bill rate 6.00 for remaining units.]** *[BPDB Assistant Engineer (CSE) 2021 compact it 816-817 (ET: BUET)]*
- **C# language এর একটি প্রোগ্রাম লিখুন?** *[PGCB Sub-Assistant Engineer (CSE) 2020 compact it 1046 (ET: BUET)]*
- **Write a java program using 2D array and array output will be-** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1191 (ET: N/A)]*
- **Write simple Java program to convert string into camel case and display camel case string.** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1191-1192 (ET: N/A)]*
- **What does run Finalization do?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **What syntax is used for calling static methods in class?** *[BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **Where will be the most chance of the grabage collector being invoked?** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 756 (ET: N/A)]*
- **What are the difference among JDK, JRE and JVM?** *[Islami Bank Bangladesh Limited Officer (Software Engineer) 2019 compact it 1098 (ET: N/A)]*
- **(c) Why Java is called platform independent language?** *[BPSC Assistant Programmer (ICT) 2019 compact it 1139 (ET: N/A)]*
- **Write the full form of following topics:** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1175 (ET: N/A)]*
- **Discus architecture of Java virtual machine.** *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1218-1219 (ET: N/A)]*
- **Difference between while and do while loop.** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 318]]*
- **Write a C/C++/ Java program to find sum of the series 1+2+4+7+11+16+.....+n** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 351-352]]*
- **Answer the following Questions** *[National Skills Development Authority – NSDA Post: Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:90 GK:60, T:30 [bitbox it book 375]]*
- **Consider the following Java program and determine the integer value printed by the execution of the main() method:**
- **(খ) কোন object-oriented programming language ব্যবহার করে একটি program লিখুন, যা recursive function ব্যবহার করে Fibonacci series প্রদান করবে।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **6.13 Consider the following Java program and determine the integer value printed by the execution of the main() method:** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **Show the output following program.** *[Combined Bank Senior Officer (IT/ICT) 2019 compact it 1115-1116 (ET: DU)]*
- **What is the output of the following java code?** *[DESCO Assistant Engineer (CSE) 2019 compact it 1117 (ET: BUET)]*
- **Find the output of Java program:** *[WZPDCL Assistant Engineer (CSE) 2019 compact it 1150 (ET: KUET)]*
- **What will be the output of following program?** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1192-1193 (ET: N/A)]*
- **Find the output below following code.** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1194 (ET: N/A)]*
- **Consider the following program and perform the task that follow:** *[Combined 3 Banks Assistant Programmer 2018 compact it 1194-1195 (ET: N/A)]*
- **You are required to trace the changes in value for each of the numbers, before and after each method are called for each of iterations and finally write down output of the program.** *[Combined 3 Banks Assistant Programmer 2018 compact it 1195-1196 (ET: N/A)]*

## Polymorphism (Method Overloading & Overriding) (16, 25)

**Polymorphism** means "many forms" — the same method name behaves differently depending on the object it acts on, or the arguments it is given. It comes in two kinds, based on **when** the decision is made.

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

### Runtime (dynamic) polymorphism — Overriding

A **subclass** supplies its own version of a method it inherited, with the **exact same signature**. The **JVM** decides which version to run, based on the object's *actual* type — not the reference's declared type.
```java
class Animal { void sound() { System.out.println("Some sound"); } }
class Dog extends Animal { @Override void sound() { System.out.println("Bhow"); } }

Animal a = new Dog();
a.sound();          // "Bhow" - decided at RUNTIME by the real object
```
- This is called **dynamic method dispatch**. It requires **inheritance**; overloading does not.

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

### Operator overloading (C++ only)

An existing operator is given a new meaning for a user-defined type — another form of compile-time polymorphism. Java has no user-defined operator overloading (only `+` for String concatenation is built in).

### Why runtime polymorphism matters most

It lets code written *today* work correctly with subclasses written *tomorrow* — the **open-closed principle**: a loop over a `Shape[]` array calling `area()` needs no change at all when a new `Triangle` subclass is added later.

```mermaid
flowchart LR
    P[Polymorphism] --> C[Compile-time]
    P --> R[Runtime]
    C --> O1[Overloading - compiler decides]
    R --> O2[Overriding - JVM decides, needs inheritance]
```
The compiler resolves overloading purely from what it sees in the source code; overriding is only resolved once the program is actually running and the real object is known.

*Source (GfG): Overloading vs Overriding in Java, Polymorphism in Java, Can we Overload or Override static methods in java?, Method Hiding in Java — https://www.geeksforgeeks.org/java/difference-between-method-overloading-and-method-overriding-in-java/, https://www.geeksforgeeks.org/java/polymorphism-in-java/, https://www.geeksforgeeks.org/java/can-we-overload-or-override-static-methods-in-java/, https://www.geeksforgeeks.org/java/method-hiding-in-java/. The m1–m4 classification table is my own working (not from GfG).*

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

## OOP Fundamentals & Four Pillars (11, 22)

**Object-Oriented Programming (OOP)** organises a program around **objects** — bundles of data (attributes) and the methods that act on that data — instead of around separate functions and logic. A **class** is the blueprint; an **object** is an instance made from it.

### The four pillars

```
1. Encapsulation  : binding data and methods together, HIDING internal state
                     behind private fields with controlled public access
2. Abstraction     : showing only ESSENTIAL features, hiding implementation
3. Inheritance     : a new class acquires the members of an existing one
4. Polymorphism    : one method name, many forms/behaviours
```
Some sources add **message passing** (objects communicate by calling each other's methods) and **dynamic binding** (the method to run is chosen at run time).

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

- `Data security` — data is private, reachable only through validating methods, unlike open global variables.
- `Extensibility (open-closed principle)` — a new subclass can be added without touching existing code, unlike a `switch` statement that must be edited for every new case.
- `Polymorphism removes long conditional chains` — `shape.area()` replaces `if (type==circle) ... else if (type==rect) ...`.
- Structured programming is still better for small scripts, tight-memory embedded code, and pure numeric/signal-processing loops, where the overhead of objects is not worth paying.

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

### What is NOT a feature of OOP — a common exam trap

```
Recursion            : a general programming TECHNIQUE, not an OOP pillar
Exception handling    : a separate LANGUAGE FEATURE, not one of the 4 pillars
Loops                 : basic control flow, present in every paradigm
```
- **Composition** ("has-a", one class holding an object of another as a member) is a related but distinct idea from inheritance ("is-a"), and is what lets a programmer use one class's object inside another.

```mermaid
flowchart TD
    OOP[Object-Oriented Programming] --> E[Encapsulation]
    OOP --> A[Abstraction]
    OOP --> I[Inheritance]
    OOP --> P[Polymorphism]
```
These four pillars work together: encapsulation protects an object's data, abstraction simplifies what the user needs to know, inheritance shares behaviour, and polymorphism lets one interface serve many implementations.

*Source (GfG): Four Main Object Oriented Programming Concepts of Java, Introduction of Object Oriented Programming — https://www.geeksforgeeks.org/java/four-main-object-oriented-programming-concepts-of-java/, https://www.geeksforgeeks.org/dsa/introduction-of-object-oriented-programming/*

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

## Inheritance (Types & Diamond Problem) (6, 9)

**Inheritance** lets a new class (the **subclass**/child) acquire the fields and methods of an existing class (the **superclass**/parent), expressing an **"is-a"** relationship and enabling code reuse.
```java
class Animal { void eat() { ... } }
class Dog extends Animal { void bark() { ... } }   // Dog IS-A Animal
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

### Access and inheritance

```
private members    : NEVER accessible from a derived class
protected members   : accessible from a derived class, even in another
                       package (Java) or file (C++)
Default C++ inheritance level (no keyword) : PRIVATE
Default struct inheritance level : PUBLIC
```

```mermaid
flowchart TD
    A[Base class A] --> B[Single: B extends A]
    A --> C1[Hierarchical: C1, C2 both extend A]
    A --> C2
    B2[B] --> D[Multilevel: D extends B extends A]
```
Single inheritance is a straight line; hierarchical branches from one parent into several children; multilevel chains three or more generations — hybrid mixes these shapes together.

*Source (GfG): Diamond Problem in Java, Why Java doesn't support Multiple Inheritance? — https://www.geeksforgeeks.org/java/diamond-problem-in-java/, https://www.geeksforgeeks.org/java/why-java-doesnt-support-multiple-inheritance/*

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

## Encapsulation & Access Modifiers (7, 8)

**Encapsulation** bundles an object's data (fields) and the methods that operate on it into a single unit — a class — and restricts direct access to that data, exposing only a controlled public interface.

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

### Encapsulation vs Abstraction — a common exam confusion

```
Encapsulation : HOW it is hidden - the mechanism (private fields + public
                methods) that bundles data with its behaviour
Abstraction    : WHAT is hidden - the design idea of showing only essential
                features to the user
```
Encapsulation is the implementation tool; abstraction is achieved *through* encapsulation (and through abstract classes/interfaces).

### A frequent trap: what breaks encapsulation

```
A GLOBAL variable breaks encapsulation completely - it is reachable from
ANYWHERE in the program, with no controlling class and no validation at all.
```

```mermaid
flowchart LR
    O[Outside code] -->|blocked| F[private field]
    O -->|allowed, validated| M[public method]
    M --> F
```
The private field is walled off; the public method is the only door in, and that door can check every value before letting it through.

*Source (GfG): Encapsulation in Java, Access Modifiers in Java — https://www.geeksforgeeks.org/java/encapsulation-in-java/, https://www.geeksforgeeks.org/java/access-modifiers-java/*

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

## Class Design & Object-Oriented Modeling (0, 15)

Designing a class means deciding what **data** (attributes/fields) an object needs to hold, and what **behaviour** (methods) it needs to offer — the core skill exam questions test by asking students to "write a class for X."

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

### Steps in the OOP design process

```
1. Identify the objects/classes the problem needs
2. Identify each class's attributes (data)
3. Identify each class's operations (methods)
4. Define the relationships between classes (is-a, has-a)
5. Implement, then test each class in isolation
```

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

```mermaid
flowchart TD
    P["Problem statement (nouns & verbs)"] --> C[Class - blueprint]
    C -->|new| O1[Object 1]
    C -->|new| O2[Object 2]
    O1 --> D1[Its own data]
    O2 --> D2[Its own data]
```
The same class blueprint produces many independent objects, each with its own copy of the instance data but sharing the same method definitions.

*Source (GfG): Classes and Objects in Java, Object Class in Java — https://www.geeksforgeeks.org/java/classes-objects-java/, https://www.geeksforgeeks.org/java/object-class-in-java/*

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

## Constructors & Destructors (6, 8)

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

### Constructor vs Destructor

| Point | Constructor | Destructor |
|---|---|---|
| Called when | Object is created | Object is destroyed |
| Name | Same as class | `~` + same as class |
| Can be overloaded | Yes | `No` — only one per class |
| Parameters | Can take any | Takes `none` |
| Return type | None | None |
| In Java | Yes | `Not applicable` (GC handles it) |

```mermaid
flowchart LR
    N[new Student()] --> C[Constructor runs - initialise fields]
    C --> U[Object used]
    U --> D[Destructor runs - release resources]
```
The constructor is the object's "setup" step and the destructor is its "cleanup" step — C++ gives the programmer both; Java automates the cleanup half through garbage collection.

*Source (GfG): Difference Between Constructor and Destructor in C++, Destructors in C++ — https://www.geeksforgeeks.org/cpp/difference-between-constructor-and-destructor-in-c/, https://www.geeksforgeeks.org/cpp/destructors-c/*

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

## Exception Handling (6, 4)

An **exception** is an unwanted or unexpected event that disrupts a program's normal instruction flow (dividing by zero, reading a missing file, an invalid array index). **Exception handling** lets a program detect and respond to it gracefully, instead of crashing.

### The try-catch-finally structure

```java
try {
    int result = 10 / 0;             // code that MIGHT throw an exception
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero: " + e.getMessage());
} finally {
    System.out.println("This always runs");    // cleanup, whether or not
}                                                // an exception occurred
```
```
try      : wraps the code being watched for problems
catch     : receives and handles a matching exception, if one is thrown
finally   : ALWAYS executes, whether an exception occurred or not - used
           for cleanup like closing a file or a database connection
```
- A `try` block must be followed by at least one `catch` or a `finally` block.
- Several `catch` blocks may follow one `try`, to handle different exception types differently; only **one** matching catch block runs per exception.
- `try` blocks can be **nested** — an inner try's uncaught exception can still be caught by an outer try.

### Exception vs Error

```
Exception : a problem the PROGRAM may reasonably want to catch and recover
            from (e.g. a bad user input, a missing file)
Error      : a SERIOUS problem the program usually cannot recover from
            (e.g. running out of memory, a stack overflow)
```

### throw vs throws

```
throw    : used INSIDE a method body, to actually RAISE a specific
           exception object right now
               throw new IllegalArgumentException("Amount must be positive");

throws   : used in a method's SIGNATURE, to DECLARE that this method might
           raise a certain exception, so the caller must handle it
               void readFile() throws IOException { ... }
```

| Point | throw | throws |
|---|---|---|
| Used where | Inside the method body | In the method signature |
| Purpose | Actually raises an exception | Declares a possible exception |
| Followed by | One exception instance | One or more exception classes |

### Why exception handling matters

```
Prevents abnormal termination - the program can recover or fail gracefully
Separates error-handling code from the normal logic, keeping both readable
Lets different problems be handled differently (several catch blocks)
```

```mermaid
flowchart LR
    T[try block] -->|no problem| End[Continues normally]
    T -->|exception thrown| C[matching catch block runs]
    C --> F[finally block - always runs]
    End --> F
```
Whether or not something goes wrong inside `try`, the `finally` block is the one guaranteed to run — which is exactly why cleanup code belongs there.

*Source (GfG): Java Exception Handling, throw and throws in Java — https://www.geeksforgeeks.org/java/exceptions-in-java/, https://www.geeksforgeeks.org/java/throw-throws-java/*

**Previous MCQ questions:**
- **The statements that allows you to define a block of code to be tested for exceptions while it is being executed.** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **The ________ block used to execute a given set of the statement whether the exception is thrown or not.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*
- **Java uses a keyword ________ to preface a block of code that is likely to cause an error condition and ‘throw’ an exception.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*
- **Which of the following method(s) not included in InputStream class?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*
- **Which alternative can replace the throw statement in C++?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)]*
- **Why do you need to handle exceptions?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*

**Previous Written questions:**
- **(b) What is exception? Explain how it can be used for debugging a program.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 compact it 695 (ET: N/A)]*
- **What is difference between exception and error in Java?** *[SPCB Sub-Assistant Programmer 2022 compact it 737 (ET: N/A)]*
- **What is exception handling? Write with an example.** *[SPCB Sub-Assistant Programmer 2022 compact it 738 (ET: N/A)]*
- **Write the difference between throw and throws using Exception handling?** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1172-1173 (ET: N/A)]*

## Friend Functions (C++) (0, 4)

A **friend function** is a function that is **not a member** of a class, but is still granted access to that class's `private` and `protected` members — the class itself decides to "befriend" it.
```cpp
class Box {
    int width;
public:
    Box(int w) : width(w) {}
    friend void printWidth(Box b);      // DECLARED as a friend inside the class
};

void printWidth(Box b) {                // defined like an ORDINARY function
    cout << b.width;                    // can reach the PRIVATE member
}
```

### Key properties

```
Not a member       : a friend function is NOT called with the dot operator
                     on an object in the usual member-function way
Not symmetric        : if A is a friend of B, B does NOT automatically
                     become a friend of A
Not transitive       : if A is a friend of B, and B is a friend of C,
                     A does NOT automatically become a friend of C
Not inherited        : friendship is NOT passed down to a derived class
Declared, not defined, inside the class : the `friend` keyword only appears
                     in the DECLARATION inside the class; the function is
                     defined normally, outside it
```

### Why it is used

The most common use is **operator overloading for `<<` and `>>`** (stream insertion/extraction), because the left-hand operand of `cout << obj` is the stream itself, not an object of the class — so the overloaded operator function cannot be a member of the class and needs friend access to reach its private data instead.
```cpp
class Point {
    int x, y;
public:
    Point(int x, int y) : x(x), y(y) {}
    friend ostream& operator<<(ostream& out, const Point& p) {
        out << "(" << p.x << ", " << p.y << ")";
        return out;
    }
};
```

### Advantages and disadvantages

```
Advantages    : grants access without forcing inheritance or writing a
                 public getter for every field; essential for operator
                 overloading of << and >>

Disadvantages : weakens encapsulation and data hiding if overused; creates
                 a strong, one-directional dependency between the friend
                 and the class it is granted access to
```

```mermaid
flowchart LR
    C[Class with private data] -->|declares as friend| F[Friend function]
    F -->|reads/writes private data| C
    O[Ordinary outside function] -.blocked.-> C
```
Declaring a function a friend is an explicit, one-time exception the class grants — an ordinary outside function still cannot touch the private data at all.

*Source (GfG): Friend Class and Function in C++ — https://www.geeksforgeeks.org/cpp/friend-class-function-cpp/*

**Previous Written questions:**
- **(b) What is friend function? Given the following class, show how to add a friend function, named isneg() that takes one parameter of type myclass and return true if num is negative and false otherwise.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 68-69]]*
- **(b) What is friend function? Given the following class, show how to add a friend function, named isneg() that takes one parameter of type myclass and return true if num is negative and false otherwise.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1355 (ET: N/A)]*
- **(ক) Friend Function কী? উহার সুবিধা অসুবিধাগুলো লিখুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 408 (ET: N/A)]*
- **(খ) Friend Function কী? উহার সুবিধা ও অসুবিধা গুলো লিখুন?** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1086 (ET: N/A)]*

## Interfaces & Abstract Classes (0, 2)

Both **interfaces** and **abstract classes** are tools for **abstraction** — showing what a class can do without necessarily saying how — but they work differently and suit different situations.

### Abstract class

A class declared with `abstract` that **cannot be instantiated** directly. It may mix fully-implemented (concrete) methods with unimplemented (abstract) ones.
```java
abstract class Shape {
    String name;                             // can have FIELDS
    Shape(String name) { this.name = name; }  // can have a CONSTRUCTOR

    abstract double area();                   // abstract - no body

    void describe() {                         // concrete - has a body
        System.out.println(name + " area=" + area());
    }
}
```

### Interface

A pure **blueprint of behaviour**: traditionally, every method is implicitly `public abstract` (Java 8+ also allows `default` and `static` methods with a body).
```java
interface Drawable {
    void draw();                 // implicitly public abstract
}
class Circle implements Drawable {
    public void draw() { System.out.println("Drawing a circle"); }
}
```

### Comparison

| Point | Abstract class | Interface |
|---|---|---|
| Instantiable | `No` | `No` |
| Method bodies | Both abstract and concrete methods | Traditionally none (Java 8+: default/static allowed) |
| Fields | Any kind | Only `public static final` constants |
| Constructor | `Yes` | `No` |
| A class may have | Only ONE abstract superclass | ANY NUMBER of interfaces |
| Use when | Classes share significant common code | Unrelated classes must promise the same capability |

- **A class with at least one pure virtual function (`virtual double area() = 0;`) is C++'s equivalent of an abstract class** — it cannot be instantiated, and every concrete subclass must implement that function.
- Since every interface method is (traditionally) abstract, an abstract class **can implement** an interface only partially, leaving the rest for its own subclasses to complete.

```mermaid
flowchart TD
    I[Interface - pure behaviour contract] --> C1[Class A implements it]
    I --> C2[Class B implements it]
    AB[Abstract class - partial implementation] --> C3[Subclass fills in the rest]
```
An interface promises *what* a class can do with no code of its own to share; an abstract class can promise the same thing while also sharing real, working code with its subclasses.

*Source (GfG): Difference Between Abstract Class and Interface in Java — https://www.geeksforgeeks.org/java/difference-between-abstract-class-and-interface-in-java/*

**Previous Written questions:**
- **Class/Interface implementation of code?** *[BCIC Assistant Programmer 14.02.2025 compact it 1329 (ET: BUET)]*
- **An Abstract class Player with two sub classes Bowler and Batsman, Abstract class has one abstract method average, also have constructor and a string function that display name bowler or batsman. Batsman class implement abstract function average and display result, Batsman class have run and number match data. Now write a Java Program and show Batsman average run.** *[Janata Bank Assistant System Administrator 2021 compact it 940 (ET: N/A)]*

## Composition vs Inheritance (Has-A vs Is-A) (0, 0)

This bank already tests inheritance heavily and briefly mentions composition as a related MCQ answer; a dedicated compare-and-contrast question is a very plausible next step, especially since modern interviews favour this exact topic.

### The two relationships

```
Inheritance ("is-a")   : a subclass extends a superclass and acquires its
                         members directly - a Dog IS-A Animal
Composition ("has-a")   : a class holds a reference to an object of another
                         class as one of its fields, and uses it to provide
                         functionality - a Car HAS-A Engine
```
```java
// Inheritance
class Dog extends Animal { }

// Composition
class Car {
    private Engine engine = new Engine();      // Car HAS-A Engine
    void start() { engine.ignite(); }           // delegates to it
}
```

### Why composition is often preferred

```
Flexibility     : the contained object can be SWAPPED for a different
                  implementation at runtime, without creating a new subclass
Looser coupling  : a change inside Engine does not ripple up through a whole
                  inheritance hierarchy the way a superclass change can
Avoids fragile hierarchies : deep inheritance chains break easily when the
                  base class changes; composition contains the damage
Testability      : the contained object can be swapped for a mock/test
                  double in unit tests
```

| Point | Inheritance | Composition |
|---|---|---|
| Relationship | is-a | has-a |
| Coupling | Tighter | Looser |
| Flexibility | Fixed at compile time | Can change at runtime |
| Access to internals | Full (protected members) | Only through the object's own public interface |
| Best when | A genuine subtype relationship exists | One class simply needs to USE another's behaviour |

- The standard modern advice, "prefer composition over inheritance," does not mean inheritance is wrong — only that it should be reserved for genuine **is-a** relationships, while **has-a** relationships should default to composition.

```mermaid
flowchart LR
    D[Dog] -->|is-a| A[Animal]
    C[Car] -->|has-a| E[Engine]
```
"Is-a" is a hierarchy relationship built with `extends`; "has-a" is a containment relationship built by simply storing one object inside another.

*Source (GfG): Difference between Inheritance and Composition in Java — https://www.geeksforgeeks.org/java/difference-between-inheritance-and-composition-in-java/*

## Design Patterns (Singleton, Factory, Observer) (0, 0)

Since this bank already covers the four OOP pillars and class design in depth, design patterns — the standard, reusable solutions built on top of those pillars — are a natural, increasingly common next topic in modern IT exams.

### What a design pattern is

A **design pattern** is a proven, reusable solution to a commonly occurring software design problem — not finished code, but a template for how to structure a solution.

### Three of the most commonly asked patterns

```
Singleton (creational)  : ensures a class has ONLY ONE instance, and gives
                          one global access point to it - e.g. a single
                          shared database-connection manager

Factory (creational)     : creates objects WITHOUT the caller needing to
                          name the exact class - a factory method decides
                          which concrete class to instantiate

Observer (behavioural)    : one object (the "subject") notifies many
                          "observer" objects automatically whenever its
                          state changes - e.g. subscribers getting notified
                          when a YouTube channel uploads a new video
```
```java
class Singleton {
    private static Singleton instance;
    private Singleton() { }                       // constructor is PRIVATE
    static Singleton getInstance() {
        if (instance == null) instance = new Singleton();
        return instance;
    }
}
```

### Pattern categories

```
Creational   : concerned with OBJECT CREATION      (Singleton, Factory)
Structural    : concerned with how classes/objects are COMPOSED
Behavioural   : concerned with how objects COMMUNICATE and share work
              (Observer)
```

| Pattern | Category | Solves |
|---|---|---|
| Singleton | Creational | Exactly one shared instance |
| Factory | Creational | Object creation hidden from the caller |
| Observer | Behavioural | One-to-many change notification |

```mermaid
flowchart LR
    S[Subject] -->|notifies| O1[Observer 1]
    S -->|notifies| O2[Observer 2]
    S -->|notifies| O3[Observer 3]
```
The Observer pattern's whole point is that the subject knows nothing about what each observer actually does with the notification — it just broadcasts a change.

*Source (GfG): Singleton Method Design Pattern, Design Patterns Tutorial — https://www.geeksforgeeks.org/system-design/singleton-design-pattern/, https://www.geeksforgeeks.org/system-design/software-design-patterns/*

## SOLID Principles (0, 0)

Given this bank already asks about the open-closed principle in the context of polymorphism, the full set of SOLID design principles is a plausible, closely related next topic, especially in software-engineering-leaning exam sets.

### The five principles

```
S - Single Responsibility  : a class should have only ONE reason to change
                              - one job, one responsibility
O - Open/Closed             : open for EXTENSION, closed for MODIFICATION -
                              add new behaviour without editing old code
L - Liskov Substitution      : a subclass object must be usable ANYWHERE its
                              superclass is expected, without breaking
                              anything
I - Interface Segregation     : don't force a class to implement methods it
                              does not need - prefer several small
                              interfaces over one big one
D - Dependency Inversion       : depend on ABSTRACTIONS (interfaces), not on
                              concrete, low-level implementation details
```

### Worked example — Open/Closed in practice

```java
abstract class Shape { abstract double area(); }
class Circle extends Shape { ... }
class Square extends Shape { ... }

double totalArea(Shape[] shapes) {
    double sum = 0;
    for (Shape s : shapes) sum += s.area();    // works for ANY future Shape
    return sum;
}
// Adding "Triangle extends Shape" needs NO change to totalArea() at all
```

| Letter | Principle | One-line memory aid |
|---|---|---|
| S | Single Responsibility | One class, one job |
| O | Open/Closed | Extend, don't edit |
| L | Liskov Substitution | A subclass must not surprise its caller |
| I | Interface Segregation | Small interfaces beat one big one |
| D | Dependency Inversion | Depend on interfaces, not concrete classes |

### Why SOLID matters

```
Easier maintenance : a clear single responsibility means a change stays
                     confined to one class
Looser coupling      : classes depend on abstractions, so one class can be
                     swapped without breaking others
Fewer bugs on change  : the open/closed principle means adding a feature
                     rarely risks breaking existing, tested code
```

```mermaid
flowchart TD
    SOLID --> S[Single Responsibility]
    SOLID --> O[Open/Closed]
    SOLID --> L[Liskov Substitution]
    SOLID --> I[Interface Segregation]
    SOLID --> D[Dependency Inversion]
```
Each SOLID letter is really its own guideline for keeping a class design flexible and hard to accidentally break — together they describe what a well-designed OOP system looks like.

*Source (GfG): SOLID Principles with Real Life Examples — https://www.geeksforgeeks.org/system-design/solid-principle-in-programming-understand-with-real-life-examples/*

## Generics in Java (0, 0)

Since this bank's Java Programming topic already covers arrays, collections-adjacent syntax and type-related MCQs, Generics — one of the most heavily tested "modern Java" features — is a plausible next question.

### What generics solve

Before generics, a collection like `ArrayList` stored everything as a plain `Object`, so getting an element back out needed an explicit **cast**, which could fail at *runtime* with a `ClassCastException` if the wrong type was cast.
```java
// WITHOUT generics (old style)
ArrayList list = new ArrayList();
list.add("hello");
String s = (String) list.get(0);      // manual cast - can fail at runtime

// WITH generics
ArrayList<String> list2 = new ArrayList<>();
list2.add("hello");
String s2 = list2.get(0);              // no cast needed - checked at COMPILE time
```

### Generic classes and methods

```java
class Box<T> {                         // T is a TYPE PARAMETER
    private T content;
    void set(T content) { this.content = content; }
    T get() { return content; }
}
Box<Integer> intBox = new Box<>();     // T becomes Integer for this object
Box<String> strBox = new Box<>();      // T becomes String for this one
```
```
Common type parameter names : T (Type), E (Element), K (Key), V (Value)
```

### Key rules

```
Type parameters must be REFERENCE types - int, char etc. cannot be used
     directly (their wrapper classes Integer, Character are used instead)
Type erasure : the compiler REMOVES generic type information after
     checking it, replacing T with Object (or its bound) in the compiled
     bytecode - generics are a COMPILE-TIME safety feature only
```

| Point | Without generics | With generics |
|---|---|---|
| Type checking | At runtime (can fail) | At compile time (caught early) |
| Casting needed | Yes, manual | No |
| Code reuse | Separate classes per type | One class works for every type |

```mermaid
flowchart LR
    B["Box<T>"] -->|T = Integer| B1["Box<Integer>"]
    B -->|T = String| B2["Box<String>"]
```
One generic class definition produces a whole family of type-safe variants, without writing a separate `IntegerBox`, `StringBox` class for each.

*Source (GfG): Generics in Java — https://www.geeksforgeeks.org/java/generics-in-java/*

## Java Collections Framework (0, 0)

Since this bank's Java Programming topic already covers arrays and basic data handling, the Collections Framework — Java's ready-made data structures — is a natural, commonly tested next step.

### What it provides

The **Java Collections Framework (JCF)** is a set of interfaces and ready-made classes for storing and manipulating groups of objects, so a programmer does not have to write data structures like a resizable array or a hash table from scratch.

### Core interfaces

```
List   : an ORDERED collection that allows DUPLICATE elements
             ArrayList, LinkedList
Set     : stores only UNIQUE elements, no duplicates
             HashSet, TreeSet
Map     : stores data as KEY-VALUE pairs (NOT part of the Collection
          hierarchy, but included in the framework)
             HashMap, TreeMap
Queue    : elements processed generally in FIFO order
Deque    : a double-ended queue - insertion/removal at BOTH ends
```

```java
List<String> names = new ArrayList<>();
names.add("Rahim"); names.add("Karim");

Map<String, Integer> ages = new HashMap<>();
ages.put("Rahim", 25);
```

### The Collections utility class

`Collections` (note the plural, different from the `Collection` interface) is a helper class with **static** methods for common operations:
```java
Collections.sort(names);              // sort a list
Collections.reverse(names);           // reverse it
Collections.max(names);               // find the maximum
```

| Interface | Ordered? | Duplicates? | Common implementation |
|---|---|---|---|
| List | Yes | Yes | ArrayList |
| Set | No (usually) | No | HashSet |
| Map | Keys unique | Values may repeat | HashMap |

```mermaid
flowchart TD
    Coll[Collection interface] --> List
    Coll --> Set
    Coll --> Queue
    Map["Map (separate hierarchy)"]
```
`Map` deliberately sits outside the main `Collection` family tree, since it stores paired keys and values rather than a simple group of single elements.

*Source (GfG): Java Collection Framework Tutorial — https://www.geeksforgeeks.org/java/java-collection-tutorial/*

## Multithreading & Concurrency in Java (0, 0)

This bank already has a couple of MCQs mentioning the Thread class and Runnable interface without a dedicated topic; multithreading is a natural, frequently examined next question once basic Java programming is covered.

### What multithreading is

**Multithreading** lets a single program run several **threads** (independent paths of execution) at the same time, so the CPU can be used more efficiently and the program stays responsive during long-running work.

### Two ways to create a thread

```java
// 1. Extending the Thread class
class MyThread extends Thread {
    public void run() { System.out.println("Thread running"); }
}
new MyThread().start();

// 2. Implementing Runnable (preferred, since Java allows only single
//    inheritance -- a class already extending something else can still
//    implement Runnable)
class MyTask implements Runnable {
    public void run() { System.out.println("Task running"); }
}
new Thread(new MyTask()).start();
```
```
start()  : launches a NEW thread, which then calls run() concurrently
run()    : called DIRECTLY (without start()), behaves like a NORMAL method
           call on the current thread - no new thread is actually created
```

### Common Thread methods

```
sleep(ms)   : pauses the current thread for the given time
join()       : makes the calling thread WAIT until this thread finishes
yield()      : hints that the current thread is willing to let others run
```
- `stop()` exists but is **deprecated** (unsafe — it can leave shared data in an inconsistent state); there is no `go()` method.

### Why it matters, and the risk it introduces

```
Benefit : multiple tasks run in parallel, reducing total execution time,
          and the UI/main program stays responsive during background work

Risk    : two threads changing SHARED data at the same time can corrupt it
          - this is why THREAD-SAFETY (e.g. the `synchronized` keyword)
          matters whenever threads share mutable state
```

```mermaid
flowchart LR
    M[Main thread] --> T1[Thread 1 - runs concurrently]
    M --> T2[Thread 2 - runs concurrently]
    T1 --> J[join - main waits here]
    T2 --> J
```
`join()` is how a main thread can wait for worker threads to finish before continuing, even though those threads ran concurrently with it.

*Source (GfG): Multithreading in Java — https://www.geeksforgeeks.org/java/multithreading-in-java/*

## Lambda Expressions & Functional Interfaces (0, 0)

Since this bank's Java questions already lean toward modern exam content, Java 8's lambda expressions and functional interfaces — now a standard part of everyday Java code — are a plausible next topic.

### Functional interface

An interface with **exactly one abstract method** — this single-method shape is what makes it usable with a lambda expression.
```java
@FunctionalInterface
interface Greeting {
    void greet(String name);        // the ONE abstract method
}
```
- `@FunctionalInterface` is optional but recommended: the compiler then flags an error early if a second abstract method is accidentally added.
- A functional interface **may** also have any number of `default` and `static` methods (which have bodies), since only the single *abstract* method counts.

### Lambda expression

A short, anonymous block of code that supplies the implementation of a functional interface's one method, without writing out a whole named class.
```java
Greeting g = (name) -> System.out.println("Hello, " + name);
g.greet("Rahim");                  // "Hello, Rahim"

Runnable r = () -> System.out.println("Thread running");
new Thread(r).start();
```
```
(parameters) -> { body }
```

### Built-in functional interfaces (java.util.function)

```
Function<T,R>   : takes a T, returns an R
Predicate<T>     : takes a T, returns a boolean (a test/condition)
Consumer<T>      : takes a T, returns nothing (just "does something" with it)
Supplier<T>      : takes nothing, returns a T
```

| Before Java 8 | With lambda (Java 8+) |
|---|---|
| Write a whole anonymous inner class just to pass one method | One short line: `() -> ...` |
| Verbose boilerplate | Cleaner, shorter code |

```mermaid
flowchart LR
    I[Functional interface - 1 abstract method] --> L["Lambda: (args) -> body"]
    L --> C[Compiler generates the implementation]
```
A lambda expression is really just a compact, inline way of implementing a functional interface's single method, without the ceremony of a separate named class.

*Source (GfG): Java Functional Interfaces, Java Lambda Expressions — https://www.geeksforgeeks.org/java/java-functional-interfaces/, https://www.geeksforgeeks.org/java/lambda-expressions-java-8/*

## Static vs Instance Members (0, 0)

This bank's Java Programming topic already has MCQs about calling static methods and static variables; a dedicated, deeper comparison is a plausible next question given how often this distinction is tested.

### Static members

Belong to the **class itself**, not to any one object — there is only ever **one copy**, shared by every instance.
```java
class Counter {
    static int count = 0;              // ONE shared copy for the whole class
    Counter() { count++; }             // every new object increments it
}
new Counter(); new Counter(); new Counter();
System.out.println(Counter.count);     // 3 - shared across all objects
```
```
Called as       : ClassName.methodName(), no object required
Can access only  : other STATIC members directly (no `this`, since there is
                   no specific object)
Loaded            : once, when the class itself is loaded into memory
Cannot be overridden : a static method belongs to the class, not an
                   instance, so a subclass can only HIDE it, not override it
```

### Instance members

Belong to each individual **object**; every object gets its **own copy**.
```java
class Student {
    String name;         // instance variable - each Student has its OWN name
    void display() { ... }   // instance method - needs an object to call it
}
```
```
Called as        : object.methodName()
Can access        : both static AND instance members freely
Created/destroyed  : along with the object itself
```

### Comparison

| Point | Static member | Instance member |
|---|---|---|
| Belongs to | The class | Each object |
| Copies | One, shared by all | One per object |
| Called via | ClassName.member | object.member |
| Can access instance members | `No` | Yes |
| Memory | Allocated once at class load | Allocated per object |

```mermaid
flowchart TD
    C[Class Counter] -->|shared| S["static count = 3"]
    O1[Object 1] -->|own copy| I1[instance field]
    O2[Object 2] -->|own copy| I2[instance field]
    O1 -.reads/writes.-> S
    O2 -.reads/writes.-> S
```
Every object can see and change the one shared static value, while each object's instance fields remain completely separate from every other object's.

*Source (GfG): Static Method vs Instance Method in Java — https://www.geeksforgeeks.org/java/static-methods-vs-instance-methods-in-java/*

## Operator Overloading in C++ (0, 0)

This bank's Friend Functions topic already covers operator overloading for `<<`/`>>` as its main use case; a dedicated, deeper question on overloading ordinary operators (`+`, `==`, `++`) is a very plausible next step.

### What it is

**Operator overloading** lets an existing operator (`+`, `-`, `==`, `++`...) be given a **new meaning** when used with a user-defined class — another form of compile-time polymorphism.
```cpp
class Complex {
    int real, imag;
public:
    Complex(int r=0, int i=0) : real(r), imag(i) {}
    Complex operator+(const Complex& c) {          // + is OVERLOADED
        return Complex(real + c.real, imag + c.imag);
    }
};
Complex a(3,4), b(1,2);
Complex c = a + b;              // calls operator+ automatically
```

### Three ways to implement it

```
Member function   : defined INSIDE the class - the simplest, most common way
Friend function     : a non-member allowed private access, needed when the
                     LEFT operand isn't an object of the class (e.g. cout << obj)
Global function      : a plain non-member, non-friend function - works only
                     if all needed data is already public
```

### Rules and restrictions

```
At least ONE operand must be a user-defined type
Cannot CREATE brand new operators (no overloading @ or $)
Cannot change an operator's PRECEDENCE or how many operands it takes
```
```
Operators that CANNOT be overloaded:
    ::  (scope resolution)     .   (member access)
    .*  (pointer-to-member)    ?:  (ternary)
    sizeof                     typeid
```

### Unary vs Binary overloading

```
Unary  : one operand   - e.g. overloading prefix ++obj or -obj (negate)
Binary  : two operands  - e.g. overloading obj1 + obj2 or obj1 == obj2
```

| Operator type | Example | Typical implementation |
|---|---|---|
| Arithmetic | `+`, `-`, `*` | Member or friend function |
| Relational | `==`, `<` | Member or friend function |
| Stream I/O | `<<`, `>>` | Must be a friend or global function |
| Increment/decrement | `++`, `--` | Member function, with a dummy `int` parameter for postfix |

```mermaid
flowchart LR
    Op["operator+ (a, b)"] --> M[Member function form]
    Op --> F[Friend function form]
```
Whichever form is used, the compiler translates `a + b` for a class type into a call to whatever `operator+` was defined for it — exactly as it already does for built-in types like `int`.

*Source (GfG): Operator Overloading in C++ — https://www.geeksforgeeks.org/cpp/operator-overloading-cpp/*

## UML Class Diagrams & OOAD (0, 0)

Since this bank already tests class design directly ("design a class for X"), UML class diagrams — the standard way to visually plan that design before writing code — are a plausible next topic, especially in software-engineering-leaning papers.

### What a UML class diagram is

A **UML class diagram** visually represents a system's classes, their attributes, their methods, and the relationships between them — used during **Object-Oriented Analysis and Design (OOAD)**, before or alongside coding.

### The three-part class box

```
+-------------------+
|     ClassName      |
+-------------------+
| - attribute1: type |          <- fields, with visibility marks
| - attribute2: type |
+-------------------+
| + method1(): type  |          <- methods, with visibility marks
| + method2(): type  |
+-------------------+
```
```
Visibility marks :  +  public      -  private      #  protected
```

### Relationships between classes

```
Association   : a general connection between two classes (a solid line)
Aggregation    : a "has-a" relationship where the parts CAN exist
               independently of the whole (hollow diamond)
Composition    : a STRONGER "has-a" - the parts CANNOT exist without the
               whole; destroying the whole destroys the parts (filled diamond)
Inheritance    : "is-a" - a hollow-triangle arrow pointing to the parent
```
```
  Car ◇----- Wheel        (Aggregation: a Wheel can exist without the Car)
  House ◆----- Room        (Composition: a Room cannot exist without the House)
  Dog -------▷ Animal      (Inheritance)
```

### Why it is used

```
Planning tool   : lets a team agree on a class design BEFORE writing code
Communication    : gives developers, designers and stakeholders a shared,
                  precise picture of the system's structure
Documentation     : records the design decisions for later maintenance
```

```mermaid
classDiagram
    class Animal {
      +String name
      +eat()
    }
    class Dog {
      +bark()
    }
    Dog --|> Animal
```
The hollow-triangle arrow is UML's standard symbol for inheritance, pointing from the more specific subclass up to its more general superclass.

*Source (GfG): UML Class Diagram — https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-class-diagrams/*

## Python OOP Basics (0, 0)

Since this bank already names Python as one of the OOP languages, and other IT chapters in this bank cover multiple languages, basic Python OOP syntax (classes, `self`, dunder methods) is a plausible next exam topic.

### Defining a class in Python

```python
class Student:
    def __init__(self, name, roll):      # the CONSTRUCTOR - runs on creation
        self.name = name                  # instance attribute
        self.roll = roll

    def display(self):                    # an instance METHOD
        print(f"{self.name}, roll {self.roll}")

s1 = Student("Rahim", 5)                  # object creation - no `new` keyword
s1.display()
```

### What `self` means

`self` refers to the **current object** the method was called on — Python passes it automatically as the first parameter of every instance method, though it is written explicitly (unlike Java's implicit `this`).
```python
s1.display()      # Python actually calls Student.display(s1)
```
- `self` is a strong **convention**, not a reserved keyword — any name would technically work, but every Python programmer uses `self`.

### Key differences from Java/C++

| Point | Java/C++ | Python |
|---|---|---|
| Object keyword | `new` | None — just call the class like a function |
| Current-object reference | `this` (implicit) | `self` (explicit, first parameter) |
| Constructor name | Same as class | Always `__init__` |
| Access modifiers | `private`/`protected`/`public` keywords | Convention only: `_name` (protected-ish), `__name` (name-mangled) |
| Multiple inheritance | Not for classes (Java) | Fully supported |

### Special ("dunder") methods

```python
__init__(self)     : the constructor
__str__(self)       : controls what print(obj) displays
__eq__(self, other)  : controls what == does for two objects of this class
```

```mermaid
flowchart LR
    D["class Student:"] --> Init["__init__(self, ...)"]
    Init --> Obj[Object created, self bound to it]
    Obj --> M[Other methods called as obj.method()]
```
Every instance method in Python takes `self` as an explicit reminder of exactly which object's data the method is working on.

*Source (GfG): Python OOP Concepts, self in Python — https://www.geeksforgeeks.org/python/python-oops-concepts/, https://www.geeksforgeeks.org/python/self-in-python-class/*
