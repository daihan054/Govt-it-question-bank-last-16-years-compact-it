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

- **Simple idea:** you write one program, and it runs on Windows, Linux or macOS without changing a single line.
- **Technical idea:** Java source (`.java`) → `javac` → bytecode (`.class`) → JVM of that OS → native machine instructions.
- **Real-life analogy:** bytecode is like a song written in standard music notation; every country's musician (JVM) can play it on their own instrument (hardware/OS).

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

**Tools inside the JDK (GfG):**

| Tool | Job |
|---|---|
| `javac` | Java compiler — converts `.java` source into `.class` bytecode |
| `java` | Launcher — starts the JVM and runs the bytecode |
| `jar` | Packs many `.class` files into one JAR archive |
| `javadoc` | Generates HTML documentation from source comments |
| `jdb` | Debugger |

**Development workflow (step by step):**
1. Developer writes `Hello.java`.
2. `javac Hello.java` compiles it.
3. The compiler produces `Hello.class` (bytecode).
4. `java Hello` starts the JVM, which loads and runs the bytecode.

```java
class Hello {
    public static void main(String[] args) {
        System.out.println("Hello Java");   // Output: Hello Java
    }
}
```

**JDK vs JRE vs JVM — comparison table (exam favourite):**

| Aspect | JDK | JRE | JVM |
|---|---|---|---|
| Full form | Java Development Kit | Java Runtime Environment | Java Virtual Machine |
| Purpose | Develop **and** run programs | Provide a runtime environment | Execute bytecode |
| Used by | Developers | End users | Runs inside JRE |
| Contains | Dev tools + JRE | JVM + class libraries | Class loader, memory areas, execution engine |
| Has compiler (`javac`)? | Yes | No | No (only JIT to native code) |
| Platform dependent? | Yes (separate build per OS) | Yes | Yes — the JVM is platform **dependent**, bytecode is platform **independent** |

- Trap: **Java (bytecode) is platform independent, but the JVM itself is platform dependent.**
- Modern Java (11+) ships the runtime inside the JDK; a separate JRE download is no longer common (GfG).

### JVM architecture (how the JVM works)

![JVM architecture: a JVM language class enters the Class Loader, which exchanges data with JVM Memory containing the Method Area, Heap, Stack, PC Register and Native Method Stack, while the Execution Engine connects to the Native Method Interface and on to the Native Method Libraries](images/jvm-architecture-gfg.webp)

*The JVM in its three parts, and this is the diagram behind "**write once, run anywhere**". **`javac` compiles `.java` into platform-neutral bytecode (`.class`)** — the same `.class` file runs on any OS, because **only the JVM is platform-specific**. **(1) Class Loader** finds, verifies, prepares and resolves classes, in the order **Bootstrap → Extension → Application** loaders. **(2) JVM Memory (Runtime Data Areas)** — know which are shared and which are not: the **Method Area** (class metadata, static variables) and the **Heap** (all objects, where the **garbage collector** works) are **shared by every thread**; the **Stack** (one frame per method call, holding local variables), the **PC Register** and the **Native Method Stack** are **one per thread**. A `StackOverflowError` comes from the stack, an `OutOfMemoryError` from the heap. **(3) Execution Engine** runs the bytecode: the **interpreter** executes line by line (simple but slow), the **JIT compiler** spots hot code and compiles it to native machine code so it runs at full speed thereafter, and the **garbage collector** reclaims unreachable objects. The **JNI** and the **native method libraries** are the escape hatch to C/C++ code. The vocabulary question: **JDK = JRE + development tools (javac, debugger); JRE = JVM + core libraries; JVM is the engine itself.** (Diagram: GeeksforGeeks, "JVM Architecture".)*

**1. Class Loader Subsystem** — three jobs:
- **Loading:** finds the `.class` file and creates a `Class` object for it.
- **Linking:**
  - *Verification* — checks the bytecode is safe and follows JVM rules (the bytecode verifier).
  - *Preparation* — allocates memory for static variables and gives them **default** values.
  - *Resolution* — replaces symbolic references with direct memory references.
- **Initialization:** assigns the real values to static variables and runs `static { }` blocks.
- Class loader types: **Bootstrap** (core classes like `String`, prints `null` as its loader), **Extension/Platform**, and **System/Application** (your classpath).

**2. Runtime data areas (JVM memory):**

| Area | Stores | Shared? |
|---|---|---|
| Method Area | Class-level data: class name, parent, methods, static variables | Shared by all threads |
| Heap | All **objects** and arrays | Shared by all threads |
| Stack | One stack per thread; each method call = one **stack frame** (local variables, partial results) | Per thread |
| PC Register | Address of the instruction now executing | Per thread |
| Native Method Stack | Frames for native (C/C++) methods | Per thread |

**3. Execution Engine:**
- **Interpreter** — reads bytecode one instruction at a time. Slow when the same method is called again and again.
- **JIT (Just-In-Time) compiler** — compiles frequently used ("hot") bytecode into native machine code, so repeated calls run fast.
- **Garbage Collector** — destroys unreferenced objects automatically.

**4. JNI** lets Java call native C/C++ code; **5. Native Method Libraries** hold that native code.

**Advantages of the JVM (GfG):** platform independence, automatic memory management, JIT speed, security through bytecode verification, multithreading support, consistent runtime everywhere.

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

**Default values of instance/static fields:**

| Type | Default |
|---|---|
| `byte`, `short`, `int`, `long` | `0` |
| `float`, `double` | `0.0` |
| `char` | `'\u0000'` |
| `boolean` | `false` |
| Any object (String, arrays…) | `null` |

**Inheritance keywords:** a class **extends** one class (the parent is called the **superclass**, the child the **subclass**); `super(...)` calls the superclass constructor and must be the first line of the child constructor. Java has **no multiple inheritance of classes**; multiple inheritance is achieved with **interfaces**.

**Static members and the `static` keyword:**
```java
class Counter {
    static int count = 0;          // one copy shared by ALL objects
    int id;                        // one copy per object
    Counter() { count++; id = count; }
    static void show() {           // static method: no object needed
        System.out.println("Objects made: " + count);
    }
}
public class Main {
    public static void main(String[] args) {
        new Counter(); new Counter(); new Counter();
        Counter.show();            // syntax: ClassName.methodName()
    }
}
// Output: Objects made: 3
```
- A static method **cannot** use `this` or directly access instance variables.
- To store data that matters for the whole life of an object, use an **instance variable** (field).

### Wrapper classes, autoboxing and unboxing

| Primitive | Wrapper |
|---|---|
| boolean | Boolean |
| byte | Byte |
| char | Character |
| short | Short |
| int | Integer |
| long | Long |
| float | Float |
| double | Double |

- **Autoboxing:** primitive → wrapper object automatically (`Integer x = 10;`).
- **Unboxing:** wrapper → primitive automatically (`int y = x;`).
- Needed because collections like `ArrayList<Integer>` can hold only objects: `al.add(24)` autoboxes 24.

### `==` vs `equals()` (String comparison)

| Feature | `==` | `equals()` |
|---|---|---|
| Compares | Primitive values, or object **references** (memory address) | Object **contents** |
| Works with | Primitives and objects | Objects only |
| Can be overridden? | No | Yes (String, Integer override it) |

```java
String s1 = new String("GEEKS");
String s2 = new String("GEEKS");
System.out.println(s1 == s2);       // false (two different objects)
System.out.println(s1.equals(s2));  // true  (same characters)
```
- So, to check whether two String objects `str1` and `str2` hold the same text, use **`str1.equals(str2)`**.

### Operators and output-tracing tricks

| Expression | Output | Why |
|---|---|---|
| `System.out.print('D' + 'E' + 'F');` | `207` | `char + char` is **int** addition: 68 + 69 + 70 = 207 |
| `System.out.print("" + 'D' + 'E');` | `DE` | Starts with a String, so `+` means concatenation |
| `System.out.println(1 + 2 + "3");` | `33` | Left to right: 1+2=3, then "3"+"3" |
| `System.out.println("1" + 2 + 3);` | `123` | String first, so all concatenation |
| `int C=10; System.out.println(C--);` | `10` | Post-decrement prints old value, then C becomes 9 |
| `System.out.println(--C);` (C=10) | `9` | Pre-decrement changes first |
| `Math.floor(-7.4)` | `-8.0` | floor = largest value **≤** x (goes toward −∞) |
| `Math.ceil(-7.4)` | `-7.0` | ceil = smallest value **≥** x |
| `Math.round(-7.5)` | `-7` | round = floor(x + 0.5) |
| `5 / 2` and `5 % 2` | `2` and `1` | Integer division drops the fraction |

- The value closest to a double `d` while **not greater** than `d` is `Math.floor(d)`.
- `&&` is **logical AND with short-circuit** (right side skipped if left is false); `&` is **bitwise AND** (and non-short-circuit logical AND on booleans). `class` is a keyword that declares a class.
- `>>>` (unsigned right shift) **is** a Java operator; `sizeof`, `<<<` and `->` as pointer access are **not** (Java has no `sizeof`).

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

**Tracing method — use a value table:**
```java
int x = 5, y = 10;
for (int i = 0; i < 3; i++) {
    x = x + i;
    y = y - x;
}
System.out.println(x + " " + y);
```
| i | x after | y after |
|---|---|---|
| start | 5 | 10 |
| 0 | 5 | 5 |
| 1 | 6 | -1 |
| 2 | 8 | -9 |

Output: `8 -9`. Writing a table like this is the safest way to answer "trace the values before and after each method call" questions.

**Pass-by-value trap:** Java always passes **a copy** of the argument. Changing a primitive parameter inside a method does not change the caller's variable; changing an object's field through a reference copy **does** show outside.

### Recursion

A method that calls **itself**, with a **base case** to stop it, is used for problems that break down into smaller versions of themselves (factorial, Fibonacci, tree traversal).
```java
static int fib(int n) {
    if (n <= 1) return n;               // base case - stops the recursion
    return fib(n-1) + fib(n-2);         // recursive case
}
```
- Every recursive call pushes a new frame onto the **call stack**; too many calls without reaching the base case cause a `StackOverflowError`.
- So the data structure used to manage recursion is the **stack**.

Full program for "print the Fibonacci series using a recursive function":
```java
public class Fibo {
    static int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }
    public static void main(String[] args) {
        for (int i = 0; i < 10; i++)
            System.out.print(fib(i) + " ");
    }
}
// Output: 0 1 1 2 3 5 8 13 21 34
```

### Garbage collection and finalization

- An object becomes **eligible** for garbage collection when no live reference points to it. Four ways (GfG):
  1. Nullifying the reference: `obj = null;`
  2. Re-assigning the reference: `obj = new Object();`
  3. Object created inside a method — eligible after the method returns.
  4. **Island of isolation** — objects refer only to each other but nothing reachable refers to them.
- You can only **request** GC: `System.gc();` or `Runtime.getRuntime().gc();` — the JVM decides when it really runs.
- `finalize()` — legacy `Object` method called (maybe) before an object is reclaimed; deprecated since Java 9; no guarantee it runs.
- `System.runFinalization()` / `Runtime.getRuntime().runFinalization()` — **requests the JVM to run the `finalize()` methods of objects that are already waiting for finalization** (not from GfG).
- "Where is GC most likely invoked?" — when the program creates many objects and the heap gets low, i.e. right after objects become unreachable (e.g. after setting references to `null` / leaving a block or method).

### Threads, exceptions and packages, in brief

```
Thread class   : implements Runnable; start() launches a NEW thread
                 (which then calls run()); calling run() directly does NOT
                 start a new thread, it just runs like an ordinary method call
Packages        : map directly onto DIRECTORY structure on disk, so renaming
                 a package means renaming its folder too
```
- A class implementing `java.lang.Runnable` must define **`public void run()`**.
- Real `Thread` methods: `start()`, `run()`, `sleep()`, `join()`, `yield()`, `isAlive()`, `setPriority()`, `getName()`, `interrupt()`. Methods like `wait()`, `notify()` belong to **`Object`**, not `Thread`; anything like `end()` or `terminate()` is not a Thread method.
- Packages: declared with `package` as the **first statement**; imported with `import`; `java.lang` is imported automatically; packages avoid name clashes and support access control.

### Java keywords and JSP elements

- Real keywords: `abstract, boolean, break, byte, case, catch, char, class, const*, continue, default, do, double, else, enum, extends, final, finally, float, for, goto*, if, implements, import, instanceof, int, interface, long, native, new, package, private, protected, public, return, short, static, strictfp, super, switch, synchronized, this, throw, throws, transient, try, void, volatile, while` (*reserved but unused).
- **Not** keywords: `true, false, null` (literals), `sizeof`, `delete`, `friend`, `virtual`, `String`, `main`, `then`.
- **JSP page can contain:** directives `<%@ %>`, declarations `<%! %>`, scriptlets `<% %>`, expressions `<%= %>`, comments `<%-- --%>`, HTML and JSP actions (not from GfG).

### Common written programs (short solutions)

**Method returning a value + electric bill (BPDB):**
```java
static double bill(int unit) {
    double amt;
    if (unit <= 100)       amt = unit * 4.0;
    else if (unit <= 200)  amt = 100 * 4.0 + (unit - 100) * 5.50;
    else                   amt = 100 * 4.0 + 100 * 5.50 + (unit - 200) * 6.00;
    return amt;            // returns a value to the caller
}
// bill(250) = 400 + 550 + 300 = 1250.0
```

**Count vowels and consonants:**
```java
String s = "Govt Job".toLowerCase();
int v = 0, c = 0;
for (char ch : s.toCharArray()) {
    if (ch >= 'a' && ch <= 'z') {
        if ("aeiou".indexOf(ch) >= 0) v++; else c++;
    }
}
System.out.println("Vowels=" + v + " Consonants=" + c);  // Vowels=2 Consonants=5
```

**String to camel case:**
```java
String[] w = "hello world java".split(" ");
StringBuilder sb = new StringBuilder(w[0].toLowerCase());
for (int i = 1; i < w.length; i++)
    sb.append(Character.toUpperCase(w[i].charAt(0))).append(w[i].substring(1).toLowerCase());
System.out.println(sb);   // helloWorldJava
```

**Series 1 + 2 + 4 + 7 + 11 + 16 + … (difference grows by 1):**
```java
int term = 1, sum = 0;
for (int i = 0; i < n; i++) { sum += term; term += i + 1; }
```

**2D array printing:**
```java
int[][] a = {{1,2,3},{4,5,6}};
for (int i = 0; i < a.length; i++) {
    for (int j = 0; j < a[i].length; j++) System.out.print(a[i][j] + " ");
    System.out.println();
}
```

### while vs do-while

| while | do-while |
|---|---|
| Entry-controlled: condition checked **first** | Exit-controlled: condition checked **after** the body |
| Body may run **0** times | Body runs **at least once** |
| `while (c) { ... }` | `do { ... } while (c);` (semicolon needed) |

### Common exam traps & quick MCQ facts

- Java source is compiled into **bytecode** (`.class`); bytecode is "Java's machine code" for the JVM.
- JVM = **Java Virtual Machine**; it is an interpreter + JIT compiler, platform **dependent**.
- Compile, debug and run need the **JDK**.
- `new` is the operator that creates an object; valid declaration: `Box obj = new Box();`
- `extends` inherits a class; `implements` uses an interface; inherited class = **superclass**.
- Multiple inheritance in Java → through **interfaces**.
- `super` calls the superclass constructor.
- `Thread` implements **Runnable**; Runnable needs **`run()`**.
- Recursion is managed by the **stack**.
- `'D'+'E'+'F'` → **207**; `Math.floor(-7.4)` → **-8.0**; `C--` with C=10 prints **10**.
- Compare String contents with **`equals()`**, not `==`.
- Converting primitive to wrapper = **boxing** (autoboxing when automatic).
- A constructor has **no return type** (not even void) and has the class's name; it can be overloaded but not inherited.
- An abstract class **can** have constructors and concrete methods; it cannot be instantiated.
- Java has no pointers, no operator overloading, no multiple class inheritance, no `goto` use.
- A collection of objects sharing common structure and behaviour = a **class**.

### How to answer the previous questions

- **Abstract class vs interface statements:** abstract class — can have constructors, fields, concrete methods, single inheritance; interface — implemented, many allowed, methods abstract by default (default/static since Java 8).
- **"Class", "&&", "&" meaning:** class = blueprint keyword; `&&` = short-circuit logical AND; `&` = bitwise AND.
- **Java's machine code / source compiled into:** bytecode.
- **Variable for data important throughout object life:** instance variable.
- **Collection of objects with common structure/behaviour:** class.
- **Find max of array bug:** usually the max is initialised to `0` (fails for all-negative arrays) — initialise `max = arr[0]`.
- **Output-tracing MCQs/written:** build a value table line by line; watch char arithmetic, pre/post increment, integer division, String concatenation order, default values.
- **Inbuilt classes:** classes of the standard library like `String`, `Math`, `System`, `Object`, `Integer`, `Scanner`.
- **Static method call syntax:** `ClassName.methodName(args);` — write a program like `Counter` above to explain static variable and static method.
- **runFinalize / runFinalization:** requests the JVM to run pending `finalize()` methods.
- **Thread not-a-method / Runnable method:** see the Thread list; Runnable → `run()`.
- **Wrapper conversion:** boxing/autoboxing.
- **Constructor wrong statement:** "a constructor has a return type" or "can be inherited/static/abstract" is wrong.
- **Inheritance / packages / multiple inheritance:** extends, superclass, interfaces; package = folder, first statement.
- **JSP usable elements:** directives, declarations, scriptlets, expressions.
- **Not an operator / keyword lists:** pick the C/C++-only words (`sizeof`, `delete`, `friend`).
- **Math.floor / closest not greater:** `Math.floor(d)`.
- **JDK vs JRE vs JVM; platform independence; JVM architecture:** use the table and the class loader → memory areas → execution engine diagram above.
- **GC most likely invoked:** after objects become unreachable and memory runs low; `System.gc()` is only a request.
- **Programs (return value, bill, vowels, camel case, 2D array, series, Fibonacci, C# program):** use the snippets above; a C# program looks the same — `class P { static void Main() { System.Console.WriteLine("Hi"); } }`.
- **while vs do-while:** entry vs exit controlled table.

*Source (GfG): Differences Between JDK, JRE and JVM, How JVM Works – JVM Architecture — https://www.geeksforgeeks.org/java/differences-jdk-jre-jvm/, https://www.geeksforgeeks.org/jvm-works-jvm-architecture/, https://www.geeksforgeeks.org/java/how-jvm-works-jvm-architecture/, https://www.geeksforgeeks.org/java/difference-equals-method-java/, https://www.geeksforgeeks.org/java/autoboxing-unboxing-java/, https://www.geeksforgeeks.org/java/garbage-collection-java/*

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

- **Simple idea:** one name, many behaviours. GfG's example: a person is a *father* at home, an *employee* at the office and a *customer* in a shop — same person, different role depending on the situation.
- **Exam wording to recognise:** "same message sent to objects of different classes, each responds in its own way", "same operation carried out differently depending on the object", "a routine uses variables of different types at different times", "a function having more than one distinct meaning" — all of these = **polymorphism**.
- Polymorphism is one of the **four pillars** of OOP (with encapsulation, inheritance, abstraction).

![Polymorphism splits into compile-time polymorphism, achieved by method overloading, and runtime polymorphism, achieved by method overriding](images/polymorphism-gfg.webp)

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
- **Types of polymorphism / compile-time vs runtime:** draw the mermaid tree and copy the GfG comparison table.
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

## Inheritance (Types & Diamond Problem) (6, 9)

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

![Class Car extends class Vehicle and class Bus also extends Vehicle, while class Bus additionally implements the interface Fare](images/inheritance-types-gfg.webp)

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

## Encapsulation & Access Modifiers (7, 8)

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

![Encapsulation drawn as a single capsule containing two halves labelled Methods and Data, with the whole capsule labelled Class](images/encapsulation-gfg.webp)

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

## Class Design & Object-Oriented Modeling (0, 15)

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

**What this little method is really demonstrating:** a method **operates on the state of the
object it was called on**. `c1.translate(2,3)` moves `c1` and leaves every other circle
alone, because each object has **its own copy of the instance fields** — `this` is the hidden
parameter that tells the method which object it is working for.

Two design points worth stating in an answer. The fields are **`private`**, so the only way
to move a circle is through this method — which is what lets the class **guarantee that
`radius` is never corrupted by a move**. And `translate` **mutates** the object rather than
returning a new one; the alternative (an **immutable** design, returning a brand-new `Circle`)
is safer in concurrent code, which is why `String` in Java is immutable.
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

![One class named Car at the top with arrows down to three objects named BMW, Mercedes and Audi, labelled Class and Objects respectively](images/oop-class-object-gfg.webp)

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

![Constructors in Java divided into default constructor, parameterized constructor, private constructor and copy constructor](images/constructor-gfg.webp)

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

## Exception Handling (6, 4)

An **exception** is an unwanted or unexpected event that disrupts a program's normal instruction flow (dividing by zero, reading a missing file, an invalid array index). **Exception handling** lets a program detect and respond to it gracefully, instead of crashing.

- **Simple idea:** while driving, a flat tyre is an *exception*. You do not abandon the car on the road (crash); you stop, change the tyre (handle), and continue the journey.
- **Why it exists:** without it, one bad input kills the whole program and the user sees a stack trace. With it, the program can show a message, retry, use a default, or close resources properly.

### Exception hierarchy (Java)

```
                 Throwable
                /         \
         Exception        Error
         /       \            \
 IOException   RuntimeException   OutOfMemoryError,
 SQLException   /     |      \     StackOverflowError
 (checked)  Arithmetic  NullPointer  ArrayIndexOutOfBounds
             (unchecked exceptions)
```
- Everything that can be thrown derives from **`Throwable`**.

| Type | Checked when | Must handle? | Examples |
|---|---|---|---|
| **Checked** | Compile time | Yes — catch or declare with `throws` | `IOException`, `SQLException`, `FileNotFoundException`, `ClassNotFoundException` |
| **Unchecked** (RuntimeException) | Run time | No (optional) | `ArithmeticException`, `NullPointerException`, `ArrayIndexOutOfBoundsException`, `NumberFormatException` |
| **Error** | Run time | Not meant to be caught | `OutOfMemoryError`, `StackOverflowError` |
| **User-defined** | Your choice | Depends on parent class | `class InsufficientFundsException extends Exception` |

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
Output:
```
Cannot divide by zero: / by zero
This always runs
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
- `finally` may **not** run only if the JVM stops: `System.exit()`, JVM crash, or an infinite loop inside try (GfG).
- Order catch blocks from **most specific to most general** (`ArithmeticException` before `Exception`), otherwise the compiler reports "unreachable catch block".

**Five Java keywords for exceptions:** `try`, `catch`, `finally`, `throw`, `throws`.
- The keyword that marks "a block of code to be tested for exceptions" / "prefaces code likely to cause an error" is **`try`**.

### How the JVM handles an exception (step by step, GfG)

1. An exception occurs inside a method; the JVM creates an **exception object** (name, description, program state).
2. The run-time system searches the **call stack** for a matching handler, starting from the current method and moving backward to the callers.
3. If a matching `catch` is found, control jumps there.
4. If none is found, the **default handler** prints the stack trace and **terminates** the program.

```java
try {
    // code that might fail
} catch (ArithmeticException e) {     // most specific catch FIRST
    // runs only if that exception was thrown
} catch (Exception e) {               // general catch LAST
} finally {
    // ALWAYS runs - exception or not, even after a return
}
```

| Keyword | What it does |
|---|---|
| **`try`** | wraps the risky code |
| **`catch`** | handles **one type** of exception; a block may have several, and the **most specific must come first** or the compiler rejects it as unreachable |
| **`finally`** | **always executes** — used to release resources; it even runs after a `return` in the try |
| **`throw`** | **raises** an exception explicitly: `throw new ...` — one object |
| **`throws`** | **declares** in the method signature that it may raise one — passing the duty to the caller |

**Checked vs unchecked is the heart of the topic.** **Checked** exceptions are checked **at
compile time** and **must** be caught or declared with `throws` — `IOException`,
`SQLException`, `ClassNotFoundException`; they represent conditions a correct program should
anticipate. **Unchecked** exceptions extend **`RuntimeException`** and are **not** checked
by the compiler — `NullPointerException`, `ArrayIndexOutOfBoundsException`,
`ArithmeticException`, `NumberFormatException`; they usually indicate a **programming bug**.

**The hierarchy:** `Throwable` splits into **`Exception`** (recoverable, catch it) and
**`Error`** (**do not catch** — `OutOfMemoryError`, `StackOverflowError` mean the JVM itself
is in trouble). Why handle exceptions at all: the program **continues in a controlled way
instead of crashing**, and the error-handling code stays **separate from the normal logic**.
Modern code prefers **try-with-resources**, which closes the resource automatically and
removes most `finally` blocks.
Whether or not something goes wrong inside `try`, the `finally` block is the one guaranteed to run — which is exactly why cleanup code belongs there.

**Multiple catch example:**
```java
public class Demo {
    public static void main(String[] args) {
        int[] a = new int[3];
        try {
            a[5] = 10 / 2;                  // index 5 is out of range
        } catch (ArithmeticException e) {
            System.out.println("Math error");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Bad index: " + e.getMessage());
        } finally {
            System.out.println("Done");
        }
    }
}
```
Output:
```
Bad index: Index 5 out of bounds for length 3
Done
```

### Exception vs Error

```
Exception : a problem the PROGRAM may reasonably want to catch and recover
            from (e.g. a bad user input, a missing file)
Error      : a SERIOUS problem the program usually cannot recover from
            (e.g. running out of memory, a stack overflow)
```

| Feature | Exception | Error |
|---|---|---|
| Meaning | Disruption the program can handle | Serious JVM/system problem |
| Package/class | `java.lang.Exception` | `java.lang.Error` |
| Recoverable? | Yes, with try-catch | Usually no |
| Caused by | Mostly the application code / input | Mostly the environment (JVM, memory) |
| Checked/unchecked | Both kinds exist | Always unchecked |
| Examples | `IOException`, `ArithmeticException` | `OutOfMemoryError`, `StackOverflowError` |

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
| Count | Throws one exception at a time | Can list several: `throws IOException, SQLException` |
| Mainly for | Custom/explicit exceptions | Checked exceptions propagation |

**Program showing both + a user-defined exception:**
```java
class InsufficientFundsException extends Exception {
    InsufficientFundsException(String msg) { super(msg); }
}
class Account {
    private double balance = 1000;
    void withdraw(double amt) throws InsufficientFundsException {   // throws: declares
        if (amt > balance)
            throw new InsufficientFundsException("Balance too low");  // throw: raises
        balance -= amt;
    }
}
public class Main {
    public static void main(String[] args) {
        try {
            new Account().withdraw(5000);
        } catch (InsufficientFundsException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
// Output: Error: Balance too low
```

**Printing exception information (GfG):** `e.printStackTrace()` (name + message + location/stack), `e.toString()` (name: message), `e.getMessage()` (message only).

### Exception handling in C++

- Keywords: `try`, `catch`, `throw`. Any type can be thrown (int, char*, objects).
```cpp
#include <iostream>
using namespace std;
int main() {
    int n = 10, m = 0;
    try {
        if (m == 0) throw "Division by zero";
        cout << "Answer: " << n / m;
    } catch (const char* msg) {
        cout << "Error: " << msg;          // Output: Error: Division by zero
    }
}
```
- **`catch(...)`** catches **any** exception (catch-all).
- Standard exceptions derive from `std::exception`: `runtime_error`, `logic_error`, `out_of_range`, `invalid_argument`, `overflow_error`; `what()` returns the message.
- **Stack unwinding:** while the exception travels up, local objects are destroyed (their destructors run).
- C++ has **no `finally`**; cleanup is done by destructors (RAII).
- Old-style alternative to `throw`: **return an error code** with `return` (C style) — so the statement that can replace `throw` is **`return`** (not from GfG).

### Exceptions and debugging

How exception handling helps debugging:
1. The **stack trace** shows the exception type, message, and the exact file/line and call chain where it happened.
2. Specific exception types (`NullPointerException` vs `NumberFormatException`) tell you **what kind** of bug occurred.
3. Logging inside `catch` records the program state at the moment of failure.
4. Custom exceptions with clear messages point directly to broken business rules.
5. `assert` and re-throwing with context help isolate where bad data entered.

### Why exception handling matters

```
Prevents abnormal termination - the program can recover or fail gracefully
Separates error-handling code from the normal logic, keeping both readable
Lets different problems be handled differently (several catch blocks)
```
- Also: propagates errors up the call stack automatically; groups error types in a hierarchy; ensures resources are released (`finally`, try-with-resources).

**try-with-resources (Java 7+):** resources that implement `AutoCloseable` are closed automatically.
```java
try (BufferedReader br = new BufferedReader(new FileReader("a.txt"))) {
    System.out.println(br.readLine());
} catch (IOException e) {
    System.out.println("File problem");
}
```

### InputStream methods (MCQ helper)

`InputStream` has: `read()`, `read(byte[])`, `skip(long)`, `available()`, `close()`, `mark(int)`, `reset()`, `markSupported()`. It does **not** have `write()` or `flush()` — those belong to `OutputStream` (not from GfG).

### Common exam traps & quick MCQ facts

- Block tested for exceptions = **`try`**; always-executing block = **`finally`**.
- `throw` raises; `throws` declares.
- Root class = **`Throwable`**; two children = `Exception` and `Error`.
- Checked = compile time (`IOException`); unchecked = run time (`ArithmeticException`, `NullPointerException`).
- `10 / 0` (int) → `ArithmeticException`; `10.0 / 0` → `Infinity` (no exception).
- Only one catch block runs per exception; specific before general.
- C++ catch-all = `catch(...)`; C++ has no `finally`.
- We handle exceptions to **prevent abnormal termination** and keep the normal flow.
- `finally` is skipped only by `System.exit()` / JVM crash.

### How to answer the previous questions

- **What is exception / used for debugging (BPSC):** definition + flat-tyre analogy + debugging 5-point list (stack trace).
- **Exception vs error in Java (SPCB):** use the 6-row table + hierarchy diagram.
- **Exception handling with example (SPCB):** try-catch-finally program with output + JVM steps.
- **throw vs throws (Pubali):** table + InsufficientFundsException program.
- **MCQs:** `try` (tested block / preface keyword), `finally`, `write()`/`flush()` not in InputStream, `return` replaces throw in C++, "to prevent abnormal termination" (why handle).

*Source (GfG): Java Exception Handling, throw and throws in Java — https://www.geeksforgeeks.org/java/exceptions-in-java/, https://www.geeksforgeeks.org/java/throw-throws-java/, https://www.geeksforgeeks.org/cpp/exception-handling-c/*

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

- **Simple idea:** your house is locked (private). You give a spare key to one trusted friend. The friend is not a family member (not a member function), but can still enter. Only **you** can give the key — the friend cannot take it.
- **Why it exists:** sometimes a function naturally works on **two classes at once**, or needs the left operand to be something else (like `cout`). Making it a member of one class doesn't fit, and adding public getters for everything would weaken hiding even more. `friend` gives a narrow, explicit exception.
- `friend` is a **C++ keyword**. Java, C# and Python have **no** friend functions (Java's closest idea is package-private/default access).

### Syntax and how it works (step by step)

1. Inside the class, write the prototype with the `friend` keyword: `friend return_type name(params);`
2. The declaration can be placed in the **public, protected or private** section — it makes no difference.
3. Define the function **outside** the class like a normal function — **no** `friend` keyword and **no** `ClassName::` prefix.
4. Call it like a normal function: `name(obj)` — **not** `obj.name()`.
5. Because it is not a member, it has **no `this` pointer**; it must receive the object as a parameter and use `obj.member`.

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
- (A friend function *may* also be defined inline inside the class body, as in the `operator<<` example below — it is still a non-member.)

### Types of friends (GfG)

**1. Global function as friend:**
```cpp
#include <iostream>
using namespace std;
class base {
private:   int private_variable;
protected: int protected_variable;
public:
    base() { private_variable = 10; protected_variable = 99; }
    friend void friendFunction(base& obj);
};
void friendFunction(base& obj) {
    cout << "Private: " << obj.private_variable << endl;
    cout << "Protected: " << obj.protected_variable;
}
int main() { base object1; friendFunction(object1); }
```
Output:
```
Private: 10
Protected: 99
```

**2. Member function of another class as friend:** `friend void GFG::GFG_Function(base&);` — only that one method of `GFG` gets access. Needs a forward declaration `class base;`.

**3. One function friend of multiple classes:**
```cpp
class ABC;                                  // forward declaration
class XYZ {
    int x;
public:
    void set_data(int a) { x = a; }
    friend void max(XYZ, ABC);
};
class ABC {
    int y;
public:
    void set_data(int a) { y = a; }
    friend void max(XYZ, ABC);
};
void max(XYZ t1, ABC t2) { cout << (t1.x > t2.y ? t1.x : t2.y); }
int main() {
    ABC _abc; XYZ _xyz;
    _xyz.set_data(20); _abc.set_data(35);
    max(_xyz, _abc);                        // Output: 35
}
```
- This is the classic reason for a friend function: comparing private data of two **different** classes.

**4. Friend class:** `friend class GFG;` inside `Geeks` — **every** member function of `GFG` can access `Geeks`'s private and protected members. Output in GfG's example: `Private: 10` / `Protected: 99`.

### Solved written question — `isneg()` friend (BPSC 2025)

Given:
```cpp
class myclass {
    int num;
public:
    myclass(int x) { num = x; }
};
```
Add a friend `isneg()` that returns true if `num` is negative:
```cpp
#include <iostream>
using namespace std;
class myclass {
    int num;
public:
    myclass(int x) { num = x; }
    friend bool isneg(myclass ob);          // 1. declare as friend
};
bool isneg(myclass ob) {                    // 2. define outside, no friend/no ::
    return ob.num < 0;                      // 3. may read private num
}
int main() {
    myclass a(10), b(-10);
    cout << (isneg(a) ? "a is negative" : "a is not negative") << endl;
    cout << (isneg(b) ? "b is negative" : "b is not negative") << endl;
}
```
Output:
```
a is not negative
b is negative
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
// Point p(3, 4); cout << p;   -> (3, 4)
```
Other uses: functions that operate on objects of two classes (like `max(XYZ, ABC)`), binary operators where the left operand is a built-in type (`2 * obj`), and tightly-coupled helper classes (e.g. a `LinkedList` friend of `Node`).

### Friend function vs member function

| Point | Member function | Friend function |
|---|---|---|
| Belongs to class? | Yes | No |
| Called as | `obj.f()` | `f(obj)` |
| `this` pointer | Yes | No |
| Access to private | Yes | Yes (granted) |
| Inherited | Yes | No |
| Can access several classes' privates | Only its own class | Yes, if befriended by each |
| Defined with `ClassName::` outside | Yes | No |
| Can be virtual | Yes | No |

### Advantages and disadvantages

```
Advantages    : grants access without forcing inheritance or writing a
                 public getter for every field; essential for operator
                 overloading of << and >>

Disadvantages : weakens encapsulation and data hiding if overused; creates
                 a strong, one-directional dependency between the friend
                 and the class it is granted access to
```

| Advantages (GfG) | Disadvantages (GfG) |
|---|---|
| Access to private/protected data when truly needed | Overuse breaks data hiding and encapsulation |
| Lets two or more classes cooperate (one function for many classes) | Strong dependency (tight coupling) between friend and class |
| Needed for some operator overloading (`<<`, `>>`) | Friendship is not inherited — derived classes must re-declare |
| Flexible access without inheritance | Changing private members forces changes in friend code |
| Can be declared anywhere in the class (public/private) | Not a member, so no `this`, cannot be virtual; must get object as argument |

```cpp
class Box {
    int width;                               // private
public:
    friend void show(Box b);                 // GRANTED access by the class itself
};

void show(Box b) { cout << b.width; }        // legal - it is a friend
void other(Box b) { cout << b.width; }       // ERROR - width is private
```

| Point | Detail |
|---|---|
| What it is | a function that is **not a member** of the class but may access its **private and protected** members |
| Who grants it | **the class itself**, with the `friend` keyword — access is **given, never taken** |
| Is it a member? | **no** — it is not called with `obj.func()`, and it has **no `this` pointer** |
| Inherited? | **no** |
| Mutual? | **no** — friendship is **not symmetric and not transitive**: A's friend B does not make B's friend C a friend of A |
| Also possible | a **friend class**, where every method of that class gets access |

**Why it exists**, since it appears to break encapsulation: some operations are naturally
**symmetric between two objects or two classes** and belong to neither. **Operator
overloading** is the standard case — for `2 * myObject` the left operand is not an object,
so a member function cannot work and a friend `operator*` is the only option. The same
applies to `operator<<` for `cout`, whose left operand is an `ostream`.

**The exam line:** friendship is a **deliberate, explicit exception** granted by the class
itself, so it **bends encapsulation rather than breaking it** — nothing outside can seize
access. Still, overusing `friend` increases coupling, so it should be rare. **Java has no
`friend` keyword**; the nearest equivalent is **package-private** (default) access.
Declaring a function a friend is an explicit, one-time exception the class grants — an ordinary outside function still cannot touch the private data at all.

### Common exam traps & quick MCQ facts

- Friend function is **not a member** of the class, yet can access private and protected members.
- Declared with the keyword **`friend`** inside the class; defined outside without `friend` and without `::`.
- Called **without** an object and dot: `f(obj)`.
- Has **no `this` pointer**.
- Friendship is **not mutual, not transitive, not inherited**.
- Can be declared in any section (public/private/protected) — same effect.
- A **friend class** gives all its member functions access.
- `<<` and `>>` overloads are usually friends.
- Friend functions cannot be `virtual`; they **can** be friends of several classes at once.
- Java has no friend keyword.

### How to answer the previous questions

- **What is a friend function + add `isneg()` (BPSC 2025):** definition + 5 syntax steps + the full `isneg` program with output.
- **Friend function — advantages and disadvantages (NTRCA 2019, 2024; answer may be in Bangla):** definition, Box example, then the advantages/disadvantages table; mention properties (not symmetric/transitive/inherited).

*Source (GfG): Friend Class and Function in C++ — https://www.geeksforgeeks.org/cpp/friend-class-function-cpp/*

**Previous Written questions:**
- **(b) What is friend function? Given the following class, show how to add a friend function, named isneg() that takes one parameter of type myclass and return true if num is negative and false otherwise.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 68-69]]*
- **(b) What is friend function? Given the following class, show how to add a friend function, named isneg() that takes one parameter of type myclass and return true if num is negative and false otherwise.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1355 (ET: N/A)]*
- **(ক) Friend Function কী? উহার সুবিধা অসুবিধাগুলো লিখুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 408 (ET: N/A)]*
- **(খ) Friend Function কী? উহার সুবিধা ও অসুবিধা গুলো লিখুন?** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1086 (ET: N/A)]*

## Interfaces & Abstract Classes (0, 2)

Both **interfaces** and **abstract classes** are tools for **abstraction** — showing what a class can do without necessarily saying how — but they work differently and suit different situations.

- **Simple idea:** an **interface** is a *job contract* ("whoever takes this job must be able to drive, brake and change gear"); an **abstract class** is a *half-built house* — walls and roof are ready (shared code), but each buyer must finish the rooms (abstract methods).
- **Why they exist:** to write code against a general type (`Shape`, `Drawable`) so that new concrete classes can plug in later without changing the old code.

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
**Rules of abstract classes:**
1. Declared with the `abstract` keyword.
2. **Cannot create objects** (`new Shape()` is a compile error) — but you can declare references: `Shape s = new Circle();`.
3. Can have abstract **and** concrete methods, fields, constructors, static methods, `final` methods.
4. An abstract method has **no body** and ends with `;`.
5. If a class has even **one** abstract method, the class **must** be declared abstract.
6. A subclass must implement **all** abstract methods, or itself be declared abstract.
7. `abstract` cannot be combined with `final`, `static` or `private` on a method (they cannot be overridden).

**GfG example with output:**
```java
abstract class Shape {
    abstract double area();
    void display() { System.out.println("This is a shape"); }
}
class Circle extends Shape {
    int radius = 5;
    @Override double area() { return 3.14 * radius * radius; }
}
public class Main {
    public static void main(String[] args) {
        Shape shape = new Circle();            // parent reference, child object
        shape.display();
        System.out.println("Area of Circle: " + shape.area());
    }
}
```
Output:
```
This is a shape
Area of Circle: 78.5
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
**Rules of interfaces (GfG):**
- Variables are implicitly **`public static final`** (constants) and must be initialised.
- Methods are implicitly `public abstract`; Java 8 added **default** and **static** methods; Java 9 added **private** methods.
- No constructors, no instance state.
- A class **implements** an interface; an interface **extends** other interfaces (even several); an interface can never extend/implement a class.
- A class can `extends` one class **and** `implements` many interfaces: `class A extends B implements C, D`.
- The implementing method must be `public` (you cannot reduce visibility).

**Multiple inheritance through interfaces (GfG):**
```java
interface Add { int add(int a, int b); }
interface Sub { int sub(int a, int b); }
class Cal implements Add, Sub {
    public int add(int a, int b) { return a + b; }
    public int sub(int a, int b) { return a - b; }
}
// Cal x = new Cal();
// x.add(2, 1) -> Addition : 3
// x.sub(2, 1) -> Subtraction : 1
```

**Default, static and private interface methods:**
```java
interface Vehicle {
    private void startEngine() { System.out.println("Engine started."); }  // Java 9
    default void drive() { startEngine(); System.out.println("Vehicle is now driving."); } // Java 8
    static void info() { System.out.println("Vehicle interface"); }        // Java 8, call Vehicle.info()
}
class Car implements Vehicle { }
// new Car().drive();  -> Engine started. / Vehicle is now driving.
```
- **Functional interface:** exactly one abstract method (e.g. `Runnable`, `Comparator`), can be used with lambdas; marked `@FunctionalInterface`.
- **Marker interface:** no methods at all, just "tags" a class (e.g. `Serializable`, `Cloneable`) (not from GfG).

### Comparison

| Point | Abstract class | Interface |
|---|---|---|
| Instantiable | `No` | `No` |
| Method bodies | Both abstract and concrete methods | Traditionally none (Java 8+: default/static allowed) |
| Fields | Any kind | Only `public static final` constants |
| Constructor | `Yes` | `No` |
| A class may have | Only ONE abstract superclass | ANY NUMBER of interfaces |
| Use when | Classes share significant common code | Unrelated classes must promise the same capability |

**More rows from GfG's table:**

| Feature | Abstract class | Interface |
|---|---|---|
| Keyword to use it | `extends` | `implements` |
| Access modifiers of members | private, protected, public, default | public (private methods from Java 9) |
| State (instance variables) | Yes | No |
| `final` methods | Allowed | Not allowed |
| Inheritance model | Single | Multiple |
| What subclass must override | Only abstract methods | All abstract methods |
| Coupling | Tighter | Looser |
| Abstraction level | 0–100% (partial) | Up to 100% (full, classically) |
| Use when | Classes are **closely related** (share code) | Classes are **unrelated** but share behaviour |

- **A class with at least one pure virtual function (`virtual double area() = 0;`) is C++'s equivalent of an abstract class** — it cannot be instantiated, and every concrete subclass must implement that function.
- Since every interface method is (traditionally) abstract, an abstract class **can implement** an interface only partially, leaving the rest for its own subclasses to complete.
- C++ has no `interface` keyword; a class containing **only** pure virtual functions acts as an interface.

```cpp
class Shape {                       // abstract class in C++
public:
    virtual double area() = 0;      // pure virtual function
    virtual ~Shape() {}
};
class Square : public Shape {
    double s;
public:
    Square(double x) : s(x) {}
    double area() override { return s * s; }
};
// Shape* p = new Square(4); cout << p->area();  -> 16
```

![Side by side: an abstract class Shape extended by Circle and Rectangle, and an interface Drawable implemented by Circle and Rectangle](images/abstract-class-gfg.webp)

*Both let you program against a general type while the specifics vary — the difference is **`extends` versus `implements`**, and what each one is allowed to carry.

| | **Abstract class** | **Interface** |
|---|---|---|
| Keyword | `extends` | `implements` |
| How many per class | **only one** | **as many as you like** |
| Can hold fields? | **yes**, any kind, including state | only **`public static final` constants** |
| Method bodies | **yes** — abstract *and* concrete methods | abstract only (plus **`default` and `static`** since Java 8) |
| Constructor | **yes** | **no** |
| Access modifiers | any | members are implicitly **`public`** |

**When to use which:** an **abstract class** is for classes that are genuinely **related and share code** — `Shape` can hold a `colour` field and a working `describe()` that every shape inherits. An **interface** is for a **capability that unrelated classes may have** — `Drawable`, `Comparable`, `Serializable`; a `Circle` and a `Button` share nothing but both can be drawn. The deciding rule is the "only one" row: since a class may implement **many** interfaces but extend **one** class, interfaces are how Java gets the benefit of multiple inheritance **without the diamond problem**. Note also that **neither can be instantiated** — `new Shape()` is a compile error — and a class that does not implement every abstract method **must itself be declared abstract**. (Diagram: GeeksforGeeks, "Difference between Abstract Class and Interface in Java".)*
An interface promises *what* a class can do with no code of its own to share; an abstract class can promise the same thing while also sharing real, working code with its subclasses.

### Solved written question — abstract Player, Bowler, Batsman (Janata Bank)

```java
abstract class Player {
    protected String name;
    Player(String name) { this.name = name; }      // constructor in abstract class
    abstract double average();                      // abstract method
    public String toString() {                      // "string function" showing type
        return name + " (" + getClass().getSimpleName() + ")";
    }
}
class Batsman extends Player {
    private int runs, matches;
    Batsman(String name, int runs, int matches) {
        super(name);                                // calls Player constructor
        this.runs = runs; this.matches = matches;
    }
    double average() { return matches == 0 ? 0 : (double) runs / matches; }
}
class Bowler extends Player {
    private int wickets, matches;
    Bowler(String name, int wickets, int matches) {
        super(name); this.wickets = wickets; this.matches = matches;
    }
    double average() { return matches == 0 ? 0 : (double) wickets / matches; }
}
public class Main {
    public static void main(String[] args) {
        Player p = new Batsman("Tamim", 1200, 30);
        System.out.println(p + " average run: " + p.average());
    }
}
```
Output:
```
Tamim (Batsman) average run: 40.0
```
- Explanation: `Player` cannot be instantiated; its constructor still runs via `super(name)`; `average()` is decided at run time (runtime polymorphism).

### Solved — class/interface implementation (BCIC)

```java
interface Payable { double pay(); }
abstract class Employee implements Payable {      // abstract class partially implements
    protected String name;
    Employee(String n) { name = n; }
}
class FullTime extends Employee {
    private double salary;
    FullTime(String n, double s) { super(n); salary = s; }
    public double pay() { return salary; }         // completes the interface
}
// Payable e = new FullTime("Rina", 50000); System.out.println(e.pay());  -> 50000.0
```

### Common exam traps & quick MCQ facts

- Neither an abstract class nor an interface can be instantiated (0 instances), but both can be **reference types**.
- Abstract class **can** have constructors; interface **cannot**.
- Interface fields are `public static final` by default; methods `public abstract` by default.
- A class can extend **one** class but implement **many** interfaces → Java's route to multiple inheritance.
- Interface extends interface (`extends`, several allowed); class implements interface.
- An abstract class may have **zero** abstract methods (still cannot be instantiated).
- `abstract` + `final` together = compile error.
- Java 8: default + static interface methods; Java 9: private interface methods.
- C++ abstract class = class with at least one **pure virtual function** (`= 0`).
- Abstract class gives **partial** abstraction; interface gives **full** abstraction (classic answer).

### How to answer the previous questions

- **Class/interface implementation of code (BCIC):** write an interface, a class (or abstract class) that implements it, and a `main` using an interface reference — e.g. `Payable`/`FullTime` or `Drawable`/`Rectangle`.
- **Abstract Player with Bowler and Batsman (Janata):** copy the Player program: abstract method `average()`, constructor, `toString()` display, Batsman with runs/matches, output shown.
- **Any "abstract class vs interface" theory part:** use both comparison tables + "when to use which".

*Source (GfG): Difference Between Abstract Class and Interface in Java — https://www.geeksforgeeks.org/java/difference-between-abstract-class-and-interface-in-java/, https://www.geeksforgeeks.org/java/interfaces-in-java/*

**Previous Written questions:**
- **Class/Interface implementation of code?** *[BCIC Assistant Programmer 14.02.2025 compact it 1329 (ET: BUET)]*
- **An Abstract class Player with two sub classes Bowler and Batsman, Abstract class has one abstract method average, also have constructor and a string function that display name bowler or batsman. Batsman class implement abstract function average and display result, Batsman class have run and number match data. Now write a Java Program and show Batsman average run.** *[Janata Bank Assistant System Administrator 2021 compact it 940 (ET: N/A)]*

## Composition vs Inheritance (Has-A vs Is-A) (0, 0)

This bank already tests inheritance heavily and briefly mentions composition as a related MCQ answer; a dedicated compare-and-contrast question is a very plausible next step, especially since modern interviews favour this exact topic.

- **Simple idea:** there are two ways to reuse another class's code. You can **become** a kind of it (inheritance: "a Dog *is an* Animal"), or you can **own** one and use it (composition: "a Car *has an* Engine").
- **Real-life analogy:** a smartphone doesn't *inherit* from a camera; it *contains* a camera module. If a better camera comes out, you swap the module — the phone design stays the same. That is composition.
- **MCQ link:** "Which feature lets a programmer use an object of one class inside another class?" → **composition** (also called **containership** in C++ books).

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

**How to decide (step by step):**
1. Say the sentence "X **is a** Y". If it is always true for every X (a Savings Account *is an* Account), inheritance may fit.
2. Say "X **has a** Y". If that sounds right (a Car *has an* Engine, a Library *has* Books), use composition/aggregation.
3. Check substitution: can an X be used **everywhere** a Y is expected without surprises? If not, don't inherit.
4. If you only need some of Y's behaviour, compose and **delegate** (call the contained object's methods).

### Inheritance example (GfG)

```java
class A {
    int a, b;
    public void add(int x, int y) {
        a = x; b = y;
        System.out.println("addition of a + b is:" + (a + b));
    }
}
class B extends A {                     // B IS-A A
    public void sum(int x, int y) { add(x, y); }   // reuses inherited add()
    public static void main(String[] args) {
        B b1 = new B();
        b1.sum(5, 6);                   // Output: addition of a + b is:11
    }
}
```

### Composition example (GfG — Library has Books)

```java
import java.util.*;
class Book {
    public String title, author;
    Book(String t, String a) { title = t; author = a; }
}
class Library {
    private final List<Book> books = new ArrayList<>();   // Library HAS-A list of Books
    public void add(Book b) { books.add(b); }
    public List<Book> getTotalBooksInLibrary() { return books; }
}
class Main {
    public static void main(String[] args) {
        Library library = new Library();
        library.add(new Book("Effective Java", "Joshua Bloch"));
        library.add(new Book("Thinking in Java", "Bruce Eckel"));
        for (Book bk : library.getTotalBooksInLibrary())
            System.out.println("Title : " + bk.title + " and Author : " + bk.author);
    }
}
```
Output:
```
Title : Effective Java and Author : Joshua Bloch
Title : Thinking in Java and Author : Bruce Eckel
```
- `Library` does **not** extend anything; it reuses `ArrayList` and `Book` by holding them.

### Association, aggregation and composition (the "has-a" family)

| Feature | Association | Aggregation | Composition |
|---|---|---|---|
| Relationship | General "uses-a" | "Has-a" (weak) | "Part-of" (strong) |
| Lifecycle | Independent | Independent — part can live without whole | **Dependent** — part dies with whole |
| Ownership | None | Shared | Exclusive |
| Strength | Weak | Moderate | Strong |
| Example (GfG) | Teacher–Student, Bank–Employee | Library–Books, Department–Students | Car–Engine, House–Rooms |
| UML symbol (not from GfG) | Plain line | Line with **hollow** diamond at the whole | Line with **filled** diamond at the whole |

- **Association** can be **unidirectional** (one class knows the other) or **bidirectional** (both know each other).
- **Aggregation** example: if a Department is closed, its Students still exist (they move elsewhere).
- **Composition** example: if a House is demolished, its Rooms are gone too — rooms are created inside the house:
```java
class Room { String name; Room(String n) { name = n; } }
class House {
    private final List<Room> rooms = new ArrayList<>();
    House() {                                  // rooms created BY the house
        rooms.add(new Room("Living Room"));
        rooms.add(new Room("Bedroom"));
        rooms.add(new Room("Kitchen"));
        rooms.add(new Room("Bathroom"));
    }
    int count() { return rooms.size(); }
}
// new House().count()  -> Total Rooms: 4
```

![UML class diagram relationship arrows: composition drawn with a filled diamond, aggregation with a hollow diamond, directed association and association as plain arrows and lines, usage and dependency as dashed arrows, and generalization and realization as arrows with hollow triangle heads](images/uml-relationships-gfg.webp)

*The arrowheads are the notation you are expected to read, and each one encodes a different strength of relationship.

| Relationship | Arrow | Meaning | Example |
|---|---|---|---|
| **Generalization** (**is-a**) | hollow **triangle**, solid line | inheritance — `extends` | **Dog is-a Animal** |
| **Realization** | hollow triangle, **dashed** line | `implements` an interface | `Circle` realizes `Drawable` |
| **Composition** (**has-a**, strong) | **filled** diamond | the part **cannot exist without the whole** and dies with it | **Car has-a Engine**; House–Room |
| **Aggregation** (**has-a**, weak) | **hollow** diamond | the part **can outlive the whole** | **Library has-a Book** — the books survive the library closing |
| **Association** (**uses-a**) | plain line or arrow | the two simply interact | **Teacher–Student** |
| **Dependency** | **dashed** arrow | one merely *uses* the other transiently, e.g. as a parameter | a class using a utility |

**The design lesson is "favour composition over inheritance"**, and the reason is coupling. Inheritance is the **tightest** relationship: the subclass inherits everything, so a change in the parent can break children that never asked for it, and the binding is fixed at **compile time**. Composition holds another object as a **field**, so only the methods you deliberately expose are affected, and the component can be **swapped at run time**. The honest test is the sentence itself: use inheritance only when **"a B genuinely is an A"**; if you are tempted to inherit merely to reuse some code, that is a **has-a**, and the field is the right answer. (Diagram: GeeksforGeeks, "UML Class Diagrams".)*
"Is-a" is a hierarchy relationship built with `extends`; "has-a" is a containment relationship built by simply storing one object inside another.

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

**Extra rows from GfG's comparison:**

| Aspect | Inheritance | Composition |
|---|---|---|
| Reuse from many classes | Cannot extend more than one class (Java) | Can hold objects of many classes |
| Testing | Child needs the parent class to test | Each class can be tested independently |
| `final` classes | Cannot extend a `final` class | Can still reuse a `final` class by holding it |
| Change at runtime | No | Yes |

**Runtime swapping — the key advantage, shown in code:**
```java
interface Engine { void start(); }
class PetrolEngine implements Engine { public void start() { System.out.println("Petrol engine starts"); } }
class ElectricEngine implements Engine { public void start() { System.out.println("Electric motor hums"); } }
class Car {
    private Engine engine;
    Car(Engine e) { engine = e; }
    void setEngine(Engine e) { engine = e; }    // swap at runtime
    void drive() { engine.start(); }
}
// Car c = new Car(new PetrolEngine()); c.drive();   -> Petrol engine starts
// c.setEngine(new ElectricEngine());  c.drive();   -> Electric motor hums
```
With inheritance you would need `PetrolCar` and `ElectricCar` subclasses, and a car could never change its engine type.

**The fragile base class problem:** a small change in a parent class (e.g. a method calling another overridable method) can silently break many subclasses. Composition limits this risk because the user only depends on the public interface.

- The standard modern advice, "prefer composition over inheritance," does not mean inheritance is wrong — only that it should be reserved for genuine **is-a** relationships, while **has-a** relationships should default to composition.

### Advantages / disadvantages summary

| | Inheritance | Composition |
|---|---|---|
| Advantages | Less code for true subtypes; enables polymorphism directly; simple to write | Flexible, loosely coupled, testable, works with final classes, reuse from many classes |
| Disadvantages | Tight coupling, fragile hierarchies, single class inheritance only (Java), exposes protected internals | More forwarding (delegation) code; more objects to manage; polymorphism needs interfaces |

### Common exam traps & quick MCQ facts

- Inheritance = **is-a**; composition/aggregation = **has-a**; association = **uses-a**.
- Using an object of a class inside another class = **composition** (containership).
- Composition = strong (part dies with whole); aggregation = weak (part survives).
- UML: filled diamond = composition; hollow diamond = aggregation; hollow triangle arrow = inheritance (generalisation).
- "Prefer composition over inheritance" is a Gang-of-Four design principle.
- You can reuse a `final` class only by composition.
- Composition supports changing behaviour at **run time**; inheritance fixes it at **compile time**.
- Delegation = composition + forwarding calls to the contained object.

### How to answer likely questions

- **Inheritance vs composition (difference):** both comparison tables + is-a/has-a sentences + Dog/Animal and Car/Engine code.
- **Association vs aggregation vs composition:** the 3-column table + Library/Books and House/Rooms examples + UML diamonds.
- **Why prefer composition:** flexibility (swap at runtime code), loose coupling, testability, fragile base class problem.
- **MCQ "object of class inside other classes":** composition.

*Source (GfG): Difference between Inheritance and Composition in Java — https://www.geeksforgeeks.org/java/difference-between-inheritance-and-composition-in-java/, https://www.geeksforgeeks.org/java/association-composition-aggregation-java/*

## Design Patterns (Singleton, Factory, Observer) (0, 0)

Since this bank already covers the four OOP pillars and class design in depth, design patterns — the standard, reusable solutions built on top of those pillars — are a natural, increasingly common next topic in modern IT exams.

### What a design pattern is

A **design pattern** is a proven, reusable solution to a commonly occurring software design problem — not finished code, but a template for how to structure a solution.

- **Simple idea:** a recipe. Many cooks have faced "how do I make a fluffy cake?"; the recipe is the tested answer you adapt to your kitchen. A pattern is a tested answer to a design problem you adapt to your program.
- **Origin (not from GfG):** the 1994 book *Design Patterns: Elements of Reusable Object-Oriented Software* by Gamma, Helm, Johnson and Vlissides — the **Gang of Four (GoF)** — described **23** classic patterns.
- **Benefits (GfG):** reusability, a **shared vocabulary** for teams ("use an Observer here"), faster development with proven solutions, flexibility.

### Pattern categories

```
Creational   : concerned with OBJECT CREATION      (Singleton, Factory)
Structural    : concerned with how classes/objects are COMPOSED
Behavioural   : concerned with how objects COMMUNICATE and share work
              (Observer)
```

**Full list per category (GfG):**

| Creational (how objects are made) | Structural (how objects are combined) | Behavioural (how objects talk) |
|---|---|---|
| Singleton | Adapter | Observer |
| Factory Method | Decorator | Strategy |
| Abstract Factory | Facade | Command |
| Builder | Composite | Chain of Responsibility |
| Prototype | Proxy | Template Method |
| Object Pool, Lazy Initialization | Bridge | Iterator, State |
| | Flyweight | Mediator, Memento, Visitor |

- GoF counts: 5 creational, 7 structural, 11 behavioural = 23 (not from GfG).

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

### 1. Singleton pattern

**Definition (GfG):** ensures a class has **only one instance** and provides a **global access point** to it.

**Three components:**
1. A **private static** variable holding the one instance.
2. A **private constructor** — blocks `new Singleton()` from outside.
3. A **public static factory method** `getInstance()` — the gateway that creates the instance once and returns it every time.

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
**Test:**
```java
Singleton a = Singleton.getInstance();
Singleton b = Singleton.getInstance();
System.out.println(a == b);     // true  -> same single object
```

**Implementation variants (GfG):**

| Variant | Idea | Thread-safe? |
|---|---|---|
| Classic lazy | Create on first `getInstance()` call (code above) | **No** |
| Synchronized method | `public static synchronized Singleton getInstance()` | Yes, but slower (lock on every call) |
| Eager | `private static final Singleton INSTANCE = new Singleton();` — created at class load | Yes; may waste memory if never used |
| Double-checked locking | Check `null`, lock, check again; field `volatile` | Yes, efficient |
| Bill Pugh (static inner class) | Inner holder class creates instance when first accessed | Yes, lazy, no sync cost |
| Enum singleton | `enum Singleton { INSTANCE; }` | Yes; safe against reflection and serialization |

```java
// Double-checked locking
class DB {
    private static volatile DB instance;
    private DB() {}
    static DB getInstance() {
        if (instance == null) {                 // 1st check, no lock
            synchronized (DB.class) {
                if (instance == null)           // 2nd check, with lock
                    instance = new DB();
            }
        }
        return instance;
    }
}
```
- **Uses:** logging, configuration manager, database connection manager, thread pools, caches.
- **Advantages:** one consistent instance, saves memory, central access.
- **Disadvantages:** acts like a global variable (tight coupling), hard to unit test, needs care with multiple threads.

### 2. Factory Method pattern

**Definition (GfG):** defines an interface for creating an object but lets **subclasses decide which class to instantiate**. The client asks a factory, not `new ConcreteClass()`.

**Components:** Product (interface/abstract class) → Concrete Products → Creator/Factory interface → Concrete Creators.

```java
abstract class Vehicle { public abstract void printVehicle(); }          // Product
class TwoWheeler extends Vehicle { public void printVehicle() { System.out.println("I am two wheeler"); } }
class FourWheeler extends Vehicle { public void printVehicle() { System.out.println("I am four wheeler"); } }

interface VehicleFactory { Vehicle createVehicle(); }                     // Creator
class TwoWheelerFactory implements VehicleFactory { public Vehicle createVehicle() { return new TwoWheeler(); } }
class FourWheelerFactory implements VehicleFactory { public Vehicle createVehicle() { return new FourWheeler(); } }

public class GFG {
    public static void main(String[] args) {
        VehicleFactory f1 = new TwoWheelerFactory();
        f1.createVehicle().printVehicle();          // I am two wheeler
        VehicleFactory f2 = new FourWheelerFactory();
        f2.createVehicle().printVehicle();          // I am four wheeler
    }
}
```
**Simple (static) factory variant — common in exams:**
```java
class ShapeFactory {
    static Shape getShape(String type) {
        if (type.equals("CIRCLE")) return new Circle();
        if (type.equals("SQUARE")) return new Square();
        return null;
    }
}
// Shape s = ShapeFactory.getShape("CIRCLE");  -> caller never writes new Circle()
```

| Factory Method | Abstract Factory |
|---|---|
| Creates **one** product (with variants) | Creates **families** of related products (e.g. Windows button + Windows checkbox) |
| Simpler | More complex |
| One factory per product type | One factory per product family |

- **Advantages:** hides creation logic, loose coupling (depends on abstractions), add new products without changing client code (open-closed principle).
- **Disadvantages:** more classes; overkill for tiny programs.

### 3. Observer pattern

**Definition (GfG):** a **one-to-many** relationship — when the **subject's** state changes, all registered **observers** are notified and updated automatically. Also called **publish–subscribe**.

**Components:** Subject (keeps list, `attach`/`detach`/`notify`), Observer (interface with `update()`), ConcreteSubject, ConcreteObserver.

```java
import java.util.*;
interface Observer { void update(String weather); }
class WeatherStation {                                  // subject
    private final List<Observer> observers = new ArrayList<>();
    void addObserver(Observer o) { observers.add(o); }
    void setWeather(String w) {
        for (Observer o : observers) o.update(w);       // notify all
    }
}
class PhoneDisplay implements Observer { public void update(String w) { System.out.println("Phone Display: " + w); } }
class TVDisplay    implements Observer { public void update(String w) { System.out.println("TV Display: " + w); } }
// WeatherStation s = new WeatherStation();
// s.addObserver(new PhoneDisplay()); s.addObserver(new TVDisplay());
// s.setWeather("Sunny");
// Output:
// Phone Display: Sunny
// TV Display: Sunny
```
- **Uses:** social-media/YouTube notifications, stock price tickers, GUI event listeners (button click listeners), MVC (model notifies views).
- **Advantages:** loose coupling, observers can be added/removed at run time, automatic consistent updates.
- **Disadvantages:** slow with very many observers, harder to debug (indirect calls), unexpected/unnecessary updates.

![Observer pattern: clients A, B and C send changes to a Subject inside an application, and when the subject changes it calls notify() on Observer 1, Observer 2 and Observer 3](images/observer-pattern-gfg.webp)

*The **Observer** pattern: **one Subject, many Observers**. Observers **subscribe** to the subject; when the subject's state **changes**, it **notifies every subscriber automatically** — a **one-to-many dependency**. The point is the direction of knowledge: **the subject knows only that it holds a list of observers, not who they are or what they will do**, so observers can be added and removed at run time without touching the subject at all. That is **loose coupling**, and it is why the pattern is everywhere: GUI event listeners, the publish/subscribe model, notification systems, spreadsheet cells recalculating when a referenced cell changes, and `java.util.Observer` / `PropertyChangeListener` in the JDK. It is a **behavioural** pattern. The other two patterns in this section belong to different families. **Singleton** (creational) guarantees a class has **exactly one instance** with a global access point — done with a **private constructor**, a **private static instance** and a **public static `getInstance()`**; used for logging, configuration, connection pools and device drivers, and the usual exam follow-up is that it must be made **thread-safe** (double-checked locking with `volatile`, or an enum). **Factory** (creational) moves object creation behind a method, so the **caller asks for a type and receives an object without using `new` or knowing the concrete class** — which is what lets you add a new product class without editing client code. (Diagram: GeeksforGeeks, "Observer Design Pattern".)*
The Observer pattern's whole point is that the subject knows nothing about what each observer actually does with the notification — it just broadcasts a change.

### Quick look at other frequently named patterns

| Pattern | One-line meaning | Everyday example |
|---|---|---|
| Builder | Build a complex object step by step | `StringBuilder`, building a pizza order |
| Prototype | Create by cloning an existing object | `clone()` |
| Adapter | Convert one interface into another the client expects | Mobile charger adapter |
| Decorator | Add behaviour to an object dynamically by wrapping it | Java I/O `BufferedReader(new FileReader())` |
| Facade | One simple interface over a complex subsystem | "Start computer" button |
| Proxy | Placeholder that controls access to another object | Lazy-loading image, security proxy |
| Strategy | Swap algorithms at run time | Different payment methods |
| Iterator | Walk a collection without exposing its structure | Java `Iterator` |
| MVC (architectural) | Model–View–Controller separation | Web frameworks |

| Pattern | Category | Solves |
|---|---|---|
| Singleton | Creational | Exactly one shared instance |
| Factory | Creational | Object creation hidden from the caller |
| Observer | Behavioural | One-to-many change notification |

### Common exam traps & quick MCQ facts

- GoF = Gang of Four; **23** patterns in 3 categories.
- Singleton needs a **private constructor** + **static** getInstance().
- Basic lazy Singleton is **not thread-safe**; fix with synchronized/double-checked locking/enum.
- Factory = creational; Observer = behavioural; Adapter/Decorator/Facade/Proxy = structural.
- Observer = publish/subscribe = one-to-many dependency.
- Abstract Factory = "factory of factories" (families of objects).
- `java.lang.Runtime.getRuntime()` is a real Singleton example in Java (not from GfG).
- A pattern is a **template**, not a library or finished code.

### How to answer likely questions

- **What is a design pattern / categories:** definition + recipe analogy + 3-category table + GoF.
- **Explain Singleton with code:** 3 components + lazy code + `a == b` test + thread-safe variant + uses.
- **Explain Factory with code:** Vehicle example or simple ShapeFactory + advantages.
- **Explain Observer with code:** WeatherStation example + diagram + uses.
- **Factory vs Abstract Factory:** the 2-column table.

*Source (GfG): Singleton Method Design Pattern, Design Patterns Tutorial — https://www.geeksforgeeks.org/system-design/singleton-design-pattern/, https://www.geeksforgeeks.org/system-design/software-design-patterns/, https://www.geeksforgeeks.org/system-design/observer-pattern-set-1-introduction/, https://www.geeksforgeeks.org/system-design/factory-method-for-designing-pattern/*

## SOLID Principles (0, 0)

Given this bank already asks about the open-closed principle in the context of polymorphism, the full set of SOLID design principles is a plausible, closely related next topic, especially in software-engineering-leaning exam sets.

- **What SOLID is:** five design guidelines for object-oriented classes that keep code **easy to change, easy to test and hard to break**. The acronym was popularised by **Robert C. Martin ("Uncle Bob")**; the name "SOLID" was coined by Michael Feathers (not from GfG).
- **Simple idea:** OOP gives you tools (classes, inheritance, interfaces); SOLID tells you how to use those tools **well**.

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

| Letter | Principle | One-line memory aid |
|---|---|---|
| S | Single Responsibility | One class, one job |
| O | Open/Closed | Extend, don't edit |
| L | Liskov Substitution | A subclass must not surprise its caller |
| I | Interface Segregation | Small interfaces beat one big one |
| D | Dependency Inversion | Depend on interfaces, not concrete classes |

### S — Single Responsibility Principle (SRP)

**Definition (GfG):** "A class should have only one reason to change."

**Real-life (GfG):** in a bakery, one person bakes, another manages stock, another serves customers. If one person did everything, any change in any task would disturb them.

**Violation → fix (Java version of GfG's example):**
```java
// BAD: three jobs, three reasons to change
class Baker {
    void bakeBread()        { System.out.println("Baking bread..."); }
    void manageInventory()  { System.out.println("Managing inventory..."); }
    void serveCustomers()   { System.out.println("Serving customers..."); }
}
// GOOD: one job each
class BreadBaker       { void bakeBread()       { System.out.println("Baking high-quality bread..."); } }
class InventoryManager { void manageInventory() { System.out.println("Managing inventory..."); } }
class CustomerService  { void serveCustomer()   { System.out.println("Serving customers..."); } }
```
- Typical exam example: an `Invoice` class that calculates totals **and** prints **and** saves to the database → split into `Invoice`, `InvoicePrinter`, `InvoiceRepository`.
- Benefits: focused classes, easier maintenance, lower coupling.

### O — Open/Closed Principle (OCP)

**Definition (GfG):** "Software entities should be open for extension, but closed for modification."

**Violation:** a growing `if/else` chain that must be edited for every new payment method.
```java
// BAD
class PaymentProcessor {
    void process(String method, double amt) {
        if (method.equals("card"))        System.out.println("Processing credit card: " + amt);
        else if (method.equals("paypal")) System.out.println("Processing PayPal: " + amt);
        // adding bKash means EDITING this tested method
    }
}
// GOOD
interface Payment { void process(double amt); }
class CreditCard implements Payment { public void process(double a) { System.out.println("Processing credit card: " + a); } }
class PayPal     implements Payment { public void process(double a) { System.out.println("Processing PayPal: " + a); } }
class BKash      implements Payment { public void process(double a) { System.out.println("Processing bKash: " + a); } } // new class only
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
- OCP is achieved with **abstraction + polymorphism** (interfaces/abstract classes and overriding).

### L — Liskov Substitution Principle (LSP)

**Definition (GfG):** child classes must be able to **replace** their parent classes without unexpected behaviour. (Named after Barbara Liskov, 1987 — not from GfG.)

**Classic violation — Square extends Rectangle (GfG):**
```java
class Rectangle {
    protected int w, h;
    void setWidth(int w)  { this.w = w; }
    void setHeight(int h) { this.h = h; }
    int area() { return w * h; }
}
class Square extends Rectangle {
    void setWidth(int w)  { this.w = this.h = w; }   // forces equal sides
    void setHeight(int h) { this.w = this.h = h; }
}
// Caller written for Rectangle:
Rectangle r = new Square();
r.setWidth(5);
r.setHeight(4);
System.out.println(r.area());   // expected 20, prints 16  -> LSP broken
```
**Fix:** make both independent subclasses of an abstract `Shape` with their own `area()` — neither pretends to be the other.
- Other LSP smells: a subclass that throws `UnsupportedOperationException` for an inherited method (e.g. `Penguin extends Bird` with `fly()`).

### I — Interface Segregation Principle (ISP)

**Definition (GfG):** "Clients should not be forced to depend on methods that are irrelevant to them."

**Real-life (GfG):** give a vegetarian customer a vegetarian menu, not one huge menu with everything.
```java
// BAD: a fat interface
interface Worker { void work(); void eat(); }
class Robot implements Worker {
    public void work() { System.out.println("Robot working"); }
    public void eat()  { /* meaningless for a robot! */ }
}
// GOOD: small, focused interfaces
interface Workable { void work(); }
interface Eatable  { void eat(); }
class Human implements Workable, Eatable { public void work(){} public void eat(){} }
class Robot2 implements Workable         { public void work(){} }
```

### D — Dependency Inversion Principle (DIP)

**Definition (GfG):** "High-level modules should not depend on low-level modules. Both should depend on abstractions." (Also: abstractions should not depend on details; details depend on abstractions.)

```java
// BAD: high-level class creates a concrete low-level class itself
class DevelopmentTeam {
    private GitVersionControl vc = new GitVersionControl();   // locked to Git
}
// GOOD: depend on an interface, receive it from outside (dependency injection)
interface VersionControl { void commit(String msg); }
class GitVersionControl implements VersionControl {
    public void commit(String m) { System.out.println("Committing to Git: " + m); }
}
class DevelopmentTeam {
    private final VersionControl vc;
    DevelopmentTeam(VersionControl vc) { this.vc = vc; }    // injected
    void commit(String m) { vc.commit(m); }
}
// new DevelopmentTeam(new GitVersionControl()).commit("init");
// Output: Committing to Git: init
```
- **Dependency Injection (DI)** (constructor/setter injection) is the usual technique to apply DIP; frameworks like Spring do it automatically.
- Benefit: easy testing — pass a fake `VersionControl` in a unit test.

### Which OOP feature supports which principle

| Principle | Main OOP tool used |
|---|---|
| SRP | Class decomposition, encapsulation |
| OCP | Abstraction + polymorphism (overriding) |
| LSP | Correct inheritance (true is-a) |
| ISP | Many small interfaces |
| DIP | Interfaces + dependency injection |

### Why SOLID matters

```
Easier maintenance : a clear single responsibility means a change stays
                     confined to one class
Looser coupling      : classes depend on abstractions, so one class can be
                     swapped without breaking others
Fewer bugs on change  : the open/closed principle means adding a feature
                     rarely risks breaking existing, tested code
```
- GfG overall benefits: **maintainability, scalability, flexibility**; also better **testability** and **readability**.
- Downsides if over-applied: too many tiny classes/interfaces, extra indirection for simple programs.

![The five SOLID principles listed: S single responsibility, O open-closed principle, L Liskov substitution principle, I interface segregation principle, D dependency inversion principle](images/solid-gfg.webp)

*Five design principles for classes that stay changeable.

| | Principle | What it demands | Violated when |
|---|---|---|---|
| **S** | **Single Responsibility** | a class should have **one reason to change** | one class validates input, saves to the database *and* prints a report |
| **O** | **Open/Closed** | **open for extension, closed for modification** — add behaviour by adding code, not editing working code | every new shape forces another `if` branch in `area()`; fix by overriding instead |
| **L** | **Liskov Substitution** | a **subclass must be usable anywhere its parent is**, without surprising the caller | `Square extends Rectangle` — setting width changes height, breaking code that assumed otherwise |
| **I** | **Interface Segregation** | **many small focused interfaces** beat one fat one; no class should be forced to implement methods it does not need | a `Machine` interface with `print`, `scan`, `fax` forces a simple printer to stub two of them |
| **D** | **Dependency Inversion** | **depend on abstractions, not concrete classes** — high-level modules should not depend on low-level ones | `OrderService` creates `new MySQLDatabase()` itself; inject a `Database` interface instead |

**What they are collectively for:** code that can absorb new requirements **without the change rippling outward**. **S** limits how much one change can touch, **O** and **D** let new behaviour be added without editing proven code, **L** keeps inheritance honest, and **I** stops interfaces becoming dumping grounds. The principles were gathered by **Robert C. Martin ("Uncle Bob")**, and **D** is the idea that **dependency injection** frameworks exist to implement. (Diagram: GeeksforGeeks, "SOLID Principles in Programming".)*
Each SOLID letter is really its own guideline for keeping a class design flexible and hard to accidentally break — together they describe what a well-designed OOP system looks like.

### Related design principles (often in the same question)

- **DRY** — Don't Repeat Yourself.
- **KISS** — Keep It Simple, Stupid.
- **YAGNI** — You Aren't Gonna Need It.
- **High cohesion, low coupling** — classes do one focused thing and depend little on each other.
- **Composition over inheritance.**

### Common exam traps & quick MCQ facts

- SOLID = **S**ingle responsibility, **O**pen/closed, **L**iskov substitution, **I**nterface segregation, **D**ependency inversion.
- "One reason to change" = **SRP**.
- "Open for extension, closed for modification" = **OCP** (Bertrand Meyer, 1988 — not from GfG).
- "Subtypes must be substitutable for base types" = **LSP**; Square/Rectangle is the classic violation.
- "No client forced to depend on unused methods" = **ISP**.
- "Depend on abstractions, not concretions" = **DIP**; implemented via **dependency injection**.
- DIP ≠ DI: DIP is the principle; DI is a technique.
- Replacing `if/else` on types with polymorphism is applying OCP.

### How to answer likely questions

- **State/explain SOLID:** the 5-row table + one line each + one example per letter (use the Java snippets).
- **Explain OCP/LSP with example:** Payment/Shape for OCP; Square/Rectangle with the 20 vs 16 output for LSP.
- **What is dependency inversion / injection:** DevelopmentTeam example + DIP vs DI line.
- **Benefits of SOLID:** maintainability, scalability, flexibility, testability, loose coupling.

*Source (GfG): SOLID Principles with Real Life Examples — https://www.geeksforgeeks.org/system-design/solid-principle-in-programming-understand-with-real-life-examples/*

## Generics in Java (0, 0)

Since this bank's Java Programming topic already covers arrays, collections-adjacent syntax and type-related MCQs, Generics — one of the most heavily tested "modern Java" features — is a plausible next question.

### What generics are (simple idea first)

Think of a **labelled box**. A box labelled "Shoes" only accepts shoes, and when you take something out you already know it is a shoe. Generics put such a *label* (a **type parameter**) on a class, interface or method.

- **Technical definition:** Generics let classes, interfaces and methods work with different data types while giving **compile-time type safety**. They use type parameters such as `T`, `E`, `K`, `V`.
- **Main goals:** fewer explicit casts, reusable code, and incompatible types caught at compile time.

### What generics solve

Before generics, a collection like `ArrayList` stored everything as a plain `Object`, so getting an element back out needed an explicit **cast**, which could fail at *runtime* with a `ClassCastException` if the wrong type was cast.
```java
// WITHOUT generics (old style)
ArrayList list = new ArrayList();
list.add("hello");
list.add(10);                          // compiler allows mixing types!
String s = (String) list.get(0);      // manual cast - can fail at runtime

// WITH generics
ArrayList<String> list2 = new ArrayList<>();
list2.add("hello");
// list2.add(10);                      // COMPILE error - caught early
String s2 = list2.get(0);              // no cast needed - checked at COMPILE time
```

### Type parameter names (convention)

| Letter | Meaning | Typical use |
|---|---|---|
| `T` | Type | General class/method type |
| `E` | Element | Collections (`List<E>`) |
| `K` | Key | Maps (`Map<K,V>`) |
| `V` | Value | Maps |
| `N` | Number | Numeric types |

### Generic classes

```java
class Box<T> {                         // T is a TYPE PARAMETER
    private T content;
    void set(T content) { this.content = content; }
    T get() { return content; }
}
Box<Integer> intBox = new Box<>();     // T becomes Integer for this object
Box<String> strBox = new Box<>();      // T becomes String for this one
```
Inside the class, `T` behaves like a normal type: you can declare variables, parameters and return types with it.

**Multiple type parameters:**
```java
class Pair<T, U> {
    T first;  U second;
    Pair(T first, U second) { this.first = first; this.second = second; }
    void print() { System.out.println(first); System.out.println(second); }
}
Pair<String, Integer> p = new Pair<>("GfG", 15);
p.print();          // GfG
                    // 15
```

### Generic methods

A generic method declares its **own** type parameter *before the return type*.
```java
static <T> void genericDisplay(T element) {
    System.out.println(element.getClass().getName() + " = " + element);
}
genericDisplay(11);              // java.lang.Integer = 11
genericDisplay("GeeksForGeeks"); // java.lang.String = GeeksForGeeks
genericDisplay(1.0);             // java.lang.Double = 1.0
```
- The compiler **infers** `T` from the argument, so you rarely write `<Integer>` explicitly.
- A method can be generic even inside a non-generic class.

### Diamond operator `<>` (Java 7+)

Instead of repeating the type on the right side, the compiler infers it:
```java
ArrayList<int[]> a = new ArrayList<>();   // right side type inferred
```

### Key rules and limitations

```
Type parameters must be REFERENCE types - int, char etc. cannot be used
     directly (their wrapper classes Integer, Character are used instead)
     Test<int> obj = new Test<int>(20);   // COMPILE ERROR
     (an int[] ARRAY is allowed, because arrays are reference types)
Type erasure : the compiler REMOVES generic type information after
     checking it, replacing T with Object (or its bound) in the compiled
     bytecode - generics are a COMPILE-TIME safety feature only
```

**Type erasure in action — incompatible types at compile time:**
```java
Test<Integer> iObj = new Test<Integer>(15);
Test<String>  sObj = new Test<String>("GeeksForGeeks");
iObj = sObj;      // COMPILE ERROR: Test<String> cannot be converted to Test<Integer>
```
At compile time `Test<Integer>` and `Test<String>` are different types, even though at runtime both are just the raw `Test`.

**Static members are shared:** only ONE class exists at runtime, so a static variable is shared by every type instantiation.
```java
class Test<T> {
    static int count = 0;
    Test() { count++; }
}
new Test<Integer>(); new Test<String>(); new Test<Double>();
System.out.println(Test.count);   // 3
```

### Bounded type parameters and wildcards (not from GfG pages fetched here; standard Java)

- `<T extends Number>` — T must be `Number` or a subclass (Integer, Double...). This is an **upper bound**.
- `List<?>` — unbounded wildcard ("a list of something").
- `List<? extends Number>` — read-only-ish view of Number or subclasses.
- `List<? super Integer>` — Integer or any superclass; good for writing.

### Benefits

- **Type safety** — wrong types rejected at compile time.
- **Code reuse** — one class/method for many types.
- **No explicit casting** — compiler inserts the cast.
- **Readability** — `ArrayList<String>` states intent.

| Point | Without generics | With generics |
|---|---|---|
| Type checking | At runtime (can fail) | At compile time (caught early) |
| Casting needed | Yes, manual | No |
| Code reuse | Separate classes per type | One class works for every type |
| Mixed types in one list | Allowed (dangerous) | Rejected |

```java
class Box<T> {                    // T is a TYPE PARAMETER
    private T item;
    void set(T item) { this.item = item; }
    T get()          { return item; }
}

Box<Integer> b1 = new Box<>();    // T becomes Integer
Box<String>  b2 = new Box<>();    // T becomes String
b1.set("hello");                  // COMPILE ERROR - caught before the program ever runs
```

| | |
|---|---|
| **What generics give you** | **type safety at compile time**, and **no casting** when reading values back |
| **Without them** | `Box` would store `Object`, so anything could go in and every `get()` would need a **cast** that might throw `ClassCastException` **at run time** |
| **Naming convention** | **T** type, **E** element, **K** key, **V** value, **N** number |
| **Bounded type** | `<T extends Number>` — restricts T to Number and its subclasses, so you may call `intValue()` on it |
| **Wildcards** | `<?>` unknown · `<? extends T>` T or a subtype (read) · `<? super T>` T or a supertype (write) |

**Type erasure is the detail that gets asked.** Generics are a **compile-time** feature: the
compiler checks the types, then **erases them**, so the bytecode holds plain `Object` with
casts inserted. Consequences to remember: **`Box<Integer>` and `Box<String>` are the same
class at run time**, you **cannot create an array of a generic type** (`new T[10]`), you
cannot use primitives as type arguments (`Box<int>` is illegal — use `Box<Integer>`), and
**`instanceof Box<String>` will not compile**.

**Why it matters:** the error above is caught **by the compiler rather than by a user**,
which is the entire argument for generics — and it is why the whole **Collections
Framework** was retrofitted with them in Java 5.
One generic class definition produces a whole family of type-safe variants, without writing a separate `IntegerBox`, `StringBox` class for each.

### Common exam traps & quick MCQ facts

- Generics give **compile-time** type safety, not runtime.
- Primitives (`int`, `char`, `double`) are **not allowed** as type arguments — use wrappers.
- Common letters: T (type), E (element), K (key), V (value).
- Type erasure: generic info is removed after compilation; T becomes Object or its bound.
- `Test<Integer>` and `Test<String>` are **not assignable** to each other.
- Static variables of a generic class are shared across all type arguments.
- Diamond operator `<>` arrived in **Java 7**; generics themselves in **Java 5**.
- A generic method's `<T>` comes **before** the return type.
- Without generics a wrong cast gives `ClassCastException` at runtime.
- Generics reduce casting but do not remove the need for wrapper classes.

### How to answer the previous questions

This topic has no previous MCQ/written questions yet. Likely patterns and how to answer:
- **"Why use generics?"** — type safety at compile time, no casting, reusability, readability (give the ArrayList example).
- **"Which cannot be a type argument?"** — primitive types; answer: use wrapper classes.
- **"What is type erasure?"** — compiler removes generic info and replaces T with Object/bound; generics exist only at compile time.
- **"Output of static counter with Test<Integer>, Test<String>..."** — one shared count, so the total number of objects created.
- **"Write a generic class/method"** — use the Box<T> / `static <T> void show(T x)` templates above.

*Source (GfG): Generics in Java — https://www.geeksforgeeks.org/java/generics-in-java/*

## Java Collections Framework (0, 0)

Since this bank's Java Programming topic already covers arrays and basic data handling, the Collections Framework — Java's ready-made data structures — is a natural, commonly tested next step.

### What it is (analogy first)

Imagine a **library catalogue** that organises thousands of books efficiently. The **Java Collection Framework (JCF)** is that catalogue for objects: a set of interfaces and ready-made classes for storing and manipulating groups of objects, so you do not write a resizable array or hash table from scratch.

### Key features

- Ready-to-use data structures (`ArrayList`, `HashSet`, `HashMap`, `PriorityQueue`).
- Standard interfaces (`Collection`, `List`, `Set`, `Queue`, `Map`).
- **Dynamic resizing**, unlike arrays with a fixed size.
- Utility methods for sorting, searching, reversing, shuffling.
- Better reusability and less boilerplate code.

### Core interfaces

```
List   : an ORDERED collection that allows DUPLICATE elements
             ArrayList, LinkedList, Vector, Stack
Set     : stores only UNIQUE elements, no duplicates
             HashSet, LinkedHashSet, TreeSet, EnumSet
Map     : stores data as KEY-VALUE pairs (NOT part of the Collection
          hierarchy, but included in the framework)
             HashMap, LinkedHashMap, TreeMap, WeakHashMap, IdentityHashMap
Queue    : elements processed generally in FIFO order
             PriorityQueue
Deque    : a double-ended queue - insertion/removal at BOTH ends
             ArrayDeque
```

```java
List<String> names = new ArrayList<>();
names.add("Rahim"); names.add("Karim"); names.add("Rahim");   // duplicate OK
System.out.println(names);          // [Rahim, Karim, Rahim]

Set<String> unique = new HashSet<>(names);
System.out.println(unique.size());  // 2 - duplicate removed

Map<String, Integer> ages = new HashMap<>();
ages.put("Rahim", 25);
ages.put("Rahim", 30);              // same key: value overwritten
System.out.println(ages);           // {Rahim=30}
```

### Hierarchy

```
        Iterable
            |
       Collection                         Map   <-- SEPARATE hierarchy
       /    |     \                        |         (not a Collection)
    List   Set    Queue                    +-- HashMap
     |      |       |                      +-- LinkedHashMap
     |      |     Deque                    +-- TreeMap
     |      |                              +-- Hashtable
     |      +-- HashSet / LinkedHashSet / TreeSet
     +-- ArrayList / LinkedList / Vector
```

| Interface | Allows duplicates? | Ordered? | Main implementations |
|---|---|---|---|
| **List** | **yes** | **yes, by index** | `ArrayList`, `LinkedList`, `Vector` |
| **Set** | **no** | depends | `HashSet` (no order), `LinkedHashSet` (insertion order), `TreeSet` (**sorted**) |
| **Queue / Deque** | yes | FIFO / both ends | `ArrayDeque`, `PriorityQueue`, `LinkedList` |
| **Map** | keys **no**, values yes | depends | `HashMap`, `LinkedHashMap`, `TreeMap`, `Hashtable` |

**Map is not a Collection** — that is the structural point of the diagram and a standard
question. A `Collection` holds **single elements**; a `Map` holds **key–value pairs**, so it
sits outside the hierarchy entirely (you reach its contents through `keySet()`, `values()`
or `entrySet()`).

**The comparisons that get asked:**

- **ArrayList vs LinkedList** — ArrayList is a **growable array**: **O(1) random access**,
  but inserting or deleting in the middle is **O(n)** because elements shift. LinkedList is
  a **doubly linked list**: **O(1) insert/delete** once positioned, but **O(n)** to reach an
  index. **Use ArrayList unless you are inserting and deleting constantly.**
- **ArrayList vs Vector** — Vector is **synchronised (thread-safe) and therefore slower**,
  and is **legacy**; ArrayList is not synchronised.
- **HashMap vs Hashtable** — HashMap is **unsynchronised** and allows **one null key and
  many null values**; Hashtable is **synchronised** and allows **no nulls at all**, and is
  legacy. For thread-safe modern code use **`ConcurrentHashMap`**.
`Map` deliberately sits outside the main `Collection` family tree, since it stores paired keys and values rather than a simple group of single elements.

### The Collections utility class

`Collections` (plural, different from the `Collection` interface) is a helper class with **static** methods:
```java
Collections.sort(names);              // sort a list
Collections.reverse(names);           // reverse it
Collections.max(names);               // find the maximum
Collections.shuffle(names);           // random order
```
Other helpers: `Iterator`, `ListIterator`, `Comparator`, `Comparable`.

### ArrayList vs LinkedList

| Aspect | ArrayList | LinkedList |
|---|---|---|
| Structure | Dynamic array | Doubly-linked list |
| Random access (`get(i)`) | O(1) very fast | O(n) slower |
| Insert/delete in middle | O(n) (shifting) | O(1) once position is known |
| Memory | Lower overhead | Higher (stores previous/next pointers) |
| Interfaces | List | List and Deque |
| Best for | Frequent reads, rare changes | Frequent insertions/deletions |

### HashMap vs HashSet

| Aspect | HashMap | HashSet |
|---|---|---|
| Stores | Key-value pairs | Unique elements only |
| Duplicates | Keys unique, values may repeat | Not allowed |
| Null | One null key, many null values | One null |
| Insert method | `put()` | `add()` |
| Interface | Map | Set |

Example: put `(1,"Java")`, `(2,"Python")`, `(1,"C++")` into a HashMap gives `{1=C++, 2=Python}` (duplicate key overwrites). Add "Java", "Python", "Java" to a HashSet gives `[Java, Python]`.

### Set implementations compared (not from GfG pages fetched here)

| Class | Order | Notes |
|---|---|---|
| HashSet | No guaranteed order | Fastest, hash table |
| LinkedHashSet | Insertion order | Hash table + linked list |
| TreeSet | Sorted order | Tree-based, no null |

### Concurrent collections

For multi-threaded use: `ConcurrentHashMap`, `CopyOnWriteArrayList`, `BlockingQueue` variants.

### Advantages

- Less code to write, well-tested implementations.
- Dynamic size, rich utility methods.
- Consistent interfaces: change `ArrayList` to `LinkedList` with minimal code change.

### Common exam traps & quick MCQ facts

- `List` = ordered + duplicates; `Set` = unique; `Map` = key-value.
- `Map` is **not** a child of `Collection`.
- `Collection` is an **interface**; `Collections` is a **utility class** with static methods.
- `ArrayList` is fast for random access; `LinkedList` for insert/delete.
- `HashMap`: one null key allowed; `put()` with an existing key overwrites.
- `HashSet.add()` of a duplicate returns false and changes nothing.
- `TreeSet`/`TreeMap` keep elements **sorted**.
- `LinkedList` implements both `List` and `Deque`.
- `PriorityQueue` is not simple FIFO; it orders by priority.
- Arrays have fixed size; collections resize dynamically and hold **objects only** (no primitives).

### How to answer the previous questions

No previous questions are listed yet. Expected patterns:
- **"Name the interfaces/classes of the framework"** — list the tables above.
- **"Which stores unique elements / key-value pairs?"** — Set / Map.
- **"Difference between ArrayList and LinkedList / HashMap and HashSet / Collection and Collections"** — use the tables above.
- **"Output of code adding duplicates"** — List keeps them, Set drops them, Map overwrites the value for the same key.

*Source (GfG): Java Collection Framework Tutorial — https://www.geeksforgeeks.org/java/java-collection-tutorial/ ; ArrayList vs LinkedList — https://www.geeksforgeeks.org/java/arraylist-vs-linkedlist-java/ ; HashMap vs HashSet — https://www.geeksforgeeks.org/java/difference-between-hashmap-and-hashset/*

## Multithreading & Concurrency in Java (0, 0)

This bank already has a couple of MCQs mentioning the Thread class and Runnable interface without a dedicated topic; multithreading is a natural, frequently examined next question once basic Java programming is covered.

### What multithreading is

A **thread** is a lightweight, independent unit of execution inside a program. A **process** (the running program) can contain many threads; they **share the same memory** but run independently.

**Multithreading** lets a single program run several threads at the same time, so tasks execute in parallel, the CPU is used efficiently, and the program stays responsive during long-running work.

*Analogy:* a restaurant kitchen where one cook prepares rice, another pasta, another salad — all at once.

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

| Approach | Use when |
|---|---|
| Extend `Thread` | Your class does not extend any other class |
| Implement `Runnable` | Your class already extends another class (preferred) |

Calling `start()` twice on the same thread throws `IllegalThreadStateException` (standard Java, not from the GfG page).

### Thread life cycle: six states

| State | Meaning |
|---|---|
| NEW | Object created, `start()` not yet called |
| RUNNABLE | After `start()`: running or waiting for CPU |
| BLOCKED | Waiting to acquire a lock held by another thread |
| WAITING | Waits indefinitely: `Object.wait()`, `Thread.join()`, `LockSupport.park()` |
| TIMED_WAITING | Waits for a time: `sleep(ms)`, `wait(timeout)`, `join(timeout)` |
| TERMINATED | `run()` has finished |

![Java thread lifecycle: New goes via start() into the active state containing Runnable and Running, which can move to Blocked when acquiring a lock, to Waiting when waiting for notification, or to Time Waiting when waiting for a timeout, each returning to the active state, and finally to Terminated when the run method ends](images/thread-lifecycle-gfg.png)

*The five states a Java thread can be in, and what moves it between them. **NEW** — the `Thread` object exists but **`start()` has not been called**. **RUNNABLE** — eligible to run; note it covers both *ready* and *actually running*, because **which runnable thread occupies the CPU is the scheduler's business, not the program's**. **BLOCKED** — waiting to acquire a **monitor lock** held by another thread (trying to enter a `synchronized` block). **WAITING** — waiting indefinitely for another thread to act: `wait()`, `join()`. **TIMED_WAITING** — the same, but with a deadline: `sleep(ms)`, `wait(ms)`, `join(ms)`. **TERMINATED** — `run()` has returned. Points that get asked. **`start()` versus `run()`**: `start()` creates a **new thread** and the JVM calls `run()` on it; calling `run()` directly just executes it **on the current thread**, with no concurrency at all. **`start()` can only be called once** — a terminated thread cannot be restarted. **`sleep()` keeps any locks it holds; `wait()` releases the lock** — which is the single most common exam contrast. And `wait()`, `notify()` and `notifyAll()` may only be called **inside a `synchronized` block**. A thread is created either by **extending `Thread`** or, preferably, by **implementing `Runnable`** — preferably because a class can implement many interfaces but extend only one class. (Diagram: GeeksforGeeks, "Lifecycle and States of a Thread in Java".)*
`getState()` returns the current state. WAITING has no timeout; TIMED_WAITING has one.

### Common Thread methods

```
sleep(ms)   : pauses the current thread for the given time
join()       : makes the calling thread WAIT until this thread finishes
yield()      : hints that the current thread is willing to let others run
getState()   : returns the thread's current state
```
- `stop()` exists but is **deprecated** (unsafe — it can leave shared data in an inconsistent state); there is no `go()` method.

### Example output idea

If four threads prepare Pasta, Salad, Dessert and Rice, the printed order may be different every run (e.g. Rice, Pasta, Dessert, Salad) — **thread scheduling is decided by the OS/JVM, so output order is not guaranteed**.

### Why it matters, and the risk it introduces

```
Benefit : multiple tasks run in parallel, reducing total execution time,
          and the UI/main program stays responsive during background work

Risk    : two threads changing SHARED data at the same time can corrupt it
          (a RACE CONDITION) - this is why THREAD-SAFETY matters whenever
          threads share mutable state
```

### Synchronization

Controls access to shared resources so only the allowed thread uses them at one time.

| Kind | What it locks |
|---|---|
| Synchronized method | Whole method, per object |
| Synchronized block | Only a critical section (better performance) |
| Static synchronization | The class level, across all instances |

```java
class Counter {
    private int c = 0;
    synchronized void inc() { c++; }     // one thread at a time per object
}
```
Thread synchronization has two parts: **mutual exclusion** (locking) and **cooperation** (inter-thread communication via `wait()` / `notify()`).

**volatile vs synchronized**

| Feature | volatile | synchronized |
|---|---|---|
| Applies to | Variables only | Methods/blocks |
| Lock | No intrinsic lock | Uses monitor lock |
| Atomicity | No (just visibility) | Yes |
| Best for | State flags | Critical sections |

`volatile` makes all threads see the latest value of a variable but does **not** make `count++` atomic.

```java
Thread t1 = new Thread(task1);
Thread t2 = new Thread(task2);
t1.start();  t2.start();      // both now run CONCURRENTLY with main
t1.join();   t2.join();       // main BLOCKS here until both have finished
System.out.println("done");   // guaranteed to print last
```

| Call | Effect |
|---|---|
| **`start()`** | creates a **new thread** and the JVM calls `run()` on it — the caller carries on immediately |
| **`run()`** directly | just an ordinary method call **on the current thread** — **no concurrency at all** |
| **`join()`** | the **calling** thread waits until that thread finishes |
| **`sleep(ms)`** | pauses the current thread, **keeping any locks it holds** |
| **`wait()`** | pauses **and releases the lock**; must be inside `synchronized`, and is woken by `notify()` / `notifyAll()` |

**Why `join()` is needed:** without it, `main` would race ahead and print "done" **before
the workers finished**, since the three threads are independent. `join()` is how results are
collected safely.

**The problem all of this exists to manage is the race condition:** two threads reading and
writing **shared mutable data** at once, so the final value depends on timing — `count++`
is not atomic, it is read, add, write. The fixes: **`synchronized`** methods or blocks (only
one thread holds the monitor lock at a time), **`volatile`** (guarantees visibility of a
variable across threads, but **not** atomicity), the **atomic classes**
(`AtomicInteger`), and the **`java.util.concurrent`** locks and executors.

**Deadlock** is the opposite failure — two threads each holding a lock the other wants, so
both block forever; the standard prevention is to **acquire locks in a consistent global
order**. And keep the terms apart: **concurrency** is tasks making progress by interleaving,
**parallelism** is them literally running at the same instant on different cores.
`join()` is how a main thread can wait for worker threads to finish before continuing.

### Advantages

- Parallel execution and better CPU utilisation.
- Responsive applications (background work).
- Efficient resource and memory sharing among threads.
- Smoother user experience.

### Common exam traps & quick MCQ facts

- Create a thread: extend `Thread` or implement `Runnable`.
- `start()` creates a new thread; calling `run()` directly does **not**.
- Prefer `Runnable` because Java has single inheritance.
- Six states: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.
- `sleep()` gives TIMED_WAITING; `join()` gives WAITING; waiting for a lock gives BLOCKED.
- `stop()` is deprecated; no `go()` method exists.
- Threads share memory; processes do not.
- Output order of threads is unpredictable.
- `synchronized` gives mutual exclusion; `volatile` gives visibility only.

### How to answer the previous questions

The bank has MCQs about the Thread class and Runnable interface:
- **"Which method starts a thread?"** — `start()`. **"Which interface?"** — `Runnable` (method `run()`).
- **"Which is not a Thread method?"** — `go()` (and `stop()` is deprecated).
- **"What happens if run() is called directly?"** — normal method call, no new thread.
- **"Why Runnable over Thread?"** — single inheritance limitation.
- **"What is a race condition / how prevented?"** — shared data corrupted by simultaneous access; use `synchronized`.

*Source (GfG): Multithreading in Java — https://www.geeksforgeeks.org/java/multithreading-in-java/ ; Thread Lifecycle — https://www.geeksforgeeks.org/java/lifecycle-and-states-of-a-thread-in-java/ ; Synchronization — https://www.geeksforgeeks.org/java/synchronization-in-java/*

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
- Methods inherited from `Object` (like `equals`) do not count toward the one-abstract-method limit.
- A functional interface can extend another one, as long as only one abstract method remains.

### Lambda expression (simple idea first)

A lambda is a **nameless mini-function** you can pass around like a value. It supplies the implementation of a functional interface's one method without writing a whole named class.
```java
Greeting g = (name) -> System.out.println("Hello, " + name);
g.greet("Rahim");                  // "Hello, Rahim"

Runnable r = () -> System.out.println("Thread running");
new Thread(r).start();
```
```
(parameters) -> { body }
Parts : parameter list  |  arrow token ->  |  body
```
- Introduced in **Java 8**. Lets you pass code as data (a method argument).
- A lambda can use only **final or effectively final** local variables of the enclosing scope.

### Parameter variations

| Style | Example | Rule |
|---|---|---|
| Zero parameters | `() -> System.out.println("Hi")` | Empty parentheses required |
| One parameter | `n -> System.out.println(n)` | Parentheses optional |
| Multiple parameters | `(a, b) -> a + b` | Parentheses mandatory |
| Typed | `(int a, int b) -> { return a + b; }` | If one parameter has a type, all must |
| Block body | `x -> { return x * 2; }` | Needs braces, `return` and `;` |

### Worked example 1 — calculator

```java
@FunctionalInterface
interface Calculator { int calculate(int a, int b); }

Calculator add      = (a, b) -> a + b;
Calculator multiply = (a, b) -> a * b;
Calculator subtract = (a, b) -> a - b;
System.out.println(add.calculate(10, 5));       // 15
System.out.println(multiply.calculate(10, 5));  // 50
System.out.println(subtract.calculate(10, 5));  // 5
```
One interface, three different behaviours, no extra classes.

### Worked example 2 — forEach and streams

```java
List<String> names = Arrays.asList("Alice", "Bob", "Charlie", "Adam");
names.forEach(name -> System.out.println(name));      // prints all four
names.stream()
     .filter(n -> n.startsWith("A"))
     .map(n -> n.toUpperCase())
     .forEach(System.out::println);                   // ALICE, ADAM
```
`forEach` internally uses the `Consumer<T>` interface.

### Built-in functional interfaces (java.util.function)

| Interface | Method | Purpose |
|---|---|---|
| `Function<T,R>` | `R apply(T t)` | Takes a T, returns an R (transform) |
| `Predicate<T>` | `boolean test(T t)` | Tests a condition |
| `Consumer<T>` | `void accept(T t)` | Does something, returns nothing |
| `Supplier<T>` | `T get()` | Takes nothing, returns a T |
| `BiConsumer<T,U>` | `void accept(T t, U u)` | Two-argument action |
| `UnaryOperator<T>` | `T apply(T t)` | Same input and output type |

Older interfaces that are also functional: `Runnable` (`void run()`), `Callable<V>` (`V call()` throws Exception), `Comparator<T>` (`int compare(T,T)`), `Comparable<T>` (`int compareTo(T)`).

### Valid vs invalid lambdas

| Expression | Valid? | Reason |
|---|---|---|
| `() -> {}` | Valid | No parameters, empty body |
| `() -> "geeksforgeeks"` | Valid | Single expression returns value |
| `() -> { return "geeksforgeeks"; }` | Valid | Braces with return |
| `(Integer i) -> { return "gfg" + i; }` | Valid | Typed parameter |
| `() -> { return "Hello" }` | Invalid | Missing semicolon |
| `(int x, y) -> x + y` | Invalid | Mixed typed and untyped parameters |
| `(a, b) => a + b` | Invalid | `=>` is JavaScript; Java uses `->` |

### Before and after

| Before Java 8 | With lambda (Java 8+) |
|---|---|
| Write a whole anonymous inner class just to pass one method | One short line: `() -> ...` |
| Verbose boilerplate | Cleaner, shorter code |

```java
// Before Java 8 - an anonymous inner class, 5 lines of ceremony
Runnable r = new Runnable() {
    public void run() { System.out.println("hi"); }
};

// With a lambda - the same thing
Runnable r = () -> System.out.println("hi");

list.forEach(s -> System.out.println(s));          // one parameter
list.sort((a, b) -> a.compareTo(b));               // two parameters
list.stream().filter(n -> n > 10).forEach(...);    // with streams
```

| Term | Meaning |
|---|---|
| **Functional interface** | an interface with **exactly one abstract method** — marked `@FunctionalInterface`; it may still have `default` and `static` methods |
| **Lambda expression** | **`(parameters) -> body`** — an anonymous implementation of that single method |
| **Built-in examples** | `Runnable` (`run`), `Comparator` (`compare`), `Predicate` (`test`), `Function` (`apply`), `Consumer` (`accept`), `Supplier` (`get`) |
| **Method reference** | shorter still: **`System.out::println`** instead of `s -> System.out.println(s)` |

**Why the "exactly one abstract method" rule exists:** the lambda body has to implement
**some** method, and with only one candidate the compiler knows which — no name is needed.
Two abstract methods would make it ambiguous, which is why `@FunctionalInterface` makes the
compiler enforce the count.

**What it buys:** far less boilerplate, and code that can be **passed around as data** —
which is what makes the **Streams API** possible (`filter`, `map`, `reduce`, `collect`).
Lambdas arrived in **Java 8** and are the language's main step towards **functional
programming**. Two restrictions worth knowing: a lambda may only use local variables that
are **final or effectively final**, and **`this` inside a lambda refers to the enclosing
object**, not to the lambda — unlike in an anonymous inner class.
A lambda expression is really just a compact, inline way of implementing a functional interface's single method, without the ceremony of a separate named class.

### Advantages

- Less boilerplate, more readable code.
- Easy to pass behaviour as an argument.
- Works very well with Collections and the Stream API.
- Reduces need for anonymous classes.

### Common exam traps & quick MCQ facts

- Lambda arrow is `->` (not `=>`).
- Functional interface = **exactly one abstract method**; default/static methods are allowed.
- `@FunctionalInterface` is optional but gives a compile-time check.
- Four core types: Consumer (accept), Predicate (test), Function (apply), Supplier (get).
- Parentheses are optional only for a single untyped parameter.
- Lambdas can capture only final / effectively final variables.
- Lambdas arrived in Java 8.
- `Runnable`, `Comparator`, `Callable` are functional interfaces.
- `Supplier` takes no input; `Consumer` returns nothing.

### How to answer the previous questions

No previous questions are listed. Expected patterns:
- **"Which is a valid lambda?"** — pick the one with `->` and correct parentheses/braces, e.g. `(int a, int b) -> { return a + b; }`.
- **"What is a functional interface?"** — one abstract method; give `Runnable` as example.
- **"Match interface to method"** — Predicate=test, Consumer=accept, Supplier=get, Function=apply.
- **"Write a lambda to add two numbers"** — `(a, b) -> a + b` with a one-method interface.

*Source (GfG): Java Functional Interfaces, Java Lambda Expressions — https://www.geeksforgeeks.org/java/functional-interfaces-java/, https://www.geeksforgeeks.org/java/lambda-expressions-java-8/*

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

Static method example:
```java
class Geeks {
    public static void greet() { System.out.println("Hello Geek!"); }
    public static void main(String[] args) {
        greet();           // direct call (same class)
        Geeks.greet();     // using class name
    }
}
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
Has               : the `this` reference to the current object
Created/destroyed  : along with the object itself
```
Instance method example:
```java
class Test {
    String n = "";
    public void test(String n) { this.n = n; }
}
Test t = new Test();
t.test("GeeksforGeeks");
System.out.println(t.n);     // GeeksforGeeks
```

### Comparison

| Point | Static member | Instance member |
|---|---|---|
| Belongs to | The class | Each object |
| Copies | One, shared by all | One per object |
| Called via | ClassName.member | object.member |
| Can access instance members directly | No | Yes |
| Can use `this` | No | Yes |
| Runtime polymorphism | Not supported (hiding, not overriding) | Supported (overriding) |
| Memory | Allocated once at class load | Allocated per object |

### The classic error

```java
class A {
    int x = 5;                       // instance variable
    public static void main(String[] args) {
        System.out.println(x);       // COMPILE ERROR: non-static variable x
    }                                // cannot be referenced from a static context
}
```
Fix: create an object (`new A().x`) or make `x` static. This is why `main` (static) cannot call instance methods without an object.

### Tracing example

```java
class Demo {
    static int s = 0;
    int i = 0;
    Demo() { s++; i++; }
}
Demo a = new Demo();
Demo b = new Demo();
System.out.println(a.s + " " + a.i);    // 2 1
```
`s` is shared (incremented twice -> 2); each object's own `i` is 1.

```java
class Counter {
    static int count = 0;      // ONE copy, shared by the whole class
    int id;                    // every object gets its OWN copy

    Counter() { count++; id = count; }
}
new Counter(); new Counter(); new Counter();
// Counter.count == 3        <- one shared value, incremented three times
// each object's id is 1, 2, 3  <- three independent values
```

| | **static member** | **instance member** |
|---|---|---|
| How many copies | **one, per class** | **one per object** |
| Created when | the **class is loaded** | the **object is created** |
| Called as | **`ClassName.member`** | `object.member` |
| Memory area | **Method Area** | **Heap**, inside the object |
| Can it use `this`? | **no** — there is no object | yes |
| Can a static method use instance fields directly? | **no** | a normal method can use both |

**The rule that answers most questions: a static method cannot touch instance members
directly, because it may run when no object exists at all.** That is also why `main` is
`static` — the JVM must call it **before anything has been constructed**.

**A counter is the classic use**, exactly as above: `count` must be shared to tally all
objects, while `id` must be per-object. Other uses are **constants** (`static final`),
**utility methods** (`Math.sqrt`) and the **Singleton** instance.

Related items: a **static block** `static { ... }` runs **once, when the class is loaded**,
before any constructor, and is used for one-time setup; **static methods cannot be
overridden** (redefining one in a subclass **hides** it, and it resolves by **reference**
type, not object type); and a **static nested class** can be instantiated without an
instance of the outer class, unlike an inner class.
Every object can see and change the one shared static value, while each object's instance fields remain completely separate from every other object's.

### Common exam traps & quick MCQ facts

- Static = one copy per class; instance = one copy per object.
- A static method cannot directly use instance variables or `this`.
- An instance method can use both static and instance members.
- `main` is `static` so the JVM can call it without creating an object.
- Static methods are **hidden**, not overridden.
- A static member can be accessed through an object reference too, but the class name is preferred.
- Static variables are loaded once at class loading.
- Static block runs once when the class loads (standard Java, not from GfG page).

### How to answer the previous questions

- **"Output of a counter using static variable"** — count the objects created; static shared value is the total.
- **"Which can access which?"** — static -> static only; instance -> both.
- **"Why is main static?"** — runs before any object exists.
- **"Difference between static and instance method"** — use the comparison table.

*Source (GfG): Static Method vs Instance Method in Java — https://www.geeksforgeeks.org/java/static-methods-vs-instance-methods-in-java/*

## Operator Overloading in C++ (0, 0)

This bank's Friend Functions topic already covers operator overloading for `<<`/`>>` as its main use case; a dedicated, deeper question on overloading ordinary operators (`+`, `==`, `++`) is a very plausible next step.

### What it is

**Operator overloading** lets an existing operator (`+`, `-`, `==`, `++`, `[]`...) be given a **new meaning** when used with a user-defined class — another form of **compile-time polymorphism**. It makes code with custom classes natural: `a + b` instead of `a.add(b)`.

Syntax:
```
return_type operator symbol(parameters) {
    // function body
}
```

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
Complex c = a + b;              // calls operator+ automatically -> (4,6)
```

### Unary overloading (one operand)

```cpp
class Number {
    int value;
public:
    Number(int v) : value(v) {}
    void operator++() { ++value; }      // prefix ++
    void display() { cout << value; }
};
Number n(5);
++n;
n.display();                            // 6
```
For **postfix** `n++`, the member function takes a dummy `int` parameter: `Number operator++(int)`.

### Binary overloading (two operands)

```cpp
class Number {
    int value;
public:
    Number(int v) : value(v) {}
    Number operator+(const Number& n) { return Number(value + n.value); }
    void display() { cout << value; }
};
Number n1(5), n2(10);
Number n3 = n1 + n2;        // same as n1.operator+(n2)
n3.display();               // 15
```

### Three ways to implement it

```
Member function   : defined INSIDE the class - the simplest, most common way
Friend function     : a non-member allowed private access, needed when the
                     LEFT operand isn't an object of the class (e.g. cout << obj)
Global function      : a plain non-member, non-friend function - works only
                     if all needed data is already public
```

| Feature | Member function | Non-member function |
|---|---|---|
| Defined | Inside the class | Outside the class |
| Left operand | The calling object (`this`) | Passed as an argument |
| Private access | Direct | Needs friendship |
| Call form | `a.operator+(b)` | `operator+(a, b)` |

Stream I/O example (must be non-member friend):
```cpp
friend ostream& operator<<(ostream& out, const Complex& c) {
    out << c.real << "+" << c.imag << "i";
    return out;
}
```

### Rules and restrictions

```
At least ONE operand must be a user-defined type
Cannot CREATE brand new operators (no overloading @ or $)
Cannot change an operator's PRECEDENCE, ASSOCIATIVITY or how many operands it takes
Cannot overload only for built-in types (int + int stays unchanged)
= , [] , () , -> can be overloaded ONLY as member functions
```
```
Operators that CANNOT be overloaded:
    ::  (scope resolution)     .   (member access)
    .*  (pointer-to-member)    ?:  (ternary)
    sizeof                     typeid
```
These are tied closely to fundamental language operations and have fixed meaning.

### Operators that CAN be overloaded

| Group | Operators |
|---|---|
| Arithmetic | + - * / % |
| Relational | == != < > <= >= |
| Logical | && \|\| ! |
| Bitwise | & \| ^ ~ << >> |
| Assignment | = += -= *= /= |
| Increment/decrement | ++ -- |
| Other | [] () -> ->* new delete |

### Operator function vs normal function

| Feature | Operator function | Normal function |
|---|---|---|
| Syntax | Uses `operator` keyword | Standard name |
| Invocation | Triggered by using the operator | Called by name |
| Example | `operator+()` | `add()` |

### Summary table

| Operator type | Example | Typical implementation |
|---|---|---|
| Arithmetic | `+`, `-`, `*` | Member or friend function |
| Relational | `==`, `<` | Member or friend function |
| Stream I/O | `<<`, `>>` | Must be a friend or global function |
| Increment/decrement | `++`, `--` | Member function, dummy `int` parameter for postfix |

```cpp
class Complex {
    int re, im;
public:
    // as a MEMBER: the left operand is the object itself
    Complex operator+(const Complex& b) {
        return Complex(re + b.re, im + b.im);     //  a + b  ->  a.operator+(b)
    }
    // as a FRIEND: both operands are parameters
    friend Complex operator+(const Complex& a, const Complex& b);  // -> operator+(a, b)
};
Complex c = a + b;      // reads naturally instead of a.add(b)
```

| | **Member function** | **Friend / global function** |
|---|---|---|
| Left operand | **must be an object of the class** (it becomes `this`) | may be **any type** |
| Parameters | **one fewer** — the left operand is implicit | **both** operands are parameters |
| Needed when | the left operand is always your class | the left operand is **not** your class — e.g. **`2 * obj`** or **`cout << obj`** |

**That last row is the reason friend functions exist in this context.** `obj * 2` can be a
member, because the left operand is the object — but **`2 * obj` cannot**, since you cannot
add a member function to `int`. The same applies to `cout << obj`, whose left operand is an
`ostream`. So those must be written as **global or friend** functions.

**The rules that get asked:** operator overloading **gives a new meaning to an existing
operator for user-defined types** — it is **compile-time polymorphism**. You **cannot invent
new operators** (`**`), **cannot change precedence, associativity or arity**, and **cannot
overload** `.` `.*` `::` `?:` or `sizeof`. The operators `=`, `()`, `[]` and `->` **must be
member functions**. **Java does not support operator overloading at all** — the single
exception being `+` for String concatenation, which is built into the language.
Whichever form is used, the compiler translates `a + b` for a class type into a call to whatever `operator+` was defined for it — exactly as it already does for built-in types like `int`.

### Common exam traps & quick MCQ facts

- Operator overloading = **compile-time** polymorphism.
- Not overloadable: `::`, `.`, `.*`, `?:`, `sizeof`, `typeid`.
- You cannot create new operators or change precedence/associativity/operand count.
- At least one operand must be a user-defined type.
- `<<` and `>>` for streams must be non-member (friend) functions.
- Binary operator as member function takes **one** parameter; unary takes **zero**.
- Postfix `++` uses a dummy `int` parameter.
- `=`, `[]`, `()`, `->` must be member functions.
- Java does not support user operator overloading (only built-in `+` for strings) (standard fact, not from GfG page).

### How to answer the previous questions

No previous questions are listed. Expected patterns:
- **"Define operator overloading"** — give new meaning to an operator for user-defined types; compile-time polymorphism.
- **"Which operators cannot be overloaded?"** — `::`, `.`, `.*`, `?:`, `sizeof`, `typeid`.
- **"Write operator+ for a class"** — use the Complex/Number template.
- **"Why friend for `<<`?"** — left operand is `cout`, not the class object.
- **"Output of ++n code"** — apply the overloaded body (e.g. 5 becomes 6).

*Source (GfG): Operator Overloading in C++ — https://www.geeksforgeeks.org/cpp/operator-overloading-cpp/*

## UML Class Diagrams & OOAD (0, 0)

Since this bank already tests class design directly ("design a class for X"), UML class diagrams — the standard way to visually plan that design before writing code — are a plausible next topic, especially in software-engineering-leaning papers.

### What a UML class diagram is

A **UML class diagram** visually represents a system's classes, their attributes, their methods, and the relationships between them. It is used during **Object-Oriented Analysis and Design (OOAD)**, before or alongside coding. (UML = Unified Modeling Language.)

*Analogy:* an architect's blueprint — you agree on the plan before building.

### The three-part class box

```
+-------------------+
|     ClassName      |   <- 1. name (top, centered, bold)
+-------------------+
| - attribute1: type |   <- 2. attributes (fields), with visibility marks
| - attribute2: type |
+-------------------+
| + method1(): type  |   <- 3. methods, with visibility, parameters, return type
| + method2(): type  |
+-------------------+
```
```
Visibility marks :  +  public      -  private      #  protected      ~  package/default
```
Parameter direction can be shown as **in**, **out** or **inout**.

### Relationships between classes (eight kinds)

| Relationship | Meaning | Symbol |
|---|---|---|
| Association | General link between two classes | Solid line |
| Directed association | Link with a direction | Line with open arrow |
| Aggregation | Weak "has-a": part can exist without the whole | Hollow diamond |
| Composition | Strong "has-a": part dies with the whole | Filled diamond |
| Generalization | Inheritance, "is-a" | Hollow triangle arrow to parent |
| Realization | Class implements an interface | Dashed line with hollow triangle |
| Dependency | One class temporarily uses another | Dashed arrow |
| Usage | A class uses services of another | Dashed arrow (stereotype "use") |

```
  Car ◇----- Wheel        (Aggregation: a Wheel can exist without the Car)
  House ◆----- Room        (Composition: a Room cannot exist without the House)
  Dog -------▷ Animal      (Inheritance)
```

### Aggregation vs composition

| Point | Aggregation | Composition |
|---|---|---|
| Strength | Weak | Strong |
| Part lifetime | Independent of whole | Dies with the whole |
| Diamond | Hollow | Filled |
| Example | Department - Teacher | House - Room |

### Mermaid class diagram example

![A UML class diagram: a superclass Animal with attributes age Int and gender String and methods isMammal() and mate(), connected by a hollow triangle inheritance arrow to subclasses Duck, Fish and Zebra, each with their own attributes and methods](images/uml-class-animal-gfg.webp)

*A **UML class diagram** and the notation it uses. Each class is a **three-compartment box: the class name, then its attributes, then its methods**. The symbol in front of each member is its **visibility — `+` public, `−` private, `#` protected, `~` package** — so `+age: Int` is a public attribute and `-Swim()` in `Fish` is a private method. Attributes are written **`name: type`** and methods **`name(parameters): returnType`**; *italics* mean **abstract**, and <u>underlined</u> members are **static**. The **hollow triangle pointing at `Animal`** is **generalization** — inheritance — so `Duck`, `Fish` and `Zebra` are subclasses, and notice `Duck` **overriding** the inherited `isMammal()` and `mate()`. A class diagram is a **structural** UML diagram: it shows what exists and how it is related, not what happens over time — the behavioural diagrams are **use case, sequence, activity and state**, of which the **sequence diagram** (objects on a timeline exchanging messages) is the one most often paired with this in exams. **Multiplicity** (`1`, `0..1`, `1..*`) is written at the ends of an association to say how many objects take part. The whole point of drawing one is to settle the design **before** writing code, which is what **OOAD** — object-oriented analysis and design — means. (Diagram: GeeksforGeeks, "UML Class Diagrams".)*
The hollow-triangle arrow is UML's standard symbol for inheritance, pointing from the more specific subclass up to its more general superclass.

### Worked example — reading a diagram

```
Student
- name: String
- roll: int
+ getName(): String
+ setRoll(r: int): void
```
Reading it: class `Student`; two **private** attributes (`name`, `roll`); two **public** methods; `getName` returns a String; `setRoll` takes an int and returns nothing. This also shows encapsulation (private data, public methods).

### Why it is used / advantages

- **Planning:** agree on class design before writing code.
- **Communication:** shared picture for developers, designers, stakeholders.
- **Documentation:** records design for later maintenance.
- Speeds up system design and analysis; supports forward and reverse engineering.
- Reinforces object-oriented principles.

### Applications

- Software design and architecture planning.
- Database modelling and data-structure representation.
- System maintenance and documentation.
- Object-oriented analysis and design; large enterprise applications.

### Common exam traps & quick MCQ facts

- Class box has **three** compartments: name, attributes, methods.
- `+` public, `-` private, `#` protected, `~` package.
- Hollow diamond = aggregation; **filled** diamond = composition.
- Hollow triangle arrow = inheritance (generalization).
- Dashed line + hollow triangle = realization (interface implementation).
- Composition: the part cannot exist without the whole.
- UML class diagram is a **static structure** diagram (not behaviour/time).
- OOAD = Object-Oriented Analysis and Design.
- Association is the most general relationship.

### How to answer the previous questions

No previous questions are listed. Expected patterns:
- **"Draw a class diagram for X"** — three-part box with private attributes and public methods; add relationships (inheritance arrow, composition diamond).
- **"Aggregation vs composition"** — use the table above.
- **"What do +, -, # mean?"** — public, private, protected.
- **"Name the relationships"** — association, aggregation, composition, generalization, realization, dependency.

*Source (GfG): UML Class Diagram — https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-class-diagrams/*

## Python OOP Basics (0, 0)

Since this bank already names Python as one of the OOP languages, and other IT chapters in this bank cover multiple languages, basic Python OOP syntax (classes, `self`, dunder methods) is a plausible next exam topic.

### Why OOP in Python

Object-oriented programming helps build modular, maintainable and scalable applications by modelling real-world things as **objects** created from **classes**. Python supports all four pillars: encapsulation, inheritance, polymorphism and abstraction.

### Defining a class in Python

A **class** is a blueprint; an **object** is a specific instance of it.
```python
class Student:
    school = "BUET"                       # CLASS attribute - shared by all
    def __init__(self, name, roll):      # the CONSTRUCTOR - runs on creation
        self.name = name                  # instance attribute
        self.roll = roll

    def display(self):                    # an instance METHOD
        print(f"{self.name}, roll {self.roll}")

s1 = Student("Rahim", 5)                  # object creation - no `new` keyword
s1.display()                              # Rahim, roll 5
print(s1.school)                          # BUET
```
- `school` is shared across all Student objects.
- `__init__()` runs automatically on object creation.
- An object has **state** (attributes), **behaviour** (methods) and **identity** (unique name/id).

### What `self` means

`self` refers to the **current object** the method was called on — Python passes it automatically as the first parameter of every instance method, though it is written explicitly (unlike Java's implicit `this`).
```python
s1.display()      # Python actually calls Student.display(s1)
```
- `self` is a strong **convention**, not a reserved keyword — any name would technically work, but every Python programmer uses `self`.

### Class attribute vs instance attribute

| Point | Class attribute | Instance attribute |
|---|---|---|
| Defined | In class body | Inside `__init__` using `self.` |
| Shared? | Yes, by all objects | No, each object has its own |
| Access | `ClassName.attr` or `obj.attr` | `obj.attr` |

### The four pillars in Python

| Pillar | Meaning | Python way |
|---|---|---|
| Inheritance | Child class gets parent's properties and methods | `class Dog(Animal):` |
| Polymorphism | Same operation, different behaviour | Same method name in different classes |
| Encapsulation | Bundle data and methods, restrict access | `_name`, `__name` convention |
| Abstraction | Hide details, show only what is needed | Abstract classes (`abc` module) |

```python
class Animal:
    def speak(self): print("Some sound")
class Dog(Animal):                 # inheritance
    def speak(self): print("Woof")  # overriding -> polymorphism
Dog().speak()                      # Woof
```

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
```python
class P:
    def __init__(self, x): self.x = x
    def __str__(self): return f"P({self.x})"
    def __eq__(self, o): return self.x == o.x
print(P(3))             # P(3)
print(P(3) == P(3))     # True
```
"Dunder" = double underscore at both ends.

```python
class Student:
    school = "BUET"                      # CLASS variable - shared by all students

    def __init__(self, name, marks):     # the constructor
        self.name  = name                # INSTANCE variables - one set per object
        self.marks = marks

    def show(self):                      # 'self' is EXPLICIT in every method
        print(self.name, self.marks)

s = Student("Rahim", 85)                 # __init__ runs automatically
s.show()                                 # really Student.show(s)
```

| Python | What it is | Java equivalent |
|---|---|---|
| **`__init__`** | the **constructor**, run automatically on creation | `ClassName()` constructor |
| **`self`** | the current object — **written out explicitly as the first parameter of every method** | `this` (implicit) |
| **`__str__`** | what `print(obj)` shows | `toString()` |
| **`__del__`** | destructor, called when the object is garbage-collected | `finalize()` (deprecated) |
| **`_name`** | convention meaning "internal, please don't touch" | `protected` |
| **`__name`** | **name mangling** — becomes `_Class__name`, the nearest thing to private | `private` |

**The differences from Java that get asked.** Python has **no `private` or `public`
keywords** — access control is **by convention** (`_` and `__`), not enforced by the
language. **`self` must be written explicitly** in every method definition, where Java's
`this` is implicit. Python **does support multiple inheritance** (`class C(A, B):`),
resolving the diamond problem with the **MRO — Method Resolution Order**, which Java avoids
by forbidding it. And Python is **dynamically typed**, so there is **no method overloading**
by signature — a second definition simply replaces the first; default arguments or
`*args` are used instead. **Overriding works normally**, and `super().__init__()` calls the
parent constructor.
Every instance method in Python takes `self` as an explicit reminder of exactly which object's data the method is working on.

### Common exam traps & quick MCQ facts

- Python constructor is `__init__` (not the class name).
- No `new` keyword in Python.
- `self` is the first parameter of instance methods; it is a convention, not a keyword.
- Python supports multiple inheritance of classes.
- No true private members; `__name` triggers name mangling.
- `__str__` controls `print(obj)`; `__eq__` controls `==`.
- Class attributes are shared; instance attributes are per object.
- Class is created using the `class` keyword.

### How to answer the previous questions

No previous questions are listed. Expected patterns:
- **"What is `self`?"** — reference to the current object, first parameter of instance methods.
- **"Which method is the constructor?"** — `__init__`.
- **"Difference between Java and Python OOP"** — use the table above.
- **"Write a Python class with constructor and method"** — use the Student template.
- **"Output of print(obj)"** — if `__str__` is defined, its return value; otherwise a default object description.

*Source (GfG): Python OOP Concepts, self in Python — https://www.geeksforgeeks.org/python/python-oops-concepts/, https://www.geeksforgeeks.org/python/self-in-python-class/*
