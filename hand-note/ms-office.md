# MS Office — Hand Note

Source: `all-previous-year-answer/written-answers/ms-office.md` and `all-previous-year-answer/mcq-answers/ms-office.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Excel Interface & Basics (7, 0)](#excel-interface--basics-7-0)
2. [MS Word Features & Interface (5, 0)](#ms-word-features--interface-5-0)
3. [Excel Formulas & Functions (3, 1)](#excel-formulas--functions-3-1)
4. [MS PowerPoint Features (3, 0)](#ms-powerpoint-features-3-0)
5. [MS Access Database Objects (1, 0)](#ms-access-database-objects-1-0)

# TOPIC which may come in future exam

1. [Excel Cell Referencing (Relative, Absolute & Mixed)](#excel-cell-referencing-relative-absolute--mixed-0-0)
2. [Excel Pivot Tables & Data Analysis](#excel-pivot-tables--data-analysis-0-0)
3. [Excel Charts & Data Visualization](#excel-charts--data-visualization-0-0)
4. [MS Word Mail Merge](#ms-word-mail-merge-0-0)
5. [MS Word Styles, Templates & Track Changes](#ms-word-styles-templates--track-changes-0-0)
6. [PowerPoint Animations, Transitions & Slide Master](#powerpoint-animations-transitions--slide-master-0-0)
7. [MS Access Queries & SQL Functions](#ms-access-queries--sql-functions-0-0)
8. [MS Outlook & Email Basics](#ms-outlook--email-basics-0-0)
9. [Macros & VBA Automation](#macros--vba-automation-0-0)
10. [MS Office File Formats & Compatibility](#ms-office-file-formats--compatibility-0-0)
11. [MS Office Keyboard Shortcuts & Productivity](#ms-office-keyboard-shortcuts--productivity-0-0)

---

## Excel Interface & Basics (7, 0)

**MS Excel** is the spreadsheet program in the Microsoft Office suite. It organises data into a grid of **rows** and **columns**, and is used for budgets, data analysis, calculations and charts.

### The main screen parts

```
Title Bar      : shows the file name and window controls (minimize/maximize/close)
Ribbon         : the toolbar across the top — tabs like Home, Insert, Data, each
                 holding related tools (formatting, charts, formulas...)
Quick Access   : a small bar above the ribbon with shortcuts for frequent
   Toolbar        commands, like Save and Undo
Formula Bar    : sits ABOVE the worksheet grid; shows the content (text or
                 formula) of whichever cell is currently selected
Worksheet grid : rows numbered 1,2,3..., columns lettered A,B,C...; a single
                 box where a row and column meet is a CELL (e.g. A1, B2)
Status Bar     : along the bottom; shows quick totals (sum/average/count) for
                 whatever is currently selected
```
- A **cell reference** is simply the address of a cell — the column letter plus the row number (e.g. `C9`), and is how formulas point at data.
- **Labels** are the text headings placed in the first row/column (e.g. "Plant 1", "Revenue") — they don't calculate anything, but they are what make a table of numbers understandable to a human reader.
- A file is saved in the `.xlsx` format by default.

### Working with the clipboard

```
Ctrl+C  : COPY the selected cell(s) — a copy stays in the clipboard AND in place
Ctrl+X  : CUT the selected cell(s) — Excel shows a moving dashed border and
          marks them for moving; the content is NOT removed yet
Ctrl+V  : PASTE — this is the moment cut content actually disappears from its
          original cell and appears in the new one
```
A very common exam trap: pressing `Ctrl+X` does **not** immediately delete or move anything — it only *marks* the selection for cutting. The actual move only happens once you paste.

### AutoFill and Flash Fill

```
AutoFill   : drag the small handle at a cell's corner to continue a pattern
             (1, 2, 3... or Jan, Feb, Mar...) into the cells below/beside it
Flash Fill : Excel notices a pattern in what you are typing (e.g. splitting a
             full name into first/last name) and auto-completes the rest
```

```mermaid
flowchart TD
    R[Ribbon - tools & tabs] --> W[Worksheet grid]
    FB[Formula Bar - shows selected cell content] --> W
    W --> S[Status Bar - quick sum/average]
```
Everything in Excel revolves around the worksheet grid — the ribbon supplies the tools, the formula bar shows what's really inside the selected cell, and the status bar gives an instant summary of whatever is selected.

*Source (GfG): Introduction to MS Excel — https://www.geeksforgeeks.org/excel/introduction-to-ms-excel/*

**Previous MCQ questions:**
- **In a spreadsheet, ________ can help you make sense of a worksheet contents.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)]*
- **Which area in an excel window allow entering values and formulas?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*
- **পরিসংখ্যানের বিভিন্ন পরিমাপ নির্ণয়ের জন্য নিচের কোনটি ব্যবহৃত হয়?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 198 (ET: IBA)]*
- **কপি ফরমেট করার শর্টকাট কোনটি?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*
- **Which of the following is spreadsheet software?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*
- **What happens when you press Ctrl+X after selecting some cells in Excel?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*
- **What program do you use to create a spreadsheet?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*

## MS Word Features & Interface (5, 0)

**MS Word** is the word-processing program of the Microsoft Office suite, used to create documents such as letters, reports and resumes, with tools for text formatting, tables, images and page layout.

### The main screen parts

```
Title Bar      : shows the document name and window controls
Ribbon Tabs    : File, Home, Insert, Design, Layout, References, Mailings,
                 Review, View — each groups related commands
Workspace      : the central area where you actually type and edit the document
```

### Key features asked about in this bank

```
Font size          : the drop-down box on the Home tab normally lists sizes
                      from 8 up to 72 points, though any custom value can also
                      be typed in directly
Footer              : text repeated at the bottom of every page (page numbers,
                      a document title); by DEFAULT it prints on ALL pages,
                      not just the first or last
AutoCorrect         : automatically fixes common typing, spelling and
                      capitalisation mistakes as you type (e.g. "teh" -> "the")
Split window / bar   : a small handle just above the vertical scroll bar; dragging
                      it splits the document view into two independently
                      scrollable panes, useful for viewing two parts of a long
                      document at once
Closing the app      : "File > Close" only closes the CURRENT DOCUMENT and
                      leaves Word itself running; clicking the title bar's X
                      button, using File > Exit, or pressing Alt+F4 all close
                      the whole APPLICATION
```

| Way to close | Closes just the document | Closes the whole app |
|---|---|---|
| File > Close | Yes | No |
| File > Exit | No | Yes |
| X button (title bar) | No | Yes |
| Alt+F4 | No | Yes |

### Other everyday tools (for context)

```
Quick Parts / AutoText : insert pre-saved chunks of reusable text
Templates                : pre-built document layouts to start from
WordArt                  : turns text into a stylised, decorative graphic
Read Aloud / Dictation   : text-to-speech and speech-to-text tools
```

```mermaid
flowchart LR
    T[Title Bar] --> R[Ribbon Tabs]
    R --> WS[Workspace - editing area]
    WS --> F[Footer - repeats on every page]
```
The ribbon organises Word's huge toolset into labelled tabs, so a beginner can find "Insert a table" or "Change the font" without hunting through menus.

*Source (GfG): Introduction to Microsoft Word — https://www.geeksforgeeks.org/ms-word/introduction-to-microsoft-word/*

**Previous MCQ questions:**
- **What is the range of Font Size available in Font Size drop down toolbar?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **By default, Footers are printed on:** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 137 (ET: N/A)]*
- **The feature in MS word automatically connects correct spelling, typing, capitalization on grammar errors ---** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)]*
- **Where can you find the horizontal split bar on MS Word screen?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*
- **You cannot close MS Word application by ________.** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*

## Excel Formulas & Functions (3, 1)

Every Excel formula **must begin with an `=` sign** — that is what tells Excel to calculate something instead of just displaying typed text.

### Core functions

```
=SUM(range)       : adds every number in the range
                        =SUM(C9:C12)

=AVERAGE(range)    : the mean of a range (up to 255 arguments allowed —
                     numbers, cell references, ranges, or arrays)
                        =AVERAGE(A1:A4)

=MAX(range)  /  =MIN(range) : the largest / smallest value in a range

=COUNT(range)      : how many cells in the range hold NUMBERS

=TODAY()           : returns TODAY's date, taken live from the system clock,
                     and updates itself automatically every day — not a fixed
                     "text" date
```

### Conditional functions

```
=SUMIF(range, criteria, [sum_range])       : adds only the values that meet
                                              a condition
=AVERAGEIF(range, criteria, [avg_range])   : averages only values that meet
                                              a condition
```

### Array formulas — doing several calculations in one formula

An **array formula** works on a whole range at once, and can return one or several results from a single formula entry — this is exactly what "multiple calculations in a single formula" means in exam questions.

```
=LARGE(range, k)   : the k-th LARGEST value in a range
=SMALL(range, k)   : the k-th SMALLEST value in a range

=AVERAGE(LARGE(A1:A4,{1,2,3}))   : averages the top three values of A1:A4 —
                                    the {1,2,3} array makes LARGE return all
                                    three ranked values at once
```

### Worked example — average of the best 3 out of 4 values

```
A1=500  A2=800  A3=650  A4=300  (A4 is the lowest, to be excluded)

Method 1 (simplest): =(SUM(A1:A4)-MIN(A1:A4))/3
     = (500+800+650+300 - 300) / 3 = 1950 / 3 = 650

Method 2 (explicit): =AVERAGE(LARGE(A1:A4,1),LARGE(A1:A4,2),LARGE(A1:A4,3))
     = AVERAGE(800,650,500) = 650

Method 3 (array form): =AVERAGE(LARGE(A1:A4,{1,2,3}))
     -> same result, 650
```
- Plain `=AVERAGE(A1:A4)` would be **wrong** here — it includes the lowest (excluded) value, giving 562.5 instead of 650.
- Method 1 assumes exactly one value is dropped; if the count of numbers might vary, `=(SUM(range)-MIN(range))/(COUNT(range)-1)` is the safer, general version.

```mermaid
flowchart LR
    E["= sign"] --> F[Function name]
    F --> A["Arguments (range)"]
    A --> R[Result in the cell]
```
Every formula follows this same shape: the equals sign switches the cell into "calculate" mode, the function names the operation, and the arguments say what data to operate on.

*Source (GfG): Basic Excel Formulas, Introduction to MS Excel — https://www.geeksforgeeks.org/excel/basic-excel-formulas/, https://www.geeksforgeeks.org/excel/introduction-to-ms-excel/*

**Previous MCQ questions:**
- **Which is the correct Addition formula in MS Excel?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*
- **Multiple calculation can be made in a single formula using.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*
- **What is entered by the function = today()?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*

**Previous Written questions:**
- **In an excel sheet cell A1, A2, A3, A4 contains the value of power generation by four plants. Write a function in A5 to show the average of best three power plants.** *[NESCO Assistant Manager (MIS & ICT) 2018 compact it 1177 (ET: N/A)]*

## MS PowerPoint Features (3, 0)

**MS PowerPoint** is the presentation software in the Microsoft Office suite, used to build slide-based presentations with text, images, charts and multimedia.

### Screen layout

```
Title Bar             : presentation name + Quick Access Toolbar
Ribbon Tabs           : Home, Insert, Design, Transitions, Animations, ...
Slide Thumbnail Pane   : small previews of every slide, for quick navigation
                         and reordering
Main workspace          : the big view of the slide currently being edited
Notes Pane              : space below the slide for the speaker's own notes
```

### What can go on a slide

A slide can hold far more than plain text — **images** (JPG, GIF and other picture formats), **audio** (e.g. WAV sound files), video, charts, tables and SmartArt diagrams are all supported, inserted from the **Insert** tab.

### Running a slide show

```
F5        : start the slide show from the VERY FIRST slide
Shift+F5   : start the slide show from the CURRENT slide
Esc        : end the slide show early
```

### Animations vs Transitions — a common mix-up

```
Animation   : movement applied to ONE OBJECT on a slide (text flying in, a
              picture fading in)
Transition   : the effect used when moving FROM ONE SLIDE TO THE NEXT
              (fade, wipe, push...)
```

### Mouse terms

```
Dragging     : pressing and HOLDING the left mouse button while MOVING the
              mouse — used to move objects, draw a selection box, or resize
Selecting    : clicking once to highlight/choose an object, no movement needed
```

```mermaid
flowchart LR
    S1[Slide 1] -->|Transition| S2[Slide 2]
    S2 -->|Transition| S3[Slide 3]
    S2 --> A[Animation on one object]
```
A transition governs how the whole slide changes; an animation governs how one object on a single slide moves — mixing the two terms up is a very common exam trap.

*Source (GfG): What is PPT: Full Form, Features, Functions and Uses — https://www.geeksforgeeks.org/ppt-full-form-features-functions-and-uses/*

**Previous MCQ questions:**
- **Which file format can be added to a PowerPoint show?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*
- **Which shortcut key on the keyboard can be used to view slide show?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*
- **What is term used when you press and hold the left mouse key and move the mouse round the slide?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*

## MS Access Database Objects (1, 0)

**MS Access** is Microsoft's **GUI-based (graphical) database management system** — part of the Office suite, it lets a user create, manage and query a database visually, without needing deep SQL/programming knowledge, though SQL and VBA are available for advanced use.

### The main database objects

```
Table      : stores the actual data, as rows and columns — but Access calls a
             row a RECORD and a column a FIELD
Query      : a saved command that RETRIEVES or MODIFIES data from one or more
             tables, based on conditions the user defines — like asking a
             specific question of the data
Form       : a user-friendly screen for VIEWING, ENTERING or EDITING data,
             instead of working directly in the raw table grid
Report     : a formatted, READ-ONLY view for displaying and summarising data
             — meant for printing or sharing, not editing
Macro       : a saved set of actions that AUTOMATES a repetitive task across
             objects, with no coding required
Module      : contains VBA (Visual Basic for Applications) code, for
             automation more advanced than a simple macro can do
```

| Object | Purpose | Editable by end-user? |
|---|---|---|
| Table | Stores raw data | Yes |
| Query | Retrieves/filters data | Runs a saved command |
| Form | Friendly data entry screen | Yes (enters data) |
| Report | Formatted summary for viewing/printing | No (read-only) |
| Macro | Automates repeated actions | Records/edits steps |
| Module | Custom VBA code | Yes (code) |

- Note: **"Worksheet" is not an Access object at all** — a worksheet belongs to *Excel*. This exact mix-up (which item is *not* a genuine Access object) is a frequently asked exam question.
- Access can also **import/export data** from other formats and databases — Excel, MySQL, Oracle, XML, HTML and more — which is part of why it is popular for small, self-contained office databases.

```mermaid
flowchart TD
    T[Table - raw data] --> Q[Query - retrieves/filters]
    Q --> F[Form - data entry screen]
    Q --> R[Report - formatted summary]
    M[Macro/Module] --> T
```
Tables hold the data; queries pull out exactly what's needed; forms and reports are simply two different ways of presenting that same data — one for editing, one for reading.

*Source (GfG): MS Access – A GUI Database — https://www.geeksforgeeks.org/dbms/ms-access-a-gui-database/*

**Previous MCQ questions:**
- **Which of the following is not a type of Microsoft Access Database object?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*

## Excel Cell Referencing (Relative, Absolute & Mixed) (0, 0)

This bank already asks about the formula bar and basic formulas; how a formula's cell references behave when *copied* to other cells is one of the most commonly tested Excel concepts and a very natural next question.

### The three kinds of reference

```
Relative reference  : e.g. A1 — CHANGES automatically when the formula is
                       copied to another cell, keeping the same relative
                       position (default behaviour)

Absolute reference   : e.g. $A$1 — LOCKED with dollar signs on both the column
                       and the row; stays exactly the same no matter where
                       the formula is copied

Mixed reference       : e.g. $A1 or A$1 — only the COLUMN or only the ROW is
                       locked; the other part still moves when copied
```

### Worked example

```
Cell B2 contains:  =A2*$D$1     (a price in A2 times a fixed tax rate in D1)

Copied down to B3:  =A3*$D$1    -> A2 became A3 (relative), but $D$1 stayed
                                   fixed (absolute) — exactly the intended
                                   behaviour for a constant like a tax rate
```
- Forgetting to lock a reference that should stay fixed (like a tax rate or a fixed total) is one of the most common real-world Excel mistakes, and a favourite exam trap.

| Type | Example | Column locked? | Row locked? |
|---|---|---|---|
| Relative | A1 | No | No |
| Absolute | $A$1 | Yes | Yes |
| Mixed (column) | $A1 | Yes | No |
| Mixed (row) | A$1 | No | Yes |

```mermaid
flowchart LR
    F[Formula in B2] -->|copy down| C1[B3: relative part shifts]
    F -->|copy down| C2[B3: absolute part $ stays fixed]
```
The dollar sign is simply a "freeze" switch — put it in front of the part of the address that must never change when the formula is copied elsewhere.

*Source (GfG): Excel Relative and Absolute Cell References — https://www.geeksforgeeks.org/excel/relative-and-absolute-cell-references-in-ms-excel/*

## Excel Pivot Tables & Data Analysis (0, 0)

Once basic formulas and functions are covered, summarising large datasets is the natural next Excel skill exams test, making Pivot Tables a plausible next question.

### What a Pivot Table does

A **Pivot Table** summarises, groups and analyses a large dataset using a simple drag-and-drop interface, without writing any formulas.

```
Insert tab -> PivotTable -> choose the data range -> build the table by
dragging fields into four areas:

    Rows     : groups data into rows (e.g. by product name)
    Columns   : groups data into columns (e.g. by month)
    Values    : the numbers to calculate (sum, count, average...)
    Filters    : narrows the whole table down (e.g. only one region)
```

### Worked example

```
Raw data: 500 sales rows with Salesperson, Region, Product, Amount

Pivot Table setup:
    Rows   = Salesperson
    Values = Sum of Amount

Result: one row per salesperson, showing their total sales instantly —
no manual SUMIF needed for each person
```
- A pivot table can be **sorted**, **filtered**, and its summary can be recalculated instantly if the source data changes and the table is refreshed.
- **Pivot Charts** are the chart form of the same summarised data, updating automatically alongside the pivot table.

```mermaid
flowchart LR
    D[Raw data - 100s of rows] --> P[Pivot Table]
    P --> Rw[Rows - grouping]
    P --> Vl[Values - sum/count/avg]
    P --> Fl[Filters - narrow the view]
```
A pivot table turns a long, unreadable list of raw rows into a short, meaningful summary table in a few clicks.

*Source (GfG): How to Create a Pivot Table in Excel: A Step-by-Step Guide — https://www.geeksforgeeks.org/excel/pivot-tables-in-excel/*

## Excel Charts & Data Visualization (0, 0)

Since this bank's Excel questions already cover formulas and the interface, turning that data into a visual chart is a natural next practical skill to be tested.

### Common chart types

```
Column Chart  : vertical bars, compares values across categories
Bar Chart     : same idea, but horizontal bars
Line Chart    : shows a trend over time (e.g. sales over 12 months)
Pie Chart     : shows each part's share of one whole (must sum to 100%)
Combo Chart   : mixes two chart types together (e.g. columns + a line)
```

### Creating a chart

```
1. Select the data range (including its labels/headers)
2. Go to the Insert tab -> Charts group
3. Pick a chart type
4. Excel builds the chart automatically from the selected data
```

| Chart type | Best for |
|---|---|
| Column/Bar | Comparing categories side by side |
| Line | Showing a trend over time |
| Pie | Showing proportions of a whole |
| Combo | Comparing two different kinds of data together |

- An **interactive chart** can be linked to controls like dropdown lists, slicers or a pivot table, so the chart's data updates automatically based on what the user selects — rather than a fixed, "static" picture.

```mermaid
flowchart LR
    D[Selected data range] --> I[Insert tab -> Charts]
    I --> C1[Column/Bar]
    I --> C2[Line]
    I --> C3[Pie]
```
Picking the right chart type is really about picking the right *question* the chart should answer — comparison, trend, or proportion.

*Source (GfG): Excel Charts — https://www.geeksforgeeks.org/excel/charts-in-excel/*

## MS Word Mail Merge (0, 0)

Given this bank's questions on Word's basic features (AutoCorrect, footers, closing the app), Mail Merge — one of Word's most exam-relevant productivity features — is a very plausible next question.

### What Mail Merge does

**Mail Merge** creates many personalised documents (letters, invitations, labels) from ONE template, automatically pulling each person's details from a data source (a list of names/addresses).

```
1. Open the Mailings tab -> Start Mail Merge -> choose the document type
2. Select Recipients -> Type a New List (or use an existing Excel sheet)
3. In "Write & Insert Fields", click Insert Merge Field to place placeholders
   like «FirstName» and «Address» into the template text
4. Preview Results to check how one real letter will look
5. Finish & Merge -> Edit Individual Documents -> "All" — creates one
   separate, personalised letter for every person in the list
```

### Why it matters

```
Without Mail Merge : write and edit 100 letters by hand, one at a time
With Mail Merge     : write ONE template + ONE recipient list -> 100
                       personalised letters generated automatically
```
- The recipient list is commonly an Excel spreadsheet or an Access table — this is exactly why Mail Merge is often asked together with Excel/Access in the same exam paper.

```mermaid
flowchart LR
    T[One Word Template] --> M[Mail Merge]
    L[Recipient List - Excel/Access] --> M
    M --> O1[Letter 1]
    M --> O2[Letter 2]
    M --> O3[Letter 3 ...]
```
One template plus one data list produces as many personalised documents as there are rows in that list.

*Source (GfG): How to use Mail Merge in MS Word — https://www.geeksforgeeks.org/ms-word/how-to-use-mail-merge-in-ms-word/*

## MS Word Styles, Templates & Track Changes (0, 0)

This bank's Word questions already touch on formatting and document structure (fonts, footers); Styles and collaboration tools are the natural professional-document skills that follow.

### Styles and Templates

```
Style     : a saved SET of formatting choices (font, size, colour, spacing)
             given one name, e.g. "Heading 1" — applying it to text changes
             all those properties at once, and consistently, everywhere it
             is used
Template  : a whole pre-built DOCUMENT layout (a resume, a report, a letter)
             that a new document can be started from, instead of formatting
             from a blank page every time
```
Using Styles instead of manual formatting means changing "Heading 1" once automatically updates *every* heading in the whole document — the same idea as CSS classes in web design.

### Track Changes and Review tools

```
Track Changes  : every edit (insertion, deletion, formatting change) is
                 recorded with the editor's name and shown in a different
                 colour, instead of silently overwriting the original text
Comments       : notes attached to a specific piece of text, for discussion,
                 without changing the document text itself
Compare/Combine : Word can compare two versions of the same document and
                 show exactly what changed between them
```

| Feature | What it's for |
|---|---|
| Style | Consistent, reusable formatting |
| Template | A ready-made document starting point |
| Track Changes | Recording *who* changed *what* |
| Comments | Discussion without editing the actual text |

```mermaid
flowchart LR
    S[Style defined once] --> H1[Heading 1 everywhere]
    S --> H2[Heading 2 everywhere]
    D[Document] --> TC[Track Changes - edits shown in colour]
```
Styles keep formatting consistent across a whole document; Track Changes keeps a transparent record of who changed what — both are essential once a document is shared with more than one person.

*Source (GfG): Introduction to Microsoft Word, Creating New Styles in MS Word — https://www.geeksforgeeks.org/ms-word/introduction-to-microsoft-word/, https://www.geeksforgeeks.org/creating-new-styles-in-ms-word/*

## PowerPoint Animations, Transitions & Slide Master (0, 0)

This bank's PowerPoint questions already mention file formats and the F5 shortcut; the natural next step is the design tools that make a presentation look professional and consistent.

### Slide Master — one change, every slide

The **Slide Master** is the single most powerful design tool in PowerPoint: any change made here (font, colour scheme, logo, background) is automatically applied to **every slide** using that layout.

```
View tab -> Slide Master -> edit the master slide at the TOP (controls the
                              whole design) -> individual LAYOUTS below it
                              (Title Slide, Title and Content, etc.)

Add a logo/footer here once -> it appears on EVERY slide automatically
Close Master View -> returns to the Normal editing view
```

### Animations vs Transitions (recap with more detail)

```
Animation   : movement of ONE object on a slide — entrance, emphasis, or
              exit effects (fly in, fade, spin...)
Transition   : the effect used when moving from ONE SLIDE to the NEXT
              (fade, wipe, push, morph...)
```
- Both are controlled from their own ribbon tabs (**Animations** tab for objects, **Transitions** tab for slide changes), and both can be set to trigger automatically after a timed delay, or on a mouse click.

```mermaid
flowchart TD
    SM[Slide Master] --> L1[Layout: Title Slide]
    SM --> L2[Layout: Title and Content]
    SM -->|logo/font/colour set once| All[Applied to every slide]
```
Editing the Slide Master is like editing a template that every other slide inherits from — the fastest way to keep a whole deck visually consistent.

*Source (GfG): How to use Slide Master PowerPoint — https://www.geeksforgeeks.org/powerpoint/how-to-use-slide-master-in-powerpoint/*

## MS Access Queries & SQL Functions (0, 0)

Since this bank's one Access question already tests knowledge of Access's *objects* (including Query), a deeper question on how queries actually retrieve data is a plausible next step.

### What a query does

A **query** asks a specific question of the database and returns only the matching records — instead of scrolling through a whole table by hand.

```
Example: "show all customers from Dhaka who ordered more than 5 items"
-> a query with two CONDITIONS, built visually (drag-and-drop) or in SQL
```

### Useful built-in Access functions

```
Avg()        : average of a set of numbers
First() / Last() : the value from the first / last record in a result set
DSum() / DAvg()   : sum / average calculated dynamically ACROSS a whole
                     table or query, based on given criteria — useful
                     directly inside forms and reports
LCase() / UCase() : convert text to lower-case / UPPER-CASE
Split()            : breaks one text string into multiple parts
```

- Access queries can also **modify** data (update, delete, append records), not only retrieve it — which is why the source material describes them as commands that "retrieve, modify, and insert data."
- Under the hood, every visual query in Access is really just an SQL statement — Access simply gives it a graphical builder so the user doesn't have to type SQL directly, though the raw SQL can still be viewed and edited.

```mermaid
flowchart LR
    T1[Table: Customers] --> Q[Query - conditions]
    T2[Table: Orders] --> Q
    Q --> R[Matching records only]
```
A query is simply a saved filter/question aimed at one or more tables — run it again later and it re-fetches whatever currently matches.

*Source (GfG): MS Access – A GUI Database, DSum() and DAvg() Functions MS Access — https://www.geeksforgeeks.org/dbms/ms-access-a-gui-database/, https://www.geeksforgeeks.org/sql/dsum-and-davg-functions-ms-access/*

## MS Outlook & Email Basics (0, 0)

MS Outlook is part of the same Microsoft Office suite as Word, Excel, PowerPoint and Access, and is a common general-IT-knowledge topic in Bangladeshi exams, making it a plausible extension once the other Office apps are covered.

### What Outlook is

**Microsoft Outlook** is an **email client** — a program that lets a user send, receive and organise email, alongside a calendar, task list and contacts manager, all in one application.

```
Email management  : multiple accounts (Gmail, Yahoo, Exchange, IMAP/POP3);
                    filters and rules sort incoming mail automatically;
                    "Focused Inbox" separates important mail from clutter
Calendar           : schedule meetings, appointments and reminders; can
                    integrate with tools like Microsoft Teams for video calls
Tasks               : set priorities and track deadlines
Contacts (People)   : store and sync contact details
```

### Why it's a "client," specifically

```
Email SERVER    : where the mailbox actually lives (e.g. a company's mail
                   server, or Gmail's servers)
Email CLIENT     : the program a user runs to read/send that mail — Outlook
                   is one such client; a web browser reading Gmail online is
                   another
```
- Outlook supports add-ins — small extensions that add extra features (task management, CRM integration) directly inside the inbox.
- Security features include end-to-end encryption options and phishing protection for sensitive mail.

```mermaid
flowchart LR
    U[User] --> O[Outlook - email client]
    O <--> S[Mail Server - IMAP/POP3/Exchange]
    O --> C[Calendar]
    O --> T[Tasks]
```
Outlook itself stores nothing permanently on the server side — it is the window through which a user reads and manages mail that actually lives on a server.

*Source (GfG): What is Microsoft Outlook? Features, Benefits, History — https://www.geeksforgeeks.org/websites-apps/what-is-microsoft-outlook/*

## Macros & VBA Automation (0, 0)

Since this bank's Excel questions already touch practical productivity (formulas, shortcuts), automating repeated Excel/Word tasks with Macros is a natural, commonly tested next step, especially for "advanced" exam sets.

### What a macro is

A **macro** is a saved set of instructions that automates a repetitive task — instead of manually repeating the same clicks and formatting every time, the macro replays them with a single click.

```
Recording a macro : perform the actions once while Excel "records" them ->
                     Excel automatically writes the equivalent VBA code
Writing manually    : open the VBA Editor and write the code directly, for
                     more control than recording alone allows
```

### VBA (Visual Basic for Applications)

```
VBA        : the programming language behind every Office macro
Module      : a container inside the VBA Editor where macros, subroutines
              and functions are written and stored
Workbook_Open() : a special VBA event that can run a macro AUTOMATICALLY
              every time a workbook is opened
```

### Saving a macro-enabled file

A workbook containing macros must be saved in a **special format** — `.xlsm` (Excel Macro-Enabled Workbook) — instead of the normal `.xlsx`, otherwise the macro code is stripped out when saving.

| Term | Meaning |
|---|---|
| Macro | A recorded/written sequence of actions |
| VBA | The language the macro is written in |
| Module | Where the VBA code lives |
| .xlsm | The file format needed to keep macros |

```mermaid
flowchart LR
    A[Record or write actions] --> M[Macro in VBA]
    M --> R[Run with one click / automatically on open]
```
A macro is simply "do these exact steps again," written once in VBA and replayed as many times as needed — the core of Office automation.

*Source (GfG): Macros In Excel With Examples — https://www.geeksforgeeks.org/excel/macros-in-excel/*

## MS Office File Formats & Compatibility (0, 0)

This bank's questions already reference saving/creating documents in each app; the specific file extensions and their compatibility is a common, easy-to-ask exam fact.

### Default modern formats (Office 2007 onward)

```
Word        : .docx
Excel       : .xlsx
PowerPoint  : .pptx
Access      : .accdb
```
The trailing "x" in `.docx`/`.xlsx`/`.pptx` marks the newer **XML-based** format, replacing the older binary formats (`.doc`, `.xls`, `.ppt`) used before Office 2007.

### Special-purpose formats

```
.xlsm / .docm / .pptm : "macro-enabled" versions — needed whenever the file
                          contains VBA macros, so they aren't silently
                          stripped out on save
.pdf                    : any Office app can EXPORT to PDF (File > Save As
                          / Export), for a fixed, non-editable, universally
                          readable copy
.csv                    : a plain-text, comma-separated format Excel can
                          open and save — good for exchanging simple tabular
                          data with other programs and databases
```

### Compatibility

```
Opening an old .doc/.xls/.ppt file in a modern Office app -> opens fine,
    but Word/Excel/PowerPoint show "[Compatibility Mode]" in the title bar,
    since some newer features may not be available until it is re-saved in
    the modern format
```

```mermaid
flowchart LR
    W[.docx - Word] --> P[.pdf - export, read-only]
    E[.xlsx - Excel] --> P
    S[.pptx - PowerPoint] --> P
```
Every Office app can create its own native, editable format and also export a fixed, universal PDF copy for sharing with anyone, regardless of what software they have installed.

*Source (GfG): How to Convert a Document to PDF using MS Word? — https://www.geeksforgeeks.org/how-to-convert-a-document-to-pdf-using-ms-word/*

## MS Office Keyboard Shortcuts & Productivity (0, 0)

This bank's chapter already includes one shortcut question (Ctrl+Shift+C for copying formatting); keyboard shortcuts are a classic, easy-to-write exam MCQ topic across all Office apps.

### Shortcuts common to every Office app

```
Ctrl+C / Ctrl+X / Ctrl+V   : Copy / Cut / Paste
Ctrl+Z / Ctrl+Y             : Undo / Redo
Ctrl+S                       : Save
Ctrl+P                       : Print
Ctrl+B / Ctrl+I / Ctrl+U     : Bold / Italic / Underline
Ctrl+Shift+C / Ctrl+Shift+V  : Copy formatting only / Paste formatting only
                                (the "Format Painter" shortcut)
```

### App-specific shortcuts asked about in this bank and beyond

```
Excel:
    Ctrl+Arrow key   : jump to the edge of a block of data
    F2               : edit the currently selected cell
    Ctrl+1            : open Format Cells dialog

Word:
    Ctrl+Enter        : insert a page break
    Ctrl+F             : Find text

PowerPoint:
    F5                : start the slide show from the first slide
    Shift+F5           : start the slide show from the CURRENT slide
    Esc                : end the running slide show
```

| Shortcut | Action | App |
|---|---|---|
| Ctrl+Shift+C | Copy formatting | All (Format Painter) |
| F5 | Start slide show from slide 1 | PowerPoint |
| Ctrl+Enter | Page break | Word |
| F2 | Edit active cell | Excel |

```mermaid
flowchart LR
    K[Keyboard Shortcut] --> C[Common across Word/Excel/PowerPoint]
    K --> S[App-specific, e.g. F5 in PowerPoint]
```
Learning the shortcuts that are shared across every Office app first gives the biggest speed boost for the least memorisation effort.

*Source (GfG): Top 100+ Excel Shortcut Keys List (A to Z), Microsoft Office Keyboard Shortcuts — https://www.geeksforgeeks.org/excel/excel-shortcuts/, https://www.geeksforgeeks.org/websites-apps/microsoft-office-keyboard-shortcuts/*
