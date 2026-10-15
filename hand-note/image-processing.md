# Image Processing — Hand Note

Source: `all-previous-year-answer/written-answers/image-processing.md`. This chapter has no `all-previous-year-answer/mcq-answers/` file, so every MCQ count is 0. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Raster & Vector Graphics (Image Representation) (0, 3)](#raster--vector-graphics-image-representation-0-3)
2. [Colour Models (RGB, CMY/CMYK, HSV, YIQ) (0, 1)](#colour-models-rgb-cmycmyk-hsv-yiq-0-1)
3. [Frequency Domain Filtering (Ideal, Butterworth, Gaussian) (0, 1)](#frequency-domain-filtering-ideal-butterworth-gaussian-0-1)
4. [Edge Detection (Canny, Sobel, Prewitt, LoG) (0, 1)](#edge-detection-canny-sobel-prewitt-log-0-1)
5. [Morphological Image Processing (Erosion, Dilation, Opening, Closing) (0, 1)](#morphological-image-processing-erosion-dilation-opening-closing-0-1)

# TOPIC which may come in future exam

1. [Digital Image Fundamentals — Pixel, Sampling & Quantization](#digital-image-fundamentals--pixel-sampling--quantization-0-0)
2. [Fundamental Steps in Digital Image Processing](#fundamental-steps-in-digital-image-processing-0-0)
3. [Histogram Processing & Histogram Equalization](#histogram-processing--histogram-equalization-0-0)
4. [Spatial Filtering — Smoothing & Sharpening](#spatial-filtering--smoothing--sharpening-0-0)
5. [Image Compression & JPEG](#image-compression--jpeg-0-0)
6. [Image Segmentation (Thresholding, Region Growing, Watershed)](#image-segmentation-thresholding-region-growing-watershed-0-0)
7. [Image Enhancement & Gray Level Transformations](#image-enhancement--gray-level-transformations-0-0)
8. [Fourier Transform & the Frequency Domain](#fourier-transform--the-frequency-domain-0-0)
9. [Noise Models & Image Restoration](#noise-models--image-restoration-0-0)
10. [Image File Formats & File Size Calculation](#image-file-formats--file-size-calculation-0-0)
11. [Image Resizing, Interpolation & Geometric Transformations](#image-resizing-interpolation--geometric-transformations-0-0)
12. [CNN & Deep Learning for Images](#cnn--deep-learning-for-images-0-0)

---

## Raster & Vector Graphics (Image Representation) (0, 3)

### The two ways a picture is stored
A digital picture is kept in one of two ways. Either as a grid of coloured dots, or as a set of maths instructions. GfG says it in one line: "raster graphics are composed of pixels, while vector graphics are composed of paths."

- **Raster** = the picture itself is stored, dot by dot.
- **Vector** = the *recipe* to draw the picture is stored, not the picture.
- Real-life analogy: a raster image is a **photograph of a drawing**; a vector image is the **written instruction** "draw a red circle, centre (50,50), radius 25". You can zoom the instruction to any size, but you cannot zoom the photograph without it going blurry.

### Two words you must define first
- **Pixel** — "a physical point in a picture. A pixel is simply the smallest addressable element of a picture represented on a screen." Pixel is short for *picture element*. A digital image is "a finite set of digital values, known as picture elements or pixels".
- **Bitmap** — "a mapping from some domain (for example, a range of integers) to bits, that is, values which are zero or one." A **pixmap** is the same idea but keeps more than one bit per pixel, so it can hold colour.
- **Grayscale pixel** = one number. **Colour pixel** = usually three numbers (R, G, B).

### Raster graphics (bitmap graphics)
- A raster image is a grid of tiny dots called pixels. Each pixel holds its own colour value. Together they make the picture, like a mosaic made of coloured tiles.
- Raster images are also called **bitmaps** or **pixmaps**.
- Most images you see — camera photos, website pictures, screenshots, social media graphics — are raster.
- **Size grows fast.** GfG's examples: a 640 x 480 image needs data for **307,200 pixels**; a 3072 x 2048 image (a 6.3-megapixel camera) needs **6,291,456 pixels**. Bigger image, more disk space.
- **Scaling.** Making it smaller is easy. Making it bigger is the problem — the fixed pixels are stretched and the picture "can look blurry or pixelated". This is called **pixelation**.
- **Storage.** The image plane is cut into cells (tessellation), one value per cell, and written out in **row-major order** — left to right, row after row. Compression algorithms (JPEG, GIF) are then used to cut the file size.
- **File extensions:** `.BMP`, `.TIF`, `.GIF`, `.JPG` (PNG also).
- **3-D raster** graphics are used in video games and in medical machines such as MRI scanners.
- Raster devices: monitors, printers and scanners are all raster devices ("printers and display devices are raster devices" — GfG). That is why every vector picture must finally be turned into pixels.

**Good points (GfG):** looks realistic, captures fine detail and texture; rules the web because screens are pixel devices; easy to edit in Photoshop-type tools; shows millions of colours with smooth gradients.
**Weak points:** it loses quality when enlarged, so it is poor where scalability and text sharpness matter; large files.

### Vector graphics
- A vector image is made by "sequential commands or mathematical statements or programs which place lines or shapes in a 2-D or 3-D environment".
- Each object is a point, line, curve or polygon with its own coordinates, colour and thickness.
- Because the shapes are **mathematical curves**, the picture is redrawn from the equations every time. So it prints crisp at **any enlargement** — no pixelation.
- It stores only a few points and their relationships, so files are **much smaller** than the same raster image (for simple artwork).
- **File extensions:** `SVG`, `EPS`, `PDF`, `AI`, `DXF` (CDR also).
- **Weak points:** poor for photo-realistic images; complex artwork with thousands of objects can make a large, slow file.

### Resolution, PPI/DPI and colour depth (needed to understand raster)
- **Resolution** = how much detail an image holds = number of pixels across and down (for example 1920 x 1080).
- **PPI (pixels per inch)** — pixel density on a screen or image. **DPI (dots per inch)** — dots of ink a printer puts in one inch. Print quality is normally 300 DPI or more.
- **Screen resolution examples:** HD = 1280 x 720, Full HD = 1920 x 1080, 4K = 3840 x 2160.
- **Screen size is not resolution.** Screen size = diagonal in inches; resolution = pixel count. A bigger resolution gives more sharpness, not a bigger screen.
- **Colour depth (bit depth)** = bits per pixel (bpp):

| Bits per pixel | Colours possible | Name |
|---|---|---|
| 1 bpp | 2 | Black and white |
| 8 bpp | 256 | Grayscale / indexed colour |
| 24 bpp | 16.7 million | True colour (8 bits each for R, G, B) |

- Colours = 2^bpp. So 8 bpp gives 2^8 = 256 and 24 bpp gives 2^24 = 16,777,216.
- **Effect of lower resolution:** loss of detail, blurry or pixelated picture. **Higher resolution:** sharper picture, but bigger file.

### Worked examples (raster size)
**Example 1 — pixel count.** A photo is 640 x 480. Pixels = 640 x 480 = 307,200.

**Example 2 — raw file size.** A 1024 x 768 true-colour (24-bit) image, uncompressed.
- Pixels = 1024 x 768 = 786,432
- Bits = 786,432 x 24 = 18,874,368 bits
- Bytes = 18,874,368 / 8 = 2,359,296 bytes = 2.25 MB (divide by 1024 x 1024)

**Example 3 — grayscale.** The same image at 8 bpp: 786,432 bytes = 0.75 MB. So colour needs 3 times the space.

**Example 4 — why vector is small.** The red circle needs only: type = circle, centre = (50,50), radius = 25, colour = red — about 20-30 bytes, whatever the size of the circle. A raster circle of radius 25 needs a whole pixel grid, and a raster circle of radius 2500 needs a grid 10,000 times bigger.

### Converting between them
| Direction | What happens |
|---|---|
| Vector -> Raster (rasterising) | Needed for printing and for showing on screen, because printers and displays are raster devices. The chosen resolution decides the output file size. Generally straightforward. |
| Raster -> Vector (image tracing / vectorisation) | File size drops a lot, but the tracing only *approximates* the shapes, so quality is reduced. An exact conversion is **not possible**. |

### Comparison table
| Point | Vector graphics | Raster graphics |
|---|---|---|
| Made of | Mathematical paths, lines, curves | A grid of pixels (bitmap) |
| Scaling | Any size, no quality loss | Enlarging gives pixelation |
| Resolution | Independent of resolution | Fixed when the image is made |
| File size | Small for simple artwork | Large; grows with resolution |
| Editing | Each object edited on its own | Only pixels are edited |
| Colour depth | Weak for photo-realistic colour | Millions of colours, smooth gradients |
| Best for | Logos, icons, text, CAD, maps | Photographs, scans, detailed art |
| Formats | SVG, EPS, PDF, AI, DXF | BMP, TIF, GIF, JPG, PNG |
| Software | Illustrator, CorelDRAW, Inkscape | Photoshop, GIMP, MS Paint |
| Output on printer/screen | Must be rasterised first | Already pixels |

```
   Vector : circle = centre (50,50), radius 25, red
            -> a few bytes, redrawn perfectly at any size

   Raster : the same circle written as pixel values
            +--+--+--+--+--+
            |  |##|##|  |  |
            +--+--+--+--+--+   -> resolution fixed at creation
            |##|##|##|##|  |
            +--+--+--+--+--+
```

### Applications of computer graphics
The exam often adds this part to the vector/raster question. GfG's list:

- **Engineering and architecture** — designing cars, electro-mechanical and electronic parts such as gears and bolts (CAD).
- **Computer art** — paint and drawing programs such as MS Paint.
- **Presentation graphics** — bar charts and line graphs that summarise financial, statistical, scientific or economic data.
- **Entertainment** — motion pictures, music videos, television, gaming.
- **Education and training** — explaining complex systems; flight and ship simulators for pilots and captains.
- **Visualization** — studying trends and patterns, for example analysing satellite imagery.
- **Interactive graphics** — "a two-way communication concept between users and computers", so the picture updates live from user input.
- **Medical imaging and remote sensing** — X-ray, MRI, CT scans and satellite pictures are raster images (not from this GfG page; from the digital-image page).

### Which one to choose
- **Raster** for rich, detailed images with real colour depth — photographs.
- **Vector** for scalable designs that must stay clear — logos, icons, text.
- In real work both are mixed: an advertisement uses vector for the logo and text, raster for the photograph.

| | **Raster (bitmap)** | **Vector** |
|---|---|---|
| Stored as | a **grid of pixels**, each with a colour value | **mathematical paths** — points, lines, curves |
| Enlarging it | **becomes blurry / pixelated** | **stays perfectly sharp at any size** |
| File size | depends on **resolution** — large for big images | depends on **complexity** — usually small |
| Good for | **photographs, scans, screenshots** | **logos, icons, fonts, CAD, maps** |
| Editing | per pixel | per object |
| Formats | **JPEG, PNG, GIF, BMP, TIFF** | **SVG, AI, EPS, PDF** |
| Software | Photoshop, GIMP | Illustrator, CorelDRAW, Inkscape |

**The scaling row is the whole answer to “raster vs vector”: a raster image has a fixed
number of pixels, so enlarging it can only invent new ones (interpolation) and detail is
lost; a vector image is a set of equations, so it is simply re-drawn at the new size.**
That is why a company logo must be vector — it has to work on a business card and on a
billboard — while a photograph can only be raster, because a photograph has no equations
behind it.

**Resolution terms:** **pixel** = picture element, the smallest unit; **resolution** =
width × height in pixels; **PPI/DPI** = pixels or dots per inch, which matters for
**printing** (300 DPI typical) far more than for screens (72-96 PPI).

**Converting between them:** vector → raster is **rasterisation**, easy and lossless in
effect; raster → vector is **tracing/vectorisation**, approximate and often disappointing.
Raster keeps the picture, vector keeps the instructions — that one difference explains every other row of the table.

### Common exam traps & quick MCQ facts
- Raster = pixels = resolution dependent. Vector = paths = resolution independent.
- Pixel = *picture element*, the smallest addressable element of a picture.
- Bitmap uses 1 bit per pixel; a pixmap uses more bits per pixel.
- Enlarging a raster image causes **pixelation / blur**; enlarging a vector image does not.
- Photographs are raster; logos are vector.
- Raster extensions: BMP, TIF, GIF, JPG, PNG. Vector extensions: SVG, EPS, PDF, AI, DXF.
- Vector -> raster conversion is easy (rasterising); raster -> vector is only approximate (tracing/vectorisation).
- 640 x 480 = 307,200 pixels; 3072 x 2048 = 6,291,456 pixels.
- 24 bpp = 16.7 million colours (true colour); 8 bpp = 256; 1 bpp = 2.
- Printers, monitors and scanners are raster devices.
- Raster images are stored in row-major order (left to right, top to bottom).
- Common print resolution: 300 DPI or higher.

### How to answer the previous questions
- **"Vector and raster graphics — definition and difference" (Passport office 2024; BPSC 2021):** (1) Define raster as a pixel grid and vector as mathematical paths. (2) Draw the 8-10 row comparison table above. (3) Close with the one-line rule and examples (photo vs logo).
- **"Differentiate ... What are the applications of computer graphics?" (BPSC 2021):** give the difference table first, then list the 6-7 application areas (engineering/CAD, computer art, presentation graphics, entertainment, education and training, visualization, interactive graphics), one line each.
- **"Raster image kakey bole?" (BPSC Women Affairs 2021):** short answer — an image made of a rectangular grid of tiny dots called pixels, each with its own colour value; also called bitmap; examples BMP, JPG, GIF, PNG; loses quality when enlarged. Add the 640 x 480 = 307,200 example and the pixel definition for marks.

*Source (GfG): vector-vs-raster-graphics, raster-graphics, introduction-to-computer-graphics, what-is-a-resolution, what-do-you-mean-by-digital-image — https://www.geeksforgeeks.org/computer-graphics/vector-vs-raster-graphics/ , https://www.geeksforgeeks.org/computer-graphics/what-is-a-resolution/ , https://www.geeksforgeeks.org/computer-vision/what-do-you-mean-by-digital-image/*

**Previous Written questions:**
- **(ক) Vector এবং Raster graphics- এর সংজ্ঞাসহ পার্থক্য লিখুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **(b) Differentiate between vector graphics and raster graphics. What are the applications of computer Graphics?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 888-889 (ET: N/A)]*
- **Raster Image কাকে বলে?** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 944 (ET: N/A)]*

## Colour Models (RGB, CMY/CMYK, HSV, YIQ) (0, 1)

### What a colour model is
A **colour model** is a way of writing a colour as a set of numbers, so a machine can store it, send it and reproduce it. Different devices need different models, because a screen *emits* light while a printer *puts ink on paper*.

### RGB — Red, Green, Blue
- "The RGB colour model is the most common colour model used in Digital image processing and openCV."
- Three channels: **R, G, B**. In graphics theory each runs 0 to 1; in practice each is a byte, 0 to 255.
- It is an **additive** model: "We begin with black and add on the appropriate primary components to yield a desired color."
- **Colour cube.** The origin corner of the RGB cube is **black**; the diagonally opposite corner is **white**. The straight line joining them holds all the greys and is called the **gray axis**.
- Mixing rules:

```
   Green(255) + Red(255)               = Yellow
   Green(255) + Blue(255)              = Cyan
   Red(255)   + Blue(255)              = Magenta
   Red(255) + Green(255) + Blue(255)   = White
   (0,0,0) = black   (1,1,1) = white   (1,1,0) = yellow   (0.7,0.7,0.7) = gray
```
- **Used in:** display monitors, TVs, cameras, projectors, and almost all image-processing code.

### CMY and CMYK — Cyan, Magenta, Yellow, Key(black)
- "Cyan, magenta and yellow are the secondary colors of light and the primary colors of pigments."
- It is a **subtractive** model. You start from white paper and **take away** components with ink. Higher value = darker colour.
- Each ink absorbs one primary and reflects the rest:

```
   Cyan    absorbs RED     ->  reflects green + blue
   Magenta absorbs GREEN   ->  reflects red + blue
   Yellow  absorbs BLUE    ->  reflects red + green
```
- **Conversion from RGB** (normalise RGB to 0–1 first by dividing by 255):

```
   C = 1 - R
   M = 1 - G
   Y = 1 - B          in short:  1 - RGB = CMY
```
- GfG's worked example: RGB(0, 169, 86) → CMY = **(1.0, 0.337, 0.663)**.
- **Why K is added.** In theory equal cyan + magenta + yellow gives black. In practice "combining these pigments produces a muddy-colored black". So a fourth, real black ink **K** is added. That gives **CMYK**, used in **four-colour printing**.
- The CMYK scale runs 0 to 1, where (1,1,1) is black and (0,0,0) is white.

**Use of the CMY model — the exam answer in one line:** it is the model of devices that put **pigment on a surface**, that is **printers and copiers**, because ink removes wavelengths instead of emitting them.

### HSV — Hue, Saturation, Value
- HSV "does not use primary colors directly but instead uses color in the way humans perceive them". Shape: a **cone**.
- **Hue** = which colour, measured as an angle:

| Hue angle | Colour |
|---|---|
| 0–60° | Red |
| 61–120° | Yellow |
| 121–180° | Green |
| 181–240° | Cyan |
| 241–300° | Blue |
| 301–360° | Magenta |

- **Saturation** = purity of the colour. 0 = grey, 1 = pure colour.
- **Value** = brightness. 0 = black, 100 = brightest.
- **Used in:** colour pickers and editing tools, histogram equalisation, grayscale-to-RGB conversion.

### YIQ / YUV / YCbCr
- "YIQ is the most widely colour model used in Television broadcasting."
- **Y = luminance** (brightness, looks like a grayscale image). **I and Q = chrominance** (the colour information).
- History: old black-and-white sets used only the **Y** part, so when colour TV arrived the old sets still worked. That is **backward compatibility**.
- The same split (brightness apart from colour) is why JPEG first converts RGB to **Y-Cb-Cr**: the eye notices brightness more than colour, so the colour part can be compressed harder.

### Summary table
| Model | Type | Channels | Main use |
|---|---|---|---|
| RGB | Additive | Red, Green, Blue | Monitors, cameras, image processing |
| CMY / CMYK | Subtractive | Cyan, Magenta, Yellow (+ Key black) | Printers, copiers, four-colour printing |
| HSV | Perceptual | Hue, Saturation, Value | Colour pickers, editing, histogram work |
| YIQ / YCbCr | Luminance + chrominance | Y, I, Q | TV broadcast, JPEG/MPEG compression |

| Model | Type | Primaries | Used by |
|---|---|---|---|
| **RGB** | **additive** — colours **add light** | Red, Green, Blue | **screens**, cameras, scanners |
| **CMY / CMYK** | **subtractive** — inks **absorb light** | Cyan, Magenta, Yellow (+ **K** black) | **printers** |
| **HSV / HSI** | perceptual | **Hue, Saturation, Value/Intensity** | **human-oriented** editing and segmentation |
| **YIQ / YUV / YCbCr** | luminance + chrominance | **Y** = brightness, **I/Q** or **Cb/Cr** = colour | **TV broadcast and compression (JPEG, MPEG)** |

**Additive vs subtractive is the core distinction.** On a screen, starting from black,
**R + G + B = white**. On paper, starting from white, **C + M + Y = black** (in theory — in
practice a muddy brown, which is exactly **why K, a separate black ink, is added**, and also
why black text prints sharper and cheaper with it).

**Why HSV exists:** RGB is how hardware works but not how people think. Nobody asks for
“more red and less blue” — they ask for a **lighter** or **more vivid** version of the same
colour, which is precisely **Value** and **Saturation** with **Hue** fixed. That makes HSV
far better for **colour-based segmentation**, since hue stays roughly constant under
changing illumination while R, G and B all shift together.

**Why YCbCr matters for compression — the exam point:** the human eye is **much more
sensitive to brightness (Y) than to colour (Cb, Cr)**, so JPEG and video codecs keep Y at
full resolution and **subsample the chrominance (4:2:0)**, discarding colour detail nobody
can see. Separating Y also made colour TV **backward-compatible** with black-and-white sets.
Every model describes the same colour; the model is chosen by the *device* that has to reproduce it.

**Exam facts worth keeping**
- RGB is additive and starts from black; CMY is subtractive and starts from white.
- Cyan is the negative of red, magenta of green, yellow of blue.
- K in CMYK stands for **Key**, the black plate.
- A design that looks bright on an RGB monitor prints duller, because the CMYK ink range is smaller than the RGB screen range *(not from GfG)*.

### Why do we need more than one colour model?
- A **monitor** makes colour by sending out light (red, green, blue lamps). Mix more light = brighter. That is **additive**.
- A **printer** cannot make light. It puts ink on white paper, and ink *absorbs* some light. Add more ink = darker. That is **subtractive**.
- A **human** thinks "this is a deep red, a bit pale" — not "R = 200, G = 30, B = 40". That is why **HSV** exists.
- A **TV or a compressor** wants brightness apart from colour. That is why **YIQ / YCbCr** exist.
- Colour model = coordinate system; colour space = the model plus a specific range of colours it can show (for example sRGB).

### More about RGB
- Each channel has 8 bits, so 256 levels (0-255). Three channels = 24 bits = 256 x 256 x 256 = **16,777,216 colours** (16.7 million, "true colour").
- Greys have R = G = B, for example (128,128,128). They lie on the gray axis of the cube.
- The 8 corners of the colour cube: black (0,0,0), red (1,0,0), green (0,1,0), blue (0,0,1), yellow (1,1,0), cyan (0,1,1), magenta (1,0,1), white (1,1,1).
- Image size of an RGB image: 3 bytes per pixel (one per channel). A 100 x 100 RGB image = 30,000 bytes.

### RGB to CMY — worked examples
Normalise first (divide by 255).

**Example A.** RGB (255, 0, 0) pure red -> R=1, G=0, B=0 -> C = 0, M = 1, Y = 1. Red ink = magenta + yellow. Check: magenta absorbs green, yellow absorbs blue, so only red is reflected. 

**Example B.** RGB (0, 169, 86) -> R=0, G=0.663, B=0.337 -> C = 1.0, M = 0.337, Y = 0.663 (the GfG example).

**Example C.** RGB (255, 255, 255) white -> CMY = (0,0,0) = no ink = bare white paper. RGB (0,0,0) black -> CMY = (1,1,1).

**Example D (reverse).** CMY (0.2, 0.5, 0.9) -> R = 0.8, G = 0.5, B = 0.1 -> RGB = (204, 128, 26) after multiplying by 255.

### HSV — conversion from RGB (GfG algorithm)
1. Divide R, G, B by 255.
2. `cmax` = largest, `cmin` = smallest, `diff = cmax - cmin`.
3. **Hue:**
   - if diff = 0 -> H = 0
   - if cmax = R -> H = (60 x ((G - B) / diff) + 360) mod 360
   - if cmax = G -> H = (60 x ((B - R) / diff) + 120) mod 360
   - if cmax = B -> H = (60 x ((R - G) / diff) + 240) mod 360
4. **Saturation:** S = 0 if cmax = 0, else S = (diff / cmax) x 100.
5. **Value:** V = cmax x 100.

**Worked example (GfG).** RGB (129, 88, 47):
- Normalise: R = 0.506, G = 0.345, B = 0.184.
- cmax = 0.506 (red), cmin = 0.184, diff = 0.322.
- H = 60 x ((0.345 - 0.184) / 0.322) = 60 x 0.5 = **30 degrees** (orange-brown).
- S = 0.322 / 0.506 x 100 = **63.57 %**.
- V = 0.506 x 100 = **50.59 %**.
- Answer: HSV = (30, 63.57, 50.59).

**More GfG results:** RGB (45, 215, 0) -> HSV (107.44, 100, 84.31); RGB (31, 52, 29) -> HSV (114.78, 44.23, 20.39).

**Quick check by hand.** Pure red (255,0,0): cmax = R, diff = 1, H = 60 x (0 - 0)/1 = 0, S = 100 %, V = 100 %. Pure green (0,255,0): H = 60 x 0 + 120 = 120. Pure blue: H = 240. Grey: diff = 0 so H = 0, S = 0.

**Why HSV is liked for processing:** changing only V changes brightness without disturbing hue; segmenting a coloured object (a red ball) is easy by picking a hue range, even if the lighting changes. Also, HSV is called **HSB** (brightness) in some tools.

### YIQ / YUV / YCbCr in a little more detail
- **Y** is a weighted sum of R, G, B: Y = 0.299 R + 0.587 G + 0.114 B. Green gets the biggest weight because the eye is most sensitive to green *(weights not from GfG; standard values)*.
- **I and Q** (or **Cb and Cr**) are colour-difference signals (blue minus Y, red minus Y style). They carry only colour.
- **YIQ** was used in the **NTSC** television system (Americas, Japan). **YUV / YCbCr** are the digital cousins used in PAL, JPEG, MPEG, video *(not from GfG)*.
- Broadcast saving: the colour part can use less bandwidth (chroma sub-sampling, for example 4:2:0) because the eye is less sensitive to colour detail.
- A grayscale image is just the Y channel.

### RGB to grayscale
- Simple average: Gray = (R + G + B) / 3.
- Weighted (luminance) version: Gray = 0.299 R + 0.587 G + 0.114 B *(not from GfG)*.
- Example: pixel (100, 150, 200). Average = 150. Weighted = 29.9 + 88.05 + 22.8 = 140.75 ~ 141.

### Additive vs subtractive — full comparison
| Point | RGB (additive) | CMY / CMYK (subtractive) |
|---|---|---|
| Starts from | Black (no light) | White (blank paper) |
| Adding more | Gets brighter | Gets darker |
| Primaries | Red, Green, Blue | Cyan, Magenta, Yellow |
| All at maximum | White | Black (muddy, so K is added) |
| Devices | Monitor, TV, camera, projector | Printer, copier |
| Relation | CMY = 1 - RGB | RGB = 1 - CMY |
| Light behaviour | Emits light | Absorbs/reflects light |

Secondary colours of light (cyan, magenta, yellow) are the **primary colours of pigment**, and vice-versa.

### Colour models — big comparison
| Model | Components | Range | Type | Typical device or task |
|---|---|---|---|---|
| RGB | R, G, B | 0-255 each (or 0-1) | Additive | Display, camera, OpenCV |
| CMY | C, M, Y | 0-1 | Subtractive | Colour printing theory |
| CMYK | C, M, Y, K | 0-1 | Subtractive | Four-colour printing |
| HSV / HSB | H (0-360 deg), S (0-1 or %), V (0-100 %) | mixed | Perceptual | Colour pickers, segmentation, histogram equalisation |
| YIQ | Y, I, Q | luminance + 2 chroma | Broadcast | NTSC television |
| YCbCr | Y, Cb, Cr | luminance + 2 chroma | Digital video | JPEG, MPEG |
| Gray | one value | 0-255 | Single channel | Black-and-white images |

### Common exam traps & quick MCQ facts
- RGB = additive; CMY(K) = subtractive; do not swap.
- K = Key (black plate). It is *not* "kilo" and not "blue".
- 24-bit colour = 16,777,216 colours.
- CMY = 1 - RGB (on 0-1 scale). Cyan = 1 - R, Magenta = 1 - G, Yellow = 1 - B.
- R + G = yellow; G + B = cyan; R + B = magenta; R + G + B = white (light).
- Cyan + Magenta + Yellow (ink) in theory = black, in practice muddy dark brown.
- Hue is an angle 0-360 deg: red 0, green 120, blue 240.
- Saturation 0 = grey; value 0 = black.
- YIQ is used in TV broadcast; Y = luminance, so black-and-white TV sets show only Y.
- Printers / copiers use the CMY model (the exact answer to "use of CMY model").
- JPEG converts RGB into YCbCr before compressing.
- HSV is also called HSB.

### How to answer the previous questions
- **"Name the different colour models. What is the use of the CMY colour model?" (Passport office 2024):** Part 1 - list RGB, CMY/CMYK, HSV (HSB), YIQ (and YUV/YCbCr, HSI, Gray); give one line each (type + use) from the big comparison table. Part 2 - CMY is a subtractive model used in colour printers and copiers; ink is put on white paper and each ink absorbs one primary (cyan absorbs red, magenta absorbs green, yellow absorbs blue); CMY = 1 - RGB; a black ink K is added (CMYK) for real black and cheaper printing. Add the worked example (255,0,0) -> (0,1,1) if marks allow.

*Source (GfG): difference-between-rgb-cmyk-hsv-and-yiq-color-models, computer-graphics-the-rgb-color-model, python-cmy-and-cmyk-color-models, jpeg-full-form, program-change-rgb-color-model-hsv-color-model — https://www.geeksforgeeks.org/computer-graphics/difference-between-rgb-cmyk-hsv-and-yiq-color-models/ , https://www.geeksforgeeks.org/dsa/program-change-rgb-color-model-hsv-color-model/*

**Previous Written questions:**
- **(ক) বিভিন্ন Color model-এর নাম লিখুন। CMY color model-এর ব্যবহার কী?** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

## Frequency Domain Filtering (Ideal, Butterworth, Gaussian) (0, 1)

### The idea
"Frequency Domain Filters are used for smoothing and sharpening of image by removal of high or low frequency components."

An image can be looked at in two ways. In the **spatial domain** it is pixel values. In the **frequency domain** it is a mixture of intensity-variation patterns:

- **Low frequency** = smooth areas, slow changes, the general background and the average brightness.
- **High frequency** = edges, fine detail, sharp changes — and also noise.

So: throw away high frequencies and the image gets **smooth**; throw away low frequencies and the image gets **sharp**.

### The basic filtering equation
```
   G(u, v) = H(u, v) . F(u, v)
```
- `F(u, v)` = Fourier Transform of the original image
- `H(u, v)` = Fourier Transform of the filter mask (the transfer function)
- `G(u, v)` = the filtered spectrum; an inverse transform brings the picture back

The multiplication is **point by point**, not matrix multiplication.

### Three families
| Filter | Keeps | Removes | Purpose |
|---|---|---|---|
| **Low pass** | Low frequencies | High frequencies | Smoothing, blurring, noise removal |
| **High pass** | High frequencies | Low frequencies | Sharpening, edge enhancement |
| **Band pass** | A middle band | Very low and very high | Edge enhancement while cutting noise |

A high-pass filter is simply the mirror of the matching low-pass filter:

```
   H_HP(u, v) = 1 - H_LP(u, v)
```

### Distance from the centre
Every frequency-domain filter is built from the distance of a point `(u, v)` from the origin of the frequency plane:

```
   D(u, v) = sqrt( u^2 + v^2 )
```
When the spectrum is shifted so that DC sits in the middle of an M × N image, the same distance is written `D(u,v) = sqrt((u - M/2)^2 + (v - N/2)^2)` *(centred form — not from GfG)*.

`D0` is the **cut-off frequency** — a positive constant that marks the boundary between what is passed and what is blocked.

### Ideal High Pass Filter (IHPF)
```
   H(u, v) = 0   if  D(u, v) <= D0
   H(u, v) = 1   if  D(u, v) >  D0
```
- It "passes all the frequencies outside of a circle of radius D0 from the origin without attenuation and cuts off all the frequencies within the circle."
- It is the reverse of the ideal low pass filter.
- Problem: the cut is a **brick wall**. A sharp cut in the frequency domain produces **ringing** — wavy ripples around edges in the output picture.

### Butterworth High Pass Filter (BHPF) — the exam favourite
BHPF "is used for image sharpening in the frequency domain. It removes low-frequency components from an image and preserves high-frequency components."

**Transfer function of order n:**
```
                    1
   H(u, v) = -------------------------
              1 + [ D0 / D(u,v) ]^(2n)
```

**Behaviour:**
```
   D(u,v) = 0    ->  H = 0       the DC / average brightness is removed
   D(u,v) = D0   ->  H = 0.5     the half-power point
   D(u,v) >> D0  ->  H -> 1      high frequencies pass almost unchanged
```

**Response curve:**
```
   H(u,v)
     1 |                    _____________________
       |               ___/
   0.5 |............../....................... large n = sharp cut
       |          ___/
       |      ___/                              small n = gentle cut
     0 |____/________________________________ D(u,v)
       0        D0
```

- **`D0` (cut-off)** — "BHPF passes all the frequencies greater than D0 value without attenuation and cuts off all the frequencies less than it." It is the transition point between H = 1 and H = 0.
- **`n` (order)** — controls how sharp the change is. Higher n = steeper transition, closer to the ideal filter. Lower n = smoother roll-off.

**Why Butterworth is preferred over ideal:** instead of a sharp cut-off like the IHPF, it "introduces a smooth transition from 0 to 1 to reduce ringing artifacts". The result has less boundary distortion and a smoother change across the cut-off.

### Steps to apply it (GfG's MATLAB recipe)
```
   1. Read the input image
   2. Get the image size in pixels (M rows, N columns)
   3. Compute the 2-D Fourier Transform (fft2)
   4. Fix the order n and the cut-off frequency D0
   5. Design the Butterworth filter mask H(u,v)
   6. Multiply the transformed image by the mask
   7. Apply the inverse Fourier Transform (ifft2)
   8. Display the output - a sharpened image
```

```
   f(x,y)  --2-D FFT-->  F(u,v)  --× H(u,v)-->  G(u,v)  --inverse FFT-->  g(x,y)
   spatial               frequency   filter      filtered            spatial
   image                 domain                  spectrum            result
```

**The idea: convolution in the spatial domain equals simple multiplication in the frequency
domain.** Instead of sliding a kernel over every pixel, transform once, **multiply** by the
filter, and transform back — which for a large kernel is dramatically faster.

| Filter | Keeps | Effect on the image |
|---|---|---|
| **Low-pass** | **low** frequencies | **smoothing / blurring** — removes noise and fine detail |
| **High-pass** | **high** frequencies | **sharpening** — enhances **edges**, suppresses flat areas |
| **Band-pass / band-reject** | a chosen band | isolates or removes **periodic noise** |

| Filter shape | Behaviour |
|---|---|
| **Ideal** | a perfect cut-off — but produces **ringing (the Gibbs phenomenon)** |
| **Butterworth** | a **smooth, adjustable** roll-off set by order **n** — the practical compromise |
| **Gaussian** | the smoothest — **no ringing at all**, because the Gaussian's transform is also a Gaussian |

**The link to make in an answer:** in an image, **edges and noise are high frequency**,
while **smooth regions are low frequency**. So blurring and denoising are low-pass
operations and sharpening is high-pass — and the ringing artefact of the ideal filter is
the standard reason Butterworth or Gaussian is chosen instead.
The whole method is: go to the frequency domain, multiply by a mask, come back.

### Gaussian high pass filter
A third choice, `H(u,v) = 1 - e^(-D(u,v)^2 / 2D0^2)`, has **no ringing at all** but cuts less sharply. Butterworth sits between ideal and Gaussian, which is why it is the usual practical choice *(Gaussian formula not from GfG)*.

### Points that come up in exams
- High pass = sharpening; low pass = smoothing. Never mix these up.
- Ringing is the reason the ideal filter is not used in practice.
- Because `H = 0` at the centre, a pure high-pass output loses average brightness and looks dark. A **high-frequency emphasis** filter, `H'(u,v) = a + b·H(u,v)`, adds some low frequency back *(not from GfG)*.
- Uses: sharpening and edge enhancement, removing slow illumination change, medical and satellite image enhancement.

### Why work in the frequency domain at all?
- Filtering in the spatial domain = **convolution** (slide a mask over the image). It is slow for big masks.
- In the frequency domain, convolution becomes a simple **point-by-point multiplication** `G = H . F`. With the FFT this is fast, and it is easy to *see* and *design* which frequencies you keep.
- Spatial-domain and frequency-domain filtering give the same result for the same filter (convolution theorem); the frequency view is just a different way to design it.

### Low pass filters — the matching trio (smoothing)
The high-pass formulas above all come from these by `H_HP = 1 - H_LP`. Formulas below are the standard textbook ones (not from GfG).

| Filter | Transfer function H(u,v) | Transition | Ringing? |
|---|---|---|---|
| **Ideal LPF (ILPF)** | 1 if D(u,v) <= D0, else 0 | Brick wall | Yes, strong (and blur) |
| **Butterworth LPF (BLPF)** | 1 / (1 + [D(u,v)/D0]^(2n)) | Smooth, set by n | Small for n = 1-2, grows with n |
| **Gaussian LPF (GLPF)** | e^( -D(u,v)^2 / (2 D0^2) ) | Very smooth | None |

Matching **high-pass** versions: IHPF (0 inside D0, 1 outside); BHPF (the formula above); GHPF `1 - e^(-D^2 / 2 D0^2)`.

```
   Ideal              Butterworth           Gaussian
   H                  H                     H
 1 |-----+            1 |----.               1 |---.
   |     |              |     '.               |    '.
   |     +-----         |       '--            |      '---
   +-----D0---- D       +------D0---- D        +-----D0---- D
   brick wall           smooth, order n        bell shape, no ringing
```

### Why ringing happens (very simple)
- A sharp cut in frequency = a "sinc" shaped wave in space (many ripples).
- Convolving the image with those ripples puts ripples ("ghost lines") next to every edge.
- A smooth cut-off gives a smooth spatial mask with almost no ripples.
- Ideal low pass gives a strong **blur** as well as ringing.

### Worked example 1 — BHPF values (n = 2, D0 = 10)
Use `H = 1 / (1 + (D0 / D)^(2n))`, here exponent 2n = 4.

| D(u,v) | D0/D | (D0/D)^4 | H |
|---|---|---|---|
| 5 | 2 | 16 | 1/17 = 0.059 (almost blocked) |
| 10 | 1 | 1 | 1/2 = **0.5** (half power at D0) |
| 20 | 0.5 | 0.0625 | 1/1.0625 = 0.941 (almost passed) |
| 40 | 0.25 | 0.0039 | 0.996 |

At D = 0 the formula would divide by zero; by definition H(0,0) = 0, so the **DC term (average brightness) is removed**.

### Worked example 2 — effect of the order n (D0 = 10, D = 5)
- n = 1: H = 1 / (1 + 2^2) = 1/5 = 0.2
- n = 2: H = 1/17 = 0.059
- n = 5: H = 1 / (1 + 2^10) = 1/1025 = 0.001

Higher n pushes H closer to 0 below D0 and closer to 1 above D0 — the curve gets steeper and moves toward the ideal filter (and ringing returns).

### Worked example 3 — distance and ideal high pass
Point (u, v) = (3, 4): D = sqrt(9 + 16) = 5. If D0 = 4 then IHPF gives H = 1 (5 > 4, passed). If D0 = 6 then H = 0 (blocked).

### Worked example 4 — what you see in a real picture
A photo has a smooth sky (low frequency) and the outline of a building (high frequency). After a high-pass filter the sky becomes nearly black and only a line-drawing of the building edges remains. After a low-pass filter the building edges are blurred and the sky stays.

### MATLAB code (GfG) with line-by-line meaning
```matlab
input_image = imread('img.jpg');       % read the image
[M, N] = size(input_image);            % rows M, columns N
FT_img = fft2(double(input_image));    % 2-D Fourier transform
n = 2;  D0 = 10;                       % order and cut-off
u = 0:(M-1);  v = 0:(N-1);             % frequency coordinates
idx = find(u > M/2);  u(idx) = u(idx) - M;   % centre the u axis
idy = find(v > N/2);  v(idy) = v(idy) - N;   % centre the v axis
[V, U] = meshgrid(v, u);               % make a 2-D grid
D = sqrt(U.^2 + V.^2);                 % distance from origin
H = 1./(1 + (D0./D).^(2*n));           % BHPF mask
G = H.*FT_img;                         % point-by-point multiply
output_image = real(ifft2(double(G))); % back to spatial domain
imshow(output_image, []);              % show the sharpened result
```
GfG notes that the BHPF result is "much smoother than IHPF", with fewer boundary artifacts. A larger D0 removes more low frequency, so the picture shows only the finest details.

### Choosing D0 and n
- **Small D0** in a high-pass filter = only the very lowest frequencies are removed; image stays similar, mild sharpening.
- **Large D0** = only the finest detail survives; image looks like an edge map, noise is also kept.
- **Small n** (1-2) = gentle, little ringing. **Large n** = steep, ringing returns.

### Filters compared (ideal vs Butterworth vs Gaussian)
| Point | Ideal | Butterworth | Gaussian |
|---|---|---|---|
| Cut-off | Sharp | Smooth, adjustable by n | Smoothest |
| Ringing | Strong | Moderate (depends on n) | None |
| Parameters | D0 | D0, n | D0 (sigma) |
| Computation | Simplest | Medium | Medium |
| Special case | Butterworth with n -> infinity = ideal | | |
| Use | Teaching only | General practical choice | When no ringing is allowed |

### Low pass vs high pass vs band pass — applications
| Type | Output looks | Use |
|---|---|---|
| Low pass | Blurred, smooth | Noise removal, pre-processing before thresholding, smoothing |
| High pass | Edges and fine detail, dark background | Sharpening, edge detection, finding texture |
| Band pass | Medium detail only | Edge enhancement while reducing noise (GfG) |
| Band reject / notch (not from GfG) | Missing a band | Remove periodic noise, for example scan lines |

### Common exam traps & quick MCQ facts
- Filtering equation: G(u,v) = H(u,v) . F(u,v) (point-wise product).
- High pass = 1 - low pass.
- LPF = smoothing; HPF = sharpening; band pass = edge enhancement with less noise.
- Butterworth high-pass: H = 1 / (1 + [D0/D]^(2n)).
- At D = D0, Butterworth H = 0.5.
- D(u,v) = sqrt(u^2 + v^2) is the distance from the origin.
- Ideal filters cause **ringing**; Butterworth reduces it; Gaussian has none.
- High n = steeper (closer to ideal); low n = smoother.
- A high-pass output has no DC term, so it looks dark.
- Frequency-domain steps: FFT -> multiply by mask -> inverse FFT.
- Low frequency = smooth areas; high frequency = edges and noise.

### How to answer the previous questions
- **"How does the Butterworth high pass filter work?" (BPSC ICT 2022):** 1) State the idea: remove low frequencies, keep high ones, to sharpen. 2) Write the transfer function with D0 and n explained. 3) Give the three behaviour points (H = 0 at centre, 0.5 at D0, near 1 far away) and sketch the curve. 4) Say why it is better than ideal (smooth transition, no strong ringing). 5) List the 8 steps (read, size, FFT, choose n and D0, make mask, multiply, inverse FFT, display) and optionally draw the flow chart. 6) Mention uses (sharpening, edge enhancement, medical/satellite images). If marks allow, add worked example 1.

*Source (GfG): matlab-butterworth-highpass-filter-in-image-processing, frequency-domain-filters-and-its-types, matlab-ideal-highpass-filter-in-image-processing, fast-fourier-transform-in-image-processing — https://www.geeksforgeeks.org/computer-graphics/matlab-butterworth-highpass-filter-in-image-processing/ , https://www.geeksforgeeks.org/computer-graphics/frequency-domain-filters-and-its-types/ (ideal/Gaussian low-pass formulas and the ringing explanation are standard textbook facts, not from GfG)*

**Previous Written questions:**
- **How does Butterworth High pass Filter works?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 674 (ET: N/A)]*

## Edge Detection (Canny, Sobel, Prewitt, LoG) (0, 1)

### What edge detection is
"Edge detection is a technique in image processing and computer vision used to identify significant changes in image intensity that often correspond to object boundaries."

It throws away most of the picture and keeps only the boundary information. That is why it is used as a **preprocessing step** before object detection, segmentation and feature extraction.

### Four properties every method is judged on
- **Gradient magnitude** — how strong the edge is, from the intensity change between neighbouring pixels.
- **Gradient direction** — which way the edge runs.
- **Localization** — the marked edge must sit on the real boundary.
- **Noise sensitivity** — noise can create false edges.

### Types of edges
| Type | What it looks like |
|---|---|
| **Step edge** | Sudden jump in intensity between two regions — the usual object boundary |
| **Line edge** | Intensity changes, then returns — a thin bright or dark stripe, found in texture and fine detail |
| **Junction edge** | Where several edges meet (T-junction, Y-junction); carries geometric information |

### Gradient (first derivative) operators
**Sobel** — two 3 × 3 masks:
```
   Gx: [-1  0  1]      Gy: [-1 -2 -1]
       [-2  0  2]          [ 0  0  0]
       [-1  0  1]          [ 1  2  1]

   G = sqrt(Gx^2 + Gy^2)
```
Good: simple, and the built-in smoothing helps on noisy images. Bad: still noise sensitive, weak on edges that are not aligned to the grid.

**Prewitt** — same idea, no weighting of the centre row/column:
```
   Gx: [-1  0  1]      Gy: [-1 -1 -1]
       [-1  0  1]          [ 0  0  0]
       [-1  0  1]          [ 1  1  1]
```
Good: cheap, works for horizontal and vertical edges. Bad: noise sensitive, limited to 0°, 45°, 90°, 135°.

**Roberts Cross** — 2 × 2 diagonal masks:
```
   Gx: [ 1  0]         Gy: [ 0  1]
       [ 0 -1]             [-1  0]
```
Good: extremely simple, strong response at 45°. Bad: very noise sensitive because the mask is tiny.

### Second derivative — Laplacian of Gaussian (LoG)
Smooth first with a Gaussian, then take the Laplacian, so noise is not amplified.
```
   1. G(x,y) = (1 / 2*pi*sigma^2) * e^( -(x^2 + y^2) / 2*sigma^2 )
   2. Laplacian:  del^2 f = d2f/dx2 + d2f/dy2
   3. LoG(x,y) = del^2 ( G(x,y) * I(x,y) )
```
Good: noise is reduced first; detects edges at many orientations and scales. Bad: heavy to compute, and the result depends a lot on the chosen `sigma`.

### Canny edge detector — the most asked one
A **multi-stage algorithm** "aimed at optimal edge finding with high accuracy and noise resistance". It is widely treated as the best general edge detector.

**Its three design objectives** *(the classic Canny criteria — the formal three-point list is not from GfG, but GfG states the same goals as accuracy, localization and noise robustness)*:
1. **Good detection** — find every real edge, report as few false edges as possible.
2. **Good localization** — the marked pixel must lie on the true edge.
3. **Minimal / single response** — one real edge is marked once, not as a thick band.

**The five steps that deliver those objectives:**
```
   1. Smoothing
      Gaussian filter removes noise that would be reported as edges:
      G(x,y) = (1 / 2*pi*sigma^2) * e^( -(x^2+y^2) / 2*sigma^2 )

   2. Gradient computation (usually with Sobel masks)
      G     = sqrt(Gx^2 + Gy^2)
      theta = arctan(Gy / Gx)

   3. Non-maximum suppression
      Along the gradient direction, keep a pixel only if it is the local
      maximum; otherwise set it to 0. This thins edges to one pixel wide.

   4. Double thresholding
      G >= T_high            -> strong edge
      T_low <= G < T_high    -> weak edge
      G <  T_low             -> not an edge, discard

   5. Edge tracking by hysteresis
      "Weak edges connected to strong edges are preserved, while others
      are discarded" - this keeps edge lines continuous.
```

**The five steps of the Canny edge detector**, which is the most asked algorithm here:

| # | Step | Why |
|---|---|---|
| 1 | **Gaussian smoothing** | **noise is high-frequency**, and so is an edge — smoothing first stops noise being detected as edges |
| 2 | **Gradient magnitude and direction** | usually with **Sobel** masks, giving edge strength and orientation |
| 3 | **Non-maximum suppression** | keep only **local maxima along the gradient direction** — this is what **thins** thick edges to one pixel |
| 4 | **Double thresholding** | classify pixels as **strong**, **weak** or **suppressed** |
| 5 | **Hysteresis / edge tracking** | keep a **weak** pixel only if it **connects to a strong** one — this links broken edges while rejecting isolated noise |

**Why Canny is called optimal:** it is designed for **good detection** (few misses, few
false edges), **good localisation** (the edge is reported where it really is) and a
**single response** per edge — the last being exactly what step 3 enforces.

| Operator | Mask | Note |
|---|---|---|
| **Sobel** | 3×3, with **weight 2** on the centre row/column | **smooths while differentiating** — less noise-sensitive |
| **Prewitt** | 3×3, all weights 1 | simpler, slightly more noise-sensitive |
| **Roberts** | 2×2 **diagonal** | fast, very noise-sensitive |
| **Laplacian** | **second derivative**, isotropic | detects edges in all directions but **amplifies noise**, and gives **no direction** |
| **LoG (Marr-Hildreth)** | **Gaussian then Laplacian** | smooths first; edges are the **zero crossings** |

**First vs second derivative** is the companion distinction: the **first derivative peaks**
at an edge (Sobel, Prewitt), while the **second derivative crosses zero** there (Laplacian,
LoG) — which is why those are found by looking for **zero crossings**.
Each step exists to serve one objective: smoothing serves detection, suppression serves localization and single response, hysteresis keeps the edges joined.

**Good:** high accuracy, strong against noise, excellent localization, thin well-defined edges.
**Bad:** many stages, so it is slow; the result is sensitive to the choice of the two thresholds.

### Comparison table
| Algorithm | Mask size | Orientations | Noise sensitivity | Cost | Best for |
|---|---|---|---|---|---|
| Sobel | 3×3 | 2 directions | Moderate | Low | General purpose, somewhat noisy images |
| Prewitt | 3×3 | 4 directions | Moderate | Low | Horizontal / vertical edges |
| Roberts | 2×2 | 2 diagonals | Very high | Very low | Clean images, diagonal patterns |
| LoG | Variable | All | Low | High | Multi-scale analysis |
| Canny | 3×3 → variable | All | Very low | High | Precise work, noisy images |

### Sobel vs Canny, side by side
| Parameter | Sobel | Canny |
|---|---|---|
| Complexity | Simple gradient calculation | Multiple stages |
| Noise reduction | Limited, implicit smoothing | Explicit Gaussian filtering |
| Thresholding | Single threshold | Double threshold with hysteresis |
| Edge connectivity | None | Hysteresis keeps edges continuous |
| Output | Thicker edges | Thin, precise edges |
| Parameters | Fixed kernels | Tunable sigma and thresholds |

**Choose Sobel** when speed matters, when edge orientation is the point, and the image is clean.
**Choose Canny** when accuracy matters, the image is noisy, or thin connected contours are needed.

### Applications
Image segmentation, medical imaging (X-ray, CT, MRI), self-driving cars and robots (lane detection, obstacle detection), surveillance and motion tracking, and industrial defect inspection.

### What an edge looks like in numbers
- Along one row of pixels crossing a boundary: `10 10 10 10 200 200 200`. The jump 10 -> 200 is a **step edge**.
- **First derivative** (difference between neighbours): `0 0 0 190 0 0` — a **peak** at the edge. Gradient methods (Sobel, Prewitt, Roberts) look for this peak.
- **Second derivative**: positive then negative, so it crosses **zero** exactly at the edge. Laplacian / LoG methods look for this **zero crossing**.
- Real edges are never perfectly sharp; they are ramps. That is why smoothing and thresholds are needed.

```
   intensity   ____          first derivative      second derivative
              |    |___            ^                  +   .
      ramp -> |    /                |   /\             \ / \
   ___________|___/___              |__/  \__           ---X---  (zero crossing)
                                                          / \  -
```

### Worked example 1 — Sobel on a vertical edge
3 x 3 patch (left side dark, right side bright):
```
   10  10  50
   10  10  50
   10  10  50
```
- Gx = (-1 x 10 + 0 x 10 + 1 x 50) + (-2 x 10 + 0 + 2 x 50) + (-1 x 10 + 0 + 1 x 50) = 40 + 80 + 40 = **160**
- Gy = top row weights (-1,-2,-1): -(10 + 20 + 50) = -80; bottom row weights (1,2,1): +(10 + 20 + 50) = +80; total = **0**
- G = sqrt(160^2 + 0^2) = **160**; direction theta = arctan(0/160) = 0 degrees (gradient points left-to-right, so the edge itself is vertical).

### Worked example 2 — Sobel on a diagonal ramp
```
   10  20  30
   40  50  60
   70  80  90
```
- Gx = (-10 + 30) + (-80 + 120) + (-70 + 90) = 20 + 40 + 20 = **80**
- Gy = (-10 - 40 - 30) + (70 + 160 + 90) = -80 + 320 = **240**
- G = sqrt(80^2 + 240^2) = sqrt(64,000) = **253**
- theta = arctan(240/80) = arctan(3) = **71.6 degrees**.

### Worked example 3 — Prewitt on example 1
Prewitt Gx = (-10 + 50) x 3 rows = **120** (no extra weight on the middle row), Gy = 0, so G = 120. Same direction as Sobel, smaller number — Sobel gives a stronger response because of the 2-weight.

### Worked example 4 — Canny double threshold + hysteresis
Take T_low = 30 and T_high = 80, and five edge pixels after non-maximum suppression, in a connected line A-B-C-D plus an isolated pixel E:

| Pixel | Gradient | Class | Kept? |
|---|---|---|---|
| A | 95 | strong (>= 80) | yes |
| B | 50 | weak (30-79) | yes — touches strong A |
| C | 45 | weak | yes — touches kept B |
| D | 10 | below T_low | no — discarded |
| E | 60 | weak | **no** — isolated, not linked to any strong pixel |

This is why hysteresis keeps edge lines continuous but removes lonely noise pixels.

### Non-maximum suppression — how the angle is used
- The gradient direction is rounded to 0, 45, 90 or 135 degrees (GfG's code uses ranges 0-22.5 / 157.5-180, 22.5-67.5, 67.5-112.5, 112.5-157.5).
- Each pixel's magnitude is compared with its two neighbours **along that direction**. If a neighbour is bigger, this pixel is set to 0.
- Result: a thick band of high gradient becomes a **one-pixel-wide** line.

### Canny in Python (GfG code idea, explained)
```python
img = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)     # 1. grayscale
img = cv2.GaussianBlur(img, (5, 5), 1.4)         # 2. smoothing: 5x5 kernel, sigma 1.4
gx = cv2.Sobel(np.float32(img), cv2.CV_64F, 1, 0, 3)   # 3. horizontal gradient
gy = cv2.Sobel(np.float32(img), cv2.CV_64F, 0, 1, 3)   #    vertical gradient
mag, ang = cv2.cartToPolar(gx, gy, angleInDegrees=True) # 4. magnitude and angle
# 5. non-maximum suppression: compare mag with 'before' and 'after'
#    neighbours along ang; keep only if it is the largest
# 6. thresholds: weak_th = 0.1 * max(mag), strong_th = 0.5 * max(mag)
#    strong pixel -> 255, weak pixel -> 75, others -> 0
```
Or in one line with the library: `edges = cv2.Canny(blurred, 50, 150)` — the two numbers are T_low and T_high. Gradients below 50 are not edges, above 150 are strong edges, between them are weak and kept only when connected to a strong one.

### Sobel with OpenCV (one-liners, explanation)
`cv2.Sobel(img, cv2.CV_64F, 1, 0)` = x-derivative (finds **vertical** edges); `cv2.Sobel(img, cv2.CV_64F, 0, 1)` = y-derivative (finds **horizontal** edges). Take the magnitude to combine both.

### First-derivative vs second-derivative methods
| Point | Gradient (Sobel, Prewitt, Roberts) | Laplacian / LoG |
|---|---|---|
| Looks for | Maximum of the first derivative | Zero crossing of the second derivative |
| Gives direction? | Yes (theta = arctan(Gy/Gx)) | No (isotropic) |
| Noise | Sensitive | Very sensitive (Laplacian alone), reduced with Gaussian (LoG) |
| Edge thickness | Thick | Thin, closed contours |

### Roberts vs Prewitt vs Sobel — which to pick
- **Roberts**: tiny 2 x 2, fastest, best 45-degree response, worst noise behaviour.
- **Prewitt**: 3 x 3, equal weights, good for horizontal/vertical edges.
- **Sobel**: 3 x 3 with weight 2 at the centre = a little built-in smoothing, so more noise-tolerant than Prewitt.
- All three output *thick* edges and need a threshold. **Canny** fixes that.

### Common exam traps & quick MCQ facts
- Edge detection finds **intensity discontinuities**; it is a pre-processing step for segmentation and object detection.
- Types of edge: step, line (ridge), junction.
- Sobel masks have the weights 1-2-1; Prewitt has 1-1-1; Roberts is 2 x 2.
- Gradient magnitude G = sqrt(Gx^2 + Gy^2); direction = arctan(Gy/Gx).
- Canny steps: Gaussian smoothing, gradient, non-maximum suppression, double threshold, hysteresis (5 steps).
- Canny uses **two** thresholds (T_low, T_high); Sobel uses one.
- Canny gives thin (1-pixel) edges; Sobel gives thick edges.
- LoG = Gaussian smoothing + Laplacian; it detects **zero crossings**.
- The Canny algorithm was designed to be optimal: good detection, good localization, single response.
- Typical Canny Gaussian: 5 x 5 kernel, sigma = 1.4.
- Roberts operator is the most noise-sensitive.
- Edge detection applications: lane detection, medical (X-ray/CT/MRI), surveillance, industrial inspection.

### How to answer the previous questions
- **"What are the basic objectives of the Canny edge detection method?" (BPSC ICT 2022):** write the three objectives — (1) **good detection**: find all real edges with minimum false edges (low error rate, noise robust), (2) **good localization**: the detected edge should be as close as possible to the true edge, (3) **single (minimal) response**: each edge marked only once, one pixel thin. Then show briefly how the five steps deliver them: Gaussian smoothing -> detection; non-maximum suppression -> localization and thin edges; double thresholding and hysteresis -> fewer false edges and connected lines. Add the flow chart and 2-3 lines of pros and cons. (The "three objectives" wording is the classic textbook one; GfG states the same goals as accuracy, localization and noise robustness.)

*Source (GfG): comprehensive-guide-to-edge-detection-algorithms, sobel-edge-detection-vs-canny-edge-detection-in-computer-vision, image-processing-algorithms-in-computer-vision, implement-canny-edge-detector-in-python-using-opencv — https://www.geeksforgeeks.org/computer-vision/comprehensive-guide-to-edge-detection-algorithms/ , https://www.geeksforgeeks.org/machine-learning/implement-canny-edge-detector-in-python-using-opencv/*

**Previous Written questions:**
- **What are the basic objectives of canny edge detection method?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 674 (ET: N/A)]*

## Morphological Image Processing (Erosion, Dilation, Opening, Closing) (0, 1)

### What morphology means here
Morphological operations process an image by its **shape**, not by its colour. A small template is slid over the image and every output pixel is decided from the neighbourhood the template covers. They work on binary images mainly, and on grayscale images too.

### Structuring element (the kernel)
"A small matrix that defines the neighborhood over which the morphological operation is applied." It is the sliding template.
- Common shapes: square, rectangle, cross, ellipse / circle.
- Its **size and shape strongly change the result** — this is the main design decision.

### Erosion — written `A ⊖ B`
- **Rule:** the structuring element slides over the image; "if **all** the pixels under the structuring element match the foreground, the pixel in the output image is set to the foreground. Otherwise, it is set to the background." In grayscale it is the **minimum** of the neighbourhood.
- **Effect:** object boundaries shrink, objects get smaller.
- **Purpose:** remove small noise, detach connected objects, cut back boundaries.

```
   Before erosion              After erosion (3x3 SE)
   0 0 0 0 0 0 0               0 0 0 0 0 0 0
   0 1 1 1 1 1 0               0 0 0 0 0 0 0
   0 1 1 1 1 1 0               0 0 1 1 1 0 0
   0 1 1 1 1 1 0               0 0 0 0 0 0 0
   0 0 0 0 0 0 0               0 0 0 0 0 0 0
   0 0 1 0 0 0 0               0 0 0 0 0 0 0   <- lone speck gone
```

### Dilation — written `A ⊕ B`
- **Rule:** "if **any** pixel under the structuring element matches the foreground, the pixel in the output image is set to the foreground." In grayscale it is the **maximum** of the neighbourhood.
- **Effect:** object boundaries expand, objects get bigger.
- **Purpose:** increase object size, join adjacent objects, fill small holes.

```
   Before dilation             After dilation (3x3 SE)
   0 0 0 0 0                   0 1 1 1 0
   0 0 1 0 0                   1 1 1 1 1
   0 1 1 1 0        ->         1 1 1 1 1
   0 0 1 0 0                   1 1 1 1 1
   0 0 0 0 0                   0 1 1 1 0
```
Erosion and dilation are **duals** — eroding the object is the same as dilating the background *(not from GfG)*.

### Opening — written `A ∘ B`
- **Definition:** **erosion first, then dilation**, with the same structuring element. Formally it "finds the union of all translations of the structuring element that fit **entirely within** the object".
- **Purpose:** "to remove small objects or noise from the image while preserving the shape and size of larger objects."
- **Effect:** small specks and thin bridges disappear; big objects keep their size; thin outward spikes are cut; the outside of the contour is smoothed.
- **Property:** the result is a **subset** of the original image, and it is **idempotent** — `(X ∘ Y) ∘ Y = X ∘ Y`.

### Closing — written `A • B`
- **Definition:** **dilation first, then erosion**, with the same structuring element.
- **Purpose:** "to fill small holes and gaps in objects while preserving their overall shape."
- **Effect:** small internal holes get filled, narrow gaps get bridged, nearby objects get joined; overall size is kept; the inside of the contour is smoothed.
- **Property:** the original image is a **subset** of the result, and it is also **idempotent** — `(X • Y) • Y = X • Y`.

### Opening vs Closing
| Aspect | Opening | Closing |
|---|---|---|
| Order | Erosion → dilation | Dilation → erosion |
| Notation | (A ∘ B) | (A • B) |
| Removes | Thin protrusions, small objects, outward spikes | Small holes, narrow gaps, inward notches |
| Typical use | Smooths contours, fuses narrow breaks, kills salt noise | Reduces internal noise, smooths distorted contours, kills pepper noise |
| Relation to original | Result ⊆ original | Original ⊆ result |

"The combination of Opening and Closing is generally used to clean up artifacts in the segmented image before using the image for digital analysis."

### Other operations built from these
| Operation | Definition | What it gives |
|---|---|---|
| **Morphological gradient** | dilation − erosion | Highlights object boundaries / edges |
| **White top-hat** | original − opening | Small bright details on a dark background |
| **Black top-hat** | closing − original | Small dark details on a bright background |
| **Hit-or-Miss** | Paired SEs for foreground and background | Detects an exact shape or configuration |

### Summary table
| Operation | Rule | Object size | Removes |
|---|---|---|---|
| Erosion | SE must fit entirely inside | Shrinks | Small objects, thin lines, salt noise |
| Dilation | SE only has to overlap | Grows | Small holes, gaps |
| Opening | Erode then dilate | Roughly unchanged | Small objects, thin bridges, spikes |
| Closing | Dilate then erode | Roughly unchanged | Small holes, narrow gaps |

| Operation | Definition | Effect |
|---|---|---|
| **Erosion** ⊖ | keep a pixel only where the **structuring element fits entirely** inside the object | objects **shrink**; small specks **disappear**; gaps widen |
| **Dilation** ⊕ | set a pixel wherever the SE **touches** the object | objects **grow**; small holes **fill**; broken parts join |
| **Opening** | **erosion then dilation** | **removes small objects and thin protrusions**, while keeping the main shape's size |
| **Closing** | **dilation then erosion** | **fills small holes and gaps**, while keeping the main shape's size |

**The order is the whole trick, and it is what gets examined.** Opening erodes first, so
small noise specks vanish and **cannot come back** when dilation restores the surviving
objects to roughly their original size. Closing dilates first, so small holes are sealed
and **stay sealed** when erosion trims the outline back. Both are therefore **shape-
preserving** in a way that erosion or dilation alone is not.

**The structuring element (SE)** is the small shape — 3×3 square, cross, disc — that defines
“neighbourhood”; **a larger SE means a stronger effect**, and its shape biases the result
(a horizontal SE preserves horizontal features).

Derived operations worth naming: **boundary extraction** = original − eroded;
**morphological gradient** = dilated − eroded; **top-hat** = original − opened (reveals
bright detail on an uneven background); **hit-or-miss** detects specific shapes; and
**thinning/skeletonisation** reduces an object to a one-pixel-wide skeleton. Morphology is
defined for **binary** images but extends to greyscale, where erosion becomes a local
**minimum** and dilation a local **maximum**.
Opening and closing are just erosion and dilation run one after the other, which is why object size comes back to roughly what it was.

### Applications
- **Medical imaging** — noise removal, enhancing anatomical structures, organ and tumour segmentation.
- **OCR** — removing artifacts and filling gaps in broken characters before recognition.
- **Object detection / segmentation** — separating overlapping objects, refining boundaries.
- **Industrial inspection** — finding surface defects.
- **Fingerprint recognition** — enhancing ridge patterns, extracting minutiae.

### Advantages and limitations
**Advantages:** computationally cheap and mathematically simple; removes unwanted objects while keeping important structures; gives cleaner boundaries for segmentation; kernel shape and size can be tuned; works on binary and grayscale.
**Limitations:** the output depends heavily on kernel choice; a large kernel removes fine features along with noise; only spatial shape is used, not texture or colour; too many operations distort the original geometry; different images need different kernel settings.

### Set-theory definitions (the formal answer)
Let **A** = the image (set of foreground pixels), **B** = the structuring element, and `B_z` = B moved so its origin sits at pixel z. (Standard textbook definitions — the formulas are not on the GfG pages.)

| Operation | Formal definition | In words |
|---|---|---|
| Erosion A ⊖ B | { z : B_z is a subset of A } | Points where B **fits completely inside** A |
| Dilation A ⊕ B | { z : (reflection of B)_z overlaps A } | Points where B **touches** A at least once |
| Opening A ∘ B | (A ⊖ B) ⊕ B | Erode, then dilate |
| Closing A • B | (A ⊕ B) ⊖ B | Dilate, then erode |

Real-life analogies: **erosion** = sand slowly washing away the edge of an island; **dilation** = a drop of ink spreading on paper; **opening** = sweeping away small dust but leaving big furniture; **closing** = plugging small cracks in a wall.

### Worked example 1 — 1-D erosion and dilation
Structuring element = three 1s in a row (`1 1 1`). Pixels outside the image are taken as 0.
```
   Index :     0 1 2 3 4 5 6 7 8 9 10 11 12
   A     :     0 1 1 1 0 0 1 0 1 1 1  1  0
   Erosion :   0 0 1 0 0 0 0 0 0 1 1  0  0
   Dilation :  1 1 1 1 1 1 1 1 1 1 1  1  1
```
- Erosion keeps a 1 only if the pixel **and both neighbours** are 1. The block `1 1 1` (index 1-3) shrinks to one pixel; the lone pixel at index 6 vanishes; the block of four (8-11) shrinks to two pixels.
- Dilation sets a pixel to 1 if **any** of the three is 1. The holes at index 4, 5 and 7 are filled, and the whole line becomes 1.

### Worked example 2 — 1-D opening and closing (same A)
```
   A       : 0 1 1 1 0 0 1 0 1 1 1 1 0
   Opening : 0 1 1 1 0 0 0 0 1 1 1 1 0     (erosion then dilation)
   Closing : 0 1 1 1 1 1 1 1 1 1 1 1 0     (dilation then erosion)
```
- **Opening** removed the single noise pixel at index 6 but **kept** both big blocks at their original size — exactly the "remove small objects, keep large ones" property.
- **Closing** filled the gaps at index 4, 5 and 7 and joined everything into one long object, while the overall size stays about the same. (The outer ends stay 0 because pixels outside the image are taken as 0.)

### Worked example 3 — 2-D erosion with a 3 x 3 square
```
   Image                    After erosion (3x3 SE)
   0 0 0 0 0 0              0 0 0 0 0 0
   0 1 1 1 1 0              0 0 0 0 0 0
   0 1 1 1 1 0     ->       0 0 1 1 0 0
   0 1 1 1 1 0              0 0 0 0 0 0
   0 0 0 0 0 0              0 0 0 0 0 0
```
Only pixels whose complete 3 x 3 neighbourhood is 1 survive. A 3 x 4 rectangle shrinks by 1 pixel on every side to 1 x 2.

### Worked example 4 — reading the result by size
- Object width 7 px, SE = 3 x 3: erosion shrinks it to 5 px, dilation grows it back to 7 px (so opening = original, for big smooth shapes).
- Object width 2 px, SE = 3 x 3: erosion removes it entirely (2 < 3); dilation afterwards cannot bring it back. So **opening removes any object smaller than the SE**. This is the rule to remember.

### Dual relation and properties (quick list)
- Erosion and dilation are **duals**: eroding the object = dilating the background (and vice-versa) *(not from GfG)*.
- Erosion is **anti-extensive** (result inside original, if SE contains origin); dilation is **extensive** (result contains original).
- Opening: **A ∘ B is a subset of A**. Closing: **A is a subset of A • B**.
- Opening and closing are **idempotent**: applying them twice gives no further change.
- Dilation and erosion can be used to get the **boundary**: boundary = A - (A ⊖ B) (inner boundary).

### Boundary extraction and gradient
- **Boundary of A** = A minus (A eroded by B). The erosion shrinks the object, the difference leaves only the outline. Using a 3 x 3 SE gives a 1-pixel-thick boundary.
- **Morphological gradient** = dilation - erosion = a thick outline (about 2 pixels wide).
- **Top-hat** extracts small bright objects smaller than the SE; **black-hat** extracts small dark objects (GfG use-cases: highlight fine details and bright objects; enhance dark features on a brighter background).

### OpenCV (Python) code, explained
```python
import cv2, numpy as np
img = cv2.imread("img.png", 0)                       # 0 = read as grayscale
bin = cv2.threshold(img, 0, 255,
        cv2.THRESH_BINARY + cv2.THRESH_OTSU)[1]      # make a binary image (Otsu picks the threshold)
k   = np.ones((3, 3), np.uint8)                      # 3x3 square structuring element
ero = cv2.erode(bin, k, 1)                           # erosion, 1 iteration
dil = cv2.dilate(bin, k, 1)                          # dilation, 1 iteration
opn = cv2.morphologyEx(bin, cv2.MORPH_OPEN,  k)      # opening
cls = cv2.morphologyEx(bin, cv2.MORPH_CLOSE, k)      # closing
grd = cv2.morphologyEx(bin, cv2.MORPH_GRADIENT, k)   # gradient = dilation - erosion
```
- GfG inverts the binary image first (`cv2.bitwise_not`) when the object is black on white, because OpenCV treats **white as foreground**.
- OpenCV gives three ready-made shapes: rectangle, cross, ellipse (`cv2.getStructuringElement`).
- More iterations = stronger effect. A bigger kernel = stronger effect.

### Effect of the structuring element
| SE | Effect |
|---|---|
| Small (3 x 3) | Removes only tiny noise, keeps detail |
| Large (9 x 9) | Removes bigger objects, but also fine detail and distorts shape |
| Square | Keeps horizontal / vertical edges sharp, may create square corners |
| Cross | Gentler, 4-neighbour growth |
| Ellipse / disk | Most natural, keeps round shapes round |
| Line (horizontal) | Removes everything thinner than the line in that direction (used for finding text lines) |

### Which operation fixes which problem?
| Problem in the binary image | Use |
|---|---|
| White specks (salt noise) outside objects | Opening (or erosion) |
| Black holes / pinholes inside objects | Closing (or dilation) |
| Two objects joined by a thin bridge | Opening (or erosion) |
| One object broken by a small gap | Closing (or dilation) |
| Need only the outline | Gradient or boundary extraction |
| Bright small details on dark background | White top-hat |
| Dark small details on bright background | Black top-hat |

### Common exam traps & quick MCQ facts
- Erosion = **minimum** / "all pixels match"; Dilation = **maximum** / "any pixel matches".
- Erosion shrinks the object; dilation grows it.
- Opening = erosion then dilation; closing = dilation then erosion. **Order matters.**
- Opening removes small objects/noise; closing fills small holes/gaps.
- Both use the **same** structuring element.
- Opening and closing are idempotent.
- Morphological gradient = dilation - erosion; top-hat = original - opening; black-hat = closing - original.
- Opening: result is a subset of the original; closing: original is a subset of the result.
- Morphology works mainly on binary images but also on grayscale.
- Symbols: ⊖ erosion, ⊕ dilation, ∘ opening, • closing.
- OpenCV treats white as foreground; invert if needed.
- Erosion = salt-noise remover; closing = pepper-noise remover (pepper = black holes in white objects).
- Hit-or-miss transform finds an exact pattern.
- Uses: OCR, fingerprint, medical image clean-up, industrial inspection.

### How to answer the previous questions
- **"Define: (i) Erosion and Dilation; (ii) Opening and Closing" (BPSC ICT 2022):** Write four short definitions, each with: rule, effect, purpose, symbol, formula. (i) Erosion: slide the SE; output = 1 only when **all** pixels under the SE are foreground; shrinks objects, removes noise and thin lines. Dilation: output = 1 when **any** pixel under the SE is foreground; grows objects, bridges gaps, fills holes. (ii) Opening: erosion then dilation; removes small objects/noise, keeps big shapes and sizes; result is subset of the original. Closing: dilation then erosion; fills small holes and gaps; original is subset of result. Then draw the small 1-D example (worked example 1-2) and the opening-vs-closing table; finish with applications (OCR, medical, fingerprint). Using a 3-4 line diagram usually earns the full marks.

*Source (GfG): different-morphological-operations-in-image-processing, difference-between-opening-and-closing-in-digital-image-processing, image-processing-techniques-types-applications, python-opencv-morphological-operations — https://www.geeksforgeeks.org/computer-vision/different-morphological-operations-in-image-processing/ , https://www.geeksforgeeks.org/python/python-opencv-morphological-operations/ (set-theory definitions, duality and the numeric examples are standard textbook facts/own working, not from GfG)*

**Previous Written questions:**
- **Define: (i) Erosion and Dilation; (ii) Opening and Closing.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 compact it 674 (ET: N/A)]*

## Digital Image Fundamentals — Pixel, Sampling & Quantization (0, 0)

**Why it may come:** the paper already asks "what is a raster image" and about resolution. Sampling and quantization is the very first chapter of every image-processing syllabus, and the "what is the size of this image" numerical is a standard short question.

### What a digital image is
"An Image is defined as a two dimensional function f(x, y)" where `x` and `y` are the spatial coordinates and `f` is the **intensity** (brightness) at that point. When `x`, `y` and `f` are all **finite and discrete**, the picture is a **digital image**, and each element of it is a **pixel**.

A camera sensor gives an **analog** output. To make it digital, two things must be discretised — the position and the brightness.

### Sampling and quantization
- **Sampling** — "Digitizing the co-ordinate value is called sampling." The continuous x–y plane becomes a finite grid of points.
- **Quantization** — "Digitizing the amplitude value is called quantization." The continuous brightness at each point is rounded to one of a fixed set of levels.

Sampling is always done **first**, quantization after.

| Aspect | Sampling | Quantization |
|---|---|---|
| What it discretises | Spatial coordinates (x, y) | Amplitude / intensity |
| Axis made discrete | x-axis | y-axis |
| Decides | The **spatial resolution** of the image | The **number of grey levels** |
| Order | Done first | Done after sampling |
| Picture in the head | A series of tent poles | A series of stair steps |

- Sampling decides **how many pixels** represent the image. Quantization decides **how many intensity levels or colours** each pixel can hold.
- Together they control the **quality, clarity and file size** of the digital image.
- **Under-sampling** gives a blocky, low-detail picture. **Under-quantization** (too few grey levels) gives false contours — smooth gradients break into visible bands.

### Resolution and bit depth
- **Spatial resolution** = number of pixels, written width × height, e.g. 1920 × 1080. It is fixed when the image is created.
- **Intensity resolution (bit depth)** = bits per pixel. With `k` bits there are `2^k` grey levels *(the 2^k relation and the table below are standard results, not quoted from GfG)*:

```
   1 bit   ->  2 levels        black and white only
   8 bit   ->  256 levels      grayscale, or 256 indexed colours
   24 bit  ->  16.7 million    true colour, 8 bits each for R, G, B
   32 bit  ->  24-bit colour + 8-bit alpha (transparency)
```

- **Storage** follows directly. GfG's own example: a 1000 × 1000 black-and-white image needs **8 million bits**; a 3-second video at 30 fps needs **720 million bits**. That is exactly why compression exists.

```
   Size (bytes) = width x height x bit-depth / 8

   1920 x 1080 x 24 / 8  =  6,220,800 bytes  ~= 6 MB uncompressed
```

### Down-sampling and up-sampling
- **Down-sampling** = reduce the number of pixels. Detail is lost permanently.
- **Up-sampling** = increase the number of pixels. No new detail is created; the new pixels are guessed by interpolation, so the picture looks blurred or blocky.

| Step | What it discretises | Result |
|---|---|---|
| **Sampling** | the **spatial coordinates (x, y)** | how many **pixels** — the **resolution** |
| **Quantization** | the **amplitude (intensity)** | how many **grey levels** — the **bit depth** |

**That pairing is the definition question: sampling digitises space, quantization digitises
brightness.** Both are needed — a continuous scene is continuous in both.

**The arithmetic that follows:**
> **grey levels L = 2^k** for k bits — so **8 bits gives 256 levels (0-255)**
> **file size = rows × columns × k bits**, i.e. **M × N × k ÷ 8 bytes**

**Worked example:** a **512 × 512** image at **8 bits** = 512×512×1 byte = **262,144 bytes
≈ 256 KB**. In colour (**24-bit RGB**) it is three times that, **≈ 768 KB**.

**The two degradations to name**, because they look quite different:
**too few samples → pixelation / aliasing** (jagged edges, moiré patterns), and
**too few grey levels → false contouring** (smooth gradients break into visible bands).

**Bit depth conventions:** **1 bit = binary** (black and white only), **8 bit = 256 grey
levels**, **24 bit = true colour** (8 each for R, G and B ≈ 16.7 million colours). And the
sampling rate is governed by the **Nyquist criterion — sample at least twice the highest
spatial frequency** — exactly as in signal processing.
Sampling fixes *where* the values are taken, quantization fixes *how finely* each value is written down.

### Levels of processing
GfG groups all image work into three levels:
- **Low level** — preprocessing, enhancement, restoration, sharpening. Input is an image, output is an image.
- **Mid level** — segmentation, classification, object identification. Input is an image, output is a set of attributes.
- **High level** — making sense of the recognised objects; this is computer vision.

### Real-life picture of sampling and quantization
- Imagine a paint-by-number picture. **Sampling** = deciding how many squares the canvas is cut into. **Quantization** = deciding how many different paint colours you are allowed to use.
- Few squares = blocky picture. Few colours = banded picture. Many of both = a smooth, detailed picture that also needs a big file.

### How a sensor does it (step by step)
1. Light from the scene falls on a sensor (CCD or CMOS array). Each sensor cell collects light and makes an **analog voltage** (a continuous value).
2. The sensor array itself gives the **sampling**: one cell = one pixel position. More cells = higher spatial resolution.
3. An **analog-to-digital converter (ADC)** measures each voltage and rounds it to the nearest of 2^k levels. That is the **quantization**.
4. The numbers are stored as a matrix: M rows x N columns, each entry from 0 to L - 1.

### The image as a matrix
```
   f(x,y) =  | f(0,0)    f(0,1)    ...  f(0,N-1)   |
             | f(1,0)    f(1,1)    ...  f(1,N-1)   |
             | ...                                 |
             | f(M-1,0)  f(M-1,1)  ...  f(M-1,N-1) |
```
- M x N = number of pixels. Number of grey levels L = 2^k (k = bits per pixel).
- A pixel value of 0 = black; L - 1 (255 for 8-bit) = white.
- Colour image = three such matrices (R, G, B).
- Origin (0,0) is the **top-left** corner. x runs down the rows, y runs across the columns in most books (check the book's convention) *(not from GfG)*.

### Worked example 1 — storage of an image
**Question.** How many bits are needed to store a 1024 x 1024 image with 256 grey levels?
- 256 levels = 2^8, so k = 8 bits per pixel.
- Bits = M x N x k = 1024 x 1024 x 8 = 8,388,608 bits.
- Bytes = 8,388,608 / 8 = 1,048,576 bytes = **1 MB**.

### Worked example 2 — GfG's black-and-white example
GfG says a 1000 x 1000 black-and-white image needs **8 million bits** — that means 8 bits (256 grey levels) per pixel: 1000 x 1000 x 8 = 8,000,000 bits = 1,000,000 bytes. (A strict 1-bit black-and-white image would need only 1,000,000 bits.) A 3-second video at 30 fps is 90 frames, and 90 x 8,000,000 = **720,000,000 bits** — the same figure GfG gives.

### Worked example 3 — true colour
A 1920 x 1080 true-colour (24 bit) image: 1920 x 1080 = 2,073,600 pixels; x 24 bits = 49,766,400 bits; / 8 = 6,220,800 bytes = about **5.93 MiB** (6.2 MB with 1 MB = 1,000,000 bytes).

### Worked example 4 — find the number of grey levels
- 4 bits per pixel -> 2^4 = 16 levels.
- Image with 64 levels -> k = log2(64) = 6 bits.
- If an 8-bit image is re-quantized to 4 bits, each new level covers 256 / 16 = 16 old levels. The old value 200 maps to level 200 / 16 = 12 (integer part), so the new pixel value is 12 out of 15.

### Worked example 5 — effect of reducing bits
| Bits per pixel | Levels | Size of a 512 x 512 image |
|---|---|---|
| 8 | 256 | 262,144 bytes (256 KB) |
| 4 | 16 | 131,072 bytes (128 KB) |
| 2 | 4 | 65,536 bytes (64 KB) |
| 1 | 2 | 32,768 bytes (32 KB) |

At 1-2 bits a smooth portrait loses its soft shading and looks like a poster — **false contours** appear.

### Spatial resolution vs intensity resolution
| Point | Spatial resolution | Intensity (grey-level) resolution |
|---|---|---|
| Meaning | Smallest visible detail; pixel count | Smallest visible change in grey level; bits per pixel |
| Controlled by | Sampling | Quantization |
| Too low gives | Checkerboard / blocky effect, loss of detail | False contouring (bands) |
| Unit | Pixels, dpi/ppi | Bits (levels) |
| Typical value | 1920 x 1080 | 8 bits = 256 levels |

### Sampling rate (Nyquist idea, not from GfG)
- To keep all the detail, you must sample at **at least twice** the highest frequency present (Nyquist theorem).
- Sampling below this gives **aliasing**: fine patterns turn into wrong, wavy patterns (moire effect), e.g. a striped shirt on TV.
- Cameras place an anti-aliasing filter before the sensor to avoid this.

### Pixel relationships (basics every course asks)
For a pixel p at (x, y):
- **4-neighbours N4(p)**: (x+1,y), (x-1,y), (x,y+1), (x,y-1) — up, down, left, right.
- **Diagonal neighbours ND(p)**: (x+1,y+1), (x+1,y-1), (x-1,y+1), (x-1,y-1).
- **8-neighbours N8(p)** = N4 + ND = 8 pixels around p.
- **Adjacency:** two pixels are 4-adjacent if one is in the other's N4, and 8-adjacent if one is in the other's N8. (Both must have values in the set V, for example V = {1} in a binary image.)
- **Connectivity / connected component:** a group of pixels linked by a path of adjacent pixels.
- **Distance measures** between p(x1,y1) and q(x2,y2):
  - Euclidean: sqrt((x1-x2)^2 + (y1-y2)^2)
  - City-block (D4): |x1-x2| + |y1-y2|
  - Chessboard (D8): max(|x1-x2|, |y1-y2|)
- Example: p(0,0), q(3,4): Euclidean = 5, D4 = 7, D8 = 4.

### Types of images (by bit depth)
| Type | Bits per pixel | Pixel values |
|---|---|---|
| Binary | 1 | 0 or 1 |
| Grayscale | 8 | 0-255 |
| Indexed colour | 8 | Index into a palette of 256 colours |
| True colour (RGB) | 24 | R, G, B each 0-255 |
| RGBA | 32 | 24-bit colour + 8-bit transparency |
| Medical (DICOM etc.) | 12-16 | Thousands of grey levels *(not from GfG)* |

### Up-sampling and down-sampling in a bit more detail
- **Down-sampling** keeps every 2nd (or n-th) pixel; a 1000 x 1000 image becomes 500 x 500 with 4 times fewer pixels. Fine detail is lost forever. Good practice: smooth first to avoid aliasing.
- **Up-sampling** inserts new pixels and estimates their value by **interpolation** (nearest neighbour, bilinear, bicubic — see the resizing topic). It never adds true detail.

### Common exam traps & quick MCQ facts
- Image = 2-D function f(x, y); digital image = x, y and f all finite and **discrete**.
- Sampling digitizes the **coordinates**; quantization digitizes the **amplitude**.
- Sampling is done **before** quantization.
- Sampling decides spatial resolution; quantization decides number of grey levels.
- Grey levels L = 2^k; bits to store = M x N x k.
- 8-bit = 256 levels; 24-bit = 16.7 million colours.
- Pixel = picture element = smallest addressable element.
- Too few grey levels -> false contouring; too few pixels -> pixelation / checkerboard effect.
- A grayscale image has one channel; an RGB image has three.
- Low-level processing: image in, image out; mid-level: image in, attributes out; high-level: understanding (computer vision).
- Nyquist: sample at twice the maximum frequency or get aliasing (not from GfG).
- 4-neighbours = 4 pixels; 8-neighbours = 8 pixels.

### Likely exam questions and how to answer them
- **"What is a pixel? What is a digital image?"** Pixel = smallest addressable element; digital image = 2-D function f(x,y) with finite discrete x, y, f; stored as a matrix.
- **"Differentiate sampling and quantization."** Use the 6-row table above plus the stair-steps and tent-poles pictures.
- **"Calculate the size of an image ..."** size = width x height x bits per pixel / 8 (bytes). Show units conversion (1 KB = 1024 bytes).
- **"What happens if we reduce the number of grey levels?"** False contours; file gets smaller.
- **"Define spatial and intensity resolution."** Use the comparison table.

*Source (GfG): fundamental-steps-in-digital-image-processing, difference-between-image-sampling-and-quantization, what-is-image-compression, spatial-resolution-down-sampling-and-up-sampling-in-image-processing (search summary), what-do-you-mean-by-digital-image — https://www.geeksforgeeks.org/computer-graphics/difference-between-image-sampling-and-quantization/ , https://www.geeksforgeeks.org/fundamental-steps-in-digital-image-processing/ , https://www.geeksforgeeks.org/computer-vision/what-do-you-mean-by-digital-image/ (neighbourhood/adjacency, distance measures and Nyquist are standard textbook facts, not from GfG)*

## Fundamental Steps in Digital Image Processing (0, 0)

**Why it may come:** "Write the fundamental steps of digital image processing" is one of the most common first questions in any DIP paper, and it is an easy full-marks answer if the ten steps are remembered in order.

### The ten steps, in order
**1. Image Acquisition**
Capturing the image with sensor strips, sensor arrays and an electromagnetic light source. "The light source falls on an object and it gets reflected or transmitted which gets captured by the sensing material." The output is analog, so it is digitised by **sampling** (discretising the coordinates) and **quantization** (discretising the amplitude).

**2. Image Enhancement**
Changing the image for a particular purpose — mainly with filters. "Low pass filter smoothens the images by averaging the pixel of neighbouring value thus minimising the random noise." High-pass filters sharpen the image through spatial differentiation. Enhancement is **subjective** — whatever looks better to the viewer.

**3. Image Restoration**
Recovering a degraded image by estimating the degradation model. "Restoration is applied to a degraded image trying to recover back the original model." Tools: **inverse filter, Wiener filter, constrained least squares filter**. Restoration is **objective** — it is driven by a mathematical model.

**4. Colour Image Processing**
"Colour image processing is motivated by the fact that using colour it is easier to classify and the human eye can easily see thousands of colours than shades of black and white." Uses the colour models: **RGB** for computer displays, **CMY** for printers, **HSI** for human perception.

**5. Wavelets**
Linear transforms that represent an image at **several degrees of resolution** at once. They do the same job as the Fourier and cosine transforms, but organise the information differently — coarse structure and fine detail are separated.

**6. Compression**
Reducing storage and transmission bandwidth by removing redundancy. "Compression may be lossy or lossless. If after compression we get the exact same image, then it is lossless compression else it is lossy compression." Lossless: **Huffman, LZW**. Lossy: **JPEG**.

**7. Morphological Image Processing**
Understanding the structure of the image through its components — boundaries, holes, connected components, convex hulls and skeletons.

**8. Segmentation**
Extracting information using **similarity** and **discontinuity** of pixels. "Detection of isolation points, line detection, edge detection are some of the tasks associated with segmentation." This is usually the hardest step, and mistakes here spoil everything after it.

**9. Feature Extraction**
Isolating distinctive characteristics after segmentation. "Example of feature extraction is corner detection. These features should be independent and insensitive to variation of parameters such as scaling, rotation, translation, illumination."

**10. Image Pattern Classification**
Putting a label on the object from its features. "Classical methods for image pattern classification are minimum-distance, correlation and Bayes classifier. Modern methods for the same purpose use neural networks and deep learning models such as deep convolutional neural networks."

| # | Step | What it does |
|---|---|---|
| 1 | **Image acquisition** | capture and digitise — camera, scanner, sensor |
| 2 | **Image enhancement** | make it **look better for a human** — **subjective** |
| 3 | **Image restoration** | **undo a known degradation** using a model — **objective** |
| 4 | **Colour image processing** | work in RGB, HSV, CMYK |
| 5 | **Wavelets and multiresolution** | represent the image at several scales; basis of **JPEG 2000** |
| 6 | **Compression** | reduce storage and transmission size |
| 7 | **Morphological processing** | extract **shape** — erosion, dilation, opening, closing |
| 8 | **Segmentation** | **divide the image into objects/regions** — usually the hardest step |
| 9 | **Representation and description** | turn regions into **features** (boundary, area, texture) |
| 10 | **Object recognition** | **assign a label** to an object |

Running alongside all of them is the **knowledge base**, which guides and constrains each
stage.

**The distinction examiners want is enhancement versus restoration.** **Enhancement is
subjective** — you brighten or sharpen an image simply because it looks better, with no
model of what went wrong. **Restoration is objective** — you model the degradation (motion
blur, defocus, known noise) and **mathematically invert it**, so the result can be judged
against the true original.

**Note where the output stops being an image:** steps 1-8 take an image and give an image;
from **description** onward the output is **attributes and labels**, which is the boundary
between **image processing** and **computer vision / pattern recognition**.
The first seven steps take an image in and give an image out; the last three turn an image into information.

### Enhancement vs restoration — the usual trick question
| Point | Enhancement | Restoration |
|---|---|---|
| Goal | Make the image look better for a purpose | Recover the original image |
| Basis | Subjective, no model needed | Objective, needs a degradation model |
| Example | Histogram equalization, sharpening | Inverse filter, Wiener filter, deblurring |

### Applications GfG lists
Medical imaging (X-ray, MRI, ultrasound); satellite and infrared astronomy imaging; biometric forensics (fingerprints, retina scans); manufacturing defect detection; microprocessor circuit board inspection; licence plate recognition for surveillance; social media beautification filters; deep-learning image classification.

### Big picture — what DIP is
- **Digital image processing (DIP)** = using a computer to change or analyse a digital image: image in, image out (or numbers/labels out).
- An image is a 2-D function f(x, y); a digital image has finite, discrete x, y and f.
- Real-life example: a CCTV camera reads a car's number plate. The camera **acquires** the frame, the system **enhances** it, **segments** the plate, **extracts** the characters and **classifies** each letter. Every stage is one of the ten steps.

### Three levels of processing (GfG)
| Level | Input -> Output | Examples |
|---|---|---|
| Low | Image -> Image | Pre-processing, enhancement, restoration, sharpening, noise removal |
| Mid | Image -> Attributes | Segmentation, classification, object identification, edges, contours |
| High | Attributes -> Understanding | Interpreting recognised objects = computer vision |

Steps 1-7 are mostly low-level, 8-9 mid-level, 10 and beyond high-level.

### Step 1 in more detail — image acquisition
- Sensors: **single sensor**, **sensor strip** (line scanner, flatbed scanner, satellite), **sensor array** (CCD/CMOS in cameras).
- Energy source: visible light, X-ray, gamma ray, ultraviolet, infrared, radio waves (MRI), ultrasound. The scene reflects, absorbs or transmits the energy; the sensor turns it into an electrical signal.
- Then **sampling** (grid of pixels) and **quantization** (grey levels) make it digital.
- Pre-processing at this stage: scaling, colour conversion, noise reduction.

### Step 2 in more detail — enhancement filters (GfG)
| Filter | Does what | Used for |
|---|---|---|
| Low-pass | Averages neighbouring pixels; smooths, blurs | Reducing random noise |
| High-pass | Spatial differentiation; sharpens | Edge and detail emphasis |
| Median | Replaces pixel with the median of its neighbourhood | Removing salt-and-pepper noise |
| Butterworth, Gaussian | Frequency-domain filters | Smooth transitions, no ringing (Gaussian) |

- Can work in the **spatial domain** (directly on pixels) or in the **frequency domain** (DFT -> multiply by filter -> inverse DFT).
- Enhancement is *subjective*: what looks better to the viewer.

### Step 3 in more detail — restoration
- Image degradation happens through blur (camera shake, defocus), noise and atmosphere. Model: g(x,y) = h(x,y) * f(x,y) + n(x,y) (blurred original plus noise; the formula itself is standard textbook, not on the GfG page).
- Ways to estimate the degradation (GfG): **observation** (study the damaged image when the setup is unknown), **experimentation** (use the same equipment and find its point spread function), **mathematical modelling** (include the environment, for example atmospheric turbulence).
- Restoration filters: **inverse filter** (simplest, fails badly with noise), **Wiener filter** (minimises mean square error, handles noise), **constrained least squares filter** (best when constraints are known).
- Restoration is *objective*.

### Step 4 in more detail — colour image processing
- Why colour: it makes classification easier, and the eye can tell thousands of colours but only a few dozen grey shades.
- **Pseudo-colour** (reduced colour): assign colours to grey levels to make small differences visible (e.g. heat maps of X-rays). **Full-colour**: real RGB images from modern cameras.
- Models: RGB (monitors), CMY (printers), HSI (human perception: hue, saturation, intensity).

### Step 5 in more detail — wavelets
- Wavelets represent an image at several resolutions at once (a pyramid: coarse overview + layers of detail).
- Related transforms (all linear and equivalent, just showing information differently): Fourier, cosine, sine, Hartley, Slant, Haar, Walsh-Hadamard.
- Use: compression (JPEG 2000), noise removal, multi-resolution analysis.

### Step 6 in more detail — compression
- Goal: reduce storage and transmission bandwidth by removing redundancy and irrelevant data.
- Encoder stages (GfG): **mapper** (reversible or not, e.g. run-length coding), **quantizer** (irreversible, lowers accuracy), **symbol encoder** (reversible, short codes for frequent values).
- Decoder: symbol decoder -> inverse mapper.
- **Lossless**: exact image comes back (Huffman, LZW, run-length). **Lossy**: some loss accepted (JPEG); gives much higher compression.

### Step 7 — morphology (reminder)
Boundary extraction, hole filling, connected components, convex hull, thinning, thickening, skeletons — all built from erosion and dilation.

### Step 8 in more detail — segmentation
- Splits the image into regions based on **similarity** (pixels in a region look alike) and **discontinuity** (sudden change = edge).
- Methods listed by GfG: thresholding, clustering, superpixels, graph cuts, region growing, region splitting and merging, morphological watersheds.
- Detection tasks: isolated points, lines, edges.

### Step 9 in more detail — feature extraction
- Turns each region into a small set of numbers: size, shape, texture, colour, corners.
- Good features are **independent of scale, rotation, translation and illumination**.
- Descriptors: boundary descriptors (shape numbers, chain codes, Fourier descriptors) and statistical moments.

### Step 10 in more detail — pattern classification
- Gives a label (cat, digit 7, tumour) from the feature set.
- Classical: minimum-distance, correlation, Bayes classifier. Modern: neural networks and CNNs.

### Worked example — number-plate reader pipeline
| Stage | What is done to the picture |
|---|---|
| Acquisition | CCTV frame captured, digitised |
| Enhancement | Contrast stretched, noise reduced with median filter |
| Restoration | Motion blur of the moving car reduced (Wiener filter) |
| Colour | Converted to grayscale to save work |
| Compression | Frame stored as JPEG |
| Morphology | Opening/closing cleans the binary plate |
| Segmentation | Plate and each character separated |
| Features | Shape/pixel features of each character |
| Classification | OCR labels each character |

### Applications (GfG list, short form)
Medical diagnosis (gamma-ray, X-ray, ultrasound, MRI); satellite imaging and infrared astronomy; forensics (fingerprint, retina); manufacturing quality control; circuit-board / microprocessor inspection; traffic enforcement (licence plates); social-media beautification filters; deep-learning classification. Common languages: Python, C/C++ with OpenCV, MATLAB, Java.

### Steps that are NOT always used
- The order is a *guide*. Not every application needs all ten (a simple photo editor uses only enhancement and compression).
- The output of the first seven steps is an image; the last three give information.

### Common exam traps & quick MCQ facts
- There are **10** fundamental steps in the GfG list (some books give 8-9).
- First step = image acquisition; last = (image pattern) classification / recognition.
- Enhancement = subjective; restoration = objective.
- Restoration filters: inverse, Wiener, constrained least squares.
- Median filter kills salt-and-pepper noise.
- Wavelets = multi-resolution representation.
- Lossless: Huffman, LZW; lossy: JPEG.
- Segmentation uses similarity and discontinuity.
- Feature extraction example: corner detection.
- RGB = monitors; CMY = printers; HSI = human perception.
- Compression's quantizer stage is irreversible.
- Low-level processing: image in, image out.

### Likely exam questions and how to answer them
- **"Write the fundamental steps of DIP."** List all ten in order with one line each (use the flow chart), then the output of each. If marks are high add the number-plate example.
- **"Differentiate enhancement and restoration."** Use the 3-row table (goal, basis, example).
- **"What is image acquisition / compression / segmentation?"** Take the matching section above: definition, methods, one example.
- **"Draw the block diagram of a DIP system."** Problem domain -> acquisition -> pre-processing (enhancement, restoration) -> segmentation -> representation/description (features) -> recognition -> knowledge base in the centre (diagram form, standard textbook; not on the GfG page).

*Source (GfG): fundamental-steps-in-digital-image-processing, image-processing-techniques-types-applications — https://www.geeksforgeeks.org/fundamental-steps-in-digital-image-processing/ (the g = h*f + n degradation model, sensor/energy-source details and block-diagram answer are standard textbook facts, not from GfG)*

## Histogram Processing & Histogram Equalization (0, 0)

**Why it may come:** histogram equalization is the one image-processing numerical that appears again and again, and it can be asked either as theory or as a small calculation. It also links directly to contrast enhancement, which the paper already touches through filtering.

### The histogram of an image
A histogram shows **how many pixels** the image has at each grey level. For an image with levels `0` to `L-1`:

```
   h(r_k) = n_k          n_k = number of pixels with intensity r_k
```

Normalised (as a probability), for an N × N image:

```
   p(r_k) = n_k / N^2        and       sum of all p(r_k) = 1
```

Reading a histogram:
- Bunched to the **left** → dark image.
- Bunched to the **right** → bright image.
- Bunched in a **narrow band** → low contrast.
- Spread across the **whole range** → good contrast.

### Histogram equalization
"Histogram equalisation is a contrast enhancement technique that improves image quality by redistributing pixel intensity values across the full available range."

It is a **spatial domain** method. The idea is to stretch the crowded grey levels apart and squeeze the empty ones together, using the **cumulative distribution function (CDF)** as the mapping.

**Transformation function**
```
   Continuous form:  s = (L-1) * integral from 0 to r of p_r(x) dx

   Discrete form:    s_k = (L-1) * sum(j = 0 to k) p(r_j)
```

### Algorithm
```
   1. Compute the histogram of the input image (count each grey level)
   2. Normalise it to get the probability p(r_k) = n_k / total pixels
   3. Compute the cumulative distribution function (running total of p)
   4. Map each level:  s_k = round( (L-1) * CDF(r_k) )
   5. Replace every pixel by its mapped value -> output image
```

### Small worked example *(worked table not from GfG — built from GfG's own formula)*
A 3-bit image (`L = 8`) with 64 pixels:

| r_k | n_k | p(r_k) | CDF | s_k = round(7 × CDF) |
|---|---|---|---|---|
| 0 | 8 | 0.125 | 0.125 | 1 |
| 1 | 10 | 0.156 | 0.281 | 2 |
| 2 | 20 | 0.313 | 0.594 | 4 |
| 3 | 16 | 0.250 | 0.844 | 6 |
| 4 | 6 | 0.094 | 0.938 | 7 |
| 5 | 4 | 0.063 | 1.000 | 7 |
| 6 | 0 | 0 | 1.000 | 7 |
| 7 | 0 | 0 | 1.000 | 7 |

The input used only levels 0–5; the output now reaches level 7, so the contrast is stretched.

**A histogram h(rₖ) counts how many pixels have each intensity** — it says nothing about
*where* they are, which is why **two completely different images can share a histogram**.
Its shape still tells you a great deal: bunched to the **left = dark**, to the **right =
bright**, **narrow = low contrast**, **spread across the full range = good contrast**.

**Histogram equalization** redistributes intensities so they span the whole range, using
the **cumulative distribution function**:

| Step | Formula |
|---|---|
| 1. Count | **h(rₖ) = nₖ** |
| 2. Normalise | **p(rₖ) = nₖ / n** — the probability of each level |
| 3. Cumulate | **CDF(rₖ) = Σ p(rⱼ)** for j = 0…k |
| 4. Map | **sₖ = (L−1) × CDF(rₖ)**, rounded |

**The effect is automatic contrast enhancement**, which is why it is the standard first
move on a washed-out or underexposed image, and is widely used on **X-rays, satellite and
thermal images**.

**Its limitations are examinable too:** it is **global**, so it can **over-enhance and
amplify noise** in flat regions, and it may wash out a locally good area while fixing a bad
one. **AHE** applies it tile by tile, and **CLAHE** adds a contrast limit to stop noise
being amplified — the version actually used in practice.

**Histogram matching (specification)** is the generalisation: instead of a flat result, map
the image to a **chosen target histogram**, which is how images from different sensors are
made to look consistent.
The CDF is the transformation function — that single fact is the whole method.

### Advantages
- Spreads the intensity distribution across the full available range.
- Reveals hidden detail in low-contrast regions.
- Improves overall contrast automatically, with no parameter to tune.

### Limitations
- Does not suit every image type.
- Can give unnatural-looking results.
- Strongly dependent on image content — it may over-amplify noise in flat areas.

### Related variants
- **Adaptive histogram equalization (AHE / CLAHE)** — equalises small tiles instead of the whole image, so local contrast improves without blowing up noise.
- **Colour images** — `cv2.equalizeHist()` only works on grayscale. For a colour image, convert to a space that separates intensity (such as **YCrCb**) and equalise only the intensity channel; equalising R, G and B separately shifts the colours.

### Why do we need it? (real-life idea)
A photo taken in a dim room has all its pixels in a narrow dark band, so details look hidden. Histogram equalization is like pulling the crowded pixel values apart so the picture uses the **whole range from black to white**. Nothing new is added; the existing information becomes easier to see.

### Quick summary of the histogram shapes
| Histogram looks like | Image looks like | Fix |
|---|---|---|
| All bars on the left | Dark | Brighten / equalise |
| All bars on the right | Bright, washed out | Darken / equalise |
| One narrow hump in the middle | Low contrast, grey, foggy | Equalise / stretch |
| Spread over the full range | Good contrast | Nothing needed |
| Two humps | Object + background (bimodal); easy to threshold | Thresholding |

### Related intensity transformations (same GfG page)
Before equalization the GfG article introduces point transformations `s = T(r)` where r = input intensity, s = output intensity, and `0 <= r <= L - 1`, `L = 2^m`:

| Transformation | Formula | Effect |
|---|---|---|
| Image negative | s = L - 1 - r | Reverses grey scale: dark becomes light |
| Log transform | s = c log(1 + r) | Expands dark values, compresses bright values |
| Power-law (gamma) | s = c r^gamma | gamma < 1 brightens; gamma > 1 darkens |

Example: 8-bit pixel r = 200: negative gives 255 - 200 = **55**. (See also the gray-level transformation topic below.)

### Conditions on the transformation function T(r) (GfG derivation)
1. T(r) must be **strictly increasing** — so dark pixels stay darker than bright pixels (order is kept).
2. T(r) must stay between 0 and L - 1, so the output is a valid grey level.
3. The CDF satisfies both, and spreads the output towards a **uniform histogram**.

### Worked example 1 — a 4 x 4 image, 3 bits (L = 8)
Pixel values (16 pixels): counts n_k are level 1:1, level 2:3, level 3:5, level 4:4, level 5:2, level 6:1.

| r_k | n_k | p = n_k/16 | Cumulative n | CDF | s = round(7 x CDF) |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0.0625 | 1 | 0.0625 | round(0.44) = **0** |
| 2 | 3 | 0.1875 | 4 | 0.25 | round(1.75) = **2** |
| 3 | 5 | 0.3125 | 9 | 0.5625 | round(3.94) = **4** |
| 4 | 4 | 0.25 | 13 | 0.8125 | round(5.69) = **6** |
| 5 | 2 | 0.125 | 15 | 0.9375 | round(6.56) = **7** |
| 6 | 1 | 0.0625 | 16 | 1.0 | **7** |
| 7 | 0 | 0 | 16 | 1.0 | 7 |

New histogram: level 0 has 1 pixel, level 2 has 3, level 4 has 5, level 6 has 4, level 7 has 3 (levels 5 and 6 both map to 7, so 2 + 1 = 3). Total = 16. The image now stretches from 0 to 7 instead of 1 to 6 — higher contrast. Note the new histogram is **not perfectly flat** — equalization of a discrete image is only approximate.

### Worked example 2 — the 64-pixel table (above)
The table in the previous section is the same method with N^2 = 64: the highest used level 5 reaches CDF = 1, so everything from level 4 up lands on 7.

### Worked example 3 — one pixel by hand (8-bit)
An 8-bit image has 10,000 pixels. Grey level 100 and all darker levels together hold 3,000 pixels. Then CDF(100) = 3,000 / 10,000 = 0.3 and s = round(255 x 0.3) = round(76.5) = **77** (or 76 depending on rounding rule). Every pixel with value 100 becomes about 77.

### Worked example 4 — contrast stretching (a simpler cousin, not from GfG)
Input range r_min = 50, r_max = 150; want 0-255:
`s = (r - r_min) / (r_max - r_min) x 255`
- r = 50 -> 0; r = 100 -> (50/100) x 255 = 127.5 ~ 128; r = 150 -> 255.
Stretching is a straight linear map; equalization is a non-linear map shaped by the CDF.

### Equalization vs stretching vs specification (matching)
| Method | Idea | Output histogram |
|---|---|---|
| Contrast stretching | Linear rescale of the used range | Same shape, wider |
| Histogram equalization | Map with the CDF | Approximately flat/uniform |
| Histogram specification (matching) | Map so that the histogram matches a chosen shape | A target histogram you pick *(not from GfG)* |

### Code
**MATLAB (GfG)**
```matlab
I = imread("GFG.jfif");   % read image
imhist(I)                  % show the original histogram
J = histeq(I);             % equalize (built-in)
imshow(J)                  % show result
imhist(J)                  % histogram is now spread out
```
**Python / OpenCV (not from GfG page; standard)**
```python
import cv2
img = cv2.imread("dark.jpg", 0)       # grayscale only
eq  = cv2.equalizeHist(img)           # global equalization
clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
loc = clahe.apply(img)                # adaptive (local) version
```

### Pros and cons in one table
| Pros | Cons |
|---|---|
| Automatic, no parameters | May over-brighten, unnatural look |
| Reveals hidden detail in low-contrast areas | Amplifies noise in flat regions |
| Uses full dynamic range | Result depends on image content |
| Simple, fast (one pass + CDF) | Cannot be undone exactly (levels merge) |
| Good for X-ray, satellite, night photos | Not ideal for images that already have good contrast |

### Applications
Medical imaging (X-rays, CT), satellite and aerial imaging, night / low-light photography, pre-processing step before thresholding or recognition, face recognition under uneven lighting.

### Common exam traps & quick MCQ facts
- Histogram h(r_k) = n_k; normalised p(r_k) = n_k / N^2; sum of p = 1.
- Equalization uses the **CDF** as the mapping function: s_k = (L-1) x sum of p(r_j).
- Output levels are rounded to integers.
- Equalization is a **point operation** in the **spatial domain**.
- Dark image -> histogram on the left; bright -> right; low contrast -> narrow.
- After equalization the histogram is *approximately* uniform, never perfectly flat.
- T(r) must be strictly increasing and stay in [0, L-1].
- Colour images: equalise only the intensity channel, never R, G, B separately.
- Equalization is **not reversible** exactly because some levels merge.
- CLAHE = contrast-limited adaptive histogram equalization, works on small tiles.
- Negative: s = L - 1 - r. Log: s = c log(1 + r). Gamma: s = c r^gamma.

### Likely exam questions and how to answer them
- **"What is a histogram? What does it tell us?"** Definition h(r_k) = n_k; read the four shapes (dark, bright, low contrast, high contrast).
- **"Explain histogram equalization with an example."** Definition, formula, 5-step algorithm, then worked example 1 as a table. Finish with pros and cons.
- **"Equalize this histogram" (numerical).** Always draw the 6-column table: r_k, n_k, p, CDF, (L-1) x CDF, rounded s. Then give the new histogram by adding counts of levels that map to the same value.
- **"Why is the result not perfectly flat?"** Discrete levels, rounding, merging of levels.
- **"Difference between enhancement in spatial and frequency domain."** Equalization is spatial (works on pixel values); Butterworth/Gaussian filters are frequency-domain.

*Source (GfG): histogram-equalization-in-digital-image-processing, histogram-of-an-image, gray-level-transformation, histograms-equalization-opencv (search summary) — https://www.geeksforgeeks.org/computer-graphics/histogram-equalization-in-digital-image-processing/ (contrast stretching, histogram specification and the OpenCV snippet are standard textbook/library facts, not from GfG page)*

## Spatial Filtering — Smoothing & Sharpening (0, 0)

**Why it may come:** the paper already asks about frequency-domain filtering. Its spatial twin — mean filter, median filter, and which one kills salt-and-pepper noise — is the easier and more frequently asked version of the same idea.

### What spatial filtering is
Spatial filtering changes a pixel using the values of the pixels **around** it. It "operates on local pixel neighborhoods" and "uses a kernel or filter mask".

The kernel is a small matrix, usually 3 × 3 or 5 × 5. Frequency-domain filtering multiplies in the frequency plane; spatial filtering **convolves** in the picture itself. They achieve the same effects.

### How it works, step by step
```
   1. Select a neighbourhood around a pixel (3x3 or 5x5)
   2. Place the kernel on it
   3. Compute the new value of the centre pixel from the kernel operation
   4. Move the kernel one pixel and repeat over the whole image
```

### Averaging (mean) filter
- A **linear** filter. It "replaces the center pixel with the average of neighboring pixels".
- 3 × 3 mask:

```
        1/9  x  [1 1 1]
                [1 1 1]
                [1 1 1]
```
- **Effect:** smoother image, less random noise — but edges get blurred too, because an edge is a sudden change and averaging smooths sudden changes.
- OpenCV: `cv2.blur()`.

### Median filter
- A **non-linear** filter. It "replaces the center pixel with the median value of neighboring pixels" — sort the 9 values, take the middle one.
- **Effective against salt-and-pepper noise**, where random pixels become pure white or pure black. An extreme value sorts to the end of the list and never becomes the median, so it is simply thrown away.
- Edges survive much better than with averaging, because the median is an actual pixel value from the neighbourhood, not a new blended value.
- OpenCV: `cv2.medianBlur()`.

```
   Neighbourhood:  12  15  200      sorted: 10 11 12 13 14 15 16 18 200
                   13  255 14               median = 14
                   10  11  18       mean would be 61 - pulled up by the noise
```

### Comparison
| Aspect | Averaging (mean) | Median |
|---|---|---|
| Filter type | Linear | Non-linear |
| Speed | Faster, simpler | Slower, more computation |
| Edge preservation | Poor — blurs edges | Superior — keeps edges |
| Best against | Gaussian / random noise | Salt-and-pepper (impulse) noise |

### Sharpening masks
Smoothing uses averaging; **sharpening uses differences**. The Laplacian mask is the standard one:

```
        [ 0 -1  0]            [-1 -1 -1]
        [-1  4 -1]     or     [-1  8 -1]
        [ 0 -1  0]            [-1 -1 -1]
```
Adding the Laplacian output back to the original image gives a sharpened picture. Other spatial sharpening options are **Gaussian blur** for denoising and **bilateral filtering**, which reduces noise while preserving edges.

**Spatial filtering slides a small kernel (mask) over the image, computing each output
pixel from its neighbourhood** — the operation being **convolution**.

| Filter | Kernel | Effect | Good against |
|---|---|---|---|
| **Averaging (mean/box)** | all **1/9** in a 3×3 | **smoothing** | general noise — but it **blurs edges** |
| **Weighted / Gaussian** | centre-weighted | smoother, more natural blur | Gaussian noise |
| **Median** | **non-linear** — take the **median** of the 9 values | smoothing | **salt-and-pepper (impulse) noise** — and it **preserves edges** |
| **Laplacian** | second derivative, centre **−4** or **8** | **sharpening** | — |
| **Unsharp masking / high-boost** | original + k × (original − blurred) | **sharpening** | — |

**The median filter is the one always asked about, and the reason is in its definition: it
is non-linear.** An averaging filter *includes* an extreme outlier in the mean, so one
white speck smears across the whole neighbourhood; the median simply **discards** it as an
extreme value and picks a middle one. That is why it removes salt-and-pepper noise almost
perfectly while keeping edges crisp.

**Smoothing vs sharpening in terms of calculus:** smoothing is an **averaging / integration**
operation and attenuates high frequencies; sharpening is a **differentiation** operation
and emphasises them — which is also why sharpening **amplifies noise**, and why you smooth
before you sharpen.

**Border handling** is the practical detail: at the image edge the kernel hangs over the
boundary, so you **pad with zeros, replicate the edge pixels, or mirror** them.
One mechanism, three results — everything depends on what the kernel computes.

### Applications, advantages, limitations
- **Uses:** medical imaging, satellite imagery, and preprocessing before segmentation or object detection in computer vision.
- **Advantages:** "simple and easy to implement" and "effective for reducing noise".
- **Limitations:** averaging blurs fine detail; median costs more processing; too much smoothing of any kind destroys sharpness and clarity.

### Spatial domain vs frequency domain (quick reminder)
| Point | Spatial domain | Frequency domain |
|---|---|---|
| Works on | The pixels directly | The Fourier transform of the image |
| Operation | Convolution with a small kernel | Point-by-point multiplication with H(u,v) |
| Easy for | Small kernels (3 x 3, 5 x 5), local operations | Large filters, designing exact cut-offs |
| Examples | Mean, median, Gaussian, Laplacian, Sobel | Ideal / Butterworth / Gaussian filters |

### Correlation vs convolution (what "sliding the mask" really means)
- **Correlation**: slide the mask, multiply each mask entry with the pixel under it, add up.
- **Convolution**: same, but the mask is first **rotated by 180 degrees**. For symmetric masks (mean, Gaussian, Laplacian) the two give the same result.
- General formula for a (2a+1) x (2b+1) mask w: `g(x,y) = sum over s, t of w(s,t) f(x+s, y+t)` *(standard textbook, not from GfG)*.
- **Border problem**: at the image edge the mask hangs outside. Solutions: pad with zeros, replicate the border pixel, mirror the image, or skip the border (output is smaller).

### Smoothing (low-pass) filters — the family
| Filter | Kernel | Good for | Weak point |
|---|---|---|---|
| Averaging / mean (box) | All 1/9 (3 x 3) | Random noise; fast | Blurs edges |
| Weighted average / Gaussian | Centre has biggest weight | Natural smoothing, less blocky blur | Still blurs edges |
| Median | No kernel weights; sorts values | Salt-and-pepper noise | Slower; may remove thin lines |
| Bilateral | Weights by distance and by colour closeness | Noise removal that keeps edges | Slow |

**Common 3 x 3 Gaussian-like kernel** (weights 1-2-1) *(not from GfG)*:
```
        1/16 x [1 2 1]
               [2 4 2]
               [1 2 1]
```
The sum of the weights is 16, so dividing by 16 keeps the average brightness unchanged. **Rule: a smoothing kernel's weights add up to 1.**

### Sharpening (high-pass) filters — the family
| Filter | Idea | Kernel sum |
|---|---|---|
| Laplacian | Second derivative; highlights rapid intensity change | 0 |
| Sobel / Prewitt | First derivative (gradient); edges | 0 |
| Unsharp masking | Original + k x (original - blurred) | n/a |
| High-boost | Unsharp masking with k > 1 | n/a |

**Rule: a sharpening (derivative) kernel's weights add up to 0**, so flat areas become 0 (black) and only edges remain. Add the result back to the original to keep the picture.

### Worked example 1 — mean and median on GfG's neighbourhood
```
   12 15 18
   14 20 22      centre pixel = 20
   16 19 24
```
- **Mean:** sum = 12+15+18+14+20+22+16+19+24 = 160; 160 / 9 = 17.78 ~ **18**. New centre = 18.
- **Median:** sorted = 12, 14, 15, 16, 18, 19, 20, 22, 24; the 5th value (middle) = **18**. New centre = 18.
Both give 18 here because there is no noise pixel.

### Worked example 2 — salt-and-pepper noise
```
   12  15 200
   13 255  14      centre = 255 (a "salt" pixel)
   10  11  18
```
- Mean = (12+15+200+13+255+14+10+11+18) / 9 = 548 / 9 = **60.9 ~ 61** — the noise still pollutes the result and the picture gets a grey smudge.
- Median: sorted 10 11 12 13 14 15 18 200 255 -> 5th = **14**. The outlier 255 is thrown away. Clean result.
This is the whole reason median is the answer to "which filter removes salt-and-pepper noise?".

### Worked example 3 — weighted (Gaussian-like) kernel on the same neighbourhood as example 1
- Row 1: 1x12 + 2x15 + 1x18 = 60
- Row 2: 2x14 + 4x20 + 2x22 = 28 + 80 + 44 = 152
- Row 3: 1x16 + 2x19 + 1x24 = 78
- Total = 290; / 16 = **18.1 ~ 18**.

### Worked example 4 — Laplacian sharpening
Use the 4-neighbour Laplacian (centre +4, four neighbours -1) on the same neighbourhood:
- Laplacian = 4 x 20 - (15 + 14 + 22 + 19) = 80 - 70 = **10**.
- Sharpened pixel = original + Laplacian = 20 + 10 = **30** (when the centre is +4 mask; if the book uses the centre -4 mask, subtract instead).
The centre is brighter than its neighbour average, so the filter boosts it — that is edge/detail emphasis.

### Worked example 5 — an edge and a mean filter (1-D)
Row: `10 10 10 100 100 100`. A 3-point mean filter:
- Position 3 (value 10): (10 + 10 + 100)/3 = 40
- Position 4 (value 100): (10 + 100 + 100)/3 = 70
New row: `10 10 40 70 100 100` — the sharp step 10 -> 100 became a **ramp**. That is edge blurring in numbers. A 3-point median would give `10 10 10 100 100 100` — the edge is kept perfectly.

### Effect of kernel size
- 3 x 3: mild smoothing. 5 x 5, 7 x 7: stronger smoothing, more blur, slower. (GfG warns that large kernels may remove important information along with noise.)
- Number of multiplications per pixel = kernel size squared (3 x 3 = 9; 5 x 5 = 25).

### OpenCV functions (GfG)
```python
import cv2
blur   = cv2.blur(image, (5, 5))          # averaging (box) filter
med    = cv2.medianBlur(image, 5)         # median filter, kernel 5x5 (must be odd)
gauss  = cv2.GaussianBlur(image, (5, 5), 0)  # Gaussian blur (not from this GfG page)
bil    = cv2.bilateralFilter(image, 9, 75, 75) # edge-preserving (not from this GfG page)
```
Kernel sizes are normally **odd** (3, 5, 7) so there is one centre pixel.

### Laplacian of Gaussian (LoG) in a line
Smooth first with a Gaussian (kills noise), then apply the Laplacian (finds edges). A GfG MATLAB page covers it; zero crossings of the result mark edges.

### Common exam traps & quick MCQ facts
- Spatial filter = kernel/mask moved over the image; output pixel depends on neighbours.
- Mean filter: **linear**; median: **non-linear**.
- Median filter is best for **salt-and-pepper (impulse) noise**; mean filter for random/Gaussian noise.
- Median preserves edges; mean blurs them.
- Smoothing kernel sums to 1; sharpening (derivative) kernel sums to 0.
- Averaging 3 x 3 mask = 1/9 for every entry.
- Laplacian = second-derivative operator, sharpening; its centre weight is +4 or +8 (or -4 / -8 in the opposite sign convention).
- Median filter needs sorting: slower than mean.
- Larger kernel = more blur.
- cv2.blur = mean filter; cv2.medianBlur = median filter.
- Gaussian filters are low-pass; Laplacian filters are high-pass.
- Median of an odd number of values is the middle value (9 values -> 5th).

### Likely exam questions and how to answer them
- **"Differentiate mean and median filter."** Use the 4-row comparison table (type, speed, edge preservation, best against), add worked example 2.
- **"Which filter removes salt-and-pepper noise and why?"** Median; the extreme value sorts to the end and is never picked.
- **"Apply a 3 x 3 mean/median filter on this matrix."** Place the mask, add and divide by 9 (mean) or sort and take the 5th (median); mention the border treatment you used.
- **"What is a spatial filter? Explain smoothing and sharpening."** Definition, 4 steps, smoothing family, sharpening family, with kernels.
- **"Write the Laplacian mask and its use."** Show both masks (4-neighbour and 8-neighbour) and say: sum 0, sharpening, add back to original.

*Source (GfG): spatial-filters-averaging-filter-and-median-filter-in-image-processing, image-processing-algorithms-in-computer-vision, image-restoration-using-spatial-filtering (search summary), laplacian-of-gaussian-filter-in-matlab (search summary) — https://www.geeksforgeeks.org/spatial-filters-averaging-filter-and-median-filter-in-image-processing/ (correlation vs convolution, Gaussian/unsharp kernels, kernel-sum rules and the Laplacian worked example are standard textbook facts, not from GfG)*

## Image Compression & JPEG (0, 0)

**Why it may come:** compression is one of the ten fundamental steps of DIP, JPEG vs PNG is an everyday question, and "lossy vs lossless with examples" is a guaranteed-marks short answer.

### Why compression is needed
"Image compression is used to make image file size smaller so that they take up less space on computer and can be shared faster over the internet."

GfG's numbers make the case:
- A **1000 × 1000 black-and-white image** = **8 million bits**.
- A **3-second video at 30 fps** = **720 million bits**.

Without compression, storage and bandwidth simply do not work.

### Lossy vs lossless
"If after compression we get the exact same image, then it is lossless compression else it is lossy compression."

| Point | Lossless | Lossy |
|---|---|---|
| Original recovered | Exactly, bit for bit | No — some data is permanently gone |
| Compression ratio | Modest | High |
| Methods | Huffman coding, LZW, RLE | JPEG (DCT + quantization) |
| Formats | PNG, GIF, TIFF, BMP | JPEG, WebP (lossy mode) |
| Use when | Medical images, text, logos, archives, editing masters | Photographs on the web, streaming |

### The three-step compression process
**Step 1 — Transformation.** Convert the image data into a form that separates important information from negligible detail. The **Discrete Cosine Transform (DCT)** reorganises the data so that the crucial components stand out and the rest can be thrown away.

**Step 2 — Quantization.** "Reduce the number of different values by rounding them off to the nearest level." Values 17 and 19 both become 18. This is the **lossy** step — a little detail is traded for a lot of space.

**Step 3 — Symbol encoding.** Encode what is left efficiently:
- **Huffman coding** — short codes for frequent values, long codes for rare ones.
- **Run-Length Encoding (RLE)** — writes a repeated run once, e.g. `(0, 12)` for twelve consecutive zeros.

**The JPEG pipeline**, which is the standard exam walk-through:

| # | Step | Note |
|---|---|---|
| 1 | **Colour transform** RGB → **YCbCr**, then **subsample the chrominance (4:2:0)** | the eye barely notices — the **first lossy step** |
| 2 | Split into **8×8 blocks** | |
| 3 | **DCT** on each block | converts pixels into **frequency coefficients**; the top-left **DC** term is the block average |
| 4 | **Quantization** — divide by a quantization table and round | **the main lossy step**, and where the quality setting acts |
| 5 | **Zig-zag scan** | orders coefficients low → high frequency, so the many zeros end up together |
| 6 | **Entropy coding** — **RLE + Huffman** | **lossless** |

**Step 4 is where the information is actually thrown away.** High-frequency coefficients
are divided by large numbers and round to **zero** — and because the eye is insensitive to
fine detail, the loss is hard to see. Push the quality setting down and the **8×8 blocks
become visible**, which is the characteristic JPEG artefact.

| | **Lossy** | **Lossless** |
|---|---|---|
| Original recoverable? | **no** | **yes, exactly** |
| Ratio | **high (10:1 to 100:1)** | modest (2:1 to 3:1) |
| Methods | **JPEG, MPEG**, transform + quantization | **RLE, Huffman, LZW, arithmetic** |
| Use for | photographs, video, audio | **text, medical and legal images, archives** |

**The three redundancies compression exploits** are worth naming: **coding redundancy**
(common symbols should get short codes — Huffman), **spatial/interpixel redundancy**
(neighbouring pixels are similar — DCT, RLE) and **psychovisual redundancy** (detail the
eye cannot see — the only one that is inherently lossy). **Compression ratio = original ÷
compressed.**
Only the middle box loses information; the first and third are reversible.

### JPEG in detail
**JPEG = Joint Photographic Experts Group.** Its steps:

```
   1. Convert the image from RGB to the Y-Cb-Cr colour model
      (brightness separated from colour, because the eye notices
       brightness more)
   2. Divide the image into 8 x 8 pixel blocks
   3. Apply the Discrete Cosine Transform on each block
      -> moves the block from the spatial to the frequency domain
   4. Quantization - removes the high-frequency details that the
      human eye barely sees
   5. Zigzag scan - puts the low-frequency coefficients together
   6. Run Length Encoding + Huffman Coding -> the compressed file
```

**JPEG advantages:** high compression ratio with acceptable quality; 24-bit colour, millions of colours; fast to process and transmit; supported everywhere.
**JPEG disadvantages:** lossy, so detail loss is permanent; bad for text, sharp edges and transparency; quality falls further every time the file is re-edited and re-saved; poor value for black-and-white content.

### Compression ratio *(formula not from GfG)*
```
   Compression ratio = original size / compressed size
   Saving (%)        = (1 - compressed/original) x 100
```

### Types of redundancy that compression removes *(standard DIP classification — not from GfG)*
- **Coding redundancy** — using more bits than needed per symbol. Removed by Huffman.
- **Interpixel / spatial redundancy** — neighbouring pixels are similar. Removed by RLE and by transforms.
- **Psychovisual redundancy** — information the eye cannot see. Removed by quantization.

### Real-life idea
Compression is like packing a suitcase. **Lossless** = folding clothes neatly — everything comes out exactly as it went in. **Lossy** = leaving the less important items at home — the suitcase is much smaller, but those items are gone for good.

### Redundancy — what is being squeezed out
| Redundancy | Meaning | Removed by |
|---|---|---|
| Coding | Same number of bits used for common and rare values | Huffman coding |
| Interpixel (spatial) | Neighbouring pixels have almost the same value | RLE, prediction, transforms (DCT) |
| Psychovisual | Details the eye cannot notice | Quantization (lossy) |

*(This three-way classification is a standard textbook one; GfG says compression works by "removing redundancy and irrelevant data".)*

### Compression ratio and saving — formulas and worked examples
```
   Compression ratio  CR = original size / compressed size
   Relative redundancy R = 1 - 1/CR
   Space saving (%)   = (1 - compressed/original) x 100
```
**Example 1.** A 6 MB photo becomes 600 KB (0.6 MB). CR = 6 / 0.6 = **10 : 1**; saving = (1 - 0.1) x 100 = **90 %**.

**Example 2.** An image of 1000 x 1000 pixels at 8 bits per pixel = 8,000,000 bits (GfG). If it is compressed to 2,000,000 bits, CR = 4 : 1 and saving = 75 %.

**Example 3 (video, GfG numbers).** 3 s at 30 fps = 90 frames x 8,000,000 bits = 720,000,000 bits = 90 MB. At CR = 30 this is only 3 MB.

### Lossless methods in detail

**1. Run-Length Encoding (RLE)** (GfG: "(0, 12)" for twelve zeros)
- Idea: write a repeated value once, with a count.
- Example row: `5 5 5 5 0 0 0 7 7` -> `(5,4) (0,3) (7,2)`: 9 numbers become 6 numbers.
- Great for: fax pages, icons, cartoons, binary images, long runs of zeros after JPEG quantization.
- Bad for: noisy photos, where runs are very short (the "compressed" file can even get bigger).

**2. Huffman coding** — shorter codes for frequent symbols; **prefix codes** (no code is the start of another, so decoding is unambiguous).

Algorithm (GfG): build a min-heap of the symbols by frequency; repeatedly take the two smallest nodes, join them into a new node whose frequency is their sum; repeat until one node is left (the root); then label left edges 0 and right edges 1 and read each symbol's code from the root. Time O(n log n).

**Worked example (GfG numbers).** Symbols a, b, c, d, e, f with frequencies 5, 9, 12, 13, 16, 45.
| Step | Combine | New node |
|---|---|---|
| 1 | a(5) + b(9) | 14 |
| 2 | c(12) + d(13) | 25 |
| 3 | 14 + e(16) | 30 |
| 4 | 25 + 30 | 55 |
| 5 | f(45) + 55 | 100 (root) |

Codes: **f = 0, c = 100, d = 101, a = 1100, b = 1101, e = 111.**
- Total bits = 45 x 1 + 12 x 3 + 13 x 3 + 5 x 4 + 9 x 4 + 16 x 3 = 45 + 36 + 39 + 20 + 36 + 48 = **224 bits** for 100 symbols.
- Average = 224 / 100 = **2.24 bits/symbol**, against 3 bits/symbol for a fixed-length code (6 symbols need 3 bits). Saving = (3 - 2.24)/3 = about 25 %.

**3. LZW** — builds a dictionary of repeated patterns while reading the data and replaces patterns by short dictionary numbers. Used in GIF and TIFF. No code table needs to be sent (the decoder rebuilds the dictionary).

**4. PNG** uses *deflate* (LZ77 + Huffman) after a prediction filter *(not from GfG)*.

### Lossy method in detail — how JPEG gets a high ratio
1. **Colour conversion.** RGB -> Y, Cb, Cr. The eye is sensitive to brightness (Y) but less to colour (Cb, Cr).
2. **Chroma sub-sampling** (optional, not from GfG): keep Y for every pixel but Cb, Cr for every 2 x 2 group (4:2:0). This alone halves the data.
3. **Blocking.** Split into 8 x 8 blocks (64 pixels each). A 512 x 512 image has (512/8) x (512/8) = 64 x 64 = **4096 blocks**.
4. **DCT.** Each 8 x 8 block becomes 64 frequency coefficients. The top-left one is the **DC coefficient** (average brightness); the rest are **AC coefficients** (from low to high frequency). Most of the energy lands in a few low-frequency coefficients.
5. **Quantization** (the only lossy step). Each coefficient is divided by a number from a **quantization table** and rounded. High-frequency entries have large divisors, so they become 0.
6. **Zigzag scan.** Read the 8 x 8 block diagonally from the top-left, so the many zeros come out together at the end.
7. **Entropy coding.** RLE for the runs of zeros, then Huffman coding.

**Quantization example.** Coefficient 83 with divisor 16 -> 83 / 16 = 5.19 -> rounds to **5**. At decoding it comes back as 5 x 16 = **80** (not 83) — the error of 3 is the permanent loss. Coefficient 7 with divisor 40 -> 0.175 -> **0**, and is gone entirely.

**Zigzag example.** After quantization a block may be `[50, 3, 0, 1, 0, 0, 0, 0 ...]` along the zigzag: RLE writes it as a few numbers plus "end of block".

**Quality setting:** a higher JPEG quality uses smaller divisors (less loss, larger file); a lower quality uses larger divisors (more loss, smaller file, visible 8 x 8 **blocking artifacts**).

### JPEG decoding (reverse)
Entropy decode -> de-quantize (multiply) -> inverse DCT -> assemble blocks -> YCbCr back to RGB. Because quantization cannot be undone, the result is *close* to, but not equal to, the original.

### Image compression standards and formats compared
| Format | Compression | Colours | Transparency | Animation | Best for |
|---|---|---|---|---|---|
| JPEG / JPG | Lossy (DCT) | 24-bit, millions | No | No | Photographs |
| PNG | Lossless | Up to 24-bit + alpha | Yes | No (basic) | Logos, screenshots, graphics with text |
| GIF | Lossless (LZW) | 256 colours | 1-bit | Yes | Simple animations, small icons |
| BMP | None (usually) | Up to 24-bit | No | No | Raw, large files |
| TIFF | Lossless (or none) | Many | Yes | No | Scanning, printing, archives |
| WebP | Both | 24-bit + alpha | Yes | Yes | Modern web *(not from GfG)* |
| JPEG 2000 | Wavelet based | High | Yes | No | Medical, archives *(not from GfG)* |

### JPEG vs PNG vs GIF (exam table)
| Point | JPEG | PNG | GIF |
|---|---|---|---|
| Type | Lossy | Lossless | Lossless |
| Colours | 16.7 million | 16.7 million | 256 |
| Size for a photo | Very small | Large | Medium (poor quality) |
| Repeated editing | Quality drops each save | No drop | No drop |
| Transparency | No | Yes (alpha) | Yes (1 bit) |
| Animation | No | No | Yes |

### Lossless vs lossy — when to use
- **Lossless**: medical images (X-ray), legal documents, text/logo images, anything to be edited again, scientific data.
- **Lossy**: photographs for the web, social media, video streaming, email attachments, where the eye will not notice the loss.

### Applications
Web pages and mobile apps (smaller files, faster loading), digital cameras (JPEG output), video streaming, medical image archives (PACS), satellite image transmission, fax, cloud storage.

### Common exam traps & quick MCQ facts
- JPEG = **Joint Photographic Experts Group**; lossy; uses **DCT** on **8 x 8** blocks.
- The lossy step in JPEG is **quantization**, not DCT (DCT itself is reversible).
- Three-step compression: transform -> quantization -> symbol encoding.
- Lossless examples: Huffman, LZW, RLE; lossy example: JPEG.
- PNG, GIF, TIFF, BMP are lossless (BMP is usually uncompressed); JPEG is lossy.
- Huffman: shorter codes for frequent symbols; codes are **prefix codes**.
- RLE example: (0, 12) means twelve zeros.
- GIF: only **256 colours**; supports animation.
- JPEG converts RGB to YCbCr first.
- Zigzag scan groups the low-frequency coefficients first and zeros last.
- DC coefficient = average of the block; AC coefficients = the other 63.
- Compression ratio = original size / compressed size.
- Every re-save as JPEG lowers quality (generation loss).

### Likely exam questions and how to answer them
- **"What is image compression? Why needed?"** Definition, then GfG's two numbers (8 million bits; 720 million bits) and a line on storage/bandwidth.
- **"Lossy vs lossless with examples."** Use the 6-row table plus the "when to use" list.
- **"Explain the JPEG compression steps."** Write the 7 steps in order with a block diagram (flow chart above); mention which step is lossy.
- **"Explain Huffman coding with an example."** Frequency table -> merge two smallest repeatedly -> assign 0/1 -> code table -> average length (use the 224-bit example).
- **"Calculate the compression ratio / saving."** Use CR = original / compressed and the percentage formula; always show units.
- **"JPEG vs PNG, which is better for a logo?"** PNG: lossless, transparency, sharp edges.

*Source (GfG): what-is-image-compression, jpeg-full-form, fundamental-steps-in-digital-image-processing, image-formats, huffman-coding-greedy-algo-3 — https://www.geeksforgeeks.org/what-is-image-compression/ , https://www.geeksforgeeks.org/dsa/huffman-coding-greedy-algo-3/ (redundancy classification, compression-ratio formulas, chroma sub-sampling, quantization numbers, LZW/PNG/WebP/JPEG 2000 notes are standard facts or own working, not from GfG)*

## Image Segmentation (Thresholding, Region Growing, Watershed) (0, 0)

**Why it may come:** segmentation is step 8 of the fundamental steps and is the natural follow-up to the edge-detection question already in the paper. Thresholding with Otsu's method is a small, self-contained answer that examiners like.

### What segmentation is
"Image Segmentation is a computer vision technique used to divide an image into multiple segments or regions, making it easier to analyze and understand specific parts of the image."

It classifies every **pixel** into a meaningful category. It works on two properties of pixels: **similarity** (group pixels that look alike) and **discontinuity** (cut where pixels suddenly change).

### Three kinds of segmentation
| Kind | What it does | Example |
|---|---|---|
| **Semantic** | Labels every pixel by class; all objects of one class are treated alike | Every tree pixel is "tree" |
| **Instance** | Separates individual objects inside the same class | Cat 1, cat 2, cat 3 |
| **Panoptic** | Both together — class labels plus individual objects | A traffic scene with object types and each vehicle identified |

### Classical techniques
| Technique | How it works | Use case |
|---|---|---|
| **Thresholding** | Picks an intensity threshold and splits pixels into foreground / background | Simple binary segmentation |
| **Edge detection** | Finds abrupt intensity changes with Sobel or Laplacian | Boundary-focused work |
| **Region-based** | Splits into small regions, then merges by a defined attribute | Complex, noisy images |
| **Clustering (K-means, Gaussian)** | Groups similar pixels by feature similarity | Unsupervised segmentation |
| **Watershed** | Finds watershed lines from pixel intensity and connectivity | Separating touching objects |

### Thresholding in detail
```
   g(x,y) = 1   if  f(x,y) >  T
   g(x,y) = 0   if  f(x,y) <= T
```
- **Global thresholding** — one value of `T` for the whole image.
- **Variable / local (adaptive) thresholding** — `T` changes by region or by neighbourhood.

**Iterative global threshold algorithm:**
```
   1. Choose an initial estimate T
   2. Split pixels into G1 (> T) and G2 (<= T)
   3. Compute the mean intensities m1 and m2 of the two groups
   4. New threshold:  T = (m1 + m2) / 2
   5. Repeat 2-4 until the change in T is below a small delta
   6. Produce the binary output
```
This works well when the histogram shows a **clear valley** between two peaks.

**Otsu's method** — picks the threshold automatically by **maximising the between-class variance**, i.e. the value at which the two classes are most separated. No manual tuning needed.

**Adaptive thresholding** — two ways: (a) divide the image into non-overlapping rectangles and threshold each one globally; (b) compute a threshold at each point from local statistics:
```
   T_xy = a * sigma_xy + b * m_xy
```
where `sigma_xy` and `m_xy` are the standard deviation and mean of the neighbourhood, and `a`, `b` are constants.

**Thresholding advantages:** computationally efficient, no training needed, simple, and very good when the histogram is bimodal.
**Thresholding disadvantages:** sensitive to noise, needs a clear histogram valley, fails with complex multi-object scenes, and struggles when object and background sizes differ a lot.

### Region growing
Start from a set of **seed points** and grow each region by adding neighbouring pixels with similar intensity or colour. Growth stops when no more similar pixels can be added. It handles homogeneous regions well, but the result depends heavily on **seed choice** and on the similarity rule.

**Segmentation divides an image into meaningful regions or objects**, and every method
rests on one of two properties of intensity:

| Approach | Based on | Methods |
|---|---|---|
| **Discontinuity** | **abrupt changes** | **point, line and edge detection** — Sobel, Canny, LoG |
| **Similarity** | **regions that are alike** | **thresholding**, **region growing**, region splitting and merging, **clustering (k-means)**, **watershed** |

| Method | How it works | Weakness |
|---|---|---|
| **Global thresholding** | one cut-off for the whole image | fails under **uneven illumination** |
| **Otsu's method** | **chooses the threshold automatically** by maximising between-class variance | assumes a **bimodal** histogram |
| **Adaptive / local thresholding** | a different threshold per region | handles uneven lighting |
| **Region growing** | start from **seed points** and add similar neighbours | **seed-dependent**, and sensitive to noise |
| **Watershed** | treat intensity as terrain and “flood” it from minima | **over-segments** badly unless markers are used |

**Otsu is the one most often named**, and the reason to state is that it needs **no manual
threshold** — it searches every possible value and picks the one that best separates the
two intensity classes, which works beautifully when the histogram has two clear peaks
(object and background) and poorly when it does not.

**Why segmentation is called the hardest step:** everything after it — description,
recognition — depends on the regions being right, and there is **no universally correct
answer**, because what counts as “one object” depends on the application. Accuracy is judged
against a **ground truth** with measures such as **IoU (Jaccard index)** and the **Dice
coefficient**.
Every segmentation method is either grouping pixels that are alike or cutting where they stop being alike.

### Deep-learning models
**U-Net** — U-shaped, "ideal for medical imaging combines context capture with fine detail retention through skip connections". **FCN** — replaces dense layers with convolutional ones for pixel-wise output on any input size. **SegNet** — encoder-decoder for scene understanding. **Mask R-CNN** — Faster R-CNN plus a mask branch, for instance segmentation. **Vision Transformer (ViT)** — uses image patches for global context. **ResNet** — residual connections for deeper feature extraction, used inside DeepLab.

### Evaluation metrics
**IoU (Intersection over Union)** — overlap between predicted and true region. **Dice coefficient** — similarity, weighted towards overlap. **Pixel accuracy** — percentage of correctly labelled pixels. **Precision and recall**.

### Segmentation vs classification vs detection
| Aspect | Classification | Object detection | Segmentation |
|---|---|---|---|
| Purpose | One label for the whole image | Find and locate multiple objects | Divide into meaningful regions |
| Output | A category | Bounding boxes | Pixel-wise masks |
| Complexity | Simplest, fastest | Moderate | Highest |

### Applications and challenges
**Applications:** self-driving cars (lanes, vehicles, traffic signs), medical imaging (organ and tumour segmentation from X-ray and CT), satellite analysis (landcover classification, urban planning), security (person detection, anomaly detection).
**Challenges:** complex backgrounds and low contrast; appearance changing with lighting; heavy computation for deep models; overlapping and partly hidden objects.

### Real-life idea
Segmentation is like cutting a pizza photo into pieces: "cheese", "crust", "plate", "table". Every pixel gets a label. Once the pieces are separate, a computer can measure, count or recognise each one.

### Formal definition (GfG)
Divide the whole image region **R** into sub-regions R1, R2, ..., Rn so that:
1. The union of all Ri = R (every pixel belongs to some region — nothing is left out).
2. Each Ri is a **connected** set.
3. Ri and Rj do **not overlap** (their intersection is empty).
4. Q(Ri) = TRUE — all pixels inside one region satisfy a property (for example, same intensity range).
5. Q(Ri union Rj) = FALSE for two **adjacent** regions — merging two neighbouring regions would break the property.

GfG's warning: "Segmentation accuracy determines the eventual success or failure of computerized analysis procedures."

### Two approaches (GfG)
| Approach | Idea | Techniques |
|---|---|---|
| **Similarity** | Group pixels that share a property | Thresholding, region growing, clustering (K-means, mean shift), graph-based (normalised cuts, min-cut/max-flow) |
| **Discontinuity** | Find abrupt changes = boundaries | Edge detection (Sobel, Canny), line detection (Hough transform), corner detection (Harris) |

### Global thresholding — worked example 1
Pixel values: `10, 12, 11, 50, 52, 55, 9, 53`.
1. Start with T = mean of all = (10+12+11+50+52+55+9+53) / 8 = 252 / 8 = **31.5**.
2. G1 (> 31.5) = 50, 52, 55, 53 -> m1 = 210 / 4 = 52.5. G2 (<= 31.5) = 10, 12, 11, 9 -> m2 = 42 / 4 = 10.5.
3. New T = (52.5 + 10.5) / 2 = **31.5** — no change, so stop.
4. Output: pixels > 31.5 become 1 (white): `0 0 0 1 1 1 0 1`.

### Otsu's method — worked example 2
Goal: choose T that makes the two classes (background, object) as different as possible. Between-class variance: `sigma_B^2 = w1 x w2 x (mu1 - mu2)^2` where w = fraction of pixels in each class and mu = class mean intensity. Choose the T with the **largest** sigma_B^2. (GfG: Otsu "maximizes the between-class variance"; the other GfG page says "minimizing intra-class variance" — the two are equivalent.)

Image of 16 pixels: levels 1, 2, 6, 7 with 4 pixels each.
| Trial T | Class 1 | Class 2 | w1 | w2 | mu1 | mu2 | sigma_B^2 |
|---|---|---|---|---|---|---|---|
| 1 | {1} | {2,6,7} | 0.25 | 0.75 | 1 | 5 | 0.25 x 0.75 x 16 = 3.0 |
| 2 (or 3, 4, 5) | {1,2} | {6,7} | 0.5 | 0.5 | 1.5 | 6.5 | 0.25 x 25 = **6.25** |
| 6 | {1,2,6} | {7} | 0.75 | 0.25 | 3 | 7 | 0.1875 x 16 = 3.0 |
The best T is anywhere from 2 to 5 (the empty gap between the two humps). Otsu automatically finds the valley.

### Variable (adaptive) thresholding — worked example 3
Neighbourhood mean m_xy = 100, standard deviation sigma_xy = 20, constants a = 1, b = 0.5 (not typical, just for the arithmetic): T_xy = a x sigma + b x m = 20 + 50 = 70. Pixel f = 85 > 70 -> output 1; pixel f = 60 -> output 0. Because T changes from place to place, shadows and uneven lighting do not ruin the result.

### Multiple thresholding
Use two thresholds T1 and T2 to split into three classes: f <= T1 -> class A; T1 < f <= T2 -> class B; f > T2 -> class C (e.g. background, soft tissue, bone).

### What makes thresholding succeed? (GfG)
- "The more widely the two peaks in the histogram are separated, the better thresholding ... will work."
- Noise fills the valley between peaks, so **smooth the image first**.
- The relative size of object and background matters: a tiny object gives a small second peak that is hard to see.

### Region growing — worked example 4
Rules: seed = the pixel 54 at row 1, column 1 (0-based); a pixel joins if its difference from the seed value 54 is at most 6; 4-connectivity.
```
   52 55 10 12
   50 54 11 13
   49 15 10 52
   48 51 12 11
```
- From the seed 54 look at the 4-neighbours: 55 (difference 1) joins, 50 (4) joins, 11 (43) fails, 15 (39) fails.
- From 50: 52 above (2) joins, 49 below (5) joins.
- From 49: 48 below (6) joins. From 48: 51 on its right (3) joins.
- From 55 and 52 (top row) the next neighbours are 10 and 12 — they fail, so growth stops.
- Final region = {52, 55, 50, 54, 49, 48, 51}. The **other 52** at row 2, column 3 is *not* included, because it is not connected to the region (it is surrounded by 13, 10, 11 and 12). This shows why region growing keeps regions **connected**, and why the seed and the similarity rule matter.

### Region splitting and merging
1. Treat the whole image as one region. If it fails the property Q, **split** it into four quadrants (a quadtree).
2. Keep splitting each quadrant until every piece passes Q.
3. Then **merge** neighbouring pieces whose union still passes Q.
Top-down splitting plus bottom-up merging.

### Watershed segmentation
- GfG: "treats the image as a topographic surface, where pixel values represent the elevation". Bright = high ridges, dark = valleys (basins).
- Think of rain filling every valley with water of a different colour. As the water rises, colours from different valleys meet; build a **dam** (the *watershed line*) where they would merge. The dams are the boundaries between objects.
- Typically used on the gradient image (edges = ridges) or on a distance transform of a binary image to split touching coins/cells.
- **Good:** separates touching or overlapping objects; gives closed contours.
- **Bad:** **over-segmentation** from noise (every small dip becomes a basin) — fix with *marker-controlled watershed*: you give the algorithm a few starting markers.

### Clustering-based segmentation (GfG)
- **K-means:** choose k; assign each pixel (by colour or intensity) to the nearest cluster centre; move centres to the cluster means; repeat. Simple and fast; you must choose k.
- **Mean shift:** shifts a window to the densest region; **no need to give k**.
- **Fuzzy C-means:** each pixel belongs to several clusters with membership degrees; good for ambiguous areas, used in medical images.

**K-means mini example.** Values 1, 2, 3, 10, 11, 12 with k = 2, initial centres 1 and 12: cluster A = {1,2,3} mean 2; cluster B = {10,11,12} mean 11. Re-assigning changes nothing — done.

### Edge-based segmentation (GfG)
Detect edges (Sobel, Canny, LoG), then link broken edges into closed boundaries. See the Edge Detection topic.

### Deep-learning segmentation (GfG, in short)
- **U-Net:** fully convolutional network for biomedical images; contracting path (context) + expanding path (precise location) with skip connections; works with little training data.
- **SegNet:** encoder-decoder; decoder up-samples to pixel-wise output.
- Others in the older list: FCN, Mask R-CNN (instance), Vision Transformer, DeepLab.

### Comparison of the classical techniques
| Technique | Group | Needs training? | Speed | Weak point |
|---|---|---|---|---|
| Thresholding | Similarity | No | Very fast | Noise, no clear valley |
| Otsu | Similarity | No | Very fast | Assumes two classes |
| Region growing | Similarity | No | Medium | Depends on seed and rule, noise |
| Split and merge | Similarity | No | Medium | Blocky boundaries |
| K-means | Similarity | No | Fast | Must choose k |
| Edge-based | Discontinuity | No | Fast | Broken edges, noise |
| Watershed | Region | No | Medium | Over-segmentation |
| U-Net / CNN | Learning | Yes (labelled data) | Needs GPU | Needs a lot of data |

### Common exam traps & quick MCQ facts
- Segmentation = dividing an image into regions of meaningful pixels; step 8 of DIP.
- Two principles: **similarity** and **discontinuity**.
- Global threshold: g = 1 if f > T else 0.
- Iterative threshold: T = (m1 + m2) / 2 until change < delta.
- **Otsu** = automatic threshold by maximising between-class variance (equivalently minimising within-class variance).
- Adaptive threshold: T_xy = a x sigma_xy + b x m_xy.
- Thresholding works best with a **bimodal** histogram (two peaks and a valley).
- Region growing needs **seeds**; result depends on seed choice.
- Watershed = topographic surface; suffers over-segmentation.
- Semantic vs instance vs panoptic segmentation.
- Metrics: IoU, Dice, pixel accuracy.
- U-Net is the standard medical segmentation CNN.
- Segmentation output = pixel-wise masks; detection = bounding boxes; classification = one label.

### Likely exam questions and how to answer them
- **"What is image segmentation? Why is it important?"** Definition + five formal conditions (or just the idea) + importance (accuracy decides everything after) + applications.
- **"Explain thresholding. What are global, adaptive, Otsu?"** Formula, three variants, the 6-step iterative algorithm, one numeric example (worked example 1).
- **"Explain Otsu's method."** Define by between-class variance, formula, small table (worked example 2).
- **"Explain region growing."** Seed, similarity rule, stop rule, worked example 4, advantages (connected regions) and disadvantages (seed, noise).
- **"Compare edge-based and region-based segmentation."** Discontinuity vs similarity; closed regions vs broken edges.
- **"Application of segmentation."** Tumour detection, self-driving, satellite landcover, document OCR (Otsu), industrial inspection.

*Source (GfG): image-segmentation-techniques-and-applications, thresholding-based-image-segmentation, image-segmentation-approaches-and-techniques-in-computer-vision, region-and-edge-based-segmentaion (search summary) — https://www.geeksforgeeks.org/computer-vision/image-segmentation-techniques-and-applications/ , https://www.geeksforgeeks.org/computer-vision/thresholding-based-image-segmentation/ , https://www.geeksforgeeks.org/computer-vision/image-segmentation-approaches-and-techniques-in-computer-vision/ (numeric examples, split-and-merge quadtree detail, watershed marker note and the Otsu variance formula are standard facts/own working, not from GfG)*

## Image Enhancement & Gray Level Transformations (0, 0)

**Why it may come:** "difference between enhancement and restoration", "what is gamma correction", and "write the negative transformation formula" are all one-line-formula questions that fit any short-answer section.

### The basic model
Image enhancement improves the look of an image for a **particular purpose**. Every point operation is written as:

```
   g(x, y) = T[ f(x, y) ]
```
where `f` is the input image, `g` the output and `T` the transformation operator. When `T` works on a single pixel (a 1 × 1 neighbourhood) it simplifies to:

```
   s = T(r)        r = input intensity,  s = output intensity
```

### Basic gray level transformations
**1. Negative image**
```
   s = L - 1 - r
```
Dark becomes light and light becomes dark. Used to bring out light details sitting inside a dark background — the standard example is viewing an X-ray.

**2. Log transformation**
```
   s = c * log(1 + r)
```
Compresses a very wide range of intensities and expands the dark values. Ideal when the range is huge, for example 0 to 10⁶ (Fourier spectra). Effect: dark areas get brighter while bright areas stay controlled.

**3. Power-law (gamma) transformation**
```
   s = c * r^gamma          c > 0, gamma > 0
```
| gamma | Effect |
|---|---|
| gamma < 1 | Brightens the image (expands dark values) |
| gamma = 1 | Identity — no change |
| gamma > 1 | Darkens the image (compresses bright values) |

**Gamma correction** is the main application. Display devices respond non-linearly — CRTs typically have gamma of **1.8 to 2.5**. Applying the inverse gamma (`1/gamma`) while encoding cancels this distortion.

### Piecewise linear transformations
- **Contrast stretching** — expands a narrow intensity range of a low-contrast image using a multi-segment linear function, e.g. `s = c1 * r` for `0 <= r <= r1`. The function stays continuous and monotonically increasing.
- **Intensity-level slicing** — highlights one range of intensities. Either binary (pixels in the range → 1, others → 0) or selective (pixels in the range get a colour `k`, others unchanged).
- **Thresholding** — segments the image into discrete levels: `s = k1` for `0 <= r < r1`, `s = k2` for `r1 <= r < r2`, and so on.

### Bit-plane slicing
An 8-bit image can be split into 8 binary planes, one per bit.
- The **higher-order** bits carry almost all the visually significant information.
- The **lower-order** bits contribute little — they mostly hold fine detail and noise.
- **Use:** compression, by dropping the lower-order planes.

### Spatial domain vs frequency domain
| Point | Spatial domain | Frequency domain |
|---|---|---|
| Works on | Pixel values directly | Fourier coefficients |
| Cost | Cheaper for simple point operations | Better for complex convolution work |
| Example | Negative, gamma, histogram equalization | Butterworth / Gaussian filtering |

**Gray-level (point) transformations map each pixel's intensity through a function
s = T(r), independent of its neighbours** — which is what distinguishes them from spatial
filtering.

| Transformation | Formula | Effect | Used for |
|---|---|---|---|
| **Negative** | **s = L − 1 − r** | inverts black and white | **X-rays and mammograms** — white detail on black is easier to read |
| **Log** | **s = c·log(1 + r)** | **expands dark** values, compresses bright ones | images with a **huge dynamic range**, e.g. a **Fourier spectrum** |
| **Inverse log** | exponential | expands bright values | |
| **Power law (gamma)** | **s = c·r^γ** | **γ < 1 brightens** dark regions; **γ > 1 darkens** | **gamma correction** for monitors, printers, cameras |
| **Contrast stretching** | piecewise linear | spreads a narrow range over the full scale | low-contrast images |
| **Intensity-level slicing** | highlight a chosen band | isolates a feature | flaw detection, water in satellite images |
| **Bit-plane slicing** | view one bit plane | shows which bits carry the detail | compression analysis, **steganography** |

**The gamma rule is the one to get the right way round: γ < 1 brightens, γ > 1 darkens.**
Gamma correction exists because **display devices respond non-linearly** to input voltage,
so an image must be pre-compensated to look correct — which is why the same file can look
washed out on one screen and dark on another.

**Why the log transform suits a Fourier spectrum:** the DC coefficient is enormous compared
with everything else, so a linear display shows a single bright dot. Compressing the range
logarithmically makes the whole spectrum visible — a standard illustration in exams.

**Bit-plane slicing** shows that the **higher-order bits carry the visually significant
detail** while the lower planes look like noise, which is exactly why they can be discarded
in compression or quietly overwritten in steganography.
Every gray level transformation is just a different curve mapping input intensity to output intensity.

### Advantages and disadvantages
**Advantages:** improves visibility, clarifies detail, makes later analysis easier, and the point operations are cheap.
**Disadvantages:** may amplify noise and artifacts; the "right" setting is subjective, so results are inconsistent between operators.

### Why enhance? (idea)
A raw photo is often too dark, too bright, too flat or noisy. Enhancement is like adjusting the brightness and contrast knobs on a TV: nothing new is added, we only make the useful details easier to see for **one particular purpose**. It is **subjective** — "better" depends on the viewer and the task.

### Enhancement in two domains (GfG)
- **Spatial domain:** works directly on pixel values. Point operations `s = T(r)` (this topic), neighbourhood filtering (mean, median, Laplacian — see the Spatial Filtering topic) and histogram methods.
- **Frequency domain:** transform with DFT, change the coefficients (low-pass, high-pass, Butterworth, Gaussian), then inverse transform.

### Types of point operations
| Type | Examples |
|---|---|
| Linear | Negative, identity |
| Logarithmic | Log, inverse-log |
| Power-law | nth power, nth root (gamma) |
| Piecewise linear | Contrast stretching, clipping, thresholding, slicing, bit extraction |

### Summary of the four basic curves (GfG table)
| Technique | Primary use | Key behaviour |
|---|---|---|
| Image negative | Reveal detail in dark regions | Inverts every value |
| Log transform | Low-light enhancement | Expands dark values, compresses bright ones |
| Gamma (power-law) | Brightness adjustment, display correction | Curve shape set by gamma |
| Contrast stretching | Contrast improvement | Expands the used intensity range |

### Worked example 1 — negative
8-bit image (L = 256): s = 255 - r. Pixels 0, 50, 128, 255 -> 255, **205**, 127, 0. Code: `negative = 255 - img` (GfG).

### Worked example 2 — log transform
With c chosen so that the largest value stays 255 (GfG code: `c = 255 / log(1 + max)`), here max = 255 and natural log: c = 255 / ln(256) = 255 / 5.545 = **45.99**.
| r | ln(1 + r) | s = c ln(1 + r) |
|---|---|---|
| 0 | 0 | 0 |
| 15 | 2.773 | **127.5** |
| 100 | 4.615 | 212 |
| 255 | 5.545 | 255 |
A very dark pixel (15) is lifted to about 128 — the dark region becomes visible. Bright pixels are barely changed. That is "expand dark, compress bright".

**Inverse log** does the opposite: expands bright values, compresses dark.

**When to use log:** Fourier spectra whose values run from 0 to 10^6 — they are impossible to see without log compression.

### Worked example 3 — gamma (power law)
Normalise r to 0-1, apply r^gamma, multiply by 255 (c = 1). Take r = 64 (0.251) and r = 128 (0.502):
| gamma | r = 64 | r = 128 | Effect |
|---|---|---|---|
| 0.5 | sqrt(0.251) = 0.501 -> **128** | sqrt(0.502) = 0.709 -> **181** | Brighter |
| 1.0 | 64 | 128 | No change |
| 2.2 | 0.251^2.2 = 0.048 -> **12** | 0.502^2.2 = 0.219 -> **56** | Darker |
Rule: **gamma < 1 brightens, gamma > 1 darkens** (GfG: 0.1 and 0.5 gave brighter images; 1.2 and 2.2 darker).

### Gamma correction (the application)
- Screens do not show brightness linearly: displayed brightness is roughly (signal)^gamma with gamma about **1.8 - 2.5** (CRT; sRGB uses about 2.2).
- To get a true picture we pre-apply the **inverse gamma**: s = r^(1/gamma). Example: gamma = 2.2, so the encoder applies r^(1/2.2) = r^0.4545; the display then applies ^2.2 and the product is linear.
- Without correction a picture looks too dark.

### Worked example 4 — contrast stretching (GfG function)
Piecewise linear with control points (r1, s1) = (70, 0) and (r2, s2) = (140, 255):
- For 0 <= r <= 70: s = (s1/r1) x r = 0 -> all dark pixels become black.
- For 70 < r <= 140: s = ((255 - 0)/(140 - 70)) x (r - 70) + 0 = 3.643 x (r - 70).
- For r > 140: s = ((255 - 255)/(255 - 140)) x (r - 140) + 255 = 255 -> all bright pixels become white.
| r | s |
|---|---|
| 50 | 0 |
| 70 | 0 |
| 100 | 109 |
| 105 | 128 |
| 140 | 255 |
| 200 | 255 |
So the narrow range 70-140 is spread over the whole range 0-255. GfG gives a contrast measure: Contrast = (Imax - Imin) / (Imax + Imin). Before: (140 - 70)/(140 + 70) = **0.33**; after: (255 - 0)/(255 + 0) = **1.0**.

**Generic three-segment form (GfG):** S = l.r for 0 <= r < a; S = m(r - a) + v for a <= r < b; S = n(r - b) + w for b <= r <= L - 1 (l, m, n are slopes).
- Slope **> 1** in a segment = that range is stretched (contrast increased). Slope **< 1** = compressed.

### Clipping and thresholding as special cases (GfG)
- **Clipping:** a special case of contrast stretching where some slopes are 0: everything below r1 -> 0 (black) and above r2 -> white. Used for **noise reduction**.
- **Thresholding:** the two slopes are equal / only two output levels. Output is binary: s = 0 if r < T, else L - 1.

### Gray level slicing (highlighting a range)
- **Case I:** show a chosen band as white and everything else black (binary slicing). Example: highlight 100-150.
- **Case II:** brighten the band but keep the rest as it was (selective slicing).
- Use: highlight tumours in an X-ray, find water bodies in satellite images.

### Bit-plane slicing / bit extraction (GfG)
An 8-bit pixel is 8 binary digits; each bit position is a **plane** (plane 7 = most significant).
Example pixel 200 = 11001000: plane7 = 1, plane6 = 1, plane5 = 0, plane4 = 0, plane3 = 1, planes 2-0 = 0.
- Planes 7 to 4 carry the visually important structure; planes 3 to 0 carry fine detail and noise.
- Using only the top 4 planes: 11000000 = **192** (close to the 200).
- Uses: compression, steganography (hiding data in the lowest bit plane), analysing which bits matter.

### Image enhancement techniques — a quick map
| Goal | Technique |
|---|---|
| Reveal dark detail | Log, gamma < 1 |
| Reduce washed-out look | Gamma > 1, contrast stretch |
| Spread over full range automatically | Histogram equalization |
| Highlight a band of values | Gray-level slicing |
| Remove noise | Mean / median filter, low-pass |
| Sharpen | Laplacian, high-pass, unsharp masking |
| See bright details inside dark region | Negative |

### Enhancement vs restoration (again)
| Point | Enhancement | Restoration |
|---|---|---|
| Aim | Look better | Recover the original |
| Model | None needed | Degradation model needed |
| Nature | Subjective | Objective |
| Example | Gamma, equalization | Wiener filter, inverse filter |

### Common exam traps & quick MCQ facts
- Point operation: s = T(r); T works on 1 x 1 neighbourhood.
- Negative: s = L - 1 - r. For 8-bit: s = 255 - r.
- Log: s = c log(1 + r) — expands dark values, compresses bright.
- Power law: s = c r^gamma. gamma < 1 brightens, gamma > 1 darkens, gamma = 1 identity.
- CRT gamma is about 1.8 to 2.5; correction applies 1/gamma.
- Contrast stretching = piecewise linear; fixes low-contrast images from poor lighting.
- Clipping and thresholding are special cases of contrast stretching.
- Bit planes 7-4 are visually significant.
- The negative is used for X-ray style images with bright detail in dark areas.
- Spatial domain methods work on pixels; frequency domain methods work on Fourier coefficients.
- Contrast = (Imax - Imin) / (Imax + Imin) (GfG formula).
- Log transform for Fourier spectra display.

### Likely exam questions and how to answer them
- **"What is image enhancement? Name some techniques."** Define, then list spatial vs frequency domain and the five point operations.
- **"Write and explain negative, log and power-law transforms."** Formula, symbols, effect, use, with a small numeric table.
- **"What is gamma correction?"** Display non-linearity (1.8-2.5), pre-correct with 1/gamma; show the two-gamma table.
- **"Explain contrast stretching with a graph."** Draw the 3-segment curve with control points (r1,s1), (r2,s2), write the three equations.
- **"What is bit-plane slicing? Why useful?"** 8 planes; top planes hold the structure; compression/steganography.
- **"Compute the output of the log transform / negative for the given matrix."** Apply the formula to each pixel, round, and clip to 0-255.

*Source (GfG): gray-level-transformation, histogram-equalization-in-digital-image-processing, image-processing-techniques-types-applications, python-intensity-transformation-operations-on-images, piece-wise-linear-transformation — https://www.geeksforgeeks.org/electronics-engineering/gray-level-transformation/ , https://www.geeksforgeeks.org/python/python-intensity-transformation-operations-on-images/ , https://www.geeksforgeeks.org/piece-wise-linear-transformation/ (numeric tables, gamma-correction numbers and the bit-plane example are own working, not from GfG)*

## Fourier Transform & the Frequency Domain (0, 0)

**Why it may come:** the Butterworth filter question already assumes the Fourier transform. A direct "what is the frequency domain / why FFT" question is the obvious next step, and the O(N log N) fact is a common MCQ.

### What is the frequency domain? (simple idea first)
Think of music. You can look at a song as a wave drawn over time, or as a list of notes (bass, middle, treble) that make it up. An image works the same way. Instead of listing the brightness of every pixel, we can list **how fast the brightness changes** across the picture. That second view is the **frequency domain**.

- **Spatial domain** "represents an image using pixel values."
- **Frequency domain** "represents an image using intensity variation patterns."

| Frequency | What it corresponds to |
|---|---|
| **Low frequency** | Smooth regions, gradual intensity changes, background, overall shape |
| **High frequency** | Edges, fine details, sharp transitions, noise |

This is the single fact that explains all frequency filtering: cut the highs and the image blurs; cut the lows and the image sharpens (only edges remain).

### Why bother with the frequency domain?
- Some jobs are very hard in pixels but easy in frequencies (removing a repeating stripe pattern, for example).
- **Convolution in the spatial domain = simple multiplication in the frequency domain.** A big filter mask is slow to slide over an image; multiplying two arrays is fast.
- It gives a clear picture of "how much detail" an image holds.

### Fourier transform, DFT and FFT
- The **Fourier transform** says: any signal can be built by adding sine and cosine waves of different frequencies.
- The **Discrete Fourier Transform (DFT)** does this for a discrete (sampled) signal, expressing it as a combination of **sinusoidal frequency components**. Images are discrete, so DFT is what we use.
- The **Fast Fourier Transform (FFT)** is an algorithm that computes the same DFT much faster by factorising the DFT matrix into sparse factors. It reduces the complexity from **O(n²) to O(N log N)**.
- FFT is "a mathematical algorithm that converts an image between the spatial domain and the frequency domain, helping with image filtering, compression and enhancement."

| Point | DFT (direct) | FFT |
|---|---|---|
| Result | Same | Same |
| Complexity | O(n²) | O(N log N) |
| Nature | Definition / transform | Fast algorithm for the DFT |

Example of the speed gain: for N = 1024 samples, O(N²) is about 1,048,576 operations, while N log₂ N is about 1024 × 10 = 10,240 operations. That is roughly 100 times fewer.

### The 2-D DFT formula
For an M × N image f(x, y) *(formula not from GfG)*:
```
   F(u, v) = SUM over x = 0..M-1, y = 0..N-1  of
             f(x, y) * e^( -j 2 pi ( u x / M + v y / N ) )
```
- `f(x,y)` = pixel value at position (x, y)
- `F(u,v)` = the frequency coefficient at frequency (u, v)
- `j` = square root of -1
- `F(0,0)` is the **DC term**: the sum of all pixels, i.e. the average brightness times M·N. It is by far the largest value in the spectrum.

### The three-step process
```
   1. Forward FFT          spatial -> frequency, using the 2-D DFT
   2. Frequency processing apply a filter H(u,v) to modify chosen
                           frequency components
   3. Inverse FFT          frequency -> spatial, giving the output image
```

Filtering formula: `G(u, v) = H(u, v) . F(u, v)`, where H is the filter and G is the filtered spectrum.

### Magnitude and phase
- **Magnitude spectrum** — the strength of each frequency component. It is displayed on a log scale, `20 * log(|F(u,v)|)`, because the DC term is enormous compared with everything else.
- **Phase spectrum** — carries orientation/position information. It is used less often in classical image processing, but it is what actually holds the structure of the picture.
- **Centring:** the raw FFT puts low frequencies in the corners. `fftshift()` moves them to the centre so the spectrum looks like a bright dot in the middle with frequency rising outward.

**The Fourier transform re-expresses an image as a sum of sinusoids of different
frequencies**, moving it from the **spatial domain** (where a value means a pixel's
brightness) to the **frequency domain** (where a value means how much of that spatial
frequency is present).

| In the image | In the spectrum |
|---|---|
| **smooth, slowly varying regions** | **low** frequencies — near the centre |
| **edges, fine texture, noise** | **high** frequencies — towards the outside |
| overall average brightness | the **DC component** at the very centre |

**The two components of F(u,v)** are both needed, and the exam point is which carries what:
the **magnitude** says **how much** of each frequency is present, while the **phase** says
**where** those components sit. **Phase carries most of the structural information** —
reconstruct an image from magnitude alone and it is unrecognisable; from phase alone and
the shapes are still visible.

**Why it is worth transforming at all:** **convolution in the spatial domain becomes simple
multiplication in the frequency domain**, so filtering a large kernel is far faster, and
the filter can be designed directly in terms of which frequencies to keep. The **FFT** makes
this practical, reducing the cost from **O(N²) to O(N log N)**.

Practical details: the spectrum is usually **shifted so the DC term is centred**, and
displayed with a **log transform** because the DC value dwarfs everything else. **Periodic
noise** shows up as **isolated bright spots**, which can be removed with a **notch filter**
— something very hard to do in the spatial domain. Related transforms: **DCT** (used by
JPEG) and **wavelets** (JPEG 2000), which unlike Fourier give **both frequency and location**.
Convolution in the spatial domain becomes simple multiplication in the frequency domain — that is why the detour is worth taking.

### The three filter families (GfG)
| Filter | Keeps | Removes | Effect | Formula idea |
|---|---|---|---|---|
| **Low-pass** | Low frequencies | High | Smoothing, blur, noise reduction | `G = H . F` |
| **High-pass** | High frequencies | Low | Sharpening, edges | `H_hp = 1 - H_lp` |
| **Band-pass** | A middle band | Very low and very high | Edge enhancement with less noise | combination |

Each of low-pass and high-pass has three types: **Ideal, Butterworth, Gaussian**. Ideal has a sharp cut-off (causes ringing); Butterworth is smooth with an order n; Gaussian is smoothest with no ringing.

### How the FFT is used in practice (GfG steps)
**1. Image transformation** — convert to grayscale, apply `fft2()`, use `fftshift()` to centre low frequencies, compute the magnitude spectrum.
**2. Low-pass filtering** — transform; build a mask keeping only the low-frequency centre; zero out the outside; inverse FFT. Result: smoother, less noisy, less detailed.
**3. High-pass filtering** — transform; build a mask removing the centre; keep the periphery; inverse FFT. Result: edges, textures, structure.
**4. Image compression** — transform; drop low-importance frequencies using a threshold; inverse FFT. Trade-off: smaller data, slight blur.
**5. Edge detection** — transform; apply a Laplacian filter; inverse FFT.
**6. Pattern recognition** — transform image and template; compute correlation; compare with a threshold.
**7. Blur detection** — transform; measure the high-frequency energy; compare with a threshold. Principle: "Blurred images contain fewer high-frequency components than sharp images."

### Worked example (low-pass idea, in numbers)
A tiny 1-D row of pixels `[10, 10, 10, 10]` is perfectly flat. Its spectrum has **only a DC term** (sum = 40); all other frequencies are 0. Now take `[10, 0, 10, 0]`, which alternates fast. Its DC term is 20 and it has a strong energy at the highest frequency. A low-pass filter would keep the 20 (average level) and kill the alternation, giving roughly `[5, 5, 5, 5]`-style smoothing. This is exactly "blur = remove high frequencies". *(own working, not from GfG)*

### Advantages
Efficient frequency analysis; effective noise removal through selective filtering; smaller storage by keeping only significant components; good for pattern and feature detection; improves quality through enhancement; far faster than computing the DFT directly.

### Limitations
High memory and computation for large images; quality is lost if important frequencies are removed; the spectrum is hard to interpret compared with the picture itself; filter parameters need careful tuning; it is a **global** transform, so it works poorly when features vary from region to region.

### Common exam traps & quick MCQ facts
- Low frequency = smooth areas; high frequency = edges, noise, fine detail.
- FFT complexity is **O(N log N)**; direct DFT is **O(n²)**.
- FFT does not change the answer; it only computes the DFT faster.
- Steps: forward FFT, filter, inverse FFT.
- Spatial convolution = frequency-domain multiplication.
- Low-pass = smoothing/blurring; high-pass = sharpening; band-pass = middle band.
- High-pass filter: `H = 1 - H'` (H' is the matching low-pass).
- Magnitude is shown on a log scale because the DC term dominates.
- `F(0,0)` is the DC term (average brightness).
- Blurred images have less high-frequency energy than sharp ones.
- JPEG compression drops frequency components (DCT).
- FFT is a global transform; it is weak for region-varying features.

### How to answer the previous questions
- **"What is the frequency domain / difference from the spatial domain?"** Give the two GfG definitions, then the low-vs-high-frequency table.
- **"What is FFT? Why is it used?"** DFT in sinusoids, FFT = fast algorithm, O(n²) to O(N log N); list filtering, compression, enhancement.
- **"Explain the steps of frequency-domain filtering."** Draw the flowchart: forward FFT, multiply by H(u,v), inverse FFT.
- **"Name the applications of FFT."** Low-pass, high-pass, compression, edge detection, pattern recognition, blur detection (one line each).
- **"Advantages and limitations."** Use the two lists above.
- **"Low-pass vs high-pass vs band-pass."** Use the filter-family table.

*Source (GfG): fast-fourier-transform-in-image-processing, frequency-domain-filters-and-its-types, fourier-transform, discrete-fourier-transform-dft-using-scipy (search summary) — https://www.geeksforgeeks.org/computer-vision/fast-fourier-transform-in-image-processing/ , https://www.geeksforgeeks.org/computer-vision/frequency-domain-filters-and-its-types/ (2-D DFT formula, FFT speed example and the numeric row example are own working, not from GfG)*

## Noise Models & Image Restoration (0, 0)

**Why it may come:** "which filter removes salt-and-pepper noise" is a classic MCQ, and "difference between image enhancement and image restoration" is a classic written question. Both sit directly on top of the filtering topics the paper already covers.

### What is noise? (simple idea first)
Noise is unwanted random variation in pixel values, like static on an old TV or grain in a photo taken in the dark. "The principal source of noise in digital images arises during image acquisition and transmission." Sensors affected by poor light or high temperature, electronic circuits, and faulty transmission channels all add random changes. Because the noise is random, it is described with **probability density functions (PDFs)**: "the external noise is probabilistic in nature".

### The degradation model
```
   g(x, y) = h(x, y) * f(x, y) + n(x, y)
```
- `f(x,y)` = the original clean image
- `h(x,y)` = the degradation function (blur), applied by convolution (`*` means convolution)
- `n(x,y)` = additive noise
- `g(x,y)` = the degraded image we actually have

In the frequency domain the same model is:
```
   G(u, v) = F(u, v) . H(u, v) + N(u, v)
```
Restoration means estimating `f` from `g`, given whatever is known about `h` and `n`. The goal is a replica F'(x,y) that approximates the original as closely as possible.

### Noise models and their PDFs
| Noise | PDF | Mean / variance | Where it comes from |
|---|---|---|---|
| **Gaussian** | `p(z) = 1/(sigma*sqrt(2pi)) * e^(-(z-m)^2 / 2sigma^2)` | mean `m`, variance `sigma^2` | Electronic circuit noise, sensor noise from poor illumination or high temperature |
| **Rayleigh** | `p(z) = (2/b)(z-a) e^(-(z-a)^2/b)`, z ≥ a | `m = a + sqrt(pi*b/4)`, `sigma^2 = b(4-pi)/4` | Range imaging |
| **Erlang (Gamma)** | `p(z) = (a^b z^(b-1) / (b-1)!) e^(-az)`, z ≥ 0 | `m = b/a`, `sigma^2 = b/a^2` | Laser imaging |
| **Exponential** | `p(z) = a e^(-az)`, z ≥ 0, a > 0 | `m = 1/a`, `sigma^2 = 1/a^2` | Laser imaging; a special case of gamma with b = 1 |
| **Uniform** | `p(z) = 1/(b-a)` for a ≤ z ≤ b | `m = (a+b)/2`, `sigma^2 = (b-a)^2/12` | "Not practically present but is often used in numerical simulations" |
| **Impulse (salt-and-pepper)** | `p(z) = Pa` at z=a; `Pb` at z=b; 0 otherwise | — | "Quick transients such as faulty switching in cameras" |

- Gaussian noise "is often used in practice and even in situations where they are marginally applicable" because it is mathematically simple.
- Impulse noise looks like "white and black dots in the image resembles to salt-and-pepper granules". When b > a, intensity b shows as a bright dot (salt) and a as a dark dot (pepper). When only `Pa` or only `Pb` is non-zero it is called **unipolar** noise; both non-zero is **bipolar**.
- The standard cure for salt-and-pepper noise is the **median filter**, a non-linear filter that also preserves edges while removing the noise.

### Which filter for which noise? (GfG denoising table)
| Method | How it works | Best for |
|---|---|---|
| **Gaussian blur** | Smooths with a Gaussian function | Gaussian noise |
| **Median filter** | Replaces the pixel with the median of its neighbours | Salt-and-pepper noise |
| **Bilateral filter** | Averages but respects edges | Noise reduction with edge preservation |

**Worked example (median filter, 3 x 3)** *(own working, not from GfG)*: the neighbourhood of a pixel is
```
   12  14  13
   11 255  12
   13  12  14
```
Sorted: 11, 12, 12, 12, 13, 13, 14, 14, 255. The median (5th value) is **13**. The 255 "salt" pixel is replaced by 13 and disappears. A mean filter would give about 40 — it smears the spike instead of removing it. That is why median beats mean for impulse noise.

### Image restoration
Image restoration is recovering an image degraded by noise, blur, motion or distortion, using mathematical and statistical models of the degradation. "Restoration Filters are the type of filters that are used for operation of noisy image and estimating the clean and original image."

| Point | Enhancement | Restoration |
|---|---|---|
| Aim | Look better | Recover the original |
| Model | None needed | Degradation model needed |
| Nature | Subjective, visual | Objective, model-driven |
| Example | Gamma, equalization | Wiener filter, inverse filter |

### The three restoration filters
**1. Inverse filter** — the simplest, used when the degradation is known:
```
   H'(u, v) = 1 / H(u, v)
   F'(u, v) = G(u, v) / H(u, v)
   F'(u, v) = F(u, v) - N(u, v) / H(u, v)      (what really happens)
```
`F'` is the Fourier transform of the restored image, `G` of the degraded image, `H` the degradation function, `N` the noise. "Inverse filtering is not regularly used in its original form" because wherever `H(u,v)` is small, the term `N/H` becomes huge and **amplifies the noise enormously**. It cannot be used when noise is present.

**2. Pseudo inverse filter** — a stabilised inverse filter:
```
   H'(u, v) = 1 / H(u, v)   when H(u, v) is not 0
   H'(u, v) = 0             otherwise
```
Better than the plain inverse, but still noise sensitive.

**3. Wiener filter (minimum mean square error filter)** — gives the "optimal trade off between filtering and noise smoothing" by minimising the mean square error. It uses the statistics of both noise and original image:
```
                       H'(u, v)
   H(u, v) = -----------------------------------
              |H(u, v)|^2 + Sn(u, v) / Sf(u, v)

   Noise only (no blur):  W(u,v) = 1 / (1 + Sn/Sf) = SNR / (1 + SNR)
   Blur only (no noise):  W(u,v) = 1 / H(u,v)
```
`Sn` = noise power spectrum, `Sf` = signal power spectrum, `Sn/Sf` = noise-to-signal ratio. Note that with zero noise the Wiener filter becomes the plain inverse filter.

| Filter | Handles noise? | Idea |
|---|---|---|
| Inverse | No | Divide by H |
| Pseudo inverse | Poorly | Divide by H only where H is not 0 |
| Wiener | Yes (best) | Minimise mean square error |

**The degradation model**, which every restoration question starts from:

> **g(x,y) = h(x,y) ∗ f(x,y) + η(x,y)**
> in the frequency domain: **G(u,v) = H(u,v)·F(u,v) + N(u,v)**

The observed image **g** is the original **f** convolved with a **degradation function h**
(motion blur, defocus, atmospheric turbulence) plus **additive noise η**. **Restoration is
the attempt to estimate f**, which is why it is **objective** — unlike enhancement, there
is a defined correct answer.

| Noise model | Appearance | Best removed by |
|---|---|---|
| **Gaussian** | general grain, from sensors and poor light | **averaging / Gaussian** filter |
| **Salt-and-pepper (impulse)** | random **black and white dots** | **median filter** |
| **Uniform** | evenly distributed | averaging |
| **Rayleigh / Gamma / Exponential** | range imaging, laser | specialised filters |
| **Periodic** | repeating **stripes or patterns** | **notch filter in the frequency domain** |

| Restoration filter | Note |
|---|---|
| **Inverse filter** | **F = G / H** — exact in theory, but **explodes wherever H is near zero**, massively amplifying noise |
| **Wiener (minimum mean square error)** | balances **inverse filtering against noise suppression**; needs the signal-to-noise ratio |
| **Constrained least squares** | needs only the noise variance |

**The inverse filter's failure is the examinable point:** dividing by very small values of
H multiplies the noise term enormously, so a mathematically perfect inverse produces a
useless image — which is precisely the problem the **Wiener filter** was designed to solve.

**Periodic noise is the one case where the frequency domain is clearly better**, because
regular stripes appear as a few isolated bright spots that a notch filter can simply remove.
Restoration runs the degradation model backwards — which is why you must know the model before you can restore.

### Limitations of these filters
They are not matched to human visual perception; they cannot handle **non-stationary** noise (noise whose statistics change across the image); and they struggle with **spatially variant** blur (blur that differs from region to region). Other restoration filters in the literature are constrained least squares (CLS) and the geometric mean filter *(from search summary)*.

### Common exam traps & quick MCQ facts
- Degradation model: `g = h * f + n`.
- Gaussian noise: sensor / electronic noise, poor light, high temperature.
- Salt-and-pepper = impulse noise; remove with the **median filter**.
- Rayleigh noise: range imaging. Erlang/exponential: laser imaging.
- Exponential noise is a special case of gamma with b = 1.
- Uniform noise: rarely real, used in simulations.
- Uniform variance = (b-a)^2 / 12; exponential mean = 1/a.
- Unipolar impulse noise: only Pa or only Pb is non-zero.
- Inverse filtering amplifies noise where H is small.
- Wiener = minimum mean square error filter.
- Wiener with no blur: `SNR / (1 + SNR)`.
- Enhancement is subjective; restoration is objective.

### How to answer the previous questions
- **"Name and explain noise models."** Write the degradation equation, then the six-row PDF table, one line on the source of each.
- **"Which filter removes salt-and-pepper noise?"** Median filter; show the small 3 x 3 example.
- **"Difference between enhancement and restoration."** Use the comparison table.
- **"Explain the inverse, pseudo inverse and Wiener filters."** Give each formula and the noise weakness; Wiener = optimal MSE.
- **"What are the limitations of restoration filters?"** Visual perception, non-stationary noise, spatially variant blur.

*Source (GfG): noise-models-in-digital-image-processing, types-of-restoration-filters, image-restoration-using-spatial-filtering (search summary), image-processing-algorithms-in-computer-vision, image-processing-techniques-types-applications — https://www.geeksforgeeks.org/computer-vision/noise-models-in-digital-image-processing/ , https://www.geeksforgeeks.org/computer-vision/types-of-restoration-filters/ , https://www.geeksforgeeks.org/computer-vision/image-processing-algorithms-in-computer-vision/ (the median-filter worked example is own working, not from GfG)*

## Image File Formats & File Size Calculation (0, 0)

**Why it may come:** the paper already asks what a raster image is and lists formats. "Difference between JPEG and PNG", "which format supports transparency / animation", and the image-size numerical are all natural follow-ups and are easy marks.

### Why file formats matter (simple idea)
A file format is the "container" that decides how pixel data is stored. Image formats determine how visual content is stored, displayed and shared. The choice affects quality, file size, loading speed and device compatibility. Two big questions decide everything: is it **lossy or lossless**, and is it **raster or vector**?

- **Lossless** — every pixel can be recovered exactly (PNG, GIF, TIFF, BMP).
- **Lossy** — some information is thrown away to get a smaller file (JPEG, lossy WebP).
- **Raster** — a grid of pixels; pixelates when enlarged.
- **Vector** — shapes and equations (lines, curves); stays sharp at any size.

### Comparison of the common formats
| Format | Compression | Colours | Transparency | Animation | Best use |
|---|---|---|---|---|---|
| **JPEG** | Lossy | Millions | No | No | Web photos, email, social media |
| **PNG** | Lossless | 16 million | Yes | No | Logos, UI elements, transparent backgrounds |
| **GIF** | Lossless | 256 | Yes | Yes | Animations, small web graphics |
| **TIFF** | Lossless | Millions | No | No | Professional printing, archiving |
| **BMP** | Lossless (usually uncompressed) | Millions | No | No | Legacy Windows applications |
| **WebP** | Lossy or lossless | Millions | Yes | Yes | Modern websites, performance |
| **HEIF** | Lossy or lossless | Millions | Yes | No | Mobile photography |
| **AVIF** | Lossy | Millions | Yes | Yes | Modern web, high quality |
| **RAW** | Lossless | Full sensor data | No | No | Professional photography, editing |
| **EPS / SVG** | Vector | Unlimited | N/A | No | Logos, print-ready design |

### The key distinctions
- **JPEG** (Joint Photographic Experts Group; `.jpg`, `.jpeg`) is lossy — "some data is lost but that loss is very less". It handles millions of colours, so it is the right choice for photographs, but it is poor for transparency and for crisp edges such as text.
- **PNG** (Portable Network Graphics) is lossless and was designed to **replace GIF**, because GIF supports only 256 colours while PNG supports 16 million. PNG keeps transparency, so it is right for logos, icons and screenshots. "Retains all the image data and quality without losing any details."
- **GIF** is lossless, small, and the only one of the classic three that supports **animation**. Its 256-colour limit rules it out for detailed pictures.
- **TIFF** stores image data without losing anything and typically performs no compression at all ("no compression, highest image quality"). Quality is high, size is large — used in professional printing and archiving.
- **BMP** (bitmap) was developed by Microsoft for Windows; usually uncompressed, so files are large.
- **WebP** was created by Google to replace JPEG-style formats; **AVIF** compresses better than both WebP and JPEG. Both speed up websites without visible loss.
- **HEIF** can store multiple images in one file (bursts, Live Photos) — popular on phones.
- **RAW** holds the maximum sensor data, like a digital negative, for professional editing.
- **Vector formats (EPS, SVG)** "scale infinitely without quality loss"; every raster format above pixelates when enlarged.

### JPEG vs PNG (the favourite comparison)
| Aspect | JPEG | PNG |
|---|---|---|
| Full name | Joint Photographic Experts Group | Portable Network Graphics |
| Compression | Lossy | Lossless |
| Data loss | Yes | No |
| File size | Generally smaller | Larger |
| Transparency | Not supported | Supported |
| Extension | .jpg, .jpeg | .png |
| Primary use | Photography | Graphics, logos, text, icons |

Formats that support transparency: **PNG, SVG, WebP, GIF**. JPEG shows a solid background.

### File size calculation
An uncompressed raster image's size follows directly from its resolution and bit depth:

```
   Size (bits)  = width x height x bit-depth
   Size (bytes) = width x height x bit-depth / 8
```
Bit depth = bits per pixel: 1 for black/white, 8 for grayscale, 24 for true colour (8 each for R, G, B).

GfG's own example confirms it: a **1000 × 1000 black-and-white image = 8 million bits** (that is 1000 × 1000 × 8).

Worked examples *(arithmetic worked out here, formula from GfG's example)*:
```
   1. 1920 x 1080, 24-bit colour  = 1920 x 1080 x 24 / 8
                                  = 6,220,800 bytes  ~= 6 MB

   2. 640 x 480, 8-bit grayscale  = 640 x 480 x 8 / 8
                                  = 307,200 bytes   ~= 300 KB

   3. 800 x 600, 1-bit binary     = 800 x 600 x 1 / 8
                                  = 60,000 bytes    ~= 58.6 KB

   4. Number of colours for n bits = 2^n   (8 bits -> 256, 24 bits -> 16,777,216)
```
Compression ratio (own working): `ratio = original size / compressed size`. If the 6.2 MB image becomes a 620 KB JPEG, the ratio is about 10 : 1.

| Format | Type | Colours | Transparency | Animation | Best for |
|---|---|---|---|---|---|
| **JPEG/JPG** | **lossy** | 16.7 M | **no** | no | **photographs** |
| **PNG** | **lossless** | 16.7 M | **yes (alpha)** | no | **logos, screenshots, graphics with text** |
| **GIF** | lossless | **only 256** | yes (1-bit) | **yes** | simple animations, small icons |
| **BMP** | **uncompressed** | 16.7 M | no | no | raw storage — **very large** |
| **TIFF** | either | high | yes | multi-page | **printing, archiving, medical** |
| **WebP / AVIF** | both | 16.7 M | yes | yes | **modern web** — smaller than JPEG at equal quality |
| **SVG** | **vector** | — | yes | yes | logos, icons — **scales infinitely** |

**The choice rule examiners want: JPEG for photographs, PNG for anything with sharp edges,
text or transparency.** Saving a screenshot as JPEG produces visible ringing around the
letters, because lossy compression is designed for smooth tonal variation, not hard edges.
And **GIF's 256-colour limit** is why photographs look posterised in it.

**The file-size calculation** is the standard numerical:
> **size = width × height × bit depth ÷ 8 bytes** (uncompressed)

**Worked example:** **1024 × 768** at **24-bit** colour =
1024 × 768 × 3 bytes = **2,359,296 bytes ≈ 2.25 MB** uncompressed. As a JPEG at ordinary
quality it might be **200-300 KB** — roughly a **10:1** ratio.

**Compression ratio = original size ÷ compressed size**, and the repeated-save caution is
worth stating: **every re-save of a JPEG re-quantizes and loses more**, so editing should be
done in a lossless format and exported to JPEG once at the end.
The first question about any format is always the same: does it throw information away, and does it keep an alpha channel?

### Quick exam rules
- Photograph on the web → **JPEG** (or WebP).
- Logo, icon, screenshot, anything needing transparency → **PNG**.
- Small animation → **GIF**.
- Print or archive master → **TIFF** or **RAW**.
- Anything that must scale (logo on a billboard and on a card) → **SVG / EPS**, a vector format.

### Common exam traps & quick MCQ facts
- JPEG = lossy; PNG, GIF, TIFF, BMP = lossless.
- PNG supports up to **16 million** colours; GIF only **256**.
- GIF is the classic format that supports **animation** (WebP and AVIF do too).
- PNG was made to replace GIF.
- TIFF: no compression, highest quality, large size.
- BMP: developed by Microsoft for Windows.
- WebP: created by Google.
- JPEG does not support transparency.
- Vector formats: SVG, EPS — no quality loss on scaling.
- Size in bytes = width × height × bits per pixel / 8.
- 24-bit colour = 16,777,216 colours (2^24).

### How to answer the previous questions
- **"JPEG vs PNG."** Use the comparison table: lossy vs lossless, size, transparency, use.
- **"Which format supports transparency / animation?"** PNG, SVG, WebP, GIF for transparency; GIF (and WebP, AVIF) for animation.
- **"List image formats with features."** Reproduce the main table, one line each.
- **"Compute the file size of an image."** Multiply width × height × bit depth, divide by 8, convert to KB/MB (divide by 1024).
- **"Lossy vs lossless."** Define both and give examples from the table.
- **"Raster vs vector."** Pixels vs mathematical shapes; scaling behaviour.

*Source (GfG): image-formats, difference-between-jpeg-and-png, difference-between-jpeg-and-gif, difference-between-png-and-gif (search summary), what-is-image-compression — https://www.geeksforgeeks.org/techtips/image-formats/ , https://www.geeksforgeeks.org/computer-graphics/difference-between-jpeg-and-png/ (worked file-size examples 2-4 and the compression ratio are own working, not from GfG)*

## Image Resizing, Interpolation & Geometric Transformations (0, 0)

**Why it may come:** the paper already makes the point that raster images pixelate when enlarged. The natural next question is *how* resizing is actually done, and nearest-neighbour vs bilinear vs bicubic is a clean three-point comparison answer.

### Geometric transformations
A geometric transformation changes **where** pixels are, not what colour they are. The usual ones are:
- **Translation** — shifting the image.
- **Rotation** — turning it about a point. "The rotation of an image is a geometric transformation."
- **Scaling** — making it bigger or smaller (resizing).
- **Flipping** — mirroring it, horizontally or vertically.
- **Cropping** — keeping a part of it.

Coordinate formulas *(own working, not from GfG)*:
```
   Translation : x' = x + tx,         y' = y + ty
   Scaling     : x' = sx * x,         y' = sy * y
   Rotation    : x' = x cos(t) - y sin(t)
                 y' = x sin(t) + y cos(t)
```
Example: rotating point (1, 0) by 90 degrees gives x' = 0, y' = 1.

These are also the core operations of **image augmentation**, where a dataset is enlarged by producing rotated, flipped, scaled and cropped copies of the training images, along with colour adjustments (brightness, contrast, saturation, hue) and added random noise.

The problem in every one of them is the same: after the transformation, a destination pixel usually lands **between** source pixels. Its value must be guessed. That guessing is **interpolation**. Two ways to map: *forward mapping* (push each source pixel to the output; leaves holes) and *backward mapping* (for each output pixel, look back into the source; no holes — preferred) *(own working, not from GfG)*.

### The three interpolation methods
**1. Nearest neighbour**
- "Pixel coordinates are simply rounded to the nearest integer value" — take the colour of the closest source pixel.
- **Fastest**, lowest computation.
- Result is **blocky**; it produces "mosaic and saw tooth phenomena" — visible staircase edges.

**2. Bilinear**
- "An extension of linear interpolation to a two-dimensional space" — approximates the value by sampling the **4 nearest** grid points and taking their weighted average.
- Linear interpolation is applied first in the x direction, then in the y direction.
- Gives "a more gradual change of pixel values as opposed to nearest-neighbor interpolation; there are fewer sharp corners, fewer pivot points".
- Middle ground on both speed and quality. Weakness: it **blurs** edges and fine detail.

**3. Bicubic**
- Goes one step further: "considering the closest 4x4 neighborhood of known pixels — for a complete of 16 pixels".
- Nearer pixels get **higher weights** than farther ones.
- **Highest quality** for photographic images, and the slowest of the three.

| Method | Pixels used | Speed | Quality |
|---|---|---|---|
| Nearest neighbour | 1 | Fastest | Blocky, staircase edges |
| Bilinear | 4 | Medium | Smooth, slightly soft |
| Bicubic | 16 | Slowest | Best for photographs |

### Bilinear formula and a worked example
For a new pixel with fractional offsets `xdiff` and `ydiff` inside a cell whose four corners are A (top-left), B (top-right), C (bottom-left), D (bottom-right):
```
   New = A(1 - xdiff)(1 - ydiff) + B(xdiff)(1 - ydiff)
       + C(ydiff)(1 - xdiff)      + D(xdiff)(ydiff)
```
**Example** *(numbers are own working; formula from GfG's search summary)*: A = 10, B = 20, C = 30, D = 40, xdiff = 0.5, ydiff = 0.5.
```
   New = 10(0.5)(0.5) + 20(0.5)(0.5) + 30(0.5)(0.5) + 40(0.5)(0.5)
       = 2.5 + 5 + 7.5 + 10
       = 25
```
The point is dead-centre, so the result is the plain average of the four corners. If xdiff = 0.25 and ydiff = 0: New = 10(0.75) + 20(0.25) = 12.5 (it leans towards A).

Nearest neighbour for the same point would simply copy one corner value (for example 10 or 40), which is why edges look jagged.

### Bilinear vs nearest neighbour (GfG)
| Feature | Bilinear | Nearest neighbour |
|---|---|---|
| Pixels used | Four closest | Single nearest |
| Output | Smooth, continuous | Blocky, jagged |
| Cost | More work | Very simple, fast |
| Blurring | Slight | None, sharp transitions |
| Edges | Smoothed | Stair-step effect |
| Accuracy | Higher | Lower |

**When an image is resized or rotated, the new pixel positions almost never land exactly on
old ones — so a value must be interpolated** from the neighbours.

| Method | Uses | Speed | Quality |
|---|---|---|---|
| **Nearest neighbour** | the **1 closest** pixel | **fastest** | **blocky/jagged**, but **preserves exact values** |
| **Bilinear** | a weighted average of the **4** surrounding pixels | medium | smooth, slightly soft |
| **Bicubic** | a weighted average of the **16** surrounding pixels | slowest | **best** — sharpest and smoothest |

**Nearest neighbour is not simply the worst option** — that nuance earns marks. Because it
**copies values without inventing new ones**, it is the correct choice for **label maps,
segmentation masks and categorical data**, where averaging two class numbers would produce
a meaningless third class. It is also used deliberately for pixel art.

**Geometric transformations** and what each preserves:

| Transformation | Preserves |
|---|---|
| **Translation** (shift) | everything but position |
| **Rotation** | shape and size |
| **Scaling** | shape, not size |
| **Shear** | area, not angles |
| **Affine** (combination of the above) | **straight lines and parallelism** |
| **Perspective / projective** | straight lines only — **not** parallelism |

All are expressed as **matrix multiplications** using **homogeneous coordinates**, which is
what lets translation — otherwise an addition — be folded into the same 3×3 matrix and
several transformations be **composed into one**.

**Forward vs inverse mapping** is the implementation detail: mapping source → destination
leaves **holes**, so real code iterates over the **destination** pixels and maps **back** to
the source, interpolating there. **Upsampling cannot restore detail that was never
captured** — it only makes a smoother guess.
Interpolation never adds real detail — it only decides how convincingly the missing values are invented.

### Code (OpenCV, GfG)
```python
import cv2
nn       = cv2.resize(image, (800, 600), interpolation=cv2.INTER_NEAREST)
bilinear = cv2.resize(image, (800, 600), interpolation=cv2.INTER_LINEAR)
bicubic  = cv2.resize(image, (800, 600), interpolation=cv2.INTER_CUBIC)
```
Line by line: `cv2.resize` changes the image to the target size; the `interpolation` flag chooses the method. Rotation uses `cv2.getRotationMatrix2D((cols/2, rows/2), 45, 1)` then `cv2.warpAffine`; flipping uses `cv2.flip(image, 1)` for horizontal.

### Image normalization (the other half of resizing work)
Before an image goes into a model it is usually rescaled in value as well as in size:
- **Min-Max scaling** — `(x - min) / (max - min)`, puts values in the range [0, 1]. Example: pixel 100 in an image with min 0, max 200 gives 0.5.
- **Z-score normalization** — `(x - mean) / standard_deviation`, giving mean 0 and standard deviation 1.
- **Histogram equalization** — spreads frequent intensity values to enhance contrast.

### Binarization
Turning a grayscale image into black and white:
- **Global thresholding** — one threshold for the whole image; **Otsu's method** finds it automatically. Best for uniform lighting.
- **Adaptive thresholding** — region-specific thresholds, needed when illumination varies across the picture.

### Why this matters
Up-sampling can never recover lost information. Enlarging a small raster image only spreads the existing pixels further apart and fills the gaps with guesses — which is exactly why vector graphics scale perfectly and raster graphics do not.

### Advantages and limitations of bilinear (GfG)
Advantages: smoother results, simple and efficient for real-time use, widely applicable (image processing, graphics, GIS). Limitations: blurs high-frequency regions and edges, lower accuracy than bicubic, can lose fine detail. Applications: resizing, rotation, texture mapping in 3-D graphics, zooming.

### Common exam traps & quick MCQ facts
- Nearest neighbour: 1 pixel, fastest, blocky (staircase / mosaic).
- Bilinear: 4 pixels, weighted average, smoother, a bit blurry.
- Bicubic: 4 x 4 = 16 pixels, nearer pixels weigh more, best quality, slowest.
- OpenCV flags: INTER_NEAREST, INTER_LINEAR, INTER_CUBIC.
- Geometric transformations move pixels; they do not change colour.
- Augmentation = rotate, flip, scale, crop + colour changes + noise.
- Min-Max range is [0, 1]; Z-score gives mean 0, std 1.
- Otsu = automatic global threshold; adaptive = local thresholds.
- Enlarging a raster image cannot add real detail.
- Vector graphics scale without loss; raster graphics pixelate.

### How to answer the previous questions
- **"Explain nearest neighbour, bilinear and bicubic interpolation."** Three short paragraphs plus the comparison table (1 / 4 / 16 pixels).
- **"Compute a bilinear value."** Use the four-term formula with the given corner values and offsets.
- **"Why do images pixelate when enlarged?"** Raster = fixed pixels; interpolation only guesses; vector scales fine.
- **"What are geometric transformations?"** List translation, rotation, scaling, flipping, cropping; mention coordinate formulas.
- **"What is image augmentation / normalization?"** Use the sections above.

*Source (GfG): image-processing-algorithms-in-computer-vision, python-opencv-bicubic-interpolation-for-resizing-image, what-is-bilinear-interpolation — https://www.geeksforgeeks.org/computer-vision/image-processing-algorithms-in-computer-vision/ , https://www.geeksforgeeks.org/maths/what-is-bilinear-interpolation/ (coordinate formulas, forward/backward mapping and the numeric examples are own working, not from GfG)*

## CNN & Deep Learning for Images (0, 0)

**Why it may come:** modern IT papers mix AI into every subject, and step 10 of the fundamental steps explicitly names deep convolutional neural networks as the modern classification method. A short "what is a CNN and what are its layers" answer covers it.

### Why CNNs for images (simple idea first)
A normal neural network treats an image as one long list of numbers and forgets which pixel was next to which. A CNN keeps the neighbourhood. CNNs are "neural network architectures inspired by the human visual system, designed to process image data by capturing spatial relationships between pixels".

Real-life analogy: to recognise a face you first notice small things (edges, curves), then bigger parts (eye, nose), then the whole face. A CNN builds the same hierarchy automatically.

CNNs excel at: learning hierarchical features from edges to complex objects; capturing spatial patterns through convolution; detecting objects regardless of position; and reducing computation by focusing on local regions.

The big gain: they "automatically learn important features from images, videos or audio without manual extraction". Classical image processing needs a human to design an edge detector or a texture descriptor; a CNN learns the equivalent filters from data.

### The layers (GfG)
| Layer | What it does |
|---|---|
| **Input layer** | Takes the raw image as a 3-D volume (width × height × depth), keeping the spatial structure. Example: 32 × 32 × 3 for an RGB image |
| **Convolutional layer** | "Applies a set of learnable filters (kernels) that slide over the image and compute the dot product between the filter weights and corresponding image patches". Example: 12 filters give a 32 × 32 × 12 output |
| **Activation layer** | Adds non-linearity element by element — ReLU, Tanh, Leaky ReLU — so the network can learn patterns beyond straight lines. Size unchanged |
| **Pooling layer** | "Reduces width and height while keeping depth unchanged" — max pooling or average pooling; speeds up computation and reduces overfitting. Example: 2 × 2 max pool, stride 2: 32 × 32 × 12 becomes 16 × 16 × 12 |
| **Flattening** | Turns the multi-dimensional feature maps into a 1-D vector. Example: 16 × 16 × 12 becomes 3,072 values |
| **Fully connected layer** | High-level reasoning on the extracted features; produces class scores |
| **Output layer** | Sigmoid for two classes, Softmax for many classes, turning scores into probabilities |

### The convolution operation, step by step
A small filter — typically 2×2, 3×3 or 5×5 — slides across the input with a chosen **stride**.
1. Place the filter over an image patch.
2. Multiply element by element ("element-wise multiplication with the image patch").
3. Add all the products into one number.
4. Slide by the stride and repeat. The grid of results is a **feature map**.

Multiple filters capture different features. The process keeps spatial relationships while using far fewer learnable parameters than a fully connected network.

**Worked example** *(own working, not from GfG)*: patch `[[1,2],[3,4]]` and filter `[[1,0],[0,1]]`. Products: 1x1 + 2x0 + 3x0 + 4x1 = 1 + 4 = **5**.

**Output size** *(formula not from GfG)*:
```
   output = (W - F + 2P) / S + 1

   W = input size, F = filter size, P = padding, S = stride
```
Example: W = 32, F = 3, P = 1, S = 1 gives (32 - 3 + 2)/1 + 1 = **32** (same size, called "same" padding). Example 2: W = 7, F = 3, P = 0, S = 2 gives (7 - 3)/2 + 1 = **3**.

Early layers learn **edges**; middle layers learn **textures and shapes**; deep layers learn whole object parts. This is the same hierarchy that classical image processing builds by hand with Sobel masks and morphological operators.

### Edge-detecting kernel (GfG code idea)
GfG's example uses the Laplacian-style kernel:
```
   -1 -1 -1
   -1  8 -1
   -1 -1 -1
```
Applied as a convolution (`tf.nn.conv2d`, stride 1, padding SAME), it highlights edges. Then ReLU keeps positive values, max pooling (2 × 2, stride 2) shrinks the map, Flatten gives a vector (in GfG's run on a 300 × 300 image: 22,500 values), and a Dense layer with 64 units and ReLU produces a (1, 64) output. This pipeline is the same one the diagram shows.

![A CNN pipeline: an input image passes through repeated convolution-plus-ReLU and pooling stages producing feature maps, is flattened, and goes through a fully connected layer to produce class probabilities](images/cnn-working-gfg.webp)

*A CNN read left to right, in its two labelled halves. **Feature extraction** is the repeated pattern **convolution → ReLU → pooling**. A **convolution** slides a small **filter/kernel** over the image and produces a **feature map** that responds to one pattern — an edge, a corner, later a texture or a face part; the deeper you go, the more abstract the features become. **ReLU** adds the non-linearity. **Pooling (usually max pooling)** shrinks each feature map, which cuts computation and gives **translation invariance** — the object is recognised wherever it appears in the frame. Then **classification**: the final maps are **flattened** into a vector and passed through **fully connected layers** and a softmax to give a probability per class (0.3, 0.1, 0.2, 0.9 here). The reason CNNs beat plain neural networks on images is **parameter sharing** — the same filter is reused across the whole image, so a CNN needs **far fewer weights** than a fully connected network on the same pixels, which would need one weight per pixel per neuron. Terms that get asked: **stride** (how far the filter moves), **padding** (keeping the output size), **filter/kernel size**, and the fact that **CNNs are for spatial data (images) while RNNs/LSTMs are for sequential data (text, speech, time series)**. (Diagram: GeeksforGeeks, "Introduction to Convolution Neural Network".)*
Convolution extracts features, pooling shrinks them, the dense layers decide what the picture is.

### Pooling example (own working, not from GfG)
Max pooling 2 × 2, stride 2 on
```
   1 3 | 2 4
   5 6 | 1 0
   ----+----
   7 2 | 9 8
   3 1 | 4 5
```
gives `[[6, 4], [7, 9]]` — the largest value from each 2 × 2 block. Average pooling would give the mean of each block instead.

### Well-known architectures
**AlexNet**, **VGG-16**, **GoogLeNet / Inception**, **ResNet** (residual connections that allow very deep networks), and **ConvNeXt**. For segmentation: **U-Net**, **FCN**, **SegNet**, **Mask R-CNN**.

### What CNNs are used for
Image classification, object detection, image segmentation, face recognition, medical image analysis, and autonomous driving.

### CNN vs classical image processing
| Point | Classical | CNN |
|---|---|---|
| Features | Hand-designed (Sobel, histogram) | Learned from data |
| Data needed | Little | A lot of labelled data |
| Interpretability | High | Low (black box) |
| Accuracy on complex tasks | Limited | High |

### Advantages
- Learn features automatically, no manual feature engineering.
- Capture spatial patterns — edges, shapes, textures — efficiently.
- High accuracy on large datasets.
- Fairly robust to translation, rotation and scaling.
- End-to-end training, so the pipeline stays simple.

### Limitations
- Training is computationally heavy and needs a lot of memory.
- Overfits easily when data is limited or regularisation is weak.
- Needs large **labelled** datasets, which are expensive to build.
- Learned features are hard to interpret — the black-box problem.
- Sensitive to adversarial examples and to noise.

### Common exam traps & quick MCQ facts
- CNN layers in order: input, convolution, activation, pooling, flatten, fully connected, output.
- Convolution layer = learnable filters (kernels); output = feature maps.
- Typical kernel sizes: 2×2, 3×3, 5×5.
- ReLU, Tanh, Leaky ReLU are activations; they add non-linearity.
- Pooling reduces width and height, not depth.
- Max pooling 2 × 2, stride 2 halves each spatial size.
- Sigmoid for binary output; Softmax for multi-class.
- Flatten converts feature maps to a 1-D vector.
- ResNet uses residual connections; U-Net is for segmentation.
- CNNs learn features automatically; classical methods need hand-made features.
- Main weaknesses: heavy computation, needs labelled data, overfitting, black box.

### How to answer the previous questions
- **"What is a CNN? Explain its layers."** Definition, then the seven-row layer table and the flowchart.
- **"How does convolution work?"** Four steps above plus the small numeric example.
- **"Role of pooling / activation?"** Pooling shrinks and reduces overfitting; activation adds non-linearity.
- **"Advantages and limitations of CNN."** Use the two lists.
- **"Applications / famous architectures."** Classification, detection, segmentation, medical, driving; AlexNet, VGG, ResNet, U-Net.
- **"Compute the output size."** `(W - F + 2P)/S + 1`.

*Source (GfG): introduction-convolution-neural-network, how-do-convolutional-neural-networks-cnns-work, convolutional-neural-network-cnn-in-machine-learning (search summary), image-segmentation-techniques-and-applications — https://www.geeksforgeeks.org/machine-learning/introduction-convolution-neural-network/ (output-size formula, numeric convolution and pooling examples, and the comparison table are own working, not from GfG)*
