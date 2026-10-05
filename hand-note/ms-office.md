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

**MS Excel** is the **spreadsheet program** in the Microsoft Office suite. It organises data into a grid of **rows** and **columns** and is used for budgets, data analysis, calculations, charts and reports. A **spreadsheet** is simply a computer version of an accounting ledger sheet: numbers in a table that can be calculated automatically.

**Real-life analogy:** an exercise book with ruled lines, where every box can hold a number, text or a formula that updates itself when the numbers change.

**Examples of spreadsheet software:** Microsoft Excel (the answer to "which program creates a spreadsheet?"), Google Sheets, LibreOffice Calc. (Word = word processor, PowerPoint = presentation, Access = database.)

### The main screen parts

```
Title Bar      : shows the file name and window controls (minimize/maximize/close)
Ribbon         : the toolbar across the top — tabs like Home, Insert, Data, each
                 holding related tools (formatting, charts, formulas...)
Quick Access   : a small bar above the ribbon with shortcuts for frequent
   Toolbar        commands, like Save and Undo
Name Box       : at the left of the formula bar; shows the address of the selected
                 cell (e.g. B3) and lets you jump to a cell by typing its address
Formula Bar    : sits ABOVE the worksheet grid; shows the content (text or
                 formula) of whichever cell is currently selected, and is where
                 you ENTER or EDIT values and formulas
Worksheet grid : rows numbered 1,2,3..., columns lettered A,B,C...; a single
                 box where a row and column meet is a CELL (e.g. A1, B2)
Sheet tabs     : at the bottom-left; switch between worksheets (Sheet1, Sheet2...)
Status Bar     : along the bottom; shows quick totals (sum/average/count) for
                 whatever is currently selected
```
- A **cell reference** is the address of a cell — the column letter plus the row number (e.g. `C9`). Formulas use it to point at data.
- The **active cell** is the one currently selected (it has a thick border).
- A **range** is a block of cells, written `A1:C5` (from A1 to C5).
- **Labels** are the text headings placed in the first row/column (e.g. "Plant 1", "Revenue"). They don't calculate anything, but they are what make a table of numbers understandable to a human reader. -> In the question "In a spreadsheet, ______ can help you make sense of a worksheet's contents", the answer is **labels**.
- **Values** are numbers/dates you calculate with; **formulas** start with `=`.
- A file is saved in the **`.xlsx`** format by default (older versions used `.xls`).

### Workbook, worksheet, cell — the hierarchy

| Term | Meaning |
|---|---|
| **Workbook** | The whole Excel file (contains one or more worksheets) |
| **Worksheet** | One sheet (grid) inside the workbook |
| **Cell** | One box where a row and column meet |
| **Row** | Horizontal line, numbered 1, 2, 3 ... |
| **Column** | Vertical line, lettered A, B, C ... |

Size limit of a modern worksheet: 1,048,576 rows x 16,384 columns (last column XFD) — Excel 2007 and later (not from GfG).

### Where do I type values and formulas?
- Click a cell and type directly into it, **or** click the **Formula Bar** and type there. Question: "Which area in an Excel window allows entering values and formulas?" -> **Formula bar** (also the cell itself).
- Press **Enter** to confirm, **Esc** to cancel, **F2** to edit the cell in place.

### Working with the clipboard

```
Ctrl+C  : COPY the selected cell(s) — a copy stays in the clipboard AND in place
Ctrl+X  : CUT the selected cell(s) — Excel shows a moving dashed border and
          marks them for moving; the content is NOT removed yet
Ctrl+V  : PASTE — this is the moment cut content actually disappears from its
          original cell and appears in the new one
```
A very common exam trap: pressing `Ctrl+X` does **not** immediately delete or move anything — it only *marks* the selection (moving dashed border). The actual move happens when you paste. So "What happens when you press Ctrl+X after selecting some cells?" -> **the cells are marked/cut to the clipboard and move when pasted**.

Other basic shortcuts: `Ctrl+Z` undo, `Ctrl+Y` redo, `Ctrl+S` save, `Ctrl+A` select all, `Ctrl+F` find, `Ctrl+H` replace, `Ctrl+B/I/U` bold/italic/underline, `Ctrl+1` Format Cells, `Ctrl+Home` go to A1.

**Copy formatting:** the tool is the **Format Painter** (Home tab, paintbrush icon). In Word the keyboard pair is `Ctrl+Shift+C` (copy format) and `Ctrl+Shift+V` (paste format).

### AutoFill and Flash Fill

```
AutoFill   : drag the small handle (fill handle) at a cell's corner to continue a
             pattern (1, 2, 3... or Jan, Feb, Mar...) into the cells below/beside it
Flash Fill : Excel notices a pattern in what you are typing (e.g. splitting a
             full name into first/last name) and auto-completes the rest
```

### Core features of Excel
- **Data organisation:** text, numbers, dates in cells.
- **Calculations:** `=SUM(A1:A5)`, `=A1*2`.
- **Formatting:** fonts, colours, borders; **conditional formatting** (e.g. sales below 1000 turn red; colour scales, data bars, icon sets).
- **Charts:** bar, pie, line, etc.
- **Data validation:** restrict input to numbers, dates or a drop-down list.
- **Filtering and sorting:** show only the rows you need.
- **Statistical functions:** the answer to "which feature is used for statistical measurements?" is **functions** (e.g. AVERAGE, MEDIAN, MODE, STDEV, VAR, CORREL).

### Essential formulas (from GfG)

| Formula | Purpose |
|---|---|
| SUM | Adds a range |
| AVERAGE | Mean of values |
| IF | Conditional logic |
| VLOOKUP / HLOOKUP | Lookup in a table (vertical / horizontal) |
| COUNT | Counts numeric cells |
| MAX / MIN | Largest / smallest value |
| CONCATENATE or `&` | Joins text (newer: TEXTJOIN) |
| TODAY | Today's date, updates daily |

### Statistical functions (for "statistical measures" questions)

| Measure | Function |
|---|---|
| Mean | AVERAGE |
| Middle value | MEDIAN |
| Most frequent value | MODE.SNGL (MODE) |
| Spread | STDEV.S (sample), STDEV.P (population), VAR |
| Count numbers / non-empty / blank | COUNT / COUNTA / COUNTBLANK |
| Count with a condition | COUNTIF, COUNTIFS |
| Relationship of two variables (-1 to +1) | CORREL |
| Quartiles | QUARTILE |

```mermaid
flowchart TD
    R["Ribbon - tools and tabs"] --> W["Worksheet grid"]
    FB["Formula Bar - shows selected cell content"] --> W
    W --> S["Status Bar - quick sum and average"]
```
Everything in Excel revolves around the worksheet grid — the ribbon supplies the tools, the formula bar shows what is really inside the selected cell, and the status bar gives an instant summary of whatever is selected.

### Common exam traps & quick MCQ facts
- Spreadsheet program = **Excel**.
- Default file extension = **.xlsx**.
- Cell address = column letter + row number (**C9**, not 9C).
- Formula bar is **above** the grid, status bar is at the **bottom**.
- Formulas begin with **=**.
- **Ctrl+X only marks**; the move completes on **Ctrl+V**.
- **Ctrl+C** keeps the original cell; Ctrl+X removes it after pasting.
- Labels = descriptive text headings; they do not calculate.
- AutoFill uses the **fill handle** at the cell's bottom-right corner.
- Workbook = file; worksheet = tab/sheet.
- Statistical measures -> **functions**.
- Name Box shows the **active cell address**.

### How to answer the previous questions
- **"In a spreadsheet, ____ can help you make sense of worksheet contents"** -> Labels (headings that describe the numbers).
- **"Which area allows entering values and formulas?"** -> Formula bar (or the cell itself).
- **Bangla: statistical measures** -> Excel functions (AVERAGE, MEDIAN, MODE, STDEV).
- **Bangla: copy-format shortcut** -> Format Painter; in Word Ctrl+Shift+C (verify against the given options).
- **"Which is spreadsheet software?" / "What program creates a spreadsheet?"** -> Microsoft Excel.
- **"What happens when you press Ctrl+X?"** -> selection is marked (dashed border) and moves only after paste.

*Source (GfG): Introduction to MS Excel, Top 100+ Excel Shortcut Keys List, Statistical Functions in Excel With Examples, Basic Excel Formulas — https://www.geeksforgeeks.org/excel/introduction-to-ms-excel/, https://www.geeksforgeeks.org/excel/excel-shortcuts/, https://www.geeksforgeeks.org/excel/statistical-functions-in-excel-with-examples/, https://www.geeksforgeeks.org/excel/basic-excel-formulas/. Worksheet size limits and the workbook table are not from GfG (the Word Ctrl+Shift+C shortcut is from GfG's Word shortcut list).*

**Previous MCQ questions:**
- **In a spreadsheet, ________ can help you make sense of a worksheet contents.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)]*
- **Which area in an excel window allow entering values and formulas?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*
- **পরিসংখ্যানের বিভিন্ন পরিমাপ নির্ণয়ের জন্য নিচের কোনটি ব্যবহৃত হয়?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 198 (ET: IBA)]*
- **কপি ফরমেট করার শর্টকাট কোনটি?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*
- **Which of the following is spreadsheet software?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*
- **What happens when you press Ctrl+X after selecting some cells in Excel?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*
- **What program do you use to create a spreadsheet?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*

## MS Word Features & Interface (5, 0)

**MS Word** is the **word-processing program** of the Microsoft Office suite. It is used to create documents such as letters, reports, resumes and assignments, with tools for text formatting, tables, images, page layout and templates. "Word processing" simply means creating, editing, formatting and printing text documents on a computer.

**Analogy:** a typewriter that lets you fix mistakes, change fonts and move paragraphs around before printing.

**Other word processors:** StarOffice Writer, WordPerfect Office (proprietary); OpenOffice.org Writer (open source). Default file type of MS Word: **.docx** (older: .doc).

### The main screen parts

```
Title Bar      : shows the document name and window controls (minimize/maximize/close)
Quick Access   : small bar with Save, Undo, Redo
   Toolbar
Ribbon Tabs    : File, Home, Insert, Draw, Design, Layout, References, Mailings,
                 Review, View — each groups related commands
Workspace      : the central area where you actually type and edit the document
Rulers         : horizontal/vertical scales for margins and indents
Scroll bars    : vertical (right) and horizontal (bottom)
Split bar      : a small handle just ABOVE the vertical scroll bar (top-right)
Status bar     : page number, word count, language, view buttons, Zoom slider
```

### The 10 ribbon tabs

| Tab | Main job |
|---|---|
| **File** | New, Open, Save, Save As, Print, Share, Export, Info, Close |
| **Home** | Clipboard (cut/copy/paste), Font, Paragraph, Styles, Editing (Find/Replace) |
| **Insert** | Tables, pictures, shapes, charts, hyperlinks, header/footer, page numbers |
| **Draw** | Freehand drawing with pen tools |
| **Design** | Themes, page borders, watermark, page colour |
| **Layout** | Margins, orientation, size, columns, indentation, breaks |
| **References** | Table of contents, footnotes, citations, bibliography, captions, index |
| **Mailings** | Envelopes, labels, **mail merge** |
| **Review** | Spelling and grammar, comments, track changes, word count, translate |
| **View** | Print Layout, Web Layout, Outline, Ruler, Gridlines, Zoom, Split |

The **Home** tab is the default tab. Its five groups: **Clipboard, Font, Paragraph, Styles, Editing**.

### Key features asked about in this bank

```
Font size          : the drop-down box on the Home tab normally lists sizes
                      from 8 up to 72 points, though any custom value can also
                      be typed in directly (answer: 8 to 72)
Footer              : text repeated at the bottom of every page (page numbers,
                      a document title); by DEFAULT it prints on ALL pages,
                      not just the first or last
Header              : the same idea at the TOP of every page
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
Why the **split bar** is mentioned as "horizontal split bar": dragging it down creates a horizontal dividing line across the window.

| Way to close | Closes just the document | Closes the whole app |
|---|---|---|
| File > Close | Yes | No |
| File > Exit | No | Yes |
| X button (title bar) | No | Yes |
| Alt+F4 | No | Yes |
| Ctrl+W | Yes (current document) | No |

So "You cannot close MS Word application by ____" -> **File > Close** (it only closes the document).

### Text alignment

| Alignment | Shortcut | Meaning |
|---|---|---|
| Left | Ctrl+L | Text lines up with the left margin (default) |
| Center | Ctrl+E | Text centred |
| Right | Ctrl+R | Text lines up with the right margin |
| Justify | Ctrl+J | Both margins even (newspaper style) |

### Everyday operations (step by step)
1. **New document:** File > New > Blank document (or `Ctrl+N`).
2. **Save:** File > Save As > choose folder > name > Save (or `Ctrl+S`).
3. **Print:** File > Print > choose printer, page range, copies (or `Ctrl+P`).
4. **Find / replace:** `Ctrl+F` / `Ctrl+H`.
5. **Spell check:** `F7`.
6. **Track changes:** `Ctrl+Shift+E`.
7. **Copy formatting:** `Ctrl+Shift+C`, paste formatting `Ctrl+Shift+V` (or the Format Painter).
8. **Headings:** `Alt+Ctrl+1/2/3`; line spacing `Ctrl+1` (single), `Ctrl+2` (double), `Ctrl+5` (1.5).

### Other tools
```
Quick Parts / AutoText : insert pre-saved chunks of reusable text
Templates                : pre-built document layouts to start from
WordArt                  : turns text into a stylised, decorative graphic
Read Aloud / Dictation   : text-to-speech and speech-to-text tools
Mail Merge               : (Mailings tab) personalised letters from a list
Table of Contents        : References tab, built from heading styles
```

### Header, footer and page numbers
- **Insert > Header / Footer / Page Number.** A footer printed "by default" on **all pages** unless "Different First Page" or "Different Odd & Even" is ticked.
- Use for page numbers, document title, date, author.

```mermaid
flowchart LR
    T["Title Bar"] --> R["Ribbon Tabs"]
    R --> WS["Workspace - editing area"]
    WS --> F["Footer - repeats on every page"]
```
The ribbon organises Word's large toolset into labelled tabs, so a beginner can find "Insert a table" or "Change the font" without hunting through menus.

### Common exam traps & quick MCQ facts
- Word processor = **MS Word**; file extension **.docx**.
- Font-size drop-down list: **8 to 72** points.
- Footer prints on **all pages** by default.
- **AutoCorrect** fixes typing/spelling/capitalisation errors automatically.
- Split bar = above the **vertical scroll bar**.
- **File > Close** does not exit Word; **Alt+F4**, **File > Exit** and the **X** button do.
- Home tab groups: Clipboard, Font, Paragraph, Styles, Editing.
- Mail merge is on the **Mailings** tab; table of contents on **References**.
- `Ctrl+Z` undo, `Ctrl+Y` redo, `Ctrl+S` save, `Ctrl+P` print, `Ctrl+N` new.
- `Ctrl+Shift+C` copies formatting; `F7` = spell check.
- Word has **10** ribbon tabs in the modern interface (File to View, including Draw).

### How to answer the previous questions
- **Font-size range** -> 8 to 72 points (custom size can be typed).
- **By default footers are printed on** -> all pages.
- **Feature that automatically corrects spelling/typing/capitalisation** -> AutoCorrect.
- **Where is the horizontal split bar?** -> Just above the vertical scroll bar (top of the vertical scroll bar).
- **You cannot close MS Word by ____** -> File > Close (it closes only the document); the valid ways are File > Exit, X button, Alt+F4.

*Source (GfG): Introduction to Microsoft Word, What is a Word Processor?, Microsoft Word Shortcut Keys — https://www.geeksforgeeks.org/ms-word/introduction-to-microsoft-word/, https://www.geeksforgeeks.org/ms-word/what-is-a-word-processor/, https://www.geeksforgeeks.org/microsoft-word-shortcut-keys-command-list/. File extension, the Ctrl+W close row and the status-bar/ruler details are common knowledge (not from GfG).*

**Previous MCQ questions:**
- **What is the range of Font Size available in Font Size drop down toolbar?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*
- **By default, Footers are printed on:** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 137 (ET: N/A)]*
- **The feature in MS word automatically connects correct spelling, typing, capitalization on grammar errors ---** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)]*
- **Where can you find the horizontal split bar on MS Word screen?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*
- **You cannot close MS Word application by ________.** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*

## Excel Formulas & Functions (3, 1)

A **formula** is an instruction that makes Excel calculate something. Every Excel formula **must begin with an `=` sign** — that is what tells Excel to calculate instead of just displaying the typed text. A **function** is a ready-made formula with a name (`SUM`, `AVERAGE` ...), taking **arguments** inside brackets.

**Real-life analogy:** a function is a calculator button. You choose the button (SUM) and give it the numbers (the range); it gives you the answer.

### Anatomy of a formula

```
=SUM(C9:C12)
 |  |    |
 |  |    +-- argument (a RANGE of cells)
 |  +------- function name
 +---------- equals sign: starts every formula
```
- **Operators:** `+` add, `-` subtract, `*` multiply, `/` divide, `^` power, `&` join text, `=  <  >  <=  >=  <>` comparison.
- **Order of operations (BODMAS/PEMDAS):** brackets, powers, multiply/divide, add/subtract. Example: `=2+3*4` gives **14**, `=(2+3)*4` gives **20**.
- **Correct addition formulas:** `=A1+A2` or `=SUM(A1:A2)`. A formula typed without `=` (like `A1+A2` or `SUM(A1:A2)`) is just text.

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
Related: `=NOW()` current date **and time**; `=LEN(text)` number of characters; `=COUNTA(range)` non-empty cells; `=COUNTBLANK(range)` empty cells; `=MEDIAN`, `=MODE.SNGL`, `=STDEV.S`, `=VAR`, `=CORREL`.

### Conditional functions

```
=SUMIF(range, criteria, [sum_range])       : adds only the values that meet
                                              a condition
=AVERAGEIF(range, criteria, [avg_range])   : averages only values that meet
                                              a condition
=COUNTIF(range, criteria)                   : counts cells that meet a condition
=IF(logical_test, value_if_true, value_if_false)
```
Examples (range C5:C10 holds prices):
- `=SUMIF(C5:C10,">20")` -> sum of prices above 20.
- `=AVERAGEIF(C5:C10,">20")` -> average of prices above 20.
- `=COUNTIF(C5:C10,">20")` -> how many prices are above 20.
- `=IF(A1>=40,"Pass","Fail")` -> "Pass" if A1 is at least 40, else "Fail".
- Nested: `=IF(A1>=80,"A",IF(A1>=60,"B","C"))`.
- `COUNTIFS` / `SUMIFS` allow **several** conditions.

### Lookup functions
```
=VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])
```
- Searches the **first column** of `table_array` for `lookup_value` and returns the value from column number `col_index_num` of the same row.
- `FALSE` = **exact** match (returns `#N/A` if not found); `TRUE` = **approximate** match (data must be sorted).
- The lookup value must be in the **leftmost** column; the result column is to its right.
- Example: `=VLOOKUP(A2, A1:C4, 3, FALSE)`; other sheet: `=VLOOKUP(A2, Sheet2!A:B, 2, FALSE)`.
- `HLOOKUP` does the same horizontally (searches the first **row**).

### Array formulas — doing several calculations in one formula

An **array formula** works on a whole range at once, and can return one or several results from a single formula entry — this is exactly what "multiple calculations in a single formula" means in exam questions. (In older Excel versions you finish it with `Ctrl+Shift+Enter`, and the formula shows in `{ }` braces; modern Excel handles arrays automatically.)

```
=LARGE(range, k)   : the k-th LARGEST value in a range
=SMALL(range, k)   : the k-th SMALLEST value in a range

=AVERAGE(LARGE(A1:A4,{1,2,3}))   : averages the top three values of A1:A4 —
                                    the {1,2,3} array makes LARGE return all
                                    three ranked values at once
```
LARGE/SMALL tip: `=LARGE($B$2:$B$10, 1)` then drag down; k becomes 2, 3 ... because `k` is typed per row, while the array is locked with `$`.

### Worked example 1 — average of the best 3 out of 4 values (the written question)

```
A1=500  A2=800  A3=650  A4=300  (A4 is the lowest, to be excluded)

Method 1 (simplest): =(SUM(A1:A4)-MIN(A1:A4))/3
     = (500+800+650+300 - 300) / 3 = 1950 / 3 = 650

Method 2 (explicit): =AVERAGE(LARGE(A1:A4,1),LARGE(A1:A4,2),LARGE(A1:A4,3))
     = AVERAGE(800,650,500) = 650

Method 3 (array form): =AVERAGE(LARGE(A1:A4,{1,2,3}))
     -> same result, 650
```
- Plain `=AVERAGE(A1:A4)` would be **wrong** here — it includes the lowest value, giving 562.5 instead of 650.
- Method 1 assumes exactly one value is dropped; if the count might vary, `=(SUM(range)-MIN(range))/(COUNT(range)-1)` is the safer general version.

**Exam answer (cell A5):** `=AVERAGE(LARGE(A1:A4,{1,2,3}))`.

### Worked example 2 — conditional total
Marks in B2:B6 = 35, 70, 90, 45, 80. Count of passes (>=40): `=COUNTIF(B2:B6,">=40")` -> 4. Sum of passes: `=SUMIF(B2:B6,">=40")` -> 285 (70+90+45+80). Average of passes: `=AVERAGEIF(B2:B6,">=40")` -> 71.25.

### Worked example 3 — IF with text
`=IF(B2>=40,"Pass","Fail")` in C2 and drag down: B2=35 -> "Fail"; B3=70 -> "Pass" (row numbers adjust because the reference is relative).

### Common error values

| Error | Meaning |
|---|---|
| `#DIV/0!` | Division by zero |
| `#N/A` | Value not available (e.g., VLOOKUP exact match not found) |
| `#NAME?` | Misspelt function or name |
| `#VALUE!` | Wrong type of argument |
| `#REF!` | Reference to a deleted cell |
| `#####` | Column too narrow to show the number |

### Cell references in formulas (quick)
Relative `A1` changes when copied; absolute `$A$1` stays fixed (press **F4** to toggle); mixed `$A1` / `A$1`.

```mermaid
flowchart LR
    E["= sign"] --> F["Function name"]
    F --> A["Arguments (range)"]
    A --> R["Result in the cell"]
```
Every formula follows this same shape: the equals sign switches the cell into "calculate" mode, the function names the operation, and the arguments say what data to operate on.

### Common exam traps & quick MCQ facts
- A formula **always starts with `=`**.
- `=TODAY()` gives **today's date** and updates daily; `=NOW()` gives date + time.
- `COUNT` counts **numbers only**; `COUNTA` counts all non-empty cells.
- `AVERAGE` accepts up to **255** arguments.
- `SUMIF(range, criteria, sum_range)` — criteria go in quotes, like ">20".
- `VLOOKUP` looks in the **first column** and returns from a column to the right; `FALSE` = exact match.
- `LARGE(array,k)` = k-th largest; `SMALL` = k-th smallest.
- **Array formula** = multiple calculations in one formula (curly braces `{}` for array constants).
- `=2+3*4` = 14 (multiplication first).
- `&` joins text; `TEXTJOIN` is the modern CONCATENATE.
- Range `A1:A4` includes all four cells.

### How to answer the previous questions
- **"Which is the correct Addition formula in MS Excel?"** -> the option that starts with `=` and adds cells, such as `=A1+A2` or `=SUM(A1:A2)`.
- **"Multiple calculation can be made in a single formula using ____"** -> an **array formula**.
- **"What is entered by `=today()`?"** -> the current system date (auto-updating).
- **Written: A1-A4 hold four plants' output; write a function in A5 for the average of the best three** -> `=AVERAGE(LARGE(A1:A4,{1,2,3}))`, with the other two methods and the explanation above for full marks.

*Source (GfG): Basic Excel Formulas, Introduction to MS Excel, Excel VLOOKUP Function, How to find Top or Bottom N values in Excel, Statistical Functions in Excel — https://www.geeksforgeeks.org/excel/basic-excel-formulas/, https://www.geeksforgeeks.org/excel/introduction-to-ms-excel/, https://www.geeksforgeeks.org/excel/excel-vlookup-function/, https://www.geeksforgeeks.org/excel/how-to-find-top-or-bottom-n-values-in-excel/, https://www.geeksforgeeks.org/excel/statistical-functions-in-excel-with-examples/. The error-value table, order-of-operations note and worked examples 2 and 3 are common knowledge / my own working (not from GfG).*

**Previous MCQ questions:**
- **Which is the correct Addition formula in MS Excel?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*
- **Multiple calculation can be made in a single formula using.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*
- **What is entered by the function = today()?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*

**Previous Written questions:**
- **In an excel sheet cell A1, A2, A3, A4 contains the value of power generation by four plants. Write a function in A5 to show the average of best three power plants.** *[NESCO Assistant Manager (MIS & ICT) 2018 compact it 1177 (ET: N/A)]*

## MS PowerPoint Features (3, 0)

**MS PowerPoint** is the **presentation software** of the Microsoft Office suite. It is used to build **slide-based presentations** with text, images, charts, tables, audio, video and visual effects. File extension: **.pptx** (older **.ppt**); a presentation saved as **.ppsx** opens directly as a slide show.

**Analogy:** a stack of cards you flip through while speaking; each card (slide) shows one idea.

### Screen layout (six parts)

```
Title Bar              : presentation name + Quick Access Toolbar
Ribbon Tabs            : File, Home, Insert, Design, Transitions, Animations,
                         Slide Show, Review, View
Slide Thumbnail Pane   : small previews of every slide on the left, for quick
                         navigation and reordering
Main workspace (Slide pane) : the big view of the slide currently being edited
Notes Pane             : space below the slide for the speaker's own notes
Status Bar             : slide number, view buttons, zoom control
```

### Ribbon tabs and what they do

| Tab | Main use |
|---|---|
| Home | New slide, Layout, Font, Paragraph, Drawing |
| Insert | Pictures, shapes, charts, tables, SmartArt, audio, video, hyperlinks |
| Design | Themes and variants, background |
| Transitions | Effects between slides |
| Animations | Effects on objects within a slide |
| Slide Show | Start show, rehearse timings, set up show |
| Review | Spelling, comments |
| View | Normal / Slide Sorter / Reading views, Masters, Zoom |

### What can go on a slide

A slide can hold far more than plain text — **images** (JPG, PNG, GIF and other picture formats), **audio** (e.g. WAV, MP3 sound files), **video** (MP4, WMV), charts, tables, SmartArt diagrams, shapes, hyperlinks, WordArt. Everything is inserted from the **Insert** tab. So for "Which file format can be added to a PowerPoint show?" the usual answer is **all of them (image, audio, video — e.g., JPG, GIF, WAV)**; pick the option that matches the exam's list.

### Slide layouts (Home > Layout)

| Layout | Purpose |
|---|---|
| Title Slide | Two placeholders: title + subtitle |
| Title and Content | A title with text/picture/chart content |
| Section Header | Separates major sections |
| Two Content | Title plus two content areas |
| Comparison | Contrast two sets of points |
| Title Only | Just a heading |
| Blank | No placeholders |
| Content with Caption / Picture with Caption | Content or image with a description |

### Views

**Presentation views (5):** Normal (default editing view), Outline, Slide Sorter (thumbnails for reordering), Notes Page, Reading View.
**Master views (3):** Slide Master, Handout Master (prints 6 slides per page), Notes Master.
Open them from the **View** tab or the status-bar buttons.

### Running a slide show

```
F5        : start the slide show from the VERY FIRST slide
Shift+F5   : start the slide show from the CURRENT slide
Esc        : end the slide show early
N / Enter / Space / Right arrow / Page Down : next slide
P / Backspace / Left arrow / Page Up        : previous slide
Ctrl+Home / Ctrl+End : first / last slide
Number + Enter       : jump to that slide number
```
So "Which shortcut key can be used to view slide show?" -> **F5**.

### Other useful shortcuts

| Shortcut | Action |
|---|---|
| Ctrl+N | New presentation |
| Ctrl+M | New slide |
| Ctrl+D | Duplicate slide |
| Ctrl+K | Insert hyperlink |
| Ctrl+Z / Ctrl+Y | Undo / Redo |
| Ctrl+B | Bold |
| Ctrl+T | Font dialog |
| Ctrl+Shift+> / < | Increase / decrease font size |

### Animations vs Transitions — a common mix-up

```
Animation    : movement applied to ONE OBJECT on a slide (text flying in, a
               picture fading in) — Animations tab
Transition   : the effect used when moving FROM ONE SLIDE TO THE NEXT
               (fade, wipe, push...) — Transitions tab
```

### Mouse terms

```
Dragging     : pressing and HOLDING the left mouse button while MOVING the
               mouse — used to move objects, draw a selection box, or resize
Selecting    : clicking once to highlight/choose an object, no movement needed
Clicking     : press and release once
Double-click : two quick clicks (e.g. open/edit text)
Right-click  : opens the context (shortcut) menu
```
"What is the term used when you press and hold the left mouse key and move the mouse around the slide?" -> **Dragging**.

### Key features (GfG list)
Customisable layouts and themes; media integration (images, charts, tables); transitions and animations; AI-assisted design (Designer, Copilot in Microsoft 365); collaboration and sharing.

### Steps to make a presentation
1. Open PowerPoint, choose Blank Presentation or a template.
2. Add a title slide, then new slides with `Ctrl+M`.
3. Pick a **Design** theme.
4. Insert pictures, charts, media.
5. Add **Transitions** and **Animations** sparingly.
6. Write speaker notes in the Notes pane.
7. Rehearse, then press **F5**.
8. Save as .pptx (or export to PDF / video).

```mermaid
flowchart LR
    S1["Slide 1"] -->|"Transition"| S2["Slide 2"]
    S2 -->|"Transition"| S3["Slide 3"]
    S2 --> A["Animation on one object"]
```
A transition governs how the whole slide changes; an animation governs how one object on a single slide moves — mixing the two terms up is a very common exam trap.

### Common exam traps & quick MCQ facts
- **F5** = start from the first slide; **Shift+F5** = from the current slide; **Esc** = end.
- **Transition** = between slides; **Animation** = on an object.
- Pictures (JPG, GIF), audio (WAV) and video can all be inserted.
- Default view = **Normal**; Slide Sorter = rearrange slides.
- **Dragging** = press and hold left button while moving.
- Speaker notes go in the **Notes pane**.
- New slide: **Ctrl+M**; duplicate slide: **Ctrl+D**.
- Extension: **.pptx**; slide-show-only: **.ppsx**.
- Handout master prints **6 slides per page** (as listed by GfG).
- Slide thumbnail pane = left side.

### How to answer the previous questions
- **"Which file format can be added to a PowerPoint show?"** -> picture/audio/video files (JPG, GIF, WAV...); choose the option that is a media format.
- **"Which shortcut key views slide show?"** -> F5 (Shift+F5 from the current slide).
- **"Term for pressing and holding the left mouse key and moving?"** -> Dragging.

*Source (GfG): Introduction to Microsoft PowerPoint (What is PPT), Top PowerPoint Shortcut Keys List, Layout and Views in Presentation Tool — https://www.geeksforgeeks.org/ppt-full-form-features-functions-and-uses/, https://www.geeksforgeeks.org/top-powerpoint-shortcut-keys-list/, https://www.geeksforgeeks.org/computer-science-fundamentals/layout-and-views-in-presentation-tool/. File extensions (.pptx/.ppsx) and the ribbon-tab table are common knowledge (not from GfG).*

**Previous MCQ questions:**
- **Which file format can be added to a PowerPoint show?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*
- **Which shortcut key on the keyboard can be used to view slide show?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*
- **What is term used when you press and hold the left mouse key and move the mouse round the slide?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*

## MS Access Database Objects (1, 0)

**MS Access** is Microsoft's **GUI-based (graphical) relational database management system (RDBMS)** — part of the Microsoft Office suite (first released 1992). It combines the **Access Database Engine (ACE, formerly Jet)** with a graphical interface and development tools, so a user can create, manage and query a database visually without deep SQL/programming knowledge. SQL and VBA are available for advanced work.

**Analogy:** Excel is a single notebook page; Access is a filing cabinet with many linked folders (tables) plus forms to fill in and reports to print.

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

GfG's list of seven components also includes **Relationships** (links between tables).

| Object | Purpose | Editable by end-user? |
|---|---|---|
| Table | Stores raw data | Yes |
| Query | Retrieves/filters data (also insert/update/delete) | Runs a saved command |
| Form | Friendly data entry screen (bound or unbound) | Yes (enters data) |
| Report | Formatted summary for viewing/printing | No (read-only) |
| Macro | Automates repeated actions | Records/edits steps |
| Module | Custom VBA code | Yes (code) |

- Note: **"Worksheet" is not an Access object at all** — a worksheet belongs to *Excel*. This exact mix-up (which item is *not* a genuine Access object) is a frequently asked exam question. Other non-Access words used as distractors: Workbook, Slide, Document, Template (as an object), Formula.
- Access can **import/export/link data** from Excel, MySQL, SQL Server, Oracle, HTML, XML, DB2, dBase, FoxPro, Outlook and more.

### Tables, records, fields, keys
- **Field** = a column (one attribute, e.g., StudentName). **Record** = a row (one full entry).
- **Primary key** = a field (or fields) that uniquely identifies every record (e.g., StudentID); it cannot be duplicate or empty. A table has only one primary key. A common type is **AutoNumber**.
- **Foreign key** = a field in one table that matches the primary key of another table, creating a relationship.
- **Common data types:** Short Text, Long Text (Memo), Number, Date/Time, Currency, AutoNumber, Yes/No, OLE Object, Hyperlink, Attachment.

### Relationships
Four kinds: **One-to-One, One-to-Many, Many-to-One, Many-to-Many** (many-to-many is built with a junction table). Example: one Department has many Students (one-to-many).

### Views of an object
- **Datasheet view** — rows/columns grid.
- **Design view** — define fields, data types, properties.
- **Form view / Layout view** — for forms.
- **Print Preview / Report view** — for reports.
- **SQL view** — see the SQL statement of a query.

### Query types (preview)
Select (retrieve), Parameter, Crosstab, Action queries (Make-Table, Append, Update, Delete).

### MS Access vs MS Excel

| Aspect | MS Access | MS Excel |
|---|---|---|
| Type | RDBMS (database) | Spreadsheet |
| Data volume | Large | Small to medium |
| Structure | Tables, forms, queries, reports | Worksheets in a workbook |
| Data model | Relational (many linked tables) | Flat, non-relational |
| Locking | Individual **record** locking | Locks the entire file for others |
| File extension | .mdb (older) / **.accdb** (2007+) | .xls / .xlsx |
| Learning | Needs DBMS knowledge | Easy |
| Best for | Long-term, larger solutions | Calculations, quick analysis, charts |

### Features
- Primary-key definition; relationships between tables.
- Tables, queries, forms and reports connected via macros.
- Templates; multi-valued fields; custom reports with several preview options.
- "Tell Me What to Do" search box for commands.
- SQL support.

### Advantages
- Easy to install and use; graphical, user-friendly.
- Rapid development of small databases.
- Good import/export of data.
- Customisable; macros automate routine tasks.

### Limitations
- Limited number of simultaneous users.
- Suited to small-scale operations; performance drops with very large single-file databases.
- Mainly Windows-based (cross-platform issues).
- Needs the Office suite; lower security than enterprise DBMS such as Oracle/SQL Server.

### Uses
School/student records, small business inventory, front-end for larger back-end databases, repetitive-task automation with macros.

```mermaid
flowchart TD
    T["Table - raw data"] --> Q["Query - retrieves and filters"]
    Q --> F["Form - data entry screen"]
    Q --> R["Report - formatted summary"]
    M["Macro and Module"] --> T
```
Tables hold the data; queries pull out exactly what is needed; forms and reports are two different ways of presenting that same data — one for editing, one for reading.

### Common exam traps & quick MCQ facts
- Access objects: **Table, Query, Form, Report, Macro, Module** (+ Relationships).
- **Worksheet is NOT an Access object.**
- Access calls a row a **record** and a column a **field**.
- **Report** = read-only/print; **Form** = data entry.
- **Module** = VBA code; **Macro** = no-code automation.
- Access = **RDBMS**; Excel = spreadsheet.
- Extensions: **.accdb** (new), **.mdb** (old).
- Engine: **ACE / Jet**.
- Access locks **records**, Excel locks the whole file.
- A primary key must be **unique and not null**.
- Developed by **Microsoft**, released in **1992**.

### How to answer the previous questions
- **"Which is not a type of Microsoft Access database object?"** -> pick the option that is not Table/Query/Form/Report/Macro/Module — typically **Worksheet** (or Workbook/Slide).
- Related written pattern: "What is MS Access? Name its objects" -> definition + the six/seven objects above.

*Source (GfG): MS Access – A GUI Database, Difference between Microsoft Excel and Microsoft Access, Database Objects in DBMS — https://www.geeksforgeeks.org/dbms/ms-access-a-gui-database/, https://www.geeksforgeeks.org/excel/difference-between-microsoft-excel-and-microsoft-access/, https://www.geeksforgeeks.org/dbms/database-objects-in-dbms/ (the last page was seen only in search results, not fully fetched). Primary/foreign key notes, data types, views, query types and .accdb extension are common knowledge (not from GfG).*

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
