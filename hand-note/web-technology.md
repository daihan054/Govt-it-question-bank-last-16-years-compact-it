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

```html
<!DOCTYPE html>              <!-- HTML5 declaration, must be first -->
<html>                       <!-- ROOT element -->
  <head>                     <!-- METADATA - not shown on the page -->
    <title>...</title>       <!-- shown on the browser TAB -->
    <meta charset="UTF-8">
    <link rel="stylesheet" href="style.css">
  </head>
  <body>                     <!-- everything VISIBLE -->
    <header> ... </header>   <!-- semantic structure tags (HTML5) -->
    <nav>    ... </nav>
    <section><article> ... </article></section>
    <footer> ... </footer>
  </body>
</html>
```

| Part | Holds |
|---|---|
| **`<!DOCTYPE html>`** | tells the browser this is **HTML5** — omit it and the browser falls into **quirks mode** |
| **`<html>`** | the **root** element; everything lives inside it |
| **`<head>`** | **metadata**: title, charset, CSS links, scripts, viewport — **none of it is displayed** |
| **`<body>`** | all **visible** content |

**The semantic tags introduced in HTML5** — `<header>`, `<nav>`, `<section>`, `<article>`,
`<aside>`, `<footer>` — are the examinable addition. They replace a page built entirely from
`<div>`s, and the reason matters: a `<div>` tells the browser **nothing**, while a `<nav>`
tells **search engines and screen readers** what the block *is*. That is better for **SEO and
accessibility** at no cost.

**Tags that get asked:** `<p>` paragraph, `<h1>`-`<h6>` headings (**only one `<h1>` per
page**), `<a href>` link, `<img src alt>` image (**`alt` is required for accessibility**),
`<ul>/<ol>/<li>` lists, `<table>/<tr>/<td>` tables, `<form>/<input>` forms.
**Empty (void) tags** have no closing tag: `<br>`, `<hr>`, `<img>`, `<input>`, `<meta>`.
And keep the three languages apart: **HTML is structure, CSS is presentation, JavaScript is
behaviour.**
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

```
   WITHOUT AJAX                          WITH AJAX

   user clicks                           user clicks
        |                                     |
        v                                     v
   WHOLE PAGE request              JS sends a background request
        |                                     |
        v                                     v
   server returns a FULL page       server returns only DATA (JSON)
        |                                     |
        v                                     v
   BROWSER RELOADS - screen         JS updates ONE PART of the DOM
   flashes, scroll position lost         - no reload, nothing lost
```

| Step | What happens |
|---|---|
| 1 | a **user event** fires — a click, a keystroke, a form submit |
| 2 | JavaScript creates an **`XMLHttpRequest`** (or calls the modern **`fetch()`**) |
| 3 | the request goes to the server **in the background** — the page stays live and usable |
| 4 | the server processes it and returns **data only**, usually **JSON** |
| 5 | the callback reads the response and **updates part of the page through the DOM** |

**AJAX = Asynchronous JavaScript And XML**, though in practice the payload is almost always
**JSON**, not XML. **The whole point is in the last row: only the part that changed is
redrawn, and the page never reloads** — which is what makes live search suggestions,
infinite scroll, chat and form validation possible.

**"Asynchronous" is the key word:** the browser does **not freeze** waiting for the reply; it
carries on, and the **callback** runs whenever the response arrives. That is why AJAX code is
written with callbacks, Promises or `async/await`.

The jQuery shorthand is `$.ajax()`, `$.get()` and `$.post()`; plain modern JavaScript uses
**`fetch()`**, which returns a Promise. The usual limitation to mention is the
**same-origin policy**: an AJAX call to another domain is blocked unless that server sends
**CORS** headers.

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

| Stage | What happens | Code |
|---|---|---|
| **Event** | the user clicks, types or submits | `addEventListener('click', fn)` · jQuery `$('#id').click(fn)` |
| **Handler** | a JavaScript function runs | the **callback** |
| **DOM update** | the page changes **without reloading** | `getElementById`, `innerHTML`, `classList` · jQuery `$('#id').html(...)` |
| **AJAX (optional)** | fresh data is fetched from the server first | `fetch()` · `$.get()` |

**The DOM — Document Object Model — is the tree of objects the browser builds from your
HTML**, and it is what JavaScript actually manipulates. Changing the DOM changes the page
immediately; the HTML file on disk is never touched.

| Selector | Returns |
|---|---|
| `getElementById('x')` | **one** element |
| `getElementsByClassName` / `getElementsByTagName` | a **live HTMLCollection** |
| `querySelector('.c')` | the **first** match, using CSS syntax |
| `querySelectorAll('.c')` | **all** matches, as a static NodeList |

**Event bubbling** is the behaviour to know: an event fires on the target element and then
**propagates upward** through its ancestors — which is what allows **event delegation**, a
single handler on a parent serving many children, including ones added later.
`event.stopPropagation()` halts it, and `event.preventDefault()` cancels the default action
(such as a form actually submitting).

**jQuery vs plain JavaScript:** jQuery (`$`) existed to paper over **browser
incompatibilities** and to shorten DOM code. Modern browsers are consistent and
`querySelector`/`fetch` are built in, so **jQuery is largely obsolete in new projects** — but
it still appears in exams and in a great deal of existing code.

**Client-side validation improves user experience but is never security** — anyone can
disable JavaScript, so **the server must validate everything again**.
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

**Real-life analogy:** An API is like a waiter in a restaurant. You (the client) do not walk into the kitchen (the server). You give your order to the waiter, the waiter takes it to the kitchen, and brings the food back. The menu is the list of allowed requests.

### What is an API? (very simple)

- **API = Application Programming Interface.** A set of rules that lets one piece of software ask another piece of software for data or a service.
- The caller does **not** need to know how the other side is built inside (hidden implementation).
- Examples: a weather app asking a weather server for today's temperature; a shop website asking a payment gateway (bKash, Stripe) to charge a card; "Login with Google".
- A **Web API** is an API reached over the network (usually HTTP).

```
GET  https://api.example.com/users/42     -> retrieve user 42's data
POST https://api.example.com/users          -> create a new user
```

### How a web service call works (steps)

1. Client builds a request (URL + method + optional data).
2. The request travels over the network (usually HTTP/HTTPS).
3. The server (web service) reads the request and does the work (database query, calculation).
4. The server sends a response (data + a status code such as 200).
5. The client reads the response and shows it to the user.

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
| Data format | JSON (usually), or XML, HTML, plain text | XML only |
| Speed/weight | Lightweight, fast | Heavier, slower (XML parsing) |
| Learning curve | Simple | Steep |
| Security | HTTPS (plus tokens such as OAuth/JWT) | Built-in WS-Security |
| Transport | HTTP only | HTTP, HTTPS, SMTP, TCP |
| Contract | Optional (OpenAPI) | WSDL (mandatory contract) |
| Transactions | Not built in | Supported (ACID-like) |
| Caching | Cacheable (GET) | Not cacheable normally |
| Best for | Web and mobile apps | Enterprise, banking, payment gateways, ERP/CRM |
| Used by | Twitter, GitHub, Stripe APIs | Legacy enterprise/banking systems |

### REST in detail

**REST** means Representational State Transfer. A REST API that follows the rules is called **RESTful**.

**Six REST constraints / features (exam favourite):**

| Constraint | Meaning |
|---|---|
| Client-Server | Client and server are separate; each can change independently |
| Stateless | Every request carries all information needed; server keeps no client state |
| Cacheable | Responses can be cached to reduce server load |
| Uniform interface | Consistent URLs, HTTP methods and status codes |
| Layered system | Proxies, load balancers and gateways can sit between client and server |
| Code on demand (optional) | Server may send executable code (e.g. JavaScript) |

**Two prime advantages of RESTful API** (a previous question): (1) **Stateless and scalable** - any server can serve any request, so it is easy to add servers; (2) **Lightweight and uses standard HTTP/JSON** - fast, simple, any client can call it, and responses are cacheable.

**HTTP methods mapped to CRUD:**

| Method | CRUD | Purpose | Idempotent? | Safe? | Typical success code |
|---|---|---|---|---|---|
| GET | Read | Retrieve a resource | Yes | Yes | 200 OK |
| POST | Create | Create a new resource | No | No | 201 Created |
| PUT | Update | Replace the whole resource | Yes | No | 200 OK |
| PATCH | Update | Change only some fields | No (usually) | No | 200 OK |
| DELETE | Delete | Remove a resource | Yes | No | 200 OK / 204 No Content |

- **Idempotent** = calling it many times gives the same result as calling it once.
- **PUT vs PATCH:** PUT replaces the entire resource; PATCH updates only the given fields.

**A tiny REST server (Node.js + Express):**

```javascript
const express = require('express');
const app = express();
app.use(express.json());                 // parse JSON request bodies

app.get('/users', (req, res) => {        // READ
    res.json({ message: 'Returning list of users' });
});
app.post('/users', (req, res) => {       // CREATE
    res.json({ message: 'User created', user: req.body });
});
app.put('/users/:id', (req, res) => {    // UPDATE
    res.json({ message: `User ${req.params.id} updated` });
});
app.delete('/users/:id', (req, res) => { // DELETE
    res.json({ message: `User ${req.params.id} deleted` });
});
app.listen(3000);
```

- Line 2-3: create the app and tell it to understand JSON bodies.
- Each `app.<method>` ties an HTTP method + URL to a function.
- `:id` is a URL parameter, e.g. `/users/42` gives `req.params.id = "42"`.

**REST limitations:** each request must carry full information (bigger requests); not suitable for true real-time push (use WebSockets); over-fetching/under-fetching of data (GraphQL solves this); no strict standard, so APIs differ; versioning is hard.

### SOAP in detail

**SOAP** is an XML-based messaging protocol for exchanging structured information. It is platform- and language-independent.

**SOAP message structure (4 parts):**

| Part | Purpose | Required? |
|---|---|---|
| Envelope | Root element; marks the XML as a SOAP message | Yes |
| Header | Authentication, security, routing data | Optional |
| Body | The actual request or response data | Yes |
| Fault | Error information if processing failed | Optional |

```xml
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
    <soap:Body>
       <GetCustomerDetails>
          <CustomerID>1001</CustomerID>
       </GetCustomerDetails>
    </soap:Body>
</soap:Envelope>
```

- This request asks the service for the details of customer 1001. The response returns an Envelope/Body with the customer's name and email.

**WSDL (Web Services Description Language):** an XML document that works as a **contract**. It states the service name, the operations, the input/output message formats, the protocol and the endpoint URL. (Related terms: **UDDI** = directory to find services.)

**SOAP architecture:** SOAP client -> SOAP message -> transport (HTTP) -> SOAP server/web service -> SOAP response.

**SOAP advantages:** built-in security (WS-Security), reliable messaging, transactions, formal contract (WSDL), works over many transports.
**SOAP disadvantages:** XML is verbose and heavy, slower parsing, complex to build and debug, poor for mobile/light apps.
**Applications:** banking and finance, payment gateways, ERP, CRM.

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

| Aspect | JSON | XML |
|---|---|---|
| Full name | JavaScript Object Notation | Extensible Markup Language |
| Syntax | Key-value pairs | Custom tags |
| Verbosity | Concise (no closing tags) | Verbose |
| Parsing | Faster | Slower |
| Arrays | Native | Repeated elements |
| Namespaces / schema | Not supported | Supported (XSD) |
| Comments | Not official | Supported `<!-- -->` |
| Common use | REST APIs, web/mobile | SOAP, config files, enterprise |
| Derived from | JavaScript object syntax | SGML |

- JSON data types: string, number, object `{}`, array `[]`, boolean, null.
- "Which is the lightweight / modern message exchange format?" -> **JSON**.

### Why REST's advantages matter

```
Stateless    : each request carries everything needed to understand it;
              the server doesn't need to remember previous requests
Cacheable      : responses can be CACHED, reducing repeated server load
Uses standard HTTP  : any HTTP client (a browser, curl, any language's
              library) can call a REST API with no special tooling
```

| | **REST** | **SOAP** |
|---|---|---|
| What it is | an **architectural style** | a **strict protocol** |
| Data format | **JSON** (also XML, text, anything) | **XML only**, wrapped in an envelope |
| Transport | **HTTP/HTTPS only** | HTTP, **SMTP, TCP** and others |
| Message size | **light** | **heavy** — lots of XML overhead |
| Contract | informal (OpenAPI/Swagger) | **formal — WSDL** |
| Built-in security | relies on HTTPS, OAuth, JWT | **WS-Security**, built into the standard |
| State | **stateless** by design | can be stateful |
| Speed / caching | **faster, cacheable** | slower, not cacheable |
| Used for | **public web and mobile APIs** | **enterprise, banking, telecom** — where formal contracts and transactions matter |

**REST's six constraints** — the examinable list: **client-server**, **stateless**,
**cacheable**, **uniform interface**, **layered system** and **code on demand** (optional).

**Statelessness is the one that gets asked:** **every request must carry everything the
server needs**, because the server keeps no memory of previous requests. That is what lets
any server in a cluster answer any request, which is why REST scales so well.

| HTTP method | Does | Idempotent? | Safe? |
|---|---|---|---|
| **GET** | read | **yes** | **yes** — changes nothing |
| **POST** | create | **no** — twice makes two records | no |
| **PUT** | replace/update | **yes** — same result however many times | no |
| **PATCH** | partial update | usually not | no |
| **DELETE** | remove | **yes** | no |

**Status codes:** **2xx** success (200 OK, 201 Created), **3xx** redirect (301, 304 Not
Modified), **4xx** client error (**400** bad request, **401** unauthenticated, **403**
forbidden, **404** not found), **5xx** server error (**500**, 503).
REST speaks the web's own native language (plain HTTP + JSON); SOAP wraps everything in a formal XML envelope, trading simplicity for stricter, more formal guarantees.

### Web Application Firewall (WAF) - the first MCQ

- A **WAF** sits between the client and the web server, **inspects HTTP traffic** and blocks attacks such as **SQL injection** and **XSS**.
- It works at the application layer (Layer 7). A normal network firewall only looks at IP/port.
- So the answer to "inspect data from the client to the web server and block SQL injection" is **Web Application Firewall**.

### Common exam traps & quick MCQ facts

- REST = architectural style; SOAP = protocol. (Classic trap.)
- SOAP uses **XML only**; REST can use JSON, XML, HTML, text.
- Lightweight message format = **JSON**.
- REST is **stateless**; each request is independent.
- WSDL = Web Services Description Language (describes SOAP services).
- SOAP message = Envelope + Header (optional) + Body + Fault (optional).
- GET = read, POST = create, PUT = replace/update, DELETE = remove, PATCH = partial update.
- POST is **not** idempotent; GET, PUT, DELETE are.
- 201 Created is the usual response to a successful POST.
- "False statement about REST API": REST is **not** a protocol, **not** XML-only and is **not** stateful.
- JSON has no official comments; XML has namespaces.
- Banks and legacy enterprise systems prefer SOAP for built-in security/transactions.
- Inspecting traffic and blocking SQL injection = WAF.

### How to answer the previous questions

- **What is API? / What is an API? / Explain with example:** one-line definition (rules for software to talk to software, hides internals), the waiter analogy, and the example `GET /users/42` or a weather/payment API.
- **What are SOAP and RESTful APIs? Discuss differences (architecture, format, usage):** define both in 1-2 lines, then give the comparison table: architecture (style vs protocol), format (JSON/XML vs XML only), usage (web/mobile vs enterprise/banking), plus speed and security.
- **One main difference in how they exchange data:** REST sends lightweight JSON (or other formats) over plain HTTP; SOAP sends XML wrapped in an Envelope.
- **Difference between REST API and SOAP API:** use the table; write at least 5 rows.
- **Two prime advantages of RESTful API:** stateless/scalable and lightweight/cacheable using standard HTTP (also simple and flexible formats).
- **What is SOAP?** XML-based messaging protocol with Envelope/Header/Body/Fault, described by WSDL, strong security and transaction support.
- **Which statement about REST API is false?** pick the option claiming REST is a protocol, stateful, XML-only or needs WSDL.
- **Lightweight / modern message exchange format?** JSON.
- **Inspecting client data, blocking SQL injection?** Web Application Firewall (WAF).

*Source (GfG): REST API vs SOAP API, REST API Introduction, Basics of SOAP, Difference Between JSON and XML — https://www.geeksforgeeks.org/websites-apps/difference-between-rest-api-and-soap-api/, https://www.geeksforgeeks.org/node-js/rest-api-introduction/, https://www.geeksforgeeks.org/computer-networks/basics-of-soap-simple-object-access-protocol/, https://www.geeksforgeeks.org/html/difference-between-json-and-xml/. WAF paragraph: not from GfG.*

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

**HTTP (HyperText Transfer Protocol)** is the application-layer protocol browsers and servers use to exchange web pages and data. It is a **request-response** protocol: the client asks, the server answers.

**Analogy:** HTTP is like a postal letter exchange. You write a request, the post office delivers it, the shop replies with a letter. The shop does not remember you between letters (stateless).

### Basic HTTP request and response

```
Request:                               Response:
GET /index.html HTTP/1.1               HTTP/1.1 200 OK
Host: www.example.com                  Content-Type: text/html
User-Agent: Chrome                     Content-Length: 1234
                                       (blank line)
                                       <html> ... </html>
```

- Request = request line (method, path, version) + headers + optional body.
- Response = status line (version, code, reason) + headers + body.
- Default port: **HTTP 80**, **HTTPS 443**.

### GET vs POST

```
GET   : requests data; parameters are appended to the URL, VISIBLE and
        limited in length; can be CACHED and BOOKMARKED; used to READ
POST    : sends data in the request BODY, not visible in the URL; no
        practical size limit; NOT cached by default; used to CREATE/
        SUBMIT (e.g. a login form, a file upload)
```

| Feature | GET | POST |
|---|---|---|
| Main use | Retrieve data | Send/submit data to create or change a resource |
| Where data goes | URL query string `?name=Rahim&city=Dhaka` | Request body |
| Visible in URL? | Yes | No |
| Security | Lower (data in URL, logs, history) | Higher (but still needs HTTPS) |
| Data size | Small (URL length limit) | Large, files allowed |
| Data type | ASCII only | Any (text, binary) |
| Bookmark / history | Yes | No |
| Cached | Yes | Not by default |
| Idempotent | Yes | No |
| Encoding | application/x-www-form-urlencoded | urlencoded or multipart/form-data |
| Speed | Slightly faster | Slightly slower |

**When to use which (with example):**
- Use **GET** for searching, filtering, viewing a page: `search?q=cloud`. It is safe to repeat and to bookmark.
- Use **POST** for login, registration, payment, file upload: the password must **never** appear in the URL.

```html
<form action="login.php" method="POST">
    Username: <input type="text" name="username">
    Password: <input type="password" name="pass">
    <input type="submit" value="Login">
</form>
```

Other methods: **PUT** (replace), **DELETE** (remove), **HEAD** (headers only), **OPTIONS** (what is allowed), **PATCH** (partial update).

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

| Code | Standard text phrase | Meaning |
|---|---|---|
| 200 | OK | Request succeeded |
| 201 | Created | New resource created (after POST) |
| 301 | Moved Permanently | Resource has a new permanent URL |
| 302 | Found | Temporary redirect |
| 304 | Not Modified | Use the cached copy |
| 400 | Bad Request | Malformed request |
| 401 | Unauthorized | Authentication needed/failed |
| 403 | Forbidden | Server understood, but refuses to allow it |
| 404 | Not Found | The resource doesn't exist |
| 500 | Internal Server Error | Something broke on the server |
| 502 | Bad Gateway | Bad reply from an upstream server |
| 503 | Service Unavailable | Server temporarily can't handle the request (overloaded/maintenance) |

- Memory trick: **4xx = your fault (client)**, **5xx = our fault (server)**.

### How a URL turns into a page — the steps

A **URL (Uniform Resource Locator)** is the full address of a resource: `scheme://host:port/path?query#fragment`, e.g. `https://www.example.com:443/news/index.html?id=5#top`.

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

- With HTTPS there is an extra **TLS handshake** after the TCP connection.
- Rendering: the browser builds the DOM from HTML, the CSSOM from CSS, runs JavaScript, then paints.

### HTTP vs HTTPS

```
HTTP   : plain text — anyone intercepting the traffic can read it
HTTPS   : HTTP + TLS/SSL ENCRYPTION — data is scrambled in transit, so it
        cannot be read even if intercepted
```

| Feature | HTTP | HTTPS |
|---|---|---|
| Full form | HyperText Transfer Protocol | HyperText Transfer Protocol Secure |
| Security | Plain text, easily intercepted | Encrypted with TLS/SSL |
| Port | 80 | 443 |
| Certificate | Not needed | SSL/TLS certificate needed |
| Browser sign | "Not Secure" label | Padlock icon |
| Protects against | Nothing | Eavesdropping, tampering, man-in-the-middle |
| Use | Public, non-sensitive info | Logins, payments, personal data |
| SEO | Ranked lower | Ranking boost |

- HTTPS drawbacks: certificate cost, small encryption overhead, some caching difficulty.

### Stateless vs Stateful

```
HTTP itself is STATELESS : each request is independent; the server
     remembers NOTHING about previous requests from the same client
Cookies and sessions exist PRECISELY to add state on top of a
     stateless protocol
```

| Point | Stateless protocol | Stateful protocol |
|---|---|---|
| Server memory | Does not remember past requests | Remembers client state/history |
| Each request | Self-contained | Depends on earlier ones |
| Scalability | Easy (any server can answer) | Harder (must keep session on one server) |
| Examples | HTTP, DNS, UDP | FTP, Telnet, TCP (connection state), SMTP session |

**HTTP is stateless.**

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
| Size limit | About 4 KB per cookie | Large (server memory/database) |
| Lifetime | Can persist after the browser closes (expiry date) | Ends at timeout, logout or browser close |
| Speed/load | Reduces server load | Uses server memory |
| Client script access | Yes (unless HttpOnly) | No |
| Typical use | Remembering preferences, "remember me", tracking | Login state, shopping cart |

**What is a cookie? Its purpose:** a small text file (key-value) the website asks the browser to store. Purposes: (1) **session management** (login, cart), (2) **personalisation** (language, theme), (3) **tracking** (analytics, ads).

**Cookie security flags:** `HttpOnly` (JavaScript cannot read it, stops XSS theft), `Secure` (sent only over HTTPS), `SameSite` (limits cross-site sending, helps against CSRF), `Expires/Max-Age` (when it dies).

| Step | What happens | Protocol / port |
|---|---|---|
| **1. DNS lookup** | the **domain name is resolved to an IP address** | DNS, **UDP/TCP 53** |
| **2. TCP connection** | **three-way handshake** — SYN, SYN-ACK, ACK | TCP, **port 80** (HTTP) or **443** (HTTPS) |
| **2b. TLS handshake** | for HTTPS only — certificate check, session keys agreed | TLS |
| **3. HTTP request** | `GET /page HTTP/1.1` plus headers | HTTP |
| **4. HTTP response** | status line, headers, then the HTML body | HTTP |
| **5. Render** | the browser parses the HTML and **fetches CSS, JS and images** — each a further request | |

**HTTP is stateless** — the single most important property, and the reason cookies exist.
Each request is independent and the server remembers **nothing** about the last one.

**An HTTP message has four parts:** a **start line** (method + path + version, or status
code), **headers** (`Host`, `User-Agent`, `Content-Type`, `Cookie`, `Authorization`), a
**blank line**, and an optional **body**.

| | **HTTP** | **HTTPS** |
|---|---|---|
| Port | **80** | **443** |
| Encryption | **none** — plain text, readable by anyone on the path | **TLS encrypted** |
| Certificate | not needed | **required**, from a CA |
| Protects against | nothing | eavesdropping, tampering, **man-in-the-middle** |

**Versions:** **HTTP/1.1** opens persistent connections but suffers **head-of-line
blocking**; **HTTP/2** adds **multiplexing** over one connection plus header compression;
**HTTP/3** runs over **QUIC (UDP)** to remove the blocking entirely.
Every single page load repeats this same four-step dance — DNS, connect, request, response — even though the browser hides all of it behind one address bar.

```
   BROWSER                                              SERVER
      |                                                    |
      |  1. POST /login   username + password              |
      | -------------------------------------------------> |  checks credentials,
      |                                                    |  creates a SESSION
      |  2. Set-Cookie: sessionid=abc123                   |  and stores its data
      | <------------------------------------------------- |
      |     (browser stores the cookie)                    |
      |                                                    |
      |  3. GET /dashboard   Cookie: sessionid=abc123      |
      | -------------------------------------------------> |  looks up abc123,
      |                                                    |  recognises the user
      |  4. the logged-in user's page                      |
      | <------------------------------------------------- |
```

**This exchange exists because HTTP is stateless.** Without it, step 3 would arrive as a
complete stranger and the user would have to log in again on **every single click**. The
cookie is the thread that ties the requests together.

| | **Cookie** | **Session** |
|---|---|---|
| Stored on | the **client (browser)** | the **server** |
| Holds | a small amount of data, **≤ 4 KB** | as much as you like |
| Lifetime | until its **expiry date**; a **session cookie** dies when the browser closes | until timeout or logout |
| Security | **visible and editable by the user** — never trust it | **safer** — the browser only ever holds the ID |

**So the session ID is kept in a cookie, but the actual data stays on the server** — that
split is the exam answer.

**Cookie security flags**, each defeating one attack: **`HttpOnly`** blocks JavaScript from
reading the cookie, so **XSS cannot steal the session**; **`Secure`** sends it only over
HTTPS; **`SameSite`** stops it being attached to cross-site requests, which defeats
**CSRF**. The attack to name is **session hijacking** — stealing the ID and impersonating
the user — countered by HTTPS, HttpOnly, short timeouts and **regenerating the session ID**
on login.
The server keeps the real data (session); the browser only keeps the small ID (cookie).

### Related client-side storage

| Storage | Size | Sent to server? | Lifetime |
|---|---|---|---|
| Cookie | ~4 KB | Yes, every request | Until expiry |
| localStorage | ~5 MB | No | Until deleted |
| sessionStorage | ~5 MB | No | Until the tab closes |

(Sizes are typical browser values; "browser stores some data in the computer" MCQs = **cookies** (also "cache").) A **browser plug-in / extension / add-on** is a program automatically loaded as part of the browser.

### Common exam traps & quick MCQ facts

- HTTP default port 80; HTTPS 443.
- HTTP is **stateless**; cookies/sessions add state.
- 200 OK, 403 Forbidden, 404 Not Found, **500 Internal Server Error**, 503 Service Unavailable.
- 4xx = client error, 5xx = server error, 3xx = redirection, 2xx = success.
- GET data is in the URL; POST data is in the body.
- GET can be bookmarked and cached; POST cannot (by default).
- Cookie = client side; session = server side.
- Cookie limit about 4 KB; cookie can outlive the browser; session usually ends when the browser closes.
- Session ID is normally stored in a cookie.
- HTTPS = HTTP + TLS/SSL (SSL is the older name).
- "Small piece of data stored on user's computer by the web browser" = **cookie**.
- Program loaded automatically as part of the browser = **plug-in / add-on**.
- URL steps start with **DNS lookup**.
- HTTP/1.1 reuses the TCP connection (persistent connection).

### How to answer the previous questions

- **What does HTTP Status Code 500 indicate? / Meaning of 200, 403, 503 with exact phrase:** use the status table: 200 "OK", 403 "Forbidden", 503 "Service Unavailable", 500 "Internal Server Error".
- **Two differences between GET and POST / when to use which with example:** pick two or more rows (URL vs body, size, security, bookmark) and give the search (GET) vs login (POST) example.
- **What is a cookie? Its purpose?** definition + three purposes + one flag example.
- **Difference between HTTP and HTTPS:** TLS encryption, port 80 vs 443, certificate, padlock. Mention HTTPS protects from eavesdropping.
- **URL and steps before the page is shown:** define URL parts; list DNS, TCP connect (TLS), HTTP request, response, rendering.
- **Stateless vs stateful; which is HTTP:** use the table; HTTP is stateless; cookies/sessions fix this.
- **Difference between HTTP session and cookie:** use the cookie vs session table.
- **"Small piece of data stored by browser" / "browser stores some data":** cookie.
- **Programs loaded automatically as part of the browser:** plug-in.
- **True statement about cookies:** choose the option saying they are small text files stored on the client and sent with each request.

*Source (GfG): What are HTTP Status Codes?, HTTP Cookies, Difference Between Session and Cookies, GET vs POST, HTTP vs HTTPS — https://www.geeksforgeeks.org/computer-networks/what-are-http-status-codes/, https://www.geeksforgeeks.org/http-cookies/, https://www.geeksforgeeks.org/difference-between-session-and-cookies/, https://www.geeksforgeeks.org/php/difference-between-http-get-and-post-methods/, https://www.geeksforgeeks.org/computer-networks/difference-between-http-and-https-2/. Cookie flags, 5xx extra codes, stateless/stateful examples, storage sizes: not from GfG.*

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

- Originally "Personal Home Page"; now a recursive name "PHP: Hypertext Preprocessor".
- Runs on the **server**; the browser receives only the generated HTML (never the PHP code).
- Cross-platform (Windows, Linux, macOS), loosely/dynamically typed, simple syntax.
- Powers WordPress (a large share of websites). Latest major line is PHP 8.x.
- Easy local setup with packages like XAMPP / WAMP / MAMP (Apache + MySQL + PHP).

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

More advantages of server-side over client-side scripting (written-question answer):
1. Direct and secure **database/file access**.
2. **Security**: source code and business rules stay hidden; validation cannot be bypassed.
3. **Browser independence**: output is plain HTML, so it works on any browser/device.
4. Can **generate dynamic pages** per user (personalised content).
5. Central control: one update on the server updates all users.
6. Reduces the load on weak client devices (heavy work is done on the server).

Disadvantages: every action needs a server round trip (slower interaction), the server carries more load.

### How PHP works (steps)

1. User requests `page.php` in the browser.
2. Web server (Apache/Nginx) sees `.php` and hands the file to the PHP engine.
3. The PHP engine runs the code, may talk to a database.
4. PHP produces **pure HTML** output.
5. The server sends that HTML to the browser. The browser never sees PHP.

### PHP basics

```php
<?php
    $name = "Rahim";           // variables start with $
    echo "Hello, " . $name;     // . is the CONCATENATION operator
    $result = strlen($name);      // strlen() - number of characters
?>
```

- Line 1: `<?php` opens PHP mode; `?>` closes it.
- Line 2: `$name` stores a string. No type declaration is needed.
- Line 3: `echo` prints; the dot joins strings. Output: `Hello, Rahim`.
- Line 4: `strlen("Rahim")` returns **5**.

```
Variable names : must start with a LETTER or underscore (never a digit)
                  -- $1age is INVALID, $_age and $age1 are valid
Concatenation    : the DOT (.) operator joins strings — NOT +, which is
                  arithmetic addition
Comparison         : != (or the equivalent <>) means "not equal"
```

**Variable rules in full:**
- Always begins with `$`.
- After `$`: a letter or underscore, then letters, digits, underscores.
- **Case-sensitive**: `$name` and `$Name` are different. (Function names and keywords are not case-sensitive.)
- No spaces or special characters like `-`, `@`; cannot use `$this`.
- Valid: `$name`, `$_age`, `$age1`, `$userName`. Invalid: `$2ndPlace`, `$my-var`, `$my var`, `name` (no `$`).

**Data types:** string, integer, float, boolean, array, object, NULL, resource.

**Variable scope:**

| Scope | Meaning |
|---|---|
| Local | Declared inside a function; exists only there |
| Global | Declared outside; use the `global` keyword inside functions |
| Static | `static $n = 0;` keeps its value between function calls |
| Superglobals | Built-in arrays available everywhere: `$_GET`, `$_POST`, `$_SESSION`, `$_COOKIE`, `$_SERVER`, `$_FILES`, `$_REQUEST` |

**Common operators:**

| Operator | Use |
|---|---|
| `.` | String concatenation |
| `+ - * / %` | Arithmetic |
| `==` / `===` | Equal / identical (value and type) |
| `!=` or `<>` | Not equal |
| `!==` | Not identical |
| `&& \|\| !` | Logical AND, OR, NOT |

**Conditional example ("run only if 1 is not equal to 5"):**

```php
<?php
if (1 != 5) {
    echo "Not equal";
}
?>
```
Output: `Not equal` (the condition is true).

**Arrays, loops and functions quick view:**

```php
<?php
$fruits = array("Mango", "Apple");       // indexed array
$marks  = ["Rahim" => 80, "Karim" => 75]; // associative array
foreach ($marks as $n => $m) {
    echo "$n scored $m<br>";
}
function add($a, $b) { return $a + $b; }
echo add(2, 3);                          // 5
?>
```

**Useful string functions:** `strlen()` (length), `strtoupper()`, `strtolower()`, `str_replace()`, `substr()`, `strpos()`, `strrev()`.

**What does `<?php "Hello World" ?>` print?** Nothing. The string is just an expression; with no `echo`/`print`, no output is produced. (Correct: `<?php echo "Hello World"; ?>`.)

### What PHP can do

```
Receive data submitted from HTML FORMS
Generate HTML content DYNAMICALLY (different output per request)
Connect to and query a DATABASE
Create and manage SESSIONS
Send and read COOKIES
```

**Form handling example:**

```html
<form action="welcome.php" method="POST">
  Name: <input type="text" name="username">
  <input type="submit">
</form>
```
```php
<?php
// welcome.php
$user = $_POST['username'];           // data sent by POST
echo "Welcome, " . htmlspecialchars($user);   // htmlspecialchars stops XSS
?>
```

- `$_GET` reads data from the URL; `$_POST` reads data from the request body.

**Sessions in PHP:**

```php
<?php
session_start();                    // must be the first thing, before output
$_SESSION['user'] = "Rahim";        // stored on the server
echo $_SESSION['user'];
// session_destroy();               // ends the session
?>
```

**Cookie in PHP:** `setcookie("theme", "dark", time() + 3600);` (lives 1 hour); read with `$_COOKIE['theme']`.

### PHP and databases

PHP talks to MySQL with **MySQLi** or **PDO**. Use **prepared statements** to prevent SQL injection.

### PHP frameworks

```
Laravel  : the most popular modern PHP MVC framework — routing, an ORM
          (database layer), templating, all built in
```

| Framework | Note |
|---|---|
| Laravel | Most popular, MVC, Eloquent ORM, Blade templates |
| Symfony | Reusable components, enterprise use |
| CodeIgniter | Lightweight, fast |
| CakePHP, Yii, Zend/Laminas | Other PHP frameworks |

(Django is Python, Spring is Java, Express is Node.js - **not** PHP.)

| Point | PHP (server-side) | JavaScript (client-side) |
|---|---|---|
| Runs on | The server | The browser |
| Sees the database directly | Yes | No (must go through an API) |
| Source visible to user | No — only the OUTPUT is sent | Yes — the code itself is downloaded |
| Needs a server round trip | Yes, for every script run | No, for logic already in the browser |

### Why JavaScript is still needed in web development

(Written question: "need of JavaScript in web development".)
- Makes pages **interactive** (menus, sliders, pop-ups, animations) without reloading.
- **Client-side form validation** gives instant feedback.
- Changes the page using the **DOM**.
- **AJAX**: fetch data from the server in the background.
- Reduces server load and works with HTML (structure) and CSS (style). PHP cannot do these browser-side jobs.
- Also used on the server (Node.js) and in frameworks (React, Angular, Vue).

```
   BROWSER                SERVER                        DATABASE
      |                      |                              |
      |  request .php        |                              |
      | -------------------> | PHP engine RUNS the script   |
      |                      | ---------------------------> | SQL query
      |                      | <--------------------------- | rows
      |                      | builds HTML from the data    |
      |  plain HTML only     |                              |
      | <------------------- |                              |
      |                      |                              |
   the browser NEVER sees the PHP source or the SQL - only the finished HTML
```

**That last line is the whole point of server-side scripting**, and it is why database
credentials can safely live in a PHP file but never in JavaScript.

| | **Client-side** (JavaScript) | **Server-side** (PHP, Node, Python) |
|---|---|---|
| Runs on | the **user's browser** | the **web server** |
| Source code | **visible** — anyone can View Source | **never sent to the browser** |
| Can reach the database? | **no** | **yes** |
| Good for | instant interactivity, validation, animation | authentication, business logic, data |
| Security | **never trust it** — it can be disabled or edited | the real security boundary |

**PHP essentials:** code sits between **`<?php ... ?>`**; variables start with **`$`** and
need no type declaration; **`echo`** outputs; strings join with **`.`** (not `+`).
**`$_GET`** reads query-string data (**visible in the URL, limited length, bookmarkable**
— for searches), **`$_POST`** reads form-body data (**not in the URL, no size limit** — for
logins and uploads), **`$_SESSION`** holds per-user server data after `session_start()`,
and **`$_COOKIE`** reads cookies.

**The security rule that is always examined: never put user input straight into an SQL
query.** Use **prepared statements** with **PDO** or **MySQLi**, or the site is open to
**SQL injection**. Equally, escape anything you echo back to the page (`htmlspecialchars`)
or it becomes **XSS**.
The browser never sees the PHP code itself — only the finished HTML that PHP generated, which is exactly why server-side logic stays hidden from the end user.

### Common exam traps & quick MCQ facts

- PHP is a **server-side** scripting language, embeddable in HTML.
- PHP variable starts with `$`; cannot start with a digit (`$1age` invalid).
- Variables are case-sensitive.
- Concatenation operator is the **dot (.)**, not `+`.
- `strlen()` returns the number of characters in a string.
- "Not equal" is `!=` or `<>`.
- Laravel is a PHP framework; Django (Python), Spring (Java), Flask (Python), Express (Node) are not.
- PHP code is saved in `.php` files; opening tag `<?php`.
- `echo` and `print` output text. A bare string prints nothing.
- Statements end with a semicolon `;`. Comments: `//`, `#`, `/* */`.
- `session_start()` must be called before any HTML output.
- `$_GET` = URL data; `$_POST` = body data.
- PHP is interpreted (no compile step by the user), open-source.

### How to answer the previous questions

- **Which is not a valid variable name in PHP?** pick the one starting with a digit or without `$` (or with a dash/space).
- **Web framework built with PHP?** Laravel (also Symfony, CodeIgniter, CakePHP).
- **Output of `<?php "Hello World" ?>`:** nothing (no echo).
- **Correct concatenation / adding strings:** the dot `.` operator.
- **Function returning number of characters:** `strlen()`.
- **PHP is widely used ___ scripting language:** "open-source, server-side".
- **Which is not true (PHP):** choose the option claiming PHP is client-side, compiled-only or case-insensitive for variables.
- **Conditional when "1" is not equal to 5:** `if (1 != 5)` (or `<>`).
- **Client-side vs server-side advantages (Bangla):** list the 6 advantages above and a short comparison table.
- **What is PHP? Need of JavaScript:** PHP definition + the JavaScript bullet list above.

*Source (GfG): PHP Introduction, What is PHP and Why we use it?, PHP Tutorial, PHP Variables — https://www.geeksforgeeks.org/php/php-introduction/, https://www.geeksforgeeks.org/php/what-is-php-and-why-we-use-it/, https://www.geeksforgeeks.org/php/php-tutorial/, https://www.geeksforgeeks.org/php/php-variables/. Form/session/cookie code snippets, framework list and JavaScript-need bullets: not from GfG.*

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

**Full stack** web development covers everything from the browser-facing front end to the server-side back end and the database, tied together by **web servers** and **application frameworks**. A **full-stack developer** can build both the UI and the server logic and the database.

### Front end vs back end

| Point | Front end (client side) | Back end (server side) |
|---|---|---|
| What it is | What the user sees and clicks | Hidden logic, data, security |
| Runs on | Browser | Server |
| Languages | HTML, CSS, JavaScript | PHP, Python, Java, Node.js, C#, Ruby |
| Frameworks | React, Angular, Vue, Bootstrap, Tailwind | Django, Laravel, Express, Spring Boot |
| Data | Shows data | Stores/processes data (MySQL, PostgreSQL, MongoDB) |
| Concerns | UI design, responsiveness, cross-browser | APIs, authentication, database, security |

**Famous stacks:** **LAMP** = Linux + Apache + MySQL + PHP; **MEAN** = MongoDB + Express + Angular + Node.js; **MERN** = MongoDB + Express + React + Node.js; **XAMPP** = cross-platform Apache + MariaDB + PHP + Perl.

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
- Other benefits: easier maintenance (change one tier only), better **security** (the client never talks to the database directly), reusability, and parallel team work.
- Rule: the presentation tier never touches the data tier directly; it always goes through the application tier.

**Drawing hint (written question "draw three tier architecture"):** draw three boxes left to right (Client/Browser -> Application/Web server -> Database server), label each with its tier name and technologies, and put arrows both ways with "HTTP request/response" and "SQL query/result".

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

**How a web server works:**
1. User types a URL. 2. DNS gives the IP. 3. Browser opens a TCP (or TLS) connection. 4. Browser sends an HTTP request (GET/POST). 5. Server processes it (may query a database or call an app server). 6. Server returns a status code and files (HTML, CSS, JS, images). 7. Browser renders the page.

**Common web servers:**

| Server | Notes |
|---|---|
| Apache HTTP Server | Open source, released 1995-1999 (GfG gives both dates), very widely used, multi-OS, part of LAMP |
| Nginx | Released 2004, event-driven, fast, reverse proxy and load balancer |
| Microsoft IIS | Windows server, ASP.NET support |
| Apache Tomcat | Java Servlets and JSP container |
| LiteSpeed | Fast, PHP/WordPress friendly |
| Node.js | JavaScript runtime that can act as a server |
| Lighttpd | Lightweight |

(**Not web servers:** MySQL, Oracle (databases), Windows 10, Chrome (browser), Cisco mail platform is a *messaging/email system*.)

**Apache vs Nginx:**

| Aspect | Apache | Nginx |
|---|---|---|
| Processing model | Multi-threaded/process per request | Event-driven (async) |
| Static content | Slower | About 2x faster (GfG) |
| Heavy traffic | Uses more memory | Handles thousands of connections with less memory |
| Role | Web server | Web server + reverse proxy + load balancer |
| Configuration | `.htaccess`, more complex | Simpler, no `.htaccess` |
| Dynamic content | Processes inside the server (modules) | Passes to external processors (e.g. PHP-FPM) |

### What runs when a browser talks to a server

```
A Java servlet    : a small program that runs INSIDE the server's
                     container and generates the HTTP response — NOT the
                     same as a Java applet, which would run inside the
                     browser instead
```
- "What is invoked via HTTP on the Web server computer when it responds to a user's browser request?" -> a **servlet** (also CGI/server-side script).
- Servlet container example: **Tomcat**. The application server is usually installed **on top of / alongside the web server** (e.g. Tomcat behind Apache) on the server side, not on the client.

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

**Why use an application framework (written question):**
1. **Faster development** - ready-made routing, database layer, templates.
2. **Less code, fewer bugs** - tested components reused.
3. **Security** - built-in protection (CSRF tokens, input escaping, SQL-injection safety).
4. **Standard structure (MVC)** - easy teamwork and maintenance.
5. **Scalability and testing support**, large community.
6. **Consistency** across projects.
Drawbacks: learning curve, some performance overhead, less freedom.

**MVC** = Model (data) + View (UI) + Controller (logic linking both).

### What's needed to access a web-enabled application

```
A CLIENT device with a browser (or app)
NETWORK connectivity to reach the server
The APPLICATION itself, running on a server, reachable by URL
Often, AUTHENTICATION credentials to access private data
```
Also: a **DNS** service to resolve the name, and a compatible protocol (HTTP/HTTPS).

### Sample login program (client + database)

Written question: "login page using ID and password". An approximate answer:

```html
<!-- login.html -->
<form action="login.php" method="POST">
  ID: <input type="text" name="id" required>
  Password: <input type="password" name="pass" required>
  <input type="submit" value="Login">
</form>
```
```php
<?php
// login.php
$conn = new mysqli("localhost", "root", "", "company");   // connect to database
if ($conn->connect_error) { die("Connection failed"); }
$id   = $_POST['id'];
$pass = $_POST['pass'];
$stmt = $conn->prepare("SELECT password_hash FROM users WHERE user_id = ?");
$stmt->bind_param("s", $id);        // prepared statement: no SQL injection
$stmt->execute();
$stmt->bind_result($hash);
if ($stmt->fetch() && password_verify($pass, $hash)) {
    session_start();
    $_SESSION['user'] = $id;
    echo "Welcome " . htmlspecialchars($id);
} else {
    echo "Invalid ID or password";
}
?>
```
- The form (presentation tier) sends the data by POST; PHP (application tier) checks it against the `users` table (data tier).
- Passwords are stored as **hashes**, never as plain text.

| Tier | Technology examples |
|---|---|
| Presentation | HTML, CSS, JavaScript |
| Application/Logic | PHP, Java (Servlets), Node.js, Laravel, Django |
| Data | MySQL, PostgreSQL, MongoDB |

![Three-tier client server architecture: a laptop labelled Presentation (web server) reached over the Internet, connected to an Application tier, connected to a Database tier](images/three-tier-gfg.webp)

*The standard **three-tier architecture**, and each tier has one job. **Presentation tier** — what the user sees and interacts with: HTML, CSS, JavaScript running in the **browser**. **Application (logic) tier** — the **business rules**: validation, calculation, authorisation, running on the server in PHP, Node, Java or Python. **Data tier** — the **database** that stores and retrieves. The rule that makes it work is that **each tier talks only to its neighbour**: the browser **never connects directly to the database**, which is both a security boundary (credentials never reach the client) and a maintenance one. The benefit is that any tier can be **changed or scaled independently** — swap MySQL for PostgreSQL without touching the UI, or put three application servers behind a load balancer while keeping one database. Compare with **two-tier (client-server)**, where a fat client talks straight to the database — simpler, but it does not scale and exposes the database; and **n-tier**, which splits the application tier further into services. **MVC** is a related but different idea: it organises code *inside* one tier, not deployment across machines. (Diagram: GeeksforGeeks, "Three-Tier Client Server Architecture".)*
Splitting a web application into these three tiers is what lets a small site and a huge, high-traffic platform use the exact same basic architecture — just with more servers at whichever tier needs it.

### Common exam traps & quick MCQ facts

- Web servers: Apache, Nginx, IIS, LiteSpeed, Tomcat (servlet container). MySQL is **not** a web server.
- Apache is an **HTTP/web server** (open source).
- Three tiers: Presentation, Application (logic), Data.
- Servlet runs on the server; applet runs in the browser.
- WordPress = a **Content Management System (CMS)**, written in PHP, uses a database.
- Laravel (PHP), Django (Python), Spring (Java), Express (Node) are server-side frameworks.
- LAMP = Linux, Apache, MySQL, PHP.
- Nginx is event-driven; Apache is process/thread driven.
- Front end = HTML/CSS/JS; back end = server language + database.
- MVC = Model, View, Controller.
- A web server serves static content; an app server runs business logic.
- HTTP default port 80; HTTPS 443.

### How to answer the previous questions

- **Which is not a web server?** choose a database, OS or browser from the options.
- **What is invoked via HTTP on the web server computer?** servlet / server-side program.
- **WordPress can be called as:** a CMS (Content Management System), dynamic website platform.
- **Cisco mail platform type of system?** an email/messaging (collaboration) system (not from GfG; (verify) with the options given).
- **Where is the application server installed for the web server?** on the server side, behind/with the web server (e.g. Tomcat with Apache).
- **Login page program:** use the HTML form + PHP snippet above.
- **Resources needed for a web-enabled application:** client + browser, network, DNS, server with the app/database, credentials.
- **Apache is what type of server (in one phrase)?** Web server (HTTP server, open source).
- **Necessity of application framework:** the 6-point list.
- **Draw three-tier architecture:** the box diagram above.

*Source (GfG): Three-Tier Client Server Architecture in Distributed System, What is a web server - Working and Architecture, Introduction to Web Server, Difference between Apache and Nginx, Frontend vs Backend — https://www.geeksforgeeks.org/computer-networks/three-tier-client-server-architecture-in-distributed-system/, https://www.geeksforgeeks.org/what-is-a-web-server-working-and-architecture/, https://www.geeksforgeeks.org/node-js/web-server-and-its-type/, https://www.geeksforgeeks.org/computer-networks/difference-between-apache-and-nginx/, https://www.geeksforgeeks.org/blogs/frontend-vs-backend/. Login code sample, framework benefits list, Cisco mail answer: not from GfG.*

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

- **HTML = structure (skeleton), CSS = presentation (clothes), JavaScript = behaviour.**
- "Cascading" means that when several rules conflict, the browser follows an order to decide which one wins.
- Benefits: separation of content and style, one stylesheet for the whole site, faster pages (cached files), responsive design, less repeated code.

### CSS syntax

```css
selector {
    property: value;
    property2: value2;
}
/* example */
p {
    color: red;
    font-size: 16px;
}
```
- **Selector** picks the HTML element (`p`, `.class`, `#id`).
- **Declaration** = property + value; the block is inside `{ }`; each ends with `;`.

**Selector types:** element `p`, class `.note`, id `#header`, universal `*`, group `h1, h2`, descendant `div p`, attribute `[type="text"]`, pseudo-class `a:hover`, pseudo-element `p::first-line`.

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
| Location | `style` attribute of a tag | `<style>` in `<head>` | Separate `.css` file with `<link>` |
| Scope | One element | One page | Every linked page |
| Reusability | None | Within the page | Across the website |
| Priority | Highest | Medium | Lowest |
| HTML file size | Grows | Grows | Smaller (CSS file is cached) |
| Maintainability | Poor | OK for a single page | Best — one place to update everything |
| Best for | Quick, one-off overrides | Small experiments, single pages | Real, multi-page sites |

**Full example (all three):**

```html
<head>
  <link rel="stylesheet" href="style.css">      <!-- external -->
  <style> h1 { color: blue; } </style>          <!-- internal -->
</head>
<body>
  <h1 style="color: green;">Hello</h1>          <!-- inline -->
</body>
```
The heading shows **green**: inline beats internal, and internal beats external. A 4th way is `@import url("style.css");` inside CSS.

### Cascade and specificity (which rule wins)

1. **Inline** style (highest).
2. **ID** selector (`#id`).
3. **Class / pseudo-class / attribute** (`.class`, `:hover`, `[type]`).
4. **Element / pseudo-element** (`p`, `::before`) (lowest).
- If specificity is equal, the rule written **last** wins.
- `!important` overrides normal rules (use rarely).

### Common CSS properties (frequent MCQs)

| Job | Property | Example |
|---|---|---|
| Text colour | `color` | `color: red;` |
| Background | `background-color` | `background-color: #eee;` |
| Font size | `font-size` | `font-size: 16px;` |
| **Thickness / boldness of text** | **`font-weight`** | `font-weight: bold;` (or 100-900) |
| Font family | `font-family` | `font-family: Arial;` |
| Italic | `font-style` | `font-style: italic;` |
| Alignment | `text-align` | `text-align: center;` |
| Underline | `text-decoration` | `text-decoration: none;` |
| Spacing | `margin`, `padding` | `margin: 10px;` |
| Frame | `border` | `border: 1px solid black;` |
| Size | `width`, `height` | `width: 50%;` |
| Layout | `display`, `position`, `float`, flex, grid | `display: flex;` |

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

| Point | Padding | Margin |
|---|---|---|
| Position | Inside the border | Outside the border |
| Background colour | Shows the element's background | Always transparent |
| Purpose | Space around content | Space between elements |
| Negative values | Not allowed | Allowed |

**Worked example:** `width: 200px; padding: 10px; border: 5px solid; margin: 20px;` With default `content-box`, total visible width = 200 + 2x10 + 2x5 = **230 px**; with the margin the element takes 230 + 2x20 = **270 px** of room. With `box-sizing: border-box`, the 200 px already includes padding and border.

### CSS frameworks

Pre-written CSS code providing a ready-made starting point, so a project doesn't rebuild common styling patterns from scratch.
```
Bootstrap   : the most widely used CSS framework — grid system, ready
             components (buttons, navbars, forms)
Tailwind CSS   : a "utility-first" framework — style directly in HTML
             using small, single-purpose classes
Bulma            : a modern, Flexbox-based framework
```
Other names: Foundation, Materialize, Semantic UI. Advantages: fast development, responsive grid, consistent look, cross-browser. Disadvantages: larger file size, sites look alike, learning each framework's classes.

| Type | Written | Scope | Priority | Use it when |
|---|---|---|---|---|
| **Inline** | `style="..."` **on the element** | that **one element** | **highest** | a one-off override; **avoid in general** |
| **Internal** | `<style>` in the **`<head>`** | **that one page** | middle | a single page with unique styling |
| **External** | a separate **`.css`** file linked with `<link>` | **every page that links it** | lowest | **almost always — the professional choice** |

**Why external wins:** one file styles the whole site, so a change is made **once**; and the
browser **caches it**, so it is downloaded once rather than with every page. That is better
for both maintenance and speed.

**The cascade** decides who wins when rules conflict, in this order:
**`!important` → inline style → ID (`#id`) → class/attribute/pseudo-class (`.class`) →
element (`p`) → browser default**; and when two rules have **equal specificity, the one
written later wins**.

**Specificity is scored** as (inline, id, class, element): `#nav .item a` scores 0-1-1-1 and
beats `.item a` at 0-0-1-1 regardless of order.

**The box model**, the other certainty: every element is **content → padding → border →
margin**, from inside out. By default **width applies to the content only**, so padding and
border are *added* to it — which is why **`box-sizing: border-box`** is set in almost every
modern stylesheet, making width include padding and border. **Padding is inside the border,
margin is outside it** is the standard one-line distinction. For layout, **Flexbox** handles
one dimension (a row or a column) and **Grid** handles two at once.
As the scope widens from inline to external, maintainability improves — changing one external stylesheet updates every page that links to it, instead of hunting through inline styles scattered across the whole site.

### Common exam traps & quick MCQ facts

- CSS = Cascading Style Sheets.
- Boldness/thickness of text = **font-weight** (not font-size, not font-style).
- Inline CSS has the **highest** priority; external the lowest.
- External CSS is linked using `<link>` inside `<head>`; internal uses `<style>`.
- Inline CSS uses the `style` attribute.
- Box model layers: content, padding, border, margin.
- Padding is inside the border; margin is outside.
- Bootstrap, Tailwind CSS, Bulma, Foundation are CSS frameworks.
- CSS comments: `/* ... */` (HTML comments: `<!-- -->`).
- Class selector uses `.`, id selector uses `#`.
- File extension `.css`.
- `color` changes text colour; `background-color` changes the background.

### How to answer the previous questions

- **Which CSS property sets thickness/boldness of text?** `font-weight`.
- **What is CSS? Types with examples (Bangla):** define CSS, then explain inline / internal / external with one code line each and the comparison table.
- **What is CSS? What is a CSS framework? Name 3:** definition + "ready-made CSS library"; Bootstrap, Tailwind CSS, Bulma.
- **Difference between padding and margin in the Box Model:** use the padding vs margin table and the ASCII box.
- **How many ways can a developer use CSS in a page:** three (inline, internal, external); mention `@import` as an extra way.

*Source (GfG): Difference between Inline, Internal and External CSS, CSS Box Model, CSS Specificity — https://www.geeksforgeeks.org/css/difference-between-inline-internal-and-external-css/, https://www.geeksforgeeks.org/css/css-box-model/, https://www.geeksforgeeks.org/css/css-specificity/. Property table, selector list, box-size worked example, framework extras: not from GfG.*

**Previous MCQ questions:**
- **Which CSS property is used to set the thickness or boldness of the text?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*

**Previous Written questions:**
- **(ক) CSS কী? CSS এর প্রকারভেদসমূহ উদাহরণসহ আলোচনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 compact it 411 (ET: N/A)]*
- **What is CSS? What is CSS framework? Write down 3 CSS framework name?** *[BEPZA Programmer 03.11.2023 compact it 562 (ET: N/A)]*
- **(খ) CSS Box Model এ ‘Padding’ এবং ‘Margin’ এরিয়ার মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 compact it 623 (ET: N/A)]*
- **(খ) CSS কী? কতভাবে একজন Website develop কারী তার page-এ CSS ব্যবহার করতে পারে।** *[Software Assistant Programmer 13.10.2022 compact it 708 (ET: N/A)]*

## Web Security & Browser Same-Origin Policy (0, 2)

Browsers enforce strict rules about which web pages may access which resources, specifically to stop one malicious site from stealing another site's data.

### Why this topic exists
- Your browser holds cookies, tokens and sessions for many sites at once (bank, email, social media).
- Every request a browser sends carries those credentials automatically.
- Without rules, a malicious page open in another tab could read your bank data. The **Same-Origin Policy** is the basic rule that prevents this. **CORS** is the controlled way to relax it.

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
- Definition (GfG): a browser security feature that restricts a document or script loaded by one origin from accessing or interacting with documents or scripts of another origin.

#### Origin comparison (base URL `https://geeksforgeeks.com/`)

| URL | Same origin? | Reason |
|---|---|---|
| `https://geeksforgeeks.com/example1` | Yes | Only the path differs |
| `https://geeksforgeeks.com/example/example.html` | Yes | Only the path differs |
| `http://geeksforgeeks.com/example` | No | Protocol differs |
| `https://practice.geeksforgeeks.com/example` | No | Host (subdomain) differs |
| `http://www.geeksforgeeks.com/example` | No | Host and protocol differ |
| `https://geeksforgeeks.com:81/example` | No | Port differs |

- Path, query string and fragment **never** matter.
- Default ports: HTTP 80, HTTPS 443.
- Old Internet Explorer did not check the port (GfG note).

#### What SOP blocks and allows
- **Blocks:** reading an iframe's content from another origin, XMLHttpRequest/fetch responses from another origin, sharing cookies/session data across origins.
- **Allows (loading, not reading):** embedding images, scripts, stylesheets and videos from other sites - but JavaScript cannot read their contents.
- Cookies are checked by **host only** (not protocol or port).
- **Limits of SOP:** it does not stop CSRF (use anti-CSRF tokens) or XSS (restrict external scripts, escape output).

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

Example: page at `http://localhost:3000` calls an API at `http://localhost:5000` (different port, so cross-origin).
```
GET /api/users HTTP/1.1
Host: localhost:5000
Origin: http://localhost:3000

HTTP/1.1 200 OK
Access-Control-Allow-Origin: http://localhost:3000
```

#### Simple vs preflight requests

| Point | Simple request | Preflight request |
|---|---|---|
| Sent | Directly | Browser first sends an automatic `OPTIONS` request |
| Methods | GET, HEAD, POST | PUT, PATCH, DELETE (and others) |
| Headers | Only CORS-safelisted | Custom headers such as `Authorization` |
| Content-Type | text/plain, form-urlencoded, multipart/form-data | `application/json` |

Preflight exchange:
```
OPTIONS /api/users
Origin: http://localhost:3000
Access-Control-Request-Method: PUT

204 No Content
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Authorization, Content-Type
```

#### Common CORS headers

| Header | Purpose |
|---|---|
| `Access-Control-Allow-Origin` | Which origins are allowed |
| `Access-Control-Allow-Methods` | Which HTTP methods are allowed |
| `Access-Control-Allow-Headers` | Which request headers are allowed |
| `Access-Control-Allow-Credentials` | Allow cookies/credentials |
| `Access-Control-Expose-Headers` | Which response headers JS may read |
| `Access-Control-Max-Age` | How long the preflight result is cached |

#### Fixing a CORS error (Express.js)
```javascript
import express from "express";
import cors from "cors";
const app = express();
app.use(cors({ origin: "http://localhost:3000", methods: ["GET","POST"] }));
app.listen(5000);
```
- Install with `npm install cors`.
- A CORS error is **fixed on the server**, not in the front-end code.
- CORS is enforced **only by browsers**. Postman, cURL and server-to-server calls ignore it - so "works in Postman, fails in browser" is a classic symptom.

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

**An "origin" is the triple scheme + host + port.** All three must match, or it is a
different origin:

| Compared with `https://site.com/a` | Same origin? | Why |
|---|---|---|
| `https://site.com/b/c` | **yes** | only the path differs, and the path is not part of the origin |
| `http://site.com/a` | **no** | different **scheme** |
| `https://api.site.com/a` | **no** | different **host** — a subdomain counts as different |
| `https://site.com:8080/a` | **no** | different **port** |

**The Same-Origin Policy** stops a script on one origin from **reading** data from another.
Without it, a malicious page you visited could quietly issue requests to your bank in
another tab **with your cookies attached** and read the replies — so the policy is the
foundation of browser security.

**CORS (Cross-Origin Resource Sharing) is the controlled exception.** The **server being
called** decides, by sending **`Access-Control-Allow-Origin`**. For anything beyond a
simple GET or POST, the browser first sends a **preflight `OPTIONS` request** asking whether
the real request is permitted.

**The point students most often get backwards: CORS is a relaxation of security, not a
security feature, and it is enforced by the *browser*, granted by the *server*.** A CORS
error is the browser refusing to hand the response to your JavaScript — the request may
well have reached the server and been processed. And because it is browser-enforced, CORS
offers **no protection against curl, Postman or a server-to-server call**.

Note too that the policy blocks **reading**, not **loading**: `<img>`, `<script>`, `<link>`
and `<iframe>` may freely load cross-origin resources — which is exactly why **CSRF** is
still possible and needs its own defence (**SameSite cookies** and **anti-CSRF tokens**).
The Same-Origin Policy's default is always "no" — CORS is simply the server's way of explicitly saying "yes, but only for these specific trusted origins."

### Clickjacking and frame-navigation policy

**Clickjacking (UI redressing):** an attacker hides a malicious page (or a specific button on it) behind — or inside — an invisible frame layered over a legitimate-looking page, tricking the user into clicking something they never intended to click.
- Example scenario (GfG): a spam page shows a "Free iPhone" button, but a bank's fund-transfer page is hidden behind it in an `<iframe>`. The click triggers the hidden action.
- The attack relies on the HTML `<iframe>` tag with the target URL in `src`.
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

| X-Frame-Options value | Effect |
|---|---|
| `DENY` | Page can never be framed, even by the same domain |
| `SAMEORIGIN` | Framing allowed only within the same domain |
| `ALLOW-FROM uri` | A specific domain may frame it (obsolete in modern browsers - not from GfG) |

- User awareness: be careful clicking on unfamiliar or ad-heavy pages; avoid opening email from untrusted senders.

**Frame-navigation policy (not from GfG — a browser security-course concept explaining WHY a specific SOP rule is safe, not itself a GfG page):** browsers must also decide when one frame (A) is allowed to **navigate** (redirect) another frame (B) to a new URL — not just read its content. The rule browsers settled on is the **descendant policy**: a frame may navigate another frame only if that frame is its own descendant (nested inside it).
- **Why this specific rule is safe:** frame A already fully controls every pixel inside the on-screen area it owns. So if frame B is drawn *inside* the region that A owns on the page, A could already remove B entirely and draw its own replacement content in that exact same space — the user would see no difference either way. Letting A also navigate B (instead of replacing it) therefore grants A no *new* power it didn't already have — this is sometimes called **"pixel delegation."**
- **Why it must be restricted to descendants:** if B sits **outside** the area A visually owns, A has no legitimate claim over those pixels — letting A navigate a same-page sibling or an unrelated top-level frame would let a malicious page silently replace another, unrelated site's content the user is looking at, which is exactly the **frame-navigation / clickjacking-style phishing attack** this policy exists to prevent.

| Relationship | May frame A navigate it? | Why |
|---|---|---|
| **A → its own descendant frame B** | **yes** | A owns that region of the screen, so it may decide what appears there |
| **A → an unrelated frame C** | **no** | C belongs to another part of the page; letting A redirect it would allow one site to silently swap another site's content |
| **A → read B's content (different origin)** | **no** | the **Same-Origin Policy** still applies — navigating is not reading |

**The distinction is between *navigating* a frame and *reading* it.** A parent may point a
child frame at a new URL, but it still **cannot see inside** that frame if the origin
differs. That is what makes embedded payment forms and OAuth popups workable **and** safe.

**Clickjacking** is the attack this area is really about: an attacker loads **your** site in
a **transparent iframe** over their own page, so the victim thinks they are clicking the
attacker's harmless button while actually clicking **"Transfer money" or "Delete account"**
on yours.

**The defences**, which are the examinable answer:

| Header / attribute | Effect |
|---|---|
| **`X-Frame-Options: DENY`** or **`SAMEORIGIN`** | the browser **refuses to render your page in a frame** at all, or only on your own site |
| **CSP `frame-ancestors 'self'`** | the modern replacement, with finer control |
| **`sandbox`** on an iframe | strips scripts, forms and navigation from embedded content unless explicitly re-allowed |
| **Frame-busting JavaScript** | the old method — **unreliable**, and bypassable |
A frame may only navigate frames it visually contains — never a sibling or unrelated frame elsewhere on the page.

### Other web security basics (short)
- **XSS:** attacker's script runs in a victim's page; defend by escaping output and using CSP.
- **CSRF:** a malicious site makes your browser send an authenticated request; defend with anti-CSRF tokens and SameSite cookies.
- **HTTPS** protects data in transit; **HttpOnly** cookies hide cookies from JavaScript.

### Common exam traps & quick MCQ facts
- Origin = **protocol + host + port**.
- Path/query/fragment differences do **not** change the origin.
- `http` vs `https` = different origins; different port = different origin; subdomain = different origin.
- SOP is enforced by the **browser**; CORS is enabled by the **server**.
- CORS header: `Access-Control-Allow-Origin`.
- Preflight uses the **OPTIONS** method.
- CORS does not apply to Postman/cURL/server-to-server requests.
- SOP allows **loading** cross-origin images/scripts but not **reading** them with JavaScript.
- SOP alone does not stop CSRF or XSS.
- Clickjacking = **UI redressing**; defend with **X-Frame-Options** or CSP `frame-ancestors`.
- `X-Frame-Options: DENY` blocks all framing.
- A frame may navigate only its **descendant** frames (descendant policy).

### How to answer the previous questions

- **"What is CORS in web development?"** (BIWTA 2022) Give the definition (controlled exception to SOP), the Origin / `Access-Control-Allow-Origin` 4-step flow, simple vs preflight, and the Express `cors` fix. Add the SOP definition first.
- **"Frames A and B from different origins - why is it reasonable to allow A to navigate B only based on display-area ownership?"** (Combined Bank 2023) Use the frame-navigation section: A controls all pixels in its own area, so navigating a nested B gives it no new power (pixel delegation); outside its area, navigation would let A replace unrelated content and enable phishing/clickjacking-style attacks. Hence the **descendant policy**. Mention the diagram.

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

### Why frameworks exist at all

```
Plain JavaScript/jQuery updating the DOM directly becomes hard to manage
    as an app grows -- code turns into a tangle of manual DOM edits
Frameworks organise the UI into COMPONENTS, each managing its own small
    piece of state and markup, making large applications maintainable
```
- A **component** = a reusable piece of UI (a button, a navbar, a product card) with its own markup, logic and state.
- Analogy: building with LEGO bricks instead of carving one big block.

### React in detail
- "The JavaScript library of User Interfaces", created by **Facebook** (2011; first public release 2013).
- **Component-based**, **Virtual DOM**, **JSX** (HTML-like syntax inside JavaScript), **one-way data binding**, **React Native** for mobile.
- It is a *library*: routing and state need extra packages (React Router, Redux, Context API).

```jsx
function Hello({ name }) {
  return <h1>Hello, {name}!</h1>;
}
```
This component returns an `<h1>`; `{name}` inserts a JavaScript value.

### Angular in detail
- Developed by **Google** (2010 as AngularJS). A **TypeScript-based full framework** that uses the regular DOM.
- **Two-way data binding** (model and view stay in sync), **MVC**-style structure, **dependency injection**, **Angular CLI**, built-in routing, forms, HTTP, PWA support.
- Best for large enterprise single-page applications. Steepest learning curve.

### Vue in detail
- Created by **Evan You**, a former Google employee, in **2014**; lightest of the three (about 23 KB core per GfG).
- **Progressive:** use as a small library or a full framework.
- **Reactivity** (DOM updates automatically when data changes), **Single File Components** (template + script + style in one `.vue` file), official **Vue Router** and **Vuex**.
- Follows MVVM; easiest to learn.

### Comparison

| Point | React | Angular | Vue |
|---|---|---|---|
| Type | Library | Full framework | Progressive framework |
| Language | JavaScript (JSX) | TypeScript | JavaScript |
| Learning curve | Moderate | Steep | Gentle |
| Best for | Flexible, high-performance UIs | Large enterprise apps | Quick adoption, smaller teams |
| Mobile | React Native | Ionic/NativeScript | NativeScript/Capacitor |

More points (GfG):

| Feature | React | Angular | Vue |
|---|---|---|---|
| Initial release | 2011 | 2010 | 2014 |
| Developer | Facebook | Google | Evan You |
| Architecture | Component-based | MVC | MVVM |
| DOM | Virtual DOM | Regular DOM | Virtual DOM |
| Data binding | One-way | Two-way | One-way |
| State management | Redux, Context API | RxJS, NgRx | Vuex |
| Tooling | React Dev Tools | Angular CLI | Vue Devtools |
| Used by | Facebook, Airbnb, Netflix | Google, Upwork, MS Office | Upwork, Netflix, Nintendo |

Note: version numbers and sizes in GfG are dated; treat them as "as of the article" (verify).

### Virtual DOM explained
1. State changes.
2. The framework builds a new lightweight copy of the DOM in memory (**Virtual DOM**).
3. It **diffs** the new copy against the old one.
4. Only the **changed** parts are written to the real DOM.
- Real DOM updates are slow; the Virtual DOM cuts them to the minimum.

```
   state changes
        |
        v
   build a NEW virtual DOM (a lightweight JS copy of the tree)
        |
        v
   DIFF it against the previous virtual DOM      <-- "reconciliation"
        |
        v
   patch ONLY the changed nodes into the REAL DOM
```

**Why this is faster, which is the question:** touching the **real DOM is expensive** — each
change can force the browser to recalculate layout and repaint. The **virtual DOM is just a
JavaScript object**, so building and comparing it is cheap. React therefore does the
expensive work **once, in batch, on the few nodes that actually changed**, instead of many
times on the whole tree.

| | **React** | **Angular** | **Vue** |
|---|---|---|---|
| It is a | **library** (UI only) | **full framework** | progressive framework |
| By | **Meta** | **Google** | Evan You |
| Language | JavaScript + **JSX** | **TypeScript** | JavaScript |
| Data binding | **one-way** | **two-way** | **two-way** |
| DOM | **virtual DOM** | real DOM + change detection | virtual DOM |
| Learning curve | moderate | **steep** | **easiest** |

**One-way vs two-way binding** is the other standard comparison: React's **one-way** flow
means data moves **parent → child** only, and a child changes things by calling a callback —
more code, but the data flow stays **predictable and debuggable**. Angular and Vue's
**two-way** binding keeps the model and view in sync automatically — less code, but harder
to trace when something changes unexpectedly.

Other React vocabulary: **components** (reusable pieces of UI), **props** (data passed
**in**, read-only), **state** (data owned and changed by the component), and **hooks**
(`useState`, `useEffect`) for state and lifecycle in function components.
React's Virtual DOM is exactly why frameworks outperform naive manual DOM updates at scale — it calculates the smallest possible real-DOM change needed, instead of re-rendering everything.

### One-way vs two-way data binding
- **One-way:** data flows model -> view only (React, Vue by default); predictable.
- **Two-way:** changes in the view update the model and vice versa (Angular); convenient but harder to trace.

### Common exam traps & quick MCQ facts
- React = **library** by Facebook; Angular = **framework** by Google; Vue = by **Evan You**.
- Angular uses **TypeScript**.
- React uses **JSX** and the **Virtual DOM**.
- Angular uses **two-way** data binding; React uses **one-way**.
- Vue is the lightest and easiest; Angular is the steepest.
- React Native builds mobile apps with React.
- Redux is for React state; Vuex for Vue; NgRx/RxJS for Angular.
- Angular follows **MVC**; Vue follows **MVVM**.
- All three are JavaScript-based and build **component-based** UIs, usually for **SPAs**.
- Vue Router / React Router / Angular Router handle routing.

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"Name three JS frameworks."** React, Angular, Vue.
- **"Library vs framework."** React is a library; Angular a full framework.
- **"What is the Virtual DOM?"** Use the four steps above.
- **"Compare React and Angular."** Use the tables (language, binding, DOM, learning curve).
- **"Why use a framework?"** Components keep large UIs maintainable.

*Source (GfG): React VS Angular VS Vue - Which Framework is the Best? — https://www.geeksforgeeks.org/blogs/react-vs-angular-vs-vue-which-framework-is-the-best/*

## Node.js & Server-Side JavaScript (0, 0)

Since this bank's chapter already contrasts client-side JavaScript with server-side PHP, Node.js — which lets the SAME language run on both sides — is a very plausible, closely related next topic.

### What Node.js is

A **runtime environment** that lets JavaScript run **outside the browser**, on a server, built on Google Chrome's V8 JavaScript engine.

- Node.js is **not a language** and **not a framework** - it is a runtime (like the JVM for Java).
- Three main features (GfG): built on the **V8 engine**, **asynchronous/event-driven (non-blocking)** architecture, **scalable** network applications.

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

Analogy: a waiter in a restaurant takes order A, passes it to the kitchen, and immediately takes order B instead of standing and waiting for A's food. That waiter is the **event loop**.

### Hello World and running

```javascript
console.log("Hello, World!");
```
Save as `index.js` and run `node index.js`. No browser is needed.

### A minimal Node.js web server

```javascript
const http = require('http');
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World');
});
server.listen(3000);
```
- `require('http')` loads the built-in HTTP module.
- `createServer` runs the callback for each request (`req`) and sends a response (`res`).
- `writeHead(200, ...)` sets status 200 OK and a header; `res.end()` sends the body.
- `listen(3000)` waits on port 3000. Visit `http://localhost:3000`.
- In practice, most real projects use **Express.js**, a framework on top of Node.js, for easier routing and middleware, rather than the raw `http` module.

Express version:
```javascript
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Hello, World!'));
app.listen(3000);
```

### Node.js building blocks
- **Modules:** reusable code files (`require` / `import`); built-ins like `http`, `fs`, `path`.
- **npm:** the package manager and registry (`npm install express`).
- **Asynchronous patterns:** callbacks, **Promises**, **async/await**.
- **Buffers and Streams:** handle binary data and large files piece by piece.
- **package.json:** project metadata and dependency list.
- **REPL:** type `node` for an interactive prompt.

### Node.js vs browser JavaScript

| Point | Browser JS | Node.js |
|---|---|---|
| Runs in | Web browser | Server / command line |
| Has | DOM, `window`, `document` | File system, network, OS access (`fs`, `http`) |
| Typical use | Interactive pages | APIs, servers, tools |

### Traditional server-side vs Node.js

| Point | Traditional server-side (PHP) | Node.js |
|---|---|---|
| Language | Often different from the front end | Same JavaScript as the front end |
| Request handling | Often one thread/process per request | Single-threaded, non-blocking event loop |
| Best for | Traditional page-rendering sites | Real-time apps, APIs, high-concurrency I/O |

![Node.js server architecture: incoming requests enter an event queue, a single event loop processes them, long-running operations are handed to a thread pool which talks to the database, file system and networks, and completed operations return to the event queue](images/nodejs-eventloop-gfg.png)

*How **one thread serves thousands of connections**. Requests pile into the **event queue**; the **single-threaded event loop** picks them up one at a time. If a request needs only CPU work it is handled immediately; if it needs **I/O** — database, file system, network — the loop **hands it to the thread pool and moves straight on to the next request instead of waiting**. When the I/O finishes, "operation completed" puts a **callback back on the event queue** to be run. That is what **non-blocking, asynchronous, event-driven** means, and it is why Node handles huge numbers of concurrent connections on modest hardware: a traditional server spawns **a thread per connection** (each costing memory and context switches), while Node keeps **one loop plus a small pool**. The consequence to remember is the flip side: because there is **only one thread running your JavaScript**, a **CPU-heavy task blocks everything** — the whole server stalls until it finishes. So **Node is excellent for I/O-bound work** (APIs, chat, streaming, real-time apps) and **poor for CPU-bound work** (video encoding, heavy computation), which should be moved to worker threads or another service. Callbacks, **Promises** and **async/await** are the three generations of syntax for writing this asynchronous code. (Diagram: GeeksforGeeks, "Node.js Event Loop".)*
The event loop is Node's whole trick: instead of dedicating a thread to each connection and waiting, it juggles many connections on one thread, moving to the next as soon as one starts waiting on something slow.

### Advantages and disadvantages
- Advantages: one language everywhere, fast for I/O, huge npm ecosystem, great for real-time apps (chat, streaming), easy to scale.
- Disadvantages: poor fit for **CPU-heavy** work (a long calculation blocks the single thread), callback-style code can get messy, rapidly changing libraries.

### Common exam traps & quick MCQ facts
- Node.js = **runtime environment**, not a language or framework.
- Built on Chrome's **V8** engine.
- **Non-blocking, event-driven, single-threaded** (with an event loop).
- Lets JavaScript run **server-side**.
- Default package manager: **npm**.
- Express.js is the most popular Node framework.
- Run a file with `node file.js`.
- Good for **I/O-heavy** apps; weak for **CPU-heavy** tasks.
- `require()` loads modules (CommonJS); `import` is the ES module form.
- Node.js was created by Ryan Dahl (2009) (not from GfG).

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"What is Node.js?"** Runtime environment running JavaScript outside the browser on V8.
- **"Why is Node.js fast?"** Non-blocking event loop, V8 engine.
- **"Node.js vs PHP."** Use the second table.
- **"Which engine does Node use?"** V8.
- **"Write a simple Node server."** Use the 6-line `http` example.

*Source (GfG): Node.js Introduction, Node.js and Modern Server-Side Development — https://www.geeksforgeeks.org/node-js/node-js-introduction/, https://www.geeksforgeeks.org/node-js/node-js-and-modern-server-side-development/*

## Responsive Web Design & Media Queries (0, 0)

Since CSS is already covered in this bank, responsive design — making that CSS adapt to different screen sizes — is a very plausible, practical next topic given how universal mobile browsing has become.

### What responsive design is

A design approach where a **single** website layout automatically adjusts to look good on any screen size — desktop, tablet or phone — instead of building a separate site for each device.

- Analogy: water takes the shape of any container; a responsive page takes the shape of any screen.
- Three classic ingredients: **fluid grids**, **flexible images**, **media queries** (the term comes from Ethan Marcotte, not from GfG).
- Needs the **viewport meta tag** in `<head>`:
```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```
Without it, mobile browsers pretend the screen is about 980 px wide and zoom out.

### Media queries

CSS3 rules that apply only when the browser/screen matches certain conditions ("rules based on the characteristics of the user's device or viewport").

Syntax:
```css
@media mediaType and (condition) {
  /* CSS rules applied if the condition is true */
}
```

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

#### Media types

| Type | Targets |
|---|---|
| `all` | All devices (the default when omitted) |
| `print` | Printers / print preview |
| `screen` | Phones, tablets, TVs, computer screens |
| `speech` | Screen readers |

#### Common media features
- **Width/height:** `(max-width: 800px)`, `(min-width: 768px)`.
- **Orientation:** `(orientation: landscape)` or `portrait`.
```css
@media (orientation: landscape) {
  .container { background-color: #b3ffcc; }
}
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

Typical breakpoints (GfG):

| Device | Width range |
|---|---|
| Mobile | 320px - 480px |
| Tablets | 481px - 768px |
| Laptops | 769px - 1024px |
| Desktops | 1025px - 1200px |

### The five steps of responsive design
1. **Define breakpoints.**
2. **Write media queries** using `min-width` / `max-width`.
3. **Adjust layouts** with **Flexbox** and **CSS Grid**.
4. **Test** on many devices.
5. **Refine** - responsive design is an ongoing process.

### Full worked example

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Media Query Example</title>
  <style>
    .container {
      width: 90%;
      margin: 50px auto;
      padding: 20px;
      background-color: white;
      border: 1px solid #ccc;
    }
    @media (max-width: 800px) {
      .container { background-color: #ffcccb; }
    }
  </style>
</head>
<body>
  <div class="container"><h2>Responsive Media Query Test</h2></div>
</body>
</html>
```
- On a wide screen the box is white; shrink the window to 800 px or less and it turns pink.
- `width: 90%` makes the box fluid.

### Mobile-first example

```css
.menu { display: block; }               /* phones: stacked */
@media (min-width: 768px) {
  .menu { display: flex; }              /* tablets+: side by side */
}
```

| Point | Desktop-first | Mobile-first |
|---|---|---|
| Base styles for | Large screens | Small screens |
| Media queries add | Complexity is REMOVED for small screens | Complexity is ADDED for large screens |
| Query type | Usually `max-width` | Usually `min-width` |
| Generally recommended? | Older approach | Yes — matches how most users browse today |

```css
/* mobile first: write the base styles for the SMALLEST screen ... */
.container { display: block; }

/* ... then ADD complexity as the screen grows */
@media (min-width: 768px)  { .container { display: flex; } }      /* tablet  */
@media (min-width: 1024px) { .container { max-width: 1200px; } }  /* desktop */
```

| Device | Typical breakpoint | Layout |
|---|---|---|
| **Mobile** | **< 768px** | single column, **stacked**, hamburger menu |
| **Tablet** | **768-1024px** | two columns, adjusted spacing |
| **Desktop** | **> 1024px** | full multi-column layout |

**One HTML document and one stylesheet serve every device** — that is what makes it
*responsive*, as opposed to maintaining a separate `m.site.com`.

**The three ingredients of responsive design:**
**1. Fluid grids** — widths in **% , `rem`, `vw`, `fr`** rather than fixed pixels.
**2. Flexible images** — `max-width: 100%` so an image never overflows its container.
**3. Media queries** — different CSS at different widths.

**The viewport meta tag is mandatory and is the most common omission:**
`<meta name="viewport" content="width=device-width, initial-scale=1">` — without it a phone
pretends to be about 980px wide and renders a shrunken desktop page, and **the media queries
never fire**.

**Mobile-first** means writing the base CSS for the smallest screen and using **`min-width`**
queries to add complexity upward. It is preferred because it forces you to decide what
genuinely matters, and it keeps phones — the majority of traffic — from downloading and
overriding desktop styles. **Responsive vs adaptive:** responsive **flows continuously** at
any width; adaptive snaps between a few **fixed layouts**.
Responsive design's whole point is that this is the *same* underlying page — media queries are just CSS rules deciding which styles apply at which screen width.

### Responsive vs adaptive vs separate mobile site
- **Responsive:** one fluid layout that adapts continuously.
- **Adaptive:** several fixed layouts chosen per screen size (not from GfG).
- **Separate mobile site (m.example.com):** two codebases - costly to maintain.

### Common exam traps & quick MCQ facts
- Media queries are a **CSS3** feature.
- Keyword: `@media`.
- `min-width` = at least; `max-width` = at most.
- Viewport meta tag: `width=device-width, initial-scale=1`.
- Default media type = **all**.
- `speech` media type targets screen readers.
- Percentages (%) give fluid layouts; `max-width: 100%` makes images flexible.
- Mobile-first uses `min-width` queries.
- Flexbox and CSS Grid are the layout tools for responsive design.
- Breakpoints are widths where the layout changes.
- Responsive design = one site for all devices.

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"What is responsive web design?"** First paragraph + fluid grids/flexible images/media queries.
- **"Write a media query for screens up to 600px."** `@media (max-width: 600px) { ... }`.
- **"What is a breakpoint / viewport?"** See above.
- **"Mobile-first vs desktop-first."** Use the table.
- **"Which meta tag makes a page responsive?"** The viewport meta tag.

*Source (GfG): Responsive Web Design Using Media Queries — https://www.geeksforgeeks.org/html/responsive-web-design-using-media-queries/*

## Web Accessibility (WCAG) (0, 0)

Since this bank's HTML topic already touches on accessibility benefits of semantic tags, a dedicated question on the formal accessibility standard — WCAG — is a plausible next step.

### What WCAG is

The **Web Content Accessibility Guidelines**, published by the **W3C's Web Accessibility Initiative (WAI)**, define how to make web content usable by people with disabilities (visual, hearing, motor, cognitive).

- W3C = **World Wide Web Consortium**; WAI = **Web Accessibility Initiative**.
- Audience: designers, developers, content creators, organisations needing legal compliance, policy makers, and users.
- Accessibility also helps everyone: captions help in a noisy bus, keyboard shortcuts help power users, good contrast helps in sunlight.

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

Examples for each:

| Principle | Example success criteria |
|---|---|
| Perceivable | Alt text for images, captions/transcripts, sufficient contrast, resizable text |
| Operable | Everything usable by keyboard, no keyboard traps, enough time to read, no flashing content |
| Understandable | Clear language, predictable navigation, helpful form error messages and labels |
| Robust | Valid HTML, proper ARIA roles, works with screen readers |

### Conformance levels

```
Level A    : the most basic accessibility requirements — minimum
Level AA     : addresses a WIDER range of barriers — most organisations
             target this level, balancing accessibility with practicality
Level AAA      : the HIGHEST, strictest level — not always achievable for
             every piece of content
```

### Version timeline

| Version | Year | Note |
|---|---|---|
| WCAG 1.0 | 1999 | Foundation |
| WCAG 2.0 | 2008 | Four POUR principles, detailed success criteria |
| WCAG 2.1 | 2018 | Added cognitive-disability and mobile criteria |
| WCAG 2.2 | (GfG: "in development") | Newer; it has since been published (not from GfG, verify) |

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

Code examples:
```html
<img src="dog.jpg" alt="A brown dog catching a frisbee">
<label for="email">Email</label>
<input type="email" id="email">
<button aria-label="Close dialog">X</button>
<nav> ... </nav>  <main> ... </main>
```
- `alt` text describes the image; use `alt=""` for purely decorative images.
- `<label for>` ties a label to an input so screen readers announce it.
- **ARIA** attributes (`aria-label`, `role`) add meaning when plain HTML is not enough (not from GfG).
- Contrast: WCAG AA asks for about 4.5:1 for normal text (not from GfG).

### Assistive technologies
- **Screen readers** (NVDA, JAWS, VoiceOver) read the page aloud.
- Screen magnifiers, voice control, switch devices, braille displays.

### How compliance is checked
- **Automated tools** (fast, catch only some issues).
- **Manual testing** with assistive technologies (keyboard-only, screen reader).
- **User testing** with people with disabilities.

| Level | Requirement strictness | Typical target |
|---|---|---|
| A | Minimum | Legal baseline in many countries |
| AA | Wider coverage | Most organisations' actual target |
| AAA | Strictest | Specialised, high-accessibility-need content |

| Principle (**POUR**) | Means | In practice |
|---|---|---|
| **Perceivable** | users must be able to **sense** the content | **`alt` text** on images, captions on video, **sufficient colour contrast**, never convey meaning by **colour alone** |
| **Operable** | the interface must be **usable** | **full keyboard access**, no keyboard traps, visible focus, enough time, no flashing that could trigger seizures |
| **Understandable** | content and behaviour must be **predictable** | plain language, declare the page `lang`, consistent navigation, **clear error messages** |
| **Robust** | it must work with **assistive technology** | **valid semantic HTML**, correct **ARIA** roles, works across browsers and screen readers |

**WCAG = Web Content Accessibility Guidelines**, from the **W3C**, with three conformance
levels: **A** (minimum), **AA** (the usual legal and practical target) and **AAA**
(strictest). The **AA contrast requirement is 4.5:1** for normal text.

**The most examinable single practice is `alt` text:** a screen reader announces it in place
of the image, so it must **describe the image's purpose**. A **decorative** image should have
an **empty `alt=""`**, which tells the reader to skip it — and that is **not** the same as
omitting the attribute, which makes the reader fall back to reading out the file name.

**Why semantic HTML matters here** ties back to the earlier section: `<nav>`, `<button>` and
`<h1>` tell assistive technology what a thing **is**, while a `<div>` dressed up with CSS
tells it nothing — a `<div onclick>` cannot be reached by keyboard, where a real `<button>`
can.

**Who it helps:** permanent disabilities (blindness, deafness, motor and cognitive
impairment), but also **temporary** ones (a broken arm) and **situational** ones (bright
sunlight, a noisy room) — plus it improves **SEO**, since search engines parse pages much
the way a screen reader does.
These four principles (POUR) cover every angle of accessibility — whether the *content* can be perceived, whether the *interface* can be operated, whether it can be *understood*, and whether it stays *robust* as technology changes.

### Common exam traps & quick MCQ facts
- WCAG = **Web Content Accessibility Guidelines**.
- Published by **W3C** through the **WAI**.
- Principles: **POUR** = Perceivable, Operable, Understandable, Robust.
- Levels: **A** (basic), **AA** (most common target), **AAA** (highest).
- WCAG 1.0 = 1999; 2.0 = 2008; 2.1 = 2018.
- `alt` attribute gives text alternatives for images.
- Keyboard accessibility belongs to **Operable**.
- Captions for video belong to **Perceivable**.
- Semantic HTML helps screen readers.
- Compatibility with future technologies = **Robust**.
- Screen readers are an example of assistive technology.

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"What is WCAG?"** First paragraph; name W3C WAI.
- **"Explain POUR."** List the four principles with one example each.
- **"What are conformance levels?"** A, AA, AAA with meaning.
- **"How to make a page accessible?"** Alt text, contrast, keyboard use, semantic HTML.
- **"Which tag/attribute describes an image to screen readers?"** `alt`.

*Source (GfG): What is WCAG? — https://www.geeksforgeeks.org/html/what-is-wcag/*

## Progressive Web Apps (PWA) (0, 0)

Since this bank already covers localStorage/sessionStorage and HTML5 features, Progressive Web Apps — which build heavily on those same browser capabilities — are a plausible, modern next topic.

### What a PWA is

A web application, built with standard HTML/CSS/JavaScript, that behaves like a **native mobile app** — installable, works offline, and can send push notifications — while still being just a website underneath.

- GfG: a modern web app giving a native-app-like experience across devices and browsers, merging web and mobile capabilities.
- Supported by Google, Microsoft and Apple.
- Analogy: a website that "graduated" into an app without ever visiting the app store.

### Key characteristics
- **Progressive enhancement:** basic features work on every browser; newer browsers get extra features.
- **Responsive:** adapts to desktop, tablet, phone.
- **App-like feel:** smooth navigation, gestures, transitions, often an **app shell** architecture (a minimal UI frame that loads instantly).
- **Offline capability:** via service workers and caching.
- **Installable:** via the web app manifest.
- (Commonly also: served over **HTTPS**, discoverable by search engines, linkable by URL - not from GfG.)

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

Manifest example:
```json
{
  "name": "My Shop",
  "short_name": "Shop",
  "start_url": "/index.html",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#0a7",
  "icons": [{ "src": "icon-192.png", "sizes": "192x192", "type": "image/png" }]
}
```
Link it in HTML: `<link rel="manifest" href="/manifest.json">`.

Service worker example:
```javascript
// register (in the page)
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js');
}

// sw.js
self.addEventListener('install', e => {
  e.waitUntil(caches.open('v1').then(c => c.addAll(['/', '/app.js', '/style.css'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
```
- `install`: cache the important files.
- `fetch`: answer from the cache if present, else go to the network.
- This is why the app opens with **no internet**.

### How a PWA works (step by step)
1. User opens the site; the browser downloads the page.
2. JavaScript **registers the service worker**.
3. The service worker **caches** shell files.
4. Later requests pass through the service worker.
5. Offline? It serves cached files. Online? It fetches fresh data and updates the cache.
6. The manifest lets the browser show an **"Add to Home Screen / Install"** prompt.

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

More comparison (regular website vs PWA):

| Point | Regular website | PWA |
|---|---|---|
| Offline | No | Yes |
| Installable | No | Yes |
| Push notifications | Limited | Yes |
| Needs HTTPS | Not required | Required for service workers |

```
                     +-----------------+
   BROWSER  ------>  | SERVICE WORKER  |  a script that sits BETWEEN the page
   fetch()           +--------+--------+  and the network, intercepting requests
                              |
                 online?  ----+----  offline?
                    |                   |
                    v                   v
              [ NETWORK ]         [ CACHE ]  --> page still works
                    |
                    +--> response also stored in the CACHE for next time
```

**A service worker is a background script that acts as a programmable network proxy for your
site.** Because it intercepts every `fetch`, it can answer from the cache when the network
is unavailable — which is what makes a **PWA work offline**.

| Requirement | Why |
|---|---|
| **HTTPS only** | a script that can rewrite every response would be devastating if injected over plain HTTP |
| **Web App Manifest** | a JSON file giving the name, icons, theme colour and `display: standalone` — what lets it be **installed to the home screen** |
| **Service worker** | offline caching, background sync, **push notifications** |

**A PWA is a website that behaves like an installed app:** it has an icon, launches
full-screen without browser chrome, works offline and can send push notifications — while
still being **a URL that needs no app store**.

| | **PWA** | **Native app** |
|---|---|---|
| Install | **from the browser**, no store | app store, approval process |
| Codebase | **one, for every platform** | one per platform |
| Updates | **instant** — just deploy | user must update |
| Device access | limited (improving) | **full** — Bluetooth, sensors, background work |
| Performance | good | **best** |

**Caching strategies** worth naming: **cache-first** (fast, for static assets),
**network-first** (fresh, for API data), and **stale-while-revalidate** (serve the cache
immediately, update it in the background).
The Service Worker is what makes offline use possible at all — it intercepts every network request and decides whether to serve a cached copy or actually go fetch fresh data.

### Advantages and disadvantages
- Advantages: one codebase, no app store, small size, fast loading, offline, push notifications, easy updates.
- Disadvantages: less access to some device features than native, support differs on some platforms, no app-store visibility (not from GfG).

### Common exam traps & quick MCQ facts
- Two core pieces: **Service Worker** and **Web App Manifest**.
- Service workers run in the **background** and can intercept network requests.
- The manifest is a **JSON** file (name, icons, start URL).
- PWAs work **offline** and are **installable**.
- Built with HTML, CSS, JavaScript - no special language.
- Service workers need **HTTPS** (localhost is exempt) (not from GfG).
- Google, Microsoft and Apple support PWAs.
- PWA = progressive enhancement + responsive + app-like.
- No app store is required to install.
- Cache storage is used by service workers to store files.

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"What is a PWA?"** First paragraph + characteristics.
- **"What is a service worker / manifest?"** Use the component box.
- **"PWA vs native app."** Use the comparison table.
- **"How can a web app work offline?"** Service worker caches files and serves them.
- **"Name the file format of the manifest."** JSON.

*Source (GfG): What is a Progressive Web App (PWA)? — https://www.geeksforgeeks.org/websites-apps/what-is-a-progressive-web-app-pwa/*

## WebSockets & Real-Time Communication (0, 0)

Since HTTP is already deeply covered in this bank, WebSockets — the protocol built specifically to overcome HTTP's request-response limitations for real-time apps — are a plausible, closely related next topic.

### The problem WebSockets solve

```
Plain HTTP : each request needs a NEW connection/handshake, and the
    server can only respond to a request it already received -- it
    cannot push new data to the client on its own
```

- HTTP is **stateless**, runs over TCP, and **closes after each request-response**.
- Full headers travel with every request, adding overhead.
- To fake "live" updates, HTTP apps must **poll** (ask again and again, e.g. every 10 seconds) - wasteful and slow.
- Analogy: HTTP is sending letters (write, wait for reply). WebSocket is a **phone call** - line stays open, both can talk any time.

### What a WebSocket is

A protocol providing a **single, long-lived, full-duplex** (two-way) connection between client and server — either side can send a message to the other at any time, with no repeated handshakes.

- **Stateful** (the connection remembers it is open).
- Sends only message data - no repeated heavy headers - so **low overhead and low latency**.
- URL schemes: `ws://` (plain) and `wss://` (secure, over TLS).

### How the connection starts

```
1. Client sends a normal HTTP request, with a special header:
       Upgrade: websocket
2. Server responds:  101 Switching Protocols
3. The connection is now a WebSocket -- it STAYS OPEN, and either side
   can send messages whenever needed
```

Full life cycle (GfG):
1. **Connection initiation:** client sends an HTTP request with `Upgrade: websocket`.
2. **Handshake:** server replies `101 Switching Protocols`.
3. **Persistent connection:** protocol upgraded from HTTP to WebSocket.
4. **Full-duplex communication:** both sides send independently.
5. **Data frames:** messages travel as text or binary frames.
6. **Close handshake:** either side starts closing; the TCP connection ends gracefully.

### Tiny browser example

```javascript
const ws = new WebSocket("wss://example.com/chat");

ws.onopen    = () => ws.send("Hello server");      // connection ready
ws.onmessage = (e) => console.log("Got:", e.data); // server pushed data
ws.onclose   = () => console.log("Closed");
```
- `onopen` fires after the handshake succeeds.
- `onmessage` fires whenever the server pushes data - **no new request needed**.
- `ws.send()` sends from client to server at any time.

### WebSocket vs HTTP

| Point | HTTP | WebSocket |
|---|---|---|
| Connection | New request/response each time | One persistent connection |
| Direction | Client asks, server answers | Either side can send, anytime (full-duplex) |
| Overhead | A new handshake every request | One handshake, then reused |
| Best for | Regular page loads, REST APIs | Chat, live notifications, live prices, collaborative editing |

More points (GfG):

| Feature | HTTP | WebSocket |
|---|---|---|
| Connection model | Closes after each request | Persistent until closed |
| Communication | Request-response only | Full-duplex bidirectional |
| Headers | Repeated every request (high overhead) | Message data only (low overhead) |
| Latency | Higher for frequent updates | Low, near real-time |
| State | Stateless | Stateful |

### Common use cases

```
Instant messaging / chat applications
Collaborative tools (e.g. Google Docs style live editing)
Live stock price / trading dashboards
Multiplayer games and live sports scores
```
Also: video conferencing (Zoom, Teams), ride tracking (Uber), TradingView-style financial platforms, WhatsApp Web, Slack.

### Alternatives (for comparison, not from GfG)
- **Polling:** client asks repeatedly - simple but wasteful.
- **Long polling:** server holds the request open until data arrives.
- **Server-Sent Events (SSE):** server pushes one-way to the browser over HTTP.
- WebSocket is the only one that is truly **two-way** and persistent.

```
   HTTP POLLING                           WEBSOCKET

   client: any news? --> server           client: ---- handshake ----> server
   client: any news? --> server                   (HTTP Upgrade, 101)
   client: any news? --> server
   client: any news? --> server           then ONE connection stays OPEN:
        ...every few seconds,                server ---> client   (any time)
        mostly for nothing                   client ---> server   (any time)

   wasteful, high latency                 instant, full-duplex, low overhead
```

| | **HTTP** | **WebSocket** |
|---|---|---|
| Connection | **new request each time**, then closed | **one persistent** connection |
| Direction | **client must ask first** (half-duplex) | **full-duplex** — either side may send at any moment |
| Server push | **impossible** without polling | **native** |
| Overhead | full headers on every request | headers **once**, then ~2-byte frames |
| URL scheme | `http://` / `https://` | **`ws://` / `wss://`** |

**The problem WebSockets solve:** plain HTTP has no way for a server to **start** a
conversation. Before WebSockets, "real time" meant **polling** (ask repeatedly — wasteful
and still laggy) or **long polling** (hold the request open until there is news — better,
but still one request per message).

**How the connection starts** is the detail that gets asked: it **begins as an ordinary HTTP
request carrying `Upgrade: websocket`**, the server replies **`101 Switching Protocols`**,
and from that point the same TCP connection carries WebSocket frames instead of HTTP. That
is why it works through most firewalls and proxies on ports 80/443.

**Used for:** chat, multiplayer games, live sports and share prices, collaborative editing,
live dashboards and notifications. **Socket.IO** is the common library, adding automatic
reconnection and fallbacks. The alternative worth contrasting is **SSE (Server-Sent
Events)**, which is **one-way, server → client only**, but simpler and auto-reconnecting.
Once the WebSocket handshake finishes, this single connection stays open for as long as needed — a fundamentally different shape from HTTP's "ask, then wait for one answer" pattern.

### When to use which
- **WebSocket:** live updates, continuous feeds, interactive apps needing near real-time.
- **HTTP:** one-time requests, rarely changing data, static content, regular APIs.

### Common exam traps & quick MCQ facts
- WebSocket = **full-duplex**, persistent, bidirectional.
- HTTP = request-response, **stateless**.
- Handshake: `Upgrade: websocket` request, **101 Switching Protocols** reply.
- 101 is the status code to remember.
- Schemes: `ws://` and `wss://`.
- WebSocket starts life as an **HTTP request**, then upgrades.
- Runs over **TCP**.
- Low overhead because headers are not repeated.
- Best for chat, games, live dashboards, collaborative editing.
- WebSocket is **stateful**; HTTP is **stateless**.
- Messages are sent as **frames** (text or binary).

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"What is a WebSocket?"** Persistent full-duplex connection; give the box above.
- **"HTTP vs WebSocket."** Use the table (connection, direction, overhead, latency, use).
- **"Which status code does the server send in the handshake?"** 101.
- **"Name applications using WebSockets."** Chat, live prices, collaborative editing, games.
- **"Why not just poll with HTTP?"** Wasteful headers, higher latency, server cannot push.

*Source (GfG): WebSocket and Its Difference from HTTP — https://www.geeksforgeeks.org/web-tech/what-is-web-socket-and-how-it-is-different-from-the-http/*

## GraphQL (0, 0)

Since REST and SOAP are already covered in this bank as ways to build APIs, GraphQL — the modern alternative query language for APIs — is a very plausible, increasingly common next topic.

### What GraphQL is

A **query language for APIs**, created by Facebook, that lets the **client** specify exactly what data it needs, in a single request — instead of the server deciding what each fixed endpoint returns.

- Open-source; developed by Facebook, later open-sourced.
- It is **not a database** and not a storage engine - it is a way to ask an API for data.
- Analogy: REST is a fixed set menu; GraphQL is an a-la-carte order where you choose exactly the dishes.

### The problem it solves

```
REST : often needs MULTIPLE endpoints/requests to gather related data
       (over-fetching unwanted fields, or under-fetching and needing a
       second request for more)
GraphQL : ONE request, ONE endpoint, with the client specifying EXACTLY
       which fields it wants -- no more, no less
```
- **Over-fetching:** endpoint returns 20 fields, you need 2.
- **Under-fetching:** endpoint lacks related data (e.g. the author), so a second request is needed.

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

Nested example (one request replaces two REST calls):
```graphql
query {
  post(id: "1") {
    title
    author { name email }
  }
}
```

### Core components

- **Schema:** defines the types and operations, written in SDL (Schema Definition Language).
- **Types:** scalar (Int, String, Boolean, Float, ID) and object types (e.g. `User` with `id`, `name`, `email`).
- **Queries:** read data.
- **Mutations:** change data.
- **Resolvers:** server functions that fetch each field's data from a database or another API.

Schema example:
```graphql
type Book {
  id: ID!
  title: String!
  author: String!
}

type Query {
  books: [Book!]!
  book(id: ID!): Book
}

type Mutation {
  createBook(title: String!, author: String!): Book
  deleteBook(id: ID!): Boolean
}
```
`!` means **non-null** (required); `[Book!]!` is a non-null list of non-null books.

### The three operation types

```
Query          : FETCH data (like REST's GET)
Mutation         : CHANGE data — create, update, delete (like REST's
                 POST/PUT/DELETE)
Subscription       : SUBSCRIBE to real-time updates — the server pushes
                 new data whenever it changes
```

### How GraphQL works (5 steps)
1. Client sends a query naming the fields it needs.
2. Server **validates** the query against the schema.
3. **Resolvers** fetch data from databases/APIs.
4. Server arranges the data in the shape of the query.
5. A JSON response with **only the requested fields** goes back.

### Key features
Flexible querying, strongly typed schema, real-time updates (subscriptions), single endpoint, **introspection** (clients can ask the schema what it supports), query batching, efficient for mobile, **no versioning needed** (add fields without breaking old clients).

| Point | REST | GraphQL |
|---|---|---|
| Endpoints | Many (one per resource/action) | Usually just ONE |
| Data returned | Fixed shape per endpoint | Exactly what the client asks for |
| Over/under-fetching | A common problem | Avoided by design |
| Real-time updates | Needs a separate mechanism | Built in, via Subscriptions |
| Versioning | Often v1, v2 | Not required |
| Schema | Not strictly enforced | Strongly typed |
| Maturity | Large, mature ecosystem | Newer, growing |

```graphql
# the client asks for EXACTLY what it needs ...
query {
  user(id: 42) {
    name
    posts { title }
  }
}

# ... and gets exactly that, in the same shape, in ONE request
{ "user": { "name": "Rahim", "posts": [ { "title": "Hello" } ] } }
```

| | **REST** | **GraphQL** |
|---|---|---|
| Endpoints | **many** — `/users`, `/users/42/posts` | **one**, usually `/graphql` |
| What you get back | whatever the endpoint returns | **exactly the fields you asked for** |
| Over-fetching | common — the endpoint sends fields you ignore | **eliminated** |
| Under-fetching | common — **several round trips** to assemble one screen | **one request** gets it all |
| HTTP method | GET, POST, PUT, DELETE | usually **POST** for everything |
| Caching | **easy** — standard HTTP caching by URL | **harder** — one URL for every query |
| Versioning | `/v1/`, `/v2/` | **not needed** — add fields, deprecate old ones |

**Over-fetching and under-fetching are the two problems GraphQL was built to solve**, and
they are what the question is really about. **Over-fetching:** `/users/42` returns thirty
fields when the screen needs two — wasted bandwidth, which matters on mobile.
**Under-fetching:** the screen needs the user *and* their posts *and* each post's comments,
so REST needs three or more round trips, each costing latency.

**The cost side**, which a good answer mentions: **HTTP caching is much harder** because
every query hits the same URL by POST; a careless client can issue a **hugely expensive
deeply nested query**, so servers need depth and complexity limits; and the server is more
complex to build. GraphQL came from **Facebook (2015)**. Its three operation types are
**query** (read), **mutation** (write) and **subscription** (real-time updates, over
WebSockets), and everything is defined by a strongly typed **schema**.
GraphQL flips REST's model: instead of the server deciding what shape each endpoint returns, the client describes the exact shape it wants, every time.

### Advantages and disadvantages
- Advantages: no over/under-fetching, one endpoint, fewer network requests, strong typing, great tooling (GraphQL Playground).
- Disadvantages (not from GfG): HTTP caching is harder than REST, complex queries can overload the server, steeper learning curve, file upload needs extra handling.

### Common exam traps & quick MCQ facts
- GraphQL = **query language for APIs**, created by **Facebook**.
- **Single endpoint**; the client chooses the fields.
- Solves **over-fetching and under-fetching**.
- Operations: **Query, Mutation, Subscription**.
- Query ~ GET; Mutation ~ POST/PUT/DELETE.
- Schema is written in **SDL** and is **strongly typed**.
- `!` means non-null.
- **Resolvers** fetch the data.
- Responses are **JSON**.
- No versioning needed.
- GraphQL is not a database.

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"What is GraphQL?"** First paragraph.
- **"GraphQL vs REST."** Use the table.
- **"Write a GraphQL query for name and email of a user."** Use the user example.
- **"What are mutations and subscriptions?"** Change data / real-time push.
- **"What is over-fetching?"** Receiving more fields than needed.

*Source (GfG): GraphQL Introduction — https://www.geeksforgeeks.org/graphql/what-is-graphql/*

## Content Delivery Networks (CDN) (0, 0)

Since HTTP performance and web servers are already covered in this bank, Content Delivery Networks — the standard way large sites speed up delivery worldwide — are a plausible, practical next topic.

### What a CDN is

A **distributed network of servers**, placed in many geographic locations, that cache and deliver a website's content from whichever server is **physically closest** to each visitor — instead of every visitor fetching everything from one single, possibly far-away, origin server.

- CDN = **Content Delivery Network**; it speeds up web page loading.
- Analogy: instead of one central warehouse shipping every parcel worldwide, a company keeps stock in local shops in every city.
- What CDNs typically cache: images, CSS, JavaScript, videos, fonts, downloads.

### Key components

```
Origin Server    : the main server holding the TRUE, up-to-date version
                   of the website's content
Edge Servers        : servers spread across many regions, each holding a
                   CACHED copy of content, serving nearby users directly
```
Third component (GfG): the **DNS server**, which maps the domain name to an IP address and steers the user toward the **nearest edge server**.

### How it works

```
1. User in Bangladesh requests a website's image
2. Instead of fetching it from the origin server (say, in the US), the
   request goes to the NEAREST edge server (maybe in Singapore)
3. If that edge server already has a cached copy -> serves it INSTANTLY
4. If not, it fetches once from the origin, caches it, and serves it --
   the NEXT nearby visitor gets it from cache too
```
- **Cache hit:** edge has the file - fast.
- **Cache miss:** edge must fetch from origin first - slower, only once.
- **TTL (time to live):** how long an edge keeps a cached copy before refreshing it (not from GfG).
- **Cache invalidation / purge:** forcing edges to drop old copies after you update a file (not from GfG).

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
Also (GfG): **reduced costs** - caching cuts bandwidth and data-transfer use.

| Point | Without a CDN | With a CDN |
|---|---|---|
| Content source | Always the origin server | The nearest edge server, usually |
| Speed for distant users | Slower | Much faster |
| Origin server load | High | Reduced (edges absorb most requests) |
| Examples | — | Cloudflare, Akamai, Amazon CloudFront |

### Using a CDN in code (jQuery example)

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js"></script>
<script>
  $(document).ready(function () {
    $("body").append("<p>Loaded jQuery from a CDN!</p>");
  });
</script>
```
- The library is downloaded from Cloudflare's CDN, not your own server.
- It may already be cached in the visitor's browser from another site - another speed gain (not from GfG).
- `$(document).ready()` waits for the page to finish loading; `append` adds content.

### Types of CDN content (not from GfG)
- **Static content** (images, CSS, JS): ideal for caching.
- **Dynamic content** (personalised pages): harder to cache; some CDNs accelerate it with optimised routes.

```
                        [ ORIGIN SERVER ]   (one location - say Dhaka)
                               |
            +------------------+------------------+
            v                  v                  v
      [ EDGE: Asia ]    [ EDGE: Europe ]   [ EDGE: N. America ]
            |                  |                  |
        nearby users       nearby users       nearby users

   a user in Singapore is served from the Asian edge, NOT from Dhaka
```

**A CDN is a network of geographically distributed cache servers ("edge servers" or "PoPs")
that serve content from the location nearest the user.**

| Benefit | Why |
|---|---|
| **Lower latency** | distance costs time — serving from the same continent removes hundreds of milliseconds |
| **Less origin load** | the edges absorb most requests, so the origin handles only cache misses |
| **Higher availability** | if the origin is down, edges can still serve cached content |
| **DDoS absorption** | a huge distributed network soaks up attack traffic |
| **Bandwidth saving** | the origin's bandwidth bill falls sharply |

**What it caches:** **static** assets — images, CSS, JavaScript, fonts, video. **Dynamic,
user-specific** pages generally cannot be cached, though modern CDNs can run code at the
edge to handle some of it.

**Terms that get asked:** a **cache hit** is served by the edge, a **cache miss** is fetched
from the origin and then stored; **TTL** decides how long an edge keeps a copy; **purging**
forces an early refresh after a deploy. **Cloudflare, Akamai, AWS CloudFront and Fastly** are
the usual providers.

**Why it matters for Bangladesh specifically:** without a CDN every request for a locally
hosted site travels to and from the origin, and international links are the slow part —
which is also why **BdIX**, the national internet exchange, and local CDN caches make
domestic traffic noticeably faster.
A CDN's whole benefit comes from geography: caching the same content in many places means most users are served by a nearby copy, instead of every single request crossing the globe to one origin server.

### Common exam traps & quick MCQ facts
- CDN = **Content Delivery Network**.
- Main goal: **reduce latency** by serving from a nearby server.
- Parts: **origin server, edge servers, DNS**.
- Edge servers hold **cached** copies.
- CDNs also help with **DDoS protection** and **bandwidth cost**.
- Examples: **Cloudflare, Akamai, Amazon CloudFront**.
- Libraries like jQuery can be loaded from a CDN with a `<script src="...">` URL.
- Cache hit = served from edge; cache miss = fetched from origin.
- A CDN is **not** a hosting replacement; the origin still holds the master copy.
- Updating a file may need a cache purge.

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"What is a CDN?"** First paragraph.
- **"How does a CDN work?"** Use the 4-step box.
- **"Benefits of a CDN."** Latency, load, availability, security, cost.
- **"Name some CDN providers."** Cloudflare, Akamai, CloudFront.
- **"Why load jQuery from a CDN?"** Faster delivery and less load on your own server.

*Source (GfG): Content Delivery Network (CDN) — https://www.geeksforgeeks.org/websites-apps/what-is-cdn/*

## OAuth & JWT (Web Authentication) (0, 0)

Since HTTP cookies and sessions are already covered in this bank as ways to track a user, OAuth and JWT — the modern standards for authenticating API/web requests — are a very plausible, closely related next topic.

### Authentication vs authorization (the base idea)
- **Authentication (AuthN):** WHO are you? (login)
- **Authorization (AuthZ):** WHAT may you do/access?
- JWT mainly carries identity/claims; OAuth mainly delegates **access**.

### JWT (JSON Web Token)

A **compact, URL-safe token** used to represent a user's identity/claims, that can be verified without the server needing to look anything up in a database.
```
JWT = Header . Payload . Signature      (three Base64URL-encoded parts,
                                          separated by dots)

Header      : metadata (which signing algorithm was used)
Payload       : the CLAIMS — e.g. user ID, role, expiry time
Signature       : proves the token hasn't been TAMPERED WITH
```
- Stateless authentication: user info lives in the token, so the server need not keep session storage.
- Works across languages and platforms.

#### The three parts in detail

Header:
```json
{ "alg": "HS256", "typ": "JWT" }
```
`alg` = signing algorithm (HS256, RS256...); `typ` = "JWT".

Payload:
```json
{ "userId": 123, "role": "admin", "exp": 1672531199 }
```

| Standard claim | Meaning |
|---|---|
| `iss` | Issuer |
| `sub` | Subject (user) |
| `aud` | Audience (intended recipient) |
| `exp` | Expiration time |
| `iat` | Issued at |
| `nbf` | Not before |

Signature:
```
HMACSHA256( base64UrlEncode(header) + "." + base64UrlEncode(payload), secret )
```
Final token shape: `xxxxx.yyyyy.zzzzz`.

**Important trap:** the header and payload are only **encoded**, NOT encrypted - anyone can decode and read them. The signature only proves they were **not changed**. Never put passwords or secrets in a JWT payload.

```
1. User logs in with username/password
2. Server verifies credentials, then issues a SIGNED JWT
3. Client stores the JWT, and sends it with every future request
   (usually in an Authorization header)
4. Server verifies the SIGNATURE on each request -- no database lookup
   needed to confirm who the user is
```
Request header format: `Authorization: Bearer <token>`.

#### Best practices (GfG)
- Use **HTTPS**.
- Store tokens in **HttpOnly cookies** rather than Local Storage.
- Short expiry (15-60 minutes) plus **refresh tokens**.
- Keep secrets in environment variables.
- Always verify the signature and check `exp`, `iss`, `aud`, `nbf`.
- Keep the payload small.

#### Common JWT errors

| Error | Meaning |
|---|---|
| Invalid signature | Signing and verification keys do not match |
| Token expired | Past `exp` |
| Malformed token | Incomplete or corrupted |
| Missing Authorization header | Header not sent |
| Invalid Bearer token | Missing `Bearer` prefix |
| Insufficient scope | Token lacks required permission |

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
- GfG's simpler wording: **OAuth provider** (Google, Facebook), **OAuth client** (the website requesting access), **owner** (the user who approves).
- OAuth is a **delegation protocol**: permission without password sharing. For authentication on top of OAuth, **OpenID Connect** is used (GfG: "OpenID can be used for authentication").

#### Typical flow ("Login with Google")
1. The app sends the user to the provider (Google).
2. The user logs in **at Google** and approves the requested permissions (scopes).
3. Google gives the app a temporary **authorization code**.
4. The app exchanges the code for an **access token** (and maybe a **refresh token**).
5. The app calls the API with the access token.
6. Setup: obtain a **Client ID** from the Google API Console.

| Point | JWT | OAuth 2.0 |
|---|---|---|
| What it is | A TOKEN FORMAT | An AUTHORIZATION FRAMEWORK |
| Solves | How to represent/verify identity compactly | How to grant limited access without sharing passwords |
| Relationship | Often used AS the access token inside OAuth | Can use JWT, or other token formats |

### Cookies/sessions vs JWT

| Point | Session + cookie | JWT |
|---|---|---|
| State stored | On the server | In the token (stateless) |
| Scaling | Needs shared session store | Easy across servers |
| Revocation | Easy (delete session) | Harder (wait for expiry or keep a blocklist) |

| Step | What happens |
|---|---|
| 1 | the user clicks **"Sign in with Google"** on a third-party app |
| 2 | they are redirected to **Google (the authorization server)** and log in **there** |
| 3 | Google asks the user to **consent** to the specific permissions requested |
| 4 | Google issues an **access token** to the app — **never the password** |
| 5 | the app presents that token to the **resource server** (the API) |
| 6 | the resource server **verifies the token** and returns the data |

**The point of OAuth 2.0 is in step 4: the third-party app never sees your password.** It
receives a **scoped, expiring token** instead — permission to read your contacts, say, but
nothing else — and you can **revoke it at any time** without changing your password.

**OAuth is authorization (what may you do); OpenID Connect is the authentication layer
(who are you) built on top of it** — a distinction examiners like.

**JWT (JSON Web Token)** is the usual token format, and it has **three dot-separated parts**:

> **`header.payload.signature`**

| Part | Contains |
|---|---|
| **Header** | the algorithm, e.g. HS256 |
| **Payload** | the **claims** — user id, roles, **`exp`** expiry |
| **Signature** | header + payload signed with a secret or private key |

**The property that matters: a JWT is signed, not encrypted.** Anyone can **base64-decode and
read the payload**, so **never put a password or sensitive data in it** — the signature only
proves it has not been **altered**. Because the server can verify it with a key alone, JWTs
are **stateless**: no session store is needed, which scales well but means a token **cannot
easily be revoked before it expires** — hence short-lived access tokens plus a **refresh
token**.
OAuth's whole point is that the password never leaves the identity provider (Google, Facebook...) — the client app only ever receives a limited, revocable token, never the user's actual credentials.

### Common exam traps & quick MCQ facts
- JWT has **3 parts**: header, payload, signature, separated by **dots**.
- JWT parts are **Base64URL-encoded**, not encrypted.
- JWT enables **stateless** authentication.
- Sent as `Authorization: Bearer <token>`.
- `exp` claim = expiry time.
- OAuth is for **authorization** (delegated access), not authentication.
- OAuth lets apps access data **without the user's password**.
- OAuth 2.0 roles: resource owner, client, authorization server, resource server.
- "Login with Google" uses OAuth 2.0 (with OpenID Connect for identity).
- JWT is a token format; OAuth is a framework - they work together.
- Signature algorithm example: HS256 (HMAC SHA-256).

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"What is JWT / explain its structure?"** Three parts + one-line purpose each.
- **"What is OAuth?"** Authorization framework that avoids password sharing; list the roles.
- **"Difference between JWT and OAuth."** Use the table.
- **"How does token-based login work?"** The four-step JWT flow.
- **"Authentication vs authorization."** WHO vs WHAT.

*Source (GfG): JSON Web Token (JWT), Explain OAuth (Open Authorization) — https://www.geeksforgeeks.org/web-tech/json-web-token-jwt/, https://www.geeksforgeeks.org/explain-oauth-open-authorization/*

## Single Page Applications (SPA) (0, 0)

Since AJAX and modern JS frameworks are plausible topics in this bank, Single Page Applications — the architecture those frameworks are usually built for — are a very plausible, closely related next topic.

### What an SPA is

A web application that loads **one single HTML page**, and then updates the content **dynamically with JavaScript** as the user navigates — instead of requesting and loading a brand-new HTML page from the server for every click.

- Analogy: a traditional site is a book where every page turn fetches a new book from the library; an SPA is one notebook where the writer just erases and rewrites parts of the page.
- Examples: Gmail, Google Maps, Twitter/X, Facebook.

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

```javascript
// simplified idea
history.pushState({}, "", "/profile");   // change URL with no reload
renderProfile();                          // JS draws the profile view
```

### Rendering methods (GfG)

| Method | How it works | Trade-off |
|---|---|---|
| **CSR** (Client-Side Rendering) | Server sends a basic HTML shell + scripts; browser JavaScript fetches data and builds the view | Blank/loader at first; uses device resources |
| **SSR** (Server-Side Rendering) | Server builds the HTML with data and sends it ready; JS then "hydrates" it | Faster first view, better SEO; more server work |
| **SSG** (Static Site Generator) | Pre-built static pages served instantly; JS adds dynamic parts | Great for static content; poor for highly dynamic content |

CSR steps: request HTML -> basic HTML received -> user sees blank/loader while JS runs -> app fetches data, creates views, injects into the DOM.

### SPA vs traditional multi-page website

| Point | Traditional (multi-page) | SPA |
|---|---|---|
| Navigation | Full page reload each time | Only data updates, no reload |
| Perceived speed | Slower after the first load | Fast, feels "app-like" |
| Initial load | Fast (small first page) | Can be SLOWER (loads more upfront) |
| SEO | Naturally search-engine friendly | Needs extra work (server-side rendering) |
| Examples | Traditional blogs, older sites | Gmail, Google Maps, Twitter/X |

### When to use an SPA (GfG)
Dynamic interactions, real-time updates, mobile-like apps, rich interfaces/animations, reducing server load, cohesive single-page content, consistent cross-device experience.

### Technology and team
- Core: HTML, CSS, JavaScript; frameworks **React, Angular, Vue.js**; **AJAX** for data.
- Backend: PHP, Node.js; databases: MongoDB, MySQL.
- Team: front-end, back-end, UX/UI designers.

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

More (GfG):
- Advantages: offline access via caching, lower bandwidth (only data moves), highly responsive, smooth navigation, multi-device.
- Disadvantages: limited support in old browsers, **XSS** risk, heavy client-side processing on old devices.

```
   TRADITIONAL (MPA)                      SINGLE PAGE APP (SPA)

   click -> full page from server         ONE initial load (HTML + JS bundle)
   click -> full page from server                    |
   click -> full page from server         click -> fetch JSON only
        (white flash every time)          click -> fetch JSON only
                                                   |
                                          JS rewrites part of the DOM
                                              - no reload, no flash
```

| | **SPA** | **MPA (traditional)** |
|---|---|---|
| Page loads | **one**, at the start | **one per navigation** |
| Later requests fetch | **data only (JSON)** | **full HTML pages** |
| Feel | **app-like**, instant, no flicker | slower, with a visible reload |
| Initial load | **slower** — the whole JS bundle downloads first | **fast** — only that page |
| SEO | **harder** — content is rendered by JavaScript | **easy** — the server sends real HTML |
| Server load | **lower** — it only sends data | higher |
| Examples | Gmail, Facebook, Trello | a news site, a blog, most e-commerce |

**The trade-off is the examinable part: an SPA buys a smooth, app-like experience at the
cost of a heavier first load and weaker SEO.** Search crawlers historically saw an almost
empty HTML shell, since the content only appears after JavaScript runs.

**The fix for both problems is server-side rendering (SSR)** — render the first page on the
server so the browser and the crawler get real HTML immediately, then let the JavaScript
take over for subsequent navigation ("hydration"). **Next.js** for React and **Nuxt** for
Vue exist for exactly this. **Client-side routing** (the History API) is what changes the
URL without a reload, and **code splitting / lazy loading** reduces that first bundle.
After that single initial load, an SPA never truly "goes" anywhere else — it just keeps redrawing pieces of the same page based on data it fetches in the background.

### Common exam traps & quick MCQ facts
- SPA loads **one HTML page** and updates with JavaScript.
- Data is fetched with **AJAX/fetch**, usually as **JSON**.
- Frameworks: **React, Angular, Vue**.
- Biggest drawbacks: **initial load time** and **SEO**.
- Fix for SEO: **server-side rendering (SSR)**.
- Routing is done on the **client side** (React Router, Vue Router).
- CSR = browser builds the page; SSR = server builds the page.
- SPAs reduce server requests and bandwidth.
- Gmail and Google Maps are classic SPA examples.
- SPAs can be vulnerable to **XSS**.
- Back/forward buttons need the History API.

### How to answer the previous questions

No previous question exists in this exact topic. Likely patterns:
- **"What is an SPA?"** First paragraph.
- **"SPA vs multi-page application."** Use the table.
- **"Advantages and disadvantages of SPA."** Use the lists.
- **"What is client-side routing?"** JS shows different views and updates the URL without reload.
- **"CSR vs SSR."** Use the rendering table.

*Source (GfG): Single Page Application — https://www.geeksforgeeks.org/javascript/what-is-single-page-application/*
