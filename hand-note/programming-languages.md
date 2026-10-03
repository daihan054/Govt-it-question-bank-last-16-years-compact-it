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

```mermaid
flowchart TD
    S["C# or VB.NET source"] -->|"compiler"| C["CIL + metadata (an Assembly)"]
    C -->|"CLR loads, JIT compiles"| N["Native machine code"]
    N -->|"managed by"| G["Garbage Collector"]
```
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

```mermaid
flowchart LR
    S["Python source (.py)"] --> B["Compiled to bytecode"]
    B --> I["Interpreted by the Python Virtual Machine (CPython)"]
```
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

```mermaid
flowchart TD
    A["Applications"] --> F["Application Framework"]
    F --> R["Android Runtime (ART) + Core libraries"]
    F --> P["Platform Libraries"]
    R --> K["Linux Kernel"]
    P --> K
```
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

```mermaid
flowchart TD
    Start["Start"] --> Cond{"Condition?"}
    Cond -->|"true"| Body["Run loop body"]
    Body --> Cond
    Cond -->|"false"| End["Exit loop"]
```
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

| Point | Compiler | Interpreter |
|---|---|---|
| Translates | Whole program at once | One statement at a time |
| Output | A separate executable file | No separate file — runs directly |
| Speed of the resulting program | Faster (already native code) | Slower (translated on the fly) |
| Error reporting | All errors after full compilation | Stops at the first error reached |
| Examples | C, C++ | Classic BASIC, many shells |

### Hybrid languages

```
Java   : javac COMPILES source to bytecode, then the JVM INTERPRETS
         (and JIT-compiles hot paths of) that bytecode -- a genuine hybrid
Python  : CPython COMPILES source to bytecode internally, then INTERPRETS
         that bytecode -- also a hybrid under the hood, even though Python
         is usually just called "interpreted"
```

```mermaid
flowchart LR
    S[Source code] --> C{Translator type}
    C -->|Compiler| E[Executable machine code]
    C -->|Interpreter| R[Direct execution, line by line]
    C -->|Assembler| M["Machine code (from assembly input)"]
```
The one thing all three share is turning something humans can read into something the CPU can actually execute — they just differ in *when* that translation happens and *what* they translate from.

*Source (GfG): Language Processors: Assembler, Compiler and Interpreter, Difference Between Compiler and Interpreter — https://www.geeksforgeeks.org/computer-science-fundamentals/language-processors-assembler-compiler-and-interpreter/, https://www.geeksforgeeks.org/compiler-design/difference-between-compiler-and-interpreter/*

## Generations of Programming Languages (1GL–5GL) (0, 0)

Given this bank's mix of Python, .NET/VB and Android-language questions, a question tracing how programming languages evolved into today's high-level languages is a plausible, classic exam topic.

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

```mermaid
flowchart LR
    G1["1GL - Machine code"] --> G2["2GL - Assembly"]
    G2 --> G3["3GL - C, Pascal (procedural)"]
    G3 --> G4["4GL - SQL (non-procedural)"]
    G4 --> G5["5GL - AI/constraint-based"]
```
Each generation moves further away from what the *hardware* needs to hear, and closer to how a *human* naturally describes the problem.

*Source (GfG): Generations of Programming Languages — https://www.geeksforgeeks.org/blogs/generation-programming-languages/*

## Static vs Dynamic Typing (0, 0)

Since this bank's Python topic already tests that Python is dynamically typed (no type declarations needed), a dedicated compare-and-contrast question against statically typed languages is a plausible next step.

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
- **Duck typing** (common in Python) takes dynamic typing further: an object is usable wherever its *behaviour* fits ("if it walks like a duck and quacks like a duck..."), regardless of its declared class.

```mermaid
flowchart LR
    S["Statically typed"] --> C[Type checked at COMPILE time]
    D["Dynamically typed"] --> R[Type checked at RUNTIME]
```
The same underlying question — "what type is this variable?" — is simply answered at a different stage of the program's life by the two approaches.

*Source (GfG): Type Systems: Dynamic Typing, Static Typing & Duck Typing — https://www.geeksforgeeks.org/python/type-systemsdynamic-typing-static-typing-duck-typing/*

## Compiled vs Interpreted Languages (0, 0)

This bank's Python and .NET topics already touch on how those specific languages run; a direct compiled-vs-interpreted comparison across languages generally is a natural, closely related next question.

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

### The hybrid middle ground

```
Java     : compiled to BYTECODE by javac, then that bytecode is
           INTERPRETED (and JIT-compiled) by the JVM -- "compiler-
           interpreter language"
Python    : CPython compiles source to bytecode, then interprets it
C#         : compiled to CIL, then JIT-compiled to native code by the CLR
```
- The clean "compiled vs interpreted" split is really a spectrum in modern languages — most popular languages today use *some* combination of both stages rather than sitting purely at one end.

```mermaid
flowchart LR
    C[Compiled: C, C++] --> E[Native executable - fast, platform-specific]
    I[Interpreted: classic BASIC, shells] --> L[Run line by line - flexible, slower]
    H["Hybrid: Java, Python, C#"] --> B[Compile to bytecode, then interpret/JIT]
```
Most languages a student meets today — Java, Python, C# — actually live in that hybrid middle category, even though they're often casually labelled "compiled" or "interpreted" for simplicity.

*Source (GfG): Compiled vs Interpreted Language — https://www.geeksforgeeks.org/compiler-design/difference-between-compiled-and-interpreted-language/*

## JavaScript & Web Scripting (0, 0)

Given this bank already covers Python and Android/mobile languages, JavaScript — the language of web browsers and, via Node.js, servers too — is a very plausible next language-specific topic.

### What JavaScript is

A lightweight, **interpreted**, single-threaded scripting language that runs directly in the web browser, letting a page respond to clicks, keystrokes and other events **without** needing to reload from the server every time.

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

```mermaid
flowchart LR
    U[User clicks a button] --> J[JavaScript event handler runs]
    J --> D[DOM updates instantly - no page reload]
```
JavaScript's defining trick is exactly this: reacting to a user action immediately, in the browser itself, without waiting on a trip back to the server.

*Source (GfG): Introduction to JavaScript — https://www.geeksforgeeks.org/javascript/introduction-to-javascript/*

## C/C++ Language Fundamentals (0, 0)

Since this bank's leap-year exercise is a C program and .NET questions reference C#, a dedicated C vs C++ comparison is a plausible, foundational next topic for an IT exam.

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

```mermaid
flowchart LR
    C[C - Procedural] --> CPP["C++ (superset of C)"]
    CPP --> OOP[+ Classes, Inheritance, Polymorphism]
    CPP --> STL[+ Standard Template Library]
```
C++ was deliberately designed as "C with classes" — nearly all valid C code is also valid C++, with object-oriented and modern features layered on top.

*Source (GfG): Difference between C and C++, Features of C++ — https://www.geeksforgeeks.org/cpp/difference-between-c-and-c/, https://www.geeksforgeeks.org/cpp/features-of-cpp/*

## Functional Programming Paradigm (0, 0)

Since this bank's OOP chapter already contrasts object-oriented with procedural programming, functional programming — the third major paradigm — is a plausible, commonly examined next comparison.

### What functional programming is

A paradigm built around **mathematical functions**: it focuses on **what** to compute, not **how** (step-by-step) to compute it — the opposite emphasis from procedural/imperative programming.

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

### Functional vs Object-Oriented vs Procedural

| Point | Procedural | Object-Oriented | Functional |
|---|---|---|---|
| Organised around | Functions on shared data | Objects (data + methods) | Pure functions, no shared state |
| State | Mutable, shared | Encapsulated inside objects | Immutable |
| Repetition | Loops | Loops | Recursion |
| Side effects | Common | Common (through objects) | Avoided by design |

### Why it's used

```
Easier to DEBUG  : a pure function's bugs can't come from some far-away
                   piece of state it silently changed
Easier to PARALLELISE : since functions don't share mutable state, they
                   can safely run at the same time
Predictable          : same input always gives the same output, forever
```

Languages that support it: **Haskell** (purely functional), plus functional *features* available in JavaScript, Python, Scala, Java (streams/lambdas) and Lisp.

```mermaid
flowchart LR
    I["Input"] --> F["Pure function f(x)"]
    F --> O["Output — always the same for the same input"]
```
A pure function is like a mathematical formula: give it the same input a thousand times, and it always returns exactly the same answer, with nothing else in the program affected.

*Source (GfG): Functional Programming Paradigm — https://www.geeksforgeeks.org/blogs/functional-programming-paradigm/*

## Cross-Platform Mobile Frameworks (Flutter & React Native) (0, 0)

Given this bank's Android/iOS questions already ask which language builds which platform, a dedicated question on frameworks that build for *both* platforms from one codebase is a very plausible, modern next topic.

### Why cross-platform frameworks exist

Building a native Android app (Java/Kotlin) and a native iOS app (Swift) separately means **writing and maintaining the app twice**. Cross-platform frameworks let a developer write the app **once** and deploy it to both platforms.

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

### React Native (Meta/Facebook)

```
Language    : JavaScript (React)
Rendering     : renders using the platform's OWN NATIVE UI components,
              so apps look and feel more "native" by default
Advantage       : any web developer who already knows JavaScript/React
              can start building mobile apps without learning a new language
Best for          : teams with existing JavaScript/React web expertise
```

| Point | Flutter | React Native |
|---|---|---|
| Language | Dart | JavaScript |
| UI rendering | Flutter's own widgets | Native platform components |
| Developed by | Google | Meta (Facebook) |
| Hot reload | Yes, very fast | Yes |
| Best known for | Custom, pixel-perfect UI | Reusing existing JS/web skills |

```mermaid
flowchart TD
    Code["One codebase (Dart or JavaScript)"] --> A[Compiles to Android app]
    Code --> I[Compiles to iOS app]
```
The entire promise of these frameworks is exactly this: one codebase, maintained once, producing working apps on both major mobile platforms.

*Source (GfG): Flutter vs React Native: Key Differences — https://www.geeksforgeeks.org/blogs/flutter-vs-react-native/*

## Rust & Go (Modern Systems Languages) (0, 0)

Since C/C++ are plausible topics in this bank as classic systems languages, their modern successors — Rust and Go — are a natural, increasingly relevant next question for current IT exams.

### Rust

```
Focus       : MEMORY SAFETY without a garbage collector, and speed
             rivalling C/C++
Ownership     : every value has exactly ONE owner at a time; the compiler
             enforces this at COMPILE TIME, which is how Rust prevents
             dangling pointers, use-after-free and data races WITHOUT
             needing a runtime garbage collector
```

### Go (Golang, by Google)

```
Focus        : SIMPLICITY and easy CONCURRENCY
Goroutines     : Go's lightweight, built-in concurrency units — far
             cheaper to create than a traditional OS thread, making
             concurrent programs easy to write
Garbage collected : unlike Rust, Go DOES use a garbage collector, trading
             a little runtime overhead for programmer simplicity
```

| Point | Rust | Go |
|---|---|---|
| Memory management | Compile-time ownership rules, no GC | Garbage collected |
| Main strength | Safety + speed | Simplicity + concurrency |
| Learning curve | Steeper (ownership rules) | Gentler |
| Typical use | Systems programming, WebAssembly | Cloud/network services, DevOps tools |
| Created by | Mozilla (open community now) | Google |

```mermaid
flowchart LR
    R[Rust] --> RM["Compile-time ownership - no GC needed"]
    G[Go] --> GM["Garbage collected + goroutines"]
```
Both languages target the same "C/C++ is too dangerous or too slow to use directly" problem, but solve it in opposite ways — Rust with strict compile-time rules, Go with runtime simplicity.

*Source (GfG): Golang vs Rust: Top Differences — https://www.geeksforgeeks.org/blogs/golang-vs-rust-top-differences/*

## SQL as a Query Language (0, 0)

Since 4GL (fourth-generation, non-procedural) languages are a plausible topic in this bank and SQL is the textbook example of one, a dedicated SQL fundamentals question is a very plausible next step.

### What makes SQL different

SQL (Structured Query Language) is **non-procedural** (a 4GL): the programmer states **what** data they want, not the step-by-step procedure for fetching it — the database engine works out the "how" on its own.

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

### Key clauses

```
WHERE     : filters WHICH rows are included
GROUP BY   : groups rows sharing the same value in a column, usually
             paired with an aggregate function
HAVING      : filters groups AFTER a GROUP BY (WHERE cannot do this,
             since WHERE runs before grouping)
ORDER BY     : sorts the final result
```

| SQL command category | Purpose | Example |
|---|---|---|
| DQL (Data Query) | Read data | SELECT |
| DML (Data Manipulation) | Change data | INSERT, UPDATE, DELETE |
| DDL (Data Definition) | Change structure | CREATE, ALTER, DROP |

```mermaid
flowchart LR
    Q["SELECT ... WHERE ... GROUP BY ..."] --> E[Database engine plans HOW to fetch it]
    E --> R[Result set returned]
```
The programmer never says *how* to search the table — SQL is a perfect example of a 4GL: describe the destination, and let the engine choose the route.

*Source (GfG): Structured Query Language (SQL) — https://www.geeksforgeeks.org/sql/what-is-sql/*

## Package Managers & Dependency Management (pip, npm, NuGet) (0, 0)

Given this bank's .NET topic already covers assemblies and deployment, and Python/JavaScript are plausible topics too, how each language's ecosystem manages external libraries is a natural, practical next question.

### What a package manager does

Automates **downloading, installing, updating and removing** external libraries ("packages" or "dependencies") that a project relies on, instead of a developer manually hunting down and copying files.

### The major package managers, by language

```
pip     (Python)  : installs from PyPI (the Python Package Index)
npm      (JavaScript/Node.js) : installs from the npm registry — the
                    world's largest package registry, with 800,000+ packages
NuGet     (.NET)   : installs .NET libraries/assemblies into a C#/VB.NET
                    project
```

### Common commands

```
pip install requests        # install a Python package
pip freeze                    # list installed packages + exact versions

npm install react              # install a JS package into the project
npm list                         # list installed packages
```

### Why version pinning matters

```
package.json / requirements.txt  : a file listing exactly which packages
     (and often exact VERSIONS) a project needs, so the SAME environment
     can be recreated on any other machine — critical for making sure
     "it works on my machine" also works on the server
```

| Tool | Language ecosystem | Registry |
|---|---|---|
| pip | Python | PyPI |
| npm | JavaScript/Node.js | npm registry |
| NuGet | .NET (C#, VB.NET) | NuGet Gallery |

```mermaid
flowchart LR
    D["Dependency list (requirements.txt / package.json)"] --> M[Package manager]
    M --> R[Downloads exact packages/versions from the registry]
```
Every one of these tools solves the same problem for its own language: turning a short list of "what this project needs" into the actual, correctly-versioned files sitting on disk.

*Source (GfG): Python PIP, NodeJS NPM — https://www.geeksforgeeks.org/python/python-pip/, https://www.geeksforgeeks.org/node-js-npm-node-package-manager/*
