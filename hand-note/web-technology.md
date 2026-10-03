# Web Technology — Hand Note

Source: `all-previous-year-answer/written-answers/web-technology.md` and `all-previous-year-answer/mcq-answers/web-technology.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [HTML & Web Fundamentals (15, 30)](#html--web-fundamentals-15-30)
2. [JavaScript & jQuery (DOM, AJAX, Validation) (8, 16)](#javascript--jquery-dom-ajax-validation-8-16)
3. [Web Services & APIs (SOAP vs REST, JSON/XML) (6, 9)](#web-services--apis-soap-vs-rest-jsonxml-6-9)
4. [HTTP Protocol, Cookies & Sessions (5, 10)](#http-protocol-cookies--sessions-5-10)
5. [PHP & Server-Side Scripting (9, 2)](#php--server-side-scripting-9-2)
6. [Full Stack Web Development & Web Servers (5, 5)](#full-stack-web-development--web-servers-5-5)
7. [CSS & Styling (Inline, Internal, External) (1, 4)](#css--styling-inline-internal-external-1-4)
8. [Web Security & Browser Same-Origin Policy (0, 2)](#web-security--browser-same-origin-policy-0-2)

# TOPIC which may come in future exam

1. [Modern JS Frameworks (React, Angular, Vue)](#modern-js-frameworks-react-angular-vue-0-0)
2. [Node.js & Server-Side JavaScript](#nodejs--server-side-javascript-0-0)
3. [Responsive Web Design & Media Queries](#responsive-web-design--media-queries-0-0)
4. [Web Accessibility (WCAG)](#web-accessibility-wcag-0-0)
5. [Progressive Web Apps (PWA)](#progressive-web-apps-pwa-0-0)
6. [WebSockets & Real-Time Communication](#websockets--real-time-communication-0-0)
7. [GraphQL](#graphql-0-0)
8. [Content Delivery Networks (CDN)](#content-delivery-networks-cdn-0-0)
9. [OAuth & JWT (Web Authentication)](#oauth--jwt-web-authentication-0-0)
10. [Single Page Applications (SPA)](#single-page-applications-spa-0-0)

---

## HTML & Web Fundamentals (15, 30)

**HTML (HyperText Markup Language)** is the standard language for structuring content on the web — the single biggest topic in this chapter.

### What is HTML? (simple first)
- Think of a web page as a **house**: **HTML** is the bricks and walls (structure), **CSS** is the paint and decoration (style), **JavaScript** is the electricity (behaviour).
- **HyperText** = text with **links** to other text. **Markup** = special **tags** around content that tell the browser what each part is ("this is a heading", "this is a list").
- HTML is **not a programming language** — it has no loops or conditions; it only describes structure.
- The **browser** (Chrome, Firefox, Edge) reads the HTML file and **converts/renders** it into the visible page.
- Made by **Tim Berners-Lee** (1991, CERN). Latest version = **HTML5** (W3C recommendation 2014; now maintained by WHATWG as the "HTML Living Standard") *(dates: not from GfG)*.

### Element, tag and attribute
```html
<a href="https://www.bb.org.bd" target="_blank">Bangladesh Bank</a>
```
| Part | Meaning |
|---|---|
| `<a ...>` | **Opening tag** |
| `href="..."`, `target="_blank"` | **Attributes** — extra information, written as name="value" inside the opening tag |
| `Bangladesh Bank` | **Content** |
| `</a>` | **Closing tag** |
| Whole thing | An **HTML element** = opening tag + content + closing tag |
- **Empty (void) elements** have no content and no closing tag: `<br>`, `<hr>`, `<img>`, `<input>`, `<meta>`, `<link>`.
- **Block** elements start on a new line and take full width (`<div>`, `<p>`, `<h1>`, `<ul>`, `<table>`); **inline** elements stay in the line (`<span>`, `<a>`, `<img>`, `<b>`).

### Basic structure of an HTML page

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Page Title</title>
  </head>
  <body>
    <h1>Heading</h1>
    <p>A paragraph.</p>
  </body>
</html>
```
- `<!DOCTYPE html>` tells the browser this is an HTML5 document (it is a declaration, not a tag).
- `<html>` is the **root tag** — every other element sits inside it.
- `<head>` holds metadata (title, links to CSS/scripts) that is *not* shown directly on the page; `<body>` holds the visible content.
- **Minimum tags** for a valid page: `<!DOCTYPE html>`, `<html>`, `<head>`, `<title>`, `<body>`.
- A fuller head (GfG boilerplate):
```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Bank home page">
  <title>My Bank</title>
  <link rel="stylesheet" href="style.css">
</head>
```

### Common tags

```
<img src="..." alt="...">      : embeds an image — an EMPTY (void) tag,
                                  no closing tag needed
<a href="...">text</a>          : a HYPERLINK, the standard way to connect
                                  one document to another
<ul><li>...</li></ul>            : an UNORDERED (bulleted) list
<ol><li>...</li></ol>             : an ORDERED (numbered) list
<table><tr><td>...</td></tr></table> : a table, built from rows (tr) and
                                  cells (td)
<button>Click</button>            : a clickable button
<div>...</div>                     : a generic block container, with NO
                                  semantic meaning of its own
```
- `alt` on `<img>` is required in practice — it is the text shown if the image fails to load, and it is what screen readers read aloud for accessibility.

| Group | Tags (GfG cheat sheet) |
|---|---|
| Headings | `<h1>` (most important) … `<h6>` (least) |
| Text | `<p>` paragraph, `<br>` line break, `<hr>` horizontal line, `<pre>` preformatted |
| Formatting | `<b>`/`<strong>` bold/important, `<i>`/`<em>` italic/emphasis, `<u>`, `<sub>` H<sub>2</sub>O, `<sup>` x<sup>2</sup>, `<mark>`, `<code>`, `<small>` |
| Containers | `<div>` block container, `<span>` inline container |
| Lists | `<ul>`, `<ol>`, `<li>`, description list `<dl>`, `<dt>`, `<dd>` |
| Tables | `<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`, `<thead>`, `<tbody>`, `<tfoot>` |
| Forms | `<form>`, `<input>`, `<textarea>`, `<select>`, `<option>`, `<button>`, `<label>`, `<fieldset>`, `<legend>` |
| Media | `<img>`, `<audio>`, `<video>`, `<source>`, `<figure>`, `<figcaption>`, `<embed>`, `<object>`, `<iframe>` |
| Links/resources | `<a href>` navigation, `<link>` CSS/icon, `<script>` JavaScript |
| Entities | `&lt;` <, `&gt;` >, `&amp;` &, `&copy;` ©, `&nbsp;` space, `&quot;` " |
- `<marquee>` = **non-standard** (deprecated) tag that makes text **scroll** across the page.
- `<script>`, `<form>`, `<html>` are all valid built-in tags.

### The `<div>` tag with an example
- `<div>` = "division": a **block-level generic container** used to group elements so CSS/JS can style or move them together. It has **no meaning** by itself.
```html
<div class="card" style="border:1px solid #999; padding:10px;">
  <h3>Savings Account</h3>
  <p>Interest: 5% per year</p>
</div>
```
- Output: a bordered box with a heading and a line of text. `<span>` does the same job **inline** (inside a line of text).

### Image and link code (common written question)
```html
<!-- show an image -->
<img src="images/logo.png" alt="Company logo" width="200" height="100">

<!-- show a website URL as a link -->
<a href="https://www.google.com" target="_blank">Visit Google</a>

<!-- image that is also a link -->
<a href="https://www.bangladesh.gov.bd"><img src="flag.png" alt="BD flag"></a>
```
- `<img>` attributes: **src** (path/URL of image, required), **alt** (alternate text), width, height, title.
- `<a>` attributes: **href** (target URL), **target="_blank"** (open in new tab).

### Lists — code and output
```html
<ol type="1">            <!-- type can be 1, A, a, I, i -->
  <li>Bangla</li>
  <li>English</li>
</ol>
<ul type="square">       <!-- disc (default), circle, square -->
  <li>Tea</li>
  <li>Coffee
    <ul><li>Black</li><li>Milk</li></ul>   <!-- nested list -->
  </li>
</ul>
```
Output: `1. Bangla 2. English`, then bullets "Tea", "Coffee" with a nested bullet list "Black", "Milk".

### Tables — code and output
```html
<table border="1">
  <caption>Result Sheet</caption>
  <tr><th>Roll</th><th>Name</th><th colspan="2">Marks</th></tr>
  <tr><td rowspan="2">1</td><td>Rahim</td><td>80</td><td>A+</td></tr>
  <tr><td>Karim</td><td>70</td><td>A</td></tr>
</table>
```
- `<tr>` row, `<th>` header cell (bold, centred), `<td>` data cell, `<caption>` title.
- **colspan="2"** — cell stretches over 2 **columns**; **rowspan="2"** — cell stretches over 2 **rows**.
- Method for "write HTML for this table": count rows → one `<tr>` each; count cells → `<th>`/`<td>`; merged cells → colspan/rowspan; add `border="1"`.

### Forms — code (hyperlink + lists + form question)
```html
<form action="/submit" method="post">
  <label>Name:</label> <input type="text" name="name"><br>
  <label>Password:</label> <input type="password" name="pwd"><br>
  Hobbies:
  <input type="checkbox" name="h" value="read"> Reading
  <input type="checkbox" name="h" value="game"> Gaming<br>
  Gender:
  <input type="radio" name="g" value="m"> Male
  <input type="radio" name="g" value="f"> Female<br>
  <select name="city"><option>Dhaka</option><option>Khulna</option></select><br>
  <textarea name="msg" rows="3" cols="30"></textarea><br>
  <input type="submit" value="Submit">
</form>
```
- **action** = where data goes; **method** = GET (data in URL) or POST (data in request body).
- `type="password"` **hides characters** — so the attribute that hides password characters is **type**.
- **Checkbox** = many choices allowed; **radio (option button)** = only one choice in a group (same `name`).
- Other input types (GfG): email, date, file, number, submit, reset, button.

### HTML5 semantic elements

Tags that describe their **meaning**, not just their appearance, so both browsers and developers understand the page's structure at a glance.
```
<header>   : introductory content — a banner, logo, navigation
<footer>     : closing content — copyright, contact links
<article>     : one SELF-CONTAINED piece of content (a blog post, a news
              story) that would make sense on its own
<section>      : a THEMATIC grouping of content within the page
<nav>            : a block of navigation links
```
- More (GfG): `<main>` (unique main content, one per page), `<aside>` (sidebar, related info), `<figure>`/`<figcaption>` (image + caption), `<details>`/`<summary>` (collapsible block), `<mark>` (highlight), `<time>`.
- `<header>` and `<footer>` can appear **many times** (one per article/section), not only once per page.
- Why they matter: they improve **accessibility** (screen readers understand the page structure), **SEO** (search engines weigh semantic structure), and code readability, compared to a page built entirely from generic `<div>`s.
```html
<header><h1>Daily News</h1><nav><a href="/">Home</a> <a href="/sports">Sports</a></nav></header>
<main>
  <section>
    <h2>Sports</h2>
    <article><h3>Bangladesh wins</h3><p>Full story...</p></article>
  </section>
  <aside>Most read</aside>
</main>
<footer>&copy; 2024 Daily News</footer>
```

### HTML5 media, storage and graphics

```
<audio>, <video>   : embed sound/video NATIVELY, with no plugin needed
<canvas>              : a PIXEL-based (raster) drawing surface, drawn on
                      with JavaScript — good for games, dynamic animation
<svg>                   : an XML-based, VECTOR graphics format — scales to
                      any size with NO loss of quality — good for
                      logos/icons
localStorage              : persists data in the browser with NO
                      expiration, even after the browser closes
sessionStorage              : persists data only for the CURRENT browser
                      tab/session — cleared when the tab closes
```
- **HTML5 media tags:** `<audio>`, `<video>`, `<source>`, `<track>` (subtitles), `<embed>`; graphics `<canvas>`, `<svg>`.
```html
<video src="intro.mp4" width="320" controls autoplay muted></video>
<audio controls><source src="song.mp3" type="audio/mpeg"></audio>
```

| Point | Canvas | SVG |
|---|---|---|
| Type | Raster (pixel-based) | Vector (XML-based) |
| Scaling | Loses quality when scaled up | Scales with NO quality loss |
| Best for | Games, dynamic animation | Logos, icons, static graphics |
| Drawn with | JavaScript | XML markup (or JS) |
| DOM | One single element; can export as PNG/JPG | Every shape is a DOM element (events, CSS) |
| Performance | Better with **many** objects / small surface | Better with **few** objects / large surface |
| Modify via | Script only | Script and CSS |

```html
<canvas id="c" width="200" height="100"></canvas>
<script>
  var ctx = document.getElementById("c").getContext("2d");
  ctx.fillStyle = "green";
  ctx.fillRect(10, 10, 80, 50);   // draws a green rectangle
</script>
<svg width="100" height="100"><circle cx="50" cy="50" r="40" fill="red"/></svg>
```

#### localStorage vs sessionStorage (Web Storage API)
| Point | localStorage | sessionStorage |
|---|---|---|
| Lifetime | **No expiry** — survives browser close | Until the **tab** is closed |
| Scope | Same origin, all tabs | Same origin, **one tab** only |
| Size | About 5 MB | About 5 MB |
| Sent to server? | No | No |
```js
localStorage.setItem("theme", "dark");
localStorage.getItem("theme");     // "dark"
sessionStorage.setItem("step", "2");
sessionStorage.removeItem("step");
```
- Both store **string key–value** pairs in plain text — never store passwords there. Cookies (≈4 KB) are different: they are sent with every HTTP request.

### URL — Uniform Resource Locator
- The **address** of a resource on the web. Example:
```
https://www.example.com:443/products/list.php?id=10#reviews
\___/   \_____________/ \_/ \_______________/ \___/ \_____/
scheme      host       port      path         query  fragment
```
- **scheme/protocol** (http, https, ftp, mailto), **domain/host**, optional **port**, **path** to file, **query string** (`?key=value&...`), **fragment** (`#section`) *(breakdown: not from GfG — GfG URL page 404)*.
- **URI** is the general name; URL is a URI that gives the location.

### How a browser loads a page (exam order)
1. **DNS** resolves the domain name to an IP address.
2. Browser opens a **TCP** connection (plus TLS for HTTPS) to the server.
3. Browser sends an **HTTP request** (GET).
4. Server sends the **HTTP response** (HTML page).
5. Browser parses HTML and sends **more requests** for images, CSS, JS.
- A page with **one embedded image** needs **at least 2 HTTP requests** (HTML + image), but with **persistent HTTP** a **single TCP connection** is enough.

### Static vs Dynamic websites

```
Static website    : the SAME fixed HTML is sent to every visitor; content
                    only changes when a developer edits the files directly
Dynamic website      : content is GENERATED on the fly (often from a
                    database), so different visitors, or the same visitor
                    at different times, can see different content
```
| Aspect (GfG) | Static | Dynamic |
|---|---|---|
| Content | Same for all until edited | Changes per visitor/time |
| Complexity | Simple | More complicated |
| Update | Rarely | Frequently |
| Load time | Faster | Slower |
| Database | Not needed | Needed |
| Languages | HTML, CSS, JavaScript | PHP, ASP/ASP.NET, CGI, AJAX, JSP, Node.js |
| Application programs | None | Yes, server-side programs |
| Cost | Lower | Higher |
| Example | Personal portfolio | Facebook, online banking, news portal |

### Comments and website parts

```
HTML comment: <!-- this is not shown in the browser -->
A website's basic parts: a DOMAIN NAME, WEB HOSTING (server space),
    web PAGES (HTML/CSS/JS files), and often a DATABASE for dynamic content
```
- Visible parts of a page layout: **header**, **navigation menu**, **content/body**, **sidebar**, **footer**.
- **Web design** = planning the layout, look and user experience of a website (colours, fonts, structure), done with HTML, CSS, design tools.
- **Web hosting** = renting space on an always-on internet **server** so the site's files are reachable 24/7. Needed because a home PC is not always on, has no fixed IP, low bandwidth and weak security. Types: shared, VPS, dedicated, cloud *(types: not from GfG)*.
- **Web portal** = a single gateway site that collects many services/information from different sources with login and personalisation (e.g. Bangladesh National Portal, Yahoo) *(not from GfG)*.

### Website structures (navigation design) *(not from GfG)*
| Structure | Shape | Use |
|---|---|---|
| **Linear / sequential** | Page 1 → 2 → 3 (next/previous) | Tutorials, online forms, slide shows |
| **Tree / hierarchical** | Home at top, categories below, sub-pages below them | Most websites, e-commerce, university sites |
| **Webbed / network** | Any page links to any page | Wikipedia |
| **Hybrid** | Mix of above | Large portals |
```
Linear:  [Home] -> [Page 1] -> [Page 2] -> [Page 3]

Tree:            [Home]
               /   |    \
         [About] [Products] [Contact]
                  /     \
             [Mobile]  [Laptop]
```

### HTML vs XML
| HTML | XML |
|---|---|
| **Displays** data | **Stores/transports** data |
| Fixed, predefined tags | User-defined tags |
| Not case-sensitive, forgiving | Case-sensitive, strict (must be well-formed) |
| Some closing tags optional | Every tag must close |
- Advantage of XML: it describes data, so it suits using a **web page as a front end to a database** and data exchange.
- **XSLT** transforms XML into HTML/other XML; XSLT processors are **context-oriented** (each rule is evaluated relative to the current matched node).

### Role and limits of HTML + CSS only
- **Role:** HTML gives the structure/content; CSS gives layout, colours, fonts, responsiveness.
- With only HTML + CSS you can build **static** sites: portfolios, brochure sites, landing pages, documentation.
- **Limitations:** no database, no login, no server-side processing, no real interactivity (calculations, validation need JavaScript), content must be edited by hand, cannot handle forms by itself.

```mermaid
flowchart TD
    H["html - root"] --> He["head - metadata"]
    H --> B["body - visible content"]
    B --> S1["header, nav"]
    B --> S2["article, section"]
    B --> S3["footer"]
```
Semantic HTML5 tags let the page's own markup describe its structure, instead of relying entirely on generic, meaningless `<div>` boxes.

### Common exam traps & quick MCQ facts
- Root tag = **`<html>`**; paragraph = **`<p>`**; button = **`<button>`** (or `<input type="button">`).
- Unordered list = **`<ul>`**; ordered = **`<ol>`**; list item = `<li>`.
- Linking documents = **hyperlink** (`<a href>`).
- URL = **Uniform** Resource Locator (not "Universal").
- First search engine = **Archie** (1990).
- Newest HTML version = **HTML5**.
- Password hiding attribute = **type** (`type="password"`).
- Scrolling text = **`<marquee>`** (non-standard).
- Browser converts/renders HTML documents.
- `<img>`, `<br>`, `<hr>`, `<input>` are **empty** tags.
- Comment = `<!-- ... -->`.
- localStorage = no expiry; sessionStorage = tab only; both ~5 MB.
- Canvas = raster + JS; SVG = vector + XML.
- Browser order: **DNS → TCP → HTTP request → HTTP response**.
- One page + one image: **2 HTTP requests**, one TCP connection is enough (persistent).
- XSLT processors = **context oriented**.

### How to answer the previous questions
- **Root tag / ul / p / button / hyperlink / URL full form / HTML5 / marquee / type=password (MCQ)** → see quick facts.
- **"What is HTML image tag?" / "Write code to show an image and a URL"** → `<img src alt>` + `<a href>` code block above.
- **"What is URL? Example"** → definition + labelled URL diagram.
- **"Write HTML code for this table/list"** → follow the table/list method; use colspan/rowspan, nested `<ul>`/`<ol>` with `type`.
- **"HTML page with hyperlink, ordered list, unordered list, form (text box, check box, option button)"** → combine the list code + form code (radio = option button).
- **"What is an HTML element?"** → opening tag + content + closing tag; attributes; empty elements.
- **"Structure of an HTML page / minimum tags / comments"** → skeleton code + `<!-- -->`.
- **"Static vs dynamic website / web design"** → GfG comparison table.
- **"Parts of a website" / "Web portal and web hosting, need of hosting"** → domain, hosting, pages, database; hosting definition and reasons.
- **"Linear vs tree website structure"** → structures table + ASCII drawings.
- **"HTML and CSS — role and limitations"** → role/limits section.
- **"header, footer, section, article" / "HTML5 media tags" / "div tag"** → semantic section, media list, div example.
- **"Canvas vs SVG" / "localStorage vs sessionStorage"** → the two tables.
- **"XML advantage over HTML" / "XSLT processors"** → HTML vs XML section.
- **"Page with one embedded image" / "browser–server action order"** → browser-loading section.

*Source (GfG): HTML5 Semantics, HTML Cheat Sheet - A Complete HTML Guide — https://www.geeksforgeeks.org/html/html5-semantics/, https://www.geeksforgeeks.org/html/html-cheat-sheet/ ; Static vs dynamic web pages — https://www.geeksforgeeks.org/html/difference-between-static-and-dynamic-web-pages/ ; SVG vs Canvas — https://www.geeksforgeeks.org/html/difference-between-svg-and-html-5-canvas/ ; HTML Tables — https://www.geeksforgeeks.org/html/html-tables/ ; HTML Forms — https://www.geeksforgeeks.org/html/html-forms/ ; localStorage/sessionStorage (search summary) — https://www.geeksforgeeks.org/javascript/localstorage-and-sessionstorage-web-storage-apis/. URL breakdown, website structures, web portal, hosting types and HTML dates are (not from GfG).*

**Previous MCQ questions:**
- **Which of the following is the root tag of the HTML document?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*
- **How to create an unordered list (a list with the list items in bullets) in HTML?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*
- **What is the popular way to linking many documents?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **URL stands for–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*
- **XSLT processors evaluate each statement in the context of the match that has been made. That is, XSLT processors are:** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*
- **Suppose you are using an HTML browser at a client machine C to access a static HTML webpage hosted in a HTTP server S. The page contains exactly one static embedded image which also resides at S. Assuming no web caching which of the following is correct when you load the webpage along with the embedded image?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*
- **Which one is the first search engine?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)]*
- **The newest version of HTML is:** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*
- **When a web browser interacts with a web server, the following actions take place?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*
- **Which HTML attribute is used to hide characters of an input password?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)]*
- **Which of the followings is not a built-in HTML tag?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 157 (ET: DU)]*
- **Which of the following converts the documents written by HTML?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*
- **A nonstandard HTML extension that causes scrolling text to appear as pan of a Web page is-** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)]*
- **Which of the following tags is used to create a paragraph in HTML?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*
- **One advantage of XML compared to HTML is ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*

**Previous Written questions:**
- **What is HTML Image tag?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **What is URL? Give an Example.** *[BKSP Assistant Programmer 13.07.2024 compact it 1457 (ET: N/A)]*
- **(খ) নিচের টেবিলটি তৈরি করার জন্য HTML কোড লিখুন :** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 413 (ET: N/A)]*
- **একটি ওয়েবসাইটের (Website) কয়টি অংশ থাকে এবং কী কী?** *[সাধারণ জ্ঞান: বিজ্ঞান ও প্রযুক্তি, বিষয় কোড: ১০৪, মান: ৪০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **(ক) ওয়েব ডিজাইন কী? স্ট্যাটিক ও ডায়নামিক ওয়েবসাইটের পার্থক্য ব্যাখ্যা করুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **What is the popular way of linking many documents?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **Which tag is used for creating button in html?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **(ক) HTML Element কী? উদাহরণসহ বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 607 (ET: N/A)]*
- **(খ) Static ও Dynamic ওয়েবসাইটের মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 607 (ET: N/A)]*
- **অথবা, (ক) উদাহরণসহ HTML webpage এর গঠন ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 608 (ET: N/A)]*
- **(খ) নিচের লিস্টটি তৈরি করার জন্য HTML কোড লিখুন :** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 609 (ET: N/A)]*
- **অথবা, নিম্নোক্ত উপাদানগুলোসহ একটি HTML page লিখুন। Hyperlink, Ordered list, Unordered list, Form (Tent box, Check box, Option Button).** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 623 (ET: N/A)]*
- **(ক) HTML এবং CSS কী? সংক্ষেপে ব্যাখ্যা করুন। শুধুমাত্র HTML এবং CSS ব্যবহার করে Web Site তৈরির ক্ষেত্রে সীমাবদ্ধতা আলোচনা করুন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 705 (ET: N/A)]*
- **(খ) Static Web Page এবং Dynamic Web Page এর মধ্যে পার্থক্য আলোচনা করুন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 705 (ET: N/A)]*
- **(ক) কোন প্রতিষ্ঠানের Web page development এ HTML এবং CSS এর ভূমিকা কি? শুধুমাত্র HTML এবং CSS ব্যবহার করে কোন ধরনের Web Page Development করা যেতে পারে?** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 771 (ET: N/A)]*
- **(ii) HTML ও CSS কী?** *[BPSC Assistant Network Engineer 2020 compact it 950-951 (ET: N/A)]*
- **একটি Image ও একটি Web site URL HTML প্রদর্শন করার জন্য প্রয়োজনীয় code লিখুন?** *[BPSC Assistant Maintenance Engineer (ICT) 2020 compact it 1022 (ET: N/A)]*
- **Write down the description of `<header>`, `<footer>`, `<section>` and `<article>` tag of new HTML5.** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1057 (ET: AUST)]*
- **(ক) Web portal ও Web hosting কী? Web hosting এর প্রয়োজনীয়তা ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1089-1090 (ET: N/A)]*
- **(ক) Web site কি? Linear/Sequential structure and Tree/Hierarchical structure সচিত্র বর্ণনা করুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1091 (ET: N/A)]*
- **(খ) নিচের টেবিলটি তৈরি করার জন্য HTML কোড লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1091 (ET: N/A)]*
- **(b) Explain `<div>`.............`</div>` tag of HTML with an example.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1143-1144 (ET: N/A)]*
- **Write HTML5 media tags name.** *[Probashi Kallyan Bank Programmer 2019 compact it 1158 (ET: AUST)]*
- **Write down the proper use of these semantics in HTML-`<header>`, `<footer>`, `<article>` and `<section>`.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162 (ET: N/A)]*, *[Agrani Bank Ltd. Officer (ICT) 2017 compact it 1224 (ET: N/A)]*
- **Write down the name of some HTML5 media tag.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162 (ET: N/A)]*
- **What is canvas HTML? What is difference between HTML canvas and SVG?** *[Investment Corporation Bangladesh Assistant Programmer 2017 compact it 1216 (ET: N/A)]*
- **What are the uses of `<header>`, `<article>`, `<section>` and `<footer>` in html?** *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1217 (ET: N/A)]*
- **What is HTML Canvas? Differentiate between canvas and SVG.** *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1219 (ET: N/A)]*
- **What is local Storage and session Storage in HTML5?** *[Agrani Bank Ltd. Officer (ICT) 2017 compact it 1224 (ET: N/A)]*
- **What are the minimum HTML Tags is used web pages? How can your comments at web pages so that browser not read this?** *[Bangladesh Bank Assistant Programmer 2016 compact it 1266 (ET: N/A)]*

## JavaScript & jQuery (DOM, AJAX, Validation) (8, 16)

**JavaScript** makes a web page interactive by running code directly in the browser; **jQuery** is a popular library that makes common JavaScript tasks — especially working with the page's structure — much shorter to write.

### What is JavaScript? (simple first)
- HTML = structure, CSS = look, **JavaScript (JS) = behaviour** (react to clicks, check forms, change the page, talk to the server).
- JS is a **scripting language**: a script is a program or sequence of instructions that is **interpreted or carried out by another program** (the browser's JS engine, e.g. V8 in Chrome), not compiled to machine code first.
- JS runs on the **client side** (in the browser). PHP, ASP.NET, JSP run on the **server side**. (Node.js lets JS run on servers too.)
- Created by **Brendan Eich** at Netscape in **1995**; standard name **ECMAScript** *(not from GfG)*. JavaScript is **not** Java.

### Where to put JavaScript in HTML
JS code goes inside the **`<script>`** tag — in the `<head>`, in the `<body>`, or in an **external file**.
```html
<head>
  <script>  function hi() { alert("Hi"); }  </script>       <!-- internal, in head -->
  <script src="bankScript.js"></script>                       <!-- external file -->
</head>
<body>
  <button onclick="hi()">Click</button>                        <!-- inline event -->
  <script> document.write("Hello World"); </script>           <!-- in body -->
</body>
```
- Put scripts at the **end of body** or use `defer` so the page loads first *(not from GfG)*.
- Loading a script named "bankScript" **using JS itself** (dynamic loading):
```javascript
var s = document.createElement("script");   // make a new <script> element
s.src = "bankScript.js";                     // point it at the file
document.head.appendChild(s);                // add it -> browser downloads and runs it
```

### Basics of the language
```javascript
var a = 10;          // function-scoped, can be re-declared (old style)
let b = 20;          // block-scoped, can be changed
const PI = 3.14;     // block-scoped, cannot be re-assigned
let arr = ['a', 'b', 'c'];            // ARRAY uses square brackets
let obj = { name: "Rahim", age: 25 }; // OBJECT uses key: value pairs in braces
document.write("Hello World");        // writes into the page
console.log("debug");                 // writes to the browser console
alert("Saved!");                      // popup box
```
- `var a = {'a','b','c'}` is **invalid** — braces need `key: value`; a list of values needs `[ ]`.
- Data types: Number, String, Boolean, Undefined, Null, Object, Symbol, BigInt.
- `"3" + "4"` → **"34"** (string concatenation). `"3" * "4"` → 12 (converted to numbers). `3 + "4"` → "34".
- `==` compares value after type conversion (`"5" == 5` true); `===` compares value **and** type (`"5" === 5` false).

### The DOM (Document Object Model)

The browser represents the whole page as a **tree of objects**, which JavaScript can read and change — this is how a script updates what's on screen without reloading the page.
```
document
  └─ html
      ├─ head ─ title
      └─ body
          ├─ h1
          └─ div#myDiv ─ "text"
```
```javascript
document.getElementById("myDiv").innerHTML = "New text";   // change content
document.getElementById("myDiv").style.color = "red";       // change style
```

#### Selecting elements
| Method | Returns |
|---|---|
| `document.getElementById("id")` | One element with that id |
| `document.getElementsByClassName("c")` | Collection of elements with the class |
| `document.getElementsByTagName("p")` | Collection of `<p>` elements |
| `document.querySelector("#id .c")` | First element matching a CSS selector |
| `document.querySelectorAll("p")` | All matching elements |

#### Changing content, value, attributes and style (GfG)
```javascript
var el = document.getElementById("demo");
el.innerHTML   = "<b>Bold</b> text";   // sets HTML (tags are rendered)
el.textContent = "<b>Bold</b> text";   // sets plain text (tags shown as text)
document.getElementById("name").value = "Karim";        // change an INPUT's value
document.getElementById("image").setAttribute("src", "new-image.jpg"); // change attribute
document.getElementById("image").src = "new-image.jpg";                 // same, shorter
el.getAttribute("class");  el.removeAttribute("title");
el.style.color = "red";  el.style.cssText = "color: blue; font-size: 18px;";
el.classList.add("active"); el.classList.remove("active"); el.classList.toggle("active");
var p = document.createElement("p"); p.textContent = "New"; el.appendChild(p); // add element
p.remove();                                                                     // delete element
```
- "Display element by id": `document.getElementById("x").style.display = "block";` (hide: `"none"`), or read its content with `.innerHTML`.

#### Events
`onclick`, `onchange`, `onsubmit`, `onload`, `onmouseover`, `onkeyup`, `onfocus`.
```javascript
document.getElementById("btn").addEventListener("click", function () {
    alert("Clicked!");
});
```

### Opening a new window/tab
```html
<a href="http://www.example.com" target="_blank">new window/tab</a>
```
`window.open("http://www.example.com", "_blank");` does the same in JS. The underscore in `_blank` is required.

### Hoisting (GfG)
- **Definition:** JavaScript moves **declarations** of variables, functions and classes to the **top of their scope** during the compile phase. Only declarations are hoisted, **not initialisations**.
```javascript
console.log(a);   // undefined  (var is hoisted and set to undefined)
var a = 5;

console.log(b);   // ReferenceError: Cannot access 'b' before initialization
let b = 10;       // let/const are hoisted but stay in the Temporal Dead Zone (TDZ)

greet();          // "Hello"  -> function declarations are hoisted completely
function greet() { console.log("Hello"); }

hello();          // TypeError: hello is not a function
var hello = function () { console.log("Hi"); };  // only the var is hoisted
```
- **TDZ** = time between entering the scope and the `let/const` line; any access throws ReferenceError.
- Classes are hoisted but also in the TDZ.
| Declared with | Hoisted? | Value before the line |
|---|---|---|
| `var` | Yes | `undefined` |
| `let` / `const` | Yes (TDZ) | ReferenceError |
| function declaration | Yes, fully | Callable |
| function expression (`var f = function`) | Only the var | TypeError when called |

### Closure (GfG)
- **Definition:** a closure is a **function together with its lexical environment**, so an inner function can still use the outer function's variables **after the outer function has finished**.
- **Lexical scope** = what a function can see depends on **where it is written**, not where it is called.

```javascript
// Hoisting: variable/function DECLARATIONS are moved to the top of their
// scope before code runs, though the ASSIGNMENT stays where it is
console.log(x);    // undefined, NOT an error -- x is "hoisted"
var x = 5;

// Closure: an inner function REMEMBERS the variables of its outer
// function, even after the outer function has finished running
function outer() {
    let count = 0;
    return function() { count++; return count; };   // remembers "count"
}
const counter = outer();
counter();   // 1
counter();   // 2
```
- `count` cannot be changed from outside → **data privacy / encapsulation**.
- Uses: private variables, module pattern/IIFE, callbacks, `setTimeout`, event handlers.
- Drawbacks: extra memory (possible leaks); the **loop trap** — with `var` in a loop, all closures share one variable (prints 3 3 3); use `let` to fix.
```
"3" + "4"    -> "34"   (string concatenation, NOT addition, since + on two
                        strings joins them)
```

### jQuery basics

```javascript
$("#myDiv").html("New text");     // jQuery equivalent - much shorter
$("p").css("color", "blue");       // change EVERY <p> at once
$("#btn").click(function() { ... }); // attach a click HANDLER
```
- jQuery simplifies DOM selection/manipulation, event handling, animations, and — especially — AJAX calls, compared to writing plain JavaScript.
- `$` = the jQuery function; selectors are CSS selectors: `#id`, `.class`, `tag`.
- Wait for the page: `$(document).ready(function(){ ... });`
- Include it: `<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>` *(version: not from GfG)*.
| Task | Plain JS | jQuery |
|---|---|---|
| Set text | `document.getElementById("d").innerHTML = "Hi"` | `$("#d").html("Hi")` |
| Read input | `document.getElementById("e").value` | `$("#e").val()` |
| Change attribute | `el.setAttribute("src","a.png")` | `$("#img").attr("src","a.png")` |
| Hide | `el.style.display="none"` | `$("#d").hide()` |

### AJAX (Asynchronous JavaScript and XML)

Lets a page fetch new data from the server **in the background**, without reloading the whole page. Example: Google search suggestions, "load more" comments, checking whether a username is free.

#### Working procedure (GfG, five steps)
1. An **event** happens on the page (click, key press).
2. JavaScript creates an **XMLHttpRequest** object.
3. The object **sends a request** to the server.
4. The **server processes** it and sends back a response (text, HTML, XML or JSON).
5. JavaScript **reads the response** and **updates part of the page** — no full reload.

```mermaid
flowchart LR
    U["User event"] --> X["Create XMLHttpRequest"]
    X --> R["Send request to server"]
    R --> S["Server processes, sends response"]
    S --> J["JS reads response"]
    J --> D["Update part of page via DOM"]
```

```javascript
var req = new XMLHttpRequest();
req.open("GET", "data.php", true);       // true = asynchronous
req.onreadystatechange = function () {
  if (req.readyState === 4 && req.status === 200) {   // 4 = done, 200 = OK
    document.getElementById("result").innerHTML = req.responseText;
  }
};
req.send();
```
- **readyState**: 0 not initialised, 1 connection established, 2 request received, 3 processing, **4 finished and response ready**.
- Modern alternative: `fetch("data.php").then(r => r.text()).then(t => ...)` *(not from GfG)*.

#### jQuery AJAX methods
```javascript
$.ajax({
    url: "data.php",
    method: "GET",
    success: function(response) { $("#result").html(response); },
    error: function() { alert("Failed"); }
});

$.get("data.php", function(data) { $("#result").html(data); });   // shortcut for a GET request
$("#result").load("data.php");     // load() is called ON an element: loads a URL's
                                    //   content straight into that element
```

| Method | Purpose |
|---|---|
| `$.ajax()` | Full control — any HTTP method, headers, error handling, sync or async |
| `$.get()` | Shortcut for a simple GET request; you handle the data in a callback |
| `$(selector).load()` | Fetches HTML/text and inserts it directly into the selected element |
- Rule of thumb: **ajax = most flexible**, **get = GET only, simpler**, **load = simplest, puts result straight into an element**. (`$.post()` is the POST shortcut.)

### Form validation examples

```javascript
function validateEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}
```
- A regular expression (regex) checks the email has the shape `text@text.text`, with no spaces — a common validation pattern.
- Regex quick key: `^` start, `$` end, `[A-Z]` one capital letter, `\d` one digit, `{8}` exactly 8 times, `+` one or more, `\s` space, `[^...]` not these.

#### jQuery email validation
```html
<input type="text" id="email"> <button id="chk">Check</button> <span id="msg"></span>
<script>
$("#chk").click(function () {
  var email = $("#email").val().trim();
  var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  $("#msg").text(ok ? "Valid email" : "Invalid email")
           .css("color", ok ? "green" : "red");
});
</script>
```

#### Customer number = 3 uppercase letters + district code + 8 digits
(Assuming the district code is 2 digits, e.g. `DHA01` + 8 digits → `DHA0112345678`.)
```javascript
function validateCustomer(no) {
  var pattern = /^[A-Z]{3}\d{2}\d{8}$/;   // 3 capitals, 2-digit district, 8 digits
  if (pattern.test(no)) { return "Valid customer number"; }
  else { return "Invalid customer number"; }
}
console.log(validateCustomer("DHA0112345678"));  // Valid customer number
console.log(validateCustomer("dha0112345678"));  // Invalid (lowercase)
```

#### NID validity (Bangladesh NID has 10, 13 or 17 digits — not from GfG)
```javascript
function checkNID(nid) {
  if (/^\d+$/.test(nid) && (nid.length === 10 || nid.length === 13 || nid.length === 17)) {
    return "Valid NID";
  } else {
    return "Invalid NID";
  }
}
console.log(checkNID("1234567890"));   // Valid NID
console.log(checkNID("12345abc90"));   // Invalid NID
```

#### if-else with output (typical "complete the code" question)
```javascript
var marks = 72, grade;
if (marks >= 80)      grade = "A+";
else if (marks >= 70) grade = "A";
else if (marks >= 60) grade = "A-";
else                  grade = "F";
document.write("Marks: " + marks + ", Grade: " + grade);  // Marks: 72, Grade: A
```

#### "HTML + JavaScript for a box" (input + button + result)
```html
<div style="border:1px solid #333; padding:10px; width:250px;">
  <input type="number" id="n1"> + <input type="number" id="n2">
  <button onclick="add()">Sum</button>
  <p id="out"></p>
</div>
<script>
function add() {
  var a = Number(document.getElementById("n1").value);
  var b = Number(document.getElementById("n2").value);
  document.getElementById("out").innerHTML = "Result: " + (a + b);
}
</script>
```
- `Number()` converts text to a number; without it `"2" + "3"` gives "23".

```mermaid
flowchart LR
    E["User event - click, submit"] --> J["JavaScript / jQuery handler"]
    J --> D["Modify the DOM (update page)"]
    J -->|"AJAX"| S["Server - fetch new data"]
    S --> D
```
The DOM is the shared target both plain JavaScript and jQuery ultimately update — jQuery just gives a shorter syntax for doing the same underlying job.

### Client-side vs server-side scripting
| Client-side (JavaScript) | Server-side (PHP, ASP.NET, JSP, Node.js) |
|---|---|
| Runs in the browser | Runs on the web server |
| Code visible to user | Code hidden from user |
| Fast UI feedback, validation | Database access, security checks, business logic |
| Cannot be trusted alone for security | Final validation must be here |

### Common exam traps & quick MCQ facts
- JS goes inside **`<script>`**, in **head or body** (both).
- `"3" + "4"` = **"34"**.
- Open new tab: `target="_blank"` (with underscore).
- Array = `[ ]`, object = `{ key: value }`; `var a = {'a','b','c'}` is **not** valid.
- **JavaScript** runs on the client; PHP/ASP.NET on the server.
- Script = instructions interpreted by **another program**.
- `document.write("Hello World")` prints in the page; `echo` is PHP; `Response.Write` is ASP.
- `getElementById` returns **one** element; `getElementsByClassName` returns a **collection**.
- `innerHTML` renders tags; `textContent` does not.
- `var` hoisted as **undefined**; `let/const` → **ReferenceError** (TDZ).
- AJAX success check: **readyState 4** and **status 200**.
- `load()` is called on a jQuery **element**, `$.get()`/`$.ajax()` are called on `$`.
- AJAX = **Asynchronous JavaScript and XML** (data can also be JSON).

### How to answer the previous questions
- **Where to place JS / which tag / Hello World syntax / client-side language / script definition (MCQ)** → see quick facts.
- **"jQuery for email validation" / "JS for NID validity" / "customer number validation"** → regex examples above; explain each regex part.
- **"Explain hoisting"** → definition + var/let/function examples + TDZ table.
- **"What is closure? Example"** → definition + counter example + uses.
- **"Display element by id" / "change value of an element" / "change attribute via DOM"** → `getElementById` + `.innerHTML`, `.value`, `setAttribute` / `.style.display`.
- **"Difference among $.ajax(), $.get(), $.load()"** → method table + code for each.
- **"Working procedure of AJAX"** → five steps + flowchart + XMLHttpRequest code with readyState.
- **"Load bankScript using JS"** → `<script src>` or `createElement("script")` code.
- **"if-else code to produce output" / "HTML + JS for a box"** → if-else grade example and input-button-result box; adapt to the given output.

*Source (GfG): JavaScript DOM Manipulation, jQuery Tutorial — https://www.geeksforgeeks.org/javascript/how-to-manipulate-dom-elements-in-javascript/, https://www.geeksforgeeks.org/jquery/jquery-tutorial/ ; JavaScript Hoisting — https://www.geeksforgeeks.org/javascript/javascript-hoisting/ ; Closure in JavaScript — https://www.geeksforgeeks.org/javascript/closure-in-javascript/ ; AJAX methods in jQuery (search summary) — https://www.geeksforgeeks.org/jquery/what-are-various-methods-to-make-ajax-request-in-jquery/ ; Ajax introduction (search summary) — https://www.geeksforgeeks.org/javascript/ajax-introduction/. NID length rule, script placement tip, fetch(), history are (not from GfG).*

**Previous MCQ questions:**
- **Where can JavaScript code be placed in an html page?** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*
- **What is the value of variable x after the following statement is executed in JavaScript var x2= "3" + "4" ?** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*
- **Which is correct to open new window/tab of browser?** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*
- **Which is the correct variable declaration in JavaScript?** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*
- **Which one does run on client side?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)]*
- **A script is a ________** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*
- **What is the correct JavaScript syntax to view "Hello World"?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*
- **Inside which HTML element do we put the JavaScript?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*

**Previous Written questions:**
- **Jquery for email validation** *[DPDC Assistant Engineer (CSE) 17.10.2025 compact it 1453 (ET: N/A)]*
- **Write Javascript code to check NID validity?** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1359 (ET: BUET)]*
- **Which tag is used to write JavaScript in html?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **Write Javascript function to validate a customer number where the customer number in 3 uppercase letter and district code followed by 8 digits.** *[BICIC Assistant Programmer 2022 compact it 630 (ET: BUET)]*
- **Write HTML and Javascript code of following box.** *[EGCB Assistant Engineer (CSE) 2022 compact it 716 (ET: BUET)]*
- **Explain hoisting in JavaScript?** *[BIWTA; Assistant Programmer 25.11.2022 compact it 761 (ET: N/A)]*
- **Display element by id in JavaScript?** *[BIWTA; Assistant Programmer 25.11.2022 compact it 762 (ET: N/A)]*
- **if-else ব্যবহার করে Javascript দিয়ে নিচের কোডটি সম্পন্ন কর, যেন Output ডান পাশের মত আসে।** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 865 (ET: BUET)]*
- **Differentiate among $.ajax(), $.get() and $.load() function of jQuery with necessary example.** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1058 (ET: AUST)]*, *[Probashi Kallyan Bank Programmer 2019 compact it 1158 (ET: AUST)]*
- **How do you change the value of a HTML element using HTML DOM?** *[Combined 5 Banks Assistant Maintenance Engineer 2019 compact it 1058 (ET: AUST)]*
- **Difference among $.ajax(), $.load() and $.get().** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162 (ET: N/A)]*
- **How to change html attribute through html DOM?** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1163 (ET: N/A)]*, *[Investment Corporation Bangladesh Assistant Programmer 2017 compact it 1216 (ET: N/A)]*
- **Suppose you've a javaScript code name as “bankScript” write the code for loading in HTML using JS.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 compact it 1173 (ET: N/A)]*
- **What is closure in JavaScript? Explain with an example?** *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1217 (ET: N/A)]*
- **Difference among $.ajax(), $.load(), $.get().** *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1217 (ET: N/A)]*
- **What is the working procedure of AJAX?** *[Agrani Bank Ltd. Senior Officer (IT) 2017 compact it 1221-1222 (ET: N/A)]*

## Web Services & APIs (SOAP vs REST, JSON/XML) (6, 9)

A **Web Service** lets two applications talk to each other over a network; an **API** (Application Programming Interface) is the defined set of rules for how they may do so.

### REST vs SOAP

```
REST (Representational State Transfer)
     An ARCHITECTURAL STYLE (not a strict protocol), using standard HTTP
     methods (GET, POST, PUT, DELETE) on resources identified by URLs.
     Data is usually exchanged as JSON (sometimes XML).
     Lightweight, fast, simple to build.

SOAP (Simple Object Access Protocol)
     A strict, formal MESSAGING PROTOCOL, always using XML, with rules
     defined by a WSDL (Web Services Description Language) document.
     Heavier, but works across very different platforms/languages, and
     has built-in error handling and security standards.
```

| Point | REST | SOAP |
|---|---|---|
| Type | Architectural style | Strict protocol |
| Data format | JSON (usually), or XML | XML only |
| Speed/weight | Lightweight, fast | Heavier, slower |
| Learning curve | Simple | Steep |
| Used by | Twitter, GitHub, Stripe APIs | Legacy enterprise/banking systems |

### What an API is, with an example

```
API = a defined set of rules letting one piece of software request a
      service or data from another, without needing to know its
      internal implementation.
```
```
GET  https://api.example.com/users/42     -> retrieve user 42's data
POST https://api.example.com/users          -> create a new user
```

### JSON vs XML

```
JSON (JavaScript Object Notation)  : lightweight, key-value text format
     { "name": "Rahim", "age": 25 }
     Easy for both humans and machines to read; the modern default for APIs

XML (eXtensible Markup Language)    : tag-based, more verbose
     <user><name>Rahim</name><age>25</age></user>
     Self-describing; still used where strict validation (via schemas) or
     legacy compatibility (SOAP) is needed
```

### Why REST's advantages matter

```
Stateless    : each request carries everything needed to understand it;
              the server doesn't need to remember previous requests
Cacheable      : responses can be CACHED, reducing repeated server load
Uses standard HTTP  : any HTTP client (a browser, curl, any language's
              library) can call a REST API with no special tooling
```

```mermaid
flowchart LR
    C[Client] -->|"GET /users/42"| R[REST API]
    R -->|JSON response| C
    C2[Client] -->|XML SOAP envelope| S[SOAP Service]
    S -->|XML SOAP envelope| C2
```
REST speaks the web's own native language (plain HTTP + JSON); SOAP wraps everything in a formal XML envelope, trading simplicity for stricter, more formal guarantees.

*Source (GfG): REST API vs SOAP API — https://www.geeksforgeeks.org/websites-apps/difference-between-rest-api-and-soap-api/*

**Previous MCQ questions:**
- **Between a client and a web server, which of the following used for inspecting the data that is sent from the client to the web server and blocking attacks such as SQL injection?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*
- **Which one of the following statements with respect to REST API is false?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*
- **Which is the lightweight message format?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*
- **Which one is modern light weight message exchange format?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*
- **Which one is modern lightweight message exchange format?** *[Combined Bank Maintenance Engineer 2018 compact it 224 (ET: N/A)]*
- **Which one is modern lightweight message exchange format?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)]*

**Previous Written questions:**
- **What are SOAP and RESTful APIs? Discuss the differences between them in terms of architecture, format, and usage.** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 223]]*
- **What are SOAP and RESTful APIs in web services? State one main difference between SOAP and REST in terms of how they exchange data.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1426 (ET: E-Zone)]*
- **What is API?** *[BCC Assistant Programmer 18.10.2025 compact it 1442 (ET: BCC)]*
- **What is an API?** *[BBA Assistant Programmer 12.07.2025 compact it 1432 (ET: BUET)]*
- **Write difference between REST API and SOAP API.** *[BKSP Assistant Programmer 13.07.2024 compact it 1460 (ET: N/A)]*
- **What is API? Explain with example.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 679 (ET: N/A)]*
- **What is the two prime advantages of RESTful API?** *[Pubali Bank Limited; Assistant Engineer (SD) 2022 compact it 756 (ET: N/A)]*
- **What is API?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 865 (ET: BUET)]*
- **What is SOAP?** *[Bangladesh Bank Assistant Programmer 2019 compact it 1157 (ET: DU)]*

## HTTP Protocol, Cookies & Sessions (5, 10)

**HTTP (HyperText Transfer Protocol)** is the protocol browsers and servers use to exchange web pages and data.

### GET vs POST

```
GET   : requests data; parameters are appended to the URL, VISIBLE and
        limited in length; can be CACHED and BOOKMARKED; used to READ
POST    : sends data in the request BODY, not visible in the URL; no
        practical size limit; NOT cached by default; used to CREATE/
        SUBMIT (e.g. a login form, a file upload)
```

### HTTP status codes

```
1xx  Informational   : request received, still processing
2xx  Success           : 200 OK — the request succeeded
3xx  Redirection         : 301/302 — the resource has moved
4xx  Client Error          : 400 Bad Request, 401 Unauthorized,
                            403 Forbidden, 404 Not Found
5xx  Server Error            : 500 Internal Server Error, 503 Service
                            Unavailable
```

| Code | Meaning |
|---|---|
| 200 | OK — request succeeded |
| 403 | Forbidden — server understood, but refuses to allow it |
| 404 | Not Found — the resource doesn't exist |
| 500 | Internal Server Error — something broke on the server |
| 503 | Service Unavailable — server temporarily can't handle the request (overloaded/down for maintenance) |

### How a URL turns into a page — the steps

```
1. DNS lookup    : the browser resolves the domain name to an IP address
2. TCP connection  : the browser opens a connection to that server
3. HTTP request      : the browser sends a GET request for the page
4. HTTP response       : the server sends back the HTML (and further
                        requests follow for each embedded resource — an
                        image, a stylesheet — each needing its own request,
                        though HTTP/1.1 can reuse the SAME TCP connection)
5. Rendering               : the browser parses and displays the page
```

### HTTP vs HTTPS

```
HTTP   : plain text — anyone intercepting the traffic can read it
HTTPS   : HTTP + TLS/SSL ENCRYPTION — data is scrambled in transit, so it
        cannot be read even if intercepted
```

### Stateless vs Stateful

```
HTTP itself is STATELESS : each request is independent; the server
     remembers NOTHING about previous requests from the same client
Cookies and sessions exist PRECISELY to add state on top of a
     stateless protocol
```

### Cookies vs Sessions

```
Cookie   : a small piece of data stored on the CLIENT (browser), sent
          back to the server with every request to that domain
Session    : data stored on the SERVER, linked to the client only by a
          unique session ID (itself usually stored in a cookie)
```

| Point | Cookie | Session |
|---|---|---|
| Stored where | Client (browser) | Server |
| Security | Less secure (client can view/edit it) | More secure |
| Lifetime | Can persist after the browser closes | Usually ends when the browser closes |
| Typical use | Remembering preferences, "remember me" | Login state, shopping cart |

```mermaid
flowchart LR
    B[Browser] -->|1 DNS lookup| D[DNS Server]
    B -->|2 TCP connect + 3 HTTP GET| S[Web Server]
    S -->|4 HTTP response| B
```
Every single page load repeats this same four-step dance — DNS, connect, request, response — even though the browser hides all of it behind one address bar.

*Source (GfG): What are HTTP Status Codes?, HTTP Cookies — https://www.geeksforgeeks.org/computer-networks/what-are-http-status-codes/, https://www.geeksforgeeks.org/http-cookies/*

**Previous MCQ questions:**
- **What does HTTP Status Code 500 indicate?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*
- **When we browse internet, browser store some data in the computer. We are talking about-** *[DESCO Assistant Engineer (CSE) 2016 compact it 257 (ET: N/A)]*
- **While browsing, internet browser stores some data in the computer. Which is called by?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*
- **Programs that is automatically loaded and operates as a part of browser ----** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)]*
- **Which of the following statements is true regarding Cookies?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)]*

**Previous Written questions:**
- **What do the following specific HTTP status codes mean? Write down the exact standard text phrase for each: (a) 200 (b) 403 (c) 503** [SO IT 25-07-2026]
- **Describe any two key differences between the HTTP GET and HTTP POST methods used for communication between a web browser and a web server.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*
- **6.7 What do the following specific HTTP status codes mean? Write down the exact standard text phrase for each: (a) 200 (b) 403 (c) 503** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **(ক) ফর্ম জমা দেয়ার পদ্ধতি GET এবং POST এর মধ্যে পার্থক্য কী, কখন কোন পদ্ধতি ব্যবহার করতে হয় উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 623 (ET: N/A)]*
- **What is cookie? What is its purpose?** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 637 (ET: N/A)]*
- **What is the difference between http and https?** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 648 (ET: BUET)], [BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 796 (ET: N/A)]*
- **(গ) URL কী? একটি URL ক্লিক করার পর Web Page Show করার পূর্ব পর্যন্ত যে কয়টি Step হয় সেগুলির নাম লিখুন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 compact it 705 (ET: N/A)]*
- **(c) Explain the difference between Stateless and Stateful protocols. Which type of protocol http is?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 885-886 (ET: N/A)]*
- **What is the difference between http session and http cookies?** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 911 (ET: BUET)]*
- **It is a small price of data stored on a user's computer by the web browser while browsing a website. What we are talking about?** *[Sadharan Bima Corporation Programmer/ AP/AME 2020 compact it 1002 (ET: DU)], [BSEC Assistant Director (MIS) 2021 compact it 938 (ET: IBA)]*

## PHP & Server-Side Scripting (9, 2)

**PHP (PHP: Hypertext Preprocessor)** is a widely used, open-source, **server-side** scripting language built specifically for web development, and can be embedded directly inside HTML.

### Client-side vs Server-side scripting

```
Client-side scripting   : runs in the USER's BROWSER (JavaScript). Fast
     response, since no server round-trip is needed, but the code is
     visible to the user, and it CANNOT directly reach the server's
     database or files.
Server-side scripting     : runs ON THE SERVER (PHP, Python, Java...),
     before the page is even sent to the browser. Can access databases
     and files securely, and the source code stays hidden from the user
     — but every action needs a round trip to the server.
```
```
Advantages of server-side scripting: direct, secure DATABASE access;
    business logic and source code stay HIDDEN from the client; consistent
    behaviour regardless of the user's browser
```

### PHP basics

```php
<?php
    $name = "Rahim";           // variables start with $
    echo "Hello, " . $name;     // . is the CONCATENATION operator
    $result = strlen($name);      // strlen() - number of characters
?>
```
```
Variable names : must start with a LETTER or underscore (never a digit)
                  -- $1age is INVALID, $_age and $age1 are valid
Concatenation    : the DOT (.) operator joins strings — NOT +, which is
                  arithmetic addition
Comparison         : != (or the equivalent <>) means "not equal"
```

### What PHP can do

```
Receive data submitted from HTML FORMS
Generate HTML content DYNAMICALLY (different output per request)
Connect to and query a DATABASE
Create and manage SESSIONS
Send and read COOKIES
```

### PHP frameworks

```
Laravel  : the most popular modern PHP MVC framework — routing, an ORM
          (database layer), templating, all built in
```

| Point | PHP (server-side) | JavaScript (client-side) |
|---|---|---|
| Runs on | The server | The browser |
| Sees the database directly | Yes | No (must go through an API) |
| Source visible to user | No — only the OUTPUT is sent | Yes — the code itself is downloaded |
| Needs a server round trip | Yes, for every script run | No, for logic already in the browser |

```mermaid
flowchart LR
    B[Browser sends request] --> S[Server runs PHP]
    S --> D[(Database)]
    S -->|generated HTML only| B
```
The browser never sees the PHP code itself — only the finished HTML that PHP generated, which is exactly why server-side logic stays hidden from the end user.

*Source (GfG): PHP Introduction, What is PHP and Why we use it? — https://www.geeksforgeeks.org/php/php-introduction/, https://www.geeksforgeeks.org/php/what-is-php-and-why-we-use-it/*

**Previous MCQ questions:**
- **Which is not a valid variable name in PHP?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*
- **Which of the followings is a Web Framework built with PHP?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*
- **What will be the output of the following PHP code? <?php "Hello World" ?>** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)]*
- **Which is correct for concatenation in PHP?** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*
- **Which is used for adding two or more string in PHP?** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*
- **Which of the following function returns the number of characters in a string variable?** *[Bangladesh Bank Assistant Programmer 2011 compact it 272 (ET: N/A)]*
- **PHP is widely used ________ scripting language that is especially suited for web development and can be embedded into html.** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*
- **Which of the following is not true?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*
- **How do you write a conditional statement for executing some statements only if "1" is not equal to 5?** *[Bangladesh Bank Assistant Programmer 2011 compact it 273 (ET: N/A)]*

**Previous Written questions:**
- **(খ) Client-side scripting এর তুলনায় Server-side scripting এর সুবিধাগুলো কী কী?** *[Software Assistant Programmer 13.10.2022 compact it 709 (ET: N/A)]*
- **(খ) PHP কি? Web Development এ Java Script এর প্রয়োজনীয়তা সম্পর্কে বিবরণ দিন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 771 (ET: N/A)]*

## Full Stack Web Development & Web Servers (5, 5)

**Full stack** web development covers everything from the browser-facing front end to the server-side back end and the database, tied together by **web servers** and **application frameworks**.

### Three-tier web architecture

```
Presentation Tier (Front End)   : the UI the user sees and interacts with
     — HTML, CSS, JavaScript, running in the browser
Application Tier (Middle/Logic)   : the SERVER-SIDE logic that processes
     requests, applies business rules — PHP, Java servlets, Node.js...
Data Tier (Back End)                : the DATABASE that stores and
     retrieves persistent data
```
```
Browser (Presentation) <--HTTP--> App Server (Logic) <--SQL--> Database (Data)
```
- Why three tiers, not one: each layer can be **scaled independently** — if traffic grows, add more web servers for the Presentation tier without touching the Data tier at all.

### Web servers vs application servers

```
Web server        : handles HTTP requests and serves STATIC content
                   (HTML, images, CSS) directly — Apache, Nginx
Application server  : runs the actual APPLICATION LOGIC, often invoked
                   through the web server — Apache Tomcat (Java servlets)
```
```
Apache      : one of the most widely used web servers, open source
Tomcat        : a Java servlet/application server, often paired with Apache
```

### What runs when a browser talks to a server

```
A Java servlet    : a small program that runs INSIDE the server's
                     container and generates the HTTP response — NOT the
                     same as a Java applet, which would run inside the
                     browser instead
```

### Content management and frameworks

```
CMS (Content Management System) : e.g. WordPress — lets non-technical
     users create/edit pages through an admin interface, without
     touching code directly; this makes a WordPress site DYNAMIC (content
     comes from a database, editable through the admin panel), not static
Application framework                : e.g. Laravel, Django, Spring —
     provides ready-made structure (routing, database access, templating)
     so developers don't rebuild the same scaffolding for every project
```

### What's needed to access a web-enabled application

```
A CLIENT device with a browser (or app)
NETWORK connectivity to reach the server
The APPLICATION itself, running on a server, reachable by URL
Often, AUTHENTICATION credentials to access private data
```

| Tier | Technology examples |
|---|---|
| Presentation | HTML, CSS, JavaScript |
| Application/Logic | PHP, Java (Servlets), Node.js, Laravel, Django |
| Data | MySQL, PostgreSQL, MongoDB |

```mermaid
flowchart LR
    P[Presentation Tier - Browser UI] <--> A[Application Tier - Server Logic]
    A <--> D[(Data Tier - Database)]
```
Splitting a web application into these three tiers is what lets a small site and a huge, high-traffic platform use the exact same basic architecture — just with more servers at whichever tier needs it.

*Source (GfG): Three-Tier Client Server Architecture in Distributed System, What is a web server - Working and Architecture — https://www.geeksforgeeks.org/computer-networks/three-tier-client-server-architecture-in-distributed-system/, https://www.geeksforgeeks.org/what-is-a-web-server-working-and-architecture/*

**Previous MCQ questions:**
- **Which of the following is not a web server?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*
- **What is invoked via HTTP on the Web server computer when it responds to requests from a user's Web browser?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*
- **Word Press can be called as ________** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)]*
- **What type of system is Cisco mail platform?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*
- **Where the application server is installed for the web server?** *[Pubali Bank Limited Officer (IT) 2012 compact it 269 (ET: N/A)]*

**Previous Written questions:**
- **Write appropriate program client and database using any language and a login page using ID and password. [Approximate Web page login code]** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 320 (ET: N/A)]*
- **(b) What are the resources you need to access a web enabled application?** *[BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 796 (ET: N/A)]*
- **Apache কোন ধরনের Server এক কথায় লিখ?** *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 compact it 866 (ET: BUET)]*
- **Discuss the necessary of using application framework in web application development.** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1053 (ET: BUET)]*
- **(b) Draw three tier architecture of web technology.** *[BPSC Assistant Programmer (ICT) 2019 compact it 1142 (ET: N/A)]*

## CSS & Styling (Inline, Internal, External) (1, 4)

**CSS (Cascading Style Sheets)** controls how HTML content actually looks — colours, fonts, spacing, layout.

### The three ways to add CSS

```
Inline CSS      : written DIRECTLY on one element, in its style attribute
                       <p style="color:red;">text</p>
                  Affects ONLY that single element; quick, but hard to
                  maintain across a whole site.

Internal CSS      : written inside a <style> block in the <head>
                       <style> p { color: red; } </style>
                  Affects the WHOLE current page only.

External CSS        : written in a SEPARATE .css file, linked in with
                       <link rel="stylesheet" href="style.css">
                  Affects EVERY page that links to it — the standard
                  choice for real, multi-page websites.
```

| Point | Inline | Internal | External |
|---|---|---|---|
| Scope | One element | One page | Every linked page |
| Maintainability | Poor | OK for a single page | Best — one place to update everything |
| Best for | Quick, one-off overrides | Small experiments, single pages | Real, multi-page sites |

### The CSS Box Model

Every HTML element is treated as a rectangular box made of four layers, from the inside out:
```
+-----------------------------------+
|             MARGIN                 |   <- space OUTSIDE the border,
|  +-------------------------------+  |      between this element and others
|  |           BORDER              |  |
|  |  +---------------------------+ |  |
|  |  |         PADDING           | |  |   <- space BETWEEN the content
|  |  |  +---------------------+  | |  |      and the border
|  |  |  |      CONTENT        |  | |  |
|  |  |  +---------------------+  | |  |
|  |  +---------------------------+ |  |
|  +-------------------------------+  |
+-----------------------------------+
```
```
Content   : the actual text/image
Padding    : space between content and border — INSIDE the box
Border      : the visible frame around the padding+content
Margin        : space OUTSIDE the border, separating this box from its neighbours
```
- Padding and margin are the pair most often confused: **padding is inside the border** (adds space *within* the element itself); **margin is outside the border** (adds space *between* this element and others).

### CSS frameworks

Pre-written CSS code providing a ready-made starting point, so a project doesn't rebuild common styling patterns from scratch.
```
Bootstrap   : the most widely used CSS framework — grid system, ready
             components (buttons, navbars, forms)
Tailwind CSS   : a "utility-first" framework — style directly in HTML
             using small, single-purpose classes
Bulma            : a modern, Flexbox-based framework
```

```mermaid
flowchart LR
    I[Inline - one element] --> Sc1[Narrowest scope]
    In[Internal - one page] --> Sc2[Medium scope]
    E[External - all linked pages] --> Sc3[Widest scope, best maintainability]
```
As the scope widens from inline to external, maintainability improves — changing one external stylesheet updates every page that links to it, instead of hunting through inline styles scattered across the whole site.

*Source (GfG): Difference between Inline, Internal and External CSS, CSS Box Model — https://www.geeksforgeeks.org/css/difference-between-inline-internal-and-external-css/, https://www.geeksforgeeks.org/css/css-box-model/*

**Previous MCQ questions:**
- **Which CSS property is used to set the thickness or boldness of the text?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*

**Previous Written questions:**
- **(ক) CSS কী? CSS এর প্রকারভেদসমূহ উদাহরণসহ আলোচনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 411 (ET: N/A)]*
- **What is CSS? What is CSS framework? Write down 3 CSS framework name?** *[BEPZA Programmer 03.11.2023 compact it 562 (ET: N/A)]*
- **(খ) CSS Box Model এ ‘Padding’ এবং ‘Margin’ এরিয়ার মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 623 (ET: N/A)]*
- **(খ) CSS কী? কতভাবে একজন Website develop কারী তার page-এ CSS ব্যবহার করতে পারে।** *[Software Assistant Programmer 13.10.2022 compact it 708 (ET: N/A)]*

## Web Security & Browser Same-Origin Policy (0, 2)

Browsers enforce strict rules about which web pages may access which resources, specifically to stop one malicious site from stealing another site's data.

### The Same-Origin Policy (SOP)

A browser security rule: a web page can only freely access resources (cookies, DOM content, data) that share its **exact same origin**.
```
Origin = Protocol + Host + Port

https://example.com:443   and   https://example.com:8080    -> DIFFERENT
    origins (different port)

https://example.com    and    http://example.com              -> DIFFERENT
    origins (different protocol)
```
- Why it matters: without SOP, a malicious page in one tab could freely read your logged-in banking session's data in another tab, just because both happen to be open in the same browser.

### CORS (Cross-Origin Resource Sharing)

A **controlled exception** to the Same-Origin Policy: a server can explicitly allow specific *other* origins to access its resources, using HTTP headers.
```
Access-Control-Allow-Origin: https://trusted-site.com
```
```
1. Browser sends the request, WITH an Origin header naming its own origin
2. Server checks if that origin is on its ALLOW list
3. If allowed, the server includes the Access-Control-Allow-Origin header
   in its response
4. Browser only lets the page's JavaScript read the response if that
   header matches
```

### Iframes and same-origin

An `<iframe>` embeds one page inside another. If the two frames come from **different origins**, JavaScript in one cannot freely read or control the content of the other — this is the Same-Origin Policy applied to frames specifically.
```
Frame A (your-bank.com) can safely be prevented from letting an embedded
Frame B (untrusted-ad-network.com) reach into A's content, and vice versa
— UNLESS the two frames' owners explicitly cooperate (e.g. via
postMessage(), a safe cross-origin messaging API)
```

| Point | Same-Origin Policy | CORS |
|---|---|---|
| Default behaviour | BLOCKS cross-origin access | N/A — it's the exception mechanism |
| Purpose | Protect user data by default | Allow SPECIFIC, trusted cross-origin sharing |
| Controlled by | The browser (always enforced) | The SERVER (opts in via headers) |

```mermaid
flowchart LR
    A[Page from origin A] -->|blocked by default| B[Resource on origin B]
    A -->|allowed, if B sends CORS header| B
```
The Same-Origin Policy's default is always "no" — CORS is simply the server's way of explicitly saying "yes, but only for these specific trusted origins."

### Clickjacking and frame-navigation policy

**Clickjacking (UI redressing):** an attacker hides a malicious page (or a specific button on it) behind — or inside — an invisible frame layered over a legitimate-looking page, tricking the user into clicking something they never intended to click.
```
Defences (GfG):
    X-Frame-Options header   : tells the browser whether the page is
                              allowed to be rendered inside a frame/iframe
                              at all (e.g. DENY, SAMEORIGIN)
    Content-Security-Policy    : the frame-ancestors directive names
                              exactly which origins may embed this page
    Frame-busting scripts         : older client-side JS tricks to detect
                              and escape being framed (fragile, largely
                              replaced by the header-based defences above)
```

**Frame-navigation policy (not from GfG — a browser security-course concept explaining WHY a specific SOP rule is safe, not itself a GfG page):** browsers must also decide when one frame (A) is allowed to **navigate** (redirect) another frame (B) to a new URL — not just read its content. The rule browsers settled on is the **descendant policy**: a frame may navigate another frame only if that frame is its own descendant (nested inside it).
- **Why this specific rule is safe:** frame A already fully controls every pixel inside the on-screen area it owns. So if frame B is drawn *inside* the region that A owns on the page, A could already remove B entirely and draw its own replacement content in that exact same space — the user would see no difference either way. Letting A also navigate B (instead of replacing it) therefore grants A no *new* power it didn't already have — this is sometimes called **"pixel delegation."**
- **Why it must be restricted to descendants:** if B sits **outside** the area A visually owns, A has no legitimate claim over those pixels — letting A navigate a same-page sibling or an unrelated top-level frame would let a malicious page silently replace another, unrelated site's content the user is looking at, which is exactly the **frame-navigation / clickjacking-style phishing attack** this policy exists to prevent.

```mermaid
flowchart TD
    A["Frame A"] -->|"owns this screen area"| B["Frame B, nested inside A"]
    A -->|"allowed to navigate B (descendant)"| B
    A -.->|"NOT allowed to navigate an unrelated frame C"| C["Frame C, outside A's area"]
```
A frame may only navigate frames it visually contains — never a sibling or unrelated frame elsewhere on the page.

*Source (GfG): What is Same Origin Policy (SOP)?, Understanding CORS and Resolving CORS Errors, Clickjacking / UI Redressing — https://www.geeksforgeeks.org/what-is-same-origin-policy-sop/, https://www.geeksforgeeks.org/web-tech/understanding-cors-and-resolving-cors-errors/, https://www.geeksforgeeks.org/ethical-hacking/clickjacking-ui-redressing/. The descendant frame-navigation policy and "pixel delegation" reasoning are (not from GfG) — a browser-security-course explanation of why that specific navigation rule is safe.*

**Previous Written questions:**
- **A & B two frames in a browser loaded from different origins. Why is it a reasonable security policy to allow A to navigate B to another origin base only on whether the display area of A contains dis-pare of B and A has the control over area.** *[Combined Bank Assistant Programmer 09.06.2023 compact it 494 (ET: N/A)]*
- **What is CORS in web development?** *[BIWTA; Assistant Programmer 25.11.2022 compact it 761 (ET: N/A)]*

## Modern JS Frameworks (React, Angular, Vue) (0, 0)

Since this bank's JavaScript & jQuery topic already covers DOM manipulation and AJAX, the modern frameworks built to manage exactly that (at much larger scale) are a very plausible, increasingly common next topic.

### The three big front-end frameworks

```
React (Meta/Facebook)   : a LIBRARY (not a full framework) for building UI
     from reusable COMPONENTS; uses a Virtual DOM to update only what
     changed, not the whole page; state managed via hooks or libraries
     like Redux
Angular (Google)           : a FULL, opinionated framework, written in
     TypeScript; built-in modules, services, dependency injection, routing
     — everything included out of the box
Vue                           : a "progressive" framework — start small
     (just add it to one page) and grow into a full SPA as needed;
     generally considered the EASIEST of the three to learn
```

### Comparison

| Point | React | Angular | Vue |
|---|---|---|---|
| Type | Library | Full framework | Progressive framework |
| Language | JavaScript (JSX) | TypeScript | JavaScript |
| Learning curve | Moderate | Steep | Gentle |
| Best for | Flexible, high-performance UIs | Large enterprise apps | Quick adoption, smaller teams |
| Mobile | React Native | Ionic/NativeScript | NativeScript/Capacitor |

### Why frameworks exist at all

```
Plain JavaScript/jQuery updating the DOM directly becomes hard to manage
    as an app grows -- code turns into a tangle of manual DOM edits
Frameworks organise the UI into COMPONENTS, each managing its own small
    piece of state and markup, making large applications maintainable
```

```mermaid
flowchart LR
    S[App State changes] --> V["Virtual DOM diff (React)"]
    V --> U[Only the CHANGED parts of the real DOM update]
```
React's Virtual DOM is exactly why frameworks outperform naive manual DOM updates at scale — it calculates the smallest possible real-DOM change needed, instead of re-rendering everything.

*Source (GfG): React VS Angular VS Vue - Which Framework is the Best? — https://www.geeksforgeeks.org/blogs/react-vs-angular-vs-vue-which-framework-is-the-best/*

## Node.js & Server-Side JavaScript (0, 0)

Since this bank's chapter already contrasts client-side JavaScript with server-side PHP, Node.js — which lets the SAME language run on both sides — is a very plausible, closely related next topic.

### What Node.js is

A **runtime environment** that lets JavaScript run **outside the browser**, on a server, built on Google Chrome's V8 JavaScript engine.

### Why it matters

```
Before Node.js  : the browser used JavaScript, but the SERVER needed a
                  different language (PHP, Java, Python...)
With Node.js       : the SAME language (JavaScript) can be used on BOTH
                  the client and the server, simplifying full-stack
                  development and letting code/logic be shared
```

### Key characteristics

```
Non-blocking, event-driven   : Node.js can handle many requests at once
     WITHOUT waiting for one to finish before starting the next, which
     makes it very efficient for I/O-heavy applications (lots of small
     requests, like a chat app or an API)
Single-threaded event loop     : one thread handles many connections by
     never blocking on slow operations (like a database call) — it
     hands the slow work off and moves on to the next request
```

### A minimal Node.js web server

```javascript
const http = require('http');
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World');
});
server.listen(3000);
```
- In practice, most real projects use **Express.js**, a framework on top of Node.js, for easier routing and middleware, rather than the raw `http` module.

| Point | Traditional server-side (PHP) | Node.js |
|---|---|---|
| Language | Often different from the front end | Same JavaScript as the front end |
| Request handling | Often one thread/process per request | Single-threaded, non-blocking event loop |
| Best for | Traditional page-rendering sites | Real-time apps, APIs, high-concurrency I/O |

```mermaid
flowchart LR
    R1[Request 1] --> L[Node.js Event Loop]
    R2[Request 2] --> L
    R3[Request 3] --> L
    L -->|handles all without blocking| Res[Responses sent back]
```
The event loop is Node's whole trick: instead of dedicating a thread to each connection and waiting, it juggles many connections on one thread, moving to the next as soon as one starts waiting on something slow.

*Source (GfG): Node.js Introduction, Node.js and Modern Server-Side Development — https://www.geeksforgeeks.org/node-js/node-js-introduction/, https://www.geeksforgeeks.org/node-js/node-js-and-modern-server-side-development/*

## Responsive Web Design & Media Queries (0, 0)

Since CSS is already covered in this bank, responsive design — making that CSS adapt to different screen sizes — is a very plausible, practical next topic given how universal mobile browsing has become.

### What responsive design is

A design approach where a **single** website layout automatically adjusts to look good on any screen size — desktop, tablet or phone — instead of building a separate site for each device.

### Media queries

CSS rules that apply only when the browser/screen matches certain conditions.
```css
/* Default styles for larger screens */
.container { width: 1000px; }

/* Applied ONLY when the screen is 768px wide or less (e.g. tablets/phones) */
@media (max-width: 768px) {
    .container { width: 100%; }
}
```
```
min-width   : applies when the screen is AT LEAST this wide
max-width     : applies when the screen is AT MOST this wide
orientation     : portrait or landscape
```

### Common responsive techniques

```
Fluid layouts      : widths in PERCENTAGES, not fixed pixels, so
                     elements grow/shrink with the screen
Flexible images      : max-width: 100% so images shrink to fit their
                     container, never overflow it
Mobile-first design    : write the BASE styles for small screens first,
                     then use min-width media queries to ADD complexity
                     for larger screens — generally the recommended approach
Breakpoints               : the specific screen widths where the layout
                     changes (commonly around 480px, 768px, 1024px)
```

| Point | Desktop-first | Mobile-first |
|---|---|---|
| Base styles for | Large screens | Small screens |
| Media queries add | Complexity is REMOVED for small screens | Complexity is ADDED for large screens |
| Generally recommended? | Older approach | Yes — matches how most users browse today |

```mermaid
flowchart LR
    S[Same HTML/CSS] --> D[Desktop - full layout]
    S --> T[Tablet - adjusted layout]
    S --> M[Mobile - stacked, simplified layout]
```
Responsive design's whole point is that this is the *same* underlying page — media queries are just CSS rules deciding which styles apply at which screen width.

*Source (GfG): Responsive Web Design Using Media Queries — https://www.geeksforgeeks.org/html/responsive-web-design-using-media-queries/*

## Web Accessibility (WCAG) (0, 0)

Since this bank's HTML topic already touches on accessibility benefits of semantic tags, a dedicated question on the formal accessibility standard — WCAG — is a plausible next step.

### What WCAG is

The **Web Content Accessibility Guidelines**, published by the **W3C's Web Accessibility Initiative (WAI)**, define how to make web content usable by people with disabilities (visual, hearing, motor, cognitive).

### The four WCAG principles (POUR)

```
Perceivable   : information must be presentable in ways users CAN
               perceive — text alternatives for images, captions for video
Operable        : the interface must be usable via different input
               methods — keyboard-only navigation, not just a mouse
Understandable    : content and operation must be clear and predictable
Robust              : content must work reliably across current AND
               future browsers/assistive technologies
```

### Conformance levels

```
Level A    : the most basic accessibility requirements — minimum
Level AA     : addresses a WIDER range of barriers — most organisations
             target this level, balancing accessibility with practicality
Level AAA      : the HIGHEST, strictest level — not always achievable for
             every piece of content
```

### Practical accessibility techniques

```
alt text on every <img>              : lets screen readers describe images
Sufficient colour CONTRAST              : text must be readable against
                                        its background
Keyboard navigability                     : every interactive element
                                        reachable and usable WITHOUT a mouse
Semantic HTML (header, nav, main...)        : lets assistive technology
                                        understand the page's structure
```

| Level | Requirement strictness | Typical target |
|---|---|---|
| A | Minimum | Legal baseline in many countries |
| AA | Wider coverage | Most organisations' actual target |
| AAA | Strictest | Specialised, high-accessibility-need content |

```mermaid
flowchart TD
    W[WCAG] --> P[Perceivable]
    W --> O[Operable]
    W --> U[Understandable]
    W --> R[Robust]
```
These four principles (POUR) cover every angle of accessibility — whether the *content* can be perceived, whether the *interface* can be operated, whether it can be *understood*, and whether it stays *robust* as technology changes.

*Source (GfG): What is WCAG? — https://www.geeksforgeeks.org/html/what-is-wcag/*

## Progressive Web Apps (PWA) (0, 0)

Since this bank already covers localStorage/sessionStorage and HTML5 features, Progressive Web Apps — which build heavily on those same browser capabilities — are a plausible, modern next topic.

### What a PWA is

A web application, built with standard HTML/CSS/JavaScript, that behaves like a **native mobile app** — installable, works offline, and can send push notifications — while still being just a website underneath.

### The core components

```
Service Worker    : a JavaScript file that runs in the BACKGROUND,
                    separate from the page, acting as a PROXY between the
                    browser and the network — it can cache resources and
                    serve them even with no internet connection, and it
                    receives push notifications
Web App Manifest    : a JSON file describing the app (name, icons, theme
                    colour, start URL) so the browser can offer to
                    "install" it like a native app
```

### Why PWAs are used

```
Work OFFLINE, or on unreliable connections, using cached content
INSTALLABLE, with an icon on the home screen, without an app-store install
Cross-platform: runs the SAME on any device with a modern browser,
    unlike a native app which must be built separately for Android and iOS
Can send PUSH NOTIFICATIONS, even when not actively open
```

| Point | Native App | PWA |
|---|---|---|
| Built with | Platform-specific code (Kotlin/Swift) | HTML, CSS, JavaScript |
| Install source | App store | Directly from the browser |
| Works offline | Yes | Yes, via Service Worker caching |
| Cross-platform | Needs separate builds | One codebase, any modern browser |

```mermaid
flowchart LR
    B[Browser] --> SW[Service Worker]
    SW -->|caches| C[(Cached resources)]
    SW -->|online| N[Network]
    SW -->|offline| C
```
The Service Worker is what makes offline use possible at all — it intercepts every network request and decides whether to serve a cached copy or actually go fetch fresh data.

*Source (GfG): What is a Progressive Web App (PWA)? — https://www.geeksforgeeks.org/websites-apps/what-is-a-progressive-web-app-pwa/*

## WebSockets & Real-Time Communication (0, 0)

Since HTTP is already deeply covered in this bank, WebSockets — the protocol built specifically to overcome HTTP's request-response limitations for real-time apps — are a plausible, closely related next topic.

### The problem WebSockets solve

```
Plain HTTP : each request needs a NEW connection/handshake, and the
    server can only respond to a request it already received -- it
    cannot push new data to the client on its own
```

### What a WebSocket is

A protocol providing a **single, long-lived, full-duplex** (two-way) connection between client and server — either side can send a message to the other at any time, with no repeated handshakes.

### How the connection starts

```
1. Client sends a normal HTTP request, with a special header:
       Upgrade: websocket
2. Server responds:  101 Switching Protocols
3. The connection is now a WebSocket -- it STAYS OPEN, and either side
   can send messages whenever needed
```

### WebSocket vs HTTP

| Point | HTTP | WebSocket |
|---|---|---|
| Connection | New request/response each time | One persistent connection |
| Direction | Client asks, server answers | Either side can send, anytime (full-duplex) |
| Overhead | A new handshake every request | One handshake, then reused |
| Best for | Regular page loads, REST APIs | Chat, live notifications, live prices, collaborative editing |

### Common use cases

```
Instant messaging / chat applications
Collaborative tools (e.g. Google Docs style live editing)
Live stock price / trading dashboards
Multiplayer games and live sports scores
```

```mermaid
flowchart LR
    C[Client] <-->|single persistent connection| S[Server]
```
Once the WebSocket handshake finishes, this single connection stays open for as long as needed — a fundamentally different shape from HTTP's "ask, then wait for one answer" pattern.

*Source (GfG): WebSocket and Its Difference from HTTP — https://www.geeksforgeeks.org/web-tech/what-is-web-socket-and-how-it-is-different-from-the-http/*

## GraphQL (0, 0)

Since REST and SOAP are already covered in this bank as ways to build APIs, GraphQL — the modern alternative query language for APIs — is a very plausible, increasingly common next topic.

### What GraphQL is

A **query language for APIs**, created by Facebook, that lets the **client** specify exactly what data it needs, in a single request — instead of the server deciding what each fixed endpoint returns.

### The problem it solves

```
REST : often needs MULTIPLE endpoints/requests to gather related data
       (over-fetching unwanted fields, or under-fetching and needing a
       second request for more)
GraphQL : ONE request, ONE endpoint, with the client specifying EXACTLY
       which fields it wants -- no more, no less
```

### A worked example

```graphql
# The client's query - asking for exactly these fields, nothing more
query {
  user(id: "42") {
    name
    email
  }
}
```
```json
// The server's response - matches exactly what was asked for
{ "data": { "user": { "name": "Rahim", "email": "rahim@example.com" } } }
```

### The three operation types

```
Query          : FETCH data (like REST's GET)
Mutation         : CHANGE data — create, update, delete (like REST's
                 POST/PUT/DELETE)
Subscription       : SUBSCRIBE to real-time updates — the server pushes
                 new data whenever it changes
```

| Point | REST | GraphQL |
|---|---|---|
| Endpoints | Many (one per resource/action) | Usually just ONE |
| Data returned | Fixed shape per endpoint | Exactly what the client asks for |
| Over/under-fetching | A common problem | Avoided by design |
| Real-time updates | Needs a separate mechanism | Built in, via Subscriptions |

```mermaid
flowchart LR
    C[Client - specifies exact fields needed] --> G[GraphQL Server]
    G --> R["Response - exactly those fields, nothing more"]
```
GraphQL flips REST's model: instead of the server deciding what shape each endpoint returns, the client describes the exact shape it wants, every time.

*Source (GfG): GraphQL Introduction — https://www.geeksforgeeks.org/graphql/what-is-graphql/*

## Content Delivery Networks (CDN) (0, 0)

Since HTTP performance and web servers are already covered in this bank, Content Delivery Networks — the standard way large sites speed up delivery worldwide — are a plausible, practical next topic.

### What a CDN is

A **distributed network of servers**, placed in many geographic locations, that cache and deliver a website's content from whichever server is **physically closest** to each visitor — instead of every visitor fetching everything from one single, possibly far-away, origin server.

### Key components

```
Origin Server    : the main server holding the TRUE, up-to-date version
                   of the website's content
Edge Servers        : servers spread across many regions, each holding a
                   CACHED copy of content, serving nearby users directly
```

### How it works

```
1. User in Bangladesh requests a website's image
2. Instead of fetching it from the origin server (say, in the US), the
   request goes to the NEAREST edge server (maybe in Singapore)
3. If that edge server already has a cached copy -> serves it INSTANTLY
4. If not, it fetches once from the origin, caches it, and serves it --
   the NEXT nearby visitor gets it from cache too
```

### Benefits of a CDN

```
Lower LATENCY  : content travels a much shorter physical distance
Reduced load on the origin server  : most requests are served from edge
    caches, not the original server
Higher availability   : if one edge server or region has trouble, traffic
    can be routed elsewhere
Better security   : many CDNs absorb/filter large-scale attacks (like
    DDoS) before they reach the origin server
```

| Point | Without a CDN | With a CDN |
|---|---|---|
| Content source | Always the origin server | The nearest edge server, usually |
| Speed for distant users | Slower | Much faster |
| Origin server load | High | Reduced (edges absorb most requests) |
| Examples | — | Cloudflare, Akamai, Amazon CloudFront |

```mermaid
flowchart TD
    O[Origin Server] --> E1[Edge Server - Asia]
    O --> E2[Edge Server - Europe]
    O --> E3[Edge Server - N. America]
    E1 --> U1[Nearby users]
    E2 --> U2[Nearby users]
```
A CDN's whole benefit comes from geography: caching the same content in many places means most users are served by a nearby copy, instead of every single request crossing the globe to one origin server.

*Source (GfG): Content Delivery Network (CDN) — https://www.geeksforgeeks.org/websites-apps/what-is-cdn/*

## OAuth & JWT (Web Authentication) (0, 0)

Since HTTP cookies and sessions are already covered in this bank as ways to track a user, OAuth and JWT — the modern standards for authenticating API/web requests — are a very plausible, closely related next topic.

### JWT (JSON Web Token)

A **compact, URL-safe token** used to represent a user's identity/claims, that can be verified without the server needing to look anything up in a database.
```
JWT = Header . Payload . Signature      (three Base64URL-encoded parts,
                                          separated by dots)

Header      : metadata (which signing algorithm was used)
Payload       : the CLAIMS — e.g. user ID, role, expiry time
Signature       : proves the token hasn't been TAMPERED WITH
```
```
1. User logs in with username/password
2. Server verifies credentials, then issues a SIGNED JWT
3. Client stores the JWT, and sends it with every future request
   (usually in an Authorization header)
4. Server verifies the SIGNATURE on each request -- no database lookup
   needed to confirm who the user is
```

### OAuth 2.0

An **authorization** framework (not authentication itself) that lets an application access a user's resources on ANOTHER service, without ever seeing that user's password.
```
Example: "Log in with Google" -- the app never sees your Google password;
    Google itself confirms your identity and issues the app a limited-
    scope ACCESS TOKEN
```
```
Resource Owner  : the user
Client            : the application requesting access
Authorization Server : issues the access token (e.g. Google's own servers)
Resource Server        : holds the actual protected data
```

| Point | JWT | OAuth 2.0 |
|---|---|---|
| What it is | A TOKEN FORMAT | An AUTHORIZATION FRAMEWORK |
| Solves | How to represent/verify identity compactly | How to grant limited access without sharing passwords |
| Relationship | Often used AS the access token inside OAuth | Can use JWT, or other token formats |

```mermaid
flowchart LR
    U[User] -->|logs in via Google| A[Authorization Server]
    A -->|issues token| C[Client App]
    C -->|sends token| R[Resource Server]
    R -->|verifies & returns data| C
```
OAuth's whole point is that the password never leaves the identity provider (Google, Facebook...) — the client app only ever receives a limited, revocable token, never the user's actual credentials.

*Source (GfG): JSON Web Token (JWT), Explain OAuth (Open Authorization) — https://www.geeksforgeeks.org/web-tech/json-web-token-jwt/, https://www.geeksforgeeks.org/explain-oauth-open-authorization/*

## Single Page Applications (SPA) (0, 0)

Since AJAX and modern JS frameworks are plausible topics in this bank, Single Page Applications — the architecture those frameworks are usually built for — are a very plausible, closely related next topic.

### What an SPA is

A web application that loads **one single HTML page**, and then updates the content **dynamically with JavaScript** as the user navigates — instead of requesting and loading a brand-new HTML page from the server for every click.

### How an SPA works

```
1. The initial page load fetches ALL the necessary HTML/CSS/JS at once
2. As the user clicks links/buttons, JavaScript intercepts the action
3. Only the DATA needed for the new view is fetched (usually as JSON,
   via AJAX/fetch), NOT a whole new HTML page
4. JavaScript updates just the relevant part of the DOM
```

### Client-side routing

Since the browser never reloads the actual page, the SPA's own JavaScript (often via a library like React Router or Vue Router) must handle **which "page" is being shown**, and keep the URL bar in sync, without triggering a real page reload.

### SPA vs traditional multi-page website

| Point | Traditional (multi-page) | SPA |
|---|---|---|
| Navigation | Full page reload each time | Only data updates, no reload |
| Perceived speed | Slower after the first load | Fast, feels "app-like" |
| Initial load | Fast (small first page) | Can be SLOWER (loads more upfront) |
| SEO | Naturally search-engine friendly | Needs extra work (server-side rendering) |
| Examples | Traditional blogs, older sites | Gmail, Google Maps, Twitter/X |

### Advantages and disadvantages

```
Advantages     : feels fast and smooth, like a native app; reduces
                repeated server requests for the SAME layout/navigation
                elements
Disadvantages    : slower initial load (more JS to download upfront);
                SEO needs extra work, since content is built by
                JavaScript rather than present in the initial HTML;
                browser back/forward button needs careful handling
```

```mermaid
flowchart LR
    L[Initial full page load] --> N[User navigates]
    N -->|JS fetches only data, JSON| U[DOM updates - no reload]
    U --> N
```
After that single initial load, an SPA never truly "goes" anywhere else — it just keeps redrawing pieces of the same page based on data it fetches in the background.

*Source (GfG): Single Page Application — https://www.geeksforgeeks.org/javascript/what-is-single-page-application/*
