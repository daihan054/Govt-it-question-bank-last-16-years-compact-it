# Programming Languages — Hand Note

Source: `all-previous-year-answer/written-answers/programming-languages.md` and `all-previous-year-answer/mcq-answers/programming-languages.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [.NET Framework & Visual Basic (7, 6)](#net-framework--visual-basic-7-6)
2. [Python Language & Syntax (10, 0)](#python-language--syntax-10-0)
3. [Mobile & Android Development (7, 0)](#mobile--android-development-7-0)
4. [Programming Language Basics (Control Structures & Syntax) (0, 1)](#programming-language-basics-control-structures--syntax-0-1)

# TOPIC which may come in future exam

1. [Compiler, Interpreter & Assembler (Language Translators)](#compiler-interpreter--assembler-language-translators-0-0)
2. [Generations of Programming Languages (1GL–5GL)](#generations-of-programming-languages-1gl5gl-0-0)
3. [Static vs Dynamic Typing](#static-vs-dynamic-typing-0-0)
4. [Compiled vs Interpreted Languages](#compiled-vs-interpreted-languages-0-0)
5. [JavaScript & Web Scripting](#javascript--web-scripting-0-0)
6. [C/C++ Language Fundamentals](#cc-language-fundamentals-0-0)
7. [Functional Programming Paradigm](#functional-programming-paradigm-0-0)
8. [Cross-Platform Mobile Frameworks (Flutter & React Native)](#cross-platform-mobile-frameworks-flutter--react-native-0-0)
9. [Rust & Go (Modern Systems Languages)](#rust--go-modern-systems-languages-0-0)
10. [SQL as a Query Language](#sql-as-a-query-language-0-0)
11. [Package Managers & Dependency Management (pip, npm, NuGet)](#package-managers--dependency-management-pip-npm-nuget-0-0)
12. [Scripting for Simulation, Modeling & Configuration of Cellular Systems (for BTCL AM syllabus)](#scripting-for-simulation-modeling--configuration-of-cellular-systems-for-btcl-am-syllabus-0-0)

---

## .NET Framework & Visual Basic (7, 6)

The **.NET Framework** is Microsoft's platform for building and running applications on Windows: a **runtime** that executes code, plus a huge **class library** of ready-made functionality. Its defining feature is **language independence** — C#, VB.NET and F# all compile down to the same intermediate language, so a class written in one .NET language can be used from another.

*Analogy:* .NET is like a big factory with one common assembly line (the CLR) and one big toolbox (the class library). Workers speaking different languages (C#, VB.NET, F#) all hand the line the same standard parts (CIL).

### Quick facts

- Version 1.0 debuted in **2002**.
- Supports over **60** languages, 11 developed by Microsoft (as per GfG).
- Used for form-based (desktop) apps, web applications and web services.
- Evolved from **OLE** (Object Linking and Embedding) to **COM** (Component Object Model) to **.NET**.
- Main tool: **Visual Studio**.

### Languages on .NET

| Language | Note |
|---|---|
| C# | Modern, object-oriented |
| VB.NET | Beginner-friendly, Basic-like syntax |
| F# | Functional-first |
| C++ (managed) | Managed-code extension of C++ |
| J# | For Java developers (old) |
| IronPython, IronRuby | Python and Ruby on .NET |
| JScript.NET and others | Also supported |

### The main components

```
CLR   Common Language Runtime   : the EXECUTION ENGINE — JIT compilation,
                                   garbage collection, type safety,
                                   exception handling, thread management,
                                   security. This is the single most
                                   important component to name first.
CTS   Common Type System         : makes C# `int` and VB.NET `Integer`
                                   the SAME type underneath, enabling
                                   cross-language use
CLS   Common Language Specification : a SUBSET of CTS — the minimum rules
                                   every .NET language must follow to
                                   interoperate with the others
BCL   Base Class Library          : core classes — System, collections,
                                   file I/O, threading, networking
FCL   Framework Class Library      : BCL + ASP.NET, ADO.NET, WinForms/WPF,
                                   LINQ, XML, WCF
CIL/MSIL                            : the CPU-independent intermediate
                                   code every .NET compiler produces
Assemblies                           : the unit of deployment (.dll/.exe):
                                   CIL + metadata + a manifest
JIT Compiler                          : converts CIL to native machine
                                   code, method by method, on first call
CAS   Code Access Security             : restricts what code may do,
                                   based on where it came from
```

### Inside the CLR (what the CLR contains)

| Part | Job |
|---|---|
| Class loader | Loads modules only when needed (saves start-up time and memory) |
| Type checker | Enforces type safety using CTS and CLS |
| Exception manager | Handles exceptions whatever language threw them |
| Security engine | Permissions at code, folder and machine level |
| Debug engine | Debugging managed code |
| JIT compiler | MSIL to machine code, results cached |
| Code manager | Manages managed code |
| Garbage collector | Frees memory that is no longer used |
| Thread support | Parallel execution via `System.Threading` |
| COM marshaller | Interoperability with COM components |

### The layered architecture

```
+------------------------------------------------+
| Applications : ASP.NET , WinForms , WPF , WCF   |
+------------------------------------------------+
|  FCL - Framework Class Library (includes BCL)   |
+------------------------------------------------+
|  CLR : JIT , Garbage Collector , CTS , CLS ,    |
|        security , exception handling            |
+------------------------------------------------+
|               Windows Operating System          |
+------------------------------------------------+
```
- **Managed code** runs under the CLR, which handles its memory, types and security automatically; **unmanaged code** (like plain C/C++) manages its own memory.
- The CLR is to .NET roughly what the **JVM** is to Java — but the JVM was built to run *one* language on many platforms, while the CLR was built to run *many* languages on one platform (though `.NET Core`/modern `.NET` and the open-source **Mono** made it cross-platform too).

### How a .NET program runs (step by step)

1. You write source code in C# / VB.NET.
2. The language compiler produces **CIL (MSIL)** plus metadata, packed in an **assembly** (.exe/.dll).
3. At run time the CLR loads the assembly.
4. The **JIT** compiles each method to native code the first time it is called.
5. The CLR runs it and manages memory, security and exceptions.

### Garbage collection — a closer look

```
An object is GARBAGE once no reference reaches it from a ROOT (a static
field, a local variable on the stack, a CPU register).

Gen 0 : newly created objects — collected often, very fast
Gen 1 : survivors of one Gen 0 collection — a buffer zone
Gen 2 : long-lived objects (static data, caches) — collected rarely,
        because it is expensive
LOH   : Large Object Heap, for objects over 85,000 bytes
```
```
Phases : MARK (find everything still reachable) -> SWEEP (treat the rest
         as free) -> COMPACT (slide survivors together into one block)
```
- Unmanaged resources (files, sockets, DB connections) are **not** cleaned up by the GC — they still need `Dispose()`/`using`.
- For the written question "GC in .NET 4 vs earlier": .NET 4 introduced **background (concurrent) garbage collection** for Gen 2, so the app pauses less; older versions used a blocking collection that paused all threads longer. (not from GfG)

### Practical VB.NET/C# points often asked

```
Local variable   : declared INSIDE a method, exists only while it runs
ShowDialog()       : opens a form MODALLY (blocks the rest of the app)
Show()              : opens a form MODELESSLY (non-blocking)
Regasm               : registers a .NET assembly's metadata so COM
                       clients can use it
Constructor rule       : must have NO return type at all — `public int
                       BankAccount()` is a plain method, not a constructor
```
- "The reference library of Visual Basic books" in the old MSDN sense is the **MSDN Library** (not from GfG).

### Advantages and disadvantages

| Advantages | Disadvantages |
|---|---|
| Multi-language support with shared libraries | Some features optimised mainly for Windows |
| Cross-platform via .NET Core and Mono | Large storage and resource needs |
| Rich tools and libraries speed up development | Some tools need paid licences |
| Built-in security (CAS, type safety) | Not ideal for low-level / high-performance work |
| Automatic memory management | Learning curve for beginners |

```
   C# / VB.NET source
          |  compiler (csc / vbc)
          v
   CIL + metadata  =  an ASSEMBLY (.exe or .dll)   <- platform-NEUTRAL
          |
          |  CLR loads it, JIT compiles on first call
          v
   native machine code  ---- managed by ----> GARBAGE COLLECTOR
```

| Term | Meaning |
|---|---|
| **CIL / MSIL** | **Common Intermediate Language** — the bytecode every .NET language compiles to |
| **Assembly** | the deployable unit: **CIL + metadata**, as a `.exe` or `.dll` |
| **CLR** | **Common Language Runtime** — the virtual machine: loads assemblies, **JIT compiles**, manages memory and security |
| **JIT** | compiles CIL to **native code at run time**, the first time each method is called |
| **GC** | reclaims unreachable objects automatically — **"managed code"** means memory is managed for you |
| **CTS / CLS** | the shared type system and language rules that let C#, VB.NET and F# interoperate |

**Why every .NET language compiles to the same CIL** is the point of the design: a VB.NET
class can be inherited by a C# class, because by the time the CLR sees them **both are
CIL**. The language is a front end; the runtime is common.

**The parallel with Java is the standard comparison** — **source → bytecode → VM with JIT
and GC** is the same architecture, with **CIL/CLR** in place of **bytecode/JVM**. The
historic difference (.NET on Windows only, Java cross-platform) has gone with **.NET Core /
.NET 5+**, which runs on Linux and macOS too.
Whatever .NET language the source is written in, it all converges on the same intermediate CIL code, which the CLR then turns into native code and manages for the rest of the program's life.

### Common exam traps & quick MCQ facts

- CLR = **Common Language Runtime** = execution engine / virtual machine of .NET.
- CTS (types) vs CLS (rules subset) — CLS is a **subset** of CTS.
- BCL is part of FCL.
- Compiled output is **CIL/MSIL**, not machine code; JIT converts to native code.
- Assembly = deployment unit with CIL, metadata, manifest.
- `.NET` is language-independent; supports C#, VB.NET, F# and more.
- `ShowDialog()` = modal; `Show()` = modeless.
- A constructor has no return type and the class's name.
- `Regasm` registers assemblies for COM.
- GC generations: Gen 0, 1, 2 plus LOH (85,000 bytes).
- First released in 2002; developed by Microsoft.

### How to answer the previous questions

- **"What is .NET framework? List its components"** — one-line definition, then CLR, CTS, CLS, BCL/FCL, CIL, assemblies, JIT, CAS (use the component box).
- **"What is CLR?"** — the runtime/virtual machine that executes managed code and provides memory management, security, exceptions, threads; list its parts.
- **"Microsoft .NET is ___ / .NET can be used in ___"** — a software framework; used for desktop, web, mobile, cloud apps and services.
- **"What is garbage collection? .NET 4 vs earlier"** — automatic memory reclaim using generations and mark-sweep-compact; .NET 4 added background GC.
- **Variable declared inside a method** — local variable.
- **Display form as modal** — `ShowDialog()`.
- **Tool to register assembly for COM** — `Regasm`.
- **BankAccount constructor error** — constructor must not have a return type (`int` is wrong).

*Source (GfG): Introduction to .NET Framework, Architecture of Common Language Runtime (CLR) — https://www.geeksforgeeks.org/c-sharp/introduction-to-net-framework/, https://www.geeksforgeeks.org/c-sharp/architecture-of-common-language-runtime-clr/*

**Previous MCQ questions:**
- **.NET can be used in the following-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)]*
- **Microsoft .NET is ________** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*
- **The reference library of Visual Basic books is called ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*
- **A variable declared inside a method is called ________.** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*
- **Which of the method is used to display the form as model in VB.NET platform?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*
- **The tool provided with .NET framework register assemblies for use by COM is ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*
- **Find any errors in the following BankAccount constructor in C#.NET public int BankAccount(){ balance=0; }** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*

**Previous Written questions:**
- **What is .NET framework? Write down the different component of .NET Framework.** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1056 (ET: AUST)]*, *[Probashi Kallyan Bank Programmer 2019 compact it 1158 (ET: AUST)]*
- **What is CLR in .NET framework? List the components of .NET Framework.** *[Bangladesh Television Assistant Programmer 2019 compact it 1066 (ET: N/A)]*, *[Investment Corporation Bangladesh Assistant Programmer 2017 compact it 1216 (ET: N/A)]*
- **List the components of .NET Framework.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162 (ET: N/A)]*
- **Write down the component of .NET Framework.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1175 (ET: N/A)]*
- **What is garbage collection? Write down the difference between garbage collection in .NET 4 and earlier version of .NET** *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1219 (ET: N/A)]*
- **What is .NET framework? Write the main components of .NET framework?** *[Agrani Bank Ltd. Officer (ICT) 2017 compact it 1224 (ET: N/A)]*

## Python Language & Syntax (10, 0)

**Python** is a high-level, general-purpose language known for being easy to read and write, with syntax that uses **indentation** instead of curly braces to mark blocks of code. It is used for web development, data analysis, automation and machine learning.

### Key language characteristics

```
Dynamically typed  : a variable's type is decided AT RUNTIME from the
                     value assigned to it — no type needs to be declared
                     in advance
Interpreted          : the Python interpreter runs the code directly
                     (CPython actually compiles to bytecode first, then
                     interprets that bytecode)
Indentation-based      : blocks are marked by CONSISTENT indentation, not
                     braces `{}` — mixing tabs and spaces raises an
                     IndentationError
```
```
Starting the interpreter from the command line:  python   (or python3)
```

### First program, comments, variables

```python
print("Hello Geeks, Welcome to Python Basics")   # print() shows output
# single-line comment
""" multi-line comment or docstring """

a = 45          # int
b = 1456.8      # float
c = "Geek"      # str
```
Variable-name rules: start with a letter or underscore, contain only letters/digits/underscores, and are not Python keywords. The same variable can later hold a different type (dynamic typing).

### Input and output

```python
val = input("Enter your value: ")        # input() ALWAYS returns a string
age = int(input("Enter your age: "))     # convert with int() / float()
```

### Core built-in data types

```
int, float, complex   : numeric types
str                     : text
list                     : ORDERED, MUTABLE   -> [1, 2, 3]
tuple                     : ORDERED, IMMUTABLE -> (1, 2, 3)
dict                       : key:value pairs   -> {'one': 1, 'two': 2}
set                         : UNORDERED, unique elements only
bool                          : True / False
```
- `{}` in Python builds a **dict** (or a set), not a code block — `A = {'one':1, 'two':2}` is valid, but `if(A>5) {print(...)}` is *not* Python syntax at all.
- A **class** is a user-defined construct, not one of Python's built-in "core" data types.

| Type | Ordered? | Mutable? | Duplicates? | Example |
|---|---|---|---|---|
| list | Yes | Yes | Yes | `[1, 2, 2]` |
| tuple | Yes | No | Yes | `(1, 2, 2)` |
| set | No | Yes | No | `{1, 2}` |
| dict | Insertion-ordered (3.7+) | Yes | Keys unique | `{1: 'a'}` |
| str | Yes | No | Yes | `'abc'` |

- A single-element tuple needs a trailing comma: `(1,)`.
- Strings support indexing: `s[1]`, and negative indexing `s[-1]` (last character).
- Falsy values: `0`, empty string/list, `None`, `False`.

### Operators and gotchas often tested

```
//   : FLOOR division — 9 // 2 = 4  (rounds DOWN to an integer)
/    : normal (true) division — 9 / 2 = 4.5
%    : remainder — 9 % 4 = 1
**   : exponentiation, and it is RIGHT-ASSOCIATIVE:
          2**3**2  means  2**(3**2) = 2**9 = 512
          (2**3)**2  is different: 8**2 = 64
```
Worked example (the 2019 question): `2**(3**2)` = 2**9 = **512**; `(2**3)**2` = 8**2 = **64**; `2**3**2` = **512** (right-to-left).

```python
lst = [1, 2, 3, 4, 5]
lst[3] = lst[1]        # lst[1] is 2, so lst[3] becomes 2
print(lst)             # [1, 2, 3, 2, 5]   (indexes start at 0)
```

Other operator groups: comparison (`== != > < >= <=`), logical (`and or not`), bitwise (`& | ^ ~ << >>`), assignment (`= += -= *= /= %=`).
`a, b = 9, 4` gives `a+b = 13`, `a%b = 1`, `a**b = 6561`.

### Conditions, loops and functions

```python
i = 20
if i < 15:
    print("smaller")
elif i == 20:
    print("i is 20")
else:
    print("other")

for i in range(0, 10, 2):    # 0 2 4 6 8
    print(i)

count = 0
while count < 3:
    count += 1

def even_odd(x):
    print("even" if x % 2 == 0 else "odd")
```
The colon `:` and the indentation after it are mandatory.

### Conversion functions

```
int(x)      : convert to integer
float(x)     : convert to floating-point, e.g. float("3.14") -> 3.14
str(x)        : convert to string
```

### The DRY principle

**Don't Repeat Yourself** — every piece of logic should exist in exactly one place, achieved through functions, classes and modules — making code **reusable** rather than **repetitive**. This is a general programming principle, but is especially natural to apply in Python given how easy functions are to write.

```
   hello.py  --compile--> hello.pyc (bytecode, cached in __pycache__)
                               |
                               v
                     Python Virtual Machine (CPython)
                          interprets the bytecode
                               |
                               v
                            output
```

**Python is usually called “interpreted”, but it is really a hybrid** — and that is the
exam point. Source is **compiled to bytecode** first (cached as `.pyc` in `__pycache__`, so
the step is skipped next time), and the **PVM then interprets that bytecode**. The
compilation is simply invisible because it is automatic.

| Feature | Detail |
|---|---|
| Typing | **dynamically typed** (type checked at run time) but **strongly typed** (`"2" + 2` is an error) |
| Blocks | defined by **indentation**, not braces — the language's signature feature |
| Memory | automatic, by **reference counting plus a cycle collector** |
| Paradigm | multi-paradigm: procedural, OOP and functional |
| Implementations | **CPython** (the standard), PyPy (JIT, faster), Jython, IronPython |

**The GIL (Global Interpreter Lock)** is the limitation most often asked about: in CPython
**only one thread executes Python bytecode at a time**, so threads help with **I/O-bound**
work but give **no speed-up for CPU-bound** work — for that you use `multiprocessing`.

Python's appeal is **readability and a vast standard library**; its weakness is **speed**,
which is why heavy numerical work is pushed into C extensions such as **NumPy**.
Python's "interpreted" reputation is a bit of a simplification — under the hood, CPython compiles source to bytecode first, and only *that* bytecode is interpreted line by line.

### Common exam traps & quick MCQ facts

- Start Python from the command prompt: `python` (or `python3`).
- Python raises **IndentationError** for wrong indentation (tabs/spaces mix).
- `9 // 2` = 4; `9 / 2` = 4.5. In Python 3 `print 9//2` must be written `print(9//2)`.
- `**` is right-associative.
- `float("3.14")` converts a string to float.
- List = mutable; tuple = immutable.
- `{}` creates a dict, not a block.
- Python is dynamically typed and interpreted (bytecode via CPython).
- "Not a core data type" — class (user-defined), also functions/modules are not data types.
- `input()` returns a string.
- DRY = Don't Repeat Yourself -> reusable code.
- Indexing starts at 0; negative index counts from the end.

### How to answer the previous questions

- **Command to start Python** — `python`.
- **"What is the output of the following code?"** — trace line by line; remember `//` floors, `**` is right-associative, list indexes start at 0, and print format.
- **Which language causes IndentationError?** — Python.
- **Valid use of `{}`** — the one creating a dict/set, e.g. `A = {'one':1,'two':2}`.
- **`List[3] = List[1]`** — List[3] becomes 2 (the value at index 1).
- **DRY makes code** — reusable (less repetitive).
- **String to float** — `float()`.
- **`print 9//2`** — 4 (floor division).
- **Not a core data type** — class (user-defined).
- **`2**(3**2)`, `(2**3)**2`, `2**3**2`** — 512, 64, 512.

*Source (GfG): Learn Python Basics, Python Data Types — https://www.geeksforgeeks.org/python/python-basics/, https://www.geeksforgeeks.org/python/python-data-types/*

**Previous MCQ questions:**
- **To start Python from the command prompt, use the command _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*
- **What is the output of the following code?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*
- **Which of the following languages causes ‘Indentation Errors’ for not using tabs properly?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 180 (ET: N/A)]*
- **Which following code syntax shows a valid use of curly braces ‘{}’ in python?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)]*
- **If List= [1,2,3,4,5] and write List[3] = List[1] then what will be List[3]?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*
- **In programming language DRY principle makes the code.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*
- **Which of the following function converts a string into float in Python?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*
- **What is the output of following code? print 9//2** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*
- **Which of these is not a core data type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*
- **What are the values of the following expressions? 2** (3**2), (2**3) **2, 2**3**2** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)]*

## Mobile & Android Development (7, 0)

Mobile app development questions in this bank focus on **which languages and platforms** build mobile apps, and basic facts about Android/iOS.

### Android's technology stack

```
Base            : Android is built on a LINUX KERNEL (written in C)
System services  : mostly written in JAVA
App development   : traditionally JAVA; since Google I/O 2019, Android
                    development has been "Kotlin-first" — Kotlin is now
                    Google's officially recommended language
App package format : .apk (Android Package) — the installer format for
                    Android apps only, not compatible with iOS
```
Google announced Kotlin as an official Android language in 2017 (Kotlin was publicly released in 2016 by JetBrains). Languages that help you learn Android programming: **Java** and **Kotlin** (also C/C++ via NDK for native parts).

### Android architecture: five layers (top to bottom)

| Layer | What it holds |
|---|---|
| 1. Applications | Pre-installed apps (home, contacts, camera, gallery) and Play Store apps |
| 2. Application Framework | Activity Manager, Notification Manager, Package Manager, Window Manager, Content Providers, View System |
| 3. Android Runtime | Core libraries + Dalvik VM (register-based); Android 5.0+ uses **ART** (ahead-of-time compilation) |
| 4. Platform Libraries | Media, Surface Manager, OpenGL/SGL (graphics), SQLite (database), WebKit (browser), SSL (security) |
| 5. Linux Kernel | Device drivers (display, camera, Bluetooth, audio), security, memory/process management, networking |

![Android architecture layers listed from the top down: Applications, Application Framework, Android Runtime, Platform Libraries and Linux Kernel](../images/android-architecture.webp)

*Five layers, top to bottom. **Applications** — the apps the user sees, including the built-in ones (dialer, contacts, browser). **Application Framework** — the Java APIs apps are written against: Activity Manager, Content Providers, Notification Manager, View System. **Android Runtime** — the **ART** virtual machine (which replaced Dalvik) plus the core Java libraries; ART uses **AOT compilation** where Dalvik used JIT. **Platform Libraries** — native C/C++ libraries such as SQLite, OpenGL, WebKit and the media framework. **Linux Kernel** at the bottom — the foundation providing process and memory management, security, and the **device drivers**; this is why Android is described as Linux-based. (The original diagram spells "Architecture" and "Kernel" incorrectly.) (Diagram: GeeksforGeeks, "Android Architecture".)*
Every Android app ultimately sits on top of the same Linux kernel foundation, however different its own Java/Kotlin code might look.

### Architecture patterns for apps

- **MVC** — Model (data), View (UI), Controller (mediator).
- **MVP** — Model, View, Presenter; interface contracts, one-to-one View-Presenter.
- **MVVM** — ViewModel has no View reference; many-to-one.

### Kotlin vs Java (Android)

| Point | Java | Kotlin |
|---|---|---|
| Semicolons | Required | Not required |
| Verbosity | More verbose | More concise |
| Null safety | Nullable by default (NullPointerException risk) | Non-null by default; `?` marks nullable |
| Data classes | Manual constructors/getters/setters | `data class` keyword |
| Static members | `static` keyword | Companion objects |
| Type conversion | Some automatic (Int to Long) | Explicit |
| Smart cast | Manual cast | Automatic after `is` check |
| Jetpack Compose | Not supported | Fully supported |
| Creator | Sun / Oracle | JetBrains (open source) |

```
Why Kotlin is favoured over Java now:
    Less boilerplate code for the same result
    Built-in null-safety, preventing a whole class of crashes
    Modern features: extension functions, data classes
    Fully INTEROPERABLE with existing Java code — a project can mix both
```

### iOS

```
Built by   : Apple (exclusively — no other manufacturer's hardware runs it)
Base         : a Unix-like OS, based on Darwin (BSD)
Languages     : historically Objective-C; modern iOS apps are built in Swift
Package format : .ipa
```
The Bangla MCQ asks which company markets iOS: **Apple**.

### Android version naming — a common trivia trap

```
Each Android version has a PUBLIC name (often a dessert, historically)
and a numeric API LEVEL used by developers to target compatibility.

Example:  Android 8.0 "Oreo"  had the internal codename "Oatmeal Cookie"
          and API level 26.
          Android 11  =  API level 30 (not 24, 25 or 31 — those belong
          to other versions).
```
- These exact version-number/codename/API-level facts change with every new Android release and are easy to get wrong — always double check the *current* version when a specific number is asked. (verify for versions other than 8.0 and 11)

| Android version | API level (as commonly listed) |
|---|---|
| 7.0 Nougat | 24 |
| 8.0 Oreo | 26 |
| 9 Pie | 28 |
| 10 | 29 |
| 11 | 30 |
| 12 | 31 |
(not from GfG; verify)

| Point | Android | iOS |
|---|---|---|
| Kernel base | Linux | Darwin (BSD-based) |
| Primary language(s) | Java / Kotlin | Objective-C / Swift |
| Package format | .apk | .ipa |
| Openness | Open-source, many manufacturers | Closed, Apple hardware only |
| Maker | Google (Open Handset Alliance) | Apple |

### Common exam traps & quick MCQ facts

- Android OS is built on the **Linux kernel**; system code mostly C/C++ and Java.
- Android apps: **Java** or **Kotlin** (Kotlin-first since 2019).
- `.apk` = Android Package; iOS uses `.ipa`.
- iOS is made by **Apple** (Bangla: অ্যাপল).
- Android 8.0 internal codename = Oatmeal Cookie; API level 26. Android 11 = API 30.
- Android 5.0+ uses **ART**, earlier versions used **Dalvik**.
- Kotlin is fully interoperable with Java.
- Android Studio is the official IDE (standard fact, not from GfG).
- iOS languages: Objective-C, Swift.

### How to answer the previous questions

- **API level of Android 11** — 30.
- **Internal codename of Android 8.0** — Oatmeal Cookie (Oreo is the public name).
- **Which company markets iOS?** — Apple.
- **Language used to build Android OS** — Java (with C/C++ under the Linux kernel); if the choice list has Java, choose Java.
- **Language to learn Android programming** — Java (or Kotlin).
- **Which program helps you learn Android programming?** — Android Studio / Java/Kotlin, depending on options.
- **Phones compatible with .apk** — Android phones.

*Source (GfG): Android Architecture, Kotlin vs Java - Which One Should I Choose For Android Development — https://www.geeksforgeeks.org/android/android-architecture/, https://www.geeksforgeeks.org/blogs/kotlin-vs-java/*

**Previous MCQ questions:**
- **What is the API level of Android version 11?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)]*
- **What is the Internal Codename of Android version 8.0?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)]*
- **আইওএস (IOS) মোবাইল অপারেটিং সিস্টেমটি কোন প্রতিষ্ঠান বাজারজাত করে?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 108 (ET: N/A)]*
- **Which language was used to build Android Operating System?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
- **Which of the following programming language helps you to learn Android programming?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)]*
- **Which of the following program helps you to learn Android programming?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*
- **What smart phones are compatible of .apk file?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*

## Programming Language Basics (Control Structures & Syntax) (0, 1)

Every programming language, whatever its syntax, is built from the same small set of **control structures** — this bank's own leap-year exercise is a classic example of combining them.

### The three fundamental control structures

```
Sequence    : statements run one after another, in written order (the
              default, unless changed by the next two)
Selection    : a CONDITION decides which branch of code runs
                  if / else if / else     (most languages)
Iteration     : a block of code REPEATS while/until a condition holds
                  for, while, do-while
```
Control structures decide the **flow** of the program (which statement runs next).

### Selection types

| Type | Pattern | C/C++/Java |
|---|---|---|
| Single alternative | `If (cond) then [Module A]` | `if` |
| Double alternative | `If cond A else B` | `if-else` |
| Multiple alternatives | `If A ... else if B ... else if N` | `if-else-if` ladder (also `switch`) |

### Iteration types

| Type | Pattern | Notes |
|---|---|---|
| Repeat-For | `Repeat for i = A to N by I` | Count known in advance |
| Repeat-While | `Repeat while condition` | Condition must change inside the body or the loop never ends |

### Conditional logic — the leap year rule as an example

```
A year is a leap year if:
    it is divisible by 400,  OR
    it is divisible by 4  AND  NOT divisible by 100
```
```c
if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)) {
    printf("%d is a Leap Year.\n", year);
} else {
    printf("%d is NOT a Leap Year.\n", year);
}
```
- This is a good example of why **operator precedence and grouping** matter: without the parentheses grouping `year % 4 == 0 && year % 100 != 0` together, the logic would evaluate in the wrong order and give wrong answers for some years (e.g. 1900, which is divisible by 4 and by 100 but not by 400, and is correctly *not* a leap year).

**Full C program (answer to the written question):**
```c
#include <stdio.h>
int main() {
    int year;
    printf("Enter a year: ");
    scanf("%d", &year);
    if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0))
        printf("%d is a Leap Year.\n", year);
    else
        printf("%d is NOT a Leap Year.\n", year);
    return 0;
}
```
**Java version:**
```java
import java.util.Scanner;
public class Leap {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int year = sc.nextInt();
        boolean leap = (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);
        System.out.println(year + (leap ? " is a Leap Year." : " is NOT a Leap Year."));
    }
}
```
**Test table:**

| Year | %400 | %4 | %100 | Result |
|---|---|---|---|---|
| 2000 | 0 | 0 | 0 | Leap (divisible by 400) |
| 1900 | 300 | 0 | 0 | Not leap |
| 2024 | 24 | 0 | 24 | Leap |
| 2023 | 23 | 3 | 23 | Not leap |

### The three loop types compared

```
for    : best when the NUMBER of repetitions is known in advance
while    : checks the condition BEFORE each pass — may run ZERO times
do-while  : checks the condition AFTER each pass — always runs AT LEAST ONCE
```

| Loop | Condition checked | Minimum runs |
|---|---|---|
| for | Before each pass | 0 |
| while | Before each pass | 0 |
| do-while | After each pass | 1 |

### Python loops

```python
for i in [1, 2, 3]:          # iterates over a sequence
    print(i)
cnt = 0
while cnt < 5:
    print(cnt)               # 0 1 2 3 4
    cnt += 1
```
Python has no `do-while`.

### Break, continue and pass — controlling a loop from inside

```
break     : exits the loop IMMEDIATELY, skipping any remaining iterations
continue   : skips the REST of the current iteration only, then continues
            looping
pass        : (Python-specific) does NOTHING — a placeholder where syntax
            requires a statement but no action is needed yet
```
```python
for i in range(10):
    if i == 5: break
    print(i)             # 0 1 2 3 4
for i in range(10):
    if i % 2 == 0: continue
    print(i)             # 1 3 5 7 9
```

```
   SEQUENCE            SELECTION                 ITERATION (loop)

   statement 1       < condition ? >          +--> < condition ? >
       |              /          \            |      |         |
       v         true/            \false      |  true|         |false
   statement 2    [block A]   [block B]       |      v         v
                      \          /            |  [loop body]  exit
                       +--------+             |      |
                            |                 +------+
```

**Every program ever written is built from just these three structures** — that is the
**Structured Programming Theorem**, and it is the reason `goto` is unnecessary.

| Structure | In code |
|---|---|
| **Sequence** | statements executed one after another |
| **Selection** | `if`, `if-else`, `else-if`, **`switch`** (multi-way) |
| **Iteration** | **`for`** (count known), **`while`** (entry-controlled), **`do-while`** (exit-controlled) |

**Entry- vs exit-controlled is the examined distinction:** `for` and `while` test the
condition **before** the body, so the body may run **zero times**; `do-while` tests it
**after**, so the body **always runs at least once**.

**Jump statements:** **`break`** leaves the loop entirely, **`continue`** skips to the next
iteration, and `return` exits the function. **`goto` exists but is avoided**, because it
produces "spaghetti code" that cannot be reasoned about locally — and, by the theorem above,
is never actually needed.
Every loop, in every language, is really just this same shape: check a condition, run the body if it holds, and check again — the syntax differs, but the logic never does.

### Common exam traps & quick MCQ facts

- Three control structures: sequence, selection, iteration.
- `do-while` runs at least once; `while`/`for` may run zero times.
- Leap year: divisible by 400, or by 4 but not by 100.
- `break` exits the loop; `continue` skips to next iteration; `pass` does nothing (Python).
- `%` is the remainder operator; `==` compares, `=` assigns.
- In C, loop condition errors like `=` instead of `==` are classic bugs.
- An infinite loop happens when the condition never becomes false.
- `else if` ladder stops at the first true condition.

### How to answer the previous questions

- **Write a C/Java program for leap year** — use the formula and program above; show the if-else, and mention 1900 and 2000 as test cases.
- Related possible questions: define control structures (sequence/selection/iteration), compare loops, explain break/continue.

*Source (GfG): Control Structures in Programming Languages, Loops and Control Statements in Python — https://www.geeksforgeeks.org/dsa/control-structures-in-programming-languages/, https://www.geeksforgeeks.org/python/loops-and-control-statements-continue-break-and-pass-in-python/*

**Previous Written questions:**
- **Write a C/JAVA program to determine if a given year is a leap year or not.** *[Dhaka Power Distribution Company (DPDC) Post: Junior Assistant Manager Exam Taker: BUET Date: 27.06.2025 [bitbox it book 81]]*

## Compiler, Interpreter & Assembler (Language Translators) (0, 0)

This bank's Python topic already touches on Python being "interpreted"; the full comparison of how different language translators actually work is a natural, commonly asked next question.

### Why do we need translators?

- A CPU understands only **machine code** (binary 0s and 1s).
- Humans write in **high-level languages** (C, Java, Python) or **assembly language** (MOV, ADD).
- A **language processor (translator)** is a program that converts the human-readable source into machine code.
- Real-life analogy: a **compiler** is like translating a whole book and then giving you the finished translated book. An **interpreter** is like a live interpreter who translates sentence by sentence while you listen. An **assembler** is like a translator between two very close dialects (assembly and binary).

### The three kinds of language processor

```
Compiler     : translates the ENTIRE high-level source into machine/
               assembly code BEFORE execution, producing a separate
               executable file. Errors are all reported together, up front.
Interpreter    : translates and EXECUTES one statement at a time, with no
               separate executable produced. Errors show up only when
               that line is actually reached.
Assembler       : translates ASSEMBLY LANGUAGE (human-readable mnemonics
               like MOV, ADD) directly into machine code — much closer
               to the hardware than a compiler's input.
```

#### Compiler
- Reads the complete program, checks it, and produces **object code / executable** (for example `.exe`).
- Once compiled, the source code is **not needed** to run the program.
- Compiled code runs **faster** and can be **optimized** well.
- Shows **all errors after the full scan** (syntax errors and some semantic errors).
- Disadvantage: compiling a large program takes time; any source change needs **recompilation**.
- Examples: C, C++, C#, Go, Rust.

#### Interpreter
- Translates **one statement at a time** and runs it immediately.
- **No object code is saved**, so the source is needed on every run.
- Easier to **debug** (it stops at the failing line), more flexible.
- Slower at run time, because translation happens every time.
- Examples: Python, Ruby, Perl, MATLAB, PHP (traditionally), JavaScript (traditionally).

#### Assembler
- Input is **assembly language** (mnemonics such as `MOV AX, 5`), output is **machine code**.
- Specific to **one CPU architecture** (an x86 assembler cannot be used for ARM).
- Works in about **two passes**: pass 1 builds the symbol table (labels and addresses), pass 2 generates the machine code.
- Used in embedded systems, device drivers, boot loaders.
- Simpler and faster than a compiler, because assembly is almost one-to-one with machine instructions.

### How the three work (step by step)

1. **Compiler:** source -> lexical analysis -> syntax analysis -> semantic analysis -> intermediate code -> optimization -> code generation -> executable.
2. **Interpreter:** read one statement -> check it -> execute it -> go to the next statement.
3. **Assembler:** read assembly line -> look up mnemonic in opcode table -> replace labels with addresses -> output binary.

### Comparison table: Compiler vs Interpreter (exam favourite)

| Point | Compiler | Interpreter |
|---|---|---|
| Translates | Whole program at once | One statement at a time |
| Output | A separate executable file | No separate file — runs directly |
| Speed of the resulting program | Faster (already native code) | Slower (translated on the fly) |
| Error reporting | All errors after full compilation | Stops at the first error reached |
| Source needed to run? | No | Yes, every time |
| Optimization | Better | Limited |
| Memory | Needs more (object code is stored) | Less |
| Best for | Production | Development, learning |
| Examples | C, C++ | Classic BASIC, many shells, Python |

### Comparison table: Compiler vs Assembler

| Point | Compiler | Assembler |
|---|---|---|
| Input | High-level language | Assembly language |
| Output | Assembly or machine code | Machine code |
| Phases | Many (lexical, syntax, semantic, ICG, optimization, code gen) | Two passes |
| Complexity | More complex, more "intelligent" | Simpler |
| Mapping | One high-level statement -> many machine instructions | About one-to-one |
| Portability of input | High-level code is portable | Assembly is machine-specific |

### Hybrid languages

```
Java   : javac COMPILES source to bytecode, then the JVM INTERPRETS
         (and JIT-compiles hot paths of) that bytecode -- a genuine hybrid
Python  : CPython COMPILES source to bytecode internally, then INTERPRETS
         that bytecode -- also a hybrid under the hood, even though Python
         is usually just called "interpreted"
```

- **JIT (Just-In-Time) compiler:** compiles frequently used bytecode into native code at run time, giving near-compiled speed.
- **Bytecode** is a portable, in-between code. This is how Java achieves "write once, run anywhere".

![A compiler takes high level language and produces machine language](../images/compiler-flow-gfg.png)

![An interpreter takes high level language and produces machine language](../images/compiler-vs-interpreter-gfg.png)

*There are **three language translators**, and the exam tests the differences between them. A **compiler** reads the **whole program at once** and produces a separate **object/executable file**; it reports **all the errors together**, and once compiled the program runs **fast and without the compiler present** (C, C++). An **interpreter** translates and executes **one statement at a time**, keeps **no executable file**, **stops at the first error** — which makes debugging easier — and is **slower**, because translation happens again every run (Python, older BASIC). An **assembler** is the third one, and it is different in kind: it converts **assembly language** (mnemonics like `MOV`, `ADD`) into **machine code**, one line to roughly one instruction. Java sits between the two models: `javac` **compiles to bytecode**, and the **JVM then interprets or JIT-compiles** it — which is exactly what makes Java platform-independent. In every case the final product is **machine code (0s and 1s), the only thing the CPU can actually run**. (Diagrams: GeeksforGeeks, "Difference between Compiler and Interpreter".)*
The one thing all three share is turning something humans can read into something the CPU can actually execute — they just differ in *when* that translation happens and *what* they translate from.

### Small example: same program, different processing

```c
#include <stdio.h>
int main() {
    printf("Hello");
    return 0;
}
```
- Compiled: `gcc hello.c -o hello` creates the file `hello`; run `./hello` -> prints `Hello`. The source is no longer needed.
- If line 3 had a missing `;`, the compiler reports the error **before** anything runs. In an interpreted language the earlier lines would already have run before the faulty line is reached.

### Other related terms
- **Linker:** joins object files and libraries into one executable.
- **Loader:** loads the executable into memory to run.
- **Preprocessor:** handles `#include`, `#define` before compilation (C/C++).
- **Cross compiler:** runs on one machine but makes code for a different machine.
- **Decompiler / disassembler:** machine code back to a higher form.

### Common exam traps & quick MCQ facts
- Compiler = whole program; interpreter = line by line.
- Assembler converts **assembly -> machine code** (not high-level code).
- The compiler produces an object/executable file; the interpreter does not.
- Interpreted programs are slower; compiled programs are faster.
- Compiler lists all errors together; interpreter stops at the first.
- C and C++ are compiled; Python, Ruby, Perl are interpreted.
- Java is both: compiled to bytecode (`.class`), then interpreted/JIT by the JVM.
- A compiler for one machine producing code for another is a **cross compiler**.
- Assemblers are architecture-specific.
- The source code is not required after compilation, but is required for interpretation.
- Debugging is generally easier with an interpreter.
- Assembler is usually two-pass.

### How to answer the previous questions

There is no previous question in this exact topic, but these patterns are likely:
- **"Define compiler / interpreter / assembler."** Give one line each from the three-processor box above.
- **"Difference between compiler and interpreter."** Draw the comparison table; give at least 5 points (unit translated, output, speed, errors, source needed).
- **"Which translates assembly to machine code?"** Assembler.
- **"Is Java compiled or interpreted?"** Both: `javac` -> bytecode -> JVM interprets/JIT.
- **"Name a compiled and an interpreted language."** C/C++ and Python/Ruby.
- **"Role of linker/loader?"** See the related terms list.

*Source (GfG): Language Processors: Assembler, Compiler and Interpreter, Difference Between Compiler and Interpreter, Difference between Compiler and Assembler — https://www.geeksforgeeks.org/computer-science-fundamentals/language-processors-assembler-compiler-and-interpreter/, https://www.geeksforgeeks.org/compiler-design/difference-between-compiler-and-interpreter/, https://www.geeksforgeeks.org/compiler-design/difference-between-compiler-and-assembler/*

## Generations of Programming Languages (1GL–5GL) (0, 0)

Given this bank's mix of Python, .NET/VB and Android-language questions, a question tracing how programming languages evolved into today's high-level languages is a plausible, classic exam topic.

### What is a "generation"?

- A **generation** groups languages by how far they are from the hardware and how close they are to human thinking.
- Each new generation is **easier for humans** but needs **more translation work** for the machine.
- Real-life analogy: giving directions. 1GL = "turn the steering 12 degrees", 2GL = "turn left at the mosque", 3GL = "go to the airport by this route", 4GL = "take me to the airport", 5GL = "get me there in the cheapest way before 5 pm".

### The five generations

```
1GL  Machine language     : raw BINARY (0s and 1s) -- the only language the
                            CPU truly understands directly. Extremely fast,
                            but unreadable and completely hardware-specific.

2GL  Assembly language      : human-readable MNEMONICS (MOV, ADD, JMP),
                            translated to machine code by an ASSEMBLER.
                            Still tied to one specific CPU architecture.

3GL  High-level, procedural   : English-like, step-by-step instructions --
                            C, Pascal, FORTRAN, COBOL. Portable across
                            hardware; needs a compiler or interpreter.

4GL  Non-procedural            : the programmer states WHAT is wanted, not
                            the step-by-step HOW -- SQL, FoxPro, Focus.
                            Common in database query and report tools.

5GL  Constraint/AI-based         : the programmer states CONSTRAINTS or
                            GOALS, and the system works out how to solve
                            them -- used in AI, logic programming (Prolog).
```

| Generation | Example | Closer to... |
|---|---|---|
| 1GL | Binary machine code | The hardware |
| 2GL | Assembly (MOV, ADD) | The hardware |
| 3GL | C, Pascal, FORTRAN | The programmer |
| 4GL | SQL, FoxPro | The problem domain |
| 5GL | Prolog, AI constraint systems | The goal itself |

| Generation | What it is | Example | Human-friendly? |
|---|---|---|---|
| **1GL** | **machine code** — raw binary | `10110000 01100001` | **no** — machine-dependent, almost unwritable |
| **2GL** | **assembly** — mnemonics, needs an **assembler** | `MOV AL, 61h` | slightly |
| **3GL** | **high-level procedural** — says **HOW** | **C, C++, Java, Pascal, FORTRAN** | **yes**, and portable |
| **4GL** | **non-procedural** — says **WHAT**, not how | **SQL**, report generators, MATLAB | very |
| **5GL** | **constraint/AI-based** — state the problem and constraints | **Prolog**, Mercury | closest to natural language |

**The 3GL vs 4GL distinction is the one examiners want:** a 3GL is **procedural** — you
write the algorithm step by step. A 4GL is **declarative** — `SELECT name FROM students
WHERE marks > 80` states **what** you want and leaves **how** to fetch it entirely to the
database engine. You never write the loop.

**The trend across the generations** is the other half of the answer: each one moves
**further from the hardware and closer to human thinking**, trading **fine control and raw
speed** for **productivity and portability**. 1GL and 2GL are **machine-dependent**; from
3GL on, the same source runs on different machines after recompilation.
Each generation moves further away from what the *hardware* needs to hear, and closer to how a *human* naturally describes the problem.

### Each generation in detail

#### 1GL - Machine language
- Written in **binary** (or sometimes hex). Example: `10110000 01100001`.
- **No translator needed** - the CPU runs it directly.
- Advantages: fastest execution, no translation overhead.
- Disadvantages: very hard to learn, read, debug; different for every CPU.

#### 2GL - Assembly language
- Uses **mnemonics**: `MOV AX, 5`, `ADD AX, BX`.
- Needs an **assembler** to convert to machine code.
- Advantages: easier than binary, easier to modify and fix errors.
- Disadvantages: **machine-dependent** (each architecture has its own instruction set), still long and tedious.
- Used in device drivers, embedded systems, boot loaders.

#### 3GL - High-level (procedural) languages
- English-like statements: `if`, `while`, `printf`.
- Languages: C, Pascal, FORTRAN, COBOL; C++, Java are also 3GL.
- Advantages: easy to read, fewer lines, **portable** to other machines.
- Disadvantages: needs a **compiler or interpreter**; a different compiler per machine.

#### 4GL - Non-procedural languages
- Tell the computer **what** result you want, not **how**.
- Examples: SQL, FoxPro, Focus, report generators.
- Advantages: easy to learn, **faster application development**, fewer errors.
- Disadvantages: high memory use, **less control of hardware**, less flexible.

Example (4GL, SQL):
```sql
SELECT name FROM student WHERE marks > 80;
```
You never write a loop; the database decides how to find the rows.

#### 5GL - Constraint / AI languages
- Programmer defines **constraints or facts**; the system finds the solution.
- Examples: **Prolog**, **LISP** (also Mercury, OPS5).
- Used in artificial intelligence, expert systems, natural-language processing.
- Advantages: automated decision-making, less programmer effort.
- Disadvantages: complex, needs expensive resources.

### Low-level vs high-level

| Point | Low-level (1GL, 2GL) | High-level (3GL and above) |
|---|---|---|
| Closeness | Near hardware | Near human |
| Portability | Machine-dependent | Mostly portable |
| Speed | Fastest | Slower (translation) |
| Ease | Hard | Easy |
| Translator | None / assembler | Compiler / interpreter |

### Procedural vs non-procedural
- **Procedural (3GL):** lists the steps (HOW). Example: C loop to find the maximum.
- **Non-procedural (4GL):** states the result (WHAT). Example: SQL `SELECT MAX(marks)`.

### Common exam traps & quick MCQ facts
- 1GL = machine language; 2GL = assembly; 3GL = high-level; 4GL = non-procedural; 5GL = AI.
- Machine language needs **no translator**.
- Assembly needs an **assembler**.
- C, Pascal, FORTRAN, COBOL, C++, Java are **3GL**.
- SQL and FoxPro are **4GL** (not 3GL).
- Prolog and LISP are **5GL / AI languages**.
- Only 1GL and 2GL are **machine-dependent** (low-level).
- 4GL is also called a **non-procedural** or "very high-level" language.
- 5GL is based on **constraints/logic**, not algorithms.
- The fastest generation to execute is 1GL; the easiest to program is the highest.
- "Which generation does SQL belong to?" -> 4th.

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"Name the generations of programming language."** List 1GL-5GL with one example each (table above).
- **"Which language is machine language / assembly?"** 1GL binary; 2GL mnemonics.
- **"SQL belongs to which generation?"** 4GL, non-procedural.
- **"Difference between low-level and high-level language."** Use the comparison table above.
- **"Write advantages/disadvantages of assembly language."** Use the 2GL bullets.
- **"What is a 5GL?"** Constraint-based AI languages such as Prolog.

*Source (GfG): Generations of Programming Languages — https://www.geeksforgeeks.org/blogs/generation-programming-languages/*

## Static vs Dynamic Typing (0, 0)

Since this bank's Python topic already tests that Python is dynamically typed (no type declarations needed), a dedicated compare-and-contrast question against statically typed languages is a plausible next step.

### What is a "type"?
- A **data type** tells what kind of value a variable holds (integer, string, float) and what you may do with it.
- **Type checking** = verifying that operations match the types (you cannot subtract a string from a number).
- The question is **when** the check happens: before running (static) or while running (dynamic).

### The core difference

```
Static typing   : a variable's type is checked at COMPILE TIME, and is
                  usually fixed once declared
                       int x = 5;      // C, C++, Java -- type is FIXED

Dynamic typing    : a variable's type is checked at RUNTIME, decided by
                  whatever value is currently assigned -- the SAME
                  variable can hold different types at different times
                       x = 5           # Python
                       x = "hello"     # now a string -- perfectly legal
```

| Point | Static typing | Dynamic typing |
|---|---|---|
| Type checked | At compile time | At runtime |
| Type declaration | Usually required | Not required |
| Catches type errors | Early (before running) | Late (only when that line runs) |
| Flexibility | Lower | Higher |
| Examples | C, C++, Java | Python, JavaScript, Ruby |

### Static typing in more detail
- Types are known **before** execution; the compiler rejects mismatches.
- Some languages need **explicit declaration** (C, C++, Java). Others have **type inference** (Scala, Haskell) - still static, but the compiler guesses the type.
- Java example:
```java
String a;
a = "Java is good";   // OK
a = 5;                // COMPILE ERROR: int cannot be converted to String
```
- Line 3 fails during compilation, so the program never runs.

### Dynamic typing in more detail
- Types belong to **values**, not variables; a variable can change type.
- Python example:
```python
a = "hello"
print(type(a))   # <class 'str'>
a = 5
print(type(a))   # <class 'int'>
```
- Functions work with many types:
```python
def add(a, b):
    return a + b

print(add('hello', 'world'))   # helloworld  (concatenation)
print(add(2, 4))               # 6           (addition)
```
- The risk: `add("a", 4)` crashes with a `TypeError` only **when that line executes**.
- Without annotations, it is unclear what a function expects.

### Trade-offs

```
Static typing advantages    : errors caught EARLY, better tooling/
                              autocomplete, often faster since the
                              compiler knows exact types in advance
Dynamic typing advantages     : less boilerplate code, faster to prototype,
                              more flexible for quick scripts
Dynamic typing risk            : a type-related bug can lie hidden until
                              that exact code path finally runs in
                              production
```

### Duck typing
- **Duck typing** (common in Python) takes dynamic typing further: an object is usable wherever its *behaviour* fits ("if it walks like a duck and quacks like a duck..."), regardless of its declared class.
- It is related to dynamic typing: the **methods an object has** matter more than its class.
```python
class Duck:
    def quack(self): print("Quack")
class Dog:
    def bark(self): print("I just bark")

def make_it_quack(animal):
    animal.quack()

make_it_quack(Duck())   # works
make_it_quack(Dog())    # AttributeError - no quack()
```

| | **Static typing** | **Dynamic typing** |
|---|---|---|
| Types checked | **at compile time** | **at run time** |
| Declaration | usually explicit (`int x = 5;`) | inferred from the value (`x = 5`) |
| Errors found | **before the program runs** | **only when that line executes** |
| Speed | **faster** — the compiler knows the types | slower — types checked constantly |
| Flexibility | less | **more** |
| Tooling | **better autocomplete and refactoring** | weaker |
| Examples | **C, C++, Java, C#, Go, Rust** | **Python, JavaScript, Ruby, PHP** |

**The practical trade-off: static typing catches a whole class of bugs before the program
ever runs, at the cost of ceremony; dynamic typing is quicker to write but lets a type
error survive until that exact line is reached in production.**

**Do not confuse static/dynamic with strong/weak** — the classic trap. They are
**different axes**: *when* types are checked versus *how strictly* they are enforced.
**Python is dynamically but strongly typed** (`"2" + 2` raises an error), while
**JavaScript is dynamically and weakly typed** (`"2" + 2` silently gives `"22"`).
**C is statically but relatively weakly typed**, since casts let you reinterpret anything.

Modern languages blur the line: **type inference** (`var` in C#, `auto` in C++, `:=` in Go)
keeps static checking without the verbosity, and **TypeScript** and **Python type hints**
add optional static checking to dynamic languages.
The same underlying question — "what type is this variable?" — is simply answered at a different stage of the program's life by the two approaches.

### Strong vs weak typing (do not confuse!)
- **Static/dynamic** = WHEN types are checked.
- **Strong/weak** = how strictly the language stops mixing types.
- Python is **dynamic and strong** (`"5" + 3` is an error). JavaScript is **dynamic and weak** (`"5" + 3` gives `"53"`). C is **static but fairly weak** (implicit casts allowed).

### Languages quick list

| Static | Dynamic |
|---|---|
| C, C++, Java, C#, Go, Rust, Pascal, Scala, Haskell | Python, JavaScript, Ruby, PHP, Perl |

Note: modern Python allows optional **type hints** (`def f(x: int) -> int`), checked only by external tools, not at runtime.

### Common exam traps & quick MCQ facts
- Static = checked at **compile time**; dynamic = checked at **runtime**.
- Python is **dynamically typed** (and strongly typed).
- Java, C, C++ are **statically typed**.
- Declaring a type is typically required in static languages, not in dynamic ones.
- Dynamic languages let one variable hold different types over time.
- Static typing catches type errors **earlier**.
- Dynamic typing is more flexible but may hide bugs until run time.
- Duck typing belongs with dynamic typing.
- Type inference (Haskell, Scala) is **still static**.
- JavaScript, PHP, Ruby, Perl are dynamic.
- Static languages are often faster since types are known in advance.

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"Python is ___ typed."** Dynamically typed.
- **"Difference between static and dynamic typing."** Reproduce the table (when checked, declaration, errors, flexibility, examples).
- **"What is duck typing?"** Give the quote and the quack() example.
- **"Which of these is statically typed: Python, Java, Ruby?"** Java.
- **"Write one advantage of each."** Static: early errors; dynamic: flexibility.

*Source (GfG): Type Systems: Dynamic Typing, Static Typing & Duck Typing — https://www.geeksforgeeks.org/python/type-systemsdynamic-typing-static-typing-duck-typing/*

## Compiled vs Interpreted Languages (0, 0)

This bank's Python and .NET topics already touch on how those specific languages run; a direct compiled-vs-interpreted comparison across languages generally is a natural, closely related next question.

### Big idea: WHEN is the code translated?
- A computer runs only machine code. High-level source must be translated.
- **Compiled language:** translated **before** running (ahead of time).
- **Interpreted language:** translated **while** running (line by line).
- Analogy: a compiled program is a **printed, translated book**; an interpreted program is a **live translator** who must be present every time.

### The core difference

```
Compiled language    : the ENTIRE source is translated into machine code
                       BEFORE the program runs, producing a standalone
                       executable -- C, C++, C#, COBOL
Interpreted language   : the source is translated and run STATEMENT BY
                       STATEMENT, with no separate executable produced --
                       classic examples: JavaScript, Perl, BASIC
```

| Point | Compiled | Interpreted |
|---|---|---|
| Speed of execution | Faster | Slower |
| Debugging | Harder (whole program compiled first) | Easier (errors show up per-line) |
| Portability | Needs recompiling per platform | Same source often runs anywhere the interpreter exists |
| Memory management | Manual (in languages like C) | Often automatic |

### More comparison points

| Point | Compiled | Interpreted |
|---|---|---|
| Translation tool | Compiler | Interpreter / runtime environment |
| Output | Standalone executable (`.exe`) | No separate native executable |
| Error detection | Before the program runs | When the faulty line executes |
| After changing code | Must recompile | Just run again (no rebuild) |
| Startup | Fast (already native) | Slower (translation first) |
| Overhead | Less after compile | Extra overhead at run time |
| Typical use | Operating systems, games, embedded | Scripting, web, automation, AI |

### Examples and where they are used
- **Compiled:** C (operating systems, embedded), C++ (games, high-performance apps), Go (cloud, networking), Rust (system programming).
- **Interpreted:** Python (AI, data analysis, automation), JavaScript (web and server), Ruby (web apps), PHP (server-side web).

### Life cycle of each

**Compiled (C):**
1. Write `hello.c`.
2. Compile: `gcc hello.c -o hello` (errors are listed now).
3. Run `./hello` as many times as you like - no source needed.

**Interpreted (Python):**
1. Write `hello.py`.
2. Run: `python hello.py` - the interpreter reads and executes line by line.
3. Change the file and run again immediately; you must ship the source and an interpreter.

### The hybrid middle ground

```
Java     : compiled to BYTECODE by javac, then that bytecode is
           INTERPRETED (and JIT-compiled) by the JVM -- "compiler-
           interpreter language"
Python    : CPython compiles source to bytecode, then interprets it
C#         : compiled to CIL, then JIT-compiled to native code by the CLR
```
- The clean "compiled vs interpreted" split is really a spectrum in modern languages — most popular languages today use *some* combination of both stages rather than sitting purely at one end.
- **Bytecode** is a portable intermediate code; **JIT** compiles hot parts to native code at run time.
- Java's slogan: **"write once, run anywhere"** works because the same bytecode runs on any JVM.

| | **Compiled** | **Interpreted** | **Hybrid (bytecode)** |
|---|---|---|---|
| Translation | **whole program, once, ahead of time** | **line by line, every run** | **source → bytecode**, then interpreted or **JIT**ed |
| Produces | a **native executable** | nothing | a **portable bytecode** file |
| Speed | **fastest** | **slowest** | between |
| Portability | **platform-specific binary** | portable (needs the interpreter) | **portable bytecode, platform-specific VM** |
| Errors | **all reported at compile time** | **first error stops execution** | compile-time + runtime |
| Needs at run time | nothing | **the interpreter** | **the VM** |
| Examples | **C, C++, Go, Rust** | shells, classic BASIC | **Java, C#, Python** |

**The hybrid column is where most modern languages actually sit, and it is the point of the
question.** Java compiles to **bytecode** which the **JVM** runs — so the *same* `.class`
file runs anywhere, and **only the VM is platform-specific**. That is precisely what “write
once, run anywhere” means.

**JIT compilation** blurs the line further: the VM watches which code runs hot and
**compiles that to native machine code during execution**, so long-running programs
approach compiled speed while keeping portability.

**A language is not inherently compiled or interpreted** — that is a property of the
**implementation**. There are C interpreters and Python compilers; the usual
implementation is what the table describes.
Most languages a student meets today — Java, Python, C# — actually live in that hybrid middle category, even though they're often casually labelled "compiled" or "interpreted" for simplicity.

### Advantages and disadvantages

| | Compiled | Interpreted |
|---|---|---|
| Advantages | Fast, optimized, source not needed, harder to copy | Easy to debug, quick testing, portable, flexible |
| Disadvantages | Compile time, platform-specific build, harder debugging | Slow, source required, more run-time memory/CPU |

### Common exam traps & quick MCQ facts
- Compiled = translate **before** run; interpreted = **during** run.
- C, C++, Go, Rust are compiled.
- Python, Ruby, PHP, JavaScript, Perl are interpreted (traditionally).
- Java is **both**: bytecode + JVM.
- C# compiles to CIL; the CLR JIT-compiles it.
- Compiled programs run faster.
- Interpreted languages are easier to debug.
- Interpreted source is needed at every run; compiled executables run without source.
- Compiled code is platform-specific; interpreted code is portable if an interpreter exists.
- "Language is compiled or interpreted" is really a property of the **implementation**, not only the language.
- Error timing: compiled -> before run; interpreted -> at the failing line.

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"Differentiate compiled and interpreted languages."** Table above with 5-6 points.
- **"Name two of each."** C, C++ / Python, Ruby.
- **"Is Java compiled or interpreted?"** Hybrid: javac -> bytecode -> JVM.
- **"Which is faster and why?"** Compiled; already native code, optimized.
- **"Which is easier to debug?"** Interpreted, errors per line.
- **"What is bytecode / JIT?"** See the hybrid section.

*Source (GfG): Compiled vs Interpreted Language — https://www.geeksforgeeks.org/compiler-design/difference-between-compiled-and-interpreted-language/, https://www.geeksforgeeks.org/difference-between-compiled-and-interpreted-language/*

## JavaScript & Web Scripting (0, 0)

Given this bank already covers Python and Android/mobile languages, JavaScript — the language of web browsers and, via Node.js, servers too — is a very plausible next language-specific topic.

### What JavaScript is

A lightweight, **interpreted**, single-threaded scripting language that runs directly in the web browser, letting a page respond to clicks, keystrokes and other events **without** needing to reload from the server every time.

- HTML = structure (the skeleton), CSS = style (the clothes), **JavaScript = behaviour (the muscles)**.
- Created by **Brendan Eich** at Netscape in 1995 (not from GfG). Despite the name, it is **not Java**.
- Standardised as **ECMAScript** (ES6 / ES2015 added `let`, `const`, arrow functions, classes) (not from GfG).
- Modern engines (like V8 in Chrome and Node.js) mix interpreting and JIT compiling, so it is "both" in practice.

### Key characteristics

```
Client-side execution  : runs in the USER's browser, giving instant
                         response without a server round-trip
Dynamically typed        : like Python, no type declarations needed
Event-driven               : code reacts to things HAPPENING (a click, a
                         timer, data arriving) rather than running start-
                         to-finish in one pass
Supports OOP and functional styles : objects/prototypes AND first-class
                         functions
```

- **Single-threaded:** one task at a time, but **asynchronous** operations (timers, fetching data) do not freeze the page.
- **Asynchronous:** callbacks, promises and `async/await` handle slow work.
- **Paradigms:** imperative (procedural, object-oriented) and declarative (e.g. arrow functions).

### Where JavaScript runs today

```
Browser (client-side)  : the original use -- making web pages interactive
Node.js (server-side)    : runs JavaScript OUTSIDE the browser, for
                          building servers and command-line tools
Frameworks/libraries       : React, Angular, Vue.js (front-end); Express
                          (back-end, on Node.js)
```

| Point | JavaScript |
|---|---|
| Type of language | Interpreted, dynamically typed |
| Runs natively in | Every web browser |
| Common uses | Interactive web pages, servers (Node.js), mobile (React Native) |
| Key frameworks | React, Angular, Vue, Node.js |

### Hello World

In a browser:
```html
<html>
  <body>
    <h1>Check the console for the message!</h1>
    <script>
      console.log("Hello, World!");
    </script>
  </body>
</html>
```
- `<script>` embeds JavaScript in HTML.
- `console.log()` prints to the developer console (press F12).

On a server with Node.js: save `console.log("Hello, World!");` as `index.js` and run `node index.js`.

### Core language basics (quick)

```javascript
let name = "Rafi";        // block-scoped, can change
const PI = 3.14;          // cannot be reassigned
var old = 10;             // old style, function-scoped

function add(a, b) { return a + b; }
const add2 = (a, b) => a + b;     // arrow function

if (add(2, 3) > 4) { console.log("big"); }
for (let i = 0; i < 3; i++) { console.log(i); }   // 0 1 2
```
- Data types: Number, String, Boolean, Undefined, Null, Object, Symbol, BigInt.
- `==` compares after type conversion; `===` compares value **and** type (`5 == "5"` true, `5 === "5"` false).

### Changing a web page (DOM)

```html
<button onclick="hi()">Click</button>
<p id="msg"></p>
<script>
  function hi() {
    document.getElementById("msg").innerHTML = "Hello!";
  }
</script>
```
- The **DOM** (Document Object Model) is the page as a tree of objects; JavaScript can read and change it.
- Clicking the button changes the paragraph **instantly, with no reload**.

```js
document.getElementById("btn").addEventListener("click", function () {
    document.getElementById("msg").textContent = "Updated!";   // DOM change
});                                   // page does NOT reload
```

**JavaScript makes a page interactive by changing the DOM in place** — the browser's
object tree built from the HTML. Changing the DOM changes what the user sees immediately;
the HTML file on disk is never touched, and **no reload happens**.

| | |
|---|---|
| **Where it runs** | **in the browser** (client-side) — and, with **Node.js**, on the server too |
| **Typing** | **dynamically and weakly** typed (`"2" + 2` gives `"22"`) |
| **Model** | **single-threaded, event-driven**, with an **event loop** and callbacks |
| **Async** | callbacks → **Promises** → **async/await** |
| **Not related to Java** | the name was marketing; the languages are unrelated |

**The three languages of a web page divide cleanly** and that division is examined:
**HTML is structure, CSS is presentation, JavaScript is behaviour.**

**The security rule that always appears: client-side validation is for user experience, not
security.** Anyone can disable JavaScript or edit the request, so **the server must validate
everything again**. And because scripts run in the user's browser, an attacker who can
inject one gets **XSS** — which is why output must be escaped.
JavaScript's defining trick is exactly this: reacting to a user action immediately, in the browser itself, without waiting on a trip back to the server.

### Advantages and limits
- Advantages: fast response, runs everywhere, huge ecosystem (React, Angular, Vue), full-stack with Node.js, easy to learn.
- Limits: browser code is visible to users (never trust it for security), single-threaded, dynamic typing can hide bugs, behaviour differed across old browsers.

### JavaScript vs Java

| Point | JavaScript | Java |
|---|---|---|
| Typing | Dynamic | Static |
| Execution | Interpreted/JIT in browser | Bytecode on the JVM |
| Main use | Web interactivity | Enterprise, Android, backend |
| OOP model | Prototype-based (classes added in ES6) | Class-based |

### Common exam traps & quick MCQ facts
- JavaScript runs on the **client side** (browser).
- It is **dynamically typed** and **single-threaded**.
- It is **not the same as Java**.
- Embedded using the `<script>` tag.
- `console.log()` prints to the console.
- Node.js lets JavaScript run on the **server**.
- React, Angular, Vue = front-end frameworks; Express = back-end on Node.js.
- `===` checks type as well as value.
- JavaScript is **event-driven** and supports **asynchronous** programming.
- The DOM is how JavaScript accesses the page.
- JavaScript files use the `.js` extension.

### How to answer the previous questions

No previous question exists in this exact topic (the JavaScript, DOM and AJAX questions live in the web-technology note). Likely patterns:
- **"What is JavaScript?"** First paragraph + key characteristics.
- **"Is JavaScript client-side or server-side?"** Both: browser originally; Node.js on the server.
- **"Which tag embeds JavaScript?"** `<script>`.
- **"Difference between Java and JavaScript."** Table above.
- **"Name some JavaScript frameworks."** React, Angular, Vue.js, Node.js/Express.

*Source (GfG): Introduction to JavaScript — https://www.geeksforgeeks.org/javascript/introduction-to-javascript/*

## C/C++ Language Fundamentals (0, 0)

Since this bank's leap-year exercise is a C program and .NET questions reference C#, a dedicated C vs C++ comparison is a plausible, foundational next topic for an IT exam.

### Quick history
- **C:** created by **Dennis Ritchie** at Bell Labs in **1972**. Procedural, top-down, close to hardware.
- **C++:** created by **Bjarne Stroustrup** in **1979** (first called "C with Classes") as an extension of C.

### C vs C++

```
C     : PROCEDURAL only -- organised around functions operating on data
        kept separately. Simple, close to the hardware, very fast.
C++    : an EXTENSION of C -- adds Object-Oriented Programming (classes,
        inheritance, polymorphism), templates, exception handling and a
        much larger standard library (the STL).
```

| Point | C | C++ |
|---|---|---|
| Paradigm | Procedural only | Procedural AND object-oriented |
| Data + functions | Kept separate | Can be bound together (classes) |
| Standard library | Small (stdio, stdlib...) | Much larger, includes the STL |
| Memory management | Manual (malloc/free) | Manual (new/delete), or automatic via smart pointers |
| Exception handling | Not built in | Built in (try/catch/throw) |
| Compiles to | Machine code, via a compiler | Machine code, via a compiler |

### More differences (exam favourites)

| Feature | C | C++ |
|---|---|---|
| Developer | Dennis Ritchie | Bjarne Stroustrup |
| Year | 1972 | 1979 |
| Approach | Top-down | Bottom-up |
| Inheritance / polymorphism | Not supported | Supported |
| Function overloading | No | Yes |
| Input / output | `scanf()` / `printf()` | `cin` / `cout` |
| Header example | `<stdio.h>` | `<iostream>` |
| File extension | `.c` | `.cpp` |
| Data hiding / encapsulation | No (everything open) | Yes (private/public) |
| Namespaces, references, templates | No | Yes |

### The same program in both

C:
```c
#include <stdio.h>
int main() {
    printf("Hello World");
    return 0;
}
```
Output: `Hello World`

C++:
```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hello World";
    return 0;
}
```
Output: `Hello World`

- Line 1: include the I/O header. `main()` is where execution starts. `return 0` means success.
- In C++, `cout <<` sends text to the screen; `using namespace std;` avoids writing `std::cout`.

### Features of C++

- **Object-oriented:** classes, objects, encapsulation, inheritance, polymorphism, abstraction.
- **Machine independent, not platform independent:** source compiles on any OS, but a Linux executable will not run on Windows.
- **High-level yet low-level access** when needed.
- **Statically typed:** types checked at compile time.
- **Case sensitive:** `cin` works, `Cin` does not.
- **Compiled language:** fast native code.
- **Dynamic memory:** `new` allocates, `delete` frees.
- **Rich library (STL):** vector, stack, queue, map, sort, search.
- **Multithreading** and **templates** (generic code for any data type).

### Why C still matters

```
Extremely fast and predictable -- no OOP overhead
Direct, low-level memory access via POINTERS
Used for: operating system kernels, embedded systems, device drivers
```

### Why C++ is chosen over C

```
Code reuse and organisation through CLASSES and inheritance
The Standard Template Library (STL) -- ready-made data structures/
    algorithms (vectors, maps, sort, etc.)
Used for: game engines, high-performance applications, competitive
    programming
```

| | **C** | **C++** |
|---|---|---|
| Paradigm | **procedural** | **multi-paradigm** — procedural **+ OOP** + generic |
| Classes, inheritance, polymorphism | **no** | **yes** |
| Standard library | small (`stdio.h`, `string.h`) | **+ the STL** — vector, map, algorithms |
| Memory | `malloc` / `free` | **`new` / `delete`**, plus **smart pointers** and **RAII** |
| Exceptions, templates, overloading | **no** | **yes** |
| Relationship | — | **largely a superset** — most C compiles as C++ |

**C++ was literally “C with Classes”**, and the family line is the examinable fact: C++
keeps C's speed and direct hardware access while adding abstraction.

**The STL is the practical difference day to day**: `vector`, `map`, `set`, `string` and the
algorithm library replace hand-written arrays and linked lists, and they are **templated**,
so one `vector` works for any type with no loss of type safety.

**RAII — Resource Acquisition Is Initialization — is the idea C has no answer to:** a
resource is tied to an object's lifetime, and the **destructor releases it automatically**
when the object goes out of scope. That is what makes `std::vector` and `std::unique_ptr`
leak-free without a garbage collector.

**Where each is still chosen:** **C** for operating-system kernels, embedded firmware and
device drivers, where a tiny predictable runtime matters; **C++** for game engines, browsers,
trading systems and anything large that still needs raw performance.
C++ was deliberately designed as "C with classes" — nearly all valid C code is also valid C++, with object-oriented and modern features layered on top.

### A tiny class (C++ only)

```cpp
#include <iostream>
using namespace std;

class Student {
public:
    int roll;
    void show() { cout << "Roll: " << roll; }
};

int main() {
    Student s;
    s.roll = 7;
    s.show();      // Roll: 7
    return 0;
}
```
Data (`roll`) and function (`show`) are bound together inside the class - impossible in plain C (a `struct` in C cannot hold member functions).

### Common exam traps & quick MCQ facts
- C = procedural; C++ = procedural + object-oriented.
- C was created in **1972** by **Dennis Ritchie**; C++ in **1979** by **Bjarne Stroustrup**.
- C++ was first named **"C with Classes"**.
- C uses `printf/scanf`; C++ uses `cout/cin`.
- C uses `malloc/free`; C++ uses `new/delete`.
- C has **no** exception handling or function overloading; C++ has both.
- C is top-down; C++ is bottom-up.
- C++ has the **STL**.
- Both are **compiled**, **statically typed** and **case sensitive**.
- C source ends `.c`; C++ ends `.cpp`.
- C is used in OS kernels, embedded systems, drivers.
- Machine independent does not mean platform independent.

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"Differences between C and C++."** Reproduce the first table plus 3-4 rows of the second.
- **"Who developed C / C++?"** Ritchie / Stroustrup.
- **"Which supports OOP?"** C++.
- **"What is STL?"** Standard Template Library: ready-made containers and algorithms.
- **"Write a program to print Hello World in C/C++."** Use the two programs above.
- **"Why is C faster / closer to hardware?"** No OOP overhead, pointers give direct memory access.

*Source (GfG): Difference between C and C++, Features of C++ — https://www.geeksforgeeks.org/cpp/difference-between-c-and-c/, https://www.geeksforgeeks.org/cpp/features-of-cpp/*

## Functional Programming Paradigm (0, 0)

Since this bank's OOP chapter already contrasts object-oriented with procedural programming, functional programming — the third major paradigm — is a plausible, commonly examined next comparison.

### What functional programming is

A paradigm built around **mathematical functions**: it focuses on **what** to compute, not **how** (step-by-step) to compute it — the opposite emphasis from procedural/imperative programming.

- Its theoretical base is **lambda calculus** by **Alonzo Church**, equivalent in power to a Turing machine.
- Analogy: an Excel formula. Same inputs always give the same result and the formula never secretly edits other cells.

### Core ideas

```
Pure functions   : always give the SAME output for the same input, and
                   have NO side effects (they never modify anything
                   outside themselves — no global variables changed, no
                   files written)
Immutability       : once a value is created, it is NEVER changed — a
                   "modification" instead creates a brand NEW value
Recursion            : functional languages have no traditional for/while
                   loop — repetition is done through a function CALLING
                   ITSELF instead
First-class functions : functions can be passed as ARGUMENTS, returned
                   from other functions, and stored in variables, just
                   like any other value
```

Also important:
- **Referential transparency:** an expression can be replaced by its value without changing the program. Possible because variables never change - "if we need to store a value, we define a new variable".
- **Higher-order functions:** functions that take or return functions (`map`, `filter`, `reduce`).
- **Lazy evaluation:** compute a value only when needed (avoids repeated work).

### Pure vs impure (example)

```python
# PURE: same input -> same output, no side effect
def add(x, y):
    return x + y

# IMPURE: depends on and changes outside state
total = 0
def add_to_total(x):
    global total
    total += x
    return total
```
`add(2, 3)` is always 5. `add_to_total(2)` gives a different answer each time it is called - so it is not pure.

### Recursion instead of loops

```
fib(n)
    if (n <= 1) return 1
    else        return fib(n - 1) + fib(n - 2)
```
- Base case `n <= 1` stops the calls.
- Trace `fib(3)` = `fib(2) + fib(1)` = (`fib(1)+fib(0)`) + 1 = (1+1)+1 = **3**.

### Higher-order function example

```python
nums = [1, 2, 3, 4]
squares = list(map(lambda x: x * x, nums))        # [1, 4, 9, 16]
evens   = list(filter(lambda x: x % 2 == 0, nums)) # [2, 4]
```
The original list `nums` is **not changed** (immutability); new lists are created.

### Functional vs Object-Oriented vs Procedural

| Point | Procedural | Object-Oriented | Functional |
|---|---|---|---|
| Organised around | Functions on shared data | Objects (data + methods) | Pure functions, no shared state |
| State | Mutable, shared | Encapsulated inside objects | Immutable |
| Repetition | Loops | Loops | Recursion |
| Side effects | Common | Common (through objects) | Avoided by design |
| Reuse through | Functions | Inheritance, polymorphism | Higher-order functions |

### Why it's used

```
Easier to DEBUG  : a pure function's bugs can't come from some far-away
                   piece of state it silently changed
Easier to PARALLELISE : since functions don't share mutable state, they
                   can safely run at the same time
Predictable          : same input always gives the same output, forever
```

### Advantages / disadvantages

| Advantages | Disadvantages |
|---|---|
| Pure functions are easy to understand and test | Pure style can reduce readability for beginners |
| Simple debugging (no hidden state) | Recursion feels less natural than loops |
| Natural concurrency | Mixing pure functions with I/O is hard |
| Lazy evaluation avoids useless work | Immutability and recursion may cost performance |

### Languages and real-world use
Languages that support it: **Haskell** (purely functional), plus functional *features* available in JavaScript, Python, Scala, Java (streams/lambdas) and Lisp. Others: Erlang, ML, Clojure, OCaml, Racket.
- WhatsApp used **Erlang** to serve about 900 million users with a very small engineering team (as reported by GfG; figure may be outdated, verify).
- Facebook used **Haskell** in an anti-spam system.

```
   PURE                                IMPURE

   f(2) -> 5    always                 counter++; return counter;
   f(2) -> 5    always                   -> 1, then 2, then 3 ...
   f(2) -> 5    always
                                       depends on and CHANGES outside state
   no side effects, no outside state   (side effect)
```

| Concept | Meaning |
|---|---|
| **Pure function** | **same input → same output, always**, and **no side effects** |
| **Side effect** | changing anything outside the function — a global, a file, the screen, a database |
| **Immutability** | data is **never modified**; operations return **new** values |
| **First-class functions** | functions can be **passed as arguments, returned and stored** |
| **Higher-order function** | a function taking or returning a function — **`map`, `filter`, `reduce`** |
| **Recursion** | used in place of loops, since loops need a mutable counter |

**Why purity is worth the constraint — the exam answer:** a pure function is **trivially
testable** (no setup, no mocks), **safely cacheable** (memoisation), and **safe to run in
parallel**, because with no shared mutable state there can be **no race conditions**. That
last point is why functional ideas spread as multi-core machines arrived.

**Functional vs imperative in one line: imperative code describes *how* to compute, step by
step with changing state; functional code describes *what* the result is, by composing
functions.**

Purely functional languages are **Haskell** and Erlang; **Scala, F# and Clojure** are
functional-first; and **Java (lambdas, streams), Python, JavaScript and C#** have all
absorbed the main ideas.
A pure function is like a mathematical formula: give it the same input a thousand times, and it always returns exactly the same answer, with nothing else in the program affected.

### Common exam traps & quick MCQ facts
- Functional programming = **what** to compute; imperative = **how**.
- Pure function = same output for same input + **no side effects**.
- Based on **lambda calculus** (Alonzo Church).
- **Immutability:** values never change.
- Loops are replaced by **recursion**.
- **First-class / higher-order functions** can be passed and returned.
- **Haskell** is the classic purely functional language.
- Python, JavaScript, Java, Scala support functional *features* but are not purely functional.
- **Referential transparency** = expression can be replaced by its value.
- Functional code is easy to run in **parallel**.
- OOP state is mutable inside objects; FP state is immutable.

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"What is functional programming?"** First paragraph + four core ideas.
- **"What is a pure function?"** Same output, no side effects; show `sum(x, y)`.
- **"Compare OOP and FP."** Table above.
- **"Which is a functional language?"** Haskell (also Lisp, Erlang, Scala).
- **"How does FP repeat without loops?"** Recursion with a base case.

*Source (GfG): Functional Programming Paradigm — https://www.geeksforgeeks.org/blogs/functional-programming-paradigm/*

## Cross-Platform Mobile Frameworks (Flutter & React Native) (0, 0)

Given this bank's Android/iOS questions already ask which language builds which platform, a dedicated question on frameworks that build for *both* platforms from one codebase is a very plausible, modern next topic.

### Why cross-platform frameworks exist

Building a native Android app (Java/Kotlin) and a native iOS app (Swift) separately means **writing and maintaining the app twice**. Cross-platform frameworks let a developer write the app **once** and deploy it to both platforms.

- Native = one codebase per platform: more code, more people, more money.
- Cross-platform = one codebase: **lower cost, faster delivery, same features on both**.
- Trade-off: slightly less access to platform-specific features, and sometimes lower performance than fully native.

### Flutter (Google)

```
Language   : Dart
Rendering    : Flutter draws its OWN UI widgets directly (not the native
             platform's), giving very consistent look/performance across
             devices
Hot Reload    : see code changes reflected in the running app almost
             INSTANTLY, without a full rebuild — speeds up development a lot
Best for       : apps needing smooth custom UI/animation (games, rich
             multimedia apps)
```

- Open-source framework from **Google** for mobile, web and desktop from a single codebase.
- Everything is a **widget** (button, text, layout) - rich, customizable widgets.
- **Hot reload** keeps the app state while code changes appear.
- Compiles to native code for Android and iOS, so performance is generally better than a bridge-based approach.
- Limitations: smaller access to platform-specific features, steeper curve for people who do not know Dart, larger app size than native.

Tiny Flutter example (Dart):
```dart
import 'package:flutter/material.dart';

void main() => runApp(
  MaterialApp(home: Scaffold(body: Center(child: Text('Hello, World!'))))
);
```
Everything on the screen is a nested widget tree.

### React Native (Meta/Facebook)

```
Language    : JavaScript (React)
Rendering     : renders using the platform's OWN NATIVE UI components,
              so apps look and feel more "native" by default
Advantage       : any web developer who already knows JavaScript/React
              can start building mobile apps without learning a new language
Best for          : teams with existing JavaScript/React web expertise
```

- Open-source JavaScript framework from **Facebook (Meta)**.
- Uses the **React** library with a **declarative UI** (you describe the UI; the framework draws it).
- Large community, many libraries.
- Supports native modules written in Java, Objective-C and Kotlin.
- Limitations: lower performance than native for complex apps (traditionally relies on a JavaScript bridge), harder debugging, tricky navigation setup.

| Point | Flutter | React Native |
|---|---|---|
| Language | Dart | JavaScript |
| UI rendering | Flutter's own widgets | Native platform components |
| Developed by | Google | Meta (Facebook) |
| Hot reload | Yes, very fast | Yes |
| Best known for | Custom, pixel-perfect UI | Reusing existing JS/web skills |

### More comparison points

| Criteria | Flutter | React Native |
|---|---|---|
| Performance | Generally better (compiles to native code) | Lower (JavaScript bridge) |
| Tools | Dart SDK, Flutter SDK, IDE plugins | Node.js, npm, any code editor |
| Community | Growing, smaller | Large and well established |
| Platforms | Android, iOS, web, desktop | iOS, Android (web/Windows via community) |
| Learning curve | Steep if you do not know Dart | Easy if you know JavaScript/React |

### Use cases
- **Flutter:** startups, MVPs (quick prototypes), high-performance and animation-heavy apps, games.
- **React Native:** social media apps, e-commerce apps, content apps (news, blogs, streaming).

### Native vs cross-platform

| Point | Native (Java/Kotlin, Swift) | Cross-platform (Flutter, React Native) |
|---|---|---|
| Codebases | One per platform | One for all |
| Performance | Best | Good, slightly lower |
| Cost/time | Higher | Lower |
| Platform features | Full access | Via plugins/native modules |

| | **Flutter** | **React Native** | **Native (Kotlin / Swift)** |
|---|---|---|---|
| Language | **Dart** | **JavaScript / TypeScript** | Kotlin (Android), Swift (iOS) |
| By | **Google** | **Meta** | Google / Apple |
| How it draws the UI | **its own rendering engine (Skia)** — pixels drawn directly | **bridges to the real native widgets** | native widgets |
| Look | **identical on both platforms** | **matches each platform** | fully native |
| Performance | **near-native** (compiled AOT) | good, but the JS bridge adds overhead | **best** |
| Codebase | **one** | **one** | **one per platform** |

**The trade-off is the whole topic: one codebase halves the development and maintenance
cost, at some price in performance and in access to the newest platform features.**
A brand-new iOS API is usable natively on day one, but needs a plugin before Flutter or
React Native can reach it.

**The architectural difference between the two cross-platform options** is worth stating:
**Flutter draws every pixel itself**, so a Flutter app looks the same everywhere and is
immune to platform widget changes; **React Native actually instantiates the platform's own
widgets**, so it feels more native but behaves slightly differently on each.

**Hot reload** — seeing a code change in the running app in under a second — is a major
reason both are popular. Choose **native** when performance, deep hardware access or
platform-specific polish dominates; choose **cross-platform** when time to market and a
small team dominate.
The entire promise of these frameworks is exactly this: one codebase, maintained once, producing working apps on both major mobile platforms.

### Common exam traps & quick MCQ facts
- Flutter = **Google**, **Dart**.
- React Native = **Facebook/Meta**, **JavaScript/React**.
- Flutter draws its own widgets; React Native uses native components.
- Both support **hot reload** and are **open source**.
- Native Android: Java/Kotlin; native iOS: Swift/Objective-C.
- Flutter targets mobile, web and desktop.
- React Native is easiest for web (JS/React) developers.
- Cross-platform goal: **write once, run on Android and iOS**.
- Flutter is usually faster (compiles to native); React Native relies on a bridge (traditionally).
- Xamarin is another cross-platform option on .NET (not from GfG).

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"Which language does Flutter use?"** Dart.
- **"React Native is developed by?"** Facebook (Meta).
- **"What is cross-platform development?"** One codebase for several platforms; give the reasons above.
- **"Compare Flutter and React Native."** Use the two tables.
- **"What is hot reload?"** See changes instantly without a full rebuild.

*Source (GfG): Flutter vs React Native: Key Differences — https://www.geeksforgeeks.org/blogs/flutter-vs-react-native/*

## Rust & Go (Modern Systems Languages) (0, 0)

Since C/C++ are plausible topics in this bank as classic systems languages, their modern successors — Rust and Go — are a natural, increasingly relevant next question for current IT exams.

### Why these two exist
- C/C++ are fast but **unsafe**: wrong pointers and memory mistakes cause crashes and security bugs.
- Newer languages try to keep the speed but fix the safety or complexity problem.
- Both are **open-source**, compiled, and aimed at high-performance work.

### Rust

```
Focus       : MEMORY SAFETY without a garbage collector, and speed
             rivalling C/C++
Ownership     : every value has exactly ONE owner at a time; the compiler
             enforces this at COMPILE TIME, which is how Rust prevents
             dangling pointers, use-after-free and data races WITHOUT
             needing a runtime garbage collector
```

- A **systems programming language**, a modern alternative to C and C++ (GfG says it was introduced in 2006).
- The compiler is strict: it refuses code with null or dangling pointers and unsafe memory use.
- Concurrency uses `async/await` with **thread-safety guarantees**.
- Features: traits, generics, macros, rich built-in types; easy to call C/C++ code.
- File extension `.rs`.
- Cons: **steeper learning curve**; compile time is affected by the strict checks.

Mini example:
```rust
fn main() {
    let s = String::from("hi");
    let t = s;          // ownership MOVES from s to t
    // println!("{}", s);   // ERROR: s no longer owns the value
    println!("{}", t);  // OK, prints hi
}
```
The commented line would fail at **compile time** - the bug is caught before the program ever runs.

### Go (Golang, by Google)

```
Focus        : SIMPLICITY and easy CONCURRENCY
Goroutines     : Go's lightweight, built-in concurrency units — far
             cheaper to create than a traditional OS thread, making
             concurrent programs easy to write
Garbage collected : unlike Rust, Go DOES use a garbage collector, trading
             a little runtime overhead for programmer simplicity
```

- Statically typed, **compiled**, needs **no virtual machine**; fast start-up; influenced by C.
- Used for cloud and networking services, web servers and APIs, DevOps tools.
- **Garbage collector** frees memory automatically; no dangling pointers, fewer leaks.
- **Simple, small syntax**, very fast builds.
- Lacks inheritance and method/operator overloading (generics were historically missing; newer Go versions added them - not from GfG).
- File extension `.go`.

Mini example:
```go
package main

import "fmt"

func main() {
    go fmt.Println("from goroutine") // runs concurrently
    fmt.Println("hello")
}
```
The `go` keyword starts a goroutine (the goroutine may not print before `main` ends - real programs wait using a channel or WaitGroup).

| Point | Rust | Go |
|---|---|---|
| Memory management | Compile-time ownership rules, no GC | Garbage collected |
| Main strength | Safety + speed | Simplicity + concurrency |
| Learning curve | Steeper (ownership rules) | Gentler |
| Typical use | Systems programming, WebAssembly | Cloud/network services, DevOps tools |
| Created by | Mozilla (open community now) | Google |

### More comparison points

| Aspect | Go | Rust |
|---|---|---|
| Type | Statically typed, compiled | Multi-paradigm systems language |
| Performance | Fast, GC overhead | Rivals C/C++ |
| Concurrency | Goroutines | async/await + thread safety |
| Generics | Added later (older Go had none) | Supported from the start |
| Build speed | Very fast | Slower |
| Extension | `.go` | `.rs` |
| Ecosystem | Strong web/API support | Strong for OS, engines, browsers |

### When to choose which
- **Go:** concurrent servers, web APIs, microservices, teams that want readable code and rapid iteration.
- **Rust:** operating systems, game engines, browsers, real-time systems, anything where memory safety and top speed matter.

| | **Rust** | **Go** |
|---|---|---|
| Memory management | **ownership and borrowing, checked at compile time** — **no GC** | **garbage collected** |
| Concurrency | ownership makes data races a **compile error** | **goroutines + channels**, very lightweight |
| Learning curve | **steep** — the borrow checker | **deliberately small and simple** |
| Performance | **C-level**, fully predictable | fast, with brief GC pauses |
| Best for | OS, embedded, browsers, game engines, WASM | **network services, cloud tooling, APIs** |
| Built by | Mozilla | **Google** |
| Written in it | Firefox components, parts of Linux and Windows | **Docker, Kubernetes, Terraform** |

**Rust's ownership model is the idea to be able to explain:** every value has exactly **one
owner**; it may be **borrowed** immutably by many readers **or** mutably by exactly one
writer, never both at once; and when the owner goes out of scope the value is freed. Because
the **compiler** proves all this, Rust gets **memory safety with no garbage collector and no
runtime cost** — and the same rule that prevents dangling pointers also makes **data races
impossible to compile**, which is what “fearless concurrency” means.

**Go's bet is the opposite:** accept a garbage collector and aim at **simplicity and fast
compilation**. **Goroutines** are so cheap that tens of thousands can run at once, and
**channels** pass data between them — “*share memory by communicating*” rather than locking
shared state. That is why Go dominates cloud infrastructure.

**Both exist because C and C++ are fast but unsafe, while Java and Python are safe but
carry a heavy runtime.**
Both languages target the same "C/C++ is too dangerous or too slow to use directly" problem, but solve it in opposite ways — Rust with strict compile-time rules, Go with runtime simplicity.

### Common exam traps & quick MCQ facts
- Go is from **Google**; Rust started at **Mozilla**.
- Rust has **no garbage collector**; Go **has** one.
- Rust's key idea: **ownership** (and borrowing).
- Go's key idea: **goroutines** (lightweight concurrency).
- Rust: `.rs`; Go: `.go`.
- Both are **compiled** and **statically typed**.
- Rust is harder to learn; Go is simpler.
- Go has no inheritance; Rust has traits instead.
- Rust prevents **null and dangling pointers** at compile time.
- Rust suits systems programming; Go suits cloud/network services.
- Go does not need a virtual machine.

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"What is ownership in Rust?"** One owner per value; enforced at compile time; avoids GC.
- **"What are goroutines?"** Lightweight concurrent functions started with `go`.
- **"Compare Rust and Go."** Use the two tables.
- **"Which uses a garbage collector?"** Go.
- **"Who created Go / Rust?"** Google / Mozilla.

*Source (GfG): Golang vs Rust: Top Differences — https://www.geeksforgeeks.org/blogs/golang-vs-rust-top-differences/*

## SQL as a Query Language (0, 0)

Since 4GL (fourth-generation, non-procedural) languages are a plausible topic in this bank and SQL is the textbook example of one, a dedicated SQL fundamentals question is a very plausible next step.

### What makes SQL different

SQL (Structured Query Language) is **non-procedural** (a 4GL): the programmer states **what** data they want, not the step-by-step procedure for fetching it — the database engine works out the "how" on its own.

- SQL is the **standard language for relational databases** (MySQL, PostgreSQL, SQLite, Oracle, SQL Server).
- It is used to **store, retrieve, update and manage** data with simple commands.
- Analogy: telling a librarian "bring me all books by this author" instead of walking the shelves yourself.

### How SQL works (5 stages)

| Stage | Description |
|---|---|
| Input | User submits a SQL query |
| Parsing | System checks the syntax |
| Optimization | Database picks the fastest execution path |
| Execution | Query runs on the database |
| Output | Results are returned |

### First program

```sql
CREATE DATABASE test_db;
USE test_db;
CREATE TABLE greetings (
    id INT PRIMARY KEY,
    message VARCHAR(255)
);
INSERT INTO greetings (id, message) VALUES (1, 'Hello, World!');
SELECT message FROM greetings;
```
Output: `Hello, World!`
- `CREATE DATABASE` makes a database; `USE` selects it.
- `CREATE TABLE` defines columns and a primary key.
- `INSERT` adds a row; `SELECT` reads it back.

### The core commands

```
SELECT   : retrieve data from one or more tables
INSERT    : add new rows to a table
UPDATE     : modify existing rows
DELETE      : remove rows
```

```sql
SELECT name, salary
FROM employees
WHERE department = 'IT'
ORDER BY salary DESC;
```
Meaning: from table `employees`, take rows where department is IT, show name and salary, highest salary first.

### Key clauses

```
WHERE     : filters WHICH rows are included
GROUP BY   : groups rows sharing the same value in a column, usually
             paired with an aggregate function
HAVING      : filters groups AFTER a GROUP BY (WHERE cannot do this,
             since WHERE runs before grouping)
ORDER BY     : sorts the final result
```

Worked example:
```sql
SELECT department, COUNT(*) AS total, AVG(salary) AS avg_sal
FROM employees
GROUP BY department
HAVING COUNT(*) > 2;
```
- Groups employees by department, counts them, averages salary.
- `HAVING` keeps only departments with more than 2 employees.
- Aggregate functions: `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`.

### SQL command categories

| SQL command category | Purpose | Example |
|---|---|---|
| DQL (Data Query) | Read data | SELECT |
| DML (Data Manipulation) | Change data | INSERT, UPDATE, DELETE |
| DDL (Data Definition) | Change structure | CREATE, ALTER, DROP |
| DCL (Data Control) | Permissions | GRANT, REVOKE |
| TCL (Transaction Control) | Save/undo work | COMMIT, ROLLBACK |

### Key components of a SQL system
- **Database / Tables:** data in rows and columns.
- **Indexes:** speed up retrieval.
- **Views:** virtual tables from a SELECT.
- **Stored procedures:** reusable SQL code blocks.
- **Transactions:** all-or-nothing groups of actions.
- **Security & permissions:** access control.
- **Joins:** combine data from several tables.

### Writing rules
- End statements with a semicolon `;`.
- Keywords are **case-insensitive** (`select` = `SELECT`).
- Text values use **single quotes**.
- Comments: `-- single line` and `/* multi line */`.
- Do not use reserved words as names.
- Names start with a letter and use letters, digits and underscores (GfG notes a 30-character limit).

### Advantages and limitations

| Advantages | Limitations |
|---|---|
| Efficient (indexes give fast retrieval) | Query tuning is hard for huge data |
| Standardized across databases | Poor fit for some highly distributed designs |
| Scalable | Dialects differ between systems |
| Flexible, procedural extensions | Limited real-time processing |

```
   You write WHAT you want:                The engine decides HOW:

   SELECT name FROM students        -->    use the index on marks? or scan?
   WHERE marks > 80                        which join algorithm?
   ORDER BY name;                          what order to apply the filters?
                                                      |
                                                      v
                                              result set returned
```

**SQL is a declarative 4GL — you state the result you want, not the algorithm to get it.**
You never write a loop; the **query optimiser** chooses the access path, and the same query
may be executed quite differently as the data grows or an index is added.

| Category | Commands | Purpose |
|---|---|---|
| **DDL** | `CREATE`, `ALTER`, `DROP`, `TRUNCATE` | define the **structure** |
| **DML** | `SELECT`, `INSERT`, `UPDATE`, `DELETE` | work with the **data** |
| **DCL** | `GRANT`, `REVOKE` | **permissions** |
| **TCL** | `COMMIT`, `ROLLBACK`, `SAVEPOINT` | **transactions** |

**The logical order of evaluation** is the detail that explains most SQL confusion, and it
is **not** the order you write the clauses:

> **FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY**

That is exactly why **`WHERE` cannot use a column alias defined in `SELECT`** (the alias
does not exist yet) and why **`WHERE` filters rows while `HAVING` filters groups** — the
single most asked SQL distinction.
The programmer never says *how* to search the table — SQL is a perfect example of a 4GL: describe the destination, and let the engine choose the route.

### Common exam traps & quick MCQ facts
- SQL = **Structured Query Language**; a **4GL, non-procedural** language.
- It works on **relational** databases.
- `SELECT` reads, `INSERT` adds, `UPDATE` changes, `DELETE` removes.
- `WHERE` filters rows; `HAVING` filters groups.
- `WHERE` runs **before** grouping; `HAVING` **after**.
- `ORDER BY` sorts (ascending by default; `DESC` for descending).
- `CREATE`, `ALTER`, `DROP` are **DDL**.
- `INSERT`, `UPDATE`, `DELETE` are **DML**.
- `COMMIT`, `ROLLBACK` are **TCL**; `GRANT`, `REVOKE` are **DCL**.
- SQL keywords are case-insensitive; strings use single quotes.
- `DELETE` removes rows; `DROP` removes the whole table.

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"Which generation is SQL?"** 4GL, non-procedural.
- **"Difference between WHERE and HAVING."** Rows before grouping vs groups after grouping.
- **"Write a query to ..."** Use SELECT-FROM-WHERE-ORDER BY template; add GROUP BY for aggregates.
- **"Name DDL and DML commands."** See the category table.
- **"What is SQL?"** Standard language for relational databases to store, retrieve, update, manage data.

*Source (GfG): Structured Query Language (SQL) — https://www.geeksforgeeks.org/sql/what-is-sql/*

## Package Managers & Dependency Management (pip, npm, NuGet) (0, 0)

Given this bank's .NET topic already covers assemblies and deployment, and Python/JavaScript are plausible topics too, how each language's ecosystem manages external libraries is a natural, practical next question.

### What a package manager does

Automates **downloading, installing, updating and removing** external libraries ("packages" or "dependencies") that a project relies on, instead of a developer manually hunting down and copying files.

- A **package** = reusable code someone else wrote (for example `numpy`, `express`).
- A **dependency** = a package your project needs to run.
- A **registry** = the online store holding the packages.
- Analogy: an app store for code libraries.

### The major package managers, by language

```
pip     (Python)  : installs from PyPI (the Python Package Index)
npm      (JavaScript/Node.js) : installs from the npm registry — the
                    world's largest package registry, with 800,000+ packages
NuGet     (.NET)   : installs .NET libraries/assemblies into a C#/VB.NET
                    project
```
(GfG describes the npm registry as hosting millions of free packages; the older 800,000+ figure is out of date - verify.)

| Tool | Language ecosystem | Registry |
|---|---|---|
| pip | Python | PyPI |
| npm | JavaScript/Node.js | npm registry |
| NuGet | .NET (C#, VB.NET) | NuGet Gallery |

### pip (Python) in detail

pip is the package manager used to install, update and manage Python packages from **PyPI**.

| Task | Command |
|---|---|
| Check version | `pip --version` |
| Install | `pip install numpy` |
| Install exact version | `pip install numpy==1.26.4` |
| Show details | `pip show numpy` |
| List installed | `pip list` |
| Uninstall | `pip uninstall numpy` |
| Install from file | `pip install -r requirements.txt` |
| Export versions | `pip freeze` |
| Find outdated | `pip list --outdated` |
| Upgrade | `pip install --upgrade numpy` |
| Downgrade | `pip install numpy==<older version>` |

- Uninstalling removes only that package, not dependencies installed separately.
- `requirements.txt` lets anyone rebuild the same environment with one command.

### npm (Node.js) in detail

npm = **Node Package Manager**, installed automatically with Node.js. It manages dependencies, scripts and third-party libraries.

Typical flow:
1. Install Node.js (npm comes with it).
2. `npm init -y` creates `package.json` (project info + dependencies).
3. `npm install express` downloads the package.
4. Add scripts under `"scripts"` in `package.json` and run `npm start`.

| Task | Command |
|---|---|
| Install all dependencies | `npm install` |
| Install one package | `npm install <name>` |
| Install as dev dependency | `npm install <name> --save-dev` |
| Update | `npm update` |
| Uninstall | `npm uninstall <name>` |
| Global install | `npm install -g <name>` |
| Specific version | `npm install express@4.17.1` |

- `dependencies` = needed in production (`--save-prod`, the default).
- `devDependencies` = needed only while developing (`--save-dev`), such as test tools.
- Popular packages: Express (web framework), Mongoose (MongoDB), Axios (HTTP client), React (UI), Dotenv, Nodemon, Socket.io.

Code using an installed package:
```javascript
const express = require('express');
const app = express();
app.get('/', (req, res) => { res.send('Hello, World!'); });
app.listen(3000, () => console.log('Server running at http://localhost:3000'));
```
It starts a server on port 3000.

### NuGet (.NET) in detail
- NuGet is the package manager for **.NET** (C#, VB.NET, F#); packages are `.nupkg` files from the **NuGet Gallery** (the `.nupkg` detail is not from GfG).
- In Visual Studio: right-click project -> *Manage NuGet Packages*; or from CLI: `dotnet add package <Name>`.
- Dependencies are recorded in the project file (`.csproj`).

### Why version pinning matters

```
package.json / requirements.txt  : a file listing exactly which packages
     (and often exact VERSIONS) a project needs, so the SAME environment
     can be recreated on any other machine — critical for making sure
     "it works on my machine" also works on the server
```
- Without pinning, a new release of a library can silently break your app ("dependency hell").
- A **virtual environment** (`python -m venv`) keeps each Python project's packages separate.

| Ecosystem | Manager | Manifest | Lock file |
|---|---|---|---|
| **Python** | **pip** (+ venv, Poetry) | `requirements.txt` / `pyproject.toml` | `requirements.lock` |
| **JavaScript / Node** | **npm**, yarn, pnpm | `package.json` | **`package-lock.json`** |
| **.NET** | **NuGet** | `.csproj` | `packages.lock.json` |
| **Java** | Maven, Gradle | `pom.xml`, `build.gradle` | — |
| **PHP** | Composer | `composer.json` | `composer.lock` |

**What a package manager actually does:** reads the manifest, **resolves the dependency
tree** (including dependencies **of** dependencies), downloads the right versions from a
registry, and installs them — so a new developer runs one command instead of hunting
libraries by hand.

**Semantic versioning (`MAJOR.MINOR.PATCH`)** is what makes resolution possible:
**MAJOR** = breaking change, **MINOR** = new features, backward compatible, **PATCH** = bug
fix. So `^1.2.3` means “any 1.x.y at or above 1.2.3” — safe updates only.

**Why the lock file matters is the examinable point:** the manifest says *“any compatible
1.x”*, so two installs a month apart could fetch different versions and behave differently.
The **lock file records the exact resolved version of every package**, which is what makes
a build **reproducible** across machines and over time. It should be **committed to version
control**.

The risks worth naming: **dependency hell** (two packages needing incompatible versions of
a third), **supply-chain attacks** through a compromised or typo-squatted package, and
abandoned transitive dependencies — which is why `npm audit` and lock files exist.
Every one of these tools solves the same problem for its own language: turning a short list of "what this project needs" into the actual, correctly-versioned files sitting on disk.

### Common exam traps & quick MCQ facts
- pip -> Python -> **PyPI**.
- npm -> JavaScript/Node.js -> npm registry; comes **with Node.js**.
- NuGet -> **.NET**.
- `package.json` (npm) and `requirements.txt` (pip) list dependencies.
- `pip freeze` prints installed packages with versions.
- `npm init -y` creates `package.json`.
- `--save-dev` puts a package in `devDependencies`.
- `npm install -g` installs globally.
- `pip install package==1.2.3` pins a version.
- npm = Node Package Manager; pip = "Pip Installs Packages" (recursive acronym, not from GfG).
- Uninstalling a pip package does not remove other dependencies.

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"Which package manager is used for Python / Node / .NET?"** pip / npm / NuGet.
- **"Command to install a package."** `pip install name`, `npm install name`.
- **"What is package.json / requirements.txt?"** Dependency list file for reproducible setups.
- **"What is PyPI?"** The Python Package Index, the pip registry.
- **"What is a dependency?"** A library your project needs.

*Source (GfG): Python PIP, NodeJS NPM — https://www.geeksforgeeks.org/python/python-pip/, https://www.geeksforgeeks.org/node-js-npm-node-package-manager/*

## Scripting for Simulation, Modeling & Configuration of Cellular Systems (for BTCL AM syllabus) (0, 0)

**Why it may come in exams:** this is its own line in the BTCL AM (Technical) syllabus. The questions will be **tool-name recognition** — which language a simulator is scripted in, what a tool is for — rather than real coding. Memorise the table in Part B and you have the marks.

### Why an operator writes scripts at all
Three different jobs, and the syllabus title names all three:

| Job | Meaning | Typical tools |
|---|---|---|
| **Simulation** | Build a model of a network **before** it exists, run virtual traffic through it, and measure what happens | ns-3, OMNeT++, MATLAB |
| **Modeling** | Represent the radio channel, traffic pattern or user behaviour mathematically | Python, MATLAB |
| **Configuration** | Apply settings to **thousands of real nodes** automatically instead of by hand | Bash, Python, Ansible |

**Why not just build the real thing and test it?** Because a cellular network costs crores of taka and covers a whole country. You cannot "try" a new handover parameter on a live network serving millions of subscribers. So you **simulate first**, and only then configure the real network — and because there are thousands of base stations, that configuration must also be **scripted**, not typed by hand.

---

### Part A — Python, the general-purpose tool

**Python** is the default language for modelling and analysing results, because it is easy to read and has ready-made mathematical libraries.

| Library | Used for |
|---|---|
| **NumPy** | Fast arrays and matrix maths |
| **SciPy** | Scientific functions, statistics, optimisation |
| **Matplotlib** | Drawing graphs of the results |
| **pandas** | Handling tables of measurement data (CSV logs from the network) |
| **Jupyter Notebook** | Running code and showing graphs together, good for reports |

A tiny example of the kind of modelling script that is written in practice — computing free-space path loss over a range of distances:

```python
import numpy as np
import matplotlib.pyplot as plt

f_mhz = 1800                      # carrier frequency in MHz
d_km = np.linspace(0.1, 10, 100)  # distance from 100 m to 10 km

fspl = 32.44 + 20*np.log10(d_km) + 20*np.log10(f_mhz)

plt.plot(d_km, fspl)
plt.xlabel("Distance (km)")
plt.ylabel("Path loss (dB)")
plt.show()
```

Notice that this is exactly the formula from the **Radio Communication Basics** topic — scripting is simply doing that calculation a hundred times instead of once.

---

### Part B — the network simulators (the table to memorise)

| Simulator | Scripted in | Level | Notes |
|---|---|---|---|
| **ns-2** | **OTcl / TCL** | Packet level | The old classic. Simulation scripts are written in **Tcl**, the models in C++ |
| **ns-3** | **C++, with Python bindings** | Packet / system level | The modern replacement for ns-2. **Not backward compatible with ns-2** |
| **LENA** | (ns-3 module) | System level | The **LTE/EPC** module of ns-3 |
| **5G-LENA** | (ns-3 module) | System level | The **5G NR** module of ns-3, evolved from LENA, developed and maintained by **CTTC** |
| **OMNeT++** | **NED language + C++** | Component level | A modular discrete-event framework; network topology is described in **NED** files |
| **SimuLTE** | (OMNeT++ model) | System level | LTE/LTE-A for OMNeT++ |
| **Simu5G** | (OMNeT++ model) | System level | 5G NR for **OMNeT++ and INET**, built from SimuLTE, licensed **LGPL** |
| **MATLAB / Simulink** | **MATLAB .m scripts** | Link and system level | With the **LTE Toolbox** and **5G Toolbox** |
| **Vienna 5G Simulator** | MATLAB | **Link level** | Multi-link, several waveforms, flexible numerology |
| **5G-air-simulator** | C++ | System level | Open source, free for academic use |

### ns-3 and 5G-LENA in a little more detail
- **5G-LENA is a 5G NR module for ns-3 that evolved from LENA, the LTE/EPC Network Simulator**, and is currently developed and maintained by **CTTC (Centre Tecnològic de Telecomunicacions de Catalunya)**.
- Its **PHY and MAC follow 3GPP NR Release-15**, and it covers **mmWave, MIMO, beamforming and 3GPP-compliant channel models**.
- In one published survey it was **the only tool compared that supports a full protocol stack and end-to-end simulation**, with calibrated **rural-eMBB and dense-urban-eMBB** environments.
- Calibration work from CTTC shows that **its performance resembles that of simulators used as references by 3GPP** — in other words, its results can be trusted.
- **Known limitations** reported in the literature: it **lacks device-to-device (D2D) communication and dual connectivity**, and **mainly lacks handling of handovers**; one 2025 paper notes the implementation **operates in a non-standalone (NSA) configuration, relying on the LTE EPC for control and QoS handling**, which limits exploring standalone NR features.

### Simu5G in a little more detail
- It is a simulator for **5G New Radio and LTE/LTE-A networks for the OMNeT++ and INET frameworks**, built from **SimuLTE**, so it **allows simulation of 4G-5G coexistence and transition scenarios**.
- It supports **both FDD and TDD**, and **heterogeneous gNBs (macro, micro, pico)** that can communicate over the **X2 interface** to support **handover and inter-cell interference coordination**.
- It offers **device-to-device communication and dual connectivity between an eNB and a gNB** — exactly the features the 5G-LENA evaluation found missing.
- It is used for **end-to-end scenarios involving communication and computation**, for example with **MEC (Multi-access Edge Computing)** applications.
- Licensing: **Simu5G is LGPL**, and OMNeT++ itself is available under an **Academic Public License** and a commercial licence.

### Which tool for which job?
- **Open-source, 3GPP-calibrated NR system-level study with a full stack** -> **5G-LENA (ns-3)**
- **OMNeT++ workflow, or you need MEC, dual connectivity, D2D, or 4G/5G transition** -> **Simu5G**
- **Link-level or MATLAB-based work** -> **MATLAB 5G Toolbox** or the **Vienna** simulator

---

### Part C — simulation concepts you should be able to explain

| Concept | Meaning |
|---|---|
| **Discrete-event simulation** | The simulator jumps from event to event (packet sent, packet received) rather than ticking through every microsecond. This is how ns-3 and OMNeT++ work |
| **Monte Carlo simulation** | Run the same scenario **many times with random inputs** and average the results, because radio behaviour is random |
| **Random seed** | The number that starts the random generator. **Fixing the seed makes a run exactly repeatable**; changing it gives an independent run. Essential for reproducible research |
| **Confidence interval** | Because each run differs, results are reported as a mean plus a confidence range, not a single number |
| **Link level vs system level** | **Link level** simulates one radio link in detail (bits, waveform). **System level** simulates a whole network of many cells and users |
| **Calibration** | Checking that your simulator reproduces the results that 3GPP reference scenarios expect |
| **Digital twin** | The newest idea: a continuously updated simulation that mirrors the **live** network, so changes can be tested on the twin before the real network |

**Channel and traffic models** used inside these simulations are the ones from the Radio Communication Basics topic: **Rayleigh** (NLOS), **Rician** (LOS), **Okumura-Hata** and **COST-231** path loss, plus Poisson traffic arrivals.

---

### Part D — scripting for configuration and automation

Simulation is only half the syllabus item. The other half is **configuring real equipment**.

| Tool | What it is | Key point |
|---|---|---|
| **Bash / shell scripting** | The Linux command language | Used for batch jobs, log processing, backups. Combined with **cron** for scheduling |
| **cron** | The Linux scheduler | Runs a script automatically at a set time, e.g. nightly configuration backup |
| **Python + Netmiko** | A Python library that logs into network devices over **SSH** | The usual way to push a command to hundreds of routers |
| **Paramiko** | The lower-level Python SSH library that Netmiko is built on | — |
| **Expect** | An older scripting tool that automates interactive terminal sessions | Answers prompts automatically |
| **Ansible** | A configuration management tool | **Agentless** (needs only SSH), uses **YAML playbooks**, and is **idempotent** — running it twice leaves the same result |
| **SNMP** | Simple Network Management Protocol | For **monitoring**: polling device counters, receiving traps/alarms |
| **NETCONF + YANG** | The modern standard pair | **NETCONF** is the protocol, **YANG** is the data model language. Replaces screen-scraping the CLI |
| **REST APIs / JSON** | How modern 5G functions are configured | 5GC uses **HTTP/2 + JSON**, so configuration is naturally API-driven |

### Why 5G makes this essential
Because the **5G core is cloud-native**, it is not configured by typing into a box at all. It is deployed and configured **as code**:
- Network functions run in **containers**, orchestrated by **Kubernetes**.
- Deployment is automated by **CI/CD pipelines**.
- The whole configuration lives in version control, so it can be reviewed and rolled back.
- This is the practical face of **NFV MANO** (see the *Network Virtualization & Cloud Networking* topic in `computer-networks.md`) and of the **SMO / rApps** idea in O-RAN.

**Memory hook: simulate with ns-3 or OMNeT++, model with Python or MATLAB, configure with Ansible or Netmiko, monitor with SNMP.**

### Common exam traps & quick MCQ facts
- **ns-2 is scripted in OTcl / TCL**; **ns-3 uses C++ with Python bindings**. ns-3 is **not** backward compatible with ns-2.
- **LENA = the LTE/EPC module of ns-3**; **5G-LENA = the 5G NR module**, maintained by **CTTC**.
- **5G-LENA follows 3GPP NR Release-15** and is **calibrated against 3GPP reference scenarios**.
- **OMNeT++ models are written in the NED language plus C++.**
- **SimuLTE = LTE for OMNeT++; Simu5G = 5G for OMNeT++/INET**, built from SimuLTE, **LGPL licensed**.
- **Simu5G supports D2D, dual connectivity, X2 handover and MEC** — the things 5G-LENA lacks.
- **MATLAB has an LTE Toolbox and a 5G Toolbox**; the **Vienna** simulator is MATLAB-based and **link level**.
- **Link level = one radio link in detail; system level = a whole network of cells.**
- **Monte Carlo** = many random repetitions; the **random seed** makes a run repeatable.
- These simulators are **discrete-event** simulators.
- **Ansible is agentless, uses YAML playbooks, and is idempotent.**
- **Netmiko and Paramiko are Python SSH libraries** for device configuration.
- **SNMP is for monitoring; NETCONF/YANG is for configuration.**
- **cron** schedules scripts on Linux.
- The **5G core is configured through HTTP/2 REST APIs**, with containers and **Kubernetes**.
- A **digital twin** is a live-updating simulation of the real network.

### How to answer the previous questions
This topic has no direct previous question in the bank, although the existing **Python Language & Syntax** topic in this file covers the language itself. Likely MCQ forms: "ns-2 scripts are written in which language?" (TCL/OTcl), "Which module gives ns-3 its 5G NR capability?" (5G-LENA), "OMNeT++ uses which description language?" (NED), "Which automation tool is agentless?" (Ansible), "Which protocol is used for network monitoring?" (SNMP). For a written answer use: the three jobs (simulate, model, configure) -> why simulate before building -> Python and its libraries with a small example -> the simulator comparison table -> ns-3/5G-LENA and Simu5G in detail -> simulation concepts (discrete event, Monte Carlo, seed, link vs system level) -> the configuration and automation tool table -> why cloud-native 5G makes this essential.

*Source: GeeksforGeeks has no article covering cellular network simulators or telecom configuration automation as a topic, so this section is built from the best available internet sources, all read for this note. "From Simulators to Digital Twins for Enabling Emerging Cellular Networks: A Tutorial and Survey" (the comparison of simulators, 5G-LENA being the only compared tool supporting a full protocol stack and end-to-end simulation with rural-eMBB and dense-urban-eMBB calibration, its lack of D2D, dual connectivity and handover handling, the list of fully calibrated tools, and the digital-twin concept) — https://arxiv.org/pdf/2411.08907 ; "Simu5G: A System-level Simulator for 5G Networks" and the Simu5G repository (5G NR and LTE/LTE-A for OMNeT++ and INET, built from SimuLTE, 4G-5G coexistence, FDD and TDD, heterogeneous gNBs with X2 handover and inter-cell interference coordination, D2D and dual connectivity, MEC end-to-end scenarios, and the LGPL/Academic Public License position) — https://www.scitepress.org/Papers/2020/98264/pdf/index.html , https://github.com/Unipisa/Simu5G , https://omnetpp.org/download-items/Simu5G.html ; "Calibration of the 5G-LENA System Level Simulator in 3GPP reference scenarios" (5G-LENA evolving from LENA, maintained by CTTC, NR Release-15 PHY/MAC, and performance resembling 3GPP reference simulators) — https://arxiv.org/pdf/2205.03278 ; "QoS-Aware Proportional Fairness Scheduling for Multi-Flow 5G UEs" (the note that the current implementation operates in a non-standalone configuration relying on the LTE EPC) — https://arxiv.org/pdf/2508.21783 ; "Versatile Mobile Communications Simulation: The Vienna 5G Link Level Simulator" (MATLAB-based, link level, multi-link, flexible numerology) — https://arxiv.org/pdf/1806.03929 . The Python library list, the Bash/cron/Ansible/Netmiko/Paramiko/Expect/SNMP/NETCONF-YANG automation table, and the Kubernetes/CI-CD note on cloud-native 5G are standard working knowledge; the Monte Carlo, random seed, discrete-event and link-versus-system-level definitions are standard simulation theory.*
