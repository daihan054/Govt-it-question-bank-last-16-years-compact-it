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

### Two words you must define first
- **Pixel** — "a physical point in a picture. A pixel is simply the smallest addressable element of a picture represented on a screen." Pixel is short for *picture element*.
- **Bitmap** — "a mapping from some domain (for example, a range of integers) to bits, that is, values which are zero or one." A **pixmap** is the same idea but keeps more than one bit per pixel, so it can hold colour.

### Raster graphics (bitmap graphics)
- A raster image is a grid of tiny dots called pixels. Each pixel holds its own colour value. Together they make the picture, like a mosaic made of coloured tiles.
- Most images you see — camera photos, website pictures, screenshots, social media graphics — are raster.
- **Size grows fast.** GfG's own example: a 640 × 480 image needs data for **307,200 pixels**. Bigger image, more disk space.
- **Scaling.** Making it smaller is easy. Making it bigger is the problem — the fixed pixels are stretched and the picture "can look blurry or pixelated". This is called **pixelation**.
- **Storage.** The image plane is cut into cells (tessellation), one value per cell, and written out in **row-major order** — left to right, row after row. Compression algorithms are then used to cut the file size.
- **File extensions:** `.BMP`, `.TIF`, `.GIF`, `.JPG` (PNG also).
- **3-D raster** graphics are used in video games and in medical machines such as MRI scanners.

**Good points (GfG):** looks realistic, captures fine detail and texture; rules the web because screens are pixel devices; easy to edit in Photoshop-type tools; shows millions of colours with smooth gradients.
**Weak point:** it loses quality when enlarged, so it is poor where scalability and text sharpness matter.

### Vector graphics
- A vector image is made by "sequential commands or mathematical statements or programs which place lines or shapes in a 2-D or 3-D environment".
- Each object is a point, line, curve or polygon with its own coordinates, colour and thickness.
- Because the shapes are **mathematical curves**, the picture is redrawn from the equations every time. So it prints crisp at **any enlargement** — no pixelation.
- It stores only a few points and their relationships, so files are **much smaller** than the same raster image.
- **File extensions:** `SVG`, `EPS`, `PDF`, `AI`, `DXF` (CDR also).

### Converting between them
| Direction | What happens |
|---|---|
| Vector → Raster (rasterising) | Needed for printing and for showing on screen. The chosen resolution decides the output file size. Generally straightforward. |
| Raster → Vector (image tracing / vectorisation) | File size drops a lot, but the tracing only *approximates* the shapes, so quality is reduced. An exact conversion is **not possible**. |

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

- **Engineering and architecture** — designing cars, electro-mechanical and electronic parts such as gears and bolts.
- **Computer art** — paint and drawing programs such as MS Paint.
- **Presentation graphics** — bar charts and line graphs that summarise financial, statistical, scientific or economic data.
- **Entertainment** — motion pictures, music videos, television, gaming.
- **Education and training** — explaining complex systems; flight and ship simulators for pilots and captains.
- **Visualization** — studying trends and patterns, for example analysing satellite imagery.
- **Interactive graphics** — "a two-way communication concept between users and computers", so the picture updates live from user input.

### Which one to choose
- **Raster** for rich, detailed images with real colour depth — photographs.
- **Vector** for scalable designs that must stay clear — logos, icons, text.
- In real work both are mixed: an advertisement uses vector for the logo and text, raster for the photograph.

```mermaid
flowchart LR
    A["Digital image"] --> B["Raster: grid of pixels"]
    A --> C["Vector: maths paths"]
    B --> D["Photos, scans, web"]
    C --> E["Logos, CAD, text"]
    B -.->|"enlarge"| F["Pixelation"]
    C -.->|"enlarge"| G["Stays sharp"]
```
Raster keeps the picture, vector keeps the instructions — that one difference explains every other row of the table.

*Source (GfG): vector-vs-raster-graphics, raster-graphics, introduction-to-computer-graphics — https://www.geeksforgeeks.org/computer-graphics/vector-vs-raster-graphics/*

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

```mermaid
flowchart LR
    S["Scene colour"] --> R["RGB (additive, screens)"]
    S --> C["CMY / CMYK (subtractive, printers)"]
    S --> H["HSV (how people see colour)"]
    S --> Y["YIQ / YCbCr (TV, compression)"]
    R -->|"C=1-R, M=1-G, Y=1-B"| C
```
Every model describes the same colour; the model is chosen by the *device* that has to reproduce it.

**Exam facts worth keeping**
- RGB is additive and starts from black; CMY is subtractive and starts from white.
- Cyan is the negative of red, magenta of green, yellow of blue.
- K in CMYK stands for **Key**, the black plate.
- A design that looks bright on an RGB monitor prints duller, because the CMYK ink range is smaller than the RGB screen range *(not from GfG)*.

*Source (GfG): difference-between-rgb-cmyk-hsv-and-yiq-color-models, computer-graphics-the-rgb-color-model, python-cmy-and-cmyk-color-models, jpeg-full-form — https://www.geeksforgeeks.org/computer-graphics/difference-between-rgb-cmyk-hsv-and-yiq-color-models/*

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

```mermaid
flowchart LR
    A["Input image f(x,y)"] --> B["2-D FFT -> F(u,v)"]
    B --> C["Multiply by H(u,v)"]
    C --> D["Inverse FFT"]
    D --> E["Sharpened image g(x,y)"]
```
The whole method is: go to the frequency domain, multiply by a mask, come back.

### Gaussian high pass filter
A third choice, `H(u,v) = 1 - e^(-D(u,v)^2 / 2D0^2)`, has **no ringing at all** but cuts less sharply. Butterworth sits between ideal and Gaussian, which is why it is the usual practical choice *(Gaussian formula not from GfG)*.

### Points that come up in exams
- High pass = sharpening; low pass = smoothing. Never mix these up.
- Ringing is the reason the ideal filter is not used in practice.
- Because `H = 0` at the centre, a pure high-pass output loses average brightness and looks dark. A **high-frequency emphasis** filter, `H'(u,v) = a + b·H(u,v)`, adds some low frequency back *(not from GfG)*.
- Uses: sharpening and edge enhancement, removing slow illumination change, medical and satellite image enhancement.

*Source (GfG): matlab-butterworth-highpass-filter-in-image-processing, frequency-domain-filters-and-its-types, matlab-ideal-highpass-filter-in-image-processing, fast-fourier-transform-in-image-processing — https://www.geeksforgeeks.org/computer-graphics/matlab-butterworth-highpass-filter-in-image-processing/*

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

```mermaid
flowchart LR
    A["Input image"] --> B["1. Gaussian smoothing"]
    B --> C["2. Gradient magnitude and direction"]
    C --> D["3. Non-maximum suppression"]
    D --> E["4. Double thresholding"]
    E --> F["5. Hysteresis tracking"]
    F --> G["Thin, connected edges"]
```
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

*Source (GfG): comprehensive-guide-to-edge-detection-algorithms, sobel-edge-detection-vs-canny-edge-detection-in-computer-vision, image-processing-algorithms-in-computer-vision — https://www.geeksforgeeks.org/computer-vision/comprehensive-guide-to-edge-detection-algorithms/*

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

```mermaid
flowchart LR
    I["Binary image + structuring element"] --> E["Erosion: objects shrink"]
    I --> D["Dilation: objects grow"]
    E --> O["Opening = erode then dilate"]
    D --> C["Closing = dilate then erode"]
    O --> R1["Removes small objects"]
    C --> R2["Fills small holes"]
```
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

*Source (GfG): different-morphological-operations-in-image-processing, difference-between-opening-and-closing-in-digital-image-processing, image-processing-techniques-types-applications — https://www.geeksforgeeks.org/computer-vision/different-morphological-operations-in-image-processing/*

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

```mermaid
flowchart LR
    A["Continuous scene f(x,y)"] --> B["Sensor: analog signal"]
    B --> C["Sampling: grid of points"]
    C --> D["Quantization: fixed grey levels"]
    D --> E["Digital image (pixels)"]
```
Sampling fixes *where* the values are taken, quantization fixes *how finely* each value is written down.

### Levels of processing
GfG groups all image work into three levels:
- **Low level** — preprocessing, enhancement, restoration, sharpening. Input is an image, output is an image.
- **Mid level** — segmentation, classification, object identification. Input is an image, output is a set of attributes.
- **High level** — making sense of the recognised objects; this is computer vision.

*Source (GfG): fundamental-steps-in-digital-image-processing, difference-between-image-sampling-and-quantization, what-is-image-compression, spatial-resolution-down-sampling-and-up-sampling-in-image-processing (search summary) — https://www.geeksforgeeks.org/computer-graphics/difference-between-image-sampling-and-quantization/*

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

```mermaid
flowchart LR
    A["1. Acquisition"] --> B["2. Enhancement"]
    B --> C["3. Restoration"]
    C --> D["4. Colour processing"]
    D --> E["5. Wavelets"]
    E --> F["6. Compression"]
    F --> G["7. Morphology"]
    G --> H["8. Segmentation"]
    H --> I["9. Feature extraction"]
    I --> J["10. Classification"]
```
The first seven steps take an image in and give an image out; the last three turn an image into information.

### Enhancement vs restoration — the usual trick question
| Point | Enhancement | Restoration |
|---|---|---|
| Goal | Make the image look better for a purpose | Recover the original image |
| Basis | Subjective, no model needed | Objective, needs a degradation model |
| Example | Histogram equalization, sharpening | Inverse filter, Wiener filter, deblurring |

### Applications GfG lists
Medical imaging (X-ray, MRI, ultrasound); satellite and infrared astronomy imaging; biometric forensics (fingerprints, retina scans); manufacturing defect detection; microprocessor circuit board inspection; licence plate recognition for surveillance; social media beautification filters; deep-learning image classification.

*Source (GfG): fundamental-steps-in-digital-image-processing, image-processing-techniques-types-applications — https://www.geeksforgeeks.org/electronics-engineering/fundamental-steps-in-digital-image-processing/*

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

```mermaid
flowchart LR
    A["Input image"] --> B["Histogram h(r)"]
    B --> C["Normalise -> p(r)"]
    C --> D["CDF"]
    D --> E["s = (L-1) x CDF"]
    E --> F["Equalised image"]
```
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

*Source (GfG): histogram-equalization-in-digital-image-processing, histogram-of-an-image, gray-level-transformation, histograms-equalization-opencv (search summary) — https://www.geeksforgeeks.org/computer-graphics/histogram-equalization-in-digital-image-processing/*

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

```mermaid
flowchart LR
    A["Image"] --> B["Slide a 3x3 kernel"]
    B --> C["Averaging -> smoothing"]
    B --> D["Median -> impulse noise removal"]
    B --> E["Laplacian -> sharpening"]
```
One mechanism, three results — everything depends on what the kernel computes.

### Applications, advantages, limitations
- **Uses:** medical imaging, satellite imagery, and preprocessing before segmentation or object detection in computer vision.
- **Advantages:** "simple and easy to implement" and "effective for reducing noise".
- **Limitations:** averaging blurs fine detail; median costs more processing; too much smoothing of any kind destroys sharpness and clarity.

*Source (GfG): spatial-filters-averaging-filter-and-median-filter-in-image-processing, image-processing-algorithms-in-computer-vision, image-restoration-using-spatial-filtering (search summary) — https://www.geeksforgeeks.org/spatial-filters-averaging-filter-and-median-filter-in-image-processing/*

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

```mermaid
flowchart LR
    A["Original image"] --> B["Transform (DCT)"]
    B --> C["Quantization (lossy)"]
    C --> D["Symbol encoding (Huffman / RLE)"]
    D --> E["Compressed file"]
```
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

*Source (GfG): what-is-image-compression, jpeg-full-form, fundamental-steps-in-digital-image-processing, image-formats — https://www.geeksforgeeks.org/what-is-image-compression/*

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

```mermaid
flowchart LR
    A["Image"] --> B["Similarity based"]
    A --> C["Discontinuity based"]
    B --> D["Thresholding / Otsu"]
    B --> E["Region growing, clustering"]
    C --> F["Edge detection"]
    C --> G["Watershed"]
```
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

*Source (GfG): image-segmentation-techniques-and-applications, thresholding-based-image-segmentation, region-and-edge-based-segmentaion (search summary) — https://www.geeksforgeeks.org/computer-vision/image-segmentation-techniques-and-applications/*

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

```mermaid
flowchart LR
    R["Input intensity r"] --> N["Negative: s = L-1-r"]
    R --> L["Log: s = c log(1+r)"]
    R --> P["Power law: s = c r^gamma"]
    R --> C["Contrast stretch / slicing"]
    N --> O["Output intensity s"]
    L --> O
    P --> O
    C --> O
```
Every gray level transformation is just a different curve mapping input intensity to output intensity.

### Advantages and disadvantages
**Advantages:** improves visibility, clarifies detail, makes later analysis easier, and the point operations are cheap.
**Disadvantages:** may amplify noise and artifacts; the "right" setting is subjective, so results are inconsistent between operators.

*Source (GfG): gray-level-transformation, histogram-equalization-in-digital-image-processing, image-processing-techniques-types-applications — https://www.geeksforgeeks.org/electronics-engineering/gray-level-transformation/*

## Fourier Transform & the Frequency Domain (0, 0)

**Why it may come:** the Butterworth filter question already assumes the Fourier transform. A direct "what is the frequency domain / why FFT" question is the obvious next step, and the O(N log N) fact is a common MCQ.

### Spatial domain vs frequency domain
- **Spatial domain** "represents an image using pixel values."
- **Frequency domain** "represents an image using intensity variation patterns."

| Frequency | What it corresponds to |
|---|---|
| **Low frequency** | Smooth regions, gradual intensity changes, background |
| **High frequency** | Edges, fine details, sharp transitions, noise |

This is the single fact that explains all frequency filtering: cut the highs → the image blurs; cut the lows → the image sharpens.

### DFT and FFT
- The **Discrete Fourier Transform (DFT)** converts a discrete signal from the time/space domain into the frequency domain, expressing it as a combination of **sinusoidal frequency components**.
- The **Fast Fourier Transform (FFT)** is an algorithm that computes the same DFT much faster by factorising the DFT matrix into sparse factors. It reduces the complexity from **O(n²) to O(N log N)**.
- FFT is "a mathematical algorithm that converts an image between the spatial domain and the frequency domain, helping with image filtering, compression and enhancement."

### The three-step process
```
   1. Forward FFT       spatial -> frequency, using the 2-D DFT
   2. Frequency processing  apply a filter H(u,v) to modify chosen
                            frequency components
   3. Inverse FFT       frequency -> spatial, giving the output image
```

### Magnitude and phase
- **Magnitude spectrum** — the strength of each frequency component. It is displayed on a log scale, `20 * log(|F(u,v)|)`, because the DC term is enormous compared with everything else.
- **Phase spectrum** — carries orientation/position information. It is used less often in classical image processing, but it is what actually holds the structure of the picture.

```mermaid
flowchart LR
    A["Image (spatial domain)"] --> B["Forward FFT"]
    B --> C["F(u,v): magnitude + phase"]
    C --> D["Multiply by filter H(u,v)"]
    D --> E["Inverse FFT"]
    E --> F["Processed image"]
```
Convolution in the spatial domain becomes simple multiplication in the frequency domain — that is why the detour is worth taking.

### Applications
- **Low-pass filtering** — remove high frequencies for noise reduction and blurring.
- **High-pass filtering** — remove low frequencies to enhance edges and detail.
- **Image compression** — drop the less important frequency components (this is exactly what JPEG's DCT step does).
- **Edge detection** — emphasise high-frequency components, e.g. with a Laplacian.
- **Pattern recognition** — correlate images in the frequency domain to find a template.
- **Blur detection** — measure the high-frequency energy to judge whether an image is sharp.

### Advantages
Efficient frequency analysis; effective noise removal through selective filtering; smaller storage by keeping only significant components; good for pattern and feature detection; far faster than computing the DFT directly.

### Limitations
High memory and computation for large images; quality is lost if important frequencies are removed; the spectrum is hard to interpret compared with the picture itself; filter parameters need careful tuning; it is a **global** transform, so it works poorly when features vary from region to region.

*Source (GfG): fast-fourier-transform-in-image-processing, frequency-domain-filters-and-its-types, fourier-transform, discrete-fourier-transform-dft-using-scipy (search summary) — https://www.geeksforgeeks.org/computer-vision/fast-fourier-transform-in-image-processing/*

## Noise Models & Image Restoration (0, 0)

**Why it may come:** "which filter removes salt-and-pepper noise" is a classic MCQ, and "difference between image enhancement and image restoration" is a classic written question. Both sit directly on top of the filtering topics the paper already covers.

### Where noise comes from
"The principal source of noise in digital images arises during image acquisition and transmission." Sensors, poor light, high temperature and transmission errors all add random variation to the pixel values.

### The degradation model
```
   g(x, y) = h(x, y) * f(x, y) + n(x, y)
```
- `f(x,y)` = the original clean image
- `h(x,y)` = the degradation function (blur), applied by convolution
- `n(x,y)` = additive noise
- `g(x,y)` = the degraded image we actually have

In the frequency domain the same model is:
```
   G(u, v) = F(u, v) . H(u, v) + N(u, v)
```
Restoration means estimating `f` from `g`, given whatever is known about `h` and `n`.

### Noise models and their PDFs
| Noise | PDF | Mean / variance | Where it comes from |
|---|---|---|---|
| **Gaussian** | `p(z) = 1/(sigma*sqrt(2pi)) * e^(-(z-m)^2 / 2sigma^2)` | mean `m`, variance `sigma^2` | Electronic circuit noise, sensor noise from poor illumination or high temperature |
| **Rayleigh** | `p(z) = (2/b)(z-a) e^(-(z-a)^2/b)`, z ≥ a | `m = a + sqrt(pi*b/4)`, `sigma^2 = b(4-pi)/4` | Range imaging |
| **Erlang (Gamma)** | `p(z) = (a^b z^(b-1) / (b-1)!) e^(-az)`, z ≥ 0 | `m = b/a`, `sigma^2 = b/a^2` | Laser imaging |
| **Exponential** | `p(z) = a e^(-az)`, z ≥ 0, a > 0 | `m = 1/a`, `sigma^2 = 1/a^2` | Laser imaging; a special case of gamma with b = 1 |
| **Uniform** | `p(z) = 1/(b-a)` for a ≤ z ≤ b | `m = (a+b)/2`, `sigma^2 = (b-a)^2/12` | "Not practically present but is often used in numerical simulations" |
| **Impulse (salt-and-pepper)** | `p(z) = Pa` at z=a; `Pb` at z=b; 0 otherwise | — | "Quick transients such as faulty switching in cameras" |

- Gaussian is used constantly because it is mathematically simple.
- Impulse noise looks like "white and black dots in the image resembles to salt-and-pepper granules". When only `Pa` or only `Pb` is non-zero it is called **unipolar** noise.
- The standard cure for salt-and-pepper noise is the **median filter**, a non-linear filter that also preserves edges while removing the noise.

### Image restoration
Image restoration is recovering an image degraded by noise, blur, motion or distortion, using mathematical and statistical models of the degradation. Unlike enhancement, which is **subjective and visual**, restoration is **objective and model-driven** — it tries to estimate the original image as accurately as possible.

### The three restoration filters
**1. Inverse filter** — the simplest, used when the degradation is known:
```
   H'(u, v) = 1 / H(u, v)
   F'(u, v) = G(u, v) / H(u, v)
```
"Inverse filtering is not regularly used in its original form" because wherever `H(u,v)` is small, dividing by it **amplifies the noise enormously**.

**2. Pseudo inverse filter** — a stabilised version: apply `1/H(u,v)` only where `H(u,v) ≠ 0`, and set the filter to 0 elsewhere. Better than the plain inverse, but still noise sensitive.

**3. Wiener filter** — gives the "optimal trade off between filtering and noise smoothing" by minimising the mean square error:
```
                       H'(u, v)
   H(u, v) = -----------------------------------
              |H(u, v)|^2 + Sn(u, v) / Sf(u, v)

   Noise only:  W(u,v) = SNR / (1 + SNR)
   Blur only:   W(u,v) = 1 / H(u,v)
```
It adapts to both the noise and the blur. `Sn/Sf` is the noise-to-signal power ratio.

```mermaid
flowchart LR
    F["Original f(x,y)"] --> H["Degradation h(x,y)"]
    H --> P["+ noise n(x,y)"]
    P --> G["Degraded g(x,y)"]
    G --> R["Restoration filter"]
    R --> E["Estimate of f(x,y)"]
```
Restoration runs the degradation model backwards — which is why you must know the model before you can restore.

### Limitations of these filters
They are not matched to human visual perception; they cannot handle **non-stationary** noise (noise whose statistics change across the image); and they struggle with **spatially variant** blur (blur that differs from region to region).

*Source (GfG): noise-models-in-digital-image-processing, types-of-restoration-filters, image-restoration-using-spatial-filtering (search summary), image-processing-techniques-types-applications — https://www.geeksforgeeks.org/computer-vision/noise-models-in-digital-image-processing/*

## Image File Formats & File Size Calculation (0, 0)

**Why it may come:** the paper already asks what a raster image is and lists formats. "Difference between JPEG and PNG", "which format supports transparency / animation", and the image-size numerical are all natural follow-ups and are easy marks.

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
- **JPEG** is lossy — "some data is lost but that loss is very less". It handles millions of colours, so it is the right choice for photographs, but it is poor for transparency and for crisp edges such as text.
- **PNG** is lossless and was designed to **replace GIF**, because GIF supports only 256 colours while PNG supports 16 million. PNG keeps transparency, so it is right for logos, icons and screenshots.
- **GIF** is lossless, small, and the only one of the classic three that supports **animation**. Its 256-colour limit rules it out for detailed pictures.
- **TIFF** stores image data without losing anything and typically performs no compression at all. Quality is high, size is large — used in professional printing.
- **WebP and AVIF** are modern formats giving better compression than the traditional ones, which speeds up websites without losing quality.
- **Vector formats (EPS, SVG)** stay sharp at any size; every raster format above pixelates when enlarged.

### File size calculation
An uncompressed raster image's size follows directly from its resolution and bit depth:

```
   Size (bits)  = width x height x bit-depth
   Size (bytes) = width x height x bit-depth / 8
```

GfG's own example confirms it: a **1000 × 1000 black-and-white image = 8 million bits** (that is 1000 × 1000 × 8).

Worked examples *(arithmetic worked out here, formula from GfG's example)*:
```
   1920 x 1080, 24-bit colour  = 1920 x 1080 x 24 / 8
                               = 6,220,800 bytes  ~= 6 MB

   640 x 480, 8-bit grayscale  = 640 x 480 x 8 / 8
                               = 307,200 bytes   ~= 300 KB
```

```mermaid
flowchart LR
    A["Raster image"] --> B["Lossy: JPEG, WebP, AVIF"]
    A --> C["Lossless: PNG, GIF, TIFF, BMP"]
    B --> D["Small file, detail lost"]
    C --> E["Exact pixels, bigger file"]
    F["Vector: SVG, EPS"] --> G["Scales with no loss"]
```
The first question about any format is always the same: does it throw information away, and does it keep an alpha channel?

### Quick exam rules
- Photograph on the web → **JPEG** (or WebP).
- Logo, icon, screenshot, anything needing transparency → **PNG**.
- Small animation → **GIF**.
- Print or archive master → **TIFF** or **RAW**.
- Anything that must scale (logo on a billboard and on a card) → **SVG / EPS**, a vector format.

*Source (GfG): image-formats, difference-between-jpeg-and-png, difference-between-jpeg-and-gif, difference-between-png-and-gif (search summary), what-is-image-compression — https://www.geeksforgeeks.org/techtips/image-formats/*

## Image Resizing, Interpolation & Geometric Transformations (0, 0)

**Why it may come:** the paper already makes the point that raster images pixelate when enlarged. The natural next question is *how* resizing is actually done, and nearest-neighbour vs bilinear vs bicubic is a clean three-point comparison answer.

### Geometric transformations
A geometric transformation changes **where** pixels are, not what colour they are. The usual ones are:
- **Translation** — shifting the image.
- **Rotation** — turning it about a point. "The rotation of an image is a geometric transformation."
- **Scaling** — making it bigger or smaller.
- **Flipping** — mirroring it.
- **Cropping** — keeping a part of it.

These are the core operations of **image augmentation**, where a dataset is enlarged by producing rotated, flipped, scaled and cropped copies of the training images, along with colour adjustments (brightness, contrast, saturation, hue) and added noise.

The problem in every one of them is the same: after the transformation, a destination pixel usually lands **between** source pixels. Its value must be guessed. That guessing is **interpolation**.

### The three interpolation methods
**1. Nearest neighbour**
- "Pixel coordinates are simply rounded to the nearest integer value" — take the colour of the closest source pixel.
- **Fastest**, lowest computation.
- Result is **blocky**; it produces "mosaic and saw tooth phenomena" — visible staircase edges.

**2. Bilinear**
- "An extension of linear interpolation to a two-dimensional space" — approximates the value by sampling **4 nearest** grid points and taking their weighted average.
- Gives "a more gradual change of pixel values as opposed to nearest-neighbor interpolation; there are fewer sharp corners, fewer pivot points".
- Middle ground on both speed and quality.

**3. Bicubic**
- Goes one step further: "considering the closest 4x4 neighborhood of known pixels — for a complete of 16 pixels".
- Nearer pixels get **higher weights** than farther ones.
- **Highest quality** for photographic images, and the slowest of the three.

| Method | Pixels used | Speed | Quality |
|---|---|---|---|
| Nearest neighbour | 1 | Fastest | Blocky, staircase edges |
| Bilinear | 4 | Medium | Smooth, slightly soft |
| Bicubic | 16 | Slowest | Best for photographs |

```mermaid
flowchart LR
    A["Resize / rotate"] --> B["New pixel falls between old pixels"]
    B --> C["Nearest neighbour: copy the closest"]
    B --> D["Bilinear: weighted average of 4"]
    B --> E["Bicubic: weighted average of 16"]
    C --> F["Fast, blocky"]
    D --> G["Balanced"]
    E --> H["Smoothest, slowest"]
```
Interpolation never adds real detail — it only decides how convincingly the missing values are invented.

### Image normalization (the other half of resizing work)
Before an image goes into a model it is usually rescaled in value as well as in size:
- **Min-Max scaling** — `(x - min) / (max - min)`, puts values in the range [0, 1].
- **Z-score normalization** — `(x - mean) / standard_deviation`.
- **Histogram equalization** — spreads frequent intensity values to enhance contrast.

### Binarization
Turning a grayscale image into black and white:
- **Global thresholding** — one threshold for the whole image; **Otsu's method** finds it automatically.
- **Adaptive thresholding** — region-specific thresholds, needed when illumination varies across the picture.

### Why this matters
Up-sampling can never recover lost information. Enlarging a small raster image only spreads the existing pixels further apart and fills the gaps with guesses — which is exactly why vector graphics scale perfectly and raster graphics do not.

*Source (GfG): image-processing-algorithms-in-computer-vision, python-opencv-bicubic-interpolation-for-resizing-image, what-is-bilinear-interpolation (search summary) — https://www.geeksforgeeks.org/computer-vision/image-processing-algorithms-in-computer-vision/*

## CNN & Deep Learning for Images (0, 0)

**Why it may come:** modern IT papers mix AI into every subject, and step 10 of the fundamental steps explicitly names deep convolutional neural networks as the modern classification method. A short "what is a CNN and what are its layers" answer covers it.

### Why CNNs for images
CNNs are "a class of deep learning models widely used in computer vision to process and analyze image data". They are inspired by the human visual system and are designed to **keep the spatial relationship between pixels**, which an ordinary fully-connected network throws away.

The big gain: they "automatically learn important features from images, videos or audio without manual extraction". Classical image processing needs a human to design an edge detector or a texture descriptor; a CNN learns the equivalent filters from data.

### The layers
| Layer | What it does |
|---|---|
| **Input layer** | Takes the image as a 3-D volume (width × height × depth), keeping the spatial structure |
| **Convolutional layer** | "Applies a set of learnable filters (kernels) that slide over the image and compute the dot product between the filter weights and corresponding image patches" |
| **Activation layer** | Adds non-linearity element by element — ReLU, Tanh, Leaky ReLU — so the network can learn patterns beyond straight lines |
| **Pooling layer** | "Reduces width and height while keeping depth unchanged" — max pooling or average pooling; speeds up computation and reduces overfitting |
| **Flattening** | Turns the multi-dimensional feature maps into a 1-D vector |
| **Fully connected layer** | High-level reasoning on the extracted features; produces class scores |
| **Output layer** | Sigmoid for two classes, Softmax for many classes, turning scores into probabilities |

### The convolution operation
A small filter — typically 2×2, 3×3 or 5×5 — slides across the input with a chosen **stride**. At each position there is "element-wise multiplication with the image patch", and the products are summed into one output number. Repeating this across the whole image gives a **feature map**.

Early layers learn **edges**; middle layers learn **textures and shapes**; deep layers learn whole object parts. This is the same hierarchy that classical image processing builds by hand with Sobel masks and morphological operators.

**Output size** *(formula not from GfG)*:
```
   output = (W - F + 2P) / S + 1

   W = input size, F = filter size, P = padding, S = stride
```

```mermaid
flowchart LR
    A["Input image"] --> B["Convolution: feature maps"]
    B --> C["ReLU activation"]
    C --> D["Pooling: smaller maps"]
    D --> E["Flatten"]
    E --> F["Fully connected"]
    F --> G["Softmax -> class"]
```
Convolution extracts features, pooling shrinks them, the dense layers decide what the picture is.

### Well-known architectures
**AlexNet**, **VGG-16**, **GoogLeNet / Inception**, **ResNet** (residual connections that allow very deep networks), and **ConvNeXt**. For segmentation: **U-Net**, **FCN**, **SegNet**, **Mask R-CNN**.

### What CNNs are used for
Image classification, object detection, image segmentation, face recognition, medical image analysis, and autonomous driving.

### Advantages
- Learn features automatically, no manual feature engineering.
- Capture spatial patterns — edges, shapes, textures — efficiently.
- High accuracy on large datasets.
- Fairly robust to translation, rotation and scaling.
- End-to-end training, so the pipeline stays simple.

### Limitations
- Training is computationally heavy and needs a lot of memory.
- Overfits easily when data is limited.
- Needs large **labelled** datasets, which are expensive to build.
- Learned features are hard to interpret — the black-box problem.
- Sensitive to adversarial examples and to noise.

*Source (GfG): introduction-convolution-neural-network, how-do-convolutional-neural-networks-cnns-work, convolutional-neural-network-cnn-in-machine-learning (search summary), image-segmentation-techniques-and-applications — https://www.geeksforgeeks.org/machine-learning/introduction-convolution-neural-network/*
