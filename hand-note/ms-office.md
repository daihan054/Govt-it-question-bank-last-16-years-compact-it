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

| Part | What it is |
|---|---|
| **Ribbon** | the tabbed toolbar (Home, Insert, Formulas, Data…), each tab holding **groups** of commands |
| **Formula Bar** | shows the **actual content** of the selected cell — the formula, not the displayed result |
| **Name Box** | shows the **address** of the selected cell, and lets you jump to one |
| **Worksheet grid** | the **columns (letters) × rows (numbers)** of cells |
| **Sheet tabs** | the worksheets inside one **workbook** |
| **Status Bar** | shows a quick **Sum, Average and Count** of the selected cells |

**The vocabulary that gets asked:** a **workbook** is the **file**; a **worksheet** is one
**sheet** inside it; a **cell** is one box, addressed as **column-letter + row-number
(A1)**; a **range** is a block, written **A1:C10**.

**The modern limits** (Excel 2007 onward, `.xlsx`): **1,048,576 rows × 16,384 columns
(A to XFD)**. The older `.xls` format held only **65,536 rows × 256 columns**, which is why
the two numbers are both examined.

**The Formula Bar distinction is the practical point:** click a cell showing `150` and the
Formula Bar may reveal `=SUM(A1:A10)` — the **cell displays the result while the bar shows
what produced it**, which is how you inspect and correct a sheet you did not write.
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

| Part | Purpose |
|---|---|
| **Title Bar** | the document name and the window controls |
| **Quick Access Toolbar** | a small customisable strip — Save, Undo, Redo |
| **Ribbon tabs** | **Home, Insert, Design, Layout, References, Mailings, Review, View** |
| **Workspace** | the editing area — the page itself |
| **Ruler** | margins, indents and tab stops |
| **Header / Footer** | content that **repeats on every page** — page numbers, titles |
| **Status Bar** | page number, word count, language, view buttons |

**Why header/footer matter in the exam: they are typed once and appear on every page**,
which is also where **automatic page numbers** live — typing a number by hand on each page
is the wrong answer.

**Views worth naming:** **Print Layout** (how it will print — the default), **Web Layout**,
**Read Mode**, **Outline** (structure by heading level) and **Draft**.

**Formatting is examined in three levels:** **character** (font, size, bold, colour),
**paragraph** (alignment, line spacing, indents, bullets) and **page** (margins,
orientation, size, columns). A **section break** is what allows different page settings —
say a landscape page — **within one document**, which a plain page break cannot do.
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

```
   =SUM(A1:A10)
   ^  ^   ^
   |  |   +--- ARGUMENT (a range, a value, or another function)
   |  +------- FUNCTION NAME
   +---------- every formula MUST start with =
```

| Function | Does | Example |
|---|---|---|
| **SUM** | adds | `=SUM(A1:A10)` |
| **AVERAGE** | mean | `=AVERAGE(B2:B20)` |
| **COUNT / COUNTA** | counts **numbers** / counts **non-empty** cells | `=COUNTA(A:A)` |
| **MAX / MIN** | largest / smallest | `=MAX(C1:C50)` |
| **IF** | a condition | `=IF(A1>=40,"Pass","Fail")` |
| **SUMIF / COUNTIF** | conditional totals | `=SUMIF(A:A,"Dhaka",B:B)` |
| **VLOOKUP** | finds a value in the **first column** and returns one from another | `=VLOOKUP(A2,Sheet2!A:D,3,FALSE)` |
| **CONCATENATE / &** | joins text | `=A1&" "&B1` |
| **LEN, LEFT, RIGHT, MID, TRIM** | text handling | `=LEFT(A1,3)` |
| **TODAY / NOW** | current date / date-time | `=TODAY()` |

**The VLOOKUP detail that is always tested is the last argument: `FALSE` (or 0) means an
EXACT match, `TRUE` means approximate** — and approximate silently returns wrong answers on
unsorted data, which is why `FALSE` is almost always correct. Note too that **VLOOKUP can
only look to the right**, since it searches the first column of the range.

**Common errors and what they mean:** **`#DIV/0!`** divide by zero · **`#N/A`** lookup
found nothing · **`#VALUE!`** wrong data type · **`#REF!`** the referenced cell was
**deleted** · **`#NAME?`** a misspelled function name · **`#####`** merely a column too
narrow.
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

| | **Transition** | **Animation** |
|---|---|---|
| Applies to | **a whole slide** — the move **from one slide to the next** | **an object on a slide** — text, image, chart |
| How many per slide | **one** | **many**, in a chosen order |
| Examples | Fade, Push, Wipe, Morph | Appear, Fly In, Zoom, Emphasis, Exit |

**That distinction is the single most asked PowerPoint question: a transition is between
slides, an animation is within a slide.**

**Animation categories:** **Entrance** (how it arrives), **Emphasis** (how it draws
attention while present), **Exit** (how it leaves) and **Motion Path** (how it moves). Each
can start **On Click**, **With Previous** or **After Previous**.

| View | Use |
|---|---|
| **Normal** | editing one slide |
| **Slide Sorter** | reordering, and applying transitions in bulk |
| **Notes Page** | speaker notes |
| **Reading / Slide Show** | presenting — **F5** from the start, **Shift+F5** from the current slide |
| **Presenter View** | notes and the next slide on **your** screen only |

Keys during a show: **N / Space / →** next, **P / ←** previous, **B** black screen, **W**
white screen, **Esc** end.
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

| Object | Purpose |
|---|---|
| **Table** | **stores the actual data** — the only object that does; rows are **records**, columns are **fields** |
| **Query** | **retrieves, filters, sorts, joins and calculates** — it stores **no data of its own** |
| **Form** | a friendly **data-entry and viewing screen** for one record at a time |
| **Report** | **formatted output for printing**, with grouping and totals |
| **Macro** | automates a task without code |
| **Module** | **VBA code** for anything a macro cannot do |

**The point examiners press on: only Tables hold data.** A query, form or report is a
**view onto** table data — delete a query and no data is lost; delete the table and
everything depending on it breaks.

**Form vs Report** is the other pair: a **form is for input, on screen, usually one record**;
a **report is for output, on paper, usually many records with subtotals**. Reports are
**read-only**.

**Field data types:** Short Text, Long Text, **Number**, **Date/Time**, **Currency**,
**AutoNumber** (generates a unique id — the usual primary key), Yes/No, Attachment, Hyperlink.

**Relationships** are defined between tables with a **primary key** on the “one” side and a
**foreign key** on the “many” side, and **referential integrity** stops you creating an
order for a customer who does not exist. Access is a **desktop RDBMS** — fine for small
multi-user work, but for serious concurrency you move to SQL Server or MySQL.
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

This bank already asks about the formula bar and basic formulas. How a formula's cell references behave when the formula is *copied* to other cells is one of the most commonly tested Excel ideas, so it is a very natural next question.

### What is a cell reference?

- A **cell** is the box where one row and one column meet. Its **address** is the column letter followed by the row number, e.g. `A2` = column A, row 2.
- A **cell reference** is that address used inside a formula so Excel knows which data to use. Example: `=A2*B2`.
- A **range** is a block of cells, written `A1:B5` (top-left : bottom-right).
- A reference to another sheet uses `!`, e.g. `=Sheet2!A1`.

**Real-life analogy:** a relative reference is like saying "the house next door"; an absolute reference is like giving a full street address. "Next door" changes depending on where you stand; the street address never changes.

### The three kinds of reference

| Type | Example | Column locked? | Row locked? | When copied |
|---|---|---|---|---|
| Relative | `A1` | No | No | Both column and row shift |
| Absolute | `$A$1` | Yes | Yes | Nothing changes |
| Mixed (column locked) | `$A1` | Yes | No | Only the row shifts |
| Mixed (row locked) | `A$1` | No | Yes | Only the column shifts |

```
Relative reference  : A1   - CHANGES when the formula is copied, keeping the
                             same relative position (this is the DEFAULT)
Absolute reference  : $A$1 - the dollar signs LOCK both column and row
Mixed reference     : $A1 or A$1 - only one part is locked
```

- The **$ sign** is just a "freeze" switch placed in front of the part of the address that must not move.
- Relative references have **no** dollar sign. Everything is relative unless you add `$`.

### How copying works (the rule)

When you copy a formula, Excel does **not** copy the text. It remembers the *distance* (how many rows/columns away) of each referenced cell and rebuilds the formula at the new place.

1. Excel notes: "the cell I refer to is 2 columns left and 0 rows up".
2. You paste the formula into a new cell.
3. Excel counts the same distance from the **new** cell for every relative part.
4. Any part with `$` is **not** recalculated; it stays as typed.

```
   RELATIVE   A1    copying the formula CHANGES both parts
   ABSOLUTE  $A$1   copying it changes NEITHER   ($ locks what follows it)
   MIXED     A$1    column moves, ROW is locked
   MIXED     $A1    COLUMN is locked, row moves

   =C2/A2  copied DOWN one row   -> =C3/A3   (row numbers advance)
   =C2/A2  copied RIGHT one col  -> =D2/B2   (column letters advance)
```

| Reference | Copying down | Copying right |
|---|---|---|
| **A1** (relative) | **changes** to A2 | **changes** to B1 |
| **$A$1** (absolute) | stays `$A$1` | stays `$A$1` |
| **A$1** (mixed) | stays row 1 | **changes** to B$1 |
| **$A1** (mixed) | **changes** to $A2 | stays column A |

**The rule in one line: the `$` locks whatever comes immediately after it.**
**F4** cycles a reference through all four forms while editing.

**Why absolute references exist — the classic worked case:** to multiply a whole column by
**one** VAT rate in cell `B1`, write `=A2*$B$1`. Copied down it becomes `=A3*$B$1`,
`=A4*$B$1` — the rate stays put. Written as `=A2*B1` it would drift to `B2`, `B3` and
return zeros. That drift is the commonest spreadsheet error there is.

A reference to another sheet is written **`Sheet2!A1`**, and to another workbook
**`[Book2.xlsx]Sheet1!A1`**.

### Worked example 1 - Relative (default)

```
E2 contains  =C2/A2
Copy E2 to E3 -> =C3/A3
Copy E2 to E4 -> =C4/A4
```
Every row gets its own matching numbers. This is what we want when each row has its own data.

### Worked example 2 - Absolute (fixed tax rate)

```
A: Price     B: Price with tax            D1 = 0.15 (tax rate)
A2 = 200     B2 = A2*(1+$D$1)
A3 = 350     B3 = A3*(1+$D$1)   <- copied down from B2
```
- `A2` became `A3` (relative part moved).
- `$D$1` stayed `$D$1` (absolute part locked).
- Result: B2 = 200 x 1.15 = **230**, B3 = 350 x 1.15 = **402.5**.
- **Without** the `$` signs, B3 would become `=A3*(1+D2)` and D2 is empty, so the answer would be wrong (just 350). This is the most common real-world Excel mistake.

### Worked example 3 - Mixed (multiplication table)

Build a table with numbers 1-3 down column A and 1-3 across row 1:

```
        A    B    C    D
  1          1    2    3
  2    1
  3    2
  4    3
```
Type in B2: `=$A2*B$1` then copy to the whole block.
- `$A2`: column A is locked (always read the row-header), row moves.
- `B$1`: row 1 is locked (always read the top header), column moves.
- B2 = 1x1 = 1, C2 = `=$A2*C$1` = 1x2 = 2, B3 = `=$A3*B$1` = 2x1 = 2, D4 = `=$A4*D$1` = 3x3 = 9.

One formula fills the whole table. Using only relative or only absolute references could not do this.

### Worked example 4 - Mixed from the GfG source

```
Without lock : =B2+A2  copied down -> =B3+A3   (A2 moves to A3)
Row locked   : =B2+A$2 copied down -> =B3+A$2  (A2 stays fixed)
```

### The F4 key (very exam friendly)

Edit a formula (press **F2** or double-click), put the cursor on a reference, then press **F4** repeatedly:

| Press | Result | Meaning |
|---|---|---|
| Start | `B2` | Relative |
| 1st F4 | `$B$2` | Absolute |
| 2nd F4 | `B$2` | Row locked |
| 3rd F4 | `$B2` | Column locked |
| 4th F4 | `B2` | Back to relative |

(On many laptops you may need Fn+F4.) *(Laptop note not from GfG.)*

### Whole column / whole row references

- `=SUM(B:B)` adds the entire column B; new numbers you add later are included automatically.
- `=SUM(2:2)` adds the whole row 2.
- Excel has **1,048,576 rows**, so "sum from row 6 downward" can be `=SUM(B6:B1048576)`.
- Cross-sheet: `=Sheet2!A1`.

### Relative vs Absolute vs Mixed - comparison

| Point | Relative | Absolute | Mixed |
|---|---|---|---|
| Symbol | none | `$` before column and row | `$` before column OR row |
| Changes on copy | Yes, both | No | One of them |
| Typical use | Row-by-row calculation | Constants: tax rate, total, exchange rate | Two-way tables (multiplication table, price grids) |
| Default? | Yes | No | No |

### Advantages and applications

- Copy one formula to thousands of rows (fast, fewer mistakes).
- Absolute references keep constants safe (tax, discount, rate, total for percentage = `=B2/$B$10`).
- Mixed references build cross-tables.
- Date calculation example from GfG: `=Order Date + Days to Deliver` (relative, one answer per product).

### Common exam traps & quick MCQ facts

- The **default** reference type is **relative**.
- A dollar sign **before the column letter** locks the column; before the **row number** locks the row.
- `$A$1` = absolute, `A$1` = mixed (row locked), `$A1` = mixed (column locked).
- **F4** cycles: `B2` -> `$B$2` -> `B$2` -> `$B2` -> `B2`.
- If a copied formula gives wrong/zero results because it points to an empty cell, the reference should have been **absolute**.
- Copying `=C2/A2` from E2 to E3 gives `=C3/A3`.
- Copying `=C2/$A$2` to row 3 gives `=C3/$A$2`.
- `Sheet2!A1` refers to a cell on another sheet.
- Cut-and-paste (move) does **not** change references; **copy**-and-paste does (for relative ones). *(not from GfG)*
- `A:A` = whole column, `1:1` = whole row.
- Excel's last row is 1,048,576.

### How to answer the likely questions

- **"What is a relative/absolute/mixed reference?"** - Definition + symbol + one example each (use the table above).
- **"What does `$A$1` mean?"** - Absolute reference: column and row both locked; it does not change when copied.
- **"What happens when `=A1+B1` in C1 is copied to C2?"** - It becomes `=A2+B2`.
- **"Which key toggles between reference types?"** - **F4**.
- **"Write a formula that multiplies each price by a fixed tax rate in D1."** - `=A2*$D$1`, copy down.
- **"How can you sum a whole column?"** - `=SUM(B:B)`.

*Source (GfG): Excel Relative and Absolute Cell References, Relative, Absolute and Mixed Cell Reference in Excel, Mixed Cell References in MS Excel — https://www.geeksforgeeks.org/excel/relative-and-absolute-cell-references-in-ms-excel/, https://www.geeksforgeeks.org/excel/cell-references-in-excel/, https://www.geeksforgeeks.org/excel/mixed-cell-references-in-ms-excel/. The multiplication-table example, F2/Fn note and copy-vs-move note are common knowledge (not from GfG).*

## Excel Pivot Tables & Data Analysis (0, 0)

Once basic formulas and functions are covered, summarising large datasets is the natural next Excel skill that exams test, which makes Pivot Tables a plausible next question.

### What is a Pivot Table?

A **Pivot Table** is an Excel tool that **summarises, groups, filters and analyses** a large dataset using simple **drag-and-drop**, without writing formulas.

**Analogy:** you have 500 shop receipts on the floor. A pivot table is like sorting them into neat piles by salesperson and writing the total on each pile, in a few seconds.

### Step-by-step: creating a Pivot Table

1. **Prepare data:** put it in a table (rows and columns), give every column a **header**, remove blank rows and blank columns.
2. **Select** any cell in the data (or highlight the range).
3. **Insert tab -> PivotTable.** A dialog opens.
4. Check the **range** and choose where to put it: **New Worksheet** (recommended) or Existing Worksheet.
5. The **PivotTable Field List** pane appears. **Drag** field names into four areas.
6. **Format / customise:** Design tab styles, sort and filter arrows, grouping, **Slicers**.
7. **Refresh** whenever source data changes (**PivotTable Analyze -> Refresh**).

Keyboard shortcut for the insert dialog on Windows: **Alt + N + V**. **Ctrl + A** inside a pivot selects the whole pivot table.

### The four areas

| Area | What it does | Example |
|---|---|---|
| **Rows** | Each unique item becomes a row | Salesperson |
| **Columns** | Each unique item becomes a column | Month |
| **Values** | Numbers to calculate: Sum, Count, Average, Max, Min | Sum of Amount |
| **Filters** | Narrow the whole report | Region = Dhaka |

```
Insert tab -> PivotTable -> choose range -> drag fields into
   Rows / Columns / Values / Filters
```

| Pivot area | What you drag there | Result |
|---|---|---|
| **Rows** | a field to group **down** the side | one row per category |
| **Columns** | a field to group **across** the top | one column per category |
| **Values** | the field to **aggregate** | **Sum, Count, Average, Max, Min** |
| **Filters** | a field to restrict the whole table | shows one slice at a time |

**A pivot table summarises hundreds or thousands of rows into a compact cross-tabulation
without writing a single formula** — and rearranging it is just dragging a field from one
area to another, which is what “pivoting” means.

**The worked example to have ready:** a sales sheet with Date, Region, Product and Amount.
Put **Region in Rows**, **Product in Columns** and **Sum of Amount in Values**, and you
instantly get sales per product per region — a task that would otherwise need a grid of
SUMIFS formulas.

**The point that is always examined: a pivot table does not update automatically when the
source data changes — you must Refresh.** If rows are added below the range, the source
must be re-specified, which is why the data is best stored as an **Excel Table** (Ctrl+T)
so the range grows by itself.

Related tools: **Slicers** give clickable visual filters, a **Pivot Chart** plots the pivot
table, and the source data must be a **clean rectangular block with unique column headings
and no blank rows** — the usual reason a pivot table refuses to build.

### Worked example 1 - total per salesperson

Raw data (shortened):

| Salesperson | Region | Product | Amount |
|---|---|---|---|
| Rafiq | Dhaka | Pen | 100 |
| Karim | Dhaka | Book | 300 |
| Rafiq | Khulna | Book | 200 |
| Karim | Dhaka | Pen | 50 |

Setup: **Rows = Salesperson**, **Values = Sum of Amount**.

| Row Labels | Sum of Amount |
|---|---|
| Karim | 350 |
| Rafiq | 300 |
| **Grand Total** | **650** |

No SUMIF needed for each person.

### Worked example 2 - two-way table

Setup: Rows = Salesperson, **Columns = Region**, Values = Sum of Amount.

| | Dhaka | Khulna | Grand Total |
|---|---|---|---|
| Karim | 350 | | 350 |
| Rafiq | 100 | 200 | 300 |
| **Grand Total** | 450 | 200 | 650 |

### Worked example 3 - change the calculation

Right-click a value -> **Value Field Settings** -> choose **Count**, **Average**, etc. With **Average of Amount**, Karim = (300+50)/2 = **175**, Rafiq = (100+200)/2 = **150**.

### Useful features

- **Sort and filter** using drop-down arrows on the row/column labels.
- **Grouping:** group dates into months/quarters/years, or numbers into ranges. *(grouping dates is listed by GfG as "group data by dates or number ranges")*
- **Slicer** (Insert -> Slicer): clickable buttons that filter the pivot.
- **Pivot Chart:** a chart made from the pivot; it updates with the pivot.
- **Refresh:** a pivot does **not** auto-update when the source cells change; use **Refresh**. *(not from GfG for the "does not auto-update" detail beyond Step 6)*
- Pivot styles: Design -> PivotTable Styles.

### Pivot Table vs ordinary formulas / filter

| Point | Pivot Table | Formulas (SUMIF etc.) | AutoFilter |
|---|---|---|---|
| Needs formulas? | No | Yes | No |
| Summarises many groups at once | Yes | One formula per group | No (just hides rows) |
| Rearrange layout | Drag fields | Rewrite formulas | No |
| Best for | Reports | Single custom calculations | Looking at a subset |

### Advantages / disadvantages

- Advantages: very fast summaries, no formulas, flexible re-arranging, works on big data, interactive.
- Disadvantages: needs clean tabular data with headers; must be refreshed after source changes; cannot be built on data with merged/blank header cells. *(last point not from GfG)*

### Common exam traps & quick MCQ facts

- Pivot tables are created from the **Insert** tab.
- The four field areas: **Rows, Columns, Values, Filters**.
- Default calculation for numbers is **Sum**; for text it is **Count**. *(not from GfG)*
- Source data must have **headers** and no blank columns.
- Update after data change: **PivotTable Analyze -> Refresh**.
- A **Slicer** is a visual filter.
- **Pivot Chart** = chart version of a pivot.
- Pivot table summarises data **without formulas**.
- Windows shortcut for the dialog: **Alt + N + V**.
- Best placement choice: **New Worksheet**.

### How to answer the likely questions

- **"What is a Pivot Table? Why use it?"** - Definition + drag-and-drop + four areas + example.
- **"How do you create one?"** - Give the 7 steps above.
- **"Which tab has PivotTable?"** - Insert.
- **"What are Rows, Columns, Values, Filters?"** - Use the table.
- **"How do you update it?"** - Refresh.

*Source (GfG): How to Create a Pivot Table in Excel: A Step-by-Step Guide — https://www.geeksforgeeks.org/excel/pivot-tables-in-excel/. Worked data examples, default Sum/Count behaviour and comparison table are common knowledge (not from GfG).*

## Excel Charts & Data Visualization (0, 0)

Since this bank's Excel questions already cover formulas and the interface, turning that data into a visual chart is a natural practical skill to be tested.

### What is a chart?

A **chart** is a **visual representation of data**. It turns rows of numbers into a picture so patterns, trends and comparisons are easy to see.

**Analogy:** a table of marks is like a list of names; a column chart is like asking the class to stand in a line sorted by height - you see who is tallest at once.

### Main chart types

| Chart | Shape | Best for | Example |
|---|---|---|---|
| **Column** | Vertical bars | Comparing categories | Sales of 5 products |
| **Bar** | Horizontal bars | Comparing categories (long names) | Country population |
| **Line** | Points joined by a line | Trend over time | Monthly rainfall |
| **Pie** | Circle cut into slices | Share of one whole (sums to 100%) | Budget split |
| **Area** | Line chart with filled area | Trend + total size | Cumulative sales |
| **Surface** | 3-D landscape | Large data with many variables | Best combinations of two factors |
| **Combo** | Two chart types mixed | Different kinds of data together | Columns (sales) + line (profit %) |
| **Scatter, Bubble, Radar, Stock** | Other types | Relationships, 3 variables, multi-criteria, share prices | (GfG lists bubble, stock, radar, PivotChart as other types) |

```
Column Chart : vertical bars, compares values across categories
Bar Chart    : same idea, but horizontal bars
Line Chart   : shows a trend over time
Pie Chart    : shows each part's share of one whole
Area Chart   : line chart with the area under the line filled
Combo Chart  : mixes two chart types in one chart
```

### Creating a chart - step by step

1. **Select** the data (include the headers/labels).
2. Go to the **Insert** tab.
3. In the **Charts** group, click the chart type you want.
4. Excel builds the chart automatically from the selected data.
5. Use **Chart Design** and **Format** tabs (appear when the chart is selected) to change style, colours, add title, axis titles, data labels and legend. *(tab names not from GfG)*

| Chart | Best for | Note |
|---|---|---|
| **Column / Bar** | **comparing values across categories** | column = vertical, bar = horizontal |
| **Line** | a **trend over time** | the standard for time series |
| **Pie** | **parts of a single whole** | only for **one** data series, and only a few slices |
| **Scatter (XY)** | **relationship between two numeric variables** | the correct choice for correlation |
| **Area** | cumulative totals over time | |
| **Combo** | two series of very different scale | uses a **secondary axis** |

**The choice questions usually turn on two rules.** A **pie chart shows composition of one
whole and must total 100%** — using it to compare separate quantities, or with a dozen
slices, is the standard wrong answer. And **a line chart implies continuity**, so it belongs
to time or ordered data, not to unrelated categories.

**Chart parts worth naming:** **chart area**, **plot area**, **data series**, **data
points**, **category (X) axis**, **value (Y) axis**, **legend**, **data labels**,
**gridlines** and **title**.

**F11** creates a chart on a new sheet from the selected range; **Alt+F1** embeds one in
the current sheet. A chart stays **linked to its source range**, so editing the numbers
**updates the chart immediately** — unlike a pivot table, which needs a refresh.

### Parts of a chart

| Part | Meaning |
|---|---|
| Chart title | Name of the chart |
| X-axis (category axis) | Horizontal axis - categories/time |
| Y-axis (value axis) | Vertical axis - numbers |
| Legend | Key explaining colours/series |
| Data series | One set of related values (one column of numbers) |
| Data labels | Numbers shown on bars/slices |
| Gridlines | Light lines helping read values |

*(Parts table is common knowledge, not from GfG.)*

### Worked example 1 - which chart?

| Need | Choose |
|---|---|
| Compare marks of 6 students | Column chart |
| Show temperature through 12 months | Line chart |
| Show that Rent is 40%, Food 30%, Others 30% of income | Pie chart |
| Show total sales over time with volume emphasised | Area chart |

### Worked example 2 - pie chart arithmetic

Sales: A = 50, B = 30, C = 20 (total 100).
- Slice sizes: A = 50%, B = 30%, C = 20%.
- Angles: A = 0.5 x 360 = **180 degrees**, B = 108 degrees, C = 72 degrees (sum 360).
Pie charts work only with **one data series** of non-negative values. *(angles and single-series rule not from GfG)*

### Worked example 3 - building a quick column chart

Data: A1:B4 with `Month / Sales`, Jan 120, Feb 150, Mar 90.
Select A1:B4 -> Insert -> Column chart. Result: three vertical bars - Feb tallest.

### Interactive charts

An **interactive chart** is linked to controls such as **drop-down lists, slicers or a pivot table**, so the chart updates when the user chooses something. A normal chart is "static" and stays fixed. A **PivotChart** is the chart form of a pivot table and updates along with it.

### Advantages / disadvantages

- Advantages: easier to understand than numbers, shows trends, good for presentations and reports.
- Disadvantages: too many categories make a pie chart unreadable; wrong chart type misleads; 3-D effects can distort values. *(not from GfG)*

### Common exam traps & quick MCQ facts

- Charts are inserted from the **Insert** tab -> **Charts** group.
- **Pie chart** = parts of a whole; one series only.
- **Line chart** = trend over time.
- **Column** = vertical bars; **Bar** = horizontal bars (a common trick).
- **Area chart** = filled line chart.
- **Surface chart** = 3-D chart.
- **Combo chart** = two chart types together.
- Select the data **with headers** before inserting.
- Shortcut: select data and press **F11** creates a chart on a new sheet; **Alt + F1** creates an embedded chart. *(not from GfG)*
- **PivotChart** is built from a pivot table.

### How to answer the likely questions

- **"Name the types of chart in Excel."** - List column, bar, line, pie, area, surface (plus combo, scatter, bubble, radar, stock).
- **"Which chart is best for showing percentages?"** - Pie.
- **"Which shows change over time?"** - Line.
- **"How do you create a chart?"** - Select data -> Insert -> Charts group -> pick type.
- **"Difference between column and bar chart?"** - Vertical vs horizontal bars.

*Source (GfG): Excel Charts, Types of Charts in Excel — https://www.geeksforgeeks.org/excel/charts-in-excel/, https://www.geeksforgeeks.org/excel/types-of-charts-in-excel/ (the second page and the "how to create charts" search results were read; the pie-angle example, chart-parts table, F11/Alt+F1 are common knowledge (not from GfG)).*

## MS Word Mail Merge (0, 0)

Given this bank's questions on Word's basic features (AutoCorrect, footers, closing the app), Mail Merge - one of Word's most exam-relevant productivity features - is a very plausible next question.

### What is Mail Merge?

**Mail Merge** is a Word feature that creates **many personalised documents** (letters, invitations, certificates, labels, envelopes, e-mails) from **one template**, by automatically inserting each person's details from a **data source**.

**Analogy:** a printed wedding card with blank spaces for the guest's name. Mail merge fills the blank for each guest automatically.

```
Without Mail Merge : write and edit 100 letters by hand, one at a time
With Mail Merge    : write ONE template + ONE recipient list ->
                     100 personalised letters generated automatically
```

### The two files / parts

| Part | Also called | Contents |
|---|---|---|
| **Main document** | Master document / template | The fixed text of the letter plus **merge fields** |
| **Data source** | Recipient list | Table of names, addresses etc.; each **row = one record**, each **column = one field** |
| **Merge field** | Placeholder | Shown like «FirstName»; replaced by data for each record |

The data source can be a **Word table, Excel sheet, Access table, Outlook contacts** or a list typed inside Word. (Excel/Access/Outlook options not from GfG.)

### Step-by-step (as in GfG)

1. **Create the data source:** Mailings tab -> Start Mail Merge group -> **Select Recipients** -> **Type a New List**. In the *New Address List* dialog fill in fields; click **New Entry** for each new record; click OK and save.
2. **Master document:** open a blank document -> Mailings -> **Start Mail Merge** -> **Letters**.
3. **Link the data:** Select Recipients -> **Use an Existing List** (choose your file).
4. **Type the letter** and insert fields: **Write & Insert Fields** group -> **Insert Merge Field** -> choose FirstName, then a space, LastName, press Enter, Address, etc.
5. **Preview:** **Preview Results** group -> Preview Results to see real data in place of fields.
6. **Finish:** **Finish group** -> **Finish & Merge** -> **Edit Individual Documents** -> in "Merge to New Document" choose **All** -> OK.
7. Word makes a new document with **one page per person**. **Save** it.

| Ingredient | What it is |
|---|---|
| **Main document** | the **template** — the letter, label or envelope, written **once** |
| **Data source** | the **recipient list** — a Word table, **Excel sheet**, Access table or Outlook contacts |
| **Merge fields** | placeholders such as **«Name», «Address»** inserted into the template |
| **Merged output** | **one personalised copy per record** |

**Mail merge produces many personalised documents from one template plus one list** — the
standard use being a circular letter to hundreds of customers where only the name and
address differ.

**The six steps** (Mailings tab → Start Mail Merge):
**1.** choose the document type → **2.** select the starting document → **3.** select
recipients → **4.** write the letter and **insert merge fields** → **5.** **preview**
the results → **6.** **finish and merge** — to print, to email, or to a new document.

**The practical detail examiners like:** the first row of an Excel data source must be the
**field names (column headings)**, because those become the merge fields. Rules such as
**If…Then…Else** can vary the text per record, and **Filter / Sort recipients** restricts
the merge to a subset — so you can write to customers in one city only.

Besides letters, the same mechanism produces **mailing labels, envelopes, certificates and
bulk email**.

### Mailings tab groups

| Group | Main commands |
|---|---|
| Create | Envelopes, Labels |
| Start Mail Merge | Start Mail Merge, Select Recipients, Edit Recipient List |
| Write & Insert Fields | Highlight Merge Fields, Address Block, Greeting Line, Insert Merge Field, Rules |
| Preview Results | Preview Results, Find Recipient, Check for Errors |
| Finish | Finish & Merge |

(Group list from general knowledge, not GfG.)

### Document types you can start

Letters, E-mail Messages, Envelopes, Labels, Directory (a catalogue-style list), and Normal Word Document. Choose from **Start Mail Merge**.

### Worked example - invitation letters

Data (Excel): `Name, Address` - Nila / Dhaka; Rahim / Sylhet; Tania / Bogura.
Template: "Dear «Name», You are invited to our seminar. Venue: «Address» campus."
Result: **3 letters** (3 records = 3 pages): "Dear Nila ... Dhaka", "Dear Rahim ... Sylhet", "Dear Tania ... Bogura".
If the list has **n** records, the result has **n** letters.

### Related: Finish & Merge options

| Option | Result |
|---|---|
| Edit Individual Documents | Creates one new document with all letters; editable |
| Print Documents | Sends letters straight to the printer |
| Send Email Messages | Sends each as an e-mail (needs Outlook) |

### Advantages / disadvantages

- Advantages: saves a lot of time, personalised, fewer typing errors, one change in template changes all letters.
- Disadvantages: data source must be clean and have proper headers; wrong field names give blanks; needs both files to stay linked. *(not from GfG)*

### Common exam traps & quick MCQ facts

- Mail Merge is on the **Mailings** tab.
- Two things needed: **main document** and **data source**.
- A **record** is one row (one person); a **field** is one column.
- Merge fields look like **«FieldName»**.
- Use **Preview Results** before merging.
- **Finish & Merge** completes the merge.
- Mail merge can make letters, labels, envelopes, emails and directories.
- The number of output letters = number of records chosen.
- Data source is often an **Excel sheet** or **Access table**.
- Mail merge is **not** on the Review or Insert tab.

### How to answer the likely questions

- **"What is Mail Merge? Why use it?"** - Definition + analogy + example (one template, many letters).
- **"What are the main components?"** - Main document, data source, merge fields.
- **"Steps of Mail Merge"** - List the 7 steps.
- **"Which tab?"** - Mailings.

*Source (GfG): How to use Mail Merge in MS Word — https://www.geeksforgeeks.org/ms-word/how-to-use-mail-merge-in-ms-word/. Mailings groups table, finishing options and document-type list are common knowledge (not from GfG).*

## MS Word Styles, Templates & Track Changes (0, 0)

This bank's Word questions already touch on formatting and document structure (fonts, footers). Styles, Templates and review tools are the natural professional-document skills that follow.

### Styles

A **style** is a **set of predefined formatting instructions** (font, size, colour, spacing, alignment) saved under one name, e.g. "Heading 1". You can use it again and again.

**Analogy:** a school uniform. Instead of choosing every item for each student, one name ("uniform") applies all of them.

#### Four general types of style

| Type | What it controls | Example |
|---|---|---|
| **Paragraph style** | Whole paragraph look (may include character formatting) | Heading 1, Normal, Title |
| **Character style** | Small parts of text (a word/phrase) | Emphasis, Strong |
| **Table style** | Header rows, gridlines, accent colours | Grid Table 4 |
| **List style** | Bullets, numbering, indentation | Bulleted list |

#### Applying a style

1. Select text (character style) or click in the paragraph (paragraph style).
2. **Home tab** -> **Styles** group (right side). Hover to preview, click to apply.
3. Keyboard: **Ctrl + Shift + S** opens the Apply Styles box.

#### Changing a style

Modify the style once (right-click -> Modify, or change text and "Update Heading 1 to Match Selection") and **all text using it changes automatically**.

**A style is a named set of formatting applied by reference, not by hand.** Define
**Heading 1** once — font, size, colour, spacing — and every heading using it changes the
moment you edit the style. Formatting fifty headings manually means fifty edits later.

| Benefit | Why it follows |
|---|---|
| **Consistency** | every heading is identical by construction |
| **One-click restyling** | change the style, not the document |
| **Automatic Table of Contents** | Word builds the TOC **from the heading styles** |
| **Navigation Pane** | jump between headings |
| **Accessibility** | screen readers use the heading structure |

**The TOC point is the examinable one: an automatic table of contents is only possible if
the headings use Heading 1/2/3 styles.** Text merely made big and bold is invisible to it.

**A template (`.dotx`)** is a reusable starting document carrying styles, layout and
boilerplate — letterheads, reports, invoices. Word's own default is `Normal.dotm`.

**Track Changes** records every insertion, deletion and formatting change with the
**author's name and timestamp**, shown as **markup**; a reviewer then **accepts or rejects**
each one. **Comments** are separate — notes in the margin that suggest rather than alter.
The caution worth stating: a document still carrying tracked changes **contains its full
editing history**, so it should be accepted/rejected and inspected before being sent
outside — **Document Inspector** removes hidden metadata.

#### Why use styles (5 benefits, GfG)

1. **Efficiency** - define once, apply many times.
2. **Easy modification** - edit the style, all instances update.
3. **Consistency** - clean, professional look.
4. **Table of Contents** - automatic TOC is built from Heading styles.
5. **Outline organisation** - easy to see and move sections (Navigation Pane).

### Templates

A **template** is a **ready-made document layout** (with styles, headers, footers, page settings, sometimes text) from which new documents are started.

- Template file extension: **.dotx** (macro-enabled **.dotm**; old Word 97-2003 **.dot**).
- To create: set up the document -> **File -> Save As -> Word Template (.dotx)**.
- The default blank document is based on **Normal.dotm**. *(not from GfG)*
- Examples: resume, report, letter, brochure, invoice.

| Style | Template |
|---|---|
| Set of formatting for text | Whole document design |
| Part of a document | Starting point of a document |
| Applied inside a document | Chosen when creating a new document |

### Track Changes

**Track Changes** records every edit made to a document - **insertions, deletions, formatting changes and comments** - and shows them in a colour per reviewer so the original text is not silently lost.

#### Steps (GfG)

1. **Review tab -> Tracking group -> Track Changes** (shortcut **Ctrl + Shift + E**).
2. Choose what to display: **Show Markup** drop-down.
3. Make edits; they appear coloured. Use **Next / Previous** to move between changes.
4. **Accept** or **Reject** each change (or all at once).
5. Switch tracking off, accept/reject all, and save a clean copy.
6. Optional: **Review -> Protect -> Restrict Editing** so only tracked changes are allowed (can have a password).

#### Markup views

| View | What you see |
|---|---|
| **All Markup** | Every change with markers |
| **Simple Markup** | Clean text with a red line in the margin where changes exist |
| **No Markup** | Final-looking text; changes hidden but tracking still on |
| **Original** | The document as it was before changes |

Set your name and initials under **File -> Options -> User Information** so reviewers are identified.

### Comments and Compare

- **Comments:** notes attached to text for discussion (Review -> New Comment) without changing the text.
- **Compare:** Review -> Compare shows the differences between two versions; **Combine** merges changes from several reviewers into one document. *(not from GfG)*

### Worked example - review workflow

1. Teacher writes report and saves as `report.docx`.
2. Student turns on Track Changes (Ctrl+Shift+E), deletes a sentence, adds another.
3. Word shows the deletion struck through and the new text underlined in the student's colour.
4. Teacher opens it, clicks **Accept** on good edits, **Reject** on bad ones.
5. Teacher turns off tracking and saves the final clean copy.

### Worked example - style change

A 40-page report has 25 headings in Heading 1 (Arial 14 black). You modify Heading 1 to Times New Roman 16 blue once -> all 25 headings update. Doing this by hand would take 25 edits and could miss some.

### Common exam traps & quick MCQ facts

- Track Changes is on the **Review** tab; shortcut **Ctrl + Shift + E**.
- Template extension: **.dotx**.
- Style types: paragraph, character, table, list.
- Styles are in the **Home** tab; **Ctrl + Shift + S** applies a style.
- **Heading styles** are needed for an automatic **Table of Contents**.
- Turning Track Changes off does **not** remove existing tracked changes; you must accept or reject them.
- **No Markup** hides changes but they still exist.
- **Accept** keeps the edit, **Reject** restores the original.
- A comment does not change the text.
- Styles give **consistency**; templates give a **starting layout**.

### How to answer the likely questions

- **"What is a style in Word? Types?"** - Definition + four types + benefits.
- **"What is a template? Its extension?"** - Reusable layout; .dotx.
- **"What is Track Changes? How to turn it on?"** - Records edits; Review -> Track Changes (Ctrl+Shift+E).
- **"Difference between style and template?"** - Use the table above.
- **"Which feature builds a Table of Contents automatically?"** - Heading styles.

*Source (GfG): Applying Styles in MS Word, Track Changes in MS Word, Customizing Styles in MS Word (search result), Introduction to Microsoft Word — https://www.geeksforgeeks.org/ms-word/applying-styles-in-ms-word/, https://www.geeksforgeeks.org/ms-word/track-changes-in-ms-word/, https://www.geeksforgeeks.org/ms-word/customizing-styles-in-ms-word/, https://www.geeksforgeeks.org/ms-word/introduction-to-microsoft-word/. Template extensions (.dotm/.dot), Normal.dotm, Compare/Combine details are common knowledge (not from GfG).*

## PowerPoint Animations, Transitions & Slide Master (0, 0)

This bank's PowerPoint questions already mention file formats and the F5 shortcut. The natural next step is the design tools that make a presentation look professional and consistent: Slide Master, Transitions and Animations.

### Slide Master - one change, every slide

The **Slide Master** is the top slide in a hidden "design layer" of the presentation. GfG calls it "the most powerful tool in PowerPoint for creating a consistent look". Any change made here is **automatically applied to all slides** that use it.

**Analogy:** a school's letterhead paper. Print the logo once on the paper and every letter carries it.

#### How to open it

1. **View tab -> Slide Master.**
2. At the top is the **main Slide Master** (controls the overall design).
3. Below it are many **layouts**: Title Slide, Title and Content, Two Content, etc.

#### What you can customise

| Task | How |
|---|---|
| Fonts and colours | Select the main master -> Slide Master tab -> **Colors** / **Fonts** |
| Logo or footer | Insert -> Pictures (logo) or Text Box -> place it; it appears on every slide |
| Background | Right-click -> **Format Background** -> solid, gradient or picture; **Apply to All** |
| One layout only | Click the layout -> move/resize/remove placeholders, add elements |
| Placeholders shown | Slide Master tab -> tick/untick **Title, Footers, Date** |

#### Finishing

Click **Close Master View** (Slide Master tab) to return to **Normal** view. All existing and new slides now follow the new design.

```
   SLIDE MASTER          <- set the logo, fonts, colours, background ONCE here
        |
        +--> Layout: Title Slide
        +--> Layout: Title and Content
        +--> Layout: Two Content
        +--> Layout: Blank  ...
                |
                v
        every slide using that layout inherits the change
```

**The Slide Master sits above the layouts, and the layouts above the slides** — so a change
made to the master **flows down to every slide at once**. Add a company logo there and it
appears on all hundred slides; add it slide by slide and you will miss one.

| Level | Controls |
|---|---|
| **Slide Master** | theme fonts and colours, background, logo, footer, **everything shared** |
| **Layout** | the arrangement of placeholders for one *kind* of slide |
| **Individual slide** | its own content, plus any local override |

Reach it through **View → Slide Master**, and note that you **must close Master View** to
return to editing slides — a common point of confusion.

**Transitions and animations** belong with it: a **transition is between slides (one per
slide)**, an **animation is applied to an object on a slide (many, in sequence)**. Use
**Apply To All** to give every slide the same transition, and keep **Rehearse Timings** for
self-running shows. The design advice examiners echo is the **6×6 rule** — about six bullet
points, six words each — because slides support the speaker rather than replacing them.

#### Three master types

| Master | Controls |
|---|---|
| **Slide Master** | Look of slides on screen |
| **Handout Master** | Printed handouts (e.g. 6 slides per page) |
| **Notes Master** | Printed notes pages |

### Transitions vs Animations

| Point | **Transition** | **Animation** |
|---|---|---|
| What moves | The change from **one slide to the next** | An **object** (text, picture, shape, chart) **inside** a slide |
| Ribbon tab | **Transitions** | **Animations** |
| Examples | Fade, Push, Wipe, Morph | Fly In, Appear, Spin, Fade |
| Applies to | The whole slide | One selected object |

### Transitions - steps (GfG)

1. Select a slide in the left panel.
2. **Transitions tab** -> **Transition to This Slide** group -> click an effect (preview plays).
3. Customise: **Duration** (seconds), **Effect Options** (direction), sound.
4. **Apply To All** to use it on every slide.
5. Advance: **On Mouse Click** (manual) and/or **After: 00:05** (automatic timer).
6. **Preview** to test.

### Animations - steps (GfG)

1. Click the text, picture, shape or chart.
2. **Animations tab** -> pick an effect from the gallery.
3. Change **Effect Options**, duration, **Start** (On Click, With Previous, After Previous), delay.
4. **Add Animation** to put more than one effect on the same object.
5. Open the **Animation Pane** to see order and timing of all effects.
6. **Preview** before presenting.
7. To copy an animation to another object use **Animation Painter**. *(Animation Painter is mentioned by GfG for applying across slides.)*

#### Four animation types

| Type | Meaning | Colour in many versions |
|---|---|---|
| **Entrance** | Object appears | Green |
| **Emphasis** | Highlights an object already on slide | Yellow |
| **Exit** | Object disappears | Red |
| **Motion Paths** | Object moves along a path | (lines) |

(Colour coding not from GfG.)

### Worked example - a consistent 20-slide deck

1. View -> Slide Master.
2. Click the top master. Set Fonts = Arial, Colors = Blue.
3. Insert -> Pictures: put the college logo in the top-right corner.
4. Format Background -> light grey, Apply to All.
5. Close Master View.
Result: all 20 slides now have the same font, colours, logo and background. If the logo changes later, you replace it once.

### Worked example - bullet points appearing one by one

1. Click the bullet text box.
2. Animations -> **Appear** (or Fade).
3. Effect Options -> **By Paragraph**; Start = On Click.
4. In slide show each click shows the next bullet.

### Best practices (GfG)

- Do not overuse effects.
- Keep consistency (same transition throughout).
- Time animations properly.
- Always preview before presenting.
- Use simple transitions like Fade or Morph for a polished look.

### Common exam traps & quick MCQ facts

- Slide Master: **View tab -> Slide Master**.
- Changes in the master apply to **all slides**.
- Transitions are **between slides**; animations are **on objects**.
- Four animation types: **Entrance, Emphasis, Exit, Motion Paths**.
- **Apply To All** (Transitions tab) uses one transition everywhere.
- Timing options: **On Mouse Click** and **After**.
- **Animation Pane** lists effects in order.
- Close Slide Master with **Close Master View**.
- **Handout Master** = printing handouts.
- F5 = start show from first slide; Shift+F5 = from current slide.

### How to answer the likely questions

- **"What is Slide Master? Why use it?"** - Definition + logo/font example + steps.
- **"Difference between animation and transition?"** - Table above.
- **"Name the types of animation."** - Entrance, Emphasis, Exit, Motion Paths.
- **"How to add a logo to all slides?"** - Put it on the Slide Master.
- **"Which tab applies slide-change effects?"** - Transitions.

*Source (GfG): How to use Slide Master PowerPoint, How to Apply Transitions to Slides in MS PowerPoint, How to Add Animation to a PowerPoint — https://www.geeksforgeeks.org/powerpoint/how-to-use-slide-master-in-powerpoint/, https://www.geeksforgeeks.org/applying-transitions-to-slides-in-ms-powerpoint/, https://www.geeksforgeeks.org/powerpoint/how-to-use-animation-pane-in-ms-powerpoint/. Handout/Notes master table, animation colour coding and the worked examples are common knowledge (not from GfG).*

## MS Access Queries & SQL Functions (0, 0)

Since this bank's one Access question already tests the *objects* of Access (including Query), a deeper question on how queries retrieve data and which built-in functions exist is a plausible next step.

### What is a query?

A **query** asks a specific question of the database and returns **only the matching records**, instead of scrolling through a whole table by hand.

```
Example: "show all customers from Dhaka who ordered more than 5 items"
-> a query with two CONDITIONS, built visually (Design View) or in SQL
```

**Analogy:** asking the librarian "bring me all books by this author after 2015" rather than searching every shelf yourself.

- Access queries can also **modify** data (update, delete, append, make table), not only retrieve it.
- Every visual query is really an **SQL statement**; Access gives a drag-and-drop grid (**Design View**) and you can switch to **SQL View** to see or edit the code.
- A saved query can be re-run later; it fetches whatever matches *at that moment*.

| Query type | Does |
|---|---|
| **Select** | retrieves and displays matching records — the commonest |
| **Parameter** | **prompts the user** for a value when it runs |
| **Crosstab** | a **spreadsheet-style summary**, like a pivot table |
| **Action** | **changes data** — Append, Update, Delete, Make-Table |

**Queries are built in Query Design (the QBE grid) or written directly in SQL View** — and
Access translates between the two, which makes it a useful way to learn SQL.

| Join | Returns |
|---|---|
| **Inner join** | only records **matching in both** tables |
| **Left outer join** | **all** from the left table, plus matches from the right |
| **Right outer join** | all from the right, plus matches from the left |

**Criteria syntax worth memorising:** `>100` · `Between 10 And 50` · `Like "A*"` (Access
uses **`*`**, while standard SQL uses `%`) · `Is Null` · `Not "Dhaka"` · `#01/01/2026#`
for dates. **Criteria on the same row are combined with AND; criteria on different rows with
OR** — the grid detail that is always tested.

**Aggregate functions** (the Totals row): **Sum, Avg, Count, Max, Min, First, Last**,
with **Group By** setting the grouping — exactly matching SQL's `GROUP BY`, and `HAVING`
filtering the resulting groups while `WHERE` filters the rows beforehand.

### Types of Access queries

| Query | Purpose | SQL keyword |
|---|---|---|
| **Select** | Read/retrieve data (the default) | SELECT |
| **Parameter** | Asks the user for a value when run | WHERE x = [Enter value] |
| **Crosstab** | Summarises in rows and columns (like a pivot) | TRANSFORM ... PIVOT |
| **Make-Table** | Saves result as a new table | SELECT ... INTO |
| **Append** | Adds records to an existing table | INSERT INTO |
| **Update** | Changes values in many records | UPDATE ... SET |
| **Delete** | Removes records | DELETE FROM |

(Types table is common knowledge, not from GfG.)

### Basic SQL pattern

```sql
SELECT Name, City
FROM Customers
WHERE City = "Dhaka" AND Orders > 5
ORDER BY Name;
```
- `SELECT` chooses columns, `FROM` chooses the table, `WHERE` filters rows, `ORDER BY` sorts.
- Output: only the Dhaka customers with more than 5 orders, sorted by name.
- In Access, dates use `#` (e.g. `#2024-09-20#`) and text uses quotes.

### Built-in functions (from GfG)

| Group | Function | What it does |
|---|---|---|
| Aggregate | `Avg()` | Average of numbers |
| Aggregate | `First(expr)` / `Last(expr)` | Value from the **first / last record** of the result |
| Domain aggregate | `DSum(expr, domain, [criteria])` | Sum over a table/query with a condition |
| Domain aggregate | `DAvg(expr, domain, [criteria])` | Average over a table/query with a condition |
| Maths | `Abs()` | Positive (absolute) value |
| Date | `Date()` | Current system date (no time) |
| Date | `Now()` | Current date **and time** |
| Date | `DateAdd(interval, number, date)` | Add/subtract a time interval |
| Date | `Day()`, `Hour()`, `MonthName()` | Parts of a date |
| Text | `Left(str, n)` / `Right(str, n)` | First / last n characters |
| Text | `InStr()` / `InStrRev()` | Position of first / last occurrence of a substring |
| Text | `LCase()` / `UCase()` | Lower / UPPER case |
| Text | `Split()` | Breaks a string into parts |
| Format | `Fix()`, `Format()` | Integer part (truncate) / format values |
| Finance | `SLN()` | Straight-line depreciation for one period |

### Worked examples (outputs from GfG)

**Left / Right**
```sql
SELECT Left("GEEKSFORGEEKS", 3)  AS ExtractString;   -- GEE
SELECT Right("GEEKSFORGEEKS", 4) AS ExtractString;   -- EEKS
```

**DSum / DAvg** (table "Product Details")
```sql
SELECT DSum("Product_Price", "Product Details") AS Total_Price;                       -- 42000
SELECT DSum("Product_Price", "Product Details", "Product_Id < 103") AS Total_Price;  -- 25000
```
Returns **Null** if no record matches the criteria.

**First / Last** (Employee_Details: 101 Amit, 102 Rahul, 103 Suhani)
```sql
SELECT First(Emp_Name) AS FirstEmployee FROM Employee_Details;  -- Amit
SELECT Last(Emp_Name)  AS LastEmployee  FROM Employee_Details;  -- Suhani
```

**Date / DateAdd**
```sql
SELECT DateAdd("d", 10, Date());        -- today + 10 days
SELECT DateAdd("m", -3, #2024-09-20#);  -- June 20, 2024
```
DateAdd intervals: `yyyy` year, `q` quarter, `m` month, `y` day of year, `d` day, `w` weekday, `ww` week, `h` hour, `n` **minute** (not m!), `s` second.

### Comparison - Date() vs Now(), Left() vs Right()

| Pair | Difference |
|---|---|
| `Date()` vs `Now()` | Date only vs date plus time |
| `Left()` vs `Right()` | Characters taken from the start vs the end |
| `InStr()` vs `InStrRev()` | Search from the beginning vs from the end |
| `DSum()` vs `Sum()` | DSum works on any table/query from anywhere (forms/reports) with criteria; Sum is an aggregate inside a GROUP BY query. *(not from GfG)* |

### Common exam traps & quick MCQ facts

- A **Select query** is the default and does not change data.
- `Date()` has **no time**; `Now()` has date + time.
- In `DateAdd`, **"m" = month** but **"n" = minute**.
- `DSum` returns **Null** when nothing matches.
- `Left("ABCDE", 2)` = AB; `Right("ABCDE", 2)` = DE.
- `First()` and `Last()` return values from the first/last record.
- `Abs(-5)` = 5.
- `LCase` / `UCase` change letter case.
- Queries are Access **objects** (table, query, form, report, macro, module).
- Query design uses **Design View** or **SQL View**.

### How to answer the likely questions

- **"What is a query in Access?"** - Definition + example with conditions.
- **"Types of queries?"** - Table above.
- **"What does DSum do?"** - Syntax + example output 25000.
- **"What is the output of `Left("GEEKSFORGEEKS",3)`?"** - GEE.
- **"Difference between Date() and Now()?"** - Time component.

*Source (GfG): MS Access – A GUI Database, DSum() and DAvg(), First() and Last(), Left() and Right(), Date() and DateAdd() Functions in MS Access — https://www.geeksforgeeks.org/dbms/ms-access-a-gui-database/, https://www.geeksforgeeks.org/sql/dsum-and-davg-functions-ms-access/, https://www.geeksforgeeks.org/sql/first-and-lastfunction-in-ms-access/, https://www.geeksforgeeks.org/sql/left-and-right-function-in-ms-access/, https://www.geeksforgeeks.org/sql/date-and-dateadd-function-in-ms-access/. The query-type table, SQL pattern and DSum-vs-Sum note are common knowledge (not from GfG); Abs/Avg/InStr/MonthName/Now/SLN descriptions come from GfG search-result summaries only.*

## MS Outlook & Email Basics (0, 0)

MS Outlook is part of the same Microsoft Office suite as Word, Excel, PowerPoint and Access, and it is a common general-IT topic in Bangladeshi exams, so it is a plausible extension once the other Office apps are covered.

### What is Outlook?

**Microsoft Outlook** is a **Personal Information Manager (PIM)** from Microsoft. It is most used as an **email client**, together with a **calendar, task list and contacts** manager in one program. It first became available to the public in **1997**.

**Analogy:** Outlook is like a post-office counter window. The letters are kept in the post office (mail server); the window is where you read, send and sort them.

### Forms of Outlook

| Form | Where it runs |
|---|---|
| **Desktop app** | Windows / macOS, part of Microsoft 365 / Office |
| **Outlook Web App (OWA)** | In a web browser, from anywhere |
| **Mobile app** | iOS and Android |

### Main features

| Area | What it offers |
|---|---|
| **Email** | Send, receive, organise; multiple accounts (Gmail, Yahoo, Exchange, IMAP/POP3); rules and filters; **Focused Inbox**; search; flags; folders; schedule send |
| **Calendar** | Meetings, appointments, reminders, recurring events, multiple calendars, Teams/Zoom links |
| **Tasks** | Set priority, deadlines, assign, track progress |
| **Contacts (People)** | Store and sync contact details, contact groups |
| **Collaboration** | File sharing, group scheduling |
| **Security** | Two-factor authentication, encryption, spam and phishing protection |
| **Add-ins** | Small extensions for extra features (task tools, CRM) |

### Client vs server

```
Email SERVER : where the mailbox really lives (company mail server, Gmail)
Email CLIENT : the program a user runs to read/send that mail
               (Outlook is one; a web browser reading Gmail is another)
```

| Protocol | Direction | Port | Behaviour |
|---|---|---|---|
| **SMTP** | **sending** | **25**, 587 (submission), 465 (SSL) | pushes mail to the server |
| **POP3** | **receiving** | **110**, 995 (SSL) | **downloads and usually deletes** from the server — one device |
| **IMAP** | **receiving** | **143**, 993 (SSL) | **keeps mail on the server and syncs** — many devices |
| **Exchange / MAPI** | both | — | Microsoft's own, syncing mail, calendar and contacts |

**The POP3 vs IMAP distinction is the one asked: POP3 downloads to one machine, IMAP keeps
everything on the server and mirrors it everywhere.** Read a message on your phone with
IMAP and it shows as read on your laptop too; with POP3 it may not even be there.

**SMTP sends, POP3/IMAP receive** is the other half, and it explains why a misconfigured
account can receive mail but not send it, or the reverse.

**Outlook is more than email**, which is the usual “features of Outlook” answer: **Mail,
Calendar** (appointments, meetings, invitations), **Contacts**, **Tasks**, **Notes**, plus
**Rules** for automatic sorting, **folders and categories**, **search**, and an
**out-of-office auto-reply**.

The fields to distinguish: **To** (primary recipients), **Cc** (copied, visible to all) and
**Bcc** (**blind** — other recipients cannot see them), which is the correct way to email a
large list without exposing everyone's address. Data is stored in a **`.pst`** or
**`.ost`** file.

### Email protocols (basic)

| Protocol | Job |
|---|---|
| **SMTP** | **Sends** mail (client to server, server to server) |
| **POP3** | **Downloads** mail to the computer (usually removes from server) |
| **IMAP** | **Syncs** mail; messages stay on the server, many devices see the same mailbox |

(Protocol roles are standard networking facts, not from GfG; GfG's results mention IMAP as an Outlook topic.)

### Parts of an email

| Field | Meaning |
|---|---|
| **To** | Main recipient |
| **Cc** | Carbon copy - visible to everybody |
| **Bcc** | Blind carbon copy - hidden recipients |
| **Subject** | Short topic line |
| **Attachment** | File sent with the mail |
| **Signature** | Auto-added text at the end |

Address format: `username@domain.com`.

### Outlook folders (usual)

Inbox, Drafts, Sent Items, Deleted Items, Junk Email, Outbox. *(Standard knowledge, not GfG.)*

### Keyboard shortcuts (GfG)

| Action | Windows shortcut |
|---|---|
| New email | **Ctrl + N** |
| Send email | **Ctrl + Enter** |
| Reply | **Ctrl + R** |
| Reply All | **Ctrl + Shift + R** |
| Forward | **Ctrl + F** |
| Move to folder | Ctrl + Shift + V |
| Search | **Ctrl + E** |
| Switch to Calendar | **Ctrl + 2** |
| Contacts | Ctrl + 3 |
| Tasks | Ctrl + 4 |
| Flag for follow up | Ctrl + Shift + G |

### Worked example - sending a meeting mail

1. Ctrl + N for a new message.
2. To = manager, Cc = team lead, Bcc = HR (hidden).
3. Subject: "Meeting at 3 pm". Attach agenda.pdf.
4. Ctrl + Enter to send. Copy lands in **Sent Items**.
5. Replies by "Reply All" go to To and Cc people (not to Bcc people unless they reply).

### Worked example - organising mail with a rule

Rule: "If sender is newsletter@site.com, move to folder Newsletters." Result: new mails from that address skip the Inbox automatically. Rules, filters and Focused Inbox keep the inbox tidy.

### History (GfG)

Public release 1997 (Outlook 97); cached Exchange mode in 2003; **Ribbon interface in 2007**; cloud-based collaboration in Office 365. Outlook data files use **.pst** (personal folders) and **.ost** (offline). *(.pst/.ost not from GfG)*

### Advantages / disadvantages

- Advantages: all-in-one (mail + calendar + tasks + contacts), multi-account, strong rules and security, works offline with cached mode.
- Disadvantages: heavy for simple use, paid (part of Microsoft 365), large data files can slow it. *(not from GfG)*

### Common exam traps & quick MCQ facts

- Outlook is an **email client / PIM**, not an email server.
- Outlook is **not** the same as **Outlook Express** (an old free Windows mail program). *(not from GfG)*
- **Cc** is visible; **Bcc** is hidden.
- Sending protocol **SMTP**; receiving **POP3 / IMAP**.
- First public release: **1997**.
- **Ctrl + N** new mail; **Ctrl + R** reply; **Ctrl + Shift + R** reply all.
- **Ctrl + 2** = Calendar.
- Focused Inbox separates important mail from clutter.
- Data file extension **.pst**.
- Outlook has a desktop, web (OWA) and mobile version.

### How to answer the likely questions

- **"What is MS Outlook? Uses?"** - PIM/email client + email, calendar, tasks, contacts.
- **"Difference between Cc and Bcc?"** - Visible vs hidden copy.
- **"Which Office program is used for email?"** - Outlook.
- **"Features of Outlook"** - Use the feature table.

*Source (GfG): What is Microsoft Outlook? Features, Benefits, History; Microsoft Outlook Tutorial: Basic to Advanced (search result); Microsoft Office Keyboard Shortcuts — https://www.geeksforgeeks.org/websites-apps/what-is-microsoft-outlook/, https://www.geeksforgeeks.org/websites-apps/microsoft-outlook-tutorial/, https://www.geeksforgeeks.org/websites-apps/microsoft-office-keyboard-shortcuts/. Protocol table, email fields, folders, .pst, worked examples are common knowledge (not from GfG). The tutorial page was seen only in search results.*

## Macros & VBA Automation (0, 0)

Since this bank's Excel questions already touch practical productivity (formulas, shortcuts), automating repeated Excel or Word tasks with Macros is a natural, commonly tested next step, especially for "advanced" exam sets.

### What is a macro?

A **macro** is a **saved set of instructions** that automates a repetitive task. Instead of repeating the same clicks every time, you run the macro with one click or a shortcut key.

**Analogy:** a tape recorder for your mouse and keyboard. Record once, play back many times.

### Two ways to create a macro

| Way | How | Best for |
|---|---|---|
| **Record** | Do the steps once while Excel records; it writes the VBA code for you | Beginners, simple tasks |
| **Write** | Open the VBA Editor and type code | Complex logic (loops, conditions) |

### Step 1: show the Developer tab

The Developer tab is **hidden by default**.
**File -> Options -> Customize Ribbon -> tick Developer -> OK** (or right-click the ribbon -> Customize the Ribbon).

### Step 2: record a macro (GfG)

1. **View tab -> Macros -> Record Macro** (or Developer -> Record Macro).
2. In the dialog fill four items:

| Field | Details |
|---|---|
| **Macro name** | Short; **no spaces** (use underscore) |
| **Shortcut key** | Optional, e.g. Ctrl + Shift + letter |
| **Store macro in** | **This Workbook**, **Personal Macro Workbook** (available in all workbooks), or **New Workbook** |
| **Description** | What the macro does |

3. Click OK and perform your actions.
4. **Stop Recording** (button at bottom-left of the status bar, or View -> Macros -> Stop Recording).

### Absolute vs relative recording

- **Absolute (default):** steps are repeated in the **exact same cells** as recorded.
- **Relative:** steps are repeated **relative to the active cell**. Turn on **Developer -> Use Relative References** (button turns green) *before* recording.

### Step 3: run a macro

| Method | How |
|---|---|
| Ribbon | Developer -> Macros -> choose -> **Run** |
| Shortcut | **Alt + F8** opens the Macro dialog |
| Shape / button | Insert a shape -> right-click -> **Assign Macro** |
| Form-control button | Developer -> Insert -> Button -> Assign Macro |
| Automatic | A `Workbook_Open()` event runs a macro whenever the workbook opens |

### The VBA Editor

**VBA** = **Visual Basic for Applications**, the programming language behind every Office macro.

Open it: **Developer -> Visual Basic** or **Alt + F11**.

| Window | Purpose |
|---|---|
| **Project Explorer** (left) | Tree of open workbooks, sheets, modules, user forms |
| **Code window** (centre) | Where code is written and edited |
| **Immediate window** (bottom) | Run single lines, print values, debug |
| **Toolbar / menu** | Run, stop, etc. |

- **Module:** container for macros, subs and functions. Add via **Insert -> Module**. Remove or Export File via right-click.
- Run code inside the editor with **F5** or **Run Sub**.
- Debug using **breakpoints**, step through line by line, and **error handling**.

### A small macro (what recording produces)

```vba
Sub MakeBold()
    ' Makes the selected cells bold and yellow
    Selection.Font.Bold = True
    Selection.Interior.Color = vbYellow
End Sub
```
Line by line:
1. `Sub MakeBold()` starts a macro named MakeBold.
2. The line starting with `'` is a **comment** (ignored).
3. `Selection.Font.Bold = True` bolds the selected cells.
4. `Selection.Interior.Color = vbYellow` fills them yellow.
5. `End Sub` ends the macro.
Output: select any cells, run MakeBold -> they turn bold with yellow background.

```vba
Sub Workbook_Open()
    MsgBox "Welcome!"
End Sub
```
(Placed in the ThisWorkbook code module, `Workbook_Open` runs automatically on opening and shows a "Welcome!" message box.)

**A macro is a recorded or written sequence of actions that can be replayed on demand** —
the standard cure for a task repeated daily.

| Step | How |
|---|---|
| **Create** | **record** it (View → Macros → Record) or **write VBA** in the editor (**Alt+F11**) |
| **Store** | in a **VBA module** inside the workbook, or in the **Personal Macro Workbook** to make it available to every file |
| **Run** | a **button**, a **keyboard shortcut**, the Macros dialog, or automatically **on open** |

**Recording is the sensible way to start:** record the task once, then open the generated
VBA and edit it — which is far easier than writing from scratch and is how most people
learn the object model.

**VBA — Visual Basic for Applications** — is the language behind it, built into Word, Excel,
Access, PowerPoint and Outlook. Its basics: **`Sub` … `End Sub`** for a procedure,
variables with **`Dim`**, **`If`/`For`/`Do`** control flow, **`MsgBox`** for output, and an
object model of **Workbook → Worksheet → Range** (`Range("A1").Value = 10`).

**The security point is examinable:** because macros are code, they can carry **macro
viruses**, which is why Office **disables macros by default** and shows a security warning.
A file containing macros must be saved in a **macro-enabled format — `.xlsm`, `.docm`,
`.pptm`** — and saving as plain `.xlsx` **silently discards every macro**, which is the
classic mistake.

### Saving: macro-enabled formats

A normal **.xlsx** file **cannot store macros** (they are removed). Use:

| Format | Extension |
|---|---|
| Excel Macro-Enabled Workbook | **.xlsm** |
| Excel Binary Workbook | .xlsb (supports macros) |
| Macro-Enabled Template | .xltm |

Word has **.docm** (document) and **.dotm** (template); PowerPoint has **.pptm**. *(Word/PowerPoint ones not from GfG.)*

### Macro security (Trust Center)

**File -> Options -> Trust Center -> Trust Center Settings -> Macro Settings:**
1. Disable all macros **without** notification.
2. Disable all macros **with notification** (**recommended** default).
3. Disable all macros **except digitally signed** macros.
4. Enable all macros (**risky**).

Only enable macros from **trusted sources** - macros can carry malware (macro viruses). *(malware remark is common knowledge)*

### Advantages / disadvantages

- Advantages: saves time, removes human error, repeatable, reports/formatting/sorting/filtering/importing automated.
- Disadvantages: security risk if from unknown sources; recorded macros can be clumsy; need .xlsm; may not work on other versions/online editors. *(last parts not from GfG)*

### Common exam traps & quick MCQ facts

- Macro language: **VBA**.
- Macro file format in Excel: **.xlsm**.
- Developer tab is **hidden by default**.
- VBA Editor: **Alt + F11**; Macro dialog: **Alt + F8**.
- Macro names **cannot contain spaces**.
- Recording is **absolute** by default.
- **Personal Macro Workbook** makes a macro available in **all** workbooks.
- Recommended security setting: **Disable all macros with notification**.
- A **module** stores VBA code.
- Recording creates VBA code **automatically**.

### How to answer the likely questions

- **"What is a macro?"** - Definition + analogy + uses.
- **"How to record a macro?"** - Developer tab -> Record Macro -> name/shortcut/store -> actions -> Stop.
- **"Which file extension saves macros?"** - .xlsm.
- **"What is VBA?"** - Language behind macros; editor opened with Alt + F11.
- **"Why are macros a security risk?"** - They can run harmful code; keep default setting.

*Source (GfG): Macros In Excel With Examples, How to Record a Macro in Excel, How to Use the VBA Editor in Excel — https://www.geeksforgeeks.org/excel/macros-in-excel/, https://www.geeksforgeeks.org/excel/how-to-record-a-macro-in-excel/, https://www.geeksforgeeks.org/excel/how-to-use-the-vba-editor-in-excel/. The VBA code examples, Word/PowerPoint macro formats and malware note are common knowledge (not from GfG).*

## MS Office File Formats & Compatibility (0, 0)

This bank's questions already reference saving and creating documents in each app. The file extensions and their compatibility are a common, easy-to-ask exam fact.

### What is a file format / extension?

A **file extension** is the short code after the dot in a file name (`report.docx`). It tells the computer **which program** can open the file and **how the data is stored**.

### Default formats

| Application | Modern (2007 onward) | Old (97-2003) |
|---|---|---|
| **Word** | **.docx** | .doc |
| **Excel** | **.xlsx** | .xls |
| **PowerPoint** | **.pptx** | .ppt |
| **Access** | **.accdb** | .mdb |

- The trailing **"x"** marks the newer **XML-based** format (**Office Open XML**). Old formats were binary.
- DOCX supports rich formatting, images, tables and advanced features like SmartArt, and files are smaller (compressed) than DOC.
- Newer formats open in Google Docs and LibreOffice too.

```
Word        : .docx   (old .doc)
Excel       : .xlsx   (old .xls)
PowerPoint  : .pptx   (old .ppt)
Access      : .accdb  (old .mdb)
```

### Templates, show and macro formats

| Extension | Meaning |
|---|---|
| **.dotx** / .dot | Word template / old Word template |
| **.dotm** | Word macro-enabled template |
| **.docm** | Word macro-enabled document |
| **.xlsm** | Excel **macro-enabled** workbook |
| **.xlsb** | Excel binary workbook (macros allowed) |
| **.xltx** / **.xltm** | Excel template / macro-enabled template |
| **.pptm** | PowerPoint macro-enabled presentation |
| **.ppsx** | PowerPoint **slide show** (opens directly in show mode) |
| **.potx** | PowerPoint template |
| **.csv** | Plain-text, comma-separated values; Excel can open and save it |

Macro-enabled versions are needed whenever the file contains VBA macros; in a normal x-format the macros are removed on save. *(Word/PowerPoint extension list not all from GfG.)*

### Other Word formats (GfG)

| Format | Notes | When to use |
|---|---|---|
| **DOC** | Legacy Word 97-2003, larger file, limited modern support | Old systems |
| **DOCX** | Modern standard, smaller, rich features | Editing, collaboration |
| **PDF** | Keeps layout, fonts, images exactly; **not editable by default** | Final distribution, contracts, print |
| **RTF** | Cross-platform; basic formatting only | Moving text between programs |
| **TXT** | Plain text; smallest; **loses all formatting** | Simple notes |
| Others | XML, ODT, HTML, MHT/MHTML, WPS, DOT/DOTX | Special uses |

### Compatibility mode

Opening an old `.doc`, `.xls` or `.ppt` file in a modern Office app works, but the title bar shows **[Compatibility Mode]**. Some new features are disabled until you **save in the modern format** (File -> Info -> Convert, or Save As). Opening a new `.docx` in Word 2003 needs the Microsoft **Compatibility Pack**. *(Compatibility pack note not from GfG.)*

### Exporting to PDF

Any Office app can export to PDF: **File -> Save As** (choose PDF) or **File -> Export -> Create PDF/XPS**. The result is a **fixed, universally readable, non-editable** copy.

| Application | Modern (XML) | Legacy | Macro-enabled | Template |
|---|---|---|---|---|
| **Word** | **.docx** | .doc | **.docm** | .dotx |
| **Excel** | **.xlsx** | .xls | **.xlsm** | .xltx |
| **PowerPoint** | **.pptx** | .ppt | **.pptm** | .potx |
| **Access** | **.accdb** | .mdb | — | — |

**The `x` marks the Office Open XML formats introduced in Office 2007**, and the change
matters: they are **compressed ZIP packages of XML**, so files are **smaller**, **less prone
to corruption** (a damaged part can often be recovered), and **readable by other software**.
Rename a `.docx` to `.zip` and you can open it — a favourite demonstration question.

**Why the `m` variants exist:** the plain `x` formats **cannot store macros at all**, which
is a security decision — so a file with macros must be `.docm` / `.xlsm` / `.pptm`, and
saving it as `.docx` **silently strips them**.

**PDF** is the other half of the diagram: it is a **fixed-layout format** that looks
identical on every device and is **not meant to be edited**, which is why it is used for
final distribution, forms and printing. Office exports to it directly (**File → Export**, or
Save As → PDF).

**Compatibility:** newer Office opens old formats, but an old version needs the
**Compatibility Pack**; **Compatibility Mode** disables newer features when editing a `.doc`.
**CSV** is the universal plain-text exchange format for tabular data — but it holds **no
formatting, formulas or multiple sheets**.

### Choosing a format - worked examples

| Situation | Best format |
|---|---|
| Send a job application that must not change | **PDF** |
| Co-author an essay with a friend | **DOCX** |
| Open an old school file on an old PC | **DOC** |
| Share a plain list of data with a database | **CSV** |
| Save a workbook with a macro | **XLSM** |
| Give a presentation that starts immediately as a show | **PPSX** |
| Move text between very different programs | **RTF** or TXT |

### Worked example - file size and format

The same 10-page report saved as TXT might be 20 KB, DOCX about 40-60 KB, DOC larger than DOCX, PDF depends on images. (Illustrative sizes; DOCX smaller than DOC is from GfG.)

### Common exam traps & quick MCQ facts

- Word **.docx**, Excel **.xlsx**, PowerPoint **.pptx**, Access **.accdb**.
- Pre-2007 extensions: **.doc, .xls, .ppt, .mdb**.
- **.xlsm** = macros allowed; **.xlsx** = no macros.
- **.ppsx** opens directly as a slide show.
- **.dotx** = Word template.
- **PDF** is read-only by default and keeps layout.
- **TXT** loses all formatting; **RTF** keeps basic formatting.
- **CSV** = comma separated values, plain text.
- DOCX is based on **Office Open XML**; smaller than DOC.
- **[Compatibility Mode]** appears when opening an older format.

### How to answer the likely questions

- **"What is the default extension of Word/Excel/PowerPoint?"** - docx / xlsx / pptx.
- **"Difference between .doc and .docx?"** - Binary old vs XML new, size, features.
- **"Which format keeps macros?"** - .xlsm (.docm/.pptm).
- **"What is PDF used for?"** - Final, fixed, non-editable sharing.
- **"What does .ppsx do?"** - Opens as a slide show.

*Source (GfG): File Formats in MS Word, DOCX File Format (search result), How to Convert a Document to PDF using MS Word?, How to Record a Macro in Excel — https://www.geeksforgeeks.org/ms-word/file-formats-in-ms-word/, https://www.geeksforgeeks.org/techtips/docx-text-format/, https://www.geeksforgeeks.org/how-to-convert-a-document-to-pdf-using-ms-word/, https://www.geeksforgeeks.org/excel/how-to-record-a-macro-in-excel/. The .accdb/.mdb, template and slide-show extensions, Compatibility Pack note and file-size illustration are common knowledge (not from GfG); the PDF-conversion page was not re-fetched.*

## MS Office Keyboard Shortcuts & Productivity (0, 0)

This bank's chapter already includes shortcut questions (for example Ctrl+Shift+C for copying formatting). Keyboard shortcuts are a classic, easy-to-write exam MCQ topic across all Office apps.

### Why shortcuts?

A **keyboard shortcut** is a key combination that performs a command without using the mouse or menus. It saves time and reduces menu hunting. The `+` means "press together".

**Memory trick:** `Ctrl` shortcuts are usually the first letter of the action - **C**opy, **P**rint, **S**ave, **B**old, **F**ind, **N**ew, **O**pen.

### Shortcuts common to every Office app

| Action | Windows |
|---|---|
| Copy / Cut / Paste | **Ctrl+C / Ctrl+X / Ctrl+V** |
| Undo / Redo | **Ctrl+Z / Ctrl+Y** |
| Select all | **Ctrl+A** |
| Save | **Ctrl+S** |
| Open | **Ctrl+O** |
| New document | **Ctrl+N** |
| Close document | **Ctrl+W** |
| Print | **Ctrl+P** |
| Find | **Ctrl+F** |
| Replace | **Ctrl+H** |
| Bold / Italic / Underline | **Ctrl+B / Ctrl+I / Ctrl+U** |
| Help | **F1** |
| Copy formatting (Format Painter) | **Ctrl+Shift+C** |
| Paste formatting | **Ctrl+Shift+V** |

On Mac, **Ctrl** is replaced by **Command** (e.g. Command+C); Redo is Command+Shift+Z.

### Ribbon navigation

| Action | Shortcut |
|---|---|
| Activate ribbon key tips | **Alt** |
| File tab (Backstage) | Alt + F |
| Home tab | Alt + H |
| Insert tab | Alt + N |
| Design tab | Alt + G |
| Hide / show ribbon | Ctrl + F1 |

### Excel shortcuts

| Action | Shortcut |
|---|---|
| Insert current **date** | **Ctrl + ;** |
| Insert current **time** | **Ctrl + Shift + ;** |
| **AutoSum** | **Alt + =** |
| Edit active cell | **F2** |
| Format Cells dialog | **Ctrl + 1** |
| Strikethrough | Ctrl + 5 |
| Repeat last action / toggle reference type | **F4** |
| New worksheet | Shift + F11 |
| Next / previous sheet | Ctrl + PgDn / Ctrl + PgUp |
| Select entire row | **Shift + Space** |
| Select entire column | **Ctrl + Space** |
| Jump to edge of data block | Ctrl + Arrow key |
| Copy formula from cell above | Ctrl + ' |
| Add borders | Ctrl + Shift + & |
| Enter / Tab | Input and move down / right |
| Macro dialog / VBA editor | Alt + F8 / Alt + F11 |

### Word shortcuts

| Action | Shortcut |
|---|---|
| Page break | **Ctrl + Enter** |
| Track Changes | Ctrl + Shift + E |
| Apply styles | Ctrl + Shift + S |
| Left / Center / Right / Justify | Ctrl + L / E / R / J *(not from GfG)* |
| Select text | Shift + Arrow keys |
| Find and Replace | Ctrl + H |

### PowerPoint shortcuts

| Action | Shortcut |
|---|---|
| Start show from first slide | **F5** |
| Start show from current slide | **Shift + F5** |
| End the show | **Esc** |
| New slide | **Ctrl + M** |
| Insert hyperlink | **Ctrl + K** |

### Outlook shortcuts

| Action | Shortcut |
|---|---|
| New email | Ctrl + N |
| Send | Ctrl + Enter |
| Reply / Reply All | Ctrl + R / Ctrl + Shift + R |
| Forward | Ctrl + F |
| Search | Ctrl + E |
| Calendar / Contacts / Tasks | Ctrl + 2 / 3 / 4 |
| Flag for follow-up | Ctrl + Shift + G |

### Function keys (Office-wide)

| Key | Common use |
|---|---|
| F1 | Help |
| F2 | Edit cell (Excel) |
| F4 | Repeat last action; cycle reference types in a formula |
| F5 | Start slide show (PowerPoint); Go To (Excel/Word) |
| F7 | Spelling check *(not from GfG)* |
| F12 | Save As *(not from GfG)* |

| Shortcut | Does |
|---|---|
| **Ctrl+N / O / S / P** | New · Open · **Save** · Print |
| **Ctrl+C / X / V** | Copy · Cut · Paste |
| **Ctrl+Z / Y** | **Undo** · Redo |
| **Ctrl+B / I / U** | Bold · Italic · Underline |
| **Ctrl+A** | Select All |
| **Ctrl+F / H** | Find · **Find and Replace** |
| **F1 / F12** | Help · **Save As** |
| **Alt+Tab / Ctrl+W** | switch window · close document |

| App-specific | |
|---|---|
| **Excel — Ctrl+Home / Ctrl+End** | go to **A1** / the last used cell |
| **Excel — Ctrl+Arrow** | jump to the edge of the data block |
| **Excel — F2** | edit the active cell |
| **Excel — F4** | cycle **relative ↔ absolute** references |
| **Excel — Ctrl+;** | insert today's **date** |
| **Excel — Alt+=** | **AutoSum** |
| **Word — Ctrl+E / L / R / J** | centre · left · right · justify |
| **Word — Shift+F7** | thesaurus |
| **PowerPoint — F5 / Shift+F5** | slide show from the **start** / from the **current slide** |
| **PowerPoint — B / W** during a show | black · white screen |

**The ones most often asked are F5 and Shift+F5 in PowerPoint, F4 in Excel, and F12 for
Save As.** Note the pattern worth stating: most **Ctrl** shortcuts are **common across the
whole suite**, while the **function keys** tend to be **application-specific** — which is
why F5 means “slide show” in PowerPoint but “Go To” in Excel.

### Worked examples

1. **Fast formatting of a heading in Word:** type text, press Ctrl+B, Ctrl+U, then Ctrl+Shift+C to copy the format; select another heading; press Ctrl+Shift+V to paste the format.
2. **Excel quick total:** click the cell under a column of numbers, press **Alt + =** and Enter -> the SUM formula is inserted.
3. **Stamp today's date:** in Excel press **Ctrl + ;** -> shows the current date (it stays fixed; not a live TODAY() formula). *(fixed-value remark not from GfG)*
4. **Present from the current slide:** click slide 7 and press **Shift + F5**, not F5.

### Productivity tips (GfG)

- Learn frequently-used shortcuts to avoid menu navigation.
- Use pre-designed templates.
- Keep multiple documents open in tabs/windows for quick switching.

### Common exam traps & quick MCQ facts

- Copy **Ctrl+C**, Cut **Ctrl+X**, Paste **Ctrl+V**, Undo **Ctrl+Z**, Redo **Ctrl+Y**.
- **Ctrl+Shift+C** copies formatting; **Ctrl+Shift+V** pastes it.
- **Ctrl+Enter** = page break in Word (but **Send** in Outlook).
- **F5** = slide show from the first slide; **Shift+F5** = current slide.
- **Ctrl+;** = date, **Ctrl+Shift+;** = time (Excel).
- **Alt+=** = AutoSum.
- **F2** = edit cell; **F4** = repeat / toggle references.
- **Ctrl+P** print, **Ctrl+S** save, **Ctrl+A** select all.
- **Ctrl+H** = Replace, **Ctrl+F** = Find (but Ctrl+F is Forward in Outlook).
- **Ctrl+N** = new; **Ctrl+W** = close; **Ctrl+O** = open.
- **Esc** ends the slide show.

### How to answer the likely questions

- **"Shortcut to copy formatting?"** - Ctrl+Shift+C.
- **"Shortcut to start slide show from the beginning?"** - F5.
- **"Shortcut to insert page break in Word?"** - Ctrl+Enter.
- **"Shortcut for AutoSum?"** - Alt+=.
- **"Which key edits the active cell?"** - F2.
- **"Select entire row/column?"** - Shift+Space / Ctrl+Space.

*Source (GfG): Top 100+ Excel Shortcut Keys List (A to Z), Microsoft Office Keyboard Shortcuts, Microsoft Word Shortcut Keys, Top PowerPoint Shortcut Keys List (the last two seen only in search results) — https://www.geeksforgeeks.org/excel/excel-shortcuts/, https://www.geeksforgeeks.org/websites-apps/microsoft-office-keyboard-shortcuts/, https://www.geeksforgeeks.org/ms-word/microsoft-word-shortcut-keys-command-list/, https://www.geeksforgeeks.org/techtips/top-powerpoint-shortcut-keys-list/. Alignment shortcuts, F7/F12, Ctrl+W/Ctrl+Enter overlap notes and worked examples are common knowledge (not from GfG).*
